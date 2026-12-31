// market-exit.js — MARKET TRADERS: ALWAYS A WAY OUT + PUTTING THINGS DOWN (2026-12-26a). Written by Claude.
// Daniel 2026-12-26: "it can be very hard to exit houses or buildings because things and other buttons get in the way.
// So you need to make sure that people can always click on what they need to click on and that it's obvious how to do
// things." + "I can't put down a shelving unit in the house, even on the floor."
//
// • THE ROW (.mk-indoor-bar, above 🧭 💬 👤 🎒 📜 📖): inside every shop and house the first button is a big yellow 🚪 Exit.
//   It always works, wherever I stand and wherever the camera looks. The red button at the top leaves
//   the GAME, everywhere, and asks first (since 2026-12-31c). Tapping the door on the map still works (market-inside.js).
// • In my house the row also has 🪑 Put down (everything in my bag that can stand in a house; it goes to the nearest
//   free place) and 🏠 My home (pets, invite, where to buy, how cozy: these used to be 4 buttons on top of the door).
// • What can stand in a house: the things made for a home (it.home), and now also stall furniture (the shelf unit, the
//   table…), wooden things from the carpenter and decorations: MK_HOME_OTHER says where each goes and how big it is.

// by the picture's type (it.art.type). kind = floor / wall / top (on the dresser).
const MK_HOME_OTHER = {
  shelf: { kind: "floor", size: 230, box: [40, -44] }, table: { kind: "floor", size: 220, box: [44, -10] }, case: { kind: "floor", size: 215, box: [40, -30] },
  rack: { kind: "floor", size: 215, box: [40, -44] }, cabinet: { kind: "floor", size: 220, box: [40, -40] }, bench: { kind: "floor", size: 215, box: [44, -10] },
  chest: { kind: "floor", size: 180, box: [42, -20] }, barrel: { kind: "floor", size: 165, box: [30, -36] }, crate: { kind: "floor", size: 145, box: [38, -24] },
  basket: { kind: "floor", size: 140, box: [36, -24] }, stool: { kind: "floor", size: 140, box: [30, -20] }, chair: { kind: "floor", size: 180, box: [28, -44] },
  cradle: { kind: "floor", size: 180 }, frame: { kind: "wall", size: 110 }, mirror: { kind: "wall", size: 118 },
  box: { kind: "top", size: 76 }, board: { kind: "top", size: 76 }, bowl: { kind: "top", size: 76 }, spoon: { kind: "top", size: 70 }, backgammon: { kind: "top", size: 80 },
};
// Where a thing goes in a house, or null.
function mkHomeKind(it) {
  if (!it) return null;
  if (it.home) return it.home;
  if (it.cat === "decor") return it.decor === "hang" ? "wall" : "floor";
  if (it.id === "pet-bed" || it.id === "scratcher") return "floor";  // (2026-12-31b: the pet shop's bed and scratching post)
  if (MK_HOME_SMALL.has(it.cat)) return "top";                       // (small things: on the dresser, or on the floor: mkHomeKinds)
  if (it.cat !== "fixture" && it.cat !== "furniture") return null;
  const T = it.art && MK_HOME_OTHER[it.art.type];
  return T ? T.kind : it.cat === "fixture" ? "floor" : "top";
}
mkHomeFits = function (it, kind) { return Boolean(it) && mkHomeKinds(it).includes(kind); };
// How big it is in the house (market-house.js mkHouseScene).
function mkHomeType(it) {
  if (!it || !it.art) return null;
  if (MK_HOME_PETSHOP[it.id]) return MK_HOME_PETSHOP[it.id];
  if (MK_HOME_SMALL.has(it.cat) && !it.home) return MKH_SMALL_TYPE;
  if (it.cat === "decor") return it.id === "decor-rug" ? { size: 260, under: true, box: [46, 10] } : { size: it.decor === "hang" ? 118 : 170 };
  if (it.cat === "fixture" || it.cat === "furniture") return MK_HOME_OTHER[it.art.type] || null;
  return MK_HOME_TYPE[it.art.type] || null;
}

