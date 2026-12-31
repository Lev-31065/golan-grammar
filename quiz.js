// quiz.js — the Hebrew question popup.
//
// Other code opens it like this:
//     openQuiz({ title: "Earn the hammer", onCorrect: () => { ...reward... } });
// Rules:
//   • Right answer → it turns green and stays for a moment, then onCorrect() runs (you get your reward)
//     and the popup closes, or shows the next question if onCorrect() opened one.
//   • Wrong answer → you see the right answer, wait 3 seconds, then get a NEW question.
//   • Closing the popup doesn't skip the wait — reopening it makes you finish waiting.
//
// Which word gets asked comes from progress.js (the flashcard memory).
// What gets read out loud (speech.js):
//   • New question → the English is read.
//   • Wrong answer → the right Hebrew answer is read during the wait.
//   • Right answer → the Hebrew, then English + Hebrew once more, then English + Hebrew
//     for every word you missed along the way. The top card shows each pair as it's read.
//   • A new question always stops whatever is still being read.

const WRONG_ANSWER_WAIT = 3; // seconds
const RIGHT_ANSWER_HOLD = 800; // milliseconds: a right answer stays on the screen in green this long (Market Traders: MK.quizHold)

const quiz = {
  open: false,
  entry: null,          // the word being asked right now
  locked: false,        // true after you've picked an answer (so you can't click twice)
  onCorrect: null,
  hold: 0,        // stay open this long after a right answer, in milliseconds
  finish: null,   // while the right answer is green: what happens next
  waitUntil: 0,         // time (in ms) when the wrong-answer wait ends
  timer: null,
  missed: [],           // words you got wrong since your last right answer (read again at the end)
};

const quizKept = new Map(); // the questions closed before an answer: keep → { entry, choices } (openQuiz)

const quizEl = document.getElementById("quiz");
const quizTitle = document.getElementById("quiz-title");
const quizPrompt = document.getElementById("quiz-prompt");
const quizHint = document.getElementById("quiz-hint");
const quizChoices = document.getElementById("quiz-choices");
const quizFeedback = document.getElementById("quiz-feedback");
const quizCloseButton = document.getElementById("quiz-close");

