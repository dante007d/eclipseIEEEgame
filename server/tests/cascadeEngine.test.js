import { EventEmitter } from 'node:events';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  targetDifficultyFor,
  selectQuestion,
  evaluateCascadeAnswer,
} from '../src/cascadeEngine.js';
import { parseAndValidateQuestions } from '../src/models/questionValidator.js';
import { createMatchStore } from '../src/models/matchStore.js';
import { attachGameController } from '../src/controllers/gameController.js';
import { DEFAULT_CONFIG, SOCKET_EVENTS, WRONG_PENALTY_MS, WRONG_PENALTY_SEC } from '../../shared/constants.js';
import { ENV } from '../src/config/env.js';
import { QUESTIONS } from '../src/questions/bank.js';

function makePlayer(overrides = {}) {
  return {
    id: 'p1',
    name: 'TestAgent',
    level: 0,
    phase: 'MAIN',
    room: 0,
    resets: 0,
    bestLevel: 0,
    solved: 0,
    fails: 0,
    hintsUsed: 0,
    cheats: 0,
    score: 0,
    streak: 0,
    mainFailsOnCurrentLevel: 0,
    finished: false,
    finishedAt: null,
    status: 'active',
    ...overrides,
  };
}

test('targetDifficultyFor is non-increasing across rooms and floors at 1', () => {
  for (let level = 0; level < 60; level++) {
    const mainDiff = targetDifficultyFor(level, 'MAIN', 0);
    assert.equal(mainDiff, level + 1);
    let prev = mainDiff;
    for (let r = 1; r <= 4; r++) {
      const roomDiff = targetDifficultyFor(level, 'ROOM', r);
      assert.ok(roomDiff >= 1, `Room ${r} difficulty at level ${level} must be >= 1`);
      assert.ok(roomDiff <= prev, `Room ${r} (${roomDiff}) must be <= previous (${prev})`);
      prev = roomDiff;
    }
  }
});

test('MAIN correct advances level and finishes at level 60', () => {
  const p0 = makePlayer({ level: 0, phase: 'MAIN', room: 0 });
  const r1 = evaluateCascadeAnswer({ player: p0, isCorrect: true, remainingSec: 20 });
  assert.equal(r1.transition, 'ADVANCE');
  assert.equal(r1.nextPlayer.level, 1);
  assert.equal(r1.nextPlayer.bestLevel, 1);
  assert.equal(r1.nextPlayer.phase, 'MAIN');
  assert.ok(r1.pointsGained > 0);

  const p59 = makePlayer({ level: 59, bestLevel: 59, phase: 'MAIN', room: 0 });
  const r60 = evaluateCascadeAnswer({ player: p59, isCorrect: true, remainingSec: 15 });
  assert.equal(r60.transition, 'FINISH');
  assert.equal(r60.nextPlayer.level, 60);
  assert.equal(r60.nextPlayer.finished, true);
  assert.equal(r60.nextPlayer.status, 'won');
});

test('Cascade fall-down: MAIN wrong -> R1 -> R2 -> R3 -> R4 -> RESET', () => {
  let p = makePlayer({ level: 17, bestLevel: 17, score: 500, streak: 3 });

  // MAIN wrong -> ROOM 1
  let res = evaluateCascadeAnswer({ player: p, isCorrect: false });
  assert.equal(res.transition, 'ENTER_ROOM');
  assert.equal(res.nextPlayer.phase, 'ROOM');
  assert.equal(res.nextPlayer.room, 1);
  assert.equal(res.nextPlayer.level, 17);
  assert.equal(res.nextPlayer.streak, 0);
  p = res.nextPlayer;

  // ROOM 1..3 wrong -> ROOM 2..4
  for (let r = 1; r <= 3; r++) {
    res = evaluateCascadeAnswer({ player: p, isCorrect: false });
    assert.equal(res.transition, 'NEXT_ROOM');
    assert.equal(res.nextPlayer.phase, 'ROOM');
    assert.equal(res.nextPlayer.room, r + 1);
    p = res.nextPlayer;
  }

  // ROOM 4 wrong -> FULL RESET
  res = evaluateCascadeAnswer({ player: p, isCorrect: false });
  assert.equal(res.transition, 'RESET');
  assert.equal(res.nextPlayer.level, 0);
  assert.equal(res.nextPlayer.phase, 'MAIN');
  assert.equal(res.nextPlayer.room, 0);
  assert.equal(res.nextPlayer.resets, 1);
  assert.equal(res.nextPlayer.score, 0);
  assert.equal(res.nextPlayer.bestLevel, 17);
});

