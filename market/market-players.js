// market-players.js — MARKET TRADERS: BUYING FROM OTHER PLAYERS (2026-12-26d). Written by Claude.
// Daniel 2026-12-26: "I can't buy stuff from my sisters shop even though she has someone working there" + yes to
// "let other players visit and eat at your restaurant".
//
// • Before this, a player's stall and restaurant were only in their own save: nobody else could know what is in them.
//   Now each game puts a "shop window" on the server (supabase/shops.sql, Daniel runs it once): what my stall sells while
//   I have a worker, and what my restaurant can cook while a cook AND a waiter work there. It stays when the game is closed.
// • Buying: another player's stall = talk to their worker, one thing at a time, at the worker's price. The server takes it
//   off the shelf (so two people can't buy the last one) and writes down the sale.
// • The owner's game collects the sales (at once when they're playing, else the next time they open it): the thing leaves
//   the stall / the ingredients are used, the money (minus the workers' share) goes into the till.
// • Restaurants: a 🍽️ board between the two places for sale lists every player's restaurant (and open stalls). Inside it
//   is the same room as at its owner's (zone "in-pr-<owner>"), and visitors and the owner see each other there.
// • Without the tables, or offline, everything works as before (mkp.off).

const MKP = { every: 3, poll: 45, hold: 12, goods: 40 }; // seconds; at most this many different things in the window
const mkp = { rows: new Map(), sent: {}, off: false, ready: false, holdUntil: 0, sync: false, ch: null, country: null, t: 0, pollT: 0, told: "" };
const MKP_SAY = {
  hello: { he: ["שָׁלוֹם! זֶה הַדּוּכָן שֶׁל {who}. מָה תִּרְצֶה?", "Hello! This is {who}'s stall. What would you like?", "שָׁלוֹם! זֶה הַדּוּכָן שֶׁל {who}. מָה תִּרְצִי?"], es: ["¡Hola! Este es el puesto de {who}. ¿Qué quieres?", "Hello! This is {who}'s stall. What would you like?"], en: ["Hello! This is {who}'s stall. What would you like?", "שלום! זה הדוכן של {who}. מה תרצה?"], de: ["Hallo! Das ist der Stand von {who}. Was möchtest du?", "שלום! זה הדוכן של {who}. מה תרצה?"] },
  gone: { he: ["סְלִיחָה, זֶה נִגְמַר!", "Sorry, that's sold out!"], es: ["Lo siento, ¡se acabó!", "Sorry, that's sold out!"], en: ["Sorry, that's sold out!", "סליחה, זה נגמר!"], de: ["Tut mir leid, das ist ausverkauft!", "סליחה, זה נגמר!"] },
  price: { he: ["רֶגַע, הַמְּחִיר הִשְׁתַּנָּה.", "Wait, the price has changed."], es: ["Un momento, el precio cambió.", "Wait, the price has changed."], en: ["Wait, the price has changed.", "רגע, המחיר השתנה."], de: ["Moment, der Preis hat sich geändert.", "רגע, המחיר השתנה."] },
};
function mkpLine(key, who = "") {
  const row = MKP_SAY[key][mkLang()] || MKP_SAY[key].en, fem = typeof myGender !== "undefined" && myGender === "f";
  return { t: (fem && row[2] ? row[2] : row[0]).split("{who}").join(who), n: row[1].split("{who}").join(who) };
}

// ---------- The shop windows (from the server; never trusted: another phone wrote them) ----------

