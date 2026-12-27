// market-town.js — MARKET TRADERS: THE OTHER COUNTRIES ARE ONE BIG MAP TOO (2026-12-27c). Written by Claude.
// Daniel: "Can you update pike place market and the other countries so it is as good as the shuk in terms of having
// shops on the side to rent that extends to the right as more people buy shops, and blending the different sections of
// the map together."
//
// Mexico, Seattle and Berlin are built like Jerusalem now (market-map.js mkmJerusalem): ONE place, "market", made of
// parts (z.areas): the town square (left, x 0–31), the neighborhood of homes below it ("quarter", market-homes.js), and
// the market (x 32–65). Between the square and the market a road comes in from the top, with the bus stop and the big
// order board. Below the market: the barber, the clothes shop and the main restaurant with tables outside, a garden
// with fruit trees, and at the bottom the bay (Seattle), a tree-lined walk (Mexico) or the park (Berlin).
// To the right of the market a street of stalls for rent, 6 a section; it grows by itself when 30% or less of the
// stalls are free (market-own.js mkShukSections), exactly like HaEgoz Street.

// What is different on each country's street of stalls (the rest: market-map.js MKM_EGOZ). foot = rows at the bottom
// of the map that belong to the bay / the park, so the street's end wall stops above them.
const MKM_STREETS = {
  mx: { x: 66, rent: [140, 130, 140, 120, 115, 120], fruit: ["orange", "mango"], trees: ["jacaranda", "jacaranda", "lemon"], pot: "planter", foot: 5, signColor: "#b8336a",
    sign: ["Calle Higuera", "Higuera Street"], stall: (n) => [`Un puesto en la calle Higuera, número ${n}`, `A stall on Higuera Street, number ${n}`] },
  us: { x: 66, rent: [140, 130, 140, 120, 115, 120], fruit: ["apple", "cherry"], trees: ["maple", "fir", "maple"], pot: "planter", foot: 7, signColor: "#1f4e3d", iron: "#5a3d28",
    sign: ["Post Alley", "סמטת פוסט"], stall: (n) => [`A stall on Post Alley, number ${n}`, `דּוּכָן בְּסִמְטַת פּוֹסְט, מִסְפָּר ${n}`] },
  de: { x: 66, rent: [140, 130, 140, 120, 115, 120], fruit: ["apple", "cherry"], trees: ["linden", "birch", "linden"], pot: "planter", foot: 3, signColor: "#2b3a55",
    sign: ["Oderberger Straße", "רחוב אודרברגר"], stall: (n) => [`Ein Stand in der Oderberger Straße, Nummer ${n}`, `דּוּכָן בִּרְחוֹב אוֹדֶרְבֶּרְגֶר, מִסְפָּר ${n}`] },
};
// The street of stalls of a country (Jerusalem: HaEgoz Street).
function mkmEgoz(c) { return MKM_STREETS[c] ? { ...MKM_EGOZ, ...MKM_STREETS[c] } : MKM_EGOZ; }

// The house walls' colors of the shop fronts (light, dark).
const MKM_FRONT_WALL = { il: ["#f2e8d2", "#e3d3b0"], mx: ["#f7d9a8", "#e8b981"], us: ["#c98468", "#a9634a"], de: ["#f0e6c8", "#dccb9c"] };
function mkmFrontWall() { return MKM_FRONT_WALL[mk.country] || MKM_FRONT_WALL.il; }

const MKM_PLAZA = {
  mx: { tree: "jacaranda", grass: "#a9b765" },
  us: { tree: "maple", grass: "#7aa25c" },
  de: { tree: "linden", grass: "#7ea35c" },
};

function mkmBigTown(c) {
  const H = MKH.rows, X = 32, E = mkmEgoz(c);
  let n = E.min;
  try { if (typeof mkShukSections === "function") n = mkShukSections(); } catch { n = E.min; }
  const W = E.x + mkmEgozW(n), B = mkmBuilder(c, "market", W, H), z = B.z;
  const town = mkmTown(c, "town"), market = mkmMarket(c, "market");
  z.areas = [...town.areas, { id: "market", x: X, y: 0, w: market.w + mkmEgozW(n), roofW: market.w, h: H, theme: market.theme }];
  z.homes = town.homes; // (the town is at 0, 0: the houses' squares stay the same)
  // the paving: the town's, fading into the market's and into the sidewalks below it (no seams)
  B.ground(town.theme.pave, [0, 0, X + 2, H], { c: town.theme.ground });
  B.ground("sidewalk", [X - 1, 15, W - X + 1, H - 15], { soft: true });
  B.ground(market.theme.pave, [X, 0, W - X, 17], { soft: true });
  for (const g of town.ground) {
    g.c = town.theme.ground;
    if (g.r && g.r[2] >= 30 && g.r[1] >= 14 && g.r[3] > 2) { g.soft = true; g.r = [g.r[0], g.r[1] - 0.6, g.r[2] + 1.6, g.r[3] + 0.6]; } // (the street and the neighborhood fade into the square and the garden)
  }
  mkmJoin(B, town, 0, 0);
  mkmJoin(B, market, X, 0);
  mkmEgozStreet(B, H, n);
  // the corner between the square and the market: a road comes in from the top; the bus stop is above my stall
  B.ground("asphalt", [X, 0, 8, 3]);
  B.solid(X, 0, 8, 1); // (the road goes on, off the map)
  z.decals.push({ k: "crossing", x: X, y: 2, w: 8 });
  B.block("shelter", X + 1, 3, 4, 1, { look: c });
  B.stop(X + 5, 3, c);
  B.prop("bin", X + 9, 3);
  B.lamp(X + 0.5, 2.6); B.lamp(X + 8.5, 2.6);
  mkmPlaza(B, W, H);
  return B.finish();
}

