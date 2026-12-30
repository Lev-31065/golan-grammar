// market-trade.js — MARKET TRADERS: CLEARER TRADERS (2026-12-29c). Written by Claude.
// A Hebrew teacher's advice: "make clearer what each trader needs and where to get it", and less to read.
// Daniel: "probably you should click buy sell … at first when you click on the shop as well as being able to change it
// with the buttons later".
//
// 1. THE FIRST SCREEN at a shop: two big buttons with pictures, 🛍️ Buy and 💰 Sell. (A favor they want to ask, or an
//    order I have for them = one more button on top. Before, it jumped in by itself after two seconds.)
// 2. WHERE TO GET IT: a picture and buttons (a trader's face, a tree 🌳, ✨) that take me there, not a sentence.
// 3. ON THE MAP: a trader near me shows a picture of what they need most (a green ring = I have it in my bag).
// 4. What I buy flies into a 🎒 (market-reward.js), like the things I find.
// Loaded after market-reward.js; it wraps functions of market-game.js, market-supply.js and market-life.js.

const MK_TRADE = {
  near: 5.5,        // how close (in squares) a trader has to be to show a picture of what they need
  low: 0.6,         // they show it when they have less than this part of a full stock
  pics: 3,          // how many little pictures are on the Buy and Sell buttons
  rows: 2,          // 💰 Sell: for how many missing things it shows where to get them
  places: 3,        // how many places for each thing
};

// ---------- 1. The first screen ----------

// The things they need, the most wanted first: [{ item, left, have }].
function mkNeedsOf(person) {
  return mkSupplyOf(person.id).map((n) => mkItem(n.id)).filter(Boolean)
    .map((item) => ({ item, left: mkStockLeft(person.id, item.id), have: mkCount(item.id) }))
    .sort((a, b) => a.left - b.left);
}
function mkCanSellTo(person) { return Boolean((person.buys && person.buys.length) || mkSupplyOf(person.id).length); }

function mkStartMode() {
  const sc = mk.scene, person = sc.person, more = sc.special;
  mkGoods([], () => {});
  mkHintIn("", "");
  // pictures on the buttons: what they sell; what they need (✅ = I have it, and those come first)
  const sells = mkTraderGoods().filter((it) => !mkOutOf(person, it)).slice(0, MK_TRADE.pics);
  const needs = mkNeedsOf(person).filter((n) => n.left < MK_SUP.cap - 1).sort((a, b) => mkMisGives(person.id, b.item.id) - mkMisGives(person.id, a.item.id) || (b.have > 0) - (a.have > 0)).slice(0, MK_TRADE.pics);
  const box = mkActions([
    ...(more ? [{ english: more.en, hebrew: more.he, cls: "mk-good-act mk-wide-act", go: () => { sc.special = null; mkTabsShow(true); more.go(); } }] : []),
    { english: "Buy", hebrew: "קוֹנִים", cls: "mk-choose mk-choose-buy", go: () => mkTraderMode("buy") },
    ...(mkCanSellTo(person) ? [{ english: "Sell", hebrew: "מוֹכְרִים", cls: "mk-choose mk-choose-sell", go: () => mkTraderMode("sell") }] : []),
    { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene() },
    { english: "💬 Chat", hebrew: "💬 שִׂיחָה", cls: "mk-quiet", go: () => mkTraderMode("chat") },
  ]);
  box.classList.add("mk-start");
  const dress = (cls, icon, list) => {
    const b = box.querySelector(cls);
    if (!b) return;
    b.prepend(mkNode("span", "mk-choose-icon", icon));
    const row = mkNode("span", "mk-choose-pics");
    for (const [item, have] of list) {
      const one = mkNode("span", "mk-choose-pic" + (have ? " have" : ""));
      one.append(mkItemPic(item, "mk-choose-img"));
      row.append(one);
    }
    b.append(row);
  };
  dress(".mk-choose-buy", "🛍️", sells.map((it) => [it, false]));
  dress(".mk-choose-sell", "💰", needs.map((n) => [n.item, n.have > 0]));
  if (more && more.item) box.querySelector(".mk-wide-act").prepend(mkItemPic(more.item, "mk-wide-pic"));
}
// The small buttons on top (Buy, Sell, Chat): hidden while the two big ones are there.
function mkTabsShow(on) { document.getElementById("mk-tabs").classList.toggle("mk-gone", !on); }

