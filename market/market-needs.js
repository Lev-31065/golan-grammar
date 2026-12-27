// market-needs.js — MARKET TRADERS 4, step 3: THE NEW START (v 2026-12-23g). Written by Claude.
// Daniel 2026-12-23: "nobody gets a shop or a house when they join, they just supply stuff to other shops until they
// have enough money to buy a shop and then a house/apartment … My clothes should be dirty when I start the game. I
// should need to get a haircut. I can buy better clothes. Also I need to feed myself with food if im hungry, otherwise
// there should be consequences like I can't run my shop for very long. I can get food from fruit trees but it requires
// a little walk. For people already playing they just lose their shop but not their stuff."
//
// • The new start (mkV4, once per country save, from mkStart): no shop and no house (s.own, market-own.js). An old
//   player's stall things (on the tables, in the boxes, the furniture and decorations) and home things go into the
//   bag; nothing is lost. Old players get a "what changed" note once (mkNewStartNews).
// • My body: s.body = { food 0–100, clean 0–100, hair ("messy" or a haircut), hairDay, wear (my clothes) }.
//   Food goes down while playing (MK.hungerMinutes from full to empty; never while away). Hungry (< MK.hungry): I walk
//   slower and my shop closes after 3 customers; very hungry (< MK.starving): slow, and no shop at all. Eat from the
//   bag (the 🍎 chip at the top, or 👤 → Eat). Clothes get dirtier with time and with gathering (mud, chopping);
//   dirty clothes / messy hair: traders ask a bit more (mkLooksPenalty), and nobody sells you a shop or a house
//   (market-own.js). How it shows: mkWearLook (stains, messy tufts: market-draw.js).
// • Fruit trees (MK_FRUIT_RES): pick with one question, 2–3 fruits, grow back in a few minutes. Jerusalem: 3 in the Old
//   City square; other countries: 2 in town (placed by mkPlaceFruit).
// • The barber 💈 and the clothes shop 👕 (Jerusalem: in the Old City's souk; other countries: on a street in town):
//   a haircut (pick a style), a new outfit (top + color, pants / skirt + color), or a wash.
// • The order board 📋 by the bus stop: every shop's favor of the day in one list (MK.requestsNoShop a day while I
//   have no shop): take one, bring the things to that shop, get paid (the favors of market-life.js).
// Hooks for the map (market-game.js): MK_ZONE_EXTRAS (add things to a place when it's built), MK_TAP_EXTRAS,
// MK_SPRITE_EXTRAS (drawn with the people), MK_OVER_EXTRAS (signs on top).

const MK_ZONE_EXTRAS = [], MK_TAP_EXTRAS = [], MK_SPRITE_EXTRAS = [], MK_OVER_EXTRAS = [];

// Prices of the new things, in Israeli shekels: other countries pay the same share of their starting money.
function mkLocal(v) { return Math.max(1, mkNice(v * MK_COUNTRIES[mk.country].money / 150)); }

// ---------- My body ----------

function mkBody() {
  const s = mkSave();
  if (!s.body || typeof s.body !== "object") s.body = {};
  const b = s.body;
  if (typeof b.food !== "number") b.food = 60;
  if (typeof b.clean !== "number") b.clean = 8;
  if (!b.hair) b.hair = "messy";
  if (typeof b.hairDay !== "number") b.hairDay = 0;
  if (!b.wear || typeof b.wear !== "object") b.wear = { top: "tee", shirt: "#8f8a74", pants: "#5d584c", skirt: null, old: true };
  return b;
}
function mkHairGrown() { const b = mkBody(); return b.hair !== "messy" && typeof mkDay === "function" && mkDay() - b.hairDay > MK.hairDays; }
function mkMessy() { return mkBody().hair === "messy" || mkHairGrown(); }
function mkDirt() { const c = mkBody().clean; return c < 30 ? 1 : c < 60 ? 0.45 : 0; }
// How much worse prices are when I look scruffy (0 = I look fine).
function mkLooksPenalty() { if (!mk.country) return 0; const d = mkDirt(); return (d >= 1 ? 0.08 : d > 0 ? 0.04 : 0) + (mkMessy() ? 0.05 : 0); }
function mkPresentable() { return mkDirt() < 1 && !mkMessy(); }

// ---------- What exactly is wrong (24j) ----------
// Daniel: "when it says I need to get a haircut and change your clothes, it should say the specific problem(s) that you
// have. If I just need to clean my clothes, that should be easy." hair = a haircut; dirty = a wash will do (right here,
// mkWashNow); old = the old rags from the start: only new clothes help (the clothes shop).
function mkNeatProblems() {
  const b = mkBody(), old = Boolean(b.wear && b.wear.old), dirtyNow = mkDirt() >= 1;
  return { hair: mkMessy(), dirty: dirtyNow && !old, old: dirtyNow && old };
}
const MK_WASH_PRICE = 10; // (₪, before mkLocal: the same as the clothes shop's wash)
function mkWashNow() {
  const b = mkBody();
  if (!mkPayService(mkLocal(MK_WASH_PRICE), "wash")) return false;
  b.clean = 100; mkStore(); playSound("item");
  if (typeof mkShowMeButton === "function") mkShowMeButton();
  return true;
}
// The words someone says when I'm not neat enough, about MY problems: { t: learned, n: gloss }.
const MK_NEAT_SAY = {
  hair: { he: ["סְלִיחָה, קוֹדֶם תִּסְתַּפֵּר, וְאָז נְדַבֵּר.", "Sorry, get a haircut first, then we'll talk.", "סְלִיחָה, קוֹדֶם תִּסְתַּפְּרִי, וְאָז נְדַבֵּר."], es: ["Perdona, primero córtate el pelo, y luego hablamos.", "Sorry, get a haircut first, then we'll talk."], en: ["Sorry, get a haircut first, then we'll talk.", "סְלִיחָה, קוֹדֶם מִסְתַּפְּרִים, וְאָז נְדַבֵּר."], de: ["Tut mir leid, geh erst zum Friseur, dann reden wir.", "סְלִיחָה, קוֹדֶם מִסְתַּפְּרִים, וְאָז נְדַבֵּר."] },
  dirty: { he: ["סְלִיחָה, הַבְּגָדִים שֶׁלְּךָ מְלוּכְלָכִים. קוֹדֶם תְּכַבֵּס אוֹתָם.", "Sorry, your clothes are dirty. Wash them first.", "סְלִיחָה, הַבְּגָדִים שֶׁלָּךְ מְלוּכְלָכִים. קוֹדֶם תְּכַבְּסִי אוֹתָם."], es: ["Perdona, tu ropa está sucia. Primero lávala.", "Sorry, your clothes are dirty. Wash them first."], en: ["Sorry, your clothes are dirty. Wash them first.", "סְלִיחָה, הַבְּגָדִים מְלוּכְלָכִים. קוֹדֶם מְכַבְּסִים אוֹתָם."], de: ["Tut mir leid, deine Kleidung ist schmutzig. Wasch sie erst.", "סְלִיחָה, הַבְּגָדִים מְלוּכְלָכִים. קוֹדֶם מְכַבְּסִים אוֹתָם."] },
  old: { he: ["סְלִיחָה, הַבְּגָדִים שֶׁלְּךָ יְשָׁנִים וּקְרוּעִים. קוֹדֶם תִּקְנֶה בְּגָדִים חֲדָשִׁים.", "Sorry, your clothes are old and torn. Buy new ones first.", "סְלִיחָה, הַבְּגָדִים שֶׁלָּךְ יְשָׁנִים וּקְרוּעִים. קוֹדֶם תִּקְנִי בְּגָדִים חֲדָשִׁים."], es: ["Perdona, tu ropa está vieja y rota. Primero cómprate ropa nueva.", "Sorry, your clothes are old and torn. Buy new ones first."], en: ["Sorry, your clothes are old and torn. Buy new ones first.", "סְלִיחָה, הַבְּגָדִים יְשָׁנִים וּקְרוּעִים. קוֹדֶם קוֹנִים בְּגָדִים חֲדָשִׁים."], de: ["Tut mir leid, deine Kleidung ist alt und kaputt. Kauf dir erst neue.", "סְלִיחָה, הַבְּגָדִים יְשָׁנִים וּקְרוּעִים. קוֹדֶם קוֹנִים בְּגָדִים חֲדָשִׁים."] },
  hairDirty: { he: ["סְלִיחָה, קוֹדֶם תִּסְתַּפֵּר וּתְכַבֵּס אֶת הַבְּגָדִים, וְאָז נְדַבֵּר.", "Sorry, get a haircut and wash your clothes first, then we'll talk.", "סְלִיחָה, קוֹדֶם תִּסְתַּפְּרִי וּתְכַבְּסִי אֶת הַבְּגָדִים, וְאָז נְדַבֵּר."], es: ["Perdona, primero córtate el pelo y lava tu ropa, y luego hablamos.", "Sorry, get a haircut and wash your clothes first, then we'll talk."], en: ["Sorry, get a haircut and wash your clothes first, then we'll talk.", "סְלִיחָה, קוֹדֶם מִסְתַּפְּרִים וּמְכַבְּסִים אֶת הַבְּגָדִים, וְאָז נְדַבֵּר."], de: ["Tut mir leid, geh erst zum Friseur und wasch deine Kleidung, dann reden wir.", "סְלִיחָה, קוֹדֶם מִסְתַּפְּרִים וּמְכַבְּסִים אֶת הַבְּגָדִים, וְאָז נְדַבֵּר."] },
  hairOld: { he: ["סְלִיחָה, קוֹדֶם תִּסְתַּפֵּר וְתַחְלִיף בְּגָדִים, וְאָז נְדַבֵּר.", "Sorry, first get a haircut and change your clothes, then we'll talk.", "סְלִיחָה, קוֹדֶם תִּסְתַּפְּרִי וְתַחְלִיפִי בְּגָדִים, וְאָז נְדַבֵּר."], es: ["Perdona, primero córtate el pelo y cámbiate de ropa, y luego hablamos.", "Sorry, first get a haircut and change your clothes, then we'll talk."], en: ["Sorry, get a haircut and some new clothes first, then we'll talk.", "סְלִיחָה, קוֹדֶם מִסְתַּפְּרִים וּמַחְלִיפִים בְּגָדִים, וְאָז נְדַבֵּר."], de: ["Tut mir leid, geh erst zum Friseur und zieh dich um, dann reden wir.", "סְלִיחָה, קוֹדֶם מִסְתַּפְּרִים וּמַחְלִיפִים בְּגָדִים, וְאָז נְדַבֵּר."] },
};
function mkNeatSay(p = mkNeatProblems()) {
  const key = p.hair ? (p.old ? "hairOld" : p.dirty ? "hairDirty" : "hair") : p.old ? "old" : "dirty";
  const row = MK_NEAT_SAY[key][mkLang()] || MK_NEAT_SAY[key].en;
  const fem = typeof myGender !== "undefined" && myGender === "f";
  return { t: fem && row[2] ? row[2] : row[0], n: row[1] };
}
// The interface line: what to fix and where ("First: 💈 a haircut and 🧺 a wash.").
function mkNeatWhat(p = mkNeatProblems()) {
  const en = [], he = [];
  if (p.hair) { en.push("💈 a haircut"); he.push("💈 תִּסְפּוֹרֶת"); }
  if (p.dirty) { en.push("🧺 a wash (your clothes are dirty)"); he.push("🧺 כְּבִיסָה (הַבְּגָדִים מְלוּכְלָכִים)"); }
  if (p.old) { en.push("👕 new clothes (yours are old and torn)"); he.push("👕 בְּגָדִים חֲדָשִׁים (הַיְּשָׁנִים קְרוּעִים)"); }
  return { en: `First you need: ${en.join(" and ")}.`, he: `קוֹדֶם צָרִיךְ: ${he.join(" וְגַם ")}.` };
}
// The ways to fix it, as action rows { english, hebrew, go }: wash right here; the 🧭 way to the barber / clothes shop.
// again(): what to do after a wash (open the panel again, try again).
function mkNeatFixes(again) {
  const p = mkNeatProblems(), acts = [];
  if (p.dirty) {
    const wp = mkLocal(MK_WASH_PRICE);
    acts.push({ english: `🧺 Wash my clothes now (${mkDigits(wp)})`, hebrew: `🧺 מְכַבְּסִים אֶת הַבְּגָדִים עַכְשָׁו (${mkDigits(wp)})`, go: () => {
      if (!mkWashNow()) return;
      mkHint("🧺 Clean clothes!", "🧺 בְּגָדִים נְקִיִּים!");
      if (again) again();
    } });
  }
  const guide = (what) => { const zid = typeof mkGuideZoneOf === "function" ? mkGuideZoneOf("svc:" + what) : null; return zid ? () => mkGuideGo(zid, "@svc:" + what) : null; };
  if (p.hair) { const go = guide("barber"); if (go) acts.push({ english: "🧭 Show me the barber", hebrew: "🧭 הַרְאוּ לִי אֶת הַמִּסְפָּרָה", go }); }
  if (p.old) { const go = guide("clothes"); if (go) acts.push({ english: "🧭 Show me the clothes shop", hebrew: "🧭 הַרְאוּ לִי אֶת חֲנוּת הַבְּגָדִים", go }); }
  return acts;
}
// The same, as buttons inside a panel.
function mkNeatButtons(body, again) {
  for (const a of mkNeatFixes(again)) {
    const b = mkNode("button", a.english.startsWith("🧺") ? "mk-btn mk-maker-done" : "mk-btn mk-quiet"); b.type = "button";
    setBilingual(b, a.english, a.hebrew);
    b.addEventListener("click", () => a.go());
    body.append(b);
  }
}

