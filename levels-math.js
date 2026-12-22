// levels-math.js — the two MATH courses (Daniel 2026-12-22): "mh" = for Hebrew speakers, "me" = for English
// speakers (course.js). The same math in both; only the words around it change.
//
// Daniel's rules: SHORT questions (a word problem is one short sentence, never a paragraph), no long texts,
// from easy adding all the way to probability, more algebra and precalculus. Pictures only where they help
// (line graphs, points, simple shapes): they pop up at the side (math-pic.js), drawn by code.
//
// Every question is MADE BY CODE, here: one small "generator" per level. They use a random generator with a
// fixed seed (the level's key), so the questions are the same on every phone and every visit: the flashcard
// memory (progress.js) can follow each one. A question looks like any other in the game:
//   { english: the question (in Hebrew for mh!), hebrew: the right answer, wrong: [3 wrong answers], pic? }
// (The game's old names: "english" = the question, "hebrew" = the answer.)
// Wrong answers are the mistakes people really make: the neighbour in the times table, forgetting to carry,
// adding the bottoms of fractions, a sign the wrong way round…
//
// HOW TO ADD A LEVEL: mathLevel("key", "English name", "שם בעברית", (h) => { … h.add(question, answer, [wrong…]) … });
//   in the right place in the list below (the order = the course's order). A new part's last level: mathCheckpoint().
//   Never change a key once it is live: saved progress uses it ("level-m-" + key).
// Writing a question: T(english, hebrew) picks the player's language; mx("2x + 3 = 11") is a piece of math:
// it never breaks over two lines, and inside Hebrew it stays left-to-right. eq("3 + 4") = "3 + 4 = ?".
// Numbers: num(−5) = "−5" (a real minus sign), fr(6, 8) = "3/4", sup(3) = "³".

const MATH_ON = typeof MATH_COURSE !== "undefined" && MATH_COURSE;
const LEVELS_MATH = [];      // every level, in order
const CHECKPOINTS_MATH = []; // the levels with a review checkpoint after them

// ---------- Writing math ----------
const MATH_LRI = "\u2066", MATH_PDI = "\u2069", MATH_NBSP = "\u00a0";
const MINUS = "−";
function T(en, he) { return typeof MATH_HEBREW !== "undefined" && MATH_HEBREW ? he : en; }
function mx(expr) {
  const s = String(expr).replace(/ /g, MATH_NBSP);
  return typeof MATH_HEBREW !== "undefined" && MATH_HEBREW ? MATH_LRI + s + MATH_PDI : s;
}
function eq(expr) { return mx(expr + " = ?"); }
function num(n) {
  const r = Math.round(n * 1e6) / 1e6;
  if (Object.is(r, -0) || r === 0) return "0";
  return (r < 0 ? MINUS : "") + String(Math.abs(r));
}
function nb(n) { return n < 0 ? `(${num(n)})` : num(n); } // a number inside an expression: (−3)
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; }
function fr(n, d) { // a fraction, simplified: "3/4", "−1/2", "5"
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  n /= g; d /= g;
  return d === 1 ? num(n) : (n < 0 ? MINUS : "") + Math.abs(n) + "/" + d;
}
function mixed(n, d) { // 7/2 → "3 1/2"
  const w = Math.floor(n / d), r = n - w * d;
  if (!r) return num(w);
  return w ? `${w} ${fr(r, d)}` : fr(r, d);
}
const SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
function sup(n) { return (n < 0 ? "⁻" : "") + String(Math.abs(n)).split("").map((d) => SUPS[d]).join(""); }
const SUBS = "₀₁₂₃₄₅₆₇₈₉";
function sub(n) { return String(n).split("").map((d) => SUBS[d]).join(""); }
// c·v with its sign: terms([[3, "x²"], [−2, "x"], [5, ""]]) = "3x² − 2x + 5"
function terms(list) {
  let out = "";
  for (const [c, v] of list) {
    if (!c) continue;
    const a = Math.abs(c);
    const body = v ? (a === 1 ? v : num(a) + v) : num(a);
    out += out === "" ? (c < 0 ? MINUS : "") + body : (c < 0 ? " − " : " + ") + body;
  }
  return out || "0";
}
function lin(a, b, v = "x") { return terms([[a, v], [b, ""]]); }
function fx(b) { return b === 0 ? "x" : `(x ${b < 0 ? "−" : "+"} ${Math.abs(b)})`; } // (x + 3)
function pt(x, y) { return `(${num(x)}, ${num(y)})`; }
function money(n) { return T(`$${n}`, `${n} ₪`); }

// ---------- Making the questions ----------
// The answer and the wrong ones as shown: numbers formatted, spaces that never break.
function mathAns(x) { return typeof x === "number" ? num(x) : String(x).replace(/ /g, MATH_NBSP); }
// The value of an answer that is a plain number, fraction or mixed number ("−3/4", "2 1/2"), or null.
function mathValue(s) {
  s = String(s).replace(/\u00a0/g, " ").replace(MINUS, "-").trim();
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  let m = /^(-?)(\d+)\/(\d+)$/.exec(s);
  if (m) return (m[1] ? -1 : 1) * m[2] / m[3];
  m = /^(\d+) (\d+)\/(\d+)$/.exec(s);
  return m ? Number(m[1]) + m[2] / m[3] : null;
}
function piStr(k) { return k === 1 ? "π" : `${k}π`; } // (never "1π")
function powStr(b, e) { return e === 1 ? String(b) : `${b}${sup(e)}`; } // (never "5¹")

function mq(question, answer, wrongs, extra) {
  const right = mathAns(answer);
  const rightValue = mathValue(right);
  const seen = new Set([right]), wrong = [];
  const take = (w) => {
    if (w === undefined || w === null || (typeof w === "number" && !Number.isFinite(w))) return;
    const s = mathAns(w);
    if (!s || seen.has(s) || wrong.length >= 3) return;
    // (A wrong answer that is the same number written another way, like 2/4 for 1/2, is not wrong.)
    const v = mathValue(s);
    if (v !== null && rightValue !== null && Math.abs(v - rightValue) < 1e-9) return;
    seen.add(s);
    wrong.push(s);
  };
  for (const w of wrongs || []) take(w);
  // (Not 3 different wrong ones? A number gets its neighbours.)
  if (wrong.length < 3 && rightValue !== null && /^−?\d+(\.\d+)?$/.test(right)) for (const d of [1, -1, 2, 10, -2, -10, 3, 5]) take(rightValue + d);
  // (Anything else: change its last number a little: "x = 4" → "x = 5", "2/3" → "2/5".)
  if (wrong.length < 3) {
    const nums = [...right.matchAll(/\d+/g)];
    const last = nums[nums.length - 1];
    if (last) for (const d of [1, -1, 2, 3, -2, 4, 5]) {
      const n = Number(last[0]) + d, before = right.slice(0, last.index);
      if (n < 0 || (n === 0 && /[−/]$/.test(before)) || (n === 1 && before.endsWith("/"))) continue;
      take(before + n + right.slice(last.index + last[0].length));
    }
  }
  return { english: question, hebrew: right, wrong, ...(extra || {}) };
}

