// market-game.js — MARKET TRADERS (סוֹחֲרֵי הַשּׁוּק): trade, haggle and collect, all in the language you learn.
// Daniel 2026-12-22 (his sister loves trading rocks and shells): "a combination of the shuk and the rpg … you have a
// stall at the shuk but you can also walk to other stalls to buy items … go around the streets … and to the dead sea
// to find stuff … an inventory … a beautiful rpg map … in the stall or buying at others stalls, the view changes so
// its like looking at people … the most real life as possible … personalities of traders, overpricing …"
//
// How it plays:
//   • THE MAP: tap where to go. Tap a stall to step up to it, a person to chat, ✨ to pick something up (a question
//     from your level: rare things need 2 or 3 right answers), the 🚌 stop to travel (real fares), an arrow to walk on.
//   • A TRADER'S STALL (the view changes to their face): tap one of their things, then pick how to ask its price
//     (in the language you learn: only one of the 3 sentences is right). They say a price in words (and out loud):
//     take it, offer less (the amount picker writes the number in words for you), or say no thanks. Each trader is
//     different (markup, lowest price, how fast they give in, how easily they're insulted: market-people-XX.js).
//     Then pay with the country's real coins and bills (and get change, said in words) or by card.
//     Some traders also BUY from you or SWAP (the rocks dealer always does).
//   • MY STALL (⭐ in the middle of the market): customers come and ask for something (by name, color or kind):
//     tap it on your counter (or say you don't have it), then name your price. They take it, haggle, or walk off.
//   • 🎒 my things (with what each is worth), 📖 the album (every rock, shell, fossil, coin… of this country).
//   • Everything said is in the learning language; tap a speech bubble to see it in your own language.
// It saves in progress.mk (follows your account), per country. A SOLO game: ▶ calls SOLO_GAMES.market.start().

const mkEl = document.getElementById("mk");
const mkCanvas = document.getElementById("mk-map");
const mkCtx = mkCanvas.getContext("2d");
const mkFace = document.getElementById("mk-face");
const mkFaceCtx = mkFace.getContext("2d");

const mk = {
  on: false,
  country: "il",
  zone: null,         // the place I'm in (market-map.js mkMakeZone)
  zones: {},          // places already built (and their pictures)
  me: { x: 0, y: 0, path: [], dir: "down", step: 0, moving: false, then: null },
  crowd: [],          // people walking around
  spots: [],          // ✨ things to find: { x, y, item, born }
  respawns: [],       // when a picked-up spot comes back (seconds)
  scene: null,        // the open stall / chat (null = the map)
  last: 0,
  time: 0,
  cam: { x: 0, y: 0, s: 1 },
  busy: false,        // a question or a panel is open (the map waits)
  timers: [],
};

// ---------- The country's things and people ----------

function mkItems() { return MK_ITEMS[mk.country] || []; }
const mkItemIndex = {};
function mkItem(id) {
  if (!mkItemIndex[mk.country]) {
    mkItemIndex[mk.country] = {};
    for (const it of mkItems()) mkItemIndex[mk.country][it.id] = it;
  }
  const index = mkItemIndex[mk.country];
  if (!index[id] && typeof id === "string" && id.includes("+")) { const made = mkMadeItem(id); if (made) index[id] = made; }
  return index[id] || null;
}

// Something a craftsman made, named after its material: id "ring+eilat-stone" = a ring (MK_PRODUCTS) with an Eilat stone.
const MK_WITH = { he: "עִם", es: "con", de: "mit", en: "with" };
const MK_COLOR_HEX = { red: "#d0342c", orange: "#e8833a", yellow: "#f2c94c", green: "#3f9b5a", blue: "#2f6fb5", purple: "#7d4fa8", pink: "#e98ab0", brown: "#8a5a36", black: "#2a2a2a", white: "#f3efe6", gray: "#9a9a9a", silver: "#c9ced6", gold: "#d9a93a", multi: "#c05fa8" };
function mkMadeItem(id) {
  const [tid, mid] = id.split("+");
  const p = (MK_PRODUCTS[mk.country] || {})[tid];
  const m = mkItem(mid);
  if (!p || !m) return null;
  const recipe = (MK_RECIPES[mk.country] || []).find((r) => r.product === tid);
  const need = recipe && recipe.needs.find((n) => n.pick);
  const count = need ? need.n || 1 : 1;
  const native = mkGlossLang();
  const of = m.of || [`${MK_WITH[mkLang()] || "+"} ${m.t}`, native === "he" ? `${MK_WITH.he} ${m.n}` : m.n];
  const art = { ...(p.art || {}) };
  if (p.vary === "stone") art.stone = m.art && (!m.art.art || ["stone", "crystal", "fossil"].includes(m.art.art)) ? m.art : MK_COLOR_HEX[m.color] || "#4aa3a0";
  else if (p.vary === "wood") art.wood = m.wood || "pine";
  else if (p.vary === "cloth" && m.art) { if (m.art.c) art.c = m.art.c; if (m.art.pat) art.pat = m.art.pat; }
  const t = `${p.t} ${of[0]}`;
  const n = native === "he" && mkLang() !== "he" ? `${p.n} ${of[1]}` : `${of[1]} ${p.n}`;
  return { id, t, n, ask: t, cat: p.cat, price: Math.max(1, Math.round((p.base || 0) + (p.mult || 1) * m.price * count)), color: m.color, rare: Math.min(3, m.rare || 0), made: true, art, from: mid, product: tid };
}
function mkPeople() { return MK_PEOPLE[mk.country] || { traders: [], customers: [], street: [] }; }
function mkLang() { return MK_COUNTRIES[mk.country].lang; }
function mkRtl() { return mkLang() === "he"; }
// The translations' language (the course's native one). None in the math courses (it's all one language there).
function mkGlossLang() { return MATH_COURSE ? null : (mkLang() === "he" || mkLang() === "es" ? "en" : "he"); }

// ---------- Saving (progress.mk: one save per country) ----------

function mkSave() {
  if (!progress.mk || typeof progress.mk !== "object") progress.mk = { at: 0, c: {} };
  if (!progress.mk.c) progress.mk.c = {};
  let s = progress.mk.c[mk.country];
  if (!s) {
    s = progress.mk.c[mk.country] = { money: MK_COUNTRIES[mk.country].money, inv: {}, album: {}, mood: {}, seen: 0, stats: { bought: 0, sold: 0, found: 0, earned: 0, spent: 0 }, zone: "market", welcomed: false };
    // a few pebbles to start with
    const starters = mkItems().filter((it) => it.album && !it.rare && (it.found || []).length).slice(0, 3);
    for (const it of starters) { s.inv[it.id] = 1; s.album[it.id] = Date.now(); }
  }
  for (const key of ["inv", "album", "mood", "stats", "stock", "fav", "lock", "got", "fr", "gath", "strays", "offers"]) if (!s[key] || typeof s[key] !== "object" || Array.isArray(s[key])) s[key] = {};
  for (const key of ["orders", "tasks", "pets"]) if (!Array.isArray(s[key])) s[key] = [];
  if (typeof s.clock !== "number") s.clock = MK.dayStart;
  if (typeof s.petOn !== "number") s.petOn = -1;
  if (!s.stall || !Array.isArray(s.stall.layout)) s.stall = mkNewStall();
  return s;
}
// My stall when it's new: a shelf at the back and a table in front (market-bag.js arranges it).
function mkNewStall() {
  const layout = [];
  for (let i = 0; i < 6; i++) layout.push({ type: null, fx: null, slots: [] });
  layout[1] = { type: "shelf", fx: null, slots: new Array(MK.fixtureSlots.shelf).fill(null) };
  layout[4] = { type: "table", fx: null, slots: new Array(MK.fixtureSlots.table).fill(null) };
  return { layout, hang: null, floor: null };
}
function mkStore() {
  if (progress.mk) progress.mk.at = Date.now();
  try { saveProgress(); } catch (error) { reportProblem(error, "market save"); }
}
function mkCount(id) { return mkSave().inv[id] || 0; }
function mkAdd(id, n = 1) {
  const s = mkSave();
  s.inv[id] = Math.max(0, (s.inv[id] || 0) + n);
  if (!s.inv[id]) delete s.inv[id];
  if (n > 0) s.got[id] = Date.now();
  const it = mkItem(id);
  let fresh = false;
  if (n > 0 && it && it.album && !s.album[id]) { s.album[id] = Date.now(); fresh = true; }
  return fresh;
}
function mkMoney(delta = 0) {
  const s = mkSave();
  s.money = Math.max(0, Math.round((s.money || 0) + delta));
  mkShowMoney();
  return s.money;
}

// ---------- Lines (what people say) ----------

