// rules.js — the settings ALL the games share, plus a few small helpers that both the
// referee (server.js) and every phone (game.js) need.
// Each game's own settings are in its folder: ctf/ctf-rules.js (Capture the Flag) and
// racing/race-rules.js (Mt Hermon Racing).
//
// Want to change how the game feels? This is the file to experiment with!

// ---------- B levels and review checkpoints (words.js) ----------
// A B level = its own hand-written sentences (levels-b.js) + this many random extras:
const REVIEW_MIX = {
  fromThisLevel: 5,  // words from the level's A part
  fromEarlier: 5,    // words from earlier levels
};
// A review checkpoint asks about this many questions, spread evenly over every level before it.
const CHECKPOINT_QUESTIONS = 30;

// ---------- Messages at the bottom of the screen ----------
const MESSAGES = {
  time: 6,           // seconds each message stays (was about 3; Daniel: "make sure they appear for a while")
  max: 2,            // at most this many at once; a 4th pushes out the oldest
  rotateTipTime: 10, // seconds the big "turn your phone sideways" card stays (a tap closes it sooner)
};

// ---------- Voice (speech.js) ----------
const VOICE = {
  englishRate: 1,        // talking speed: 1 = normal, 0.8 = slower, 1.2 = faster
  hebrewRate: 0.85,      // Hebrew a little slower, so it's easier to learn
  gapBetweenLines: 0.25, // seconds of quiet between one word and the next
  silentLineTime: 1.3,   // with the voice off, how long each word stays on the top card
  cardLingerTime: 1.5,   // seconds the top card stays up after the last word
};

// ---------- Flashcard review (progress.js) ----------
// How long a word waits before coming back, by how many times IN A ROW you've
// got it right. Level 0 = new or just missed. A word comes back when ANY of its
// limits is reached (whichever comes first).
//   questions = after this many more questions
//   minutes / days = after this much time
//   sessions = after this many more playing sessions
const REVIEW_STEPS = [
  { questions: 2 },             // level 0: just missed it → very soon
  { questions: 3 },             // level 1: right once
  { questions: 8 },             // level 2: right twice in a row
  { minutes: 10 },              // level 3: right 3 times in a row → a few minutes
  { days: 1, sessions: 1 },     // level 4: next playing session or tomorrow
  { days: 3, sessions: 3 },     // level 5
  { days: 7, sessions: 5 },     // level 6
  { days: 21, sessions: 10 },   // level 7: you really know it
];
// When a word counts as "known well" (the word counts on the home screen and in the lobby).
// Each word has a score: +1 for a right answer, minus wrongCosts for a wrong one (never below 0 or above most).
// With 3 answers to pick from in the race, a guess is right 1 time in 3, so a few lucky guesses
// should not make a word "known"; and one slip should not undo a word you really know (Daniel 2026-12-13).
const MASTERY = {
  knownAt: 4,     // known well once the score reaches this (so at least 4 right answers)
  wrongCosts: 1,  // a wrong answer takes this much off the score
  most: 6,        // the score stops here (so a well-known word can take a slip or two and stay known)
};

// Opening the game counts as a new "playing session" only if this many hours
// have passed since the last one started.
const SESSION_GAP_HOURS = 1;

