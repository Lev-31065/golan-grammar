// market-street.js — MARKET TRADERS: Daniel's list after trying 24e (2026-12-24f). Written by Claude.
//
// • 📋 THE BIG ORDER BOARD on its own colored square by the bus stop ("make the notice board much bigger, next to the
//   bus stop in its own colored zone"): market-needs.js puts the point (big: true, zone), market-map.js MKM_BOARD keeps
//   the corner right of Jerusalem's bus stop free for it. Here: the board itself (posts, a little roof, a cork board full
//   of notes, its name on top), the amber square under it, and a tap anywhere on the square opens the board.
// • 🚌 BUSES: half price (MK_FARE_K), and the way back to the market costs money too ("I should need to pay to return
//   to mahane yehuda, but you should half the bus prices"): mkOpenTravel is replaced.
// • 💬 TALKING TO PEOPLE ("Talking to random people should bring a chance that you can sell something to them, or a
//   small chance to get a hitchhike to somewhere"): the people standing around AND the people walking by (tap them:
//   they stop and chat). Once a day each: sometimes they want to buy something from your bag (a fair price, a little
//   more than it's worth), and now and then they're driving somewhere and offer you a free ride.

// ---------- 📋 The big order board ----------

function mkDrawBigBoard(ctx, p) {
  const t = MK.tile, [bx, by, bw, bh] = p.box;
  const x0 = bx * t + t * 0.08, w = bw * t - t * 0.16, base = (by + bh) * t;
  const H = (bh >= 2 ? 2.25 : 1.85) * t, top = base - H;
  const rand = mkRand("bigboard" + bx + "," + by);
  ctx.save();
  ctx.fillStyle = "rgba(30,20,10,0.22)"; mkEllipse(ctx, x0 + w / 2, base - 2, w * 0.55, t * 0.14); ctx.fill();
  // the posts and a little roof
  ctx.fillStyle = "#5a3a1e";
  ctx.fillRect(x0 + t * 0.12, top + t * 0.3, t * 0.14, H - t * 0.3); ctx.fillRect(x0 + w - t * 0.26, top + t * 0.3, t * 0.14, H - t * 0.3);
  ctx.fillStyle = "#8a2f22";
  ctx.beginPath(); ctx.moveTo(x0 - t * 0.16, top + t * 0.36); ctx.lineTo(x0 + t * 0.15, top); ctx.lineTo(x0 + w - t * 0.15, top); ctx.lineTo(x0 + w + t * 0.16, top + t * 0.36); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(x0 - t * 0.12, top + t * 0.3, w + t * 0.24, t * 0.06);
  // the board: a wooden frame, cork inside
  const py = top + t * 0.42, ph = H * 0.6;
  ctx.fillStyle = "#6a4426"; mkRoundRect(ctx, x0, py, w, ph, 5); ctx.fill();
  ctx.fillStyle = "#c8955a"; mkRoundRect(ctx, x0 + 4, py + 4, w - 8, ph - 8, 3); ctx.fill();
  ctx.fillStyle = "rgba(120,80,40,0.25)"; for (let i = 0; i < 40; i++) ctx.fillRect(x0 + 6 + rand() * (w - 12), py + 6 + rand() * (ph - 12), 1.5, 1.5);
  // the notes, pinned up
  const cols = Math.max(3, Math.round(bw * 1.6)), rows = 2;
  const nw = (w - 14) / cols, nh = (ph - 14) / rows;
  const paper = ["#fffbe8", "#e8f6ff", "#fff0f3", "#f0ffe8", "#fff4d6", "#f3ecff"];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    if (rand() < 0.12) continue;
    const cx = x0 + 7 + nw * (i + 0.5) + (rand() - 0.5) * 3, cy = py + 7 + nh * (j + 0.5) + (rand() - 0.5) * 3;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate((rand() - 0.5) * 0.18);
    ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(-nw * 0.38 + 1.5, -nh * 0.36 + 1.5, nw * 0.76, nh * 0.72);
    ctx.fillStyle = paper[Math.floor(rand() * paper.length)]; ctx.fillRect(-nw * 0.38, -nh * 0.36, nw * 0.76, nh * 0.72);
    ctx.fillStyle = "rgba(60,60,80,0.45)"; for (let k = 0; k < 3; k++) ctx.fillRect(-nw * 0.28, -nh * 0.14 + k * nh * 0.16, nw * (0.4 + rand() * 0.16), 1.3);
    ctx.fillStyle = ["#d0342c", "#2f5fb5", "#2a9d5a", "#e0a10e"][Math.floor(rand() * 4)]; mkEllipse(ctx, 0, -nh * 0.28, 2.4, 2.4); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  // its name on the roof (in the language I learn)
  const S = MK_SERVICES.board, name = S.name[mkLang()] || S.name.en;
  mkDrawShopSign(ctx, x0 + w / 2, top - t * 0.2, `${S.icon} ${name}`, S.sign);
}
// The colored square under it (drawn on the ground, like the bus stop's blue one: market-guide.js).
function mkDrawBoardZone(ctx) {
  if (!mk.zone || mk.scene || (typeof mkInHouse === "function" && mkInHouse())) return;
  const p = mk.zone.points.find((q) => q.kind === "service" && q.svc === "board" && q.big && q.zone);
  if (!p) return;
  const t = MK.tile, [zx, zy, zw, zh] = p.zone;
  const x = zx * t + 3, y = zy * t + 3, w = zw * t - 6, h = zh * t - 6, r = t * 0.35;
  const pulse = 0.5 + 0.5 * Math.sin(mk.time * 2);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  ctx.fillStyle = `rgba(240, 170, 30, ${0.16 + 0.06 * pulse})`;
  ctx.fill();
  ctx.setLineDash([t * 0.25, t * 0.15]);
  ctx.lineDashOffset = -mk.time * t * 0.3;
  ctx.lineWidth = Math.max(2, t * 0.06);
  ctx.strokeStyle = `rgba(200, 120, 10, ${0.6 + 0.25 * pulse})`;
  ctx.stroke();
  ctx.restore();
}
if (typeof mkDrawGroundLines === "function") {
  const mkDrawGroundLinesBeforeBoard = mkDrawGroundLines;
  mkDrawGroundLines = function (ctx) {
    try { mkDrawBoardZone(ctx); } catch (error) { reportProblem(error, "market board zone"); }
    return mkDrawGroundLinesBeforeBoard(ctx);
  };
}
MK_SPRITE_EXTRAS.push((sprites, ctx) => {
  if (!mk.zone) return;
  for (const p of mk.zone.points) {
    if (p.kind !== "service" || p.svc !== "board" || !p.big) continue;
    sprites.push({ y: (p.box[1] + p.box[3]) * MK.tile - 2, draw: () => { try { mkDrawBigBoard(ctx, p); } catch (error) { reportProblem(error, "market big board"); } } });
  }
});
// A tap anywhere on its square (or on its roof, above the board) opens it.
MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  for (const p of mk.zone.points) {
    if (p.kind !== "service" || p.svc !== "board" || !p.big) continue;
    const [zx, zy, zw, zh] = p.zone || p.box, [bx, by, bw] = p.box;
    const inZone = tx >= zx && tx < zx + zw && ty >= zy && ty < zy + zh;
    const onRoof = tx >= bx && tx < bx + bw && ty === by - 1;
    if (!inZone && !onRoof) continue;
    mkWalkTo(p.x, p.y, () => { mk.me.dir = "up"; mkOpenBoard(); });
    return true;
  }
  return false;
});

