// market-house.js — MARKET TRADERS: MY HOUSE, ON THE MAP (v 2026-12-23b; rooms since 2026-12-25a). Written by Claude.
//
// What's in my house and how it behaves: the places for pictures, windows, the dresser and the floor (saved in
// s.home = { wall, window, top, floor }, market-home.js mkHomeSave; the first ones are the same places as always, so
// nothing anyone put in their home is lost), the furniture that blocks the way, and my pets who live there (they walk
// from room to room through the doorways, nap, climb the cat tree, eat, watch the fish). The rooms themselves (walls,
// floors, kitchen, bathroom, where each place is) are built in market-rooms.js: z.house = { x, y, w, h, ix, iy, iw, ih,
// est, layout }. Tap a place (an empty one shows a "+") → a panel: pick a thing from your bag, or put it back.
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

// The layout of the house I'm in (market-rooms.js: every house has its own rooms), else the old one above.
function mkHouseLayout() { const H = mk.zone && mk.zone.house; return (H && H.layout) || MKH_LAYOUT; }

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
  const H = mkHouse(), t = MK.tile, L = mkHouseLayout(), h = mkHomeSave(), list = [];
  if (!H) return list;
  const X = (v) => (H.ix + v) * t, Y = (v) => (H.iy + v) * t;
  const typeOf = (it) => mkHomeType(it); // (market-exit.js: also stall furniture and decorations)
  L.wall.forEach((W, i) => {
    const [x, y] = W, it = mkItem(h.wall[i]), T = typeOf(it);
    const size = Math.min(L.wallCap, (T && T.size) || L.wallCap) * MKH_F, cap = L.wallCap * MKH_F;
    list.push({ kind: "wall", i, it, room: W.room, more: W.more, x: X(x), y: Y(y), size, cap, rect: [X(x) - cap * 0.45, Y(y) - cap * 0.45, X(x) + cap * 0.45, Y(y) + cap * 0.45] });
  });
  (L.wins || [L.win]).forEach((w, i) => list.push({ kind: "window", i, w, it: mkItem(h.window[i]), x: X(w.x), y: Y(w.top + w.h / 2), rect: [X(w.x - w.w / 2) - 6, Y(w.top) - 4, X(w.x + w.w / 2) + 6, Y(w.top + w.h) + 4] }));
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
    list.push({ kind: "floor", i, it, room: f.room, more: f.more, face: f.face || "down", small: Boolean(T && T.small), x, base, size, cap, under: Boolean(T && T.under), tiles: f.tiles.map(([a, c]) => [H.ix + a, H.iy + c]), rect });
  });
  return mkHouseShowMore(list); // (extra places only when the usual ones are taken: market-homeplus.js)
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

// Big things on the floor block the way (a rug or a small thing doesn't).
function mkHouseSolid(H, scene) {
  const z = mk.zone, big = (sp) => Boolean(sp && sp.it && !sp.under && !sp.small), at = new Map();
  for (const sp of scene) if (sp.kind === "floor") at.set(sp.i, sp);
  const floor = mkHouseLayout().floor, key = floor.map((f, i) => (big(at.get(i)) ? 1 : 0)).join("");
  if (key === mkh.solidKey && mkh.solidZone === z) return;
  mkh.solidKey = key; mkh.solidZone = z;
  const me = [Math.floor(mk.me.x / MK.tile), Math.floor(mk.me.y / MK.tile)];
  floor.forEach((f, i) => { // (all of them: also an extra place that isn't shown any more)
    for (const [a, c] of f.tiles) { const tx = H.ix + a, ty = H.iy + c; if (!(tx === me[0] && ty === me[1])) z.solid[ty * z.w + tx] = big(at.get(i)) ? 1 : 0; }
  });
}

