// market-house.js — MARKET TRADERS: MY HOUSE, ON THE MAP (v 2026-12-23b).
// Daniel's sister: "My house should be at the bottom about between the nachlaot area and the shuk. It should be regular
// walking there just like the shuk instead of the weird house layout." Written by Claude.
//
// The house is a real building in Jerusalem's big place (market-map.js mkmJerusalem → mkmMyHouse here): stone walls,
// a door in the top wall right under my stall, and NO roof, so you see inside from above, like everything else on the
// map. You walk in through the door and around the room. Inside: patterned floor tiles, the back wall with 4 places
// for pictures, the window (curtains), the dresser (3 places on top) and 8 places on the floor. They're the same
// places and the same saved things as before (market-home.js: s.home = { wall: [4], window: [1], top: [3], floor: [8] }),
// so nothing anyone already put in their home is lost. Tap a place (an empty one shows a "+" while you're inside) →
// the same panel as before: pick a thing from your bag, or put it back. Big things on the floor block the way.
// My pets that stay home walk around inside, nap (in the pet bed if there is one), climb the cat tree, eat from the
// bowls, watch the fish. Tap one → its scene. Inside, three buttons at the bottom: 🐾 my pets (who stays home),
// 🛍️ where to buy things for a home, and 🏠 how cozy it is.
//
// Hooks (market-game.js calls them if they exist): mkHouseTick(dt) every frame; mkDrawHouseBack(ctx) before the
// people are drawn (the back wall, the window, the dresser, rugs, empty places); mkHouseSprites(sprites, ctx) (the
// furniture and the pets, sorted with the people); mkHouseTap(wx, wy, tx, ty) → true if it took the tap;
// mkInHouse() → am I inside?

// ---------- The layout (in squares, from the room's inside top-left corner = the house's x + 1, y + 2) ----------
// A thing's size on the map = its size in the old room (market-home.js, room units) × MKH_F map units.
const MKH_F = 0.36;
const MKH_LAYOUT = {
  wall: [[1.4, -0.92], [3.6, -0.92], [8.4, -0.92], [10.6, -0.92]], wallCap: 128,        // [x, y of the middle]
  win: { x: 6.0, top: -1.43, w: 1.42, h: 1.0 },                                         // on the back wall
  dresser: { x: 6.0, base: 0.9, size: 235, tiles: [[5, 0], [6, 0]] },
  top: [-0.5, 0, 0.5], topCap: 76,                                                       // x from the dresser's middle
  floor: [                                                                               // x, base (the foot), cap, the squares it fills
    { x: 1.0, base: 0.92, cap: 190, tiles: [[0, 0], [1, 0]] },
    { x: 3.3, base: 0.92, cap: 215, tiles: [[2, 0], [3, 0]] },
    { x: 8.7, base: 0.92, cap: 215, tiles: [[8, 0], [9, 0]] },
    { x: 10.9, base: 0.92, cap: 190, tiles: [[10, 0], [11, 0]] },
    { x: 6.0, base: 3.05, cap: 280, tiles: [[5, 2], [6, 2]] },
    { x: 1.6, base: 3.92, cap: 210, tiles: [[1, 3]] },
    { x: 10.0, base: 3.92, cap: 210, tiles: [[10, 3]] },
    { x: 4.6, base: 4.9, cap: 180, tiles: [[4, 4]] },
  ],
  bowls: [12.4, 4.86],
};

// ---------- Building it (called by mkmJerusalem in market-map.js) ----------
// H = { x, y, w, h, door: [x, width] }: the outside of the walls. The top wall is 2 squares thick (its inside face is
// what you see), the others 1.
function mkmMyHouse(B, H) {
  const { x, y, w, h } = H, [dx, dw] = H.door;
  // Anything the streets or the shuk put on this spot goes (pots, bins, a bush): the house stands here.
  B.z.things = B.z.things.filter((th) => !(th.x >= x && th.x < x + w && th.y >= y && th.y < y + h));
  if (B.z.decals) B.z.decals = B.z.decals.filter((d) => !(d.x >= x && d.x < x + w && d.y >= y && d.y < y + h));
  B.z.petSpots = (B.z.petSpots || []).filter((p) => !(p[0] >= x && p[0] < x + w && p[1] >= y && p[1] < y + h));
  B.z.people = (B.z.people || []).filter((p) => !(p[0] >= x && p[0] < x + w && p[1] >= y && p[1] < y + h));
  B.open(x, y, w, h);
  B.solid(x, y, w, 2); B.open(dx, y, dw, 2);           // the back wall, with the doorway
  B.solid(x, y, 1, h); B.solid(x + w - 1, y, 1, h);     // the sides
  B.solid(x, y + h - 1, w, 1);                          // the front
  const L = MKH_LAYOUT, ix = x + 1, iy = y + 2;
  for (const [tx, ty] of L.dresser.tiles) B.solid(ix + tx, iy + ty);
  B.thing("myhouse", x, y, w, h, { door: [dx, dw] });
  B.noFind(x, y - 1, w, h + 1); B.noWalk(x, y, w, h); // (no finds, and the crowd stays out of my house)
  B.point({ kind: "home", est: H.est || "big", x: dx, y: iy, box: [dx, y, dw, 2], walkin: true, door2: [dx, y - 1], house: [x, y, w, h] });
  B.lamp(ix + 3, iy + 2.2); B.lamp(ix + 9, iy + 2.2);
  B.z.house = { x, y, w, h, door: [dx, dw], ix, iy, iw: w - 2, ih: h - 3, est: H.est || "big" };
}