function mathRandom(seed) {
  let s = 2166136261;
  for (const ch of seed) s = Math.imul(s ^ ch.charCodeAt(0), 16777619) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mathLevel(key, english, hebrew, build) {
  if (!MATH_ON) return;
  const R = mathRandom(key);
  const words = [], seen = new Set();
  const h = {
    R,
    ri: (a, b) => a + Math.floor(R() * (b - a + 1)),
    pick: (list) => list[Math.floor(R() * list.length)],
    nz: (a, b) => { let v = 0; while (v === 0) v = a + Math.floor(R() * (b - a + 1)); return v; }, // (never 0)
    add(question, answer, wrongs, extra) {
      const entry = mq(question, answer, wrongs, extra);
      const k = entry.english + "|" + entry.hebrew;
      if (entry.wrong.length >= 2 && !seen.has(k)) { seen.add(k); words.push(entry); }
    },
    // Run make() until this level has `n` more questions (or it stops finding new ones).
    many(n, make) {
      const want = words.length + n;
      for (let tries = 0; tries < n * 12 && words.length < want; tries++) make();
    },
  };
  build(h);
  LEVELS_MATH.push({ id: "level-m-" + key, english, hebrew, words, noB: true });
}
function mathCheckpoint() { if (MATH_ON && LEVELS_MATH.length) CHECKPOINTS_MATH.push(LEVELS_MATH[LEVELS_MATH.length - 1].id); }

// The wrong answers for a × b: its neighbours in the times table, and a + b.
function mulWrong(a, b) { return [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b, a + b, a * b + 10]; }

const MATH_NAMES = [["Dana", "דנה"], ["Noam", "נועם"], ["Maya", "מאיה"], ["Omer", "עומר"], ["Shira", "שירה"], ["Yoav", "יואב"], ["Tamar", "תמר"], ["Ari", "ארי"]];
function twoNames(h) {
  const a = h.pick(MATH_NAMES);
  let b = h.pick(MATH_NAMES);
  while (b === a) b = h.pick(MATH_NAMES);
  return [a, b];
}

// =====================================================================================================
// PART 1: ADDING AND TAKING AWAY
// =====================================================================================================

mathLevel("add10", "Adding up to 10", "חיבור עד 10", (h) => {
  for (let a = 1; a <= 9; a++) for (let b = 1; a + b <= 10; b++) {
    const s = a + b;
    h.add(eq(`${a} + ${b}`), s, [s + 1, s - 1, Math.abs(a - b) || s + 2, s + 2]);
  }
});

mathLevel("sub10", "Taking away up to 10", "חיסור עד 10", (h) => {
  for (let a = 2; a <= 10; a++) for (let b = 1; b < a; b++) {
    const d = a - b;
    h.add(eq(`${a} − ${b}`), d, [d + 1, d - 1, a + b, d + 2]);
  }
});

mathLevel("add20", "Adding up to 20", "חיבור עד 20", (h) => {
  for (let a = 2; a <= 9; a++) for (let b = 2; b <= 9; b++) {
    if (a + b <= 10) continue;
    const s = a + b;
    h.add(eq(`${a} + ${b}`), s, [s - 1, s + 1, s - 10, s + 10]);
  }
  for (let a = 11; a <= 17; a++) for (let b = 1; a + b <= 19; b += 2) h.add(eq(`${a} + ${b}`), a + b, [a + b + 1, a + b - 1, a + b + 10]);
});

mathLevel("sub20", "Taking away up to 20", "חיסור עד 20", (h) => {
  for (let a = 11; a <= 18; a++) for (let b = 2; b <= 9; b++) {
    if (b <= a % 10) continue; // (only the ones that cross the ten: 13 − 5)
    const d = a - b;
    h.add(eq(`${a} − ${b}`), d, [10 + (b - a % 10), d + 1, d - 1, a + b]); // (13 − 5 = 12: the "smaller from bigger" mistake)
  }
});

mathLevel("missing", "The missing number", "המספר החסר", (h) => {
  h.many(40, () => {
    const a = h.ri(2, 12), b = h.ri(2, 9), s = a + b;
    const kind = h.ri(0, 3);
    if (kind === 0) h.add(mx(`? + ${b} = ${s}`), a, [s + b, a + 1, a - 1, s]);
    else if (kind === 1) h.add(mx(`${a} + ? = ${s}`), b, [s + a, b + 1, b - 1, s]);
    else if (kind === 2) h.add(mx(`${s} − ? = ${a}`), b, [s + a, b + 1, b - 1, a]);
    else h.add(mx(`? − ${b} = ${a}`), s, [a - b, s + 1, s - 1, a + b + 10]);
  });
});

mathLevel("wp-add", "Word problems: adding and taking away", "בעיות מילוליות: חיבור וחיסור", (h) => {
  h.many(36, () => {
    const a = h.ri(3, 12), b = h.ri(2, 8);
    const [[N, NH], [M, MH]] = twoNames(h);
    const s = a + b, big = Math.max(a, b) + h.ri(3, 6), small = Math.min(a, b);
    const kind = h.ri(0, 6);
    if (kind === 0) h.add(T(`${a} birds on a tree, ${b} more come. How many now?`, `${a} ציפורים על עץ, ועוד ${b} באות. כמה יש עכשיו?`), s, [s + 1, s - 1, Math.abs(a - b)]);
    else if (kind === 1) h.add(T(`${N} has ${a} stickers and gets ${b} more. How many now?`, `ל${NH} יש ${a} מדבקות, ועוד ${b} נוספו. כמה יש עכשיו?`), s, [s + 1, s - 1, Math.abs(a - b)]);
    else if (kind === 2) h.add(T(`${big} kids on a bus, ${small} get off. How many are left?`, `${big} ילדים באוטובוס, ${small} ירדו. כמה נשארו?`), big - small, [big + small, big - small + 1, big - small - 1]);
    else if (kind === 3) h.add(T(`There were ${big} cookies, ${small} were eaten. How many are left?`, `היו ${big} עוגיות, ${small} נאכלו. כמה נשארו?`), big - small, [big + small, big - small + 1, big - small - 1]);
    else if (kind === 4) h.add(T(`${a} red balls and ${b} blue balls. How many balls?`, `${a} כדורים אדומים ו-${b} כחולים. כמה כדורים יש?`), s, [s + 1, s - 1, Math.abs(a - b)]);
    else if (kind === 5) h.add(T(`${N} has ${big} marbles, ${M} has ${small}. How many more does ${N} have?`, `ל${NH} ${big} גולות ול${MH} ${small}. בכמה יותר יש ל${NH}?`), big - small, [big + small, big - small + 1, big]);
    else h.add(T(`Noam is ${a}. How old will he be in ${b} years?`, `נועם בן ${a}. בן כמה יהיה בעוד ${b} שנים?`), s, [s + 1, s - 1, Math.abs(a - b)]);
  });
});

mathLevel("place", "Place value and comparing", "ערך המקום והשוואה", (h) => {
  const names = [["ones", "האחדות"], ["tens", "העשרות"], ["hundreds", "המאות"], ["thousands", "האלפים"]];
  h.many(20, () => {
    const digits = [];
    while (digits.length < 4) { const d = h.ri(1, 9); if (!digits.includes(d)) digits.push(d); }
    const n = Number(digits.join("")), at = h.ri(0, 3);
    const right = digits[3 - at];
    h.add(T(`The ${names[at][0]} digit of ${n}?`, `מה ספרת ${names[at][1]} ב-${n}?`), right, digits.filter((d) => d !== right));
  });
  h.many(16, () => {
    const digits = [];
    while (digits.length < 3) { const d = h.ri(1, 9); if (!digits.includes(d)) digits.push(d); }
    const [x, y, z] = digits;
    const all = [...new Set([`${x}${y}${z}`, `${x}${z}${y}`, `${y}${x}${z}`, `${y}${z}${x}`, `${z}${x}${y}`, `${z}${y}${x}`].map(Number))];
    const biggest = h.R() < 0.5;
    const sorted = [...all].sort((p, q) => q - p);
    const right = biggest ? sorted[0] : sorted[sorted.length - 1];
    h.add(T(biggest ? "Which number is the biggest?" : "Which number is the smallest?", biggest ? "איזה מספר הכי גדול?" : "איזה מספר הכי קטן?"), right, all.filter((v) => v !== right).sort(() => h.R() - 0.5));
  });
});

mathLevel("add2", "Adding 2-digit numbers", "חיבור מספרים דו־ספרתיים", (h) => {
  h.many(24, () => { // (no carrying)
    const a = h.ri(1, 7) * 10 + h.ri(0, 5), b = h.ri(1, 8 - Math.floor(a / 10)) * 10 + h.ri(1, 9 - a % 10 > 0 ? 9 - a % 10 : 1);
    if (a % 10 + b % 10 > 9 || a + b > 99) return;
    h.add(eq(`${a} + ${b}`), a + b, [a + b + 10, a + b - 10, a + b + 1]);
  });
  h.many(24, () => { // (carrying)
    const a = h.ri(15, 69), b = h.ri(15, 89 - a);
    if (a % 10 + b % 10 < 10 || a + b > 99 || b < 10) return;
    const noCarry = (Math.floor(a / 10) + Math.floor(b / 10)) * 10 + (a + b) % 10;
    h.add(eq(`${a} + ${b}`), a + b, [noCarry, a + b + 10, a + b - 1, a + b + 1]);
  });
});

mathLevel("sub2", "Taking away 2-digit numbers", "חיסור מספרים דו־ספרתיים", (h) => {
  h.many(20, () => { // (no borrowing)
    const a = h.ri(35, 99), b = h.ri(11, a - 10);
    if (b % 10 > a % 10) return;
    h.add(eq(`${a} − ${b}`), a - b, [a - b + 10, a - b - 10, a + b > 99 ? a - b + 1 : a + b]);
  });
  h.many(28, () => { // (borrowing: 52 − 27)
    const a = h.ri(31, 98), b = h.ri(12, a - 8);
    if (b % 10 <= a % 10 || b >= a) return;
    const wrongWay = (Math.floor(a / 10) - Math.floor(b / 10)) * 10 + (b % 10 - a % 10); // (the smaller digit from the bigger)
    h.add(eq(`${a} − ${b}`), a - b, [wrongWay, a - b + 10, a - b - 1, a - b + 1]);
  });
});

mathLevel("add3", "3-digit numbers: adding and taking away", "מספרים תלת־ספרתיים: חיבור וחיסור", (h) => {
  h.many(20, () => {
    const a = h.ri(120, 680), b = h.ri(110, 950 - a);
    h.add(eq(`${a} + ${b}`), a + b, [a + b + 100, a + b - 10, a + b + 10, a + b - 100]);
  });
  h.many(20, () => {
    const a = h.ri(300, 990), b = h.ri(110, a - 50);
    h.add(eq(`${a} − ${b}`), a - b, [a - b + 100, a - b - 10, a - b + 10, a - b - 100]);
  });
});

mathLevel("round", "Rounding", "עיגול מספרים", (h) => {
  h.many(20, () => {
    const n = h.ri(11, 99);
    if (n % 10 === 0) return;
    const down = n - n % 10, right = n % 10 >= 5 ? down + 10 : down;
    h.add(T(`Round ${n} to the nearest 10`, `עגלו את ${n} לעשרת הקרובה`), right, [right === down ? down + 10 : down, n, right + 10]);
  });
  h.many(20, () => {
    const n = h.ri(110, 990);
    if (n % 100 === 0) return;
    const down = n - n % 100, right = n % 100 >= 50 ? down + 100 : down;
    h.add(T(`Round ${n} to the nearest 100`, `עגלו את ${n} למאה הקרובה`), right, [right === down ? down + 100 : down, n - n % 10, right + 100]);
  });
});

mathLevel("wp-money", "Word problems: money and more", "בעיות מילוליות: כסף ועוד", (h) => {
  h.many(36, () => {
    const a = h.ri(12, 65), b = h.ri(5, 30);
    const kind = h.ri(0, 4);
    if (kind === 0) h.add(T(`A book is ${money(a)} and a pen is ${money(b)}. How much together?`, `ספר עולה ${money(a)} ועט ${money(b)}. כמה ביחד?`), a + b, [a + b + 10, a + b - 10, a - b]);
    else if (kind === 1) { const pay = h.pick([20, 50, 100]), cost = h.ri(Math.floor(pay / 2), pay - 1); h.add(T(`You pay ${money(pay)} for ${money(cost)}. How much change?`, `משלמים ${money(pay)} על קנייה של ${money(cost)}. כמה עודף?`), pay - cost, [pay - cost + 10, pay - cost - 1, pay + cost]); }
    else if (kind === 2) { const have = a + b + h.ri(0, 20); h.add(T(`You have ${money(have)} and spend ${money(b)}. How much is left?`, `יש ${money(have)}, מוציאים ${money(b)}. כמה נשאר?`), have - b, [have + b, have - b + 10, have - b - 10]); }
    else if (kind === 3) h.add(T(`Drive ${a} km, then ${b} km more. How far in all?`, `נוסעים ${a} ק"מ ועוד ${b} ק"מ. כמה בסך הכול?`), a + b, [a + b + 10, a + b - 10, a - b]);
    else { const kids = h.ri(20, 34), boys = h.ri(8, kids - 8); h.add(T(`A class has ${kids} kids, ${boys} are boys. How many girls?`, `בכיתה ${kids} ילדים, ${boys} מהם בנים. כמה בנות?`), kids - boys, [kids + boys, kids - boys + 10, kids - boys - 1]); }
  });
});
mathCheckpoint();

// =====================================================================================================
// PART 2: MULTIPLYING AND DIVIDING (the biggest part)
// =====================================================================================================

function mathTable(key, english, hebrew, tables) {
  mathLevel(key, english, hebrew, (h) => {
    for (const t of tables) for (let b = 1; b <= 10; b++) {
      h.add(eq(`${t} × ${b}`), t * b, mulWrong(t, b));
      if (b !== t) h.add(eq(`${b} × ${t}`), t * b, mulWrong(b, t));
    }
  });
}
mathTable("mul-2-5-10", "Times tables: 2, 5, 10", "לוח הכפל: 2, 5, 10", [2, 5, 10]);
mathTable("mul-3-4", "Times tables: 3 and 4", "לוח הכפל: 3 ו-4", [3, 4]);
mathTable("mul-6", "Times table: 6", "לוח הכפל: 6", [6]);
mathTable("mul-7", "Times table: 7", "לוח הכפל: 7", [7]);
mathTable("mul-8", "Times table: 8", "לוח הכפל: 8", [8]);
mathTable("mul-9", "Times table: 9", "לוח הכפל: 9", [9]);

mathLevel("mul-mix", "The whole times table", "כל לוח הכפל", (h) => {
  for (let a = 2; a <= 10; a++) for (let b = 2; b <= 10; b++) h.add(eq(`${a} × ${b}`), a * b, mulWrong(a, b));
});

mathLevel("div", "Dividing", "חילוק", (h) => {
  for (let b = 2; b <= 10; b++) for (let q = 1; q <= 10; q++) h.add(eq(`${b * q} ÷ ${b}`), q, [q + 1, q - 1, b * q - b, b === q ? q + 2 : b]);
});

mathLevel("mul-missing", "Times tables: the missing number", "לוח הכפל: המספר החסר", (h) => {
  for (let a = 2; a <= 10; a++) for (let b = 3; b <= 10; b++) {
    if ((a + b) % 2) h.add(mx(`? × ${b} = ${a * b}`), a, [a + 1, a - 1, a * b - b, b]);
    else h.add(mx(`${a} × ? = ${a * b}`), b, [b + 1, b - 1, a * b - a, a]);
  }
});

mathLevel("wp-mul", "Word problems: times", "בעיות מילוליות: כפל", (h) => {
  h.many(36, () => {
    const a = h.ri(2, 9), b = h.ri(2, 10), p = a * b;
    const kind = h.ri(0, 5);
    const w = [a + b, a * (b + 1), (a - 1) * b];
    if (kind === 0) h.add(T(`${a} boxes with ${b} eggs in each. How many eggs?`, `${a} קופסאות, בכל אחת ${b} ביצים. כמה ביצים?`), p, w);
    else if (kind === 1) h.add(T(`${a} kids get ${b} candies each. How many candies?`, `${a} ילדים, כל אחד מקבל ${b} סוכריות. כמה סוכריות?`), p, w);
    else if (kind === 2) h.add(T(`A pen costs ${money(b)}. How much for ${a} pens?`, `עט עולה ${money(b)}. כמה עולים ${a} עטים?`), p, w);
    else if (kind === 3) h.add(T(`${a} rows of ${b} chairs. How many chairs?`, `${a} שורות של ${b} כיסאות. כמה כיסאות?`), p, w);
    else if (kind === 4) h.add(T(`A week has 7 days. How many days in ${a} weeks?`, `בשבוע 7 ימים. כמה ימים ב-${a} שבועות?`), 7 * a, [7 + a, 7 * (a + 1), 7 * (a - 1)]);
    else h.add(T(`A car has 4 wheels. How many wheels on ${b} cars?`, `למכונית 4 גלגלים. כמה גלגלים ל-${b} מכוניות?`), 4 * b, [4 + b, 4 * (b + 1), 4 * (b - 1)]);
  });
});

mathLevel("wp-div", "Word problems: dividing", "בעיות מילוליות: חילוק", (h) => {
  h.many(36, () => {
    const a = h.ri(2, 9), q = h.ri(2, 10), p = a * q;
    const kind = h.ri(0, 3);
    const w = [q + 1, q - 1, p - a, a];
    if (kind === 0) h.add(T(`${p} candies shared by ${a} kids. How many each?`, `${p} סוכריות מתחלקות בין ${a} ילדים. כמה לכל אחד?`), q, w);
    else if (kind === 1) h.add(T(`${p} eggs, ${a} in a box. How many boxes?`, `${p} ביצים, ${a} בכל קופסה. כמה קופסאות?`), q, w);
    else if (kind === 2) h.add(T(`${p} kids in teams of ${a}. How many teams?`, `${p} ילדים בקבוצות של ${a}. כמה קבוצות?`), q, w);
    else h.add(T(`${a} pens cost ${money(p)}. How much is one pen?`, `${a} עטים עולים ${money(p)}. כמה עולה עט אחד?`), q, w);
  });
});

mathLevel("mul10", "Times 10, 100 and 1000", "כפל ב-10, 100 ו-1000", (h) => {
  h.many(36, () => {
    const n = h.ri(2, 99), k = h.pick([10, 100, 1000]), kind = h.ri(0, 2);
    if (kind < 2) h.add(eq(`${n} × ${k}`), n * k, [n * k * 10, n * k / 10, n + k]);
    else { const m = n * 10; h.add(eq(`${m} ÷ 10`), n, [m, n * 100, n + 10]); }
  });
});

mathLevel("mul-tens", "Times with tens", "כפל עם עשרות", (h) => {
  h.many(30, () => {
    const a = h.ri(2, 9), b = h.ri(2, 9), kind = h.ri(0, 1);
    if (kind === 0) h.add(eq(`${a * 10} × ${b}`), a * b * 10, [a * b, a * b * 100, a * 10 + b]);
    else h.add(eq(`${a * 10} × ${b * 10}`), a * b * 100, [a * b * 10, a * b * 1000, (a + b) * 10]);
  });
});

mathLevel("remainder", "Remainders", "שארית", (h) => {
  h.many(36, () => {
    const d = h.ri(3, 9), q = h.ri(2, 10), r = h.ri(1, d - 1), n = d * q + r; // (v 2026-12-22g: inside the times table)
    h.add(T(`The remainder of ${n} ÷ ${d}?`, `מה השארית של ${mx(`${n} ÷ ${d}`)}?`), r, [q, r + 1, d - r, r - 1]);
  });
});

mathLevel("factors", "Factors and prime numbers", "מחלקים ומספרים ראשוניים", (h) => {
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
  h.many(20, () => {
    const n = h.pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 54, 56, 60, 63, 72]);
    const yes = [], no = [];
    for (let k = 2; k < n; k++) (n % k === 0 ? yes : no).push(k);
    const right = h.pick(yes);
    h.add(T(`Which number divides ${n} exactly?`, `איזה מספר מחלק את ${n} בלי שארית?`), right, no.filter((k) => Math.abs(k - right) < 12).sort(() => h.R() - 0.5));
  });
  h.many(14, () => {
    const right = h.pick(primes.slice(3));
    const wrong = [9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 57].filter((k) => Math.abs(k - right) < 16).sort(() => h.R() - 0.5);
    h.add(T("Which is a prime number?", "איזה מספר ראשוני?"), right, wrong);
  });
});

mathLevel("gcd-lcm", "Common factors and multiples", "מחלק משותף וכפולה משותפת", (h) => {
  h.many(36, () => {
    const g = h.ri(2, 6), x = h.ri(1, 4), y = h.ri(2, 4); // (v 2026-12-22g: smaller, the answer at most 72)
    if (x === y || gcd(x, y) !== 1) return;
    const a = g * x, b = g * y, lcm = g * x * y;
    if (h.R() < 0.5) h.add(T(`The greatest common factor of ${a} and ${b}?`, `המחלק המשותף הגדול ביותר של ${a} ו-${b}?`), g, [lcm, a * b, g * 2, Math.min(a, b)]);
    else h.add(T(`The least common multiple of ${a} and ${b}?`, `הכפולה המשותפת הקטנה ביותר של ${a} ו-${b}?`), lcm, [a * b === lcm ? lcm * 2 : a * b, g, lcm + Math.min(a, b)]);
  });
});

