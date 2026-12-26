// market-deliver.js — MARKET TRADERS: 🛵 THE DELIVERY JOB (2026-12-26a). Written by Claude.
// Daniel 2026-12-26: "delivery should be one of the first options that you can do". So: first on the jobs board, nothing
// needed before it (no other shifts, no haircut), and it pays well.
//
// A shift (market-work.js: 💼 Work here → 🛵 → ▶️) = 3 orders on one trip:
//   1. Packing (a scene): the owner says "{the food} to house number {N}"; tap the right house number. 3 times.
//   2. On the scooter (the map; faster than walking, outside): a gold line leads to the next house (the nearest first);
//      its door glows. mk.dshift = the shift; the bar at the top says where to (the waiter's bar: .mk-wshift).
//   3. At the door: "Who's there?" → pick "Delivery from …!" of 3 → they say what they ordered → tap it in my bag, give
//      it → a tip (more when the food is still hot: fast enough).
//   4. Back to the owner for my wages (market-waiter.js mkWaiterAtBoss), or 🛑 Stop.
// The houses: Jerusalem = the Jewish Quarter's 21 (z.homes, market-quarter.js); other countries = up to 8 numbered doors
// in town (z.homes too, made here from free house walls: MK_DELIVER.nos).

const MK_DELIVER = { speed: 1.9, hot: 1.7, hotPlus: 14, nos: [3, 7, 12, 15, 18, 21, 9, 14], wall: 2 }; // hot = × the riding time (+ seconds) that still counts as fast
const MK_NO_WORDS = {
  he: ["", "אַחַת", "שְׁתַּיִם", "שָׁלוֹשׁ", "אַרְבַּע", "חָמֵשׁ", "שֵׁשׁ", "שֶׁבַע", "שְׁמוֹנֶה", "תֵּשַׁע", "עֶשֶׂר", "אַחַת עֶשְׂרֵה", "שְׁתֵּים עֶשְׂרֵה", "שְׁלוֹשׁ עֶשְׂרֵה", "אַרְבַּע עֶשְׂרֵה", "חֲמֵשׁ עֶשְׂרֵה", "שֵׁשׁ עֶשְׂרֵה", "שְׁבַע עֶשְׂרֵה", "שְׁמוֹנֶה עֶשְׂרֵה", "תְּשַׁע עֶשְׂרֵה", "עֶשְׂרִים", "עֶשְׂרִים וְאַחַת"],
  es: ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno"],
  en: ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "twenty-one"],
  de: ["", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn", "zwanzig", "einundzwanzig"],
};
Object.assign(MK_WORK_SAY, {
  delPack: { he: ["{items} לְבַיִת מִסְפָּר {no}.", "{items} to house number {no}."], es: ["{items}, a la casa número {no}.", "{items}, to house number {no}."], en: ["{items}, to house number {no}.", "{items} לבית מספר {no}."], de: ["{items}, zu Hausnummer {no}.", "{items} לבית מספר {no}."] },
  delNo: { he: ["לֹא, בַּיִת מִסְפָּר {no}!", "No, house number {no}!"], es: ["¡No, la casa número {no}!", "No, house number {no}!"], en: ["No, house number {no}!", "לא, בית מספר {no}!"], de: ["Nein, Hausnummer {no}!", "לא, בית מספר {no}!"] },
  delGo: { he: ["הַכֹּל אָרוּז. סַע בִּזְהִירוּת!", "Everything's packed. Drive carefully!", "הַכֹּל אָרוּז. סְעִי בִּזְהִירוּת!"], es: ["Todo está empacado. ¡Maneja con cuidado!", "Everything's packed. Drive carefully!"], en: ["Everything's packed. Ride safely!", "הכול ארוז. לנסוע בזהירות!"], de: ["Alles ist eingepackt. Fahr vorsichtig!", "הכול ארוז. לנסוע בזהירות!"] },
  delWho: { he: ["מִי שָׁם?", "Who's there?"], es: ["¿Quién es?", "Who's there?"], en: ["Who's there?", "מי שם?"], de: ["Wer ist da?", "מי שם?"] },
  delMe: { he: ["שָׁלוֹם, מִשְׁלוֹחַ! הֵבֵאתִי אֶת הָאֹכֶל.", "Hello, delivery! I brought the food."], es: ["¡Hola, su pedido! Traigo la comida.", "Hello, your order! I have the food."], en: ["Hello, delivery! I have your food.", "שלום, משלוח! הבאתי את האוכל."], de: ["Hallo, der Lieferdienst! Ich bringe das Essen.", "שלום, משלוח! הבאתי את האוכל."] },
  delWant: { he: ["סוֹף סוֹף! הִזְמַנְתִּי {items}.", "Finally! I ordered {items}."], es: ["¡Por fin! Pedí {items}.", "Finally! I ordered {items}."], en: ["Finally! I ordered {items}.", "סוף סוף! הזמנתי {items}."], de: ["Endlich! Ich habe {items} bestellt.", "סוף סוף! הזמנתי {items}."] },
  delHot: { he: ["וָואוּ, זֶה עוֹד חַם! זֶה בִּשְׁבִילְךָ: {price}.", "Wow, it's still hot! This is for you: {price}.", "וָואוּ, זֶה עוֹד חַם! זֶה בִּשְׁבִילֵךְ: {price}."], es: ["¡Guau, todavía está caliente! Esto es para ti: {price}.", "Wow, it's still hot! This is for you: {price}."], en: ["Wow, it's still hot! This is for you: {price}.", "וואו, זה עוד חם! זה בשבילך: {price}."], de: ["Wow, noch heiß! Das ist für dich: {price}.", "וואו, זה עוד חם! זה בשבילך: {price}."] },
});

