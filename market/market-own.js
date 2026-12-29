// market-own.js — MARKET TRADERS 4, step 4: SHOPS AND HOUSES FOR SALE (v 2026-12-23g). Written by Claude.
// Daniel 2026-12-23: "We want to make spaces for shops that can be bought … they just supply stuff to other shops until
// they have enough money to buy a shop and then a house/apartment. There should probably be some houses for sale in
// nachlaot and once you buy a house it will be labeled to you as your house and should be obviously highlighted, but
// to others it should say your player name('s) house."
//
// • MK_ESTATE[country] = the shop spaces and houses (id, kind "shop" | "house", price in shekels: mkLocal turns it into
//   the country's money). Jerusalem: the stall in the shuk (the old "my stall"), 2 stalls on the Old City square, and
//   4 homes (a small flat, the red house and the long house in Nachlaot, and the big walk-in house by the shuk).
//   Other countries: their market stall.
// • On the map every space / house is a point with `est` = its id. mkSyncEstate turns them into what the rest of the game
//   knows: a shop I own = kind "mine" (my stall: customers, arranging…), a house I own = kind "home" (the big one is the
//   walk-in house of market-house.js, the others open the room of market-home.js); for sale = "space" / "house".
// • For sale: a 🏷️ sign with the price; tap → walk there → "Buy it" (enough money, and you must look neat: clean
//   clothes and a haircut, market-needs.js). One shop and one home at a time: buying another sells the old one back
//   (MK.sellBack of its price; its things go to the bag).
// • Mine: a gold pulsing outline and a gold banner ("⭐ My stall ⭐" / "🏠 My house"); in the shared world (step 7,
//   market-online.js) a space someone else owns shows "<name>'s shop / house" and can't be bought (mkEstateOwner).
// • Saved: s.own = { shop: id | null, house: id | null, shopTo, houseTo } (per country).
//
// RENT (2026-12-24, Daniel: "make all of the homes and shops for rent by month. If someone doesn't renew it before the
// actual real world month ends … all of the stuff in the house sort of returns to them in their inventory and their pets
// would be following them again"). Nothing is bought any more: `rent` = shekels a month (mkLocal for other countries).
// • Renting = paying for the rest of THIS real month (mkFirstRent: less when the month is nearly over); it is mine until
//   s.own.shopTo / houseTo = the first moment of next month (the phone's own clock).
// • 🔁 Renew = pay next month (one month ahead at most). The last MK_RENT_WARN_DAYS days of the month: reminders.
// • Not renewed when the month ends: mkRentCheck lets it go: its things go into the bag, home pets walk with me again.

const MK_ESTATE = {
  il: [
    { id: "n-small", kind: "house", rent: 90, name: ["דִּירָה קְטַנָּה בְּנַחְלָאוֹת", "A small flat in Nachlaot"], up: true, box: [32, 20, 3, 2], door: [33, 22] },
    { id: "oc-west", kind: "shop", rent: 120, name: ["דּוּכָן בָּעִיר הָעַתִּיקָה", "A stall in the Old City"], stall: [2, 6] },
    { id: "oc-east", kind: "shop", rent: 120, name: ["דּוּכָן בָּעִיר הָעַתִּיקָה", "A stall in the Old City"], stall: [26, 6] },
    { id: "shuk", kind: "shop", rent: 220, name: ["דּוּכָן בַּשּׁוּק", "A stall in the shuk"] },
    { id: "n-red", kind: "house", rent: 120, name: ["הַבַּיִת הָאָדֹם בְּנַחְלָאוֹת", "The red house in Nachlaot"], up: true, box: [35, 17, 6, 5], door: [38, 22] },
    { id: "n-long", kind: "house", rent: 150, name: ["הַבַּיִת הָאָרֹךְ בְּנַחְלָאוֹת", "The long house in Nachlaot"], up: true, box: [47, 17, 8, 5], door: [51, 22] },
    { id: "big", kind: "house", rent: 350, name: ["הַבַּיִת הַגָּדוֹל לְיַד הַשּׁוּק", "The big house by the shuk"] },
    // the lane down from Nachlaot (2026-12-24, market-map.js mkmNachlaotLane): 4 houses on each side, the door on the
    // front path below the house (up = the door is above where you stand)
    ...[0, 1, 2, 3].flatMap((i) => [
      { id: `lane-${i * 2 + 1}`, kind: "house", rent: 70 + i * 10, up: true, name: [`בַּיִת בַּסִּמְטָה, מִסְפָּר ${i * 2 + 1}`, `A house in the lane, number ${i * 2 + 1}`], box: [36, 23 + i * 4, 6, 3], door: [39, 26 + i * 4] },
      { id: `lane-${i * 2 + 2}`, kind: "house", rent: 75 + i * 10, up: true, name: [`בַּיִת בַּסִּמְטָה, מִסְפָּר ${i * 2 + 2}`, `A house in the lane, number ${i * 2 + 2}`], box: [45, 23 + i * 4, 6, 3], door: [47, 26 + i * 4] },
    ]),
    // HaEgoz Street, going right from the shuk (2026-12-24g, market-map.js MKM_EGOZ; replaced the ~30 stalls in the
    // alleys, "alley-x-y"): 6 stalls a section, `egoz` = the section. Every possible section is listed here; the map
    // only has the sections the shuk needs now (mkShukSections), and only those stalls are built.
    ...(typeof MKM_EGOZ === "undefined" ? [] : Array.from({ length: MKM_EGOZ.max }, (_, k) => MKM_EGOZ.stalls.map(([dx, y], i) => ({
      id: `egoz-${k}-${i + 1}`, kind: "shop", egoz: k, rent: Math.max(110, MKM_EGOZ.rent[i] - k * 10),
      name: [`דּוּכָן בִּרְחוֹב הָאֱגוֹז, מִסְפָּר ${k * 6 + i + 1}`, `A stall on HaEgoz Street, number ${k * 6 + i + 1}`],
      stall: [MKM_EGOZ.x + k * MKM_EGOZ.sec + dx, y] }))).flat()),
    // the village by the Jerusalem Forest (2026-12-24f, market-map.js mkmHills): 4 cottages, cheap (but the bus costs)
    ...[[45, 22], [50, 22], [45, 27], [50, 27]].map(([x, y], i) => ({
      id: `village-${i + 1}`, kind: "house", zone: "hills", rent: [25, 28, 30, 35][i], up: true,
      name: [`בַּיִת בַּכְּפָר לְיַד הַיַּעַר, מִסְפָּר ${i + 1}`, `A cottage in the forest village, number ${i + 1}`], box: [x, y, 4, 3], door: [x + 1, y + 3] })),
  ],
  mx: [{ id: "market", kind: "shop", rent: 180, name: ["Un puesto en el mercado", "A stall in the market"] },
    { id: "home", kind: "house", rent: 200, name: ["La casa al final de la calle", "The house at the end of the street"] }],
  us: [{ id: "market", kind: "shop", rent: 180, name: ["A stall at the market", "דּוּכָן בַּשּׁוּק"] },
    { id: "home", kind: "house", rent: 200, name: ["The house at the end of the street", "הַבַּיִת בְּסוֹף הָרְחוֹב"] }],
  de: [{ id: "market", kind: "shop", rent: 180, name: ["Ein Stand auf dem Flohmarkt", "דּוּכָן בַּשּׁוּק"] },
    { id: "home", kind: "house", rent: 200, name: ["Das Haus am Ende der Straße", "הַבַּיִת בְּסוֹף הָרְחוֹב"] }],
};
// The other countries' streets of stalls (2026-12-27c, market-town.js MKM_STREETS), like HaEgoz Street.
for (const c of Object.keys(MKM_STREETS)) {
  const E = mkmEgoz(c);
  for (let k = 0; k < E.max; k++) E.stalls.forEach(([dx, y], i) => MK_ESTATE[c].push({
    id: `egoz-${k}-${i + 1}`, kind: "shop", egoz: k, rent: Math.max(90, E.rent[i] - k * 8), name: E.stall(k * 6 + i + 1), stall: [E.x + k * E.sec + dx, y] }));
}
const MK_RENT_WARN_DAYS = 5; // (the last days of the month: "renew your rent!")
const MK_FOR_SALE = { he: "לְהַשְׂכָּרָה", es: "Se renta", en: "For rent", de: "Zu vermieten" };
const MK_PER_MONTH = { he: "לְחֹדֶשׁ", es: "al mes", en: "a month", de: "im Monat" };