mathLevel("order-ops", "Order of operations", "סדר פעולות חשבון", (h) => {
  h.many(40, () => {
    const a = h.ri(2, 9), b = h.ri(2, 9), c = h.ri(2, 6), kind = h.ri(0, 4);
    if (kind === 0) h.add(eq(`${a} + ${b} × ${c}`), a + b * c, [(a + b) * c, a + b + c, a * b + c]);
    else if (kind === 1) h.add(eq(`(${a} + ${b}) × ${c}`), (a + b) * c, [a + b * c, a * c + b, (a + b) * c + c]);
    else if (kind === 2) { const big = a * c + h.ri(10, 20); h.add(eq(`${big} − ${a * c} ÷ ${c}`), big - a, [(big - a * c) / c, big - a * c, big - a + c]); }
    else if (kind === 3) h.add(eq(`${a} × ${b} − ${c} × 2`), a * b - c * 2, [(a * b - c) * 2, a * (b - c) * 2, a * b - c]);
    else h.add(eq(`${a * c} ÷ ${c} + ${b} × 2`), a + b * 2, [(a + b) * 2, a * c / (c + b * 2), a + b]);
  });
});

mathLevel("wp-two", "Word problems: two steps", "בעיות מילוליות: שני שלבים", (h) => {
  h.many(30, () => {
    const a = h.ri(2, 6), b = h.ri(3, 9), c = h.ri(1, 5), kind = h.ri(0, 3);
    if (kind === 0) h.add(T(`${a} packs of ${b} pens, ${c} get lost. How many are left?`, `${a} חבילות של ${b} עטים, ${c} אבדו. כמה נשארו?`), a * b - c, [a * b + c, a * b, b > c ? (b - c) * a : undefined, a * b - c + 1]);
    else if (kind === 1) { const p = h.ri(4, 10), q = h.ri(3, 12); h.add(T(`${a} shirts at ${money(p)} and a hat at ${money(q)}. Total?`, `${a} חולצות ב-${money(p)} וכובע ב-${money(q)}. כמה ביחד?`), a * p + q, [p + q, a * (p + q), a * p]); }
    else if (kind === 2) h.add(T(`${a * b} apples in ${a} bags, then ${c} more in each. How many in a bag?`, `${a * b} תפוחים ב-${a} שקיות, ואז עוד ${c} בכל שקית. כמה בשקית?`), b + c, [b, b + c * a, a * b + c]);
    else { const pay = 100, p = h.ri(5, 10); h.add(T(`${a} tickets at ${money(p)}. Change from ${money(pay)}?`, `${a} כרטיסים ב-${money(p)}. כמה עודף מ-${money(pay)}?`), pay - a * p, [pay - p, a * p, pay - a * p + 10]); }
  });
});
mathCheckpoint();

// =====================================================================================================
// PART 3: NEGATIVE NUMBERS, FRACTIONS, DECIMALS, PERCENT, POWERS
// =====================================================================================================

mathLevel("neg-add", "Negative numbers: adding and taking away", "מספרים שליליים: חיבור וחיסור", (h) => {
  h.many(40, () => {
    const a = h.nz(-9, 9), b = h.ri(1, 9), kind = h.ri(0, 3);
    if (kind === 0) h.add(eq(`${num(a)} + ${b}`), a + b, [-(a + b), a - b, -a - b]);
    else if (kind === 1) h.add(eq(`${num(a)} − ${b}`), a - b, [a + b, -(a - b), b - a]);
    else if (kind === 2) h.add(eq(`${num(a)} + (${num(-b)})`), a - b, [a + b, -(a - b), b - a]);
    else h.add(eq(`${num(a)} − (${num(-b)})`), a + b, [a - b, -(a + b), -a - b]);
  });
});

mathLevel("neg-mul", "Negative numbers: times and dividing", "מספרים שליליים: כפל וחילוק", (h) => {
  h.many(36, () => {
    const a = h.nz(-9, 9), b = h.nz(-9, 9);
    if (a > 0 && b > 0) return;
    if (h.R() < 0.6) h.add(eq(`${nb(a)} × ${nb(b)}`), a * b, [-a * b, a + b, -(a + b)]);
    else h.add(eq(`${nb(a * b)} ÷ ${nb(b)}`), a, [-a, a * b - b, b]);
  });
});

mathLevel("frac-of", "A fraction of a number", "שבר של מספר", (h) => {
  const named = [[2, "Half", "חצי"], [3, "A third", "שליש"], [4, "A quarter", "רבע"]];
  h.many(18, () => {
    const [d, en, he] = h.pick(named), q = h.ri(2, 12), n = d * q;
    h.add(T(`${en} of ${n}?`, `${he} מ-${n}?`), q, [n * d, q + 1, n - q]);
  });
  h.many(22, () => {
    const d = h.pick([3, 4, 5, 8, 10]), k = h.ri(2, d - 1), q = h.ri(2, 10), n = d * q;
    if (gcd(k, d) !== 1) return;
    h.add(T(`${mx(`${k}/${d}`)} of ${n}?`, `${mx(`${k}/${d}`)} מ-${n}?`), k * q, [q, n - k * q === k * q ? k * q + q : n - k * q, n * k]);
  });
});

mathLevel("frac-simplify", "Simplifying fractions", "צמצום שברים", (h) => {
  h.many(36, () => {
    const d = h.ri(2, 10), n = h.ri(1, d - 1), k = h.ri(2, 5);
    if (gcd(n, d) !== 1) return;
    const N = n * k, D = d * k;
    h.add(T(`Simplify ${mx(`${N}/${D}`)}`, `צמצמו את ${mx(`${N}/${D}`)}`), fr(n, d), [fr(n + 1, d), fr(n, d + 1), fr(N, d), fr(n, D)]);
  });
});

mathLevel("frac-equal", "Equal fractions", "שברים שווים", (h) => {
  h.many(36, () => {
    const d = h.ri(2, 9), n = h.ri(1, d - 1), k = h.ri(2, 6);
    if (h.R() < 0.5) h.add(mx(`${n}/${d} = ?/${d * k}`), n * k, [n + k, n * k + 1, d * k - n, n * (k + 1)]);
    else h.add(mx(`${n}/${d} = ${n * k}/?`), d * k, [d + k, d * k + 1, d * (k + 1), n * k + d]);
  });
});

mathLevel("frac-compare", "Comparing fractions", "השוואת שברים", (h) => {
  h.many(30, () => {
    const list = [];
    while (list.length < 4) {
      const d = h.ri(2, 10), n = h.ri(1, d - 1), s = fr(n, d);
      if (!list.some((f) => f.s === s || Math.abs(f.v - n / d) < 1e-9)) list.push({ s, v: n / d });
    }
    const biggest = h.R() < 0.6;
    const sorted = [...list].sort((p, q) => q.v - p.v);
    const right = biggest ? sorted[0] : sorted[sorted.length - 1];
    h.add(T(biggest ? "Which fraction is the biggest?" : "Which fraction is the smallest?", biggest ? "איזה שבר הכי גדול?" : "איזה שבר הכי קטן?"), right.s, list.filter((f) => f !== right).map((f) => f.s));
  });
});

mathLevel("frac-add-same", "Fractions: adding (same bottom)", "שברים: חיבור וחיסור (אותו מכנה)", (h) => {
  h.many(36, () => {
    const d = h.ri(3, 12), a = h.ri(1, d - 2), b = h.ri(1, d - a - 1);
    if (h.R() < 0.6) h.add(eq(`${a}/${d} + ${b}/${d}`), fr(a + b, d), [fr(a + b, 2 * d), fr(a * b, d), fr(Math.abs(a - b) || a + b + 1, d)]);
    else { const top = a + b; h.add(eq(`${top}/${d} − ${a}/${d}`), fr(b, d), [fr(top + a, d), fr(b, 0 + d * 2), fr(b + 1, d)]); }
  });
});

mathLevel("frac-add", "Fractions: adding (different bottoms)", "שברים: חיבור וחיסור (מכנים שונים)", (h) => {
  h.many(36, () => {
    const b = h.ri(2, 6), d = h.ri(2, 8), a = h.ri(1, b - 1), c = h.ri(1, d - 1);
    if (b === d) return;
    const plus = h.R() < 0.6;
    const top = plus ? a * d + c * b : a * d - c * b;
    if (!plus && top <= 0) return;
    const sign = plus ? "+" : "−";
    h.add(eq(`${a}/${b} ${sign} ${c}/${d}`), fr(top, b * d), [fr(plus ? a + c : Math.abs(a - c), plus ? b + d : Math.abs(b - d) || b + d), fr(plus ? a + c : a * d, b * d), fr(top + 1, b * d)]);
  });
});

mathLevel("frac-mul", "Fractions: times and dividing", "שברים: כפל וחילוק", (h) => {
  h.many(40, () => {
    const b = h.ri(2, 9), d = h.ri(2, 9), a = h.ri(1, b - 1), c = h.ri(1, d - 1); // (no 3/3: only real fractions)
    if (h.R() < 0.55) h.add(eq(`${a}/${b} × ${c}/${d}`), fr(a * c, b * d), [fr(a * d, b * c), fr(a + c, b + d), fr(a * c, b + d)]);
    else h.add(eq(`${a}/${b} ÷ ${c}/${d}`), fr(a * d, b * c), [fr(a * c, b * d), fr(b * c, a * d), fr(a, b * d)]);
  });
});

mathLevel("mixed", "Mixed numbers", "מספרים מעורבים", (h) => {
  h.many(36, () => {
    const d = h.ri(2, 9), w = h.ri(1, 5), r = h.ri(1, d - 1);
    if (gcd(r, d) !== 1) return;
    const n = w * d + r;
    if (h.R() < 0.5) h.add(T(`${mx(`${n}/${d}`)} as a mixed number?`, `${mx(`${n}/${d}`)} כמספר מעורב?`), mixed(n, d), [mixed(n + d, d), r + 1 < d ? `${w} ${fr(r + 1, d)}` : r > 1 ? `${w} ${fr(r - 1, d)}` : undefined, `${r} ${fr(w < d ? w : 1, d)}`, w > 1 ? mixed(n - d, d) : `${w + 2} ${fr(r, d)}`]);
    else h.add(T(`${mx(`${w} ${r}/${d}`)} as a fraction?`, `${mx(`${w} ${r}/${d}`)} כשבר?`), fr(n, d), [fr(w * r + d, d), fr(w + r, d), fr(w * d + r, d * w)]);
  });
});

mathLevel("dec-add", "Decimals: adding and taking away", "מספרים עשרוניים: חיבור וחיסור", (h) => {
  h.many(36, () => {
    const a = h.ri(1, 9) / 10, b = h.ri(11, 95) / 100;
    if (h.R() < 0.5) h.add(eq(`${num(a)} + ${num(b)}`), a + b, [Math.round(a * 100 + b * 100 / 10) / 100 === a + b ? a + b + 0.1 : (a * 10 + b * 100) / 100, a + b + 0.1, a * 10 + b]);
    else { const big = h.ri(15, 95) / 10, small = h.ri(1, 9) / 10; if (small >= big) return; h.add(eq(`${num(big)} − ${num(small)}`), big - small, [big - small + 1, big + small, big - small - 0.1 > 0 ? big - small - 0.1 : big - small + 0.2]); }
  });
});

mathLevel("dec-mul", "Decimals: times and dividing", "מספרים עשרוניים: כפל וחילוק", (h) => {
  h.many(36, () => {
    const a = h.ri(1, 9), b = h.ri(1, 9), kind = h.ri(0, 2);
    if (kind === 0) h.add(eq(`${num(a / 10)} × ${num(b / 10)}`), a * b / 100, [a * b / 10, a * b / 1000, (a + b) / 10]);
    else if (kind === 1) h.add(eq(`${num(a / 10)} × ${b}`), a * b / 10, [a * b, a * b / 100, a / 10 + b]);
    else h.add(eq(`${num(a * b / 10)} ÷ ${num(b / 10)}`), a, [a / 10, a * 10, a * b / 100]);
  });
});

mathLevel("convert", "Fractions, decimals and percent", "שברים, עשרוניים ואחוזים", (h) => {
  const pairs = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [3, 20], [1, 25], [1, 8], [3, 8]];
  for (const [n, d] of pairs) {
    const dec = n / d, pct = num(dec * 100) + "%";
    h.add(T(`${mx(`${n}/${d}`)} as a decimal?`, `${mx(`${n}/${d}`)} כמספר עשרוני?`), dec, [n / 10 === dec ? dec * 10 : n / 10, d / 100 === dec ? 0.9 : d / 100, dec * 10]);
    h.add(T(`${mx(`${n}/${d}`)} as a percent?`, `${mx(`${n}/${d}`)} באחוזים?`), pct, [`${n * 10}%`, `${num(dec)}%`, `${d}%`].filter((s) => s !== pct));
    h.add(T(`${pct} as a decimal?`, `${mx(pct)} כמספר עשרוני?`), dec, [dec * 10, dec / 10, dec * 100]);
  }
});

mathLevel("percent", "Percent of a number", "אחוזים ממספר", (h) => {
  h.many(40, () => {
    const p = h.pick([10, 20, 25, 50, 75, 5, 30, 40, 60, 15]), base = h.pick([20, 40, 60, 80, 100, 120, 200, 300, 400, 500]);
    const right = p * base / 100;
    if (!Number.isInteger(right)) return;
    h.add(T(`${mx(`${p}%`)} of ${base}?`, `${mx(`${p}%`)} מ-${base}?`), right, [right * 2, base - right, p, right / 2]);
  });
});