// ---------- Auto level (progress.js) ----------
// When the host picks "Auto", each player gets their own level. FINDING your level (1) uses the main
// "A" levels only (it works well and fast). Once it's found (2), EVERY A, B and C level is its own step
// (…6A, 6B, 6C, 7A…; Daniel 2026-12-21e), except right after a BIG jump: then moves count in A levels
// only again, until you're close to your level (3 to 6 of your 7 answers since the big jump right).
// Checkpoints are only for picking by hand.
//   0) A new player (Hebrew course) is asked "How much Hebrew do you know?" first: "Letters and
//      words" starts the search at Nouns, "Sentences" at sentencesStart (game.js askLevelFirst).
//   1) FINDING your level, like guessing a number: pass a level → jump up bigJump levels (until
//      something is too hard); after that, try halfway between the highest level passed and the
//      lowest one failed, until they're next to each other: the highest one passed is your level.
//   2) Once it's found (Daniel 2026-12-14, first-try answers only):
//      UP:   5 of your last 6 at this level right → 1 level up; all 6 right → 3 up.
//            Just moved up, and the first 2 at the new level are right → 1 more.
//            9 of your last 10 right on ANY levels → a big jump: 5 up (then the count keeps only the last 6,
//            so 4 more good answers can jump again).
//      DOWN: 2 or fewer of your last 5 at this level right → 2 levels down.
//            Just moved down, and the first 2 at the new level are wrong → 1 more.
//            3 or fewer of your last 7 right on ANY levels → a big jump: 4 down (then the count keeps the last 3).
//      In the race, a WRONG gate answer right after being hit, or with a speed boost on, doesn't count
//      (Daniel: those mistakes kept his level too easy). See race-game.js `gateWasFair`.
// Your level is remembered for next time (on this phone, and with your account).
const AUTO_LEVEL = {
  sentencesStart: "level-4", // "Sentences" in the first question: start at Sentences without verbs
  // 1) Finding your level. (Daniel 2026-11-17: the old one-level-at-a-time climb was far too slow.)
  placeWrongCounts: 2,  // each WRONG answer counts as this many (Daniel 2026-12-13: with 3 answers to pick from, guesses are often right; so 1 wrong outweighs 2 right)
  placePass: 3,         // RIGHT answers minus wrong ones (counted as above) reaches this = passed it (so 3 right in a row, or 5 right + 1 wrong…)
  placeFail: 2,         // WRONG answers (counted as above) minus right ones reaches this = too hard: so a wrong FIRST answer (or 2 wrong after 1 right…) ends that level's try (Daniel 2026-12-14: "much faster"; ~14 questions instead of 20)
  bigJump: 10,          // levels to jump up after passing one, until a level is too hard
  // 2) Once it's found:
  upOf: 6, upRight: 5,  // 5 of the last 6 at this level right → 1 level up…
  allRightSteps: 3,     // …all 6 right → 3 up
  downOf: 5, downRight: 2, downSteps: 2, // 2 or fewer of the last 5 right → 2 down
  bigUpOf: 10, bigUpRight: 9, bigUpSteps: 5, bigUpKeep: 6,     // 9 of the last 10 on any levels → 5 up; then keep the last 6
  bigDownOf: 7, bigDownRight: 3, bigDownSteps: 4, bigDownKeep: 3, // 3 or fewer of the last 7 on any levels → 4 down; then keep the last 3
  // 3) After a big jump (up or down): steps count in A levels only, until you're "close" again:
  //    of your last closeOf answers since that jump, between closeMin and closeMax right (both included).
  //    Then every A, B and C level is a step again. (Daniel 2026-12-21e: "we can adjust this later")
  closeOf: 7, closeMin: 3, closeMax: 6,
  // 4) Mixing C questions into an A level (v 2026-12-21b): this share came from that level's C part,
  //    and those answers didn't move your level. Now 0 (off): the C levels are steps of the ladder
  //    themselves (2026-12-21e). Set it to 1 / 3 to mix them in again.
  formsShare: 0,
};

// ---------- Teacher decks ("My decks", decks.js) ----------
const DECK_LIMITS = {
  minWords: 4,          // a question shows 4 answers, so a deck needs at least 4 words
  maxWords: 200,        // the host sends the whole deck to every phone, so keep it reasonable
  maxTextLength: 120,   // longest English or Hebrew part of one line (in letters)
  maxWrong: 5,          // most wrong answers a teacher can add to one word (a question shows 3 of them, picked at random)
  maxNameLength: 80,    // longest deck name (the database allows up to 80)
};

// ---------- Auto-translate in the deck editor (decks.js) ----------
// MyMemory is a free translation service: no account, no key. Its free limit is about
// 5,000 letters a day per computer, plenty for typing decks.
const TRANSLATE = {
  url: "https://api.mymemory.translated.net/get",
  timeoutMs: 8000,      // give up on one word after 8 seconds
  maxPerPaste: 60,      // after pasting a big list, translate at most this many empty English boxes
};

