// race-3d.js — draws Mt Hermon Racing in REAL 3D.
//
// race-draw.js fakes 3D with flat pictures. This file builds an actual little world out of
// triangles (a "mesh") and lets the phone's graphics chip draw it, using the three.js
// library (three.min.js, in this folder). The graphics chip is very good at this, so it is
// usually FASTER than the old flat drawing, and it has nothing to do with the internet:
// each phone draws its own picture, and still only sends "here's where my sled is".
//
// What gets built:
//   - the path, as a real line through the world (the same bends, hills and widths as race-track.js)
//   - the mountain around it: sometimes walls rise on both sides (a valley), sometimes the
//     ground falls away (a ridge with a view), all worked out from the path
//   - trees, bushes, rocks, the gates, the sleds: small 3D models made of simple shapes
//   - snow: soft shading and a fine snow picture on the ground, tracks behind every sled,
//     and spray flying up from the runners (lots of little puffs)
//   - far away: the valley floor, the Kinneret, hazy mountains and the sky
//
// The world is built in square pieces ("chunks") just ahead of you and thrown away behind
// you, so the phone never holds the whole mountain at once.
//
// If a phone can't do 3D (very old, or 3D switched off), race-game.js uses race-draw.js instead.
// Settings: RACE.threeD, RACE.viewDistance, RACE.sharpness, RACE.bend3d (race-rules.js).

const U3 = 0.01;                                  // one track unit = 0.01 units in the 3D world
const SEG3 = RACE.segmentLength * U3;             // how long one piece of path is, in 3D units
const RW3 = RACE.roadWidth * U3;                  // one "road width" in 3D units
const SHOULDER3 = 26;                             // flat-ish ground beside the path (where the trees stand)
const LAND_REACH = 400;                           // how far from the path the mountain is built (was 320; Daniel 2026-12-13: a little further). Keep RACE.roamFar under this
const LAND_FADE = [450, 580];                    // path points this far away fade out of the ground's height (must stay under 2 × NEAR_CELL = 600: see landAt)

// ---------- Little helpers ----------

function rgb3(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}
function mix3(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
function shade3(a, k) {
  return [Math.min(1, a[0] * k), Math.min(1, a[1] * k), Math.min(1, a[2] * k)];
}
function smooth3(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
// "Random" numbers that are always the same for the same inputs.
function rand2(ix, iz) {
  let h = Math.imul(ix | 0, 374761393) + Math.imul(iz | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
// Smooth bumpy noise (for rough ground): -1 … 1.
function noise2(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = rand2(ix, iz), b = rand2(ix + 1, iz), c = rand2(ix, iz + 1), d = rand2(ix + 1, iz + 1);
  return (a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz) * 2 - 1;
}
function rough2(x, z) {
  return noise2(x, z) * 0.6 + noise2(x * 2.3 + 40, z * 2.3 + 17) * 0.28 + noise2(x * 5.1 + 7, z * 5.1 + 90) * 0.12;
}

// ---------- The path as a real line through the world ----------
// race-track.js worked out the map (TRACK.layout): where every point of the path is, seen
// from above, and which way it heads. Here each point also gets its height, its width, how
// much the path is tilted there, and whether walls rise or the ground falls away beside it.
// x = sideways, y = height, z = forward is toward MINUS z.

// (Made at the first look at it, like TRACK in race-track.js: it needs the whole mountain.)
let P3 = {};
for (const key of ["N", "x", "y", "z", "heading", "cos", "sin", "half", "island", "islandAt", "tilt", "snow", "sand", "yLand", "wallL", "wallR", "drop", "bridge", "tunnel", "woods", "cave", "shelfL", "shelfR", "edgeL", "edgeR", "shL", "shR", "waterIndex", "finishIndex", "lakeY"]) {
  Object.defineProperty(P3, key, { get() { P3 = buildPath3d(); sortPathIntoSquares(); return P3[key]; } });
}
function buildPath3d() {
  const segs = TRACK.segments, map = TRACK.layout;
  const N = segs.length;
  const make = () => new Float32Array(N + 1);
  const p = {
    N, x: make(), y: make(), z: make(), heading: make(), cos: make(), sin: make(),
    half: make(), island: make(), islandAt: make(), tilt: make(), snow: make(), sand: make(), yLand: make(), wallL: make(), wallR: make(),
    drop: make(), // how much lower the path is here because of the cliff jumps before it (minus; see landAt)
    bridge: new Uint8Array(N + 1), tunnel: new Uint8Array(N + 1), woods: new Uint8Array(N + 1), cave: new Uint8Array(N + 1),
    shelfL: make(), shelfR: make(), // a SHELF (race-track.js): what stands close beside the path on the left and on the right. Minus = the ground ends in a cliff there, plus = a rock wall; 0 … 1 = how much (it grows and fades at the two ends of a shelf)
    edgeL: make().fill(NaN), edgeR: make().fill(NaN),
    shL: make(), shR: make(), // how wide the strip of ground beside the path is, on the left and on the right (narrower where another stretch of path is close)
    waterIndex: N, finishIndex: Math.floor(TRACK.finishZ / RACE.segmentLength),
  };
  for (let n = 0; n <= N; n++) {
    const seg = segs[Math.min(n, N - 1)];
    p.x[n] = map.x[n];
    p.z[n] = map.z[n];
    p.heading[n] = map.heading[n];
    p.cos[n] = Math.cos(map.heading[n]);
    p.sin[n] = Math.sin(map.heading[n]);
    p.y[n] = (n < N ? seg.p1.world.y : seg.p2.world.y) * U3;
    p.half[n] = seg.width * RW3;
    p.island[n] = seg.island * RW3;     // (where the path splits: half the width of the island…
    p.islandAt[n] = seg.islandAt * RW3; //  …and where its middle is)
    p.tilt[n] = -seg.bank * RACE.bankTilt; // a tilted bend: how much higher the path gets for every unit to the right
    p.snow[n] = seg.snow;
    p.sand[n] = seg.sand;
    p.bridge[n] = seg.bridge ? 1 : 0;
    p.tunnel[n] = seg.tunnel ? 1 : 0;
    p.woods[n] = seg.zone === "woods" ? 1 : 0;
    p.cave[n] = seg.cave ? 1 : 0;
    if (seg.shelfAmt > 0) { p.shelfL[n] = seg.shelfAmt * (seg.shelfSide < 0 ? -1 : 1); p.shelfR[n] = seg.shelfAmt * (seg.shelfSide > 0 ? -1 : 1); }
    p.shL[n] = seg.roomL * RW3;
    p.shR[n] = seg.roomR * RW3;
    for (const c of TRACK.cliffs) if (n > c.index) p.drop[n] -= c.drop * U3;
    if (seg.water && n < p.waterIndex) p.waterIndex = n;
  }
  // Valleys and ridges. In a dip of the path the sides rise up (you're in a valley); on a
  // hilltop they fall away (you're on a peak with a view). On top of that each side slowly
  // changes by itself, so sometimes there's a wall on one side and a drop on the other.
  // (Some parts of the ride say what they want: the mountain face has a wall on one side and
  // a long drop on the other, and in the hills a hill stands inside every bend. See race-track.js.)
  const sum = new Float64Array(N + 2);
  for (let n = 0; n <= N; n++) sum[n + 1] = sum[n] + p.y[n] - p.drop[n]; // (as if there were no cliff jumps)
  const wave = (t) => noise2(t, 3.3) * 0.7 + noise2(t * 2.7 + 9, 8.1) * 0.3;
  const rawL = make(), rawR = make();
  for (let n = 0; n <= N; n++) {
    const seg = segs[Math.min(n, N - 1)];
    const a = Math.max(0, n - 110), b = Math.min(N, n + 110);
    const relief = p.y[n] - p.drop[n] - (sum[b + 1] - sum[a]) / (b - a + 1); // above (+) or below (-) the ground around it
    const dip = Math.max(-1, Math.min(1, -relief / 9));
    let left = Math.max(-1, Math.min(1, dip * 0.8 + wave(n / 150) * 0.95 + 0.05));
    let right = Math.max(-1, Math.min(1, dip * 0.8 + wave(n / 150 + 400) * 0.95 + 0.05));
    if (seg.wallL !== undefined) left = seg.wallL;
    if (seg.wallR !== undefined) right = seg.wallR;
    // The start is the very top of the mountain: the ground falls away on both sides.
    const top = 1 - smooth3(60, 200, n);
    rawL[n] = left + (-0.75 - left) * top;
    rawR[n] = right + (-0.75 - right) * top;
    p.yLand[n] = p.y[n] - (n >= p.waterIndex ? 4 : 0); // the lake bed dips under the water
  }
  // (Smoothed along the path, so a wall never starts or stops suddenly.)
  for (let n = 0; n <= N; n++) {
    let l = 0, r = 0, count = 0;
    for (let k = Math.max(0, n - 24); k <= Math.min(N, n + 24); k += 4) { l += rawL[k]; r += rawR[k]; count++; }
    p.wallL[n] = l / count;
    p.wallR[n] = r / count;
  }
  p.lakeY = p.y[Math.min(N, p.finishIndex)];
  return p;
}

// ---------- Finding the path near a spot ----------
// The path wanders all over the mountain (it even crosses over itself), so to shape the
// ground at a spot we need "which points of the path are anywhere near here?", quickly.
// The map is cut into big squares, and each square remembers the path points inside it.
// (Points on the BRIDGE are left out: the ground under a bridge is shaped by the path below it.)
const NEAR_CELL = 300;
const NEAR = { cells: new Map(), lists: new Map() };
function sortPathIntoSquares() {
  for (let i = 0; i <= P3.N; i += 4) {
    if (P3.bridge[i]) continue;
    const key = Math.floor(P3.x[i] / NEAR_CELL) + "," + Math.floor(P3.z[i] / NEAR_CELL);
    if (!NEAR.cells.has(key)) NEAR.cells.set(key, []);
    NEAR.cells.get(key).push(i);
  }
}
// ---------- ROCK: the rock formations on the mountain (Daniel 2026-12-14) ----------
// Rock is NOT part of the ground: the ground stays the way it is, and the rock stands on it as
// its own shape, with sheer faces (buildRock draws it). rockAndCliffs (below landAt) says where
// rock stands (L.mass: 0 … 1, rock from RACE.rock.edge up) and how high its top is (L.top).
// A sled can't ride onto it or over it (race-game.js: rockHit, with rockMassAt below).
//   - between two legs of every zigzag, a tall ROCK HILL fills nearly all the space (lower near the
//     hairpin, so you can see round it), with a gully down through it at the leg's secret gap;
//   - round every bridge, one big formation fills all 4 corners: the path below squeezes through
//     it, and the bridge spans from rock to rock. One wide winding CANYON runs through one corner
//     (TRACK.canyons, race-track.js): the only way to skip the loop;
//   - a few big ROCK MOUNTAINS (TRACK.mounts, race-track.js), each on its own and in its own
//     color, where two stretches of path far apart along the race come close on the map. Each
//     stands on level ground of its own (m.base, worked out by mountBases);
//   - a ROCK FIELD along the line half way between such stretches (L.field): lots of small rocks,
//     each one a question, so cutting across there is slow (buildLandChunk stands them there).
// And CLIFFS (Daniel: "use this rock material as the side of very tall cliffs… so that the
// hillside can be flatter"). The ground is nearly flat, then drops in one tall step, and along
// the top edge of that step runs a band of rock (L.rim) whose sheer face IS the cliff:
//   - ONE on the line half way between two stretches far apart along the race (each side is level
//     with its own stretch: L.baseN / L.baseF), up to RACE.rock.cliffMost tall;
//   - and two more lines of them along each side of the path, out on the mountainside.
// A cliff is solid from below only (rockSolidAt): from the top you ride off it and fly.
// (And there is the cliff JUMP on the path itself: race-track.js TRACK.cliffs.)
let ROCK = {}; // (made at the first look, like P3)
for (const key of ["wedges", "zigs", "gorges", "cliffs", "canyons", "mounts", "caves"]) {
  Object.defineProperty(ROCK, key, { get() { ROCK = findRock(); return ROCK[key]; } });
}
function findRock() {
  const box = (from, to, grow) => {
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (let n = Math.max(0, from); n <= Math.min(P3.N, to); n++) { x0 = Math.min(x0, P3.x[n]); x1 = Math.max(x1, P3.x[n]); z0 = Math.min(z0, P3.z[n]); z1 = Math.max(z1, P3.z[n]); }
    return [x0 - grow, x1 + grow, z0 - grow, z1 + grow];
  };
  const wedges = [], zigs = [], gorges = [];
  for (const zig of TRACK.zigzags) {
    const legs = zig.legs, from = legs[0].from, to = legs[legs.length - 1].to;
    zigs.push({ from, to, box: box(from, to, 90) });
    for (let k = 0; k < legs.length - 1; k++) {
      // Leg a, the hairpin, leg b: a's half of the hairpin counts with a, the rest with b.
      const a = legs[k], b = legs[k + 1], mid = Math.round((a.to + b.from) / 2);
      wedges.push({ a, b, aRange: [a.from, mid], bRange: [mid, b.to], side: a.side, gap: a.gap, box: box(a.from, b.to, 30), aSin: Math.sin(P3.heading[a.from]), aCos: Math.cos(P3.heading[a.from]), bSin: Math.sin(P3.heading[b.to]), bCos: Math.cos(P3.heading[b.to]) });
    }
  }
  for (const c of TRACK.crossings) {
    // U = the stretch over the bridge (for finding the deck over a spot).
    gorges.push({ c, U: [c.bridge[0] - 6, c.bridge[1] + 6], x: P3.x[c.upper], z: P3.z[c.upper], deck: P3.y[c.upper] });
  }
  const cliffs = TRACK.cliffs.map((c) => {
    const n = c.index;
    return { n, x: (P3.x[n] + P3.x[n + 1]) / 2, z: (P3.z[n] + P3.z[n + 1]) / 2, cos: P3.cos[n], sin: P3.sin[n], top: P3.drop[n], drop: c.drop * U3 };
  });
  const mounts = (TRACK.mounts || []).map((m) => ({ x: m.x, z: m.z, r: m.r, h: m.h, seed: m.seed, tint: m.tint, box: [m.x - m.r - 18, m.x + m.r + 18, m.z - m.r - 18, m.z + m.r + 18] }));
  // The CAVES: a rock mountain stands over each one (rockAndCliffs), cut off flat at its two mouths.
  const caves = (TRACK.caves || []).map((c) => ({
    from: c.from, to: c.to, box: box(c.from, c.to, RACE.cave.reach * 1.2 + 10),
    sinF: P3.sin[c.from], cosF: P3.cos[c.from], sinT: P3.sin[c.to], cosT: P3.cos[c.to],
  }));
  return { wedges, zigs, gorges, cliffs, canyons: TRACK.canyons || [], mounts, caves };
}
// The point of the path between points `from` and `to` that is closest to (px, pz). Fills in
// rec.j + rec.f (which little piece, and how far along it), rec.lat (how far to the side: minus =
// left) and rec.y (the path's height there). Gives the distance. (step = how finely it looks first.)
const NEAR_A = {}, NEAR_B = {}, NEAR_F = { j: -1, f: 0, lat: 0 };
function nearestOn(px, pz, from, to, rec, step) {
  from = Math.max(0, from); to = Math.min(P3.N - 1, to);
  let best = Infinity, bi = from;
  for (let i = from; i <= to; i += step || 2) {
    const d2 = (px - P3.x[i]) * (px - P3.x[i]) + (pz - P3.z[i]) * (pz - P3.z[i]);
    if (d2 < best) { best = d2; bi = i; }
  }
  let d2min = Infinity;
  for (let j = Math.max(from, bi - 3); j < Math.min(to, bi + 3); j++) {
    const ax = P3.x[j], az = P3.z[j], bx = P3.x[j + 1] - ax, bz = P3.z[j + 1] - az;
    const t = Math.max(0, Math.min(1, ((px - ax) * bx + (pz - az) * bz) / (bx * bx + bz * bz)));
    const dx = px - ax - bx * t, dz = pz - az - bz * t, d2 = dx * dx + dz * dz;
    if (d2 < d2min) {
      d2min = d2; rec.j = j; rec.f = t;
      rec.lat = (dx * (P3.cos[j] + (P3.cos[j + 1] - P3.cos[j]) * t) + dz * (P3.sin[j] + (P3.sin[j + 1] - P3.sin[j]) * t) >= 0 ? 1 : -1) * Math.sqrt(d2);
      rec.y = P3.y[j] + (P3.y[j + 1] - P3.y[j]) * t;
    }
  }
  if (d2min === Infinity) { rec.j = bi; rec.f = 0; rec.lat = Math.sqrt(best); rec.y = P3.y[bi]; return rec.lat; }
  return Math.sqrt(d2min);
}
// How far past the edge of the path's strip (the path + the ground beside it) a spot `rec` is.
function pastStrip(rec) {
  const j = rec.j;
  return Math.abs(rec.lat) - P3.half[j] - (rec.lat > 0 ? P3.shR[j] : P3.shL[j]);
}

// Every path point in the squares from (cx0, cz0) to (cx1, cz1), and in the 2 squares beyond them all round.
function pathPointsIn(cx0, cz0, cx1, cz1) {
  void P3.N; // (the squares are filled together with P3)
  const list = [];
  for (let cx = cx0 - 2; cx <= cx1 + 2; cx++) for (let cz = cz0 - 2; cz <= cz1 + 2; cz++) {
    const cell = NEAR.cells.get(cx + "," + cz);
    if (cell) for (const i of cell) list.push(i);
  }
  return list.sort((a, b) => a - b); // (in the order of the race: landAt's search for a FAR stretch of path needs that)
}
// The path points near one spot (worked out once for each square, then remembered).
function pathPointsNear(px, pz) {
  const cx = Math.floor(px / NEAR_CELL), cz = Math.floor(pz / NEAR_CELL), key = cx + "," + cz;
  let list = NEAR.lists.get(key);
  if (!list) { list = pathPointsIn(cx, cz, cx, cz); NEAR.lists.set(key, list); }
  return list;
}

// The ground at a spot (px, pz): its height, how far it is from the path, how snowy…
// It looks at the path points nearby (`list`, or the ones near this spot) and blends them,
// the closest counting most, so the ground is smooth everywhere, even inside a bend.
const LAND = { h: 0, base: 0, d: 0, t: 0, half: 0, snow: 0, sand: 0, wall: 0, rock: 0, mass: 0, rim: 0, top: 0, ledge: 0, field: 0, fieldRaw: 0, liftN: 0, bumpN: 0, baseN: 0, baseF: 0, n: 0, j: -1, f: 0, lat: 0, other: { j: -1, f: 0, lat: 0 }, farJ: -1, farD: Infinity };
// (For landAt: the closest point of each little run of the path near a spot, to find the closest FAR stretch.)
// (And how much each run counts toward the ground's height: FAR_W, with its heights FAR_Y and its cliff-jump drops FAR_S.)
const FAR_D = new Float64Array(4096), FAR_I = new Int32Array(4096), FAR_W = new Float64Array(4096), FAR_Y = new Float64Array(4096), FAR_S = new Float64Array(4096);
// (For rockAndCliffs: the cliffs at one spot. How far in from each one's edge the spot is, on its high side, and how tall it is.)
const CLIFF_U = new Float64Array(6), CLIFF_D = new Float64Array(6);
// The little piece of path (j → j + 1, near point bi) closest to a spot: fills in rec.j, rec.f
// (how far along that piece) and rec.lat (how far to the side; minus = left). Gives the distance².
function closestPiece(px, pz, bi, rec) {
  let d2min = Infinity;
  rec.j = -1;
  for (let j = Math.max(0, bi - 4); j < Math.min(P3.N, bi + 4); j++) {
    if (P3.bridge[j] && P3.bridge[j + 1]) continue;
    const ax = P3.x[j], az = P3.z[j], bx = P3.x[j + 1] - ax, bz = P3.z[j + 1] - az;
    const t = Math.max(0, Math.min(1, ((px - ax) * bx + (pz - az) * bz) / (bx * bx + bz * bz)));
    const dx = px - ax - bx * t, dz = pz - az - bz * t;
    const d2 = dx * dx + dz * dz;
    if (d2 < d2min) {
      d2min = d2;
      rec.j = j; rec.f = t;
      const c = P3.cos[j] + (P3.cos[j + 1] - P3.cos[j]) * t, s = P3.sin[j] + (P3.sin[j + 1] - P3.sin[j]) * t;
      rec.lat = (dx * c + dz * s >= 0 ? 1 : -1) * Math.sqrt(d2);
    }
  }
  return d2min;
}
function landAt(px, pz, list) {
  if (!ROCK.based) mountBases();
  if (!list) list = pathPointsNear(px, pz);
  const L = LAND;
  let sw = 0, sy = 0, sh = 0, ss = 0, sa = 0, sv = 0, sd = 0, best = Infinity, bi = -1;
  let run = -1, runBest = Infinity, runAt = -1, farN = 0, rw = 0, ry = 0, rs = 0;
  for (let k = 0; k < list.length; k++) {
    const i = list[k];
    const dx = px - P3.x[i], dz = pz - P3.z[i];
    const d2 = dx * dx + dz * dz;
    if (d2 < best) { best = d2; bi = i; }
    // (The closest point of every run of 32 path points, remembered for the far-stretch search
    // below. The list is in race order, so a run's points come one after another.)
    if (i >> 5 !== run) {
      if (runAt >= 0 && farN < 4096) { FAR_D[farN] = runBest; FAR_I[farN] = runAt; FAR_W[farN] = rw; FAR_Y[farN] = ry; FAR_S[farN++] = rs; }
      run = i >> 5; runBest = d2; runAt = i; rw = ry = rs = 0;
    } else if (d2 < runBest) { runBest = d2; runAt = i; }
    // (Path points further than LAND_FADE[1] away don't count at all, and they fade out from
    // LAND_FADE[0]. Every list of "points nearby" holds ALL the points that close, so two chunks
    // side by side now give exactly the same height on the edge they share: no cracks between
    // them. Before, far points counted a tiny bit, and the lists differ far away: up to 2.5 apart.)
    if (d2 >= LAND_FADE[1] * LAND_FADE[1]) continue;
    let w = 1 / ((d2 + 30) * (d2 + 30));
    if (d2 > LAND_FADE[0] * LAND_FADE[0]) w *= 1 - smooth3(LAND_FADE[0], LAND_FADE[1], Math.sqrt(d2));
    const side = dx * P3.cos[i] + dz * P3.sin[i];
    // (The heights are blended as if there were no cliff jumps, and the cliffs added after: see cliffStep.)
    sw += w; sy += w * (P3.yLand[i] - P3.drop[i]); sd += w * P3.drop[i]; sh += w * P3.half[i]; ss += w * P3.snow[i]; sa += w * P3.sand[i];
    sv += w * (side >= 0 ? P3.wallR[i] : P3.wallL[i]);
    rw += w; ry += w * (P3.yLand[i] - P3.drop[i]); rs += w * P3.drop[i];
  }
  if (bi >= 0 && sw === 0) { // (every point is too far to count: just use the nearest one)
    sw = 1; sy = P3.yLand[bi] - P3.drop[bi]; sd = P3.drop[bi]; sh = P3.half[bi]; ss = P3.snow[bi]; sa = P3.sand[bi]; sv = 0;
  }
  if (bi < 0) { // (nowhere near the path at all)
    L.n = 0; L.base = L.h = P3.lakeY; L.half = 20; L.snow = 0; L.sand = 0; L.wall = 0; L.d = L.t = 1e6; L.j = -1; L.other.j = -1; L.rock = L.mass = L.rim = L.ledge = L.field = L.fieldRaw = L.liftN = L.bumpN = 0; L.baseN = L.baseF = L.h; L.top = L.h; L.farJ = -1; L.farD = Infinity;
    return L;
  }
  // The exact distance to the path (checking the little pieces around the closest point).
  // (Also remembered: which little piece that is (L.j, L.f) and which side of it the spot is on
  // (L.lat), so groundUnderStrip can tell how high the path's own strip is right here. And the
  // same for the closest OTHER stretch of path, if one is close too (L.other): where the path dives
  // under the bridge, the stretch climbing up to it runs right beside it.)
  const d2min = Math.min(best, closestPiece(px, pz, bi, L));
  L.other.j = -1;
  const strip = P3.half[bi] + SHOULDER3 + 8; // (only right under a strip: nothing to check further out)
  if (best < strip * strip) {
    let best2 = 90 * 90, bi2 = -1;
    for (let k = 0; k < list.length; k++) {
      const i = list[k];
      if (Math.abs(i - bi) < 30) continue;
      const d2 = (px - P3.x[i]) * (px - P3.x[i]) + (pz - P3.z[i]) * (pz - P3.z[i]);
      if (d2 < best2) { best2 = d2; bi2 = i; }
    }
    if (bi2 >= 0) closestPiece(px, pz, bi2, L.other);
  }
  // The closest stretch of path that is FAR along the race from the closest one (RACE.rock.cutSkip
  // segments or more): where both are about as close, people cut across. A CLIFF stands on the line
  // half way between them, and a ROCK FIELD lies along it (rockAndCliffs).
  // The field (L.fieldRaw: 0 … 1) is worked out for EVERY far stretch near here, not only the
  // closest: wider the more of the race a cut across there would skip, and three times as wide on
  // the HIGHER side of the line as on the lower one (a sled that rides off the cliff flies right
  // over the rocks at its foot, so the rocks it has to get through are up on top).
  if (runAt >= 0 && farN < 4096) { FAR_D[farN] = runBest; FAR_I[farN] = runAt; FAR_W[farN] = rw; FAR_Y[farN] = ry; FAR_S[farN++] = rs; }
  const RK = RACE.rock, farLimit = (Math.sqrt(best) + RK.fieldWide[1] * 3 + 24) ** 2; // (further than this: no rock field here anyway)
  let farBest = Infinity, farJ = -1, fieldRaw = 0;
  if (best < LAND_REACH * LAND_REACH) {
    const nearD = Math.sqrt(best), nearY = P3.yLand[bi] - P3.drop[bi];
    for (let k = 0; k < farN; k++) {
      const j = FAR_I[k], gap = Math.abs(j - bi);
      if (FAR_D[k] > farLimit || gap <= RK.cutSkip - RK.cutSoft) continue;
      const d = Math.sqrt(FAR_D[k]) + farAlong(gap);
      if (d < farBest) { farBest = d; farJ = j; }
      const wide = 2 * (RK.fieldWide[0] + (RK.fieldWide[1] - RK.fieldWide[0]) * smooth3(RK.cutSkip, RK.fieldFull, gap)) * (0.5 + smooth3(-12, 12, nearY - (P3.yLand[j] - P3.drop[j])));
      fieldRaw = Math.max(fieldRaw, 1 - smooth3(wide - 12, wide, d - nearD));
    }
  }
  L.fieldRaw = fieldRaw;
  L.farJ = farJ; L.farD = farBest;
  L.n = bi;
  L.base = sy / sw + cliffStep(px, pz, bi, sd / sw); L.half = sh / sw; L.snow = ss / sw; L.sand = sa / sw; L.wall = sv / sw;
  // How high the ground would be here if only the closest stretch of path counted (L.baseN: no
  // stretch far along the race from it), and if only the far stretch did (L.baseF). Between two
  // such stretches the ground is level with each one on its own side, and a cliff stands on the
  // line half way between them: see rockAndCliffs.
  L.baseN = L.baseF = L.base;
  for (let pass = 0; pass < (farJ >= 0 ? 2 : 1); pass++) {
    const mid = pass ? farJ : bi;
    let nw = 0, ny = 0, ns = 0;
    for (let k = 0; k < farN; k++) {
      if (FAR_W[k] <= 0) continue;
      const keep = 1 - smooth3(RK.cutSkip - RK.cutSoft, RK.cutSkip + RK.cutSoft, Math.abs(FAR_I[k] - mid));
      nw += keep * FAR_W[k]; ny += keep * FAR_Y[k]; ns += keep * FAR_S[k];
    }
    if (nw > sw * 1e-9) { const v = ny / nw + cliffStep(px, pz, mid, ns / nw); if (pass) L.baseF = v; else L.baseN = v; }
  }
  // (One cliff is never taller than RACE.rock.cliffMost: where the two stretches are further apart
  // in height than that, the mountainside slopes the rest of the way, as it used to.)
  const apart = Math.abs(L.baseN - L.baseF);
  if (apart > RK.cliffMost) { const k = RK.cliffMost / apart; L.baseN = L.base + (L.baseN - L.base) * k; L.baseF = L.base + (L.baseF - L.base) * k; }

  L.d = Math.sqrt(d2min);
  L.t = Math.max(0, L.d - (L.half + 16)); // how far past the flat ground beside the path
  const lift = L.wall > 0
    ? L.wall * 115 * (1 - Math.exp(-L.t / 70))    // a valley wall rising
    : L.wall * 175 * (1 - Math.exp(-L.t / 100));  // the mountainside falling away
  const bumpy = rough2(px * 0.011, pz * 0.011) * (0.3 + Math.min(L.t, 220) * 0.14)
    + noise2(px * 0.09, pz * 0.09) * Math.min(1.2, L.t * 0.05);
  // (liftN, bumpN: how much of the height is the mountainside rising or falling, and how much is its bumps: rockAndCliffs needs them.)
  L.liftN = lift * (1 - L.sand * 0.92); L.bumpN = bumpy * (1 - L.sand * 0.92);
  L.h = L.base + L.liftN + L.bumpN;
  TRAIL_NEAR.d = Infinity;
  if (TRACK.trails.length) L.h += trailHills(px, pz) * smooth3(0, 30, L.t); // (not on the path itself)
  rockAndCliffs(px, pz, L);
  return L;
}

// The cliff jumps, as the land sees them. `blended` = how much lower the land is here because of
// them, blended from the path points nearby (a smooth slope across each cliff). Close to a cliff
// that becomes a sharp step instead, along a line straight across the path at its edge (wiggling a
// little out on the mountainside), so a real cliff runs right across the mountain there.
function cliffStep(px, pz, bi, blended) {
  for (const c of ROCK.cliffs) {
    if (bi < c.n - 70 || bi > c.n + 80) continue; // (only the land that belongs to the path round this cliff)
    const dx = px - c.x, dz = pz - c.z;
    const along = dx * c.sin - dz * c.cos, lat = dx * c.cos + dz * c.sin; // (forward on the map is (sin, -cos))
    const near = (1 - smooth3(70, 115, Math.abs(lat))) * (1 - smooth3(55, 85, Math.abs(along)));
    if (near <= 0) continue;
    const wiggle = noise2(lat * 0.06, 3.7) * 3.5 * smooth3(P3.half[c.n] + 6, P3.half[c.n] + 26, Math.abs(lat));
    const sharp = c.top - c.drop * smooth3(-0.9, 0.9, along - wiggle);
    return blended + (sharp - blended) * near;
  }
  return blended;
}

// How much further away a stretch of path counts, for a rock field, when it is only just far
// enough along the race (`gap` segments): so a field fades out, and never ends in a straight cut.
function farAlong(gap) {
  const R = RACE.rock;
  return R.fieldWide[1] * 2 * (1 - smooth3(R.cutSkip - R.cutSoft, R.cutSkip + R.cutSoft, gap));
}

// The level ground every rock mountain stands on (m.base, see rockAndCliffs): as high as the
// ground on the higher side of it. Worked out once, the first time anybody asks about the ground
// (while that is being done there are no mountains yet).
function mountBases() {
  void ROCK.mounts; // (make the list first: "based" belongs to the finished one)
  ROCK.based = true;
  const bases = ROCK.mounts.map((m) => { const L = landAt(m.x, m.z); return Math.max(L.baseN, L.baseF); });
  ROCK.mounts.forEach((m, k) => { m.base = bases[k]; });
}

// ROCK and CLIFFS (see ROCK above), at the spot (px, pz) where landAt has just worked out the
// natural ground L. Sets L.mass (0 … 1: how much of a rock formation stands here; from
// RACE.rock.edge up it really does), L.rim (the same for the band of rock along the top of a
// cliff), L.top (how high the top of the rock is), L.ledge (1 = it rises in ledges), L.field (0 … 1:
// in a field of small rocks) and L.rock (how rocky the GROUND looks: for its color). It also
// shapes the ground itself: the clean floor of a gully or a canyon, and the cliffs.
function rockAndCliffs(px, pz, L) {
  const R = RACE.rock;
  let h = L.h, mass = 0, topSum = 0, weight = 0, ledgeSum = 0, region = 0, inner = 0, open = 0, nearBridge = 0;
  // Under a bridge, and close beside it, the ground is as low as the path that runs below (the two
  // ends of the bridge stand on rock, not on a bank of snow). And the rock there stops short of the
  // deck, and stands clear of the bridge's walls (see the end of this function).
  let deckOn = 0, deckCap = 0, deckClear = 1;
  for (const g of ROCK.gorges) {
    if (Math.abs(px - g.x) > 90 || Math.abs(pz - g.z) > 90) continue;
    nearestOn(px, pz, g.U[0], g.U[1], NEAR_B);
    const ju = NEAR_B.j, on = P3.bridge[ju] ? smooth3(-1, 3, Math.min(ju - g.c.bridge[0], g.c.bridge[1] - ju)) : 0;
    if (on <= 0) continue;
    const side = Math.abs(NEAR_B.lat) - P3.half[ju];
    deckOn = on; deckCap = NEAR_B.y - 3.6; deckClear = smooth3(0.5, 8, side - 1.6); // (NEAR_B.y: the deck right over this spot)
    nearestOn(px, pz, g.c.tunnel[0] - 8, g.c.tunnel[1] + 8, NEAR_A);
    if (h > NEAR_A.y - 0.4) h += (NEAR_A.y - 0.4 - h) * on * (1 - smooth3(18, 40, side));
  }
  // Between the legs of a zigzag: the rock hill.
  for (const w of ROCK.wedges) {
    if (px < w.box[0] || px > w.box[1] || pz < w.box[2] || pz > w.box[3]) continue;
    nearestOn(px, pz, w.aRange[0], w.aRange[1], NEAR_A);
    nearestOn(px, pz, w.bRange[0], w.bRange[1], NEAR_B);
    // (Only on the side of each leg that faces the other one: in between them.)
    if (Math.sign(NEAR_A.lat) !== w.side || Math.sign(NEAR_B.lat) !== w.side) continue;
    const eA = pastStrip(NEAR_A), eB = pastStrip(NEAR_B), e = Math.min(eA, eB);
    const ja = NEAR_A.j + NEAR_A.f, jb = NEAR_B.j + NEAR_B.f;
    const into = Math.min(w.a.to - ja, jb - w.b.from);                    // (how far into the legs from the hairpin: minus = in the hairpin)
    const round = smooth3(-8, 0, into);                                    // the rock comes right round to the hairpin…
    const low = 0.35 + 0.65 * smooth3(0, R.zigTaper, into);                // …but lower there, so you can see round the bend
    // …and right out to the open end (fading out just past the start of leg a and the end of leg b: forward on the map is (sin, -cos)).
    const pastA = -((px - P3.x[w.a.from]) * w.aSin - (pz - P3.z[w.a.from]) * w.aCos), pastB = (px - P3.x[w.b.to]) * w.bSin - (pz - P3.z[w.b.to]) * w.bCos;
    const ends = 1 - smooth3(-2, 12, Math.max(pastA, pastB));
    // The gully at the secret gap: a narrow slot through the rock (wider where it leaves the upper
    // leg, like a funnel), with a clean slope of snow down from one leg to the next.
    const half = R.gullyHalf + R.gullyFunnel * (1 - smooth3(0, 14, eA));
    const gully = w.gap ? 1 - smooth3(half - 1, half + 1.5, Math.abs(ja - w.gap)) : 0;
    if (gully > 0 && e > -1) {
      const floor = NEAR_A.y + (NEAR_B.y - NEAR_A.y) * Math.max(0, Math.min(1, eA / Math.max(0.1, eA + eB))) - 0.4;
      const slot = gully * smooth3(-1, 2, e) * ends;
      h += (floor - h) * slot;
      open = Math.max(open, gully);
    }
    const inside = smooth3(0.8, 7, e) * round * ends; // (between the legs: the rock, or the gully)
    inner = Math.max(inner, inside);
    const amount = inside * (1 - gully);
    if (e < -8) continue;
    // (How high the rock is here is worked out even just outside it, so its edge stands at full height.)
    // (It is a RIDGE, not a box: low along both legs, rising to a crest in the middle. Daniel 2026-12-18: "keep the rocks not just being built straight up like towers".)
    const ridge = R.slopeFoot + (1 - R.slopeFoot) * smooth3(0, R.slopeWide * 0.45, e);
    // (Its top is not a flat sheet either: it keeps climbing all the way to the middle between the two legs, like a
    // tent, and along it stand pointed PEAKS with low saddles between them. Daniel 2026-12-18: "weird sheets on top of
    // the rocks instead of the rocks going higher and coming to a point".)
    const deep = Math.max(e, 0), pointed = 1 - Math.abs(2 * noise2(px * 0.021 + 7.3, pz * 0.021 - 3.1) - 1);
    const peaks = R.zigPeak * low * pointed * pointed * smooth3(1, 13, deep) + Math.min(deep, 40) * R.zigTent;
    const top = Math.max(NEAR_A.y, NEAR_B.y) + low * R.zigHeight * 1.3 * ridge * (0.85 + 0.3 * noise2(px * 0.03, pz * 0.03)) + peaks + 2.5 * rough2(px * 0.05, pz * 0.05);
    topSum += (amount + 0.001) * top; weight += amount + 0.001; ledgeSum += amount + 0.001;
    mass = Math.max(mass, amount);
  }
  // The rest of the mountain round a zigzag is rocky ground (a rock mountain with some snow on it).
  for (const z of ROCK.zigs) {
    if (px < z.box[0] || px > z.box[1] || pz < z.box[2] || pz > z.box[3]) continue;
    let d2 = Infinity;
    for (let i = z.from; i <= z.to; i += 3) d2 = Math.min(d2, (px - P3.x[i]) * (px - P3.x[i]) + (pz - P3.z[i]) * (pz - P3.z[i]));
    region = Math.max(region, 1 - smooth3(40, 90, Math.sqrt(d2)));
  }
  // (No rock on a path, or on the strip of ground beside it: not the closest stretch's, and not
  // that of another stretch close by. It starts a little way past the strip's edge.)
  let clear = L.j >= 0 ? smooth3(0.5, 5, pastStrip(L)) : smooth3(0.5, 5, L.d - P3.half[L.n] - Math.max(P3.shL[L.n], P3.shR[L.n]));
  if (L.other.j >= 0) clear = Math.min(clear, smooth3(0.5, 5, pastStrip(L.other)));
  // The CANYONS round the bridges: a narrow slot right through the rock (wider at its two mouths),
  // with thick rock all along both its sides.
  let beside = 0;
  for (const cn of ROCK.canyons) {
    if (px < cn.box[0] || px > cn.box[1] || pz < cn.box[2] || pz > cn.box[3]) continue;
    let d2 = Infinity, at = 0;
    for (let k = 0; k < cn.x.length; k++) {
      const q = (px - cn.x[k]) * (px - cn.x[k]) + (pz - cn.z[k]) * (pz - cn.z[k]);
      if (q < d2) { d2 = q; at = k; }
    }
    const last = cn.x.length - 1, d = Math.sqrt(d2), fromEnd = Math.min(at, last - at) * cn.length / last;
    const half = cn.half + 6 * (1 - smooth3(2, 18, fromEnd));
    // Its floor is one even slope of snow, from the upper path down to the lower one (no drops to
    // fly off, straight into the next bend). Not on the strips beside the two paths.
    if (d < half + 12) {
      const a = Math.max(0, at - 1), b = Math.min(last, at + 1), ux = cn.x[b] - cn.x[a], uz = cn.z[b] - cn.z[a];
      const along = Math.max(0, Math.min(1, (at + ((px - cn.x[at]) * ux + (pz - cn.z[at]) * uz) / (ux * ux + uz * uz) * (b - a)) / last));
      const eased = along + (along * along * (3 - 2 * along) - along) * 0.6; // (a little flatter at its two mouths)
      let slot = 1 - smooth3(half + 2, half + 12, d);
      if (L.j >= 0) slot *= smooth3(-1, 2, pastStrip(L));
      if (L.other.j >= 0) slot *= smooth3(-1, 2, pastStrip(L.other));
      h += (P3.y[cn.from] + (P3.y[cn.to] - P3.y[cn.from]) * eased - 0.4 - h) * slot;
    }
    open = Math.max(open, 1 - smooth3(half - 1.5, half + 1.5, d));
    inner = Math.max(inner, 1 - smooth3(half + 4, half + 14, d));
    beside = Math.max(beside, 1 - smooth3(half + 16, half + 28, d));
  }
  // Round a bridge: one big rock formation, everything within about R.massifReach of the crossing
  // (its edge wanders in and out). Tall blocks of rock, and beside the bridge it stands well above it.
  for (const g of ROCK.gorges) {
    const far = Math.hypot(px - g.x, pz - g.z);
    nearBridge = Math.max(nearBridge, 1 - smooth3(R.massifReach, R.massifReach * 1.35, far));
    if (far > R.massifReach * 1.2) continue;
    const reach = R.massifReach * (0.9 + 0.28 * noise2(px * 0.011 + 5, pz * 0.011 + 9));
    if (far > reach + 14 && beside <= 0) continue;
    const amount = Math.max(1 - smooth3(reach - 24, reach, far), beside);
    // (Low at its outer edge, sloping up to its full height further in: a hill of rock, not a block.)
    const hill = R.slopeFoot + (1 - R.slopeFoot) * Math.max(smooth3(0, R.slopeWide, reach - far), beside);
    let top = h + hill * (R.massifHeight * (0.8 + 0.35 * noise2(px * 0.03, pz * 0.03)) + 5 * Math.round(1.6 * noise2(px * 0.017 + 40, pz * 0.017))) + 2.5 * rough2(px * 0.05, pz * 0.05);
    const byBridge = 1 - smooth3(R.gorgeReach - 30, R.gorgeReach, far);
    if (byBridge > 0) top += Math.max(0, g.deck + R.gorgeHeight * (0.8 + 0.4 * noise2(px * 0.04, pz * 0.04)) - top) * byBridge;
    topSum += (amount + 0.001) * top; weight += amount + 0.001; ledgeSum += amount + 0.001;
    mass = Math.max(mass, amount * clear);
  }
  // Over a CAVE: a rock mountain all along it, reaching about RACE.cave.reach to each side (its
  // edge wanders in and out), highest over the cave itself. At the cave's two mouths it is cut off
  // flat, straight across the path, so the path rides in through a rock face. (The slot it leaves
  // open over the path is roofed in by the cave itself: buildCavePiece.)
  for (const cv of ROCK.caves) {
    if (px < cv.box[0] || px > cv.box[1] || pz < cv.box[2] || pz > cv.box[3]) continue;
    const C = RACE.cave, d = nearestOn(px, pz, cv.from, cv.to, NEAR_A, 6);
    const reach = C.reach * (0.85 + 0.3 * noise2(px * 0.009 + 3, pz * 0.009 + 8));
    if (d > reach + 4) continue;
    // (How far inside the two mouths: forward on the map is (sin, -cos).)
    const inside = Math.min((px - P3.x[cv.from]) * cv.sinF - (pz - P3.z[cv.from]) * cv.cosF, -((px - P3.x[cv.to]) * cv.sinT - (pz - P3.z[cv.to]) * cv.cosT));
    const amount = (1 - smooth3(reach - 24, reach, d)) * smooth3(-5, 3, inside);
    if (amount <= 0) continue;
    // (Its sides slope up from a low foot. Its two ends, where the mouths are, stay sheer faces.)
    const hill = R.slopeFoot + (1 - R.slopeFoot) * smooth3(0, R.slopeWide * 1.4, reach - d);
    const top = NEAR_A.y + C.rock * hill * (1 + 0.2 * noise2(px * 0.013, pz * 0.013)) + 45 * Math.max(0, 1 - d / reach) + 6 * Math.round(1.5 * noise2(px * 0.017 + 40, pz * 0.017)) + 2.5 * rough2(px * 0.05, pz * 0.05);
    topSum += (amount + 0.001) * top; weight += amount + 0.001; ledgeSum += amount + 0.001;
    // (Over the CAVERN the mountain is whole: the cavern is far wider than the path, so a slot over the path would show daylight. Over the tunnels the slot stays, roofed by the tunnel and its lid.)
    mass = Math.max(mass, amount * (cavernAt(NEAR_A.j) > 0 ? 1 : clear));
    inner = Math.max(inner, Math.min(1, amount * 2));
  }
  // A ROCK MOUNTAIN (TRACK.mounts, race-track.js): one big peak standing on its own. A sheer foot
  // all round, then steep slopes up to one rounded top, with ribs running down it. It stands on
  // LEVEL ground of its own (m.base: as high as the ground on the higher side of it), so where a
  // tall cliff runs into it, the mountain's own face goes all the way down to the ground below.
  // (Its top is finished below, once the cliffs are in: mountShape = how far above m.base it is.)
  let mount = 0, mountShape = 0, mountBase = 0, mountMin = 0, mountOwn = 0;
  for (const m of ROCK.mounts) {
    if (m.base === undefined || px < m.box[0] || px > m.box[1] || pz < m.box[2] || pz > m.box[3]) continue;
    const dx = px - m.x, dz = pz - m.z, d = Math.hypot(dx, dz), a = Math.atan2(dz, dx);
    const r = m.r * (0.88 + 0.07 * Math.sin(a * 3 + m.seed) + 0.04 * Math.sin(a * 7 + m.seed * 1.7)); // (its foot wanders in and out a little, never past m.r)
    if (d > r + 16) continue;
    const u = Math.min(1, d / r), rib = 1 + 0.1 * Math.sin(a * 5 + m.seed * 2.1) * u;
    // (A rounded top, steeper lower down, and a lower shoulder to one side of it.)
    const v = Math.min(1, Math.hypot(dx - Math.cos(m.seed) * m.r * 0.4, dz - Math.sin(m.seed) * m.r * 0.4) / (m.r * 0.5));
    // (A PEAK: its sides slope all the way from a low foot up to a point, like a real mountain,
    // instead of standing straight up like a tower with a round cap: Daniel 2026-12-18.)
    const peak = (w) => Math.pow(1 - Math.pow(w, 1.15), 1.3);
    const dome = Math.max(peak(u), 0.6 * peak(v) * (1 - smooth3(0.8, 1, u)));
    mount = (1 - smooth3(r - 7, r, d)) * clear;
    mountShape = m.h * (0.09 + 0.91 * dome * rib) + 2 * rough2(px * 0.05, pz * 0.05) * u;

    // (In its middle it stands on its own level ground, m.base. Toward its foot that eases to the real
    // ground there, so where it straddles a cliff its low side is a long slope too, not a sheer tower.)
    mountBase = m.base; mountMin = m.h * 0.09; mountOwn = 1 - smooth3(0.3, 0.95, u);
  }
  // A ROCK FIELD (landAt worked out where: L.fieldRaw; buildLandChunk stands the small rocks in it).
  // (farExact: the exact distance² to the closest FAR stretch of path, for the cliff between it and the closest one.)
  let field = L.fieldRaw * (1 - smooth3(LAND_REACH - 70, LAND_REACH - 30, L.d)) * clear;
  const farExact = L.farJ >= 0 ? closestPiece(px, pz, L.farJ, NEAR_F) : Infinity;
  // (And no rock across a secret trail, or on the beach.)
  open = Math.max(open, 1 - smooth3(10, 22, TRAIL_NEAR.d));
  mass *= (1 - open) * (1 - L.sand);
  let top = weight > 0 ? topSum / weight : h;
  // (Under a bridge the rock stops short of the deck, and beside the deck it stands clear of its walls.)
  if (deckOn > 0 && top > deckCap) top -= (top - deckCap) * (1 - deckClear) * deckOn;
  mass *= smooth3(1, 4, top - h); // (rock that would hardly stand above the ground: none)
  mount *= (1 - open) * (1 - L.sand);
  field *= (1 - open) * (1 - L.sand) * (1 - Math.max(Math.min(1, Math.max(mass, mount) * 4), inner, nearBridge));
  // CLIFFS (Daniel 2026-12-14: "use this rock material as the side of very tall cliffs… on the
  // hillside so that the hillside can be flatter"). Two kinds:
  //   1. Between two stretches of path far apart along the race, the mountainside used to slope
  //      from the height of one to the height of the other. Now each side is level with its own
  //      stretch (L.baseN) right out to the line half way between them, and there the higher side
  //      ends in ONE very tall cliff.
  //   2. Along each side of the path run two more lines of cliff (R.cliffAt past the flat ground
  //      beside it, wandering in and out). Each takes a big part of the whole rise or fall of the
  //      mountainside there in one step (R.cliffPart); the ground between them is nearly flat.
  // Along the top edge of every cliff runs a band of ROCK (L.rim): its top is level with the
  // ground up there, and its face drops sheer to the ground below (buildRock draws it; the real
  // ground slopes down hidden underneath it).
  // Not close to the path, on a secret trail, on the beach, under a rock formation, round a
  // bridge, nor in a gully or a canyon (their floors stay smooth). A cliff does run on under a
  // rock mountain, so the two join up.
  let calm = smooth3(22, 48, L.t) * (1 - L.sand) * (1 - Math.max(Math.min(1, mass * 2), inner, nearBridge)) * smooth3(14, 32, TRAIL_NEAR.d);
  // (And never on the strip of ground beside a path, however wide that is.)
  if (L.j >= 0) calm *= smooth3(3, 16, pastStrip(L));
  if (L.other.j >= 0) calm *= smooth3(3, 16, pastStrip(L.other));
  let rim = -1, rimAny = false, rimUp = 0, down = 0;
  // A SHELF (race-track.js "THE SHELF"): close beside the path the ground ends in a cliff on one
  // side (shelf < 0), and a rock wall rises on the other (shelf > 0). Both are cliffs like the
  // others, only right next to the path's strip instead of far out on the mountainside.
  let shelf = 0, shelfPast = 0, shelfAt = -1;
  if (L.j >= 0 && (P3.shelfL[L.j] !== 0 || P3.shelfL[L.j + 1] !== 0)) {
    const v = L.lat < 0 ? P3.shelfL : P3.shelfR;
    shelfPast = pastStrip(L);
    shelf = (v[L.j] + (v[L.j + 1] - v[L.j]) * L.f) * (1 - smooth3(130, 210, shelfPast)) * (1 - L.sand) * (1 - Math.max(Math.min(1, mass * 2), inner, nearBridge));
    if (L.other.j >= 0 && pastStrip(L.other) < 4) shelf = 0;
  }
  if (calm > 0 || shelf !== 0) {
    const before = h;
    let cliffs = 0;
    if (shelf < 0) {
      const drop = R.shelfDrop * -shelf;
      if (shelfPast > R.shelfEdge) h -= drop;
      shelfAt = cliffs; CLIFF_U[cliffs] = R.shelfEdge - shelfPast; CLIFF_D[cliffs++] = drop;
    } else if (shelf > 0) {
      const rise = R.shelfWall * shelf;
      if (shelfPast > R.shelfFoot) h += rise;
      shelfAt = cliffs; CLIFF_U[cliffs] = shelfPast - R.shelfFoot; CLIFF_D[cliffs++] = rise;
    }
    // (Which side of the half-way line this spot is on: by the exact distances to the two
    // stretches. The ground and the rock must agree about that, or a spike of rock stands on the line.)
    const across = farExact < Infinity ? Math.sqrt(farExact) - L.d : 1, mine = across >= 0 ? L.baseN : L.baseF, theirs = across >= 0 ? L.baseF : L.baseN;
    h += (mine - L.base) * calm;
    if (farExact < Infinity && calm > 0) {
      CLIFF_U[cliffs] = (mine > theirs ? 0.5 : -0.5) * Math.abs(across);
      CLIFF_D[cliffs++] = Math.abs(mine - theirs) * calm;
    }

    // (The second kind keeps well clear of the first: two cliffs close together would share the
    // corners of the net between them, and the top of the lower one would be pulled up to the other's.)
    const alone = farExact < Infinity && calm > 0 && CLIFF_D[cliffs - 1] >= 5 ? smooth3(26, 46, Math.abs(across) / 2) : 1;
    const strength = Math.max(smooth3(-0.15, 0.15, noise2(px * 0.0045 + 13, pz * 0.0045 + 71) + (R.cliffShare - 0.5) * 1.4), region) * calm * alone;
    if (strength > 0) {
      const sign = L.wall > 0 ? 1 : -1, whole = Math.abs(L.wall) * (L.wall > 0 ? 115 : 175) * R.cliffGain * (1 - L.sand * 0.92);
      const c1 = R.cliffAt[0] + 16 * noise2(px * 0.011 + 1, pz * 0.011 + 5), c2 = Math.max(c1 + 55, R.cliffAt[1] + 30 * noise2(px * 0.008 + 9, pz * 0.008 + 2));
      const T = L.t, J1 = R.cliffPart[0], J2 = R.cliffPart[1], rest = Math.max(0, 1 - J1 - J2);
      const gentle = rest * (0.4 * Math.min(1, T / c1) + 0.3 * Math.max(0, Math.min(1, (T - c1) / (c2 - c1))) + 0.3 * (T > c2 ? 1 - Math.exp(-(T - c2) / 120) : 0));
      // (Sharp steps, and far fewer bumps: "flatter".)
      h += (sign * whole * (gentle + (T >= c1 ? J1 : 0) + (T >= c2 ? J2 : 0)) - L.liftN - 0.6 * L.bumpN) * strength;
      CLIFF_U[cliffs] = sign * (T - c1); CLIFF_D[cliffs++] = whole * J1 * strength;
      CLIFF_U[cliffs] = sign * (T - c2); CLIFF_D[cliffs++] = whole * J2 * strength;
    }
    top += h - before;
    // (h is now the ground with sharp steps. The band of rock along the top of each one, and the slope hidden under it:)
    for (let k = 0; k < cliffs; k++) {
      const u = CLIFF_U[k], drop = CLIFF_D[k]; // (u: how far in from the cliff's edge, on its HIGH side)
      // (A shelf's own cliff and wall: a narrower band of rock, and it may stand right at the edge of the path's strip.)
      const own = k === shelfAt, band = own ? 4.5 : R.cliffRim;
      if (u < -13 || u > band + 3 || drop < 5) continue;
      rimAny = true;
      const tall = smooth3(10, 16, drop) * (own ? 1 : clear); // (a step lower than about 12 has no rock: just a steep bank. Rock is always too tall to ride up onto)
      if (u >= 0) {
        const under = drop * (1 - smooth3(own ? 1.5 : 4, band, u));
        rim = Math.max(rim, tall * smooth3(0.3, 2.5, under));
        down += under;
      } else {
        // (An even slope across the cliff's edge, going on below 0 on the low side: the net of
        // squares shows an even slope exactly, so the edge of the rock comes out a straight line.)
        rim = Math.max(rim, tall * Math.max(-1, (u + 6.5) / 6.5));
        rimUp = Math.max(rimUp, drop);
      }
    }
  }
  const rimTop = h + rimUp;
  if (mountShape > 0) {
    // (The rock mountain here: on its own level ground, and never less than a good step above the real ground.)
    const peak = Math.max(h + (mountBase - h) * mountOwn + mountShape, h + mountMin);
    top = weight > 0 ? (top * weight + peak * (mount + 0.001)) / (weight + mount + 0.001) : peak;
    mass = Math.max(mass, mount);
  }
  h -= down;

  L.h = h;
  L.mass = mass;
  L.rim = rimAny ? rim * (1 - Math.min(1, mass * 3)) : 0;
  L.top = Math.max(top, rimTop, h);
  L.ledge = weight > 0 ? ledgeSum / weight : 0;
  L.field = field;
  L.rock = Math.max(Math.min(1, mass * 1.5), region * 0.8); // (the ground round the foot of the rock is stony too)
}

// The height of the ground at the outer edge of the flat strip beside the path (worked out once, then remembered).
function edgeHeight(n, side) {
  const store = side > 0 ? P3.edgeR : P3.edgeL;
  if (isNaN(store[n])) {
    const lat = side * (P3.half[n] + (side > 0 ? P3.shR[n] : P3.shL[n]));
    store[n] = landAt(P3.x[n] + P3.cos[n] * lat, P3.z[n] + P3.sin[n] * lat).h;
  }
  return store[n];
}

// A big open snowfield isn't flat like a path: the snow rolls gently up and down.
// (Only where the path is very wide, and fading out toward its edges. It's just for looks.)
function fieldRoll(n, lat, half) {
  const wide = smooth3(2.2 * RW3, 3.2 * RW3, half);
  if (wide === 0) return 0;
  const x = P3.x[n] + P3.cos[n] * lat, z = P3.z[n] + P3.sin[n] * lat;
  return wide * smooth3(0, 16, half - Math.abs(lat)) * (rough2(x * 0.022, z * 0.022) * 1.3 + 0.3);
}

// Where the path splits in two, the island in the middle is a low bank of rocky ground.
function islandMound(n, lat) {
  const island = P3.island[n], a = Math.abs(lat - P3.islandAt[n]);
  if (island <= 0 || a >= island) return 0;
  return 2.4 * smooth3(0, 5, island - a) * Math.min(1, island / 8);
}

// The height of the path strip at point n, `lat` units sideways from the middle.
// (A tilted bend leans like a bowl: its outside edge is higher than its inside edge.)
function stripHeight(n, lat) {
  const a = Math.abs(lat), half = P3.half[n];
  if (a <= half) return P3.y[n] + P3.tilt[n] * lat + fieldRoll(n, lat, half) + islandMound(n, lat);
  const y = P3.y[n] + P3.tilt[n] * (lat > 0 ? half : -half); // the height of the path's edge on this side
  if (P3.bridge[n]) return y;                                 // (a bridge has no ground beside it)
  const wide = lat > 0 ? P3.shR[n] : P3.shL[n], bank = Math.min(3, wide * 0.5), up = 0.45 * bank / 3;
  if (a <= half + bank) return y + up * (a - half) / bank;   // the little bank of snow along the edge
  const edge = edgeHeight(n, lat > 0 ? 1 : -1);
  if (a >= half + wide) return edge;
  return y + up + (edge - y - up) * (a - half - bank) / (wide - bank);
}

// Where a spot on the path is in the world. along = distance along the path (track units),
// side = how far left/right (in road widths, like a sled's x). Fills in `out`.
// A snow ramp there lifts it (that is where a sled really is); `plain` = true leaves ramps out
// (the camera uses that, so it glides past a ramp instead of nodding at it).
function pathSpot(along, side, out, plain) {
  const f0 = Math.max(0, Math.min(P3.N - 0.001, along / RACE.segmentLength));
  const i = Math.floor(f0), f = f0 - i, lat = side * RW3;
  const heading = P3.heading[i] + (P3.heading[i + 1] - P3.heading[i]) * f;
  const c = Math.cos(heading), s = Math.sin(heading);
  out.x = P3.x[i] + (P3.x[i + 1] - P3.x[i]) * f + c * lat;
  out.z = P3.z[i] + (P3.z[i + 1] - P3.z[i]) * f + s * lat;
  const y0 = stripHeight(i, lat), y1 = stripHeight(i + 1, lat);
  out.y = y0 + (y1 - y0) * f + (plain ? 0 : rampHeightAt(along, side) * U3);
  // Far off the path (past the strip of ground that belongs to it): the mountain itself.
  const past = Math.abs(lat) - P3.half[i] - (lat > 0 ? P3.shR[i] : P3.shL[i]);
  if (past > 2.5) { const t = smooth3(2.5, 7, past); out.y = out.y * (1 - t) + landGround(out.x, out.z) * t; }
  // The mountain can still rise a little above the strip (just past the narrow strip on the inside
  // of a tight bend, where the ground climbs steeply): a sled rides on top of it there, never
  // inside it. (Daniel 2026-12-14: "swimming in the grass/snow".)
  if (!P3.bridge[i]) out.y = Math.max(out.y, landGround(out.x, out.z));
  out.heading = heading;
  const a = Math.max(0, i - 1), b = Math.min(P3.N, i + 3);
  out.slope = (P3.y[b] - P3.y[a]) / ((b - a) * SEG3); // minus = downhill
  out.index = i;
  return out;
}

// ---------- The ground anywhere on the mountain ----------
// The mountain is drawn as a net of triangles, with a corner every CELL units (see buildLandChunk).
// A sled that is off the path rides on exactly that net, so it never sinks into it or floats over it.

// Right under the path (and the strip of ground that belongs to it) the mountain is pushed
// down a little, so it never pokes up through the path.
function sinkUnderPath(L) {
  let sink = 2.5 * (1 - smooth3(L.half + SHOULDER3 + 9, L.half + SHOULDER3 + 24, L.d));
  // (Not beside a shelf: there the top of the cliff, or the foot of the rock wall, is right at the
  // edge of the path's strip and has to stay level with it.)
  if (L.j >= 0 && P3.shelfL[L.j] !== 0 && pastStrip(L) > -0.5) sink *= 1 - Math.abs((L.lat < 0 ? P3.shelfL : P3.shelfR)[L.j]);
  return sink;
}
// The height of the path's own strip (the path + the ground beside it that belongs to it)
// right over this spot, or Infinity if the spot isn't under the strip.
// (Careful: stripHeight can call landAt, which reuses the LAND object, so L is read first.)
// (Two stretches of path close together: the lower of their two strips.)
function groundUnderStrip(L) {
  const j2 = L.other.j, f2 = L.other.f, lat2 = L.other.lat;
  return Math.min(stripOver(L.j, L.f, L.lat), stripOver(j2, f2, lat2));
}
// (Where the strip climbs very steeply to the mountain, on the inside of the tightest hairpins,
// the net's triangles are too big to follow it, and a little of the mountain still shows over the
// strip in teeth. poseSled's pathSpot rides on whichever is higher, so a sled never sinks there.)
function stripOver(j, f, lat) {
  if (j < 0 || j >= P3.N || P3.bridge[j]) return Infinity;
  const room = P3.half[j] + (lat > 0 ? P3.shR[j] : P3.shL[j]);
  if (Math.abs(lat) > room) return Infinity;
  return stripHeight(j, lat) * (1 - f) + stripHeight(j + 1, lat) * f;
}
// The height of the mountain's net at a spot: pushed down a little under the path, and NEVER
// above the path's strip. (Inside a tight bend the mountain is a blend of both sides of the
// bend, and on a tilted bend the inside edge is lower than the middle: the grass or snow used to
// poke up through the strip there, so a sled on it looked like it was swimming. Daniel 2026-12-14.)
function landNetHeight(L) {
  const sunk = L.h - sinkUnderPath(L);
  return Math.min(sunk, groundUnderStrip(L) - 0.6);
}
// The height of the net at one of its corners (worked out once, then remembered).
// (And, where rock stands at a corner: how much (a rock formation: NET_MASS; the band of rock
// along the top of a cliff: NET_RIM), and how high its top is. See rockMassAt.)
const NET = new Map(), NET_MASS = new Map(), NET_RIM = new Map(), NET_TOP = new Map();
function netHeight(ix, iz) {
  const key = (ix + 40000) * 100000 + (iz + 40000);
  let h = NET.get(key);
  if (h === undefined) {
    if (NET.size > 60000) { NET.clear(); NET_MASS.clear(); NET_RIM.clear(); NET_TOP.clear(); }
    const L = landAt(ix * 5, iz * 5), mass = L.mass, rim = L.rim, raw = L.h; // (read now: landNetHeight can call landAt again, and that reuses L)
    // (The top of a cliff right beside the path (a shelf) is pushed down with the ground there, so it stays level with it.)
    const top = rim > 0 && mass === 0 ? L.top - sinkUnderPath(L) : L.top;
    h = landNetHeight(L);
    NET.set(key, h);
    if (mass > 0) NET_MASS.set(key, mass);
    if (rim !== 0) NET_RIM.set(key, rim);
    if (mass > 0 || rim !== 0 || top > raw + 0.5) NET_TOP.set(key, top);
  }
  return h;
}
// How much ROCK stands at a spot on the map: 0 … 1, and from RACE.rock.edge up it is solid rock
// (blended from the corners of the net, exactly as buildRock draws the edge of the rock).
// A sled can't go where this says rock (race-game.js rockHit).
function netMass(ix, iz) {
  netHeight(ix, iz);
  return NET_MASS.get((ix + 40000) * 100000 + (iz + 40000)) || 0;
}
function rockMassAt(x, z) {
  const gx = x / 5, gz = z / 5, ix = Math.floor(gx), iz = Math.floor(gz), fx = gx - ix, fz = gz - iz;
  const a = netMass(ix, iz), b = netMass(ix + 1, iz), c = netMass(ix, iz + 1), d = netMass(ix + 1, iz + 1);
  return (a + (b - a) * fx) * (1 - fz) + (c + (d - c) * fx) * fz;
}
// The same for the band of rock along the top edge of a CLIFF…
function netRim(ix, iz) {
  netHeight(ix, iz);
  return NET_RIM.get((ix + 40000) * 100000 + (iz + 40000)) || 0;
}
function rimAt(x, z) {
  const gx = x / 5, gz = z / 5, ix = Math.floor(gx), iz = Math.floor(gz), fx = gx - ix, fz = gz - iz;
  const a = netRim(ix, iz), b = netRim(ix + 1, iz), c = netRim(ix, iz + 1), d = netRim(ix + 1, iz + 1);
  return (a + (b - a) * fx) * (1 - fz) + (c + (d - c) * fx) * fz;
}
// …and how high the top of the rock is over a spot (a corner of the net with no rock counts as the ground there).
function netTop(ix, iz) {
  const h = netHeight(ix, iz), top = NET_TOP.get((ix + 40000) * 100000 + (iz + 40000));
  return top === undefined ? h : top;
}
function rockTopAt(x, z) {
  const gx = x / 5, gz = z / 5, ix = Math.floor(gx), iz = Math.floor(gz), fx = gx - ix, fz = gz - iz;
  const a = netTop(ix, iz), b = netTop(ix + 1, iz), c = netTop(ix, iz + 1), d = netTop(ix + 1, iz + 1);
  return (a + (b - a) * fx) * (1 - fz) + (c + (d - c) * fx) * fz;
}
// Is there solid rock at (x, z) for a sled that is `y` high? A rock formation is solid whatever
// the height (nobody flies over it). A CLIFF is solid from below only: a sled up on top of it
// (or flying in level with its top) rides over its edge and off it.
function rockSolidAt(x, z, y) {
  const mass = rockMassAt(x, z);
  if (NET_RIM.size === 0) return mass;
  const rim = rimAt(x, z);
  return rim > mass && y < rockTopAt(x, z) - 8 ? rim : mass;
}
// Is the spot (x, y, z) inside rock? (For the camera: it stays out of the rock.)
function insideRock(x, y, z) {
  if (rockMassAt(x, z) < RACE.rock.edge && rimAt(x, z) < RACE.rock.edge) return false;
  const ix = Math.floor(x / 5), iz = Math.floor(z / 5);
  let top = -Infinity;
  for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) top = Math.max(top, NET_TOP.get((ix + a + 40000) * 100000 + (iz + b + 40000)) || -Infinity);
  return y < top + 2;
}
// The height of the mountain at any spot on the map (on the triangle of the net that spot is in).
// (On top of a CLIFF the band of rock along its edge is the ground: level, right out to the edge.)
function landGround(x, z) {
  const gx = x / 5, gz = z / 5, ix = Math.floor(gx), iz = Math.floor(gz), fx = gx - ix, fz = gz - iz;
  const a = netHeight(ix, iz), b = netHeight(ix + 1, iz), c = netHeight(ix, iz + 1), d = netHeight(ix + 1, iz + 1);
  const g = fx + fz <= 1 ? a + (b - a) * fx + (c - a) * fz : d + (c - d) * (1 - fx) + (b - d) * (1 - fz);
  return NET_RIM.size > 0 && rimAt(x, z) >= RACE.rock.edge ? Math.max(g, rockTopAt(x, z)) : g;
}
// The height of the ground at any spot on the map: the path where there is path, the mountain elsewhere.
const WT = {}, WS = {};
function worldHeight(x, z, hint) {
  worldToTrack(x, z, WT, hint);
  return pathSpot(WT.y, WT.x, WS, true).y;
}

// Little hills along a secret trail (the trail over the hills near the start): the ground
// rises and falls along it, and fades back to normal a little way to each side.
// (Also remembers how far the nearest trail is, in TRAIL_NEAR.d: no cliffs on a trail.)
const TRAIL_NEAR = { d: Infinity };
function trailHills(px, pz) {
  let rise = 0;
  for (const t of TRACK.trails) {
    if (px < t.minX - 90 || px > t.maxX + 90 || pz < t.minZ - 90 || pz > t.maxZ + 90) continue;
    let best = Infinity, at = 0;
    for (let i = 0; i < t.count; i += 3) {
      const d = (t.x[i] - px) * (t.x[i] - px) + (t.z[i] - pz) * (t.z[i] - pz);
      if (d < best) { best = d; at = i; }
    }
    TRAIL_NEAR.d = Math.min(TRAIL_NEAR.d, Math.sqrt(best));
    if (!t.hills) continue;
    const s = at * t.step, ends = smooth3(0, 45, Math.min(s, t.length - s));
    rise += t.hills * (0.5 - 0.5 * Math.cos(s / t.hillEvery * Math.PI * 2)) * ends * Math.exp(-best / (38 * 38));
  }
  return rise;
}

// ---------- Building shapes out of triangles ----------
// A MeshBuilder collects triangles (each corner has a spot and a color). `place` says where
// the next shapes go (and which way they face, and how big), so a tree can be described
// once, around (0, 0, 0), and then planted anywhere.

function MeshBuilder() {
  this.p = [];
  this.c = [];
  this.place(0, 0, 0, 0, 1);
  this.flip = false;
}
MeshBuilder.prototype.place = function (x, y, z, turn, size) {
  this.ox = x; this.oy = y; this.oz = z;
  this.cs = Math.cos(turn || 0); this.sn = Math.sin(turn || 0);
  this.k = size || 1;
};
// (nx, ny, nz = which way the surface faces at this corner. Only ROUND shapes give it, and only
// a builder with `smooth = true` keeps it: see `ball`, `pipe` and `smoothGeometry` below.)
MeshBuilder.prototype.vert = function (x, y, z, col, nx, ny, nz) {
  const X = x * this.k, Y = y * this.k, Z = z * this.k * (this.flip ? -1 : 1);
  this.p.push(this.ox + X * this.cs + Z * this.sn, this.oy + Y, this.oz - X * this.sn + Z * this.cs);
  this.c.push(col[0], col[1], col[2]);
  if (!this.smooth) return;
  if (!this.n) this.n = [];
  if (nx === undefined) { this.n.push(0, 0, 0); return; } // (a flat face: worked out later)
  const NZ = nz * (this.flip ? -1 : 1);
  this.n.push(nx * this.cs + NZ * this.sn, ny, -nx * this.sn + NZ * this.cs);
};
MeshBuilder.prototype.tri = function (a, b, c, col) {
  this.vert(a[0], a[1], a[2], col); this.vert(b[0], b[1], b[2], col); this.vert(c[0], c[1], c[2], col);
};
MeshBuilder.prototype.quad = function (a, b, c, d, col) {
  this.tri(a, b, c, col); this.tri(a, c, d, col);
};
// A box from its middle and its size.
MeshBuilder.prototype.box = function (cx, cy, cz, sx, sy, sz, col) {
  const x0 = cx - sx / 2, x1 = cx + sx / 2, y0 = cy - sy / 2, y1 = cy + sy / 2, z0 = cz - sz / 2, z1 = cz + sz / 2;
  const v = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
  for (const f of [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0]]) this.quad(v[f[0]], v[f[1]], v[f[2]], v[f[3]], col);
};
// A tube (or a cone, if one end's radius is 0) from one point to another.
MeshBuilder.prototype.tube = function (a, ra, b, rb, sides, col, capped) {
  const ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2];
  const len = Math.hypot(ax, ay, az) || 1;
  const dx = ax / len, dy = ay / len, dz = az / len;
  // Two directions at right angles to the tube.
  let ux = dy, uy = -dx, uz = 0;
  if (Math.abs(dx) + Math.abs(dy) < 0.001) { ux = 1; uy = 0; uz = 0; }
  const ul = Math.hypot(ux, uy, uz); ux /= ul; uy /= ul; uz /= ul;
  const vx = dy * uz - dz * uy, vy = dz * ux - dx * uz, vz = dx * uy - dy * ux;
  const ring = (p, r, k) => {
    const an = k / sides * Math.PI * 2, c = Math.cos(an) * r, s = Math.sin(an) * r;
    return [p[0] + ux * c + vx * s, p[1] + uy * c + vy * s, p[2] + uz * c + vz * s];
  };
  for (let k = 0; k < sides; k++) {
    const a0 = ring(a, ra, k), a1 = ring(a, ra, k + 1), b0 = ring(b, rb, k), b1 = ring(b, rb, k + 1);
    const tone = shade3(col, 0.9 + 0.2 * (k / sides));
    if (rb > 0) this.quad(a0, a1, b1, b0, tone); else this.tri(a0, a1, b, tone);
    if (capped && rb > 0) this.tri(b0, b1, b, tone);
  }
};
// A lumpy ball (a 20-sided shape with its corners pushed in and out a bit). Triangles that
// face up can have their own color: that's how snow sits on top of the trees.
const ICO_T = (1 + Math.sqrt(5)) / 2;
const ICO_V = [[-1, ICO_T, 0], [1, ICO_T, 0], [-1, -ICO_T, 0], [1, -ICO_T, 0], [0, -1, ICO_T], [0, 1, ICO_T], [0, -1, -ICO_T], [0, 1, -ICO_T], [ICO_T, 0, -1], [ICO_T, 0, 1], [-ICO_T, 0, -1], [-ICO_T, 0, 1]]
  .map((v) => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; });
const ICO_F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
MeshBuilder.prototype.blob = function (cx, cy, cz, rx, ry, rz, col, seed, lumpy, topCol) {
  const v = ICO_V.map((p, i) => {
    const k = 1 + (rand2(seed * 31 + i, seed) - 0.5) * (lumpy === undefined ? 0.3 : lumpy);
    return [cx + p[0] * rx * k, cy + p[1] * ry * k, cz + p[2] * rz * k];
  });
  ICO_F.forEach((f, i) => {
    const up = (ICO_V[f[0]][1] + ICO_V[f[1]][1] + ICO_V[f[2]][1]) / 3;
    const base = topCol && up > 0.25 ? topCol : col;
    this.tri(v[f[0]], v[f[1]], v[f[2]], shade3(base, 0.93 + rand2(i, seed + 5) * 0.14));
  });
};
// ----- Round shapes (for a builder with `smooth = true`) -----
// The shapes above look carved: every triangle is flat. These two also tell each corner
// which way the surface faces there, so the light changes smoothly across them and they
// look properly round (painted with `smoothPaint`).

// A smooth ball (or an egg: rx, ry, rz = its size sideways, up and forward).
MeshBuilder.prototype.ball = function (cx, cy, cz, rx, ry, rz, col, rings, around) {
  rings = rings || 7; around = around || 12;
  const at = (i, j) => {
    const v = i / rings * Math.PI, u = j / around * Math.PI * 2;
    const x = Math.sin(v) * Math.cos(u), y = Math.cos(v), z = Math.sin(v) * Math.sin(u);
    return [cx + x * rx, cy + y * ry, cz + z * rz, x / rx, y / ry, z / rz];
  };
  const corner = (q) => this.vert(q[0], q[1], q[2], col, q[3], q[4], q[5]);
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < around; j++) {
      const a = at(i, j), b = at(i, j + 1), c = at(i + 1, j + 1), d = at(i + 1, j);
      if (i > 0) { corner(a); corner(b); corner(c); }
      if (i < rings - 1) { corner(a); corner(c); corner(d); }
    }
  }
};
// A smooth round pipe from one point to another (the ends can be different sizes; 0 = a point).
// capped = true closes both ends with a flat lid.
MeshBuilder.prototype.pipe = function (a, ra, b, rb, col, capped, sides) {
  sides = sides || 12;
  const ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2];
  const len = Math.hypot(ax, ay, az) || 1;
  const dx = ax / len, dy = ay / len, dz = az / len;
  // Two directions at right angles to the pipe.
  let ux = dy, uy = -dx, uz = 0;
  if (Math.abs(dx) + Math.abs(dy) < 0.001) { ux = 1; uy = 0; uz = 0; }
  const ul = Math.hypot(ux, uy, uz); ux /= ul; uy /= ul; uz /= ul;
  const vx = dy * uz - dz * uy, vy = dz * ux - dx * uz, vz = dx * uy - dy * ux;
  const ring = (p, r, k) => {
    const an = k / sides * Math.PI * 2, c = Math.cos(an), s = Math.sin(an);
    const ox = ux * c + vx * s, oy = uy * c + vy * s, oz = uz * c + vz * s; // straight out from the middle of the pipe
    return [p[0] + ox * r, p[1] + oy * r, p[2] + oz * r, ox, oy, oz];
  };
  const corner = (q) => this.vert(q[0], q[1], q[2], col, q[3], q[4], q[5]);
  const lid = (q, way) => this.vert(q[0], q[1], q[2], col, dx * way, dy * way, dz * way);
  for (let k = 0; k < sides; k++) {
    const a0 = ring(a, ra, k), a1 = ring(a, ra, k + 1), b0 = ring(b, rb, k), b1 = ring(b, rb, k + 1);
    if (rb > 0) { corner(a0); corner(a1); corner(b1); corner(a0); corner(b1); corner(b0); }
    else { corner(a0); corner(a1); corner(b0); } // (a point at the far end)
    if (capped && ra > 0) { lid(a0, -1); lid(a1, -1); lid([a[0], a[1], a[2]], -1); }
    if (capped && rb > 0) { lid(b0, 1); lid(b1, 1); lid([b[0], b[1], b[2]], 1); }
  }
};
// The finished shape, with smooth light. Flat faces (boxes, quads) get their own flat light,
// and every triangle is turned to face OUT, the same way its corners say the surface faces.
MeshBuilder.prototype.smoothGeometry = function () {
  const p = this.p, c = this.c, n = this.n || [];
  const swap = (arr, i, j) => { for (let k = 0; k < 3; k++) { const t = arr[i + k]; arr[i + k] = arr[j + k]; arr[j + k] = t; } };
  for (let i = 0; i < p.length; i += 9) {
    const ux = p[i + 3] - p[i], uy = p[i + 4] - p[i + 1], uz = p[i + 5] - p[i + 2];
    const vx = p[i + 6] - p[i], vy = p[i + 7] - p[i + 1], vz = p[i + 8] - p[i + 2];
    let fx = uy * vz - uz * vy, fy = uz * vx - ux * vz, fz = ux * vy - uy * vx; // which way the triangle itself faces
    const sx = n[i] + n[i + 3] + n[i + 6], sy = n[i + 1] + n[i + 4] + n[i + 7], sz = n[i + 2] + n[i + 5] + n[i + 8];
    if (sx === 0 && sy === 0 && sz === 0) {
      const l = Math.hypot(fx, fy, fz) || 1;
      for (let k = 0; k < 9; k += 3) { n[i + k] = fx / l; n[i + k + 1] = fy / l; n[i + k + 2] = fz / l; }
      continue;
    }
    if (fx * sx + fy * sy + fz * sz < 0) { swap(p, i + 3, i + 6); swap(c, i + 3, i + 6); swap(n, i + 3, i + 6); }
    for (let k = 0; k < 9; k += 3) {
      const l = Math.hypot(n[i + k], n[i + k + 1], n[i + k + 2]) || 1;
      n[i + k] /= l; n[i + k + 1] /= l; n[i + k + 2] /= l;
    }
  }
  const g = this.geometry();
  g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n), 3));
  return g;
};

MeshBuilder.prototype.geometry = function () {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(this.p), 3));
  g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(this.c), 3));
  return g;
};

// The same, for the GROUND (the path and the snow beside it). Trees and rocks look good
// "carved" (every triangle its own shade), but snow should look soft. So here neighbouring
// triangles share their light at each corner (a "smooth normal"), and every corner knows
// where it is on the snow picture (see makeSnowPicture). ox, oz = where the piece is in the world.
MeshBuilder.prototype.groundGeometry = function (ox, oz) {
  const p = this.p, c = this.c, count = p.length / 3;
  const normal = new Float32Array(p.length), uv = new Float32Array(count * 2);
  const sums = new Map(), keys = new Array(count);
  const swap = (arr, i, j) => { for (let k = 0; k < 3; k++) { const t = arr[i + k]; arr[i + k] = arr[j + k]; arr[j + k] = t; } };
  for (let i = 0; i < count; i += 3) {
    const a = i * 3, b = a + 3, d = a + 6;
    // Which way this triangle faces (always made to face UP, so the light falls on its top).
    let nx = (p[b + 1] - p[a + 1]) * (p[d + 2] - p[a + 2]) - (p[b + 2] - p[a + 2]) * (p[d + 1] - p[a + 1]);
    let ny = (p[b + 2] - p[a + 2]) * (p[d] - p[a]) - (p[b] - p[a]) * (p[d + 2] - p[a + 2]);
    let nz = (p[b] - p[a]) * (p[d + 1] - p[a + 1]) - (p[b + 1] - p[a + 1]) * (p[d] - p[a]);
    if (ny < 0) { swap(p, b, d); swap(c, b, d); nx = -nx; ny = -ny; nz = -nz; }
    for (let v = i; v < i + 3; v++) {
      const key = Math.round(p[v * 3] * 16) + "_" + Math.round(p[v * 3 + 1] * 16) + "_" + Math.round(p[v * 3 + 2] * 16);
      keys[v] = key;
      let sum = sums.get(key);
      if (!sum) { sum = [0, 0, 0]; sums.set(key, sum); }
      sum[0] += nx; sum[1] += ny; sum[2] += nz;
    }
  }
  const su = ((ox % SNOW_TILE) + SNOW_TILE) % SNOW_TILE, sv = ((oz % SNOW_TILE) + SNOW_TILE) % SNOW_TILE;
  for (let v = 0; v < count; v++) {
    const sum = sums.get(keys[v]), len = Math.hypot(sum[0], sum[1], sum[2]) || 1;
    normal[v * 3] = sum[0] / len; normal[v * 3 + 1] = sum[1] / len; normal[v * 3 + 2] = sum[2] / len;
    uv[v * 2] = (p[v * 3] + su) / SNOW_TILE; uv[v * 2 + 1] = (p[v * 3 + 2] + sv) / SNOW_TILE;
  }
  const g = this.geometry();
  g.setAttribute("normal", new THREE.BufferAttribute(normal, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
};

// ---------- Trees, bushes, rocks… as little 3D models ----------
// Each one is built around (0, 0, 0), standing on the ground. Sizes are in 3D units
// (a sled is 6 wide). `seed` makes every tree a little different.

const COL = {
  bark: rgb3("#5b3f26"), barkOlive: rgb3("#6b5a45"), barkPalm: rgb3("#8b6a42"),
  pine: rgb3("#2c5a3a"), leafDark: rgb3("#345026"), leaf: rgb3("#47692f"), leafLight: rgb3("#64883d"),
  olive: rgb3("#75865a"), oliveLight: rgb3("#98a97c"),
  blossom: rgb3("#f6d6df"), blossomDeep: rgb3("#e9a9bf"), palm: rgb3("#3f7a3a"),
  rock: rgb3("#4a4744"), rockLight: rgb3("#6a6660"), snow: rgb3("#f7fafd"),
  boulder: rgb3("#a08d6c"), boulderLight: rgb3("#cdbb96"),
  wood: rgb3("#8b5a2b"), woodDark: rgb3("#5e3b1c"), orange: rgb3("#f97316"), dark: rgb3("#1f2937"),
  reed: rgb3("#7c8b3e"), reedTip: rgb3("#7a5230"),
};

const MODELS = {
  bush(B, seed, snowy) {
    const top = snowy ? COL.snow : null;
    B.blob(-2.1, 1.5, 0.2, 2.5, 2.0, 2.4, COL.leafDark, seed, 0.3, top);
    B.blob(0.2, 2.1, -0.2, 3.0, 2.6, 2.9, COL.leaf, seed + 1, 0.3, top);
    B.blob(2.2, 1.5, 0.3, 2.4, 1.9, 2.3, COL.leafLight, seed + 2, 0.3, top);
  },
  bushSnow(B, seed) { MODELS.bush(B, seed, true); },
  oak(B, seed, snowy) {
    const top = snowy ? COL.snow : null;
    B.tube([0, 0, 0], 1.0, [0.2, 6.5, 0], 0.6, 6, COL.bark);
    B.tube([0.1, 4.5, 0], 0.45, [-2.6, 7.5, 0.6], 0.25, 4, COL.bark);
    B.tube([0.1, 4.8, 0], 0.45, [2.6, 7.8, -0.5], 0.25, 4, COL.bark);
    B.blob(0, 10.6, 0, 5.2, 4.3, 5.2, COL.leaf, seed, 0.32, top);
    B.blob(-3.6, 8.4, 1.0, 3.9, 3.1, 3.9, COL.leafDark, seed + 1, 0.32, top);
    B.blob(3.6, 8.8, -0.8, 3.9, 3.2, 3.9, COL.leafLight, seed + 2, 0.32, top);
    B.blob(0.4, 8.6, 3.0, 3.4, 2.8, 3.2, COL.leaf, seed + 3, 0.32, top);
  },
  oakSnow(B, seed) { MODELS.oak(B, seed, true); },
  // A tall tree of the deep woods: a straight trunk and four layers of dark branches, each with snow lying on it.
  pineSnow(B, seed) {
    const green = shade3(COL.pine, 0.85 + rand2(seed, 3) * 0.3);
    B.tube([0, 0, 0], 0.75, [0, 6, 0], 0.5, 5, COL.bark);
    for (const [y0, y1, r] of [[3.6, 10.5, 4.7], [7.6, 14.5, 3.9], [11.8, 18.6, 3.0], [16, 22, 2.1]]) {
      B.tube([0, y0, 0], r, [0, y1, 0], 0, 6, green);
      B.tube([0, y0 + (y1 - y0) * 0.3, 0], r * 0.74, [0, y1 + 0.25, 0], 0, 6, COL.snow);
    }
  },
  // A GIANT tree of the deep woods: a trunk like a tower, and far above the path, layer upon
  // layer of dark branches with snow lying on them. (Its lowest branches are well above a sled and the camera.)
  giantPine(B, seed) {
    const green = shade3(COL.pine, 0.72 + rand2(seed, 3) * 0.3);
    const h = 60 + rand2(seed, 7) * 22; // how tall it is (a sled is 6 wide)
    B.tube([0, 0, 0], 2.7, [0, h * 0.45, 0], 1.8, 7, COL.bark);
    B.tube([0, h * 0.45, 0], 1.8, [0, h * 0.85, 0], 0.7, 6, shade3(COL.bark, 0.85));
    for (let k = 0; k < 6; k++) {
      const t = k / 5, y0 = h * (0.3 + 0.52 * t), y1 = y0 + h * 0.2, r = 13.5 - 9 * t;
      B.tube([0, y0, 0], r, [0, y1, 0], 0, 7, shade3(green, 1 - 0.06 * (k % 2)));
      B.tube([0, y0 + (y1 - y0) * 0.3, 0], r * 0.74, [0, y1 + 0.3, 0], 0, 7, COL.snow);
    }
  },
  // The big bushes that hide the ends of a secret shortcut.
  thicket(B, seed, snowy) {
    const top = snowy ? COL.snow : null;
    B.blob(-3.4, 2.6, 0.3, 4.0, 3.4, 3.6, COL.leafDark, seed, 0.3, top);
    B.blob(0.4, 3.6, -0.3, 4.8, 4.6, 4.2, COL.leaf, seed + 1, 0.3, top);
    B.blob(3.6, 2.6, 0.4, 3.8, 3.2, 3.5, COL.leafLight, seed + 2, 0.3, top);
  },
  thicketSnow(B, seed) { MODELS.thicket(B, seed, true); },
  olive(B, seed) {
    B.tube([0, 0, 0], 1.2, [-0.9, 2.8, 0.3], 0.9, 6, COL.barkOlive);
    B.tube([-0.9, 2.8, 0.3], 0.9, [0.5, 5.6, -0.2], 0.6, 6, COL.barkOlive);
    B.tube([0, 4.2, 0], 0.4, [-3, 6.4, 0.5], 0.25, 4, COL.barkOlive);
    B.blob(0.3, 7.6, 0, 4.8, 2.9, 4.6, COL.olive, seed, 0.35);
    B.blob(-3.4, 6.8, 0.8, 3.3, 2.2, 3.2, COL.oliveLight, seed + 1, 0.35);
    B.blob(3.5, 7.0, -0.6, 3.4, 2.3, 3.3, COL.olive, seed + 2, 0.35);
  },
  almond(B, seed) {
    B.tube([0, 0, 0], 0.7, [0, 5.5, 0], 0.45, 5, COL.woodDark);
    for (const [x, z] of [[-3, 0.5], [3, -0.5], [0.3, 2.8], [-0.3, -2.6]]) B.tube([0, 5, 0], 0.3, [x, 8.5, z], 0.15, 4, COL.woodDark);
    B.blob(0, 9.6, 0, 4.2, 3.1, 4.2, COL.blossom, seed, 0.4, COL.snow);
    B.blob(-3.2, 8.2, 0.6, 3.0, 2.3, 3.0, COL.blossomDeep, seed + 1, 0.4, COL.blossom);
    B.blob(3.2, 8.4, -0.6, 3.1, 2.4, 3.1, COL.blossom, seed + 2, 0.4, COL.snow);
    B.blob(0.3, 8.0, 2.8, 2.6, 2.0, 2.6, COL.blossomDeep, seed + 3, 0.4, COL.blossom);
  },
  palm(B, seed) {
    B.tube([0, 0, 0], 0.75, [-0.6, 7, 0], 0.6, 6, COL.barkPalm);
    B.tube([-0.6, 7, 0], 0.6, [-0.2, 14, 0.2], 0.52, 6, shade3(COL.barkPalm, 0.9));
    B.tube([-0.2, 14, 0.2], 0.52, [0.6, 20, 0], 0.45, 6, COL.barkPalm);
    for (let k = 0; k < 8; k++) {
      const an = k / 8 * Math.PI * 2 + seed, c = Math.cos(an), s = Math.sin(an);
      const top = [0.6, 20.3, 0], mid = [0.6 + c * 3.2, 21.6, s * 3.2], tip = [0.6 + c * 6.4, 18.2, s * 6.4];
      const wide = [-s * 0.9, 0, c * 0.9];
      const leaf = shade3(COL.palm, 0.85 + (k % 3) * 0.12);
      B.tri(top, [mid[0] + wide[0], mid[1], mid[2] + wide[2]], [mid[0] - wide[0], mid[1], mid[2] - wide[2]], leaf);
      B.tri([mid[0] + wide[0], mid[1], mid[2] + wide[2]], tip, [mid[0] - wide[0], mid[1], mid[2] - wide[2]], shade3(leaf, 0.9));
    }
  },
  rock(B, seed, snowy) {
    B.blob(0, 1.3, 0, 3.6, 2.6, 3.0, COL.rock, seed, 0.5, snowy ? COL.snow : COL.rockLight);
    B.blob(2.0, 0.7, 0.8, 1.7, 1.3, 1.6, shade3(COL.rock, 0.9), seed + 4, 0.5, snowy ? COL.snow : null);
  },
  rockSnow(B, seed) { MODELS.rock(B, seed, true); },
  // A BOULDER: a huge pale rock out on the mountainside (it is placed several times bigger than
  // a normal rock). Run into one and you must answer a question (race-game.js: hitBoulder).
  // Its sandy color is how you tell it from an ordinary rock.
  boulder(B, seed, snowy) {
    B.blob(0, 1.2, 0, 3.4, 2.9, 3.1, COL.boulder, seed, 0.55, snowy ? COL.snow : COL.boulderLight);
    B.blob(1.9, 0.6, 1.0, 1.9, 1.5, 1.7, shade3(COL.boulder, 0.88), seed + 4, 0.5, snowy ? COL.snow : null);
    B.blob(-1.8, 0.5, -0.9, 1.5, 1.2, 1.4, shade3(COL.boulder, 0.8), seed + 9, 0.5, null);
  },
  snowman(B, seed) {
    B.blob(0, 1.9, 0, 2.1, 2.0, 2.1, COL.snow, seed, 0.08);
    B.blob(0, 4.5, 0, 1.55, 1.5, 1.55, COL.snow, seed + 1, 0.08);
    B.blob(0, 6.3, 0, 1.1, 1.1, 1.1, COL.snow, seed + 2, 0.08);
    B.box(0, 7.25, 0, 2.0, 0.2, 2.0, COL.dark);
    B.box(0, 7.9, 0, 1.3, 1.2, 1.3, COL.dark);
    B.tube([0, 6.3, 1.0], 0.22, [0, 6.2, 2.0], 0, 5, COL.orange);
    B.box(0, 5.5, 0, 2.5, 0.45, 2.5, rgb3("#2563eb"));
    B.tube([-1.3, 4.8, 0], 0.12, [-3.2, 6.2, 0.3], 0.08, 4, COL.woodDark);
    B.tube([1.3, 4.8, 0], 0.12, [3.2, 5.6, 0.3], 0.08, 4, COL.woodDark);
  },
  cabin(B) {
    const wall = COL.wood, roof = rgb3("#3f2a17");
    B.box(0, 3.4, 0, 15, 6.8, 10, wall);
    for (let y = 1; y < 6.8; y += 1.1) B.box(0, y, 0, 15.15, 0.14, 10.15, COL.woodDark); // the gaps between the logs
    // The roof, with thick snow on it.
    for (const [lift, over, col] of [[0, 0, roof], [0.5, 0.25, COL.snow]]) {
      const y0 = 6.6 + lift, y1 = 11.2 + lift, hx = 8.4 - over, hz = 5.8;
      B.quad([-hx, y0, hz], [0, y1, hz], [0, y1, -hz], [-hx, y0, -hz], col);
      B.quad([hx, y0, hz], [0, y1, hz], [0, y1, -hz], [hx, y0, -hz], col);
    }
    B.tri([-7.5, 6.8, 5.02], [7.5, 6.8, 5.02], [0, 11.2, 5.02], wall);
    B.tri([-7.5, 6.8, -5.02], [7.5, 6.8, -5.02], [0, 11.2, -5.02], wall);
    B.box(3.2, 10.6, -1.5, 1.3, 3.4, 1.3, rgb3("#4b2e14"));           // chimney
    B.box(2.6, 2.2, 5.1, 2.4, 4.4, 0.2, COL.woodDark);               // the door
    B.box(-3.2, 3.8, 5.1, 2.6, 2.0, 0.2, rgb3("#fde68a"));           // a warm window
    B.box(7.55, 3.8, 0, 0.2, 2.0, 2.8, rgb3("#fde68a"));
  },
  pole(B) {
    B.box(0, 2.6, 0, 0.32, 5.2, 0.32, COL.dark);
    B.box(0, 5.85, 0, 0.44, 1.3, 0.44, COL.orange);
  },
  reeds(B, seed) {
    for (let k = 0; k < 8; k++) {
      const x = (rand2(k, seed) - 0.5) * 5.5, z = (rand2(seed, k) - 0.5) * 2.5;
      const lean = (rand2(k + 9, seed) - 0.5) * 1.6, tall = 3.4 + rand2(k, seed + 3) * 1.8;
      B.tube([x, 0, z], 0.12, [x + lean, tall, z], 0.08, 3, COL.reed);
      if (k % 2 === 0) B.tube([x + lean, tall, z], 0.2, [x + lean * 1.15, tall + 0.9, z], 0.16, 4, COL.reedTip, true);
    }
  },
  sign() {}, // (the Kinneret sign has writing on it, so it's made separately: see makeSigns)
};

// ---------- The 3D scene ----------

const world3d = {
  failed: false, ready: false, quality: 1, slowFrames: 0, lastFrameAt: 0,
  landChunks: new Map(), pathChunks: new Map(), sleds: new Map(), labels: new Map(),
  shaking: null, spray: [], trails: new Map(), things: new Map(),
};

function race3dAvailable() {
  return RACE.threeD && typeof THREE !== "undefined" && !world3d.failed;
}

function hideRace3d() {
  const el = document.getElementById("game3d");
  if (el && !el.hidden) el.hidden = true;
}

function initRace3d() {
  const w3 = world3d;
  const canvas3d = document.getElementById("game3d");
  const ratio = Math.min(window.devicePixelRatio || 1, RACE.sharpness);
  w3.renderer = new THREE.WebGLRenderer({ canvas: canvas3d, antialias: ratio < 2, powerPreference: "high-performance" });
  // If the graphics chip gives up (it happens on some phones), go back to the flat drawing.
  canvas3d.addEventListener("webglcontextlost", () => { w3.failed = true; hideRace3d(); });
  w3.scene = new THREE.Scene();
  w3.haze = new THREE.Color(0xdce7ee);
  w3.scene.fog = new THREE.Fog(w3.haze, 200, 900);
  w3.camera = new THREE.PerspectiveCamera(58, 2, 1, 60000);

  // Light: a soft glow from the whole sky (so shadows are blue, not black), plus the sun.
  w3.skyLight = new THREE.HemisphereLight(0xe9f2ff, 0xa9b4cc, 0.74);
  w3.scene.add(w3.skyLight);
  const sun = w3.sun = new THREE.DirectionalLight(0xfff1d6, 0.5);
  sun.position.set(0.75, 0.7, 0.35);
  w3.scene.add(sun);

  // One paint for everything made of colored triangles. "flatShading" gives each triangle
  // its own light or dark, which is what makes it look like carved, low-poly 3D.
  w3.paint = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
  // A soft paint for round things (the sleds, their riders, the rimon): the light changes
  // smoothly across them, so they look rounded instead of carved.
  w3.smoothPaint = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  // The ground's paint: soft (not carved), with a fine snow picture over it (grain, soft hollows, sparkles).
  w3.groundPaint = new THREE.MeshLambertMaterial({ vertexColors: true, map: makeSnowPicture(), side: THREE.DoubleSide });
  // Runner tracks in the snow behind each sled (see-through blue-gray, fading out).
  // Inside the cave: its rock is painted in its own dark colors (the daylight doesn't reach it), and
  // the crystals and little lights glow (the mist doesn't dim them).
  w3.cavePaint = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  w3.glowPaint = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false });
  w3.trailPaint = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  w3.shadowPaint = new THREE.MeshBasicMaterial({ color: 0x20324f, transparent: true, opacity: 0.2, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });

  makeBackdrop();
  makeGates();
  makeSigns();
  makeSpray();
  makeItems();
  makeTrails();
  w3.ready = true;
}

// The snow picture: one small square that repeats all over the ground (every SNOW_TILE units).
// Mostly white, with soft blue-gray hollows, fine grain and tiny bright sparkles, so the
// snow looks like snow instead of flat white paint. (It wraps round, so the repeats join up.)
const SNOW_TILE = 25;
function makeSnowPicture() {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, size, size);
  // Soft hollows (and wind ripples: long, thin ones).
  for (let k = 0; k < 70; k++) {
    const x = rand2(k, 11) * size, y = rand2(k, 23) * size, r = 10 + rand2(k, 37) * 34, long = k % 3 === 0 ? 3 : 1;
    for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) {
      g.save();
      g.translate(x + dx, y + dy);
      g.scale(long, 1);
      const soft = g.createRadialGradient(0, 0, 0, 0, 0, r);
      soft.addColorStop(0, "rgba(150, 180, 220, 0.13)");
      soft.addColorStop(1, "rgba(150, 180, 220, 0)");
      g.fillStyle = soft;
      g.fillRect(-r, -r, r * 2, r * 2);
      g.restore();
    }
  }
  // Grain: lots of tiny blue-gray specks, and fewer pure white ones (the sparkles).
  for (let k = 0; k < 5200; k++) {
    g.fillStyle = k % 4 === 0 ? "rgba(255, 255, 255, 0.95)" : "rgba(130, 165, 210, 0.16)";
    const s = k % 4 === 0 ? 1.2 : 1.6;
    g.fillRect(rand2(k, 51) * size, rand2(k, 67) * size, s, s);
  }
  const picture = new THREE.CanvasTexture(c);
  picture.wrapS = picture.wrapT = THREE.RepeatWrapping;
  picture.anisotropy = Math.min(4, world3d.renderer.capabilities.getMaxAnisotropy());
  return picture;
}

// Paint for far-away things: instead of disappearing into the mist like the mountain
// around you, they only turn a little hazy, however far they are.
function farPaint(options) {
  const m = new THREE.MeshBasicMaterial(options);
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace("#include <fog_fragment>",
      "#ifdef USE_FOG\n float hazy = smoothstep(1500.0, 22000.0, vFogDepth) * 0.5 + 0.06;\n gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, hazy);\n#endif");
  };
  return m;
}

// The sky, the sun, clouds, the valley floor far below, the Kinneret, and hazy mountains all around.
function makeBackdrop() {
  const w3 = world3d;
  // The sky: a giant ball around the camera, darker blue at the top.
  const skyGeo = new THREE.SphereGeometry(40000, 24, 12);
  const colors = [];
  const top = rgb3("#3f8fd8"), low = rgb3("#d6e8f5");
  const pos = skyGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const t = Math.max(0, Math.min(1, pos.getY(i) / 40000 * 2.2));
    const c = mix3(low, top, Math.pow(t, 0.7));
    colors.push(c[0], c[1], c[2]);
  }
  skyGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  w3.sky = new THREE.Group();
  w3.sky.add(new THREE.Mesh(skyGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })));
  // Clouds, and the sun.
  const B = new MeshBuilder();
  for (let k = 0; k < 9; k++) {
    const an = k / 9 * Math.PI * 2 + rand2(k, 2) * 0.5, up = 0.1 + rand2(k, 4) * 0.2, far = 30000;
    B.place(Math.sin(an) * far, up * far, -Math.cos(an) * far, -an, 900 + rand2(k, 6) * 700);
    const white = [1, 1, 1], gray = [0.86, 0.9, 0.95];
    B.blob(0, 0, 0, 2.6, 0.8, 1, gray, k, 0.3, white);
    B.blob(1.6, 0.5, 0, 1.6, 0.9, 1, gray, k + 20, 0.3, white);
    B.blob(-1.5, 0.4, 0, 1.4, 0.8, 1, gray, k + 40, 0.3, white);
  }
  w3.sky.add(new THREE.Mesh(B.geometry(), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })));
  const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(1500, 24), new THREE.MeshBasicMaterial({ color: 0xfffbe3, fog: false }));
  sunDisc.position.set(0.55 * 36000, 0.42 * 36000, -0.72 * 36000);
  sunDisc.lookAt(0, 0, 0);
  w3.sky.add(sunDisc);
  w3.scene.add(w3.sky);

  // The valley floor at the level of the lake: a patchwork of fields (one small picture, repeated).
  const patch = document.createElement("canvas");
  patch.width = patch.height = 256;
  const g = patch.getContext("2d");
  const fields = ["#8aa65a", "#97b063", "#a9ad68", "#7f9b50", "#b5a873", "#8fa85c", "#a3b56c", "#9c9a62"];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    g.fillStyle = fields[Math.floor(rand2(i * 7 + 1, j * 13 + 2) * fields.length)];
    g.fillRect(i * 32, j * 32, 32, 32);
    g.fillStyle = "rgba(60, 80, 40, 0.25)";
    g.fillRect(i * 32, j * 32, 32, 1); g.fillRect(i * 32, j * 32, 1, 32);
  }
  const fieldPicture = new THREE.CanvasTexture(patch);
  fieldPicture.wrapS = fieldPicture.wrapT = THREE.RepeatWrapping;
  fieldPicture.repeat.set(70, 70);
  const midZ = P3.z[P3.N] / 2;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90000, 90000), farPaint({ map: fieldPicture }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, P3.lakeY - 1.2, midZ);
  w3.scene.add(floor);

  // The Kinneret, starting exactly at the end of the beach.
  const wi = P3.waterIndex;
  const lake = new THREE.Mesh(new THREE.CircleGeometry(1, 64), farPaint({ color: 0x3f8fcf }));
  lake.rotation.x = -Math.PI / 2;
  lake.rotation.z = -P3.heading[wi]; // (turned to face the end of the path)
  lake.scale.set(5200, 2100, 1);
  const fx = Math.sin(P3.heading[wi]), fz = -Math.cos(P3.heading[wi]);
  lake.position.set(P3.x[wi] + fx * 2094, P3.lakeY - 0.5, P3.z[wi] + fz * 2094);
  w3.scene.add(lake);
  w3.lake = lake;

  // Hazy mountains all around, far away. Behind the start (north) they're higher and snowy: the Hermon range.
  const M = new MeshBuilder();
  const ringAt = (k, count, radius) => {
    const an = k / count * Math.PI * 2;
    return [Math.sin(an) * radius, -Math.cos(an) * radius + midZ, an];
  };
  for (const [radius, tall, tint] of [[26000, 1, rgb3("#8fa7bd")], [17000, 0.55, rgb3("#7f9a8f")]]) {
    const count = 90;
    const height = (k) => {
      const [, , an] = ringAt(k, count, radius);
      const north = Math.max(0, -Math.cos(an + Math.PI)); // 1 = straight behind the start
      return (500 + (noise2(k * 0.35, radius) + 1) * 800 + north * 2600) * tall;
    };
    for (let k = 0; k < count; k++) {
      const a = ringAt(k, count, radius), b = ringAt(k + 1, count, radius);
      const ha = height(k), hb = height((k + 1) % count), y0 = P3.lakeY - 30;
      const peak = (h) => (h > 2300 * tall ? mix3(tint, COL.snow, 0.8) : shade3(tint, 1.06));
      M.vert(a[0], y0, a[1], tint); M.vert(b[0], y0, b[1], tint); M.vert(b[0], y0 + hb, b[1], peak(hb));
      M.vert(a[0], y0, a[1], tint); M.vert(b[0], y0 + hb, b[1], peak(hb)); M.vert(a[0], y0 + ha, a[1], peak(ha));
    }
  }
  w3.scene.add(new THREE.Mesh(M.geometry(), farPaint({ vertexColors: true, side: THREE.DoubleSide })));
}

// ---------- The mountain around the path, in square chunks ----------

const CHUNK = 200, CELL = 5, GRID = CHUNK / CELL + 1;
const SHEER_DROP = 9; // (ground that drops more than this within one little square of the net is drawn as a bare rock face: see buildLandChunk)
const LANDC = {
  grass: rgb3("#93a85c"), grass2: rgb3("#7f9a4c"), dry: rgb3("#a9a765"),
  rock: rgb3("#857a68"), rock2: rgb3("#5a554f"), stone: rgb3("#8a857c"), snow: rgb3("#fbfcfe"), snow2: rgb3("#dbe6f3"), sand: rgb3("#eadaa8"),
};
// The color of the ground: snow up high, grass lower down, bare rock where it's steep, sand at the beach.
// `rock` (0 … 1) = the rock hills, gorges and the rocky mountain round a zigzag (rockAndCliffs):
// grey stone, with snow lying in patches on its flatter parts where it is snowy.
function landColor(px, pz, snow, sand, steep, lift, rock = 0) {
  const n = noise2(px * 0.03, pz * 0.03);
  let c = mix3(LANDC.grass, n > 0 ? LANDC.grass2 : LANDC.dry, Math.abs(n) * 0.9);
  const rocky = Math.max(smooth3(0.55, 1.05, steep), rock);
  const stone = mix3(mix3(LANDC.rock, LANDC.rock2, (n + 1) / 2), LANDC.stone, rock * (0.5 + 0.5 * noise2(px * 0.11 + 7, pz * 0.11)));
  c = mix3(c, stone, rocky);
  // Snow: all over at the top of the mountain, and lower down it hangs on up on the walls.
  // (But snow can't hold on a cliff: the steepest faces are always bare rock, even at the top.
  // And on the rock hills and gorges it only lies on the flatter parts, in patches.)
  const flat = 1 - smooth3(0.3, 0.9, steep), patches = noise2(px * 0.07 + 3, pz * 0.07 + 11);
  let s = snow * 1.25 + lift / 300 + n * 0.12 - rocky * 0.45 - smooth3(1, 1.7, steep) * 0.9;
  s += (Math.min(s, flat * 0.8 + patches * 0.35 - 0.1) - s) * rock;
  c = mix3(c, mix3(LANDC.snow, LANDC.snow2, (n + 1) / 2), smooth3(0.35, 0.65, s));
  return mix3(c, LANDC.sand, sand);
}

const LAND_TREES = ["oak", "bush", "rock", "oak", "olive", "almond", "bush", "rock"];

function buildLandChunk(cx, cz) {
  const x0 = cx * CHUNK, z0 = cz * CHUNK;
  // Which points of the path are anywhere near this chunk?
  const list = pathPointsIn(Math.floor(x0 / NEAR_CELL), Math.floor(z0 / NEAR_CELL), Math.floor((x0 + CHUNK) / NEAR_CELL), Math.floor((z0 + CHUNK) / NEAR_CELL));
  let near = Infinity;
  for (const i of list) near = Math.min(near, Math.hypot(P3.x[i] - x0 - CHUNK / 2, P3.z[i] - z0 - CHUNK / 2));
  if (near > LAND_REACH + CHUNK * 0.75) return null; // too far from the path: nothing to build

  const count = GRID * GRID;
  const height = new Float32Array(count), sunk = new Float32Array(count), away = new Float32Array(count);
  const snow = new Float32Array(count), sand = new Float32Array(count), lift = new Float32Array(count), rock = new Float32Array(count), mass = new Float32Array(count), rockTop = new Float32Array(count);
  const rim = new Float32Array(count), ledge = new Float32Array(count), field = new Float32Array(count); // (see rockAndCliffs)
  const seen = new Float32Array(count), onCliff = new Uint8Array(count); // (see below: the top of a cliff)
  const nearest = new Int32Array(count); // (the path point closest to each spot: that tells us if it is in the woods)
  for (let gz = 0; gz < GRID; gz++) for (let gx = 0; gx < GRID; gx++) {
    const k = gz * GRID + gx;
    const L = landAt(x0 + gx * CELL, z0 + gz * CELL, list);
    nearest[k] = L.n;
    height[k] = L.h; away[k] = L.t; snow[k] = L.snow; sand[k] = L.sand; lift[k] = L.h - L.base; rock[k] = L.rock; mass[k] = L.mass; rockTop[k] = L.top; rim[k] = L.rim; ledge[k] = L.ledge; field[k] = L.field;
    // Right under the path the ground is pushed down a little, so the path strip sits on top of it.
    sunk[k] = landNetHeight(L);
    // The top of a CLIFF is ordinary ground: the net of the ground itself is drawn level, right out
    // to the cliff's edge, so the regular snow lies on top of the rock (Daniel 2026-12-18: "make the
    // regular snow overlap the rock shelf on top"). (The real ground dives down, hidden under the
    // band of rock along the edge: `height` keeps that; `seen` is what you see.)
    onCliff[k] = L.rim >= RACE.rock.edge && L.rim > L.mass ? 1 : 0;
    seen[k] = onCliff[k] ? Math.max(sunk[k], L.top) : L.h;
    if (onCliff[k]) sunk[k] = seen[k];
  }
  const positions = new Float32Array(count * 3), colors = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3), uvs = new Float32Array(count * 2); // (soft light + the snow picture)
  const steepness = new Float32Array(count);
  // The height at a corner of the net, even one just OUTSIDE this chunk (its neighbor's first row).
  // (The slope at the chunk's edge must be worked out exactly as the next chunk works it out, or
  // the light jumps there and a straight "seam" shows on the mountain: Daniel 2026-12-13.)
  const outside = new Map();
  // (own = the height of the corner that is asking. For a corner on top of a cliff, a corner far
  // below it doesn't count; for a corner at the foot of a cliff, the cliff's top doesn't. Else the
  // snow at the edge and at the foot would be lit and colored like a wall.)
  const seenOutside = (gx, gz) => {
    const key = gx * 1000 + gz;
    if (!outside.has(key)) {
      const L = landAt(x0 + gx * CELL, z0 + gz * CELL, list), cliff = L.rim >= RACE.rock.edge && L.rim > L.mass, h = L.h, top = L.top;
      outside.set(key, [cliff ? Math.max(landNetHeight(L), top) : h, cliff ? 1 : 0]);
    }
    return outside.get(key);
  };
  const heightAt = (gx, gz, own, ownCliff) => {
    let h, cliff;
    if (gx >= 0 && gx < GRID && gz >= 0 && gz < GRID) { h = seen[gz * GRID + gx]; cliff = onCliff[gz * GRID + gx]; }
    else { const s = seenOutside(gx, gz); h = s[0]; cliff = s[1]; }
    if (ownCliff && h < own - 4) return own;
    if (!ownCliff && cliff && h > own + 4) return own;
    return h;
  };
  for (let gz = 0; gz < GRID; gz++) for (let gx = 0; gx < GRID; gx++) {
    const k = gz * GRID + gx;
    const own = seen[k], oc = onCliff[k];
    const hx = heightAt(gx + 1, gz, own, oc) - heightAt(gx - 1, gz, own, oc);
    const hz = heightAt(gx, gz + 1, own, oc) - heightAt(gx, gz - 1, own, oc);
    const steep = Math.hypot(hx, hz) / (CELL * 2);
    steepness[k] = steep;
    // Which way the ground faces here (for the light), from the slope.
    const sx = hx / (CELL * 2), sz = hz / (CELL * 2);
    const nl = Math.hypot(sx, 1, sz);
    normals[k * 3] = -sx / nl; normals[k * 3 + 1] = 1 / nl; normals[k * 3 + 2] = -sz / nl;
    uvs[k * 2] = gx * CELL / SNOW_TILE; uvs[k * 2 + 1] = gz * CELL / SNOW_TILE;
    const c = landColor(x0 + gx * CELL, z0 + gz * CELL, snow[k], sand[k], steep, lift[k] + (oc ? seen[k] - height[k] : 0), rock[k]);
    positions[k * 3] = gx * CELL; positions[k * 3 + 1] = sunk[k]; positions[k * 3 + 2] = gz * CELL;
    colors[k * 3] = c[0]; colors[k * 3 + 1] = c[1]; colors[k * 3 + 2] = c[2];
  }
  const index = [], sheer = [];
  for (let gz = 0; gz < GRID - 1; gz++) for (let gx = 0; gx < GRID - 1; gx++) {
    const a = gz * GRID + gx, b = a + 1, c = a + GRID, d = c + 1;
    if (Math.min(away[a], away[b], away[c], away[d]) > LAND_REACH) continue; // past the edge of the mountain
    if (Math.min(mass[a], mass[b], mass[c], mass[d]) > 0.85) continue; // deep under rock: nobody sees this ground
    if (Math.max(away[a], away[b], away[c], away[d]) < 110 && cavernAt(nearest[a]) > 0 && cavernAt(nearest[b]) > 0 && cavernAt(nearest[c]) > 0 && cavernAt(nearest[d]) > 0) continue; // (inside the CAVERN: its floor is far below, and the path crosses it on a bridge: no ground here)
    // (A SHEER DROP in the ground that no rock covers, like a step too low for a cliff's rock or
    // the bank beside a hairpin: a bare rock face, not snow stretched down a wall. Daniel
    // 2026-12-16: "make it look natural". Drawn with the rock further down.)
    const lowest = Math.min(sunk[a], sunk[b], sunk[c], sunk[d]), highest = Math.max(sunk[a], sunk[b], sunk[c], sunk[d]);
    if (highest - lowest > SHEER_DROP && (onCliff[a] || onCliff[b] || onCliff[c] || onCliff[d])) continue; // (the edge of a cliff runs through this little square: buildRock draws the piece of its top that is in it, and its face)
    if (highest - lowest > SHEER_DROP && sand[a] < 0.3) { sheer.push(a); continue; }
    index.push(a, c, b, b, c, d);
  }
  if (index.length === 0 && sheer.length === 0) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(index);
  const group = new THREE.Group();
  group.position.set(x0, 0, z0);
  group.add(new THREE.Mesh(geo, world3d.groundPaint));

  // Trees, bushes and rocks scattered over the mountainside (a sled that is off the path can run into them).
  // (In the deep woods: many more of them, nearly all GIANT trees. Elsewhere they grow in patches
  // of forest, thick in some places and thin in others: Daniel 2026-12-14 "denser trees".)
  const B = new MeshBuilder();
  const deepWoods = P3.woods[nearest[Math.floor(GRID / 2) * GRID + Math.floor(GRID / 2)]] === 1;
  const trees = []; // where each one stands on the map (a sled that is off the path can run into them)
  const rockNear = (cell) => Math.max(mass[cell], mass[cell + 1], mass[cell + GRID], mass[cell + GRID + 1], rim[cell], rim[cell + 1], rim[cell + GRID], rim[cell + GRID + 1]) > 0.06; // (rock in this little square of the net: nothing grows there)
  for (let k = 0; k < (deepWoods ? 120 : 90); k++) {
    const gx = 1 + rand2(cx * 131 + k, cz * 71) * (GRID - 3), gz = 1 + rand2(cx * 17, cz * 191 + k) * (GRID - 3);
    const cell = Math.floor(gz) * GRID + Math.floor(gx);
    const t = away[cell];
    if (t < 16 || t > LAND_REACH - 15 || steepness[cell] > 0.8 || sand[cell] > 0.3 || rockNear(cell) || inCanyon3(x0 + gx * CELL, z0 + gz * CELL, 3)) continue;
    const woods = P3.woods[nearest[cell]] === 1;
    const forest = smooth3(-0.25, 0.3, noise2((x0 + gx * CELL) * 0.007 + 31, (z0 + gz * CELL) * 0.007 + 5)); // (1 = a thick patch of forest)
    if (!woods && rand2(k * 7, cx * 3 + cz) > 0.2 + 0.8 * forest) continue;
    if (t > 110 && !woods && forest < 0.5 && rand2(k, cx + cz * 7) < 0.45) continue; // thinner far from the path
    const fx = gx - Math.floor(gx), fz = gz - Math.floor(gz);
    const y = (height[cell] * (1 - fx) + height[cell + 1] * fx) * (1 - fz) + (height[cell + GRID] * (1 - fx) + height[cell + GRID + 1] * fx) * fz;
    const pick = Math.floor(rand2(k * 3, cx * 5 + cz) * LAND_TREES.length);
    let type = LAND_TREES[pick];
    const snowy = snow[cell] * 1.25 + lift[cell] / 300 > 0.5;
    if (woods) type = pick === 7 ? "rockSnow" : pick === 6 ? "bushSnow" : "giantPine";
    else if (snowy) type = type === "oak" || type === "olive" || type === "almond" ? "oakSnow" : type + "Snow";
    else if (snow[cell] > 0.1 && (type === "olive" || type === "almond")) type = "oak"; // (olives and almonds grow lower down)
    if (trailAt(x0 + gx * CELL, z0 + gz * CELL, 5) || inCrag(x0 + gx * CELL, z0 + gz * CELL, 2)) continue; // (nothing grows on a secret trail, or inside a crag)
    const big = type === "giantPine" ? 0.75 + rand2(cz + k, cx) * 0.4 : 0.8 + rand2(cz + k, cx) * 0.7;
    const size = SPRITE_SIZES[type];
    trees.push({ x: x0 + gx * CELL, z: z0 + gz * CELL, r: size.hit / 2 * U3 * big, tall: size.h * big, soft: Boolean(size.soft), rock: Boolean(size.rock), seg: -1, offset: 0 });
    B.place(gx * CELL, y - 0.3, gz * CELL, rand2(k, cx * 3 + cz * 11) * 6.3, big);
    MODELS[type](B, k + cx * 7 + cz * 13);
  }
  // BOULDERS: a few huge pale rocks, well away from the path (and never on a secret trail).
  // A sled that runs into one has to answer a question to get going again (race-game.js).
  for (let k = 0; k < RACE.boulders * 3; k++) {
    if (rand2(cx * 53 + k, cz * 29 - k) > 0.34) continue; // (about RACE.boulders of them in each square)
    const gx = 2 + rand2(cx * 97 + k, cz * 37) * (GRID - 5), gz = 2 + rand2(cx * 23, cz * 151 + k) * (GRID - 5);
    const cell = Math.floor(gz) * GRID + Math.floor(gx);
    const t = away[cell];
    if (t < 26 || t > 150 || steepness[cell] > 0.7 || sand[cell] > 0.1 || rockNear(cell) || inCanyon3(x0 + gx * CELL, z0 + gz * CELL, 3)) continue;
    const bx = x0 + gx * CELL, bz = z0 + gz * CELL;
    if (trailAt(bx, bz, 16) || inCrag(bx, bz, 12)) continue;
    const fx = gx - Math.floor(gx), fz = gz - Math.floor(gz);
    const y = (height[cell] * (1 - fx) + height[cell + 1] * fx) * (1 - fz) + (height[cell + GRID] * (1 - fx) + height[cell + GRID + 1] * fx) * fz;
    const big = RACE.boulderSize[0] + rand2(cz * 3 + k, cx * 7) * (RACE.boulderSize[1] - RACE.boulderSize[0]);
    const size = SPRITE_SIZES.rock;
    trees.push({ x: bx, z: bz, r: size.hit / 2 * U3 * big, tall: size.h * big * 1.3, soft: false, rock: true, boulder: true, id: cx + "," + cz + "," + k, seg: -1, offset: 0 });
    B.place(gx * CELL, y - 0.4, gz * CELL, rand2(k, cx * 5 + cz * 3) * 6.3, big);
    MODELS.boulder(B, k + cx * 11 + cz * 17, snow[cell] * 1.25 + lift[cell] / 300 > 0.5);
  }
  // The CRAGS in this square: huge towers of rock (race-track.js; a sled runs into them in race-game.js: cragHit).
  for (const crag of cragsIn(cx, cz)) {
    { const at = landAt(crag.x, crag.z); if (cavernAt(at.n) > 0 && at.t < 130) continue; } // (not inside the cavern: there the mountain is hollow)
    let ground = Infinity;
    for (let a = 0; a < 8; a++) ground = Math.min(ground, landGround(crag.x + Math.cos(a * 0.785) * crag.r * 0.8, crag.z + Math.sin(a * 0.785) * crag.r * 0.8));
    ground = Math.min(ground, landGround(crag.x, crag.z)) - 1;
    let h = crag.h;
    if (crag.deck >= 0) h = Math.max(h, P3.y[crag.deck] + 8 + crag.r - ground); // (beside a bridge: well above it)
    const L = landAt(crag.x, crag.z);
    buildCrag(B, crag, crag.x - x0, ground, crag.z - z0, h, L.snow * 1.25 + (L.h - L.base) / 300 > 0.5 || ground + h > CRAG_SNOW);
  }
  // The little rocks to dodge inside the CANYONS round the bridges (race-track.js TRACK.canyons):
  // each one stops you with a question, like any small rock.
  for (const cn of ROCK.canyons) cn.rocks.forEach((r, k) => {
    if (r.x < x0 || r.x >= x0 + CHUNK || r.z < z0 || r.z >= z0 + CHUNK) return;
    const cell = Math.floor((r.z - z0) / CELL) * GRID + Math.floor((r.x - x0) / CELL), big = r.r / (SPRITE_SIZES.rock.hit / 2 * U3);
    trees.push({ x: r.x, z: r.z, r: r.r, tall: SPRITE_SIZES.rock.h * big, soft: false, rock: true, id: "canyon" + cn.id + "," + k, seg: -1, offset: 0 });
    B.place(r.x - x0, height[cell] - 0.3, r.z - z0, k * 2.4 + cn.id, big);
    MODELS.rock(B, k + cn.id * 7, snow[cell] * 1.25 + lift[cell] / 300 > 0.5);
  });
  // The ROCK FIELDS (rockAndCliffs: L.field): lots of small rocks where people cut across between
  // two stretches of path far apart along the race. Each one stops you with a question, like any
  // small rock, so the cut is slow. (Daniel 2026-12-14: "it doesn't have to totally block, just
  // slow someone down with many rocks in their path".) One spot every RACE.rock.fieldEvery each
  // way, all over the mountain; a rock stands on the ones inside a field.
  const FR = RACE.rock, FE = FR.fieldEvery;
  for (let gi = Math.floor(x0 / FE) - 1; gi * FE < x0 + CHUNK + FE; gi++) for (let gj = Math.floor(z0 / FE) - 1; gj * FE < z0 + CHUNK + FE; gj++) {
    const rx = (gi + (rand2(gi * 7 + 3, gj * 13 + 1) - 0.5) * 0.7) * FE, rz = (gj + (rand2(gi * 11 + 5, gj * 5 + 9) - 0.5) * 0.7) * FE;
    if (rx < x0 || rx >= x0 + CHUNK - 0.01 || rz < z0 || rz >= z0 + CHUNK - 0.01) continue; // (it stands in another square)
    const gx = (rx - x0) / CELL, gz = (rz - z0) / CELL, cell = Math.floor(gz) * GRID + Math.floor(gx), fx = gx - Math.floor(gx), fz = gz - Math.floor(gz);
    const here = (field[cell] * (1 - fx) + field[cell + 1] * fx) * (1 - fz) + (field[cell + GRID] * (1 - fx) + field[cell + GRID + 1] * fx) * fz;
    if (here <= 0.3 || rand2(gi * 3 + 17, gj * 7 + 29) > here * FR.fieldChance) continue; // (0.3: not right at the edge of a strip beside a path)
    if (away[cell] < 8 || steepness[cell] > 0.9 || rockNear(cell) || trailAt(rx, rz, 8) || inCrag(rx, rz, 3)) continue;
    const y = (height[cell] * (1 - fx) + height[cell + 1] * fx) * (1 - fz) + (height[cell + GRID] * (1 - fx) + height[cell + GRID + 1] * fx) * fz;
    const big = FR.fieldSize[0] + rand2(gi * 5 + 2, gj * 3 + 7) * (FR.fieldSize[1] - FR.fieldSize[0]);
    trees.push({ x: rx, z: rz, r: SPRITE_SIZES.rock.hit / 2 * U3 * big, tall: SPRITE_SIZES.rock.h * big, soft: false, rock: true, id: "field" + gi + "," + gj, seg: -1, offset: 0 });
    B.place(rx - x0, y - 0.3, rz - z0, rand2(gi, gj * 3 + 1) * 6.3, big);
    MODELS.rock(B, gi * 31 + gj * 17, snow[cell] * 1.25 + lift[cell] / 300 > 0.5);
  }
  // The ROCK standing in this square (see ROCK): formations, mountains, and the faces of the cliffs.
  // (S: the tops of the cliffs. They are ordinary ground, so they are painted like the ground.)
  B.place(0, 0, 0, 0, 1);
  // The sheer drops in the ground (see `sheer` above): plain rock faces, one shade for a long stretch.
  const S = new MeshBuilder();
  for (const a of sheer) {
    const gx = a % GRID, gz = Math.floor(a / GRID), corner = (k) => [(k % GRID) * CELL, sunk[k], Math.floor(k / GRID) * CELL];
    const col = ROCK_CLIFF[Math.floor(rand2(Math.floor((x0 + gx * CELL) / 40) * 3 + 1, Math.floor((z0 + gz * CELL) / 40) * 5 + 2) * 3) % 3];
    B.tri(corner(a), corner(a + GRID), corner(a + 1), col);
    B.tri(corner(a + 1), corner(a + GRID), corner(a + GRID + 1), col);
  }
  buildRock(B, S, x0, z0, height, mass, rim, rockTop, snow, lift, sand, rock, sunk, colors);
  if (S.p.length) group.add(new THREE.Mesh(S.groundGeometry(0, 0), world3d.groundPaint));
  if (B.p.length) group.add(new THREE.Mesh(B.geometry(), world3d.paint));
  group.userData.trees = trees;
  return group;
}

// ---------- The rock formations, drawn ----------
// The rock standing in one square of the mountain (see ROCK), built into `B` (placed at the
// square's corner). ground / mass / rim / top / snow / lift / sand / stony = what landAt said at
// every corner of the net. Where there is rock (mass or rim from RACE.rock.edge up) its TOP is
// drawn, and all along its edge a sheer WALL goes down into the ground.
// The rock is drawn SIMPLE (Daniel 2026-12-16: "everything made of rocks should be made of
// triangles, and to use much less triangles… 5 triangles to represent 1 side of the rock"):
//   - the TOP of a formation or a rock mountain is a few big flat triangles, ROCK_FACE units wide
//     (its real height is taken only at their corners);
//   - the WALL along each ROCK_FACE units of its edge is 5 big triangles that meet at one point
//     in the middle of the wall (`wall`), pushed a little out of the rock or back into it;
//   - every rock has just 3 shades of its one color, each rock mountain a color of its own.
// The top of a CLIFF is not rock at all: it is ordinary ground (the same snow or grass as the
// ground behind it, built into `S` and painted like the ground), right out to the cliff's edge.
// Only its face is rock. (Daniel 2026-12-16: "make the regular snow extend on top of the cliff
// areas and then rock could just be on the side".)
// Close to a bridge the top keeps its real height at every corner of the net (ROCK_BRIDGE): it
// must stay clear of the deck.
const ROCK_FACE = 25, ROCK_BRIDGE = 70; // (ROCK_FACE must divide 200: 20, 25, 40 or 50)
const rockShades = (dark, light) => [rgb3(dark), mix3(rgb3(dark), rgb3(light), 0.5), rgb3(light)];
const ROCK_PLAIN = rockShades("#655e56", "#948b7e"), ROCK_CLIFF = rockShades("#6d6459", "#a59a8b");
const ROCK_MOUNTS = [
  rockShades("#84704f", "#b89c72"), // sandstone
  rockShades("#5d646c", "#8c949d"), // slate
  rockShades("#7c5643", "#a97c60"), // red rock
  rockShades("#8d8573", "#c0b7a3"), // pale limestone
  rockShades("#4c4744", "#76706a"), // dark basalt
  rockShades("#7f7445", "#b3a466"), // ochre
];
function buildRock(B, S, x0, z0, ground, mass, rim, top, snow, lift, sand, stony, seen, groundColors) {
  const E = RACE.rock.edge, n = GRID, count = n * n, G = ground, T = top;
  const M = new Float32Array(count); // (how much rock at each corner: a formation's, or a cliff's)
  let any = false;
  for (let k = 0; k < count; k++) { M[k] = mass[k] > 0 ? Math.max(mass[k], rim[k]) : rim[k]; if (M[k] >= E) any = true; } // (rim goes below 0 beside a cliff: see rockAndCliffs)
  if (!any) return;
  const mounts = ROCK.mounts.filter((m) => m.x + m.r + 50 > x0 && m.x - m.r - 50 < x0 + CHUNK && m.z + m.r + 50 > z0 && m.z - m.r - 50 < z0 + CHUNK);
  const mountAt = (wx, wz, pad) => { for (const m of mounts) if ((wx - m.x) * (wx - m.x) + (wz - m.z) * (wz - m.z) < (m.r + pad) * (m.r + pad)) return m; return null; };
  const bridges = ROCK.gorges.filter((g) => g.x > x0 - ROCK_BRIDGE && g.x < x0 + CHUNK + ROCK_BRIDGE && g.z > z0 - ROCK_BRIDGE && g.z < z0 + CHUNK + ROCK_BRIDGE);
  // (Right under a bridge's deck, and just beside it: there the rock must keep its exact height.)
  const byBridge = (wx, wz) => {
    for (const g of bridges) for (let i = g.c.bridge[0] - 2; i <= g.c.bridge[1] + 2; i++) {
      const reach = P3.half[i] + 11;
      if ((wx - P3.x[i]) * (wx - P3.x[i]) + (wz - P3.z[i]) * (wz - P3.z[i]) < reach * reach) return true;
    }
    return false;
  };
  const isCliff = (k) => rim[k] > mass[k]; // (this corner's rock is the edge of a cliff, not a formation)
  // (Close round a bridge the rock stays a tall block, as before: the bridge is "between two very large rock formations".)
  const byBridgeNear = (wx, wz) => { for (const g of bridges) if (Math.abs(wx - g.x) < ROCK_BRIDGE && Math.abs(wz - g.z) < ROCK_BRIDGE) return true; return false; };

  // The big flat faces of the TOP: the rock's height is taken only every ROCK_FACE units (the
  // corners of the big faces), and flat triangles span between those spots.
  // (A big corner's height must come out the same whichever square of the mountain asks, or a
  // crack shows between two squares: so it only depends on where the corner is on the map.)
  const CS = ROCK_FACE, CF = Math.round(CS / CELL), cn = Math.round((n - 1) / CF), CI0 = Math.round(x0 / CS), CJ0 = Math.round(z0 / CS);
  const SAMPLE = { m: 0, t: 0 }, outside = new Map();
  const sample = (wx, wz) => {
    // (How much rock, and how high its top, at a corner of the net anywhere on the map.)
    const i = Math.round((wx - x0) / CELL), j = Math.round((wz - z0) / CELL);
    if (i >= 0 && i < n && j >= 0 && j < n) { SAMPLE.m = M[j * n + i]; SAMPLE.t = T[j * n + i]; return SAMPLE; }
    // (Outside this square: ask landAt, once for each spot.)
    const key = i * 1000 + j;
    let seen = outside.get(key);
    if (!seen) { const L = landAt(wx, wz); seen = [L.mass > 0 ? Math.max(L.mass, L.rim) : L.rim, L.top]; outside.set(key, seen); }
    SAMPLE.m = seen[0]; SAMPLE.t = seen[1];
    return SAMPLE;
  };
  const coarseT = new Float32Array((cn + 1) * (cn + 1)).fill(NaN);
  const coarse = (ci, cj) => {
    const q = cj * (cn + 1) + ci;
    if (coarseT[q] === coarseT[q]) return coarseT[q];
    const k = cj * CF * n + ci * CF, wx = x0 + ci * CS, wz = z0 + cj * CS, inside = M[k] >= E;
    let t = inside ? T[k] : -Infinity;
    const m = inside ? null : mountAt(wx, wz, 45);
    if (!byBridgeNear(wx, wz)) {
      // (Its own height, or a little more if the rock right beside it is higher. NOT the highest
      // rock for a long way round, as it used to be: that made every rock a flat-topped block with
      // walls straight up. Now the big faces follow the rock's real shape: low at the edge, sloping
      // up to a crest. Daniel 2026-12-18: "keep the rocks not just being built straight up like towers".)
      t = T[k];
      for (const [dx, dz] of [[5, 0], [-5, 0], [0, 5], [0, -5]]) { const s = sample(wx + dx, wz + dz); if (s.m >= E && s.t > t) t = s.t; }
    } else {
      // (The highest rock close by: so a peak between two big corners is not lost, and a big
      // corner just OUTSIDE the rock is as high as the rock beside it, so its edge stands tall.)
      // (Every other corner of the net, up to 20 away each way: 30 if this spot has no rock itself.)
      // (Every other corner of the net, as far as the next big corners each way: so every big
      // face lies on or above all the rock under it, and no bump of the real top or of the ground
      // pokes up through it. Inside a rock MOUNTAIN only the nearest ones: it keeps its peak.)
      // (That far only round a bridge, where the ground under the rock is rough. Elsewhere half
      // as far: the rock hill between two legs of a zigzag must stay low near the hairpin, so you
      // can see round the bend.)
      let rough = false;
      for (const g of ROCK.gorges) if (Math.abs(wx - g.x) < 230 && Math.abs(wz - g.z) < 230) rough = true;
      const reach = inside && mountAt(wx, wz, 0) ? 10 : rough ? CS : inside ? 20 : 30;
      for (let dz = -reach; dz <= reach; dz += 10) for (let dx = -reach; dx <= reach; dx += 10) {
        if (dx === 0 && dz === 0) continue;
        const s = sample(wx + dx, wz + dz);
        if (s.m >= E && s.t > t) t = s.t;
      }
      if (t === -Infinity) t = T[k];
    }
    return coarseT[q] = t;
  };
  const flat = (lx, lz) => {
    const ci = Math.max(0, Math.min(cn - 1, Math.floor(lx / CS))), cj = Math.max(0, Math.min(cn - 1, Math.floor(lz / CS))), u = lx / CS - ci, v = lz / CS - cj;
    const a = coarse(ci, cj), b = coarse(ci + 1, cj), c = coarse(ci, cj + 1), d = coarse(ci + 1, cj + 1);
    return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
  };
  // Every corner of the net inside the rock: how high the rock's top is there.
  const Y = new Float32Array(count), onFace = new Uint8Array(count); // (onFace: it lies on a big flat face)
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const k = j * n + i;
    if (M[k] < E) continue;
    if (isCliff(k)) { Y[k] = seen[k]; continue; } // (the top of a cliff: exactly where the ground's own net is)
    if (byBridge(x0 + i * CELL, z0 + j * CELL)) { Y[k] = T[k]; continue; }
    const f = flat(i * CELL, j * CELL);
    if (f >= G[k] + 0.3) { Y[k] = f; onFace[k] = 1; } else Y[k] = G[k] + 0.3;
  }
  const node = (k) => [(k % n) * CELL, Y[k], Math.floor(k / n) * CELL];

  // A point on the EDGE of the rock, between two corners of the net (one inside the rock, one
  // outside): the top of the wall there. (Worked out once for each pair of corners, so the
  // triangles that share it meet exactly.)
  const cuts = new Map();
  const slopeX = (k) => { const i = k % n; return (M[i < n - 1 ? k + 1 : k] - M[i > 0 ? k - 1 : k]); };
  const slopeZ = (k) => { const j = Math.floor(k / n); return (M[j < n - 1 ? k + n : k] - M[j > 0 ? k - n : k]); };
  const cut = (ka, kb) => {
    const lo = Math.min(ka, kb), hi = Math.max(ka, kb), key = lo * count + hi;
    let c = cuts.get(key);
    if (c) return c;
    const t = Math.max(0, Math.min(1, (E - M[lo]) / (M[hi] - M[lo]))), mixed = (v) => v[lo] + (v[hi] - v[lo]) * t;
    const x = (lo % n + (hi % n - lo % n) * t) * CELL, z = (Math.floor(lo / n) + (Math.floor(hi / n) - Math.floor(lo / n)) * t) * CELL;
    let g = mixed(G), y;
    const cliff = isCliff(M[lo] >= E ? lo : hi);
    if (cliff) {
      const inK = M[lo] >= E ? lo : hi, outK = inK === lo ? hi : lo;
      y = mixed(T);
      // (The back of a cliff's top: the ground outside the rock is about level with the top. The
      // top's edge stays level there, even where the ground dives away under the rock within this
      // one little square, or dips under the path's strip (a shelf): no wall, and no tilted sliver of rock.)
      if (T[inK] - G[outK] < 4) { y = T[inK]; g = y; }
      else if (y - g < 2.5) y = g;
    }
    else if (byBridge(x0 + x, z0 + z)) y = Math.max(g + 0.3, mixed(T));
    else y = Math.max(g + 0.3, flat(x, z));
    // (Which way is OUT of the rock here: down the slope of "how much rock".)
    let ox = -(slopeX(lo) + (slopeX(hi) - slopeX(lo)) * t), oz = -(slopeZ(lo) + (slopeZ(hi) - slopeZ(lo)) * t);
    const len = Math.hypot(ox, oz) || 1;
    c = { p: [x, y, z], x, y, z, g, ox: ox / len, oz: oz / len, cliff, lo, hi, t, col: null, from: null, to: null };
    cuts.set(key, c);
    return c;
  };

  // The color of the rock at a spot: one of its kind's 3 shades.
  const SNOW = COL.snow;
  const kindAt = (lx, lz, cliff) => {
    const m = mountAt(x0 + lx, z0 + lz, 8);
    return m ? ROCK_MOUNTS[m.tint % ROCK_MOUNTS.length] : cliff ? ROCK_CLIFF : ROCK_PLAIN;
  };
  const pick = (kind, a, b, c) => kind[Math.min(kind.length - 1, Math.floor(rand2(a * 3 + c * 11 + 1, b * 5 + c * 7 + 2) * kind.length))];
  // One flat piece of a rock's TOP (one color for each big flat face).
  const topTri = (a, b, c, snowy) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, up = Math.abs(ny) / (Math.hypot(nx, ny, nz) || 1);
    const mx = (a[0] + b[0] + c[0]) / 3, mz = (a[2] + b[2] + c[2]) / 3;
    // (No snow up here: a rock that stands up out of the snow is bare. Snow lies on top of rock
    // only where the rock's top is level with the snowy ground, which is the top of a cliff:
    // Daniel 2026-12-16.)
    const ci = Math.floor(mx / CS), cj = Math.floor(mz / CS), half = mx / CS - ci + mz / CS - cj > 1 ? 1 : 0;
    B.tri(a, b, c, pick(kindAt(mx, mz, false), CI0 + ci, CJ0 + cj, half));
  };
  // One piece of the top of a CLIFF: ordinary ground (its color at each corner, like the ground's own net).
  const groundCol = (x, z, sn, sd, lf, st) => landColor(x0 + x, z0 + z, sn, sd, 0.1, lf, st);
  const nodeCol = (k) => isCliff(k) ? [groundColors[k * 3], groundColors[k * 3 + 1], groundColors[k * 3 + 2]] : groundCol((k % n) * CELL, Math.floor(k / n) * CELL, snow[k], sand[k], lift[k] + Y[k] - G[k], stony[k]);
  const cutCol = (c) => {
    if (!c.col) { const mixed = (v) => v[c.lo] + (v[c.hi] - v[c.lo]) * c.t; c.col = groundCol(c.x, c.z, mixed(snow), mixed(sand), mixed(lift) + c.y - c.g, mixed(stony)); }
    return c.col;
  };
  const steepTri = (a, b, c) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    return Math.abs(ny) < 0.75 * Math.hypot(nx, ny, nz);
  };
  const groundTri = (a, ca, b, cb, c, cc) => { S.vert(a[0], a[1], a[2], ca); S.vert(b[0], b[1], b[2], cb); S.vert(c[0], c[1], c[2], cc); };

  // The triangles of the net, one by one: the part of each that is inside the rock is a piece
  // of its top. Where the edge of the rock runs through one, that stretch of edge is remembered
  // (`edges`): the walls are built from them afterwards.
  const edges = [];
  const P = [null, null, null, null], isCut = [false, false, false, false], PK = [0, 0, 0, 0];
  const piece = (k0, k1, k2, where, level) => {
    const ks = [k0, k1, k2], inside = [M[k0] >= E, M[k1] >= E, M[k2] >= E];
    if (!inside[0] && !inside[1] && !inside[2]) return;
    const snowy = (snow[k0] + snow[k1] + snow[k2]) / 3 * 1.25 + (lift[k0] + lift[k1] + lift[k2]) / 900;
    let cliff = true; // (a piece of a cliff's top: every corner of it inside the rock is a cliff's)
    for (let e = 0; e < 3; e++) if (inside[e] && !isCliff(ks[e])) cliff = false;
    if (cliff && level) return; // (a level piece of a cliff's top: the ground's own net draws it, with the regular snow: buildLandChunk)
    let m = 0, leave = -1;
    for (let e = 0; e < 3; e++) {
      const ka = ks[e], kb = ks[(e + 1) % 3];
      if (inside[e]) { P[m] = node(ka); PK[m] = ka; isCut[m++] = false; }
      if (inside[e] !== inside[(e + 1) % 3]) {
        if (inside[e]) leave = m; // (here the edge of the rock leaves the triangle…)
        P[m] = cut(ka, kb); isCut[m++] = true;
      }
    }
    const at = (q) => isCut[q] ? P[q].p : P[q], colAt = (q) => isCut[q] ? cutCol(P[q]) : nodeCol(PK[q]);
    for (let q = 1; q < m - 1; q++) {
      const a = at(0), b = at(q), c = at(q + 1);
      if (cliff && !steepTri(a, b, c)) groundTri(a, colAt(0), b, colAt(q), c, colAt(q + 1));
      else if (cliff) B.tri(a, b, c, pick(kindAt(a[0], a[2], true), CI0 + Math.floor(a[0] / CS), CJ0 + Math.floor(a[2] / CS), 0)); // (a steep piece, where a cliff's top meets other rock: rock too)
      else topTri(a, b, c, snowy);
    }
    if (leave < 0) return;
    const a = P[leave], b = P[(leave + 1) % m], edge = { a, b, where, done: false }; // (…and here it comes back in)
    a.to = edge; b.from = edge;
    edges.push(edge);
  };
  for (let cj = 0; cj < cn; cj++) for (let ci = 0; ci < cn; ci++) {
    // A big square that is rock all over, on big flat faces: just its two big triangles.
    let whole = true;
    for (let j = cj * CF; j <= (cj + 1) * CF && whole; j++) for (let i = ci * CF; i <= (ci + 1) * CF; i++) if (!onFace[j * n + i]) { whole = false; break; }
    if (whole) {
      const a = cj * CF * n + ci * CF, b = a + CF, c = a + CF * n, d = c + CF;
      const snowy = (snow[a] + snow[b] + snow[c] + snow[d]) / 4 * 1.25 + (lift[a] + lift[b] + lift[c] + lift[d]) / 1200;
      topTri(node(a), node(c), node(b), snowy);
      topTri(node(b), node(c), node(d), snowy);
      continue;
    }
    for (let j = cj * CF; j < (cj + 1) * CF; j++) for (let i = ci * CF; i < (ci + 1) * CF; i++) {
      const a = j * n + i, b = a + 1, c = a + n, d = c + 1;
      if (M[a] < E && M[b] < E && M[c] < E && M[d] < E) continue;
      const level = Math.max(seen[a], seen[b], seen[c], seen[d]) - Math.min(seen[a], seen[b], seen[c], seen[d]) <= SHEER_DROP;
      piece(a, c, b, cj * cn + ci, level);
      piece(b, c, d, cj * cn + ci, level);
    }
  }

  // The WALLS. The stretches of edge inside one big square join up into a line (`line`: the
  // points along the top of the wall, in order). The wall under it is a few big triangles that
  // meet at one or two points on the wall (two on a tall or long wall, and now and then on any
  // wall). Where those points are differs from wall to wall, and each stands a little out of the
  // rock or back in it, so no two walls have the same pattern and the faces catch the light
  // differently. (Daniel 2026-12-16: "not all of the cliffs should have the same exact triangle
  // pattern".) Never far out: the sled is stopped at the rock's edge as its top shows it.
  const foot = (c) => [c.x, c.g - 6, c.z];
  const wall = (line, where) => {
    const last = line.length - 1, first = line[0], end = line[last];
    let tall = 0, cliff = false;
    for (const c of line) { tall = Math.max(tall, c.y - c.g); if (c.cliff) cliff = true; }
    if (tall < 1.5) return; // (no wall to speak of: the back of a cliff's top)
    const mid = line[Math.floor(last / 2)];
    if (inCaveSlot(x0 + mid.x, z0 + mid.z)) return; // (inside a cave: see inCaveSlot)
    const kind = kindAt(mid.x, mid.z, cliff), id = Math.round(x0 + (first.x + end.x) / 2) * 7 + Math.round(z0 + (first.z + end.z) / 2) * 13;
    const shade = (part) => pick(kind, id, where, part);
    if (tall < 7 || first === end) {
      // (A low wall, or a little ring of rock: one flat face under each stretch of edge.)
      for (let i = 0; i < last; i++) B.quad(line[i].p, line[i + 1].p, foot(line[i + 1]), foot(line[i]), shade(0));
      return;
    }
    // A point ON the wall: `f` of the way along it (0 … 1), `up` of the way up it (0 = the
    // ground, below 0 = down in the ground), standing `out` of the rock (a share of the most allowed).
    const spot = (f, up, out) => {
      const q = Math.max(0, Math.min(last - 0.001, f * last)), i = Math.floor(q), t = q - i, a = line[i], b = line[i + 1];
      const x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t, y = a.y + (b.y - a.y) * t, g = a.g + (b.g - a.g) * t;
      if (up < 0) return [x, g - 6, z];
      const ox = a.ox + (b.ox - a.ox) * t, oz = a.oz + (b.oz - a.oz) * t, len = Math.hypot(ox, oz) || 1, push = Math.min(5, (y - g) * 0.14) * out;
      return [x + ox / len * push, g + (y - g) * up, z + oz / len * push];
    };
    const r = (k) => rand2(id + k * 17, where * 3 + k);
    // (The top edge of the wall follows the rock's edge exactly, in many short steps. A thin lip
    // just under it takes those up, so the big triangles below have one straight top edge.)
    const lip = Math.min(2, tall * 0.15), A = [first.x, first.y - lip, first.z], Z = [end.x, end.y - lip, end.z];
    for (let i = 0; i < last; i++) B.tri(A, line[i].p, line[i + 1].p, shade(0));
    B.tri(A, end.p, Z, shade(0));
    const f0 = foot(first), fE = foot(end), F = spot(0.25 + 0.5 * r(1), -1, 0);
    const long = Math.hypot(end.x - first.x, end.z - first.z);
    if (tall > 34 || long > 44 || r(2) < 0.3) {
      // Two points: V higher up, W lower down, and either may be the one further along. 7 triangles.
      const V = spot(0.2 + 0.6 * r(3), 0.52 + 0.3 * r(4), r(5) * 1.5 - 0.5), W = spot(0.2 + 0.6 * r(6), 0.12 + 0.3 * r(7), r(8) * 1.3 - 0.3);
      B.tri(A, Z, V, shade(0));
      B.tri(Z, W, V, shade(1));
      B.tri(Z, fE, W, shade(2));
      B.tri(W, fE, F, shade(3));
      B.tri(W, F, f0, shade(4));
      B.tri(V, W, f0, shade(5));
      B.tri(A, V, f0, shade(6));
    } else {
      // One point, anywhere in the middle part of the wall. 5 triangles.
      const V = spot(0.25 + 0.5 * r(3), 0.25 + 0.5 * r(4), r(5) * 1.5 - 0.5);
      B.tri(V, A, Z, shade(0));
      B.tri(V, Z, fE, shade(1));
      B.tri(V, fE, F, shade(2));
      B.tri(V, F, f0, shade(3));
      B.tri(V, f0, A, shade(4));
    }
  };
  const follow = (edge) => {
    const line = [edge.a, edge.b];
    edge.done = true;
    for (let next = edge.b.to; next && !next.done && next.where === edge.where; next = next.b.to) { next.done = true; line.push(next.b); }
    wall(line, edge.where);
  };
  // (Start each line where the edge comes into the big square; what is left over afterwards are rings.)
  for (const edge of edges) if (!edge.done && !(edge.a.from && edge.a.from.where === edge.where)) follow(edge);
  for (const edge of edges) if (!edge.done) follow(edge);
}

// Is this spot of the map over the path INSIDE a cave? The rock mountain over a cave leaves a slot
// open over the tunnels at its two mouths, and is whole over the cavern between them. Where the
// slot ends, the mountain's edge runs right ACROSS the path, and its wall stood in the tunnel:
// "a weird rock wall glitch on both the entrance and exit that everyone rides through" (Daniel
// 2026-12-19). Nobody can see the mountain's own walls in there (the cave has its own walls and
// roof), so they are simply not built.
const SLOT_SPOT = { j: 0, f: 0, lat: 0, y: 0 };
function inCaveSlot(px, pz) {
  for (const cv of ROCK.caves) {
    if (px < cv.box[0] || px > cv.box[1] || pz < cv.box[2] || pz > cv.box[3]) continue;
    nearestOn(px, pz, cv.from, cv.to, SLOT_SPOT, 6);
    const j = SLOT_SPOT.j;
    if (j > cv.from + 6 && j < cv.to - 6 && Math.abs(SLOT_SPOT.lat) < P3.half[j] + Math.max(P3.shL[j], P3.shR[j]) + 10) return true;
  }
  return false;
}

// The crags (TRACK.crags, race-track.js) whose middle is in one square of the mountain.
let CRAGS_BY_CHUNK = null;
function cragsIn(cx, cz) {
  if (!CRAGS_BY_CHUNK) {
    CRAGS_BY_CHUNK = new Map();
    for (const crag of (TRACK.crags && TRACK.crags.list) || []) {
      const key = Math.floor(crag.x / CHUNK) + "," + Math.floor(crag.z / CHUNK);
      if (!CRAGS_BY_CHUNK.has(key)) CRAGS_BY_CHUNK.set(key, []);
      CRAGS_BY_CHUNK.get(key).push(crag);
    }
  }
  return CRAGS_BY_CHUNK.get(cx + "," + cz) || [];
}
// Is (x, z) inside a crag (or within `pad` of it)? (No tree or rock may grow there.)
function inCrag(x, z, pad) {
  const grid = TRACK.crags, list = grid && grid.cells.get(Math.floor(x / grid.size) + "," + Math.floor(z / grid.size));
  return Boolean(list && list.some((c) => Math.hypot(c.x - x, c.z - z) < c.r + pad));
}

// Is (x, z) in a canyon round a bridge, or within `pad` of it? (Nothing grows in there: only the
// canyon's own little rocks stand in the way.)
function inCanyon3(x, z, pad) {
  for (const cn of ROCK.canyons) {
    if (x < cn.box[0] || x > cn.box[1] || z < cn.box[2] || z > cn.box[3]) continue;
    for (let k = 0; k < cn.x.length; k++) if (Math.hypot(x - cn.x[k], z - cn.z[k]) < cn.half + 6 + pad) return true;
  }
  return false;
}

// One CRAG: a tall tower of rock, wide at the bottom and narrowing to a jagged top, with ledges

// (snow lies on them up high), and often a smaller tower or two leaning on it. It stands at
// (x, ground, z) in the builder `B` (already placed at the chunk's corner), `h` tall.
const CRAG_SNOW = 260; // (higher up than this, its ledges are snowy anyway)
const CRAG_ROCK = [rgb3("#7d756b"), rgb3("#6c655c"), rgb3("#8f877b"), rgb3("#5d574f")];
function buildCrag(B, crag, x, ground, z, h, snowy) {
  const towers = [[0, 0, 1, 1]]; // [sideways x, sideways z, how wide, how tall] compared with the crag
  for (let k = 0; k < 2; k++) {
    if (rand2(crag.seed, k + 3) < 0.45) continue;
    const a = rand2(crag.seed + k, 7) * 6.28, w = 0.42 + rand2(k, crag.seed) * 0.15;
    towers.push([Math.cos(a) * (1 - w) * 0.95, Math.sin(a) * (1 - w) * 0.95, w, 0.45 + rand2(crag.seed, k + 9) * 0.3]);
  }
  // (Each ring: how far up, how wide. Two rings at the same height make a ledge.)
  // (Simple, like all the rock since 2026-12-16: 4 bands of big faces, 6 sides, no ledges, and
  // no snow: a tower that stands up out of the snow is bare.)
  const RINGS = [[-0.15, 1.02], [0.3, 0.88], [0.62, 0.62], [0.86, 0.34], [1, 0.05]];
  const sides = 6;
  B.place(0, 0, 0, 0, 1);
  towers.forEach(([ox, oz, w, t], ti) => {
    const seed = crag.seed * 7 + ti * 31, R = crag.r * w, H = h * t;
    const leanA = rand2(seed, 1) * 6.28, lean = R * 0.35 * rand2(seed, 2);
    const turn = rand2(seed, 3) * 6.28;
    const ring = (k) => {
      const [f, s] = RINGS[k], y = ground + f * H, out = [];
      const mx = x + ox * crag.r + Math.cos(leanA) * lean * Math.max(0, f), mz = z + oz * crag.r + Math.sin(leanA) * lean * Math.max(0, f);
      for (let i = 0; i < sides; i++) {
        const a = turn + (i + (rand2(seed + k, i) - 0.5) * 0.5) / sides * Math.PI * 2;
        const rr = R * s * (k === 0 ? 1 : 0.8 + 0.2 * rand2(seed * 3 + k, i * 5)); // (never wider than R: what you see is what is solid, or a bit more)
        out.push([mx + Math.cos(a) * rr, y + (k > 1 && k < RINGS.length - 1 ? (rand2(i, seed + k) - 0.5) * H * 0.04 : 0), mz - Math.sin(a) * rr]);
      }
      return out;
    };
    let lower = ring(0);
    for (let k = 1; k < RINGS.length; k++) {
      const upper = ring(k);
      for (let i = 0; i < sides; i++) {
        const a0 = lower[i], a1 = lower[(i + 1) % sides], b0 = upper[i], b1 = upper[(i + 1) % sides];
        // (Facing up = a ledge or the top: snow up there, if it is a snowy place.)
        const ux = a1[0] - a0[0], uy = a1[1] - a0[1], uz = a1[2] - a0[2], vx = b0[0] - a0[0], vy = b0[1] - a0[1], vz = b0[2] - a0[2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const up = Math.abs(ny) / (Math.hypot(nx, ny, nz) || 1);
        B.tri(a0, a1, b1, CRAG_ROCK[Math.floor(rand2(seed + i, k * 3) * 3)]);
        B.tri(a0, b1, b0, CRAG_ROCK[Math.floor(rand2(seed + i + 7, k * 3 + 1) * 3)]);
      }
      lower = upper;
    }
  });
}

// The scenery trees and rocks near a spot on the map: calls visit(thing) for each one
// (the same kind of thing as solidsNear in race-track.js gives). Only the parts of the
// mountain that are built right now have any.
function landTreesNear(x, z, visit) {
  for (let cx = Math.floor((x - 30) / CHUNK); cx <= Math.floor((x + 30) / CHUNK); cx++) {
    for (let cz = Math.floor((z - 30) / CHUNK); cz <= Math.floor((z + 30) / CHUNK); cz++) {
      const group = world3d.landChunks && world3d.landChunks.get(cx + "," + cz);
      if (!group) continue;
      for (const tree of group.userData.trees || []) if (Math.abs(tree.x - x) < 30 && Math.abs(tree.z - z) < 30) visit(tree);
    }
  }
}

// ---------- The secret trails: a faint track across the mountainside ----------
// Each trail (TRACK.trails, race-track.js) is drawn as a narrow ribbon lying on the ground:
// packed snow (or bare earth lower down) in the middle, fading into the ground at its edges.
function makeTrails() {
  const T = {};
  for (const t of TRACK.trails) {
    const B = new MeshBuilder();
    const across = [-1, -0.45, 0.45, 1];
    const row = (i) => {
      const a = Math.max(0, i - 1), b = Math.min(t.count - 1, i + 1), d = Math.hypot(t.x[b] - t.x[a], t.z[b] - t.z[a]) || 1;
      const nx = -(t.z[b] - t.z[a]) / d, nz = (t.x[b] - t.x[a]) / d;
      const narrow = smooth3(0, 10, Math.min(i, t.count - 1 - i) * t.step) * 0.6 + 0.4; // (it starts and ends in a point)
      return across.map((k) => { const x = t.x[i] + nx * k * t.half * narrow, z = t.z[i] + nz * k * t.half * narrow; return [x, worldHeight(x, z) + 0.32, z]; });
    };
    let last = row(0);
    for (let i = 1; i < t.count; i++) {
      const next = row(i);
      worldToTrack(t.x[i], t.z[i], T);
      const snow = P3.snow[T.index], land = landColor(t.x[i], t.z[i], snow, 0, 0, 0);
      const packed = snow > 0.3 ? rgb3(i % 4 < 2 ? "#d3e0ef" : "#c9d8ea") : rgb3(i % 4 < 2 ? "#b7a37a" : "#ad9a72");
      for (let k = 0; k < 3; k++) B.quad(last[k], last[k + 1], next[k + 1], next[k], mix3(land, packed, k === 1 ? 0.8 : 0.3));
      last = next;
    }
    const mesh = new THREE.Mesh(B.groundGeometry(0, 0), world3d.groundPaint);
    world3d.scene.add(mesh);
  }
}

// Build the chunks near the camera (a few per frame, nearest first), and throw away the far ones.
function updateLand(camX, camZ, reach, hurry) {
  const w3 = world3d;
  const cx0 = Math.floor(camX / CHUNK), cz0 = Math.floor(camZ / CHUNK), span = Math.ceil(reach / CHUNK);
  const wanted = [];
  for (let dz = -span; dz <= span; dz++) for (let dx = -span; dx <= span; dx++) {
    const far = Math.hypot(dx, dz) * CHUNK;
    if (far > reach + CHUNK) continue;
    const key = (cx0 + dx) + "," + (cz0 + dz);
    if (!w3.landChunks.has(key)) wanted.push([far, cx0 + dx, cz0 + dz, key]);
  }
  wanted.sort((a, b) => a[0] - b[0]);
  let built = 0;
  for (const [far, cx, cz, key] of wanted) {
    if (built >= (hurry ? 400 : 2) && far > 250) break;
    const group = buildLandChunk(cx, cz);
    w3.landChunks.set(key, group);
    if (group) { w3.scene.add(group); built++; }
  }
  for (const [key, group] of w3.landChunks) {
    const [cx, cz] = key.split(",").map(Number);
    if (Math.hypot((cx + 0.5) * CHUNK - camX, (cz + 0.5) * CHUNK - camZ) > reach + CHUNK * 3) {
      if (group) disposeGroup(group);
      w3.landChunks.delete(key);
    }
  }
}

function disposeGroup(group) {
  world3d.scene.remove(group);
  group.traverse((o) => { if (o.geometry && !o.userData.shared) o.geometry.dispose(); }); // (shared shapes stay: the wizard's birds)
}

// ---------- The path itself (with the things standing on it), in pieces of 40 segments ----------

const PATH_PIECE = 40;
const PATHC = {
  path: rgb3("#eaf1f9"), pathDark: rgb3("#dce7f3"), groove: rgb3("#b3c6dc"), bank: rgb3("#ffffff"),
  sandPath: rgb3("#d9c48b"), sandPathDark: rgb3("#d1bb80"), lane: rgb3("#9fb6d0"),
};

function buildPathPiece(piece) {
  const first = piece * PATH_PIECE, last = Math.min(first + PATH_PIECE, P3.waterIndex + 2, P3.N);
  if (first >= last) return null;
  const ox = P3.x[first], oz = P3.z[first];
  const group = new THREE.Group();
  group.position.set(ox, 0, oz);
  const B = new MeshBuilder(), face = new MeshBuilder(); // (face: the rock face of a cliff jump)
  // A spot on the strip: point n of the path, `lat` units sideways.
  const at = (n, lat, lift) => [P3.x[n] - ox + P3.cos[n] * lat, stripHeight(n, lat) + (lift || 0), P3.z[n] - oz + P3.sin[n] * lat];
  // A band of ground from point n to n + 1. Wide bands are cut into columns, so they can
  // follow the rolling snow. `snowfield` (0 … 1) blends the color into natural, patchy snow.
  const strip = (n, a0, a1, b0, b1, col, snowfield, fine) => {
    const cols = Math.max(1, Math.ceil(Math.max(Math.abs(a1 - a0), Math.abs(b1 - b0)) / (fine ? 3 : 9)));
    for (let k = 0; k < cols; k++) {
      const t0 = k / cols, t1 = (k + 1) / cols;
      const A0 = at(n, a0 + (a1 - a0) * t0), A1 = at(n, a0 + (a1 - a0) * t1), B1 = at(n + 1, b0 + (b1 - b0) * t1), B0 = at(n + 1, b0 + (b1 - b0) * t0);
      let color = col;
      if (snowfield) color = mix3(col, mix3(LANDC.snow, LANDC.snow2, 0.5 + 0.5 * noise2((A0[0] + ox) * 0.05, (A0[2] + oz) * 0.05)), snowfield);
      B.quad(A0, A1, B1, B0, color);
    }
  };

  for (let n = first; n < last; n++) {
    const seg = TRACK.segments[n];
    const ha = P3.half[n], hb = P3.half[n + 1];
    const mid = P3.x[n], midZ = P3.z[n];
    const inCave = seg.cave ? smooth3(0, 14, Math.min(n - caveAt(n).from, caveAt(n).to - n)) : 0;
    if (seg.cliff) {
      // The edge of a CLIFF JUMP: this piece drops straight down. Its face is bare rock, right
      // across the path and the ground beside it.
      const la = ha + P3.shL[n], ra = ha + P3.shR[n], lb = hb + P3.shL[n + 1], rb = hb + P3.shR[n + 1];
      // (A few big triangles in the cliffs' 3 shades, like all the rock: built into `face`, which
      // is painted as rock, not as snowy ground.)
      const cols = Math.max(3, Math.ceil((la + ra) / 20));
      for (let k = 0; k < cols; k++) {
        const t0 = k / cols, t1 = (k + 1) / cols, A = -la + (la + ra) * t0, A2 = -la + (la + ra) * t1, Bq = -lb + (lb + rb) * t0, B2 = -lb + (lb + rb) * t1;
        const p0 = at(n, A), p1 = at(n, A2), q1 = at(n + 1, B2), q0 = at(n + 1, Bq);
        if (k % 2) { face.tri(p0, p1, q1, ROCK_CLIFF[Math.floor(rand2(n, k) * 3)]); face.tri(p0, q1, q0, ROCK_CLIFF[Math.floor(rand2(n + 5, k) * 3)]); }
        else { face.tri(p0, p1, q0, ROCK_CLIFF[Math.floor(rand2(n, k) * 3)]); face.tri(p1, q1, q0, ROCK_CLIFF[Math.floor(rand2(n + 5, k) * 3)]); }
      }
      continue;
    }
    // The ground beside the path, and a skirt going down into the mountain so there's never a gap.
    // (Not on the bridge: there is only air beside it.)
    for (const s of seg.bridge ? [] : [-1, 1]) {
      let ground = landColor(mid + P3.cos[n] * s * (ha + 14), midZ + P3.sin[n] * s * (ha + 14), P3.snow[n], P3.sand[n], 0, 0);
      if (inCave > 0) ground = mix3(ground, CAVE_FLOOR.ground, inCave); // (bare rock on the cave's floor)
      // (How wide the strip is here, and the little bank along the edge: less where another stretch of path is close.)
      const sa = s > 0 ? P3.shR[n] : P3.shL[n], sb = s > 0 ? P3.shR[n + 1] : P3.shL[n + 1];
      const ba = Math.min(3, sa * 0.5), bb = Math.min(3, sb * 0.5);
      strip(n, s * (ha + ba), s * (ha + sa), s * (hb + bb), s * (hb + sb), ground);
      if (sa > SHOULDER3 - 1 && sb > SHOULDER3 - 1) {
        // (The skirt. Not where two stretches of path share the ground between them: there the two strips meet.)
        const a = at(n, s * (ha + sa)), b = at(n + 1, s * (hb + sb));
        const a2 = at(n, s * (ha + sa + 8)), b2 = at(n + 1, s * (hb + sb + 8));
        a2[1] -= 4.5; b2[1] -= 4.5;
        B.quad(a, a2, b2, b, ground);
      }
      // The little bank along the path's edge.
      const bank = inCave > 0 ? mix3(ground, CAVE_FLOOR.bank, inCave) : mix3(mix3(shade3(ground, 0.9), PATHC.bank, P3.snow[n] * 0.9 + 0.1), LANDC.sand, P3.sand[n]);
      strip(n, s * ha, s * (ha + ba), s * hb, s * (hb + bb), bank);
    }
    // The path: light and dark stripes (so you feel the speed), with thin lines on it.
    let base = mix3(seg.dark ? PATHC.pathDark : PATHC.path, seg.dark ? PATHC.sandPathDark : PATHC.sandPath, P3.sand[n]);
    if (inCave > 0) base = mix3(base, seg.dark ? CAVE_FLOOR.pathDark : CAVE_FLOOR.path, inCave); // (in the cave the path is blue ice)
    const lines = []; // [where at the near end, where at the far end, half its width, color], in road widths
    if (seg.line) {
      // The start and finish lines: black and white squares.
      const squares = Math.max(14, Math.round(14 * ha / (1.2 * RW3) / 2) * 2); // (more squares where the path is wide)
      for (let row = 0; row < 2; row++) for (let c = 0; c < squares; c++) {
        const l = c / squares * 2 - 1, r = (c + 1) / squares * 2 - 1;
        const p = (lat, f) => { const A = at(n, lat * ha), Bp = at(n + 1, lat * hb); return [A[0] + (Bp[0] - A[0]) * f, A[1] + (Bp[1] - A[1]) * f, A[2] + (Bp[2] - A[2]) * f]; };
        B.quad(p(l, row / 2), p(r, row / 2), p(r, (row + 1) / 2), p(l, (row + 1) / 2), (c + row) % 2 === 0 ? [0.07, 0.09, 0.15] : [1, 1, 1]);
      }
      continue;
    }
    // (A big snowfield has no stripes or lines: it's just open snow.)
    const snowfield = smooth3(2.2, 3.2, seg.width) * (1 - P3.sand[n]);
    if (seg.island > 0.02 || seg.island2 > 0.02) {
      // Where the path splits: the island in the middle (rocky ground, cut finely so it can be a rounded bank).
      lines.push([seg.islandAt, seg.islandAt2, seg.island, landColor(mid, midZ, P3.snow[n], 0, 0.8, 0), seg.island2, true]);
    } else if (seg.width > 2.4) {
      // nothing drawn on it
    } else if (seg.width > RACE.gateWidth * 0.8) {
      if (!seg.dark) for (let lane = 1; lane < RACE.lanes; lane++) { const t = lane / RACE.lanes * 2 - 1; lines.push([t * seg.width, t * seg.width2, 0.035, PATHC.lane]); }
    } else if (seg.sand < 0.5) {
      // Grooves from sleds that went down before you.
      for (const k of [-0.5, -0.36, 0.3, 0.44]) {
        lines.push([k * Math.min(seg.width, 1.2) + 0.1 * Math.sin(n * 0.045 + k * 4), k * Math.min(seg.width2, 1.2) + 0.1 * Math.sin((n + 1) * 0.045 + k * 4), 0.016, mix3(base, PATHC.groove, 0.8)]);
      }
    }
    lines.sort((a, b) => a[0] - b[0]);
    let fromA = -ha, fromB = -hb;
    for (const [la, lb, wide, col, wideFar, fine] of lines) {
      const wideB = wideFar === undefined ? wide : wideFar; // (the island gets wider and narrower along the way)
      const a0 = (la - wide) * RW3, a1 = (la + wide) * RW3, b0 = (lb - wideB) * RW3, b1 = (lb + wideB) * RW3;
      strip(n, fromA, a0, fromB, b0, base, snowfield);
      strip(n, a0, a1, b0, b1, col, 0, fine);
      fromA = a1; fromB = b1;
    }
    strip(n, fromA, ha, fromB, hb, base, snowfield);
  }
  group.add(new THREE.Mesh(B.groundGeometry(ox, oz), world3d.groundPaint));
  if (face.p.length) group.add(new THREE.Mesh(face.geometry(), world3d.paint));

  // The snow ramps that start on this piece (and the wooden one into the lake).
  const R = new MeshBuilder();
  for (const ramp of TRACK.ramps) {
    if (Math.floor(ramp.index / PATH_PIECE) === piece) buildRamp(R, ramp, ox, oz);
  }
  if (R.p.length) group.add(new THREE.Mesh(R.geometry(), world3d.paint));

  // The bridge and the tunnel (where the path crosses over itself).
  const W = new MeshBuilder();
  for (let n = first; n < Math.min(last, P3.N); n++) {
    if (TRACK.segments[n].bridge) buildBridgePiece(W, n, ox, oz);
  }
  if (W.p.length) group.add(new THREE.Mesh(W.geometry(), world3d.paint));

  // The cave (its rock, the things that glow in it, and the rock faces round its mouths).
  for (const cv of ROCK.caves) {
    if (cv.to < first || cv.from >= last) continue;
    const CW = new MeshBuilder(), CG = new MeshBuilder(), CF = new MeshBuilder();
    buildCavePiece(cv, first, last, ox, oz, CW, CG, CF);
    if (CW.p.length) group.add(new THREE.Mesh(CW.geometry(), world3d.cavePaint));
    if (CG.p.length) group.add(new THREE.Mesh(CG.geometry(), world3d.glowPaint));
    if (CF.p.length) group.add(new THREE.Mesh(CF.geometry(), world3d.paint));
  }

  // The trees, bushes, rocks, poles… standing on this piece, and a soft shadow under each.

  const T = new MeshBuilder(), S = new MeshBuilder();
  const things = [];
  for (let n = first; n < Math.min(last, P3.N); n++) {
    const slope = (P3.y[Math.min(P3.N, n + 1)] - P3.y[n]) / SEG3;
    TRACK.segments[n].sprites.forEach((sprite, k) => {
      if (!MODELS[sprite.type] || sprite.type === "sign") return;
      const lat = sprite.offset * RW3;
      const x = P3.x[n] - ox + P3.cos[n] * lat, z = P3.z[n] - oz + P3.sin[n] * lat, y = stripHeight(n, lat);
      const solid = SPRITE_SIZES[sprite.type].solid;
      const seed = n * 7 + k * 13;
      const start = T.p.length / 3;
      // (Cabins and snowmen face the path; trees are turned any which way.)
      const turn = sprite.type === "cabin" || sprite.type === "snowman" || sprite.type === "pole" ? -P3.heading[n] : rand2(seed, 5) * 6.3;
      T.place(x, y - 0.15, z, turn, solid && sprite.type !== "cabin" ? 0.92 + rand2(seed, 9) * 0.2 : 1);
      MODELS[sprite.type](T, seed);
      if (solid) {
        things.push({ seg: n, offset: sprite.offset, start, count: T.p.length / 3 - start, y });
        // The shadow: a flat disc on the ground, a bit to the left (the sun is on the right).
        const r = SPRITE_SIZES[sprite.type].w * U3 * 0.5;
        const c = P3.cos[n], s = P3.sin[n];
        const ring = (j) => {
          const an = j / 10 * Math.PI * 2, sx = Math.cos(an) * r - r * 0.25, sz = Math.sin(an) * r * 0.8;
          return [x + c * sx + s * sz, stripHeight(n, lat + sx) + 0.12 + sz * slope, z + s * sx - c * sz];
        };
        for (let j = 0; j < 10; j++) S.tri([x - c * r * 0.25, y + 0.12, z - s * r * 0.25], ring(j), ring(j + 1), [0, 0, 0]);
      }
    });
  }
  let treeMesh = null;
  if (T.p.length) {
    treeMesh = new THREE.Mesh(T.geometry(), world3d.paint);
    group.add(treeMesh);
    group.add(new THREE.Mesh(S.geometry(), world3d.shadowPaint));
  }
  group.userData = { things, treeMesh, still: treeMesh ? treeMesh.geometry.attributes.position.array.slice() : null };
  return group;
}

// ----- The bridge and the tunnel -----
const STONE = rgb3("#8d8478"), STONE_DARK = rgb3("#6b645b"), STONE_LIGHT = rgb3("#b9b1a4");

// One segment of the BRIDGE: a low stone wall along each side (with snow on top), the
// underside of the deck, and here and there a tall stone leg standing on the ground below.
function buildBridgePiece(B, n, ox, oz) {
  const c = TRACK.segments[n].crossing; // (which bridge this is: there is one for every loop)
  const spot = (i, lat, dy) => [P3.x[i] - ox + P3.cos[i] * lat, P3.y[i] + dy, P3.z[i] - oz + P3.sin[i] * lat];
  const ha = P3.half[n], hb = P3.half[n + 1], thick = 1.4, rail = 3.4, deep = 3;
  const stone = n % 2 ? STONE : STONE_LIGHT;
  for (const s of [-1, 1]) {
    B.quad(spot(n, s * ha, 0), spot(n + 1, s * hb, 0), spot(n + 1, s * hb, rail), spot(n, s * ha, rail), stone);                                 // the wall's inside
    B.quad(spot(n, s * ha, rail), spot(n + 1, s * hb, rail), spot(n + 1, s * (hb + thick), rail), spot(n, s * (ha + thick), rail), COL.snow);  // snow on top of it
    B.quad(spot(n, s * (ha + thick), rail), spot(n + 1, s * (hb + thick), rail), spot(n + 1, s * (hb + thick), -deep), spot(n, s * (ha + thick), -deep), STONE_DARK); // its outside, down past the deck
  }
  B.quad(spot(n, -ha - thick, -deep), spot(n + 1, -hb - thick, -deep), spot(n + 1, hb + thick, -deep), spot(n, ha + thick, -deep), STONE_DARK);  // the underside
  // The legs: one on each side of the path below, and one at each end of the bridge.
  if (Math.abs(n - c.upper) === 19 || n === c.bridge[0] || n === c.bridge[1]) {
    const ground = landAt(P3.x[n], P3.z[n]).h - 3, top = P3.y[n] - deep;
    if (top > ground) {
      B.place(P3.x[n] - ox, 0, P3.z[n] - oz, -P3.heading[n], 1);
      B.box(0, (ground + top) / 2, 0, (ha + thick) * 2, top - ground, 6, STONE);
      B.place(0, 0, 0, 0, 1);
    }
  }
}

// ----- The cave -----
// (Daniel 2026-12-16: "an underground mountain cave… a very cool underground cave".)
// A cave is a closed tunnel of rock built over the path: a ring of corners every CAVE_RING pieces
// of path, joined up into big flat faces. From inside you see only its walls and roof; outside,
// the rock mountain over it hides it (rockAndCliffs), with a rock face round each mouth.
// It is as wide as the path's strip, and its roof is higher in some places (halls) than others.
// Inside: stalactites and stalagmites, glowing crystals beside the path, and little lights on the
// roof. It has 5 halls, each glowing in its own color.
const CAVE_RING = 4, CAVE_SIDES = 10;
const CAVE_ROCK = [rgb3("#262a36"), rgb3("#303545"), rgb3("#1d202a"), rgb3("#3a4052")];
const CAVE_GLOW = [rgb3("#35e0ff"), rgb3("#b57bff"), rgb3("#ffb13d"), rgb3("#63ff9a"), rgb3("#ff6bb0")];
const CAVE_FLOOR = { path: rgb3("#c3d3e6"), pathDark: rgb3("#b3c5db"), ground: rgb3("#6c7386"), bank: rgb3("#828a9e") };
// The cave a piece of path is in (or null).
function caveAt(n) {
  for (const cv of ROCK.caves) if (n >= cv.from && n <= cv.to) return cv;
  return null;
}
// How deep inside a cave point n of the path is: 0 = outside or right at a mouth, 1 = well inside.
function caveDepth(n) {
  const cv = caveAt(n);
  return cv ? smooth3(0, 28, Math.min(n - cv.from, cv.to - n)) : 0;
}
// How high the roof is over the middle of the path at point n.
function caveRoof(cv, n) {
  const T = RACE.cave.tall, wave = 0.5 + 0.34 * Math.sin((n - cv.from) * 0.026 + 1) + 0.16 * Math.sin((n - cv.from) * 0.083);
  // (Lower at the two mouths.)
  return (T[0] + (T[1] - T[0]) * wave) * (0.8 + 0.2 * smooth3(0, 40, Math.min(n - cv.from, cv.to - n)));
}
// The glow color at point n: each hall has its own, and one runs gently into the next.
function caveGlow(cv, n) {
  const p = (n - cv.from) / (cv.to - cv.from + 1) * CAVE_GLOW.length - 0.5, i = Math.floor(p), last = CAVE_GLOW.length - 1;
  return mix3(CAVE_GLOW[Math.max(0, Math.min(last, i))], CAVE_GLOW[Math.max(0, Math.min(last, i + 1))], smooth3(0.3, 0.7, p - i));
}
// The CAVERN (Daniel 2026-12-18: "cruising through a giant underground cavern, on a stone carved
// bridge with no siderails, and seeing the large cavern all around with stalagmites and stalactites
// and the gem rocks and lava rivers to cross"). Past the tunnel at each mouth the same ring of
// corners opens right out (cavernAt, race-track.js: 0 = tunnel … 1 = cavern): its walls stand far
// from the path, its roof is high, and its floor is far BELOW the path, which rides across on a
// stone bridge (buildCavePiece). How big: RACE.cave.wide / high / deep.
const CAVE_SIZE = { wideL: 0, wideR: 0, high: 0, deep: 0 };
function cavernSize(cv, n) {
  const C = RACE.cave, q = n - cv.from, wave = (a, b, c) => 0.5 + 0.5 * Math.sin(q * a + b + 0.7 * Math.sin(q * c));
  CAVE_SIZE.wideL = C.wide[0] + (C.wide[1] - C.wide[0]) * wave(0.013, 0.4, 0.031);
  CAVE_SIZE.wideR = C.wide[0] + (C.wide[1] - C.wide[0]) * wave(0.011, 2.9, 0.027);
  CAVE_SIZE.high = C.high[0] + (C.high[1] - C.high[0]) * wave(0.017, 2, 0.023);
  CAVE_SIZE.deep = C.deep[0] + (C.deep[1] - C.deep[0]) * wave(0.021, 4, 0.019);
  return CAVE_SIZE;
}
// Where the LAVA RIVERS run on the cavern's floor at point n: sideways from the path (map units),
// and half their width. They wander from one side of the cavern to the other, so the bridge
// crosses over them again and again.
const LAVA_COLORS = [rgb3("#ff5a1f"), rgb3("#ff8a1f"), rgb3("#ffc93d"), rgb3("#e8380f")];
function lavaRivers(cv, n) {
  const q = n - cv.from;
  return [
    { at: 62 * Math.sin(q * 0.0105 + 0.9), half: 7 + 3 * Math.sin(q * 0.05) },
    { at: 55 * Math.sin(q * 0.0163 + 3.6) + 12 * Math.sin(q * 0.041), half: 4.5 + 2 * Math.sin(q * 0.07 + 1) },
  ];
}
// The ring of corners at point n: from the floor on the left, up over the roof, down to the floor
// on the right. (grow = a bigger ring round it: the rock face round a mouth.)
function caveRing(cv, n, ox, oz, grow) {
  const open = grow ? 0 : cavernAt(n), size = cavernSize(cv, n);
  const tl = P3.half[n] + P3.shL[n] - 0.4, tr = P3.half[n] + P3.shR[n] - 0.4;
  const wl = tl + (size.wideL - tl) * open, wr = tr + (size.wideR - tr) * open;
  const tall = caveRoof(cv, n) + (size.high - caveRoof(cv, n)) * open, deep = size.deep * open, ring = [];
  for (let k = 0; k <= CAVE_SIDES; k++) {
    const a = Math.PI * k / CAVE_SIDES, c = -Math.cos(a), s = Math.sin(a);
    let lat = (c < 0 ? wl : wr) * Math.sign(c) * Math.pow(Math.abs(c), 0.6), up = (tall + deep) * Math.pow(s, 0.6) - deep;
    if (grow) { lat += Math.sign(c) * Math.pow(Math.abs(c), 0.6) * grow; up = (tall + grow * 1.6) * Math.pow(s, 0.6); }
    else if (k > 0 && k < CAVE_SIDES) { const pinch = 1 - (0.075 + 0.1 * open) * rand2(n * 31 + k, 7 + cv.from); lat *= pinch; up = (up + deep) * pinch - deep; } // (each corner pulled in a little: uneven rock)
    let y = P3.y[n] + up;
    if (k === 0 || k === CAVE_SIDES) {
      // (The foot of the wall: on the tunnel's floor, or down on the cavern's.)
      const tunnelFoot = open < 1 ? stripHeight(n, Math.sign(c) * (c < 0 ? tl : tr)) - 1.2 : 0;
      y = tunnelFoot + (P3.y[n] - deep - tunnelFoot) * open;
    }
    ring.push([P3.x[n] - ox + P3.cos[n] * lat, y, P3.z[n] - oz + P3.sin[n] * lat]);
  }
  return ring;
}
// The part of a cave that belongs to one piece of path (points first … last). W = its rock,
// G = everything that glows, F = the rock that is out in the daylight (the faces round its mouths,
// and the lid over the tunnels).
function buildCavePiece(cv, first, last, ox, oz, W, G, F) {
  const C = RACE.cave;
  const from = Math.max(first, cv.from + Math.ceil((first - cv.from) / CAVE_RING) * CAVE_RING), mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const LAVA_GLOW = rgb3("#ff7a2a"), DECK = [rgb3("#565c70"), rgb3("#474c5e"), rgb3("#3a3e4e")];
  // A spot in the cavern: point n of the path, `lat` sideways, `y` up from the path.
  const spot = (n, lat, y) => [P3.x[n] - ox + P3.cos[n] * lat, P3.y[n] + y, P3.z[n] - oz + P3.sin[n] * lat];
  // A cluster of glowing crystals standing at a spot (big = how big).
  const crystals = (x, y, z, seed, glow, big) => {
    const count = 3 + Math.floor(rand2(seed, 60) * 3);
    for (let q = 0; q < count; q++) {
      const an = rand2(seed + q, 61) * 6.28, lean = 0.25 + 0.5 * rand2(seed + q, 62), tallQ = ((q ? 2.5 : 5) + 5 * rand2(seed + q, 63)) * big, wide = (0.5 + 0.5 * rand2(seed + q, 64)) * big;
      const bx = x + Math.cos(an) * q * 0.5 * big, bz = z + Math.sin(an) * q * 0.5 * big, tx = bx + Math.cos(an) * lean * tallQ * (q ? 1 : 0.2), tz = bz + Math.sin(an) * lean * tallQ * (q ? 1 : 0.2);
      const body = mix3(glow, [1, 1, 1], 0.1 + 0.25 * rand2(seed + q, 65));
      G.tube([bx, y, bz], wide * 0.8, [tx, y + tallQ * 0.8, tz], wide, 4, body);
      G.tube([tx, y + tallQ * 0.8, tz], wide, [tx + (tx - bx) * 0.25, y + tallQ, tz + (tz - bz) * 0.25], 0, 4, mix3(glow, [1, 1, 1], 0.6));
    }
  };
  for (let n = Math.max(from, cv.from); n < Math.min(last, cv.to); n += CAVE_RING) {
    const m = Math.min(cv.to, n + CAVE_RING), A = caveRing(cv, n, ox, oz), B = caveRing(cv, m, ox, oz);
    const glow = caveGlow(cv, n), deep = smooth3(0, 20, Math.min(n - cv.from, cv.to - n));
    const open = cavernAt(n), openB = cavernAt(m), size = cavernSize(cv, n), wideL = size.wideL, wideR = size.wideR, high = size.high, floor = -size.deep * open;
    for (let k = 0; k < CAVE_SIDES; k++) {
      // (Two big triangles for each face, each in its own shade of rock, with a little of the hall's glow in it: more low down, by the crystals. Low down in the cavern: the red light of the lava.)
      const low = 1 - Math.min(k, CAVE_SIDES - 1 - k) / (CAVE_SIDES / 2);
      const tone = (seed) => { let c = mix3(CAVE_ROCK[Math.floor(rand2(seed, k * 3 + n) * CAVE_ROCK.length) % CAVE_ROCK.length], glow, (0.04 + 0.1 * low * low) * deep); if (open > 0) c = mix3(c, LAVA_GLOW, 0.22 * low * low * open); return mix3(c, ROCK_PLAIN[1], (1 - deep) * 0.6); };
      if ((k + n / CAVE_RING) % 2 < 1) { W.tri(A[k], A[k + 1], B[k + 1], tone(n + 3)); W.tri(A[k], B[k + 1], B[k], tone(n + 11)); }
      else { W.tri(A[k], A[k + 1], B[k], tone(n + 3)); W.tri(A[k + 1], B[k + 1], B[k], tone(n + 11)); }
      const r = rand2(n * 13 + k, 3 + cv.from), mid = mix(mix(A[k], A[k + 1], 0.3 + 0.4 * rand2(n, k + 40)), mix(B[k], B[k + 1], 0.5), 0.2 + 0.6 * rand2(n + 9, k));
      if (k >= 3 && k <= CAVE_SIDES - 4) {
        // On the roof: a stalactite hanging down (never so low that a sled, a gate or the camera could meet it).
        // In the cavern they are HUGE, some as long as a tall tree.
        const long = (4 + 9 * rand2(n + 5, k)) * (1 + open * (1.5 + 3.5 * rand2(n + 6, k) * rand2(n + 7, k)));
        const tip = Math.max(P3.y[n] + 25 + 9 * open, mid[1] - long), thick = (1.1 + 1.3 * rand2(n + 2, k)) * (1 + open * 2.2 * (mid[1] - tip) / 40);
        if (r < 0.22 + 0.1 * open && mid[1] - tip > 2.5 && !TRACK.segments[n].gate) W.tube([mid[0], mid[1] + 0.6, mid[2]], thick, [mid[0] + rand2(n, k + 8) - 0.5, tip, mid[2] + rand2(n + 1, k + 8) - 0.5], 0, open > 0.5 ? 5 : 4, mix3(rgb3("#4a5064"), glow, 0.2));
        // …or a few little lights (like glow-worms, or stars).
        else if (r > 0.5 && deep > 0.5) for (let q = 0; q < 3; q++) {
          const p = mix(mix(A[k], A[k + 1], rand2(n + q, k + 60)), mix(B[k], B[k + 1], rand2(n + q, k + 70)), rand2(n + q, k + 80)), d = (0.35 + 0.3 * rand2(n + q, k + 90)) * (1 + open);
          p[1] -= 0.25;
          G.tri([p[0] - d, p[1], p[2] - d], [p[0] + d, p[1], p[2] - d * 0.3], [p[0], p[1], p[2] + d], mix3(glow, [1, 1, 1], 0.45));
        }
      } else if (open > 0.6 && r < 0.1) {
        // On the cavern's walls: a cluster of gem crystals growing out of the rock.
        crystals(mid[0], mid[1], mid[2], n * 7 + k, glow, 1.4 + 1.8 * rand2(n + 3, k + 20));
      }
    }
    if (open < 0.4) {
      // On the tunnel's floor beside the path (not on it: nobody can ride there), on both sides: a stalagmite, or a cluster of glowing crystals.
      for (const s of [-1, 1]) {
        const room = s > 0 ? P3.shR[n] : P3.shL[n], r = rand2(n * 7 + (s > 0 ? 1 : 0), 21 + cv.from);
        if (room < 6 || deep < 0.3 || r > 0.62) continue;
        const lat = s * (P3.half[n] + room * (0.5 + 0.3 * rand2(n, 33 + s))), x = P3.x[n] - ox + P3.cos[n] * lat, z = P3.z[n] - oz + P3.sin[n] * lat, y = stripHeight(n, lat) - 0.3;
        if (r < 0.26) W.tube([x, y, z], 1.4 + 1.4 * rand2(n, 50 + s), [x + rand2(n, 51) - 0.5, y + 3.5 + 7 * rand2(n, 52 + s), z + rand2(n, 53) - 0.5], 0, 5, mix3(rgb3("#5a6176"), glow, 0.25));
        else crystals(x, y, z, n * 3 + s, glow, 1);
      }
    }
    if (open <= 0 && openB <= 0) {
      // Over a TUNNEL the rock mountain leaves a slot open above the path (rockAndCliffs). A lid of
      // rock closes it, high up, so from outside the mountain is whole.
      if (n > cv.from + 4 && m < cv.to - 4) {
        const lid = C.rock * 0.8 + 25, a = P3.half[n] + Math.max(P3.shL[n], P3.shR[n]) + 9, b = P3.half[m] + Math.max(P3.shL[m], P3.shR[m]) + 9;
        F.quad(spot(n, -a, lid), spot(n, a, lid), spot(m, b, lid), spot(m, -b, lid), ROCK_PLAIN[Math.floor(rand2(n, 77) * 3) % 3]);
      }
      continue;
    }
    // ----- From here on: only in the cavern -----
    // Its FLOOR, far below the path: dark rock, in a few wide bands from wall to wall…
    const bands = 6, FA = A[0], FZ = A[CAVE_SIDES], FB = B[0], FY = B[CAVE_SIDES];
    for (let k = 0; k < bands; k++) {
      const t0 = k / bands, t1 = (k + 1) / bands, shade = mix3(CAVE_ROCK[(k + Math.floor(n / CAVE_RING)) % CAVE_ROCK.length], LAVA_GLOW, 0.1 * open);
      W.quad(mix(FA, FZ, t0), mix(FA, FZ, t1), mix(FB, FY, t1), mix(FB, FY, t0), shade3(shade, 0.8));
    }
    // …and the LAVA RIVERS on it: bright, glowing bands that wander from side to side (the bridge crosses over them).
    if (open > 0.5) {
      const ra = lavaRivers(cv, n), rb = lavaRivers(cv, m), sizeB = cavernSize(cv, m), bl = sizeB.wideL, br = sizeB.wideR, fb = -sizeB.deep * openB;
      for (let i = 0; i < ra.length; i++) {
        const a0 = Math.max(-wideL * 0.8, ra[i].at - ra[i].half), a1 = Math.min(wideR * 0.8, ra[i].at + ra[i].half), b0 = Math.max(-bl * 0.8, rb[i].at - rb[i].half), b1 = Math.min(br * 0.8, rb[i].at + rb[i].half);
        if (a1 - a0 < 2 || b1 - b0 < 2) continue;
        const hot = LAVA_COLORS[Math.floor(rand2(n * 3 + i, 91) * LAVA_COLORS.length) % LAVA_COLORS.length], am = (a0 + a1) / 2, bm = (b0 + b1) / 2;
        // (The middle of the river is brighter than its banks.)
        G.quad(spot(n, a0, floor + 0.7), spot(n, am, floor + 0.9), spot(m, bm, fb + 0.9), spot(m, b0, fb + 0.7), hot);
        G.quad(spot(n, am, floor + 0.9), spot(n, a1, floor + 0.7), spot(m, b1, fb + 0.7), spot(m, bm, fb + 0.9), mix3(hot, LAVA_COLORS[2], 0.45));
      }
    }
    // The stone BRIDGE under the path: a thick slab of carved rock with nothing along its edges…
    {
      const ea = P3.half[n] + Math.min(P3.shL[n], P3.shR[n]), eb = P3.half[m] + Math.min(P3.shL[m], P3.shR[m]), thick = 3 + 5 * open;
      const la = stripHeight(n, -ea) - P3.y[n] - 0.25, ra2 = stripHeight(n, ea) - P3.y[n] - 0.25, lb = stripHeight(m, -eb) - P3.y[m] - 0.25, rb2 = stripHeight(m, eb) - P3.y[m] - 0.25;
      const shade = DECK[Math.floor(n / CAVE_RING) % 3];
      W.quad(spot(n, -ea, la), spot(m, -eb, lb), spot(m, -eb + 1.5, lb - thick), spot(n, -ea + 1.5, la - thick), shade);
      W.quad(spot(n, ea, ra2), spot(n, ea - 1.5, ra2 - thick), spot(m, eb - 1.5, rb2 - thick), spot(m, eb, rb2), shade3(shade, 0.85));
      W.quad(spot(n, -ea + 1.5, la - thick), spot(m, -eb + 1.5, lb - thick), spot(m, eb - 1.5, rb2 - thick), spot(n, ea - 1.5, ra2 - thick), DECK[2]);
      // …standing on great stone pillars that come up out of the cavern's floor.
      if (open > 0.9 && Math.floor(n / CAVE_RING) % 9 === 0) {
        const top = spot(n, 0, Math.min(la, ra2) - thick + 0.5), foot = spot(n, 0, floor - 1);
        W.tube(foot, ea * 0.75, [top[0], top[1] - 9, top[2]], ea * 0.42, 6, mix3(DECK[1], LAVA_GLOW, 0.18));
        W.tube([top[0], top[1] - 9, top[2]], ea * 0.42, top, ea * 0.92, 6, DECK[0]);
      }
    }
    // LAVA FALLS: here and there a glowing stream runs down the cavern's wall into the lava below.
    if (open > 0.8) for (const side of [0, 1]) {
      if (rand2(n * 17 + side, 29 + cv.from) > 0.07) continue;
      const ks = side ? [CAVE_SIDES - 3, CAVE_SIDES - 2, CAVE_SIDES - 1, CAVE_SIDES] : [3, 2, 1, 0], mid = spot(n, 0, 10);
      const inward = (p) => [p[0] + (mid[0] - p[0]) * 0.012, p[1], p[2] + (mid[2] - p[2]) * 0.012]; // (a hair in front of the rock)
      for (let q = 0; q < 3; q++) {
        const a0 = inward(mix(A[ks[q]], B[ks[q]], 0.3)), a1 = inward(mix(A[ks[q]], B[ks[q]], 0.7)), b0 = inward(mix(A[ks[q + 1]], B[ks[q + 1]], 0.3)), b1 = inward(mix(A[ks[q + 1]], B[ks[q + 1]], 0.7));
        G.quad(a0, a1, b1, b0, LAVA_COLORS[(q + Math.floor(n / CAVE_RING)) % LAVA_COLORS.length]);
      }
    }
    if (open < 0.6) continue;
    // STALAGMITES standing on the cavern's floor: some short, some reaching up past the bridge.
    // GEM ROCKS between them: big clusters of glowing crystals. And here and there a great COLUMN
    // of rock, from the floor right up to the roof.
    for (let q = 0; q < 3; q++) {
      const r = rand2(n * 11 + q, 41 + cv.from), side = rand2(n * 5 + q, 43) < 0.5 ? -1 : 1, wide = side < 0 ? wideL : wideR;
      const out = P3.half[n] + 9 + (wide * 0.82 - P3.half[n] - 9) * rand2(n * 3 + q, 47), lat = side * out, base = spot(n, lat, floor - 0.5);
      if (r < 0.2) {
        const tallQ = size.deep * (0.35 + 1.05 * rand2(n + q, 51) * rand2(n + q, 52)), thick = 2.5 + tallQ * 0.09;
        W.tube(base, thick, [base[0] + rand2(n, 53 + q) * 2 - 1, base[1] + tallQ, base[2] + rand2(n, 54 + q) * 2 - 1], 0, 5, mix3(mix3(rgb3("#4c5266"), glow, 0.18), LAVA_GLOW, 0.14));
      } else if (r < 0.27) {
        crystals(base[0], base[1], base[2], n * 13 + q, q % 2 ? glow : CAVE_GLOW[(Math.floor(n / 40) + q) % CAVE_GLOW.length], 1.8 + 2.4 * rand2(n + q, 56));
      } else if (r > 0.985 && out > P3.half[n] + 22) {
        const roof = spot(n, lat, high * 0.97), thick = 6 + 5 * rand2(n + q, 57), waist = [(base[0] + roof[0]) / 2, (base[1] + roof[1]) / 2, (base[2] + roof[2]) / 2];
        W.tube(base, thick * 1.5, waist, thick * 0.7, 6, mix3(rgb3("#454a5c"), LAVA_GLOW, 0.12));
        W.tube(waist, thick * 0.7, roof, thick * 1.6, 6, mix3(rgb3("#3d4253"), glow, 0.12));
      }
    }
  }
  // The rock face round each mouth: from the cave's own ring out to a bigger one, so the slot the
  // rock mountain leaves open over the path is closed above the mouth.
  for (const n of [cv.from, cv.to]) {
    if (n < first || n >= last) continue;
    const A = caveRing(cv, n, ox, oz), B = caveRing(cv, n, ox, oz, 34);
    for (let k = 0; k < CAVE_SIDES; k++) {
      F.tri(A[k], A[k + 1], B[k + 1], ROCK_PLAIN[Math.floor(rand2(n + k, 5) * 3) % 3]);
      F.tri(A[k], B[k + 1], B[k], ROCK_PLAIN[Math.floor(rand2(n + k, 9) * 3) % 3]);
    }
  }
}

// A spot on the path strip BETWEEN the path's points (f = 12.5 is halfway from point 12 to 13),
// `lat` units sideways, lifted by `lift`. ox, oz = where the piece being built is in the world.
function stripSpot(f, lat, ox, oz, lift) {
  const n = Math.max(0, Math.min(P3.N - 1, Math.floor(f))), t = f - n;
  const c = P3.cos[n] + (P3.cos[n + 1] - P3.cos[n]) * t, s = P3.sin[n] + (P3.sin[n + 1] - P3.sin[n]) * t;
  return [
    P3.x[n] + (P3.x[n + 1] - P3.x[n]) * t - ox + c * lat,
    stripHeight(n, lat) * (1 - t) + stripHeight(n + 1, lat) * t + lift,
    P3.z[n] + (P3.z[n + 1] - P3.z[n]) * t - oz + s * lat,
  ];
}

// A jump: a wedge standing on the path. It starts flat, gets steeper, and ends in a drop
// (the same shape as rampHeightAt in race-track.js, which is what the sleds really ride on).
// Snow ramps have blue and white bands and an orange edge with two marker posts, so you can
// see them coming. The one at the lake is a wooden pier.
function buildRamp(B, ramp, ox, oz) {
  const pier = ramp.kind === "pier";
  const steps = ramp.length * 2, cols = Math.max(2, Math.ceil(ramp.half * 2 * RW3 / 6));
  const lat0 = (ramp.offset - ramp.half) * RW3, lat1 = (ramp.offset + ramp.half) * RW3;
  const high = (i) => ramp.height * U3 * Math.pow(i / steps, 1.6);
  const spot = (i, k, top) => stripSpot(ramp.index + i / 2, lat0 + (lat1 - lat0) * k / cols, ox, oz, top ? high(i) + 0.08 : -0.4);
  const white = rgb3("#ffffff"), blue = rgb3("#a9d2f3"), orange = rgb3("#f97316"), side = rgb3("#c9dcef");
  const plankA = rgb3("#b98a55"), plankB = rgb3("#9f6f42"), woodSide = rgb3("#6b4423");
  for (let i = 0; i < steps; i++) {
    for (let k = 0; k < cols; k++) {
      let col;
      if (pier) col = i % 2 ? plankA : plankB;
      else if (i >= steps - 3) col = (i + k) % 2 ? orange : white; // the edge you fly off: orange and white squares
      else col = i % 4 < 2 ? white : blue;
      B.quad(spot(i, k, true), spot(i, k + 1, true), spot(i + 1, k + 1, true), spot(i + 1, k, true), col);
    }
    for (const k of [0, cols]) B.quad(spot(i, k, false), spot(i + 1, k, false), spot(i + 1, k, true), spot(i, k, true), pier ? woodSide : side);
  }
  for (let k = 0; k < cols; k++) B.quad(spot(steps, k, false), spot(steps, k + 1, false), spot(steps, k + 1, true), spot(steps, k, true), pier ? woodSide : shade3(side, 0.9));
  // Marker posts at the two corners of the top edge.
  const n = Math.min(P3.N, ramp.index + ramp.length);
  for (const k of [0, cols]) {
    const p = spot(steps, k, true);
    B.place(p[0], p[1], p[2], -P3.heading[n], 1);
    B.box(0, 2.0, 0, 0.4, 4.0, 0.4, pier ? woodSide : COL.dark);
    B.box(0, 4.6, 0, 0.7, 1.2, 0.7, pier ? rgb3("#0e7490") : COL.orange);
  }
  B.place(0, 0, 0, 0, 1);
}

function updatePath(index, ahead, x, z) {
  const w3 = world3d;
  // The pieces of path to draw: the one I am on and everything ahead of it as far as I can see…
  const from = Math.floor(Math.max(0, index - 50) / PATH_PIECE), to = Math.floor(Math.min(P3.N - 1, index + ahead) / PATH_PIECE);
  const wanted = new Set();
  for (let piece = from; piece <= to; piece++) wanted.add(piece);
  // …AND every other piece that passes close by, however far along the path it is: the
  // stretch above or below me on a zigzag, the one I just left behind a hairpin, a bridge overhead.
  const close = RACE.nearView * RACE.nearView;
  for (const i of pathPointsNear(x, z)) {
    const dx = P3.x[i] - x, dz = P3.z[i] - z;
    if (dx * dx + dz * dz < close) wanted.add(Math.floor(i / PATH_PIECE));
  }
  for (const c of TRACK.crossings) {
    const dx = P3.x[c.upper] - x, dz = P3.z[c.upper] - z;
    if (dx * dx + dz * dz < close * 2.2) for (let n = c.bridge[0] - 30; n <= c.bridge[1] + 30; n += 10) wanted.add(Math.floor(n / PATH_PIECE));
  }
  for (const piece of wanted) {
    if (w3.pathChunks.has(piece)) continue;
    const group = buildPathPiece(piece);
    w3.pathChunks.set(piece, group);
    if (group) w3.scene.add(group);
  }
  for (const [piece, group] of w3.pathChunks) {
    if (wanted.has(piece) || (piece >= from - 1 && piece <= to + 2)) continue;
    if (group) disposeGroup(group);
    w3.pathChunks.delete(piece);
  }
}

// ---------- Gates, banners and the Kinneret sign (things with writing on them) ----------

// A flat board showing a picture we paint ourselves (see-through where nothing is painted).
function pictureBoard(width, height, pxWide, pxTall, paint) {
  const c = document.createElement("canvas");
  c.width = pxWide; c.height = pxTall;
  const g = c.getContext("2d");
  paint(g, pxWide, pxTall);
  const picture = new THREE.CanvasTexture(c);
  picture.generateMipmaps = false;
  picture.minFilter = THREE.LinearFilter;
  const board = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: picture, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }));
  board.userData = { g, picture, pxWide, pxTall };
  return board;
}

// Stand something across the path at point n, facing the sleds coming down.
function standAcross(group, n) {
  group.position.set(P3.x[n], P3.y[n], P3.z[n]);
  group.rotation.y = -P3.heading[n];
  world3d.scene.add(group);
}

// How tall a gate is: the Hebrew answers hang RACE.gateClear above the snow, the beam runs along
// their top edge, and the English sign stands on the beam. (Settings in race-rules.js.)
const GATE_TALL = RACE.gateClear + RACE.gateAnswerTall + 1.6; // the top of the beam

// The picture on a gate: the English word on a white sign on top, a Hebrew answer over each lane.
// (A gate nobody has a question on yet shows "🎁 ?": a right answer gives a gift.
// An answer I already tried and got wrong is grayed out, with a ✗, but its words stay so I can see why.)
function paintGate(g, W, H, info) {
  g.clearRect(0, 0, W, H);
  // (The picture is split like the real board: the sign on top, the answers underneath.)
  const split = H * RACE.gateSignTall / (RACE.gateSignTall + RACE.gateAnswerTall);
  const signH = split - 6, signW = W * 0.44;
  roundedBox(g, (W - signW) / 2, 4, signW, signH - 8, signH * 0.2, "#ffffff", "#1e3a8a", 8);
  drawTextInBox(g, info ? info.english : "🎁 ?", W / 2, signH / 2, signW, signH - 8, 200, "#1e3a8a", PROMPT_RTL);
  const top = split, panelH = H - split - 4, laneW = W / 3;
  for (let lane = 0; lane < 3; lane++) {
    const tried = info && info.wrong && info.wrong[lane];
    roundedBox(g, lane * laneW + 16, top, laneW - 32, panelH, panelH * 0.12, tried ? "#64748b" : LANE_COLORS[lane], "#ffffff", 6);
    drawTextInBox(g, tried ? "✗ " + info.choices[lane] : info ? info.choices[lane] : "?", lane * laneW + laneW / 2, top + panelH / 2, laneW - 40, panelH, 200, tried ? "#cbd5e1" : "#ffffff", ANSWER_RTL); // (a wrong one keeps its words, grayed out: Daniel 2026-12-10)
  }
}

function makeGates() {
  const w3 = world3d;
  w3.gates = [];
  const steel = rgb3("#334155");
  for (const gate of TRACK.gates) {
    // (Every gate spans the whole path.)
    const half = gate.half * RW3, mid = gate.center * RW3;
    const group = new THREE.Group();
    const B = new MeshBuilder();
    for (const t of [-1, -1 / 3, 1 / 3, 1]) B.box(mid + t * half, GATE_TALL / 2, 0, 0.9, GATE_TALL, 0.9, steel);
    B.box(mid, GATE_TALL - 0.8, 0, half * 2 + 0.9, 1.6, 1.1, steel);
    group.add(new THREE.Mesh(B.geometry(), w3.paint));
    // The board: the lane answers hang under the beam, the English sign stands on top of it.
    const boardTall = RACE.gateAnswerTall + RACE.gateSignTall;
    const board = pictureBoard(half * 2, boardTall, 1400, Math.round(296 * boardTall / 14.4), (g, W, H) => paintGate(g, W, H, null));
    board.position.set(mid, RACE.gateClear + boardTall / 2, 0.7);
    group.add(board);
    // A small number tag on the left end of the beam: which gate this is, counted from the start
    // (Daniel 2026-12-16: "number tags numbering the question gates for later in case we ever need
    // to change anything"). Gate 1 is the first one after the start.
    const tag = pictureBoard(3.4, 3.4, 96, 96, (g, W, H) => {
      roundedBox(g, 4, 4, W - 8, H - 8, 18, "#fde047", "#1e293b", 6);
      g.fillStyle = "#1e293b"; g.font = "bold " + (gate.number + 1 > 9 ? 50 : 62) + "px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(String(gate.number + 1), W / 2, H / 2 + 3);
    });
    tag.position.set(mid - half + 2.3, GATE_TALL + 1.9, 0.7);
    group.add(tag);
    standAcross(group, gate.index);
    w3.gates.push({ number: gate.number, index: gate.index, group, board, shown: "" });
  }
}

function makeSigns() {
  const w3 = world3d;
  w3.signs = [];
  // The banners over the start and the finish.
  TRACK.segments.forEach((seg, n) => {
    if (!seg.line) return;
    const half = Math.min(seg.width, 1.3) * RW3 * 1.1, tall = 20; // (on the big snowfield the banner stands in the middle)
    const group = new THREE.Group();
    const B = new MeshBuilder();
    B.box(-half, tall / 2, 0, 0.8, tall, 0.8, rgb3("#475569"));
    B.box(half, tall / 2, 0, 0.8, tall, 0.8, rgb3("#475569"));
    group.add(new THREE.Mesh(B.geometry(), w3.paint));
    const text = seg.line === "start" ? uiDot("MT HERMON RACING", "מֵרוֹץ הַחֶרְמוֹן") : "🏁 " + uiDot("KINNERET", "כִּנֶּרֶת") + " 🏁"; // (uiDot: course.js)
    const board = pictureBoard(half * 2, 4.4, 1200, 100, (g, W, H) => {
      g.fillStyle = seg.line === "start" ? "#1d4ed8" : "#0e7490"; g.fillRect(0, 0, W, H);
      g.fillStyle = "#ffffff"; g.fillRect(0, 6, W, 6); g.fillRect(0, H - 12, W, 6);
      drawTextInBox(g, text, W / 2, H / 2, W, H * 0.8, 400, "#ffffff", COURSE.id === "he" || MATH_HEBREW);
    });
    board.position.set(0, tall - 2.2, 0);
    group.add(board);
    standAcross(group, n);
    w3.signs.push({ index: n, group });
  });
  TRACK.segments.forEach((seg, n) => {
    for (const sprite of seg.sprites) {
      if (sprite.type !== "sign") continue;
      const group = new THREE.Group();
      const board = pictureBoard(13, 10, 390, 300, (g, W, H) => paintSign(g, W, H));
      board.position.set(sprite.offset * RW3, 5, 0);
      group.add(board);
      standAcross(group, n);
      group.position.y = stripHeight(n, sprite.offset * RW3);
      w3.signs.push({ index: n, group });
    }
  });
}

// ---------- The sled, as a 3D model ----------
// The same sled as before: wooden runners with iron strips, a deck of slats, and a rider in
// a wool coat with a knitted kippah, a tallit-striped scarf, tzitzit, and a little Israeli flag.
// (Built in the old drawing's sizes, where the sled is 100 wide, then shrunk to 6 wide.)

// The flag of the language the player learns (Daniel 2026-12-13): he = Israel, es = Spain (like the
// 🇪🇸 in the course picker), de = Germany.
function makeFlagPicture(course) {
  const c = document.createElement("canvas");
  c.width = 96; c.height = 64;
  const g = c.getContext("2d");
  if (course === "es") {
    g.fillStyle = "#c60b1e"; g.fillRect(0, 0, 96, 64);
    g.fillStyle = "#ffc400"; g.fillRect(0, 16, 96, 32);
    return new THREE.CanvasTexture(c);
  }
  if (course === "de") {
    ["#000000", "#dd0000", "#ffce00"].forEach((color, i) => { g.fillStyle = color; g.fillRect(0, i * 22 - 1, 96, 23); });
    return new THREE.CanvasTexture(c);
  }
  if (course === "mh" || course === "me") { // (the math courses: purple, with a π)
    g.fillStyle = "#7c3aed"; g.fillRect(0, 0, 96, 64);
    g.fillStyle = "#ffffff"; g.font = "bold 48px serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("π", 48, 34);
    return new THREE.CanvasTexture(c);
  }
  if (course === "en") { // (the English course: red and white stripes, a blue corner with white dots)
    for (let k = 0; k < 7; k++) { g.fillStyle = k % 2 ? "#ffffff" : "#b22234"; g.fillRect(0, Math.round(k * 64 / 7), 96, 10); }
    g.fillStyle = "#3c3b6e"; g.fillRect(0, 0, 40, 36);
    g.fillStyle = "#ffffff";
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) g.fillRect(5 + i * 9, 5 + j * 10, 3, 3);
    return new THREE.CanvasTexture(c);
  }
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 96, 64);
  g.fillStyle = "#1d4ed8"; g.fillRect(0, 7, 96, 9); g.fillRect(0, 48, 96, 9);
  g.strokeStyle = "#1d4ed8"; g.lineWidth = 3;
  for (const flip of [1, -1]) {
    g.beginPath();
    for (let k = 0; k < 3; k++) {
      const an = -Math.PI / 2 * flip + k * Math.PI * 2 / 3;
      const x = 48 + Math.cos(an) * 12, y = 32 + Math.sin(an) * 12;
      if (k === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.closePath(); g.stroke();
  }
  return new THREE.CanvasTexture(c);
}

// The rider's CLOTHES. look = one of LOOKS in rules.js. "none" = the usual wool coat in the
// sled's color, with a wool scarf. The kippah look adds the tallit-striped scarf and tzitzit.
// Any other look is a whole outfit: its two cloth colors come from LOOKS (cloth, dark), and the
// belt keeps the sled's color, so you can still tell the sleds apart. Returns the colors for
// each part of the rider, and whether the scarf ("wool" or "tallit") and the tzitzit are worn.
function riderOutfit(look, main) {
  const outfit = {
    coat: mix3(main, rgb3("#5b4636"), 0.3), sleeve: mix3(main, rgb3("#2b2118"), 0.5), belt: mix3(main, rgb3("#2b2118"), 0.5),
    hem: mix3(main, rgb3("#2b2118"), 0.5), trousers: rgb3("#374151"), boot: rgb3("#3b2a1c"), mitten: rgb3("#6b4a2e"),
    skin: rgb3("#e8b48f"), hair: rgb3("#3b2414"), scarf: "wool", tzitzit: false,
  };
  const picked = findLook(look);
  if (look === "kippa") return Object.assign(outfit, { scarf: "tallit", tzitzit: true });
  if (!picked || !picked.cloth) return outfit;
  const cloth = rgb3(picked.cloth), dark = rgb3(picked.dark);
  Object.assign(outfit, { coat: cloth, sleeve: dark, hem: dark, belt: main, scarf: false });
  if (look === "tembel") Object.assign(outfit, { coat: dark, sleeve: cloth, hem: dark, trousers: dark, boot: rgb3("#5e3b1c"), mitten: outfit.skin }); // a farmer: denim overalls over a red shirt
  else if (look === "headband") Object.assign(outfit, { trousers: dark, boot: dark, mitten: dark, hair: dark });                   // black from head to toe
  else if (look === "wizard") Object.assign(outfit, { trousers: cloth, boot: rgb3("#3b2a1c"), mitten: outfit.skin });              // a long robe
  else if (look === "bandit") Object.assign(outfit, { trousers: rgb3("#2e2a22"), boot: rgb3("#4a3626"), mitten: dark });           // a rough tunic, wrapped hands
  return outfit;
}

// What goes on the rider's head and shoulders. look = one of LOOKS in rules.js ("none" = a
// knitted wool hat with a pom-pom, in the sled's color). The head is a ball about 12 across at
// (0, 69.5, 46); the face looks toward plus z; the top of the hair is at about y = 84; the
// shoulders are at about y = 52.
function riderLook(B, look, main, white) {
  const gold = rgb3("#f5c518");
  const picked = findLook(look), cloth = picked && picked.cloth ? rgb3(picked.cloth) : main, dark = picked && picked.dark ? rgb3(picked.dark) : main;
  if (look === "kippa") {
    // A knitted kippah: white, with a band in the sled's color round its edge and a pattern of little dots.
    B.ball(0, 82.6, 41, 10, 3.9, 10, white, 6, 14);
    B.pipe([0, 80.8, 41], 10.5, [0, 82.4, 41], 10.1, main, false, 14);
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * Math.PI * 2;
      B.ball(Math.sin(a) * 6.4, 84.6, 41 + Math.cos(a) * 6.4, 1.2, 0.8, 1.2, main, 4, 6);
    }
  } else if (look === "tembel") {
    // A farmer. A wide straw hat with a red band, a shirt collar, and the buttons of the overalls.
    const straw = rgb3("#e9c46a"), strawDark = rgb3("#c9a24a");
    B.ball(0, 80.2, 43, 21, 1.6, 20, straw, 5, 16);
    B.pipe([0, 80.5, 43], 11.6, [0, 89.5, 42.5], 10.2, straw, false, 14);
    B.ball(0, 89.5, 42.5, 10.2, 2.4, 10.2, strawDark, 5, 14);
    B.pipe([0, 81.2, 43], 11.9, [0, 83.8, 43], 11.5, cloth, false, 14);
    B.pipe([0, 53, 43], 14.6, [0, 57.5, 43.3], 12.6, cloth, false, 14);
    for (const s of [-1, 1]) {
      B.pipe([s * 9, 51, 54], 2.2, [s * 9, 37, 62], 2.2, dark, false, 6); // a strap of the overalls
      B.ball(s * 9, 45.5, 58.6, 1.9, 1.9, 1.2, gold, 5, 8);               // …and its button
    }
  } else if (look === "headband") {
    // A ninja. A black hood over the whole head and a mask over the nose and mouth: only a
    // strip round the eyes shows. A white band round the forehead, with two tails flying behind.
    B.ball(0, 74.6, 43.4, 13.2, 10.2, 13.4, dark, 8, 14);
    B.ball(0, 62.6, 46.6, 12.5, 6.6, 13.7, dark, 6, 14);
    B.pipe([0, 52.5, 43], 14.5, [0, 60, 43.5], 12.8, dark, false, 14);
    B.pipe([0, 74.6, 44.4], 13.9, [0, 77.8, 44], 13.7, white, false, 14);
    B.ball(0, 76, 30.3, 2.4, 2.4, 2.4, white, 5, 8);
    B.quad([-1.5, 77, 30], [1.5, 77, 30], [-3, 71, 14], [-7, 72, 15], white);
    B.quad([-1.5, 75, 30], [1.5, 75, 30], [8, 66, 17], [4, 65, 18], rgb3("#cbd5e1"));
  } else if (look === "wizard") {
    // A wizard. The hat: a round brim and a tall point that leans back, with a gold band and
    // a star. A long white beard, and a wide collar on the robe. (His birds: makeSled.)
    B.ball(0, 80.2, 43, 19, 1.7, 19, dark, 5, 16);
    B.pipe([0, 80.5, 43], 11.2, [0, 98, 39], 5.4, cloth, false, 14);
    B.pipe([0, 98, 39], 5.4, [0, 114, 33], 0.5, cloth, true, 12);
    B.pipe([0, 81, 43], 11.5, [0, 83.4, 42.6], 10.9, gold, false, 14);
    B.ball(0, 91, 49.4, 2.4, 2.4, 1.2, gold, 5, 8);
    B.ball(0, 62.5, 54.5, 8.6, 6, 5, white, 6, 10);
    B.pipe([0, 60, 56.5], 6.4, [0, 44, 59], 0.6, white, true, 8);
    B.pipe([0, 51.5, 42.5], 19, [0, 57, 43], 13.4, dark, false, 14);
  } else if (look === "bandit") {
    // The archer. A cloth hood over the head (its point hangs down behind), the face deep
    // inside it, a scarf pulled up over the nose, and the cape of the hood over the shoulders.
    const scarf = rgb3("#8f3b1e");
    B.ball(0, 72.4, 40.2, 14.6, 14.4, 14, dark, 8, 14);
    B.pipe([0, 80, 49], 13.2, [0, 78.5, 53.5], 11.6, dark, false, 14);   // the rim of the hood, jutting out over the forehead
    B.pipe([0, 83.5, 33], 6.4, [0, 76, 21], 0.6, dark, true, 8);         // its point, hanging down behind
    B.ball(0, 63.4, 47, 12.4, 6.4, 13.6, scarf, 6, 14);
    B.pipe([0, 50, 42.5], 20.5, [0, 57, 43], 15.4, dark, false, 14);     // the cape over the shoulders
    B.pipe([0, 57, 43], 15.4, [0, 61.5, 43.4], 13.2, dark, false, 14);
    B.quad([-12, 55, 30], [12, 55, 30], [9, 40, 22], [-9, 40, 22], dark); // …and down the back
  } else {
    // A knitted wool hat in the sled's color: a folded-up rim and a white pom-pom on top.
    B.ball(0, 76.5, 42.5, 13.5, 11, 13.3, main, 7, 14);
    B.pipe([0, 71.5, 43.2], 13.9, [0, 76, 43], 13.7, mix3(main, white, 0.25), false, 14);
    B.ball(0, 88.5, 41.5, 4.2, 4.2, 4.2, white, 6, 10);
  }
}

// How the rider sits on each ride (in the old drawing's sizes): `lift` = how much higher than
// on a sled, and where the knees, the ankles, the boots, the elbows and the hands go (for the
// right side; the left side is the same, mirrored).
const RIDER_POSE = {
  sled:    { lift: 0,  knee: [14, 34, 78], ankle: [16, 26, 102], boot: [16, 25, 108], elbow: [30, 42, 53], hand: [23, 33.5, 64] },
  tractor: { lift: 16, knee: [17, 31, 70], ankle: [18, 12, 76],  boot: [18, 9, 81],   elbow: [25, 38, 56], hand: [9.5, 36, 69] },
  horse:   { lift: 52, knee: [24, 12, 58], ankle: [25, -10, 55], boot: [25, -12, 59], elbow: [20, 38, 58], hand: [8, 31, 72] },
  tube:    { lift: 0,  knee: [15, 40, 80], ankle: [17, 31, 101], boot: [17, 29, 107], elbow: [33, 38, 40], hand: [37, 28, 50] },
  bobsled: { lift: 0,  knee: [14, 25, 76], ankle: [15, 15, 98], boot: [15, 13, 104], elbow: [29, 42, 52], hand: [24, 38, 63] },
  snowmobile: { lift: 12, knee: [17, 30, 70], ankle: [20, 10, 74], boot: [20, 8, 80], elbow: [27, 40, 62], hand: [21, 40, 79] },
  // STANDING up (Daniel 2026-12-10): knees bent, feet on the skis, a ski pole in each hand.
  skis:    { lift: 20, knee: [11, 12, 58], ankle: [11, -6, 50], boot: [11, -9, 55], elbow: [27, 38, 58], hand: [26, 31, 70] },
  // On a snowboard the rider stands SIDEWAYS (turn), feet apart along the board, arms out for balance.
  // (x, z = where the rider stands, so the turned rider is still in the middle of the board.)
  snowboard: { lift: 20, knee: [16, 12, 52], ankle: [18, -6, 46], boot: [18, -9, 47], elbow: [34, 46, 46], hand: [46, 42, 50], turn: Math.PI / 2, x: 46 * 0.06, z: -60 * 0.06 },
};
// Skis and a snowboard lean over INTO a turn, much more than a sled tips (poseSled). How far: (radians at full steer)
const RIDE_LEAN = { skis: 0.42, snowboard: 0.38 };

// A sled, or (with the tractor mount) a little TRACTOR, or (with the horse mount) a little HORSE.
// Each one comes with its rider in the clothes of their look. look = like "wizard" or "wizard+horse"
// (rules.js: findLook). scene = where to put it (the race's world, or a picture in the shop).
// opts.empty = no rider on it (a vehicle parked on the farm: farm.js).
function makeSled(color, look, scene, opts) {
  const empty = Boolean(opts && opts.empty);
  const w3 = world3d;
  sledPaints();
  const B = new MeshBuilder();
  B.smooth = true;         // round shapes with smooth light (balls and pipes), not carved blocks
  B.flip = true;           // (the old sizes count "forward" as plus; in the 3D world forward is minus z)
  B.place(0, 0, 0, 0, 0.06);
  const main = rgb3(color);
  const dress = look; // (the whole thing, like "wizard+horse": the sled remembers it, to see when it changes)
  const picked = findLook(dress), ride = (picked && picked.ride) || "sled";
  look = picked ? picked.id : "none"; // (just the outfit, like "wizard")
  const pose = RIDER_POSE[ride];
  const wear = riderOutfit(look, main); // (the colors of the clothes: the usual coat, or the outfit this player picked)
  const white = rgb3("#f8fafc"), blue = rgb3("#1d4ed8"), skin = wear.skin, hair = wear.hair;
  const coat = wear.coat, coatDark = wear.sleeve, trousers = wear.trousers, boot = wear.boot, mitten = wear.mitten;
  const sled = new THREE.Group();
  sled.rotation.order = "YXZ";
  const u = { color, look: dress, ride, wheels: [], legs: [], birds: [], travel: 0, tall: 7.4 + pose.lift * 0.06 };
  // A part that moves on its own (a wheel, a leg): built round (0, 0, 0), then put at `at`.
  // (size, back: for the horse, which is built bigger: see buildHorse.)
  const part = (at, build, size, back) => {
    const k = 0.06 * (size || 1);
    const P = new MeshBuilder();
    P.smooth = true; P.flip = true;
    P.place(0, 0, 0, 0, k);
    build(P);
    const mesh = new THREE.Mesh(P.smoothGeometry(), w3.smoothPaint);
    mesh.position.set(at[0] * k, at[1] * k, -at[2] * k + (back || 0));
    sled.add(mesh);
    return mesh;
  };
  let flagAt = null, hands = null;
  if (ride === "tractor") flagAt = buildTractor(B, main, part, u);
  else if (ride === "horse") hands = buildHorse(B, main, part, u);
  else if (ride === "tube") flagAt = buildTube(B, main);
  else if (ride === "bobsled") flagAt = buildBobsled(B, main);
  else if (ride === "skis") {
    // (Two separate skis, each with its boot, so they can turn under the rider: buildOneSki.)
    u.skis = [-1, 1].map((s) => part([s * 11, 0, SKI_AT], (P) => buildOneSki(P, main,
      empty ? null : { y: pose.boot[1] + pose.lift, z: pose.boot[2], color: wear.boot })));
  }
  else if (ride === "snowboard") buildSnowboard(B, main);
  else if (ride === "snowmobile") flagAt = buildSnowmobile(B, main);
  else flagAt = buildSledBody(B, main);
  u.lean = RIDE_LEAN[ride] || 0;
  if (!empty) { // (the rider: not on an empty, parked vehicle)
  // The rider, sitting `lift` higher than on a sled (or standing, turned sideways on a snowboard).
  B.place(pose.x || 0, pose.lift * 0.06, pose.z || 0, pose.turn || 0, 0.06);
  for (const s of [-1, 1]) {
    // Legs: thigh, a round knee, shin, a rounded boot.
    const hip = [s * 10, 27, 46], knee = [s * pose.knee[0], pose.knee[1], pose.knee[2]], ankle = [s * pose.ankle[0], pose.ankle[1], pose.ankle[2]];
    B.pipe(hip, 7.2, knee, 6.2, trousers);
    B.ball(knee[0], knee[1], knee[2], 6.3, 6.3, 6.3, trousers, 6, 12);
    B.pipe(knee, 6.2, ankle, 5.2, trousers);
    if (ride !== "skis") B.ball(s * pose.boot[0], pose.boot[1], pose.boot[2], 6, 6, 9.5, boot, 6, 12); // (on skis the boot is part of the ski)
    // Arms out to the rope (or the steering wheel, or the reins): a round shoulder, upper arm, elbow, forearm, a mitten.
    const shoulder = [s * 19, 51, 43], elbow = [s * pose.elbow[0], pose.elbow[1], pose.elbow[2]], hand = [s * pose.hand[0], pose.hand[1], pose.hand[2]];
    B.ball(shoulder[0], shoulder[1], shoulder[2], 6.6, 6.6, 6.6, coat, 6, 12);
    B.pipe(shoulder, 5.6, elbow, 5, coatDark);
    B.ball(elbow[0], elbow[1], elbow[2], 5.1, 5.1, 5.1, coatDark, 6, 12);
    B.pipe(elbow, 5, hand, 4.4, coatDark);
    B.ball(hand[0], hand[1] - 0.5, hand[2] + 1.5, 5.4, 5, 5.6, mitten, 6, 12);
    // Tzitzit: white strings hanging at both sides. (With the kippah look.)
    for (let k = 0; k < (wear.tzitzit ? 3 : 0); k++) B.pipe([s * (21 + k * 2), 27, 36 - k * 3], 0.8, [s * (26 + k * 2.5), 9, 30 - k * 4], 0.6, white, false, 5);
  }
  // The body: a soft wool coat, rounded at the bottom and at the shoulders, with a belt.
  B.ball(0, 23, 40, 21.5, 7, 19, wear.hem, 6, 14);
  B.pipe([0, 21, 40], 21.5, [0, 34, 41], 22.5, coat, false, 14);
  B.pipe([0, 34, 41], 22.5, [0, 50, 42.5], 17, coat, false, 14);
  B.ball(0, 49.5, 42.5, 17.2, 8.5, 15, coat, 6, 14);
  B.pipe([0, 29.8, 40.7], 23.2, [0, 33.6, 41], 23.2, wear.belt, false, 14);
  // (A long robe or tunic also covers the lap.)
  if (look === "wizard" || look === "bandit") B.ball(0, 27, 52, 21, 8.5, 22, coat, 6, 14);
  // The scarf: wool in the sled's color, or white with blue stripes like a tallit. (An outfit has its own collar instead.)
  if (wear.scarf) {
    const cloth = wear.scarf === "tallit" ? white : mix3(main, white, 0.25), stripe = wear.scarf === "tallit" ? blue : mix3(main, rgb3("#2b2118"), 0.35);
    B.pipe([0, 53.5, 43], 13.6, [0, 60, 43.5], 12.4, cloth, false, 14);
    B.ball(0, 60, 43.5, 12.4, 2.4, 12.4, cloth, 5, 14);
    B.pipe([0, 55.2, 43], 13.8, [0, 56.5, 43], 13.6, stripe, false, 14);
    B.pipe([0, 57.9, 43.3], 13.3, [0, 59.1, 43.4], 13.1, stripe, false, 14);
    B.quad([4, 58, 31], [13, 58, 31], [20, 50, 10], [11, 49, 12], cloth);  // its end, flying out behind
    B.quad([10.2, 50.6, 14], [19.2, 51.4, 12.4], [18.4, 52.6, 15], [9.6, 51.6, 16.6], stripe);
  }
  // Head: a round face, dark hair over the top and the back, ears, a little nose.
  B.ball(0, 69.5, 46, 11.6, 12.2, 11.6, skin, 8, 14);
  B.ball(0, 71.5, 41.5, 12.8, 12.6, 12.4, hair, 8, 14);
  for (const s of [-1, 1]) B.ball(s * 12.2, 68.5, 45, 2.4, 3.8, 2.8, skin, 5, 8);
  B.ball(0, 67.5, 57.5, 2.2, 2.4, 2.4, skin, 5, 8);
  // On the head and shoulders: a wool hat, or what goes with the outfit this player picked (a kippah, a hood, a hat, a beard…).
  riderLook(B, look, main, white);
  } // (end of the rider)
  // The horse's reins, from the rider's hands to its mouth.
  B.place(0, 0, 0, 0, 0.06);
  if (hands && !empty) for (const s of [-1, 1]) B.pipe([s * pose.hand[0], pose.hand[1] + pose.lift, pose.hand[2] + 2], 0.9, [s * 7, hands[1], hands[2]], 0.9, rgb3("#3b2414"), false, 5);
  // The skier's two poles, from the mittens down to the snow behind, with a little ring near the tip.
  if (ride === "skis" && !empty) {
    for (const s of [-1, 1]) {
      const top = [s * pose.hand[0], pose.hand[1] + pose.lift + 6, pose.hand[2] + 1], tip = [s * 31, 1, 22];
      B.pipe(top, 1, tip, 0.7, rgb3("#94a3b8"), true, 6);
      B.ball(s * 30.6, 6, 26, 3.4, 0.8, 3.4, rgb3("#1f2328"), 4, 10);
    }
  }
  if (flagAt) B.pipe([flagAt[0], flagAt[1], flagAt[2]], 1.2, [flagAt[0], flagAt[1] + 49, flagAt[2]], 1.2, rgb3("#6b4423"), true, 6); // the flag's stick
  u.body = new THREE.Mesh(B.smoothGeometry(), w3.smoothPaint); // (the horse's body bobs up and down as it gallops: animateSled)
  if (ride === "skis") {
    // (On skis the rider turns round their own middle, a little less than the skis: SKI_TWIST, poseSled.)
    const middle = 46 * 0.06;
    u.bodyPivot = new THREE.Group();
    u.bodyPivot.position.set(0, 0, -middle);
    u.body.position.set(0, 0, middle);
    u.bodyPivot.add(u.body);
    sled.add(u.bodyPivot);
  } else sled.add(u.body);
  // The flag itself: a little picture that waves. (The horse has none.)
  // (Whose language: the "@es" at the end of the look (looks.js myLook). None, like a bot or a parked one: my own course.)
  const flagCourse = (/@([a-z]{2})$/.exec(dress || "") || [])[1] || COURSE.id;
  if (!w3.flagPictures) w3.flagPictures = {};
  if (!w3.flagPictures[flagCourse]) w3.flagPictures[flagCourse] = makeFlagPicture(flagCourse);
  const flagHolder = new THREE.Group();
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.0), new THREE.MeshBasicMaterial({ map: w3.flagPictures[flagCourse], side: THREE.DoubleSide }));
  flag.position.set(-0.75, 0, 0);
  flagHolder.add(flag);
  if (flagAt) flagHolder.position.set(flagAt[0] * 0.06, (flagAt[1] + 43) * 0.06, -flagAt[2] * 0.06);
  flagHolder.visible = Boolean(flagAt);
  sled.add(flagHolder);
  // The wizard's two little birds, flying round his head (animateSled moves them).
  if (look === "wizard") {
    if (!w3.wizardBirdShapes) {
      w3.wizardBirdShapes = [
        birdShapes({ size: 0.3, body: "#60a5fa", belly: "#dbeafe", head: "#2563eb", beak: "#f59e0b", wing: "#3b82f6", tip: "#1e3a8a", eye: "#111827", feet: "#f59e0b" }),
        birdShapes({ size: 0.3, body: "#fde68a", belly: "#fef9c3", head: "#f59e0b", beak: "#ea580c", wing: "#facc15", tip: "#a16207", eye: "#111827", feet: "#ea580c" }),
      ];
    }
    for (const shapes of w3.wizardBirdShapes) {
      const bird = makeBird(shapes);
      bird.traverse((o) => { o.userData.shared = true; }); // (its shapes are shared: never thrown away with the sled)
      sled.add(bird);
      u.birds.push(bird);
    }
  }
  // My pet (rules.js PETS), running, sliding or flying along beside me (animateSled moves it).
  u.pets = picked && picked.pets ? picked.pets.map((id, slot) => makePet(id, sled, slot)).filter(Boolean) : [];
  // A soft shadow under it.
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(ride === "horse" ? 4.6 : ride === "skis" || ride === "snowboard" ? 3.6 : 6.6, 10), w3.shadowPaint);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, 0.1, -4.4);
  sled.add(shadow);
  u.flagHolder = flagHolder; u.shadow = shadow;
  sled.userData = u;
  animateSled(sled, 0, 0, 0, 0);
  (scene || w3.scene).add(sled);
  return sled;
}

// The paints a sled needs (made here too, so the "My look" picker can draw one before any race).
function sledPaints() {
  const w3 = world3d;
  if (!w3.smoothPaint) w3.smoothPaint = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  if (!w3.shadowPaint) w3.shadowPaint = new THREE.MeshBasicMaterial({ color: 0x20324f, transparent: true, opacity: 0.2, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
}

// The sled itself: wooden runners with iron strips, a deck of slats, the steering rope.
// Returns where the flag's stick stands.
function buildSledBody(B, main) {
  const iron = rgb3("#3a3f44"), wood = rgb3("#8a5a2b"), woodDark = rgb3("#6b4423"), rope = rgb3("#d6c08a");
  // Runners: round wooden rails with an iron strip underneath, curling up and back at the front.
  for (const s of [-1, 1]) {
    const x = s * 40;
    B.pipe([x, 2.4, -4], 2.3, [x, 2.4, 122], 2.3, iron, true, 8);
    B.pipe([x, 5.6, -4], 3.3, [x, 5.6, 122], 3.3, wood, false, 10);
    B.ball(x, 5.6, -4, 3.3, 3.3, 3.3, wood, 5, 10);
    // The curl: a row of short pipes round part of a circle, getting thinner toward the tip.
    let last = [x, 5.6, 122], lastR = 3.3;
    for (let k = 1; k <= 7; k++) {
      const an = k / 7 * 3.5, r = 3.3 - k * 0.16;
      const next = [x, 17.6 - 12 * Math.cos(an), 122 + 12 * Math.sin(an)];
      B.pipe(last, lastR, next, r, wood, false, 10);
      B.ball(next[0], next[1], next[2], r, r, r, wood, 5, 10);
      last = next; lastR = r;
    }
    // Posts holding the deck up, and a round rail along each side of the deck.
    for (const z of [8, 60, 112]) B.pipe([x, 6, z], 2.4, [x, 17.5, z], 2.4, woodDark, false, 8);
    B.pipe([s * 45, 18.6, 2], 2.6, [s * 45, 18.6, 124], 2.6, wood, false, 10);
    B.ball(s * 45, 18.6, 2, 2.6, 2.6, 2.6, wood, 5, 10);
    B.ball(s * 45, 18.6, 124, 2.6, 2.6, 2.6, wood, 5, 10);
    // The steering rope, from the front curl back to the rider's hands.
    B.pipe(last, 1, [s * 30, 25, 92], 1, rope, false, 6);
    B.pipe([s * 30, 25, 92], 1, [s * 23, 33, 64], 1, rope, false, 6);
  }
  // The deck: wooden slats, with a round bar across the front and the back.
  ["#b98a55", "#a8784a", "#c29462", "#9f6f42", "#b3834f", "#a77649"].forEach((c, i) => B.box(0, 18.3, 12.5 + i * 21, 88, 2.6, 18, rgb3(c)));
  B.pipe([-45, 18.6, 124], 2.4, [45, 18.6, 124], 2.4, wood, false, 10);
  B.pipe([-45, 18.6, 2], 2.4, [45, 18.6, 2], 2.4, wood, false, 10);
  return [-38, 19, 2];
}

// The SNOW TUBE: a big blown-up ring in the sled's color, with a shiny stripe and two handles.
// The rider sits down in the hole, legs over the front. Returns where the flag's stick stands.
function buildTube(B, main) {
  const light = mix3(main, rgb3("#ffffff"), 0.45), handle = rgb3("#1f2328");
  const cx = 0, cy = 13, cz = 48, R = 40, r = 13, n = 22;
  const at = (k, rr, dy) => { const a = k / n * Math.PI * 2; return [cx + Math.cos(a) * rr, cy + (dy || 0), cz + Math.sin(a) * rr]; };
  for (let k = 0; k < n; k++) {
    B.pipe(at(k, R), r, at(k + 1, R), r, main, false, 12);
    B.ball(...at(k, R), r, r, r, main, 6, 12); // (round joins, so the ring looks smooth)
    B.pipe(at(k, R, r * 0.82), 2.2, at(k + 1, R, r * 0.82), 2.2, light, false, 6); // the shiny stripe on top
  }
  // The handles: a loop of strap on each side.
  for (const s of [-1, 1]) {
    B.pipe([s * 36, 27, 44], 1.4, [s * 40, 31, 50], 1.4, handle, false, 6);
    B.pipe([s * 40, 31, 50], 1.4, [s * 36, 27, 56], 1.4, handle, false, 6);
  }
  return [-30, 24, 16];
}

// The BOBSLED: a long, smooth racing shell in the sled's color, with a white number disc on each
// side, a pointed nose and iron runners. The rider sits low inside it. Returns where the flag's stick stands.
function buildBobsled(B, main) {
  const white = rgb3("#f8fafc"), iron = rgb3("#3a3f44"), dark = mix3(main, rgb3("#111827"), 0.45);
  // Runners and the struts holding the shell up.
  for (const s of [-1, 1]) {
    B.pipe([s * 22, 2.4, -6], 2.2, [s * 22, 2.4, 128], 2.2, iron, true, 8);
    for (const z of [10, 110]) B.pipe([s * 22, 3, z], 2, [s * 21, 11, z], 2, iron, false, 6);
  }
  // The shell: a long round body, with the nose pointing forward and a dark rim round the seat.
  B.ball(0, 22, 62, 35, 18, 76, main, 10, 18);
  B.ball(0, 19, 126, 20, 12, 22, main, 8, 14);
  B.pipe([0, 20, 140], 8, [0, 17, 150], 2, dark, true, 10);
  B.pipe([-24, 37, 30], 2.4, [24, 37, 30], 2.4, dark, false, 8);
  // The number discs, and a stripe down the middle of the nose.
  for (const s of [-1, 1]) B.ball(s * 33.5, 23, 76, 2, 9, 9, white, 5, 12);
  B.pipe([0, 39.5, 70], 2.2, [0, 31, 130], 1.6, white, true, 6);
  return [-20, 26, 4];
}

// SKIS: two long thin skis in the sled's color, their tips curling up in front, a binding under each boot.
// (The rider stands on them: RIDER_POSE.skis. No flag.)
// Each ski is its own piece, built round its binding (SKI_AT), so it can turn under the boot:
// the skis turn into a bend MORE than the rider does (SKI_TWIST, poseSled). Daniel 2026-12-13.
// boot = the boot's colors and place (null on an empty, parked pair of skis).
const SKI_AT = 54; // (where the binding is, from the back: the skis turn round this spot)
function buildOneSki(B, main, boot) {
  const dark = mix3(main, rgb3("#111827"), 0.45), white = rgb3("#f8fafc"), iron = rgb3("#3a3f44");
  const z = (n) => n - SKI_AT;
  B.box(0, 2.6, z(52), 8, 2.2, 136, main);                // the ski
  B.box(0, 3.9, z(52), 2, 0.6, 120, white);               // a white stripe down it
  B.box(0, 1.3, z(52), 8.4, 0.6, 136, dark);              // its dark edge underneath
  // The tip curling up in front, and the tail turned up a little at the back.
  B.quad([-4, 3.7, z(120)], [4, 3.7, z(120)], [4, 10, z(134)], [-4, 10, z(134)], main);
  B.quad([-4, 1.5, z(120)], [-4, 9, z(135)], [4, 9, z(135)], [4, 1.5, z(120)], dark);
  B.quad([-4, 3.7, z(-16)], [-4, 6, z(-22)], [4, 6, z(-22)], [4, 3.7, z(-16)], main);
  B.box(0, 5.5, 0, 9, 3.5, 18, iron);                     // the binding
  if (boot) B.ball(0, boot.y, z(boot.z), 6, 6, 9.5, boot.color, 6, 12); // the boot on it (it turns with the ski)
}
// How far the skis turn MORE than the rider at full steer, and how far the rider's body turns
// back the other way (so the body turns less than the skis). Radians.
const SKI_TWIST = { feet: 0.45, body: 0.25 };
// (For poseSled: turning each ski round itself, and how far a ski is from the middle, in the 3D world.)
const SKI_Q = typeof THREE === "undefined" ? [] : [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()];
const SKI_AXIS_Y = typeof THREE === "undefined" ? null : new THREE.Vector3(0, 1, 0), SKI_AXIS_Z = typeof THREE === "undefined" ? null : new THREE.Vector3(0, 0, 1);
const SKI_HALF_GAP = 11 * 0.06;

// A SNOWBOARD: one wide board in the sled's color, rounded at both ends, with two bindings.
// (The rider stands on it SIDEWAYS: RIDER_POSE.snowboard. No flag.)
function buildSnowboard(B, main) {
  const dark = mix3(main, rgb3("#111827"), 0.45), white = rgb3("#f8fafc"), iron = rgb3("#3a3f44");
  B.box(0, 2.8, 60, 26, 2.6, 70, main);
  B.box(0, 1.4, 60, 26.6, 0.8, 70, dark);
  for (const end of [-1, 1]) {
    // The rounded nose and tail, turned up a little.
    B.ball(0, 3.6, 60 + end * 35, 13, 2.2, 10, main, 4, 14);
    B.box(0, 4.3, 60 + end * 22, 26.2, 0.5, 3, white); // a stripe across near each end
    B.box(0, 5.5, 60 + end * 18, 16, 3.5, 11, iron);    // a binding under each boot
  }
}

// A SNOWMOBILE in the sled's color: two skis in front, a rubber track underneath at the back,
// a rounded hood with a windshield and a headlight, a long seat and handlebars.
// Returns where the flag's stick stands.
function buildSnowmobile(B, main) {
  const dark = mix3(main, rgb3("#111827"), 0.45), black = rgb3("#1f2328"), iron = rgb3("#3a3f44"), glass = rgb3("#a5d8f3");
  // The front skis on their struts.
  for (const s of [-1, 1]) {
    const x = s * 26;
    B.box(x, 2.4, 112, 7, 2, 66, iron);
    B.quad([x - 3.5, 3.4, 145], [x + 3.5, 3.4, 145], [x + 3.5, 10, 154], [x - 3.5, 10, 154], iron);
    B.pipe([x, 3, 112], 2.2, [s * 16, 20, 104], 2.2, black, false, 6);
  }
  // The track: a dark rubber belt round some wheels.
  B.box(0, 12, 38, 30, 20, 76, black);
  for (const z of [6, 30, 54]) for (const s of [-1, 1]) B.ball(s * 15.5, 10, z, 1.5, 7, 7, iron, 5, 10);
  // The body: a long low frame, the side panels, the rounded hood, footboards.
  B.box(0, 25, 62, 38, 10, 110, dark);
  B.ball(0, 30, 112, 25, 15, 40, main, 8, 16);
  B.box(0, 30, 72, 34, 12, 40, main);
  for (const s of [-1, 1]) B.box(s * 25, 19, 66, 14, 3, 46, iron);
  B.ball(0, 32, 150, 6, 4.5, 3, rgb3("#fef9c3"), 5, 10); // the headlight
  // The windshield: a tinted sheet, tipped back.
  B.quad([-17, 42, 98], [17, 42, 98], [14, 60, 88], [-14, 60, 88], glass);
  B.quad([-17, 42, 98], [-14, 60, 88], [14, 60, 88], [17, 42, 98], glass);
  // The seat, and the handlebars on their post.
  B.box(0, 36, 36, 26, 8, 60, black);
  B.pipe([0, 38, 86], 2, [0, 52, 82], 2, iron, false, 6);
  B.pipe([-24, 52, 80], 1.8, [24, 52, 80], 1.8, iron, true, 6);
  for (const s of [-1, 1]) B.pipe([s * 18, 52, 80], 2.4, [s * 25, 52, 80], 2.4, black, true, 6);
  return [-14, 40, 4];
}

// The farmer's little TRACTOR, painted in the sled's color: two big back wheels and two small
// front ones (they turn as it goes: animateSled), a long hood with a grille, lights and a
// chimney, a seat, a footplate and a steering wheel. Returns where the flag's stick stands.
function buildTractor(B, main, part, u) {
  const paint = main, paintDark = mix3(main, rgb3("#111827"), 0.4), metal = rgb3("#4b5563"), black = rgb3("#1f2328");
  const tire = rgb3("#262a30"), hub = rgb3("#facc15"), hubDark = rgb3("#b45309");
  // The body: a frame along the middle, the hood in front, the grille, two headlights, a chimney.
  B.box(0, 27, 66, 28, 14, 96, paintDark);
  B.box(0, 41, 100, 30, 24, 52, paint);
  B.pipe([0, 53, 74], 15, [0, 53, 126], 15, paint, true, 14);           // (the hood's round top)
  B.box(0, 40, 126.5, 26, 22, 2, metal);
  for (let k = -2; k <= 2; k++) B.box(k * 4.6, 40, 127.8, 1.6, 18, 1.2, black); // the grille's bars
  for (const s of [-1, 1]) B.ball(s * 10, 54, 125, 3.6, 3.6, 2.4, rgb3("#fef9c3"), 5, 10);
  B.pipe([9, 62, 110], 2.4, [9, 84, 110], 2.4, black, true, 8);
  B.pipe([9, 84, 110], 2.4, [9, 86, 110], 3.2, black, true, 8);
  // The footplate, the seat and its back, and the steering wheel on its column.
  B.box(0, 20, 72, 60, 3, 30, metal);
  B.box(0, 37, 38, 32, 5, 24, black);
  B.box(0, 51, 25, 30, 24, 4, black);
  B.pipe([0, 30, 34], 3, [0, 35, 34], 3, metal, false, 8);
  B.pipe([0, 56, 82], 1.6, [0, 50, 71], 1.6, metal, false, 6);
  const ring = (a) => [Math.cos(a) * 10, 50 + Math.sin(a) * 10 * 0.55, 70 - Math.sin(a) * 10 * 0.84];
  for (let k = 0; k < 16; k++) B.pipe(ring(k / 16 * Math.PI * 2), 1.3, ring((k + 1) / 16 * Math.PI * 2), 1.3, black, false, 6);
  // Mudguards over the back wheels.
  for (const s of [-1, 1]) {
    for (let k = 0; k < 6; k++) {
      const a0 = 0.15 + k / 6 * (Math.PI - 0.3), a1 = 0.15 + (k + 1) / 6 * (Math.PI - 0.3);
      B.quad([s * 29, 26 + Math.sin(a0) * 31, 22 + Math.cos(a0) * 31], [s * 46, 26 + Math.sin(a0) * 31, 22 + Math.cos(a0) * 31],
        [s * 46, 26 + Math.sin(a1) * 31, 22 + Math.cos(a1) * 31], [s * 29, 26 + Math.sin(a1) * 31, 22 + Math.cos(a1) * 31], paint);
    }
  }
  // The wheels: a fat tire with ridges across it (so you can see it turn), and a yellow hub with bolts.
  const wheel = (r, w) => (P) => {
    P.pipe([-w / 2, 0, 0], r, [w / 2, 0, 0], r, tire, true, 16);
    for (let k = 0; k < 12; k++) {
      const a = k / 12 * Math.PI * 2, y = Math.cos(a) * (r + 0.4), z = Math.sin(a) * (r + 0.4);
      P.pipe([-w / 2 + 1, y, z], r * 0.09, [w / 2 - 1, y, z], r * 0.09, black, true, 6);
    }
    for (const s of [-1, 1]) {
      P.ball(s * w / 2, 0, 0, 1.2, r * 0.55, r * 0.55, hub, 6, 12);
      for (let k = 0; k < 4; k++) {
        const a = k / 4 * Math.PI * 2;
        P.ball(s * (w / 2 + 0.8), Math.cos(a) * r * 0.32, Math.sin(a) * r * 0.32, 1, r * 0.09, r * 0.09, hubDark, 4, 6);
      }
    }
  };
  for (const s of [-1, 1]) {
    u.wheels.push({ mesh: part([s * 37.5, 26, 22], wheel(26, 15)), r: 26 });
    u.wheels.push({ mesh: part([s * 27, 14, 112], wheel(14, 9)), r: 14 });
  }
  // The axles, joining the wheels to the body: a thick housing at the back, a beam at the front.
  B.box(0, 26, 22, 36, 13, 16, paintDark);
  B.pipe([-31, 26, 22], 4.5, [31, 26, 22], 4.5, metal, true, 10);
  B.pipe([-23, 14, 112], 3, [23, 14, 112], 3, metal, true, 8);
  B.box(0, 19, 112, 12, 12, 10, paintDark);
  return [-41, 56, 6];
}

// The archer's little HORSE: brown, with a dark mane and tail, a saddle on a blanket in the
// sled's color, and four legs that trot (animateSled). Returns where the reins meet its mouth.
// (It is built in the same sizes as the sled, then made H times bigger round the rider's seat.)
function buildHorse(B, main, part, u) {
  const H = 1.25, seat = 46, back = seat * (H - 1) * 0.06;
  B.place(0, 0, back, 0, 0.06 * H);
  const coat = rgb3("#8b5a2b"), coatLight = rgb3("#a36b37"), mane = rgb3("#2b1a0e"), hoof = rgb3("#1f2328");
  const leather = rgb3("#5b3417"), black = rgb3("#0b0b0b"), white = rgb3("#f8fafc");
  // The body: a long round barrel, with the chest in front and the rump behind.
  B.ball(0, 45, 54, 16, 15, 36, coat, 8, 16);
  B.ball(0, 47, 84, 15, 15.5, 15, coat, 7, 14);
  B.ball(0, 47, 24, 16.5, 15.5, 17, coat, 7, 14);
  // The neck and the head, held up, with ears, eyes and a pale nose. A mane down the neck.
  B.pipe([0, 52, 86], 11.5, [0, 80, 104], 7.5, coat, false, 14);
  B.ball(0, 84, 110, 7.4, 8, 10.5, coat, 7, 12);
  B.ball(0, 78.5, 121, 5.6, 6, 7.5, coatLight, 6, 12);
  for (const s of [-1, 1]) {
    B.pipe([s * 4, 90, 106], 2.2, [s * 5, 98, 104], 0.3, coat, false, 6);
    B.ball(s * 6.4, 86.5, 113, 1.5, 1.7, 1.5, black, 5, 8);
    B.ball(s * 2.6, 77, 127.5, 1, 1, 0.6, black, 4, 6);
  }
  B.ball(0, 90.5, 109, 1.8, 1.4, 4, white, 5, 8); // a white blaze on its forehead
  for (let k = 0; k <= 6; k++) {
    const t = k / 6;
    B.ball(0, 60 + t * 30, 85 + t * 17, 3.2, 4.4 - t, 5, mane, 5, 8);
  }
  // The tail, swishing down behind.
  B.pipe([0, 56, 10], 3.6, [0, 44, 0], 4.2, mane, false, 8);
  B.pipe([0, 44, 0], 4.2, [0, 22, -4], 1.2, mane, true, 8);
  // The saddle, on a blanket in the sled's color, with stirrups.
  B.ball(0, 59, 48, 18.5, 3.2, 21, main, 6, 14);
  B.ball(0, 61, 46, 15, 3.4, 15, leather, 6, 14);
  B.pipe([0, 62, 60], 4, [0, 67, 62], 2.5, leather, true, 8);
  for (const s of [-1, 1]) B.pipe([s * 17, 58, 50], 0.8, [s * 20, 34, 56], 0.8, leather, false, 5);
  // The legs: each one turns at the top (animateSled swings them back and forth).
  const leg = (P) => {
    P.pipe([0, 0, 0], 5.6, [0, -19, 0.5], 3.6, coat, false, 10);
    P.ball(0, -19, 0.5, 3.7, 3.7, 3.7, coat, 5, 10);
    P.pipe([0, -19, 0.5], 3.3, [0, -34, 0], 2.9, coat, false, 10);
    P.ball(0, -37, 0.8, 3.6, 3, 4.6, hoof, 5, 10);
  };
  for (const [s, z, phase, front] of [[1, 82, Math.PI, true], [-1, 82, Math.PI + 0.5, true], [1, 26, 0, false], [-1, 26, 0.5, false]]) {
    const mesh = part([s * 9, 40, z], leg, H, back);
    u.legs.push({ mesh, phase, front, y: mesh.position.y });
  }
  B.place(0, 0, 0, 0, 0.06);
  return [0, 78 * H, 124 * H - seat * (H - 1)];
}

// The moving parts: the tractor's wheels turn, the horse's legs trot, the wizard's birds fly
// round his head. speed = 0 … 1, dt = the time since the last frame, air = how high it is flying.
// (The wheels turn more slowly than they really would: at full speed, real ones turn so fast
// that on a screen they seem to stand still or go backwards.)
// The HORSE gallops: the faster it goes, the faster its legs move (slow = a gentle trot), and
// with every stride its body and its rider bounce up and rock a little. In a JUMP it tucks its
// front legs up under its chest and stretches its back legs out behind (Daniel 2026-12-09).
function animateSled(sled, time, speed, dt, air) {
  const u = sled.userData;
  u.wheelTurn = (u.wheelTurn || 0) + dt * Math.min(7, speed * RACE.maxSpeed * U3 / 1.56);
  for (const w of u.wheels) w.mesh.rotation.x = -u.wheelTurn * 26 / w.r;
  if (u.legs.length) {
    const pace = Math.min(1.3, speed);
    u.gait = (u.gait || 0) + dt * (pace > 0.02 ? Math.PI * 2 * (0.4 + 2.3 * pace) : 0); // (strides per second: 0.4 + 2.3 × speed)
    const stride = Math.min(1, pace * 2.5);
    const flying = (air || 0) > 30 ? 1 : 0;
    u.jump = (u.jump || 0) + (flying - (u.jump || 0)) * Math.min(1, dt * 10);
    const bob = (1 - Math.cos(u.gait)) * 0.5 * 0.45 * stride * (1 - u.jump);
    u.body.position.y = bob;
    u.body.rotation.x = Math.sin(u.gait) * 0.045 * stride * (1 - u.jump);
    for (const leg of u.legs) {
      const run = Math.sin(u.gait + leg.phase) * 0.65 * stride, tuck = leg.front ? 1.25 : -0.85;
      leg.mesh.rotation.x = run * (1 - u.jump) + tuck * u.jump;
      leg.mesh.position.y = leg.y + bob;
    }
  }
  for (const pet of u.pets) animatePet(pet, time, speed, dt, air);
  u.birds.forEach((bird, k) => {
    const a = time * 1.7 + k * Math.PI, R = 2.5, flap = Math.sin(time * 16 + k * 2);
    bird.position.set(Math.cos(a) * R, 6.8 + Math.sin(time * 2.3 + k) * 0.35 + flap * 0.06, -2.6 + Math.sin(a) * R);
    bird.rotation.set(0, Math.PI - a, 0.35);
    bird.children[1].rotation.z = -flap * 0.7;
    bird.children[2].rotation.z = flap * 0.7;
  });
}

// ---------- Pets (rules.js PETS) ----------
// A pet comes along on the right of its sled: a dog, a fox, an ibex or a unicorn runs (it
// bounds along, faster when the sled is fast), the penguin slides on its belly, wobbling, and
// the parrot and the dragon fly beside the rider's head, flapping. Only for show.
// Each pet's shape is made once and shared by every sled that has one.
const PET_LOOK = {
  // Four-legged runners (quadShape): colors, ears ("flop" or "point"), tail, size.
  dog:     { quad: true, scale: 0.36, body: "#a16207", belly: "#fde68a", snout: "#fde68a", ear: "#713f12", leg: "#a16207", ears: "flop", tail: "wag" },
  fox:     { quad: true, scale: 0.34, body: "#ea580c", belly: "#fff7ed", snout: "#fff7ed", ear: "#7c2d12", leg: "#431407", ears: "point", tail: "bushy" },
  unicorn: { quad: true, scale: 0.4, tall: 2.6, body: "#f8fafc", belly: "#f1f5f9", snout: "#fbcfe8", ear: "#f8fafc", leg: "#f8fafc", ears: "point", tail: "mane", horn: true },
  ibex:    { goat: true, scale: 0.34 },
  penguin: { penguin: true, scale: 0.55 },
  parrot:  { bird: { size: 0.42, body: "#22c55e", belly: "#facc15", head: "#ef4444", beak: "#1f2937", wing: "#3b82f6", tip: "#1e3a8a", eye: "#111827", feet: "#64748b" } },
  dragon:  { dragon: true },
};
// slot = which of my animals this is (0, 1, 2): the first runs on the right of the sled, the
// second on the left, the third behind it (a flying one: over it). (Daniel 2026-12-12: up to 3.)
const PET_SLOTS = [
  { run: [5.0, -4.6], fly: [4.4, 5.6, -3.2] },
  { run: [-5.0, -4.6], fly: [-4.4, 5.6, -3.2] },
  { run: [1.6, 6.2], fly: [0, 7.4, 2.4] },
];
function makePet(id, sled, slot) {
  const w3 = world3d, P = PET_LOOK[id];
  if (!P) return null;
  if (!w3.petShapes) w3.petShapes = {};
  let mesh;
  if (P.bird || P.dragon) {
    if (!w3.petShapes[id]) w3.petShapes[id] = P.dragon ? dragonShapes() : birdShapes(P.bird);
    mesh = makeBird(w3.petShapes[id]);
  } else {
    // (An animal with legs that walk, or a penguin that paddles: makeRig. The ibex and the penguin are the race's own goat and penguin, small.)
    const inner = makeRig(P.goat ? "goat" : P.penguin ? "penguin" : id);
    inner.scale.setScalar(P.scale);
    if (!P.penguin) inner.rotation.y = Math.PI / 2; // (the runners are made facing +x: turn them to face forward, -z)
    mesh = new THREE.Group();
    mesh.add(inner);
  }
  mesh.traverse((o) => { o.userData.shared = true; }); // (its shapes are shared: never thrown away with the sled)
  const fly = Boolean(P.bird || P.dragon);
  const S = PET_SLOTS[slot || 0] || PET_SLOTS[0];
  const pet = { id, mesh, fly, slide: Boolean(P.penguin), rig: fly ? null : mesh.children[0], x: fly ? S.fly[0] : S.run[0], y: fly ? S.fly[1] : 0, z: fly ? S.fly[2] : S.run[1], hop: (slot || 0) * 1.3 };
  mesh.position.set(pet.x, pet.y, pet.z);
  sled.add(mesh);
  return pet;
}
function animatePet(pet, time, speed, dt, air) {
  const m = pet.mesh;
  if (pet.fly) {
    // Flying beside the rider's head: bobbing up and down, wings flapping (the dragon slowly and strongly).
    const dragon = pet.id === "dragon", flap = Math.sin(time * (dragon ? 6 : 13));
    m.position.set(pet.x + Math.sin(time * 0.9) * 0.4, pet.y + Math.sin(time * 2.1) * 0.45, pet.z + Math.cos(time * 0.7) * 0.6);
    m.rotation.set(0, 0, Math.sin(time * 1.3) * 0.15);
    m.children[1].rotation.z = -flap * (dragon ? 0.6 : 0.75);
    m.children[2].rotation.z = flap * (dragon ? 0.6 : 0.75);
  } else if (pet.slide) {
    m.rotation.z = Math.sin(time * 9) * 0.18; // (the penguin wobbles from side to side…
    paddleRig(pet.rig, time, Math.min(1, speed)); // …paddling with its flippers and kicking its feet)
  } else {
    // Running along: its legs trot, and gallop when the sled goes fast (walkRig). Standing still: it stands.
    walkRig(pet.rig, dt, Math.max(0, speed) * 1.6, time, 0);
  }
}

// ---------- Animals with legs that really walk (Daniel 2026-12-21: "give all animals better graphics and walking animations") ----------
// An animal is a RIG: its body, plus separate parts that move on their own: four legs (each swings from its
// hip), a head (it nods, grazes, turns), a tail (it wags), and the penguin's flippers and feet. Every rig is
// built facing +x (like the old goat), standing on y = 0 (the penguin: beak toward -z, lying on its belly).
// Each kind is made once, and every animal of that kind shares its shapes (rigShapes).
// makeRig puts one together; walkRig moves its legs; paddleRig moves a penguin.

// One part of a rig: built round its own joint (a hip, the bottom of the neck, a shoulder) at (0, 0, 0).
function rigPart(build) {
  const B = new MeshBuilder();
  B.smooth = true;
  build(B);
  return B.smoothGeometry();
}

// The shapes of one kind of animal, made once: "goat", "llama", "penguin", or a pet (dog, fox, unicorn).
function rigShapes(kind) {
  const w3 = world3d;
  if (!w3.rigShapes) w3.rigShapes = {};
  if (!w3.rigShapes[kind]) {
    w3.rigShapes[kind] = kind === "goat" ? goatShapes() : kind === "llama" ? llamaShapes() : kind === "penguin" ? penguinShapes() : quadShapes(PET_LOOK[kind]);
  }
  return w3.rigShapes[kind];
}

// A rig to put in the world: a group holding the body and its moving parts (all sharing their shapes).
function makeRig(kind) {
  const w3 = world3d, shapes = rigShapes(kind), group = new THREE.Group();
  sledPaints();
  const holder = new THREE.Group(); // (the body and everything on it bob up and down together as it walks)
  group.add(holder);
  holder.add(new THREE.Mesh(shapes.body, w3.smoothPaint));
  const put = (part) => {
    const mesh = new THREE.Mesh(part.geo, w3.smoothPaint);
    mesh.position.set(part.at[0], part.at[1], part.at[2]);
    holder.add(mesh);
    return mesh;
  };
  const rig = { kind, holder, legs: [], flippers: [], feet: [], gait: Math.random() * 6, nod: 0, wag: shapes.wag || 0 };
  if (shapes.head) rig.head = put(shapes.head);
  if (shapes.tail) rig.tail = put(shapes.tail);
  for (const leg of shapes.legs || []) rig.legs.push({ mesh: put(leg), front: leg.front, side: leg.side });
  for (const part of shapes.flippers || []) rig.flippers.push({ mesh: put(part), side: part.side });
  for (const part of shapes.feet || []) rig.feet.push({ mesh: put(part), side: part.side });
  group.traverse((o) => { o.userData.shared = true; }); // (its shapes are shared: never thrown away with a sled)
  group.userData.rig = rig;
  return group;
}

// Walking: pace = 0 (standing still) … 1 (trotting fast) … more (galloping beside a fast sled).
// A trot: the front leg on one side swings with the back leg on the other side. A gallop (pace over 1.1):
// the two front legs together, then the two back legs, and the whole body bounds.
// nod: the head tips down (minus: grazing, spitting) or up (plus).
function walkRig(group, dt, pace, time, nod) {
  const rig = group.userData.rig;
  if (!rig) return;
  const stride = Math.min(1, pace * 2.5), gallop = smooth3(1.0, 1.4, pace);
  rig.gait += dt * (pace > 0.02 ? Math.PI * 2 * (0.9 + 1.9 * Math.min(pace, 1.6)) : 0);
  const g = rig.gait;
  for (const leg of rig.legs) {
    const trot = (leg.front ? 0 : Math.PI) + (leg.side > 0 ? 0 : Math.PI);
    const run = (leg.front ? 0 : Math.PI * 0.85) + (leg.side > 0 ? 0 : 0.35);
    const phase = trot + (run - trot) * gallop;
    leg.mesh.rotation.z = Math.sin(g + phase) * (0.5 + 0.25 * gallop) * stride;
  }
  rig.holder.position.y = Math.abs(Math.sin(g)) * (0.22 + 0.5 * gallop) * stride;
  rig.holder.rotation.z = Math.cos(g) * 0.1 * gallop * stride; // (rocking nose up, nose down in a gallop)
  rig.nod += ((nod || 0) - rig.nod) * Math.min(1, dt * 6);
  if (rig.head) rig.head.rotation.z = Math.sin(g * 2) * 0.05 * stride + rig.nod;
  if (rig.tail) rig.tail.rotation.y = Math.sin(time * (rig.wag ? 14 : 3)) * (rig.wag ? 0.55 : 0.18);
}

// A PENGUIN sliding on its belly: its flippers paddle and its feet kick. fast = 0 … 1 (dragging a sled: 1).
function paddleRig(group, time, fast) {
  const rig = group.userData.rig;
  if (!rig) return;
  const beat = time * (8 + 10 * fast);
  for (const f of rig.flippers) { f.mesh.rotation.z = f.side * (Math.sin(beat) * (0.35 + 0.3 * fast)); f.mesh.rotation.y = f.side * Math.cos(beat) * 0.25; }
  for (const f of rig.feet) f.mesh.rotation.x = Math.sin(beat * 1.3 + (f.side > 0 ? 0 : Math.PI)) * 0.45;
  if (rig.head) rig.head.rotation.x = Math.sin(beat * 0.5) * 0.08;
}

// A MOUNTAIN GOAT (an ibex), nose toward +x: a sturdy tan body with a darker stripe along its back, a pale
// belly and rump, a dark chest, thin dark legs with split hooves, a beard, golden eyes, and two big ridged
// horns sweeping back over its shoulders.
function goatShapes() {
  const tan = rgb3("#b08a5a"), dark = rgb3("#7a5a3a"), cream = rgb3("#ece1c8"), chest = rgb3("#5b4636"), hoof = rgb3("#1f1a16"), horn = rgb3("#5a524a"), hornHi = rgb3("#8a8076");
  const body = rigPart((B) => {
    B.ball(0, 4.8, 0, 3.6, 2.05, 1.85, tan);                 // its body
    B.ball(-0.1, 6.15, 0, 3.0, 0.75, 0.95, dark);            // the dark stripe along its back
    B.ball(0.2, 3.95, 0, 2.9, 1.2, 1.5, cream);              // its pale belly
    B.ball(-3.05, 5.0, 0, 0.95, 1.35, 1.25, cream);          // its pale rump
    B.ball(2.75, 4.55, 0, 1.25, 1.55, 1.45, chest);          // its dark chest
    B.pipe([2.4, 5.3, 0], 1.3, [3.55, 7.1, 0], 0.98, tan);   // its neck (up to where the head sits)
    B.pipe([2.6, 5.0, 0], 0.9, [3.45, 6.8, 0], 0.7, chest);  // (the dark front of its neck)
  });
  // The head, round the top of its neck.
  const head = rigPart((B) => {
    B.ball(0.95, 0.85, 0, 1.45, 1.0, 0.95, tan);
    B.ball(2.15, 0.45, 0, 0.85, 0.6, 0.62, cream);            // its muzzle
    B.ball(2.8, 0.52, 0, 0.2, 0.18, 0.32, hoof);              // its nose
    B.pipe([1.85, -0.05, 0], 0.32, [1.5, -1.35, 0], 0.04, chest); // its beard
    for (const z of [-1, 1]) {
      B.ball(1.6, 1.3, z * 0.74, 0.22, 0.22, 0.14, rgb3("#d9a440")); // a golden eye…
      B.ball(1.66, 1.3, z * 0.83, 0.14, 0.05, 0.05, hoof);            // …with its long goat's pupil
      B.ball(0.35, 1.05, z * 1.1, 0.62, 0.22, 0.32, tan);             // an ear
      B.ball(0.42, 1.06, z * 1.18, 0.4, 0.12, 0.18, cream);           // (its pale inside)
      // A horn: up, back and down again over the shoulders, getting thinner, with ridges across its front.
      const path = [[0.75, 1.65], [0.55, 2.8], [-0.15, 3.75], [-1.3, 4.1], [-2.3, 3.6], [-2.7, 2.7]];
      for (let k = 0; k < path.length - 1; k++) {
        const r0 = 0.44 - k * 0.075, r1 = 0.44 - (k + 1) * 0.075, z0 = 0.45 + k * 0.13, z1 = 0.45 + (k + 1) * 0.13;
        B.pipe([path[k][0], path[k][1], z * z0], r0, [path[k + 1][0], path[k + 1][1], z * z1], Math.max(0.05, r1), horn);
        for (let t = 0.25; t < 1; t += 0.33) { // (the ridges)
          const x = path[k][0] + (path[k + 1][0] - path[k][0]) * t, y = path[k][1] + (path[k + 1][1] - path[k][1]) * t;
          const r = (r0 + (r1 - r0) * t) * 1.12;
          B.ball(x, y, z * (z0 + (z1 - z0) * t), r, r * 0.45, r, hornHi, 4, 8);
        }
      }
    }
  });
  const tail = rigPart((B) => { B.pipe([0, 0, 0], 0.35, [-0.75, 0.75, 0], 0.12, dark); B.ball(-0.75, 0.8, 0, 0.3, 0.32, 0.25, dark); });
  // A leg, hanging from its hip: the thigh, a knee, the thin lower leg, a split hoof.
  const leg = (front) => rigPart((B) => {
    const knee = front ? [0.15, -1.6, 0] : [-0.35, -1.5, 0];
    B.pipe([0, 0, 0], 0.62, knee, 0.42, front ? tan : tan);
    B.ball(knee[0], knee[1], 0, 0.42, 0.42, 0.42, dark, 5, 8);
    B.pipe(knee, 0.36, [0.08, -3.55, 0], 0.27, dark);
    for (const z of [-1, 1]) B.ball(0.2, -3.78, z * 0.14, 0.28, 0.24, 0.18, hoof, 5, 8);
  });
  const front = leg(true), back = leg(false), legs = [];
  for (const z of [-1, 1]) {
    legs.push({ geo: front, at: [2.3, 4.0, z * 0.95], front: true, side: z });
    legs.push({ geo: back, at: [-2.5, 4.1, z * 0.95], front: false, side: z });
  }
  return { body, head: { geo: head, at: [3.6, 7.2, 0] }, tail: { geo: tail, at: [-3.55, 5.85, 0] }, legs };
}

// A LLAMA, nose toward +x: thick cream wool in fluffy tufts, a bright woven blanket with tassels on its back,
// a long woolly neck, a soft face with big dark eyes, a split lip, and tall curved "banana" ears.
function llamaShapes() {
  const wool = rgb3("#f1e7d6"), wool2 = rgb3("#e3d3bb"), brown = rgb3("#9a6b43"), face = rgb3("#f7efe3"), dark = rgb3("#2a1d14");
  const red = rgb3("#dc2626"), yellow = rgb3("#facc15"), teal = rgb3("#0d9488"), pink = rgb3("#ec4899"), blue = rgb3("#2563eb");
  const body = rigPart((B) => {
    B.ball(0, 6.2, 0, 3.6, 2.25, 2.05, wool);                           // its woolly body
    for (let k = 0; k < 9; k++) {                                       // (tufts of wool all over it)
      const a = k * 2.4, x = -3 + (k % 5) * 1.5, y = 6.2 + Math.sin(a) * 1.4, z = Math.cos(a) * 1.7;
      B.ball(x, y, z, 1.0, 0.9, 0.85, k % 2 ? wool : wool2, 5, 8);
    }
    B.ball(-3.7, 6.9, 0, 0.95, 1.1, 0.85, wool2);                       // its fluffy tail
    // The blanket over its back, in woven stripes, with a fringe of tassels down each side.
    const stripes = [red, yellow, teal, red, pink, blue, red];
    stripes.forEach((col, k) => {
      const x = -1.8 + k * 0.6;
      B.ball(x, 7.55, 0, 0.36, 0.95, 2.25, col, 5, 10);
    });
    for (const z of [-1, 1]) for (let k = 0; k < 5; k++) {
      const x = -1.6 + k * 0.8, col = [yellow, pink, teal, yellow, pink][k];
      B.pipe([x, 7.0, z * 2.05], 0.08, [x, 5.7, z * 2.25], 0.07, col, false, 5);
      B.ball(x, 5.55, z * 2.27, 0.22, 0.28, 0.22, col, 4, 8);
    }
  });
  // The neck and head, round the bottom of its neck (so it can stretch forward and spit).
  const head = rigPart((B) => {
    B.pipe([0, 0, 0], 1.25, [0.85, 3.2, 0], 0.88, wool);                // its long woolly neck
    for (let k = 0; k < 4; k++) B.ball(0.25 + k * 0.2, 0.6 + k * 0.75, (k % 2 ? 0.55 : -0.55), 0.75, 0.7, 0.6, wool2, 5, 8);
    B.ball(1.25, 3.75, 0, 1.15, 0.95, 0.88, face);                      // its head
    B.ball(0.95, 4.55, 0, 0.75, 0.45, 0.7, wool);                       // a tuft of wool on top
    B.ball(2.3, 3.4, 0, 0.82, 0.62, 0.62, face);                        // its long soft muzzle
    B.ball(2.95, 3.5, 0.2, 0.1, 0.1, 0.1, dark, 4, 6);                  // nostrils
    B.ball(2.95, 3.5, -0.2, 0.1, 0.1, 0.1, dark, 4, 6);
    B.pipe([2.98, 3.2, 0], 0.05, [2.85, 2.9, 0], 0.05, dark, false, 5); // its split lip
    B.pipe([2.85, 2.95, -0.32], 0.04, [2.85, 2.95, 0.32], 0.04, dark, false, 5);
    for (const z of [-1, 1]) {
      B.ball(1.75, 4.0, z * 0.7, 0.3, 0.32, 0.18, dark);               // a big dark eye…
      B.ball(1.86, 4.1, z * 0.82, 0.08, 0.08, 0.05, [1, 1, 1], 4, 6);  // …with a shine
      B.pipe([1.6, 4.35, z * 0.78], 0.04, [1.75, 4.55, z * 0.92], 0.02, dark, false, 4); // eyelashes
      // A tall curved "banana" ear.
      B.pipe([0.85, 4.4, z * 0.45], 0.28, [0.6, 5.3, z * 0.62], 0.25, wool2);
      B.pipe([0.6, 5.3, z * 0.62], 0.25, [0.78, 6.0, z * 0.55], 0.06, brown);
    }
  });
  const leg = (front) => rigPart((B) => {
    const knee = front ? [0.12, -2.3, 0] : [-0.35, -2.2, 0];
    B.pipe([0, 0, 0], 0.8, knee, 0.5, wool2);                            // a woolly thigh
    B.pipe(knee, 0.42, [0.05, -4.75, 0], 0.34, wool);                   // the lower leg
    B.ball(0.25, -4.95, 0, 0.5, 0.25, 0.42, dark, 5, 8);                // its soft padded foot
  });
  const front = leg(true), back = leg(false), legs = [];
  for (const z of [-1, 1]) {
    legs.push({ geo: front, at: [2.2, 5.0, z * 1.05], front: true, side: z });
    legs.push({ geo: back, at: [-2.4, 5.1, z * 1.05], front: false, side: z });
  }
  return { body, head: { geo: head, at: [2.55, 7.2, 0] }, legs };
}

// A PENGUIN lying on its belly, sliding head first (its beak points toward -z, the way it goes): a glossy
// black back, a white front, a golden patch on its neck, an orange beak, flippers that paddle and feet that kick.
function penguinShapes() {
  const black = rgb3("#1f2937"), gloss = rgb3("#374151"), white = rgb3("#f8fafc"), beak = rgb3("#f59e0b"), gold = rgb3("#fbbf24");
  const body = rigPart((B) => {
    B.ball(0, 1.15, 0, 1.45, 1.05, 2.6, black);                 // its body, long and low
    B.ball(0, 1.75, 0.2, 0.9, 0.35, 1.8, gloss);                // (a shine along its back)
    B.ball(0, 0.75, -0.2, 1.2, 0.7, 2.3, white);                // its white belly underneath
    B.ball(0, 1.5, -2.35, 0.95, 0.75, 0.6, gold);               // a golden patch at its throat
    B.pipe([0, 1.0, 2.4], 0.6, [0, 1.15, 3.1], 0.1, black);     // its little tail
  });
  const head = rigPart((B) => {
    B.ball(0, 0, 0, 1.05, 0.95, 1.0, black);                    // its head, lifted to look ahead
    B.ball(0, -0.15, -0.4, 0.8, 0.62, 0.6, white);              // its white face
    B.pipe([0, -0.1, -0.75], 0.32, [0, -0.25, -1.55], 0.04, beak); // its beak…
    B.pipe([0, -0.25, -0.75], 0.25, [0, -0.32, -1.35], 0.03, rgb3("#ea580c")); // …and its lower half
    for (const s of [-1, 1]) {
      B.ball(s * 0.45, 0.3, -0.6, 0.2, 0.2, 0.14, white, 5, 8);           // the white ring round an eye…
      B.ball(s * 0.47, 0.3, -0.68, 0.11, 0.11, 0.08, [0.03, 0.03, 0.03], 4, 8); // …and the eye
    }
  });
  const flipper = (s) => rigPart((B) => { B.pipe([0, 0, 0], 0.42, [s * 1.5, -0.45, 1.1], 0.14, black); B.ball(s * 0.8, -0.15, 0.5, 0.75, 0.12, 0.5, black, 5, 8); });
  const foot = (s) => rigPart((B) => { B.pipe([0, 0, 0], 0.3, [s * 0.25, -0.15, 0.9], 0.16, beak); B.ball(s * 0.3, -0.2, 1.05, 0.32, 0.08, 0.3, beak, 4, 8); });
  return {
    body, head: { geo: head, at: [0, 1.45, -2.65] },
    flippers: [-1, 1].map((s) => ({ geo: flipper(s), at: [s * 1.2, 1.2, -0.8], side: s })),
    feet: [-1, 1].map((s) => ({ geo: foot(s), at: [s * 0.5, 0.9, 2.3], side: s })),
  };
}

// A four-legged PET, nose toward +x: a dog, a fox or a unicorn. c = its colors (PET_LOOK); c.tall = longer
// legs (the unicorn). The dog wears a red collar with a gold tag and wags its tail; the fox has black socks
// and a big white-tipped tail; the unicorn has golden hooves, a rainbow mane and tail and a golden horn.
function quadShapes(c) {
  const t = c.tall || 0, body = rgb3(c.body), belly = rgb3(c.belly), leg = rgb3(c.leg), ear = rgb3(c.ear), dark = [0.05, 0.05, 0.05];
  const sock = c.tail === "bushy" ? rgb3("#1c1917") : leg;
  const rainbow = ["#f472b6", "#fb923c", "#facc15", "#4ade80", "#60a5fa", "#a78bfa"].map(rgb3);
  const bodyGeo = rigPart((B) => {
    B.ball(0, 4.2 + t, 0, 3.3, 1.9, 1.7, body);                    // its body
    B.ball(0.2, 3.6 + t, 0, 2.7, 1.2, 1.3, belly);                 // a pale belly
    B.ball(2.4, 4.4 + t, 0, 1.2, 1.4, 1.35, belly);                // a pale chest
    B.pipe([2.3, 4.8 + t, 0], 1.2, [3.4, 6.4 + t, 0], 0.98, body);  // its neck
    if (c.ears === "flop") { // (the dog: a red collar with a little gold tag)
      B.pipe([2.6, 5.15 + t, 0], 1.2, [2.95, 5.75 + t, 0], 1.12, rgb3("#dc2626"));
      B.ball(3.55, 5.1 + t, 0, 0.3, 0.36, 0.12, rgb3("#facc15"), 5, 8);
    }
    if (c.tail === "mane") rainbow.forEach((color, k) => B.ball(3.2 - k * 0.42, 7.2 + t - k * 0.5, 0, 0.55, 0.5, 0.5, color, 5, 8)); // a rainbow mane down its neck
  });
  const head = rigPart((B) => {
    B.ball(0.75, 0.7, 0, 1.45, 1.3, 1.25, body);                    // its head
    B.ball(2.05, 0.3, 0, 1.0, 0.7, 0.75, rgb3(c.snout));            // its snout
    B.ball(3.0, 0.45, 0, 0.3, 0.26, 0.3, dark);                     // its nose
    if (c.ears === "flop") B.pipe([2.3, -0.2, 0.1], 0.18, [2.5, -0.55, 0.15], 0.15, rgb3("#f472b6"), false, 6); // (the dog's tongue)
    for (const z of [-1, 1]) {
      B.ball(1.55, 1.2, z * 0.75, 0.22, 0.24, 0.15, dark);         // an eye…
      B.ball(1.62, 1.28, z * 0.86, 0.07, 0.07, 0.05, [1, 1, 1], 4, 6); // …with a shine
      if (c.ears === "flop") B.ball(0.35, 0.8, z * 1.25, 0.55, 1.15, 0.3, ear); // a floppy ear
      else {
        B.pipe([0.45, 1.6, z * 0.7], 0.55, [0.25, 3.3, z * 0.85], 0.06, ear); // a pointed ear…
        B.pipe([0.5, 1.7, z * 0.78], 0.3, [0.35, 2.9, z * 0.9], 0.04, belly); // …pale inside
      }
    }
    if (c.horn) B.pipe([1.15, 1.9, 0], 0.38, [2.25, 4.6, 0], 0.03, rgb3("#facc15")); // the golden horn
  });
  const tail = rigPart((B) => {
    if (c.tail === "wag") { B.pipe([0, 0, 0], 0.45, [-1.4, 1.7, 0], 0.22, body); B.ball(-1.45, 1.8, 0, 0.3, 0.3, 0.3, belly, 4, 8); }
    if (c.tail === "bushy") {
      B.ball(-1.2, -0.4, 0, 2.0, 0.95, 0.95, body);                 // a big bushy tail…
      B.ball(-2.9, -0.5, 0, 0.8, 0.7, 0.7, belly);                  // …with a white tip
    }
    if (c.tail === "mane") rainbow.forEach((color, k) => B.ball(-0.3 - k * 0.3, -0.2 - k * 0.6, 0, 0.6, 0.55, 0.55, color, 5, 8)); // a rainbow tail
  });
  const legGeo = (front) => rigPart((B) => {
    const knee = front ? [0.15, -1.5 - t * 0.5, 0] : [-0.3, -1.45 - t * 0.5, 0], foot = [0.15, -3.0 - t, 0];
    B.pipe([0, 0, 0], 0.6, knee, 0.45, leg);
    B.ball(knee[0], knee[1], 0, 0.45, 0.45, 0.45, leg, 5, 8);
    B.pipe(knee, 0.43, foot, 0.4, c.tail === "bushy" ? sock : leg);
    B.ball(foot[0] + 0.2, foot[1] - 0.15, 0, 0.55, 0.35, 0.45, c.horn ? rgb3("#facc15") : sock); // a paw (the unicorn: a golden hoof)
  });
  const front = legGeo(true), back = legGeo(false), legs = [];
  for (const z of [-1, 1]) {
    legs.push({ geo: front, at: [2.1, 3.5 + t, z * 0.9], front: true, side: z });
    legs.push({ geo: back, at: [-2.2, 3.5 + t, z * 0.9], front: false, side: z });
  }
  return { body: bodyGeo, head: { geo: head, at: [3.45, 6.4 + t, 0] }, tail: { geo: tail, at: [-3.1, 4.8 + t, 0] }, legs, wag: c.tail === "wag" ? 1 : 0 };
}

// A big WALNUT (the wall-nut gift, Daniel 2026-12-21): a wrinkly brown shell, a ridge all round where its two
// halves meet, and a little point on top. Sitting on the snow, about as tall as a sled is long.
function walnutShape() {
  const B = new MeshBuilder();
  B.smooth = true;
  const deep = rgb3("#6b4423"), shell = rgb3("#b8875a"), light = rgb3("#dcb27e");
  const R = 5, rings = 34, around = 52, mid = 4.6;
  const at = (i, j) => {
    const v = i / rings * Math.PI, u = j / around * Math.PI * 2;
    const sx = Math.sin(v) * Math.cos(u), sy = Math.cos(v), sz = Math.sin(v) * Math.sin(u);
    // Grooves winding over the shell (w: -1 = deep in a groove … 1 = on a bump), a ridge where the halves meet
    // (all round, where z = 0), and a little point on top.
    const w = Math.sin(u * 7 + Math.sin(v * 5) * 2.2) * Math.sin(v * 9 + Math.cos(u * 4) * 1.6);
    const seam = Math.exp(-(sz * sz) / 0.006);
    const tip = sy > 0.9 ? (sy - 0.9) * 2.2 : 0;
    const k = 1 + 0.075 * w * (1 - seam) + 0.11 * seam + tip;
    const col = seam > 0.5 ? light : w < 0 ? mix3(deep, shell, w + 1) : mix3(shell, light, w * 0.6);
    return [sx * R * k, mid + sy * R * 1.04 * k, sz * R * 0.94 * k, sx, sy, sz, col];
  };
  const corner = (q) => B.vert(q[0], q[1], q[2], q[6], q[3], q[4], q[5]);
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < around; j++) {
      const a = at(i, j), b = at(i, j + 1), c = at(i + 1, j + 1), d = at(i + 1, j);
      if (i > 0) { corner(a); corner(b); corner(c); }
      if (i < rings - 1) { corner(a); corner(c); corner(d); }
    }
  }
  return B.smoothGeometry();
}

// A ball of llama SALIVA: a frothy pale blob with a few drops around it.
function spitShape() {
  const B = new MeshBuilder();
  B.smooth = true;
  const pale = rgb3("#dbeafe"), white = rgb3("#ffffff"), wet = rgb3("#bfdbfe");
  B.ball(0, 0, 0, 1.0, 0.85, 1.05, pale);
  for (let k = 0; k < 6; k++) {
    const a = k * 1.1, r = 0.75;
    B.ball(Math.cos(a) * r, Math.sin(a * 1.7) * 0.4 + 0.2, Math.sin(a) * r, 0.42, 0.38, 0.42, k % 2 ? white : wet, 4, 8);
  }
  for (let k = 0; k < 4; k++) B.ball(Math.cos(k * 1.6) * 1.6, -0.3 + k * 0.15, 1.2 + k * 0.5, 0.22, 0.22, 0.22, wet, 4, 6); // (drops flying behind it)
  return B.smoothGeometry();
}

// SAVTA (Daniel 2026-12-21): Grandma in a wicker basket on the front of a sled, with a big stick of celery.
// Built facing forward (-z), the bottom of the basket at (0, 0, 0). Two shapes: the basket with Savta in it,
// and her right arm holding the celery (it swings: animateSavta), round her shoulder.
function savtaShapes() {
  const wicker = rgb3("#b7833f"), wicker2 = rgb3("#8f6230"), dress = rgb3("#7c3aed"), dot = rgb3("#f5d0fe"), cardigan = rgb3("#be185d");
  const skin = rgb3("#f1c7a3"), grey = rgb3("#d1d5db"), frame = rgb3("#374151"), lens = rgb3("#e0f2fe"), cheek = rgb3("#f9a8a8");
  const celery = rgb3("#86c35a"), celery2 = rgb3("#a7d97a"), leaf = rgb3("#4d9a2f");
  const body = rigPart((B) => {
    // The basket: woven rings of wicker, a bottom, and a thick rim.
    B.pipe([0, 0, 0], 1.45, [0, 0.15, 0], 1.5, wicker2, true, 14);
    for (let k = 0; k < 5; k++) B.pipe([0, 0.15 + k * 0.36, 0], 1.5 + k * 0.05, [0, 0.51 + k * 0.36, 0], 1.55 + k * 0.05, k % 2 ? wicker : wicker2, false, 14);
    for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; B.ball(Math.cos(a) * 1.75, 2.0, Math.sin(a) * 1.75, 0.3, 0.22, 0.3, wicker, 4, 6); }
    // Savta: her dress with little dots, a pink cardigan, her head with grey hair in a bun, round glasses.
    B.ball(0, 2.3, 0, 1.15, 1.25, 1.0, dress);
    for (let k = 0; k < 8; k++) { const a = k * 0.8; B.ball(Math.cos(a) * 0.95, 2.1 + (k % 3) * 0.35, -Math.abs(Math.sin(a)) * 0.75 - 0.15, 0.09, 0.09, 0.05, dot, 3, 6); }
    B.ball(0, 3.15, 0.1, 1.0, 0.65, 0.85, cardigan);
    B.pipe([0, 3.4, 0.05], 0.38, [0, 3.75, 0.05], 0.32, skin, false, 8);     // her neck
    B.ball(0, 4.25, 0, 0.75, 0.8, 0.75, skin);                              // her face
    B.ball(0, 4.5, 0.13, 0.8, 0.68, 0.74, grey);                            // her grey hair…
    B.ball(0, 4.95, 0.5, 0.4, 0.38, 0.38, grey);                            // …in a bun
    B.ball(0, 4.12, -0.78, 0.13, 0.16, 0.13, skin, 4, 8);                   // her nose
    B.pipe([-0.25, 3.82, -0.68], 0.05, [0.25, 3.82, -0.68], 0.05, rgb3("#9f1239"), false, 5); // a smile
    for (const s of [-1, 1]) {
      B.ball(s * 0.3, 4.3, -0.66, 0.22, 0.18, 0.05, frame, 4, 8);          // round glasses…
      B.ball(s * 0.3, 4.3, -0.7, 0.16, 0.13, 0.03, lens, 4, 8);
      B.ball(s * 0.45, 3.98, -0.58, 0.15, 0.1, 0.06, cheek, 4, 6);         // rosy cheeks
    }
    B.pipe([-0.1, 4.3, -0.7], 0.03, [0.1, 4.3, -0.7], 0.03, frame, false, 4); // (the bridge of her glasses)
    // Her left arm, holding on to the rim of the basket.
    B.pipe([-0.95, 3.25, 0], 0.32, [-1.3, 2.55, -0.55], 0.26, cardigan, false, 8);
    B.pipe([-1.3, 2.55, -0.55], 0.26, [-1.55, 2.1, -0.95], 0.22, cardigan, false, 8);
    B.ball(-1.58, 2.05, -1.05, 0.25, 0.22, 0.25, skin, 4, 8);
  });
  // Her right arm, round her shoulder, raised up with a bunch of celery in her hand.
  const arm = rigPart((B) => {
    B.pipe([0, 0, 0], 0.32, [0.5, 0.75, -0.25], 0.27, cardigan, false, 8);
    B.pipe([0.5, 0.75, -0.25], 0.27, [0.75, 1.45, -0.45], 0.22, cardigan, false, 8);
    B.ball(0.78, 1.55, -0.48, 0.27, 0.25, 0.27, skin, 4, 8);               // her hand
    for (const [dx, dz, col] of [[-0.12, 0, celery], [0.12, 0.08, celery2], [0, -0.12, celery]]) {
      B.pipe([0.78 + dx, 1.35, -0.48 + dz], 0.16, [1.0 + dx * 3, 4.3, -0.7 + dz * 3], 0.12, col, true, 7); // the stalks…
      for (let k = 0; k < 3; k++) B.ball(1.0 + dx * 3 + Math.cos(k * 2.1) * 0.3, 4.45 + k * 0.12, -0.7 + dz * 3 + Math.sin(k * 2.1) * 0.3, 0.38, 0.22, 0.34, leaf, 4, 8); // …and leaves on top
    }
  });
  return { body, arm, shoulder: [0.95, 3.25, 0] };
}

// Savta, put on a sled: in front of its nose (where that is: worked out from the shape of the sled or vehicle).
function makeSavta(sled) {
  const w3 = world3d, u = sled.userData;
  if (!w3.savtaShapes) w3.savtaShapes = savtaShapes();
  const S = w3.savtaShapes, group = new THREE.Group();
  group.add(new THREE.Mesh(S.body, w3.smoothPaint));
  const arm = new THREE.Mesh(S.arm, w3.smoothPaint);
  arm.position.set(S.shoulder[0], S.shoulder[1], S.shoulder[2]);
  group.add(arm);
  if (!u.body.geometry.boundingBox) u.body.geometry.computeBoundingBox();
  const front = u.body.geometry.boundingBox.min.z; // (the nose points toward -z)
  const horse = u.ride === "horse";
  group.position.set(0, horse ? 2.6 : u.ride === "tractor" ? 1.1 : 0.45, front + (horse ? 1.2 : -1.0));
  group.scale.setScalar(0.72);
  group.traverse((o) => { o.userData.shared = true; });
  group.userData.arm = arm;
  sled.add(group);
  return group;
}

// Savta whacking: her arm swings the celery from one side right across to the other, again and again, and she bobs.
function animateSavta(group, time) {
  const swing = Math.sin(time * 7.8);
  group.userData.arm.rotation.z = 0.35 + swing * 1.15;   // (across, side to side)
  group.userData.arm.rotation.x = -0.35 - Math.abs(swing) * 0.35; // (and forward, down onto the sleds)
  group.children[0].rotation.y = swing * 0.15;
}

// A little green DRAGON, flying head first (toward -z) like the race's birds: a body, and two
// wings that flap (separate shapes: makeBird). Horns, a row of spikes, and a long tail.
function dragonShapes() {
  const k = 0.55;
  const B = new MeshBuilder();
  B.smooth = true;
  const green = rgb3("#16a34a"), belly = rgb3("#fde68a"), spike = rgb3("#facc15"), dark = rgb3("#14532d");
  B.ball(0, 0, 0, 1.3 * k, 1.1 * k, 2.2 * k, green);                          // its body
  B.ball(0, -0.45 * k, -0.1 * k, 1.0 * k, 0.7 * k, 1.9 * k, belly);           // its belly
  B.pipe([0, 0.4 * k, -1.7 * k], 0.7 * k, [0, 1.4 * k, -3.0 * k], 0.5 * k, green); // its neck
  B.ball(0, 1.6 * k, -3.5 * k, 0.8 * k, 0.7 * k, 0.95 * k, green);           // its head
  B.ball(0, 1.35 * k, -4.35 * k, 0.55 * k, 0.42 * k, 0.65 * k, green);       // its snout
  for (const s of [-1, 1]) {
    B.ball(s * 0.45 * k, 1.95 * k, -3.8 * k, 0.17 * k, 0.17 * k, 0.12 * k, rgb3("#facc15")); // an eye
    B.ball(s * 0.18 * k, 1.5 * k, -4.95 * k, 0.08 * k, 0.08 * k, 0.06 * k, dark);            // a nostril
    B.pipe([s * 0.35 * k, 2.1 * k, -3.2 * k], 0.18 * k, [s * 0.55 * k, 2.9 * k, -2.5 * k], 0.03 * k, belly); // a horn
    B.pipe([s * 0.7 * k, -0.6 * k, -1.0 * k], 0.3 * k, [s * 0.8 * k, -1.3 * k, -1.4 * k], 0.15 * k, green); // front legs, tucked
    B.pipe([s * 0.8 * k, -0.6 * k, 1.1 * k], 0.35 * k, [s * 0.9 * k, -1.2 * k, 1.8 * k], 0.15 * k, green);  // back legs
  }
  for (let n = 0; n < 4; n++) B.pipe([0, 1.0 * k, (-1.2 + n * 0.8) * k], 0.22 * k, [0, 1.55 * k, (-1.0 + n * 0.8) * k], 0.02 * k, spike); // spikes along its back
  B.pipe([0, 0, 2.0 * k], 0.7 * k, [0, -0.2 * k, 4.0 * k], 0.35 * k, green); // its tail…
  B.pipe([0, -0.2 * k, 4.0 * k], 0.35 * k, [0, 0.3 * k, 5.6 * k], 0.1 * k, green);
  B.ball(0, 0.35 * k, 5.8 * k, 0.45 * k, 0.12 * k, 0.5 * k, spike);         // …with a pointed tip
  const body = B.smoothGeometry();
  const wing = (side) => {
    const W = new MeshBuilder();
    W.smooth = true;
    W.ball(side * 2.0 * k, 0.2 * k, 0.4 * k, 2.1 * k, 0.12 * k, 1.4 * k, rgb3("#22c55e"));
    W.ball(side * 3.9 * k, 0.3 * k, 0.9 * k, 1.1 * k, 0.1 * k, 1.0 * k, dark);
    return W.smoothGeometry();
  };
  return { body, left: wing(-1), right: wing(1), size: k };
}

// A picture of a rider in this look, as it looks in the race (for the "My look" picker).
// Returns a canvas, or null if 3D drawing doesn't work on this phone.
function race3dLookPicture(look, color, size) {
  if (typeof THREE === "undefined") return null;
  const w3 = world3d;
  if (!w3.lookPreview) {
    const canvas = document.createElement("canvas");
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xe9f2ff, 0xa9b4cc, 0.85));
    const sun = new THREE.DirectionalLight(0xfff1d6, 0.6);
    sun.position.set(0.75, 0.9, -0.35);
    scene.add(sun);
    w3.lookPreview = { canvas, renderer, scene, camera: new THREE.PerspectiveCamera(30, 1, 0.5, 200) };
  }
  const P = w3.lookPreview, px = size * 2;
  P.renderer.setSize(px, px, false);
  const model = makeSled(color, look, P.scene);
  model.userData.shadow.visible = false;
  model.userData.gait = 1.4;
  animateSled(model, 0.6, 0.5, 0, 0); // (the horse in mid-stride, the birds round the wizard's head)
  // Seen from the front, a little to one side and from above, so you see the rider's face.
  const box = new THREE.Box3().setFromObject(model), mid = new THREE.Vector3(), dims = new THREE.Vector3();
  box.getCenter(mid); box.getSize(dims);
  const far = Math.max(dims.x, dims.y, dims.z) * (model.userData.pets.length ? 2.05 : 1.75); // (a pet makes it wider: stand back a bit more)
  P.camera.position.set(mid.x + far * 0.55, mid.y + far * 0.42, mid.z - far * 0.72);
  P.camera.lookAt(mid);
  P.renderer.render(P.scene, P.camera);
  const out = document.createElement("canvas");
  out.width = out.height = px;
  out.getContext("2d").drawImage(P.canvas, 0, 0);
  P.scene.remove(model);
  model.traverse((o) => { if (o.geometry && !o.userData.shared) o.geometry.dispose(); });
  return out;
}

// A picture of just one ANIMAL (rules.js PETS), for the shop's Animals tab: no rider, no sled
// (Daniel 2026-12-12). Drawn like race3dLookPicture, seen a little from the front and the side.
function race3dPetPicture(id, size) {
  if (typeof THREE === "undefined") return null;
  race3dLookPicture("none", "#2563eb", 8); // (sets up the little picture-drawing stage, the first time)
  const P = world3d.lookPreview, px = size * 2;
  P.renderer.setSize(px, px, false);
  const holder = new THREE.Group();
  const pet = makePet(id, holder);
  if (!pet) return null;
  pet.x = 0; pet.z = 0; pet.y = 0;
  pet.mesh.position.set(0, 0, 0);
  animatePet(pet, 0.6, 0.4, 0.05, 0); // (mid-stride, or wings half open)
  P.scene.add(holder);
  const box = new THREE.Box3().setFromObject(holder), mid = new THREE.Vector3(), dims = new THREE.Vector3();
  box.getCenter(mid); box.getSize(dims);
  const far = Math.max(dims.x, dims.y, dims.z) * 2.2;
  P.camera.position.set(mid.x + far * 0.62, mid.y + far * 0.32, mid.z - far * 0.72);
  P.camera.lookAt(mid);
  P.renderer.render(P.scene, P.camera);
  const out = document.createElement("canvas");
  out.width = out.height = px;
  out.getContext("2d").drawImage(P.canvas, 0, 0);
  P.scene.remove(holder);
  return out;
}

// Put a sled model where its sled is. o = {
//   along, side:  where it is (like a sled's y and x)
//   turn:         which way it points compared to the path (radians, plus = right)
//   air:          how high it is flying (track units; 0 = on the ground)
//   spin:         how far round it has spun after being hit (radians)
//   float:        true = it is floating in the Kinneret
//   speed:        0 … 1;  wobble: rocking after a crash
// }
// The sled SITS on the ground under it: we look how high the ground is under its nose, its
// tail and its two runners, and tip the sled to match (nose down on a slope, leaning where
// the ground leans, nose up on a ramp). It does not lean over just because it is turning.
// In the air its nose follows its flight: up on the way up, down on the way down.
const SPOT = {}, NOSE = {}, LEFT = {}, RIGHT = {};
function poseSled(sled, o, time, dt) {
  const u = sled.userData;
  const c = Math.cos(o.turn), s = Math.sin(o.turn);
  const len = RACE.sledLength, wide = 300; // (track units: nose to tail, and from the middle to a runner)
  pathSpot(o.along + c * len, o.side + s * len / RACE.roadWidth, NOSE);
  pathSpot(o.along + c * len / 2 + s * wide, o.side + (s * len / 2 - c * wide) / RACE.roadWidth, LEFT);
  pathSpot(o.along + c * len / 2 - s * wide, o.side + (s * len / 2 + c * wide) / RACE.roadWidth, RIGHT);
  pathSpot(o.along, o.side, SPOT); // (last, so SPOT is left holding the sled's own spot)
  // Off the path (or pointing right across it): look at the ground on the MAP instead, straight
  // ahead of the sled and to its two sides, whichever way it points.
  const here = TRACK.segments[Math.min(TRACK.segments.length - 1, SPOT.index)];
  if (Math.abs(o.side) > here.width + (o.side > 0 ? here.roomR : here.roomL) || Math.abs(o.turn) > 1.2) {
    const H = SPOT.heading + o.turn, fx = Math.sin(H), fz = -Math.cos(H), rx = Math.cos(H), rz = Math.sin(H), l3 = len * U3;
    NOSE.y = worldHeight(SPOT.x + fx * l3, SPOT.z + fz * l3, SPOT.index);
    LEFT.y = worldHeight(SPOT.x + fx * l3 / 2 - rx * 3, SPOT.z + fz * l3 / 2 - rz * 3, SPOT.index);
    RIGHT.y = worldHeight(SPOT.x + fx * l3 / 2 + rx * 3, SPOT.z + fz * l3 / 2 + rz * 3, SPOT.index);
  }
  const air = (o.air || 0) * U3;
  let y = SPOT.y + air, pitch, roll;
  if (o.float) {
    // Bobbing in the lake, half under the water.
    y = P3.lakeY - 1.1 + Math.sin(time * 2.4) * 0.18;
    pitch = Math.sin(time * 1.7) * 0.05;
    roll = Math.sin(time * 2.1 + 1) * 0.07;
  } else if (air > 0.3) {
    const rising = dt > 0 && u.lastY !== undefined ? (y - u.lastY) / dt : 0;
    pitch = Math.max(-0.55, Math.min(0.55, Math.atan2(rising, Math.max(8, (o.speed || 0) * RACE.maxSpeed * U3))));
    roll = 0;
  } else {
    pitch = Math.atan2(NOSE.y - SPOT.y, len * U3);
    roll = Math.atan2(RIGHT.y - LEFT.y, wide * 2 * U3);
  }
  // (Tipping smoothly, not in jerks.)
  const ease = u.pitch === undefined || dt <= 0 ? 1 : Math.min(1, dt * 12);
  u.pitch = (u.pitch || 0) + (pitch - (u.pitch || 0)) * ease;
  u.roll = (u.roll || 0) + (roll - (u.roll || 0)) * ease;
  u.lastY = y;
  const wobble = o.wobble || 0;
  sled.position.set(SPOT.x, y + 0.05, SPOT.z);
  sled.rotation.y = -(SPOT.heading + o.turn) + wobble - (o.spin || 0);
  sled.rotation.x = u.pitch + Math.abs(wobble) * 0.5; // (kicked up by a crash)
  // (Skis and a snowboard lean over into a turn: RIDE_LEAN. Plus = steering right = the right side dips.)
  // (o.twist = how hard the player really steers. o.carve also counts the path's bend, for the snow
  // spray: with it, the skis turned and leaned on every bend even when nobody steered. Daniel 2026-12-13.)
  const steering = o.twist !== undefined ? o.twist : (o.carve || 0);
  u.leanNow = (u.leanNow || 0) + ((o.air > 30 ? 0 : -steering * (u.lean || 0)) - (u.leanNow || 0)) * (dt > 0 ? Math.min(1, dt * 8) : 1);
  sled.rotation.z = u.roll + wobble * 0.6 + u.leanNow;
  // Skis: the skis (and boots) turn further into the bend than the sled goes, and the rider's body
  // turns back a little, so the body turns less than the feet (Daniel 2026-12-13). Plus = steering right.
  if (u.skis) {
    u.twistNow = (u.twistNow || 0) + ((o.air > 30 ? 0 : steering) - (u.twistNow || 0)) * (dt > 0 ? Math.min(1, dt * 8) : 1);
    // Each ski turns, THEN leans over along its own length (not round the sled's middle line):
    // leaning round the sled's line pushed the turned-out ski tips down under the snow.
    SKI_Q[0].setFromAxisAngle(SKI_AXIS_Z, -u.leanNow);
    SKI_Q[1].setFromAxisAngle(SKI_AXIS_Y, -u.twistNow * SKI_TWIST.feet);
    SKI_Q[2].setFromAxisAngle(SKI_AXIS_Z, u.leanNow);
    for (const ski of u.skis) ski.quaternion.copy(SKI_Q[0]).multiply(SKI_Q[1]).multiply(SKI_Q[2]);
    u.bodyPivot.rotation.y = u.twistNow * SKI_TWIST.body;
    // Leaning tips the whole thing round its middle, so the inside ski would sink: lift it all a bit.
    sled.position.y += SKI_HALF_GAP * Math.abs(Math.sin(u.leanNow));
  }
  u.flagHolder.rotation.y = 0.7 + Math.sin(time * 9) * 0.25;
  animateSled(sled, time, o.speed || 0, dt, o.air || 0); // (wheels, legs, birds)
  // Its shadow stays on the ground while it flies (and gets smaller the higher it is).
  u.shadow.visible = !o.float;
  u.shadow.position.y = 0.1 - air;
  u.shadow.scale.setScalar(Math.max(0.45, 1 - air / 22));
  sled.visible = true;
}

// A name floating over another player's sled.
function nameLabel(name) {
  const w3 = world3d;
  if (w3.labels.has(name)) return w3.labels.get(name);
  const c = document.createElement("canvas");
  c.width = 256; c.height = 64;
  const g = c.getContext("2d");
  g.font = "800 40px Rubik, Arial, sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle";
  g.lineWidth = 7; g.strokeStyle = "rgba(15, 23, 42, 0.85)"; g.lineJoin = "round";
  g.strokeText(name, 128, 34, 240);
  g.fillStyle = "#ffffff";
  g.fillText(name, 128, 34, 240);
  const picture = new THREE.CanvasTexture(c);
  picture.generateMipmaps = false; picture.minFilter = THREE.LinearFilter;
  const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: picture, depthWrite: false }));
  label.scale.set(8, 2, 1);
  w3.scene.add(label);
  w3.labels.set(name, label);
  return label;
}

// ---------- Banana peels, mangoes, rimonim… and mountain goats ----------
// A mountain goat wanders about on the path (race-game.js says where: it is one of the "things").
// A banana peel lies on the snow. A mango tumbles through the air, down the path. A rimon
// (a pomegranate grenade) flies in an arc when thrown, or lies waiting when dropped.
// (Where they are comes from the referee.)

function makeItems() {
  const w3 = world3d;
  // A rimon: a round red pomegranate with its little crown on top.
  const R = new MeshBuilder();
  R.smooth = true;
  R.ball(0, 0, 0, 1.7, 1.6, 1.7, rgb3("#be123c"));
  R.ball(0.5, 0.5, 0.9, 0.7, 0.6, 0.5, rgb3("#e11d48"));
  R.pipe([0, 1.45, 0], 0.42, [0, 2.0, 0], 0.62, rgb3("#9f1239"));
  for (let k = 0; k < 5; k++) {
    const an = k / 5 * Math.PI * 2;
    R.pipe([Math.cos(an) * 0.55, 1.95, Math.sin(an) * 0.55], 0.2, [Math.cos(an) * 0.85, 2.5, Math.sin(an) * 0.85], 0.03, rgb3("#881337"));
  }
  w3.rimonShape = R.smoothGeometry();
  // (The mountain goat, the llama and the penguin are RIGS now, with legs, flippers and heads that move: makeRig.)
  // The WALL-NUT and the llama's SALIVA (Daniel 2026-12-21).
  w3.walnutShape = walnutShape();
  w3.spitShape = spitShape();
  // A banana peel: four flaps lying open on the snow, and the stalk standing up.
  const P = new MeshBuilder(), yellow = rgb3("#facc15"), pale = rgb3("#fef3c7");
  for (let k = 0; k < 4; k++) {
    const an = k / 4 * Math.PI * 2 + 0.4, c = Math.cos(an), s = Math.sin(an);
    P.tube([c * 0.3, 1.2, s * 0.3], 0.5, [c * 1.6, 0.8, s * 1.6], 0.45, 5, yellow);
    P.tube([c * 1.6, 0.8, s * 1.6], 0.45, [c * 2.6, 0.15, s * 2.6], 0.14, 5, k % 2 ? yellow : pale, true);
  }
  P.tube([0, 1.0, 0], 0.55, [0, 2.0, 0], 0.32, 5, yellow);
  P.tube([0, 2.0, 0], 0.32, [0.15, 2.6, 0], 0.24, 5, rgb3("#713f12"), true);
  w3.bananaShape = P.geometry();
  // A mango: orange with a red cheek, a short stalk and a green leaf.
  const M = new MeshBuilder();
  M.blob(0, 0, 0, 1.5, 1.9, 1.4, rgb3("#fb923c"), 3, 0.12, rgb3("#ef4444"));
  M.blob(0.5, -0.8, 0.3, 0.9, 0.9, 0.9, rgb3("#fbbf24"), 5, 0.1);
  M.tube([0, 1.8, 0], 0.16, [0.1, 2.5, 0], 0.12, 4, rgb3("#713f12"), true);
  M.tri([0.1, 2.4, 0], [1.3, 2.9, 0.3], [0.9, 2.2, -0.3], rgb3("#16a34a"));
  w3.mangoShape = M.geometry();
  // A falling STALACTITE of the cavern (race-track.js: dropSpot): a long spike of pale rock, point
  // down, its point at (0, 0, 0). And the round shadow it throws on the path before it falls.
  const D = new MeshBuilder();
  {
    const wide = RACE.cave.dropWide, long = RACE.cave.dropLong;
    D.tube([0, long * 0.45, 0], wide * 0.62, [0, 0, 0], 0, 7, rgb3("#b4bcd0"));
    D.tube([0, long, 0], wide, [0, long * 0.45, 0], wide * 0.62, 7, rgb3("#98a1b8"));
    D.tube([0, long, 0], wide, [0, long + 1.5, 0], wide * 0.5, 7, rgb3("#7d869d"));
    w3.dropShape = D.geometry();
    // (the stump of rock in the roof that it hangs from: it stays up there)
    const DR = new MeshBuilder();
    DR.tube([0, 0, 0], wide * 0.95, [0, 14, 0], wide * 1.25, 7, rgb3("#6f768c"));
    DR.tube([0, 14, 0], wide * 1.25, [0, 120, 0], wide * 2.6, 7, rgb3("#5c6278"));
    w3.dropRootShape = DR.geometry();
    const DS = new MeshBuilder();
    for (let k = 0; k < 10; k++) DS.tri([0, 0, 0], [Math.cos(k * 0.6283) * wide, 0, Math.sin(k * 0.6283) * wide], [Math.cos((k + 1) * 0.6283) * wide, 0, Math.sin((k + 1) * 0.6283) * wide], rgb3("#141722"));
    w3.dropShadowShape = DS.geometry();
  }
  // Two BIRDS, flying head first (beak toward -z): a body, and two wings that flap (separate
  // shapes, so they can move: makeBird). A grey city PIGEON with a shiny green-and-purple neck,
  // and a big brown EAGLE with a white head, a yellow beak and yellow feet held out to grab a sled.
  w3.pigeonShapes = birdShapes({ size: 0.9, body: "#94a3b8", belly: "#cbd5e1", head: "#64748b", neck: "#4d7c6f", neck2: "#7c5a8a", beak: "#475569", wing: "#a3b1c2", tip: "#334155", eye: "#f97316", feet: "#e11d48" });
  w3.eagleShapes = birdShapes({ size: 1.05, body: "#5b3a1e", belly: "#6f4826", head: "#f8fafc", beak: "#f59e0b", wing: "#4a2f17", tip: "#2a1a0c", eye: "#facc15", feet: "#f59e0b", talons: true });
}

// The shapes of one bird (see makeItems). c = its colors and size.
function birdShapes(c) {
  const k = c.size;
  const B = new MeshBuilder();
  B.smooth = true;
  B.ball(0, 0, 0, 0.95 * k, 0.85 * k, 2.1 * k, rgb3(c.body));               // its body
  B.ball(0, -0.35 * k, -0.2 * k, 0.8 * k, 0.55 * k, 1.7 * k, rgb3(c.belly)); // its belly
  if (c.neck) {
    B.ball(0, 0.35 * k, -1.55 * k, 0.75 * k, 0.7 * k, 0.6 * k, rgb3(c.neck));  // a shiny neck…
    B.ball(0, 0.2 * k, -1.35 * k, 0.7 * k, 0.6 * k, 0.45 * k, rgb3(c.neck2)); // …green and purple
  }
  B.ball(0, 0.55 * k, -2.05 * k, 0.72 * k, 0.68 * k, 0.75 * k, rgb3(c.head)); // its head
  B.pipe([0, 0.45 * k, -2.65 * k], 0.24 * k, [0, 0.2 * k, -3.35 * k], 0.04 * k, rgb3(c.beak)); // its beak
  for (const s of [-1, 1]) {
    B.ball(s * 0.42 * k, 0.75 * k, -2.35 * k, 0.15 * k, 0.15 * k, 0.12 * k, rgb3(c.eye));
    B.ball(s * 0.47 * k, 0.77 * k, -2.4 * k, 0.07 * k, 0.07 * k, 0.06 * k, [0.03, 0.03, 0.03]);
    if (c.talons) B.pipe([s * 0.45 * k, -0.5 * k, 0.2 * k], 0.22 * k, [s * 0.55 * k, -1.7 * k, 0.35 * k], 0.14 * k, rgb3(c.feet)); // legs held down, to grab a sled
    else B.pipe([s * 0.3 * k, -0.6 * k, 0.9 * k], 0.12 * k, [s * 0.32 * k, -0.7 * k, 1.6 * k], 0.06 * k, rgb3(c.feet)); // little feet tucked back
  }
  for (let f = -2; f <= 2; f++) B.ball(f * 0.32 * k, 0.05 * k, (2.3 + (2 - Math.abs(f)) * 0.12) * k, 0.3 * k, 0.12 * k, 1.05 * k, rgb3(Math.abs(f) % 2 ? c.wing : c.tip)); // its tail, a fan of feathers
  const body = B.smoothGeometry();
  // A wing, from the shoulder (at 0, 0, 0) out to one side (side = 1: +x), with a darker tip.
  const wing = (side) => {
    const W = new MeshBuilder();
    W.smooth = true;
    W.ball(side * 1.6 * k, 0.03 * k, 0.05 * k, 1.7 * k, 0.15 * k, 1.0 * k, rgb3(c.wing));             // the inner wing
    W.ball(side * 1.35 * k, 0.1 * k, -0.35 * k, 1.2 * k, 0.11 * k, 0.5 * k, rgb3(c.belly));        // (paler little feathers along its front edge)
    for (let f = 0; f < 5; f++) {                                                                 // the long flight feathers, fanned out to the tip
      W.ball(side * (3.0 + f * 0.14) * k, -0.02 * k, (0.05 + f * 0.24) * k, 1.2 * k, 0.07 * k, 0.3 * k, rgb3(f % 2 ? c.wing : c.tip));
    }
    return W.smoothGeometry();
  };
  return { body, left: wing(-1), right: wing(1), size: k };
}

// A bird to put in the world: a group of its body and two wings (they flap: updateItems).
function makeBird(shapes) {
  const w3 = world3d;
  const group = new THREE.Group();
  group.add(new THREE.Mesh(shapes.body, w3.smoothPaint));
  for (const key of ["left", "right"]) {
    const wing = new THREE.Mesh(shapes[key], w3.smoothPaint);
    wing.position.set((key === "left" ? -0.55 : 0.55) * shapes.size, 0.35 * shapes.size, -0.3 * shapes.size);
    group.add(wing);
  }
  return group;
}

// Every frame: put each peel, mango and rimon where it is.
function updateItems(view) {
  const w3 = world3d;
  const dt = w3.itemsAt === undefined ? 0 : Math.max(0, Math.min(0.1, view.time - w3.itemsAt)); // (how long since the last frame: the animals walk by it)
  w3.itemsAt = view.time;
  const live = new Set();
  for (const thing of view.things || []) {
    let mesh = w3.things.get(thing.id);
    if (!mesh) {
      mesh = thing.kind === "pigeon" ? makeBird(w3.pigeonShapes)
        : thing.kind === "eagle" ? makeBird(w3.eagleShapes)
        : thing.kind === "goat" || thing.kind === "llama" || thing.kind === "penguin" ? makeRig(thing.kind) // (with legs that walk, a head that turns, flippers that paddle)
        : thing.kind === "rimon" ? new THREE.Mesh(w3.rimonShape, w3.smoothPaint)
        : thing.kind === "walnut" ? new THREE.Mesh(w3.walnutShape, w3.smoothPaint)
        : thing.kind === "spit" ? new THREE.Mesh(w3.spitShape, w3.smoothPaint)
        : thing.kind === "corn" ? new THREE.Mesh(cornShape(), w3.smoothPaint)
        : thing.kind === "stalactite" ? new THREE.Mesh(w3.dropShape, w3.cavePaint)
        : thing.kind === "dropShadow" ? new THREE.Mesh(w3.dropShadowShape, w3.cavePaint)
        : thing.kind === "dropRoot" ? new THREE.Mesh(w3.dropRootShape, w3.cavePaint)
        : new THREE.Mesh(thing.kind === "banana" ? w3.bananaShape : w3.mangoShape, w3.paint);
      // (Daniel 2026-12-21: goats half the size they were: 1.15 → 0.575.)
      mesh.scale.setScalar(thing.kind === "goat" ? 0.575 : thing.kind === "llama" ? 0.75 : thing.kind === "corn" ? 1.9 : thing.kind === "stalactite" || thing.kind === "dropShadow" || thing.kind === "dropRoot" || thing.kind === "walnut" || thing.kind === "spit" ? 1 : 1.4); // (a bit bigger than life, so you can see it coming)
      w3.scene.add(mesh);
      w3.things.set(thing.id, mesh);
    }
    pathSpot(thing.y, thing.x, SPOT);
    if (thing.kind === "goat") {
      // Walking: it faces the way it is going, and its legs walk (only while it really moves: standing still,
      // it lowers its head to nibble at the grass). Bumped by a sled: it flies through the air, tumbling, legs kicking.
      const u = mesh.userData, moved = u.lastX === undefined ? 0 : Math.hypot(SPOT.x - u.lastX, SPOT.z - u.lastZ);
      u.lastX = SPOT.x; u.lastZ = SPOT.z;
      u.pace = (u.pace || 0) + ((dt > 0 && moved < 5 ? Math.min(1, moved / dt / 9) : u.pace || 0) - (u.pace || 0)) * Math.min(1, dt * 5);
      mesh.position.set(SPOT.x, SPOT.y + (thing.air || 0) * U3, SPOT.z);
      if (thing.tumble) {
        mesh.rotation.set(thing.tumble * 6, -SPOT.heading, thing.tumble * 8);
        walkRig(mesh, dt, 1.4, view.time, 0.3);
      } else {
        mesh.rotation.set(0, -SPOT.heading + (thing.facing > 0 ? 0 : Math.PI), 0);
        walkRig(mesh, dt, u.pace, view.time, u.pace < 0.1 ? -0.7 + Math.sin(view.time * 3 + thing.phase) * 0.12 : 0);
      }
    } else if (thing.kind === "llama") {
      // The LLAMA stands on the path facing back up it, turning slowly from side to side (llamaAim, the same
      // clock as the referee's), shuffling its feet as it turns. Just before it spits it pulls its head back;
      // then it stretches it forward: ptoo! (It spits every RACE.llamaEvery seconds, the first one after 1 s.)
      const at = thing.at || 0, age = view.time - at;
      mesh.position.set(SPOT.x, SPOT.y, SPOT.z);
      mesh.rotation.set(0, -SPOT.heading - Math.PI / 2 - llamaAim({ at }, view.time), 0);
      const pop = Math.min(1, Math.max(0, age) / 0.35); // (it pops up when it is put down)
      mesh.scale.setScalar(0.75 * (0.3 + 0.7 * pop * (2 - pop)));
      const since = ((age - 1) % RACE.llamaEvery + RACE.llamaEvery) % RACE.llamaEvery; // (seconds since its last spit)
      const nod = age < 1 ? 0 : since < 0.35 ? -0.45 * Math.sin(since / 0.35 * Math.PI) : since > RACE.llamaEvery - 0.45 ? 0.3 : 0;
      const turning = Math.abs(Math.cos((view.time - at) / RACE.llamaSweepTime * Math.PI * 2));
      walkRig(mesh, dt, 0.12 * turning, view.time, nod);
    } else if (thing.kind === "walnut") {
      // The WALL-NUT sits on the snow. Run into it and it wobbles.
      const since = thing.hit === undefined ? 9 : view.time - thing.hit;
      mesh.position.set(SPOT.x, SPOT.y - 0.3, SPOT.z);
      mesh.rotation.set(Math.sin(since * 19) * Math.exp(-since * 3) * 0.12, thing.id * 1.3, Math.sin(since * 23) * Math.exp(-since * 3) * 0.22);
    } else if (thing.kind === "spit") {
      // A ball of SALIVA flying along, wobbling as it goes.
      mesh.position.set(SPOT.x, SPOT.y + (thing.air || 0) * U3, SPOT.z);
      mesh.rotation.set(view.time * 5 + thing.id, view.time * 3, 0);
      mesh.scale.set(1 + Math.sin(view.time * 17 + thing.id) * 0.12, 1 - Math.sin(view.time * 17 + thing.id) * 0.1, 1);
    } else if (thing.kind === "banana") {

      mesh.position.set(SPOT.x, SPOT.y + 0.05, SPOT.z);
      mesh.rotation.y = thing.id * 1.7;
    } else if (thing.kind === "pigeon" || thing.kind === "eagle") {
      // Flying head first down the path, flapping. (An eagle holding a sled flaps slowly and hard;
      // a pigeon flaps fast, and tips its head down as it dives onto its sled.)
      const eagle = thing.kind === "eagle";
      const flap = Math.sin(view.time * (eagle ? 7 : 19) + thing.id);
      const up = (thing.air || 0) * U3;
      mesh.position.set(SPOT.x, SPOT.y + 2.5 + up + flap * 0.25, SPOT.z);
      mesh.rotation.set(eagle ? 0.1 : Math.min(0.5, Math.max(0, 1.2 - up * 0.12)) * -0.6, -SPOT.heading, 0);
      mesh.children[1].rotation.z = -flap * (eagle ? 0.55 : 0.75); // (the left wing…
      mesh.children[2].rotation.z = flap * (eagle ? 0.55 : 0.75);  // …and the right one, mirrored)
    } else if (thing.kind === "penguin") {
      // Sliding on its belly down the path, wobbling from side to side. While it slides its owner's
      // sled it is right in front of it, pulling (flippers flapping); after that it shoots off at the
      // nearest sled, facing back UP the path if that one is behind (thing.back).
      const wobble = Math.sin(view.time * (thing.dragging ? 22 : 9) + thing.id);
      mesh.position.set(SPOT.x, SPOT.y + 0.05 + (thing.air || 0) * U3, SPOT.z);
      mesh.rotation.set(0, -SPOT.heading - (thing.dragging ? (thing.dir || 0) * Math.PI / 2 : 0) + (thing.back ? Math.PI : 0), wobble * (thing.dragging ? 0.12 : 0.2));
      paddleRig(mesh, view.time, thing.dragging ? 1 : 0.4); // (its flippers paddle and its feet kick)
    } else if (thing.kind === "stalactite") {
      // Hanging over the path and shaking (about to fall), falling, or standing stuck in the snow.
      mesh.position.set(SPOT.x + Math.sin(view.time * 47 + thing.x * 9) * 0.3 * (thing.shake || 0), SPOT.y + (thing.air || 0) * U3, SPOT.z);
      mesh.rotation.set(Math.sin(view.time * 39) * 0.05 * (thing.shake || 0), thing.x * 5, Math.sin(view.time * 43 + 1) * 0.05 * (thing.shake || 0));
    } else if (thing.kind === "dropRoot") {
      mesh.position.set(SPOT.x, SPOT.y + (thing.air || 0) * U3, SPOT.z);
      mesh.rotation.set(0, thing.x * 5, 0);
    } else if (thing.kind === "dropShadow") {
      mesh.position.set(SPOT.x, SPOT.y + 0.12, SPOT.z);
      mesh.scale.setScalar(thing.size || 1);
    } else if (thing.kind === "corn") {

      // A corn stalk standing in the snow, swaying a little. Drive over it: food for my farm (race-game.js).
      mesh.position.set(SPOT.x, SPOT.y, SPOT.z);
      mesh.rotation.set(Math.sin(view.time * 2.2 + (thing.phase || 0)) * 0.06, -SPOT.heading, Math.sin(view.time * 1.7 + (thing.phase || 0)) * 0.08); // (phase: a number, so stalks sway out of step. The id is a word like "corn3")
    } else if (thing.kind === "rimon") {
      // Flying: up in its arc, tumbling. Lying in wait: on the snow, rocking a little.
      const up = (thing.air || 0) * U3;
      mesh.position.set(SPOT.x, SPOT.y + 2.2 + up, SPOT.z);
      if (up > 0.2) mesh.rotation.set(-view.time * 11, -SPOT.heading, 0);
      else mesh.rotation.set(0, thing.id * 1.3, Math.sin(view.time * 5 + thing.id) * 0.18);
    } else {
      mesh.position.set(SPOT.x, SPOT.y + 2.6 + Math.sin(view.time * 9 + thing.id) * 0.5, SPOT.z);
      mesh.rotation.set(-view.time * 13, -SPOT.heading, 0);
    }
    live.add(thing.id);
  }
  for (const [id, mesh] of w3.things) {
    if (live.has(id)) continue;
    w3.scene.remove(mesh); // (its shape is shared with the others, so that stays)
    w3.things.delete(id);
  }
}

// A CORN STALK (Daniel 2026-12-12): food for my farm. It pops up just ahead of my sled when I
// get a question right the first time; I drive over it to collect it (race-game.js: corn).
// A tall green stalk with long leaves, a big yellow cob in its green husk, and a tassel on top.
function cornShape() {
  const w3 = world3d;
  if (w3.cornShape) return w3.cornShape;
  const B = new MeshBuilder();
  B.smooth = true;
  const stalk = rgb3("#4d9a2f"), leaf = rgb3("#63b33d"), cob = rgb3("#facc15"), husk = rgb3("#86c35a"), tassel = rgb3("#d6a84a");
  B.pipe([0, 0, 0], 0.22, [0, 4.6, 0], 0.1, stalk, true, 8);
  for (const [y, a, len] of [[1.0, 0.4, 1.9], [1.7, 2.6, 2.1], [2.6, 4.4, 1.7], [3.4, 1.4, 1.4]]) {
    const dx = Math.cos(a), dz = Math.sin(a);
    B.pipe([0, y, 0], 0.16, [dx * len * 0.6, y + 0.7, dz * len * 0.6], 0.12, leaf, false, 6);
    B.pipe([dx * len * 0.6, y + 0.7, dz * len * 0.6], 0.12, [dx * len, y + 0.2, dz * len], 0.02, leaf, false, 6);
  }
  B.ball(0.42, 2.5, 0, 0.42, 0.95, 0.42, cob, 8, 12);
  B.pipe([0.1, 1.5, 0], 0.3, [0.5, 2.3, 0.12], 0.36, husk, false, 8);
  B.pipe([0.1, 1.5, 0], 0.3, [0.38, 2.4, -0.2], 0.3, husk, false, 8);
  for (let k = 0; k < 5; k++) B.pipe([0, 4.5, 0], 0.05, [Math.cos(k * 1.3) * 0.6, 5.3, Math.sin(k * 1.3) * 0.6], 0.02, tassel, false, 4);
  w3.cornShape = B.smoothGeometry();
  return w3.cornShape;
}

// A sled just came down: a puff of snow where it landed, or (water = true) a big splash in the lake.
// Called by race-game.js. along, side = where (like a sled's y and x).
function race3dSplash(along, side, water) {
  if (!world3d.ready) return;
  pathSpot(along, side, SPOT);
  const fx = Math.sin(SPOT.heading), fz = -Math.cos(SPOT.heading);
  const x = SPOT.x + fx * 4.5, z = SPOT.z + fz * 4.5, y = water ? P3.lakeY - 0.4 : SPOT.y + 0.3;
  const color = water ? SPRAY_WATER : P3.sand[SPOT.index] > 0.5 ? SPRAY_SAND : P3.snow[SPOT.index] > 0.3 ? SPRAY_SNOW : SPRAY_DUST;
  for (let k = water ? 190 : 45; k > 0; k--) {
    const an = Math.random() * Math.PI * 2, out = water ? 3 + Math.random() * 15 : 3 + Math.random() * 8, from = Math.random() * 3.5;
    addSpray(x + Math.cos(an) * from, y, z + Math.sin(an) * from,
      Math.cos(an) * out + fx * 6, water ? 7 + Math.random() * 24 : 1.5 + Math.random() * 6, Math.sin(an) * out + fz * 6,
      water ? 0.9 + Math.random() * 0.9 : 0.45 + Math.random() * 0.4, water ? 1.8 + Math.random() * 2.6 : 1.4 + Math.random() * 1.4, 3, 0.95, color);
  }
}

// A rimon just blew up there: a ball of red and orange (pomegranate seeds!) with snow thrown up around it.
// Called by race-game.js. along, side = where (like a sled's y and x).
function race3dBoom(along, side) {
  if (!world3d.ready) return;
  pathSpot(along, side, SPOT);
  const x = SPOT.x, y = SPOT.y + 1, z = SPOT.z;
  const ground = P3.sand[SPOT.index] > 0.5 ? SPRAY_SAND : P3.snow[SPOT.index] > 0.3 ? SPRAY_SNOW : SPRAY_DUST;
  const big = RACE.rimonBlast / 0.9; // (the blast reaches further than it used to: so does the burst)
  for (let k = 0; k < 220; k++) {
    const an = Math.random() * Math.PI * 2, out = (4 + Math.random() * 22) * big, r = Math.random();
    addSpray(x + Math.cos(an) * Math.random() * 2, y + Math.random() * 2, z + Math.sin(an) * Math.random() * 2,
      Math.cos(an) * out, 4 + Math.random() * 20, Math.sin(an) * out,
      0.5 + Math.random() * 0.7, 1.6 + Math.random() * 2.2, 3, 0.95, r < 0.4 ? SPRAY_RED : r < 0.65 ? SPRAY_FIRE : ground);
  }
}

// ---------- Snow spray ----------
// Real snow flies up when a sled cuts through it. Here that's hundreds of soft little puffs:
// each one is thrown up and out from a runner, keeps some of the sled's speed, slows down in
// the air, falls, grows and fades away. Powder trails behind every moving sled; turning
// throws a big sheet of snow out from the outside runner; deep snow flies up all around.
// (Crashing into a tree uses the same puffs: snow up high, leaves and dust lower down.)

const SPRAY_MAX = 450; // the most puffs in the air at once
const SPRAY_SNOW = [1, 1, 1], SPRAY_DUST = rgb3("#cdbf9a"), SPRAY_SAND = rgb3("#e6d6a4"), SPRAY_LEAF = rgb3("#b9c79a");
const SPRAY_RED = rgb3("#e11d48"), SPRAY_FIRE = rgb3("#fb923c"); // a rimon blowing up
const SPRAY_WATER = rgb3("#cfe8ff"), SPRAY_BLUE = rgb3("#38bdf8"), SPRAY_GOLD = rgb3("#fbbf24"); // the splash in the lake; the carve boost getting ready

function makeSpray() {
  const w3 = world3d;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(SPRAY_MAX * 3), 3));
  geo.setAttribute("tint", new THREE.BufferAttribute(new Float32Array(SPRAY_MAX * 3), 3)); // each puff's color
  geo.setAttribute("look", new THREE.BufferAttribute(new Float32Array(SPRAY_MAX * 2), 2)); // each puff's size, and how see-through it is
  // A tiny program for the graphics chip: draw each puff as a soft round dot, smaller when
  // it's further away, white on top and a little blue underneath (so it shows up against white snow).
  w3.sprayPaint = new THREE.ShaderMaterial({
    uniforms: { scale: { value: 500 } },
    vertexShader: [
      "attribute vec3 tint; attribute vec2 look; uniform float scale;",
      "varying vec3 vTint; varying float vAlpha;",
      "void main() {",
      "  vTint = tint; vAlpha = look.y;",
      "  vec4 mv = modelViewMatrix * vec4(position, 1.0);",
      "  gl_PointSize = min(look.x * scale / max(1.0, -mv.z), scale * 0.3);",
      "  gl_Position = projectionMatrix * mv;",
      "}"].join("\n"),
    fragmentShader: [
      "varying vec3 vTint; varying float vAlpha;",
      "void main() {",
      "  vec2 q = gl_PointCoord - 0.5;",
      "  float a = (1.0 - smoothstep(0.3, 1.0, length(q) * 2.0)) * vAlpha;",
      "  if (a < 0.02) discard;",
      "  float top = 1.0 - smoothstep(-0.25, 0.4, q.y);",
      "  gl_FragColor = vec4(mix(vTint * vec3(0.64, 0.75, 0.93), vTint, top), a);",
      "}"].join("\n"),
    transparent: true, depthWrite: false,
  });
  w3.sprayPoints = new THREE.Points(geo, w3.sprayPaint);
  w3.sprayPoints.frustumCulled = false;
  w3.sprayPoints.renderOrder = 5; // (drawn after the ground and the tracks)
  w3.scene.add(w3.sprayPoints);
}

// One new puff: where it starts, how fast it flies (3D units per second), how long it lives
// (seconds), how big it is and how fast it grows, how solid it looks (0 … 1) and its color.
function addSpray(x, y, z, vx, vy, vz, life, size, grow, alpha, color) {
  const list = world3d.spray;
  if (list.length < SPRAY_MAX) list.push({ x, y, z, vx, vy, vz, age: 0, life, size, grow, alpha, color });
}

// Every frame: the puffs fly, slow down, fall, grow and fade. Then they're handed to the graphics chip.
function updateSpray(dt) {
  const w3 = world3d, list = w3.spray, geo = w3.sprayPoints.geometry;
  const pos = geo.attributes.position.array, tint = geo.attributes.tint.array, look = geo.attributes.look.array;
  const drag = Math.max(0, 1 - 1.3 * dt);
  let n = 0;
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    p.age += dt;
    if (p.age >= p.life) continue; // (melted away)
    p.vx *= drag; p.vz *= drag; p.vy = p.vy * drag - 18 * dt;
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    p.size += p.grow * dt;
    pos[n * 3] = p.x; pos[n * 3 + 1] = p.y; pos[n * 3 + 2] = p.z;
    tint[n * 3] = p.color[0]; tint[n * 3 + 1] = p.color[1]; tint[n * 3 + 2] = p.color[2];
    look[n * 2] = p.size; look[n * 2 + 1] = p.alpha * (1 - p.age / p.life);
    list[n++] = p;
  }
  list.length = n;
  geo.setDrawRange(0, n);
  geo.attributes.position.needsUpdate = geo.attributes.tint.needsUpdate = geo.attributes.look.needsUpdate = true;
  w3.sprayPoints.visible = n > 0;
}

// Snow flying up from one sled. pointing = which way the sled points (radians); speed = 0 … 1;
// carve = how hard it is being steered right now (-1 … 1); deep = off the path, in deep snow;
// index = which piece of path it's on; amount = 1 for my sled, less for the others;
// charge = the carve boost building up (0 = no, 1 = ready: blue snow, 2 = even better: golden snow).
function sledSpray(sled, pointing, speed, carve, deep, index, dt, amount, charge) {
  if (speed < 0.08 || dt <= 0) return;
  const fx = Math.sin(pointing), fz = -Math.cos(pointing); // forward
  const rx = Math.cos(pointing), rz = Math.sin(pointing);  // to the sled's right
  const px = sled.position.x, py = sled.position.y + 0.3, pz = sled.position.z;
  const v = speed * RACE.maxSpeed * U3; // the sled's speed in 3D units per second
  const color = P3.sand[index] > 0.5 ? SPRAY_SAND : deep && P3.snow[index] < 0.3 ? SPRAY_DUST : SPRAY_SNOW;
  const many = (perSecond) => Math.floor(perSecond * amount * dt + Math.random());
  // 0. The carve boost is ready: bright sparks from the back of both runners.
  if (charge) {
    const glow = charge > 1 ? SPRAY_GOLD : SPRAY_BLUE;
    for (let k = many(90); k > 0; k--) {
      const s = Math.random() < 0.5 ? -1 : 1;
      addSpray(px + rx * s * 2.4, py, pz + rz * s * 2.4, fx * v * 0.7 + rx * s * Math.random() * 5, 2 + Math.random() * 6, fz * v * 0.7 + rz * s * Math.random() * 5,
        0.3 + Math.random() * 0.3, 0.9 + Math.random() * 0.8, 1.2, 1, glow);
    }
  }
  // 1. Powder trailing from the back of both runners, whenever the sled is moving.
  for (let k = many(80 * speed); k > 0; k--) {
    const s = Math.random() < 0.5 ? -1 : 1, keep = 0.55 + Math.random() * 0.25, out = s * Math.random() * 2;
    addSpray(px + rx * s * 2.4, py, pz + rz * s * 2.4, fx * v * keep + rx * out, 1.5 + Math.random() * 3.5, fz * v * keep + rz * out,
      0.45 + Math.random() * 0.45, 1.3 + Math.random() * 1.0, 2.6, 0.75, color);
  }
  // 2. Turning: a sheet of snow thrown out from the OUTSIDE runner (turn right = snow flies left).
  const hard = Math.abs(carve);
  if (hard > 0.08) {
    const side = -Math.sign(carve);
    for (let k = many(270 * hard * (0.3 + speed)); k > 0; k--) {
      const along = Math.random() * 6.5, keep = 0.6 + Math.random() * 0.25, fling = side * (5 + Math.random() * 11) * (0.5 + speed * 0.6);
      addSpray(px + rx * side * 2.6 + fx * along, py, pz + rz * side * 2.6 + fz * along, fx * v * keep + rx * fling, 3 + Math.random() * 8, fz * v * keep + rz * fling,
        0.55 + Math.random() * 0.5, 1.5 + Math.random() * 1.5, 3.4, 0.95, color);
    }
  }
  // 3. Deep snow (off the path): it flies up on both sides, all along the sled.
  if (deep) {
    for (let k = many(200 * (0.3 + speed)); k > 0; k--) {
      const s = Math.random() < 0.5 ? -1 : 1, along = Math.random() * 7.5, keep = 0.55 + Math.random() * 0.3, fling = s * (2 + Math.random() * 7);
      addSpray(px + rx * s * 2.6 + fx * along, py, pz + rz * s * 2.6 + fz * along, fx * v * keep + rx * fling, 4 + Math.random() * 7, fz * v * keep + rz * fling,
        0.5 + Math.random() * 0.5, 1.4 + Math.random() * 1.4, 3, 0.8, color);
    }
  }
}

// The gas gift: big, slow, murky green puffs pour out of the back of the sled and hang in the air.
const SPRAY_GAS = rgb3("#8fa56a"), SPRAY_GAS_DARK = rgb3("#6f8650");
function gasPuffs(sled, pointing, dt) {
  if (dt <= 0) return;
  const fx = Math.sin(pointing), fz = -Math.cos(pointing);
  const px = sled.position.x - fx * 4, py = sled.position.y + 2, pz = sled.position.z - fz * 4;
  for (let k = Math.floor(70 * dt + Math.random()); k > 0; k--) {
    addSpray(px + (Math.random() - 0.5) * 6, py + Math.random() * 3, pz + (Math.random() - 0.5) * 6,
      (Math.random() - 0.5) * 7, 1 + Math.random() * 3.5, (Math.random() - 0.5) * 7,
      1.6 + Math.random() * 1.4, 4 + Math.random() * 4, 5, 0.85, Math.random() < 0.5 ? SPRAY_GAS : SPRAY_GAS_DARK);
  }
}

// ---------- Runner tracks ----------
// Every sled leaves two thin tracks in the snow behind it, which slowly fade away. A track
// is a ribbon through the last few spots the sled was at (a new spot every TRAIL_STEP units).

const TRAIL_POINTS = 44, TRAIL_STEP = 1.8;

// tint (optional) = [red, green, blue]: I am in this sled's SLIPSTREAM, so a soft, wide band of that colour
// is painted on the snow behind it, fading out where the slipstream ends (Daniel 2026-12-14).
const DRAFT_ORANGE = [0.98, 0.55, 0.13], DRAFT_GREEN = [0.13, 0.77, 0.37];
function sledTrail(id, sled, groundY, pointing, index, off, tint) {
  const w3 = world3d;
  let trail = w3.trails.get(id);
  if (!trail) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array((TRAIL_POINTS - 1) * 18 * 3), 3));
    geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array((TRAIL_POINTS - 1) * 18 * 4), 4)); // (red, green, blue + how solid; 12 corners a step for the two tracks, 6 for the slipstream band)
    const mesh = new THREE.Mesh(geo, w3.trailPaint);
    mesh.frustumCulled = false;
    w3.scene.add(mesh);
    trail = { mesh, points: [] };
    w3.trails.set(id, trail);
  }
  const pts = trail.points;
  // (No tracks on the sand of the beach.)
  const here = { x: sled.position.x, y: groundY + 0.08, z: sled.position.z, rx: Math.cos(pointing), rz: Math.sin(pointing), solid: off ? 0 : 1 - P3.sand[index] }; // (off = flying or floating: no tracks)
  // The sled jumped somewhere else (a new race)? Start a new track.
  if (pts.length && Math.hypot(here.x - pts[0].x, here.z - pts[0].z) > 40) pts.length = 0;
  if (pts.length === 0) pts.push(here, Object.assign({}, here));
  // pts[0] is always where the sled is NOW; once it's a step away from the last fixed spot, that becomes a fixed spot too.
  pts[0] = here;
  if (Math.hypot(here.x - pts[1].x, here.z - pts[1].z) > TRAIL_STEP) {
    pts.unshift(Object.assign({}, here));
    if (pts.length > TRAIL_POINTS) pts.pop();
  }
  const pos = trail.mesh.geometry.attributes.position.array, col = trail.mesh.geometry.attributes.color.array;
  let v = 0;
  const corner = (p, runner, edge, fade) => {
    const lat = runner * 2.4 + edge * 0.17;
    pos[v * 3] = p.x + p.rx * lat; pos[v * 3 + 1] = p.y; pos[v * 3 + 2] = p.z + p.rz * lat;
    col[v * 4] = 0.56; col[v * 4 + 1] = 0.67; col[v * 4 + 2] = 0.84; col[v * 4 + 3] = fade * p.solid * 0.55;
    v++;
  };
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const fa = Math.pow(1 - i / (TRAIL_POINTS - 1), 1.6), fb = Math.pow(1 - (i + 1) / (TRAIL_POINTS - 1), 1.6); // fading toward the far end
    for (const runner of [-1, 1]) {
      corner(a, runner, -1, fa); corner(a, runner, 1, fa); corner(b, runner, 1, fb);
      corner(a, runner, -1, fa); corner(b, runner, 1, fb); corner(b, runner, -1, fb);
    }
  }
  if (tint) {
    const wide = RACE.draftSide * RW3 * 0.6, reach = RACE.draftReach * U3;
    const band = (p, side, fade) => {
      pos[v * 3] = p.x + p.rx * side * wide; pos[v * 3 + 1] = p.y + 0.01; pos[v * 3 + 2] = p.z + p.rz * side * wide;
      col[v * 4] = tint[0]; col[v * 4 + 1] = tint[1]; col[v * 4 + 2] = tint[2]; col[v * 4 + 3] = fade;
      v++;
    };
    let far = 0;
    for (let i = 0; i < pts.length - 1 && far < reach; i++) {
      const a = pts[i], b = pts[i + 1];
      const fa = 0.3 * (1 - far / reach);
      far += Math.hypot(b.x - a.x, b.z - a.z);
      const fb = 0.3 * Math.max(0, 1 - far / reach);
      band(a, -1, fa); band(a, 1, fa); band(b, 1, fb);
      band(a, -1, fa); band(b, 1, fb); band(b, -1, fb);
    }
  }
  trail.mesh.geometry.setDrawRange(0, v);
  trail.mesh.geometry.attributes.position.needsUpdate = trail.mesh.geometry.attributes.color.needsUpdate = true;
  trail.mesh.visible = true;
}

// ---------- Crashing: the tree shakes, and snow (or leaves) bursts off it ----------

// Called by race-game.js when my sled hits something. segIndex + offset say which thing;
// dir = which way my sled was pushed (-1 left, 1 right); time = the game clock;
// soft = true for a bush or a snowman (I ploughed right through it: a much bigger cloud of snow).
function race3dCrash(segIndex, offset, dir, time, soft) {
  const w3 = world3d;
  if (!w3.ready) return;
  const group = w3.pathChunks.get(Math.floor(segIndex / PATH_PIECE));
  const lat = offset * RW3;
  const x = P3.x[segIndex] + P3.cos[segIndex] * lat, z = P3.z[segIndex] + P3.sin[segIndex] * lat, y = stripHeight(segIndex, lat);
  if (group && group.userData.treeMesh) {
    const thing = group.userData.things.find((t) => t.seg === segIndex && t.offset === offset);
    if (thing) w3.shaking = { group, thing, startedAt: time, dx: -dir * P3.cos[segIndex] - P3.sin[segIndex] * 0.6, dz: -dir * P3.sin[segIndex] + P3.cos[segIndex] * 0.6 };
  }
  // A burst of snow up high, of leaves and dust lower down.
  const color = TRACK.segments[segIndex].snow > 0.3 ? SPRAY_SNOW : SPRAY_LEAF;
  const fx = Math.sin(P3.heading[segIndex]), fz = -Math.cos(P3.heading[segIndex]); // (a soft thing's snow flies on down the path, with the sled)
  for (let k = 0; k < (soft ? 150 : 80); k++) {
    addSpray(x + (Math.random() - 0.5) * 4, y + 1 + Math.random() * (soft ? 4 : 9), z + (Math.random() - 0.5) * 4,
      (Math.random() - 0.5) * 18 + (soft ? fx * 22 : 0), 2 + Math.random() * 10, (Math.random() - 0.5) * 18 + (soft ? fz * 22 : 0),
      0.8 + Math.random() * 0.6, 1 + Math.random() * 1.4, 1.6, 0.95, color);
  }
}

function updateCrashEffects(time) {
  const w3 = world3d;
  // The tree rocks back and forth, less and less.
  if (w3.shaking) {
    const { group, thing, startedAt, dx, dz } = w3.shaking;
    const t = time - startedAt;
    const alive = t >= 0 && t < 1.2 && w3.pathChunks.get(Math.floor(thing.seg / PATH_PIECE)) === group;
    const lean = alive ? 0.2 * Math.exp(-4 * t) * Math.cos(t * 20) : 0;
    const still = group.userData.still, attr = group.userData.treeMesh.geometry.attributes.position;
    for (let i = thing.start; i < thing.start + thing.count; i++) {
      const up = Math.max(0, still[i * 3 + 1] - thing.y);
      attr.array[i * 3] = still[i * 3] + dx * lean * up;
      attr.array[i * 3 + 2] = still[i * 3 + 2] + dz * lean * up;
    }
    attr.needsUpdate = true;
    if (!alive) w3.shaking = null;
  }
}

// ---------- Drawing one frame ----------
// view = {
//   along, side:  where my sled is (distance along the path in track units; sideways in road widths)
//   turn:         which way my sled points (radians, plus = right);  viewTurn: how far the camera swings with it
//   racing:       false = no sleds (the lobby: the camera just glides down the path)
//   color:        my sled's color;  bounce: my sled bumping up and down (3D units)
//   wobble:       my sled rocking after a crash;  shake: the camera shaking after a crash (0 … 1)
//   speed, carve, deep:  for the snow spray: how fast I'm going (0 … 1), how hard I'm steering (-1 … 1), am I off the path
//   air, spin, float:    my sled flying (how high), spinning out (how far round), floating in the lake
//   charge:       the carve boost building up (0, 1 or 2)
//   sleds:        the other sleds: [{ id, y, x, turn, color, name, speed, air, spin, float }]
//   things:       banana peels, mangoes, rimonim and goats: [{ id, kind, x, y, air }] (a goat also has facing, tumble, phase)
//   gate:         the question on the next gate ({ number, english, choices, wrong: the lanes I already tried }) or null
//   time:         the game clock
// }
// Returns where my sled is on the screen: { x, y, size } in screen pixels (for the snow spray).
const CAM = {}, LOOK = new (typeof THREE !== "undefined" ? THREE.Vector3 : Object)();
const onScreen = { x: 0, y: 0, size: 100 };

function drawRace3d(view, w, h) {
  const w3 = world3d;
  try {
    if (!w3.ready) initRace3d();
  } catch (error) {
    w3.failed = true;
    hideRace3d();
    reportProblem(error, "3D");
    return null;
  }
  const canvas3d = w3.renderer.domElement;
  if (canvas3d.hidden) canvas3d.hidden = false;

  // Too slow on this phone? Draw fewer dots, then a shorter distance, until it's smooth.
  const now = performance.now(), took = now - w3.lastFrameAt;
  w3.lastFrameAt = now;
  if (took > 36 && took < 250) w3.slowFrames += 1; else w3.slowFrames = Math.max(0, w3.slowFrames - 0.5);
  if (w3.slowFrames > 70 && w3.quality > 0.45) { w3.quality *= 0.8; w3.slowFrames = 0; }
  // How much game time went by since the last picture (for the snow spray).
  const dt = Math.min(0.05, Math.max(0, view.time - (w3.lastTime === undefined ? view.time : w3.lastTime)));
  w3.lastTime = view.time;

  const ratio = Math.max(0.75, Math.min(window.devicePixelRatio || 1, RACE.sharpness) * Math.min(1, w3.quality * 1.25));
  if (w3.w !== w || w3.h !== h || w3.ratio !== ratio) {
    w3.w = w; w3.h = h; w3.ratio = ratio;
    w3.renderer.setPixelRatio(ratio);
    w3.renderer.setSize(w, h, false);
    w3.camera.aspect = w / h;
    w3.camera.fov = w >= h ? RACE.camFov : 80; // (an upright phone sees less to the sides, so it gets a wider lens)
    w3.camera.updateProjectionMatrix();
    // (So a puff of snow is the right size on this screen.)
    w3.sprayPaint.uniforms.scale.value = h * ratio / (2 * Math.tan(w3.camera.fov * Math.PI / 360));
  }
  const reach = RACE.viewDistance * Math.max(0.55, w3.quality); // how far we can see, in 3D units
  w3.scene.fog.near = reach * 0.25;
  w3.scene.fog.far = reach;
  // In a cave it is dim, and the mist is dark instead of pale (fading in and out at its mouths).
  const dim = caveDepth(Math.floor(view.along / RACE.segmentLength));
  if (dim !== w3.dim) {
    w3.dim = dim;
    w3.skyLight.intensity = 0.74 * (1 - (1 - RACE.cave.dark) * dim);
    w3.sun.intensity = 0.5 * (1 - dim);
    w3.scene.fog.color.setRGB(0.863 + (0.07 - 0.863) * dim, 0.906 + (0.08 - 0.906) * dim, 0.933 + (0.12 - 0.933) * dim);
  }

  // The camera: behind and well above my sled, looking DOWN at the path ahead, so you can
  // see what is coming (RACE.camBack, camHeight, camAhead). (When the sled points right, the
  // camera swings round behind it, so the world turns around me.)
  pathSpot(view.along, view.side, SPOT);
  const sledX = SPOT.x, sledY = SPOT.y, sledZ = SPOT.z, index = SPOT.index;
  const camHeading = SPOT.heading + (view.viewTurn || 0);
  const fx = Math.sin(camHeading), fz = -Math.cos(camHeading);
  const back = w >= h ? 1 : 1.5; // (an upright phone is narrow, so the camera sits further back)
  const air = (view.air || 0) * U3; // (when my sled flies, the camera rises part of the way with it)
  let camX = sledX - fx * RACE.camBack * back, camZ = sledZ - fz * RACE.camBack * back, camY = sledY + RACE.camHeight * back + air * 0.85;
  // Never inside a ROCK formation (in a canyon, or scraping along a rock wall): the camera comes in
  // closer to the sled, as close as it takes (quickly in, slowly back out again).
  let near = 1;
  if (!P3.cave[index] && insideRock(camX, camY, camZ)) { // (not in a cave: there the whole mountain is over the path)
    for (near = 0.85; near > 0.2; near -= 0.15) if (!insideRock(sledX - fx * RACE.camBack * back * near, camY, sledZ - fz * RACE.camBack * back * near)) break;
  }
  const realDt = Math.min(0.1, Math.max(0.001, took / 1000));
  w3.camNear = w3.camNear === undefined ? near : near < w3.camNear ? Math.max(near, w3.camNear - 4 * realDt) : Math.min(near, w3.camNear + 0.7 * realDt);
  camX = sledX - fx * RACE.camBack * back * w3.camNear;
  camZ = sledZ - fz * RACE.camBack * back * w3.camNear;
  // Never inside the mountain (a wall beside a bend, or a hilltop just behind me).
  camY = Math.max(camY, landAt(camX, camZ).h + 2.6);
  if (view.free) {
    // Off the path: the camera looks at the ground ahead of the sled, whichever way it is heading.
    camY = Math.max(camY, worldHeight(camX, camZ, index) + 3.2);
    CAM.y = Math.max(sledY - 12, Math.min(sledY + 4, worldHeight(sledX + fx * RACE.camAhead * U3, sledZ + fz * RACE.camAhead * U3, index))); // (never tipped so far up or down that my sled leaves the picture)
  } else {
    pathSpot(view.along - 1500, view.side, CAM, true);
    camY = Math.max(camY, CAM.y + 3.2);
    pathSpot(view.along + RACE.camAhead, view.side * 0.6, CAM, true);
  }
  const shake = (view.shake || 0) * 0.5;
  w3.camera.position.set(camX + (Math.random() - 0.5) * shake, camY + (Math.random() - 0.5) * shake, camZ);
  LOOK.set(sledX + fx * RACE.camAhead * U3, CAM.y + 1 + air * 0.6, sledZ + fz * RACE.camAhead * U3);
  w3.camera.lookAt(LOOK);
  w3.sky.position.copy(w3.camera.position);

  // Build the world around here (the first time, all of it at once).
  updatePath(index, Math.ceil(reach / SEG3), sledX, sledZ);
  updateLand(camX + fx * reach * 0.35, camZ + fz * reach * 0.35, reach * 0.8, !w3.builtOnce);
  w3.builtOnce = true;

  // Gates: the one my question is on shows the word and the 3 answers; the others show "?".
  for (const gate of w3.gates) {
    gate.group.visible = gate.index > index - 30 && gate.index < index + reach / SEG3 + 20;
    const mine = view.gate && view.gate.number === gate.number ? view.gate : null;
    const shown = mine ? mine.english + "|" + mine.choices.join("|") + "|" + (mine.wrong || []).join("") : "";
    // (A gate my sled has just gone through keeps its words: the camera is behind the sled, so it
    // still sees that gate for a moment. Before, it turned to "?" right in front of me. Bug report 2026-12-12.)
    const passed = !mine && gate.shown && gate.index <= index + 1;
    if (shown !== gate.shown && !passed) {
      gate.shown = shown;
      const u = gate.board.userData;
      paintGate(u.g, u.pxWide, u.pxTall, mine);
      u.picture.needsUpdate = true;
    }
  }
  for (const sign of w3.signs) sign.group.visible = sign.index > index - 30 && sign.index < index + reach / SEG3 + 20;
  updateItems(view);

  // The sleds.
  const seen = new Set();
  const place = (id, color, o, name, carve, deep, amount, charge, tint) => {
    let sled = w3.sleds.get(id);
    const look = o.look || "none";
    if (sled && (sled.userData.color !== color || sled.userData.look !== look)) { disposeGroup(sled); sled = null; }
    if (!sled) { sled = makeSled(color, look); w3.sleds.set(id, sled); }
    o.carve = carve;
    poseSled(sled, o, view.time, dt);
    // Its tracks in the snow, and the snow it sprays up (not while it is flying, or floating in the lake).
    const off = o.air > 30 || Boolean(o.float);
    sledTrail(id, sled, SPOT.y, SPOT.heading + o.turn, SPOT.index, off, tint);
    if (!off) sledSpray(sled, SPOT.heading + o.turn, o.speed, carve, deep, SPOT.index, dt, amount * Math.max(0.5, w3.quality), charge);
    if (o.gas) gasPuffs(sled, SPOT.heading + o.turn, dt); // (the gas gift: a thick cloud pours out behind it)
    // SAVTA in her basket on the front, whacking with her celery (the Savta gift, Daniel 2026-12-21).
    const u = sled.userData;
    if (o.savta) {
      if (!u.savta) u.savta = makeSavta(sled);
      u.savta.visible = true;
      animateSavta(u.savta, view.time + (id === "me" ? 0 : id.length));
    } else if (u.savta) u.savta.visible = false;
    sled.position.y += o.bounce || 0;
    seen.add(id);
    if (name) {
      const label = nameLabel(name);
      label.position.set(sled.position.x, sled.position.y + sled.userData.tall, sled.position.z);
      label.visible = true;
      seen.add("label:" + name);
    }
  };
  if (view.racing) {
    place("me", view.color, {
      along: view.along, side: view.side, turn: view.turn, wobble: view.wobble, bounce: view.bounce,
      air: view.air || 0, spin: view.spin || 0, float: view.float, speed: view.speed || 0, gas: view.gas, savta: view.savta, look: view.look, twist: view.twist,
    }, null, view.carve || 0, view.deep, 1, view.charge || 0);
    for (const other of view.sleds) {
      // (Nobody tells us how hard another sled is steering, so we work it out from how fast it's turning.)
      const sled = w3.sleds.get(other.id), before = sled ? sled.userData : null;
      const turning = before && before.lastTurn !== undefined && dt > 0 ? (other.turn - before.lastTurn) / dt / (RACE.turnRate * RACE.maxTurn) : 0;
      const carve = ((before && before.carve) || 0) * 0.85 + Math.max(-1, Math.min(1, turning)) * 0.15;
      const deep = offThePath(findSegment(other.y), other.x);
      place(other.id, other.color, {
        along: other.y, side: other.x, turn: other.turn, wobble: 0, bounce: 0,
        air: other.air || 0, spin: other.spin || 0, float: other.float, speed: other.speed || 0, gas: other.gas, savta: other.savta, look: other.look,
      }, other.name, carve, deep, 0.6, 0, view.draft && view.draft.id === other.id ? (view.draft.on ? DRAFT_GREEN : DRAFT_ORANGE) : null);
      const now = w3.sleds.get(other.id).userData;
      now.lastTurn = other.turn; now.carve = carve;
    }
  }
  for (const [id, sled] of w3.sleds) if (!seen.has(id)) sled.visible = false;
  for (const [id, trail] of w3.trails) if (!seen.has(id)) { trail.mesh.visible = false; trail.points.length = 0; }
  for (const [name, label] of w3.labels) if (!seen.has("label:" + name)) label.visible = false;

  updateCrashEffects(view.time);
  updateSpray(dt);
  w3.renderer.render(w3.scene, w3.camera);

  // Where my sled ended up on the screen.
  LOOK.set(sledX, sledY, sledZ).project(w3.camera);
  onScreen.x = (LOOK.x + 1) / 2 * w;
  onScreen.y = (1 - LOOK.y) / 2 * h;
  LOOK.set(sledX + P3.cos[index] * 6, sledY, sledZ + P3.sin[index] * 6).project(w3.camera);
  onScreen.size = Math.abs((LOOK.x + 1) / 2 * w - onScreen.x);
  return onScreen;
}
