// load.js: WHICH FILES a page loads, the loading sign, and taps that come before the page is ready (2026-12-31).
// It is the first file of the page (in <head>), and very small on purpose.
//
// Before this, every page loaded every file: all 5 games and all the languages (over 10 MB), and the buttons did nothing
// until the last one was in. Now a page loads: the shared files + ITS game + the word lists of the language you learn.
//
//   LOAD_V       the version (the ?v= behind every file). Change it here and GAME_VERSION in rules.js, and the two ?v= in
//                index.html (style.css and load.js itself).
//   A new file   = its name in the right list below, in the right place: each file can use things from the files above it.
//   needRooms()  the files of the room games (Hermon Racing, Capture the Flag) on a page that didn't load them: a
//                teacher can open a class game from any page. It gives a promise; whenGameReady (game.js) waits for it.

const LOAD_V = "2026-12-31c";
const LOAD_GAMES = ["race", "ctf", "tower", "word", "market"];
// Which page is this? (The same rule as SITE_GAME in site.js: an old invite link with only ?room= = racing.)
const LOAD_PAGE = (() => {
  const ask = new URLSearchParams(location.search), game = ask.get("game");
  return LOAD_GAMES.includes(game) ? game : ask.get("room") ? "race" : "hub";
})();
const loadOn = (...pages) => pages.includes(LOAD_PAGE);
const loadMarket = (names) => names.split(" ").map((name) => `market/market-${name}.js`);

// The files up to course.js (it knows which language I learn)…
const LOAD_FIRST = [
  "ctf/ctf-map.js", "rules.js", "ctf/ctf-rules.js", "racing/race-rules.js",
  ...(loadOn("tower") ? ["tower/tower-rules.js"] : []),
  ...(loadOn("word") ? ["word/word-rules.js"] : []),
  ...(loadOn("market") ? loadMarket("rules items-il items-mx items-us items-de people-il people-mx people-us people-de items-il-more people-il-more say-more looks") : []),
  "site.js", "ui-text.js", "course.js",
];
// …the word lists of one course…
function loadLevels(course) {
  const lists = {
    he: ["levels-b.js", "levels-c.js", "levels-more-he.js", "levels-short-he.js"],
    es: ["levels-es.js", "levels-c-es.js", "levels-more-es.js"],
    de: ["levels-de.js", "levels-c-de.js", "levels-more-de.js"],
    en: ["levels-en.js", "levels-more-en.js"],
    mh: ["levels-math.js"], me: ["levels-math.js"],
  };
  return ["levels-read.js", ...(lists[course] || lists.he)];
}
// …and the rest.
const LOAD_CTF = ["ctf/ctf-draw.js", "ctf/ctf-server.js", "ctf/ctf-bots.js", "ctf/ctf-game.js"];
const LOAD_RACE = ["racing/race-track.js", "racing/race-draw.js", "three.min.js", "racing/race-3d.js", "racing/race-server.js", "racing/race-game.js"];
const LOAD_REST = [
  "sound.js", "speech.js", "words.js", "progress.js", "account.js", "stats.js", "decks.js", "looks.js", "math-pic.js", "quiz.js",
  ...(loadOn("race") ? LOAD_RACE.slice(0, 4) : []),
  ...(loadOn("ctf") ? LOAD_CTF.slice(0, 1) : []),
  "network.js", "server.js",
  ...(loadOn("race") ? LOAD_RACE.slice(4, 5) : []),
  ...(loadOn("ctf") ? LOAD_CTF.slice(1, 3) : []),
  "game.js",
  ...(loadOn("race") ? LOAD_RACE.slice(5) : []),
  ...(loadOn("ctf") ? LOAD_CTF.slice(3) : []),
  ...(loadOn("tower") ? ["three.min.js", "tower/tower-game.js"] : []),
  ...(loadOn("word") ? ["word/word-extra-he.js", "word/word-game.js"] : []),
  ...(loadOn("market") ? loadMarket("draw art art-a art-b pets scenes map town tiles game singular speech talk life bag craft home night minimap world week house me needs own hire supply guide gather salon clothes food work street online inside waiter rooms visit quarter homes deliver cash exit myrest players reward trade jerusalem missions hand homeplus") : []),
  "farm.js", "feedback.js",
];
// The two outside libraries, kept on our own site (no waiting for two more servers): log-ins, and phone-to-phone rooms.
const LOAD_LIBS = ["lib/supabase.min.js", ...(loadOn("race", "ctf") ? ["lib/peerjs.min.js"] : [])];