test('ROOM recovery returns to MAIN on SAME level by default, or NEXT level if configured', () => {
  const p = makePlayer({ level: 12, bestLevel: 12, phase: 'ROOM', room: 4 });

  // same_question mode (default)
  const sameRes = evaluateCascadeAnswer({
    player: p,
    isCorrect: true,
    remainingSec: 10,
    config: { ...DEFAULT_CONFIG, returnMode: 'same_question' },
  });
  assert.equal(sameRes.transition, 'RETURN_TO_MAIN');
  assert.equal(sameRes.nextPlayer.level, 12);
  assert.equal(sameRes.nextPlayer.phase, 'MAIN');
  assert.equal(sameRes.nextPlayer.room, 0);

  // next_level mode
  const nextRes = evaluateCascadeAnswer({
    player: p,
    isCorrect: true,
    remainingSec: 10,
    config: { ...DEFAULT_CONFIG, returnMode: 'next_level' },
  });
  assert.equal(nextRes.transition, 'RETURN_TO_MAIN');
  assert.equal(nextRes.nextPlayer.level, 13);
  assert.equal(nextRes.nextPlayer.phase, 'MAIN');
  assert.equal(nextRes.nextPlayer.room, 0);
});

test('maxMainFailsPerLevel forces RESET when enabled', () => {
  let p = makePlayer({ level: 5, bestLevel: 5, mainFailsOnCurrentLevel: 1 });
  const res = evaluateCascadeAnswer({
    player: p,
    isCorrect: false,
    config: { ...DEFAULT_CONFIG, maxMainFailsPerLevel: 2 },
  });
  assert.equal(res.transition, 'RESET');
  assert.equal(res.nextPlayer.level, 0);
  assert.equal(res.nextPlayer.resets, 1);
});

test('selectQuestion avoids repeats and shuffles without exposing answer in client payload', () => {
  const seen = new Set();
  let lastId = null;
  for (let i = 0; i < 60; i++) {
    const sel = selectQuestion({
      bank: QUESTIONS,
      level: i,
      phase: 'MAIN',
      room: 0,
      seenIds: seen,
      excludeId: lastId,
    });
    assert.ok(sel.clientQuestion.questionToken);
    assert.equal(sel.clientQuestion.options.length, 4);
    assert.equal('a' in sel.clientQuestion, false);
    assert.notEqual(sel.questionId, lastId);
    assert.ok(['A', 'B', 'C', 'D'].includes(sel.correctOptionId));
    seen.add(sel.questionId);
    lastId = sel.questionId;
  }
});

test('parseAndValidateQuestions parses CSV and JSON and computes coverage report', () => {
  const json = JSON.stringify([
    { id: 'Q1', difficulty: 1, text: '1+1?', options: ['1', '2', '3', '4'], correct_option: 'B', topic: 'Math' },
    { id: 'Q2', difficulty: 2, text: '2+2?', options: ['2', '3', '4', '5'], correct_option: 2, topic: 'Math' },
  ]);
  const res = parseAndValidateQuestions(json);
  assert.equal(res.ok, true);
  assert.equal(res.report.loaded, 2);
  assert.equal(res.questions[0].a, 1);
  assert.equal(res.questions[1].lv, 2);

  const csv = 'id,difficulty,text,optionA,optionB,optionC,optionD,correct,topic\nC1,5,"What is TCP?",A,B,C,D,C,Networking';
  const csvRes = parseAndValidateQuestions(csv);
  assert.equal(csvRes.ok, true);
  assert.equal(csvRes.questions[0].a, 2);
  assert.equal(csvRes.questions[0].lv, 5);
});