// ---------- The houses ----------

// Other countries: numbered doors in the walls of the town's houses, not too near anything else you can tap.
MK_ZONE_EXTRAS.push((z) => {
  if (z.country === "il" || z.id !== "town" || z.homes) return;
  z.homes = [];
  for (const gap of [4, 3, 2]) for (const th of z.things) {
    if (th.kind !== "bld" || th.w < 3) continue;
    const y = th.y + th.h;
    for (let x = th.x + 1; x < th.x + th.w - 1; x++) {
      if (z.homes.length >= MK_DELIVER.nos.length || mkSolid(z, x, y) || mkNearPoint(z, x, y, gap - 1)) continue;
      if (z.homes.some((h) => Math.abs(h.x - x) + Math.abs(h.y - y) < gap + 2)) continue;
      const no = MK_DELIVER.nos[z.homes.length];
      z.homes.push({ id: `${z.country}-${no}`, no, x, y, box: [x, y - 2, 1, 2], made: true });
      mkNoFindAt(z, x, y);
    }
  }
  // (only doors I can reach from the first one's side of town)
  const stop = z.points.find((p) => p.kind === "stop") || z.points[0];
  if (stop) z.homes = z.homes.filter((h) => mkPath(z, [stop.x, stop.y], [h.x, h.y]) || mkPath(z, [stop.x, stop.y + 1], [h.x, h.y]));
});
function mkDeliverZone() { try { return mkZone(mk.country === "il" ? "market" : "town"); } catch { return null; } }
function mkDeliverPerson(h) {
  if (h.who) return mkqPerson(h);
  if (!h.person) { const pool = mkPeople().customers || [], c = pool[h.no % Math.max(1, pool.length)] || { look: MK_FOOD_WAITER_LOOK, name: ["…", "…"] }; h.person = { id: "home-" + h.id, look: c.look, name: c.name }; }
  return h.person;
}

// ---------- The shift ----------