// Shuffle a list into random order (the "Fisher–Yates" shuffle).
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// Build 4 answer choices: the right one + up to 3 wrong ones, in random order.
// A masculine and a feminine answer that only differ in one vowel at the end, like רוֹצֶה / רוֹצָה,
// קוֹנֶה / קוֹנָה or יָפֶה / יָפָה (segol ֶ or qamats ָ before a last ה), are never both choices:
// that is too mean (Daniel 2026-12-09). Other look-alikes, like בַּבַּיִת / בְּבַיִת, stay: they teach something.
function genderVowelBlind(hebrew) {
  return String(hebrew).replace(/[ֶָ](?=ה(?:[\s.,!?"״׳'־]|$))/g, "•").trim();
}
function tooAlike(a, b) {
  return a === b || genderVowelBlind(a) === genderVowelBlind(b);
}
// May `answer` join these choices? (Not the same as one of them, and not too alike.)
function fitsWith(choices, answer) {
  return !choices.some((other) => tooAlike(other, answer));
}

function buildChoices(entry) {
  const choices = [entry.hebrew];
  for (const wrong of shuffle([...(entry.wrong || [])])) {
    if (choices.length < 4 && fitsWith(choices, wrong)) choices.push(wrong);
  }
  // Not enough tricky answers? Borrow answers from other words in the same level
  // (simple words first, then anything).
  // (forMyGender: borrow the masculine or feminine version, whichever this player uses.)
  const home = homeLevelOf.has(entry) ? homeLevelOf.get(entry).words.map(forMyGender) : WORDS;
  const simple = shuffle(home.filter((w) => !(w.wrong && w.wrong.length >= 3)));
  const anything = shuffle([...home]);
  for (const other of [...simple, ...anything]) {
    if (choices.length < 4 && fitsWith(choices, other.hebrew)) choices.push(other.hebrew);
  }
  return shuffle(choices);
}

// closable: false hides the ✕ button, so you MUST answer (used for rocks).
// titleHe is the Hebrew for the title (shown underneath it).
// entry = ask THIS word (and again after a wrong answer), like a race gate's word.
// avoid = never this word (like the word on the race gate just ahead).
// hold = how long the window stays after a right answer, with the answer in green (milliseconds); onCorrect runs after
// that. Does onCorrect open the next question? Then the window never goes away in between. onCorrect gets
// { closed: true } when the window was closed while it was green (✕, knocked out…): the answer counts, but ask nothing more.
// keep = a name for this question's place ("tree 12"): closed with ✕ before answering? Opening it again with the same name
// asks the SAME question, with the same answers (Daniel 2026-12-31: ✕ was a way to get an easier one).
// onRight = something that can't wait for that: it runs at the very moment of the right answer (grabbing the flag).
function openQuiz({ title, titleHe, onCorrect, onRight = null, closable = true, entry = null, avoid = null, hold = RIGHT_ANSWER_HOLD, keep = null }) {
  quiz.keep = keep;
  quiz.open = true;
  quiz.hold = hold;
  quiz.finish = null;
  quiz.fixedEntry = entry;
  quiz.avoid = avoid;
  quiz.onCorrect = onCorrect;
  quiz.onRight = onRight;
  quiz.closable = closable;
  quizCloseButton.hidden = !closable;
  setBilingual(quizTitle, title, titleHe);
  quizEl.hidden = false;
  askOrWait();
}

function closeQuiz() {
  if (quiz.finish) { quiz.finish(true); return; } // (closed while the right answer was green)
  const wasOpen = quiz.open;
  quiz.open = false;
  quizEl.hidden = true;
  clearInterval(quiz.timer);
  // Closed without getting one right? Still read back the words you missed.
  if (wasOpen && quiz.missed.length > 0) {
    const missed = quiz.missed;
    quiz.missed = [];
    quizSafely("voice", () => speakSteps(speechInstead() || missed.map((entry) => ({ card: entry, lines: [englishLine(entry), hebrewLine(entry)] }))));
  }
}

// The game itself is over (or I left it): close the question, and forget a reward that was about to come.
function dropQuiz() {
  quiz.finish = null;
  closeQuiz();
}

// If you still have to wait from a wrong answer, show a countdown first.
function askOrWait() {
  clearInterval(quiz.timer);
  if (performance.now() < quiz.waitUntil) {
    quizChoices.innerHTML = "";
    quizPrompt.textContent = "⏳";
    quizHint.hidden = true;
    const tick = () => {
      const secondsLeft = Math.ceil((quiz.waitUntil - performance.now()) / 1000);
      if (secondsLeft <= 0) return askOrWait();
      quizFeedback.className = "quiz-feedback";
      setBilingual(quizFeedback, `Next question in ${secondsLeft}…`, `הַשְּׁאֵלָה הַבָּאָה בְּעוֹד ${secondsLeft}…`);
    };
    tick();
    quiz.timer = setInterval(tick, 200);
    return;
  }
  showNewQuestion();
}

function showNewQuestion() {
  const kept = quiz.keep ? quizKept.get(quiz.keep) : null;
  quiz.entry = quiz.fixedEntry || (kept && kept.entry) || pickNextWord(quiz.avoid);
  quiz.locked = false;
  quizPrompt.textContent = quiz.entry.english;
  quizPrompt.lang = PROMPT_LANG; // (the German course asks in Hebrew: right-to-left)
  quizPrompt.dir = PROMPT_RTL ? "rtl" : "ltr";
  // The line above it: usually "How do you say this in Hebrew?"; the reading levels have their own.
  const ask = quiz.entry.ask || (MATH_COURSE ? ["Choose the right answer", "בחרו את התשובה הנכונה"] : ["How do you say this in Hebrew?", "אֵיךְ אוֹמְרִים אֶת זֶה בְּעִבְרִית?"]);
  setBilingual(document.getElementById("quiz-ask"), ask[0], ask[1]);
  // Math: a question with a picture (a graph, a shape) shows it under the question (math-pic.js).
  if (typeof showQuizPic === "function") showQuizPic(quizPrompt, quiz.entry);
  // The hint (like the infinitive "לֶאֱכֹל"), if this word has one.
  quizHint.hidden = !quiz.entry.hint;
  quizHint.textContent = quiz.entry.hint ? `(${quiz.entry.hint})` : "";
  setBilingual(quizFeedback, "");
  quizFeedback.className = "quiz-feedback";

  // Make one button per choice. (Before the voice starts, so a voice problem can never
  // stop the answers from showing up.)
  quizChoices.innerHTML = "";
  let choices;
  try {
    choices = kept ? kept.choices : buildChoices(quiz.entry);
  } catch (error) {
    // Something went wrong picking wrong answers: use 3 random other words instead.
    reportProblem(error);
    choices = shuffle([quiz.entry.hebrew, ...shuffle(WORDS.filter((w) => w.hebrew !== quiz.entry.hebrew)).slice(0, 3).map((w) => w.hebrew)]);
  }
  if (quiz.keep) quizKept.set(quiz.keep, { entry: quiz.entry, choices });
  // Long sentences get smaller text so they fit in the buttons.
  quizChoices.classList.toggle("long", choices.some((hebrew) => hebrew.length > 22));
  choices.forEach((hebrew, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quiz-choice";
    button.lang = ANSWER_LANG;
    button.dir = ANSWER_RTL ? "rtl" : "ltr"; // Hebrew reads right-to-left (Spanish: left-to-right)
    button.textContent = hebrew;
    button.dataset.key = index + 1;  // shows a small 1–4 for keyboard players
    button.addEventListener("click", () => choose(button));
    quizChoices.appendChild(button);
  });

  // Stop anything still being read, and read the new English word.
  try {
    speakSteps([{ card: null, lines: [englishLine(quiz.entry)] }]);
  } catch (error) {
    reportProblem(error);
  }
}

// Run some extra (a sound, the voice, a message, saving): if it goes wrong on some phone,
// show "⚠️ Problem" and carry on. (2026-11-17: on one iPhone the popup closed after a right
// answer and the reward never came: probably something here broke and stopped the rest.)
function quizSafely(what, action) {
  try { action(); } catch (error) { reportProblem(error, what); }
}

function choose(button) {
  if (quiz.locked) return;
  quiz.locked = true;
  if (quiz.keep) quizKept.delete(quiz.keep); // (answered: next time a new one)
  const correctAnswer = quiz.entry.hebrew;
  const isRight = button.textContent === correctAnswer;
  // Only a FIRST try counts (Daniel 2026-12-13). Missed this word already in this popup (it was just
  // shown in green)? Then a right answer now does not count for my level, my word list or points.
  const retry = quiz.missed.includes(quiz.entry);
  // Playing on Auto? Your answer may move your level (game.js).
  if (!retry) quizSafely("auto level", () => autoLevelAnswer(isRight, quiz.entry));

  if (isRight) {
    const onCorrect = quiz.onCorrect; // (the reward: kept safe here before anything else runs)
    quizSafely("sound", () => playSound("correct"));
    if (!retry) quizSafely("saving", () => recordAnswer(quiz.entry, true));
    // Right the FIRST time (nothing missed on this question)? In the race: a corn stalk for my farm (race-game.js).
    if (quiz.missed.length === 0 && typeof raceFirstTry === "function") quizSafely("corn", raceFirstTry);
    // Read it back: Hebrew, then English + Hebrew, then every word you missed.
    const entry = quiz.entry;
    // (No card for the first one: the window is still up then, with the word in green.)
    const steps = [{ card: null, lines: [hebrewLine(entry)] }, { card: entry, lines: [englishLine(entry), hebrewLine(entry)] }];
    for (const missedEntry of quiz.missed) {
      steps.push({ card: missedEntry, lines: [englishLine(missedEntry), hebrewLine(missedEntry)] });
    }
    quiz.missed = [];
    // The answer turns green and the window stays for a moment (Daniel 2026-12-30: in all the games; before that
    // it closed right away). Then the reward, or the next question in the same window.
    quiz.finish = (closed) => {
      quiz.finish = null;
      clearInterval(quiz.timer);
      quiz.open = false;
      // The reward ALWAYS runs, even if something else went wrong.
      if (onCorrect) quizSafely("reward", () => onCorrect({ closed: closed === true }));
      if (!quiz.open) closeQuiz(); // (no next question: now the window goes away)
    };
    clearInterval(quiz.timer);
    quiz.timer = setTimeout(() => { if (quiz.finish) quiz.finish(false); }, quiz.hold);
    button.classList.add("correct");
    quizFeedback.className = "quiz-feedback good";
    quizSafely("message", () => setBilingual(quizFeedback, "✅ Correct!", "נָכוֹן!"));
    if (quiz.onRight) quizSafely("reward now", quiz.onRight);
    quizSafely("voice", () => speakSteps(speechInstead() || steps));
  } else {
    quizSafely("sound", () => playSound("wrong"));
    if (!retry) quizSafely("saving", () => recordAnswer(quiz.entry, false));
    // Remember it for the read-back, and say the right answer in Hebrew now.
    if (!quiz.missed.includes(quiz.entry)) quiz.missed.push(quiz.entry);
    quizSafely("voice", () => speakSteps([{ card: null, lines: [hebrewLine(quiz.entry)] }]));
    button.classList.add("wrong");
    // Light up the right answer in green so you learn it.
    for (const other of quizChoices.children) {
      if (other.textContent === correctAnswer) other.classList.add("correct");
    }
    quiz.waitUntil = performance.now() + WRONG_ANSWER_WAIT * 1000;
    quizFeedback.className = "quiz-feedback bad";
    setBilingual(quizFeedback, `❌ The answer is ${correctAnswer}`, `הַתְּשׁוּבָה הַנְּכוֹנָה: ${correctAnswer}`);
    // After a moment, switch to the countdown and then a new question.
    quiz.timer = setTimeout(() => { if (quiz.open) askOrWait(); }, 1800);
  }
}

quizCloseButton.addEventListener("click", () => closeQuiz()); // (looked up at the click: the market adds to closeQuiz)

// Keyboard players can press 1, 2, 3 or 4 to answer.
window.addEventListener("keydown", (event) => {
  if (!quiz.open) return;
  const number = parseInt(event.key, 10);
  if (number >= 1 && number <= 4 && quizChoices.children[number - 1]) {
    choose(quizChoices.children[number - 1]);
  }
  if (event.key === "Escape" && quiz.closable) closeQuiz();
});

// Something more urgent to say than the read-back after a popup, or null. In the race: the question
// on the gate just ahead (a hit question answered right before a gate used to keep reading words
// back over it, so the gate's question was never heard: Spanish tester, 2026-12-13). race-game.js
// sets quizSpeechInstead.
function speechInstead() {
  try { return typeof quizSpeechInstead === "function" ? quizSpeechInstead() : null; } catch (error) { return null; }
}