// The static part, drawn once into the map's picture: the floor, the walls, the doorway.
function mkmMyHouseDraw(ctx, th, R) {
  const t = MK.tile, rand = mkRand("myhouse" + R.z.country);
  const S = (typeof MK_HOME_STYLE !== "undefined" && MK_HOME_STYLE[R.z.country]) || { tiles: ["#e3d3b4", "#9a4f3a", "#3f6f6a", "#c9ae84"] };
  const X = th.x * t, Y = th.y * t, W = th.w * t, Hh = th.h * t;
  const [dx, dw] = th.door, DX = dx * t, DW = dw * t;
  const wall = R.S.walls[1] || "#e4d2ae", look = R.S.look;
  const cap = mkmMix(wall, "#ffffff", 0.35), capDark = mkmMix(wall, "#000000", 0.22);
  // the floor: patterned tiles (Jerusalem's old "balatot"), or the country's floor
  const fx = X + t * 0.55, fy = Y + t * 1.9, fw = W - t * 1.1, fh = Hh - t * 2.4;
  ctx.save(); ctx.beginPath(); ctx.rect(fx, fy, fw, fh); ctx.clip();
  ctx.translate(fx, fy); ctx.scale(0.42, 0.42);
  try {
    if (S.floor === "planks" || S.floor === "chevron") mkHomePlanks(ctx, 0, 0, fw / 0.42, fh / 0.42, S.wood || "#9a6a42", rand);
    else mkHomeTiles(ctx, 0, 0, fw / 0.42, fh / 0.42, S.tiles || ["#c8744a", "#b5643c", "#d28a5c", "#a85a36"], rand, S.floor === "barro" ? "barro" : "balatot");
  } catch (error) { if (typeof reportProblem === "function") reportProblem(error, "house floor"); }
  ctx.restore();
  // soft shadows on the floor along the walls
  mkmVGrad(ctx, fx, fy, fw, t * 0.6, [[0, "rgba(40,25,15,0.35)"], [1, "rgba(40,25,15,0)"]]);
  ctx.fillStyle = "rgba(40,25,15,0.18)"; ctx.fillRect(fx, fy, t * 0.25, fh);
  // the back wall: its top (seen from above), then its inside face (stone), a baseboard; the doorway is open
  const faceTop = Y + t * 0.5, faceH = t * 1.45;
  const segs = [[X, DX], [DX + DW, X + W]];
  for (const [a, b] of segs) {
    if (b <= a) continue;
    mkmWallFace(ctx, a, faceTop, b - a, faceH, wall, look, rand);
    ctx.fillStyle = cap; ctx.fillRect(a, Y, b - a, t * 0.5);
    ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(a, Y, b - a, 2);
    ctx.fillStyle = capDark; ctx.fillRect(a, faceTop - 3, b - a, 3);
    ctx.fillStyle = "#8a6a48"; ctx.fillRect(a, faceTop + faceH - 5, b - a, 5); // the baseboard
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(a, faceTop + faceH, b - a, 2);
  }
  // the doorway: a stone frame, the blue door standing open against the wall, a doormat
  ctx.fillStyle = mkmMix(wall, "#000000", 0.1); ctx.fillRect(DX - 4, Y, 4, faceTop + faceH - Y); ctx.fillRect(DX + DW, Y, 4, faceTop + faceH - Y);
  ctx.fillStyle = cap; ctx.fillRect(DX - 6, Y - 3, 8, t * 0.5); ctx.fillRect(DX + DW - 2, Y - 3, 8, t * 0.5);
  ctx.fillStyle = "#c9b48e"; ctx.fillRect(DX, faceTop + faceH - 6, DW, 6); // the threshold stone
  const doorC = (R.S.doors && R.S.doors[0]) || "#2f6f9a";
  ctx.fillStyle = mkmMix(doorC, "#000000", 0.15); ctx.fillRect(DX + DW + 4, faceTop + 4, t * 0.32, faceH - 10);
  ctx.fillStyle = doorC; ctx.fillRect(DX + DW + 6, faceTop + 6, t * 0.26, faceH - 14);
  ctx.fillStyle = "#e8c25a"; mkEllipse(ctx, DX + DW + 6 + t * 0.2, faceTop + faceH * 0.55, 2.2, 2.2); ctx.fill();
  ctx.fillStyle = "#8a4a2a"; mkRoundRect(ctx, DX + 6, faceTop + faceH + 4, DW - 12, t * 0.5, 5); ctx.fill();
  ctx.strokeStyle = "rgba(255,230,190,0.55)"; ctx.lineWidth = 1.5; mkRoundRect(ctx, DX + 10, faceTop + faceH + 8, DW - 20, t * 0.5 - 8, 4); ctx.stroke();
  // the side walls and the front wall: their tops, seen from above
  const side = (sx) => {
    ctx.fillStyle = cap; ctx.fillRect(sx, Y, t * 0.45, Hh);
    ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.fillRect(sx, Y, 2, Hh);
    ctx.fillStyle = capDark; ctx.fillRect(sx + t * 0.45 - 2, Y, 2, Hh);
    for (let yy = Y + t * 0.3; yy < Y + Hh; yy += t * 0.55) { ctx.fillStyle = "rgba(90,70,40,0.18)"; ctx.fillRect(sx, yy, t * 0.45, 1.2); }
  };
  side(X + t * 0.1); side(X + W - t * 0.55);
  const fy2 = Y + Hh - t * 0.62;
  ctx.fillStyle = cap; ctx.fillRect(X + t * 0.1, fy2, W - t * 0.2, t * 0.36);
  ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.fillRect(X + t * 0.1, fy2, W - t * 0.2, 2);
  mkmWallFace(ctx, X + t * 0.1, fy2 + t * 0.36, W - t * 0.2, Hh - (fy2 - Y) - t * 0.36, wall, look, rand); // its outside face
  // a little plant by the door, outside
  if (typeof mkmPot === "function") { try { mkmPot(ctx, DX - t * 0.45, Y - t * 0.05, 18, "terra", rand); } catch {} }
}
if (typeof MKM_KINDS !== "undefined") MKM_KINDS.myhouse = { draw: mkmMyHouseDraw };