function mkDeliverOn() { return Boolean(mk.dshift && !mk.dshift.paid); }
function mkShiftOn() { return mkDeliverOn() || mkWaiterOn(); }
{ // one shift at a time
  const mkWorkStartBeforeDeliver = mkWorkStart;
  mkWorkStart = function (from, job) {
    if (mkShiftOn()) { mkHintIn("💼 Finish the shift you're on first.", "💼 קוֹדֶם מְסַיְּמִים אֶת הַמִּשְׁמֶרֶת הַזֹּאת."); mkFoodBye(from); return; }
    return mkWorkStartBeforeDeliver(from, job);
  };
}
// Packing: which orders, to which houses.
function mkDeliverRound(sc) {
  if (!sc.drops) {
    const z = mkDeliverZone(), P = sc.place, homes = shuffle((z && z.homes || []).slice()).slice(0, sc.rounds);
    if (!homes.length) { mkWorkEnd(sc, true); return; }
    sc.rounds = homes.length;
    const foods = shuffle(P.menu.map((d) => mkFoodDish(P, d)));
    sc.drops = homes.map((h, i) => {
      const a = foods[i % foods.length], b = foods[(i + 1 + Math.floor(foods.length / 2)) % foods.length];
      return { h, order: sc.level >= 2 && b !== a && Math.random() < 0.6 ? [a, b] : [a], done: false };
    });
    sc.packed = 0;
    mkWorkBar(sc);
  }
  const d = sc.drops[sc.packed];
  if (!d) { mkDeliverRide(sc); return; }
  sc.step = "pack"; sc.person = sc.owner;
  sc.packLine = mkWorkLine("delPack", { items: d.order.map((x) => ({ t: x.ask || x.t, n: x.n })), no: d.h.no });
  mkSay(sc.packLine, "happy");
  const z = mkDeliverZone(), others = shuffle(z.homes.filter((h) => h !== d.h && h.no !== d.h.no)).slice(0, 3);
  mkWorkCards(shuffle([d.h, ...others]).map((h) => ({ id: h.id, item: { id: `houseno-${h.no}`, art: { art: "houseno", no: h.no }, n: String(h.no) } })), (e, card) => {
    if (sc.step !== "pack") return;
    if (e.id !== d.h.id) { mkWorkOops(sc); mkWorkShake(card); mkSay(mkWorkLine("delNo", { no: d.h.no }), "think"); return; }
    playSound("correct", 0.5); card.classList.add("on"); mkWorkTag(card, "✓");
    sc.step = "packed"; sc.packed++; mkActions([]);
    mkLater(1, () => { if (mk.scene === sc) mkDeliverRound(sc); });
  });
  mkActions([{ english: "🔁 Say it again", hebrew: "🔁 עוֹד פַּעַם", cls: "mk-quiet", go: () => { mkSay(sc.packLine, "happy"); mkLater(0.3, () => mkActionsBack(sc)); } }, mkWorkStopAct(sc)]);
  sc.packActs = [...document.getElementById("mk-actions").children];
  mkHintIn(`📦 Order ${sc.packed + 1} of ${sc.drops.length}: which house does it go to? Tap the number you hear.`, `📦 הַזְמָנָה ${sc.packed + 1} מִתּוֹךְ ${sc.drops.length}: לְאֵיזֶה בַּיִת זֶה הוֹלֵךְ? לוֹחֲצִים עַל הַמִּסְפָּר שֶׁשּׁוֹמְעִים.`);
}
function mkActionsBack() { for (const b of document.querySelectorAll("#mk-actions button")) { b.disabled = false; b.classList.remove("mk-wait"); } }
// Off I go: the scene closes, the map begins.
function mkDeliverRide(sc) {
  sc.step = "go"; mkActions([]); document.getElementById("mk-goods").replaceChildren();
  mkSay(mkWorkLine("delGo"), "laugh");
  mkHintIn("🛵 Off you go! Follow the gold line to the first house.", "🛵 יוֹצְאִים לַדֶּרֶךְ! הַקַּו הַזָּהֹב מוֹבִיל לַבַּיִת הָרִאשׁוֹן.");
  mkLater(2, () => {
    if (mk.scene !== sc) return;
    sc.map = true; mk.dshift = sc;
    mkDeliverNext(sc);
    mkCloseScene(true);
    mkDeliverBar();
  });
}
// The next house: the nearest one left.
function mkDeliverNext(sc) {
  const z = mkDeliverZone(), out = mk.zone === z;
  const I = !out && mkIndoorHere(), door = I && z.points.find((p) => p.kind === "exit" && p.to === mk.zone.id), at0 = door || (I && z.points.find((p) => p.kind === "food" && p.place === I.place));
  const at = out || !at0 ? [Math.floor(mk.me.x / MK.tile), Math.floor(mk.me.y / MK.tile)] : [at0.x, at0.y + (door ? 1 : 0)];
  let best = null;
  for (const d of sc.drops) if (!d.done) { const path = mkPath(z, at, [d.h.x, d.h.y]), n = path ? path.length : 999; if (!best || n < best.n) best = { d, n }; }
  if (!best) { mkDeliverToWages(sc); return; }
  sc.drop = best.d; sc.wstep = "ride"; sc.away = true;
  sc.hotUntil = mk.time + best.n / (MK.walkSpeed * MK_DELIVER.speed) * MK_DELIVER.hot + MK_DELIVER.hotPlus;
}
function mkDeliverToWages(sc) {
  if (!sc || sc.paid) return;
  sc.wstep = "wages"; sc.away = true; sc.drop = null;
  if (mk.scene === sc) mkCloseScene(true);
  mkHint("💵 Now go back to the restaurant to get your wages!", "💵 עַכְשָׁו חוֹזְרִים לַמִּסְעָדָה לְקַבֵּל אֶת הַמַּשְׂכּוֹרֶת!");
  playSound("score", 0.6);
  mkDeliverBar();
}
{ // 🛑 Stop: something was delivered → to the owner for my pay; nothing yet → right away
  const mkWorkStopActBeforeDeliver = mkWorkStopAct;
  mkWorkStopAct = function (sc) {
    const act = mkWorkStopActBeforeDeliver(sc);
    if (!sc || sc.job !== "deliver" || !sc.map) return act;
    return { ...act, go: () => { if (sc.step !== "boss" && sc.done > 0) mkDeliverToWages(sc); else mkWorkEnd(sc, true); } };
  };
}

// ---------- At a door ----------

