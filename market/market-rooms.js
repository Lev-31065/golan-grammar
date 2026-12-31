// market-rooms.js — MARKET TRADERS: HOUSES WITH ROOMS (2026-12-25a). Written by Claude.
// Daniel 2026-12-24: "entering all houses should sort of "transport" to a different scene where you are inside a larger
// area inside the house (like the large expensive house) but more zoomed in, and you can still walk around, set down
// pets, and store stuff in furniture." + 2026-12-25: "There should also be rooms inside."
//
// • Every home you rent opens a place of its own (zone "in-house-<estate id>", like the shops of market-inside.js):
//   tap it → walk to the door → inside; the door mat goes back out. The rent decides the plan (MK_HOUSE_PLANS):
//   small = 3 rooms (living room with a kitchen corner, bedroom, bathroom), medium = 4 (a kitchen of its own),
//   big = 6 (also a kids' room and a playroom).
// • A plan = rooms (floor squares; the back wall is the 2 rows above), doorways, things that are always there (kitchen,
//   bathroom: tap one to hear its name) and the places for MY things: wall, wins, dresser + top, floor. They work with
//   market-house.js (z.house.layout), so furniture, "+" places and pets work in every house. The first places of each
//   kind are the living room's / bedroom's, so what someone already had at home is still there.
//   ⚠️ Floor places must never block a doorway or the way in (test: t.js s=rooms fills them all and checks).
// • The big house by the shuk is a building with a roof, a front door and a garden now (mkmBigHouse).

const MK_ROOM_NAMES = {
  living: { icon: "🛋️", he: "סָלוֹן", en: "Living room", es: "La sala", de: "Das Wohnzimmer" },
  kitchen: { icon: "🍳", he: "מִטְבָּח", en: "Kitchen", es: "La cocina", de: "Die Küche" },
  bedroom: { icon: "🛏️", he: "חֲדַר שֵׁנָה", en: "Bedroom", es: "El dormitorio", de: "Das Schlafzimmer" },
  bath: { icon: "🛁", he: "חֲדַר אַמְבַּטְיָה", en: "Bathroom", es: "El baño", de: "Das Badezimmer" },
  kids: { icon: "🧸", he: "חֲדַר יְלָדִים", en: "Kids' room", es: "El cuarto de los niños", de: "Das Kinderzimmer" },
  play: { icon: "🎲", he: "חֲדַר מִשְׂחָקִים", en: "Playroom", es: "El cuarto de juegos", de: "Das Spielzimmer" },
};
// The things that are always there: their names (tap = hear it).
const MK_ROOM_THINGS = {
  fridge: { he: "מְקָרֵר", en: "the fridge", es: "el refrigerador", de: "der Kühlschrank" },
  ksink: { he: "כִּיּוֹר", en: "the sink", es: "el fregadero", de: "die Spüle" },
  stove: { he: "כִּירַיִם", en: "the stove", es: "la estufa", de: "der Herd" },
  counter2: { he: "אֲרוֹן מִטְבָּח", en: "the kitchen cupboard", es: "el gabinete de cocina", de: "der Küchenschrank" },
  tub: { he: "אַמְבַּטְיָה", en: "the bathtub", es: "la bañera", de: "die Badewanne" },
  bsink: { he: "כִּיּוֹר", en: "the sink", es: "el lavabo", de: "das Waschbecken" },
  toilet: { he: "אַסְלָה", en: "the toilet", es: "el inodoro", de: "die Toilette" },
};