// What I wear and my hair, for mkMyLook (market-me.js).
function mkWearLook(look) {
  if (!mk.country || !MK_COUNTRIES[mk.country] || !progress.mk || !progress.mk.c || !progress.mk.c[mk.country]) return;
  const b = mkBody(), w = b.wear;
  look.top = w.top || "tee"; look.shirt = w.shirt || "#8f8a74"; look.pants = w.pants || "#5d584c"; look.skirt = w.skirt || null;
  if (b.hair === "messy") { look.messy = true; look.hair = look.g === "f" ? "long" : "short"; }
  else { look.hair = b.hair; if (mkHairGrown()) look.messy = true; }
  const d = mkDirt();
  if (d) look.dirty = d;
}

// ---------- The new start (once) ----------

function mkV4(s) {
  if (s.v4) return;
  s.v4 = 1;
  const old = Boolean(s.welcomed);
  let moved = 0;
  const back = (id, n = 1) => { if (id && n > 0) { s.inv[id] = (s.inv[id] || 0) + n; moved += n; } };
  // my stall: what's on the tables, the furniture I bought, the decorations, the boxes
  if (s.stall && Array.isArray(s.stall.layout)) {
    for (const pos of s.stall.layout) { if (!pos) continue; for (const slot of pos.slots || []) if (slot && slot.id) back(slot.id, slot.n || 1); if (pos.fx) back(pos.fx); }
    back(s.stall.hang); back(s.stall.floor);
  }
  for (const [id, n] of Object.entries(s.stock || {})) back(id, n);
  s.stock = {};
  s.stall = mkNewStall();
  // my home's things
  if (s.home && typeof s.home === "object") for (const key of Object.keys(s.home)) if (Array.isArray(s.home[key])) for (const id of s.home[key]) back(id);
  s.home = {};
  s.own = { shop: null, house: null };
  mkBody();
  s.offersDay = -1; // (today's orders again, more of them: no shop yet)
  s.v4news = old ? 0 : 1;
  s.v4moved = moved;
}

// Old players: what changed (once).
function mkNewStartNews() {
  const s = mkSave();
  if (s.v4news) return;
  s.v4news = 1;
  mkStore();
  const il = mk.country === "il";
  const panel = mkPanel("🆕", "Market Traders has changed!", "סוֹחֲרֵי הַשּׁוּק הִשְׁתַּנָּה!");
  const body = panel.querySelector(".mk-panel-body");
  const lines = [
    ["Everyone starts fresh now: your stall and your house are gone.", "כֻּלָּם מַתְחִילִים מֵחָדָשׁ: הַדּוּכָן וְהַבַּיִת שֶׁלָּכֶם נֶעֶלְמוּ."],
    [`But nothing is lost: everything that was in them is in your 🎒 bag${s.v4moved ? ` (${s.v4moved} things)` : ""}, and you keep your money.`, `אֲבָל שׁוּם דָּבָר לֹא אָבַד: כָּל מָה שֶׁהָיָה בָּהֶם נִמְצָא בַּתִּיק 🎒${s.v4moved ? ` (${s.v4moved} דְּבָרִים)` : ""}, וְהַכֶּסֶף נִשְׁאַר.`],
    ["📋 Earn money with orders (the board by the bus stop), then rent a stall or a home (🏷️ For rent).", "📋 מַרְוִיחִים כֶּסֶף מֵהַזְמָנוֹת (הַלּוּחַ לְיַד הַתַּחֲנָה), וְשׂוֹכְרִים דּוּכָן אוֹ בַּיִת (🏷️ לְהַשְׂכָּרָה)."],
    [`💈 Get a haircut and 👕 new clothes ${il ? "in the Old City souk" : "in town"}, and 🍎 eat when you're hungry.`, `💈 מִסְתַּפְּרִים וְקוֹנִים 👕 בְּגָדִים חֲדָשִׁים ${il ? "בַּשּׁוּק שֶׁל הָעִיר הָעַתִּיקָה" : "בָּעִיר"}, וְ-🍎 אוֹכְלִים כְּשֶׁרְעֵבִים.`],
  ];
  for (const [en, he] of lines) { const p = mkNode("p", "mk-welcome-line"); setBilingual(p, en, he); body.append(p); }
}

// ---------- Hunger, every frame ----------

