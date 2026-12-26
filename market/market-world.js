// market-world.js — MARKET TRADERS: ONE CONTINUOUS MAP, walking anywhere, and "show me the way".
// Daniel 2026-12-23: "it's very annoying how the map is split into pieces with the arrows continuing to the next part.
// It should be continuous." + "a list of shops/shopkeepers … that can be starred as favorites … and you can get
// directions to there."
//
//   • NEIGHBORS: the places you can WALK between (Jerusalem: the Old City ↔ Agripas & Nachlaot ↔ the shuk; elsewhere:
//     the town ↔ the market) are drawn side by side, lined up at the street that joins them. You see the next street
//     as you come near the edge and simply walk into it: no arrows, no black screen. (Under the hood each place is
//     still its own grid: crossing the edge switches to the neighbor and moves my position by its offset, so the
//     picture doesn't jump.) Places far away (the forest, the Dead Sea, the beaches) are still a bus ride away.
//   • GOALS: tap somewhere in the neighbor (or on the big map, or 🧭 in the shop list) and I walk there, across
//     the places in between: mk.goal = { zone, wx, wy } (map units in that place); on arriving it acts like a tap there.
//   • DIRECTIONS (🧭): mk.nav = { zone, id } = a shop to guide me to. A glowing trail of dots shows the way (to the
//     edge street first if it's in another place, or to the bus stop if it's a bus ride away), until I get there.

// ---------- Neighbors ----------

// The places next to this one, with where they're drawn: { z, ox, oy } in squares (relative to this place's 0,0).
function mkNeighbors(z = mk.zone) {
  if (z.neighbors) return z.neighbors;
  const list = [];
  const seen = new Set();
  for (const p of z.points) {
    if (p.kind !== "exit" || seen.has(p.to) || !mkZoneList().includes(p.to)) continue;
    seen.add(p.to);
    let n;
    try { n = mkZone(p.to); } catch (error) { reportProblem(error, "market neighbor"); continue; }
    const mine = z.points.filter((q) => q.kind === "exit" && q.to === p.to);
    const back = n.points.filter((q) => q.kind === "exit" && q.to === z.id);
    if (!back.length) continue;
    const ey = Math.min(...mine.map((q) => q.y)), ny = Math.min(...back.map((q) => q.y));
    const left = mine[0].x === 0;
    list.push({ z: n, id: n.id, ox: left ? -n.w : z.w, oy: ey - ny, left });
  }
  z.neighbors = list;
  return list;
}

// Which neighbor (if any) holds this spot (map units of the place I'm in)? → { n, wx, wy } in the neighbor's units.
function mkNeighborAt(wx, wy) {
  const t = MK.tile;
  for (const n of mkNeighbors()) {
    const lx = wx - n.ox * t, ly = wy - n.oy * t;
    if (lx >= 0 && ly >= 0 && lx < n.z.w * t && ly < n.z.h * t) return { n, wx: lx, wy: ly };
  }
  return null;
}

// The camera may look into the neighbors (left and right of this place).
function mkWorldSpanX() {
  const t = MK.tile;
  let min = 0, max = mk.zone.w * t;
  for (const n of mkNeighbors()) { min = Math.min(min, n.ox * t); max = Math.max(max, (n.ox + n.z.w) * t); }
  return [min, max];
}

// Draw the neighbors' ground (under everything) — called by mkDrawMap right after this place's own picture.
function mkDrawNeighbors(ctx, view, part) {
  const t = MK.tile;
  for (const n of mkNeighbors()) {
    const x = n.ox * t, y = n.oy * t, w = n.z.w * t, h = n.z.h * t;
    // (shorter than this place: rooftops above and below it, market-homes.js)
    if (part !== "over" && typeof mkRoofFill === "function") for (const [a, b] of [[0, n.oy], [n.oy + n.z.h, mk.zone.h]]) {
      if (b <= a || x > view.x + view.w || x + w < view.x || a * t > view.y + view.h || b * t < view.y) continue;
      ctx.drawImage(mkRoofFill(n.z, b - a), x, a * t, w, (b - a) * t);
    }
    if (x > view.x + view.w || x + w < view.x || y > view.y + view.h || y + h < view.y) continue;
    const pic = part === "over" ? n.z.over : n.z.picture;
    if (pic) ctx.drawImage(pic, 0, 0, pic.width, pic.height, x, y, w, h);
  }
}
// …and the shopkeepers standing in the neighbors' stalls (so the next street isn't empty).
function mkNeighborSprites(sprites, ctx) {
  const t = MK.tile;
  for (const n of mkNeighbors()) {
    for (const p of n.z.points) {
      if (p.kind !== "trader") continue;
      const person = mkPersonById(p.id);
      if (!person) continue;
      // (where they stand: the same rule as in mkTraderSpot, in the neighbor's own squares)
      const k = p.keeper;
      if (!k) continue;
      const x = (k.x + n.ox) * t, y = (k.y + n.oy) * t, clip = typeof k.clip === "number" ? (k.clip + n.oy) * t : null;
      sprites.push({ x, y: y - t, draw: () => {
        ctx.save();
        if (clip) { ctx.beginPath(); ctx.rect(x - t, y - t * 2, t * 2, clip - (y - t * 2)); ctx.clip(); }
        mkDrawWalker(ctx, x, y, t * 0.95, person.look, k.dir || "down", null);
        ctx.restore();
      } });
    }
  }
}

