// market-missions.js — MARKET TRADERS: 🎯 MISSIONS (2026-12-30c). Written by Claude.
// A Hebrew teacher's advice: she "didn't know where to go or what to do". Daniel: missions for everyone, can be skipped.
//
// ONE card under the top bar: a picture, one short sentence, how far I am (🍋🍋⬜) and 🧭. One mission at a time.
// • Tap the card = 🧭: the trail, and I walk there (mkGuideGo).
// • ✕ = skip this one, or hide the missions. They come back from the 🧭 Guide.
// • Many missions have two parts ("pick lemons", then "sell them to Uzi"): the card changes by itself.
// • Old players start at the first one they haven't done (old: what their save shows).
// • Nobody can get stuck: the shops of a "bring" mission always have the thing / room for it (mkMisStock).
// Saved in s.mission = { id: the one now, n: how many sold / found, done: { id: 1 done, 2 skipped }, hide }.
// Loaded last. More missions, or another country: add rows to MK_MISSIONS (the ids are saved: never rename one).

const MK_MIS = { every: 0.5, cheer: 2800, bye: 6000 }; // (seconds between looks; how long "Well done!" stays, in milliseconds)

// kind "bring": get n of an item (get = from a tree, buy = from a shop) and sell them to a trader (give).
// The other kinds: find (✨), hair, clothes, job, order, rent, sale. pay = shekels at the end.
const MK_MISSIONS = {
  il: [
    { id: "lemon", kind: "bring", item: "lemon", n: 2, to: "deli", from: "produce", pick: true, pay: 20, old: (s) => (s.stats.gathered || 0) > 0 && mkDealCount("deli") > 0,
      get: ["Pick lemons from the tree.", "קוֹטְפִים לִימוֹנִים מֵהָעֵץ."], buy: ["Buy lemons from Moshiko.", "קוֹנִים לִימוֹנִים מִמּוֹשִׁיקוֹ."],
      give: ["Sell them to Uzi in the shuk.", "מוֹכְרִים אוֹתָם לְעוּזִי בַּשּׁוּק."] },
    { id: "tomato", kind: "bring", item: "tomato", n: 3, to: "falafel", from: "produce", pay: 20, old: () => mkDealCount("falafel") > 0,
      buy: ["Buy tomatoes from Moshiko.", "קוֹנִים עַגְבָנִיּוֹת מִמּוֹשִׁיקוֹ."], give: ["Sell them to Sasson at the falafel stand.", "מוֹכְרִים אוֹתָן לְסַסּוֹן מֵהַפָלָאפֶל."] },
    { id: "find", kind: "find", n: 2, icon: "✨", pay: 20, old: (s) => (s.stats.found || 0) >= 5,
      say: ["Find shiny things ✨ on the ground.", "מְחַפְּשִׂים ✨ עַל הָאֲדָמָה."] },
    { id: "hair", kind: "hair", icon: "💈", pay: 30, cost: () => mkLocal(40), say: ["Get a haircut.", "מִסְתַּפְּרִים בַּמִּסְפָּרָה."] },
    { id: "clothes", kind: "clothes", icon: "👕", pay: 30, cost: () => mkLocal(45), say: ["Buy new clothes.", "קוֹנִים בְּגָדִים חֲדָשִׁים."] },
    { id: "job", kind: "job", icon: "💼", pay: 40, say: ["Work in a restaurant.", "עוֹבְדִים בְּמִסְעָדָה."] },
    { id: "order", kind: "order", icon: "📋", pay: 40, say: ["Take an order from the board.", "לוֹקְחִים הַזְמָנָה מֵהַלּוּחַ."] },
    { id: "silver", kind: "bring", item: "silver-scrap", n: 2, to: "silversmith", from: "secondhand", pay: 50, old: () => mkDealCount("silversmith") > 0,
      buy: ["Buy old silver from Shimi.", "קוֹנִים כֶּסֶף יָשָׁן מִשִּׁימִי."], give: ["Sell it to Saadia the silversmith.", "מוֹכְרִים אוֹתוֹ לִסְעַדְיָה הַצּוֹרֵף."] },
    { id: "linen", kind: "bring", item: "cloth-linen", n: 1, to: "tailor", from: "fabric", pay: 50, old: () => mkDealCount("tailor") > 0,
      buy: ["Buy linen fabric from Margalit.", "קוֹנִים בַּד פִּשְׁתָּן מִמַּרְגָּלִית."], give: ["Sell it to Aviva the tailor.", "מוֹכְרִים אוֹתוֹ לַאֲבִיבָה הַתּוֹפֶרֶת."] },
    { id: "branch", kind: "bring", item: "branch", n: 2, to: "carpenter", from: "lumberjack", pick: true, pay: 50, old: () => mkDealCount("carpenter") > 0,
      get: ["Gather branches in the forest 🚌.", "אוֹסְפִים עֲנָפִים בַּיַּעַר 🚌."], buy: ["Buy branches in the forest 🚌.", "קוֹנִים עֲנָפִים בַּיַּעַר 🚌."],
      give: ["Sell them to Nachum the carpenter.", "מוֹכְרִים אוֹתָם לְנַחוּם הַנַּגָּר."] },
    { id: "stall", kind: "rent", what: "shop", icon: "🏪", pay: 60, save: ["Save money for a stall.", "חוֹסְכִים כֶּסֶף לְדוּכָן."], say: ["Rent your own stall.", "שׂוֹכְרִים דּוּכָן מִשֶּׁלָּכֶם."] },
    { id: "sale", kind: "sale", n: 1, icon: "🏪", pay: 60, old: () => Boolean(mkOwn().shop), say: ["Sell something at your stall.", "מוֹכְרִים מַשֶּׁהוּ בַּדּוּכָן שֶׁלָּכֶם."] },
    { id: "house", kind: "rent", what: "house", icon: "🏠", pay: 100, save: ["Save money for a home.", "חוֹסְכִים כֶּסֶף לְבַיִת."], say: ["Rent a home in Nachlaot.", "שׂוֹכְרִים בַּיִת בְּנַחְלָאוֹת."] },
    { id: "salt", kind: "bring", item: "deadsea-salt", n: 2, to: "deli", pick: true, pay: 120, old: () => false,
      get: ["Gather salt at the Dead Sea 🚌.", "אוֹסְפִים מֶלַח בְּיָם הַמֶּלַח 🚌."], give: ["Sell it to Uzi, for his pickles.", "מוֹכְרִים אוֹתוֹ לְעוּזִי, לַחֲמוּצִים."] },
  ],
};