// ---------- Where things are (map units) ----------

function mkHouse() { return mk.zone && mk.zone.house && (typeof mkOwnsHouse !== "function" || mkOwnsHouse(mk.zone.house.est)) ? mk.zone.house : null; } // (Market Traders 4: only once I bought it: market-own.js)
function mkInHouse() {
  const H = mkHouse();
  if (!H || !mk.me) return false;
  const tx = Math.floor(mk.me.x / MK.tile), ty = Math.floor(mk.me.y / MK.tile);
  return tx >= H.ix && tx < H.ix + H.iw && ty >= H.iy && ty < H.iy + H.ih;
}
// The places of the house, with what's in each, in map units: like mkHomeScene (market-home.js) but on the map.
function mkHouseScene() {
  const H = mkHouse(), t = MK.tile, L = MKH_LAYOUT, h = mkHomeSave(), list = [];
  if (!H) return list;
  const X = (v) => (H.ix + v) * t, Y = (v) => (H.iy + v) * t;
  const typeOf = (it) => (it && it.art && MK_HOME_TYPE[it.art.type]) || null;
  L.wall.forEach(([x, y], i) => {
    const it = mkItem(h.wall[i]), T = typeOf(it);
    const size = Math.min(L.wallCap, (T && T.size) || L.wallCap) * MKH_F, cap = L.wallCap * MKH_F;
    list.push({ kind: "wall", i, it, x: X(x), y: Y(y), size, cap, rect: [X(x) - cap * 0.45, Y(y) - cap * 0.45, X(x) + cap * 0.45, Y(y) + cap * 0.45] });
  });
  const w = L.win;
  list.push({ kind: "window", i: 0, it: mkItem(h.window[0]), x: X(w.x), y: Y(w.top + w.h / 2), rect: [X(w.x - w.w / 2) - 6, Y(w.top) - 4, X(w.x + w.w / 2) + 6, Y(w.top + w.h) + 4] });
  const D = L.dresser, dSize = D.size * MKH_F, topBase = Y(D.base) - dSize * 0.29;
  L.top.forEach((dx, i) => {
    const it = mkItem(h.top[i]), T = typeOf(it), cap = L.topCap * MKH_F;
    const size = Math.min(cap * 1.15, ((T && T.size) || L.topCap) * MKH_F);
    const x = X(D.x) + dx * t * 0.72;
    list.push({ kind: "top", i, it, x, base: topBase, size, cap, rect: [x - cap * 0.45, topBase - cap * 0.95, x + cap * 0.45, topBase + 6] });
  });
  L.floor.forEach((f, i) => {
    const it = mkItem(h.floor[i]), T = typeOf(it), cap = f.cap * MKH_F;
    const size = Math.min(cap, ((T && T.size) || f.cap) * MKH_F);
    const x = X(f.x), base = Y(f.base);
    const b = (T && T.box) || [40, -30];
    const rect = it ? [x - b[0] * size / 100, base + (b[1] - MKH_G) * size / 100, x + b[0] * size / 100, base + 4] : [x - cap * 0.34, base - cap * 0.42, x + cap * 0.34, base + 6];
    list.push({ kind: "floor", i, it, x, base, size, cap, under: Boolean(T && T.under), tiles: f.tiles.map(([a, c]) => [H.ix + a, H.iy + c]), rect });
  });
  return list;
}

