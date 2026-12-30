// market-hand.js — MARKET TRADERS: 👆 THE POINTING HAND (2026-12-30e). Written by Claude.
// Daniel: "maybe you could use little hands as pointers for what they need to click on at any time until they complete
// the missions, like the nav button and the item in the shop and maybe what to say if they don't click anything for a
// few seconds. Anything that they should click on and that they don't click on for a few seconds."
//
// • Nothing was tapped for a few seconds → a little hand points at the ONE thing to tap next.
// • mkHandTarget() decides what that is: a panel (mkHandPanel), a talk (mkHandScene) or the map (mkHandMap).
//   It gives { el } (something on the page) or { x, y } (a place on the map, in map units), and wait = seconds.
// • An answer to choose ("How much is it?") waits longer, so there is time to read and think first.
// • It goes away with any tap, and it never shows while I walk, while they talk, or under another window.
// • It only shows while there are missions: all done, hidden with ✕, or a country without missions = no hand.
// • The word questions (quiz.js) get no hand: it would give the answer away, and Auto would think I know the word.
// Loaded last. How buttons are marked: mkActions({ ok }) = the right sentence, ({ hand: "name" }) = a special button.

const MK_HAND = { wait: 4, next: 2, answer: 8, leave: 10, every: 0.25 }; // (seconds; next = the hand was just followed)

const mkHand = { el: null, key: "", since: 0, show: null, followed: false, tried: false, look: 0, paths: new Map() };

// ---------- Finding things on the page ----------

function mkHandSeen(e) { return Boolean(e && !e.disabled && e.getClientRects().length && e.getBoundingClientRect().width > 1); }
function mkHandFind(root, sel) { return [...(root ? root.querySelectorAll(sel) : [])].find(mkHandSeen) || null; }
function mkHandAct(sel) { return mkHandFind(document.getElementById("mk-actions"), sel); }
function mkHandCard(test) { return [...document.querySelectorAll("#mk-goods .mk-good")].find((c) => mkHandSeen(c) && !c.classList.contains("mk-off") && test(c.dataset.id, c)) || null; }
function mkHandTab(mode) { const b = mkHandFind(document.getElementById("mk-tabs"), `[data-mode="${mode}"]`); return b && !b.classList.contains("on") ? b : null; }
const mkHandTo = (el, wait) => (el ? { el, wait: wait || MK_HAND.wait } : null);

// Are there missions to help with? { m, v } (the mission and what its card says), or null.
function mkHandMission() {
  const s = mkSave();
  if (!mkMisList().length) return null;
  if (!s.welcomed) return { m: null, v: null }; // (the very first minute: who am I, the welcome)
  const m = mkMission();
  if (!m || s.mission.hide) return null;
  return { m, v: mkMisView(m) };
}

// ---------- What should be tapped now? ----------

function mkHandTarget() {
  if (!mk.on || !mk.zone || mkMisCheer || document.querySelector(".mk-reward") || !document.getElementById("mk-cover").hidden) return null;
  const now = mkHandMission();
  if (!now) return null;
  const panel = document.getElementById("mk-panel");
  if (!panel.hidden) return mkHandPanel(panel, now);
  if (mk.scene) return mkHandScene(mk.scene, now);
  if (mk.busy || mk.home || !now.m) return null;
  return mkHandMap(now);
}

