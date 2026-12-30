// market-jerusalem.js â MARKET TRADERS: JERUSALEM IN CLEAR AREAS (2026-12-30). Written by Claude.
// A Hebrew teacher tried the game and did not know where to go. Daniel: "we do not actually want circles, just separations
// with clear purposes for each area â¦ open space between them", and about the first picture: "get rid of the columns. The
// player stalls can be 2 rows like the shuk. The big house should be part of nachlaot â¦ Nachlaot should extend downwards as
// more players join with a central downwards road â¦ much larger park separation between sections".
//
//   🏰 Old City (left)   things made by hand: 11 traders, Hurva Square
//   ⛲ Center            you arrive here: bus, order board, barber, clothes, restaurants
//   🍋 The shuk          food and daily things: 8 stalls
//   🏪 Players' stalls   all the stalls for rent, two rows like the shuk; grows to the right (mkShukSections)
//   🏘 Nachlaot          all the homes: for rent on the left, the 21 delivery homes on the right of the middle road;
//                       grows down by itself, 6 homes a row (mkNachRows, "nach-<row>-<1â¦6>")
// Between and around them: a wide park with paths, and a road along the top.
//
// It replaces mkmJerusalem (market-map.js) and the places in MKM_BOARD, MKM_ALLEYS, MKM_FOOD, MKM_FOOD_ROW, MKM_EGOZ,
// MK_FRUIT and MK_ESTATE.il. Nobody loses anything: a stall or a house is saved by its NAME, and every name is still here.
// The map is big, so it is drawn in pieces (z.tiled: market-tiles.js).
// Live for everyone since 2026-12-30b; ?newmap=0 in the address = the old map, for now. The new map is its own room for the other players
// (mkNetZone), so nobody sees people walking through walls.
const MKJ_ON = new URLSearchParams(location.search).get("newmap") !== "0";
const MKN = {
  top: 7,                                  // the first row of the areas (above it: the road, a strip of park)
  old: [5, 30, 30], center: [45, 14], shuk: [85, 26], stalls: [121, 30],   // x, width(, height)
  nach: { x: 43, y: 30, road: [58, 4], side: 15 },
  left: [ // Nachlaot, left of the road: homes for rent [id, x, width], row by row
    [["big", 43, 8], ["lane-1", 53, 5]],
    [["n-long", 43, 7], ["n-red", 53, 5]],
    [["lane-2", 43, 5], ["lane-3", 48, 5], ["n-small", 55, 3]],
    [["lane-4", 43, 5], ["lane-5", 53, 5]],
    [["lane-6", 43, 5], ["lane-7", 53, 5]],
    [["lane-8", 43, 5]],
  ],
  right: [ // right of the road: the 21 homes of the deliveries, in the old order: [x, width]
    [[62, 3], [65, 3], [70, 4], [74, 3]],
    [[62, 4], [66, 3], [72, 5]],
    [[62, 3], [65, 3], [69, 4], [73, 4]],
    [[62, 3], [65, 3], [69, 4], [73, 4]],
    [[62, 3], [65, 3], [72, 5]],
    [[62, 5], [69, 4], [73, 4]],
  ],
  more: [[43, 4], [47, 4], [54, 4], [62, 4], [66, 4], [73, 4]],   // a new row when more players join: 6 homes for rent
  max: 8, free: 0.3, y: (r) => 30 + r * 5,
};
// The new rows of Nachlaot (names, places): all of them are in the list of rentals, the map only builds what is needed.
function mkjPlaces() {
  MKM_BOARD.il = { box: [62, 4, 4, 1], zone: [62, 4, 5, 3], door: [64, 5] };
  MKM_ALLEYS.salons.il = { barber: [45, 8], clothes: [51, 8] };
  MKM_FOOD.il = { places: { hummus: [64, 8], cafe: [70, 8] }, dx: -23, tables: [[65, 13], [68, 13], [71, 13], [74, 13], [65, 15], [68, 15], [71, 15], [74, 15]] };
  MKM_FOOD_ROW.il = [["sabich", 45, 18], ["my1", 51, 18], ["my2", 64, 18], ["pizza", 70, 18]];
  MK_FRUIT.il = [["pomegranate", 40, 11], ["fig", 40, 24], ["lemon", 80, 10]];
  MKM_FOOD.il.waiter = [[66.5, 11.5], [69.5, 11.7], [69.5, 14.7], [72.5, 14.7], [72.5, 16.6], [75.4, 16.6]]; // (the hired waiter's walk between the tables)
  MKM_STREETS.il = { x: 132, stalls: [[1, 10], [7, 10], [13, 10], [1, 16], [7, 16], [13, 16]] }; // (only Jerusalem's: mkmEgoz)
  const E = (id) => MK_ESTATE.il.find((e) => e.id === id);
  E("shuk").stall = [121, 10]; E("oc-west").stall = [127, 10]; E("oc-east").stall = [127, 16];
  E("shuk").name = ["הַדּוּכָן בַּכְּנִיסָה לִרְחוֹב הָאֱגוֹז", "The stall at the entrance of HaEgoz Street"];
  E("oc-west").name = ["דּוּכָן זוֹל בִּרְחוֹב הָאֱגוֹז, לְמַעְלָה", "A cheap stall on HaEgoz Street, top row"];
  E("oc-east").name = ["דּוּכָן זוֹל בִּרְחוֹב הָאֱגוֹז, לְמַטָּה", "A cheap stall on HaEgoz Street, bottom row"];
  E("big").name = ["הַבַּיִת הַגָּדוֹל בְּנַחְלָאוֹת", "The big house in Nachlaot"];
  for (const e of MK_ESTATE.il) if (e.egoz !== undefined) { const i = Number(e.id.split("-")[2]) - 1, [dx, y] = MKM_STREETS.il.stalls[i]; e.stall = [132 + e.egoz * 18 + dx, y]; }
  const home = (e, x, y, w) => { e.box = [x, y, w, 3]; e.door = [x + (w >> 1), y + 3]; e.up = true; };
  MKN.left.forEach((row, r) => row.forEach(([id, x, w]) => home(E(id), x, MKN.y(r), w)));
  for (let k = 0; k < MKN.max; k++) MKN.more.forEach(([x, w], i) => {
    const no = k * 6 + i + 1, e = { id: `nach-${k}-${i + 1}`, nach: k, kind: "house", rent: 80, name: [`בַּיִת חָדָשׁ בְּנַחְלָאוֹת, מִסְפָּר ${no}`, `A new house in Nachlaot, number ${no}`] };
    home(e, x, MKN.y(6 + k), w); MK_ESTATE.il.push(e);
  });
}

