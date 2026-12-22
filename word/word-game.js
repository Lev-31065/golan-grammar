// word-game.js — WORD BY WORD (מִלָּה בְּמִלָּה): guess the Hebrew word, letter by letter (Daniel 2026-12-22).
// The first game of Golan Times, the grown-up section.
//
// How it plays (settings in word-rules.js: WB):
//   • One word in English at the top. Under it WB.rows (6) rows of boxes, one box per letter of the answer.
//   • Type the answer on the keyboard on the screen (or a computer's keyboard) and tap Try. A row must be full.
//   • The letters are checked one after another, each with a click: GREEN = right letter, right place;
//     YELLOW = the word has it, somewhere else; GRAY = not in the word. The keyboard's keys take the
//     same colors, so the gray letters are easy to skip.
//   • Got it (or out of rows): the wrong rows dissolve, then the board, and a card shows the English and the
//     Hebrew WITH nikud. The voice reads the Hebrew, then the English: once if you got it in 1 or 2 tries,
//     twice if it took more (or you didn't get it). Then the next word slides in. Tap the card to skip ahead.
//   • Every word you meet goes into your WORD BANK (progress.wb, so it follows your account), shown on the
//     game's home screen (🏦). Tap a word there to hear it again.
//   • Which word: new words in the course's order (easy first), plus the ones you met that the flashcard
//     review says are due (progress.js isDue). Got it in WB.knewIt (3) tries or fewer = "right" for the review.
//
// Letters: nikud doesn't count (it isn't typed). The Hebrew final letters ך ם ן ף ץ are the same letter as
// כ מ נ פ צ: the keyboard has no final keys, and the last box of a word shows the final form by itself.
// Spanish: á é í ó ú ü count as a e i o u. It works in the Hebrew, Spanish, German and English courses
// (the answer's language); not in the math courses.
//
// It is a SOLO game (site.js: solo: true): ▶ on its page calls SOLO_GAMES.word.start().

const wbEl = document.getElementById("wb");

const wb = {
  on: false,
  phase: "typing",   // "typing" (your turn), "checking" (the letters are flipping), "done" (the word is over)
  entry: null,       // the word being guessed (a question from the course: { english, hebrew, hint? })
  answer: [],        // its letters, plain (no nikud, no final forms)
  row: 0,            // the row being typed in
  typed: [],         // the letters typed in that row so far
  keys: {},          // letter → "right" / "near" / "miss" (the best that letter got: colors its key)
  pool: [],          // every word this game can ask, in the course's order (wbBuildPool)
  timers: [],        // waiting setTimeouts (cleared when you leave)
  played: 0,         // words played since ▶
  solvedNow: 0,      // …and how many of them you got
};

// ---------- Letters ----------

// The answers' language (= the keyboard): "he", "es", "de", "en"; null in the math courses.
function wbLang() {
  return WB_KEYBOARDS[COURSE.learn] ? COURSE.learn : null;
}

const WB_FINALS = { "ך": "כ", "ם": "מ", "ן": "נ", "ף": "פ", "ץ": "צ" };
const WB_FINAL_OF = { "כ": "ך", "מ": "ם", "נ": "ן", "פ": "ף", "צ": "ץ" };
const WB_PLAIN_VOWELS = { "á": "a", "é": "e", "í": "i", "ó": "o", "ú": "u" };

// The keys of this course's keyboard (letters only).
function wbKeySet(lang = wbLang()) {
  return new Set((WB_KEYBOARDS[lang] || []).flat().filter((k) => k !== "enter" && k !== "back"));
}

// One typed character as a letter of this course's keyboard (or null).
function wbLetter(char, lang = wbLang()) {
  let c = String(char || "");
  if (lang === "he") c = WB_FINALS[c] || c;
  else {
    c = c.toLowerCase();
    if (lang === "es") c = c === "ü" ? "u" : WB_PLAIN_VOWELS[c] || c;
    else if (lang === "en") c = WB_PLAIN_VOWELS[c] || c;
  }
  return wbKeySet(lang).has(c) ? c : null;
}