mathLevel("wp-percent", "Word problems: percent", "בעיות מילוליות: אחוזים", (h) => {
  h.many(36, () => {
    const kind = h.ri(0, 3);
    if (kind === 0) { const price = h.pick([20, 40, 60, 80, 100, 120, 200]), off = h.pick([10, 25, 50, 20]); const now = price - price * off / 100; if (!Number.isInteger(now)) return; h.add(T(`A ${money(price)} shirt is ${off}% off. The new price?`, `חולצה ב-${money(price)} בהנחה של ${mx(`${off}%`)}. מה המחיר החדש?`), now, [price - off, price * off / 100, price + price * off / 100]); }
    else if (kind === 1) { const total = h.pick([20, 25, 40, 50]), part = h.ri(1, total - 1), pct = part * 100 / total; if (!Number.isInteger(pct)) return; h.add(T(`${part} of ${total} answers are right. What percent?`, `${part} מתוך ${total} תשובות נכונות. כמה אחוזים זה?`), `${pct}%`, [`${part}%`, `${100 - pct}%`, `${pct + 10}%`]); }
    else if (kind === 2) { const price = h.pick([50, 80, 100, 150, 200, 300]), up = h.pick([10, 20, 50]); h.add(T(`A ${money(price)} price goes up ${up}%. The new price?`, `מחיר של ${money(price)} עלה ב-${mx(`${up}%`)}. מה המחיר החדש?`), price + price * up / 100, [price + up, price * up / 100, price - price * up / 100]); }
    else { const kids = h.pick([20, 30, 40, 50]), p = h.pick([10, 20, 30, 40, 50]); h.add(T(`${p}% of ${kids} kids walk to school. How many kids?`, `${mx(`${p}%`)} מתוך ${kids} ילדים הולכים ברגל. כמה ילדים?`), kids * p / 100, [p, kids - kids * p / 100, kids * p / 10]); }
  });
});

mathLevel("powers", "Powers", "חזקות", (h) => {
  const list = [[2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [4, 2], [4, 3], [5, 2], [5, 3], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [10, 3], [10, 4], [11, 2], [12, 2], [1, 7], [7, 0], [5, 0]];
  for (const [b, e] of list) h.add(eq(`${b}${sup(e)}`), b ** e, [b * e, b + e, b ** (e + 1), e === 0 ? 0 : b ** (e - 1)]);
  for (const [b, e] of [[-2, 2], [-2, 3], [-3, 2], [-1, 5], [-5, 2]]) h.add(eq(`(${num(b)})${sup(e)}`), b ** e, [-(b ** e), b * e, Math.abs(b) * e]);
});

mathLevel("roots", "Square roots", "שורשים", (h) => {
  for (let n = 1; n <= 15; n++) h.add(eq(`√${n * n}`), n, [n * n / 2, n + 1, n - 1, n * 2]);
  for (const n of [2, 3, 4, 5]) h.add(eq(`∛${n ** 3}`), n, [n ** 3 / 3, n + 1, n * n]);
  for (const n of [2, 3, 5]) h.add(T(`√${n * n * 100}?`, `${mx(`√${n * n * 100}`)}?`), n * 10, [n * 100, n, n * n * 10]);
});

mathLevel("exp-rules", "Rules of powers", "חוקי חזקות", (h) => {
  h.many(40, () => {
    const b = h.ri(2, 7), m = h.ri(2, 6), n = h.ri(2, 5), kind = h.ri(0, 4);
    if (kind === 0) h.add(eq(`${b}${sup(m)} × ${b}${sup(n)}`), powStr(b, m + n), [powStr(b, m * n), powStr(b * b, m + n), powStr(b, Math.abs(m - n) || 1), powStr(b * 2, m + n)]);
    else if (kind === 1) { if (m <= n) return; h.add(eq(`${b}${sup(m)} ÷ ${b}${sup(n)}`), powStr(b, m - n), [powStr(b, m + n), "1", powStr(b, m * n), m - n, powStr(b, m - n + 1)]); }
    else if (kind === 2) h.add(eq(`(${b}${sup(m)})${sup(n)}`), `${b}${sup(m * n)}`, [`${b}${sup(m + n)}`, `${b * n}${sup(m)}`, `${b}${sup(m ** n)}`]);
    else if (kind === 3) { const e = h.ri(1, 3); h.add(eq(`${b}${sup(-e)}`), fr(1, b ** e), [num(-(b ** e)), fr(-1, b ** e), num(-b * e), b ** e]); }
    else h.add(eq(`${b}${sup(m)} × ${b}${sup(-m)}`), 1, [0, `${b}${sup(m * 2)}`, `${b}${sup(-m * m)}`]);
  });
});

mathLevel("sci", "Scientific notation", "כתיב מדעי", (h) => {
  h.many(36, () => {
    const a = h.ri(11, 99) / 10, e = h.ri(2, 6), small = h.R() < 0.35;
    const exp = small ? -h.ri(2, 4) : e;
    const value = Math.round(a * 10 ** exp * 1e8) / 1e8;
    const right = `${num(a)} × 10${sup(exp)}`;
    if (h.R() < 0.6) h.add(T(`${num(value)} in scientific notation?`, `${mx(num(value))} בכתיב מדעי?`), right, [`${num(a)} × 10${sup(exp + 1)}`, `${num(a)} × 10${sup(-exp)}`, `${num(a)} × 10${sup(exp - 1)}`, `${num(a * 10)} × 10${sup(exp)}`]);
    else h.add(eq(right), value, [value * 10, value / 10, a * exp]);
  });
});

mathLevel("ratio", "Ratios", "יחס", (h) => {
  h.many(36, () => {
    const a = h.ri(1, 6), b = h.ri(2, 7), k = h.ri(2, 6);
    if (a === b || gcd(a, b) !== 1) return;
    const kind = h.ri(0, 2);
    if (kind === 0) h.add(T(`Simplify the ratio ${mx(`${a * k}:${b * k}`)}`, `צמצמו את היחס ${mx(`${a * k}:${b * k}`)}`), `${a}:${b}`, [`${b}:${a}`, `${a * k}:${b}`, `${a + 1}:${b + 1}`]);
    else if (kind === 1) { const total = (a + b) * k; h.add(T(`Split ${total} in the ratio ${mx(`${a}:${b}`)}. The bigger part?`, `מחלקים ${total} ביחס ${mx(`${a}:${b}`)}. מה החלק הגדול?`), Math.max(a, b) * k, [Math.min(a, b) * k, total / 2, Math.max(a, b) * (k + 1)]); }
    else h.add(T(`Boys to girls is ${mx(`${a}:${b}`)}. ${a * k} boys. How many girls?`, `היחס בין בנים לבנות ${mx(`${a}:${b}`)}. יש ${a * k} בנים. כמה בנות?`), b * k, [a * k + b, b * (k + 1), a * k]);
  });
});

mathLevel("wp-rate", "Word problems: speed and price", "בעיות מילוליות: מהירות ומחיר", (h) => {
  h.many(36, () => {
    const kind = h.ri(0, 3);
    if (kind === 0) { const t = h.ri(2, 5), v = h.pick([20, 30, 40, 50, 60, 80]); h.add(T(`${v * t} km in ${t} hours. How many km per hour?`, `${v * t} ק"מ ב-${t} שעות. כמה קמ"ש?`), v, [v * t + t, v + t, v * 2]); }
    else if (kind === 1) { const t = h.ri(2, 6), v = h.ri(3, 9); h.add(T(`Walk ${v} km an hour for ${t} hours. How far?`, `הולכים ${v} ק"מ בשעה במשך ${t} שעות. כמה ק"מ?`), v * t, [v + t, v * (t + 1), v * t - v]); }
    else if (kind === 2) { const n = h.ri(2, 5), p = h.ri(2, 6), m = h.ri(6, 12); h.add(T(`${n} apples cost ${money(n * p)}. How much for ${m}?`, `${n} תפוחים עולים ${money(n * p)}. כמה עולים ${m}?`), m * p, [m * n * p, m + p, (m - 1) * p]); }
    else { const r = h.ri(4, 12), t = h.ri(3, 9); h.add(T(`A tap fills ${r} liters a minute. Minutes for ${r * t} liters?`, `ברז ממלא ${r} ליטר בדקה. כמה דקות ל-${r * t} ליטר?`), t, [r * t - r, t + 1, r]); }
  });
});

mathLevel("stats", "Mean, median, mode and range", "ממוצע, חציון, שכיח וטווח", (h) => {
  h.many(40, () => {
    const n = h.pick([3, 5]), list = [];
    for (let i = 0; i < n; i++) list.push(h.ri(1, 15));
    const sorted = [...list].sort((a, b) => a - b), sum = list.reduce((a, b) => a + b, 0);
    const shown = mx(list.join(", "));
    const kind = h.ri(0, 3);
    if (kind === 0) { if (sum % n) return; h.add(T(`The mean of ${shown}?`, `הממוצע של ${shown}?`), sum / n, [sorted[(n - 1) / 2] === sum / n ? sum : sorted[(n - 1) / 2], sum, sorted[n - 1] - sorted[0]]); }
    else if (kind === 1) { const med = sorted[(n - 1) / 2]; h.add(T(`The median of ${shown}?`, `החציון של ${shown}?`), med, [list[(n - 1) / 2], Math.round(sum / n), sorted[n - 1] - sorted[0]].filter((v) => v !== med)); }
    else if (kind === 2) { const range = sorted[n - 1] - sorted[0]; h.add(T(`The range of ${shown}?`, `הטווח של ${shown}?`), range, [sorted[n - 1], sorted[0], sum]); }
    else { const m = h.ri(2, 12), other = [h.ri(1, 15), h.ri(1, 15)].filter((v) => v !== m); if (other.length < 2 || other[0] === other[1]) return; const set = [m, other[0], m, other[1]].sort(() => h.R() - 0.5); h.add(T(`The mode of ${mx(set.join(", "))}?`, `השכיח של ${mx(set.join(", "))}?`), m, [other[0], other[1], Math.round((m * 2 + other[0] + other[1]) / 4)]); }
  });
});
mathCheckpoint();

// =====================================================================================================
// PART 4: SHAPES (with a picture at the side: math-pic.js)
// =====================================================================================================

mathLevel("angles", "Angles", "זוויות", (h) => {
  h.many(16, () => {
    const a = h.ri(4, 16) * 10;
    h.add(T("The missing angle?", "מה הזווית החסרה?"), `${180 - a}°`, [`${a}°`, `${360 - a}°`, `${190 - a}°`, `${170 - a}°`], { pic: { kind: "lineAngle", a } });
  });
  h.many(20, () => {
    const a = h.ri(3, 9) * 10, b = h.ri(3, 9) * 10;
    if (a + b >= 170) return;
    const c = 180 - a - b;
    h.add(T("The missing angle of the triangle?", "מה הזווית החסרה במשולש?"), `${c}°`, [`${360 - a - b}°`, `${a + b}°`, `${c + 10}°`, `${c - 10}°`], { pic: { kind: "triAngles", a, b } });
  });
  h.add(T("How many degrees in a right angle?", "כמה מעלות בזווית ישרה?"), "90°", ["180°", "45°", "100°"]);
  h.add(T("How many degrees all the way round?", "כמה מעלות בסיבוב שלם?"), "360°", ["180°", "100°", "400°"]);
  h.add(T("The angles of a triangle add up to?", "סכום הזוויות במשולש?"), "180°", ["360°", "90°", "270°"]);
  h.add(T("The angles of a square add up to?", "סכום הזוויות בריבוע?"), "360°", ["180°", "400°", "270°"]);
});

mathLevel("area", "Area and perimeter", "שטח והיקף", (h) => {
  h.many(40, () => {
    const w = h.ri(2, 10), l = h.ri(2, 10), kind = h.ri(0, 3);
    if (kind === 0) h.add(T("The area of the rectangle?", "מה שטח המלבן?"), w * l, [2 * (w + l), w + l, w * l + w], { pic: { kind: "rect", w: l, h: w } });
    else if (kind === 1) h.add(T("The perimeter of the rectangle?", "מה היקף המלבן?"), 2 * (w + l), [w * l, w + l, 2 * w + l], { pic: { kind: "rect", w: l, h: w } });
    else if (kind === 2) h.add(T(`Area ${w * l}. The missing side?`, `השטח ${w * l}. מה הצלע החסרה?`), w, [w * l - l, l, w + 1], { pic: { kind: "rect", w: l, h: "?", realH: w } });
    else h.add(T("The area of the square?", "מה שטח הריבוע?"), w * w, [4 * w, 2 * w, w * w + w], { pic: { kind: "rect", w, h: w } });
  });
});

mathLevel("tri-area", "Area of a triangle", "שטח משולש", (h) => {
  h.many(32, () => {
    const b = h.ri(2, 10), ht = h.ri(2, 10);
    if ((b * ht) % 2) return;
    h.add(T("The area of the triangle?", "מה שטח המשולש?"), b * ht / 2, [b * ht, b + ht, b * ht / 4 === Math.floor(b * ht / 4) ? b * ht / 4 : b * ht + 2], { pic: { kind: "tri", b, h: ht } });
  });
});

mathLevel("pythagoras", "Pythagoras", "משפט פיתגורס", (h) => {
  const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [12, 16, 20], [15, 20, 25], [30, 40, 50]]; // (v 2026-12-22g: only ones you can do in your head: 3-4-5 made bigger, and 5-12-13)
  for (const [a, b, c] of triples) {
    h.add(T("The longest side (hypotenuse)?", "מה אורך היתר?"), c, [a + b, c + 1, b + 1 === c ? c + 2 : b + 1], { pic: { kind: "right", a, b, c: "?" } });
    h.add(T("The missing side?", "מה אורך הצלע החסרה?"), a, [c - b === a ? c + b : c - b, a + 1, b], { pic: { kind: "right", a: "?", b, c } });
  }
});

mathLevel("circle", "Circles", "מעגל ועיגול", (h) => {
  for (let r = 1; r <= 10; r++) {
    h.add(T("The area of the circle?", "מה שטח העיגול?"), piStr(r * r), [piStr(2 * r), piStr(r), piStr(r * r * 2), piStr(r * r + 1)], { pic: { kind: "circle", r, label: `r = ${r}` } });
    h.add(T("The circumference of the circle?", "מה היקף המעגל?"), piStr(2 * r), [piStr(r * r), piStr(r), piStr(4 * r), piStr(2 * r + 1)], { pic: { kind: "circle", r, label: `d = ${2 * r}`, d: true } });
  }
});

