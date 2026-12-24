// market-guide.js — MARKET TRADERS: FINDING YOUR WAY (2026-12-24). Written by Claude.
// Daniel 2026-12-24: "the problem is is that its too hard to find stuff … I can't find the board or the bus stop easily.
// Maybe we could have subtle lines always drawn on the ground, one always showing the path to home, and the other
// showing the path to the bus stop … Maybe there could be a guide button which brings a guide who can give you ideas
// and show you where to go."
//
// • Lines on the ground (mkDrawGroundLines, called by mkDrawMap under the people): a soft gold line to MY HOME (when I
//   rent one) and a soft blue line to the BUS STOP (the 📋 order board stands right beside it). Each is a path the
//   way you'd walk (mkPath), refreshed every second, faded near me so it doesn't cover my feet.
// • 🧭 Guide (a button in #mk-tools): a guide (one per country: MK_GUIDE) looks at how I'm doing (hungry? scruffy?
//   orders? things a shop needs? enough for a stall? rent due?) and gives up to 4 ideas, each with "🧭 Show me", plus
//   "Where is…" buttons for the bus stop, the board, my home, my stall, the barber, the clothes shop, a fruit tree and
//   the lumberjack. Show me = the 🧭 trail (market-world.js) + walking there.
// • New nav targets for the 🧭 trail: "@stop", "@svc:<board|barber|clothes>", "@est:<id>", "@gather:<gid>", "@food" or
//   "@food:<restaurant>" (mkNavPoint). 2026-12-24h: hungry with no food → a restaurant if I can pay; 📍 Restaurant.

// ---------- Places to go ----------

// A target square in place z: { x, y } (a square you can stand on), or null.
function mkGuidePoint(z, what) {
  if (!z) return null;
  const [kind, arg] = what.split(":");
  if (kind === "stop") { const p = z.points.find((q) => q.kind === "stop"); return p ? { x: p.x, y: p.y, kind: "stop" } : null; }
  if (kind === "svc") { const p = z.points.find((q) => q.kind === "service" && q.svc === arg); return p ? { x: p.x, y: p.y, box: p.box, kind: "service" } : null; }
  if (kind === "est") { const p = z.points.find((q) => q.est === arg); return p ? { x: p.x, y: p.y, kind: p.kind } : null; }
  if (kind === "gather") { const p = z.points.find((q) => q.kind === "gather" && q.gid === arg); return p ? { x: p.stand[0], y: p.stand[1], kind: "gather" } : null; }
  if (kind === "food") { const p = z.points.find((q) => q.kind === "food" && (!arg || q.place === arg)); return p ? { x: p.x, y: p.y, box: p.box, kind: "food" } : null; } // (restaurants: market-food.js)
  return null;
}
if (typeof mkNavPoint === "function") {
  const mkNavPointBefore = mkNavPoint;
  mkNavPoint = function (z, id) {
    if (typeof id === "string" && id[0] === "@") return mkGuidePoint(z, id.slice(1));
    return mkNavPointBefore(z, id);
  };
}
// Which place (zone) has it? The one I'm in first.
function mkGuideZoneOf(what) {
  const list = [mk.zone.id, ...mkZoneList().filter((z) => z !== mk.zone.id)];
  for (const zid of list) {
    const z = zid === mk.zone.id ? mk.zone : mkZoneData(zid);
    if (mkGuidePoint(z, what)) return zid;
  }
  return null;
}
// 🧭 Show me: the trail, and walk there (or to the bus, if it's a ride away).
function mkGuideGo(zid, navId) {
  if (!zid) return;
  mkClosePanel();
  mkNavTo(zid, navId);
  const near = new Set(typeof mkBigLayout === "function" ? mkBigLayout().map((p) => p.z.id) : [mk.zone.id]);
  if (zid !== mk.zone.id && !near.has(zid)) { mkBusTo(zid); return; }
  const z = zid === mk.zone.id ? mk.zone : mkZoneData(zid);
  const p = mkNavPoint(z, navId);
  if (p && typeof mkGoToPoint === "function") mkGoToPoint(zid, p.box && navId[0] !== "@" ? p : { x: p.x, y: p.y });
}