// ---------- 🎒 How heavy is my bag? (2026-12-24e) ----------
// Daniel: "Walking with a lot of stuff should slow me down a lot, and without a lot of stuff should be very fast."
// Each kind of thing weighs something (about kg each); the total sets the speed: an empty bag = MK_LOAD.fast × the
// normal speed, and it goes down to MK_LOAD.slow × with MK_LOAD.heavy kg or more. (Hunger still slows you on top.)
const MK_WEIGHT = { wood: 5, furniture: 4, fixture: 6, mud: 3, salt: 2, home: 2, tool: 1.5, decor: 1.5, stone: 1.2, crystal: 1, fossil: 1,
  drink: 1, petfood: 1, craft: 1, produce: 0.6, food: 0.6, cloth: 0.6, music: 0.6, book: 0.6, beach: 0.5, clothes: 0.5, beauty: 0.5,
  antique: 0.5, clothing: 0.4, sweet: 0.4, flower: 0.4, toy: 0.4, spice: 0.3, souvenir: 0.3, supply: 0.3, shell: 0.2, pettoy: 0.2,
  nature: 0.1, jewelry: 0.1, coin: 0.05, ticket: 0 };
const MK_LOAD = { fast: 1.6, slow: 0.35, light: 4, heavy: 90 }; // (kg: up to light = full speed; heavy = slowest)
function mkLoad() {
  const s = mkSave();
  let kg = 0;
  for (const [id, n] of Object.entries(s.inv || {})) {
    if (!(n > 0)) continue;
    const it = mkItem(id);
    if (!it) continue;
    const w = typeof it.kg === "number" ? it.kg : (MK_WEIGHT[it.cat] ?? 0.5);
    kg += w * n;
  }
  return Math.round(kg * 10) / 10;
}
// 1.6 (empty) … 1 at about 20 kg … 0.35 at 90 kg and more (a gentle curve: the first kilos cost the most)
function mkLoadK(kg = mkLoad()) {
  if (kg <= MK_LOAD.light) return MK_LOAD.fast;
  const t = Math.min(1, (kg - MK_LOAD.light) / (MK_LOAD.heavy - MK_LOAD.light));
  return MK_LOAD.fast - (MK_LOAD.fast - MK_LOAD.slow) * Math.sqrt(t);
}
// (worked out at most twice a second: the bag doesn't change while walking)
function mkLoadNow() {
  const now = performance.now();
  if (!mk.loadAt || now - mk.loadAt > 500) { mk.loadAt = now; mk.loadKg = mkLoad(); mk.loadK = mkLoadK(mk.loadKg); mkShowLoad(); }
  return mk.loadK || 1;
}
function mkLoadIcon(k) { return k >= 1.3 ? "🪶" : k >= 0.95 ? "🚶" : k >= 0.6 ? "🎒" : "🐢"; }
// A little sign on the 🎒 button: 🪶 light and fast … 🐢 heavy and slow.
function mkShowLoad() {
  const b = document.getElementById("mk-bag");
  if (!b) return;
  let tag = b.querySelector(".mk-load-tag");
  if (!tag) { tag = mkNode("i", "mk-load-tag"); b.append(tag); }
  const icon = mkLoadIcon(mk.loadK || 1);
  if (tag.textContent !== icon) tag.textContent = icon;
  b.classList.toggle("mk-heavy", (mk.loadK || 1) < 0.6);
}
function mkLoadLine() {
  const kg = mkLoad(), k = mkLoadK(kg), pct = Math.round(k * 100);
  const word = k >= 1.3 ? ["light: you walk fast!", "קַל: הוֹלְכִים מַהֵר!"] : k >= 0.95 ? ["OK", "בְּסֵדֶר"] : k >= 0.6 ? ["heavy: you walk slower", "כָּבֵד: הוֹלְכִים לְאַט יוֹתֵר"] : ["very heavy: you walk very slowly! Sell or store some", "כָּבֵד מְאוֹד: הוֹלְכִים לְאַט מְאוֹד! מוֹכְרִים אוֹ שׂוֹמְרִים בַּבַּיִת"];
  return [`${mkLoadIcon(k)} Weight: ${kg} kg · ${word[0]} (speed ${pct}%)`, `${mkLoadIcon(k)} מִשְׁקָל: ${kg} ק״ג · ${word[1]} (מְהִירוּת ${pct}%)`];
}

function mkSpeedK() {
  if (!mk.country || !progress.mk || !progress.mk.c || !progress.mk.c[mk.country]) return 1;
  const f = mkBody().food;
  return (f < MK.starving ? 0.6 : f < MK.hungry ? 0.82 : 1) * mkLoadNow();
}

function mkNeedsTick(dt) {
  if (!mk.on || !mk.zone) return;
  const b = mkBody();
  b.food = Math.max(0, b.food - dt * 100 / (MK.hungerMinutes * 60));
  b.clean = Math.max(0, b.clean - dt * MK.dirtyPerMin / 60);
  // gathering (mud, chopping, picking…) gets my clothes dirty
  const g = mkSave().stats.gathered || 0;
  if (typeof b.gath !== "number" || g < b.gath) b.gath = g;
  if (g > b.gath) { b.clean = Math.max(0, b.clean - 5 * (g - b.gath)); b.gath = g; }
  mk.needsT = (mk.needsT || 0) + dt;
  if (mk.needsT > 0.5) {
    mk.needsT = 0;
    mkShowNeeds();
    mkLoadNow(); // (the 🪶/🐢 sign on the bag)
    mkMyLook();
    if (mk.lookKey !== mkMyLookCache.key) { mk.lookKey = mkMyLookCache.key; mkShowMeButton(); }
  }
  // getting hungry: a hint (again every few minutes while it lasts)
  const lvl = b.food < MK.starving ? 2 : b.food < MK.hungry ? 1 : 0;
  if (!lvl) b.warned = 0;
  else if (!mk.busy && !mk.scene && (lvl > (b.warned || 0) || mk.time - (mk.hungerAt ?? -999) > 150)) {
    b.warned = lvl; mk.hungerAt = mk.time;
    if (lvl === 2) mkHint("😵 You're very hungry! You walk slowly and can't run a shop. Eat something (tap 🍎 at the top).", "😵 אַתֶּם מְאוֹד רְעֵבִים! הוֹלְכִים לְאַט וְאִי אֶפְשָׁר לִמְכֹּר בַּחֲנוּת. אוֹכְלִים מַשֶּׁהוּ (🍎 לְמַעְלָה).");
    else mkHint("🍽️ You're getting hungry. Eat something soon (tap 🍎 at the top).", "🍽️ מַתְחִילִים לִהְיוֹת רְעֵבִים. כְּדַאי לֶאֱכֹל מַשֶּׁהוּ (🍎 לְמַעְלָה).");
    try { playSound("tick", 0.5); } catch {}
  }
  mk.needsSave = (mk.needsSave || 0) + dt;
  if (mk.needsSave > 30) { mk.needsSave = 0; mkStore(); }
}
if (typeof mkTick === "function") {
  const mkTickBefore = mkTick;
  mkTick = function (dt) { mkTickBefore(dt); try { mkNeedsTick(dt); } catch (error) { reportProblem(error, "market needs"); } };
}

// The 🍎 chip at the top: how full I am (tap = eat).
function mkShowNeeds() {
  mkShowSceneFood();
  let el = document.getElementById("mk-needs");
  if (!el) {
    const top = document.querySelector(".mk-top");
    if (!top) return;
    el = mkNode("button", "mk-needs"); el.id = "mk-needs"; el.type = "button";
    el.setAttribute("aria-label", "Food · אֹכֶל");
    top.insertBefore(el, top.querySelector(".mk-money"));
    el.addEventListener("click", () => { if (!mk.busy && !mk.scene) mkOpenFood(); });
  }
  const f = Math.round(mkBody().food);
  const state = f < MK.starving ? "starving" : f < MK.hungry ? "hungry" : "ok";
  const key = f + state;
  if (el.dataset.key === key) return;
  el.dataset.key = key;
  el.className = "mk-needs mk-needs-" + state;
  el.replaceChildren(mkNode("span", "mk-needs-icon", "🍎"));
  const bar = mkNode("i", "mk-needs-bar"), fill = mkNode("b");
  fill.style.width = Math.max(3, f) + "%";
  bar.append(fill); el.append(bar);
}

// The same bar inside a restaurant (the talk covers the one on the map): eating and working there change it.
function mkShowSceneFood() {
  let el = document.getElementById("mk-scene-food");
  const on = Boolean(mk.scene && ["food", "work"].includes(mk.scene.kind));
  if (!el) {
    const top = document.querySelector(".mk-scene-top");
    if (!on || !top) return;
    el = mkNode("span", "mk-needs mk-scene-food"); el.id = "mk-scene-food";
    const bar = mkNode("i", "mk-needs-bar"); bar.append(mkNode("b"));
    el.append(mkNode("span", "mk-needs-icon", "🍎"), bar);
    top.insertBefore(el, top.querySelector(".mk-money"));
  }
  el.hidden = !on;
  if (!on) return;
  const f = Math.round(mkBody().food);
  el.className = "mk-needs mk-scene-food mk-needs-" + (f < MK.starving ? "starving" : f < MK.hungry ? "hungry" : "ok");
  el.querySelector("b").style.width = Math.max(3, f) + "%";
}
// Bought something to eat? It goes into the bag: say how to eat it.
function mkEatTip(it) {
  if (!mkFoodFill(it)) return false;
  mkHint("🎒 It's in your bag. To eat it, tap the food bar 🍎 at the top of the map.", "🎒 זֶה בַּתִּיק. כְּדֵי לֶאֱכוֹל, לוֹחֲצִים עַל פַּס הָאוֹכֶל 🍎 לְמַעְלָה בַּמַּפָּה.");
  return true;
}