mathLevel("volume", "Volume", "נפח", (h) => {
  h.many(28, () => {
    const l = h.ri(2, 5), w = h.ri(2, 5), ht = h.ri(2, 5); // (v 2026-12-22g: was up to 8 × 6 × 6)
    h.add(T("The volume of the box?", "מה נפח התיבה?"), l * w * ht, [l + w + ht, l * w + ht, 2 * (l * w + w * ht + l * ht)], { pic: { kind: "box", l, w, h: ht } });
  });
  for (let s = 2; s <= 5; s++) h.add(T(`A cube with side ${s}. Its volume?`, `קובייה שצלעה ${s}. מה הנפח?`), s ** 3, [s * s, 3 * s, 6 * s * s]);
});

mathLevel("coords", "Points on a grid", "נקודות במערכת צירים", (h) => {
  h.many(36, () => {
    const x = h.nz(-5, 5), y = h.nz(-5, 5);
    if (x === y) return;
    if (h.R() < 0.7) h.add(T("The point's coordinates?", "מה שיעורי הנקודה?"), pt(x, y), [pt(y, x), pt(-x, y), pt(x, -y)], { pic: { kind: "point", x, y } });
    else { const quad = x > 0 ? (y > 0 ? 1 : 4) : (y > 0 ? 2 : 3); h.add(T(`Which quadrant is ${mx(pt(x, y))} in?`, `באיזה רביע הנקודה ${mx(pt(x, y))}?`), quad, [1, 2, 3, 4].filter((q) => q !== quad)); }
  });
});
mathCheckpoint();

// =====================================================================================================
// PART 5: ALGEBRA
// =====================================================================================================

mathLevel("eval", "Putting in a number", "הצבה בביטוי", (h) => {
  h.many(40, () => {
    const a = h.ri(2, 9), b = h.ri(1, 9), x = h.ri(1, 9), kind = h.ri(0, 3);
    const given = T(`If x = ${x}`, `אם ${mx(`x = ${x}`)}`);
    if (kind === 0) h.add(T(`${given}, ${eq(`${a}x + ${b}`)}`, `${given}, ${eq(`${a}x + ${b}`)}`), a * x + b, [Number(`${a}${x}`) + b, a + x + b, a * (x + b)]);
    else if (kind === 1) h.add(`${given}, ${eq(`${a}x − ${b}`)}`, a * x - b, [Number(`${a}${x}`) - b, a * x + b, a * (x - b)]);
    else if (kind === 2) h.add(`${given}, ${eq(`x² + ${b}`)}`, x * x + b, [2 * x + b, x + b, (x + b) ** 2]);
    else h.add(`${given}, ${eq(`${a}(x + ${b})`)}`, a * (x + b), [a * x + b, a + x + b, a * x * b]);
  });
});

mathLevel("like-terms", "Like terms", "כינוס איברים", (h) => {
  h.many(40, () => {
    const a = h.ri(2, 9), b = h.ri(1, 9), c = h.ri(1, 9), kind = h.ri(0, 3);
    const simplify = (e) => T(`Simplify: ${mx(e)}`, `פשטו: ${mx(e)}`);
    if (kind === 0) h.add(simplify(`${a}x + ${b}x`), `${a + b}x`, [`${a + b}x²`, `${a * b}x`, a + b]);
    else if (kind === 1) { if (a <= b) return; h.add(simplify(`${a}x − ${b}x`), terms([[a - b, "x"]]), [`${a - b}`, `${a + b}x`, `${a - b}x²`]); }
    else if (kind === 2) h.add(simplify(`${a}x + ${c} + ${b}x`), lin(a + b, c), [`${a + b + c}x`, lin(a + c, b), lin(a + b, c + b)]);
    else h.add(simplify(`${a}x + ${b}y + ${c}x`), terms([[a + c, "x"], [b, "y"]]), [`${a + b + c}xy`, terms([[a + b, "x"], [c, "y"]]), terms([[a + c, "x"], [b, "x"]]) === terms([[a + c + b, "x"]]) ? `${a + b + c}x` : `${a + c}x`]);
  });
});

mathLevel("eq1", "Equations: one step", "משוואות: צעד אחד", (h) => {
  h.many(40, () => {
    const x = h.ri(2, 10), a = h.ri(2, 9), kind = h.ri(0, 3); // (v 2026-12-22g: was up to 15: 9x = 135)
    const solve = (e) => T(`Solve: ${mx(e)}`, `פתרו: ${mx(e)}`);
    if (kind === 0) h.add(solve(`x + ${a} = ${x + a}`), `x = ${x}`, [`x = ${x + 2 * a}`, `x = ${x + 1}`, `x = ${a}`]);
    else if (kind === 1) h.add(solve(`x − ${a} = ${x - a}`), `x = ${x}`, [`x = ${num(x - 2 * a)}`, `x = ${x - 1}`, `x = ${a}`]);
    else if (kind === 2) h.add(solve(`${a}x = ${a * x}`), `x = ${x}`, [`x = ${a * x - a}`, `x = ${a * x * a}`, `x = ${x + 1}`]);
    else h.add(solve(`x ÷ ${a} = ${x}`), `x = ${a * x}`, [`x = ${x}`, `x = ${fr(x, a)}`, `x = ${a + x}`]);
  });
});

mathLevel("eq2", "Equations: two steps", "משוואות: שני צעדים", (h) => {
  h.many(40, () => {
    const x = h.ri(-6, 10), a = h.ri(2, 9), b = h.ri(1, 20), plus = h.R() < 0.6;
    const c = plus ? a * x + b : a * x - b;
    const shown = `${a}x ${plus ? "+" : "−"} ${b} = ${num(c)}`;
    const forgot = plus ? c - b : c + b;
    h.add(T(`Solve: ${mx(shown)}`, `פתרו: ${mx(shown)}`), `x = ${num(x)}`, [`x = ${num(forgot)}`, `x = ${fr(plus ? c + b : c - b, a)}`, `x = ${num(-x)}`, `x = ${num(x + 1)}`]);
  });
});

mathLevel("brackets", "Opening brackets", "פתיחת סוגריים", (h) => {
  h.many(40, () => {
    const a = h.nz(-6, 7), b = h.nz(-9, 9);
    if (a === 1) return;
    const e = `${a < 0 ? num(a) : a}(${lin(1, b)})`;
    h.add(T(`Open the brackets: ${mx(e)}`, `פתחו סוגריים: ${mx(e)}`), lin(a, a * b), [lin(a, b), lin(a, -a * b), lin(1, a * b)]);
  });
});

mathLevel("eq-both", "Equations: x on both sides", "משוואות: x בשני האגפים", (h) => {
  h.many(40, () => {
    const x = h.ri(-5, 10), a = h.ri(3, 9), c = h.ri(1, a - 1), b = h.ri(-12, 12), d = (a - c) * x + b;
    if (b === 0 || d === 0) return;
    const shown = `${lin(a, b)} = ${lin(c, d)}`;
    h.add(T(`Solve: ${mx(shown)}`, `פתרו: ${mx(shown)}`), `x = ${num(x)}`, [`x = ${num(-x)}`, `x = ${fr(d + b, a - c)}`, `x = ${fr(d - b, a + c)}`, `x = ${num(x + 1)}`]);
  });
  h.many(16, () => {
    const x = h.ri(1, 9), a = h.ri(2, 5), b = h.ri(1, 6), c = h.ri(2, 4);
    const right = a * (x - b) - c * x;
    if (a === c) return;
    const shown = `${a}(x − ${b}) = ${lin(c, right)}`;
    h.add(T(`Solve: ${mx(shown)}`, `פתרו: ${mx(shown)}`), `x = ${x}`, [`x = ${num(-x)}`, `x = ${x + b}`, `x = ${fr(right + b, a - c)}`]);
  });
});

mathLevel("wp-eq", "Word problems: equations", "בעיות מילוליות: משוואות", (h) => {
  h.many(40, () => {
    const n = h.ri(2, 10), a = h.ri(2, 9), kind = h.ri(0, 4);
    if (kind === 0) h.add(T(`A number plus ${a} is ${n + a}. The number?`, `מספר ועוד ${a} שווה ${n + a}. מהו המספר?`), n, [n + 2 * a, a, n + 1]);
    else if (kind === 1) h.add(T(`${a} times a number is ${a * n}. The number?`, `פי ${a} ממספר הוא ${a * n}. מהו המספר?`), n, [a * n - a, a * n * a, n + a]);
    else if (kind === 2) h.add(T(`A number times ${a}, minus ${n}, is ${a * n - n}. The number?`, `מספר כפול ${a}, פחות ${n}, שווה ${a * n - n}. מהו המספר?`), n, [a * n - 2 * n, n + 1, a]);
    else if (kind === 3) h.add(T(`Half of a number is ${n}. The number?`, `חצי ממספר הוא ${n}. מהו המספר?`), 2 * n, [n / 2, n + 2, n]);
    else { const d = h.ri(1, 8), small = n, sum = 2 * small + d; h.add(T(`Two numbers: sum ${sum}, difference ${d}. The smaller?`, `שני מספרים: הסכום ${sum} וההפרש ${d}. מהו הקטן?`), small, [small + d, sum - d, (sum + d) / 2 === small + d ? small + 1 : (sum + d) / 2]); }
  });
});

mathLevel("ineq", "Inequalities", "אי־שוויונים", (h) => {
  h.many(40, () => {
    const x = h.ri(-6, 9), b = h.ri(1, 12), a = h.pick([2, 3, 4, 5, -2, -3, -4]), sign = h.pick([">", "<"]);
    const c = a * x + b, flip = { ">": "<", "<": ">" }[sign];
    const shown = `${lin(a, b)} ${sign} ${num(c)}`;
    const rightSign = a < 0 ? flip : sign; // (times or divided by a negative: the sign turns round)
    h.add(T(`Solve: ${mx(shown)}`, `פתרו: ${mx(shown)}`), `x ${rightSign} ${num(x)}`, [`x ${rightSign === ">" ? "<" : ">"} ${num(x)}`, `x ${rightSign} ${num(-x)}`, `x ${rightSign} ${num(x + 1)}`]);
  });
});

mathLevel("formulas", "Using formulas", "שימוש בנוסחאות", (h) => {
  h.many(36, () => {
    const kind = h.ri(0, 4);
    if (kind === 0) { const a = h.ri(2, 10), b = h.ri(2, 10); h.add(T(`P = 2(a + b), a = ${a}, b = ${b}. P = ?`, `${mx("P = 2(a + b)")}, ${mx(`a = ${a}`)}, ${mx(`b = ${b}`)}. כמה P?`), 2 * (a + b), [2 * a + b, a * b, a + b]); }
    else if (kind === 1) { const v = h.pick([40, 50, 60, 80, 90]), t = h.ri(2, 5); h.add(T(`d = v × t, v = ${v}, t = ${t}. d = ?`, `${mx("d = v × t")}, ${mx(`v = ${v}`)}, ${mx(`t = ${t}`)}. כמה d?`), v * t, [v + t, v / t, v * t * 2]); }
    else if (kind === 2) { const c = h.pick([0, 10, 20, 30, 40, 100]); h.add(T(`F = 1.8C + 32, C = ${c}. F = ?`, `${mx("F = 1.8C + 32")}, ${mx(`C = ${c}`)}. כמה F?`), 1.8 * c + 32, [1.8 * c, c + 32, 1.8 * (c + 32)]); }
    else if (kind === 3) { const b = h.ri(2, 10), ht = h.ri(2, 10); if ((b * ht) % 2) return; h.add(T(`A = bh ÷ 2, b = ${b}, h = ${ht}. A = ?`, `${mx("A = bh ÷ 2")}, ${mx(`b = ${b}`)}, ${mx(`h = ${ht}`)}. כמה A?`), b * ht / 2, [b * ht, b + ht, (b + ht) / 2 === b * ht / 2 ? b * ht + 1 : (b + ht) / 2]); }
    else { const m = h.ri(2, 6), x = h.ri(1, 6), b = h.ri(1, 9); h.add(T(`y = mx + b, m = ${m}, x = ${x}, b = ${b}. y = ?`, `${mx("y = mx + b")}, ${mx(`m = ${m}`)}, ${mx(`x = ${x}`)}, ${mx(`b = ${b}`)}. כמה y?`), m * x + b, [m * (x + b), m + x + b, m * x * b]); }
  });
});

mathLevel("lines", "Straight lines: slope and y-intercept", "ישרים: שיפוע ונקודת חיתוך", (h) => {
  h.many(40, () => {
    const m = h.nz(-5, 5), b = h.ri(-9, 9), kind = h.ri(0, 3);
    const line = mx(`y = ${lin(m, b)}`);
    if (kind === 0) { const x = h.ri(-3, 5); h.add(T(`${line}. y when x = ${num(x)}?`, `${line}. כמה y כש-${mx(`x = ${num(x)}`)}?`), m * x + b, [m + x + b, m * x - b, m * (x + b)]); }
    else if (kind === 1) h.add(T(`The slope of ${line}?`, `מה השיפוע של ${line}?`), m, [b, -m, m + 1]);
    else if (kind === 2) h.add(T(`Where does ${line} cross the y-axis?`, `איפה ${line} חותך את ציר y?`), b, [m, -b, b + m]);
    else { if (b % m) return; h.add(T(`Where does ${line} cross the x-axis? x = ?`, `איפה ${line} חותך את ציר x? x = ?`), -b / m, [b / m, b, -b]); }
  });
});

mathLevel("slope", "Slope from two points", "שיפוע משתי נקודות", (h) => {
  h.many(36, () => {
    const x1 = h.ri(-4, 4), y1 = h.ri(-5, 5), dx = h.nz(-4, 5), m = h.pick([1, 2, 3, -1, -2, -3, 4, -4]);
    const x2 = x1 + dx, y2 = y1 + m * dx;
    if (Math.abs(y2) > 20) return;
    h.add(T(`The slope from ${mx(pt(x1, y1))} to ${mx(pt(x2, y2))}?`, `מה השיפוע בין ${mx(pt(x1, y1))} ל-${mx(pt(x2, y2))}?`), m, [fr(1, m), -m, m * dx === m ? m + 1 : m * dx]);
  });
});