// How many new rows Nachlaot needs (like mkShukSections for the stalls): enough to show every house someone rents, and
// one more row while 30% or less of the homes are free.
function mkNachRows() {
  if (!MKJ_ON || mk.country !== "il") return 0;
  const homes = MK_ESTATE.il.filter((e) => e.kind === "house" && !e.zone);
  const rented = (e) => mkShukRented(e) || mkOwnsHouse(e.id); // (mine too, also without internet)
  let n = 0;
  for (const e of homes) if (e.nach !== undefined && rented(e)) n = Math.max(n, e.nach + 1);
  while (n < MKN.max) {
    const open = homes.filter((e) => e.nach === undefined || e.nach < n);
    if (open.filter((e) => !rented(e)).length > open.length * MKN.free) break;
    n++;
  }
  return n;
}

function mkjJerusalem(c, zoneId) {
  let n = MKM_EGOZ.min; try { n = mkShukSections(); } catch { n = MKM_EGOZ.min; }
  let extra = 0; try { extra = mkNachRows(); } catch { extra = 0; }
  const rows = 6 + extra, nEnd = MKN.y(rows), H = nEnd + 6, sEnd = 132 + n * 18, W = sEnd + 7, T0 = MKN.top;
  const B = mkmBuilder(c, zoneId, W, H), z = B.z, T = MK_THEMES.il, r = B.rand;
  // (an area's id decides what is found there and tonight's music: town = the Old City, streets = the Center, market = the
  // shuk and the players' stalls, quarter = Nachlaot; rayY = where sunbeams come down)
  z.areas = [
    { id: "town", x: 0, y: 0, w: 40, h: H, theme: T.town, rayY: 22 },
    { id: "streets", x: 40, y: 0, w: 40, h: H, theme: T.streets },
    { id: "market", x: 80, y: 0, w: W - 80, h: H, theme: T.market, rayY: 8 },
    { id: "quarter", x: 42, y: 29, w: 36, h: nEnd - 29, theme: T.streets, over: true },
  ];
  // the names: at the top of the screen (mkPlaceKey) and on the big map
  z.names = [["town", 4, 6, 32, 32], ["streets", 44, 3, 32, 20], ["shuk", 84, 6, 28, 17], ["stalls", 114, 6, sEnd - 113, 17], ["quarter", 42, 28, 36, nEnd - 28]].map(([id, x, y, w, h]) => ({ id, x, y, w, h }));
  z.egozN = n; z.nachN = extra; z.crowdPlus = 6 + 2 * n;
  z.arrive = 2; // (from the bus I stand 2 squares lower: on an upright phone the mission card hid my face. 30c)
  z.tiled = true; z.room = "market-new"; z.quarterFinds = "streets"; z.noFarFruit = true;
  // (everyone keeps the prices of the place they came from: trader → that place)
  z.keepPrices = {}; for (const [part, ids] of [["market", "shuk"], ["streets", "streets"], ["town", "town"]]) for (const id of MK_ROSTER.il[ids]) z.keepPrices[id] = part;

  // ---- the ground: park everywhere, then the roads and paths, then each area's own paving ----
  B.ground("grass", [0, 0, W, H], { c: "#9fb86a" });
  const loop = [[2.5, 5], [2.5, H - 2.5], [W - 2.5, H - 2.5], [W - 2.5, 5]];
  for (let i = 1; i < loop.length; i++) B.path("dirt", [loop[i - 1], loop[i]], 1.4);                                                         // the path round the whole park
  B.path("dirt", [[2.5, 40.5], [39, 40.5]], 1.4); B.path("dirt", [[39.5, 5], [39.5, H - 2.5]], 1.4); B.path("dirt", [[81.5, 5], [81.5, H - 2.5]], 1.4);
  B.path("dirt", [[81.5, 26.5], [W - 2.5, 26.5]], 1.4);
  if (H > 52) B.path("dirt", [[81.5, 45.5], [W - 2.5, 45.5]], 1.4);
  const road = (x, y, w, h) => B.ground("sidewalk", [x, y, w, h]);
  B.ground("asphalt", [0, 0, W, 3]); B.thing("nroadline", 0, 1, W, 1); B.solid(0, 0, W, 2); // the road along the top (the bus comes here)
  B.ground("sidewalk", [0, 3, W, 1]);
  road(33, 13, 13, 3); road(74, 13, 12, 3); road(109, 13, 13, 3);                    // the street through all the areas
  road(54, 3, 13, 5); road(58, 20, 4, nEnd - 17);                                    // from the bus down through the Center to Nachlaot
  B.ground("bigslab", [4, T0, 32, 31], { soft: true });
  B.ground("promenade", [44, T0, 32, 16], { soft: true });
  B.ground("slab", [84, T0, 28, 16], { soft: true });
  B.ground("street", [120, T0, sEnd - 119, 16], { soft: true });
  B.ground("terracotta", [42, 29, 36, nEnd - 29], { soft: true, c: "#d9b594" });
  B.ground("cobble", [58, 23, 4, nEnd - 23], { c: "#b9a88f" });                      // Nachlaot's middle road
  z.decals.push({ k: "crossing", x: 58, y: 2, w: 4 });

  // ==== THE OLD CITY: things made by hand ====
  const X = MKN.old[0], Y = T0;
  B.block("nwall", X, Y, 30, 5, { gate: 13, tower: 23 });
  [["antiques", X + 3], ["souvenirs", X + 20]].forEach(([id, x]) => {
    B.block("niche", x, Y + 4, 6, 1, { trader: id });
    B.point({ kind: "trader", id, x: x + 3, y: Y + 5, box: [x, Y + 2, 6, 3], face: "down", keeper: { x: x + 3, y: Y + 4.08, dir: "down", clip: Y + 3.9 }, label: [x + 3, Y + 1.5] });
    B.noFind(x, Y + 5, 6, 1);
  });
  B.stall("crafts", X + 1, Y + 7, 5, 3, { island: true });
  B.cart("kaak", X + 9, Y + 8, { look: "kaak" });
  B.block("fountain", X + 14, Y + 8, 2, 2, { look: "trough" });
  B.prop("olivepot", X + 18, Y + 9); B.prop("bench", X + 19, Y + 9, { w2: true });
  B.stall("jewelry", X + 23, Y + 7, 5, 3, { island: true });
  [[0, 6, 1], [7, 6, 2], [15, 6, 3], [22, 7, 0]].forEach(([x, w, tone]) => B.block("bld", X + x, Y + 12, w, 4, { face: 2.4, floors: 2, tone, nach: true, roofTop: true }));
  B.thing("passage", X + 13, Y + 12, 2, 4, { face: 2.4, lantern: true });
  B.shop("carpenter", X, Y + 16, 6, { sign: "#7a5230", kind: "wood" });
  B.shop("fabric", X + 7, Y + 16, 6, { sign: "#a23b5a", kind: "fabric" });
  B.shop("silversmith", X + 15, Y + 16, 6, { sign: "#5b6770", kind: "silver" });
  B.shop("tailor", X + 22, Y + 16, 7, { sign: "#3e4a7a", kind: "tailor" });
  B.block("bld", X + 1, Y + 20, 6, 4, { face: 2.4, floors: 2, tone: 4, nach: true, roofTop: true });
  B.shop("secondhand", X + 1, Y + 24, 6, { sign: "#8a5a2a", kind: "junk" });
  B.ground("promenade", [X + 9, Y + 24, 13, 6], { soft: true });
  B.block("hurva", X + 12, Y + 20, 7, 5, {}); B.noFind(X + 12, Y + 25, 7, 1);
  B.stall("rocks", X + 23, Y + 22, 5, 3, { island: true });
  B.prop("olivepot", X + 10, Y + 25); B.prop("olivepot", X + 20, Y + 25);
  B.prop("bench", X + 11, Y + 28, { w2: true }); B.prop("bench", X + 18, Y + 28, { w2: true }); B.block("fountain", X + 14, Y + 27, 2, 2, { look: "il" });
  B.prop("carpets", X + 6, Y + 18); B.prop("ceramics", X + 21, Y + 18); B.prop("lamps", X + 14, Y + 18);
  for (const [x, y] of [[3.5, 18.3], [10, 18.3], [18, 18.3], [25.5, 18.3], [11.5, 26], [19.5, 26], [4, 26.4], [25.5, 26.4]]) B.lamp(X + x, Y + y);

  // ==== THE CENTER: you arrive here; look good, eat, work ====
  B.block("shelter", 54, 3, 4, 1, { look: c }); B.stop(58, 3, c);
  const F = MKM_FOOD.il;
  Object.entries({ ...MKM_ALLEYS.salons.il, ...F.places }).forEach(([key, [x, y]], i) => {
    B.solid(x, y, 5, 3); B.noFind(x, y + 3, 5, 1); B.open(x + 2, y + 2);
    B.point({ kind: "exit", door: true, to: `in-${key}`, x: x + 2, y: y + 2 });
    if (i % 2) { B.solid(x - 1, y, 1, 3); B.lamp(x - 0.5, y + 3.4); }
  });
  for (const [x, y] of F.tables) B.solid(x, y, 1, 1);
  B.noFind(63, 11, 13, 6); z.foodTables = F.tables.map((q) => [...q]);
  mkmFoodRow(B);
  B.block("fountain", 59, 13, 2, 2, { look: "il" });
  B.prop("olivepot", 45, 12); B.prop("bench", 47, 12, { w2: true }); B.prop("sheshbesh", 51, 12); B.prop("bench", 53, 12, { w2: true });
  B.prop("planter", 57, 16); B.prop("planter", 62, 16); B.prop("lamppost", 57, 11); B.prop("lamppost", 62, 11); B.lamp(57.5, 11); B.lamp(62.5, 11);

  // ==== THE SHUK: food and daily things, 8 stalls ====
  [86, 92, 98, 104].forEach((x, i) => { B.block("bld", x, T0, 6, 3, { face: 2.2, floors: 2, tone: i + 1, shut: true, band: true }); B.stall(["produce", "spices", "sweets", "flowers"][i], x, T0 + 3, 5, 2); });
  [91, 97, 103, 109].forEach((x) => B.block("heap", x, T0 + 3, 1, 2, { top: true }));
  [85, 91, 97, 103].forEach((x, i) => B.stall(["deli", "falafel", "makolet", "petshop"][i], x, T0 + 9, 5, 3, { island: true }));
  for (const [x, y] of [[90, 17], [96, 17], [102, 17], [89, 15], [100, 15]]) B.deco(r() < 0.5 ? "drain" : "leaves", x, y);
  for (let x = 86; x < 109; x += 6.5) { B.lamp(x, T0 + 6.4); B.lamp(x + 1.5, T0 + 13.4); }

  // ==== THE PLAYERS' STALLS: two rows like the shuk; HaEgoz Street grows to the right ====
  const pairs = 2 + n * 3;
  for (let k = 0; k < pairs; k++) {
    const x = 120 + k * 6;
    B.block("bld", x, T0, 6, 3, { face: 2.2, floors: 2, tone: (k * 2 + 1) % 5, shut: true, band: true });
    B.block("heap", x, T0 + 3, 1, 3, { top: true });
    B.solid(x + 1, T0 + 3, 5, 3); B.noFind(x + 1, T0 + 6, 5, 1);
    if (k) { B.solid(x + 1, T0 + 9, 5, 3); B.noFind(x + 1, T0 + 12, 5, 1); }
    B.lamp(x + 3, T0 + 6.4); B.lamp(x + 4.5, T0 + 13.4);
  }
  B.block("heap", sEnd, T0 + 3, 1, 3, { top: true });
  B.prop("olivepot", 121, T0 + 10); B.prop("bench", 122, T0 + 10, { w2: true }); B.prop("olivepot", 124, T0 + 10); // (the entrance)
  B.thing("negozroof", 114, T0, (n + 1) * 18, 16, { secs: n + 1 });

  // ==== NACHLAOT: all the homes, a road down the middle ====
  MKN.left.forEach((row, k) => row.forEach(([id, x, w], i) => {
    const y = MKN.y(k), big = id === "big";
    B.block("bld", x, y, w, 3, { face: 1.8, floors: 1, tone: (k * 2 + i) % 5, nach: true, red: big || id === "n-red" || id === "lane-3" || id === "lane-8" });
    if (big) B.thing("bigdoor", x + 3, y + 2, 3, 1);
    B.noFind(x, y + 3, w, 1);
  }));
  z.homes = []; let no = 0;
  const street = ["yehudim", "yehudim", "yehudim", "yehudim", "yehudim", "yehudim", "yehudim", "tiferet", "tiferet", "tiferet", "tiferet", "karaim", "karaim", "karaim", "karaim", "or", "or", "or", "or", "or", "or"];
  MKN.right.forEach((row, k) => row.forEach(([x, w]) => {
    const y = MKN.y(k), door = x + (w >> 1), who = MKQ_PEOPLE[no]; no++;
    B.block("qhouse", x, y, w, 3, { face: 2, tone: (no * 3 + 1) % 5, red: no % 6 === 2, no, door }); B.noFind(x, y + 3, w, 1);
    z.homes.push({ id: "jq-" + no, no, street: street[no - 1], x: door, y: y + 3, box: [x, y, w, 3], who });
  }));
  // the streets' names on blue signs, on the first house of each part
  for (const [x, k, text] of [[62, 0, "סִמְטַת הָרִמּוֹן"], [62, 2, "סִמְטַת הַתְּאֵנָה"], [62, 3, "סִמְטַת הַגֶּפֶן"], [62, 4, "סִמְטַת הַזַּיִת"]]) B.thing("qsign", x, MKN.y(k) - 0.75, 1, 3, { text }); // (on the roof's edge, above the house number)
  for (let k = 0; k < extra; k++) MKN.more.forEach(([x, w], i) => { const y = MKN.y(6 + k); B.block("bld", x, y, w, 3, { face: 1.8, floors: 1, tone: (k + i) % 5, nach: true, red: (k * 5 + i) % 4 === 1 }); B.noFind(x, y + 3, w, 1); });
  B.prop("planter", 51, 31); B.prop("planter", 69, 31); B.prop("planter", 50, 36); B.prop("planter", 70, 36); B.prop("bench", 49, 46, { w2: true }); B.prop("planter", 50, 51); B.prop("planter", 69, 51);
  B.block("tree", 50, 56, 1, 1, { k: "almond", s: 0.9 }); B.prop("bench", 53, 57, { w2: true }); B.prop("planter", 67, 56);
  for (let k = 0; k < rows; k++) { const y = MKN.y(k); B.prop("lamppost", k % 2 ? 58 : 61, y + 1); B.lamp((k % 2 ? 58 : 61) + 0.5, y + 1); for (const x of [46, 54, 65, 74]) B.lamp(x + 0.5, y + 3.6); }
  B.deco("catbowl", 60, 34); B.deco("catbowl", 59, 44); B.deco("catbowl", 60, 54);

  // ==== THE PARK: fruit trees by the paths, benches, trees ====
  const fruit = (gid, res, x, y) => B.gather(gid, res, x, y, [x, y + 1]);
  fruit("court-fig", "fig", 54, 25); fruit("court-lemon", "lemon", 65, 25); fruit("court-pom", "pomegranate", 47, 25); fruit("court-fig2", "fig", 73, 25);
  fruit("court-lemon2", "lemon", 115, 10); fruit("egoz-fruit0", "fig", 90, 25); fruit("egoz-fruitb0", "lemon", 105, 25); fruit("court-pom2", "pomegranate", 126, 25);
  for (const [x, y] of [[50, 25], [69, 25], [36, 11], [77, 11], [94, 25], [112, 18], [130, 25], [15, 39], [28, 39], [96, 44], [118, 44], [141, 44]]) B.prop("bench", x, y, { w2: true });
  fruit("park-lemon", "lemon", 21, 44); fruit("park-fig", "fig", 31, 52); fruit("park-pom", "pomegranate", 98, 36); fruit("park-lemon2", "lemon", 122, 52);
  // trees standing free on the grass: never on a path, a road or an area, and never close to a point. (Each square of 4 × 4
  // has its own numbers, so when the map grows the old trees stay where they are.)
  const keep = [[3, 6, 34, 34], [43, 6, 34, 18], [83, 6, 30, 18], [119, 6, sEnd - 117, 18], [41, 28, 38, H - 34], [57, 28, 6, H - 28], [0, 0, W, 4], [33, 12, 90, 5], [53, 0, 15, 30],
    [1, 0, 3, H], [W - 4, 0, 3, H], [0, H - 4, W, 3], [2, 39, 38, 3], [38, 4, 3, H], [80, 4, 3, H], [80, 25, W - 80, 3], [80, 44, W - 80, 3]];
  // (a tree is tall: it must not hide a bench, a sign or a fruit tree behind it)
  const late = MK_FRUIT.il.map(([, x, y]) => ({ x, y }));
  B.near = (x, y) => { for (let j = y - 3; j <= y + 1; j++) for (let i = x - 1; i <= x + 1; i++) if (j >= 4 && z.solid[j * W + i]) return true; return late.some((p) => Math.abs(p.x - x) < 3 && Math.abs(p.y - y) < 4); };
  const kinds = ["cypress", "carob", "almond", "olive", "cypress", "carob", "oak"], put = [];
  for (let gy = 1; gy * 4 < H; gy++) for (let gx = 0; gx * 4 < W; gx++) {
    const q = mkRand(`tree${gx}-${gy}`); q(); q();
    const x = gx * 4 + Math.floor(q() * 4), y = gy * 4 + Math.floor(q() * 4), kind = kinds[Math.floor(q() * kinds.length)], s = 0.9 + q() * 0.3;
    if (q() < 0.3 || x < 1 || x > W - 2 || y < 5 || y > H - 2) continue;
    if (keep.some(([a, b, w, h]) => x >= a && x < a + w && y >= b && y < b + h)) continue;
    if (B.near(x, y) || put.some(([a, b]) => Math.abs(a - x) < 3 && Math.abs(b - y) < 3) || z.points.some((p) => Math.abs(p.x - x) < 3 && Math.abs(p.y - y) < 4)) continue;
    put.push([x, y]); B.block("tree", x, y, 1, 1, { k: kind, s });
  }

  // ==== the signs ====
  const sign = (x, y, w, icon, he, en, col) => { B.solid(x, y); B.solid(x + w - 1, y); B.noFind(x, y, w, 1); B.thing("areasign", x, y, w, 1, { icon, he, en, col }); };
  sign(36, 12, 4, "🏰", "הָעִיר הָעַתִּיקָה", "Old City", "#7a5a34");
  sign(57, 8, 6, "⛲", "מֶרְכַּז הָעִיר", "Center", "#2f6f9a");
  sign(80, 12, 4, "🍋", "הַשּׁוּק", "The Shuk", "#2f5a4a");
  sign(115, 12, 5, "🏪", "רְחוֹב הָאֱגוֹז", "HaEgoz St: stalls for rent", "#a2462f");
  sign(57, 28, 6, "🏠", "נַחְלָאוֹת", "Nachlaot: homes", "#8a4a6a");

  z.people.push([X + 20, Y + 11, "town"], [X + 21, Y + 27, "town"], [95, 14, "market"], [111, 20, "market"], [59, 38, "streets"], [63, 16, "streets"], [49, 15, "streets"], [68, 44, "quarter"], [X + 10, Y + 29, "quarter"]);
  z.petSpots.push([X + 8, Y + 11, "town-0"], [X + 21, Y + 21, "town-1"], [56, 22, "streets-0"], [87, 21, "market-0"], [60, 48, "quarter-0"]);
  // the shuk's iron roof (mkmMarketOver draws it for a market 34 squares wide, from its own top left corner)
  z.roof = { x: 84, y: T0, w: 28, h: 16, draw: (ctx, R) => { const t = MK.tile; ctx.translate(76 * t, T0 * t); ctx.beginPath(); ctx.rect(9.55 * t, 0, 25.35 * t, 23 * t); ctx.clip(); mkmMarketOver(ctx, { ...z, w: 34, h: 23, joined: true }, R); } };
  B.finish();
  // People walk (and things are found) in the areas and on the roads, not far away in the park.
  const busy = [[4, T0, 32, 31], [44, T0, 32, 16], [84, T0, 28, 16], [114, T0, sEnd - 113, 16], [42, 29, 36, nEnd - 29], [33, 13, 13, 3], [74, 13, 12, 3], [109, 13, 13, 3], [54, 3, 13, 5], [58, 20, 4, 10], [44, 3, 32, 1]];
  const paths = [[38, 11, 3, 28], [80, 10, 3, 18], [82, 25, sEnd - 82, 3], [41, 24, 36, 3]];
  const within = (list) => ([x, y]) => list.some(([a, b, w, h]) => x >= a && x < a + w && y >= b && y < b + h);
  z.walkTiles = z.walkTiles.filter(within(busy)); z.findTiles = z.findTiles.filter(within([...busy, ...paths]));
  z.nightParts = mkjNight(X, Y, nEnd);
  return z;
}