const mkpKey = (kind, owner) => `${kind}:${owner}`;
const mkpText = (x, n) => String(x || "").slice(0, n);
function mkpWho(w) { // a worker: { name: [learned, other], look }
  if (!w || typeof w !== "object" || !w.look || typeof w.look !== "object" || !Array.isArray(w.name)) return null;
  const look = {};
  for (const [k, v] of Object.entries(w.look).slice(0, 20)) if (typeof v === "string" ? /^[#\w-]{1,20}$/.test(v) : typeof v === "boolean") look[k] = v;
  let name = [mkpText(w.name[0], 20), mkpText(w.name[1], 20)];
  if (name.some((x) => mkNameProblem(x))) name = ["🙂", "🙂"];
  return { name, look };
}
function mkpClean(r) {
  if (!r || typeof r !== "object" || !["stall", "rest"].includes(r.kind) || typeof r.owner !== "string" || !r.data || typeof r.data !== "object") return null;
  const d = r.data, goods = new Map(), num = (x) => (typeof x === "number" && Number.isFinite(x) ? Math.floor(x) : 0);
  const known = r.kind === "stall" ? (id) => Boolean(mkItem(id)) : (id) => mkRestDishes().has(id);
  for (const [id, v] of Object.entries(d.goods && typeof d.goods === "object" ? d.goods : {}).slice(0, 60)) if (Array.isArray(v) && num(v[0]) > 0 && num(v[1]) > 0 && num(v[1]) <= 1e6 && known(id)) goods.set(id, { n: num(v[0]), price: num(v[1]) });
  let who = mkpText(r.owner_name, 20);
  if (mkNameProblem(who)) who = "🎮";
  if (r.kind === "rest" && !MK_REST.price[r.place]) return null;
  return { owner: r.owner, kind: r.kind, place: mkpText(r.place, 30), who, goods, worker: mkpWho(d.worker), cook: Boolean(d.cook), name: num(d.name), color: num(d.color), stars: Math.max(0, Math.min(5, num(d.stars))) };
}
function mkpPut(raw) {
  const row = mkpClean(raw), key = raw && mkpKey(raw.kind, raw.owner);
  if (!row) { if (key) mkp.rows.delete(key); return; }
  mkp.rows.set(key, row);
}
function mkpMineRow(row) { return row.owner === mkNet.uid; }
function mkpList(kind) { return mkNet.on ? [...mkp.rows.values()].filter((r) => r.kind === kind && !mkpMineRow(r)) : []; }
// The open window of the stall someone rents (est = the stall), or null.
function mkpStall(est) {
  const r = mkNet.on && mkNet.estates && mkNet.estates[est];
  if (!r || !r.owner || !mkEstateOwner(est)) return null;
  const row = mkp.rows.get(mkpKey("stall", r.owner));
  return row && row.place === est && !mkpMineRow(row) ? row : null;
}

async function mkpLoad() {
  const c = mk.country;
  mkp.ready = false; mkp.country = c; mkp.rows.clear(); mkp.sent = {};
  try { if (mkp.ch) supa.removeChannel(mkp.ch); } catch {}
  mkp.ch = null;
  try {
    const { data, error } = await supa.from("mk_shops").select("owner,kind,place,owner_name,data").eq("country", c).limit(500);
    if (mk.country !== c) return;
    if (error) { mkp.off = true; mkpRelease(); return; } // (the tables aren't there yet: as before)
    mkp.off = false;
    for (const r of data || []) mkpPut(r);
    mkp.ch = supa.channel("mk-shops-" + c)
      .on("postgres_changes", { event: "*", schema: "public", table: "mk_shops", filter: `country=eq.${c}` }, (p) => {
        if (mk.country !== c) return;
        if (p.new && p.new.owner) { mkpPut(p.new); if (p.new.owner === mkNet.uid) mkp.pollT = MKP.poll; } // (mine changed: did someone buy?)
        else if (p.old && p.old.owner) mkp.rows.delete(mkpKey(p.old.kind, p.old.owner));
      }).subscribe();
    await mkpCollect();
    if (mk.country === c) mkp.ready = true;
  } catch (error) { reportProblem(error, "market players' shops"); }
  mkpRelease();
}

// ---------- My window ----------

// What I sell now: { place, data }, or null (nothing to show).
function mkpMine(kind) {
  if (kind === "stall") {
    const w = mkWorker(), shop = mkOwn().shop;
    if (!w || !shop) return null;
    const K = MK_HIRE_KINDS[w.kind] || MK_HIRE_KINDS.steady, k = (0.8 + K.skill * 0.35) * mkAppealPay(), goods = {};
    for (const pos of mkLayout()) for (const slot of pos.slots || []) {
      const it = slot && slot.n ? mkItem(slot.id) : null;
      if (!it || (!goods[it.id] && Object.keys(goods).length >= MKP.goods)) continue;
      if (goods[it.id]) goods[it.id][0] += slot.n; else goods[it.id] = [slot.n, Math.max(1, Math.round(it.price * k))];
    }
    return { place: shop, data: { goods, worker: { name: w.name, look: w.look } } };
  }
  const r = mkRest();
  if (!r) return null;
  const goods = {};
  if (mkRestRuns()) for (const id of mkRestReady()) goods[id] = [mkRestLeft(id), mkRestPrice(id)];
  const w = r.staff.wait;
  return { place: r.id, data: { goods, name: r.name || 0, color: r.color || 0, stars: mkRestStars(), cook: Boolean(r.staff.cook), worker: w ? { name: w.name, look: w.look } : null } };
}
async function mkpPublish() {
  if (mkp.off || !mkp.ready || mkp.sync || !mkNet.on || mkNet.country !== mk.country) return;
  mkp.sync = true;
  const c = mk.country, s = mkSave();
  try {
    for (const kind of ["stall", "rest"]) {
      const mine = mkpMine(kind), text = JSON.stringify(mine);
      if (mkp.sent[kind] === text) continue;
      if (!mine) {
        if (mkp.rows.has(mkpKey(kind, mkNet.uid))) { const { error } = await supa.rpc("mk_shop_close", { p_country: c, p_kind: kind }); if (error) continue; mkp.rows.delete(mkpKey(kind, mkNet.uid)); }
      } else {
        const { data, error } = await supa.rpc("mk_shop_open", { p_country: c, p_kind: kind, p_place: mine.place, p_name: mkMe().name || "?", p_data: mine.data });
        if (error) continue;
        if (data === "sales") { mkp.pollT = MKP.poll; continue; } // (someone bought: collect first, then again)
        if (data === "no" && (mkp.no = (mkp.no || 0) + 1) < 20) continue; // (my rent may not be on the server yet: again in a moment)
        if (data === "ok") s.shopOpen = 1;
      }
      if (mk.country === c) mkp.sent[kind] = text;
    }
  } catch (error) { reportProblem(error, "market my shop window"); }
  mkp.sync = false;
}

// ---------- What other players bought from me ----------

function mkpBusy() { return Boolean(mk.scene && (mk.scene.kind === "mine" || mk.scene.mine)); } // (I'm arranging / serving there now)
async function mkpCollect() {
  if (mkp.off || mkp.collecting || !mkNet.on || mkpBusy()) return;
  mkp.collecting = true;
  const c = mk.country;
  try {
    const { data, error } = await supa.from("mk_shop_sales").select("id,kind,item,price,buyer_name").eq("country", c).order("id").limit(400);
    if (!error && data && data.length && mk.country === c && !mkpBusy()) {
      const s = mkSave(), done = new Set(Array.isArray(s.shopGot) ? s.shopGot : []);
      const fresh = data.filter((x) => !done.has(x.id));
      if (fresh.length) mkpSold(fresh);
      s.shopGot = data.map((x) => x.id); // (saved BEFORE the server forgets them: a lost connection never pays twice)
      mkStore();
      const res = await supa.rpc("mk_shop_got", { p_ids: s.shopGot });
      if (!res.error) { s.shopGot = []; mkStore(); }
    }
  } catch (error) { reportProblem(error, "market my sales"); }
  mkp.collecting = false;
}
function mkpSold(list) {
  const s = mkSave(), sum = { stall: 0, rest: 0 }, who = { stall: new Set(), rest: new Set() };
  for (const x of list) {
    const price = Math.max(0, Math.round(Number(x.price) || 0)), w = mkWorker(), r = mkRest();
    let got = price;
    if (x.kind === "stall") {
      if (!mkTakeFromDisplay(x.item)) { if (s.stock[x.item] > 0) { if (!--s.stock[x.item]) delete s.stock[x.item]; } else if (mkCount(x.item) > 0) mkAdd(x.item, -1); }
      if (w) { const share = Math.round(price * w.cut); got -= share; w.till = (w.till || 0) + got; w.earned = (w.earned || 0) + share; w.sold = (w.sold || 0) + 1; w.last = x.item; }
      else mkMoney(got);
      s.stats.sold = (s.stats.sold || 0) + 1;
    } else {
      if (r) { mkRestUse(x.item); got -= Math.round(price * mkRestCuts(r)); r.till += got; r.sold++; r.rep++; r.earned += got; }
      else mkMoney(got);
    }
    s.stats.earned = (s.stats.earned || 0) + got;
    const name = mkpText(x.buyer_name, 20);
    sum[x.kind] += got; who[x.kind].add(mkNameProblem(name) ? "🎮" : name);
  }
  const names = (set) => [...set].slice(0, 3).join(", ") + (set.size > 3 ? "…" : "");
  let wait = 0.5;
  for (const kind of ["stall", "rest"]) {
    if (!who[kind].size) continue;
    const n = names(who[kind]), m = mkDigits(sum[kind]);
    mkLater(wait, () => {
      playSound("score");
      if (kind === "stall") showToast(`🛍️ Players bought things at your stall (${n}): +${m} in the till!`, `🛍️ שַׂחְקָנִים קָנוּ בַּדּוּכָן שֶׁלָּכֶם (${n}): ‎+${m} בַּקֻּפָּה!`);
      else showToast(`🍽️ Players ate at your restaurant (${n}): +${m} in the till!`, `🍽️ שַׂחְקָנִים אָכְלוּ בַּמִּסְעָדָה שֶׁלָּכֶם (${n}): ‎+${m} בַּקֻּפָּה!`);
    });
    wait += 3.5;
  }
}

// Opening the game: my workers' sales wait until I know what real players bought (or a thing would be sold twice).
function mkpHolding() {
  if (!mkp.holdUntil) return false;
  if (Date.now() < mkp.holdUntil && !["nolib", "signin-fail", "lost"].includes(mkNet.status)) return true;
  mkpRelease();
  return Boolean(mkp.holdUntil);
}
function mkpRelease() {
  if (!mkp.holdUntil) return;
  mkp.holdUntil = 0;
  try { mkWorkerWelcomeBack(); mkRestWelcomeBack(); } catch (error) { reportProblem(error, "market shops welcome"); }
}
{
  const mkWorkerCatchUpBefore = mkWorkerCatchUp, mkRestCatchUpBefore = mkRestCatchUp;
  mkWorkerCatchUp = function () { return mkpHolding() ? 0 : mkWorkerCatchUpBefore(); };
  mkRestCatchUp = function () { return mkpHolding() ? 0 : mkRestCatchUpBefore(); };
  const mkOnlineEstatesBefore = mkOnlineEstates;
  mkOnlineEstates = async function () { mkp.ready = false; const r = await mkOnlineEstatesBefore(); await mkpLoad(); return r; };
  const mkStartBefore = mkStart;
  mkStart = function (...args) {
    mkp.holdUntil = 0;
    try { const c = progress.mk && progress.mk.c && progress.mk.c[mkCountryId()]; if (c && c.shopOpen && typeof supa !== "undefined" && supa && !(mkNet.on && mkNet.country === mkCountryId())) { mkNet.status = "signin"; mkp.holdUntil = Date.now() + MKP.hold * 1000; } } catch {}
    return mkStartBefore.apply(this, args);
  };
  const mkTickBefore = mkTick;
  mkTick = function (dt) {
    mkTickBefore(dt);
    if ((mkp.t += dt) < MKP.every) return;
    mkp.pollT += mkp.t; mkp.t = 0;
    if (!mkNet.on || mkp.off) return;
    if (mkp.pollT >= MKP.poll && !mkpBusy()) { mkp.pollT = 0; mkpCollect().then(mkpPublish); } else mkpPublish();
  };
}

// ---------- Buying ----------

// → "ok" / "gone" / "price" / "full" / "no" / "net". One thing at a time.
async function mkpBuy(row, item, price) {
  const key = mkpKey(row.kind, row.owner), before = mkp.rows.get(key);
  try {
    const { data, error } = await supa.rpc("mk_shop_buy", { p_country: mk.country, p_owner: row.owner, p_kind: row.kind, p_item: item, p_price: price, p_name: mkMe().name || "?" });
    if (error) return "net";
    const now = mkp.rows.get(key), g = now && now.goods.get(item);
    if (g && data === "gone") now.goods.delete(item);
    else if (g && data === "ok" && now === before && --g.n < 1) now.goods.delete(item); // (a new window already came from the server: it's counted there)
    if (data === "price") { const res = await supa.from("mk_shops").select("owner,kind,place,owner_name,data").eq("country", mk.country).eq("owner", row.owner).eq("kind", row.kind); if (!res.error && res.data && res.data[0]) mkpPut(res.data[0]); }
    return data || "no";
  } catch { return "net"; }
}
function mkpFail(why, who) {
  if (why === "gone") { mkSay(mkpLine(why), "calm"); mkHintIn("😕 It's sold out, and you didn't pay. Pick something else.", "😕 זֶה נִגְמַר, וְלֹא שִׁלַּמְתֶּם. בּוֹחֲרִים מַשֶּׁהוּ אַחֵר."); }
  else if (why === "price") { mkSay(mkpLine(why), "calm"); mkHintIn("🏷️ The price has just changed, and you didn't pay. Pick again.", "🏷️ הַמְּחִיר הִשְׁתַּנָּה הָרֶגַע, וְלֹא שִׁלַּמְתֶּם. בּוֹחֲרִים שׁוּב."); }
  else if (why === "full") mkHintIn(`${who} has to open the game and empty the till first. Try again later.`, `קוֹדֶם צָרִיךְ לְרוֹקֵן כָּאן אֶת הַקֻּפָּה (${who}). מְנַסִּים שׁוּב אַחַר כָּךְ.`);
  else mkHintIn("The connection didn't work, and you didn't pay. Try again.", "הַחִיבּוּר לֹא הִצְלִיחַ, וְלֹא שִׁלַּמְתֶּם. מְנַסִּים שׁוּב.");
}

// A stall: its worker's face, the things on the counter.
function mkpOpenStall(row) {
  if (mk.busy || mk.scene) return;
  mkClosePanel();
  const w = row.worker || { name: ["🙂", "🙂"], look: MK_REST_SUPPLIER };
  const sc = mk.scene = { kind: "pshop", row, person: { id: "pshop-" + row.owner.slice(0, 8), name: w.name, look: w.look, awning: ["#2a7fb8", "#f3fbff"] }, mood: "happy", enterAt: performance.now(), talkUntil: 0, step: "pick" };
  mkOpenSceneShell(mkOwnerLabel(row.who, "shop"), "");
  mkSay(mkpLine("hello", row.who), "happy");
  mkpGoods(sc);
}
const mkpBye = () => ({ english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) });
function mkpGoods(sc, keep) {
  sc.step = "pick";
  const row = mkp.rows.get(mkpKey("stall", sc.row.owner)), goods = row ? row.goods : new Map();
  mkGoods([...goods.keys()].map(mkItem), (it) => mkpPick(sc, it), { tag: (it) => mkDigits(goods.get(it.id).price) + (goods.get(it.id).n > 1 ? ` ×${goods.get(it.id).n}` : ""), empty: ["Everything is sold out. Come back later!", "הַכֹּל נִמְכַּר. חוֹזְרִים אַחַר כָּךְ!"] });
  if (!keep) mkHintIn(goods.size ? `🛍️ Tap something to buy it. The money goes to ${sc.row.who}.` : "🛍️ Nothing left right now.", goods.size ? `🛍️ לוֹחֲצִים עַל מַשֶּׁהוּ כְּדֵי לִקְנוֹת. הַכֶּסֶף הוֹלֵךְ אֶל ${sc.row.who}.` : "🛍️ לֹא נִשְׁאַר כְּלוּם כָּרֶגַע.");
  mkActions([mkpBye()]);
}
function mkpPick(sc, it) {
  if (mk.scene !== sc || !["pick", "ask"].includes(sc.step)) return;
  sc.step = "ask"; mkMarkCard(it); playSound("click", 0.4);
  const ask = mkPhrase("askPrice");
  mkActions([{ line: ask, cls: "mk-good-act", go: () => {
    mkActions([]); mkISay(ask); sc.step = "talk";
    mkLater(1.1, () => {
      if (mk.scene !== sc) return;
      const row = mkp.rows.get(mkpKey("stall", sc.row.owner)), g = row && row.goods.get(it.id);
      if (!g) { mkpFail("gone"); mkpGoods(sc, true); return; }
      mkSay(mkPhrase("myPrice", { price: g.price }), "happy");
      mkHintIn(`🛍️ ${it.n}: ${mkDigits(g.price)}. You have ${mkDigits(mkSave().money)}.`, `🛍️ ${it.t}: ${mkDigits(g.price)}. יֵשׁ לָכֶם ${mkDigits(mkSave().money)}.`);
      const take = mkPhrase("take"), no = mkPhrase("noThanks");
      mkActions([{ line: take, cls: "mk-good-act", go: () => mkpTake(sc, it, g.price, take) }, { line: no, cls: "mk-quiet", go: () => { mkISay(no); mkpGoods(sc); } }]);
    });
  } }, mkpBye()]);
}
async function mkpTake(sc, it, price, line) {
  if (mk.scene !== sc || sc.step !== "talk") return;
  sc.step = "pay"; mkActions([]); mkISay(line);
  if (mkSave().money < price) { mkLater(1, () => { if (mk.scene !== sc) return; mkSay(mkSalonLine("poor"), "calm"); mkpGoods(sc, true); }); mkHintIn(`Not enough money: it costs ${mkDigits(price)}.`, `אֵין מַסְפִּיק כֶּסֶף: זֶה עוֹלֶה ${mkDigits(price)}.`); return; }
  if (!mkBagRoom(it.id)) { mkBagFullHint(); mkHintIn("🎒 Your bag is full.", "🎒 הַתִּיק מָלֵא."); mkpGoods(sc, true); return; }
  const c = mk.country, why = await mkpBuy(sc.row, it.id, price);
  if (why === "ok" && mk.country === c) { // (paid and in my bag even if I closed the talk while waiting)
    const s = mkSave();
    mkMoney(-price); mkAdd(it.id, 1);
    s.stats.bought = (s.stats.bought || 0) + 1; s.stats.spent = (s.stats.spent || 0) + price;
    mkStore(); playSound("item"); mkFloat(`🎒 +1 · −${mkDigits(price)}`);
  }
  if (mk.scene !== sc) return;
  if (why !== "ok") { mkpFail(why, sc.row.who); mkpGoods(sc, true); return; }
  mkSay(mkPhrase("here"), "laugh");
  mkEatTip(it);
  mkHintIn(`🎒 It's in your bag! ${sc.row.who} gets the money.`, `🎒 זֶה בַּתִּיק! הַכֶּסֶף הוֹלֵךְ אֶל ${sc.row.who}.`);
  mkpGoods(sc, true);
}
// Tapping a stall someone rents: open = their worker; else the panel says why there's nothing to buy.
{
  const mkOpenEstateBefore = mkOpenEstate;
  mkOpenEstate = function (id) {
    const e = mkEstate(id), row = e && e.kind === "shop" ? mkpStall(id) : null;
    if (row && row.goods.size) { mkpOpenStall(row); return; }
    mkOpenEstateBefore(id);
    if (!e || e.kind !== "shop" || !mkEstateOwner(id)) return;
    const tip = document.querySelector("#mk-panel .mk-panel-body .mk-panel-tip"), who = mkEstateOwner(id);
    if (!tip) return;
    if (row) setBilingual(tip, "🛍️ Everything here is sold out. Come back later!", "🛍️ הַכֹּל כָּאן נִמְכַּר. חוֹזְרִים אַחַר כָּךְ!");
    else setBilingual(tip, `🛍️ This stall is closed now. It opens when ${who} hires a worker and puts things on the tables.`, `🛍️ הַדּוּכָן סָגוּר עַכְשָׁיו. הוּא נִפְתָּח כְּשֶׁיֵּשׁ בּוֹ עוֹבֵד וּדְבָרִים עַל הַשּׁוּלְחָנוֹת (${who}).`);
  };
}
// On the map: their worker behind the stall, their things on it.
MK_SPRITE_EXTRAS.push((sprites, ctx) => {
  if (!mk.zone || !mkp.rows.size) return;
  const t = MK.tile;
  for (const p of mk.zone.points) {
    if (p.kind !== "space" || !p.keeper) continue;
    const row = mkpStall(p.est);
    if (!row) continue;
    const k = p.keeper, x = k.x * t, y = k.y * t, clip = typeof k.clip === "number" ? k.clip * t : null, w = row.worker;
    if (w) sprites.push({ x, y: y - t, draw: () => {
      ctx.save();
      if (clip) { ctx.beginPath(); ctx.rect(x - t, y - t * 2, t * 2, clip - (y - t * 2)); ctx.clip(); }
      try { mkDrawWalker(ctx, x, y, t * 0.95, w.look, k.dir || "down", null); } catch {}
      ctx.restore();
    } });
    if (row.goods.size && p.goods) { const [bx, by, bw, bh] = p.goods; sprites.push({ y: (by + bh) * t - 1, draw: () => { try { mkDrawStallGoods(ctx, bx * t, by * t, bw * t, bh * t, [...row.goods.keys()].slice(0, 10).map(mkItem)); } catch (error) { reportProblem(error, "market player's stall"); } } }); }
  }
});

// ---------- Restaurants of other players ----------

const mkpPlaces = new Map();
const mkpRestKey = (row) => "pr-" + row.owner.slice(0, 13);
function mkpRestP(key) {
  const row = mkpList("rest").find((r) => mkpRestKey(r) === key), old = mkpPlaces.get(mk.country + key);
  if (!row) return old || null; // (it closed while I'm inside: the room stays until I leave)
  const P = old || { id: key, icon: "🍽️", tile: "#8a5a32" };
  const names = MK_REST_NAMES[mk.country] || MK_REST_NAMES.us, name = names[row.name] || names[0], [color, awning, w0, w1] = MK_REST_COLORS[row.color] || MK_REST_COLORS[0], all = mkRestDishes();
  Object.assign(P, { player: row, name, sign: name[0], color, awning: [awning, "#ffffff"], wall: [w0, w1], person: row.worker, cook: row.cook, menu: [...row.goods.keys()].map((d) => all.get(d)).filter(Boolean) });
  mkpPlaces.set(mk.country + key, P);
  return P;
}
{
  const mkFoodPlaceBefore = mkFoodPlace;
  mkFoodPlace = function (id) { return typeof id === "string" && id.startsWith("pr-") ? mkpRestP(id) : mkFoodPlaceBefore(id); };
  const mkFoodDishBefore = mkFoodDish;
  mkFoodDish = function (P, d) {
    if (!P.player) return mkFoodDishBefore(P, d);
    const x = mkFoodDishBefore({ id: P.id }, d), g = P.player.goods.get(d.id);
    if (g) x.price = g.price;
    return x;
  };
  // the owner and the visitors are in the same room for everyone (market-online.js)
  const mkNetZoneBefore = mkNetZone;
  mkNetZone = function () { const I = mkIndoorHere(), P = I && I.P; return P && P.player ? `in-${P.player.place}-${P.player.owner}` : mkNetZoneBefore(); };
  const mkIndoorLeaveBefore = mkIndoorLeave;
  mkIndoorLeave = function () {
    const I = mkIndoorHere(), theirs = Boolean(I && I.P && I.P.player), r = mkIndoorLeaveBefore();
    if (theirs) { const p = mk.zone.points.find((q) => q.kind === "eats"), t = MK.tile; if (p) { mk.me.x = (p.x + 0.5) * t; mk.me.y = (p.y + 0.5) * t; if (typeof mkLookHome === "function") mkLookHome(true); } }
    return r;
  };
  const mkIndoorTalkHookBefore = mkIndoorTalkHook;
  mkIndoorTalkHook = function (I) {
    if (!I.P || !I.P.player) return mkIndoorTalkHookBefore(I);
    const P = mkpRestP(I.place);
    if (P.person && P.menu.length) { mkOpenFoodPlace(I.place); return true; }
    mkHint(`😴 The kitchen is closed now. It opens when ${P.player.who} has a cook, a waiter and ingredients.`, `😴 הַמִּטְבָּח סָגוּר עַכְשָׁיו. הוּא נִפְתָּח כְּשֶׁיֵּשׁ בּוֹ טַבָּח, מֶלְצַר וּמִצְרָכִים (${P.player.who}).`);
    return true;
  };
  const mkIndoorPassTapBefore = mkIndoorPassTap;
  mkIndoorPassTap = function (I) { if (I.P && I.P.player) { mkIndoorTalkHook(I); return; } mkIndoorPassTapBefore(I); };
  const mkFoodTabsBefore = mkFoodTabs;
  mkFoodTabs = function (sc) { if (sc.place.player) { document.getElementById("mk-tabs").replaceChildren(); return; } mkFoodTabsBefore(sc); }; // (no jobs there)
  // ordering: the server first (is there any left?), then the meal as in every restaurant
  const mkFoodBuyBefore = mkFoodBuy;
  mkFoodBuy = async function (sc, d, deal) {
    if (!sc.place.player || mkSave().money < d.price) return mkFoodBuyBefore(sc, d, deal);
    if (mk.scene !== sc || sc.step !== "ask") return;
    sc.step = "cooking"; mkActions([]); mkISay(deal);
    const why = await mkpBuy(sc.place.player, d.dish, d.price);
    if (why === "ok") {
      if (mk.scene === sc) { sc.step = "ask"; mkFoodBuyBefore(sc, d, deal); return; }
      mkMoney(-d.price); const b = mkBody(); b.food = Math.min(100, b.food + d.fill); mkStore(); return; // (I left meanwhile: eaten on the way)
    }
    if (mk.scene !== sc) return;
    mkpRestP(sc.place.id); mkFoodMenu(sc); mkpFail(why, sc.place.player.who);
  };
}
function mkpVisit(row) {
  if (mk.scene) return;
  mkClosePanel(); // (an open panel counts as busy)
  const zid = "in-" + mkpRestKey(row);
  if (mk.zone.id === zid) return;
  if (typeof mkShiftOn === "function" && mkShiftOn()) { mkHint("Finish your shift first.", "קוֹדֶם מְסַיְּמִים אֶת הַמִּשְׁמֶרֶת."); return; }
  delete mk.zones[zid]; // (its colors may have changed)
  mk.goal = null;
  if (mkIndoorEnter(zid)) mkHint(`🍽️ Welcome to ${row.who}'s restaurant! Tap the waiter to order.`, `🍽️ בָּרוּךְ הַבָּא לַמִּסְעָדָה שֶׁל ${row.who}! לוֹחֲצִים עַל הַמֶּלְצַר כְּדֵי לְהַזְמִין.`);
}

// ---------- 🎮 The board: every player's restaurant and open stall ----------

MK_ZONE_EXTRAS.push((z) => {
  const row = (MKM_FOOD_ROW[z.country] || []).find((q) => q[0] === "my1");
  if (!row || z.id !== (z.country === "il" ? "market" : "town") || (z.country === "il" && !z.areas)) return;
  const x = row[1] + 5, y = row[2] + 2;
  z.points.push({ kind: "eats", x, y: y + 1, box: [x, y, 1, 1] });
  mkMakeSolid(z, x, y); mkNoFindAt(z, x, y); mkNoFindAt(z, x, y + 1);
});
MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  const p = mk.zone.points.find((q) => q.kind === "eats");
  if (!p || tx !== p.x || ty < p.y - 2 || ty > p.y) return false;
  mkWalkTo(p.x, p.y, () => { mk.me.dir = "up"; mkpBoard(); });
  return true;
});
MK_SPRITE_EXTRAS.push((sprites, ctx) => {
  const p = mk.zone && mk.zone.points.find((q) => q.kind === "eats");
  if (!p) return;
  const t = MK.tile, cx = (p.x + 0.5) * t, y = p.y * t;
  sprites.push({ y: y - 2, draw: () => {
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.2)"; mkEllipse(ctx, cx, y - 2, t * 0.38, t * 0.1); ctx.fill();
    ctx.fillStyle = "#6b4a2e"; ctx.fillRect(cx - t * 0.32, y - t * 1.25, t * 0.09, t * 1.23); ctx.fillRect(cx + t * 0.23, y - t * 1.25, t * 0.09, t * 1.23);
    ctx.fillStyle = "#8a5a32"; mkRoundRect(ctx, cx - t * 0.47, y - t * 1.4, t * 0.94, t * 0.86, 5); ctx.fill();
    ctx.fillStyle = "#e9f7ff"; mkRoundRect(ctx, cx - t * 0.41, y - t * 1.34, t * 0.82, t * 0.74, 4); ctx.fill();
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `${Math.round(t * 0.36)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
    ctx.fillText("🎮", cx, y - t * 1.14); ctx.fillText("🍽️", cx, y - t * 0.79);
    ctx.restore();
  } });
});
function mkpBoard() {
  const panel = mkPanel("🎮", "Players' shops", "חֲנוּיוֹת שֶׁל שַׂחְקָנִים"), body = panel.querySelector(".mk-panel-body");
  panel.classList.add("mk-wide");
  if (!mkNet.on || mkp.off) { mkRestTip(body, "You're not connected to the other players right now.", "אֵין עַכְשָׁיו חִיבּוּר לַשַּׂחְקָנִים הָאֲחֵרִים."); return; }
  const rests = mkpList("rest").sort((a, b) => (b.goods.size > 0) - (a.goods.size > 0) || b.stars - a.stars).slice(0, 40);
  const stalls = mkpList("stall").filter((r) => r.goods.size && mkpStall(r.place) === r).slice(0, 40);
  const line = (pic, t, n, en, he, btn) => {
    const r = mkNode("div", "mk-row mk-rest-row"), mid = mkNode("div", "mk-row-mid");
    r.append(mkNode("span", "mk-guide-icon", pic));
    mid.append(mkTwo(mkNode("b", "mk-row-name"), { t, n }));
    const sub = mkNode("span", "mk-row-sub"); setBilingual(sub, en, he); mid.append(sub);
    const btns = mkNode("div", "mk-row-btns"); mkRestBtn(btns, btn[0], btn[1], btn[2], "mk-chipbtn on");
    r.append(mid, btns); body.append(r);
  };
  mkRestHead(body, "🍽️ Restaurants", "🍽️ מִסְעָדוֹת");
  if (!rests.length) mkRestTip(body, "No player has a restaurant in this country yet.", "עוֹד אֵין לְאַף שַׂחְקָן מִסְעָדָה בַּמְּדִינָה הַזֹּאת.");
  for (const r of rests) {
    const names = MK_REST_NAMES[mk.country], nm = names[r.name] || names[0], star = "⭐".repeat(r.stars), open = r.goods.size && r.worker;
    line("🍽️", nm[0], nm[1], `${r.who} ${star} · ${open ? `open: ${r.goods.size} dishes` : "closed now"}`, `${r.who} ${star} · ${open ? `פָּתוּחַ: ${r.goods.size} מָנוֹת` : "סָגוּר עַכְשָׁיו"}`, ["🚪 Visit", "🚪 לְבַקֵּר", () => mkpVisit(r)]);
  }
  mkRestHead(body, "🏪 Open stalls", "🏪 דּוּכָנִים פְּתוּחִים");
  if (!stalls.length) mkRestTip(body, "No player's stall is open right now.", "אֵין עַכְשָׁיו דּוּכָן פָּתוּחַ שֶׁל שַׂחְקָן.");
  for (const r of stalls) {
    line("🏪", mkOwnerLabel(r.who, "shop"), "", `${r.goods.size} kinds of things`, `${r.goods.size} סוּגִים שֶׁל דְּבָרִים`, ["🧭 Show me", "🧭 הַרְאוּ לִי", () => { const zid = mkGuideZoneOf("est:" + r.place); if (zid) { mkClosePanel(); mkGuideGo(zid, "@est:" + r.place); } }]);
  }
}
// On a player's card: their restaurant, their stall.
{
  const mkOpenPlayerBefore = mkOpenPlayer;
  mkOpenPlayer = function (id) {
    mkOpenPlayerBefore(id);
    const o = mkNet.others.get(id), box = document.querySelector("#mk-panel .mk-guide-where");
    if (!o || !box || o.c !== mk.country) return;
    const mine = (r) => r.owner.slice(0, 8) === String(id).slice(0, 8);
    const rest = mkpList("rest").find(mine), stall = mkpList("stall").find((r) => mine(r) && r.goods.size && mkpStall(r.place) === r);
    if (rest) mkRestBtn(box, "🍽️ Their restaurant", "🍽️ לַמִּסְעָדָה שֶׁל הַשַּׂחְקָן", () => mkpVisit(rest), "mk-chipbtn");
    if (stall) mkRestBtn(box, "🏪 Their stall", "🏪 לַדּוּכָן שֶׁל הַשַּׂחְקָן", () => { const zid = mkGuideZoneOf("est:" + stall.place); if (zid) { mkClosePanel(); mkGuideGo(zid, "@est:" + stall.place); } }, "mk-chipbtn");
  };
}