// One line, for my gender: { t: learning language, n: native language }.
function mkPick(list) { return list && list.length ? list[Math.floor(Math.random() * list.length)] : null; }
function mkLineOf(line) {
  if (!line) return { t: "…", n: "…" };
  const fem = myGender === "f";
  return { t: (fem && line[2]) || line[0], n: (fem && line[3]) || line[1] || "" };
}
// Fill in {price}, {offer}, {item}, {name}, {color}, {cat}. Numbers become words in the learning line and ₪30 in the other.
function mkFill(line, v = {}) {
  let { t, n } = mkLineOf(line);
  const put = (key, learn, native) => { t = t.split(`{${key}}`).join(learn); n = n.split(`{${key}}`).join(native); };
  for (const key of ["price", "offer"]) {
    if (v[key] === undefined) continue;
    if (typeof v[key] === "number") put(key, mkWords(v[key], mk.country), mkDigits(v[key], mk.country));
    else if (v[key] && v[key].id) put(key, v[key].t, v[key].n); // (a swap: {offer} is an item)
  }
  if (v.item) put("item", v.askForm ? (v.item.ask || v.item.t) : v.item.t, v.item.n);
  if (v.name) put("name", v.name[0], v.name[1] || v.name[0]);
  if (v.color) { const c = MK_SAY[mkLang()].colors[v.color] || ["?", "?"]; put("color", c[0], c[1]); }
  if (v.cat) { const c = MK_SAY[mkLang()].cats[v.cat] || ["?", "?"]; put("cat", c[0], c[1]); }
  // A sentence that starts with a filled-in number gets its capital letter back: "¿Veinte pesos?", "Dreißig Euro!"
  const cap = (text) => text.replace(/^([¿¡„"'(]*)(\p{Ll})/u, (all, lead, ch) => lead + ch.toUpperCase());
  return { t: cap(t), n: cap(n) };
}
function mkPhrase(key, v) { return mkFill(mkPick(MK_SAY[mkLang()][key]), v); }
// One of a person's lines (or one of mine if they have none).
function mkTheir(person, key, v, fallback) {
  // ({name} in their own line, with no other name given = their own name: "Tell all your friends about {name}!")
  if (person && person.name && !(v && v.name)) v = { ...(v || {}), name: person.name };
  const lines = person && person.lines && person.lines[key];
  if (lines && lines.length) return mkFill(mkPick(lines), v);
  return fallback ? mkPhrase(fallback, v) : { t: "…", n: "…" };
}

// Read a line out loud (in the learning language) and move the mouth meanwhile.
// Daniel's sister (2026-12-23b): "the audio when a buyer talks gets cut off and moves onto the next thing they say
// before they finish. Maybe the speed or voice of speech could vary between characters."
// So a person's line (who = the person) waits until the line before it is said; onStart runs when it starts (the
// bubble changes then, with the voice). A tap on 🔊 (no who) speaks at once. Each person has their own voice.
const mkVoiceQ = { busy: false, list: [], n: 0 };
function mkSpeak(text, onDone, who, onStart) {
  if (!text) { if (onStart) onStart(); return; }
  const item = { text: String(text), onDone, onStart, voice: mkVoiceOf(who) };
  if (who && mkVoiceQ.busy) {
    mkVoiceQ.list.push(item);
    while (mkVoiceQ.list.length > 2) { const old = mkVoiceQ.list.shift(); if (old.onStart) old.onStart(); } // (never fall far behind)
    return;
  }
  for (const old of mkVoiceQ.list.splice(0)) if (old.onStart) old.onStart();
  mkSpeakNow(item);
}
function mkSpeakNow(item) {
  const token = ++mkVoiceQ.n;
  mkVoiceQ.busy = true;
  if (item.onStart) item.onStart();
  const done = () => {
    if (token !== mkVoiceQ.n) return;
    mkVoiceQ.busy = false; mkVoiceQ.n++;
    if (item.onDone) item.onDone();
    if (!mk.on) { mkVoiceQ.list = []; return; }
    const next = mkVoiceQ.list.shift();
    if (next) mkSpeakNow(next);
  };
  try { speakSteps([{ card: null, lines: [{ text: item.text, lang: mkLang(), ...(item.voice || {}) }] }], done); } catch (error) { reportProblem(error, "market voice"); }
  if (mk.scene) mk.scene.talkUntil = performance.now() + 500 + item.text.length * 65;
  setTimeout(done, 3500 + item.text.length * 170); // (a phone that never says "done" doesn't stop the next line)
}
// A person's voice, the same every time: men lower, women higher, kids highest; a little faster or slower.
function mkVoiceOf(who) {
  if (!who) return null;
  if (who.plain) return {}; // (me: the usual voice)
  const look = who.look || {};
  const id = String(who.id || (who.name && who.name[0]) || who.n || "") + (look.skin || "") + (look.hair || "");
  let h = 7;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const r = (shift) => ((h >>> shift) & 255) / 255;
  let pitch = look.age === "kid" ? 1.45 : look.g === "f" ? 1.18 : 0.84;
  if (look.age === "old") pitch -= 0.08; else if (look.age === "teen") pitch += 0.07;
  pitch += (r(0) - 0.5) * 0.22;
  const rate = 0.92 + r(8) * 0.16 - (look.age === "old" ? 0.05 : 0);
  return { pitch: Math.max(0.5, Math.min(1.8, pitch)), rate, pick: h % 7 };
}

// ---------- Timers ----------

function mkLater(seconds, then) {
  const id = setTimeout(() => {
    mk.timers = mk.timers.filter((t) => t !== id);
    if (!mk.on) return;
    try { then(); } catch (error) { reportProblem(error, "market"); }
  }, seconds * 1000);
  mk.timers.push(id);
  return id;
}
function mkClearTimers() { for (const id of mk.timers) clearTimeout(id); mk.timers = []; }

// ---------- Small DOM helpers ----------

function mkNode(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}
// A two-line text in my languages: the learning language (big) and its translation (small).
function mkTwo(el, line, opts = {}) {
  el.replaceChildren();
  const t = mkNode("b", "mk-t", line.t);
  t.lang = mkLang(); t.dir = mkRtl() ? "rtl" : "ltr";
  el.append(t);
  const g = mkGlossLang();
  if (g && line.n && !opts.noGloss) {
    const n = mkNode("small", "mk-n", line.n);
    n.lang = g; n.dir = g === "he" ? "rtl" : "ltr";
    el.append(n);
  }
  return el;
}
function mkItemPic(item, cls = "mk-pic") {
  const img = mkNode("img", cls);
  img.alt = item ? item.n : "";
  img.src = mkItemPicture(item, 128);
  img.draggable = false;
  return img;
}
function mkStars(item) { return "★".repeat(item && item.rare ? item.rare : 0); }
function mkPerUnit(item) {
  if (!item || !item.unit || item.unit === "each") return "";
  return { kg: "/kg", lb: "/lb", "100g": "/100g" }[item.unit] || "";
}

// ---------- The top bar ----------

function mkShowMoney() {
  const s = mkSave();
  for (const el of document.querySelectorAll(".mk-money")) el.textContent = mkDigits(s.money, mk.country);
}
// Which name the top shows: "home" (in my house), or the part of the place I'm in (a big place has parts: mkAreaAt).
function mkPlaceKey() {
  if (mk.home || (typeof mkInHouse === "function" && mkInHouse())) return "home";
  return typeof mkAreaHere === "function" ? mkAreaHere() : mk.zone.id;
}
function mkShowPlace() {
  // (inside my house: the house's name, market-home.js; in Jerusalem's big place: the part I'm walking in)
  const key = mkPlaceKey();
  mk.shownPlace = key;
  const zones = MK_COUNTRIES[mk.country].zones;
  const name = key === "home" && typeof mkHomePlaceName === "function" ? mkHomePlaceName() : zones[key] || zones[mk.zone.id];
  const el = document.getElementById("mk-place");
  el.replaceChildren();
  const t = mkNode("b", null, `${key === "home" ? "🏠" : MK_ZONE_ICONS[key] || MK_ZONE_ICONS[mk.zone.id]} ${name[0]}`);
  t.lang = mkLang(); t.dir = mkRtl() ? "rtl" : "ltr";
  el.append(t);
  if (mkGlossLang() && name[1] !== name[0]) { const n = mkNode("small", null, name[1]); n.dir = "auto"; el.append(n); }
}

function mkHint(english, hebrew) {
  const el = document.getElementById("mk-hint");
  if (!english) { el.hidden = true; return; }
  setBilingual(el, english, hebrew);
  el.hidden = false;
  clearTimeout(mkHint.timer);
  mkHint.timer = setTimeout(() => { el.hidden = true; }, 5000);
}

// ---------- Starting and leaving ----------

function mkStart() {
  mk.country = mkCountryId();
  if (!mkItems().length || !MK_PEOPLE[mk.country]) {
    showToast("This market is still being set up. Try another language with 🌐.", "הַשּׁוּק הַזֶּה עוֹד בְּהָקָמָה.");
    return;
  }
  roomDeckId = AUTO; // (the questions for picking things up: my own level, like the other games)
  try { useDeck(playedDeckId()); } catch (error) { reportProblem(error); }
  mkClearTimers();
  mk.on = true;
  mk.scene = null;
  mk.home = null; // (start outside, on the map)
  mk.goal = null; mk.nav = null; mk.navCache = null;
  showScreen(null);
  mkEl.hidden = false;
  document.body.classList.add("mk-on");
  enterFullscreen();
  const s = mkSave();
  if (typeof mkV4 === "function") mkV4(s); // (Market Traders 4: the new start, once: market-needs.js)
  mkGoTo(s.zone && mkZoneList().includes(s.zone) ? s.zone : "market", null); // (Jerusalem's old "streets" / "town" are part of "market" now)
  mkShowMoney();
  playSound("ready");
  if (typeof mkShowMeButton === "function") mkShowMeButton(); // (my face on the 👤 button: market-me.js)
  // the first time: who am I? (the character maker, market-me.js), then the welcome
  mkLater(0.6, () => { if (typeof mkMeFirst === "function" && mkMeFirst()) return; if (!s.welcomed) mkWelcome(); else if (typeof mkNewStartNews === "function") mkNewStartNews(); });
  mk.last = performance.now();
  requestAnimationFrame(mkFrame);
}

function mkLeave() {
  mk.on = false;
  mkClearTimers();
  mkCloseScene(true);
  mkCloseQuietPanels();
  mk.home = null;
  if (typeof mkCloseBigMap === "function") mkCloseBigMap();
  if (typeof mkMiniEl !== "undefined" && mkMiniEl) mkMiniEl.hidden = true;
  mkEl.hidden = true;
  document.body.classList.remove("mk-on");
  roomDeckId = null;
  try { stopSpeech(); } catch {}
  mkStore();
  showScreen("home");
}

function mkWelcome() {
  const s = mkSave();
  const c = MK_COUNTRIES[mk.country];
  const people = mkPeople();
  const panel = mkPanel("👋", "Welcome to the market!", "בְּרוּכִים הַבָּאִים לַשּׁוּק!");
  const body = panel.querySelector(".mk-panel-body");
  const stall = people.stall ? mkFill([people.stall.t, people.stall.n], {}) : null;
  const lines = [
    // (Market Traders 4: everyone starts with nothing)
    ["You're new here: no stall and no house yet. Your clothes are dirty and your hair is a mess!", "אַתֶּם חֲדָשִׁים פֹּה: עוֹד אֵין לָכֶם דּוּכָן וְלֹא בַּיִת. הַבְּגָדִים מְלֻכְלָכִים וְהַשֵּׂעָר פָּרוּעַ!"],
    ["📋 The order board by the bus stop: shops need things. Bring them and get paid!", "📋 לוּחַ הַהַזְמָנוֹת לְיַד הַתַּחֲנָה: חֲנֻיּוֹת צְרִיכוֹת דְּבָרִים. מְבִיאִים לָהֶן וּמְקַבְּלִים כֶּסֶף!"],
    ["Save up to rent a stall of your own (🏷️ For rent), and then a home. Rent is paid every real month.", "חוֹסְכִים כְּדֵי לִשְׂכֹּר דּוּכָן מִשֶּׁלָּכֶם (🏷️ לְהַשְׂכָּרָה), וְאַחַר כָּךְ בַּיִת. מְשַׁלְּמִים שְׂכִירוּת כָּל חֹדֶשׁ אֲמִתִּי."],
    ["🧭 Lost? Tap 🧭 Guide: a guide gives you ideas and walks you there.", "🧭 הֲלַכְתֶּם לְאִבּוּד? לוֹחֲצִים 🧭 מַדְרִיךְ: הַמַּדְרִיךְ נוֹתֵן רַעֲיוֹנוֹת וּמַרְאֶה אֶת הַדֶּרֶךְ."],
    ["🍽️ Eat when you're hungry: fruit trees 🌳 a short walk away, or food at the stalls.", "🍽️ אוֹכְלִים כְּשֶׁרְעֵבִים: עֲצֵי פְּרִי 🌳 קְצָת הֲלִיכָה מִכָּאן, אוֹ אֹכֶל בַּדּוּכָנִים."],
    ["✨ = something to find. Answer a question to pick it up.", "✨ = מַשֶּׁהוּ לִמְצֹא. עוֹנִים עַל שְׁאֵלָה כְּדֵי לְהָרִים."],
    ["Tap a stall to talk to the trader. Everyone speaks the language you're learning: tap a speech bubble to see it in yours.", "לוֹחֲצִים עַל דּוּכָן כְּדֵי לְדַבֵּר עִם הַמּוֹכֵר. כֻּלָּם מְדַבְּרִים בַּשָּׂפָה שֶׁלּוֹמְדִים: לְחִיצָה עַל בּוּעָה מְתַרְגֶּמֶת."],
    ["Haggle! Every trader is different. Real prices, real money.", "מִתְמַקְּחִים! כָּל מוֹכֵר שׁוֹנֶה. מְחִירִים אֲמִתִּיִּים, כֶּסֶף אֲמִתִּי."],
    [`You start with ${mkDigits(s.money)}.`, `מַתְחִילִים עִם ${mkDigits(s.money)}.`],
  ];
  void stall;
  for (const [en, he] of lines) { const p = mkNode("p", "mk-welcome-line"); setBilingual(p, en, he); body.append(p); }
  s.welcomed = true;
  mkStore();
  void c;
}

// ---------- Going to a place ----------

function mkZone(id) {
  if (!mk.zones[id]) {
    const z = mkMakeZone(mk.country, id);
    if (typeof MK_ZONE_EXTRAS !== "undefined") for (const add of MK_ZONE_EXTRAS) { try { add(z); } catch (error) { reportProblem(error, "market zone extra"); } } // (Market Traders 4: fruit trees, the barber, shops and houses for sale…)
    // (big places get a less sharp picture, so phones don't run out of memory: at most ~10 million pixels a picture)
    const k = Math.min(1.5, Math.max(1, window.devicePixelRatio || 1), Math.sqrt(10e6 / (z.w * MK.tile * z.h * MK.tile)));
    z.picture = mkRenderZone(z, k, mkItems());
    z.over = typeof mkRenderZoneOver === "function" ? mkRenderZoneOver(z, k) : null;
    z.pictureK = k;
    mk.zones[id] = z;
  }
  return mk.zones[id];
}

// The places of this country, in order (market-map.js).
function mkZoneList() {
  return (typeof MK_ZONE_LIST !== "undefined" && MK_ZONE_LIST[mk.country]) || ["market", "town", "nature", "beach"];
}

function mkGoTo(zoneId, from) {
  const z = mkZone(zoneId);
  mk.home = null;
  mk.zone = z;
  mk.gateOpen = false; // (a Dead Sea beach ticket is for one visit)
  mkSave().zone = zoneId;
  // where I appear: at the arrow I came through, at the bus stop, or by my stall
  let at = null;
  if (from) {
    const exit = z.points.find((p) => p.kind === "exit" && p.to === from);
    if (exit) at = [exit.x + (exit.x === 0 ? 1 : -1), exit.y];
  }
  if (!at) { const stop = z.points.find((p) => p.kind === "stop"); if (stop) at = [stop.x, stop.y + (zoneId === "nature" ? 1 : 0)]; }
  if (!at) { const mine = z.points.find((p) => p.kind === "mine"); at = mine ? [mine.x, mine.y + 1] : [Math.floor(z.w / 2), Math.floor(z.h / 2)]; }
  if (mkSolid(z, at[0], at[1])) at = z.walkTiles[0];
  mk.me.x = (at[0] + 0.5) * MK.tile; mk.me.y = (at[1] + 0.5) * MK.tile;
  mk.me.path = []; mk.me.then = null; mk.me.moving = false;
  if (typeof mkLookHome === "function") mkLookHome(true); // (the camera looks at me in a new place)
  mkMakeCrowd();
  mk.spots = []; mk.respawns = [];
  for (let i = 0; i < MK.findSpots * ((z.areas || [0]).length); i++) mkNewSpot(); // (Jerusalem: 3 parts, 3 times as many)
  if (typeof mkArrive === "function") mkArrive(z); // (my pet comes along; stray animals; market-life.js)
  mkShowPlace();
  mkResize();
  mkStore();
}

// ---------- The crowd, the street people, the traders ----------

function mkRandomLook(rand = Math.random) {
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const g = rand() < 0.5 ? "f" : "m";
  return {
    g, age: pick(["teen", "adult", "adult", "old"]), skin: pick(["s1", "s2", "s3", "s3", "s4", "s5", "s6"]),
    hair: g === "f" ? pick(["long", "bun", "ponytail", "curly", "wavy"]) : pick(["short", "buzz", "curly", "bald"]),
    hairColor: pick(["black", "brown", "brown", "blond", "red", "gray"]),
    shirt: pick(["#e76f51", "#2a9d8f", "#e9c46a", "#264653", "#8ab17d", "#b5838d", "#6d597a", "#457b9d", "#f4a261", "#ffffff"]),
    pants: pick(["#3a3f4b", "#5b4b3a", "#2b4a6f", "#6b6b6b"]),
    hat: rand() < 0.25 ? pick(["cap", "sunhat", "beanie", "straw", "kippah"]) : "none",
  };
}

function mkMakeCrowd() {
  const z = mk.zone;
  mk.crowd = [];
  const n = Math.round((z.id === "market" ? MK.crowd + 4 * ((z.areas || [0]).length - 1) + (z.crowdPlus || 0) : z.id === "hills" ? 9 : 4 + 6 * ((z.areas || [0]).length - 1)) * (typeof mkFridayCrowd === "function" ? mkFridayCrowd() : 1)); // (more on Friday; crowdPlus: Jerusalem's HaEgoz Street)
  const customers = mkPeople().customers || [];
  for (let i = 0; i < n; i++) {
    const [tx, ty] = z.walkTiles[Math.floor(Math.random() * z.walkTiles.length)];
    const look = customers.length && Math.random() < 0.5 ? customers[i % customers.length].look : mkRandomLook();
    mk.crowd.push({ x: (tx + 0.5) * MK.tile, y: (ty + 0.5) * MK.tile, path: [], look, dir: "down", step: Math.random(), wait: Math.random() * 3, speed: 1.6 + Math.random() * 1.2 });
  }
  // the people standing around (to chat with)
  // (a big place made of parts: each spot is [x, y, part], and gets that part's people: mkmJerusalem)
  const street = mkPeople().street || [], used = {};
  mk.locals = [];
  for (const [x, y, part] of z.people || []) {
    const zid = part || z.id, i = used[zid] || 0;
    const person = street.filter((p) => p.zone === zid)[i];
    used[zid] = i + 1;
    if (person) mk.locals.push({ person, x: (x + 0.5) * MK.tile, y: (y + 0.5) * MK.tile, phase: Math.random() * 6 });
  }
}

function mkMoveCrowd(dt) {
  const z = mk.zone;
  for (const w of mk.crowd) {
    if (w.wait > 0) { w.wait -= dt; continue; }
    if (!w.path.length) {
      const from = [Math.floor(w.x / MK.tile), Math.floor(w.y / MK.tile)];
      const to = z.walkTiles[Math.floor(Math.random() * z.walkTiles.length)];
      w.path = mkPath(z, from, to) || [];
      w.wait = 0.5 + Math.random() * 3;
      continue;
    }
    const [tx, ty] = w.path[0];
    const gx = (tx + 0.5) * MK.tile, gy = (ty + 0.5) * MK.tile;
    const dx = gx - w.x, dy = gy - w.y, d = Math.hypot(dx, dy);
    const stepLen = w.speed * MK.tile * dt;
    if (d <= stepLen) { w.x = gx; w.y = gy; w.path.shift(); }
    else { w.x += dx / d * stepLen; w.y += dy / d * stepLen; }
    w.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
    w.step += dt * w.speed * 0.9;
  }
}

// Where a trader stands behind their counter (map units).
function mkTraderSpot(point) {
  if (point.keeper) { const k = point.keeper; return { x: k.x * MK.tile, y: k.y * MK.tile, dir: k.dir || "down", clip: typeof k.clip === "number" ? k.clip * MK.tile : null }; }
  const [bx, by, bw, bh] = point.box;
  const th = mk.zone.things.find((t) => t.trader === point.id);
  const face = th ? th.face : "down";
  if (th && (th.kind === "kiosk" || th.kind === "hut")) return { x: (bx + bw / 2) * MK.tile, y: (by + bh * 0.55) * MK.tile, dir: "down", clip: (by + bh * 0.62) * MK.tile };
  if (th && th.kind === "cart") return { x: (bx + bw / 2) * MK.tile, y: (by + 0.45) * MK.tile, dir: "down", clip: (by + 0.55) * MK.tile };
  if (face === "down") return { x: (bx + bw / 2) * MK.tile, y: (by + bh * 0.7) * MK.tile, dir: "down", clip: (by + bh * 0.58) * MK.tile };
  return { x: (bx + bw / 2) * MK.tile, y: (by + bh) * MK.tile + MK.tile * 0.15, dir: "up", clip: null };
}

// ---------- Finds (✨) ----------

function mkNewSpot() {
  const z = mk.zone;
  if (!z.findTiles.length) return;
  // where first (in a big place made of parts, what can be found depends on the part: mkAreaAt)
  const mx = Math.floor(mk.me.x / MK.tile), my = Math.floor(mk.me.y / MK.tile);
  let at = null;
  for (let tries = 0; tries < 30 && !at; tries++) {
    const [x, y] = z.findTiles[Math.floor(Math.random() * z.findTiles.length)];
    if (mk.spots.some((s) => s.x === x && s.y === y) || Math.abs(mx - x) + Math.abs(my - y) < 2) continue;
    at = [x, y];
  }
  if (!at) return;
  const part = typeof mkAreaAt === "function" ? mkAreaAt(z, at[0], at[1]) : z.id, area = part === "quarter" ? "town" : part; // (the Jewish Quarter: the Old City's finds)
  const pool = mkItems().filter((it) => (it.found || []).includes(area));
  if (!pool.length) return;
  // how rare: common most of the time
  const roll = Math.random() * 100;
  let rare = 0, sum = 0;
  for (let r = 0; r < MK.rareOdds.length; r++) { sum += MK.rareOdds[r]; if (roll < sum) { rare = r; break; } }
  let choices = pool.filter((it) => (it.rare || 0) === rare);
  for (let r = rare; !choices.length && r >= 0; r--) choices = pool.filter((it) => (it.rare || 0) === r);
  if (!choices.length) choices = pool;
  const item = choices[Math.floor(Math.random() * choices.length)];
  mk.spots.push({ x: at[0], y: at[1], item, born: mk.time, phase: Math.random() * 6 });
}

function mkPickUp(spot) {
  const item = spot.item;
  const need = MK.rareQuestions[item.rare || 0] || 1;
  let got = 0;
  mk.busy = true;
  const ask = () => {
    const title = need > 1 ? `✨ Pick it up! (${got + 1} of ${need})` : "✨ Pick it up!";
    const titleHe = need > 1 ? `✨ מְרִימִים! (${got + 1} מִתּוֹךְ ${need})` : "✨ מְרִימִים!";
    openQuiz({
      title, titleHe,
      onCorrect: () => {
        got++;
        if (got < need) { mkLater(0.9, ask); return; }
        mk.busy = false;
        mk.spots = mk.spots.filter((s) => s !== spot);
        mk.respawns.push(mk.time + MK.findAgain[0] + Math.random() * (MK.findAgain[1] - MK.findAgain[0]));
        mkFound(item);
      },
    });
  };
  ask();
  // closed the question without answering? The map goes on (the ✨ stays).
  const watch = setInterval(() => {
    if (!mk.on) { clearInterval(watch); return; }
    if (typeof quiz !== "undefined" && !quiz.open && mk.busy && got < need) { mk.busy = false; clearInterval(watch); }
    if (got >= need) clearInterval(watch);
  }, 400);
}

// Money on the ground IS money (Daniel's sister, 2026-12-23: "Finding shekels on the ground should be new shekels which
// add to how much money someone has"). An item with `cash` (today's coins: the shekel, the peso) goes straight into my
// purse, never into the bag: a real coin of the country, mostly small ones (MK_CASH_FINDS).
const MK_CASH_FINDS = { il: [1, 1, 1, 1, 2, 2, 2, 5, 5, 10], mx: [1, 1, 1, 2, 2, 5, 5, 10], us: [1], de: [1, 2] };
const MK_CASH_LINE = {
  he: ["מָצָאתִי {price} עַל הָרִצְפָּה!", "I found {price} on the ground!"],
  es: ["¡Encontré {price} en el suelo!", "I found {price} on the ground!"],
  de: ["Ich habe {price} auf dem Boden gefunden!", "מצאתי {price} על הרצפה!"],
  en: ["I found {price} on the ground!", "מצאתי {price} על הרצפה!"],
};
function mkCashFound(item) {
  const n = typeof item.cash === "number" && item.cash > 1 ? item.cash : mkPick(MK_CASH_FINDS[mk.country] || [1]);
  const s = mkSave();
  mkMoney(n);
  s.stats.found = (s.stats.found || 0) + 1;
  s.stats.cash = (s.stats.cash || 0) + n;
  if (item.album && !s.album[item.id]) s.album[item.id] = Date.now(); // (it still counts in the album)
  mkStore();
  playSound("score");
  const panel = mkPanel("💰", "You found money!", "מְצָאתֶם כֶּסֶף!");
  const body = panel.querySelector(".mk-panel-body");
  const card = mkNode("div", "mk-found");
  card.append(mkItemPic(item, "mk-found-pic"));
  card.append(mkNode("div", "mk-found-cash", `+${mkDigits(n)}`));
  const note = mkNode("p", "mk-found-value");
  setBilingual(note, `It went into your purse: you have ${mkDigits(s.money)} now.`, `זֶה נִכְנַס לָאַרְנָק: יֵשׁ לָכֶם עַכְשָׁו ${mkDigits(s.money)}.`);
  card.append(note);
  body.append(card);
  const said = mkFill(MK_CASH_LINE[mkLang()] || MK_CASH_LINE.en, { price: n });
  body.append(mkTwo(mkNode("p", "mk-found-say"), said));
  mkSpeak(said.t);
}

function mkFound(item) {
  if (item && item.cash) { mkCashFound(item); return; }
  const fresh = mkAdd(item.id, 1);
  const s = mkSave();
  s.stats.found = (s.stats.found || 0) + 1;
  mkStore();
  playSound(item.rare >= 2 ? "win" : "item");
  const panel = mkPanel("✨", "You found something!", "מְצָאתֶם מַשֶּׁהוּ!");
  const body = panel.querySelector(".mk-panel-body");
  const card = mkNode("div", "mk-found");
  card.append(mkItemPic(item, "mk-found-pic"));
  const name = mkNode("div", "mk-found-name");
  mkTwo(name, { t: item.t, n: item.n });
  card.append(name);
  if (item.rare) card.append(mkNode("div", "mk-stars", mkStars(item)));
  const value = mkNode("p", "mk-found-value");
  const sells = Math.max(1, mkNice(item.price * 0.55 * (typeof mkFoundK === "function" ? mkFoundK(item) : 1))); // (what a trader pays for it)
  setBilingual(value, `A trader pays about ${mkDigits(sells)}${mkPerUnit(item)}`, `סוֹחֵר מְשַׁלֵּם בְּעֵרֶךְ ${mkDigits(sells)}${mkPerUnit(item)}`);
  card.append(value);
  if (fresh) { const badge = mkNode("p", "mk-new"); setBilingual(badge, "📖 New in your album!", "📖 חָדָשׁ בָּאַלְבּוֹם!"); card.append(badge); }
  body.append(card);
  const said = mkPhrase("found", { item, askForm: true });
  const line = mkTwo(mkNode("p", "mk-found-say"), said);
  body.append(line);
  mkSpeak(said.t);
}

// The finds on the map (Daniel 2026-12-23: "make them look like the actual item it is but glowing on the ground").
// Each one = the thing's own picture (the same drawing as in the bag), lying on the ground with a soft glow in its
// rarity's color: warm white = common, blue = uncommon, purple = rare, gold = legendary. Tiny sparkles rise from it.
const MK_FIND_GLOW = ["255,236,170", "140,210,255", "215,150,255", "255,196,60"];
function mkDrawFinds(ctx) {
  const t = MK.tile;
  for (const spot of mk.spots) {
    const x = (spot.x + 0.5) * t, y = (spot.y + 0.62) * t;
    const tw = 0.5 + Math.sin(mk.time * 3 + spot.phase) * 0.5;   // 0…1, slowly pulsing
    const rare = Math.min(3, spot.item.rare || 0);
    const glow = MK_FIND_GLOW[rare];
    const size = t * (0.62 + rare * 0.04);
    // a glowing ring on the ground
    ctx.save();
    ctx.globalAlpha = 0.35 + tw * 0.35;
    ctx.strokeStyle = `rgba(${glow},0.9)`; ctx.lineWidth = 2.5;
    mkEllipse(ctx, x, y + size * 0.18, size * (0.5 + tw * 0.08), size * (0.17 + tw * 0.03)); ctx.stroke();
    ctx.restore();
    // a soft shadow under it
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    mkEllipse(ctx, x, y + size * 0.18, size * 0.36, size * 0.11); ctx.fill();
    // the thing itself, with a glowing outline
    const pic = spot.pic || (spot.pic = mkFindPicture(spot.item));
    ctx.save();
    ctx.shadowColor = `rgba(${glow},${0.75 + tw * 0.25})`;
    ctx.shadowBlur = (8 + tw * 10) * (mk.cam.s || 1);
    if (pic) ctx.drawImage(pic, x - size / 2, y - size * 0.72, size, size);
    ctx.restore();
  }
}
// The glow on top (drawn after the night falls, so finds still shine in the dark), and the rising sparkles.
function mkDrawFindGlows(ctx) {
  const t = MK.tile, night = typeof mkNight === "function" ? mkNight() : 0;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const spot of mk.spots) {
    const x = (spot.x + 0.5) * t, y = (spot.y + 0.62) * t;
    const tw = 0.5 + Math.sin(mk.time * 3 + spot.phase) * 0.5;
    const rare = Math.min(3, spot.item.rare || 0);
    const glow = MK_FIND_GLOW[rare];
    const r = t * (0.55 + rare * 0.08);
    const g = ctx.createRadialGradient(x, y - t * 0.15, 0, x, y - t * 0.15, r);
    g.addColorStop(0, `rgba(${glow},${(0.18 + tw * 0.14) * (1 + night * 1.3)})`); g.addColorStop(1, `rgba(${glow},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - r, y - t * 0.15 - r, r * 2, r * 2);
    // sparkles floating up (more of them for rarer things)
    for (let i = 0; i < 2 + rare; i++) {
      const life = (mk.time * 0.6 + spot.phase + i / (2 + rare)) % 1;            // 0 → 1, then again
      const sx = x + Math.sin(spot.phase * 3 + i * 2.3) * t * 0.28;
      const sy = y - t * 0.1 - life * t * 0.75;
      const a = Math.sin(life * Math.PI) * 0.9;
      ctx.fillStyle = `rgba(${glow},${a})`;
      const k = t * 0.05 * (1 - life * 0.5);
      ctx.beginPath(); ctx.moveTo(sx, sy - k * 2); ctx.lineTo(sx + k * 0.6, sy); ctx.lineTo(sx, sy + k * 2); ctx.lineTo(sx - k * 0.6, sy); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(sx - k * 2, sy); ctx.lineTo(sx, sy + k * 0.6); ctx.lineTo(sx + k * 2, sy); ctx.lineTo(sx, sy - k * 0.6); ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();
}
// A find's picture: the item's drawing (cached by market-draw.js). Big enough to stay sharp on the map.
function mkFindPicture(item) {
  try { const src = mkItemPicture(item, 96); if (typeof src !== "string") return src; const img = new Image(); img.src = src; return img; }
  catch (error) { reportProblem(error, "market find picture"); return null; }
}

// ---------- Panels (my things, the album, travel, found…) ----------

function mkPanel(icon, english, hebrew) {
  const panel = document.getElementById("mk-panel");
  const title = document.getElementById("mk-panel-title");
  setBilingual(title, `${icon} ${english}`, `${icon} ${hebrew}`);
  panel.classList.remove("mk-wide", "mk-first");
  const body = panel.querySelector(".mk-panel-body");
  body.replaceChildren();
  panel.hidden = false;
  mk.busy = true;
  return panel;
}
function mkClosePanel() {
  document.getElementById("mk-panel").hidden = true;
  mk.busy = false;
  try { stopSpeech(); } catch {}
}
function mkCloseQuietPanels() { document.getElementById("mk-panel").hidden = true; mk.busy = false; }

// (🎒 my bag: market-bag.js)

function mkOpenAlbum() {
  const s = mkSave();
  const all = mkItems().filter((it) => it.album);
  const have = all.filter((it) => s.album[it.id]).length;
  const panel = mkPanel("📖", `My album: ${have} of ${all.length}`, `הָאַלְבּוֹם שֶׁלִּי: ${have} מִתּוֹךְ ${all.length}`);
  const body = panel.querySelector(".mk-panel-body");
  const used = new Set();
  for (const page of MK_ALBUM_PAGES) {
    const list = all.filter((it) => !used.has(it.id) && (page.cats ? page.cats.includes(it.cat) : true));
    if (!list.length) continue;
    list.forEach((it) => used.add(it.id));
    const head = mkNode("h3", "mk-album-head");
    setBilingual(head, `${page.icon} ${page.english} · ${list.filter((it) => s.album[it.id]).length}/${list.length}`, `${page.icon} ${page.hebrew} · ${list.filter((it) => s.album[it.id]).length}/${list.length}`);
    body.append(head);
    const grid = mkNode("div", "mk-grid");
    for (const it of list.sort((a, b) => (a.rare || 0) - (b.rare || 0) || a.price - b.price)) {
      const got = Boolean(s.album[it.id]);
      const card = mkNode("button", "mk-card" + (got ? "" : " mk-missing"));
      card.type = "button";
      card.append(mkItemPic(it));
      if (got) card.append(mkTwo(mkNode("span", "mk-card-name"), { t: it.t, n: it.n }));
      else card.append(mkNode("span", "mk-card-name", "?"));
      const where = (it.found || []).map((zid) => MK_ZONE_ICONS[zid]).join("") || "🏪";
      card.append(mkNode("span", "mk-card-price", `${mkStars(it) || "·"} ${got ? "≈" + mkDigits(it.price) : where}`));
      if (got) card.addEventListener("click", () => mkSpeak(it.t));
      grid.append(card);
    }
    body.append(grid);
  }
}

function mkOpenTravel() {
  const c = MK_COUNTRIES[mk.country];
  const panel = mkPanel("🚌", "Where to?", "לְאָן נוֹסְעִים?");
  const body = panel.querySelector(".mk-panel-body");
  const here = mk.zone.id;
  for (const zid of mkZoneList()) {
    if (zid === here || !c.zones[zid] || (zid !== "market" && !c.travel[zid])) continue;
    const way = zid === "market" ? { icon: "🏪", fare: 0, by: "back" } : c.travel[zid];
    // a trip back to the market is free (the ticket is there and back); between nature and the beach you pay that fare
    const fare = here === "market" || zid !== "market" ? way.fare : 0;
    const row = mkNode("button", "mk-travel");
    row.type = "button";
    const name = c.zones[zid];
    row.append(mkNode("span", "mk-travel-icon", `${MK_ZONE_ICONS[zid]}${way.icon || ""}`));
    row.append(mkTwo(mkNode("span", "mk-travel-name"), { t: name[0], n: name[1] }));
    row.append(mkNode("span", "mk-travel-fare", fare ? mkDigits(fare) : "✓"));
    if (fare > mkSave().money) row.classList.add("mk-poor");
    row.addEventListener("click", () => {
      if (fare > mkSave().money) { mkHint(`Not enough money: the trip costs ${mkDigits(fare)}.`, `אֵין מַסְפִּיק כֶּסֶף: הַנְּסִיעָה עוֹלָה ${mkDigits(fare)}.`); playSound("wrong"); return; }
      mkMoney(-fare);
      if (fare) { const s = mkSave(); s.stats.spent = (s.stats.spent || 0) + fare; }
      mkClosePanel();
      mkTravel(zid, way);
    });
    body.append(row);
  }
}

function mkTravel(zid, way) {
  const cover = document.getElementById("mk-cover");
  cover.textContent = `${(way && way.icon) || "🚌"}`;
  cover.hidden = false;
  cover.classList.remove("go"); void cover.offsetWidth; cover.classList.add("go");
  playSound("swish");
  const trip = mkPhrase("trip");
  mkSpeak(trip.t);
  mk.busy = true;
  mkLater(1.1, () => {
    const from = mk.zone.id;
    mkGoTo(zid, from);
    mkLater(0.7, () => { cover.hidden = true; mk.busy = false; });
  });
}

// ---------- The map: walking, tapping ----------

function mkResize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = mkEl.clientWidth || innerWidth, h = mkEl.clientHeight || innerHeight;
  mkCanvas.width = Math.round(w * dpr); mkCanvas.height = Math.round(h * dpr);
  mkCanvas.style.width = w + "px"; mkCanvas.style.height = h + "px";
  const tilePx = Math.max(MK.squarePx[0], Math.min(MK.squarePx[1], Math.min(w, h) / MK.squaresAcross)) * mkZoom();
  mk.cam.s = tilePx / MK.tile * dpr;
  mk.cam.dpr = dpr;
  mkSizeFace();
}

function mkWalkTo(tx, ty, then) {
  const z = mk.zone;
  const from = [Math.floor(mk.me.x / MK.tile), Math.floor(mk.me.y / MK.tile)];
  if (from[0] === tx && from[1] === ty) { mk.me.path = []; mk.me.then = null; if (then) then(); return true; }
  const path = mkPath(z, from, [tx, ty]);
  if (!path) return false;
  mk.me.path = path;
  mk.me.then = then || null;
  return true;
}

// Tapped the map at a spot (map units).
function mkTap(wx, wy) {
  if (mk.busy || mk.scene) return;
  const z = mk.zone, t = MK.tile;
  mk.goal = null; // (a new tap replaces a walk to another place)
  // a spot in the place next door? walk there (market-world.js)
  if ((wx < 0 || wy < 0 || wx >= z.w * t || wy >= z.h * t) && typeof mkNeighborAt === "function") {
    const there = mkNeighborAt(wx, wy);
    if (there) { mkGoToSpot(there.n.id, there.wx, there.wy); return; }
  }
  const tx = Math.floor(wx / t), ty = Math.floor(wy / t);
  try { unlockSpeech(); } catch {}
  // a find?
  const spot = mk.spots.find((s) => Math.abs(s.x - tx) <= 0 && Math.abs(s.y - ty) <= 0) || mk.spots.find((s) => Math.hypot((s.x + 0.5) * t - wx, (s.y + 0.5) * t - wy) < t * 0.8);
  if (spot) { mkWalkTo(spot.x, spot.y, () => mkPickUp(spot)); return; }
  // a musician, the dancers, a night stand? (market-night.js)
  if (typeof mkNightTap === "function" && mkNightTap(wx, wy)) return;
  // a tree, mud, salt, the beach gate, an animal? (market-craft.js, market-life.js)
  if (typeof mkTapWorld === "function" && mkTapWorld(wx, wy, tx, ty)) return;
  // a place in my house (a picture, the dresser, the floor) or a pet at home? (market-house.js)
  if (typeof mkHouseTap === "function" && mkHouseTap(wx, wy, tx, ty)) return;
  // Market Traders 4: the order board, the barber, the clothes shop, shops and houses for sale (market-needs.js, market-own.js)
  if (typeof MK_TAP_EXTRAS !== "undefined") for (const tap of MK_TAP_EXTRAS) if (tap(wx, wy, tx, ty)) return;
  // a person standing around?
  const local = (mk.locals || []).find((l) => Math.hypot(l.x - wx, l.y - (wy + t * 0.3)) < t * 0.7);
  if (local) {
    const lx = Math.floor(local.x / t), ly = Math.floor(local.y / t);
    const near = [[lx, ly + 1], [lx - 1, ly], [lx + 1, ly], [lx, ly - 1]].find(([x, y]) => !mkSolid(z, x, y));
    if (near) mkWalkTo(near[0], near[1], () => mkOpenChat(local.person));
    return;
  }
  // a stall, my stall, the bus stop?
  for (const p of z.points) {
    const inBox = p.box && tx >= p.box[0] && tx < p.box[0] + p.box[2] && ty >= p.box[1] && ty < p.box[1] + p.box[3];
    const onPoint = Math.abs(p.x - tx) <= 0 && Math.abs(p.y - ty) <= 0;
    const nearStop = p.kind === "stop" && Math.abs(p.x - tx) <= 1 && Math.abs(p.y - ty) <= 1;
    if (!(inBox || onPoint || nearStop)) continue;
    if (p.kind === "trader") { mkWalkTo(p.x, p.y, () => { mk.me.dir = mk.zone.things.find((th) => th.trader === p.id && th.face === "up") ? "down" : "up"; mkOpenTrader(p.id); }); return; }
    if (p.kind === "mine") { mkWalkTo(p.x, p.y, () => { mk.me.dir = "up"; mkOpenStall(); }); return; }
    if (p.kind === "stop") { mkWalkTo(p.x, p.y, mkOpenTravel); return; }
    if (p.kind === "home") { mkWalkTo(p.x, p.y, () => { if (typeof mkOpenHome === "function") mkOpenHome(); }); return; } // my house: go in (market-rooms.js)
    if (p.kind === "exit") { mkWalkTo(p.x, p.y); return; }
  }
  // behind the Dead Sea gate without a ticket?
  if (z.locked && !mk.gateOpen && tx >= 0 && ty >= 0 && tx < z.w && ty < z.h && !z.solid[ty * z.w + tx] && !mkPath(z, [Math.floor(mk.me.x / t), Math.floor(mk.me.y / t)], [tx, ty])) {
    mkHint("The beach is behind the gate: buy a ticket at the booth.", "הַחוֹף מֵאֲחוֹרֵי הַשַּׁעַר: קוֹנִים כַּרְטִיס בַּקֻּפָּה.");
    return;
  }
  // anywhere else: walk there (or as near as I can get)
  if (!mkSolid(z, tx, ty)) { mkWalkTo(tx, ty); return; }
  for (let r = 1; r <= 2; r++) {
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (!mkSolid(z, tx + dx, ty + dy) && mkWalkTo(tx + dx, ty + dy)) return;
    }
  }
}

function mkMoveMe(dt) {
  const me = mk.me;
  // the arrow keys
  const k = mkKeys;
  const kx = (k.ArrowRight || k.d ? 1 : 0) - (k.ArrowLeft || k.a ? 1 : 0), ky = (k.ArrowDown || k.s ? 1 : 0) - (k.ArrowUp || k.w ? 1 : 0);
  if ((kx || ky) && !mk.busy && !mk.scene) {
    me.path = []; me.then = null;
    const len = Math.hypot(kx, ky), sp = MK.walkSpeed * MK.tile * dt * (typeof mkSpeedK === "function" ? mkSpeedK() : 1);
    const nx = me.x + kx / len * sp, ny = me.y + ky / len * sp;
    const r = MK.tile * 0.3;
    const free = (x, y) => !mkSolid(mk.zone, Math.floor((x + (kx > 0 ? r : kx < 0 ? -r : 0)) / MK.tile), Math.floor((y + (ky > 0 ? r * 0.5 : ky < 0 ? -r * 0.5 : 0)) / MK.tile));
    if (free(nx, me.y)) me.x = nx;
    if (free(me.x, ny)) me.y = ny;
    me.dir = Math.abs(kx) >= Math.abs(ky) ? (kx < 0 ? "left" : "right") : (ky < 0 ? "up" : "down");
    me.step += dt * 2.2; me.moving = true;
    mkCheckExit();
    return;
  }
  if (!me.path.length) { me.moving = false; return; }
  const [tx, ty] = me.path[0];
  const gx = (tx + 0.5) * MK.tile, gy = (ty + 0.5) * MK.tile;
  const dx = gx - me.x, dy = gy - me.y, d = Math.hypot(dx, dy);
  const sp = MK.walkSpeed * MK.tile * dt * (typeof mkSpeedK === "function" ? mkSpeedK() : 1); // (hungry = slower: market-needs.js)
  if (d <= sp) {
    me.x = gx; me.y = gy; me.path.shift();
    if (mkCheckExit()) return;
    if (!me.path.length) { me.moving = false; const then = me.then; me.then = null; if (then) then(); }
  } else { me.x += dx / d * sp; me.y += dy / d * sp; }
  if (d > 0.01) me.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  me.step += dt * 2.2; me.moving = true;
}

function mkCheckExit() {
  const tx = Math.floor(mk.me.x / MK.tile), ty = Math.floor(mk.me.y / MK.tile);
  const exit = mk.zone.points.find((p) => p.kind === "exit" && p.x === tx && p.y === ty);
  if (!exit) return false;
  // (just crossed over: don't bounce straight back; with the arrow keys, only when going toward that edge)
  if (mk.time - (mk.crossedAt ?? -9) < 0.6) return false;
  const kx = (mkKeys.ArrowRight || mkKeys.d ? 1 : 0) - (mkKeys.ArrowLeft || mkKeys.a ? 1 : 0);
  if (kx && (exit.x === 0 ? kx > 0 : kx < 0)) return false;
  mk.me.path = []; mk.me.then = null;
  if (typeof mkCrossTo === "function") mkCrossTo(exit); // walk straight into the place next door (market-world.js)
  else mkTravel(exit.to, { icon: "🚶" });
  return true;
}

// ---------- The map: drawing, every frame ----------

function mkFrame(now) {
  if (!mk.on) return;
  requestAnimationFrame(mkFrame);
  const dt = Math.max(0, Math.min(0.05, (now - mk.last) / 1000 || 0)); // (never backwards)
  mk.last = now;
  mk.time += dt;
  try {
    if (typeof mkTick === "function") mkTick(dt); // the clock, my pet, orders (market-life.js)
    if (typeof mkMinimapFrame === "function") mkMinimapFrame(); // the mini-map in the corner (market-minimap.js)
    if (typeof mkHouseTick === "function") { try { mkHouseTick(dt); } catch (error) { reportProblem(error, "market house"); } } // my house on the map (market-house.js)
    if (mk.scene) { mkDrawScene(now); return; }
    if (mk.home && typeof mkDrawHome === "function") { mkDrawHome(dt); return; } // inside my house (market-home.js)
    if (!mk.busy) mkMoveMe(dt);
    if (mk.zone.areas && mkPlaceKey() !== mk.shownPlace) mkShowPlace(); // (walked into another part, or my house)
    if (typeof mkNightTick === "function") { try { mkNightTick(dt); } catch (error) { reportProblem(error, "market night"); } } // night life (market-night.js)
    if (typeof mkWeekTick === "function") { try { mkWeekTick(dt); } catch (error) { reportProblem(error, "market week"); } } // Friday (market-week.js)
    mkMoveCrowd(dt);
    while (mk.respawns.length && mk.respawns[0] <= mk.time) { mk.respawns.shift(); mkNewSpot(); }
    mk.respawns.sort((a, b) => a - b);
    mkDrawMap();
  } catch (error) { reportProblem(error, "market frame"); }
}

function mkDrawMap() {
  const ctx = mkCtx, z = mk.zone, t = MK.tile, s = mk.cam.s;
  const W = mkCanvas.width, H = mkCanvas.height;
  const vw = W / s, vh = H / s, mapW = z.w * t, mapH = z.h * t;
  // (the camera may look into the places next door: one continuous map, market-world.js)
  let [spanL, spanR] = typeof mkWorldSpanX === "function" ? mkWorldSpanX() : [0, mapW];
  // Inside a shop or a house the camera may go past the walls (dark there), so the door at the bottom is never under
  // the buttons (2026-12-25b, Daniel: "I am having trouble clicking the door to go out"). MK_INDOOR.see = screen px.
  let spanT = 0, spanB = mapH;
  if (z.indoor) { const px = mk.cam.dpr / s, see = MK_INDOOR.see; spanL -= see[3] * px; spanR += see[1] * px; spanT -= see[0] * px; spanB += see[2] * px; }
  const fitX = (x) => vw >= spanR - spanL ? spanL + (spanR - spanL - vw) / 2 : Math.max(spanL, Math.min(spanR - vw, x));
  const fitY = (y) => vh >= spanB - spanT ? spanT + (spanB - spanT - vh) / 2 : Math.max(spanT, Math.min(spanB - vh, y));
  // The camera = on me, moved by however far the map was dragged (mk.cam.ox / oy, map units: mkLook below).
  mkLookFloat();
  const baseX = fitX(mk.me.x - vw / 2), baseY = fitY(mk.me.y - vh / 2); // (on me, but not past the map's edges)
  const cx = fitX(baseX + mk.cam.ox), cy = fitY(baseY + mk.cam.oy);
  mk.cam.ox = cx - baseX; mk.cam.oy = cy - baseY; // (dragging past an edge doesn't store up)
  mkLookButton(Math.hypot(mk.cam.ox, mk.cam.oy) > t * 0.8); // 🎯 "back to me" while looking somewhere else
  mk.cam.x = cx; mk.cam.y = cy;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = z.indoor ? "#0f0c0a" : "#1d2a33"; ctx.fillRect(0, 0, W, H);
  ctx.setTransform(s, 0, 0, s, -cx * s, -cy * s);
  ctx.imageSmoothingEnabled = true;
  const view = { x: cx, y: cy, w: vw, h: vh };
  mkDrawPicPart(ctx, z.picture, mapW, mapH, view); // (only the part on the screen: Jerusalem's place is 100 squares wide)
  if (typeof mkDrawNeighbors === "function") mkDrawNeighbors(ctx, view, "ground"); // the places next door (market-world.js)
  if (typeof mkDrawAmbient === "function") { try { mkDrawAmbient(ctx, z, mk.time, view); } catch (error) { reportProblem(error, "market ambient"); } }

  // water ripples (the old map's; the new one draws its own in mkDrawAmbient)
  const water = typeof mkDrawAmbient === "function" ? null : z.things.find((th) => th.kind === "water");
  if (water) {
    ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      const wy = (water.y + 0.4 + (i % 5) * 0.9) * t + Math.sin(mk.time * 0.8 + i) * 4;
      const wx = ((i * 197 + mk.time * 18 * (i % 2 ? 1 : -1)) % (mapW + 200)) - 100;
      ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 20, wy - 5, wx + 40, wy); ctx.stroke();
    }
    if (z.id === "beach") { // the waves coming in
      const fy = water.y * t + Math.sin(mk.time * 1.3) * 6;
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      for (let x = 0; x < mapW; x += 18) { mkEllipse(ctx, x, fy + Math.sin(x * 0.05 + mk.time * 2) * 3, 12, 3.5); ctx.fill(); }
    }
  }

  // my house: the back wall, the window, the dresser, rugs (market-house.js)
  if (typeof mkDrawHouseBack === "function") { try { mkDrawHouseBack(ctx); } catch (error) { reportProblem(error, "market house back"); } }
  // the finds: the real thing lying on the ground, glowing (under the people's feet)
  mkDrawFinds(ctx);
  if (typeof mkDrawGroundLines === "function") mkDrawGroundLines(ctx); // faint lines to my home and the bus stop (market-guide.js)

  // everyone, from the back to the front
  const sprites = [];
  for (const p of z.points) {
    if (p.kind !== "trader" && p.kind !== "gate") continue;
    const person = mkPersonById(p.id);
    if (!person) continue;
    const spot = mkTraderSpot(p);
    sprites.push({ y: spot.y - (spot.dir === "down" ? t : 0), draw: () => {
      ctx.save();
      if (spot.clip) { ctx.beginPath(); ctx.rect(spot.x - t, spot.y - t * 2, t * 2, spot.clip - (spot.y - t * 2)); ctx.clip(); }
      mkDrawWalker(ctx, spot.x, spot.y, t * 0.95, person.look, spot.dir, null);
      ctx.restore();
    } });
  }
  // gather spots (trees, mud, salt), my stall's things, animals (market-craft.js, market-bag.js, market-life.js)
  if (typeof mkGatherSprites === "function") mkGatherSprites(sprites, ctx);
  if (typeof mkMyStallSprites === "function") mkMyStallSprites(sprites, ctx);
  if (typeof mkPetSprites === "function") mkPetSprites(sprites, ctx);
  if (typeof mkHouseSprites === "function") { try { mkHouseSprites(sprites, ctx); } catch (error) { reportProblem(error, "market house things"); } } // my furniture and my pets at home
  if (typeof mkNeighborSprites === "function") mkNeighborSprites(sprites, ctx); // the shopkeepers next door
  if (typeof MK_SPRITE_EXTRAS !== "undefined") for (const add of MK_SPRITE_EXTRAS) { try { add(sprites, ctx); } catch (error) { reportProblem(error, "market sprite extra"); } } // (Market Traders 4)
  if (typeof mkNightSprites === "function") { try { mkNightSprites(sprites, ctx); } catch (error) { reportProblem(error, "market night people"); } } // night life (market-night.js)
  for (const l of mk.locals || []) sprites.push({ y: l.y, draw: () => {
    mkDrawWalker(ctx, l.x, l.y, t * 0.95, l.person.look, "down", null);
    const bob = Math.sin(mk.time * 2 + l.phase) * 3;
    ctx.font = `${Math.round(t * 0.36)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center";
    ctx.fillText("💬", l.x + t * 0.25, l.y - t * 1.05 + bob); ctx.textAlign = "start";
  } });
  for (const w of mk.crowd) sprites.push({ y: w.y, draw: () => mkDrawWalker(ctx, w.x, w.y, t * 0.9, w.look, w.dir, w.path.length && w.wait <= 0 ? w.step : null) });
  const myLook = typeof mkMyLook === "function" ? mkMyLook() : { g: myGender, age: "teen", skin: "s2", hair: myGender === "f" ? "ponytail" : "short", hairColor: "brown", shirt: "#f2b134", pants: "#2b4a6f" }; // (my character: market-me.js)
  const dance = typeof mkNightMe === "function" ? mkNightMe() : null; // dancing at a party (market-night.js)
  sprites.push({ y: mk.me.y, draw: () => mkDrawWalker(ctx, mk.me.x, mk.me.y + (dance ? dance.dy : 0), t, myLook, dance ? dance.dir : mk.me.dir, mk.me.moving ? mk.me.step : dance ? dance.step : null, (c, h) => {
    c.fillStyle = "#8b5a2b"; mkRoundRect(c, -h * 0.2, -h * 0.62, h * 0.4, h * 0.26, h * 0.06); // a backpack
    if (mk.me.dir === "up") c.fill();
  }) });
  sprites.sort((a, b) => a.y - b.y);
  for (const sp of sprites) { if (sp.x !== undefined && (sp.x < cx - t * 3 || sp.x > cx + vw + t * 3)) continue; sp.draw(); }
  // the Dead Sea gate's barrier, then what's above people's heads (tree tops, awnings, arches…)
  if (typeof mkDrawGateBar === "function" && z.points.some((p) => p.kind === "gate")) { try { mkDrawGateBar(ctx, z, Boolean(mk.gateOpen), mk.time); } catch (error) { reportProblem(error, "market gate"); } }
  if (z.over) mkDrawPicPart(ctx, z.over, mapW, mapH, view);
  if (typeof mkDrawNeighbors === "function") mkDrawNeighbors(ctx, view, "over");
  if (typeof mkDrawAmbientOver === "function") { try { mkDrawAmbientOver(ctx, z, mk.time, view); } catch (error) { reportProblem(error, "market ambient over"); } }
  if (typeof mkDrawDaylight === "function") mkDrawDaylight(ctx, z, view);
  if (typeof mkDrawNightOver === "function") { try { mkDrawNightOver(ctx, z, view); } catch (error) { reportProblem(error, "market night lights"); } }

  // the finds' glow on top of the night (so they're easy to see in the dark too)
  mkDrawFindGlows(ctx);

  // the stalls' names (in the learning language)
  ctx.font = `700 ${Math.round(t * 0.26)}px Rubik, sans-serif`; ctx.textAlign = "center";
  ctx.direction = mkRtl() ? "rtl" : "ltr";
  for (const p of z.points) {
    if (p.kind !== "trader" && p.kind !== "mine") continue;
    const person = p.kind === "trader" ? mkPersonById(p.id) : null;
    const label = p.kind === "mine" ? (mkPeople().stall ? mkPeople().stall.t : "⭐") : person && person.stall ? (typeof mkIsFavShop === "function" && mkIsFavShop(p.id) ? "⭐ " : "") + person.stall[0] : "";
    if (!label) continue;
    const [bx, by, bw] = p.box;
    const th = z.things.find((thing) => thing.trader === p.id);
    const lx = p.label ? p.label[0] * t : (bx + bw / 2) * t;
    const ly = p.label ? p.label[1] * t : th && th.face === "up" ? (by + 2.25) * t : by * t - t * 0.05;
    if (p.kind === "mine") { mkDrawMyStallSign(ctx, p, label, lx, ly); continue; }
    const lw = ctx.measureText(label).width + 14;
    ctx.fillStyle = "rgba(255,250,240,0.92)"; mkRoundRect(ctx, lx - lw / 2, ly - t * 0.24, lw, t * 0.34, 6); ctx.fill();
    ctx.strokeStyle = "rgba(90,60,30,0.35)"; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = "#4a3520"; ctx.fillText(label, lx, ly);
  }
  ctx.direction = "ltr"; ctx.textAlign = "start";
  if (typeof mkDrawHomeDoor === "function") mkDrawHomeDoor(ctx); // 🏠 my house's door (market-minimap.js)
  if (typeof MK_OVER_EXTRAS !== "undefined") for (const draw of MK_OVER_EXTRAS) { try { draw(ctx); } catch (error) { reportProblem(error, "market over extra"); } } // signs: for sale, my house, the barber… (Market Traders 4)
  if (typeof mkDrawMarkers === "function") mkDrawMarkers(ctx); // ❗ a favor to ask, ✅ an order is ready (market-life.js)
  if (typeof mkDrawMyName === "function") mkDrawMyName(ctx); // my name over my head (market-me.js)
  if (typeof mkDrawNav === "function") mkDrawNav(ctx); // 🧭 the trail to a shop (market-world.js)
  if (typeof mkDrawWeekOver === "function") mkDrawWeekOver(ctx); // Friday chatter over the crowd (market-week.js)

  // Seattle drizzle now and then
  if (mk.country === "us" && Math.sin(mk.time * 0.05) > 0.4) {
    ctx.strokeStyle = "rgba(200,220,235,0.4)"; ctx.lineWidth = 1;
    for (let i = 0; i < 70; i++) {
      const rx = cx + ((i * 73 + mk.time * 60) % vw), ry = cy + ((i * 131 + mk.time * 420) % vh);
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 3, ry + 10); ctx.stroke();
    }
  }
  // where I'm walking to
  if (mk.me.path.length) {
    const [ex, ey] = mk.me.path[mk.me.path.length - 1];
    ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 2;
    mkEllipse(ctx, (ex + 0.5) * t, (ey + 0.8) * t, t * 0.25, t * 0.1); ctx.stroke();
  }
}

// Draw the part of a place's picture that is on the screen (view = map units).
function mkDrawPicPart(ctx, pic, mapW, mapH, view) {
  if (!pic) return;
  const k = pic.width / mapW, kh = pic.height / mapH;
  const x0 = Math.max(0, Math.floor(view.x - 4)), y0 = Math.max(0, Math.floor(view.y - 4));
  const x1 = Math.min(mapW, Math.ceil(view.x + view.w + 4)), y1 = Math.min(mapH, Math.ceil(view.y + view.h + 4));
  if (x1 <= x0 || y1 <= y0) return;
  ctx.drawImage(pic, x0 * k, y0 * kh, (x1 - x0) * k, (y1 - y0) * kh, x0, y0, x1 - x0, y1 - y0);
}

// MY stall stands out (Daniel 2026-12-23: "the shop of the player should be more obvious"): a gold outline round it
// that gently pulses, a big gold banner with stars, and a bouncing ⭐ above it (you can see where it is from afar).
function mkDrawMyStallSign(ctx, p, label, lx, ly) {
  const t = MK.tile, [bx, by, bw, bh] = p.box;
  const pulse = 0.5 + Math.sin(mk.time * 2.6) * 0.5;
  ctx.save();
  // the gold outline
  ctx.strokeStyle = `rgba(255,200,40,${0.55 + pulse * 0.4})`;
  ctx.lineWidth = 3 + pulse * 2;
  ctx.setLineDash([10, 6]); ctx.lineDashOffset = -mk.time * 14;
  mkRoundRect(ctx, bx * t - 4, by * t - 4, bw * t + 8, (bh + 1) * t + 6, 12); ctx.stroke();
  ctx.setLineDash([]);
  // the banner
  ctx.font = `800 ${Math.round(t * 0.34)}px Rubik, sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  ctx.direction = mkRtl() ? "rtl" : "ltr";
  const text = `⭐ ${label} ⭐`;
  const w = ctx.measureText(text).width + 26, h = t * 0.5;
  const top = ly - t * 0.36;
  const g = ctx.createLinearGradient(0, top, 0, top + h);
  g.addColorStop(0, "#ffe27a"); g.addColorStop(1, "#f2a516");
  ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
  ctx.fillStyle = g; mkRoundRect(ctx, lx - w / 2, top, w, h, 10); ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "#a8650a"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#5a3200"; ctx.fillText(text, lx, top + h * 0.72);
  // the bouncing star above it
  const bob = Math.abs(Math.sin(mk.time * 3)) * t * 0.22;
  const sy = top - t * 0.42 - bob;
  ctx.direction = "ltr";
  ctx.font = `${Math.round(t * 0.55)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(255,200,40,0.9)"; ctx.shadowBlur = 12;
  ctx.fillText("⭐", lx, sy);
  ctx.restore();
}

// ---------- The stall view (a trader's face, or my customers') ----------

const mkSceneEl = document.getElementById("mk-scene");

function mkSizeFace() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const box = mkFace.parentElement;
  const w = box.clientWidth || 300, h = box.clientHeight || 240;
  mkFace.width = Math.round(w * dpr); mkFace.height = Math.round(h * dpr);
  mkFace.style.width = w + "px"; mkFace.style.height = h + "px";
}

function mkDrawScene(now) {
  const sc = mk.scene;
  const ctx = mkFaceCtx, W = mkFace.width, H = mkFace.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (typeof mkDrawScene2 === "function" && mkDrawScene2(ctx, W, H, now)) return; // the new look (market-life.js)
  // the background: the market behind them, a little blurry
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  const bgTop = { il: "#f3e3c2", mx: "#f6d7b0", us: "#cfd8df", de: "#dfe6ea" }[mk.country];
  sky.addColorStop(0, bgTop); sky.addColorStop(1, mkShade(bgTop, -0.25));
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  const rand = mkRand("bg" + (sc.person ? sc.person.id : "me"));
  for (let i = 0; i < 9; i++) { ctx.fillStyle = `hsla(${Math.floor(rand() * 360)},45%,${55 + rand() * 20}%,0.35)`; mkEllipse(ctx, rand() * W, H * (0.25 + rand() * 0.4), W * (0.05 + rand() * 0.08), H * (0.1 + rand() * 0.15)); ctx.fill(); }
  // the awning
  const colors = sc.kind === "mine" ? ["#f2b134", "#fff7e0"] : (sc.trader && sc.trader.awning) || ["#c0392b", "#f5efe0"];
  const stripe = W / 9;
  for (let i = 0; i < 10; i++) { ctx.fillStyle = colors[i % 2]; ctx.fillRect(i * stripe, 0, stripe, H * 0.12); ctx.beginPath(); ctx.arc(i * stripe + stripe / 2, H * 0.12, stripe / 2, 0, Math.PI); ctx.fill(); }
  // the person
  const who = sc.kind === "mine" ? sc.customer : sc.person;
  if (who) {
    const s = Math.min(W * 0.17, H * 0.2);
    const blink = (Math.floor(now / 100) % 45) === 0;
    const talk = now < (sc.talkUntil || 0) ? (Math.sin(now / 70) * 0.5 + 0.5) : 0;
    const enter = sc.enterAt ? Math.min(1, (now - sc.enterAt) / 450) : 1;
    const x = W * 0.5 + (1 - enter) * W * 0.7;
    const breathe = Math.sin(now / 700) * s * 0.02;
    mkDrawPortrait(ctx, x, H * 0.5 + breathe, s, who.look, sc.mood || "calm", talk, blink);
  }
  // the counter in front
  ctx.fillStyle = "#8b5e3c"; ctx.fillRect(0, H * 0.86, W, H * 0.14);
  ctx.fillStyle = "#a8744c"; ctx.fillRect(0, H * 0.86, W, H * 0.03);
}

function mkOpenSceneShell(title, subtitle) {
  mk.busy = true;
  mkSceneEl.hidden = false;
  mkSizeFace();
  document.getElementById("mk-scene-title").replaceChildren(mkTwo(mkNode("span"), { t: title, n: subtitle || "" }));
  document.getElementById("mk-tabs").replaceChildren();
  document.getElementById("mk-goods").replaceChildren();
  document.getElementById("mk-actions").replaceChildren();
  mkList(null);
  document.getElementById("mk-bubble").replaceChildren();
  document.getElementById("mk-picker").hidden = true;
  document.getElementById("mk-wallet").hidden = true;
  document.getElementById("mk-mine-bubble").hidden = true;
  mkShowMoney();
  mkShowSceneFood(); // (the food bar in restaurants: market-needs.js)
}

function mkCloseScene(quiet) {
  if (!mk.scene) return;
  const sc = mk.scene;
  if (!quiet && sc.kind === "trader") { const bye = mkTheir(sc.person, "bye", {}, "noThanks"); mkSpeak(bye.t, null, sc.person); }
  if (!quiet && sc.kind === "mine" && sc.customer && sc.step !== "gone") { /* (they just walk off) */ }
  clearTimeout(sc.nextTimer);
  mk.scene = null;
  mkSceneEl.hidden = true;
  mk.busy = false;
  mkStore();
}

// The person's speech bubble. Tap it to see the translation.
function mkSay(line, mood) {
  const sc = mk.scene;
  if (!sc) return;
  if (mood) sc.mood = mood;
  const show = () => { // (when the voice starts this line: the one before it is said to the end first)
    if (mk.scene !== sc) return;
    const bubble = document.getElementById("mk-bubble");
    mkTwo(bubble, line);
    const s = mkSave();
    const gloss = bubble.querySelector(".mk-n");
    if (gloss) {
      if ((s.seen || 0) < MK.translateFirst || mkSave().alwaysGloss) gloss.classList.add("show");
      else bubble.append(mkNode("span", "mk-peek", "👁"));
    }
    s.seen = (s.seen || 0) + 1;
    bubble.classList.remove("pop"); void bubble.offsetWidth; bubble.classList.add("pop");
  };
  mkSpeak(line.t, null, (sc.kind === "mine" ? sc.customer : sc.person) || { id: sc.kind }, show);
  mkNoteBonus(line); // (a promised extra: "…and a free sample!")
}
// What I say (my own bubble, low on the screen).
function mkISay(line) {
  const el = document.getElementById("mk-mine-bubble");
  mkTwo(el, line);
  el.hidden = false;
  el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
  mkSpeak(line.t, null, { id: "me", plain: true }); // (my own lines wait for theirs too)
}

// Action buttons: [{ line?, english, hebrew, go, cls }]
function mkActions(list) {
  const box = document.getElementById("mk-actions");
  box.replaceChildren();
  for (const a of list) {
    const b = mkNode("button", "mk-act " + (a.cls || ""));
    b.type = "button";
    if (a.line) mkTwo(b, a.line, { noGloss: a.noGloss });
    else setBilingual(b, a.english, a.hebrew);
    b.addEventListener("click", () => {
      if (b.disabled) return;
      try { a.go(b); } catch (error) { reportProblem(error, "market action"); }
      // (2026-12-24e, Daniel: "the dialogue … is really messed up": the old answers stayed tappable while the next
      // line was coming, so a second tap sold or delivered twice. Still the same buttons after the tap = they wait,
      // faded, until the next answers come; a choice that changes nothing gets them back after a few seconds.)
      if (b.isConnected && box.contains(b)) {
        const these = [...box.children];
        for (const x of these) { x.disabled = true; x.classList.add("mk-wait"); }
        setTimeout(() => { for (const x of these) if (x.isConnected) { x.disabled = false; x.classList.remove("mk-wait"); } }, 4000);
      }
    });
    box.append(b);
  }
  return box;
}

// The list on the side (recipes, my bag at the stall, gifts…): a box to fill, or null to hide it.
function mkList(fill) {
  const box = document.getElementById("mk-list");
  if (!box) return null;
  box.replaceChildren();
  box.hidden = !fill;
  if (fill) fill(box);
  return box;
}

// The cards on the counter. pick(item) when tapped. price(item) = a price tag to show, or null.
function mkGoods(items, pick, opts = {}) {
  const box = document.getElementById("mk-goods");
  box.replaceChildren();
  if (opts.empty && !items.length) { const p = mkNode("p", "mk-empty"); setBilingual(p, opts.empty[0], opts.empty[1]); box.append(p); }
  for (const it of items) {
    const card = mkNode("button", "mk-good");
    card.type = "button";
    card.dataset.id = it.id;
    card.append(mkItemPic(it));
    card.append(mkTwo(mkNode("span", "mk-good-name"), { t: it.t, n: it.n }));
    const tag = opts.tag ? opts.tag(it) : null;
    if (tag) card.append(mkNode("span", "mk-tag", tag));
    card.addEventListener("click", () => { try { pick(it, card); } catch (error) { reportProblem(error, "market goods"); } });
    box.append(card);
  }
}

// ---------- At a trader's stall ----------

function mkOpenTrader(id) {
  const person = mkPersonById(id);
  if (!person) return;
  const s = mkSave();
  mk.scene = { kind: "trader", person, trader: person, mood: "happy", enterAt: 0, talkUntil: 0, mode: "buy", step: "browse" };
  mkOpenSceneShell(person.stall ? person.stall[0] : person.name[0], person.stall ? person.stall[1] : person.name[1]);
  // tabs: buy (always), sell (what they need: market-supply.js), chat; ✅ pick up an old order (2026-12-24: no more
  // 🛠️ make, 🔁 swap or 🎁 gift: Daniel wants a network of supplies instead)
  const oldOrders = (s.orders || []).some((o) => o.by === person.id);
  const tabs = document.getElementById("mk-tabs");
  const addTab = (mode, en, he) => {
    const b = mkNode("button", "mk-tab" + (mode === "buy" ? " on" : ""));
    b.type = "button"; b.dataset.mode = mode;
    setBilingual(b, en, he);
    b.addEventListener("click", () => { for (const o of tabs.children) o.classList.toggle("on", o === b); mkTraderMode(mode); });
    tabs.append(b);
  };
  if (oldOrders) addTab("make", "✅ Pick up", "✅ לוֹקְחִים");
  addTab("buy", "🛍️ Buy", "🛍️ קוֹנִים");
  if ((person.buys && person.buys.length) || (typeof mkSupplyOf === "function" && mkSupplyOf(person.id).length)) addTab("sell", "💰 Sell", "💰 מוֹכְרִים");
  addTab("chat", "💬 Chat", "💬 שִׂיחָה");
  if (oldOrders) { for (const o of tabs.children) o.classList.toggle("on", o.dataset.mode === "make"); }
  const hello = (typeof mkFridayHello === "function" && mkFridayHello()) || mkTheir(person, "hello", { name: person.name }); // (Friday: market-week.js)
  mkSay(hello, "happy");
  void s;
  if (typeof mkTraderOpened === "function") mkTraderOpened(person); // friendship, a favor to ask, jealousy (market-life.js)
  mkTraderMode(oldOrders ? "make" : "buy");
}

function mkTraderGoods() {
  const sc = mk.scene;
  return mkItems().filter((it) => (it.sold || []).includes(sc.person.id));
}

function mkFixed(person) { return person.style === "fixed"; }

// The asking price for an item at this stall (their markup, my friendship with them, and where we are).
function mkStartPrice(person, item) {
  const mood = Math.max(-3, Math.min(5, mkSave().mood[person.id] || 0));
  const place = { market: 1, streets: 0.94, town: 1.08, quarter: 1.08, hills: 1, nature: 1.15, beach: 1.12 }[typeof mkAreaHere === "function" ? mkAreaHere() : mk.zone.id] || 1; // (the side streets are a bit cheaper)
  const markup = typeof person.markup === "number" ? person.markup : 1.3;
  const friend = typeof mkDealBonus === "function" ? mkDealBonus(person.id) : 0; // regular partners pay less (🤝 market-supply.js)
  const scarce = typeof mkScarce === "function" ? mkScarce(person, item) : 1; // (dearer when its materials run low)
  const ask = mkNice(item.price * markup * place * scarce * (1 - MK.moodStep * mood - friend));
  const floor = Math.min(ask, Math.max(1, Math.round(item.price * (typeof person.floor === "number" ? person.floor : 0.9) * place * (1 - MK.moodStep * Math.max(0, mood)))));
  return { ask: Math.max(1, ask), floor };
}

function mkTraderMode(mode) {
  const sc = mk.scene;
  sc.mode = mode; sc.step = "browse"; sc.item = null; sc.craft = null; sc.qty = 0; sc.supply = null;
  document.getElementById("mk-picker").hidden = true;
  document.getElementById("mk-wallet").hidden = true;
  for (const o of document.getElementById("mk-tabs").children) o.classList.toggle("on", o.dataset.mode === mode);
  mkList(null);
  if (typeof mkTraderMode2 === "function" && mkTraderMode2(mode)) return; // make, gift, chat (market-craft.js, market-life.js)
  const person = sc.person;
  if (mode === "buy") {
    mkGoods(mkTraderGoods(), (it, card) => mkAskPrice(it, card), { tag: typeof mkBuyTag === "function" ? (it) => mkBuyTag(person, it) : mkFixed(person) ? (it) => mkDigits(mkStartPrice(person, it).ask) + mkPerUnit(it) : null });
    for (const card of document.querySelectorAll("#mk-goods .mk-good")) { const it = mkItem(card.dataset.id); if (it && typeof mkOutOf === "function" && mkOutOf(person, it)) card.classList.add("mk-off"); }
    mkActions([{ english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene() }]);
    mkHintIn("Tap something to ask its price.", "לוֹחֲצִים עַל מַשֶּׁהוּ כְּדֵי לִשְׁאֹל כַּמָּה הוּא עוֹלֶה.");
  } else if (mode === "sell") {
    const mine = Object.keys(mkSave().inv).map(mkItem).filter((it) => it && !mkSave().lock[it.id] && (person.buys || []).includes(it.cat));
    mkGoods(mine, (it) => mkOfferToTrader(it), { tag: (it) => `×${mkCount(it.id)}`, empty: ["You have nothing they buy.", "אֵין לָכֶם מַשֶּׁהוּ שֶׁהֵם קוֹנִים."] });
    mkActions([{ english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene() }]);
    mkHintIn("Tap one of your things to offer it.", "לוֹחֲצִים עַל מַשֶּׁהוּ שֶׁלָּכֶם כְּדֵי לְהַצִּיעַ אוֹתוֹ.");
  } else if (mode === "swap") {
    const mine = Object.keys(mkSave().inv).map(mkItem).filter((it) => it && !mkSave().lock[it.id] && (it.album || (person.buys || []).includes(it.cat)));
    mkGoods(mine, (it) => mkSwapOffer(it), { tag: (it) => `×${mkCount(it.id)}`, empty: ["Find things to swap first (✨).", "קֹדֶם מוֹצְאִים דְּבָרִים לְהַחְלָפָה (✨)."] });
    mkActions([{ english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene() }]);
    mkHintIn("Tap one of yours: they'll offer something for it.", "לוֹחֲצִים עַל מַשֶּׁהוּ שֶׁלָּכֶם: הֵם יַצִּיעוּ מַשֶּׁהוּ בִּמְקוֹמוֹ.");
  }
}

function mkHintIn(english, hebrew) {
  const el = document.getElementById("mk-scene-hint");
  setBilingual(el, english, hebrew);
}

function mkMarkCard(item) {
  for (const c of document.querySelectorAll(".mk-good")) c.classList.toggle("on", item && c.dataset.id === item.id);
}

// Step 1: ask the price. One of 3 sentences is right.
function mkAskPrice(item) {
  const sc = mk.scene;
  const person = sc.person;
  sc.item = item; sc.step = "ask";
  sc.bonus = null; // (a promise was for the thing before)
  mkMarkCard(item);
  document.getElementById("mk-picker").hidden = true;
  document.getElementById("mk-wallet").hidden = true;
  const prices = mkStartPrice(person, item);
  sc.ask = prices.ask; sc.floor = prices.floor; sc.firstAsk = prices.ask;
  sc.patience = typeof person.patience === "number" ? person.patience : 4;
  sc.done = false;
  const say = MK_SAY[mkLang()];
  const right = mkFill(mkPick(say.askPrice));
  const wrongs = shuffle([...say.distract]).slice(0, 2).map((l) => mkFill(l));
  const options = shuffle([{ line: right, ok: true }, ...wrongs.map((l) => ({ line: l, ok: false }))]);
  mkHintIn("What do you say? (Ask the price.)", "מָה אוֹמְרִים? (שׁוֹאֲלִים מָה הַמְּחִיר.)");
  mkActions([
    ...options.map((o) => ({ line: o.line, noGloss: true, cls: "mk-say-opt", go: (button) => {
      if (o.ok) {
        playSound("correct", 0.6);
        button.classList.add("right");
        mkISay(o.line);
        mkLater(0.9 + o.line.t.length * 0.04, () => mkTellPrice());
      } else {
        playSound("wrong", 0.7);
        button.classList.add("wrong"); button.disabled = true;
        mkISay(o.line);
        mkLater(0.9 + o.line.t.length * 0.04, () => mkSay(mkTheir(person, "confused", {}), "think"));
        const s = mkSave(); s.mood[person.id] = Math.max(-3, (s.mood[person.id] || 0) - 0.25);
      }
    } })),
    { english: "← Back", hebrew: "← חֲזָרָה", cls: "mk-quiet", go: () => mkTraderMode("buy") },
  ]);
}

// Step 2: they say the price.
function mkTellPrice() {
  const sc = mk.scene;
  if (!sc || sc.kind !== "trader") return;
  sc.step = "price";
  mkSay(mkTheir(sc.person, "price", { price: sc.ask, item: sc.item }), "happy");
  mkBuyChoices();
}

function mkBuyChoices(lastRound) {
  const sc = mk.scene;
  const person = sc.person;
  mkHintIn(`What now? (Tap the bubble to see it in your language.)`, `וְעַכְשָׁו? (לְחִיצָה עַל הַבּוּעָה מְתַרְגֶּמֶת.)`);
  const list = [
    { line: mkPhrase("take"), cls: "mk-good-act", go: () => { mkISay(mkPhrase("take")); mkLater(0.8, () => mkPay(sc.ask)); } },
  ];
  if (!sc.done && !lastRound) list.push({ line: mkPhrase("offer", { offer: Math.max(1, mkNice(sc.ask * 0.75)) }), english: "", cls: "mk-offer-act", go: () => mkPicker(Math.max(1, mkNice(sc.ask * 0.75)), (offer) => mkMakeOffer(offer), "offer") });
  list.push({ line: mkPhrase("noThanks"), cls: "mk-quiet", go: () => { mkISay(mkPhrase("noThanks")); mkLater(0.6, () => { mkSay(mkTheir(person, "bye", {}), "calm"); mkTraderMode(sc.mode === "make" ? "make" : "buy"); }); } });
  mkActions(list);
  // the offer button shows "Too expensive! …?" with a blank for the number
  const offerBtn = document.querySelector(".mk-offer-act .mk-t");
  if (offerBtn) offerBtn.textContent = offerBtn.textContent.replace(mkWords(Math.max(1, mkNice(sc.ask * 0.75)), mk.country), "…");
  const offerGloss = document.querySelector(".mk-offer-act .mk-n");
  if (offerGloss) offerGloss.textContent = offerGloss.textContent.replace(mkDigits(Math.max(1, mkNice(sc.ask * 0.75)), mk.country), "…");
}

// I offer less: their answer depends on who they are.
function mkMakeOffer(offer) {
  const sc = mk.scene;
  const person = sc.person;
  const line = mkPhrase("offer", { offer });
  mkISay(line);
  mkLater(0.7 + line.t.length * 0.045, () => {
    if (!mk.scene) return;
    const give = typeof person.give === "number" ? person.give : 0.5;
    const touchy = typeof person.touchy === "number" ? person.touchy : 0.5;
    const s = mkSave();
    if (mkFixed(person)) { mkSay(mkTheir(person, "counter", { offer, price: sc.ask }), "calm"); mkBuyChoices(true); return; }
    if (offer >= sc.ask) { mkSay(mkTheir(person, "accept", { offer: sc.ask, price: sc.ask }), "laugh"); mkActionsPayNow(sc.ask); return; }
    if (offer < sc.firstAsk * touchy) {
      sc.patience -= 2;
      s.mood[person.id] = Math.max(-3, (s.mood[person.id] || 0) - 1);
      if (sc.patience <= 0) { sc.done = true; mkSay(mkTheir(person, "refuse", { price: sc.ask, offer }), "angry"); mkBuyChoices(true); return; }
      mkSay(mkTheir(person, "insult", { offer, price: sc.ask }), "angry");
      mkBuyChoices();
      return;
    }
    const target = Math.max(offer, sc.floor);
    let newAsk = Math.round(sc.ask - (sc.ask - target) * give);
    newAsk = Math.max(sc.floor, Math.min(sc.ask - 1, mkNice(newAsk)));
    if (newAsk < sc.floor) newAsk = sc.floor;
    const close = Math.max(1, Math.round(sc.firstAsk * 0.05));
    if (offer >= sc.floor && newAsk - offer <= close) { mkSay(mkTheir(person, "accept", { offer, price: offer }), "happy"); mkActionsPayNow(offer); return; }
    sc.patience -= 1;
    if (newAsk <= sc.floor || sc.patience <= 0) {
      sc.ask = Math.max(sc.floor, Math.min(sc.ask, newAsk));
      sc.done = true;
      mkSay(mkTheir(person, "final", { price: sc.ask, offer }), "annoyed");
      mkBuyChoices(true);
      return;
    }
    sc.ask = newAsk;
    mkSay(mkTheir(person, "counter", { offer, price: sc.ask }), "think");
    mkBuyChoices();
  });
}

function mkActionsPayNow(price) {
  mk.scene.ask = price;
  mkActions([
    { line: mkPhrase("deal"), cls: "mk-good-act", go: () => { mkISay(mkPhrase("deal")); mkLater(0.6, () => mkPay(price)); } },
  ]);
}

// ---------- The amount picker (the number in words as you change it) ----------

function mkPicker(start, onSay, kind) {
  const box = document.getElementById("mk-picker");
  box.hidden = false;
  let value = Math.max(1, Math.round(start));
  const words = document.getElementById("mk-pick-words");
  const digits = document.getElementById("mk-pick-digits");
  const show = () => {
    words.textContent = mkWords(value, mk.country);
    words.lang = mkLang(); words.dir = mkRtl() ? "rtl" : "ltr";
    digits.textContent = mkDigits(value, mk.country);
  };
  const step = (dir, big) => {
    const unit = value < 20 ? 1 : value < 100 ? (big ? 10 : 1) : value < 1000 ? (big ? 50 : 5) : (big ? 500 : 50);
    value = Math.max(1, value + dir * (big ? Math.max(unit, 5) : unit));
    show();
    playSound("key", 0.8);
  };
  for (const b of box.querySelectorAll("[data-step]")) {
    b.onclick = () => step(Number(b.dataset.step) > 0 ? 1 : -1, Math.abs(Number(b.dataset.step)) > 1);
  }
  document.getElementById("mk-pick-say").onclick = () => { box.hidden = true; onSay(value); };
  document.getElementById("mk-pick-hear").onclick = () => mkSpeak(mkWords(value, mk.country));
  setBilingual(document.getElementById("mk-pick-title"), kind === "price" ? "Your price:" : kind === "ask" ? "You want:" : "Your offer:", kind === "price" ? "הַמְּחִיר שֶׁלָּכֶם:" : kind === "ask" ? "אַתֶּם רוֹצִים:" : "הַהַצָּעָה שֶׁלָּכֶם:");
  show();
  mkActions([{ english: "← Back", hebrew: "← חֲזָרָה", cls: "mk-quiet", go: () => { box.hidden = true; if (mk.scene && mk.scene.kind === "trader" && mk.scene.mode === "buy") mkBuyChoices(); else if (mk.scene && mk.scene.kind === "trader") mkTraderMode(mk.scene.mode); else if (mk.scene) mkStallPriceChoices(); } }]);
}

// ---------- Paying (real coins and bills, and change) ----------

function mkPay(price) {
  const sc = mk.scene;
  if (typeof mkBuyQty === "function" && mkBuyQty(price)) return; // how many? (market-supply.js; then it pays the total)
  sc.step = "pay";
  const s = mkSave();
  const c = MK_COUNTRIES[mk.country];
  const wallet = document.getElementById("mk-wallet");
  wallet.hidden = false;
  let onCounter = 0;
  const money = document.getElementById("mk-wallet-money");
  const counter = document.getElementById("mk-wallet-counter");
  const coins = document.getElementById("mk-wallet-coins");
  const show = () => {
    setBilingual(money, `In your wallet: ${mkDigits(s.money - onCounter)}`, `בָּאַרְנָק: ${mkDigits(s.money - onCounter)}`);
    counter.replaceChildren();
    const sum = mkNode("b", null, mkDigits(onCounter));
    counter.append(sum);
    const words = mkNode("small", null, onCounter ? mkWords(onCounter, mk.country) : "");
    words.lang = mkLang(); words.dir = mkRtl() ? "rtl" : "ltr";
    counter.append(words);
    for (const b of coins.children) b.disabled = Number(b.dataset.v) > s.money - onCounter;
  };
  coins.replaceChildren();
  for (const v of [...c.coins, ...c.notes]) {
    const b = mkNode("button", c.coins.includes(v) ? "mk-coin" : "mk-note", mkDigits(v));
    b.type = "button"; b.dataset.v = v;
    b.addEventListener("click", () => { if (v > s.money - onCounter) return; onCounter += v; playSound("key"); show(); });
    coins.append(b);
  }
  document.getElementById("mk-wallet-back").onclick = () => { onCounter = 0; show(); };
  mkHintIn(`Pay ${mkWords(price, mk.country)}: put money on the counter.`, `מְשַׁלְּמִים: שָׂמִים כֶּסֶף עַל הַדֶּלְפֵּק.`);
  const hint = document.getElementById("mk-scene-hint");
  hint.querySelector(".en, .he") && null;
  let paidOnce = false; // (a second tap on Pay must not pay — or give the thing — twice)
  const finish = (paid, change) => {
    if (paidOnce) return;
    paidOnce = true;
    wallet.hidden = true;
    mkActions([]);
    mkMoney(-(paid - change));
    s.stats.bought = (s.stats.bought || 0) + 1;
    s.stats.spent = (s.stats.spent || 0) + (paid - change);
    s.mood[sc.person.id] = Math.min(5, (s.mood[sc.person.id] || 0) + 1);
    if (typeof mkBought === "function") mkBought(sc.person, paid - change); // friendship (market-life.js)
    // an order for a craftsman, or a beach ticket, instead of a thing to take (market-craft.js)
    if (typeof mkPaidSpecial === "function" && mkPaidSpecial(sc, change)) { mkStore(); return; }
    const fresh = mkAdd(sc.item.id, sc.qty || 1);
    mkStore();
    playSound("grab");
    mkGiveBonus(); // (what they promised on top, if anything)
    const after = () => {
      if (!mk.scene) return;
      mkSay(mkTheir(sc.person, "thanks", { item: sc.item }), "laugh");
      if (mkEatTip(sc.item)) { /* (how to eat it matters more than the album) */ } else if (fresh) mkHint("📖 New in your album!", "📖 חָדָשׁ בָּאַלְבּוֹם!");
      mkLater(1.4, () => { if (mk.scene && mk.scene.kind === "trader") mkTraderMode(sc.mode === "make" ? "make" : "buy"); });
    };
    if (change > 0) { mkSay(mkPhrase("change", { price: change }), "happy"); mkLater(1.8, after); }
    else if (paid) { mkSay(mkPhrase("exact"), "happy"); mkLater(1.2, after); }
    else after();
  };
  mkActions([
    { english: "💵 Pay", hebrew: "💵 לְשַׁלֵּם", cls: "mk-good-act", go: () => {
      if (onCounter < price) { mkSay(mkPhrase("missing", { price: price - onCounter }), "think"); return; }
      finish(onCounter, onCounter - price);
    } },
    { line: mkPhrase("card"), cls: "mk-quiet", go: () => {
      if (s.money < price) { mkHint("Not enough money.", "אֵין מַסְפִּיק כֶּסֶף."); playSound("wrong"); return; }
      mkISay(mkPhrase("card"));
      document.getElementById("mk-wallet").hidden = true;
      mkLater(1, () => finish(price, 0)); // (a card pays exactly: no change)
    } },
    { line: mkPhrase("noThanks"), cls: "mk-quiet", go: () => { wallet.hidden = true; mkISay(mkPhrase("noThanks")); mkLater(0.7, () => sc.mode === "ticket" ? mkCloseScene(true) : mkTraderMode(sc.mode === "make" ? "make" : "buy")); } },
  ]);
  show();
  if (s.money < Math.min(price, sc.floor || price)) mkHint(`You only have ${mkDigits(s.money)}.`, `יֵשׁ לָכֶם רַק ${mkDigits(s.money)}.`);
}

// ---------- Selling to a trader, swapping ----------

function mkOfferToTrader(item) {
  const sc = mk.scene, person = sc.person;
  sc.item = item; mkMarkCard(item);
  const mood = Math.max(-3, Math.min(5, mkSave().mood[person.id] || 0));
  const pay = typeof person.buyPay === "number" ? person.buyPay : 0.5;
  const friend = typeof mkDealBonus === "function" ? mkDealBonus(person.id) : 0; // (🤝 regular partners)
  const foundK = typeof mkFoundK === "function" ? mkFoundK(item) : 1; // (✨ finds off the ground sell cheap: market-supply.js)
  sc.bid = Math.max(1, mkNice(item.price * pay * foundK * (1 + MK.moodStep * Math.max(0, mood) + friend)));
  sc.maxBid = Math.max(sc.bid, Math.round(item.price * foundK * Math.min(0.95, pay + 0.25)));
  sc.patience = typeof person.patience === "number" ? person.patience : 4;
  mkISay(mkPhrase("sell"));
  mkLater(1.2, () => { mkSay(mkTheir(person, "buy", { item, price: sc.bid }), "think"); mkSellChoices(); });
}

function mkSellChoices(last) {
  const sc = mk.scene, person = sc.person;
  const list = [{ line: mkPhrase("deal"), cls: "mk-good-act", go: () => { mkISay(mkPhrase("deal")); mkLater(0.8, () => mkSoldToTrader(sc.bid)); } }];
  if (!last) list.push({ english: "💬 Ask for more…", hebrew: "💬 לְבַקֵּשׁ יוֹתֵר…", go: () => mkPicker(mkNice(sc.bid * 1.4), (want) => {
    mkISay(mkPhrase("askMore", { offer: want }));
    mkLater(1.4, () => {
      const give = typeof person.give === "number" ? person.give : 0.5;
      if (want <= sc.bid) { mkSay(mkTheir(person, "accept", { offer: want, price: want }), "happy"); sc.bid = want; mkSellChoices(true); return; }
      if (want > sc.maxBid * 1.8) { mkSay(mkTheir(person, "refuse", { offer: want, price: sc.bid }), "annoyed"); mkSellChoices(true); return; }
      const nb = Math.min(sc.maxBid, mkNice(sc.bid + (Math.min(want, sc.maxBid) - sc.bid) * give));
      sc.patience--;
      if (want - nb <= Math.max(1, Math.round(sc.bid * 0.05)) && want <= sc.maxBid) { sc.bid = want; mkSay(mkTheir(person, "accept", { offer: want, price: want }), "happy"); mkSellChoices(true); return; }
      sc.bid = Math.max(sc.bid, nb);
      if (sc.patience <= 0 || sc.bid >= sc.maxBid) { mkSay(mkTheir(person, "final", { price: sc.bid, offer: want }), "annoyed"); mkSellChoices(true); return; }
      mkSay(mkTheir(person, "counter", { offer: want, price: sc.bid }), "think");
      mkSellChoices();
    });
  }, "ask") });
  list.push({ line: mkPhrase("noThanks"), cls: "mk-quiet", go: () => { mkISay(mkPhrase("noThanks")); mkLater(0.7, () => mkTraderMode("sell")); } });
  mkActions(list);
}

function mkSoldToTrader(price) {
  const sc = mk.scene;
  mkAdd(sc.item.id, -1);
  mkMoney(price);
  const s = mkSave();
  s.stats.sold = (s.stats.sold || 0) + 1; s.stats.earned = (s.stats.earned || 0) + price;
  if (typeof mkFriendAdd === "function") mkFriendAdd(sc.person, 10);
  mkStore();
  playSound("score");
  mkSay(mkTheir(sc.person, "thanks", { item: sc.item }), "laugh");
  mkFloat(`+${mkDigits(price)}`);
  mkLater(1.2, () => { if (mk.scene) mkTraderMode("sell"); });
}

function mkSwapOffer(mine) {
  const sc = mk.scene, person = sc.person;
  sc.item = mine; mkMarkCard(mine);
  // something of theirs worth about the same (a little less: they're traders)
  const theirs = mkTraderGoods().filter((it) => it.id !== mine.id && it.price <= mine.price * 1.05 && it.price >= mine.price * 0.4);
  mkISay(mkPhrase("swap"));
  mkLater(1.1, () => {
    if (!theirs.length) { mkSay(mkTheir(person, "nobuy", { item: mine }, "noThanks"), "think"); return; }
    const best = theirs.sort((a, b) => b.price - a.price)[Math.floor(Math.random() * Math.min(3, theirs.length))];
    sc.swapFor = best;
    mkSay(mkTheir(person, "swap", { item: mine, offer: best }), "happy");
    mkGoods([best], () => {}, { tag: () => `≈${mkDigits(best.price)}` });
    mkActions([
      { line: mkPhrase("deal"), cls: "mk-good-act", go: () => {
        mkISay(mkPhrase("deal"));
        mkAdd(mine.id, -1);
        const fresh = mkAdd(best.id, 1);
        mkStore();
        playSound("grab");
        mkLater(0.9, () => { mkSay(mkTheir(person, "thanks", { item: best }), "laugh"); if (fresh) mkHint("📖 New in your album!", "📖 חָדָשׁ בָּאַלְבּוֹם!"); mkLater(1.2, () => mk.scene && mkTraderMode("swap")); });
      } },
      { line: mkPhrase("noThanks"), cls: "mk-quiet", go: () => { mkISay(mkPhrase("noThanks")); mkLater(0.6, () => mkTraderMode("swap")); } },
    ]);
  });
}

function mkFloat(text) {
  const el = mkNode("div", "mk-float", text);
  mkSceneEl.append(el);
  setTimeout(() => el.remove(), 1600);
}

// ---------- Chatting with people standing around ----------

function mkOpenChat(person) {
  mk.scene = { kind: "chat", person, mood: "happy", enterAt: 0, talkUntil: 0, said: 0 };
  mkOpenSceneShell(person.name[0], person.name[1]);
  let lines = shuffle([...(person.lines && person.lines.chat) || []]);
  if (typeof mkFridayChat === "function") lines = mkFridayChat(lines);
  const next = () => {
    if (!mk.scene) return;
    const line = lines[mk.scene.said++ % Math.max(1, lines.length)];
    mkSay(line ? mkFill(line, { name: person.name }) : { t: "🙂", n: "🙂" }, ["happy", "laugh", "calm", "think"][mk.scene.said % 4]);
  };
  next();
  mkHintIn("Tap the bubble to see it in your language.", "לְחִיצָה עַל הַבּוּעָה מְתַרְגֶּמֶת.");
  mkActions([
    { english: "💬 More", hebrew: "💬 עוֹד", go: next },
    { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) },
  ]);
}