// ---------- Tonight's music and lights (market-night.js mknParts), in squares of the new map ----------

function mkjNight(X, Y, nEnd) {
  const P = MK_NIGHT_PLANS.il, move = (list, dx, dy) => list.map((a) => mknShiftAct(a, dx, dy));
  const part = (area, plan, acts) => ({ area, plan, acts, dx: 0, dy: 0 });
  return [
    part("market", P.market, move(P.market.joinedActs, 76, MKN.top)),
    part("town", P.town, [
      { k: "show", x: X, y: Y + 0.62, w: 30, h: 4.25, tower: X + 22.9, gate: X + 14.3 },
      { k: "lights", pts: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => [X + 0.6 + i * 2.85, Y + 17 + (i % 2 ? 0.35 : 0)]), style: "lanterns" },
      { k: "band", x: X + 11.5, y: Y + 10.6, who: ["oud", "darbuka"] },
      { k: "sit", spots: [[X + 10.4, Y + 11.75, "up"], [X + 11.6, Y + 11.95, "up"], [X + 12.8, Y + 11.75, "up"]], seat: "ground" },
      { k: "crowd", x: X + 18, y: Y + 7, n: 8, rx: 2.6, ry: 0.7, face: "up", hold: "phone", lines: "show" },
    ]),
    part("streets", P.streets, [
      { k: "lights", pts: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => [44.6 + i * 2.55, i % 2 ? 16.6 : 12.4]) },
      { k: "band", x: 51, y: 14.4, who: ["guitar", "violin"] },
      { k: "crowd", x: 51, y: 15.7, n: 4, rx: 1.5, ry: 0.2, face: "up", hold: "clap" },
      { k: "table", x: 46.6, y: 15.4, n: 3, style: "cafe" }, { k: "table", x: 55.6, y: 15.4, n: 2, style: "cafe" },
    ]),
    // Nachlaot is quiet: only lights over the middle road, and one guitar at the end of it
    part("quarter", { music: "folk" }, [
      { k: "lights", pts: Array.from({ length: Math.floor((nEnd - 32) / 2.6) }, (_, i) => [i % 2 ? 61.7 : 58.3, 32 + i * 2.6]) },
      { k: "band", x: 59.9, y: nEnd - 1.4, who: ["guitar"] },
      { k: "crowd", x: 59.9, y: nEnd - 0.4, n: 3, rx: 1.4, ry: 0.2, face: "up" },
    ]),
  ];
}

