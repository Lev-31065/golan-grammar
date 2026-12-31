// progress.js — remembers how well you know each word, like a flashcard app.
//
// The idea is called "spaced repetition":
//   • A NEW word, or one you just got WRONG, comes back again very soon.
//   • Each time you get a word right IN A ROW, it waits longer before coming back:
//     a few questions → a few minutes → the next playing session or a day → a few days → ...
//   • Get it wrong at any point and it starts over.
// The waiting times live in rules.js (REVIEW_STEPS), so they're easy to change.
//
// Where it's saved:
//   • Not logged in → on this phone only (in the browser's "localStorage").
//   • Logged in → on this phone AND in your account (account.js uploads it),
//     so it follows you to any phone or computer.
//
// quiz.js uses it like this:
//     pickNextWord()               → which word to ask next
//     recordAnswer(entry, true)    → you got it right (false = wrong)

const GUEST_PROGRESS_KEY = "golan-progress-v1"; // the phone's storage slot for "not logged in"
let progressKey = GUEST_PROGRESS_KEY;           // the slot we're using right now

function emptyProgress() {
  return { session: 0, lastSessionStart: 0, questionCount: 0, words: {}, pointsBy: {} };
}

function loadProgressFrom(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && saved.words) return withPoints(saved);
  } catch {}
  return emptyProgress();
}

let progress = loadProgressFrom(GUEST_PROGRESS_KEY);

// account.js sets this to a function that uploads progress to your account.
let onProgressSaved = null;

function saveProgress() {
  try { localStorage.setItem(progressKey, JSON.stringify(progress)); } catch {}
  if (onProgressSaved) onProgressSaved();
}

// A "playing session" starts when you open the game, but only if it's been a
// while since the last one. (Opening the game 3 times in 10 minutes is one session.)
function startSessionIfNeeded() {
  if (Date.now() - progress.lastSessionStart > SESSION_GAP_HOURS * 60 * 60 * 1000) {
    progress.session++;
    progress.lastSessionStart = Date.now();
    saveProgress();
  }
}
startSessionIfNeeded();

// Combine two sets of progress (for example, this phone's and your account's).
// For each word, keep whichever one you answered most recently.
function mergeProgress(a, b) {
  withPoints(a);
  withPoints(b);
  const merged = {
    tag: a.tag, // (this phone's own counter name: never take the other copy's, see myPointsTag)
    pointsBy: mergeCounts(a.pointsBy, b.pointsBy),
    session: Math.max(a.session || 0, b.session || 0),
    lastSessionStart: Math.max(a.lastSessionStart || 0, b.lastSessionStart || 0),
    questionCount: Math.max(a.questionCount || 0, b.questionCount || 0),
    words: { ...a.words },
    // Auto level: keep whichever one changed most recently.
    auto: ((a.auto && a.auto.updated) || 0) >= ((b.auto && b.auto.updated) || 0) ? a.auto : b.auto,
    autoEs: ((a.autoEs && a.autoEs.updated) || 0) >= ((b.autoEs && b.autoEs.updated) || 0) ? a.autoEs : b.autoEs,
    autoDe: ((a.autoDe && a.autoDe.updated) || 0) >= ((b.autoDe && b.autoDe.updated) || 0) ? a.autoDe : b.autoDe,
    autoEn: ((a.autoEn && a.autoEn.updated) || 0) >= ((b.autoEn && b.autoEn.updated) || 0) ? a.autoEn : b.autoEn,
    autoMh: ((a.autoMh && a.autoMh.updated) || 0) >= ((b.autoMh && b.autoMh.updated) || 0) ? a.autoMh : b.autoMh,
    autoMe: ((a.autoMe && a.autoMe.updated) || 0) >= ((b.autoMe && b.autoMe.updated) || 0) ? a.autoMe : b.autoMe,
  };
  for (const [key, record] of Object.entries(b.words || {})) {
    const other = merged.words[key];
    const newer = !other
      || (record.seen || 0) > (other.seen || 0)
      || ((record.seen || 0) === (other.seen || 0) && record.level > other.level);
    // (best = the highest level this word ever reached: keep the higher one, whichever record wins.)
    const best = Math.max(bestLevel(record), other ? bestLevel(other) : 0);
    if (newer) merged.words[key] = record;
    merged.words[key].best = best;
  }
  merged.look = a.look || b.look;    // the look I picked (looks.js)
  merged.mount = a.mount || b.mount; // the mount I picked
  merged.pet = a.pet || b.pet;       // the pet I picked
  merged.pets = a.pets || b.pets;    // the animals I take along (up to 3)
  // The course I'm in (course.js): the one picked most recently, on either phone.
  merged.course = ((a.course && a.course.at) || 0) >= ((b.course && b.course.at) || 0) ? a.course : b.course;
  merged.farm = pickFarm(a.farm, b.farm); // my farm: its food and the points waiting (farm.js)
  // Everything I bought in the shop, on either phone (each one only once, so nothing is paid twice).
  merged.owned = [...new Set([...(a.owned || []), ...(b.owned || [])])];
  // What I paid for each (the higher one, if the two copies differ: never anything for free), and the
  // points forgiven once after the 2026-12-13 price rise (looks.js settlePrices).
  merged.paid = mergeCounts(a.paid, b.paid);
  merged.forgiven = Math.max(a.forgiven || 0, b.forgiven || 0);
  merged.paidV = Math.max(a.paidV || 0, b.paidV || 0) || undefined;
  merged.assist = a.assist !== undefined ? a.assist : b.assist; // assisted steering on or off (game.js setAssist)
  merged.tower = mergeTowerTimes(a.tower, b.tower); // Gamla Tower's time records (tower-game.js towerRecords)
  merged.wb = mergeWordBank(a.wb, b.wb); // Word by Word's word bank (word/word-game.js wbBank)
  merged.mk = mergeMarket(a.mk, b.mk); // Market Traders (market/market-game.js mkSave)
  return merged;
}