// ---------- Crossing into the neighbor ----------

// Called when I step onto a square at the edge that leads to a neighbor (mkCheckExit). Switch places without a
// black screen: my position (and my pets') moves by the neighbor's offset, so nothing jumps on the screen.
function mkCrossTo(exit) {
  const n = mkNeighbors().find((x) => x.id === exit.to);
  if (!n) { mkTravel(exit.to, { icon: "🚶" }); return; } // (shouldn't happen: the old way, with the cover)
  const t = MK.tile, dx = -n.ox * t, dy = -n.oy * t;
  const meX = mk.me.x + dx, meY = mk.me.y + dy, dir = mk.me.dir;
  const pets = (mk.petsPos || []).map((p) => ({ ...p, x: p.x + dx, y: p.y + dy }));
  const goal = mk.goal;
  mkGoTo(exit.to, mk.zone.id, true);
  // where I really am now: on the neighbor's edge square; take one step in, so I'm not standing on its way back
  mk.me.x = meX; mk.me.y = meY; mk.me.dir = dir;
  const tx = Math.floor(meX / t), ty = Math.floor(meY / t);
  const inward = n.left ? [tx - 1, ty] : [tx + 1, ty];
  if (pets.length && mk.petsPos && mk.petsPos.length === pets.length) mk.petsPos = pets;
  mk.goal = goal;
  mk.crossedAt = mk.time;
  if (mk.goal) mkGoalStep();
  else if (!mkSolid(mk.zone, inward[0], inward[1])) mkWalkTo(inward[0], inward[1]);
}

// ---------- Going somewhere, across places ----------

// The route between places (by walking only): the list of place ids from here to there, or null.
function mkWalkRoute(from, to) {
  const prev = { [from]: null }, queue = [from];
  while (queue.length) {
    const id = queue.shift();
    if (id === to) break;
    let z;
    try { z = mkZone(id); } catch { continue; }
    for (const n of mkNeighbors(z)) if (!(n.id in prev)) { prev[n.id] = id; queue.push(n.id); }
  }
  if (!(to in prev)) return null;
  const route = [];
  for (let id = to; id; id = prev[id]) route.unshift(id);
  return route;
}

// Walk to a spot in another place (wx, wy = map units there). On arrival it's like tapping that spot.
function mkGoToSpot(zoneId, wx, wy) {
  if (zoneId === mk.zone.id) { mk.goal = null; mkTap(wx, wy); return; }
  mk.goal = { zone: zoneId, wx, wy };
  mkGoalStep();
}
// One step of a goal: walk to the edge street toward it (or, at the goal's place, do the tap).
function mkGoalStep() {
  const g = mk.goal;
  if (!g) return;
  if (g.zone === mk.zone.id) { mk.goal = null; mkTap(g.wx, g.wy); return; }
  const route = mkWalkRoute(mk.zone.id, g.zone);
  if (!route || route.length < 2) { mk.goal = null; mkBusTo(g.zone); return; }
  const exits = mk.zone.points.filter((p) => p.kind === "exit" && p.to === route[1]);
  const me = [Math.floor(mk.me.x / MK.tile), Math.floor(mk.me.y / MK.tile)];
  const exit = exits.sort((a, b) => Math.abs(a.y - me[1]) - Math.abs(b.y - me[1]))[0];
  if (!exit || !mkWalkTo(exit.x, exit.y)) mk.goal = null;
}
// A bus ride away: say so, and open the bus stop's list (if I'm at a place with a stop) or walk to the stop.
function mkBusTo(zoneId) {
  const name = MK_COUNTRIES[mk.country].zones[zoneId] || [zoneId, zoneId];
  const stop = mk.zone.points.find((p) => p.kind === "stop");
  mkHint(`🚌 ${name[1] || name[0]} is a bus ride away.`, `🚌 לְ${name[0]} נוֹסְעִים בְּאוֹטוֹבּוּס.`);
  if (stop) mkWalkTo(stop.x, stop.y, mkOpenTravel);
}

