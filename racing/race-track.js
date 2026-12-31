// race-track.js — the path for Mt Hermon Racing: one long ride from the snowy top of
// Mt Hermon all the way down to the Kinneret (no laps).
//
// The path is a long row of short, straight pieces called "segments" (RACE.segmentLength
// long each, settings in race-rules.js). Each segment can bend left or right a little ("curve")
// and go down or up ("y" = height). Put thousands of them in a row and you get a curvy
// mountain path. Each segment also knows:
//   width  how wide the path is there (narrow, but much wider at the answer gates)
//   zone   which part of the ride it is in: "top", "woods", "bridge", "face", "hills", "valley", "beach"
//   snow   how snowy the ground beside the path is (1 = all snow at the top, 0 = no snow lower down)
//   sand   0 = a snowy path, 1 = the sandy beach at the Kinneret
//   water  true = the lake itself (past the finish line)
//   island 0 = normal; more = the path is split here, and this is half the width of the island
//          in the middle (rocks and trees: slow, like being off the path). islandAt = where the
//          island's middle is across the path (0 = right in the middle)
//   bank   0 = flat; -1 … 1 = this bend is TILTED like a bowl, so you can zoom round it
//   bridge  true = this piece is on a bridge (walls on both sides); under = it runs under a bridge
//   ramps  the snow jumps on this piece (most pieces have none)
//
// THE RIDE, from top to bottom (it is written out piece by piece further down):
//   1. the snowfield on top, then a fairly straight downhill
//   2. a very sharp bend (skid!) into deep woods: a path between GIANT trees, with one sharp bend
//      after another, places where the path splits, and a secret shortcut behind the trees
//   3. out of the woods over a BRIDGE, round in a big loop, and through the TUNNEL under that bridge
//   3b. THE SHELF: a long ride along a shelf in the mountainside, a rock wall on one side and a cliff to fall off on the other (gate 6 is on it)
//   4. the side of a steep mountain: a big wide curve (or the bumpy shortcut down the face), the cliff jump, then THE zigzag (5 legs)
//   4b. THE CAVE: through a rock mountain, past 7 gates (gates 8 to 14). When you come out, the snow is gone
//   4c. a second shelf (gate 13 is on it), then the mountain levels out
//   5. a second loop (bridge + tunnel), tilted like a bowl
//   6. hills, with the path weaving between them (jumps off some of the hills, hairpins, a secret shortcut)
//   7. a third loop (bridge + tunnel)
//   8. the last stretch down to the beach (one more secret shortcut), and the big ramp into the Kinneret
//
// Things beside the path (bushes, rocks, trees, snowmen) are "sprites": each one sits on a
// segment, at a sideways spot called "offset", measured in RACE.roadWidth from the middle
// (0 = the middle, minus = left, plus = right).
//
// Every phone builds exactly the same path, because the "random" numbers below always
// come out the same (they start from the same seed).

const TRACK_DATA = {
  segments: [],
  length: 0,  // the whole path, start to lake (track units)
  startZ: 0,  // where the start line is
  finishZ: 0, // where the finish line is (on the beach)
  gates: [],  // the answer gates, in order down the path: { number, index (which segment it stands on), z, center + half (where its 3 lanes are across the path, and half their width) }. They are all the same size, right across the path
  ramps: [],  // snow jumps: { index (the segment it starts on), length (segments), z0, z1 (its top edge), offset + half (where it is across the path, and half its width), height, kind ("snow", "hill" or "pier") }
  forks: [],  // places where the path splits in two around an island: { from, to (segments), kind ("woods", "hill", "face" or "secret"), jumpSide (-1 / 1: the side with the jumps, 0 = none), fastSide (-1 / 1: the shortcut side, where sleds go faster; 0 = none), fastSpeed (how much faster), secretSide (-1 / 1: the side a SECRET shortcut is hidden on; 0 = not a secret one) }
  goats: [],  // mountain goats wandering about on the path: { id, z (where it lives), range (how far it walks to each side), speed, phase }
  llamas: [], // llamas standing on the path (Daniel 2026-12-21): { id, z (where), x (sideways, road widths), phase (a few seconds: so they don't all turn their heads together) }
  drops: [],  // the falling stalactites in the cavern: { id, index, z, x (sideways, in road widths), phase } (see dropSpot)
  layout: null,   // where every piece of the path is on the map: { x, z, heading } (lists; in 3D units: one track unit = 0.01)
  crossings: [],  // the places where the path crosses over itself (one for each loop): { upper, lower (the two segments, one above the other), bridge: [from, to], tunnel: [from, to] (the pieces that run under the bridge), drop (how far below the bridge the path under it is) }. A segment on a bridge has `crossing` = its one
  waterZ: 0,  // where the Kinneret starts
  zigzags: [], // the zigzags down the mountainside: { legs: [{ from, to (segments), side (which side the next leg is on: -1 / 1), gap (the segment where there is a gap in the rocks along its bank) }] }
  caves: [],   // the caves: { from, to (segments) }. Every piece of path inside one has `cave` = true
  cliffs: [],  // the cliff jumps: { index (the piece of path that drops straight down: its near end is the edge), z (where the edge is), drop (how far down, track units) }
  trails: [],  // the secret trails: narrow ways off the path, across the mountainside: { kind, half (half its width), x + z (its points on the map, one every `step`), count, length, hills, … }
  grid: null,  // the map cut into squares, each with the path points in it (to find the path near a spot quickly)
  solids: null, // the same, with every solid thing (tree, rock, bush…) in each square: { x, z, r (how wide), tall, soft, rock, seg, offset }
};

// How big each kind of sprite is in the world (width, height), whether a sled runs into
// it (solid), and how wide the part you actually hit is (hit: a tree's trunk, a whole rock).
// soft = you plough right through it in a spray of snow, only slower (a bush, a snowman);
// the other solid things are HARD: clack! (a tree, a rock, a cabin).
// (race-draw.js paints them flat; race-3d.js builds them in 3D.)
const SPRITE_SIZES = {
  bush:     { w: 760,  h: 460,  solid: true, soft: true, hit: 560 },
  bushSnow: { w: 760,  h: 500,  solid: true, soft: true, hit: 560 },
  oak:      { w: 1400, h: 1500, solid: true, hit: 260 },
  oakSnow:  { w: 1400, h: 1500, solid: true, hit: 260 },
  pineSnow: { w: 1000, h: 2200, solid: true, hit: 220 }, // a BABY tree of the deep woods: these stand ON the path, to dodge
  giantPine: { w: 2800, h: 7500, solid: true, hit: 460 }, // a GIANT tree of the deep woods: they tower over the path on both sides (as tall as a 10-floor building)
  thicket:     { w: 1700, h: 1100, solid: false },        // big bushes that hide the ends of a secret shortcut (you ride right through them)
  thicketSnow: { w: 1700, h: 1100, solid: false },
  olive:    { w: 1300, h: 1100, solid: true, hit: 300 },
  almond:   { w: 1300, h: 1300, solid: true, hit: 200 }, // an almond tree in blossom (they flower in winter, around Tu BiShvat)
  palm:     { w: 1000, h: 2300, solid: true, hit: 180 },
  rock:     { w: 700,  h: 400,  solid: true, hit: 620, rock: true }, // rock = it slows a sled much more than a tree does (RACE.rockHitSpeed)
  rockSnow: { w: 700,  h: 430,  solid: true, hit: 620, rock: true },
  snowman:  { w: 480,  h: 720,  solid: true, soft: true, hit: 400 },
  cabin:    { w: 1800, h: 1350, solid: true, hit: 1500 },
  sign:     { w: 1300, h: 1000, solid: true, hit: 1100 },
  pole:     { w: 70,   h: 650,  solid: false }, // orange-tipped snow poles that mark the path's edge
  reeds:    { w: 650,  h: 520,  solid: false },
};

// The segment at a distance along the path. (Before the start or past the lake: the first or last one.)
function findSegment(z) {
  const index = Math.floor(z / RACE.segmentLength);
  return TRACK.segments[Math.max(0, Math.min(TRACK.segments.length - 1, index))];
}

// How far along the race a distance is: 0 = the start line, 1 = the finish line.
function trackProgress(z) {
  return Math.max(0, Math.min(1, (z - TRACK.startZ) / (TRACK.finishZ - TRACK.startZ)));
}

// ---------- Built only when a race needs it (2026-12-31) ----------
// Making the mountain takes a moment (1 to 8 seconds, the older the phone the longer). It used to happen while the page
// opened, on EVERY page: no button worked until it was done. Now:
//   * nothing happens until somebody looks at TRACK: the first look builds all of it (the little "getters" below);
//   * on Mt Hermon Racing it is made in thin slices while the home screen shows (trackInBackground), so taps still work;
//   * trackReady(then) = go on when it is finished, with the loading sign if there is anything left to do.
// buildTrack is a function* ("generator"): each `yield` in it is a spot where it may stop for a moment.
let TRACK = {};
let trackDone = false, trackMaking = null, trackInside = false;
for (const key of [...Object.keys(TRACK_DATA), "crags", "mounts", "canyons"]) {
  Object.defineProperty(TRACK, key, {
    get() { if (!trackInside) while (!trackBuildStep(1000)); return TRACK_DATA[key]; },
    set(value) { TRACK_DATA[key] = value; },
  });
}
// Work on it for about `ms` milliseconds. true = finished.
function trackBuildStep(ms) {
  if (trackDone) return true;
  if (!trackMaking) trackMaking = buildTrack();
  const until = performance.now() + ms;
  trackInside = true;
  try {
    do {
      if (trackMaking.next().done) { trackDone = true; trackMaking = null; TRACK = TRACK_DATA; }
    } while (!trackDone && performance.now() < until);
  } finally { trackInside = false; }
  return trackDone;
}
function trackInBackground() { if (!trackBuildStep(8)) setTimeout(trackInBackground, 12); }
function trackReady(then) {
  if (trackDone) { then(); return; }
  loadingShow("Building the mountain…", "בּוֹנִים אֶת הָהָר…");
  const go = () => { if (!trackBuildStep(50)) { setTimeout(go, 0); return; } loadingHide(); then(); };
  afterPaint(go);
}