// ---------- My stall: customers ----------

// What customers can buy: the things on my stall's tables and shelves (market-bag.js).
function mkSellable() {
  return mkDisplayItems();
}

function mkOpenStall() {
  const people = mkPeople();
  mk.scene = { kind: "mine", customer: null, mood: "calm", enterAt: 0, talkUntil: 0, step: "waiting", served: 0 };
  mkOpenSceneShell(people.stall ? people.stall.t : "⭐", people.stall ? people.stall.n : "");
  const tabs = document.getElementById("mk-tabs");
  for (const [mode, en, he] of [["sell", "🛎️ Sell", "🛎️ מוֹכְרִים"], ["arrange", "🧺 Arrange", "🧺 מְסַדְּרִים"]]) {
    const b = mkNode("button", "mk-tab" + (mode === "sell" ? " on" : ""));
    b.type = "button"; b.dataset.mode = mode;
    setBilingual(b, en, he);
    b.addEventListener("click", () => mkStallMode(mode));
    tabs.append(b);
  }
  // nothing on display yet? Start by arranging.
  mkStallMode(mkDisplayItems().length ? "sell" : "arrange");
}

// My stall: selling to customers, or arranging the tables and shelves (market-bag.js).
function mkStallMode(mode) {
  const sc = mk.scene;
  if (!sc || sc.kind !== "mine") return;
  for (const o of document.getElementById("mk-tabs").children) o.classList.toggle("on", o.dataset.mode === mode);
  clearTimeout(sc.nextTimer);
  sc.mode = mode;
  document.getElementById("mk-picker").hidden = true;
  document.getElementById("mk-mine-bubble").hidden = true;
  mkList(null);
  if (mode === "arrange") { sc.customer = null; sc.step = "arrange"; document.getElementById("mk-bubble").replaceChildren(); mkArrange(); return; }
  sc.step = "waiting"; sc.customer = null;
  mkShowMyGoods();
  document.getElementById("mk-bubble").replaceChildren();
  if (!mkDisplayItems().length) {
    mkHintIn("Your tables are empty! Tap 🧺 Arrange and put things on them.", "הַשֻּׁלְחָנוֹת רֵיקִים! לוֹחֲצִים 🧺 מְסַדְּרִים וְשָׂמִים עֲלֵיהֶם דְּבָרִים.");
    mkActions([{ english: "🚪 Close the stall", hebrew: "🚪 סוֹגְרִים אֶת הַדּוּכָן", cls: "mk-quiet", go: () => mkCloseScene(true) }]);
    return;
  }
  mkHintIn("Wait for a customer…", "מְחַכִּים לְלָקוֹחַ…");
  mkActions([{ english: "🚪 Close the stall", hebrew: "🚪 סוֹגְרִים אֶת הַדּוּכָן", cls: "mk-quiet", go: () => mkCloseScene(true) }]);
  sc.nextTimer = setTimeout(mkNextCustomer, 1200);
}