function mkDeliverKnock(sc, d) {
  if (mk.busy || mk.scene || sc.wstep !== "ride") return;
  sc.drop = d; sc.away = false; mk.me.dir = "up"; mk.me.path = [];
  playSound("tick", 0.8); setTimeout(() => playSound("tick", 0.8), 220);
  sc.person = mkDeliverPerson(d.h); sc.enterAt = 0; sc.talkUntil = 0; sc.mood = "happy"; sc.open = false; sc.step = "door"; sc.roundOops = 0;
  mk.scene = sc;
  mkOpenSceneShell(`${sc.place.name[0]} 🛵 ${d.h.no}`, "");
  mkWorkBar(sc);
  mkLater(0.6, () => { if (mk.scene === sc) mkDeliverWho(sc); });
}
function mkDeliverWho(sc) {
  mkSay(mkWorkLine("delWho"), "think");
  const right = mkWorkLine("delMe"), wrong = shuffle(["w_bus", "w_cost", "w_hot", "w_cat"]).slice(0, 2).map((k) => mkWorkLine(k));
  mkActions([...shuffle([{ line: right, ok: true }, ...wrong.map((line) => ({ line }))]).map((o) => ({ line: o.line, go: () => {
    mkActions([]); mkISay(o.line);
    mkLater(1.3, () => {
      if (mk.scene !== sc) return;
      if (!o.ok) { mkWorkOops(sc); mkSay(mkWorkLine("confused"), "think"); mkLater(1.6, () => { if (mk.scene === sc) mkDeliverWho(sc); }); return; }
      sc.open = true; sc.enterAt = performance.now(); playSound("swish", 0.6);
      mkDeliverGive(sc);
    });
  } })), mkWorkStopAct(sc)]);
  mkHintIn("🚪 Somebody is asking who you are. Pick the right answer.", "🚪 מִישֶׁהוּ שׁוֹאֵל מִי שָׁם. בּוֹחֲרִים אֶת הַתְּשׁוּבָה הַנְּכוֹנָה.");
}
function mkDeliverGive(sc, again) {
  const d = sc.drop, fem = Boolean(sc.person.look && sc.person.look.g === "f");
  sc.step = "give"; sc.picked = new Set();
  const items = d.order.map((x) => ({ t: x.ask || x.t, n: x.n }));
  if (!again) sc.orderLine = mkWorkLine("delWant", { items, fem });
  mkSay(sc.orderLine, again ? "angry" : "happy");
  const bag = []; // everything still in my bag
  for (const q of sc.drops) if (!q.done) for (const x of q.order) if (!bag.includes(x)) bag.push(x);
  for (const m of shuffle(sc.place.menu.slice())) { if (bag.length >= 3) break; const x = mkFoodDish(sc.place, m); if (!bag.includes(x)) bag.push(x); }
  mkWorkCards(shuffle(bag).map((x) => ({ id: x.id, item: x, name: { t: x.t, n: x.n } })), (e, card) => {
    if (sc.step !== "give") return;
    const on = !sc.picked.has(e.id);
    if (on) sc.picked.add(e.id); else sc.picked.delete(e.id);
    mkWorkTag(card, on ? "✓" : null); card.classList.toggle("on", on); playSound("tick", 0.4);
  });
  mkActions([
    { line: mkWorkLine("waitServe"), cls: "mk-good-act", go: () => mkDeliverHand(sc) },
    { english: "🔁 Say it again", hebrew: "🔁 עוֹד פַּעַם", cls: "mk-quiet", go: () => { mkSay(sc.orderLine, "happy"); mkLater(0.3, mkActionsBack); } },
    mkWorkStopAct(sc),
  ]);
  mkHintIn(again ? "❌ That's not what they ordered. Listen again (🔁)." : "📦 What did they order? Tap it in your bag, then give it to them.", again ? "❌ זֶה לֹא מָה שֶׁהֵם הִזְמִינוּ. מַקְשִׁיבִים שׁוּב (🔁)." : "📦 מָה הֵם הִזְמִינוּ? לוֹחֲצִים עַל זֶה בַּתִּיק, וְאָז נוֹתְנִים.");
}
function mkDeliverHand(sc) {
  if (mk.scene !== sc || sc.step !== "give") return;
  if (!sc.picked.size) { mkHintIn("📦 Tap what they ordered first.", "📦 קוֹדֶם לוֹחֲצִים עַל מָה שֶׁהִזְמִינוּ."); mkLater(0.2, mkActionsBack); return; }
  const d = sc.drop, ok = sc.picked.size === d.order.length && d.order.every((x) => sc.picked.has(x.id));
  if (!ok) { mkWorkOops(sc); sc.orderLine = mkWorkLine("custWrong", { items: d.order.map((x) => ({ t: x.ask || x.t, n: x.n })), fem: Boolean(sc.person.look && sc.person.look.g === "f") }); mkDeliverGive(sc, true); return; }
  mkActions([]); document.getElementById("mk-goods").replaceChildren();
  mkISay(mkWorkLine("waitServe"));
  sc.step = "given"; sc.served = d.order; sc.servedAt = performance.now(); d.done = true; sc.done++;
  playSound("item", 0.6);
  mkLater(1.4, () => {
    if (mk.scene !== sc) return;
    const hot = mk.time <= sc.hotUntil && !sc.roundOops;
    const tip = Math.max(1, Math.round(mkLocal(MK_WORK.tip) * (hot ? 1.5 : sc.roundOops ? 0.5 : 1)));
    sc.tips += tip;
    mkSay(mkWorkLine(hot ? "delHot" : "custTip", { price: tip }), "laugh");
    mkFloat(`💵 +${mkDigits(tip)}`); playSound("score", 0.6);
    mkHintIn(hot ? `🔥 Fast! A big tip: ${mkDigits(tip)}.` : `💵 A tip: ${mkDigits(tip)}!`, hot ? `🔥 מַהֵר! טִיפּ גָּדוֹל: ${mkDigits(tip)}.` : `💵 טִיפּ: ${mkDigits(tip)}!`);
    mkWorkBar(sc);
    sc.wstep = "served";
    const on = () => { if (sc.paid || sc.wstep !== "served") return; sc.served = null; mkDeliverNext(sc); if (mk.scene === sc) mkCloseScene(true); mkDeliverBar(); };
    mkActions([{ english: "🛵 Go on", hebrew: "🛵 מַמְשִׁיכִים", cls: "mk-good-act", go: on }]);
    mkLater(3.4, on);
  });
}
{ // closing the door's talk (✕) in the middle: still on the shift, knock again (or, once it's given, ride on)
  const mkCloseSceneBeforeDeliver = mkCloseScene;
  mkCloseScene = function (quiet) {
    const sc = mk.scene, r = mkCloseSceneBeforeDeliver(quiet);
    if (sc && sc === mk.dshift) {
      if (sc.paid) mkDeliverClear();
      else if (sc.drop && sc.drop.done) { sc.served = null; if (sc.wstep !== "wages") mkDeliverNext(sc); }
      mkDeliverBar();
    }
    return r;
  };
}
{ // tapping one of the houses in the Jewish Quarter: an order for it?
  const mkqKnockBeforeDeliver = mkqKnock;
  mkqKnock = function (h) {
    const sc = mk.dshift, d = mkDeliverOn() && sc.wstep === "ride" && sc.drops.find((q) => q.h.id === h.id && !q.done);
    if (d) { mkDeliverKnock(sc, d); return; }
    return mkqKnockBeforeDeliver(h);
  };
}
MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  const h = (mk.zone.homes || []).find((q) => q.made && tx === q.x && ty >= q.y - 2 && ty < q.y);
  if (!h) return false;
  mkWalkTo(h.x, h.y, () => {
    const sc = mk.dshift, d = mkDeliverOn() && sc.wstep === "ride" && sc.drops.find((q) => q.h.id === h.id && !q.done);
    if (d) mkDeliverKnock(sc, d); else { mk.me.dir = "up"; mkHint(`🚪 House number ${h.no}.`, `🚪 בַּיִת מִסְפָּר ${h.no}.`); }
  });
  return true;
});
{ // the owner during a delivery shift
  const mkIndoorTalkHookBeforeDeliver = mkIndoorTalkHook;
  mkIndoorTalkHook = function (I) {
    const sc = mk.dshift;
    if (!mkDeliverOn() || I.place !== sc.place.id) return mkIndoorTalkHookBeforeDeliver(I);
    if (sc.wstep === "wages") { mkWaiterAtBoss(sc); return true; }
    if (!mkWaiterOpenTalk(sc, sc.owner)) return true;
    sc.step = "boss"; sc.open = true;
    mkSay(mkWorkLine("delGo"), "happy");
    const task = mkDeliverTask(sc); mkHintIn(task.en, task.he);
    mkActions([{ english: "▶️ Back to work", hebrew: "▶️ חוֹזְרִים לָעֲבוֹדָה", cls: "mk-good-act", go: () => mkCloseScene(true) }, mkWorkStopAct(sc)]);
    return true;
  };
}
function mkDeliverClear() { mk.dshift = null; mkDeliverBar(); }