mathLevel("graphs", "Reading a line's graph", "קריאת גרף של ישר", (h) => {
  h.many(40, () => {
    const m = h.pick([1, 2, 3, -1, -2, -3, 0.5, -0.5]), b = h.ri(-4, 4), kind = h.ri(0, 2);
    const pic = { kind: "line", m, b };
    const slope = m === 0.5 ? "1/2" : m === -0.5 ? `${MINUS}1/2` : num(m);
    if (kind === 0) h.add(T("The slope of the line?", "מה השיפוע של הישר?"), slope, [num(-m), m === 0.5 || m === -0.5 ? num(m * 4) : fr(1, m), num(b === m ? m + 1 : b)], { pic });
    else if (kind === 1) h.add(T("Where does the line cross the y-axis?", "איפה הישר חותך את ציר y?"), b, [-b, m * 2 === b ? b + 1 : m * 2, b + 1, b - 1], { pic });
    else { if (!Number.isInteger(m)) return; h.add(T("The equation of the line?", "מה משוואת הישר?"), `y = ${lin(m, b)}`, [`y = ${lin(-m, b)}`, `y = ${lin(m, -b)}`, `y = ${lin(b || m + 1, m)}`], { pic }); }
  });
});

mathLevel("systems", "Two equations together", "מערכת משוואות", (h) => {
  h.many(40, () => {
    const x = h.ri(-3, 9), y = h.ri(-3, 9), kind = h.ri(0, 1);
    if (x === y) return;
    if (kind === 0) {
      const s = x + y, d = x - y;
      h.add(T(`${mx(`x + y = ${num(s)}`)} and ${mx(`x − y = ${num(d)}`)}. x = ?`, `${mx(`x + y = ${num(s)}`)} וגם ${mx(`x − y = ${num(d)}`)}. כמה x?`), x, [y, s + d, s]);
    } else {
      const a = h.ri(2, 4), c = a * x + y;
      h.add(T(`${mx(`y = ${a}x`)} and ${mx(`x + y = ${num(x + a * x)}`)}. x = ?`, `${mx(`y = ${a}x`)} וגם ${mx(`x + y = ${num(x + a * x)}`)}. כמה x?`), x, [a * x, x + a * x, x + 1].filter((v) => v !== x), c === c ? undefined : undefined);
    }
  });
});

mathLevel("exp-var", "Powers with letters", "חזקות עם משתנים", (h) => {
  h.many(40, () => {
    const m = h.ri(2, 6), n = h.ri(2, 5), k = h.ri(2, 5), kind = h.ri(0, 4);
    const xp = (e) => (e === 1 ? "x" : `x${sup(e)}`); // (x¹ is just x)
    if (kind === 0) h.add(eq(`x${sup(m)} · x${sup(n)}`), xp(m + n), [xp(m * n), `2${xp(m + n)}`, xp(Math.abs(m - n) || 1), xp(m + n + 1)]);
    else if (kind === 1) h.add(eq(`(x${sup(m)})${sup(n)}`), xp(m * n), [xp(m + n), xp(m ** n), `${n}${xp(m)}`]);
    else if (kind === 2) { if (m <= n) return; h.add(eq(`x${sup(m)} ÷ x${sup(n)}`), xp(m - n), [xp(m + n), xp(m * n), "1", xp(m - n + 1)]); }
    else if (kind === 3) h.add(eq(`(${k}x)${sup(2)}`), `${k * k}x²`, [`${k}x²`, `${2 * k}x²`, `${k * k}x`]);
    else h.add(eq(`x${sup(-n)}`), `1/x${sup(n)}`, [`${MINUS}x${sup(n)}`, `${MINUS}1/x${sup(n)}`, `x${sup(n)}`]);
  });
});

mathLevel("binomials", "Multiplying brackets", "כפל סוגריים", (h) => {
  h.many(40, () => {
    const p = h.nz(-7, 7), q = h.nz(-7, 7);
    if (h.R() < 0.25) h.add(eq(`${fx(p)}²`), terms([[1, "x²"], [2 * p, "x"], [p * p, ""]]), [terms([[1, "x²"], [p * p, ""]]), terms([[1, "x²"], [p, "x"], [p * p, ""]]), terms([[1, "x²"], [2 * p, "x"], [2 * p, ""]])]);
    else h.add(eq(`${fx(p)}${fx(q)}`), terms([[1, "x²"], [p + q, "x"], [p * q, ""]]), [terms([[1, "x²"], [p * q, ""]]), terms([[1, "x²"], [p * q, "x"], [p + q, ""]]), terms([[1, "x²"], [-(p + q), "x"], [p * q, ""]])]);
  });
});

mathLevel("factor", "Factoring", "פירוק לגורמים", (h) => {
  h.many(40, () => {
    const p = h.nz(-7, 7), q = h.nz(-7, 7), kind = h.ri(0, 2);
    const pair = (a, b) => `${fx(Math.min(a, b))}${fx(Math.max(a, b))}`;
    if (kind === 0) { if (p === q) return; h.add(T(`Factor: ${mx(terms([[1, "x²"], [p + q, "x"], [p * q, ""]]))}`, `פרקו לגורמים: ${mx(terms([[1, "x²"], [p + q, "x"], [p * q, ""]]))}`), pair(p, q), [pair(-p, -q), pair(p, -q), pair(p * q, 1)]); }
    else if (kind === 1) { const a = Math.abs(p); h.add(T(`Factor: ${mx(`x² − ${a * a}`)}`, `פרקו לגורמים: ${mx(`x² − ${a * a}`)}`), pair(-a, a), [`${fx(-a)}²`, `${fx(a)}²`, pair(-a * a, 1)]); }
    else { const k = h.ri(2, 9), b = h.nz(-9, 9); h.add(T(`Factor: ${mx(lin(k, k * b))}`, `פרקו לגורמים: ${mx(lin(k, k * b))}`), `${k}${fx(b)}`, [`${k}${fx(k * b)}`, `x${fx(k * b)}`, `${k}${fx(-b)}`]); }
  });
});

mathLevel("quadratic", "Quadratic equations", "משוואות ריבועיות", (h) => {
  h.many(40, () => {
    const p = h.nz(-8, 8), q = h.nz(-8, 8), kind = h.ri(0, 3);
    const roots = (a, b) => a === b ? `x = ${num(a)}` : `x = ${num(Math.min(a, b))}, ${num(Math.max(a, b))}`;
    const solve = (e) => T(`Solve: ${mx(e)}`, `פתרו: ${mx(e)}`);
    if (kind === 0) { const a = Math.abs(p); h.add(solve(`x² = ${a * a}`), `x = ±${a}`, [`x = ${a}`, `x = ${a * a / 2}`, `x = ±${a * a}`]); }
    else if (kind === 1) h.add(solve(`${fx(-p)}${fx(-q)} = 0`), roots(p, q), [roots(-p, -q), roots(p, -q), roots(-p, q)]);
    else if (kind === 2) { if (p === q) return; h.add(solve(`${terms([[1, "x²"], [-(p + q), "x"], [p * q, ""]])} = 0`), roots(p, q), [roots(-p, -q), roots(p * q, 1), roots(p + q, 0)]); }
    else { const k = Math.abs(p); h.add(solve(`x² ${p > 0 ? "−" : "+"} ${k}x = 0`), roots(0, p), [roots(0, -p), `x = ${num(p)}`, roots(1, p)]); }
  });
});

mathLevel("quad-more", "Parabolas and solutions", "פרבולות ומספר פתרונות", (h) => {
  h.many(40, () => {
    const kind = h.ri(0, 1);
    if (kind === 0) {
      const b = h.ri(-6, 6), c = h.ri(-9, 9), disc = b * b - 4 * c, count = disc > 0 ? 2 : disc === 0 ? 1 : 0;
      h.add(T(`How many solutions: ${mx(`${terms([[1, "x²"], [b, "x"], [c, ""]])} = 0`)}?`, `כמה פתרונות ל-${mx(`${terms([[1, "x²"], [b, "x"], [c, ""]])} = 0`)}?`), count, [0, 1, 2, 3].filter((v) => v !== count));
    } else {
      const p = h.nz(-5, 5), q = h.ri(-6, 6);
      const shown = `y = ${fx(-p)}²${q ? (q > 0 ? " + " : " − ") + Math.abs(q) : ""}`;
      h.add(T(`The vertex of ${mx(shown)}?`, `מה הקודקוד של ${mx(shown)}?`), pt(p, q), [pt(-p, q), pt(p, -q), pt(q, p)]);
    }
  });
});

mathLevel("radicals", "Simplifying roots", "פישוט שורשים", (h) => {
  const list = [[8, 2, 2], [12, 2, 3], [18, 3, 2], [20, 2, 5], [27, 3, 3], [28, 2, 7], [32, 4, 2], [45, 3, 5], [48, 4, 3], [50, 5, 2], [72, 6, 2], [75, 5, 3], [98, 7, 2], [200, 10, 2], [80, 4, 5], [63, 3, 7]];
  for (const [n, a, r] of list) h.add(eq(`√${n}`), `${a}√${r}`, [`${r}√${a}`, `${a * a}√${r}`, `${a + 1}√${r}`]);
  for (const [a, b] of [[2, 8], [3, 12], [2, 18], [5, 20], [3, 27]]) h.add(eq(`√${a} × √${b}`), Math.sqrt(a * b), [`√${a + b}`, a * b, Math.sqrt(a * b) + 1]);
});

mathLevel("abs", "Absolute value", "ערך מוחלט", (h) => {
  h.many(36, () => {
    const a = h.nz(-12, 12), b = h.nz(-12, 12), kind = h.ri(0, 2);
    if (kind === 0) h.add(eq(`|${num(a)}|`), Math.abs(a), [-Math.abs(a), Math.abs(a) + 1, 0]);
    else if (kind === 1) h.add(eq(`|${num(a)} − ${nb(b)}|`), Math.abs(a - b), [Math.abs(a) - Math.abs(b), a - b < 0 ? a - b : -(a - b) || 1, Math.abs(a + b)]);
    else { const k = Math.abs(a), c = h.ri(-5, 5); const shown = c ? `|x ${c > 0 ? "−" : "+"} ${Math.abs(c)}| = ${k}` : `|x| = ${k}`; h.add(T(`Solve: ${mx(shown)}`, `פתרו: ${mx(shown)}`), c ? `x = ${num(Math.min(c - k, c + k))}, ${num(Math.max(c - k, c + k))}` : `x = ±${k}`, [c ? `x = ${num(c + k)}` : `x = ${k}`, c ? `x = ${num(Math.min(-c - k, -c + k))}, ${num(Math.max(-c - k, -c + k))}` : `x = ±${k * k}`, `x = ${num(k - c)}`]); }
  });
});
mathCheckpoint();

// =====================================================================================================
// PART 5B: BIGGER MULTIPLYING IN YOUR HEAD (v 2026-12-22g, Daniel: "multiplying is still hard… move most multiplying
// that's above 10's and random hard numbers to after algebra at least"). These 4 levels were in part 2.
// =====================================================================================================

// IN YOUR HEAD (v 2026-12-22e, Daniel: "some of the numbers it asks me to multiply are hard… everything is done
// in the head with this course… for kids it's gotta be much harder"). The 4 levels below only ask sums you can
// split in your head (34 × 3 = 90 + 12; 11 × 34 = 340 + 34; 207 × 3 = 600 + 21). The hard ones (87 × 9, 47 × 38,
// 489 × 8, 744 ÷ 8) moved to the last level of the course, "Big multiplying in your head" (mul-big).
// The 4 kinds of sum, so mul-big can make the hard ones the same way:
function mathMul2x1(h, a, b) {
  if (a % 10 === 0) return;
  const noCarry = Math.floor(a / 10) * b * 10 + ((a % 10) * b) % 10; // (forgot to carry)
  h.add(eq(`${a} × ${b}`), a * b, [noCarry, a * b + 10, a * b - b, a * b + b]);
}
function mathMul2x2(h, a, b) {
  if (a % 10 === 0 || b % 10 === 0) return;
  const forgot = a * (b % 10) + a * Math.floor(b / 10); // (forgot the 0 of the tens)
  h.add(eq(`${a} × ${b}`), a * b, [forgot, a * b + 10, a * b - a, a * b + 100]);
}
function mathMul3x1(h, a, b) { h.add(eq(`${a} × ${b}`), a * b, [a * b + 100, a * b - 10, a * b + b, a * b - b]); }
function mathDivide(h, d, q) { h.add(eq(`${d * q} ÷ ${d}`), q, [q + 1, q - 1, q + 10, q - 10]); }

mathLevel("mul-2x1", "2-digit times 1-digit", "דו־ספרתי כפול חד־ספרתי", (h) => {
  // (Times 2 to 5 only; answers up to about 150.)
  h.many(36, () => { const b = h.ri(2, 5); mathMul2x1(h, b <= 3 ? h.ri(12, 49) : h.ri(12, 29), b); });
});

mathLevel("mul-2x2", "2-digit times 2-digit", "דו־ספרתי כפול דו־ספרתי", (h) => {
  // (Only the friendly ones: 11 × anything, 12 to 15 × teens, 21 × teens, 25 × multiples of 4.)
  const pairs = [];
  for (let b = 12; b <= 45; b++) pairs.push([11, b]);
  for (let b = 12; b <= 19; b++) pairs.push([12, b]);
  for (let b = 11; b <= 15; b++) pairs.push([13, b], [14, b]);
  for (let b = 11; b <= 16; b++) pairs.push([15, b]);
  for (let b = 11; b <= 19; b++) pairs.push([21, b]);
  for (const b of [12, 16, 24, 28, 32, 36, 44]) pairs.push([25, b]);
  h.many(40, () => { const [x, y] = h.pick(pairs); if (h.R() < 0.5) mathMul2x2(h, x, y); else mathMul2x2(h, y, x); });
});