// ---------- Mastery points, looks and mounts (looks.js: the shop) ----------
// MASTERY POINTS: 1 for every right answer (progress.js: masteryPoints; Daniel 2026-12-10).
// (Before that: 1 for every flashcard level a word climbed. Points earned that way were kept.)
// In the SHOP you SPEND points: on LOOKS (whole outfits for your player) and MOUNTS (what you
// ride: a tractor or a horse). Each one is bought once and is yours for good; then you can
// wear any look on any mount (Daniel 2026-12-09). Only for logged-in players.
// (Your WALLET = all the points you ever earned minus the price of everything you bought.)
//   cloth + dark = the two main colors of the clothes (the sled race uses these)
//   team         = Capture the Flag: a blue and a red version of the clothes, so you can always
//                  tell which team someone is on (Daniel 2026-11-18). hat = the hat's color.
//   fullBody     = the outfit IS the whole figure: no round body under it (the archer)
// To add a look: a line here + how it is drawn (ctf-draw.js: drawLook, race-3d.js: riderOutfit and riderLook).
// (The ids "tembel" and "bandit" stay as they were: they are drawn as the farmer and the archer.)
const LOOKS = [
  { id: "none",     cost: 0,   icon: "🙂", en: "Just me",    he: "רַק אֲנִי" },
  // (Not in the shop: the NORMAL player of someone who picked masculine wears a kippah, and of
  // someone who picked feminine doesn't (Daniel 2026-12-09). looks.js: myLook.)
  { id: "kippa",    cost: 0,   icon: "✡️", en: "Kippah",     he: "כִּפָּה",       hidden: true, cloth: "#f8fafc", dark: "#cbd5e1",
    team: { blue: { cloth: "#f8fafc", dark: "#1d4ed8" }, red: { cloth: "#f8fafc", dark: "#b91c1c" } } },
  { id: "headband", cost: 15,  icon: "🥷", en: "Ninja",      he: "נִינְגָ'ה",    cloth: "#262a31", dark: "#0d0f13",
    team: { blue: { cloth: "#21407e", dark: "#0b1834", band: "#7db4ff" }, red: { cloth: "#7e2125", dark: "#2c0709", band: "#ff8a80" } } },
  { id: "tembel",   cost: 50,  icon: "👨‍🌾", en: "Farmer",     he: "חַקְלַאי",      cloth: "#b23a3a", dark: "#3b5b8a",
    team: { blue: { cloth: "#3b82f6", dark: "#1e3a8a" }, red: { cloth: "#dc2626", dark: "#7f1d1d" } } },
  { id: "wizard",   cost: 125, icon: "🧙", en: "Wizard",     he: "קוֹסֵם",       cloth: "#6d28d9", dark: "#4c1d95",
    team: { blue: { cloth: "#2563eb", dark: "#1e3a8a", hat: ["#1e3a8a", "#1d4ed8", "#3b82f6", "#93c5fd"] },
            red:  { cloth: "#dc2626", dark: "#7f1d1d", hat: ["#7f1d1d", "#b91c1c", "#ef4444", "#fca5a5"] } } },
  { id: "bandit",   cost: 200, icon: "🏹", en: "Archer",     he: "קַשָּׁת",       cloth: "#6b5a3e", dark: "#3d3222", fullBody: true,
    team: { blue: { cloth: "#1f5f7a", dark: "#0c2f40", light: "#3f8fae" }, red: { cloth: "#7a1f2e", dark: "#3f0b16", light: "#a8394c" } } },
];