// ---------- 🪑 Putting things down ----------

function mkPutDownList() { const s = mkSave(); return Object.keys(s.inv).filter((id) => s.inv[id] > 0 && mkHomeKind(mkItem(id))); }
function mkPutDownOpen() {
  const panel = mkPanel("🪑", "Put something down", "לָשִׂים מַשֶּׁהוּ בַּבַּיִת");
  panel.classList.add("mk-wide");
  const body = panel.querySelector(".mk-panel-body"), s = mkSave(), ids = mkPutDownList();
  const sub = mkNode("p", "mk-panel-sub"); body.append(sub);
  if (!ids.length) {
    setBilingual(sub, "Nothing in your bag can stand in a house yet.", "עוֹד אֵין בַּתִּיק מַשֶּׁהוּ שֶׁאֶפְשָׁר לָשִׂים בַּבַּיִת.");
    mkHomeShopRows(body, null);
    return;
  }
  setBilingual(sub, "Tap a thing: it goes to the nearest free place.", "לוֹחֲצִים עַל דָּבָר: הוּא עוֹבֵר לַמָּקוֹם הַפָּנוּי הֲכִי קָרוֹב.");
  const grid = mkNode("div", "mk-grid"); body.append(grid);
  for (const id of ids) { const it = mkItem(id); grid.append(mkItemCard(it, `${MK_HOME_KIND_TITLES[mkHomeKind(it)][0]} ×${s.inv[id]}`, () => mkPutDown(id))); }
}
// The nearest free place of the right kind (a big thing: one where it isn't squeezed small).
function mkPutDownSpot(it) {
  const kinds = mkHomeKinds(it), T = mkHomeType(it), size = ((T && T.size) || 0) * MKH_F, t = MK.tile;
  const far = (sp) => Math.hypot(sp.x - mk.me.x, (sp.base || sp.y) - mk.me.y) + (sp.cap && sp.cap < size * 0.85 ? t * 5 : 0);
  for (const kind of kinds) { const sp = mkHouseScene().filter((q) => q.kind === kind && !q.it).sort((a, b) => far(a) - far(b))[0]; if (sp) return sp; }
  return null;
}
function mkPutDown(id) {
  const it = mkItem(id), sp = mkInHouse() && it ? mkPutDownSpot(it) : null;
  mkClosePanel();
  if (!sp) { mkHint("🪑 No free place. Put something back in your bag first.", "🪑 אֵין מָקוֹם פָּנוּי. קוֹדֶם מַחֲזִירִים מַשֶּׁהוּ לַתִּיק."); return false; }
  if (!mkHomePlace(sp.kind, sp.i, id)) return false;
  mk.putAt = { x: sp.x, y: sp.base || sp.y, at: mk.time, zone: mk.zone };
  mkHint(`✅ Done: ${mkEnName(it)}. Tap it to move it back into your bag.`, `✅ זֶה בַּמָּקוֹם: ${it.t}. לוֹחֲצִים עָלָיו כְּדֵי לְהַחֲזִיר אוֹתוֹ לַתִּיק.`);
  return true;
}
// A sparkle where it landed.
MK_OVER_EXTRAS.push((ctx) => {
  const p = mk.putAt, t = MK.tile;
  if (!p || p.zone !== mk.zone || mk.time - p.at > 2.2) return;
  const u = (mk.time - p.at) / 2.2;
  ctx.save(); ctx.globalAlpha = 1 - u; ctx.strokeStyle = "#ffd35c"; ctx.lineWidth = 4;
  mkEllipse(ctx, p.x, p.y, t * (0.4 + u * 0.9), t * (0.16 + u * 0.36)); ctx.stroke(); ctx.restore();
});

// ---------- 🏠 My home (one button instead of four) ----------