function mkShowMyGoods() {
  const items = mkSellable().slice(0, 40);
  mkGoods(items, (it, card) => mkCustomerPick(it, card), {
    tag: (it) => `×${mkDisplayCount(it.id)}`,
    empty: ["Your stall is empty! Find things (✨) or buy some to sell.", "הַדּוּכָן רֵיק! מוֹצְאִים דְּבָרִים (✨) אוֹ קוֹנִים כְּדֵי לִמְכֹּר."],
  });
}

function mkNextCustomer() {
  const sc = mk.scene;
  if (!sc || sc.kind !== "mine" || !mk.on) return;
  const all = mkPeople().customers || [];
  if (!all.length) return;
  let customer = mkPick(all);
  if (sc.customer && all.length > 1) while (customer === sc.customer) customer = mkPick(all);
  sc.customer = customer; sc.mood = "happy"; sc.enterAt = performance.now(); sc.mistakes = 0; sc.round = 0;
  sc.patience = 2 + Math.floor(Math.random() * 2);
  document.getElementById("mk-mine-bubble").hidden = true;
  playSound("swish", 0.5);
  mkSay(mkTheir(customer, "hello", { name: customer.name }), "happy");
  mkLater(1.6, () => mkCustomerWants());
}

// What do they want? By name, by color or by kind; sometimes something I don't have.
function mkCustomerWants() {
  const sc = mk.scene;
  if (!sc || sc.kind !== "mine") return;
  const c = sc.customer;
  const mine = mkSellable();
  const liked = mine.filter((it) => (c.wants || []).includes(it.cat));
  const pool = liked.length && Math.random() < 0.75 ? liked : mine;
  const roll = Math.random();
  let want;
  if (!pool.length || roll < 0.14) {
    const other = mkItems().filter((it) => (c.wants || []).includes(it.cat) && !mkDisplayCount(it.id));
    const it = mkPick(other.length ? other : mkItems().filter((x) => !mkDisplayCount(x.id)));
    want = { kind: "item", item: it, have: false };
  } else if (roll < 0.62) want = { kind: "item", item: mkPick(pool), have: true };
  else if (roll < 0.82) {
    const colors = [...new Set(pool.map((it) => it.color).filter((col) => col && MK_SAY[mkLang()].colors[col]))];
    const color = mkPick(colors);
    want = color ? { kind: "color", color, have: true } : { kind: "item", item: mkPick(pool), have: true };
  } else {
    const cats = [...new Set(pool.map((it) => it.cat).filter((cat) => MK_SAY[mkLang()].cats[cat]))];
    const cat = mkPick(cats);
    want = cat ? { kind: "cat", cat, have: true } : { kind: "item", item: mkPick(pool), have: true };
  }
  sc.want = want; sc.step = "want";
  let line;
  if (want.kind === "item") line = mkTheir(c, "want", { item: want.item, askForm: true }, "wantCat");
  else if (want.kind === "color") line = mkPhrase("wantColor", { color: want.color });
  else line = mkPhrase("wantCat", { cat: want.cat });
  mkSay(line, "calm");
  mkHintIn("What do they want? Tap it on your counter.", "מָה הֵם רוֹצִים? לוֹחֲצִים עָלָיו עַל הַדֶּלְפֵּק.");
  mkActions([
    { line: mkPhrase("dontHave"), cls: "mk-quiet", go: () => mkCustomerPick(null) },
    { english: "🚪 Close the stall", hebrew: "🚪 סוֹגְרִים אֶת הַדּוּכָן", cls: "mk-quiet", go: () => mkCloseScene(true) },
  ]);
}

