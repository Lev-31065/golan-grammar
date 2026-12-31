// word-game.js — WORD BY WORD (מִלָּה בְּמִלָּה): spell the Hebrew, letter by letter (Daniel 2026-12-22).
// The first game of Golan Times, the grown-up section.
//
// How it plays (settings in word-rules.js: WB):
//   • One clue in English at the top. Under it WB.rows (6) rows of boxes, one box per letter of the answer.
//     The answer is a word or a SHORT SENTENCE (up to WB.maxWords (3) words): each word is its own group of boxes.
//   • Type it on the keyboard on the screen (laid out like a phone's own keyboard, so nothing changes when you
//     switch: WB_KEYBOARDS) or a computer's, and tap Try (the bar above the keyboard, or ↵). A row must be full.
//   • The letters are checked one after another, each with a click: GREEN = right letter, right place;
//     YELLOW = this word has it, somewhere else; GRAY = not in this word. Each word is judged on its own.
//     One word: the keyboard's keys take the colors too. A sentence: the keys stay plain (a letter can be wrong
//     in one word and right in another), and the gray letters of each word show UNDER that word's boxes.
//   • Got it (or out of rows): the wrong rows dissolve, then the board, and a card shows the English and the
//     Hebrew WITH nikud. The voice reads the Hebrew, then the English: once if you got it in 1 or 2 tries,
//     twice if it took more (or you didn't get it). Then the next one slides in. Tap the card to skip ahead.
//   • Every word you meet goes into your WORD BANK (progress.wb, so it follows your account), shown on the
//     game's home screen (🏦). Tap a word there to hear it again.
//   • Which question: from YOUR LEVEL (Auto, like the other games: it climbs as you get them right), only the
//     short ones (wbAnswer). A level with too few short ones borrows from the levels just before it.
//     Got it in WB.knewIt (3) tries or fewer = "right" (for your level and the flashcard review).
//
// Letters: nikud doesn't count (it isn't typed). The Hebrew final letters ך ם ן ף ץ are letters of their own, with
// their own keys (Daniel 2026-12-22: "this is for learning spelling"): מ where the word needs ם is a wrong letter.
// ' (geresh) and - (maqaf) have keys too. Spanish: á é í ó ú ü count as a e i o u.
// It works in the Hebrew, Spanish, German and English courses (the answer's language); not in the math courses.
//
// It is a SOLO game (site.js: solo: true): ▶ on its page calls SOLO_GAMES.word.start().

const wbEl = document.getElementById("wb");

const wb = {
  on: false,
  phase: "typing",   // "typing" (your turn), "checking" (the letters are flipping), "done" (the word is over)
  entry: null,       // the question (from the course: { english, hebrew, hint? })
  words: [],         // its answer, word by word: [["א","נ","י"], ["ר","ו","צ","ה"]] (no nikud; finals as spelled)
  answer: [],        // the same letters in one list
  wordOf: [],        // for each box: which word it belongs to
  row: 0,            // the row being typed in
  typed: [],         // the letters typed in that row so far
  keys: {},          // letter → "right" / "near" / "miss" (one-word answers: colors its key)
  misses: [],        // sentences: for each word, the letters known NOT to be in it (shown under its boxes)
  timers: [],        // waiting setTimeouts (cleared when you leave)
};

// ---------- Letters ----------

// The answers' language (= the keyboard): "he", "es", "de", "en"; null in the math courses.
function wbLang() {
  return WB_KEYBOARDS[COURSE.learn] ? COURSE.learn : null;
}

const WB_PLAIN_VOWELS = { "á": "a", "é": "e", "í": "i", "ó": "o", "ú": "u" };
const WB_NOT_KEYS = new Set(["back", "enter", "space"]);

// The keys of this course's keyboard (letters only).
const wbKeySets = {};
function wbKeySet(lang = wbLang()) {
  if (!wbKeySets[lang]) {
    wbKeySets[lang] = new Set((WB_KEYBOARDS[lang] ? WB_KEYBOARDS[lang].rows : []).flat()
      .map((token) => token.split(":")[0]).filter((k) => k && !k.startsWith("_") && !WB_NOT_KEYS.has(k)));
  }
  return wbKeySets[lang];
}

// One typed character as a letter of this course's keyboard (or null).
function wbLetter(char, lang = wbLang()) {
  let c = String(char || "");
  if (lang === "he") c = { "\u05BE": "-", "׳": "'", "’": "'" }[c] || c; // (maqaf → -, geresh → ')
  else {
    c = c.toLowerCase();
    if (lang === "es") c = c === "ü" ? "u" : WB_PLAIN_VOWELS[c] || c;
    else if (lang === "en") c = WB_PLAIN_VOWELS[c] || c;
  }
  return wbKeySet(lang).has(c) ? c : null;
}

