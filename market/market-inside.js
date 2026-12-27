// market-inside.js — MARKET TRADERS: WALKING INTO SHOPS (2026-12-24k). Written by Claude.
// Daniel 2026-12-24: "bring the haircut shop, clothes shop, and resturants further up so they are closer to the shuk.
// Make them better graphics and buldings that you actually walk into and find the people to talk to, sort of like the
// houses." (and before: "entering all houses should sort of "transport" to a different scene where you are inside a
// larger area … but more zoomed in, and you can still walk around")
//
// • Every shop's inside is a little place of its own (a zone, built here: zone id "in-<key>", key = barber, clothes or
//   a restaurant's id). Jerusalem: the shop fronts on the square under the shuk have an open doorway (market-map.js
//   mkmShukAlleys: an exit point with door: true, to = "in-<key>"); stepping into it takes you inside. Other countries:
//   tapping the shop's sign in town walks you there and in (market-needs.js / market-food.js call mkIndoorGo).
// • Inside (zoomed in ×MK_INDOOR.zoom): a floor, walls, furniture you walk around, and the person to talk to (with a
//   💬 over their head): tap them → you walk up to them and the old face-to-face scene opens (the barber's mirror, the
//   clothes shop, the restaurant's menu and 💼 Work tab). The door mat at the bottom takes you back out, right in front
//   of the shop. A restaurant also has its kitchen's pass (where a waiter brings orders: market-waiter.js) and tables.
// • The routes (market-world.js mkWalkRoute), the guide 🧭 and the ground lines know the way out of a shop and into
//   one, so a line inside points at the door. Pets come along. Other players in the same shop see you (same zone id).
// • The fronts outside are drawn here too (mkDrawShopFront: two floors of Jerusalem stone, the sign, arched windows
//   with awnings, lanterns and the open door in the middle), for market-salon.js and market-food.js.

const MK_INDOOR = { w: 13, h: 10, door: [6, 9], zoom: 1.12, fade: 0.45, see: [165, 40, 260, 40] };
// (see = how far past the walls the camera may look, in screen px: top, right, bottom, left)
const MK_GO_OUT = { he: "יְצִיאָה", es: "Salida", en: "Exit", de: "Ausgang" };

// ---------- Which shop is a zone? ----------

// "in-barber" → { key, kind: "barber" | "clothes" | "food", svc | place, P (a restaurant) } or null.
function mkIndoorOf(zoneId) {
  if (typeof zoneId !== "string" || zoneId.slice(0, 3) !== "in-") return null;
  const key = zoneId.slice(3);
  if (key === "barber" || key === "clothes") return { key, kind: key, svc: key };
  const P = typeof mkFoodPlace === "function" ? mkFoodPlace(key) : null;
  return P ? { key, kind: "food", place: key, P } : null;
}
// The place outside the shops (Jerusalem: the big place; other countries: the town).
// (a house: the place it stands in, market-rooms.js)
function mkIndoorOut(I) {
  if (I && I.kind === "house") return mkHouseZoneOf(I.est);
  return mk.country === "il" ? "market" : "town";
}
// The door mat's square in the room I'm in (a house has its own).
function mkIndoorDoor() { const I = mkIndoorHere(); return (I && I.door) || MK_INDOOR.door; }
function mkIndoorHere() { return mk.zone && mk.zone.indoor ? mk.zone.indoor : null; }
// The shop's name [learned language, the other one] and its icon.
function mkIndoorName(I) {
  if (I.kind === "food") return { name: I.P.name, icon: I.P.icon };
  const p = mkSalonPerson(I.svc);
  return { name: p.stall, icon: I.svc === "barber" ? "💈" : "👕" };
}
// Who works here (the person to talk to).
function mkIndoorKeeperLook(I) {
  if (I.kind === "food") return I.P.person.look;
  return mkSalonPerson(I.svc).look;
}

// ---------- Building a shop's inside ----------

// The colors of each kind of shop: the floor (checker / wood / terra), the walls.
function mkIndoorLook(I) {
  if (I.kind === "barber") return { floor: "checker", a: "#efe9dc", b: "#5b6770", wall: "#d6ece6", wall2: "#b9d9d0", low: "#8a5a36", top: "#4f3b2e" };
  if (I.kind === "clothes") return { floor: "wood", a: "#dcb88a", b: "#c79d6b", wall: "#f6e6ee", wall2: "#e9cfdc", low: "#9a7a62", top: "#4f3b2e" };
  const P = I.P;
  return { floor: "terra", a: "#dc9468", b: "#c97a50", wall: P.wall[0], wall2: P.wall[1], low: mkmMix(P.awning[0], "#5a3a22", 0.45), top: "#4f3b2e", P };
}

function mkmIndoor(c, zoneId) {
  const I = mkIndoorOf(zoneId) || { key: "barber", kind: "barber", svc: "barber" };
  const W = MK_INDOOR.w, H = MK_INDOOR.h, [dx, dy] = MK_INDOOR.door;
  const B = mkmBuilder(c, zoneId, W, H), z = B.z;
  z.theme = Object.assign({}, (MK_THEMES[c] || MK_THEMES.il).market, { over: null });
  z.indoor = { ...I, out: mkIndoorOut(), items: [], keeper: null, pass: null, tables: [], seats: [] };
  // the walls: the back wall (2 rows), the sides, the front with the door
  B.solid(0, 0, W, 2); B.solid(0, 0, 1, H); B.solid(W - 1, 0, 1, H); B.solid(0, H - 1, W, 1);
  B.open(dx, dy);
  B.point({ kind: "exit", door: true, indoor: true, to: z.indoor.out, x: dx, y: dy });
  B.noFind(0, 0, W, H);
  B.thing("inroom", 0, 0, W, H, { key: I.key });
  ({ barber: mkmIndoorBarber, clothes: mkmIndoorClothes, food: mkmIndoorFood })[I.kind](B, z.indoor);
  z.lamps = [[3.5, 2.6], [9.5, 2.6], [6.5, 6.2]];
  z.petSpots = [[2, 8]];
  z.neighbors = []; // (no street drawn beside the room: market-world.js mkNeighbors)
  return B.finish();
}
// A piece of furniture: solid squares + something drawn every frame (sorted with the people by its foot).
function mkmIndoorItem(B, I, f, x, y, w = 1, h = 1, more = {}) {
  if (!more.walk) B.solid(x, y, w, h);
  const it = { f, x, y, w, h, ...more };
  I.items.push(it);
  return it;
}
// 💈 The barber: two chairs in front of mirrors, the barber by the first one, a bench where someone waits.
function mkmIndoorBarber(B, I) {
  mkmIndoorItem(B, I, "chair", 3, 3, 1, 1, { cape: false });
  mkmIndoorItem(B, I, "chair", 8, 3, 1, 1, { cape: true });
  mkmIndoorItem(B, I, "bench", 1, 6, 2, 1, { sit: [1.5] });
  mkmIndoorItem(B, I, "magtable", 3, 6);
  mkmIndoorItem(B, I, "plant", 11, 4);
  mkmIndoorItem(B, I, "plant", 1, 8);
  mkmIndoorItem(B, I, "coats", 11, 7);
  mkmIndoorItem(B, I, "basin", 10, 2, 2, 1);
  I.keeper = { x: 4.55, y: 3.85, tile: [4, 3], stand: [4, 4], dir: "down" };
  B.solid(4, 3);
}
// 👕 The clothes shop: racks, a table with folded clothes, a fitting room, the counter (the shopkeeper behind it).
function mkmIndoorClothes(B, I) {
  mkmIndoorItem(B, I, "fitting", 1, 2, 2, 2);
  mkmIndoorItem(B, I, "rack", 2, 5, 3, 1, { colors: ["#e63946", "#f4a261", "#2a9d8f", "#264653", "#e9c46a", "#8338ec"] });
  mkmIndoorItem(B, I, "rack", 8, 6, 3, 1, { colors: ["#3a86ff", "#ffffff", "#ff006e", "#06d6a0", "#5b4b3a", "#ffbe0b"] });
  mkmIndoorItem(B, I, "mannequin", 4, 3, 1, 1, { color: "#d62828" });
  mkmIndoorItem(B, I, "stacks", 2, 8, 2, 1);
  mkmIndoorItem(B, I, "counter", 8, 3, 3, 1, { till: true });
  mkmIndoorItem(B, I, "plant", 11, 8);
  mkmIndoorItem(B, I, "mirror", 11, 5);
  I.keeper = { x: 9.5, y: 2.86, tile: [9, 2], stand: [9, 4], dir: "down", clip: 3.12 };
  B.solid(8, 2, 3, 1);
}
// 🍽️ A restaurant: the counter at the back (the owner behind it), the kitchen's pass in the wall (the cook in it, the
// bell on the counter), tables with people eating.
function mkmIndoorFood(B, I) {
  mkmIndoorItem(B, I, "counter", 4, 3, 7, 1, { bell: 9.5, food: true });
  for (const [x, y] of [[2, 6], [10, 6], [3, 8], [10, 8]]) { mkmIndoorItem(B, I, "table", x, y, 1, 1, { n: I.tables.length }); I.tables.push([x, y]); }
  mkmIndoorItem(B, I, "plant", 1, 3);
  mkmIndoorItem(B, I, "plant", 11, 3);
  I.keeper = { x: 5.5, y: 2.86, tile: [5, 2], stand: [5, 4], dir: "down", clip: 3.12 };
  I.pass = { x: 9, y: 4, box: [8, 2, 3, 2] }; // (where you stand at the kitchen's pass)
  I.cook = { x: 9.5, y: 1.62 };
  B.solid(4, 2, 7, 1);
  I.seats = I.tables.map(([x, y]) => [x + 1, y]); // (where a waiter stands at each table)
}
if (typeof MKM_KINDS !== "undefined") MKM_KINDS.inroom = { flat: true, draw: (ctx, th, R) => mkmIndoorRoom(ctx, th, R) };