// ----- A panel (the windows in the middle) -----
function mkHandPanel(panel, { m, v }) {
  const find = (sel) => mkHandFind(panel, sel), close = mkHandTo(find("#mk-panel-close"), MK_HAND.leave);
  if (panel.classList.contains("mk-first")) { // (who am I? first a name, then ✅)
    const name = find(".mk-maker-input");
    return mkHandTo(name && !name.value.trim() ? name : find(".mk-maker-done"));
  }
  if (find(".mk-welcome-line") || find(".mk-mis-ask")) return mkHandTo(find(".mk-good-act")) || close;
  if (!m) return close;
  const bus = find(".mk-travel");
  if (bus) {
    const to = mk.nav && mk.nav.zone !== mk.zone.id ? mk.nav.zone : mkHandZone(m, v), row = to !== mk.zone.id && find(`.mk-travel[data-zone="${to}"]:not(.mk-poor)`);
    return mkHandTo(row) || close;
  }
  if (find(".mk-guide-idea")) { // (🧭: the mission is the first row, then the ideas. "👤 Renew" costs money: not while saving)
    const go = [...panel.querySelectorAll(".mk-guide-idea .mk-chipbtn.on")].filter(mkHandSeen);
    return mkHandTo(go.find((b) => !b.textContent.includes("👤")) || go[0]) || close;
  }
  if (find('[data-hand="take"]') && m.kind === "order") return mkHandTo(v && v.key === "take" ? find('[data-hand="take"]') : find("#mk-panel-close")); // (📋 one order is enough: then ✕)
  if ((m.kind === "rent" || m.kind === "sale") && find(".mk-estate-name") && !mkOwn()[m.what || "shop"]) return mkHandTo(find(".mk-maker-done") || find(".mk-panel-body .mk-btn")) || close;
  return close;
}
// Which part of the world is the mission in? (for the bus)
function mkHandZone(m, v) {
  if (v && v.zone) return v.zone;
  if (v && v.key === "give") { const task = m.kind === "order" && mkSave().tasks.find((t) => mkCount(t.item) >= t.n); return m.kind === "bring" ? mkMisZone(m.to) : task ? mkMisZone(task.by) : "market"; }
  if (v && (v.key === "gate" || v.key === "find" || v.key === "save" || v.key === "goods")) return mk.zone.id;
  return "market";
}

// ----- A talk (a shop, a restaurant, work, my stall) -----
function mkHandScene(sc, now) {
  if (!now.m) return null;
  if (!document.getElementById("mk-picker").hidden) return mkHandTo(document.getElementById("mk-pick-say"));
  if (!document.getElementById("mk-wallet").hidden) return mkHandPay(sc);
  const ok = mkHandAct("[data-ok]");
  if (ok) return mkHandTo(ok, MK_HAND.answer);
  const kinds = { trader: mkHandTrader, food: mkHandFood, salon: mkHandSalon, clothes: mkHandClothes, work: mkHandWork, mine: mkHandStall };
  const mine = kinds[sc.kind] ? kinds[sc.kind](sc, now) : undefined;
  if (mine === null) return null; // (nothing to tap right now)
  const next = mine || mkHandTo(mkHandAct(".mk-good-act"));
  if (next) { if (next.wait !== MK_HAND.leave) sc.handUsed = true; return next; }
  return mkHandBye(sc);
}
// Nothing (more) to do here: 👋 Bye, or the ✕. (Soon when I did here what I came for; I'm only looking around = much later.)
function mkHandBye(sc) {
  const list = [...document.querySelectorAll("#mk-actions button")].filter(mkHandSeen);
  if (!list.length) return null; // (they are still talking)
  return mkHandTo(list.length === 1 ? list[0] : document.getElementById("mk-scene-back"), sc.handUsed ? MK_HAND.wait : MK_HAND.leave);
}
// Paying: the biggest coin or note that still fits, then 💵 Pay. (No small ones left: the smallest that is enough.)
function mkHandPay(sc) {
  const left = sc.toPay - sc.onCounter;
  if (left <= 0) return mkHandTo(mkHandAct(".mk-good-act"));
  if (mkSave().money < sc.toPay) return mkHandTo(mkHandFind(document.getElementById("mk-actions"), ".mk-quiet:last-child")); // (not enough: no, thanks)
  const coins = [...document.querySelectorAll("#mk-wallet-coins button")].filter(mkHandSeen).sort((a, b) => a.dataset.v - b.dataset.v);
  return mkHandTo(coins.filter((c) => Number(c.dataset.v) <= left).pop() || coins[0]);
}