// The answer of a question, word by word ({ words, flat }), or null if it doesn't fit this game:
// more than WB.maxWords words, more than WB.maxLetters letters, or a letter the keyboard doesn't have.
// Sentence marks (. , ? ! : ; quotes) are left out: they aren't typed.
const wbAnswers = new WeakMap(); // (worked out once per question)
function wbAnswer(entry, lang = wbLang()) {
  if (!entry || !lang) return null;
  if (wbAnswers.has(entry)) return wbAnswers.get(entry);
  let result = null;
  if (!entry.ask && !entry.say && !entry.promptHe && entry.english) {
    let text = String(entry.hebrew || "").replace(/[.,?!:;"״…¿¡()]/g, " ");
    if (lang === "he") text = wbEverydayText(text, entry.english);
    const words = text.replace(/[\u0591-\u05BD\u05BF-\u05C7]/g, "").trim().split(/\s+/).filter(Boolean).map((word) => {
      const letters = [];
      for (const char of word) {
        const letter = wbLetter(char, lang);
        if (!letter) return null;
        letters.push(letter);
      }
      return letters;
    });
    const flat = words.every(Boolean) ? words.flat() : [];
    if (words.length && words.length <= WB.maxWords && flat.length >= WB.shortest && flat.length <= WB.maxLetters) {
      result = { words, flat };
    }
  }
  wbAnswers.set(entry, result);
  return result;
}
function wbFits(entry) {
  return Boolean(wbAnswer(entry));
}

// ---------- The everyday spelling (Hebrew) ----------
// The course writes its Hebrew WITH nikud, in the spelling that goes with nikud ("ktiv chaser": שֻׁלְחָן, מִלָּה).
// Without nikud, people write more letters ("ktiv male": שולחן, מילה), and that is what they type. So the
// boxes are for the everyday spelling, made from the nikud by the Hebrew Academy's rules:
//   ֻ (kubutz) → ו after the letter; ֹ (holam) → ו after the letter (not before an א, nor in a final ֹה: לֹא, פֹּה);
//   ִ (hiriq) → י after the letter when its syllable is open (not before a letter with a resting shva or
//   no vowel: מִכְתָּב, עִם); a ו or י that is a consonant in the middle of a word is doubled (אֲוִיר → אוויר,
//   נְיָר → נייר), except ַיִ (בַּיִת → בית); qamats qatan (ׇ) → ו.
// Words these rules get wrong are in WB_SPELLING (word-rules.js). The card shows the nikud spelling,
// and under it the everyday one when they differ.
const WB_VOWELS = new Set(["\u05B0", "\u05B1", "\u05B2", "\u05B3", "\u05B4", "\u05B5", "\u05B6", "\u05B7", "\u05B8", "\u05B9", "\u05BA", "\u05BB", "\u05C7"]);
function wbEveryday(pointed, english) {
  const text = String(pointed || "").trim();
  if (WB_SPELLING[text]) return WB_SPELLING[text];
  // Letters, each with its marks.
  const cells = [];
  for (const char of text) {
    if (/[\u05D0-\u05EA]/.test(char)) cells.push({ ch: char, marks: new Set() });
    else if (/[\u0591-\u05C7]/.test(char) && cells.length) cells[cells.length - 1].marks.add(char);
    else cells.push({ ch: char, marks: new Set() }); // (anything else: kept as it is)
  }
  const has = (cell, mark) => Boolean(cell && cell.marks.has(mark));
  const vowelOf = (cell) => Boolean(cell && [...cell.marks].some((m) => WB_VOWELS.has(m) && m !== "\u05B0"));
  // (a letter whose vowel is the ו after it: תּוֹ, פּוּ)
  const vavVowelAfter = (k) => Boolean(cells[k + 1] && cells[k + 1].ch === "ו" && (has(cells[k + 1], "\u05B9") || (has(cells[k + 1], "\u05BC") && !vowelOf(cells[k + 1]))));
  const isVav = (cell) => cell && (cell.ch === "ו");
  const fromWord = /^from\b/i.test(String(english || "")); // (מִ = "from": מִבַּיִת → מבית, no י)
  let out = "";
  cells.forEach((cell, i) => {
    const prev = cells[i - 1], next = cells[i + 1], last = i === cells.length - 1;
    // (a real vowel, without a dagesh: a doubled-by-dagesh י is written once, בַּיָּם → בים, and a resting shva
    // is no vowel, לַיְלָה → לילה)
    const vowel = vowelOf(cell) && !has(cell, "\u05BC");
    // A consonant ו / י in the middle of a word: doubled.
    if (cell.ch === "ו" && i > 0 && !last && vowel && !has(cell, "\u05B9") && !isVav(prev) && !isVav(next) && !has(cell, "\u05BB") && !vavVowelAfter(i)) out += "ו";
    if (cell.ch === "י" && i > 0 && !last && vowel && prev && prev.ch !== "י" && next && next.ch !== "י"
        && !(has(cell, "\u05B4") && has(prev, "\u05B7")) && !has(cell, "\u05BB") && !has(cell, "\u05B9") && !vavVowelAfter(i)) out += "י"; // (not next to a ו that is a vowel: מְיֻחָד → מיוחד)
    out += cell.ch;
    if (has(cell, "\u05BB") || has(cell, "\u05C7")) out += "ו"; // kubutz, qamats qatan
    if (has(cell, "\u05B9") && cell.ch !== "ו" && next && next.ch !== "ו"
        && !(next.ch === "א" && !(i + 1 === cells.length - 1 && cells.length > 2)) // (לֹא, רֹאשׁ: no ו; but לִמְצֹא → למצוא)
        && !(next.ch === "ה" && i + 1 === cells.length - 1)) out += "ו"; // holam
    if (has(cell, "\u05B4") && next && next.ch !== "י" && !(i === 0 && fromWord && cell.ch === "מ")) {
      const closed = !vowelOf(next) && !vavVowelAfter(i + 1) && !(isVav(next) && has(next, "\u05BC"))
        && (has(next, "\u05B0") ? !has(next, "\u05BC") : true);
      if (!closed) out += "י"; // hiriq in an open syllable
    }
  });
  return out;
}

// A whole answer (one or more words, maybe joined by a maqaf) in its everyday spelling.
function wbEverydayText(pointed, english) {
  return String(pointed || "").trim().split(/\s+/).map((word, w) =>
    word.split("\u05BE").map((part, p) => wbEveryday(part, w === 0 && p === 0 ? english : "")).join("\u05BE")).join(" ");
}

// The answer as it is typed, like "אני רוצה".
function wbAnswerTyped() {
  return wb.words.map((word) => word.map(wbShow).join("")).join(" ");
}

// How a letter shows in a box: Hebrew as it is (final letters are their own keys); others as capitals.
function wbShow(letter) {
  if (wbLang() === "he") return letter;
  return letter === "ß" ? "ß" : letter.toUpperCase();
}

// ---------- Which question ----------

// My word bank (saved with my progress, so it follows my account: progress.js mergeWordBank).
//   words = { wordKey → { e: english, h: hebrew (with nikud), n: times played, best: fewest tries (0 = never got it),
//             last: tries the last time (0 = didn't get it), at: when (ms) } }
function wbBank() {
  if (!progress.wb || typeof progress.wb.words !== "object" || !progress.wb.words) progress.wb = { words: {} };
  return progress.wb;
}

// The clue shown for a question (a clearer one from WB_PROMPTS, word-rules.js, if it has one).
function wbPrompt(entry) {
  return WB_PROMPTS[entry.hebrew] || entry.english;
}

// The questions to pick from: the short ones of the level I'm playing (WORDS, words.js: my Auto level).
// Too few (under WB.enough)? Add the short ones of the levels just before it, nearest first.
// In the first levels (up to WB.extraUntil), the 300 everyday words (word-extra-he.js) are mixed in too.
function wbLevelPool() {
  const seen = new Set(), pool = [];
  const count = { one: 0, many: 0 };
  const add = (list, only) => {
    for (const word of list) {
      const answer = wbAnswer(word);
      if (!answer) continue;
      const kind = answer.words.length === 1 ? "one" : "many";
      if (only && kind !== only) continue;
      const key = answer.flat.join("") + "|" + answer.words.length;
      if (seen.has(key)) continue;
      seen.add(key);
      count[kind]++;
      pool.push(word);
    }
  };
  add(WORDS);
  const ladder = autoLadder();
  const at = ladder.findIndex((deck) => deck.id === currentDeckId);
  const extraAt = ladder.findIndex((deck) => deck.id === WB.extraUntil);
  if (wbLang() === "he" && typeof WB_EXTRA_HE !== "undefined" && at !== -1 && extraAt !== -1 && at <= extraAt) add(WB_EXTRA_HE);
  for (let i = (at === -1 ? ladder.length : at) - 1; i >= 0 && pool.length < WB.enough; i--) {
    if (!ladder[i].checkpoint) add(ladder[i].words.map(forMyGender));
  }
  if (!pool.length) for (const deck of ladder) add(deck.words.map(forMyGender)); // (nothing near: anything)
  // Few single words here (a sentence level), or few sentences? Borrow just that kind from the levels before,
  // so wbSingleShare holds everywhere (wbPickNext).
  for (const kind of ["one", "many"]) {
    for (let i = (at === -1 ? ladder.length : at) - 1; i >= 0 && count[kind] < WB.enough; i--) {
      if (!ladder[i].checkpoint) add(ladder[i].words.map(forMyGender), kind);
    }
  }
  return pool;
}

// How often a one-word answer comes, at the level I am on: often in the easy levels, seldom higher up (WB.singleShare…).
function wbSingleShare() {
  const ladder = autoLadder(), at = ladder.findIndex((deck) => deck.id === currentDeckId);
  if (at === -1 || ladder.length < 2) return WB.singleShare; // (not one of the course's own levels)
  const up = Math.max(0, Math.min(1, (at / (ladder.length - 1) - WB.rampFrom) / (WB.rampTo - WB.rampFrom)));
  return WB.singleShare + (WB.singleShareTop - WB.singleShare) * up;
}

// The next question: while Auto is still finding my level, a new one from the level it's trying; after
// that the flashcard way (due ones first, then new ones). Never the same one twice in a row.
function wbPickNext() {
  levelCheck(); // (my real level, the same in every game: game.js)
  const pool = wbLevelPool();
  const fresh = pool.filter((w) => wordKey(w) !== lastAskedKey);
  let list = fresh.length ? fresh : pool;
  // One word (wbSingleShare of the time) or a short sentence; a level with only one kind just uses that.
  const wantOne = Math.random() < wbSingleShare();
  const kind = list.filter((w) => (wbAnswer(w).words.length === 1) === wantOne);
  if (kind.length) list = kind;
  const choice = placementPick(list) || flashcardPick(list);
  lastAskedKey = wordKey(choice);
  return choice;
}

// ---------- Timers (all cleared when you leave) ----------

function wbLater(seconds, then) {
  const id = setTimeout(() => {
    wb.timers = wb.timers.filter((t) => t !== id);
    if (!wb.on) return;
    try { then(); } catch (error) { reportProblem(error, "word"); }
  }, seconds * 1000);
  wb.timers.push(id);
  return id;
}
function wbClearTimers() {
  for (const id of wb.timers) clearTimeout(id);
  wb.timers = [];
}

// ---------- Drawing ----------

const wbBoard = document.getElementById("wb-board");
const wbStage = document.getElementById("wb-stage");
const wbCard = document.getElementById("wb-card");
const wbKeysEl = document.getElementById("wb-keys");

// The keyboard (made again for each game: the course decides which one). Each row is a grid of
// HALF-key columns (WB_KEYBOARDS[lang].halves), so the rows line up like a real keyboard:
// a letter = 2 halves; "_3" = an empty gap 3 halves wide; "space:8" = the space bar, 8 halves wide.
function wbMakeKeyboard() {
  const lang = wbLang();
  const board = WB_KEYBOARDS[lang];
  wbKeysEl.replaceChildren();
  wbKeysEl.dir = "ltr"; // (a keyboard is always laid out left to right, even a Hebrew one)
  wbKeysEl.style.setProperty("--wb-halves", board.halves);
  for (const row of board.rows) {
    const line = document.createElement("div");
    line.className = "wb-krow";
    // (The columns are set right here, not with var() inside repeat() in style.css: iPhones' Safari threw
    // that away, so every key got its own full-width row: a keyboard far too tall, and tiny round boxes. Daniel 2026-12-22.)
    line.style.gridTemplateColumns = `repeat(${board.halves}, minmax(0, 1fr))`;
    for (const token of row) {
      const [key, wide] = token.split(":");
      if (key.startsWith("_")) {
        const gap = document.createElement("span");
        gap.style.gridColumn = `span ${Number(key.slice(1)) || 1}`;
        line.append(gap);
        continue;
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = "wb-key";
      button.dataset.k = key;
      button.style.gridColumn = `span ${Number(wide) || 2}`;
      if (key === "enter") {
        button.classList.add("wb-key-dark");
        button.textContent = "↵";
        button.setAttribute("aria-label", "Try · בְּדִיקָה");
      } else if (key === "back") {
        button.classList.add("wb-key-dark");
        button.textContent = "⌫";
        button.setAttribute("aria-label", "Delete · מְחִיקָה");
      } else if (key === "space") {
        button.classList.add("wb-key-space");
        button.textContent = COURSE.learnName || "";
        button.setAttribute("aria-label", "Space · רֶוַח");
      } else {
        button.textContent = wbShow(key);
        if (lang === "he") button.lang = "he";
      }
      line.append(button);
    }
    wbKeysEl.append(line);
  }
}

function wbColorKeys() {
  const color = wb.words.length === 1; // (a sentence: the keys stay plain, see the top)
  for (const button of wbKeysEl.querySelectorAll(".wb-key")) {
    const state = color ? wb.keys[button.dataset.k] : null;
    button.classList.toggle("right", state === "right");
    button.classList.toggle("near", state === "near");
    button.classList.toggle("miss", state === "miss");
  }
}

// The empty board for a new question: WB.rows rows; in each, one group of boxes per word.
// A sentence also gets a strip under the rows: each word's gray letters, under that word.
function wbMakeBoard() {
  wbBoard.replaceChildren();
  wbBoard.dir = wbLang() === "he" ? "rtl" : "ltr"; // (Hebrew fills from the right)
  wbBoard.classList.remove("fade");
  wbBoard.classList.toggle("sentence", wb.words.length > 1);
  for (let r = 0; r < WB.rows; r++) {
    const row = document.createElement("div");
    row.className = "wb-row";
    for (const word of wb.words) {
      const group = document.createElement("span");
      group.className = "wb-word";
      for (let i = 0; i < word.length; i++) {
        const tile = document.createElement("span");
        tile.className = "wb-tile";
        if (wbLang() === "he") tile.lang = "he";
        const face = document.createElement("span");
        face.className = "wb-face";
        tile.append(face);
        group.append(tile);
      }
      row.append(group);
    }
    wbBoard.append(row);
  }
  if (wb.words.length > 1) {
    const strip = document.createElement("div");
    strip.className = "wb-row wb-miss-row";
    for (const word of wb.words) {
      const group = document.createElement("span");
      group.className = "wb-word wb-miss";
      group.style.width = `calc(${word.length} * var(--wb-tile) + ${word.length - 1} * var(--wb-gap))`;
      if (wbLang() === "he") group.lang = "he";
      strip.append(group);
    }
    wbBoard.append(strip);
  }
  wbFit();
}

// All the boxes of one row, in order (the first word's first, as typed).
function wbTiles(r) {
  const row = wbBoard.children[r];
  return row ? [...row.querySelectorAll(".wb-tile")] : [];
}

// The boxes: as big as fit (up to 64 px). Words are WB.wordGap apart.
function wbFit() {
  if (!wb.answer.length) return;
  const area = document.getElementById("wb-board-area");
  const n = wb.answer.length, groups = wb.words.length;
  const gap = n > 9 ? 3 : n > 6 ? 4 : 6;
  const wordGap = groups > 1 ? Math.max(10, gap * 3) : 0;
  const wide = (area.clientWidth - 10 - gap * (n - groups) - wordGap * (groups - 1)) / n;
  const strip = groups > 1 ? 34 : 0;
  const tall = (area.clientHeight - 8 - strip - 6 * WB.rows) / WB.rows;
  const size = Math.max(16, Math.floor(Math.min(64, wide, tall)));
  wbBoard.style.setProperty("--wb-tile", size + "px");
  wbBoard.style.setProperty("--wb-gap", gap + "px");
  wbBoard.style.setProperty("--wb-word-gap", wordGap + "px");
}

// The row being typed: its letters so far.
function wbDrawTyping() {
  wbTiles(wb.row).forEach((tile, i) => {
    const letter = wb.typed[i];
    tile.firstChild.textContent = letter ? wbShow(letter) : "";
    tile.classList.toggle("filled", Boolean(letter));
  });
}

// A sentence: each word's gray letters, under that word.
function wbDrawMisses() {
  const strip = wbBoard.querySelector(".wb-miss-row");
  if (!strip) return;
  [...strip.children].forEach((group, w) => {
    group.textContent = [...(wb.misses[w] || [])].map(wbShow).join(" ");
  });
}

function wbShowTop() {
  const count = Object.keys(wbBank().words).length;
  const deck = findDeck(currentDeckId);
  const level = deck ? deck.number : "";
  const levelHe = deck ? deck.numberHe : "";
  setBilingual(document.getElementById("wb-bank-top"), `Level ${level} · 🏦 ${count}`, `רָמָה ${levelHe} · 🏦 ${count}`);
}

// ---------- Playing ----------

function wbStart() {
  if (!wbLang()) {
    showToast("Word by Word is for the language courses. Pick one with 🌐.", "מִלָּה בְּמִלָּה הוּא לְקוּרְסֵי הַשָּׂפוֹת. בּוֹחֲרִים אֶחָד בַּ־🌐.");
    return;
  }
  // Which questions: my own level (Auto), like the other games.
  roomDeckId = AUTO;
  try { useDeck(playedDeckId()); } catch (error) { reportProblem(error); }
  wbClearTimers();
  wb.on = true;
  wb.entry = null;
  wbMakeKeyboard();
  showScreen(null);
  wbEl.hidden = false;
  document.body.classList.add("wb-on");
  document.getElementById("wb-bank").hidden = true;
  enterFullscreen();
  playSound("ready");
  wbNewWord();
}

function wbNewWord() {
  const entry = wbPickNext();
  const answer = wbAnswer(entry);
  wb.entry = entry;
  wb.words = answer.words;
  wb.answer = answer.flat;
  wb.wordOf = answer.words.flatMap((word, w) => word.map(() => w));
  wb.row = 0;
  wb.typed = [];
  wb.keys = {};
  wb.misses = answer.words.map(() => new Set());
  wb.skipped = false;
  wb.phase = "typing";
  wbCard.hidden = true;
  const prompt = document.getElementById("wb-prompt");
  prompt.textContent = wbPrompt(entry); // (textContent: teachers' decks are typed by people)
  prompt.lang = PROMPT_LANG;
  prompt.dir = PROMPT_RTL ? "rtl" : "ltr";
  const hint = document.getElementById("wb-hint");
  hint.textContent = entry.hint || "";
  hint.dir = "auto";
  hint.hidden = !entry.hint;
  const n = wb.words.length;
  // (Daniel 2026-12-22: no "Type the sentence · 3 words" line for a sentence: the boxes show it.)
  const ask = document.getElementById("wb-ask");
  ask.style.display = n > 1 ? "none" : "";
  if (n === 1) setBilingual(ask, `Type the word, letter by letter · ${wb.answer.length} letters`, `כִּתְבוּ אֶת הַמִּלָּה, אוֹת אַחַר אוֹת · ${wb.answer.length} אוֹתִיּוֹת`);
  wbMakeBoard();
  wbColorKeys();
  wbShowTop();
}

function wbType(letter) {
  if (!wb.on || wb.phase !== "typing" || wb.typed.length >= wb.answer.length) return;
  wb.typed.push(letter);
  playSound("key");
  wbDrawTyping();
}

function wbBack() {
  if (!wb.on || wb.phase !== "typing" || !wb.typed.length) return;
  wb.typed.pop();
  playSound("key", 0.6);
  wbDrawTyping();
}

// Space: between two words it is fine (the boxes jump to the next word by themselves anyway).
// In the middle of a word it means the word is spelled too short: that word's boxes shake.
function wbSpace() {
  if (!wb.on || wb.phase !== "typing") return;
  const at = wb.typed.length;
  const between = at > 0 && (at >= wb.answer.length || wb.wordOf[at] !== wb.wordOf[at - 1]);
  if (between || at === 0) { playSound("key", 0.6); return; }
  const group = wbBoard.children[wb.row].children[wb.wordOf[at]];
  wbShake(group);
  playSound("bump", 0.4);
}

function wbShake(element) {
  if (!element) return;
  element.classList.remove("shake");
  void element.offsetWidth; // (start the shake again)
  element.classList.add("shake");
}

function wbEnter() {
  if (!wb.on) return;
  if (wb.phase === "done") { wbNext(); return; } // (Enter on the card = the next one now)
  if (wb.phase !== "typing") return;
  if (wb.typed.length < wb.answer.length) {
    wbShake(wbBoard.children[wb.row]);
    playSound("bump", 0.5);
    showToast(`Fill all ${wb.answer.length} boxes first`, `קֹדֶם מְמַלְּאִים אֶת כָּל ${wb.answer.length} הַמִּשְׁבָּצוֹת`);
    return;
  }
  wbCheck();
}

// Skip (Daniel 2026-12-22): show the answer now, like running out of tries (the card, the voice, then the next
// one). It counts as NOT known: it comes back soon in the review, and for your level it is a wrong answer
// (so skipping the hard ones doesn't push your level up). On the card, Skip = the next one now.
function wbSkip() {
  if (!wb.on) return;
  if (wb.phase === "done") { if (!wbCard.hidden) wbNext(); return; } // (a quick double tap still shows the answer)
  if (wb.phase !== "typing") return;
  wb.skipped = true;
  wb.typed = [];
  wbDrawTyping();
  wbFinish(false, wb.row);
}

// Green / yellow / gray for each letter of ONE word (a letter that is in the word once turns yellow only once).
function wbScore(guess, answer) {
  const result = guess.map(() => "miss");
  const left = {};
  answer.forEach((letter, i) => {
    if (guess[i] === letter) result[i] = "right";
    else left[letter] = (left[letter] || 0) + 1;
  });
  guess.forEach((letter, i) => {
    if (result[i] !== "right" && left[letter] > 0) { result[i] = "near"; left[letter] -= 1; }
  });
  return result;
}

// The whole try, word by word (each word judged on its own).
function wbScoreAll(guess) {
  const result = [];
  let at = 0;
  for (const word of wb.words) {
    result.push(...wbScore(guess.slice(at, at + word.length), word));
    at += word.length;
  }
  return result;
}

const WB_RANK = { miss: 1, near: 2, right: 3 };

// Check the row: the letters flip one after another, each with its own click.
function wbCheck() {
  wb.phase = "checking";
  const guess = [...wb.typed];
  const result = wbScoreAll(guess);
  wbTiles(wb.row).forEach((tile, i) => {
    wbLater(i * WB.flipGap, () => {
      tile.style.setProperty("--wb-flip", WB.flipTime + "s");
      tile.classList.add("flip");
      wbLater(WB.flipTime / 2, () => {
        tile.classList.add(result[i]);
        playSound(result[i] === "right" ? "tileRight" : result[i] === "near" ? "tileNear" : "tileMiss");
      });
      wbLater(WB.flipTime + 0.05, () => tile.classList.remove("flip")); // (done flipping: keep it still)
    });
  });
  wbLater((guess.length - 1) * WB.flipGap + WB.flipTime + 0.05, () => {
    guess.forEach((letter, i) => {
      if ((WB_RANK[result[i]] || 0) > (WB_RANK[wb.keys[letter]] || 0)) wb.keys[letter] = result[i];
      // (a sentence: a gray letter is not in THIS word, unless it also came out green or yellow in it)
      const w = wb.wordOf[i];
      if (result[i] === "miss" && !wb.words[w].includes(letter)) wb.misses[w].add(letter);
    });
    wbColorKeys();
    wbDrawMisses();
    const tries = wb.row + 1;
    if (result.every((r) => r === "right")) { wbFinish(true, tries); return; }
    if (tries >= WB.rows) { wbFinish(false, tries); return; }
    wb.row += 1;
    wb.typed = [];
    wb.phase = "typing";
  });
}

// The question is over: got it in `tries`, or not at all.
function wbFinish(solved, tries) {
  wb.phase = "done";
  // My word bank, my level and the flashcard review (right = got it in WB.knewIt tries or fewer).
  const entry = wb.entry;
  const right = solved && tries <= WB.knewIt;
  const bank = wbBank().words, key = wordKey(entry);
  const had = bank[key];
  bank[key] = {
    e: entry.english, h: entry.hebrew,
    n: (had ? had.n || 0 : 0) + 1,
    best: solved ? (had && had.best ? Math.min(had.best, tries) : tries) : had ? had.best || 0 : 0,
    last: solved ? tries : 0,
    at: Date.now(),
  };
  try { autoLevelAnswer(right, entry); } catch (error) { reportProblem(error); }
  try { recordAnswer(entry, right); } catch (error) { reportProblem(error); }
  saveProgress(); // (recordAnswer saves too; this one is for the bank if it failed)
  wbShowTop();

  const rows = [...wbBoard.querySelectorAll(".wb-row:not(.wb-miss-row)")];
  if (solved) {
    rows[wb.row].classList.add("win");
    playSound("correct");
  } else {
    playSound(wb.skipped ? "swish" : "wrong", wb.skipped ? 0.6 : 1);
  }
  // The wrong rows dissolve (all of them, if you didn't get it), then the board fades and the card shows.
  wbLater(solved ? WB.winPause : 0.5, () => {
    rows.forEach((row, r) => {
      if (solved && r === wb.row) return;
      if (r > wb.row) row.classList.add("gone"); // (the empty rows just go)
      else row.classList.add("dissolve");
    });
    const strip = wbBoard.querySelector(".wb-miss-row");
    if (strip) strip.classList.add("gone");
    wbLater(WB.dissolveTime, () => {
      wbBoard.classList.add("fade");
      wbLater(WB.cardPause, () => wbShowCard(solved, tries));
    });
  });
}

// The card: the English, the Hebrew with nikud, and how it went. Then the voice, then the next one.
function wbShowCard(solved, tries) {
  const entry = wb.entry;
  const english = document.getElementById("wb-card-english");
  english.textContent = wbPrompt(entry);
  english.lang = PROMPT_LANG;
  english.dir = PROMPT_RTL ? "rtl" : "ltr";
  const answer = document.getElementById("wb-card-hebrew");
  answer.textContent = entry.hebrew;
  answer.lang = ANSWER_LANG;
  answer.dir = ANSWER_RTL ? "rtl" : "ltr";
  answer.classList.toggle("long", wb.answer.length > 8);
  // Without nikud it is written with more letters (שֻׁלְחָן → שולחן)? Say so under it: that's what was typed.
  const plain = document.getElementById("wb-card-plain");
  const typedForm = wbAnswerTyped();
  const differs = wbLang() === "he" && typedForm !== String(entry.hebrew).replace(/[\u0591-\u05C7]/g, "").replace(/[.,?!:;"״…]/g, "").replace(/\s+/g, " ").trim();
  plain.hidden = !differs;
  if (differs) setBilingual(plain, `Without nikud: ${typedForm}`, `בְּלִי נִקּוּד: ${typedForm}`);
  const line = document.getElementById("wb-card-line");
  line.className = "wb-card-line " + (solved ? "yes" : "no");
  if (wb.skipped) setBilingual(line, "⏭ Skipped. Here it is:", "⏭ דִּלַּגְתֶּם. הִנֵּה הַתְּשׁוּבָה:");
  else if (!solved) setBilingual(line, "Not this time. Here it is:", "הַפַּעַם לֹא. הִנֵּה הַתְּשׁוּבָה:");
  else if (tries === 1) setBilingual(line, "🎯 First try!", "🎯 בַּנִּסָּיוֹן הָרִאשׁוֹן!");
  else setBilingual(line, `✅ Got it in ${tries} tries`, `✅ נִמְצָא בְּ־${tries} נִסְיוֹנוֹת`);
  wbCard.hidden = false;
  wbCard.classList.remove("show");
  void wbCard.offsetWidth;
  wbCard.classList.add("show");
  // Hebrew, then English: once after 1–2 tries, twice after more (or a miss).
  const pair = [hebrewLine(entry), englishLine(entry)];
  const lines = solved && tries <= WB.sayOnceUpTo ? pair : [...pair, ...pair];
  const word = entry;
  let moved = false;
  const moveOn = () => {
    if (moved || wb.entry !== word || wb.phase !== "done") return;
    moved = true;
    wbLater(WB.afterVoice, () => { if (wb.entry === word && wb.phase === "done") wbNext(); });
  };
  try { speakSteps([{ card: null, lines }], moveOn); } catch (error) { reportProblem(error); moveOn(); }
  wbLater(WB.longestWait, moveOn); // (a phone that never says the voice is done)
}

// Slide to the next one. (Hebrew reads right to left, so the next one comes in from the left.)
function wbNext() {
  if (!wb.on || wb.phase !== "done") return;
  wb.phase = "sliding";
  try { stopSpeech(); } catch {}
  const way = wbLang() === "he" ? 1 : -1;
  wbStage.style.setProperty("--wb-slide", WB.slideTime + "s");
  wbStage.style.transform = `translateX(${way * 110}%)`;
  wbStage.classList.add("sliding");
  playSound("swish", 0.6);
  wbLater(WB.slideTime, () => {
    wbStage.classList.remove("sliding");
    wbStage.style.transform = `translateX(${-way * 110}%)`; // (jump to the other side, out of sight…)
    wbNewWord();
    void wbStage.offsetWidth;
    wbStage.classList.add("sliding");
    wbStage.style.transform = "translateX(0)"; // (…and slide in)
    wbLater(WB.slideTime, () => wbStage.classList.remove("sliding"));
  });
}

function wbLeave() {
  wb.on = false;
  wbClearTimers();
  wbEl.hidden = true;
  wbStage.classList.remove("sliding");
  wbStage.style.transform = "";
  document.body.classList.remove("wb-on");
  roomDeckId = null;
  try { stopSpeech(); } catch {}
  showScreen("home");
  wbShowBankCount();
}

// ---------- The word bank (on the game's home screen) ----------

function wbShowBankCount() {
  const count = document.getElementById("wb-bank-count");
  if (count) count.textContent = String(Object.keys(wbBank().words).length);
}

function wbOpenBank() {
  const panel = document.getElementById("wb-bank");
  const list = document.getElementById("wb-bank-list");
  const words = Object.values(wbBank().words).sort((a, b) => (b.at || 0) - (a.at || 0));
  setBilingual(document.getElementById("wb-bank-title"), `🏦 My word bank: ${words.length} words`, `🏦 בַּנְק הַמִּלִּים שֶׁלִּי: ${words.length} מִלִּים`);
  const got = words.filter((w) => w.best).length;
  setBilingual(document.getElementById("wb-bank-sub"),
    words.length ? `Found ${got} of them. Tap a word to hear it.` : "Play to fill your bank: every word you meet goes in.",
    words.length ? `מְצָאתֶם ${got} מֵהֶן. לוֹחֲצִים עַל מִלָּה כְּדֵי לִשְׁמֹעַ אוֹתָהּ.` : "מְשַׂחֲקִים כְּדֵי לְמַלֵּא אֶת הַבַּנְק: כָּל מִלָּה שֶׁפּוֹגְשִׁים נִכְנֶסֶת.");
  list.replaceChildren();
  for (const word of words) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "wb-bank-word";
    const he = document.createElement("b");
    he.lang = ANSWER_LANG;
    he.dir = ANSWER_RTL ? "rtl" : "ltr";
    he.textContent = word.h;
    const en = document.createElement("span");
    en.lang = PROMPT_LANG;
    en.dir = PROMPT_RTL ? "rtl" : "ltr";
    en.textContent = word.e;
    const badge = document.createElement("i");
    badge.className = "wb-badge " + (word.best ? "yes" : "no");
    badge.textContent = word.best ? `✓${word.best}` : "✗";
    badge.title = word.best ? `Best: ${word.best} tries` : "Not found yet";
    item.append(he, en, badge);
    item.addEventListener("click", () => {
      const entry = { english: word.e, hebrew: word.h };
      try { speakSteps([{ card: null, lines: [hebrewLine(entry), englishLine(entry)] }]); } catch (error) { reportProblem(error); }
    });
    list.append(item);
  }
  panel.hidden = false;
}

// ---------- Touch, keys and buttons ----------

wbKeysEl.addEventListener("click", (event) => {
  const button = event.target.closest(".wb-key");
  if (!button) return;
  const key = button.dataset.k;
  if (key === "enter") wbEnter();
  else if (key === "back") wbBack();
  else if (key === "space") wbSpace();
  else wbType(key);
});
document.getElementById("wb-try").addEventListener("click", wbEnter);
document.getElementById("wb-skip").addEventListener("click", wbSkip);

window.addEventListener("keydown", (event) => {
  if (!wb.on || wbEl.hidden || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === "Enter") { event.preventDefault(); wbEnter(); return; }
  if (event.key === "Backspace") { event.preventDefault(); wbBack(); return; }
  if (event.key === " ") { event.preventDefault(); if (wb.phase === "done") wbNext(); else wbSpace(); return; }
  if (event.key.length !== 1) return;
  let letter = wbLetter(event.key);
  if (!letter && wbLang() === "he") letter = WB_QWERTY_HEBREW[event.key.toLowerCase()] || null; // (an English keyboard)
  if (letter) { event.preventDefault(); wbType(letter); }
});

wbCard.addEventListener("click", () => { if (wb.phase === "done") wbNext(); });
document.getElementById("wb-exit").addEventListener("click", () => askToLeaveSolo(wbLeave, "Your words are saved.", "הַמִּלִּים שֶׁלָּכֶם נִשְׁמָרוֹת."));
document.getElementById("wb-bank-button").addEventListener("click", wbOpenBank);
document.getElementById("wb-bank-close").addEventListener("click", () => { document.getElementById("wb-bank").hidden = true; });
window.addEventListener("resize", () => { if (wb.on) wbFit(); });
wbShowBankCount();

// ▶ on Word by Word's page starts it (game.js asks SOLO_GAMES, site.js). It plays my Auto level, so a new
// player gets "How much Hebrew do you know?" first, like the other games.
SOLO_GAMES.word = { start: wbStart };