// An answer as its plain letters, or null if it isn't ONE word made only of the keyboard's letters.
function wbLetters(text, lang = wbLang()) {
  if (!lang) return null;
  const clean = String(text || "").replace(/[\u0591-\u05C7]/g, "").trim(); // (no nikud)
  if (!clean) return null;
  const letters = [];
  for (const char of clean) {
    const letter = wbLetter(char, lang);
    if (!letter) return null; // (a space, a dash, a ' or a letter the keyboard doesn't have)
    letters.push(letter);
  }
  return letters;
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

// The answer's letters for the boxes: the everyday spelling (Hebrew), plain letters.
function wbAnswerLetters(entry, lang = wbLang()) {
  return wbLetters(lang === "he" ? wbEveryday(entry.hebrew, entry.english) : entry.hebrew, lang);
}

// The answer as it is typed (with the final letter form), like "שולחן".
function wbAnswerTyped() {
  return wb.answer.map((letter, i) => wbShow(letter, i === wb.answer.length - 1)).join("");
}

// How a letter shows in a box: Hebrew in its final form at the END of the word; others as capitals.
function wbShow(letter, last) {
  if (wbLang() === "he") return last && WB_FINAL_OF[letter] ? WB_FINAL_OF[letter] : letter;
  return letter === "ß" ? "ß" : letter.toUpperCase();
}

// ---------- The words ----------

// Every word this game can ask, in order: the course's levels (easy first), one word each (2–8 letters),
// each answer only once, and (Hebrew) the extra everyday words of word-extra-he.js mixed in.
// Left out: the letter and reading levels (their question isn't an English word: entry.ask / say / promptHe).
function wbBuildPool() {
  const lang = wbLang();
  if (!lang) return [];
  const seen = new Set(), list = [];
  const fits = (w) => {
    if (!w || w.ask || w.say || w.promptHe || !w.english) return false;
    const letters = wbAnswerLetters(w, lang);
    if (!letters || letters.length < WB.shortest || letters.length > WB.longest) return false;
    const answer = "a:" + letters.join(""), question = "q:" + (w.english + "|" + (w.hint || "")).toLowerCase();
    if (seen.has(answer) || seen.has(question)) return false; // (each answer once; each question once)
    seen.add(answer);
    seen.add(question);
    return true;
  };
  const course = DECKS.filter((deck) => !deck.checkpoint && !deck.custom)
    .flatMap((deck) => deck.words.map(forMyGender)).filter(fits);
  const extra = (lang === "he" && typeof WB_EXTRA_HE !== "undefined" ? WB_EXTRA_HE : []).filter(fits);
  // The first WB_EXTRA_START course words, then one extra word after each course word, then whatever is left.
  const WB_EXTRA_START = 20;
  for (let i = 0, j = 0; i < course.length || j < extra.length; ) {
    if (i < course.length) list.push(course[i++]);
    if (i > WB_EXTRA_START && j < extra.length) list.push(extra[j++]);
    else if (i >= course.length && j < extra.length) list.push(extra[j++]);
  }
  return list;
}

// My word bank (saved with my progress, so it follows my account: progress.js mergeWordBank).
//   words = { wordKey → { e: english, h: hebrew (with nikud), n: times played, best: fewest tries (0 = never got it),
//             last: tries the last time (0 = didn't get it), at: when (ms) } }
function wbBank() {
  if (!progress.wb || typeof progress.wb.words !== "object" || !progress.wb.words) progress.wb = { words: {} };
  return progress.wb;
}

// The clue shown for a word (a clearer one from WB_PROMPTS, word-rules.js, if it has one).
function wbPrompt(entry) {
  return WB_PROMPTS[entry.hebrew] || entry.english;
}

// The next word: a met word that is due again (sometimes), else the next new word in order.
function wbPickNext() {
  const bank = wbBank().words;
  const lastKey = wb.entry ? wordKey(wb.entry) : null;
  const levelOf = (w) => (progress.words[wordKey(w)] ? progress.words[wordKey(w)].level : 0);
  const met = wb.pool.filter((w) => bank[wordKey(w)] && wordKey(w) !== lastKey);
  const due = met.filter((w) => !progress.words[wordKey(w)] || isDue(progress.words[wordKey(w)]));
  const fresh = wb.pool.find((w) => !bank[wordKey(w)] && wordKey(w) !== lastKey);
  const weakest = (list) => {
    const low = Math.min(...list.map(levelOf));
    return randomItem(list.filter((w) => levelOf(w) === low));
  };
  if (due.length && (!fresh || Math.random() < WB.reviewShare)) return weakest(due);
  if (fresh) return fresh;
  if (met.length) return weakest(met);
  return wb.pool[0];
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

// The keyboard (made again for each game: the course decides which one).
function wbMakeKeyboard() {
  const lang = wbLang();
  wbKeysEl.replaceChildren();
  wbKeysEl.dir = "ltr"; // (a keyboard is always laid out left to right, even a Hebrew one)
  for (const row of WB_KEYBOARDS[lang]) {
    const line = document.createElement("div");
    line.className = "wb-krow";
    for (const key of row) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "wb-key";
      button.dataset.k = key;
      if (key === "enter") {
        button.classList.add("wb-key-wide", "wb-key-enter");
        setBilingual(button, "Try", "בְּדִיקָה");
      } else if (key === "back") {
        button.classList.add("wb-key-wide");
        button.textContent = "⌫";
        button.setAttribute("aria-label", "Delete · מְחִיקָה");
      } else {
        button.textContent = lang === "he" ? key : wbShow(key, false);
        if (lang === "he") button.lang = "he";
      }
      line.append(button);
    }
    wbKeysEl.append(line);
  }
}

function wbColorKeys() {
  for (const button of wbKeysEl.querySelectorAll(".wb-key")) {
    const state = wb.keys[button.dataset.k];
    button.classList.toggle("right", state === "right");
    button.classList.toggle("near", state === "near");
    button.classList.toggle("miss", state === "miss");
  }
}

// The empty board for a new word: WB.rows rows of boxes.
function wbMakeBoard() {
  wbBoard.replaceChildren();
  wbBoard.dir = wbLang() === "he" ? "rtl" : "ltr"; // (Hebrew fills from the right)
  wbBoard.classList.remove("fade");
  for (let r = 0; r < WB.rows; r++) {
    const row = document.createElement("div");
    row.className = "wb-row";
    for (let i = 0; i < wb.answer.length; i++) {
      const tile = document.createElement("span");
      tile.className = "wb-tile";
      if (wbLang() === "he") tile.lang = "he";
      const face = document.createElement("span");
      face.className = "wb-face";
      tile.append(face);
      row.append(tile);
    }
    wbBoard.append(row);
  }
  wbFit();
}

// The boxes: as big as fit (up to 64 px), so 8 letters still fit on an upright phone.
function wbFit() {
  if (!wb.answer.length) return;
  const area = document.getElementById("wb-board-area");
  const gap = 6;
  const wide = (area.clientWidth - 8 - gap * (wb.answer.length - 1)) / wb.answer.length;
  const tall = (area.clientHeight - 8 - gap * (WB.rows - 1)) / WB.rows;
  const size = Math.max(22, Math.floor(Math.min(64, wide, tall)));
  wbBoard.style.setProperty("--wb-tile", size + "px");
}

// The row being typed: its letters so far.
function wbDrawTyping() {
  const row = wbBoard.children[wb.row];
  if (!row) return;
  [...row.children].forEach((tile, i) => {
    const letter = wb.typed[i];
    tile.firstChild.textContent = letter ? wbShow(letter, i === wb.answer.length - 1) : "";
    tile.classList.toggle("filled", Boolean(letter));
  });
}

function wbShowTop() {
  const count = Object.keys(wbBank().words).length;
  setBilingual(document.getElementById("wb-bank-top"), `🏦 ${count} words`, `🏦 ${count} מִלִּים`);
}

// ---------- Playing ----------

function wbStart() {
  wb.pool = wbBuildPool();
  if (!wb.pool.length) {
    showToast("Word by Word is for the language courses. Pick one with 🌐.", "מִלָּה בְּמִלָּה הוּא לְקוּרְסֵי הַשָּׂפוֹת. בּוֹחֲרִים אֶחָד בַּ־🌐.");
    return;
  }
  wbClearTimers();
  wb.on = true;
  wb.played = 0;
  wb.solvedNow = 0;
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
  wb.entry = entry;
  wb.answer = wbAnswerLetters(entry);
  wb.row = 0;
  wb.typed = [];
  wb.keys = {};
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
  setBilingual(document.getElementById("wb-ask"), `Type the word, letter by letter · ${wb.answer.length} letters`, `כִּתְבוּ אֶת הַמִּלָּה, אוֹת אַחַר אוֹת · ${wb.answer.length} אוֹתִיּוֹת`);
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

function wbEnter() {
  if (!wb.on) return;
  if (wb.phase === "done") { wbNext(); return; } // (Enter on the card = the next word now)
  if (wb.phase !== "typing") return;
  if (wb.typed.length < wb.answer.length) {
    const row = wbBoard.children[wb.row];
    row.classList.remove("shake");
    void row.offsetWidth; // (start the shake again)
    row.classList.add("shake");
    playSound("bump", 0.5);
    showToast(`Fill all ${wb.answer.length} boxes first`, `קֹדֶם מְמַלְּאִים אֶת כָּל ${wb.answer.length} הַמִּשְׁבָּצוֹת`);
    return;
  }
  wbCheck();
}

// Green / yellow / gray for each letter of a try (a letter that is in the word ONCE turns yellow only once).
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

const WB_RANK = { miss: 1, near: 2, right: 3 };

// Check the row: the letters flip one after another, each with its own click.
function wbCheck() {
  wb.phase = "checking";
  const guess = [...wb.typed];
  const result = wbScore(guess, wb.answer);
  const row = wbBoard.children[wb.row];
  [...row.children].forEach((tile, i) => {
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
    });
    wbColorKeys();
    const tries = wb.row + 1;
    if (result.every((r) => r === "right")) { wbFinish(true, tries); return; }
    if (tries >= WB.rows) { wbFinish(false, tries); return; }
    wb.row += 1;
    wb.typed = [];
    wb.phase = "typing";
  });
}