// ---------- Every frame ----------

const mkh = { pets: new Map(), inside: false, solidKey: "", bar: null, t: 0 };

function mkHouseTick(dt) {
  const H = mkHouse();
  if (!H) { if (mkh.bar) mkh.bar.hidden = true; mkh.inside = false; return; }
  mkh.t += dt;
  const scene = mkHouseScene();
  mkHouseSolid(H, scene);
  try { mkHouseMovePets(dt, H, scene); } catch (error) { reportProblem(error, "house pets"); }
  const inside = mkInHouse();
  if (inside !== mkh.inside) { mkh.inside = inside; if (inside) mkHouseEnter(); }
  mkHouseBar(inside && !mk.scene);
}

// Big things on the floor block the way (a rug doesn't).
function mkHouseSolid(H, scene) {
  const z = mk.zone, key = scene.filter((sp) => sp.kind === "floor").map((sp) => (sp.it && !sp.under ? sp.it.id : "")).join("|");
  if (key === mkh.solidKey && mkh.solidZone === z) return;
  mkh.solidKey = key; mkh.solidZone = z;
  const me = [Math.floor(mk.me.x / MK.tile), Math.floor(mk.me.y / MK.tile)];
  for (const sp of scene) {
    if (sp.kind !== "floor") continue;
    const block = Boolean(sp.it && !sp.under);
    for (const [tx, ty] of sp.tiles) if (!(tx === me[0] && ty === me[1])) z.solid[ty * z.w + tx] = block ? 1 : 0;
  }
}

// Coming in: "your home is empty" (and where to buy things), and a cozy home makes the pets in it happier (once a day).
function mkHouseEnter() {
  const h = mkHomeSave();
  try { playSound("swish", 0.5); } catch {}
  const empty = !Object.keys(MK_HOME_SPOTS).some((kind) => h[kind].some((id) => id && mkItem(id)));
  if (empty) {
    const names = mkHomeShops().slice(0, 4).map((x) => x.names);
    if (names.length) mkHint(`Your home is empty! Tap a + to put something there. Buy things for it at: ${names.map((n) => n[0]).join(", ")}`, `הַבַּיִת רֵיק! לוֹחֲצִים עַל + כְּדֵי לָשִׂים שָׁם מַשֶּׁהוּ. קוֹנִים לוֹ דְּבָרִים אֵצֶל: ${names.map((n) => n[1]).join(", ")}`);
  }
  const cozy = mkHomeCozy(), home = mkHomePets();
  if (home.length && cozy >= 2 && typeof mkDay === "function" && h.day !== mkDay()) {
    h.day = mkDay();
    for (const pet of home) pet.love = Math.min(10, (pet.love || 0) + cozy * 0.2);
    showToast("🐾 Your pets love their cozy home!", "🐾 הַחַיּוֹת אוֹהֲבוֹת אֶת הַבַּיִת הַנָּעִים!");
  }
  mkStore();
}

// The buttons at the bottom while I'm inside: 🐾 pets, 🛍️ where to buy, 🏠 how cozy.
function mkHouseBar(show) {
  if (!show) { if (mkh.bar) mkh.bar.hidden = true; return; }
  if (!mkh.bar) {
    mkh.bar = mkNode("div", "mk-house-bar");
    mkEl.append(mkh.bar);
  }
  const pets = mkSave().pets.length, cozy = mkHomeCozy();
  const key = pets + "|" + cozy + "|" + (typeof COURSE !== "undefined" ? COURSE.id : "");
  if (mkh.bar.dataset.key !== key) {
    mkh.bar.dataset.key = key;
    mkh.bar.replaceChildren();
    const hearts = "❤️".repeat(cozy) + "🤍".repeat(5 - cozy);
    for (const [en, he, go] of [
      [`🐾 Pets${pets ? " " + pets : ""}`, `🐾 חַיּוֹת${pets ? " " + pets : ""}`, mkHomeOpenPets],
      ["🛍️ Where to buy", "🛍️ אֵיפֹה קוֹנִים", mkHomeOpenShops],
      [`🏠 ${hearts}`, `🏠 ${hearts}`, () => showToast(`🏠 Cozy home: ${cozy}/5. Fill the empty places (+) to make it cozier.`, `🏠 בַּיִת נָעִים: ${cozy}/5. מְמַלְּאִים אֶת הַמְּקוֹמוֹת הָרֵיקִים (+) כְּדֵי שֶׁיִּהְיֶה נָעִים יוֹתֵר.`)],
    ]) {
      const b = mkNode("button", "mk-house-btn");
      b.type = "button";
      if (en === he) b.textContent = en; else setBilingual(b, en, he);
      b.addEventListener("click", () => { if (mk.busy || mk.scene) return; try { unlockSpeech(); } catch {} go(); });
      mkh.bar.append(b);
    }
  }
  mkh.bar.hidden = false;
}