{
  const mkTraderModeBeforeTrade = mkTraderMode;
  mkTraderMode = function (mode) {
    const sc = mk.scene;
    if (!sc || !sc.person) return;
    // (nothing to choose from? straight to the things they sell)
    if (mode === "start" && !sc.special && !mkCanSellTo(sc.person)) mode = "buy";
    if (mode !== "start") {
      mkTabsShow(true);
      mkTraderModeBeforeTrade(mode);
      if (mode === "sell" && mk.scene === sc && sc.mode === "sell") {
        const missing = mkNeedsOf(sc.person).filter((n) => !n.have && n.left < MK_SUP.cap * 0.75 && mkPlacesOf(n.item, sc.person.id).length).slice(0, MK_TRADE.rows).map((n) => n.item);
        if (missing.length) mkShowSources(missing, sc.person.id);
      }
      return;
    }
    sc.mode = "start"; sc.step = "browse"; sc.item = null; sc.craft = null; sc.qty = 0; sc.supply = null;
    document.getElementById("mk-picker").hidden = true;
    document.getElementById("mk-wallet").hidden = true;
    mkTabsShow(false);
    mkList(null);
    mkStartMode();
  };
  // (every other screen starts clean: no big buttons, no list of places)
  const mkActionsBeforeTrade = mkActions;
  mkActions = function (list) { document.getElementById("mk-actions").classList.remove("mk-start"); return mkActionsBeforeTrade(list); };
  const mkListBeforeTrade = mkList;
  mkList = function (fill) { const box = mkListBeforeTrade(fill); if (box) box.classList.remove("mk-sources"); return box; };
  const mkOpenSceneShellBeforeTrade = mkOpenSceneShell;
  mkOpenSceneShell = function (...args) { mkTabsShow(true); return mkOpenSceneShellBeforeTrade(...args); };
  // (a thing I have was tapped: the list of places goes away)
  const mkAskPriceBeforeTrade = mkAskPrice;
  mkAskPrice = function (...args) { mkList(null); return mkAskPriceBeforeTrade(...args); };
  const mkOfferSupplyBeforeTrade = mkOfferSupply;
  mkOfferSupply = function (item) { mkList(null); return mkOfferSupplyBeforeTrade(item); };
  const mkOfferToTraderBeforeTrade = mkOfferToTrader;
  mkOfferToTrader = function (...args) { mkList(null); return mkOfferToTraderBeforeTrade(...args); };
}

// ---------- 2. Where to get it ----------

