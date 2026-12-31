// word-rules.js — every setting for WORD BY WORD (מִלָּה בְּמִלָּה), the spelling game in Golan Times.
//
// The game in one breath (Daniel 2026-12-22): a clue in English. Under it, 4 rows of boxes, one box per letter
// of the answer: a word or a short sentence (each word its own group of boxes). Type the Hebrew on the keyboard
// on the screen and tap Try. Each letter turns: GREEN = right letter in the right place, YELLOW = in this word but
// somewhere else, GRAY = not in this word. Got it, or out of rows? The wrong rows dissolve, the English and the
// Hebrew (with nikud) show, the voice reads them, and the next one slides in. The questions come from YOUR
// level (Auto), so it gets harder as you go. Every word you meet goes into your WORD BANK (the game's home screen).
// It is a SOLO game: no rooms. word-game.js does everything.

const WB = {
  rows: 4,               // how many tries a question gets (Daniel 2026-12-22: "just 4 rows")

  // ----- Which questions (word-game.js wbAnswer, wbLevelPool) -----
  // Daniel 2026-12-22: "use all of the levels and filter out questions more than 3 [words] … you can actually do
  // short sentences written as well!"
  maxWords: 3,           // answers of at most this many words
  maxLetters: 13,        // …and at most this many letters in all (more don't fit on an upright phone)
  shortest: 2,           // …and at least this many
  enough: 12,            // a level with fewer short questions than this borrows from the levels just before it
  extraUntil: "review-6",// the 300 everyday words (word-extra-he.js) are mixed in up to this level (Hebrew course)
  // How many of the questions have a ONE-word answer; the rest are sentences and phrases of 2 or 3 words.
  // Daniel 2026-12-22: "60 percent single word"; 2026-12-31: "more sentences / 2 or 3 word answers as the level gets out
  // of the easier levels". So: 60% in the easy levels, then fewer and fewer, down to 15%. (rampFrom, rampTo: where on the
  // way up the levels that starts and ends; 0 = the first level, 1 = the last. Hebrew: from "Sentences" to about level 13.)
  singleShare: 0.6,
  singleShareTop: 0.15,
  rampFrom: 0.1,
  rampTo: 0.4,
  knewIt: 3,             // got it in this many tries or fewer = RIGHT (your Auto level, the flashcard review and
                         // farm points); more tries, or not at all = wrong (it comes back soon)

  // ----- Timing (seconds) -----
  flipGap: 0.17,         // the letters of a try are checked one after another, this far apart
  flipTime: 0.32,        // how long one letter takes to flip over
  winPause: 0.7,         // after the last letter of a RIGHT try: the row bounces, then the wrong rows go
  dissolveTime: 0.8,     // the wrong rows dissolve
  cardPause: 0.45,       // then the board fades and the card with the English and the Hebrew shows
  afterVoice: 0.9,       // once the voice is done: wait this long, then the next one slides in
  longestWait: 14,       // never wait longer than this for the voice (a phone that forgets to say "done")
  slideTime: 0.45,       // the slide to the next one

  // Read the Hebrew and then the English once if you got it in this many tries or fewer, else twice
  // (Daniel 2026-12-22: "once if it took 1 or 2 tries, and repeat twice if it took more tries").
  sayOnceUpTo: 2,
};