// What I should buy / sell at this trader now (an item, or null).
function mkHandBuys(person) { return mkTraderGoods().find((it) => mkWantNow(it.id) > 0 && !mkOutOf(person, it) && mkSave().money >= mkStartPrice(person, it).ask) || null; }
function mkHandSells(person, { m, v }) {
  const have = mkNeedsOf(person).filter((n) => n.have > 0 && n.left < MK_SUP.cap - 1);
  const mine = have.find((n) => mkMisGives(person.id, n.item.id));
  if (mine) return mine.item;
  // (saving money: sell anything they need that I have, best paid first; never what an order is waiting for)
  if (!v || v.key !== "save") return null;
  const free = have.filter((n) => n.item.id !== m.item && !mkSave().lock[n.item.id] && !mkSave().tasks.some((t) => t.item === n.item.id)).sort((a, b) => mkSupplyPay(person, b.item) - mkSupplyPay(person, a.item))[0];
  return free ? free.item : null;
}
function mkHandTrader(sc, now) {
  if (sc.step !== "browse" || sc.mode === "ticket") return undefined;
  const buy = mkHandBuys(sc.person), sell = mkHandSells(sc.person, now);
  if (sc.mode === "start") {
    const wide = mkHandAct(".mk-wide-act"); // (an order to hand over, or a new request)
    if (wide && (now.m.kind === "order" || mkSave().tasks.some((t) => t.by === sc.person.id))) return mkHandTo(wide);
    return mkHandTo(sell ? mkHandAct(".mk-choose-sell") : buy ? mkHandAct(".mk-choose-buy") : null) || mkHandTo(mkHandAct(".mk-quiet"), sc.handUsed ? MK_HAND.wait : MK_HAND.leave);
  }
  const good = mkHandAct(".mk-good-act");
  if (good) return mkHandTo(good); // (a price to agree to, how many…)
  const cardOf = (it) => it && mkHandTo(mkHandCard((id) => id === it.id));
  if (sc.mode === "buy") return cardOf(buy) || mkHandTo(sell && mkHandTab("sell")) || undefined;
  if (sc.mode === "sell") return cardOf(sell) || mkHandTo(buy && mkHandTab("buy")) || undefined;
  return mkHandTo(sell ? mkHandTab("sell") : buy ? mkHandTab("buy") : null) || undefined;
}