mathLevel("mul-3x1", "3-digit times 1-digit", "תלת־ספרתי כפול חד־ספרתי", (h) => {
  h.many(30, () => {
    const b = h.ri(2, 4), kind = h.ri(0, 2);
    let a;
    if (kind === 0) { const top = Math.floor(9 / b); a = h.ri(1, top) * 100 + h.ri(0, top) * 10 + h.ri(1, top); } // (no carrying: 312 × 3)
    else if (kind === 1) a = h.ri(1, 4) * 100 + h.ri(1, 9); // (hundreds and ones: 207 × 3)
    else a = h.pick([120, 125, 130, 140, 150, 160, 175, 225, 250]); // (friendly numbers: 125 × 4)
    mathMul3x1(h, a, b);
  });
});

mathLevel("div-long", "Dividing bigger numbers", "חילוק מספרים גדולים", (h) => {
  // (Divide by 2 to 5; numbers up to about 125: 84 ÷ 4, 78 ÷ 3.)
  h.many(36, () => {
    const d = h.ri(2, 5), q = d <= 3 ? h.ri(12, 40) : h.ri(11, 25);
    if (q % 10 === 0) return;
    mathDivide(h, d, q);
  });
});


mathCheckpoint();

// =====================================================================================================
// PART 6: CHANCE AND COUNTING
// =====================================================================================================

mathLevel("prob", "Chance (probability)", "הסתברות", (h) => {
  const die = [
    [T("A coin: the chance of heads?", "מטבע: מה הסיכוי לעץ?"), fr(1, 2), ["1", "1/3", "2"]],
    [T("A die: the chance of a 6?", "קובייה: מה הסיכוי לקבל 6?"), fr(1, 6), ["6", "1/5", "1/2"]],
    [T("A die: the chance of an even number?", "קובייה: מה הסיכוי למספר זוגי?"), fr(1, 2), ["1/6", "1/3", "2/3"]],
    [T("A die: the chance of more than 4?", "קובייה: מה הסיכוי ליותר מ-4?"), fr(1, 3), ["1/6", "1/2", "2/3"]],
    [T("A die: the chance of a 7?", "קובייה: מה הסיכוי לקבל 7?"), "0", ["1/7", "1/6", "1"]],
    [T("A die: the chance of less than 7?", "קובייה: מה הסיכוי לפחות מ-7?"), "1", ["6/7", "1/6", "0"]],
  ];
  for (const [q, a, w] of die) h.add(q, a, w);
  h.many(30, () => {
    const r = h.ri(1, 9), b = h.ri(1, 9), not = h.R() < 0.3;
    if (r === b) return;
    const [en, he] = not ? ["NOT red", "לא אדום"] : ["red", "אדום"];
    const right = not ? fr(b, r + b) : fr(r, r + b);
    h.add(T(`A bag: ${r} red, ${b} blue. The chance of ${en}?`, `בשקית ${r} אדומים ו-${b} כחולים. מה הסיכוי ל${he}?`), right, [fr(not ? b : r, not ? r : b), fr(not ? r : b, r + b), fr(1, r + b)]);
  });
});

mathLevel("prob-more", "More chance", "עוד הסתברות", (h) => {
  for (const p of [10, 20, 25, 30, 40, 45, 60, 75, 80, 90]) h.add(T(`The chance of rain is ${p}%. Of no rain?`, `הסיכוי לגשם ${mx(`${p}%`)}. מה הסיכוי שלא ירד גשם?`), `${100 - p}%`, [`${p}%`, `${100 - p + 10}%`, `${num(p / 100)}%`]);
  for (const [q, a, w] of [
    [T("Two coins: the chance of two heads?", "שני מטבעות: מה הסיכוי לשני עצים?"), "1/4", ["1/2", "2/4", "1/3"]],
    [T("Two coins: the chance of one head and one tail?", "שני מטבעות: מה הסיכוי לעץ אחד ופלי אחד?"), "1/2", ["1/4", "1/3", "3/4"]],
    [T("Two dice: the chance of a double 6?", "שתי קוביות: מה הסיכוי לשתי שישיות?"), "1/36", ["1/12", "1/6", "2/6"]],
    [T("Two dice: the chance the sum is 7?", "שתי קוביות: מה הסיכוי שהסכום 7?"), "1/6", ["1/36", "7/36", "1/12"]],
    [T("Two dice: the chance the sum is 2?", "שתי קוביות: מה הסיכוי שהסכום 2?"), "1/36", ["1/6", "1/18", "1/12"]],
    [T("Two dice: the chance the sum is 11?", "שתי קוביות: מה הסיכוי שהסכום 11?"), "1/18", ["1/36", "1/6", "11/36"]],
    [T("Three coins: the chance of three heads?", "שלושה מטבעות: מה הסיכוי לשלושה עצים?"), "1/8", ["1/6", "1/3", "3/8"]],
    [T("A die twice: the chance of 1, then 2?", "קובייה פעמיים: מה הסיכוי ל-1 ואז 2?"), "1/36", ["1/6", "2/6", "1/12"]],
    [T("An impossible event: its chance?", "מאורע בלתי אפשרי: מה הסיכוי?"), "0", ["1", "1/2", "−1"]],
    [T("A certain event: its chance?", "מאורע ודאי: מה הסיכוי?"), "1", ["0", "1/2", "100"]],
  ]) h.add(q, a, w);
  for (const [n, d] of [[1, 4], [1, 2], [3, 4], [1, 5], [2, 5], [1, 10]]) h.add(T(`A chance of ${mx(`${n}/${d}`)} in percent?`, `סיכוי של ${mx(`${n}/${d}`)} באחוזים?`), `${n * 100 / d}%`, [`${n * 10}%`, `${d}%`, `${100 - n * 100 / d}%`]);
});

mathLevel("counting", "Counting ways", "קומבינטוריקה", (h) => {
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  for (let s = 2; s <= 5; s++) for (let p = 2; p <= 5; p++) h.add(T(`${s} shirts and ${p} pants. How many outfits?`, `${s} חולצות ו-${p} מכנסיים. כמה שילובים?`), s * p, [s + p, s * p * 2, s ** p]);
  for (let n = 3; n <= 6; n++) h.add(T(`${n} books on a shelf. How many orders?`, `${n} ספרים על מדף. בכמה סדרים?`), fact(n), [n * n, n, fact(n - 1)]);
  for (let n = 4; n <= 8; n++) h.add(T(`${n} runners. Ways to get 1st and 2nd?`, `${n} רצים. כמה אפשרויות למקום 1 ו-2?`), n * (n - 1), [n * (n - 1) / 2, n * n, 2 * n]);
  for (let n = 4; n <= 8; n++) h.add(T(`Pick 2 of ${n} friends. How many pairs?`, `בוחרים 2 מתוך ${n} חברים. כמה זוגות?`), n * (n - 1) / 2, [n * (n - 1), 2 * n, n]);
  for (const [n, k] of [[2, 3], [3, 2], [4, 2], [10, 2], [10, 3], [2, 4]]) h.add(T(`A code of ${k} digits, each from ${n} options. How many codes?`, `קוד של ${k} ספרות, כל אחת מ-${n} אפשרויות. כמה קודים?`), n ** k, [n * k, k ** n === n ** k ? n * k + 1 : k ** n, n ** (k - 1)]);
  for (let n = 3; n <= 7; n++) h.add(eq(`${n}!`), fact(n), [n * (n - 1), fact(n - 1), n * n]);
});
mathCheckpoint();

// =====================================================================================================
// PART 7: TOWARD CALCULUS (precalculus)
// =====================================================================================================

mathLevel("functions", "Functions", "פונקציות", (h) => {
  h.many(40, () => {
    const a = h.ri(2, 5), b = h.nz(-6, 6), x = h.ri(-3, 5), kind = h.ri(0, 2);
    if (kind === 0) h.add(T(`f(x) = ${mx(lin(a, b))}. f(${num(x)}) = ?`, `${mx(`f(x) = ${lin(a, b)}`)}. כמה ${mx(`f(${num(x)})`)}?`), a * x + b, [a + x + b, a * x - b, a * (x + b)]);
    else if (kind === 1) h.add(T(`f(x) = ${mx(terms([[1, "x²"], [b, ""]]))}. f(${num(x)}) = ?`, `${mx(`f(x) = ${terms([[1, "x²"], [b, ""]])}`)}. כמה ${mx(`f(${num(x)})`)}?`), x * x + b, [2 * x + b, -(x * x) + b, x + b]);
    else { const c = h.ri(1, 5), y = h.ri(0, 3); const inner = y + c, outer = a * inner; h.add(T(`f(x) = ${a}x, g(x) = x + ${c}. f(g(${y})) = ?`, `${mx(`f(x) = ${a}x`)}, ${mx(`g(x) = x + ${c}`)}. כמה ${mx(`f(g(${y}))`)}?`), outer, [a * y + c, a * y, outer + c]); }
  });
});

mathLevel("inverse", "Inverse functions", "פונקציה הפוכה", (h) => {
  h.many(30, () => {
    const a = h.ri(2, 6), b = h.nz(-9, 9), x = h.ri(-3, 6), y = a * x + b;
    h.add(T(`f(x) = ${mx(lin(a, b))}. f⁻¹(${num(y)}) = ?`, `${mx(`f(x) = ${lin(a, b)}`)}. כמה ${mx(`f⁻¹(${num(y)})`)}?`), x, [a * y + b, y - b, fr(y + b, a)]);
  });
  for (let a = 2; a <= 6; a++) h.add(T(`f(x) = ${a}x. f⁻¹(x) = ?`, `${mx(`f(x) = ${a}x`)}. מהי ${mx("f⁻¹(x)")}?`), `x/${a}`, [`${a}x`, `x − ${a}`, `1/${a}x`]);
  for (let b = 2; b <= 9; b += 2) h.add(T(`f(x) = x + ${b}. f⁻¹(x) = ?`, `${mx(`f(x) = x + ${b}`)}. מהי ${mx("f⁻¹(x)")}?`), `x − ${b}`, [`x + ${b}`, `${b}x`, `x/${b}`]);
});

mathLevel("domain", "Allowed and not allowed", "תחום הגדרה", (h) => {
  for (let c = -6; c <= 9; c++) {
    if (c === 0) continue;
    const below = c > 0 ? `x − ${c}` : `x + ${-c}`;
    h.add(T(`Which x is not allowed in ${mx(`1/(${below})`)}?`, `איזה x אסור ב-${mx(`1/(${below})`)}?`), num(c), [num(-c), "0", num(c + 1)]);
    h.add(T(`The smallest x allowed in ${mx(`√(${below})`)}?`, `מה ה-x הכי קטן שמותר ב-${mx(`√(${below})`)}?`), num(c), [num(-c), "0", num(c * c)]);
  }
});