// Two copies of my Market Traders saves: for each country, the one played most recently (its money, things and
// album go together, so they're never mixed); the album keeps everything ever found on either.
function mergeMarket(a, b) {
  if (!a || !a.c) return b;
  if (!b || !b.c) return a;
  const newer = (a.at || 0) >= (b.at || 0) ? a : b, older = newer === a ? b : a;
  const c = { ...older.c, ...newer.c };
  for (const id of Object.keys(c)) {
    const album = { ...((older.c[id] && older.c[id].album) || {}), ...((newer.c[id] && newer.c[id].album) || {}) };
    c[id] = { ...c[id], album };
  }
  // (who I am, market-me.js: the one changed last)
  const me = !a.me ? b.me : !b.me ? a.me : (a.me.at || 0) >= (b.me.at || 0) ? a.me : b.me;
  return me ? { at: Math.max(a.at || 0, b.at || 0), c, me } : { at: Math.max(a.at || 0, b.at || 0), c };
}

// Two copies of my Gamla Tower records: the fastest times from both (each game once), and the later day's best.
function mergeTowerTimes(a, b) {
  if (!a || !Array.isArray(a.list)) return b;
  if (!b || !Array.isArray(b.list)) return a;
  const seen = new Set(), list = [];
  for (const run of [...a.list, ...b.list].sort((x, y) => x.t - y.t)) {
    if (seen.has(run.at)) continue;
    seen.add(run.at);
    list.push(run);
  }
  const day = (a.day || "") >= (b.day || "") ? a.day : b.day;
  const dayBests = [a, b].filter((copy) => copy.day === day && copy.dayBest).map((copy) => copy.dayBest);
  // The streak: the longest ever = the bigger one; the one going on now = the copy that changed it last.
  const later = (a.streakAt || 0) >= (b.streakAt || 0) ? a : b;
  return {
    list: list.slice(0, TOWER_TIMES_KEPT), day, dayBest: dayBests.length ? Math.min(...dayBests) : 0,
    bestStreak: Math.max(a.bestStreak || 0, b.bestStreak || 0), streak: later.streak || 0, streakAt: later.streakAt || 0,
  };
}
// Two copies of my Word by Word bank: every word from both; for a word in both, the later "last" and
// "at", the bigger count, and the best result (fewest tries; 0 = never got it).
function mergeWordBank(a, b) {
  if (!a || !a.words) return b;
  if (!b || !b.words) return a;
  const words = { ...a.words };
  for (const [key, word] of Object.entries(b.words)) {
    const other = words[key];
    if (!other) { words[key] = word; continue; }
    const later = (word.at || 0) >= (other.at || 0) ? word : other;
    const bests = [word.best, other.best].filter(Boolean);
    words[key] = { ...later, n: Math.max(word.n || 0, other.n || 0), best: bests.length ? Math.min(...bests) : 0 };
  }
  return { words };
}
const TOWER_TIMES_KEPT = 5; // (= TOWER.bestTimesKept: progress.js loads before tower-rules.js)