// Coming in: "your home is empty" (and where to buy things), and a cozy home makes the pets in it happier (once a day).
function mkHouseEnter() {
  const h = mkHomeSave();
  try { playSound("swish", 0.5); } catch {}
  const empty = !Object.keys(MK_HOME_SPOTS).some((kind) => h[kind].some((id) => id && mkItem(id)));
  if (empty) {
    const names = mkHomeShops().slice(0, 4).map((x) => x.names);
    if (names.length) mkHint(`Tap + to put something here. Shops: ${names.map((n) => n[0]).join(", ")}`, `לוֹחֲצִים עַל + כְּדֵי לָשִׂים כָּאן מַשֶּׁהוּ. חֲנֻיּוֹת: ${names.map((n) => n[1]).join(", ")}`);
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
function mkHouseFreeSpot(H, from) {
  const z = mk.zone, spot = mkHousePetSpot(H, from); // (behind closed doors: only the part where it is)
  if (spot) return spot;
  if (from) return [from.x, from.y];
  for (let tries = 0; tries < 30; tries++) {
    const tx = H.ix + Math.floor(Math.random() * H.iw), ty = H.iy + 1 + Math.floor(Math.random() * (H.ih - 1));
    if (!z.solid[ty * z.w + tx]) return [(tx + 0.2 + Math.random() * 0.6) * MK.tile, (ty + 0.55 + Math.random() * 0.3) * MK.tile];
  }
  return [(H.ix + H.iw / 2) * MK.tile, (H.iy + H.ih - 0.5) * MK.tile];
}
function mkHousePetThink(pet, st, H, scene) {
  const t = MK.tile, L = mkHouseLayout();
  // (only what it can walk to: a closed door keeps it in its part of the house; each bed is for one pet)
  const part = mkHouseRegionAt(st.x, st.y), all = scene.filter((sp) => sp.kind === "floor" && sp.it && mkHouseRegionAt(sp.x, sp.base - 4) === part);
  const some = (ok) => { const l = all.filter(ok); return l[Math.floor(Math.random() * l.length)]; };
  const find = (type) => some((sp) => sp.it.art && sp.it.art.art === "home" && sp.it.art.type === type);
  mkh.beds = mkh.beds || new Map();
  for (const [i, p] of mkh.beds) if (p === pet || !mkh.pets.has(p)) mkh.beds.delete(i);
  const bed = some((sp) => mkHomeIsBed(sp.it) && !mkh.beds.has(sp.i)), tree = find("cattree"), toy = some((sp) => mkHomeIsToy(sp.it)), tank = find("fishtank"), cage = find("birdcage"), post = some((sp) => sp.it.id === "scratcher");
  st.perch = null; st.target = null;
  const opts = [["wander", 3], ["sit", 2]];
  if (mkHouseRegionAt((H.ix + L.bowls[0]) * t, (H.iy + L.bowls[1]) * t) === part) opts.push(["eat", 1]);
  if (post && (pet.kind === "cat" || pet.kind === "fox" || pet.kind === "dog")) opts.push(["scratch", pet.kind === "cat" ? 3 : 1]);
  if (bed) opts.push(["bed", 4]); else opts.push(["nap", 1.5]);
  if (toy) opts.push(["play", 2]);
  if (tree && (pet.kind === "cat" || pet.kind === "squirrel")) opts.push(["climb", 3]);
  if (tank && (pet.kind === "cat" || pet.kind === "dog")) opts.push(["watch", 1.5]);
  if (cage && pet.kind === "parrot") opts.push(["cage", 5]);
  let r = Math.random() * opts.reduce((a, o) => a + o[1], 0), act = "wander";
  for (const [o, w] of opts) { r -= w; if (r <= 0) { act = o; break; } }
  st.act = act; st.going = true;
  const bowls = [(H.ix + L.bowls[0]) * t, (H.iy + L.bowls[1]) * t];
  if (act === "wander" || act === "nap") [st.tx, st.ty] = mkHouseFreeSpot(H, st);
  else if (act === "scratch") { st.tx = post.x + (Math.random() < 0.5 ? -1 : 1) * post.size * 0.3; st.ty = post.base + 3; }
  else if (act === "sit") { st.tx = st.x; st.ty = st.y; }
  else if (act === "eat") { st.tx = bowls[0] + (Math.random() < 0.5 ? -0.4 : 0.4) * t; st.ty = bowls[1] + 2; }
  else if (act === "bed") { mkh.beds.set(bed.i, pet); st.tx = bed.x; st.ty = bed.base - bed.size * 0.06; st.target = bed; }
  else if (act === "play") { st.tx = toy.x + (Math.random() < 0.5 ? -1 : 1) * (toy.rect[2] - toy.rect[0]) * 0.6; st.ty = toy.base + 4; }
  else if (act === "climb") { st.tx = tree.x - 0.3 * tree.size; st.ty = tree.base + 4; st.target = tree; }
  else if (act === "watch") { st.tx = tank.x + (Math.random() - 0.5) * t * 0.5; st.ty = tank.base + t * 0.55; }
  else if (act === "cage") { st.tx = cage.x + t * 0.3; st.ty = cage.base + 4; st.target = cage; }
}
// The way there around the walls and the furniture (2026-12-25a: houses have rooms now): st.route = points to walk by.
function mkHousePetRoute(st) {
  const z = mk.zone, t = MK.tile, tile = (x, y) => [Math.floor(x / t), Math.floor(y / t)];
  st.route = null;
  const a = tile(st.x, st.y);
  let b = tile(st.tx, st.ty);
  if (a[0] === b[0] && a[1] === b[1]) return;
  if (mkSolid(z, b[0], b[1])) { // (a bed, the cat tree…: the free square nearest to it)
    const near = [[0, 1], [-1, 0], [1, 0], [0, -1], [-1, 1], [1, 1]].map(([dx, dy]) => [b[0] + dx, b[1] + dy]).filter(([x, y]) => !mkSolid(z, x, y));
    if (near.length) b = near[0];
  }
  const path = mkWithDoorsShut(() => mkPath(z, a, b)); // (a closed door is a wall for them)
  if (path) st.route = path.slice(0, -1).map(([x, y]) => [(x + 0.5) * t, (y + 0.7) * t]);
  else { st.act = "sit"; st.target = null; st.tx = st.x; st.ty = st.y; } // (no way there: stay)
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
  else if (st.act === "scratch") { st.pose = "happy"; st.dir = "down"; st.until = T + rand(2, 4); }
  else if (st.act === "watch") { st.pose = "sit"; st.dir = "up"; st.until = T + rand(4, 7); }
  else if (st.act === "climb" && st.target) { const tr = st.target; st.perch = { x: tr.x - 0.16 * tr.size, y: tr.base - 0.54 * tr.size, sortY: tr.base + 2 }; st.pose = Math.random() < 0.5 ? "sleep" : "sit"; st.dir = "down"; st.until = T + rand(6, 12); }
  else if (st.act === "cage" && st.target) { const cg = st.target; st.perch = { x: cg.x, y: cg.base - 0.91 * cg.size, sortY: cg.base + 2 }; st.pose = "sit"; st.dir = "down"; st.until = T + rand(8, 14); }
  else { st.pose = "sit"; st.until = T + 2; }
}
function mkHouseMovePets(dt, H, scene) {
  const home = mkHomePets();
  for (const pet of [...mkh.pets.keys()]) if (!home.includes(pet) || mkh.pets.get(pet).zone !== mk.zone) mkh.pets.delete(pet);
  for (const pet of home) {
    let st = mkh.pets.get(pet);
    if (!st) {
      const [x, y] = mkHousePetStart(H, pet) || mkHouseFreeSpot(H);
      st = { zone: mk.zone, x, y, tx: x, ty: y, dir: "down", step: 0, pose: "sit", until: mkh.t + 0.5 + Math.random() * 2, going: false, act: "sit" };
      mkh.pets.set(pet, st);
    }
    if (!st.going && mkh.t > st.until) { st.sortY = null; mkHousePetRoom(pet, st); mkHousePetThink(pet, st, H, scene); mkHousePetRoute(st); }
    if (st.going) {
      const via = st.route && st.route[0], gx = via ? via[0] : st.tx, gy = via ? via[1] : st.ty;
      const dx = gx - st.x, dy = gy - st.y, d = Math.hypot(dx, dy);
      const speed = (pet.kind === "tortoise" ? 0.35 : pet.kind === "hedgehog" || pet.kind === "hamster" || pet.kind === "duck" ? 0.7 : pet.kind === "parrot" ? 0.9 : 1.15) * MK.tile;
      if (d < 2 && via) { st.x = gx; st.y = gy; st.route.shift(); }
      else if (d < 2) { st.x = st.tx; st.y = st.ty; mkHousePetArrive(pet, st); }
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
  const t = MK.tile, L = mkHouseLayout(), scene = mkHouseScene(), plus = mkInHouse();
  const n = typeof mkNight === "function" ? Math.max(0, Math.min(1, mkNight())) : 0;
  // the windows: the sky (by the clock), a frame, the sill
  for (const w of L.wins || [L.win]) {
  const wx = (H.ix + w.x - w.w / 2) * t, wy = (H.iy + w.top) * t, ww = w.w * t, wh = w.h * t;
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
  }
  const hourNow = typeof mkHour === "function" ? mkHour() : 10;
  for (const sp of scene) {
    if (sp.kind === "window") {
      const ww = sp.w.w * t, wy = (H.iy + sp.w.top) * t;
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
}

// The furniture that stands, and my pets at home: sorted with the people (back to front).
function mkHouseSprites(sprites, ctx) {
  const H = mkHouse();
  if (!H || !mkHouseInView(H, mk.cam)) return;
  for (const sp of mkHouseScene()) {
    if (sp.kind !== "floor" || !sp.it || sp.under) continue;
    // (which way it faces, by the wall it stands at: market-homeplus.js mkHouseLook)
    sprites.push({ y: sp.base - 2, draw: () => {
      const look = mkHouseLook(sp.it, sp.face);
      if (!look.flip) { mkHouseDrawThing(ctx, sp.it, sp.x, sp.base, sp.size, true, look.extra); return; }
      ctx.save(); ctx.translate(sp.x, 0); ctx.scale(-1, 1); mkHouseDrawThing(ctx, sp.it, 0, sp.base, sp.size, true, look.extra); ctx.restore();
    } });
  }
  mkDoorSprites(sprites, ctx);
  const many = mkh.pets.size > 6;
  mkh.drawn = [];
  for (const [pet, st] of mkh.pets) {
    const x = st.perch ? st.perch.x : st.x, y = st.perch ? st.perch.y : st.y, ph = mkHousePetH(pet);
    mkh.drawn.push({ pet, x, y, h: ph });
    sprites.push({ y: st.perch ? st.perch.sortY : st.sortY || y, draw: () => {
      try { mkDrawPetQuick(ctx, x, y, ph, pet, st.dir, st.pose === "walk" ? st.step : mkh.t, st.pose, many); } catch (error) { reportProblem(error, "house pet"); }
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
  // the "+" of an empty place wins over a pet standing near it
  const plus = mkHouseScene().find((sp) => !sp.it && Math.hypot(wx - (sp.rect[0] + sp.rect[2]) / 2, wy - (sp.rect[1] + sp.rect[3]) / 2) < t * 0.35);
  // a pet
  if (!plus) for (const d of [...(mkh.drawn || [])].sort((a, b) => b.y - a.y)) {
    if (Math.hypot(wx - d.x, wy - (d.y - d.h * 0.4)) < Math.max(t * 0.45, d.h * 0.6)) { mkOpenPet(d.pet, null); return true; }
  }
  // a door (market-homeplus.js)
  if (!plus && mkDoorTap(wx, wy)) return true;
  // a place (the front ones first)
  const scene = mkHouseScene().sort((a, b) => (b.base || b.y) - (a.base || a.y));
  const inRect = (sp, pad = 0) => wx >= sp.rect[0] - pad && wx <= sp.rect[2] + pad && wy >= sp.rect[1] - pad && wy <= sp.rect[3] + pad;
  const hit = scene.find((sp) => !sp.under && inRect(sp)) || scene.find((sp) => sp.under && inRect(sp, 6));
  if (hit) {
    const tiles = hit.kind === "floor" ? hit.tiles : [];
    mkHouseWalkThen(tiles, hit.x, hit.kind === "wall" || hit.kind === "window" ? hit.y + 1.42 * t : hit.base, () => mkHomeOpenSpot(hit.kind, hit.i));
    return true;
  }
  // the dresser itself: its first empty place
  const D = mkHouseLayout().dresser, dX = (H.ix + D.x) * t, dB = (H.iy + D.base) * t, size = D.size * MKH_F;
  if (Math.abs(wx - dX) < size * 0.47 && wy > dB - size * 0.4 && wy < dB + 4) {
    const h = mkHomeSave(); const i = Math.max(0, h.top.findIndex((id) => !id));
    mkHouseWalkThen(D.tiles.map(([a, b]) => [H.ix + a, H.iy + b]), dX, dB, () => mkHomeOpenSpot("top", i));
    return true;
  }
  return false;
}