function mkMyHomeOpen() {
  const panel = mkPanel("🏠", "My home", "הַבַּיִת שֶׁלִּי"), body = panel.querySelector(".mk-panel-body");
  const cozy = mkHomeCozy(), pets = mkSave().pets.length;
  const p = mkNode("p", "mk-panel-sub", "❤️".repeat(cozy) + "🤍".repeat(5 - cozy)); body.append(p);
  const tip = mkNode("p", "mk-panel-sub"); setBilingual(tip, `Cozy home: ${cozy}/5. More things = cozier.`, `בַּיִת נָעִים: ${cozy}/5. עוֹד דְּבָרִים = נָעִים יוֹתֵר.`); body.append(tip);
  const row = mkNode("div", "mk-home-menu"); body.append(row);
  const add = (en, he, go) => { const b = mkNode("button", "mk-act"); b.type = "button"; setBilingual(b, en, he); b.addEventListener("click", () => { mkClosePanel(); go(); }); row.append(b); };
  add("🪑 Put something down", "🪑 לָשִׂים מַשֶּׁהוּ בַּבַּיִת", mkPutDownOpen);
  add(`🐾 Pets${pets ? " " + pets : ""}`, `🐾 חַיּוֹת${pets ? " " + pets : ""}`, mkHomeOpenPets);
  if (mkHouseDoors().length) add("🚪 Doors", "🚪 דְּלָתוֹת", mkDoorsOpen);
  add("🎮 Invite", "🎮 לְהַזְמִין", mkvOpenInvite);
  add("🛍️ Where to buy", "🛍️ אֵיפֹה קוֹנִים", mkHomeOpenShops);
}
mkHouseBar = function () {}; // (the old row of house buttons: it covered the door on small phones)

// ---------- The row ----------

let mkRowEl = null;
function mkIndoorBar() {
  const I = mk.on && mkIndoorHere(), show = Boolean(I) && !mk.scene;
  mkEl.classList.toggle("mk-indoors", show);
  if (!show) { if (mkRowEl) mkRowEl.hidden = true; return; }
  if (!mkRowEl) { mkRowEl = mkNode("div", "mk-indoor-bar"); mkEl.append(mkRowEl); }
  const home = mkInHouse(), mine = Boolean(I.P && I.P.mine), key = [home, mine, COURSE.id].join("|");
  if (mkRowEl.dataset.key !== key) {
    mkRowEl.dataset.key = key; mkRowEl.replaceChildren();
    const add = (cls, en, he, go) => { const b = mkNode("button", "mk-house-btn " + cls); b.type = "button"; setBilingual(b, en, he); b.addEventListener("click", () => { if (mk.busy || mk.scene) return; try { unlockSpeech(); } catch {} go(); }); mkRowEl.append(b); };
    add("mk-out-btn", "🚪 Exit", "🚪 יְצִיאָה", mkGoOut);
    if (home) { add("", "🪑 Put down", "🪑 לָשִׂים", mkPutDownOpen); add("", "🏠 My home", "🏠 הַבַּיִת שֶׁלִּי", mkMyHomeOpen); }
    if (mine) { add("mk-rest-btn", "📋 My restaurant", "📋 הַמִּסְעָדָה שֶׁלִּי", mkRestPanel); add("mk-rest-btn", "▶️ Open", "▶️ פּוֹתְחִים", mkRestServe); }
  }
  if (mkv.bar && mkv.bar.parentNode !== mkRowEl) mkRowEl.append(mkv.bar); // (a guest's nice words)
  mkRowEl.hidden = false;
}
function mkGoOut() { mk.goal = null; mk.me.path = []; mk.me.then = null; mkIndoorLeave(); }
{
  const mkTickBeforeRow = mkTick;
  mkTick = function (dt) { mkTickBeforeRow(dt); try { mkIndoorBar(); } catch (error) { reportProblem(error, "market way out"); } };
}