// MOUNTS = the VEHICLES: what you ride down the mountain in the race (picked in the waiting
// room, or in the shop). The tractor and the horse also carry you in Capture the Flag (ctf: true);
// the others are race-only (in Capture the Flag you are on foot).
// Drawn in race-3d.js (makeSled) and ctf-draw.js (drawRide).
// Each one is good at different things (Daniel 2026-12-09), 1 to 5 (VEHICLE_EFFECT says how much):
//   start = how fast it speeds up from slow (and up a hill), top = its top speed (and how long it keeps momentum),
//   snow  = OFF-ROAD power: how well it goes off the path in the deep snow, AND how easily it pushes through
//           trees, rocks and bushes (it loses less speed hitting them, and spins out less easily).
// No vehicle is best at everything.
//   hit = how WIDE it is when it runs into trees, rocks and bushes (1 = a sled; 0.55 = only a bit over
//         half as wide, so it slips past things a sled would hit). Leave it out for 1. (Daniel 2026-12-10)
//   kg = what it weighs (shown in the shop). weight = 1 to 5 from that (1 = very light, 5 = very heavy):
//         light things fly further off a jump, heavy ones drop sooner (VEHICLE_EFFECT.fall). Heavier is
//         roughly faster at the top and slower to get going, but not always. (Daniel 2026-12-13)
// Someone who joins a race that is already going rides the plain sled (race-server.js).
const MOUNTS = [
  { id: "none",       cost: 0,   icon: "🛷", en: "Sled",       he: "מִזְחֶלֶת",       start: 3, top: 4, snow: 2, kg: 9, weight: 2 },
  { id: "tube",       cost: 20,  icon: "🛟", en: "Snow tube",  he: "צָמִיג",          start: 5, top: 2, snow: 2, kg: 3, weight: 1 },
  { id: "skis",       cost: 200, icon: "⛷️", en: "Skis",       he: "מִגְלָשַׁיִם",      start: 1, top: 5, snow: 1, hit: 0.4, kg: 4, weight: 1 },
  { id: "snowboard",  cost: 90, icon: "🏂", en: "Snowboard",  he: "גַּלְשַׁן שֶׁלֶג",    start: 3, top: 4, snow: 1, hit: 0.6, kg: 5, weight: 2 },
  { id: "tractor",    cost: 100, icon: "🚜", en: "Tractor",    he: "טְרַקְטוֹר",      start: 3, top: 3, snow: 4, ctf: true, kg: 2000, weight: 5 },
  { id: "bobsled",    cost: 150, icon: "🚀", en: "Bobsled",    he: "בּוֹבְּסְלֵד",     start: 1, top: 5, snow: 1, kg: 200, weight: 4 },
  { id: "horse",      cost: 500, icon: "🐎", en: "Horse",      he: "סוּס",           start: 4, top: 2, snow: 5, ctf: true, kg: 500, weight: 4 },
  { id: "snowmobile", cost: 800, icon: "🏍️", en: "Snowmobile", he: "אוֹפַנּוֹעַ שֶׁלֶג",  start: 4, top: 4, snow: 3, kg: 250, weight: 4 },
];
// What each stat (1–5) does to the sled:
//   start = × how fast it speeds up, 
//   top   = × its top speed,
//   snow  = × how much the deep snow slows it down (less = better: 0.35 = only a third as much),
//   bump  = × how much speed it LOSES hitting a tree, rock or bush (less = better: 0.5 = it loses only half as much)
//           (from the same snow stat: Daniel 2026-12-10). A strong one also needs to hit harder before it spins out.
const VEHICLE_EFFECT = {
  start: [0.5, 0.75, 1, 1.25, 1.5],
  top:   [0.88, 0.94, 1, 1.06, 1.12],
  snow:  [1.9, 1.55, 1, 0.45, 0.1],
  bump:  [1.5, 1.25, 1, 0.75, 0.5],
  fall:  [0.85, 1, 1.08, 1.15, 1.25], // from weight (the sled is 2 = 1, as before): × how fast it falls after a jump (light = floats higher and further; heavy = drops sooner, a short low jump)
};
// The effects of what a player rides, from their look (like "wizard+horse"): { start, top, snow, bump, hit, id }.
const RIDE_EFFECTS = new Map();
function rideEffects(look) {
  const found = findLook(look), id = (found && found.ride) || "none";
  if (!RIDE_EFFECTS.has(id)) {
    const m = findMount(id) || MOUNTS[0];
    RIDE_EFFECTS.set(id, { id, start: VEHICLE_EFFECT.start[m.start - 1], top: VEHICLE_EFFECT.top[m.top - 1], snow: VEHICLE_EFFECT.snow[m.snow - 1], bump: VEHICLE_EFFECT.bump[m.snow - 1], fall: VEHICLE_EFFECT.fall[(m.weight || 2) - 1], hit: m.hit || 1 });
  }
  return RIDE_EFFECTS.get(id);
}
// How much speed a vehicle keeps when it hits something. keep = what a normal sled keeps (like
// RACE.rockHitSpeed); bump = the vehicle's bump (above). A strong vehicle loses less.
// A weak one (bump over 1) keeps a bit less than a sled, but never stops dead: it keeps
// keep ÷ bump (a rock: 10% for a sled, about 9% for a bobsled) (Daniel 2026-12-10).
function keptSpeed(keep, bump) {
  if (bump > 1) return keep / bump;
  return Math.max(0, Math.min(1, 1 - (1 - keep) * bump));
}
// How fast (part of top speed) a vehicle must hit a tree or rock to spin out: stronger = harder to spin.
function spinHitFor(bump) {
  return RACE.spinHitFrom + (1 - bump) * 0.4;
}
function findMount(id) {
  return MOUNTS.find((mount) => mount.id === id) || null;
}