if (typeof mkMakeZone === "function") {
  const mkMakeZoneBeforeIndoor = mkMakeZone;
  mkMakeZone = function (country, zoneId) {
    if (mkIndoorOf(zoneId)) return mkmIndoor(MK_THEMES[country] ? country : "il", zoneId);
    return mkMakeZoneBeforeIndoor(country, zoneId);
  };
}

// ---------- Going in and out ----------

const mkIndoorState = { fadeAt: -9 };

// Go into a shop (zoneId = "in-<key>"): appear just inside the door and take two steps in.
function mkIndoorEnter(zoneId) {
  if (!mkIndoorOf(zoneId) || mk.busy || mk.scene) return false;
  const goal = mk.goal;
  mkGoTo(zoneId, mk.zone.id);
  mkSave().zone = mkIndoorHere().out; // (closing the game inside: start again in the place outside)
  const [dx, dy] = mkIndoorDoor(), t = MK.tile;
  mk.me.x = (dx + 0.5) * t; mk.me.y = (dy - 0.5) * t; mk.me.dir = "up";
  mk.me.path = []; mk.me.then = null;
  mk.crossedAt = mk.time; mkIndoorState.fadeAt = mk.time;
  mkWalkTo(dx, dy - 2);
  if (typeof mkLookHome === "function") mkLookHome(true);
  playSound("tick", 0.5);
  mk.goal = goal;
  if (mk.goal) mkGoalStep();
  return true;
}
// Back out, in front of the shop's door.
function mkIndoorLeave() {
  const I = mkIndoorHere();
  if (!I) return false;
  const from = mk.zone.id, goal = mk.goal, t = MK.tile;
  const out = mkZone(I.out);
  const door = out.points.find((p) => p.kind === "exit" && p.to === from);
  const svc = out.points.find((p) => (I.svc && p.kind === "service" && p.svc === I.svc) || (I.place && p.kind === "food" && p.place === I.place) || (I.est && p.est === I.est));
  mkGoTo(I.out, null);
  const at = door ? [door.x, door.y + 1] : svc ? [svc.x, svc.y] : null;
  if (at && !mkSolid(mk.zone, at[0], at[1])) { mk.me.x = (at[0] + 0.5) * t; mk.me.y = (at[1] + 0.5) * t; }
  mk.me.dir = "down"; mk.me.path = []; mk.me.then = null;
  mk.crossedAt = mk.time; mkIndoorState.fadeAt = mk.time;
  if (typeof mkLookHome === "function") mkLookHome(true);
  playSound("tick", 0.5);
  mk.goal = goal;
  if (mk.goal) mkGoalStep();
  return true;
}
// A shop's sign tapped (other countries: no doorway; Jerusalem: walk into the doorway). p = the service / food point.
function mkIndoorGo(p, key) {
  const zoneId = `in-${key}`;
  const door = mk.zone.points.find((q) => q.kind === "exit" && q.door && q.to === zoneId);
  if (door) return mkWalkTo(door.x, door.y); // (stepping into it goes in: mkCheckExit → mkCrossTo)
  return mkWalkTo(p.x, p.y, () => mkIndoorEnter(zoneId));
}

// Stepping onto a shop door (outside) or onto the door mat (inside).
if (typeof mkCrossTo === "function") {
  const mkCrossToBeforeIndoor = mkCrossTo;
  mkCrossTo = function (exit) {
    if (exit && exit.door) { if (exit.indoor) mkIndoorLeave(); else mkIndoorEnter(exit.to); return; }
    return mkCrossToBeforeIndoor(exit);
  };
}
// Tapping the door, near it or the "Exit" sign under it = walk out. (First of all taps: furniture never takes it.)
function mkIndoorDoorTap(wx, wy) {
  if (!mkIndoorHere()) return false;
  const [dx, dy] = mkIndoorDoor(), t = MK.tile;
  if (Math.abs(wx - (dx + 0.5) * t) > t * 1.6 || wy < (dy - 0.15) * t || wy > (dy + 2.4) * t) return false;
  mk.goal = null;
  if (!mkWalkTo(dx, dy)) mkIndoorLeave();
  return true;
}
if (typeof mkTap === "function") {
  const mkTapBeforeDoor = mkTap;
  mkTap = function (wx, wy) { if (!mk.busy && !mk.scene && mkIndoorDoorTap(wx, wy)) return; return mkTapBeforeDoor(wx, wy); };
}

// The way between places goes through a shop's door too.
if (typeof mkWalkRoute === "function") {
  const mkWalkRouteBeforeIndoor = mkWalkRoute;
  mkWalkRoute = function (from, to) {
    const fi = mkIndoorOf(from), ti = mkIndoorOf(to);
    if (!fi && !ti) return mkWalkRouteBeforeIndoor(from, to);
    if (from === to) return [from];
    const mid = mkWalkRouteBeforeIndoor(fi ? mkIndoorOut(fi) : from, ti ? mkIndoorOut(ti) : to);
    if (!mid) return null;
    return [...(fi ? [from] : []), ...mid, ...(ti ? [to] : [])];
  };
}
// The guide 🧭 from inside a shop: step out first.
if (typeof mkGuideGo === "function") {
  const mkGuideGoBeforeIndoor = mkGuideGo;
  mkGuideGo = function (zid, navId) {
    if (mkIndoorHere() && !mkIndoorOf(zid)) { mkClosePanel(); mkIndoorLeave(); }
    return mkGuideGoBeforeIndoor(zid, navId);
  };
}
// Nobody walks around inside (the people are drawn sitting / working); zoomed in; always light.
if (typeof mkMakeCrowd === "function") {
  const mkMakeCrowdBeforeIndoor = mkMakeCrowd;
  mkMakeCrowd = function () {
    mkMakeCrowdBeforeIndoor();
    if (mkIndoorHere()) { mk.crowd = []; mk.locals = []; }
  };
}
if (typeof mkResize === "function") {
  const mkResizeBeforeIndoor = mkResize;
  mkResize = function () {
    mkResizeBeforeIndoor();
    if (mkIndoorHere() && mk.cam.s) mk.cam.s *= MK_INDOOR.zoom;
  };
}
for (const name of ["mkDrawAmbient", "mkDrawAmbientOver"]) { // (no birds flying over a room)
  const before = window[name];
  if (typeof before === "function") window[name] = function (ctx, z, time, view) { if (z && z.indoor) return; return before(ctx, z, time, view); };
}
if (typeof mkDrawDaylight === "function") {
  const mkDrawDaylightBeforeIndoor = mkDrawDaylight;
  mkDrawDaylight = function (ctx, z, view) {
    if (z && z.indoor) return;
    return mkDrawDaylightBeforeIndoor(ctx, z, view);
  };
}
// The name at the top: the shop's.
if (typeof mkShowPlace === "function") {
  const mkShowPlaceBeforeIndoor = mkShowPlace;
  mkShowPlace = function () {
    const I = mkIndoorHere();
    if (!I || I.kind === "house") return mkShowPlaceBeforeIndoor(); // (a house says "My home")
    mk.shownPlace = mk.zone.id;
    const { name, icon } = mkIndoorName(I);
    const el = document.getElementById("mk-place");
    el.replaceChildren();
    const b = mkNode("b", null, `${icon} ${name[0]}`);
    b.lang = mkLang(); b.dir = mkRtl() ? "rtl" : "ltr";
    el.append(b);
    if (mkGlossLang() && name[1] && name[1] !== name[0]) { const n = mkNode("small", null, name[1]); n.dir = "auto"; el.append(n); }
  };
}

// ---------- Talking to the person who works here ----------