// ---------- My pets at home ----------

function mkHousePetH(pet) { return MK.tile * 1.4 * ((typeof MK_PET_KINDS !== "undefined" && MK_PET_KINDS[pet.kind] && MK_PET_KINDS[pet.kind].size) || 0.45); }
// A free spot on the floor (map units), not in the furniture.
function mkHouseFreeSpot(H) {
  const z = mk.zone;
  for (let tries = 0; tries < 30; tries++) {
    const tx = H.ix + Math.floor(Math.random() * H.iw), ty = H.iy + 1 + Math.floor(Math.random() * (H.ih - 1));
    if (!z.solid[ty * z.w + tx]) return [(tx + 0.2 + Math.random() * 0.6) * MK.tile, (ty + 0.55 + Math.random() * 0.3) * MK.tile];
  }
  return [(H.ix + H.iw / 2) * MK.tile, (H.iy + H.ih - 0.5) * MK.tile];
}
function mkHousePetThink(pet, st, H, scene) {
  const t = MK.tile, L = MKH_LAYOUT;
  const find = (type) => scene.find((sp) => sp.kind === "floor" && sp.it && sp.it.art && sp.it.art.type === type);
  const bed = find("petbed"), tree = find("cattree"), toy = find("toybox"), tank = find("fishtank"), cage = find("birdcage");
  if (mkh.bed === pet) mkh.bed = null;
  st.perch = null; st.target = null;
  const opts = [["wander", 3], ["sit", 2], ["eat", 1]];
  if (bed && !mkh.bed) opts.push(["bed", 4]); else opts.push(["nap", 1.5]);
  if (toy) opts.push(["play", 2]);
  if (tree && pet.kind === "cat") opts.push(["climb", 3]);
  if (tank && (pet.kind === "cat" || pet.kind === "dog")) opts.push(["watch", 1.5]);
  if (cage && pet.kind === "parrot") opts.push(["cage", 5]);
  let r = Math.random() * opts.reduce((a, o) => a + o[1], 0), act = "wander";
  for (const [o, w] of opts) { r -= w; if (r <= 0) { act = o; break; } }
  st.act = act; st.going = true;
  const bowls = [(H.ix + L.bowls[0]) * t, (H.iy + L.bowls[1]) * t];
  if (act === "wander" || act === "nap") [st.tx, st.ty] = mkHouseFreeSpot(H);
  else if (act === "sit") { st.tx = st.x; st.ty = st.y; }
  else if (act === "eat") { st.tx = bowls[0] + (Math.random() < 0.5 ? -0.4 : 0.4) * t; st.ty = bowls[1] + 2; }
  else if (act === "bed") { mkh.bed = pet; st.tx = bed.x; st.ty = bed.base - bed.size * 0.06; st.target = bed; }
  else if (act === "play") { st.tx = toy.x + (Math.random() < 0.5 ? -1 : 1) * (toy.rect[2] - toy.rect[0]) * 0.6; st.ty = toy.base + 4; }
  else if (act === "climb") { st.tx = tree.x - 0.3 * tree.size; st.ty = tree.base + 4; st.target = tree; }
  else if (act === "watch") { st.tx = tank.x + (Math.random() - 0.5) * t * 0.5; st.ty = tank.base + t * 0.55; }
  else if (act === "cage") { st.tx = cage.x + t * 0.3; st.ty = cage.base + 4; st.target = cage; }
}
function mkHousePetArrive(pet, st) {
  const T = mkh.t, rand = (a, b) => a + Math.random() * (b - a);
  st.going = false;
  if (st.act === "wander") { st.pose = "sit"; st.until = T + rand(0.6, 2); }
  else if (st.act === "sit") { st.pose = "sit"; st.dir = "down"; st.until = T + rand(2.5, 5); }
  else if (st.act === "nap") { st.pose = "sleep"; st.until = T + rand(6, 10); }
  else if (st.act === "eat") { st.pose = "eat"; st.dir = "up"; st.until = T + rand(2.5, 4); }
  else if (st.act === "bed") { st.pose = "sleep"; st.until = T + rand(8, 15); st.sortY = st.target.base + 2; }
  else if (st.act === "play") { st.pose = "happy"; st.until = T + rand(2, 3.5); }
  else if (st.act === "watch") { st.pose = "sit"; st.dir = "up"; st.until = T + rand(4, 7); }
  else if (st.act === "climb" && st.target) { const tr = st.target; st.perch = { x: tr.x - 0.16 * tr.size, y: tr.base - 0.54 * tr.size, sortY: tr.base + 2 }; st.pose = Math.random() < 0.5 ? "sleep" : "sit"; st.dir = "down"; st.until = T + rand(6, 12); }
  else if (st.act === "cage" && st.target) { const cg = st.target; st.perch = { x: cg.x, y: cg.base - 0.91 * cg.size, sortY: cg.base + 2 }; st.pose = "sit"; st.dir = "down"; st.until = T + rand(8, 14); }
  else { st.pose = "sit"; st.until = T + 2; }
}
function mkHouseMovePets(dt, H, scene) {
  const home = mkHomePets();
  for (const pet of [...mkh.pets.keys()]) if (!home.includes(pet) || mkh.pets.get(pet).zone !== mk.zone) { if (mkh.bed === pet) mkh.bed = null; mkh.pets.delete(pet); }
  for (const pet of home) {
    let st = mkh.pets.get(pet);
    if (!st) {
      const [x, y] = mkHouseFreeSpot(H);
      st = { zone: mk.zone, x, y, tx: x, ty: y, dir: "down", step: 0, pose: "sit", until: mkh.t + 0.5 + Math.random() * 2, going: false, act: "sit" };
      mkh.pets.set(pet, st);
    }
    if (!st.going && mkh.t > st.until) { st.sortY = null; mkHousePetThink(pet, st, H, scene); }
    if (st.going) {
      const dx = st.tx - st.x, dy = st.ty - st.y, d = Math.hypot(dx, dy);
      const speed = (pet.kind === "tortoise" ? 0.35 : pet.kind === "hedgehog" ? 0.7 : pet.kind === "parrot" ? 0.9 : 1.15) * MK.tile;
      if (d < 2) { st.x = st.tx; st.y = st.ty; mkHousePetArrive(pet, st); }
      else {
        const sp = Math.min(d, speed * dt);
        st.x += dx / d * sp; st.y += dy / d * sp;
        st.dir = Math.abs(dx) > Math.abs(dy) * 0.8 ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
        st.step += dt * 3; st.pose = "walk";
      }
    }
  }
}