// ---------- Every frame ----------

function mkDeliverTarget(sc) {
  if (sc.wstep === "ride" && sc.drop) return { zone: mk.country === "il" ? "market" : "town", x: sc.drop.h.x, y: sc.drop.h.y };
  if (sc.wstep !== "wages") return null;
  let z = null; try { z = mkZone(`in-${sc.place.id}`); } catch { return null; }
  const k = z && z.indoor && z.indoor.keeper;
  return k ? { zone: z.id, x: k.stand[0], y: k.stand[1], boss: true } : null;
}
function mkDeliverTick() {
  const sc = mk.dshift;
  if (!sc) return;
  if (sc.paid) { if (!mk.scene) mkDeliverClear(); return; }
  const here = mk.zone.id, home = mk.country === "il" ? "market" : "town";
  if (here !== home && !mk.zone.indoor) { // (the bus: the shift ends, paid for what I did)
    const r = mkWorkPayout(sc, sc.done < sc.rounds);
    mkHint(r.total ? `💵 +${mkDigits(r.total)} for your work. (You left in the middle of the shift.)` : "👋 You left in the middle of the shift.", r.total ? `💵 +${mkDigits(r.total)} עַל הָעֲבוֹדָה. (יְצָאתֶם בְּאֶמְצַע הַמִּשְׁמֶרֶת.)` : "👋 יְצָאתֶם בְּאֶמְצַע הַמִּשְׁמֶרֶת.");
    mkDeliverClear(); return;
  }
  if (mk.busy || mk.scene) return;
  const T = mkDeliverTarget(sc);
  if (!T || T.zone !== here) return;
  const mx = Math.floor(mk.me.x / MK.tile), my = Math.floor(mk.me.y / MK.tile);
  if (mx !== T.x || my !== T.y) { sc.away = true; return; }
  if (mk.me.path.length || !sc.away) return;
  if (T.boss) { mk.me.dir = "up"; mkWaiterAtBoss(sc); } else mkDeliverKnock(sc, sc.drop);
}
MK_SPRITE_EXTRAS.push(() => { try { mkDeliverTick(); } catch (error) { reportProblem(error, "market delivery"); } });
function mkRiding() { return mkDeliverOn() && !mk.zone.indoor && !mk.scene; }
{
  const mkSpeedKBeforeDeliver = mkSpeedK;
  mkSpeedK = function () { return mkSpeedKBeforeDeliver() * (mkRiding() ? MK_DELIVER.speed : 1); };
}