test('selectQuestion links ROOM 1..4 progressively to the failed MAIN question chain', () => {
  const seen = new Set();

  // Select a MAIN question at level 0 (lv 1)
  const mainSel = selectQuestion({ bank: QUESTIONS, level: 0, phase: 'MAIN', room: 0, seenIds: seen });
  assert.ok(mainSel.questionId.endsWith('-M'), `Expected MAIN question id ending in -M, got ${mainSel.questionId}`);
  const mainPrefix = mainSel.questionId.slice(0, -2);
  seen.add(mainSel.questionId);

  let prevId = mainSel.questionId;
  for (let r = 1; r <= 4; r++) {
    const roomSel = selectQuestion({
      bank: QUESTIONS,
      level: 0,
      phase: 'ROOM',
      room: r,
      seenIds: seen,
      excludeId: prevId,
    });
    assert.equal(roomSel.questionId, `${mainPrefix}-S${r}`);
    seen.add(roomSel.questionId);
    prevId = roomSel.questionId;
  }
});

test('question bank integrity: 1020 unified questions, complete chains, zero leaks or duplicates', () => {
  assert.equal(QUESTIONS.length, 1020);

  const ids = new Set();
  const byLv = {};
  for (const q of QUESTIONS) {
    assert.equal(ids.has(q.id), false, `Duplicate ID ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4, `Bad options length for ${q.id}`);
    const uniqueOpts = new Set(q.options.map(o => String(o).trim().toLowerCase()));
    assert.equal(uniqueOpts.size, 4, `Duplicate option in ${q.id}: ${JSON.stringify(q.options)}`);
    assert.ok([0, 1, 2, 3].includes(q.a), `Invalid answer index in ${q.id}`);
    assert.ok(q.lv >= 1 && q.lv <= 60, `Level out of range in ${q.id}: ${q.lv}`);
    byLv[q.lv] = (byLv[q.lv] || 0) + 1;
  }
  for (let d = 1; d <= 60; d++) {
    assert.ok((byLv[d] || 0) >= 15, `Level ${d} has fewer than 15 questions (${byLv[d]})`);
  }
});

test('confusing options & zero telltale giveaways across all 1020 questions', () => {
  assert.equal(WRONG_PENALTY_SEC, 6);
  assert.equal(WRONG_PENALTY_MS, 6000);

  for (const q of QUESTIONS) {
    const corr = q.options[q.a].trim();
    const wrongs = q.options.filter((_, i) => i !== q.a).map(s => s.trim());
    assert.equal(
      /\([^)]*(follows|contradiction|virtually zero|which is|so 1M|or -?\d|or 20%|or 75\/11|or to\)|squares:|the starter)/i.test(corr) &&
        wrongs.filter(w => /\(/.test(w)).length === 0,
      false,
      `Parenthetical giveaway in ${q.id}: "${corr}"`
    );
    const maxWrong = Math.max(...wrongs.map(w => w.length));
    assert.ok(
      !(corr.length > maxWrong * 1.45 && corr.length > 26),
      `Excessive correct-option length bias in ${q.id}: corr=${corr.length}, maxWrong=${maxWrong}`
    );
  }
});

test('controller enforces 6-second wrong-answer cooldown and blocks premature READY_NEXT / ANSWER_SUBMIT', () => {
  const matchCtx = createMatchStore();
  const socketsById = new Map();
  let connectionHandler = null;

  const mockIo = {
    sockets: {
      adapter: { rooms: new Map() },
      sockets: socketsById,
    },
    on(event, fn) {
      if (event === 'connection') connectionHandler = fn;
    },
    to(target) {
      return {
        emit(ev, data) {
          const s = socketsById.get(target);
          if (s) s.received.push({ ev, data });
        },
      };
    },
    emit() {},
  };

  const makeSocket = (id) => {
    const handlers = new EventEmitter();
    const sock = {
      id,
      data: {},
      received: [],
      on: (ev, fn) => handlers.on(ev, fn),
      use: () => {},
      join: () => {},
      leave: () => {},
      emit: (ev, data) => sock.received.push({ ev, data }),
      trigger: (ev, ...args) => handlers.emit(ev, ...args),
    };
    socketsById.set(id, sock);
    connectionHandler(sock);
    return sock;
  };

  const stopLoops = attachGameController(mockIo, matchCtx);
  try {
    const host = makeSocket('host-1');
    const playerSock = makeSocket('player-1');

    let adminAuthRes = null;
    host.trigger(SOCKET_EVENTS.ADMIN_AUTH, ENV.ADMIN_CODE, (res) => { adminAuthRes = res; });
    assert.equal(adminAuthRes?.ok, true);

    let joinRes = null;
    playerSock.trigger(
      SOCKET_EVENTS.JOIN,
      { sessionId: 'brute_guard_sess_1', matchCode: matchCtx.store.matchCode, name: 'BruteTester' },
      (res) => { joinRes = res; }
    );
    assert.equal(joinRes?.ok, true);

    host.trigger(SOCKET_EVENTS.HOST_SET_STATUS, 'live');
    const firstQMsg = playerSock.received.findLast(m => m.ev === SOCKET_EVENTS.QUESTION_SHOW);
    assert.ok(firstQMsg?.data?.questionToken, 'Expected initial question after host starts match');

    const player = matchCtx.store.players.get('brute_guard_sess_1');
    const wrongOpt = firstQMsg.data.options.find(o => o.id !== player.activeQuestion.correctOptionId);
    assert.ok(wrongOpt, 'Expected at least one wrong option');

    playerSock.received.length = 0;
    playerSock.trigger(SOCKET_EVENTS.ANSWER_SUBMIT, {
      questionToken: firstQMsg.data.questionToken,
      optionId: wrongOpt.id,
    });

    const ansRes = playerSock.received.find(m => m.ev === SOCKET_EVENTS.ANSWER_RESULT);
    assert.equal(ansRes?.data?.correct, false);
    assert.equal(
      playerSock.received.some(m => m.ev === SOCKET_EVENTS.QUESTION_SHOW),
      false,
      'Next question must not be emitted immediately after wrong answer'
    );
    assert.ok(player.lockedUntil >= Date.now() + WRONG_PENALTY_MS - 1000, 'Expected ~6s server lockout');

    // Attacker tries to skip 6s penalty with early READY_NEXT + ANSWER_SUBMIT
    playerSock.received.length = 0;
    playerSock.trigger(SOCKET_EVENTS.READY_NEXT);
    assert.equal(
      playerSock.received.some(m => m.ev === SOCKET_EVENTS.QUESTION_SHOW),
      false,
      'Premature READY_NEXT must be ignored during 6s wrong-answer lockout'
    );

    const stagedToken = player.activeQuestion.token;
    const wrongStaged = player.activeQuestion.clientQuestion.options.find(
      o => o.id !== player.activeQuestion.correctOptionId
    );
    playerSock.trigger(SOCKET_EVENTS.ANSWER_SUBMIT, {
      questionToken: stagedToken,
      optionId: wrongStaged.id,
    });
    assert.equal(player.fails, 1, 'Premature answer submit must not count during lockout');
    assert.equal(player.room, 1);

    // Once the 6s cooldown expires, READY_NEXT releases the staged question cleanly
    player.lockedUntil = Date.now() - 300;
    playerSock.trigger(SOCKET_EVENTS.READY_NEXT);
    const unlockedQ = playerSock.received.find(m => m.ev === SOCKET_EVENTS.QUESTION_SHOW);
    assert.equal(unlockedQ?.data?.questionToken, stagedToken);
    assert.equal(unlockedQ?.data?.room, 1);

    host.trigger(SOCKET_EVENTS.HOST_RESET_ALL);
  } finally {
    stopLoops();
  }
});