// PETS = companions: an animal or a creature that comes along with you, only for show (it
// doesn't make you faster). In the race it runs, slides or flies beside your sled; in Capture
// the Flag it follows you around. Bought in the shop like looks and vehicles (Daniel 2026-12-10).
//   move = how it comes along in the race: "run" (on its legs), "slide" (the penguin, on its
//          belly) or "fly". Drawn in race-3d.js (makePet) and ctf-draw.js (drawPet).
// On the FARM (farm.js, the home screen) every animal I own lives in the pen:
//   eat  = how much 🌾 food it eats, in kg per hour,
//   make = how many ⭐ points it makes per hour, but ONLY while it has food (Daniel 2026-12-10).
//   (The pricier the animal, the more points it makes from each kg.)
// The DOG is free: everybody has one, guests too (Daniel 2026-12-10; it cost 30 before).
const PETS = [
  { id: "none",    cost: 0,   icon: "🚫", en: "No pet",   he: "בְּלִי" },
  { id: "dog",     cost: 0,   icon: "🐕", en: "Dog",      he: "כֶּלֶב",     move: "run",   eat: 0.5, make: 1 },
  { id: "fox",     cost: 60,  icon: "🦊", en: "Fox",      he: "שׁוּעָל",    move: "run",   eat: 0.5, make: 2 },
  { id: "penguin", cost: 90,  icon: "🐧", en: "Penguin",  he: "פִּינְגְּוִין", move: "slide", eat: 0.6, make: 3 },
  { id: "ibex",    cost: 120, icon: "🐐", en: "Ibex",     he: "יָעֵל",      move: "run",   eat: 0.8, make: 4 },
  { id: "parrot",  cost: 160, icon: "🦜", en: "Parrot",   he: "תֻּכִּי",     move: "fly",   eat: 0.8, make: 5 },
  { id: "unicorn", cost: 300, icon: "🦄", en: "Unicorn",  he: "חַד־קֶרֶן",  move: "run",   eat: 1.2, make: 9 },
  { id: "dragon",  cost: 450, icon: "🐉", en: "Dragon",   he: "דְּרָקוֹן",   move: "fly",   eat: 1.5, make: 14 },
];
function findPet(id) {
  return PETS.find((pet) => pet.id === id) || null;
}
// About 1 bot in 3 brings a pet along (any of them), so players see what they could buy.
function botPet(look) {
  if (Math.random() > 0.35) return look;
  const pets = PETS.filter((pet) => pet.id !== "none");
  return lookWithPet(look, pets[Math.floor(Math.random() * pets.length)].id);
}

// What a player wears is sent to everyone as one word: the look, then "+" and the mount if
// they ride one, e.g. "wizard+horse" (or just "wizard", or "none").
// Their animals come last, after a "~", up to 3 of them with commas between (Daniel 2026-12-12):
// "wizard+horse~dragon", "kippa~dog,fox,parrot".
// findLook gives back that look, with `ride` = the mount ("tractor", "horse", or nothing),
// `pets` = the animals (["dog", "fox"], or nothing) and `pet` = the first of them.
const MAX_PETS = 3;
const LOOK_CACHE = new Map();
function findLook(id) {
  if (typeof id !== "string") return null;
  if (/@[a-z]{2}$/.test(id)) return findLook(id.slice(0, -3)); // (the "@es" at the end = the course the player learns: only the flag uses it, race-3d.js)
  if (LOOK_CACHE.has(id)) return LOOK_CACHE.get(id);
  const [dress, petPart] = id.split("~");
  const [lookId, mountId] = dress.split("+");
  const look = LOOKS.find((l) => l.id === lookId);
  const mount = mountId ? findMount(mountId) : null;
  let found = !look || (mountId && (!mount || mount.id === "none")) ? null
    : mount ? Object.assign({}, look, { ride: mount.id }) : look;
  if (found && petPart !== undefined) {
    const ids = petPart.split(",");
    const pets = ids.map(findPet).filter((pet) => pet && pet.id !== "none").map((pet) => pet.id);
    const ok = pets.length === ids.length && pets.length <= MAX_PETS && new Set(pets).size === pets.length;
    found = ok ? Object.assign({}, found, { pets, pet: pets[0] }) : null;
  }
  LOOK_CACHE.set(id, found);
  return found;
}
function lookWithMount(lookId, mountId) {
  return mountId && mountId !== "none" ? lookId + "+" + mountId : lookId;
}
// petIds = one animal ("dog") or a list of them (["dog", "fox"]).
function lookWithPet(look, petIds) {
  const ids = (Array.isArray(petIds) ? petIds : [petIds]).filter((id) => id && id !== "none").slice(0, MAX_PETS);
  return ids.length ? look + "~" + ids.join(",") : look;
}