// Everything below the market.
function mkmPlaza(B, W, H) {
  const c = B.z.country, P = MKM_PLAZA[c], E = mkmEgoz(c), grass = (r) => B.ground("grass", r, { c: P.grass });
  mkmFrontRow(B);
  B.block("bld", 59, 15, 7, 4, { face: 2.4, floors: 2, tone: 3, band: true });
  // the way down from the bus stop, and in front of the barber and the clothes shop
  B.block("tree", 34, 17, 1, 1, { k: P.tree, s: 1 }); B.block("tree", 38, 17, 1, 1, { k: P.tree, s: 1 });
  B.prop("planter", 41, 21); B.prop("bench", 44, 22, { w2: true }); B.prop("planter", 51, 21);
  B.lamp(36, 19.5);
  // the garden: a cross of paths with a fountain in the middle, 4 fruit trees, benches
  grass([34, 26, 32, 13]);
  B.path("dirt", [[32.5, 32.5], [67, 32.5]], 1.4);
  B.path("dirt", [[42, 24.5], [42, 40.5]], 1.4); B.path("dirt", [[57.5, 27], [57.5, 40.5]], 1.4);
  B.block("fountain", 41, 32, 2, 2, { look: c });
  [[36, 28, 0], [47, 28, 1], [36, 36, 1], [47, 36, 0]].forEach(([x, y, k], i) => B.gather("park-fruit" + i, E.fruit[k], x, y, [x, y + 1]));
  for (const [x, y] of [[34, 26], [50, 26], [34, 38], [51, 37], [54, 35], [62, 29], [64, 37]]) B.block("tree", x, y, 1, 1, { k: P.tree, s: 0.95 });
  B.prop("bench", 38, 30, { w2: true }); B.prop("bench", 44, 35, { w2: true }); B.prop("bench", 60, 34, { w2: true }); B.prop("bench", 53, 30, { w2: true });
  if (c === "us") { B.prop("totem", 57, 36); B.prop("firepit", 60, 30); }
  else if (c === "de") { B.prop("firepit", 57, 36); B.prop("bikes", 60, 30); }
  else { B.prop("flag", 57, 36); B.prop("pots", 60, 30); }
  B.deco("catbowl", 52, 38); B.lamp(39.5, 32.2); B.lamp(44.8, 32.2); B.lamp(57.5, 32.2);
  // the bottom
  const row = (first, step, fn) => { let i = 0; for (let x = first; x < W - 4; x += step) fn(x, i++); };
  if (c === "us") { // Elliott Bay: a walk along the water
    B.ground("promenade", [32, 40, W - 32, 4]);
    B.thing("shore", 32, 43, W - 32, 1, {});
    B.block("sea", 32, 44, W - 32, H - 44, { look: "sound" });
    row(35, 9, (x) => { B.prop("bench", x, 42, { w2: true }); B.prop("lamppost", x + 5, 42); B.lamp(x + 5, 42); });
  } else if (c === "mx") {
    B.ground("promenade", [32, 40, W - 32, H - 45]);
    B.block("roofs", 32, H - 5, W - 32, 5, {});
    row(35, 8, (x) => { B.block("tree", x, 41, 1, 1, { k: P.tree, s: 1 }); B.prop("bench", x + 3, 44, { w2: true }); B.lamp(x + 3, 43); });
  } else {
    grass([32, 41, W - 32, H - 41]);
    B.path("dirt", [[32, 42.5], [W - 1, 42.5]], 1.5);
    B.block("trees", 32, H - 3, W - 32, 3, { kind: "linden" });
    row(36, 9, (x, i) => { B.prop(i % 2 ? "bikes" : "firepit", x, 45); B.prop("bench", x + 3, 44, { w2: true }); B.lamp(x + 4, 41.5); });
  }
  B.solid(W - 1, H - E.foot, 1, E.foot);
  B.z.people.push([49, 32, "town"], [57, 25, "market"]);
}

// Everyone who stands in the one big place of these countries.
for (const c of ["mx", "us", "de"]) {
  const R = MK_ROSTER[c];
  R.stalls = R.market;
  R.market = [...R.stalls, ...R.town];
}