// ---------- The bar at the top (looks like the waiter's) ----------

function mkDeliverTask(sc) {
  if (sc.wstep === "wages") return { en: "💵 Back to the restaurant: get your wages.", he: "💵 חוֹזְרִים לַמִּסְעָדָה לְקַבֵּל אֶת הַמַּשְׂכּוֹרֶת." };
  const h = sc.drop && sc.drop.h;
  return h ? { en: `🛵 Bring the food to house ${h.no}. Follow the gold line.`, he: `🛵 מְבִיאִים אֶת הָאֹכֶל לְבַיִת ${h.no}. הוֹלְכִים אַחֲרֵי הַקַּו הַזָּהֹב.` } : { en: "🛵 Your shift starts!", he: "🛵 הַמִּשְׁמֶרֶת מַתְחִילָה!" };
}
function mkDeliverBar() {
  let bar = document.getElementById("mk-dshift");
  const sc = mk.dshift;
  if (!mkDeliverOn()) { if (bar) bar.hidden = true; return; }
  if (!bar) {
    bar = mkNode("div", "mk-wshift"); bar.id = "mk-dshift";
    bar.innerHTML = '<div class="mk-wshift-top"></div><p class="mk-wshift-task"></p>';
    const stop = mkNode("button", "mk-wshift-stop"); stop.type = "button"; setBilingual(stop, "🛑 Stop", "🛑 מַפְסִיקִים");
    stop.addEventListener("click", () => {
      const s = mk.dshift;
      if (!mkDeliverOn() || mk.busy || mk.scene) return;
      playSound("tick", 0.5);
      if (s.done > 0) { if (s.wstep !== "wages") mkDeliverToWages(s); } else { s.step = "boss"; if (mkWaiterOpenTalk(s, s.owner)) mkWorkEnd(s, true); }
    });
    bar.append(stop); mkEl.append(bar);
  }
  bar.hidden = false;
  bar.querySelector(".mk-wshift-stop").hidden = sc.wstep === "wages";
  const top = bar.querySelector(".mk-wshift-top"), task = mkDeliverTask(sc);
  top.replaceChildren(mkNode("span", "mk-work-job", "🛵"));
  for (let i = 1; i <= sc.rounds; i++) top.append(mkNode("span", "mk-work-dot" + (i <= sc.done ? " done" : i === sc.done + 1 ? " now" : "")));
  if (sc.tips) top.append(mkNode("span", "mk-work-tips", `+${mkDigits(sc.tips)}`));
  setBilingual(bar.querySelector(".mk-wshift-task"), task.en, task.he);
}

// ---------- Drawing ----------