// 🍽️ A restaurant: a job for the mission, or to earn money; a dish when I'm hungry or one is free.
function mkHandFood(sc, { m, v }) {
  const body = mkBody(), work = (m.kind === "job" && !(mkSave().stats.shifts > 0)) || Boolean(v && v.key === "save"), eat = mkFoodFree(sc) || body.food < (work ? MK.starving : MK.hungry);
  if (["interview", "cooking", "eating"].includes(sc.step)) return undefined;
  if (mkHandAct(".mk-good-act")) return undefined;
  if (eat) {
    if (sc.step === "jobs") return mkHandTo(mkHandTab("menu"));
    if (sc.step === "menu" || sc.step === "ate") { const dish = mkHandCard((id) => { const d = sc.place.menu.map((x) => mkFoodDish(sc.place, x)).find((x) => x.id === id); return d && (mkFoodFree(sc) || d.price <= mkSave().money); }); if (dish) return mkHandTo(dish); }
    return undefined;
  }
  if (!work) return undefined;
  if (sc.step !== "jobs") return mkHandTo(mkHandTab("work")) || undefined;
  return mkHandTo(mkHandCard((id) => { const j = mkJob(id); return j && !mkJobLock(j) && !j.neat; }));
}
// 💈 The barber: any haircut I can pay for.
function mkHandSalon(sc, { v }) {
  if (sc.step !== "pick" && sc.step !== undefined) return undefined;
  return mkMessy() && (!v || v.key !== "save") ? mkHandTo(mkHandCard(() => true)) || undefined : undefined;
}
// 👕 The clothes shop: a new top (that's what takes the old rags off), or a wash.
function mkHandClothes(sc, { v }) {
  if (sc.step === "bargain" && sc.ask > mkSave().money) return mkHandTo(mkHandAct('[data-hand="offer"]')); // (too dear for me: bargain)
  if (sc.step !== "browse") return undefined;
  const b = mkBody();
  if (b.wear.old && (!v || v.key !== "save")) {
    if (sc.tab !== "top") return mkHandTo(mkHandTab("top"));
    const can = new Set(mkClothPieces().filter((p) => p.tab === "top" && mkLocal(p.price) * MK_CLOTH_BARGAIN.ask <= mkSave().money).map((p) => p.id));
    return mkHandTo(mkHandCard((id) => can.has(id))) || mkHandTo(mkHandCard(() => true)) || undefined;
  }
  return (mkNeatProblems().dirty && mkHandTo(mkHandAct('[data-hand="wash"]'))) || undefined;
}
// 💼 A shift: the plate the chef asked for, the dish they ordered, the coin that fits… (slowly: it's an exercise)
function mkHandWork(sc) {
  const good = () => mkHandTo(mkHandAct(".mk-good-act")), slow = (el) => mkHandTo(el, MK_HAND.answer), reset = () => slow(mkHandAct('[data-hand="reset"]'));
  const pick = (order) => { // (cards that are switched on and off: what is missing, what shouldn't be there)
    const want = new Set(order.map((d) => d.id)), card = mkHandCard((id) => want.has(id) !== sc.picked.has(id));
    return card ? slow(card) : good();
  };
  switch (sc.step) {
    case "dish": {
      const given = sc.given || {}, need = sc.want.find(({ w, n }) => (given[w.id] || 0) < n);
      if (Object.keys(given).some((id) => given[id] > ((sc.want.find(({ w }) => w.id === id) || {}).n || 0))) return reset();
      return need ? slow(mkHandCard((id) => id === need.w.id)) : good();
    }
    case "order": return pick(sc.order);
    case "give": return pick(sc.drop.order);
    case "pack": { const d = sc.drops[sc.packed]; return d ? slow(mkHandCard((id) => id === d.h.id)) : null; }
    case "cook": return slow(mkHandCard((id) => sc.recipe.includes(id) && !sc.inPan.includes(id)));
    case "who": return slow(mkHandCard((id) => id === sc.trouble.who));
    case "change": {
      const left = sc.paidWith - sc.total - sc.given;
      if (left < 0) return reset();
      if (!left) return good();
      const cards = [...document.querySelectorAll("#mk-goods .mk-good")].filter((c) => mkHandSeen(c) && Number(c.dataset.id) <= left).sort((a, b) => a.dataset.id - b.dataset.id);
      return slow(cards.pop());
    }
    case "end": sc.handUsed = true; return mkWork().meal === sc.place.id ? good() : mkHandBye(sc);
  }
  return good();
}
// 🏪 My own stall: put things on it, open, and serve the customers.
function mkHandStall(sc, { m }) {
  if (m.kind === "sale" && mkSave().mission.n >= m.n) { sc.handUsed = true; return mkHandAct(".mk-good-act") ? undefined : mkHandBye(sc); } // (sold! close the stall: "Well done!" waits outside)
  if (sc.mode !== "arrange" && !mkDisplayItems().length && !mkMisGoods()) return mkHandTo(document.getElementById("mk-scene-back")); // (nothing left to sell)
  if (sc.mode === "arrange") {
    if (mkDisplayItems().length) return mkHandTo(mkHandAct(".mk-good-act"));
    return mkMisGoods() ? mkHandTo(mkHandAct('[data-hand="arrange"]')) : mkHandTo(document.getElementById("mk-scene-back"));
  }
  if (sc.step === "want" && sc.want) {
    const card = sc.want.have && mkHandCard((id) => mkWantMatches(sc.want, mkItem(id)));
    return mkHandTo(card || mkHandAct('[data-hand="none"]'), MK_HAND.answer);
  }
  if (sc.step === "waiting" && !mkDisplayItems().length) return mkHandTo(mkHandTab("arrange"));
  return mkHandTo(mkHandAct(".mk-good-act")); // (a price they offer; or nothing: the next customer is on the way)
}