// The word is over: got it in `tries`, or not at all.
function wbFinish(solved, tries) {
  wb.phase = "done";
  wb.played += 1;
  if (solved) wb.solvedNow += 1;
  // My word bank, and the flashcard review (right = got it in WB.knewIt tries or fewer).
  const entry = wb.entry;
  const bank = wbBank().words, key = wordKey(entry);
  const had = bank[key];
  bank[key] = {
    e: entry.english, h: entry.hebrew,
    n: (had ? had.n || 0 : 0) + 1,
    best: solved ? (had && had.best ? Math.min(had.best, tries) : tries) : had ? had.best || 0 : 0,
    last: solved ? tries : 0,
    at: Date.now(),
  };
  try { recordAnswer(entry, solved && tries <= WB.knewIt); } catch (error) { reportProblem(error); }
  saveProgress(); // (recordAnswer saves too; this one is for the bank if it failed)
  wbShowTop();

  const rows = [...wbBoard.children];
  if (solved) {
    const winRow = rows[wb.row];
    winRow.classList.add("win");
    playSound("correct");
  } else {
    playSound("wrong");
  }
  // The wrong rows dissolve (all of them, if you didn't get it), then the board fades and the card shows.
  wbLater(solved ? WB.winPause : 0.5, () => {
    rows.forEach((row, r) => {
      if (solved && r === wb.row) return;
      if (r > wb.row) row.classList.add("gone"); // (the empty rows just go)
      else row.classList.add("dissolve");
    });
    wbLater(WB.dissolveTime, () => {
      wbBoard.classList.add("fade");
      wbLater(WB.cardPause, () => wbShowCard(solved, tries));
    });
  });
}