// Two copies of my farm (farm.js): keep the one that was really USED most recently (food added or
// points collected: `used`). A brand-new farm that was never used never wins over a used one, so a
// fresh phone can't wipe out the food and points waiting on my account.
function pickFarm(a, b) {
  if (!a) return b;
  if (!b) return a;
  return (b.used || 0) > (a.used || 0) ? b : a;
}

// Called by account.js when someone logs in (userId + their saved progress
// from the account) or logs out (userId = null).
function switchProgressOwner(userId, accountData) {
  if (!userId) {
    progressKey = GUEST_PROGRESS_KEY;
    progress = loadProgressFrom(GUEST_PROGRESS_KEY);
    startSessionIfNeeded();
    return;
  }
  progressKey = GUEST_PROGRESS_KEY + "-" + userId;
  let merged = mergeProgress(loadProgressFrom(progressKey), accountData && accountData.words ? accountData : emptyProgress());
  // Words practiced before logging in get added to the account (then the guest slot is emptied).
  const guest = loadProgressFrom(GUEST_PROGRESS_KEY);
  if (Object.keys(guest.words).length > 0) {
    const mine = merged;
    merged = mergeProgress(merged, guest);
    // But the account's own Auto level wins over one played as a guest (Daniel 2026-12-14: playing
    // a low level logged out, then logging in, had replaced his level). A new account takes the guest's.
    for (const slot of ["auto", "autoEs", "autoDe", "autoEn", "autoMh", "autoMe"]) if (mine[slot]) merged[slot] = mine[slot];
    try { localStorage.removeItem(GUEST_PROGRESS_KEY); } catch {}
  }
  progress = merged;
  saveProgress();
  startSessionIfNeeded();
}

// Each word gets a name made of its English + Hebrew, e.g. "dog|כֶּלֶב".
function wordKey(entry) {
  return entry.english + "|" + entry.hebrew;
}

// Is this word due to come back yet? (Whichever comes first: enough questions,
// enough minutes/days, or enough playing sessions.)
function isDue(record) {
  return progress.questionCount >= record.dueQuestion
      || Date.now() >= record.dueTime
      || progress.session >= record.dueSession;
}

let lastAskedKey = null; // so you never get the same word twice in a row

// avoid = a word NOT to pick right now (optional).
// fits = (optional) a test a word should pass, like Gamla Tower's "answers not too long". It is SOFT:
// if no word of the level passes it, any word can still be asked.
function pickNextWord(avoid, fits) {
  levelCheck(); // (my real level, the same in every game: game.js)
  const avoidKey = avoid ? wordKey(avoid) : null;
  const notLast = WORDS.filter((w) => wordKey(w) !== lastAskedKey && wordKey(w) !== avoidKey);
  const anyWord = notLast.length > 0 ? notLast : WORDS;
  const fitting = fits ? anyWord.filter(fits) : anyWord;
  const pool = fitting.length > 0 ? fitting : anyWord;

  // 0) Auto is still FINDING your level: no reviews (Daniel 2026-12-14). Every question is a
  //    word from the level being tried that you haven't been asked yet while trying it, so each
  //    answer says something new about whether this level fits you.
  const placing = placementPick(pool);
  if (placing) { lastAskedKey = wordKey(placing); return placing; }

  // Auto has FOUND your level: AUTO_LEVEL.formsShare of the questions can come from that level's C part
  // ("more forms"). Those answers don't move your level (game.js autoLevelAnswer).
  // (Off since 2026-12-21e, formsShare 0: the C levels are now steps of Auto's own ladder.)
  const forms = autoFormsPool(avoidKey);
  const choice = forms.length > 0 && Math.random() < AUTO_LEVEL.formsShare ? flashcardPick(forms) : flashcardPick(pool);
  lastAskedKey = wordKey(choice);
  return choice;
}