// Everywhere a thing can be had, the nearest first:
//   { kind: "shop", zone, id, person } · { kind: "tree", zone, id: "@gather:…", tool } · { kind: "find", zone, area }
function mkPlacesOf(item, notShop) {
  const out = [], t = MK.tile;
  const far = (zid, p) => (zid === mk.zone.id && p ? Math.hypot((p.x + 0.5) * t - mk.me.x, (p.y + 0.5) * t - mk.me.y) / t : 1000 + mkZoneList().indexOf(zid));
  const zoneOf = (area) => (mkZoneList().includes(area) ? area : "market"); // (an area of the big map: the shuk's streets…)
  for (const p of mkPeople().traders || []) {
    if (p.id === notShop || p.id === "gate" || !(item.sold || []).includes(p.id) || !mkWhereIs(p.id)) continue;
    const zone = zoneOf(mkWhereIs(p.id));
    const at = mkNavPoint(zone === mk.zone.id ? mk.zone : mkZoneData(zone), p.id);
    if (at) out.push({ kind: "shop", zone, id: p.id, person: p, d: far(zone, at) + (mkOutOf(p, item) ? 500 : 0) });
  }
  let tree = null;
  for (const zid of mkZoneList()) {
    const z = zid === mk.zone.id ? mk.zone : mkZoneData(zid);
    for (const p of z.points) {
      const g = p.kind === "gather" && MK_GATHER[p.res];
      if (!g || (typeof g.yields === "object" ? g.yields[mk.country] : g.yields) !== item.id) continue;
      const d = far(zid, p) + (mkGatherState(p).ready ? 0 : 300);
      if (!tree || d < tree.d) tree = { kind: "tree", zone: zid, id: "@gather:" + p.gid, tool: g.tool, fruit: g.fruit, d };
    }
  }
  if (tree) out.push(tree);
  const area = (item.found || []).find((a) => zoneOf(a) === mk.zone.id) || (item.found || [])[0];
  if (area && !item.cash) out.push({ kind: "find", zone: zoneOf(area), area, d: zoneOf(area) === mk.zone.id ? 60 : 1100 });
  return out.sort((a, b) => a.d - b.d);
}
function mkGoToPlace(place) {
  mkCloseScene(true);
  playSound("tick", 0.6);
  if (place.kind !== "find") { mkGuideGo(place.zone, place.id); return; }
  if (place.zone === mk.zone.id) mkHint("✨ Walk around and look for it!", "✨ מְטַיְּלִים וּמְחַפְּשִׂים!");
  else mkBusTo(place.zone);
}
// A round picture of a trader's face.
function mkFacePic(person, px = 34) {
  const c = mkNode("canvas", "mk-src-face");
  c.width = c.height = px * 2;
  try { mkDrawPortrait(c.getContext("2d"), px, px * 0.98, px * 0.5, person.look, "happy"); } catch (error) { reportProblem(error, "market face"); }
  return c;
}
// The rows: a picture of the thing → buttons to the places where I can get it.
function mkShowSources(items, notShop) {
  const box = mkList((list) => {
    const h = mkNode("p", "mk-src-head");
    setBilingual(h, "🧭 Where to get it:", "🧭 אֵיפֹה מַשִּׂיגִים:");
    list.append(h);
    for (const item of items) {
      const row = mkNode("div", "mk-src-row"), what = mkNode("div", "mk-src-what"), ways = mkNode("div", "mk-src-ways");
      what.append(mkItemPic(item, "mk-src-pic"), mkTwo(mkNode("span", "mk-src-name"), { t: item.t, n: item.n }));
      const places = mkPlacesOf(item, notShop).slice(0, MK_TRADE.places);
      for (const place of places) {
        const b = mkNode("button", "mk-src");
        b.type = "button";
        const name = mkNode("span", "mk-src-name");
        if (place.kind === "shop") { b.append(mkFacePic(place.person)); mkTwo(name, { t: place.person.name[0], n: place.person.name[1] || place.person.name[0] }); }
        else if (place.kind === "tree") { b.append(mkNode("span", "mk-src-icon", place.tool === "axe" ? "🪓" : place.fruit ? "🌳" : "🧺")); if (place.fruit || place.tool === "axe") setBilingual(name, "Tree", "עֵץ"); else setBilingual(name, "Gather", "אוֹסְפִים"); }
        else { b.append(mkNode("span", "mk-src-icon", "✨")); setBilingual(name, "Find it", "מְחַפְּשִׂים"); }
        b.append(name, mkNode("span", "mk-src-go", place.zone === mk.zone.id ? "🧭" : "🚌"));
        b.addEventListener("click", () => mkGoToPlace(place));
        ways.append(b);
      }
      if (!places.length) { const p = mkNode("span", "mk-src-name"); setBilingual(p, "Ask around!", "שׁוֹאֲלִים אֲנָשִׁים!"); ways.append(p); }
      row.append(what, ways);
      list.append(row);
    }
  });
  if (box) box.classList.add("mk-sources"); // (under the hint, over the Bye button: style.css)
}

// ---------- 3. A picture of what they need, over a trader near me ----------