// The card: the English, the Hebrew with nikud, and how it went. Then the voice, then the next word.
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
  // Without nikud it is written with more letters (שֻׁלְחָן → שולחן)? Say so under it: that's what was typed.
  const plain = document.getElementById("wb-card-plain");
  const typedForm = wbAnswerTyped();
  const differs = wbLang() === "he" && typedForm !== String(entry.hebrew).replace(/[\u0591-\u05C7]/g, "");
  plain.hidden = !differs;
  if (differs) setBilingual(plain, `Without nikud: ${typedForm}`, `בְּלִי נִקּוּד: ${typedForm}`);
  const line = document.getElementById("wb-card-line");
  line.className = "wb-card-line " + (solved ? "yes" : "no");
  if (!solved) setBilingual(line, "Not this time. Here it is:", "הַפַּעַם לֹא. הִנֵּה הִיא:");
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

// Slide to the next word. (Hebrew reads right to left, so the next word comes in from the left.)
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
  else wbType(key);
});

window.addEventListener("keydown", (event) => {
  if (!wb.on || wbEl.hidden || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === "Enter") { event.preventDefault(); wbEnter(); return; }
  if (event.key === "Backspace") { event.preventDefault(); wbBack(); return; }
  if (event.key === " " && wb.phase === "done") { event.preventDefault(); wbNext(); return; }
  if (event.key.length !== 1) return;
  let letter = wbLetter(event.key);
  if (!letter && wbLang() === "he") letter = WB_QWERTY_HEBREW[event.key.toLowerCase()] || null; // (an English keyboard)
  if (letter) { event.preventDefault(); wbType(letter); }
});

wbCard.addEventListener("click", () => { if (wb.phase === "done") wbNext(); });
document.getElementById("wb-exit").addEventListener("click", wbLeave);
const wbMute = document.getElementById("wb-mute");
wbMute.textContent = muted ? "🔇" : "🔊";
wbMute.addEventListener("click", () => { wbMute.textContent = toggleMute() ? "🔇" : "🔊"; });
const wbVoice = document.getElementById("wb-voice");
wbVoice.style.opacity = voiceOn ? "1" : "0.4";
wbVoice.addEventListener("click", () => { toggleVoice(); wbVoice.style.opacity = voiceOn ? "1" : "0.4"; });
document.getElementById("wb-bank-button").addEventListener("click", wbOpenBank);
document.getElementById("wb-bank-close").addEventListener("click", () => { document.getElementById("wb-bank").hidden = true; });
window.addEventListener("resize", () => { if (wb.on) wbFit(); });
wbShowBankCount();

// ▶ on Word by Word's page starts it (game.js asks SOLO_GAMES, site.js). No "How much Hebrew do you know?"
// first: this game doesn't use the Auto level.
SOLO_GAMES.word = { start: wbStart, noLevelAsk: true };