// ---------- Public games (game.js: playPublic, server.js) ----------
// "Play Game" drops you into a PUBLIC room for the game you pick: anyone can land in it.
// There is no list of rooms anywhere. Public rooms have fixed names ("PUBLIC-race-1",
// "PUBLIC-race-2"…): your phone tries to OPEN room 1; if somebody already has it open, it
// JOINS that one instead; if that one is full, it tries room 2, and so on.
// Nobody is in charge of a public room, so the game starts by itself, and (because players
// are strangers) nobody types a nickname: everyone gets a made-up animal name.
const PUBLIC = {
  rooms: 5,               // how many public rooms each game can have at once
  maxPlayers: 8,          // a room with this many players is full (the next player opens the next room)
  startDelay: 20,         // the game starts by itself this many seconds after there are enough players
  minPlayers: { ctf: 1, race: 1 }, // how many players are "enough" (1 = the timer starts as soon as someone is in the room; others can still join after the game has started)
  // Made-up names: a picture, a Hebrew animal and a number, like "🦊 שׁוּעָל 27".
  animals: [
    ["🦊", "שׁוּעָל"], ["🦅", "נֶשֶׁר"], ["🦌", "צְבִי"], ["🐐", "יָעֵל"], ["🐺", "זְאֵב"], ["🐻", "דֹּב"],
    ["🦁", "אַרְיֵה"], ["🐆", "נָמֵר"], ["🦉", "יַנְשׁוּף"], ["🐬", "דּוֹלְפִין"], ["🐢", "צָב"], ["🐇", "אַרְנָב"],
    ["🐎", "סוּס"], ["🐪", "גָּמָל"],
  ],
};

// ---------- Version ----------
// Shown small on the home screen, so you can check that a phone has the NEWEST copy of
// the game (phones keep old copies for a while). Change it with every upload, together
// with the ?v=… after each script and style.css in index.html.
const GAME_VERSION = "2026-12-24a";

// ---------- Helpers ----------

// Something broke? Show a small message saying what (at most 3 different ones), so a
// screenshot tells us what to fix. Also catches any error the game didn't expect.
const problemsShown = new Set();
function reportProblem(error, where = "") {
  const text = String((error && error.message) || error).slice(0, 120) + (where ? ` @ ${where}` : "");
  console.error(error);
  if (problemsShown.has(text) || problemsShown.size >= 3) return;
  problemsShown.add(text);
  // showToast lives in game.js. Wait a moment in case it isn't ready yet.
  setTimeout(() => {
    if (typeof showToast === "function") showToast(`⚠️ Problem: ${text} (v ${GAME_VERSION})`, "מַשֶּׁהוּ הִשְׁתַּבֵּשׁ");
  }, 500);
}
window.addEventListener("error", (event) => {
  const file = String(event.filename || "").split("/").pop().split("?")[0];
  reportProblem(event.error || event.message, file ? `${file}:${event.lineno}` : "");
});

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

// Put Hebrew on top (bigger) and English underneath (smaller), inside any box on the page.
// (Hebrew first, so players read the Hebrew before they reach for the English.)
//     setBilingual(someElement, "Shop", "חנות");
// Uses textContent (never innerHTML), so player names can't break the page.
// If the box already shows these exact words, it does nothing (cheap to call every frame).
function setBilingual(element, english, hebrew) {
  const key = english + "|" + (hebrew || "");
  if (element.dataset.bi === key) return;
  element.dataset.bi = key;
  // (course.js: in the Spanish and German courses, the two lines are this course's languages.)
  if (typeof uiPair === "function" && COURSE.id !== "he") {
    setTwoLines(element, ...uiPair(english, hebrew));
    return;
  }
  element.textContent = "";
  if (hebrew) {
    const he = document.createElement("span");
    he.className = "he";
    he.lang = "he";
    he.dir = "rtl";      // Hebrew reads right-to-left
    he.textContent = hebrew;
    element.appendChild(he);
  }
  const en = document.createElement("span");
  en.className = "en";
  en.textContent = english;
  element.appendChild(en);
}

// Show the version on the home screen.
(function showVersion() {
  const tag = document.getElementById("version-tag");
  if (tag) tag.textContent = "v " + GAME_VERSION;
})();