// The city wall anywhere on the map, with the park behind it instead of a strip of sky.
MKM_KINDS.nwall = { draw(ctx, th, R) { const t = MK.tile, sky = mkmSky; ctx.translate(th.x * t, th.y * t); mkmSky = () => {}; try { mkmCityWall(ctx, th, R); } finally { mkmSky = sky; } } };
// The dashed line in the middle of the road.
MKM_KINDS.nroadline = { flat: true, draw(ctx, th) { const t = MK.tile; ctx.fillStyle = "rgba(250,245,225,0.75)"; for (let x = th.x * t + 12; x < (th.x + th.w) * t; x += t * 1.6) ctx.fillRect(x, th.y * t + t * 0.45, t * 0.8, 4); } };
// The iron roof over the players' street (its drawing starts one section too far left: cut off there).
MKM_KINDS.negozroof = { over(ctx, th, R) {
  const t = MK.tile; ctx.translate(0, th.y * t); ctx.beginPath(); ctx.rect(120 * t, -t * 2, (th.w + 1) * t, t * 40); ctx.clip();
  mkmEgozRoof(ctx, { ...th, w: th.w + 1 }, R);
} };
MKM_KINDS.areasign = { over(ctx, th) {
  const t = MK.tile, x = th.x * t, w = th.w * t, base = (th.y + 0.9) * t, h = t * 1.15, top = base - t * 2.1;
  ctx.fillStyle = "rgba(20,20,30,0.2)"; mkEllipse(ctx, x + t * 0.5, base, 12, 4); ctx.fill(); mkEllipse(ctx, x + w - t * 0.5, base, 12, 4); ctx.fill();
  ctx.fillStyle = "#5a4030"; ctx.fillRect(x + t * 0.5 - 4, top + 6, 8, base - top - 6); ctx.fillRect(x + w - t * 0.5 - 4, top + 6, 8, base - top - 6);
  ctx.fillStyle = th.col; mkRoundRect(ctx, x, top, w, h, 9); ctx.fill();
  ctx.strokeStyle = "#f3dfa0"; ctx.lineWidth = 2.5; mkRoundRect(ctx, x + 4, top + 4, w - 8, h - 8, 6); ctx.stroke();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff8e6";
  const fit = (s, px, wt) => { do { ctx.font = `${wt} ${px}px Rubik, "Segoe UI", sans-serif`; px--; } while (ctx.measureText(s).width > w - t * 1.15 && px > 8); };
  fit(th.he, Math.round(t * 0.46), 800); ctx.fillText(th.he, x + w / 2 + t * 0.3, top + h * 0.36);
  fit(th.en, Math.round(t * 0.3), 600); ctx.fillText(th.en, x + w / 2 + t * 0.3, top + h * 0.74);
  ctx.font = `${Math.round(t * 0.55)}px "Segoe UI Emoji"`; ctx.fillText(th.icon, x + t * 0.5, top + h * 0.54);
  ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
} };

