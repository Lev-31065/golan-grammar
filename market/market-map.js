// market-map.js — MARKET TRADERS: the places of each country and their drawing (Market Traders 2, 2026-12-22:
// Daniel: "All of the visuals need to be WAY better").
//
// Israel has 6 places: the shuk (Machane Yehuda), the streets around it (Agripas St. & Nachlaot), the Old City,
// the Jerusalem hills (a forest with trees to chop), the Dead Sea (a beach behind a ticket gate, mud and salt) and
// Jaffa beach. Mexico, Seattle and Berlin have 4: market, town, nature, beach.
//
// A place is a grid of squares (MK.tile = 48 map units each), seen from above and a little from the front
// ("3/4 view", like Stardew Valley): the top of a thing is drawn higher up than its foot. Everything is drawn
// by code, once, into two pictures: the ground (under the people) and the "over" picture (tree tops, arches,
// lamps, laundry: the people walk UNDER them). Small moving bits (water, smoke, birds) are drawn every frame.
//
// What the game reads from a place (mkMakeZone): its size, which squares are solid, its points (traders, my
// stall, the bus stop, the exits, the Dead Sea gate, the trees and mud to gather), where finds (✨) may appear,
// where the crowd walks, where the street people and the stray animals stand, and where the lamps glow at night.

// ---------- Who stands where, and the list of places ----------

const MK_ROSTER = {
  il: {
    // (since 2026-12-23b Jerusalem's shuk, Agripas & Nachlaot and the Old City are ONE place, "market": mkmJerusalem.
    // Its parts ("areas") keep their own lists: shuk / streets / town.)
    shuk: ["rocks", "produce", "spices", "sweets", "deli", "jewelry", "crafts", "flowers"],
    streets: ["makolet", "fabric", "carpenter", "tailor", "silversmith", "petshop", "secondhand", "falafel"],
    town: ["antiques", "souvenirs", "kaak"],
    hills: ["lumberjack", "farmstand"],
    nature: ["deadsea", "cosmetics", "gate"], // "gate" is the beach's ticket booth: a gate point, not a trader point
    beach: ["kiosk", "flea"],
  },
  mx: { market: ["rocks", "produce", "chiles", "sweets", "crafts", "silver", "toys", "juice"], town: ["antiques", "books", "street"], nature: ["pyramid"], beach: ["playa", "fisher"] },
  us: { market: ["rocks", "produce", "fish", "flowers", "bakery", "honey", "crafts", "spices"], town: ["antiques", "books", "cart"], nature: ["gift"], beach: ["kiosk", "surf"] },
  de: { market: ["rocks", "antiques", "vinyl", "clothes", "toys", "books", "imbiss", "obst"], town: ["spaeti", "baeckerei", "doener"], nature: ["kiosk"], beach: ["bernstein", "fisch"] },
};
// Everyone who stands in Jerusalem's one big place.
MK_ROSTER.il.market = [...MK_ROSTER.il.shuk, ...MK_ROSTER.il.streets, ...MK_ROSTER.il.town];

// The places of each country, in order. (The shuk, Agripas & Nachlaot and the Old City are all "market"; so are the other countries' town and market: market-town.js.)
const MK_ZONE_LIST = {
  il: ["market", "hills", "nature", "beach"],
  mx: ["market", "nature", "beach"],
  us: ["market", "nature", "beach"],
  de: ["market", "nature", "beach"],
};

// Each country's colors. stone/walls = house walls, pave = the ground, look = which kind of houses and roofs.
const MKM_STYLE = {
  il: {
    look: "jstone", roof: "flat", walls: ["#eadcc0", "#e4d2ae", "#efe2c9", "#e0cba6", "#e9d8b8"],
    shutters: ["#4f8a76", "#3e7896", "#5e8f5a", "#2f6f8f"], doors: ["#2f6f9a", "#3c6a56", "#7a4a2a", "#356c8c"],
    pave: "#d9c8a5", trim: "#f3ead6", accent: "#2f6f9a",
  },
  mx: {
    look: "plaster", roof: "flat", walls: ["#e46b8f", "#f2c14e", "#3a86c8", "#f08a3c", "#4fb286", "#9b5de5", "#f6d7b0"],
    shutters: ["#2a6f97", "#c0392b", "#1e8449", "#7d3c98"], doors: ["#6e3b1f", "#1f5f8b", "#8e2c48", "#2b6e4f"],
    pave: "#c27b55", trim: "#fff4de", accent: "#e63946",
  },
  us: {
    look: "brick", roof: "tar", walls: ["#9c4a3a", "#a85a44", "#874236", "#b06a4a", "#7d5546"],
    shutters: ["#2f4f4f", "#3b5a40", "#5a3a2a"], doors: ["#2f4a3a", "#6b2f2a", "#2a3d55", "#4a3a2a"],
    pave: "#8a8378", trim: "#efe7d8", accent: "#2f6b4f",
  },
  de: {
    look: "altbau", roof: "slate", walls: ["#e9c9a0", "#b9d1c9", "#e6b8a8", "#d8d0e8", "#f0e2b0", "#e8dfc9", "#cfd8d6"],
    shutters: ["#556b6f", "#7a5a48", "#3f5a4a"], doors: ["#5a3b2a", "#2f4a5a", "#6a2f2f", "#3a4a3a"],
    pave: "#9a958c", trim: "#f6f1e6", accent: "#f5c518",
  },
};

// Each place's look (the game only checks that a theme exists; the drawing reads these).
const MK_THEMES = {
  il: {
    market: { name: "Machane Yehuda", pave: "slab", ground: "#d9c8a5", over: "ironroof" },
    streets: { name: "Agripas St. & Nachlaot", pave: "slab", ground: "#d6c4a0" },
    town: { name: "The Old City", pave: "bigslab", ground: "#d8c6a0" },
    hills: { name: "The Jerusalem Forest", pave: "grass", ground: "#9aa65e" },
    nature: { name: "The Dead Sea", pave: "sand", ground: "#e6d3ae", water: "#3fc4c9" },
    beach: { name: "Jaffa Beach", pave: "sand", ground: "#efd8a6", water: "#2f8fc8", band: "jaffa" },
  },
  mx: {
    market: { name: "Mercado de Coyoacán", pave: "terracotta", ground: "#c27b55", over: "papel" },
    town: { name: "Centro Histórico", pave: "bigslab", ground: "#b9b0a2", band: "zocalo" },
    nature: { name: "Teotihuacán", pave: "drygrass", ground: "#cdbb7e", band: "pyramid" },
    beach: { name: "Puerto Escondido", pave: "sand", ground: "#efcf8e", water: "#1f86bd", band: "palms" },
  },
  us: {
    market: { name: "Pike Place Market", pave: "plank", ground: "#8d6c55", over: "beams" },
    town: { name: "Pioneer Square", pave: "cobble", ground: "#9d978c", band: "seattle" },
    nature: { name: "Discovery Park", pave: "grass", ground: "#7aa25c", water: "#4b7d99", band: "sound" },
    beach: { name: "Alki Beach", pave: "sand", ground: "#d9ccad", water: "#4f86a3", band: "skyline" },
  },
  de: {
    market: { name: "Flohmarkt am Mauerpark", pave: "gravel", ground: "#bdb49c", over: "lights" },
    town: { name: "Kreuzberg", pave: "cobble", ground: "#a19c93", band: "kreuzberg" },
    nature: { name: "Grunewald", pave: "forest", ground: "#6f9a56", water: "#3f6f86", band: "grunewald" },
    beach: { name: "Rügen", pave: "sand", ground: "#ebe1c4", water: "#5f8fa6", band: "chalk" },
  },
};

// ---------- Building a place ----------

// A little helper that fills in a place: solid squares, things to draw, points.
function mkmBuilder(country, zoneId, w, h) {
  const z = {
    id: zoneId, country, w, h,
    theme: MK_THEMES[country][zoneId],
    style: MKM_STYLE[country],
    solid: new Uint8Array(w * h),
    locked: null,       // squares that are solid while the Dead Sea gate is shut
    things: [],         // what is drawn (houses, stalls, trees…): { kind, x, y, w, h, … } in squares
    points: [],         // where you can do something (traders, my stall, the bus stop, exits, the gate, gathering)
    findTiles: [], walkTiles: [], people: [], petSpots: [], lamps: [],
    ground: [],         // the ground's surfaces: { k: "slab" | "sand" | …, r: [x, y, w, h] } or { k, pts, wd } (a path)
    decals: [],         // small things painted on the ground (drains, leaves, flowers…)
    amb: [],            // moving bits drawn every frame (water, smoke, flags…)
  };
  const noFind = new Uint8Array(w * h), noWalk = new Uint8Array(w * h);
  const inside = (x, y) => x >= 0 && y >= 0 && x < w && y < h;
  const B = {
    z, rand: mkRand("zone" + country + zoneId),
    solid(x, y, ww = 1, hh = 1, v = 1) { for (let j = y; j < y + hh; j++) for (let i = x; i < x + ww; i++) if (inside(i, j)) z.solid[j * w + i] = v; },
    open(x, y, ww = 1, hh = 1) { B.solid(x, y, ww, hh, 0); },
    thing(kind, x, y, ww, hh, more = {}) { const th = { ...more, kind, x, y, w: ww, h: hh, sub: more.kind }; z.things.push(th); return th; }, // more.kind (the type of shop or tree) is kept as th.sub
    block(kind, x, y, ww, hh, more = {}) { B.solid(x, y, ww, hh); return B.thing(kind, x, y, ww, hh, more); },
    prop(p, x, y, more = {}) { return B.block("prop", x, y, more.w2 ? 2 : 1, 1, { p, ...more }); },   // a solid little thing on one square
    deco(p, x, y, more = {}) { return B.thing("prop", x, y, 1, 1, { p, ...more }); },  // the same, but you can walk over it
    ground(k, r, more = {}) { z.ground.push({ k, r, ...more }); },
    path(k, pts, wd, more = {}) { z.ground.push({ k, pts, wd, ...more }); },
    noFind(x, y, ww = 1, hh = 1) { for (let j = y; j < y + hh; j++) for (let i = x; i < x + ww; i++) if (inside(i, j)) noFind[j * w + i] = 1; },
    noWalk(x, y, ww = 1, hh = 1) { for (let j = y; j < y + hh; j++) for (let i = x; i < x + ww; i++) if (inside(i, j)) noWalk[j * w + i] = 1; },
    point(p) { z.points.push(p); B.noFind(p.x, p.y); return p; },
    exit(x, y, to, dir) {
      B.point({ kind: "exit", x, y, to }); B.point({ kind: "exit", x, y: y + 1, to });
      B.thing("arrow", x, y, 1, 2, { to, dir });
    },
    stop(x, y, look) { B.point({ kind: "stop", x, y }); B.noFind(x, y + 1); return B.thing("busstop", x, y, 1, 1, { look }); },
    lamp(x, y) { z.lamps.push([x, y]); },
    // A market stall facing down: the trader stands behind the counter, you stand at the front.
    stall(id, bx, by, bw, bh, more = {}) {
      const bottom = by + bh;
      const th = B.block("stall", bx, by, bw, bh, { trader: id, face: "down", ...more });
      B.point({ kind: "trader", id, x: bx + Math.floor(bw / 2), y: bottom, box: [bx, by, bw, bh], face: "down",
        keeper: { x: bx + bw / 2, y: bottom - 0.72, dir: "down", clip: bottom - 1.08 }, label: [bx + bw / 2, bottom - 2.95] });
      B.noFind(bx, bottom, bw, 1);
      return th;
    },
    // A shop in a house's front (baseY = where the wall meets the street): a little table out front, the shopkeeper
    // in the doorway behind it.
    shop(id, bx, baseY, bw, more = {}) {
      const th = B.block("shop", bx + 1, baseY, bw - 2, 1, { trader: id, face: "down", sx: bx, sw: bw, base: baseY, ...more });
      B.point({ kind: "trader", id, x: bx + Math.floor(bw / 2), y: baseY + 1, box: [bx, baseY - 2, bw, 3], face: "down",
        keeper: { x: bx + bw / 2, y: baseY + 0.06, dir: "down", clip: baseY - 0.28 }, label: [bx + bw / 2, baseY - 2.3] });
      B.noFind(bx, baseY, bw, 2);
      return th;
    },
    // A little hut or kiosk with a serving window (bw × 2 squares).
    kiosk(id, bx, by, bw, more = {}) {
      const th = B.block("kiosk", bx, by, bw, 2, { trader: id, face: "down", ...more });
      B.point({ kind: "trader", id, x: bx + Math.floor(bw / 2), y: by + 2, box: [bx, by, bw, 2], face: "down",
        keeper: { x: bx + bw / 2, y: by + 1.92, dir: "down", clip: by + 1.42 }, label: [bx + bw / 2, by - 0.35] });
      B.noFind(bx, by + 2, bw, 1);
      return th;
    },
    // A cart on a square (2 × 1): the seller stands behind it.
    cart(id, cx, cy, more = {}) {
      const th = B.block("cart", cx, cy, 2, 1, { trader: id, face: "down", ...more });
      B.point({ kind: "trader", id, x: cx + 1, y: cy + 1, box: [cx, cy - 1, 2, 2], face: "down",
        keeper: { x: cx + 1, y: cy + 0.02, dir: "down", clip: cy - 0.42 }, label: [cx + 1, cy - 1.85] });
      B.noFind(cx, cy + 1, 2, 1); B.noWalk(cx, cy - 1, 2, 1);
      return th;
    },
    gather(gid, res, x, y, stand) {
      B.solid(x, y);
      B.point({ kind: "gather", gid, res, x, y, stand });
      B.noFind(stand[0], stand[1]);
    },
    finish() {
      // Squares to find things on, and for the crowd to walk on.
      const used = new Set(z.points.map((p) => `${p.x},${p.y}`));
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (z.solid[i] || (z.locked && z.locked[i])) continue;
        if (x === 0 || x === w - 1) continue;
        if (!noWalk[i]) z.walkTiles.push([x, y]);
        if (used.has(`${x},${y}`) || noFind[i]) continue;
        z.findTiles.push([x, y]);
      }
      z.things.forEach((th, i) => { th.n = i; });
      z._noFind = noFind; z._noWalk = noWalk; // (for mkmJoin)
      return z;
    },
  };
  return B;
}

// ---------- One big place made of parts (Jerusalem, 2026-12-23b) ----------
// Daniel's sister: "the shuk, nachlaot, and old city sections need to be blended together, or like basically all
// combined into one map." Each part is still built by its own function (in its own squares), then copied into the big
// place at its offset (ox, oy): its solid squares, things, points, ground, lamps… The big place remembers its parts in
// z.areas = [{ id, x, y, w, h, theme }]: prices, finds, the night's music, the street people and the name at the top
// follow the part I'm standing in (mkAreaAt).

// A point moved by (dx, dy) squares (with its box, the keeper's spot, the label…).
function mkmShiftPoint(p, dx, dy) {
  const q = { ...p, x: p.x + dx, y: p.y + dy };
  const four = (a) => [a[0] + dx, a[1] + dy, ...a.slice(2)];
  for (const key of ["box", "goods", "label", "door", "stand"]) if (Array.isArray(p[key])) q[key] = four(p[key]);
  if (p.keeper) q.keeper = { ...p.keeper, x: p.keeper.x + dx, y: p.keeper.y + dy, clip: typeof p.keeper.clip === "number" ? p.keeper.clip + dy : p.keeper.clip };
  return q;
}

// Copy a finished part (sub) into the builder B's place at (ox, oy).
function mkmJoin(B, sub, ox, oy) {
  const z = B.z;
  for (let y = 0; y < sub.h; y++) for (let x = 0; x < sub.w; x++) {
    const X = x + ox, Y = y + oy;
    if (X < 0 || Y < 0 || X >= z.w || Y >= z.h) continue;
    const i = y * sub.w + x;
    z.solid[Y * z.w + X] = sub.solid[i];
    if (sub._noFind && sub._noFind[i]) B.noFind(X, Y);
    if (sub._noWalk && sub._noWalk[i]) B.noWalk(X, Y);
  }
  const P = (a) => [a[0] + ox, a[1] + oy, ...a.slice(2)];
  for (const th of sub.things) {
    const q = { ...th, x: th.x + ox, y: th.y + oy, area: sub.id };
    if (typeof th.sx === "number") q.sx = th.sx + ox;
    for (const key of ["base", "y0", "y1"]) if (typeof th[key] === "number") q[key] = th[key] + oy;
    z.things.push(q);
  }
  for (const p of sub.points) z.points.push(mkmShiftPoint(p, ox, oy));
  for (const g of sub.ground.slice(sub.baseGround ? 1 : 0)) z.ground.push(g.pts ? { ...g, pts: g.pts.map(P) } : { ...g, r: P(g.r) });
  for (const d of sub.decals) z.decals.push({ ...d, x: d.x + ox, y: d.y + oy });
  // (the street people stand by part: [x, y, part]; the strays keep their old save key: [x, y, "part-i"])
  for (const p of sub.people) z.people.push([p[0] + ox, p[1] + oy, sub.id]);
  sub.petSpots.forEach((p, i) => z.petSpots.push([p[0] + ox, p[1] + oy, `${sub.id}-${i}`]));
  for (const l of sub.lamps) z.lamps.push(P(l));
}

// Which part of the place is square x, y in? → its id ("market", "streets", "town"), or the place's own id.
function mkAreaAt(z, x, y) {
  if (!z || !z.areas) return z ? z.id : "market";
  const hit = (q) => x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h;
  const a = z.areas.find((q) => q.over && hit(q)) || z.areas.find(hit); // (over: a neighborhood inside a part, market-quarter.js)
  return a ? a.id : z.id;
}
// The part I'm standing in now.
function mkAreaHere() {
  if (typeof mk === "undefined" || !mk.zone) return "market";
  return mkAreaAt(mk.zone, Math.floor(mk.me.x / MK.tile), Math.floor(mk.me.y / MK.tile));
}

// ----- Jerusalem: the Old City, Agripas & Nachlaot and the shuk, side by side as ONE place (100 × 23) -----
// Between Nachlaot and the shuk a street comes in from the top, with the bus stop right above my stall; the big
// house is at the bottom between them (market-rooms.js).
// Below the old bottom edge (Daniel 2026-12-24: "maybe vertical street in nachlaot going up or down would be better"): a
// lane goes DOWN from the Nachlaot street (x 42–44) with houses for sale on both sides (MK_ESTATE.il lane-1…8), each
// with a little front path; the rest of the new rows are Jerusalem rooftops. (lane: x, width; houses: 4 rows each)
const MKM_JERUSALEM = {
  w: 100, h: 23, below: 16, lane: [42, 3],
  parts: [["town", 0], ["streets", 32], ["market", 66]],
  house: { x: 58, y: 15, w: 16, h: 8 }, // the big house and its garden (market-rooms.js mkmBigHouse)
};
function mkmJerusalem(c, zoneId) {
  const J = MKM_JERUSALEM;
  const H = J.h + J.below;
  // HaEgoz Street's sections (2026-12-24g): as many as the shuk needs now (market-own.js mkShukSections)
  let egoz = MKM_EGOZ.min;
  try { if (typeof mkShukSections === "function") egoz = mkShukSections(); } catch (error) { egoz = MKM_EGOZ.min; }
  const W = J.w + mkmEgozW(egoz);
  const B = mkmBuilder(c, zoneId, W, H), z = B.z;
  z.areas = [];
  // one paving under the streets and the shuk (no seam where they meet), the Old City's big slabs fading into it
  B.ground("bigslab", [0, 0, 33, H]);
  B.ground("slab", [32, 0, W - 32, H], { soft: true });
  for (const [id, ox] of J.parts) {
    const make = { town: mkmOldCity, streets: mkmStreets, market: mkmMarket }[id];
    const sub = make(c, id, true);
    z.areas.push({ id, x: ox, y: 0, w: sub.w, h: H, theme: sub.theme }); // (the rows below belong to the part above them)
    mkmJoin(B, sub, ox, 0);
  }
  // (the shuk's part goes on along HaEgoz Street; its roof is drawn only over the old shuk: roofW)
  const shukArea = z.areas.find((a) => a.id === "market");
  shukArea.roofW = shukArea.w; shukArea.w += mkmEgozW(egoz);
  mkmEgozStreet(B, H, egoz);
  // the street corner between Nachlaot and the shuk: a road comes in from the top; the bus stop is above my stall
  B.ground("sidewalk", [64, 0, 12, 5], { soft: true });
  B.ground("asphalt", [66, 0, 8, 3]);
  B.solid(66, 0, 8, 1); // (the road goes on, off the map)
  B.z.decals.push({ k: "crossing", x: 66, y: 2, w: 8 });
  B.block("shelter", 67, 3, 4, 1, { look: c });
  B.stop(71, 3, c);
  B.prop("bin", 75, 3);
  B.prop("lamppost", 64, 3);
  B.lamp(64.5, 2.6); B.lamp(74.5, 2.6);
  // the big house by the shuk, with its garden
  if (typeof mkmBigHouse === "function") mkmBigHouse(B, J.house);
  mkmNachlaotLane(B, J);
  return B.finish();
}

// The lane down from Nachlaot: rooftops left and right, 4 houses on each side facing a front path, a bench at the end.
function mkmNachlaotLane(B, J) {
  const top = J.h, H = J.h + J.below, [lx, lw] = J.lane;
  if (typeof mkmQuarter === "function") mkmQuarter(B, J); // (2026-12-25c: the Jewish Quarter, market-quarter.js; it was rooftops)
  else B.block("roofs", 0, top, lx - 6, J.below, {});
  mkmShukAlleys(B, J); // (right of the lane: the alleys of stalls below the shuk, 2026-12-24e; they were rooftops)
  for (let i = 0; i < 4; i++) {
    const y = top + i * 4;
    B.block("bld", lx - 6, y, 6, 3, { face: 1.8, floors: 1, tone: i, nach: true, red: i === 1 });
    B.block("bld", lx + lw, y, 6, 3, { face: 1.8, floors: 1, tone: (i + 2) % 5, nach: true, red: i === 3 });
    B.noFind(lx - 6, y + 3, 6, 1); B.noFind(lx + lw, y + 3, 6, 1);
    B.deco(i % 2 ? "leaves" : "drain", lx + 1, y + 1);
    B.lamp(lx + 0.2, y + 2.6);
  }
  // cats' bowls along the lane (things you walk past, so nothing blocks a front path)
  for (let y = top + 1; y < H - 1; y += 5) B.deco("catbowl", lx + lw - 1, y);
  B.z.people.push([lx + 1, top + 6, "streets"]);
}


// ----- The shuk's square, the courtyards below it, and HaEgoz Street (2026-12-24g) -----
// 24e: "The shuk should be a square … open shops for players to buy, and maybe smaller alleys" → ~30 stalls to rent in
// alleys below the square. 24g, Daniel: "can you make less shops for sale, there are way too many. The map should be
// shops for sale on the street, so maybe instead you could extend mahane yehuda to the right … If the game ever gets
// full … just keep on extending mahane yehuda to the right but for now just a few shops for sale is good. The rest of
// the area can be like courtyard and fruit trees and stuff."
// So now: below the square, two COURTYARDS (a garden with fruit trees and a fountain on the left, a stone courtyard on
// the right with the barber 💈, the clothes shop 👕 and, since 24h, two restaurants with tables outside), and the stalls
// for rent are on a new covered street going RIGHT from the shuk: HaEgoz Street (MKM_EGOZ, a real street of Machane
// Yehuda). It is built in SECTIONS of 6 stalls; every phone works out how many from who rents what (market-own.js
// mkShukSections: one more section whenever 30% or less of the shuk's stalls are free), so the map grows by itself.
// The order board's square (2026-12-24f): in the wide street just below the bus stop corner. box = the board (solid),
// zone = the colored square around it, door = where you stand to read it.
const MKM_BOARD_TOWN = { box: [29, 5, 4, 1], zone: [29, 5, 5, 3], door: [31, 6] };
const MKM_BOARD = { il: { box: [63, 5, 4, 1], zone: [63, 5, 5, 3], door: [65, 6] }, mx: MKM_BOARD_TOWN, us: MKM_BOARD_TOWN, de: MKM_BOARD_TOWN };
// The barber and the clothes shop: shop fronts on the square right under the shuk (5 × 3; the door in the middle of
// the bottom row is open: walking into it takes you inside, market-inside.js). 2026-12-24k, Daniel: "bring the haircut
// shop, clothes shop, and resturants further up so they are closer to the shuk" (they were in the courtyard below).
const MKM_SALONS_TOWN = { barber: [41, 16], clothes: [47, 16] };
const MKM_ALLEYS = { salons: { il: { barber: [75, 16], clothes: [81, 16] }, mx: MKM_SALONS_TOWN, us: MKM_SALONS_TOWN, de: MKM_SALONS_TOWN } };
function mkmAlleySlots(c) {
  return Object.entries(MKM_ALLEYS.salons[c] || {}).map(([svc, [x, y]]) => ({ x, y, kind: "salon", svc }));
}
// The restaurants (2026-12-24h, moved up 24k): two shop fronts next to the barber and the clothes shop, and the tables
// outside on the terrace in front of them (solid squares, numbered 1–8 in this order for the waiter: market-waiter.js;
// market-food.js draws them and the people eating).
// (The other countries: their main restaurant in the same row below their market; dx = how far their terrace is from
// Jerusalem's, for the waiter who walks there.)
const MKM_TABLES_TOWN = { dx: -34, tables: [[54, 21], [57, 21], [60, 21], [63, 21], [54, 24], [57, 24], [60, 24], [63, 24]] };
const MKM_FOOD = {
  il: { places: { hummus: [87, 16], cafe: [93, 16] }, dx: 0, tables: [[88, 21], [91, 21], [94, 21], [97, 21], [88, 24], [91, 24], [94, 24], [97, 24]] },
  mx: { places: { fonda: [53, 16] }, ...MKM_TABLES_TOWN },
  us: { places: { diner: [53, 16] }, ...MKM_TABLES_TOWN },
  de: { places: { gasthaus: [53, 16] }, ...MKM_TABLES_TOWN },
};
// More restaurants, and empty places to buy (2026-12-26c): shop fronts (5 × 3) in a row, [place, x, y]. A place called
// my1 / my2 is for sale: buy it and it's your own restaurant (market-myrest.js). Their tables are inside.
// Jerusalem: in the stone courtyard below the terrace; other countries: a street of food below the town square.
const MKM_FOOD_ROW = {
  il: [["sabich", 75, 28], ["my1", 81, 28], ["my2", 88, 28], ["pizza", 94, 28]],
  mx: [["taqueria", 1, 17], ["my1", 7, 17], ["my2", 20, 17], ["mariscos", 26, 17]],
  us: [["burger", 1, 17], ["my1", 7, 17], ["my2", 20, 17], ["noodle", 26, 17]],
  de: [["imbiss", 1, 17], ["my1", 7, 17], ["my2", 20, 17], ["konditorei", 26, 17]],
};
function mkmFoodRow(B) {
  const row = MKM_FOOD_ROW[B.z.country] || [];
  for (const [key, x, y] of row) {
    B.solid(x, y, 5, 3); B.noFind(x, y + 3, 5, 1);
    B.open(x + 2, y + 2); // (the doorway: step into it = go inside)
    B.point({ kind: "exit", door: true, to: `in-${key}`, x: x + 2, y: y + 2 });
    if (row.some((q) => q[1] === x + 6)) B.solid(x + 5, y, 1, 3); // (the wall between two houses)
    B.lamp(x - 0.5, y + 3.4); B.lamp(x + 5.5, y + 3.4);
  }
}
// HaEgoz Street: starts at x (right of the shuk), sec = a section's width (3 stalls a row, 2 rows), end = the low wall
// closing it. stalls = [x in the section, y] of the 6 stalls (5 × 3, you stand below); rent = their monthly rent
// (shekels before MK_RENT_K; 10 less for each section further away). freeShare: open a new section when this share
// of the shuk's stalls (or less) is free; max = never more sections than this (the map's picture gets blurry).
const MKM_EGOZ = {
  x: 100, sec: 18, end: 2, min: 1, max: 8, freeShare: 0.3,
  stalls: [[1, 3], [7, 3], [13, 3], [1, 9], [7, 9], [13, 9]],
  rent: [170, 160, 170, 150, 140, 150],
  fruit: ["fig", "pomegranate", "lemon"],
  trees: ["carob", "almond", "cypress"],
  sign: ["רְחוֹב הָאֱגוֹז", "HaEgoz St."],
};
function mkmEgozW(n) { return n * MKM_EGOZ.sec + MKM_EGOZ.end; }

// The square right under the market's stalls (2026-12-24k): the barber 💈, the clothes shop 👕 and the restaurants 🍽️ in
// a row of houses (their fronts: market-salon.js / market-food.js; walk in through the door in the middle:
// market-inside.js), the restaurants' tables outside in front of them.
function mkmFrontRow(B) {
  const z = B.z, F = MKM_FOOD[z.country], doors = Object.entries({ ...MKM_ALLEYS.salons[z.country], ...F.places }).map(([key, [x, y]]) => [key, x, y]);
  doors.forEach(([key, x, y], i) => {
    B.solid(x, y, 5, 3); B.noFind(x, y + 3, 5, 1);
    B.open(x + 2, y + 2); // (the doorway: step into it = go inside)
    B.point({ kind: "exit", door: true, to: `in-${key}`, x: x + 2, y: y + 2 });
    if (i) { B.solid(x - 1, y, 1, 3); B.lamp(x - 0.5, y + 3.4); } // (the wall between two houses)
  });
  for (const [x, y] of F.tables) B.solid(x, y, 1, 1);
  B.noFind(F.tables[0][0] - 2, 20, 13, 6);
  z.foodTables = F.tables.map(([x, y]) => [x, y]);
}

function mkmShukAlleys(B, J) {
  const z = B.z, r = B.rand;
  mkmFrontRow(B);
  // in front of the barber and the clothes shop: olive trees in pots and a bench
  B.prop("olivepot", 75, 21); B.prop("bench", 78, 22, { w2: true }); B.prop("olivepot", 84, 21);
  // ---- the garden (x 52–72, y 24–37): grass, paths, a fountain, fruit trees, benches ----
  B.ground("grass", [52, 24, 21, 14]);
  B.path("dirt", [[51.5, 30.5], [73.5, 30.5]], 1.3);
  B.path("dirt", [[62.5, 23.5], [62.5, 38.5]], 1.3);
  B.block("fountain", 62, 30, 2, 2, { look: "il" });
  // fruit trees to pick (market-gather.js makes ripe ones glow)
  B.gather("court-fig", "fig", 55, 26, [55, 27]);
  B.gather("court-pom", "pomegranate", 69, 26, [69, 27]);
  B.gather("court-lemon", "lemon", 55, 34, [55, 35]);
  B.gather("court-fig2", "fig", 69, 34, [69, 35]);
  B.block("tree", 52, 24, 1, 1, { k: "cypress", s: 0.9 }); B.block("tree", 72, 24, 1, 1, { k: "cypress", s: 0.9 });
  B.block("tree", 58, 36, 1, 1, { k: "carob", s: 1 }); B.block("tree", 67, 37, 1, 1, { k: "almond", s: 0.9 });
  B.prop("bench", 58, 28, { w2: true }); B.prop("bench", 66, 33, { w2: true });
  B.prop("sheshbesh", 58, 32); B.prop("planter", 60, 24); B.prop("planter", 65, 24);
  B.deco("catbowl", 71, 37);
  B.lamp(57.5, 30.2); B.lamp(67.5, 30.2);
  // ---- the stone courtyard below (x 74–98, y 26–37): 4 more shop fronts (2026-12-26c: two restaurants and two places
  // for sale, a passage between them at x 86–87), below them the fountain, a carob tree, benches ----
  mkmFoodRow(B);
  B.block("fountain", 86, 34, 2, 2, { look: "il" });
  B.block("tree", 78, 34, 1, 1, { k: "carob", s: 1.1 });
  B.block("tree", 95, 34, 1, 1, { k: "almond", s: 0.9 });
  B.prop("olivepot", 80, 31); B.prop("olivepot", 93, 31); B.prop("olivepot", 74, 33);
  B.prop("bench", 75, 36, { w2: true }); B.prop("bench", 81, 35, { w2: true }); B.prop("sheshbesh", 84, 36);
  B.prop("bench", 90, 35, { w2: true }); B.prop("bench", 97, 36, { w2: true });
  B.prop("pots", 99, 31); B.prop("pots", 89, 37);
  B.lamp(80.5, 37.6); B.lamp(92.5, 37.6);
  for (let k = 0; k < 4; k++) B.deco(r() < 0.5 ? "drain" : "leaves", 74 + Math.floor(r() * 24), 32 + Math.floor(r() * 6));
  z.people.push([64, 27, "streets"], [87, 32, "market"]);
}

// HaEgoz Street: n sections of 6 stalls (the stalls themselves are built by market-own.js: MK_ESTATE.il "egoz-k-i"),
// a covered street like the shuk (houses on top, an iron roof: mkmEgozRoof), and behind each section a garden with a
// fruit tree. The street ends with a low wall with planters.
function mkmEgozStreet(B, H0, n) {
  const z = B.z, E = mkmEgoz(z.country), r = B.rand, H = H0 - (E.foot || 0), pot = E.pot || "olivepot", endX = E.x + n * E.sec;
  for (let k = 0; k < n; k++) {
    const x0 = E.x + k * E.sec;
    B.block("bld", x0, 0, 9, 3, { face: 2.2, floors: 2, tone: (k * 2 + 1) % 5, shut: true, band: true });
    B.block("bld", x0 + 9, 0, 9, 3, { face: 2.2, floors: 2, tone: (k * 2 + 2) % 5, shut: true, band: true });
    for (const gx of [0, 6, 12]) B.block("heap", x0 + gx, 3, 1, 3, { top: true }); // (crates between the top stalls)
    // the stall slots: solid already, so nothing else is put there (market-own.js builds the stalls on them)
    for (const [dx, y] of E.stalls) { B.solid(x0 + dx, y, 5, 3); B.noFind(x0 + dx, y + 3, 5, 1); }
    for (const x of [x0 + 6, x0 + 12]) B.deco(r() < 0.5 ? "drain" : "leaves", x, 10);
    // under the street: olive trees in pots and a bench
    B.prop(pot, x0 + 2, 16); B.prop("bench", x0 + 8, 16, { w2: true }); B.prop(pot, x0 + 15, 16);
    // the garden behind: grass, a cross of paths, 2 trees, a fruit tree to pick, a bench, flower pots
    B.ground("grass", [x0 + 1, 20, 16, 16], z.country === "il" ? {} : { c: MKM_PLAZA[z.country].grass });
    B.path("dirt", [[x0, 27.5], [x0 + E.sec, 27.5]], 1.3);
    B.path("dirt", [[x0 + 9, 19], [x0 + 9, E.foot ? 40 : 37.5]], 1.3);
    B.block("tree", x0 + 3, 22, 1, 1, { k: E.trees[k % 3], s: 1 });
    B.block("tree", x0 + 14, 33, 1, 1, { k: E.trees[(k + 1) % 3], s: 1 });
    B.gather("egoz-fruit" + k, E.fruit[k % E.fruit.length], x0 + 14, 23, [x0 + 14, 24]);
    B.gather("egoz-fruitb" + k, E.fruit[(k + E.fruit.length - 1) % E.fruit.length], x0 + 4, 32, [x0 + 4, 33]);
    B.prop("bench", x0 + 11, 30, { w2: true }); B.prop("pots", x0 + 6, 34); B.prop("planter", x0 + 12, 21);
    for (let x = x0 + 3; x < x0 + E.sec; x += 6) { B.lamp(x, 6.4); B.lamp(x + 1.5, 13.4); }
    B.lamp(x0 + 9.5, 26.6);
    z.people.push([x0 + 9, 14, "market"]);
  }
  // the end of the street: a house on top, crates, then a low wall with planters all the way down
  B.block("bld", endX, 0, E.end, 3, { face: 2.2, floors: 2, tone: 0, shut: true, band: true });
  B.block("heap", endX, 3, 1, 3, { top: true });
  B.block("van", endX + 1, 3, 1, H - 3, {});
  B.thing("egozroof", E.x, 0, n * E.sec + 1, 16, { secs: n });
  z.egozN = n;
  z.crowdPlus = 2 * n; // (more people on a longer street: market-game.js mkMakeCrowd)
}

// The iron roof over HaEgoz Street (in the "over" picture), like the shuk's: a truss over the houses, a beam over the
// middle, iron columns in the gaps between the stalls with lamps, strings of bulbs, and the street's sign at its start.
function mkmEgozRoof(ctx, th, R) {
  const t = MK.tile, X0 = th.x * t, W = th.w * t, E = mkmEgoz(R.z.country), kind = R.z.theme.over, iron = E.iron || "#3f4c49";
  if (kind === "papel") { mkmPapelRows(ctx, X0, W - t); mkmStreetSign(ctx, X0, E, iron); return; } // (Mexico: cut paper flags)
  const roofed = kind !== "lights"; // (Berlin: only strings of lights)
  if (roofed) {
  ctx.fillStyle = "rgba(215,228,222,0.38)"; ctx.fillRect(X0, 0, W, t * 0.95);
  ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 1;
  for (let x = X0; x < X0 + W; x += 6) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, t * 0.95); ctx.stroke(); }
  ctx.fillStyle = iron; ctx.fillRect(X0, t * 0.92, W, 5); ctx.fillRect(X0, t * 0.2, W, 3);
  ctx.strokeStyle = iron; ctx.lineWidth = 1.8;
  for (let x = X0; x < X0 + W - t * 0.4; x += t * 0.5) { ctx.beginPath(); ctx.moveTo(x, t * 0.22); ctx.lineTo(x + t * 0.25, t * 0.93); ctx.lineTo(x + t * 0.5, t * 0.22); ctx.stroke(); }
  // the beam over the middle of the street
  ctx.fillStyle = "rgba(20,20,30,0.12)"; ctx.fillRect(X0, t * 8.05 + 5, W, 4);
  ctx.fillStyle = iron; ctx.fillRect(X0, t * 8.05 - 2, W, 5);
  ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fillRect(X0, t * 8.05 - 2, W, 1.2);
  }
  const column = (gx, foot, top) => {
    const x = gx * t, fy = foot * t, ty = top * t;
    mkmShadow(ctx, x + 6, fy, 10, 3.5, 0.3);
    ctx.fillStyle = mkmMix(iron, "#000000", 0.25); ctx.fillRect(x - 6, fy - 5, 12, 5);
    ctx.fillStyle = iron; ctx.fillRect(x - 3, ty, 6, fy - ty - 4);
    ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(x - 3, ty, 1.5, fy - ty - 4);
    ctx.strokeStyle = iron; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, ty + t * 0.6); ctx.quadraticCurveTo(x - t * 0.05, ty + 2, x - t * 0.6, ty + 2); ctx.moveTo(x, ty + t * 0.6); ctx.quadraticCurveTo(x + t * 0.05, ty + 2, x + t * 0.6, ty + 2); ctx.stroke();
    const lx = x + t * 0.45, ly = ty + t * 0.55;
    ctx.strokeStyle = "#2b2725"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(lx, ty + 3); ctx.lineTo(lx, ly - 4); ctx.stroke();
    mkmSpot(ctx, lx, ly + 4, 20, 14, "#ffd88a", 0.35);
    ctx.fillStyle = E.signColor || "#2f5a4a"; mkmPoly(ctx, [[lx - 7, ly], [lx + 7, ly], [lx + 3, ly - 5], [lx - 3, ly - 5]]); ctx.fill();
    ctx.fillStyle = "#fff0c0"; mkEllipse(ctx, lx, ly + 1, 3, 2); ctx.fill();
  };
  const bulbs = (x0, x1, y, sag) => {
    ctx.strokeStyle = "rgba(40,35,30,0.85)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo((x0 + x1) / 2, y + sag * 2, x1, y); ctx.stroke();
    const k = Math.floor(Math.abs(x1 - x0) / 22);
    for (let i = 1; i < k; i++) {
      const f = i / k, px = x0 + (x1 - x0) * f, py = (1 - f) * (1 - f) * y + 2 * (1 - f) * f * (y + sag * 2) + f * f * y;
      mkmSpot(ctx, px, py + 4, 9, 9, "#ffd88a", 0.35);
      ctx.fillStyle = "#2b2725"; ctx.fillRect(px - 1.2, py, 2.4, 2.5);
      ctx.fillStyle = "#fff0c0"; mkEllipse(ctx, px, py + 4.5, 2.4, 3); ctx.fill();
    }
  };
  for (let k = 0; k <= (th.secs || 1); k++) {
    const x0 = th.x + k * MKM_EGOZ.sec;
    for (const gx of k < (th.secs || 1) ? [0, 6, 12] : [0]) { column(x0 + gx + 0.5, 6.0, 0.95); column(x0 + gx + 0.5, 12.05, 8.05); }
    if (k < (th.secs || 1)) for (const gx of [0, 6, 12]) { bulbs((x0 + gx + 0.5) * t, (x0 + gx + 6.5) * t, t * 2.55, t * 0.25); bulbs((x0 + gx + 0.5) * t, (x0 + gx + 6.5) * t, t * 8.55, t * 0.2); }
  }
  mkmStreetSign(ctx, X0, E, iron);
}
// The street's sign, hanging at its start (in the language of the country, like the shuk's own sign).
function mkmStreetSign(ctx, X0, E) {
  const t = MK.tile, sx = X0 - t * 0.3, sy = t * 6.35;
  ctx.font = `700 ${Math.round(t * 0.24)}px Rubik, "Segoe UI", sans-serif`;
  const w = Math.max(t * 2.6, ctx.measureText(E.sign[0]).width + t * 0.6);
  ctx.strokeStyle = "#2b2725"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(sx + t * 0.3, sy); ctx.lineTo(sx + t * 0.3, sy - t * 0.6); ctx.moveTo(sx + w - t * 0.3, sy); ctx.lineTo(sx + w - t * 0.3, sy - t * 0.6); ctx.stroke();
  ctx.fillStyle = E.signColor || "#2f5a4a"; mkRoundRect(ctx, sx, sy, w, t * 0.5, 5); ctx.fill();
  ctx.strokeStyle = "#e9c46a"; ctx.lineWidth = 1.5; mkRoundRect(ctx, sx + t * 0.1, sy + t * 0.07, w - t * 0.2, t * 0.36, 4); ctx.stroke();
  ctx.fillStyle = "#f6efe0"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(E.sign[0], sx + w / 2, sy + t * 0.27);
  ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
}

// Make a place: mkMakeZone("il", "market") → its squares, things and points.
function mkMakeZone(country, zoneId) {
  const c = MK_THEMES[country] ? country : "il";
  if (c === "il" && (zoneId === "market" || zoneId === "streets" || zoneId === "town")) return mkmJerusalem(c, "market"); // (one big place)
  if (c !== "il" && (zoneId === "market" || zoneId === "town")) return mkmBigTown(c); // (so are the other countries: market-town.js)
  const make = {
    hills: mkmHills,
    nature: c === "il" ? mkmDeadSea : mkmNature, beach: mkmBeach,
  }[zoneId] || mkmNature;
  return make(c, zoneId);
}

// ----- The market: two covered alleys, 8 stalls facing you, MY stall (34 × 23) -----
// Always a part of a big place (mkmJerusalem, market-town.js mkmBigTown): the street with the bus stop comes in at the
// top left, my stall is right below it, and it is open on the left, on the right (the street of stalls) and below.
function mkmMarket(c, zoneId) {
  const H = MKM_JERUSALEM.h;
  const B = mkmBuilder(c, zoneId, 34, H), z = B.z, r = B.rand;
  const roster = c === "il" ? MK_ROSTER.il.shuk : MK_ROSTER[c].stalls;
  B.ground(z.theme.pave, [0, 0, 34, H]);
  z.baseGround = true; // (the big place lays one paving under everything instead)
  // the houses along the top (their fronts face the alley); the corner on the left is the street
  [[10, 6], [16, 6], [22, 6], [28, 6]].forEach(([x, w], i) => B.block("bld", x, 0, w, 3, { face: 2.2, floors: 2, tone: i + 1, shut: true, band: true }));
  [10, 16, 22, 28].forEach((x, k) => B.stall(roster[k], x, 3, 5, 2));
  [15, 21, 27, 33].forEach((x) => B.block("heap", x, 3, 1, 2, { top: true }));
  // the island of stalls in the middle (their backs face the first alley); my stall
  const mx = 3;
  [15, 9, 21, 27].forEach((x, k) => B.stall(roster[k + 4], x, 9, 5, 3, { island: true }));
  B.block("mine", mx, 9, 5, 3, { island: true });
  B.point({ kind: "mine", est: c === "il" ? "shuk" : "market", x: mx + 2, y: 12, box: [mx, 9, 5, 3], goods: [mx + 0.3, 10.96, 4.4, 0.42],
    keeper: { x: mx + 2.5, y: 11.28, dir: "down", clip: 10.92 }, label: [mx + 2.5, 9.05] });
  B.noFind(mx, 12, 5, 1);
  // (between the middle stalls: walk through, 2026-12-24)
  [8, 14, 20, 26].forEach((x) => B.deco(r() < 0.5 ? "drain" : "leaves", x, 10));
  // little things in the alleys you can walk past (and finds can't sit on)
  for (const [x, y] of [[6, 8], [13, 8], [24, 8], [30, 8], [9, 12], [10, 15], [25, 15], [31, 12]]) B.deco(r() < 0.5 ? "drain" : "leaves", x, y);
  z.people = [[19, 6], [24, 14]];
  z.petSpots = [[8, 13]];
  for (let x = 4; x < 33; x += 6.5) { B.lamp(x, 6.4); B.lamp(x + 1.5, 13.4); }
  return B.finish();
}

// ----- Agripas St. & Nachlaot: little shops in old stone houses, a narrow alley with steps and cats (34 × 22) -----
// joined = a part of Jerusalem's big place (mkmJerusalem): open on both sides; on the right the street with the bus
// stop comes in from the top, and my house stands at the bottom right.
function mkmStreets(c, zoneId, joined) {
  const J = Boolean(joined);
  const H = J ? MKM_JERUSALEM.h : 22;
  const B = mkmBuilder(c, zoneId, 34, H), z = B.z, r = B.rand;
  const roster = MK_ROSTER.il.streets;
  B.ground("slab", [0, 0, 34, H]);
  z.baseGround = J;
  B.ground("street", [0, 6, 34, 3]);
  // the houses along Agripas (their shops face the street)
  [[0, 8], [8, 8], [16, 9], [25, J ? 7 : 9]].forEach(([x, w], i) => B.block("bld", x, 0, w, 5, { face: 2.9, floors: 2, tone: i + 1, band: true, nach: true }));
  B.shop(roster[0], 1, 5, 6, { sign: "#2f6f9a", kind: "grocer" });
  B.shop(roster[1], 9, 5, 6, { sign: "#a23b5a", kind: "fabric" });
  B.shop(roster[2], 17, 5, 6, { sign: "#7a5230", kind: "wood" });
  B.shop(roster[3], J ? 25 : 26, 5, J ? 7 : 6, { sign: "#3e4a7a", kind: "tailor" });
  // the block in the middle: roofs toward Agripas, shops toward the Nachlaot alley; an arched passage through it
  // (Daniel 2026-12-24: "why can I only cross … at certain points?": narrow lanes between the houses, at 0–1, 8 and 25)
  B.block("bld", 2, 9, 6, 4, { face: 2.4, floors: 2, tone: 2, nach: true, roofTop: true });
  B.block("bld", 9, 9, 7, 4, { face: 2.4, floors: 2, tone: 1, nach: true, roofTop: true });
  B.block("bld", 18, 9, 7, 4, { face: 2.4, floors: 2, tone: 3, nach: true, roofTop: true });
  B.block("bld", 26, 9, 6, 4, { face: 2.4, floors: 2, tone: 4, nach: true, roofTop: true });
  B.thing("passage", 16, 9, 2, 4, { face: 2.4, lantern: true });
  B.shop(roster[4], 2, 13, 6, { sign: "#5b6770", kind: "silver" });
  B.shop(roster[5], 9, 13, 6, { sign: "#3a8a5a", kind: "pets" });
  B.shop(roster[6], 19, 13, 6, { sign: "#8a5a2a", kind: "junk" });
  B.shop(roster[7], 26, 13, 5, { sign: "#d8742a", kind: "falafel" });
  // MY HOUSE (market-home.js, 2026-12-23): a door in the old stone wall between the pet shop row and the falafel shop
  // (joined: a real house you walk into, at the bottom right: mkmJerusalem / market-house.js)
  if (!J) B.point({ kind: "home", x: 25, y: 13, box: [25, 11, 1, 3], door: [25, 13] });
  // a stair lane on the right between the street and the alley
  B.thing("steps", 32, 9, 2, 4, {});
  B.noFind(32, 9, 2, 4);
  // Nachlaot's low houses at the bottom, with courtyards, a fig tree and laundry
  if (J) {
    // (on the left a lane goes down to the Old City's souk; on the right is the big house)
    // (2026-12-25b, Daniel: "the two biggest and most upward houses in nachlaot do not have an alley in front of their
    // doors" + "between the biggest house and the nachlaot neighborhood there should be a walking path through": the
    // houses end one row earlier, so an alley (y 22) runs in front of their doors, from the lane to the new path, x 23–25)
    const D = H - 18; // (how deep the houses are: down to the alley)
    B.block("bld", 3, 17, 6, D, { face: 1.9, floors: 1, tone: 4, nach: true, red: true });
    B.block("bld", 0, 20, 3, D - 3, { face: 1.2, floors: 1, tone: 1, nach: true });
    // (2026-12-24: the fig courtyard became the top of a lane going down, with more houses: mkmJerusalem)
    B.block("court", 9, 17, 1, D, {});
    B.block("court", 13, 17, 2, D, { tree: "fig" });
    B.block("bld", 15, 17, 8, D, { face: 1.9, floors: 1, tone: 0, nach: true });
    // the path between Nachlaot and the big house, from the street down to the gardens
    B.path("dirt", [[24.5, 16.6], [24.5, 23.4]], 1.8);
    B.prop("planter", 23, 18); B.prop("planter", 23, 20); B.lamp(25.6, 19.5);
    B.noFind(0, H - 1, 26, 1);
  } else {
    B.block("bld", 0, 17, 9, 5, { face: 1.9, floors: 1, tone: 4, nach: true, red: true });
    B.block("court", 9, 17, 6, 5, { tree: "fig" });
    B.block("bld", 15, 17, 10, 5, { face: 1.9, floors: 1, tone: 0, nach: true });
    B.block("court", 25, 17, 4, 5, { tree: "lemon" });
    B.block("bld", 29, 17, 5, 5, { face: 1.9, floors: 1, tone: 2, nach: true, red: true });
  }
  // the alley's little things: plants, a backgammon table, steps, a bench, cats' bowls
  B.prop("sheshbesh", J ? 14 : 12, 16);
  if (!J) B.prop("pots", 1, 16);
  B.prop("pots", 8, 16); B.prop("bench", 17, 16, { w2: true });
  if (!J) { B.prop("pots", 30, 16); B.prop("planter", 32, 16); }
  B.deco("catbowl", 23, 16);
  B.thing("laundry", 9, 18, 6, 1, { y0: 17.35, y1: 17.55 });
  if (!J) B.thing("laundry", 25, 18, 4, 1, { y0: 17.5, y1: 17.35 });
  // Agripas: a scooter, bins, a lamp post; the left end is closed by a parked delivery tricycle
  B.prop("scooter", 15, 5); B.prop("bin", 24, 5); B.prop("bin", 7, 5);
  B.prop("lamppost", 8, 8); B.prop("lamppost", 24, 8);
  if (!J) {
    B.block("van", 0, 5, 1, 4, {});
    B.exit(33, 6, "market", "right");
    B.exit(0, 14, "town", "left");
    B.solid(33, 13, 1, 4); B.thing("edge", 33, 13, 1, 4, { side: "right" });
    B.solid(33, 5, 1, 1); B.solid(33, 8, 1, 1);
  }
  z.people = [[22, 16], [13, 16], [12, 7]];
  z.petSpots = [[5, 16], [18, 15], [29, 7], J ? [24, 15] : [31, 15]];
  for (const [x, y] of [[8, 7.2], [24, 7.2], [5, 14.2], [16.9, 13.4], [24.5, 14.2], [31.5, 14.2]]) B.lamp(x, y);
  return B.finish();
}

// ----- The Old City: the wall, Jaffa Gate and the Tower of David; the souk's arched alley below (32 × 22) -----
// joined = a part of Jerusalem's big place: its square and the souk's alley open onto Agripas & Nachlaot on the right.
function mkmOldCity(c, zoneId, joined) {
  const J = Boolean(joined);
  const H = J ? MKM_JERUSALEM.h : 22;
  const B = mkmBuilder(c, zoneId, 32, H), z = B.z;
  const roster = MK_ROSTER.il.town;
  B.ground("bigslab", [0, 0, 32, H]);
  z.baseGround = J;
  B.block("wall", 0, 0, 32, 5, { gate: 13, tower: 24 });
  // two shops built into the wall's arches
  B.block("niche", 2, 4, 6, 1, { trader: roster[0] });
  B.point({ kind: "trader", id: roster[0], x: 5, y: 5, box: [2, 2, 6, 3], face: "down", keeper: { x: 5, y: 4.08, dir: "down", clip: 3.9 }, label: [5, 1.5] });
  B.block("niche", 18, 4, 6, 1, { trader: roster[1] });
  B.point({ kind: "trader", id: roster[1], x: 21, y: 5, box: [18, 2, 6, 3], face: "down", keeper: { x: 21, y: 4.08, dir: "down", clip: 3.9 }, label: [21, 1.5] });
  B.noFind(2, 5, 6, 1); B.noFind(18, 5, 6, 1);
  // the ka'ak man's cart on the square
  B.cart(roster[2], 9, 8, { look: "kaak" });
  // the square: an old trough-fountain, olive trees in big pots, benches
  B.block("fountain", 15, 8, 2, 2, { look: "trough" });
  B.prop("olivepot", 3, 9); B.prop("olivepot", 27, 9); B.prop("bench", 20, 9, { w2: true }); B.prop("lamppost", 12, 6); B.prop("lamppost", 25, 6);
  // the souk: a block of old houses with an arched passage, then the covered alley with shops
  // (Daniel 2026-12-24: more ways through: lanes at 6–7 and 23–24 besides the arch)
  B.block("bld", 0, 12, 6, 4, { face: 2.5, floors: 2, tone: 1, souk: true, roofTop: true });
  B.block("bld", 8, 12, 5, 4, { face: 2.5, floors: 2, tone: 2, souk: true, roofTop: true });
  B.thing("passage", 13, 12, 3, 4, { face: 2.5, wide: true });
  B.block("bld", 16, 12, 7, 4, { face: 2.5, floors: 2, tone: 3, souk: true, roofTop: true });
  B.block("bld", 25, 12, 7, 4, { face: 2.5, floors: 2, tone: 0, souk: true, roofTop: true });
  B.thing("soukroof", 0, 16, 32, 4, {});
  if (!J || typeof mkmQuarter !== "function") B.block("bld", 0, 20, 32, H - 20, { face: 0.9, floors: 0, tone: 2, low: true });
  B.prop("carpets", 4, 16); B.prop("lamps", 9, 16); B.prop("spicesacks", 20, 16); B.prop("ceramics", 26, 16);
  if (!J) B.exit(31, 7, "streets", "right");
  B.solid(0, 5, 1, 7); B.thing("edge", 0, 5, 1, 7, { side: "left" });
  B.solid(0, 16, 1, 4);
  if (!J) B.solid(31, 16, 1, 4);
  z.people = [[19, 7], [14, 18]];
  z.petSpots = [[6, 18], [23, 18]];
  for (const [x, y] of [[12, 6], [25, 6], [3.5, 17.3], [10, 17.3], [16.5, 17.3], [23, 17.3], [29, 17.3]]) B.lamp(x, y);
  return B.finish();
}

// ----- The Jerusalem Forest: the wood yard, one long main path and three side paths into the woods (44 × 34) -----
// (Before 2026-12-24e it was ONE winding trail (34 × 24); Daniel then found it "not good": see inside.) Everything off
// the paths is thick forest (solid). Hikers walk the paths (mkMakeCrowd: more people here).
function mkmHills(c, zoneId) {
  // (2026-12-24e, Daniel: "The forest is not good … The lumberjack should be more obvious. There should be a path next
  // to the lumberjack or just a large long path in general that goes off into a lot of woods where I can cut trees and
  // it should be obvious which trees I can cut." So: Gidi's wood yard right by the bus stop, ONE wide main path from it
  // straight up into the forest, and three long side paths through thick woods, lined with trees to chop (each one
  // has a 🪓 sign over it: market-gather.js). The fruit orchard is at the far end, the spring in its corner.)
  // (2026-12-24f, Daniel: "In the forest, there can be bushes, but all trees should look the same so we know we can cut
  // them, but there should not be many trees and each one should take 8 questions, and when i cut it it should become a
  // stump." + "the option to live next to the jerusalem forest in a small town there". So: the thick woods are BUSHES
  // now; the only trees are the ~10 to chop, all drawn alike (mkmGatherPicture, MK_CHOP); and on the right, past the
  // wood yard, a little village of 4 cottages to rent (MK_ESTATE.il "village-1…4", cheaper than the city).)
  const W = 56, H = 34;
  const B = mkmBuilder(c, zoneId, W, H), z = B.z, r = B.rand;
  const roster = MK_ROSTER.il.hills;
  B.ground("grass", [0, 0, W, H]);
  B.ground("forest", [0, 4, W, H - 5]);
  B.block("view", 0, 0, W, 4, {});
  B.solid(0, 4, W, H - 5); // (thick forest everywhere… except what is opened below)
  const used = new Uint8Array(W * H);
  const mark = (x, y, w = 1, h = 1) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < W && j < H) used[j * W + i] = 1; };
  const open = (x, y, w, h) => { B.open(x, y, w, h); mark(x, y, w, h); };
  // the wood yard by the bus stop, the main path, the side paths, the orchard, the clearings
  open(14, 25, 18, 7);           // the wood yard (a big clearing)
  open(19, 31, 7, 2);            // down to the bus stop
  open(21, 5, 3, 20);            // THE MAIN PATH (3 wide), from the wood yard up to the orchard
  open(3, 21, 39, 2);            // the lower woods path (right past the wood yard)
  open(3, 14, 39, 2);            // the middle woods path
  open(5, 7, 35, 2);             // the upper woods path
  open(3, 14, 2, 9); open(40, 14, 2, 9); // (they join at the ends: you can walk round)
  open(5, 7, 2, 8); open(38, 7, 2, 8);
  open(6, 17, 6, 4);             // the campfire clearing
  open(27, 10, 8, 4);            // the farm stand's corner
  open(8, 4, 30, 3);             // the orchard at the top
  open(36, 4, 7, 4);             // the spring's corner
  open(44, 21, 11, 12);          // the village (2026-12-24f)
  open(42, 21, 2, 2);            // (the lower woods path goes on into the village)
  open(32, 30, 12, 2);           // (and a lane from the wood yard)
  B.path("dirt", [[31.5, 30.9], [44.5, 30.9]], 1.6);
  B.path("dirt", [[41.5, 21.9], [44.5, 21.9]], 1.4);
  B.ground("sidewalk", [44, 25, 11, 2], { soft: true }); B.ground("sidewalk", [44, 30, 11, 3], { soft: true });
  B.path("dirt", [[22.5, 32.6], [22.5, 28], [22.5, 5.5]], 2.6);
  B.path("dirt", [[3.5, 21.9], [41.5, 21.9]], 1.7);
  B.path("dirt", [[3.5, 14.9], [41.5, 14.9]], 1.7);
  B.path("dirt", [[5.5, 7.9], [39.5, 7.9]], 1.7);
  B.path("dirt", [[3.9, 15], [3.9, 22]], 1.4); B.path("dirt", [[41, 15], [41, 22]], 1.4);
  B.path("dirt", [[5.9, 8], [5.9, 15]], 1.4); B.path("dirt", [[38.9, 8], [38.9, 15]], 1.4);
  B.path("dirt", [[8.5, 19.5], [8.5, 21.5]], 1.2);
  // Gidi's wood yard: his stall (logs, planks and THE AXE), his hut, a big log pile, a chopping block
  // (his stall is on the left of the main path, which comes down right beside it)
  B.stall(roster[0], 15, 25, 5, 3, { look: "woodyard" });
  B.block("hut", 26, 25, 4, 3, {});
  B.block("logpile", 30, 25, 2, 2, {});
  B.block("logpile", 29, 29, 2, 2, {});
  B.prop("rock", 14, 30, { s: 0.7 });
  mark(15, 28, 5, 1); // (his stall's front stays clear)
  // the farm stand on the middle path, with goats and hives
  B.stall(roster[1], 28, 10, 5, 3, { look: "farm" });
  B.prop("goat", 33, 11); B.prop("hives", 34, 12);
  mark(28, 13, 5, 1);
  // the spring in the top corner
  B.block("spring", 39, 4, 4, 2, {});
  // the village: 4 cottages (rented like the Nachlaot lane: the door is on the path below the house), a well, olive trees
  // in pots, benches, lamps (market-own.js builds the 🏷️ signs: MK_ESTATE.il village-1…4)
  [[45, 22], [50, 22], [45, 27], [50, 27]].forEach(([x, y], i) => {
    B.block("bld", x, y, 4, 3, { face: 1.8, floors: 1, tone: (i + 1) % 5, nach: true, red: i === 2 });
    B.noFind(x, y + 3, 4, 1);
  });
  B.prop("olivepot", 44, 23); B.prop("olivepot", 54, 26); B.prop("bench", 49, 32, { w2: true });
  for (const [x, y] of [[44.6, 25.4], [49.5, 25.4], [54.4, 30.4], [44.6, 30.4]]) B.lamp(x, y);
  // trees to chop beside the side paths, a few, far apart (8 questions each): the stand is the path square next to it
  const G = (gid, res, x, y, sx, sy) => { B.gather(gid, res, x, y, [sx, sy]); mark(x, y); };
  const kinds = { 21: ["pine", "oak", "pine", "carob"], 14: ["carob", "almond", "oak", "pine"], 7: ["olive", "pine", "almond", "oak"] };
  for (const ty of [21, 14, 7]) {
    let k = 0;
    for (let x = ty === 7 ? 9 : 7; x < (ty === 7 ? 38 : 40); x += 7) {
      if (x >= 19 && x <= 25) continue; // (not where the main path crosses)
      const above = k % 2 === 0, y = above ? ty - 1 : ty + 2, sy = above ? ty : ty + 1;
      k++;
      if (y < 4 || y >= H - 1 || used[y * W + x] || !z.solid[y * W + x]) continue;
      G(`t${ty}-${x}`, kinds[ty][k % 4], x, y, x, sy);
    }
  }
  // bundles of branches lying by the paths (no axe needed)
  G("branch1", "branch", 13, 23, 13, 22); G("branch2", "branch", 36, 20, 36, 21); G("branch3", "branch", 9, 13, 9, 14); G("branch4", "branch", 31, 9, 31, 8);
  // the orchard at the far end (a long walk = more fruit: Daniel)
  G("ffig", "fig", 10, 4, 10, 5); G("ffig2", "fig", 14, 4, 14, 5); G("fpom", "pomegranate", 18, 4, 18, 5);
  G("fpom2", "pomegranate", 27, 4, 27, 5); G("flemon", "lemon", 31, 4, 31, 5); G("flemon2", "lemon", 35, 4, 35, 5);
  // the thick woods: BUSHES on the solid squares (2026-12-24f: no trees, so every tree you see is one you can chop)
  for (let y = 4; y < H - 1; y++) for (let x = 0; x < W; x++) {
    if (!z.solid[y * W + x] || used[y * W + x]) continue;
    if (r() < 0.2) continue;
    const roll = r();
    B.thing("prop", x, y, 1, 1, { p: roll < 0.8 ? "bush" : roll < 0.95 ? "fern" : "rock", s: roll < 0.95 ? 1.1 + r() * 0.6 : 0.5 + r() * 0.3 });
  }
  // rocks and wildflowers along the way
  for (const [x, y] of [[12, 18], [33, 13], [8, 8]]) if (!z.solid[y * W + x]) B.deco("rock", x, y, { s: 0.6 + r() * 0.4 });
  const flowers = [[3, 21, 39, 2], [3, 14, 39, 2], [5, 7, 35, 2], [8, 5, 30, 2], [14, 29, 18, 2]];
  for (let i = 0; i < 44; i++) {
    const [x, y, w, h] = flowers[Math.floor(r() * flowers.length)];
    z.decals.push({ k: r() < 0.6 ? "anemones" : "cyclamen", x: x + r() * w, y: y + r() * h });
  }
  B.block("road", 0, H - 1, W, 1, {});
  B.stop(22, H - 2, "il");
  z.people = [[10, 15], [30, 8]];   // (Yael the forester and Avshalom the hiker, on the paths)
  z.petSpots = [[9, 19]];
  for (const [x, y] of [[19.5, 29.4], [25.5, 29.4], [20.6, 21.4], [24.4, 14.4], [20.6, 7.4], [8.5, 18.4], [36, 21.4], [10, 14.4], [33, 7.4], [30, 13.6]]) B.lamp(x, y);
  return B.finish();
}

// ----- The Dead Sea: the parking with the shops and the ticket gate; behind the fence the beach, mud and salt (30 × 24) -----
function mkmDeadSea(c, zoneId) {
  const B = mkmBuilder(c, zoneId, 30, 24), z = B.z, r = B.rand;
  const roster = MK_ROSTER.il.nature;
  B.ground("pebbles", [0, 9, 30, 6]);
  B.ground("asphalt", [0, 15, 30, 9]);
  B.ground("sidewalk", [0, 15, 30, 4]);
  B.block("view", 0, 0, 30, 4, { look: "moab" });
  B.block("sea", 0, 4, 30, 5, { look: "deadsea" });
  B.thing("saltshore", 0, 8, 30, 2, {});
  // inside: 4 salt crusts by the water, 3 mud pits, umbrellas, showers, the lifeguard
  const G = (gid, res, x, y, sx, sy) => B.gather(gid, res, x, y, [sx, sy]);
  G("salt1", "salt", 3, 9, 3, 10); G("salt2", "salt", 10, 9, 10, 10); G("salt3", "salt", 18, 9, 18, 10); G("salt4", "salt", 26, 9, 26, 10);
  G("mud1", "mud", 6, 12, 6, 11); G("mud2", "mud", 14, 11, 13, 11); G("mud3", "mud", 22, 12, 22, 11);
  B.prop("parasol", 1, 12); B.prop("parasol", 9, 12); B.prop("parasol", 17, 13); B.prop("parasol", 27, 12);
  B.prop("shower", 12, 13); B.prop("shower", 25, 13);
  B.block("lifeguard", 19, 11, 2, 2, { look: "deadsea" });
  // the fence across the beach, with the gate (its 2 squares are locked until you have a ticket)
  B.block("fence", 0, 14, 14, 1, { look: "reed" }); B.block("fence", 16, 14, 14, 1, { look: "reed" });
  z.locked = new Uint8Array(z.w * z.h);
  z.locked[14 * z.w + 14] = 1; z.locked[14 * z.w + 15] = 1;
  z.gate = { x: 14, y: 14, w: 2 };
  B.thing("gateposts", 14, 14, 2, 1, {});
  B.block("booth", 16, 15, 3, 2, {});
  B.point({ kind: "gate", id: "gate", x: 17, y: 17, box: [16, 15, 3, 2], keeper: { x: 17.5, y: 16.9, dir: "down", clip: 16.42 }, label: [17.5, 14.75] });
  B.noFind(17, 17); B.noFind(14, 15, 2, 3);
  // outside: the kiosk and the cosmetics shop, palms, the parking
  B.block("bld", 1, 15, 6, 3, { face: 1.8, floors: 1, tone: 0, resort: true });
  B.shop(roster[0], 1, 18, 6, { sign: "#1d8fb3", kind: "kiosk", resort: true });
  B.block("bld", 21, 15, 8, 3, { face: 1.8, floors: 1, tone: 1, resort: true });
  B.shop(roster[1], 22, 18, 6, { sign: "#5a7fa8", kind: "beauty", resort: true });
  B.prop("palm", 9, 16); B.prop("palm", 12, 16); B.prop("palm", 20, 16);
  B.prop("planter", 8, 18); B.prop("planter", 13, 18);
  B.block("car", 2, 21, 2, 1, { col: "#d9dde2" }); B.block("car", 5, 21, 2, 1, { col: "#c0392b" }); B.block("car", 22, 21, 2, 1, { col: "#2c3e50" });
  B.block("rocks", 26, 20, 4, 4, {});
  z.decals.push({ k: "parking", x: 1, y: 20.6, w: 25 });
  B.stop(10, 19, "il");
  B.solid(0, 19, 1, 5);
  z.people = [[12, 20], [21, 10]];
  z.petSpots = [[25, 21]];
  for (const [x, y] of [[8, 19.4], [14, 19.4], [20, 19.4], [4, 10.2], [28, 10.2]]) B.lamp(x, y);
  return B.finish();
}

// ----- A town square (Mexico City, Seattle, Berlin): 2 shops, a cart, a fountain; below it a neighborhood of homes
// (32 × 51: the square is the top 16 rows, then the food street, then the homes: market-homes.js) -----
function mkmTown(c, zoneId) {
  const B = mkmBuilder(c, zoneId, 32, MKH.rows), z = B.z;
  const roster = MK_ROSTER[c].town;
  B.ground(z.theme.pave, [0, 0, 32, 16]);
  z.baseGround = true; // (a part of the big place: market-town.js)
  B.ground("sidewalk", [0, 5, 32, 1]);
  B.block("view", 0, 0, 32, 1, { look: z.theme.band });
  [[0, 6], [6, 7], [13, 6], [19, 7], [26, 6]].forEach(([x, w], i) => B.block("bld", x, 1, w, 4, { face: 2.8, floors: 2, tone: i, band: true }));
  B.shop(roster[0], 7, 5, 5, { sign: c === "de" ? "#2f4a5a" : "#7a3f2a", kind: "antique" });
  B.shop(roster[1], 20, 5, 5, { sign: c === "de" ? "#c0762a" : "#2f5a3a", kind: c === "de" ? "bakery" : "books" });
  B.cart(roster[2], 9, 11, { look: c });
  // MY HOUSE (market-home.js, 2026-12-23): a door in the last house on the street
  B.point({ kind: "home", est: "home", x: 27, y: 5, box: [27, 3, 1, 3], door: [27, 5] }); // (Market Traders 4: for sale, market-own.js)
  B.block("fountain", 15, 10, 2, 2, { look: c });
  // the bottom: a row of trees and benches, a street of restaurants (2026-12-26c), then the homes
  B.ground("sidewalk", [0, 16, 32, 7]);
  B.solid(0, 16, 1, 7); B.thing("edge", 0, 16, 1, 7, { side: "left" });
  mkmFoodRow(B);
  mkmHomes(B);
  for (const x of [2, 8, 23, 29]) B.block("tree", x, 15, 1, 1, { k: c === "mx" ? "jacaranda" : c === "us" ? "maple" : "linden", s: 1 });
  B.prop("bench", 4, 15, { w2: true }); B.prop("bench", 25, 15, { w2: true });
  B.prop("lamppost", 12, 13); B.prop("lamppost", 20, 13);
  if (c === "us") B.prop("totem", 21, 9); else if (c === "de") B.prop("bikes", 21, 9); else B.prop("flag", 21, 8);
  B.prop("bin", 13, 6); B.prop("planter", 1, 6);
  B.solid(0, 6, 1, 10); B.thing("edge", 0, 6, 1, 10, { side: "left" });
  z.people = [[18, 7], [6, 13]];
  z.petSpots = [[3, 12], [27, 13]];
  for (const [x, y] of [[12, 13], [20, 13], [4, 4.6], [28, 4.6]]) B.lamp(x, y);
  return B.finish();
}

// ----- Nature (Teotihuacán, Discovery Park, Grunewald): a shop hut, trees, water or fields (30 × 20) -----
function mkmNature(c, zoneId) {
  const B = mkmBuilder(c, zoneId, 30, 20), z = B.z, r = B.rand;
  const roster = MK_ROSTER[c].nature;
  const dry = c === "mx";
  B.ground(z.theme.pave, [0, 0, 30, 20]);
  B.block("view", 0, 0, 30, 4, { look: z.theme.band });
  B.path(dry ? "dirt" : c === "de" ? "forestpath" : "dirt", [[3, 5.5], [8, 7], [14, 9], [19, 8], [20, 7.5], [26, 9], [27, 13], [20, 14.5], [12, 13.5], [6, 14]], 1.2);
  B.kiosk(roster[0], 18, 5, 4, { look: c === "mx" ? "adobe" : c === "us" ? "cabin" : "forest" });
  B.stop(3, 5, c);
  if (dry) { B.block("field", 0, 16, 30, 4, {}); }
  else { B.block("sea", 0, 16, 30, 4, { look: c === "us" ? "sound" : "lake" }); B.thing("shore", 0, 15, 30, 1, {}); }
  const kinds = dry ? ["cactus", "agave", "rock", "pepper", "agave", "cactus"] : c === "us" ? ["fir", "fir", "rock", "fern", "madrona", "fir"] : ["pinede", "birch", "rock", "pinede", "oakde", "bush"];
  const keep = new Set(["3,5", "3,6", "20,7", "8,10", "15,12", "4,6", "20,8"]);
  const taken = (x, y) => z.solid[y * z.w + x];
  for (let i = 0, n = 0; i < 90 && n < 30; i++) {
    const x = 1 + Math.floor(r() * 28), y = 5 + Math.floor(r() * 10);
    if (keep.has(`${x},${y}`) || (x >= 16 && x <= 23 && y <= 8) || taken(x, y) || mkmNearPath(z, x, y)) continue;
    const k = kinds[n % kinds.length];
    if (k === "rock" || k === "agave" || k === "fern" || k === "bush" || k === "pepper") B.prop(k, x, y, { s: 0.8 + r() * 0.4 });
    else B.block("tree", x, y, 1, 1, { k, s: 0.85 + r() * 0.35 });
    n++;
  }
  if (c === "us") B.prop("driftwood", 9, 15), B.prop("driftwood", 22, 15);
  if (c === "de") B.prop("bench", 10, 14, { w2: true });
  z.people = [[8, 10], [15, 12]];
  z.petSpots = [[11, 9]];
  for (const [x, y] of [[3.5, 5.2], [20, 6.6]]) B.lamp(x, y);
  return B.finish();
}

// Is a square on one of the place's dirt paths? (so trees are not planted on it)
function mkmNearPath(z, x, y) {
  for (const g of z.ground) {
    if (!g.pts) continue;
    for (let i = 0; i + 1 < g.pts.length; i++) {
      const [ax, ay] = g.pts[i], [bx, by] = g.pts[i + 1];
      const px = x + 0.5, py = y + 0.5, dx = bx - ax, dy = by - ay;
      const f = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
      if (Math.hypot(ax + dx * f - px, ay + dy * f - py) < g.wd * 0.5 + 0.6) return true;
    }
  }
  return false;
}

// ----- The beach (Jaffa, Puerto Escondido, Alki, Rügen): a promenade, 2 kiosks, sand and the sea (30 × 20) -----
function mkmBeach(c, zoneId) {
  const B = mkmBuilder(c, zoneId, 30, 20), z = B.z, r = B.rand;
  const roster = MK_ROSTER[c].beach;
  B.ground("sand", [0, 0, 30, 20]);
  B.ground("promenade", [0, 3, 30, 2]);
  B.block("view", 0, 0, 30, 3, { look: z.theme.band });
  B.kiosk(roster[0], 4, 5, 4, { look: c });
  B.kiosk(roster[1], 17, 5, 4, { look: c, alt: true });
  B.stop(25, 4, c);
  B.block("sea", 0, 15, 30, 5, { look: "sea" });
  B.thing("shore", 0, 14, 30, 1, {});
  B.block("lifeguard", 12, 8, 2, 2, { look: c });
  const things = c === "de" ? ["strandkorb", "strandkorb", "parasol", "strandkorb"] : c === "us" ? ["driftwood", "parasol", "firepit", "driftwood"] : ["parasol", "palm", "parasol", "lounger"];
  [[2, 10], [9, 11], [16, 11], [22, 12], [7, 8], [20, 9], [26, 10]].forEach(([x, y], i) => B.prop(things[i % things.length], x, y, { s: 1 }));
  B.prop("lamppost", 1, 4); B.prop("lamppost", 13, 4); B.prop("bench", 10, 3, { w2: true }); B.prop("bench", 21, 3, { w2: true });
  if (c === "il" || c === "mx") B.prop("palm", 28, 6);
  B.prop("boat", 27, 13);
  z.people = [[10, 13], [21, 13]];
  z.petSpots = [[15, 13]];
  for (const [x, y] of [[1.5, 3.4], [13.5, 3.4], [6, 5.2], [19, 5.2]]) B.lamp(x, y);
  return B.finish();
}

// ---------- Walking ----------

// Is a square solid? (outside the map = solid; the Dead Sea gate's squares while it is shut)
function mkSolid(z, x, y) {
  if (x < 0 || y < 0 || x >= z.w || y >= z.h) return true;
  const i = y * z.w + x;
  if (z.solid[i] === 1) return true;
  if (z.locked && z.locked[i] && !(typeof mk !== "undefined" && mk && mk.gateOpen)) return true;
  return false;
}

// The shortest way from one square to another (8 directions, no cutting corners). A list of squares, or null.
// (2026-12-30: it looks towards the goal first, with the open squares kept in order (a "heap"), so it stays fast on the
// big new Jerusalem. The way it finds is still always one of the shortest.)
function mkPath(z, from, to) {
  const W = z.w, N = W * z.h;
  const start = from[1] * W + from[0], goal = to[1] * W + to[0];
  if (mkSolid(z, to[0], to[1])) return null;
  if (start < 0 || start >= N) return null;
  const dist = new Float32Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1), done = new Uint8Array(N);
  const left = (i) => { const dx = Math.abs((i % W) - to[0]), dy = Math.abs(((i / W) | 0) - to[1]); return Math.max(dx, dy) + 0.414 * Math.min(dx, dy); };
  const heap = [], cost = []; // (heap = squares, cost = how long the way through each would be; the smallest is on top)
  const push = (i, c) => {
    let k = heap.length; heap.push(i); cost.push(c);
    while (k) { const up = (k - 1) >> 1; if (cost[up] <= c) break; heap[k] = heap[up]; cost[k] = cost[up]; k = up; }
    heap[k] = i; cost[k] = c;
  };
  const pop = () => {
    const top = heap[0], i = heap.pop(), c = cost.pop(), n = heap.length;
    if (n) {
      let k = 0;
      for (;;) { let s = 2 * k + 1; if (s >= n) break; if (s + 1 < n && cost[s + 1] < cost[s]) s++; if (cost[s] >= c) break; heap[k] = heap[s]; cost[k] = cost[s]; k = s; }
      heap[k] = i; cost[k] = c;
    }
    return top;
  };
  dist[start] = 0; push(start, left(start));
  while (heap.length) {
    const cur = pop();
    if (done[cur]) continue;
    done[cur] = 1;
    if (cur === goal) break;
    const cx = cur % W, cy = (cur / W) | 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const nx = cx + dx, ny = cy + dy;
      if (mkSolid(z, nx, ny)) continue;
      if (dx && dy && (mkSolid(z, cx + dx, cy) || mkSolid(z, cx, cy + dy))) continue;
      const ni = ny * W + nx, nd = dist[cur] + (dx && dy ? 1.414 : 1);
      if (nd < dist[ni] - 0.0001) { dist[ni] = nd; prev[ni] = cur; push(ni, nd + left(ni)); }
    }
  }
  if (!done[goal]) return null;
  const path = [];
  for (let at = goal; at !== -1 && at !== start; at = prev[at]) path.push([at % W, (at / W) | 0]);
  return path.reverse();
}

// Someone by id (a trader or a street person) in this country.
function mkPersonById(id) {
  const people = MK_PEOPLE[mkCountryId()];
  if (!people) return null;
  return (people.traders || []).find((p) => p.id === id) || (people.street || []).find((p) => p.id === id) || null;
}

// ---------- Drawing: colors and textures ----------

// A color as [r, g, b] (from "#rrggbb").
function mkmRGB(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ""));
  const n = m ? parseInt(m[1], 16) : 0x888888;
  return [n >> 16, (n >> 8) & 255, n & 255];
}
// A color made lighter (light > 0) or darker (light < 0), with see-through alpha: a CSS color.
function mkmC(hex, light = 0, alpha = 1) {
  let [r, g, b] = mkmRGB(hex);
  const to = light > 0 ? 255 : 0, k = Math.min(1, Math.abs(light));
  r = Math.round(r + (to - r) * k); g = Math.round(g + (to - g) * k); b = Math.round(b + (to - b) * k);
  return alpha >= 1 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${alpha})`;
}
// Two colors mixed (f = 0 … 1): a "#rrggbb" color (so it can be mixed again).
function mkmMix(a, b, f) {
  const p = mkmRGB(a), q = mkmRGB(b);
  const h = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return "#" + h(p[0] + (q[0] - p[0]) * f) + h(p[1] + (q[1] - p[1]) * f) + h(p[2] + (q[2] - p[2]) * f);
}
// A color a little lighter or darker at random (for stones, tiles, leaves): "#rrggbb".
function mkmVary(hex, rand, amount) {
  const v = (rand() - 0.5) * 2 * amount;
  return mkmMix(hex, v > 0 ? "#ffffff" : "#000000", Math.abs(v));
}

const MKM_COLOR_NAMES = {
  red: "#d23a2c", orange: "#ee8a2a", yellow: "#f2c230", green: "#5f9a3a", blue: "#3a78c8", purple: "#7b3fa0", pink: "#e98bb0",
  brown: "#8a5a32", black: "#2f2925", white: "#f3efe6", gray: "#9a9890", silver: "#c9cdd2", gold: "#d9a92e", multi: "#e0663a",
};
function mkmItemColor(item, i = 0) {
  if (!item) return "#c9a36a";
  if (item.art && item.art.c && item.art.c[0] && /^#/.test(item.art.c[0])) return item.art.c[0];
  if (item.color === "multi") return ["#e63946", "#f4a261", "#2a9d8f", "#8338ec", "#ffbe0b"][i % 5];
  return MKM_COLOR_NAMES[item.color] || "#c9a36a";
}

// Soft random "noise" pictures, made once: they give every surface a painted, uneven look.
const mkmNoiseCache = {};
function mkmNoise(n, seed) {
  const key = n + ":" + seed;
  if (mkmNoiseCache[key]) return mkmNoiseCache[key];
  const c = document.createElement("canvas");
  c.width = c.height = n;
  const g = c.getContext("2d");
  const img = g.createImageData(n, n), r = mkRand(seed);
  for (let i = 0; i < n * n; i++) {
    const v = 128 + (r() - 0.5) * 255;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  mkmNoiseCache[key] = c;
  return c;
}
// Give a rectangle a painted texture: big soft blotches + fine grain (strength 0 … 1).
function mkmTexture(ctx, x, y, w, h, strength = 1, seed = "tex") {
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.imageSmoothingEnabled = true;
  ctx.globalCompositeOperation = "soft-light";
  const big = mkmNoise(24, seed + "b"), mid = mkmNoise(64, seed + "m"), fine = mkmNoise(128, seed + "f");
  ctx.globalAlpha = 0.55 * strength; ctx.drawImage(big, x, y, Math.max(w, 600), Math.max(h, 600));
  ctx.globalAlpha = 0.45 * strength; ctx.drawImage(mid, x, y, Math.max(w, 300), Math.max(h, 300));
  ctx.globalAlpha = 0.35 * strength;
  const pat = ctx.createPattern(fine, "repeat");
  if (pat) { ctx.fillStyle = pat; ctx.fillRect(x, y, w, h); }
  ctx.restore();
}

// A soft round shadow / light spot.
function mkmSpot(ctx, x, y, rx, ry, color, alpha) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, mkmC(color, 0, alpha)); g.addColorStop(1, mkmC(color, 0, 0));
  ctx.fillStyle = g; ctx.fillRect(-rx, -rx, rx * 2, rx * 2);
  ctx.restore();
}
// A shadow on the ground under a thing (falls a little to the lower right: the sun is up and to the left).
function mkmShadow(ctx, x, y, rx, ry, a = 0.28) {
  mkmSpot(ctx, x + rx * 0.18, y + ry * 0.25, rx, ry, "#1e1a2c", a);
}
// A shadow cast by a box standing on the ground (x, y, w = its foot; hgt = how tall).
function mkmBoxShadow(ctx, x, y, w, d, hgt, a = 0.22) {
  ctx.save();
  ctx.fillStyle = `rgba(30,24,44,${a})`;
  const sx = hgt * 0.45, sy = hgt * 0.12;
  ctx.beginPath();
  ctx.moveTo(x + w, y); ctx.lineTo(x + w + sx, y + sy); ctx.lineTo(x + w + sx, y + d + sy); ctx.lineTo(x + sx, y + d + sy); ctx.lineTo(x, y + d); ctx.lineTo(x + w, y + d);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
// The dark band where a wall meets the ground ("ambient occlusion").
function mkmFootShade(ctx, x, y, w, depth, a = 0.3) {
  const g = ctx.createLinearGradient(0, y, 0, y + depth);
  g.addColorStop(0, `rgba(30,22,30,${a})`); g.addColorStop(1, "rgba(30,22,30,0)");
  ctx.fillStyle = g; ctx.fillRect(x, y, w, depth);
}
function mkmLine(ctx, pts, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
}
function mkmPoly(ctx, pts) { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
// A vertical gradient fill of a rectangle.
function mkmVGrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  stops.forEach(([at, col]) => g.addColorStop(at, col));
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
}
// A soft outline along the left/top (light) and right/bottom (dark) edges of a box: a bevel.
function mkmBevel(ctx, x, y, w, h, light = 0.35, dark = 0.3, lw = 1.4) {
  ctx.lineWidth = lw;
  ctx.strokeStyle = `rgba(255,250,235,${light})`;
  ctx.beginPath(); ctx.moveTo(x + 0.5, y + h - 1); ctx.lineTo(x + 0.5, y + 0.5); ctx.lineTo(x + w - 1, y + 0.5); ctx.stroke();
  ctx.strokeStyle = `rgba(40,26,14,${dark})`;
  ctx.beginPath(); ctx.moveTo(x + w - 0.5, y + 1); ctx.lineTo(x + w - 0.5, y + h - 0.5); ctx.lineTo(x + 1, y + h - 0.5); ctx.stroke();
}

// ---------- Drawing: the ground ----------

// Rows of big worn stone slabs (Jerusalem): each slab its own shade, a bevel, little holes and worn spots.
function mkmGroundSlabs(ctx, x, y, w, h, base, rand, big) {
  const t = MK.tile;
  ctx.fillStyle = mkmC(base, -0.32); ctx.fillRect(x, y, w, h);
  const rowH = big ? t * 0.95 : t * 0.62;
  for (let yy = y - rand() * rowH * 0.5; yy < y + h; ) {
    const rh = rowH * (0.78 + rand() * 0.45);
    for (let xx = x - rand() * t; xx < x + w; ) {
      const sw = t * (big ? 0.9 : 0.6) + rand() * t * (big ? 0.7 : 0.75);
      const col = mkmVary(mkmMix(base, rand() < 0.25 ? "#f2d9b8" : rand() < 0.5 ? "#e8e2d4" : base, 0.35), rand, 0.07);
      const sx = xx + 1.3, sy = yy + 1.3, ww = sw - 2.6, hh = rh - 2.6;
      ctx.fillStyle = col;
      mkRoundRect(ctx, sx, sy, ww, hh, 3); ctx.fill();
      // a gentle shine in the middle of the slab (feet have polished it)
      const g = ctx.createLinearGradient(sx, sy, sx + ww, sy + hh);
      g.addColorStop(0, "rgba(255,255,245,0.16)"); g.addColorStop(0.6, "rgba(255,255,245,0)"); g.addColorStop(1, "rgba(60,40,20,0.12)");
      ctx.fillStyle = g; ctx.fill();
      mkmBevel(ctx, sx, sy, ww, hh, 0.32, 0.22, 1.2);
      // worn spots, tiny holes, a crack now and then
      if (rand() < 0.35) { ctx.fillStyle = "rgba(90,70,40,0.07)"; mkEllipse(ctx, sx + rand() * ww, sy + rand() * hh, ww * (0.15 + rand() * 0.2), hh * (0.15 + rand() * 0.2)); ctx.fill(); }
      ctx.fillStyle = "rgba(80,60,40,0.22)";
      for (let k = 0, n = 2 + Math.floor(rand() * 5); k < n; k++) { mkEllipse(ctx, sx + 3 + rand() * (ww - 6), sy + 3 + rand() * (hh - 6), 0.6 + rand() * 1.1, 0.5 + rand() * 0.8); ctx.fill(); }
      if (rand() < 0.12) {
        ctx.strokeStyle = "rgba(70,50,30,0.3)"; ctx.lineWidth = 0.8; ctx.beginPath();
        let cx = sx + rand() * ww, cy = sy; ctx.moveTo(cx, cy);
        for (let k = 0; k < 4; k++) { cx += (rand() - 0.5) * ww * 0.3; cy += hh / 4; ctx.lineTo(cx, cy); }
        ctx.stroke();
      }
      xx += sw;
    }
    yy += rh;
  }
}

// Small paving bricks (a street): rows of little rectangles, grey and sand colored.
function mkmGroundPavers(ctx, x, y, w, h, base, rand) {
  const t = MK.tile, bw = t * 0.42, bh = t * 0.21;
  ctx.fillStyle = mkmC(base, -0.3); ctx.fillRect(x, y, w, h);
  for (let j = 0, yy = y; yy < y + h; yy += bh, j++) {
    for (let xx = x - (j % 2) * bw * 0.5; xx < x + w; xx += bw) {
      ctx.fillStyle = mkmVary(base, rand, 0.08);
      mkRoundRect(ctx, xx + 1, yy + 1, bw - 2, bh - 2, 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.fillRect(xx + 1.5, yy + 1.2, bw - 3, 1.2);
    }
  }
}

// Square clay tiles (Mexico).
function mkmGroundTiles(ctx, x, y, w, h, base, rand) {
  const t = MK.tile, s = t * 0.5;
  ctx.fillStyle = mkmMix(base, "#5a3a2a", 0.35); ctx.fillRect(x, y, w, h);
  for (let yy = y; yy < y + h; yy += s) for (let xx = x; xx < x + w; xx += s) {
    const col = mkmVary(base, rand, 0.11);
    ctx.fillStyle = col; ctx.fillRect(xx + 0.8, yy + 0.8, s - 1.6, s - 1.6);
    const g = ctx.createLinearGradient(xx, yy, xx + s, yy + s);
    g.addColorStop(0, "rgba(255,240,220,0.22)"); g.addColorStop(1, "rgba(80,30,10,0.16)");
    ctx.fillStyle = g; ctx.fillRect(xx + 0.8, yy + 0.8, s - 1.6, s - 1.6);
    if (rand() < 0.1) { ctx.fillStyle = mkmMix(base, "#5a3a2a", 0.35); ctx.beginPath(); ctx.moveTo(xx + s - 1.5, yy + 1.5); ctx.lineTo(xx + s - 1.5, yy + 6); ctx.lineTo(xx + s - 7, yy + 1.5); ctx.fill(); }
  }
  // a painted border of blue-and-white tiles along the walkways
}

// Old wooden floor boards (Pike Place).
function mkmGroundPlanks(ctx, x, y, w, h, base, rand) {
  const t = MK.tile, s = t * 0.3;
  for (let yy = y; yy < y + h; yy += s) {
    let xx = x - rand() * t * 2;
    while (xx < x + w) {
      const len = t * (1.5 + rand() * 3);
      const col = mkmVary(base, rand, 0.12);
      ctx.fillStyle = col; ctx.fillRect(xx, yy, len, s - 1.5);
      ctx.strokeStyle = mkmC(base, -0.3, 0.35); ctx.lineWidth = 0.8;
      for (let k = 0; k < 3; k++) { const gy = yy + 2 + rand() * (s - 5); ctx.beginPath(); ctx.moveTo(xx + 2, gy); ctx.bezierCurveTo(xx + len * 0.3, gy + (rand() - 0.5) * 3, xx + len * 0.6, gy + (rand() - 0.5) * 3, xx + len - 2, gy); ctx.stroke(); }
      ctx.fillStyle = "rgba(255,240,220,0.14)"; ctx.fillRect(xx, yy, len, 1.4);
      ctx.fillStyle = "rgba(20,10,5,0.5)"; ctx.fillRect(xx + len - 1.2, yy, 1.2, s - 1.5);
      ctx.fillStyle = "rgba(30,20,10,0.55)"; mkEllipse(ctx, xx + 4, yy + s / 2, 1, 1); ctx.fill(); mkEllipse(ctx, xx + len - 5, yy + s / 2, 1, 1); ctx.fill();
      xx += len;
    }
    ctx.fillStyle = "rgba(20,10,5,0.45)"; ctx.fillRect(x, yy + s - 1.5, w, 1.5);
  }
}

// Round cobblestones (Seattle, Berlin).
function mkmGroundCobbles(ctx, x, y, w, h, base, rand) {
  const t = MK.tile, s = t * 0.27;
  ctx.fillStyle = mkmC(base, -0.38); ctx.fillRect(x, y, w, h);
  for (let j = 0, yy = y; yy < y + h + s; yy += s * 0.86, j++) {
    for (let xx = x - (j % 2) * s * 0.5; xx < x + w + s; xx += s) {
      const cx = xx + (rand() - 0.5) * 2.5, cy = yy + (rand() - 0.5) * 2.5, rx = s * (0.42 + rand() * 0.06), ry = s * (0.36 + rand() * 0.06);
      ctx.fillStyle = "rgba(10,8,6,0.3)"; mkEllipse(ctx, cx + 1, cy + 1.5, rx, ry); ctx.fill();
      ctx.fillStyle = mkmVary(base, rand, 0.13); mkEllipse(ctx, cx, cy, rx, ry, (rand() - 0.5) * 0.6); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.18)"; mkEllipse(ctx, cx - rx * 0.25, cy - ry * 0.3, rx * 0.5, ry * 0.35); ctx.fill();
    }
  }
}

// Sand: warm, with ripples, little stones and shells.
function mkmGroundSand(ctx, x, y, w, h, base, rand, pebbly) {
  const t = MK.tile;
  ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
  mkmTexture(ctx, x, y, w, h, 1.1, "sand");
  ctx.lineWidth = 1.2;
  for (let i = 0, n = (w * h) / (t * t) * 6; i < n; i++) {
    const px = x + rand() * w, py = y + rand() * h, len = t * (0.3 + rand() * 0.5);
    ctx.strokeStyle = rand() < 0.5 ? "rgba(255,250,235,0.35)" : mkmC(base, -0.25, 0.25);
    ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + len / 2, py - 2.5, px + len, py); ctx.stroke();
  }
  for (let i = 0, n = (w * h) / (t * t) * (pebbly ? 30 : 5); i < n; i++) {
    const px = x + rand() * w, py = y + rand() * h, r = pebbly ? 1.2 + rand() * 3.2 : 0.8 + rand() * 1.6;
    const col = pebbly ? ["#d8cbb3", "#bfae92", "#ece4d4", "#a99a84", "#f4efe6"][Math.floor(rand() * 5)] : mkmC(base, (rand() - 0.6) * 0.5);
    ctx.fillStyle = "rgba(60,40,20,0.2)"; mkEllipse(ctx, px + 0.8, py + 0.8, r, r * 0.75); ctx.fill();
    ctx.fillStyle = col; mkEllipse(ctx, px, py, r, r * 0.75); ctx.fill();
    if (pebbly) { ctx.fillStyle = "rgba(255,255,255,0.35)"; mkEllipse(ctx, px - r * 0.3, py - r * 0.3, r * 0.35, r * 0.25); ctx.fill(); }
  }
}

// Grass with blades, darker and lighter patches and tiny flowers.
function mkmGroundGrass(ctx, x, y, w, h, base, rand, kind) {
  const t = MK.tile;
  ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
  const area = (w * h) / (t * t);
  for (let i = 0; i < area * 1.2; i++) {
    const lighter = rand() < 0.5;
    mkmSpot(ctx, x + rand() * w, y + rand() * h, t * (0.8 + rand() * 1.6), t * (0.5 + rand() * 0.9), lighter ? (kind === "drygrass" ? "#f1dfa0" : "#d8e88a") : (kind === "forest" ? "#2a3a1e" : "#3e5a26"), lighter ? 0.18 : 0.16);
  }
  mkmTexture(ctx, x, y, w, h, 0.9, "grass" + kind);
  const cols = kind === "drygrass" ? ["#b59d5a", "#d8c27e", "#9c8a4a", "#e6d79a"] : kind === "forest" ? ["#4f6e36", "#6b8a46", "#3e5a2a", "#88894e"] : [mkmC(base, -0.25), mkmC(base, 0.22), mkmC(base, -0.1), "#a5bd5c"];
  ctx.lineCap = "round";
  for (const col of cols) {
    ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.beginPath();
    for (let i = 0; i < area * 30; i++) {
      const px = x + rand() * w, py = y + rand() * h, len = 3 + rand() * 5, lean = (rand() - 0.5) * 4;
      ctx.moveTo(px, py); ctx.quadraticCurveTo(px + lean * 0.3, py - len * 0.6, px + lean, py - len);
    }
    ctx.stroke();
  }
  if (kind === "forest") { // pine needles and cones on the forest floor
    for (let i = 0; i < area * 10; i++) {
      ctx.strokeStyle = rand() < 0.5 ? "rgba(150,100,50,0.5)" : "rgba(120,90,50,0.45)"; ctx.lineWidth = 0.9;
      const px = x + rand() * w, py = y + rand() * h, a = rand() * 3;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a) * 5, py + Math.sin(a) * 2.5); ctx.stroke();
    }
    for (let i = 0; i < area * 0.6; i++) { const px = x + rand() * w, py = y + rand() * h; ctx.fillStyle = "#7a5230"; mkEllipse(ctx, px, py, 2.6, 1.6, rand() * 3); ctx.fill(); ctx.fillStyle = "#a57444"; mkEllipse(ctx, px - 0.6, py - 0.5, 1.2, 0.7); ctx.fill(); }
  }
  if (kind !== "forest") for (let i = 0; i < area * 1.2; i++) {
    const px = x + rand() * w, py = y + rand() * h;
    ctx.fillStyle = kind === "drygrass" ? "#f4e7b0" : ["#ffffff", "#f6e27a", "#f2b8d0"][Math.floor(rand() * 3)];
    for (let k = 0; k < 4; k++) { mkEllipse(ctx, px + (rand() - 0.5) * 7, py + (rand() - 0.5) * 4, 1.2, 1.1); ctx.fill(); }
  }
}

// Little stones packed together (Mauerpark), or a gravel path.
function mkmGroundGravel(ctx, x, y, w, h, base, rand) {
  const t = MK.tile;
  ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
  mkmTexture(ctx, x, y, w, h, 0.45, "gravel");
  for (let i = 0, n = (w * h) / (t * t) * 90; i < n; i++) {
    const px = x + rand() * w, py = y + rand() * h, r = 0.8 + rand() * 1.8;
    ctx.fillStyle = rand() < 0.5 ? mkmC(base, 0.15) : mkmC(base, -0.18);
    mkEllipse(ctx, px, py, r, r * 0.7); ctx.fill();
  }
}

// Asphalt (a road or a parking lot).
function mkmGroundAsphalt(ctx, x, y, w, h, rand) {
  const t = MK.tile;
  ctx.fillStyle = "#646669"; ctx.fillRect(x, y, w, h);
  mkmTexture(ctx, x, y, w, h, 0.45, "asphalt");
  for (let i = 0, n = (w * h) / (t * t) * 70; i < n; i++) {
    ctx.fillStyle = rand() < 0.5 ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.1)";
    ctx.fillRect(x + rand() * w, y + rand() * h, 1.2, 1.2);
  }
  for (let i = 0, n = (w * h) / (t * t) * 0.25; i < n; i++) { ctx.fillStyle = "rgba(20,20,25,0.07)"; mkEllipse(ctx, x + rand() * w, y + rand() * h, t * (0.3 + rand() * 0.6), t * (0.15 + rand() * 0.3), rand()); ctx.fill(); }
}

// A smooth path (dirt in the forest) through the grass.
function mkmGroundPath(ctx, g, rand, t) {
  const pts = g.pts.map(([px, py]) => [px * t, py * t]);
  const wd = g.wd * t;
  const trace = () => {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); }
    ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  };
  const col = g.k === "forestpath" ? "#a98d64" : "#c4a274";
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
  trace(); ctx.strokeStyle = "rgba(90,70,40,0.22)"; ctx.lineWidth = wd * 1.25; ctx.stroke();
  trace(); ctx.strokeStyle = mkmC(col, -0.12); ctx.lineWidth = wd; ctx.stroke();
  trace(); ctx.strokeStyle = col; ctx.lineWidth = wd * 0.78; ctx.stroke();
  trace(); ctx.strokeStyle = mkmC(col, 0.15, 0.7); ctx.lineWidth = wd * 0.35; ctx.stroke();
  // pebbles along it
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1], len = Math.hypot(bx - ax, by - ay);
    for (let k = 0; k < len / 9; k++) {
      const f = rand(), off = (rand() - 0.5) * wd * 0.8;
      const px = ax + (bx - ax) * f - (by - ay) / len * off, py = ay + (by - ay) * f + (bx - ax) / len * off;
      ctx.fillStyle = rand() < 0.5 ? "#e8dcc4" : "#8c7458"; mkEllipse(ctx, px, py, 1 + rand() * 2, 0.8 + rand() * 1.3); ctx.fill();
    }
  }
  ctx.restore();
}

// Paint one patch of ground (x, y, w, h in map units), each kind in its own way.
function mkmGroundPatch(ctx, z, g, rand, [gx, gy, gw, gh]) {
  const base = g.c || z.theme.ground || z.style.pave; // (c = its own color: a part with another theme)
  switch (g.k) {
    case "slab": mkmGroundSlabs(ctx, gx, gy, gw, gh, z.country === "il" ? "#ddcda9" : base, rand, false); break;
    case "bigslab": mkmGroundSlabs(ctx, gx, gy, gw, gh, z.country === "il" ? "#dccaa4" : base, rand, true); break;
    case "street": mkmGroundPavers(ctx, gx, gy, gw, gh, "#b9b2a4", rand); break;
    case "terracotta": mkmGroundTiles(ctx, gx, gy, gw, gh, base, rand); break;
    case "plank": mkmGroundPlanks(ctx, gx, gy, gw, gh, base, rand); break;
    case "cobble": mkmGroundCobbles(ctx, gx, gy, gw, gh, base, rand); break;
    case "sand": mkmGroundSand(ctx, gx, gy, gw, gh, base, rand, false); break;
    case "pebbles": mkmGroundSand(ctx, gx, gy, gw, gh, "#ddd0b6", rand, true); break;
    case "grass": mkmGroundGrass(ctx, gx, gy, gw, gh, z.id === "hills" ? "#8f9f55" : base, rand, "grass"); break;
    case "drygrass": mkmGroundGrass(ctx, gx, gy, gw, gh, base, rand, "drygrass"); break;
    case "forest": mkmGroundGrass(ctx, gx, gy, gw, gh, z.id === "hills" ? "#7c8448" : base, rand, "forest"); break;
    case "gravel": mkmGroundGravel(ctx, gx, gy, gw, gh, base, rand); break;
    case "asphalt": mkmGroundAsphalt(ctx, gx, gy, gw, gh, rand); break;
    case "sidewalk": mkmGroundPavers(ctx, gx, gy, gw, gh, z.country === "il" ? "#d3c5a8" : "#b8b4ac", rand); break;
    case "promenade": mkmGroundPavers(ctx, gx, gy, gw, gh, z.country === "il" ? "#d9cdb6" : z.country === "de" ? "#c9c2b0" : "#cdbfa6", rand); break;
    default: ctx.fillStyle = base; ctx.fillRect(gx, gy, gw, gh);
  }
}

// Paint all the ground surfaces of a place.
function mkmPaintGround(ctx, z, R) {
  const t = MK.tile, rand = R.rand;
  for (const g of z.ground) {
    if (g.pts) { mkmGroundPath(ctx, g, rand, t); continue; }
    const [gx, gy, gw, gh] = g.r.map((v) => v * t);
    // a soft patch: paint it on its own sheet, then fade its edges into what is under it
    let real = null;
    if (g.soft) {
      real = ctx;
      const oc = document.createElement("canvas"); oc.width = real.canvas.width; oc.height = real.canvas.height;
      ctx = oc.getContext("2d"); ctx.setTransform(real.getTransform());
    }
    ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
    mkmGroundPatch(ctx, z, g, rand, [gx, gy, gw, gh]);
    ctx.restore();
    if (real) {
      const L = gx > 0 ? 1 : 0, T = gy > 0 ? 1 : 0, Rt = gx + gw < z.w * t ? 1 : 0, Bt = gy + gh < z.h * t ? 1 : 0;
      // the mask: ten rectangles, each a little smaller, added together (so the edge fades out evenly)
      const m = document.createElement("canvas"); m.width = ctx.canvas.width; m.height = ctx.canvas.height;
      const mc = m.getContext("2d"); mc.setTransform(real.getTransform()); mc.globalCompositeOperation = "lighter"; mc.fillStyle = "rgba(0,0,0,0.1)";
      for (let i = 0; i < 10; i++) { const f = (i / 9) * 1.2 * t; mc.fillRect(gx + L * f, gy + T * f, gw - (L + Rt) * f, gh - (T + Bt) * f); }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = "destination-in"; ctx.drawImage(m, 0, 0); ctx.restore();
      real.save(); real.setTransform(1, 0, 0, 1, 0, 0); real.drawImage(ctx.canvas, 0, 0); real.restore();
      ctx = real;
    }
  }
  // a soft painted unevenness over everything
  mkmTexture(ctx, 0, 0, z.w * t, z.h * t, 0.38, "all" + z.country + z.id);
}

// Small things painted on the ground.
function mkmPaintDecal(ctx, d, R) {
  const t = MK.tile, rand = R.rand, x = d.x * t, y = d.y * t;
  if (d.k === "anemones" || d.k === "cyclamen") {
    for (let i = 0; i < 6; i++) {
      const px = x + (rand() - 0.5) * t * 0.8, py = y + (rand() - 0.5) * t * 0.5;
      ctx.strokeStyle = "#4f7a2e"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px, py + 5); ctx.lineTo(px, py); ctx.stroke();
      const col = d.k === "anemones" ? (rand() < 0.85 ? "#d8202c" : "#f2f2f2") : "#e58fc0";
      for (let p = 0; p < 5; p++) { const a = p * 1.256; ctx.fillStyle = col; mkEllipse(ctx, px + Math.cos(a) * 2, py + Math.sin(a) * 1.5, 2, 1.5, a); ctx.fill(); }
      ctx.fillStyle = d.k === "anemones" ? "#1d1a22" : "#a8306a"; mkEllipse(ctx, px, py, 1, 0.9); ctx.fill();
    }
  } else if (d.k === "parking") {
    ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 2;
    for (let k = 0; k <= d.w; k += 3) { ctx.beginPath(); ctx.moveTo(x + k * t, y); ctx.lineTo(x + k * t, y + t * 1.3); ctx.stroke(); }
  } else if (d.k === "crossing") { // a zebra crossing across a road (d.w squares wide)
    ctx.fillStyle = "rgba(245,245,240,0.85)";
    for (let k = 0.15; k < d.w; k += 0.55) ctx.fillRect(x + k * t, y + t * 0.12, t * 0.3, t * 0.76);
  }
}

// ---------- Drawing: houses ----------

// A wall's front, in the country's way of building: Jerusalem stone blocks, colored plaster, brick, Berlin stucco…
function mkmWallFace(ctx, x, y, w, h, wall, look, rand) {
  const t = MK.tile;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  if (look === "jstone" || look === "herod") {
    // rows of cut stone blocks, each a little different (honey, cream, pinkish), with chiselled faces
    ctx.fillStyle = mkmC(wall, -0.3); ctx.fillRect(x, y, w, h);
    const rowH = look === "herod" ? t * 0.42 : t * 0.27;
    for (let yy = y + h, row = 0; yy > y - rowH; yy -= rowH, row++) {
      let xx = x - rand() * t * 0.5;
      while (xx < x + w) {
        const bw = t * (look === "herod" ? 0.8 + rand() * 0.9 : 0.42 + rand() * 0.55);
        const col = mkmVary(mkmMix(wall, ["#f0d6b0", "#efe6d6", "#e2c79c", wall][Math.floor(rand() * 4)], 0.4), rand, 0.06);
        const bx = xx + 0.9, by = yy - rowH + 0.9, bww = bw - 1.8, bh = rowH - 1.8;
        ctx.fillStyle = col; ctx.fillRect(bx, by, bww, bh);
        if (look === "herod") { // the famous smooth margin around a rough middle
          ctx.fillStyle = "rgba(90,70,40,0.12)"; ctx.fillRect(bx + 3, by + 3, bww - 6, bh - 6);
          ctx.fillStyle = "rgba(255,250,235,0.14)"; ctx.fillRect(bx + 3, by + 3, bww - 6, 1.5);
        }
        mkmBevel(ctx, bx, by, bww, bh, 0.3, 0.25, 1);
        ctx.fillStyle = "rgba(90,70,40,0.16)";
        for (let k = 0; k < bww * bh / 60; k++) ctx.fillRect(bx + rand() * bww, by + rand() * bh, 1.3, 0.8);
        xx += bw;
      }
    }
  } else if (look === "brick") {
    ctx.fillStyle = "#b8ab98"; ctx.fillRect(x, y, w, h);
    const bh = t * 0.11, bw = t * 0.26;
    for (let j = 0, yy = y + h - bh; yy > y - bh; yy -= bh, j++) {
      for (let xx = x - (j % 2) * bw / 2; xx < x + w; xx += bw) {
        ctx.fillStyle = mkmVary(rand() < 0.08 ? mkmMix(wall, "#000000", 0.25) : wall, rand, 0.1);
        ctx.fillRect(xx + 0.7, yy + 0.7, bw - 1.4, bh - 1.4);
        ctx.fillStyle = "rgba(255,230,210,0.12)"; ctx.fillRect(xx + 0.7, yy + 0.7, bw - 1.4, 0.8);
      }
    }
  } else if (look === "wood") {
    const ph = t * 0.16;
    for (let yy = y; yy < y + h; yy += ph) {
      ctx.fillStyle = mkmVary(wall, rand, 0.06); ctx.fillRect(x, yy, w, ph);
      ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(x, yy + ph - 1.5, w, 1.5);
      ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.fillRect(x, yy, w, 1);
    }
  } else {
    // plaster (Mexico, Berlin, white Jaffa houses): smooth color, a darker band at the bottom, worn patches
    ctx.fillStyle = wall; ctx.fillRect(x, y, w, h);
    mkmTexture(ctx, x, y, w, h, 1.3, "plaster" + look);
    for (let k = 0; k < w * h / (t * t) * 0.5; k++) {
      const px = x + rand() * w, py = y + rand() * h;
      mkmSpot(ctx, px, py, t * (0.3 + rand() * 0.6), t * (0.2 + rand() * 0.4), rand() < 0.5 ? "#ffffff" : "#5a4030", 0.1);
    }
    if (look === "plaster" && rand() < 0.9) { // a patch where the plaster fell off, showing bricks
      const px = x + rand() * (w - t), py = y + h * (0.4 + rand() * 0.4), pw = t * (0.5 + rand() * 0.5), ph = t * 0.32;
      ctx.fillStyle = mkmC(wall, -0.15); mkRoundRect(ctx, px - 2, py - 2, pw + 4, ph + 4, 4); ctx.fill();
      ctx.fillStyle = "#b36a4a";
      for (let j = 0; j < 3; j++) for (let i = 0; i < pw / 11; i++) ctx.fillRect(px + i * 11 + (j % 2) * 5, py + j * 10, 9, 8);
    }
    if (look === "altbau") { // rusticated ground floor: grooves
      ctx.strokeStyle = "rgba(60,40,30,0.18)"; ctx.lineWidth = 1.2;
      for (let yy = y + h - t * 0.2; yy > y + h - t * 1.25; yy -= t * 0.2) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
    }
  }
  // light from above, shade at the foot
  mkmVGrad(ctx, x, y, w, h, [[0, "rgba(255,245,220,0.16)"], [0.45, "rgba(255,245,220,0)"], [0.85, "rgba(40,25,20,0.06)"], [1, "rgba(40,25,20,0.2)"]]);
  ctx.restore();
}

// A window, its frame, glass, sill and (in Jerusalem) green shutters or an iron grille.
function mkmWindow(ctx, x, y, w, h, look, R, rand, opts = {}) {
  const t = MK.tile, S = R.S;
  const trim = look === "brick" ? "#e8e0d0" : look === "altbau" ? mkmMix(opts.wall || "#e8dfc9", "#ffffff", 0.45) : look === "plaster" ? S.trim : mkmMix(opts.wall || "#e6d6b6", "#ffffff", 0.25);
  const arch = look === "jstone" || look === "herod";
  const shape = (ox, oy, ow, oh) => {
    ctx.beginPath();
    if (arch) { ctx.moveTo(ox, oy + oh); ctx.lineTo(ox, oy + ow / 2); ctx.arc(ox + ow / 2, oy + ow / 2, ow / 2, Math.PI, 0); ctx.lineTo(ox + ow, oy + oh); ctx.closePath(); }
    else ctx.rect(ox, oy, ow, oh);
  };
  // frame / surround
  if (look === "altbau") { ctx.fillStyle = trim; ctx.fillRect(x - 4, y - 4, w + 8, h + 8); ctx.fillRect(x - 6, y - 9, w + 12, 5); ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(x - 6, y - 4, w + 12, 1.5); }
  if (look === "brick") { ctx.fillStyle = "#d8cfbe"; ctx.fillRect(x - 3, y - 5, w + 6, 5); }
  shape(x - 2, y - 2, w + 4, h + 3); ctx.fillStyle = arch ? mkmC(opts.wall || "#e6d6b6", -0.12) : trim; ctx.fill();
  // the dark inside, with a reflection of the sky
  shape(x, y, w, h);
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, "#5f7f96"); g.addColorStop(0.5, "#2c3c4c"); g.addColorStop(1, "#1d2630");
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); shape(x, y, w, h); ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.beginPath(); ctx.moveTo(x + w * 0.15, y + h); ctx.lineTo(x + w * 0.55, y); ctx.lineTo(x + w * 0.75, y); ctx.lineTo(x + w * 0.35, y + h); ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(x, y, 2.5, h); ctx.fillRect(x, y, w, 2.5); // the window is set back into the wall
  if (rand() < 0.5) { ctx.fillStyle = mkmC(["#f4e8c8", "#e9d0d0", "#d6e4ec"][Math.floor(rand() * 3)], 0, 0.75); ctx.fillRect(x + 2, y + 2, w * 0.28, h - 2); ctx.fillRect(x + w - w * 0.28 - 2, y + 2, w * 0.28, h - 2); } // curtains
  ctx.restore();
  // window bars (the frame's cross)
  ctx.strokeStyle = trim; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x + w / 2, y + (arch ? w * 0.2 : 0)); ctx.lineTo(x + w / 2, y + h); if (!arch) { ctx.moveTo(x, y + h * 0.45); ctx.lineTo(x + w, y + h * 0.45); } ctx.stroke();
  // Jerusalem: shutters (green or blue louvers) open to the sides, or an iron grille
  if (look === "jstone" && opts.shutters !== false) {
    const sc = opts.shutterColor || S.shutters[Math.floor(rand() * S.shutters.length)];
    if (opts.grille) {
      ctx.strokeStyle = "#2d2a28"; ctx.lineWidth = 1.3;
      for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + i * w / 4, y + w * 0.25); ctx.lineTo(x + i * w / 4, y + h); ctx.stroke(); }
      for (let j = 1; j < 3; j++) { ctx.beginPath(); ctx.moveTo(x, y + h * (0.35 + j * 0.2)); ctx.lineTo(x + w, y + h * (0.35 + j * 0.2)); ctx.stroke(); }
    } else for (const side of [-1, 1]) {
      const sx = side < 0 ? x - w * 0.48 : x + w + 1, sw = w * 0.46;
      ctx.fillStyle = sc; ctx.fillRect(sx, y + w * 0.25, sw, h - w * 0.25);
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      for (let yy = y + w * 0.3; yy < y + h - 2; yy += 3.2) ctx.fillRect(sx + 1, yy, sw - 2, 1.1);
      ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(sx, y + w * 0.25, 1.2, h - w * 0.25);
      ctx.fillStyle = "rgba(30,20,10,0.25)"; ctx.fillRect(side < 0 ? sx + sw : sx - 1.5, y + w * 0.25, 1.5, h - w * 0.25);
    }
  }
  if (look === "altbau" && opts.shutters !== false && rand() < 0.3) { ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.fillRect(x + 2, y + h * 0.5, w - 4, h * 0.45); } // a net curtain
  // the sill
  ctx.fillStyle = mkmMix(trim, "#ffffff", 0.2); ctx.fillRect(x - 4, y + h, w + 8, 3.5);
  ctx.fillStyle = "rgba(30,20,10,0.3)"; ctx.fillRect(x - 3, y + h + 3.5, w + 6, 2.5);
  // flowers on the sill (geraniums), sometimes
  if (opts.flowers) {
    ctx.fillStyle = "#b5653a"; ctx.fillRect(x - 3, y + h - 5, w + 6, 6);
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = i % 2 ? "#4f8a34" : "#3c7028"; mkEllipse(ctx, x - 2 + i * (w + 4) / 6, y + h - 6, 3.2, 2.4); ctx.fill();
      ctx.fillStyle = ["#e23b45", "#f05b7a", "#e23b45"][i % 3]; mkEllipse(ctx, x - 1 + i * (w + 4) / 6, y + h - 9 - (i % 2) * 2, 2.2, 2); ctx.fill();
    }
  }
}

// A door (wooden or painted metal), with its frame and a step.
function mkmDoor(ctx, x, y, w, h, col, look, rand) {
  const arch = look === "jstone" || look === "herod";
  const shape = (ox, oy, ow, oh) => { ctx.beginPath(); if (arch) { ctx.moveTo(ox, oy + oh); ctx.lineTo(ox, oy + ow / 2); ctx.arc(ox + ow / 2, oy + ow / 2, ow / 2, Math.PI, 0); ctx.lineTo(ox + ow, oy + oh); ctx.closePath(); } else ctx.rect(ox, oy, ow, oh); };
  shape(x - 4, y - 4, w + 8, h + 4); ctx.fillStyle = look === "brick" ? "#cfc5b2" : "rgba(60,40,20,0.28)"; ctx.fill();
  shape(x, y, w, h); ctx.fillStyle = col; ctx.fill();
  ctx.save(); shape(x, y, w, h); ctx.clip();
  // panels and studs
  ctx.strokeStyle = mkmC(col, -0.35); ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
  for (const px of [x + 3, x + w / 2 + 3]) { ctx.strokeRect(px, y + h * 0.42, w / 2 - 6, h * 0.22); ctx.strokeRect(px, y + h * 0.7, w / 2 - 6, h * 0.22); }
  ctx.fillStyle = "rgba(255,255,255,0.16)"; ctx.fillRect(x, y, 2, h);
  mkmVGrad(ctx, x, y, w, h, [[0, "rgba(0,0,0,0.25)"], [0.3, "rgba(0,0,0,0)"]]);
  ctx.restore();
  ctx.fillStyle = "#d9b44a"; mkEllipse(ctx, x + w / 2 + 4, y + h * 0.58, 1.6, 1.6); ctx.fill(); mkEllipse(ctx, x + w / 2 - 4, y + h * 0.58, 1.6, 1.6); ctx.fill();
  ctx.fillStyle = "#cfc4ae"; ctx.fillRect(x - 5, y + h, w + 10, 3); // the step
}

// A rolled-down metal shop shutter (closed shops), sometimes with a painting or graffiti.
function mkmShutter(ctx, x, y, w, h, rand, tint) {
  ctx.fillStyle = tint || "#8f9692"; ctx.fillRect(x, y, w, h);
  for (let yy = y; yy < y + h; yy += 3.5) { ctx.fillStyle = "rgba(0,0,0,0.16)"; ctx.fillRect(x, yy, w, 1.2); ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.fillRect(x, yy + 1.2, w, 0.8); }
  ctx.fillStyle = mkmC(tint || "#8f9692", -0.3); ctx.fillRect(x - 2, y - 5, w + 4, 5);
  if (rand() < 0.55) { // painted shutters, like the portraits painted on Machane Yehuda's shutters at night
    const pal = ["#e63946", "#f4a261", "#2a9d8f", "#457b9d", "#ffbe0b", "#8338ec", "#3a86ff"];
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.globalAlpha = 0.85;
    const bg = pal[Math.floor(rand() * pal.length)], cx = x + w * 0.5, cy = y + h * 0.56, k = rand();
    const g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, bg); g.addColorStop(1, mkmMix(bg, pal[Math.floor(rand() * pal.length)], 0.6));
    ctx.fillStyle = g; ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    if (k < 0.7) { // a face: a bearded man in a hat, or a woman in a scarf
      const fw = w * 0.2, fh = h * 0.3, skin = ["#f1c9a5", "#d8a27a", "#b07a52"][Math.floor(rand() * 3)];
      if (k < 0.4) { ctx.fillStyle = "#2b2321"; mkEllipse(ctx, cx, cy + fh * 0.55, fw * 1.05, fh * 0.75); ctx.fill(); } // beard
      else { ctx.fillStyle = pal[Math.floor(rand() * pal.length)]; mkEllipse(ctx, cx, cy - fh * 0.1, fw * 1.35, fh * 1.25); ctx.fill(); } // scarf
      ctx.fillStyle = skin; mkEllipse(ctx, cx, cy, fw, fh); ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,0.18)"; mkEllipse(ctx, cx + fw * 0.4, cy + fh * 0.1, fw * 0.5, fh * 0.85); ctx.fill();
      if (k < 0.4) { ctx.fillStyle = "#2b2321"; mkEllipse(ctx, cx, cy + fh * 0.55, fw * 0.95, fh * 0.45); ctx.fill(); ctx.fillRect(cx - fw * 1.5, cy - fh * 1.05, fw * 3, 2.5); ctx.fillRect(cx - fw * 0.95, cy - fh * 1.85, fw * 1.9, fh * 0.85); } // beard, hat
      ctx.fillStyle = "#2b2321"; mkEllipse(ctx, cx - fw * 0.38, cy - fh * 0.1, 1.3, 1.5); ctx.fill(); mkEllipse(ctx, cx + fw * 0.38, cy - fh * 0.1, 1.3, 1.5); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.fillRect(cx - fw * 0.8, cy - fh * 0.85, 1.5, fh * 0.6);
    } else { // big painted flowers
      for (let i = 0; i < 3; i++) {
        const fx = x + w * (0.2 + i * 0.3), fy = y + h * (0.35 + (i % 2) * 0.3), r = Math.min(w, h) * 0.12;
        ctx.fillStyle = pal[(i + 2) % pal.length]; for (let p = 0; p < 5; p++) { const a = (p / 5) * Math.PI * 2; mkEllipse(ctx, fx + Math.cos(a) * r, fy + Math.sin(a) * r, r * 0.75, r * 0.75); ctx.fill(); }
        ctx.fillStyle = "#ffe08a"; mkEllipse(ctx, fx, fy, r * 0.6, r * 0.6); ctx.fill();
      }
    }
    ctx.globalAlpha = 1; ctx.restore();
  }
}

// A white air conditioner box on a wall.
function mkmAC(ctx, x, y, s) {
  ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(x + 2, y + 2, s, s * 0.6);
  ctx.fillStyle = "#eef0ee"; ctx.fillRect(x, y, s, s * 0.6);
  ctx.strokeStyle = "#b8bcbc"; ctx.lineWidth = 0.8; for (let i = 2; i < s * 0.6 - 1; i += 2.2) { ctx.beginPath(); ctx.moveTo(x + 2, y + i); ctx.lineTo(x + s * 0.55, y + i); ctx.stroke(); }
  ctx.fillStyle = "#c9cdcc"; mkEllipse(ctx, x + s * 0.78, y + s * 0.3, s * 0.16, s * 0.16); ctx.fill();
}

// A Jerusalem roof's solar water heater: a tilted dark-blue panel and a white tank on top.
function mkmSolar(ctx, x, y, s) {
  ctx.fillStyle = "rgba(20,20,30,0.3)"; ctx.beginPath(); ctx.moveTo(x + s * 0.1, y + s * 0.5); ctx.lineTo(x + s * 1.25, y + s * 0.5); ctx.lineTo(x + s * 1.1, y + s * 0.2); ctx.closePath(); ctx.fill();
  // the panel
  ctx.fillStyle = "#1f3552"; mkmPoly(ctx, [[x, y + s * 0.45], [x + s, y + s * 0.45], [x + s * 0.92, y + s * 0.05], [x + s * 0.08, y + s * 0.05]]); ctx.fill();
  const g = ctx.createLinearGradient(x, y, x + s, y + s * 0.5); g.addColorStop(0, "rgba(160,200,240,0.45)"); g.addColorStop(0.5, "rgba(160,200,240,0)"); g.addColorStop(1, "rgba(160,200,240,0.2)");
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = "rgba(200,220,240,0.35)"; ctx.lineWidth = 0.7;
  for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x + s * 0.08 + i * s * 0.84 / 6, y + s * 0.05); ctx.lineTo(x + i * s / 6, y + s * 0.45); ctx.stroke(); }
  ctx.strokeStyle = "#9aa3aa"; ctx.lineWidth = 1; ctx.strokeRect(x, y + s * 0.05, s, s * 0.4);
  // the tank
  ctx.fillStyle = "#c8ccce"; mkRoundRect(ctx, x + s * 0.02, y - s * 0.18, s * 0.96, s * 0.2, s * 0.1); ctx.fill();
  const tg = ctx.createLinearGradient(0, y - s * 0.18, 0, y + s * 0.02); tg.addColorStop(0, "#ffffff"); tg.addColorStop(1, "#aab0b4");
  ctx.fillStyle = tg; mkRoundRect(ctx, x + s * 0.02, y - s * 0.18, s * 0.96, s * 0.18, s * 0.09); ctx.fill();
  ctx.fillStyle = "#8a9196"; ctx.fillRect(x + s * 0.1, y, 1.5, s * 0.08); ctx.fillRect(x + s * 0.88, y, 1.5, s * 0.08);
}

// A flat roof seen from above (Jerusalem, Mexico, resorts): square roof tiles, a thick stone edge,
// and life on top: a stair hut, solar water heaters, water tanks, a vine on a pergola, plants, laundry, chairs, a cat.
function mkmFlatRoof(ctx, x, y, w, d, R, rand, wall, tar = false) {
  const t = MK.tile, country = R.z.country, il = country === "il", mx = country === "mx";
  const deck = tar ? mkmVary("#76787b", rand, 0.04) : mx ? mkmMix(wall, "#d8cfc0", 0.8) : mkmVary(il ? "#d8cfbd" : "#d4d0c8", rand, 0.04);
  ctx.fillStyle = deck; ctx.fillRect(x, y, w, d);
  // square roof tiles, each a little different
  const ts = t * 0.42;
  ctx.fillStyle = mkmMix(deck, "#5a4a3a", 0.18); ctx.fillRect(x, y, w, d);
  if (tar) { ctx.fillStyle = deck; ctx.fillRect(x, y, w, d); for (let i = 0; i < (w * d) / 6; i++) { ctx.fillStyle = rand() < 0.5 ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.14)"; ctx.fillRect(x + rand() * w, y + rand() * d, 1.3, 1.3); } }
  else for (let yy = y; yy < y + d; yy += ts) for (let xx = x; xx < x + w; xx += ts) {
    ctx.fillStyle = mkmVary(deck, rand, 0.035); ctx.fillRect(xx + 0.7, yy + 0.7, ts - 1.4, ts - 1.4);
  }
  mkmTexture(ctx, x, y, w, d, 0.55, "roof");
  // rain stains and a drain
  for (let i = 0; i < 3; i++) mkmSpot(ctx, x + rand() * w, y + d * (0.3 + rand() * 0.6), 12 + rand() * 18, 6 + rand() * 8, "#6a5a48", 0.13);
  // the parapet: a thick stone edge all around, with a shadow inside it
  const pw = 6, cope = mkmMix(wall, "#ffffff", 0.28);
  mkmVGrad(ctx, x, y + pw, w, 12, [[0, "rgba(50,35,25,0.3)"], [1, "rgba(50,35,25,0)"]]);
  const lg = ctx.createLinearGradient(x + pw, 0, x + pw + 10, 0); lg.addColorStop(0, "rgba(50,35,25,0.25)"); lg.addColorStop(1, "rgba(50,35,25,0)");
  ctx.fillStyle = lg; ctx.fillRect(x + pw, y, 10, d);
  ctx.fillStyle = cope;
  ctx.fillRect(x, y, w, pw); ctx.fillRect(x, y + d - pw, w, pw); ctx.fillRect(x, y, pw, d); ctx.fillRect(x + w - pw, y, pw, d);
  ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.fillRect(x, y, w, 1.5); ctx.fillRect(x, y + d - pw, w, 1.2); ctx.fillRect(x, y, 1.5, d);
  ctx.fillStyle = "rgba(60,45,30,0.35)"; ctx.fillRect(x + w - 1.5, y, 1.5, d); ctx.fillRect(x + pw, y + pw, w - pw * 2, 1);
  ctx.fillStyle = "rgba(60,45,30,0.25)";
  for (let xx = x + 12; xx < x + w; xx += 16) { ctx.fillRect(xx, y, 1, pw); ctx.fillRect(xx + 6, y + d - pw, 1, pw); }
  // the things on the roof, kept inside the edge and drawn from back to front
  const items = [], top = y + pw + 2, bottom = y + d - pw - 2;
  let hut = false;
  const room = bottom - top;
  if (room < 14) return;
  const rows = room > t * 2.2 ? 2 : 1;
  for (let row = 0; row < rows; row++) {
    const bandTop = top + (room / rows) * row, bandBot = top + (room / rows) * (row + 1);
    for (let cx = x + pw + 4 + rand() * t * 0.4; cx < x + w - pw - t * 0.5; ) {
      const k = rand(), fy = bandTop + (bandBot - bandTop) * (0.55 + rand() * 0.45);
      let used = t * 0.6;
      const space = (bandBot - bandTop);
      if (k < 0.16 && !hut && space > t * 0.9 && x + w - pw - cx > t * 1.2) { hut = true; // the stair hut (a little stone room with a metal door)
        const bw = t * (0.9 + rand() * 0.3), bd = Math.min(space * 0.55, t * 0.6), hh = t * 0.42, X = cx, F = fy, door = ["#3d6a7a", "#5a6a4a", "#7a4a3a"][Math.floor(rand() * 3)], solar = il && rand() < 0.6;
        items.push({ y: F, d: () => {
          mkmShadow(ctx, X + bw * 0.7, F, bw * 0.6, 7, 0.3);
          ctx.fillStyle = mkmMix(wall, "#000000", 0.08); ctx.fillRect(X, F - hh, bw, hh);
          mkmVGrad(ctx, X, F - hh, bw, hh, [[0, "rgba(255,255,255,0.1)"], [1, "rgba(0,0,0,0.12)"]]);
          ctx.fillStyle = "rgba(0,0,0,0.12)"; for (let yy = F - hh + 7; yy < F; yy += 7) ctx.fillRect(X, yy, bw, 0.8);
          ctx.fillStyle = door; ctx.fillRect(X + bw * 0.55, F - hh * 0.92, bw * 0.28, hh * 0.92);
          ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fillRect(X + bw * 0.55, F - hh * 0.92, 1.5, hh * 0.92);
          ctx.fillStyle = "#d8c070"; ctx.fillRect(X + bw * 0.78, F - hh * 0.5, 1.5, 2);
          ctx.fillStyle = mkmMix(wall, "#ffffff", 0.3); ctx.fillRect(X - 1, F - hh - bd, bw + 2, bd);
          ctx.fillStyle = mkmMix(wall, "#ffffff", 0.12); ctx.fillRect(X + 3, F - hh - bd + 3, bw - 6, bd - 6);
          ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.fillRect(X - 1, F - hh - bd, bw + 2, 1.2);
          if (solar) mkmSolar(ctx, X + 4, F - hh - bd + 4, Math.min(bw - 8, t * 0.6) * 0.9);
        } });
        used = bw + t * 0.25;
      } else if (k < 0.42 && tar) { // a big air conditioner box
        const X = cx, F = fy;
        items.push({ y: F, d: () => { mkmShadow(ctx, X + 18, F, 18, 5, 0.3); ctx.fillStyle = "#9a9ea2"; ctx.fillRect(X, F - 20, 30, 20); ctx.fillStyle = "#c4c8cc"; ctx.fillRect(X, F - 28, 30, 9); ctx.fillStyle = "#5a5e62"; mkEllipse(ctx, X + 15, F - 24, 9, 3.5); ctx.fill(); ctx.strokeStyle = "#8a8e92"; ctx.lineWidth = 0.8; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(X + 6, F - 24 + (i - 1.5) * 1.6); ctx.lineTo(X + 24, F - 24 + (i - 1.5) * 1.6); ctx.stroke(); } ctx.fillStyle = "rgba(0,0,0,0.15)"; for (let i = 0; i < 5; i++) ctx.fillRect(X + 3 + i * 5.5, F - 17, 3, 14); } });
        used = t * 0.85;
      } else if (k < 0.42 && il) { // one or two solar water heaters
        const n = rand() < 0.5 ? 2 : 1, s = t * 0.62, X = cx, F = fy;
        items.push({ y: F, d: () => { for (let i = 0; i < n; i++) mkmSolar(ctx, X + i * (s + 3), F - s * 0.5, s); } });
        used = n * (s + 3) + t * 0.15;
      } else if (k < 0.52) { // a water tank on legs
        const X = cx, F = fy, r = t * 0.2, black = mx || rand() < 0.4, hh = t * 0.36;
        items.push({ y: F, d: () => {
          mkmShadow(ctx, X + r * 1.6, F, r * 1.4, 5, 0.3);
          const body = black ? "#2c2c30" : "#e6e8e6";
          const g = ctx.createLinearGradient(X, 0, X + r * 2, 0); g.addColorStop(0, mkmMix(body, "#ffffff", 0.25)); g.addColorStop(0.5, body); g.addColorStop(1, mkmMix(body, "#000000", 0.3));
          ctx.fillStyle = "#6a6a6a"; ctx.fillRect(X + 2, F - 5, 2, 5); ctx.fillRect(X + r * 2 - 4, F - 5, 2, 5);
          ctx.fillStyle = g; ctx.fillRect(X, F - hh, r * 2, hh - 4); mkEllipse(ctx, X + r, F - 4, r, r * 0.4); ctx.fill();
          ctx.fillStyle = mkmMix(body, "#ffffff", black ? 0.18 : 0.1); mkEllipse(ctx, X + r, F - hh, r, r * 0.42); ctx.fill();
          ctx.fillStyle = black ? "#4a4a50" : "#c9cccb"; mkEllipse(ctx, X + r, F - hh, r * 0.4, r * 0.18); ctx.fill();
        } });
        used = t * 0.6;
      } else if (k < 0.64 && space > t * 0.8 && x + w - pw - cx > t * 1.3) { // a pergola with a grape vine
        const pw2 = t * 1.2, pd = Math.min(space * 0.75, t * 0.9), X = cx, F = fy, rnd = mkRand("vine" + X + F);
        items.push({ y: F, d: () => {
          mkmSpot(ctx, X + pw2 * 0.55, F - pd * 0.35, pw2 * 0.6, pd * 0.55, "#2a3a20", 0.35);
          ctx.fillStyle = "#7a5a3a"; for (const px of [X + 2, X + pw2 - 4]) ctx.fillRect(px, F - t * 0.4, 2.5, t * 0.4);
          ctx.strokeStyle = "#8a6a44"; ctx.lineWidth = 2;
          for (let i = 0; i < 6; i++) { const yy = F - t * 0.4 - pd + (pd * i) / 5; ctx.beginPath(); ctx.moveTo(X, yy); ctx.lineTo(X + pw2, yy); ctx.stroke(); }
          for (let i = 0; i < 70; i++) {
            const lx = X + rnd() * pw2, ly = F - t * 0.4 - pd + rnd() * pd;
            ctx.fillStyle = ["#4f7f34", "#5f9040", "#7fb252", "#3f6a2c", "#5a8a3a"][i % 5]; mkEllipse(ctx, lx, ly, 2.5 + rnd() * 2.5, 2 + rnd() * 1.5, rnd() * 3); ctx.fill();
          }
          for (let i = 0; i < 3; i++) { const gx = X + pw2 * (0.2 + rnd() * 0.6), gy = F - t * 0.4 - pd * (0.1 + rnd() * 0.5); ctx.fillStyle = "#5a3a6a"; for (let j = 0; j < 5; j++) { mkEllipse(ctx, gx + (j % 2) * 2.5 - 1, gy + j * 1.6, 1.6, 1.6); ctx.fill(); } }
        } });
        used = pw2 + t * 0.3;
      } else if (k < 0.76) { // potted plants: geraniums, herbs, a lemon tree in a pot
        const X = cx, F = fy, n = 2 + Math.floor(rand() * 3);
        items.push({ y: F, d: () => { const rr = mkRand("pots" + X + F); for (let i = 0; i < n; i++) mkmPot(ctx, X + 6 + i * 11, F - (i % 2) * 3, 13 + rr() * 5, ["terra", "blue", "terra", "white"][i % 4], rr); } });
        used = n * 11 + t * 0.3;
      } else if (k < 0.86) { // a laundry line between two poles
        const X = cx, F = fy, lw = t * (0.9 + rand() * 0.5), rr = mkRand("ldry" + X);
        items.push({ y: F, d: () => {
          ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.fillRect(X + 4, F - 1, lw, 3);
          ctx.fillStyle = "#8a8a8a"; ctx.fillRect(X, F - t * 0.5, 1.6, t * 0.5); ctx.fillRect(X + lw, F - t * 0.5, 1.6, t * 0.5);
          ctx.strokeStyle = "#7a7a7a"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(X, F - t * 0.48); ctx.quadraticCurveTo(X + lw / 2, F - t * 0.4, X + lw, F - t * 0.48); ctx.stroke();
          for (let px = X + 4; px < X + lw - 6; px += 7 + rr() * 3) {
            const py = F - t * 0.47 + Math.sin(((px - X) / lw) * Math.PI) * t * 0.06, cw = 5 + rr() * 3, ch = 6 + rr() * 6;
            ctx.fillStyle = ["#e76f51", "#ffffff", "#457b9d", "#e9c46a", "#8ab17d", "#f4a6b8", "#2a4a7a"][Math.floor(rr() * 7)];
            ctx.fillRect(px, py, cw, ch); ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(px + cw - 1.5, py, 1.5, ch);
          }
        } });
        used = lw + t * 0.3;
      } else if (k < 0.92) { // white plastic chairs and a little table
        const X = cx, F = fy;
        items.push({ y: F, d: () => {
          mkmShadow(ctx, X + 16, F, 16, 4, 0.22);
          ctx.fillStyle = "#f2f2ee"; mkEllipse(ctx, X + 14, F - 9, 7, 3.2); ctx.fill(); ctx.fillStyle = "#c8c8c2"; ctx.fillRect(X + 13, F - 8, 2, 8);
          for (const [dx, flip] of [[0, 1], [27, -1]]) { ctx.fillStyle = "#e8e8e2"; ctx.fillRect(X + dx, F - 7, 6, 2); ctx.fillRect(X + dx + (flip > 0 ? 0 : 4), F - 13, 2, 8); ctx.fillStyle = "#b8b8b0"; ctx.fillRect(X + dx, F - 5, 1, 5); ctx.fillRect(X + dx + 5, F - 5, 1, 5); }
          ctx.fillStyle = "#e9c46a"; mkEllipse(ctx, X + 14, F - 10, 2, 1.2); ctx.fill();
        } });
        used = t * 0.85;
      } else if (k < 0.96) { // a satellite dish and a TV antenna
        const X = cx, F = fy;
        items.push({ y: F, d: () => {
          ctx.fillStyle = "#9a9a9a"; ctx.fillRect(X + 6, F - 8, 1.5, 8);
          ctx.fillStyle = "#ececea"; mkEllipse(ctx, X + 7, F - 12, 7, 6, -0.5); ctx.fill(); ctx.strokeStyle = "#a8a8a8"; ctx.lineWidth = 1; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(X + 7, F - 12); ctx.lineTo(X + 13, F - 17); ctx.stroke();
          ctx.strokeStyle = "#6a6a6a"; ctx.beginPath(); ctx.moveTo(X + 20, F); ctx.lineTo(X + 20, F - t * 0.7);
          for (let i = 0; i < 4; i++) { ctx.moveTo(X + 14 + i, F - t * 0.7 + i * 4); ctx.lineTo(X + 26 - i, F - t * 0.7 + i * 4); }
          ctx.stroke();
        } });
        used = t * 0.7;
      } else { // a cat asleep in the sun
        const X = cx, F = fy, col = ["#e8a050", "#3a3a3a", "#f0ece4", "#9a8a7a"][Math.floor(rand() * 4)];
        items.push({ y: F, d: () => {
          mkmShadow(ctx, X + 8, F, 9, 3, 0.2);
          ctx.fillStyle = col; mkEllipse(ctx, X + 8, F - 4, 8, 4.5); ctx.fill(); mkEllipse(ctx, X + 14, F - 6, 4, 3.5); ctx.fill();
          mkmPoly(ctx, [[X + 12, F - 8], [X + 13, F - 11.5], [X + 14.5, F - 8.5]]); ctx.fill(); mkmPoly(ctx, [[X + 15, F - 8.5], [X + 17, F - 11], [X + 17.5, F - 7.5]]); ctx.fill();
          ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(X + 1, F - 3); ctx.quadraticCurveTo(X - 3, F + 1, X + 6, F + 0.5); ctx.stroke();
          ctx.strokeStyle = "rgba(0,0,0,0.5)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(X + 13, F - 6); ctx.lineTo(X + 15, F - 6); ctx.stroke();
          if (col === "#e8a050") { ctx.strokeStyle = "rgba(160,90,30,0.6)"; ctx.lineWidth = 1; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(X + 4 + i * 3, F - 8); ctx.lineTo(X + 5 + i * 3, F - 3); ctx.stroke(); } }
        } });
        used = t * 0.6;
      }
      cx += used + rand() * t * 0.35;
    }
  }
  items.sort((a, b) => a.y - b.y).forEach((it) => it.d());
}

// A roof seen from above (the top part of a house).
function mkmRoof(ctx, x, y, w, d, th, R, rand, wall) {
  const t = MK.tile, look = th.red ? "red" : th.resort ? "flat" : R.S.roof, country = R.z.country;
  if (d <= 1) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, d); ctx.clip();
  if (look === "red" || look === "slate") {
    // a pitched roof: rows of tiles (red clay) or slates (grey), the ridge at the top
    const base = look === "red" ? "#b5543a" : "#5f6670";
    ctx.fillStyle = mkmC(base, -0.25); ctx.fillRect(x, y, w, d);
    const rh = look === "red" ? 6 : 5;
    for (let yy = y + 4, j = 0; yy < y + d; yy += rh, j++) {
      for (let xx = x - (j % 2) * 5; xx < x + w; xx += 10) {
        ctx.fillStyle = mkmVary(base, rand, 0.12);
        if (look === "red") { ctx.beginPath(); ctx.ellipse(xx + 5, yy + rh * 0.6, 5, rh * 0.75, 0, 0, Math.PI); ctx.fill(); }
        else ctx.fillRect(xx + 0.6, yy, 9, rh - 0.6);
      }
      ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(x, yy + rh - 1, w, 1);
    }
    mkmVGrad(ctx, x, y, w, d, [[0, "rgba(255,255,255,0.25)"], [0.3, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,0.15)"]]);
    ctx.fillStyle = mkmC(base, 0.2); ctx.fillRect(x, y, w, 3); // the ridge
    // chimneys and dormers (Berlin)
    if (look === "slate") for (let cx = x + t * (0.6 + rand()); cx < x + w - t * 0.5; cx += t * (1.6 + rand() * 1.4)) {
      if (rand() < 0.5 && d > t * 0.8) { // a dormer window
        ctx.fillStyle = "#e8e2d4"; ctx.fillRect(cx - 7, y + d * 0.35, 14, d * 0.4);
        ctx.fillStyle = "#2c3a48"; ctx.fillRect(cx - 4.5, y + d * 0.42, 9, d * 0.28);
        ctx.fillStyle = "#4b525a"; mkmPoly(ctx, [[cx - 9, y + d * 0.37], [cx, y + d * 0.22], [cx + 9, y + d * 0.37]]); ctx.fill();
      } else { // a chimney
        ctx.fillStyle = "#a0523c"; ctx.fillRect(cx - 5, y + 2, 10, d * 0.35);
        ctx.fillStyle = "#7d3d2c"; ctx.fillRect(cx - 6, y + 1, 12, 3);
        ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(cx + 5, y + 4, 4, d * 0.3);
      }
    }
  } else if (look === "tar") {
    mkmFlatRoof(ctx, x, y, w, d, R, rand, wall, true);
  } else {
    mkmFlatRoof(ctx, x, y, w, d, R, rand, wall);
  }
  ctx.restore();
}

// A whole house: its roof (seen from above), then its front wall with windows, doors and little things.
function mkmHouse(ctx, th, R) {
  const t = MK.tile, S = R.S, rand = mkRand("house" + th.n + R.z.country + R.z.id);
  const x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t;
  const faceH = Math.min(h, (th.face || 2) * t), base = y + h, top = base - faceH;
  const look = th.resort ? "white" : S.look;
  const wall = th.resort ? ["#f3eee4", "#efe6d6"][th.tone % 2] : S.walls[(th.tone || 0) % S.walls.length];
  mkmRoof(ctx, x, y, w, top - y, th, R, rand, wall);
  // where the shops of this house are (so no window is drawn behind them)
  const holes = R.z.things.filter((s) => (s.kind === "shop" && s.base === th.y + th.h && s.sx + s.sw > th.x && s.sx < th.x + th.w)).map((s) => [s.sx * t, (s.sx + s.sw) * t]);
  const free = (a, b) => !holes.some(([p, q]) => b > p - 4 && a < q + 4);
  mkmWallFace(ctx, x, top, w, faceH, wall, look, rand);
  // the cornice along the top of the wall
  ctx.fillStyle = mkmMix(wall, "#ffffff", 0.3); ctx.fillRect(x, top, w, 5);
  ctx.fillStyle = "rgba(40,25,15,0.28)"; ctx.fillRect(x, top + 5, w, 3);
  // the edges between houses
  ctx.fillStyle = "rgba(40,25,15,0.25)"; ctx.fillRect(x + w - 1.5, top, 1.5, faceH);
  ctx.fillStyle = "rgba(255,250,235,0.25)"; ctx.fillRect(x, top, 1.5, faceH);
  const floors = th.floors == null ? 2 : th.floors;
  if (floors === 0 || faceH < t * 0.8) { ctx.fillStyle = "rgba(255,255,255,0.15)"; ctx.fillRect(x, top, w, 2); return; }
  const groundH = floors >= 2 ? Math.min(faceH * 0.52, t * 1.45) : faceH - 10;
  // upper floor: windows (with shutters, balconies, flowers, AC boxes)
  if (floors >= 2) {
    const fy = top + 10, fh = faceH - groundH - 14;
    const ww = look === "altbau" ? t * 0.3 : t * 0.32, wh = Math.min(fh - 6, look === "altbau" ? t * 0.72 : t * 0.62);
    const step = look === "jstone" ? t * 1.05 : t * 0.82;
    const n = Math.max(1, Math.floor((w - t * 0.3) / step));
    const off = (w - n * step) / 2;
    for (let i = 0; i < n; i++) {
      const wx = x + off + i * step + (step - ww) / 2, wy = fy + (fh - wh) * 0.45;
      const balcony = (look === "plaster" || look === "altbau" || th.nach) && rand() < 0.35;
      mkmWindow(ctx, wx, wy, ww, wh, look, R, rand, { wall, flowers: !balcony && rand() < 0.3, grille: false });
      if (balcony) mkmBalcony(ctx, wx - 7, wy + wh * 0.55, ww + 14, wh * 0.5, look, rand);
      if (look === "jstone" && rand() < 0.25) mkmAC(ctx, wx + ww + 6, wy + wh * 0.55, 13);
      if (look === "brick" && i === n - 1 && rand() < 0.6) mkmFireEscape(ctx, wx - 10, wy - 4, ww + 20, wh + 10);
    }
    // a string course between the floors
    ctx.fillStyle = mkmMix(wall, "#ffffff", 0.22); ctx.fillRect(x, base - groundH - 4, w, 3);
    ctx.fillStyle = "rgba(40,25,15,0.18)"; ctx.fillRect(x, base - groundH - 1, w, 2);
  }
  // ground floor: doors, windows with grilles, closed shutters (only where there is no shop)
  const gy = base - groundH;
  for (let gx = x + t * 0.25; gx < x + w - t * 0.6; ) {
    const k = rand();
    const dw = t * 0.5, dh = Math.min(groundH - 8, t * 1.0);
    if (k < 0.32 && free(gx, gx + dw)) {
      mkmDoor(ctx, gx, base - dh, dw, dh, S.doors[Math.floor(rand() * S.doors.length)], look, rand);
      if (rand() < 0.5) mkmWallLamp(ctx, gx + dw + 6, base - dh - 2);
      if (th.nach && rand() < 0.5) mkmBougainvillea(ctx, gx - 6, base - groundH - 6, dw + 20, rand);
      gx += dw + t * 0.45;
    } else if (k < 0.55 && (th.shut || th.souk) && free(gx, gx + t * 1.1)) {
      mkmShutter(ctx, gx, base - dh, t * 1.1, dh, rand, th.souk ? "#7d8a84" : undefined);
      gx += t * 1.4;
    } else if (free(gx, gx + t * 0.36)) {
      const ww = t * 0.34, wh = Math.min(groundH * 0.5, t * 0.55);
      mkmWindow(ctx, gx, base - groundH * 0.78, ww, wh, look, R, rand, { wall, grille: look === "jstone", shutters: look === "jstone" ? true : undefined, flowers: rand() < 0.25 });
      gx += ww + t * 0.55;
    } else gx += t * 0.3;
  }
  // drainpipes and a few plants climbing the wall
  if (rand() < 0.6) { const px = x + w - 6; ctx.fillStyle = "#8c8f8c"; ctx.fillRect(px, top + 4, 3, faceH - 4); ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(px + 3, top + 4, 1.5, faceH - 4); }
  if ((th.nach || look === "plaster") && rand() < 0.5) mkmBougainvillea(ctx, x + rand() * (w - t), top - 4, t * (0.8 + rand() * 0.8), rand);
}

// An iron balcony with a railing and plants.
function mkmBalcony(ctx, x, y, w, h, look, rand) {
  ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(x + 3, y + h + 2, w, 4);
  ctx.fillStyle = look === "altbau" ? "#d8d0c0" : "#c9bba0"; ctx.fillRect(x - 2, y + h - 3, w + 4, 5);
  ctx.strokeStyle = look === "plaster" ? "#2b2b2b" : "#3a3a38"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  for (let xx = x; xx <= x + w; xx += 4) { ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + h - 3); ctx.stroke(); }
  if (look === "plaster") { ctx.beginPath(); for (let xx = x + 6; xx < x + w; xx += 12) { ctx.moveTo(xx + 4, y + h * 0.5); ctx.arc(xx, y + h * 0.5, 4, 0, Math.PI * 2); } ctx.stroke(); }
  for (let i = 0; i < 3; i++) if (rand() < 0.7) {
    const px = x + 4 + i * (w - 8) / 2;
    ctx.fillStyle = "#b5653a"; ctx.fillRect(px - 3, y + h - 9, 6, 6);
    ctx.fillStyle = rand() < 0.5 ? "#4f8a34" : "#5f9a3a"; mkEllipse(ctx, px, y + h - 11, 5, 4); ctx.fill();
    if (rand() < 0.6) { ctx.fillStyle = ["#e23b45", "#f2a541", "#d64fa0"][Math.floor(rand() * 3)]; mkEllipse(ctx, px - 1, y + h - 13, 2, 2); ctx.fill(); mkEllipse(ctx, px + 2, y + h - 11, 1.6, 1.6); ctx.fill(); }
  }
}

// Seattle's iron fire escapes.
function mkmFireEscape(ctx, x, y, w, h) {
  ctx.strokeStyle = "#2b2b2b"; ctx.lineWidth = 1.2;
  ctx.strokeRect(x, y + h - 6, w, 6);
  for (let xx = x; xx <= x + w; xx += 3) { ctx.beginPath(); ctx.moveTo(xx, y + h - 6); ctx.lineTo(xx, y + h); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(x + 2, y + h); ctx.lineTo(x + w * 0.6, y + h + 16); ctx.stroke();
}

// A wall lantern (old style, black iron with a warm glass).
function mkmWallLamp(ctx, x, y) {
  ctx.fillStyle = "#2b2725"; ctx.fillRect(x - 1, y - 2, 6, 1.6);
  ctx.fillStyle = "#2b2725"; mkmPoly(ctx, [[x + 1, y - 1], [x + 7, y - 1], [x + 8, y + 3], [x, y + 3]]); ctx.fill();
  ctx.fillStyle = "#ffe2a0"; ctx.fillRect(x + 1.2, y + 3, 5.6, 6.5);
  ctx.strokeStyle = "#2b2725"; ctx.lineWidth = 1; ctx.strokeRect(x + 1.2, y + 3, 5.6, 6.5);
  ctx.fillStyle = "#2b2725"; ctx.fillRect(x + 0.5, y + 9.5, 7, 1.6);
}

// Bougainvillea: magenta flowers spilling down a wall.
function mkmBougainvillea(ctx, x, y, w, rand) {
  for (let i = 0; i < w / 2.2; i++) {
    const px = x + rand() * w, py = y + rand() * 14 + Math.pow(rand(), 2) * 22;
    ctx.fillStyle = rand() < 0.3 ? "#4f7a2e" : ["#d6247f", "#e8459a", "#b8186a", "#f06aae"][Math.floor(rand() * 4)];
    mkEllipse(ctx, px, py, 2.6 + rand() * 1.8, 2 + rand() * 1.4); ctx.fill();
  }
}

// ---------- Drawing: stalls, shops, kiosks and carts ----------

// The things a trader sells (from the items list), for showing on the stall.
function mkmGoods(R, id) {
  if (!R.goodsCache[id]) R.goodsCache[id] = (R.items || []).filter((it) => (it.sold || []).includes(id));
  return R.goodsCache[id];
}

// One container of goods on a counter: a crate of tomatoes, a sack with a spice tower, a tray of halva…
// (cx = its middle, cy = where it stands, s = its width)
function mkmContainer(ctx, item, cx, cy, s, rand, tall) {
  const cat = item ? item.cat : "";
  const col = mkmItemColor(item, Math.floor(rand() * 5));
  const art = item && item.art;
  const small = (k) => s * k;
  const heap = (n, rx, ry, top, r, color) => { // a dome of round things (fruit, nuts, olives)
    for (let row = 0; row < 3; row++) {
      const m = n - row * 2;
      for (let i = 0; i < m; i++) {
        const px = cx + (i - (m - 1) / 2) * (rx * 2 / Math.max(1, n - 1)) * 0.95 + (rand() - 0.5) * 2, py = top - row * r * 0.95 + (rand() - 0.5) * 1.5;
        const c2 = mkmVary(color, rand, 0.1);
        ctx.fillStyle = mkmC(c2, -0.35); mkEllipse(ctx, px + 0.6, py + 0.8, r, r * 0.92); ctx.fill();
        ctx.fillStyle = c2; mkEllipse(ctx, px, py, r, r * 0.92); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.45)"; mkEllipse(ctx, px - r * 0.35, py - r * 0.35, r * 0.32, r * 0.25); ctx.fill();
      }
    }
  };
  if (cat === "produce") {
    // a wooden crate, tilted toward you, heaped with fruit
    const w = s * 0.92, fh = s * 0.3;
    ctx.fillStyle = "#8a5a30"; ctx.fillRect(cx - w / 2, cy - fh, w, fh);
    ctx.fillStyle = "#b07a44"; ctx.fillRect(cx - w / 2, cy - fh, w, fh * 0.42); ctx.fillRect(cx - w / 2, cy - fh * 0.48, w, fh * 0.4);
    ctx.fillStyle = "rgba(255,230,190,0.25)"; ctx.fillRect(cx - w / 2, cy - fh, w, 1.2);
    ctx.fillStyle = "#6a4222"; ctx.fillRect(cx - w / 2, cy - fh, 2, fh); ctx.fillRect(cx + w / 2 - 2, cy - fh, 2, fh);
    const r = item && /melon/.test(item.id) ? s * 0.2 : s * 0.1;
    heap(r > s * 0.15 ? 3 : 6, w * 0.42, r * 1.3, cy - fh - r * 0.4, r, col);
    if (art) mkDrawItemAt(ctx, item, cx + s * 0.12, cy - fh - s * 0.18, s * 0.42);
  } else if (cat === "spice") {
    // a sack with its top rolled down, and a tall tower of spice (the shuk's famous cones)
    const w = s * 0.8;
    ctx.fillStyle = "#c8a670"; mkRoundRect(ctx, cx - w / 2, cy - s * 0.3, w, s * 0.3, s * 0.08); ctx.fill();
    ctx.strokeStyle = "rgba(90,60,30,0.35)"; ctx.lineWidth = 0.7;
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(cx - w / 2 + i * w / 6, cy - s * 0.28); ctx.lineTo(cx - w / 2 + i * w / 6 + 2, cy - 1); ctx.stroke(); }
    ctx.fillStyle = "#dcc08c"; mkEllipse(ctx, cx, cy - s * 0.3, w * 0.52, s * 0.08); ctx.fill();
    const coneH = tall ? s * 0.75 : s * 0.38;
    ctx.fillStyle = mkmC(col, -0.15);
    ctx.beginPath(); ctx.moveTo(cx - w * 0.42, cy - s * 0.3); ctx.quadraticCurveTo(cx - w * 0.1, cy - s * 0.3 - coneH * 0.4, cx, cy - s * 0.3 - coneH); ctx.quadraticCurveTo(cx + w * 0.1, cy - s * 0.3 - coneH * 0.4, cx + w * 0.42, cy - s * 0.3); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = mkmC(col, 0.25, 0.5); ctx.fillRect(cx - w * 0.45, cy - s * 0.3 - coneH, w * 0.38, coneH);
    for (let i = 0; i < 40; i++) { ctx.fillStyle = rand() < 0.5 ? mkmC(col, -0.35, 0.6) : mkmC(col, 0.35, 0.6); ctx.fillRect(cx - w * 0.45 + rand() * w * 0.9, cy - s * 0.3 - rand() * coneH, 1, 1); }
    ctx.restore();
    // a little wooden scoop
    ctx.fillStyle = "#9a6a3a"; mkEllipse(ctx, cx + w * 0.3, cy - s * 0.34, 3, 2); ctx.fill(); ctx.fillRect(cx + w * 0.3, cy - s * 0.35, 6, 1.4);
  } else if (cat === "flower" || cat === "plant") {
    // a zinc bucket with flowers
    const w = s * 0.55;
    ctx.fillStyle = "#9aa3a8"; mkmPoly(ctx, [[cx - w / 2, cy - s * 0.32], [cx + w / 2, cy - s * 0.32], [cx + w * 0.4, cy], [cx - w * 0.4, cy]]); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(cx - w * 0.35, cy - s * 0.3, 2.5, s * 0.28);
    ctx.fillStyle = "#c3cacd"; mkEllipse(ctx, cx, cy - s * 0.32, w / 2, s * 0.06); ctx.fill();
    ctx.strokeStyle = "#4f7a2e"; ctx.lineWidth = 1;
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI / 2 + (i - 4) * 0.17, len = s * (0.4 + rand() * 0.2);
      const fx = cx + Math.cos(a) * len * 0.8, fy = cy - s * 0.32 + Math.sin(a) * len;
      ctx.beginPath(); ctx.moveTo(cx + (i - 4) * 1.2, cy - s * 0.32); ctx.lineTo(fx, fy); ctx.stroke();
      ctx.fillStyle = "#5f9a3a"; mkEllipse(ctx, (cx + fx) / 2 + 3, (cy - s * 0.32 + fy) / 2, 3, 1.4, a); ctx.fill();
      const fc = mkmVary(col, rand, 0.12);
      for (let p = 0; p < 5; p++) { const pa = p * 1.256; ctx.fillStyle = fc; mkEllipse(ctx, fx + Math.cos(pa) * 2.2, fy + Math.sin(pa) * 2, 2.2, 1.7, pa); ctx.fill(); }
      ctx.fillStyle = "#f6d55c"; mkEllipse(ctx, fx, fy, 1.1, 1.1); ctx.fill();
    }
  } else if (cat === "sweet" || cat === "food") {
    // a round tray with blocks (halva) or little heaps
    const w = s * 0.92;
    ctx.fillStyle = "#8f8f92"; mkEllipse(ctx, cx, cy - s * 0.09, w / 2, s * 0.13); ctx.fill();
    ctx.fillStyle = "#cfd2d4"; mkEllipse(ctx, cx, cy - s * 0.12, w / 2 - 1.5, s * 0.115); ctx.fill();
    if (art) {
      mkDrawItemAt(ctx, item, cx - s * 0.18, cy - s * 0.22, s * 0.46);
      mkDrawItemAt(ctx, item, cx + s * 0.18, cy - s * 0.2, s * 0.46);
    } else if (item && /olive|pickle/.test(item.id)) heap(6, w * 0.36, s * 0.1, cy - s * 0.17, s * 0.07, col);
    else {
      // blocks, like halva: marbled
      for (let i = 0; i < 3; i++) {
        const bx = cx - w * 0.33 + i * w * 0.22, by = cy - s * 0.3 + (i % 2) * 2, bw = w * 0.26, bh = s * 0.17;
        ctx.fillStyle = mkmC(col, -0.25); ctx.fillRect(bx, by + bh * 0.4, bw, bh * 0.6);
        ctx.fillStyle = mkmVary(col, rand, 0.08); ctx.fillRect(bx, by, bw, bh * 0.45);
        ctx.strokeStyle = mkmC(col, 0.35, 0.6); ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(bx + 1, by + bh * 0.25); ctx.bezierCurveTo(bx + bw * 0.3, by, bx + bw * 0.6, by + bh * 0.5, bx + bw - 1, by + bh * 0.2); ctx.stroke();
      }
    }
  } else if (["stone", "crystal", "fossil", "shell", "coin", "jewelry"].includes(cat)) {
    // a shallow wooden tray lined with felt (velvet for jewelry), with several pieces
    const w = s * 0.95;
    ctx.fillStyle = "#7a5230"; mkRoundRect(ctx, cx - w / 2, cy - s * 0.3, w, s * 0.3, 3); ctx.fill();
    ctx.fillStyle = cat === "jewelry" ? "#3a2a5a" : cat === "coin" ? "#5a2a2a" : "#2f4a3a"; mkRoundRect(ctx, cx - w / 2 + 2.5, cy - s * 0.27, w - 5, s * 0.22, 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(cx - w / 2 + 2.5, cy - s * 0.27, w - 5, 2);
    for (let i = 0; i < 3; i++) mkDrawItemAt(ctx, item, cx + (i - 1) * w * 0.3, cy - s * 0.17 - (i % 2) * 2, s * 0.34);
  } else if (cat === "drink") {
    // bottles standing in a tub of ice
    const w = s * 0.85;
    ctx.fillStyle = "#3d7cc0"; mkRoundRect(ctx, cx - w / 2, cy - s * 0.25, w, s * 0.25, 3); ctx.fill();
    ctx.fillStyle = "#e8f4fa"; mkEllipse(ctx, cx, cy - s * 0.25, w / 2 - 1, s * 0.06); ctx.fill();
    for (let i = 0; i < 4; i++) {
      const bx = cx - w * 0.33 + i * w * 0.22;
      ctx.fillStyle = mkmVary(col, rand, 0.1); mkRoundRect(ctx, bx - 2.5, cy - s * 0.52, 5, s * 0.3, 2); ctx.fill();
      ctx.fillRect(bx - 1.2, cy - s * 0.6, 2.4, s * 0.1);
      ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.fillRect(bx - 1.6, cy - s * 0.5, 1, s * 0.22);
    }
  } else {
    // anything else: laid out on a cloth
    if (item) {
      mkDrawItemAt(ctx, item, cx, cy - s * 0.3, s * 0.62);
    }
  }
  // a little price card stuck in, now and then
  if (rand() < 0.45 && cat !== "spice") {
    const px = cx + s * (rand() - 0.5) * 0.5, py = cy - s * 0.42;
    ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(px - 4, py + 1, 9, 6);
    ctx.fillStyle = "#fffaf0"; ctx.fillRect(px - 5, py, 9, 6);
    ctx.fillStyle = "#c0392b"; ctx.fillRect(px - 3.5, py + 1.5, 5, 1); ctx.fillRect(px - 3.5, py + 3.5, 3, 1);
  }
}

// Things hanging from a stall's frame: garlic braids, chili strings, bags, little lamps…
function mkmHanging(ctx, item, x, y, len, rand) {
  ctx.strokeStyle = "rgba(60,40,20,0.6)"; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + len * 0.3); ctx.stroke();
  if (!item || item.cat === "produce" || item.cat === "spice") {
    const col = item && item.cat === "spice" ? "#b8241c" : "#efe6d0";
    for (let i = 0; i < 5; i++) { ctx.fillStyle = mkmVary(col, rand, 0.1); mkEllipse(ctx, x + (i % 2 ? 2 : -2), y + len * 0.3 + i * len * 0.14, 3, 3.6); ctx.fill(); }
    return;
  }
  mkDrawItemAt(ctx, item, x, y + len * 0.62, len * 0.7);
}

// A market stall facing down: back shelves, the awning, the counter with crates and sacks.
function mkmStall(ctx, th, R) {
  const t = MK.tile, rand = mkRand("stall" + th.n + R.z.id), c = R.z.country;
  const x = th.x * t, w = th.w * t, B = (th.y + th.h) * t;
  const person = th.trader ? mkPersonById(th.trader) : null;
  const mine = th.kind === "mine";
  const aw = mine ? ["#f2b134", "#fff3d6"] : th.look === "farm" ? ["#6a8f3a", "#f4ecd0"] : (person && person.awning) || ["#c0392b", "#f5efe0"];
  const goods = th.trader ? mkmGoods(R, th.trader) : [];
  const wood = c === "us" ? "#7a5236" : c === "mx" ? "#9a6a44" : c === "de" ? "#b9b2a6" : "#9b6b43";
  const yard = th.look === "woodyard";
  // the floor under the awning: in shade
  ctx.fillStyle = "rgba(40,25,10,0.16)"; ctx.fillRect(x + 2, B - t * 2.1, w - 4, t * 2.05);
  // the back: planks (or the tent's back wall) with shelves of goods
  if (!yard) {
    const by = B - t * 2.75, bh = t * 1.6;
    if (c === "de") { ctx.fillStyle = "#f3f1ea"; ctx.fillRect(x + 4, by, w - 8, bh); ctx.fillStyle = "rgba(0,0,0,0.08)"; for (let i = 1; i < 4; i++) ctx.fillRect(x + i * w / 4, by, 1.5, bh); }
    else {
      for (let px = x + 4; px < x + w - 4; px += 7) { ctx.fillStyle = mkmVary(mkmMix(wood, "#000000", 0.15), rand, 0.08); ctx.fillRect(px, by, 6.5, bh); }
      ctx.fillStyle = "rgba(0,0,0,0.2)"; for (let px = x + 10.5; px < x + w - 4; px += 7) ctx.fillRect(px, by, 0.8, bh);
    }
    mkmVGrad(ctx, x + 4, by, w - 8, bh, [[0, "rgba(20,10,0,0.45)"], [0.5, "rgba(20,10,0,0.15)"], [1, "rgba(20,10,0,0.3)"]]);
    // shelves with goods (small)
    for (let s = 0; s < 2; s++) {
      const sy = by + bh * (0.42 + s * 0.4);
      ctx.fillStyle = mkmMix(wood, "#ffffff", 0.15); ctx.fillRect(x + 5, sy, w - 10, 3);
      ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(x + 5, sy + 3, w - 10, 2);
      if (goods.length) for (let i = 0, n = Math.floor((w - 16) / (t * 0.36)); i < n; i++) {
        if (Math.abs((x + 10 + i * t * 0.36 + t * 0.18) - (x + w / 2)) < t * 0.45) continue; // the trader stands here
        mkDrawItemAt(ctx, goods[(i + s * 3 + 4) % goods.length], x + 10 + i * t * 0.36 + t * 0.18, sy - t * 0.12, t * 0.3);
      }
    }
  } else {
    // the wood yard: a chopping block, an axe, a stack of planks behind
    for (let i = 0; i < 6; i++) { ctx.fillStyle = mkmVary("#c99a62", rand, 0.08); ctx.fillRect(x + 8, B - t * 2.3 + i * 7, w * 0.45, 6); ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(x + 8, B - t * 2.3 + i * 7 + 6, w * 0.45, 1); }
    ctx.fillStyle = "#8a5a32"; ctx.fillRect(x + w * 0.62, B - t * 2.1, w * 0.3, t * 0.9);
    for (let i = 0; i < 3; i++) { ctx.fillStyle = "#c99a62"; mkEllipse(ctx, x + w * 0.67 + i * w * 0.1, B - t * 1.95, w * 0.05, w * 0.05); ctx.fill(); ctx.strokeStyle = "#9a6a3a"; ctx.lineWidth = 0.7; mkEllipse(ctx, x + w * 0.67 + i * w * 0.1, B - t * 1.95, w * 0.03, w * 0.03); ctx.stroke(); }
  }
  // the posts at the back
  ctx.fillStyle = c === "de" ? "#a7adb2" : mkmMix(wood, "#000000", 0.2);
  ctx.fillRect(x + 3, B - t * 2.9, 3, t * 1.9); ctx.fillRect(x + w - 6, B - t * 2.9, 3, t * 1.9);
  // the counter's top (a tilted display) and its front
  const topY = B - t * 1.1, topH = t * 0.55, frontY = B - t * 0.55, frontH = t * 0.5;
  ctx.fillStyle = "rgba(20,12,30,0.25)"; ctx.fillRect(x + 6, B - 4, w - 4, 6); // its shadow
  if (c === "mx" && !yard) { // an oilcloth with flowers hangs over the front
    ctx.fillStyle = mkmMix(aw[1], "#ffffff", 0.2); ctx.fillRect(x + 1, frontY - 2, w - 2, frontH + 2);
    for (let i = 0; i < w / 9; i++) { ctx.fillStyle = [aw[0], "#f2c14e", "#4fb286", "#e46b8f"][i % 4]; mkEllipse(ctx, x + 5 + i * 9, frontY + 6 + (i % 2) * 9, 2.6, 2.6); ctx.fill(); }
    ctx.fillStyle = "rgba(0,0,0,0.12)"; for (let i = 0; i < w / 14; i++) ctx.fillRect(x + 6 + i * 14, frontY, 1, frontH);
  } else if (c === "de" && !yard) { // a table with a cloth
    ctx.fillStyle = mkmMix(aw[0], "#ffffff", 0.1); ctx.fillRect(x + 1, frontY - 2, w - 2, frontH * 0.7);
    ctx.fillStyle = "rgba(0,0,0,0.15)"; for (let i = 0; i < w / 10; i++) ctx.fillRect(x + 4 + i * 10, frontY, 1.2, frontH * 0.7);
    ctx.fillStyle = "#8d9399"; ctx.fillRect(x + 4, frontY + frontH * 0.7, 2.5, frontH * 0.3); ctx.fillRect(x + w - 6.5, frontY + frontH * 0.7, 2.5, frontH * 0.3);
  } else if (yard) { // a big log on two trestles
    ctx.fillStyle = "#7a5230"; mkRoundRect(ctx, x + 2, frontY - 4, w - 4, frontH * 0.65, 8); ctx.fill();
    ctx.strokeStyle = "rgba(40,25,10,0.4)"; ctx.lineWidth = 1; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x + 8, frontY + 2 + i * 5); ctx.lineTo(x + w - 10, frontY + 3 + i * 5); ctx.stroke(); }
    ctx.fillStyle = "#c99a62"; mkEllipse(ctx, x + w - 4, frontY + frontH * 0.28 - 4, 4, frontH * 0.32); ctx.fill();
    ctx.fillStyle = "#5a3a20"; ctx.fillRect(x + 10, frontY + frontH * 0.5, 3, frontH * 0.5); ctx.fillRect(x + w - 14, frontY + frontH * 0.5, 3, frontH * 0.5);
  } else { // planks
    for (let py = frontY; py < frontY + frontH - 1; py += 7) { ctx.fillStyle = mkmVary(wood, rand, 0.07); ctx.fillRect(x + 1, py, w - 2, 6.5); ctx.fillStyle = "rgba(0,0,0,0.22)"; ctx.fillRect(x + 1, py + 6.5, w - 2, 0.8); }
    if (c === "us") { ctx.fillStyle = "#f4eedf"; mkRoundRect(ctx, x + w * 0.3, frontY + 4, w * 0.4, frontH - 10, 3); ctx.fill(); ctx.fillStyle = mkmC(aw[0]); ctx.fillRect(x + w * 0.34, frontY + 9, w * 0.32, 2); ctx.fillRect(x + w * 0.38, frontY + 14, w * 0.24, 1.6); }
  }
  ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(x + 1, frontY, w - 2, 2);
  if (!yard) {
    ctx.fillStyle = c === "de" ? mkmMix(aw[0], "#ffffff", 0.35) : mkmMix(wood, "#ffffff", 0.18);
    mkmPoly(ctx, [[x + 2, topY], [x + w - 2, topY], [x + w, frontY], [x, frontY]]); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(x + 2, topY, w - 4, 3);
  }
  // the goods on the counter
  if (goods.length && !mine) {
    const n = Math.max(3, Math.floor(w / (t * 0.82)));
    const s = Math.min(t * 0.86, (w - 8) / n);
    for (let i = 0; i < n; i++) {
      const cx = x + 4 + s * (i + 0.5) + (w - 8 - s * n) / 2;
      const tall = (i === 0 || i === n - 1);
      mkmContainer(ctx, goods[i % goods.length], cx, frontY + 1, s, rand, tall);
    }
  } else if (yard) {
    for (let i = 0; i < 3; i++) mkmLogEnd(ctx, x + w * (0.22 + i * 0.28), frontY - 6, 6.5, rand);
  } else if (mine) {
    // my empty counter: a nice cloth (my things are drawn on it by the game)
    ctx.fillStyle = "#c7442f"; mkmPoly(ctx, [[x + 6, topY + 3], [x + w - 6, topY + 3], [x + w - 4, frontY + 3], [x + 4, frontY + 3]]); ctx.fill();
    ctx.fillStyle = "#e9c46a"; for (let i = 0; i < w / 8; i++) ctx.fillRect(x + 6 + i * 8, frontY + 1, 4, 3);
    ctx.fillStyle = "rgba(255,255,255,0.15)"; ctx.fillRect(x + 8, topY + 5, w - 16, 2);
  }
  // the front posts
  ctx.fillStyle = c === "de" ? "#b7bdc2" : mkmMix(wood, "#000000", 0.1);
  ctx.fillRect(x + 1, B - t * 2.15, 3.5, t * 2.1); ctx.fillRect(x + w - 4.5, B - t * 2.15, 3.5, t * 2.1);
  ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fillRect(x + 1, B - t * 2.15, 1, t * 2.1); ctx.fillRect(x + w - 4.5, B - t * 2.15, 1, t * 2.1);
  if (yard) { mkmAxe(ctx, x + w - 12, B - t * 1.4); return; }
  // the awning
  mkmAwning(ctx, x - t * 0.15, B - t * 3.45, w + t * 0.3, t * 1.35, aw, c, rand, th.look === "farm");
  // things hanging from the awning (both sides, not in front of the trader's face)
  const hang = goods.filter((it) => ["clothing", "craft", "toy", "souvenir", "home", "music", "beauty", "jewelry", "antique"].includes(it.cat));
  for (let i = 0; i < 4; i++) {
    const hx = i < 2 ? x + t * (0.35 + i * 0.4) : x + w - t * (0.35 + (i - 2) * 0.4);
    const it = hang.length ? hang[i % hang.length] : (goods[0] && goods[0].cat === "produce" ? null : goods[0] && goods[0].cat === "spice" ? { cat: "spice" } : null);
    if (!hang.length && !(goods[0] && (goods[0].cat === "produce" || goods[0].cat === "spice"))) break;
    mkmHanging(ctx, it, hx, B - t * 1.8, t * 0.55, rand);
  }
  if (mine) { // my sign: a star
    ctx.fillStyle = "#fff6dc"; mkRoundRect(ctx, x + w / 2 - 13, B - t * 2.05, 26, 13, 4); ctx.fill();
    ctx.strokeStyle = "#b8862b"; ctx.lineWidth = 1.2; ctx.stroke();
    mkmStar(ctx, x + w / 2, B - t * 2.05 + 6.5, 5, "#f2b134");
  }
}

function mkmStar(ctx, x, y, r, col) {
  ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  ctx.closePath(); ctx.fill();
}

function mkmLogEnd(ctx, x, y, r, rand) {
  ctx.fillStyle = "#6a4426"; mkEllipse(ctx, x, y, r + 1.5, r + 1.2); ctx.fill();
  ctx.fillStyle = "#d8b07a"; mkEllipse(ctx, x, y, r, r * 0.92); ctx.fill();
  ctx.strokeStyle = "rgba(120,80,40,0.55)"; ctx.lineWidth = 0.7;
  for (let k = 1; k < 4; k++) { mkEllipse(ctx, x + 0.4, y + 0.3, r * k / 4, r * k / 4 * 0.9); ctx.stroke(); }
}
function mkmAxe(ctx, x, y) {
  ctx.fillStyle = "#8a5a32"; ctx.save(); ctx.translate(x, y); ctx.rotate(0.5);
  ctx.fillRect(-1.5, -16, 3, 22);
  ctx.fillStyle = "#9aa3a8"; mkmPoly(ctx, [[-2, -16], [-11, -19], [-12, -9], [-2, -11]]); ctx.fill();
  ctx.fillStyle = "#e6ecee"; ctx.fillRect(-12, -18, 1.5, 8);
  ctx.restore();
}

// A fabric awning seen from above and the front: stripes, a light top, soft folds, a scalloped edge.
function mkmAwning(ctx, x, y, w, h, aw, c, rand, plain) {
  const t = MK.tile, valH = t * 0.32;
  const roofH = h - valH;
  // shadow under the front edge onto the stall
  ctx.fillStyle = "rgba(20,10,20,0.3)"; ctx.fillRect(x + 4, y + h - 2, w - 8, 7);
  ctx.save();
  if (c === "de") { // a white market tent: a peaked roof
    ctx.fillStyle = "#f6f5f0"; mkmPoly(ctx, [[x, y + roofH], [x + w * 0.5, y], [x + w, y + roofH]]); ctx.fill();
    ctx.fillStyle = "#e3e2dc"; mkmPoly(ctx, [[x + w * 0.5, y], [x + w, y + roofH], [x + w * 0.5, y + roofH]]); ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.12)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + w * 0.5, y); ctx.lineTo(x + w * 0.5, y + roofH); ctx.stroke();
    ctx.fillStyle = "#f6f5f0"; ctx.fillRect(x, y + roofH, w, valH * 0.7);
    ctx.fillStyle = mkmC(aw[0], 0, 0.9); ctx.fillRect(x, y + roofH + valH * 0.18, w, 3);
    ctx.restore(); return;
  }
  mkmPoly(ctx, [[x + 6, y], [x + w - 6, y], [x + w, y + roofH], [x, y + roofH]]); ctx.clip();
  const n = plain ? 1 : Math.max(6, Math.round(w / (t * 0.32)));
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = plain ? aw[0] : i % 2 ? aw[1] : aw[0];
    if (c === "mx") ctx.fillStyle = aw[0];
    ctx.fillRect(x + i * w / n, y, w / n + 0.5, roofH);
  }
  // folds and light: lighter at the top, darker at the front edge, soft ripples
  mkmVGrad(ctx, x, y, w, roofH, [[0, "rgba(255,255,255,0.32)"], [0.5, "rgba(255,255,255,0.05)"], [1, "rgba(0,0,0,0.18)"]]);
  for (let i = 0; i < w / 14; i++) { const fx = x + i * 14 + rand() * 6; const g = ctx.createLinearGradient(fx - 5, 0, fx + 5, 0); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.5, "rgba(0,0,0,0.08)"); g.addColorStop(1, "rgba(255,255,255,0.06)"); ctx.fillStyle = g; ctx.fillRect(fx - 5, y, 10, roofH); }
  if (c === "mx") { ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 1; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x + rand() * w, y + 2); ctx.quadraticCurveTo(x + rand() * w, y + roofH * 0.5, x + rand() * w, y + roofH - 2); ctx.stroke(); } }
  ctx.restore();
  // the front valance with a scalloped edge
  const sc = plain ? w / 8 : w / n;
  for (let i = 0; i < (plain ? 8 : n); i++) {
    const vx = x + i * sc;
    ctx.fillStyle = plain ? mkmC(aw[0], -0.08) : (i % 2 ? aw[1] : aw[0]);
    if (c === "mx") ctx.fillStyle = mkmC(aw[0], -0.08);
    ctx.beginPath(); ctx.moveTo(vx, y + roofH); ctx.lineTo(vx + sc, y + roofH); ctx.lineTo(vx + sc, y + roofH + valH * 0.62);
    ctx.quadraticCurveTo(vx + sc / 2, y + roofH + valH * 1.05, vx, y + roofH + valH * 0.62); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(x, y + roofH + valH * 0.3, w, valH * 0.3);
  ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(x, y + roofH, w, 1.5);
  if (c === "mx") { // ropes tied to the corners
    ctx.strokeStyle = "rgba(240,230,200,0.8)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y + roofH); ctx.lineTo(x - 6, y + roofH + 12); ctx.moveTo(x + w, y + roofH); ctx.lineTo(x + w + 6, y + roofH + 12); ctx.stroke();
  }
}

// A shop in a house's front: the doorway (the shopkeeper stands in it), shop windows, an awning, a sign, a table out front.
function mkmShop(ctx, th, R) {
  const t = MK.tile, rand = mkRand("shop" + th.n + R.z.id), c = R.z.country;
  const F = th.base * t, sx = th.sx * t, sw = th.sw * t, mid = sx + sw / 2;
  const goods = mkmGoods(R, th.trader);
  const kind = th.sub || "shop";
  const sign = th.sign || "#2f6f9a";
  const dw = t * 1.25, dh = t * 1.5;
  const look = th.resort ? "white" : R.S.look;
  // the doorway, open, dark and warm inside, shelves of goods
  ctx.fillStyle = look === "jstone" ? "#cbb48c" : "rgba(40,25,15,0.3)"; ctx.fillRect(mid - dw / 2 - 5, F - dh - 5, dw + 10, dh + 5);
  const g = ctx.createLinearGradient(0, F - dh, 0, F);
  g.addColorStop(0, "#2a1d16"); g.addColorStop(1, "#5a3f2a");
  ctx.fillStyle = kind === "beauty" ? "#dfe9ee" : g; ctx.fillRect(mid - dw / 2, F - dh, dw, dh);
  mkmSpot(ctx, mid, F - dh * 0.75, dw * 0.6, dh * 0.4, "#ffd58a", kind === "beauty" ? 0.1 : 0.35); // the lamp inside
  for (let s = 0; s < 3; s++) {
    const sy = F - dh + dh * (0.28 + s * 0.24);
    ctx.fillStyle = kind === "beauty" ? "#ffffff" : "#7a5232"; ctx.fillRect(mid - dw / 2 + 2, sy, dw - 4, 2.5);
    if (goods.length) for (let i = 0; i < 4; i++) mkDrawItemAt(ctx, goods[(i + s * 4) % goods.length], mid - dw / 2 + 8 + i * (dw - 16) / 3, sy - 6, t * 0.22);
  }
  ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(mid - dw / 2, F - dh, 3, dh); ctx.fillRect(mid - dw / 2, F - dh, dw, 3);
  // the shop windows on both sides, with things inside (a workshop shows its work)
  for (const side of [-1, 1]) {
    const ww = (sw - dw) / 2 - t * 0.32;
    if (ww < t * 0.5) continue;
    const wx = side < 0 ? sx + t * 0.18 : mid + dw / 2 + t * 0.14, wy = F - t * 1.32, wh = t * 0.95;
    ctx.fillStyle = look === "jstone" ? "#cbb48c" : "rgba(30,20,10,0.35)"; ctx.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
    const gg = ctx.createLinearGradient(wx, wy, wx, wy + wh); gg.addColorStop(0, "#3b4a55"); gg.addColorStop(1, "#5a4a3a");
    ctx.fillStyle = kind === "beauty" ? "#e9f1f4" : gg; ctx.fillRect(wx, wy, ww, wh);
    mkmWindowDisplay(ctx, kind, wx, wy, ww, wh, goods, rand, side);
    ctx.fillStyle = "rgba(255,255,255,0.18)"; mkmPoly(ctx, [[wx + ww * 0.1, wy + wh], [wx + ww * 0.45, wy], [wx + ww * 0.6, wy], [wx + ww * 0.25, wy + wh]]); ctx.fill();
    ctx.strokeStyle = "#2b2725"; ctx.lineWidth = 1.5; ctx.strokeRect(wx, wy, ww, wh);
    ctx.fillStyle = mkmMix(R.S.trim, "#000000", 0.1); ctx.fillRect(wx - 3, wy + wh, ww + 6, 4);
  }
  // an awning over the shop, striped in the sign's color
  const ay = F - dh - t * 0.42;
  mkmShopAwning(ctx, sx + 4, ay, sw - 8, t * 0.4, sign, rand);
  // the sign board (the game writes the shop's name on it) with a little picture of the trade
  const bw = Math.min(sw * 0.78, t * 3.6), by = F - t * 2.48, bh = t * 0.4;
  ctx.fillStyle = "rgba(0,0,0,0.25)"; mkRoundRect(ctx, mid - bw / 2 + 2, by + 3, bw, bh, 5); ctx.fill();
  ctx.fillStyle = sign; mkRoundRect(ctx, mid - bw / 2, by, bw, bh, 5); ctx.fill();
  ctx.strokeStyle = mkmMix(sign, "#ffffff", 0.45); ctx.lineWidth = 1.5; mkRoundRect(ctx, mid - bw / 2 + 2.5, by + 2.5, bw - 5, bh - 5, 3.5); ctx.stroke();
  mkmTradeIcon(ctx, kind, mid - bw / 2 + 11, by + bh / 2, 8);
  mkmTradeIcon(ctx, kind, mid + bw / 2 - 11, by + bh / 2, 8);
  mkmWallLamp(ctx, sx + 2, F - dh - 2);
  // the kind of shop shows outside too
  mkmShopOutside(ctx, kind, th, R, F, sx, sw, rand);
  // the table out front with goods
  const tx = th.x * t, tw = th.w * t;
  ctx.fillStyle = "rgba(20,12,30,0.25)"; ctx.fillRect(tx + 6, F + t * 0.78, tw - 2, 6);
  const top = kind === "wood" ? "#c99a62" : kind === "silver" ? "#2f2a3a" : kind === "beauty" ? "#f4f4f0" : kind === "falafel" ? "#c9ced2" : "#a8784a";
  if (kind === "silver") { // a glass case
    ctx.fillStyle = "#4a3f5a"; ctx.fillRect(tx, F + t * 0.32, tw, t * 0.46);
    ctx.fillStyle = "#2f2a3a"; mkmPoly(ctx, [[tx + 2, F - t * 0.32], [tx + tw - 2, F - t * 0.32], [tx + tw, F + t * 0.34], [tx, F + t * 0.34]]); ctx.fill();
  } else {
    ctx.fillStyle = mkmMix(top, "#000000", 0.22); ctx.fillRect(tx, F + t * 0.34, tw, t * 0.44);
    ctx.fillStyle = "rgba(0,0,0,0.2)"; for (let i = 0; i < tw / 9; i++) ctx.fillRect(tx + 3 + i * 9, F + t * 0.34, 1, t * 0.44);
    ctx.fillStyle = top; mkmPoly(ctx, [[tx + 2, F - t * 0.3], [tx + tw - 2, F - t * 0.3], [tx + tw, F + t * 0.35], [tx, F + t * 0.35]]); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fillRect(tx + 2, F - t * 0.3, tw - 4, 1.5);
  }
  if (kind === "falafel") { // hummus, salads in bowls, a stack of pitas, the fryer
    const bowls = ["#e8d6a8", "#d83a2c", "#5f9a3a", "#f2c230", "#8a5a32"];
    for (let i = 0; i < 5; i++) { const bx = tx + 10 + i * (tw - 20) / 4, by2 = F + (i % 2) * 4 - 2; ctx.fillStyle = "#9aa3a8"; mkEllipse(ctx, bx, by2, 8, 4.2); ctx.fill(); ctx.fillStyle = bowls[i]; mkEllipse(ctx, bx, by2 - 0.8, 6.5, 3.2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.3)"; mkEllipse(ctx, bx - 2, by2 - 1.8, 2, 1); ctx.fill(); }
    ctx.fillStyle = "#3a3a3e"; mkRoundRect(ctx, tx + tw - 22, F - t * 0.62, 20, 14, 3); ctx.fill(); ctx.fillStyle = "#c98a2a"; mkEllipse(ctx, tx + tw - 12, F - t * 0.62 + 3, 8, 2.5); ctx.fill();
  } else if (kind === "silver") {
    for (let i = 0; i < 5; i++) if (goods.length) mkDrawItemAt(ctx, goods[i % goods.length], tx + 8 + i * (tw - 16) / 4, F - t * 0.02, t * 0.3);
    ctx.fillStyle = "rgba(200,230,255,0.2)"; ctx.fillRect(tx, F - t * 0.32, tw, t * 0.66);
    ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 1; ctx.strokeRect(tx, F - t * 0.32, tw, t * 0.66);
  } else if (goods.length) {
    const n = Math.max(2, Math.floor(tw / (t * 0.72)));
    const s = Math.min(t * 0.75, (tw - 6) / n);
    for (let i = 0; i < n; i++) mkmContainer(ctx, goods[(i + 1) % goods.length], tx + 3 + s * (i + 0.5) + (tw - 6 - s * n) / 2, F + t * 0.3, s, rand, false);
  }
}

// What a shop window shows.
function mkmWindowDisplay(ctx, kind, x, y, w, h, goods, rand, side) {
  const t = MK.tile;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  if (kind === "tailor" && side < 0) { // a mannequin in a dress
    const mx = x + w / 2;
    ctx.fillStyle = "#e9d8c4"; mkEllipse(ctx, mx, y + h * 0.18, 3.5, 4); ctx.fill();
    ctx.fillStyle = "#b8325a"; mkmPoly(ctx, [[mx - 6, y + h * 0.26], [mx + 6, y + h * 0.26], [mx + 10, y + h * 0.8], [mx - 10, y + h * 0.8]]); ctx.fill();
    ctx.fillStyle = "#f2c14e"; ctx.fillRect(mx - 6, y + h * 0.42, 12, 2);
    ctx.fillStyle = "#6a5a4a"; ctx.fillRect(mx - 0.8, y + h * 0.8, 1.6, h * 0.2);
  } else if (kind === "tailor") { // a sewing machine and bolts of fabric
    for (let i = 0; i < 4; i++) { ctx.fillStyle = ["#3a6ea5", "#c0392b", "#e9c46a", "#2a9d8f"][i]; ctx.fillRect(x + 3 + i * 6, y + h * 0.15, 5, h * 0.55); }
    ctx.fillStyle = "#1f1f22"; ctx.fillRect(x + w * 0.45, y + h * 0.55, w * 0.45, 5); ctx.fillRect(x + w * 0.45, y + h * 0.3, 5, h * 0.3); ctx.fillRect(x + w * 0.45, y + h * 0.3, w * 0.4, 5);
    ctx.fillStyle = "#d9b44a"; ctx.fillRect(x + w * 0.6, y + h * 0.32, 6, 1.5);
  } else if (kind === "wood") { // tools on a pegboard, a half-made chair
    ctx.fillStyle = "#c9a57a"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(0,0,0,0.25)"; for (let i = 0; i < w / 5; i++) for (let j = 0; j < h / 5; j++) ctx.fillRect(x + 2 + i * 5, y + 2 + j * 5, 1, 1);
    ctx.strokeStyle = "#5a3a20"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 5, y + 6); ctx.lineTo(x + 5, y + 20); ctx.moveTo(x + 12, y + 5); ctx.lineTo(x + 18, y + 18); ctx.stroke();
    ctx.fillStyle = "#9aa3a8"; ctx.fillRect(x + 22, y + 6, 10, 4); ctx.fillStyle = "#7a4a2a"; ctx.fillRect(x + 25, y + 10, 3, 10);
    ctx.fillStyle = "#b07a44"; ctx.fillRect(x + w * 0.55, y + h * 0.5, w * 0.35, 3); ctx.fillRect(x + w * 0.57, y + h * 0.5, 2.5, h * 0.45); ctx.fillRect(x + w * 0.85, y + h * 0.5, 2.5, h * 0.45); ctx.fillRect(x + w * 0.85, y + h * 0.15, 2.5, h * 0.37);
  } else if (kind === "silver") { // the jeweler's bench with its lamp
    ctx.fillStyle = "#5a4030"; ctx.fillRect(x, y + h * 0.6, w, h * 0.4);
    ctx.strokeStyle = "#2b2b2b"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + w * 0.2, y + h * 0.6); ctx.lineTo(x + w * 0.3, y + h * 0.2); ctx.lineTo(x + w * 0.5, y + h * 0.25); ctx.stroke();
    ctx.fillStyle = "#3a6a5a"; mkmPoly(ctx, [[x + w * 0.44, y + h * 0.22], [x + w * 0.58, y + h * 0.22], [x + w * 0.62, y + h * 0.36], [x + w * 0.4, y + h * 0.36]]); ctx.fill();
    mkmSpot(ctx, x + w * 0.51, y + h * 0.55, w * 0.35, h * 0.2, "#fff2b0", 0.6);
    ctx.fillStyle = "#c9cdd2"; for (let i = 0; i < 4; i++) { ctx.fillRect(x + w * 0.6 + i * 4, y + h * 0.65, 1.5, 6); }
  } else if (kind === "pets") { // a fish tank and a bird cage
    if (side < 0) {
      ctx.fillStyle = "#5fb8d0"; ctx.fillRect(x + 3, y + h * 0.35, w - 6, h * 0.5); ctx.fillStyle = "#3f8f5a"; ctx.fillRect(x + 6, y + h * 0.6, 2, h * 0.25); ctx.fillRect(x + w - 9, y + h * 0.55, 2, h * 0.3);
      ctx.fillStyle = "#f28c28"; mkEllipse(ctx, x + w * 0.4, y + h * 0.55, 3, 1.8); ctx.fill(); mkEllipse(ctx, x + w * 0.65, y + h * 0.68, 2.5, 1.5); ctx.fill();
    } else {
      ctx.strokeStyle = "#d9c27a"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.4, 9, Math.PI, 0); ctx.lineTo(x + w / 2 + 9, y + h * 0.85); ctx.lineTo(x + w / 2 - 9, y + h * 0.85); ctx.closePath(); ctx.stroke();
      for (let i = -6; i <= 6; i += 3) { ctx.beginPath(); ctx.moveTo(x + w / 2 + i, y + h * 0.4 - Math.sqrt(81 - i * i)); ctx.lineTo(x + w / 2 + i, y + h * 0.85); ctx.stroke(); }
      ctx.fillStyle = "#5bc0eb"; mkEllipse(ctx, x + w / 2, y + h * 0.6, 3, 2.6); ctx.fill(); ctx.fillStyle = "#f2c14e"; mkEllipse(ctx, x + w / 2 + 2.5, y + h * 0.56, 1.3, 1); ctx.fill();
    }
  } else if (kind === "beauty") { // white shelves of jars, a blue sea picture
    if (side < 0) { ctx.fillStyle = "#3fb5c8"; ctx.fillRect(x + 4, y + 4, w - 8, h * 0.45); ctx.fillStyle = "#d9b9a0"; ctx.fillRect(x + 4, y + 4, w - 8, h * 0.12); ctx.fillStyle = "#f4f2ea"; ctx.fillRect(x + 4, y + 4 + h * 0.36, w - 8, 3); }
    for (let i = 0; i < 4; i++) { ctx.fillStyle = ["#3a3330", "#f4f2ea", "#7ab8c8", "#e0c8b0"][i]; mkRoundRect(ctx, x + 5 + i * (w - 10) / 4, y + h * 0.65, (w - 10) / 4 - 3, h * 0.25, 2); ctx.fill(); }
  } else {
    // goods on two little shelves
    for (let s = 0; s < 2; s++) {
      const sy = y + h * (0.5 + s * 0.42);
      ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.fillRect(x + 2, sy, w - 4, 1.5);
      if (goods.length) for (let i = 0; i < Math.max(1, Math.floor(w / (t * 0.3))); i++) mkDrawItemAt(ctx, goods[(i + s * 2 + (side > 0 ? 5 : 0)) % goods.length], x + 8 + i * t * 0.3, sy - t * 0.12, t * 0.26);
    }
  }
  ctx.restore();
}

// A small picture of the trade on a sign board (drawn in light lines).
function mkmTradeIcon(ctx, kind, x, y, r) {
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = "rgba(255,250,235,0.9)"; ctx.fillStyle = "rgba(255,250,235,0.9)"; ctx.lineWidth = 1.4;
  if (kind === "wood") { ctx.beginPath(); ctx.moveTo(-r * 0.7, r * 0.6); ctx.lineTo(r * 0.5, -r * 0.6); ctx.stroke(); ctx.fillRect(r * 0.2, -r * 0.8, r * 0.6, r * 0.4); }
  else if (kind === "tailor") { ctx.beginPath(); ctx.arc(-r * 0.3, r * 0.3, r * 0.3, 0, 7); ctx.moveTo(r * 0.5, r * 0.6); ctx.arc(r * 0.3, r * 0.3, r * 0.3, 0, 7); ctx.moveTo(-r * 0.1, r * 0.1); ctx.lineTo(r * 0.6, -r * 0.7); ctx.moveTo(r * 0.1, r * 0.1); ctx.lineTo(-r * 0.6, -r * 0.7); ctx.stroke(); }
  else if (kind === "silver") { ctx.beginPath(); ctx.arc(0, r * 0.15, r * 0.5, 0, 7); ctx.stroke(); mkmPoly(ctx, [[0, -r * 0.85], [r * 0.3, -r * 0.45], [0, -r * 0.3], [-r * 0.3, -r * 0.45]]); ctx.fill(); }
  else if (kind === "pets") { mkEllipse(ctx, 0, r * 0.3, r * 0.4, r * 0.32); ctx.fill(); for (const [px, py] of [[-r * 0.5, -r * 0.2], [-r * 0.17, -r * 0.55], [r * 0.17, -r * 0.55], [r * 0.5, -r * 0.2]]) { mkEllipse(ctx, px, py, r * 0.15, r * 0.18); ctx.fill(); } }
  else if (kind === "fabric") { ctx.beginPath(); ctx.arc(0, 0, r * 0.6, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * 0.6, 0); ctx.quadraticCurveTo(0, r * 0.9, r * 0.8, r * 0.5); ctx.stroke(); }
  else if (kind === "falafel") { ctx.beginPath(); ctx.arc(0, 0, r * 0.65, 0.3, Math.PI - 0.3); ctx.closePath(); ctx.stroke(); for (let i = -1; i <= 1; i++) { mkEllipse(ctx, i * r * 0.3, -r * 0.05, r * 0.16, r * 0.16); ctx.fill(); } }
  else if (kind === "grocer") { ctx.strokeRect(-r * 0.6, -r * 0.2, r * 1.2, r * 0.8); mkEllipse(ctx, -r * 0.25, -r * 0.35, r * 0.25, r * 0.25); ctx.fill(); mkEllipse(ctx, r * 0.25, -r * 0.4, r * 0.25, r * 0.25); ctx.fill(); }
  else if (kind === "junk") { ctx.beginPath(); ctx.moveTo(-r * 0.6, r * 0.7); ctx.lineTo(-r * 0.6, -r * 0.7); ctx.lineTo(r * 0.3, -r * 0.7); ctx.moveTo(-r * 0.6, 0); ctx.lineTo(r * 0.6, 0); ctx.lineTo(r * 0.6, r * 0.7); ctx.stroke(); }
  else if (kind === "beauty" || kind === "kiosk") { mkEllipse(ctx, 0, 0, r * 0.55, r * 0.7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * 0.4, 0); ctx.quadraticCurveTo(0, -r * 0.3, r * 0.4, 0); ctx.stroke(); }
  else if (kind === "bakery") { ctx.beginPath(); ctx.ellipse(0, 0, r * 0.75, r * 0.4, 0, 0, 7); ctx.stroke(); for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * r * 0.3 - 2, -r * 0.2); ctx.lineTo(i * r * 0.3 + 2, r * 0.2); ctx.stroke(); } }
  else if (kind === "books") { ctx.strokeRect(-r * 0.6, -r * 0.5, r * 0.5, r); ctx.strokeRect(-r * 0.05, -r * 0.5, r * 0.55, r); }
  else { mkmStar(ctx, 0, 0, r * 0.7, "rgba(255,250,235,0.9)"); }
  ctx.restore();
}

// A small awning over a shop: a slanted strip with stripes and a scalloped edge.
function mkmShopAwning(ctx, x, y, w, h, col, rand) {
  ctx.fillStyle = "rgba(20,10,10,0.28)"; ctx.fillRect(x + 4, y + h, w - 8, 6);
  const n = Math.max(4, Math.round(w / 12));
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = i % 2 ? "#f6efe0" : col;
    mkmPoly(ctx, [[x + i * w / n + 3, y], [x + (i + 1) * w / n + 3, y], [x + (i + 1) * w / n, y + h], [x + i * w / n, y + h]]); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + i * w / n, y + h); ctx.lineTo(x + (i + 1) * w / n, y + h); ctx.quadraticCurveTo(x + (i + 0.5) * w / n, y + h + 6, x + i * w / n, y + h); ctx.fill();
  }
  mkmVGrad(ctx, x, y, w, h, [[0, "rgba(255,255,255,0.25)"], [1, "rgba(0,0,0,0.12)"]]);
}

// Outside a shop: the things of its trade (planks and sawdust, bolts of cloth, bags of pet food, chairs…).
function mkmShopOutside(ctx, kind, th, R, F, sx, sw, rand) {
  const t = MK.tile;
  const left = sx + t * 0.15, right = sx + sw - t * 0.15;
  if (kind === "wood") {
    for (let i = 0; i < 4; i++) { ctx.fillStyle = mkmVary("#c99a62", rand, 0.1); ctx.save(); ctx.translate(right - 4 - i * 5, F); ctx.rotate(-0.12); ctx.fillRect(-2.5, -t * 1.3, 5, t * 1.3); ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(1.5, -t * 1.3, 1, t * 1.3); ctx.restore(); }
    for (let i = 0; i < 40; i++) { ctx.fillStyle = rand() < 0.5 ? "rgba(220,180,120,0.75)" : "rgba(200,160,100,0.6)"; ctx.fillRect(sx + rand() * sw, F + rand() * t * 0.95, 1.6, 1.1); }
  } else if (kind === "fabric") {
    for (let i = 0; i < 4; i++) { const col = ["#c0392b", "#3a6ea5", "#e9c46a", "#7b3fa0"][i]; ctx.fillStyle = col; ctx.save(); ctx.translate(left + 3 + i * 5, F); ctx.rotate(0.1); mkRoundRect(ctx, -2.5, -t * 1.05, 5.5, t * 1.05, 2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(-2.5, -t * 1.05, 1.5, t * 1.05); ctx.restore(); }
  } else if (kind === "pets") {
    for (let i = 0; i < 3; i++) { ctx.fillStyle = ["#e76f51", "#2a9d8f", "#e9c46a"][i]; mkRoundRect(ctx, right - 12 - (i % 2) * 2, F - 10 - i * 10, 12, 11, 2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.fillRect(right - 9 - (i % 2) * 2, F - 6 - i * 10, 6, 2); }
  } else if (kind === "junk") {
    ctx.strokeStyle = "#5a3a20"; ctx.lineWidth = 2.2; // a chair and an old lamp by the door
    ctx.beginPath(); ctx.moveTo(right - 18, F); ctx.lineTo(right - 18, F - 22); ctx.moveTo(right - 6, F); ctx.lineTo(right - 6, F - 12); ctx.moveTo(right - 18, F - 12); ctx.lineTo(right - 4, F - 12); ctx.stroke();
    ctx.fillStyle = "#2f2a26"; ctx.fillRect(left + 4, F - 26, 2, 26); ctx.fillStyle = "#e9c46a"; mkmPoly(ctx, [[left - 1, F - 26], [left + 11, F - 26], [left + 8, F - 34], [left + 2, F - 34]]); ctx.fill();
  } else if (kind === "grocer") {
    for (let i = 0; i < 3; i++) for (let j = 0; j <= i; j++) { ctx.fillStyle = "#9fd3e8"; mkRoundRect(ctx, right - 16 + j * 6 - i * 3, F - 8 - (2 - i) * 9, 5.5, 9, 2); ctx.fill(); ctx.fillStyle = "#2f6f9a"; ctx.fillRect(right - 16 + j * 6 - i * 3, F - 4 - (2 - i) * 9, 5.5, 2); }
    ctx.fillStyle = "#efe9dc"; ctx.fillRect(left, F - 18, 12, 18); ctx.fillStyle = "#555"; for (let i = 0; i < 4; i++) ctx.fillRect(left + 2, F - 15 + i * 4, 8, 1);
  } else if (kind === "tailor") {
    ctx.strokeStyle = "#555"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(right - 18, F); ctx.lineTo(right - 18, F - 30); ctx.lineTo(right, F - 30); ctx.lineTo(right, F); ctx.stroke();
    for (let i = 0; i < 3; i++) { ctx.fillStyle = ["#e9c46a", "#264653", "#e76f51"][i]; mkmPoly(ctx, [[right - 16 + i * 6, F - 29], [right - 11 + i * 6, F - 29], [right - 10 + i * 6, F - 14], [right - 17 + i * 6, F - 14]]); ctx.fill(); }
  } else if (kind === "kiosk") {
    for (let i = 0; i < 2; i++) { ctx.strokeStyle = ["#f25c54", "#4ea8de"][i]; ctx.lineWidth = 4; mkEllipse(ctx, left + 8 + i * 6, F - 24 + i * 10, 7, 7); ctx.stroke(); }
  } else if (kind === "beauty") {
    ctx.fillStyle = "#2f8fa8"; mkRoundRect(ctx, right - 16, F - 30, 14, 26, 3); ctx.fill(); ctx.fillStyle = "#fff"; ctx.fillRect(right - 13, F - 24, 8, 2); ctx.fillRect(right - 13, F - 20, 6, 1.5);
  }
}

// A kiosk or hut with a serving window (beach kiosks, the nature shops).
function mkmKiosk(ctx, th, R) {
  const t = MK.tile, rand = mkRand("kiosk" + th.n + R.z.id), c = R.z.country;
  const x = th.x * t, w = th.w * t, y = th.y * t, B = (th.y + th.h) * t;
  const person = mkPersonById(th.trader);
  const aw = (person && person.awning) || ["#2f88c4", "#f6efe0"];
  const goods = mkmGoods(R, th.trader);
  const look = th.look || c;
  const wallCol = look === "mx" ? (th.alt ? "#3a86c8" : "#f2c14e") : look === "us" ? (th.alt ? "#3c7f7a" : "#c9b48c") : look === "de" ? "#f4f2ec" : look === "adobe" ? "#c98f62" : look === "cabin" ? "#8a5a36" : look === "forest" ? "#7a5a3a" : "#f4f1ea";
  const faceH = t * 1.55, top = B - faceH;
  ctx.fillStyle = "rgba(20,12,30,0.25)"; ctx.fillRect(x + w, top + 6, t * 0.35, faceH - 2);
  // the roof
  if (look === "mx" || look === "adobe") { // a thatched palm roof (palapa)
    ctx.fillStyle = "#b88a4a"; mkmPoly(ctx, [[x - 10, top + 8], [x + w * 0.5, y - t * 0.15], [x + w + 10, top + 8]]); ctx.fill();
    ctx.strokeStyle = "rgba(90,60,20,0.5)"; ctx.lineWidth = 1; for (let i = 0; i < 40; i++) { const px = x - 8 + rand() * (w + 16); ctx.beginPath(); ctx.moveTo(px, top + 7); ctx.lineTo(px + (x + w / 2 - px) * 0.35, top + 7 - (top - y) * 0.5); ctx.stroke(); }
    ctx.fillStyle = "#d8b070"; for (let px = x - 10; px < x + w + 10; px += 4) { ctx.fillRect(px, top + 5, 2.5, 6 + rand() * 4); }
  } else {
    ctx.fillStyle = look === "cabin" || look === "forest" ? "#4a3a2a" : look === "de" ? "#c0392b" : mkmMix(aw[0], "#000000", 0.1);
    ctx.fillRect(x - 6, y - t * 0.05, w + 12, top - y + t * 0.05 + 6);
    if (look === "cabin" || look === "forest") { ctx.fillStyle = "rgba(255,255,255,0.12)"; for (let px = x - 6; px < x + w + 6; px += 7) ctx.fillRect(px, y - t * 0.05, 1.2, top - y + 6); }
    else if (look === "de") { ctx.fillStyle = "#f4f2ec"; for (let px = x - 6; px < x + w + 6; px += 14) ctx.fillRect(px, y - t * 0.05, 7, top - y + 6); }
    ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(x - 6, y - t * 0.05, w + 12, 2);
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(x - 6, top + 4, w + 12, 3);
    // a sign on the roof: an ice cream, a fish, a coffee cup…
    const sx = x + w / 2;
    ctx.fillStyle = "#fff8ea"; mkEllipse(ctx, sx, y + (top - y) * 0.35, 11, 9); ctx.fill(); ctx.strokeStyle = aw[0]; ctx.lineWidth = 2; ctx.stroke();
    if (goods[0]) mkDrawItemAt(ctx, goods[0], sx, y + (top - y) * 0.35, 15);
  }
  // the walls
  mkmWallFace(ctx, x, top + 6, w, faceH - 6, wallCol, look === "cabin" || look === "forest" ? "wood" : "white", rand);
  if (look === "il") { ctx.fillStyle = "#2f88c4"; ctx.fillRect(x, B - 8, w, 8); }
  // the serving window, with goods on shelves and the counter
  const wx = x + t * 0.35, ww = w - t * 0.7, wy = B - t * 1.2, wh = t * 0.62;
  ctx.fillStyle = "#3a2a20"; ctx.fillRect(wx, wy, ww, wh);
  mkmSpot(ctx, wx + ww / 2, wy + wh * 0.3, ww * 0.5, wh * 0.6, "#ffd58a", 0.3);
  ctx.fillStyle = "#6a4a30"; ctx.fillRect(wx + 2, wy + wh * 0.42, ww - 4, 2);
  if (goods.length) for (let i = 0; i < 5; i++) { if (Math.abs(i - 2) < 1) continue; mkDrawItemAt(ctx, goods[(i + 1) % goods.length], wx + 7 + i * (ww - 14) / 4, wy + wh * 0.3, t * 0.22); }
  mkmShopAwning(ctx, wx - 6, wy - t * 0.26, ww + 12, t * 0.25, aw[0], rand);
  ctx.fillStyle = mkmMix(wallCol, "#000000", 0.25); ctx.fillRect(wx - 5, wy + wh, ww + 10, 5);
  ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.fillRect(wx - 5, wy + wh, ww + 10, 1.2);
  if (goods.length) for (let i = 0; i < 4; i++) mkDrawItemAt(ctx, goods[(i + 3) % goods.length], wx + 6 + i * (ww - 12) / 3, wy + wh - 3, t * 0.26);
  // a menu board by the side
  ctx.fillStyle = "#2b2b2b"; mkRoundRect(ctx, x + w - 12, B - t * 0.95, 10, 16, 1.5); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.7)"; for (let i = 0; i < 4; i++) ctx.fillRect(x + w - 10, B - t * 0.95 + 3 + i * 3.2, 6, 1);
}

// A cart on wheels with a sun umbrella (the ka'ak man, a hot-dog cart, elotes, a döner stand).
function mkmCart(ctx, th, R) {
  const t = MK.tile, rand = mkRand("cart" + th.n), c = R.z.country;
  const x = th.x * t, y = th.y * t, w = th.w * t;
  const goods = mkmGoods(R, th.trader);
  const body = th.look === "kaak" ? "#8a5a32" : c === "us" ? "#c9cdd2" : c === "de" ? "#c0392b" : "#3a86c8";
  // shadow
  ctx.fillStyle = "rgba(20,12,30,0.28)"; mkEllipse(ctx, x + w / 2 + 8, y + t * 0.86, w * 0.55, t * 0.16); ctx.fill();
  // the umbrella pole
  ctx.fillStyle = "#6a6a6a"; ctx.fillRect(x + w * 0.5 - 1.2, y - t * 1.85, 2.4, t * 1.6);
  // the body: front face and top
  const top = y - t * 0.42, front = y + t * 0.22;
  ctx.fillStyle = mkmMix(body, "#000000", 0.18); ctx.fillRect(x + 2, front, w - 4, t * 0.5);
  if (c === "us") { ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.fillRect(x + 2, front + 3, w - 4, 2); ctx.fillStyle = "#c0392b"; ctx.fillRect(x + 2, front + t * 0.3, w - 4, 4); }
  else { ctx.fillStyle = "rgba(0,0,0,0.18)"; for (let i = 0; i < w / 8; i++) ctx.fillRect(x + 4 + i * 8, front, 1, t * 0.5); }
  ctx.fillStyle = body; mkmPoly(ctx, [[x + 4, top], [x + w - 4, top], [x + w - 2, front], [x + 2, front]]); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.fillRect(x + 4, top, w - 8, 2);
  // wheels
  for (const wx of [x + 10, x + w - 10]) {
    ctx.fillStyle = "#2b2b2b"; mkEllipse(ctx, wx, y + t * 0.72, 7, 8); ctx.fill();
    ctx.fillStyle = "#8a8a8a"; mkEllipse(ctx, wx, y + t * 0.72, 3.5, 4); ctx.fill();
    ctx.strokeStyle = "#555"; ctx.lineWidth = 0.8; for (let a = 0; a < 6; a++) { ctx.beginPath(); ctx.moveTo(wx, y + t * 0.72); ctx.lineTo(wx + Math.cos(a) * 6.5, y + t * 0.72 + Math.sin(a) * 7.5); ctx.stroke(); }
  }
  // what's on it
  if (th.look === "kaak") { // a glass box with ka'ak rings, a pole of rings, eggs and za'atar in paper
    ctx.fillStyle = "rgba(220,240,250,0.5)"; ctx.fillRect(x + 8, top - t * 0.45, w - 16, t * 0.45);
    ctx.strokeStyle = "#5a3a20"; ctx.lineWidth = 1.5; ctx.strokeRect(x + 8, top - t * 0.45, w - 16, t * 0.45);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { ctx.strokeStyle = "#c98a3a"; ctx.lineWidth = 3; mkEllipse(ctx, x + 18 + i * (w - 36) / 3, top - t * 0.12 - j * 9, 7, 4.5); ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,0.6)"; for (let k = 0; k < 5; k++) ctx.fillRect(x + 13 + i * (w - 36) / 3 + k * 2.4, top - t * 0.15 - j * 9 + (k % 2), 1, 1); }
    for (let i = 0; i < 3; i++) { ctx.fillStyle = "#f6efe0"; mkEllipse(ctx, x + 12 + i * 7, top + 6, 3, 3.8); ctx.fill(); }
  } else if (goods.length) {
    for (let i = 0; i < 3; i++) mkDrawItemAt(ctx, goods[i % goods.length], x + 14 + i * (w - 28) / 2, top + 2, t * 0.36);
  }
}

// The ticket booth at the Dead Sea gate.
function mkmBooth(ctx, th, R) {
  const t = MK.tile, x = th.x * t, w = th.w * t, y = th.y * t, B = (th.y + th.h) * t;
  const faceH = t * 1.45, top = B - faceH;
  ctx.fillStyle = "rgba(20,12,30,0.25)"; ctx.fillRect(x + w, top + 8, t * 0.4, faceH - 4);
  ctx.fillStyle = "#2f8fa8"; ctx.fillRect(x - 5, y + 2, w + 10, top - y + 6);
  ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(x - 5, y + 2, w + 10, 2.5);
  ctx.fillStyle = "#f4f1ea"; ctx.fillRect(x - 5, y + (top - y) * 0.55, w + 10, 4);
  mkmWallFace(ctx, x, top + 8, w, faceH - 8, "#f3eee4", "white", mkRand("booth"));
  ctx.fillStyle = "#2f8fa8"; ctx.fillRect(x, B - 7, w, 7);
  const wx = x + t * 0.5, ww = w - t * 1.0, wy = B - t * 1.15, wh = t * 0.6;
  ctx.fillStyle = "#3a3a42"; ctx.fillRect(wx, wy, ww, wh);
  mkmSpot(ctx, wx + ww / 2, wy + wh * 0.3, ww * 0.5, wh * 0.6, "#fff0c0", 0.3);
  ctx.fillStyle = "rgba(200,230,255,0.22)"; ctx.fillRect(wx, wy, ww, wh * 0.55);
  ctx.fillStyle = "#cfd6da"; ctx.fillRect(wx - 4, wy + wh, ww + 8, 5);
  // a ticket roll and a sign with a sun and a wave
  ctx.fillStyle = "#f2c230"; mkEllipse(ctx, x + w / 2, y + (top - y) * 0.3, 7, 6); ctx.fill();
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + w / 2 - 12, y + (top - y) * 0.3 + 7); ctx.quadraticCurveTo(x + w / 2 - 6, y + (top - y) * 0.3 + 3, x + w / 2, y + (top - y) * 0.3 + 7); ctx.quadraticCurveTo(x + w / 2 + 6, y + (top - y) * 0.3 + 11, x + w / 2 + 12, y + (top - y) * 0.3 + 7); ctx.stroke();
  ctx.fillStyle = "#f25c54"; mkRoundRect(ctx, wx + ww - 14, wy + wh - 6, 12, 5, 1.5); ctx.fill();
}

// A shop built into the Old City wall: a big arch, carpets and lamps hanging, a table of goods.
function mkmNiche(ctx, th, R) {
  const t = MK.tile, rand = mkRand("niche" + th.n), x = th.x * t, w = th.w * t, F = (th.y + 1) * t;
  const goods = mkmGoods(R, th.trader);
  const aw = (mkPersonById(th.trader) || {}).awning || ["#8a3a2a", "#f0e2c0"];
  const ax = x + t * 0.6, aww = w - t * 1.2, ah = t * 2.15, ay = F - ah;
  // the arch: a recess into the thick wall
  const arch = (ox, oy, ow, oh) => { ctx.beginPath(); ctx.moveTo(ox, oy + oh); ctx.lineTo(ox, oy + ow * 0.5); ctx.quadraticCurveTo(ox, oy, ox + ow / 2, oy - ow * 0.08); ctx.quadraticCurveTo(ox + ow, oy, ox + ow, oy + ow * 0.5); ctx.lineTo(ox + ow, oy + oh); ctx.closePath(); };
  arch(ax - 7, ay - 7, aww + 14, ah + 7); ctx.fillStyle = "#cdb487"; ctx.fill();
  ctx.strokeStyle = "rgba(90,70,40,0.4)"; ctx.lineWidth = 1; ctx.stroke();
  for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; ctx.beginPath(); ctx.moveTo(ax + aww / 2 + Math.cos(a) * aww * 0.5, ay + aww * 0.5 + Math.sin(a) * aww * 0.55); ctx.lineTo(ax + aww / 2 + Math.cos(a) * (aww * 0.5 + 7), ay + aww * 0.5 + Math.sin(a) * (aww * 0.55 + 7)); ctx.stroke(); }
  arch(ax, ay, aww, ah);
  const g = ctx.createLinearGradient(0, ay, 0, F); g.addColorStop(0, "#1e1510"); g.addColorStop(1, "#4a3424");
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); arch(ax, ay, aww, ah); ctx.clip();
  mkmSpot(ctx, ax + aww / 2, ay + ah * 0.35, aww * 0.5, ah * 0.35, "#ffcf7a", 0.35);
  // carpets and scarves on the side walls, lamps from the top
  for (let i = 0; i < 3; i++) {
    const cx = ax + 4 + i * 9, col = [aw[0], "#3a5a8a", "#b8862b"][i];
    ctx.fillStyle = col; ctx.fillRect(cx, ay + aww * 0.45, 8, ah * 0.62);
    ctx.fillStyle = "rgba(255,255,255,0.35)"; for (let k = 0; k < 6; k++) ctx.fillRect(cx + 2, ay + aww * 0.5 + k * 9, 4, 2);
  }
  for (let i = 0; i < 3; i++) { const cx = ax + aww - 12 - i * 9; ctx.fillStyle = ["#2a9d8f", "#e76f51", "#e9c46a"][i]; mkmPoly(ctx, [[cx, ay + aww * 0.45], [cx + 8, ay + aww * 0.45], [cx + 10, ay + ah * 0.95], [cx - 2, ay + ah * 0.95]]); ctx.fill(); }
  for (let i = 0; i < 3; i++) { const lx = ax + aww * (0.3 + i * 0.2); ctx.strokeStyle = "#3a2a1a"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(lx, ay); ctx.lineTo(lx, ay + 12 + i * 4); ctx.stroke(); mkmLantern(ctx, lx, ay + 12 + i * 4, 5, ["#d9a92e", "#c0392b", "#2a9d8f"][i]); }
  ctx.restore();
  // the table in front
  const tx = x + t * 0.5, tw = w - t;
  ctx.fillStyle = "rgba(20,12,30,0.25)"; ctx.fillRect(tx + 6, F - 2, tw - 2, 5);
  ctx.fillStyle = "#6a4426"; ctx.fillRect(tx, F - t * 0.5, tw, t * 0.44);
  ctx.fillStyle = aw[0]; ctx.fillRect(tx, F - t * 0.5, tw, t * 0.2);
  ctx.fillStyle = mkmMix(aw[0], "#ffffff", 0.4); for (let i = 0; i < tw / 8; i++) mkmPoly(ctx, [[tx + i * 8, F - t * 0.3], [tx + i * 8 + 8, F - t * 0.3], [tx + i * 8 + 4, F - t * 0.22]]), ctx.fill();
  ctx.fillStyle = "#8a5a32"; mkmPoly(ctx, [[tx + 2, F - t * 1.1], [tx + tw - 2, F - t * 1.1], [tx + tw, F - t * 0.5], [tx, F - t * 0.5]]); ctx.fill();
  if (goods.length) {
    const n = Math.floor(tw / (t * 0.7)), s = (tw - 6) / n;
    for (let i = 0; i < n; i++) mkmContainer(ctx, goods[(i + 2) % goods.length], tx + 3 + s * (i + 0.5), F - t * 0.55, s * 0.95, rand, false);
  }
}

// A hanging lantern (Old City, souk).
function mkmLantern(ctx, x, y, r, col) {
  ctx.fillStyle = "#3a2a1a"; ctx.fillRect(x - r * 0.4, y - 1, r * 0.8, 2);
  ctx.fillStyle = col; mkmPoly(ctx, [[x - r * 0.6, y + 1], [x + r * 0.6, y + 1], [x + r, y + r * 1.2], [x + r * 0.5, y + r * 2.2], [x - r * 0.5, y + r * 2.2], [x - r, y + r * 1.2]]); ctx.fill();
  ctx.fillStyle = "rgba(255,240,200,0.6)"; mkEllipse(ctx, x, y + r * 1.2, r * 0.4, r * 0.6); ctx.fill();
  ctx.fillStyle = "#3a2a1a"; ctx.fillRect(x - r * 0.5, y + r * 2.2, r, 1.5);
}

// ---------- Drawing: trees ----------

// A tree's leafy top: overlapping clumps, each dark at the bottom right and lit at the top left, with little leaves.
function mkmCanopy(ctx, cx, cy, rx, ry, cols, rand, o = {}) {
  const n = o.n || 12, clumps = [];
  for (let i = 0; i < n; i++) {
    const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * 0.78;
    const r = (o.cr || 0.45) * Math.min(rx, ry * 1.25) * (0.7 + rand() * 0.45);
    clumps.push([cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, r]);
  }
  clumps.sort((a, b) => a[1] - b[1]);
  ctx.fillStyle = "rgba(20,30,15,0.35)";
  for (const [x, y, r] of clumps) { mkEllipse(ctx, x + r * 0.12, y + r * 0.22, r * 1.06, r * (o.flat || 0.92)); ctx.fill(); }
  for (const [x, y, r] of clumps) {
    ctx.fillStyle = cols[0]; mkEllipse(ctx, x, y, r, r * (o.flat || 0.9)); ctx.fill();
    ctx.fillStyle = cols[1]; mkEllipse(ctx, x - r * 0.14, y - r * 0.14, r * 0.8, r * 0.72 * (o.flat || 0.9) / 0.9); ctx.fill();
    ctx.fillStyle = cols[2]; mkEllipse(ctx, x - r * 0.34, y - r * 0.36, r * 0.42, r * 0.32); ctx.fill();
    // little leaves (or needles, or blossoms)
    for (let k = 0; k < r * 0.9; k++) {
      const a = rand() * Math.PI * 2, d = rand() * r * 0.85, lx = x + Math.cos(a) * d, ly = y + Math.sin(a) * d * 0.85;
      const lit = Math.cos(a + 2.4) > 0;
      if (o.needles) { ctx.strokeStyle = lit ? cols[2] : cols[0]; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + Math.cos(a) * 3.5, ly + Math.sin(a) * 2); ctx.stroke(); }
      else { ctx.fillStyle = lit ? (o.leafLight || cols[2]) : cols[0]; mkEllipse(ctx, lx, ly, o.leaf || 1.7, (o.leaf || 1.7) * 0.65, a); ctx.fill(); }
    }
  }
  if (o.dots) for (let k = 0; k < o.dots.n; k++) { const [x, y, r] = clumps[Math.floor(rand() * clumps.length)]; ctx.fillStyle = o.dots.c[Math.floor(rand() * o.dots.c.length)]; mkEllipse(ctx, x + (rand() - 0.5) * r * 1.4, y + (rand() - 0.5) * r * 1.1, o.dots.r, o.dots.r); ctx.fill(); }
}

// A tree trunk: a tapering curved shape with bark lines (lean = how far its top leans sideways).
function mkmTrunk(ctx, x, y, h, w0, w1, lean, col, rand, gnarled) {
  const tx = x + lean, ty = y - h;
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(x - w0 * (gnarled ? 1.6 : 1.15), y);
  ctx.quadraticCurveTo(x - w0 * 0.8 + lean * 0.2, y - h * 0.5, tx - w1, ty);
  ctx.lineTo(tx + w1, ty);
  ctx.quadraticCurveTo(x + w0 * 0.9 + lean * 0.5, y - h * 0.45, x + w0 * (gnarled ? 1.7 : 1.2), y);
  ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip();
  const g = ctx.createLinearGradient(x - w0, 0, x + w0, 0);
  g.addColorStop(0, "rgba(255,240,220,0.28)"); g.addColorStop(0.45, "rgba(255,240,220,0)"); g.addColorStop(1, "rgba(20,10,0,0.35)");
  ctx.fillStyle = g; ctx.fillRect(x - w0 * 2 + Math.min(0, lean), ty, w0 * 4 + Math.abs(lean), h);
  ctx.strokeStyle = "rgba(30,20,10,0.35)"; ctx.lineWidth = 0.9;
  for (let i = 0; i < (gnarled ? 9 : 5); i++) {
    const f = rand(), sx = x + (rand() - 0.5) * w0 * 1.6;
    ctx.beginPath(); ctx.moveTo(sx, y - h * f * 0.3); ctx.quadraticCurveTo(sx + lean * 0.3 + (rand() - 0.5) * 6, y - h * (0.3 + f * 0.3), sx + lean * (0.5 + f * 0.4), y - h * (0.6 + f * 0.4)); ctx.stroke();
  }
  if (gnarled) { ctx.fillStyle = "rgba(30,20,10,0.45)"; mkEllipse(ctx, x + w0 * 0.2, y - h * 0.35, w0 * 0.35, h * 0.12); ctx.fill(); }
  ctx.restore();
}

// A whole tree, or just its trunk (part "trunk") or just its top (part "crown"): x, y = its foot, s = its size.
// kinds: pine (Aleppo pine), oak, carob, almond (in bloom), olive, cypress, fir, madrona, pinede (Berlin pine),
// birch, oakde, linden, maple, jacaranda, fig, lemon, palm.
function mkmTree(ctx, k, x, y, s, seed, part = "all") {
  // (a fruit tree you pick from: "fig!" = ripe fruit on it, "fig0" = picked, no fruit: market-needs.js)
  let fruit = null;
  if (/[!0]$/.test(k)) { fruit = k.slice(-1) === "!"; k = k.slice(0, -1); }
  const t = MK.tile, rand = mkRand("tree" + seed), T = part !== "crown", C = part !== "trunk";
  const S = t * s;
  if (k === "palm") { mkmPalm(ctx, x, y, s, rand, part); return; }
  if (k === "pine" || k === "pinede") {
    const lean = (rand() - 0.5) * S * (k === "pine" ? 0.5 : 0.12), h = S * (k === "pine" ? 1.65 : 2.1);
    const tx = x + lean, ty = y - h;
    const clusters = [];
    const n = k === "pine" ? 5 : 4;
    for (let i = 0; i < n; i++) clusters.push([tx + (rand() - 0.5) * S * 1.3, ty - S * 0.15 + (rand() - 0.3) * S * 0.5, S * (0.38 + rand() * 0.2), S * (0.22 + rand() * 0.08)]);
    clusters.sort((a, b) => a[1] - b[1]);
    if (T) {
      mkmShadow(ctx, x + S * 0.35, y, S * 1.0, S * 0.3, 0.26);
      mkmTrunk(ctx, x, y, h, S * 0.09, S * 0.045, lean, k === "pine" ? "#73604f" : "#8a5a3a", rand);
      if (k === "pinede") { ctx.fillStyle = "rgba(200,110,60,0.55)"; ctx.fillRect(tx - S * 0.04, ty, S * 0.08, h * 0.45); }
      ctx.strokeStyle = k === "pine" ? "#5e4c3e" : "#7a4a2a"; ctx.lineCap = "round";
      for (const [cx, cy] of clusters) { ctx.lineWidth = S * 0.035; ctx.beginPath(); ctx.moveTo(tx, ty + S * 0.25); ctx.quadraticCurveTo((tx + cx) / 2, cy + S * 0.05, cx, cy); ctx.stroke(); }
    }
    if (C) for (const [cx, cy, rx, ry] of clusters) mkmCanopy(ctx, cx, cy, rx, ry, k === "pine" ? ["#3b5431", "#57723f", "#86a25c"] : ["#2c4a2a", "#41633a", "#6a8f4e"], rand, { n: 5, needles: true, flat: 0.62, cr: 0.6 });
    return;
  }
  if (k === "cypress") {
    if (T) { mkmShadow(ctx, x + S * 0.3, y, S * 0.45, S * 0.16, 0.25); ctx.fillStyle = "#5a4636"; ctx.fillRect(x - 2, y - S * 0.3, 4, S * 0.3); }
    if (C) {
      const h = S * 2.5;
      ctx.fillStyle = "rgba(20,30,15,0.35)"; mkEllipse(ctx, x + 2, y - h * 0.5, S * 0.32, h * 0.5); ctx.fill();
      for (let i = 0; i < 9; i++) {
        const f = i / 8, cy = y - S * 0.25 - f * h * 0.82, r = S * 0.3 * (1 - f * 0.75) + 2;
        mkmCanopy(ctx, x + (rand() - 0.5) * 3, cy, r, r * 1.3, ["#22381f", "#33502b", "#557a42"], rand, { n: 3, cr: 0.7, leaf: 1.4 });
      }
    }
    return;
  }
  if (k === "fir") {
    if (T) { mkmShadow(ctx, x + S * 0.4, y, S * 0.8, S * 0.25, 0.26); ctx.fillStyle = "#4a3426"; ctx.fillRect(x - 3, y - S * 0.35, 6, S * 0.35); }
    if (C) for (let i = 0; i < 5; i++) {
      const f = i / 4, by = y - S * 0.25 - f * S * 1.65, bw = S * (0.75 - f * 0.55);
      ctx.fillStyle = "rgba(10,25,20,0.35)"; mkmPoly(ctx, [[x - bw, by + 3], [x, by - S * 0.65], [x + bw + 3, by + 3]]); ctx.fill();
      ctx.fillStyle = ["#1d3b30", "#234536", "#2b5442"][i % 3]; mkmPoly(ctx, [[x - bw, by], [x, by - S * 0.65], [x + bw, by]]); ctx.fill();
      ctx.fillStyle = "#3f6e58"; mkmPoly(ctx, [[x - bw * 0.85, by - 1], [x - 1, by - S * 0.6], [x - bw * 0.1, by - 1]]); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.08)"; for (let j = 0; j < 6; j++) { ctx.fillRect(x - bw + rand() * bw, by - rand() * S * 0.4, 2, 1); }
    }
    return;
  }
  // broad-leaved trees: a trunk and a round top
  let P = {
    oak: { h: 0.85, w: 0.13, crown: [1.0, 0.82], cy: 1.5, cols: ["#2f4f24", "#46702f", "#78a04c"], n: 14, bark: "#5e4a3a" },
    oakde: { h: 0.9, w: 0.12, crown: [0.95, 0.85], cy: 1.55, cols: ["#335a26", "#4e7f34", "#82ad56"], n: 14, bark: "#5a4a3c" },
    linden: { h: 0.95, w: 0.1, crown: [0.9, 0.9], cy: 1.6, cols: ["#3a6a2c", "#589040", "#8cbc60"], n: 13, bark: "#5a4a3c" },
    maple: { h: 0.9, w: 0.1, crown: [0.95, 0.85], cy: 1.55, cols: ["#3a6a2c", "#5c9442", "#9cc468"], n: 13, bark: "#5a4a3c", dots: { n: 14, c: ["#e0782a", "#d8a030"], r: 2.2 } },
    carob: { h: 0.75, w: 0.14, crown: [1.12, 0.8], cy: 1.38, cols: ["#203c1c", "#31592a", "#5b8c44"], n: 16, bark: "#4e3e34", dots: { n: 10, c: ["#6a3a1e"], r: 1.8 }, gloss: true },
    almond: { h: 1.0, w: 0.07, crown: [0.95, 0.72], cy: 1.6, cols: ["#e7b5c6", "#f6d3df", "#fff6f8"], n: 18, bark: "#4a3a32", leaf: 1.5, leafLight: "#ffffff", dots: { n: 16, c: ["#c25a7a", "#7aa04a"], r: 1.1 } },
    olive: { h: 0.8, w: 0.16, crown: [1.0, 0.7], cy: 1.35, cols: ["#5a684a", "#86946c", "#bcc6a4"], n: 11, bark: "#7a7166", gnarled: true, leaf: 1.4, dots: { n: 16, c: ["#3a2a40", "#5a6a2a"], r: 1.3 } },
    madrona: { h: 0.95, w: 0.1, crown: [0.95, 0.75], cy: 1.55, cols: ["#2f5a2c", "#4a7f3a", "#7fae5a"], n: 12, bark: "#b0502e" },
    birch: { h: 1.25, w: 0.06, crown: [0.6, 0.85], cy: 1.75, cols: ["#4a7a2c", "#6f9f3e", "#a6cf6a"], n: 10, bark: "#ece8e0", birch: true },
    jacaranda: { h: 0.95, w: 0.09, crown: [1.0, 0.8], cy: 1.55, cols: ["#7a5ab8", "#9b7fd0", "#c7b4ee"], n: 15, bark: "#5a4a3c", leaf: 1.6 },
    fig: { h: 0.7, w: 0.12, crown: [1.1, 0.8], cy: 1.3, cols: ["#3e6a2a", "#5d8f3c", "#93bf64"], n: 12, bark: "#8a8478", leaf: 2.6 },
    lemon: { h: 0.6, w: 0.08, crown: [0.75, 0.62], cy: 1.05, cols: ["#26491f", "#3a6a2c", "#5f9441"], n: 12, bark: "#5a4a3c", dots: { n: 14, c: ["#f2d42a", "#f6e04a"], r: 2.4 } },
    pomegranate: { h: 0.62, w: 0.09, crown: [0.88, 0.7], cy: 1.12, cols: ["#2c4a22", "#3f6a2e", "#6e9a4a"], n: 13, bark: "#6a5040", leaf: 1.6, dots: { n: 11, c: ["#c0262e", "#e0444a"], r: 3.2 } },
    orange: { h: 0.6, w: 0.09, crown: [0.82, 0.68], cy: 1.08, cols: ["#1f4a1c", "#33692a", "#5a9440"], n: 13, bark: "#5a4a3c", gloss: true, dots: { n: 13, c: ["#f08a1c", "#f6a238"], r: 3 } },
    mango: { h: 0.75, w: 0.12, crown: [1.05, 0.8], cy: 1.3, cols: ["#1f4a22", "#2f6a30", "#5a9a4a"], n: 15, bark: "#5a463a", dots: { n: 10, c: ["#f2b134", "#e0642a"], r: 3.2 } },
    apple: { h: 0.7, w: 0.1, crown: [0.95, 0.75], cy: 1.2, cols: ["#355f26", "#4f8436", "#86b85a"], n: 14, bark: "#5e4a3a", dots: { n: 13, c: ["#d0342c", "#e85a3a"], r: 3 } },
    cherry: { h: 0.75, w: 0.09, crown: [0.9, 0.75], cy: 1.25, cols: ["#2f5a26", "#477e34", "#7cae54"], n: 14, bark: "#6a3a30", dots: { n: 18, c: ["#8a0e1e", "#b81a2a"], r: 2 } },
  }[k] || { h: 0.9, w: 0.1, crown: [0.95, 0.85], cy: 1.55, cols: ["#3a6a2c", "#589040", "#8cbc60"], n: 13, bark: "#5a4a3c" };
  if (fruit !== null) P = { ...P, dots: fruit ? (k === "fig" ? { n: 12, c: ["#5a2a5a", "#7a3a6a"], r: 2.8 } : P.dots) : null };
  const lean = (rand() - 0.5) * S * (P.gnarled ? 0.35 : 0.15);
  if (T) {
    mkmShadow(ctx, x + S * 0.45, y, S * P.crown[0] * 1.05, S * 0.32, 0.26);
    if (k === "almond") { for (let i = 0; i < 18; i++) { ctx.fillStyle = rand() < 0.5 ? "rgba(250,215,228,0.9)" : "rgba(255,255,255,0.85)"; mkEllipse(ctx, x + (rand() - 0.3) * S * 1.6, y + (rand() - 0.5) * S * 0.5, 1.6, 1.1, rand() * 3); ctx.fill(); } }
    if (P.gnarled) { // the olive: twisted strands
      mkmTrunk(ctx, x - S * 0.06, y, S * P.h, S * P.w * 0.6, S * 0.05, lean - S * 0.12, P.bark, rand, true);
      mkmTrunk(ctx, x + S * 0.08, y, S * P.h * 0.95, S * P.w * 0.55, S * 0.045, lean + S * 0.15, mkmMix(P.bark, "#000000", 0.1), rand, true);
    } else mkmTrunk(ctx, x, y, S * P.h, S * P.w, S * P.w * 0.5, lean, P.bark, rand);
    if (P.birch) { ctx.fillStyle = "#2b2b2b"; for (let i = 0; i < 6; i++) ctx.fillRect(x - S * 0.05 + rand() * S * 0.06, y - rand() * S * P.h, S * 0.05, 1.5); }
    // branches into the crown
    ctx.strokeStyle = P.bark; ctx.lineCap = "round";
    for (let i = 0; i < 4; i++) { ctx.lineWidth = S * P.w * 0.45; ctx.beginPath(); ctx.moveTo(x + lean * 0.8, y - S * P.h * 0.85); ctx.quadraticCurveTo(x + lean + (i - 1.5) * S * 0.2, y - S * P.h * 1.1, x + lean + (i - 1.5) * S * 0.4, y - S * P.cy); ctx.stroke(); }
  }
  if (C) mkmCanopy(ctx, x + lean, y - S * P.cy, S * P.crown[0], S * P.crown[1], P.cols, rand, { n: P.n, leaf: P.leaf, leafLight: P.leafLight, dots: P.dots });
  if (C && P.gloss) for (let i = 0; i < 20; i++) { ctx.fillStyle = "rgba(255,255,255,0.35)"; mkEllipse(ctx, x + lean + (rand() - 0.6) * S * 1.4, y - S * P.cy + (rand() - 0.7) * S * 1.0, 1.2, 0.8); ctx.fill(); }
  if (C && k === "carob") { // carob pods hanging under the crown
    ctx.strokeStyle = "#4a2a14"; ctx.lineWidth = 2; ctx.lineCap = "round";
    for (let i = 0; i < 7; i++) { const px = x + lean + (rand() - 0.5) * S * 1.5, py = y - S * P.cy + S * (0.35 + rand() * 0.3); ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 3, py + 5, px + 1, py + 9); ctx.stroke(); }
  }
}

// A palm tree (date palm): a curved ringed trunk and big feathery fronds.
function mkmPalm(ctx, x, y, s, rand, part) {
  const t = MK.tile, S = t * s, h = S * 2.1, lean = (rand() - 0.4) * S * 0.6;
  const tx = x + lean, ty = y - h;
  if (part !== "crown") {
    mkmShadow(ctx, x + S * 0.6, y, S * 0.9, S * 0.28, 0.24);
    ctx.lineCap = "round";
    for (let i = 0; i < 16; i++) {
      const f = i / 16, f2 = (i + 1) / 16;
      const px = x + lean * f * f, py = y - h * f, qx = x + lean * f2 * f2, qy = y - h * f2;
      ctx.strokeStyle = i % 2 ? "#8a6a44" : "#9c7a50"; ctx.lineWidth = S * (0.12 - f * 0.04);
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(qx, qy); ctx.stroke();
      ctx.strokeStyle = "rgba(50,30,10,0.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px - S * 0.05, py); ctx.lineTo(px + S * 0.05, py - 1.5); ctx.stroke();
    }
  }
  if (part !== "trunk") {
    ctx.fillStyle = "#c98a2a"; for (let i = 0; i < 6; i++) { mkEllipse(ctx, tx + (rand() - 0.5) * 10, ty + 6 + rand() * 6, 2.5, 3.2); ctx.fill(); }
    const fronds = 11;
    for (let i = 0; i < fronds; i++) {
      const a = -Math.PI / 2 + (i - (fronds - 1) / 2) * 0.55 + (rand() - 0.5) * 0.2, len = S * (0.95 + rand() * 0.35);
      const droop = Math.abs(Math.cos(a)) * len * 0.45 + len * 0.1;
      const ex = tx + Math.cos(a) * len, ey = ty + Math.sin(a) * len * 0.55 + droop;
      const mx = tx + Math.cos(a) * len * 0.5, my = ty + Math.sin(a) * len * 0.45 - len * 0.12;
      const col = ["#3f7a34", "#4f8f3c", "#5f9f46", "#356a2c"][i % 4];
      ctx.strokeStyle = col; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
      // leaflets along the frond
      for (let j = 1; j < 14; j++) {
        const f = j / 14, px = (1 - f) * (1 - f) * tx + 2 * (1 - f) * f * mx + f * f * ex, py = (1 - f) * (1 - f) * ty + 2 * (1 - f) * f * my + f * f * ey;
        const ln = S * 0.22 * (1 - f * 0.6);
        ctx.strokeStyle = j % 2 ? col : mkmMix(col, "#c8e08a", 0.35); ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a + 1.2) * ln, py + Math.abs(Math.sin(a + 1.2)) * ln * 0.9 + 2); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a - 1.2) * ln, py + Math.abs(Math.sin(a - 1.2)) * ln * 0.9 + 2); ctx.stroke();
      }
    }
  }
}

// ---------- Drawing: far views along the top of a place ----------

function mkmSky(ctx, w, h, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}
// A range of hills: a jagged line, filled below, a little lighter at the top (haze).
function mkmRidge(ctx, w, h, y0, amp, col, rand, step, bottom) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, bottom);
  let yy = y0;
  for (let x = 0; x <= w + step; x += step) { yy += (rand() - 0.5) * amp * 0.6; yy = Math.max(y0 - amp, Math.min(y0 + amp, yy)); ctx.lineTo(x, yy + Math.sin(x * 0.004) * amp * 0.6); }
  ctx.lineTo(w, bottom); ctx.closePath(); ctx.fill();
}

// A boulder: a lumpy stone lit from the top left, with flat faces, cracks and a few spots of lichen.
// pal = [light, middle, dark].
function mkmBoulder(ctx, cx, fy, s, pal, rand) {
  const w = s * (0.9 + rand() * 0.3), h = s * (0.55 + rand() * 0.25);
  mkmShadow(ctx, cx + w * 0.12, fy - 1, w * 0.62, h * 0.24, 0.32);
  const pts = [];
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2, r = 0.85 + rand() * 0.22;
    pts.push([cx + Math.cos(a) * w * 0.5 * r, Math.min(fy, fy - h * 0.5 + Math.sin(a) * h * 0.58 * r)]);
  }
  ctx.save();
  mkmPoly(ctx, pts); ctx.fillStyle = pal[1]; ctx.fill(); ctx.clip();
  const g = ctx.createLinearGradient(cx - w * 0.4, fy - h * 1.1, cx + w * 0.35, fy);
  g.addColorStop(0, pal[0]); g.addColorStop(0.55, pal[1]); g.addColorStop(1, pal[2]);
  ctx.fillStyle = g; ctx.fillRect(cx - w, fy - h * 1.3, w * 2, h * 1.4);
  // flat faces: a sunny one on top, a shady one on the right
  ctx.fillStyle = "rgba(255,255,255,0.2)";
  mkmPoly(ctx, [[cx - w * 0.55, fy - h * 0.6], [cx - w * 0.15, fy - h * 1.1], [cx + w * 0.2, fy - h * 0.75], [cx - w * 0.15, fy - h * 0.42]]); ctx.fill();
  ctx.fillStyle = "rgba(30,20,30,0.18)";
  mkmPoly(ctx, [[cx + w * 0.2, fy - h * 0.75], [cx + w * 0.6, fy - h * 0.55], [cx + w * 0.6, fy + 2], [cx + w * 0.02, fy + 2], [cx + w * 0.08, fy - h * 0.3]]); ctx.fill();
  ctx.fillStyle = "rgba(30,20,30,0.25)"; ctx.fillRect(cx - w, fy - h * 0.12, w * 2, h * 0.2);
  // speckles, cracks and lichen
  for (let i = 0; i < 18; i++) { ctx.fillStyle = rand() < 0.5 ? "rgba(255,255,255,0.25)" : "rgba(40,30,30,0.2)"; ctx.fillRect(cx + (rand() - 0.5) * w, fy - rand() * h, 1.3, 1.3); }
  ctx.strokeStyle = "rgba(40,30,30,0.35)"; ctx.lineWidth = 0.9;
  for (let i = 0; i < 2; i++) { let px = cx + (rand() - 0.5) * w * 0.6, py = fy - h * (0.5 + rand() * 0.4); ctx.beginPath(); ctx.moveTo(px, py); for (let j = 0; j < 3; j++) { px += (rand() - 0.3) * 6; py += 3 + rand() * 3; ctx.lineTo(px, py); } ctx.stroke(); }
  for (let i = 0; i < 3; i++) { ctx.fillStyle = rand() < 0.5 ? "rgba(150,160,90,0.45)" : "rgba(220,200,120,0.4)"; mkEllipse(ctx, cx + (rand() - 0.6) * w * 0.7, fy - h * (0.4 + rand() * 0.5), 2 + rand() * 3, 1.5 + rand() * 2); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = mkmMix(pal[2], "#000000", 0.35); ctx.lineWidth = 1; mkmPoly(ctx, pts); ctx.stroke();
}

// Layers of far mountains: each peak sunny on its left and shady on its right, with ravines running down.
function mkmMountains(ctx, W, h, y0, amp, cTop, cBot, rand, step, gully) {
  const pts = []; let yy = y0;
  for (let x = -step; x <= W + step * 2; x += step * (0.6 + rand() * 0.8)) {
    yy += (rand() - 0.5) * amp * 0.9; yy = Math.max(y0 - amp, Math.min(y0 + amp * 0.5, yy)); pts.push([x, yy]);
  }
  ctx.save();
  ctx.beginPath(); ctx.moveTo(-step, h); pts.forEach(([px, py]) => ctx.lineTo(px, py)); ctx.lineTo(W + step * 2, h); ctx.closePath();
  const g = ctx.createLinearGradient(0, y0 - amp, 0, h); g.addColorStop(0, cTop); g.addColorStop(1, cBot);
  ctx.fillStyle = g; ctx.fill(); ctx.clip();
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i], [nx, ny] = pts[i + 1];
    if (ny > py) { // a slope going down to the right: in shade
      ctx.fillStyle = "rgba(70,35,55,0.14)";
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, ny); ctx.lineTo(nx + (h - ny) * 0.25, h); ctx.lineTo(px + (h - py) * 0.1, h); ctx.closePath(); ctx.fill();
    } else { // facing the sun
      ctx.fillStyle = "rgba(255,240,220,0.1)";
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, ny); ctx.lineTo(nx - (h - ny) * 0.1, h); ctx.lineTo(px, h); ctx.closePath(); ctx.fill();
    }
    if (gully && rand() < 0.7) { // a ravine
      ctx.strokeStyle = "rgba(90,45,60,0.22)"; ctx.lineWidth = 1.1;
      let gx = px, gy = py + 2; ctx.beginPath(); ctx.moveTo(gx, gy);
      while (gy < h) { gx += (rand() - 0.4) * 5; gy += 4 + rand() * 4; ctx.lineTo(gx, gy); }
      ctx.stroke();
    }
  }
  ctx.restore();
}

function mkmView(ctx, th, R) {
  const t = MK.tile, z = R.z, W = z.w * t, h = th.h * t, rand = mkRand("view" + z.country + z.id);
  const look = th.look || (z.id === "hills" ? "jerusalem" : "");
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, h); ctx.clip();
  if (look === "jerusalem") {
    // the city of Jerusalem across the valley, golden in the afternoon light
    mkmSky(ctx, W, h, "#8ec5e8", "#f4e6cc");
    mkmSpot(ctx, W * 0.8, h * 0.2, t * 6, t * 2, "#fff4d0", 0.5);
    mkmRidge(ctx, W, h, h * 0.45, t * 0.3, "#b7b4b8", rand, t * 0.8, h);
    mkmRidge(ctx, W, h, h * 0.55, t * 0.25, "#cbbf9e", rand, t * 0.6, h);
    // the far hill covered with low stone houses (the back rows smaller and paler), trees between them
    const hill = (x) => h * 0.52 + Math.sin(x * 0.0045 + 1.3) * t * 0.3 + Math.sin(x * 0.013) * t * 0.1;
    ctx.fillStyle = "#d3c4a2"; ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= W + 10; x += 10) ctx.lineTo(x, hill(x) - t * 0.12);
    ctx.lineTo(W, h); ctx.closePath(); ctx.fill();
    const ox = W * 0.58, oy = hill(ox);
    const houses = (row) => {
      const sc = 0.65 + row * 0.18, fade = 0.42 - row * 0.12;
      for (let x = -10 + rand() * 10; x < W; x += t * 0.2 * sc + rand() * t * 0.12) {
        const bw = t * (0.16 + rand() * 0.16) * sc, bh = t * (0.1 + rand() * 0.14) * sc, by = hill(x) + row * t * 0.17 + rand() * 3;
        if (row < 2 && Math.abs(x - ox) < t * 3.2) continue; // room for the Old City
        if (rand() < 0.14) { // a cypress or a pine among the houses
          ctx.fillStyle = mkmMix("#3f5a34", "#d8d4d8", fade);
          if (rand() < 0.5) { mkEllipse(ctx, x, by - bh * 0.9, 2 * sc + 1, bh * 1.1); ctx.fill(); }
          else { mkEllipse(ctx, x, by - bh * 0.8, 6 * sc, 3.5 * sc); ctx.fill(); }
          continue;
        }
        ctx.fillStyle = mkmMix(mkmVary(rand() < 0.08 ? "#dca888" : "#f0e6ce", rand, 0.05), "#d8d4d8", fade);
        ctx.fillRect(x, by - bh, bw, bh + 5);
        ctx.fillStyle = "rgba(130,105,80,0.28)"; ctx.fillRect(x + bw * 0.72, by - bh, bw * 0.28, bh + 5);
        if (rand() < 0.14) { ctx.fillStyle = mkmMix("#b5543a", "#d8d4d8", fade); mkmPoly(ctx, [[x - 1, by - bh], [x + bw / 2, by - bh - bw * 0.3], [x + bw + 1, by - bh]]); ctx.fill(); }
        else { ctx.fillStyle = `rgba(255,255,255,${0.5 - fade})`; ctx.fillRect(x, by - bh, bw, 1); }
        ctx.fillStyle = `rgba(80,70,60,${0.5 - fade})`;
        for (let wy = by - bh * 0.7; wy < by; wy += 4 * sc + 1) for (let wx = x + 2; wx < x + bw * 0.72 - 1; wx += 3.5 * sc + 1) if (rand() < 0.55) ctx.fillRect(wx, wy, 1.3, 1.6);
      }
    };
    houses(0); houses(1);
    // the Old City: its wall with battlements, the Tower of David, church domes and the golden Dome of the Rock
    const wy = oy + t * 0.12;
    ctx.fillStyle = "#e2cfa2"; ctx.fillRect(ox - t * 3, wy - t * 0.34, t * 6, t * 0.6);
    ctx.fillStyle = "rgba(140,110,70,0.25)"; for (let x = ox - t * 3; x < ox + t * 3; x += t * 0.8) ctx.fillRect(x, wy - t * 0.34, 1, t * 0.6);
    ctx.fillStyle = "#e2cfa2"; for (let x = ox - t * 3; x < ox + t * 3; x += 5) ctx.fillRect(x, wy - t * 0.34 - 3, 3, 3);
    ctx.fillStyle = "#eadbb8"; ctx.fillRect(ox - t * 3, wy - t * 0.34, t * 6, 2);
    // houses inside the walls, packed tight, with little domes
    for (let x = ox - t * 2.9; x < ox + t * 2.9; x += 6 + rand() * 5) {
      const bh = t * (0.08 + rand() * 0.14); ctx.fillStyle = mkmVary("#ead9b4", rand, 0.05); ctx.fillRect(x, wy - t * 0.34 - bh, 7 + rand() * 4, bh);
      if (rand() < 0.2) { ctx.fillStyle = "#d8c8a8"; ctx.beginPath(); ctx.arc(x + 4, wy - t * 0.34 - bh, 3, Math.PI, 0); ctx.fill(); }
    }
    // the Tower of David (left), a bell tower, and the Dome of the Rock (right)
    const tx = ox - t * 2.3;
    ctx.fillStyle = "#dcc79a"; ctx.fillRect(tx - 6, wy - t * 1.05, 12, t * 0.75);
    ctx.fillStyle = "rgba(130,100,60,0.3)"; ctx.fillRect(tx + 2, wy - t * 1.05, 4, t * 0.75);
    ctx.fillStyle = "#e6d4aa"; ctx.fillRect(tx - 7.5, wy - t * 1.05, 15, 3); ctx.fillRect(tx - 3, wy - t * 1.25, 6, t * 0.2);
    ctx.beginPath(); ctx.arc(tx, wy - t * 1.25, 3, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#5a4a3a"; ctx.fillRect(tx - 1, wy - t * 0.9, 2, 3); ctx.fillRect(tx - 1, wy - t * 0.7, 2, 3);
    ctx.fillStyle = "#e0cca0"; ctx.fillRect(ox - t * 0.6, wy - t * 0.95, 7, t * 0.6); ctx.beginPath(); ctx.moveTo(ox - t * 0.6 - 1, wy - t * 0.95); ctx.lineTo(ox - t * 0.6 + 3.5, wy - t * 1.15); ctx.lineTo(ox - t * 0.6 + 8, wy - t * 0.95); ctx.fill();
    ctx.fillStyle = "#9aa3a8"; ctx.beginPath(); ctx.arc(ox - t * 1.3, wy - t * 0.42, t * 0.15, Math.PI, 0); ctx.fill();
    const dx = ox + t * 1.3, dy = wy - t * 0.42;
    ctx.fillStyle = "#3d6aa8"; ctx.fillRect(dx - t * 0.42, dy - t * 0.2, t * 0.84, t * 0.22);
    ctx.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 6; i++) ctx.fillRect(dx - t * 0.38 + i * t * 0.14, dy - t * 0.17, 2, t * 0.12);
    ctx.fillStyle = "#3d6aa8"; ctx.fillRect(dx - t * 0.2, dy - t * 0.3, t * 0.4, t * 0.1);
    const gg = ctx.createLinearGradient(dx - t * 0.24, 0, dx + t * 0.24, 0); gg.addColorStop(0, "#f8de6a"); gg.addColorStop(0.5, "#e0b430"); gg.addColorStop(1, "#a87a18");
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(dx, dy - t * 0.3, t * 0.24, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.6)"; mkEllipse(ctx, dx - t * 0.08, dy - t * 0.44, t * 0.05, t * 0.03); ctx.fill();
    ctx.fillStyle = "#c9a030"; ctx.fillRect(dx - 0.6, dy - t * 0.62, 1.2, t * 0.1);
    houses(2); houses(3);
    // haze, then the near hill with pines along the bottom
    mkmVGrad(ctx, 0, h * 0.35, W, h * 0.4, [[0, "rgba(244,230,204,0)"], [1, "rgba(244,230,204,0.35)"]]);
    mkmRidge(ctx, W, h, h * 0.78, t * 0.15, "#6f7f4a", rand, t * 0.5, h);
    for (let x = -t * 0.3; x < W + t; x += t * (0.5 + rand() * 0.4)) mkmCanopy(ctx, x, h * 0.82 + rand() * t * 0.3, t * (0.35 + rand() * 0.25), t * 0.22, ["#2f4628", "#435f35", "#6a8650"], rand, { n: 3, flat: 0.6, needles: true });
  } else if (look === "moab") {
    // the mountains of Moab across the Dead Sea: rose and violet in the haze, the far shore pale below them
    mkmSky(ctx, W, h, "#7fbde4", "#f5e2d2");
    mkmSpot(ctx, W * 0.2, h * 0.1, t * 5, t * 1.4, "#ffffff", 0.35);
    mkmMountains(ctx, W, h, h * 0.3, t * 0.45, "#c8a3b4", "#d9b8b8", rand, t * 1.4, false);
    mkmVGrad(ctx, 0, h * 0.2, W, h * 0.5, [[0, "rgba(245,226,214,0)"], [1, "rgba(245,226,214,0.35)"]]);
    mkmMountains(ctx, W, h, h * 0.48, t * 0.55, "#c98a78", "#d7a68c", rand, t * 0.9, true);
    mkmVGrad(ctx, 0, h * 0.5, W, h * 0.5, [[0, "rgba(246,228,212,0)"], [1, "rgba(246,228,212,0.6)"]]);
    // the far shore: a pale strip with a line of white salt where it meets the water
    ctx.fillStyle = "#e6cdb6"; ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= W + 20; x += 20) ctx.lineTo(x, h * 0.86 + Math.sin(x * 0.01) * 3 + rand() * 2);
    ctx.lineTo(W, h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.fillRect(0, h - 3, W, 2);
  } else if (look === "jaffa") {
    mkmSky(ctx, W, h, "#7fc4ec", "#eaf4f4");
    // old Jaffa on its hill: stone houses, the clock tower and St. Peter's church
    ctx.fillStyle = "#e1cfa6"; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h * 0.45); ctx.quadraticCurveTo(t * 4, h * 0.1, t * 9, h * 0.55); ctx.lineTo(t * 9, h); ctx.fill();
    for (let x = 0; x < t * 8.5; x += t * (0.35 + rand() * 0.25)) { const by = h * (0.35 + Math.abs(x - t * 4) / (t * 4) * 0.25); ctx.fillStyle = mkmVary("#e8d8b4", rand, 0.06); ctx.fillRect(x, by, t * 0.32, h); ctx.fillStyle = "#4a6a8a"; ctx.fillRect(x + 4, by + 5, 3, 4); }
    ctx.fillStyle = "#d4bf94"; ctx.fillRect(t * 2.6, h * 0.0, t * 0.55, h * 0.5); ctx.fillStyle = "#fff"; mkEllipse(ctx, t * 2.87, h * 0.14, t * 0.14, t * 0.14); ctx.fill(); ctx.strokeStyle = "#333"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(t * 2.87, h * 0.14); ctx.lineTo(t * 2.87, h * 0.08); ctx.stroke();
    ctx.fillStyle = "#e9dcc0"; ctx.fillRect(t * 5, h * 0.12, t * 1.2, h * 0.5); ctx.fillStyle = "#c97a4a"; ctx.fillRect(t * 5.4, h * -0.05, t * 0.4, h * 0.2);
    // Tel Aviv's towers far away to the right, then the beach houses
    for (let x = t * 18; x < W; x += t * (0.8 + rand() * 0.6)) { const bh = h * (0.4 + rand() * 0.5); ctx.fillStyle = mkmVary("#c9d4de", rand, 0.08); ctx.fillRect(x, h - bh, t * 0.6, bh); ctx.fillStyle = "rgba(255,255,255,0.4)"; for (let yy = h - bh + 4; yy < h; yy += 5) ctx.fillRect(x + 2, yy, t * 0.6 - 4, 1.5); }
    for (let x = t * 9; x < W; x += t * 2.2) { ctx.fillStyle = mkmVary("#f1ece2", rand, 0.05); ctx.fillRect(x, h * 0.55, t * 2, h * 0.45); ctx.fillStyle = "#5a8aaa"; for (let k = 0; k < 4; k++) ctx.fillRect(x + 6 + k * 18, h * 0.65, 8, 9); }
  } else if (look === "palms") {
    mkmSky(ctx, W, h, "#5fb8ec", "#f4ecd8");
    mkmRidge(ctx, W, h, h * 0.45, t * 0.4, "#4f8a4a", rand, t * 0.6, h);
    mkmRidge(ctx, W, h, h * 0.7, t * 0.2, "#3e7a3c", rand, t * 0.5, h);
    for (let x = t; x < W; x += t * (1.2 + rand() * 1.5)) { ctx.save(); ctx.scale(1, 1); mkmPalm(ctx, x, h + 4, 0.6, rand, "all"); ctx.restore(); }
  } else if (look === "pyramid") {
    mkmSky(ctx, W, h, "#7fc0ec", "#f0ead8");
    mkmRidge(ctx, W, h, h * 0.4, t * 0.35, "#a7a48a", rand, t * 0.7, h);
    const step = (px, base, levels, col) => { for (let k = 0; k < levels; k++) { const bw = base * (1 - k / (levels + 1)), yy = h - (k + 1) * h * 0.14; ctx.fillStyle = k % 2 ? col : mkmMix(col, "#ffffff", 0.1); ctx.fillRect(px - bw / 2, yy, bw, h * 0.14 + 1); ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.fillRect(px + bw / 2 - bw * 0.25, yy, bw * 0.25, h * 0.14); } ctx.fillStyle = mkmMix(col, "#000000", 0.15); ctx.fillRect(px - t * 0.25, h * 0.2, t * 0.5, h * 0.8); };
    step(W * 0.6, t * 10, 5, "#b39a74"); step(W * 0.2, t * 6, 4, "#a98f6c");
  } else if (look === "sound") {
    mkmSky(ctx, W, h, "#a9c4da", "#e4ecf0");
    mkmRidge(ctx, W, h, h * 0.3, t * 0.5, "#b8c6d6", rand, t * 0.8, h * 0.6);
    ctx.fillStyle = "#f4f7fa"; ctx.beginPath(); for (let x = 0; x < W; x += t * 1.5) { ctx.moveTo(x, h * 0.35); ctx.lineTo(x + t * 0.5, h * 0.18 + rand() * 8); ctx.lineTo(x + t, h * 0.35); } ctx.fill();
    ctx.fillStyle = "#5f8aa6"; ctx.fillRect(0, h * 0.55, W, h * 0.45);
    ctx.fillStyle = "rgba(255,255,255,0.3)"; for (let i = 0; i < 30; i++) ctx.fillRect(rand() * W, h * (0.6 + rand() * 0.35), 8 + rand() * 10, 1);
    ctx.fillStyle = "#fff"; ctx.fillRect(W * 0.85, h * 0.4, 6, h * 0.2); ctx.fillStyle = "#c0392b"; ctx.fillRect(W * 0.85 - 1, h * 0.36, 8, 5);
    for (let x = -t; x < W + t; x += t * 0.7) mkmTree(ctx, "fir", x, h + 6, 0.55 + rand() * 0.3, "vf" + x, "all");
  } else if (look === "grunewald") {
    mkmSky(ctx, W, h, "#a9cbe6", "#eef2ee");
    mkmRidge(ctx, W, h, h * 0.4, t * 0.2, "#7f9a6a", rand, t, h);
    // the Teufelsberg listening station with its white domes
    ctx.fillStyle = "#dcdcd6"; ctx.fillRect(W * 0.7, h * 0.18, t * 0.8, h * 0.3); ctx.beginPath(); ctx.arc(W * 0.7 + t * 0.4, h * 0.18, t * 0.4, Math.PI, 0); ctx.fill();
    ctx.fillRect(W * 0.76, h * 0.28, t * 0.5, h * 0.2); ctx.beginPath(); ctx.arc(W * 0.76 + t * 0.25, h * 0.28, t * 0.25, Math.PI, 0); ctx.fill();
    for (let x = -t * 0.5; x < W + t; x += t * (0.45 + rand() * 0.3)) mkmTree(ctx, "pinede", x, h + 8, 0.55 + rand() * 0.25, "vg" + x, "all");
  } else if (look === "skyline") {
    mkmSky(ctx, W, h, "#9cc0de", "#e8eef2");
    ctx.fillStyle = "#e8eef4"; ctx.beginPath(); ctx.moveTo(W * 0.1, h * 0.6); ctx.lineTo(W * 0.22, h * 0.08); ctx.lineTo(W * 0.34, h * 0.6); ctx.fill(); // Mount Rainier
    ctx.fillStyle = "#c4d0dc"; ctx.beginPath(); ctx.moveTo(W * 0.1, h * 0.6); ctx.lineTo(W * 0.17, h * 0.35); ctx.lineTo(W * 0.22, h * 0.45); ctx.lineTo(W * 0.27, h * 0.33); ctx.lineTo(W * 0.34, h * 0.6); ctx.fill();
    ctx.fillStyle = "#4f7f9c"; ctx.fillRect(0, h * 0.6, W, h * 0.4);
    for (let x = W * 0.4; x < W * 0.95; x += t * (0.4 + rand() * 0.4)) { const bh = h * (0.15 + rand() * 0.45); ctx.fillStyle = mkmVary("#8fa0b0", rand, 0.1); ctx.fillRect(x, h * 0.62 - bh, t * 0.35, bh); }
    const nx = W * 0.62; ctx.fillStyle = "#6f7f8c"; ctx.fillRect(nx - 1.5, h * 0.05, 3, h * 0.57); mkEllipse(ctx, nx, h * 0.08, t * 0.4, t * 0.08); ctx.fill(); ctx.fillRect(nx - 0.5, 0, 1, h * 0.05);
  } else if (look === "chalk") {
    mkmSky(ctx, W, h, "#9cc4e2", "#eef2f4");
    ctx.fillStyle = "#f6f4ee"; ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= W; x += t * 0.6) ctx.lineTo(x, h * (0.25 + Math.abs(Math.sin(x * 0.004)) * 0.25 + rand() * 0.06));
    ctx.lineTo(W, h); ctx.fill();
    ctx.strokeStyle = "rgba(150,140,120,0.3)"; ctx.lineWidth = 1; for (let x = 0; x < W; x += t * 0.3) { ctx.beginPath(); ctx.moveTo(x, h * 0.4); ctx.lineTo(x + 4, h); ctx.stroke(); }
    for (let x = 0; x < W; x += t * 0.45) mkmCanopy(ctx, x, h * (0.22 + Math.abs(Math.sin(x * 0.004)) * 0.25), t * 0.35, t * 0.2, ["#3f6a2a", "#5a8a3a", "#86b45c"], rand, { n: 3 });
  } else {
    // a strip of sky above the town's roofs, with its landmark far away
    mkmSky(ctx, W, h, "#8fc6ee", "#e8f1f2");
    if (look === "zocalo") { ctx.fillStyle = "#c7a886"; for (const bx of [W * 0.3, W * 0.42]) { ctx.fillRect(bx, h * 0.15, t * 1.2, h); ctx.fillStyle = "#9c7b5c"; mkEllipse(ctx, bx + t * 0.6, h * 0.15, t * 0.45, t * 0.25); ctx.fill(); ctx.fillStyle = "#c7a886"; } }
    else if (look === "seattle") { const nx = W * 0.7; ctx.fillStyle = "#8f9faa"; ctx.fillRect(nx - 1.5, h * 0.1, 3, h); mkEllipse(ctx, nx, h * 0.15, t * 0.5, t * 0.1); ctx.fill(); for (let x = W * 0.5; x < W * 0.95; x += t * 0.7) ctx.fillRect(x, h * (0.4 + rand() * 0.4), t * 0.5, h); }
    else if (look === "kreuzberg") { const fx = W * 0.25; ctx.fillStyle = "#9aa7b2"; ctx.fillRect(fx - 2, h * 0.05, 4, h); mkEllipse(ctx, fx, h * 0.3, t * 0.22, t * 0.22); ctx.fill(); ctx.fillStyle = "#c0392b"; ctx.fillRect(fx - 0.6, 0, 1.2, h * 0.08); }
  }
  ctx.restore();
}

// ---------- Drawing: water ----------

function mkmSea(ctx, th, R) {
  const t = MK.tile, rand = mkRand("sea" + R.z.id + R.z.country);
  const x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t;
  const look = th.look;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  if (look === "deadsea") {
    // far (top) is deep blue-green, near the shore light turquoise over white salt
    mkmVGrad(ctx, x, y, w, h, [[0, "#3d9fb4"], [0.35, "#3fb8c2"], [0.75, "#62d2cf"], [1, "#9ee6dc"]]);
    mkmVGrad(ctx, x, y, w, h * 0.3, [[0, "rgba(246,227,207,0.55)"], [1, "rgba(246,227,207,0)"]]);
    // white salt on the bottom near the shore, seen through the water
    for (let i = 0; i < 40; i++) { ctx.fillStyle = "rgba(255,255,255,0.28)"; mkEllipse(ctx, x + rand() * w, y + h * (0.6 + rand() * 0.4), t * (0.3 + rand() * 0.8), t * (0.08 + rand() * 0.15)); ctx.fill(); }
    // the famous salt "mushrooms" sticking out of the water
    for (let i = 0; i < 6; i++) {
      const px = x + (0.08 + i * 0.17 + rand() * 0.06) * w, py = y + h * (0.45 + rand() * 0.35), r = t * (0.18 + rand() * 0.18);
      ctx.fillStyle = "rgba(255,255,255,0.35)"; mkEllipse(ctx, px, py + r * 0.4, r * 1.5, r * 0.4); ctx.fill();
      ctx.fillStyle = "#e9efea"; mkEllipse(ctx, px, py + r * 0.15, r * 0.45, r * 0.4); ctx.fill();
      ctx.fillStyle = "#fbfcf8"; mkEllipse(ctx, px, py - r * 0.15, r, r * 0.45); ctx.fill();
      ctx.fillStyle = "rgba(160,200,200,0.5)"; mkEllipse(ctx, px + r * 0.2, py - r * 0.05, r * 0.7, r * 0.2); ctx.fill();
    }
  } else {
    const deep = look === "sea" ? (R.z.country === "us" ? "#3a6a86" : R.z.country === "de" ? "#47778f" : "#1f6fa8") : look === "sound" ? "#3d6a84" : "#3a6378";
    const shallow = look === "sea" ? (R.z.country === "us" ? "#6aa0b4" : R.z.country === "de" ? "#79aab8" : "#4fc4cf") : look === "sound" ? "#6c98ae" : "#6a9488";
    mkmVGrad(ctx, x, y, w, h, [[0, shallow], [0.35, mkmMix(shallow, deep, 0.5)], [1, deep]]);
    // sand under the shallow water
    mkmVGrad(ctx, x, y, w, t * 0.8, [[0, "rgba(240,220,170,0.45)"], [1, "rgba(240,220,170,0)"]]);
  }
  // light ripples (a net of soft lines)
  ctx.lineWidth = 1.1;
  for (let i = 0; i < w * h / (t * t) * 3; i++) {
    const px = x + rand() * w, py = y + rand() * h, len = t * (0.3 + rand() * 0.5);
    ctx.strokeStyle = `rgba(255,255,255,${0.08 + rand() * 0.14})`;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + len / 2, py - 3, px + len, py + (rand() - 0.5) * 2); ctx.stroke();
  }
  mkmTexture(ctx, x, y, w, h, 0.5, "water");
  // the edge: foam where the water meets the sand (the shore is above the water at the beach)
  if (look !== "deadsea") {
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    for (let px = x; px < x + w; px += 9) { mkEllipse(ctx, px, y + 2 + Math.sin(px * 0.05) * 2, 7, 2.5); ctx.fill(); }
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    for (let px = x; px < x + w; px += 14) { mkEllipse(ctx, px + 5, y + 10 + Math.sin(px * 0.03) * 3, 8, 1.6); ctx.fill(); }
  }
  ctx.restore();
}

// Wet sand along the water (beach).
function mkmShore(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t;
  mkmVGrad(ctx, x, y, w, h, [[0, "rgba(120,90,50,0)"], [0.6, "rgba(120,90,50,0.12)"], [1, "rgba(90,70,40,0.28)"]]);
  const rand = mkRand("shore" + R.z.id);
  for (let i = 0; i < w / 30; i++) { ctx.fillStyle = "rgba(255,255,255,0.5)"; mkEllipse(ctx, x + rand() * w, y + h * (0.3 + rand() * 0.6), 2.5, 1.5); ctx.fill(); } // shells
}

// The Dead Sea's shore: a white crust of salt with cracks, and shallow water over salt.
function mkmSaltShore(ctx, th, R) {
  const t = MK.tile, x = th.x * t, w = th.w * t, y = th.y * t, rand = mkRand("saltshore");
  const edge = y + t * 0.95;
  ctx.fillStyle = "#f4f2ea";
  ctx.beginPath(); ctx.moveTo(x, edge - 6);
  for (let px = x; px <= x + w; px += 12) ctx.lineTo(px, edge - 6 + Math.sin(px * 0.07) * 3 + rand() * 3);
  for (let px = x + w; px >= x; px -= 12) ctx.lineTo(px, edge + t * 0.55 + Math.sin(px * 0.05) * 5 + rand() * 4);
  ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip();
  mkmTexture(ctx, x, edge - 10, w, t * 0.8, 1.2, "salt");
  ctx.strokeStyle = "rgba(170,180,175,0.6)"; ctx.lineWidth = 0.9; // the salt's cracked pattern
  for (let i = 0; i < w / 6; i++) { const px = x + rand() * w, py = edge + rand() * t * 0.5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + (rand() - 0.5) * 12, py + (rand() - 0.5) * 6); ctx.lineTo(px + (rand() - 0.5) * 16, py + (rand() - 0.5) * 8); ctx.stroke(); }
  ctx.restore();
  // the waterline: a thin turquoise edge and wet darker salt
  ctx.strokeStyle = "rgba(110,200,200,0.8)"; ctx.lineWidth = 2;
  ctx.beginPath(); for (let px = x; px <= x + w; px += 12) ctx.lineTo(px, edge - 6 + Math.sin(px * 0.07) * 3); ctx.stroke();
  mkmVGrad(ctx, x, edge + t * 0.35, w, t * 0.4, [[0, "rgba(160,140,110,0)"], [1, "rgba(160,140,110,0.22)"]]);
}

// ---------- Drawing: hills, terraces, the spring ----------

// A dry-stone terrace wall (the old farming steps of the Jerusalem hills).
function mkmTerrace(ctx, th, R) {
  const t = MK.tile, x = th.x * t, w = th.w * t, y = th.y * t, rand = mkRand("ter" + th.n);
  const top = y + t * 0.18, bot = y + t * 0.98;
  mkmFootShade(ctx, x, bot, w, t * 0.35, 0.3);
  ctx.fillStyle = "#8f8574"; ctx.fillRect(x, top, w, bot - top);
  for (let yy = bot; yy > top; ) {
    const rh = t * (0.16 + rand() * 0.08);
    for (let xx = x - rand() * 10; xx < x + w; ) {
      const sw = t * (0.25 + rand() * 0.3);
      const col = mkmVary(["#d8cdb8", "#cbbfa6", "#e2d8c4", "#bfb39a"][Math.floor(rand() * 4)], rand, 0.06);
      ctx.fillStyle = "rgba(40,30,20,0.35)"; mkRoundRect(ctx, xx + 1.5, yy - rh + 1.5, sw - 1, rh - 1, 4); ctx.fill();
      ctx.fillStyle = col; mkRoundRect(ctx, xx + 0.5, yy - rh + 0.5, sw - 1.5, rh - 1.5, 4); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(xx + 2, yy - rh + 1.5, sw - 5, 1.2);
      xx += sw;
    }
    yy -= rh;
  }
  // grass hanging over the top, small plants in the cracks
  ctx.strokeStyle = "#7c8a44"; ctx.lineWidth = 1.2; ctx.beginPath();
  for (let px = x; px < x + w; px += 2.5) { ctx.moveTo(px, top + 2); ctx.lineTo(px + (rand() - 0.5) * 3, top - 3 - rand() * 4); ctx.moveTo(px, top); ctx.lineTo(px + 1, top + 3 + rand() * 3); }
  ctx.stroke();
  for (let i = 0; i < w / 40; i++) { const px = x + rand() * w, py = top + rand() * (bot - top); ctx.fillStyle = "#5f7a34"; mkEllipse(ctx, px, py, 3, 2); ctx.fill(); if (rand() < 0.4) { ctx.fillStyle = "#e85d75"; mkEllipse(ctx, px, py - 1, 1.2, 1.2); ctx.fill(); } }
}

// Stone steps (in a gap of a terrace, or an alley's stairs).
function mkmStairs(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t;
  const n = Math.max(3, Math.round(h / (t * 0.25)));
  for (let i = 0; i < n; i++) {
    const sy = y + i * h / n;
    ctx.fillStyle = "#e4d8c0"; ctx.fillRect(x + 2, sy, w - 4, h / n * 0.55);
    ctx.fillStyle = "#b9ab90"; ctx.fillRect(x + 2, sy + h / n * 0.55, w - 4, h / n * 0.45);
    ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.fillRect(x + 2, sy, w - 4, 1.2);
  }
  ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(x + 2, y, 3, h); ctx.fillRect(x + w - 5, y, 3, h);
}

// The spring: water coming out under a rock into a stone pool, ferns around it.
function mkmSpring(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t, rand = mkRand("spring");
  // the rock above
  ctx.fillStyle = "rgba(30,20,20,0.25)"; mkEllipse(ctx, x + w * 0.3, y + h * 0.3, w * 0.3, h * 0.3); ctx.fill();
  mkDrawStone(ctx, x + w * 0.22, y + h * 0.05, t * 1.5, { shape: "chunky", c: ["#cfc3aa", "#a99c84", "#e8dfcc"], pat: "speckle", gloss: 0.05 }, "springrock");
  // the stone rim and the water
  ctx.fillStyle = "#cbbd9f"; mkEllipse(ctx, x + w * 0.55, y + h * 0.62, w * 0.46, h * 0.36); ctx.fill();
  ctx.fillStyle = "#a89a7e"; mkEllipse(ctx, x + w * 0.55, y + h * 0.66, w * 0.46, h * 0.34); ctx.fill();
  const g = ctx.createRadialGradient(x + w * 0.5, y + h * 0.55, 2, x + w * 0.55, y + h * 0.62, w * 0.4);
  g.addColorStop(0, "#5fa8a0"); g.addColorStop(1, "#2f6a6a");
  ctx.fillStyle = g; mkEllipse(ctx, x + w * 0.55, y + h * 0.6, w * 0.4, h * 0.28); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) { mkEllipse(ctx, x + w * (0.4 + rand() * 0.3), y + h * (0.5 + rand() * 0.2), 5 + rand() * 8, 2 + rand() * 2); ctx.stroke(); }
  // the stream of water from the rock
  ctx.strokeStyle = "rgba(200,240,250,0.85)"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x + w * 0.3, y + h * 0.35); ctx.quadraticCurveTo(x + w * 0.36, y + h * 0.38, x + w * 0.38, y + h * 0.52); ctx.stroke();
  // ferns and maidenhair around
  for (let i = 0; i < 9; i++) { const px = x + rand() * w, py = y + h * (0.2 + rand() * 0.8); if (Math.hypot(px - x - w * 0.55, (py - y - h * 0.6) * 1.4) < w * 0.38) continue; mkmFern(ctx, px, py, 9 + rand() * 5, rand); }
}

function mkmFern(ctx, x, y, s, rand) {
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.45;
    ctx.strokeStyle = i % 2 ? "#4f7f34" : "#3c6a2a"; ctx.lineWidth = 1.3;
    const ex = x + Math.cos(a) * s, ey = y + Math.sin(a) * s * 0.8;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo((x + ex) / 2, Math.min(y, ey) - 2, ex, ey); ctx.stroke();
    for (let j = 1; j < 5; j++) { const px = x + (ex - x) * j / 5, py = y + (ey - y) * j / 5 - 1; ctx.fillStyle = "#5f9a3a"; mkEllipse(ctx, px, py, 2, 1, a + 1.2); ctx.fill(); }
  }
}

// The lumberjack's hut: stone walls, a tiled roof, firewood stacked by the wall, a lantern.
function mkmHut(ctx, th, R) {
  const t = MK.tile, rand = mkRand("hut");
  const fake = { ...th, face: 1.75, floors: 1, tone: 1, red: true };
  mkmHouse(ctx, fake, R);
  const x = th.x * t, B = (th.y + th.h) * t, w = th.w * t;
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4 - (j % 2); i++) mkmLogEnd(ctx, x + w - 34 + i * 8 + (j % 2) * 4, B - 5 - j * 7, 4, rand);
  // a chimney with smoke (the smoke moves: drawn every frame)
  ctx.fillStyle = "#8a7a6a"; ctx.fillRect(x + w * 0.25, th.y * t + 4, 9, 14); ctx.fillStyle = "#5a4a3a"; ctx.fillRect(x + w * 0.25 - 1, th.y * t + 3, 11, 3);
}

// The log pile: logs stacked in a pyramid, a sawhorse with a saw.
function mkmLogPile(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t, rand = mkRand("logs");
  mkmShadow(ctx, x + w * 0.55, y + h * 0.95, w * 0.55, t * 0.25, 0.25);
  const r = t * 0.17;
  for (let row = 0; row < 4; row++) {
    const n = 6 - row;
    for (let i = 0; i < n; i++) {
      const lx = x + t * 0.25 + i * r * 2 + row * r, ly = y + h - t * 0.3 - row * r * 1.7;
      ctx.fillStyle = "#6a4a2e"; ctx.fillRect(lx - t * 0.55, ly - r, t * 0.55, r * 2);
      ctx.fillStyle = "rgba(255,255,255,0.1)"; ctx.fillRect(lx - t * 0.55, ly - r, t * 0.55, 2);
      mkmLogEnd(ctx, lx, ly, r * 0.95, rand);
    }
  }
  // the sawhorse
  const sx = x + w - t * 0.6, sy = y + h - t * 0.2;
  ctx.strokeStyle = "#6a4a2e"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(sx - 10, sy); ctx.lineTo(sx, sy - 16); ctx.lineTo(sx + 10, sy); ctx.stroke();
  ctx.fillStyle = "#b07a44"; ctx.fillRect(sx - 14, sy - 20, 28, 6);
  ctx.fillStyle = "#9aa3a8"; mkmPoly(ctx, [[sx + 4, sy - 22], [sx + 22, sy - 30], [sx + 24, sy - 26], [sx + 6, sy - 18]]); ctx.fill();
  ctx.fillStyle = "#c0392b"; ctx.fillRect(sx + 20, sy - 33, 6, 5);
}

// The country road at the bottom of the hills.
function mkmRoad(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t;
  mkmGroundAsphalt(ctx, x, y + 4, w, h - 4, mkRand("road"));
  ctx.fillStyle = "#d8d2c4"; ctx.fillRect(x, y, w, 5); ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(x, y + 5, w, 2);
  ctx.fillStyle = "rgba(255,255,255,0.8)"; for (let px = x + 10; px < x + w; px += 40) ctx.fillRect(px, y + h * 0.6, 20, 2.5);
}

// The Old City wall: huge stones, battlements, Jaffa Gate and the Tower of David.
function mkmCityWall(ctx, th, R) {
  const t = MK.tile, W = th.w * t, H = th.h * t, rand = mkRand("wall");
  const skyH = t * 0.95, walkTop = t * 1.25, face = t * 1.55;
  mkmSky(ctx, W, skyH + 10, "#86c4ec", "#eaf2f2");
  // the Tower of David (the minaret of the Citadel) rising behind the wall
  const tx = th.tower * t;
  ctx.fillStyle = "#dcc89c"; ctx.fillRect(tx - t * 1.6, t * 0.35, t * 3.2, t * 1.2); // the citadel's mass
  for (let x = tx - t * 1.6; x < tx + t * 1.6; x += 8) ctx.fillRect(x, t * 0.28, 5, 5);
  ctx.fillStyle = "#e4d2aa"; ctx.fillRect(tx - t * 0.28, -t * 0.2, t * 0.56, t * 1.2);
  ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(tx + t * 0.12, -t * 0.2, t * 0.16, t * 1.2);
  ctx.fillStyle = "#cdb88c"; ctx.fillRect(tx - t * 0.36, t * 0.05, t * 0.72, 4); ctx.fillRect(tx - t * 0.36, t * 0.45, t * 0.72, 4);
  ctx.fillStyle = "#4a3a2a"; for (let k = 0; k < 3; k++) { ctx.fillRect(tx - t * 0.15 + k * 6, t * 0.18, 3, 7); }
  // the wall walk and battlements
  ctx.fillStyle = "#d9c69c"; ctx.fillRect(0, walkTop, W, face - walkTop + 2);
  ctx.fillStyle = "#e7d6b0";
  for (let x = 0; x < W; x += t * 0.42) { ctx.fillRect(x, skyH, t * 0.26, walkTop - skyH + 2); ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.fillRect(x + t * 0.22, skyH, t * 0.04, walkTop - skyH); ctx.fillStyle = "#e7d6b0"; }
  ctx.fillStyle = "rgba(60,40,20,0.25)"; ctx.fillRect(0, face - 4, W, 4);
  // the wall's face: huge old blocks
  mkmWallFace(ctx, 0, face, W, H - face, "#dcc9a2", "herod", rand);
  // arrow slits and caper bushes growing from the cracks
  for (let x = t * 1.5; x < W; x += t * 3.1) { if (Math.abs(x - th.gate * t - t) < t * 2.5) continue; ctx.fillStyle = "#3a2a1c"; ctx.fillRect(x, face + t * 0.4, 3, t * 0.45); ctx.fillRect(x - 3, face + t * 0.58, 9, 3); }
  for (let i = 0; i < 9; i++) { const px = rand() * W, py = face + t * (0.3 + rand() * 2.5); ctx.fillStyle = "#5f8a3a"; mkEllipse(ctx, px, py, 7, 4.5); ctx.fill(); ctx.fillStyle = "#79a04a"; mkEllipse(ctx, px - 2, py - 1.5, 4, 2.5); ctx.fill(); if (rand() < 0.6) { ctx.fillStyle = "#f6e6f2"; mkEllipse(ctx, px + 2, py - 1, 1.8, 1.8); ctx.fill(); } }
  // Jaffa Gate: a tower with a big arched opening
  const gx = th.gate * t, gw = t * 4;
  ctx.fillStyle = "#e0cda4"; ctx.fillRect(gx - 6, skyH - t * 0.35, gw + 12, H - skyH + t * 0.35);
  for (let x = gx - 6; x < gx + gw + 6; x += t * 0.38) { ctx.fillRect(x, skyH - t * 0.55, t * 0.24, t * 0.25); }
  mkmWallFace(ctx, gx, face - t * 0.3, gw, H - face + t * 0.3, "#e2cfa6", "herod", rand);
  ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(gx + gw, face - t * 0.3, 5, H - face + t * 0.3);
  const ax = gx + gw / 2, aw = t * 1.7, ay = H - t * 2.4;
  ctx.fillStyle = "#cbb68a"; ctx.beginPath(); ctx.moveTo(ax - aw / 2 - 8, H); ctx.lineTo(ax - aw / 2 - 8, ay + aw * 0.45); ctx.quadraticCurveTo(ax - aw / 2 - 8, ay - 10, ax, ay - 16); ctx.quadraticCurveTo(ax + aw / 2 + 8, ay - 10, ax + aw / 2 + 8, ay + aw * 0.45); ctx.lineTo(ax + aw / 2 + 8, H); ctx.fill();
  const gg = ctx.createLinearGradient(0, ay, 0, H); gg.addColorStop(0, "#1c140e"); gg.addColorStop(1, "#4a3826");
  ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(ax - aw / 2, H); ctx.lineTo(ax - aw / 2, ay + aw * 0.45); ctx.quadraticCurveTo(ax - aw / 2, ay, ax, ay - 6); ctx.quadraticCurveTo(ax + aw / 2, ay, ax + aw / 2, ay + aw * 0.45); ctx.lineTo(ax + aw / 2, H); ctx.fill();
  mkmSpot(ctx, ax + aw * 0.25, H - t * 0.6, aw * 0.35, t * 0.5, "#ffe7b0", 0.4); // light from the other side
  ctx.fillStyle = "#efe2c4"; mkRoundRect(ctx, ax - t * 0.6, ay - t * 0.75, t * 1.2, t * 0.38, 3); ctx.fill(); // the old inscription
  ctx.strokeStyle = "rgba(90,70,40,0.6)"; ctx.lineWidth = 0.8; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(ax - t * 0.5, ay - t * 0.66 + i * 4); ctx.bezierCurveTo(ax - t * 0.2, ay - t * 0.7 + i * 4, ax + t * 0.1, ay - t * 0.6 + i * 4, ax + t * 0.5, ay - t * 0.66 + i * 4); ctx.stroke(); }
  mkmFootShade(ctx, 0, H, W, t * 0.45, 0.32);
}

// ---------- Drawing: little things ----------

// A wooden crate seen from the front (x, y = its bottom middle).
function mkmCrate(ctx, x, y, w, h, fill, rand) {
  ctx.fillStyle = "rgba(20,12,30,0.25)"; ctx.fillRect(x - w / 2 + 4, y - 2, w, 5);
  ctx.fillStyle = "#7a4e2a"; ctx.fillRect(x - w / 2, y - h, w, h);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = mkmVary("#b07a44", rand, 0.08); ctx.fillRect(x - w / 2 + 1, y - h + 1 + i * h / 3, w - 2, h / 3 - 2.5); }
  ctx.fillStyle = "#6a4222"; ctx.fillRect(x - w / 2, y - h, 2.5, h); ctx.fillRect(x + w / 2 - 2.5, y - h, 2.5, h);
  ctx.fillStyle = "rgba(255,230,190,0.25)"; ctx.fillRect(x - w / 2, y - h, w, 1.2);
  if (fill) { for (let i = 0; i < 5; i++) { const c2 = mkmVary(fill, rand, 0.1); ctx.fillStyle = c2; mkEllipse(ctx, x - w * 0.35 + i * w * 0.17, y - h - 2 + (i % 2) * 1.5, w * 0.11, w * 0.1); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.4)"; mkEllipse(ctx, x - w * 0.37 + i * w * 0.17, y - h - 3.5 + (i % 2) * 1.5, w * 0.04, w * 0.03); ctx.fill(); } }
}
// A sack (burlap or plastic weave).
function mkmSack(ctx, x, y, w, h, col, rand) {
  ctx.fillStyle = "rgba(20,12,30,0.25)"; mkEllipse(ctx, x + 4, y, w * 0.55, 3); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - w * 0.45, y); ctx.quadraticCurveTo(x - w * 0.6, y - h * 0.6, x - w * 0.38, y - h); ctx.lineTo(x + w * 0.38, y - h); ctx.quadraticCurveTo(x + w * 0.6, y - h * 0.6, x + w * 0.45, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(x + w * 0.1, y - h, w * 0.32, h);
  ctx.fillStyle = mkmMix(col, "#ffffff", 0.25); mkEllipse(ctx, x, y - h, w * 0.4, h * 0.12); ctx.fill();
  ctx.strokeStyle = "rgba(60,40,20,0.3)"; ctx.lineWidth = 0.7; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x - w * 0.35, y - h * (0.2 + i * 0.2)); ctx.lineTo(x + w * 0.4, y - h * (0.22 + i * 0.2)); ctx.stroke(); }
}
// A pot with a plant (geraniums, basil, a little lemon tree, a cactus…).
function mkmPot(ctx, x, y, s, kind, rand) {
  ctx.fillStyle = "rgba(20,12,30,0.25)"; mkEllipse(ctx, x + s * 0.2, y, s * 0.45, s * 0.12); ctx.fill();
  const pc = kind === "blue" ? "#3a6ea5" : kind === "white" ? "#eeeae0" : "#b5653a";
  ctx.fillStyle = pc; mkmPoly(ctx, [[x - s * 0.32, y - s * 0.5], [x + s * 0.32, y - s * 0.5], [x + s * 0.24, y], [x - s * 0.24, y]]); ctx.fill();
  ctx.fillStyle = mkmMix(pc, "#ffffff", 0.2); ctx.fillRect(x - s * 0.36, y - s * 0.56, s * 0.72, s * 0.1);
  ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(x + s * 0.08, y - s * 0.46, s * 0.18, s * 0.44);
  const k = rand();
  if (k < 0.45) { // geraniums
    for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? "#4f8a34" : "#3c7028"; mkEllipse(ctx, x + (rand() - 0.5) * s * 0.6, y - s * 0.62 - rand() * s * 0.25, s * 0.16, s * 0.12); ctx.fill(); }
    for (let i = 0; i < 4; i++) { ctx.fillStyle = ["#e23b45", "#f05b7a", "#d62a5a"][i % 3]; mkEllipse(ctx, x + (rand() - 0.5) * s * 0.5, y - s * 0.8 - rand() * s * 0.2, s * 0.09, s * 0.08); ctx.fill(); }
  } else if (k < 0.7) { // basil / mint
    for (let i = 0; i < 10; i++) { ctx.fillStyle = mkmVary("#5f9a3a", rand, 0.15); mkEllipse(ctx, x + (rand() - 0.5) * s * 0.55, y - s * 0.6 - rand() * s * 0.35, s * 0.08, s * 0.06, rand() * 3); ctx.fill(); }
  } else if (k < 0.85) { // a cactus
    ctx.fillStyle = "#4c8a4a"; mkRoundRect(ctx, x - s * 0.08, y - s * 1.15, s * 0.16, s * 0.62, s * 0.08); ctx.fill(); mkRoundRect(ctx, x + s * 0.06, y - s * 0.95, s * 0.12, s * 0.25, s * 0.06); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(x - s * 0.05, y - s * 1.1, 1, s * 0.5);
  } else { // a little lemon tree
    ctx.fillStyle = "#5a4a3a"; ctx.fillRect(x - 1, y - s * 0.95, 2, s * 0.45);
    mkmCanopy(ctx, x, y - s * 1.1, s * 0.35, s * 0.3, ["#26491f", "#3a6a2c", "#5f9441"], rand, { n: 5, dots: { n: 4, c: ["#f2d42a"], r: 1.8 } });
  }
}
// A bench (wood slats on iron legs), w = its width.
function mkmBench(ctx, x, y, w, rand, col = "#9a6a3a") {
  ctx.fillStyle = "rgba(20,12,30,0.25)"; ctx.fillRect(x + 6, y - 3, w, 6);
  ctx.fillStyle = "#2f2f30"; ctx.fillRect(x + 4, y - 14, 3, 14); ctx.fillRect(x + w - 7, y - 14, 3, 14);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = mkmVary(col, rand, 0.08); ctx.fillRect(x, y - 16 + i * 4, w, 3); }
  for (let i = 0; i < 3; i++) { ctx.fillStyle = mkmVary(col, rand, 0.08); ctx.fillRect(x, y - 30 + i * 4.5, w, 3.5); }
  ctx.fillStyle = "#2f2f30"; ctx.fillRect(x + 4, y - 31, 3, 18); ctx.fillRect(x + w - 7, y - 31, 3, 18);
}

// A little thing standing on one square (or two): th.p says which.
function mkmProp(ctx, th, R, part) {
  const t = MK.tile, rand = mkRand("prop" + th.n + R.z.id), c = R.z.country;
  const x = th.x * t, y = th.y * t, cx = x + t / 2, fy = y + t * 0.85, s = th.s || 1;
  const p = th.p;
  const over = part === "over";
  switch (p) {
    case "drain": if (!over) { ctx.fillStyle = "#6f6a60"; mkRoundRect(ctx, cx - 9, y + t * 0.4, 18, 10, 2); ctx.fill(); ctx.fillStyle = "#2b2824"; for (let i = 0; i < 5; i++) ctx.fillRect(cx - 7 + i * 3.4, y + t * 0.4 + 2, 1.8, 6); } break;
    case "leaves": if (!over) for (let i = 0; i < 6; i++) { ctx.fillStyle = ["#c98a3a", "#a66a2a", "#7aa04a", "#d8b46a"][i % 4]; mkEllipse(ctx, cx + (rand() - 0.5) * t * 0.8, y + t * (0.3 + rand() * 0.5), 3, 1.6, rand() * 3); ctx.fill(); } break;
    case "catbowl": if (!over) { ctx.fillStyle = "#3a6ea5"; mkEllipse(ctx, cx, fy - 3, 7, 3.5); ctx.fill(); ctx.fillStyle = "#8a5a32"; mkEllipse(ctx, cx, fy - 4, 5, 2); ctx.fill(); ctx.fillStyle = "#e8e4da"; mkEllipse(ctx, cx + 12, fy - 2, 6, 3); ctx.fill(); ctx.fillStyle = "#9fd3e8"; mkEllipse(ctx, cx + 12, fy - 3, 4.5, 1.8); ctx.fill(); } break;
    case "bin": if (!over) {
      mkmShadow(ctx, cx + 3, fy, 11, 4);
      const col = c === "il" ? "#3f7a4a" : c === "de" ? "#f28c28" : c === "us" ? "#2f4f4f" : "#5a5a5a";
      ctx.fillStyle = col; mkmPoly(ctx, [[cx - 9, fy - 24], [cx + 9, fy - 24], [cx + 7, fy], [cx - 7, fy]]); ctx.fill();
      ctx.fillStyle = mkmMix(col, "#ffffff", 0.2); ctx.fillRect(cx - 10, fy - 27, 20, 4); ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(cx + 2, fy - 23, 5, 22);
    } break;
    case "bench": if (!over) mkmBench(ctx, x + 4, fy, t * (th.w2 ? 2 : 1) - 8, rand, c === "de" ? "#3f6a4a" : "#9a6a3a"); break;
    case "pots": if (!over) { mkmPot(ctx, cx - 10, fy, 18, "terra", rand); mkmPot(ctx, cx + 9, fy + 2, 14, rand() < 0.5 ? "blue" : "white", rand); mkmPot(ctx, cx, fy - 8, 12, "terra", rand); } break;
    case "planter": if (!over) {
      mkmShadow(ctx, cx + 4, fy, t * 0.45, t * 0.12);
      ctx.fillStyle = "#cbbd9f"; ctx.fillRect(cx - t * 0.4, fy - t * 0.42, t * 0.8, t * 0.42);
      ctx.fillStyle = "#e0d4ba"; ctx.fillRect(cx - t * 0.44, fy - t * 0.48, t * 0.88, 6);
      ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.fillRect(cx + t * 0.15, fy - t * 0.42, t * 0.25, t * 0.42);
      for (let i = 0; i < 10; i++) { ctx.fillStyle = mkmVary("#4f8a34", rand, 0.15); mkEllipse(ctx, cx + (rand() - 0.5) * t * 0.75, fy - t * 0.55 - rand() * 8, 6, 4.5); ctx.fill(); }
      for (let i = 0; i < 6; i++) { ctx.fillStyle = ["#e23b45", "#f2c14e", "#e85d9a", "#ffffff"][Math.floor(rand() * 4)]; mkEllipse(ctx, cx + (rand() - 0.5) * t * 0.7, fy - t * 0.6 - rand() * 8, 2.4, 2.2); ctx.fill(); }
    } break;
    case "olivepot": case "palm": case "lamppost": case "parasol": case "flag": case "totem": {
      if (p === "olivepot") {
        if (!over) { mkmShadow(ctx, cx + 6, fy, t * 0.5, t * 0.14); ctx.fillStyle = "#b5653a"; mkmPoly(ctx, [[cx - 15, fy - 22], [cx + 15, fy - 22], [cx + 11, fy], [cx - 11, fy]]); ctx.fill(); ctx.fillStyle = "#c9774a"; ctx.fillRect(cx - 17, fy - 25, 34, 5); ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(cx + 4, fy - 21, 8, 20); mkmTrunk(ctx, cx, fy - 22, t * 0.55, 4, 2, 3, "#7a7166", rand, true); }
        else mkmCanopy(ctx, cx + 3, fy - t * 0.95, t * 0.55, t * 0.38, ["#5a684a", "#86946c", "#bcc6a4"], rand, { n: 7, leaf: 1.3, dots: { n: 6, c: ["#3a2a40"], r: 1.2 } });
      } else if (p === "palm") mkmPalm(ctx, cx, fy, s * 0.95, mkRand("palm" + th.n), over ? "crown" : "trunk");
      else if (p === "lamppost") {
        if (!over) { mkmShadow(ctx, cx + 10, fy, 10, 3); ctx.fillStyle = "#2b2b2d"; ctx.fillRect(cx - 2.5, fy - t * 1.0, 5, t * 1.0); ctx.fillRect(cx - 5, fy - 6, 10, 6); }
        else { ctx.fillStyle = "#2b2b2d"; ctx.fillRect(cx - 1.8, fy - t * 1.85, 3.6, t * 0.9); mkmPoly(ctx, [[cx - 7, fy - t * 1.85], [cx + 7, fy - t * 1.85], [cx + 4, fy - t * 2.05], [cx - 4, fy - t * 2.05]]); ctx.fill(); ctx.fillStyle = "#ffe6a8"; mkmPoly(ctx, [[cx - 6, fy - t * 1.85], [cx + 6, fy - t * 1.85], [cx + 5, fy - t * 1.62], [cx - 5, fy - t * 1.62]]); ctx.fill(); ctx.fillStyle = "#2b2b2d"; ctx.fillRect(cx - 7, fy - t * 1.62, 14, 2.5); ctx.fillRect(cx - 1, fy - t * 2.2, 2, 4); }
      } else if (p === "parasol") {
        if (!over) { mkmShadow(ctx, cx + t * 0.4, fy - 4, t * 0.6, t * 0.2, 0.22); ctx.fillStyle = "#8a7a62"; ctx.fillRect(cx - 1.5, fy - t * 1.4, 3, t * 1.4); if (R.z.id !== "nature") { ctx.fillStyle = "#f2e6c8"; mkRoundRect(ctx, cx - t * 0.35, fy - 8, t * 0.7, 9, 3); ctx.fill(); ctx.fillStyle = ["#e63946", "#2a9d8f", "#457b9d"][th.n % 3]; for (let i = 0; i < 4; i++) ctx.fillRect(cx - t * 0.33 + i * t * 0.18, fy - 7, t * 0.08, 7); } }
        else {
          const straw = R.z.id === "nature";
          const cols = straw ? ["#c9a46a", "#b8924f"] : [["#e63946", "#fff"], ["#2a9d8f", "#fff"], ["#f4a261", "#fff"], ["#457b9d", "#fff"]][th.n % 4];
          const r = t * 0.72, top = fy - t * 1.5;
          for (let i = 0; i < 10; i++) { ctx.fillStyle = cols[i % 2]; ctx.beginPath(); ctx.moveTo(cx, top - r * 0.25); ctx.ellipse(cx, top, r, r * 0.45, 0, Math.PI + i * Math.PI / 10, Math.PI + (i + 1) * Math.PI / 10); ctx.closePath(); ctx.fill(); }
          if (straw) { ctx.strokeStyle = "rgba(120,90,40,0.5)"; ctx.lineWidth = 1; for (let i = 0; i < 20; i++) { const a = Math.PI + i * Math.PI / 20; ctx.beginPath(); ctx.moveTo(cx, top - r * 0.25); ctx.lineTo(cx + Math.cos(a) * r, top + Math.sin(a) * r * 0.45 + 3); ctx.stroke(); } ctx.fillStyle = "#b8924f"; for (let px = cx - r; px < cx + r; px += 3) ctx.fillRect(px, top - 1, 2, 4 + rand() * 3); }
          ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.beginPath(); ctx.ellipse(cx, top, r, r * 0.45, 0, Math.PI * 1.5, Math.PI * 2); ctx.lineTo(cx, top); ctx.fill();
          ctx.fillStyle = "#8a7a62"; mkEllipse(ctx, cx, top - r * 0.27, 2.5, 2); ctx.fill();
        }
      } else if (p === "flag") {
        if (!over) { mkmShadow(ctx, cx + 10, fy, 12, 4); ctx.fillStyle = "#cfc7b6"; ctx.fillRect(cx - 9, fy - 8, 18, 8); ctx.fillStyle = "#8a8a8a"; ctx.fillRect(cx - 1.5, fy - t * 1.2, 3, t * 1.2); }
        else { ctx.fillStyle = "#8a8a8a"; ctx.fillRect(cx - 1.5, fy - t * 3.2, 3, t * 2.05); ctx.fillStyle = "#d9a92e"; mkEllipse(ctx, cx, fy - t * 3.2, 3, 3); ctx.fill(); }
      } else if (p === "totem") {
        if (!over) { mkmShadow(ctx, cx + 10, fy, 12, 4); }
        const top = over ? fy - t * 2.6 : fy - t * 1.0, bot = over ? fy - t * 1.0 : fy;
        ctx.fillStyle = "#8a5a3a"; ctx.fillRect(cx - 7, top, 14, bot - top);
        for (let yy = top; yy < bot; yy += 14) { ctx.fillStyle = ["#c0392b", "#2a6f6a", "#e9c46a", "#1d1d1d"][Math.floor((yy - top) / 14) % 4]; ctx.fillRect(cx - 7, yy + 3, 14, 4); ctx.fillStyle = "#fff"; ctx.fillRect(cx - 4, yy + 8, 3, 3); ctx.fillRect(cx + 1, yy + 8, 3, 3); }
        if (over) { ctx.fillStyle = "#2a6f6a"; mkmPoly(ctx, [[cx - 20, top + 6], [cx, top - 4], [cx + 20, top + 6], [cx, top + 10]]); ctx.fill(); }
      }
    } break;
    case "scooter": if (!over) {
      mkmShadow(ctx, cx + 6, fy, t * 0.45, 4);
      ctx.fillStyle = "#2b2b2b"; mkEllipse(ctx, cx - 12, fy - 5, 5, 5); ctx.fill(); mkEllipse(ctx, cx + 12, fy - 5, 5, 5); ctx.fill();
      ctx.fillStyle = "#d84a3a"; mkRoundRect(ctx, cx - 14, fy - 16, 22, 9, 4); ctx.fill(); ctx.fillStyle = "#b03a2a"; ctx.fillRect(cx + 6, fy - 24, 5, 16);
      ctx.fillStyle = "#2b2b2b"; ctx.fillRect(cx - 12, fy - 19, 12, 4); ctx.fillRect(cx + 4, fy - 26, 12, 2.5);
      ctx.fillStyle = "#e8eef2"; mkEllipse(ctx, cx + 12, fy - 22, 2.5, 2); ctx.fill();
    } break;
    case "sheshbesh": if (!over) { // a little table with a backgammon board and two stools
      mkmShadow(ctx, cx + 6, fy, t * 0.5, 5);
      for (const sx of [cx - 20, cx + 20]) { ctx.fillStyle = "#6a4a2e"; ctx.fillRect(sx - 1, fy - 10, 2, 10); ctx.fillStyle = "#c7a46a"; mkEllipse(ctx, sx, fy - 11, 6, 2.5); ctx.fill(); }
      ctx.fillStyle = "#4a3426"; ctx.fillRect(cx - 9, fy - 16, 3, 16); ctx.fillRect(cx + 6, fy - 16, 3, 16);
      ctx.fillStyle = "#7a4e2a"; ctx.fillRect(cx - 14, fy - 20, 28, 6);
      ctx.fillStyle = "#c99a5a"; ctx.fillRect(cx - 12, fy - 22, 24, 8); ctx.fillStyle = "#5a3a20"; ctx.fillRect(cx - 0.6, fy - 22, 1.2, 8);
      for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? "#3a2a1a" : "#e9dcc0"; mkmPoly(ctx, [[cx - 12 + i * 2, fy - 22], [cx - 10 + i * 2, fy - 22], [cx - 11 + i * 2, fy - 18]]); ctx.fill(); mkmPoly(ctx, [[cx + 0.6 + i * 2, fy - 14], [cx + 2.6 + i * 2, fy - 14], [cx + 1.6 + i * 2, fy - 18]]); ctx.fill(); }
      for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? "#f4efe4" : "#b8322a"; mkEllipse(ctx, cx - 7 + i * 4.5, fy - 17.5 - (i % 2), 1.6, 1.2); ctx.fill(); }
      ctx.fillStyle = "#fff"; ctx.fillRect(cx + 4, fy - 21, 2.5, 2.5); ctx.fillRect(cx + 7.5, fy - 20, 2.5, 2.5);
    } break;
    case "rock": if (!over) mkmBoulder(ctx, cx, fy - 2, t * 0.8 * s, R.z.country === "mx" ? ["#e0b48a", "#c08a62", "#8a5a3e"] : R.z.country === "us" ? ["#b8b8b0", "#8a8a84", "#5a5a58"] : ["#efe6d2", "#cdbf9f", "#9a8a6a"], mkRand("rock" + th.n)); break;
    case "goat": if (!over) {
      mkmShadow(ctx, cx + 4, fy, 16, 4);
      ctx.fillStyle = "#f2efe8"; mkEllipse(ctx, cx, fy - 13, 13, 7); ctx.fill();
      ctx.fillStyle = "#e2ddd2"; ctx.fillRect(cx - 9, fy - 9, 3, 9); ctx.fillRect(cx - 3, fy - 8, 3, 8); ctx.fillRect(cx + 4, fy - 9, 3, 9); ctx.fillRect(cx + 9, fy - 8, 3, 8);
      ctx.fillStyle = "#f6f3ee"; mkEllipse(ctx, cx + 14, fy - 20, 5, 4.5, 0.4); ctx.fill();
      ctx.fillStyle = "#8a7a6a"; ctx.beginPath(); ctx.moveTo(cx + 13, fy - 24); ctx.quadraticCurveTo(cx + 9, fy - 30, cx + 7, fy - 27); ctx.lineWidth = 1.6; ctx.strokeStyle = "#8a7a6a"; ctx.stroke();
      ctx.fillStyle = "#2b2321"; mkEllipse(ctx, cx + 16, fy - 21, 1, 1); ctx.fill(); ctx.fillStyle = "#e2ddd2"; mkEllipse(ctx, cx + 17, fy - 15, 1.6, 2.5); ctx.fill();
      ctx.strokeStyle = "#8a6a4a"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(cx + 12, fy - 17); ctx.quadraticCurveTo(cx - 6, fy - 4, cx - 22, fy - 8); ctx.stroke();
    } break;
    case "hives": if (!over) for (let i = 0; i < 2; i++) {
      const hx = cx - 10 + i * 20, hy = fy - (i % 2) * 2;
      mkmShadow(ctx, hx + 3, hy, 9, 3);
      ctx.fillStyle = "#e9c46a"; ctx.fillRect(hx - 8, hy - 18, 16, 18); ctx.fillStyle = "#d4a84a"; ctx.fillRect(hx - 8, hy - 12, 16, 2); ctx.fillRect(hx - 8, hy - 6, 16, 2);
      ctx.fillStyle = "#f6f0e0"; ctx.fillRect(hx - 9, hy - 21, 18, 4); ctx.fillStyle = "#3a2a1a"; ctx.fillRect(hx - 3, hy - 3, 6, 2);
    } break;
    case "shower": if (!over) {
      mkmShadow(ctx, cx + 8, fy, 10, 3);
      ctx.fillStyle = "#d8d2c4"; mkEllipse(ctx, cx, fy - 2, 12, 5); ctx.fill(); ctx.fillStyle = "#b8c8cc"; mkEllipse(ctx, cx, fy - 2, 9, 3.5); ctx.fill();
      ctx.fillStyle = "#e9ecee"; ctx.fillRect(cx - 2, fy - t * 1.25, 4, t * 1.22); ctx.fillRect(cx - 2, fy - t * 1.25, 12, 3); ctx.fillStyle = "#c9cdd0"; mkEllipse(ctx, cx + 10, fy - t * 1.2, 4, 2); ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.fillRect(cx + 1, fy - t * 1.22, 1, t * 1.2);
    } break;
    case "strandkorb": if (!over) {
      mkmShadow(ctx, cx + 8, fy, t * 0.42, t * 0.12);
      ctx.fillStyle = "#d9c08a"; mkRoundRect(ctx, cx - t * 0.36, fy - t * 0.85, t * 0.72, t * 0.85, t * 0.16); ctx.fill();
      ctx.strokeStyle = "rgba(120,90,40,0.4)"; ctx.lineWidth = 0.7; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(cx - t * 0.34, fy - t * 0.8 + i * 5); ctx.lineTo(cx + t * 0.34, fy - t * 0.8 + i * 5); ctx.stroke(); }
      ctx.fillStyle = th.n % 2 ? "#3a7bd5" : "#e63946"; mkRoundRect(ctx, cx - t * 0.28, fy - t * 0.74, t * 0.56, t * 0.42, t * 0.12); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 2; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(cx - t * 0.28 + i * t * 0.14, fy - t * 0.74); ctx.lineTo(cx - t * 0.28 + i * t * 0.14, fy - t * 0.32); ctx.stroke(); }
      ctx.fillStyle = "#c8a86a"; ctx.fillRect(cx - t * 0.32, fy - t * 0.3, t * 0.64, 6);
    } break;
    case "driftwood": if (!over) {
      mkmShadow(ctx, cx + 6, fy - 2, t * 0.6, 5);
      ctx.fillStyle = "#a89a86"; mkRoundRect(ctx, cx - t * 0.6, fy - 11, t * 1.2, 10, 5); ctx.fill();
      ctx.fillStyle = "#c8bca8"; mkRoundRect(ctx, cx - t * 0.58, fy - 11, t * 1.15, 4, 2); ctx.fill();
      ctx.strokeStyle = "rgba(80,60,40,0.35)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(cx - t * 0.5, fy - 6); ctx.lineTo(cx + t * 0.4, fy - 5); ctx.stroke();
      ctx.fillStyle = "#d8ccb6"; mkEllipse(ctx, cx + t * 0.58, fy - 6, 3, 5); ctx.fill();
    } break;
    case "firepit": if (!over) { ctx.fillStyle = "#8a8378"; for (let i = 0; i < 8; i++) { const a = i * 0.785; mkEllipse(ctx, cx + Math.cos(a) * 11, fy - 6 + Math.sin(a) * 5, 4, 3); ctx.fill(); } ctx.fillStyle = "#3a2a20"; mkEllipse(ctx, cx, fy - 6, 8, 3.5); ctx.fill(); ctx.fillStyle = "#6a4426"; ctx.fillRect(cx - 7, fy - 8, 14, 2.5); } break;
    case "lounger": if (!over) {
      mkmShadow(ctx, cx + 6, fy, t * 0.45, 5);
      ctx.fillStyle = "#e9ecee"; ctx.fillRect(cx - t * 0.4, fy - 7, t * 0.8, 3); ctx.save(); ctx.translate(cx - t * 0.4, fy - 6); ctx.rotate(-0.5); ctx.fillRect(0, -2, t * 0.3, 3); ctx.restore();
      ctx.fillStyle = "#2a9d8f"; ctx.fillRect(cx - t * 0.3, fy - 9, t * 0.65, 3);
      ctx.fillStyle = "#c9cdd0"; ctx.fillRect(cx - t * 0.35, fy - 4, 2, 4); ctx.fillRect(cx + t * 0.32, fy - 4, 2, 4);
    } break;
    case "boat": if (!over) {
      mkmShadow(ctx, cx + 6, fy, t * 0.7, 6);
      ctx.fillStyle = "#2f6f9a"; ctx.beginPath(); ctx.moveTo(cx - t * 0.75, fy - 14); ctx.lineTo(cx + t * 0.75, fy - 14); ctx.quadraticCurveTo(cx + t * 0.7, fy, cx + t * 0.4, fy); ctx.lineTo(cx - t * 0.5, fy); ctx.quadraticCurveTo(cx - t * 0.75, fy - 2, cx - t * 0.75, fy - 14); ctx.fill();
      ctx.fillStyle = "#f4efe4"; ctx.fillRect(cx - t * 0.75, fy - 14, t * 1.5, 3); ctx.fillStyle = "#c0392b"; ctx.fillRect(cx - t * 0.6, fy - 7, t * 1.2, 2);
      ctx.fillStyle = "#8a6a44"; ctx.fillRect(cx - t * 0.6, fy - 16, t * 1.2, 2);
    } break;
    case "bikes": if (!over) {
      for (let i = 0; i < 3; i++) {
        const bx = cx - 14 + i * 14, by = fy - i;
        ctx.strokeStyle = "#2b2b2b"; ctx.lineWidth = 1.5; mkEllipse(ctx, bx - 6, by - 6, 6, 6); ctx.stroke(); mkEllipse(ctx, bx + 6, by - 6, 6, 6); ctx.stroke();
        ctx.strokeStyle = ["#c0392b", "#2a6f9a", "#2f8a5a"][i]; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(bx - 6, by - 6); ctx.lineTo(bx, by - 13); ctx.lineTo(bx + 6, by - 6); ctx.moveTo(bx, by - 13); ctx.lineTo(bx + 5, by - 14); ctx.stroke();
      }
    } break;
    case "agave": case "cactus": case "pepper": case "fern": case "bush": if (!over) {
      mkmShadow(ctx, cx + 5, fy, t * 0.4 * s, t * 0.12);
      if (p === "agave") for (let i = 0; i < 11; i++) { const a = -Math.PI / 2 + (i - 5) * 0.28; ctx.save(); ctx.translate(cx, fy - 2); ctx.rotate(a); ctx.fillStyle = i % 2 ? "#6f9f8a" : "#5f8f7a"; mkEllipse(ctx, t * 0.26 * s, 0, t * 0.28 * s, 3.2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fillRect(4, -0.6, t * 0.4 * s, 1.2); ctx.restore(); }
      else if (p === "cactus") { ctx.fillStyle = "#4c8a4a"; mkRoundRect(ctx, cx - 5, fy - t * 0.95 * s, 10, t * 0.95 * s, 5); ctx.fill(); mkRoundRect(ctx, cx - 15, fy - t * 0.65 * s, 7, t * 0.3 * s, 3.5); ctx.fill(); ctx.fillRect(cx - 13, fy - t * 0.4 * s, 10, 5); mkRoundRect(ctx, cx + 8, fy - t * 0.75 * s, 7, t * 0.35 * s, 3.5); ctx.fill(); ctx.fillRect(cx + 3, fy - t * 0.45 * s, 10, 5); ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.fillRect(cx - 3, fy - t * 0.9 * s, 2, t * 0.8 * s); if (rand() < 0.5) { ctx.fillStyle = "#e85d75"; mkEllipse(ctx, cx, fy - t * 0.97 * s, 3.5, 3); ctx.fill(); } }
      else if (p === "fern") mkmFern(ctx, cx, fy - 2, 16 * s, rand);
      else { mkmCanopy(ctx, cx, fy - t * 0.3 * s, t * 0.4 * s, t * 0.3 * s, ["#3a5f2a", "#55803a", "#82aa58"], rand, { n: 5, dots: p === "pepper" ? { n: 10, c: ["#d83a3a"], r: 1.6 } : null }); }
    } break;
    case "carpets": case "lamps": case "spicesacks": case "ceramics": if (!over) {
      // souk displays standing out in the alley
      if (p === "carpets") { for (let i = 0; i < 3; i++) { ctx.fillStyle = ["#8a2a2a", "#2a4a7a", "#a8742a"][i]; ctx.fillRect(x + 6 + i * 11, fy - t * 1.1, 10, t * 1.1); ctx.fillStyle = "rgba(255,240,200,0.5)"; for (let k = 0; k < 5; k++) { mkmPoly(ctx, [[x + 11 + i * 11, fy - t + k * 9], [x + 14 + i * 11, fy - t + k * 9 + 4], [x + 11 + i * 11, fy - t + k * 9 + 8], [x + 8 + i * 11, fy - t + k * 9 + 4]]); ctx.fill(); } ctx.fillStyle = "#e9dcc0"; ctx.fillRect(x + 6 + i * 11, fy - 2, 10, 2); } }
      else if (p === "lamps") { ctx.fillStyle = "#5a3a20"; ctx.fillRect(cx - 1, fy - t * 1.2, 2, t * 1.2); ctx.fillRect(cx - 16, fy - t * 1.2, 32, 2); for (let i = 0; i < 4; i++) mkmLantern(ctx, cx - 14 + i * 9.3, fy - t * 1.15 + (i % 2) * 6, 4, ["#d9a92e", "#c0392b", "#2a9d8f", "#7b3fa0"][i]); }
      else if (p === "spicesacks") { for (let i = 0; i < 3; i++) { const col = ["#d8452a", "#e8a82a", "#5f8a3a"][i]; mkmSack(ctx, x + 10 + i * 14, fy, 13, 14, "#c8a670", rand); ctx.fillStyle = col; mkEllipse(ctx, x + 10 + i * 14, fy - 15, 5.5, 3); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + 5 + i * 14, fy - 15); ctx.lineTo(x + 10 + i * 14, fy - 24); ctx.lineTo(x + 15 + i * 14, fy - 15); ctx.fill(); } }
      else { for (let i = 0; i < 4; i++) { const px = x + 8 + i * 10, py = fy - (i % 2) * 4; ctx.fillStyle = "#2a5a9a"; mkEllipse(ctx, px, py - 6, 5, 6); ctx.fill(); ctx.fillStyle = "#f4efe4"; mkEllipse(ctx, px, py - 6, 3, 3.6); ctx.fill(); ctx.fillStyle = "#2a8a6a"; mkEllipse(ctx, px, py - 6, 1.4, 1.4); ctx.fill(); ctx.fillStyle = "#2a5a9a"; ctx.fillRect(px - 2, py - 14, 4, 3); } }
    } break;
  }
}

// Stacks of crates and sacks between the stalls.
function mkmHeap(ctx, th, R) {
  const t = MK.tile, rand = mkRand("heap" + th.n + R.z.id), c = R.z.country;
  const x = th.x * t, w = th.w * t, B = (th.y + th.h) * t;
  ctx.fillStyle = "rgba(30,20,10,0.15)"; ctx.fillRect(x, B - t * 1.8, w, t * 1.75);
  const fruit = ["#d23a2c", "#ee8a2a", "#f2c230", "#5f9a3a", "#7b3fa0", "#e98bb0"];
  if (c === "de") { // flea market: boxes of records, an old armchair, a lamp
    for (let i = 0; i < w / t; i++) { const bx = x + t * (i + 0.5); ctx.fillStyle = "#c9a57a"; ctx.fillRect(bx - 15, B - 24, 30, 20); ctx.fillStyle = "#a8845a"; ctx.fillRect(bx - 15, B - 24, 30, 4); for (let k = 0; k < 6; k++) { ctx.fillStyle = ["#2b2b2b", "#c0392b", "#2a6f9a", "#e9c46a"][k % 4]; ctx.fillRect(bx - 13 + k * 4.5, B - 30, 3.5, 8); } }
    if (w > t * 1.5) { ctx.fillStyle = "#8a3a4a"; mkRoundRect(ctx, x + w / 2 - 16, B - t * 1.2, 32, 22, 6); ctx.fill(); ctx.fillStyle = "#a84a5a"; mkRoundRect(ctx, x + w / 2 - 12, B - t * 1.2 + 4, 24, 10, 4); ctx.fill(); }
    return;
  }
  // a tower of crates with fruit, some sacks, a hand truck
  const n = Math.max(1, Math.round(w / (t * 0.62)));
  for (let i = 0; i < n; i++) {
    const cxp = x + (i + 0.5) * w / n;
    const levels = 1 + Math.floor(rand() * 3);
    for (let l = 0; l < levels; l++) mkmCrate(ctx, cxp + (rand() - 0.5) * 4, B - 2 - l * t * 0.34, w / n - 4, t * 0.32, l === levels - 1 ? fruit[Math.floor(rand() * fruit.length)] : null, rand);
  }
  if (w >= t * 2) { mkmSack(ctx, x + w * 0.25, B + 2, t * 0.42, t * 0.45, "#c8a670", rand); mkmSack(ctx, x + w * 0.75, B + 2, t * 0.4, t * 0.42, "#e8e2d4", rand); }
  if (th.top && w >= t * 3.5) { // a fresh-juice stand in the doorway (pomegranates and oranges)
    const jx = x + w / 2;
    ctx.fillStyle = "#c9cdd0"; ctx.fillRect(jx - 18, B - t * 1.3, 36, 14); ctx.fillStyle = "#e86a2a"; ctx.fillRect(jx - 14, B - t * 1.3 + 2, 8, 10); ctx.fillStyle = "#b8182a"; ctx.fillRect(jx - 3, B - t * 1.3 + 2, 8, 10);
  }
}

// The roofs of the next row of houses (the bottom of the market or the town).
function mkmRoofs(ctx, th, R) {
  const t = MK.tile, rand = mkRand("roofs" + R.z.id + R.z.country);
  const x0 = th.x * t, y = th.y * t, W = th.w * t, h = th.h * t;
  for (let x = x0; x < x0 + W; ) {
    const w = Math.min(x0 + W - x, t * (2 + Math.floor(rand() * 4)));
    const red = R.z.country === "de" ? rand() < 0.5 : R.z.country === "il" ? rand() < 0.15 : false;
    const dy = rand() * t * 0.3;
    mkmRoof(ctx, x, y + dy, w, h - dy, { red }, R, rand, R.S.walls[Math.floor(rand() * R.S.walls.length)]);
    ctx.fillStyle = "rgba(30,20,20,0.3)"; ctx.fillRect(x + w - 2, y + dy, 2, h - dy);
    // the top edge of the wall (seen from above)
    ctx.fillStyle = mkmMix(R.S.walls[0], "#ffffff", 0.2); ctx.fillRect(x, y + dy, w, 4);
    if (dy > 2) { ctx.fillStyle = mkmMix(R.S.walls[0], "#000000", 0.15); ctx.fillRect(x, y, w, dy); }
    x += w;
  }
  mkmFootShade(ctx, x0, y - t * 0.05, W, t * 0.12, 0.0);
  ctx.fillStyle = "rgba(30,20,20,0.22)"; ctx.fillRect(x0, y, W, 3);
}

// Rails (the Jerusalem light rail on Jaffa Road), and the stop's shelter.
function mkmRail(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t;
  ctx.fillStyle = "#c9c2b2"; ctx.fillRect(x, y, w, h);
  mkmGroundPavers(ctx, x, y, w, h, "#bdb6a6", mkRand("rail"));
  for (const ry of [y + h * 0.3, y + h * 0.7]) { ctx.fillStyle = "#6a6a6e"; ctx.fillRect(x, ry - 2, w, 4); ctx.fillStyle = "#d8dce0"; ctx.fillRect(x, ry - 2, w, 1.2); }
  ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(x, y, w, 3);
}
function mkmShelter(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, c = R.z.country;
  ctx.fillStyle = "rgba(20,12,30,0.25)"; ctx.fillRect(x + 8, y + t * 0.75, w, 7);
  ctx.fillStyle = "#4a4e52"; ctx.fillRect(x + 4, y - t * 0.85, 3, t * 1.6); ctx.fillRect(x + w - 7, y - t * 0.85, 3, t * 1.6);
  ctx.fillStyle = "rgba(190,220,235,0.45)"; ctx.fillRect(x + 7, y - t * 0.7, w - 14, t * 1.2);
  ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 1; ctx.strokeRect(x + 7, y - t * 0.7, w - 14, t * 1.2);
  ctx.fillStyle = c === "il" ? "#c9cdd2" : "#2f4f6f"; ctx.fillRect(x, y - t * 0.95, w, 8); ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(x, y - t * 0.95, w, 2);
  ctx.fillStyle = "#8a6a44"; ctx.fillRect(x + 14, y + t * 0.2, w - 28, 5); ctx.fillStyle = "#5a4a3a"; ctx.fillRect(x + 16, y + t * 0.3, 2, t * 0.4); ctx.fillRect(x + w - 18, y + t * 0.3, 2, t * 0.4);
  // a map / timetable
  ctx.fillStyle = "#f4f1ea"; ctx.fillRect(x + w * 0.65, y - t * 0.55, t * 0.5, t * 0.6); ctx.fillStyle = "#2a6f9a"; for (let i = 0; i < 4; i++) ctx.fillRect(x + w * 0.65 + 3, y - t * 0.5 + i * 5, t * 0.4, 1.5);
}

// The bus stop sign (each country its own colors).
function mkmBusStop(ctx, th, R) {
  const t = MK.tile, cx = (th.x + 0.5) * t, fy = (th.y + 0.85) * t, c = th.look || R.z.country;
  mkmShadow(ctx, cx + 12, fy, 12, 4);
  ctx.fillStyle = "#6a6e72"; ctx.fillRect(cx + t * 0.3, fy - t * 1.35, 3.5, t * 1.35);
  const sx = cx + t * 0.32, sy = fy - t * 1.35;
  if (c === "de") { ctx.fillStyle = "#2f8a4a"; mkEllipse(ctx, sx, sy, 10, 10); ctx.fill(); ctx.fillStyle = "#f2d22a"; mkEllipse(ctx, sx, sy, 7.5, 7.5); ctx.fill(); ctx.fillStyle = "#2f8a4a"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("H", sx, sy + 0.5); }
  else {
    const col = c === "il" ? "#e8ecef" : c === "mx" ? "#2a6fb0" : "#2a5f9a";
    ctx.fillStyle = col; mkRoundRect(ctx, sx - 11, sy - 12, 22, 18, 3); ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,0.3)"; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = c === "il" ? "#2f8a4a" : "#ffffff"; mkRoundRect(ctx, sx - 7, sy - 9, 14, 9, 2); ctx.fill();
    ctx.fillStyle = col; ctx.fillRect(sx - 5, sy - 7.5, 4, 3); ctx.fillRect(sx + 1, sy - 7.5, 4, 3);
    ctx.fillStyle = "#2b2b2b"; mkEllipse(ctx, sx - 4, sy + 0.5, 1.6, 1.6); ctx.fill(); mkEllipse(ctx, sx + 4, sy + 0.5, 1.6, 1.6); ctx.fill();
  }
  ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
}

// The edge of a place that you can't walk past (a low wall with plants).
function mkmEdge(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t, rand = mkRand("edge" + th.n);
  ctx.fillStyle = "#cbbd9f"; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#ddd0b4"; ctx.fillRect(x + (th.side === "right" ? 0 : w - 6), y, 6, h);
  for (let yy = y + 4; yy < y + h; yy += t * 0.9) { mkmPot(ctx, x + w / 2, yy + t * 0.6, 20, "terra", rand); }
}

// The arrow on the ground that shows a way out to the next place.
function mkmArrow(ctx, th, R) {
  return; // (no arrows since 2026-12-23: the places next door are drawn beside this one, so you just walk on: market-world.js)
  const t = MK.tile, d = th.dir === "left" ? -1 : 1;
  const cx = (th.x + 0.5) * t + d * t * 0.6, cy = (th.y + 1) * t;
  for (let k = 0; k < 3; k++) {
    const ax = cx - d * k * 13;
    ctx.fillStyle = `rgba(255,250,235,${0.85 - k * 0.22})`;
    ctx.beginPath(); ctx.moveTo(ax + d * 9, cy); ctx.lineTo(ax - d * 3, cy - 11); ctx.lineTo(ax - d * 8, cy - 11); ctx.lineTo(ax + d * 4, cy); ctx.lineTo(ax - d * 8, cy + 11); ctx.lineTo(ax - d * 3, cy + 11); ctx.closePath(); ctx.fill();
  }
}

// The floor of an arched passage through a house (the house above it is in the "over" picture).
function mkmPassageFloor(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t;
  mkmVGrad(ctx, x, y, w, h, [[0, "rgba(255,240,210,0.1)"], [0.5, "rgba(30,20,10,0.4)"], [1, "rgba(30,20,10,0.25)"]]);
}
function mkmPassageOver(ctx, th, R) {
  const t = MK.tile, rand = mkRand("pass" + th.n);
  const x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t, faceH = (th.face || 2.4) * t, base = y + h, top = base - faceH;
  const nb = R.z.things.find((b) => b.kind === "bld" && b.y === th.y && b.x + b.w === th.x) || {};
  const wall = R.S.walls[(nb.tone || 0) % R.S.walls.length];
  mkmRoof(ctx, x, y, w, top - y, { red: false }, R, rand, wall);
  ctx.save();
  // the wall with an arched hole (the people in the passage show through it)
  const aw = w - t * 0.3, ah = faceH * 0.72, ax = x + (w - aw) / 2;
  ctx.beginPath(); ctx.rect(x, top, w, faceH);
  ctx.moveTo(ax, base); ctx.lineTo(ax, base - ah + aw / 2); ctx.arc(ax + aw / 2, base - ah + aw / 2, aw / 2, Math.PI, 0); ctx.lineTo(ax + aw, base); ctx.closePath();
  ctx.clip("evenodd");
  mkmWallFace(ctx, x, top, w, faceH, wall, R.S.look, rand);
  ctx.fillStyle = mkmMix(wall, "#ffffff", 0.3); ctx.fillRect(x, top, w, 5);
  // the arch's stones
  ctx.strokeStyle = mkmMix(wall, "#000000", 0.25); ctx.lineWidth = 1;
  for (let i = 0; i <= 8; i++) { const a = Math.PI + i * Math.PI / 8; ctx.beginPath(); ctx.moveTo(ax + aw / 2 + Math.cos(a) * aw / 2, base - ah + aw / 2 + Math.sin(a) * aw / 2); ctx.lineTo(ax + aw / 2 + Math.cos(a) * (aw / 2 + 8), base - ah + aw / 2 + Math.sin(a) * (aw / 2 + 8)); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = "rgba(40,25,15,0.45)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(ax, base); ctx.lineTo(ax, base - ah + aw / 2); ctx.arc(ax + aw / 2, base - ah + aw / 2, aw / 2, Math.PI, 0); ctx.lineTo(ax + aw, base); ctx.stroke();
  if (th.wide || th.lantern || R.z.id === "streets") mkmLantern(ctx, ax + aw / 2, base - ah + 4, 5, "#d9a92e");
}

// A walled courtyard with a fig or lemon tree (its top is in the "over" picture).
function mkmCourt(ctx, th, R, part) {
  const t = MK.tile, rand = mkRand("court" + th.n);
  const x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t;
  if (part === "over") { mkmTree(ctx, th.tree || "fig", x + w / 2, y + h * 0.62, th.tree === "lemon" ? 1.0 : 1.15, "court" + th.n, "crown"); return; }
  ctx.fillStyle = "#cfc0a0"; ctx.fillRect(x, y, w, h);
  mkmGroundSlabs(ctx, x + 6, y + 6, w - 12, h - 12, "#d6c6a2", rand, false);
  // the low walls around it (seen from above)
  ctx.fillStyle = "#e6d8ba"; ctx.fillRect(x, y, w, 6); ctx.fillRect(x, y, 6, h); ctx.fillRect(x + w - 6, y, 6, h); ctx.fillRect(x, y + h - 6, w, 6);
  ctx.fillStyle = "rgba(40,30,20,0.25)"; ctx.fillRect(x + 6, y + 6, w - 12, 3); ctx.fillRect(x + 6, y + 6, 3, h - 12);
  mkmBougainvillea(ctx, x + 4, y - 2, w * 0.5, rand);
  for (let i = 0; i < 3; i++) mkmPot(ctx, x + 16 + i * 14, y + h - 10, 14, i === 1 ? "blue" : "terra", rand);
  // a chair and a little table, and laundry on a line
  ctx.fillStyle = "#e9e4d8"; ctx.fillRect(x + w - 26, y + 18, 14, 10); ctx.fillStyle = "#c9c2b0"; ctx.fillRect(x + w - 26, y + 28, 14, 3);
  ctx.strokeStyle = "#999"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(x + 8, y + 14); ctx.lineTo(x + w - 8, y + 16); ctx.stroke();
  for (let i = 0; i < 5; i++) { ctx.fillStyle = ["#e76f51", "#ffffff", "#457b9d", "#e9c46a", "#8ab17d"][i]; ctx.fillRect(x + 12 + i * (w - 24) / 5, y + 14.5, 7, 8 + (i % 2) * 3); }
  mkmTree(ctx, th.tree || "fig", x + w / 2, y + h * 0.62, th.tree === "lemon" ? 1.0 : 1.15, "court" + th.n, "trunk");
}

// A low wall with planters (closing the end of a street).
function mkmVan(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t, rand = mkRand("van");
  ctx.fillStyle = "#cbbd9f"; ctx.fillRect(x, y + 4, w, h - 4); ctx.fillStyle = "#e0d4ba"; ctx.fillRect(x, y, w, 6);
  for (let yy = y + t * 0.9; yy < y + h; yy += t) mkmPot(ctx, x + w / 2, yy, 22, "terra", rand);
}

// A line of laundry across an alley (in the "over" picture: people walk under it).
function mkmLaundry(ctx, th, R) {
  const t = MK.tile, rand = mkRand("laundry" + th.n);
  const x0 = th.x * t, x1 = (th.x + th.w) * t, y0 = th.y0 * t, y1 = th.y1 * t, sag = t * 0.35;
  ctx.strokeStyle = "rgba(80,80,80,0.8)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); ctx.stroke();
  const n = Math.floor((x1 - x0) / 16);
  for (let i = 1; i < n; i++) {
    if (rand() < 0.2) continue;
    const f = i / n, px = x0 + (x1 - x0) * f, py = (1 - f) * (1 - f) * y0 + 2 * (1 - f) * f * ((y0 + y1) / 2 + sag * 2) + f * f * y1;
    const col = ["#e76f51", "#ffffff", "#457b9d", "#e9c46a", "#8ab17d", "#f4a3b4", "#2a9d8f"][Math.floor(rand() * 7)];
    const k = rand();
    ctx.fillStyle = "rgba(20,10,30,0.18)";
    if (k < 0.4) { // a shirt
      ctx.fillRect(px - 5, py + 2, 12, 12);
      ctx.fillStyle = col; mkmPoly(ctx, [[px - 7, py], [px + 7, py], [px + 9, py + 4], [px + 5, py + 4], [px + 5, py + 12], [px - 5, py + 12], [px - 5, py + 4], [px - 9, py + 4]]); ctx.fill();
    } else if (k < 0.7) { // a towel
      ctx.fillRect(px - 4, py + 2, 10, 16);
      ctx.fillStyle = col; ctx.fillRect(px - 5, py, 10, 15); ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.fillRect(px - 5, py + 11, 10, 1.5);
    } else { // socks
      ctx.fillStyle = col; ctx.fillRect(px - 4, py, 3, 8); ctx.fillRect(px - 4, py + 6, 5, 2.5); ctx.fillRect(px + 2, py, 3, 8); ctx.fillRect(px + 2, py + 6, 5, 2.5);
    }
    ctx.fillStyle = "#c9a35a"; ctx.fillRect(px - 1, py - 1.5, 2, 3);
  }
}

// A fountain (a stone basin with water: Old City trough, Mexican tiles, a Berlin well…).
function mkmFountain(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t, cx = x + w / 2, cy = y + h * 0.6;
  const rim = th.look === "mx" ? "#e8d8b8" : th.look === "us" ? "#9aa0a2" : th.look === "de" ? "#b8b2a6" : "#d8c8a4";
  mkmShadow(ctx, cx + 10, cy + h * 0.25, w * 0.5, h * 0.3, 0.25);
  ctx.fillStyle = mkmMix(rim, "#000000", 0.25); mkEllipse(ctx, cx, cy + 6, w * 0.48, h * 0.36); ctx.fill();
  ctx.fillStyle = rim; mkEllipse(ctx, cx, cy, w * 0.48, h * 0.34); ctx.fill();
  if (th.look === "mx") { ctx.save(); mkEllipse(ctx, cx, cy + 6, w * 0.48, h * 0.36); ctx.clip(); for (let i = 0; i < 16; i++) { ctx.fillStyle = i % 2 ? "#2a5a9a" : "#f4efe4"; ctx.fillRect(x + i * w / 16, cy, w / 16, h * 0.4); } ctx.restore(); ctx.fillStyle = rim; mkEllipse(ctx, cx, cy, w * 0.48, h * 0.32); ctx.fill(); }
  const g = ctx.createRadialGradient(cx - 6, cy - 4, 2, cx, cy, w * 0.4);
  g.addColorStop(0, "#8fd0e0"); g.addColorStop(1, "#3f8aa8");
  ctx.fillStyle = g; mkEllipse(ctx, cx, cy, w * 0.4, h * 0.26); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.4)"; ctx.lineWidth = 1; mkEllipse(ctx, cx, cy, w * 0.25, h * 0.15); ctx.stroke();
  // the middle: a pillar with a spout
  ctx.fillStyle = mkmMix(rim, "#000000", 0.1); ctx.fillRect(cx - 6, cy - t * 0.85, 12, t * 0.85);
  ctx.fillStyle = mkmMix(rim, "#ffffff", 0.2); ctx.fillRect(cx - 6, cy - t * 0.85, 4, t * 0.85);
  ctx.fillStyle = rim; mkEllipse(ctx, cx, cy - t * 0.85, 11, 4.5); ctx.fill();
  ctx.fillStyle = "#8fd0e0"; mkEllipse(ctx, cx, cy - t * 0.85, 8, 3); ctx.fill();
}

// The covered souk: a darker floor and warm light (and stone arches in the "over" picture).
function mkmSoukRoof(ctx, th, R, part) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t;
  if (part !== "over") {
    mkmVGrad(ctx, x, y, w, h, [[0, "rgba(40,25,15,0.32)"], [0.5, "rgba(40,25,15,0.2)"], [1, "rgba(40,25,15,0.3)"]]);
    for (let px = x + t * 3; px < x + w; px += t * 6) mkmSpot(ctx, px, y + h * 0.5, t * 1.6, t * 1.0, "#ffd890", 0.18);
    return;
  }
  // stone arches over the alley, every few squares, each with a lantern
  for (let px = x + t * 2.5; px < x + w - t; px += t * 6) {
    const aw = t * 0.42, top = y - t * 1.6, bot = y + h;
    ctx.fillStyle = "rgba(30,20,10,0.22)"; ctx.fillRect(px + aw, top + 8, 6, bot - top - 8);
    const g = ctx.createLinearGradient(px, 0, px + aw, 0); g.addColorStop(0, "#e6d4ae"); g.addColorStop(1, "#c4ae84");
    ctx.fillStyle = g; ctx.fillRect(px, top, aw, bot - top);
    ctx.strokeStyle = "rgba(90,70,40,0.4)"; ctx.lineWidth = 1;
    for (let yy = top + 10; yy < bot; yy += t * 0.3) { ctx.beginPath(); ctx.moveTo(px, yy); ctx.lineTo(px + aw, yy); ctx.stroke(); }
    ctx.fillStyle = "#d8c49a"; ctx.fillRect(px - 4, bot - t * 0.25, aw + 8, t * 0.25);
    ctx.fillStyle = "#2b2725"; ctx.fillRect(px + aw / 2 - 0.5, y + t * 0.1, 1, t * 0.5);
    mkmLantern(ctx, px + aw / 2, y + t * 0.6, 5, "#d9a92e");
  }
}

// A lifeguard tower on stilts (the cabin is in the "over" picture).
function mkmLifeguard(ctx, th, R, part) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t, B = y + h;
  if (part !== "over") {
    mkmShadow(ctx, x + w * 0.7, B - 6, w * 0.6, t * 0.25, 0.25);
    ctx.strokeStyle = "#7a5a3a"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x + 8, B - 4); ctx.lineTo(x + 14, B - t * 1.7); ctx.moveTo(x + w - 8, B - 4); ctx.lineTo(x + w - 14, B - t * 1.7); ctx.stroke();
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 10, B - t * 0.6); ctx.lineTo(x + w - 10, B - t * 1.1); ctx.moveTo(x + 10, B - t * 1.1); ctx.lineTo(x + w - 10, B - t * 0.6); ctx.stroke();
    ctx.strokeStyle = "#9a7a5a"; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x + w * 0.4, B - 4 - i * 10); ctx.lineTo(x + w * 0.6, B - 4 - i * 10); ctx.stroke(); }
    return;
  }
  const cy = B - t * 2.7;
  ctx.fillStyle = "rgba(20,12,30,0.2)"; ctx.fillRect(x + 8, cy + 6, w, t * 1.0);
  ctx.fillStyle = "#f4f1ea"; ctx.fillRect(x + 4, cy + t * 0.35, w - 8, t * 0.75);
  ctx.fillStyle = "#3a4a5a"; ctx.fillRect(x + 10, cy + t * 0.45, w - 20, t * 0.32);
  ctx.fillStyle = "#e63946"; ctx.fillRect(x, cy, w, t * 0.38); ctx.fillStyle = "#fff"; for (let i = 0; i < 4; i++) ctx.fillRect(x + 6 + i * w / 4, cy, w / 8, t * 0.38);
  ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.fillRect(x, cy, w, 2);
  ctx.fillStyle = "#e63946"; ctx.fillRect(x + w - 6, cy - t * 0.6, 2, t * 0.6); mkmPoly(ctx, [[x + w - 4, cy - t * 0.6], [x + w + 10, cy - t * 0.5], [x + w - 4, cy - t * 0.4]]); ctx.fill();
}

// A reed fence (Dead Sea beach), with posts.
function mkmFence(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, rand = mkRand("fence" + th.n);
  const top = y + t * 0.2, bot = y + t * 0.95;
  ctx.fillStyle = "rgba(30,20,20,0.22)"; ctx.fillRect(x + 6, bot - 2, w, 7);
  for (let px = x; px < x + w; px += 2.6) { ctx.fillStyle = mkmVary("#c9a96a", rand, 0.12); ctx.fillRect(px, top + rand() * 3, 2.4, bot - top); }
  ctx.fillStyle = "rgba(90,60,20,0.35)"; ctx.fillRect(x, top + (bot - top) * 0.3, w, 2); ctx.fillRect(x, top + (bot - top) * 0.72, w, 2);
  for (let px = x + 4; px < x + w; px += t * 1.5) { ctx.fillStyle = "#7a5a3a"; ctx.fillRect(px, top - 6, 5, bot - top + 6); ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fillRect(px, top - 6, 1.5, bot - top + 6); }
  mkmVGrad(ctx, x, top, w, bot - top, [[0, "rgba(255,255,255,0.15)"], [1, "rgba(0,0,0,0.15)"]]);
}

// The Dead Sea gate: two posts (the barrier moves: mkDrawGateBar), and a sign arch in the "over" picture.
function mkmGatePosts(ctx, th, R, part) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t;
  if (part !== "over") {
    for (const px of [x - 3, x + w - 5]) { ctx.fillStyle = "rgba(20,12,30,0.25)"; ctx.fillRect(px + 6, y + t * 0.9, 8, 5); ctx.fillStyle = "#e9e4d8"; ctx.fillRect(px, y - t * 0.1, 8, t); ctx.fillStyle = "#2f8fa8"; ctx.fillRect(px, y - t * 0.1, 8, 5); }
    ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.fillRect(x, y, w, t);
    return;
  }
  ctx.fillStyle = "#e9e4d8"; ctx.fillRect(x - 3, y - t * 1.6, 8, t * 1.5); ctx.fillRect(x + w - 5, y - t * 1.6, 8, t * 1.5);
  ctx.fillStyle = "#2f8fa8"; mkRoundRect(ctx, x - 10, y - t * 1.95, w + 20, t * 0.48, 6); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(x - 6, y - t * 1.93, w + 12, 2);
  // a sun over a wave on the sign
  ctx.fillStyle = "#f2c230"; mkEllipse(ctx, x + w / 2, y - t * 1.72, 7, 7); ctx.fill();
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x + w / 2 - 18, y - t * 1.6); ctx.quadraticCurveTo(x + w / 2 - 9, y - t * 1.7, x + w / 2, y - t * 1.6); ctx.quadraticCurveTo(x + w / 2 + 9, y - t * 1.5, x + w / 2 + 18, y - t * 1.6); ctx.stroke();
}

// A parked car, seen from the side and above.
function mkmCar(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, col = th.col || "#c0392b";
  const fy = y + t * 0.9;
  mkmShadow(ctx, x + w / 2 + 8, fy - 2, w * 0.5, 7, 0.3);
  ctx.fillStyle = "#1f1f22"; mkEllipse(ctx, x + w * 0.22, fy - 6, 8, 7); ctx.fill(); mkEllipse(ctx, x + w * 0.78, fy - 6, 8, 7); ctx.fill();
  ctx.fillStyle = col; mkRoundRect(ctx, x + 4, fy - 26, w - 8, 20, 7); ctx.fill();
  ctx.fillStyle = mkmMix(col, "#000000", 0.15); mkRoundRect(ctx, x + w * 0.22, fy - 40, w * 0.56, 18, 7); ctx.fill();
  ctx.fillStyle = "#33424f"; mkRoundRect(ctx, x + w * 0.26, fy - 37, w * 0.22, 11, 3); ctx.fill(); mkRoundRect(ctx, x + w * 0.52, fy - 37, w * 0.22, 11, 3); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(x + 8, fy - 25, w - 16, 2); ctx.fillRect(x + w * 0.28, fy - 36, 6, 2);
  ctx.fillStyle = "#9aa0a6"; mkEllipse(ctx, x + w * 0.22, fy - 6, 3.5, 3); ctx.fill(); mkEllipse(ctx, x + w * 0.78, fy - 6, 3.5, 3); ctx.fill();
  ctx.fillStyle = "#ffe9a8"; ctx.fillRect(x + w - 8, fy - 21, 4, 3); ctx.fillStyle = "#e63946"; ctx.fillRect(x + 4, fy - 21, 4, 3);
}

// Desert rocks (where the rock hyrax sits).
function mkmRocks(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t, rand = mkRand("rocks");
  mkmShadow(ctx, x + w * 0.6, y + h * 0.85, w * 0.5, h * 0.2, 0.28);
  const pal = [["#efd8bc", "#d9b896", "#a07a5a"], ["#e8ccaa", "#cfa784", "#96704e"], ["#f2dec4", "#e0c4a2", "#a8866a"]];
  for (let i = 0; i < 6; i++) {
    const px = x + w * (0.2 + (i % 3) * 0.3) + (rand() - 0.5) * 10, py = y + h * (0.35 + Math.floor(i / 3) * 0.35), s = t * (1.0 + rand() * 0.6);
    mkmBoulder(ctx, px, py + s * 0.3, s, pal[i % 3], rand);
  }
  for (let i = 0; i < 3; i++) { ctx.fillStyle = "#7d8f4a"; mkEllipse(ctx, x + rand() * w, y + h * (0.7 + rand() * 0.25), 6, 3.5); ctx.fill(); }
}

// A field of agaves (Teotihuacán, instead of water).
function mkmField(ctx, th, R) {
  const t = MK.tile, x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t, rand = mkRand("field");
  ctx.fillStyle = "rgba(120,90,50,0.15)"; ctx.fillRect(x, y, w, h);
  for (let row = 0; row < 4; row++) for (let px = x + 10 + (row % 2) * 20; px < x + w; px += 40) {
    const py = y + t * 0.7 + row * t * 0.85;
    for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.32; ctx.save(); ctx.translate(px, py); ctx.rotate(a); ctx.fillStyle = i % 2 ? "#6f9f8a" : "#5a8a78"; mkEllipse(ctx, 12, 0, 13, 2.6); ctx.fill(); ctx.restore(); }
  }
}

// A group of trees (park corner).
function mkmTrees(ctx, th, R, part) {
  const t = MK.tile;
  for (let i = 0; i < th.w; i += 2) mkmTree(ctx, th.sub || "linden", (th.x + i + 0.9) * t, (th.y + th.h - 0.2) * t, 0.9, "grp" + th.n + i, part === "over" ? "crown" : "trunk");
}

// ---------- Putting a place's picture together ----------

// How each kind of thing is drawn: flat (on the ground, drawn first), sh (its shadow), draw (standing), over (above people).
const MKM_KINDS = {
  view: { flat: true, draw: mkmView },
  sea: { flat: true, draw: mkmSea },
  shore: { flat: true, draw: mkmShore },
  saltshore: { flat: true, draw: mkmSaltShore },
  road: { flat: true, draw: mkmRoad },
  rail: { flat: true, draw: mkmRail },
  arrow: { flat: true, draw: mkmArrow },
  stairs: { flat: true, draw: mkmStairs },
  steps: { flat: true, draw: mkmStairs },
  passage: { flat: true, draw: mkmPassageFloor, over: mkmPassageOver },
  soukroof: { flat: true, draw: (ctx, th, R) => mkmSoukRoof(ctx, th, R, "ground"), over: (ctx, th, R) => mkmSoukRoof(ctx, th, R, "over") },
  field: { flat: true, draw: mkmField },
  roofs: { draw: mkmRoofs },
  bld: { sh: mkmHouseShadow, draw: mkmHouse },
  wall: { draw: mkmCityWall },
  stall: { sh: mkmStallShadow, draw: mkmStall },
  mine: { sh: mkmStallShadow, draw: mkmStall },
  shop: { draw: mkmShop },
  kiosk: { sh: mkmHouseShadow, draw: mkmKiosk },
  cart: { draw: mkmCart, over: mkmCartOver },
  booth: { sh: mkmHouseShadow, draw: mkmBooth },
  niche: { draw: mkmNiche },
  heap: { draw: mkmHeap },
  shelter: { draw: mkmShelter },
  busstop: { draw: mkmBusStop },
  edge: { draw: mkmEdge },
  court: { draw: (ctx, th, R) => mkmCourt(ctx, th, R, "ground"), over: (ctx, th, R) => mkmCourt(ctx, th, R, "over") },
  van: { draw: mkmVan },
  laundry: { over: mkmLaundry },
  fountain: { draw: mkmFountain },
  terrace: { draw: mkmTerrace },
  spring: { draw: mkmSpring },
  hut: { sh: mkmHouseShadow, draw: mkmHut },
  logpile: { draw: mkmLogPile },
  lifeguard: { draw: (ctx, th, R) => mkmLifeguard(ctx, th, R, "ground"), over: (ctx, th, R) => mkmLifeguard(ctx, th, R, "over") },
  fence: { draw: mkmFence },
  gateposts: { draw: (ctx, th, R) => mkmGatePosts(ctx, th, R, "ground"), over: (ctx, th, R) => mkmGatePosts(ctx, th, R, "over") },
  car: { draw: mkmCar },
  rocks: { draw: mkmRocks },
  trees: { draw: (ctx, th, R) => mkmTrees(ctx, th, R, "ground"), over: (ctx, th, R) => mkmTrees(ctx, th, R, "over") },
  tree: { draw: (ctx, th, R) => mkmTree(ctx, th.k, (th.x + 0.5) * MK.tile, (th.y + 0.85) * MK.tile, th.s || 1, "d" + th.n + R.z.id, "trunk"),
    over: (ctx, th, R) => mkmTree(ctx, th.k, (th.x + 0.5) * MK.tile, (th.y + 0.85) * MK.tile, th.s || 1, "d" + th.n + R.z.id, "crown") },
  prop: { draw: (ctx, th, R) => mkmProp(ctx, th, R, "ground"), over: (ctx, th, R) => mkmProp(ctx, th, R, "over") },
  egozroof: { over: mkmEgozRoof }, // (HaEgoz Street's iron roof, 2026-12-24g)
};

// The shadow of a house: dark at its foot, and cast to the right.
function mkmHouseShadow(ctx, th, R) {
  const t = MK.tile, x = th.x * t, w = th.w * t, base = (th.y + th.h) * t, faceH = (th.face || (th.kind === "hut" ? 1.75 : 1.5)) * t;
  mkmFootShade(ctx, x, base, w, t * 0.42, 0.32);
  ctx.fillStyle = "rgba(30,24,44,0.2)";
  mkmPoly(ctx, [[x + w, base - faceH * 0.9], [x + w + faceH * 0.42, base - faceH * 0.75], [x + w + faceH * 0.42, base + t * 0.12], [x + w, base]]); ctx.fill();
}
function mkmStallShadow(ctx, th, R) {
  const t = MK.tile, x = th.x * t, w = th.w * t, B = (th.y + th.h) * t;
  ctx.fillStyle = "rgba(30,24,44,0.2)"; mkmPoly(ctx, [[x + w, B - t * 0.6], [x + w + t * 0.55, B - t * 0.45], [x + w + t * 0.55, B + t * 0.15], [x + t * 0.3, B + t * 0.15], [x, B]]); ctx.fill();
}
// The cart's sun umbrella.
function mkmCartOver(ctx, th, R) {
  const t = MK.tile, cx = (th.x + th.w / 2) * t, top = th.y * t - t * 1.95, c = R.z.country;
  const cols = th.look === "kaak" ? ["#c0392b", "#f6efe0"] : c === "us" ? ["#2a6f9a", "#f6efe0"] : c === "de" ? ["#f2c230", "#c0392b"] : ["#e46b8f", "#f2c14e"];
  const r = t * 0.95;
  for (let i = 0; i < 8; i++) { ctx.fillStyle = cols[i % 2]; ctx.beginPath(); ctx.moveTo(cx, top - r * 0.22); ctx.ellipse(cx, top, r, r * 0.42, 0, Math.PI + i * Math.PI / 8, Math.PI + (i + 1) * Math.PI / 8); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = "rgba(0,0,0,0.14)"; ctx.beginPath(); ctx.ellipse(cx, top, r, r * 0.42, 0, Math.PI * 1.5, Math.PI * 2); ctx.lineTo(cx, top); ctx.fill();
  for (let i = 0; i < 8; i++) { ctx.fillStyle = cols[i % 2]; const a = Math.PI + (i + 0.5) * Math.PI / 8; mkEllipse(ctx, cx + Math.cos(a) * r, top + Math.sin(a) * r * 0.42 + 2, r * 0.1, 3); ctx.fill(); }
}

function mkmR(z, items) {
  return { t: MK.tile, z, S: z.style || MKM_STYLE[z.country] || MKM_STYLE.il, T: z.theme, rand: mkRand("draw" + z.country + z.id), items, goodsCache: {} };
}

// Draw the whole ground of a place into a picture once (k = sharpness: 1 or more). Drawn under the people.
function mkRenderZone(z, k, items) {
  const t = MK.tile;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(z.w * t * k);
  canvas.height = Math.round(z.h * t * k);
  const ctx = canvas.getContext("2d");
  ctx.scale(k, k);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const R = mkmR(z, items);
  const safe = (what, fn) => { try { ctx.save(); fn(); } catch (error) { if (typeof reportProblem === "function") reportProblem(error, "market map " + what); } finally { ctx.restore(); } };
  safe("ground", () => mkmPaintGround(ctx, z, R));
  for (const d of z.decals) safe("decal", () => mkmPaintDecal(ctx, d, R));
  // under the trees and mud you can gather: earth, needles, leaves
  for (const p of z.points) if (p.kind === "gather") safe("gather ground", () => mkmGatherGround(ctx, p));
  const things = z.things.filter((th) => MKM_KINDS[th.kind]);
  const byFoot = (a, b) => (a.y + a.h) - (b.y + b.h) || a.x - b.x;
  // flat things on the ground (water, paths, steps), then the shadows, then everything standing, from the back to the front
  for (const th of things.filter((th) => MKM_KINDS[th.kind].flat).sort(byFoot)) safe(th.kind, () => MKM_KINDS[th.kind].draw(ctx, th, R));
  for (const th of things) if (MKM_KINDS[th.kind].sh) safe(th.kind + " shadow", () => MKM_KINDS[th.kind].sh(ctx, th, R));
  for (const th of things.filter((th) => !MKM_KINDS[th.kind].flat && MKM_KINDS[th.kind].draw).sort(byFoot)) safe(th.kind, () => MKM_KINDS[th.kind].draw(ctx, th, R));
  return canvas;
}

// The things above the people (tree tops, arches, lamps, laundry, the market's roof), drawn once. Same size as the ground.
function mkRenderZoneOver(z, k) {
  const t = MK.tile;
  const overs = z.things.filter((th) => MKM_KINDS[th.kind] && MKM_KINDS[th.kind].over);
  const roof = z.id === "market" && z.theme.over;
  if (!overs.length && !roof) return null;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(z.w * t * k);
  canvas.height = Math.round(z.h * t * k);
  const ctx = canvas.getContext("2d");
  ctx.scale(k, k);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const R = mkmR(z, []);
  const safe = (what, fn) => { try { ctx.save(); fn(); } catch (error) { if (typeof reportProblem === "function") reportProblem(error, "market map over " + what); } finally { ctx.restore(); } };
  for (const th of overs.sort((a, b) => (a.y + a.h) - (b.y + b.h))) safe(th.kind, () => MKM_KINDS[th.kind].over(ctx, th, R));
  if (roof) safe("roof", () => {
    // (Jerusalem's big place: the shuk's roof only over the shuk part)
    const a = z.areas && z.areas.find((q) => q.id === "market");
    if (a) { ctx.translate(a.x * t, a.y * t); mkmMarketOver(ctx, { ...z, w: a.roofW || a.w, h: a.h, joined: true }, R); }
    else mkmMarketOver(ctx, z, R);
  });
  return canvas;
}

// Rows of papel picado (cut paper flags) over the alleys (Mexico), from X0 on, W wide (map units).
function mkmPapelRows(ctx, X0, W) {
  const t = MK.tile;
  ctx.save(); ctx.translate(X0, 0);
  const colors = ["#e63946", "#f4a261", "#2a9d8f", "#8338ec", "#ffbe0b", "#ff006e", "#3a86ff", "#06d6a0"];
  for (const [yy, i0] of [[6.75, 3], [14.5, 5]]) {
    const y0 = yy * t, sag = t * 0.3;
    ctx.strokeStyle = "rgba(60,60,60,0.6)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, y0); ctx.quadraticCurveTo(W / 2, y0 + sag * 2, W, y0); ctx.stroke();
    for (let x = t * 0.3, i = i0; x < W; x += t * 0.62, i++) {
      const f = x / W, py = y0 + 4 * f * (1 - f) * sag;
      ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.fillRect(x - t * 0.19 + 3, py + 4, t * 0.38, t * 0.36);
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath(); ctx.moveTo(x - t * 0.19, py); ctx.lineTo(x + t * 0.19, py); ctx.lineTo(x + t * 0.19, py + t * 0.34);
      for (let k = 4; k >= 0; k--) ctx.lineTo(x - t * 0.19 + k * t * 0.095, py + t * 0.34 + (k % 2 ? 3 : 0));
      ctx.closePath(); ctx.fill();
      // the cut-out pattern
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      mkEllipse(ctx, x, py + t * 0.15, t * 0.06, t * 0.06); ctx.fill();
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.78; mkEllipse(ctx, x + Math.cos(a) * t * 0.11, py + t * 0.15 + Math.sin(a) * t * 0.1, 1.6, 1.6); ctx.fill(); }
      ctx.fillRect(x - t * 0.15, py + t * 0.28, t * 0.3, 1.2);
    }
  }
  ctx.restore();
}

// Over the market: Machane Yehuda's iron roof, Mexico's papel picado, Pike Place's beams and lamps, Berlin's string lights.
function mkmMarketOver(ctx, z, R) {
  const t = MK.tile, W = z.w * t, rand = mkRand("over" + z.country);
  const kind = z.theme.over;
  const bulbs = (x0, y0, x1, y1, sag, col) => { // a wire with little light bulbs
    ctx.strokeStyle = "rgba(40,35,30,0.85)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); ctx.stroke();
    const n = Math.floor(Math.abs(x1 - x0) / 22);
    for (let i = 1; i < n; i++) {
      const f = i / n, px = x0 + (x1 - x0) * f, py = (1 - f) * (1 - f) * y0 + 2 * (1 - f) * f * ((y0 + y1) / 2 + sag * 2) + f * f * y1;
      mkmSpot(ctx, px, py + 4, 9, 9, col || "#ffd88a", 0.35);
      ctx.fillStyle = "#2b2725"; ctx.fillRect(px - 1.2, py, 2.4, 2.5);
      ctx.fillStyle = col || "#fff0c0"; mkEllipse(ctx, px, py + 4.5, 2.4, 3); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.8)"; mkEllipse(ctx, px - 0.6, py + 3.5, 0.8, 1); ctx.fill();
    }
  };
  if (kind === "ironroof" || kind === "beams") {
    const iron = kind === "ironroof" ? "#3f4c49" : "#5a3d28";
    // (Jerusalem's joined shuk: the top left corner is the street with the bus stop, so the top row starts at 10)
    const J = Boolean(z.joined), X0 = J ? 10 * t : 0;
    // the roof's edge over the houses: a truss and see-through roof sheets
    ctx.fillStyle = kind === "ironroof" ? "rgba(215,228,222,0.38)" : "rgba(90,60,40,0.35)"; ctx.fillRect(X0, 0, W - X0, t * 0.95);
    ctx.strokeStyle = kind === "ironroof" ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.25)"; ctx.lineWidth = 1;
    for (let x = X0; x < W; x += 6) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, t * 0.95); ctx.stroke(); }
    ctx.fillStyle = iron; ctx.fillRect(X0, t * 0.92, W - X0, 5); ctx.fillRect(X0, t * 0.2, W - X0, 3);
    ctx.strokeStyle = iron; ctx.lineWidth = 1.8;
    for (let x = X0; x < W; x += t * 0.5) { ctx.beginPath(); ctx.moveTo(x, t * 0.22); ctx.lineTo(x + t * 0.25, t * 0.93); ctx.lineTo(x + t * 0.5, t * 0.22); ctx.stroke(); }
    // iron columns standing in the gaps between stalls (4 squares tall), with a beam across their tops and hanging lamps
    const column = (gx, foot, top) => {
      const x = gx * t, fy = foot * t, ty = top * t;
      mkmShadow(ctx, x + 6, fy, 10, 3.5, 0.3);
      ctx.fillStyle = mkmMix(iron, "#000000", 0.25); ctx.fillRect(x - 6, fy - 5, 12, 5); // the foot
      ctx.fillStyle = iron; ctx.fillRect(x - 3, ty, 6, fy - ty - 4);
      ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(x - 3, ty, 1.5, fy - ty - 4);
      ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(x + 1.5, ty, 1.5, fy - ty - 4);
      ctx.fillStyle = "rgba(0,0,0,0.35)"; for (let y = ty + 6; y < fy - 6; y += t * 0.5) { mkEllipse(ctx, x, y, 1, 1); ctx.fill(); }
      // curly iron brackets under the beam
      ctx.strokeStyle = iron; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, ty + t * 0.6); ctx.quadraticCurveTo(x - t * 0.05, ty + 2, x - t * 0.6, ty + 2); ctx.moveTo(x, ty + t * 0.6); ctx.quadraticCurveTo(x + t * 0.05, ty + 2, x + t * 0.6, ty + 2); ctx.stroke();
      // a lamp hanging from the bracket
      const lx = x + t * 0.45, ly = ty + t * 0.55;
      ctx.strokeStyle = "#2b2725"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(lx, ty + 3); ctx.lineTo(lx, ly - 4); ctx.stroke();
      mkmSpot(ctx, lx, ly + 4, 20, 14, "#ffd88a", 0.35);
      ctx.fillStyle = kind === "ironroof" ? "#2f5a4a" : "#3a2a1a"; mkmPoly(ctx, [[lx - 7, ly], [lx + 7, ly], [lx + 3, ly - 5], [lx - 3, ly - 5]]); ctx.fill();
      ctx.fillStyle = "#fff0c0"; mkEllipse(ctx, lx, ly + 1, 3, 2); ctx.fill();
    };
    const beam = (y) => {
      ctx.fillStyle = "rgba(20,20,30,0.12)"; ctx.fillRect(0, y + 5, W, 4);
      ctx.fillStyle = iron; ctx.fillRect(0, y - 2, W, 5);
      ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fillRect(0, y - 2, W, 1.2);
    };
    beam(t * 8.05);
    for (const gx of J ? [15.5, 21.5, 27.5] : [8.5, 17, 25.5]) column(gx, 5.0, 0.95);
    for (const gx of [8.5, 14.5, 20.5, 26.5]) column(gx, 12.05, 8.05);
    // strings of bulbs high over the stalls
    for (const [a, b] of [[0.3, 8.5], [8.5, 16.5], [16.5, 25.5], [25.5, 33.7]]) bulbs(a * t, t * 8.55, b * t, t * 8.55, t * 0.2);
    for (const [a, b] of J ? [[10.2, 15.5], [15.5, 21.5], [21.5, 27.5], [27.5, 33.7]] : [[0.3, 8.5], [8.5, 16.5], [16.5, 25.5], [25.5, 33.7]]) bulbs(a * t, t * 2.55, b * t, t * 2.55, t * 0.25);
    if (kind === "beams") { // Pike Place's big red sign and clock
      const sx = W * 0.5;
      ctx.fillStyle = "#2b2b2b"; mkRoundRect(ctx, sx - t * 3.6, t * 0.18, t * 7.2, t * 0.78, 6); ctx.fill();
      ctx.font = `900 ${Math.round(t * 0.52)}px sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.shadowColor = "#ff3b2f"; ctx.shadowBlur = 10; ctx.fillStyle = "#ff4a3a"; ctx.fillText("PUBLIC MARKET", sx, t * 0.58); ctx.shadowBlur = 0;
      ctx.fillStyle = "#fff"; mkEllipse(ctx, sx + t * 4.3, t * 0.58, t * 0.36, t * 0.36); ctx.fill(); ctx.strokeStyle = "#2b2b2b"; ctx.lineWidth = 3; ctx.stroke();
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx + t * 4.3, t * 0.58); ctx.lineTo(sx + t * 4.3, t * 0.36); ctx.moveTo(sx + t * 4.3, t * 0.58); ctx.lineTo(sx + t * 4.45, t * 0.62); ctx.stroke();
      ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
    } else {
      // the shuk's sign over the entrance (Jerusalem's joined shuk: by the street corner, past the bus stop)
      if (J) ctx.translate(t * 6.9, 0);
      ctx.fillStyle = "#2f5a4a"; mkRoundRect(ctx, t * 0.2, t * 4.35, t * 2.4, t * 0.5, 5); ctx.fill();
      ctx.strokeStyle = "#e9c46a"; ctx.lineWidth = 1.5; mkRoundRect(ctx, t * 0.3, t * 4.42, t * 2.2, t * 0.36, 4); ctx.stroke();
      ctx.fillStyle = "#f6efe0"; ctx.font = `700 ${Math.round(t * 0.24)}px Rubik, "Segoe UI", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("מַחֲנֵה יְהוּדָה", t * 1.4, t * 4.62);
      ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
      ctx.strokeStyle = "#2b2725"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(t * 0.5, t * 4.35); ctx.lineTo(t * 0.5, t * 3.6); ctx.moveTo(t * 2.3, t * 4.35); ctx.lineTo(t * 2.3, t * 3.6); ctx.stroke();
    }
  } else if (kind === "papel") {
    mkmPapelRows(ctx, 0, W);
  } else if (kind === "lights") {
    for (const [a, b] of [[0.3, 11], [11, 22], [22, 33.7]]) { bulbs(a * t, t * 2.4, b * t, t * 2.6, t * 0.35, "#fff2c0"); bulbs(a * t, t * 8.4, b * t, t * 8.6, t * 0.3, "#fff2c0"); }
    for (const [a, b] of [[0.3, 16], [16, 33.7]]) bulbs(a * t, t * 15.2, b * t, t * 15.3, t * 0.4, "#ffd0a0");
  }
}

// ---------- Moving bits, drawn every frame ----------

// Find (once) what moves in a place.
function mkmAmbientList(z) {
  if (z._amb) return z._amb;
  const t = MK.tile, list = [], rand = mkRand("amb" + z.country + z.id);
  for (const th of z.things) {
    const x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t;
    if (th.kind === "sea") {
      list.push({ k: "shimmer", x, y, w, h, n: Math.round(w * h / (t * t) * 0.5), dead: th.look === "deadsea" });
      if (th.look !== "deadsea") list.push({ k: "waves", x, y, w });
      else for (let i = 0; i < 5; i++) list.push({ k: "floater", x: x + (0.1 + i * 0.19 + rand() * 0.05) * w, y: y + h * (0.45 + rand() * 0.4), ph: rand() * 6, look: i });
    }
    if (th.kind === "fountain") list.push({ k: "fountain", x: x + w / 2, y: y + h * 0.6 - t * 0.85, w, cy: y + h * 0.6 });
    if (th.kind === "spring") list.push({ k: "spring", x: x + w * 0.4, y: y + h * 0.55 });
    if (th.kind === "hut") list.push({ k: "smoke", x: x + w * 0.25 + 4, y: y + 2 });
    if (th.kind === "shop" && th.trader === "falafel") list.push({ k: "steam", x: (th.x + th.w - 0.3) * t, y: (th.base - 0.7) * t });
    if (th.kind === "rail") list.push({ k: "tram", x, y, w, h });
    if (th.kind === "prop" && th.p === "flag") list.push({ k: "flag", x: x + t / 2, y: y + t * 0.85 - t * 3.15, over: true });
    if (th.kind === "prop" && th.p === "hives") list.push({ k: "bees", x: x + t / 2, y: y + t * 0.3, over: true });
  }
  // pigeons in Jerusalem's stone streets, butterflies in the hills, birds over everything
  if (["market", "streets", "town"].includes(z.id)) {
    for (let i = 0; i < 6 * (z.areas ? z.areas.length : 1); i++) { const tile = z.walkTiles[Math.floor(rand() * z.walkTiles.length)]; if (tile) list.push({ k: "pigeon", x: (tile[0] + rand()) * t, y: (tile[1] + 0.5 + rand() * 0.4) * t, ph: rand() * 10 }); }
  }
  if (z.id === "hills" || z.id === "nature") for (let i = 0; i < 5; i++) list.push({ k: "butterfly", x: rand() * z.w * t, y: (5 + rand() * (z.h - 7)) * t, ph: rand() * 10, c: ["#f2c230", "#ffffff", "#e98bb0", "#8ac4f2"][i % 4], over: true });
  list.push({ k: "birds", ph: rand() * 100, over: true });
  // (a big place made of parts: each part's own bits, at its spot: mkmJerusalem)
  for (const a of z.areas || [{ id: z.id, x: 0, y: 0, w: z.w, h: z.h, theme: z.theme }]) {
    const ox = a.x * t, oy = a.y * t;
    if (a.id === "market" && (a.theme.over === "ironroof" || a.theme.over === "beams")) for (const gx of [4.5, 12.5, 21, 29.5]) list.push({ k: "ray", x: ox + gx * t, y: oy + (a.rayY || 1) * t, over: true, ph: rand() * 6 });
    if (a.id === "town" && z.country === "il") for (const gx of [5, 17, 27]) list.push({ k: "ray", x: ox + gx * t, y: oy + (a.rayY || 13) * t, over: true, ph: rand() * 6, short: true });
    if (a.id === "hills" || a.id === "streets") for (let i = 0; i < 8; i++) list.push({ k: "leaf", x: ox + rand() * a.w * t, y: oy + rand() * a.h * t, ph: rand() * 20, over: true, petal: z.id === "hills" && i % 2 === 0 });
  }
  z._amb = list;
  return list;
}

function mkmInView(view, x, y, pad) {
  if (!view) return true;
  return x > view.x - pad && x < view.x + view.w + pad && y > view.y - pad && y < view.y + view.h + pad;
}

// Water shimmer, waves, swimmers floating in the Dead Sea, fountain spray, smoke, pigeons, the tram (under the people).
function mkDrawAmbient(ctx, z, time, view) {
  const t = MK.tile;
  try {
    ctx.save();
    for (const a of mkmAmbientList(z)) {
      if (a.over) continue;
      if (a.k === "shimmer") {
        ctx.lineWidth = 1.5;
        for (let i = 0; i < a.n; i++) {
          const px = a.x + ((i * 97.3 + time * (a.dead ? 6 : 14) * (i % 2 ? 1 : -1)) % a.w + a.w) % a.w;
          const py = a.y + ((i * 53.7) % a.h);
          if (!mkmInView(view, px, py, 40)) continue;
          const f = 0.5 + 0.5 * Math.sin(time * 1.6 + i);
          ctx.strokeStyle = `rgba(255,255,255,${0.12 + f * 0.25})`;
          ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 9, py - 2.5 * f, px + 18 + f * 6, py); ctx.stroke();
        }
      } else if (a.k === "waves") {
        if (!mkmInView(view, a.x + a.w / 2, a.y, a.w)) continue;
        for (let k = 0; k < 2; k++) {
          const ph = (time * 0.35 + k * 0.5) % 1, wy = a.y + t * 1.6 * (1 - ph) + 2;
          ctx.fillStyle = `rgba(255,255,255,${0.55 * Math.sin(ph * Math.PI)})`;
          for (let px = a.x; px < a.x + a.w; px += 16) { if (!mkmInView(view, px, wy, 20)) continue; mkEllipse(ctx, px, wy + Math.sin(px * 0.04 + time * 1.5) * 3, 11, 2.6); ctx.fill(); }
        }
        ctx.strokeStyle = `rgba(255,255,255,${0.5 + 0.3 * Math.sin(time * 1.3)})`; ctx.lineWidth = 2;
        ctx.beginPath(); for (let px = a.x; px <= a.x + a.w; px += 10) ctx.lineTo(px, a.y + 3 + Math.sin(px * 0.05 + time * 1.3) * 2.5 + Math.sin(time * 0.9) * 3); ctx.stroke();
      } else if (a.k === "floater") {
        // someone floating on their back in the salty water, reading a newspaper
        const bob = Math.sin(time * 1.2 + a.ph) * 1.5, drift = Math.sin(time * 0.1 + a.ph) * 12;
        const px = a.x + drift, py = a.y + bob;
        if (!mkmInView(view, px, py, 40)) continue;
        ctx.fillStyle = "rgba(255,255,255,0.35)"; mkEllipse(ctx, px, py + 3, 20, 5); ctx.fill();
        const skin = ["#eec3a3", "#d9a27c", "#b97c56", "#f6d8c4", "#8b5a3c"][a.look % 5];
        ctx.fillStyle = ["#e63946", "#2a9d8f", "#264653", "#f4a261", "#8338ec"][a.look % 5]; mkEllipse(ctx, px, py, 9, 4); ctx.fill();
        ctx.fillStyle = skin; mkEllipse(ctx, px - 12, py - 1, 4, 3.5); ctx.fill(); mkEllipse(ctx, px + 12, py + 1, 6, 2); ctx.fill();
        ctx.fillStyle = "#2b211c"; mkEllipse(ctx, px - 14, py - 2, 3, 2.6); ctx.fill();
        if (a.look % 2 === 0) { ctx.fillStyle = "#f4f1ea"; ctx.save(); ctx.translate(px - 4, py - 6); ctx.rotate(-0.2); ctx.fillRect(-7, -5, 14, 9); ctx.fillStyle = "#9a9a9a"; for (let k = 0; k < 4; k++) ctx.fillRect(-5, -3 + k * 2, 10, 0.8); ctx.restore(); }
        else { ctx.fillStyle = skin; mkEllipse(ctx, px - 5, py - 4, 2, 4); ctx.fill(); mkEllipse(ctx, px + 4, py - 4, 2, 4); ctx.fill(); }
        ctx.strokeStyle = "rgba(255,255,255,0.4)"; ctx.lineWidth = 1; mkEllipse(ctx, px, py + 1, 22 + Math.sin(time * 2 + a.ph) * 2, 7); ctx.stroke();
      } else if (a.k === "fountain") {
        if (!mkmInView(view, a.x, a.y, 80)) continue;
        for (let i = 0; i < 18; i++) {
          const ph = (time * 0.9 + i / 18) % 1, ang = (i / 18) * Math.PI * 2;
          const r = ph * a.w * 0.32, px = a.x + Math.cos(ang) * r, py = a.y - Math.sin(ph * Math.PI) * 16 + ph * (a.cy - a.y) * 0.9 + Math.sin(ang) * r * 0.4;
          ctx.fillStyle = `rgba(220,245,255,${0.85 - ph * 0.5})`; mkEllipse(ctx, px, py, 1.6, 2.2); ctx.fill();
        }
        ctx.strokeStyle = `rgba(255,255,255,${0.5})`; ctx.lineWidth = 1;
        for (let k = 0; k < 2; k++) { const ph = (time * 0.5 + k * 0.5) % 1; mkEllipse(ctx, a.x, a.cy, a.w * 0.12 + ph * a.w * 0.25, (a.w * 0.12 + ph * a.w * 0.25) * 0.4); ctx.globalAlpha = 1 - ph; ctx.stroke(); ctx.globalAlpha = 1; }
      } else if (a.k === "spring") {
        if (!mkmInView(view, a.x, a.y, 80)) continue;
        ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 1;
        for (let k = 0; k < 3; k++) { const ph = (time * 0.4 + k / 3) % 1; ctx.globalAlpha = 1 - ph; mkEllipse(ctx, a.x + 4, a.y + 2, 4 + ph * 26, (4 + ph * 26) * 0.35); ctx.stroke(); }
        ctx.globalAlpha = 1;
      } else if (a.k === "smoke" || a.k === "steam") {
        if (!mkmInView(view, a.x, a.y, 80)) continue;
        for (let i = 0; i < 6; i++) {
          const ph = (time * 0.18 + i / 6) % 1;
          const px = a.x + Math.sin(ph * 5 + i) * 4 + ph * 18, py = a.y - ph * t * 1.6;
          ctx.fillStyle = a.k === "smoke" ? `rgba(220,220,225,${0.45 * (1 - ph)})` : `rgba(255,255,255,${0.4 * (1 - ph)})`;
          mkEllipse(ctx, px, py, 4 + ph * 9, 3.5 + ph * 7); ctx.fill();
        }
      } else if (a.k === "pigeon") {
        const hop = Math.max(0, Math.sin(time * 3 + a.ph)) > 0.92 ? 2 : 0;
        const peck = Math.sin(time * 5 + a.ph * 3) > 0.6;
        const px = a.x + Math.sin(time * 0.2 + a.ph) * 10, py = a.y - hop;
        if (!mkmInView(view, px, py, 20)) continue;
        const dir = Math.cos(time * 0.2 + a.ph) > 0 ? 1 : -1;
        ctx.fillStyle = "rgba(0,0,0,0.18)"; mkEllipse(ctx, px + 1, a.y + 2, 5, 1.5); ctx.fill();
        ctx.fillStyle = "#8a8f98"; mkEllipse(ctx, px, py - 3, 5, 3.2); ctx.fill();
        ctx.fillStyle = "#6f7480"; mkEllipse(ctx, px - dir * 4, py - 2.6, 2.6, 1.6); ctx.fill();
        ctx.fillStyle = "#7a8a8a"; mkEllipse(ctx, px + dir * 3.5, py - (peck ? 2.5 : 6), 2.3, 2.3); ctx.fill();
        ctx.fillStyle = "#4a8a7a"; mkEllipse(ctx, px + dir * 2.5, py - (peck ? 3 : 4.5), 1.6, 1.4); ctx.fill();
        ctx.fillStyle = "#e0a040"; ctx.fillRect(px + dir * 5.2 - 0.6, py - (peck ? 2.4 : 6), 1.4, 1);
        ctx.fillStyle = "#c86a5a"; ctx.fillRect(px - 1, py, 1, 2); ctx.fillRect(px + 1, py, 1, 2);
      } else if (a.k === "tram") {
        // the Jerusalem light rail (or a streetcar) slides past now and then
        const period = 38, ph = (time % period) / period;
        if (ph > 0.42) continue;
        const len = t * 9, px = a.x + a.w + t - (ph / 0.42) * (a.w + len + t * 2), py = a.y + a.h * 0.75;
        if (!mkmInView(view, px + len / 2, py, len)) continue;
        ctx.save(); ctx.beginPath(); ctx.rect(a.x, a.y - t * 2, a.w, a.h + t * 2); ctx.clip();
        ctx.fillStyle = "rgba(20,20,30,0.3)"; ctx.fillRect(px + 6, py - 2, len, 8);
        const body = z.country === "il" ? "#e9eaea" : z.country === "us" ? "#c9d3d8" : "#d8392b";
        ctx.fillStyle = body; mkRoundRect(ctx, px, py - t * 1.1, len, t * 1.1, 12); ctx.fill();
        ctx.fillStyle = "#2b3640"; for (let wx = px + 14; wx < px + len - 20; wx += 26) mkRoundRect(ctx, wx, py - t * 0.95, 20, t * 0.42, 4), ctx.fill();
        ctx.fillStyle = z.country === "il" ? "#c0392b" : "#2b2b2b"; ctx.fillRect(px, py - t * 0.38, len, 3);
        ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.fillRect(px + 8, py - t * 1.08, len - 16, 2);
        ctx.fillStyle = "#3a3a3e"; for (let k = 1; k < 3; k++) ctx.fillRect(px + len * k / 3, py - t * 1.1, 2, t * 1.1);
        ctx.restore();
      }
    }
    ctx.restore();
  } catch (error) { if (typeof reportProblem === "function") reportProblem(error, "market ambient"); }
}

// Birds, falling leaves and petals, butterflies, bees, light rays, a waving flag (over the people).
function mkDrawAmbientOver(ctx, z, time, view) {
  const t = MK.tile;
  try {
    ctx.save();
    for (const a of mkmAmbientList(z)) {
      if (!a.over) continue;
      if (a.k === "birds") {
        const period = 26, ph = ((time + a.ph) % period) / period;
        if (ph > 0.5) continue;
        const W = z.w * t, bx = -t * 2 + (ph / 0.5) * (W + t * 4), by = t * (1.5 + (a.ph % 5));
        if (!mkmInView(view, bx, by, 200)) continue;
        for (let i = 0; i < 4; i++) {
          const px = bx - i * 22 - (i % 2) * 8, py = by + i * 9 + Math.sin(time * 2 + i) * 3, flap = Math.sin(time * 9 + i * 1.7) * 4;
          ctx.fillStyle = "rgba(0,0,0,0.12)"; mkEllipse(ctx, px + 30, py + t * 2.5, 5, 1.5); ctx.fill();
          ctx.strokeStyle = "#3a3a42"; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(px - 7, py - flap); ctx.quadraticCurveTo(px - 3, py - 2, px, py); ctx.quadraticCurveTo(px + 3, py - 2, px + 7, py - flap); ctx.stroke();
        }
      } else if (a.k === "leaf") {
        const ph = ((time * 0.07 + a.ph) % 1);
        const px = a.x + Math.sin(time * 0.8 + a.ph) * 22 + ph * 40, py = a.y + ph * t * 4;
        if (!mkmInView(view, px, py, 20)) continue;
        ctx.save(); ctx.translate(px, py); ctx.rotate(time * 1.5 + a.ph);
        ctx.fillStyle = a.petal ? "rgba(250,215,228,0.95)" : ["#c98a3a", "#a6b04a", "#d8b46a"][Math.floor(a.ph) % 3];
        mkEllipse(ctx, 0, 0, a.petal ? 2.2 : 3.2, a.petal ? 1.6 : 1.6); ctx.fill(); ctx.restore();
      } else if (a.k === "butterfly") {
        const px = a.x + Math.sin(time * 0.35 + a.ph) * t * 2.5, py = a.y + Math.sin(time * 0.6 + a.ph * 2) * t * 0.8 - t * 0.5;
        if (!mkmInView(view, px, py, 20)) continue;
        const f = Math.abs(Math.sin(time * 12 + a.ph));
        ctx.fillStyle = a.c; mkEllipse(ctx, px - 2.5 * f, py, 2.6 * f + 0.5, 2.2); ctx.fill(); mkEllipse(ctx, px + 2.5 * f, py, 2.6 * f + 0.5, 2.2); ctx.fill();
        ctx.fillStyle = "#2b2b2b"; ctx.fillRect(px - 0.5, py - 2, 1, 4);
      } else if (a.k === "bees") {
        if (!mkmInView(view, a.x, a.y, 60)) continue;
        for (let i = 0; i < 5; i++) { const px = a.x + Math.sin(time * 2.3 + i * 2) * 18, py = a.y + Math.cos(time * 3.1 + i) * 10 - 6; ctx.fillStyle = "#f2c230"; mkEllipse(ctx, px, py, 1.8, 1.3); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.7)"; mkEllipse(ctx, px, py - 1.5, 1.4, 0.8); ctx.fill(); }
      } else if (a.k === "ray") {
        // soft light falling through the roof (the covered market, the souk)
        const len = a.short ? t * 6 : t * 15, f = 0.6 + 0.4 * Math.sin(time * 0.5 + a.ph);
        if (!mkmInView(view, a.x + len * 0.3, a.y + len / 2, len)) continue;
        const g = ctx.createLinearGradient(a.x, a.y, a.x + len * 0.35, a.y + len);
        g.addColorStop(0, `rgba(255,240,200,${0.11 * f})`); g.addColorStop(1, "rgba(255,240,200,0)");
        ctx.fillStyle = g; mkmPoly(ctx, [[a.x - 10, a.y], [a.x + 22, a.y], [a.x + 22 + len * 0.35, a.y + len], [a.x - 30 + len * 0.35, a.y + len]]); ctx.fill();
        for (let i = 0; i < 6; i++) { // dust in the light
          const ph = (time * 0.05 + i / 6 + a.ph) % 1, px = a.x + ph * len * 0.35 + Math.sin(time + i) * 10, py = a.y + ph * len;
          ctx.fillStyle = `rgba(255,250,230,${0.5 * (1 - ph)})`; mkEllipse(ctx, px, py, 1, 1); ctx.fill();
        }
      } else if (a.k === "flag") {
        if (!mkmInView(view, a.x, a.y, 120)) continue;
        const fw = t * 2.2, fh = t * 1.3, cols = z.country === "mx" ? ["#006847", "#ffffff", "#ce1126"] : ["#2a6f9a", "#ffffff", "#2a6f9a"];
        for (let i = 0; i < 18; i++) {
          const f0 = i / 18, f1 = (i + 1) / 18, wv = (f) => Math.sin(time * 3 - f * 6) * 5 * f;
          ctx.fillStyle = cols[Math.floor(f0 * 3)];
          mkmPoly(ctx, [[a.x + f0 * fw, a.y + wv(f0)], [a.x + f1 * fw + 0.5, a.y + wv(f1)], [a.x + f1 * fw + 0.5, a.y + fh + wv(f1)], [a.x + f0 * fw, a.y + fh + wv(f0)]]); ctx.fill();
        }
        if (z.country === "mx") { ctx.fillStyle = "#8a5a2a"; mkEllipse(ctx, a.x + fw / 2, a.y + fh / 2 + Math.sin(time * 3 - 3) * 2.5, 5, 5); ctx.fill(); }
      }
    }
    ctx.restore();
  } catch (error) { if (typeof reportProblem === "function") reportProblem(error, "market ambient over"); }
}

// ---------- Things to gather: trees, branches, mud, salt ----------

// The ground under a gathering spot (drawn into the ground picture).
function mkmGatherGround(ctx, p) {
  const t = MK.tile, cx = (p.x + 0.5) * t, cy = (p.y + 0.8) * t, rand = mkRand("gg" + p.gid);
  if (p.res === "mud" || p.res === "salt") return;
  ctx.fillStyle = "rgba(90,70,40,0.25)"; mkEllipse(ctx, cx, cy, t * 0.5, t * 0.2); ctx.fill();
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = p.res === "pine" ? "rgba(150,100,50,0.6)" : p.res === "almond" ? "rgba(250,215,228,0.9)" : "rgba(120,110,60,0.5)";
    mkEllipse(ctx, cx + (rand() - 0.5) * t * 1.3, cy + (rand() - 0.5) * t * 0.45, 2.2, 1, rand() * 3); ctx.fill();
  }
}

const mkmGatherCache = new Map();
// Draw a gathering spot standing on its square (sorted with the people). state.ready: full (a tree, a full mud pit, salt)
// or taken (a stump, a scraped pit, bare shore); state.grow 0 … 1 while it grows back.
// Every tree to chop is drawn the same (2026-12-24f, Daniel: "all trees should look the same so we know we can cut them").
const MK_CHOP = { k: "oak", s: 1.05, seed: "chop-tree" };
function mkDrawGather(ctx, point, state, time = 0) {
  const t = MK.tile;
  state = state || { ready: true };
  const ready = state.ready !== false;
  const grow = ready ? 1 : Math.round(Math.max(0, Math.min(1, state.grow || 0)) * 4) / 4;
  const key = point.res + "|" + point.gid + "|" + (ready ? "R" : "G" + grow);
  let pic = mkmGatherCache.get(key);
  if (!pic) {
    pic = mkmGatherPicture(point, ready, grow);
    mkmGatherCache.set(key, pic);
  }
  const fx = (point.x + 0.5) * t, fy = (point.y + 0.85) * t;
  ctx.save();
  ctx.translate(fx, fy);
  const tree = MK_TALL_RES.includes(point.res);
  if (tree && (ready || grow >= 0.75)) { const sway = Math.sin(time * 0.8 + point.x * 1.7 + point.y) * 0.015; ctx.transform(1, 0, sway, 1, 0, 0); }
  ctx.drawImage(pic, -2 * t, -3.5 * t, 4 * t, 4 * t);
  ctx.restore();
  // a glint on wet mud and on salt crystals
  if (ready && (point.res === "mud" || point.res === "salt")) {
    const f = Math.max(0, Math.sin(time * 2 + point.x));
    ctx.fillStyle = `rgba(255,255,255,${0.7 * f})`;
    const gx = fx + (point.res === "salt" ? -6 : 5), gy = fy - (point.res === "salt" ? 16 : 9);
    ctx.beginPath(); ctx.moveTo(gx, gy - 4); ctx.lineTo(gx + 1, gy - 1); ctx.lineTo(gx + 4, gy); ctx.lineTo(gx + 1, gy + 1); ctx.lineTo(gx, gy + 4); ctx.lineTo(gx - 1, gy + 1); ctx.lineTo(gx - 4, gy); ctx.lineTo(gx - 1, gy - 1); ctx.closePath(); ctx.fill();
  }
}

// The picture of a gathering spot (made once per look): 4 × 4 squares, its foot at (2, 3.5) squares.
function mkmGatherPicture(p, ready, grow) {
  const t = MK.tile, k = 2;
  const c = document.createElement("canvas");
  c.width = c.height = Math.round(4 * t * k);
  const ctx = c.getContext("2d");
  ctx.scale(k, k); ctx.translate(2 * t, 3.5 * t);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const rand = mkRand("gp" + p.gid);
  try {
    if (MK_TALL_RES.includes(p.res)) {
      const s = { pine: 1.0, oak: 0.95, carob: 0.95, almond: 0.85, olive: 0.9 }[p.res] || 0.8;
      if (MK_FRUIT_RES.includes(p.res)) mkmTree(ctx, ready ? p.res + "!" : p.res + "0", 0, 0, s, "g" + p.gid, "all"); // a fruit tree: with ripe fruit, or picked (Market Traders 4)
      else if (ready) mkmTree(ctx, MK_CHOP.k, 0, 0, MK_CHOP.s, MK_CHOP.seed, "all"); // (every tree to chop looks the same, 2026-12-24f)
      else {
        // a stump with its rings (and a young tree growing back beside it)
        mkmShadow(ctx, 6, 0, t * 0.35, t * 0.1);
        const sw = 10;
        ctx.fillStyle = "#6a5444"; mkmPoly(ctx, [[-sw - 2, 0], [sw + 2, 0], [sw, -10], [-sw, -10]]); ctx.fill();
        ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(sw * 0.3, -10, sw * 0.7, 10);
        ctx.fillStyle = "#d8b07a"; mkEllipse(ctx, 0, -10, sw, sw * 0.42); ctx.fill();
        ctx.strokeStyle = "rgba(120,80,40,0.6)"; ctx.lineWidth = 0.7; for (let r = 2; r < sw; r += 2.2) { mkEllipse(ctx, 0.5, -10, r, r * 0.42); ctx.stroke(); }
        for (let i = 0; i < 6; i++) { ctx.fillStyle = "#e4c48e"; ctx.fillRect((rand() - 0.5) * 30, (rand() - 0.2) * 8, 2, 1.2); }
        if (grow >= 0.75) mkmTree(ctx, MK_CHOP.k, 12, 2, MK_CHOP.s * 0.45, MK_CHOP.seed + "young", "all"); // (just a stump for a long while, then a young tree)
      }
    } else if (p.res === "branch") {
      mkmShadow(ctx, 4, -2, t * 0.42, t * 0.12);
      const n = ready ? 7 : 2;
      for (let i = 0; i < n; i++) {
        const a = (rand() - 0.5) * 0.7, len = t * (0.45 + rand() * 0.35), y0 = -3 - i * (ready ? 2 : 0);
        ctx.strokeStyle = mkmVary("#7a5a3a", rand, 0.12); ctx.lineWidth = 3 + rand() * 2;
        ctx.beginPath(); ctx.moveTo(-len / 2 * Math.cos(a), y0 - len / 2 * Math.sin(a)); ctx.lineTo(len / 2 * Math.cos(a), y0 + len / 2 * Math.sin(a)); ctx.stroke();
        ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(len * 0.1, y0); ctx.lineTo(len * 0.25, y0 - 7); ctx.moveTo(-len * 0.15, y0); ctx.lineTo(-len * 0.3, y0 - 6); ctx.stroke();
        if (ready && i % 2 === 0) { ctx.fillStyle = "#56723e"; mkEllipse(ctx, len * 0.25, y0 - 8, 4, 2.2); ctx.fill(); }
      }
      if (ready) { ctx.strokeStyle = "#8a6a3a"; ctx.lineWidth = 1.2; mkEllipse(ctx, 0, -6, t * 0.2, 5); ctx.stroke(); } // tied with a string
    } else if (p.res === "mud") {
      // a pit of black, shiny Dead Sea mud with a raised rim of wet sand (scraped, it is grey and cracked)
      const rx = t * 0.62, ry = t * 0.27, cy = -9;
      mkmShadow(ctx, 2, cy + 4, rx * 1.05, ry * 0.9, 0.18);
      ctx.fillStyle = "#b39e82"; mkEllipse(ctx, 0, cy, rx, ry); ctx.fill(); // the rim
      ctx.fillStyle = "#cdb89a"; mkEllipse(ctx, -1, cy - 1.5, rx * 0.96, ry * 0.86); ctx.fill();
      ctx.fillStyle = "#6a5644"; mkEllipse(ctx, 0, cy + 0.5, rx * 0.84, ry * 0.72); ctx.fill(); // the hole's inside wall
      if (ready) {
        const g = ctx.createRadialGradient(-rx * 0.3, cy - 2, 1, 0, cy + 1, rx * 0.85);
        g.addColorStop(0, "#5c524a"); g.addColorStop(0.45, "#2e2824"); g.addColorStop(1, "#171311");
        ctx.fillStyle = g; mkEllipse(ctx, 0, cy + 1.5, rx * 0.8, ry * 0.62); ctx.fill();
        // swirls and bubbles in the mud, and the sky shining on it
        ctx.strokeStyle = "rgba(120,105,90,0.45)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(4, cy + 2, rx * 0.4, ry * 0.25, 0.1, 0.3, 2.6); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(-6, cy + 3, rx * 0.25, ry * 0.15, 0, 3.4, 5.6); ctx.stroke();
        for (let i = 0; i < 4; i++) { ctx.strokeStyle = "rgba(170,160,150,0.55)"; mkEllipse(ctx, (rand() - 0.5) * rx * 1.1, cy + 1 + (rand() - 0.5) * ry * 0.7, 1.4 + rand() * 1.6, 1 + rand()); ctx.stroke(); }
        ctx.fillStyle = "rgba(220,235,255,0.5)"; mkEllipse(ctx, -rx * 0.35, cy - 1, rx * 0.22, 1.8, -0.1); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.75)"; mkEllipse(ctx, -rx * 0.4, cy - 1.2, 3, 0.9); ctx.fill();
        // muddy handprints on the rim
        ctx.fillStyle = "rgba(40,32,28,0.55)"; for (const [hx, hy] of [[rx * 0.75, cy - 2], [-rx * 0.85, cy + 3]]) { mkEllipse(ctx, hx, hy, 2.6, 1.8); ctx.fill(); for (let f = 0; f < 4; f++) { mkEllipse(ctx, hx - 2.5 + f * 1.7, hy - 2.6, 0.7, 1.3); ctx.fill(); } }
      } else {
        ctx.fillStyle = "#8f877c"; mkEllipse(ctx, 0, cy + 1.5, rx * 0.8, ry * 0.62); ctx.fill();
        ctx.strokeStyle = "rgba(60,50,40,0.5)"; ctx.lineWidth = 0.8;
        for (let i = 0; i < 9; i++) { const ax = (rand() - 0.5) * rx * 1.2, ay = cy + 1.5 + (rand() - 0.5) * ry * 0.9; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + (rand() - 0.5) * 10, ay + (rand() - 0.5) * 4); ctx.stroke(); }
        if (grow > 0) { ctx.fillStyle = `rgba(30,26,24,${0.3 + grow * 0.6})`; mkEllipse(ctx, 0, cy + 1.5, rx * 0.75 * grow, ry * 0.58 * grow); ctx.fill(); }
      }
      // a little wooden sign with a drawing of mud, and a bucket
      ctx.fillStyle = "#7a5a3a"; ctx.fillRect(rx * 0.85, -t * 0.82, 2.5, t * 0.65);
      ctx.fillStyle = "#c9a46a"; mkRoundRect(ctx, rx * 0.62, -t * 0.95, t * 0.36, t * 0.22, 2); ctx.fill();
      ctx.strokeStyle = "#8a6a3a"; ctx.lineWidth = 0.8; mkRoundRect(ctx, rx * 0.62, -t * 0.95, t * 0.36, t * 0.22, 2); ctx.stroke();
      ctx.fillStyle = "#2a2624"; mkEllipse(ctx, rx * 0.62 + t * 0.18, -t * 0.84, 4, 2.4); ctx.fill();
      if (ready) {
        const bx = -rx - 4, by = -2;
        ctx.fillStyle = "#3f7fb0"; mkmPoly(ctx, [[bx - 5, by - 10], [bx + 5, by - 10], [bx + 4, by], [bx - 4, by]]); ctx.fill();
        ctx.fillStyle = "#2a2624"; mkEllipse(ctx, bx, by - 10, 5, 1.8); ctx.fill();
        ctx.strokeStyle = "#2a4a6a"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(bx, by - 10, 5, Math.PI, 0); ctx.stroke();
      }
    } else if (p.res === "salt") {
      // white salt crystals by the water (or a thin white crust when taken)
      ctx.fillStyle = "rgba(160,220,220,0.5)"; mkEllipse(ctx, 0, -5, t * 0.5, t * 0.18); ctx.fill();
      ctx.fillStyle = "#f6f5ef"; mkEllipse(ctx, 0, -6, t * 0.4, t * 0.13); ctx.fill();
      const n = ready ? 9 : Math.round(grow * 5);
      for (let i = 0; i < n; i++) {
        const px = (rand() - 0.5) * t * 0.7, py = -6 - rand() * 6, s = 4 + rand() * (ready ? 7 : 3);
        ctx.fillStyle = "rgba(60,90,100,0.25)"; ctx.fillRect(px - s / 2 + 1.5, py - s + 1.5, s, s);
        ctx.fillStyle = "#ffffff"; ctx.fillRect(px - s / 2, py - s, s, s);
        ctx.fillStyle = "#dfe9ea"; mkmPoly(ctx, [[px + s / 2, py - s], [px + s / 2 + s * 0.35, py - s - s * 0.25], [px + s / 2 + s * 0.35, py - s * 0.25], [px + s / 2, py]]); ctx.fill();
        ctx.fillStyle = "#fbfdfc"; mkmPoly(ctx, [[px - s / 2, py - s], [px - s / 2 + s * 0.35, py - s - s * 0.25], [px + s / 2 + s * 0.35, py - s - s * 0.25], [px + s / 2, py - s]]); ctx.fill();
      }
    }
  } catch (error) { if (typeof reportProblem === "function") reportProblem(error, "market gather picture"); }
  return c;
}

// The Dead Sea gate's barrier: down (shut) or up (open), moving smoothly between them.
function mkDrawGateBar(ctx, z, open, time = 0) {
  if (!z || !z.gate) return;
  const t = MK.tile, g = z.gate;
  const target = open ? 1 : 0;
  if (z._gateA == null) z._gateA = target;
  const dt = z._gateT == null ? 0 : Math.max(0, Math.min(0.1, time - z._gateT));
  z._gateT = time;
  z._gateA += Math.sign(target - z._gateA) * Math.min(Math.abs(target - z._gateA), dt * 1.6);
  const a = z._gateA;
  const px = g.x * t + 2, py = (g.y + 0.62) * t, len = g.w * t - 6;
  ctx.save();
  // the barrier's box on the left post
  ctx.fillStyle = "#e9e4d8"; mkRoundRect(ctx, px - 7, py - 8, 12, 16, 3); ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(px + 1, py - 8, 4, 16);
  // the arm, red and white
  ctx.translate(px, py - 2);
  ctx.rotate(-a * Math.PI * 0.45);
  ctx.fillStyle = "rgba(20,12,30,0.2)"; ctx.fillRect(4, 6 - a * 6, len, 4);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? "#ffffff" : "#e63946"; ctx.fillRect(i * len / 6, -2.5, len / 6 + 0.5, 5); }
  ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 0.8; ctx.strokeRect(0, -2.5, len, 5);
  ctx.restore();
  // a little light: red when shut, green (blinking) when open
  const on = open ? Math.sin(time * 4) > -0.3 : true;
  ctx.fillStyle = open ? (on ? "#3ddc84" : "#1f6a42") : "#ff4a3a";
  mkEllipse(ctx, px - 1, py - 11, 2.6, 2.6); ctx.fill();
  if (on) mkmSpot(ctx, px - 1, py - 11, 8, 8, open ? "#3ddc84" : "#ff4a3a", 0.5);
}

// ---------- My stall's things, and items drawn on the map ----------

// My things on my stall's counter (x, y, w, h in map units): one row, or two rows when there are many.
function mkDrawStallGoods(ctx, x, y, w, h, items) {
  const list = (items || []).filter(Boolean);
  if (!list.length) return;
  const rows = list.length > 6 ? 2 : 1;
  const perRow = Math.ceil(list.length / rows);
  const size = Math.min(h * (rows === 2 ? 1.05 : 1.5), (w / perRow) * 1.08);
  for (let r = 0; r < rows; r++) {
    const row = list.slice(r * perRow, (r + 1) * perRow);
    const yy = y + (rows === 2 ? (r === 0 ? h * 0.15 : h * 0.75) : h * 0.5);
    const step = w / row.length;
    row.forEach((it, i) => {
      const xx = x + step * (i + 0.5) + (r === 0 && rows === 2 ? step * 0.25 : 0);
      ctx.fillStyle = "rgba(20,10,10,0.25)"; mkEllipse(ctx, xx + 1.5, yy + size * 0.3, size * 0.34, size * 0.09); ctx.fill();
      mkDrawItemAt(ctx, it, xx, yy, size);
    });
  }
}

// An item drawn right onto a picture (its art, or its emoji).
function mkDrawItemAt(ctx, item, x, y, size) {
  if (!item) return;
  try {
    if (item.art && typeof mkDrawArt === "function" && mkDrawArt(ctx, x, y, size, item.art, item.id)) return;
    if (item.art && item.art.art === "shell") { mkDrawShell(ctx, x, y, size, item.art, item.id); return; }
    if (item.art && (!item.art.art || ["stone", "crystal", "fossil"].includes(item.art.art))) { mkDrawStone(ctx, x, y, size, item.art, item.id); return; }
  } catch (error) { if (typeof reportProblem === "function") reportProblem(error, "market item art"); }
  ctx.save();
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.font = `${Math.round(size * 0.85)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
  ctx.fillText([...(item.emoji || "📦")][0], x, y);
  ctx.restore();
}