// ---------- Eating ----------

const MK_NOT_EDIBLE = new Set(["rice", "sugar", "eggs", "farm-eggs", "olive-oil", "tahini", "honey", "carob-honey", "amba", "potatoes", "asparagus",
  "chanterelles", "walla-walla-onions", "tomatillos", "nopales", "maple-syrup", "wildflower-honey", "fireweed-honey", "honeycomb", "cumin", "turmeric", "sumac"]);
const MK_FILL_CAT = { produce: 16, food: 35, sweet: 10, drink: 7 };
const MK_FILL_ID = {
  figs: 20, pomegranate: 22, watermelon: 30, lemon: 3, limes: 3, avocado: 18, dates: 14, falafel: 45, "falafel-half": 30, shawarma: 50, "hummus-plate": 45,
  sabich: 45, pita: 15, bread: 25, "jerusalem-bagel": 25, burekas: 30, oranges: 18, mangos: 20, honeycrisp: 18, apples: 18, "rainier-cherries": 12, cherries: 12,
  peaches: 16, strawberries: 12, tamal: 40, elote: 30, doener: 50, currywurst: 45, "fish-and-chips": 50, "clam-chowder": 45, piroshky: 40,
};
function mkFoodFill(it) {
  if (!it || it.made || MK_NOT_EDIBLE.has(it.id)) return 0;
  return MK_FILL_ID[it.id] ?? MK_FILL_CAT[it.cat] ?? 0;
}
function mkEdibles() {
  const s = mkSave();
  return Object.keys(s.inv).map(mkItem).filter((it) => it && s.inv[it.id] > 0 && mkFoodFill(it) > 0).sort((a, b) => mkFoodFill(b) - mkFoodFill(a));
}
function mkEat(it) {
  const b = mkBody(), fill = mkFoodFill(it);
  if (!fill || mkCount(it.id) < 1) return;
  mkAdd(it.id, -1);
  b.food = Math.min(100, b.food + fill);
  b.warned = 0;
  const s = mkSave(); s.stats.ate = (s.stats.ate || 0) + 1;
  playSound("item");
  if (it.id === "lemon" || it.id === "limes") mkHint("😖 So sour! A lemon isn't much of a meal: sell it to a juice stand instead.", "😖 חָמוּץ! לִימוֹן זֶה לֹא אֲרוּחָה: עָדִיף לִמְכֹּר אוֹתוֹ.");
  else mkHint(`😋 Yum! (+${fill} 🍎)`, `😋 טָעִים! (+${fill} 🍎)`);
  mkStore();
  mkShowNeeds();
}

// 🍎: how hungry I am, and what I can eat from my bag.
function mkOpenFood() {
  const b = mkBody(), f = Math.round(b.food);
  const panel = mkPanel("🍽️", "Food", "אֹכֶל");
  const body = panel.querySelector(".mk-panel-body");
  body.append(mkNeedBar("🍎", "Full", "שְׂבֵעִים", f));
  const tip = mkNode("p", "mk-panel-tip");
  if (f < MK.starving) setBilingual(tip, "Very hungry! You walk slowly and can't run a shop.", "רְעֵבִים מְאוֹד! הוֹלְכִים לְאַט וְאִי אֶפְשָׁר לִמְכֹּר בַּחֲנוּת.");
  else if (f < MK.hungry) setBilingual(tip, "Hungry: you walk slower, and your shop closes after a few customers.", "רְעֵבִים: הוֹלְכִים לְאַט יוֹתֵר, וְהַחֲנוּת נִסְגֶּרֶת אַחֲרֵי כַּמָּה לָקוֹחוֹת.");
  else setBilingual(tip, "You're fine for now. Eat before you get hungry!", "בְּסֵדֶר בֵּינְתַיִם. אוֹכְלִים לִפְנֵי שֶׁרְעֵבִים!");
  body.append(tip);
  const list = mkEdibles();
  if (!list.length) {
    const p = mkNode("p", "mk-panel-sub");
    setBilingual(p, `Nothing to eat in your bag. Pick fruit from a tree 🌳 (${mk.country === "il" ? "in the Old City square" : "in town"}) or buy food at a stall.`, `אֵין מָה לֶאֱכֹל בַּתִּיק. קוֹטְפִים פְּרִי מֵעֵץ 🌳 (${mk.country === "il" ? "בַּכִּכָּר שֶׁל הָעִיר הָעַתִּיקָה" : "בָּעִיר"}) אוֹ קוֹנִים אֹכֶל בְּדוּכָן.`);
    body.append(p);
    if (typeof mkFoodPlaceRow === "function") mkFoodPlaceRow(body); // (the way to a restaurant: market-food.js)
    return;
  }
  const grid = mkNode("div", "mk-grid");
  for (const it of list) {
    const card = mkNode("button", "mk-card"); card.type = "button";
    card.append(mkItemPic(it));
    card.append(mkTwo(mkNode("span", "mk-card-name"), { t: it.t, n: it.n }));
    card.append(mkNode("span", "mk-card-price", `×${mkCount(it.id)} · +${mkFoodFill(it)} 🍎`));
    card.addEventListener("click", () => { mkEat(it); mkOpenFood(); });
    grid.append(card);
  }
  const head = mkNode("p", "mk-panel-sub"); setBilingual(head, "Tap something to eat it:", "לוֹחֲצִים עַל מַשֶּׁהוּ כְּדֵי לֶאֱכֹל:");
  body.append(head, grid);
  if (typeof mkFoodPlaceRow === "function") mkFoodPlaceRow(body);
}
function mkNeedBar(icon, en, he, value) {
  const row = mkNode("div", "mk-need-row");
  const name = mkNode("span", "mk-need-name"); setBilingual(name, `${icon} ${en}`, `${icon} ${he}`);
  const bar = mkNode("i", "mk-need-bar" + (value < 30 ? " low" : value < 60 ? " mid" : "")), fill = mkNode("b");
  fill.style.width = Math.max(3, Math.round(value)) + "%";
  bar.append(fill);
  row.append(name, bar, mkNode("span", "mk-need-num", Math.round(value) + "%"));
  return row;
}

// ---------- Hungry at my shop: it closes ----------

if (typeof mkNextCustomer === "function") {
  const mkNextCustomerBefore = mkNextCustomer;
  mkNextCustomer = function () {
    const sc = mk.scene;
    if (sc && sc.kind === "mine" && mk.on) {
      const f = mkBody().food;
      const limit = f < MK.starving ? 0 : f < MK.hungry ? 3 : Infinity;
      if ((sc.served || 0) >= limit) { mkTooHungryToSell(); return; }
    }
    mkNextCustomerBefore();
  };
}
function mkTooHungryToSell() {
  mkHintIn("😵 You're too hungry to keep selling. Eat something first (🍎)!", "😵 אַתֶּם רְעֵבִים מִדַּי כְּדֵי לְהַמְשִׁיךְ לִמְכֹּר. קֹדֶם אוֹכְלִים (🍎)!");
  mkActions([{ english: "🚪 Close the shop", hebrew: "🚪 סוֹגְרִים אֶת הַחֲנוּת", cls: "mk-quiet", go: () => mkCloseScene(true) }]);
  try { playSound("wrong", 0.5); } catch {}
}

// ---------- Looking scruffy: traders ask a bit more ----------

if (typeof mkStartPrice === "function") {
  const mkStartPriceBefore = mkStartPrice;
  mkStartPrice = function (person, item) {
    const r = mkStartPriceBefore(person, item);
    const p = mkLooksPenalty();
    if (p > 0) { r.ask = Math.max(1, mkNice(r.ask * (1 + p))); r.floor = Math.min(r.ask, Math.max(1, Math.round(r.floor * (1 + p / 2)))); }
    return r;
  };
}

// ---------- More orders while I have no shop ----------

function mkRequestsToday() { const s = mkSave(); return s.own && s.own.shop ? MK.requestsPerDay : MK.requestsNoShop; }

// Orders are how you earn before you have a shop, so every trader can ask for something: one with no wants list asks for
// the kinds of things they sell themselves (a bakery: more food; a clothes shop: clothes), from someone else.
if (typeof mkRequestItem === "function") {
  const mkRequestItemBefore = mkRequestItem;
  mkRequestItem = function (person) {
    if ((person.wants && person.wants.length) || (person.buys && person.buys.length)) return mkRequestItemBefore(person);
    const cats = [...new Set(mkItems().filter((it) => (it.sold || []).includes(person.id)).map((it) => it.cat))].filter((c) => c && c !== "ticket" && c !== "fixture");
    return cats.length ? mkRequestItemBefore({ ...person, wants: cats }) : null;
  };
}

// ---------- Placing things in a place (fruit trees, the barber, the clothes shop, the board) ----------