// ---------- Switching it on ----------

if (MKJ_ON) {
  mkjPlaces();
  mkmJerusalem = mkjJerusalem;
  // the names of the areas
  const Z = MK_COUNTRIES.il.zones, icon = (id, ic) => { const old = MK_ZONE_ICONS[id]; Object.defineProperty(MK_ZONE_ICONS, id, { enumerable: true, configurable: true, get: () => (mk.country === "il" ? ic : old) }); };
  Z.streets = ["מֶרְכַּז הָעִיר", "The city center"]; Z.quarter = ["נַחְלָאוֹת", "Nachlaot"];
  Z.shuk = Z.market; Z.market = ["יְרוּשָׁלַיִם", "Jerusalem"]; // (the whole city: the bus list, the big map's buttons)
  Z.stalls = ["רְחוֹב הָאֱגוֹז", "HaEgoz Street"]; Z.park = ["הַפָּארְק", "The park"];
  Z["market-new"] = Z.market;
  icon("town", "🏰"); icon("streets", "⛲"); icon("market", "🏙️"); icon("shuk", "🍋"); icon("stalls", "🏪"); icon("park", "🌳"); icon("quarter", "🏘️");
  // lines that talk about a place that moved
  const chat = (id, i, line) => { const p = MK_PEOPLE.il.street.find((q) => q.id === id); if (p) p.lines.chat[i] = line; };
  chat("cardo-kid", 0, ["אֲנִי סוֹפֶרֶת חֲתוּלִים. כְּבָר שִׁבְעָה הַיּוֹם!", "I'm counting cats. Seven already today!"]);
  chat("cardo-kid", 2, ["בּוֹא נְשַׂחֵק מַחְבּוֹאִים בַּכִּכָּר!", "Let's play hide and seek in the square!", "בּוֹאִי נְשַׂחֵק מַחְבּוֹאִים בַּכִּכָּר!"]);
  chat("cardo-kid", 3, ["אָחִי מִתְחַבֵּא מֵאֲחוֹרֵי הַסַּפְסָל. רוֹאִים אוֹתוֹ!", "My brother is hiding behind the bench. I can see him!"]);
  const leah = MKQ_PEOPLE.find((p) => p[0][1] === "Leah");
  if (leah) leah[3][1] = ["הַבַּד מֵהַחֲנוּת שֶׁל מַרְגָּלִית הֲכִי יָפֶה.", "The fabric from Margalit's shop is the nicest."];
  // people on the old map and people on the new one don't see each other
  const netZoneBefore = mkNetZone;
  mkNetZone = function () { return (mk.zone && mk.zone.room) || netZoneBefore(); };

  // Players who knew the old map: told once, with a trail to their stall and their home.
  const welcomeBefore = mkWelcome;
  mkWelcome = function (...args) { mkSave().newCity = 1; return welcomeBefore(...args); }; // (new to a new player: everything)
  const tickBefore = mkTick;
  mkTick = function (dt) {
    tickBefore(dt);
    mk.cityT = (mk.cityT || 0) + dt;
    if (mk.cityT < 1.5) return;
    mk.cityT = 0;
    try { mkjNews(); } catch (error) { reportProblem(error, "market new city"); }
  };
}