// The places for rent that are on the map now (HaEgoz Street: only the sections built so far), and any one by its id.
// (nach = a new row of homes in Nachlaot, market-jerusalem.js: like egoz)
function mkEstates() { return (MK_ESTATE[mk.country] || []).filter((e) => (e.egoz === undefined || e.egoz < mkEgozBuilt()) && (e.nach === undefined || e.nach < mkNachBuilt())); }
function mkNachBuilt() { const z = (mk.zones && mk.zones.market) || (mk.zoneData && mk.zoneData.market); return (z && z.nachN) || 0; }
function mkEstate(id) { return (MK_ESTATE[mk.country] || []).find((e) => e.id === id) || null; }
function mkOwn() {
  const s = mkSave();
  if (!s.own || typeof s.own !== "object") s.own = { shop: null, house: null };
  const own = s.own;
  // (bought before rent existed: it stays theirs, paid until the end of next month)
  for (const kind of ["shop", "house"]) {
    const key = kind + "To";
    if (own[kind] && !own[key]) { own[key] = mkMonthEnd(mkMonthEnd(Date.now())); own.rentNews = 1; }
  }
  // (2026-12-24g: the stalls in the alleys are gone. Someone renting one moves to a stall on HaEgoz Street, paid the same,
  // with the same things in it; if someone else rents that one online, mkOnlineMine gives the things back as usual.)
  if (own.shop && /^alley-/.test(own.shop) && mk.country === "il") {
    const free = MK_ESTATE.il.find((e) => e.egoz === 0 && !mkEstateOwner(e.id));
    own.shop = free ? free.id : null;
    if (free) own.movedNews = 1; else own.shopTo = 0;
  }
  return own;
}
function mkOwnsShop(id) { return Boolean(id) && mkOwn().shop === id; }
function mkOwnsHouse(id) { return Boolean(id) && mkOwn().house === id; }
// (2026-12-24f, Daniel: "Prices for renting both shops and houses should be much higher": every rent × MK_RENT_K. The
// cottages in the village by the forest stay cheap: a long bus ride, both ways paid.)
const MK_RENT_K = 4;
function mkEstatePrice(e) { return mkLocal(e.rent * MK_RENT_K); } // (a month's rent)