// ---------- Which mission is it now? ----------

function mkMisList() { return MK_MISSIONS[mk.country] || []; }
// Already so? (a haircut, my first job, my own stall…)
function mkMisIs(m, s = mkSave()) {
  if (m.kind === "hair") return !mkMessy();
  if (m.kind === "clothes") return !(mkBody().wear && mkBody().wear.old);
  if (m.kind === "job") return (s.stats.shifts || 0) > 0;
  if (m.kind === "order") return (s.stats.favors || 0) > 0;
  if (m.kind === "rent") return Boolean(mkOwn()[m.what]);
  return false;
}
// The mission now (or null: all done, or no missions in this country yet).
function mkMission() {
  const list = mkMisList();
  if (!list.length) return null;
  const s = mkSave();
  if (!s.mission || typeof s.mission !== "object") {
    s.mission = { id: null, n: 0, done: {} };
    for (const m of list) if (m.old && m.old(s)) s.mission.done[m.id] = 1; // (what an old player did long ago)
  }
  const S = s.mission;
  if (!S.done || typeof S.done !== "object") S.done = {};
  let m = list.find((x) => x.id === S.id && !S.done[x.id]);
  if (m) return m;
  for (m of list) { // the first one that isn't done
    if (S.done[m.id]) continue;
    if (mkMisIs(m, s)) { S.done[m.id] = 1; continue; } // (done before I got to it: straight to the next one)
    S.id = m.id; S.n = 0;
    if (m.kind === "bring") mkMisStock(m, true);
    mkStore();
    return m;
  }
  S.id = null;
  return null;
}
function mkMisNo() { const S = mkSave().mission, list = mkMisList(); return { no: Math.min(list.length, list.filter((m) => S.done[m.id]).length + 1), of: list.length }; }
// The shop has it, and the buyer has room for it (their stock goes up and down by itself: market-supply.js).
function mkMisStock(m, first) {
  const left = m.n - mkSave().mission.n, buyer = mkStock(m.to, m.item);
  if (first) buyer.v = Math.min(buyer.v, MK_SUP.cap * 0.25); // (they really need it, so they pay well)
  if (MK_SUP.cap - buyer.v < left + 1) buyer.v = MK_SUP.cap - left - 1;
  if (m.from && mkSupplyOf(m.from).some((n) => n.id === m.item)) { const shop = mkStock(m.from, m.item); if (shop.v < left + 1) shop.v = left + 3; }
}