function mkFree(z, x, y) { return x > 0 && y > 0 && x < z.w - 1 && y < z.h - 1 && !z.solid[y * z.w + x] && !(z.locked && z.locked[y * z.w + x]); }
function mkNearPoint(z, x, y, r) { return z.points.some((p) => Math.abs(p.x - x) <= r && Math.abs(p.y - y) <= r); }
function mkMakeSolid(z, x, y) {
  z.solid[y * z.w + x] = 1;
  z.walkTiles = z.walkTiles.filter(([a, b]) => a !== x || b !== y);
  z.findTiles = z.findTiles.filter(([a, b]) => a !== x || b !== y);
}
function mkNoFindAt(z, x, y) { z.findTiles = z.findTiles.filter(([a, b]) => a !== x || b !== y); }
// Take away what stands on a square (a pot, a bench…), to make room.
function mkClearSquare(z, x, y) {
  z.things = z.things.filter((th) => !(th.kind === "prop" && x >= th.x && x < th.x + th.w && y >= th.y && y < th.y + th.h));
  if (!z.solid[y * z.w + x]) return;
  z.solid[y * z.w + x] = 0;
  if (!z.walkTiles.some(([a, b]) => a === x && b === y)) z.walkTiles.push([x, y]);
}

// Fruit trees: which fruit in which country, and where (Jerusalem by hand; elsewhere found in town).
const MK_FRUIT = {
  il: [["pomegranate", 6, 10], ["fig", 24, 10], ["lemon", 31, 10]],
  mx: [["orange"], ["mango"]],
  us: [["apple"], ["cherry"]],
  de: [["apple"], ["cherry"]],
};
Object.assign(MK_GATHER, {
  fig: { yields: "figs", questions: 1, sound: "item", fruit: true },
  pomegranate: { yields: "pomegranate", questions: 1, sound: "item", fruit: true },
  lemon: { yields: "lemon", questions: 1, sound: "item", fruit: true },
  orange: { yields: "oranges", questions: 1, sound: "item", fruit: true },
  mango: { yields: "mangos", questions: 1, sound: "item", fruit: true },
  apple: { yields: { us: "honeycrisp", de: "apples" }, questions: 1, sound: "item", fruit: true },
  cherry: { yields: { us: "rainier-cherries", de: "cherries" }, questions: 1, sound: "item", fruit: true },
});
Object.assign(MK.regrow, { fig: 4, pomegranate: 5, lemon: 4, orange: 4, mango: 5, apple: 4, cherry: 4 });

// A square in the open where a tree doesn't block the way: all 8 squares round it free, and its foot free.
function mkOpenSquare(z, x, y) {
  for (let dy = -1; dy <= 2; dy++) for (let dx = -1; dx <= 1; dx++) if (!mkFree(z, x + dx, y + dy)) return false;
  return !mkNearPoint(z, x, y, 2);
}
function mkPlaceFruit(z) {
  const list = MK_FRUIT[z.country];
  if (!list) return;
  const il = z.country === "il" && z.id === "market" && z.areas;
  const zoneFor = { il: "market", mx: "town", us: "town", de: "town" }[z.country];
  if (z.id !== zoneFor) return;
  const rand = mkRand("fruit" + z.country + z.id);
  const placed = [];
  list.forEach(([res, x, y], i) => {
    let at = il ? [x, y] : null;
    if (!at) {
      const tiles = z.walkTiles.filter(([a, b]) => mkOpenSquare(z, a, b) && placed.every(([px, py]) => Math.hypot(px - a, py - b) > 7));
      if (!tiles.length) return;
      at = tiles[Math.floor(rand() * tiles.length)];
    }
    if (il) { mkClearSquare(z, at[0], at[1]); mkClearSquare(z, at[0], at[1] + 1); }
    placed.push(at);
    mkMakeSolid(z, at[0], at[1]);
    mkNoFindAt(z, at[0], at[1] + 1);
    z.points.push({ kind: "gather", gid: "fruit" + i, res, x: at[0], y: at[1], stand: [at[0], at[1] + 1] });
  });
}
MK_ZONE_EXTRAS.push(mkPlaceFruit);

// The barber, the clothes shop and the order board.
const MK_SERVICES = {
  barber: { icon: "💈", name: { he: "מִסְפָּרָה", es: "Peluquería", en: "Barber", de: "Friseur" }, gloss: ["Barber", "מִסְפָּרָה"], sign: "#c0392b" },
  clothes: { icon: "👕", name: { he: "בְּגָדִים", es: "Ropa", en: "Clothes", de: "Kleidung" }, gloss: ["Clothes shop", "חֲנוּת בְּגָדִים"], sign: "#2f6f9a" },
  board: { icon: "📋", name: { he: "הַזְמָנוֹת", es: "Pedidos", en: "Orders", de: "Aufträge" }, gloss: ["Order board", "לוּחַ הַזְמָנוֹת"], sign: "#8a5a2a" },
};
function mkPlaceServices(z) {
  const il = z.country === "il" && z.id === "market" && z.areas;
  const add = (svc, door, box) => {
    z.points.push({ kind: "service", svc, x: door[0], y: door[1], box });
    mkNoFindAt(z, door[0], door[1]);
  };
  // the order board: next to the bus stop of the market (where everyone arrives)
  // (2026-12-24f, Daniel: "make the notice board much bigger, next to the bus stop in its own colored zone": a big
  // board (3–4 squares wide) on its own colored square, market-street.js draws both; in Jerusalem the corner right of
  // the bus stop, market-map.js MKM_BOARD)
  if (z.id === "market" && il && typeof MKM_BOARD !== "undefined") {
    const [bx, by, bw, bh] = MKM_BOARD.box;
    for (let x = bx; x < bx + bw; x++) for (let y = by; y < by + bh; y++) mkMakeSolid(z, x, y);
    z.points.push({ kind: "service", svc: "board", x: MKM_BOARD.door[0], y: MKM_BOARD.door[1], box: MKM_BOARD.box, big: true, zone: MKM_BOARD.zone });
    mkNoFindAt(z, MKM_BOARD.door[0], MKM_BOARD.door[1]);
  } else if (z.id === "market") {
    const stop = z.points.find((p) => p.kind === "stop");
    // a big board: 3 free squares in a row near the stop, the row below them free too (to stand at)
    let big = null;
    if (stop) {
      for (let d = 1; d <= 7 && !big; d++) for (let dy = -d; dy <= d && !big; dy++) for (let dx = -d; dx <= d && !big; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== d) continue;
        const x = stop.x + dx, y = stop.y + dy;
        const ok = [0, 1, 2].every((i) => mkFree(z, x + i, y) && mkFree(z, x + i, y + 1) && !(x + i === stop.x && (y === stop.y || y + 1 === stop.y)));
        if (ok) big = [x, y];
      }
    }
    if (big) {
      const [x, y] = big;
      for (let i = 0; i < 3; i++) mkMakeSolid(z, x + i, y);
      z.points.push({ kind: "service", svc: "board", x: x + 1, y: y + 1, box: [x, y, 3, 1], big: true, zone: [x - 1, Math.max(0, y - 1), 5, 3] });
      mkNoFindAt(z, x + 1, y + 1);
    } else if (stop) {
      const tries = il ? [[stop.x + 2, stop.y]] : [[stop.x + 2, stop.y], [stop.x - 2, stop.y], [stop.x + 2, stop.y - 1], [stop.x - 2, stop.y + 1], [stop.x + 1, stop.y - 1]];
      const at = tries.find(([x, y]) => mkFree(z, x, y) && mkFree(z, x, y + 1));
      if (at) { mkMakeSolid(z, at[0], at[1]); add("board", [at[0], at[1] + 1], [at[0], at[1], 1, 1]); }
    }
  }
  if (il) { // (2026-12-24e: real shops in the alleys below the shuk, market-map.js MKM_ALLEYS; drawn by market-salon.js)
    for (const s of (typeof mkmAlleySlots === "function" ? mkmAlleySlots() : []).filter((q) => q.kind === "salon")) {
      z.points.push({ kind: "service", svc: s.svc, x: s.x + 2, y: s.y + 3, box: [s.x, s.y, 5, 3], front: true });
      mkNoFindAt(z, s.x + 2, s.y + 3);
    }
    return;
  }
  if (z.id !== "town") return;
  // other countries: two shop fronts along a house wall in town
  const fronts = [];
  for (const th of z.things) {
    if (th.kind !== "bld" || th.w < 4) continue;
    const y = th.y + th.h;
    for (let x = th.x + 1; x < th.x + th.w - 1; x++) {
      if ([x - 1, x, x + 1].every((a) => mkFree(z, a, y)) && !mkNearPoint(z, x, y, 3)) fronts.push([x, y]);
    }
  }
  const picked = [];
  for (const f of fronts) { if (picked.every((p) => Math.abs(p[0] - f[0]) > 6 || p[1] !== f[1])) picked.push(f); if (picked.length === 2) break; }
  ["barber", "clothes"].forEach((svc, i) => { const f = picked[i]; if (f) add(svc, f, [f[0] - 1, f[1] - 2, 3, 2]); });
}
MK_ZONE_EXTRAS.push(mkPlaceServices);

// Tapping a service.
MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  for (const p of mk.zone.points) {
    if (p.kind !== "service") continue;
    const [bx, by, bw, bh] = p.box;
    const hit = (tx >= bx && tx < bx + bw && ty >= by && ty < by + bh) || (tx === p.x && ty === p.y);
    if (!hit) continue;
    if (p.svc !== "board" && typeof mkIndoorGo === "function") { mkIndoorGo(p, p.svc); return true; } // (2026-12-24k: shops you walk into: market-inside.js)
    mkWalkTo(p.x, p.y, () => { mk.me.dir = "up"; ({ barber: mkOpenBarber, clothes: mkOpenClothes, board: mkOpenBoard })[p.svc](); });
    return true;
  }
  return false;
});