// ---------- 🚌 Bus fares ----------

const MK_FARE_K = 0.5; // (half of the old fares)
// What the bus costs from here to there: the far place's fare (going back to the market = the fare of where I am).
function mkFare(here, zid) {
  const c = MK_COUNTRIES[mk.country];
  const way = zid === "market" ? c.travel[here] : c.travel[zid];
  const full = way && way.by !== "walk" ? way.fare || 0 : 0;
  return full ? Math.max(1, Math.round(full * MK_FARE_K)) : 0;
}
function mkOpenTravelPaid() {
  const c = MK_COUNTRIES[mk.country];
  const panel = mkPanel("🚌", "Where to?", "לְאָן נוֹסְעִים?");
  const body = panel.querySelector(".mk-panel-body");
  const here = mk.zone.id;
  for (const zid of mkZoneList()) {
    if (zid === here || !c.zones[zid] || (zid !== "market" && !c.travel[zid])) continue;
    const back = c.travel[here];
    const way = zid === "market" ? { icon: back && back.by !== "walk" ? back.icon : "🏪", by: back ? back.by : "back" } : c.travel[zid];
    const fare = mkFare(here, zid);
    const row = mkNode("button", "mk-travel");
    row.type = "button"; row.dataset.zone = zid;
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
var mkOpenTravelFree = mkOpenTravel; // (the old one: going back was free)
mkOpenTravel = mkOpenTravelPaid;

// ---------- 💬 People: a sale, or a ride ----------

const MK_CHANCE = { sell: 0.3, ride: 0.08, pay: [1.0, 1.35], wait: 1.8 };
// [learned language, translation, learned language to a girl]
const MK_CHANCE_SAY = {
  sellAsk: {
    he: ["רֶגַע, יֵשׁ לְךָ {item}? אֲנִי אֶקְנֶה מִמְּךָ בְּ-{price}!", "Wait, do you have {item}? I'll buy it from you for {price}!", "רֶגַע, יֵשׁ לָךְ {item}? אֲנִי אֶקְנֶה מִמֵּךְ בְּ-{price}!"],
    es: ["Oye, ¿tienes {item}? ¡Te lo compro por {price}!", "Hey, do you have {item}? I'll buy it from you for {price}!"],
    en: ["Hey, do you have {item}? I'll buy it from you for {price}!", "רגע, יש לך {item}? אני אקנה ממך ב-{price}!"],
    de: ["Du, hast du {item}? Ich kaufe es dir für {price} ab!", "רגע, יש לך {item}? אני אקנה ממך ב-{price}!"],
  },
  sellYes: {
    he: ["בְּשִׂמְחָה, הִנֵּה!", "Sure, here you go!"], es: ["¡Claro, aquí tienes!", "Sure, here you go!"],
    en: ["Sure, here you go!", "בשמחה, הנה!"], de: ["Klar, bitte schön!", "בשמחה, הנה!"],
  },
  sellThanks: {
    he: ["תּוֹדָה רַבָּה! הִנֵּה הַכֶּסֶף.", "Thanks a lot! Here's the money."], es: ["¡Muchas gracias! Aquí está el dinero.", "Thanks a lot! Here's the money."],
    en: ["Thanks so much! Here's the money.", "תודה רבה! הנה הכסף."], de: ["Danke schön! Hier ist das Geld.", "תודה רבה! הנה הכסף."],
  },
  sellNo: {
    he: ["חֲבָל! אוּלַי בַּפַּעַם הַבָּאָה.", "Too bad! Maybe next time."], es: ["¡Qué lástima! Tal vez la próxima.", "Too bad! Maybe next time."],
    en: ["Too bad! Maybe next time.", "חבל! אולי בפעם הבאה."], de: ["Schade! Vielleicht nächstes Mal.", "חבל! אולי בפעם הבאה."],
  },
  rideAsk: {
    he: ["אֲנַחְנוּ נוֹסְעִים עַכְשָׁו לְכִוּוּן {place}. רוֹצֶה טְרֶמְפּ?", "We're driving to {place} now. Want a ride?", "אֲנַחְנוּ נוֹסְעִים עַכְשָׁו לְכִוּוּן {place}. רוֹצָה טְרֶמְפּ?"],
    es: ["Voy ahora para {place}. ¿Quieres que te lleve?", "I'm driving to {place} now. Want a ride?"],
    en: ["I'm driving to {place} now. Want a ride?", "אני נוסע עכשיו ל{place}. רוצים טרמפ?"],
    de: ["Ich fahre gleich nach {place}. Soll ich dich mitnehmen?", "אני נוסע עוד מעט ל{place}. רוצים טרמפ?"],
  },
  rideYes: {
    he: ["כֵּן, תּוֹדָה רַבָּה!", "Yes, thank you so much!"], es: ["¡Sí, muchas gracias!", "Yes, thank you so much!"],
    en: ["Yes, thanks a lot!", "כן, תודה רבה!"], de: ["Ja, vielen Dank!", "כן, תודה רבה!"],
  },
  rideGo: {
    he: ["יַאללָה, עוֹלִים לָאוֹטוֹ!", "Come on, get in the car!"], es: ["¡Ándale, súbete al coche!", "Come on, get in the car!"],
    en: ["Great, hop in!", "יאללה, עולים לאוטו!"], de: ["Super, steig ein!", "יאללה, עולים לאוטו!"],
  },
};
function mkChanceLine(key, v = {}) {
  const L = MK_CHANCE_SAY[key][mkLang()] || MK_CHANCE_SAY[key].en;
  const fem = typeof myGender !== "undefined" && myGender === "f";
  let t = fem && L[2] ? L[2] : L[0], n = L[1];
  if (v.item) { t = t.split("{item}").join(v.item.ask || v.item.t); n = n.split("{item}").join(v.item.n); }
  if (v.place) { t = t.split("{place}").join(v.place[0]); n = n.split("{place}").join(v.place[1]); }
  if (v.price !== undefined) { t = t.split("{price}").join(mkWords(v.price, mk.country)); n = n.split("{price}").join(mkDigits(v.price)); }
  return { t, n };
}
// Something in my bag they'd buy: not a tool, not furniture for a shop or a home; what they like first.
function mkChanceWant(person) {
  const no = ["fixture", "decor", "home", "furniture"];
  const mine = Object.keys(mkTradeable()).map(mkItem).filter((it) => it && !it.tool && !no.includes(it.cat) && it.price > 0);
  if (!mine.length) return null;
  const likes = [...((person.wants) || []), ...((person.likes) || []), ...((person.loves) || [])];
  const liked = mine.filter((it) => likes.includes(it.cat) || likes.includes(it.id));
  return mkPick(liked.length && Math.random() < 0.7 ? liked : mine);
}
// Where a ride could take me: a place the bus goes (or back to the market).
function mkRidePlaces() {
  const c = MK_COUNTRIES[mk.country], here = mk.zone.id;
  return mkZoneList().filter((zid) => zid !== here && c.zones[zid] && (zid === "market" ? c.travel[here] && c.travel[here].by !== "walk" : c.travel[zid] && c.travel[zid].by !== "walk"));
}
// The usual chat buttons (after a sale or a ride said no).
function mkChanceBack(person) {
  const lines = shuffle([...mkSpeechLines("chat", person.lines && person.lines.chat, person)]);
  let i = 0;
  mkActions([
    { english: "💬 More", hebrew: "💬 עוֹד", go: () => { const line = lines[i++ % Math.max(1, lines.length)]; mkSay(line ? mkFill(line, { name: person.name }) : { t: "🙂", n: "🙂" }, ["happy", "laugh", "calm", "think"][i % 4]); } },
    { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) },
  ]);
}
function mkChanceSell(sc, person, item) {
  if (mk.scene !== sc || !mkCount(item.id)) return;
  const price = mkNice(item.price * (MK_CHANCE.pay[0] + Math.random() * (MK_CHANCE.pay[1] - MK_CHANCE.pay[0])));
  sc.chance = { kind: "sell", item, price };
  mkSay(mkChanceLine("sellAsk", { item, price }), "happy");
  mkGoods([item], () => {}, { tag: () => mkDigits(price) });
  mkHintIn(`💰 They want to buy it for ${mkDigits(price)} (you have ${mkCount(item.id)}).`, `💰 רוֹצִים לִקְנוֹת אֶת זֶה בְּ-${mkDigits(price)} (יֵשׁ לָכֶם ${mkCount(item.id)}).`);
  const yes = mkChanceLine("sellYes");
  mkActions([
    { line: yes, cls: "mk-good-act", go: () => {
      if (mk.scene !== sc || !mkCount(item.id)) return;
      mkActions([]);
      mkISay(yes);
      mkAdd(item.id, -1); mkMoney(price);
      const s = mkSave(); s.stats.sold = (s.stats.sold || 0) + 1; s.stats.earned = (s.stats.earned || 0) + price;
      mkStore();
      playSound("item"); mkFloat(`+${mkDigits(price)}`);
      mkLater(1.1, () => {
        if (mk.scene !== sc) return;
        mkSay(mkChanceLine("sellThanks"), "laugh");
        document.getElementById("mk-goods").replaceChildren();
        mkHintIn(`💰 Sold: +${mkDigits(price)}`, `💰 נִמְכַּר: +${mkDigits(price)}`);
        mkChanceBack(person);
      });
    } },
    { line: mkPhrase("noThanks"), cls: "mk-quiet", go: () => {
      if (mk.scene !== sc) return;
      mkISay(mkPhrase("noThanks"));
      document.getElementById("mk-goods").replaceChildren();
      mkLater(1, () => { if (mk.scene === sc) { mkSay(mkChanceLine("sellNo"), "calm"); mkChanceBack(person); } });
    } },
  ]);
}
function mkChanceRide(sc, person, zid) {
  if (mk.scene !== sc) return;
  const c = MK_COUNTRIES[mk.country], place = c.zones[zid];
  sc.chance = { kind: "ride", zid };
  mkSay(mkChanceLine("rideAsk", { place }), "happy");
  const he = mkLang() === "he", enPlace = he ? place[1] : place[0], hePlace = he ? place[0] : place[1];
  mkHintIn(`🚗 A free ride to ${enPlace}! (The bus costs ${mkDigits(mkFare(mk.zone.id, zid))}.)`, `🚗 טְרֶמְפּ בְּחִנָּם לְ${hePlace}! (הָאוֹטוֹבּוּס עוֹלֶה ${mkDigits(mkFare(mk.zone.id, zid))}.)`);
  const yes = mkChanceLine("rideYes");
  mkActions([
    { line: yes, cls: "mk-good-act", go: () => {
      if (mk.scene !== sc) return;
      mkActions([]);
      mkISay(yes);
      mkLater(1, () => { if (mk.scene === sc) mkSay(mkChanceLine("rideGo"), "laugh"); });
      mkLater(2.4, () => { if (mk.scene !== sc) return; mkCloseScene(true); mkTravel(zid, { icon: "🚗", by: "car" }); });
    } },
    { line: mkPhrase("noThanks"), cls: "mk-quiet", go: () => { if (mk.scene !== sc) return; mkISay(mkPhrase("noThanks")); mkChanceBack(person); } },
  ]);
}
if (typeof mkOpenChat === "function") {
  const mkOpenChatBeforeChance = mkOpenChat;
  mkOpenChat = function (person) {
    mkOpenChatBeforeChance(person);
    const sc = mk.scene;
    if (!sc || sc.kind !== "chat" || !person) return;
    const s = mkSave();
    if (!s.chance || typeof s.chance !== "object") s.chance = {};
    const key = person.id || (person.name && person.name[1]) || "?";
    const force = typeof window !== "undefined" && window.MK_CHANCE_FORCE; // (tests)
    if (s.chance[key] === mkDay() && !force) return; // (once a day each)
    s.chance[key] = mkDay();
    const roll = force === "sell" ? 0 : force === "ride" ? MK_CHANCE.sell + 0.001 : Math.random();
    if (roll < MK_CHANCE.sell) { const it = mkChanceWant(person); if (it) mkLater(MK_CHANCE.wait, () => mkChanceSell(sc, person, it)); }
    else if (roll < MK_CHANCE.sell + MK_CHANCE.ride) { const to = mkPick(mkRidePlaces()); if (to) mkLater(MK_CHANCE.wait, () => mkChanceRide(sc, person, to)); }
  };
}

// ---------- 🚶 The people walking by: tap one to chat ----------

const MK_WALKER_NAMES = {
  il: { m: ["Yossi", "Avi", "Moti", "Eli", "Dudu", "Shlomi"], f: ["Orit", "Michal", "Shira", "Tali", "Ronit", "Yael"], he: { Yossi: "יוֹסִי", Avi: "אָבִי", Moti: "מוֹטִי", Eli: "אֵלִי", Dudu: "דּוּדוּ", Shlomi: "שְׁלוֹמִי", Orit: "אוֹרִית", Michal: "מִיכַל", Shira: "שִׁירָה", Tali: "טַלִי", Ronit: "רוֹנִית", Yael: "יָעֵל" } },
  mx: { m: ["Beto", "Pepe", "Toño", "Chuy", "Memo"], f: ["Lupe", "Rosa", "Paty", "Mari", "Chela"] },
  us: { m: ["Mike", "Dave", "Chris", "Josh", "Kevin"], f: ["Jen", "Amy", "Katie", "Lisa", "Megan"] },
  de: { m: ["Jan", "Tim", "Max", "Ben", "Uwe"], f: ["Anna", "Lea", "Sarah", "Julia", "Kati"] },
};
const MK_SMALL_TALK = {
  he: [["אֵיזֶה יוֹם יָפֶה הַיּוֹם!", "What a nice day today!"], ["אֲנִי בְּדֶרֶךְ לַעֲבוֹדָה, אֲבָל יֵשׁ לִי רֶגַע.", "I'm on my way to work, but I have a moment."], ["אַתָּה מוֹכֵר פֹּה בַּשּׁוּק?", "Do you sell here at the market?", "אַתְּ מוֹכֶרֶת פֹּה בַּשּׁוּק?"], ["הַפֵּרוֹת פֹּה הֲכִי טְרִיִּים בָּעִיר.", "The fruit here is the freshest in town."], ["אֲנִי מְחַפֵּשׂ מַתָּנָה לְאִמָּא שֶׁלִּי.", "I'm looking for a present for my mom."], ["חַם הַיּוֹם, נָכוֹן?", "It's hot today, isn't it?"]],
  es: [["¡Qué bonito día!", "What a nice day!"], ["Voy al trabajo, pero tengo un ratito.", "I'm going to work, but I have a moment."], ["¿Tú vendes aquí en el mercado?", "Do you sell here at the market?"], ["Aquí la fruta es la más fresca.", "The fruit here is the freshest."], ["Busco un regalo para mi mamá.", "I'm looking for a present for my mom."], ["Hace calor hoy, ¿verdad?", "It's hot today, isn't it?"]],
  en: [["What a nice day today!", "איזה יום יפה היום!"], ["I'm on my way to work, but I've got a minute.", "אני בדרך לעבודה, אבל יש לי רגע."], ["Do you sell here at the market?", "את/ה מוכר/ת פה בשוק?"], ["The fruit here is the freshest in town.", "הפירות פה הכי טריים בעיר."], ["I'm looking for a present for my mom.", "אני מחפש מתנה לאמא שלי."], ["It's hot today, isn't it?", "חם היום, נכון?"]],
  de: [["Was für ein schöner Tag!", "איזה יום יפה!"], ["Ich bin auf dem Weg zur Arbeit, aber ich hab kurz Zeit.", "אני בדרך לעבודה, אבל יש לי רגע."], ["Verkaufst du hier auf dem Markt?", "את/ה מוכר/ת פה בשוק?"], ["Das Obst hier ist das frischeste in der Stadt.", "הפירות פה הכי טריים בעיר."], ["Ich suche ein Geschenk für meine Mutter.", "אני מחפש מתנה לאמא שלי."], ["Heute ist es warm, oder?", "חם היום, נכון?"]],
};
function mkWalkerPerson(w) {
  if (w.person) return w.person;
  const N = MK_WALKER_NAMES[mk.country] || MK_WALKER_NAMES.us, g = w.look && w.look.g === "f" ? "f" : "m";
  const en = mkPick(N[g]), he = N.he && N.he[en];
  const fem = typeof myGender !== "undefined" && myGender === "f";
  const talk = (MK_SMALL_TALK[mkLang()] || MK_SMALL_TALK.en).map((l) => [fem && l[2] ? l[2] : l[0], l[1]]);
  w.person = { id: "walker-" + Math.random().toString(36).slice(2, 8), name: mkLang() === "he" ? [he || en, en] : [en, he || en], look: w.look, lines: { chat: talk } };
  return w.person;
}
MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  const t = MK.tile, z = mk.zone;
  const w = (mk.crowd || []).find((c) => Math.hypot(c.x - wx, c.y - (wy + t * 0.3)) < t * 0.55);
  if (!w) return false;
  // they stop where they are (on their square), I walk up to them
  const cx = Math.floor(w.x / t), cy = Math.floor(w.y / t);
  w.x = (cx + 0.5) * t; w.y = (cy + 0.5) * t; w.path = []; w.wait = 25;
  const near = [[cx, cy + 1], [cx - 1, cy], [cx + 1, cy], [cx, cy - 1]].find(([x, y]) => !mkSolid(z, x, y));
  if (!near) return false;
  mkWalkTo(near[0], near[1], () => {
    w.dir = near[1] > cy ? "down" : near[1] < cy ? "up" : near[0] < cx ? "left" : "right";
    mkOpenChat(mkWalkerPerson(w));
  });
  return true;
});