// ---------- Directions (🧭) ----------

// Show me the way to a shop: { zone, id } (id = the trader's id; "mine" = my stall; "home" = my house).
function mkNavTo(zoneId, id) {
  mk.nav = { zone: zoneId, id, at: mk.time };
  playSound("tick", 0.6);
}
function mkNavPoint(z, id) {
  return z.points.find((p) => (id === "mine" || id === "home" ? p.kind === id : (p.kind === "trader" || p.kind === "gate") && p.id === id));
}
// The squares of the trail from me toward the nav target (in this place), refreshed twice a second.
function mkNavTrail() {
  const nav = mk.nav;
  if (!nav) return null;
  if (mk.navCache && mk.time - mk.navCache.at < 0.5 && mk.navCache.zone === mk.zone.id) return mk.navCache.path;
  const me = [Math.floor(mk.me.x / MK.tile), Math.floor(mk.me.y / MK.tile)];
  let target = null, bus = false;
  if (nav.zone === mk.zone.id) {
    const p = mkNavPoint(mk.zone, nav.id);
    if (p) target = [p.x, p.y];
  } else {
    const route = mkWalkRoute(mk.zone.id, nav.zone);
    if (route && route.length > 1) {
      const exits = mk.zone.points.filter((p) => p.kind === "exit" && p.to === route[1]);
      const e = exits.sort((a, b) => Math.abs(a.y - me[1]) - Math.abs(b.y - me[1]))[0];
      if (e) target = [e.x, e.y];
    } else {
      const stop = mk.zone.points.find((p) => p.kind === "stop");
      if (stop) { target = [stop.x, stop.y]; bus = true; }
    }
  }
  // arrived?
  if (target && nav.zone === mk.zone.id && Math.abs(target[0] - me[0]) + Math.abs(target[1] - me[1]) <= 1) {
    mk.nav = null; mk.navCache = null;
    playSound("correct", 0.6);
    mkHint("🧭 You're here!", "🧭 הִגַּעְתֶּם!");
    return null;
  }
  const path = target ? mkPath(mk.zone, me, target) : null;
  mk.navCache = { at: mk.time, zone: mk.zone.id, path, bus };
  return path;
}
// The trail: glowing dots that flow toward the target, and a flag at the end (a 🚌 if it's the bus stop).
function mkDrawNav(ctx) {
  const path = mkNavTrail();
  if (!path || !path.length) return;
  const t = MK.tile;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const flow = (mk.time * 2.2) % 1;
  path.forEach(([x, y], i) => {
    if (i === 0) return;
    for (const half of [0, 0.5]) {
      const [px, py] = path[i - 1];
      const f = half + flow * 0.5;
      const cx = (px + (x - px) * f + 0.5) * t, cy = (py + (y - py) * f + 0.6) * t;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, t * 0.16);
      g.addColorStop(0, "rgba(120,230,255,0.95)"); g.addColorStop(1, "rgba(120,230,255,0)");
      ctx.fillStyle = g; ctx.fillRect(cx - t * 0.16, cy - t * 0.16, t * 0.32, t * 0.32);
    }
  });
  ctx.restore();
  const [ex, ey] = path[path.length - 1];
  const bob = Math.sin(mk.time * 4) * 4;
  ctx.font = `${Math.round(t * 0.5)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(mk.navCache && mk.navCache.bus ? "🚌" : mk.nav && mk.nav.zone === mk.zone.id ? "📍" : (ex < mk.zone.w / 2 ? "⬅️" : "➡️"), (ex + 0.5) * t, (ey - 0.2) * t + bob);
  ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
}

// ---------- Favorite shops (⭐ in the shop list) ----------

function mkFavShops() { const s = mkSave(); if (!s.favShops || typeof s.favShops !== "object") s.favShops = {}; return s.favShops; }
function mkIsFavShop(id) { return Boolean(mkFavShops()[id]); }
function mkToggleFavShop(id) { const f = mkFavShops(); if (f[id]) delete f[id]; else f[id] = Date.now(); mkStore(); return Boolean(f[id]); }