function mkIndoorTalk() {
  const I = mkIndoorHere();
  if (!I || mk.busy || mk.scene) return;
  mk.me.dir = "up";
  if (typeof mkIndoorTalkHook === "function" && mkIndoorTalkHook(I)) return; // (a waiter on a shift: market-waiter.js)
  if (I.kind === "barber") mkOpenBarber();
  else if (I.kind === "clothes") mkOpenClothes();
  else mkOpenFoodPlace(I.place);
}
function mkIndoorKeeperHit(I, wx, wy, tx, ty) {
  const k = I.keeper, t = MK.tile;
  if (!k) return false;
  if (Math.abs(wx - k.x * t) < t * 0.55 && wy > k.y * t - t * 1.7 && wy < k.y * t + t * 0.2) return true;
  if (tx === k.tile[0] && ty === k.tile[1]) return true;
  // (the counter in front of them)
  return I.items.some((it) => it.f === "counter" && !it.bell && tx >= it.x && tx < it.x + it.w && ty === it.y) || (I.kind === "food" && ty === 3 && tx >= 4 && tx <= 7);
}
MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  const I = mkIndoorHere();
  if (!I) return false;
  if (mkIndoorKeeperHit(I, wx, wy, tx, ty)) {
    const [sx, sy] = I.keeper.stand;
    mkWalkTo(sx, sy, () => mkIndoorTalk());
    return true;
  }
  if (I.pass && typeof mkIndoorPassTap === "function" && tx >= I.pass.box[0] && tx < I.pass.box[0] + I.pass.box[2] && ty >= I.pass.box[1] && ty <= I.pass.box[1] + I.pass.box[3]) {
    mkWalkTo(I.pass.x, I.pass.y, () => mkIndoorPassTap(I));
    return true;
  }
  // the door mat (and the squares just inside it): out
  const [dx, dy] = mkIndoorDoor();
  if (Math.abs(tx - dx) <= 1 && ty >= dy) { mkWalkTo(dx, dy); return true; }
  return false;
});

// ---------- Drawing the inside ----------