// ---------- What the card says ----------

// { key: changes when the card says something new, say: [en, he], icon or item, dots: { n, have, item } or bar: { have, of }, go }
function mkMisView(m) {
  const s = mkSave(), S = s.mission;
  const to = (what, nav = "@" + what) => () => { const zid = mkGuideZoneOf(what); if (zid) mkGuideGo(zid, nav); };
  const toTrader = (id) => () => mkGuideGo(mkMisZone(id), id);
  // (already inside the barber's / the clothes shop / a restaurant: go to the person who works there)
  const inside = (kind, else_) => () => {
    const I = mkIndoorHere();
    if (!I || I.kind !== kind) { else_(); return; }
    mkWalkTo(I.keeper.stand[0], I.keeper.stand[1], () => { if (kind === "food") mkOpenFoodPlace(I.place, { tab: "work" }); else mkIndoorTalk(); });
  };
  // not enough money for it yet: save up first (💡 = the guide's ideas for earning; already in a restaurant: ask for work)
  const saving = (price, say) => ({ key: "save", say, icon: "💰", bar: { have: s.money, of: price }, go: inside("food", () => mkOpenGuide()) });

  const shopCost = (item) => Math.ceil(item.price * 1.5), shopSave = ["Save money for shopping.", "חוֹסְכִים כֶּסֶף לִקְנִיּוֹת."];
  const poor = (place, item) => Boolean(place && place.kind === "shop" && s.money < shopCost(item));

  if (m.kind === "bring") {
    const item = mkItem(m.item), left = m.n - S.n, have = Math.min(left, mkCount(m.item));
    if (have >= left) return { key: "give", say: m.give, item, dots: { n: m.n, have: S.n, item, sell: true }, go: toTrader(m.to) };
    const places = mkPlacesOf(item, m.to), tree = m.pick && places.find((p) => p.kind === "tree" && (!m.buy || p.d % 1000 < 300)); // (+300 = nothing on it now)
    // (the beach of the Dead Sea is behind a gate: a ticket first)
    if (tree && tree.zone === mk.zone.id && mk.zone.locked && !mk.gateOpen) return { key: "gate", say: ["Buy a ticket to the beach.", "קוֹנִים כַּרְטִיס לַחוֹף."], icon: "🎟️", go: () => mkGuideGo(mk.zone.id, "gate") };
    const place = tree || places.find((p) => p.kind === "shop" && p.id === m.from) || places[0];
    // (no money left to buy even one: earn some first. 2026-12-30e)
    if (poor(place, item)) return have ? { key: "give", say: m.give, item, dots: { n: m.n, have: S.n, item, sell: true }, go: toTrader(m.to) } : saving(shopCost(item), shopSave); // (sell the ones I have: that pays for the next)
    return { key: tree ? "get" : "buy", zone: place && place.zone, say: tree || !m.buy ? m.get : m.buy, item, dots: { n: m.n, have: S.n + have, item }, go: () => { if (place) mkGoToPlace(place); } };
  }
  if (m.kind === "find") return { key: "find", say: m.say, icon: m.icon, dots: { n: m.n, have: S.n, icon: m.icon }, go: mkMisToFind };
  if (m.kind === "hair") return s.money < m.cost() ? saving(m.cost(), ["Save money for a haircut.", "חוֹסְכִים כֶּסֶף לְתִסְפֹּרֶת."]) : { key: "go", say: m.say, icon: m.icon, go: inside("barber", to("svc:barber")) };
  if (m.kind === "clothes") return s.money < m.cost() ? saving(m.cost(), ["Save money for new clothes.", "חוֹסְכִים כֶּסֶף לִבְגָדִים חֲדָשִׁים."]) : { key: "go", say: m.say, icon: m.icon, go: inside("clothes", to("svc:clothes")) };
  if (m.kind === "job") return { key: "go", say: m.say, icon: m.icon, go: inside("food", to("food")) };
  if (m.kind === "sale" && !mkOwn().shop) return mkMisView(mkMisList().find((x) => x.kind === "rent" && x.what === "shop")); // (I gave my stall up: first a new one)
  if (m.kind === "sale" && !mkMisGoods()) return { key: "goods", say: ["First find something to sell ✨.", "קֹדֶם מוֹצְאִים מַשֶּׁהוּ לִמְכֹּר ✨."], icon: "✨", go: mkMisToFind };
  if (m.kind === "sale") return { key: "go", say: m.say, icon: m.icon, go: () => mkGuideGo("market", "mine") };
  if (m.kind === "order") {
    const known = s.tasks.filter((t) => mkPersonById(t.by) && mkItem(t.item)), task = known.find((t) => mkCount(t.item) >= t.n) || known[0];
    if (!task) return { key: "take", say: m.say, icon: m.icon, go: to("svc:board") };
    const person = mkPersonById(task.by), item = mkItem(task.item), have = Math.min(task.n, mkCount(task.item)), who = [person.name[1] || person.name[0], person.name[0]];
    const dots = { n: task.n, have, item };
    if (have >= task.n) return { key: "give", say: [`Bring this to ${who[0]}.`, `מְבִיאִים אֶת זֶה אֶל ${who[1]}.`], item, dots, go: toTrader(task.by) };
    const place = mkPlacesOf(item, task.by)[0];
    if (poor(place, item)) return saving(shopCost(item), shopSave);
    return { key: "get", zone: place && place.zone, say: [`For ${who[0]}: ${mkEnName(item)}.`, `בִּשְׁבִיל ${who[1]}: ${item.t}.`], item, dots, go: () => { if (place) mkGoToPlace(place); else mkOpenGuide(); } };
  }
  if (m.kind === "rent") {
    const free = mkEstates().filter((e) => e.kind === m.what && !e.zone && !mkEstateOwner(e.id)).sort((a, b) => a.rent - b.rent)[0];
    if (!free) return { key: "wait", say: m.save, icon: m.icon, go: () => mkOpenGuide() };
    const price = mkFirstRent(free), p = mkNeatProblems();
    if (s.money < price) return saving(price, m.save);
    // (they only rent to someone who looks neat)
    if (p.hair) return { key: "hair", say: ["First get a haircut.", "קֹדֶם מִסְתַּפְּרִים."], icon: "💈", go: to("svc:barber") };
    if (p.old) return { key: "old", say: ["First buy new clothes.", "קֹדֶם קוֹנִים בְּגָדִים חֲדָשִׁים."], icon: "👕", go: to("svc:clothes") };
    if (p.dirty) return { key: "wash", say: ["First wash your clothes.", "קֹדֶם מְכַבְּסִים אֶת הַבְּגָדִים."], icon: "🧺", go: to("svc:clothes") };
    return { key: "go", say: m.say, icon: m.icon, go: to("est:" + free.id) };
  }
  return null;
}
// The place on the map where a trader stands ("streets", "town"… are areas of the big map).
function mkMisZone(id) { const z = mkWhereIs(id); return mkZoneList().includes(z) ? z : "market"; }
// 🧭 to the nearest ✨.
function mkMisToFind() {
  const t = MK.tile, far = (p) => Math.hypot((p.x + 0.5) * t - mk.me.x, (p.y + 0.5) * t - mk.me.y);
  const spot = [...(mk.spots || [])].sort((a, b) => far(a) - far(b)).find((p) => mkPath(mk.zone, [Math.floor(mk.me.x / t), Math.floor(mk.me.y / t)], [p.x, p.y]));
  if (!spot) { mkHint("✨ Walk around and look for it!", "✨ מְטַיְּלִים וּמְחַפְּשִׂים!"); return; }
  mkGuideGo(mk.zone.id, `@xy:${spot.x},${spot.y}`); // (= a tap on it: the question opens when I get there)
}
{
  const mkGuidePointBeforeMissions = mkGuidePoint;
  mkGuidePoint = function (z, what) {
    if (z && what.startsWith("xy:")) { const [x, y] = what.slice(3).split(",").map(Number); return { x, y, kind: "spot" }; }
    return mkGuidePointBeforeMissions(z, what);
  };
}