const mkNeedImages = new Map(); // (each picture is loaded once: a new one every time would flicker)
function mkNeedImage(item) {
  if (!mkNeedImages.has(item.id)) mkNeedImages.set(item.id, mkFindPicture(item));
  return mkNeedImages.get(item.id);
}
let mkNeedPics = { at: -9, zone: "", list: [] };
function mkNeedPicsNow() {
  if (mkNeedPics.zone === mk.zone.id && Math.abs(mk.time - mkNeedPics.at) < 0.6) return mkNeedPics.list;
  const t = MK.tile, list = [];
  for (const p of mk.zone.points) {
    if (p.kind !== "trader" || mkMarkerOf(p)) continue;
    if (Math.hypot((p.x + 0.5) * t - mk.me.x, (p.y + 0.5) * t - mk.me.y) > MK_TRADE.near * t) continue;
    const needs = mkNeedsOf({ id: p.id });
    const need = needs.find((n) => n.have && n.left < MK_SUP.cap - 1) || needs.find((n) => n.left < MK_SUP.cap * MK_TRADE.low && mkPlacesOf(n.item, p.id).length);
    if (need) list.push({ p, have: need.have > 0, pic: mkNeedImage(need.item) });
  }
  mkNeedPics = { at: mk.time, zone: mk.zone.id, list };
  return list;
}
MK_OVER_EXTRAS.push((ctx) => {
  if (mk.home || mk.dshift) return; // (not at home, and not on a delivery: only the order counts there)
  const t = MK.tile;
  for (const { p, have, pic } of mkNeedPicsNow()) {
    if (!pic || (pic instanceof Image && !(pic.complete && pic.naturalWidth))) continue; // (still loading)
    const spot = mkTraderSpot(p), x = spot.x, y = spot.y - t * 1.42 + Math.sin(mk.time * 2.4 + p.x) * 2.5, r = t * 0.34;
    ctx.save();
    // a thought: three little circles from their head up to the picture
    ctx.fillStyle = "rgba(255,252,240,0.95)"; ctx.strokeStyle = have ? "#2e8b57" : "#b98a4a"; ctx.lineWidth = have ? 3.5 : 2;
    mkEllipse(ctx, x - r * 0.75, y + r * 1.25, t * 0.05, t * 0.05); ctx.fill();
    mkEllipse(ctx, x - r * 0.5, y + r * 0.98, t * 0.075, t * 0.075); ctx.fill();
    mkEllipse(ctx, x, y, r, r); ctx.fill(); ctx.stroke();
    ctx.drawImage(pic, x - r * 0.78, y - r * 0.78, r * 1.56, r * 1.56);
    if (have) {
      ctx.font = `${Math.round(t * 0.2)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("✅", x + r * 0.85, y - r * 0.7);
    }
    ctx.restore();
  }
});

// ---------- 4. What I buy goes into the backpack ----------

function mkFlyBought(item, n) {
  const main = mkSceneEl.querySelector(".mk-face-box");
  if (!main || !item || item.cat === "ticket") return;
  for (const old of mkSceneEl.querySelectorAll(".mk-popbag")) old.remove();
  const bag = mkNode("span", "mk-popbag", "🎒"); // (the 🎒 button is on the map: here one pops up for a moment)
  main.append(bag);
  const card = [...document.querySelectorAll("#mk-goods .mk-good")].find((c) => c.dataset.id === item.id);
  const r = main.getBoundingClientRect(), seen = card && mkMiddleOf(card);
  const from = seen && seen.x > r.left && seen.x < r.right ? seen : { x: r.left + r.width / 2, y: r.bottom - 60 };
  mkFlyTo(item, from, bag, { size: 90, text: `+${n}`, done: () => playSound("grab", 0.6) });
  setTimeout(() => bag.remove(), 2200);
}
{
  const mkBoughtBeforeTrade = mkBought;
  mkBought = function (person, paid) {
    const sc = mk.scene, item = sc && sc.kind === "trader" ? sc.item : null, n = (sc && sc.qty) || 1;
    mkBoughtBeforeTrade(person, paid);
    if (item && !sc.craft) mkFlyBought(item, n);
  };
}