// The questions of the C part of the level Auto is playing now (or none: not on Auto, Auto still
// finding your level, or that level has no C part).
function autoFormsPool(avoidKey) {
  if (typeof playingAuto !== "function" || !playingAuto()) return [];
  const auto = autoState();
  if (auto.placing || currentDeckId !== auto.deckId) return [];
  const level = findDeck(currentDeckId);
  if (!level || !level.formsDeck) return [];
  return level.formsDeck.words.map(forMyGender).filter((w) => wordKey(w) !== lastAskedKey && wordKey(w) !== avoidKey);
}

// Which word of a list to ask, the flashcard way.
function flashcardPick(pool) {
  // 1) Words you've seen that are due again. Weakest ones (lowest level) first.
  const due = pool.filter((w) => progress.words[wordKey(w)] && isDue(progress.words[wordKey(w)]));
  let choice = null;
  if (due.length > 0) {
    const lowest = Math.min(...due.map((w) => progress.words[wordKey(w)].level));
    choice = randomItem(due.filter((w) => progress.words[wordKey(w)].level === lowest));
  }

  // 2) Nothing due? Teach a brand-new word.
  if (!choice) {
    const fresh = pool.filter((w) => !progress.words[wordKey(w)]);
    if (fresh.length > 0) choice = randomItem(fresh);
  }

  // 3) You've seen every word and none are due? Ask the one that's closest to
  //    coming back (the lowest level), so the game can always ask something.
  if (!choice) {
    const lowest = Math.min(...pool.map((w) => progress.words[wordKey(w)].level));
    choice = randomItem(pool.filter((w) => progress.words[wordKey(w)].level === lowest));
  }
  return choice;
}

// Is this a C question ("more forms") MIXED INTO another level (autoFormsPool)? Then it doesn't move
// the Auto level. (On a C level itself, its questions count like any level's: they ARE that level.)
function isFormsQuestion(entry) {
  const home = entry && homeLevelOf.get(entry);
  const playing = findDeck(currentDeckId);
  return Boolean(home && home.forms && !(playing && playing.forms));
}

// While Auto is finding your level: a word from the level being tried that wasn't asked yet while
// trying it (or null when we aren't finding a level right now, so the normal flashcard order is used).
// The words you miss still come back later as usual, once your level is found.
const placementAsked = new Set();
let placementDeck = null;
function placementPick(pool) {
  if (typeof playingAuto !== "function" || !playingAuto()) return null;
  const auto = autoState();
  if (!auto.placing || currentDeckId !== auto.deckId) return null;
  if (placementDeck !== currentDeckId) { placementAsked.clear(); placementDeck = currentDeckId; }
  let fresh = pool.filter((w) => !placementAsked.has(wordKey(w)));
  if (fresh.length === 0) { placementAsked.clear(); fresh = pool; } // (asked them all: start again)
  const choice = randomItem(fresh);
  placementAsked.add(wordKey(choice));
  return choice;
}

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// A word you "know well": its mastery score reached MASTERY.knownAt (rules.js). A right answer adds 1,
// a wrong one takes MASTERY.wrongCosts away, so a lucky guess or two is not enough, but one slip
// here and there does not wipe it out either (Daniel 2026-12-13).
// (Older saved words have no score yet: right 3 times in a row then counted as known, so those start at knownAt.)
function masteryScore(record) {
  if (record.score !== undefined) return record.score;
  return (record.level || 0) >= 3 ? MASTERY.knownAt : record.level || 0;
}
function knowsWell(record) {
  return masteryScore(record) >= MASTERY.knownAt;
}