// ----- The map -----
function mkHandMap({ m, v }) {
  if (mk.me.path.length || mk.goal || mk.me.moving) return null; // (on my way)
  const shift = mk.dshift || mk.wshift, I = mkIndoorHere();
  if (shift) return mkHandShift(shift, I);
  if (I) { // inside: the person who works here, or the way out
    const need = { barber: m.kind === "hair" || v.key === "hair", clothes: m.kind === "clothes" || v.key === "old" || v.key === "wash", food: m.kind === "job" || v.key === "save" }[I.kind];
    if (!need || (v.key === "save" && I.kind !== "food")) return mkHandTo(document.querySelector(".mk-out-btn"));
    const who = { x: I.keeper.x * MK.tile, y: (I.keeper.y - 0.55) * MK.tile, wait: MK_HAND.wait }, p = mkHandOnScreen(who);
    if (mkHandHit(p.x, p.y, mkCanvas)) return who; // (off the screen or behind the card: the card's 🧭 walks there too)
  }
  return mkHandTo(mkMisEl && mkHandFind(mkMisEl, ".mk-mis-nav"));
}
// On a shift: the house, the table, the kitchen, the owner; or the door that leads there.
function mkHandShift(sc, I) {
  const T = sc === mk.dshift ? mkDeliverTarget(sc) : mkWaiterTarget(sc);
  if (!T || sc.wstep === "cooking") return null;
  if (T.zone === mk.zone.id) return mkHandGround(T.x, T.y);
  if (I) return mkHandTo(document.querySelector(".mk-out-btn"));
  const door = mk.zone.points.find((p) => p.kind === "exit" && p.to === T.zone) || mk.zone.points.find((p) => p.kind === "food" && p.place === sc.place.id);
  return door ? mkHandGround(door.x, door.y) : null;
}
// A square of the map; too far to see = the last square of the way there that is on the screen.
function mkHandGround(x, y) {
  const t = MK.tile, spot = ([sx, sy]) => ({ x: (sx + 0.5) * t, y: (sy + 0.5) * t, wait: MK_HAND.wait }), free = (sq) => { const p = mkHandOnScreen(spot(sq)); return p.x > 24 && p.x < innerWidth - 44 && p.y > 24 && p.y < innerHeight - 24 && mkHandHit(p.x, p.y, mkCanvas); }; // (room for the hand itself)
  if (free([x, y])) return spot([x, y]);
  const me = [Math.floor(mk.me.x / t), Math.floor(mk.me.y / t)], key = [mk.zone.id, me, x, y].join();
  if (!mkHand.paths.has(key)) { mkHand.paths.clear(); mkHand.paths.set(key, mkPath(mk.zone, me, [x, y]) || []); }
  const way = [...mkHand.paths.get(key)].reverse().find(free);
  return way ? spot(way) : null;
}

// ---------- Drawing it ----------

function mkHandOnScreen(p) { const r = mkCanvas.getBoundingClientRect(), k = mk.cam.s / mk.cam.dpr; return { x: r.left + (p.x - mk.cam.x) * k, y: r.top + (p.y - mk.cam.y) * k }; }
// Would a finger at (x, y) touch el?
function mkHandHit(x, y, el) { const top = document.elementFromPoint(x, y); return Boolean(top && (top === el || el.contains(top))); }

function mkHandHide() { mkHand.show = null; if (mkHand.el) mkHand.el.hidden = true; }
function mkHandRest(followed) { mkHand.since = performance.now(); mkHand.followed = Boolean(followed); mkHandHide(); }