function mkWantMatches(want, item) {
  if (!item) return !want.have || !mkSellable().some((it) => mkWantMatches(want, it));
  if (want.kind === "item") return want.item && item.id === want.item.id;
  if (want.kind === "color") return item.color === want.color;
  if (want.kind === "cat") return item.cat === want.cat;
  return false;
}

function mkCustomerPick(item) {
  const sc = mk.scene;
  if (!sc || sc.kind !== "mine" || sc.step !== "want") return;
  const c = sc.customer;
  if (mkWantMatches(sc.want, item)) {
    if (!item) { // I said I don't have it, and that's right
      mkISay(mkPhrase("dontHave"));
      playSound("correct", 0.5);
      mkLater(1.2, () => { mkSay(mkPhrase("noneBye"), "calm"); mkCustomerGone(); }); // (not their "leave" lines: those are about the price)
      return;
    }
    sc.item = item; mkMarkCard(item);
    playSound("correct", 0.6);
    mkISay(mkPhrase("here"));
    sc.max = item.price * (c.pay ? c.pay[0] + Math.random() * (c.pay[1] - c.pay[0]) : 1) * (c.kind === "collector" && item.album && item.rare >= 2 ? 1.2 : 1) * mkAppealPay();
    mkLater(1.1, () => { mkSay(mkTheir(c, "howmuch", { item }), "think"); sc.step = "price"; mkStallPriceChoices(); });
    return;
  }
  // wrong
  sc.mistakes++;
  playSound("wrong", 0.6);
  if (item) mkMarkCard(item);
  else mkISay(mkPhrase("dontHave"));
  if (sc.mistakes >= 2) { mkLater(0.9, () => { mkSay(mkPhrase("wrongBye"), "annoyed"); mkCustomerGone(); }); return; }
  mkLater(0.9, () => {
    const w = sc.want;
    if (w.kind === "item") mkSay(mkPhrase("noAsked", { item: w.item, askForm: true }), "annoyed");
    else if (w.kind === "color") mkSay(mkPhrase("wantColor", { color: w.color }), "annoyed");
    else mkSay(mkPhrase("wantCat", { cat: w.cat }), "annoyed");
  });
}