// For the home screen: how many words you've practiced, and how many you know well
// (see knowsWell).
let ownWordKeys = null; // (made the first time it is needed: every word of this course, as saved keys)
function progressSummary() {
  // (Only this course's words. A word is saved as "question|answer": Hebrew answers = the Hebrew course;
  // a Hebrew question with a non-Hebrew answer = German; neither Hebrew = Spanish.)
  const hebrew = /[א-ת]/;
  const course = (key) => {
    const bar = key.lastIndexOf("|");
    if (hebrew.test(key.slice(bar + 1))) return "he";
    return hebrew.test(key.slice(0, bar)) ? "de" : "es";
  };
  const mine = SPANISH_LEVELS ? "es" : HEBREW_SPEAKERS ? "de" : "he";
  // (German and English both have Hebrew questions: there, count only the words of this course's own levels.)
  // (Math: only the questions of the math levels count.)
  if ((HEBREW_SPEAKERS || MATH_LEVELS) && !ownWordKeys) {
    ownWordKeys = new Set();
    for (const deck of DECKS) for (const word of deck.words) {
      ownWordKeys.add(wordKey(word));
      if (word.feminine) ownWordKeys.add(wordKey(word.feminine));
    }
  }
  const records = Object.entries(progress.words)
    .filter(([key]) => (MATH_LEVELS || course(key) === mine) && (!ownWordKeys || ownWordKeys.has(key)))
    .map(([, record]) => record);
  return {
    practiced: records.length,
    known: records.filter(knowsWell).length,
  };
}

// For the lobby: how many words of one deck you know well, out of how many.
function deckProgress(deck) {
  const known = deck.words.map(forMyGender).filter((w) => {
    const record = progress.words[wordKey(w)];
    return record && knowsWell(record);
  }).length;
  return { known, total: deck.words.length };
}

// ---------- Mastery points ----------
// The highest flashcard level a word has ever reached. (Older saved words have no `best` yet:
// for them it is the level they are at now.)
function bestLevel(record) {
  return Math.max(record.best || 0, record.level || 0);
}

// My mastery points: 1 for EVERY right answer (Daniel 2026-12-10). Wrong answers take nothing away.
// They are counted in progress.pointsBy: one count per phone (or per guest/account slot on a phone),
// like { "k3x9q": 120, "old": 37 }. When two copies are combined (this phone + the account), each
// count keeps the bigger number, and my points are all the counts added up. That way the same right
// answers are never counted twice, however often the copies are combined, and none get lost.
// "old" = the points I had before this rule (back then: 1 for every flashcard level a word climbed).
function masteryPoints() {
  let points = 0;
  for (const count of Object.values(withPoints(progress).pointsBy)) points += count || 0;
  return points;
}

// (Older saved progress has no pointsBy yet: its points the old way become its "old" count.)
function withPoints(saved) {
  if (!saved.pointsBy) {
    let old = 0;
    for (const record of Object.values(saved.words || {})) old += bestLevel(record);
    saved.pointsBy = old > 0 ? { old } : {};
  }
  return saved;
}
function mergeCounts(a, b) {
  const merged = Object.assign({}, a || {});
  for (const [key, count] of Object.entries(b || {})) merged[key] = Math.max(merged[key] || 0, count || 0);
  return merged;
}
// This copy's own count name (made up once, at random). Each phone's guest slot and each account
// slot on it has its own, so two phones never add to the same count.
function myPointsTag() {
  if (!progress.tag) progress.tag = Math.random().toString(36).slice(2, 10);
  return progress.tag;
}

// Update a word after you answer it.
function recordAnswer(entry, correct) {
  progress.questionCount++;
  const key = wordKey(entry);
  const record = progress.words[key] || { level: 0 };
  const bestBefore = bestLevel(record);
  const scoreBefore = masteryScore(record);
  record.score = Math.max(0, Math.min(MASTERY.most, scoreBefore + (correct ? 1 : -MASTERY.wrongCosts)));

  // Right → one level up (it waits longer). Wrong → back to the start.
  record.level = correct ? Math.min(record.level + 1, REVIEW_STEPS.length - 1) : 0;

  // Work out when it should come back, using the waiting time for its level.
  const step = REVIEW_STEPS[record.level];
  const never = Number.MAX_SAFE_INTEGER; // "never" = a huge number (saved files can't store Infinity)
  record.dueQuestion = step.questions != null ? progress.questionCount + step.questions : never;
  record.dueTime = step.minutes != null ? Date.now() + step.minutes * 60 * 1000
                 : step.days != null ? Date.now() + step.days * 24 * 60 * 60 * 1000
                 : never;
  record.dueSession = step.sessions != null ? progress.session + step.sessions : never;
  record.seen = Date.now(); // when you last answered it (used when combining phones)
  record.best = Math.max(bestBefore, record.level); // (the old way of counting points: see withPoints)
  // A right answer = 1 mastery point: the farm's points, for Mt Hermon Racing. Right answers in
  // Capture the Flag don't count (Daniel 2026-12-13: each game has its own points; CTF already
  // pays for its shop with right answers in the game itself). The word still counts as learned.
  const inCtf = typeof client !== "undefined" && client.mode === "ctf";
  if (correct && !inCtf) {
    const tag = myPointsTag();
    withPoints(progress).pointsBy[tag] = (progress.pointsBy[tag] || 0) + 1;
  }

  progress.words[key] = record;
  saveProgress();
}