// The board (with the people), the signs and the barber's pole (on top).
MK_SPRITE_EXTRAS.push((sprites, ctx) => {
  const t = MK.tile;
  for (const p of mk.zone.points) {
    if (p.kind !== "service" || p.svc !== "board" || p.big) continue; // (a big board: market-street.js)
    const x = (p.box[0] + 0.5) * t, y = (p.box[1] + 1) * t;
    sprites.push({ y: y - 2, draw: () => mkDrawBoard(ctx, x, y) });
  }
});
MK_OVER_EXTRAS.push((ctx) => {
  const t = MK.tile;
  for (const p of mk.zone.points) {
    if (p.kind !== "service") continue;
    const S = MK_SERVICES[p.svc], name = S.name[mkLang()] || S.name.en;
    if (p.svc === "board") {
      const n = Object.keys(mkSave().offers || {}).length;
      if (n) mkDrawBubbleIcon(ctx, (p.big ? p.box[0] + p.box[2] - 0.1 : p.box[0] + 0.5) * t, (p.big ? p.box[1] + p.box[3] - 1.45 : p.box[1] - 0.7) * t + Math.sin(mk.time * 3) * 3, "📋", n);
      continue;
    }
    if (p.front) continue; // (a real shop front: market-salon.js draws it, sign and all)
    const cx = (p.box[0] + p.box[2] / 2) * t, top = p.box[1] * t + t * 0.15;
    mkDrawShopSign(ctx, cx, top, `${S.icon} ${name}`, S.sign);
    if (p.svc === "barber") mkDrawBarberPole(ctx, (p.box[0] + p.box[2] - 0.2) * t, (p.box[1] + 0.4) * t);
  }
});