function mkStallPriceChoices() {
  const sc = mk.scene;
  if (!sc || sc.kind !== "mine") return;
  mkHintIn(`Name your price. (It's worth about ${mkDigits(sc.item.price)}.)`, `אוֹמְרִים מְחִיר. (זֶה שָׁוֶה בְּעֵרֶךְ ${mkDigits(sc.item.price)}.)`);
  mkPicker(mkNice(sc.item.price * 1.2), (price) => mkStallSay(price), "price");
}

function mkStallSay(price) {
  const sc = mk.scene, c = sc.customer;
  sc.price = price;
  const line = mkPhrase("myPrice", { price });
  mkISay(line);
  mkLater(0.8 + line.t.length * 0.045, () => {
    if (!mk.scene) return;
    if (price <= sc.max) { mkSay(mkTheir(c, "accept", { price }), "laugh"); mkLater(1.4, () => mkSoldToCustomer(price)); return; }
    // (the smallest amount, or a counter-offer that couldn't be lower than my price: no silly "1? I only have 1…".
    // They buy it if it's worth at least about half that, or say it's not worth their coin.)
    const lowest = mkNice(sc.max * (0.72 + 0.1 * (sc.round + 1)));
    if (price <= 1 || lowest < 1 || lowest >= price) {
      if (price <= Math.max(1, sc.max * 2)) { mkSay(mkTheir(c, "accept", { price }), "happy"); mkLater(1.4, () => mkSoldToCustomer(price)); }
      else { mkSay(mkNotWorthLine(price), "annoyed"); mkCustomerGone(); }
      return;
    }
    sc.round++;
    if (price > sc.max * 2.2 || sc.round > sc.patience) { mkSay(mkTheir(c, "leave", { price }), "annoyed"); mkCustomerGone(); return; }
    const offer = Math.max(1, Math.min(price - 1, mkNice(sc.max * (0.72 + 0.1 * sc.round))));
    sc.offer = offer;
    mkSay(mkTheir(c, "counter", { price, offer }), "think");
    mkActions([
      { line: mkPhrase("deal"), cls: "mk-good-act", go: () => { mkISay(mkPhrase("deal")); mkLater(0.9, () => mkSoldToCustomer(offer)); } },
      { english: "💬 Another price…", hebrew: "💬 מְחִיר אַחֵר…", go: () => mkPicker(mkNice((price + offer) / 2), (p) => mkStallSay(p), "price") },
      { line: mkPhrase("final", { price }), cls: "", go: () => {
        mkISay(mkPhrase("final", { price }));
        mkLater(1.4, () => {
          if (price <= sc.max * 1.04) { mkSay(mkTheir(c, "accept", { price }), "happy"); mkLater(1.3, () => mkSoldToCustomer(price)); }
          else { mkSay(mkTheir(c, "leave", { price }), "annoyed"); mkCustomerGone(); }
        });
      } },
      { line: mkPhrase("noThanks"), cls: "mk-quiet", go: () => { mkISay(mkPhrase("noThanks")); mkLater(0.8, () => { mkSay(mkTheir(c, "leave", {}), "sad"); mkCustomerGone(); }); } },
    ]);
  });
}