// Anything I could sell at my stall? (on its tables, in its boxes or in my bag)
function mkMisGoods() {
  const s = mkSave(), fits = (id) => { const it = mkItem(id); return it && !it.fixture && !it.decor && !["tool", "ticket", "petfood", "pettoy"].includes(it.cat); };
  return mkDisplayItems().length > 0 || Object.keys(s.stock).some((id) => s.stock[id] > 0 && fits(id)) || Object.keys(s.inv).some((id) => s.inv[id] > 0 && !s.lock[id] && fits(id));
}
// Is this the thing my mission brings to this trader? (it comes first on their "Sell" shelf)
function mkMisGives(who, id) {
  const m = mkMission(), S = mkSave().mission;
  return Boolean(m && !S.hide && m.kind === "bring" && m.to === who && m.item === id && S.n < m.n);
}
// How many of a thing I still need, for the mission or for an order (the amount a shop offers first: mkQtyStep).
function mkWantNow(id) {
  const m = mkMission(), S = mkSave().mission, have = mkCount(id), needs = mkSave().tasks.filter((t) => t.item === id).map((t) => t.n - have);
  if (m && !S.hide && m.kind === "bring" && m.item === id) needs.push(m.n - S.n - have);
  return Math.max(0, ...needs);
}

// The thing I need is the FIRST one on a shop's shelf, and it shines (2026-12-30e, Daniel: "make sure the thing you
// need to buy shows up first in the buying shelf").
{
  const mkTraderGoodsBeforeMissions = mkTraderGoods;
  mkTraderGoods = function () {
    const list = mkTraderGoodsBeforeMissions(), need = new Set(list.filter((it) => mkWantNow(it.id) > 0));
    return need.size ? [...need, ...list.filter((it) => !need.has(it))] : list;
  };
  const mkTraderModeBeforeMissions = mkTraderMode;
  mkTraderMode = function (mode) {
    const sc = mk.scene;
    mkTraderModeBeforeMissions(mode);
    if (!sc || mk.scene !== sc || !sc.person || (sc.mode !== "buy" && sc.mode !== "sell")) return;
    const box = document.getElementById("mk-goods");
    for (const card of box.querySelectorAll(".mk-good")) card.classList.toggle("mk-wanted", sc.mode === "buy" ? mkWantNow(card.dataset.id) > 0 : mkMisGives(sc.person.id, card.dataset.id));
    box.scrollLeft = 0; // (the shelf starts at its beginning)
  };
}