// ---------- Auto level ----------
// Each player's own level, used when the host picks "Auto" in the lobby.
// The settings and the rules in words live in rules.js (AUTO_LEVEL).
// Saved inside progress (so it follows your account too):
//   deckId  = your level right now
//   placing = true while we're still finding your level
//   lo, hi  = while finding it: the highest main level passed so far, and the lowest one too hard
//   recent  = your first-try answers at this level: true = right
//   history = (once found) the last 10 answers on any levels; lastMove = "up" / "down" just after a move
//   asked   = the "How much Hebrew do you know?" question was answered (game.js askLevelFirst)

// Each course keeps its own Auto level: "auto" = the Hebrew course, "autoEs" = Spanish, "autoDe" = German,
// "autoEn" = English, "autoMh" / "autoMe" = math in Hebrew / in English.
const AUTO_SLOT = MATH_LEVELS ? (MATH_HEBREW ? "autoMh" : "autoMe") : SPANISH_LEVELS ? "autoEs" : GERMAN_LEVELS ? "autoDe" : ENGLISH_LEVELS ? "autoEn" : "auto";

function autoState() {
  if (!progress[AUTO_SLOT] || !findDeck(progress[AUTO_SLOT].deckId)) {
    // Everyone starts at the first real level (Nouns), never in the reading basics before it.
    progress[AUTO_SLOT] = { deckId: LEVELS[FIRST_MAIN].id, placing: true, recent: [], updated: 0, v: 2 };
  }
  const auto = progress[AUTO_SLOT];
  // Spanish (Daniel 2026-12-13: "still too hard"): levels found before the easier start and the
  // stricter search were too high. Everyone in Spanish starts the search again from the first words, once.
  if (AUTO_SLOT === "autoEs" && auto.v !== 2) {
    Object.assign(auto, { deckId: LEVELS[FIRST_MAIN].id, placing: true, recent: [], v: 2 });
    delete auto.lo;
    delete auto.hi;
    delete auto.retried;
    saveProgress();
  }
  return auto;
}

// Your Auto level's deck id, like "level-4" (level 4A) or "review-6" (level 6B).
// (The ids don't match the numbers shown: three reading levels were added before "level-1"
//  (Nouns, now level 4), and the object-pronoun level was added later in the middle.)
function autoDeckId() {
  return autoState().deckId;
}

// Someone whose Auto level was never looked for: no answers yet, and not asked
// "How much Hebrew do you know?" (game.js askLevelFirst).
function autoIsNew() {
  const auto = autoState();
  return auto.placing && !auto.updated && !auto.asked && auto.lo === undefined && auto.recent.length === 0;
}
// Their answer: start finding the level at this one (a deck id; the levels below count as
// passed), or null = the usual start (Nouns).
function autoStartAt(deckId) {
  const auto = autoState();
  auto.asked = true;
  if (deckId && findDeck(deckId)) auto.deckId = deckId;
  saveProgress();
}

// The main "A" levels, the only ones Auto uses above the reading basics.
function mainLevels() {
  return DECKS.filter((deck) => !deck.review && !deck.forms && !deck.checkpoint && !deck.basics); // (forms = a C level: more forms, levels-c.js)
}