// A house number on a blue tile (the packing cards, the doors in town).
MK_ART.houseno = function (ctx, size, art) {
  const s = size;
  ctx.fillStyle = "rgba(40,30,20,0.18)"; mkRoundRect(ctx, -s * 0.4, -s * 0.3, s * 0.82, s * 0.66, s * 0.08); ctx.fill();
  ctx.fillStyle = "#ffffff"; mkRoundRect(ctx, -s * 0.42, -s * 0.34, s * 0.84, s * 0.66, s * 0.08); ctx.fill();
  ctx.fillStyle = "#1f5fa8"; mkRoundRect(ctx, -s * 0.37, -s * 0.29, s * 0.74, s * 0.56, s * 0.05); ctx.fill();
  ctx.fillStyle = "#ffffff"; ctx.font = `800 ${Math.round(s * 0.44)}px Rubik, "Segoe UI", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(String(art.no), 0, 0); ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
};
const MK_DOOR_COLS = ["#2f6f9a", "#3a7d5c", "#8a4a2a", "#a23b3b", "#4a5f9a"];
{ // on the ground: the doors in town, the gold line, the glow at the door
  const mkDrawGroundLinesBeforeDeliver = mkDrawGroundLines;
  mkDrawGroundLines = function (ctx) {
    const t = MK.tile;
    if (!mk.scene) for (const h of mk.zone.homes || []) {
      if (!h.made) continue;
      const cx = (h.x + 0.5) * t, base = h.y * t, w = t * 0.6, dh = t * 1.15;
      ctx.fillStyle = "#efe6d2"; ctx.fillRect(cx - w / 2 - 5, base - dh - 5, w + 10, dh + 5);
      ctx.fillStyle = MK_DOOR_COLS[h.no % MK_DOOR_COLS.length]; ctx.fillRect(cx - w / 2, base - dh, w, dh);
      ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(cx - w / 2 + 5, base - dh + 6, w - 10, dh * 0.36); ctx.fillRect(cx - w / 2 + 5, base - dh * 0.5, w - 10, dh * 0.38);
      ctx.fillStyle = "#e8c35a"; mkEllipse(ctx, cx + w * 0.34, base - dh * 0.5, 2.6, 2.6); ctx.fill();
      ctx.save(); ctx.translate(cx, base - dh - t * 0.24); MK_ART.houseno(ctx, t * 0.56, h); ctx.restore();
    }
    if (!mkDeliverOn()) return mkDrawGroundLinesBeforeDeliver(ctx);
    if (mk.scene) return;
    const sc = mk.dshift, T = mkDeliverTarget(sc);
    if (T) try { mkShiftLine(ctx, T, sc.wstep + (sc.drop ? sc.drop.h.id : "")); } catch (error) { reportProblem(error, "market delivery line"); }
  };
}
MK_OVER_EXTRAS.push((ctx) => {
  if (!mkRiding() || mk.dshift.wstep !== "ride") return;
  const t = MK.tile, sc = mk.dshift;
  for (const d of sc.drops) {
    if (d.done) continue;
    const now = d === sc.drop, x = (d.h.x + 0.5) * t, y = d.h.y * t, bob = now ? Math.sin(mk.time * 4) * 4 : 0;
    ctx.save(); ctx.globalAlpha = now ? 1 : 0.75; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    if (now) { ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 4; ctx.globalAlpha = 0.6 + Math.sin(mk.time * 4) * 0.3; mkEllipse(ctx, x, y + t * 0.6, t * 0.55, t * 0.26); ctx.stroke(); ctx.globalAlpha = 1; }
    ctx.font = `${Math.round(t * (now ? 0.55 : 0.36))}px "Segoe UI Emoji", sans-serif`; ctx.fillText("📦", x, y - t * 2.15 + bob);
    ctx.restore();
  }
});
// The scooter under me (drawn right after me), with the food box at the back.
MK_SPRITE_EXTRAS.push((sprites, ctx) => {
  if (!mkRiding()) return;
  sprites.push({ y: mk.me.y + 0.5, draw: () => {
    const t = MK.tile, d = mk.me.dir, side = d === "left" || d === "right", x = mk.me.x, y = mk.me.y + (mk.me.moving ? Math.sin(mk.time * 22) * 0.8 : 0);
    ctx.save(); ctx.translate(x, y);
    if (d === "left") ctx.scale(-1, 1);
    const wheel = (a, b, r) => { ctx.fillStyle = "#23272b"; mkEllipse(ctx, a, b, r * (side ? 1 : 0.4), r); ctx.fill(); ctx.fillStyle = "#c3c9cf"; mkEllipse(ctx, a, b, r * (side ? 0.45 : 0.16), r * 0.45); ctx.fill(); };
    const box = (a, b, s) => { ctx.fillStyle = "#c95f12"; mkRoundRect(ctx, a - s / 2, b - s, s, s, 4); ctx.fill(); ctx.fillStyle = "#f58220"; mkRoundRect(ctx, a - s / 2, b - s, s, s * 0.8, 4); ctx.fill(); ctx.font = `${Math.round(s * 0.5)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff"; ctx.fillText("🍽️", a, b - s * 0.55); };
    if (side) {
      wheel(-t * 0.32, -t * 0.02, t * 0.13); wheel(t * 0.36, -t * 0.02, t * 0.13);
      ctx.fillStyle = "#d62839"; mkRoundRect(ctx, -t * 0.42, -t * 0.32, t * 0.42, t * 0.24, 7); ctx.fill(); ctx.fillRect(-t * 0.1, -t * 0.14, t * 0.38, t * 0.08);
      ctx.strokeStyle = "#d62839"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(t * 0.32, -t * 0.12); ctx.lineTo(t * 0.24, -t * 0.55); ctx.stroke();
      ctx.strokeStyle = "#30363c"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(t * 0.14, -t * 0.6); ctx.lineTo(t * 0.28, -t * 0.55); ctx.stroke();
      box(-t * 0.42, -t * 0.34, t * 0.36);
    } else {
      wheel(0, t * 0.02, t * 0.14);
      ctx.fillStyle = "#d62839"; mkRoundRect(ctx, -t * 0.17, -t * 0.4, t * 0.34, t * 0.34, 8); ctx.fill();
      if (d === "up") box(0, -t * 0.26, t * 0.42);
      else { ctx.strokeStyle = "#30363c"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-t * 0.28, -t * 0.46); ctx.lineTo(t * 0.28, -t * 0.46); ctx.stroke(); ctx.fillStyle = "#fff3b0"; mkEllipse(ctx, 0, -t * 0.29, t * 0.08, t * 0.08); ctx.fill(); }
    }
    ctx.restore();
  } });
});
// The scene: packing at the counter, or somebody's front door.
function mkDrawDeliverScene(ctx, W, H, now) {
  const sc = mk.scene, P = sc.place;
  if (!sc.map || sc.step === "boss" || sc.step === "end") {
    mkDrawKitchenBack(ctx, W, H, P, true);
    mkWorkPortrait(ctx, W, H, now, W * 0.5, H * 0.45);
    mkDrawKitchenCounter(ctx, W, H);
    const n = sc.packed || 0, s = Math.min(W * 0.17, H * 0.2);
    for (let i = 0; i < Math.min(n, 4); i++) { const x = W * (0.2 + i * 0.2), y = H * 0.92; ctx.fillStyle = "#b98250"; ctx.fillRect(x - s / 2, y - s, s, s); ctx.fillStyle = "#d8a873"; ctx.fillRect(x - s / 2, y - s, s, s * 0.2); if (sc.drops && sc.drops[i]) { ctx.save(); ctx.translate(x, y - s * 0.4); MK_ART.houseno(ctx, s * 0.62, { no: sc.drops[i].h.no }); ctx.restore(); } }
    return;
  }
  const wall = { il: "#e6d5b0", mx: "#f2a868", us: "#b8604a", de: "#e9e1d0" }[mk.country] || "#e6d5b0";
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(90,65,35,0.22)"; ctx.lineWidth = 1.5;
  const rh = H / 11; for (let r = 0; r < 12; r++) { ctx.beginPath(); ctx.moveTo(0, r * rh); ctx.lineTo(W, r * rh); ctx.stroke(); for (let x = (r % 2) * rh; x < W; x += rh * 2) { ctx.beginPath(); ctx.moveTo(x, r * rh); ctx.lineTo(x, (r + 1) * rh); ctx.stroke(); } }
  const dw = Math.min(W * 0.46, H * 0.62), dx = W / 2 - dw / 2, dy = H * 0.12, dh = H * 0.8, no = sc.drop ? sc.drop.h.no : 1;
  ctx.fillStyle = "#f3ead6"; ctx.fillRect(dx - 12, dy - 12, dw + 24, dh + 12);
  if (sc.open) {
    const g = ctx.createLinearGradient(0, dy, 0, dy + dh); g.addColorStop(0, "#f7dfae"); g.addColorStop(1, "#c98f5a"); ctx.fillStyle = g; ctx.fillRect(dx, dy, dw, dh);
    ctx.save(); ctx.beginPath(); ctx.rect(dx, dy, dw, dh); ctx.clip(); mkWorkPortrait(ctx, W, H, now, W / 2, H * 0.5); ctx.restore();
    ctx.fillStyle = MK_DOOR_COLS[no % 5]; ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx - W * 0.09, dy + H * 0.05); ctx.lineTo(dx - W * 0.09, dy + dh + H * 0.03); ctx.lineTo(dx, dy + dh); ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = MK_DOOR_COLS[no % 5]; ctx.fillRect(dx, dy, dw, dh);
    ctx.fillStyle = "rgba(0,0,0,0.16)"; for (const [a, b] of [[0.1, 0.32], [0.55, 0.32]]) for (const q of [0.08, 0.55]) ctx.fillRect(dx + dw * a, dy + dh * q, dw * 0.35, dh * b);
    ctx.fillStyle = "#e8c35a"; ctx.beginPath(); ctx.arc(dx + dw * 0.92, dy + dh * 0.52, W * 0.014, 0, Math.PI * 2); ctx.fill();
  }
  ctx.save(); ctx.translate(Math.min(W - H * 0.12, dx + dw + H * 0.14), H * 0.3); MK_ART.houseno(ctx, H * 0.2, { no }); ctx.restore();
  ctx.fillStyle = "#b8a98a"; ctx.fillRect(0, H * 0.92, W, H * 0.08);
  if (sc.served) { const n = sc.served.length, s = Math.min(W * 0.2, H * 0.24); sc.served.forEach((d, i) => mkWorkDrawImg(ctx, d, W / 2 + (i - (n - 1) / 2) * s, H * 0.86, s)); }
}