// ---------- Counting what I do ----------

function mkMisCount(test, n = 1) {
  const m = mkMission();
  if (!m || !test(m)) return;
  const S = mkSave().mission;
  S.n = Math.min(m.n, S.n + n);
}
{
  const mkAddDealBeforeMissions = mkAddDeal; // (every sale to a trader comes through here)
  mkAddDeal = function (person, units = 1) {
    const sc = mk.scene;
    try {
      const sold = sc && person && (sc.supply ? sc.supply.item : sc.mode === "sell" ? sc.item : null);
      if (sold) mkMisCount((m) => m.kind === "bring" && m.to === person.id && m.item === sold.id, units);
    } catch (error) { reportProblem(error, "market missions"); }
    return mkAddDealBeforeMissions(person, units);
  };
  const mkSoldToCustomerBeforeMissions = mkSoldToCustomer;
  mkSoldToCustomer = function (...args) {
    if (mk.scene && mk.scene.kind === "mine") mkMisCount((m) => m.kind === "sale");
    return mkSoldToCustomerBeforeMissions(...args);
  };
  const mkFoundBeforeMissions = mkFound;
  mkFound = function (item, opts = {}) {
    if (!opts.how || opts.how === "find") mkMisCount((m) => m.kind === "find");
    return mkFoundBeforeMissions(item, opts);
  };
}

// ---------- The card ----------