// Floor place: [x of the middle, foot, biggest size, squares it fills].
const MK_HOUSE_PLANS = {
  small: { w: 13, h: 14, door: [6, 13],
    rooms: [
      { id: "living", x: 1, y: 8, w: 7, h: 5, lx: 2.4 }, { id: "kitchen", x: 8, y: 8, w: 4, h: 5 },
      { id: "bedroom", x: 1, y: 2, w: 6, h: 4 }, { id: "bath", x: 8, y: 2, w: 4, h: 4 },
    ],
    doorsH: [[4, 6, 2]], doorsV: [[7, 4]],
    items: [["fridge", 8, 8, 1], ["ksink", 9, 8, 1], ["stove", 10, 8, 1], ["counter2", 11, 8, 1], ["tub", 8, 2, 2], ["bsink", 10, 2, 1], ["toilet", 11, 2, 1]],
    dresser: [2.0, 8], bowls: [7.5, 12.8],
    wall: [[2.0, 8], [3.45, 8], [6.9, 8], [1.6, 2], [5.7, 2]], wins: [[3.7, 2]],
    floor: [
      [3.0, 10.95, 280, [[2, 10], [3, 10]]], [7.0, 8.92, 200, [[6, 8], [7, 8]]], [1.6, 12.9, 200, [[1, 12]]], [9.0, 11.92, 270, [[8, 11], [9, 11]]],
      [2.0, 3.92, 280, [[1, 2], [2, 2], [1, 3], [2, 3]]], [6.0, 2.92, 190, [[5, 2], [6, 2]]], [1.55, 5.9, 170, [[1, 5]]], [11.45, 12.9, 170, [[11, 12]]],
      [11.45, 5.9, 140, [[11, 5]]],
    ] },
  medium: { w: 17, h: 14, door: [4, 13],
    rooms: [
      { id: "living", x: 1, y: 8, w: 8, h: 5, lx: 3.6 }, { id: "kitchen", x: 10, y: 8, w: 6, h: 5 },
      { id: "bedroom", x: 1, y: 2, w: 9, h: 4 }, { id: "bath", x: 11, y: 2, w: 5, h: 4 },
    ],
    doorsH: [[6, 6, 2]], doorsV: [[9, 10], [10, 4]],
    items: [["fridge", 10, 8, 1], ["counter2", 11, 8, 1], ["ksink", 12, 8, 2], ["stove", 14, 8, 1], ["counter2", 15, 8, 1], ["tub", 11, 2, 2], ["bsink", 13, 2, 1], ["toilet", 15, 2, 1]],
    dresser: [3.0, 8], bowls: [10.6, 12.8],
    wall: [[1.55, 8], [3.0, 8], [4.9, 8], [8.5, 8], [2.6, 2], [7.3, 2], [9.2, 2], [13.5, 2]], wins: [[5.0, 2], [14.9, 2]],
    floor: [
      [4.0, 10.95, 280, [[3, 10], [4, 10]]], [1.5, 8.92, 150, [[1, 8]]], [5.0, 8.92, 215, [[4, 8], [5, 8]]], [1.6, 12.9, 210, [[1, 12]]],
      [3.0, 3.92, 280, [[2, 2], [3, 2], [2, 3], [3, 3]]], [8.0, 12.9, 210, [[7, 12], [8, 12]]], [13.0, 11.92, 280, [[12, 11], [13, 11]]], [6.6, 2.92, 200, [[6, 2]]],
      [8.95, 2.92, 200, [[8, 2], [9, 2]]], [1.55, 5.9, 170, [[1, 5]]], [8.5, 8.92, 150, [[8, 8]]], [15.4, 12.9, 170, [[15, 12]]],
      [15.4, 5.9, 150, [[15, 5]]],
    ] },
  big: { w: 25, h: 14, door: [5, 13],
    rooms: [
      { id: "living", x: 1, y: 8, w: 10, h: 5, lx: 3.6 }, { id: "kitchen", x: 12, y: 8, w: 6, h: 5, lx: 14 }, { id: "play", x: 19, y: 8, w: 5, h: 5 },
      { id: "bedroom", x: 1, y: 2, w: 8, h: 4 }, { id: "bath", x: 10, y: 2, w: 5, h: 4 }, { id: "kids", x: 16, y: 2, w: 8, h: 4 },
    ],
    doorsH: [[6, 6, 2], [16, 6, 2]], doorsV: [[11, 10], [18, 10], [9, 4]],
    items: [["fridge", 12, 8, 1], ["ksink", 13, 8, 1], ["stove", 14, 8, 1], ["counter2", 15, 8, 1], ["tub", 10, 2, 2], ["bsink", 12, 2, 1], ["toilet", 14, 2, 1]],
    dresser: [3.0, 8], bowls: [16.4, 12.8],
    wall: [[1.55, 8], [3.0, 8], [4.9, 8], [8.6, 8], [10.1, 8], [2.0, 2], [7.4, 2], [12.5, 2], [17.4, 2], [22.0, 2], [20.4, 8], [22.8, 8]], wins: [[4.6, 2], [19.5, 2], [13.95, 2]],
    floor: [
      [8.0, 10.95, 280, [[7, 10], [8, 10]]], [1.5, 8.92, 150, [[1, 8]]], [5.0, 8.92, 215, [[4, 8], [5, 8]]], [1.6, 12.9, 210, [[1, 12]]],
      [2.0, 3.92, 280, [[1, 2], [2, 2], [1, 3], [2, 3]]], [10.0, 12.9, 210, [[9, 12], [10, 12]]], [15.0, 11.92, 280, [[14, 11], [15, 11]]], [3.0, 10.95, 215, [[2, 10], [3, 10]]],
      [10.0, 8.92, 200, [[9, 8], [10, 8]]], [7.6, 2.92, 200, [[7, 2]]], [1.55, 5.9, 170, [[1, 5]]], [12.6, 12.9, 170, [[12, 12]]],
      [22.0, 3.92, 280, [[21, 2], [22, 2], [21, 3], [22, 3]]], [16.7, 2.92, 180, [[16, 2]]], [23.4, 5.9, 170, [[23, 5]]], [19.5, 4.92, 180, [[19, 4]]],
      [14.4, 5.9, 150, [[14, 5]]],
      [20.0, 8.92, 200, [[19, 8], [20, 8]]], [23.0, 8.92, 200, [[22, 8], [23, 8]]], [23.3, 12.9, 200, [[23, 12]]], [21.5, 11.92, 240, [[21, 11]]],
    ] },
};
function mkHousePlanId(e) { return e.rent >= 300 ? "big" : e.rent >= 115 ? "medium" : "small"; }
function mkHouseRoomsLine(e) {
  return {
    small: { en: "🚪 3 rooms: living room with kitchen, bedroom, bathroom.", he: "🚪 3 חֲדָרִים: סָלוֹן עִם מִטְבָּח, חֲדַר שֵׁנָה, אַמְבַּטְיָה." },
    medium: { en: "🚪 4 rooms: living room, kitchen, bedroom, bathroom.", he: "🚪 4 חֲדָרִים: סָלוֹן, מִטְבָּח, חֲדַר שֵׁנָה, אַמְבַּטְיָה." },
    big: { en: "🚪 6 rooms, with a kids' room and a playroom.", he: "🚪 6 חֲדָרִים, עִם חֲדַר יְלָדִים וַחֲדַר מִשְׂחָקִים." },
  }[mkHousePlanId(e)];
}
// The place a house stands in.
function mkHouseZoneOf(est) {
  const e = mkEstate(est);
  return (e && e.zone) || "market";
}