// Auto's whole ladder once your level is found (Daniel 2026-12-21e): the reading basics, then every
// A, B and C level in order (6A, 6B, 6C, 7A…). Checkpoints are left out (only for playing by hand).
function autoLadder() {
  return DECKS.filter((deck) => !deck.checkpoint);
}

// Where a level sits among the main levels: -1 = the reading basics.
// (A B level or a checkpoint, picked by hand before switching to Auto: the A level before it.)
function mainSpot(main, deckId) {
  const index = DECKS.findIndex((deck) => deck.id === deckId);
  if (DECKS[index].basics) return -1;
  const at = main.indexOf(DECKS[index]);
  if (at !== -1) return at;
  const after = main.findIndex((deck) => DECKS.indexOf(deck) > index);
  return after === -1 ? main.length - 1 : Math.max(0, after - 1);
}

// Called after every first-try answer while playing on Auto.
// Returns "try" while finding your level (now trying another one), "found" when it has just been
// found, "jumpUp" / "jumpDown" for a big jump (10 up / 7 down), "up" / "down" for a smaller move,
// otherwise null.
function noteAutoAnswer(correct) {
  const auto = autoState();
  // (Saved before v 2026-12-14h, answers were { right, fast }.)
  auto.recent = auto.recent.map((a) => a === true || Boolean(a && a.right));
  auto.recent.push(correct);
  auto.updated = Date.now();
  const main = mainLevels();
  const at = mainSpot(main, auto.deckId);
  const rights = auto.recent.filter(Boolean).length;
  let move = null;

  if (auto.placing) {
    // 1) Finding your level: big jumps, then halfway steps (lo and hi are places in `main`;
    //    -1 / main.length = none yet). (The reading basics are left out: only someone who
    //    can't do Nouns goes there.)
    if (auto.lo === undefined) { auto.lo = at - 1; auto.hi = main.length; }
    const wrongs = (auto.recent.length - rights) * AUTO_LEVEL.placeWrongCounts; // (a wrong answer counts as more than one: see rules.js)
    let next = null;   // the level to try next
    let found = null;  // or: this is your level
    if (rights - wrongs >= AUTO_LEVEL.placePass) {
      auto.lo = at;
      if (auto.hi >= main.length) next = Math.min(at + AUTO_LEVEL.bigJump, main.length - 1); // nothing too hard yet: big jump
      else next = Math.ceil((auto.lo + auto.hi) / 2);                                           // halfway up
      if (next <= at || next >= auto.hi) found = at; // (at the top, or the next level up was already too hard: don't try it again)
    } else if (wrongs - rights >= AUTO_LEVEL.placeFail) {
      if (at === 0 && !auto.retried) { auto.retried = true; auto.recent = []; } // (Nouns too hard? One more go first: maybe it was just a slow start)
      else if (at === 0) found = -1;              // Nouns is too hard: start at the very first basics (the letters)
      else {
        auto.hi = at;
        next = Math.floor((auto.lo + auto.hi) / 2);  // halfway down
        if (next <= auto.lo) found = auto.lo;        // the level just below was passed: that's it
      }
    }
    if (found !== null) {
      auto.placing = false;
      auto.lastMove = null;
      auto.history = [];
      delete auto.lo;
      delete auto.hi;
      delete auto.retried;
      delete auto.coarse;    // (found: every A, B and C level is a step)
      delete auto.sinceJump;
      auto.deckId = found === -1 ? DECKS[0].id : main[found].id;
      auto.recent = [];
      move = "found";
    } else if (next !== null) {
      auto.deckId = main[next].id;
      auto.recent = [];
      move = "try";
    }
  } else {
    // 2) Level found (Daniel 2026-12-14, the rules in words are in rules.js AUTO_LEVEL).
    //    `recent` = answers at this level; `history` = the last 10 answers on ANY levels (after a big
    //    jump only the last few are kept); `lastMove` = "up" / "down" right after a move, for the follow-up step.
    //    Moves count on the ladder: the reading basics, then every A, B and C level (autoLadder;
    //    checkpoints are only for playing by hand).
    //    THE LADDER (Daniel 2026-12-21e): every A, B and C level is its own step (4, 5, 6A, 6B, 6C, 7A…).
    //    But after a BIG jump, `auto.coarse` = true: moves count in A levels only (like before), until
    //    the player is close to their level again: of the last 7 answers since the big jump, between
    //    3 and 6 right (AUTO_LEVEL.closeOf / closeMin / closeMax). Then back to every step.
    const count = (list, size) => list.slice(-size).filter(Boolean).length;
    if (auto.coarse) {
      auto.sinceJump = [...(auto.sinceJump || []), correct].slice(-AUTO_LEVEL.closeOf);
      const close = count(auto.sinceJump, AUTO_LEVEL.closeOf);
      if (auto.sinceJump.length >= AUTO_LEVEL.closeOf && close >= AUTO_LEVEL.closeMin && close <= AUTO_LEVEL.closeMax) {
        auto.coarse = false;
        delete auto.sinceJump;
      }
    }
    auto.history = [...(auto.history || []), correct].slice(-AUTO_LEVEL.bigUpOf);
    const n = auto.recent.length, hist = auto.history;
    let steps = 0, big = false;
    if (hist.length >= AUTO_LEVEL.bigUpOf && count(hist, AUTO_LEVEL.bigUpOf) >= AUTO_LEVEL.bigUpRight) { steps = AUTO_LEVEL.bigUpSteps; big = true; }
    else if (hist.length >= AUTO_LEVEL.bigDownOf && count(hist, AUTO_LEVEL.bigDownOf) <= AUTO_LEVEL.bigDownRight) { steps = -AUTO_LEVEL.bigDownSteps; big = true; }
    else if (n === 2 && auto.lastMove === "up" && rights === 2) steps = 1;    // just moved up, first 2 right: one more
    else if (n === 2 && auto.lastMove === "down" && rights === 0) steps = -1; // just moved down, first 2 wrong: one more
    else if (n >= AUTO_LEVEL.upOf && count(auto.recent, AUTO_LEVEL.upOf) === AUTO_LEVEL.upOf) steps = AUTO_LEVEL.allRightSteps;
    else if (n >= AUTO_LEVEL.upOf && count(auto.recent, AUTO_LEVEL.upOf) >= AUTO_LEVEL.upRight) steps = 1;
    else if (n >= AUTO_LEVEL.downOf && count(auto.recent, AUTO_LEVEL.downOf) <= AUTO_LEVEL.downRight) steps = -AUTO_LEVEL.downSteps;
    if (n >= 2 && !steps) auto.lastMove = null; // (the follow-up only looks at the first 2 answers)
    if (steps) {
      // A big jump, and every move after it until the player is close again: A levels only.
      const coarse = big || auto.coarse;
      const ladder = coarse ? DECKS.filter((deck) => deck.basics || main.includes(deck)) : autoLadder();
      let here;
      if (coarse) {
        const basicsCount = ladder.length - main.length;
        // (at = where among the A levels; on a B or C level: its A level. -1 = in the reading basics.)
        here = at === -1 ? ladder.findIndex((deck) => deck.id === auto.deckId) : basicsCount + at;
      } else {
        here = ladder.findIndex((deck) => deck.id === auto.deckId);
        if (here === -1) here = ladder.indexOf(main[Math.max(0, at)]); // (a level not on the ladder, like a checkpoint: its A level)
      }
      const to = Math.max(0, Math.min(ladder.length - 1, here + steps)); // (past the top or bottom: the top or bottom level)
      // After a big jump the count goes on from the last few answers (up: the last 6, down: the last 3),
      // so another big jump can come soon (Daniel 2026-12-14).
      if (big) {
        auto.history = auto.history.slice(steps > 0 ? -AUTO_LEVEL.bigUpKeep : -AUTO_LEVEL.bigDownKeep);
        auto.coarse = true;   // (A levels only until close again)
        auto.sinceJump = [];  // (the "close to your level?" count starts now)
      }
      if (to !== here) {
        auto.deckId = ladder[to].id;
        auto.recent = [];
        auto.lastMove = steps > 0 ? "up" : "down";
        move = big ? (steps > 0 ? "jumpUp" : "jumpDown") : (steps > 0 ? "up" : "down");
      }
    }
  }

  saveProgress();
  return move;
}