// ---------- Lines on the ground: home and the bus stop ----------

const MK_LINES = { every: 1, home: "rgba(240,170,20,", shop: "rgba(46,170,90,", bus: "rgba(40,150,240,", alpha: 0.6, busK: 0.4 }; // (busK: the bus line is fainter and thinner, Daniel 2026-12-24)
// The path from me toward a target (in this place, or to the way out toward the place it's in).
function mkLineTo(zoneId, findPoint) {
  const z = mk.zone, me = [Math.floor(mk.me.x / MK.tile), Math.floor(mk.me.y / MK.tile)];
  let target = null;
  if (zoneId === z.id) { const p = findPoint(z); if (p) target = [p.x, p.y]; }
  else if (zoneId) {
    const route = mkWalkRoute(z.id, zoneId);
    if (route && route.length > 1) {
      const e = z.points.filter((p) => p.kind === "exit" && p.to === route[1]).sort((a, b) => Math.abs(a.y - me[1]) - Math.abs(b.y - me[1]))[0];
      if (e) target = [e.x, e.y];
    }
  }
  if (!target) return null;
  if (Math.abs(target[0] - me[0]) + Math.abs(target[1] - me[1]) <= 2) return null; // (I'm there)
  if (mkSolid(z, target[0], target[1])) { // (a stop on a solid square: the square under it)
    const near = [[0, 1], [1, 0], [-1, 0], [0, -1]].map(([dx, dy]) => [target[0] + dx, target[1] + dy]).find(([x, y]) => !mkSolid(z, x, y));
    if (!near) return null;
    target = near;
  }
  return mkPath(z, me, target);
}
function mkHomeZone() {
  const own = typeof mkOwn === "function" ? mkOwn() : null;
  return own && own.house ? mkEstZone(own.house) : null;
}
// The place (zone) where an estate is (my home, my shop).
function mkEstZone(id) {
  for (const zid of mkZoneList()) {
    const z = zid === mk.zone.id ? mk.zone : mkZoneData(zid);
    if (z.points.some((p) => p.est === id)) return zid;
  }
  return null;
}
function mkGroundLines() {
  const L = mk.lines || (mk.lines = { at: -99, zone: null, home: null, shop: null, bus: null });
  if (mk.time - L.at < MK_LINES.every && L.zone === mk.zone.id) return L;
  L.at = mk.time; L.zone = mk.zone.id;
  try {
    const own = typeof mkOwn === "function" ? mkOwn() : null;
    L.home = own && own.house ? mkLineTo(mkHomeZone(), (z) => { const p = z.points.find((q) => q.est === own.house); return p ? { x: p.x, y: p.y } : null; }) : null;
    // (24j, Daniel: "Another line should go towards my shop": green, to where I stand in front of my stall)
    L.shop = own && own.shop ? mkLineTo(mkEstZone(own.shop), (z) => { const p = z.points.find((q) => q.est === own.shop); return p ? { x: p.x, y: p.y } : null; }) : null;
    const stopZone = mk.zone.points.some((p) => p.kind === "stop") ? mk.zone.id : mkGuideZoneOf("stop");
    L.bus = mkLineTo(stopZone, (z) => mkGuidePoint(z, "stop"));
  } catch (error) { reportProblem(error, "market ground lines"); L.home = L.shop = L.bus = null; }
  return L;
}
function mkDrawGroundLines(ctx) {
  if (!mk.zone || mk.scene || (typeof mkInHouse === "function" && mkInHouse())) return;
  const L = mkGroundLines();
  const t = MK.tile;
  const one = (path, color, side, icon, k = 1) => {
    if (!path || path.length < 3) return;
    const off = side * t * 0.1;
    const pts = path.map(([x, y]) => [(x + 0.5) * t + off, (y + 0.62) * t + off]);
    ctx.save();
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    // soft and wide underneath, a thin dashed line on top (moving slowly toward the target)
    for (const [w, a, dash] of [[t * 0.2 * k, MK_LINES.alpha * 0.35 * k, null], [t * 0.07 * Math.sqrt(k), MK_LINES.alpha * k, [t * 0.22, t * 0.16]]]) {
      ctx.strokeStyle = color + a + ")";
      ctx.lineWidth = w;
      ctx.setLineDash(dash || []);
      if (dash) ctx.lineDashOffset = -mk.time * t * 0.5;
      ctx.beginPath();
      // start a little away from me (so the line doesn't cover my feet), smooth corners
      ctx.moveTo(pts[1][0], pts[1][1]);
      for (let i = 2; i < pts.length - 1; i++) {
        const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
        ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last[0], last[1]);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    // a small sign at the end
    const [ex, ey] = pts[pts.length - 1];
    ctx.globalAlpha = 0.85 * Math.min(1, k + 0.3);
    ctx.fillStyle = color + "0.9)"; mkEllipse(ctx, ex, ey, t * 0.2, t * 0.2); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.font = `${Math.round(t * 0.24)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(icon, ex, ey + 1);
    ctx.restore();
  };
  one(L.bus, MK_LINES.bus, -1, "🚌", MK_LINES.busK);
  one(L.shop, MK_LINES.shop, 0, "🏪");
  one(L.home, MK_LINES.home, 1, "🏠");
}

// ---------- 🧭 The guide ----------

const MK_GUIDE = {
  il: { name: ["נוֹעָה", "Noa"], hi: ["הַיי! אֲנִי נוֹעָה, הַמַּדְרִיכָה. יֵשׁ לִי כַּמָּה רַעֲיוֹנוֹת בִּשְׁבִילְךָ!", "Hi! I'm Noa, the guide. I have a few ideas for you!", "הַיי! אֲנִי נוֹעָה, הַמַּדְרִיכָה. יֵשׁ לִי כַּמָּה רַעֲיוֹנוֹת בִּשְׁבִילֵךְ!"] },
  mx: { name: ["Lupita", "Lupita"], hi: ["¡Hola! Soy Lupita, tu guía. ¡Tengo unas ideas para ti!", "Hi! I'm Lupita, your guide. I have a few ideas for you!"] },
  us: { name: ["Jordan", "ג׳וֹרְדָן"], hi: ["Hi! I'm Jordan, your guide. I've got a few ideas for you!", "הַיי! אֲנִי ג׳וֹרְדָן, הַמַּדְרִיךְ. יֵשׁ לִי כַּמָּה רַעֲיוֹנוֹת בִּשְׁבִילְכֶם!"] },
  de: { name: ["Lena", "לֵנָה"], hi: ["Hallo! Ich bin Lena, deine Stadtführerin. Ich habe ein paar Ideen für dich!", "הַיי! אֲנִי לֵנָה, הַמַּדְרִיכָה. יֵשׁ לִי כַּמָּה רַעֲיוֹנוֹת בִּשְׁבִילְכֶם!"] },
};
const MK_GUIDE_LOOK = {
  il: { g: "f", age: "adult", skin: "s3", hair: "curly", hairColor: "brown", shirt: "#2a9d8f", pants: "#3a3f4b", hat: "sunhat" },
  mx: { g: "f", age: "adult", skin: "s4", hair: "braids", hairColor: "black", shirt: "#e76f51", pants: "#2b4a6f", hat: "none" },
  us: { g: "m", age: "adult", skin: "s5", hair: "short", hairColor: "black", shirt: "#457b9d", pants: "#3a3f4b", hat: "cap" },
  de: { g: "f", age: "adult", skin: "s1", hair: "ponytail", hairColor: "blond", shirt: "#e9c46a", pants: "#2b4a6f", hat: "none" },
};
function mkGuideLine() {
  const G = MK_GUIDE[mk.country] || MK_GUIDE.us;
  const fem = typeof myGender !== "undefined" && myGender === "f";
  return { t: fem && G.hi[2] ? G.hi[2] : G.hi[0], n: G.hi[1] };
}

// The ideas, most useful first: { icon, en, he, go: () => …, btn: [en, he] }.
function mkGuideIdeas() {
  const s = mkSave(), ideas = [];
  const b = typeof mkBody === "function" ? mkBody() : { food: 100 };
  const own = typeof mkOwn === "function" ? mkOwn() : {};
  const fruitTree = () => {
    for (const zid of [mk.zone.id, ...mkZoneList()]) {
      const z = zid === mk.zone.id ? mk.zone : mkZoneData(zid);
      const p = z.points.find((q) => q.kind === "gather" && MK_GATHER[q.res] && MK_GATHER[q.res].fruit && (typeof mkGatherState !== "function" || mkGatherState(q) !== "empty"));
      if (p) return [zid, "@gather:" + p.gid];
    }
    return null;
  };
  // 1. hungry
  if (b.food < MK.hungry) {
    if (typeof mkEdibles === "function" && mkEdibles().length) ideas.push({ icon: "🍽️", en: "You're hungry! Eat something from your bag.", he: "אַתֶּם רְעֵבִים! אוֹכְלִים מַשֶּׁהוּ מֵהַתִּיק.", btn: ["🍽️ Eat", "🍽️ אוֹכְלִים"], go: () => { mkClosePanel(); mkOpenFood(); } });
    else if (typeof mkFoodCheapest === "function" && s.money >= mkFoodCheapest() && mkGuideZoneOf("food")) ideas.push({ icon: "🍽️", en: "You're hungry and have no food. Eat a meal at a restaurant!", he: "אַתֶּם רְעֵבִים וְאֵין אֹכֶל. אוֹכְלִים אֲרוּחָה בְּמִסְעָדָה!", go: () => mkGuideGo(mkGuideZoneOf("food"), "@food") });
    else { const f = fruitTree(); if (f) ideas.push({ icon: "🌳", en: "You're hungry and have no food. Pick fruit from a tree!", he: "אַתֶּם רְעֵבִים וְאֵין אֹכֶל. קוֹטְפִים פְּרִי מֵעֵץ!", go: () => mkGuideGo(f[0], f[1]) }); }
  }
  // 2. rent due
  for (const kind of ["shop", "house"]) if (own[kind] && typeof mkRentDue === "function" && mkRentDue(kind)) {
    ideas.push({ icon: "⏰", en: `The month is almost over: renew the rent for your ${kind === "shop" ? "stall" : "home"}, or its things go back to your bag.`, he: `הַחֹדֶשׁ כִּמְעַט נִגְמָר: מְחַדְּשִׁים אֶת הַשְּׂכִירוּת שֶׁל ${kind === "shop" ? "הַדּוּכָן" : "הַבַּיִת"}, אַחֶרֶת הַדְּבָרִים חוֹזְרִים לַתִּיק.`, btn: ["👤 Renew", "👤 מְחַדְּשִׁים"], go: () => { mkClosePanel(); mkOpenMe(); } });
    break;
  }
  // 3. an order I can deliver now
  const ready = (s.tasks || []).find((task) => mkCount(task.item) >= task.n);
  if (ready) {
    const person = mkPersonById(ready.by), item = mkItem(ready.item), zid = mkWhereIs(ready.by);
    if (person && item && zid) { const stall = person.stall || person.name; ideas.push({ icon: "📦", en: `You have the ${mkEnName(item)} for ${stall[1] || stall[0]}. Bring it and get ${mkDigits(ready.reward)}!`, he: `יֵשׁ לָכֶם ${item.t} בִּשְׁבִיל ${stall[0]}. מְבִיאִים וּמְקַבְּלִים ${mkDigits(ready.reward)}!`, go: () => mkGuideGo(zid, ready.by) }); }
  }
  // 4. something a shop needs that I have
  if (typeof mkRunningLow === "function") {
    const row = mkRunningLow(40).find((o) => mkCount(o.item.id) > 0);
    if (row) { const zid = mkWhereIs(row.person.id), stall = row.person.stall || row.person.name; if (zid) ideas.push({ icon: "💰", en: `${stall[1] || stall[0]} needs ${mkEnName(row.item)}, and you have ${mkCount(row.item.id)}. They pay ${mkDigits(row.pay)} each (💰 Sell).`, he: `${stall[0]} צְרִיכִים ${row.item.t}, וְיֵשׁ לָכֶם ${mkCount(row.item.id)}. מְשַׁלְּמִים ${mkDigits(row.pay)} לְאֶחָד (💰 מוֹכְרִים).`, go: () => mkGuideGo(zid, row.person.id) }); }
  }
  // 5. orders on the board
  if ((s.tasks || []).length < 2 && Object.keys(s.offers || {}).length) {
    const zid = mkGuideZoneOf("svc:board");
    if (zid) ideas.push({ icon: "📋", en: "The order board by the bus stop has new orders. Take one and earn money!", he: "בְּלוּחַ הַהַזְמָנוֹת לְיַד הַתַּחֲנָה יֵשׁ הַזְמָנוֹת חֲדָשׁוֹת. לוֹקְחִים אַחַת וּמַרְוִיחִים!", go: () => mkGuideGo(zid, "@svc:board") });
  }
  // 6. look neat (needed to rent)
  if (typeof mkPresentable === "function" && !mkPresentable() && !own.shop) {
    const what = mkMessy() ? "barber" : "clothes", zid = mkGuideZoneOf("svc:" + what);
    const p = typeof mkNeatProblems === "function" ? mkNeatProblems() : null;
    if (p && !p.hair && !p.old && p.dirty) {
      // (24j: just dirty clothes = an easy fix: wash them right from here)
      ideas.push({ icon: "🧺", en: `Your clothes are dirty, and nobody rents a stall to someone scruffy. Wash them now (${mkDigits(mkLocal(MK_WASH_PRICE))})!`, he: `הַבְּגָדִים מְלוּכְלָכִים, וְאַף אֶחָד לֹא מַשְׂכִּיר דּוּכָן לְמִישֶׁהוּ מְרוּשָּׁל. מְכַבְּסִים עַכְשָׁו (${mkDigits(mkLocal(MK_WASH_PRICE))})!`, go: () => { mkClosePanel(); if (mkWashNow()) mkHint("🧺 Clean clothes!", "🧺 בְּגָדִים נְקִיִּים!"); } });
    } else if (zid) ideas.push({ icon: what === "barber" ? "💈" : "👕", en: `Nobody rents a stall to someone scruffy. ${what === "barber" ? `First get a haircut at the barber 💈${p && (p.old || p.dirty) ? ", then clean clothes" : ""}.` : "First buy new clothes 👕 (yours are old and torn)."}`, he: `אַף אֶחָד לֹא מַשְׂכִּיר דּוּכָן לְמִישֶׁהוּ מְרוּשָּׁל. קוֹדֶם ${what === "barber" ? `מִסְתַּפְּרִים 💈${p && (p.old || p.dirty) ? ", וְאַחַר כָּךְ בְּגָדִים נְקִיִּים" : ""}` : "קוֹנִים בְּגָדִים חֲדָשִׁים 👕 (הַיְּשָׁנִים קְרוּעִים)"}.`, go: () => mkGuideGo(zid, "@svc:" + what) });
  }
  // 7. enough money for a stall / a home
  for (const kind of ["shop", "house"]) {
    if (own[kind] || typeof mkEstates !== "function") continue;
    const free = mkEstates().filter((e) => e.kind === kind && !mkEstateOwner(e.id)).sort((a, c) => a.rent - c.rent)[0];
    if (!free) continue;
    const pay = mkFirstRent(free), zid = mkGuideZoneOf("est:" + free.id);
    if (zid && s.money >= pay) { ideas.push({ icon: kind === "shop" ? "🏪" : "🏠", en: `You have enough to rent ${kind === "shop" ? "a stall" : "a home"}: ${free.name[1] || free.name[0]}, ${mkDigits(pay)} for this month.`, he: `יֵשׁ לָכֶם מַסְפִּיק כְּדֵי לִשְׂכֹּר ${kind === "shop" ? "דּוּכָן" : "בַּיִת"}: ${free.name[0]}, ${mkDigits(pay)} לַחֹדֶשׁ הַזֶּה.`, go: () => mkGuideGo(zid, "@est:" + free.id) }); break; }
  }
  // 8. wood: an axe from the lumberjack
  if (mk.country === "il" && typeof mkHasTool === "function" && !mkHasTool("axe")) ideas.push({ icon: "🪓", en: "Wood sells well: buy an axe from the lumberjack in the Jerusalem Forest (🚌), chop trees, and sell the logs to the carpenter.", he: "עֵצִים נִמְכָּרִים טוֹב: קוֹנִים גַּרְזֶן מֵהַחוֹטֵב בְּיַעַר יְרוּשָׁלַיִם (🚌), כּוֹרְתִים עֵצִים וּמוֹכְרִים אֶת הַבּוּלִים לַנַּגָּר.", go: () => mkGuideGo("hills", "lumberjack") });
  else if (mk.country === "il" && Object.keys(s.inv).some((id) => id.startsWith("log-") && s.inv[id] > 0)) ideas.push({ icon: "🪵", en: "You have logs: the carpenter needs them (💰 Sell).", he: "יֵשׁ לָכֶם בּוּלֵי עֵץ: הַנַּגָּר צָרִיךְ אוֹתָם (💰 מוֹכְרִים).", go: () => mkGuideGo(mkWhereIs("carpenter"), "carpenter") });
  // 9. walk further for more fruit
  ideas.push({ icon: "🍋", en: "Fruit trees give fruit you can eat or sell. Walk further out (the lane below Nachlaot, the forest) to find more trees.", he: "עֲצֵי פְּרִי נוֹתְנִים פֵּרוֹת לֶאֱכֹל אוֹ לִמְכֹּר. הוֹלְכִים רָחוֹק יוֹתֵר (הַסִּמְטָה מִתַּחַת לְנַחְלָאוֹת, הַיַּעַר) כְּדֵי לִמְצֹא עוֹד עֵצִים.", go: () => { const f = fruitTree(); if (f) mkGuideGo(f[0], f[1]); } });
  if (mk.country !== "il") ideas[ideas.length - 1] = { icon: "🌳", en: "Fruit trees give fruit you can eat or sell. Walk around the other places to find more.", he: "עֲצֵי פְּרִי נוֹתְנִים פֵּרוֹת לֶאֱכֹל אוֹ לִמְכֹּר. מְטַיְּלִים בִּמְקוֹמוֹת אֲחֵרִים כְּדֵי לִמְצֹא עוֹד.", go: () => { const f = fruitTree(); if (f) mkGuideGo(f[0], f[1]); } };
  return ideas.slice(0, 4);
}

function mkOpenGuide() {
  if (mk.busy || mk.scene) return;
  const G = MK_GUIDE[mk.country] || MK_GUIDE.us;
  const panel = mkPanel("🧭", "Your guide", "הַמַּדְרִיךְ");
  panel.classList.add("mk-wide");
  const body = panel.querySelector(".mk-panel-body");
  // the guide, with a hello you can tap to hear again
  const top = mkNode("div", "mk-me-top");
  const face = mkNode("img", "mk-guide-face"); face.alt = ""; face.draggable = false;
  if (typeof mkPortraitPic === "function") face.src = mkPortraitPic(MK_GUIDE_LOOK[mk.country] || MK_GUIDE_LOOK.us, "guide-" + mk.country);
  const say = mkNode("button", "mk-shop-say"); say.type = "button";
  const line = mkGuideLine();
  mkTwo(say, line);
  say.addEventListener("click", () => mkSpeak(line.t));
  top.append(face, say);
  body.append(top);
  try { mkSpeak(line.t); } catch {}
  void G;
  // ideas
  const h = mkNode("h3", "mk-album-head"); setBilingual(h, "💡 Ideas", "💡 רַעֲיוֹנוֹת"); body.append(h);
  for (const idea of mkGuideIdeas()) {
    const r = mkNode("div", "mk-row mk-guide-idea");
    r.append(mkNode("span", "mk-guide-icon", idea.icon));
    const mid = mkNode("div", "mk-row-mid");
    const p = mkNode("span", "mk-guide-text"); setBilingual(p, idea.en, idea.he); mid.append(p);
    r.append(mid);
    const go = mkNode("button", "mk-chipbtn on"); go.type = "button";
    setBilingual(go, (idea.btn || ["🧭 Show me", "🧭 הַרְאוּ לִי"])[0], (idea.btn || ["🧭 Show me", "🧭 הַרְאוּ לִי"])[1]);
    go.addEventListener("click", () => { playSound("tick", 0.6); idea.go(); });
    r.append(go);
    body.append(r);
  }
  // where is…
  const h2 = mkNode("h3", "mk-album-head"); setBilingual(h2, "📍 Where is…", "📍 אֵיפֹה…"); body.append(h2);
  const chips = mkNode("div", "mk-guide-where");
  const own = typeof mkOwn === "function" ? mkOwn() : {};
  const places = [
    ["🚌", "Bus stop", "תַּחֲנַת אוֹטוֹבּוּס", "stop", "@stop"],
    ["📋", "Order board", "לוּחַ הַהַזְמָנוֹת", "svc:board", "@svc:board"],
    own.house ? ["🏠", "My home", "הַבַּיִת שֶׁלִּי", "est:" + own.house, "@est:" + own.house] : null,
    own.shop ? ["🏪", "My stall", "הַדּוּכָן שֶׁלִּי", "est:" + own.shop, "@est:" + own.shop] : null,
    ["💈", "Barber", "מִסְפָּרָה", "svc:barber", "@svc:barber"],
    ["👕", "Clothes shop", "חֲנוּת בְּגָדִים", "svc:clothes", "@svc:clothes"],
    ["🍽️", "Restaurant", "מִסְעָדָה", "food", "@food"],
  ].filter(Boolean);
  for (const [icon, en, he, what, nav] of places) {
    const zid = mkGuideZoneOf(what);
    if (!zid) continue;
    const c = mkNode("button", "mk-chipbtn"); c.type = "button";
    setBilingual(c, `${icon} ${en}`, `${icon} ${he}`);
    c.addEventListener("click", () => { playSound("tick", 0.6); mkGuideGo(zid, nav); });
    chips.append(c);
  }
  if (mk.country === "il") {
    const c = mkNode("button", "mk-chipbtn"); c.type = "button";
    setBilingual(c, "🪓 Lumberjack (axe)", "🪓 חוֹטֵב עֵצִים (גַּרְזֶן)");
    c.addEventListener("click", () => { playSound("tick", 0.6); mkGuideGo("hills", "lumberjack"); });
    chips.append(c);
  }
  body.append(chips);
  const tip = mkNode("p", "mk-panel-tip");
  setBilingual(tip, "The lines on the ground always lead home 🏠 (gold) and to the bus stop 🚌 (blue).", "הַקַּוִּים עַל הָאֲדָמָה תָּמִיד מוֹבִילִים הַבַּיְתָה 🏠 (זָהָב) וְלַתַּחֲנָה 🚌 (כָּחֹל).");
  body.append(tip);
}

// The 🧭 button (first in the tools row).
(function mkGuideButton() {
  const add = () => {
    const tools = document.getElementById("mk-tools");
    if (!tools || document.getElementById("mk-guide")) return;
    const b = document.createElement("button");
    b.id = "mk-guide"; b.type = "button"; b.className = "mk-round mk-guide";
    b.setAttribute("aria-label", "Guide · מַדְרִיךְ");
    b.textContent = "🧭";
    b.addEventListener("click", () => { if (!mk.busy && !mk.scene) mkOpenGuide(); });
    tools.prepend(b);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add); else add();
})();

// ---------- 🚌 The bus stop: a big, clear place to tap (2026-12-24e) ----------
// Daniel: "The bus stop should show buses wherever I click in the range. There is a problem where the areas needed to
// click are not clear." Before, only the 3 × 3 squares around the sign opened the buses. Now the whole stop (the sign,
// the shelter and the pavement round them) is painted on the ground as a blue zone with 🚌, and a tap anywhere in it
// walks you to the sign and opens the buses. (The 📋 board next to it still opens the board: its tap comes first.)
function mkStopArea(z) {
  if (!z) return null;
  if (z.stopArea !== undefined) return z.stopArea;
  const stop = z.points.find((p) => p.kind === "stop");
  if (!stop) { z.stopArea = null; return null; }
  let x0 = stop.x - 2, y0 = stop.y - 1, x1 = stop.x + 3, y1 = stop.y + 2; // (squares: x0 ≤ x < x1)
  for (const th of z.things) { // the shelter (and the bus sign itself) belong to it
    if ((th.kind === "shelter" || th.kind === "busstop") && Math.abs(th.x + th.w / 2 - stop.x) < 6 && Math.abs(th.y - stop.y) < 3) {
      x0 = Math.min(x0, th.x); y0 = Math.min(y0, th.y); x1 = Math.max(x1, th.x + th.w); y1 = Math.max(y1, th.y + th.h + 1);
    }
  }
  x0 = Math.max(0, x0); y0 = Math.max(0, y0); x1 = Math.min(z.w, x1); y1 = Math.min(z.h, y1);
  z.stopArea = { x: x0, y: y0, w: x1 - x0, h: y1 - y0, stop };
  return z.stopArea;
}
function mkDrawStopArea(ctx) {
  if (!mk.zone || mk.scene || (typeof mkInHouse === "function" && mkInHouse())) return;
  const a = mkStopArea(mk.zone);
  if (!a) return;
  const t = MK.tile, x = a.x * t + 3, y = a.y * t + 3, w = a.w * t - 6, h = a.h * t - 6, r = t * 0.35;
  const pulse = 0.5 + 0.5 * Math.sin(mk.time * 2.2);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  ctx.fillStyle = `rgba(40, 130, 230, ${0.1 + 0.05 * pulse})`;
  ctx.fill();
  ctx.setLineDash([t * 0.25, t * 0.15]);
  ctx.lineDashOffset = -mk.time * t * 0.3;
  ctx.lineWidth = Math.max(2, t * 0.06);
  ctx.strokeStyle = `rgba(30, 110, 210, ${0.55 + 0.25 * pulse})`;
  ctx.stroke();
  ctx.setLineDash([]);
  // a 🚌 badge on the zone's corner
  const bx = x + t * 0.38, by = y + t * 0.38;
  ctx.fillStyle = "rgba(30, 110, 210, 0.92)"; mkEllipse(ctx, bx, by, t * 0.3, t * 0.3); ctx.fill();
  ctx.font = `${Math.round(t * 0.34)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("🚌", bx, by + 1);
  ctx.restore();
}
if (typeof mkDrawGroundLines === "function") {
  const mkDrawGroundLinesBeforeStop = mkDrawGroundLines;
  mkDrawGroundLines = function (ctx) { try { mkDrawStopArea(ctx); } catch (error) { reportProblem(error, "market stop area"); } return mkDrawGroundLinesBeforeStop(ctx); };
}
MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  const a = mkStopArea(mk.zone);
  if (!a || tx < a.x || ty < a.y || tx >= a.x + a.w || ty >= a.y + a.h) return false;
  mkWalkTo(a.stop.x, a.stop.y, mkOpenTravel);
  return true;
});