// ---------- The house as a place ----------

const mkIndoorOfBeforeRooms = mkIndoorOf;
mkIndoorOf = function (zoneId) {
  if (typeof zoneId === "string" && zoneId.startsWith("in-house-")) {
    const est = zoneId.slice(9), e = mkEstate(est);
    return e && e.kind === "house" ? { key: "house-" + est, kind: "house", est } : null;
  }
  return mkIndoorOfBeforeRooms(zoneId);
};
const mkMakeZoneBeforeRooms = mkMakeZone;
mkMakeZone = function (country, zoneId) {
  const I = mkIndoorOf(zoneId);
  if (I && I.kind === "house") return mkmHouseRooms(MK_THEMES[country] ? country : "il", zoneId, I);
  return mkMakeZoneBeforeRooms(country, zoneId);
};
// A plan's places in the shape market-house.js knows (MKH_LAYOUT).
function mkHousePlaces(P) {
  const [dx, dy] = P.dresser, M = MK_HOUSE_MORE[Object.keys(MK_HOUSE_PLANS).find((id) => MK_HOUSE_PLANS[id] === P)] || { floor: [], wall: [] };
  const room = (x, y) => (mkHouseRoomOf(P, Math.floor(x), y) || {}).id;
  return {
    // (each place knows its room; more = an extra one, shown when the others are taken: market-homeplus.js)
    wall: [...P.wall, ...M.wall].map(([x, y], i) => Object.assign([x, y - 0.92], { room: room(x, y), more: i >= P.wall.length })), wallCap: 128,
    wins: P.wins.map(([x, y]) => ({ x, top: y - 1.43, w: 1.42, h: 1.0 })),
    dresser: { x: dx, base: dy + 0.9, size: 235, tiles: [[Math.round(dx) - 1, dy], [Math.round(dx), dy]] },
    top: [-0.5, 0, 0.5], topCap: 76,
    floor: [...P.floor, ...M.floor].map(([x, base, cap, tiles], i) => ({ x, base, cap, tiles, room: room(...tiles[0]), more: i >= P.floor.length, face: mkHouseFaceOf(P, tiles) })),
    bowls: P.bowls,
  };
}
function mkmHouseRooms(c, zoneId, I) {
  const P = MK_HOUSE_PLANS[mkHousePlanId(mkEstate(I.est))], W = P.w, H = P.h, [dx, dy] = P.door;
  const B = mkmBuilder(c, zoneId, W, H), z = B.z;
  z.theme = Object.assign({}, (MK_THEMES[c] || MK_THEMES.il).market, { over: null });
  z.indoor = { ...I, out: mkHouseZoneOf(I.est), door: P.door, items: [], keeper: null, pass: null, tables: [], seats: [], plan: P };
  B.solid(0, 0, W, H);
  for (const r of P.rooms) B.open(r.x, r.y, r.w, r.h);
  for (const [x, y, w] of P.doorsH) B.open(x, y, w, 2);
  for (const [x, y] of P.doorsV) B.open(x, y, 1, 2);
  B.open(dx, dy);
  const layout = mkHousePlaces(P);
  for (const [x, y] of layout.dresser.tiles) B.solid(x, y);
  for (const [f, x, y, w] of P.items) mkmIndoorItem(B, z.indoor, f, x, y, w, 1);
  B.point({ kind: "exit", door: true, indoor: true, to: z.indoor.out, x: dx, y: dy });
  B.noFind(0, 0, W, H);
  B.thing("inhouse", 0, 0, W, H, { key: I.key });
  z.house = { x: 0, y: 0, w: W, h: H, ix: 0, iy: 0, iw: W, ih: H, est: I.est, layout };
  z.neighbors = [];
  return B.finish();
}

// ---------- Going in ----------

mkOpenHome = function () {
  const own = mkOwn();
  if (own.house) mkIndoorEnter("in-house-" + own.house);
};
// The rent ended (or I gave it up) while I'm inside: out I go.
MK_SPRITE_EXTRAS.push(() => {
  const I = mkIndoorHere();
  if (I && I.kind === "house" && !mk.busy && !mk.scene && !mkOwnsHouse(I.est) && !(mk.visit && mk.visit.est === I.est)) mkIndoorLeave();
});
// Tap the fridge, the bathtub… → hear its name.
MK_TAP_EXTRAS.push((wx, wy) => {
  const I = mkIndoorHere(), t = MK.tile;
  if (!I || I.kind !== "house") return false;
  const it = I.items.find((q) => wx >= q.x * t && wx < (q.x + q.w) * t && wy >= (q.y - (q.f === "fridge" ? 0.9 : 0.4)) * t && wy < (q.y + 1) * t);
  const N = it && MK_ROOM_THINGS[it.f];
  if (!N) return false;
  mkWalkTo(it.x, it.y + 1, () => { mk.me.dir = "up"; });
  const word = N[mkLang()] || N.en;
  mkSpeak(word);
  mk.roomWord = { word, n: N[mkGlossLang()] || "", x: (it.x + it.w / 2) * t, y: (it.y - 0.75) * t, at: mk.time };
  return true;
});

// ---------- Drawing the rooms (once, into the place's picture) ----------

