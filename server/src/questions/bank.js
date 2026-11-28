// Project Eclipse Unified Question Bank (1020 Validated Questions)
// Identical pool for all players across Levels 1-60 (204 progressive Main + S1..S4 chains).

export const QUESTIONS = [
 {
  "id": "L01C1-M",
  "lv": 1,
  "q": "What is the output?\r\nsigned char a = 120; unsigned char b = 250; a += 15; b += 15; printf(\"%d %d\", a, b);",
  "options": [
   "-121 9",
   "135 265",
   "-121 265",
   "135 9"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L01C1-S1",
  "lv": 1,
  "q": "What is the output?\r\nsigned char a = 127; a += 1; printf(\"%d\", a);",
  "options": [
   "128",
   "-128",
   "-127",
   "0"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L01C1-M",
  "sub_no": 1
 },
 {
  "id": "L01C1-S2",
  "lv": 1,
  "q": "What is the maximum positive value an 8-bit signed char can hold?",
  "options": [
   "255",
   "256",
   "127",
   "128"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L01C1-M",
  "sub_no": 2
 },
 {
  "id": "L01C1-S3",
  "lv": 1,
  "q": "When an 8-bit unsigned char exceeds 255, it wraps around using modulo?",
  "options": [
   "128",
   "100",
   "255",
   "256"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L01C1-M",
  "sub_no": 3
 },
 {
  "id": "L01C1-S4",
  "lv": 1,
  "q": "How many bits are in a standard char in C?",
  "options": [
   "8",
   "4",
   "16",
   "32"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L01C1-M",
  "sub_no": 4
 },
 {
  "id": "L01C2-M",
  "lv": 1,
  "q": "Evaluate: 48 ÷ 6 × 2 + [18 − {12 ÷ (4 − 2) + 3}] × 2",
  "options": [
   "34",
   "24",
   "44",
   "28"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L01C2-S1",
  "lv": 1,
  "q": "What is the value inside the square brackets: [18 − {12 ÷ (4 − 2) + 3}]?",
  "options": [
   "12",
   "9",
   "6",
   "15"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L01C2-M",
  "sub_no": 1
 },
 {
  "id": "L01C2-S2",
  "lv": 1,
  "q": "What is the value of 48 ÷ 6 × 2?",
  "options": [
   "8",
   "12",
   "16",
   "24"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L01C2-M",
  "sub_no": 2
 },
 {
  "id": "L01C2-S3",
  "lv": 1,
  "q": "In BODMAS, division and multiplication are performed in which order?",
  "options": [
   "Multiplication first always",
   "Division first always",
   "Right to left",
   "Left to right"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L01C2-M",
  "sub_no": 3
 },
 {
  "id": "L01C2-S4",
  "lv": 1,
  "q": "Which brackets are solved first in a nested expression?",
  "options": [
   "Innermost parentheses ( )",
   "Square brackets [ ]",
   "Curly braces { }",
   "Outermost brackets"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L01C2-M",
  "sub_no": 4
 },
 {
  "id": "L01C3-M",
  "lv": 1,
  "q": "Choose the correct articles: \"He is ___ honest heir to ___ European estate, though he studies at ___ university in the US.\"",
  "options": [
   "an, a, a",
   "a, a, an",
   "an, an, a",
   "a, an, an"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L01C3-S1",
  "lv": 1,
  "q": "Which article precedes the word \"European\" in \"___ European country\"?",
  "options": [
   "an",
   "a",
   "the",
   "no article"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L01C3-M",
  "sub_no": 1
 },
 {
  "id": "L01C3-S2",
  "lv": 1,
  "q": "Why do we use \"an\" before the word \"honest\"?",
  "options": [
   "It ends with an unstressed sound",
   "It serves as an attributive word",
   "It begins with a vowel sound",
   "It contains two syllables total"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L01C3-M",
  "sub_no": 2
 },
 {
  "id": "L01C3-S3",
  "lv": 1,
  "q": "Which article is used before \"university\" when speaking generally?",
  "options": [
   "an",
   "the",
   "no article",
   "a"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L01C3-M",
  "sub_no": 3
 },
 {
  "id": "L01C3-S4",
  "lv": 1,
  "q": "The choice between \"a\" and \"an\" depends on the initial ___ of the next word.",
  "options": [
   "sound",
   "spelling",
   "length",
   "meaning"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L01C3-M",
  "sub_no": 4
 },
 {
  "id": "L01C4-M",
  "lv": 2,
  "q": "You have 9 identical-looking coins, one of which is heavier. Using a balance scale, what is the minimum number of weighings needed to guarantee finding the heavy coin?",
  "options": [
   "2",
   "3",
   "4",
   "1"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L01C4-S1",
  "lv": 2,
  "q": "If you divide 9 coins into three groups of 3 and weigh two groups, what happens if they balance?",
  "options": [
   "The heavy coin is in the left pan",
   "The heavy coin is in the unweighed group of 3",
   "There is no heavy coin",
   "You must weigh all 9 again"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L01C4-M",
  "sub_no": 1
 },
 {
  "id": "L01C4-S2",
  "lv": 2,
  "q": "Once you narrow it down to 3 coins, how many weighings are needed to find the heavy one?",
  "options": [
   "2",
   "3",
   "1",
   "0"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L01C4-M",
  "sub_no": 2
 },
 {
  "id": "L01C4-S3",
  "lv": 2,
  "q": "A single balance scale comparison gives how many possible outcomes?",
  "options": [
   "2",
   "4",
   "1",
   "3"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L01C4-M",
  "sub_no": 3
 },
 {
  "id": "L01C4-S4",
  "lv": 2,
  "q": "3 to the power of 2 equals?",
  "options": [
   "9",
   "6",
   "8",
   "12"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L01C4-M",
  "sub_no": 4
 },
 {
  "id": "L02C1-M",
  "lv": 2,
  "q": "The HCF of two numbers is 16 and their LCM is 480. If both numbers are greater than 50, what is the sum of the two numbers?",
  "options": [
   "176",
   "166",
   "192",
   "208"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L02C1-S1",
  "lv": 2,
  "q": "If two numbers are 16a and 16b where a and b are coprime, what is a × b?",
  "options": [
   "15",
   "30",
   "45",
   "60"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L02C1-M",
  "sub_no": 1
 },
 {
  "id": "L02C1-S2",
  "lv": 2,
  "q": "Which coprime factor pair (a, b) of 30 ensures both 16a and 16b are greater than 50?",
  "options": [
   "(1, 30)",
   "(2, 15)",
   "(5, 6)",
   "(3, 10)"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L02C1-M",
  "sub_no": 2
 },
 {
  "id": "L02C1-S3",
  "lv": 2,
  "q": "For any two positive integers, Product of numbers = HCF × ?",
  "options": [
   "Difference",
   "Sum",
   "Quotient",
   "LCM"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L02C1-M",
  "sub_no": 3
 },
 {
  "id": "L02C1-S4",
  "lv": 2,
  "q": "Two numbers are coprime if their HCF is?",
  "options": [
   "1",
   "0",
   "2",
   "Equal to their LCM"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L02C1-M",
  "sub_no": 4
 },
 {
  "id": "L02C2-M",
  "lv": 2,
  "q": "A can complete a task in 18 days, B in 24 days, and C in 36 days. They start together, but A leaves after 3 days and B leaves 3 days before completion. How many days did the work take in total?",
  "options": [
   "13.8 days",
   "12.4 days",
   "15 days",
   "14.2 days"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L02C2-S1",
  "lv": 2,
  "q": "Taking total work as LCM(18, 24, 36) = 72 units, how many units do A, B, and C complete per day respectively?",
  "options": [
   "5, 4, 3",
   "4, 3, 2",
   "6, 4, 3",
   "3, 2, 1"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L02C2-M",
  "sub_no": 1
 },
 {
  "id": "L02C2-S2",
  "lv": 2,
  "q": "If B had not left 3 days early, how many extra units of work would have been done?",
  "options": [
   "6 units",
   "12 units",
   "9 units",
   "3 units"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L02C2-M",
  "sub_no": 2
 },
 {
  "id": "L02C2-S3",
  "lv": 2,
  "q": "How much work does A complete in the first 3 days?",
  "options": [
   "16 units",
   "9 units",
   "14 units",
   "12 units"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L02C2-M",
  "sub_no": 3
 },
 {
  "id": "L02C2-S4",
  "lv": 2,
  "q": "What is the LCM of 18, 24, and 36?",
  "options": [
   "72",
   "54",
   "82",
   "108"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L02C2-M",
  "sub_no": 4
 },
 {
  "id": "L02C3-M",
  "lv": 3,
  "q": "Fill in the blanks: \"The committee abstained ___ voting, as the proposal was incompatible ___ their core principles and fraught ___ risk.\"",
  "options": [
   "from, with, with",
   "from, to, of",
   "of, with, in",
   "of, to, with"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L02C3-S1",
  "lv": 3,
  "q": "Which preposition correctly follows the verb \"abstain\"?",
  "options": [
   "of",
   "from",
   "to",
   "against"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L02C3-M",
  "sub_no": 1
 },
 {
  "id": "L02C3-S2",
  "lv": 3,
  "q": "The adjective \"fraught\" is almost always followed by which preposition?",
  "options": [
   "of",
   "by",
   "with",
   "for"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L02C3-M",
  "sub_no": 2
 },
 {
  "id": "L02C3-S3",
  "lv": 3,
  "q": "\"Incompatible\" pairs with which preposition when comparing two ideas?",
  "options": [
   "at",
   "from",
   "on",
   "with"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L02C3-M",
  "sub_no": 3
 },
 {
  "id": "L02C3-S4",
  "lv": 3,
  "q": "To \"abstain\" means to?",
  "options": [
   "Refrain from doing something",
   "Agree wholeheartedly",
   "Demand a recount",
   "Speak loudly"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L02C3-M",
  "sub_no": 4
 },
 {
  "id": "L02C4-M",
  "lv": 3,
  "q": "Statements: Some coders are hackers. All hackers are analysts. No analyst is a manager. Conclusions: I. Some coders are not managers. II. No hacker is a manager.",
  "options": [
   "Both I and II follow",
   "Only I follows",
   "Only II follows",
   "Neither follows"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L02C4-S1",
  "lv": 3,
  "q": "Since all hackers are analysts and no analyst is a manager, can any hacker be a manager?",
  "options": [
   "Yes, some",
   "No, none",
   "Cannot be determined",
   "Yes, all"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L02C4-M",
  "sub_no": 1
 },
 {
  "id": "L02C4-S2",
  "lv": 3,
  "q": "The coders who are also hackers cannot be?",
  "options": [
   "Analysts",
   "Coders",
   "Managers",
   "Hackers"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L02C4-M",
  "sub_no": 2
 },
 {
  "id": "L02C4-S3",
  "lv": 3,
  "q": "If \"All X are Y\" and \"No Y is Z\", what is the definite relation between X and Z?",
  "options": [
   "All X are Z",
   "Some X are Z",
   "No X is Y",
   "No X is Z"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L02C4-M",
  "sub_no": 3
 },
 {
  "id": "L02C4-S4",
  "lv": 3,
  "q": "In logic, \"Some A are B\" means at least ___ A is B.",
  "options": [
   "one",
   "all",
   "zero",
   "half"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L02C4-M",
  "sub_no": 4
 },
 {
  "id": "L03C1-M",
  "lv": 3,
  "q": "What is the output?\r\nint a = 0, b = 1, c = 2;\r\nif (a = b == c || b++) printf(\"%d %d %d\", a, b, c);",
  "options": [
   "1 2 2",
   "0 2 2",
   "2 2 2",
   "1 1 2"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L03C1-S1",
  "lv": 3,
  "q": "In the expression a = b == c || b++, which operator has the highest precedence?",
  "options": [
   "=",
   "==",
   "||",
   "if"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L03C1-M",
  "sub_no": 1
 },
 {
  "id": "L03C1-S2",
  "lv": 3,
  "q": "What does b == c evaluate to when b = 1 and c = 2?",
  "options": [
   "1",
   "2",
   "0",
   "-1"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L03C1-M",
  "sub_no": 2
 },
 {
  "id": "L03C1-S3",
  "lv": 3,
  "q": "In 0 || b++ (where b is initially 1), what value does the logical OR return?",
  "options": [
   "0",
   "2",
   "Undefined",
   "1"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L03C1-M",
  "sub_no": 3
 },
 {
  "id": "L03C1-S4",
  "lv": 3,
  "q": "What does the single = operator do inside an if condition in C?",
  "options": [
   "Assigns a value and yields it",
   "Tests equality before branching",
   "Tests inequality of operands",
   "Performs bitwise comparison"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L03C1-M",
  "sub_no": 4
 },
 {
  "id": "L03C2-M",
  "lv": 3,
  "q": "Express 0.4363636... (where 36 repeats infinitely) as a simplified fraction in lowest terms.",
  "options": [
   "24/55",
   "436/999",
   "432/990",
   "12/25"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L03C2-S1",
  "lv": 3,
  "q": "Using the mixed recurring decimal rule, 0.43636... equals (436 − 4) divided by?",
  "options": [
   "999",
   "990",
   "900",
   "1000"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L03C2-M",
  "sub_no": 1
 },
 {
  "id": "L03C2-S2",
  "lv": 3,
  "q": "What is 432 / 990 after dividing numerator and denominator by 18?",
  "options": [
   "48/110",
   "12/55",
   "24/55",
   "36/85"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L03C2-M",
  "sub_no": 2
 },
 {
  "id": "L03C2-S3",
  "lv": 3,
  "q": "In the denominator of a mixed recurring decimal, how many 9s are written?",
  "options": [
   "Total decimal digits",
   "Number of non-repeating digits",
   "Always two",
   "Number of repeating digits"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L03C2-M",
  "sub_no": 3
 },
 {
  "id": "L03C2-S4",
  "lv": 3,
  "q": "What is 436 − 4?",
  "options": [
   "432",
   "440",
   "430",
   "422"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L03C2-M",
  "sub_no": 4
 },
 {
  "id": "L03C3-M",
  "lv": 4,
  "q": "You have two non-uniform ropes that each take 60 minutes to burn completely from one end to the other. How can you measure exactly 45 minutes?",
  "options": [
   "Light Rope 1 at both ends and Rope 2 at one end; when Rope 1 finishes, light Rope 2’s other end",
   "Cut Rope 1 in half and burn both pieces",
   "Light both ropes at one end and wait until 3/4 is burned",
   "Light Rope 1 at one end, wait 30 mins, then light Rope 2 at both ends"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L03C3-S1",
  "lv": 4,
  "q": "How long does a 60-minute non-uniform rope take to burn if lit at both ends simultaneously?",
  "options": [
   "60 minutes",
   "30 minutes",
   "15 minutes",
   "Cannot be known"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L03C3-M",
  "sub_no": 1
 },
 {
  "id": "L03C3-S2",
  "lv": 4,
  "q": "After 30 minutes of burning from one end, how much burning time remains in Rope 2?",
  "options": [
   "15 minutes",
   "20 minutes",
   "30 minutes",
   "45 minutes"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L03C3-M",
  "sub_no": 2
 },
 {
  "id": "L03C3-S3",
  "lv": 4,
  "q": "Lighting both ends of a rope with 30 minutes of burn time left halves that remaining time to?",
  "options": [
   "10 minutes",
   "20 minutes",
   "25 minutes",
   "15 minutes"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L03C3-M",
  "sub_no": 3
 },
 {
  "id": "L03C3-S4",
  "lv": 4,
  "q": "Why can you not just cut a non-uniform rope in half to get 30 minutes?",
  "options": [
   "Burn rate varies unevenly along its length",
   "Lit halves together lose heat too quickly",
   "Both halves still burn for 60 minutes each",
   "Ignition only stabilizes near the rope ends"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L03C3-M",
  "sub_no": 4
 },
 {
  "id": "L03C4-M",
  "lv": 4,
  "q": "Incomes of A and B are in the ratio 5 : 4, and their expenditures are in the ratio 3 : 2. If each saves ₹4,000 at the end of the month, what is A’s monthly income?",
  "options": [
   "₹10,000",
   "₹9,000",
   "₹11,000",
   "₹12,000"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L03C4-S1",
  "lv": 4,
  "q": "Notice the difference between income ratio parts and expenditure ratio parts: (5 − 3) and (4 − 2) are both equal to?",
  "options": [
   "1 part",
   "2 parts",
   "3 parts",
   "4 parts"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L03C4-M",
  "sub_no": 1
 },
 {
  "id": "L03C4-S2",
  "lv": 4,
  "q": "If 2 parts of savings equal ₹4,000, what is the value of 1 part?",
  "options": [
   "₹1,500",
   "₹2,500",
   "₹2,000",
   "₹4,000"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L03C4-M",
  "sub_no": 2
 },
 {
  "id": "L03C4-S3",
  "lv": 4,
  "q": "Savings is equal to?",
  "options": [
   "Income + Expenditure",
   "Expenditure − Income",
   "Income / Expenditure",
   "Income − Expenditure"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L03C4-M",
  "sub_no": 3
 },
 {
  "id": "L03C4-S4",
  "lv": 4,
  "q": "If 1 part = ₹2,000, what is 5 parts?",
  "options": [
   "₹10,000",
   "₹9,000",
   "₹11,000",
   "₹12,000"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L03C4-M",
  "sub_no": 4
 },
 {
  "id": "L04C1-M",
  "lv": 4,
  "q": "Find the value of: ∛(13824) + √(5476) − ∛(17576)",
  "options": [
   "72",
   "62",
   "82",
   "68"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L04C1-S1",
  "lv": 4,
  "q": "What is the cube root of 13824 (hint: 20³ = 8000, 30³ = 27000)?",
  "options": [
   "26",
   "24",
   "22",
   "28"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L04C1-M",
  "sub_no": 1
 },
 {
  "id": "L04C1-S2",
  "lv": 4,
  "q": "What is the square root of 5476 (hint: 70² = 4900, 80² = 6400)?",
  "options": [
   "76",
   "64",
   "74",
   "84"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L04C1-M",
  "sub_no": 2
 },
 {
  "id": "L04C1-S3",
  "lv": 4,
  "q": "What is the cube root of 17576?",
  "options": [
   "24",
   "28",
   "36",
   "26"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L04C1-M",
  "sub_no": 3
 },
 {
  "id": "L04C1-S4",
  "lv": 4,
  "q": "A perfect cube ending in 4 must have a cube root ending in?",
  "options": [
   "4",
   "6",
   "2",
   "8"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L04C1-M",
  "sub_no": 4
 },
 {
  "id": "L04C2-M",
  "lv": 5,
  "q": "Which pair represents a SYNONYM and an ANTONYM respectively for the word \"EPHEMERAL\"?",
  "options": [
   "Transient : Perpetual",
   "Eternal : Fleeting",
   "Momentary : Brief",
   "Enduring : Temporary"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L04C2-S1",
  "lv": 5,
  "q": "What is the primary meaning of \"ephemeral\"?",
  "options": [
   "Extremely loud",
   "Lasting for a very short time",
   "Deeply mysterious",
   "Ancient and historic"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L04C2-M",
  "sub_no": 1
 },
 {
  "id": "L04C2-S2",
  "lv": 5,
  "q": "Which word is a direct synonym of \"transient\"?",
  "options": [
   "Permanent",
   "Stagnant",
   "Fleeting",
   "Solid"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L04C2-M",
  "sub_no": 2
 },
 {
  "id": "L04C2-S3",
  "lv": 5,
  "q": "Which word means \"never ending or changing\"?",
  "options": [
   "Ephemeral",
   "Sporadic",
   "Fragile",
   "Perpetual"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L04C2-M",
  "sub_no": 3
 },
 {
  "id": "L04C2-S4",
  "lv": 5,
  "q": "An antonym is a word that has the ___ meaning of another word.",
  "options": [
   "opposite",
   "same",
   "plural",
   "root"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L04C2-M",
  "sub_no": 4
 },
 {
  "id": "L04C3-M",
  "lv": 5,
  "q": "Pointing to a photograph, Vikram said, \"He is the only son of the father of my sister’s brother.\" How is the person in the photograph related to Vikram?",
  "options": [
   "Vikram himself",
   "Brother",
   "Cousin",
   "Father"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L04C3-S1",
  "lv": 5,
  "q": "Who is \"my sister’s brother\" from Vikram’s perspective (assuming no other brothers)?",
  "options": [
   "Vikram’s father",
   "Vikram himself",
   "Vikram’s uncle",
   "Vikram’s son"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L04C3-M",
  "sub_no": 1
 },
 {
  "id": "L04C3-S2",
  "lv": 5,
  "q": "Who is \"the father of Vikram\"?",
  "options": [
   "Vikram’s grandfather",
   "Vikram’s brother",
   "Vikram’s father",
   "Vikram himself"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L04C3-M",
  "sub_no": 2
 },
 {
  "id": "L04C3-S3",
  "lv": 5,
  "q": "Who is the \"only son\" of Vikram’s father?",
  "options": [
   "Vikram’s cousin",
   "Vikram’s uncle",
   "Vikram’s brother",
   "Vikram himself"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L04C3-M",
  "sub_no": 3
 },
 {
  "id": "L04C3-S4",
  "lv": 5,
  "q": "Your sister’s father is also your?",
  "options": [
   "Father",
   "Uncle",
   "Brother",
   "Grandfather"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L04C3-M",
  "sub_no": 4
 },
 {
  "id": "L04C4-M",
  "lv": 5,
  "q": "What is the output?\r\nint i = 1, sum = 0;\r\nwhile (i <= 10) { if (i % 3 == 0) { i += 2; continue; } sum += i; i++; }\r\nprintf(\"%d\", sum);",
  "options": [
   "16",
   "14",
   "26",
   "18"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L04C4-S1",
  "lv": 5,
  "q": "When i reaches 3, what value does i have immediately after executing i += 2; continue;?",
  "options": [
   "4",
   "5",
   "3",
   "6"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L04C4-M",
  "sub_no": 1
 },
 {
  "id": "L04C4-S2",
  "lv": 5,
  "q": "Which values of i are actually added to sum before i exceeds 10?",
  "options": [
   "1, 2, 4, 5, 7, 8, 10",
   "1, 2, 3, 4, 5",
   "1, 2, 5, 6, 8, 9",
   "1, 2, 5, 8"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L04C4-M",
  "sub_no": 2
 },
 {
  "id": "L04C4-S3",
  "lv": 5,
  "q": "What does the continue statement do inside a while loop?",
  "options": [
   "Breaks out of the enclosing loop",
   "Exits the current function cleanly",
   "Restarts from the top statement",
   "Jumps to the next iteration check"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L04C4-M",
  "sub_no": 3
 },
 {
  "id": "L04C4-S4",
  "lv": 5,
  "q": "What is 1 + 2 + 5 + 8?",
  "options": [
   "16",
   "15",
   "18",
   "14"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L04C4-M",
  "sub_no": 4
 },
 {
  "id": "L05C1-M",
  "lv": 5,
  "q": "The average weight of 15 athletes increases by 1.6 kg when a new athlete replaces one weighing 58 kg. Later, another athlete joins, making the average of all 16 athletes 64 kg. If the original average was 62 kg, what is the weight of the 16th athlete?",
  "options": [
   "70 kg",
   "82 kg",
   "80 kg",
   "60 kg"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L05C1-S1",
  "lv": 5,
  "q": "After the replacement, what is the new average weight of the 15 athletes?",
  "options": [
   "62 kg",
   "63.6 kg",
   "60.4 kg",
   "64 kg"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L05C1-M",
  "sub_no": 1
 },
 {
  "id": "L05C1-S2",
  "lv": 5,
  "q": "What is the total weight of the 15 athletes after the replacement (15 × 63.6)?",
  "options": [
   "934 kg",
   "964 kg",
   "954 kg",
   "944 kg"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L05C1-M",
  "sub_no": 2
 },
 {
  "id": "L05C1-S3",
  "lv": 5,
  "q": "What is the total weight of all 16 athletes at an average of 64 kg?",
  "options": [
   "954 kg",
   "1000 kg",
   "960 kg",
   "1024 kg"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L05C1-M",
  "sub_no": 3
 },
 {
  "id": "L05C1-S4",
  "lv": 5,
  "q": "What is 1024 − 954?",
  "options": [
   "70",
   "60",
   "80",
   "72"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L05C1-M",
  "sub_no": 4
 },
 {
  "id": "L05C2-M",
  "lv": 6,
  "q": "If the 8-digit number 789x531y is divisible by 72, what is the value of (5x − 3y)?",
  "options": [
   "-1",
   "13",
   "19",
   "11"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L05C2-S1",
  "lv": 6,
  "q": "For 789x531y to be divisible by 8, the last three digits 31y must be divisible by 8. What is y?",
  "options": [
   "4",
   "2",
   "6",
   "8"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L05C2-M",
  "sub_no": 1
 },
 {
  "id": "L05C2-S2",
  "lv": 6,
  "q": "With y = 2, the sum of digits of 789x5312 is 35 + x. For divisibility by 9, what must x be?",
  "options": [
   "2",
   "9",
   "1",
   "7"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L05C2-M",
  "sub_no": 2
 },
 {
  "id": "L05C2-S3",
  "lv": 6,
  "q": "A number is divisible by 72 if and only if it is divisible by which two coprime factors?",
  "options": [
   "6 and 12",
   "3 and 24",
   "2 and 36",
   "8 and 9"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L05C2-M",
  "sub_no": 3
 },
 {
  "id": "L05C2-S4",
  "lv": 6,
  "q": "When x = 1 and y = 2, what is 5x − 3y?",
  "options": [
   "13",
   "19",
   "11",
   "-1"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L05C2-M",
  "sub_no": 4
 },
 {
  "id": "L05C3-M",
  "lv": 6,
  "q": "Three switches outside a closed room control three incandescent bulbs inside. You can flip the switches however you want, but you may enter the room only ONCE. How can you identify which switch controls which bulb?",
  "options": [
   "Turn Switch 1 ON for 10 mins, turn it OFF, turn Switch 2 ON, and enter",
   "Turn Switch 1 and 2 ON, then enter immediately",
   "Turn all three ON, wait 5 mins, turn all OFF, and enter",
   "Turn Switch 1 ON, enter, then come back out to flip Switch 2"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L05C3-S1",
  "lv": 6,
  "q": "In the optimal solution, which bulb corresponds to Switch 1 (turned ON for 10 minutes, then turned OFF)?",
  "options": [
   "The lit bulb",
   "The unlit but warm bulb",
   "The unlit and cold bulb",
   "The broken bulb"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L05C3-M",
  "sub_no": 1
 },
 {
  "id": "L05C3-S2",
  "lv": 6,
  "q": "Which bulb corresponds to Switch 3 (never touched)?",
  "options": [
   "The lit bulb",
   "The warm unlit bulb",
   "The cold unlit bulb",
   "The flickering bulb"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L05C3-M",
  "sub_no": 2
 },
 {
  "id": "L05C3-S3",
  "lv": 6,
  "q": "Besides light (ON/OFF), what physical property of an incandescent bulb helps distinguish the switches?",
  "options": [
   "Sound",
   "Weight",
   "Color",
   "Heat"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L05C3-M",
  "sub_no": 3
 },
 {
  "id": "L05C3-S4",
  "lv": 6,
  "q": "How many times are you allowed to open the door and enter the room?",
  "options": [
   "Once",
   "Twice",
   "Three times",
   "Unlimited times"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L05C3-M",
  "sub_no": 4
 },
 {
  "id": "L05C4-M",
  "lv": 6,
  "q": "Select the correct words: \"The new tax policy will ___ small businesses, though its full ___ won’t be clear until they ___ the final draft.\"",
  "options": [
   "affect, effect, amend",
   "effect, affect, amend",
   "affect, affect, emend",
   "effect, effect, emend"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L05C4-S1",
  "lv": 6,
  "q": "Which word is primarily used as a verb meaning \"to influence or make a difference to\"?",
  "options": [
   "Effect",
   "Affect",
   "Adept",
   "Adopt"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L05C4-M",
  "sub_no": 1
 },
 {
  "id": "L05C4-S2",
  "lv": 6,
  "q": "Which word is primarily used as a noun meaning \"a change which is a result of an action\"?",
  "options": [
   "Affect",
   "Accept",
   "Effect",
   "Except"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L05C4-M",
  "sub_no": 2
 },
 {
  "id": "L05C4-S3",
  "lv": 6,
  "q": "To make minor changes to a legal text or draft in order to make it fairer or more accurate is to?",
  "options": [
   "Emend",
   "Elude",
   "Allude",
   "Amend"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L05C4-M",
  "sub_no": 3
 },
 {
  "id": "L05C4-S4",
  "lv": 6,
  "q": "In \"its full ___\", the blank requires which part of speech?",
  "options": [
   "Noun",
   "Verb",
   "Adverb",
   "Preposition"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L05C4-M",
  "sub_no": 4
 },
 {
  "id": "L06C1-M",
  "lv": 7,
  "q": "Find the missing term in the series: 3, 10, 29, 66, 127, ?",
  "options": [
   "218",
   "216",
   "198",
   "224"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L06C1-S1",
  "lv": 7,
  "q": "Notice the pattern n³ + 2: 1³ + 2 = 3, 2³ + 2 = 10, 3³ + 2 = 29. What is 5³ + 2?",
  "options": [
   "125",
   "127",
   "137",
   "117"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L06C1-M",
  "sub_no": 1
 },
 {
  "id": "L06C1-S2",
  "lv": 7,
  "q": "Following the pattern n³ + 2, which value of n gives the 6th term?",
  "options": [
   "5",
   "7",
   "6",
   "4"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L06C1-M",
  "sub_no": 2
 },
 {
  "id": "L06C1-S3",
  "lv": 7,
  "q": "What is 6³?",
  "options": [
   "36",
   "126",
   "256",
   "216"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L06C1-M",
  "sub_no": 3
 },
 {
  "id": "L06C1-S4",
  "lv": 7,
  "q": "What is 216 + 2?",
  "options": [
   "218",
   "208",
   "228",
   "214"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L06C1-M",
  "sub_no": 4
 },
 {
  "id": "L06C2-M",
  "lv": 7,
  "q": "What is the output?\r\nint count = 0;\r\nfor (int i = 1; i <= 4; i++) {\r\n    for (int j = 1; j <= 4; j++) {\r\n        if (i == j) break;\r\n        count++;\r\n    }\r\n}\r\nprintf(\"%d\", count);",
  "options": [
   "6",
   "12",
   "16",
   "4"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L06C2-S1",
  "lv": 7,
  "q": "When i = 3, for which values of j does count++ execute before i == j breaks the inner loop?",
  "options": [
   "j = 1, 2, 3",
   "j = 1, 2",
   "j = 3, 4",
   "j = 1"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L06C2-M",
  "sub_no": 1
 },
 {
  "id": "L06C2-S2",
  "lv": 7,
  "q": "Does a break statement inside the inner loop exit the outer loop as well?",
  "options": [
   "Yes, it exits all enclosing loops",
   "Yes, whenever the outer guard fails",
   "No, only the innermost loop",
   "No, it skips one outer iteration"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L06C2-M",
  "sub_no": 2
 },
 {
  "id": "L06C2-S3",
  "lv": 7,
  "q": "How many times does count++ run when i = 1?",
  "options": [
   "1",
   "4",
   "3",
   "0"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L06C2-M",
  "sub_no": 3
 },
 {
  "id": "L06C2-S4",
  "lv": 7,
  "q": "What is 0 + 1 + 2 + 3?",
  "options": [
   "6",
   "10",
   "4",
   "5"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L06C2-M",
  "sub_no": 4
 },
 {
  "id": "L06C3-M",
  "lv": 7,
  "q": "A trader sells two articles for ₹9,900 each. On one he gains 10% and on the other he loses 10%. What is his overall profit or loss in rupees?",
  "options": [
   "₹200 loss",
   "No profit, no loss",
   "₹200 profit",
   "₹198 loss"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L06C3-S1",
  "lv": 7,
  "q": "When two items are sold at the same selling price with an equal gain and loss of x%, what is the net percentage change?",
  "options": [
   "0%",
   "x²/100 % loss",
   "x²/100 % profit",
   "2x % loss"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L06C3-M",
  "sub_no": 1
 },
 {
  "id": "L06C3-S2",
  "lv": 7,
  "q": "With x = 10%, the overall loss is 1%. If total Selling Price is ₹19,800 (which is 99% of total Cost Price), what is the total Cost Price?",
  "options": [
   "₹19,602",
   "₹19,998",
   "₹20,000",
   "₹20,200"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L06C3-M",
  "sub_no": 2
 },
 {
  "id": "L06C3-S3",
  "lv": 7,
  "q": "What is the combined selling price of both articles?",
  "options": [
   "₹9,900",
   "₹18,000",
   "₹20,000",
   "₹19,800"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L06C3-M",
  "sub_no": 3
 },
 {
  "id": "L06C3-S4",
  "lv": 7,
  "q": "If Cost Price is ₹20,000 and Selling Price is ₹19,800, what is the loss?",
  "options": [
   "₹200",
   "₹180",
   "₹220",
   "₹198"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L06C3-M",
  "sub_no": 4
 },
 {
  "id": "L06C4-M",
  "lv": 8,
  "q": "If p, q, and r are three distinct prime numbers such that p + q + r = 74 and p < q < r, what is the maximum possible value of r?",
  "options": [
   "67",
   "57",
   "69",
   "71"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L06C4-S1",
  "lv": 8,
  "q": "Since the sum of three primes is 74 (an even number), what must the smallest prime p be?",
  "options": [
   "3",
   "2",
   "5",
   "1"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L06C4-M",
  "sub_no": 1
 },
 {
  "id": "L06C4-S2",
  "lv": 8,
  "q": "With p = 2, we need q + r = 72. To maximize r, we minimize q. What is the smallest odd prime q that leaves r prime?",
  "options": [
   "3",
   "7",
   "5",
   "11"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L06C4-M",
  "sub_no": 2
 },
 {
  "id": "L06C4-S3",
  "lv": 8,
  "q": "Why does q = 3 not work when p = 2 and p + q + r = 74?",
  "options": [
   "q = 3 fails primality check",
   "r becomes an even integer",
   "p and q exceed half of 74",
   "r = 69 is divisible by 3"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L06C4-M",
  "sub_no": 3
 },
 {
  "id": "L06C4-S4",
  "lv": 8,
  "q": "Which number is the only even prime number?",
  "options": [
   "2",
   "0",
   "1",
   "4"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L06C4-M",
  "sub_no": 4
 },
 {
  "id": "L07C1-M",
  "lv": 8,
  "q": "A king has 1,000 bottles of wine, and exactly one is poisoned. The poison takes 24 hours to kill. What is the minimum number of tasters needed to find the poisoned bottle in exactly 24 hours?",
  "options": [
   "10",
   "32",
   "500",
   "9"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L07C1-S1",
  "lv": 8,
  "q": "Each taster either survives (0) or dies (1). With n tasters, how many distinct outcomes can be represented?",
  "options": [
   "2n",
   "2ⁿ",
   "n²",
   "n!"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L07C1-M",
  "sub_no": 1
 },
 {
  "id": "L07C1-S2",
  "lv": 8,
  "q": "What is the smallest integer n such that 2ⁿ ≥ 1,000?",
  "options": [
   "8",
   "9",
   "10",
   "11"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L07C1-M",
  "sub_no": 2
 },
 {
  "id": "L07C1-S3",
  "lv": 8,
  "q": "In binary labeling, bottle #5 (binary 0000000101) is tasted by which tasters?",
  "options": [
   "All tasters",
   "Taster 5 only",
   "Tasters 2 and 4",
   "Tasters 1 and 3"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L07C1-M",
  "sub_no": 3
 },
 {
  "id": "L07C1-S4",
  "lv": 8,
  "q": "What is 2 to the power of 10?",
  "options": [
   "1024",
   "524",
   "2048",
   "1048"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L07C1-M",
  "sub_no": 4
 },
 {
  "id": "L07C2-M",
  "lv": 8,
  "q": "Which word best completes the sentence: \"Rather than giving a direct answer, the spokesperson offered a ___ reply designed to avoid commitment.\"",
  "options": [
   "noncommittal",
   "candid",
   "laconic",
   "vehement"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L07C2-S1",
  "lv": 8,
  "q": "What does the word \"candid\" mean?",
  "options": [
   "Secretive and sly",
   "Truthful and straightforward",
   "Overly dramatic",
   "Boring and repetitive"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L07C2-M",
  "sub_no": 1
 },
 {
  "id": "L07C2-S2",
  "lv": 8,
  "q": "Which word describes someone who is forcefully passionate or intense in feeling?",
  "options": [
   "Apathetic",
   "Docile",
   "Vehement",
   "Timid"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L07C2-M",
  "sub_no": 2
 },
 {
  "id": "L07C2-S3",
  "lv": 8,
  "q": "A \"laconic\" speaker uses very ___ words.",
  "options": [
   "loud",
   "complex",
   "polite",
   "few"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L07C2-M",
  "sub_no": 3
 },
 {
  "id": "L07C2-S4",
  "lv": 8,
  "q": "To \"avoid commitment\" means to refuse to take a clear?",
  "options": [
   "stand or side",
   "breath",
   "holiday",
   "seat"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L07C2-M",
  "sub_no": 4
 },
 {
  "id": "L07C3-M",
  "lv": 8,
  "q": "A sum of money at simple interest amounts to ₹9,440 in 3 years and to ₹10,400 in 5 years. What is the annual rate of interest?",
  "options": [
   "6%",
   "5%",
   "8%",
   "7.5%"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L07C3-S1",
  "lv": 8,
  "q": "How much simple interest is earned in the 2 years between year 3 and year 5?",
  "options": [
   "₹1,040",
   "₹960",
   "₹480",
   "₹880"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L07C3-M",
  "sub_no": 1
 },
 {
  "id": "L07C3-S2",
  "lv": 8,
  "q": "If 1 year’s simple interest is ₹480, what is the original Principal (Amount at 3 years minus 3 years’ interest)?",
  "options": [
   "₹8,480",
   "₹8,960",
   "₹8,000",
   "₹7,500"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L07C3-M",
  "sub_no": 2
 },
 {
  "id": "L07C3-S3",
  "lv": 8,
  "q": "In simple interest, the interest earned every year on the same principal is?",
  "options": [
   "Doubled each year",
   "Increasing",
   "Decreasing",
   "Constant"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L07C3-M",
  "sub_no": 3
 },
 {
  "id": "L07C3-S4",
  "lv": 8,
  "q": "What is (480 / 8000) × 100%?",
  "options": [
   "6%",
   "8%",
   "5%",
   "4%"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L07C3-M",
  "sub_no": 4
 },
 {
  "id": "L07C4-M",
  "lv": 9,
  "q": "What is the remainder when (17^23 + 29^23) is divided by 23?",
  "options": [
   "0",
   "1",
   "22",
   "17"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L07C4-S1",
  "lv": 9,
  "q": "For any odd positive integer n, (aⁿ + bⁿ) is always divisible by?",
  "options": [
   "a − b",
   "a + b",
   "a × b",
   "a² + b²"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L07C4-M",
  "sub_no": 1
 },
 {
  "id": "L07C4-S2",
  "lv": 9,
  "q": "Since 23 is odd, (17^23 + 29^23) is divisible by 17 + 29 = 46. Since 46 is a multiple of 23, the remainder is?",
  "options": [
   "23",
   "2",
   "0",
   "13"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L07C4-M",
  "sub_no": 2
 },
 {
  "id": "L07C4-S3",
  "lv": 9,
  "q": "Is 23 an even number or an odd number?",
  "options": [
   "Even",
   "Prime only",
   "Composite",
   "Odd"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L07C4-M",
  "sub_no": 3
 },
 {
  "id": "L07C4-S4",
  "lv": 9,
  "q": "What is 17 + 29?",
  "options": [
   "46",
   "36",
   "44",
   "56"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L07C4-M",
  "sub_no": 4
 },
 {
  "id": "L08C1-M",
  "lv": 9,
  "q": "What is the output?\r\nint x = -5;\r\nunsigned int y = 10;\r\nif (x > y) printf(\"Greater \"); else printf(\"Smaller \");\r\nprintf(\"%d\", (int)(sizeof(char) + sizeof(int) > 4));",
  "options": [
   "Greater 1",
   "Smaller 1",
   "Greater 0",
   "Smaller 0"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L08C1-S1",
  "lv": 9,
  "q": "When comparing int x = -5 with unsigned int y = 10 in C, what happens to x?",
  "options": [
   "It stays signed -5 during compare",
   "It converts to a large unsigned int",
   "It promotes both operands to long long",
   "It truncates to zero before compare"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L08C1-M",
  "sub_no": 1
 },
 {
  "id": "L08C1-S2",
  "lv": 9,
  "q": "On a standard 32-bit/64-bit system where sizeof(int) is 4, what is sizeof(char) + sizeof(int)?",
  "options": [
   "4",
   "8",
   "5",
   "2"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L08C1-M",
  "sub_no": 2
 },
 {
  "id": "L08C1-S3",
  "lv": 9,
  "q": "What does the relational expression (5 > 4) evaluate to in C?",
  "options": [
   "true",
   "5",
   "0",
   "1"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L08C1-M",
  "sub_no": 3
 },
 {
  "id": "L08C1-S4",
  "lv": 9,
  "q": "In C, sizeof(char) is always guaranteed to be?",
  "options": [
   "1",
   "2",
   "4",
   "8"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L08C1-M",
  "sub_no": 4
 },
 {
  "id": "L08C2-M",
  "lv": 9,
  "q": "Three suspects—P, Q, and R—are questioned. P says: \"Q is lying.\" Q says: \"R is lying.\" R says: \"Both P and Q are lying.\" If each person either always tells the truth or always lies, who is telling the truth?",
  "options": [
   "Only Q",
   "Only P",
   "Only R",
   "Both P and R"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L08C2-S1",
  "lv": 9,
  "q": "Suppose R is telling the truth. Then P and Q are both lying. If P is lying when saying \"Q is lying\", what must Q be?",
  "options": [
   "A liar",
   "A truth-teller",
   "Either truth-teller or liar",
   "Cannot be deduced from R"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L08C2-M",
  "sub_no": 1
 },
 {
  "id": "L08C2-S2",
  "lv": 9,
  "q": "Since R cannot be a truth-teller, R must be a liar. If R is a liar, Q’s statement (\"R is lying\") is?",
  "options": [
   "False",
   "Impossible",
   "True",
   "Unrelated"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L08C2-M",
  "sub_no": 2
 },
 {
  "id": "L08C2-S3",
  "lv": 9,
  "q": "Since Q is telling the truth, P’s statement (\"Q is lying\") must be?",
  "options": [
   "True",
   "Partially true",
   "Unproven",
   "False"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L08C2-M",
  "sub_no": 3
 },
 {
  "id": "L08C2-S4",
  "lv": 9,
  "q": "If someone always lies, every statement they make is?",
  "options": [
   "False",
   "True",
   "Sometimes true",
   "A question"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L08C2-M",
  "sub_no": 4
 },
 {
  "id": "L08C3-M",
  "lv": 10,
  "q": "In a game show, a prize is behind 1 of 3 doors. You pick Door 1. The host, who knows where the prize is, opens Door 3 to reveal it is empty and offers you the chance to switch to Door 2. What is your probability of winning if you switch?",
  "options": [
   "2/3",
   "1/2",
   "1/3",
   "3/4"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L08C3-S1",
  "lv": 10,
  "q": "When you initially pick Door 1, what is the probability that the prize is behind one of the OTHER two doors combined?",
  "options": [
   "1/3",
   "2/3",
   "1/2",
   "1"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L08C3-M",
  "sub_no": 1
 },
 {
  "id": "L08C3-S2",
  "lv": 10,
  "q": "Does the host opening a known empty door change the 1/3 probability of your original choice (Door 1)?",
  "options": [
   "Yes, it becomes 1/2",
   "Yes, it becomes 0",
   "No, it remains 1/3",
   "Yes, it becomes 2/3"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L08C3-M",
  "sub_no": 2
 },
 {
  "id": "L08C3-S3",
  "lv": 10,
  "q": "If you initially picked an empty door (2/3 chance), what happens when you switch?",
  "options": [
   "You lose",
   "You tie",
   "The host opens your door",
   "You are guaranteed to win"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L08C3-M",
  "sub_no": 3
 },
 {
  "id": "L08C3-S4",
  "lv": 10,
  "q": "What is 1 − 1/3?",
  "options": [
   "2/3",
   "1/3",
   "1/2",
   "3/2"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L08C3-M",
  "sub_no": 4
 },
 {
  "id": "L08C4-M",
  "lv": 10,
  "q": "Choose the correct words: \"The principal decided to ___ the student’s apology, noting that everyone ___ Mark was ___ to the new rules.\"",
  "options": [
   "accept, except, amenable",
   "except, accept, amenable",
   "accept, accept, amendable",
   "except, except, amendable"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L08C4-S1",
  "lv": 10,
  "q": "Which word means \"to receive willingly or agree to\"?",
  "options": [
   "Except",
   "Accept",
   "Expect",
   "Exempt"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L08C4-M",
  "sub_no": 1
 },
 {
  "id": "L08C4-S2",
  "lv": 10,
  "q": "Which preposition/conjunction means \"not including\" or \"other than\"?",
  "options": [
   "Accept",
   "Aspect",
   "Except",
   "Access"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L08C4-M",
  "sub_no": 2
 },
 {
  "id": "L08C4-S3",
  "lv": 10,
  "q": "Someone who is open and responsive to suggestion or rules is described as?",
  "options": [
   "Averse",
   "Hostile",
   "Obstinate",
   "Amenable"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L08C4-M",
  "sub_no": 3
 },
 {
  "id": "L08C4-S4",
  "lv": 10,
  "q": "\"Amenable\" is typically followed by which preposition?",
  "options": [
   "to",
   "from",
   "of",
   "at"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L08C4-M",
  "sub_no": 4
 },
 {
  "id": "L09C1-M",
  "lv": 10,
  "q": "What is the remainder when 3^2026 is divided by 10?",
  "options": [
   "9",
   "3",
   "7",
   "1"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L09C1-S1",
  "lv": 10,
  "q": "The units digits (remainders mod 10) of 3¹, 3², 3³, 3⁴ repeat in what cycle?",
  "options": [
   "1, 3, 9, 7",
   "3, 9, 7, 1",
   "3, 6, 9, 2",
   "9, 7, 1, 3"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L09C1-M",
  "sub_no": 1
 },
 {
  "id": "L09C1-S2",
  "lv": 10,
  "q": "What is the remainder when the exponent 2026 is divided by the cycle length 4?",
  "options": [
   "0",
   "1",
   "2",
   "3"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L09C1-M",
  "sub_no": 2
 },
 {
  "id": "L09C1-S3",
  "lv": 10,
  "q": "Finding the remainder when a number is divided by 10 is the same as finding its?",
  "options": [
   "First digit",
   "Sum of digits",
   "Number of digits",
   "Last (units) digit"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L09C1-M",
  "sub_no": 3
 },
 {
  "id": "L09C1-S4",
  "lv": 10,
  "q": "What is 3 squared (3²)?",
  "options": [
   "9",
   "6",
   "27",
   "3"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L09C1-M",
  "sub_no": 4
 },
 {
  "id": "L09C2-M",
  "lv": 10,
  "q": "A is twice as efficient as B, and together they finish a project in 14 days. If C is 25% less efficient than A, how many days will B and C together take to finish the same project?",
  "options": [
   "16.8 days",
   "15.8 days",
   "17.2 days",
   "14.8 days"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L09C2-S1",
  "lv": 10,
  "q": "Let B’s daily efficiency be 2 units. Then A’s efficiency is 4 units. What is C’s efficiency (25% less than A)?",
  "options": [
   "1.5 units",
   "3 units",
   "2.5 units",
   "3.5 units"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L09C2-M",
  "sub_no": 1
 },
 {
  "id": "L09C2-S2",
  "lv": 10,
  "q": "With A + B = 6 units/day for 14 days, what is the total work?",
  "options": [
   "74 units",
   "94 units",
   "84 units",
   "78 units"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L09C2-M",
  "sub_no": 2
 },
 {
  "id": "L09C2-S3",
  "lv": 10,
  "q": "What is the combined daily efficiency of B and C?",
  "options": [
   "6 units/day",
   "4.5 units/day",
   "7 units/day",
   "5 units/day"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L09C2-M",
  "sub_no": 3
 },
 {
  "id": "L09C2-S4",
  "lv": 10,
  "q": "What is 84 ÷ 5?",
  "options": [
   "16.8",
   "16.4",
   "17.2",
   "15.8"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L09C2-M",
  "sub_no": 4
 },
 {
  "id": "L09C3-M",
  "lv": 11,
  "q": "Six friends A, B, C, D, E, and F sit around a circular table facing the center. A sits opposite D. B sits immediately to the right of A. E sits immediately to the left of D. C is not adjacent to A. Who sits directly opposite B?",
  "options": [
   "C",
   "F",
   "E",
   "D"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L09C3-S1",
  "lv": 11,
  "q": "Around a 6-seat circle facing the center, if A is at Seat 1 and D is opposite A at Seat 4, which seat is immediately to the right of A?",
  "options": [
   "Seat 2",
   "Seat 6",
   "Seat 3",
   "Seat 5"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L09C3-M",
  "sub_no": 1
 },
 {
  "id": "L09C3-S2",
  "lv": 11,
  "q": "Facing the center, moving clockwise from Seat 1 goes to Seat 2 (immediately left of A). With B at Seat 6 and E at Seat 5 (immediately left/clockwise of D at Seat 4), which seats remain empty?",
  "options": [
   "Seats 3 and 4",
   "Seats 1 and 6",
   "Seats 2 and 3",
   "Seats 4 and 5"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L09C3-M",
  "sub_no": 2
 },
 {
  "id": "L09C3-S3",
  "lv": 11,
  "q": "Since Seat 2 is adjacent to A (Seat 1), C cannot sit at Seat 2 and must sit at?",
  "options": [
   "Seat 1",
   "Seat 6",
   "Seat 4",
   "Seat 3"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L09C3-M",
  "sub_no": 3
 },
 {
  "id": "L09C3-S4",
  "lv": 11,
  "q": "Around a 6-seat circular table, which seat sits directly opposite Seat 6 (B)?",
  "options": [
   "Seat 3",
   "Seat 2",
   "Seat 4",
   "Seat 5"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L09C3-M",
  "sub_no": 4
 },
 {
  "id": "L09C4-M",
  "lv": 11,
  "q": "What is the output?\r\nint i, j;\r\nfor (i = 1, j = 16; i < j; i <<= 1, j >>= 1);\r\nprintf(\"%d %d\", i, j);",
  "options": [
   "4 4",
   "8 2",
   "2 8",
   "16 1"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L09C4-S1",
  "lv": 11,
  "q": "After the first iteration update (i <<= 1, j >>= 1) starting from i = 1, j = 16, what are i and j?",
  "options": [
   "1 and 16",
   "2 and 8",
   "4 and 4",
   "2 and 16"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L09C4-M",
  "sub_no": 1
 },
 {
  "id": "L09C4-S2",
  "lv": 11,
  "q": "When i becomes 4 and j becomes 4, what does the loop condition i < j evaluate to?",
  "options": [
   "1 (true)",
   "4",
   "0 (false)",
   "Compile error"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L09C4-M",
  "sub_no": 2
 },
 {
  "id": "L09C4-S3",
  "lv": 11,
  "q": "In C, what does the bitwise left-shift assignment i <<= 1 do to a positive integer i?",
  "options": [
   "Subtracts 1",
   "Divides by 2",
   "Adds 1",
   "Multiplies by 2"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L09C4-M",
  "sub_no": 3
 },
 {
  "id": "L09C4-S4",
  "lv": 11,
  "q": "What does the semicolon at the end of the for(...) line mean?",
  "options": [
   "The loop has an empty body",
   "The loop executes once only",
   "The next block stays inside it",
   "The update step is skipped"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L09C4-M",
  "sub_no": 4
 },
 {
  "id": "L10C1-M",
  "lv": 11,
  "q": "Four hikers must cross a narrow bridge at night with one torch. At most two can cross at a time, moving at the slower person’s pace. Their crossing times are 1, 2, 7, and 10 minutes. What is the minimum total time to get all four across?",
  "options": [
   "17 minutes",
   "19 minutes",
   "21 minutes",
   "20 minutes"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L10C1-S1",
  "lv": 11,
  "q": "To avoid pairing the two slowest hikers (7 and 10) separately with the fastest hiker, who should cross together after 1 and 2 cross first?",
  "options": [
   "1 and 10",
   "7 and 10",
   "2 and 7",
   "1 and 7"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L10C1-M",
  "sub_no": 1
 },
 {
  "id": "L10C1-S2",
  "lv": 11,
  "q": "If 1 and 2 cross first (2 min), 1 returns with the torch (1 min), and 7 and 10 cross together (10 min), who brings the torch back next?",
  "options": [
   "Hiker 7",
   "Hiker 10",
   "Hiker 2",
   "Hiker 1"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L10C1-M",
  "sub_no": 2
 },
 {
  "id": "L10C1-S3",
  "lv": 11,
  "q": "Adding the step times: 2 + 1 + 10 + 2 + 2 equals how many minutes?",
  "options": [
   "21",
   "18",
   "20",
   "17"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L10C1-M",
  "sub_no": 3
 },
 {
  "id": "L10C1-S4",
  "lv": 11,
  "q": "Why is 17 minutes the true minimum crossing time rather than 19 minutes?",
  "options": [
   "The two slowest hikers cross together in a single 10-minute trip",
   "The torch is thrown across",
   "Three hikers cross at once",
   "The 1-minute hiker carries the 10-minute hiker"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L10C1-M",
  "sub_no": 4
 },
 {
  "id": "L10C2-M",
  "lv": 12,
  "q": "Fill in the blanks: \"___ Amazon is ___ longest river in South America, and its basin is rich ___ biodiversity.\"",
  "options": [
   "The, the, in",
   "No article, the, with",
   "The, a, in",
   "No article, a, with"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L10C2-S1",
  "lv": 12,
  "q": "Which article is always used before the names of major rivers, seas, and oceans?",
  "options": [
   "a",
   "the",
   "an",
   "no article"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L10C2-M",
  "sub_no": 1
 },
 {
  "id": "L10C2-S2",
  "lv": 12,
  "q": "Superlative adjectives like \"longest\" and \"tallest\" are normally preceded by which article?",
  "options": [
   "a",
   "an",
   "the",
   "any"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L10C2-M",
  "sub_no": 2
 },
 {
  "id": "L10C2-S3",
  "lv": 12,
  "q": "Which preposition correctly completes the phrase \"rich ___ natural resources\"?",
  "options": [
   "of",
   "from",
   "at",
   "in"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L10C2-M",
  "sub_no": 3
 },
 {
  "id": "L10C2-S4",
  "lv": 12,
  "q": "Why is no article used before \"South America\"?",
  "options": [
   "Most continents and countries take zero article",
   "Directional nouns like South forbid any article",
   "Proper adjectives require zero article by rule",
   "Two-word geographical phrases drop every article"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L10C2-M",
  "sub_no": 4
 },
 {
  "id": "L10C3-M",
  "lv": 12,
  "q": "A dishonest merchant professes to sell goods at cost price, but uses a false weight of 800 g instead of 1 kg. What is his actual profit percentage?",
  "options": [
   "25%",
   "20%",
   "22.5%",
   "15%"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L10C3-S1",
  "lv": 12,
  "q": "If 1,000 g costs the merchant ₹1,000, how much did the 800 g he actually hands over cost him?",
  "options": [
   "₹1,000",
   "₹800",
   "₹200",
   "₹900"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L10C3-M",
  "sub_no": 1
 },
 {
  "id": "L10C3-S2",
  "lv": 12,
  "q": "He collects ₹1,000 for goods that cost him ₹800. What is his profit in rupees?",
  "options": [
   "₹160",
   "₹250",
   "₹200",
   "₹180"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L10C3-M",
  "sub_no": 2
 },
 {
  "id": "L10C3-S3",
  "lv": 12,
  "q": "Profit percentage is always calculated on the actual?",
  "options": [
   "Marked price",
   "Selling price",
   "False weight",
   "Cost price"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L10C3-M",
  "sub_no": 3
 },
 {
  "id": "L10C3-S4",
  "lv": 12,
  "q": "What is (200 / 800) × 100%?",
  "options": [
   "25%",
   "20%",
   "15%",
   "40%"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L10C3-M",
  "sub_no": 4
 },
 {
  "id": "L10C4-M",
  "lv": 12,
  "q": "₹15,000 is lent out in two parts: one at 8% per annum and the other at 12% per annum simple interest. If the total annual interest is ₹1,440, how much was lent at 12%?",
  "options": [
   "₹6,000",
   "₹9,000",
   "₹6,500",
   "₹7,000"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L10C4-S1",
  "lv": 12,
  "q": "If all ₹15,000 had been lent at 8% for 1 year, how much simple interest would it yield?",
  "options": [
   "₹1,440",
   "₹1,200",
   "₹1,320",
   "₹1,120"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L10C4-M",
  "sub_no": 1
 },
 {
  "id": "L10C4-S2",
  "lv": 12,
  "q": "The actual interest (₹1,440) is ₹240 higher because part of the money earned an extra 4% (12% − 8%). 4% of what amount equals ₹240?",
  "options": [
   "₹5,500",
   "₹6,500",
   "₹6,000",
   "₹7,000"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L10C4-M",
  "sub_no": 2
 },
 {
  "id": "L10C4-S3",
  "lv": 12,
  "q": "What is the formula for Simple Interest (SI)?",
  "options": [
   "P + R + T",
   "(P × R) / (100 × T)",
   "P(1 + R/100)^T",
   "(P × R × T) / 100"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L10C4-M",
  "sub_no": 3
 },
 {
  "id": "L10C4-S4",
  "lv": 12,
  "q": "If 4% of P is 240, what is 1% of P?",
  "options": [
   "60",
   "40",
   "80",
   "50"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L10C4-M",
  "sub_no": 4
 },
 {
  "id": "L11C1-M",
  "lv": 13,
  "q": "What is the output?\r\nint x = 1;\r\nswitch (x++) {\r\n    case 1: x += 2;\r\n    case 2: x += 3; break;\r\n    default: x += 4;\r\n}\r\nprintf(\"%d\", x);",
  "options": [
   "7",
   "6",
   "10",
   "5"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L11C1-S1",
  "lv": 13,
  "q": "In switch (x++), which case label does the switch match when x starts at 1?",
  "options": [
   "case 2",
   "case 1",
   "default",
   "None"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L11C1-M",
  "sub_no": 1
 },
 {
  "id": "L11C1-S2",
  "lv": 13,
  "q": "Immediately after evaluating x++ in the switch header, what is the value of x before entering case 1?",
  "options": [
   "1",
   "3",
   "2",
   "0"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L11C1-M",
  "sub_no": 2
 },
 {
  "id": "L11C1-S3",
  "lv": 13,
  "q": "Because case 1 has no break statement, what happens after x += 2 executes?",
  "options": [
   "Control exits the switch block",
   "Control jumps straight to default",
   "Control re-evaluates switch header",
   "Execution falls through into case 2"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L11C1-M",
  "sub_no": 3
 },
 {
  "id": "L11C1-S4",
  "lv": 13,
  "q": "What is 2 + 2 + 3?",
  "options": [
   "7",
   "6",
   "8",
   "5"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L11C1-M",
  "sub_no": 4
 },
 {
  "id": "L11C2-M",
  "lv": 13,
  "q": "Four bells toll at intervals of 12, 15, 18, and 20 seconds respectively. If they toll together at 8:00:00 AM, how many times will they toll together between 8:00:00 AM and 8:30:00 AM (inclusive of both endpoints)?",
  "options": [
   "11",
   "10",
   "9",
   "12"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L11C2-S1",
  "lv": 13,
  "q": "What is the LCM of 12, 15, 18, and 20 seconds?",
  "options": [
   "120 seconds",
   "180 seconds",
   "360 seconds",
   "90 seconds"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L11C2-M",
  "sub_no": 1
 },
 {
  "id": "L11C2-S2",
  "lv": 13,
  "q": "180 seconds is equal to how many minutes?",
  "options": [
   "2 minutes",
   "4 minutes",
   "3 minutes",
   "5 minutes"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L11C2-M",
  "sub_no": 2
 },
 {
  "id": "L11C2-S3",
  "lv": 13,
  "q": "In a 30-minute span, how many 3-minute intervals occur?",
  "options": [
   "9",
   "11",
   "15",
   "10"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L11C2-M",
  "sub_no": 3
 },
 {
  "id": "L11C2-S4",
  "lv": 13,
  "q": "When counting tolling events inclusive of both the start (t = 0) and end (t = 30), we add ___ to the number of intervals.",
  "options": [
   "1",
   "2",
   "0",
   "3"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L11C2-M",
  "sub_no": 4
 },
 {
  "id": "L11C3-M",
  "lv": 13,
  "q": "Choose the word that is MOST OPPOSITE in meaning to \"UBIQUITOUS\" and the word MOST SIMILAR in meaning to \"PRAGMATIC\":",
  "options": [
   "Scarce, Practical",
   "Omnipresent, Idealistic",
   "Rare, Theoretical",
   "Pervasive, Realistic"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L11C3-S1",
  "lv": 13,
  "q": "What does \"ubiquitous\" mean?",
  "options": [
   "Extremely expensive",
   "Present or found everywhere",
   "Hidden underground",
   "Ancient and forgotten"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L11C3-M",
  "sub_no": 1
 },
 {
  "id": "L11C3-S2",
  "lv": 13,
  "q": "Which word is an antonym of \"ubiquitous\"?",
  "options": [
   "Omnipresent",
   "Universal",
   "Scarce",
   "Widespread"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L11C3-M",
  "sub_no": 2
 },
 {
  "id": "L11C3-S3",
  "lv": 13,
  "q": "A \"pragmatic\" approach deals with things sensibly and?",
  "options": [
   "Emotionally",
   "Impractically",
   "Superstitiously",
   "Realistically"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L11C3-M",
  "sub_no": 3
 },
 {
  "id": "L11C3-S4",
  "lv": 13,
  "q": "Which word is a direct synonym of \"practical\"?",
  "options": [
   "Pragmatic",
   "Fanciful",
   "Abstract",
   "Vague"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L11C3-M",
  "sub_no": 4
 },
 {
  "id": "L11C4-M",
  "lv": 13,
  "q": "In a certain code, SYSTEM is written as TAVXJS (shifts +1, +2, +3, +4, +5, +6). How is BINARY written in that code?",
  "options": [
   "CKQEWE",
   "CKQEXD",
   "CJQEWE",
   "CKPDWE"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L11C4-S1",
  "lv": 13,
  "q": "What do the first three letters B(2), I(9), N(14) become after shifting by +1, +2, +3 respectively?",
  "options": [
   "C, K, P",
   "C, K, Q",
   "C, J, Q",
   "D, K, Q"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L11C4-M",
  "sub_no": 1
 },
 {
  "id": "L11C4-S2",
  "lv": 13,
  "q": "In the English alphabet (Z = 26), what letter is 6 places after Y(25) when wrapping around?",
  "options": [
   "D",
   "F",
   "E",
   "C"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L11C4-M",
  "sub_no": 2
 },
 {
  "id": "L11C4-S3",
  "lv": 13,
  "q": "What letter is 5 places after R(18)?",
  "options": [
   "V",
   "X",
   "U",
   "W"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L11C4-M",
  "sub_no": 3
 },
 {
  "id": "L11C4-S4",
  "lv": 13,
  "q": "What is the 1st letter of the alphabet + 4 places?",
  "options": [
   "E",
   "D",
   "F",
   "C"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L11C4-M",
  "sub_no": 4
 },
 {
  "id": "L12C1-M",
  "lv": 14,
  "q": "You have an unmarked 5-litre jug, an unmarked 3-litre jug, and an unlimited water supply. What is the minimum number of actions (fill, empty, or pour from one jug to the other) required to measure out exactly 4 litres in the 5-litre jug?",
  "options": [
   "6",
   "4",
   "5",
   "8"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L12C1-S1",
  "lv": 14,
  "q": "Step 1: Fill the 5L jug (5, 0). Step 2: Pour into the 3L jug until full (2, 3). Step 3: Empty the 3L jug (2, 0). Step 4: Pour the 2L from the 5L jug into the 3L jug. What is the state now?",
  "options": [
   "(2, 2)",
   "(0, 2)",
   "(2, 0)",
   "(3, 2)"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L12C1-M",
  "sub_no": 1
 },
 {
  "id": "L12C1-S2",
  "lv": 14,
  "q": "From state (0, 2), Step 5 fills the 5L jug to get (5, 2). Step 6 pours from the 5L jug into the 3L jug until full. How much water fits into the 3L jug in Step 6?",
  "options": [
   "2 litres",
   "3 litres",
   "1 litre",
   "0 litres"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L12C1-M",
  "sub_no": 2
 },
 {
  "id": "L12C1-S3",
  "lv": 14,
  "q": "After pouring 1 litre out of the full 5-litre jug, how much water remains in the 5-litre jug?",
  "options": [
   "5 litres",
   "3 litres",
   "2 litres",
   "4 litres"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L12C1-M",
  "sub_no": 3
 },
 {
  "id": "L12C1-S4",
  "lv": 14,
  "q": "Why is it possible to measure 4 litres using 5L and 3L jugs?",
  "options": [
   "5 and 3 are coprime (GCD = 1)",
   "4 is half of 8",
   "Both jugs have halfway marks",
   "3 divides 5 evenly"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L12C1-M",
  "sub_no": 4
 },
 {
  "id": "L12C2-M",
  "lv": 14,
  "q": "A container holds 60 litres of pure milk. 12 litres of milk are drawn out and replaced with water. This entire operation is performed twice in total. What is the final ratio of milk to water in the container?",
  "options": [
   "16 : 9",
   "9 : 16",
   "4 : 1",
   "12 : 13"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L12C2-S1",
  "lv": 14,
  "q": "In each operation, what fraction of the mixture is removed?",
  "options": [
   "1/4",
   "1/5",
   "1/6",
   "1/12"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L12C2-M",
  "sub_no": 1
 },
 {
  "id": "L12C2-S2",
  "lv": 14,
  "q": "After 2 operations, the remaining milk is 60 × (1 − 1/5)². What is (4/5)²?",
  "options": [
   "8/25",
   "16/5",
   "16/25",
   "9/25"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L12C2-M",
  "sub_no": 2
 },
 {
  "id": "L12C2-S3",
  "lv": 14,
  "q": "If 16/25 of the total mixture is milk, what fraction of the mixture is water?",
  "options": [
   "16/25",
   "1/5",
   "4/25",
   "9/25"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L12C2-M",
  "sub_no": 3
 },
 {
  "id": "L12C2-S4",
  "lv": 14,
  "q": "What is 12 / 60 simplified to lowest terms?",
  "options": [
   "1/5",
   "1/6",
   "1/4",
   "2/5"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L12C2-M",
  "sub_no": 4
 },
 {
  "id": "L12C3-M",
  "lv": 14,
  "q": "Find the greatest number that will divide 43, 91, and 183 so as to leave the same remainder in each case.",
  "options": [
   "4",
   "7",
   "9",
   "13"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L12C3-S1",
  "lv": 14,
  "q": "To leave the same remainder, the required divisor must divide the pairwise differences: (91 − 43), (183 − 91), and (183 − 43). What are these three differences?",
  "options": [
   "48, 94, 140",
   "48, 92, 140",
   "42, 90, 182",
   "44, 92, 140"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L12C3-M",
  "sub_no": 1
 },
 {
  "id": "L12C3-S2",
  "lv": 14,
  "q": "What is the HCF of 48, 92, and 140?",
  "options": [
   "2",
   "8",
   "4",
   "12"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L12C3-M",
  "sub_no": 2
 },
 {
  "id": "L12C3-S3",
  "lv": 14,
  "q": "When 43, 91, and 183 are each divided by 4, what is the common remainder?",
  "options": [
   "1",
   "2",
   "0",
   "3"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L12C3-M",
  "sub_no": 3
 },
 {
  "id": "L12C3-S4",
  "lv": 14,
  "q": "What is 91 − 43?",
  "options": [
   "48",
   "52",
   "46",
   "38"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L12C3-M",
  "sub_no": 4
 },
 {
  "id": "L12C4-M",
  "lv": 15,
  "q": "What is the output?\r\nint a = 5, b = 9;\r\na ^= b; b ^= a; a ^= b;\r\nfor (int k = 0; k < 2; k++) a -= b;\r\nprintf(\"%d %d\", a, b);",
  "options": [
   "-1 5",
   "5 9",
   "-5 9",
   "4 5"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L12C4-S1",
  "lv": 15,
  "q": "What do the three XOR statements (a ^= b; b ^= a; a ^= b;) do to a = 5 and b = 9?",
  "options": [
   "Assigns both to their bitwise OR",
   "Swaps a and b to get 9 and 5",
   "Clears both variables to zero",
   "Copies b into a to get 9 and 9"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L12C4-M",
  "sub_no": 1
 },
 {
  "id": "L12C4-S2",
  "lv": 15,
  "q": "After swapping (a = 9, b = 5), the loop runs twice executing a -= b each time. What is 9 − 5 − 5?",
  "options": [
   "4",
   "0",
   "-1",
   "-5"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L12C4-M",
  "sub_no": 2
 },
 {
  "id": "L12C4-S3",
  "lv": 15,
  "q": "What is x ^ x for any integer x in C?",
  "options": [
   "1",
   "x",
   "-1",
   "0"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L12C4-M",
  "sub_no": 3
 },
 {
  "id": "L12C4-S4",
  "lv": 15,
  "q": "In C, ^ represents which operator?",
  "options": [
   "Bitwise XOR",
   "Exponentiation (power)",
   "Bitwise AND",
   "Logical OR"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L12C4-M",
  "sub_no": 4
 },
 {
  "id": "L13C1-M",
  "lv": 15,
  "q": "Choose the correct words: \"The detective’s ___ analysis uncovered an ___ plot that the culprit tried to ___ during questioning.\"",
  "options": [
   "astute, illicit, elude",
   "elude, elicit, astute",
   "astute, elicit, illude",
   "obtuse, illicit, allude"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L13C1-S1",
  "lv": 15,
  "q": "Which adjective means \"forbidden by law, rules, or custom\"?",
  "options": [
   "Elicit",
   "Illicit",
   "Implicit",
   "Explicit"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L13C1-M",
  "sub_no": 1
 },
 {
  "id": "L13C1-S2",
  "lv": 15,
  "q": "Which verb means \"to evade or escape from (a danger, enemy, or pursuer)\"?",
  "options": [
   "Allude",
   "Elicit",
   "Elude",
   "Delude"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L13C1-M",
  "sub_no": 2
 },
 {
  "id": "L13C1-S3",
  "lv": 15,
  "q": "Someone who is shrewd and able to accurately assess situations is?",
  "options": [
   "Obtuse",
   "Naive",
   "Gullible",
   "Astute"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L13C1-M",
  "sub_no": 3
 },
 {
  "id": "L13C1-S4",
  "lv": 15,
  "q": "To \"elicit\" a response means to?",
  "options": [
   "Draw out or evoke it",
   "Run away from it",
   "Make it illegal",
   "Hide it completely"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L13C1-M",
  "sub_no": 4
 },
 {
  "id": "L13C2-M",
  "lv": 15,
  "q": "Rohan walks 15 m North, turns right and walks 20 m, turns right and walks 30 m, turns right and walks 28 m. How far is he from his starting point?",
  "options": [
   "17 m",
   "23 m",
   "15 m",
   "25 m"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L13C2-S1",
  "lv": 15,
  "q": "Tracking North-South: +15 m North, then −30 m South gives what net displacement?",
  "options": [
   "15 m North",
   "15 m South",
   "45 m South",
   "0 m"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L13C2-M",
  "sub_no": 1
 },
 {
  "id": "L13C2-S2",
  "lv": 15,
  "q": "Tracking East-West: +20 m East (first right turn), then −28 m West (third right turn) gives what net displacement?",
  "options": [
   "8 m East",
   "48 m West",
   "8 m West",
   "20 m West"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L13C2-M",
  "sub_no": 2
 },
 {
  "id": "L13C2-S3",
  "lv": 15,
  "q": "Using Pythagoras theorem on perpendicular legs of 15 m and 8 m, what is √(15² + 8²)?",
  "options": [
   "23 m",
   "13 m",
   "19 m",
   "17 m"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L13C2-M",
  "sub_no": 3
 },
 {
  "id": "L13C2-S4",
  "lv": 15,
  "q": "If you are facing North and turn right, which direction do you face?",
  "options": [
   "East",
   "West",
   "South",
   "North-West"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L13C2-M",
  "sub_no": 4
 },
 {
  "id": "L13C3-M",
  "lv": 15,
  "q": "There are 100 closed lockers numbered 1 to 100. Student 1 opens all of them. Student 2 toggles every 2nd locker, Student 3 toggles every 3rd, and so on up to Student 100. How many lockers remain open at the end?",
  "options": [
   "10",
   "50",
   "9",
   "11"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L13C3-S1",
  "lv": 15,
  "q": "A locker starts closed, so it ends up OPEN only if it is toggled an ___ number of times.",
  "options": [
   "even",
   "odd",
   "infinite",
   "prime"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L13C3-M",
  "sub_no": 1
 },
 {
  "id": "L13C3-S2",
  "lv": 15,
  "q": "Locker k is toggled once for each positive divisor of k. Which numbers have an odd number of positive divisors?",
  "options": [
   "Prime numbers",
   "Even numbers",
   "Perfect squares",
   "Multiples of 10"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L13C3-M",
  "sub_no": 2
 },
 {
  "id": "L13C3-S3",
  "lv": 15,
  "q": "Why does a perfect square like 36 have an odd number of divisors?",
  "options": [
   "It is divisible by both 2 and 3",
   "It has more than two prime factors",
   "It lies below the square-root bound",
   "Its root 6 multiplies with itself"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L13C3-M",
  "sub_no": 3
 },
 {
  "id": "L13C3-S4",
  "lv": 15,
  "q": "How many perfect squares are there from 1 to 100 (1², 2², ..., 10²)?",
  "options": [
   "10",
   "9",
   "11",
   "8"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L13C3-M",
  "sub_no": 4
 },
 {
  "id": "L13C4-M",
  "lv": 16,
  "q": "Simplify: (0.75 × 0.75 × 0.75 + 0.25 × 0.25 × 0.25) ÷ (0.75 × 0.75 − 0.75 × 0.25 + 0.25 × 0.25)",
  "options": [
   "1",
   "0.5",
   "0.25",
   "1.25"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L13C4-S1",
  "lv": 16,
  "q": "Using the algebraic identity a³ + b³ = (a + b)(a² − ab + b²), what does (a³ + b³) ÷ (a² − ab + b²) simplify to?",
  "options": [
   "a − b",
   "a + b",
   "ab",
   "a² + b²"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L13C4-M",
  "sub_no": 1
 },
 {
  "id": "L13C4-S2",
  "lv": 16,
  "q": "Letting a = 0.75 and b = 0.25, what is a + b?",
  "options": [
   "0.50",
   "0.90",
   "1.00",
   "1.50"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L13C4-M",
  "sub_no": 2
 },
 {
  "id": "L13C4-S3",
  "lv": 16,
  "q": "Which identity factors the sum of two cubes a³ + b³?",
  "options": [
   "(a + b)³",
   "(a − b)(a² + ab + b²)",
   "(a + b)(a² + ab + b²)",
   "(a + b)(a² − ab + b²)"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L13C4-M",
  "sub_no": 3
 },
 {
  "id": "L13C4-S4",
  "lv": 16,
  "q": "What is 3/4 + 1/4?",
  "options": [
   "1",
   "1/2",
   "3/8",
   "2"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L13C4-M",
  "sub_no": 4
 },
 {
  "id": "L14C1-M",
  "lv": 16,
  "q": "What is the output?\r\nint x = 4, y = 0;\r\ndo {\r\n    y += --x;\r\n} while (x > 1);\r\nprintf(\"%d %d\", x, y);",
  "options": [
   "1 6",
   "0 6",
   "1 10",
   "2 5"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L14C1-S1",
  "lv": 16,
  "q": "In the first iteration, x starts at 4. What value is added to y by y += --x?",
  "options": [
   "4",
   "3",
   "5",
   "0"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L14C1-M",
  "sub_no": 1
 },
 {
  "id": "L14C1-S2",
  "lv": 16,
  "q": "Which values of x are added to y across all iterations until x > 1 becomes false?",
  "options": [
   "4, 3, 2",
   "3, 2, 1, 0",
   "3, 2, 1",
   "4, 3, 2, 1"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L14C1-M",
  "sub_no": 2
 },
 {
  "id": "L14C1-S3",
  "lv": 16,
  "q": "When x becomes 1 inside the loop body (after --x), what does while (x > 1) evaluate to?",
  "options": [
   "1 (true)",
   "Undefined",
   "-1",
   "0 (false)"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L14C1-M",
  "sub_no": 3
 },
 {
  "id": "L14C1-S4",
  "lv": 16,
  "q": "A do-while loop always executes its body at least how many times?",
  "options": [
   "1",
   "0",
   "2",
   "Infinite"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L14C1-M",
  "sub_no": 4
 },
 {
  "id": "L14C2-M",
  "lv": 16,
  "q": "A can do a piece of work in 12 days and B in 15 days. If they work on alternate days starting with A on Day 1, in how many days will the work be completed?",
  "options": [
   "13 1/4 days",
   "13 1/2 days",
   "14 days",
   "12 3/4 days"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L14C2-S1",
  "lv": 16,
  "q": "Taking total work = LCM(12, 15) = 60 units, how many units are completed in one 2-day cycle (Day 1: A, Day 2: B)?",
  "options": [
   "5 units",
   "9 units",
   "11 units",
   "12 units"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L14C2-M",
  "sub_no": 1
 },
 {
  "id": "L14C2-S2",
  "lv": 16,
  "q": "After 6 full cycles (12 days), 6 × 9 = 54 units are done. On Day 13, A does 5 units (total 59). How much work remains for B on Day 14?",
  "options": [
   "5 units",
   "4 units",
   "1 unit",
   "2 units"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L14C2-M",
  "sub_no": 2
 },
 {
  "id": "L14C2-S3",
  "lv": 16,
  "q": "Since B does 4 units per day, how much of Day 14 does B need to finish the remaining 1 unit?",
  "options": [
   "1/2 day",
   "3/4 day",
   "1/5 day",
   "1/4 day"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L14C2-M",
  "sub_no": 3
 },
 {
  "id": "L14C2-S4",
  "lv": 16,
  "q": "If A finishes 60 units in 12 days, A’s daily rate is?",
  "options": [
   "5 units/day",
   "4 units/day",
   "6 units/day",
   "12 units/day"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L14C2-M",
  "sub_no": 4
 },
 {
  "id": "L14C3-M",
  "lv": 17,
  "q": "Fill in the blanks: \"Despite being acquitted ___ all charges, he remained oblivious ___ the public outcry and indifferent ___ the media.\"",
  "options": [
   "of, to, to",
   "from, to, of",
   "of, with, from",
   "from, with, to"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L14C3-S1",
  "lv": 17,
  "q": "Which preposition always follows the legal verb \"acquitted\" when stating the charges?",
  "options": [
   "from",
   "of",
   "for",
   "with"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L14C3-M",
  "sub_no": 1
 },
 {
  "id": "L14C3-S2",
  "lv": 17,
  "q": "The adjective \"oblivious\" (unaware) is standardly followed by which preposition?",
  "options": [
   "at",
   "from",
   "to",
   "on"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L14C3-M",
  "sub_no": 2
 },
 {
  "id": "L14C3-S3",
  "lv": 17,
  "q": "Which preposition follows \"indifferent\" when expressing lack of interest or concern?",
  "options": [
   "with",
   "of",
   "by",
   "to"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L14C3-M",
  "sub_no": 3
 },
 {
  "id": "L14C3-S4",
  "lv": 17,
  "q": "To be \"oblivious\" means to be?",
  "options": [
   "Unaware of surrounding events",
   "Steeped in specialized study",
   "Filled with quiet resentment",
   "Carefully alert to every cue"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L14C3-M",
  "sub_no": 4
 },
 {
  "id": "L14C4-M",
  "lv": 17,
  "q": "50 ants are placed randomly on a 1-meter stick, each facing left or right, and all walk at 1 cm/s. Whenever two ants collide head-on, both instantaneously reverse direction. What is the maximum possible time until ALL ants have fallen off the stick?",
  "options": [
   "100 seconds",
   "50 seconds",
   "200 seconds",
   "25 seconds"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L14C4-S1",
  "lv": 17,
  "q": "Because all ants are identical and move at the same speed, two ants bouncing off each other is equivalent to?",
  "options": [
   "Both ants coming to a halt",
   "Ants passing through each other",
   "Both ants reversing at half speed",
   "Collision delays scaling with count"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L14C4-M",
  "sub_no": 1
 },
 {
  "id": "L14C4-S2",
  "lv": 17,
  "q": "How many centimeters are in a 1-meter stick?",
  "options": [
   "10 cm",
   "1000 cm",
   "100 cm",
   "50 cm"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L14C4-M",
  "sub_no": 2
 },
 {
  "id": "L14C4-S3",
  "lv": 17,
  "q": "What is the longest possible distance a single ant could travel without turning around on a 100 cm stick?",
  "options": [
   "50 cm",
   "200 cm",
   "10 cm",
   "100 cm"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L14C4-M",
  "sub_no": 3
 },
 {
  "id": "L14C4-S4",
  "lv": 17,
  "q": "At 1 cm/s, how long does it take to travel 100 cm?",
  "options": [
   "100 seconds",
   "1 second",
   "50 seconds",
   "10 seconds"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L14C4-M",
  "sub_no": 4
 },
 {
  "id": "L15C1-M",
  "lv": 17,
  "q": "How many positive factors of 2^5 × 3^4 × 5^3 are even numbers?",
  "options": [
   "100",
   "120",
   "96",
   "80"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L15C1-S1",
  "lv": 17,
  "q": "What is the total number of positive factors of 2^5 × 3^4 × 5^3?",
  "options": [
   "60",
   "120",
   "100",
   "240"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L15C1-M",
  "sub_no": 1
 },
 {
  "id": "L15C1-S2",
  "lv": 17,
  "q": "How many positive factors are ODD (i.e., have 2^0 as their power of 2)?",
  "options": [
   "12",
   "15",
   "20",
   "24"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L15C1-M",
  "sub_no": 2
 },
 {
  "id": "L15C1-S3",
  "lv": 17,
  "q": "Even factors = Total factors − Odd factors. What is 120 − 20?",
  "options": [
   "80",
   "90",
   "110",
   "100"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L15C1-M",
  "sub_no": 3
 },
 {
  "id": "L15C1-S4",
  "lv": 17,
  "q": "For a factor to be even, it must be divisible by?",
  "options": [
   "2",
   "3",
   "5",
   "10"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L15C1-M",
  "sub_no": 4
 },
 {
  "id": "L15C2-M",
  "lv": 18,
  "q": "If August 15, 2026 is a Saturday, what day of the week was August 15, 2020?",
  "options": [
   "Saturday",
   "Friday",
   "Sunday",
   "Thursday"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L15C2-S1",
  "lv": 18,
  "q": "Between August 15, 2020 and August 15, 2026 (6 years), how many leap days (Feb 29) occur?",
  "options": [
   "2 (2020 and 2024)",
   "1 (only 2024)",
   "0",
   "3"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L15C2-M",
  "sub_no": 1
 },
 {
  "id": "L15C2-S2",
  "lv": 18,
  "q": "Each ordinary year adds 1 odd day and each leap year adds 2 odd days. With 5 ordinary years and 1 leap year (2024), what is the total number of odd days?",
  "options": [
   "6",
   "8",
   "7",
   "5"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L15C2-M",
  "sub_no": 2
 },
 {
  "id": "L15C2-S3",
  "lv": 18,
  "q": "What is 7 mod 7?",
  "options": [
   "1",
   "7",
   "6",
   "0"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L15C2-M",
  "sub_no": 3
 },
 {
  "id": "L15C2-S4",
  "lv": 18,
  "q": "Why is Feb 29, 2020 NOT counted between Aug 15, 2020 and Aug 15, 2026?",
  "options": [
   "Feb 29, 2020 preceded Aug 15, 2020",
   "2020 skipped Feb 29 under 400-year rule",
   "Leap days count only at end of spans",
   "Aug 15 shifts odd days only after 2021"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L15C2-M",
  "sub_no": 4
 },
 {
  "id": "L15C3-M",
  "lv": 18,
  "q": "A shopkeeper allows a 20% discount on the marked price and still makes a 20% profit. If his profit on the item is ₹60, what is the marked price of the item?",
  "options": [
   "₹450",
   "₹360",
   "₹400",
   "₹480"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L15C3-S1",
  "lv": 18,
  "q": "If a 20% profit equals ₹60, what is the Cost Price (CP)?",
  "options": [
   "₹280",
   "₹300",
   "₹320",
   "₹360"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L15C3-M",
  "sub_no": 1
 },
 {
  "id": "L15C3-S2",
  "lv": 18,
  "q": "With CP = ₹300 and profit = ₹60, what is the Selling Price (SP)?",
  "options": [
   "₹240",
   "₹320",
   "₹360",
   "₹420"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L15C3-M",
  "sub_no": 2
 },
 {
  "id": "L15C3-S3",
  "lv": 18,
  "q": "After a 20% discount on Marked Price (MP), the Selling Price is 80% of MP. If 0.80 × MP = ₹360, what is MP?",
  "options": [
   "₹432",
   "₹400",
   "₹288",
   "₹450"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L15C3-M",
  "sub_no": 3
 },
 {
  "id": "L15C3-S4",
  "lv": 18,
  "q": "What is 360 ÷ 0.8?",
  "options": [
   "450",
   "288",
   "420",
   "480"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L15C3-M",
  "sub_no": 4
 },
 {
  "id": "L15C4-M",
  "lv": 18,
  "q": "What is the output?\r\nint a = 1, b = 1, c = 1;\r\nint res = ++a || ++b && ++c;\r\nprintf(\"%d %d %d %d\", a, b, c, res);",
  "options": [
   "2 1 1 1",
   "2 2 2 1",
   "2 2 1 1",
   "1 1 1 1"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L15C4-S1",
  "lv": 18,
  "q": "Even though && has higher precedence than ||, which side of the || operator is evaluated first?",
  "options": [
   "The right side",
   "The left side (++a)",
   "Both simultaneously",
   "Neither"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L15C4-M",
  "sub_no": 1
 },
 {
  "id": "L15C4-S2",
  "lv": 18,
  "q": "Since ++a evaluates to 2 (truthy), does the || operator evaluate its right-hand operand (++b && ++c)?",
  "options": [
   "Yes, always",
   "Only ++b",
   "No, it short-circuits",
   "Only ++c"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L15C4-M",
  "sub_no": 2
 },
 {
  "id": "L15C4-S3",
  "lv": 18,
  "q": "Because the right side of || is skipped, what remain the values of b and c?",
  "options": [
   "2 and 2",
   "0 and 0",
   "2 and 1",
   "1 and 1"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L15C4-M",
  "sub_no": 3
 },
 {
  "id": "L15C4-S4",
  "lv": 18,
  "q": "What integer value does any true logical expression (like 2 || 0) produce in C?",
  "options": [
   "1",
   "2",
   "0",
   "-1"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L15C4-M",
  "sub_no": 4
 },
 {
  "id": "L16C1-M",
  "lv": 18,
  "q": "Identify the pair where the first word is a SYNONYM of \"METICULOUS\" and the second is an ANTONYM of \"BENEVOLENT\":",
  "options": [
   "Fastidious : Malevolent",
   "Careless : Altruistic",
   "Diligent : Charitable",
   "Sloppy : Kindhearted"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L16C1-S1",
  "lv": 18,
  "q": "Someone who shows great attention to detail and is very careful and precise is?",
  "options": [
   "Reckless",
   "Meticulous",
   "Negligent",
   "Hasty"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L16C1-M",
  "sub_no": 1
 },
 {
  "id": "L16C1-S2",
  "lv": 18,
  "q": "Which word is a synonym for \"meticulous\" or \"very attentive to accuracy and detail\"?",
  "options": [
   "Apathetic",
   "Slapdash",
   "Fastidious",
   "Impulsive"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L16C1-M",
  "sub_no": 2
 },
 {
  "id": "L16C1-S3",
  "lv": 18,
  "q": "Which word means \"having or showing a wish to do evil to others\" (opposite of benevolent)?",
  "options": [
   "Altruistic",
   "Magnanimous",
   "Compassionate",
   "Malevolent"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L16C1-M",
  "sub_no": 3
 },
 {
  "id": "L16C1-S4",
  "lv": 18,
  "q": "The Latin root \"bene-\" in \"benevolent\" means?",
  "options": [
   "Good or well",
   "Bad or evil",
   "Two or double",
   "Under or below"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L16C1-M",
  "sub_no": 4
 },
 {
  "id": "L16C2-M",
  "lv": 19,
  "q": "You have 25 horses and a race track with 5 lanes (so at most 5 horses can race at once). You have no stopwatch. What is the minimum number of races needed to find the 3 fastest horses overall?",
  "options": [
   "7",
   "6",
   "8",
   "5"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L16C2-S1",
  "lv": 19,
  "q": "First, divide the 25 horses into 5 groups of 5 and race each group (5 races). Race 6 is between the 5 group winners. How many horses from Race 6 can possibly be in the overall top 3?",
  "options": [
   "All 5",
   "Only the top 3 of Race 6",
   "Only the winner",
   "4 horses"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L16C2-M",
  "sub_no": 1
 },
 {
  "id": "L16C2-S2",
  "lv": 19,
  "q": "Suppose the Race 6 winners are A1 > B1 > C1 > D1 > E1. Which horses from Group A (besides A1) still have a chance to be in the overall top 3?",
  "options": [
   "A2, A3, A4",
   "Only A2",
   "A2 and A3",
   "None of them"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L16C2-M",
  "sub_no": 2
 },
 {
  "id": "L16C2-S3",
  "lv": 19,
  "q": "Since A1 is already #1 overall, how many remaining candidates fight for 2nd and 3rd place in Race 7 (A2, A3, B1, B2, C1)?",
  "options": [
   "6",
   "4",
   "3",
   "5"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L16C2-M",
  "sub_no": 3
 },
 {
  "id": "L16C2-S4",
  "lv": 19,
  "q": "5 initial races + 1 winners race + 1 final playoff race equals how many races?",
  "options": [
   "7",
   "6",
   "8",
   "9"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L16C2-M",
  "sub_no": 4
 },
 {
  "id": "L16C3-M",
  "lv": 19,
  "q": "What is the remainder when 2^99 is divided by 33?",
  "options": [
   "17",
   "1",
   "32",
   "16"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L16C3-S1",
  "lv": 19,
  "q": "Notice that 2^5 = 32, which equals 33 − 1. What is the smallest positive remainder when 2^5 is divided by 33?",
  "options": [
   "1",
   "32",
   "22",
   "31"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L16C3-M",
  "sub_no": 1
 },
 {
  "id": "L16C3-S2",
  "lv": 19,
  "q": "Rewrite 2^99 as (2^5)^19 × 2^4. Since 2^5 ≡ −1 (mod 33), what is the least non-negative remainder of (−1)^19 × 16 (mod 33)?",
  "options": [
   "16",
   "1",
   "17",
   "32"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L16C3-M",
  "sub_no": 2
 },
 {
  "id": "L16C3-S3",
  "lv": 19,
  "q": "In modular arithmetic, a negative remainder of −16 when dividing by 33 corresponds to what positive remainder?",
  "options": [
   "16",
   "18",
   "32",
   "17"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L16C3-M",
  "sub_no": 3
 },
 {
  "id": "L16C3-S4",
  "lv": 19,
  "q": "What is 33 − 16?",
  "options": [
   "17",
   "19",
   "15",
   "27"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L16C3-M",
  "sub_no": 4
 },
 {
  "id": "L16C4-M",
  "lv": 19,
  "q": "Find the missing number in the third row:\nRow 1: [4, 7, 27]\nRow 2: [6, 5, 29]\nRow 3: [8, 9, ?]",
  "options": [
   "71",
   "61",
   "81",
   "73"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L16C4-S1",
  "lv": 19,
  "q": "Check the rule (Col 1 × Col 2) − 1 on Row 2: (6 × 5) − 1 equals?",
  "options": [
   "39",
   "29",
   "19",
   "31"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L16C4-M",
  "sub_no": 1
 },
 {
  "id": "L16C4-S2",
  "lv": 19,
  "q": "Check the same rule (Col 1 × Col 2) − 1 on Row 1 [4, 7, 27]: what does (4 × 7) − 1 equal?",
  "options": [
   "17",
   "27",
   "37",
   "28"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L16C4-M",
  "sub_no": 2
 },
 {
  "id": "L16C4-S3",
  "lv": 19,
  "q": "Applying the rule (Col 1 × Col 2) − 1 to Row 3 [8, 9, ?], what is 8 × 9?",
  "options": [
   "62",
   "82",
   "72",
   "63"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L16C4-M",
  "sub_no": 3
 },
 {
  "id": "L16C4-S4",
  "lv": 19,
  "q": "What is 72 − 1?",
  "options": [
   "61",
   "73",
   "70",
   "71"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L16C4-M",
  "sub_no": 4
 },
 {
  "id": "L17C1-M",
  "lv": 20,
  "q": "What is the output?\r\nfloat f = 0.7f;\r\nif (f < 0.7) printf(\"Less \"); else printf(\"Equal \");\r\nprintf(\"%d\", (int)(f * 10));",
  "options": [
   "Less 7",
   "Equal 7",
   "Less 6",
   "Equal 6"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L17C1-S1",
  "lv": 20,
  "q": "In C, what is the default datatype of an unsuffixed decimal literal like 0.7?",
  "options": [
   "float",
   "double",
   "long double",
   "int"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L17C1-M",
  "sub_no": 1
 },
 {
  "id": "L17C1-S2",
  "lv": 20,
  "q": "In IEEE 754 binary floating-point, 0.7f (32-bit float) rounds slightly ___ than 0.7 (64-bit double).",
  "options": [
   "higher",
   "identically",
   "lower",
   "to zero"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L17C1-M",
  "sub_no": 2
 },
 {
  "id": "L17C1-S3",
  "lv": 20,
  "q": "When 32-bit float f = 0.7f is multiplied by 10.0f in IEEE 754 single precision, the product rounds to exact 7.0f. What does (int)(f * 10) evaluate to?",
  "options": [
   "6",
   "0",
   "8",
   "7"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L17C1-M",
  "sub_no": 3
 },
 {
  "id": "L17C1-S4",
  "lv": 20,
  "q": "Which suffix makes a floating-point constant of type float rather than double in C?",
  "options": [
   "f or F",
   "d or D",
   "l or L",
   "u or U"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L17C1-M",
  "sub_no": 4
 },
 {
  "id": "L17C2-M",
  "lv": 20,
  "q": "A cricketer has a certain batting average for 19 innings. In the 20th innings, he scores 98 runs, thereby increasing his average by 3 runs. What is his new batting average after 20 innings?",
  "options": [
   "41",
   "38",
   "44",
   "51"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L17C2-S1",
  "lv": 20,
  "q": "To raise the average across all 20 innings by 3 runs each, how many extra runs above the old average did he need to score?",
  "options": [
   "57 runs",
   "60 runs",
   "3 runs",
   "38 runs"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L17C2-M",
  "sub_no": 1
 },
 {
  "id": "L17C2-S2",
  "lv": 20,
  "q": "Subtracting those 60 extra runs from his 20th-innings score of 98 gives his OLD average. What was his old average?",
  "options": [
   "41",
   "48",
   "38",
   "35"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L17C2-M",
  "sub_no": 2
 },
 {
  "id": "L17C2-S3",
  "lv": 20,
  "q": "Adding the 3-run increase to the old average of 38 gives his new average of?",
  "options": [
   "38",
   "51",
   "42",
   "41"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L17C2-M",
  "sub_no": 3
 },
 {
  "id": "L17C2-S4",
  "lv": 20,
  "q": "What is 20 × 3?",
  "options": [
   "60",
   "50",
   "70",
   "80"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L17C2-M",
  "sub_no": 4
 },
 {
  "id": "L17C3-M",
  "lv": 20,
  "q": "Choose the correct option: \"___ Sahara is ___ arid desert where travelers must ___ to extreme temperatures.\"",
  "options": [
   "The, an, adapt",
   "No article, an, adopt",
   "The, a, adopt",
   "No article, a, adapt"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L17C3-S1",
  "lv": 20,
  "q": "Which article is used before the names of deserts, mountain ranges, and island groups?",
  "options": [
   "a",
   "the",
   "an",
   "no article"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L17C3-M",
  "sub_no": 1
 },
 {
  "id": "L17C3-S2",
  "lv": 20,
  "q": "Which verb means \"to adjust to new conditions\"?",
  "options": [
   "Adopt",
   "Adept",
   "Adapt",
   "Adore"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L17C3-M",
  "sub_no": 2
 },
 {
  "id": "L17C3-S3",
  "lv": 20,
  "q": "Which word is an adjective meaning \"very skilled or proficient at something\"?",
  "options": [
   "Adapt",
   "Adopt",
   "Inept",
   "Adept"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L17C3-M",
  "sub_no": 3
 },
 {
  "id": "L17C3-S4",
  "lv": 20,
  "q": "Why is \"an\" used before \"arid\"?",
  "options": [
   "\"Arid\" starts with a vowel sound",
   "\"Arid\" is a noun",
   "\"Arid\" has four letters",
   "\"Arid\" is plural"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L17C3-M",
  "sub_no": 4
 },
 {
  "id": "L17C4-M",
  "lv": 20,
  "q": "Find the value of: 1 / (1×2) + 1 / (2×3) + 1 / (3×4) + ... + 1 / (99×100)",
  "options": [
   "99/100",
   "1/100",
   "100/99",
   "98/99"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L17C4-S1",
  "lv": 20,
  "q": "Using partial fractions, 1 / [n(n + 1)] can be rewritten as?",
  "options": [
   "1/n + 1/(n+1)",
   "1/n − 1/(n+1)",
   "1/(n+1) − 1/n",
   "n − (n+1)"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L17C4-M",
  "sub_no": 1
 },
 {
  "id": "L17C4-S2",
  "lv": 20,
  "q": "In the telescoping sum (1 − 1/2) + (1/2 − 1/3) + ... + (1/99 − 1/100), which terms survive?",
  "options": [
   "All odd-indexed terms only",
   "Every fractional denominator",
   "Only first 1 and last -1/100",
   "Every middle pair plus 1/100"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L17C4-M",
  "sub_no": 2
 },
 {
  "id": "L17C4-S3",
  "lv": 20,
  "q": "What is 1 − 1/100?",
  "options": [
   "1/100",
   "99/99",
   "101/100",
   "99/100"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L17C4-M",
  "sub_no": 3
 },
 {
  "id": "L17C4-S4",
  "lv": 20,
  "q": "What is 1/2 + 1/6?",
  "options": [
   "2/3",
   "2/8",
   "1/3",
   "1/12"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L17C4-M",
  "sub_no": 4
 },
 {
  "id": "L18C1-M",
  "lv": 21,
  "q": "You have 10 jars of pills. Normal pills weigh 10 g each, but one jar contains contaminated pills weighing 11 g each. Using a digital weighing scale (which gives an exact weight reading) only ONCE, how do you find the contaminated jar?",
  "options": [
   "Take 1 pill from Jar 1, 2 from Jar 2, ..., 10 from Jar 10",
   "Split 5 jars left vs 5 right and weigh their combined pills",
   "Take equal samples of 5 pills each from five jars at once",
   "Number the jars and weigh 10 pills only from even-indexed jars"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L18C1-S1",
  "lv": 21,
  "q": "How many total pills are placed on the scale if you take 1 + 2 + 3 + ... + 10 pills?",
  "options": [
   "45",
   "55",
   "50",
   "100"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L18C1-M",
  "sub_no": 1
 },
 {
  "id": "L18C1-S2",
  "lv": 21,
  "q": "If all 55 pills were normal (10 g each), what would the scale read?",
  "options": [
   "500 g",
   "555 g",
   "550 g",
   "605 g"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L18C1-M",
  "sub_no": 2
 },
 {
  "id": "L18C1-S3",
  "lv": 21,
  "q": "If the scale actually reads 557 g, which jar is contaminated?",
  "options": [
   "Jar 5",
   "Jar 10",
   "Jar 2",
   "Jar 7"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L18C1-M",
  "sub_no": 3
 },
 {
  "id": "L18C1-S4",
  "lv": 21,
  "q": "Each contaminated pill adds how many extra grams over a normal 10 g pill?",
  "options": [
   "1 g",
   "10 g",
   "11 g",
   "0.1 g"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L18C1-M",
  "sub_no": 4
 },
 {
  "id": "L18C2-M",
  "lv": 21,
  "q": "In a row of students facing North, Priya is 14th from the left end and Karthik is 19th from the right end. When they interchange their positions, Priya becomes 23rd from the left end. How many students are standing between Priya and Karthik?",
  "options": [
   "8",
   "9",
   "10",
   "7"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L18C2-S1",
  "lv": 21,
  "q": "Priya moves from 14th from the left to 23rd from the left (Karthik’s original spot). How many positions did she shift to the right?",
  "options": [
   "8",
   "9",
   "10",
   "14"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L18C2-M",
  "sub_no": 1
 },
 {
  "id": "L18C2-S2",
  "lv": 21,
  "q": "If two people in a row are 9 positions apart (e.g., 14th and 23rd), how many people stand strictly BETWEEN them?",
  "options": [
   "9",
   "10",
   "8",
   "7"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L18C2-M",
  "sub_no": 2
 },
 {
  "id": "L18C2-S3",
  "lv": 21,
  "q": "What is the total number of students in the row (23rd from left + 19th from right − 1)?",
  "options": [
   "42",
   "40",
   "31",
   "41"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L18C2-M",
  "sub_no": 3
 },
 {
  "id": "L18C2-S4",
  "lv": 21,
  "q": "How many numbers lie strictly between 14 and 23?",
  "options": [
   "8",
   "9",
   "7",
   "10"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L18C2-M",
  "sub_no": 4
 },
 {
  "id": "L18C3-M",
  "lv": 21,
  "q": "What is the output?\r\nint s = 0;\r\nfor (int i = 1; i <= 3; i++) {\r\n    for (int j = 1; j <= 3; j++) {\r\n        if ((i + j) % 2 == 0) continue;\r\n        s += i * j;\r\n    }\r\n}\r\nprintf(\"%d\", s);",
  "options": [
   "16",
   "20",
   "26",
   "18"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L18C3-S1",
  "lv": 21,
  "q": "For (i + j) % 2 != 0 to hold, one of i, j must be even and the other must be?",
  "options": [
   "Even",
   "Odd",
   "Zero",
   "Negative"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L18C3-M",
  "sub_no": 1
 },
 {
  "id": "L18C3-S2",
  "lv": 21,
  "q": "Which pairs (i, j) from {1, 2, 3} × {1, 2, 3} have an odd sum?",
  "options": [
   "(1,1), (2,2), (3,3)",
   "(1,3), (3,1)",
   "(1,2), (2,1), (2,3), (3,2)",
   "All 9 pairs"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L18C3-M",
  "sub_no": 2
 },
 {
  "id": "L18C3-S3",
  "lv": 21,
  "q": "Summing i * j for (1,2), (2,1), (2,3), and (3,2) gives 2 + 2 + 6 + 6 =?",
  "options": [
   "12",
   "14",
   "18",
   "16"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L18C3-M",
  "sub_no": 3
 },
 {
  "id": "L18C3-S4",
  "lv": 21,
  "q": "When (i + j) % 2 == 0 is true, what does continue do?",
  "options": [
   "Skips s += i * j in that pass",
   "Terminates the inner loop early",
   "Breaks out of both nested loops",
   "Skips the j++ update statement"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L18C3-M",
  "sub_no": 4
 },
 {
  "id": "L18C4-M",
  "lv": 22,
  "q": "A sum of money at simple interest triples itself in 16 years. In how many years will it become 6 times itself at the same rate of interest?",
  "options": [
   "40 years",
   "32 years",
   "48 years",
   "50 years"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L18C4-S1",
  "lv": 22,
  "q": "When a principal P triples to 3P, how much simple interest is earned?",
  "options": [
   "3P",
   "2P",
   "P",
   "4P"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L18C4-M",
  "sub_no": 1
 },
 {
  "id": "L18C4-S2",
  "lv": 22,
  "q": "If 2P of interest takes 16 years, how many years does it take to earn 1P of interest?",
  "options": [
   "16 years",
   "4 years",
   "8 years",
   "32 years"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L18C4-M",
  "sub_no": 2
 },
 {
  "id": "L18C4-S3",
  "lv": 22,
  "q": "For the sum to become 6 times itself (6P), how much total simple interest must be earned?",
  "options": [
   "6P",
   "3P",
   "4P",
   "5P"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L18C4-M",
  "sub_no": 3
 },
 {
  "id": "L18C4-S4",
  "lv": 22,
  "q": "What is 5 × 8 years?",
  "options": [
   "40 years",
   "30 years",
   "48 years",
   "32 years"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L18C4-M",
  "sub_no": 4
 },
 {
  "id": "L31C1-M",
  "lv": 22,
  "q": "Three logicians (A, B, and C) are blindfolded, and each has a red or blue hat placed on their head (they are told at least one hat is red). Blindfolds are removed so everyone sees the others’ hats but not their own. After a pause where no one speaks, C says, \"I know my hat is red!\" What color hats are A and B wearing?",
  "options": [
   "Both A and B are wearing blue hats",
   "Both A and B are wearing red hats",
   "A is wearing red and B is wearing blue",
   "A is wearing blue and B is wearing red"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L31C1-S1",
  "lv": 22,
  "q": "Suppose C were wearing a blue hat. If A and B were ALSO wearing blue hats, what would happen immediately?",
  "options": [
   "Every logician sees two blue hats and waits",
   "Any logician seeing two blue knows theirs is red",
   "Two logicians speak at once after one pause",
   "No logician can deduce their hat color first"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L31C1-M",
  "sub_no": 1
 },
 {
  "id": "L31C1-S2",
  "lv": 22,
  "q": "Suppose A wears red and B wears blue (while C wears blue). Looking at B and C (both blue), A would immediately know A’s hat is red and speak first. Since A stays silent, what does C deduce?",
  "options": [
   "A saw at least one red hat among B and C",
   "A deduced B and C must both wear red hats",
   "C must actually be wearing a blue hat too",
   "All three hats must be of the same color"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L31C1-M",
  "sub_no": 2
 },
 {
  "id": "L31C1-S3",
  "lv": 22,
  "q": "Since A and B saw red on C they stayed silent, while C looks at A and B and sees BOTH wearing blue hats. Knowing at least one hat is red, C deduces their own hat must be?",
  "options": [
   "Blue",
   "Green",
   "Red",
   "White"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L31C1-M",
  "sub_no": 3
 },
 {
  "id": "L31C1-S4",
  "lv": 22,
  "q": "How many hats in total are guaranteed to be red at the start of the puzzle?",
  "options": [
   "At least 1",
   "At least 2",
   "Exactly 3",
   "Zero"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L31C1-M",
  "sub_no": 4
 },
 {
  "id": "L31C2-M",
  "lv": 22,
  "q": "Choose the correct words: \"The envoy tried to ___ the skeptical minister ___ the treaty’s merits, while ensuring his comments remained ___ to the peace talks.\"",
  "options": [
   "apprise, of, germane",
   "appraise, with, germane",
   "apprise, with, relevant",
   "appraise, of, adjacent"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L31C2-S1",
  "lv": 22,
  "q": "Which verb means \"to inform or tell someone\" (as opposed to \"appraise\", which means to assess the value of)?",
  "options": [
   "Appraise",
   "Apprise",
   "Appease",
   "Apportion"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L31C2-M",
  "sub_no": 1
 },
 {
  "id": "L31C2-S2",
  "lv": 22,
  "q": "The verb \"apprise\" takes the structure \"apprise someone ___ something\". Which preposition fits?",
  "options": [
   "with",
   "about",
   "of",
   "for"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L31C2-M",
  "sub_no": 2
 },
 {
  "id": "L31C2-S3",
  "lv": 22,
  "q": "Which adjective means \"relevant to a subject under consideration\" and is followed by \"to\"?",
  "options": [
   "Obsolete",
   "Tangential",
   "Extraneous",
   "Germane"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L31C2-M",
  "sub_no": 3
 },
 {
  "id": "L31C2-S4",
  "lv": 22,
  "q": "To \"appraise\" a diamond or a property means to?",
  "options": [
   "Estimate its value or quality",
   "Notify someone about it",
   "Praise it publicly",
   "Hide it away"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L31C2-M",
  "sub_no": 4
 },
 {
  "id": "L31C3-M",
  "lv": 23,
  "q": "What is the average of all prime numbers between 50 and 80?",
  "options": [
   "66.14",
   "65.14",
   "64.50",
   "63.85"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L31C3-S1",
  "lv": 23,
  "q": "List all prime numbers between 50 and 80: 53, 59, 61, 67, 71, 73, and?",
  "options": [
   "77",
   "79",
   "59",
   "69"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L31C3-M",
  "sub_no": 1
 },
 {
  "id": "L31C3-S2",
  "lv": 23,
  "q": "How many prime numbers are there between 50 and 80?",
  "options": [
   "6",
   "8",
   "7",
   "9"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L31C3-M",
  "sub_no": 2
 },
 {
  "id": "L31C3-S3",
  "lv": 23,
  "q": "What is the sum 53 + 59 + 61 + 67 + 71 + 73 + 79?",
  "options": [
   "453",
   "463",
   "449",
   "456"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L31C3-M",
  "sub_no": 3
 },
 {
  "id": "L31C3-S4",
  "lv": 23,
  "q": "Dividing 463 by 7 gives approximately (to two decimal places)?",
  "options": [
   "66.14",
   "65.14",
   "66.28",
   "65.86"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L31C3-M",
  "sub_no": 4
 },
 {
  "id": "L31C4-M",
  "lv": 23,
  "q": "Find the next number in the series: 4, 11, 25, 49, 86, ?",
  "options": [
   "139",
   "129",
   "136",
   "149"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L31C4-S1",
  "lv": 23,
  "q": "Calculate the first differences between consecutive terms: (11−4), (25−11), (49−25), (86−49). What are they?",
  "options": [
   "7, 14, 21, 28",
   "7, 14, 24, 37",
   "7, 15, 25, 37",
   "6, 14, 24, 36"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L31C4-M",
  "sub_no": 1
 },
 {
  "id": "L31C4-S2",
  "lv": 23,
  "q": "Now look at the second differences (differences of 7, 14, 24, 37): 14−7 = 7, 24−14 = 10, 37−24 = 13. What is the next second difference?",
  "options": [
   "15",
   "17",
   "16",
   "14"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L31C4-M",
  "sub_no": 2
 },
 {
  "id": "L31C4-S3",
  "lv": 23,
  "q": "Adding 16 to the last first-difference (37) gives the next jump of?",
  "options": [
   "43",
   "51",
   "55",
   "53"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L31C4-M",
  "sub_no": 3
 },
 {
  "id": "L31C4-S4",
  "lv": 23,
  "q": "What is 86 + 53?",
  "options": [
   "139",
   "129",
   "141",
   "137"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L31C4-M",
  "sub_no": 4
 },
 {
  "id": "L32C1-M",
  "lv": 23,
  "q": "What is the output?\r\nint i = 0, s = 0;\r\nfor (; i < 6; ) {\r\n    s += ++i;\r\n    i += (i % 2);\r\n}\r\nprintf(\"%d %d\", i, s);",
  "options": [
   "6 9",
   "7 12",
   "6 12",
   "7 9"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L32C1-S1",
  "lv": 23,
  "q": "In Iteration 1 (starting at i = 0), s += ++i increments i to 1 and adds 1 to s. Then i += (i % 2) adds 1 % 2 = 1 to i, making i equal to?",
  "options": [
   "1",
   "2",
   "3",
   "0"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L32C1-M",
  "sub_no": 1
 },
 {
  "id": "L32C1-S2",
  "lv": 23,
  "q": "In Iteration 2 (starting at i = 2), s += ++i increments i to 3 (s becomes 1 + 3 = 4). Then i += (3 % 2) sets i to 4. In Iteration 3 (starting at i = 4), what does s become after s += ++i?",
  "options": [
   "8",
   "10",
   "9",
   "7"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L32C1-M",
  "sub_no": 2
 },
 {
  "id": "L32C1-S3",
  "lv": 23,
  "q": "At the end of Iteration 3, i is 5, and i += (5 % 2) updates i to 6. What does the loop condition i < 6 evaluate to next?",
  "options": [
   "1 (true)",
   "Infinite loop",
   "Undefined",
   "0 (false)"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L32C1-M",
  "sub_no": 3
 },
 {
  "id": "L32C1-S4",
  "lv": 23,
  "q": "In C, what is 5 % 2?",
  "options": [
   "1",
   "0",
   "2",
   "2.5"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L32C1-M",
  "sub_no": 4
 },
 {
  "id": "L32C2-M",
  "lv": 23,
  "q": "A grocer marks up his rice by 20% above cost price, gives a 10% discount to the customer, AND uses a faulty weight of 900 g instead of 1 kg. What is his net profit percentage?",
  "options": [
   "20%",
   "18%",
   "25%",
   "15%"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L32C2-S1",
  "lv": 23,
  "q": "Suppose 1,000 g costs ₹1,000 (₹1 per gram). After a 20% markup (₹1,200) and a 10% discount, how much money does the grocer collect from the customer?",
  "options": [
   "₹1,100",
   "₹1,080",
   "₹1,120",
   "₹1,000"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L32C2-M",
  "sub_no": 1
 },
 {
  "id": "L32C2-S2",
  "lv": 23,
  "q": "Because he uses a 900 g weight instead of 1,000 g, how much did the rice he actually gave away cost him?",
  "options": [
   "₹1,000",
   "₹980",
   "₹900",
   "₹800"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L32C2-M",
  "sub_no": 2
 },
 {
  "id": "L32C2-S3",
  "lv": 23,
  "q": "Collecting ₹1,080 for rice that cost him ₹900 gives a net profit of ₹180. What is (180 / 900) × 100%?",
  "options": [
   "18%",
   "16.67%",
   "25%",
   "20%"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L32C2-M",
  "sub_no": 3
 },
 {
  "id": "L32C2-S4",
  "lv": 23,
  "q": "What is 1200 × 0.90?",
  "options": [
   "1080",
   "1090",
   "1100",
   "1020"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L32C2-M",
  "sub_no": 4
 },
 {
  "id": "L32C3-M",
  "lv": 24,
  "q": "Two diagonally opposite corner squares are removed from a standard 8 × 8 chessboard, leaving 62 squares. You have 31 dominoes, each sized 2 × 1 (covering two adjacent squares). How many valid ways exist to completely cover the remaining 62 squares with the 31 dominoes?",
  "options": [
   "0",
   "1",
   "2",
   "31"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L32C3-S1",
  "lv": 24,
  "q": "On a standard 8 × 8 chessboard (32 white and 32 black squares), what color are two diagonally opposite corner squares?",
  "options": [
   "One white and one black square",
   "Both squares of the same color",
   "Either same or opposite by corner",
   "Undefined due to board orientation"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L32C3-M",
  "sub_no": 1
 },
 {
  "id": "L32C3-S2",
  "lv": 24,
  "q": "After removing two squares of the SAME color (say, two white squares), how many white and black squares remain?",
  "options": [
   "31 white and 31 black",
   "32 white and 30 black",
   "30 white and 32 black",
   "30 white and 30 black"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L32C3-M",
  "sub_no": 2
 },
 {
  "id": "L32C3-S3",
  "lv": 24,
  "q": "Every 2 × 1 domino placed horizontally or vertically on a chessboard must cover?",
  "options": [
   "Two adjacent squares of same color",
   "Two squares on an even board row",
   "At least one boundary corner square",
   "One white and one black square"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L32C3-M",
  "sub_no": 3
 },
 {
  "id": "L32C3-S4",
  "lv": 24,
  "q": "31 dominoes would require 31 white and 31 black squares, which is impossible when only ___ white squares remain.",
  "options": [
   "30",
   "31",
   "32",
   "29"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L32C3-M",
  "sub_no": 4
 },
 {
  "id": "L32C4-M",
  "lv": 24,
  "q": "Choose the word MOST SIMILAR in meaning to \"OBSOLETE\" and the word MOST OPPOSITE in meaning to \"CONCISE\":",
  "options": [
   "Archaic, Verbose",
   "Modern, Succinct",
   "Outdated, Terse",
   "Novel, Prolix"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L32C4-S1",
  "lv": 24,
  "q": "Something that is no longer produced or used because it is out of date is?",
  "options": [
   "Contemporary",
   "Obsolete",
   "Cutting-edge",
   "Perennial"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L32C4-M",
  "sub_no": 1
 },
 {
  "id": "L32C4-S2",
  "lv": 24,
  "q": "Which word is a synonym for \"obsolete\" or \"very old-fashioned\"?",
  "options": [
   "Futuristic",
   "Nascent",
   "Archaic",
   "Current"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L32C4-M",
  "sub_no": 2
 },
 {
  "id": "L32C4-S3",
  "lv": 24,
  "q": "Which word means \"using or expressed in more words than are needed\" (antonym of concise)?",
  "options": [
   "Succinct",
   "Terse",
   "Pithy",
   "Verbose"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L32C4-M",
  "sub_no": 3
 },
 {
  "id": "L32C4-S4",
  "lv": 24,
  "q": "A \"concise\" summary gives a lot of information clearly and in a ___ words.",
  "options": [
   "few",
   "thousand",
   "confusing",
   "loud"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L32C4-M",
  "sub_no": 4
 },
 {
  "id": "L33C1-M",
  "lv": 24,
  "q": "Evaluate: √(1 9/16) + ∛(3 3/8) ÷ (1/2 of 3/4) − 1/4",
  "options": [
   "5",
   "4 1/2",
   "5 1/4",
   "3 3/4"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L33C1-S1",
  "lv": 24,
  "q": "Convert the mixed fractions: 1 9/16 = 25/16 and 3 3/8 = 27/8. What are √(25/16) and ∛(27/8)?",
  "options": [
   "5/4 and 9/4",
   "5/4 and 3/2",
   "25/4 and 3/2",
   "5/8 and 3/4"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L33C1-M",
  "sub_no": 1
 },
 {
  "id": "L33C1-S2",
  "lv": 24,
  "q": "In BODMAS, evaluate \"1/2 of 3/4\" first (= 3/8). Now divide 3/2 by 3/8: (3/2) ÷ (3/8) =?",
  "options": [
   "9/16",
   "1/4",
   "4",
   "2"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L33C1-M",
  "sub_no": 2
 },
 {
  "id": "L33C1-S3",
  "lv": 24,
  "q": "Now combine all terms: 5/4 + 4 − 1/4 =?",
  "options": [
   "4",
   "5 1/2",
   "4 3/4",
   "5"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L33C1-M",
  "sub_no": 3
 },
 {
  "id": "L33C1-S4",
  "lv": 24,
  "q": "What is 5/4 − 1/4?",
  "options": [
   "1",
   "1/2",
   "3/2",
   "3/4"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L33C1-M",
  "sub_no": 4
 },
 {
  "id": "L33C2-M",
  "lv": 25,
  "q": "A father divides ₹39,000 between his two sons aged 12 and 14 such that both receive the exact same total amount when they turn 18. If the money is invested at 10% per annum simple interest, how much does the younger son (aged 12) receive initially?",
  "options": [
   "₹18,200",
   "₹18,000",
   "₹20,800",
   "₹19,500"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L33C2-S1",
  "lv": 25,
  "q": "How many years does each son’s share earn interest before turning 18?",
  "options": [
   "8 and 6 years",
   "6 and 4 years",
   "5 and 3 years",
   "7 and 5 years"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L33C2-M",
  "sub_no": 1
 },
 {
  "id": "L33C2-S2",
  "lv": 25,
  "q": "At 10% simple interest, the younger son’s share P₁ grows by 60% to 1.60 P₁, while the older son’s share P₂ grows by 40% to 1.40 P₂. Equating 1.6 P₁ = 1.4 P₂ gives the ratio P₁ : P₂ =?",
  "options": [
   "8 : 7",
   "6 : 4",
   "7 : 8",
   "12 : 14"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L33C2-M",
  "sub_no": 2
 },
 {
  "id": "L33C2-S3",
  "lv": 25,
  "q": "Dividing ₹39,000 in the ratio 7 : 8 (15 parts total), what is 1 part (39,000 ÷ 15)?",
  "options": [
   "₹3,000",
   "₹2,400",
   "₹2,500",
   "₹2,600"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L33C2-M",
  "sub_no": 3
 },
 {
  "id": "L33C2-S4",
  "lv": 25,
  "q": "What is 7 × ₹2,600?",
  "options": [
   "₹18,200",
   "₹18,000",
   "₹20,800",
   "₹19,500"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L33C2-M",
  "sub_no": 4
 },
 {
  "id": "L33C3-M",
  "lv": 25,
  "q": "If \"+\" means \"divided by\", \"−\" means \"multiplied by\", \"×\" means \"added to\", and \"÷\" means \"subtracted from\", what is the value of: 36 + 6 − 4 × 15 ÷ 9 ?",
  "options": [
   "30",
   "20",
   "40",
   "24"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L33C3-S1",
  "lv": 25,
  "q": "After replacing the symbols according to the rules (+ → ÷, − → ×, × → +, ÷ → −), how does the expression read?",
  "options": [
   "36 ÷ 6 + 4 × 15 − 9",
   "36 ÷ 6 × 4 + 15 − 9",
   "36 × 6 ÷ 4 − 15 + 9",
   "36 − 6 × 4 + 15 ÷ 9"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L33C3-M",
  "sub_no": 1
 },
 {
  "id": "L33C3-S2",
  "lv": 25,
  "q": "Applying BODMAS to 36 ÷ 6 × 4 + 15 − 9, evaluate 36 ÷ 6 × 4 first (left to right):",
  "options": [
   "1.5",
   "6",
   "24",
   "10"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L33C3-M",
  "sub_no": 2
 },
 {
  "id": "L33C3-S3",
  "lv": 25,
  "q": "Now evaluate 24 + 15 − 9:",
  "options": [
   "20",
   "48",
   "36",
   "30"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L33C3-M",
  "sub_no": 3
 },
 {
  "id": "L33C3-S4",
  "lv": 25,
  "q": "What is 36 ÷ 6?",
  "options": [
   "6",
   "5",
   "7",
   "4"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L33C3-M",
  "sub_no": 4
 },
 {
  "id": "L33C4-M",
  "lv": 25,
  "q": "What is the output?\r\nchar ch = 'A';\r\nint k = 0;\r\nwhile (ch <= 'G') {\r\n    k += (ch - 'A');\r\n    ch += 2;\r\n}\r\nprintf(\"%c %d\", ch, k);",
  "options": [
   "I 12",
   "G 12",
   "I 16",
   "H 12"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L33C4-S1",
  "lv": 25,
  "q": "Which characters does ch take inside the loop body as it increments by 2 starting from 'A'?",
  "options": [
   "'A', 'C', 'E'",
   "'A', 'C', 'E', 'G'",
   "'B', 'D', 'F'",
   "'A', 'B', 'C', 'D'"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L33C4-M",
  "sub_no": 1
 },
 {
  "id": "L33C4-S2",
  "lv": 25,
  "q": "After processing ch = 'G' (which is 6 places after 'A'), ch += 2 advances ch to which character, terminating the loop?",
  "options": [
   "'G'",
   "'H'",
   "'I'",
   "'J'"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L33C4-M",
  "sub_no": 2
 },
 {
  "id": "L33C4-S3",
  "lv": 25,
  "q": "The values of (ch - 'A') added to k for 'A', 'C', 'E', and 'G' are 0, 2, 4, and 6. What is their sum?",
  "options": [
   "10",
   "6",
   "14",
   "12"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L33C4-M",
  "sub_no": 3
 },
 {
  "id": "L33C4-S4",
  "lv": 25,
  "q": "In C, characters like 'A' and 'G' are stored internally as?",
  "options": [
   "Integer ASCII codes",
   "Floating-point numbers",
   "Strings",
   "Boolean values"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L33C4-M",
  "sub_no": 4
 },
 {
  "id": "L34C1-M",
  "lv": 25,
  "q": "Three soldiers and three cannibals must cross a river in a boat that holds at most 2 people. At no point on either bank (including people in the boat at that bank) may cannibals outnumber soldiers (unless there are 0 soldiers on that bank). What is the minimum number of one-way boat crossings needed to get everyone across?",
  "options": [
   "11",
   "9",
   "13",
   "7"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L34C1-S1",
  "lv": 25,
  "q": "For n people to cross in a 2-person boat without constraints, the minimum crossings is 2n − 3 (which would be 9 for 6 people). Why does the cannibal constraint require extra crossings?",
  "options": [
   "Each round trip limits capacity to 1 passenger",
   "Extra trips shuttle cannibals without outnumbering soldiers",
   "Returning empty is disallowed by the 2-person limit",
   "Soldiers can never leave two cannibals together alone"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L34C1-M",
  "sub_no": 1
 },
 {
  "id": "L34C1-S2",
  "lv": 25,
  "q": "On Crossing 1, 2 cannibals cross (2C on far bank). Crossing 2: 1 cannibal returns. Crossing 3: 2 cannibals cross (3C on far bank). Crossing 4: 1 cannibal returns (2C on far bank). Now on Crossing 5, who must cross together so soldiers are not outnumbered on the far bank?",
  "options": [
   "1 soldier and 1 cannibal",
   "2 cannibals",
   "2 soldiers",
   "1 soldier alone"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L34C1-M",
  "sub_no": 2
 },
 {
  "id": "L34C1-S3",
  "lv": 25,
  "q": "After Crossing 5 (2 soldiers cross, leaving 1S + 1C on near bank and 2S + 2C on far bank), Crossing 6 brings 1 soldier and 1 cannibal back (2S + 2C on near bank). Crossing 7 sends 2 soldiers across (3S + 1C on far bank). How many more crossings (8 to 11) are needed to shuttle the remaining 2 cannibals across?",
  "options": [
   "2",
   "3",
   "5",
   "4"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L34C1-M",
  "sub_no": 3
 },
 {
  "id": "L34C1-S4",
  "lv": 25,
  "q": "If there are 0 soldiers and 3 cannibals on a bank, is the safety rule violated?",
  "options": [
   "No, the constraint applies only when soldiers are present",
   "Yes, because 3 cannibals still outnumber 0 soldiers",
   "Yes, because 3 people exceed bank holding limits",
   "No, unless the boat is currently docked at that bank"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L34C1-M",
  "sub_no": 4
 },
 {
  "id": "L34C2-M",
  "lv": 26,
  "q": "Fill in the blanks: \"___ Alps are renowned ___ skiing, and ___ European Union invests heavily in alpine infrastructure.\"",
  "options": [
   "The, for, the",
   "No article, with, the",
   "The, with, an",
   "No article, for, an"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L34C2-S1",
  "lv": 26,
  "q": "Mountain ranges in plural form (like \"Alps\" and \"Himalayas\") always take which article?",
  "options": [
   "a",
   "the",
   "an",
   "no article"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L34C2-M",
  "sub_no": 1
 },
 {
  "id": "L34C2-S2",
  "lv": 26,
  "q": "Which preposition follows \"renowned\" when stating the reason for someone’s or something’s fame?",
  "options": [
   "with",
   "at",
   "for",
   "of"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L34C2-M",
  "sub_no": 2
 },
 {
  "id": "L34C2-S3",
  "lv": 26,
  "q": "Political unions and organizations with words like \"Union\" or \"Kingdom\" in their names (e.g., European Union, United Kingdom) take which article?",
  "options": [
   "a",
   "an",
   "no article",
   "the"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L34C2-M",
  "sub_no": 3
 },
 {
  "id": "L34C2-S4",
  "lv": 26,
  "q": "What does \"renowned\" mean?",
  "options": [
   "Widely admired and famous",
   "Completely obscure locally",
   "Recently rebuilt by teams",
   "Quietly reserved in tone"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L34C2-M",
  "sub_no": 4
 },
 {
  "id": "L34C3-M",
  "lv": 26,
  "q": "An inlet pipe can fill a tank in 8 hours. Due to a leak at the bottom, it takes 10 hours to fill the tank. If the tank is full and the inlet pipe is closed, how many hours will the leak alone take to empty the tank?",
  "options": [
   "40 hours",
   "18 hours",
   "32 hours",
   "80 hours"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L34C3-S1",
  "lv": 26,
  "q": "Taking tank capacity = LCM(8, 10) = 40 litres, what is the filling rate of the inlet pipe alone?",
  "options": [
   "4 L/hr",
   "5 L/hr",
   "8 L/hr",
   "10 L/hr"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L34C3-M",
  "sub_no": 1
 },
 {
  "id": "L34C3-S2",
  "lv": 26,
  "q": "With the leak open, the net filling rate is 40 ÷ 10 = 4 L/hr. How many litres per hour is the leak draining?",
  "options": [
   "4 L/hr",
   "2 L/hr",
   "1 L/hr",
   "5 L/hr"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L34C3-M",
  "sub_no": 2
 },
 {
  "id": "L34C3-S3",
  "lv": 26,
  "q": "At a draining rate of 1 L/hr, how long does the leak take to empty all 40 litres?",
  "options": [
   "32 hours",
   "36 hours",
   "44 hours",
   "40 hours"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L34C3-M",
  "sub_no": 3
 },
 {
  "id": "L34C3-S4",
  "lv": 26,
  "q": "Net rate with an inlet and a leak equals?",
  "options": [
   "Inlet rate − Leak rate",
   "Inlet rate + Leak rate",
   "Leak rate − Inlet rate",
   "Inlet rate × Leak rate"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L34C3-M",
  "sub_no": 4
 },
 {
  "id": "L34C4-M",
  "lv": 26,
  "q": "If the 7-digit number 54x29y6 is divisible by 72, what is the maximum possible value of (2x + 3y)?",
  "options": [
   "27",
   "23",
   "29",
   "17"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L34C4-S1",
  "lv": 26,
  "q": "For 54x29y6 to be divisible by 8, the last three digits 9y6 must be divisible by 8. Since 900 ÷ 8 leaves remainder 4, 40 + 10y + 6 = 46 + 10y must be divisible by 8. Which two digits work for y?",
  "options": [
   "1 and 5",
   "1 and 9",
   "3 and 7",
   "2 and 6"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L34C4-M",
  "sub_no": 1
 },
 {
  "id": "L34C4-S2",
  "lv": 26,
  "q": "To maximize (2x + 3y), test y = 7 first: sum of digits = 5 + 4 + x + 2 + 9 + 7 + 6 = 33 + x. For divisibility by 9, what must x be?",
  "options": [
   "7",
   "9",
   "3",
   "1"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L34C4-M",
  "sub_no": 2
 },
 {
  "id": "L34C4-S3",
  "lv": 26,
  "q": "Testing y = 3 gives sum 29 + x (x = 7, so 2x + 3y = 23), whereas y = 7 gives sum 33 + x (x = 3, so 2x + 3y = 27). What are the two valid values of y?",
  "options": [
   "y = 1 and y = 9",
   "y = 2 and y = 6",
   "y = 0 and y = 8",
   "y = 3 and y = 7"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L34C4-M",
  "sub_no": 3
 },
 {
  "id": "L34C4-S4",
  "lv": 26,
  "q": "Between (x = 7, y = 3) giving 23 and (x = 3, y = 7) giving 27, evaluate the maximum value 2(3) + 3(7):",
  "options": [
   "27",
   "23",
   "37",
   "29"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L34C4-M",
  "sub_no": 4
 },
 {
  "id": "L35C1-M",
  "lv": 27,
  "q": "What is the output?\r\nint a = 12, b = 10, c = 0;\r\nwhile (a & b) {\r\n    c++;\r\n    a >>= 1;\r\n}\r\nprintf(\"%d %d\", a, c);",
  "options": [
   "1 3",
   "0 4",
   "3 2",
   "1 2"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L35C1-S1",
  "lv": 27,
  "q": "Write a = 12 and b = 10 in 4-bit binary:",
  "options": [
   "1110 and 1010",
   "1100 and 1010",
   "1010 and 1100",
   "1100 and 1001"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L35C1-M",
  "sub_no": 1
 },
 {
  "id": "L35C1-S2",
  "lv": 27,
  "q": "Iteration 1: 12 & 10 = 8 (non-zero), c becomes 1, a becomes 6 (0110). Iteration 2: 6 & 10 = 2 (non-zero), c becomes 2, a becomes 3 (0011). Iteration 3: 3 & 10 = 2 (non-zero), c becomes 3, a becomes?",
  "options": [
   "0",
   "2",
   "1",
   "3"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L35C1-M",
  "sub_no": 2
 },
 {
  "id": "L35C1-S3",
  "lv": 27,
  "q": "In Iteration 4, a is 1 (0001) and b is 10 (1010). What does (1 & 10) evaluate to, terminating the loop?",
  "options": [
   "1",
   "10",
   "2",
   "0"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L35C1-M",
  "sub_no": 3
 },
 {
  "id": "L35C1-S4",
  "lv": 27,
  "q": "In C, what does a >>= 1 do to a positive integer a?",
  "options": [
   "Divides positive a by 2",
   "Multiplies positive a by 2",
   "Rotates low bit into sign bit",
   "Clears the least significant bit"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L35C1-M",
  "sub_no": 4
 },
 {
  "id": "L35C2-M",
  "lv": 27,
  "q": "Statements: All artists are dreamers. Some dreamers are realists. No realist is a cynic. Conclusions: I. Some dreamers are not cynics. II. Some artists are realists. Which conclusion(s) logically follow?",
  "options": [
   "Only I follows",
   "Only II follows",
   "Both I and II follow",
   "Neither follows"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L35C2-S1",
  "lv": 27,
  "q": "Consider the dreamers who are also realists (\"Some dreamers are realists\"). Since NO realist is a cynic, can those dreamers be cynics?",
  "options": [
   "Yes, those dreamers may be cynics",
   "No, none of those dreamers are cynics",
   "Only if those dreamers are artists",
   "Cannot be determined from premises"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L35C2-M",
  "sub_no": 1
 },
 {
  "id": "L35C2-S2",
  "lv": 27,
  "q": "Does \"All artists are dreamers\" and \"Some dreamers are realists\" force the Artists circle to overlap with the Realists circle?",
  "options": [
   "Yes, every artist must be a realist",
   "Yes, at least one artist is realist",
   "No, Realists can lie outside Artists",
   "Only when cynics overlap with dreamers"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L35C2-M",
  "sub_no": 2
 },
 {
  "id": "L35C2-S3",
  "lv": 27,
  "q": "Because Conclusion II (\"Some artists are realists\") is only a possibility and not guaranteed in all valid diagrams, it is considered?",
  "options": [
   "Logically valid",
   "Necessarily true",
   "Equivalent to I",
   "Logically invalid"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L35C2-M",
  "sub_no": 3
 },
 {
  "id": "L35C2-S4",
  "lv": 27,
  "q": "If \"Some X are Y\" and \"No Y is Z\", what always follows?",
  "options": [
   "Some X are not Z",
   "No X is Z",
   "All X are Z",
   "All Z are X"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L35C2-M",
  "sub_no": 4
 },
 {
  "id": "L35C3-M",
  "lv": 27,
  "q": "Choose the word MOST SIMILAR in meaning to \"ACRIMONIOUS\" and the word MOST OPPOSITE in meaning to \"PLACATE\":",
  "options": [
   "Bitter, Provoke",
   "Harmonious, Appease",
   "Caustic, Pacify",
   "Gentle, Antagonize"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L35C3-S1",
  "lv": 27,
  "q": "An \"acrimonious\" debate or divorce is characterized by?",
  "options": [
   "Warmth and mutual affection",
   "Anger and bitterness",
   "Silence and boredom",
   "Humor and lightheartedness"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L35C3-M",
  "sub_no": 1
 },
 {
  "id": "L35C3-S2",
  "lv": 27,
  "q": "Which word is a direct synonym of \"acrimonious\"?",
  "options": [
   "Amiable",
   "Cordial",
   "Bitter",
   "Genial"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L35C3-M",
  "sub_no": 2
 },
 {
  "id": "L35C3-S3",
  "lv": 27,
  "q": "To \"placate\" someone means to make them less angry or hostile. Which word is its antonym?",
  "options": [
   "Appease",
   "Mollify",
   "Conciliate",
   "Provoke"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L35C3-M",
  "sub_no": 3
 },
 {
  "id": "L35C3-S4",
  "lv": 27,
  "q": "Which word is a synonym of \"placate\"?",
  "options": [
   "Appease",
   "Agitate",
   "Infuriate",
   "Incense"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L35C3-M",
  "sub_no": 4
 },
 {
  "id": "L35C4-M",
  "lv": 28,
  "q": "You are given 2 identical eggs and access to a 100-story building. An egg breaks if dropped from floor F or higher, and survives if dropped below floor F. What is the minimum number of drops required in the WORST CASE to guarantee finding the exact critical floor F?",
  "options": [
   "14",
   "13",
   "15",
   "10"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L35C4-S1",
  "lv": 28,
  "q": "If the first egg breaks on your very first drop from floor k, you must test floors 1, 2, ..., k−1 one by one with the second egg, taking k drops total. To keep the worst-case drops constant at d, after surviving floor d, how many floors higher should you drop the first egg next?",
  "options": [
   "d floors higher",
   "d − 1 floors higher",
   "10 floors higher",
   "Double the floor"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L35C4-M",
  "sub_no": 1
 },
 {
  "id": "L35C4-S2",
  "lv": 28,
  "q": "With step sizes decreasing by 1 each time (d, d−1, d−2, ..., 1), the maximum number of floors covered in d drops is the triangular number d(d + 1)/2. What is the smallest integer d such that d(d + 1)/2 ≥ 100?",
  "options": [
   "12",
   "13",
   "14",
   "15"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L35C4-M",
  "sub_no": 2
 },
 {
  "id": "L35C4-S3",
  "lv": 28,
  "q": "Calculate 14 × 15 ÷ 2:",
  "options": [
   "95",
   "115",
   "120",
   "105"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L35C4-M",
  "sub_no": 3
 },
 {
  "id": "L35C4-S4",
  "lv": 28,
  "q": "Why can you not just use binary search (dropping at floor 50 first) to minimize worst-case drops?",
  "options": [
   "Breaking at 50 forces linear drops from 1 to 49",
   "Halving rounds downward to miss boundary floors",
   "Halving guarantees 10 worst-case drops instead of 14",
   "Breaking at 50 wastes Egg 2 on even-numbered floors"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L35C4-M",
  "sub_no": 4
 },
 {
  "id": "L36C1-M",
  "lv": 28,
  "q": "Let N = 2^4 × 3^3 × 5^2. How many positive divisors of N are perfect squares?",
  "options": [
   "12",
   "8",
   "10",
   "16"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L36C1-S1",
  "lv": 28,
  "q": "For a divisor 2^a × 3^b × 5^c to be a perfect square, all exponents a, b, and c must be?",
  "options": [
   "Positive odd integers",
   "Even non-negative integers",
   "Strict multiples of 3",
   "Strictly prime integers"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L36C1-M",
  "sub_no": 1
 },
 {
  "id": "L36C1-S2",
  "lv": 28,
  "q": "From 0 ≤ a ≤ 4, the valid even choices for a are {0, 2, 4} (3 choices). How many valid even choices exist for b (0 ≤ b ≤ 3) and c (0 ≤ c ≤ 2) respectively?",
  "options": [
   "3 and 2",
   "1 and 1",
   "2 and 2",
   "4 and 3"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L36C1-M",
  "sub_no": 2
 },
 {
  "id": "L36C1-S3",
  "lv": 28,
  "q": "Multiplying the number of independent choices for a, b, and c gives 3 × 2 × 2 =?",
  "options": [
   "7",
   "10",
   "24",
   "12"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L36C1-M",
  "sub_no": 3
 },
 {
  "id": "L36C1-S4",
  "lv": 28,
  "q": "Is 1 (= 2^0 × 3^0 × 5^0) considered a perfect square?",
  "options": [
   "Yes (1 = 1²)",
   "No",
   "Only for odd numbers",
   "Only in geometry"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L36C1-M",
  "sub_no": 4
 },
 {
  "id": "L36C2-M",
  "lv": 28,
  "q": "Two blends of tea costing ₹240/kg and ₹300/kg are mixed in the ratio 3 : 2. If the blended tea is sold at ₹316.80/kg, what is the percentage profit earned?",
  "options": [
   "20%",
   "18%",
   "15%",
   "22%"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L36C2-S1",
  "lv": 28,
  "q": "Using weighted average for 3 kg at ₹240/kg and 2 kg at ₹300/kg, what is the total cost of 5 kg of the blend?",
  "options": [
   "₹1,380",
   "₹1,320",
   "₹1,260",
   "₹1,440"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L36C2-M",
  "sub_no": 1
 },
 {
  "id": "L36C2-S2",
  "lv": 28,
  "q": "Dividing ₹1,320 by 5 kg gives the Cost Price per kg of the blend. What is 1320 ÷ 5?",
  "options": [
   "₹260/kg",
   "₹268/kg",
   "₹264/kg",
   "₹270/kg"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L36C2-M",
  "sub_no": 2
 },
 {
  "id": "L36C2-S3",
  "lv": 28,
  "q": "Selling at ₹316.80/kg when CP is ₹264/kg yields a profit of ₹52.80/kg. What is (52.80 / 264) × 100%?",
  "options": [
   "18%",
   "25%",
   "15%",
   "20%"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L36C2-M",
  "sub_no": 3
 },
 {
  "id": "L36C2-S4",
  "lv": 28,
  "q": "If Profit = ₹52.80 and Cost Price = ₹264, what is the decimal ratio Profit ÷ CP?",
  "options": [
   "0.2",
   "0.02",
   "0.25",
   "0.18"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L36C2-M",
  "sub_no": 4
 },
 {
  "id": "L36C3-M",
  "lv": 28,
  "q": "Choose the correct option: \"The author’s ___ tone could not ___ the critics, who remained ___ to his sudden change of heart.\"",
  "options": [
   "censorious, mollify, impervious",
   "censurious, mollify, imperious",
   "censorious, nullify, imperious",
   "sensorious, nullify, impervious"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L36C3-S1",
  "lv": 28,
  "q": "Which adjective means \"severely critical of others\" (derived from \"censure\", to express severe disapproval)?",
  "options": [
   "Imperious",
   "Censorious",
   "Credulous",
   "Amorous"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L36C3-M",
  "sub_no": 1
 },
 {
  "id": "L36C3-S2",
  "lv": 28,
  "q": "Which verb means \"to appease the anger or anxiety of someone\"?",
  "options": [
   "Nullify",
   "Vilify",
   "Mollify",
   "Amplify"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L36C3-M",
  "sub_no": 2
 },
 {
  "id": "L36C3-S3",
  "lv": 28,
  "q": "Someone who is unable to be affected or influenced by something is ___ to it (not to be confused with \"imperious\", meaning arrogant and domineering).",
  "options": [
   "Imperious",
   "Pervious",
   "Precious",
   "Impervious"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L36C3-M",
  "sub_no": 3
 },
 {
  "id": "L36C3-S4",
  "lv": 28,
  "q": "Which preposition follows \"impervious\"?",
  "options": [
   "to",
   "with",
   "from",
   "by"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L36C3-M",
  "sub_no": 4
 },
 {
  "id": "L36C4-M",
  "lv": 29,
  "q": "What is the output?\r\nint a = 0, i;\r\nfor (i = 1; i <= 5; i++) {\r\n    switch (i % 2) {\r\n        case 0: a += i; break;\r\n        case 1: a -= (i == 3) ? 0 : 1;\r\n    }\r\n}\r\nprintf(\"%d %d\", i, a);",
  "options": [
   "6 4",
   "5 4",
   "6 3",
   "6 6"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L36C4-S1",
  "lv": 29,
  "q": "After the loop for (i = 1; i <= 5; i++) finishes, what is the final value of the loop counter i?",
  "options": [
   "5",
   "6",
   "4",
   "0"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L36C4-M",
  "sub_no": 1
 },
 {
  "id": "L36C4-S2",
  "lv": 29,
  "q": "For even values of i (i = 2 and i = 4), case 0 executes a += i. How much is added to a in total from even iterations?",
  "options": [
   "2",
   "4",
   "6",
   "8"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L36C4-M",
  "sub_no": 2
 },
 {
  "id": "L36C4-S3",
  "lv": 29,
  "q": "For odd values of i (1, 3, 5), case 1 subtracts 1 when i != 3, and subtracts 0 when i == 3. How much is subtracted from a across all odd iterations?",
  "options": [
   "3",
   "1",
   "0",
   "2"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L36C4-M",
  "sub_no": 3
 },
 {
  "id": "L36C4-S4",
  "lv": 29,
  "q": "Combining +6 from even iterations and −2 from odd iterations gives a =?",
  "options": [
   "4",
   "8",
   "3",
   "5"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L36C4-M",
  "sub_no": 4
 },
 {
  "id": "L37C1-M",
  "lv": 29,
  "q": "You have 27 identical-looking billiard balls, and one of them is slightly heavier than the others. Using a balance scale, what is the minimum number of weighings needed to guarantee finding the heavy ball?",
  "options": [
   "3",
   "4",
   "9",
   "2"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L37C1-S1",
  "lv": 29,
  "q": "Each weighing on a balance scale can divide the candidate balls into how many equal groups?",
  "options": [
   "2",
   "3",
   "4",
   "9"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L37C1-M",
  "sub_no": 1
 },
 {
  "id": "L37C1-S2",
  "lv": 29,
  "q": "With 3 weighings, a balance scale can distinguish up to 3³ = ? balls when the odd ball is known to be heavier.",
  "options": [
   "17",
   "18",
   "27",
   "36"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L37C1-M",
  "sub_no": 2
 },
 {
  "id": "L37C1-S3",
  "lv": 29,
  "q": "In the first weighing of 27 balls, how many balls are placed on the left pan, right pan, and left aside respectively?",
  "options": [
   "13, 13, 1",
   "10, 10, 7",
   "8, 8, 11",
   "9, 9, 9"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L37C1-M",
  "sub_no": 3
 },
 {
  "id": "L37C1-S4",
  "lv": 29,
  "q": "What is 3 × 3 × 3?",
  "options": [
   "27",
   "17",
   "18",
   "37"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L37C1-M",
  "sub_no": 4
 },
 {
  "id": "L37C2-M",
  "lv": 29,
  "q": "Simplify: [ 1 / (√5 + √4) + 1 / (√6 + √5) + 1 / (√7 + √6) + 1 / (√8 + √7) + 1 / (√9 + √8) ]",
  "options": [
   "1",
   "3",
   "2",
   "√5"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L37C2-S1",
  "lv": 29,
  "q": "Rationalize the denominator of 1 / (√(n+1) + √n) by multiplying top and bottom by (√(n+1) − √n). What does it simplify to?",
  "options": [
   "√(n+1) + √n",
   "√(n+1) − √n",
   "1 / (n + 1)",
   "√n − √(n+1)"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L37C2-M",
  "sub_no": 1
 },
 {
  "id": "L37C2-S2",
  "lv": 29,
  "q": "In the telescoping series (√5 − √4) + (√6 − √5) + (√7 − √6) + (√8 − √7) + (√9 − √8), which two terms do NOT cancel out?",
  "options": [
   "√5 and −√8",
   "√6 and −√7",
   "√9 and −√4",
   "√9 and −√5"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L37C2-M",
  "sub_no": 2
 },
 {
  "id": "L37C2-S3",
  "lv": 29,
  "q": "What are the integer values of √9 and √4?",
  "options": [
   "9 and 4",
   "3 and 4",
   "9 and 2",
   "3 and 2"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L37C2-M",
  "sub_no": 3
 },
 {
  "id": "L37C2-S4",
  "lv": 29,
  "q": "What is 3 − 2?",
  "options": [
   "1",
   "5",
   "-1",
   "0"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L37C2-M",
  "sub_no": 4
 },
 {
  "id": "L37C3-M",
  "lv": 30,
  "q": "A mason can build a wall in 10 days, while a demolition worker can destroy the same wall in 15 days. If they work on alternate days starting with the mason on Day 1, on which day will the wall be completely built for the first time?",
  "options": [
   "55th day",
   "60th day",
   "54th day",
   "56th day"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L37C3-S1",
  "lv": 30,
  "q": "Taking total wall work = LCM(10, 15) = 30 units, the mason builds +3 units/day and the demolition worker removes −2 units/day. What is the net work done in one 2-day cycle?",
  "options": [
   "5 units",
   "1 unit",
   "2 units",
   "3 units"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L37C3-M",
  "sub_no": 1
 },
 {
  "id": "L37C3-S2",
  "lv": 30,
  "q": "Once the wall reaches 30 units during the mason’s turn, the job is done! So save 3 units for the mason’s final day: how many units must be built before that final day?",
  "options": [
   "30 units",
   "17 units",
   "27 units",
   "28 units"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L37C3-M",
  "sub_no": 2
 },
 {
  "id": "L37C3-S3",
  "lv": 30,
  "q": "At 1 net unit per 2-day cycle, how many days does it take to complete 27 cycles (27 units)?",
  "options": [
   "52 days",
   "56 days",
   "44 days",
   "54 days"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L37C3-M",
  "sub_no": 3
 },
 {
  "id": "L37C3-S4",
  "lv": 30,
  "q": "Adding the 55th day (when the mason adds +3 units to reach 27 + 3 = 30 units), the wall finishes on day?",
  "options": [
   "55",
   "54",
   "56",
   "65"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L37C3-M",
  "sub_no": 4
 },
 {
  "id": "L37C4-M",
  "lv": 30,
  "q": "What is the output?\r\nunsigned char i = 250;\r\nint count = 0;\r\nwhile (i > 245) {\r\n    count++;\r\n    i += 3;\r\n}\r\nprintf(\"%d %d\", i, count);",
  "options": [
   "0 2",
   "1 3",
   "3 2",
   "244 2"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L37C4-S1",
  "lv": 30,
  "q": "Iteration 1: i = 250 (> 245), count = 1, i becomes 253. Iteration 2: i = 253 (> 245), count = 2, i becomes 256. In an 8-bit unsigned char, 256 wraps around to?",
  "options": [
   "255",
   "0",
   "1",
   "-1"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L37C4-M",
  "sub_no": 1
 },
 {
  "id": "L37C4-S2",
  "lv": 30,
  "q": "When i wraps from 253 + 3 = 256 to 0 at the end of Iteration 2, the while (i > 245) condition checks 0 > 245 (false) and stops. What are the final values of i and count?",
  "options": [
   "1 and 3",
   "256 and 2",
   "0 and 2",
   "0 and 3"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L37C4-M",
  "sub_no": 2
 },
 {
  "id": "L37C4-S3",
  "lv": 30,
  "q": "In C, arithmetic on unsigned char wraps modulo 256 (0 to 255). What is 253 + 3 mod 256?",
  "options": [
   "256",
   "1",
   "2",
   "0"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L37C4-M",
  "sub_no": 3
 },
 {
  "id": "L37C4-S4",
  "lv": 30,
  "q": "When i becomes 0, what does i > 245 evaluate to?",
  "options": [
   "0 (false)",
   "1 (true)",
   "Compile error",
   "Infinite loop"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L37C4-M",
  "sub_no": 4
 },
 {
  "id": "L38C1-M",
  "lv": 30,
  "q": "Choose the word MOST SIMILAR in meaning to \"SYCOPHANT\" and the word MOST OPPOSITE in meaning to \"MAGNANIMOUS\":",
  "options": [
   "Flatterer, Petty",
   "Critic, Generous",
   "Rebel, Noble",
   "Mentor, Selfish"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L38C1-S1",
  "lv": 30,
  "q": "A \"sycophant\" is a person who acts obsequiously toward someone important in order to gain advantage—in other words, a?",
  "options": [
   "Whistleblower",
   "Flatterer",
   "Philanthropist",
   "Stoic"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L38C1-M",
  "sub_no": 1
 },
 {
  "id": "L38C1-S2",
  "lv": 30,
  "q": "Someone who is \"magnanimous\" is generous or forgiving, especially toward a rival or less powerful person. Which word is its antonym?",
  "options": [
   "Chivalrous",
   "Benevolent",
   "Petty",
   "Altruistic"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L38C1-M",
  "sub_no": 2
 },
 {
  "id": "L38C1-S3",
  "lv": 30,
  "q": "Which word is a direct synonym of \"magnanimous\"?",
  "options": [
   "Vindictive",
   "Miserly",
   "Callous",
   "Noble-minded"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L38C1-M",
  "sub_no": 3
 },
 {
  "id": "L38C1-S4",
  "lv": 30,
  "q": "The Latin root \"magn-\" in \"magnanimous\" means?",
  "options": [
   "Great or large",
   "Small or tiny",
   "Evil or bad",
   "Fast or quick"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L38C1-M",
  "sub_no": 4
 },
 {
  "id": "L38C2-M",
  "lv": 30,
  "q": "In a certain code, \"MONKEY\" is written as \"XDJMNL\" (reverse the word, then shift each letter −1). How is \"TIGER\" written in that code?",
  "options": [
   "QDFHS",
   "SHFDQ",
   "QDFHT",
   "RDFHS"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L38C2-S1",
  "lv": 30,
  "q": "Verify the rule on \"MONKEY\": reversing it gives \"YEKNOM\". Shifting each letter −1 gives X, D, J, M, N, L. What is \"TIGER\" written backwards?",
  "options": [
   "TEGIR",
   "REGIT",
   "TIGRE",
   "REIGT"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L38C2-M",
  "sub_no": 1
 },
 {
  "id": "L38C2-S2",
  "lv": 30,
  "q": "Now shift the first three letters of \"REGIT\" (R, E, G) backward by 1 place (−1) in the alphabet:",
  "options": [
   "S, F, H",
   "Q, D, H",
   "Q, D, F",
   "P, C, E"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L38C2-M",
  "sub_no": 2
 },
 {
  "id": "L38C2-S3",
  "lv": 30,
  "q": "Shifting the last two letters of \"REGIT\" (I and T) backward by 1 place (−1) gives?",
  "options": [
   "J and U",
   "H and U",
   "J and S",
   "H and S"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L38C2-M",
  "sub_no": 3
 },
 {
  "id": "L38C2-S4",
  "lv": 30,
  "q": "Which letter comes immediately before R in the English alphabet?",
  "options": [
   "Q",
   "S",
   "P",
   "T"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L38C2-M",
  "sub_no": 4
 },
 {
  "id": "L38C3-M",
  "lv": 31,
  "q": "You are blindfolded in a dark room at a table with 100 coins: 20 are Heads-up and 80 are Tails-up. You cannot feel which side is up. How can you divide the 100 coins into two piles (not necessarily equal in size) that are GUARANTEED to have the exact same number of Heads-up coins?",
  "options": [
   "Move 20 coins to Pile A, flip all 20, leave 80 in Pile B",
   "Split into two piles of 50 coins and flip one pile of 50",
   "Move 20 coins to Pile A untouched and flip the 80 in Pile B",
   "Split into 40 and 60 coins and flip only the smaller pile"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L38C3-S1",
  "lv": 31,
  "q": "Suppose you randomly pick 20 coins for Pile A, and by chance h of them are Heads-up (where 0 ≤ h ≤ 20). How many Heads-up coins remain in Pile B (the other 80 coins)?",
  "options": [
   "h",
   "20 − h",
   "80 − h",
   "20 + h"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L38C3-M",
  "sub_no": 1
 },
 {
  "id": "L38C3-S2",
  "lv": 31,
  "q": "In Pile A (20 coins total), if h coins are Heads-up, how many coins in Pile A are currently Tails-up?",
  "options": [
   "h",
   "80 − h",
   "20 − h",
   "20"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L38C3-M",
  "sub_no": 2
 },
 {
  "id": "L38C3-S3",
  "lv": 31,
  "q": "When you flip every single coin in Pile A over, all (20 − h) Tails become Heads, and all h Heads become Tails. How many Heads are now in Pile A?",
  "options": [
   "h",
   "20",
   "0",
   "20 − h"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L38C3-M",
  "sub_no": 3
 },
 {
  "id": "L38C3-S4",
  "lv": 31,
  "q": "Do Pile A (20 − h Heads) and Pile B (20 − h Heads) now have the exact same number of Heads regardless of h?",
  "options": [
   "Yes, for every 0 <= h <= 20",
   "Yes, but only when h is even",
   "No, only when h = 10 exactly",
   "No, it requires flipping Pile B too"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L38C3-M",
  "sub_no": 4
 },
 {
  "id": "L38C4-M",
  "lv": 31,
  "q": "A trader sells an item for ₹7,200 at a profit of 20%. He invests the entire profit at 15% per annum simple interest for 4 years. What is the total maturity amount (principal + interest) he receives from this investment?",
  "options": [
   "₹1,920",
   "₹720",
   "₹1,800",
   "₹2,160"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L38C4-S1",
  "lv": 31,
  "q": "If the Selling Price is ₹7,200 after a 20% profit (SP = 1.20 × CP), what is the Cost Price (CP)?",
  "options": [
   "₹5,760",
   "₹6,000",
   "₹6,200",
   "₹5,400"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L38C4-M",
  "sub_no": 1
 },
 {
  "id": "L38C4-S2",
  "lv": 31,
  "q": "What is the profit earned on the sale (SP − CP), which becomes the principal invested?",
  "options": [
   "₹1,320",
   "₹1,100",
   "₹1,200",
   "₹1,440"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L38C4-M",
  "sub_no": 2
 },
 {
  "id": "L38C4-S3",
  "lv": 31,
  "q": "What is the simple interest on ₹1,200 at 15% per annum for 4 years: (1200 × 15 × 4) / 100?",
  "options": [
   "₹680",
   "₹760",
   "₹640",
   "₹720"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L38C4-M",
  "sub_no": 3
 },
 {
  "id": "L38C4-S4",
  "lv": 31,
  "q": "Adding the ₹1,200 principal and ₹720 simple interest gives a total maturity amount of?",
  "options": [
   "₹1,920",
   "₹1,820",
   "₹2,020",
   "₹1,720"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L38C4-M",
  "sub_no": 4
 },
 {
  "id": "L39C1-M",
  "lv": 31,
  "q": "How many unordered pairs of positive integers {a, b} exist such that a + b = 144 and HCF(a, b) = 12?",
  "options": [
   "2",
   "4",
   "6",
   "3"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L39C1-S1",
  "lv": 31,
  "q": "Write a = 12x and b = 12y where x and y are coprime positive integers (HCF(x, y) = 1). From 12x + 12y = 144, what is x + y?",
  "options": [
   "14",
   "12",
   "24",
   "6"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L39C1-M",
  "sub_no": 1
 },
 {
  "id": "L39C1-S2",
  "lv": 31,
  "q": "List the positive integer pairs (x, y) with x ≤ y that sum to 12: (1, 11), (2, 10), (3, 9), (4, 8), (5, 7), (6, 6). Which of these pairs are coprime (HCF = 1)?",
  "options": [
   "(2, 10) and (4, 8)",
   "(3, 9) and (6, 6)",
   "(1, 11) and (5, 7)",
   "All 6 pairs"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L39C1-M",
  "sub_no": 2
 },
 {
  "id": "L39C1-S3",
  "lv": 31,
  "q": "Counting unordered pairs {a, b} (where {12, 132} and {60, 84} are the two valid pairs), how many such pairs exist?",
  "options": [
   "1",
   "3",
   "6",
   "2"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L39C1-M",
  "sub_no": 3
 },
 {
  "id": "L39C1-S4",
  "lv": 31,
  "q": "What is 144 ÷ 12?",
  "options": [
   "12",
   "14",
   "11",
   "16"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L39C1-M",
  "sub_no": 4
 },
 {
  "id": "L39C2-M",
  "lv": 32,
  "q": "Choose the correct words: \"___ Pacific Ocean is vast, yet mariners must remain ___ of sudden storms and ___ their course accordingly.\"",
  "options": [
   "The, wary, alter",
   "No article, wary, altar",
   "The, weary, altar",
   "No article, weary, alter"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L39C2-S1",
  "lv": 32,
  "q": "Which adjective means \"feeling or showing caution about possible dangers or problems\" (as opposed to \"weary\", meaning tired)?",
  "options": [
   "Weary",
   "Wary",
   "Wiry",
   "Wry"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L39C2-M",
  "sub_no": 1
 },
 {
  "id": "L39C2-S2",
  "lv": 32,
  "q": "Which verb means \"to change or cause to change in character or composition\" (as opposed to \"altar\", a sacred table)?",
  "options": [
   "Altar",
   "Falter",
   "Alter",
   "Halter"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L39C2-M",
  "sub_no": 2
 },
 {
  "id": "L39C2-S3",
  "lv": 32,
  "q": "Which article is always used before the names of oceans (e.g., Pacific, Atlantic, Indian)?",
  "options": [
   "a",
   "an",
   "no article",
   "the"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L39C2-M",
  "sub_no": 3
 },
 {
  "id": "L39C2-S4",
  "lv": 32,
  "q": "Which preposition follows \"wary\"?",
  "options": [
   "of",
   "with",
   "to",
   "in"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L39C2-M",
  "sub_no": 4
 },
 {
  "id": "L39C3-M",
  "lv": 32,
  "q": "What is the output?\r\nint a = 3, b = 4, c = 0;\r\nfor (int i = 0; i < 3; i++) {\r\n    c += (a < b) ? a++ : --b;\r\n}\r\nprintf(\"%d %d %d\", a, b, c);",
  "options": [
   "4 2 8",
   "4 3 10",
   "5 2 9",
   "4 3 9"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L39C3-S1",
  "lv": 32,
  "q": "In Iteration 0 (a = 3, b = 4), a < b is true, so a++ returns 3 (added to c) and a becomes 4. In Iteration 1 (a = 4, b = 4), is a < b true or false?",
  "options": [
   "True (1)",
   "False (0)",
   "Undefined",
   "Compile error"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L39C3-M",
  "sub_no": 1
 },
 {
  "id": "L39C3-S2",
  "lv": 32,
  "q": "Because 4 < 4 is false in Iteration 1, the false branch --b runs: b decrements from 4 to 3, and 3 is added to c (making c = 3 + 3 = 6). Now in Iteration 2 (a = 4, b = 3), which branch runs?",
  "options": [
   "a++",
   "Neither",
   "--b",
   "Both"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L39C3-M",
  "sub_no": 2
 },
 {
  "id": "L39C3-S3",
  "lv": 32,
  "q": "In Iteration 2 (a = 4, b = 3), 4 < 3 is false so --b decrements b from 3 to 2 and adds 2 to c. Summing 3 + 3 + 2 yields c =?",
  "options": [
   "10",
   "9",
   "7",
   "8"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L39C3-M",
  "sub_no": 3
 },
 {
  "id": "L39C3-S4",
  "lv": 32,
  "q": "In Iteration 1 (a = 4, b = 4), why did --b return 3 instead of 4?",
  "options": [
   "Pre-decrement subtracts 1 before returning",
   "Post-decrement updates prior to reading",
   "b was promoted to unsigned before check",
   "Ternary evaluates both branches first"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L39C3-M",
  "sub_no": 4
 },
 {
  "id": "L39C4-M",
  "lv": 32,
  "q": "You have a SINGLE non-uniform rope that takes 60 minutes to burn completely from one end to the other, and a box of matches. How can you measure an exact duration of 15 minutes?",
  "options": [
   "It is impossible using only a single rope",
   "Light one end and mark one-quarter length",
   "Fold it into quarters and ignite one tip",
   "Light both ends and count to half its burn"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L39C4-S1",
  "lv": 32,
  "q": "Why does lighting both ends of ONE 60-minute non-uniform rope measure 30 minutes rather than 15 minutes?",
  "options": [
   "Two fronts consume 60 burn-minutes in 30 min",
   "Non-uniform density speeds flames near ends",
   "Meeting at the physical midpoint takes 15 min",
   "Flame speed doubles only for uniform ropes"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L39C4-M",
  "sub_no": 1
 },
 {
  "id": "L39C4-S2",
  "lv": 32,
  "q": "If you light both ends AND a third point in the middle (creating 4 burning fronts), why is that NOT guaranteed to take 15 minutes on a non-uniform rope?",
  "options": [
   "Four burning fronts extinguish earlier due to overlap",
   "Cutting into four pieces cuts burn time regardless of thickness",
   "Midpoint split gives unequal burn durations on each half",
   "Lighting four fronts always forces at least 20 minutes"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L39C4-M",
  "sub_no": 2
 },
 {
  "id": "L39C4-S3",
  "lv": 32,
  "q": "How many 60-minute non-uniform ropes are required at minimum to measure 15 minutes?",
  "options": [
   "1 rope",
   "3 ropes",
   "4 ropes",
   "2 ropes"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L39C4-M",
  "sub_no": 3
 },
 {
  "id": "L39C4-S4",
  "lv": 32,
  "q": "With 2 ropes, you light Rope 1 at both ends and Rope 2 at one end; when Rope 1 finishes (30 min), lighting Rope 2’s other end measures the remaining?",
  "options": [
   "15 minutes",
   "20 minutes",
   "25 minutes",
   "30 minutes"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L39C4-M",
  "sub_no": 4
 },
 {
  "id": "L40C1-M",
  "lv": 33,
  "q": "Statements: No server is a client. All routers are servers. Some switches are clients. Conclusions: I. No router is a client. II. Some switches are not servers. Which follows?",
  "options": [
   "Both I and II follow",
   "Only I follows",
   "Only II follows",
   "Neither follows"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L40C1-S1",
  "lv": 33,
  "q": "Since all routers are servers and no server is a client, can any router be a client?",
  "options": [
   "Yes, some routers can be clients",
   "No, zero routers can be clients",
   "Yes, if some switches are servers",
   "Cannot be uniquely determined"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L40C1-M",
  "sub_no": 1
 },
 {
  "id": "L40C1-S2",
  "lv": 33,
  "q": "Consider the switches that are clients (\"Some switches are clients\"). Since NO client is a server, can those switches be servers?",
  "options": [
   "Yes, all such switches are servers",
   "Only if those switches are routers",
   "No, none of those switches are servers",
   "Cannot be determined from premises"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L40C1-M",
  "sub_no": 2
 },
 {
  "id": "L40C1-S3",
  "lv": 33,
  "q": "If \"All R are S\" and \"No S is C\", what is the relationship between R and C?",
  "options": [
   "Some R are C",
   "All C are R",
   "All R are C",
   "No R is C"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L40C1-M",
  "sub_no": 3
 },
 {
  "id": "L40C1-S4",
  "lv": 33,
  "q": "In logic, \"No A is B\" means the sets A and B are completely?",
  "options": [
   "Disjoint sets",
   "Identical sets",
   "Overlapping sets",
   "Superset-subset pairs"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L40C1-M",
  "sub_no": 4
 },
 {
  "id": "L40C2-M",
  "lv": 33,
  "q": "In a class of 60 students, the ratio of boys to girls is 3 : 2. The average score of the boys in a test is 72, and the average score of the entire class is 75.6. What is the average score of the girls?",
  "options": [
   "81",
   "79.2",
   "80.4",
   "83.1"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L40C2-S1",
  "lv": 33,
  "q": "In a class of 60 students with a 3 : 2 ratio of boys to girls, how many boys and girls are there?",
  "options": [
   "30 boys and 30 girls",
   "36 boys and 24 girls",
   "40 boys and 20 girls",
   "24 boys and 36 girls"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L40C2-M",
  "sub_no": 1
 },
 {
  "id": "L40C2-S2",
  "lv": 33,
  "q": "What is the total score of all 60 students (60 × 75.6)?",
  "options": [
   "4,516",
   "4,556",
   "4,536",
   "4,526"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L40C2-M",
  "sub_no": 2
 },
 {
  "id": "L40C2-S3",
  "lv": 33,
  "q": "Subtracting the boys’ total score (36 × 72 = 2,592) from 4,536 gives the girls’ total score of 1,944. What is 1,944 ÷ 24?",
  "options": [
   "79",
   "71",
   "82",
   "81"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L40C2-M",
  "sub_no": 3
 },
 {
  "id": "L40C2-S4",
  "lv": 33,
  "q": "Using deviation method: each of the 36 boys is 3.6 below the class mean (36 × 3.6 = 129.6 deficit). Dividing 129.6 among 24 girls adds how much above 75.6?",
  "options": [
   "5.4 (75.6 + 5.4 = 81)",
   "3.6",
   "4.4",
   "6.4"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L40C2-M",
  "sub_no": 4
 },
 {
  "id": "L40C3-M",
  "lv": 33,
  "q": "What is the remainder when (7^19 + 2) is divided by 6?",
  "options": [
   "3",
   "1",
   "5",
   "0"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L40C3-S1",
  "lv": 33,
  "q": "What is the remainder when 7 is divided by 6?",
  "options": [
   "0",
   "1",
   "5",
   "6"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L40C3-M",
  "sub_no": 1
 },
 {
  "id": "L40C3-S2",
  "lv": 33,
  "q": "Since 7 ≡ 1 (mod 6), what is 7^19 ≡ 1^19 (mod 6) for any positive exponent 19?",
  "options": [
   "7",
   "0",
   "1",
   "5"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L40C3-M",
  "sub_no": 2
 },
 {
  "id": "L40C3-S3",
  "lv": 33,
  "q": "Adding 2 to the remainder 1 gives 1 + 2 =?",
  "options": [
   "2",
   "4",
   "1",
   "3"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L40C3-M",
  "sub_no": 3
 },
 {
  "id": "L40C3-S4",
  "lv": 33,
  "q": "For any integer k, (6k + 1)^n always leaves what remainder when divided by 6?",
  "options": [
   "1",
   "0",
   "5",
   "n"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L40C3-M",
  "sub_no": 4
 },
 {
  "id": "L40C4-M",
  "lv": 33,
  "q": "Choose the word MOST SIMILAR in meaning to \"ENIGMATIC\" and the word MOST OPPOSITE in meaning to \"SUPERFLUOUS\":",
  "options": [
   "Cryptic, Essential",
   "Obvious, Redundant",
   "Mysterious, Excessive",
   "Clear, Necessary"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L40C4-S1",
  "lv": 33,
  "q": "Something that is \"enigmatic\" is difficult to interpret or understand, meaning it is?",
  "options": [
   "Transparent",
   "Cryptic or mysterious",
   "Predictable",
   "Ordinary"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L40C4-M",
  "sub_no": 1
 },
 {
  "id": "L40C4-S2",
  "lv": 33,
  "q": "What does the adjective \"superfluous\" mean?",
  "options": [
   "Indispensable beyond all doubt",
   "Infrequent across whole regions",
   "Unnecessary beyond what is needed",
   "Superficial lacking deeper merit"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L40C4-M",
  "sub_no": 2
 },
 {
  "id": "L40C4-S3",
  "lv": 33,
  "q": "Which word is a direct antonym of \"superfluous\"?",
  "options": [
   "Redundant",
   "Surplus",
   "Extraneous",
   "Essential"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L40C4-M",
  "sub_no": 3
 },
 {
  "id": "L40C4-S4",
  "lv": 33,
  "q": "Which word is a synonym of \"superfluous\"?",
  "options": [
   "Redundant",
   "Vital",
   "Indispensable",
   "Scarce"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L40C4-M",
  "sub_no": 4
 },
 {
  "id": "L41C1-M",
  "lv": 34,
  "q": "What is the output?\r\nint a = 2, b = 5, c = 1;\r\nwhile (b > 0) {\r\n    if (b & 1) c *= a;\r\n    a *= a;\r\n    b >>= 1;\r\n}\r\nprintf(\"%d\", c);",
  "options": [
   "32",
   "10",
   "25",
   "64"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L41C1-S1",
  "lv": 34,
  "q": "What classic algorithm does this loop implement for base a = 2 and exponent b = 5?",
  "options": [
   "Extended Euclidean division",
   "Binary exponentiation of a^b",
   "Recursive merge partitioning",
   "Modular multiplicative inverse"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L41C1-M",
  "sub_no": 1
 },
 {
  "id": "L41C1-S2",
  "lv": 34,
  "q": "In binary, b = 5 is 101. In Iteration 1 (b = 5, odd), c becomes 1 × 2 = 2, a becomes 4, b becomes 2. In Iteration 2 (b = 2, even), c stays 2, a becomes 16, b becomes 1. In Iteration 3 (b = 1, odd), c becomes 2 × 16 =?",
  "options": [
   "16",
   "64",
   "32",
   "24"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L41C1-M",
  "sub_no": 2
 },
 {
  "id": "L41C1-S3",
  "lv": 34,
  "q": "At the end of Iteration 3, b >>= 1 shifts 1 right by 1 bit, setting b to?",
  "options": [
   "1",
   "-1",
   "2",
   "0"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L41C1-M",
  "sub_no": 3
 },
 {
  "id": "L41C1-S4",
  "lv": 34,
  "q": "What is 2 to the power of 5 (2⁵)?",
  "options": [
   "32",
   "64",
   "16",
   "25"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L41C1-M",
  "sub_no": 4
 },
 {
  "id": "L41C2-M",
  "lv": 34,
  "q": "A farmer must ferry a wolf, a goat, and a cabbage across a river in a boat that holds only the farmer and ONE item. If left alone without the farmer, the wolf eats the goat, and the goat eats the cabbage. What is the minimum number of one-way river crossings needed to safely transport all three?",
  "options": [
   "7",
   "5",
   "9",
   "6"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L41C2-S1",
  "lv": 34,
  "q": "Which item MUST the farmer take across on the very first crossing so that neither remaining pair eats the other?",
  "options": [
   "The wolf",
   "The goat",
   "The cabbage",
   "None (cross empty)"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L41C2-M",
  "sub_no": 1
 },
 {
  "id": "L41C2-S2",
  "lv": 34,
  "q": "After taking the goat across (1), returning alone (2), and taking the wolf across (3), what must the farmer bring BACK on Crossing 4?",
  "options": [
   "The wolf",
   "Nothing",
   "The goat",
   "The cabbage"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L41C2-M",
  "sub_no": 2
 },
 {
  "id": "L41C2-S3",
  "lv": 34,
  "q": "On Crossing 5, the farmer takes the cabbage across (leaving it safely with the wolf). Crossing 6 returns empty, and Crossing 7 brings the goat across. How many crossings in total?",
  "options": [
   "5",
   "6",
   "8",
   "7"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L41C2-M",
  "sub_no": 3
 },
 {
  "id": "L41C2-S4",
  "lv": 34,
  "q": "Can the wolf and the cabbage be left alone together on a bank?",
  "options": [
   "Yes, neither consumes the other",
   "No, the wolf will eat the cabbage",
   "No, only when the boat sits nearby",
   "Yes, unless the goat crossed earlier"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L41C2-M",
  "sub_no": 4
 },
 {
  "id": "L41C3-M",
  "lv": 34,
  "q": "Find the smallest positive integer by which 3,920 must be multiplied so that the product becomes a perfect cube.",
  "options": [
   "700",
   "350",
   "1400",
   "490"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L41C3-S1",
  "lv": 34,
  "q": "Find the prime factorization of 3,920 (392 × 10 = 8 × 49 × 2 × 5):",
  "options": [
   "2³ × 5 × 7²",
   "2⁴ × 5¹ × 7²",
   "2⁴ × 5² × 7",
   "2⁵ × 5 × 7"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L41C3-M",
  "sub_no": 1
 },
 {
  "id": "L41C3-S2",
  "lv": 34,
  "q": "For a number to be a perfect cube, every prime exponent in its factorization must be a multiple of?",
  "options": [
   "2",
   "4",
   "3",
   "5"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L41C3-M",
  "sub_no": 2
 },
 {
  "id": "L41C3-S3",
  "lv": 34,
  "q": "In 2⁴ × 5¹ × 7², to reach the next multiples of 3 (exponents 6, 3, and 3), we must multiply by 2² × 5² × 7¹. What is 4 × 25 × 7?",
  "options": [
   "350",
   "490",
   "1400",
   "700"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L41C3-M",
  "sub_no": 3
 },
 {
  "id": "L41C3-S4",
  "lv": 34,
  "q": "Multiplying 3,920 × 700 yields 2,744,000, a perfect cube. What is the cube root of 2,744,000?",
  "options": [
   "140",
   "70",
   "280",
   "120"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L41C3-M",
  "sub_no": 4
 },
 {
  "id": "L41C4-M",
  "lv": 35,
  "q": "An article is sold at a certain price. If it were sold at 4/5 of that price, there would be a loss of 12%. What is the actual profit percentage when sold at the original price?",
  "options": [
   "10%",
   "12%",
   "8%",
   "15%"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L41C4-S1",
  "lv": 35,
  "q": "Let the Cost Price (CP) be ₹100. A 12% loss means the reduced selling price (4/5 of original SP) is?",
  "options": [
   "₹112",
   "₹88",
   "₹80",
   "₹92"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L41C4-M",
  "sub_no": 1
 },
 {
  "id": "L41C4-S2",
  "lv": 35,
  "q": "If (4/5) × SP = ₹88, solve for the original Selling Price SP = 88 × (5/4):",
  "options": [
   "₹105",
   "₹112",
   "₹110",
   "₹108"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L41C4-M",
  "sub_no": 2
 },
 {
  "id": "L41C4-S3",
  "lv": 35,
  "q": "With CP = ₹100 and original SP = ₹110, what is the actual profit percentage?",
  "options": [
   "12%",
   "8%",
   "20%",
   "10%"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L41C4-M",
  "sub_no": 3
 },
 {
  "id": "L41C4-S4",
  "lv": 35,
  "q": "What is 88 ÷ 4?",
  "options": [
   "22",
   "24",
   "20",
   "18"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L41C4-M",
  "sub_no": 4
 },
 {
  "id": "L42C1-M",
  "lv": 35,
  "q": "Find the missing number in the sequence: 2, 6, 15, 31, 56, ?",
  "options": [
   "92",
   "82",
   "96",
   "88"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L42C1-S1",
  "lv": 35,
  "q": "Find the differences between consecutive terms: (6 − 2), (15 − 6), (31 − 15), (56 − 31). What sequence of numbers do they form?",
  "options": [
   "4, 8, 16, 32",
   "4, 9, 16, 25",
   "3, 9, 15, 21",
   "4, 12, 20, 28"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L42C1-M",
  "sub_no": 1
 },
 {
  "id": "L42C1-S2",
  "lv": 35,
  "q": "Following the pattern of consecutive perfect squares (2², 3², 4², 5²), what is the next difference (6²)?",
  "options": [
   "26",
   "49",
   "36",
   "25"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L42C1-M",
  "sub_no": 2
 },
 {
  "id": "L42C1-S3",
  "lv": 35,
  "q": "Add 36 to the last given term (56): 56 + 36 =?",
  "options": [
   "82",
   "96",
   "90",
   "92"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L42C1-M",
  "sub_no": 3
 },
 {
  "id": "L42C1-S4",
  "lv": 35,
  "q": "What is 6 squared (6²)?",
  "options": [
   "36",
   "16",
   "26",
   "64"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L42C1-M",
  "sub_no": 4
 },
 {
  "id": "L42C2-M",
  "lv": 35,
  "q": "Choose the correct option: \"She has ___ innate aptitude ___ languages and is proficient ___ five dialects, including ___ Mandarin.\"",
  "options": [
   "an, for, in, no article",
   "a, for, at, no article",
   "an, to, in, the",
   "a, to, at, the"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L42C2-S1",
  "lv": 35,
  "q": "Which preposition follows the noun \"aptitude\" (a natural ability to do something)?",
  "options": [
   "at",
   "for",
   "with",
   "of"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L42C2-M",
  "sub_no": 1
 },
 {
  "id": "L42C2-S2",
  "lv": 35,
  "q": "Which preposition correctly follows the adjective \"proficient\" (competent or skilled)?",
  "options": [
   "on",
   "for",
   "in",
   "with"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L42C2-M",
  "sub_no": 2
 },
 {
  "id": "L42C2-S3",
  "lv": 35,
  "q": "Do names of languages (such as English, Hindi, or Mandarin) take an article when used alone as nouns?",
  "options": [
   "Yes, \"the\"",
   "Yes, \"a\"",
   "Yes, \"an\"",
   "No article is used"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L42C2-M",
  "sub_no": 3
 },
 {
  "id": "L42C2-S4",
  "lv": 35,
  "q": "Why is \"an\" used before \"innate\"?",
  "options": [
   "\"Innate\" begins with a vowel sound",
   "\"Innate\" is a verb",
   "\"Innate\" is plural",
   "\"Innate\" is a proper noun"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L42C2-M",
  "sub_no": 4
 },
 {
  "id": "L42C3-M",
  "lv": 35,
  "q": "What is the output?\r\nint i = 0, a = 0, b = 0;\r\nfor (i = 0; i < 4; i++) {\r\n    if (i % 2 == 0 && a++) b++;\r\n    else if (i % 2 != 0 || b++) a++;\r\n}\r\nprintf(\"%d %d\", a, b);",
  "options": [
   "4 2",
   "2 2",
   "3 1",
   "4 0"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L42C3-S1",
  "lv": 35,
  "q": "At i = 0, i % 2 == 0 is true and a++ returns 0 (setting a = 1), so else-if runs b++ (setting b = 1). At i = 2, i % 2 == 0 is true and a starts at 2. Why does the first branch execute b++ at i = 2?",
  "options": [
   "Because i % 2 == 0 and a++ gave 0",
   "Because i % 2 == 0 and a++ gave 2",
   "Because else-if fell through to it",
   "Because b++ triggered short-circuit"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L42C3-M",
  "sub_no": 1
 },
 {
  "id": "L42C3-S2",
  "lv": 35,
  "q": "At i = 1 and i = 3, why is b++ inside \"else if (i % 2 != 0 || b++)\" NOT executed?",
  "options": [
   "Because i is already >= 1",
   "Because b reaches upper limit 2",
   "Because || short-circuits on true",
   "Because != has lower precedence"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L42C3-M",
  "sub_no": 2
 },
 {
  "id": "L42C3-S3",
  "lv": 35,
  "q": "In C, what does any non-zero integer value (such as 2) evaluate to in a boolean condition?",
  "options": [
   "Logical False (0)",
   "Undefined trap value",
   "Unmodified literal (2)",
   "Logical True (1)"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L42C3-M",
  "sub_no": 3
 },
 {
  "id": "L42C3-S4",
  "lv": 35,
  "q": "When i = 0 finishes, what are the values of a and b?",
  "options": [
   "a = 1, b = 1",
   "a = 0, b = 0",
   "a = 2, b = 0",
   "a = 0, b = 2"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L42C3-M",
  "sub_no": 4
 },
 {
  "id": "L42C4-M",
  "lv": 36,
  "q": "In a single-elimination (knockout) tennis tournament with 127 players, every match eliminates 1 player (with byes given as needed). How many total matches must be played to crown a single champion?",
  "options": [
   "126",
   "127",
   "125",
   "66"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L42C4-S1",
  "lv": 36,
  "q": "To narrow 127 players down to 1 undefeated champion, how many players must be eliminated?",
  "options": [
   "127",
   "126",
   "125",
   "116"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L42C4-M",
  "sub_no": 1
 },
 {
  "id": "L42C4-S2",
  "lv": 36,
  "q": "Each match in a knockout tournament eliminates exactly how many players?",
  "options": [
   "2",
   "Half the field",
   "1",
   "0"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L42C4-M",
  "sub_no": 2
 },
 {
  "id": "L42C4-S3",
  "lv": 36,
  "q": "Therefore, for ANY knockout tournament with N players, the total number of matches played is always?",
  "options": [
   "N",
   "N / 2",
   "N + 1",
   "N − 1"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L42C4-M",
  "sub_no": 3
 },
 {
  "id": "L42C4-S4",
  "lv": 36,
  "q": "What is 127 − 1?",
  "options": [
   "126",
   "128",
   "124",
   "116"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L42C4-M",
  "sub_no": 4
 },
 {
  "id": "L43C1-M",
  "lv": 36,
  "q": "What is the remainder when (3^198 + 5^198) is divided by 13?",
  "options": [
   "0",
   "2",
   "12",
   "8"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L43C1-S1",
  "lv": 36,
  "q": "By Fermat’s Little Theorem, since 13 is prime and neither 3 nor 5 is divisible by 13, what are 3^12 mod 13 and 5^12 mod 13?",
  "options": [
   "0 and 0",
   "1 and 1",
   "3 and 5",
   "12 and 12"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L43C1-M",
  "sub_no": 1
 },
 {
  "id": "L43C1-S2",
  "lv": 36,
  "q": "Divide the exponent 198 by 12: 198 = 12 × 16 + 6. Thus, 3^198 + 5^198 ≡ 3^6 + 5^6 (mod 13). Notice 3³ = 27 ≡ 1 (mod 13), so 3^6 ≡?",
  "options": [
   "3",
   "9",
   "1",
   "12"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L43C1-M",
  "sub_no": 2
 },
 {
  "id": "L43C1-S3",
  "lv": 36,
  "q": "Also notice 5² = 25 ≡ −1 (mod 13), so 5^6 = (5²)³ ≡ (−1)³ = −1 ≡ 12 (mod 13). Adding the two remainders gives 1 + 12 = 13, which leaves what remainder when divided by 13?",
  "options": [
   "1",
   "12",
   "2",
   "0"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L43C1-M",
  "sub_no": 3
 },
 {
  "id": "L43C1-S4",
  "lv": 36,
  "q": "Since 3^198 ≡ 1 (mod 13) and 5^198 ≡ 12 (mod 13), adding 1 + 12 = 13 gives remainder 0 (mod 13). What is 27 mod 13?",
  "options": [
   "1",
   "2",
   "0",
   "13"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L43C1-M",
  "sub_no": 4
 },
 {
  "id": "L43C2-M",
  "lv": 36,
  "q": "A and B together can complete a task in 12 days, B and C together in 15 days, and C and A together in 20 days. In how many days can A alone complete the entire task?",
  "options": [
   "30 days",
   "24 days",
   "36 days",
   "40 days"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L43C2-S1",
  "lv": 36,
  "q": "Taking total work = LCM(12, 15, 20) = 60 units, what are the daily work rates of (A+B), (B+C), and (C+A) respectively?",
  "options": [
   "6, 5, 4",
   "5, 4, 3",
   "4, 3, 2",
   "12, 15, 20"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L43C2-M",
  "sub_no": 1
 },
 {
  "id": "L43C2-S2",
  "lv": 36,
  "q": "Adding all three pair rates gives 2(A + B + C) = 5 + 4 + 3 = 12 units/day. What is the combined daily rate of (A + B + C)?",
  "options": [
   "12 units/day",
   "4 units/day",
   "6 units/day",
   "8 units/day"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L43C2-M",
  "sub_no": 2
 },
 {
  "id": "L43C2-S3",
  "lv": 36,
  "q": "Subtracting (B + C) = 4 units/day from (A + B + C) = 6 units/day gives A’s daily rate of 2 units/day. How many days does A take to finish 60 units (60 ÷ 2)?",
  "options": [
   "24 days",
   "36 days",
   "20 days",
   "30 days"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L43C2-M",
  "sub_no": 3
 },
 {
  "id": "L43C2-S4",
  "lv": 36,
  "q": "What is the LCM of 12, 15, and 20?",
  "options": [
   "60",
   "40",
   "80",
   "120"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L43C2-M",
  "sub_no": 4
 },
 {
  "id": "L43C3-M",
  "lv": 37,
  "q": "Choose the word MOST SIMILAR in meaning to \"OSTENTATIOUS\" and the word MOST OPPOSITE in meaning to \"ACQUIESCE\":",
  "options": [
   "Pretentious, Resist",
   "Modest, Yield",
   "Flamboyant, Comply",
   "Humble, Consent"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L43C3-S1",
  "lv": 37,
  "q": "An \"ostentatious\" display of wealth is characterized by?",
  "options": [
   "Quiet humility meant to pass unseen",
   "Showy excess designed to attract awe",
   "Strict thrift aimed at preserving funds",
   "Private generosity given without name"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L43C3-M",
  "sub_no": 1
 },
 {
  "id": "L43C3-S2",
  "lv": 37,
  "q": "Which word is a direct synonym of \"ostentatious\"?",
  "options": [
   "Unassuming",
   "Reticent",
   "Pretentious",
   "Subtle"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L43C3-M",
  "sub_no": 2
 },
 {
  "id": "L43C3-S3",
  "lv": 37,
  "q": "To \"acquiesce\" means to accept something reluctantly without protest. Which word is its antonym?",
  "options": [
   "Comply",
   "Assent",
   "Concur",
   "Resist"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L43C3-M",
  "sub_no": 3
 },
 {
  "id": "L43C3-S4",
  "lv": 37,
  "q": "In formal prose, \"acquiesce\" traditionally pairs with which preposition (as in \"acquiesce ___ a decision\")?",
  "options": [
   "in",
   "for",
   "with",
   "from"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L43C3-M",
  "sub_no": 4
 },
 {
  "id": "L43C4-M",
  "lv": 37,
  "q": "What is the output?\r\nint x = 1, y = 10;\r\nwhile (x < y) {\r\n    x += 2;\r\n    y -= 1;\r\n}\r\nprintf(\"%d %d\", x, y);",
  "options": [
   "7 7",
   "9 6",
   "5 8",
   "8 7"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L43C4-S1",
  "lv": 37,
  "q": "In each iteration, x increases by 2 and y decreases by 1, so the gap (y − x) shrinks by how much per step?",
  "options": [
   "2",
   "3",
   "1",
   "4"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L43C4-M",
  "sub_no": 1
 },
 {
  "id": "L43C4-S2",
  "lv": 37,
  "q": "Starting from x = 1, y = 10 (initial gap = 9), how many iterations does it take for the gap to shrink by 9 (9 ÷ 3)?",
  "options": [
   "2",
   "4",
   "3",
   "5"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L43C4-M",
  "sub_no": 2
 },
 {
  "id": "L43C4-S3",
  "lv": 37,
  "q": "After 3 iterations: x = 1 + 3(2) = 7 and y = 10 − 3(1) = 7. What does the loop condition x < y (7 < 7) evaluate to next?",
  "options": [
   "1 (true)",
   "7",
   "Undefined",
   "0 (false)"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L43C4-M",
  "sub_no": 3
 },
 {
  "id": "L43C4-S4",
  "lv": 37,
  "q": "What is 10 − 3?",
  "options": [
   "7",
   "6",
   "8",
   "13"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L43C4-M",
  "sub_no": 4
 },
 {
  "id": "L44C1-M",
  "lv": 37,
  "q": "On an island live 13 red, 15 green, and 17 blue chameleons. Whenever two chameleons of DIFFERENT colors meet, both change into the third color (e.g., red + green → 2 blue). Is it possible for all 45 chameleons to eventually become the exact same color?",
  "options": [
   "No, it is mathematically impossible",
   "Yes, all 45 can become red",
   "Yes, all 45 can become green",
   "Yes, all 45 can become blue"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L44C1-S1",
  "lv": 37,
  "q": "When a red and a green chameleon meet and both become blue, the counts (R, G, B) change by (−1, −1, +2). By how much does the difference (G − R) change?",
  "options": [
   "Increases by 2",
   "Remains unchanged (0)",
   "Decreases by 1",
   "Triples"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L44C1-M",
  "sub_no": 1
 },
 {
  "id": "L44C1-S2",
  "lv": 37,
  "q": "What if a green and a blue chameleon meet (0, −1, −1 → +2 red)? The difference (G − R) changes by (−1) − (+2) = −3. Thus, any meeting changes pairwise color differences by 0 or ±3, meaning their remainders modulo ___ are invariant!",
  "options": [
   "2",
   "3",
   "5",
   "13"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L44C1-M",
  "sub_no": 2
 },
 {
  "id": "L44C1-S3",
  "lv": 37,
  "q": "Initially, the differences are 15 − 13 = 2, 17 − 15 = 2, and 17 − 13 = 4. For all chameleons to become one color, two of the counts must become 0 (so their difference becomes 0, which is divisible by 3). Are any of the initial differences (2, 2, 4) divisible by 3?",
  "options": [
   "Yes, 4 leaves remainder 0 mod 3",
   "Yes, 2 leaves remainder 0 mod 3",
   "Yes, both 2 and 4 divide evenly",
   "No, none are divisible by 3"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L44C1-M",
  "sub_no": 3
 },
 {
  "id": "L44C1-S4",
  "lv": 37,
  "q": "What is 13 + 15 + 17?",
  "options": [
   "45",
   "35",
   "43",
   "47"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L44C1-M",
  "sub_no": 4
 },
 {
  "id": "L44C2-M",
  "lv": 38,
  "q": "If \"A $ B\" means \"A is the mother of B\", \"A # B\" means \"A is the father of B\", and \"A @ B\" means \"A is the husband of B\", what does \"P @ Q $ R # S\" mean about P’s relation to S?",
  "options": [
   "P is the paternal grandfather of S",
   "P is the maternal grandfather of S",
   "P is the father of S",
   "P is the uncle of S"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L44C2-S1",
  "lv": 38,
  "q": "Decode \"R # S\": what is R’s relationship to S?",
  "options": [
   "Mother",
   "Father",
   "Brother",
   "Son"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L44C2-M",
  "sub_no": 1
 },
 {
  "id": "L44C2-S2",
  "lv": 38,
  "q": "Decode \"Q $ R\": Q is the mother of R (who is S’s father). Thus, Q is S’s?",
  "options": [
   "Maternal grandmother",
   "Aunt",
   "Paternal grandmother",
   "Sister"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L44C2-M",
  "sub_no": 2
 },
 {
  "id": "L44C2-S3",
  "lv": 38,
  "q": "Decode \"P @ Q\": P is the husband of Q (S’s paternal grandmother). Therefore, P is S’s?",
  "options": [
   "Father",
   "Maternal grandfather",
   "Uncle",
   "Paternal grandfather"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L44C2-M",
  "sub_no": 3
 },
 {
  "id": "L44C2-S4",
  "lv": 38,
  "q": "Your father’s father is known as your?",
  "options": [
   "Paternal grandfather",
   "Maternal grandfather",
   "Great-uncle",
   "Stepfather"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L44C2-M",
  "sub_no": 4
 },
 {
  "id": "L44C3-M",
  "lv": 38,
  "q": "Find the value of: (1 − 1/3)(1 − 1/4)(1 − 1/5) ... (1 − 1/100)",
  "options": [
   "1/50",
   "1/100",
   "2/99",
   "99/100"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L44C3-S1",
  "lv": 38,
  "q": "Simplify the first three factors: (1 − 1/3) = 2/3, (1 − 1/4) = 3/4, and (1 − 1/5) =?",
  "options": [
   "5/4",
   "4/5",
   "1/5",
   "3/5"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L44C3-M",
  "sub_no": 1
 },
 {
  "id": "L44C3-S2",
  "lv": 38,
  "q": "In the product (2/3) × (3/4) × (4/5) × ... × (99/100), each denominator cancels with the next numerator. Which numerator and denominator remain?",
  "options": [
   "1 and 100",
   "3 and 99",
   "2 and 100",
   "2 and 99"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L44C3-M",
  "sub_no": 2
 },
 {
  "id": "L44C3-S3",
  "lv": 38,
  "q": "Simplify the fraction 2/100 to its lowest terms:",
  "options": [
   "1/20",
   "2/50",
   "1/25",
   "1/50"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L44C3-M",
  "sub_no": 3
 },
 {
  "id": "L44C3-S4",
  "lv": 38,
  "q": "What is 1 − 1/100?",
  "options": [
   "99/100",
   "1/100",
   "98/100",
   "100/99"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L44C3-M",
  "sub_no": 4
 },
 {
  "id": "L44C4-M",
  "lv": 38,
  "q": "Choose the correct option: \"The ___ CEO’s decision to ___ the merger was praised ___ every stakeholder in ___ organization.\"",
  "options": [
   "eminent, expedite, by, the",
   "imminent, expedite, with, the",
   "eminent, impede, with, an",
   "imminent, impede, by, an"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L44C4-S1",
  "lv": 38,
  "q": "Which adjective means \"famous and respected within a particular sphere\" (as opposed to \"imminent\", meaning about to happen)?",
  "options": [
   "Imminent",
   "Eminent",
   "Immanent",
   "Emanate"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L44C4-M",
  "sub_no": 1
 },
 {
  "id": "L44C4-S2",
  "lv": 38,
  "q": "Which verb means \"to make an action or process happen sooner or be accomplished more quickly\"?",
  "options": [
   "Impede",
   "Procrastinate",
   "Expedite",
   "Hinder"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L44C4-M",
  "sub_no": 2
 },
 {
  "id": "L44C4-S3",
  "lv": 38,
  "q": "In passive voice (\"was praised ___ every stakeholder\"), which preposition introduces the agent performing the action?",
  "options": [
   "with",
   "from",
   "of",
   "by"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L44C4-M",
  "sub_no": 3
 },
 {
  "id": "L44C4-S4",
  "lv": 38,
  "q": "Why is \"the\" used before \"organization\" in the sentence?",
  "options": [
   "It refers to the specific company led by the CEO",
   "\"Organization\" starts with a vowel",
   "It is a plural noun",
   "It is an uncountable noun"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L44C4-M",
  "sub_no": 4
 },
 {
  "id": "L45C1-M",
  "lv": 38,
  "q": "A man invests ₹24,000 across three schemes A, B, and C offering 6%, 8%, and 10% simple interest per annum respectively. The amount invested in C is twice that in A, and his total annual interest is ₹2,000. How much did he invest in scheme B?",
  "options": [
   "₹12,000",
   "₹10,000",
   "₹11,000",
   "₹8,000"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L45C1-S1",
  "lv": 38,
  "q": "Let the amount invested in A be x, so the amount in C is 2x, and the amount in B is (24,000 − 3x). Notice the weighted average rate of A (at 6%) and C (at 10%) combined in a 1 : 2 ratio: (1×6% + 2×10%) / 3 =?",
  "options": [
   "8%",
   "8 2/3 %",
   "9%",
   "7.5%"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L45C1-M",
  "sub_no": 1
 },
 {
  "id": "L45C1-S2",
  "lv": 38,
  "q": "Write the annual interest equation: 0.06x + 0.08(24,000 − 3x) + 0.10(2x) = 2,000. Simplifying 0.06x + 1,920 − 0.24x + 0.20x = 2,000 gives 0.02x =?",
  "options": [
   "₹90",
   "₹70",
   "₹80",
   "₹85"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L45C1-M",
  "sub_no": 2
 },
 {
  "id": "L45C1-S3",
  "lv": 38,
  "q": "From 0.02x = 80, we get x = ₹4,000 (in A) and 2x = ₹8,000 (in C). Subtracting 4,000 + 8,000 from ₹24,000 gives B’s investment of?",
  "options": [
   "₹10,000",
   "₹11,000",
   "₹13,000",
   "₹12,000"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L45C1-M",
  "sub_no": 3
 },
 {
  "id": "L45C1-S4",
  "lv": 38,
  "q": "Verify with A = ₹4,000, B = ₹12,000, and C = ₹8,000: 6% of 4,000 (₹240) + 8% of 12,000 (₹960) + 10% of 8,000 (₹800) equals?",
  "options": [
   "₹2,000",
   "₹1,920",
   "₹2,080",
   "₹1,800"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L45C1-M",
  "sub_no": 4
 },
 {
  "id": "L45C2-M",
  "lv": 39,
  "q": "What is the output?\r\nint i = 1, res = 0;\r\nfor (; i <= 6; i++) {\r\n    if (i & 1) res += (i << 1);\r\n    else res -= (i >> 1);\r\n}\r\nprintf(\"%d\", res);",
  "options": [
   "12",
   "18",
   "14",
   "22"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L45C2-S1",
  "lv": 39,
  "q": "When i is odd (i = 1, 3, 5), i & 1 is true, so res += (i << 1) adds 2 × i. What is 2(1) + 2(3) + 2(5)?",
  "options": [
   "9",
   "18",
   "16",
   "20"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L45C2-M",
  "sub_no": 1
 },
 {
  "id": "L45C2-S2",
  "lv": 39,
  "q": "When i is even (i = 2, 4, 6), the else branch executes res -= (i >> 1), which subtracts i / 2. What is (2/2) + (4/2) + (6/2)?",
  "options": [
   "12",
   "3",
   "6",
   "8"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L45C2-M",
  "sub_no": 2
 },
 {
  "id": "L45C2-S3",
  "lv": 39,
  "q": "Combining the positive contributions (+18) and negative contributions (−6) gives res =?",
  "options": [
   "24",
   "14",
   "8",
   "12"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L45C2-M",
  "sub_no": 3
 },
 {
  "id": "L45C2-S4",
  "lv": 39,
  "q": "In C, what does (i << 1) do to a positive integer i?",
  "options": [
   "Multiplies i by 2",
   "Divides i by 2",
   "Adds 1 to i",
   "Checks if i is odd"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L45C2-M",
  "sub_no": 4
 },
 {
  "id": "L45C3-M",
  "lv": 39,
  "q": "How many prime numbers p exist such that p² + 2 is ALSO a prime number?",
  "options": [
   "1",
   "2",
   "3",
   "Infinitely many"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L45C3-S1",
  "lv": 39,
  "q": "Test p = 2: 2² + 2 = 6 (composite). Test p = 3: 3² + 2 = 11 (prime!). What happens for EVERY prime p > 3 when divided by 3?",
  "options": [
   "p divides cleanly by 3",
   "p ≡ ±1 (mod 3)",
   "p leaves remainder 2 always",
   "p ≡ 0 (mod 3)"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L45C3-M",
  "sub_no": 1
 },
 {
  "id": "L45C3-S2",
  "lv": 39,
  "q": "If p ≡ ±1 (mod 3), what is p² mod 3?",
  "options": [
   "0",
   "2",
   "1",
   "3"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L45C3-M",
  "sub_no": 2
 },
 {
  "id": "L45C3-S3",
  "lv": 39,
  "q": "Therefore, for any prime p > 3, p² + 2 ≡ 1 + 2 = 3 ≡ 0 (mod 3). Since p² + 2 > 3 and is divisible by 3, it is always?",
  "options": [
   "Prime",
   "Even",
   "A perfect square",
   "Composite"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L45C3-M",
  "sub_no": 3
 },
 {
  "id": "L45C3-S4",
  "lv": 39,
  "q": "Thus, the ONLY prime p for which p² + 2 is prime is p =?",
  "options": [
   "3",
   "2",
   "5",
   "7"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L45C3-M",
  "sub_no": 4
 },
 {
  "id": "L45C4-M",
  "lv": 39,
  "q": "100 people stand in a circle numbered 1 to 100. Person 1 holds a sword, eliminates Person 2, and passes the sword to Person 3 (who eliminates Person 4, and so on around the circle until only one person survives). Which numbered person is the last survivor?",
  "options": [
   "73",
   "71",
   "83",
   "63"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L45C4-S1",
  "lv": 39,
  "q": "In the Josephus problem, whenever the number of people N is an exact power of 2 (N = 2^m), who always survives?",
  "options": [
   "Person N",
   "Person 1",
   "Person 2",
   "Person N - 1"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L45C4-M",
  "sub_no": 1
 },
 {
  "id": "L45C4-S2",
  "lv": 39,
  "q": "Write N = 100 as 2^m + L, where 2^m is the largest power of 2 less than or equal to 100 (64 + L). What is L?",
  "options": [
   "32",
   "26",
   "36",
   "16"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L45C4-M",
  "sub_no": 2
 },
 {
  "id": "L45C4-S3",
  "lv": 39,
  "q": "After L = 36 people are eliminated, 64 people remain (a power of 2!), and the sword is held by the (2L + 1)-th person. Calculate 2(36) + 1:",
  "options": [
   "71",
   "75",
   "63",
   "73"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L45C4-M",
  "sub_no": 3
 },
 {
  "id": "L45C4-S4",
  "lv": 39,
  "q": "Why are all even-numbered people eliminated during the very first pass around the circle?",
  "options": [
   "Person 1 starts and eliminates every 2nd index",
   "Person 2 skips odd indices during second round",
   "Elimination steps alternate by +2 and +3 each lap",
   "Even indices always sit beside eliminated neighbors"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L45C4-M",
  "sub_no": 4
 },
 {
  "id": "L46C1-M",
  "lv": 40,
  "q": "You have 50 white marbles, 50 black marbles, and two empty jars. You must distribute all 100 marbles between the two jars (at least 1 marble in each jar). A blindfolded player picks one jar at random and draws one marble at random. What is the maximum possible probability (to the nearest hundredth) that the player draws a white marble?",
  "options": [
   "0.75",
   "0.50",
   "0.67",
   "0.80"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L46C1-S1",
  "lv": 40,
  "q": "To maximize the overall chance of picking a white marble, you should make one jar have a 100% chance of giving white. How many marbles should you put in Jar 1?",
  "options": [
   "1 white and 1 black",
   "1 white marble only",
   "50 white marbles",
   "25 white and 25 black"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L46C1-M",
  "sub_no": 1
 },
 {
  "id": "L46C1-S2",
  "lv": 40,
  "q": "If Jar 1 contains 1 white marble, Jar 2 holds the remaining 49 white and 50 black marbles (99 total). What is the probability of drawing a white marble from Jar 2?",
  "options": [
   "1/2",
   "49/50",
   "49/99",
   "50/99"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L46C1-M",
  "sub_no": 2
 },
 {
  "id": "L46C1-S3",
  "lv": 40,
  "q": "Since each jar is chosen with probability 1/2, the total probability of drawing white is (1/2)(1) + (1/2)(49/99) = 148/198. What is 148 ÷ 198 rounded to two decimal places?",
  "options": [
   "0.73",
   "0.74",
   "0.76",
   "0.75"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L46C1-M",
  "sub_no": 3
 },
 {
  "id": "L46C1-S4",
  "lv": 40,
  "q": "If you put 50 white marbles in Jar 1 and 50 black marbles in Jar 2, what would the probability of picking white be?",
  "options": [
   "0.50",
   "1.00",
   "0.75",
   "0.25"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L46C1-M",
  "sub_no": 4
 },
 {
  "id": "L46C2-M",
  "lv": 40,
  "q": "Choose the correct words: \"The auditor’s ___ inspection revealed a ___ discrepancy ___ the ledgers that had escaped notice for ___ year.\"",
  "options": [
   "thorough, flagrant, between, a",
   "through, flagrant, among, a",
   "thorough, fragrant, among, an",
   "through, fragrant, between, an"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L46C2-S1",
  "lv": 40,
  "q": "Which adjective means \"conspicuously or obviously offensive\" (not to be confused with \"fragrant\", meaning pleasant-smelling)?",
  "options": [
   "Fragrant",
   "Flagrant",
   "Flippant",
   "Frugal"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L46C2-M",
  "sub_no": 1
 },
 {
  "id": "L46C2-S2",
  "lv": 40,
  "q": "Which adjective means \"complete with regard to every detail; not superficial or partial\"?",
  "options": [
   "Through",
   "Threw",
   "Thorough",
   "Though"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L46C2-M",
  "sub_no": 2
 },
 {
  "id": "L46C2-S3",
  "lv": 40,
  "q": "When referring to a difference or discrepancy comparing two distinct items (\"the ledgers\"), which preposition is standard?",
  "options": [
   "among",
   "into",
   "at",
   "between"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L46C2-M",
  "sub_no": 3
 },
 {
  "id": "L46C2-S4",
  "lv": 40,
  "q": "Why do we write \"a year\" instead of \"an year\"?",
  "options": [
   "It starts with consonant /j/ glide",
   "It begins with an aspirated vowel",
   "It qualifies as a countable unit",
   "It ends in an unvoiced consonant"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L46C2-M",
  "sub_no": 4
 },
 {
  "id": "L46C3-M",
  "lv": 40,
  "q": "Find the least positive number which when divided by 6, 7, 8, 9, and 12 leaves the remainder 3 in each case, but when divided by 11 leaves NO remainder.",
  "options": [
   "3531",
   "1011",
   "3027",
   "6051"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L46C3-S1",
  "lv": 40,
  "q": "What is the LCM of 6, 7, 8, 9, and 12?",
  "options": [
   "252",
   "504",
   "756",
   "604"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L46C3-M",
  "sub_no": 1
 },
 {
  "id": "L46C3-S2",
  "lv": 40,
  "q": "Any number leaving remainder 3 when divided by 6, 7, 8, 9, and 12 has the form 504k + 3. Testing k = 1 gives 507 (507 ÷ 11 = 46 rem 1). What is 504k + 3 when k = 2?",
  "options": [
   "1001",
   "1021",
   "1011",
   "1014"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L46C3-M",
  "sub_no": 2
 },
 {
  "id": "L46C3-S3",
  "lv": 40,
  "q": "Testing k = 1 through 6 leaves non-zero remainders mod 11, while k = 7 gives 504(7) + 3 = 3531, whose alternating digit sum (3 + 3) − (5 + 1) = 0. What is 3531 ÷ 11?",
  "options": [
   "311",
   "331",
   "301",
   "321"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L46C3-M",
  "sub_no": 3
 },
 {
  "id": "L46C3-S4",
  "lv": 40,
  "q": "What is 504 mod 11?",
  "options": [
   "9",
   "2",
   "4",
   "7"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L46C3-M",
  "sub_no": 4
 },
 {
  "id": "L46C4-M",
  "lv": 40,
  "q": "Eight executives P, Q, R, S, T, U, V, and W sit around a circular table facing the center. P sits opposite T. Q is second to the right of P. R is second to the right of T. S sits directly between P and R. U sits opposite S. V is immediately to the right of T. Who sits directly opposite V?",
  "options": [
   "W",
   "Q",
   "U",
   "R"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L46C4-S1",
  "lv": 40,
  "q": "Label seats 1 to 8 clockwise around the circle (facing center: right = counter-clockwise, left = clockwise). Place P at Seat 1 and T opposite at Seat 5. Where are Q (2nd right of P) and V (immediate right of T)?",
  "options": [
   "Q at 3, V at 6",
   "Q at 7, V at 4",
   "Q at 7, V at 6",
   "Q at 3, V at 4"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L46C4-M",
  "sub_no": 1
 },
 {
  "id": "L46C4-S2",
  "lv": 40,
  "q": "R is 2nd to the right (counter-clockwise) of T (Seat 5) at Seat 3, so S sits directly between P (Seat 1) and R (Seat 3) at Seat 2. Directly opposite S (Seat 2) is U at?",
  "options": [
   "Seat 3",
   "Seat 5",
   "Seat 6",
   "Seat 8"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L46C4-M",
  "sub_no": 2
 },
 {
  "id": "L46C4-S3",
  "lv": 40,
  "q": "With P=1, S=2, R=3, V=4, T=5, U=6, and Q=7, W takes the only remaining Seat 8. Which seat is directly opposite V (Seat 4)?",
  "options": [
   "Seat 2",
   "Seat 6",
   "Seat 7",
   "Seat 8"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L46C4-M",
  "sub_no": 3
 },
 {
  "id": "L46C4-S4",
  "lv": 40,
  "q": "Around an 8-person circular table, two people sitting directly opposite each other are separated by how many seats along either side?",
  "options": [
   "3 seats",
   "4 seats",
   "2 seats",
   "5 seats"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L46C4-M",
  "sub_no": 4
 },
 {
  "id": "L47C1-M",
  "lv": 41,
  "q": "What is the output?\r\nint a = 1, b = 1, c = 0;\r\nwhile (a <= 5) {\r\n    c += (a % 2) ? a++ : ++b;\r\n    if (b == 3) a += 2;\r\n}\r\nprintf(\"%d %d %d\", a, b, c);",
  "options": [
   "Infinite loop",
   "7 3 8",
   "6 3 7",
   "7 4 9"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L47C1-S1",
  "lv": 41,
  "q": "Iteration 1: a = 1 (odd), so a++ returns 1 (c = 1) and a becomes 2. b is 1. Iteration 2: a = 2 (even), so ++b runs: b becomes 2, and 2 is added to c (c = 3). What are (a, b, c) after Iteration 2?",
  "options": [
   "a = 3, b = 2, c = 3",
   "a = 2, b = 2, c = 3",
   "a = 2, b = 3, c = 3",
   "a = 4, b = 2, c = 4"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L47C1-M",
  "sub_no": 1
 },
 {
  "id": "L47C1-S2",
  "lv": 41,
  "q": "Iteration 3: a = 2 (even), so ++b runs again: b becomes 3, and 3 is added to c (c = 6). Now the condition if (b == 3) is TRUE! What does a += 2 change a to?",
  "options": [
   "3",
   "5",
   "4",
   "2"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L47C1-M",
  "sub_no": 2
 },
 {
  "id": "L47C1-S3",
  "lv": 41,
  "q": "In Iteration 4, a = 4 (even), so ++b increments b past 3 to 4, 5, 6... while a never changes from 4. What happens in C if a while loop’s condition variable a stops changing while the condition stays true?",
  "options": [
   "The loop stops after 10 steps",
   "a overflows immediately",
   "b resets to 0",
   "It creates an infinite loop"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L47C1-M",
  "sub_no": 3
 },
 {
  "id": "L47C1-S4",
  "lv": 41,
  "q": "To prevent an infinite loop when a = 4 is even, which variable must be incremented in the even branch?",
  "options": [
   "a",
   "b",
   "c",
   "i"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L47C1-M",
  "sub_no": 4
 },
 {
  "id": "L47C2-M",
  "lv": 41,
  "q": "A, B, and C can individually complete a project in 10, 12, and 15 days respectively. A and B start the work, and after 2 days A is replaced by C. How many MORE days will B and C together take to finish the remaining work?",
  "options": [
   "4 2/9 days",
   "6 days",
   "5 days",
   "3 1/2 days"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L47C2-S1",
  "lv": 41,
  "q": "Taking total work = LCM(10, 12, 15) = 60 units, what are the daily rates of A, B, and C respectively?",
  "options": [
   "5, 4, 3",
   "6, 5, 4",
   "4, 3, 2",
   "6, 4, 3"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L47C2-M",
  "sub_no": 1
 },
 {
  "id": "L47C2-S2",
  "lv": 41,
  "q": "In the first 2 days, A and B together complete 2 × (6 + 5) = 22 units. How many units of work remain?",
  "options": [
   "48 units",
   "36 units",
   "38 units",
   "40 units"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L47C2-M",
  "sub_no": 2
 },
 {
  "id": "L47C2-S3",
  "lv": 41,
  "q": "Dividing the remaining 38 units by the combined rate of B and C (5 + 4 = 9 units/day) gives 38 ÷ 9 =?",
  "options": [
   "3 1/3 days",
   "5 days",
   "4 days",
   "4 2/9 days"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L47C2-M",
  "sub_no": 3
 },
 {
  "id": "L47C2-S4",
  "lv": 41,
  "q": "What is the combined daily rate of B (5 units/day) and C (4 units/day)?",
  "options": [
   "9 units/day",
   "11 units/day",
   "10 units/day",
   "8 units/day"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L47C2-M",
  "sub_no": 4
 },
 {
  "id": "L47C3-M",
  "lv": 41,
  "q": "Choose the word MOST SIMILAR in meaning to \"PERNICIOUS\" and the word MOST OPPOSITE in meaning to \"EPHEMERAL\":",
  "options": [
   "Deleterious, Perennial",
   "Harmless, Transient",
   "Benign, Fleeting",
   "Toxic, Momentary"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L47C3-S1",
  "lv": 41,
  "q": "Something that is \"pernicious\" has a harmful effect, especially in a gradual or subtle way. Which word is its direct synonym?",
  "options": [
   "Salubrious",
   "Deleterious",
   "Innocuous",
   "Beneficial"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L47C3-M",
  "sub_no": 1
 },
 {
  "id": "L47C3-S2",
  "lv": 41,
  "q": "Which adjective means \"lasting or existing for a long or apparently infinite time; enduring\" (antonym of ephemeral)?",
  "options": [
   "Evanescent",
   "Transient",
   "Perennial",
   "Fleeting"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L47C3-M",
  "sub_no": 2
 },
 {
  "id": "L47C3-S3",
  "lv": 41,
  "q": "Which word means \"not harmful or offensive\" (antonym of pernicious)?",
  "options": [
   "Noxious",
   "Malignant",
   "Virulent",
   "Innocuous"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L47C3-M",
  "sub_no": 3
 },
 {
  "id": "L47C3-S4",
  "lv": 41,
  "q": "What does \"deleterious\" mean?",
  "options": [
   "Causing harm or damage",
   "Offering comfort or relief",
   "Lacking color or vitality",
   "Remaining brief or fleeting"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L47C3-M",
  "sub_no": 4
 },
 {
  "id": "L47C4-M",
  "lv": 42,
  "q": "A snail is at the bottom of a 30-foot well. Every day it climbs up 3 feet, and every night while sleeping it slides back down 2 feet. On which day does the snail finally reach the top of the well?",
  "options": [
   "Day 28",
   "Day 30",
   "Day 29",
   "Day 27"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L47C4-S1",
  "lv": 42,
  "q": "Over one complete 24-hour cycle (1 day + 1 night), what is the snail’s net upward progress?",
  "options": [
   "3 feet",
   "1 foot",
   "2 feet",
   "5 feet"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L47C4-M",
  "sub_no": 1
 },
 {
  "id": "L47C4-S2",
  "lv": 42,
  "q": "After 27 full days and nights, how high up the well is the snail?",
  "options": [
   "28 feet",
   "26 feet",
   "27 feet",
   "29 feet"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L47C4-M",
  "sub_no": 2
 },
 {
  "id": "L47C4-S3",
  "lv": 42,
  "q": "On the morning of Day 28, starting at 27 feet, the snail climbs 3 feet during the day and reaches 30 feet (the top). Does it slide back that night?",
  "options": [
   "Yes, it slides down to 28 feet",
   "Yes, it rests at 29 feet at dusk",
   "Yes, it loses 1 foot after reaching",
   "No, it already exited at 30 feet"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L47C4-M",
  "sub_no": 3
 },
 {
  "id": "L47C4-S4",
  "lv": 42,
  "q": "What is 27 + 3?",
  "options": [
   "30",
   "29",
   "31",
   "28"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L47C4-M",
  "sub_no": 4
 },
 {
  "id": "L48C1-M",
  "lv": 42,
  "q": "If x = 3 + 2√2, what is the value of (x² + 1/x²)?",
  "options": [
   "34",
   "32",
   "36",
   "24"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L48C1-S1",
  "lv": 42,
  "q": "Rationalize 1/x = 1 / (3 + 2√2) by multiplying numerator and denominator by (3 − 2√2). Since 3² − (2√2)² = 9 − 8 = 1, what is 1/x?",
  "options": [
   "3 + 2√2",
   "3 − 2√2",
   "2√2 − 3",
   "1/3"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L48C1-M",
  "sub_no": 1
 },
 {
  "id": "L48C1-S2",
  "lv": 42,
  "q": "Add x and 1/x: (3 + 2√2) + (3 − 2√2) =?",
  "options": [
   "4√2",
   "3",
   "6",
   "9"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L48C1-M",
  "sub_no": 2
 },
 {
  "id": "L48C1-S3",
  "lv": 42,
  "q": "Using the identity x² + 1/x² = (x + 1/x)² − 2, substitute (x + 1/x) = 6: 6² − 2 =?",
  "options": [
   "38",
   "36",
   "24",
   "34"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L48C1-M",
  "sub_no": 3
 },
 {
  "id": "L48C1-S4",
  "lv": 42,
  "q": "What is (2√2)²?",
  "options": [
   "8",
   "4",
   "16",
   "6"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L48C1-M",
  "sub_no": 4
 },
 {
  "id": "L48C2-M",
  "lv": 42,
  "q": "A man lends ₹10,000 at 12% per annum simple interest for 3 years. With the entire maturity amount received, he buys a vintage watch and sells it at a 15% profit. What is the selling price of the watch?",
  "options": [
   "₹15,640",
   "₹13,600",
   "₹15,200",
   "₹14,950"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L48C2-S1",
  "lv": 42,
  "q": "Calculate the simple interest on ₹10,000 at 12% per annum for 3 years: (10,000 × 12 × 3) / 100 =?",
  "options": [
   "₹3,200",
   "₹3,600",
   "₹3,900",
   "₹3,400"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L48C2-M",
  "sub_no": 1
 },
 {
  "id": "L48C2-S2",
  "lv": 42,
  "q": "Adding ₹3,600 interest to the ₹10,000 principal gives the Cost Price (CP) of the watch. What is CP?",
  "options": [
   "₹12,400",
   "₹14,000",
   "₹13,600",
   "₹11,200"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L48C2-M",
  "sub_no": 2
 },
 {
  "id": "L48C2-S3",
  "lv": 42,
  "q": "To find the Selling Price at a 15% profit on ₹13,600, compute 15% of 13,600 (= ₹2,040) and add it to ₹13,600:",
  "options": [
   "₹15,040",
   "₹16,040",
   "₹14,960",
   "₹15,640"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L48C2-M",
  "sub_no": 3
 },
 {
  "id": "L48C2-S4",
  "lv": 42,
  "q": "What is 15% of 10,000?",
  "options": [
   "1,500",
   "1,250",
   "1,650",
   "1,400"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L48C2-M",
  "sub_no": 4
 },
 {
  "id": "L48C3-M",
  "lv": 43,
  "q": "Statements: Some planets are stars. All stars are galaxies. No galaxy is a comet. Conclusions: I. Some planets are galaxies. II. No star is a comet. III. Some comets are planets. Which conclusion(s) definitely follow?",
  "options": [
   "Only I and II follow",
   "Only I follows",
   "All I, II, and III follow",
   "Only II and III follow"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L48C3-S1",
  "lv": 43,
  "q": "Since \"Some planets are stars\" and \"All stars are galaxies\", those planets that are stars must also be?",
  "options": [
   "Comets",
   "Galaxies",
   "Non-stars",
   "Asteroids"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L48C3-M",
  "sub_no": 1
 },
 {
  "id": "L48C3-S2",
  "lv": 43,
  "q": "Since \"All stars are galaxies\" and \"No galaxy is a comet\", can any star be a comet?",
  "options": [
   "Yes, some stars are comets",
   "Yes, if planets are comets",
   "No, zero stars can be comets",
   "Cannot be determined"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L48C3-M",
  "sub_no": 2
 },
 {
  "id": "L48C3-S3",
  "lv": 43,
  "q": "Does the premise \"No galaxy is a comet\" prevent comets from overlapping with the non-galaxy part of planets, or does it guarantee that comets overlap with planets?",
  "options": [
   "It forces planets to overlap comets",
   "It forbids planets from being comets",
   "It forces all comets to be galaxies",
   "It leaves overlap undetermined"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L48C3-M",
  "sub_no": 3
 },
 {
  "id": "L48C3-S4",
  "lv": 43,
  "q": "If \"All S are G\" and \"No G is C\", then S and C have how many elements in common?",
  "options": [
   "Zero",
   "At least one",
   "All of S",
   "Half of C"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L48C3-M",
  "sub_no": 4
 },
 {
  "id": "L48C4-M",
  "lv": 43,
  "q": "What is the output?\r\nint a = 2, b = 3, c = 4;\r\nfor (int i = 0; i < 3; i++) {\r\n    c += (a++ > b) ? --b : b++;\r\n}\r\nprintf(\"%d %d %d\", a, b, c);",
  "options": [
   "5 6 16",
   "5 6 13",
   "4 5 14",
   "5 4 15"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L48C4-S1",
  "lv": 43,
  "q": "Iteration 0 (a = 2, b = 3, c = 4): a++ > b checks 2 > 3 (false, a becomes 3). So the false branch b++ executes: returns 3 (c becomes 4 + 3 = 7) and b becomes 4. What are (a, b, c) after Iteration 0?",
  "options": [
   "3, 3, 7",
   "3, 4, 7",
   "2, 4, 7",
   "3, 4, 8"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L48C4-M",
  "sub_no": 1
 },
 {
  "id": "L48C4-S2",
  "lv": 43,
  "q": "Iteration 1 (a = 3, b = 4, c = 7): a++ > b checks 3 > 4 (false, a becomes 4). False branch b++ executes: returns 4 (c becomes 7 + 4 = 11) and b becomes 5. Now in Iteration 2 (a = 4, b = 5, c = 11), what does a++ > b check?",
  "options": [
   "5 > 5 (false)",
   "4 > 4 (false)",
   "4 > 5 (false)",
   "5 > 4 (true)"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L48C4-M",
  "sub_no": 2
 },
 {
  "id": "L48C4-S3",
  "lv": 43,
  "q": "In Iteration 2, 4 > 5 is false (a becomes 5), so b++ returns 5 (adding 5 to c) and increments b to 6. What is c = 4 + 3 + 4 + 5?",
  "options": [
   "15",
   "13",
   "14",
   "16"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L48C4-M",
  "sub_no": 3
 },
 {
  "id": "L48C4-S4",
  "lv": 43,
  "q": "Why was (a++ > b) false in Iteration 2 even though a became 5?",
  "options": [
   "Post-increment a++ compares old value 4",
   "Post-increment a++ compares new value 5",
   "Pre-decrement --b modifies a alongside b",
   "Ternary condition evaluates right to left"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L48C4-M",
  "sub_no": 4
 },
 {
  "id": "L49C1-M",
  "lv": 43,
  "q": "You have two non-uniform fuses that each take 60 minutes to burn completely, and a lighter. You want to measure 15 minutes. You light Fuse 1 at BOTH ends and Fuse 2 at ONE end simultaneously. As soon as Fuse 1 finishes burning, you light the OTHER end of Fuse 2. How long does Fuse 2 take to finish burning AFTER Fuse 1 burns out?",
  "options": [
   "15 minutes",
   "20 minutes",
   "25 minutes",
   "30 minutes"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L49C1-S1",
  "lv": 43,
  "q": "How long does Fuse 1 (lit at both ends) take to burn out completely?",
  "options": [
   "20 minutes",
   "30 minutes",
   "40 minutes",
   "45 minutes"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L49C1-M",
  "sub_no": 1
 },
 {
  "id": "L49C1-S2",
  "lv": 43,
  "q": "At the exact moment Fuse 1 finishes (t = 30 min), Fuse 2 has been burning from one end for 30 minutes. How much burning time remains in Fuse 2?",
  "options": [
   "15 minutes",
   "20 minutes",
   "30 minutes",
   "45 minutes"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L49C1-M",
  "sub_no": 2
 },
 {
  "id": "L49C1-S3",
  "lv": 43,
  "q": "When you immediately light the second end of Fuse 2, two flames burn the remaining 30-minute segment from opposite ends, cutting the remaining time in half to?",
  "options": [
   "10 minutes",
   "20 minutes",
   "25 minutes",
   "15 minutes"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L49C1-M",
  "sub_no": 3
 },
 {
  "id": "L49C1-S4",
  "lv": 43,
  "q": "What is 30 ÷ 2?",
  "options": [
   "15",
   "12",
   "18",
   "20"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L49C1-M",
  "sub_no": 4
 },
 {
  "id": "L49C2-M",
  "lv": 43,
  "q": "Choose the correct words: \"The diplomat’s ___ remark was meant to ___ tension, though it bordered ___ ___ outright insult.\"",
  "options": [
   "conciliatory, defuse, on, an",
   "consolatory, defuse, at, an",
   "conciliatory, diffuse, at, a",
   "consolatory, diffuse, on, a"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L49C2-S1",
  "lv": 43,
  "q": "Which verb means \"to make a tense or dangerous situation calmer\" (as opposed to \"diffuse\", meaning to spread over a wide area)?",
  "options": [
   "Diffuse",
   "Defuse",
   "Infuse",
   "Suffuse"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L49C2-M",
  "sub_no": 1
 },
 {
  "id": "L49C2-S2",
  "lv": 43,
  "q": "Which preposition completes the phrasal verb \"to border ___\" (meaning to come close to being something extreme)?",
  "options": [
   "at",
   "with",
   "on",
   "into"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L49C2-M",
  "sub_no": 2
 },
 {
  "id": "L49C2-S3",
  "lv": 43,
  "q": "Which article precedes the phrase \"outright insult\"?",
  "options": [
   "a",
   "the",
   "no article",
   "an"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L49C2-M",
  "sub_no": 3
 },
 {
  "id": "L49C2-S4",
  "lv": 43,
  "q": "A \"conciliatory\" gesture is intended to?",
  "options": [
   "Pacify or appease angry feelings",
   "Provoke or escalate bitter rivalry",
   "Question or audit stated motives",
   "Adjourn or suspend open proceedings"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L49C2-M",
  "sub_no": 4
 },
 {
  "id": "L49C3-M",
  "lv": 44,
  "q": "What is the remainder when (19^37 + 23^37) is divided by 21?",
  "options": [
   "0",
   "1",
   "20",
   "2"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L49C3-S1",
  "lv": 44,
  "q": "Notice that 19 = 21 − 2 and 23 = 21 + 2. In modular arithmetic mod 21, what are 19 and 23 congruent to?",
  "options": [
   "2 and −2",
   "−2 and +2",
   "1 and −1",
   "19 and 2"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L49C3-M",
  "sub_no": 1
 },
 {
  "id": "L49C3-S2",
  "lv": 44,
  "q": "Because the exponent 37 is an ODD integer, (−2)^37 + (+2)^37 equals?",
  "options": [
   "2^38",
   "2^37",
   "0",
   "−2^38"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L49C3-M",
  "sub_no": 2
 },
 {
  "id": "L49C3-S3",
  "lv": 44,
  "q": "Alternatively, using the algebraic rule that (aⁿ + bⁿ) is always divisible by (a + b) when n is odd, 19^37 + 23^37 is divisible by 19 + 23 =?",
  "options": [
   "21",
   "32",
   "44",
   "42"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L49C3-M",
  "sub_no": 3
 },
 {
  "id": "L49C3-S4",
  "lv": 44,
  "q": "Since 42 = 2 × 21, any multiple of 42 leaves what remainder when divided by 21?",
  "options": [
   "0",
   "2",
   "21",
   "1"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L49C3-M",
  "sub_no": 4
 },
 {
  "id": "L49C4-M",
  "lv": 44,
  "q": "A contractor undertakes to build a road in 40 days and employs 25 men. After 24 days, he finds that only 1/3 of the road is finished. How many EXTRA men must he employ so that the work is finished on time?",
  "options": [
   "50",
   "75",
   "25",
   "40"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L49C4-S1",
  "lv": 44,
  "q": "In the first 24 days, 25 men completed 1/3 of the work. How many man-days were spent to finish 1/3 of the work (25 × 24)?",
  "options": [
   "500 man-days",
   "600 man-days",
   "750 man-days",
   "400 man-days"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L49C4-M",
  "sub_no": 1
 },
 {
  "id": "L49C4-S2",
  "lv": 44,
  "q": "Since 1/3 of the work took 600 man-days, the remaining 2/3 of the work requires twice as much effort, which is?",
  "options": [
   "600 man-days",
   "900 man-days",
   "1,200 man-days",
   "1,800 man-days"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L49C4-M",
  "sub_no": 2
 },
 {
  "id": "L49C4-S3",
  "lv": 44,
  "q": "To finish on time, the remaining 1,200 man-days must be completed in the remaining 16 days (40 − 24). How many total men are needed (1,200 ÷ 16)?",
  "options": [
   "50 men",
   "60 men",
   "80 men",
   "75 men"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L49C4-M",
  "sub_no": 3
 },
 {
  "id": "L49C4-S4",
  "lv": 44,
  "q": "Since 25 men are already working, how many EXTRA men must be hired (75 − 25)?",
  "options": [
   "50",
   "45",
   "55",
   "60"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L49C4-M",
  "sub_no": 4
 },
 {
  "id": "L50C1-M",
  "lv": 44,
  "q": "What is the output?\r\nint a = 1, b = 2, c = 3;\r\nwhile (a++ < 3) {\r\n    if (b++ == 3) continue;\r\n    c += a + b;\r\n}\r\nprintf(\"%d %d %d\", a, b, c);",
  "options": [
   "4 4 8",
   "3 4 8",
   "4 3 14",
   "4 4 14"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L50C1-S1",
  "lv": 44,
  "q": "Iteration 1: a++ < 3 checks 1 < 3 (true) and increments a to 2. Inside the body, b++ == 3 checks 2 == 3 (false) and increments b to 3. Then c += a + b adds 2 + 3 = 5 to c (c becomes 8). What are (a, b, c) after Iteration 1?",
  "options": [
   "2, 2, 8",
   "2, 3, 8",
   "1, 3, 8",
   "2, 3, 6"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L50C1-M",
  "sub_no": 1
 },
 {
  "id": "L50C1-S2",
  "lv": 44,
  "q": "Iteration 2: a++ < 3 checks 2 < 3 (true) and increments a to 3. Inside the body, b++ == 3 checks 3 == 3 (true!) and increments b to 4. What happens next?",
  "options": [
   "c += 3 + 4 runs",
   "The loop terminates",
   "continue skips c += a + b",
   "b resets to 0"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L50C1-M",
  "sub_no": 2
 },
 {
  "id": "L50C1-S3",
  "lv": 44,
  "q": "Next, a++ < 3 checks 3 < 3 (false), terminating the loop while STILL incrementing a from 3 to?",
  "options": [
   "3",
   "2",
   "5",
   "4"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L50C1-M",
  "sub_no": 3
 },
 {
  "id": "L50C1-S4",
  "lv": 44,
  "q": "Even when a while condition like (a++ < 3) evaluates to false, does the post-increment side effect still occur?",
  "options": [
   "Yes, side effects still run before exit",
   "No, false guard suppresses post-increment",
   "Only when body has no continue statement",
   "Only inside do-while loop conditions"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L50C1-M",
  "sub_no": 4
 },
 {
  "id": "L50C2-M",
  "lv": 45,
  "q": "On an island live Truth-tellers (always tell truth), Liars (always lie), and Alternators (alternate between true and false statements). Three residents X, Y, and Z make two statements each:\nX: (1) I am a Liar. (2) Y is a Truth-teller.\nY: (1) X is not a Truth-teller. (2) Z is a Liar.\nZ: (1) I am an Alternator. (2) X is a Truth-teller.\nWho is the Truth-teller?",
  "options": [
   "Y",
   "X",
   "Z",
   "None of them"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L50C2-S1",
  "lv": 45,
  "q": "Look at X’s first statement: \"I am a Liar.\" Can a Truth-teller say this? No. Can a Liar say this? No (it would be true!). Therefore, X MUST be an?",
  "options": [
   "Truth-teller",
   "Alternator",
   "Liar",
   "Either Truth-teller or Liar"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L50C2-M",
  "sub_no": 1
 },
 {
  "id": "L50C2-S2",
  "lv": 45,
  "q": "Since X is an Alternator and X’s first statement (\"I am a Liar\") is FALSE, X’s second statement (\"Y is a Truth-teller\") MUST be?",
  "options": [
   "False",
   "Unverifiable",
   "True",
   "Contradictory"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L50C2-M",
  "sub_no": 2
 },
 {
  "id": "L50C2-S3",
  "lv": 45,
  "q": "Since X must be the Alternator (1st statement false, 2nd true), Y is verified as Truth-teller (both statements true) and Z as Liar (both statements false). Which statement can NEVER be consistently made by either a pure Truth-teller or a pure Liar?",
  "options": [
   "\"I am tall\"",
   "\"Y is a Liar\"",
   "\"Today is Monday\"",
   "\"I am a Liar\""
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L50C2-M",
  "sub_no": 3
 },
 {
  "id": "L50C2-S4",
  "lv": 45,
  "q": "In an Alternator’s sequence of statements, if Statement 1 is False, Statement 2 must be?",
  "options": [
   "True",
   "False",
   "Unanswered",
   "Repeated"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L50C2-M",
  "sub_no": 4
 },
 {
  "id": "L50C3-M",
  "lv": 45,
  "q": "Choose the word MOST SIMILAR in meaning to \"EQUANIMITY\" and the word MOST OPPOSITE in meaning to \"LETHARGIC\":",
  "options": [
   "Composure, Vivacious",
   "Panic, Sluggish",
   "Serenity, Torpid",
   "Agitation, Energetic"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L50C3-S1",
  "lv": 45,
  "q": "Someone who maintains \"equanimity\" during a crisis displays?",
  "options": [
   "Acute panic during sudden danger",
   "Calm composure amid severe stress",
   "Stubborn pride during negotiation",
   "Total apathy toward looming duty"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L50C3-M",
  "sub_no": 1
 },
 {
  "id": "L50C3-S2",
  "lv": 45,
  "q": "Which word is a direct synonym of \"equanimity\"?",
  "options": [
   "Turmoil",
   "Frenzy",
   "Composure",
   "Apathy"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L50C3-M",
  "sub_no": 2
 },
 {
  "id": "L50C3-S3",
  "lv": 45,
  "q": "A \"lethargic\" person feels sluggish and lacking energy. Which word is its antonym, meaning \"attractively lively and animated\"?",
  "options": [
   "Torpid",
   "Listless",
   "Languid",
   "Vivacious"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L50C3-M",
  "sub_no": 3
 },
 {
  "id": "L50C3-S4",
  "lv": 45,
  "q": "Which word is a synonym of \"lethargic\"?",
  "options": [
   "Sluggish",
   "Dynamic",
   "Effervescent",
   "Sprightly"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L50C3-M",
  "sub_no": 4
 },
 {
  "id": "L50C4-M",
  "lv": 45,
  "q": "A man lives on the 20th floor of an apartment building. Every morning he takes the elevator all the way down to the lobby. When he returns in the evening, he takes the elevator to the 12th floor and walks up the stairs for the remaining 8 floors—EXCEPT on rainy days, when he takes the elevator all the way to the 20th floor. Why?",
  "options": [
   "He cannot reach buttons above the 12th without his umbrella",
   "Building policy locks upper floors unless keys detect rain",
   "Evening maintenance limits elevators past the 12th floor",
   "He prefers climbing 8 flights whenever weather stays dry"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L50C4-S1",
  "lv": 45,
  "q": "Why can the man easily press the Lobby (Ground floor) button every morning without needing any tool?",
  "options": [
   "The Lobby button sits near the bottom of the panel",
   "Another resident always rides down with him mornings",
   "Downward express trips stop automatically at lobby level",
   "Evening security disables lower panel buttons past 6 PM"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L50C4-M",
  "sub_no": 1
 },
 {
  "id": "L50C4-S2",
  "lv": 45,
  "q": "What object does he carry ONLY on rainy days that extends his reach inside the elevator?",
  "options": [
   "A tall hat",
   "A briefcase",
   "An umbrella",
   "A ladder"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L50C4-M",
  "sub_no": 2
 },
 {
  "id": "L50C4-S3",
  "lv": 45,
  "q": "What is the highest floor button on the elevator panel that he can reach with his bare hand?",
  "options": [
   "The 20th floor",
   "The 8th floor",
   "The 1st floor",
   "The 12th floor"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L50C4-M",
  "sub_no": 3
 },
 {
  "id": "L50C4-S4",
  "lv": 45,
  "q": "How many extra floors above his bare-hand reach (12th floor) must the man press with his umbrella to reach the 20th floor?",
  "options": [
   "8 floors",
   "7 floors",
   "9 floors",
   "6 floors"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L50C4-M",
  "sub_no": 4
 },
 {
  "id": "L51C1-M",
  "lv": 45,
  "q": "Three opaque boxes are labelled \"Apples\", \"Oranges\", and \"Apples & Oranges\". Every single label is INCORRECT. You may reach into ONLY ONE box without looking and pull out ONE single fruit. Which box must you pick from to guarantee correctly relabelling all three boxes?",
  "options": [
   "The box labelled \"Apples & Oranges\"",
   "The box labelled \"Apples\"",
   "The box labelled \"Oranges\"",
   "Any box gives the same certainty"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L51C1-S1",
  "lv": 45,
  "q": "Because every label is wrong, what can the box labelled \"Apples & Oranges\" actually contain?",
  "options": [
   "Both apples and oranges mixed together",
   "Either exclusively apples or exclusively oranges",
   "An empty container lacking labeled fruit",
   "Two apples and one single orange inside"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L51C1-M",
  "sub_no": 1
 },
 {
  "id": "L51C1-S2",
  "lv": 45,
  "q": "Suppose you draw an Apple from the box labelled \"Apples & Oranges\". Since it cannot be mixed, that box is definitely \"Apples\". Now look at the box labelled \"Oranges\": since its label is wrong and \"Apples\" is already taken, what MUST it contain?",
  "options": [
   "Oranges",
   "Apples",
   "Apples & Oranges",
   "Nothing"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L51C1-M",
  "sub_no": 2
 },
 {
  "id": "L51C1-S3",
  "lv": 45,
  "q": "Why does picking from the box labelled \"Apples\" NOT guarantee a unique solution?",
  "options": [
   "Every mislabelled box must always hold mixed fruit",
   "An Apple draw proves it holds Apples & Oranges only",
   "Neither box can contain single-fruit contents safely",
   "Drawing an Orange leaves Oranges or Mixed ambiguous"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L51C1-M",
  "sub_no": 3
 },
 {
  "id": "L51C1-S4",
  "lv": 45,
  "q": "How many fruits in total do you need to draw to solve the entire puzzle?",
  "options": [
   "1",
   "2",
   "3",
   "4"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L51C1-M",
  "sub_no": 4
 },
 {
  "id": "L51C2-M",
  "lv": 46,
  "q": "Choose the correct option: \"___ Nile flows through ___ arid region, yet ___ ancient Egyptians found it ___ to their survival.\"",
  "options": [
   "The, an, the, integral",
   "No article, an, no article, integrate",
   "The, a, no article, integral",
   "No article, a, the, integrate"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L51C2-S1",
  "lv": 46,
  "q": "Which article is always required before the names of rivers like \"Nile\" and \"Ganges\"?",
  "options": [
   "a",
   "the",
   "an",
   "no article"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L51C2-M",
  "sub_no": 1
 },
 {
  "id": "L51C2-S2",
  "lv": 46,
  "q": "When referring to a specific historical people as a whole (\"___ ancient Egyptians\"), which article is standard?",
  "options": [
   "a",
   "an",
   "the",
   "no article"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L51C2-M",
  "sub_no": 2
 },
 {
  "id": "L51C2-S3",
  "lv": 46,
  "q": "Which adjective means \"necessary to make a whole complete; essential or fundamental\" and is followed by \"to\"?",
  "options": [
   "Integrate",
   "Integer",
   "Integrity",
   "Integral"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L51C2-M",
  "sub_no": 3
 },
 {
  "id": "L51C2-S4",
  "lv": 46,
  "q": "Why is \"an\" used before \"arid region\"?",
  "options": [
   "Its initial sound is an open vowel",
   "Its paired noun stays singular here",
   "Its stressed syllable hits the end",
   "Its following modifier begins with R"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L51C2-M",
  "sub_no": 4
 },
 {
  "id": "L51C3-M",
  "lv": 46,
  "q": "Evaluate: (0.87 × 0.87 × 0.87 − 0.13 × 0.13 × 0.13) ÷ (0.87 × 0.87 + 0.87 × 0.13 + 0.13 × 0.13)",
  "options": [
   "0.74",
   "1.00",
   "0.87",
   "0.64"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L51C3-S1",
  "lv": 46,
  "q": "Using the algebraic identity a³ − b³ = (a − b)(a² + ab + b²), what does (a³ − b³) ÷ (a² + ab + b²) simplify to?",
  "options": [
   "a + b",
   "a − b",
   "ab",
   "a² − b²"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L51C3-M",
  "sub_no": 1
 },
 {
  "id": "L51C3-S2",
  "lv": 46,
  "q": "Substitute a = 0.87 and b = 0.13 into (a − b):",
  "options": [
   "1.00",
   "0.64",
   "0.74",
   "0.84"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L51C3-M",
  "sub_no": 2
 },
 {
  "id": "L51C3-S3",
  "lv": 46,
  "q": "Which identity factors the difference of two cubes a³ − b³?",
  "options": [
   "(a − b)³",
   "(a + b)(a² − ab + b²)",
   "(a − b)(a² − ab + b²)",
   "(a − b)(a² + ab + b²)"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L51C3-M",
  "sub_no": 3
 },
 {
  "id": "L51C3-S4",
  "lv": 46,
  "q": "What is 87 − 13?",
  "options": [
   "74",
   "100",
   "64",
   "84"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L51C3-M",
  "sub_no": 4
 },
 {
  "id": "L51C4-M",
  "lv": 46,
  "q": "A person borrows ₹16,000 at 10% per annum simple interest for 2 years and immediately lends the entire sum to another person at 14.5% per annum simple interest for 2 years. What is his net gain in the transaction?",
  "options": [
   "₹1,440",
   "₹1,540",
   "₹1,340",
   "₹1,280"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L51C4-S1",
  "lv": 46,
  "q": "What is the annual percentage margin (gain per year) between the lending rate (14.5%) and borrowing rate (10%)?",
  "options": [
   "24.5%",
   "4.5%",
   "9%",
   "14.5%"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L51C4-M",
  "sub_no": 1
 },
 {
  "id": "L51C4-S2",
  "lv": 46,
  "q": "Over 2 years, a 4.5% annual simple interest margin accumulates to what total percentage of the principal?",
  "options": [
   "4.5%",
   "14.5%",
   "9%",
   "18%"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L51C4-M",
  "sub_no": 2
 },
 {
  "id": "L51C4-S3",
  "lv": 46,
  "q": "Calculate 9% of ₹16,000: (9 × 16,000) / 100 =?",
  "options": [
   "₹720",
   "₹1,600",
   "₹1,280",
   "₹1,440"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L51C4-M",
  "sub_no": 3
 },
 {
  "id": "L51C4-S4",
  "lv": 46,
  "q": "What is 9 × 160?",
  "options": [
   "1,440",
   "1,340",
   "1,540",
   "1,240"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L51C4-M",
  "sub_no": 4
 },
 {
  "id": "L52C1-M",
  "lv": 47,
  "q": "What is the output?\r\nint a = 15, b = 0;\r\nwhile (a > 0) {\r\n    b += (a & 1) ? 2 : -1;\r\n    a >>= 1;\r\n}\r\nprintf(\"%d\", b);",
  "options": [
   "8",
   "4",
   "6",
   "10"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L52C1-S1",
  "lv": 47,
  "q": "What is the decimal number 15 written in binary?",
  "options": [
   "1110",
   "1111",
   "1011",
   "1101"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L52C1-M",
  "sub_no": 1
 },
 {
  "id": "L52C1-S2",
  "lv": 47,
  "q": "Because 15 is 1111 in binary, every right-shift (a >>= 1) sees (a & 1) == 1 until a reaches 0. How many 1-bits does 15 have?",
  "options": [
   "3",
   "5",
   "4",
   "2"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L52C1-M",
  "sub_no": 2
 },
 {
  "id": "L52C1-S3",
  "lv": 47,
  "q": "In each of the 4 iterations, (a & 1) is true, so 2 is added to b. What is 4 × 2?",
  "options": [
   "6",
   "4",
   "10",
   "8"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L52C1-M",
  "sub_no": 3
 },
 {
  "id": "L52C1-S4",
  "lv": 47,
  "q": "What does (a & 1) check for any positive integer a in C?",
  "options": [
   "Whether integer a is odd",
   "Whether integer a is even",
   "Whether integer a is signed",
   "Whether integer a is power of two"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L52C1-M",
  "sub_no": 4
 },
 {
  "id": "L52C2-M",
  "lv": 47,
  "q": "In a queue of people, Meera is 17th from the front and Arjun is 24th from the back. There are 7 people standing between Meera and Arjun. What is the MINIMUM possible number of people in the queue?",
  "options": [
   "32",
   "34",
   "31",
   "42"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L52C2-S1",
  "lv": 47,
  "q": "To get the MINIMUM total number of people, Meera and Arjun must overlap (cross past each other) rather than stand separately. What is the overlapping formula when n people stand between them?",
  "options": [
   "Front + Back + n",
   "Front + Back − n − 2",
   "Front + Back − n",
   "Front + Back − n − 1"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L52C2-M",
  "sub_no": 1
 },
 {
  "id": "L52C2-S2",
  "lv": 47,
  "q": "Why do we subtract (n + 2) in the overlapping case?",
  "options": [
   "Because the n people stand outside the pair",
   "Because 2 boundary people are excluded once",
   "Because both people and n middle are double-counted",
   "Because counting swaps front rank with back rank"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L52C2-M",
  "sub_no": 2
 },
 {
  "id": "L52C2-S3",
  "lv": 47,
  "q": "Substitute Front = 17, Back = 24, and n = 7 into (17 + 24 − 7 − 2):",
  "options": [
   "34",
   "42",
   "33",
   "32"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L52C2-M",
  "sub_no": 3
 },
 {
  "id": "L52C2-S4",
  "lv": 47,
  "q": "What would the MAXIMUM number of people be (non-overlapping case: 17 + 24 + 7)?",
  "options": [
   "48",
   "38",
   "41",
   "50"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L52C2-M",
  "sub_no": 4
 },
 {
  "id": "L52C3-M",
  "lv": 47,
  "q": "Choose the word MOST SIMILAR in meaning to \"VENERATE\" and the word MOST OPPOSITE in meaning to \"FRUGAL\":",
  "options": [
   "Revere, Extravagant",
   "Despise, Thrifty",
   "Adore, Economical",
   "Mock, Lavish"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L52C3-S1",
  "lv": 47,
  "q": "To \"venerate\" someone or something means to regard them with?",
  "options": [
   "Deep suspicion",
   "Great respect or reverence",
   "Mild annoyance",
   "Complete indifference"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L52C3-M",
  "sub_no": 1
 },
 {
  "id": "L52C3-S2",
  "lv": 47,
  "q": "Which word is a direct synonym of \"venerate\"?",
  "options": [
   "Disparage",
   "Abhor",
   "Revere",
   "Scorn"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L52C3-M",
  "sub_no": 2
 },
 {
  "id": "L52C3-S3",
  "lv": 47,
  "q": "Someone who is \"frugal\" is sparing or economical with regard to money or food. Which word is its antonym?",
  "options": [
   "Thrifty",
   "Prudent",
   "Parsimonious",
   "Extravagant"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L52C3-M",
  "sub_no": 3
 },
 {
  "id": "L52C3-S4",
  "lv": 47,
  "q": "Which word is a synonym of \"frugal\"?",
  "options": [
   "Thrifty",
   "Prodigal",
   "Spendthrift",
   "Wasteful"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L52C3-M",
  "sub_no": 4
 },
 {
  "id": "L52C4-M",
  "lv": 48,
  "q": "What is the largest 4-digit number that is exactly divisible by 15, 24, and 36?",
  "options": [
   "9720",
   "9960",
   "9360",
   "9840"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L52C4-S1",
  "lv": 48,
  "q": "What is the LCM of 15, 24, and 36?",
  "options": [
   "180",
   "360",
   "420",
   "300"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L52C4-M",
  "sub_no": 1
 },
 {
  "id": "L52C4-S2",
  "lv": 48,
  "q": "Divide the largest 4-digit number (9999) by 360: 9999 = 360 × 27 + ?",
  "options": [
   "359",
   "189",
   "279",
   "269"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L52C4-M",
  "sub_no": 2
 },
 {
  "id": "L52C4-S3",
  "lv": 48,
  "q": "Subtracting the remainder 279 from 9999 gives the largest 4-digit multiple of 360:",
  "options": [
   "9719",
   "9640",
   "9820",
   "9720"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L52C4-M",
  "sub_no": 3
 },
 {
  "id": "L52C4-S4",
  "lv": 48,
  "q": "What is 360 × 27?",
  "options": [
   "9,720",
   "9,360",
   "9,960",
   "9,540"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L52C4-M",
  "sub_no": 4
 },
 {
  "id": "L53C1-M",
  "lv": 48,
  "q": "Two trains on the same track are 120 km apart and head directly toward each other, each traveling at 30 km/h. At the exact moment they start, a super-fly on the nose of Train A flies toward Train B at 90 km/h; upon touching Train B, it instantaneously reverses and flies back to Train A, repeating this back-and-forth until the trains collide. What total distance does the fly travel?",
  "options": [
   "180 km",
   "150 km",
   "160 km",
   "240 km"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L53C1-S1",
  "lv": 48,
  "q": "What is the closing (relative) speed of the two trains approaching each other at 30 km/h each?",
  "options": [
   "30 km/h",
   "60 km/h",
   "0 km/h",
   "90 km/h"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L53C1-M",
  "sub_no": 1
 },
 {
  "id": "L53C1-S2",
  "lv": 48,
  "q": "Starting 120 km apart at a closing speed of 60 km/h, how many hours until the two trains collide?",
  "options": [
   "1 hour",
   "4 hours",
   "2 hours",
   "3 hours"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L53C1-M",
  "sub_no": 2
 },
 {
  "id": "L53C1-S3",
  "lv": 48,
  "q": "Since the fly flies continuously at a constant speed of 90 km/h for the entire 2 hours before the crash, what is its total distance (Speed × Time)?",
  "options": [
   "120 km",
   "150 km",
   "240 km",
   "180 km"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L53C1-M",
  "sub_no": 3
 },
 {
  "id": "L53C1-S4",
  "lv": 48,
  "q": "Why do you NOT need to sum the infinite series of individual zig-zag legs?",
  "options": [
   "Flight time is fixed by trains, so Distance = Speed × Time",
   "Each alternating leg halves cleanly to double total time",
   "Closing speed cancels directional reversals across legs",
   "Initial acceleration balances deceleration on reversal"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L53C1-M",
  "sub_no": 4
 },
 {
  "id": "L53C2-M",
  "lv": 48,
  "q": "By what percentage above cost price must a merchant mark his goods so that after giving two successive discounts of 20% and 10%, he still makes a net profit of 8%?",
  "options": [
   "50%",
   "38%",
   "45%",
   "40%"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L53C2-S1",
  "lv": 48,
  "q": "What single equivalent discount equals two successive discounts of 20% and 10% (0.80 × 0.90 = 0.72)?",
  "options": [
   "30%",
   "28%",
   "18%",
   "32%"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L53C2-M",
  "sub_no": 1
 },
 {
  "id": "L53C2-S2",
  "lv": 48,
  "q": "Let Cost Price (CP) = ₹100. To make an 8% profit, the Selling Price (SP) must be ₹108. Since SP is 72% of Marked Price (MP), set 0.72 × MP = 108. What is MP?",
  "options": [
   "₹138",
   "₹144",
   "₹150",
   "₹160"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L53C2-M",
  "sub_no": 2
 },
 {
  "id": "L53C2-S3",
  "lv": 48,
  "q": "With CP = ₹100 and MP = ₹150, by what percentage is MP marked above CP?",
  "options": [
   "38%",
   "40%",
   "60%",
   "50%"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L53C2-M",
  "sub_no": 3
 },
 {
  "id": "L53C2-S4",
  "lv": 48,
  "q": "What is 108 ÷ 0.72?",
  "options": [
   "150",
   "140",
   "160",
   "135"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L53C2-M",
  "sub_no": 4
 },
 {
  "id": "L53C3-M",
  "lv": 48,
  "q": "What is the output?\r\nint i = 0, x = 0;\r\nfor (i = 1; i <= 4; i++) {\r\n    switch (i) {\r\n        case 1: x += 1;\r\n        case 2: x += 2; break;\r\n        case 3: x += 3;\r\n        default: x += 4;\r\n    }\r\n}\r\nprintf(\"%d\", x);",
  "options": [
   "16",
   "12",
   "14",
   "20"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L53C3-S1",
  "lv": 48,
  "q": "When i = 1, execution enters case 1 (x += 1) and falls through (no break!) into case 2 (x += 2; break;). How much is added to x when i = 1?",
  "options": [
   "1",
   "3",
   "2",
   "6"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L53C3-M",
  "sub_no": 1
 },
 {
  "id": "L53C3-S2",
  "lv": 48,
  "q": "When i = 2, execution enters case 2 (x += 2; break;), adding 2 (so x = 3 + 2 = 5). When i = 3, execution enters case 3 (x += 3) and falls through into default (x += 4). How much is added to x when i = 3?",
  "options": [
   "3",
   "4",
   "7",
   "10"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L53C3-M",
  "sub_no": 2
 },
 {
  "id": "L53C3-S3",
  "lv": 48,
  "q": "When i = 4, execution jumps straight to default (x += 4). Summing the additions across i = 1, 2, 3, 4 gives 3 + 2 + 7 + 4 =?",
  "options": [
   "12",
   "14",
   "20",
   "16"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L53C3-M",
  "sub_no": 3
 },
 {
  "id": "L53C3-S4",
  "lv": 48,
  "q": "In C, what happens when a matched switch case does not end with a break statement?",
  "options": [
   "Control falls into subsequent cases",
   "Control exits the switch immediately",
   "Control loops back to matched case",
   "Control jumps directly to default"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L53C3-M",
  "sub_no": 4
 },
 {
  "id": "L53C4-M",
  "lv": 49,
  "q": "Statements: All judges are lawyers. Some lawyers are doctors. No doctor is an engineer. Conclusions: I. Some lawyers are not engineers. II. No judge is an engineer. Which conclusion(s) logically follow?",
  "options": [
   "Only I follows",
   "Only II follows",
   "Both I and II follow",
   "Neither follows"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L53C4-S1",
  "lv": 49,
  "q": "Consider the lawyers who are also doctors (\"Some lawyers are doctors\"). Since NO doctor is an engineer, can those lawyers be engineers?",
  "options": [
   "Yes, some of them are engineers",
   "No, none of them are engineers",
   "Only if those lawyers are judges",
   "Cannot be determined from premises"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L53C4-M",
  "sub_no": 1
 },
 {
  "id": "L53C4-S2",
  "lv": 49,
  "q": "Does the premise \"All judges are lawyers\" and \"No doctor is an engineer\" prevent a judge from being an engineer?",
  "options": [
   "Yes, since judges sit inside lawyers",
   "Yes, because doctors exclude judges",
   "No, judges can overlap with engineers",
   "Only when some engineers are doctors"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L53C4-M",
  "sub_no": 2
 },
 {
  "id": "L53C4-S3",
  "lv": 49,
  "q": "Because Conclusion II (\"No judge is an engineer\") is not guaranteed across all valid Venn diagrams, it is?",
  "options": [
   "Logically valid",
   "Definitely true",
   "Equivalent to I",
   "Invalid (does not follow)"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L53C4-M",
  "sub_no": 3
 },
 {
  "id": "L53C4-S4",
  "lv": 49,
  "q": "If \"Some L are D\" and \"No D is E\", what always follows?",
  "options": [
   "Some L are not E",
   "No L is E",
   "All L are E",
   "All E are L"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L53C4-M",
  "sub_no": 4
 },
 {
  "id": "L54C1-M",
  "lv": 49,
  "q": "What is the remainder when 7^84 is divided by 342?",
  "options": [
   "1",
   "7",
   "49",
   "341"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L54C1-S1",
  "lv": 49,
  "q": "Notice that 7³ = 343, which is just 1 more than the divisor 342! What is 343 mod 342?",
  "options": [
   "0",
   "1",
   "7",
   "341"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L54C1-M",
  "sub_no": 1
 },
 {
  "id": "L54C1-S2",
  "lv": 49,
  "q": "Divide the exponent 84 by 3: 84 ÷ 3 =?",
  "options": [
   "27",
   "29",
   "28",
   "18"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L54C1-M",
  "sub_no": 2
 },
 {
  "id": "L54C1-S3",
  "lv": 49,
  "q": "Rewrite 7^84 as (7³)^28. Since 7³ ≡ 1 (mod 342), what is 1^28 mod 342?",
  "options": [
   "28",
   "342",
   "0",
   "1"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L54C1-M",
  "sub_no": 3
 },
 {
  "id": "L54C1-S4",
  "lv": 49,
  "q": "What is 7 × 7 × 7 (7³)?",
  "options": [
   "343",
   "243",
   "333",
   "353"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L54C1-M",
  "sub_no": 4
 },
 {
  "id": "L54C2-M",
  "lv": 49,
  "q": "Choose the correct words: \"The witness refused to ___ to the rumor, fearing it would ___ his reputation and ___ an investigation.\"",
  "options": [
   "allude, impugn, precipitate",
   "elude, impugn, participate",
   "allude, impute, participate",
   "elude, impute, precipitate"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L54C2-S1",
  "lv": 49,
  "q": "Which verb means \"to suggest or call attention to indirectly; hint at\" and is followed by \"to\"?",
  "options": [
   "Elude",
   "Allude",
   "Delude",
   "Collude"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L54C2-M",
  "sub_no": 1
 },
 {
  "id": "L54C2-S2",
  "lv": 49,
  "q": "Which verb means \"to dispute the truth, validity, or honesty of a statement or motive; call into question\"?",
  "options": [
   "Impute",
   "Imbue",
   "Impugn",
   "Immune"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L54C2-M",
  "sub_no": 2
 },
 {
  "id": "L54C2-S3",
  "lv": 49,
  "q": "Which verb means \"to cause an event or situation, typically a bad or sudden one, to happen suddenly or unexpectedly\"?",
  "options": [
   "Participate",
   "Procrastinate",
   "Perpetuate",
   "Precipitate"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L54C2-M",
  "sub_no": 3
 },
 {
  "id": "L54C2-S4",
  "lv": 49,
  "q": "Which preposition follows \"allude\"?",
  "options": [
   "to",
   "from",
   "with",
   "at"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L54C2-M",
  "sub_no": 4
 },
 {
  "id": "L54C3-M",
  "lv": 50,
  "q": "Two sand timers measure 7 minutes and 11 minutes respectively. What is the minimum total time from the start required to boil an egg for an exact duration of 15 minutes?",
  "options": [
   "15 minutes",
   "22 minutes",
   "18 minutes",
   "26 minutes"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L54C3-S1",
  "lv": 50,
  "q": "Start both the 7-minute and 11-minute timers simultaneously when you put the egg in the boiling water at t = 0. When the 7-minute timer runs out at t = 7 min, how much time remains in the 11-minute timer?",
  "options": [
   "7 minutes",
   "4 minutes",
   "11 minutes",
   "3 minutes"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L54C3-M",
  "sub_no": 1
 },
 {
  "id": "L54C3-S2",
  "lv": 50,
  "q": "Let the remaining 4 minutes in the 11-minute timer finish (bringing elapsed time to t = 11 min). At t = 11 min, how much more boiling time does the egg need to reach 15 minutes?",
  "options": [
   "11 minutes",
   "7 minutes",
   "4 minutes",
   "3 minutes"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L54C3-M",
  "sub_no": 2
 },
 {
  "id": "L54C3-S3",
  "lv": 50,
  "q": "Starting the egg at t = 0 with both timers running: flip the 7-min timer immediately when it finishes at t = 7 min so 4 minutes drain from it by t = 11 min (when the 11-min timer ends). Then flip the 7-min timer back at t = 11 min to boil for 4 final minutes, ending at t = 11 + 4 =?",
  "options": [
   "14",
   "18",
   "16",
   "15"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L54C3-M",
  "sub_no": 3
 },
 {
  "id": "L54C3-S4",
  "lv": 50,
  "q": "What is 11 − 7?",
  "options": [
   "4",
   "3",
   "5",
   "18"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L54C3-M",
  "sub_no": 4
 },
 {
  "id": "L54C4-M",
  "lv": 50,
  "q": "The average age of a husband, wife, and their child 3 years ago was 27 years, and that of the wife and the child 5 years ago was 20 years. What is the present age of the husband?",
  "options": [
   "40 years",
   "38 years",
   "42 years",
   "50 years"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L54C4-S1",
  "lv": 50,
  "q": "3 years ago, the sum of the ages of husband, wife, and child was 27 × 3 = 81 years. Adding 3 years for each of the 3 people gives their PRESENT combined age of?",
  "options": [
   "87 years",
   "90 years",
   "84 years",
   "80 years"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L54C4-M",
  "sub_no": 1
 },
 {
  "id": "L54C4-S2",
  "lv": 50,
  "q": "5 years ago, the sum of the ages of wife and child was 20 × 2 = 40 years. Adding 5 years for each of the 2 people gives their PRESENT combined age of?",
  "options": [
   "45 years",
   "55 years",
   "50 years",
   "40 years"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L54C4-M",
  "sub_no": 2
 },
 {
  "id": "L54C4-S3",
  "lv": 50,
  "q": "Subtracting the present combined age of wife and child (50) from the present combined age of all three (90) gives the husband’s present age:",
  "options": [
   "38 years",
   "42 years",
   "50 years",
   "40 years"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L54C4-M",
  "sub_no": 3
 },
 {
  "id": "L54C4-S4",
  "lv": 50,
  "q": "What is 90 − 50?",
  "options": [
   "40",
   "30",
   "50",
   "45"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L54C4-M",
  "sub_no": 4
 },
 {
  "id": "L55C1-M",
  "lv": 50,
  "q": "What is the output?\r\nint a = 1, b = 1;\r\nfor (; b < 10; b += a) {\r\n    a = b - a;\r\n}\r\nprintf(\"%d %d\", a, b);",
  "options": [
   "5 13",
   "8 13",
   "8 8",
   "5 8"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L55C1-S1",
  "lv": 50,
  "q": "What famous mathematical sequence do the values of a and b generate across iterations?",
  "options": [
   "Prime number sequence",
   "Fibonacci number sequence",
   "Factorial sequence",
   "Catalan number sequence"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L55C1-M",
  "sub_no": 1
 },
 {
  "id": "L55C1-S2",
  "lv": 50,
  "q": "Trace the values of (a, b) after each loop update (a = b - a; b += a): Start (1, 1) → (0, 1) → (1, 2) → (1, 3) → (2, 5) → (3, 8) → next update?",
  "options": [
   "a = 5, b = 8",
   "a = 8, b = 13",
   "a = 5, b = 13",
   "a = 3, b = 11"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L55C1-M",
  "sub_no": 2
 },
 {
  "id": "L55C1-S3",
  "lv": 50,
  "q": "When b becomes 13, what does the loop condition b < 10 evaluate to?",
  "options": [
   "1 (true)",
   "13",
   "Undefined",
   "0 (false)"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L55C1-M",
  "sub_no": 3
 },
 {
  "id": "L55C1-S4",
  "lv": 50,
  "q": "Before the loop stops at b = 13, what was (b_new − a_old) = 13 − 8?",
  "options": [
   "5",
   "11",
   "4",
   "3"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L55C1-M",
  "sub_no": 4
 },
 {
  "id": "L55C2-M",
  "lv": 50,
  "q": "In a certain code language, \"BRAVE\" is written as \"25-9-26-5-22\" and \"STRONG\" is written as \"8-7-9-12-13-20\". Following this reverse alphabetical position rule (Z = 1, Y = 2, ..., A = 26), what is the sum of the coded numbers for the word \"LOGIC\"?",
  "options": [
   "89",
   "79",
   "99",
   "84"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L55C2-S1",
  "lv": 50,
  "q": "In reverse alphabetical order (Z = 1 to A = 26), a letter’s reverse position equals (27 − forward position). What are the forward positions of L, O, G, I, C?",
  "options": [
   "11, 15, 7, 9, 3",
   "12, 15, 7, 9, 3",
   "12, 14, 7, 9, 3",
   "13, 15, 8, 9, 3"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L55C2-M",
  "sub_no": 1
 },
 {
  "id": "L55C2-S2",
  "lv": 50,
  "q": "What is the sum of the forward positions of \"LOGIC\" (12 + 15 + 7 + 9 + 3)?",
  "options": [
   "44",
   "56",
   "46",
   "36"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L55C2-M",
  "sub_no": 2
 },
 {
  "id": "L55C2-S3",
  "lv": 50,
  "q": "For a 5-letter word, the sum of reverse positions equals (5 × 27) − (sum of forward positions). Calculate 135 − 46:",
  "options": [
   "91",
   "81",
   "99",
   "89"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L55C2-M",
  "sub_no": 3
 },
 {
  "id": "L55C2-S4",
  "lv": 50,
  "q": "What is 5 × 27?",
  "options": [
   "135",
   "125",
   "145",
   "115"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L55C2-M",
  "sub_no": 4
 },
 {
  "id": "L55C3-M",
  "lv": 51,
  "q": "Find the value of: √(0.01 + √(0.0064)) + ∛(0.027)",
  "options": [
   "0.6",
   "0.4",
   "0.5",
   "0.7"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L55C3-S1",
  "lv": 51,
  "q": "Start with the innermost square root: since 8² = 64 and 0.0064 has 4 decimal places, what is √(0.0064)?",
  "options": [
   "0.8",
   "0.08",
   "0.008",
   "0.04"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L55C3-M",
  "sub_no": 1
 },
 {
  "id": "L55C3-S2",
  "lv": 51,
  "q": "Add 0.01 + 0.08 = 0.09. What is √(0.09)?",
  "options": [
   "0.03",
   "0.9",
   "0.3",
   "0.09"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L55C3-M",
  "sub_no": 2
 },
 {
  "id": "L55C3-S3",
  "lv": 51,
  "q": "What is ∛(0.027)?",
  "options": [
   "0.03",
   "0.003",
   "0.9",
   "0.3"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L55C3-M",
  "sub_no": 3
 },
 {
  "id": "L55C3-S4",
  "lv": 51,
  "q": "What is 0.3 + 0.3?",
  "options": [
   "0.6",
   "0.06",
   "0.9",
   "0.33"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L55C3-M",
  "sub_no": 4
 },
 {
  "id": "L55C4-M",
  "lv": 51,
  "q": "Choose the word MOST SIMILAR in meaning to \"CLANDESTINE\" and the word MOST OPPOSITE in meaning to \"LUCID\":",
  "options": [
   "Covert, Obscure",
   "Overt, Clear",
   "Secretive, Transparent",
   "Public, Pellucid"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L55C4-S1",
  "lv": 51,
  "q": "A \"clandestine\" meeting or operation is kept secret or done secretively. Which word is its direct synonym?",
  "options": [
   "Blatant",
   "Covert",
   "Conspicuous",
   "Transparent"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L55C4-M",
  "sub_no": 1
 },
 {
  "id": "L55C4-S2",
  "lv": 51,
  "q": "Something that is \"lucid\" is expressed clearly and easy to understand. Which word is its antonym?",
  "options": [
   "Pellucid",
   "Coherent",
   "Obscure",
   "Articulate"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L55C4-M",
  "sub_no": 2
 },
 {
  "id": "L55C4-S3",
  "lv": 51,
  "q": "Which word is an antonym of \"clandestine\" (meaning done or shown openly; plainly apparent)?",
  "options": [
   "Furtive",
   "Surreptitious",
   "Stealthy",
   "Overt"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L55C4-M",
  "sub_no": 3
 },
 {
  "id": "L55C4-S4",
  "lv": 51,
  "q": "Which word is a synonym of \"lucid\"?",
  "options": [
   "Clear",
   "Ambiguous",
   "Murky",
   "Cryptic"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L55C4-M",
  "sub_no": 4
 },
 {
  "id": "L56C1-M",
  "lv": 51,
  "q": "10 prisoners stand in a single-file line facing forward, each wearing a black or white hat (random distribution). Starting from the back (Prisoner 10, who sees all 9 hats ahead) down to the front (Prisoner 1, who sees none), each must guess their own hat color aloud (heard by everyone) using only \"Black\" or \"White\". With an optimal parity strategy agreed beforehand, what is the MAXIMUM number of prisoners GUARANTEED to survive?",
  "options": [
   "9",
   "10",
   "5",
   "8"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L56C1-S1",
  "lv": 51,
  "q": "Prisoner 10 (at the very back) can see 9 hats ahead, so at least one color (Black or White) appears an ODD number of times. Prisoner 10 agrees to say \"Black\" if they see an odd number of black hats ahead, and \"White\" if even. What is Prisoner 10’s own survival probability?",
  "options": [
   "100%",
   "50%",
   "25%",
   "10%"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L56C1-M",
  "sub_no": 1
 },
 {
  "id": "L56C1-S2",
  "lv": 51,
  "q": "Suppose Prisoner 10 says \"Black\" (meaning odd number of black hats among Prisoners 1–9). Prisoner 9 looks ahead at Prisoners 1–8 and counts an EVEN number of black hats. What color MUST Prisoner 9’s own hat be?",
  "options": [
   "White",
   "Red",
   "Black",
   "Cannot be determined"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L56C1-M",
  "sub_no": 2
 },
 {
  "id": "L56C1-S3",
  "lv": 51,
  "q": "Each subsequent prisoner (9 down to 1) tracks the parity of black hats announced behind them and seen ahead of them, guaranteeing survival for how many prisoners out of 10?",
  "options": [
   "5",
   "10",
   "8",
   "9"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L56C1-M",
  "sub_no": 3
 },
 {
  "id": "L56C1-S4",
  "lv": 51,
  "q": "If 9 is an odd number and you subtract 1, the result is an ___ number.",
  "options": [
   "even",
   "odd",
   "prime",
   "irrational"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L56C1-M",
  "sub_no": 4
 },
 {
  "id": "L56C2-M",
  "lv": 52,
  "q": "Find the least positive integer which when divided by 16, 18, 20, and 25 leaves 4 as remainder in each case, but when divided by 7 leaves NO remainder.",
  "options": [
   "18004",
   "3604",
   "7204",
   "14404"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L56C2-S1",
  "lv": 52,
  "q": "What is the LCM of 16, 18, 20, and 25?",
  "options": [
   "1800",
   "3600",
   "4200",
   "3000"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L56C2-M",
  "sub_no": 1
 },
 {
  "id": "L56C2-S2",
  "lv": 52,
  "q": "Every candidate number has the form 3600k + 4. Find the remainder when 3600 is divided by 7 (3600 = 7 × 514 + ?):",
  "options": [
   "1",
   "3",
   "2",
   "5"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L56C2-M",
  "sub_no": 2
 },
 {
  "id": "L56C2-S3",
  "lv": 52,
  "q": "Since 3600k + 4 ≡ 2k + 4 (mod 7), we need (2k + 4) to be a multiple of 7. What is the smallest positive integer k that makes (2k + 4) divisible by 7?",
  "options": [
   "2",
   "3",
   "6",
   "5"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L56C2-M",
  "sub_no": 3
 },
 {
  "id": "L56C2-S4",
  "lv": 52,
  "q": "Substitute k = 5 into 3600k + 4:",
  "options": [
   "18,004",
   "18,000",
   "14,404",
   "21,604"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L56C2-M",
  "sub_no": 4
 },
 {
  "id": "L56C3-M",
  "lv": 52,
  "q": "Two pipes A and B can fill a cistern in 20 minutes and 30 minutes respectively, while a third pipe C can empty the full cistern in 15 minutes. If A, B, and C are opened sequentially for 1 minute each in a repeating cycle (A in Min 1, B in Min 2, C in Min 3), in how many minutes will the cistern be completely filled for the first time?",
  "options": [
   "167 minutes",
   "165 minutes",
   "168 minutes",
   "177 minutes"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L56C3-S1",
  "lv": 52,
  "q": "Taking tank capacity = LCM(20, 30, 15) = 60 units, A fills +3 units/min, B fills +2 units/min, and C empties −4 units/min. What is the net gain in one 3-minute cycle?",
  "options": [
   "5 units",
   "1 unit",
   "2 units",
   "9 units"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L56C3-M",
  "sub_no": 1
 },
 {
  "id": "L56C3-S2",
  "lv": 52,
  "q": "Since A and B together add +5 units before C drains, save 5 units for the final two minutes of A and B: how many units must be filled via complete 3-minute cycles first?",
  "options": [
   "54 units",
   "56 units",
   "55 units",
   "45 units"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L56C3-M",
  "sub_no": 2
 },
 {
  "id": "L56C3-S3",
  "lv": 52,
  "q": "At 1 net unit per 3-minute cycle, 55 cycles take 55 × 3 = 165 minutes (reaching 55 units). Then Min 166 (A adds +3 → 58 units) and Min 167 (B adds +2 → 60 units) fill the tank! What is 165 + 2?",
  "options": [
   "166",
   "168",
   "157",
   "167"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L56C3-M",
  "sub_no": 3
 },
 {
  "id": "L56C3-S4",
  "lv": 52,
  "q": "What is 55 × 3?",
  "options": [
   "165",
   "155",
   "175",
   "160"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L56C3-M",
  "sub_no": 4
 },
 {
  "id": "L56C4-M",
  "lv": 52,
  "q": "Choose the correct option: \"The scholar’s ___ remarks were ___ to the debate, though his refusal to ___ to pressure annoyed ___ board.\"",
  "options": [
   "incisive, pertinent, accede, the",
   "indecisive, pertinent, exceed, a",
   "incisive, impertinent, exceed, the",
   "indecisive, impertinent, accede, a"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L56C4-S1",
  "lv": 52,
  "q": "Which verb means \"to agree to a demand, request, or treaty\" and is followed by \"to\" (not to be confused with \"exceed\", meaning to go beyond)?",
  "options": [
   "Exceed",
   "Accede",
   "Recede",
   "Secede"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L56C4-M",
  "sub_no": 1
 },
 {
  "id": "L56C4-S2",
  "lv": 52,
  "q": "Which adjective means \"relevant or applicable to a particular matter; apposite\"?",
  "options": [
   "Impertinent",
   "Insolent",
   "Pertinent",
   "Petulant"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L56C4-M",
  "sub_no": 2
 },
 {
  "id": "L56C4-S3",
  "lv": 52,
  "q": "An \"incisive\" comment is intelligently analytical and?",
  "options": [
   "Dull and repetitive",
   "Overly emotional",
   "Vague and rambling",
   "Clear-thinking and sharp"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L56C4-M",
  "sub_no": 3
 },
 {
  "id": "L56C4-S4",
  "lv": 52,
  "q": "Why is \"the\" used before \"board\" in \"annoyed ___ board\"?",
  "options": [
   "It denotes a known specific committee",
   "It opens with a voiced consonant cluster",
   "It functions strictly as plural collective",
   "It substitutes for a named title noun"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L56C4-M",
  "sub_no": 4
 },
 {
  "id": "L57C1-M",
  "lv": 53,
  "q": "What is the output?\r\nint i = 1, j = 1, k = 0;\r\nfor (; i <= 3; i++) {\r\n    for (j = i; j <= 3; j++) {\r\n        if (i == j) continue;\r\n        k += i + j;\r\n    }\r\n}\r\nprintf(\"%d %d %d\", i, j, k);",
  "options": [
   "4 4 12",
   "3 3 12",
   "4 4 18",
   "4 3 12"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L57C1-S1",
  "lv": 53,
  "q": "After both loops completely terminate, what are the final values of the loop counters i and j (both have condition <= 3 and step ++)?",
  "options": [
   "3 and 3",
   "4 and 4",
   "4 and 3",
   "3 and 4"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L57C1-M",
  "sub_no": 1
 },
 {
  "id": "L57C1-S2",
  "lv": 53,
  "q": "Because the inner loop starts at j = i and skips i == j via continue, which pairs (i, j) actually execute k += i + j?",
  "options": [
   "(1,1), (2,2), (3,3)",
   "(2,1), (3,1), (3,2)",
   "(1,2), (1,3), (2,3)",
   "All 6 pairs"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L57C1-M",
  "sub_no": 2
 },
 {
  "id": "L57C1-S3",
  "lv": 53,
  "q": "Sum (i + j) for the three valid pairs (1,2), (1,3), and (2,3): 3 + 4 + 5 =?",
  "options": [
   "9",
   "15",
   "10",
   "12"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L57C1-M",
  "sub_no": 3
 },
 {
  "id": "L57C1-S4",
  "lv": 53,
  "q": "When i = 3 in the inner loop (j = 3; j <= 3; j++), how many times does the inner loop body run before j becomes 4?",
  "options": [
   "1 time (and hits continue)",
   "0 times",
   "3 times",
   "2 times"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L57C1-M",
  "sub_no": 4
 },
 {
  "id": "L57C2-M",
  "lv": 53,
  "q": "If January 1, 2001 was a Monday, what day of the week was January 1, 2101 (spanning 100 full years)?",
  "options": [
   "Saturday",
   "Monday",
   "Sunday",
   "Friday"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L57C2-S1",
  "lv": 53,
  "q": "In the Gregorian calendar, a century year (ending in 00) is a leap year ONLY if it is divisible by?",
  "options": [
   "100",
   "400",
   "200",
   "800"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L57C2-M",
  "sub_no": 1
 },
 {
  "id": "L57C2-S2",
  "lv": 53,
  "q": "Between Jan 1, 2001 and Jan 1, 2101 (100 years), 2100 is NOT a leap year. Thus, there are 24 leap years and 76 ordinary years. Total odd days = (24 × 2) + (76 × 1) =?",
  "options": [
   "125",
   "114",
   "124",
   "126"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L57C2-M",
  "sub_no": 2
 },
 {
  "id": "L57C2-S3",
  "lv": 53,
  "q": "Divide 124 odd days by 7: 124 = 7 × 17 + 5. Moving 5 days forward from Monday lands on?",
  "options": [
   "Friday",
   "Sunday",
   "Thursday",
   "Saturday"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L57C2-M",
  "sub_no": 3
 },
 {
  "id": "L57C2-S4",
  "lv": 53,
  "q": "How many odd days are in one standard century of 100 years (not containing a 400-divisible year)?",
  "options": [
   "5",
   "6",
   "4",
   "0"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L57C2-M",
  "sub_no": 4
 },
 {
  "id": "L57C3-M",
  "lv": 53,
  "q": "Find the value of: (2.3³ − 0.027) ÷ (2.3² + 0.69 + 0.09)",
  "options": [
   "2",
   "2.6",
   "2.3",
   "1.7"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L57C3-S1",
  "lv": 53,
  "q": "Recognize 0.027 as (0.3)³ and 0.09 as (0.3)². Notice that 2.3 × 0.3 equals?",
  "options": [
   "0.069",
   "0.69",
   "6.9",
   "0.26"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L57C3-M",
  "sub_no": 1
 },
 {
  "id": "L57C3-S2",
  "lv": 53,
  "q": "Using a³ − b³ = (a − b)(a² + ab + b²) with a = 2.3 and b = 0.3, the expression simplifies directly to (a − b), which is?",
  "options": [
   "2.6",
   "0.2",
   "2.0",
   "2.3"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L57C3-M",
  "sub_no": 2
 },
 {
  "id": "L57C3-S3",
  "lv": 53,
  "q": "What is 0.3 × 0.3 × 0.3?",
  "options": [
   "0.27",
   "0.0027",
   "2.7",
   "0.027"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L57C3-M",
  "sub_no": 3
 },
 {
  "id": "L57C3-S4",
  "lv": 53,
  "q": "What is 2.3 − 0.3?",
  "options": [
   "2",
   "2.6",
   "0.2",
   "20"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L57C3-M",
  "sub_no": 4
 },
 {
  "id": "L57C4-M",
  "lv": 53,
  "q": "A king locks 100 prisoners in 100 cells, and a guard walks past 100 times toggling locks: on Pass 1 he toggles every lock, on Pass 2 every 2nd lock, ..., on Pass 100 every 100th lock. If all locks start LOCKED, which specific numbered cells end up UNLOCKED?",
  "options": [
   "Cells 1, 4, 9, 16, 25, 36, 49, 64, 81, 100",
   "Cells whose indices have strictly even divisors",
   "All odd prime-numbered cells up to Cell 97",
   "Cells divisible by 4 plus prime square cells"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L57C4-S1",
  "lv": 53,
  "q": "A lock starting in the LOCKED state ends up UNLOCKED only if it is toggled an ___ number of times.",
  "options": [
   "even",
   "odd",
   "infinite",
   "zero"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L57C4-M",
  "sub_no": 1
 },
 {
  "id": "L57C4-S2",
  "lv": 53,
  "q": "Cell number N is toggled on Pass d if and only if d is a positive divisor of N. Which positive integers have an odd number of divisors?",
  "options": [
   "Prime numbers",
   "Multiples of 5",
   "Perfect squares",
   "Powers of 2"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L57C4-M",
  "sub_no": 2
 },
 {
  "id": "L57C4-S3",
  "lv": 53,
  "q": "How many divisors does Cell 16 (a perfect square) have: {1, 2, 4, 8, 16}?",
  "options": [
   "4",
   "6",
   "3",
   "5"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L57C4-M",
  "sub_no": 3
 },
 {
  "id": "L57C4-S4",
  "lv": 53,
  "q": "What is 9 squared (9²)?",
  "options": [
   "81",
   "71",
   "91",
   "72"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L57C4-M",
  "sub_no": 4
 },
 {
  "id": "L58C1-M",
  "lv": 54,
  "q": "A shopkeeper buys two laptops for a combined cost of ₹75,000. He sells the first at a 20% profit and the second at a 10% loss, making an overall profit of 2% on the whole transaction. What was the cost price of the first laptop?",
  "options": [
   "₹30,000",
   "₹33,000",
   "₹32,000",
   "₹27,000"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L58C1-S1",
  "lv": 54,
  "q": "Using the rule of alligation on profit/loss percentages: +20% (Laptop 1) and −10% (Laptop 2) average to +2% overall. What are the two cross-differences: |2 − (−10)| and |20 − 2|?",
  "options": [
   "10 and 20",
   "12 and 18",
   "18 and 12",
   "8 and 22"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L58C1-M",
  "sub_no": 1
 },
 {
  "id": "L58C1-S2",
  "lv": 54,
  "q": "Simplifying the ratio of cost prices CP₁ : CP₂ = 12 : 18 to lowest terms gives?",
  "options": [
   "3 : 2",
   "4 : 5",
   "2 : 3",
   "1 : 2"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L58C1-M",
  "sub_no": 2
 },
 {
  "id": "L58C1-S3",
  "lv": 54,
  "q": "Dividing the total cost ₹75,000 in the ratio 2 : 3 (5 parts total), what is Laptop 1’s cost (2/5 × 75,000)?",
  "options": [
   "₹33,000",
   "₹27,000",
   "₹35,000",
   "₹30,000"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L58C1-M",
  "sub_no": 3
 },
 {
  "id": "L58C1-S4",
  "lv": 54,
  "q": "Verify: 20% profit on ₹30,000 (+₹6,000) minus 10% loss on ₹45,000 (−₹4,500) equals +₹1,500, which is what percent of ₹75,000?",
  "options": [
   "2%",
   "5%",
   "1%",
   "3%"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L58C1-M",
  "sub_no": 4
 },
 {
  "id": "L58C2-M",
  "lv": 54,
  "q": "Choose the word MOST SIMILAR in meaning to \"TRUCULENT\" and the word MOST OPPOSITE in meaning to \"AFFLUENT\":",
  "options": [
   "Belligerent, Destitute",
   "Docile, Wealthy",
   "Aggressive, Opulent",
   "Peaceful, Impoverished"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L58C2-S1",
  "lv": 54,
  "q": "Someone who is \"truculent\" is eager or quick to argue or fight; aggressively defiant. Which word is its direct synonym?",
  "options": [
   "Placid",
   "Belligerent",
   "Submissive",
   "Serene"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L58C2-M",
  "sub_no": 1
 },
 {
  "id": "L58C2-S2",
  "lv": 54,
  "q": "An \"affluent\" society or individual has a great deal of money and wealth. Which word is its antonym, meaning \"without the basic necessities of life\"?",
  "options": [
   "Opulent",
   "Prosperous",
   "Destitute",
   "Thriving"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L58C2-M",
  "sub_no": 2
 },
 {
  "id": "L58C2-S3",
  "lv": 54,
  "q": "Which word is a direct synonym of \"affluent\"?",
  "options": [
   "Indigent",
   "Penurious",
   "Insolvent",
   "Opulent"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L58C2-M",
  "sub_no": 3
 },
 {
  "id": "L58C2-S4",
  "lv": 54,
  "q": "Which word is an antonym of \"truculent\"?",
  "options": [
   "Peaceable",
   "Pugnacious",
   "Combative",
   "Bellicose"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L58C2-M",
  "sub_no": 4
 },
 {
  "id": "L58C3-M",
  "lv": 54,
  "q": "What is the output?\r\nint x = 0x1A, y = 012, z = 10;\r\nprintf(\"%d\", (x > y) ? (x - y + z) : (y - x + z));",
  "options": [
   "26",
   "24",
   "28",
   "16"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L58C3-S1",
  "lv": 54,
  "q": "In C, the prefix 0x denotes hexadecimal. What is 0x1A (1 × 16 + 10) in decimal?",
  "options": [
   "16",
   "26",
   "36",
   "20"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L58C3-M",
  "sub_no": 1
 },
 {
  "id": "L58C3-S2",
  "lv": 54,
  "q": "In C, a leading zero (012) denotes an OCTAL (base-8) integer literal! What is 012 (1 × 8 + 2) in decimal?",
  "options": [
   "12",
   "8",
   "10",
   "18"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L58C3-M",
  "sub_no": 2
 },
 {
  "id": "L58C3-S3",
  "lv": 54,
  "q": "With x = 26, y = 10, and z = 10, x > y is true, so (x - y + z) evaluates to 26 − 10 + 10 =?",
  "options": [
   "16",
   "36",
   "24",
   "26"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L58C3-M",
  "sub_no": 3
 },
 {
  "id": "L58C3-S4",
  "lv": 54,
  "q": "What base does a leading 0 (such as 077) indicate for an integer constant in C?",
  "options": [
   "Base 8 (octal)",
   "Base 10 (decimal)",
   "Base 16 (hexadecimal)",
   "Base 2 (binary)"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L58C3-M",
  "sub_no": 4
 },
 {
  "id": "L58C4-M",
  "lv": 55,
  "q": "What is the remainder when (11^104 + 13^104) is divided by 12?",
  "options": [
   "2",
   "0",
   "1",
   "11"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L58C4-S1",
  "lv": 55,
  "q": "Express 11 and 13 relative to the divisor 12: 11 = 12 − 1 and 13 = 12 + 1. What are 11 mod 12 and 13 mod 12?",
  "options": [
   "1 and −1",
   "−1 and +1",
   "11 and 0",
   "0 and 1"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L58C4-M",
  "sub_no": 1
 },
 {
  "id": "L58C4-S2",
  "lv": 55,
  "q": "Since the exponent 104 is an EVEN integer, what does (−1)^104 evaluate to?",
  "options": [
   "-1",
   "0",
   "+1",
   "104"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L58C4-M",
  "sub_no": 2
 },
 {
  "id": "L58C4-S3",
  "lv": 55,
  "q": "Adding (+1) + (+1) gives 2. Since 2 < 12, what is the remainder when divided by 12?",
  "options": [
   "0",
   "1",
   "10",
   "2"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L58C4-M",
  "sub_no": 3
 },
 {
  "id": "L58C4-S4",
  "lv": 55,
  "q": "Any negative number raised to an EVEN power becomes?",
  "options": [
   "Positive",
   "Negative",
   "Zero",
   "Undefined"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L58C4-M",
  "sub_no": 4
 },
 {
  "id": "L59C1-M",
  "lv": 55,
  "q": "Three friends check into a hotel room that costs ₹30, so each pays ₹10. Later, the manager realizes the room only costs ₹25 and gives ₹5 to the bellboy to return. The bellboy keeps ₹2 for himself and gives ₹1 back to each of the three friends. Now each friend paid ₹9 (total ₹27), plus the bellboy’s ₹2 makes ₹29. Where did the missing ₹1 go?",
  "options": [
   "The bellboy’s ₹2 is inside the ₹27 paid, so subtract ₹2 to get ₹25",
   "Rounding the ₹25 room cost among three guests drops ₹1 per share",
   "Subtracting ₹3 refunded from ₹29 adds up to the wrong ₹26 baseline",
   "Each guest effectively paid ₹9.33 rather than ₹9 toward the room fee"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L59C1-S1",
  "lv": 55,
  "q": "After receiving ₹1 back each, how much net cash did the three friends pay in total (3 × ₹9)?",
  "options": [
   "₹30",
   "₹27",
   "₹25",
   "₹29"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L59C1-M",
  "sub_no": 1
 },
 {
  "id": "L59C1-S2",
  "lv": 55,
  "q": "Where did that ₹27 go? ₹25 went to the hotel manager, and the remaining ₹2 went to?",
  "options": [
   "The three guests equally",
   "A service tax surcharge",
   "The bellboy himself",
   "The hotel manager"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L59C1-M",
  "sub_no": 2
 },
 {
  "id": "L59C1-S3",
  "lv": 55,
  "q": "To check the total original ₹30, you must add the ₹27 spent by the friends to the ₹3 refunded to them: 27 + 3 =?",
  "options": [
   "₹29",
   "₹25",
   "₹32",
   "₹30"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L59C1-M",
  "sub_no": 3
 },
 {
  "id": "L59C1-S4",
  "lv": 55,
  "q": "Why is adding ₹27 + ₹2 = ₹29 a mathematical fallacy?",
  "options": [
   "It double-counts the ₹2 inside ₹27 instead of adding ₹3 refund",
   "It subtracts ₹3 twice from the original ₹30 hotel payment",
   "It assumes ₹27 covers both room cost and ₹3 returned change",
   "It divides ₹25 by 3 unevenly before counting the bellboy fee"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L59C1-M",
  "sub_no": 4
 },
 {
  "id": "L59C2-M",
  "lv": 55,
  "q": "Six people A, B, C, D, E, and F sit in a straight row facing North. E sits at one of the extreme ends. There are exactly three people between E and A. B sits immediately to the left of A and second to the right of D. C sits immediately to the left of B. Who sits at the extreme right end?",
  "options": [
   "F",
   "B",
   "A",
   "C"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L59C2-S1",
  "lv": 55,
  "q": "Label seats 1 to 6 left to right. If E were at Seat 6, having three people between E and A would place A at Seat 2 and B (immediately left of A) at Seat 1, leaving no seat two places left of B for D. Therefore E sits at Seat 1, and A sits at?",
  "options": [
   "Seat 3",
   "Seat 5",
   "Seat 4",
   "Seat 2"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L59C2-M",
  "sub_no": 1
 },
 {
  "id": "L59C2-S2",
  "lv": 55,
  "q": "With E at Seat 1 and A at Seat 5, B sits immediately left of A (Seat 4) and second to the right of D (placing D at Seat 2). Since C sits immediately left of B, which seat does C occupy?",
  "options": [
   "Seat 2",
   "Seat 4",
   "Seat 3",
   "Seat 6"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L59C2-M",
  "sub_no": 2
 },
 {
  "id": "L59C2-S3",
  "lv": 55,
  "q": "Seats 1 to 5 are occupied in order by E, D, C, B, and A. Who occupies the only remaining seat at the extreme right end (Seat 6)?",
  "options": [
   "D",
   "A",
   "B",
   "F"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L59C2-M",
  "sub_no": 3
 },
 {
  "id": "L59C2-S4",
  "lv": 55,
  "q": "In a row of 6 seats numbered 1 to 6 from left to right, which seat is the extreme right end?",
  "options": [
   "Seat 6",
   "Seat 1",
   "Seat 5",
   "Seat 3"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L59C2-M",
  "sub_no": 4
 },
 {
  "id": "L59C3-M",
  "lv": 55,
  "q": "4 men and 6 women can finish a task in 8 days, while 3 men and 7 women can finish the same task in 10 days. In how many days will 10 women alone complete the task?",
  "options": [
   "40 days",
   "32 days",
   "50 days",
   "36 days"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L59C3-S1",
  "lv": 55,
  "q": "Equate total man-woman-days: 8 × (4M + 6W) = 10 × (3M + 7W), which gives 32M + 48W = 30M + 70W. Simplify to find 2M in terms of W:",
  "options": [
   "2M = 18W",
   "2M = 22W",
   "2M = 20W",
   "2M = 24W"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L59C3-M",
  "sub_no": 1
 },
 {
  "id": "L59C3-S2",
  "lv": 55,
  "q": "Substitute 1M = 11W into the first group (4M + 6W): 4(11W) + 6W equals how many women?",
  "options": [
   "44 women",
   "40 women",
   "50 women",
   "55 women"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L59C3-M",
  "sub_no": 2
 },
 {
  "id": "L59C3-S3",
  "lv": 55,
  "q": "If 50 women complete the task in 8 days (total work = 50 × 8 = 400 woman-days), how many days will 10 women take (400 ÷ 10)?",
  "options": [
   "50 days",
   "30 days",
   "45 days",
   "40 days"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L59C3-M",
  "sub_no": 3
 },
 {
  "id": "L59C3-S4",
  "lv": 55,
  "q": "What is 50 × 8?",
  "options": [
   "400",
   "350",
   "450",
   "480"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L59C3-M",
  "sub_no": 4
 },
 {
  "id": "L59C4-M",
  "lv": 56,
  "q": "Choose the correct words: \"The historian’s ___ account was ___ of bias, offering ___ unprecedented insight ___ the ancient dynasty.\"",
  "options": [
   "objective, devoid, an, into",
   "subjective, devoid, a, into",
   "objective, devout, a, onto",
   "subjective, devout, an, onto"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L59C4-S1",
  "lv": 56,
  "q": "Which adjective means \"entirely lacking or free from\" and is followed by \"of\" (not to be confused with \"devout\", meaning deeply religious)?",
  "options": [
   "Devout",
   "Devoid",
   "Devolve",
   "Bereave"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L59C4-M",
  "sub_no": 1
 },
 {
  "id": "L59C4-S2",
  "lv": 56,
  "q": "Which article precedes the singular countable noun phrase \"unprecedented insight\"?",
  "options": [
   "a",
   "the",
   "an",
   "no article"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L59C4-M",
  "sub_no": 2
 },
 {
  "id": "L59C4-S3",
  "lv": 56,
  "q": "Which preposition standardly follows \"insight\" when describing deep understanding of a subject?",
  "options": [
   "at",
   "with",
   "by",
   "into"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L59C4-M",
  "sub_no": 3
 },
 {
  "id": "L59C4-S4",
  "lv": 56,
  "q": "An \"objective\" account is based on facts rather than?",
  "options": [
   "Personal feelings or biases",
   "Historical primary records",
   "Verified archival evidence",
   "Documented eye-witness logs"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L59C4-M",
  "sub_no": 4
 },
 {
  "id": "L60C1-M",
  "lv": 56,
  "q": "What is the output?\r\nint a = 3, b = 5, c = 0;\r\nwhile (a <= 6) {\r\n    c += (a & 1) ? (b -= 1) : (b += 2);\r\n    a++;\r\n}\r\nprintf(\"%d %d %d\", a, b, c);",
  "options": [
   "7 7 22",
   "6 7 21",
   "7 6 20",
   "7 7 21"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L60C1-S1",
  "lv": 56,
  "q": "Trace Iteration 1 (a = 3, odd): (a & 1) is true, so (b -= 1) runs, reducing b from 5 to 4 and adding 4 to c (c = 4). In Iteration 2 (a = 4, even), (b += 2) runs, increasing b from 4 to 6 and adding 6 to c (c = 10). What are (a, b, c) after Iteration 2?",
  "options": [
   "4, 6, 10",
   "5, 6, 10",
   "5, 5, 9",
   "5, 6, 11"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L60C1-M",
  "sub_no": 1
 },
 {
  "id": "L60C1-S2",
  "lv": 56,
  "q": "Trace Iteration 3 (a = 5, odd): (b -= 1) reduces b from 6 to 5 and adds 5 to c (c = 15). In Iteration 4 (a = 6, even): (b += 2) increases b from 5 to 7 and adds 7 to c. What is 4 + 6 + 5 + 7?",
  "options": [
   "21",
   "20",
   "22",
   "19"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L60C1-M",
  "sub_no": 2
 },
 {
  "id": "L60C1-S3",
  "lv": 56,
  "q": "After a = 6 finishes its iteration, a++ updates a to 7, and the loop condition a <= 6 (7 <= 6) evaluates to?",
  "options": [
   "1 (true)",
   "7",
   "Undefined",
   "0 (false)"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L60C1-M",
  "sub_no": 3
 },
 {
  "id": "L60C1-S4",
  "lv": 56,
  "q": "In C, does the compound assignment (b -= 1) return the new updated value of b?",
  "options": [
   "Yes, it mutates b and yields new value",
   "No, it mutates b but yields old value",
   "Only when wrapped in extra parentheses",
   "Only when b remains positive after step"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L60C1-M",
  "sub_no": 4
 },
 {
  "id": "L60C2-M",
  "lv": 56,
  "q": "Let R be the remainder when 2^100 is divided by 7, and let S = √(196) + ∛(343). What is the value of (S ÷ R) + (R × S)?",
  "options": [
   "52.5",
   "49.5",
   "54.5",
   "45.5"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L60C2-S1",
  "lv": 56,
  "q": "Find R = 2^100 mod 7: since 2³ = 8 ≡ 1 (mod 7), write 2^100 = (2³)^33 × 2¹ ≡ 1^33 × 2 =?",
  "options": [
   "1",
   "2",
   "4",
   "6"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L60C2-M",
  "sub_no": 1
 },
 {
  "id": "L60C2-S2",
  "lv": 56,
  "q": "Calculate S = √(196) + ∛(343) = 14 + 7 =?",
  "options": [
   "19",
   "23",
   "21",
   "28"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L60C2-M",
  "sub_no": 2
 },
 {
  "id": "L60C2-S3",
  "lv": 56,
  "q": "Substitute R = 2 and S = 21 into (S ÷ R) + (R × S): (21 ÷ 2) + (2 × 21) = 10.5 + 42 =?",
  "options": [
   "42.5",
   "50.5",
   "54.5",
   "52.5"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L60C2-M",
  "sub_no": 3
 },
 {
  "id": "L60C2-S4",
  "lv": 56,
  "q": "What is 7 × 7 × 7 (7³)?",
  "options": [
   "343",
   "243",
   "353",
   "333"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L60C2-M",
  "sub_no": 4
 },
 {
  "id": "L60C3-M",
  "lv": 57,
  "q": "A merchant sells an article at ₹14,400 after allowing a 10% discount on the marked price, still making a 20% profit on his cost price. If he invests the entire profit earned at 12.5% per annum simple interest, in how many years will the simple interest equal 3/4 of the invested profit?",
  "options": [
   "6 years",
   "5 years",
   "8 years",
   "4 years"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L60C3-S1",
  "lv": 57,
  "q": "Since Selling Price = ₹14,400 represents a 20% profit (1.20 × CP = 14,400), what is the Cost Price (CP)?",
  "options": [
   "₹12,960",
   "₹12,000",
   "₹11,520",
   "₹13,000"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L60C3-M",
  "sub_no": 1
 },
 {
  "id": "L60C3-S2",
  "lv": 57,
  "q": "Subtracting CP (₹12,000) from SP (₹14,400) gives the invested profit principal P = ₹2,400. What is 3/4 of ₹2,400 (the target Simple Interest)?",
  "options": [
   "₹1,200",
   "₹2,000",
   "₹1,800",
   "₹1,600"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L60C3-M",
  "sub_no": 2
 },
 {
  "id": "L60C3-S3",
  "lv": 57,
  "q": "Using T = (SI × 100) / (P × R), notice that when SI = (3/4)P, P cancels out completely: T = 75 ÷ 12.5 =?",
  "options": [
   "5 years",
   "8 years",
   "4 years",
   "6 years"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L60C3-M",
  "sub_no": 3
 },
 {
  "id": "L60C3-S4",
  "lv": 57,
  "q": "What is 75 ÷ 12.5?",
  "options": [
   "6",
   "5",
   "8",
   "4"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L60C3-M",
  "sub_no": 4
 },
 {
  "id": "L60C4-M",
  "lv": 57,
  "q": "100 prisoners numbered 1 to 100 are placed in a challenge: a room contains 100 closed boxes, each randomly containing one prisoner’s number (1 to 100). Each prisoner enters alone, may open at most 50 boxes to find their own number, and must leave the room unchanged. If ALL 100 prisoners find their number, all are freed; if even one fails, all lose. Using the optimal \"pointer-chasing\" cycle strategy (starting with the box matching their own number and following the number inside), their collective probability of winning jumps from (1/2)^100 to approximately?",
  "options": [
   "31%",
   "50%",
   "1%",
   "25%"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L60C4-S1",
  "lv": 57,
  "q": "Under the pointer-chasing strategy, a prisoner starting at Box k and following the numbers inside will ALWAYS find their own number k, EXCEPT when the permutation contains a cycle longer than?",
  "options": [
   "100 boxes",
   "50 boxes",
   "25 boxes",
   "10 boxes"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L60C4-M",
  "sub_no": 1
 },
 {
  "id": "L60C4-S2",
  "lv": 57,
  "q": "For a random permutation of 100 elements, the probability of having a cycle of length L (where 51 ≤ L ≤ 100) is exactly 1/L. Thus, the failure probability is (1/51 + 1/52 + ... + 1/100) ≈ ln(2) ≈?",
  "options": [
   "0.31",
   "0.50",
   "0.69",
   "0.99"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L60C4-M",
  "sub_no": 2
 },
 {
  "id": "L60C4-S3",
  "lv": 57,
  "q": "Subtracting the failure probability (~69%) from 100% gives the collective survival probability of approximately?",
  "options": [
   "69%",
   "41%",
   "21%",
   "31%"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L60C4-M",
  "sub_no": 3
 },
 {
  "id": "L60C4-S4",
  "lv": 57,
  "q": "If every prisoner guessed 50 boxes completely at random without any strategy, the chance of all 100 succeeding would be?",
  "options": [
   "(1/2)^100",
   "(1/2)^50",
   "1/100",
   "1 - (1/2)^100"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L60C4-M",
  "sub_no": 4
 },
 {
  "id": "L64C1-M",
  "lv": 57,
  "q": "Choose the word MOST SIMILAR in meaning to \"OBSEQUIOUS\" and the word MOST OPPOSITE in meaning to \"CANDOR\":",
  "options": [
   "Servile, Duplicity",
   "Arrogant, Honesty",
   "Sycophantic, Frankness",
   "Defiant, Deceit"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L64C1-S1",
  "lv": 57,
  "q": "Someone who is \"obsequious\" is obedient or attentive to an excessive or servile degree. Which word is its direct synonym?",
  "options": [
   "Imperious",
   "Servile",
   "Insolent",
   "Haughty"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L64C1-M",
  "sub_no": 1
 },
 {
  "id": "L64C1-S2",
  "lv": 57,
  "q": "\"Candor\" means the quality of being open and honest in expression. Which word is its antonym, meaning \"deceitfulness; double-dealing\"?",
  "options": [
   "Veracity",
   "Probity",
   "Duplicity",
   "Sincerity"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L64C1-M",
  "sub_no": 2
 },
 {
  "id": "L64C1-S3",
  "lv": 57,
  "q": "Which word is a direct synonym of \"candor\"?",
  "options": [
   "Guile",
   "Subterfuge",
   "Artifice",
   "Frankness"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L64C1-M",
  "sub_no": 3
 },
 {
  "id": "L64C1-S4",
  "lv": 57,
  "q": "Which word is an antonym of \"obsequious\"?",
  "options": [
   "Domineering",
   "Submissive",
   "Sycophantic",
   "Compliant"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L64C1-M",
  "sub_no": 4
 },
 {
  "id": "L64C2-M",
  "lv": 58,
  "q": "Find the missing number in the third column:\nCol 1: [5, 8, 37]\nCol 2: [7, 6, 39]\nCol 3: [9, 4, ?]",
  "options": [
   "33",
   "36",
   "43",
   "23"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L64C2-S1",
  "lv": 58,
  "q": "Check the rule (Row 1 × Row 2) − 3 on Col 1 [5, 8, 37]: what is 5 × 8?",
  "options": [
   "30",
   "40",
   "50",
   "35"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L64C2-M",
  "sub_no": 1
 },
 {
  "id": "L64C2-S2",
  "lv": 58,
  "q": "Verify the same uniform rule (Row 1 × Row 2) − 3 on Col 2 [7, 6, 39]: what does (7 × 6) − 3 equal?",
  "options": [
   "42",
   "29",
   "39",
   "49"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L64C2-M",
  "sub_no": 2
 },
 {
  "id": "L64C2-S3",
  "lv": 58,
  "q": "Apply the rule (Row 1 × Row 2) − 3 to Col 3 [9, 4, ?]: first calculate 9 × 4:",
  "options": [
   "26",
   "46",
   "34",
   "36"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L64C2-M",
  "sub_no": 3
 },
 {
  "id": "L64C2-S4",
  "lv": 58,
  "q": "What is 36 − 3?",
  "options": [
   "33",
   "23",
   "39",
   "31"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L64C2-M",
  "sub_no": 4
 },
 {
  "id": "L64C3-M",
  "lv": 58,
  "q": "You stand before two doors guarded by two brothers: one ALWAYS tells the truth, and the other ALWAYS lies (you do not know which is which). One door leads to freedom and the other to doom. You may ask ONLY ONE yes/no question to ONE guard. Which question guarantees you find the door to freedom?",
  "options": [
   "Point to Door A and ask: \"What would your brother say if I asked whether this door is safe?\"",
   "Ask Guard 1 directly: \"If I asked your brother, would he claim you always tell the truth?\"",
   "Point to Door A and ask: \"Do you and your brother agree that this door leads to freedom?\"",
   "Point to Door B and ask: \"Would your brother point to Door A as the true door to doom?\""
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L64C3-S1",
  "lv": 58,
  "q": "Suppose Door A IS the door to freedom. If you ask the Truth-teller what the Liar would say about Door A, what will the Truth-teller truthfully report?",
  "options": [
   "\"Yes\"",
   "\"No\"",
   "\"Maybe\"",
   "\"I don’t know\""
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L64C3-M",
  "sub_no": 1
 },
 {
  "id": "L64C3-S2",
  "lv": 58,
  "q": "Now suppose Door A is STILL the door to freedom, and you ask the Liar what the Truth-teller would say about Door A. Since the Truth-teller would say \"Yes\", what will the Liar answer?",
  "options": [
   "\"Yes\"",
   "\"True\"",
   "\"No\"",
   "\"Ask my brother\""
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L64C3-M",
  "sub_no": 2
 },
 {
  "id": "L64C3-S3",
  "lv": 58,
  "q": "Because BOTH guards give the exact opposite of the truth (\"No\" when Door A is safe, and \"Yes\" when Door A is doom), what should you do after hearing the answer?",
  "options": [
   "Pick the door named in the guard’s reply",
   "Always enter Door A regardless of reply",
   "Pick Door B whenever both brothers agree",
   "Do the opposite of the guard’s answer"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L64C3-M",
  "sub_no": 3
 },
 {
  "id": "L64C3-S4",
  "lv": 58,
  "q": "Composing one truth-teller (+1) and one liar (−1) in either order applies a single negation, turning the true answer into its?",
  "options": [
   "Opposite truth value",
   "Same truth value",
   "Strict contradiction",
   "Forced tautology"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L64C3-M",
  "sub_no": 4
 },
 {
  "id": "L64C4-M",
  "lv": 58,
  "q": "A manufacturer sells a machine to a wholesaler at 20% profit, the wholesaler sells it to a retailer at 10% profit, and the retailer sells it to a customer for ₹19,800 at 25% profit. What was the original manufacturing cost of the machine?",
  "options": [
   "₹12,000",
   "₹13,200",
   "₹12,500",
   "₹11,000"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L64C4-S1",
  "lv": 58,
  "q": "Convert the three successive profit percentages (+20%, +10%, +25%) into multiplicative fractions: 6/5, 11/10, and?",
  "options": [
   "4/5",
   "5/4",
   "3/4",
   "6/4"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L64C4-M",
  "sub_no": 1
 },
 {
  "id": "L64C4-S2",
  "lv": 58,
  "q": "Multiply the three successive profit factors together: (6/5) × (11/10) × (5/4) =?",
  "options": [
   "31/20",
   "17/10",
   "33/20",
   "37/20"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L64C4-M",
  "sub_no": 2
 },
 {
  "id": "L64C4-S3",
  "lv": 58,
  "q": "If 1.65 × Cost = ₹19,800, divide 19,800 by 1.65 (note that 198 ÷ 11 = 18, and 180 ÷ 15 = 12):",
  "options": [
   "₹13,200",
   "₹11,500",
   "₹12,500",
   "₹12,000"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L64C4-M",
  "sub_no": 3
 },
 {
  "id": "L64C4-S4",
  "lv": 58,
  "q": "What is 19,800 ÷ 11?",
  "options": [
   "1,800",
   "1,900",
   "1,600",
   "1,700"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L64C4-M",
  "sub_no": 4
 },
 {
  "id": "L65C1-M",
  "lv": 58,
  "q": "What is the output?\r\nint i = 0, s = 0;\r\nwhile (++i < 5) {\r\n    if (i == 3) continue;\r\n    s += i * 2;\r\n}\r\nprintf(\"%d %d\", i, s);",
  "options": [
   "5 14",
   "4 14",
   "5 20",
   "4 20"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L65C1-S1",
  "lv": 58,
  "q": "In while (++i < 5), starting from i = 0, which values of i actually enter the loop body?",
  "options": [
   "0, 1, 2, 3, 4",
   "1, 2, 3, 4",
   "1, 2, 3, 4, 5",
   "0, 1, 2, 3"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L65C1-M",
  "sub_no": 1
 },
 {
  "id": "L65C1-S2",
  "lv": 58,
  "q": "When i = 4 finishes its iteration, ++i < 5 increments i to 5 and checks 5 < 5 (false). What is the final value of i printed at the end?",
  "options": [
   "4",
   "6",
   "5",
   "0"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L65C1-M",
  "sub_no": 2
 },
 {
  "id": "L65C1-S3",
  "lv": 58,
  "q": "Because i == 3 hits continue, s += i * 2 only runs for i = 1, 2, and 4. What is (1 × 2) + (2 × 2) + (4 × 2)?",
  "options": [
   "20",
   "12",
   "16",
   "14"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L65C1-M",
  "sub_no": 3
 },
 {
  "id": "L65C1-S4",
  "lv": 58,
  "q": "What is 2 + 4 + 8?",
  "options": [
   "14",
   "12",
   "16",
   "10"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L65C1-M",
  "sub_no": 4
 },
 {
  "id": "L65C2-M",
  "lv": 59,
  "q": "The traffic lights at four different road crossings change after every 48 seconds, 72 seconds, 96 seconds, and 108 seconds respectively. If they all change simultaneously at 9:15:00 AM, at what exact time will they next change simultaneously?",
  "options": [
   "9:29:24 AM",
   "9:24:24 AM",
   "9:30:00 AM",
   "9:28:12 AM"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L65C2-S1",
  "lv": 59,
  "q": "Find the LCM of 48, 72, 96, and 108 (prime factorizations: 2⁴×3, 2³×3², 2⁵×3, 2²×3³):",
  "options": [
   "432 seconds",
   "864 seconds",
   "1728 seconds",
   "576 seconds"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L65C2-M",
  "sub_no": 1
 },
 {
  "id": "L65C2-S2",
  "lv": 59,
  "q": "Convert 864 seconds into minutes and seconds (divide 864 by 60):",
  "options": [
   "12 min 24 sec",
   "15 min 00 sec",
   "14 min 24 sec",
   "14 min 04 sec"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L65C2-M",
  "sub_no": 2
 },
 {
  "id": "L65C2-S3",
  "lv": 59,
  "q": "Add 14 minutes and 24 seconds to 9:15:00 AM:",
  "options": [
   "9:29:00 AM",
   "9:30:24 AM",
   "9:28:24 AM",
   "9:29:24 AM"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L65C2-M",
  "sub_no": 3
 },
 {
  "id": "L65C2-S4",
  "lv": 59,
  "q": "What is 2⁵ × 3³ (32 × 27)?",
  "options": [
   "864",
   "432",
   "764",
   "964"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L65C2-M",
  "sub_no": 4
 },
 {
  "id": "L65C3-M",
  "lv": 59,
  "q": "Choose the correct option: \"The witness’s testimony did not ___ with the forensic evidence, casting ___ shadow of doubt ___ the prosecutor’s ___.\"",
  "options": [
   "jibe, a, over, premise",
   "gibe, a, upon, premises",
   "jibe, the, upon, premise",
   "gibe, the, over, premises"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L65C3-S1",
  "lv": 59,
  "q": "Which verb means \"to be in accord; agree\" (often confused with \"jive\", a swing dance, or \"gibe\", a taunt)?",
  "options": [
   "Jive",
   "Jibe",
   "Gibe",
   "Jilt"
  ],
  "a": 1,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L65C3-M",
  "sub_no": 1
 },
 {
  "id": "L65C3-S2",
  "lv": 59,
  "q": "Which preposition completes the standard idiom \"to cast a shadow of doubt ___ something\"?",
  "options": [
   "at",
   "with",
   "over",
   "into"
  ],
  "a": 2,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L65C3-M",
  "sub_no": 2
 },
 {
  "id": "L65C3-S3",
  "lv": 59,
  "q": "Which singular noun means \"a previous statement or proposition from which another is inferred or follows as a conclusion\" (whereas \"premises\" means a building and its land)?",
  "options": [
   "Premises",
   "Promise",
   "Primate",
   "Premise"
  ],
  "a": 3,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L65C3-M",
  "sub_no": 3
 },
 {
  "id": "L65C3-S4",
  "lv": 59,
  "q": "In \"casting ___ shadow of doubt\", which indefinite article is idiomatic?",
  "options": [
   "a",
   "an",
   "no article",
   "any"
  ],
  "a": 0,
  "type": "ENGLISH",
  "topic": "English",
  "q_type": "sub",
  "parent_id": "L65C3-M",
  "sub_no": 4
 },
 {
  "id": "L65C4-M",
  "lv": 59,
  "q": "A solid wooden cube is painted red on all six faces and then sliced into 64 identical smaller cubes (a 4 × 4 × 4 grid). How many of the 64 smaller cubes have NO red paint on any of their faces?",
  "options": [
   "8",
   "16",
   "24",
   "12"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L65C4-S1",
  "lv": 59,
  "q": "A 4 × 4 × 4 cube has 4 layers along length, width, and height. The painted outer shell removes 1 layer from the front and 1 from the back (and similarly for left/right and top/bottom). What are the dimensions of the unpainted inner core?",
  "options": [
   "3 × 3 × 3",
   "2 × 2 × 2",
   "1 × 1 × 1",
   "4 × 4 × 4"
  ],
  "a": 1,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L65C4-M",
  "sub_no": 1
 },
 {
  "id": "L65C4-S2",
  "lv": 59,
  "q": "For an n × n × n painted cube, the formula for the number of unpainted interior cubes is (n − 2)³. Substitute n = 4:",
  "options": [
   "27",
   "1",
   "8",
   "16"
  ],
  "a": 2,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L65C4-M",
  "sub_no": 2
 },
 {
  "id": "L65C4-S3",
  "lv": 59,
  "q": "How many of the 64 smaller cubes have red paint on THREE faces (the corner cubes)?",
  "options": [
   "4",
   "12",
   "6",
   "8"
  ],
  "a": 3,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L65C4-M",
  "sub_no": 3
 },
 {
  "id": "L65C4-S4",
  "lv": 59,
  "q": "What is 2 × 2 × 2 (2³)?",
  "options": [
   "8",
   "6",
   "4",
   "16"
  ],
  "a": 0,
  "type": "BRAIN_TEASER",
  "topic": "Brain Teaser",
  "q_type": "sub",
  "parent_id": "L65C4-M",
  "sub_no": 4
 },
 {
  "id": "L66C1-M",
  "lv": 60,
  "q": "A sum of money at simple interest amounts to ₹11,200 in 4 years and to ₹13,000 in 7 years. If the rate of interest is increased by 2% per annum, what would the same principal amount to in 5 years?",
  "options": [
   "₹12,680",
   "₹12,580",
   "₹12,780",
   "₹12,600"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L66C1-S1",
  "lv": 60,
  "q": "Between year 4 and year 7 (3 years), the amount grows from ₹11,200 to ₹13,000. How much simple interest is earned per year?",
  "options": [
   "₹540",
   "₹600",
   "₹650",
   "₹550"
  ],
  "a": 1,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L66C1-M",
  "sub_no": 1
 },
 {
  "id": "L66C1-S2",
  "lv": 60,
  "q": "Subtracting 4 years of interest (4 × ₹600 = ₹2,400) from ₹11,200 gives the Principal P = ₹8,800. What is the original annual interest rate (600 / 8800 × 100%)?",
  "options": [
   "6.50%",
   "7.15%",
   "6.82%",
   "7.50%"
  ],
  "a": 2,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L66C1-M",
  "sub_no": 2
 },
 {
  "id": "L66C1-S3",
  "lv": 60,
  "q": "At the original rate, in 5 years the amount would be ₹11,200 + ₹600 = ₹11,800. Increasing the annual rate by 2% adds extra simple interest on the ₹8,800 principal over 5 years. What is (8,800 × 2 × 5) / 100?",
  "options": [
   "₹800",
   "₹440",
   "₹1,760",
   "₹880"
  ],
  "a": 3,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L66C1-M",
  "sub_no": 3
 },
 {
  "id": "L66C1-S4",
  "lv": 60,
  "q": "Adding the extra ₹880 to the original 5-year amount of ₹11,800 gives the total new amount. What is 11,800 + 880?",
  "options": [
   "12,680",
   "12,600",
   "12,880",
   "12,580"
  ],
  "a": 0,
  "type": "APTITUDE",
  "topic": "Aptitude",
  "q_type": "sub",
  "parent_id": "L66C1-M",
  "sub_no": 4
 },
 {
  "id": "L66C2-M",
  "lv": 60,
  "q": "Statements: All algorithms are programs. Some programs are bugs. No bug is a feature. Conclusions: I. Some programs are not features. II. All algorithms being features is a possibility. Which conclusion(s) logically follow?",
  "options": [
   "Both I and II follow",
   "Only I follows",
   "Only II follows",
   "Neither follows"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L66C2-S1",
  "lv": 60,
  "q": "Consider the programs that are bugs (\"Some programs are bugs\"). Since NO bug is a feature, can those programs be features?",
  "options": [
   "Yes, those programs can be features",
   "No, those programs cannot be features",
   "Only if those programs are algorithms",
   "Cannot be determined from premises"
  ],
  "a": 1,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L66C2-M",
  "sub_no": 1
 },
 {
  "id": "L66C2-S2",
  "lv": 60,
  "q": "Is there any direct negative restriction between \"algorithms\" and \"features\" in the given statements?",
  "options": [
   "Yes, since all algorithms contain bugs",
   "Yes, because programs cannot be features",
   "No, algorithms can sit inside features",
   "Only when every program is also a bug"
  ],
  "a": 2,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L66C2-M",
  "sub_no": 2
 },
 {
  "id": "L66C2-S3",
  "lv": 60,
  "q": "Because there exists at least one valid Venn diagram where all algorithms are inside features (while keeping bugs disjoint from features), Conclusion II (\"is a possibility\") is?",
  "options": [
   "Logically invalid",
   "Always contradictory",
   "Necessarily false",
   "Logically valid"
  ],
  "a": 3,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L66C2-M",
  "sub_no": 3
 },
 {
  "id": "L66C2-S4",
  "lv": 60,
  "q": "In syllogisms, a \"possibility\" conclusion is valid whenever it does not violate any?",
  "options": [
   "Given premise",
   "Unstated premise",
   "Converse statement",
   "Particular converse"
  ],
  "a": 0,
  "type": "LOGIC",
  "topic": "Logic",
  "q_type": "sub",
  "parent_id": "L66C2-M",
  "sub_no": 4
 },
 {
  "id": "L66C3-M",
  "lv": 60,
  "q": "Find the value of: √(42 + √(42 + √(42 + ... ∞))) − √(30 − √(30 − √(30 − ... ∞)))",
  "options": [
   "2",
   "12",
   "1",
   "13"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L66C3-S1",
  "lv": 60,
  "q": "For an infinite nested radical √(N + √(N + ...)) where N = n(n + 1), the value is the larger consecutive factor (n + 1). Since 42 = 6 × 7, what is √(42 + √(42 + ...))?",
  "options": [
   "6",
   "7",
   "42",
   "21"
  ],
  "a": 1,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L66C3-M",
  "sub_no": 1
 },
 {
  "id": "L66C3-S2",
  "lv": 60,
  "q": "For an infinite nested radical with minus signs √(N − √(N − ...)) where N = n(n + 1), the value is the smaller consecutive factor n. Since 30 = 5 × 6, what is √(30 − √(30 − ...))?",
  "options": [
   "6",
   "30",
   "5",
   "15"
  ],
  "a": 2,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L66C3-M",
  "sub_no": 2
 },
 {
  "id": "L66C3-S3",
  "lv": 60,
  "q": "Subtracting the second radical (5) from the first radical (7) gives 7 − 5 =?",
  "options": [
   "12",
   "1",
   "3",
   "2"
  ],
  "a": 3,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L66C3-M",
  "sub_no": 3
 },
 {
  "id": "L66C3-S4",
  "lv": 60,
  "q": "Verify x = 7 for x = √(42 + x): squaring both sides gives 49 = 42 + ?",
  "options": [
   "7",
   "6",
   "42",
   "1"
  ],
  "a": 0,
  "type": "MATH",
  "topic": "Math",
  "q_type": "sub",
  "parent_id": "L66C3-M",
  "sub_no": 4
 },
 {
  "id": "L66C4-M",
  "lv": 60,
  "q": "What is the output?\r\nint x = 18, y = 0;\r\nwhile (x > 0) {\r\n    if (x & 1) y++;\r\n    x >>= 1;\r\n    if (x == 4) break;\r\n}\r\nprintf(\"%d %d\", x, y);",
  "options": [
   "4 1",
   "0 2",
   "4 2",
   "2 1"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "main",
  "parent_id": null,
  "sub_no": null
 },
 {
  "id": "L66C4-S1",
  "lv": 60,
  "q": "Write 18 in binary (16 + 2):",
  "options": [
   "10100",
   "10010",
   "11000",
   "10001"
  ],
  "a": 1,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L66C4-M",
  "sub_no": 1
 },
 {
  "id": "L66C4-S2",
  "lv": 60,
  "q": "Iteration 1: x = 18 (even, y stays 0), x >>= 1 makes x = 9. Iteration 2: x = 9 (odd, y becomes 1), x >>= 1 makes x = 4. What happens immediately when x == 4 is checked?",
  "options": [
   "Inner bit check increments y to 2",
   "Outer shift halves x down to 2",
   "break exits the while loop at once",
   "Loop runs once more before exiting"
  ],
  "a": 2,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L66C4-M",
  "sub_no": 2
 },
 {
  "id": "L66C4-S3",
  "lv": 60,
  "q": "Because the loop breaks as soon as x reaches 4, the highest 1-bit of 18 (at position 4) is never counted. What are the final values of x and y?",
  "options": [
   "0 and 2",
   "2 and 1",
   "4 and 2",
   "4 and 1"
  ],
  "a": 3,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L66C4-M",
  "sub_no": 3
 },
 {
  "id": "L66C4-S4",
  "lv": 60,
  "q": "In C, what is 9 >> 1 (integer right shift by 1 bit)?",
  "options": [
   "4",
   "5",
   "18",
   "3"
  ],
  "a": 0,
  "type": "C",
  "topic": "C",
  "q_type": "sub",
  "parent_id": "L66C4-M",
  "sub_no": 4
 }
];