// ---------- Real months ----------
// The first moment of the month after time t (the phone's own clock).
function mkMonthEnd(t) { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime(); }
function mkDaysLeft(t) { return Math.max(0, Math.ceil((t - Date.now()) / 86400000)); }
// The first payment: only the days left of this month (at least a quarter of a month).
function mkFirstRent(e) {
  const now = new Date(), days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const left = days - now.getDate() + 1;
  return Math.max(1, mkNice(mkEstatePrice(e) * Math.max(0.25, left / days)));
}
// Until when it is paid (ms), or 0.
function mkPaidTo(kind) { const own = mkOwn(); return (kind === "shop" ? own.shopTo : own.houseTo) || 0; }
// Next month already paid?
function mkRenewed(kind) { return mkPaidTo(kind) > mkMonthEnd(Date.now()); }
// The last day it is mine, for people ("December 31"), in English and in Hebrew.
function mkLastDay(t, lang) {
  try { return new Date(t - 3600000).toLocaleDateString(lang === "he" ? "he-IL" : "en-US", { month: "long", day: "numeric" }); } catch { return new Date(t - 3600000).toDateString(); }
}
function mkRentLine(kind) {
  const to = mkPaidTo(kind);
  return { en: `Paid until ${mkLastDay(to, "en")}`, he: `שָׁלוּם עַד ${mkLastDay(to, "he")}` };
}
// Rent's due soon and next month isn't paid yet?
function mkRentDue(kind) { const to = mkPaidTo(kind); return Boolean(to) && !mkRenewed(kind) && mkDaysLeft(to) <= MK_RENT_WARN_DAYS; }
// Someone else owns it (the shared world, market-online.js): their name, else null.
function mkEstateOwner(id) { return typeof mkOnlineOwner === "function" ? mkOnlineOwner(id) : null; }

// ---------- Building them into the map ----------

MK_ZONE_EXTRAS.push((z) => {
  for (const e of MK_ESTATE[z.country] || []) {
    if ((e.zone || "market") !== z.id || (z.id === "market" && !z.areas)) continue; // (the village's cottages are in the forest)
    if (e.egoz !== undefined && e.egoz >= (z.egozN || 0)) continue; // (HaEgoz Street: only the sections this map has)
    if (e.nach !== undefined && e.nach >= (z.nachN || 0)) continue; // (Nachlaot's new rows: the same)
    if (e.stall) { // a stall on the Old City square, like the one in the shuk (5 × 3, you stand in front)
      const [bx, by] = e.stall;
      for (let x = bx; x < bx + 5; x++) { for (let y = by; y < by + 4; y++) mkClearSquare(z, x, y); }
      for (let x = bx; x < bx + 5; x++) for (let y = by; y < by + 3; y++) mkMakeSolid(z, x, y);
      for (let x = bx; x < bx + 5; x++) mkNoFindAt(z, x, by + 3);
      const area = (z.areas.find((a) => bx >= a.x && bx < a.x + a.w) || { id: "town" }).id;
      z.things.push({ kind: "mine", x: bx, y: by, w: 5, h: 3, island: true, area, n: z.things.length });
      z.points.push({ kind: "space", est: e.id, x: bx + 2, y: by + 3, box: [bx, by, 5, 3], goods: [bx + 0.3, by + 1.96, 4.4, 0.42],
        keeper: { x: bx + 2.5, y: by + 2.28, dir: "down", clip: by + 1.92 }, label: [bx + 2.5, by + 0.05] });
    } else if (e.box) { // a house in Nachlaot: tap its roof, you go to its door
      z.points.push({ kind: "house", est: e.id, x: e.door[0], y: e.door[1], box: e.box, door: [e.door[0], e.door[1] + (e.up ? 0 : 1)] });
      mkNoFindAt(z, e.door[0], e.door[1]);
    }
  }
});

// Which points are mine (as the rest of the game knows them) and which are for sale.
function mkSyncEstate(z) {
  if (!z) return;
  for (const p of z.points) {
    if (!p.est) continue;
    const e = mkEstate(p.est);
    if (!e) continue;
    if (e.kind === "shop") p.kind = mkOwnsShop(e.id) ? "mine" : "space";
    else p.kind = mkOwnsHouse(e.id) ? "home" : "house";
  }
}
MK_SPRITE_EXTRAS.unshift(() => mkSyncEstate(mk.zone)); // (first, every frame: cheap)
MK_ZONE_EXTRAS.push((z) => mkSyncEstate(z));

// ---------- Machane Yehuda grows to the right (2026-12-24g) ----------
// Daniel: "The main thing is that mahane yehuda can keep growing to the right with more shops for rent whenever maybe
// only 30% of shops are available in mahane yehuda, some more should be automatically added."
// How many sections HaEgoz Street needs (market-map.js MKM_EGOZ): at least `min`; enough to show every stall someone
// rents (me, or anyone online); and while 30% or less of the shuk's stalls (the old shuk stall + the street's) are
// free, one more. Every phone sees the same rentals (market-online.js), so every phone builds the same street.
function mkShukRented(e) { return mkOwnsShop(e.id) || Boolean(mkEstateOwner(e.id)); }
function mkShukSections() {
  if (typeof MKM_EGOZ === "undefined" || typeof mk === "undefined" || !MK_ESTATE[mk.country]) return 1;
  const all = MK_ESTATE[mk.country], E = mkmEgoz(mk.country), street = all.filter((e) => e.egoz !== undefined), shuk = all.find((e) => e.id === (mk.country === "il" ? "shuk" : "market"));
  let n = E.min;
  for (const e of street) if (mkShukRented(e)) n = Math.max(n, e.egoz + 1);
  while (n < E.max) {
    const open = street.filter((e) => e.egoz < n).concat(shuk ? [shuk] : []);
    const free = open.filter((e) => !mkShukRented(e)).length;
    if (free > open.length * E.freeShare) break;
    n++;
  }
  return Math.min(n, E.max);
}
// How many sections the map has now.
function mkEgozBuilt() {
  const z = (mk.zones && mk.zones.market) || (mk.zoneData && mk.zoneData.market);
  return (z && z.egozN) || (typeof MKM_EGOZ !== "undefined" ? MKM_EGOZ.min : 1);
}
// Every few seconds: does the street need more sections? Then build Jerusalem again (only ever bigger while playing,
// so nobody's stall or place disappears under them; it can get smaller the next time the game starts).
function mkShukGrowCheck() {
  if (!mk.on) return;
  const z = mk.zones && mk.zones.market;
  if (!z || !z.egozN) return;
  const want = mkShukSections(), rows = z.nachN !== undefined && typeof mkNachRows === "function" && mkNachRows() > z.nachN;
  if (want <= z.egozN && !rows) return;
  if (mk.zone === z && (mk.busy || mk.scene || mk.home)) return; // (wait for a quiet moment)
  delete mk.zones.market;
  if (mk.zoneData) delete mk.zoneData.market;
  if (mk.zone !== z) return; // (somewhere else: Jerusalem is built again when I come back)
  const fresh = mkZone("market");
  mk.zone = fresh;
  mkSyncEstate(fresh);
  if (mk.country !== "il") { const [t, g] = mkmEgoz(mk.country).sign; mkHint(`🏗️ New stalls for rent, on the right: ${t}!`, `🏗️ דּוּכָנִים חֲדָשִׁים לְהַשְׂכָּרָה, בְּצַד יָמִין: ${g}!`); }
  else if (rows) mkHint("🏗️ New homes for rent in Nachlaot!", "🏗️ בָּתִּים חֲדָשִׁים לְהַשְׂכָּרָה בְּנַחְלָאוֹת!");
  else if (want > z.egozN) mkHint("🏗️ New stalls for rent on HaEgoz Street!", "🏗️ דּוּכָנִים חֲדָשִׁים לְהַשְׂכָּרָה בִּרְחוֹב הָאֱגוֹז!");
}
setInterval(() => { try { mkShukGrowCheck(); } catch (error) { reportProblem(error, "market shuk grows"); } }, 4000);