// The keyboards on the screen, laid out like a PHONE's own keyboard (Daniel 2026-12-22, with a picture of his
// Android Hebrew keyboard: "make everything line up like a real keyboard so that when they switch over they
// aren't thrown off"). Each row is a grid of HALF-key columns (`halves` per row), so the rows line up:
//   a letter = 2 halves (one key) · "_3" = an empty gap 3 halves wide · "back:2" = ⌫, 2 halves wide ·
//   "space:8" = the space bar (4 keys wide) · "enter:4" = ↵ (does the same as the Try bar above the keyboard).
// Hebrew: ' - ק ר א ט ו ן ם פ / ש ד ג כ ע י ח ל ך ף / ז ס ב ה נ מ צ ת ץ ⌫ / space ↵.
// The final letters ך ם ן ף ץ are their own keys and letters: מ where the word needs ם is a spelling mistake.
const WB_KEYBOARDS = {
  he: { halves: 20, rows: [
    ["'", "-", "ק", "ר", "א", "ט", "ו", "ן", "ם", "פ"],
    ["ש", "ד", "ג", "כ", "ע", "י", "ח", "ל", "ך", "ף"],
    ["ז", "ס", "ב", "ה", "נ", "מ", "צ", "ת", "ץ", "back:2"],
    ["_6", "space:8", "_2", "enter:4"],
  ] },
  en: { halves: 20, rows: [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["_1", "a", "s", "d", "f", "g", "h", "j", "k", "l", "_1"],
    ["_3", "z", "x", "c", "v", "b", "n", "m", "back:3"],
    ["_6", "space:8", "_2", "enter:4"],
  ] },
  es: { halves: 20, rows: [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", "ñ"],
    ["_3", "z", "x", "c", "v", "b", "n", "m", "back:3"],
    ["_6", "space:8", "_2", "enter:4"],
  ] },
  de: { halves: 22, rows: [
    ["q", "w", "e", "r", "t", "z", "u", "i", "o", "p", "ü"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", "ö", "ä"],
    ["_3", "y", "x", "c", "v", "b", "n", "m", "ß", "back:3"],
    ["_6", "space:8", "_4", "enter:4"],
  ] },
};

// A computer keyboard set to English can still type Hebrew: each key gives the Hebrew letter that
// sits in the same place on an Israeli keyboard (e → ק, i → ן, l → ך, . → ץ, w → '…).
const WB_QWERTY_HEBREW = {
  w: "'", e: "ק", r: "ר", t: "א", y: "ט", u: "ו", i: "ן", o: "ם", p: "פ",
  a: "ש", s: "ד", d: "ג", f: "כ", g: "ע", h: "י", j: "ח", k: "ל", l: "ך", ";": "ף",
  z: "ז", x: "ס", c: "ב", v: "ה", b: "נ", n: "מ", m: "צ", ",": "ת", ".": "ץ",
};

// The everyday spelling (what people type without nikud) is made from the nikud by rules (word-game.js
// wbEveryday). These words don't follow the rules: nikud spelling → everyday spelling.
const WB_SPELLING = {
  "אִמָּא": "אמא",
  "אִמָּהּ": "אמה",
  "שְׁנַיִם": "שניים",
  "כֹּל": "כל",
  "טֵלֵוִיזְיָה": "טלוויזיה",
};

// Checked by a second reviewer (2026-12-22): forms the rules get wrong, or where the everyday spelling wins.
Object.assign(WB_SPELLING, {
  "לַיְלָה": "לילה",
  "שֵׁרוּתִים": "שירותים",
  "שְׁתַּיִם": "שתיים",
  "כִּסְאוֹת": "כיסאות",
  "הַיְלָדִים": "הילדים",
  "הַיְלָדוֹת": "הילדות",
  "בַּיָּם": "בים",
  "בַּלַּיְלָה": "בלילה",
  "לַיָּם": "לים",
  "מֵהַיָּם": "מהים",
  "לַיְלָדִים": "לילדים",
  "מֵהַיְלָדִים": "מהילדים",
  "לַיַּלְדָּה": "לילדה",
  "לַיְלָדוֹת": "לילדות",
  "לִמְצֹא": "למצוא",
  "לְאִמָּא": "לאמא",
  "בְּעָיָה": "בעיה",
  "לִקְרֹא": "לקרוא",
  "חַיָּה": "חיה",
  "שָׁמַיִם": "שמיים",
  "מִכְנָסַיִם": "מכנסיים",
  "צָהֳרַיִם": "צהריים",
  "מִשְׁקָפַיִם": "משקפיים",
  "אוֹפַנַּיִם": "אופניים",
  "לְהֵרָדֵם": "להירדם",
  "לֵהָנוֹת": "ליהנות",
  "עֲדַיִן": "עדיין",
  "בֵּינְתַיִם": "בינתיים",
  "מִיָּד": "מיד",
  "מָחֳרָתַיִם": "מחרתיים",
  "בִּתּוֹ": "בתו",
  "אִמִּי": "אמי",
  "אִמְּךָ": "אמך",
  "אִמּוֹ": "אמו",
  "אִמֵּנוּ": "אמנו",
  "אִמְּכֶם": "אמכם",
  "אִמָּם": "אמם",
  "לְיָדִי": "לידי",
  "לְיָדְךָ": "לידך",
  "לְיָדוֹ": "לידו",
  "לְיָדָהּ": "לידה",
  "לְיָדֵנוּ": "לידנו",
  "לְיַדְכֶם": "לידכם",
  "לְיַדְכֶן": "לידכן",
  "לְיָדָם": "לידם",
  "לְיָדָן": "לידן",
});

// Clearer clues for this game, where the course's English would make you think of another word (the object
// pronouns: a bare "him" makes people type הוא, not אותו). Hebrew → the English shown.
const WB_PROMPTS = {
  "אוֹתִי": "me (object: he saw me)",
  "אוֹתְךָ": "you (m., object: I saw you)",
  "אוֹתוֹ": "him (object: I saw him)",
  "אוֹתָהּ": "her (object: I saw her)",
  "אוֹתָנוּ": "us (object: he saw us)",
  "אֶתְכֶם": "you all (m., object: I saw you)",
  "אֶתְכֶן": "you all (f., object: I saw you)",
  "אוֹתָם": "them (m., object: I saw them)",
  "אוֹתָן": "them (f., object: I saw them)",
};