// ---------- Drawing (every frame, on the map) ----------

function mkHouseInView(H, cam) {
  const t = MK.tile, W = mkCanvas.width / mk.cam.s, Hc = mkCanvas.height / mk.cam.s;
  return !((H.x + H.w) * t < cam.x - t || H.x * t > cam.x + W + t || (H.y + H.h) * t < cam.y - t * 3 || H.y * t > cam.y + Hc + t);
}
// A thing from the house (its picture from market-home.js) at (x, y) map units: standing on its foot, or centered.
function mkHouseDrawThing(ctx, it, x, y, size, standing, extra) {
  return mkHomeDrawThing(ctx, { k: mk.cam.s }, it, x, y, size, standing, extra);
}
// An empty place's "+" (market-home.js mkHomeEmpty, drawn in room units, shrunk to the map).
function mkHouseEmpty(ctx, kind, sp) {
  ctx.save();
  ctx.translate(sp.x, kind === "wall" ? sp.y : sp.base);
  ctx.scale(MKH_F, MKH_F);
  try { mkHomeEmpty(ctx, kind, { x: 0, y: 0, base: 0, cap: sp.cap / MKH_F, i: sp.i }, mkh.t); } catch (error) { reportProblem(error, "house empty"); }
  ctx.restore();
}

// The back wall's things (pictures, the window, curtains), the dresser and what's on it, rugs, empty places.
function mkDrawHouseBack(ctx) {
  const H = mkHouse();
  if (!H || !mkHouseInView(H, mk.cam)) return;
  const t = MK.tile, L = MKH_LAYOUT, scene = mkHouseScene(), plus = mkInHouse();
  const n = typeof mkNight === "function" ? Math.max(0, Math.min(1, mkNight())) : 0;
  // the window: the sky (by the clock), a frame, the sill
  const w = L.win, wx = (H.ix + w.x - w.w / 2) * t, wy = (H.iy + w.top) * t, ww = w.w * t, wh = w.h * t;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(wx, wy + wh); ctx.lineTo(wx, wy + ww / 2); ctx.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); ctx.lineTo(wx + ww, wy + wh); ctx.closePath();
  const sky = ctx.createLinearGradient(0, wy, 0, wy + wh);
  sky.addColorStop(0, n > 0.5 ? "#1a2350" : "#8cc8ee"); sky.addColorStop(1, n > 0.5 ? "#2f3a70" : "#e8f2f0");
  ctx.fillStyle = sky; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = n > 0.5 ? "rgba(255,230,160,0.8)" : "#d9c7a0"; // the houses across the street
  for (let i = 0; i < 4; i++) ctx.fillRect(wx + i * ww / 4 + 2, wy + wh * (0.55 + (i % 2) * 0.1), ww / 4 - 4, wh);
  if (n > 0.5) { ctx.fillStyle = "#fff6d8"; for (let i = 0; i < 6; i++) ctx.fillRect(wx + (i * 37 % ww), wy + 6 + (i * 13 % (wh * 0.4)), 2, 2); }
  ctx.restore();
  const frame = (typeof MK_HOME_STYLE !== "undefined" && MK_HOME_STYLE[mk.country] && MK_HOME_STYLE[mk.country].frame) || "#3e7896";
  ctx.strokeStyle = frame; ctx.lineWidth = 4; ctx.stroke();
  ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy + 4); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh * 0.58); ctx.lineTo(wx + ww, wy + wh * 0.58); ctx.stroke();
  ctx.fillStyle = "#d8c9a8"; ctx.fillRect(wx - 5, wy + wh - 2, ww + 10, 5);
  ctx.restore();
  const hourNow = typeof mkHour === "function" ? mkHour() : 10;
  for (const sp of scene) {
    if (sp.kind === "window") {
      if (sp.it) { const S2 = ww * 1.4; mkHouseDrawThing(ctx, sp.it, sp.x, wy - t * 0.12 + S2 * 0.44, S2, false, { room: true }); }
      else if (plus) mkHouseEmpty(ctx, "wall", { ...sp, cap: t * 0.7 });
    } else if (sp.kind === "wall") {
      if (!sp.it) { if (plus) mkHouseEmpty(ctx, "wall", sp); continue; }
      const T = sp.it.art.type, hands = typeof MK_HOME_HANDS !== "undefined" && MK_HOME_HANDS[T];
      mkHouseDrawThing(ctx, sp.it, sp.x, sp.y, sp.size, false, hands ? { noHands: true } : null);
      if (hands && typeof mkhHands === "function") mkhHands(ctx, sp.x + hands[0] * sp.size / 100, sp.y + hands[1] * sp.size / 100, hands[2] * sp.size / 100, hourNow);
    }
  }
  // the dresser, against the wall under the window, and the things on it
  const D = L.dresser, size = D.size * MKH_F, S = mkHomeStyle();
  const pic = mkHomeSprite({ art: "home", type: "dresser", wood: S.dresser, c: S.dresserC }, "dresser-" + mk.country, size * mk.cam.s);
  const dX = (H.ix + D.x) * t, dB = (H.iy + D.base) * t;
  ctx.drawImage(pic, dX - size / 2, dB - size * MKH_G / 100 - size / 2, size, size);
  for (const sp of scene) {
    if (sp.kind !== "top") continue;
    if (!sp.it) { if (plus) mkHouseEmpty(ctx, "top", sp); continue; }
    mkHouseDrawThing(ctx, sp.it, sp.x, sp.base, sp.size, true);
  }
  // rugs (under everything) and the empty places on the floor
  for (const sp of scene) {
    if (sp.kind !== "floor") continue;
    if (!sp.it) { if (plus) mkHouseEmpty(ctx, "floor", sp); continue; }
    if (sp.under) mkHouseDrawThing(ctx, sp.it, sp.x, sp.base, sp.size, true);
  }
  // the food and water bowls
  const bx = (H.ix + L.bowls[0]) * t, by = (H.iy + L.bowls[1]) * t;
  for (const [ox, col] of [[-7, "#c0392b"], [7, "#2f6fb0"]]) {
    ctx.fillStyle = "rgba(0,0,0,0.2)"; mkEllipse(ctx, bx + ox + 1, by + 2, 7, 2.5); ctx.fill();
    ctx.fillStyle = col; mkEllipse(ctx, bx + ox, by, 7, 3.2); ctx.fill();
    ctx.fillStyle = ox < 0 ? "#8a5a32" : "#9fd8f2"; mkEllipse(ctx, bx + ox, by - 1, 5, 1.8); ctx.fill();
  }
  // the house's name over the door (outside)
  const [ddx, ddw] = H.door, lx = (ddx + ddw / 2) * t, ly = (H.y - 0.15) * t;
  const name = typeof mkHomeName === "function" ? mkHomeName() : ["🏠", ""];
  ctx.font = `700 ${Math.round(t * 0.26)}px Rubik, sans-serif`; ctx.textAlign = "center"; ctx.direction = mkRtl() ? "rtl" : "ltr";
  const label = `🏠 ${name[0]}`, lw = ctx.measureText(label).width + 14;
  ctx.fillStyle = "rgba(232,244,255,0.95)"; mkRoundRect(ctx, lx - lw / 2, ly - t * 0.24, lw, t * 0.34, 6); ctx.fill();
  ctx.strokeStyle = "rgba(42,93,138,0.7)"; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = "#173a5e"; ctx.fillText(label, lx, ly);
  ctx.direction = "ltr"; ctx.textAlign = "start";
}