// A customer who won't pay even the smallest amount (Daniel's sister priced a cheap thing at ₪1 and the customer said
// "1? I only have 1…" and walked off). Now: a thing worth almost nothing is bought for the smallest coin, or the
// customer says plainly it's not worth spending their coin on.
const MK_NOT_WORTH = [
  { he: "{price}? חֲבָל לִי לְבַזְבֵּז עַל זֶה כֶּסֶף. לֹא, תּוֹדָה.", en: "{price}? I don't want to waste my money on that. No, thanks.", es: "¿{price}? No quiero gastar mi dinero en eso. No, gracias.", de: "{price}? Dafür will ich mein Geld nicht verschwenden. Nein, danke." },
  { he: "{price}? זֶה לֹא שָׁוֶה לִי אֲפִילוּ אֶת זֶה. אֲנִי שׁוֹמֵר אֶת הַמַּטְבֵּעַ שֶׁלִּי.", en: "{price}? It's not even worth that to me. I'll keep my coin.", es: "¿{price}? Para mí no vale ni eso. Me guardo mi moneda.", de: "{price}? Das ist es mir nicht mal wert. Ich behalte meine Münze." },
];
function mkNotWorthLine(price) {
  const L = mkPick(MK_NOT_WORTH), gloss = mkGlossLang();
  return mkFill([L[mkLang()] || L.en, gloss ? L[gloss] : L[mkLang()]], { price });
}