mathLevel("exponential", "Exponential growth", "פונקציה מעריכית", (h) => {
  for (const [b, e] of [[2, 3], [2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [5, 2], [5, 3], [10, 2], [10, 3], [4, 3]]) h.add(T(`${mx(`${b}ˣ = ${b ** e}`)}. x = ?`, `${mx(`${b}ˣ = ${b ** e}`)}. כמה x?`), e, [b ** e / b, e + 1, b * e === b ** e ? e - 1 : b * e]);
  h.add(T(`${mx("10ˣ = 0.01")}. x = ?`, `${mx("10ˣ = 0.01")}. כמה x?`), -2, [2, 0.2, -1]);
  h.add(T(`${mx("2ˣ = 1/8")}. x = ?`, `${mx("2ˣ = 1/8")}. כמה x?`), -3, [3, "1/3", -4]);
  for (const [start, times] of [[5, 2], [5, 3], [3, 4], [10, 3], [100, 2], [50, 3]]) h.add(T(`${start} doubles ${times} times. The result?`, `${start} מכפיל את עצמו ${times} פעמים. מה התוצאה?`), start * 2 ** times, [start * 2 * times, start + 2 * times, start * 2 ** (times + 1)]);
  for (const [p, r] of [[1000, 10], [200, 50], [500, 20], [100, 10]]) h.add(T(`${p} grows ${r}% a year. After 1 year?`, `${p} גדל ב-${mx(`${r}%`)} בשנה. כמה אחרי שנה?`), p + p * r / 100, [p + r, p * r / 100, p * 2]);
  for (const [p, r] of [[100, 10], [1000, 50]]) h.add(T(`${p} grows ${r}% a year. After 2 years?`, `${p} גדל ב-${mx(`${r}%`)} בשנה. כמה אחרי שנתיים?`), Math.round(p * (1 + r / 100) ** 2), [p + 2 * p * r / 100, p * 2, Math.round(p * (1 + r / 100))]);
});

mathLevel("logs", "Logarithms", "לוגריתמים", (h) => {
  for (const [b, e] of [[2, 3], [2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [5, 2], [5, 3], [4, 2], [4, 3], [10, 2], [10, 3], [10, 4], [6, 2], [7, 2]]) h.add(eq(`log${sub(b)} ${b ** e}`), e, [b ** e / b, e + 1, b * e === b ** e ? e - 1 : b * e]);
  for (const b of [2, 3, 5, 10]) h.add(eq(`log${sub(b)} 1`), 0, [1, b, -1]);
  for (const b of [2, 3, 7]) h.add(eq(`log${sub(b)} ${b}`), 1, [0, b, b * b]);
  for (const [b, e] of [[2, 2], [2, 3], [10, 1], [10, 2], [3, 2]]) h.add(eq(`log${sub(b)} (1/${b ** e})`), -e, [e, fr(1, e), -(e + 1)]);
});

mathLevel("log-rules", "Rules of logarithms", "חוקי לוגריתמים", (h) => {
  for (const [b, x, y] of [[2, 4, 8], [2, 2, 16], [3, 3, 9], [10, 10, 100], [2, 8, 8], [5, 5, 25], [3, 9, 27]]) {
    const ex = Math.round(Math.log(x) / Math.log(b)), ey = Math.round(Math.log(y) / Math.log(b));
    h.add(eq(`log${sub(b)} ${x} + log${sub(b)} ${y}`), ex + ey, [ex * ey, Math.log(x + y) / Math.log(b) % 1 === 0 ? ex + ey + 1 : ex + ey - 1, x + y]);
  }
  for (const [b, x, y] of [[2, 32, 4], [3, 81, 3], [10, 1000, 10], [2, 64, 8]]) {
    const ex = Math.round(Math.log(x) / Math.log(b)), ey = Math.round(Math.log(y) / Math.log(b));
    h.add(eq(`log${sub(b)} ${x} − log${sub(b)} ${y}`), ex - ey, [ex + ey, x - y, fr(ex, ey)]);
  }
  for (const [b, x, k] of [[2, 8, 2], [2, 4, 3], [3, 9, 2], [10, 100, 3]]) {
    const ex = Math.round(Math.log(x) / Math.log(b));
    h.add(eq(`log${sub(b)} ${x}${sup(k)}`), ex * k, [ex + k, ex ** k, ex * k + 1]);
  }
  for (const [b, e] of [[2, 5], [3, 3], [10, 2], [2, 3], [5, 2]]) h.add(T(`${mx(`log${sub(b)} x = ${e}`)}. x = ?`, `${mx(`log${sub(b)} x = ${e}`)}. כמה x?`), b ** e, [b * e, e ** b === b ** e ? b ** e + 1 : e ** b, b + e]);
});

mathLevel("sequences", "Sequences", "סדרות", (h) => {
  h.many(24, () => {
    const a = h.ri(-5, 12), d = h.nz(-6, 9), list = [a, a + d, a + 2 * d, a + 3 * d];
    const seq = mx(list.map(num).join(", ") + ", …");
    const nth = (n) => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
    if (h.R() < 0.6) h.add(T(`What comes next? ${seq}`, `מה המספר הבא? ${seq}`), a + 4 * d, [a + 4 * d + 1, a + 5 * d, a + 3 * d - d, a + 4 * d - 1]);
    else { const n = h.ri(10, 30); h.add(T(`The ${nth(n)} number of ${seq}`, `מהו האיבר ה-${n} בסדרה ${seq}`), a + (n - 1) * d, [a + n * d, a * n, a + (n - 1) * d + d * 2]); }
  });
  h.many(16, () => {
    const a = h.ri(1, 5), r = h.pick([2, 3, -2, 10]), list = [a, a * r, a * r * r, a * r ** 3];
    if (Math.abs(a * r ** 4) > 5000) return;
    const seq = mx(list.map(num).join(", ") + ", …");
    h.add(T(`What comes next? ${seq}`, `מה המספר הבא? ${seq}`), a * r ** 4, [a * r ** 3 + (a * r ** 3 - a * r ** 2), a * r ** 3 * 2 === a * r ** 4 ? a * r ** 4 + r : a * r ** 3 * 2, -a * r ** 4]);
  });
});

mathLevel("series", "Adding up sequences", "סכום סדרה", (h) => {
  for (const n of [5, 10, 20, 50, 100]) h.add(eq(`1 + 2 + 3 + … + ${n}`), n * (n + 1) / 2, [n * n / 2, n * (n - 1) / 2, n * (n + 1)]);
  for (const n of [5, 10, 20]) h.add(eq(`2 + 4 + 6 + … + ${2 * n}`), n * (n + 1), [n * n, n * (n + 1) / 2, 2 * n * n]);
  for (const n of [3, 4, 5, 6, 10]) h.add(T(`The sum of the first ${n} odd numbers?`, `סכום ${n} המספרים האי־זוגיים הראשונים?`), n * n, [n * (n + 1), 2 * n, n * n + 1]);
  for (const k of [3, 4, 5, 6, 7]) h.add(eq(Array.from({ length: k }, (_, i) => 2 ** i).join(" + ")), 2 ** k - 1, [2 ** k, 2 ** (k - 1), 2 ** k + 1]);
  for (const [a, d, n] of [[3, 4, 5], [10, 5, 6], [1, 3, 10], [5, 2, 8]]) h.add(T(`${mx(`${a}, ${a + d}, ${a + 2 * d}, …`)}: the sum of the first ${n}?`, `${mx(`${a}, ${a + d}, ${a + 2 * d}, …`)}: סכום ${n} האיברים הראשונים?`), n * (2 * a + (n - 1) * d) / 2, [a + (n - 1) * d, n * (a + (n - 1) * d), n * (2 * a + n * d) / 2]);
});

mathLevel("trig", "Sine, cosine and tangent", "סינוס, קוסינוס וטנגנס", (h) => {
  const pool = ["0", "1/2", "√2/2", "√3/2", "1", "√3", "√3/3", "−1", "−1/2"];
  const table = [["sin 0°", "0"], ["sin 30°", "1/2"], ["sin 45°", "√2/2"], ["sin 60°", "√3/2"], ["sin 90°", "1"], ["cos 0°", "1"], ["cos 30°", "√3/2"], ["cos 45°", "√2/2"], ["cos 60°", "1/2"], ["cos 90°", "0"], ["tan 0°", "0"], ["tan 45°", "1"], ["tan 60°", "√3"], ["tan 30°", "√3/3"], ["cos 180°", "−1"], ["sin 180°", "0"], ["sin 150°", "1/2"], ["cos 120°", "−1/2"]];
  for (const [q, a] of table) {
    const others = pool.filter((p) => p !== a);
    h.add(eq(q), a, [others[(q.length * 3) % others.length], others[(q.length * 5 + 1) % others.length], others[(q.length * 7 + 2) % others.length], ...others]);
  }
  h.many(16, () => {
    const [a, b, c] = h.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25]]), kind = h.ri(0, 2);
    const name = ["sin θ", "cos θ", "tan θ"][kind], right = [fr(a, c), fr(b, c), fr(a, b)][kind];
    h.add(T(`${mx(name)} in the triangle?`, `${mx(name)} במשולש?`), right, [fr(a, c), fr(b, c), fr(a, b), fr(b, a), fr(c, a)].filter((s) => s !== right), { pic: { kind: "right", a, b, c, theta: true } });
  });
});

mathLevel("radians", "Degrees and radians", "מעלות ורדיאנים", (h) => {
  const list = [[180, "π"], [90, "π/2"], [60, "π/3"], [45, "π/4"], [30, "π/6"], [360, "2π"], [120, "2π/3"], [270, "3π/2"], [135, "3π/4"], [150, "5π/6"]];
  const rads = list.map(([, r]) => r);
  for (const [d, r] of list) {
    const others = rads.filter((x) => x !== r);
    h.add(T(`${d}° in radians?`, `${mx(`${d}°`)} ברדיאנים?`), r, [others[d % others.length], others[(d * 7) % others.length], others[(d * 3 + 1) % others.length], ...others]);
    h.add(T(`${mx(r)} in degrees?`, `${mx(r)} במעלות?`), `${d}°`, list.filter(([x]) => x !== d).map(([x]) => `${x}°`).sort((p, q) => Math.abs(parseInt(p) - d) - Math.abs(parseInt(q) - d)));
  }
});

mathLevel("complex", "Complex numbers", "מספרים מרוכבים", (h) => {
  const cx = (a, b) => (b === 0 ? num(a) : a === 0 ? (b === 1 ? "i" : b === -1 ? `${MINUS}i` : `${num(b)}i`) : `${num(a)} ${b < 0 ? "−" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}i`);
  for (const [q, a, w] of [["i²", "−1", ["1", "i", "2i"]], ["i³", `${MINUS}i`, ["i", "−1", "1"]], ["i⁴", "1", ["−1", "i", "4i"]]]) h.add(eq(q), a, w);
  h.many(30, () => {
    const a = h.ri(-5, 6), b = h.nz(-5, 6), c = h.ri(-5, 6), d = h.nz(-5, 6), kind = h.ri(0, 2);
    const A = `(${cx(a, b)})`, B = `(${cx(c, d)})`;
    if (kind === 0) h.add(eq(`${A} + ${B}`), cx(a + c, b + d), [cx(a + c, b - d), cx(a + b, c + d), cx(a - c, b + d)]);
    else if (kind === 1) h.add(eq(`${A} − ${B}`), cx(a - c, b - d), [cx(a + c, b + d), cx(a - c, b + d), cx(c - a, d - b)]);
    else { if (Math.abs(a) > 4 || Math.abs(c) > 4) return; h.add(eq(`${A} × ${B}`), cx(a * c - b * d, a * d + b * c), [cx(a * c + b * d, a * d + b * c), cx(a * c, b * d), cx(a * c - b * d, a * d - b * c)]); }
  });
});

mathLevel("derivative", "A first taste of calculus: derivatives", "טעימה מחדו\"א: נגזרות", (h) => {
  h.many(36, () => {
    const a = h.ri(1, 9), n = h.ri(2, 6), b = h.ri(1, 9), kind = h.ri(0, 2);
    const ask = (e) => T(`The derivative of ${mx(e)}?`, `מה הנגזרת של ${mx(e)}?`);
    const mono = (c, p) => (p === 0 ? num(c) : p === 1 ? (c === 1 ? "x" : `${c}x`) : `${c === 1 ? "" : c}x${sup(p)}`);
    if (kind === 0) h.add(ask(mono(a, n)), mono(a * n, n - 1), [mono(a, n - 1), mono(a * n, n), mono(a * (n + 1), n + 1)]);
    else if (kind === 1) h.add(ask(lin(a, b)), a, [b, `${a}x`, a + b]);
    else h.add(ask(terms([[a, `x${sup(n)}`], [b, "x"]])), terms([[a * n, n - 1 === 1 ? "x" : `x${sup(n - 1)}`], [b, ""]]), [terms([[a * n, n - 1 === 1 ? "x" : `x${sup(n - 1)}`]]), terms([[a, n - 1 === 1 ? "x" : `x${sup(n - 1)}`], [b, ""]]), terms([[a * n, `x${sup(n)}`], [b, ""]])]);
  });
});
mathCheckpoint();

// THE TOP (v 2026-12-22e): the hard sums that used to be in part 2, for the very best. Still in your head!
mathLevel("mul-big", "Big multiplying in your head", "כפל גדול בראש", (h) => {
  h.many(12, () => mathMul2x1(h, h.ri(23, 98), h.ri(6, 9)));
  h.many(12, () => mathMul2x2(h, h.ri(16, 49), h.ri(16, 39)));
  h.many(10, () => mathMul3x1(h, h.ri(112, 489), h.ri(5, 8)));
  h.many(10, () => { const d = h.ri(6, 9), q = h.ri(14, 99); if (d * q >= 100 && q % 10) mathDivide(h, d, q); });
});

// ---------- Reading math out loud ----------
// The voice reads words, not signs: "7 × 8" → "7 times 8" / "7 כפול 8". (speech.js englishLine / hebrewLine)
const MATH_LETTERS_HE = { x: "איקס", y: "וואי", a: "איי", b: "בי", n: "אן", i: "איי", f: "אף", g: "ג'י", d: "די", v: "וי", t: "טי", m: "אם", h: "אייץ'", r: "אר", P: "פי", F: "אף", C: "סי", A: "איי" };
function mathSay(text, lang) {
  const he = lang === "he";
  let s = String(text).replace(/[\u2066-\u2069]/g, "").replace(/\u00a0/g, " ");
  const W = (en, hebrew) => ` ${he ? hebrew : en} `;
  s = s.replace(/f⁻¹/g, he ? "f הפוכה" : "f inverse");
  s = s.replace(/log([₀-₉]+)/g, (all, b) => (he ? "לוג בבסיס " : "log base ") + [...b].map((c) => SUBS.indexOf(c)).join("") + (he ? " של" : " of"));
  s = s.replace(/\|([^|]+)\|/g, (all, inside) => W("the absolute value of", "ערך מוחלט של") + inside);
  s = s.replace(/(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)|ˣ/g, (all) => {
    if (all === "ˣ") return W("to the power of x", "בחזקת איקס");
    const v = (all.startsWith("⁻") ? "-" : "") + [...all.replace("⁻", "")].map((c) => SUPS.indexOf(c)).join("");
    if (v === "2") return W("squared", "בריבוע");
    if (v === "3") return W("cubed", "בשלישית");
    return W(`to the power of ${v.replace("-", "minus ")}`, `בחזקת ${v.replace("-", "מינוס ")}`);
  });
  s = s.replace(/(\d) (\d+)\/(\d+)/g, (all, w, n, d) => `${w}${W("and", "ו")}${n}${W("over", "חלקי")}${d}`);
  s = s.replace(/\bsin\b/g, he ? "סינוס" : "sine").replace(/\bcos\b/g, he ? "קוסינוס" : "cosine").replace(/\btan\b/g, he ? "טנגנס" : "tangent");
  s = s.replace(/([fg])\(/g, (all, f) => `${f}${W("of", "של")}(`);
  s = s.replace(/(\d)([a-zA-Zθπ√])/g, "$1 $2");
  s = s.replace(/(\d):(\d)/g, `$1${W("to", "ל")}$2`);
  s = s.replace(/=\s*\?/g, W("equals what", "שווה כמה"));
  s = s.replace(/\/\?/g, W("over what", "חלקי מה"));
  s = s.replace(/([\dxyi)²³])\(/g, "$1 × ("); // ("3(x + 2)" is 3 TIMES the brackets)
  s = s.replace(/(^|[\s(])\?(?=\s*[+−×÷=])/g, `$1${W("what", "מה")}`);
  const signs = [["×", "times", "כפול"], ["·", "times", "כפול"], ["÷", "divided by", "חלקי"], ["−", "minus", "מינוס"], ["+", "plus", "ועוד"], ["±", "plus or minus", "פלוס מינוס"],
    ["=", "equals", "שווה"], ["≤", "is at most", "קטן או שווה ל"], ["≥", "is at least", "גדול או שווה ל"], ["<", "is less than", "קטן מ"], [">", "is greater than", "גדול מ"],
    ["∛", "the cube root of", "שורש שלישי של"], ["√", "the square root of", "שורש"], ["π", "pi", "פאי"], ["%", "percent", "אחוז"], ["°", "degrees", "מעלות"], ["θ", "theta", "תטא"], ["/", "over", "חלקי"], ["…", "and so on", "וכן הלאה"]];
  for (const [sign, en, hebrew] of signs) s = s.split(sign).join(W(en, hebrew));
  s = s.replace(/[()]/g, " ");
  if (he) s = s.replace(/(^|[^A-Za-z])([xyabnifgdvtmhrPFCA])(?![A-Za-z])/g, (all, before, letter) => `${before} ${MATH_LETTERS_HE[letter]} `);
  return s.replace(/\s+/g, " ").trim();
}