function mkDrawShopSign(ctx, cx, top, text, color) {
  const t = MK.tile;
  ctx.save();
  ctx.font = `800 ${Math.round(t * 0.3)}px Rubik, sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = mkRtl() ? "rtl" : "ltr";
  const w = ctx.measureText(text).width + 22, h = t * 0.46;
  ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2;
  ctx.fillStyle = color; mkRoundRect(ctx, cx - w / 2, top, w, h, 8); ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 2; mkRoundRect(ctx, cx - w / 2 + 3, top + 3, w - 6, h - 6, 6); ctx.stroke();
  ctx.fillStyle = "#ffffff"; ctx.fillText(text, cx, top + h / 2 + 1);
  ctx.restore();
}
function mkDrawBarberPole(ctx, x, y) {
  const t = MK.tile, w = t * 0.2, h = t * 0.9;
  ctx.save();
  ctx.fillStyle = "#d9d9d9"; mkRoundRect(ctx, x - w / 2 - 2, y - 4, w + 4, 6, 3); ctx.fill(); mkRoundRect(ctx, x - w / 2 - 2, y + h - 2, w + 4, 6, 3); ctx.fill();
  ctx.beginPath(); ctx.rect(x - w / 2, y, w, h); ctx.clip();
  ctx.fillStyle = "#ffffff"; ctx.fillRect(x - w / 2, y, w, h);
  const off = (mk.time * 14) % 16;
  for (let k = -3; k < 8; k++) {
    ctx.fillStyle = k % 2 ? "#d0342c" : "#2f5fb5";
    ctx.beginPath(); const y0 = y + k * 8 + off;
    ctx.moveTo(x - w / 2, y0); ctx.lineTo(x + w / 2, y0 - 6); ctx.lineTo(x + w / 2, y0 - 2); ctx.lineTo(x - w / 2, y0 + 4); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function mkDrawBoard(ctx, x, y) {
  const t = MK.tile;
  ctx.save();
  ctx.fillStyle = "rgba(30,20,10,0.18)"; mkEllipse(ctx, x, y - 2, t * 0.45, t * 0.1); ctx.fill();
  ctx.fillStyle = "#6a4426"; ctx.fillRect(x - t * 0.36, y - t * 1.1, 4, t * 1.08); ctx.fillRect(x + t * 0.36 - 4, y - t * 1.1, 4, t * 1.08);
  ctx.fillStyle = "#a8743e"; mkRoundRect(ctx, x - t * 0.45, y - t * 1.35, t * 0.9, t * 0.66, 4); ctx.fill();
  ctx.strokeStyle = "#5a3a1e"; ctx.lineWidth = 2; ctx.stroke();
  const papers = [["#fffbe8", -0.3, -1.28, -0.06], ["#e8f6ff", 0.04, -1.3, 0.05], ["#fff0f3", -0.14, -1.05, 0.03], ["#f0ffe8", 0.16, -1.04, -0.08]];
  for (const [c, px, py, r] of papers) {
    ctx.save(); ctx.translate(x + px * t + t * 0.13, y + py * t + t * 0.1); ctx.rotate(r);
    ctx.fillStyle = c; ctx.fillRect(-t * 0.13, -t * 0.1, t * 0.26, t * 0.2);
    ctx.fillStyle = "rgba(60,60,80,0.4)"; for (let k = 0; k < 3; k++) ctx.fillRect(-t * 0.09, -t * 0.05 + k * 4, t * 0.18, 1.2);
    ctx.fillStyle = "#d0342c"; mkEllipse(ctx, 0, -t * 0.08, 2, 2); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
function mkDrawBubbleIcon(ctx, x, y, icon, n) {
  const t = MK.tile;
  ctx.save();
  ctx.fillStyle = "rgba(255,252,240,0.96)"; mkEllipse(ctx, x, y, t * 0.3, t * 0.3); ctx.fill();
  ctx.strokeStyle = "#e0a10e"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.font = `${Math.round(t * 0.32)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(icon, x, y + 1);
  if (n) {
    ctx.fillStyle = "#d0342c"; mkEllipse(ctx, x + t * 0.24, y - t * 0.2, t * 0.14, t * 0.14); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = `800 ${Math.round(t * 0.2)}px Rubik, sans-serif`; ctx.fillText(String(n), x + t * 0.24, y - t * 0.19);
  }
  ctx.restore();
}

// ---------- 📋 The order board ----------

function mkOpenBoard() {
  const s = mkSave();
  if (s.offersDay !== mkDay()) mkNewDay();
  const panel = mkPanel("📋", "Orders: who needs what", "הַזְמָנוֹת: מִי צָרִיךְ מָה");
  panel.classList.add("mk-wide");
  const body = panel.querySelector(".mk-panel-body");
  const sub = mkNode("p", "mk-panel-sub");
  setBilingual(sub, "Shops need these things. Take an order, bring the things to the shop, and get paid!", "חֲנֻיּוֹת צְרִיכוֹת אֶת הַדְּבָרִים הָאֵלֶּה. לוֹקְחִים הַזְמָנָה, מְבִיאִים לַחֲנוּת וּמְקַבְּלִים כֶּסֶף!");
  body.append(sub);
  const offers = Object.entries(s.offers || {}).map(([by, o]) => ({ by, ...o, person: mkPersonById(by), item: mkItem(o.item) })).filter((o) => o.person && o.item);
  const row = (o, mineTask) => {
    const r = mkNode("div", "mk-row");
    const img = mkNode("img", "mk-row-pic"); img.src = mkItemPicture(o.item, 96); r.append(img);
    const mid = mkNode("div", "mk-row-mid");
    mid.append(mkTwo(mkNode("b"), { t: `${o.n > 1 ? o.n + " × " : ""}${o.item.t}`, n: o.item.n }));
    const stall = o.person.stall || o.person.name;
    const z = typeof mkWhereIs === "function" ? mkWhereIs(o.by) : null;
    mid.append(mkTwo(mkNode("span", "mk-row-name"), { t: `${z ? MK_ZONE_ICONS[z] + " " : ""}${stall[0]}`, n: stall[1] || stall[0] }));
    const have = mkCount(o.item.id);
    const line = mkNode("small", "mk-row-sub");
    setBilingual(line, `Pays ${mkDigits(o.reward)} · you have ${have} of ${o.n}`, `מְשַׁלְּמִים ${mkDigits(o.reward)} · יֵשׁ לָכֶם ${have} מִתּוֹךְ ${o.n}`);
    mid.append(line);
    r.append(mid);
    const btns = mkNode("div", "mk-row-btns");
    if (!mineTask) {
      const take = mkNode("button", "mk-chipbtn on"); take.type = "button";
      setBilingual(take, "✅ Take it", "✅ לוֹקְחִים");
      take.addEventListener("click", () => {
        if (s.tasks.length >= 4) { mkHint("You already have 4 orders: bring those first.", "כְּבָר יֵשׁ לָכֶם 4 הַזְמָנוֹת: קֹדֶם מְבִיאִים אוֹתָן."); playSound("wrong", 0.5); return; }
        s.tasks.push({ by: o.by, item: o.item.id, n: o.n, reward: o.reward, day: mkDay(), zone: z || mk.zone.id });
        delete s.offers[o.by];
        mkStore(); playSound("item");
        mkOpenBoard();
      });
      btns.append(take);
    } else r.append(mkNode("span", "mk-row-tag", have >= o.n ? "📦✓" : "…"));
    if (z && typeof mkNavTo === "function") {
      const go = mkNode("button", "mk-shop-nav"); go.type = "button"; go.textContent = "🧭"; go.title = "Show me the way";
      go.addEventListener("click", () => { mkClosePanel(); mkNavTo(z, o.by); });
      btns.append(go);
    }
    r.append(btns);
    body.append(r);
  };
  const head = (en, he) => { const h = mkNode("h3", "mk-album-head"); setBilingual(h, en, he); body.append(h); };
  if (s.tasks.length) {
    head(`📦 My orders (${s.tasks.length} of 4)`, `📦 הַהַזְמָנוֹת שֶׁלִּי (${s.tasks.length} מִתּוֹךְ 4)`);
    for (const task of s.tasks) { const person = mkPersonById(task.by), item = mkItem(task.item); if (person && item) row({ ...task, person, item }, true); }
  }
  head("📋 New orders", "📋 הַזְמָנוֹת חֲדָשׁוֹת");
  if (!offers.length) { const p = mkNode("p", "mk-panel-tip"); setBilingual(p, `No new orders today. New ones come every day (a day = ${MK.dayMinutes} minutes).`, `אֵין הַזְמָנוֹת חֲדָשׁוֹת הַיּוֹם. כָּל יוֹם יֵשׁ חֲדָשׁוֹת (יוֹם = ${MK.dayMinutes} דַּקּוֹת).`); body.append(p); }
  offers.sort((a, b) => (mkCount(b.item.id) >= b.n) - (mkCount(a.item.id) >= a.n)); // (ones I can bring right now first)
  for (const o of offers) row(o, false);
  const tip = mkNode("p", "mk-panel-tip");
  setBilingual(tip, "Where to get things: pick fruit 🌳, find things ✨, or buy them cheap at another stall.", "אֵיפֹה מַשִּׂיגִים: קוֹטְפִים פְּרִי 🌳, מוֹצְאִים ✨, אוֹ קוֹנִים בְּזוֹל בְּדוּכָן אַחֵר.");
  body.append(tip);
}

// ---------- 💈 The barber ----------

const MK_HAIR_STYLES = {
  f: [["ponytail", "Ponytail", "קוּקוּ"], ["long", "Long", "אָרֹךְ"], ["wavy", "Wavy", "גַּלִּי"], ["curly", "Curly", "מְתֻלְתָּל"], ["bun", "Bun", "פְּקַעַת"], ["braids", "Braids", "צַמּוֹת"], ["short", "Short", "קָצָר"]],
  m: [["short", "Short", "קָצָר"], ["buzz", "Buzz cut", "קָצוּץ"], ["curly", "Curly", "מְתֻלְתָּל"], ["long", "Long", "אָרֹךְ"], ["bald", "Bald", "קֵרֵחַ"]],
};
const MK_SHOP_HELLO = {
  // [the learned language, its translation (English for he / es, Hebrew for en / de), the learned language to a girl]
  barber: { he: ["שָׁלוֹם! שֵׁב, מָה עוֹשִׂים הַיּוֹם?", "Hi! Have a seat. What are we doing today?", "שָׁלוֹם! שְׁבִי, מָה עוֹשִׂים הַיּוֹם?"], es: ["¡Hola! Siéntate. ¿Qué hacemos hoy?", "Hi! Have a seat. What are we doing today?"], en: ["Hi! Have a seat. What are we doing today?", "שָׁלוֹם! שְׁבוּ. מָה עוֹשִׂים הַיּוֹם?"], de: ["Hallo! Setz dich. Was machen wir heute?", "שָׁלוֹם! שְׁבוּ. מָה עוֹשִׂים הַיּוֹם?"] },
  clothes: { he: ["שָׁלוֹם! מָה אֶפְשָׁר לְהַרְאוֹת לְךָ?", "Hi! What can I show you?", "שָׁלוֹם! מָה אֶפְשָׁר לְהַרְאוֹת לָךְ?"], es: ["¡Hola! ¿Qué te puedo mostrar?", "Hi! What can I show you?"], en: ["Hi! What can I show you?", "שָׁלוֹם! מָה אֶפְשָׁר לְהַרְאוֹת לָכֶם?"], de: ["Hallo! Was darf ich dir zeigen?", "שָׁלוֹם! מָה אֶפְשָׁר לְהַרְאוֹת לָכֶם?"] },
  thanks: { he: ["תִּתְחַדֵּשׁ! אַתָּה נִרְאֶה מְצֻיָּן!", "Enjoy it! You look great!", "תִּתְחַדְּשִׁי! אַתְּ נִרְאֵית מְצֻיָּן!"], es: ["¡Te ves genial!", "You look great!"], en: ["You look great!", "אַתֶּם נִרְאִים מְצֻיָּן!"], de: ["Du siehst super aus!", "אַתֶּם נִרְאִים מְצֻיָּן!"] },
};
function mkShopLine(key) {
  const L = mkTalkPick("shop", key, MK_SHOP_HELLO[key][mkLang()] || MK_SHOP_HELLO[key].en);
  const fem = typeof myGender !== "undefined" && myGender === "f";
  return { t: fem && L[2] ? L[2] : L[0], n: L[1] };
}
function mkShopTop(body, key, look) {
  const top = mkNode("div", "mk-me-top");
  const pics = mkNode("div", "mk-maker-pics");
  const face = mkNode("canvas", "mk-maker-face"), walker = mkNode("canvas", "mk-maker-walker");
  pics.append(face, walker);
  const say = mkNode("button", "mk-shop-say"); say.type = "button";
  const line = mkShopLine(key);
  mkTwo(say, line);
  say.addEventListener("click", () => mkSpeak(line.t));
  top.append(pics, say);
  body.append(top);
  try { mkSpeak(line.t); } catch {}
  const draw = (l) => mkDrawMePics(face, walker, l, "happy");
  draw(look);
  return draw;
}
function mkPayService(price, what) { // (not mkPay, the counter and coins: a quick payment for a service)
  if (mkSave().money < price) { mkHint(`Not enough money: it costs ${mkDigits(price)}.`, `אֵין מַסְפִּיק כֶּסֶף: זֶה עוֹלֶה ${mkDigits(price)}.`); playSound("wrong"); return false; }
  mkMoney(-price);
  const s = mkSave(); s.stats.spent = (s.stats.spent || 0) + price;
  void what;
  return true;
}

function mkOpenBarber() {
  const b = mkBody(), me = mkMe();
  const price = mkLocal(40);
  const panel = mkPanel("💈", "The barber", "הַמִּסְפָּרָה");
  const body = panel.querySelector(".mk-panel-body");
  let pick = b.hair !== "messy" && !mkHairGrown() ? b.hair : MK_HAIR_STYLES[me.g][0][0];
  const lookWith = (style) => ({ ...mkMyLook(), hair: style, messy: false });
  const draw = mkShopTop(body, "barber", lookWith(pick));
  const row = mkNode("div", "mk-maker-opts");
  for (const [id, en, he] of MK_HAIR_STYLES[me.g]) {
    const c = mkNode("button", "mk-maker-chip" + (id === pick ? " on" : "")); c.type = "button";
    setBilingual(c, en, he);
    c.addEventListener("click", () => { pick = id; for (const o of row.children) o.classList.toggle("on", o === c); draw(lookWith(pick)); playSound("click", 0.4); });
    row.append(c);
  }
  const label = mkNode("span", "mk-maker-label"); setBilingual(label, "Which haircut?", "אֵיזוֹ תִּסְפֹּרֶת?");
  body.append(label, row);
  const cut = mkNode("button", "mk-btn mk-maker-done"); cut.type = "button";
  setBilingual(cut, `✂️ Cut it! (${mkDigits(price)})`, `✂️ מִסְתַּפְּרִים! (${mkDigits(price)})`);
  cut.addEventListener("click", () => {
    if (!mkPayService(price, "haircut")) return;
    b.hair = pick; b.hairDay = mkDay();
    mkStore();
    playSound("win");
    mkClosePanel();
    mkShowMeButton();
    const thanks = mkShopLine("thanks"); mkSpeak(thanks.t);
    mkHint(`✂️ A new haircut! ${thanks.n}`, `✂️ תִּסְפֹּרֶת חֲדָשָׁה! ${thanks.t}`);
  });
  body.append(cut);
  if (b.hair !== "messy" && !mkHairGrown()) { const tip = mkNode("p", "mk-panel-tip"); setBilingual(tip, `Your haircut still looks good (it grows out in ${Math.max(1, MK.hairDays - (mkDay() - b.hairDay))} days).`, `הַתִּסְפֹּרֶת עוֹד נִרְאֵית טוֹב (הִיא תִּצְמַח בְּעוֹד ${Math.max(1, MK.hairDays - (mkDay() - b.hairDay))} יָמִים).`); body.append(tip); }
}

// ---------- 👕 The clothes shop ----------

const MK_TOPS = {
  f: [["tee", "T-shirt", "חֻלְצַת טִי", 30], ["blouse", "Blouse", "חֻלְצָה מְכֻפְתֶּרֶת", 45], ["scoop", "Top", "גּוּפִיָּה", 35], ["hoodie", "Hoodie", "קַפּוּצ׳וֹן", 60], ["cardigan", "Cardigan", "קַרְדִּיגָן", 55]],
  m: [["tee", "T-shirt", "חֻלְצַת טִי", 30], ["collar", "Shirt", "חֻלְצָה מְכֻפְתֶּרֶת", 45], ["vneck", "V-neck", "צַוָּארוֹן וִי", 35], ["hoodie", "Hoodie", "קַפּוּצ׳וֹן", 60], ["cardigan", "Cardigan", "קַרְדִּיגָן", 55]],
};
const MK_CLOTH_COLORS = ["#e63946", "#f4a261", "#f2c94c", "#2a9d8f", "#3a86ff", "#264653", "#8338ec", "#ff70a6", "#ffffff", "#2b2b2b"];
const MK_PANTS_COLORS = ["#2b4a6f", "#3a3f4b", "#6b5a42", "#8a8f99", "#1f1f24", "#b0855a"];
function mkOpenClothes() {
  const b = mkBody(), me = mkMe();
  const panel = mkPanel("👕", "The clothes shop", "חֲנוּת הַבְּגָדִים");
  panel.classList.add("mk-wide");
  const body = panel.querySelector(".mk-panel-body");
  const w = b.wear;
  const tops = MK_TOPS[me.g];
  const pick = { top: tops.some((t) => t[0] === w.top) && !w.old ? w.top : "tee", shirt: w.old ? MK_CLOTH_COLORS[4] : w.shirt, pants: w.old ? MK_PANTS_COLORS[0] : w.pants, skirt: me.g === "f" && w.skirt ? true : false };
  const lookWith = () => ({ ...mkMyLook(), top: pick.top, shirt: pick.shirt, pants: pick.pants, skirt: pick.skirt ? pick.pants : null, dirty: 0 });
  const draw = mkShopTop(body, "clothes", lookWith());
  const price = () => mkLocal((tops.find((t) => t[0] === pick.top) || tops[0])[3] + (pick.skirt ? 45 : 50));
  const buy = mkNode("button", "mk-btn mk-maker-done"); buy.type = "button";
  const update = () => { draw(lookWith()); setBilingual(buy, `🛍️ Buy this outfit (${mkDigits(price())})`, `🛍️ קוֹנִים אֶת הַבְּגָדִים (${mkDigits(price())})`); };
  const group = (en, he, list, on, tap, swatch) => {
    const r = mkNode("div", "mk-maker-row " + (swatch ? "mk-swatches" : ""));
    const l = mkNode("span", "mk-maker-label"); setBilingual(l, en, he); r.append(l);
    const opts = mkNode("div", "mk-maker-opts");
    for (const v of list) {
      const c = mkNode("button", swatch ? "mk-swatch" : "mk-maker-chip"); c.type = "button";
      if (swatch) c.style.background = v; else setBilingual(c, `${v[1]}${v[3] ? " · " + mkDigits(mkLocal(v[3])) : ""}`, v[2]);
      if (on(v)) c.classList.add("on");
      c.addEventListener("click", () => { tap(v); for (const o of opts.children) o.classList.toggle("on", o === c); update(); playSound("click", 0.4); });
      opts.append(c);
    }
    r.append(opts); body.append(r);
  };
  group("Top", "חֻלְצָה", tops, (v) => v[0] === pick.top, (v) => { pick.top = v[0]; });
  group("Its color", "הַצֶּבַע שֶׁלָּהּ", MK_CLOTH_COLORS, (v) => v === pick.shirt, (v) => { pick.shirt = v; }, true);
  if (me.g === "f") group("Pants or a skirt", "מִכְנָסַיִם אוֹ חֲצָאִית", [["pants", "Pants", "מִכְנָסַיִם", 50], ["skirt", "Skirt", "חֲצָאִית", 45]], (v) => (v[0] === "skirt") === pick.skirt, (v) => { pick.skirt = v[0] === "skirt"; });
  group(me.g === "f" ? "Their color" : "Pants", me.g === "f" ? "הַצֶּבַע" : "מִכְנָסַיִם", MK_PANTS_COLORS, (v) => v === pick.pants, (v) => { pick.pants = v; }, true);
  buy.addEventListener("click", () => {
    if (!mkPayService(price(), "clothes")) return;
    b.wear = { top: pick.top, shirt: pick.shirt, pants: pick.pants, skirt: pick.skirt ? pick.pants : null };
    b.clean = 100;
    mkStore(); playSound("win"); mkClosePanel(); mkShowMeButton();
    const thanks = mkShopLine("thanks"); mkSpeak(thanks.t);
    mkHint(`👕 New clothes! ${thanks.n}`, `👕 בְּגָדִים חֲדָשִׁים! ${thanks.t}`);
  });
  body.append(buy);
  update();
  // a wash, for clothes I already like
  if (!w.old && b.clean < 90) {
    const wash = mkNode("button", "mk-btn mk-quiet"); wash.type = "button";
    const wp = mkLocal(10);
    setBilingual(wash, `🧺 Just wash my clothes (${mkDigits(wp)})`, `🧺 רַק לְכַבֵּס אֶת הַבְּגָדִים (${mkDigits(wp)})`);
    wash.addEventListener("click", () => { if (!mkPayService(wp, "wash")) return; b.clean = 100; mkStore(); playSound("item"); mkClosePanel(); mkHint("🧺 Clean clothes!", "🧺 בְּגָדִים נְקִיִּים!"); });
    body.append(wash);
  }
}

// ---------- 👤 Me: how I'm doing ----------

MK_ME_PARTS.push((body) => {
  const b = mkBody();
  const sec = mkNode("div", "mk-me-sec");
  const h = mkNode("h3"); setBilingual(h, "How I'm doing", "מָה שְׁלוֹמִי"); sec.append(h);
  sec.append(mkNeedBar("🍎", "Full", "שְׂבֵעִים", b.food), mkNeedBar("👕", "Clean clothes", "בְּגָדִים נְקִיִּים", b.clean));
  const hair = mkNode("p", "mk-me-line");
  if (mkMessy()) setBilingual(hair, "💇 My hair is a mess: time for a haircut! 💈", "💇 הַשֵּׂעָר פָּרוּעַ: הִגִּיעַ הַזְּמַן לְהִסְתַּפֵּר! 💈");
  else setBilingual(hair, "💇 Nice haircut!", "💇 תִּסְפֹּרֶת יָפָה!");
  sec.append(hair);
  if (!mkPresentable()) { const p = mkNode("p", "mk-panel-tip"); setBilingual(p, "Looking scruffy: traders ask more, and nobody rents you a shop or a home until you look neat.", "נִרְאִים מְרֻשָּׁלִים: הַסּוֹחֲרִים מְבַקְּשִׁים יוֹתֵר, וְאַף אֶחָד לֹא יַשְׂכִּיר לָכֶם חֲנוּת אוֹ בַּיִת עַד שֶׁתִּרְאוּ מְסֻדָּרִים."); sec.append(p); }
  const eat = mkNode("button", "mk-btn"); eat.type = "button"; setBilingual(eat, "🍽️ Eat something", "🍽️ אוֹכְלִים מַשֶּׁהוּ");
  eat.addEventListener("click", mkOpenFood);
  sec.append(eat);
  body.append(sec);
});

// ---------- More fruit trees, far away (2026-12-24) ----------
// Daniel: "Picking fruit from trees should get fruit which can be sold, but there should be more fruit somewhere else
// like if you walk a lot around." Fruit is no longer found on the ground (market-items: no `found` for fruit). Besides
// the trees near the start (MK_FRUIT) and the forest's (market-map.js mkmHills), a few trees stand in open places FAR
// from the bus stop (the farthest third of the squares), at least 10 squares apart, never in a narrow way.
const MK_FRUIT_FAR = { il: { market: ["lemon", "fig", "lemon", "pomegranate"] }, mx: { nature: ["lemon", "mango", "orange"] }, us: { nature: ["apple", "cherry"] }, de: { nature: ["apple", "cherry"] } };
MK_GATHER.lemon.yields = { il: "lemon", mx: "limes" };
MK_ZONE_EXTRAS.push((z) => {
  const list = (MK_FRUIT_FAR[z.country] || {})[z.id];
  if (!list) return;
  const stop = z.points.find((p) => p.kind === "stop") || { x: 0, y: 0 };
  const trees = z.points.filter((p) => p.kind === "gather");
  const tiles = z.walkTiles.filter(([a, b]) => mkOpenSquare(z, a, b) && trees.every((p) => Math.hypot(p.x - a, p.y - b) > 7))
    .sort((p, q) => Math.hypot(q[0] - stop.x, q[1] - stop.y) - Math.hypot(p[0] - stop.x, p[1] - stop.y));
  const far = tiles.slice(0, Math.max(1, Math.ceil(tiles.length / 2)));
  const rand = mkRand("farfruit" + z.country + z.id), placed = [];
  list.forEach((res, i) => {
    const ok = far.filter(([a, b]) => placed.every(([px, py]) => Math.hypot(px - a, py - b) > 9));
    if (!ok.length) return;
    const at = ok[Math.floor(rand() * ok.length)];
    placed.push(at);
    mkMakeSolid(z, at[0], at[1]);
    mkNoFindAt(z, at[0], at[1] + 1);
    z.points.push({ kind: "gather", gid: "far" + i, res, x: at[0], y: at[1], stand: [at[0], at[1] + 1] });
  });
});