// Traders who PROMISE something extra ("…and another piece for free!", "…and a free sample!") now really give it
// (Daniel 2026-12-23: his sister was promised a jar of spice and never got it). When a trader says one of these
// lines (found by a piece of its text), the thing waits in sc.bonus and goes into my bag when I pay.
// give: "same" = one more of what I'm buying · "cheapest" = the cheapest thing they sell · or an item id.
const MK_BONUS_LINES = [
  { has: "קְצָת זַעְתָּר", give: "zaatar" },          // Ezra (spices): "…and I'll add a little za'atar"
  { has: "וְעוֹד חֲתִיכָה בְּמַתָּנָה", give: "same" },  // Shula (sweets): "…and another piece for free!"
  { has: "עִם זַעְתַּר בְּחִנָּם", give: "zaatar" },    // Mahmoud (ka'ak): "…with free za'atar"
  { has: "וְדֻגְמִית בְּמַתָּנָה", give: "cheapest" },   // Sivan (Dead Sea): "…and a free sample!"
  { has: "סְלִיל חוּט בְּמַתָּנָה", give: "thread" },     // Margalit (fabric): "…and a spool of thread as a gift!"
  { has: "חֲבִילַת פִּתּוֹת בְּמַתָּנָה", give: "pita" },  // Sasson (falafel): "…plus a pack of pitas for free"
  { has: "noch ein Apfel dazu", give: "apples" },        // Ayşe (Berlin fruit): "…here, an apple on top"
  { has: "Free tea sample", give: "spice-tea" },        // Priya (Seattle spices): "…free tea sample, too"
];
function mkNoteBonus(line) {
  const sc = mk.scene;
  if (!sc || sc.kind !== "trader" || !line || !line.t) return;
  const rule = MK_BONUS_LINES.find((r) => line.t.includes(r.has));
  if (!rule) return;
  let id = null;
  if (rule.give === "same") id = sc.item && sc.item.id;
  else if (rule.give === "cheapest") {
    const goods = mkTraderGoods().filter((it) => it.price > 0 && !it.made && it.cat !== "ticket" && it.cat !== "fixture" && it.cat !== "home");
    const cheap = goods.sort((a, b) => a.price - b.price)[0];
    id = cheap && cheap.id;
  } else id = mkItem(rule.give) ? rule.give : null;
  if (id) sc.bonus = id;
}
// After paying: the promised extra goes into my bag.
function mkGiveBonus() {
  const sc = mk.scene;
  if (!sc || !sc.bonus) return;
  const it = mkItem(sc.bonus);
  sc.bonus = null;
  if (!it) return;
  if (typeof mkBagRoom === "function" && !mkBagRoom(it.id)) { showToast("🎁 They wanted to add a gift, but your bag is full!", "🎁 רָצוּ לְהוֹסִיף מַתָּנָה, אֲבָל הַתִּיק מָלֵא!"); return; }
  mkAdd(it.id, 1);
  mkStore();
  const who = sc.person && sc.person.name ? sc.person.name : ["", ""];
  showToast(`🎁 ${who[1] || who[0]} added ${mkEnName(it)} for free!`, `🎁 ${who[0]} הוֹסִיף ${it.t} בְּמַתָּנָה!`);
}

function mkSoldToCustomer(price) {
  const sc = mk.scene;
  if (!sc || sc.kind !== "mine") return;
  const item = sc.item;
  mkTakeFromDisplay(item.id);
  mkMoney(price);
  const s = mkSave();
  s.stats.sold = (s.stats.sold || 0) + 1; s.stats.earned = (s.stats.earned || 0) + price;
  mkStore();
  playSound("score");
  mkFloat(`+${mkDigits(price)}`);
  mkSay(mkTheir(sc.customer, "thanks", { item, price }), "laugh");
  if (price >= item.price * 1.3) mkHint("🤑 Great deal!", "🤑 עִסְקָה מְצֻיֶּנֶת!");
  else if (price < item.price * 0.8) mkHint("Sold cheap… it's worth more.", "נִמְכַּר בְּזוֹל… זֶה שָׁוֶה יוֹתֵר.");
  mkShowMyGoods();
  mkCustomerGone();
}

function mkCustomerGone() {
  const sc = mk.scene;
  if (!sc || sc.kind !== "mine") return;
  sc.step = "gone";
  sc.served++;
  mkActions([{ english: "🚪 Close the stall", hebrew: "🚪 סוֹגְרִים אֶת הַדּוּכָן", cls: "mk-quiet", go: () => mkCloseScene(true) }]);
  mkHintIn("Next customer coming…", "הַלָּקוֹחַ הַבָּא בַּדֶּרֶךְ…");
  const wait = (MK.customerWait[0] + Math.random() * (MK.customerWait[1] - MK.customerWait[0])) * mkAppealWait() * (typeof mkFridayWait === "function" ? mkFridayWait() : 1); // (a nicer stall brings customers sooner)
  sc.nextTimer = setTimeout(() => { if (mk.scene === sc) { sc.enterAt = performance.now() + 99999; mkLater(0.1, mkNextCustomer); } }, wait * 1000);
}

// ---------- Touch, keys and buttons ----------

const mkKeys = {};
window.addEventListener("keydown", (event) => { if (mk.on) mkKeys[event.key] = true; if (mk.on && event.key === "Escape") { if (!document.getElementById("mk-panel").hidden) mkClosePanel(); else if (mk.scene) mkCloseScene(); } });
window.addEventListener("keyup", (event) => { mkKeys[event.key] = false; });
// ---------- Looking around: drag the map, pinch (or the mouse wheel) to zoom (Market Traders 4, step 1) ----------
// A finger that lifts without moving much = a tap (walk there); one that moves = drags the map; two fingers = zoom.
// While I walk, the camera floats back to me; 🎯 brings it straight back.

mk.cam.ox = 0; mk.cam.oy = 0;
const mkTouch = { pts: new Map(), drag: false, pinch: 0, zoom0: 1, back: false, at: 0 };

function mkZoom() {
  if (!mk.cam.zoom) { let z = 1; try { z = Number(localStorage.getItem("golan-mk-zoom")) || 1; } catch {} mk.cam.zoom = z; }
  return Math.max(MK.zoomMin, Math.min(MK.zoomMax, mk.cam.zoom));
}
function mkSetZoom(z) {
  mk.cam.zoom = Math.max(MK.zoomMin, Math.min(MK.zoomMax, z));
  try { localStorage.setItem("golan-mk-zoom", String(Math.round(mk.cam.zoom * 100) / 100)); } catch {}
  mkResize();
}
// Look straight at me again (a new place, 🎯).
function mkLookHome(now) { if (now) { mk.cam.ox = 0; mk.cam.oy = 0; mkTouch.back = false; } else mkTouch.back = true; }

// Each frame: while I walk (or after 🎯) the camera floats back to me; never while a finger holds the map.
function mkLookFloat() {
  const now = performance.now(), dt = Math.min(0.1, (now - (mkTouch.at || now)) / 1000);
  mkTouch.at = now;
  if (mkTouch.pts.size) return;
  const walking = (mk.me.path && mk.me.path.length) || mkKeys.ArrowLeft || mkKeys.ArrowRight || mkKeys.ArrowUp || mkKeys.ArrowDown;
  if (!walking && !mkTouch.back) return;
  const k = Math.exp(-(mkTouch.back ? 7 : MK.lookBack) * dt);
  mk.cam.ox *= k; mk.cam.oy *= k;
  if (Math.hypot(mk.cam.ox, mk.cam.oy) < 2) { mk.cam.ox = 0; mk.cam.oy = 0; mkTouch.back = false; }
}

// 🎯 = back to me (shown only while the camera looks somewhere else).
let mkLookBtn = null;
function mkLookButton(show) {
  if (!mkLookBtn) {
    mkLookBtn = document.createElement("button");
    mkLookBtn.type = "button"; mkLookBtn.className = "mk-round mk-look"; mkLookBtn.textContent = "🎯";
    mkLookBtn.setAttribute("aria-label", "Back to me · חֲזָרָה אֵלַי");
    mkLookBtn.addEventListener("click", () => mkLookHome());
    (document.getElementById("mk-tools") || mkEl).prepend(mkLookBtn);
  }
  show = show && !mk.scene && !mk.home;
  if (mkLookBtn.hidden === show) mkLookBtn.hidden = !show;
}

function mkTapAt(event) {
  const rect = mkCanvas.getBoundingClientRect();
  const px = (event.clientX - rect.left) * mk.cam.dpr, py = (event.clientY - rect.top) * mk.cam.dpr;
  if (mk.home) { if (!mk.busy && !mk.scene && typeof mkHomeTap === "function") mkHomeTap(event.clientX - rect.left, event.clientY - rect.top); return; } // inside my house (market-home.js)
  mkTap(mk.cam.x + px / mk.cam.s, mk.cam.y + py / mk.cam.s);
}

mkCanvas.addEventListener("pointerdown", (event) => {
  if (!mk.on) return;
  try { mkCanvas.setPointerCapture(event.pointerId); } catch {}
  mkTouch.pts.set(event.pointerId, { x: event.clientX, y: event.clientY, x0: event.clientX, y0: event.clientY });
  if (mkTouch.pts.size === 1) mkTouch.drag = false;
  if (mkTouch.pts.size === 2) {
    const [a, b] = [...mkTouch.pts.values()];
    mkTouch.pinch = Math.hypot(a.x - b.x, a.y - b.y) || 1; mkTouch.zoom0 = mkZoom(); mkTouch.drag = true; // (two fingers never tap)
  }
});
mkCanvas.addEventListener("pointermove", (event) => {
  const p = mkTouch.pts.get(event.pointerId);
  if (!p || !mk.on) return;
  const dx = event.clientX - p.x, dy = event.clientY - p.y;
  p.x = event.clientX; p.y = event.clientY;
  if (mkTouch.pts.size >= 2) {
    const [a, b] = [...mkTouch.pts.values()];
    const z = mkTouch.zoom0 * (Math.hypot(a.x - b.x, a.y - b.y) || 1) / mkTouch.pinch;
    if (Math.abs(z - mkZoom()) > 0.01) mkSetZoom(z);
    return;
  }
  if (!mkTouch.drag && Math.hypot(event.clientX - p.x0, event.clientY - p.y0) > MK.dragStart) mkTouch.drag = true;
  if (mkTouch.drag && !mk.home && !mk.scene) {
    mkTouch.back = false;
    mk.cam.ox -= dx * mk.cam.dpr / mk.cam.s; mk.cam.oy -= dy * mk.cam.dpr / mk.cam.s;
  }
});
function mkTouchEnd(event) {
  if (!mkTouch.pts.has(event.pointerId)) return;
  mkTouch.pts.delete(event.pointerId);
  if (event.type === "pointerup" && !mkTouch.drag && !mkTouch.pts.size && mk.on) mkTapAt(event);
}
mkCanvas.addEventListener("pointerup", mkTouchEnd);
mkCanvas.addEventListener("pointercancel", mkTouchEnd);
mkCanvas.addEventListener("wheel", (event) => {
  if (!mk.on || mk.scene) return;
  event.preventDefault();
  mkSetZoom(mkZoom() * (event.deltaY < 0 ? 1.12 : 1 / 1.12));
}, { passive: false });
document.getElementById("mk-bubble").addEventListener("click", () => {
  const gloss = document.querySelector("#mk-bubble .mk-n");
  if (gloss) gloss.classList.toggle("show");
  const peek = document.querySelector("#mk-bubble .mk-peek");
  if (peek) peek.remove();
});
document.getElementById("mk-exit").addEventListener("click", () => { if (mk.zone && mk.zone.indoor && !mk.scene && !mk.busy) mkGoOut(); else mkLeave(); }); // (an arrow: later files wrap mkLeave, and a plain name would keep the first one)
document.getElementById("mk-scene-back").addEventListener("click", () => mkCloseScene());
document.getElementById("mk-bag").addEventListener("click", () => mkOpenBag());
document.getElementById("mk-book").addEventListener("click", () => mkOpenBook()); // 📜 my tasks and my people (market-life.js)
document.getElementById("mk-album").addEventListener("click", mkOpenAlbum);
document.getElementById("mk-panel-close").addEventListener("click", () => mkClosePanel()); // (an arrow, same reason)
window.addEventListener("resize", () => { if (mk.on) mkResize(); });

// ▶ on Market Traders' page starts it (game.js asks SOLO_GAMES, site.js).
// (An ARROW, not "start: mkStart": later files (hire, supply, online) wrap mkStart, and a plain name would keep the
// first, unwrapped one. Until 2026-12-24e that is why phones never joined the shared world.)
SOLO_GAMES.market = { start: (...args) => mkStart(...args) };