let mkMisEl = null, mkMisCheer = null, mkMisKey = ""; // (mkMisCheer = { until, say, icon }: "Well done!")
function mkMisBuild() {
  mkMisEl = mkNode("div", "mk-mis");
  mkMisEl.hidden = true;
  const go = mkNode("button", "mk-mis-go"), x = mkNode("button", "mk-mis-x", "✕");
  go.type = x.type = "button";
  x.setAttribute("aria-label", "Skip or hide · מְדַלְּגִים אוֹ מַסְתִּירִים");
  go.addEventListener("click", () => {
    const m = mkMission(), view = m && !mkMisCheer && mkMisView(m);
    if (!view || mk.busy || mk.scene) return;
    playSound("tick", 0.6);
    view.go();
  });
  x.addEventListener("click", () => { if (!mk.busy && !mk.scene) mkMisAsk(); });
  mkMisEl.append(go, x);
  mkEl.insertBefore(mkMisEl, document.getElementById("mk-hint"));
}
// Quiet = on the map, nothing open.
function mkMisQuiet() {
  return mk.on && mk.zone && !mk.scene && !mk.busy && !mk.home && !mk.dshift && !mk.wshift && document.getElementById("mk-panel").hidden;
}
function mkMisDots(d) {
  const row = mkNode("span", "mk-mis-dots");
  for (let i = 0; i < d.n; i++) {
    const one = mkNode("span", "mk-mis-dot" + (i < d.have ? " have" : d.sell ? " ready" : ""));
    one.append(d.item ? mkItemPic(d.item, "mk-mis-dotpic") : d.icon);
    row.append(one);
  }
  return row;
}
function mkMisShow() {
  if (!mkMisEl) mkMisBuild();
  const s = mkSave(), now = performance.now();
  if (mkMisCheer && now > mkMisCheer.until) mkMisCheer = null;
  const m = s.welcomed ? mkMission() : null;
  const shift = Boolean(mk.scene || mk.home || mk.dshift || mk.wshift);
  if (shift || (!mkMisCheer && (!m || s.mission.hide))) { mkMisEl.hidden = true; return; }
  const v = mkMisCheer || mkMisView(m);
  if (!v) { mkMisEl.hidden = true; return; }
  const key = [mk.country, mkMisCheer ? "cheer" : m.id, v.key, v.say[0], v.dots ? v.dots.have + "/" + v.dots.n : "", v.bar ? Math.min(v.bar.have, v.bar.of) + "/" + v.bar.of : ""].join("|");
  if (key !== mkMisKey) {
    const part = key.split("|").slice(0, 3).join("|"), fresh = part !== mkMisKey.split("|").slice(0, 3).join("|");
    mkMisKey = key;
    const go = mkMisEl.querySelector(".mk-mis-go"), text = mkNode("span", "mk-mis-say"), low = mkNode("span", "mk-mis-low");
    go.replaceChildren();
    go.append(v.item ? mkItemPic(v.item, "mk-mis-pic") : mkNode("span", "mk-mis-icon", v.icon));
    setBilingual(text, v.say[0], v.say[1]);
    go.append(text, low);
    if (!mkMisCheer) {
      const { no, of } = mkMisNo();
      low.append(mkNode("small", "mk-mis-no", `🎯 ${no}/${of}`));
      if (v.dots) low.append(mkMisDots(v.dots));
      if (v.bar) {
        const bar = mkNode("span", "mk-mis-bar"), fill = mkNode("i");
        fill.style.width = `${Math.round(100 * Math.min(1, v.bar.have / v.bar.of))}%`;
        bar.append(fill, mkNode("b", null, `${mkDigits(Math.min(v.bar.have, v.bar.of))} / ${mkDigits(v.bar.of)}`));
        low.append(bar);
      }
      low.append(mkNode("span", "mk-mis-nav", v.key === "save" ? "💡" : "🧭"));
    }
    mkMisEl.classList.toggle("done", Boolean(mkMisCheer));
    if (fresh) { mkMisEl.classList.remove("mk-mis-new"); void mkMisEl.offsetWidth; mkMisEl.classList.add("mk-mis-new"); } // (a little jump: it says something new)
  }
  mkMisEl.hidden = false;
}

// Finished: the money, "Well done!", and the next one.
function mkMisCheck() {
  const s = mkSave(), m = s.welcomed ? mkMission() : null;
  if (!m || s.mission.hide || mkMisCheer || !mkMisQuiet()) return;
  if (m.kind === "bring") mkMisStock(m);
  if (!(m.n ? s.mission.n >= m.n : mkMisIs(m, s))) return;
  s.mission.done[m.id] = 1; s.mission.id = null;
  const pay = mkLocal(m.pay), next = mkMission();
  mkMoney(pay);
  s.stats.earned = (s.stats.earned || 0) + pay;
  mkStore();
  playSound("win");
  mkMisCheer = next
    ? { key: m.id, until: performance.now() + MK_MIS.cheer, icon: "🎉", say: [`Well done! 💰 ${mkDigits(pay)}`, `כָּל הַכָּבוֹד! 💰 ${mkDigits(pay)}`] }
    : { key: m.id, until: performance.now() + MK_MIS.bye, icon: "🏆", say: [`All missions done! 💰 ${mkDigits(pay)}`, `סִיַּמְתֶּם אֶת כָּל הַמְּשִׂימוֹת! 💰 ${mkDigits(pay)}`] };
  mkMisShow();
  const coin = mkItems().find((it) => it.cash), purse = mkEl.querySelector(".mk-top .mk-money");
  if (coin) mkFlyTo(coin, mkMiddleOf(mkMisEl.querySelector(".mk-mis-icon")), purse, { size: 60, text: `+${mkDigits(pay)}` });
}