function mkjNews() {
  const s = mkSave();
  if (s.newCity || !s.welcomed || mk.country !== "il" || !mk.zone || !mk.zone.nachN && mk.zone.nachN !== 0) return;
  if (mk.busy || mk.scene || mk.home || !document.getElementById("mk-panel").hidden) return; // (wait for a quiet moment)
  s.newCity = 1; mkStore();
  const body = mkPanel("🏗️", "Jerusalem was rebuilt!", "יְרוּשָׁלַיִם נִבְנְתָה מֵחָדָשׁ!").querySelector(".mk-panel-body");
  body.append(
    mkPicRow("⛲", "City center: food, haircuts, clothes.", "מֶרְכַּז הָעִיר: אֹכֶל, תִּסְפֹּרֶת וּבְגָדִים."),
    mkPicRow("🏰", "Old City: handmade things.", "הָעִיר הָעַתִּיקָה: דְּבָרִים בַּעֲבוֹדַת יָד."),
    mkPicRow("🍋", "The shuk, and stalls for rent.", "הַשּׁוּק, וְדוּכָנִים לְהַשְׂכָּרָה."),
    mkPicRow("🏘️", "Nachlaot: all the homes.", "נַחְלָאוֹת: כָּל הַבָּתִּים."),
  );
  const own = mkOwn(), button = (en, he, go) => {
    const b = mkNode("button", "mk-act" + (go ? "" : " mk-good-act"));
    b.type = "button"; setBilingual(b, en, he);
    b.addEventListener("click", () => { mkClosePanel(); if (go) go(); });
    body.append(b);
  };
  const here = (id) => { const e = id && mkEstate(id); return e && !e.zone; }; // (a cottage by the forest didn't move)
  if (here(own.shop)) button("🧭 Show me my stall", "🧭 אֵיפֹה הַדּוּכָן שֶׁלִּי?", () => mkNavTo("market", "mine"));
  if (here(own.house)) button("🧭 Show me my home", "🧭 אֵיפֹה הַבַּיִת שֶׁלִּי?", () => mkNavTo("market", "home"));
  button("👍 Let's go!", "👍 יַאלְלָה!");
}