// The floor and the walls (once, into the place's picture).
function mkmIndoorRoom(ctx, th, R) {
  const t = MK.tile, W = th.w, H = th.h;
  const I = R.z.indoor, L = mkIndoorLook(I), rand = mkRand("room" + th.key);
  const [dx] = MK_INDOOR.door;
  ctx.fillStyle = "#0f0c0a"; ctx.fillRect(0, 0, W * t, H * t); // (outside the walls: dark, like around the map)
  // the floor (rows 2 … H-2, and the doorway)
  ctx.save();
  ctx.beginPath(); ctx.rect(t, 2 * t, (W - 2) * t, (H - 3) * t); ctx.rect(dx * t, (H - 1) * t, t, t * 0.55); ctx.clip();
  if (L.floor === "checker") {
    const s = t / 3;
    for (let y = 2 * t; y < H * t; y += s) for (let x = t; x < (W - 1) * t; x += s) {
      ctx.fillStyle = (Math.round((x - t) / s) + Math.round((y - 2 * t) / s)) % 2 ? L.b : L.a; ctx.fillRect(x, y, s + 0.5, s + 0.5);
    }
  } else if (L.floor === "wood") {
    const ph = t * 0.32;
    for (let y = 2 * t, row = 0; y < H * t; y += ph, row++) {
      let x = t - rand() * t * 1.5;
      while (x < (W - 1) * t) {
        const len = t * (1.3 + rand() * 1.4);
        ctx.fillStyle = mkmMix(L.a, L.b, rand()); ctx.fillRect(x, y, len, ph);
        ctx.fillStyle = "rgba(90,55,25,0.35)"; ctx.fillRect(x, y, 1.2, ph);
        x += len;
      }
      ctx.fillStyle = "rgba(90,55,25,0.3)"; ctx.fillRect(t, y, (W - 2) * t, 1);
    }
  } else {
    const s = t / 2;
    for (let y = 2 * t; y < H * t; y += s) for (let x = t; x < (W - 1) * t; x += s) {
      ctx.fillStyle = mkmMix(L.a, L.b, rand() * 0.8); ctx.fillRect(x, y, s, s);
      if (((x / s) | 0) % 4 === 1 && ((y / s) | 0) % 4 === 1) { // a blue painted tile now and then
        ctx.fillStyle = "#2f6fb5"; ctx.fillRect(x + 3, y + 3, s - 6, s - 6);
        ctx.fillStyle = "#f2efe6"; ctx.beginPath(); ctx.moveTo(x + s / 2, y + 5); ctx.lineTo(x + s - 5, y + s / 2); ctx.lineTo(x + s / 2, y + s - 5); ctx.lineTo(x + 5, y + s / 2); ctx.closePath(); ctx.fill();
      }
    }
    ctx.strokeStyle = "rgba(120,80,50,0.45)"; ctx.lineWidth = 1;
    for (let y = 2 * t; y < H * t; y += s) { ctx.beginPath(); ctx.moveTo(t, y); ctx.lineTo((W - 1) * t, y); ctx.stroke(); }
    for (let x = t; x < (W - 1) * t; x += s) { ctx.beginPath(); ctx.moveTo(x, 2 * t); ctx.lineTo(x, H * t); ctx.stroke(); }
  }
  // the shadow of the back wall on the floor, and the light from the door
  let g = ctx.createLinearGradient(0, 2 * t, 0, 3.2 * t);
  g.addColorStop(0, "rgba(40,25,15,0.32)"); g.addColorStop(1, "rgba(40,25,15,0)");
  ctx.fillStyle = g; ctx.fillRect(t, 2 * t, (W - 2) * t, 1.2 * t);
  g = ctx.createRadialGradient((dx + 0.5) * t, H * t, 0, (dx + 0.5) * t, H * t, t * 3.2);
  g.addColorStop(0, "rgba(255,245,210,0.35)"); g.addColorStop(1, "rgba(255,245,210,0)");
  ctx.fillStyle = g; ctx.fillRect(0, (H - 4) * t, W * t, 4 * t);
  ctx.restore();
  // a rug
  if (I.kind !== "food") {
    const rx = (dx - 1) * t + 6, ry = 5.2 * t, rw = 3 * t - 12, rh = 2.4 * t;
    ctx.fillStyle = I.kind === "barber" ? "#7a2e2e" : "#5a6b8c"; mkRoundRect(ctx, rx, ry, rw, rh, 6); ctx.fill();
    ctx.strokeStyle = "rgba(255,230,180,0.7)"; ctx.lineWidth = 2; mkRoundRect(ctx, rx + 5, ry + 5, rw - 10, rh - 10, 4); ctx.stroke();
  }
  // the back wall: its top (the wall's thickness, seen from above), its face, the lower panelling, the skirting
  ctx.fillStyle = L.top; ctx.fillRect(t * 0.6, 0, (W - 1.2) * t, t * 0.3);
  g = ctx.createLinearGradient(0, t * 0.3, 0, 2 * t);
  g.addColorStop(0, L.wall); g.addColorStop(1, L.wall2);
  ctx.fillStyle = g; ctx.fillRect(t, t * 0.3, (W - 2) * t, t * 1.7);
  if (I.kind === "clothes") { ctx.fillStyle = "rgba(255,255,255,0.35)"; for (let x = t; x < (W - 1) * t; x += t * 0.4) ctx.fillRect(x, t * 0.3, t * 0.16, t * 1.3); }
  if (I.kind === "barber") { ctx.fillStyle = "rgba(255,255,255,0.4)"; for (let y = t * 0.45; y < t * 1.6; y += t * 0.18) ctx.fillRect(t, y, (W - 2) * t, 1); }
  ctx.fillStyle = L.low; ctx.fillRect(t, t * 1.55, (W - 2) * t, t * 0.45);
  ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(t, t * 1.55, (W - 2) * t, 2);
  ctx.fillStyle = "rgba(0,0,0,0.18)"; for (let x = t * 1.3; x < (W - 1) * t; x += t * 0.5) ctx.fillRect(x, t * 1.6, 1.5, t * 0.36);
  ctx.fillStyle = "rgba(40,25,15,0.55)"; ctx.fillRect(t, t * 1.94, (W - 2) * t, t * 0.06);
  // the side walls and the front wall (seen from above), the doorway in it
  ctx.fillStyle = L.top;
  ctx.fillRect(t * 0.6, 0, t * 0.4, (H - 0.6) * t); ctx.fillRect((W - 1) * t, 0, t * 0.4, (H - 0.6) * t);
  ctx.fillRect(t * 0.6, (H - 1) * t, (dx - 0.6) * t, t * 0.4); ctx.fillRect((dx + 1) * t, (H - 1) * t, (W - dx - 1.6) * t, t * 0.4);
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  ctx.fillRect(t * 0.96, t * 0.3, 2, (H - 1.3) * t); ctx.fillRect((W - 1) * t, t * 0.3, 2, (H - 1.3) * t);
  ctx.fillRect(t, (H - 1) * t, (W - 2) * t, 2);
  // the door mat, and the doorway's frame
  ctx.fillStyle = "#8a3b2a"; mkRoundRect(ctx, dx * t + 5, (H - 1) * t + 3, t - 10, t * 0.46, 4); ctx.fill();
  ctx.strokeStyle = "#e9c46a"; ctx.lineWidth = 1.5; mkRoundRect(ctx, dx * t + 9, (H - 1) * t + 7, t - 18, t * 0.46 - 8, 3); ctx.stroke();
  ctx.fillStyle = "#3a2a20"; ctx.fillRect(dx * t - 3, (H - 1) * t, 4, t * 0.45); ctx.fillRect((dx + 1) * t - 1, (H - 1) * t, 4, t * 0.45);
  // what hangs on the back wall
  try { ({ barber: mkmIndoorWallBarber, clothes: mkmIndoorWallClothes, food: mkmIndoorWallFood })[I.kind](ctx, I, L, t); } catch (error) { reportProblem(error, "market indoor wall"); }
}
function mkmIndoorFrame(ctx, x, y, w, h, frame, inside) {
  ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(x + 3, y + 4, w, h);
  ctx.fillStyle = frame; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = inside; ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
}
function mkmIndoorWallBarber(ctx, I, L, t) {
  for (const cx of [3.5, 8.5]) { // the mirrors over the chairs, a shelf with bottles under each
    const x = (cx - 0.7) * t, y = t * 0.42, w = 1.4 * t, h = t * 0.95;
    mkmIndoorFrame(ctx, x, y, w, h, "#c9a85a", "#dff1f6");
    ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.beginPath(); ctx.moveTo(x + w * 0.2, y + 5); ctx.lineTo(x + w * 0.42, y + 5); ctx.lineTo(x + 5, y + h * 0.6); ctx.lineTo(x + 5, y + h * 0.3); ctx.fill();
    ctx.fillStyle = "#6b4a2e"; ctx.fillRect(x - 6, y + h + 2, w + 12, 5);
    ["#2a9d8f", "#e76f51", "#264653", "#e9c46a"].forEach((c, k) => { ctx.fillStyle = c; mkRoundRect(ctx, x + 6 + k * (w / 4.3), y + h - 12, 7, 14, 2); ctx.fill(); });
    ctx.fillStyle = "#fff8d0"; mkEllipse(ctx, cx * t, t * 0.36, t * 0.12, t * 0.05); ctx.fill();
  }
  // a barber's pole on the wall by the door side, a price board with scissors
  const px = 1.55 * t, py = t * 0.4, pw = t * 0.2, ph = t * 1.05;
  ctx.save(); ctx.beginPath(); ctx.rect(px - pw / 2, py, pw, ph); ctx.clip();
  ctx.fillStyle = "#fff"; ctx.fillRect(px - pw / 2, py, pw, ph);
  for (let k = -3; k < 12; k++) { ctx.fillStyle = k % 2 ? "#d0342c" : "#2f5fb5"; ctx.beginPath(); const y0 = py + k * pw; ctx.moveTo(px - pw / 2, y0); ctx.lineTo(px + pw / 2, y0 - pw * 0.8); ctx.lineTo(px + pw / 2, y0 - pw * 0.3); ctx.lineTo(px - pw / 2, y0 + pw * 0.5); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = "#c9c9c9"; ctx.fillRect(px - pw / 2 - 2, py - 3, pw + 4, 5); ctx.fillRect(px - pw / 2 - 2, py + ph - 2, pw + 4, 5);
  mkmIndoorFrame(ctx, 5.4 * t, t * 0.5, 1.2 * t, t * 0.8, "#3a2a20", "#2b2b2b");
  ctx.font = `${Math.round(t * 0.34)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("✂️", 6.0 * t, t * 0.9);
}
function mkmIndoorWallClothes(ctx, I, L, t) {
  // shelves with folded clothes (left and right), a big mirror in the middle, a poster
  const shelf = (x0, x1) => {
    for (const y of [t * 0.75, t * 1.3]) {
      ctx.fillStyle = "#8a6a55"; ctx.fillRect(x0, y, x1 - x0, 4);
      let x = x0 + 4, k = 0;
      while (x < x1 - t * 0.3) {
        const c = ["#e63946", "#2a9d8f", "#f4a261", "#3a86ff", "#ffffff", "#8338ec", "#264653"][(k++ + Math.round(y)) % 7];
        for (let j = 0; j < 3; j++) { ctx.fillStyle = mkmMix(c, "#000000", j * 0.12); mkRoundRect(ctx, x, y - 6 - j * 6, t * 0.32, 6, 2); ctx.fill(); }
        x += t * 0.4;
      }
    }
  };
  shelf(3.2 * t, 6.0 * t); shelf(9.0 * t, 11.8 * t);
  mkmIndoorFrame(ctx, 6.6 * t, t * 0.38, 1.3 * t, t * 1.15, "#c9a85a", "#e6f3f7");
  ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.beginPath(); ctx.moveTo(6.8 * t, t * 0.45); ctx.lineTo(7.1 * t, t * 0.45); ctx.lineTo(6.7 * t, t * 1.0); ctx.lineTo(6.7 * t, t * 0.8); ctx.fill();
}
function mkmIndoorWallFood(ctx, I, L, t) {
  const P = I.P;
  // the menu on a chalkboard
  mkmIndoorFrame(ctx, 1.3 * t, t * 0.38, 2.4 * t, t * 1.05, "#7a4b2a", "#2d3a33");
  ctx.font = `${Math.round(t * 0.3)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(P.icon, 1.75 * t, t * 0.66);
  ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 1.6;
  for (let k = 0; k < 4; k++) { const y = t * (0.62 + k * 0.17); ctx.beginPath(); ctx.moveTo(2.1 * t, y); ctx.lineTo((2.1 + 0.9 + (k % 2) * 0.35) * t, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(3.25 * t, y); ctx.lineTo(3.5 * t, y); ctx.stroke(); }
  // a framed photo, a clock
  mkmIndoorFrame(ctx, 4.4 * t, t * 0.5, 0.9 * t, t * 0.7, "#c9a85a", "#9ec5d8");
  ctx.fillStyle = "#6a8f4e"; ctx.beginPath(); ctx.moveTo(4.5 * t, t * 1.1); ctx.lineTo(4.85 * t, t * 0.75); ctx.lineTo(5.2 * t, t * 1.1); ctx.fill();
  ctx.fillStyle = "#fffdf6"; mkEllipse(ctx, 6.4 * t, t * 0.8, t * 0.26, t * 0.26); ctx.fill(); ctx.strokeStyle = "#3a2a20"; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6.4 * t, t * 0.8); ctx.lineTo(6.4 * t, t * 0.62); ctx.moveTo(6.4 * t, t * 0.8); ctx.lineTo(6.55 * t, t * 0.86); ctx.stroke();
  // the kitchen's pass: an opening in the wall (warm light, pans hanging, steam: mkIndoorSprites draws the cook in it)
  const x = 8 * t, y = t * 0.45, w = 3 * t, h = t * 1.1;
  ctx.fillStyle = L.top; ctx.fillRect(x - 5, y - 5, w + 10, h + 8);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "#f7e0b0"); g.addColorStop(1, "#d9a86a");
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#b8bec6"; ctx.fillRect(x, y + h * 0.58, w, 3);
  for (let k = 0; k < 4; k++) { ctx.fillStyle = "#4a4f57"; mkEllipse(ctx, x + w * (0.15 + k * 0.23), y + h * 0.18, t * 0.12, t * 0.12); ctx.fill(); ctx.fillRect(x + w * (0.15 + k * 0.23) - 1, y, 2, h * 0.08); }
  ctx.fillStyle = "#e9ecef"; ctx.fillRect(x - 6, y + h - 2, w + 12, 6); // (the pass's ledge)
}

// The furniture and the people (every frame, sorted with me by their feet).
MK_SPRITE_EXTRAS.push((sprites, ctx) => {
  const I = mkIndoorHere();
  if (!I) return;
  const t = MK.tile;
  for (const it of I.items) sprites.push({ y: (it.y + it.h) * t - 2, draw: () => { try { mkIndoorDrawItem(ctx, it, I); } catch (error) { reportProblem(error, "market indoor " + it.f); } } });
  const k = I.keeper;
  const mine = Boolean(I.P && (I.P.mine || I.P.player)); // (a player's restaurant: only the people they hired are there, market-myrest.js / market-players.js)
  if (k && mine && !I.P.person) sprites.push({ y: k.y * t, draw: () => mkRestDrawDesk(ctx, k) });
  else if (k) sprites.push({ y: k.y * t, draw: () => {
    try {
      ctx.save();
      if (k.clip) { ctx.beginPath(); ctx.rect(k.x * t - t, k.y * t - t * 2.2, t * 2, (k.clip - k.y) * t + t * 2.2); ctx.clip(); }
      mkDrawWalker(ctx, k.x * t, k.y * t, t * 0.95, mkIndoorKeeperLook(I), k.dir, null);
      ctx.restore();
      if (!mk.scene && !(typeof mkIndoorBusyKeeper === "function" && mkIndoorBusyKeeper(I))) {
        const bob = Math.sin(mk.time * 2.4) * 3;
        ctx.font = `${Math.round(t * 0.38)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
        ctx.fillText("💬", k.x * t + t * 0.3, k.y * t - t * 1.1 + bob); ctx.textAlign = "start";
      }
    } catch (error) { reportProblem(error, "market indoor keeper"); }
  } });
  if (I.cook && (!mine || (I.P.player ? I.P.cook : mkRestHas("cook")))) sprites.push({ y: 1.2 * t, draw: () => { try { mkIndoorDrawCook(ctx, I); } catch (error) { reportProblem(error, "market indoor cook"); } } });
});
// Someone sitting (a customer waiting, a diner): the seated picture of market-night.js.
function mkIndoorSitter(i) {
  const pool = [...(mkPeople().customers || []), ...(mkPeople().street || [])].filter((p) => p && p.look);
  if (!pool.length) return null;
  const rand = mkRand(`sit${mk.country}${typeof mkDay === "function" ? mkDay() : 0}${i}`);
  return pool[Math.floor(rand() * pool.length)].look;
}
function mkIndoorDrawItem(ctx, it, I) {
  const t = MK.tile, x = it.x * t, y = it.y * t, w = it.w * t, h = it.h * t, cx = x + w / 2;
  const shadow = (sx, sy, rx, ry) => { ctx.fillStyle = "rgba(30,20,10,0.2)"; mkEllipse(ctx, sx, sy, rx, ry); ctx.fill(); };
  if (it.f === "chair") { // a barber's chair: chrome foot, red leather
    shadow(cx, y + h * 0.85, t * 0.36, t * 0.1);
    ctx.fillStyle = "#9aa3ad"; ctx.fillRect(cx - 3, y + h * 0.45, 6, h * 0.38); mkEllipse(ctx, cx, y + h * 0.84, t * 0.26, t * 0.07); ctx.fill();
    if (it.cape) { // someone in it, a white cape on, waiting for the second barber
      const look = mkIndoorSitter(1);
      if (look && typeof mknPic === "function") { const pic = mknPic(look, "up", 0, "stool"); ctx.drawImage(pic.cv, cx - pic.ox, y + h * 0.42 - pic.oy, pic.w, pic.h); }
    }
    ctx.fillStyle = "#b3262a"; mkRoundRect(ctx, cx - t * 0.32, y - h * 0.15, t * 0.64, h * 0.5, 7); ctx.fill();
    ctx.fillStyle = "#d0342c"; mkRoundRect(ctx, cx - t * 0.36, y + h * 0.28, t * 0.72, h * 0.22, 6); ctx.fill();
    ctx.fillStyle = "#e5e7ea"; ctx.fillRect(cx - t * 0.4, y + h * 0.2, t * 0.08, h * 0.25); ctx.fillRect(cx + t * 0.32, y + h * 0.2, t * 0.08, h * 0.25);
    if (it.cape) { ctx.fillStyle = "rgba(250,250,250,0.95)"; ctx.beginPath(); ctx.moveTo(cx - t * 0.3, y + h * 0.05); ctx.lineTo(cx + t * 0.3, y + h * 0.05); ctx.lineTo(cx + t * 0.42, y + h * 0.5); ctx.lineTo(cx - t * 0.42, y + h * 0.5); ctx.closePath(); ctx.fill(); }
  } else if (it.f === "bench") { // a bench with a customer reading
    shadow(cx, y + h * 0.88, w * 0.5, t * 0.1);
    ctx.fillStyle = "#7a5230"; ctx.fillRect(x + 6, y + h * 0.5, 4, h * 0.38); ctx.fillRect(x + w - 10, y + h * 0.5, 4, h * 0.38);
    ctx.fillStyle = "#9a6a3e"; mkRoundRect(ctx, x + 2, y - h * 0.05, w - 4, h * 0.22, 3); ctx.fill();
    const look = mkIndoorSitter(0);
    if (look && typeof mknPic === "function") { const pic = mknPic(look, "down", 0, "stool"); ctx.drawImage(pic.cv, x + (it.sit[0] - it.x) * t - pic.ox, y + h * 0.5 - pic.oy, pic.w, pic.h); }
    ctx.fillStyle = "#b07a48"; mkRoundRect(ctx, x + 2, y + h * 0.32, w - 4, h * 0.2, 3); ctx.fill();
    ctx.fillStyle = "#f4f1e6"; ctx.fillRect(x + (it.sit[0] - it.x) * t - t * 0.2, y - h * 0.02, t * 0.4, t * 0.26); // (the newspaper)
    ctx.fillStyle = "rgba(60,60,70,0.45)"; for (let k = 0; k < 4; k++) ctx.fillRect(x + (it.sit[0] - it.x) * t - t * 0.16, y + k * 3 + 2, t * 0.32, 1);
  } else if (it.f === "magtable") {
    shadow(cx, y + h * 0.8, t * 0.3, t * 0.08);
    ctx.fillStyle = "#5a4a3a"; ctx.fillRect(cx - 2, y + h * 0.4, 4, h * 0.4);
    ctx.fillStyle = "#8a6a4a"; mkEllipse(ctx, cx, y + h * 0.4, t * 0.3, t * 0.12); ctx.fill();
    ctx.fillStyle = "#e63946"; ctx.fillRect(cx - t * 0.15, y + h * 0.32, t * 0.16, t * 0.1); ctx.fillStyle = "#3a86ff"; ctx.fillRect(cx, y + h * 0.36, t * 0.15, t * 0.09);
  } else if (it.f === "plant") {
    shadow(cx, y + h * 0.85, t * 0.26, t * 0.08);
    ctx.fillStyle = "#b5651d"; ctx.beginPath(); ctx.moveTo(cx - t * 0.2, y + h * 0.45); ctx.lineTo(cx + t * 0.2, y + h * 0.45); ctx.lineTo(cx + t * 0.15, y + h * 0.85); ctx.lineTo(cx - t * 0.15, y + h * 0.85); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.42; ctx.fillStyle = k % 2 ? "#2f7d32" : "#43a047"; mkEllipse(ctx, cx + Math.cos(a) * t * 0.28, y + h * 0.3 + Math.sin(a) * t * 0.5, t * 0.11, t * 0.22); ctx.fill(); }
  } else if (it.f === "coats") { // a coat stand
    shadow(cx, y + h * 0.85, t * 0.2, t * 0.06);
    ctx.fillStyle = "#5a3a22"; ctx.fillRect(cx - 2, y - h * 0.6, 4, h * 1.42);
    ctx.fillStyle = "#264653"; mkRoundRect(ctx, cx - t * 0.22, y - h * 0.5, t * 0.2, h * 0.7, 5); ctx.fill();
    ctx.fillStyle = "#a8743e"; mkRoundRect(ctx, cx + 2, y - h * 0.45, t * 0.2, h * 0.6, 5); ctx.fill();
  } else if (it.f === "basin") { // the hair-washing basin and its chair
    ctx.fillStyle = "#e9ecef"; mkRoundRect(ctx, x + 6, y - h * 0.1, w - 12, h * 0.45, 6); ctx.fill();
    ctx.fillStyle = "#c9d1d8"; mkEllipse(ctx, cx, y + h * 0.08, w * 0.3, h * 0.14); ctx.fill();
    ctx.fillStyle = "#9aa3ad"; ctx.fillRect(cx - 2, y - h * 0.28, 4, h * 0.22);
    ctx.fillStyle = "#2b2b2b"; mkRoundRect(ctx, x + 10, y + h * 0.35, w - 20, h * 0.45, 6); ctx.fill();
  } else if (it.f === "fitting") { // a fitting room with a curtain
    ctx.fillStyle = "#6b4a2e"; ctx.fillRect(x + 4, y - t * 0.6, 4, h + t * 0.5); ctx.fillRect(x + w - 8, y - t * 0.6, 4, h + t * 0.5); ctx.fillRect(x + 4, y - t * 0.6, w - 8, 4);
    for (let k = 0; k < 7; k++) { ctx.fillStyle = k % 2 ? "#8e3b46" : "#a8465a"; ctx.fillRect(x + 8 + k * (w - 16) / 7, y - t * 0.55, (w - 16) / 7 + 1, h + t * 0.4); }
    ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.fillRect(x + 8, y + h - t * 0.2, w - 16, t * 0.06);
  } else if (it.f === "rack") { // a clothes rail with shirts hanging
    shadow(cx, y + h * 0.88, w * 0.5, t * 0.1);
    ctx.fillStyle = "#9aa3ad"; ctx.fillRect(x + 4, y - h * 0.55, 3, h * 1.4); ctx.fillRect(x + w - 7, y - h * 0.55, 3, h * 1.4); ctx.fillRect(x + 4, y - h * 0.55, w - 8, 3);
    const n = it.colors.length;
    it.colors.forEach((c, k) => {
      const sx = x + 12 + k * (w - 24) / (n - 1), sy = y - h * 0.5;
      ctx.fillStyle = c; ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(sx - t * 0.16, sy + 4); ctx.lineTo(sx + t * 0.16, sy + 4); ctx.lineTo(sx + t * 0.13, sy + h * 0.75); ctx.lineTo(sx - t * 0.13, sy + h * 0.75); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
  } else if (it.f === "mannequin") {
    shadow(cx, y + h * 0.88, t * 0.22, t * 0.07);
    ctx.fillStyle = "#6b4a2e"; ctx.fillRect(cx - 2, y + h * 0.3, 4, h * 0.55); mkEllipse(ctx, cx, y + h * 0.86, t * 0.16, t * 0.05); ctx.fill();
    ctx.fillStyle = it.color; ctx.beginPath(); ctx.moveTo(cx - t * 0.18, y - h * 0.55); ctx.lineTo(cx + t * 0.18, y - h * 0.55); ctx.lineTo(cx + t * 0.3, y + h * 0.35); ctx.lineTo(cx - t * 0.3, y + h * 0.35); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#e8dccb"; mkEllipse(ctx, cx, y - h * 0.68, t * 0.1, t * 0.1); ctx.fill();
  } else if (it.f === "stacks") { // a low table with folded jeans and sweaters
    shadow(cx, y + h * 0.85, w * 0.48, t * 0.1);
    ctx.fillStyle = "#8a6a4a"; mkRoundRect(ctx, x + 4, y + h * 0.1, w - 8, h * 0.55, 4); ctx.fill();
    ctx.fillStyle = "#6b4f36"; ctx.fillRect(x + 4, y + h * 0.6, w - 8, h * 0.12);
    for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) { ctx.fillStyle = mkmMix(["#2b4a6f", "#5b8cc4", "#e9c46a", "#b5838d"][k], "#000000", j * 0.1); mkRoundRect(ctx, x + 10 + k * (w - 20) / 4, y + h * 0.2 - j * 6, (w - 30) / 4, 6, 2); ctx.fill(); }
  } else if (it.f === "mirror") { // a standing mirror
    shadow(cx, y + h * 0.85, t * 0.25, t * 0.07);
    ctx.fillStyle = "#c9a85a"; mkRoundRect(ctx, cx - t * 0.26, y - h * 0.75, t * 0.52, h * 1.5, 8); ctx.fill();
    ctx.fillStyle = "#e3f2f7"; mkRoundRect(ctx, cx - t * 0.2, y - h * 0.69, t * 0.4, h * 1.38, 6); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.fillRect(cx - t * 0.12, y - h * 0.6, 3, h * 0.8);
  } else if (it.f === "counter") { // a counter (a till, or the restaurant's bell and dishes ready to go)
    ctx.fillStyle = "rgba(30,20,10,0.18)"; ctx.fillRect(x + 4, y + h * 0.88, w - 8, t * 0.1);
    const L = mkIndoorLook(I);
    ctx.fillStyle = mkmMix(L.low, "#000000", 0.15); ctx.fillRect(x + 2, y + h * 0.05, w - 4, h * 0.85);
    ctx.fillStyle = "rgba(255,255,255,0.12)"; for (let k = x + t * 0.5; k < x + w - 4; k += t * 0.5) ctx.fillRect(k, y + h * 0.15, 2, h * 0.7);
    ctx.fillStyle = it.food ? "#e9ecef" : "#d9c3a5"; ctx.fillRect(x, y - h * 0.12, w, h * 0.22);
    ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(x, y + h * 0.1, w, 2);
    if (it.till) { ctx.fillStyle = "#3a3f4b"; mkRoundRect(ctx, x + w * 0.55, y - h * 0.42, t * 0.5, h * 0.32, 4); ctx.fill(); ctx.fillStyle = "#06d6a0"; ctx.fillRect(x + w * 0.55 + 5, y - h * 0.38, t * 0.3, 5); ctx.fillStyle = "#f4f1e6"; ctx.fillRect(x + w * 0.2, y - h * 0.22, t * 0.4, t * 0.12); }
    if (it.bell !== undefined) {
      const bx = it.bell * t;
      ctx.fillStyle = "#e0b43c"; ctx.beginPath(); ctx.arc(bx, y - h * 0.06, t * 0.12, Math.PI, 0); ctx.fill(); ctx.fillRect(bx - t * 0.15, y - h * 0.07, t * 0.3, 3);
      ctx.fillStyle = "#c9962a"; mkEllipse(ctx, bx, y - h * 0.2, 2.5, 2.5); ctx.fill();
      if (typeof mkIndoorDrawPass === "function") mkIndoorDrawPass(ctx, I, it); // (an order ready on the counter: market-waiter.js)
    }
  } else if (it.f === "table") {
    if (typeof mkDrawFoodTable === "function") mkDrawFoodTable(ctx, it.x, it.y, 100 + it.n, I.P, true);
  }
}
// The cook in the kitchen's pass (only the top half shows, a white hat on).
function mkIndoorDrawCook(ctx, I) {
  const t = MK.tile, c = I.cook, x = c.x * t + Math.sin(mk.time * 0.7) * t * 0.6, y = c.y * t;
  const look = { g: "m", age: "adult", skin: "s4", hair: "short", hairColor: "black", beard: "short", hat: "none", glasses: false, shirt: "#ffffff", apron: "#ffffff", extra: "none" };
  ctx.save();
  ctx.beginPath(); ctx.rect(8 * t, t * 0.45, 3 * t, t * 1.1 * 0.58 + 1); ctx.clip();
  mkDrawWalker(ctx, x, y, t * 0.95, look, "down", null);
  const hy = y - t * 0.98;
  ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "rgba(0,0,0,0.2)"; ctx.lineWidth = 1;
  ctx.fillRect(x - t * 0.15, hy, t * 0.3, t * 0.1);
  mkEllipse(ctx, x - t * 0.09, hy - t * 0.05, t * 0.11, t * 0.1); ctx.fill(); mkEllipse(ctx, x + t * 0.09, hy - t * 0.05, t * 0.11, t * 0.1); ctx.fill(); mkEllipse(ctx, x, hy - t * 0.1, t * 0.12, t * 0.11); ctx.fill();
  // steam from the pots
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  for (let k = 0; k < 3; k++) { const u = (mk.time * 0.6 + k / 3) % 1; mkEllipse(ctx, (8.5 + k * 0.9) * t, t * (1.0 - u * 0.45), t * (0.06 + u * 0.08), t * (0.05 + u * 0.06)); ctx.fill(); }
  ctx.restore();
}

// Fading in after going in or out (screen-wide, on top of everything), and a small 🚪 over the door mat.
MK_OVER_EXTRAS.push((ctx) => {
  const I = mkIndoorHere(), t = MK.tile;
  if (I && !mk.scene) {
    const [dx, dy] = mkIndoorDoor();
    ctx.globalAlpha = 1;
    ctx.font = `${Math.round(t * 0.3)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.globalAlpha = 1;
    // a big "Exit" sign under the door, outside the walls (tap it, or anywhere near the door: mkIndoorDoorTap)
    const word = `🚪 ${MK_GO_OUT[mkLang()] || MK_GO_OUT.en}`, sx = (dx + 0.5) * t, sy = (dy + 1.25) * t;
    ctx.font = `800 ${Math.round(t * 0.32)}px Rubik, "Segoe UI Emoji", sans-serif`; ctx.direction = mkRtl() ? "rtl" : "ltr";
    const sw = ctx.measureText(word).width + t * 0.5, sh = t * 0.62;
    ctx.fillStyle = "#ffd35c"; mkRoundRect(ctx, sx - sw / 2, sy - sh / 2, sw, sh, sh / 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(sx - 8, sy - sh / 2 + 1); ctx.lineTo(sx, sy - sh / 2 - 9); ctx.lineTo(sx + 8, sy - sh / 2 + 1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#3a2608"; ctx.fillText(word, sx, sy + 1); ctx.direction = "inherit"; ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
  }
  const u = (mk.time - mkIndoorState.fadeAt) / MK_INDOOR.fade;
  if (u >= 0 && u < 1) {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = `rgba(12,10,8,${(1 - u) * 0.95})`; ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.restore();
  }
});

// ---------- The shop fronts outside (Jerusalem) ----------

// p.box = [x, y, 5, 3] (the door in the middle of the bottom row). o = { kind: "barber" | "clothes" | "food", text,
// color (the sign), awning: [2 colors], wall: [2 colors] (the stone), P (a restaurant) }.
function mkDrawShopFront(ctx, p, o) {
  const t = MK.tile, [bx, by, bw, bh] = p.box;
  const x0 = bx * t - t * 0.5, w = (bw + 1) * t, base = (by + bh) * t;
  const top = by * t - t * 0.9, mid = by * t + t * 0.95; // (not too tall: people walking behind still show)
  const stone = o.wall || ["#f1e7d0", "#e2d2ae"];
  ctx.save();
  // the roof's edge (a parapet with a stone cap), plants on the roof
  ctx.fillStyle = "#cdbf9f"; ctx.fillRect(x0, top, w, t * 0.28);
  ctx.fillStyle = "#e6dcc3"; ctx.fillRect(x0 - 2, top - 3, w + 4, 6);
  ctx.fillStyle = "#3f7d3a"; for (const k of [0.6, w / t - 0.8]) { mkEllipse(ctx, x0 + k * t, top - 4, t * 0.2, t * 0.12); ctx.fill(); }
  // the stone wall, two floors (stone blocks in rows, each row's joints shifted)
  let g = ctx.createLinearGradient(0, top, 0, base);
  g.addColorStop(0, stone[0]); g.addColorStop(1, stone[1]);
  ctx.fillStyle = g; ctx.fillRect(x0, top + t * 0.28, w, base - top - t * 0.28);
  ctx.strokeStyle = "rgba(140,118,84,0.38)"; ctx.lineWidth = 1;
  const rowH = t * 0.32;
  for (let y = top + t * 0.28, r = 0; y < base; y += rowH, r++) {
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); ctx.stroke();
    for (let x = x0 + (r % 2 ? t * 0.3 : 0); x < x0 + w; x += t * 0.6) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + rowH); ctx.stroke(); }
  }
  // the upper floor: two arched windows with green shutters and a flower box
  for (const wx of [x0 + t * 1.25, x0 + w - t * 1.25]) {
    const ww = t * 0.5, wh = t * 0.68, wy = top + t * 0.42;
    ctx.fillStyle = "#3d6f73"; ctx.fillRect(wx - ww / 2 - t * 0.3, wy, t * 0.26, wh); ctx.fillRect(wx + ww / 2 + 0.04 * t, wy, t * 0.26, wh);
    ctx.fillStyle = "rgba(0,0,0,0.18)"; for (let k = 1; k < 5; k++) { ctx.fillRect(wx - ww / 2 - t * 0.3, wy + k * wh / 5, t * 0.26, 1); ctx.fillRect(wx + ww / 2 + 0.04 * t, wy + k * wh / 5, t * 0.26, 1); }
    ctx.fillStyle = "#cbb58c"; ctx.beginPath(); ctx.moveTo(wx - ww / 2 - 3, wy + wh); ctx.lineTo(wx - ww / 2 - 3, wy + ww / 2); ctx.arc(wx, wy + ww / 2, ww / 2 + 3, Math.PI, 0); ctx.lineTo(wx + ww / 2 + 3, wy + wh); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#4b5d6b"; ctx.beginPath(); ctx.moveTo(wx - ww / 2, wy + wh); ctx.lineTo(wx - ww / 2, wy + ww / 2); ctx.arc(wx, wy + ww / 2, ww / 2, Math.PI, 0); ctx.lineTo(wx + ww / 2, wy + wh); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,240,200,0.35)"; ctx.fillRect(wx - 1, wy + 2, 2, wh - 2);
    ctx.fillStyle = "#8a5a36"; ctx.fillRect(wx - ww / 2 - 4, wy + wh, ww + 8, t * 0.12);
    for (let k = 0; k < 5; k++) { ctx.fillStyle = ["#e63946", "#ff8fab", "#ffd166"][k % 3]; mkEllipse(ctx, wx - ww / 2 + 2 + k * (ww - 4) / 4, wy + wh - 2, 3.2, 3.2); ctx.fill(); }
  }
  // a band of stone between the floors
  ctx.fillStyle = "#d8c9a4"; ctx.fillRect(x0, mid - t * 0.12, w, t * 0.12);
  ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(x0, mid, w, 3);
  // the sign over the shop, in the language I learn
  const signY = mid + t * 0.1, signH = t * 0.42;
  ctx.fillStyle = "rgba(0,0,0,0.25)"; mkRoundRect(ctx, x0 + t * 0.42, signY + 3, w - t * 0.84, signH, 7); ctx.fill();
  ctx.fillStyle = o.color; mkRoundRect(ctx, x0 + t * 0.4, signY, w - t * 0.8, signH, 7); ctx.fill();
  ctx.strokeStyle = "rgba(255,240,200,0.85)"; ctx.lineWidth = 2; mkRoundRect(ctx, x0 + t * 0.46, signY + 3, w - t * 0.92, signH - 6, 5); ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.font = `800 ${Math.round(t * 0.29)}px Rubik, "Segoe UI Emoji", sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = mkRtl() ? "rtl" : "ltr";
  ctx.fillText(o.text, x0 + w / 2, signY + signH / 2 + 1);
  ctx.direction = "ltr";
  // the ground floor: an arched window on each side of the door
  const doorX = (bx + 2) * t + t * 0.08, doorW = t * 0.84, doorTop = signY + signH + t * 0.22;
  const winY = signY + signH + t * 0.36, winH = base - winY - t * 0.14;
  const wins = [[x0 + t * 0.55, doorX - t * 0.3 - (x0 + t * 0.55)], [doorX + doorW + t * 0.3, x0 + w - t * 0.55 - (doorX + doorW + t * 0.3)]];
  wins.forEach(([wx, ww], side) => {
    // the frame and the glass with the shop inside
    ctx.fillStyle = "#6b4a2e"; mkRoundRect(ctx, wx - 3, winY - 3, ww + 6, winH + 6, 8); ctx.fill();
    const gi = ctx.createLinearGradient(0, winY, 0, winY + winH);
    gi.addColorStop(0, o.kind === "barber" ? "#d4f0e6" : o.kind === "clothes" ? "#f9e9f0" : "#fbe7c2"); gi.addColorStop(1, o.kind === "barber" ? "#9fcfbf" : o.kind === "clothes" ? "#e7c7d5" : "#e9b97a");
    ctx.fillStyle = gi; mkRoundRect(ctx, wx, winY, ww, winH, 6); ctx.fill();
    ctx.save(); mkRoundRect(ctx, wx, winY, ww, winH, 6); ctx.clip();
    mkDrawShopWindow(ctx, o, wx, winY, ww, winH, side);
    ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.beginPath(); ctx.moveTo(wx + ww * 0.15, winY); ctx.lineTo(wx + ww * 0.4, winY); ctx.lineTo(wx, winY + winH * 0.7); ctx.lineTo(wx, winY + winH * 0.35); ctx.fill();
    ctx.restore();
    // the awning over it (scalloped stripes)
    const aw = o.awning, n = 5, sw = (ww + t * 0.24) / n, ay = winY - t * 0.34;
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = aw[i % 2];
      ctx.beginPath(); ctx.moveTo(wx - t * 0.12 + i * sw, ay); ctx.lineTo(wx - t * 0.12 + (i + 1) * sw, ay);
      ctx.lineTo(wx - t * 0.12 + (i + 1) * sw, ay + t * 0.26); ctx.arc(wx - t * 0.12 + (i + 0.5) * sw, ay + t * 0.26, sw / 2, 0, Math.PI); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.fillRect(wx - t * 0.12, ay, ww + t * 0.24, 3);
  });
  // the doorway: an arch, warm light inside, the door swung open, a step
  ctx.fillStyle = "#cbb58c"; ctx.beginPath(); ctx.moveTo(doorX - 5, base); ctx.lineTo(doorX - 5, doorTop + doorW / 2); ctx.arc(doorX + doorW / 2, doorTop + doorW / 2, doorW / 2 + 5, Math.PI, 0); ctx.lineTo(doorX + doorW + 5, base); ctx.closePath(); ctx.fill();
  g = ctx.createLinearGradient(0, doorTop, 0, base);
  g.addColorStop(0, "#f6c977"); g.addColorStop(1, "#b9773a");
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(doorX, base); ctx.lineTo(doorX, doorTop + doorW / 2); ctx.arc(doorX + doorW / 2, doorTop + doorW / 2, doorW / 2, Math.PI, 0); ctx.lineTo(doorX + doorW, base); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(90,50,20,0.35)"; ctx.fillRect(doorX, base - (base - doorTop) * 0.35, doorW, (base - doorTop) * 0.35);
  ctx.fillStyle = "#7a4b2a"; ctx.fillRect(doorX + doorW * 0.78, doorTop + doorW * 0.3, doorW * 0.22, base - doorTop - doorW * 0.3);
  ctx.fillStyle = "#e0b43c"; mkEllipse(ctx, doorX + doorW * 0.84, doorTop + (base - doorTop) * 0.6, 2, 2); ctx.fill();
  ctx.fillStyle = "#bfae8c"; ctx.fillRect(doorX - 6, base - 4, doorW + 12, 5);
  // lanterns either side of the door (lit at night: their glow comes from the place's lamps)
  for (const lx of [doorX - t * 0.16, doorX + doorW + t * 0.16]) {
    const ly = doorTop + t * 0.1;
    ctx.fillStyle = "#2b2b2b"; ctx.fillRect(lx - 1, ly - 6, 2, 6); mkRoundRect(ctx, lx - 5, ly, 10, 13, 2); ctx.fill();
    ctx.fillStyle = "#ffd98a"; ctx.fillRect(lx - 3, ly + 2, 6, 9);
  }
  // the kind's extra: a barber's pole by the door; a menu board for a restaurant
  if (o.kind === "barber") {
    const pw = t * 0.16, ph = t * 0.8, px = doorX - t * 0.42, py = doorTop + t * 0.42;
    ctx.save(); ctx.beginPath(); ctx.rect(px - pw / 2, py, pw, ph); ctx.clip();
    ctx.fillStyle = "#fff"; ctx.fillRect(px - pw / 2, py, pw, ph);
    const off = (mk.time * 14) % (pw * 2);
    for (let k = -4; k < 12; k++) { ctx.fillStyle = k % 2 ? "#d0342c" : "#2f5fb5"; ctx.beginPath(); const y0 = py + k * pw - off; ctx.moveTo(px - pw / 2, y0); ctx.lineTo(px + pw / 2, y0 - pw * 0.8); ctx.lineTo(px + pw / 2, y0 - pw * 0.3); ctx.lineTo(px - pw / 2, y0 + pw * 0.5); ctx.fill(); }
    ctx.restore();
    ctx.fillStyle = "#d9d9d9"; mkRoundRect(ctx, px - pw / 2 - 2, py - 4, pw + 4, 6, 3); ctx.fill(); mkRoundRect(ctx, px - pw / 2 - 2, py + ph - 2, pw + 4, 6, 3); ctx.fill();
  }
  if (o.kind === "food" && !o.empty) {
    const mx = doorX + doorW + t * 0.5, my = base - t * 0.55;
    ctx.fillStyle = "#6b4a2e"; ctx.beginPath(); ctx.moveTo(mx - t * 0.2, base); ctx.lineTo(mx - t * 0.12, my); ctx.lineTo(mx + t * 0.12, my); ctx.lineTo(mx + t * 0.2, base); ctx.lineWidth = 3; ctx.strokeStyle = "#6b4a2e"; ctx.stroke();
    ctx.fillStyle = "#2d3a33"; mkRoundRect(ctx, mx - t * 0.17, my - 2, t * 0.34, t * 0.4, 3); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.8)"; for (let k = 0; k < 4; k++) ctx.fillRect(mx - t * 0.11, my + 4 + k * t * 0.075, t * (k % 2 ? 0.16 : 0.22), 1.5);
  }
  ctx.restore();
}
// What you see through a shop's window.
function mkDrawShopWindow(ctx, o, x, y, w, h, side) {
  if (o.empty) { // (nobody there yet: paper on the glass, market-myrest.js)
    ctx.fillStyle = "#d9cdb4"; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "rgba(120,100,70,0.35)"; ctx.lineWidth = 1; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x, y + h * k / 4); ctx.lineTo(x + w, y + h * k / 4 - 3); ctx.stroke(); }
    return;
  }
  const t = MK.tile;
  if (o.kind === "barber") {
    if (side === 0) { // a mirror and a red chair
      ctx.fillStyle = "#c9b27a"; mkRoundRect(ctx, x + w * 0.25, y + h * 0.1, w * 0.5, h * 0.4, 5); ctx.fill();
      ctx.fillStyle = "#e9f6fb"; mkRoundRect(ctx, x + w * 0.29, y + h * 0.14, w * 0.42, h * 0.32, 4); ctx.fill();
      const cx = x + w * 0.5, cy = y + h * 0.7;
      ctx.fillStyle = "#b8282a"; mkRoundRect(ctx, cx - w * 0.16, cy - h * 0.18, w * 0.32, h * 0.2, 4); ctx.fill();
      ctx.fillStyle = "#d0342c"; mkRoundRect(ctx, cx - w * 0.2, cy, w * 0.4, h * 0.09, 3); ctx.fill();
      ctx.fillStyle = "#8a8f98"; ctx.fillRect(cx - 2, cy + h * 0.09, 4, h * 0.14);
    } else { // shelves with bottles, a towel
      for (const sy of [0.35, 0.65]) { ctx.fillStyle = "#8a6a4a"; ctx.fillRect(x + 4, y + h * sy, w - 8, 3); ["#2a9d8f", "#e76f51", "#264653", "#e9c46a"].forEach((c, k) => { ctx.fillStyle = c; mkRoundRect(ctx, x + 8 + k * (w - 16) / 4, y + h * sy - 12, 6, 12, 2); ctx.fill(); }); }
      ctx.fillStyle = "#ffffff"; ctx.fillRect(x + w * 0.3, y + h * 0.72, w * 0.4, h * 0.18);
    }
  } else if (o.kind === "clothes") {
    if (side === 0) { // a mannequin in a red dress
      const cx = x + w * 0.5;
      ctx.fillStyle = "#e8dccb"; mkEllipse(ctx, cx, y + h * 0.16, t * 0.09, t * 0.09); ctx.fill();
      ctx.fillStyle = "#d62828"; ctx.beginPath(); ctx.moveTo(cx - w * 0.14, y + h * 0.25); ctx.lineTo(cx + w * 0.14, y + h * 0.25); ctx.lineTo(cx + w * 0.26, y + h * 0.78); ctx.lineTo(cx - w * 0.26, y + h * 0.78); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#6b4a2e"; ctx.fillRect(cx - 1.5, y + h * 0.78, 3, h * 0.18);
    } else { // shirts on a rail
      ctx.fillStyle = "#8a8f98"; ctx.fillRect(x + 4, y + h * 0.18, w - 8, 2);
      ["#3a86ff", "#f2c94c", "#2a9d8f"].forEach((c, k) => { const sx = x + w * (0.22 + k * 0.28), sy = y + h * 0.2; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(sx - w * 0.11, sy); ctx.lineTo(sx + w * 0.11, sy); ctx.lineTo(sx + w * 0.09, sy + h * 0.5); ctx.lineTo(sx - w * 0.09, sy + h * 0.5); ctx.closePath(); ctx.fill(); });
    }
  } else { // a restaurant: a table with plates under a hanging lamp, people's heads
    const cx = x + w * 0.5;
    ctx.fillStyle = "#3a2a20"; ctx.fillRect(cx - 1, y, 2, h * 0.16);
    ctx.fillStyle = "#ffd98a"; ctx.beginPath(); ctx.moveTo(cx - w * 0.14, y + h * 0.26); ctx.lineTo(cx + w * 0.14, y + h * 0.26); ctx.lineTo(cx + w * 0.07, y + h * 0.15); ctx.lineTo(cx - w * 0.07, y + h * 0.15); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(90,50,30,0.55)"; mkEllipse(ctx, cx - w * 0.22, y + h * 0.5, w * 0.1, w * 0.1); ctx.fill(); mkEllipse(ctx, cx + w * 0.24, y + h * 0.52, w * 0.1, w * 0.1); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x + w * 0.12, y + h * 0.66, w * 0.76, h * 0.1);
    ctx.fillStyle = o.awning[0]; ctx.fillRect(x + w * 0.12, y + h * 0.74, w * 0.76, h * 0.05);
    ctx.fillStyle = "#f6f2ea"; mkEllipse(ctx, cx - w * 0.15, y + h * 0.66, w * 0.08, h * 0.03); ctx.fill(); mkEllipse(ctx, cx + w * 0.16, y + h * 0.66, w * 0.08, h * 0.03); ctx.fill();
    ctx.fillStyle = "#5a4a3a"; ctx.fillRect(cx - 1.5, y + h * 0.78, 3, h * 0.2);
  }
}