const loadAddress = (file) => `${file}?v=${LOAD_V}`;
// Write the <script> tags right here in the page (they run one after another, in this order).
function loadWrite(files, more = "") {
  document.write(files.map((file) => `<script ${more}src="${loadAddress(file)}"><\/script>`).join(""));
}
// Start downloading everything at once, before the page itself is read.
(function loadEarly() {
  let course = "he";
  try { course = localStorage.getItem("golan-course") || "he"; } catch (error) { /* (private mode) */ }
  for (const file of [...LOAD_FIRST, ...loadLevels(course), ...LOAD_REST, ...LOAD_LIBS]) {
    const link = document.createElement("link");
    link.rel = "preload"; link.as = "script"; link.href = loadAddress(file);
    document.head.append(link);
  }
})();

// ---------- The room games' files, later ----------
let loadRoomsPromise = null;
function needRooms() {
  if (loadRoomsPromise) return loadRoomsPromise;
  const have = new Set([...LOAD_REST, ...LOAD_LIBS]);
  // (In this order: the drawing first, then the referees, then the phones' own files.)
  const all = ["lib/peerjs.min.js", LOAD_CTF[0], ...LOAD_RACE.slice(0, 4), LOAD_CTF[1], LOAD_CTF[2], LOAD_RACE[4], LOAD_CTF[3], LOAD_RACE[5]];
  loadRoomsPromise = Promise.all(all.filter((file) => !have.has(file)).map((file) => new Promise((done, failed) => {
    const script = document.createElement("script");
    script.src = loadAddress(file);
    script.async = false; // (one after another, in order)
    script.onload = done;
    script.onerror = () => failed(new Error("could not load " + file));
    document.body.append(script);
  })));
  loadRoomsPromise.catch(() => { loadRoomsPromise = null; }); // (no internet for a moment: the next try starts again)
  return loadRoomsPromise;
}

// ---------- The loading sign ----------
// loadingShow("English", "עברית") … loadingHide(). It spins even while the phone is busy (style.css: only `transform`).
function loadingShow(english = "Loading…", hebrew = "טוֹעֲנִים…") {
  const sign = document.getElementById("loading");
  if (!sign) return;
  const text = document.getElementById("loading-text");
  if (typeof setBilingual === "function") setBilingual(text, english, hebrew);
  sign.hidden = false;
}
function loadingHide() {
  const sign = document.getElementById("loading");
  if (sign) sign.hidden = true;
}
// Run something slow only after the screen has been drawn (so the loading sign is really there first).
function afterPaint(then) {
  let ran = false;
  const go = () => { if (!ran) { ran = true; then(); } };
  requestAnimationFrame(() => setTimeout(go, 0));
  setTimeout(go, 150); // (a page in the background draws nothing)
}

// ---------- Taps before the page is ready ----------
// ☰ opens at once. Any other button shows that it heard you, and does its job the moment it can.
let loadReady = false, loadTapped = null;
document.addEventListener("click", (event) => {
  // A link to another page of the site: the loading sign, until that page is there.
  const link = event.target.closest && event.target.closest("a[data-site-link]");
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) { loadingShow(); return; }
  if (loadReady) return;
  const button = event.target.closest && event.target.closest("button");
  if (!button) return;
  event.stopPropagation(); event.preventDefault();
  const menu = document.getElementById("farm-menu");
  if (button.id === "menu-button") { menu.hidden = false; return; }
  if (button.id === "menu-close") { menu.hidden = true; return; }
  if (loadTapped) loadTapped.classList.remove("tap-waiting");
  loadTapped = button;
  button.classList.add("tap-waiting");
}, true);
window.addEventListener("pageshow", (event) => { if (event.persisted) loadingHide(); }); // (back with the phone's Back button)

// The last file is in (index.html calls this).
function loadDone() {
  loadReady = true;
  if (loadTapped) {
    const button = loadTapped;
    loadTapped = null;
    button.classList.remove("tap-waiting");
    button.click();
  }
  // Mt Hermon Racing: make the mountain in the background; and the other room game's files, when there is time.
  if (loadOn("race")) setTimeout(trackInBackground, 1200);
  if (loadOn("race", "ctf")) setTimeout(() => needRooms().catch(() => {}), 4000);
}