// ✕: skip this one, or hide them all.
function mkMisAsk() {
  const S = mkSave().mission, m = mkMission();
  if (!m) return;
  const body = mkPanel("🎯", "Missions", "מְשִׂימוֹת").querySelector(".mk-panel-body");
  const button = (en, he, go, good) => {
    const b = mkNode("button", "mk-act" + (good ? " mk-good-act" : ""));
    b.type = "button"; setBilingual(b, en, he);
    b.addEventListener("click", () => { mkClosePanel(); if (go) go(); mkStore(); mkMisShow(); });
    body.append(b);
  };
  body.classList.add("mk-mis-ask");
  button("👍 Keep playing", "👍 מַמְשִׁיכִים", null, true);
  button("⏭️ Skip this mission", "⏭️ מְדַלְּגִים עַל הַמְּשִׂימָה", () => {
    S.done[m.id] = 2; S.id = null;
    if (m.kind === "rent" && m.what === "shop") for (const x of mkMisList()) if (x.kind === "sale" && !S.done[x.id]) S.done[x.id] = 2; // (no stall: nothing to sell there)
  });
  button("🙈 Hide the missions", "🙈 מַסְתִּירִים אֶת הַמְּשִׂימוֹת", () => { S.hide = 1; });
  const tip = mkNode("p", "mk-panel-tip");
  setBilingual(tip, "They are always in 🧭 Guide.", "הֵן תָּמִיד אֵצֶל 🧭 הַמַּדְרִיךְ.");
  body.append(tip);
}

// ---------- Always looking (a few times a second) ----------
{
  const mkTickBeforeMissions = mkTick;
  mkTick = function (dt) {
    mkTickBeforeMissions(dt);
    mk.misT = (mk.misT || 0) + dt;
    const soon = mkMisEl && !mkMisEl.hidden && (mk.scene || mk.home); // (gone at once when I start talking to someone)
    if (mk.misT < MK_MIS.every && !soon) return;
    mk.misT = 0;
    try { mkMisCheck(); mkMisShow(); } catch (error) { reportProblem(error, "market missions"); }
  };
}

// ---------- In the 🧭 Guide: the mission first ----------
{
  const mkOpenGuideBeforeMissions = mkOpenGuide;
  mkOpenGuide = function (...args) {
    mkOpenGuideBeforeMissions(...args);
    try {
      const m = mkMission(), body = document.querySelector("#mk-panel .mk-panel-body"), first = body && body.querySelector(".mk-album-head");
      if (!m || !first || document.getElementById("mk-panel").hidden) return;
      const v = mkMisView(m), S = mkSave().mission, { no, of } = mkMisNo();
      const head = mkNode("h3", "mk-album-head"), row = mkNode("div", "mk-row mk-guide-idea"), mid = mkNode("div", "mk-row-mid"), text = mkNode("span", "mk-guide-text"), go = mkNode("button", "mk-chipbtn on");
      setBilingual(head, `🎯 Mission ${no} of ${of}`, `🎯 מְשִׂימָה ${no} מִתּוֹךְ ${of}`);
      setBilingual(text, v.say[0], v.say[1]);
      mid.append(text);
      row.append(v.item ? mkItemPic(v.item, "mk-mis-pic") : mkNode("span", "mk-guide-icon", v.icon), mid);
      go.type = "button";
      const back = () => { delete S.hide; mkStore(); };
      if (S.hide) { setBilingual(go, "🎯 Show missions", "🎯 מַרְאִים מְשִׂימוֹת"); go.addEventListener("click", () => { back(); mkClosePanel(); mkMisShow(); }); row.append(go); }
      else if (v.key !== "save" && v.key !== "wait") { setBilingual(go, "🧭 Show me", "🧭 הַרְאוּ לִי"); go.addEventListener("click", () => { playSound("tick", 0.6); mkClosePanel(); v.go(); }); row.append(go); }
      first.before(head, row);
    } catch (error) { reportProblem(error, "market missions guide"); }
  };
}