// My shop's point, wherever it is (market-bag.js draws my things on it).
function mkMyShopPoint() { return mk.zone ? mk.zone.points.find((p) => p.kind === "mine") : null; }

// ---------- Tapping ----------

MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  for (const p of mk.zone.points) {
    if (p.kind !== "space" && p.kind !== "house") continue;
    const box = p.house || p.box;
    const hit = (box && tx >= box[0] && tx < box[0] + box[2] && ty >= box[1] && ty < box[1] + box[3]) || (tx === p.x && ty === p.y);
    if (!hit) continue;
    mkWalkTo(p.x, p.y, () => { mk.me.dir = "up"; mkOpenEstate(p.est); });
    return true;
  }
  return false;
});

// ---------- Signs: for sale, mine, someone else's ----------

MK_OVER_EXTRAS.push((ctx) => {
  const t = MK.tile;
  for (const p of mk.zone.points) {
    if (!p.est) continue;
    const e = mkEstate(p.est);
    if (!e) continue;
    const box = p.house || p.box;
    const cx = (box[0] + box[2] / 2) * t;
    if (p.kind === "home") { mkDrawMineGlow(ctx, box, e.kind === "house" ? `🏠 ${mkMyHouseWord()}${mkRentDue("house") ? " ⏰" : ""}` : null); continue; }
    if (p.kind === "mine") continue; // (my stall has its own gold sign: market-game.js)
    const owner = mkEstateOwner(e.id);
    const y = e.kind === "shop" ? (box[1] + 0.1) * t : (box[1] + Math.min(1.6, box[3] / 2)) * t;
    if (owner) mkDrawOwnerSign(ctx, cx, y, owner, e.kind);
    else mkDrawSaleSign(ctx, cx, y, mkEstatePrice(e));
  }
});
function mkMyHouseWord() { return { he: "הַבַּיִת שֶׁלִּי", es: "Mi casa", en: "My house", de: "Mein Haus" }[mkLang()] || "My house"; }
// (plain = a price to pay once, for sale: market-myrest.js)
function mkDrawSaleSign(ctx, cx, y, price, plain) {
  const t = MK.tile;
  ctx.save();
  const bob = Math.sin(mk.time * 2 + cx) * 2;
  ctx.font = `800 ${Math.round(t * 0.26)}px Rubik, sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = mkRtl() ? "rtl" : "ltr";
  const top = `🏷️ ${plain || MK_FOR_SALE[mkLang()] || MK_FOR_SALE.en}`, bottom = plain ? mkDigits(price) : `${mkDigits(price)} ${MK_PER_MONTH[mkLang()] || MK_PER_MONTH.en}`;
  const w = Math.max(ctx.measureText(top).width, ctx.measureText(bottom).width) + 20, h = t * 0.72;
  const x0 = cx - w / 2, y0 = y - h / 2 + bob;
  ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
  ctx.fillStyle = "#fff6d8"; mkRoundRect(ctx, x0, y0, w, h, 8); ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "#d0342c"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = "#b02a22"; ctx.fillText(top, cx, y0 + h * 0.3);
  ctx.fillStyle = "#2b1d10"; ctx.font = `900 ${Math.round(t * 0.28)}px Rubik, sans-serif`; ctx.fillText(bottom, cx, y0 + h * 0.72);
  ctx.restore();
}
function mkDrawOwnerSign(ctx, cx, y, owner, kind) {
  const t = MK.tile;
  ctx.save();
  ctx.font = `700 ${Math.round(t * 0.26)}px Rubik, sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = "ltr";
  const text = `${kind === "house" ? "🏠" : "🏪"} ${mkOwnerLabel(owner, kind)}`;
  const w = ctx.measureText(text).width + 18, h = t * 0.42;
  ctx.fillStyle = "rgba(255,255,255,0.9)"; mkRoundRect(ctx, cx - w / 2, y - h / 2, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = "rgba(60,60,90,0.4)"; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = "#2a2a3a"; ctx.fillText(text, cx, y + 1);
  ctx.restore();
}
// "Dana's house" in the learned language.
function mkOwnerLabel(name, kind) {
  const L = mkLang();
  if (L === "he") return kind === "house" ? `הַבַּיִת שֶׁל ${name}` : `הַחֲנוּת שֶׁל ${name}`;
  if (L === "es") return kind === "house" ? `Casa de ${name}` : `Puesto de ${name}`;
  if (L === "de") return kind === "house" ? `${name}s Haus` : `${name}s Stand`;
  return `${name}'s ${kind === "house" ? "house" : "shop"}`;
}
// MY house: a gold pulsing outline and a banner (Daniel: "obviously highlighted").
function mkDrawMineGlow(ctx, box, label) {
  const t = MK.tile, [bx, by, bw, bh] = box;
  const pulse = 0.5 + Math.sin(mk.time * 2.6) * 0.5;
  ctx.save();
  ctx.strokeStyle = `rgba(255,200,40,${0.55 + pulse * 0.4})`;
  ctx.lineWidth = 3 + pulse * 2;
  ctx.setLineDash([10, 6]); ctx.lineDashOffset = -mk.time * 14;
  mkRoundRect(ctx, bx * t - 3, by * t - 3, bw * t + 6, bh * t + 6, 12); ctx.stroke();
  ctx.setLineDash([]);
  if (label) {
    ctx.font = `800 ${Math.round(t * 0.32)}px Rubik, sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = mkRtl() ? "rtl" : "ltr";
    const w = ctx.measureText(label).width + 26, h = t * 0.48, cx = (bx + bw / 2) * t, top = by * t + Math.min(bh * t * 0.35, t * 1.2);
    const g = ctx.createLinearGradient(0, top, 0, top + h); g.addColorStop(0, "#ffe27a"); g.addColorStop(1, "#f2a516");
    ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
    ctx.fillStyle = g; mkRoundRect(ctx, cx - w / 2, top, w, h, 10); ctx.fill();
    ctx.shadowColor = "transparent"; ctx.strokeStyle = "#a8650a"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#5a3200"; ctx.fillText(label, cx, top + h / 2 + 1);
  }
  ctx.restore();
}

// ---------- Renting ----------

function mkOpenEstate(id) {
  const e = mkEstate(id);
  if (!e) return;
  const own = mkOwn(), rent = mkEstatePrice(e), money = mkSave().money;
  const owner = mkEstateOwner(id);
  const panel = mkPanel(owner ? (e.kind === "house" ? "🏠" : "🏪") : "🏷️", owner ? mkOwnerLabel(owner, e.kind) : "For rent", owner ? mkOwnerLabel(owner, e.kind) : "לְהַשְׂכָּרָה");
  const body = panel.querySelector(".mk-panel-body");
  body.append(mkTwo(mkNode("h3", "mk-estate-name"), { t: e.name[0], n: e.name[1] }));
  const about = mkNode("p", "mk-panel-sub");
  if (e.kind === "shop") setBilingual(about, "Put things on your tables. Customers come to buy.", "שָׂמִים דְּבָרִים עַל הַשֻּׁלְחָנוֹת. לָקוֹחוֹת בָּאִים לִקְנוֹת.");
  else setBilingual(about, "A home for you and your pets, to fill with furniture.", "בַּיִת לָכֶם וְלַחַיּוֹת, לְמַלֵּא בְּרָהִיטִים.");
  body.append(about);
  if (e.kind === "house" && typeof mkHouseRoomsLine === "function") { const r = mkNode("p", "mk-panel-sub"); const line = mkHouseRoomsLine(e); setBilingual(r, line.en, line.he); body.append(r); }
  if (owner) { const p = mkNode("p", "mk-panel-tip"); setBilingual(p, "Someone already rents this one. Look for a 🏷️ sign.", "מִישֶׁהוּ כְּבָר שׂוֹכֵר אֶת זֶה. מְחַפְּשִׂים שֶׁלֶט 🏷️."); body.append(p); return; }
  const priceEl = mkNode("p", "mk-estate-price");
  setBilingual(priceEl, `${mkDigits(rent)} a month`, `${mkDigits(rent)} לְחֹדֶשׁ`);
  body.append(priceEl);
  const pay = mkFirstRent(e);
  const how = mkNode("p", "mk-panel-tip");
  const end = mkMonthEnd(Date.now());
  // (24j, Daniel: "says a large price walking by but clicking on it the price is dramatically lower": the sign is the
  // month's rent, the first payment only the days left of this month. Now it says so, big.)
  const daysLeft = Math.max(1, Math.round((end - Date.now()) / 86400000));
  if (pay < rent) {
    const now = mkNode("p", "mk-estate-now");
    setBilingual(now, `🎉 This month only ${mkDigits(pay)}: just ${daysLeft} ${daysLeft === 1 ? "day is" : "days are"} left in it.`, `🎉 הַחוֹדֶשׁ רַק ${mkDigits(pay)}: נִשְׁאֲרוּ בּוֹ ${daysLeft === 1 ? "יוֹם אֶחָד" : `${daysLeft} יָמִים`}.`);
    body.append(now);
  }
  setBilingual(how, `${mkDigits(pay)} until ${mkLastDay(end, "en")}, then ${mkDigits(rent)} a month. Renew in 👤 Me.`,
    `${mkDigits(pay)} עַד ${mkLastDay(end, "he")}, וְאָז ${mkDigits(rent)} לְחֹדֶשׁ. מְחַדְּשִׁים בְּ-👤 אֲנִי.`);
  body.append(how);
  const already = e.kind === "shop" ? own.shop : own.house;
  if (already) {
    const p = mkNode("p", "mk-panel-tip");
    setBilingual(p, `You already rent ${e.kind === "shop" ? "a stall" : "a home"}. Moving here ends that one.`, `כְּבָר יֵשׁ לָכֶם ${e.kind === "shop" ? "דּוּכָן" : "בַּיִת"}. מַעֲבָר לְכָאן מְסַיֵּם אֶת הַשְּׂכִירוּת שָׁם.`);
    body.append(p);
  }
  // the landlord wants to see you looking neat
  if (!mkPresentable()) {
    const say = mkNode("button", "mk-shop-say"); say.type = "button";
    const line = mkNeatLine();
    mkTwo(say, line); say.addEventListener("click", () => mkSpeak(line.t));
    body.append(say);
    try { mkSpeak(line.t); } catch {}
    const p = mkNode("p", "mk-panel-tip");
    const what = mkNeatWhat();
    setBilingual(p, what.en, what.he);
    body.append(p);
    mkNeatButtons(body, () => mkOpenEstate(id)); // (just dirty: wash right here, then the panel again)
    return;
  }
  const buy = mkNode("button", "mk-btn mk-maker-done"); buy.type = "button";
  if (money < pay) {
    buy.disabled = true;
    setBilingual(buy, `🔑 You need ${mkDigits(pay - money)} more`, `🔑 חֲסֵרִים עוֹד ${mkDigits(pay - money)}`);
    const p = mkNode("p", "mk-panel-tip");
    setBilingual(p, "📋 Earn money with orders (the board by the bus stop).", "📋 מַרְוִיחִים כֶּסֶף מֵהַזְמָנוֹת (הַלּוּחַ לְיַד הַתַּחֲנָה).");
    body.append(buy, p);
    return;
  }
  setBilingual(buy, `🔑 Rent it (${mkDigits(pay)})`, `🔑 שׂוֹכְרִים (${mkDigits(pay)})`);
  buy.addEventListener("click", async () => {
    buy.disabled = true;
    // the shared world: is it still free? (market-online.js; offline it is)
    if (typeof mkOnlineClaim === "function") {
      const ok = await mkOnlineClaim(e, already);
      if (!ok) { mkClosePanel(); mkHint("Oh no, someone else just rented it!", "אוֹי, מִישֶׁהוּ אַחֵר שָׂכַר אֶת זֶה הָרֶגַע!"); playSound("wrong"); return; }
    }
    if (already) mkLetGo(e.kind, true);
    mkMoney(-pay);
    const s = mkSave(); s.stats.spent = (s.stats.spent || 0) + pay;
    if (e.kind === "shop") { own.shop = e.id; own.shopTo = end; s.stall = mkNewStall(); }
    else { own.house = e.id; own.houseTo = end; }
    own.warned = 0;
    mkSyncEstate(mk.zone);
    mkStore();
    mkClosePanel();
    playSound("win");
    showToast(e.kind === "shop" ? "🔑 Your own stall! Tap it to put things on it and sell." : "🔑 Your new home! Tap it to go in and fill it with things.", e.kind === "shop" ? "🔑 דּוּכָן מִשֶּׁלָּכֶם! לוֹחֲצִים עָלָיו כְּדֵי לְסַדֵּר וְלִמְכֹּר." : "🔑 בַּיִת חָדָשׁ! לוֹחֲצִים עָלָיו כְּדֵי לְהִכָּנֵס וּלְמַלֵּא אוֹתוֹ.");
    mkLater(2.5, () => mkHint("🔁 Remember to renew the rent before the month ends (👤 Me).", "🔁 זוֹכְרִים לְחַדֵּשׁ אֶת הַשְּׂכִירוּת לִפְנֵי סוֹף הַחֹדֶשׁ (👤 אֲנִי)."));
  });
  body.append(buy);
}
function mkNeatLine() {
  if (typeof mkNeatSay === "function") return mkNeatSay(); // (24j: about MY problems, market-needs.js)
  const L = mkLang(), fem = typeof myGender !== "undefined" && myGender === "f";
  return {
    he: { t: fem ? "סְלִיחָה, קֹדֶם תִּסְתַּפְּרִי וְתַחְלִיפִי בְּגָדִים, וְאָז נְדַבֵּר." : "סְלִיחָה, קֹדֶם תִּסְתַּפֵּר וְתַחְלִיף בְּגָדִים, וְאָז נְדַבֵּר.", n: "Sorry, first get a haircut and change your clothes, then we'll talk." },
    es: { t: "Perdona, primero córtate el pelo y cámbiate de ropa, y luego hablamos.", n: "Sorry, first get a haircut and change your clothes, then we'll talk." },
    en: { t: "Sorry, get a haircut and some clean clothes first, then we'll talk.", n: "סְלִיחָה, קֹדֶם מִסְתַּפְּרִים וּמַחְלִיפִים בְּגָדִים, וְאָז נְדַבֵּר." },
    de: { t: "Tut mir leid, geh erst zum Friseur und zieh dich um, dann reden wir.", n: "סְלִיחָה, קֹדֶם מִסְתַּפְּרִים וּמַחְלִיפִים בְּגָדִים, וְאָז נְדַבֵּר." },
  }[L] || { t: "Sorry, get a haircut and some clean clothes first.", n: "" };
}

// 🔁 Pay next month's rent (one month ahead at most).
function mkRenew(kind) {
  const own = mkOwn(), e = mkEstate(kind === "shop" ? own.shop : own.house);
  if (!e) return false;
  if (mkRenewed(kind)) { mkHint("Next month is already paid.", "הַחֹדֶשׁ הַבָּא כְּבָר שָׁלוּם."); return false; }
  const rent = mkEstatePrice(e);
  if (mkSave().money < rent) { mkHint(`Not enough money: the rent is ${mkDigits(rent)}.`, `אֵין מַסְפִּיק כֶּסֶף: הַשְּׂכִירוּת הִיא ${mkDigits(rent)}.`); playSound("wrong"); return false; }
  mkMoney(-rent);
  const s = mkSave(); s.stats.spent = (s.stats.spent || 0) + rent;
  if (kind === "shop") own.shopTo = mkMonthEnd(own.shopTo || Date.now()); else own.houseTo = mkMonthEnd(own.houseTo || Date.now());
  mkStore();
  playSound("item");
  const to = mkPaidTo(kind);
  mkHint(`🔁 Renewed! Paid until ${mkLastDay(to, "en")}.`, `🔁 חִדַּשְׁתֶּם! שָׁלוּם עַד ${mkLastDay(to, "he")}.`);
  return true;
}

// Giving up my shop or my house: its things go to the bag; my home pets walk with me again.
function mkLetGo(kind, moving) {
  const own = mkOwn(), s = mkSave();
  const id = kind === "shop" ? own.shop : own.house;
  const e = mkEstate(id);
  if (!e) { if (kind === "shop") own.shop = null; else own.house = null; return { things: 0, pets: 0 }; }
  let things = 0, pets = 0;
  const put = (x, n = 1) => { if (x && n > 0) { s.inv[x] = (s.inv[x] || 0) + n; things += n; } };
  if (kind === "shop") {
    for (const pos of (s.stall && s.stall.layout) || []) { if (!pos) continue; for (const slot of pos.slots || []) if (slot && slot.id) put(slot.id, slot.n || 1); if (pos.fx) put(pos.fx); }
    if (s.stall) { put(s.stall.hang); put(s.stall.floor); }
    for (const [x, n] of Object.entries(s.stock || {})) put(x, n);
    s.stock = {}; s.stall = mkNewStall(); own.shop = null; own.shopTo = 0;
    if (typeof mkWorkerLetGo === "function") mkWorkerLetGo(); // (my worker goes too: market-hire.js)
  } else {
    if (s.home && typeof s.home === "object") for (const key of Object.keys(s.home)) if (Array.isArray(s.home[key])) for (const x of s.home[key]) if (x) put(x);
    s.home = {}; own.house = null; own.houseTo = 0;
    // (Daniel: "their pets would be following them again")
    for (const pet of s.pets || []) if (pet.home && mkPetsWithMe().length < MK.petsNoHome) { pet.home = false; pets++; }
    if (pets && typeof mkPlacePet === "function") { try { mkPlacePet(); } catch {} }
    if (mk.home && typeof mkLeaveHome === "function") { try { mkLeaveHome(); } catch {} }
  }
  if (typeof mkOnlineRelease === "function" && !moving) mkOnlineRelease(e);
  mkSyncEstate(mk.zone);
  mkStore();
  return { things, pets };
}

// ---------- The end of the month ----------

// Runs when the game starts and every few seconds: a rent that ran out = let it go, and tell me.
function mkRentCheck() {
  if (!mk.on || !mk.country || !progress.mk || !progress.mk.c || !progress.mk.c[mk.country]) return;
  const own = mkOwn(), now = Date.now();
  const lost = [];
  for (const kind of ["shop", "house"]) {
    const id = own[kind], to = mkPaidTo(kind);
    if (!id || !to || now < to) continue;
    const e = mkEstate(id);
    const got = mkLetGo(kind, false);
    lost.push({ kind, e, ...got });
  }
  if (lost.length) { mkRentGoneNews(lost); return; }
  // reminders: the last days of the month, once a day
  const due = ["shop", "house"].filter((k) => own[k] && mkRentDue(k));
  const today = new Date().toDateString();
  if (due.length && own.warned !== today && !mk.busy && !mk.scene) {
    own.warned = today; mkStore();
    const days = mkDaysLeft(mkPaidTo(due[0]));
    const what = due.length > 1 ? ["your stall and your home", "הַדּוּכָן וְהַבַּיִת"] : due[0] === "shop" ? ["your stall", "הַדּוּכָן"] : ["your home", "הַבַּיִת"];
    mkHint(`⏰ ${days} ${days === 1 ? "day" : "days"} left: renew the rent for ${what[0]} (👤 Me).`,
      `⏰ עוֹד ${days} ${days === 1 ? "יוֹם" : "יָמִים"}: מְחַדְּשִׁים אֶת הַשְּׂכִירוּת שֶׁל ${what[1]} (👤 אֲנִי).`);
  }
}
function mkRentGoneNews(lost) {
  const panel = mkPanel("📅", "The rent ran out", "הַשְּׂכִירוּת נִגְמְרָה");
  const body = panel.querySelector(".mk-panel-body");
  for (const l of lost) {
    const name = l.e ? l.e.name : ["", ""];
    const p = mkNode("p", "mk-welcome-line");
    if (l.kind === "shop") setBilingual(p, `🏪 ${name[1] || name[0]}: the month ended and the rent wasn't renewed. Everything on it (${l.things} things) is back in your 🎒 bag.`, `🏪 ${name[0]}: הַחֹדֶשׁ נִגְמַר וְהַשְּׂכִירוּת לֹא חֻדְּשָׁה. כָּל מָה שֶׁהָיָה בּוֹ (${l.things} דְּבָרִים) חָזַר לַתִּיק 🎒.`);
    else setBilingual(p, `🏠 ${name[1] || name[0]}: the month ended and the rent wasn't renewed. Everything in it (${l.things} things) is back in your 🎒 bag${l.pets ? `, and your ${l.pets} pets walk with you again 🐾` : ""}.`, `🏠 ${name[0]}: הַחֹדֶשׁ נִגְמַר וְהַשְּׂכִירוּת לֹא חֻדְּשָׁה. כָּל מָה שֶׁהָיָה בּוֹ (${l.things} דְּבָרִים) חָזַר לַתִּיק 🎒${l.pets ? `, וְ-${l.pets} הַחַיּוֹת שׁוּב הוֹלְכוֹת אִתְּכֶם 🐾` : ""}.`);
    body.append(p);
  }
  const tip = mkNode("p", "mk-panel-tip");
  setBilingual(tip, "You can rent again any time: look for a 🏷️ sign.", "אֶפְשָׁר לִשְׂכֹּר שׁוּב מָתַי שֶׁרוֹצִים: מְחַפְּשִׂים שֶׁלֶט 🏷️.");
  body.append(tip);
  playSound("wrong", 0.5);
}
// Old players who bought before rent existed: told once.
function mkRentNews() {
  const own = mkOwn();
  if (own.movedNews === 1 && !mk.busy && !mk.scene) { // (2026-12-24g: the alleys' stalls are gone)
    own.movedNews = 2; mkStore();
    mkHint("🏗️ The alleys below the shuk are courtyards now. Your stall moved to HaEgoz Street (right of the shuk), with all your things, paid the same.", "🏗️ הַסִּמְטָאוֹת מִתַּחַת לַשּׁוּק הֵן חֲצֵרוֹת עַכְשָׁו. הַדּוּכָן שֶׁלָּכֶם עָבַר לִרְחוֹב הָאֱגוֹז (מִימִין לַשּׁוּק), עִם כָּל הַדְּבָרִים, וְשָׁלוּם כְּמוֹ קֹדֶם.");
    return;
  }
  if (own.rentNews !== 1) return;
  own.rentNews = 2; mkStore();
  mkHint("🏷️ Shops and homes are rented by the month now. Yours is free until the end of next month; then 🔁 renew it (👤 Me).", "🏷️ חֲנֻיּוֹת וּבָתִּים מֻשְׂכָּרִים עַכְשָׁו לְפִי חֹדֶשׁ. שֶׁלָּכֶם בְּחִנָּם עַד סוֹף הַחֹדֶשׁ הַבָּא; אַחַר כָּךְ מְחַדְּשִׁים 🔁 (👤 אֲנִי).");
}
if (typeof mkTick === "function") {
  const mkTickRentBefore = mkTick;
  mkTick = function (dt) {
    mkTickRentBefore(dt);
    mk.rentT = (mk.rentT || 0) + dt;
    if (mk.rentT > 5) { mk.rentT = 0; try { mkRentCheck(); mkRentNews(); } catch (error) { reportProblem(error, "market rent"); } }
  };
}

// ---------- 👤 Me: my shop and my home ----------

MK_ME_PARTS.push((body) => {
  const own = mkOwn();
  const sec = mkNode("div", "mk-me-sec");
  const h = mkNode("h3"); setBilingual(h, "My shop and my home", "הַחֲנוּת וְהַבַּיִת שֶׁלִּי"); sec.append(h);
  for (const kind of ["shop", "house"]) {
    const id = kind === "shop" ? own.shop : own.house, e = mkEstate(id);
    const line = mkNode("div", "mk-own-line");
    if (e) {
      line.append(mkTwo(mkNode("span", "mk-own-name"), { t: `${kind === "shop" ? "🏪" : "🏠"} ${e.name[0]}`, n: e.name[1] }));
      const paid = mkRentLine(kind);
      const when = mkNode("small", "mk-row-sub" + (mkRentDue(kind) ? " mk-rent-due" : ""));
      setBilingual(when, `${mkRentDue(kind) ? "⏰ " : "✅ "}${paid.en} · ${mkDigits(mkEstatePrice(e))} a month`, `${mkRentDue(kind) ? "⏰ " : "✅ "}${paid.he} · ${mkDigits(mkEstatePrice(e))} לְחֹדֶשׁ`);
      line.append(when);
      if (!mkRenewed(kind)) {
        const renew = mkNode("button", "mk-chipbtn small on"); renew.type = "button";
        setBilingual(renew, `🔁 Renew next month (${mkDigits(mkEstatePrice(e))})`, `🔁 מְחַדְּשִׁים לַחֹדֶשׁ הַבָּא (${mkDigits(mkEstatePrice(e))})`);
        renew.addEventListener("click", () => { if (mkRenew(kind)) mkOpenMe(); });
        line.append(renew);
      }
      const stop = mkNode("button", "mk-chipbtn small"); stop.type = "button";
      setBilingual(stop, "Stop renting", "מַפְסִיקִים לִשְׂכֹּר");
      stop.addEventListener("click", () => {
        if (stop.dataset.sure !== "1") { stop.dataset.sure = "1"; setBilingual(stop, "Sure? Tap again", "בָּטוּחַ? לוֹחֲצִים שׁוּב"); return; }
        mkLetGo(kind, false);
        playSound("item");
        mkHint("Done. Its things are in your bag.", "זֶהוּ. הַדְּבָרִים שֶׁבּוֹ בַּתִּיק.");
        mkOpenMe();
      });
      line.append(stop);
    } else {
      const cheapest = mkEstates().filter((x) => x.kind === kind && !mkEstateOwner(x.id)).sort((a, b) => a.rent - b.rent)[0];
      const p = mkNode("span", "mk-own-name");
      if (kind === "shop") setBilingual(p, `🏪 No shop yet${cheapest ? `: a stall is ${mkDigits(mkEstatePrice(cheapest))} a month (🏷️ on the map)` : ""}`, `🏪 עוֹד אֵין חֲנוּת${cheapest ? `: דּוּכָן עוֹלֶה ${mkDigits(mkEstatePrice(cheapest))} לְחֹדֶשׁ (🏷️ בַּמַּפָּה)` : ""}`);
      else if (cheapest) setBilingual(p, `🏠 No home yet: homes start at ${mkDigits(mkEstatePrice(cheapest))} a month (🏷️ ${mk.country === "il" ? "in Nachlaot" : "on the map"})`, `🏠 עוֹד אֵין בַּיִת: בָּתִּים מַתְחִילִים בְּ-${mkDigits(mkEstatePrice(cheapest))} לְחֹדֶשׁ (🏷️ ${mk.country === "il" ? "בְּנַחְלָאוֹת" : "בַּמַּפָּה"})`);
      else setBilingual(p, "🏠 No home here", "🏠 אֵין בַּיִת כָּאן");
      line.append(p);
    }
    sec.append(line);
  }
  body.append(sec);
});