function* buildTrack() {
  let work = 0; // (counts the slow steps, to stop for a moment every few)
  const segments = TRACK.segments;
  const L = RACE.segmentLength;
  const K = RACE.bend3d / L; // how much one segment turns the path (in radians), for each 1 of "curve"

  // "Random" numbers that come out the same on every phone (a seeded random generator).
  let seed = 11;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // A smooth change from 0 to 1 (no sudden jolts).
  const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

  // What the pieces being built right now are like. (The ride below changes these as it goes.)
  let width = RACE.fieldWidth; // half the width of the path (the start is a big open snowfield)
  let zone = "top";            // which part of the ride this is
  let snow = 1;                // how snowy it is here

  // One new segment. `steep` = how much it drops (0.1 = gentle, 0.2 = steep, 0 = flat).
  // `more` = anything special about it, like { calm: true } (no bumps, no trees ON the path,
  // no jumps, no goats: for the gates, the bridge and the tunnel).
  function addSegment(curve, steep, more) {
    const n = segments.length;
    const seg = {
      index: n,
      // p1 = the near end of this piece, p2 = the far end. (Heights are filled in later; camera + screen while drawing.)
      p1: { world: { y: 0, z: n * L }, camera: {}, screen: {} },
      p2: { world: { y: 0, z: (n + 1) * L }, camera: {}, screen: {} },
      curve, steep,
      sprites: [],
      dark: Math.floor(n / 3) % 2 === 1, // light and dark stripes, so you can feel the speed
      width: RACE.pathWidth,
      baseWidth: width, // (how wide this piece was planned; smoothed into `width` later)
      zone, snow, sand: 0, water: false,
      island: 0, islandAt: 0, bank: 0,
    };
    if (more) Object.assign(seg, more);
    segments.push(seg);
    return seg;
  }

  // A straight stretch, n segments long.
  function straight(n, steep, more) {
    for (let k = 0; k < n; k++) addSegment(0, steep, more);
  }

  // A bend. degrees = how far round it goes (plus = to the right, minus = to the left; 90 = a
  // square corner, 270 = three quarters of a circle). sharp = how tight it is (2 = a lazy
  // curve, 6 = a real bend, 11 and up = so sharp you have to skid). It eases in and out, and
  // it always turns the path by exactly that many degrees.
  // `more.banked` = this bend is tilted like a bowl (you can zoom round it).
  function turn(degrees, sharp, steep, more) {
    const radians = Math.abs(degrees) * Math.PI / 180, way = Math.sign(degrees);
    const need = radians / (sharp * K); // how many segments it takes at full sharpness
    const ease = Math.max(3, Math.min(14, Math.round(need * 0.3)));
    const hold = Math.max(0, Math.round(need - ease));
    const strength = []; // how hard each segment bends: 0 … 1
    for (let k = 0; k < ease; k++) strength.push(smooth((k + 1) / (ease + 1)));
    for (let k = 0; k < hold; k++) strength.push(1);
    for (let k = ease - 1; k >= 0; k--) strength.push(smooth((k + 1) / (ease + 1)));
    const curve = way * radians / (K * strength.reduce((sum, s) => sum + s, 0));
    for (const s of strength) {
      const seg = addSegment(curve * s, steep, more);
      // In the hills, a hill stands on the inside of every bend (the path weaves between them).
      if (zone === "hills" && !(more && more.zig)) { seg.wallR = way > 0 ? 0.9 : -0.35; seg.wallL = way > 0 ? -0.35 : 0.9; }
      if (more && more.banked) seg.bank = way * s;
    }
  }

  // An answer gate: a straight, wide, gently sloping stretch, with the gate in the middle.
  // (zone = how long that stretch is. Several gates in a row on one long straight use RACE.gateZoneShort.)
  function gate(zone = RACE.gateZone, more) {
    const before = width;
    width = RACE.gateWidth;
    const index = segments.length + Math.floor(zone / 2);
    straight(zone, 0.04, { calm: true, ...more });
    TRACK.gates.push({ number: TRACK.gates.length, index, z: index * L, center: 0, half: RACE.gateWidth });
    width = before;
  }

  // A place where the path SPLITS in two around an island, and joins up again further down.
  // kind: "woods" (two ways through the trees, one with small jumps), "hill" (one way goes up
  // a hill and jumps off it), "face" (a wide easy way, or the bumpy shortcut down the mountain face)
  // or "secret" (a narrow, fast way hidden behind a row of trees along one edge of the path, with
  // rocks in it to skid round. For "face" and "secret", the side given is the shortcut's side).
  // `build` lays down the pieces of path the split runs along.
  function fork(kind, jumpSide, build) {
    const before = width;
    const shortcut = kind === "face" || kind === "secret";
    width = kind === "face" ? RACE.faceWidth : kind === "secret" ? RACE.secretWidth : RACE.forkWidth;
    const f = {
      from: segments.length, to: 0, kind, jumpSide: shortcut ? 0 : jumpSide, fastSide: shortcut ? jumpSide : 0,
      fastSpeed: kind === "secret" ? RACE.secretSpeed : RACE.faceSpeed, secretSide: kind === "secret" ? jumpSide : 0,
    };
    build();
    f.to = segments.length;
    TRACK.forks.push(f);
    width = before;
  }

  // ===================== THE RIDE =====================
  // (To change the path, change the pieces here. Every piece is: how far or how many degrees,
  // how sharp, how steep. Then check the map: the test page draws it.)

  // A LOOP: over a stone bridge, round three quarters of a circle (way = 1 to the right, -1 to
  // the left), and back UNDER that same bridge. (It turns exactly 270 degrees, so the path
  // comes back and crosses under itself.) `banked` = the loop is tilted like a bowl.
  const loops = [];
  function loop(way, sharp, banked) {
    const widthBefore = width, zoneBefore = zone;
    zone = "bridge";
    width = RACE.pathWidth;
    const c = { upperFrom: segments.length, upperTo: 0, lowerFrom: 0, lowerTo: 0 };
    straight(60, 0.02, { calm: true });       // …the bridge is on this stretch
    c.upperTo = segments.length;
    width = 1.25;
    turn(way * 270, sharp, 0.065, { calm: true, banked }); // (nearly level, so the bridge is not far overhead when you come back under it)
    width = RACE.pathWidth;
    c.lowerFrom = segments.length;
    straight(60, 0.08, { calm: true });       // …and this one runs under it
    c.lowerTo = segments.length;
    loops.push(c);
    width = widthBefore;
    zone = zoneBefore;
  }

  // A ZIGZAG down the mountainside: straight stretches ("legs") joined by hairpins that turn
  // nearly right round (so tight that only a skid gets round them). Each leg runs back below the
  // one before it, like a Z. A row of rocks stands along the bank between two legs, with one
  // GAP in it somewhere: a secret way to drop straight down to the next leg.
  // legs = how many stretches; way = which way the first hairpin turns (1 right, -1 left).
  function zigzag(legs, way, legLength, sharp, steep) {
    const widthBefore = width;
    width = RACE.zigWidth;
    const z = { legs: [] };
    for (let k = 0; k < legs; k++) {
      const from = segments.length;
      straight(legLength, steep, { zig: true });
      z.legs.push({ from, to: segments.length, side: way, gap: 0 }); // (side = where the next leg is: its downhill bank)
      if (k < legs - 1) { turn(way * 160, sharp, steep * 0.8, { zig: true }); way = -way; } // (not quite right round: the legs open out like a Z)
    }
    TRACK.zigzags.push(z);
    width = widthBefore;
  }

  // (Places the secret trails start and end: filled in as the ride is laid down.)
  const mark = {};

  yield;
  // ----- 1. The top of the mountain: a big snowfield, the first gate, then winding down toward the woods -----
  straight(90, 0, { calm: true }); // the start, on top of the mountain
  TRACK.startZ = 40 * L;
  turn(12, 1.2, 0.12);
  width = RACE.wideWidth;
  turn(-20, 1.5, 0.14);
  width = RACE.pathWidth + 0.15;
  gate();                                   // gate 1
  // (Along here a hidden trail leaves the path on the left and goes over the hills beside it.)
  const hillSide = { wallL: 0.12 };
  mark.hillFrom = segments.length + 12;
  turn(35, 5, 0.18, hillSide);
  turn(-50, 6, 0.2, hillSide);
  turn(40, 6, 0.2, hillSide);
  turn(-25, 4, 0.18, hillSide);
  mark.hillTo = segments.length - 6;
  straight(25, 0.2);
  gate();                                   // a gate before the woods (Daniel 2026-12-09: more gates in the middle of the race)

  yield;
  // ----- 2. The deep woods: a path between giant trees, hairpins and a zigzag (skid!) -----
  zone = "woods";
  width = 1.15;
  mark.woods1 = [segments.length, 0];
  turn(100, 22, 0.1);                       // (a hidden trail cuts across the inside of this hairpin, through the trees)
  mark.woods1[1] = segments.length;
  turn(-60, 9, 0.12);
  turn(70, 10, 0.12);
  zigzag(3, -1, 45, 24, 0.12);
  turn(-40, 6, 0.12);
  gate();                                   // gate 2, in a clearing in the woods
  turn(-90, 22, 0.1);
  straight(25, 0.12);
  fork("woods", 1, () => { straight(20, 0.14); turn(40, 3, 0.15); straight(25, 0.14); });
  gate();                                   // a gate on the straight through the woods
  mark.woods2 = [segments.length, 0];
  turn(110, 23, 0.1);                       // (and another one here)
  mark.woods2[1] = segments.length;
  turn(-70, 10, 0.12);
  turn(60, 9, 0.12);
  gate();                                   // gate 3
  width = 1.0;
  straight(15, 0.1);

  yield;
  // ----- 3. Out of the woods: the first loop (over the bridge, round to the right, back under it) -----
  snow = 0.85;
  loop(1, 12);

  yield;
  // ----- 3b. THE SHELF (Daniel 2026-12-16: "cruising along on the side of a small cliff is very cool…
  // it should become a much larger part of the race"): a long ride along a shelf cut into the
  // mountainside. A rock wall stands right beside the path on one side, and on the other the ground
  // ends in a cliff a little way past the path's edge: ride off the path there and you fall.
  // (shelf = which side the DROP is on: -1 left, 1 right. race-3d.js builds the wall and the cliff;
  // how tall and how close: RACE.rock.shelf….)
  const shelf = (side) => ({ shelf: side, wallL: side < 0 ? -0.3 : 0.45, wallR: side < 0 ? 0.45 : -0.3 });
  zone = "face";
  snow = 0.7;
  width = RACE.shelfWidth;
  const ledge = shelf(-1);
  straight(30, 0.1, ledge);
  turn(30, 3, 0.13, ledge);
  straight(35, 0.13, ledge);
  turn(-45, 3.5, 0.14, ledge);
  straight(25, 0.12, ledge);
  gate(RACE.gateZone, ledge);               // a gate on the shelf
  turn(35, 3, 0.14, ledge);
  straight(30, 0.13, ledge);
  turn(-20, 2.5, 0.12, ledge);
  straight(30, 0.1, ledge);

  yield;
  // ----- 4. The side of a steep mountain: the big curve or its shortcut, then THE zigzag all the way down the face -----
  snow = 0.6;
  width = RACE.wideWidth;
  const cliff = { wallL: -1, wallR: 1 };     // the wall on the right, the drop on the left
  straight(20, 0.1, cliff);
  gate();                                   // gate 4
  // The big curve (wide and easy), or the shortcut down the face on its inside (narrow, full
  // of rocks and trees, but faster).
  fork("face", -1, () => { straight(15, 0.16, cliff); turn(-70, 3.2, 0.18, cliff); straight(15, 0.16, cliff); });
  // THE CLIFF JUMP (Daniel 2026-12-14): a straight to the edge of a cliff, everyone flies off it, and
  // lands on the straight below. (Calm: no bumps, jumps, goats or trees on the path, so every
  // flight is clean. The drop itself is made under "Heights" below.)
  straight(RACE.cliffApproach, 0.15, { ...cliff, calm: true });
  TRACK.cliffs.push({ index: segments.length, z: segments.length * L, drop: RACE.cliffDrop }); // (the first piece below it is the one that drops)
  straight(RACE.cliffLanding, 0.15, { ...cliff, calm: true });
  zigzag(5, -1, 55, 24, 0.13);
  straight(60, 0.12);

  yield;
  // ----- 4b. THE CAVE (Daniel 2026-12-16: "After the switchbacks, the path should go into an
  // underground mountain cave for a good amount of time, maybe 4 or 5 question gates"): the path
  // rides into a rock mountain and winds through it, past 7 gates (twice as long since 2026-12-18: Daniel). Nobody leaves the path in there
  // (walled), and it is calm (no bumps, jumps, goats or trees). race-3d.js builds the mountain
  // over it and the cave itself (buildCavePiece); how big: RACE.cave.
  const cave = { from: segments.length, to: 0 };
  const inCave = { cave: true, calm: true, walled: true, wallL: 0.15, wallR: 0.15 };
  const widthBeforeCave = width;
  zone = "cave";
  // (Daniel 2026-12-18: "instead of a uniform road … less constant, with more narrowing and widening, and ups and
  // downs and lefts and rights". So between the gates the bridge squeezes down to a narrow rib of rock and opens
  // out to a wide deck, dives and climbs back up a rise, and wiggles left and right. `width` is smoothed over
  // about 20 pieces each way and the slope too, so each stretch here is long enough to be felt.)
  const NARROW = 0.85, WIDE = 1.75;
  width = RACE.pathWidth + 0.15;
  straight(24, 0.1, inCave);                // in through the mouth
  gate(RACE.gateZone, inCave);              // cave gate 1
  width = NARROW;
  turn(40, 4.5, 0.2, inCave);               // a narrow dive…
  turn(-28, 5, 0.22, inCave);
  width = WIDE;
  turn(28, 5, -0.07, inCave);               // …up a wide rise…
  straight(16, -0.06, inCave);
  width = RACE.pathWidth;
  turn(-60, 4.5, 0.1, inCave);
  gate(RACE.gateZone, inCave);              // cave gate 2
  width = NARROW;
  turn(50, 5, 0.2, inCave);
  width = WIDE;
  turn(-32, 5, -0.06, inCave);
  width = RACE.pathWidth;
  turn(32, 5, 0.16, inCave);
  gate(RACE.gateZone, inCave);              // cave gate 3
  width = NARROW + 0.1;
  turn(-80, 4.5, 0.18, inCave);
  snow = 0;                                 // (by the time you come out, the snow is gone: Daniel 2026-12-16)
  width = WIDE;
  straight(22, -0.08, inCave);              // up and over a hump
  width = NARROW;
  turn(36, 5, 0.22, inCave);                // and a narrow S down its far side
  turn(-36, 5, 0.2, inCave);
  width = RACE.pathWidth + 0.15;
  turn(70, 4.5, 0.04, inCave);
  gate(RACE.gateZone, inCave);              // cave gate 4
  width = NARROW;
  turn(-40, 4, 0.2, inCave);
  width = WIDE;
  turn(30, 5.5, -0.07, inCave);
  width = RACE.pathWidth - 0.15;
  turn(-30, 5.5, 0.22, inCave);
  gate(RACE.gateZone, inCave);              // cave gate 5
  width = WIDE;
  turn(60, 4.5, 0.02, inCave);
  width = NARROW;
  straight(26, 0.26, inCave);               // the big dive, on a thin rib of rock
  width = WIDE;
  straight(20, -0.09, inCave);
  width = RACE.pathWidth;
  turn(-70, 4.5, 0.12, inCave);
  gate(RACE.gateZone, inCave);              // cave gate 6
  width = NARROW + 0.1;
  turn(30, 3.5, 0.2, inCave);
  width = WIDE;
  turn(-30, 6, -0.05, inCave);
  width = RACE.pathWidth;
  turn(30, 6, 0.16, inCave);
  gate(RACE.gateZone, inCave);              // cave gate 7
  width = RACE.pathWidth + 0.15;
  straight(24, 0.1, inCave);                // and out into the daylight
  cave.to = segments.length;
  TRACK.caves.push(cave);

  yield;
  // ----- 4c. Out of the cave: no more snow, and another shelf (the drop is on the right this time) -----
  zone = "face";
  straight(30, 0.1);                        // (a little open ground first: room to steer back to the middle after the last cave gate)
  width = RACE.shelfWidth;
  const ledge2 = shelf(1);
  straight(30, 0.12, ledge2);
  turn(-30, 3, 0.13, ledge2);
  gate(RACE.gateZone, ledge2);              // a gate on the second shelf
  turn(30, 3, 0.12, ledge2);
  straight(25, 0.1, ledge2);
  width = widthBeforeCave;
  straight(40, 0.06);                       // …and the mountain levels out

  yield;
  // ----- 5. The second loop: to the left, and tilted like a bowl (zoom!) -----
  loop(-1, 12, true);
  gate();                                   // a gate on the straight out of the loop

  yield;
  // ----- 6. The hills: the path weaves between them; a jump off a hill, a corner with a secret cut, another zigzag -----
  zone = "hills";
  width = 1.1;
  turn(-80, 7, 0.12);
  turn(70, 8, 0.12);
  fork("hill", 1, () => { straight(30, 0.13); turn(30, 2.5, 0.14); straight(60, 0.13); });
  gate();                                   // a gate between the hills
  turn(60, 6.5, 0.14, { banked: true });    // a tilted bend: zoom!
  mark.corner = [segments.length, 0];
  turn(-110, 22, 0.12);                     // a very sharp corner (a hidden trail cuts across the inside of it)
  mark.corner[1] = segments.length;
  gate();                                   // gate 6
  zigzag(3, 1, 50, 24, 0.12);
  turn(-60, 7, 0.12);
  turn(80, 7.5, 0.14, { banked: true });    // another tilted bend
  gate();                                   // gate 7

  yield;
  // ----- 7. The third loop -----
  loop(1, 12);
  gate();                                   // a gate on the way out of the third loop

  yield;
  // ----- 8. The last stretch down to the Kinneret: one more zigzag -----
  zone = "valley";
  width = RACE.pathWidth;
  turn(-40, 5, 0.12);
  turn(50, 6, 0.1);
  gate();                                   // gate 8
  zigzag(3, -1, 45, 24, 0.1);
  turn(40, 5, 0.08);
  gate();
  turn(-15, 2.5, 0.05);
  // The long straight down to the lake, with the last gate in the middle of it. (It had three gates
  // in a row: Daniel 2026-12-09, too many at the end. The straight is just as long as before.)
  const lastWidth = width;
  width = RACE.gateWidth;
  straight(RACE.gateZoneShort, 0.04, { calm: true });
  width = lastWidth;
  gate(RACE.gateZoneShort);                 // the last gate (21 in all; each gate's number is on a small yellow tag on its beam: race-3d.js makeGates)
  width = RACE.gateWidth;
  straight(RACE.gateZoneShort, 0.04, { calm: true });
  width = lastWidth;
  straight(20, 0.015, { calm: true });      // flattening out by the lake
  zone = "beach";
  width = RACE.startWidth;
  const beachStart = segments.length;
  straight(140, 0, { calm: true });         // the beach
  const waterIndex = segments.length;
  // The beach ends in a big wooden ramp, and the finish line is right at the foot of it:
  // you cross the line, shoot up the ramp and fly into the Kinneret!
  const finishIndex = waterIndex - RACE.lakeRampLength - 3;
  TRACK.waterZ = waterIndex * L;
  straight(RACE.drawDistance + 20, 0, { calm: true }); // the Kinneret itself
  TRACK.finishZ = finishIndex * L;
  TRACK.length = segments.length * L;
  const N = segments.length;

  // ===================== Turning the pieces into a mountain =====================

  yield;
  // ----- Heights -----
  // Each piece said how steep it is. Smooth that out (so slopes change gently), then add it
  // all up, going down from the top.
  const steepSum = new Float64Array(N + 1);
  for (let n = 0; n < N; n++) steepSum[n + 1] = steepSum[n] + segments[n].steep;
  const height = new Float64Array(N + 1);
  for (let n = 0; n < N; n++) {
    const a = Math.max(0, n - 12), b = Math.min(N, n + 13);
    height[n + 1] = height[n] - (steepSum[b] - steepSum[a]) / (b - a) * L;
  }
  // Hills and dips (like a roller coaster, while still going down the mountain overall).
  // Each one is a smooth bump up (or a dip down). None on the calm pieces (gates, bridge, tunnel).
  const bump = new Float64Array(N + 1);
  for (let at = 130; at < beachStart - 210;) {
    const length = 90 + Math.floor(random() * 90); // (long and smooth, so the slopes are never too steep)
    let calm = false;
    for (let k = at - 15; k <= at + length + 15; k++) if (segments[k].calm) calm = true;
    if (!calm) {
      const size = segments[at].zone === "hills" ? 1.1 : segments[at].zone === "woods" ? 0.6 : 1;
      const amount = (random() < 0.65 ? 1 : -1) * (7 + random() * 13) * L * RACE.hills * size;
      for (let k = 0; k <= length; k++) bump[at + k] += amount * (1 - Math.cos(2 * Math.PI * k / length)) / 2;
      at += length + 20 + Math.floor(random() * 80);
    } else {
      at += 10;
    }
  }
  // The cliff jumps: from the edge on, the whole path is `drop` lower. The piece at the edge drops
  // all the way in one go (a sled flies off it: sledFlight, at the bottom of this file).
  const cliffDrop = new Float64Array(N + 1);
  for (const c of TRACK.cliffs) { for (let n = c.index + 1; n <= N; n++) cliffDrop[n] -= c.drop; segments[c.index].cliff = c; }
  segments.forEach((seg, n) => { seg.p1.world.y = height[n] + bump[n] + cliffDrop[n]; seg.p2.world.y = height[n + 1] + bump[n + 1] + cliffDrop[n + 1]; });

  yield;
  // ----- Path width, snow and sand -----
  // Smooth the widths, so the path gets wider and narrower gently instead of in sudden steps.
  const smoothWidth = segments.map((_, n) => {
    let sum = 0, count = 0;
    for (let k = n - 20; k <= n + 20; k++) { if (segments[k]) { sum += segments[k].baseWidth; count++; } }
    return sum / count;
  });
  // A snowfield closes in to a normal path slowly (and opens out a bit quicker), like a funnel,
  // so there is time to steer back toward the middle.
  for (let n = N - 2; n >= 0; n--) smoothWidth[n] = Math.min(smoothWidth[n], smoothWidth[n + 1] + 0.045);
  for (let n = 1; n < N; n++) smoothWidth[n] = Math.min(smoothWidth[n], smoothWidth[n - 1] + 0.08);
  const plannedSnow = segments.map((seg) => seg.snow);
  for (const seg of segments) {
    if (seg.index % 150 === 0) yield;
    // The snow melts away gently from one part of the ride to the next.
    let sum = 0, count = 0;
    for (let k = seg.index - 60; k <= seg.index + 60; k++) { if (k >= 0 && k < N) { sum += plannedSnow[k]; count++; } }
    seg.snow = sum / count;
    // The path itself stays snowy until near the lake, then turns into sand.
    seg.sand = Math.max(0, Math.min(1, (seg.index - (beachStart - 70)) / 70));
    seg.water = seg.index >= waterIndex;
    seg.width = smoothWidth[seg.index];
    // Exactly the gate width around each gate (so the 3 lanes line up with the answers).
    for (const gate of TRACK.gates) {
      const away = Math.abs(seg.index - gate.index);
      const t = 1 - smooth((away - RACE.gateZone / 2 + 30) / 30);
      if (t > 0) seg.width = seg.width + (RACE.gateWidth - seg.width) * t;
    }
  }
  // Where the path splits, an island grows in the middle: as wide as there is room for
  // (each way round stays wide enough to drive), with pointed ends.
  // (On the mountain face the island is over to the LEFT and wiggles: the narrow, twisty way
  // on its left is the shortcut; the wide way on its right is the big easy curve.)
  for (const fork of TRACK.forks) {
    // (The island is over a good way BEFORE the next gate: RACE.forkBeforeGate. Daniel 2026-12-19:
    // "we can't have split paths right up to the gates". It used to end 11 pieces before two of them.)
    const gateAfter = TRACK.gates.find((gate) => gate.index > fork.from + 40);
    const tail = Math.min(fork.to + 30, gateAfter ? gateAfter.index - RACE.forkBeforeGate : Infinity);
    for (let n = fork.from - 10; n <= fork.to + 30; n++) {
      const seg = segments[n];
      // (The front tip grows slowly, so there is time to pick a side; the tail closes a bit quicker.)
      const ends = smooth(Math.min((n - (fork.from - 10)) / 45, (tail - n) / 25));
      // (A secret way opens and closes much more slowly, so there is time to slip in behind the trees.)
      const slowEnds = smooth(Math.min((n - (fork.from - 10)) / 75, (tail - n) / 40));
      if (fork.kind === "face") {
        seg.island = Math.max(0, Math.min(RACE.faceIsland, seg.width - 2.3)) * ends;
        seg.islandAt = fork.fastSide * (RACE.faceIsland + 0.5 * Math.sin((n - fork.from) * 0.1)) * ends * (seg.island > 0 ? 1 : 0);
      } else if (fork.kind === "secret") {
        // A secret shortcut: the "island" is a thin row of trees near one edge of the path, and
        // the narrow way hidden behind it (between the trees and the edge) is the shortcut.
        seg.island = Math.max(0, Math.min(RACE.secretIsland, seg.width - RACE.secretAt - RACE.secretIsland)) * slowEnds;
        seg.islandAt = seg.island > 0 ? fork.secretSide * RACE.secretAt : 0;
      } else {
        seg.island = Math.max(0, Math.min(RACE.forkIsland, seg.width - 1.25)) * ends;
      }
      seg.fork = fork;
    }
  }
  // The far end of each piece takes the next piece's width, so the edges join up smoothly.
  segments.forEach((seg, i) => {
    const next = segments[i + 1] || seg;
    seg.width2 = next.width; seg.island2 = next.island; seg.islandAt2 = next.islandAt;
  });
  segments[Math.floor(TRACK.startZ / L)].line = "start";
  segments[finishIndex].line = "finish";
  // Each gate stands on its own piece of path (that's how the drawing finds it).
  for (const gate of TRACK.gates) segments[gate.index].gate = gate;

  yield;
  // ----- The map: where every piece of the path really is -----
  // Start at (0, 0) heading "forward", and walk down the path: every segment goes one step
  // the way the path is heading, then turns a little (its curve). x = sideways, z = forward
  // is toward MINUS z. (In 3D units: one track unit = 0.01. race-3d.js builds the world on this map.)
  const U = 0.01;
  const map = TRACK.layout = { x: new Float32Array(N + 1), z: new Float32Array(N + 1), heading: new Float32Array(N + 1) };
  let heading = 0;
  for (let n = 0; n < N; n++) {
    map.heading[n] = heading;
    map.x[n + 1] = map.x[n] + Math.sin(heading) * L * U;
    map.z[n + 1] = map.z[n] - Math.cos(heading) * L * U;
    heading += segments[n].curve * K;
  }
  map.heading[N] = heading;

  yield;
  // ----- The bridges and the tunnels (one of each for every loop) -----
  for (const loop of loops) {
    // Find the spot where the stretch after the loop passes under the stretch before it:
    // the two segments (one on each stretch) that are closest together on the map.
    let gap = Infinity, upper = loop.upperFrom, lower = loop.lowerFrom;
    for (let i = loop.upperFrom; i < loop.upperTo; i++) {
      for (let j = loop.lowerFrom; j < loop.lowerTo; j++) {
        const d = Math.hypot(map.x[i] - map.x[j], map.z[i] - map.z[j]);
        if (d < gap) { gap = d; upper = i; lower = j; }
      }
    }
    // The bridge has to reach right across the path below it (and its banks); the tunnel
    // covers the path above it, and sticks out a little way on both sides.
    const bridge = [Math.max(loop.upperFrom + 2, upper - 18), Math.min(loop.upperTo - 3, upper + 18)];
    const tunnel = [Math.max(loop.lowerFrom + 2, lower - 19), Math.min(loop.lowerTo - 3, lower + 19)];
    const crossing = { upper, lower, gap, bridge, tunnel, drop: segments[upper].p1.world.y - segments[lower].p1.world.y };
    TRACK.crossings.push(crossing);
    for (let n = bridge[0]; n <= bridge[1]; n++) { segments[n].bridge = true; segments[n].walled = true; segments[n].crossing = crossing; }
    for (let n = tunnel[0]; n <= tunnel[1]; n++) segments[n].under = true; // (this piece runs UNDER the bridge, out in the open)
    // (Just before and after the bridge, rock stands right against the path like walls (RACE.rock):
    // nobody leaves the path there, or they would drop off beside the bridge onto the path below.)
    for (let n = Math.max(0, bridge[0] - 10); n <= Math.min(N - 1, bridge[1] + 10); n++) segments[n].walled = true;
  }

  yield;
  // ----- How much room there is beside the path -----
  // Normally a strip of ground runs along both sides of the path. But where another stretch
  // of path passes close by (the next leg of a zigzag, the inside of a hairpin), each can only
  // have the ground up to half way between them. seg.roomL / roomR = how wide that strip is on
  // the left / right of this piece, in road widths.
  const GRID = 60; // (the map is cut into squares this big, to find nearby path points quickly)
  const cells = new Map();
  for (let n = 0; n < N; n += 2) {
    if (segments[n].bridge) continue; // (the ground under a bridge belongs to the path below it)
    const key = Math.floor(map.x[n] / GRID) + "," + Math.floor(map.z[n] / GRID);
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(n);
  }
  TRACK.grid = { size: GRID, cells };
  const RW = RACE.roadWidth * U; // one road width, in map units
  const sameCrossing = (a, b) => TRACK.crossings.some((c) => a >= c.tunnel[0] - 10 && a <= c.tunnel[1] + 10 && b >= c.bridge[0] - 45 && b <= c.bridge[1] + 45);
  const rawRoom = [new Float32Array(N), new Float32Array(N)]; // (left, right)
  // The shelves: how much of a shelf each piece is (0 … 1: it grows and fades over about 30 pieces
  // at both ends, so the wall and the cliff rise gently), and which side its drop is on.
  for (let n = 0; n < N; n++) {
    let count = 0, side = 0;
    for (let k = Math.max(0, n - 15); k <= Math.min(N - 1, n + 15); k++) if (segments[k].shelf) { count++; side = segments[k].shelf; }
    segments[n].shelfAmt = count / 31; segments[n].shelfSide = side;
  }
  // THE CAVERN: each cave is a tunnel at its two mouths, and opens out into a giant cavern in
  // between (RACE.cave.tunnel, opening). `cavern` on a piece of path = how far it has opened out
  // there (0 = tunnel … 1 = the open cavern). Where it is fully open, the path is a stone bridge
  // with nothing along its edges (`brink`): ride off it and you fall (race-game.js).
  for (const cv of TRACK.caves) for (let n = cv.from; n < cv.to; n++) {
    const C = RACE.cave, t = Math.max(0, Math.min(1, (Math.min(n - cv.from, cv.to - n) - C.tunnel) / C.opening));
    segments[n].cavern = t * t * (3 - 2 * t);
    // (Not around a gate: its side lanes reach right to the edge, and a turn just after it would tip a sled off.)
    segments[n].brink = segments[n].cavern > 0.97 && !TRACK.gates.some((gate) => n > gate.index - 40 && n < gate.index + 90);
  }
  // The FALLING STALACTITES: two side by side at each spot (RACE.cave.drops), never near a gate.
  for (const cv of TRACK.caves) for (const share of RACE.cave.drops) {
    let at = Math.round(cv.from + (cv.to - cv.from) * share);
    const nearGate = (i) => TRACK.gates.some((g) => Math.abs(g.index - i) < RACE.gateZone * 0.5 + 45);
    for (let tries = 0; tries < 60 && (nearGate(at) || !segments[at].brink); tries++) at += 5;
    if (nearGate(at) || !segments[at].brink) continue;
    for (const side of [-1, 1]) TRACK.drops.push({ id: TRACK.drops.length, index: at + (side > 0 ? RACE.cave.dropApart : 0), z: (at + (side > 0 ? RACE.cave.dropApart : 0)) * L, x: side * segments[at].width * 0.45, phase: share * 9 + (side > 0 ? RACE.cave.dropEvery / 2 : 0) });
  }
  // In a cave: how far the floor goes on past the path's edge, to the cave's wall (map units). It
  // changes along the way, so the cave is wider in some places and narrower in others.
  // (On the bridge across the cavern: only RACE.cave.edge.)
  const caveRoom = (n) => { const tunnel = RACE.cave.room[0] + (RACE.cave.room[1] - RACE.cave.room[0]) * (0.5 + 0.3 * Math.sin(n * 0.045) + 0.2 * Math.sin(n * 0.117 + 2)), open = segments[n].cavern || 0; return tunnel + (RACE.cave.edge - tunnel) * open; };
  // (Which zigzag each straight leg belongs to, and which pieces squeeze through rock round a bridge: see below.)
  const zigOf = new Int16Array(N).fill(-1), gorge = new Uint8Array(N);
  TRACK.zigzags.forEach((zig, z) => { for (const leg of zig.legs) for (let n = leg.from; n < leg.to; n++) zigOf[n] = z; });
  for (const c of TRACK.crossings) {
    // (All 4 arms of the crossing, to a good way past the mouths of the canyons: RACE.rock.passOut.)
    const out = RACE.rock.passOut + 14;
    for (let n = Math.max(0, c.lower - out); n <= Math.min(N - 1, c.lower + out); n++) gorge[n] = 1;
    for (let n = Math.max(0, c.upper - out); n <= Math.min(N - 1, c.upper + out); n++) if (!segments[n].bridge) gorge[n] = 1;
  }
  for (let n = 0; n < N; n++) {
    if (n % 40 === 0) yield;
    const h = map.heading[n], half = segments[n].width * RW;
    const cx = Math.floor(map.x[n] / GRID), cz = Math.floor(map.z[n] / GRID);
    for (let s = 0; s < 2; s++) {
      const nx = Math.cos(h) * (s ? 1 : -1), nz = Math.sin(h) * (s ? 1 : -1); // straight out from the path on this side
      let reach = Infinity; // how far out the spot is that is just as close to another stretch of path as to this one
      let legBeside = false; // (another leg of the same zigzag on this side: the rock hill between them)
      if (!segments[n].bridge) for (let ax = cx - 3; ax <= cx + 3; ax++) for (let az = cz - 3; az <= cz + 3; az++) {
        for (const j of cells.get(ax + "," + az) || []) {
          if (Math.abs(j - n) <= 45 || sameCrossing(n, j) || sameCrossing(j, n)) continue;
          const dx = map.x[j] - map.x[n], dz = map.z[j] - map.z[n], out = dx * nx + dz * nz;
          if (out > 1) reach = Math.min(reach, (dx * dx + dz * dz) / (2 * out));
          // (A stretch FAR along the race: a field of rocks lies along the line half way to it, to slow
          // down anybody who cuts across there (RACE.rock, race-3d.js). The strip leaves it some room.)
          if (out > 1 && Math.abs(j - n) >= RACE.rock.cutSkip) reach = Math.min(reach, (dx * dx + dz * dz) / (2 * out) - RACE.rock.cutRoom);
          if (zigOf[n] >= 0 && zigOf[j] === zigOf[n] && out > 0.5 * Math.hypot(dx, dz) && dx * dx + dz * dz < 140 * 140) legBeside = true;
        }
      }
      // Rock rises close beside the path: between two legs of a zigzag (the rock hill), and round a
      // bridge (the path below squeezes through a gorge). There the strip is only a narrow ledge.
      if (legBeside) reach = Math.min(reach, RACE.rock.zigStrip * RW + half + 1);
      if (gorge[n]) reach = Math.min(reach, RACE.rock.gorgeStrip * RW + half + 1);
      if (segments[n].cave) reach = Math.min(reach, half + 1 + caveRoom(n)); // (the floor of the cave beside the path, out to its wall)
      else if (segments[n].walled) reach = Math.min(reach, half + 2.5); // (rock right against the path: see the bridges above)
      // (On a shelf the rock wall and the cliff are close beside the path: only a thin strip. It narrows gently at both ends.)
      if (segments[n].shelfAmt > 0) reach = Math.min(reach, half + 1 + RACE.rock.shelfStrip + (RACE.shoulderWide * RW - RACE.rock.shelfStrip) * (1 - smooth(segments[n].shelfAmt)));
      // On the INSIDE of a tight bend the strip may not reach past the middle of the bend: there
      // it would fold over itself, and a sled cutting the corner looked sunk under the snow
      // (Daniel 2026-12-14). (Plus = the path bends right, so the inside is on the right.)
      const bend = (map.heading[Math.min(N, n + 3)] - map.heading[Math.max(0, n - 3)]) / (Math.min(N, n + 3) - Math.max(0, n - 3));
      if (Math.abs(bend) > 1e-4 && (bend > 0) === (s === 1)) reach = Math.min(reach, 0.85 * L * U / Math.abs(bend));
      rawRoom[s][n] = Math.max(1.5, Math.min(RACE.shoulderWide * RW, reach - half - 1)) / RW;
    }
  }
  for (let s = 0; s < 2; s++) {
    // (Smoothed along the path, so the strip gets narrower and wider gently.)
    const least = new Float32Array(N);
    for (let n = 0; n < N; n++) { let m = Infinity; for (let k = Math.max(0, n - 4); k <= Math.min(N - 1, n + 4); k++) m = Math.min(m, rawRoom[s][k]); least[n] = m; }
    for (let n = 0; n < N; n++) {
      let sum = 0, count = 0;
      for (let k = Math.max(0, n - 5); k <= Math.min(N - 1, n + 5); k++) { sum += least[k]; count++; }
      if (s) segments[n].roomR = sum / count; else segments[n].roomL = sum / count;
    }
  }
  // A spot beside the path for a bush, rock or tree: at least `from` road widths out from the
  // edge, and up to `span` more. Where there is not that much room: null (nothing stands there).
  const beside = (seg, side, from, span) => {
    const pick = random(), room = side < 0 ? seg.roomL : seg.roomR;
    if (room < from + 0.2) return null;
    return side * (seg.width + from + pick * Math.min(span, room - from - 0.15));
  };
  const clearings = []; // spots on the map where nothing solid may stand (the secret gaps in the zigzags): [x, z]
  // Where a spot beside point n of the path is on the map (lat = how far to the right, in map units).
  const spotOnMap = (n, lat) => [map.x[n] + Math.cos(map.heading[n]) * lat, map.z[n] + Math.sin(map.heading[n]) * lat];

  yield;
  // ----- The canyons round every bridge (Daniel 2026-12-14) -----
  // Round every bridge the mountain is one big rock formation (RACE.rock; race-3d.js draws it),
  // filling all 4 corners between the path over the bridge and the path under it. Through ONE of
  // the corners (a different one at each bridge) runs a wide, winding CANYON from the upper path
  // down to the lower one, with little rocks to dodge inside it: the only way to skip the loop.
  // (Daniel 2026-12-14: "For each bridge we only need 1 bypass path, choose a different one for
  // each, and make it wider.") Here: where each canyon runs on the map, and where its rocks are.
  // TRACK.canyons = [{ x, z (its middle line: a point every 2.5 map units or so), half (half its
  // width), length, rocks: [{ x, z, r }], from, to (the path points at its two ends), box: [x0, x1, z0, z1] }].
  TRACK.canyons = [];
  TRACK.crossings.forEach((c, ci) => {
    const R = RACE.rock, X = map.x[c.upper], Z = map.z[c.upper];
    // (Which corner: from before the bridge to before the tunnel, from before the bridge to after
    // the tunnel, or from after the bridge to after the tunnel. Never the corner inside the loop
    // itself, between the path just after the bridge and the path just before the tunnel.)
    for (const [sU, sL] of [[[-1, -1], [-1, 1], [1, 1]][ci % 3]]) {
      const a = Math.max(2, Math.min(N - 2, c.upper + sU * R.passOut)), b = Math.max(2, Math.min(N - 2, c.lower + sL * R.passOut));
      // (Each end is at the edge of the strip beside its path, on the side that faces the other end.)
      const sideA = (map.x[b] - map.x[a]) * Math.cos(map.heading[a]) + (map.z[b] - map.z[a]) * Math.sin(map.heading[a]) > 0 ? 1 : -1;
      const sideB = (map.x[a] - map.x[b]) * Math.cos(map.heading[b]) + (map.z[a] - map.z[b]) * Math.sin(map.heading[b]) > 0 ? 1 : -1;
      const roomA = sideA > 0 ? segments[a].roomR : segments[a].roomL, roomB = sideB > 0 ? segments[b].roomR : segments[b].roomL;
      const A = spotOnMap(a, sideA * (segments[a].width + roomA) * RW), B = spotOnMap(b, sideB * (segments[b].width + roomB) * RW);
      const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
      if (len < 60) continue;
      // (It winds to both sides of a line that bows AWAY from the crossing, so it never comes near the bridge.)
      let nx = -(B[1] - A[1]) / len, nz = (B[0] - A[0]) / len;
      if (((A[0] + B[0]) / 2 - X) * nx + ((A[1] + B[1]) / 2 - Z) * nz < 0) { nx = -nx; nz = -nz; }
      const canyon = { x: [], z: [], half: R.passHalf, length: 0, rocks: [], id: TRACK.canyons.length, from: a, to: b };
      const steps = Math.ceil(len / 2.5);
      for (let k = 0; k <= steps; k++) {
        const t = k / steps, out = (R.passWind + 8) * Math.sin(Math.PI * t) + R.passWind * Math.sin(3 * Math.PI * t);
        canyon.x.push(A[0] + (B[0] - A[0]) * t + nx * out);
        canyon.z.push(A[1] + (B[1] - A[1]) * t + nz * out);
      }
      // The rocks: one every R.passRocks along it, on one side and then the other.
      let next = 16, side = (c.upper + (sU > 0 ? 1 : 0) + (sL > 0 ? 2 : 0)) % 2 ? 1 : -1;
      for (let k = 1; k <= steps; k++) {
        const dx = canyon.x[k] - canyon.x[k - 1], dz = canyon.z[k] - canyon.z[k - 1], d = Math.hypot(dx, dz) || 1;
        canyon.length += d;
        if (canyon.length < next || k > steps - 6) continue;
        const off = R.passHalf * (0.3 + 0.25 * ((k * 7 + ci * 3) % 5) / 4); // (how far from the middle line: not all the same)
        canyon.rocks.push({ x: canyon.x[k] - dz / d * side * off, z: canyon.z[k] + dx / d * side * off, r: 2.4 });
        side = -side;
        next += R.passRocks;
      }
      canyon.box = [Math.min(...canyon.x) - 58, Math.max(...canyon.x) + 58, Math.min(...canyon.z) - 58, Math.max(...canyon.z) + 58];
      TRACK.canyons.push(canyon);
      // (Nothing solid stands in it, or on the strip in front of its two mouths.)
      for (let k = 0; k <= steps; k += 2) clearings.push([canyon.x[k], canyon.z[k]]);
      for (const [n, side2, room] of [[a, sideA, roomA], [b, sideB, roomB]]) {
        for (let m = n - 6; m <= n + 6; m += 2) for (let out = 0; out <= room * RW; out += 6) clearings.push(spotOnMap(m, side2 * (segments[m].width * RW + out)));
      }
    }
  });
  // Is (x, z) in a canyon, or within `pad` of its middle line?
  const inCanyon = (x, z, pad) => TRACK.canyons.some((cn) => {
    if (x < cn.box[0] || x > cn.box[1] || z < cn.box[2] || z > cn.box[3]) return false;
    for (let k = 0; k < cn.x.length; k++) if (Math.abs(cn.x[k] - x) < pad && Math.hypot(cn.x[k] - x, cn.z[k] - z) < pad) return true;
    return false;
  });

  yield;
  // ----- Things beside the path -----
  const add = (n, type, offset) => { if (segments[n]) segments[n].sprites.push({ type, offset }); };

  // What grows here: snowy at the top, oaks and bushes in the middle, olives and palms by the lake.
  function pickType(seg, progress) {
    const r = random();
    if (seg.sand > 0) return r < 0.6 ? "palm" : "reeds";
    if (seg.snow > 0.6) return r < 0.5 ? "bushSnow" : r < 0.8 ? "rockSnow" : "oakSnow";
    if (progress < 0.82) {
      if (r < 0.4) return seg.snow > 0.25 ? "bushSnow" : "bush";
      if (r < 0.65) return seg.snow > 0.25 ? "rockSnow" : "rock";
      if (r < 0.75 && seg.snow < 0.15) return "almond";
      return seg.snow > 0.3 ? "oakSnow" : "oak";
    }
    if (r < 0.12 && progress < 0.9) return "almond";
    return r < 0.35 ? "olive" : r < 0.6 ? "bush" : r < 0.75 ? "rock" : progress > 0.93 ? "palm" : "olive";
  }

  for (let n = 20; n < waterIndex - 5; n++) {
    const seg = segments[n];
    if (seg.bridge || seg.under || seg.cave) continue; // (nothing grows on a bridge, under one, or in the cave)
    const progress = trackProgress(seg.p1.world.z);
    // Snow poles along the edges (not on the beach).
    if (n % 12 === 0 && seg.sand === 0 && !seg.cave) { add(n, "pole", -(seg.width + 0.08)); add(n, "pole", seg.width + 0.08); }
    if (seg.zone === "woods") {
      // The deep woods: GIANT trees tower over the path on both sides, all the way, with a snowy
      // bush or a rock at their feet here and there. (The small "baby" trees only stand ON the path.)
      for (const side of [-1, 1]) {
        if ((n + (side > 0 ? 1 : 0)) % 3 === 0) {
          if (random() < 0.9 * RACE.edgeTreesWoods) { const at = beside(seg, side, 0.5, 0.4); if (at !== null) add(n, "giantPine", at); }
        } else if (random() < 0.08 * RACE.edgeTreesWoods) {
          const type = random() < 0.6 ? "bushSnow" : "rockSnow", at = beside(seg, side, 0.4, 0.4);
          if (at !== null) add(n, type, at);
        }
      }
    } else if (n % 3 === 0) {
      // A bush, rock or tree every few segments, on one side or the other (lots of open ground too).
      for (const side of [-1, 1]) {
        if (random() > 0.55 * RACE.edgeTrees) continue; // (RACE.edgeTrees: how many; Daniel 2026-12-13: far fewer)
        // (Far enough from the edge that nothing solid pokes into the path: staying on the path is always safe from these.)
        const type = pickType(seg, progress), at = beside(seg, side, 0.45, 0.35);
        if (at !== null) add(n, type, at);
      }
    }
  }
  // Snowmen cheering and a ski cabin at the start.
  const startIndex = Math.floor(TRACK.startZ / L);
  // (Beside the start banner, which stands in the middle of the big snowfield, and at the field's edge.)
  add(startIndex + 4, "snowman", -1.9);
  add(startIndex + 4, "snowman", 1.9);
  add(startIndex + 30, "cabin", -(segments[startIndex + 30].width + 1.3));
  // A wooden sign pointing to the Kinneret, shortly before the beach.
  add(beachStart - 110, "sign", RACE.pathWidth + 0.9);

  // Trees and rocks right ON the path, to steer around (only where it's wide enough to get
  // past, never on a calm piece, where the path splits, or in a sharp or tilted bend).
  // In the very wide places, sometimes two. (In the woods these are the small "baby" trees.)
  const quiet = (n) => { for (let k = n - 45; k <= n + 45; k++) if (segments[k].calm) return false; return true; };
  for (let n = 220; n < beachStart - 210; n += 30 + Math.floor(random() * 50)) {
    const seg = segments[n];
    if (random() > RACE.treesOnPath || seg.width < 0.9 || !quiet(n) || seg.fork || seg.zig || Math.abs(seg.curve) > 3 || seg.bank) continue;
    const progress = trackProgress(seg.p1.world.z);
    const type = seg.zone === "woods" ? (random() < 0.6 ? "pineSnow" : "rockSnow")
      : seg.snow > 0.6 ? (random() < 0.6 ? "oakSnow" : "rockSnow")
      : progress < 0.82 ? (random() < 0.5 ? "oak" : random() < 0.5 ? "almond" : "rock")
      : (random() < 0.7 ? "olive" : "rock");
    const room = seg.width - 0.45; // how far from the middle it can stand (so there's always a way past)
    const spot = (random() * 2 - 1) * room;
    add(n, type, spot);
    if (seg.width > 1.5 && random() < 0.5) add(n + 8, random() < 0.5 ? "bush" : seg.snow > 0.5 ? "bushSnow" : "rock", spot > 0 ? spot - 1.3 : spot + 1.3);
  }

  // The snowfields: trees, rocks and bushes scattered all over them, with plenty of room in
  // between, so everyone picks their own way through. (Not right after the start, or near a gate.)
  for (let n = startIndex + 30; n < beachStart - 210; n += 5) {
    const seg = segments[n];
    if (seg.width < 2.4 || seg.fork || !quiet(n) || random() > RACE.fieldTrees) continue;
    const r = random();
    const snowy = seg.snow > 0.3;
    const type = r < 0.35 ? (snowy ? "oakSnow" : "oak") : r < 0.65 ? (snowy ? "rockSnow" : "rock") : r < 0.92 ? (snowy ? "bushSnow" : "bush") : snowy ? "snowman" : "almond";
    add(n, type, (random() * 2 - 1) * (seg.width - 0.5));
  }

  yield;
  // ----- The secret shortcuts -----
  // A row of trees hides the narrow way behind it, and big bushes hide its two ends (you ride
  // right through those). There are no marker poles on that side. Inside, rocks stand first
  // on one side and then on the other, close together: you have to skid round them.
  function hideSecretWay(fork) {
    const side = fork.secretSide;
    const full = []; // the segments where the secret way is as wide as it gets
    let first = -1, last = -1;
    for (let n = fork.from - 10; n <= fork.to + 30; n++) {
      if (segments[n].island >= 0.12) { if (first < 0) first = n; last = n; }
      if (segments[n].island >= RACE.secretIsland - 0.03) full.push(n);
    }
    if (first < 0) return;
    for (let n = fork.from - 30; n <= fork.to + 45; n++) {
      const seg = segments[n];
      seg.sprites = seg.sprites.filter((s) => !(s.type === "pole" && s.offset * side > 0));
      if (seg.island < 0.12) continue;
      const snowy = seg.snow > 0.3;
      if (n % 2 === 0) {
        // The row of trees. (Where the row is still thin, at its two ends: big bushes.)
        const tree = seg.zone === "woods" ? "giantPine" : snowy ? "oakSnow" : seg.snow < 0.05 ? "olive" : "oak";
        const type = seg.island > 0.32 ? tree : snowy ? "thicketSnow" : "thicket"; // (you can ride through these bushes: that is the way in, and the way out)
        add(n, type, seg.islandAt + (random() * 2 - 1) * Math.max(0, seg.island - 0.3));
      }
      if (n % 6 === 0) add(n, "pole", seg.islandAt - side * (seg.island + 0.06)); // (poles on the main path's side only)
    }
    // The bushes that hide the way in and the way out.
    for (const n of [first - 3, first + 3, last - 3, last + 3]) {
      const seg = segments[n];
      for (let x = RACE.secretAt + 0.1; x < seg.width + 0.2; x += 0.42) add(n, seg.snow > 0.3 ? "thicketSnow" : "thicket", side * x);
    }
    // The rocks inside: one near the trees, the next near the outer edge, and so on.
    let k = 0;
    for (let i = 16; i < full.length - 22; i += RACE.secretRocks, k++) {
      const seg = segments[full[i]];
      const inner = seg.islandAt + side * seg.island, outer = side * seg.width; // the secret way's two edges
      add(full[i], seg.snow > 0.3 ? "rockSnow" : "rock", k % 2 ? inner + side * 0.2 : outer - side * 0.2);
    }
  }

  yield;
  // ----- The islands where the path splits -----
  // A big rock at the island's tip, poles along its edges, and rocks, trees and bushes down the middle.
  for (const fork of TRACK.forks) {
    if (fork.kind === "secret") { hideSecretWay(fork); continue; }
    let tip = true;
    for (let n = fork.from - 10; n <= fork.to + 30; n++) {
      const seg = segments[n];
      if (seg.island < 0.35) continue;
      const snowy = seg.snow > 0.3;
      if (tip) { add(n, snowy ? "rockSnow" : "rock", seg.islandAt); tip = false; continue; }
      if (n % 6 === 0) { add(n, "pole", seg.islandAt - (seg.island + 0.06)); add(n, "pole", seg.islandAt + seg.island + 0.06); }
      if (n % 4 === 0 && seg.island > 0.7) { // (well inside the island, so nothing solid pokes out into the path)
        const r = random();
        const tree = fork.kind === "woods" ? "pineSnow" : snowy ? "oakSnow" : "oak";
        const type = r < (fork.kind === "woods" ? 0.7 : 0.4) ? tree : r < 0.8 ? (snowy ? "rockSnow" : "rock") : snowy ? "bushSnow" : "bush";
        add(n, type, seg.islandAt + (random() * 2 - 1) * (seg.island - 0.55));
      }
    }
    // The shortcut down the mountain face: rocks and trees standing in it, first on one side
    // and then on the other, so you have to weave between them.
    if (fork.kind === "face") {
      let k = 0;
      for (let n = fork.from + 45; n < fork.to - 5; n += 15, k++) {
        const seg = segments[n];
        if (seg.island < 0.5) continue;
        const inner = seg.islandAt + fork.fastSide * seg.island, outer = fork.fastSide * seg.width; // the shortcut's two edges
        const middle = (inner + outer) / 2, half = Math.abs(outer - inner) / 2;
        const snowy = seg.snow > 0.3;
        add(n, k % 3 === 1 ? (snowy ? "oakSnow" : "oak") : snowy ? "rockSnow" : "rock", middle + (k % 2 ? 1 : -1) * half * 0.45);
      }
    }
  }

  yield;
  // ----- Snow jumps -----
  // A ramp is a wedge of packed snow: ride up it and you fly. Small ramps cover part of the
  // path (so you can choose to take them or not); some go right across. On wide stretches
  // there are a few side by side. Never in a sharp bend, a narrow place or on a calm piece.
  function addRamp(index, length, offset, half, height, kind) {
    const ramp = { index, length, z0: index * L, z1: (index + length) * L, offset, half, height, kind };
    TRACK.ramps.push(ramp);
    for (let k = index; k < index + length; k++) (segments[k].ramps = segments[k].ramps || []).push(ramp);
  }
  const noJumpsNear = (n, len) => { for (let k = n - 30; k <= n + len + 90; k++) if (segments[k].calm || segments[k].zig || segments[k].shelf) return true; return false; };
  // How a jump from a ramp here would go at top speed: how many seconds in the air, and how
  // high above the ground at most. (A ramp just before the ground falls away steeply would
  // throw sleds half way down the mountain, and one on an uphill would hardly lift them.)
  const baseHeight = (z) => { const seg = findSegment(z); return seg.p1.world.y + (seg.p2.world.y - seg.p1.world.y) * (z - seg.p1.world.z) / L; };
  function tryJump(n, len, height, speed) {
    const z0 = (n + len) * L;
    // (The same sums as sledFlight, at the bottom of this file.)
    const up = (baseHeight(z0) - baseHeight(z0 - L)) / L * speed + 1.6 * height / (len * L) * Math.min(speed, RACE.maxSpeed);
    let peak = 0;
    for (let t = 0.05; t < 6; t += 0.05) {
      const above = baseHeight(z0) + height + up * t - RACE.gravity * t * t / 2 - baseHeight(z0 + speed * t);
      if (above <= 0) return { time: t, peak };
      peak = Math.max(peak, above);
    }
    return { time: 6, peak };
  }
  const goodJump = (n, len = RACE.rampLength, height = RACE.rampHeight, longest = 1.8) => {
    const normal = tryJump(n, len, height, RACE.maxSpeed);
    const boosted = tryJump(n, len, height, RACE.maxSpeed * RACE.boostSpeed); // (arriving with a boost)
    return normal.time >= 0.8 && normal.time <= longest && boosted.time <= longest + 0.3 && normal.peak <= height + 1050 && boosted.peak <= height + 1450;
  };
  for (let n = startIndex + 110; n < beachStart - 260; n += 15) { // (a spot that is no good: try a little further on)
    const len = RACE.rampLength;
    if (noJumpsNear(n, len) || segments[n - 5].fork || segments[n + len + 45].fork || !goodJump(n)) continue;
    let bend = 0, widthHere = Infinity, widthAfter = Infinity, tilted = false;
    for (let k = n; k < n + len + 38; k++) {
      bend = Math.max(bend, Math.abs(segments[k].curve));
      if (k < n + len) widthHere = Math.min(widthHere, segments[k].width);
      widthAfter = Math.min(widthAfter, segments[k].width);
      if (segments[k].bank) tilted = true;
    }
    if (bend > 6 || widthAfter < 0.85 || tilted) continue;
    const r = random();
    if (widthHere < 1.5) {
      if (r < 0.35) addRamp(n, len, 0, widthHere + 0.12, RACE.rampHeight, "snow"); // right across the path: everybody jumps!
      else addRamp(n, len, (r < 0.57 ? -1 : r < 0.79 ? 0 : 1) * (widthHere - RACE.rampWidth - 0.1), RACE.rampWidth, RACE.rampHeight, "snow");
    } else {
      const count = widthHere > 2.6 ? 3 : 2;
      for (let k = 0; k < count; k++) addRamp(n, len, ((k + 0.5) / count * 2 - 1) * (widthHere - 0.3), RACE.rampWidth * 1.25, RACE.rampHeight, "snow");
    }
    n += Math.round(RACE.rampEvery * (0.6 + random() * 0.8)) - 15; // on to the next one
  }
  // Where the path splits…
  for (const fork of TRACK.forks) {
    if (fork.kind === "woods") {
      // …in the woods: a small jump on one way round.
      let n = fork.from + 40;
      while (n < fork.from + 60 && !goodJump(n)) n += 4; // (nudged along a little if the ground there is wrong for a jump)
      const seg = segments[n];
      const room = (seg.width - seg.island) / 2; // half the width of one way round
      if (room > 0.45 && goodJump(n)) addRamp(n, RACE.rampLength, fork.jumpSide * (seg.island + room), room - 0.08, RACE.rampHeight, "snow");
    } else if (fork.kind === "hill") {
      // …in the hills: one way goes up the side of a hill, a long slope of snow, and off the top. A BIG jump.
      const len = RACE.hillRampLength;
      let n = fork.from + 45;
      while (n < fork.from + 75 && !goodJump(n, len, RACE.hillRampHeight, 2.4)) n += 5;
      const seg = segments[n];
      const room = (seg.width - seg.island) / 2;
      if (room > 0.45) addRamp(n, len, fork.jumpSide * (seg.island + room), room - 0.08, RACE.hillRampHeight, "hill");
    }
  }
  // The CLIFF JUMP gets a jump on top (Daniel 2026-12-21: "make the cliff with the jump on top"): a snow ramp right
  // across the path, its top at the very edge, so everyone flies up off the cliff before falling.
  for (const c of TRACK.cliffs) addRamp(c.index - RACE.cliffRampLength, RACE.cliffRampLength, 0, segments[c.index].width + 0.15, RACE.cliffRampHeight, "snow");
  // The big wooden ramp at the very end, into the Kinneret.
  addRamp(waterIndex - RACE.lakeRampLength, RACE.lakeRampLength, 0, RACE.startWidth + 0.15, RACE.lakeRampHeight, "pier");

  // Nothing solid on a ramp or where a jump lands.
  for (const ramp of TRACK.ramps) {
    for (let k = ramp.index - 8; k <= Math.min(N - 1, ramp.index + ramp.length + (ramp.kind === "hill" ? 110 : 75)); k++) {
      segments[k].sprites = segments[k].sprites.filter((s) => !SPRITE_SIZES[s.type].solid || Math.abs(s.offset - ramp.offset) > ramp.half + 0.55);
    }
  }

  // Keep the gates clear, so their poles are easy to see (and nothing stands in a lane just before or after one).
  for (const gate of TRACK.gates) {
    for (let k = gate.index - 4; k <= gate.index + 4; k++) segments[k].sprites = segments[k].sprites.filter((s) => Math.abs(s.offset) > RACE.gateWidth + 0.6);
  }
  const finish = segments[finishIndex];
  finish.sprites = finish.sprites.filter((s) => Math.abs(s.offset) > RACE.startWidth + 0.6);
  // Nothing solid just before a cliff's edge or where everyone lands below it (and nothing at all
  // right at the edge: a pole would hang over the drop).
  for (const c of TRACK.cliffs) {
    for (let k = c.index - 10; k <= c.index + 45; k++) {
      segments[k].sprites = segments[k].sprites.filter((s) => Math.abs(k - c.index) > 3 && (!SPRITE_SIZES[s.type].solid || Math.abs(s.offset) > segments[k].width + 0.9));
    }
  }

  yield;
  // ----- The zigzags: a secret gap between each leg and the next one below it -----
  // Somewhere along every leg the rock towers between it and the next leg (the crags, further
  // down) leave a wider GAP: drop through it and you land on the next leg, skipping the hairpin.
  // (Nothing else stands in the gap either, all the way down the bank to the next leg.)
  // STAGGERED (Daniel 2026-12-14: the gaps were nearly in a straight line down the mountain, so
  // one could drop through all of them at once). Every gap is now about 3/4 of the way along its
  // leg. The legs run back and forth, so each gap is half a leg to the side of the one above it:
  // drop through one and you land on the first quarter of the next leg, and its gap is half a leg
  // further on, with a sharp turn into it. And every third leg has NO gap at all (RACE.zigGapSkip).
  for (const zig of TRACK.zigzags) {
    zig.legs.forEach((leg, k) => {
      if (k === zig.legs.length - 1) return;
      const pick = random(); // (always drawn, so everything laid out after this stays where it was)
      if (RACE.zigGapSkip && k % RACE.zigGapSkip === RACE.zigGapSkip - 1) return;
      leg.gap = leg.from + Math.round((leg.to - leg.from) * (RACE.zigGapAt[0] + pick * (RACE.zigGapAt[1] - RACE.zigGapAt[0])));
      for (let n = leg.gap - Math.floor(RACE.zigGap / 2); n <= leg.gap + Math.floor(RACE.zigGap / 2); n += 3) {
        for (let out = 0; out <= 70; out += 7) clearings.push(spotOnMap(n, leg.side * (segments[n].width * RW + out)));
      }
    });
  }

  yield;
  // ----- Mountain goats -----
  // Every so often a goat lives on the path, wandering from side to side (see goatSpot below).
  // Never on a calm piece, where the path splits, on a jump or in a sharp bend.
  // (Walking down the path: once the last goat is far enough behind, the next good spot gets one.)
  let nextGoat = startIndex + 150;
  for (let n = startIndex + 150; n < beachStart - 150; n++) {
    if (n < nextGoat) continue;
    let fine = true;
    for (let k = n - 18; k <= n + 18; k++) {
      const s = segments[k];
      if (s.calm || s.fork || s.ramps || Math.abs(s.curve) > 9 || s.bank) { fine = false; break; }
    }
    if (!fine) continue;
    nextGoat = n + 150 + Math.floor(random() * 130);
    TRACK.goats.push({ id: TRACK.goats.length, z: n * L, range: Math.max(0.3, segments[n].width - 0.3), speed: 0.35 + random() * 0.3, phase: random() * 6.28 });
  }


  yield;
  // ----- Llamas (Daniel 2026-12-21: "llamas should be in the path like the goats and not a gift") -----
  // RACE.llamaCount of them, spread down the mountain, each on a good spot (no gate, split, jump, sharp bend or bridge;
  // not close to a goat or another llama), somewhere across the path. (With their own dice, so the rest of the
  // mountain stays exactly as it was.)
  const llamaDice = (k) => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const firstLlama = startIndex + 300, lastLlama = beachStart - 300;
  // (Walking down the path: the first good spot after the last llama's share of the path gets the next one.)
  const llamaGap = Math.floor((lastLlama - firstLlama) / RACE.llamaCount);
  let nextLlama = firstLlama + Math.floor(llamaGap * 0.3);
  for (let i = 0; i < RACE.llamaCount; i++) {
    for (let n = nextLlama; n < lastLlama; n += 3) {
      let fine = !TRACK.goats.some((g) => Math.abs(g.z - n * L) < 40 * L) && !TRACK.llamas.some((other) => Math.abs(other.z - n * L) < 300 * L); // (and well apart from each other)
      for (let k = n - 12; fine && k <= n + 12; k++) {
        const s = segments[k];
        if (s.calm || s.fork || s.ramps || Math.abs(s.curve) > 9 || s.bridge) fine = false;
      }
      if (!fine) continue;
      const room = Math.max(0, segments[n].width - 0.45);
      TRACK.llamas.push({ id: TRACK.llamas.length, z: n * L, x: (llamaDice(i + 50) * 2 - 1) * room, phase: llamaDice(i + 90) * RACE.llamaSweepTime });
      nextLlama = n + Math.floor(llamaGap * (0.5 + 0.3 * llamaDice(i + 20)));
      break;
    }
  }

  yield;
  // ----- The secret trails -----
  // A trail is a narrow, winding way across the mountainside, off the path: it leaves the path
  // at one place and comes back to it further down. On a trail a sled is not slowed down by
  // the deep snow. They are hard to spot: no poles, no stripes, just a faint track.
  //   from, to = the segments where it leaves the path and comes back; side = which side (-1 / 1)
  //   via = points it swings out through: [how far along from start to end (0 … 1), how far out to that side (map units)]
  //   wiggle + wave = how far it winds from side to side, and how long one wind is
  //   hills + hillEvery = little hills the trail goes over (how high, and how far apart)
  function addTrail(kind, from, to, side, opts) {
    const A = spotOnMap(from, side * (segments[from].width * RW + 1)), B = spotOnMap(to, side * (segments[to].width * RW + 1));
    const chord = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
    const rx = -(B[1] - A[1]) / chord * side, rz = (B[0] - A[0]) / chord * side; // "out to that side" of the straight line from A to B
    const ctrl = [A];
    for (const [f, out] of opts.via || []) ctrl.push([A[0] + (B[0] - A[0]) * f + rx * out, A[1] + (B[1] - A[1]) * f + rz * out]);
    ctrl.push(B);
    // A smooth curve through those points…
    const curve = [];
    for (let i = 0; i < ctrl.length - 1; i++) {
      const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
      for (let k = 0; k < 24; k++) {
        const t = k / 24, t2 = t * t, t3 = t2 * t;
        curve.push([0, 1].map((d) => 0.5 * (2 * p1[d] + (p2[d] - p0[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * t3)));
      }
    }
    curve.push(B);
    // …walked in even steps, winding from side to side as it goes.
    const step = 2, even = [curve[0]];
    let carry = 0;
    for (let i = 1; i < curve.length; i++) {
      const a = curve[i - 1], b = curve[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (let s = step - carry; s <= d; s += step) even.push([a[0] + (b[0] - a[0]) * s / d, a[1] + (b[1] - a[1]) * s / d]);
      carry = (carry + d) % step;
    }
    const count = even.length, length = (count - 1) * step;
    const trail = { kind, from, to, side, half: opts.half || 6.5, step, count, length, x: new Float32Array(count), z: new Float32Array(count), hills: opts.hills || 0, hillEvery: opts.hillEvery || 80, speed: opts.speed || 1 };
    for (let i = 0; i < count; i++) {
      const a = even[Math.max(0, i - 1)], b = even[Math.min(count - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const s = i * step, ends = smooth(Math.min(s, length - s) / 24);
      const off = (opts.wiggle || 0) * Math.sin(s / (opts.wave || 80) * Math.PI * 2) * ends;
      trail.x[i] = even[i][0] - (b[1] - a[1]) / d * off;
      trail.z[i] = even[i][1] + (b[0] - a[0]) / d * off;
    }
    trail.minX = Math.min(...trail.x); trail.maxX = Math.max(...trail.x); trail.minZ = Math.min(...trail.z); trail.maxZ = Math.max(...trail.z);
    TRACK.trails.push(trail);
  }
  // 1. Over the hills beside the path, a little after the start (it leaves on the left, just after the first gate).
  addTrail("hills", mark.hillFrom, mark.hillTo, -1, { via: [[0.18, 42], [0.5, 60], [0.82, 42]], wiggle: 6, wave: 90, hills: 7, hillEvery: 70, speed: 1.35 });
  // 2 + 3. Through the giant trees, across the inside of two hairpins in the woods.
  addTrail("woods", mark.woods1[0] - 16, mark.woods1[1] + 16, 1, { wiggle: 6.5, wave: 42, speed: 0.9 });
  addTrail("woods", mark.woods2[0] - 16, mark.woods2[1] + 16, 1, { wiggle: 6.5, wave: 42, speed: 0.9 });
  // 4. Across the inside of the very sharp corner in the hills.
  addTrail("corner", mark.corner[0] - 16, mark.corner[1] + 16, -1, { wiggle: 6, wave: 42, speed: 0.9 });

  // Nothing solid stands on a trail (or right where it leaves the path).
  // (Wider at its two ends: the way in and the way out are clear openings.)
  const onATrail = (x, z, pad) => TRACK.trails.some((t) => {
    if (x < t.minX - 12 || x > t.maxX + 12 || z < t.minZ - 12 || z > t.maxZ + 12) return false;
    for (let i = 0; i < t.count; i++) if (Math.hypot(t.x[i] - x, t.z[i] - z) < t.half + (i < 18 || i > t.count - 19 ? 9 : pad)) return true;
    return false;
  });
  segments.forEach((seg, n) => {
    seg.sprites = seg.sprites.filter((s) => { if (!SPRITE_SIZES[s.type].solid) return true; const p = spotOnMap(n, s.offset * RW); return !onATrail(p[0], p[1], 3.5) && !clearings.some((c) => Math.hypot(c[0] - p[0], c[1] - p[1]) < 7); });
  });

  yield;
  // ----- Every solid thing, sorted into squares on the map -----
  // (So a sled can ask "what is near me?" wherever it is, even off the path or beside another stretch of it.)
  const SOLID_GRID = 40;
  TRACK.solids = { size: SOLID_GRID, cells: new Map() };
  segments.forEach((seg, n) => {
    for (const s of seg.sprites) {
      const size = SPRITE_SIZES[s.type];
      if (!size.solid) continue;
      const p = spotOnMap(n, s.offset * RW), key = Math.floor(p[0] / SOLID_GRID) + "," + Math.floor(p[1] / SOLID_GRID);
      if (!TRACK.solids.cells.has(key)) TRACK.solids.cells.set(key, []);
      TRACK.solids.cells.get(key).push({ x: p[0], z: p[1], r: size.hit / 2 * U, tall: size.h, soft: Boolean(size.soft), rock: Boolean(size.rock), seg: n, offset: s.offset });
    }
  });

  yield;
  // ----- CRAGS: huge towers of rock, like little mountains (RACE.crags) -----
  // Daniel 2026-12-14: instead of lots of boulders, a few much bigger, taller rocks, with gaps
  // between them just wide enough to ride through ("shortcuts if they dare"). Three kinds:
  //   - inside a loop (round a bridge), between two stretches of path far apart along the race: a
  //     line of crags half way between them, so cutting across means threading a gap (or crashing);
  //   - here and there all over the mountainside and along the path, for something to look at;
  //   - in the woods: rock formations among the trees (smaller crags, often in a little group).
  // (Round the bridges and between the legs of the zigzags stand whole rock formations since
  // 2026-12-14 (race-3d.js: rockAndCliffs + buildRock), so no crags stand there.)
  // A crag is a wall: you can't hop it or fly over it (race-game.js: cragHit). Never on the path or
  // the strip beside it, on a secret trail or in a zigzag's secret gap.
  // TRACK.crags = { list: [{ x, z, r (how wide it looks at the bottom), hit (how wide it is solid),
  // h (how tall), seed, deck (-1: once the bridge segment beside a bridge crag) }], size, cells }.
  const CR = RACE.crags;
  TRACK.crags = { list: [], size: 50, cells: new Map() };
  TRACK.mounts = [];
  if (CR && CR.size[1] > 0) {
    const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
    const reach = Math.ceil((CR.between + 15) / GRID), reachFar = Math.ceil(330 / GRID), LIM = (CR.between + 15) ** 2;
    const bridgeDeck = [];
    for (const c of TRACK.crossings) for (let n = c.bridge[0]; n <= c.bridge[1]; n += 2) bridgeDeck.push(n);
    const finishN = Math.floor(TRACK.finishZ / L);
    // How wide may a crag at (x, z) be, so it stays off every path and the strip beside it?
    // `onStrip`: it may stand on the strip (the line half way between two stretches, and beside a
    // bridge: there the strip is all the ground there is), but still keeps `pad` off the path itself,
    // and off most of the strip on the OUTSIDE of a bend (where a skid swings wide round a hairpin).
    // (Also: d1 / j1 = the closest path point, d2 = the closest one far along the race from it.)
    const room = { r: 0, d1: 0, j1: -1, d2: 0, count: 0 };
    // (The path points in the squares round square (cx, cz), R squares each way: worked out once for each square.)
    const NEAR_J = new Int32Array(8192), NEAR_D = new Float64Array(8192); // (the path points looked at by roomAt, and how far)
    const nearCache = new Map(), cosH = map.heading.map(Math.cos), sinH = map.heading.map(Math.sin);
    const pointsNear = (cx, cz, R) => {
      const key = cx + "," + cz + "," + R;
      let list = nearCache.get(key);
      if (!list) {
        list = [];
        for (let ax = cx - R; ax <= cx + R; ax++) for (let az = cz - R; az <= cz + R; az++) for (const j of cells.get(ax + "," + az) || []) list.push(j);
        nearCache.set(key, list);
      }
      return list;
    };
    const roomAt = (x, z, pad = CR.clear, onStrip = false, far = false) => {
      const cx = Math.floor(x / GRID), cz = Math.floor(z / GRID);
      let r = Infinity, d1 = Infinity, j1 = -1;
      let count = 0;
      const R = far ? reachFar : reach;
      for (const j of pointsNear(cx, cz, R)) {
        const dx = map.x[j] - x, dz = map.z[j] - z;
        if (!far && dx * dx + dz * dz > LIM) continue; // (too far to matter: only `far` looks further, for the mountainside)
        const d = Math.hypot(dx, dz), seg = segments[Math.min(N - 1, j)];
        const right = -dx * cosH[j] - dz * sinH[j] > 0;
        const outside = Math.abs(seg.curve) > 3 && (seg.curve > 0) !== right; // (plus curve = bending right)
        const strip = (right ? seg.roomR : seg.roomL) * (!onStrip ? 1 : outside ? CR.skidRoom : 0);
        r = Math.min(r, d - (seg.width + strip) * RW - pad);
        if (seg.sand > 0.2 || j < 30 || j > finishN - 20) r = Math.min(r, d - 200); // (not by the start, the finish or the beach)
        if (count < NEAR_J.length) { NEAR_J[count] = j; NEAR_D[count++] = d; }
        if (d < d1) { d1 = d; j1 = j; }
      }
      for (const n of bridgeDeck) r = Math.min(r, Math.hypot(map.x[n] - x, map.z[n] - z) - segments[n].width * RW - 4); // (off the bridge, outside its walls)
      let d2 = Infinity;
      for (let k = 0; k < count; k++) if (Math.abs(NEAR_J[k] - j1) >= CR.skip && NEAR_D[k] < d2) d2 = NEAR_D[k];
      room.r = r; room.d1 = d1; room.j1 = j1; room.d2 = d2; room.count = count;
      return room;
    };
    const inMount = (x, z, pad) => TRACK.mounts.some((m) => Math.abs(m.x - x) < m.r + pad && Math.hypot(m.x - x, m.z - z) < m.r + pad);
    const blocked = (x, z, r) => inMount(x, z, r + 4) || onATrail(x, z, r + 6) || inCanyon(x, z, r + RACE.rock.passHalf + 3) || clearings.some((c) => Math.abs(c[0] - x) < r + 4 && Math.hypot(c[0] - x, c[1] - z) < r + 3);
    // Is there already a crag too close? (`gap` = how much room to leave between them.)
    const crowded = (x, z, r, gap) => {
      const G = TRACK.crags.size, cx = Math.floor(x / G), cz = Math.floor(z / G);
      for (let ax = cx - 1; ax <= cx + 1; ax++) for (let az = cz - 1; az <= cz + 1; az++) {
        for (const o of TRACK.crags.cells.get(ax + "," + az) || []) if (o.home && Math.hypot(o.x - x, o.z - z) < o.r + r + gap) return true;
      }
      return false;
    };
    const add = (x, z, r, h, seed, deck = -1) => {
      const crag = { x, z, r, hit: r * CR.solid, h, seed, deck, home: true };
      TRACK.crags.list.push(crag);
      // (In every square it reaches into, so a sled only has to look in its own square.)
      const G = TRACK.crags.size, pad = r + 12;
      for (let ax = Math.floor((x - pad) / G); ax <= Math.floor((x + pad) / G); ax++) for (let az = Math.floor((z - pad) / G); az <= Math.floor((z + pad) / G); az++) {
        const key = ax + "," + az;
        if (!TRACK.crags.cells.has(key)) TRACK.crags.cells.set(key, []);
        TRACK.crags.cells.get(key).push(crag);
      }
    };
    const tall = (r, k) => r * (CR.tall[0] + hash(k, r) * (CR.tall[1] - CR.tall[0])) + 6;
    // (Since 2026-12-14 a rock formation stands round every bridge and between the legs of every
    // zigzag (race-3d.js: rockAndCliffs). No crags there: they would stand half buried in it.)
    const legPoints = TRACK.zigzags.map((zig) => zig.legs.map((leg) => { const p = []; for (let n = leg.from; n < leg.to; n += 3) p.push(n); return p; }));
    const inRock = (x, z, pad) => {
      for (const c of TRACK.crossings) if (Math.hypot(map.x[c.upper] - x, map.z[c.upper] - z) < RACE.rock.gorgeReach + pad) return true;
      for (const legs of legPoints) {
        let near = 0;
        for (const leg of legs) if (leg.some((n) => Math.abs(map.x[n] - x) < 75 + pad && Math.hypot(map.x[n] - x, map.z[n] - z) < 75 + pad)) near++;
        if (near >= 2) return true; // (between two legs: the rock hill)
      }
      return false;
    };
    const addFree = (x, z, r, h, seed) => { if (!inRock(x, z, r)) add(x, z, r, h, seed); };

    // 0. The ROCK MOUNTAINS (RACE.rock.mounts; Daniel 2026-12-14: "bigger, just a few colored rock
    // mountain/hill things", "taller, smoother colored individual mountains instead of lines of
    // rock"). Each stands half way between two stretches of path that are far apart along the
    // race, right where people would cut across, and fills the room there is between the two
    // strips. The best spots win: the biggest cuts, and the most room. (race-3d.js draws them:
    // rockAndCliffs + buildRock; they are solid: race-game.js rockHit.)
    // TRACK.mounts = [{ x, z, r (the radius at its foot), h (how tall), seed, tint (which color), skips }].
    {
      const RK = RACE.rock, S = 30, found = [];
      let ax = Infinity, bx = -Infinity, az = Infinity, bz = -Infinity;
      for (let n = 0; n <= N; n++) { ax = Math.min(ax, map.x[n]); bx = Math.max(bx, map.x[n]); az = Math.min(az, map.z[n]); bz = Math.max(bz, map.z[n]); }
      for (let gx = Math.floor((ax - 60) / S); gx <= Math.ceil((bx + 60) / S); gx++) for (let gz = Math.floor((az - 60) / S); gz <= Math.ceil((bz + 60) / S); gz++) {
        if (++work % 40 === 0) yield;
        const x = gx * S, z = gz * S, q = roomAt(x, z, 10, false, true);
        if (q.j1 < 0 || q.r < RK.mountSize[0] || q.d1 > 280) continue;
        // (The closest stretch far along the race from the closest one: about as far away? Then this is half way.)
        let d2 = Infinity, j2 = -1;
        for (let k = 0; k < q.count; k++) if (Math.abs(NEAR_J[k] - q.j1) >= RK.cutSkip && NEAR_D[k] < d2) { d2 = NEAR_D[k]; j2 = NEAR_J[k]; }
        if (j2 < 0 || d2 - q.d1 > 24) continue;
        const r = Math.min(RK.mountSize[1], q.r), skips = Math.abs(j2 - q.j1);
        found.push({ x, z, r, skips, score: Math.min(skips, 1200) * r, k: hash(gx, gz) });
      }
      found.sort((a, b) => b.score - a.score || a.k - b.k);
      for (const m of found) {
        if (TRACK.mounts.length >= RK.mounts) break;
        if (TRACK.mounts.some((o) => Math.hypot(o.x - m.x, o.z - m.z) < RK.mountApart)) continue;
        if (TRACK.crossings.some((c) => Math.hypot(map.x[c.upper] - m.x, map.z[c.upper] - m.z) < RK.massifReach * 1.25 + m.r + 20)) continue; // (not in a bridge's rock formation)
        if (onATrail(m.x, m.z, m.r + 12) || inCanyon(m.x, m.z, m.r + 30) || clearings.some((c) => Math.abs(c[0] - m.x) < m.r + 6 && Math.hypot(c[0] - m.x, c[1] - m.z) < m.r + 6)) continue;
        // (Not all the same: some a good deal smaller than the room there is, some taller for their width.)
        const seed = Math.floor(m.x * 3 + m.z * 7), r = m.r * (0.8 + 0.2 * ((m.k * 7.13) % 1));
        TRACK.mounts.push({ x: m.x, z: m.z, r, h: r * (RK.mountTall[0] + m.k * (RK.mountTall[1] - RK.mountTall[0])), seed, tint: TRACK.mounts.length, skips: m.skips });
      }
    }

    // (1. There used to be crags round every bridge here: the rock gorge replaces them.)

    // 2. Inside the loops: the line half way between the stretches of path far apart along the race,
    // so cutting across a loop means threading a gap. (The zigzags have their rock hills instead.)
    const boxes = [];
    const boxOf = (from, to, grow) => {
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let n = Math.max(0, from); n <= Math.min(N, to); n++) { x0 = Math.min(x0, map.x[n]); x1 = Math.max(x1, map.x[n]); z0 = Math.min(z0, map.z[n]); z1 = Math.max(z1, map.z[n]); }
      boxes.push([x0 - grow, x1 + grow, z0 - grow, z1 + grow]);
    };
    for (const c of TRACK.crossings) boxOf(c.bridge[0] - 20, c.tunnel[1] + 20, 40);
    const spots = [], seen = new Set(), S = CR.step;
    for (const [x0, x1, z0, z1] of boxes) {
      // (Looked at in squares of 2 × 2 spots: the middle of the square first. Only if that is near
      // enough to the line are its 4 spots looked at. Moving one step can change d2 − d1 by at most
      // twice the step, so this finds every spot the slow way would.)
      for (let cx = Math.floor(x0 / S / 2); cx <= Math.ceil(x1 / S / 2); cx++) for (let cz = Math.floor(z0 / S / 2); cz <= Math.ceil(z1 / S / 2); cz++) {
        if (++work % 40 === 0) yield;
        const key = cx + "," + cz;
        if (seen.has(key)) continue;
        seen.add(key);
        const c = roomAt((cx * 2 + 0.5) * S, (cz * 2 + 0.5) * S, CR.pathGap, true), slack = S * 1.42;
        if (c.d2 - c.d1 > S * 1.2 + slack || c.d1 > CR.between + slack || c.r < CR.fill - slack) continue;
        for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) {
          const gx = cx * 2 + a, gz = cz * 2 + b, x = gx * S, z = gz * S, q = roomAt(x, z, CR.pathGap, true);
          // (Half way between: about as far from the far-along stretch as from the closest one.)
          if (q.d2 - q.d1 > S * 1.2 || q.d1 > CR.between || q.r < CR.fill) continue;
          spots.push([x, z, Math.min(CR.size[1], q.r), hash(gx, gz)]);
        }
      }
    }
    spots.sort((a, b) => b[2] - a[2] || a[3] - b[3]); // (the biggest first, where there is most room)
    for (const [x, z, rMax, k] of spots) {
      if (++work % 40 === 0) yield;
      if (rMax < CR.size[0]) continue;
      const r = Math.max(CR.size[0], rMax * (0.75 + 0.25 * k));
      if (blocked(x, z, r) || crowded(x, z, r, CR.gap[0] + k * (CR.gap[1] - CR.gap[0]))) continue;
      addFree(x, z, r, tall(r, x + z), Math.floor(x * 3 + z * 7));
    }
    // (Then smaller ones in the holes left between them, so no gap is much wider than RACE.crags.gap.)
    const fit = (x, z, gap) => {
      const G = TRACK.crags.size, cx = Math.floor(x / G), cz = Math.floor(z / G);
      let r = Infinity;
      for (let ax = cx - 1; ax <= cx + 1; ax++) for (let az = cz - 1; az <= cz + 1; az++) {
        for (const o of TRACK.crags.cells.get(ax + "," + az) || []) if (o.home) r = Math.min(r, Math.hypot(o.x - x, o.z - z) - o.r - gap);
      }
      return r;
    };
    for (const [x, z, rMax] of spots) {
      if (++work % 40 === 0) yield;
      const r = Math.min(rMax, fit(x, z, CR.gap[0]));
      if (r < CR.fill || blocked(x, z, r)) continue;
      addFree(x, z, r, tall(r, x - z), Math.floor(x * 5 + z * 3));
    }

    // 3. Here and there: beside the path (just past the strip), and further out on the mountainside.
    for (let n = 40; n < finishN - 40; n += CR.pathEvery) {
      if (++work % 40 === 0) yield;
      if (hash(n, 3) > CR.pathChance) continue;
      const side = hash(n, 5) < 0.5 ? -1 : 1, seg = segments[n];
      const r = CR.size[0] + hash(n, 7) * (CR.size[1] - CR.size[0]);
      const [x, z] = spotOnMap(n, side * ((seg.width + (side > 0 ? seg.roomR : seg.roomL)) * RW + CR.clear + r + hash(n, 9) * 12));
      if (roomAt(x, z).r < r || blocked(x, z, r) || crowded(x, z, r, CR.gap[1]) || inRock(x, z, r)) continue;
      add(x, z, r, tall(r, n), n);
      // (Often a smaller one leaning against it.)
      if (hash(n, 11) < 0.6) {
        const a = hash(n, 13) * 6.28, r2 = r * (0.45 + hash(n, 15) * 0.3), x2 = x + Math.cos(a) * (r + r2) * 0.8, z2 = z + Math.sin(a) * (r + r2) * 0.8;
        if (roomAt(x2, z2).r >= r2 && !blocked(x2, z2, r2) && !crowded(x2, z2, r2, -r2)) addFree(x2, z2, r2, tall(r2, n + 1), n + 1);
      }
    }
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (let n = 0; n <= N; n++) { x0 = Math.min(x0, map.x[n]); x1 = Math.max(x1, map.x[n]); z0 = Math.min(z0, map.z[n]); z1 = Math.max(z1, map.z[n]); }
    const A = CR.landEvery;
    for (let gx = Math.floor((x0 - 300) / A); gx <= Math.ceil((x1 + 300) / A); gx++) for (let gz = Math.floor((z0 - 300) / A); gz <= Math.ceil((z1 + 300) / A); gz++) {
      if (++work % 40 === 0) yield;
      if (hash(gx + 0.5, gz) > CR.landChance) continue;
      const x = (gx + hash(gx, gz + 1)) * A, z = (gz + hash(gx + 2, gz)) * A, q = roomAt(x, z, CR.clear, false, true);
      if (q.d1 > 320 || q.r < CR.size[0] * 1.3) continue; // (not past the edge of the mountain)
      const r = Math.min(q.r, CR.size[1] * (0.8 + hash(gx, gz + 3) * 0.5));
      if (blocked(x, z, r) || crowded(x, z, r, CR.gap[1]) || inRock(x, z, r)) continue;
      add(x, z, r, tall(r, gx * 31 + gz), gx * 31 + gz);
      // (A little range: one or two more beside it.)
      for (let m = 0; m < 2; m++) {
        if (hash(gx + m, gz + 5) < 0.4) continue;
        const a = hash(gx * 3 + m, gz) * 6.28, r2 = r * (0.5 + hash(gx, gz * 3 + m) * 0.4), x2 = x + Math.cos(a) * (r + r2) * 0.85, z2 = z + Math.sin(a) * (r + r2) * 0.85;
        if (roomAt(x2, z2).r >= r2 && !blocked(x2, z2, r2) && !crowded(x2, z2, r2, -r2 * 0.5)) addFree(x2, z2, r2, tall(r2, gx + gz * 7 + m), gx * 13 + gz * 5 + m);
      }
    }
    // 4. In the WOODS: rock formations among the giant trees (Daniel 2026-12-14: "more rock
    // formations / large rocks in the forest"). Smaller crags, often two or three together.
    const B = CR.woodsEvery;
    for (let gx = Math.floor((x0 - 300) / B); gx <= Math.ceil((x1 + 300) / B); gx++) for (let gz = Math.floor((z0 - 300) / B); gz <= Math.ceil((z1 + 300) / B); gz++) {
      if (++work % 40 === 0) yield;
      if (hash(gx + 0.25, gz + 0.75) > CR.woodsChance) continue;
      const x = (gx + hash(gx + 4, gz)) * B, z = (gz + hash(gx, gz + 4)) * B, q = roomAt(x, z, CR.clear, false, true);
      if (q.j1 < 0 || segments[Math.min(N - 1, q.j1)].zone !== "woods" || q.d1 > 300) continue;
      const r = Math.min(q.r, CR.woodsSize[0] + hash(gx + 7, gz) * (CR.woodsSize[1] - CR.woodsSize[0]));
      if (r < CR.woodsSize[0] || blocked(x, z, r) || crowded(x, z, r, CR.gap[1]) || inRock(x, z, r)) continue;
      add(x, z, r, tall(r, gx * 17 + gz), gx * 17 + gz * 3);
      for (let m = 0; m < 2; m++) {
        if (hash(gx + m, gz + 9) < 0.35) continue;
        const a = hash(gx * 5 + m, gz) * 6.28, r2 = r * (0.45 + hash(gx, gz * 5 + m) * 0.35), x2 = x + Math.cos(a) * (r + r2) * 0.9, z2 = z + Math.sin(a) * (r + r2) * 0.9;
        if (roomAt(x2, z2).r >= r2 && !blocked(x2, z2, r2) && !crowded(x2, z2, r2, -r2 * 0.5)) addFree(x2, z2, r2, tall(r2, gx + gz * 11 + m), gx * 19 + gz * 7 + m);
      }
    }
    for (const crag of TRACK.crags.list) delete crag.home;

    // Nothing else stands inside a crag (the trees and rocks along the path).
    const inCrag = (x, z) => TRACK.crags.list.some((c) => Math.abs(c.x - x) < c.r + 3 && Math.hypot(c.x - x, c.z - z) < c.r + 3);
    for (const [key, list] of TRACK.solids.cells) TRACK.solids.cells.set(key, list.filter((t) => !inCrag(t.x, t.z)));
    segments.forEach((seg, n) => {
      seg.sprites = seg.sprites.filter((s) => { if (Math.abs(s.offset) < seg.width + 0.3) return true; const p = spotOnMap(n, s.offset * RW); return !inCrag(p[0], p[1]); });
    });
  }
}

// ---------- Where things are on the map ----------
// A sled on the path is at (y, x): y = how far along the path, x = how far to the side. The
// MAP is the mountain seen from above: every spot is (x, z) in map units (one map unit = 100
// track units; a sled is 6 wide). These two turn one into the other, exactly, in both directions,
// even far off the path.

// (y, x) on the path → the spot on the map. Fills in and returns `out`: { x, z, heading (which way the path points there) }.
function trackToWorld(y, x, out) {
  const map = TRACK.layout, N = TRACK.segments.length;
  const f0 = Math.max(0, Math.min(N - 0.001, y / RACE.segmentLength)), i = Math.floor(f0), f = f0 - i;
  const heading = map.heading[i] + (map.heading[i + 1] - map.heading[i]) * f, lat = x * RACE.roadWidth * 0.01;
  out.x = map.x[i] + (map.x[i + 1] - map.x[i]) * f + Math.cos(heading) * lat;
  out.z = map.z[i] + (map.z[i + 1] - map.z[i]) * f + Math.sin(heading) * lat;
  out.heading = heading;
  return out;
}

// A spot on the map → (y, x) on the stretch of path nearest to it. Fills in and returns `out`:
// { y, x, index (the segment), heading (of the path there), far (how far from the middle of the path, in map units) }.
// hint = the segment it was on a moment ago (so it does not flicker between two stretches that are equally near).
function worldToTrack(wx, wz, out, hint) {
  const map = TRACK.layout, grid = TRACK.grid, N = TRACK.segments.length;
  const cx = Math.floor(wx / grid.size), cz = Math.floor(wz / grid.size);
  let best = -1, bestD = Infinity;
  for (let ring = 1; ring <= 7; ring++) {
    for (let ax = cx - ring; ax <= cx + ring; ax++) for (let az = cz - ring; az <= cz + ring; az++) {
      if (ring > 1 && Math.abs(ax - cx) < ring && Math.abs(az - cz) < ring) continue; // (looked there already)
      for (const j of grid.cells.get(ax + "," + az) || []) {
        const d = (map.x[j] - wx) * (map.x[j] - wx) + (map.z[j] - wz) * (map.z[j] - wz);
        if (d < bestD) { bestD = d; best = j; }
      }
    }
    if (best >= 0 && bestD <= ring * grid.size * ring * grid.size) break;
  }
  if (hint !== undefined && hint >= 0 && best >= 0 && Math.abs(best - hint) > 30) {
    // Another stretch of path is nearer now. Only switch to it if it is clearly nearer.
    let near = -1, nearD = Infinity;
    for (let j = Math.max(0, hint - 10); j <= Math.min(N - 1, hint + 10); j++) {
      const d = (map.x[j] - wx) * (map.x[j] - wx) + (map.z[j] - wz) * (map.z[j] - wz);
      if (d < nearD) { nearD = d; near = j; }
    }
    if (Math.sqrt(nearD) < Math.sqrt(bestD) + 2.5) best = near;
  }
  if (best < 0) best = Math.max(0, Math.min(N - 1, hint || 0));
  // The exact spot: where a line straight out from the path passes through (wx, wz).
  const ahead = (n, f) => {
    const h = map.heading[n] + (map.heading[n + 1] - map.heading[n]) * f;
    return (wx - map.x[n] - (map.x[n + 1] - map.x[n]) * f) * Math.sin(h) - (wz - map.z[n] - (map.z[n + 1] - map.z[n]) * f) * Math.cos(h);
  };
  let j = Math.min(N - 1, best), guard = 0;
  while (j > 0 && ahead(j, 0) < 0 && guard++ < 8) j--;
  while (j < N - 1 && ahead(j, 1) >= 0 && guard++ < 16) j++;
  let lo = 0, hi = 1;
  for (let k = 0; k < 14; k++) { const mid = (lo + hi) / 2; if (ahead(j, mid) >= 0) lo = mid; else hi = mid; }
  const f = (lo + hi) / 2, h = map.heading[j] + (map.heading[j + 1] - map.heading[j]) * f;
  const lat = (wx - map.x[j] - (map.x[j + 1] - map.x[j]) * f) * Math.cos(h) + (wz - map.z[j] - (map.z[j + 1] - map.z[j]) * f) * Math.sin(h);
  out.index = j;
  out.y = (j + f) * RACE.segmentLength;
  out.x = lat / (RACE.roadWidth * 0.01);
  out.heading = h;
  out.far = Math.abs(lat);
  return out;
}

// Every solid thing near a spot on the map: calls visit(thing) for each ({ x, z, r, tall, soft, rock, seg, offset }).
function solidsNear(wx, wz, visit) {
  const grid = TRACK.solids, cx = Math.floor(wx / grid.size), cz = Math.floor(wz / grid.size);
  for (let ax = cx - 1; ax <= cx + 1; ax++) for (let az = cz - 1; az <= cz + 1; az++) {
    for (const thing of grid.cells.get(ax + "," + az) || []) visit(thing);
  }
}

// The best stretch of path to go back to from a spot on the map: of all the path within `reach`
// of it, the point that is FURTHEST along the race (but not past segment `last`). Returns its
// segment, or -1 if there is no path that close.
function furthestPathNear(wx, wz, reach, last) {
  const map = TRACK.layout, grid = TRACK.grid, ring = Math.ceil(reach / grid.size);
  const cx = Math.floor(wx / grid.size), cz = Math.floor(wz / grid.size);
  let best = -1;
  for (let ax = cx - ring; ax <= cx + ring; ax++) for (let az = cz - ring; az <= cz + ring; az++) {
    for (const j of grid.cells.get(ax + "," + az) || []) {
      if (j > best && j <= last && Math.hypot(map.x[j] - wx, map.z[j] - wz) <= reach) best = j;
    }
  }
  return best;
}

// Is there a secret trail near a spot on the map? No: null. Yes: { trail, d (how far from its
// middle line), s (how far along it) }. pad = how far away still counts as "near".
const TRAIL_AT = { trail: null, d: 0, s: 0 };
function trailAt(wx, wz, pad = 0) {
  let found = null, best = Infinity, at = 0;
  for (const t of TRACK.trails) {
    const reach = t.half + pad;
    if (wx < t.minX - reach || wx > t.maxX + reach || wz < t.minZ - reach || wz > t.maxZ + reach) continue;
    for (let i = 0; i < t.count; i++) {
      const d = (t.x[i] - wx) * (t.x[i] - wx) + (t.z[i] - wz) * (t.z[i] - wz);
      if (d < best) { best = d; found = t; at = i; }
    }
  }
  if (!found || Math.sqrt(best) > found.half + pad) return null;
  TRAIL_AT.trail = found; TRAIL_AT.d = Math.sqrt(best); TRAIL_AT.s = at * found.step;
  return TRAIL_AT;
}

// ---------- Mountain goats ----------
// A goat walks slowly from one side of the path to the other and back, and a little way up
// and down it. Where it is depends only on the clock, so every phone (and the referee)
// works out the same spot without sending any messages.
// Fills in and returns `out`: { x (sideways, in road widths), z (distance along the path), facing (-1 = walking left, 1 = right) }.
function goatSpot(goat, time, out) {
  const a = time * goat.speed + goat.phase;
  out.x = goat.range * Math.sin(a);
  out.z = goat.z + 500 * Math.sin(a * 0.6 + goat.phase);
  out.facing = Math.cos(a) >= 0 ? 1 : -1;
  return out;
}

// Is a sled bumping into this goat right now? (The goat is about as wide as a sled.)
const GOAT_SPOT = { x: 0, z: 0, facing: 1 };
function sledHitsGoat(sled, goat, time) {
  if ((sled.air || 0) > RACE.goatTall) return false; // (flying right over it)
  goatSpot(goat, time, GOAT_SPOT);
  return Math.abs(sled.x - GOAT_SPOT.x) < (SLED_WIDTH / 2 + RACE.goatWide / 2) / RACE.roadWidth
    && GOAT_SPOT.z > sled.y - RACE.goatWide / 2 && GOAT_SPOT.z < sled.y + RACE.sledLength + RACE.goatWide / 2;
}

// ---------- The cavern, and its falling stalactites ----------
// How far the cave has opened out into the giant cavern at piece n of the path: 0 = not in a cave,
// or in the tunnel at one of its mouths … 1 = the open cavern.
function cavernAt(n) {
  const seg = TRACK.segments[Math.max(0, Math.min(TRACK.segments.length - 1, n))];
  return seg.cavern || 0;
}
// A falling stalactite goes round and round by the clock, the same on every phone: it hangs
// shaking over the path (its shadow on the snow warns you), falls, stands stuck in the snow, sinks
// away, and after a while the next one has grown. Fills in and returns `out`:
// { stage ("gone", "warn", "fall", "stuck" or "sink"), t (how far through that stage, 0 … 1) }.
function dropSpot(drop, time, out) {
  const C = RACE.cave;
  let t = (time + drop.phase) % C.dropEvery;
  if (t < 0) t += C.dropEvery;
  const stages = [["warn", C.dropWarn], ["fall", C.dropFall], ["stuck", C.dropStuck], ["sink", C.dropSink]];
  for (const [stage, long] of stages) {
    if (t < long) { out.stage = stage; out.t = t / long; return out; }
    t -= long;
  }
  out.stage = "gone"; out.t = t / Math.max(0.01, C.dropEvery - C.dropWarn - C.dropFall - C.dropStuck - C.dropSink);
  return out;
}
// Is this stalactite hitting a sled right now? (As it comes down the last bit, and while it stands in the snow.)
const DROP_SPOT = { stage: "gone", t: 0 };
function sledHitsDrop(sled, drop, time) {
  dropSpot(drop, time, DROP_SPOT);
  if (!(DROP_SPOT.stage === "stuck" || (DROP_SPOT.stage === "fall" && DROP_SPOT.t > 0.5) || (DROP_SPOT.stage === "sink" && DROP_SPOT.t < 0.4))) return false; // (it hangs just over the sleds: it hits at once, and while its thick top is still going down through the path)
  const reach = (SLED_WIDTH / 2 + RACE.cave.dropWide * 100 * 0.8) * RACE.cave.dropReach; // (half a sled + most of its own thickness)
  return Math.abs(sled.x - drop.x) < reach / RACE.roadWidth && drop.z > sled.y - reach && drop.z < sled.y + RACE.sledLength + reach * 0.5;
}

// ---------- The slope and the speed ----------
// How much faster (or slower) a sled goes because of the slope under it: 1 on a normal
// slope, more where it is steep, less where it is flat or uphill. slope = how much the ground
// rises for every 1 forward (minus = downhill). (Phones use this for their sled, the referee for the bots.)
function slopeSpeed(slope) {
  const factor = 1 - (slope + RACE.slopeNormal) * RACE.slopeSpeed;
  return Math.max(RACE.slopeLimits[0], Math.min(RACE.slopeLimits[1], factor));
}

// ---------- Heights, jumps and flying ----------

// How high a ramp is at a spot (0 = no ramp there). A ramp starts flat and gets steeper
// toward its top edge, where it ends in a drop.
function rampHeightAt(z, x) {
  const seg = findSegment(z);
  if (!seg.ramps) return 0;
  let height = 0;
  for (const ramp of seg.ramps) {
    if (z < ramp.z0 || z >= ramp.z1 || Math.abs(x - ramp.offset) > ramp.half) continue;
    height = Math.max(height, ramp.height * Math.pow((z - ramp.z0) / (ramp.z1 - ramp.z0), 1.6));
  }
  return height;
}

// How high the ground is at a spot on the path (the path's own ups and downs, plus any ramp).
function trackHeight(z, x) {
  const seg = findSegment(z);
  const t = Math.max(0, Math.min(1, (z - seg.p1.world.z) / RACE.segmentLength));
  return seg.p1.world.y + (seg.p2.world.y - seg.p1.world.y) * t + rampHeightAt(z, x);
}

// Off the path? (Beside it, or on the island in the middle where the path splits.)
function offThePath(seg, x) {
  return Math.abs(x) > seg.width || Math.abs(x - seg.islandAt) < seg.island - 0.05;
}

// Flying! Call this right after moving a sled (oldY, oldX = where it was a moment ago).
// A sled has `air` (how high it is above the ground; 0 = on the ground) and `vy` (how fast
// it is going up, or down if minus). Riding off the top edge of a ramp throws it into the
// air at the ramp's angle; then gravity pulls it back down. Answers "launched" (it just
// took off), "flying", "landed" (it just came down) or "" (on the ground).
// (Phones use this for their own sled, and the referee for the bots.)
function sledFlight(s, oldY, oldX, dt) {
  if (s.air > 0) {
    // (Light vehicles fall slower and fly further; heavy ones drop sooner: rules.js VEHICLE_EFFECT.fall.)
    s.vy -= RACE.gravity * (s.fall || (s.look ? rideEffects(s.look).fall : 1)) * dt;
    s.air += trackHeight(oldY, oldX) + s.vy * dt - trackHeight(s.y, s.x);
    if (s.air > 0) return "flying";
    s.air = 0;
    s.vy = 0;
    return "landed";
  }
  // On the ground: did it just ride over the edge of a CLIFF? Then it flies off, carrying on the way
  // the path ran just before the edge (no kick upward), and falls to the snow far below.
  // (Anywhere on the face itself counts too: a sled that stopped exactly on the edge, or was put
  // down on the face, still flies off it instead of riding down a wall.)
  for (const c of TRACK.cliffs) {
    if (s.speed <= 0 || s.y <= oldY || oldY >= c.z + RACE.segmentLength || s.y <= c.z) continue;
    const before = trackHeight(oldY, oldX);
    s.vy = (trackHeight(c.z - 1, oldX) - trackHeight(c.z - 151, oldX)) / 150 * s.speed;
    s.air = before + s.vy * dt - trackHeight(s.y, s.x);
    if (s.air > 0) return "launched";
    s.air = 0;
    s.vy = 0;
  }
  // On the ground: did the ramp just end under the sled?
  if (s.speed <= 0 || rampHeightAt(oldY, oldX) - rampHeightAt(s.y, s.x) < 60) return "";
  const before = trackHeight(oldY, oldX);
  // How steeply it was going up: the ramp itself, plus the slope of the path under the ramp.
  // (A boosted sled flies further, but the ramp does not kick it any harder than a sled at
  // top speed, or boosted jumps would go half way down the mountain.)
  const ramp = Math.max(0, Math.min(0.5, (rampHeightAt(oldY, oldX) - rampHeightAt(oldY - 150, oldX)) / 150));
  const path = (before - trackHeight(oldY - 150, oldX)) / 150 - (rampHeightAt(oldY, oldX) - rampHeightAt(oldY - 150, oldX)) / 150;
  s.vy = path * s.speed + ramp * Math.min(s.speed, RACE.maxSpeed);
  s.air = before + s.vy * dt - trackHeight(s.y, s.x);
  if (s.air > 0) return "launched";
  s.air = 0;
  s.vy = 0;
  return "";
}

// Sleds only bump when one runs into the BACK of another, nearly straight from behind. Side by
// side they overlap and cross over each other freely. Is sled `a` bumping sled `b`?
// No: null. Yes: { side: which way the sled at the back should slide to get clear (-1 left,
// 1 right), behind: true if `a` is the one at the back }.
// (Every phone checks this for its own sled, and the referee for the bots. The callers also
// let a sled straight through when it is boosting, or when the other one is spinning out or
// has just hit something.)
function sledsTouch(a, b) {
  const dx = (a.x - b.x) * RACE.roadWidth, dy = a.y - b.y;
  if (Math.abs(dx) >= SLED_WIDTH * RACE.bumpLine || Math.abs(dy) >= RACE.sledLength) return null;
  if (Math.abs((a.air || 0) - (b.air || 0)) > 250) return null; // (one of them is flying over the other)
  const side = dx > 0 ? 1 : dx < 0 ? -1 : (String(a.id) < String(b.id) ? -1 : 1);
  return { side, behind: dy < 0 };
}

// ---------- The shortcut down the mountain face ----------
// It is a narrow, winding way with rocks and trees standing in it, first on one side and then
// on the other. A sled that drives itself (a bot, or a player in easy mode) asks here where to
// aim: the far side from the next rock or tree, or the middle if the way ahead is clear.
// segment = where the sled is; returns a sideways spot (road widths), or null if this is not
// a shortcut like that.
function shortcutLine(segment) {
  const fork = segment.fork;
  if (!fork || !fork.fastSide || fork.secretSide || segment.island < 0.3) return null;
  const side = fork.fastSide, segments = TRACK.segments;
  const middleOf = (seg) => (seg.islandAt + side * seg.island + side * seg.width) / 2;
  let lean = 0; // which side of the middle the next thing stands on (-1 / 1), 0 = nothing near
  for (let i = segment.index; i <= Math.min(segments.length - 1, segment.index + 14) && !lean; i++) {
    for (const sprite of segments[i].sprites) {
      if (!SPRITE_SIZES[sprite.type].solid || (sprite.offset - segments[i].islandAt) * side <= segments[i].island || Math.abs(sprite.offset) > segments[i].width) continue;
      lean = sprite.offset >= middleOf(segments[i]) ? 1 : -1;
    }
  }
  const ahead = segments[Math.min(segments.length - 1, segment.index + 4)];
  if (ahead.island < 0.3) return null; // (the shortcut is ending)
  const half = Math.abs(side * ahead.width - (ahead.islandAt + side * ahead.island)) / 2;
  return middleOf(ahead) - lean * half * 0.6;
}