function mkRoomLook(id, c, R) {
  const S = MK_HOME_STYLE[c] || MK_HOME_STYLE.il;
  return {
    living: { wall: { il: "#eedfbe", mx: "#f2b27c", us: "#cddbc4", de: "#f1ece2" }[c] || "#eedfbe", floor: S.floor === "balatot" || S.floor === "barro" ? S.floor : "wood", wood: S.wood, stone: c === "il", tiles: S.tiles },
    kitchen: { wall: "#f3ead2", floor: "checker", a: "#f2ede0", b: { il: "#7fa3a0", mx: "#d9774a", us: "#5b6770", de: "#8aa0a8" }[c] || "#7fa3a0", tile: "#ffffff" },
    bedroom: { wall: { il: "#cfdcea", mx: "#f3d3dc", us: "#d8d3e6", de: "#d5e3dc" }[c] || "#cfdcea", floor: "wood", wood: "#b07e4e" },
    bath: { wall: "#cfe8ee", floor: "checker", a: "#f7fbfc", b: "#8fc3d2", tile: "#eaf6f9", small: true },
    kids: { wall: "#fbe3a8", floor: "wood", wood: "#d3a56c", dots: true },
    play: { wall: "#cfe6bd", floor: "wood", wood: "#c08a56" },
  }[id];
}
function mkRoomFloor(ctx, L, x, y, w, h, rand) {
  const t = MK.tile;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  if (L.floor === "checker") {
    const s = t / (L.small ? 4 : 2);
    for (let j = Math.floor(y / s); j * s < y + h; j++) for (let i = Math.floor(x / s); i * s < x + w; i++) { ctx.fillStyle = (i + j) % 2 ? L.a : L.b; ctx.fillRect(i * s, j * s, s + 0.5, s + 0.5); }
    ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(x, y, w, h);
  } else {
    ctx.translate(x, y); ctx.scale(0.42, 0.42);
    if (L.floor === "wood") mkHomePlanks(ctx, 0, 0, w / 0.42, h / 0.42, L.wood || "#b07e4e", rand);
    else mkHomeTiles(ctx, 0, 0, w / 0.42, h / 0.42, L.tiles || ["#c8744a", "#b5643c", "#d28a5c", "#a85a36"], rand, L.floor);
  }
  ctx.restore();
}
function mkmHouseRoomsDraw(ctx, th, R) {
  const t = MK.tile, z = R.z, P = z.indoor.plan, W = th.w, H = th.h, c = z.country, rand = mkRand("rooms" + th.key);
  const solid = (x, y) => x < 0 || y < 0 || x >= W || y >= H || !P.rooms.some((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
  const M = t * 0.28, top = "#5a4636", topLit = "#75604c"; // (M: the floor reaches a bit into the wall squares, so walls look thin)
  ctx.fillStyle = "#0f0c0a"; ctx.fillRect(0, 0, W * t, H * t);
  // the walls seen from above: everything inside the house, then the rooms are cut out of it
  ctx.fillStyle = top; mkRoundRect(ctx, t * 0.35, 0, (W - 0.7) * t, (H - 0.55) * t, 5); ctx.fill();
  const looks = {};
  for (const r of P.rooms) {
    const L = looks[r.id] = mkRoomLook(r.id, c, R);
    const x0 = r.x * t - (solid(r.x - 1, r.y) ? M : 0), x1 = (r.x + r.w) * t + (solid(r.x + r.w, r.y) ? M : 0), y0 = r.y * t, w = x1 - x0, h = r.h * t + t * 0.12;
    mkRoomFloor(ctx, L, x0, y0, w, h, rand);
    // the back wall's face
    const fy = y0 - t * 1.62, fh = t * 1.62;
    if (L.stone) mkmWallFace(ctx, x0, fy, w, fh, R.S.walls[1] || "#e4d2ae", R.S.look, rand);
    else {
      const g = ctx.createLinearGradient(0, fy, 0, y0); g.addColorStop(0, mkmMix(L.wall, "#ffffff", 0.15)); g.addColorStop(1, mkmMix(L.wall, "#6a5a4a", 0.14));
      ctx.fillStyle = g; ctx.fillRect(x0, fy, w, fh);
      if (L.dots) for (let i = 0; i < w / 11; i++) { ctx.fillStyle = ["#f28ab0", "#6fb7e0", "#ffffff"][i % 3]; mkEllipse(ctx, x0 + 6 + i * 11, fy + 9 + rand() * (fh - 24), 2.2, 2.2); ctx.fill(); }
      if (L.tile) { // wall tiles on the lower part
        const ty = y0 - t * 0.85; ctx.fillStyle = L.tile; ctx.fillRect(x0, ty, w, t * 0.85);
        ctx.strokeStyle = "rgba(90,130,140,0.35)"; ctx.lineWidth = 1;
        for (let yy = ty; yy <= y0; yy += t * 0.17) { ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke(); }
        for (let xx = x0; xx <= x1; xx += t * 0.25) { ctx.beginPath(); ctx.moveTo(xx, ty); ctx.lineTo(xx, y0); ctx.stroke(); }
      }
    }
    ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(x0, fy, w, 2);
    ctx.fillStyle = L.tile ? "#9fb9be" : "#8a6a48"; ctx.fillRect(x0, y0 - 5, w, 5);
    // soft shadows on the floor
    mkmVGrad(ctx, x0, y0, w, t * 0.55, [[0, "rgba(40,25,15,0.32)"], [1, "rgba(40,25,15,0)"]]);
    if (solid(r.x - 1, r.y)) { ctx.fillStyle = "rgba(40,25,15,0.14)"; ctx.fillRect(x0, y0, t * 0.16, h); }
    // the edges of the walls around it
    ctx.fillStyle = topLit;
    if (solid(r.x - 1, r.y)) ctx.fillRect(x0 - 2, fy, 2, fh + h);
    if (solid(r.x + r.w, r.y)) ctx.fillRect(x1, fy, 2, fh + h);
    ctx.fillRect(x0, y0 + h, w, 2);
  }
  const roomAt = (x, y) => P.rooms.find((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
  // the doorways up and down: through the 2 rows of a back wall
  for (const [x, y, w] of P.doorsH) {
    const L = looks[roomAt(x, y - 1).id];
    mkRoomFloor(ctx, L, x * t, y * t, w * t, 2 * t + 1, rand);
    mkmVGrad(ctx, x * t, y * t, w * t, 2 * t, [[0, "rgba(40,25,15,0.05)"], [1, "rgba(40,25,15,0.22)"]]);
    ctx.fillStyle = "#8a5a36"; ctx.fillRect(x * t - 5, y * t + 4, 6, 2 * t - 4); ctx.fillRect((x + w) * t - 1, y * t + 4, 6, 2 * t - 4);
    ctx.fillStyle = "rgba(255,230,190,0.35)"; ctx.fillRect(x * t - 5, y * t + 4, 2, 2 * t - 4); ctx.fillRect((x + w) * t - 1, y * t + 4, 2, 2 * t - 4);
    ctx.fillStyle = "#c9a878"; ctx.fillRect(x * t, (y + 2) * t - 4, w * t, 4);
  }
  // the doorways left and right: through a wall one square thick
  for (const [x, y] of P.doorsV) {
    const L = looks[roomAt(x - 1, y).id];
    mkRoomFloor(ctx, L, x * t + M - 1, y * t, t - 2 * M + 2, 2 * t, rand);
    const fh = t * 0.6; // (the end of the wall above it, seen from the front)
    ctx.fillStyle = mkmMix(L.wall, "#6a5a4a", 0.2); ctx.fillRect(x * t + M, y * t - t * 0.05, t - 2 * M, fh);
    ctx.fillStyle = "#8a5a36"; ctx.fillRect(x * t + M, y * t - t * 0.05, t - 2 * M, 4); ctx.fillRect(x * t + M, y * t + fh - 5, t - 2 * M, 4);
    mkmVGrad(ctx, x * t + M, y * t + fh, t - 2 * M, t * 0.4, [[0, "rgba(40,25,15,0.3)"], [1, "rgba(40,25,15,0)"]]);
    ctx.fillStyle = topLit; ctx.fillRect(x * t + M, (y + 2) * t - 1, t - 2 * M, 2);
  }
  // the front door: a mat in the doorway, light coming in
  const [dx, dy] = P.door;
  mkRoomFloor(ctx, looks.living, dx * t, dy * t, t, t * 0.5, rand);
  ctx.fillStyle = "#8a3b2a"; mkRoundRect(ctx, dx * t + 5, dy * t + 3, t - 10, t * 0.44, 4); ctx.fill();
  ctx.strokeStyle = "#e9c46a"; ctx.lineWidth = 1.5; mkRoundRect(ctx, dx * t + 9, dy * t + 7, t - 18, t * 0.44 - 8, 3); ctx.stroke();
  ctx.fillStyle = "#3a2a20"; ctx.fillRect(dx * t - 3, dy * t, 4, t * 0.45); ctx.fillRect((dx + 1) * t - 1, dy * t, 4, t * 0.45);
  const g = ctx.createRadialGradient((dx + 0.5) * t, dy * t, 0, (dx + 0.5) * t, dy * t, t * 2.4);
  g.addColorStop(0, "rgba(255,245,210,0.35)"); g.addColorStop(1, "rgba(255,245,210,0)");
  ctx.fillStyle = g; ctx.fillRect((dx - 2) * t, (dy - 2.4) * t, 5 * t, 2.4 * t);
  // each room's name on its wall, in the language I learn
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  for (const r of P.rooms) {
    const N = MK_ROOM_NAMES[r.id], cx = (r.lx !== undefined ? r.lx : r.x + r.w / 2) * t, cy = (r.y - 1.72) * t;
    ctx.font = `700 ${Math.round(t * 0.25)}px Rubik, "Segoe UI Emoji", sans-serif`; ctx.direction = mkRtl() ? "rtl" : "ltr";
    const text = `${N.icon} ${N[mkLang()] || N.en}`, w = ctx.measureText(text).width + 14;
    ctx.fillStyle = "#fff6e0"; mkRoundRect(ctx, cx - w / 2, cy - t * 0.19, w, t * 0.38, 6); ctx.fill();
    ctx.strokeStyle = "#b08a55"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = "#4a3520"; ctx.fillText(text, cx, cy + 1);
  }
  ctx.direction = "ltr"; ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
}
MKM_KINDS.inhouse = { flat: true, draw: mkmHouseRoomsDraw };

// The kitchen's and the bathroom's things (every frame, sorted with me).
const mkIndoorDrawItemBeforeRooms = mkIndoorDrawItem;
mkIndoorDrawItem = function (ctx, it, I) {
  if (I.kind !== "house") return mkIndoorDrawItemBeforeRooms(ctx, it, I);
  const t = MK.tile, x = it.x * t, y = it.y * t, w = it.w * t, cx = x + w / 2, foot = y + t * 0.86;
  const rr = (c, a, b, ww, hh, r) => { ctx.fillStyle = c; mkRoundRect(ctx, a, b, ww, hh, r); ctx.fill(); };
  ctx.fillStyle = "rgba(30,20,10,0.2)"; ctx.fillRect(x + 3, foot - 2, w - 2, 6);
  if (it.f === "ksink" || it.f === "stove" || it.f === "counter2") {
    // cupboards on the wall above, the counter with doors under it
    if (it.f !== "stove") {
      rr("#c98f58", x + 1, y - t * 1.3, w - 2, t * 0.5, 3); ctx.strokeStyle = "rgba(70,40,15,0.5)"; ctx.lineWidth = 1.2;
      for (let k = 0; k < it.w * 2; k++) ctx.strokeRect(x + 4 + k * t / 2, y - t * 1.26, t / 2 - 7, t * 0.42);
    } else { rr("#aab2ba", x + 7, y - t * 1.25, w - 14, t * 0.34, 3); rr("#8d969f", x + 2, y - t * 0.95, w - 4, t * 0.13, 2); }
    rr(it.f === "stove" ? "#d5dade" : "#c98f58", x + 0.5, y + t * 0.1, w - 1, foot - y - t * 0.1, 2);
    if (it.f === "stove") { rr("#2f363d", x + 7, y + t * 0.36, w - 14, t * 0.34, 3); ctx.fillStyle = "#e58a3a"; ctx.fillRect(x + 11, y + t * 0.6, w - 22, 3); for (let k = 0; k < 4; k++) { ctx.fillStyle = "#4a525a"; mkEllipse(ctx, x + w * (0.2 + k * 0.2), y + t * 0.24, 2.4, 2.4); ctx.fill(); } }
    else { ctx.strokeStyle = "rgba(70,40,15,0.5)"; ctx.lineWidth = 1.2; for (let k = 0; k < it.w * 2; k++) { ctx.strokeRect(x + 4 + k * t / 2, y + t * 0.22, t / 2 - 7, t * 0.54); ctx.fillStyle = "#f0dcb0"; ctx.fillRect(x + (k % 2 ? 7 : t / 2 - 7) + k * t / 2, y + t * 0.44, 2.5, 6); } }
    rr(it.f === "stove" ? "#30363c" : "#efe8dc", x, y - t * 0.18, w, t * 0.32, 2); // the top
    ctx.fillStyle = "rgba(0,0,0,0.16)"; ctx.fillRect(x, y + t * 0.12, w, 2);
    if (it.f === "stove") {
      for (const [k, q] of [[0.27, 0], [0.73, 0]]) { ctx.strokeStyle = "#8a939c"; ctx.lineWidth = 2; mkEllipse(ctx, x + w * k, y - t * 0.03 + q, t * 0.15, t * 0.07); ctx.stroke(); }
      rr("#c0392b", x + w * 0.52, y - t * 0.3, t * 0.38, t * 0.24, 4); ctx.fillStyle = "#e9ecef"; mkEllipse(ctx, x + w * 0.52 + t * 0.19, y - t * 0.3, t * 0.19, t * 0.05); ctx.fill();
      const u = (mk.time * 0.5) % 1; ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - u)})`; mkEllipse(ctx, x + w * 0.52 + t * 0.19 + Math.sin(mk.time * 2) * 2, y - t * (0.4 + u * 0.4), t * (0.06 + u * 0.08), t * (0.05 + u * 0.06)); ctx.fill();
    } else if (it.f === "ksink") {
      ctx.fillStyle = "#b9c3ca"; mkEllipse(ctx, cx, y - t * 0.02, t * 0.32, t * 0.1); ctx.fill(); ctx.fillStyle = "#7f8b94"; mkEllipse(ctx, cx, y, t * 0.26, t * 0.07); ctx.fill();
      ctx.strokeStyle = "#8a959e"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, y - t * 0.12); ctx.lineTo(cx, y - t * 0.36); ctx.quadraticCurveTo(cx + t * 0.14, y - t * 0.44, cx + t * 0.16, y - t * 0.26); ctx.stroke();
    } else { rr("#8a5a32", x + t * 0.14, y - t * 0.12, t * 0.4, t * 0.14, 2); rr("#e76f51", x + t * 0.66, y - t * 0.36, t * 0.18, t * 0.28, 4); }
  } else if (it.f === "fridge") {
    const h = t * 1.75; rr("#aeb9c0", x + 3, foot - h, w - 6, h, 5); rr("#e8eef1", x + 3, foot - h, w - 9, h, 5);
    ctx.fillStyle = "rgba(60,80,90,0.45)"; ctx.fillRect(x + 3, foot - h * 0.64, w - 9, 2);
    ctx.fillStyle = "#7d8a92"; ctx.fillRect(x + 8, foot - h * 0.86, 3, h * 0.15); ctx.fillRect(x + 8, foot - h * 0.56, 3, h * 0.24);
    ["#e63946", "#f2b632", "#2a9d8f"].forEach((c, k) => { ctx.fillStyle = c; ctx.fillRect(x + w * 0.45 + k * 6, foot - h * (0.8 - (k % 2) * 0.04), 4.5, 4.5); });
  } else if (it.f === "tub") {
    rr("#cfdadf", x + 3, y + t * 0.02, w - 6, t * 0.84, 14); rr("#ffffff", x + 3, y - t * 0.12, w - 6, t * 0.62, 16);
    rr("#8fd0e6", x + 10, y - t * 0.04, w - 20, t * 0.42, 12);
    for (let k = 0; k < 8; k++) { ctx.fillStyle = "rgba(255,255,255,0.92)"; mkEllipse(ctx, x + 18 + k * (w - 36) / 7, y + t * (0.08 + (k % 3) * 0.08), 6 + (k % 3) * 1.6, 5); ctx.fill(); }
    ctx.strokeStyle = "#8a959e"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 12, y - t * 0.1); ctx.lineTo(x + 12, y - t * 0.36); ctx.lineTo(x + 22, y - t * 0.36); ctx.lineTo(x + 22, y - t * 0.26); ctx.stroke();
    ctx.fillStyle = "#f2c230"; mkEllipse(ctx, x + w * 0.62, y + t * 0.04, 6, 5); ctx.fill(); mkEllipse(ctx, x + w * 0.62 + 5, y - t * 0.07, 4, 4); ctx.fill(); ctx.fillStyle = "#e8762c"; ctx.fillRect(x + w * 0.62 + 8, y - t * 0.08, 4, 2); // (a rubber duck)
  } else if (it.f === "bsink") {
    rr("#dfe8eb", cx - t * 0.1, y + t * 0.2, t * 0.2, t * 0.64, 3); rr("#ffffff", cx - t * 0.36, y - t * 0.1, t * 0.72, t * 0.4, 9);
    ctx.fillStyle = "#bfdde6"; mkEllipse(ctx, cx, y + t * 0.04, t * 0.24, t * 0.09); ctx.fill();
    ctx.strokeStyle = "#8a959e"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, y - t * 0.08); ctx.lineTo(cx, y - t * 0.24); ctx.lineTo(cx + 7, y - t * 0.2); ctx.stroke();
  } else if (it.f === "toilet") {
    rr("#eef3f5", cx - t * 0.26, y - t * 0.34, t * 0.52, t * 0.44, 4); rr("#cfd9dd", cx - t * 0.17, y + t * 0.4, t * 0.34, t * 0.44, 5);
    ctx.fillStyle = "#ffffff"; mkEllipse(ctx, cx, y + t * 0.32, t * 0.29, t * 0.25); ctx.fill(); ctx.fillStyle = "#c3dbe3"; mkEllipse(ctx, cx, y + t * 0.32, t * 0.18, t * 0.14); ctx.fill();
    ctx.fillStyle = "#9aa7ae"; ctx.fillRect(cx - 5, y - t * 0.38, 10, 3);
  }
};
// The word of the thing I tapped, for a moment.
MK_OVER_EXTRAS.push((ctx) => {
  const r = mk.roomWord, I = mkIndoorHere();
  if (!r || (r.zone ? r.zone !== mk.zone : !I || I.kind !== "house") || mk.time - r.at > 2.6) return; // (zone: someone behind a door outside, market-quarter.js)
  const t = MK.tile;
  ctx.save(); ctx.globalAlpha = Math.min(1, (2.6 - (mk.time - r.at)) * 2);
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = mkRtl() ? "rtl" : "ltr";
  ctx.font = `800 ${Math.round(t * 0.32)}px Rubik, sans-serif`;
  const w1 = ctx.measureText(r.word).width; ctx.font = `500 ${Math.round(t * 0.22)}px Rubik, sans-serif`;
  const w = Math.max(w1, r.n ? ctx.measureText(r.n).width : 0) + 22, h = t * (r.n ? 0.74 : 0.5);
  ctx.fillStyle = "#fffaf0"; mkRoundRect(ctx, r.x - w / 2, r.y - h, w, h, 9); ctx.fill(); ctx.strokeStyle = "#b08a55"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#3a2a20"; ctx.font = `800 ${Math.round(t * 0.32)}px Rubik, sans-serif`; ctx.fillText(r.word, r.x, r.y - h + t * 0.26);
  if (r.n) { ctx.globalAlpha *= 0.75; ctx.direction = "inherit"; ctx.font = `500 ${Math.round(t * 0.22)}px Rubik, sans-serif`; ctx.fillText(r.n, r.x, r.y - t * 0.18); }
  ctx.restore();
});

// ---------- The big house by the shuk, from outside ----------

// H = { x, y, w, h }: the whole spot. The building fills the top left (12 × 5, its front door at the bottom); the garden
// goes around it: in from the street on the right, then left to the door. Flower beds instead of walls.
function mkmBigHouse(B, H) {
  const { x, y, w, h } = H, inIt = (p) => p[0] >= x && p[0] < x + w && p[1] >= y && p[1] < y + h;
  // Anything the streets or the shuk put on this spot goes.
  for (const key of ["things", "decals"]) if (B.z[key]) B.z[key] = B.z[key].filter((q) => !inIt([q.x, q.y]));
  for (const key of ["petSpots", "people"]) if (B.z[key]) B.z[key] = B.z[key].filter((p) => !inIt(p));
  B.solid(x, y, w, h);
  B.open(x + w - 4, y, 3, h - 1); B.open(x + 1, y + 5, w - 2, 2);
  B.open(x + 6, y + h - 1, 2, 1); // (a way in from below too)
  B.block("bld", x, y, 12, 5, { face: 2.6, floors: 2, tone: 1, nach: true, red: true });
  B.thing("bigyard", x, y, w, h);
  B.thing("bigdoor", x + 5, y + 4, 3, 1);
  B.noFind(x, y - 1, w, h + 1); B.noWalk(x, y, w, h);
  B.point({ kind: "house", est: "big", x: x + 6, y: y + 5, box: [x, y, 12, 5], door: [x + 6, y + 5] });
  B.lamp(x + 4.6, y + 4.4); B.lamp(x + 8.4, y + 4.4);
  B.z.yard = { x, y, w, h };
}
if (typeof MKM_KINDS !== "undefined") {
  MKM_KINDS.bigyard = { flat: true, draw(ctx, th, R) {
    const t = MK.tile, X = th.x * t, Y = th.y * t, W = th.w * t, Hh = th.h * t, rand = mkRand("bigyard");
    const lawn = (x, y, w, h) => { ctx.fillStyle = "#8fb563"; ctx.fillRect(x, y, w, h); for (let k = 0; k < w * h / 60; k++) { ctx.fillStyle = rand() < 0.5 ? "rgba(70,120,40,0.35)" : "rgba(190,215,120,0.4)"; ctx.fillRect(x + rand() * w, y + rand() * h, 1.5, 4); } };
    lawn(X + 12 * t, Y, 4 * t, Hh); lawn(X, Y + 5 * t, W, 3 * t);
    // stepping stones from the street to the door
    const stones = []; for (let k = 0; k <= 10; k++) stones.push([X + 13.5 * t, Y + (0.35 + k * 0.6) * t]); for (let k = 1; k <= 12; k++) stones.push([X + (13.5 - k * 0.58) * t, Y + 6.0 * t - Math.max(0, k - 10) * 9]);
    for (const [sx, sy] of stones) { ctx.fillStyle = "rgba(40,50,20,0.25)"; mkEllipse(ctx, sx + 1, sy + 3, t * 0.27, t * 0.18); ctx.fill(); ctx.fillStyle = mkmVary("#ddceb0", rand, 0.06); mkEllipse(ctx, sx, sy, t * 0.27, t * 0.18, rand() * 0.6); ctx.fill(); }
    // flower beds along the edges
    const bed = (x, y, w, h) => {
      ctx.fillStyle = "#b9a37c"; mkRoundRect(ctx, x, y, w, h, 7); ctx.fill(); ctx.fillStyle = "#6b4a30"; mkRoundRect(ctx, x + 3, y + 3, w - 6, h - 6, 5); ctx.fill();
      for (let k = 0; k < w * h / 75; k++) { const a = x + 7 + rand() * (w - 14), b = y + 7 + rand() * (h - 14); ctx.fillStyle = rand() < 0.5 ? "#3f7d3a" : "#5a9a45"; mkEllipse(ctx, a, b, 5, 4); ctx.fill(); if (rand() < 0.75) { ctx.fillStyle = ["#e63946", "#ff8fab", "#ffd166", "#ffffff", "#b06fd0"][Math.floor(rand() * 5)]; mkEllipse(ctx, a, b - 3, 2.8, 2.8); ctx.fill(); } }
    };
    bed(X + 2, Y + 7 * t + 4, 6 * t - 8, t - 8); bed(X + 8 * t + 6, Y + 7 * t + 4, W - 8 * t - 8, t - 8);
    for (const [k, q] of [[6.7, 6.75], [7.2, 7.25], [6.8, 7.75]]) { ctx.fillStyle = "#d6c6a6"; mkEllipse(ctx, X + k * t, Y + q * t, t * 0.27, t * 0.18); ctx.fill(); } bed(X + 15 * t + 5, Y + 3, t - 9, 7 * t - 4); bed(X + 3, Y + 5 * t + 4, t - 9, 2 * t - 4);
  } };
  MKM_KINDS.bigdoor = { draw(ctx, th, R) {
    const t = MK.tile, cx = (th.x + 1.5) * t, base = (th.y + 1) * t, w = t * 0.84, h = t * 1.24;
    ctx.fillStyle = mkmMix(R.S.walls[1] || "#e4d2ae", "#ffffff", 0.2); ctx.fillRect(cx - t * 0.95, base - h - t * 0.12, t * 1.9, h + t * 0.12); // (plain wall behind it)
    ctx.fillStyle = "#cbb58c"; ctx.beginPath(); ctx.moveTo(cx - w / 2 - 6, base); ctx.lineTo(cx - w / 2 - 6, base - h + w / 2); ctx.arc(cx, base - h + w / 2, w / 2 + 6, Math.PI, 0); ctx.lineTo(cx + w / 2 + 6, base); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#2a5d8a"; ctx.beginPath(); ctx.moveTo(cx - w / 2, base); ctx.lineTo(cx - w / 2, base - h + w / 2); ctx.arc(cx, base - h + w / 2, w / 2, Math.PI, 0); ctx.lineTo(cx + w / 2, base); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(10,30,60,0.6)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, base); ctx.lineTo(cx, base - h + 3); ctx.stroke();
    ctx.fillStyle = "#e8c35a"; mkEllipse(ctx, cx + 5, base - h * 0.42, 2.6, 2.6); ctx.fill();
    ctx.fillStyle = "#bfae8c"; ctx.fillRect(cx - w / 2 - 9, base - 4, w + 18, 6);
  } };
}