// The furniture that stands, and my pets at home: sorted with the people (back to front).
function mkHouseSprites(sprites, ctx) {
  const H = mkHouse();
  if (!H || !mkHouseInView(H, mk.cam)) return;
  for (const sp of mkHouseScene()) {
    if (sp.kind !== "floor" || !sp.it || sp.under) continue;
    sprites.push({ y: sp.base - 2, draw: () => mkHouseDrawThing(ctx, sp.it, sp.x, sp.base, sp.size, true) });
  }
  mkh.drawn = [];
  for (const [pet, st] of mkh.pets) {
    const x = st.perch ? st.perch.x : st.x, y = st.perch ? st.perch.y : st.y, ph = mkHousePetH(pet);
    mkh.drawn.push({ pet, x, y, h: ph });
    sprites.push({ y: st.perch ? st.perch.sortY : st.sortY || y, draw: () => {
      try { mkDrawPet(ctx, x, y, ph, pet, st.dir, st.pose === "walk" ? st.step : mkh.t, st.pose); } catch (error) { reportProblem(error, "house pet"); }
      if (st.pose === "sleep") { ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.font = `bold ${Math.round(ph * 0.3)}px Rubik, sans-serif`; ctx.textAlign = "center"; const z = (mkh.t * 0.7) % 1; ctx.globalAlpha = 1 - z; ctx.fillText("z", x + ph * 0.35 + z * 6, y - ph * 0.6 - z * 12); ctx.globalAlpha = 1; ctx.textAlign = "start"; }
      if (st.pose === "happy") { ctx.font = `${Math.round(ph * 0.3)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("💕", x, y - ph * 0.85 - Math.sin(mkh.t * 4) * 2); ctx.textAlign = "start"; }
    } });
  }
}

// ---------- Tapping in the house ----------

// Walk next to a place, then open it.
function mkHouseWalkThen(tiles, x, base, then) {
  const z = mk.zone, H = mkHouse();
  const me = [Math.floor(mk.me.x / MK.tile), Math.floor(mk.me.y / MK.tile)];
  const ok = (a, b) => a >= H.ix && a < H.ix + H.iw && b >= H.iy && b < H.iy + H.ih && !mkSolid(z, a, b);
  const cx = Math.floor(x / MK.tile), cy = Math.floor(base / MK.tile);
  const tries = [];
  for (const [a, b] of tiles.length ? tiles : [[cx, cy]]) tries.push([a, b + 1], [a - 1, b], [a + 1, b], [a, b]);
  tries.push([cx, cy + 1], [cx, cy + 2], [cx - 1, cy + 1], [cx + 1, cy + 1]);
  const free = tries.filter(([a, b]) => ok(a, b)).sort((p, q) => Math.hypot(p[0] - me[0], p[1] - me[1]) - Math.hypot(q[0] - me[0], q[1] - me[1]));
  for (const [a, b] of free) if (mkWalkTo(a, b, () => { mk.me.dir = "up"; then(); })) return;
  then();
}
function mkHouseTap(wx, wy) {
  const H = mkHouse();
  if (!H) return false;
  const t = MK.tile;
  if (wx < H.x * t || wx > (H.x + H.w) * t || wy < (H.y - 0.5) * t || wy > (H.y + H.h) * t) return false;
  // a pet
  for (const d of [...(mkh.drawn || [])].sort((a, b) => b.y - a.y)) {
    if (Math.hypot(wx - d.x, wy - (d.y - d.h * 0.4)) < Math.max(t * 0.45, d.h * 0.6)) { mkOpenPet(d.pet, null); return true; }
  }
  // a place (the front ones first)
  const scene = mkHouseScene().sort((a, b) => (b.base || b.y) - (a.base || a.y));
  const inRect = (sp, pad = 0) => wx >= sp.rect[0] - pad && wx <= sp.rect[2] + pad && wy >= sp.rect[1] - pad && wy <= sp.rect[3] + pad;
  const hit = scene.find((sp) => !sp.under && inRect(sp)) || scene.find((sp) => sp.under && inRect(sp, 6));
  if (hit) {
    const tiles = hit.kind === "floor" ? hit.tiles : [];
    mkHouseWalkThen(tiles, hit.x, hit.kind === "wall" || hit.kind === "window" ? (H.iy + 0.5) * t : hit.base, () => mkHomeOpenSpot(hit.kind, hit.i));
    return true;
  }
  // the dresser itself: its first empty place
  const D = MKH_LAYOUT.dresser, dX = (H.ix + D.x) * t, dB = (H.iy + D.base) * t, size = D.size * MKH_F;
  if (Math.abs(wx - dX) < size * 0.47 && wy > dB - size * 0.4 && wy < dB + 4) {
    const h = mkHomeSave(); const i = Math.max(0, h.top.findIndex((id) => !id));
    mkHouseWalkThen(D.tiles.map(([a, b]) => [H.ix + a, H.iy + b]), dX, dB, () => mkHomeOpenSpot("top", i));
    return true;
  }
  return false;
}