// Put the hand on it: from below (👆), from the right inside a wide button (👈), or from above at the bottom of the screen (👇).
function mkHandPlace(target) {
  if (!mkHand.el) { mkHand.el = mkNode("div", "mk-hand"); mkHand.el.setAttribute("aria-hidden", "true"); mkHand.el.append(mkNode("i"), mkNode("span")); document.body.append(mkHand.el); }
  const el = mkHand.el;
  let x, y, way = "up";
  if (target.el) {
    // (never on the words: under them, beside them, or, on a shelf, from above: the name is under the picture)
    const r = target.el.getBoundingClientRect();
    x = r.left + r.width / 2; y = r.height > 90 ? r.top + r.height * 0.82 : r.bottom - Math.min(10, r.height * 0.25);
    if (r.width > 170 && r.height < 90) { way = "side"; x = r.right - 58; y = r.top + r.height / 2; }
    else if (target.el.classList.contains("mk-good")) { way = "down"; y = r.top + 16; }
  } else ({ x, y } = mkHandOnScreen(target));
  if (way !== "side") x = Math.min(x, innerWidth - 38);
  if (way === "up" && y > innerHeight - 46) { way = "down"; if (target.el) y = target.el.getBoundingClientRect().top + 6; }
  if (el.dataset.way !== way) { el.dataset.way = way; el.lastChild.textContent = { up: "👆", side: "👈", down: "👇" }[way]; }
  el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  el.hidden = false;
}

function mkHandLook() {
  const H = mkHand, now = performance.now(), T = mkHandTarget(), sc = mk.scene;
  const same = T && H.last && (T.el ? T.el === H.last.el : !H.last.el && Math.hypot(T.x - H.last.x, T.y - H.last.y) < 2);
  if (!same) { const quick = H.followed; mkHandRest(quick); H.tried = false; }
  H.last = T;
  if (!T) return;
  if (sc && sc.talkUntil > H.since) H.since = Math.min(now, sc.talkUntil); // (they are still talking: listen first)
  const wait = T.wait === MK_HAND.wait && H.followed ? MK_HAND.next : T.wait, due = now - H.since >= wait * 1000;
  // is it really there to tap? (another window over it: wait; further along the shelf: slide it into view)
  if (T.el) {
    const r = T.el.getBoundingClientRect(), half = T.el.classList.contains("mk-good") && !H.tried && (r.left < 0 || r.right > innerWidth); // (half of it past the edge)
    if (half || !mkHandHit(r.left + r.width / 2, r.top + r.height / 2, T.el)) {
      const box = T.el.closest("#mk-scene, #mk-panel"), top = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
      if (!box || (top && !box.contains(top))) { mkHandRest(); return; }
      if (!due) return;
      if (H.tried) { mkHandHide(); return; }
      H.tried = true; T.el.scrollIntoView({ block: "nearest", inline: "center" });
      return;
    }
  } else { const p = mkHandOnScreen(T); if (!mkHandHit(p.x, p.y, mkCanvas)) { mkHandRest(); return; } }
  if (due) H.show = T;
}

// Any tap or key: the hand goes away. (On the thing it pointed at: the next one comes a little sooner.)
for (const kind of ["pointerdown", "keydown", "wheel"]) window.addEventListener(kind, (event) => {
  if (!mk.on) return;
  const T = mkHand.show;
  let followed = false;
  if (T && kind === "pointerdown") {
    if (T.el) followed = T.el.contains(event.target);
    else { const p = mkHandOnScreen(T); followed = Math.hypot(event.clientX - p.x, event.clientY - p.y) < 60; }
  }
  mkHandRest(followed);
}, { capture: true, passive: true });

{
  const mkTickBeforeHand = mkTick;
  mkTick = function (dt) {
    mkTickBeforeHand(dt);
    try {
      mkHand.look += dt;
      if (mkHand.look >= MK_HAND.every) { mkHand.look = 0; mkHandLook(); }
      if (!mkHand.show) return;
      if (mkHand.show.el ? !mkHandSeen(mkHand.show.el) : mk.scene || mk.busy) mkHandRest(); // (it's gone already)
      else mkHandPlace(mkHand.show);
    } catch (error) { mkHandHide(); reportProblem(error, "market hand"); }
  };
  const mkLeaveBeforeHand = mkLeave;
  mkLeave = function (...args) { mkHandRest(); return mkLeaveBeforeHand(...args); };
}
