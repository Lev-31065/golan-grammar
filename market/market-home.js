// market-home.js — MARKET TRADERS: MY HOUSE (Daniel 2026-12-23: "we need a house for the player to leave pets at and buy
// things for the house"). Written by Claude.
//
// What's in this file:
//   1. MK_HOME_ITEMS — ~30 things for a home (a sofa, a bed, a rug, curtains, paintings, a cat tree, a fish tank, a hamsa…),
//      named in all 4 learning languages. At load time they become normal items of every country (MK_ITEMS[c]), sold by real
//      traders on the map (a second-hand shop, the carpenter, the pet shop, an antiques dealer…), with prices in that
//      country's money. An item's `home` says where it goes in the house: "wall", "window", "top" (on the dresser) or "floor".
//   2. MK_ART.home — every one of those things drawn in code (for the cards in the shops and the bag, AND in the room).
//   3. MY HOUSE — a cozy room drawn on the map canvas: a back wall with a window (the sky follows the day clock: stars at
//      night, and then the lamps glow), a floor, a door at the bottom. Places for things: 4 on the wall, the window
//      (curtains), 3 on the dresser and 8 on the floor. Empty places show a dashed outline and a "+". Tap a place → pick a
//      thing from your bag (it moves from the bag into the house) or put it back in the bag.
//      My pets that stay home walk around, sleep in the pet bed, climb the cat tree, eat from the bowls, watch the fish.
//      Tap a pet → its scene (feed, pet). 🐾 = who stays home and who comes with me. 🛍️ = where to buy things for a home.
//
// The contract with market-game.js / market-life.js (they call these):
//   mkOpenHome()          enter the house (sets mk.home = { … } while I'm inside)
//   mkDrawHome(dt)        draw the room, every frame, instead of the map (while mk.home && !mk.scene)
//   mkHomeTap(px, py)     a tap on the canvas (CSS pixels from its top-left corner)
//   mkLeaveHome()         go back out (mk.home = null)
//   mkHomePlaceName()     → [the name in the learning language, its translation] for the top bar
// Saved in this country's save: s.home = { wall: [4 ids], window: [1], top: [3], floor: [8], day }.

// ════════════════════════════════════ 1. THINGS FOR A HOME ════════════════════════════════════

// One line per thing. home = where it goes. size = how big it stands in my room (room units; the room is ~1000 wide).
// price = in shekels (₪); the other countries get it changed into their money (mkHomeMoney).
// he = the Hebrew name (with nikud). en / es / de = [its name, how you ask for one] in English / Spanish / German.
// he2 = the Hebrew gloss for the English and German courses (when it isn't the same as he).
// sold = which traders sell it in each country (they all stand somewhere on the map: MK_ROSTER).
// c = its colors (hex only). box = [half its width, its top] inside the 100 × 100 picture (the floor is at +40) for tapping.
const MK_HOME_ITEMS = [
  // ── On the wall ──
  { type: "painting", home: "wall", size: 132, price: 160, color: "green", c: ["#c9a043", "#8cc4ea", "#6f9a4a", "#f2c14e"],
    he: "צִיּוּר נוֹף", en: ["landscape painting", "a landscape painting"], es: ["el cuadro de paisaje", "un cuadro de paisaje"], de: ["das Landschaftsbild", "ein Landschaftsbild"],
    sold: { il: ["antiques", "flea"], mx: ["antiques"], us: ["antiques"], de: ["antiques"] } },
  { type: "flowerpaint", home: "wall", size: 118, price: 120, color: "yellow", c: ["#5a3a22", "#2c3b3a", "#f2b632", "#d0583a"],
    he: "צִיּוּר פְּרָחִים", en: ["flower painting", "a flower painting"], es: ["el cuadro de flores", "un cuadro de flores"], de: ["das Blumenbild", "ein Blumenbild"],
    sold: { il: ["antiques"], mx: ["crafts"], us: ["flowers"], de: ["books"] } },
  { type: "clock", home: "wall", size: 96, price: 70, color: "brown", c: ["#8a5a32", "#fbf6ea"],
    he: "שְׁעוֹן קִיר", en: ["wall clock", "a wall clock"], es: ["el reloj de pared", "un reloj de pared"], de: ["die Wanduhr", "eine Wanduhr"],
    sold: { il: ["secondhand", "antiques"], mx: ["antiques"], us: ["antiques"], de: ["vinyl"] } },
  { type: "mirror", home: "wall", size: 118, price: 130, color: "gold", c: ["#d4a531", "#cfe0ea"],
    he: "מַרְאָה", en: ["mirror", "a mirror"], es: ["el espejo", "un espejo"], de: ["der Spiegel", "einen Spiegel"],
    sold: { il: ["secondhand", "antiques"], mx: ["silver"], us: ["antiques"], de: ["clothes"] } },
  { type: "wallshelf", home: "wall", size: 128, price: 80, color: "brown", c: ["#c8955a", "#4f8a76", "#d0583a"],
    he: "מַדַּף קִיר", en: ["wall shelf", "a wall shelf"], es: ["la repisa", "una repisa"], de: ["das Wandregal", "ein Wandregal"],
    sold: { il: ["carpenter"], mx: ["crafts"], us: ["books"], de: ["books"] } },
  { type: "hamsa", home: "wall", size: 92, price: 45, color: "blue", c: ["#2f6fb0", "#e8c25a", "#ffffff"], only: "il",
    he: "חַמְסָה", en: ["hamsa (a lucky hand for the wall)", "a hamsa"],
    sold: { il: ["souvenirs", "silversmith"] } },
  { type: "papel", home: "wall", size: 140, price: 30, color: "multi", c: ["#e0457b", "#f2b632", "#2fa37a", "#2f63b5", "#8e4fb5"], only: "mx",
    en: ["papel picado (cut paper flags)", "papel picado"], es: ["el papel picado", "un papel picado"],
    sold: { mx: ["crafts", "toys"] } },
  { type: "quilt", home: "wall", size: 128, price: 300, color: "red", c: ["#c63a2e", "#f3ead6", "#3f6b8f", "#e0a43a"], only: "us",
    he: "שְׂמִיכַת טְלָאִים", en: ["patchwork quilt", "a patchwork quilt"],
    sold: { us: ["crafts"] } },
  { type: "cuckoo", home: "wall", size: 120, price: 400, color: "brown", c: ["#6e4529", "#fbf6ea", "#3d7a4f"], only: "de",
    he: "שְׁעוֹן קוּקִיָּה", en: ["cuckoo clock", "a cuckoo clock"], de: ["die Kuckucksuhr", "eine Kuckucksuhr"],
    sold: { de: ["antiques", "toys"] } },

  // ── The window ──
  { type: "curtains", home: "window", size: 250, price: 110, color: "red", c: ["#c8453a", "#f6d58a"],
    he: "וִילוֹנוֹת", en: ["curtains", "curtains"], es: ["las cortinas", "cortinas"], de: ["die Vorhänge", "Vorhänge"],
    sold: { il: ["fabric", "tailor"], mx: ["crafts"], us: ["crafts"], de: ["clothes"] } },
  { type: "lace", home: "window", size: 250, price: 90, color: "white", c: ["#fbf8f1", "#e6dccb"],
    he: "וִילוֹנוֹת תַּחֲרָה", en: ["lace curtains", "lace curtains"], es: ["las cortinas de encaje", "cortinas de encaje"], de: ["die Spitzengardinen", "Spitzengardinen"],
    sold: { il: ["fabric", "flea"], mx: ["antiques"], us: ["antiques"], de: ["clothes"] } },

  // ── On the dresser (small things) ──
  { type: "vase", home: "top", size: 78, price: 50, color: "pink", c: ["#3f7fb8", "#e8577a", "#f6c443"],
    he: "אֲגַרְטַל פְּרָחִים", en: ["vase of flowers", "a vase of flowers"], es: ["el florero", "un florero"], de: ["die Blumenvase", "eine Blumenvase"],
    sold: { il: ["flowers", "crafts"], mx: ["crafts"], us: ["flowers"], de: ["obst"] } },
  { type: "candles", home: "top", size: 66, price: 30, color: "white", c: ["#f6efe0", "#c9a043"],
    he: "נֵרוֹת רֵיחָנִיִּים", en: ["scented candles", "scented candles"], es: ["las velas aromáticas", "velas aromáticas"], de: ["die Duftkerzen", "Duftkerzen"],
    sold: { il: ["makolet", "souvenirs"], mx: ["crafts"], us: ["honey"], de: ["spaeti"] } },
  { type: "lamp", home: "top", size: 86, price: 80, color: "blue", c: ["#2f6fa3", "#f3e6c8"],
    he: "מְנוֹרַת שֻׁלְחָן", en: ["table lamp", "a table lamp"], es: ["la lámpara de mesa", "una lámpara de mesa"], de: ["die Tischlampe", "eine Tischlampe"],
    sold: { il: ["antiques", "secondhand"], mx: ["antiques"], us: ["antiques"], de: ["vinyl"] } },
  { type: "cactus", home: "top", size: 62, price: 20, color: "green", c: ["#c0623a", "#4f9a4a", "#f28ab0"],
    he: "קַקְטוּס קָטָן", en: ["little cactus", "a little cactus"], es: ["el cactus", "un cactus"], de: ["der kleine Kaktus", "einen kleinen Kaktus"],
    sold: { il: ["flowers"], mx: ["produce"], us: ["flowers"], de: ["obst"] } },
  { type: "frame", home: "top", size: 62, price: 30, color: "brown", c: ["#8a5a32", "#f3c979"],
    he: "תְּמוּנָה בְּמִסְגֶּרֶת", en: ["framed photo", "a framed photo"], es: ["el portarretratos", "un portarretratos"], de: ["der Bilderrahmen", "einen Bilderrahmen"],
    sold: { il: ["carpenter", "flea"], mx: ["books"], us: ["books"], de: ["books"] } },
  { type: "radio", home: "top", size: 80, price: 180, color: "brown", c: ["#8a4a2a", "#d9c49a"],
    he: "רַדְיוֹ יָשָׁן", en: ["old radio", "an old radio"], es: ["el radio antiguo", "un radio antiguo"], de: ["das alte Radio", "ein altes Radio"],
    sold: { il: ["secondhand", "flea"], mx: ["antiques"], us: ["antiques"], de: ["vinyl"] } },
  { type: "shabbat", home: "top", size: 78, price: 160, color: "silver", c: ["#cfd4da", "#fbf8ef"], only: "il",
    he: "פְּמוֹטֵי שַׁבָּת", en: ["Shabbat candlesticks", "Shabbat candlesticks"],
    sold: { il: ["silversmith", "souvenirs"] } },

  // ── On the floor ──
  { type: "sofa", home: "floor", size: 235, price: 600, color: "blue", c: ["#3f6fa8", "#f2c14e", "#e8836a"], box: [50, -22],
    he: "סַפָּה", en: ["sofa", "a sofa"], es: ["el sofá", "un sofá"], de: ["das Sofa", "ein Sofa"],
    sold: { il: ["secondhand"], mx: ["antiques"], us: ["antiques"], de: ["antiques"] } },
  { type: "armchair", home: "floor", size: 165, price: 280, color: "green", c: ["#4f8a5a", "#f3e6c8"], box: [36, -34],
    he: "כֻּרְסָה", en: ["armchair", "an armchair"], es: ["el sillón", "un sillón"], de: ["der Sessel", "einen Sessel"],
    sold: { il: ["secondhand"], mx: ["antiques"], us: ["antiques"], de: ["antiques"] } },
  { type: "bed", home: "floor", size: 235, price: 500, color: "purple", c: ["#8a6ac0", "#fbf8f1", "#c8955a", "#f2c14e"], box: [44, -36],
    he: "מִטָּה", en: ["bed", "a bed"], es: ["la cama", "una cama"], de: ["das Bett", "ein Bett"],
    sold: { il: ["carpenter"], mx: ["antiques"], us: ["antiques"], de: ["antiques"] } },
  { type: "table", home: "floor", size: 225, price: 400, color: "brown", c: ["#2f6fa3", "#c8955a", "#e8833a"], box: [44, -30],
    he: "שֻׁלְחָן וְכִסְאוֹת", en: ["table and chairs", "a table and chairs"], es: ["la mesa con sillas", "una mesa con sillas"], de: ["der Tisch mit Stühlen", "einen Tisch mit Stühlen"],
    sold: { il: ["carpenter"], mx: ["antiques"], us: ["crafts"], de: ["antiques"] } },
  { type: "bookcase", home: "floor", size: 200, price: 280, color: "brown", c: ["#a8743f"], box: [28, -48],
    he: "כּוֹנָנִית סְפָרִים", en: ["bookcase", "a bookcase"], es: ["el librero", "un librero"], de: ["das Bücherregal", "ein Bücherregal"],
    sold: { il: ["carpenter"], mx: ["books"], us: ["books"], de: ["books"] } },
  { type: "floorlamp", home: "floor", size: 190, price: 120, color: "yellow", c: ["#f2d38a", "#c9a043"], box: [18, -46],
    he: "מְנוֹרָה עוֹמֶדֶת", en: ["floor lamp", "a floor lamp"], es: ["la lámpara de pie", "una lámpara de pie"], de: ["die Stehlampe", "eine Stehlampe"],
    sold: { il: ["secondhand"], mx: ["antiques"], us: ["antiques"], de: ["vinyl"] } },
  { type: "rug", home: "floor", size: 265, price: 220, color: "red", c: ["#a8302a", "#1e3a5a", "#e8c870"], box: [48, 6], under: true,
    cc: { mx: ["#e0457b", "#2fa37a", "#f2b632"], us: ["#3f6b8f", "#e6dcc6", "#c63a2e"], de: ["#6a7f8a", "#e8e0cf", "#c98a5a"] },
    he: "שָׁטִיחַ גָּדוֹל", en: ["big rug", "a big rug"], es: ["el tapete", "un tapete"], de: ["der Teppich", "einen Teppich"],
    sold: { il: ["fabric", "secondhand"], mx: ["crafts"], us: ["crafts"], de: ["clothes"] } },
  { type: "monstera", home: "floor", size: 170, price: 90, color: "green", c: ["#3f8f4a", "#efe9dd"], box: [36, -44],
    he: "מוֹנְסְטֵרָה בְּעָצִיץ", en: ["monstera plant", "a monstera plant"], es: ["la costilla de Adán", "una costilla de Adán"], de: ["die Monstera", "eine Monstera"],
    sold: { il: ["flowers"], mx: ["produce"], us: ["flowers"], de: ["obst"] } },
  { type: "pouf", home: "floor", size: 96, price: 80, color: "orange", c: ["#e8833a", "#f6e2c0"], box: [30, -10],
    he: "פּוּף", en: ["pouf (a floor cushion)", "a pouf"], es: ["el puf", "un puf"], de: ["der Sitzpuff", "einen Sitzpuff"],
    sold: { il: ["fabric"], mx: ["crafts"], us: ["crafts"], de: ["clothes"] } },
  { type: "petbed", home: "floor", size: 122, price: 70, color: "pink", c: ["#c8556a", "#fbe6d8"], box: [42, 6],
    he: "מִטָּה לְחַיּוֹת מַחְמָד", en: ["pet bed", "a pet bed"], es: ["la cama para mascotas", "una cama para mascotas"], de: ["das Tierkörbchen", "ein Tierkörbchen"],
    sold: { il: ["petshop"], mx: ["toys"], us: ["crafts"], de: ["toys"] } },
  { type: "cattree", home: "floor", size: 205, price: 180, color: "white", c: ["#e6dccb", "#d8bf8a", "#f28ab0"], box: [34, -44],
    he: "עֵץ גֵּרוּד לַחֲתוּלִים", en: ["cat tree (a scratching post)", "a cat tree"], es: ["el rascador para gatos", "un rascador para gatos"], de: ["der Kratzbaum", "einen Kratzbaum"],
    sold: { il: ["petshop", "carpenter"], mx: ["toys"], us: ["crafts"], de: ["toys"] } },
  { type: "fishtank", home: "floor", size: 185, price: 300, color: "blue", c: ["#6e4529", "#3fb0d0"], box: [36, -34],
    he: "אַקְוַרְיוּם", en: ["fish tank", "a fish tank"], es: ["la pecera", "una pecera"], de: ["das Aquarium", "ein Aquarium"],
    sold: { il: ["petshop"], mx: ["toys"], us: ["gift"], de: ["antiques"] } },
  { type: "birdcage", home: "floor", size: 180, price: 140, color: "gold", c: ["#d9b44a", "#4f9a4a"], box: [24, -48],
    he: "כְּלוּב צִפּוֹרִים", en: ["bird cage", "a bird cage"], es: ["la jaula de pájaros", "una jaula de pájaros"], de: ["der Vogelkäfig", "einen Vogelkäfig"],
    sold: { il: ["petshop"], mx: ["crafts"], us: ["gift"], de: ["antiques"] } },
  { type: "toybox", home: "floor", size: 130, price: 110, color: "red", c: ["#c8453a", "#f2c14e"], box: [32, -14],
    he: "אַרְגַּז צַעֲצוּעִים", en: ["toy box", "a toy box"], es: ["el baúl de juguetes", "un baúl de juguetes"], de: ["die Spielzeugkiste", "eine Spielzeugkiste"],
    sold: { il: ["carpenter"], mx: ["toys"], us: ["crafts"], de: ["toys"] } },
];
// By type, for the room (sizes, lights…).
const MK_HOME_TYPE = {};
for (const h of MK_HOME_ITEMS) MK_HOME_TYPE[h.type] = h;

// Lamps and candles light the room at night: [x, y, radius] in the 100-box picture, and the light's color.
const MK_HOME_GLOW = {
  floorlamp: [0, -26, 70, "#ffc878"], lamp: [0, -16, 55, "#ffc878"], candles: [2, -14, 40, "#ffb45a"],
  shabbat: [0, -34, 40, "#ffb45a"], fishtank: [0, -8, 52, "#7fe0ff"], radio: [0, 18, 18, "#ffd890"],
};
// Clocks show the game's time: where the hands turn (in the 100-box picture) and how long they are.
const MK_HOME_HANDS = { clock: [0, 0, 26], cuckoo: [0, -1, 9.5] };

// A price in shekels → this country's money, rounded the way shops round.
function mkHomeMoney(c, ils) {
  if (c === "il") return ils;
  if (c === "mx") { const v = ils * 5; return v >= 500 ? Math.round(v / 50) * 50 : Math.max(10, Math.round(v / 10) * 10); }
  const v = ils / (c === "us" ? 3.7 : 4);
  return v >= 100 ? Math.round(v / 10) * 10 : v >= 20 ? Math.round(v / 5) * 5 : Math.max(1, Math.round(v));
}

// Make them real items of each country (the same shape as the other items: market-items-*.js).
//   t / ask = in the country's language; n = the translation in the course's own language
//   (English for the Hebrew and Spanish courses, Hebrew for the English and German ones: mkGlossLang).
(function mkHomeAddItems() {
  if (typeof MK_ITEMS === "undefined") return;
  for (const c of ["il", "mx", "us", "de"]) {
    if (!MK_ITEMS[c]) continue;
    const lang = MK_COUNTRIES[c] ? MK_COUNTRIES[c].lang : "en";
    const have = new Set(MK_ITEMS[c].map((it) => it.id));
    for (const h of MK_HOME_ITEMS) {
      if (h.only && h.only !== c) continue;
      const id = "home-" + h.type;
      if (have.has(id)) continue;
      const name = lang === "he" ? [h.he, h.he] : lang === "es" ? h.es : lang === "de" ? h.de : h.en;
      if (!name || !name[0]) continue;
      const native = lang === "he" || lang === "es" ? h.en[0] : (h.he2 || h.he);
      MK_ITEMS[c].push({
        id, t: name[0], n: native, ask: name[1] || name[0], cat: "home", price: mkHomeMoney(c, h.price), color: h.color,
        sold: (h.sold[c] || []).slice(), home: h.home,
        art: { art: "home", type: h.type, c: ((h.cc && h.cc[c]) || h.c).slice(), land: c },
      });
    }
  }
})();

// ════════════════════════════════════ 2. THE PICTURES ════════════════════════════════════
// MK_ART.home(ctx, size, art, rand): drawn in a 100 × 100 box around (0, 0) (market-art-b.js's mkbKind scales it).
// Things that stand on the floor or the dresser stand on y = +40; things for the wall are centered on (0, 0).
// Light comes from the top left. Helpers starting with mkb… are market-art-b.js's.

const MKH_G = 40; // where the floor is in the picture

// A box seen from the front and a little from above: its front face and its top (going back, a bit narrower).
function mkhBox(ctx, Wd, x, y, w, h, d, rand) {
  if (d > 0) {
    const top = () => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w - d * 0.25, y - d); ctx.lineTo(x + d * 0.25, y - d); ctx.closePath(); };
    mkbWoodFace(ctx, top, Wd, [x, y - d, w, d], 0, 0.16, rand);
  }
  mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(x, y, w, h); }, Wd, [x, y, w, h], h > w * 1.3 ? Math.PI / 2 : 0, 0, rand);
}
// A soft cushion: a rounded box in a fabric color, light on top, a little shine.
function mkhCushion(ctx, x, y, w, h, r, hex) {
  mkRoundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = mkbLin(ctx, 0, y, 0, y + h, [[0, mkbTone(hex, 0.24)], [0.55, hex], [1, mkbTone(hex, -0.26)]]);
  ctx.fill(); mkbLine(ctx, 1.2);
  ctx.fillStyle = "rgba(255,255,255,0.16)"; mkEllipse(ctx, x + w * 0.38, y + h * 0.3, w * 0.24, h * 0.14); ctx.fill();
}
// A puffy square pillow, turned a little.
function mkhPillow(ctx, x, y, s, hex, rot, dots) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  ctx.beginPath();
  ctx.moveTo(-s, -s); ctx.quadraticCurveTo(0, -s * 0.72, s, -s); ctx.quadraticCurveTo(s * 0.72, 0, s, s);
  ctx.quadraticCurveTo(0, s * 0.72, -s, s); ctx.quadraticCurveTo(-s * 0.72, 0, -s, -s); ctx.closePath();
  ctx.fillStyle = mkbBall(ctx, 0, 0, s * 1.25, hex); ctx.fill(); mkbLine(ctx, 1.1);
  if (dots) { ctx.fillStyle = mkbA("#ffffff", 0.55); for (const [a, b] of [[-0.4, -0.4], [0.4, -0.4], [0, 0], [-0.4, 0.4], [0.4, 0.4]]) { mkEllipse(ctx, a * s, b * s, s * 0.11, s * 0.11); ctx.fill(); } }
  ctx.beginPath(); ctx.arc(0, 0, s * 0.09, 0, Math.PI * 2); ctx.fillStyle = mkbTone(hex, -0.35); ctx.fill();
  ctx.restore();
}
// A picture frame (for paintings and photos): outer frame, bevel, and the hole inside it (returns the hole).
function mkhFrame(ctx, x, y, w, h, t, hex, gold) {
  ctx.fillStyle = "rgba(40,25,10,0.28)"; mkRoundRect(ctx, x + 2.5, y + 3.5, w, h, 2); ctx.fill(); // its shadow on the wall
  mkRoundRect(ctx, x, y, w, h, 2);
  ctx.fillStyle = gold ? mkbLin(ctx, x, y, x + w, y + h, [[0, mkbTone(hex, 0.45)], [0.35, hex], [0.6, mkbTone(hex, 0.25)], [1, mkbTone(hex, -0.35)]]) : mkbVert(ctx, y, y + h, hex);
  ctx.fill(); mkbLine(ctx, 1.3);
  mkRoundRect(ctx, x + t * 0.45, y + t * 0.45, w - t * 0.9, h - t * 0.9, 1.5);
  ctx.strokeStyle = mkbA(mkbTone(hex, gold ? 0.6 : 0.3), 0.6); ctx.lineWidth = mkbLW(0.9); ctx.stroke();
  const hole = [x + t, y + t, w - t * 2, h - t * 2];
  ctx.fillStyle = mkbTone(hex, -0.45); ctx.fillRect(hole[0] - 0.8, hole[1] - 0.8, hole[2] + 1.6, hole[3] + 1.6);
  return hole;
}
// Flowers for vases and paintings: a round bloom (rose-like), a daisy, or a tulip.
function mkhBloom(ctx, x, y, s, hex, kind) {
  if (kind === "daisy") { mkbRosette(ctx, x, y, s, 9, "#fbf8f1", "#f2eee0", "#f2b632", "rgba(60,40,20,0.35)"); return; }
  if (kind === "sun") { mkbRosette(ctx, x, y, s, 12, hex, mkbTone(hex, -0.12), "#6a3a1a", "rgba(60,30,10,0.4)"); return; }
  mkEllipse(ctx, x, y, s, s * 0.9); ctx.fillStyle = mkbBall(ctx, x, y, s, hex); ctx.fill(); mkbLine(ctx, 1);
  ctx.strokeStyle = mkbA(mkbTone(hex, -0.4), 0.7); ctx.lineWidth = mkbLW(0.9);
  ctx.beginPath(); ctx.arc(x + s * 0.05, y, s * 0.55, 0.4, 4.4); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - s * 0.05, y + s * 0.05, s * 0.28, 2.2, 6.0); ctx.stroke();
}
// A thin metal rod or pole, shaded round.
function mkhPole(ctx, x, y0, y1, w, hex) {
  ctx.fillStyle = mkbCyl(ctx, x - w / 2, x + w / 2, hex); ctx.fillRect(x - w / 2, y0, w, y1 - y0);
}

const MKH_DRAW = {
  // ───── wall ─────
  painting(ctx, art) {
    const F = mkbC(art, 0, "#c9a043"), sky = mkbC(art, 1, "#8cc4ea"), land = mkbC(art, 2, "#6f9a4a"), sun = mkbC(art, 3, "#f2c14e");
    const [x, y, w, h] = mkhFrame(ctx, -42, -31, 84, 62, 7, F, true);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.fillStyle = mkbLin(ctx, 0, y, 0, y + h, [[0, mkbTone(sky, -0.1)], [0.6, mkbTone(sky, 0.35)], [1, "#fbe8c8"]]); ctx.fillRect(x, y, w, h);
    ctx.beginPath(); ctx.arc(x + w * 0.72, y + h * 0.32, 6, 0, Math.PI * 2); ctx.fillStyle = sun; ctx.fill();
    ctx.fillStyle = mkbA("#ffffff", 0.7); mkEllipse(ctx, x + w * 0.25, y + h * 0.22, 8, 2.6); ctx.fill(); mkEllipse(ctx, x + w * 0.32, y + h * 0.18, 5, 2.4); ctx.fill();
    // far hills, near hills, a field
    const hill = (yb, amp, col, ph) => { ctx.beginPath(); ctx.moveTo(x, y + h); for (let i = 0; i <= 12; i++) { const xx = x + w * i / 12; ctx.lineTo(xx, yb + Math.sin(i * 0.9 + ph) * amp + Math.sin(i * 2.1 + ph) * amp * 0.4); } ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
    hill(y + h * 0.58, 3.5, mkbMix(land, sky, 0.55), 0.5);
    hill(y + h * 0.7, 3, mkbTone(land, 0.1), 2);
    hill(y + h * 0.84, 2, mkbTone(land, -0.15), 4);
    // a little white house with a red roof, and cypress trees
    ctx.fillStyle = "#f6f0e2"; ctx.fillRect(x + w * 0.2, y + h * 0.62, 9, 7);
    ctx.fillStyle = "#c0503a"; ctx.beginPath(); ctx.moveTo(x + w * 0.2 - 1.5, y + h * 0.62); ctx.lineTo(x + w * 0.2 + 4.5, y + h * 0.62 - 5); ctx.lineTo(x + w * 0.2 + 10.5, y + h * 0.62); ctx.fill();
    for (const [cx, hh] of [[0.62, 16], [0.67, 12], [0.86, 14]]) { mkEllipse(ctx, x + w * cx, y + h * 0.76 - hh / 2, 2.4, hh / 2); ctx.fillStyle = "#2f5a2c"; ctx.fill(); }
    // paint strokes
    ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 0.8;
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(x + (i * 13) % w, y + h * (0.6 + (i % 4) * 0.08)); ctx.lineTo(x + (i * 13) % w + 6, y + h * (0.6 + (i % 4) * 0.08) - 1); ctx.stroke(); }
    ctx.restore();
  },
  flowerpaint(ctx, art) {
    const F = mkbC(art, 0, "#5a3a22"), bg = mkbC(art, 1, "#2c3b3a"), f1 = mkbC(art, 2, "#f2b632"), f2 = mkbC(art, 3, "#d0583a");
    const [x, y, w, h] = mkhFrame(ctx, -32, -40, 64, 80, 6, F, false);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.fillStyle = mkbLin(ctx, x, y, x + w, y + h, [[0, mkbTone(bg, 0.15)], [1, mkbTone(bg, -0.3)]]); ctx.fillRect(x, y, w, h);
    ctx.fillStyle = mkbTone("#8a6a3a", -0.1); ctx.fillRect(x, y + h * 0.78, w, h * 0.22); // the table
    // the vase
    ctx.save(); ctx.translate(0, y + h * 0.62); mkbLathe(ctx, [[-2, 4], [4, 7], [12, 9], [18, 6]], 0.1);
    ctx.fillStyle = mkbCyl(ctx, -9, 9, "#d9c49a"); ctx.fill(); mkbLine(ctx, 0.9); ctx.restore();
    // stems, leaves, flowers
    ctx.strokeStyle = "#4a6a2a"; ctx.lineWidth = 1.2;
    const heads = [[-12, -22, f1, "sun"], [0, -28, f1, "sun"], [12, -20, f2, "rose"], [-6, -12, f2, "rose"], [8, -8, "#f6efe0", "daisy"]];
    for (const [hx, hy] of heads) { ctx.beginPath(); ctx.moveTo(0, y + h * 0.62); ctx.quadraticCurveTo(hx * 0.4, (hy + y + h * 0.62) / 2, hx, hy); ctx.stroke(); }
    mkbLeaf(ctx, -2, -4, 10, -2.4, "#4f7a3a"); mkbLeaf(ctx, 2, -2, 10, -0.6, "#5a8a40");
    for (const [hx, hy, col, kind] of heads) mkhBloom(ctx, hx, hy, kind === "sun" ? 6.5 : 5, col, kind);
    // brush texture
    ctx.fillStyle = "rgba(255,255,255,0.05)"; for (let i = 0; i < 18; i++) { mkEllipse(ctx, x + (i * 17) % w, y + (i * 23) % h, 4, 1.2, 0.6); ctx.fill(); }
    ctx.restore();
  },
  clock(ctx, art) {
    const R = mkbC(art, 0, "#8a5a32"), face = mkbC(art, 1, "#fbf6ea");
    ctx.fillStyle = "rgba(40,25,10,0.28)"; mkEllipse(ctx, 3, 4, 38, 38); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 0, 0, 38, R); ctx.fill(); mkbLine(ctx, 1.4);
    ctx.beginPath(); ctx.arc(0, 0, 31, 0, Math.PI * 2); ctx.fillStyle = mkbLin(ctx, -20, -30, 20, 30, [[0, "#ffffff"], [1, mkbTone(face, -0.08)]]); ctx.fill(); mkbLine(ctx, 1);
    for (let i = 0; i < 60; i++) {
      const a = i / 60 * Math.PI * 2, big = i % 5 === 0;
      ctx.beginPath(); ctx.moveTo(Math.sin(a) * (big ? 24 : 27), -Math.cos(a) * (big ? 24 : 27)); ctx.lineTo(Math.sin(a) * 29, -Math.cos(a) * 29);
      ctx.strokeStyle = big ? "#2a2018" : "rgba(42,32,24,0.5)"; ctx.lineWidth = big ? 2 : 0.6; ctx.stroke();
    }
    for (const [n, a] of [["12", 0], ["3", 0.25], ["6", 0.5], ["9", 0.75]]) mkbText(ctx, n, Math.sin(a * Math.PI * 2) * 18, -Math.cos(a * Math.PI * 2) * 18 + 0.5, 7, "#2a2018", "bold");
    if (!art.noHands) mkhHands(ctx, 0, 0, 26, 10 + 10 / 60);
    mkbShine(ctx, -12, -16, 12, 5, -0.6, 0.35);
  },
  mirror(ctx, art) {
    const G = mkbC(art, 0, "#d4a531"), glass = mkbC(art, 1, "#cfe0ea");
    ctx.fillStyle = "rgba(40,25,10,0.28)"; mkEllipse(ctx, 3, 4, 30, 42); ctx.fill();
    // the curly gold frame: a ring of little bumps
    ctx.beginPath();
    for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2, r = 1 + 0.06 * Math.max(0, Math.sin(a * 8)); ctx.lineTo(Math.sin(a) * 30 * r, -Math.cos(a) * 42 * r); }
    ctx.closePath(); ctx.fillStyle = mkbLin(ctx, -30, -42, 30, 42, [[0, mkbTone(G, 0.5)], [0.4, G], [0.7, mkbTone(G, 0.2)], [1, mkbTone(G, -0.4)]]); ctx.fill(); mkbLine(ctx, 1.3);
    mkbStar(ctx, 0, -44, 6, 3, 5); ctx.fillStyle = mkbTone(G, 0.2); ctx.fill(); mkbLine(ctx, 0.9);
    mkEllipse(ctx, 0, 0, 23, 34); ctx.fillStyle = mkbTone(G, -0.35); ctx.fill();
    mkEllipse(ctx, 0, 0, 21, 32);
    ctx.fillStyle = mkbLin(ctx, -21, -32, 21, 32, [[0, mkbTone(glass, 0.5)], [0.45, glass], [1, mkbTone(glass, -0.25)]]); ctx.fill();
    ctx.save(); mkEllipse(ctx, 0, 0, 21, 32); ctx.clip();
    ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-4, -32); ctx.lineTo(4, -32); ctx.lineTo(-14, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.28)"; ctx.beginPath(); ctx.moveTo(-8, 22); ctx.lineTo(14, -18); ctx.lineTo(17, -12); ctx.lineTo(-3, 26); ctx.closePath(); ctx.fill();
    ctx.restore();
  },
  wallshelf(ctx, art, rand) {
    const Wd = mkbWood({ wood: "oak" }), jar = mkbC(art, 1, "#4f8a76"), red = mkbC(art, 2, "#d0583a");
    // brackets
    for (const x of [-30, 26]) { ctx.beginPath(); ctx.moveTo(x, 6); ctx.lineTo(x + 4, 6); ctx.lineTo(x + 4, 22); ctx.closePath(); ctx.fillStyle = "#3a3632"; ctx.fill(); mkbLine(ctx, 0.8); }
    ctx.fillStyle = "rgba(40,25,10,0.25)"; ctx.fillRect(-42, 9, 86, 5);
    // books, a jar, a plant with ivy hanging down
    const books = [["#3f6fa8", 7, 26], ["#c8453a", 6, 23], ["#f2c14e", 5, 27], ["#3d7a4f", 7, 22]];
    let bx = -38;
    for (const [col, bw, bh] of books) { ctx.fillStyle = mkbCyl(ctx, bx, bx + bw, col, 0.6); ctx.fillRect(bx, 4 - bh, bw, bh); ctx.strokeStyle = "rgba(30,20,10,0.4)"; ctx.lineWidth = mkbLW(0.8); ctx.strokeRect(bx, 4 - bh, bw, bh); ctx.fillStyle = mkbA("#ffffff", 0.5); ctx.fillRect(bx + 1, 4 - bh + 4, bw - 2, 1.2); bx += bw; }
    ctx.save(); ctx.translate(bx + 6, 4 - 13); ctx.rotate(0.35); ctx.fillStyle = mkbCyl(ctx, -3, 3, red, 0.6); ctx.fillRect(-3, -12, 6, 26); ctx.restore();
    ctx.save(); ctx.translate(6, 4); mkbLathe(ctx, [[-16, 5], [-14, 7], [-2, 8], [0, 7]], 0.1); ctx.fillStyle = mkbCyl(ctx, -8, 8, jar); ctx.fill(); mkbLine(ctx, 1); ctx.restore();
    mkRoundRect(ctx, 1, -15, 10, 3, 1); ctx.fillStyle = "#c9a043"; ctx.fill();
    ctx.save(); ctx.translate(30, 4); mkbLathe(ctx, [[-11, 7], [0, 5]], 0.1); ctx.fillStyle = mkbCyl(ctx, -7, 7, "#c0623a"); ctx.fill(); mkbLine(ctx, 1); ctx.restore();
    for (let i = 0; i < 7; i++) mkbLeaf(ctx, 30 + (rand() - 0.5) * 10, -10 - rand() * 6, 6 + rand() * 3, -Math.PI / 2 + (rand() - 0.5) * 2, rand() < 0.5 ? "#3f8a3a" : "#5aa04a");
    ctx.strokeStyle = "#3f7a34"; ctx.lineWidth = 0.9;
    for (const [sx, len] of [[34, 22], [38, 30]]) { ctx.beginPath(); ctx.moveTo(sx, 5); ctx.quadraticCurveTo(sx + 4, 5 + len / 2, sx + 1, 5 + len); ctx.stroke(); for (let k = 1; k <= 4; k++) mkbLeaf(ctx, sx + 2 + (k % 2 ? 2 : -1), 5 + len * k / 4, 4.5, k % 2 ? 0.3 : 2.8, "#4f9a44"); }
    // the shelf board
    mkhBox(ctx, Wd, -44, 4, 88, 6, 6, rand);
  },
  hamsa(ctx, art) {
    const B = mkbC(art, 0, "#2f6fb0"), gold = mkbC(art, 1, "#e8c25a");
    ctx.strokeStyle = "#7a5a3a"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-10, -28); ctx.lineTo(0, -46); ctx.lineTo(10, -28); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -46, 2, 0, Math.PI * 2); ctx.fillStyle = "#8a7a6a"; ctx.fill();
    ctx.save(); ctx.translate(3, 4); ctx.fillStyle = "rgba(40,25,10,0.28)"; mkbHamsa(ctx, 0, 6, 40); ctx.fill(); ctx.restore();
    mkbHamsa(ctx, 0, 6, 40); ctx.fillStyle = mkbLin(ctx, -30, -34, 30, 40, [[0, mkbTone(B, 0.35)], [0.5, B], [1, mkbTone(B, -0.3)]]); ctx.fill();
    ctx.strokeStyle = gold; ctx.lineWidth = mkbLW(2.4); ctx.stroke(); mkbLine(ctx, 0.8);
    // dots along the fingers and a heart-flower under the eye
    ctx.fillStyle = mkbC(art, 2, "#ffffff");
    for (const [x, y] of [[-19, -20], [-8, -26], [4, -30], [14, -26], [-20, -10], [22, -10]]) { mkEllipse(ctx, x, y, 1.7, 1.7); ctx.fill(); }
    mkbEye(ctx, 0, 10, 10);
    mkbHeart(ctx, 0, 30, 4); ctx.fillStyle = gold; ctx.fill();
    mkbShine(ctx, -14, -12, 6, 3, -0.8, 0.3);
  },
  papel(ctx, art) {
    const cols = [0, 1, 2, 3, 4].map((i) => mkbC(art, i, ["#e0457b", "#f2b632", "#2fa37a", "#2f63b5", "#8e4fb5"][i]));
    for (const [row, y0] of [[0, -38], [1, 2]]) {
      ctx.strokeStyle = "#8a7a6a"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(-48, y0); ctx.quadraticCurveTo(0, y0 + 10, 48, y0); ctx.stroke();
      for (let i = 0; i < 5; i++) {
        const x = -40 + i * 20, sag = 10 * (1 - Math.pow((x) / 48, 2)) * 0.5, y = y0 + sag, w = 16, h = 26;
        const col = cols[(i + row * 2) % 5];
        ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(i * 1.7 + row) * 0.05);
        ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, 0); ctx.lineTo(w / 2, h);
        for (let k = 4; k >= 0; k--) ctx.lineTo(-w / 2 + k * w / 4, h - (k % 2 ? 3.5 : 0));
        ctx.closePath(); ctx.fillStyle = mkbLin(ctx, 0, 0, 0, h, [[0, mkbTone(col, 0.15)], [1, mkbTone(col, -0.12)]]); ctx.fill();
        ctx.strokeStyle = mkbA(mkbTone(col, -0.4), 0.6); ctx.lineWidth = mkbLW(0.7); ctx.stroke();
        // the cut-out pattern: a flower, diamonds, little holes
        ctx.fillStyle = "rgba(255,250,240,0.78)";
        mkbStar(ctx, 0, h * 0.4, 4.6, 2, 6); ctx.fill();
        for (const [a, b] of [[-5, 3], [5, 3], [-5, 19], [5, 19], [0, 21]]) { ctx.beginPath(); ctx.moveTo(a, b - 1.8); ctx.lineTo(a + 1.4, b); ctx.lineTo(a, b + 1.8); ctx.lineTo(a - 1.4, b); ctx.closePath(); ctx.fill(); }
        ctx.restore();
      }
    }
  },
  quilt(ctx, art) {
    const c = [0, 1, 2, 3].map((i) => mkbC(art, i, ["#c63a2e", "#f3ead6", "#3f6b8f", "#e0a43a"][i]));
    ctx.fillStyle = "rgba(40,25,10,0.28)"; ctx.fillRect(-34, -34, 72, 76);
    const x0 = -37, y0 = -37, s = 18.5;
    for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) {
      const x = x0 + q * s, y = y0 + r * s, mid = (r === 1 || r === 2) && (q === 1 || q === 2);
      const edge = (r === 0 || r === 3) && (q === 0 || q === 3);
      ctx.fillStyle = mid ? c[0] : edge ? c[2] : c[1]; ctx.fillRect(x, y, s, s);
      if (!mid && !edge) { // half-square triangles: they make a big star
        ctx.fillStyle = c[0]; ctx.beginPath();
        const inR = r === 0 ? s : r === 3 ? 0 : null, inQ = q === 0 ? s : q === 3 ? 0 : null;
        if (inR !== null) { ctx.moveTo(x, y + inR); ctx.lineTo(x + s, y + inR); ctx.lineTo(x + (q === 1 ? s : 0), y + s - inR); }
        else { ctx.moveTo(x + inQ, y); ctx.lineTo(x + inQ, y + s); ctx.lineTo(x + s - inQ, y + (r === 1 ? s : 0)); }
        ctx.closePath(); ctx.fill();
      }
      if (mid) { ctx.fillStyle = c[3]; mkbStar(ctx, x + s / 2, y + s / 2, 4, 1.8, 4, 0); ctx.fill(); }
      if (edge) { ctx.fillStyle = c[3]; ctx.beginPath(); ctx.arc(x + s / 2, y + s / 2, 4, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.setLineDash([1.6, 1.4]); ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 0.6;
    for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) ctx.strokeRect(x0 + q * s + 1.5, y0 + r * s + 1.5, s - 3, s - 3);
    ctx.setLineDash([]);
    ctx.strokeStyle = "rgba(40,25,10,0.5)"; ctx.lineWidth = mkbLW(1.2); ctx.strokeRect(x0, y0, s * 4, s * 4);
    ctx.fillStyle = "rgba(0,0,0,0.08)"; for (let q = 0; q < 4; q++) ctx.fillRect(x0 + q * s + s * 0.8, y0, s * 0.2, s * 4);
    // the wooden rod it hangs from
    ctx.fillStyle = mkbCyl(ctx, 0, 1, "#8a5a32"); mkRoundRect(ctx, -45, -42, 90, 5, 2.5); ctx.fillStyle = mkbVert(ctx, -42, -37, "#a8743f"); ctx.fill(); mkbLine(ctx, 0.9);
    for (const x of [-45, 45]) { ctx.beginPath(); ctx.arc(x, -39.5, 3.2, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, x, -39.5, 3.2, "#8a5a32"); ctx.fill(); mkbLine(ctx, 0.8); }
  },
  cuckoo(ctx, art, rand) {
    const Wd = mkbWood({ wood: "walnut" }), face = mkbC(art, 1, "#fbf6ea"), leaf = mkbC(art, 2, "#3d7a4f");
    ctx.fillStyle = "rgba(40,25,10,0.28)"; ctx.fillRect(-20, -30, 46, 52);
    // chains and pine-cone weights
    for (const [x, y] of [[-8, 36], [8, 30]]) {
      ctx.strokeStyle = "#b8a070"; ctx.lineWidth = 0.9; ctx.setLineDash([1.4, 1]); ctx.beginPath(); ctx.moveTo(x, 14); ctx.lineTo(x, y - 6); ctx.stroke(); ctx.setLineDash([]);
      mkEllipse(ctx, x, y, 3.4, 7); ctx.fillStyle = mkbCyl(ctx, x - 3.4, x + 3.4, "#7a5a2a"); ctx.fill(); mkbLine(ctx, 0.8);
      ctx.strokeStyle = "rgba(40,20,5,0.5)"; ctx.lineWidth = 0.6; for (let k = -4; k <= 4; k += 2.5) { ctx.beginPath(); ctx.moveTo(x - 3, y + k); ctx.lineTo(x, y + k + 1.5); ctx.lineTo(x + 3, y + k); ctx.stroke(); }
    }
    // the pendulum
    ctx.strokeStyle = "#6e4529"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(0, 30); ctx.stroke();
    mkbLeaf(ctx, 0, 28, 10, Math.PI / 2, "#c9a043", "rgba(60,40,10,0.5)");
    // the house
    mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(-20, -22, 40, 38); }, Wd, [-20, -22, 40, 38], Math.PI / 2, 0, rand);
    // carved leaves on the roof and the sides
    for (let i = 0; i < 9; i++) { const a = -Math.PI + i * Math.PI / 8; mkbLeaf(ctx, Math.cos(a) * 21, -18 + Math.sin(a) * 10, 8, a, i % 2 ? leaf : mkbTone(leaf, -0.2), "rgba(20,30,10,0.4)"); }
    ctx.beginPath(); ctx.moveTo(-28, -18); ctx.lineTo(0, -40); ctx.lineTo(28, -18); ctx.lineTo(23, -15); ctx.lineTo(0, -33); ctx.lineTo(-23, -15); ctx.closePath();
    ctx.fillStyle = mkbVert(ctx, -40, -15, Wd.dark); ctx.fill(); mkbLine(ctx, 1);
    mkbLeaf(ctx, 0, -40, 8, -Math.PI / 2, leaf, "rgba(20,30,10,0.4)");
    // the little door, the bird, the face
    mkRoundRect(ctx, -5, -27, 10, 9, 4); ctx.fillStyle = "#2a1a10"; ctx.fill();
    mkEllipse(ctx, 0, -22.5, 3.4, 2.8); ctx.fillStyle = "#f2c14e"; ctx.fill(); ctx.beginPath(); ctx.moveTo(3, -23); ctx.lineTo(6, -22); ctx.lineTo(3, -21.5); ctx.fillStyle = "#e8833a"; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -1, 11.5, 0, Math.PI * 2); ctx.fillStyle = face; ctx.fill(); mkbLine(ctx, 1);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.fillStyle = "#3a2a1a"; mkEllipse(ctx, Math.sin(a) * 9, -1 - Math.cos(a) * 9, 0.9, 0.9); ctx.fill(); }
    if (!art.noHands) mkhHands(ctx, 0, -1, 9.5, 3);
  },

  // ───── window ─────
  curtains(ctx, art) { mkhCurtains(ctx, art, false); },
  lace(ctx, art) { mkhCurtains(ctx, art, true); },

  // ───── on the dresser ─────
  vase(ctx, art, rand) {
    const V = mkbC(art, 0, "#3f7fb8"), f1 = mkbC(art, 1, "#e8577a"), f2 = mkbC(art, 2, "#f6c443");
    mkbShadow(ctx, 18, MKH_G, 0.3);
    // stems and leaves first (behind the flowers, in front of nothing)
    const heads = [[-14, -22, f1, "rose"], [0, -34, f2, "tulip"], [13, -24, f1, "rose"], [-5, -12, "#fbf8f1", "daisy"], [8, -10, f2, "rose"], [-18, -6, "#fbf8f1", "daisy"]];
    ctx.strokeStyle = "#3f7a34"; ctx.lineWidth = 1.4;
    for (const [hx, hy] of heads) { ctx.beginPath(); ctx.moveTo(0, 8); ctx.quadraticCurveTo(hx * 0.3, (hy + 8) / 2, hx, hy); ctx.stroke(); }
    for (let i = 0; i < 6; i++) mkbLeaf(ctx, (rand() - 0.5) * 14, 2 - rand() * 14, 9 + rand() * 4, -Math.PI / 2 + (rand() - 0.5) * 2.6, rand() < 0.5 ? "#3f8a3a" : "#5aa04a", "rgba(20,40,10,0.35)");
    for (const [hx, hy, col, kind] of heads) {
      if (kind === "tulip") mkbTulip(ctx, hx, hy, 7, col, "#4f9a44", "rgba(60,30,10,0.35)");
      else mkhBloom(ctx, hx, hy, kind === "daisy" ? 5.5 : 7, col, kind);
    }
    // the vase
    mkbLathe(ctx, [[4, 7], [8, 6], [18, 13], [30, 12], [40, 8]], 0.12);
    ctx.fillStyle = mkbCyl(ctx, -13, 13, V); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.save(); mkbLathe(ctx, [[4, 7], [8, 6], [18, 13], [30, 12], [40, 8]], 0.12); ctx.clip();
    ctx.fillStyle = mkbA("#ffffff", 0.75); for (let k = -12; k <= 12; k += 6) { mkEllipse(ctx, k, 24, 1.8, 1.8); ctx.fill(); }
    ctx.strokeStyle = mkbA("#ffffff", 0.7); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-14, 19); ctx.lineTo(14, 19); ctx.moveTo(-14, 29); ctx.lineTo(14, 29); ctx.stroke();
    ctx.restore();
    mkbShine(ctx, -6, 22, 2, 7, 0.1, 0.4);
  },
  candles(ctx, art) {
    const wax = mkbC(art, 0, "#f6efe0"), tray = mkbC(art, 1, "#c9a043");
    mkbShadow(ctx, 30, MKH_G, 0.3);
    mkEllipse(ctx, 0, 36, 30, 6); ctx.fillStyle = mkbLin(ctx, -30, 30, 30, 42, [[0, mkbTone(tray, 0.4)], [0.5, tray], [1, mkbTone(tray, -0.4)]]); ctx.fill(); mkbLine(ctx, 1);
    for (const [x, h, r] of [[-11, 36, 8], [9, 26, 7.5], [-1, 15, 7]]) {
      const yb = 34 + (x === -1 ? 3 : 0), yt = yb - h;
      ctx.fillStyle = mkbCyl(ctx, x - r, x + r, wax, 0.6); ctx.fillRect(x - r, yt, r * 2, h);
      mkEllipse(ctx, x, yb, r, r * 0.3); ctx.fill();
      ctx.strokeStyle = "rgba(60,40,20,0.35)"; ctx.lineWidth = mkbLW(0.9); ctx.beginPath(); ctx.moveTo(x - r, yt); ctx.lineTo(x - r, yb); ctx.moveTo(x + r, yt); ctx.lineTo(x + r, yb); ctx.stroke();
      mkEllipse(ctx, x, yt, r, r * 0.3); ctx.fillStyle = mkbTone(wax, -0.08); ctx.fill(); ctx.stroke();
      ctx.fillStyle = mkbTone(wax, 0.4); mkEllipse(ctx, x + r * 0.5, yt + 4, 1.2, 3); ctx.fill(); // a drip
      ctx.strokeStyle = "#2a2018"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(x, yt); ctx.lineTo(x, yt - 2.5); ctx.stroke();
      mkhFlame(ctx, x, yt - 3, 3.2);
    }
  },
  lamp(ctx, art) {
    const B = mkbC(art, 0, "#2f6fa3"), S = mkbC(art, 1, "#f3e6c8");
    mkbShadow(ctx, 20, MKH_G, 0.3);
    mkhPole(ctx, 0, -10, 6, 2.4, "#c9a043");
    mkbLathe(ctx, [[4, 4], [10, 13], [24, 15], [36, 10], [40, 9]], 0.12);
    ctx.fillStyle = mkbCyl(ctx, -15, 15, B); ctx.fill(); mkbLine(ctx, 1.2);
    ctx.save(); mkbLathe(ctx, [[4, 4], [10, 13], [24, 15], [36, 10], [40, 9]], 0.12); ctx.clip();
    ctx.strokeStyle = mkbA("#ffffff", 0.6); ctx.lineWidth = 1.2; ctx.beginPath(); for (let x = -16; x <= 16; x += 2) ctx.lineTo(x, 22 + Math.sin(x * 0.8) * 2.5); ctx.stroke(); ctx.restore();
    mkbShine(ctx, -7, 20, 2.4, 6, 0.1, 0.4);
    mkhShade(ctx, 0, -40, 24, 40, -8, S);
  },
  cactus(ctx, art) {
    const P = mkbC(art, 0, "#c0623a"), G = mkbC(art, 1, "#4f9a4a"), F = mkbC(art, 2, "#f28ab0");
    mkbShadow(ctx, 18, MKH_G, 0.3);
    // the barrel cactus and a little one beside it
    for (const [x, y, rx, ry] of [[9, 6, 8, 9], [-2, -2, 14, 18]]) {
      mkEllipse(ctx, x, y, rx, ry); ctx.fillStyle = mkbBall(ctx, x, y, Math.max(rx, ry), G); ctx.fill(); mkbLine(ctx, 1.1);
      ctx.strokeStyle = mkbA(mkbTone(G, -0.4), 0.55); ctx.lineWidth = mkbLW(0.8);
      for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.ellipse(x, y, Math.abs(k) * rx / 2.6 + 0.1, ry, 0, -Math.PI / 2, Math.PI / 2, k < 0); ctx.stroke(); }
      ctx.fillStyle = "#fbf6e0"; for (let k = 0; k < 12; k++) { const a = k * 2.4; mkEllipse(ctx, x + Math.cos(a) * rx * 0.7, y + Math.sin(a) * ry * 0.75, 0.7, 0.7); ctx.fill(); }
    }
    mkbRosette(ctx, -2, -20, 4.5, 7, F, mkbTone(F, 0.2), "#f6d04a", "rgba(80,20,40,0.35)");
    // the clay pot
    ctx.beginPath(); ctx.moveTo(-15, 14); ctx.lineTo(15, 14); ctx.lineTo(11, MKH_G); ctx.lineTo(-11, MKH_G); ctx.closePath();
    ctx.fillStyle = mkbCyl(ctx, -15, 15, P); ctx.fill(); mkbLine(ctx, 1.2);
    mkRoundRect(ctx, -17, 10, 34, 7, 2); ctx.fillStyle = mkbCyl(ctx, -17, 17, mkbTone(P, 0.08)); ctx.fill(); mkbLine(ctx, 1);
    ctx.fillStyle = mkbA("#ffffff", 0.7); for (let x = -8; x <= 8; x += 8) { mkbStar(ctx, x, 27, 2.6, 1.1, 4, 0); ctx.fill(); }
  },
  frame(ctx, art) {
    const F = mkbC(art, 0, "#8a5a32"), sky = mkbC(art, 1, "#f3c979");
    mkbShadow(ctx, 24, MKH_G, 0.3);
    ctx.fillStyle = mkbTone(F, -0.3); ctx.beginPath(); ctx.moveTo(-6, 20); ctx.lineTo(6, 20); ctx.lineTo(14, MKH_G); ctx.lineTo(10, MKH_G); ctx.closePath(); ctx.fill(); // the stand behind
    mkRoundRect(ctx, -25, -28, 50, 66, 2); ctx.fillStyle = mkbLin(ctx, -25, -28, 25, 38, [[0, mkbTone(F, 0.3)], [0.5, F], [1, mkbTone(F, -0.3)]]); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.fillStyle = "#f6f0e2"; ctx.fillRect(-19, -22, 38, 54);
    const x = -15, y = -18, w = 30, h = 46;
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.fillStyle = mkbLin(ctx, 0, y, 0, y + h, [[0, "#f6a65a"], [0.45, sky], [0.6, "#7ec0d8"], [1, "#3f8fb0"]]); ctx.fillRect(x, y, w, h);
    ctx.beginPath(); ctx.arc(6, y + h * 0.42, 5, Math.PI, 0); ctx.fillStyle = "#fff0b0"; ctx.fill();
    ctx.fillStyle = "#e8d2a0"; ctx.fillRect(x, y + h * 0.8, w, h * 0.2);
    // a family: two big, one small, and a dog
    ctx.fillStyle = "#3a2a2a";
    for (const [px, ph] of [[-7, 18], [1, 16], [7, 10]]) { ctx.beginPath(); ctx.arc(px, y + h * 0.86 - ph, ph * 0.17, 0, Math.PI * 2); ctx.fill(); mkRoundRect(ctx, px - ph * 0.17, y + h * 0.86 - ph * 0.8, ph * 0.34, ph * 0.8, ph * 0.12); ctx.fill(); }
    mkEllipse(ctx, 12, y + h * 0.83, 3, 1.8); ctx.fill(); mkEllipse(ctx, 14.5, y + h * 0.79, 1.6, 1.4); ctx.fill();
    ctx.restore();
    mkbShine(ctx, -10, -12, 5, 2, -0.6, 0.35);
  },
  radio(ctx, art, rand) {
    const Wd = mkbWood({ wood: "walnut" }), grille = mkbC(art, 1, "#d9c49a");
    mkbShadow(ctx, 32, MKH_G, 0.3);
    const body = () => { ctx.beginPath(); ctx.moveTo(-28, MKH_G); ctx.lineTo(-28, 0); ctx.bezierCurveTo(-28, -38, 28, -38, 28, 0); ctx.lineTo(28, MKH_G); ctx.closePath(); };
    mkbWoodFace(ctx, body, Wd, [-28, -30, 56, 70], Math.PI / 2, 0.05, rand);
    const inner = () => { ctx.beginPath(); ctx.moveTo(-20, 8); ctx.lineTo(-20, 0); ctx.bezierCurveTo(-20, -26, 20, -26, 20, 0); ctx.lineTo(20, 8); ctx.closePath(); };
    inner(); ctx.fillStyle = mkbLin(ctx, 0, -20, 0, 8, [[0, mkbTone(grille, 0.1)], [1, mkbTone(grille, -0.2)]]); ctx.fill();
    ctx.save(); inner(); ctx.clip(); ctx.strokeStyle = mkbA(mkbTone(grille, -0.4), 0.35); ctx.lineWidth = 0.5;
    for (let k = -22; k <= 22; k += 1.6) { ctx.beginPath(); ctx.moveTo(k, -22); ctx.lineTo(k, 10); ctx.stroke(); }
    ctx.restore(); inner(); mkbLine(ctx, 1);
    ctx.strokeStyle = Wd.dark; ctx.lineWidth = 2.4;
    for (const k of [-9, 0, 9]) { ctx.beginPath(); ctx.moveTo(k * 1.2, 8); ctx.quadraticCurveTo(k * 1.05, -8, k * 0.7, -20); ctx.stroke(); }
    mkRoundRect(ctx, -14, 13, 28, 9, 3); ctx.fillStyle = mkbLin(ctx, 0, 13, 0, 22, [[0, "#fff6d8"], [1, "#e8d49a"]]); ctx.fill(); mkbLine(ctx, 1);
    ctx.strokeStyle = "rgba(60,40,20,0.6)"; ctx.lineWidth = 0.5; for (let k = -11; k <= 11; k += 2.2) { ctx.beginPath(); ctx.moveTo(k, 15); ctx.lineTo(k, k % 4.4 === 0 ? 18.5 : 17); ctx.stroke(); }
    ctx.strokeStyle = "#c0302a"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(3, 14); ctx.lineTo(3, 21); ctx.stroke();
    mkbKnob(ctx, -13, 31, 4.2, "brass"); mkbKnob(ctx, 13, 31, 4.2, "brass");
  },
  shabbat(ctx, art) {
    const S = mkbC(art, 0, "#cfd4da"), wax = mkbC(art, 1, "#fbf8ef");
    mkbShadow(ctx, 28, MKH_G, 0.3);
    for (const x of [-13, 13]) {
      ctx.save(); ctx.translate(x, 0);
      mkbLathe(ctx, [[-2, 6], [1, 4], [4, 2.2], [10, 3.6], [14, 2], [26, 2.6], [30, 4], [34, 6.5], [38, 9]], 0.1);
      ctx.fillStyle = mkbCyl(ctx, -9, 9, S); ctx.fill(); mkbLine(ctx, 1.1);
      mkEllipse(ctx, 0, -2, 6.5, 1.8); ctx.fillStyle = mkbTone(S, 0.2); ctx.fill(); mkbLine(ctx, 0.8);
      ctx.fillStyle = mkbCyl(ctx, -2.6, 2.6, wax, 0.5); ctx.fillRect(-2.6, -28, 5.2, 26);
      ctx.strokeStyle = "rgba(60,40,20,0.3)"; ctx.lineWidth = mkbLW(0.7); ctx.strokeRect(-2.6, -28, 5.2, 26);
      ctx.strokeStyle = "#2a2018"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(0, -30.5); ctx.stroke();
      mkhFlame(ctx, 0, -31, 3);
      mkbShine(ctx, -3, 22, 1.2, 5, 0, 0.6);
      ctx.restore();
    }
  },

  // ───── on the floor ─────
  sofa(ctx, art) {
    const F = mkbC(art, 0, "#3f6fa8"), P1 = mkbC(art, 1, "#f2c14e"), P2 = mkbC(art, 2, "#e8836a");
    mkbShadow(ctx, 52, MKH_G, 0.32);
    for (const x of [-43, 39]) { mkRoundRect(ctx, x, 32, 4, 8, 1.2); ctx.fillStyle = "#4a2e1a"; ctx.fill(); }
    mkRoundRect(ctx, -44, -20, 88, 34, 11); ctx.fillStyle = mkbLin(ctx, 0, -20, 0, 14, [[0, mkbTone(F, 0.22)], [1, mkbTone(F, -0.2)]]); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.fillStyle = mkbTone(F, -0.32); for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { mkEllipse(ctx, -30 + i * 15 + j * 7.5, -10 + j * 9, 1.3, 1.3); ctx.fill(); }
    mkhCushion(ctx, -39, 6, 39, 13, 4, mkbTone(F, 0.1)); mkhCushion(ctx, 0, 6, 39, 13, 4, mkbTone(F, 0.1));
    mkRoundRect(ctx, -41, 17, 82, 17, 4); ctx.fillStyle = mkbLin(ctx, 0, 17, 0, 34, [[0, mkbTone(F, -0.04)], [1, mkbTone(F, -0.34)]]); ctx.fill(); mkbLine(ctx, 1.2);
    ctx.strokeStyle = mkbA(mkbTone(F, -0.45), 0.5); ctx.lineWidth = mkbLW(0.9); ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, 33); ctx.stroke();
    mkhPillow(ctx, -27, -3, 9, P1, -0.18, true); mkhPillow(ctx, 25, -3, 9, P2, 0.16);
    for (const s of [-1, 1]) {
      const x = s < 0 ? -51 : 39;
      mkRoundRect(ctx, x, -5, 12, 39, 6);
      ctx.fillStyle = mkbLin(ctx, x, 0, x + 12, 0, [[0, mkbTone(F, s < 0 ? 0.08 : -0.18)], [0.45, mkbTone(F, 0.16)], [1, mkbTone(F, s < 0 ? -0.16 : -0.32)]]); ctx.fill(); mkbLine(ctx, 1.3);
      mkEllipse(ctx, x + 6, -3, 6, 3.4); ctx.fillStyle = mkbTone(F, 0.28); ctx.fill(); mkbLine(ctx, 0.9);
    }
  },
  armchair(ctx, art) {
    const F = mkbC(art, 0, "#4f8a5a"), P = mkbC(art, 1, "#f3e6c8");
    mkbShadow(ctx, 38, MKH_G, 0.32);
    for (const x of [-29, 25]) { mkRoundRect(ctx, x, 31, 4, 9, 1.2); ctx.fillStyle = "#4a2e1a"; ctx.fill(); }
    // a wing-back: tall rounded back with "wings"
    ctx.beginPath(); ctx.moveTo(-30, 14); ctx.lineTo(-30, -18); ctx.bezierCurveTo(-30, -40, 30, -40, 30, -18); ctx.lineTo(30, 14); ctx.closePath();
    ctx.fillStyle = mkbLin(ctx, 0, -36, 0, 14, [[0, mkbTone(F, 0.24)], [1, mkbTone(F, -0.2)]]); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.fillStyle = mkbTone(F, -0.3); for (const [x, y] of [[-12, -20], [0, -24], [12, -20], [-6, -10], [6, -10], [-12, 0], [0, -2], [12, 0]]) { mkEllipse(ctx, x, y, 1.2, 1.2); ctx.fill(); }
    mkhCushion(ctx, -25, 6, 50, 13, 4, mkbTone(F, 0.1));
    mkRoundRect(ctx, -27, 17, 54, 16, 4); ctx.fillStyle = mkbLin(ctx, 0, 17, 0, 33, [[0, mkbTone(F, -0.05)], [1, mkbTone(F, -0.34)]]); ctx.fill(); mkbLine(ctx, 1.2);
    mkhPillow(ctx, 0, -4, 9, P, 0.08, true);
    for (const s of [-1, 1]) {
      const x = s < 0 ? -37 : 25;
      mkRoundRect(ctx, x, -6, 12, 39, 6);
      ctx.fillStyle = mkbLin(ctx, x, 0, x + 12, 0, [[0, mkbTone(F, s < 0 ? 0.08 : -0.18)], [0.45, mkbTone(F, 0.16)], [1, mkbTone(F, s < 0 ? -0.16 : -0.32)]]); ctx.fill(); mkbLine(ctx, 1.3);
      mkEllipse(ctx, x + 6, -4, 6, 3.4); ctx.fillStyle = mkbTone(F, 0.28); ctx.fill(); mkbLine(ctx, 0.9);
    }
  },
  bed(ctx, art, rand) {
    const B = mkbC(art, 0, "#8a6ac0"), sheet = mkbC(art, 1, "#fbf8f1"), Wd = mkbWood({ wood: "oak" }), star = mkbC(art, 3, "#f2c14e");
    mkbShadow(ctx, 50, MKH_G, 0.32);
    // the headboard
    const head = () => { ctx.beginPath(); ctx.moveTo(-42, 2); ctx.lineTo(-42, -26); ctx.quadraticCurveTo(0, -46, 42, -26); ctx.lineTo(42, 2); ctx.closePath(); };
    mkbWoodFace(ctx, head, Wd, [-42, -40, 84, 42], 0, 0.05, rand);
    ctx.beginPath(); ctx.moveTo(-34, -2); ctx.lineTo(-34, -22); ctx.quadraticCurveTo(0, -38, 34, -22); ctx.lineTo(34, -2); ctx.strokeStyle = mkbA(Wd.dark, 0.6); ctx.lineWidth = mkbLW(1.2); ctx.stroke();
    // the mattress top, pillows, the blanket
    ctx.beginPath(); ctx.moveTo(-40, 24); ctx.lineTo(40, 24); ctx.lineTo(37, -6); ctx.lineTo(-37, -6); ctx.closePath();
    ctx.fillStyle = mkbLin(ctx, 0, -6, 0, 24, [[0, mkbTone(sheet, -0.08)], [1, sheet]]); ctx.fill(); mkbLine(ctx, 1);
    mkhCushion(ctx, -33, -8, 30, 11, 5, "#ffffff"); mkhCushion(ctx, 3, -8, 30, 11, 5, "#ffffff");
    ctx.beginPath(); ctx.moveTo(-41, 6); ctx.lineTo(41, 6); ctx.lineTo(43, 33); ctx.quadraticCurveTo(0, 36, -43, 33); ctx.closePath();
    ctx.fillStyle = mkbLin(ctx, 0, 6, 0, 34, [[0, mkbTone(B, 0.2)], [0.5, B], [1, mkbTone(B, -0.3)]]); ctx.fill(); mkbLine(ctx, 1.2);
    ctx.save(); ctx.clip(); ctx.fillStyle = mkbA(star, 0.9); for (let i = 0; i < 9; i++) { mkbStar(ctx, -34 + (i % 5) * 17 + (i > 4 ? 8 : 0), 14 + (i > 4 ? 11 : 0), 2.8, 1.2, 5); ctx.fill(); } ctx.restore();
    mkRoundRect(ctx, -41, 4, 82, 5, 2); ctx.fillStyle = sheet; ctx.fill(); mkbLine(ctx, 0.9);
    ctx.strokeStyle = mkbA(mkbTone(B, -0.45), 0.4); ctx.lineWidth = mkbLW(0.8); ctx.beginPath(); ctx.moveTo(-20, 12); ctx.quadraticCurveTo(-18, 22, -24, 32); ctx.moveTo(18, 12); ctx.quadraticCurveTo(22, 22, 20, 32); ctx.stroke();
    // the foot of the bed and its legs
    for (const x of [-42, 38]) { ctx.fillStyle = Wd.dark; ctx.fillRect(x, 34, 4, 6); }
    mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(-43, 31, 86, 5); }, Wd, [-43, 31, 86, 5], 0, -0.05, rand);
  },
  table(ctx, art, rand) {
    const cloth = mkbC(art, 0, "#2f6fa3"), Wd = mkbWood({ wood: "oak" }), fruit = mkbC(art, 2, "#e8833a");
    mkbShadow(ctx, 48, MKH_G, 0.32);
    // two chairs behind the table (their backs show above it)
    for (const cx of [-22, 22]) {
      for (const x of [cx - 11, cx + 8]) mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(x, -30, 3, 36); }, Wd, [x, -30, 3, 36], Math.PI / 2, -0.12, rand);
      mkbWoodFace(ctx, () => { mkRoundRect(ctx, cx - 12, -33, 24, 6, 2.5); }, Wd, [cx - 12, -33, 24, 6], 0, 0.1, rand);
      for (const x of [cx - 6, cx - 1, cx + 4]) { ctx.fillStyle = Wd.dark; ctx.fillRect(x, -27, 2, 20); }
    }
    // legs, the top, a tablecloth runner, a bowl of fruit
    for (const x of [-38, 34]) mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.moveTo(x, 10); ctx.lineTo(x + 4.5, 10); ctx.lineTo(x + 3.8, MKH_G); ctx.lineTo(x + 0.7, MKH_G); ctx.closePath(); }, Wd, [x, 10, 5, 30], Math.PI / 2, -0.05, rand);
    const top = () => { ctx.beginPath(); ctx.moveTo(-44, 6); ctx.lineTo(44, 6); ctx.lineTo(39, -8); ctx.lineTo(-39, -8); ctx.closePath(); };
    mkbWoodFace(ctx, top, Wd, [-44, -8, 88, 14], 0, 0.14, rand);
    mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(-44, 6, 88, 6); }, Wd, [-44, 6, 88, 6], 0, -0.06, rand);
    ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(14, -8); ctx.lineTo(16, 6); ctx.lineTo(16, 18); ctx.lineTo(13, 15); ctx.lineTo(10, 18); ctx.lineTo(7, 15); ctx.lineTo(4, 18); ctx.lineTo(1, 15);
    ctx.lineTo(-2, 18); ctx.lineTo(-5, 15); ctx.lineTo(-8, 18); ctx.lineTo(-11, 15); ctx.lineTo(-14, 18); ctx.lineTo(-16, 15); ctx.lineTo(-16, 6); ctx.closePath();
    ctx.fillStyle = mkbLin(ctx, 0, -8, 0, 18, [[0, mkbTone(cloth, 0.2)], [1, mkbTone(cloth, -0.15)]]); ctx.fill(); mkbLine(ctx, 0.9);
    ctx.strokeStyle = mkbA("#ffffff", 0.7); ctx.lineWidth = 0.8; ctx.setLineDash([1.6, 1.2]); ctx.beginPath(); ctx.moveTo(-12, 10); ctx.lineTo(12, 10); ctx.stroke(); ctx.setLineDash([]);
    for (const [x, y, c] of [[-5, -6, fruit], [2, -8, "#d0342c"], [6, -5, "#8cc63f"], [-1, -4, "#f2c94c"]]) { ctx.beginPath(); ctx.arc(x, y, 3.6, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, x, y, 3.6, c); ctx.fill(); mkbLine(ctx, 0.7); }
    ctx.beginPath(); ctx.moveTo(-10, -4); ctx.quadraticCurveTo(0, 6, 10, -4); ctx.closePath(); ctx.fillStyle = mkbVert(ctx, -4, 2, "#f6f0e2"); ctx.fill(); mkbLine(ctx, 0.9);
  },
  bookcase(ctx, art, rand) {
    const Wd = mkbWood({ wood: art.c && art.c[0] === "#a8743f" ? "oak" : "oak" });
    mkbShadow(ctx, 32, MKH_G, 0.32);
    mkhBox(ctx, Wd, -27, -42, 54, 82, 6, rand);
    ctx.fillStyle = mkbLin(ctx, 0, -38, 0, 36, [[0, "#3a2414"], [1, "#2a1a0e"]]); ctx.fillRect(-23, -38, 46, 74);
    const cols = ["#c8453a", "#3f6fa8", "#f2c14e", "#3d7a4f", "#8a5aa8", "#e8833a", "#f3ead6", "#2f4a5a", "#d06a8a"];
    const shelves = [-38, -18, 2, 21];
    shelves.forEach((sy, row) => {
      const yb = row < 3 ? shelves[row + 1] : 36;
      let x = -22;
      while (x < 20) {
        if (row === 1 && x > 6) { ctx.save(); ctx.translate(14, yb); mkbLathe(ctx, [[-9, 5], [0, 4]], 0.1); ctx.fillStyle = mkbCyl(ctx, -5, 5, "#c0623a"); ctx.fill(); mkbLine(ctx, 0.8); ctx.restore(); for (let k = 0; k < 5; k++) mkbLeaf(ctx, 14, yb - 9, 6, -Math.PI / 2 + (k - 2) * 0.55, "#4f9a44"); break; }
        if (row === 3 && x > 2) { ctx.fillStyle = mkbVert(ctx, yb - 9, yb, "#c9a043"); mkRoundRect(ctx, x + 2, yb - 9, 16, 9, 1.5); ctx.fill(); mkbLine(ctx, 0.7); break; }
        const bw = 3 + Math.floor(rand() * 3.5), bh = (yb - sy) - 3 - rand() * 5, col = cols[Math.floor(rand() * cols.length)];
        if (x + bw > 22) break;
        const lean = rand() < 0.12 && x > -18;
        ctx.save(); ctx.translate(x + bw / 2, yb); if (lean) ctx.rotate(-0.22);
        ctx.fillStyle = mkbCyl(ctx, -bw / 2, bw / 2, col, 0.7); ctx.fillRect(-bw / 2, -bh, bw, bh);
        ctx.fillStyle = mkbA("#ffffff", 0.45); ctx.fillRect(-bw / 2 + 0.6, -bh + 2.5, bw - 1.2, 0.9); ctx.fillRect(-bw / 2 + 0.6, -3.5, bw - 1.2, 0.9);
        ctx.restore();
        x += bw + (lean ? 2.5 : 0.25);
      }
      if (row > 0) mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(-23, sy - 1.5, 46, 3.5); }, Wd, [-23, sy - 1.5, 46, 3.5], 0, 0.05, rand);
    });
    mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(-27, 36, 54, 4); }, Wd, [-27, 36, 54, 4], 0, -0.1, rand);
  },
  floorlamp(ctx, art) {
    const S = mkbC(art, 0, "#f2d38a"), M = mkbC(art, 1, "#c9a043");
    mkbShadow(ctx, 18, MKH_G, 0.3);
    mkEllipse(ctx, 0, 37, 12, 3.6); ctx.fillStyle = mkbLin(ctx, -12, 33, 12, 41, [[0, mkbTone(M, 0.3)], [1, mkbTone(M, -0.4)]]); ctx.fill(); mkbLine(ctx, 1);
    mkhPole(ctx, 0, -22, 36, 2.6, M);
    mkEllipse(ctx, 0, 4, 2.4, 1.2); ctx.fillStyle = mkbTone(M, -0.2); ctx.fill();
    mkhShade(ctx, 0, -46, 24, 38, -20, S);
  },
  rug(ctx, art) {
    const field = mkbC(art, 0, "#a8302a"), border = mkbC(art, 1, "#1e3a5a"), motif = mkbC(art, 2, "#e8c870");
    // a flat rug on the floor, seen from the front and above: narrower at the back
    const P = (u, v) => [u * (38 + 10 * v), 6 + 30 * v];
    const quad = (u0, v0, u1, v1) => { ctx.beginPath(); const a = P(u0, v0), b = P(u1, v0), c = P(u1, v1), d = P(u0, v1); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.closePath(); };
    ctx.fillStyle = "rgba(40,25,10,0.18)"; quad(-1.02, 0.03, 1.04, 1.06); ctx.fill();
    quad(-1, 0, 1, 1); ctx.fillStyle = border; ctx.fill(); mkbLine(ctx, 1);
    quad(-0.84, 0.16, 0.84, 0.84); ctx.fillStyle = mkbLin(ctx, 0, 6, 0, 36, [[0, mkbTone(field, -0.1)], [1, mkbTone(field, 0.08)]]); ctx.fill();
    // little motifs in the border, a big diamond in the middle
    ctx.fillStyle = motif;
    for (let i = 0; i < 9; i++) { const u = -0.9 + i * 0.225; for (const v of [0.08, 0.92]) { const p = P(u, v); ctx.beginPath(); ctx.moveTo(p[0], p[1] - 1.6); ctx.lineTo(p[0] + 2.4, p[1]); ctx.lineTo(p[0], p[1] + 1.6); ctx.lineTo(p[0] - 2.4, p[1]); ctx.closePath(); ctx.fill(); } }
    const dm = (s, col) => { const t = P(0, 0.5 - 0.3 * s), r = P(0.42 * s, 0.5), b = P(0, 0.5 + 0.3 * s), l = P(-0.42 * s, 0.5); ctx.beginPath(); ctx.moveTo(...t); ctx.lineTo(...r); ctx.lineTo(...b); ctx.lineTo(...l); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
    dm(1, border); dm(0.75, motif); dm(0.45, field); dm(0.2, border);
    for (const u of [-0.62, 0.62]) { const p = P(u, 0.5); ctx.beginPath(); ctx.moveTo(p[0], p[1] - 5); ctx.lineTo(p[0] + 4, p[1]); ctx.lineTo(p[0], p[1] + 5); ctx.lineTo(p[0] - 4, p[1]); ctx.closePath(); ctx.fillStyle = motif; ctx.fill(); }
    // the fringe
    ctx.strokeStyle = "#f3ead6"; ctx.lineWidth = 0.8;
    for (let i = 0; i <= 20; i++) { const u = -1 + i * 0.1; const a = P(u, 1), b = P(u * 1.02, 1.09); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); const c = P(u, 0), d = P(u * 0.99, -0.07); ctx.beginPath(); ctx.moveTo(...c); ctx.lineTo(...d); ctx.stroke(); }
  },
  monstera(ctx, art, rand) {
    const L = mkbC(art, 0, "#3f8f4a"), pot = mkbC(art, 1, "#efe9dd");
    mkbShadow(ctx, 24, MKH_G, 0.32);
    const leaves = [[-26, -6, 15, -1.0], [24, -10, 16, 0.9], [-14, -30, 16, -0.45], [12, -36, 17, 0.35], [0, -16, 15, 0.05], [-30, -26, 12, -1.3], [30, -30, 12, 1.25]];
    ctx.strokeStyle = mkbTone(L, -0.2); ctx.lineWidth = 1.6;
    for (const [x, y] of leaves) { ctx.beginPath(); ctx.moveTo(0, 14); ctx.quadraticCurveTo(x * 0.3, (y + 14) / 2 + 4, x, y + 4); ctx.stroke(); }
    leaves.sort((a, b) => a[1] - b[1]).forEach(([x, y, s, rot], i) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.beginPath(); ctx.moveTo(0, s * 0.55); ctx.bezierCurveTo(-s * 1.25, s * 0.3, -s * 1.05, -s * 0.95, 0, -s * 0.6); ctx.bezierCurveTo(s * 1.05, -s * 0.95, s * 1.25, s * 0.3, 0, s * 0.55); ctx.closePath();
      const col = i % 2 ? L : mkbTone(L, 0.08);
      ctx.fillStyle = mkbLin(ctx, -s, -s, s, s, [[0, mkbTone(col, 0.25)], [0.6, col], [1, mkbTone(col, -0.25)]]); ctx.fill(); mkbLine(ctx, 1, "rgba(15,40,15,0.5)");
      // the famous holes and splits
      ctx.strokeStyle = mkbTone(col, -0.45); ctx.lineWidth = mkbLW(1.3);
      for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const yy = -s * 0.35 + k * s * 0.3; ctx.beginPath(); ctx.moveTo(sd * s * 0.95, yy - s * 0.05); ctx.lineTo(sd * s * 0.45, yy + s * 0.05); ctx.stroke(); }
      ctx.fillStyle = mkbTone(col, -0.45); for (const sd of [-1, 1]) { mkEllipse(ctx, sd * s * 0.28, -s * 0.15, s * 0.07, s * 0.12, sd * 0.4); ctx.fill(); }
      ctx.strokeStyle = mkbA(mkbTone(col, 0.5), 0.8); ctx.lineWidth = mkbLW(0.8); ctx.beginPath(); ctx.moveTo(0, s * 0.5); ctx.lineTo(0, -s * 0.55); ctx.stroke();
      ctx.restore();
    });
    mkbLathe(ctx, [[12, 16], [26, 15], [40, 11]], 0.12);
    ctx.fillStyle = mkbCyl(ctx, -16, 16, pot); ctx.fill(); mkbLine(ctx, 1.3);
    mkEllipse(ctx, 0, 12, 16, 3.6); ctx.fillStyle = mkbTone(pot, 0.1); ctx.fill(); mkbLine(ctx, 1);
    mkEllipse(ctx, 0, 12.5, 13, 2.6); ctx.fillStyle = "#4a3020"; ctx.fill();
    ctx.strokeStyle = mkbA(mkbTone(pot, -0.35), 0.6); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-15, 22); ctx.lineTo(15, 22); ctx.stroke();
  },
  pouf(ctx, art) {
    const M = mkbC(art, 0, "#e8833a"), S = mkbC(art, 1, "#f6e2c0");
    mkbShadow(ctx, 30, MKH_G, 0.32);
    ctx.beginPath(); ctx.moveTo(-28, 0); ctx.bezierCurveTo(-32, 18, -29, 36, -24, 38); ctx.quadraticCurveTo(0, 44, 24, 38); ctx.bezierCurveTo(29, 36, 32, 18, 28, 0); ctx.closePath();
    ctx.fillStyle = mkbCyl(ctx, -30, 30, M, 0.8); ctx.fill(); mkbLine(ctx, 1.2);
    // knitted stitches: little V's in rows
    ctx.save(); ctx.clip(); ctx.strokeStyle = mkbA(S, 0.55); ctx.lineWidth = 0.8;
    for (let y = 3; y < 42; y += 4) for (let x = -30; x < 30; x += 4.5) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 2.2, y + 2.4); ctx.lineTo(x + 4.4, y); ctx.stroke(); }
    ctx.restore();
    mkEllipse(ctx, 0, 0, 28, 9); ctx.fillStyle = mkbLin(ctx, -28, -9, 28, 9, [[0, mkbTone(M, 0.32)], [1, mkbTone(M, -0.05)]]); ctx.fill(); mkbLine(ctx, 1.2);
    ctx.strokeStyle = mkbA(S, 0.7); ctx.lineWidth = 0.9;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 26, Math.sin(a) * 8); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 0, 0, 3, S); ctx.fill(); mkbLine(ctx, 0.8);
  },
  petbed(ctx, art) {
    const R = mkbC(art, 0, "#c8556a"), C = mkbC(art, 1, "#fbe6d8");
    mkbShadow(ctx, 44, MKH_G, 0.3);
    mkEllipse(ctx, 0, 20, 42, 15); ctx.fillStyle = mkbLin(ctx, 0, 5, 0, 35, [[0, mkbTone(R, 0.25)], [1, mkbTone(R, -0.15)]]); ctx.fill(); mkbLine(ctx, 1.2);
    mkEllipse(ctx, 0, 23, 32, 10); ctx.fillStyle = mkbLin(ctx, 0, 13, 0, 33, [[0, mkbTone(C, -0.15)], [1, C]]); ctx.fill(); mkbLine(ctx, 0.9);
    ctx.fillStyle = mkbA(mkbTone(C, -0.3), 0.5); for (const [x, y] of [[-14, 21], [12, 25], [0, 19], [-4, 28]]) { mkEllipse(ctx, x, y, 1.6, 1.1); ctx.fill(); }
    // the front wall of the bed
    ctx.beginPath(); ctx.moveTo(-42, 21); ctx.bezierCurveTo(-42, 34, -30, 39, 0, 39); ctx.bezierCurveTo(30, 39, 42, 34, 42, 21);
    ctx.bezierCurveTo(38, 27, 22, 33, 0, 33); ctx.bezierCurveTo(-22, 33, -38, 27, -42, 21); ctx.closePath();
    ctx.fillStyle = mkbLin(ctx, 0, 21, 0, 39, [[0, mkbTone(R, 0.18)], [1, mkbTone(R, -0.3)]]); ctx.fill(); mkbLine(ctx, 1.2);
    ctx.fillStyle = mkbA("#ffffff", 0.85); // a paw print
    mkEllipse(ctx, 0, 36, 3, 2.2); ctx.fill(); for (const [x, y] of [[-3.8, 33.2], [-1.3, 32.2], [1.3, 32.2], [3.8, 33.2]]) { mkEllipse(ctx, x, y, 1.1, 1.1); ctx.fill(); }
  },
  cattree(ctx, art) {
    const carpet = mkbC(art, 0, "#e6dccb"), sisal = mkbC(art, 1, "#d8bf8a"), toy = mkbC(art, 2, "#f28ab0");
    mkbShadow(ctx, 36, MKH_G, 0.32);
    const post = (x, y0, y1) => { ctx.fillStyle = mkbCyl(ctx, x - 4, x + 4, sisal); ctx.fillRect(x - 4, y0, 8, y1 - y0); ctx.strokeStyle = mkbA(mkbTone(sisal, -0.4), 0.6); ctx.lineWidth = 0.6; for (let y = y0 + 1; y < y1; y += 1.6) { ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y + 0.6); ctx.stroke(); } ctx.strokeStyle = "rgba(40,25,10,0.45)"; ctx.lineWidth = mkbLW(1); ctx.strokeRect(x - 4, y0, 8, y1 - y0); };
    const pad = (x, y, w) => { mkRoundRect(ctx, x, y - 4, w, 4, 2); ctx.fillStyle = mkbTone(carpet, 0.12); ctx.fill(); mkbLine(ctx, 0.9); mkRoundRect(ctx, x, y, w, 6, 2); ctx.fillStyle = mkbVert(ctx, y, y + 6, mkbTone(carpet, -0.06)); ctx.fill(); mkbLine(ctx, 1); };
    post(-16, -10, 34); post(14, -36, 34);
    // the cubby house at the bottom
    mkRoundRect(ctx, 2, 10, 30, 24, 3); ctx.fillStyle = mkbVert(ctx, 10, 34, carpet); ctx.fill(); mkbLine(ctx, 1.1);
    mkEllipse(ctx, 17, 23, 7.5, 7.5); ctx.fillStyle = "#3a2a20"; ctx.fill(); mkbLine(ctx, 0.8);
    pad(-34, 34, 68); // the base
    pad(-34, -10, 34); pad(-2, -36, 34);
    pad(0, 7, 34);
    // a pom-pom toy on a string
    ctx.strokeStyle = "#8a7a6a"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(-30, -4); ctx.quadraticCurveTo(-32, 4, -29, 10); ctx.stroke();
    ctx.beginPath(); ctx.arc(-29, 12, 3.6, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, -29, 12, 3.6, toy); ctx.fill(); mkbLine(ctx, 0.7);
  },
  fishtank(ctx, art, rand) {
    const Wd = mkbWood({ wood: "walnut" }), water = mkbC(art, 1, "#3fb0d0");
    mkbShadow(ctx, 38, MKH_G, 0.32);
    mkhBox(ctx, Wd, -34, 14, 68, 26, 0, rand);
    for (const x of [-32, 1]) { ctx.strokeStyle = mkbA(Wd.dark, 0.9); ctx.lineWidth = mkbLW(1); ctx.strokeRect(x + 2, 17, 29, 20); mkbKnob(ctx, x === -32 ? x + 27 : x + 4, 27, 1.6, "brass"); }
    // the glass tank with water
    const x = -32, y = -26, w = 64, h = 40;
    ctx.fillStyle = mkbLin(ctx, 0, y, 0, y + h, [[0, mkbTone(water, 0.45)], [0.25, mkbTone(water, 0.15)], [1, mkbTone(water, -0.35)]]); ctx.fillRect(x, y + 3, w, h - 3);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y + 3, w, h - 3); ctx.clip();
    // light rays, plants, a rock, gravel
    ctx.fillStyle = "rgba(255,255,255,0.12)"; for (const k of [-20, 2, 20]) { ctx.beginPath(); ctx.moveTo(k, y); ctx.lineTo(k + 6, y); ctx.lineTo(k - 2, y + h); ctx.lineTo(k - 10, y + h); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = "#3f9a44"; ctx.lineWidth = 2.2;
    for (const [px, ph] of [[-24, 26], [-19, 20], [22, 30], [26, 22], [-4, 14]]) { ctx.beginPath(); ctx.moveTo(px, y + h - 4); for (let k = 1; k <= 6; k++) ctx.lineTo(px + Math.sin(k * 1.3 + px) * 2.2, y + h - 4 - ph * k / 6); ctx.stroke(); }
    mkEllipse(ctx, 10, y + h - 6, 7, 4.5); ctx.fillStyle = mkbBall(ctx, 10, y + h - 7, 7, "#8a8a92"); ctx.fill();
    for (let i = 0; i < 40; i++) { ctx.fillStyle = ["#e8d2a0", "#c9a06a", "#f3ead6", "#d97a5a"][i % 4]; mkEllipse(ctx, x + rand() * w, y + h - 1 - rand() * 4, 1.2, 0.9); ctx.fill(); }
    // fish
    const fish = (fx, fy, s, col, left) => { ctx.save(); ctx.translate(fx, fy); if (left) ctx.scale(-1, 1); mkEllipse(ctx, 0, 0, s, s * 0.55); ctx.fillStyle = mkbBall(ctx, 0, 0, s, col); ctx.fill(); ctx.beginPath(); ctx.moveTo(-s * 0.8, 0); ctx.lineTo(-s * 1.5, -s * 0.5); ctx.lineTo(-s * 1.5, s * 0.5); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#ffffff"; mkEllipse(ctx, s * 0.5, -s * 0.1, s * 0.18, s * 0.18); ctx.fill(); ctx.fillStyle = "#101010"; mkEllipse(ctx, s * 0.55, -s * 0.1, s * 0.09, s * 0.09); ctx.fill(); ctx.restore(); };
    fish(-8, -10, 5, "#f28a2a", false); fish(14, -2, 4, "#f2c94c", true); fish(-16, 4, 3.6, "#e84a6a", false); fish(4, -16, 3.2, "#5ab0f2", true);
    ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 0.6; for (const [bx, by, r] of [[18, -12, 1.4], [20, -18, 1], [17, -22, 0.8]]) { ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle = mkbA("#ffffff", 0.45); ctx.fillRect(x, y + 3, w, 1.5);
    ctx.strokeStyle = "rgba(200,240,255,0.9)"; ctx.lineWidth = mkbLW(1.2); ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.beginPath(); ctx.moveTo(x + 4, y + 4); ctx.lineTo(x + 14, y + 4); ctx.lineTo(x + 4, y + 22); ctx.closePath(); ctx.fill();
    mkRoundRect(ctx, x - 2, y - 4, w + 4, 5, 1.5); ctx.fillStyle = mkbVert(ctx, y - 4, y + 1, "#2a2a2e"); ctx.fill(); mkbLine(ctx, 0.9);
  },
  birdcage(ctx, art, rand) {
    const M = mkbC(art, 0, "#d9b44a"), leaf = mkbC(art, 1, "#4f9a4a");
    mkbShadow(ctx, 20, MKH_G, 0.3);
    // the stand
    mkEllipse(ctx, 0, 37, 14, 4); ctx.fillStyle = mkbLin(ctx, -14, 33, 14, 41, [[0, mkbTone(M, 0.3)], [1, mkbTone(M, -0.4)]]); ctx.fill(); mkbLine(ctx, 1);
    mkhPole(ctx, 0, 8, 36, 3, M);
    // the dome cage
    const cy = -20, R = 22, y1 = 6;
    mkEllipse(ctx, 0, y1, R + 2, 4); ctx.fillStyle = mkbLin(ctx, -R, y1 - 4, R, y1 + 4, [[0, mkbTone(M, 0.3)], [1, mkbTone(M, -0.35)]]); ctx.fill(); mkbLine(ctx, 1);
    // a perch, a swing, a little cup, and ivy growing on it
    ctx.strokeStyle = "#8a5a32"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-16, -4); ctx.lineTo(16, -4); ctx.stroke();
    ctx.strokeStyle = M; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(-6, cy - 14); ctx.lineTo(-6, -14); ctx.moveTo(6, cy - 14); ctx.lineTo(6, -14); ctx.stroke();
    ctx.strokeStyle = "#8a5a32"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-7, -14); ctx.lineTo(7, -14); ctx.stroke();
    mkRoundRect(ctx, 12, -2, 7, 5, 1.5); ctx.fillStyle = "#3f7fb8"; ctx.fill();
    ctx.strokeStyle = M; ctx.lineWidth = mkbLW(1.1);
    for (let k = -4; k <= 4; k++) { const u = k / 4.4; ctx.beginPath(); ctx.moveTo(u * R, y1); ctx.lineTo(u * R, cy); ctx.quadraticCurveTo(u * R, cy - R * Math.sqrt(1 - u * u) * 1.1, 0, cy - R * 1.05); ctx.stroke(); }
    for (const y of [cy, -6]) { ctx.beginPath(); ctx.ellipse(0, y, R, 3, 0, 0, Math.PI); ctx.lineWidth = mkbLW(1.6); ctx.stroke(); }
    ctx.lineWidth = mkbLW(1.1);
    for (let i = 0; i < 12; i++) { const a = -Math.PI * 0.95 + i * 0.16; mkbLeaf(ctx, Math.cos(a) * R * 1.02, cy + Math.sin(a) * R * 1.02 * 1.05, 5 + rand() * 2, a + (rand() - 0.5), i % 2 ? leaf : mkbTone(leaf, 0.15), "rgba(20,40,10,0.4)"); }
    ctx.beginPath(); ctx.arc(0, cy - R * 1.05 - 3, 3, 0, Math.PI * 2); ctx.strokeStyle = M; ctx.lineWidth = 1.4; ctx.stroke();
  },
  toybox(ctx, art, rand) {
    const P = mkbC(art, 0, "#c8453a"), A = mkbC(art, 1, "#f2c14e"), Wd = mkbWood({ wood: "painted", c: [P] });
    mkbShadow(ctx, 36, MKH_G, 0.32);
    // the open lid at the back
    mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.moveTo(-30, 6); ctx.lineTo(30, 6); ctx.lineTo(27, -16); ctx.lineTo(-27, -16); ctx.closePath(); }, Wd, [-30, -16, 60, 22], 0, -0.2, rand);
    // toys peeking out: a ball, a teddy, a block, a little car
    ctx.beginPath(); ctx.arc(-14, 3, 9, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, -14, 3, 9, "#3f7fd0"); ctx.fill(); mkbLine(ctx, 1);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(-14, 3, 9, -2.2, -0.8); ctx.stroke(); ctx.beginPath(); ctx.arc(-14, 3, 5, 0.4, 2.2); ctx.stroke();
    for (const ex of [-6, 6]) { ctx.beginPath(); ctx.arc(8 + ex, -8, 4, 0, Math.PI * 2); ctx.fillStyle = "#a8743f"; ctx.fill(); mkbLine(ctx, 0.8); }
    ctx.beginPath(); ctx.arc(8, 0, 10, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 8, 0, 10, "#c48a4f"); ctx.fill(); mkbLine(ctx, 1);
    mkEllipse(ctx, 8, 3, 4.5, 3.4); ctx.fillStyle = "#ecd2a8"; ctx.fill();
    ctx.fillStyle = "#2a1a10"; for (const ex of [-3.5, 3.5]) { mkEllipse(ctx, 8 + ex, -2, 1.3, 1.5); ctx.fill(); } mkEllipse(ctx, 8, 2, 1.4, 1); ctx.fill();
    ctx.save(); ctx.translate(24, 0); ctx.rotate(0.25); mkRoundRect(ctx, -6, -6, 12, 12, 1.5); ctx.fillStyle = mkbVert(ctx, -6, 6, A); ctx.fill(); mkbLine(ctx, 0.9); mkbText(ctx, "A", 0, 0.5, 8, "#3a5aa8", "bold"); ctx.restore();
    // the chest
    mkbWoodFace(ctx, () => { mkRoundRect(ctx, -32, 6, 64, 34, 3); }, Wd, [-32, 6, 64, 34], 0, 0, rand);
    ctx.strokeStyle = mkbA(mkbTone(P, -0.4), 0.7); ctx.lineWidth = mkbLW(1); ctx.strokeRect(-27, 11, 54, 24);
    ctx.fillStyle = A; for (const [x, y, s] of [[-17, 19, 4], [0, 25, 5], [17, 18, 4], [-8, 30, 2.6], [10, 31, 2.6]]) { mkbStar(ctx, x, y, s, s * 0.45, 5); ctx.fill(); }
    for (const x of [-32, 28]) { ctx.fillStyle = "#c9a043"; mkRoundRect(ctx, x, 8, 4, 4, 1); ctx.fill(); mkRoundRect(ctx, x, 34, 4, 4, 1); ctx.fill(); }
  },
};

// The hands of a clock at the game's time (or a fixed one for a card picture).
function mkhHands(ctx, cx, cy, r, hour) {
  const h = hour % 12, m = (hour * 60) % 60;
  const hand = (a, len, w, col) => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(-w / 2, len * 0.15); ctx.lineTo(0, -len); ctx.lineTo(w / 2, len * 0.15); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); };
  hand(h / 12 * Math.PI * 2, r * 0.55, r * 0.12, "#2a2018");
  hand(m / 60 * Math.PI * 2, r * 0.82, r * 0.08, "#2a2018");
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.07, 0, Math.PI * 2); ctx.fillStyle = "#c0302a"; ctx.fill();
}
// A candle flame with a soft glow.
function mkhFlame(ctx, x, y, s) {
  const g = ctx.createRadialGradient(x, y - s * 0.5, 0, x, y - s * 0.5, s * 3.2);
  g.addColorStop(0, "rgba(255,210,120,0.55)"); g.addColorStop(1, "rgba(255,210,120,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - s * 0.5, s * 3.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x, y - s * 2.2); ctx.quadraticCurveTo(x + s, y - s * 0.4, x, y + s * 0.4); ctx.quadraticCurveTo(x - s, y - s * 0.4, x, y - s * 2.2);
  ctx.fillStyle = mkbLin(ctx, 0, y - s * 2.2, 0, y + s * 0.4, [[0, "#fff3b0"], [0.5, "#ffc23a"], [1, "#f07a1a"]]); ctx.fill();
  mkEllipse(ctx, x, y - s * 0.2, s * 0.3, s * 0.55); ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.fill();
}
// A lamp shade (a cone of cloth), lit from inside: top center (x, y0) with width w0, bottom at y1 with width w1.
function mkhShade(ctx, x, y0, w0, w1, y1, hex) {
  const g = ctx.createRadialGradient(x, y1, 0, x, y1, w1 * 0.7);
  g.addColorStop(0, "rgba(255,230,160,0.55)"); g.addColorStop(1, "rgba(255,230,160,0)");
  ctx.fillStyle = g; mkEllipse(ctx, x, y1 + 2, w1 * 0.7, w1 * 0.3); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - w0 / 2, y0); ctx.lineTo(x + w0 / 2, y0); ctx.lineTo(x + w1 / 2, y1); ctx.quadraticCurveTo(x, y1 + 3, x - w1 / 2, y1); ctx.closePath();
  ctx.fillStyle = mkbLin(ctx, x - w1 / 2, 0, x + w1 / 2, 0, [[0, mkbTone(hex, -0.2)], [0.35, mkbTone(hex, 0.3)], [0.6, hex], [1, mkbTone(hex, -0.3)]]); ctx.fill(); mkbLine(ctx, 1.2);
  ctx.fillStyle = mkbLin(ctx, 0, y0, 0, y1, [[0, "rgba(255,255,255,0)"], [1, "rgba(255,240,190,0.45)"]]); ctx.fill();
  ctx.strokeStyle = mkbA(mkbTone(hex, -0.3), 0.35); ctx.lineWidth = mkbLW(0.6);
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(x + k * w0 / 8, y0); ctx.lineTo(x + k * w1 / 8, y1); ctx.stroke(); }
  mkEllipse(ctx, x, y1, w1 / 2, 2.4); ctx.fillStyle = "rgba(255,244,200,0.9)"; ctx.fill();
}
// Curtains on a rod (lace = see-through white). art.room: no window behind them (the room has its own window).
function mkhCurtains(ctx, art, lace) {
  const C = mkbC(art, 0, lace ? "#fbf8f1" : "#c8453a"), D = mkbC(art, 1, lace ? "#e6dccb" : "#f6d58a");
  if (!art.room) { // (the card: a little window behind)
    ctx.fillStyle = "#f3ead6"; ctx.fillRect(-30, -36, 60, 72);
    ctx.fillStyle = mkbLin(ctx, 0, -32, 0, 32, [[0, "#7fc0ea"], [1, "#dff2fb"]]); ctx.fillRect(-26, -32, 52, 64);
    ctx.fillStyle = "#f3ead6"; ctx.fillRect(-1.5, -32, 3, 64); ctx.fillRect(-26, -2, 52, 3);
    ctx.strokeStyle = "rgba(60,40,20,0.4)"; ctx.lineWidth = mkbLW(1); ctx.strokeRect(-30, -36, 60, 72);
  }
  for (const s of [-1, 1]) {
    ctx.save(); ctx.scale(s, 1);
    // one panel: wide at the top, tied in at the middle, flaring at the bottom
    const path = () => {
      ctx.beginPath(); ctx.moveTo(-47, -40);
      if (lace) { ctx.lineTo(-14, -40); ctx.quadraticCurveTo(-20, -6, -26, 8); ctx.quadraticCurveTo(-22, 26, -18, 44); }
      else { ctx.lineTo(-16, -40); ctx.quadraticCurveTo(-24, -10, -33, 8); ctx.quadraticCurveTo(-26, 26, -22, 44); }
      ctx.lineTo(-47, 44); ctx.closePath();
    };
    path();
    ctx.fillStyle = lace ? mkbA(C, 0.78) : mkbLin(ctx, -47, 0, -16, 0, [[0, mkbTone(C, -0.25)], [0.5, mkbTone(C, 0.12)], [1, mkbTone(C, -0.1)]]); ctx.fill();
    ctx.save(); path(); ctx.clip();
    ctx.strokeStyle = lace ? mkbA(D, 0.9) : mkbA(mkbTone(C, -0.35), 0.5); ctx.lineWidth = lace ? 0.7 : 1.4;
    for (let k = 0; k < 6; k++) { const x = -44 + k * 5.5; ctx.beginPath(); ctx.moveTo(x, -40); ctx.quadraticCurveTo(x + k * 1.2, 8, x + 2, 44); ctx.stroke(); }
    if (lace) { ctx.strokeStyle = mkbA(D, 0.95); ctx.lineWidth = 0.6; for (let y = -30; y < 40; y += 10) for (let x = -44; x < -14; x += 8) { ctx.beginPath(); ctx.arc(x + (y % 20 ? 4 : 0), y, 2.2, 0, Math.PI * 2); ctx.stroke(); } }
    else { ctx.fillStyle = mkbA(D, 0.9); for (let y = -34; y < 44; y += 9) for (let x = -44; x < -14; x += 8) { mkbRosette(ctx, x + (y % 18 ? 4 : 0), y, 1.8, 5, D, D, mkbTone(C, -0.2)); } }
    ctx.restore();
    path(); ctx.strokeStyle = lace ? mkbA(D, 0.9) : "rgba(40,15,10,0.45)"; ctx.lineWidth = mkbLW(1.1); ctx.stroke();
    if (lace) { ctx.fillStyle = mkbA(C, 0.9); for (let x = -46; x < -18; x += 4) { ctx.beginPath(); ctx.arc(x + 2, 44, 2, 0, Math.PI); ctx.fill(); } }
    // the tie-back
    mkRoundRect(ctx, lace ? -30 : -37, 5, lace ? 9 : 10, 5, 2); ctx.fillStyle = lace ? "#c9a043" : D; ctx.fill(); mkbLine(ctx, 0.8);
    ctx.restore();
  }
  // the rod and its knobs
  mkRoundRect(ctx, -50, -44, 100, 4, 2); ctx.fillStyle = mkbVert(ctx, -44, -40, "#b8903a"); ctx.fill(); mkbLine(ctx, 0.8);
  for (const x of [-50, 50]) { ctx.beginPath(); ctx.arc(x, -42, 3.4, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, x, -42, 3.4, "#c9a043"); ctx.fill(); mkbLine(ctx, 0.8); }
}

if (typeof MK_ART !== "undefined" && typeof mkbKind === "function") {
  MK_ART.home = mkbKind(function (ctx, art, rand) {
    const draw = MKH_DRAW[art.type];
    if (draw) draw(ctx, art, rand);
    else { mkRoundRect(ctx, -30, -20, 60, 50, 6); ctx.fillStyle = mkbVert(ctx, -20, 30, "#c8955a"); ctx.fill(); mkbLine(ctx, 1.3); }
  });
}

// Two things that come with the house (they aren't items): the dresser under the window and the pets' bowls.
MKH_DRAW.dresser = function (ctx, art, rand) {
  const Wd = mkbWood({ wood: art.wood || "oak", c: art.c });
  mkbShadow(ctx, 50, MKH_G, 0.3);
  for (const x of [-44, 40]) { ctx.fillStyle = Wd.dark; ctx.fillRect(x, 34, 4, 6); }
  mkhBox(ctx, Wd, -47, 13, 94, 22, 8, rand);
  for (let r = 0; r < 2; r++) for (let q = 0; q < 2; q++) {
    const x = -43 + q * 44, y = 15 + r * 9.5;
    ctx.strokeStyle = mkbA(mkbTone(Wd.dark, -0.3), 0.75); ctx.lineWidth = mkbLW(0.9); ctx.strokeRect(x, y, 42, 8.5);
    ctx.fillStyle = mkbA("#ffffff", 0.12); ctx.fillRect(x + 0.6, y + 0.6, 41, 1.2);
    mkbKnob(ctx, x + 21, y + 4.3, 1.5, "brass");
  }
};
MKH_DRAW.bowls = function (ctx) {
  mkbShadow(ctx, 40, MKH_G - 2, 0.25);
  mkEllipse(ctx, 0, 30, 44, 10); ctx.fillStyle = "#c8d8e0"; ctx.fill(); mkbLine(ctx, 1);   // a little mat
  for (const [x, col, inside] of [[-20, "#d0453a", "food"], [20, "#3f7fb8", "water"]]) {
    ctx.beginPath(); ctx.moveTo(x - 17, 18); ctx.lineTo(x + 17, 18); ctx.lineTo(x + 13, 34); ctx.quadraticCurveTo(x, 37, x - 13, 34); ctx.closePath();
    ctx.fillStyle = mkbCyl(ctx, x - 17, x + 17, col); ctx.fill(); mkbLine(ctx, 1.1);
    mkEllipse(ctx, x, 18, 17, 5); ctx.fillStyle = mkbTone(col, 0.2); ctx.fill(); mkbLine(ctx, 1);
    mkEllipse(ctx, x, 18.5, 13.5, 3.6);
    if (inside === "food") { ctx.fillStyle = "#a8743f"; ctx.fill(); ctx.fillStyle = "#7a4c22"; for (let k = 0; k < 9; k++) { mkEllipse(ctx, x - 10 + (k * 7) % 20, 17 + (k % 3), 1.8, 1.2); ctx.fill(); } }
    else { ctx.fillStyle = "#9fd8f0"; ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.7)"; mkEllipse(ctx, x - 4, 17.5, 4, 1); ctx.fill(); }
  }
  mkhPawPrint(ctx, -20, 27, 2.4); mkhPawPrint(ctx, 20, 27, 2.4);
};
function mkhPawPrint(ctx, x, y, s) {
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  mkEllipse(ctx, x, y + s * 0.4, s, s * 0.75); ctx.fill();
  for (const [a, b] of [[-1.2, -0.6], [-0.4, -1], [0.4, -1], [1.2, -0.6]]) { mkEllipse(ctx, x + a * s, y + b * s, s * 0.36, s * 0.36); ctx.fill(); }
}

// ════════════════════════════════════ 3. MY HOUSE ════════════════════════════════════

// How many places of each kind the biggest house has (2026-12-25a: houses have rooms, a small one uses only the first
// ones: market-rooms.js mkHousePlaces).
const MK_HOME_SPOTS = { wall: 12, window: 3, top: 3, floor: 21 };
const MK_HOME_FULL = 16; // (this many filled places = as cozy as it gets, in any house)

// My house in the save (made the first time).
function mkHomeSave() {
  const s = mkSave();
  if (!s.home || typeof s.home !== "object" || Array.isArray(s.home)) s.home = {};
  for (const [kind, n] of Object.entries(MK_HOME_SPOTS)) {
    if (!Array.isArray(s.home[kind])) s.home[kind] = [];
    while (s.home[kind].length < n) s.home[kind].push(null);
  }
  return s.home;
}
// Does this thing go in this kind of place?
function mkHomeFits(it, kind) { return Boolean(it && it.home && it.home === kind); }

// The room, in "room units": a wide one (phone held sideways) and a tall one (phone upright). Same places in both.
//   b = the walls' thickness (their tops, seen from above), wallBot = where the back wall meets the floor.
//   wall: [x, y, biggest size]; top: [x] on the dresser; floor: [x, y of the floor under it, biggest size].
const MK_HOME_LAYOUTS = {
  wide: { W: 1000, H: 690, b: 24, wallBot: 250,
    win: { x: 500, y: 52, w: 190, h: 162 },
    dresser: { x: 500, base: 322, size: 235 },
    wall: [[135, 138, 130], [295, 138, 130], [705, 138, 130], [865, 138, 130]],
    top: [[436], [500], [564]], topSize: 76,
    floor: [[120, 352, 180], [290, 362, 205], [710, 362, 205], [880, 352, 180], [500, 512, 270], [168, 572, 200], [832, 572, 200], [330, 658, 165]],
    bowls: [720, 652, 92], door: [500, 132], me: [592, 660] },
  tall: { W: 620, H: 1100, b: 24, wallBot: 272,
    win: { x: 310, y: 56, w: 150, h: 162 },
    dresser: { x: 310, base: 352, size: 192 },
    wall: [[120, 92, 108], [120, 204, 108], [500, 92, 108], [500, 204, 108]],
    top: [[262], [310], [358]], topSize: 62,
    floor: [[98, 400, 172], [522, 400, 172], [168, 580, 225], [452, 580, 225], [310, 745, 262], [110, 905, 190], [510, 905, 190], [142, 1066, 152]],
    bowls: [500, 1062, 90], door: [310, 124], me: [398, 1070] },
};

// Each country's house: the walls, the floor, the window and its colors.
const MK_HOME_STYLE = {
  il: { wall: "stone", floor: "balatot", frame: "#3e7896", border: "#5c4a3a", base: "#c9b48e", window: "arch", shutters: "#4f8a76", dresser: "oak",
    tiles: ["#e3d3b4", "#9a4f3a", "#3f6f6a", "#c9ae84"], out: "jerusalem" },
  mx: { wall: "plaster", plaster: "#f2a868", floor: "barro", frame: "#2f63b5", border: "#6a3a2a", base: "#2f63b5", window: "square", flowers: true, dresser: "painted", dresserC: ["#2fa37a"],
    band: ["#2f63b5", "#f2b632", "#ffffff"], out: "mexico" },
  us: { wall: "paper", paper: "#cddbc4", floor: "planks", wood: "#9a6a42", frame: "#f6f3ec", border: "#4a3a30", base: "#f3efe6", window: "sash", dresser: "walnut", out: "seattle" },
  de: { wall: "altbau", plaster: "#f1ece2", floor: "chevron", wood: "#d6aa72", frame: "#fbf8f1", border: "#55504a", base: "#fbf8f1", window: "tall", dresser: "birch", out: "berlin" },
};
function mkHomeStyle() { return MK_HOME_STYLE[mk.country] || MK_HOME_STYLE.il; }

// Where the room goes on the screen: the layout that fits best, its scale k (room units → canvas pixels) and offset.
function mkHomeView() {
  const dpr = (mk.cam && mk.cam.dpr) || 1, Wc = mkCanvas.width, Hc = mkCanvas.height;
  const top = 54 * dpr, pad = 6 * dpr;                // (the top bar's buttons cover the top ~50 px)
  const aw = Math.max(50, Wc - pad * 2);
  let ah = Math.max(50, Hc - top - pad);
  const L = aw / ah >= 0.95 ? MK_HOME_LAYOUTS.wide : MK_HOME_LAYOUTS.tall;
  let k = Math.min(aw / L.W, ah / L.H);
  // (no room beside it for the buttons at the bottom? then leave a strip for them under the room)
  if ((aw - L.W * k) / 2 < 150 * dpr) { ah = Math.max(50, ah - 50 * dpr); k = Math.min(aw / L.W, ah / L.H); }
  return { L, k, dpr, Wc, Hc, ox: Math.round((Wc - L.W * k) / 2), oy: Math.round(top + (ah - L.H * k) / 2) };
}

// Everything in the room right now: where each placed thing (and each empty place) is, in room units.
function mkHomeScene(L) {
  const h = mkHomeSave(), list = [];
  const box = (it, size, x, base) => { const T = MK_HOME_TYPE[it.art.type] || {}; const b = T.box || [40, -30]; return [x - b[0] * size / 100, base + (b[1] - MKH_G) * size / 100, x + b[0] * size / 100, base + 4]; };
  L.wall.forEach(([x, y, cap], i) => {
    const it = mkItem(h.wall[i]); const size = it ? Math.min(cap, (MK_HOME_TYPE[it.art && it.art.type] || {}).size || cap) : cap;
    list.push({ kind: "wall", i, it, x, y, size, cap, rect: [x - cap * 0.42, y - cap * 0.45, x + cap * 0.42, y + cap * 0.45] });
  });
  const w = L.win, winIt = mkItem(h.window[0]);
  list.push({ kind: "window", i: 0, it: winIt, x: w.x, y: w.y + w.h / 2, rect: [w.x - w.w / 2 - 14, w.y - 10, w.x + w.w / 2 + 14, w.y + w.h + 8] });
  const D = L.dresser, topBase = D.base - D.size * 0.29;
  L.top.forEach(([x], i) => {
    const it = mkItem(h.top[i]); const size = it ? Math.min(L.topSize * 1.15, (MK_HOME_TYPE[it.art && it.art.type] || {}).size || L.topSize) : L.topSize;
    list.push({ kind: "top", i, it, x, base: topBase, size, cap: L.topSize, rect: [x - L.topSize * 0.42, topBase - L.topSize * 0.95, x + L.topSize * 0.42, topBase + 10] });
  });
  L.floor.forEach(([x, base, cap], i) => {
    const it = mkItem(h.floor[i]);
    const T = it && MK_HOME_TYPE[it.art && it.art.type];
    const size = it ? Math.min(cap, (T && T.size) || cap) : cap;
    list.push({ kind: "floor", i, it, x, base, size, cap, under: Boolean(T && T.under),
      rect: it && it.art ? box(it, size, x, base) : [x - cap * 0.34, base - cap * 0.4, x + cap * 0.34, base + 12] });
  });
  return list;
}

// ---------- Going in and out ----------

function mkOpenHome() {
  const panel = document.getElementById("mk-panel");
  if (panel) panel.hidden = true;
  mk.busy = false;
  mk.me.path = []; mk.me.then = null;
  mk.home = { t: 0, pets: new Map(), bed: null };
  try { playSound("swish", 0.7); } catch {}
  if (typeof mkShowPlace === "function") { try { mkShowPlace(); } catch (error) { reportProblem(error, "home place"); } }
  const h = mkHomeSave(), s = mkSave();
  const empty = !Object.keys(MK_HOME_SPOTS).some((kind) => h[kind].some((id) => id && mkItem(id)));
  if (empty) {
    const names = mkHomeShops().slice(0, 4).map((x) => x.names);
    if (names.length) mkHint(`Your home is empty! Buy things for it at: ${names.map((n) => n[0]).join(", ")}`, `הַבַּיִת רֵיק! קוֹנִים לוֹ דְּבָרִים אֵצֶל: ${names.map((n) => n[1]).join(", ")}`);
  }
  // A cozy home makes the pets who live in it happier (once a day).
  const cozy = mkHomeCozy(), home = mkHomePets();
  if (home.length && cozy >= 2 && typeof mkDay === "function" && h.day !== mkDay()) {
    h.day = mkDay();
    for (const pet of home) pet.love = Math.min(10, (pet.love || 0) + cozy * 0.2);
    showToast("🐾 Your pets love their cozy home!", "🐾 הַחַיּוֹת אוֹהֲבוֹת אֶת הַבַּיִת הַנָּעִים!");
  }
  void s;
  mkStore();
}
function mkLeaveHome() {
  const panel = document.getElementById("mk-panel");
  if (panel) panel.hidden = true;
  mk.busy = false;
  mk.home = null;
  try { playSound("swish", 0.5); } catch {}
  if (typeof mkShowPlace === "function" && mk.zone) { try { mkShowPlace(); } catch (error) { reportProblem(error, "home leave"); } }
}
function mkHomePlaceName() {
  const lang = mkLang(), g = mkGlossLang();
  const names = { he: "הַבַּיִת שֶׁלִּי", en: "My home", es: "Mi casa", de: "Mein Zuhause" };
  return [names[lang] || names.en, g === "he" ? names.he : names.en];
}

// My pets: who lives at home, who walks with me (market-life.js; a simple fallback if it isn't there).
function mkHomePets() { return typeof mkPetsAtHome === "function" ? mkPetsAtHome() : mkSave().pets.filter((p) => p.home); }
function mkHomeWalkers() { return typeof mkPetsWithMe === "function" ? mkPetsWithMe() : mkSave().pets.filter((p) => !p.home); }

// How cozy my home is: 0–5 hearts (full places, and a pet bed when pets live here).
function mkHomeCozy() {
  const h = mkHomeSave();
  let filled = 0;
  for (const kind of Object.keys(MK_HOME_SPOTS)) for (let i = 0; i < MK_HOME_SPOTS[kind]; i++) { if (h[kind][i] && mkItem(h[kind][i])) filled++; }
  let score = Math.min(1, filled / MK_HOME_FULL) * 4.4;
  if (h.floor.some((id) => id === "home-petbed")) score += 0.6;
  return Math.max(0, Math.min(5, Math.round(score)));
}

// The traders (in this country) who sell things for a home, the ones with the most first.
//   names = [the English line's name, the Hebrew line's name] (the stall's name in the language you learn).
function mkHomeShops() {
  const count = {};
  for (const it of mkItems()) if (it.cat === "home" && it.home) for (const id of it.sold || []) count[id] = (count[id] || 0) + 1;
  const out = [];
  for (const id of Object.keys(count)) {
    const p = typeof mkPersonById === "function" ? mkPersonById(id) : null;
    if (!p) continue;
    const st = p.stall || p.name;
    const he = mkLang() === "he";
    const hebrewOk = /[א-ת]/.test(st[1] || "");
    out.push({ id, p, n: count[id], zone: typeof mkWhereIs === "function" ? mkWhereIs(id) : null, names: [he ? st[1] : st[0], he ? st[0] : (hebrewOk ? st[1] : st[0])] });
  }
  return out.sort((a, b) => b.n - a.n);
}

// ---------- Putting things in and taking them out ----------

function mkHomePlace(kind, i, id) {
  const h = mkHomeSave(), it = mkItem(id);
  if (!it || !mkHomeFits(it, kind) || mkCount(id) < 1 || !h[kind] || i < 0 || i >= h[kind].length) return false;
  const old = h[kind][i];
  // the old thing goes back into the bag: is there room? (placing the new one may free a place in the bag)
  if (old && mkItem(old) && mkCount(old) < 1 && !(mkCount(id) === 1 || mkBagRoom(old))) { mkBagFullHint(); return false; }
  mkAdd(id, -1);
  if (old && mkItem(old)) mkAdd(old, 1);
  h[kind][i] = id;
  mkStore();
  try { playSound("item"); } catch {}
  mkSpeak(it.t); // (hear its name in the language you learn)
  if (mk.home) mk.home.pop = { kind, i, at: mk.home.t };
  return true;
}
function mkHomeRemove(kind, i) {
  const h = mkHomeSave(), id = h[kind] && h[kind][i];
  if (!id) return false;
  if (mkItem(id) && !mkBagRoom(id)) { mkBagFullHint(); return false; }
  if (mkItem(id)) mkAdd(id, 1);
  h[kind][i] = null;
  mkStore();
  try { playSound("poof", 0.6); } catch {}
  return true;
}

// ---------- The panels ----------

const MK_HOME_KIND_TITLES = {
  wall: ["🖼️", "On the wall", "עַל הַקִּיר"],
  window: ["🪟", "The window", "הַחַלּוֹן"],
  top: ["🕯️", "On the dresser", "עַל הַשִּׁידָה"],
  floor: ["🛋️", "On the floor", "עַל הָרִצְפָּה"],
};
// Tapped a place: what's there, and the things in my bag that fit it.
function mkHomeOpenSpot(kind, i) {
  const h = mkHomeSave(), s = mkSave();
  const [icon, en, he] = MK_HOME_KIND_TITLES[kind];
  const panel = mkPanel(icon, en, he);
  panel.classList.add("mk-wide");
  const body = panel.querySelector(".mk-panel-body");
  const here = mkItem(h[kind][i]);
  const row = (cls) => { const r = mkNode("div", cls || "mk-thing-actions"); body.append(r); return r; };
  const button = (where, english, hebrew, go, good) => { const b = mkNode("button", "mk-act" + (good ? " mk-good-act" : "")); b.type = "button"; setBilingual(b, english, hebrew); b.addEventListener("click", go); where.append(b); return b; };
  if (here) {
    const sub = mkNode("p", "mk-panel-sub"); setBilingual(sub, "Here now:", "כָּאן עַכְשָׁו:"); body.append(sub);
    const grid = row("mk-grid"); grid.append(mkItemCard(here, null, () => mkSpeak(here.t)));
    const acts = row();
    button(acts, "🔊 Hear it", "🔊 לִשְׁמֹעַ", () => mkSpeak(here.t));
    button(acts, "↩️ Back to my bag", "↩️ חֲזָרָה לַתִּיק", () => { if (mkHomeRemove(kind, i)) mkHomeOpenSpot(kind, i); });
  }
  const ids = Object.keys(s.inv).filter((id) => s.inv[id] > 0 && mkHomeFits(mkItem(id), kind));
  if (ids.length) {
    const sub = mkNode("p", "mk-panel-sub"); setBilingual(sub, "From my bag: tap one to put it here.", "מֵהַתִּיק: לוֹחֲצִים עַל דָּבָר כְּדֵי לָשִׂים אוֹתוֹ כָּאן."); body.append(sub);
    const grid = row("mk-grid");
    for (const id of ids) { const it = mkItem(id); grid.append(mkItemCard(it, `×${s.inv[id]}`, () => { if (mkHomePlace(kind, i, id)) mkClosePanel(); })); }
  } else {
    const sub = mkNode("p", "mk-panel-sub"); setBilingual(sub, "Nothing for this place in your bag yet.", "עוֹד אֵין בַּתִּיק שֶׁלָּכֶם מַשֶּׁהוּ לַמָּקוֹם הַזֶּה."); body.append(sub);
    if (mkPutDownList().length) button(row(), "🪑 Other things from my bag", "🪑 דְּבָרִים אֲחֵרִים מֵהַתִּיק", mkPutDownOpen, true); // (they go in other places: market-exit.js)
    mkHomeShopRows(body, kind);
  }
}
// "Where to buy": the traders who sell things for a home (just one kind of place, or all), with pictures of their things.
function mkHomeShopRows(body, kind) {
  const tip = mkNode("p", "mk-panel-tip"); setBilingual(tip, "Things for a home are sold here:", "דְּבָרִים לַבַּיִת מוֹכְרִים כָּאן:"); body.append(tip);
  for (const shop of mkHomeShops()) {
    const things = mkItems().filter((it) => it.cat === "home" && it.home && (!kind || it.home === kind) && (it.sold || []).includes(shop.id));
    if (!things.length) continue;
    const r = mkNode("div", "mk-row");
    if (typeof mkPortraitPic === "function" && shop.p.look) { const img = mkNode("img", "mk-row-pic"); img.src = mkPortraitPic(shop.p.look, "p-" + mk.country + shop.id); r.append(img); }
    const mid = mkNode("div", "mk-row-mid");
    const st = shop.p.stall || shop.p.name;
    mid.append(mkTwo(mkNode("b"), { t: st[0], n: st[1] }));
    if (shop.zone && MK_COUNTRIES[mk.country].zones[shop.zone]) {
      const z = MK_COUNTRIES[mk.country].zones[shop.zone];
      mid.append(mkTwo(mkNode("small", "mk-row-sub"), { t: `${MK_ZONE_ICONS[shop.zone] || ""} ${z[0]}`, n: z[1] }));
    }
    const pics = mkNode("div", "mk-row-name");
    for (const it of things.slice(0, 7)) { const img = mkItemPic(it, "mk-need-pic"); img.style.width = img.style.height = "26px"; img.title = it.t; pics.append(img); }
    mid.append(pics);
    r.append(mid);
    body.append(r);
  }
}
function mkHomeOpenShops() {
  const panel = mkPanel("🛍️", "Things for my home", "דְּבָרִים לַבַּיִת");
  panel.classList.add("mk-wide");
  const body = panel.querySelector(".mk-panel-body");
  const sub = mkNode("p", "mk-panel-sub"); setBilingual(sub, "Tap a place with a + to put something there.", "לוֹחֲצִים עַל מָקוֹם עִם + כְּדֵי לָשִׂים שָׁם מַשֶּׁהוּ."); body.append(sub);
  mkHomeShopRows(body, null);
}
// 🐾 My pets: who stays home, who comes with me.
function mkHomeOpenPets() {
  const s = mkSave();
  const panel = mkPanel("🐾", "My pets", "חַיּוֹת הַמַּחְמָד");
  const body = panel.querySelector(".mk-panel-body");
  if (!s.pets.length) { const p = mkNode("p", "mk-panel-sub"); setBilingual(p, "No pets yet. Stray animals 🐈 love food: feed one a few times and it may come home with you!", "עוֹד אֵין חַיּוֹת. חַיּוֹת רְחוֹב 🐈 אוֹהֲבוֹת אֹכֶל: מַאֲכִילִים כַּמָּה פְּעָמִים, וְאוּלַי הִיא תָּבוֹא אִתָּכֶם הַבַּיְתָה!"); body.append(p); return; }
  s.pets.forEach((pet, i) => {
    const r = mkNode("div", "mk-row");
    if (typeof mkPetPic === "function") { const img = mkNode("img", "mk-row-pic"); img.src = mkPetPic(pet, "pet-" + i + pet.kind + pet.c1); r.append(img); }
    const mid = mkNode("div", "mk-row-mid");
    mid.append(mkNode("b", null, pet.name || "?"));
    const where = mkNode("small", "mk-row-sub"); setBilingual(where, pet.home ? "🏠 At home" : "🐾 With me", pet.home ? "🏠 בַּבַּיִת" : "🐾 אִתִּי"); mid.append(where);
    r.append(mid);
    const set = (atHome) => {
      const ok = typeof mkSetPetHome === "function" ? mkSetPetHome(pet, atHome) : (pet.home = atHome, mkStore(), true);
      if (ok !== false) { playSound(atHome ? "item" : "boing", 0.5); if (mk.home && mk.home.pets) mk.home.pets.delete(pet); }
      mkHomeOpenPets();
    };
    for (const [atHome, en, he] of [[true, "🏠 Stay home", "🏠 נִשְׁאָר בַּבַּיִת"], [false, "🐾 Come with me", "🐾 בָּא אִתִּי"]]) {
      const b = mkNode("button", "mk-mini" + (Boolean(pet.home) === atHome ? " on" : ""));
      b.type = "button"; setBilingual(b, en, he);
      b.addEventListener("click", () => set(atHome));
      r.append(b);
    }
    body.append(r);
  });
  const tip = mkNode("p", "mk-panel-tip"); setBilingual(tip, "Pets at home are happier when your home is cozy.", "חַיּוֹת בַּבַּיִת שְׂמֵחוֹת יוֹתֵר כְּשֶׁהַבַּיִת נָעִים."); body.append(tip);
}

// ---------- Tapping ----------

function mkHomeTap(px, py) {
  if (!mk.home || mk.busy || mk.scene) return;
  try { unlockSpeech(); } catch {}
  const V = mkHomeView(), L = V.L;
  const X = px * V.dpr, Y = py * V.dpr;
  // the buttons at the bottom (screen pixels)
  for (const b of mk.home.hud || []) {
    if (X >= b.x && X <= b.x + b.w && Y >= b.y && Y <= b.y + b.h) { b.go(); return; }
  }
  const rx = (X - V.ox) / V.k, ry = (Y - V.oy) / V.k;
  // the door (or me standing on the mat): go out
  const [dx, dw] = L.door;
  if (ry > L.H - L.b - 70 && Math.abs(rx - dx) < dw / 2 + 10) { mkLeaveHome(); return; }
  // a pet
  for (const st of [...(mk.home.drawnPets || [])].sort((a, b) => b.y - a.y)) {
    if (Math.hypot(rx - st.x, ry - (st.y - st.h * 0.4)) < st.h * 0.6) { mkOpenPet(st.pet, null); return; }
  }
  // a thing or an empty place (the front ones first)
  const scene = mkHomeScene(L).sort((a, b) => (b.base || b.y) - (a.base || a.y));
  const hit = scene.find((sp) => !sp.under && rx >= sp.rect[0] && rx <= sp.rect[2] && ry >= sp.rect[1] && ry <= sp.rect[3])
    || scene.find((sp) => sp.under && rx >= sp.rect[0] && rx <= sp.rect[2] && ry >= sp.rect[1] - 20 && ry <= sp.rect[3] + 10);
  if (hit) { mkHomeOpenSpot(hit.kind, hit.i); return; }
  // the dresser itself: its first empty place
  const D = L.dresser;
  if (Math.abs(rx - D.x) < D.size * 0.47 && ry > D.base - D.size * 0.32 && ry < D.base) {
    const h = mkHomeSave(); const i = Math.max(0, h.top.findIndex((id) => !id));
    mkHomeOpenSpot("top", i); return;
  }
}

// ---------- My pets at home: what they do ----------

// A free spot on the floor (not inside the furniture).
function mkHomeFreeSpot(L, scene) {
  const solid = scene.filter((sp) => sp.kind === "floor" && sp.it && !sp.under).map((sp) => [sp.x - (sp.rect[2] - sp.rect[0]) * 0.5, sp.base - 40, sp.x + (sp.rect[2] - sp.rect[0]) * 0.5, sp.base + 16]);
  const D = L.dresser;
  solid.push([D.x - D.size * 0.5, D.base - 60, D.x + D.size * 0.5, D.base + 12]);
  solid.push([L.bowls[0] - 50, L.bowls[1] - 30, L.bowls[0] + 50, L.bowls[1] + 14]);
  for (let tries = 0; tries < 30; tries++) {
    const x = L.b + 50 + Math.random() * (L.W - 2 * L.b - 100), y = L.wallBot + 90 + Math.random() * (L.H - L.b - 40 - L.wallBot - 90);
    if (!solid.some((r) => x > r[0] && x < r[2] && y > r[1] && y < r[3])) return [x, y];
  }
  return [L.W / 2 + (Math.random() - 0.5) * 100, L.H - L.b - 90];
}
// Pick something to do: wander, sit, nap (in the pet bed if there is one), play, climb the cat tree, eat, watch the fish.
function mkHomePetThink(pet, st, L, scene) {
  const H = mk.home;
  const find = (type) => scene.find((sp) => sp.kind === "floor" && sp.it && sp.it.art && sp.it.art.type === type);
  const bed = find("petbed"), tree = find("cattree"), toy = find("toybox"), tank = find("fishtank"), cage = find("birdcage");
  if (H.bed === pet) H.bed = null;
  st.perch = null;
  const opts = [["wander", 3], ["sit", 2], ["eat", 1]];
  if (bed && !H.bed) opts.push(["bed", 4]); else opts.push(["nap", 1.5]);
  if (toy) opts.push(["play", 2]);
  if (tree && pet.kind === "cat") opts.push(["climb", 3]);
  if (tank && (pet.kind === "cat" || pet.kind === "dog")) opts.push(["watch", 1.5]);
  if (cage && pet.kind === "parrot") opts.push(["cage", 5]);
  let r = Math.random() * opts.reduce((a, o) => a + o[1], 0), act = "wander";
  for (const [o, w] of opts) { r -= w; if (r <= 0) { act = o; break; } }
  st.act = act; st.going = true;
  const free = () => mkHomeFreeSpot(L, scene);
  const T = (sp) => sp.size / 100;
  if (act === "wander" || act === "nap") [st.tx, st.ty] = free();
  else if (act === "sit") { st.tx = st.x; st.ty = st.y; }
  else if (act === "eat") { st.tx = L.bowls[0] + (Math.random() < 0.5 ? -24 : 24); st.ty = L.bowls[1] + 8; }
  else if (act === "bed") { H.bed = pet; st.tx = bed.x; st.ty = bed.base - 6 * T(bed); st.target = bed; }
  else if (act === "play") { st.tx = toy.x + (Math.random() < 0.5 ? -1 : 1) * (toy.rect[2] - toy.rect[0]) * 0.6; st.ty = toy.base + 8; }
  else if (act === "climb") { st.tx = tree.x - 0.3 * tree.size; st.ty = tree.base + 6; st.target = tree; }
  else if (act === "watch") { st.tx = tank.x + (Math.random() - 0.5) * 30; st.ty = tank.base + 26; }
  else if (act === "cage") { st.tx = cage.x + 20; st.ty = cage.base + 6; st.target = cage; }
}
// Arrived: start doing it (a pose, for a few seconds).
function mkHomePetArrive(pet, st) {
  const H = mk.home, rand = (a, b) => a + Math.random() * (b - a);
  st.going = false;
  if (st.act === "wander") { st.pose = "sit"; st.until = H.t + rand(0.6, 2); }
  else if (st.act === "sit") { st.pose = "sit"; st.dir = "down"; st.until = H.t + rand(2.5, 5); }
  else if (st.act === "nap") { st.pose = "sleep"; st.until = H.t + rand(6, 10); }
  else if (st.act === "eat") { st.pose = "eat"; st.dir = st.x < L_bowlsX() ? "right" : "left"; st.until = H.t + rand(2.5, 4); }
  else if (st.act === "bed") { st.pose = "sleep"; st.until = H.t + rand(8, 15); st.sortY = st.target.base + 2; }
  else if (st.act === "play") { st.pose = "happy"; st.until = H.t + rand(2, 3.5); }
  else if (st.act === "watch") { st.pose = "sit"; st.dir = "up"; st.until = H.t + rand(4, 7); }
  else if (st.act === "climb" && st.target) { const tr = st.target, k = tr.size / 100; st.perch = { x: tr.x - 16 * k, y: tr.base - 54 * k, sortY: tr.base + 2 }; st.pose = Math.random() < 0.5 ? "sleep" : "sit"; st.dir = "down"; st.until = H.t + rand(6, 12); }
  else if (st.act === "cage" && st.target) { const cg = st.target, k = cg.size / 100; st.perch = { x: cg.x, y: cg.base - 91 * k, sortY: cg.base + 2 }; st.pose = "sit"; st.dir = "down"; st.until = H.t + rand(8, 14); }
  else { st.pose = "sit"; st.until = H.t + 2; }
}
function L_bowlsX() { return mkHomeView().L.bowls[0]; }
function mkHomeMovePets(dt, L, scene) {
  const H = mk.home;
  const home = mkHomePets();
  for (const pet of [...H.pets.keys()]) if (!home.includes(pet)) { if (H.bed === pet) H.bed = null; H.pets.delete(pet); }
  home.forEach((pet) => {
    let st = H.pets.get(pet);
    if (!st || st.L !== L) {
      const [x, y] = mkHomeFreeSpot(L, scene);
      st = { L, x, y, tx: x, ty: y, dir: "down", step: 0, pose: "sit", until: H.t + 0.5 + Math.random() * 2, going: false, act: "sit" };
      H.pets.set(pet, st);
    }
    if (!st.going && H.t > st.until) { st.sortY = null; mkHomePetThink(pet, st, L, scene); }
    if (st.going) {
      const dx = st.tx - st.x, dy = st.ty - st.y, d = Math.hypot(dx, dy);
      const speed = pet.kind === "tortoise" ? 22 : pet.kind === "hedgehog" ? 45 : pet.kind === "parrot" ? 60 : 75;
      if (d < 3) { st.x = st.tx; st.y = st.ty; mkHomePetArrive(pet, st); }
      else {
        const sp = Math.min(d, speed * dt);
        st.x += dx / d * sp; st.y += dy / d * sp;
        st.dir = Math.abs(dx) > Math.abs(dy) * 0.8 ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
        st.step += dt * 3; st.pose = "walk";
      }
    }
  });
}

// ---------- Drawing ----------

// A picture of a thing, drawn once at this pixel size and kept (so the room is quick to draw every frame).
const mkHomeSprites = new Map();
function mkHomeSprite(art, seed, px) {
  px = Math.max(16, Math.min(640, Math.ceil(px / 8) * 8));
  const key = seed + "|" + (art.room ? "r" : "") + (art.noHands ? "h" : "") + "@" + px;
  let c = mkHomeSprites.get(key);
  if (c) return c;
  c = document.createElement("canvas");
  c.width = c.height = px;
  try { mkDrawArt(c.getContext("2d"), px / 2, px / 2, px, art, seed); } catch (error) { reportProblem(error, "home sprite"); }
  if (mkHomeSprites.size > 300) mkHomeSprites.clear();
  mkHomeSprites.set(key, c);
  return c;
}
// Draw a thing standing on the floor at (x, base) or (wall) centered on (x, y), size in room units.
function mkHomeDrawThing(ctx, V, it, x, y, size, standing, extra) {
  const art = extra ? { ...it.art, ...extra } : it.art;
  const pic = mkHomeSprite(art, it.id, size * V.k);
  const cy = standing ? y - size * MKH_G / 100 : y;
  ctx.drawImage(pic, x - size / 2, cy - size / 2, size, size);
  return cy;
}

// The room's walls, floor, dresser and bowls: drawn once into a picture (again when the size changes).
function mkHomeBackground(V) {
  const L = V.L, S = mkHomeStyle();
  const key = `${L === MK_HOME_LAYOUTS.wide ? "w" : "t"}|${V.k.toFixed(4)}|${mk.country}`;
  mk.home.bgs = mk.home.bgs || {};                                     // (one picture per size: the room and the pet-scene backdrop)
  if (mk.home.bgs[key]) return mk.home.bgs[key];
  const c = document.createElement("canvas");
  c.width = Math.ceil(L.W * V.k); c.height = Math.ceil(L.H * V.k);
  const g = c.getContext("2d");
  g.setTransform(V.k, 0, 0, V.k, 0, 0);
  try { mkHomePaintRoom(g, L, S, V); } catch (error) { reportProblem(error, "home room"); }
  if (Object.keys(mk.home.bgs).length > 3) mk.home.bgs = {};             // (forget old sizes after the window changed a few times)
  mk.home.bgs[key] = c;
  return c;
}
function mkHomePaintRoom(g, L, S, V) {
  const rand = mkRand("home" + mk.country), b = L.b, W = L.W, H = L.H, wb = L.wallBot;
  const o = { u: 4, rand, land: (typeof MK_SC_LAND !== "undefined" && MK_SC_LAND[mk.country]) || {} };
  // ── the floor ──
  const fx = b, fy = wb, fw = W - 2 * b, fh = H - b - wb;
  g.save(); g.beginPath(); g.rect(fx, fy, fw, fh); g.clip();
  if (S.floor === "balatot") mkHomeTiles(g, fx, fy, fw, fh, S.tiles, rand, "balatot");
  else if (S.floor === "barro") mkHomeTiles(g, fx, fy, fw, fh, ["#c0623a", "#b4552f", "#c96d42", "#ad5230"], rand, "barro");
  else if (S.floor === "chevron") mkHomeChevron(g, fx, fy, fw, fh, S.wood, rand);
  else mkHomePlanks(g, fx, fy, fw, fh, S.wood, rand);
  // soft shadows along the walls (the room feels deep)
  g.fillStyle = mkScLin(g, 0, fy, 0, fy + 60, ["rgba(30,18,8,0.34)", "rgba(30,18,8,0)"]); g.fillRect(fx, fy, fw, 60);
  g.fillStyle = mkScLin(g, fx, 0, fx + 46, 0, ["rgba(30,18,8,0.26)", "rgba(30,18,8,0)"]); g.fillRect(fx, fy, 46, fh);
  g.fillStyle = mkScLin(g, fx + fw, 0, fx + fw - 46, 0, ["rgba(30,18,8,0.26)", "rgba(30,18,8,0)"]); g.fillRect(fx + fw - 46, fy, 46, fh);
  g.fillStyle = mkScLin(g, 0, fy + fh, 0, fy + fh - 30, ["rgba(30,18,8,0.2)", "rgba(30,18,8,0)"]); g.fillRect(fx, fy + fh - 30, fw, 30);
  g.restore();
  // ── the back wall ──
  const wx = b, wy = b, ww = W - 2 * b, wh = wb - b;
  g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip();
  if (S.wall === "stone" && typeof mkScStone === "function") mkScStone(g, wx, wy, ww, wh, o, o.land.stone || ["#ead8b1", "#dfc595", "#e9cdb0", "#e3d2b4"], o.land.mortar || "#b9a17b", 7);
  else if ((S.wall === "plaster" || S.wall === "altbau") && typeof mkScPlaster === "function") mkScPlaster(g, wx, wy, ww, wh, o, S.plaster);
  else mkHomeWallpaper(g, wx, wy, ww, wh, S.paper, rand);
  if (S.wall === "plaster" && typeof mkScTiles === "function") { mkScTiles(g, wx, wb - 52, ww, 42, o, S.band, 7.5); g.fillStyle = S.base; g.fillRect(wx, wb - 56, ww, 4); }
  if (S.wall === "paper") { // white wooden panels on the lower part of the wall
    g.fillStyle = "#f3efe6"; g.fillRect(wx, wb - 70, ww, 70);
    for (let x = wx + 14; x < wx + ww - 30; x += 70) { g.strokeStyle = "rgba(120,100,80,0.35)"; g.lineWidth = 1.6; g.strokeRect(x, wb - 60, 56, 44); g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 1; g.strokeRect(x + 1.5, wb - 58.5, 53, 41); }
    g.fillStyle = "#e6dfd2"; g.fillRect(wx, wb - 74, ww, 6);
  }
  if (S.wall === "altbau") { // stucco: a crown molding and a picture rail
    g.fillStyle = mkScLin(g, 0, wy, 0, wy + 22, ["#ffffff", "#e6e0d4", "#f6f2ea", "#d8d0c2"]); g.fillRect(wx, wy, ww, 22);
    g.fillStyle = "rgba(120,110,95,0.35)"; for (let x = wx + 6; x < wx + ww; x += 14) { g.beginPath(); g.arc(x, wy + 15, 3, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = "#e8e2d6"; g.fillRect(wx, wy + 44, ww, 4); g.fillStyle = "rgba(120,110,95,0.25)"; g.fillRect(wx, wy + 48, ww, 2);
  }
  // a little shadow under the top, darker corners
  g.fillStyle = mkScLin(g, 0, wy, 0, wy + 26, ["rgba(30,18,8,0.28)", "rgba(30,18,8,0)"]); g.fillRect(wx, wy, ww, 26);
  g.fillStyle = mkScLin(g, wx, 0, wx + 40, 0, ["rgba(30,18,8,0.22)", "rgba(30,18,8,0)"]); g.fillRect(wx, wy, 40, wh);
  g.fillStyle = mkScLin(g, wx + ww, 0, wx + ww - 40, 0, ["rgba(30,18,8,0.22)", "rgba(30,18,8,0)"]); g.fillRect(wx + ww - 40, wy, 40, wh);
  g.restore();
  // the baseboard
  g.fillStyle = mkScLin(g, 0, wb - 12, 0, wb, [mkScLit(S.base, 0.2), S.base, mkScLit(S.base, -0.25)]); g.fillRect(wx, wb - 12, ww, 12);
  g.fillStyle = "rgba(30,18,8,0.25)"; g.fillRect(wx, wb, ww, 2);
  // ── the tops of the walls (seen from above), with a gap for the door ──
  const [dx, dw] = L.door;
  const wallTop = (x, y, w, h) => {
    g.fillStyle = mkScLin(g, 0, y, 0, y + h, [mkScLit(S.border, 0.12), S.border, mkScLit(S.border, -0.2)]); g.fillRect(x, y, w, h);
    g.strokeStyle = mkScA(mkScLit(S.border, 0.45), 0.7); g.lineWidth = 1.5; g.strokeRect(x + 0.75, y + 0.75, w - 1.5, h - 1.5);
  };
  wallTop(0, 0, W, b); wallTop(0, 0, b, H); wallTop(W - b, 0, b, H);
  wallTop(0, H - b, dx - dw / 2, b); wallTop(dx + dw / 2, H - b, W - dx - dw / 2, b);
  // the doorway: a wooden threshold and a doormat
  g.fillStyle = mkScLin(g, 0, H - b, 0, H, ["#a8743f", "#74481f"]); g.fillRect(dx - dw / 2, H - b, dw, b);
  mkRoundRect(g, dx - dw * 0.36, H - b - 34, dw * 0.72, 34, 5);
  g.fillStyle = mkScLin(g, 0, H - b - 34, 0, H - b, ["#c9a06a", "#a8743f"]); g.fill(); g.strokeStyle = "rgba(60,35,15,0.6)"; g.lineWidth = 1.5; g.stroke();
  g.strokeStyle = "rgba(255,240,210,0.35)"; g.lineWidth = 1; for (let x = dx - dw * 0.32; x < dx + dw * 0.32; x += 4) { g.beginPath(); g.moveTo(x, H - b - 30); g.lineTo(x, H - b - 4); g.stroke(); }
  // ── the pets' bowls (they come with the house; the dresser is drawn every frame, in front of the curtains) ──
  const [bx, by, bs] = L.bowls;
  mkDrawArt(g, bx, by - bs * MKH_G / 100, bs, { art: "home", type: "bowls" }, "bowls");
}
// Floors: tiles (old Jerusalem patterned tiles, or Mexican clay), planks, a chevron parquet.
function mkHomeTiles(g, x, y, w, h, C, rand, kind) {
  const tw = kind === "balatot" ? 58 : 50, th = tw * 0.74;
  for (let r = 0, yy = y; yy < y + h; yy += th, r++) for (let q = 0, xx = x; xx < x + w; xx += tw, q++) {
    const edge = kind === "balatot" && (r === 0 || q === 0 || xx + tw * 2 > x + w || yy + th * 2 > y + h);
    const base = kind === "barro" ? C[Math.floor(rand() * C.length)] : edge ? C[3] : C[0];
    g.fillStyle = mkScLin(g, xx, yy, xx + tw, yy + th, [mkScLit(base, 0.08), base, mkScLit(base, -0.08)]); g.fillRect(xx, yy, tw, th);
    if (kind === "balatot" && !edge) {
      // each tile: a quarter of a flower in each corner, so 4 tiles make a whole flower; a little diamond in the middle
      // (soft, old colors: the pattern is painted see-through over the tile)
      g.save(); g.beginPath(); g.rect(xx, yy, tw, th); g.clip(); g.globalAlpha = 0.5;
      g.fillStyle = C[1];
      for (const [cx, cy] of [[xx, yy], [xx + tw, yy], [xx, yy + th], [xx + tw, yy + th]]) for (let p = 0; p < 4; p++) { const a = p * Math.PI / 2 + Math.PI / 4; mkEllipse(g, cx + Math.cos(a) * tw * 0.13, cy + Math.sin(a) * th * 0.13, tw * 0.1, th * 0.06, a); g.fill(); }
      g.fillStyle = C[2];
      g.beginPath(); g.moveTo(xx + tw / 2, yy + th * 0.3); g.lineTo(xx + tw * 0.64, yy + th / 2); g.lineTo(xx + tw / 2, yy + th * 0.7); g.lineTo(xx + tw * 0.36, yy + th / 2); g.closePath(); g.fill();
      g.strokeStyle = C[2]; g.lineWidth = 1.2; g.strokeRect(xx + tw * 0.12, yy + th * 0.12, tw * 0.76, th * 0.76);
      g.restore();
    }
    if (kind === "barro" && (r + q) % 2 === 0) { // a little blue tile where four meet
      g.fillStyle = "#2f63b5"; g.save(); g.translate(xx, yy); g.rotate(Math.PI / 4); g.fillRect(-5, -5, 10, 10); g.fillStyle = "#f6f0e2"; g.fillRect(-2, -2, 4, 4); g.restore();
    }
    g.fillStyle = "rgba(255,255,255,0.06)"; g.fillRect(xx + 2, yy + 2, tw - 4, 3);
  }
  g.strokeStyle = kind === "barro" ? "rgba(240,220,190,0.55)" : "rgba(90,70,50,0.35)"; g.lineWidth = 1.4;
  for (let yy = y; yy < y + h; yy += th) { g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); }
  for (let xx = x; xx < x + w; xx += tw) { g.beginPath(); g.moveTo(xx, y); g.lineTo(xx, y + h); g.stroke(); }
}
function mkHomePlanks(g, x, y, w, h, wood, rand) {
  const ph = 26;
  for (let yy = y, r = 0; yy < y + h; yy += ph, r++) {
    let xx = x - rand() * 180;
    while (xx < x + w) {
      const len = 140 + rand() * 160, c = mkScLit(wood, (rand() - 0.5) * 0.18);
      g.fillStyle = mkScLin(g, 0, yy, 0, yy + ph, [mkScLit(c, 0.1), c, mkScLit(c, -0.12)]); g.fillRect(xx, yy, len, ph);
      g.strokeStyle = mkScA(mkScLit(wood, -0.4), 0.25); g.lineWidth = 0.8;
      for (let k = 0; k < 3; k++) { const gy = yy + 5 + rand() * (ph - 10); g.beginPath(); g.moveTo(xx + 4, gy); g.bezierCurveTo(xx + len * 0.3, gy + (rand() - 0.5) * 6, xx + len * 0.6, gy + (rand() - 0.5) * 6, xx + len - 4, gy); g.stroke(); }
      if (rand() < 0.25) { g.fillStyle = mkScA(mkScLit(wood, -0.45), 0.45); mkEllipse(g, xx + rand() * len, yy + ph / 2, 4, 2); g.fill(); }
      g.fillStyle = mkScA(mkScLit(wood, -0.5), 0.6); g.fillRect(xx, yy, 1.5, ph);
      xx += len;
    }
    g.fillStyle = mkScA(mkScLit(wood, -0.5), 0.55); g.fillRect(x, yy + ph - 1.5, w, 1.5);
  }
}
function mkHomeChevron(g, x, y, w, h, wood, rand) {
  const cw = 34, ph = 20;
  for (let q = 0, xx = x; xx < x + w; xx += cw, q++) {
    const s = q % 2 ? cw * 0.55 : -cw * 0.55;
    for (let yy = y - 40; yy < y + h + 40; yy += ph) {
      const c = mkScLit(wood, (rand() - 0.5) * 0.2);
      g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + cw, yy + s); g.lineTo(xx + cw, yy + s + ph); g.lineTo(xx, yy + ph); g.closePath();
      g.fillStyle = mkScLin(g, xx, yy, xx + cw, yy + ph, [mkScLit(c, 0.1), c, mkScLit(c, -0.1)]); g.fill();
      g.strokeStyle = mkScA(mkScLit(wood, -0.5), 0.5); g.lineWidth = 1; g.stroke();
      g.strokeStyle = mkScA(mkScLit(wood, -0.35), 0.18); g.lineWidth = 0.6; g.beginPath(); g.moveTo(xx + 3, yy + ph * 0.5); g.lineTo(xx + cw - 3, yy + s + ph * 0.5); g.stroke();
    }
  }
}
function mkHomeWallpaper(g, x, y, w, h, color, rand) {
  g.fillStyle = mkScLin(g, 0, y, 0, y + h, [mkScLit(color, 0.08), color, mkScLit(color, -0.06)]); g.fillRect(x, y, w, h);
  for (let xx = x; xx < x + w; xx += 28) { g.fillStyle = mkScA(mkScLit(color, -0.12), 0.6); g.fillRect(xx, y, 9, h); g.fillStyle = mkScA("#ffffff", 0.18); g.fillRect(xx + 12, y, 2, h); }
  g.fillStyle = mkScA("#ffffff", 0.35);
  for (let yy = y + 18, r = 0; yy < y + h; yy += 34, r++) for (let xx = x + 18 + (r % 2) * 14; xx < x + w; xx += 28) { mkbRosette(g, xx, yy, 3, 4, mkScA("#ffffff", 0.4), mkScA("#ffffff", 0.4), mkScA("#ffffff", 0.5)); }
  void rand;
}

// The window: the sky outside follows the day clock (stars and a moon at night), the street outside, the frame.
function mkHomeWindowPath(g, L, pad) {
  const w = L.win, S = mkHomeStyle();
  const x0 = w.x - w.w / 2 - pad, x1 = w.x + w.w / 2 + pad, y0 = w.y - pad, y1 = w.y + w.h + pad;
  g.beginPath();
  if (S.window === "arch") { const r = (x1 - x0) / 2; g.moveTo(x0, y1); g.lineTo(x0, y0 + r); g.arc(w.x, y0 + r, r, Math.PI, 0); g.lineTo(x1, y1); g.closePath(); }
  else g.rect(x0, y0, x1 - x0, y1 - y0);
}
function mkHomeWindow(g, L, n, t) {
  const w = L.win, S = mkHomeStyle();
  const x0 = w.x - w.w / 2, x1 = w.x + w.w / 2, y0 = w.y, y1 = w.y + w.h;
  // shutters (Jerusalem's green wooden shutters, open)
  if (S.shutters) for (const sd of [-1, 1]) {
    const sx = sd < 0 ? x0 - 10 - w.w * 0.2 : x1 + 10;
    mkRoundRect(g, sx, y0 + 24, w.w * 0.2, w.h - 20, 3); g.fillStyle = mkScLin(g, sx, 0, sx + w.w * 0.2, 0, [mkScLit(S.shutters, 0.1), S.shutters, mkScLit(S.shutters, -0.2)]); g.fill();
    g.strokeStyle = "rgba(20,40,30,0.5)"; g.lineWidth = 1.5; g.stroke();
    g.strokeStyle = "rgba(20,40,30,0.35)"; g.lineWidth = 1.2; for (let yy = y0 + 34; yy < y1; yy += 9) { g.beginPath(); g.moveTo(sx + 6, yy); g.lineTo(sx + w.w * 0.2 - 6, yy); g.stroke(); }
  }
  // the frame (a bit bigger than the glass)
  mkHomeWindowPath(g, L, 12); g.fillStyle = mkScLin(g, 0, y0 - 12, 0, y1 + 12, [mkScLit(S.frame, 0.2), S.frame, mkScLit(S.frame, -0.2)]); g.fill();
  g.strokeStyle = "rgba(40,25,10,0.4)"; g.lineWidth = 1.5; g.stroke();
  // the sky
  g.save(); mkHomeWindowPath(g, L, 0); g.clip();
  const dusk = Math.max(0, 1 - Math.abs(n - 0.45) / 0.35);
  const top = mkScMix(mkScMix("#6fb6ea", "#0b1633", n), "#f08a5a", dusk * 0.5), bot = mkScMix(mkScMix("#d6eefa", "#1d2c5a", n), "#ffc88a", dusk * 0.7);
  g.fillStyle = mkScLin(g, 0, y0, 0, y1, [top, bot]); g.fillRect(x0 - 2, y0 - 2, w.w + 4, w.h + 4);
  if (n < 0.6) { // clouds drift by
    g.fillStyle = `rgba(255,255,255,${0.75 * (1 - n)})`;
    for (let i = 0; i < 3; i++) { const cx = x0 + ((t * 6 + i * 83) % (w.w + 80)) - 40, cy = y0 + 22 + i * 18; mkEllipse(g, cx, cy, 20, 6); g.fill(); mkEllipse(g, cx + 10, cy - 4, 12, 6); g.fill(); }
  } else { // the moon
    g.fillStyle = "#fff6d6"; g.beginPath(); g.arc(x1 - 34, y0 + 32, 11, 0, Math.PI * 2); g.fill();
    g.fillStyle = top; g.beginPath(); g.arc(x1 - 29, y0 + 28, 10, 0, Math.PI * 2); g.fill();
  }
  mkHomeOutside(g, x0, x1, y1, n, S.out);
  g.restore();
  // the bars of the window
  g.fillStyle = S.frame;
  if (S.window === "tall" || S.window === "sash") { g.fillRect(w.x - 3, y0, 6, w.h); g.fillRect(x0, y0 + w.h * (S.window === "tall" ? 0.36 : 0.5) - 3, w.w, 6); if (S.window === "tall") g.fillRect(x0, y0 + w.h * 0.68, w.w, 4); }
  else if (S.window === "arch") { g.fillRect(w.x - 3, y0 + 8, 6, w.h - 8); g.fillRect(x0, y0 + w.w / 2 + 6, w.w, 5); }
  else { g.fillRect(w.x - 3, y0, 6, w.h); g.fillRect(x0, y0 + w.h / 2 - 3, w.w, 6); }
  // a shine on the glass
  g.save(); mkHomeWindowPath(g, L, 0); g.clip();
  g.fillStyle = `rgba(255,255,255,${0.14 * (1 - n) + 0.04})`; g.beginPath(); g.moveTo(x0 + 10, y1); g.lineTo(x0 + 50, y0); g.lineTo(x0 + 72, y0); g.lineTo(x0 + 32, y1); g.closePath(); g.fill();
  g.restore();
  // the sill (and red geraniums for Mexico)
  mkRoundRect(g, x0 - 22, y1 + 8, w.w + 44, 10, 2); g.fillStyle = mkScLin(g, 0, y1 + 8, 0, y1 + 18, [mkScLit(S.frame, 0.25), mkScLit(S.frame, -0.15)]); g.fill(); g.strokeStyle = "rgba(40,25,10,0.35)"; g.lineWidth = 1.2; g.stroke();
  if (S.flowers) {
    mkRoundRect(g, x0 + 6, y1 - 12, w.w - 12, 20, 3); g.fillStyle = "#c0623a"; g.fill(); g.strokeStyle = "rgba(60,25,10,0.5)"; g.stroke();
    for (let i = 0; i < 7; i++) { const fx = x0 + 18 + i * (w.w - 36) / 6; mkbLeaf(g, fx - 4, y1 - 12, 10, -2.4, "#3f8a3a"); mkbLeaf(g, fx + 4, y1 - 12, 10, -0.7, "#4f9a44"); mkbRosette(g, fx, y1 - 20, 5, 6, i % 2 ? "#e8343a" : "#f05a8a", "#f8b0c0", "#f6d04a"); }
  }
}
// What you see out of the window: houses (lit windows at night).
function mkHomeOutside(g, x0, x1, yb, n, kind) {
  const r = mkRand("out" + kind), dark = (c) => mkScMix(c, "#0c1428", n * 0.8);
  const cols = { jerusalem: ["#e8d6b0", "#dcc69a", "#efe0c0"], mexico: ["#e04f8a", "#f2b632", "#2fa37a", "#3a86c8"], seattle: ["#7a8a96", "#9a5a46", "#5a6a74"], berlin: ["#e9c9a0", "#b9d1c9", "#e6b8a8", "#d8d0e8"] }[kind] || ["#cccccc"];
  if (kind === "seattle") { g.fillStyle = dark("#3f6a4a"); g.beginPath(); g.moveTo(x0, yb); for (let x = x0; x <= x1; x += 10) g.lineTo(x, yb - 56 - Math.sin(x * 0.05) * 10 - r() * 6); g.lineTo(x1, yb); g.fill(); }
  let x = x0 - 10;
  while (x < x1) {
    const bw = 30 + r() * 30, bh = 30 + r() * (kind === "berlin" ? 50 : 34), c = cols[Math.floor(r() * cols.length)];
    g.fillStyle = dark(c); g.fillRect(x, yb - bh, bw, bh);
    if (kind === "jerusalem" && r() < 0.35) { g.beginPath(); g.arc(x + bw / 2, yb - bh, bw * 0.3, Math.PI, 0); g.fillStyle = dark(r() < 0.5 ? "#d9a93a" : "#8aa0a8"); g.fill(); }
    if (kind === "berlin" || kind === "seattle") { g.fillStyle = dark("#6a5a5a"); g.fillRect(x - 1, yb - bh - 4, bw + 2, 5); }
    for (let wy = yb - bh + 8; wy < yb - 6; wy += 12) for (let wx = x + 5; wx < x + bw - 6; wx += 10) {
      const lit = n > 0.4 && r() < 0.55;
      g.fillStyle = lit ? `rgba(255,214,120,${0.6 + n * 0.4})` : dark("#5a6a7a"); g.fillRect(wx, wy, 5, 6);
    }
    x += bw + 2;
  }
}

// One frame of my house.
function mkDrawHome(dt) {
  if (!mk.home) return;
  const H = mk.home, ctx = mkCtx;
  H.t += dt || 0;
  const V = mkHomeView(), L = V.L, k = V.k;
  const n = typeof mkNight === "function" ? Math.max(0, Math.min(1, mkNight())) : 0;
  const scene = mkHomeScene(L);
  try { mkHomeMovePets(dt || 0, L, scene); } catch (error) { reportProblem(error, "home pets"); }
  // around the room: dark wood
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = mkScLin(ctx, 0, 0, 0, V.Hc, ["#3a2a1f", "#241912"]); ctx.fillRect(0, 0, V.Wc, V.Hc);
  ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(V.ox + 6 * V.dpr, V.oy + 8 * V.dpr, L.W * k, L.H * k);
  mkHomeDrawRoom(ctx, V, n, scene, false);
  // the buttons along the bottom (screen pixels)
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  mkHomeHud(ctx, V);
}

// The room and everything in it. still = only the room and its things (no pets, no "+" places): for a picture of it.
function mkHomeDrawRoom(ctx, V, n, scene, still) {
  const H = mk.home, L = V.L, k = V.k;
  ctx.drawImage(mkHomeBackground(V), V.ox, V.oy);
  ctx.setTransform(k, 0, 0, k, V.ox, V.oy);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, L.W, L.H); ctx.clip();
  // the window, then the sunbeam on the floor (daytime)
  mkHomeWindow(ctx, L, n, H.t);
  if (n < 0.7) {
    const w = L.win, a = 0.12 * (1 - n / 0.7);
    ctx.fillStyle = mkScLin(ctx, 0, L.wallBot, 0, L.wallBot + 220, [`rgba(255,236,180,${a})`, "rgba(255,236,180,0)"]);
    ctx.beginPath(); ctx.moveTo(w.x - w.w / 2, L.wallBot + 2); ctx.lineTo(w.x + w.w / 2, L.wallBot + 2); ctx.lineTo(w.x + w.w / 2 + 120, L.wallBot + 220); ctx.lineTo(w.x - w.w / 2 + 60, L.wallBot + 220); ctx.closePath(); ctx.fill();
  }
  const pop = (sp) => H.pop && H.pop.kind === sp.kind && H.pop.i === sp.i ? 1 + 0.12 * Math.max(0, 1 - (H.t - H.pop.at) / 0.35) * Math.sin(Math.min(1, (H.t - H.pop.at) / 0.35) * Math.PI) : 1;
  const hourNow = typeof mkHour === "function" ? mkHour() : 10;
  const glows = [];
  const addGlow = (it, x, cy, size) => { const G = MK_HOME_GLOW[it.art.type]; if (G) glows.push([x + G[0] * size / 100, cy + G[1] * size / 100, G[2] * size / 100, G[3]]); };
  // things on the wall, curtains, things on the dresser
  for (const sp of scene) {
    if (sp.kind === "wall") {
      if (!sp.it) { if (!still) mkHomeEmpty(ctx, "wall", sp, H.t); continue; }
      const T = sp.it.art.type, hands = MK_HOME_HANDS[T], s = sp.size * pop(sp);
      mkHomeDrawThing(ctx, V, sp.it, sp.x, sp.y, s, false, hands ? { noHands: true } : null);
      if (hands) mkhHands(ctx, sp.x + hands[0] * s / 100, sp.y + hands[1] * s / 100, hands[2] * s / 100, hourNow);
    } else if (sp.kind === "window") {
      if (sp.it) { const w = L.win, S2 = (w.w + 76) * pop(sp); mkHomeDrawThing(ctx, V, sp.it, w.x, w.y - 16 + S2 * 0.44, S2, false, { room: true }); }
      else if (!still) mkHomeEmpty(ctx, "window", { x: L.win.x + L.win.w / 2 - 4, y: L.win.y + 6 }, H.t);
    }
  }
  // the dresser (in front of the curtains), and the things on it
  const D = L.dresser, S = mkHomeStyle();
  ctx.drawImage(mkHomeSprite({ art: "home", type: "dresser", wood: S.dresser, c: S.dresserC }, "dresser-" + mk.country, D.size * k), D.x - D.size / 2, D.base - D.size * MKH_G / 100 - D.size / 2, D.size, D.size);
  for (const sp of scene) {
    if (sp.kind === "top") {
      if (!sp.it) { if (!still) mkHomeEmpty(ctx, "top", sp, H.t); continue; }
      const cy = mkHomeDrawThing(ctx, V, sp.it, sp.x, sp.base, sp.size * pop(sp), true);
      addGlow(sp.it, sp.x, cy, sp.size);
    }
  }
  // the floor: rugs and empty places first, then everything that stands, from the back to the front
  const sprites = [];
  for (const sp of scene) {
    if (sp.kind !== "floor") continue;
    if (!sp.it) { if (!still) mkHomeEmpty(ctx, "floor", sp, H.t); continue; }
    if (sp.under) { mkHomeDrawThing(ctx, V, sp.it, sp.x, sp.base, sp.size * pop(sp), true); continue; }
    sprites.push({ y: sp.base, draw: () => { const cy = mkHomeDrawThing(ctx, V, sp.it, sp.x, sp.base, sp.size * pop(sp), true); addGlow(sp.it, sp.x, cy, sp.size); } });
  }
  // my pets at home
  const kindH = (pet) => 150 * ((typeof MK_PET_KINDS !== "undefined" && MK_PET_KINDS[pet.kind] && MK_PET_KINDS[pet.kind].size) || 0.45);
  if (!still) {
    H.drawnPets = [];
    for (const [pet, st] of H.pets) {
      const x = st.perch ? st.perch.x : st.x, y = st.perch ? st.perch.y : st.y, ph = kindH(pet);
      H.drawnPets.push({ pet, x, y, h: ph });
      sprites.push({ y: st.perch ? st.perch.sortY : st.sortY || y, draw: () => {
        try { mkDrawPet(ctx, x, y, ph, pet, st.dir, st.pose === "walk" ? st.step : H.t, st.pose); } catch (error) { reportProblem(error, "home pet"); }
        if (st.pose === "sleep") { ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.font = `bold ${Math.round(ph * 0.22)}px Rubik, sans-serif`; ctx.textAlign = "center"; const z = (H.t * 0.7) % 1; ctx.globalAlpha = 1 - z; ctx.fillText("z", x + ph * 0.35 + z * 10, y - ph * 0.6 - z * 22); ctx.globalAlpha = 1; }
        if (st.pose === "happy") { ctx.font = `${Math.round(ph * 0.26)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("💕", x, y - ph * 0.85 - Math.sin(H.t * 4) * 3); }
      } });
    }
    // me on the doormat, and the pets who come with me sitting beside me
    const [mx, my] = L.me;
    sprites.push({ y: my, draw: () => {
      const look = { g: typeof myGender !== "undefined" && myGender === "f" ? "f" : "m", age: "teen", skin: "s2", hair: typeof myGender !== "undefined" && myGender === "f" ? "ponytail" : "short", hairColor: "brown", shirt: "#f2b134", pants: "#2b4a6f" };
      try { mkDrawWalker(ctx, mx, my, 150, look, "down", null); } catch (error) { reportProblem(error, "home me"); }
    } });
    mkHomeWalkers().forEach((pet, i) => {
      const ph = kindH(pet), x = mx + (i % 2 ? -1 : 1) * (62 + Math.floor(i / 2) * 50), y = my - 10;
      H.drawnPets.push({ pet, x, y, h: ph });
      sprites.push({ y, draw: () => { try { mkDrawPet(ctx, x, y, ph, pet, "down", H.t, "sit"); } catch (error) { reportProblem(error, "home pet"); } } });
    });
  }
  sprites.sort((a, b) => a.y - b.y);
  for (const s of sprites) s.draw();
  // night: the room gets dark, the lamps glow
  if (n > 0.02) {
    ctx.fillStyle = `rgba(14,20,52,${0.5 * n})`; ctx.fillRect(0, 0, L.W, L.H);
    ctx.globalCompositeOperation = "lighter";
    const pool = (x, y, r, col, a) => { const gr = ctx.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, mkScA(col, a)); gr.addColorStop(1, mkScA(col, 0)); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };
    pool(L.W / 2, L.H * 0.55, L.W * 0.45, "#ffb870", 0.08 * n); // a soft light over the whole room
    for (const [x, y, r, col] of glows) { pool(x, y, r * 4.2, col, 0.22 * n); pool(x, y, r * 1.3, col, 0.35 * n); }
    ctx.globalCompositeOperation = "source-over";
    // the stars twinkle in the window
    if (n > 0.4) {
      ctx.save(); mkHomeWindowPath(ctx, L, 0); ctx.clip();
      const r = mkRand("stars"), w = L.win;
      for (let i = 0; i < 18; i++) { const sx = w.x - w.w / 2 + r() * w.w, sy = w.y + r() * w.h * 0.55; ctx.fillStyle = `rgba(255,255,240,${(n - 0.4) * 1.6 * (0.5 + 0.5 * Math.sin(H.t * 2 + i * 1.7))})`; ctx.fillRect(sx, sy, 2.2, 2.2); }
      ctx.restore();
    }
  }
  ctx.restore();
}

// A picture of my room filling a W × H canvas (for the pet scene's backdrop while I'm at home). Returns false if not home.
function mkHomeBackdrop(ctx, W, Hh) {
  // (in my house on the map, market-house.js: the room picture, for a moment)
  if (!mk.home && typeof mkInHouse === "function" && mkInHouse()) {
    mk.home = { t: 0, pets: new Map(), bed: null };
    try { return mkHomeBackdrop(ctx, W, Hh); } finally { mk.home = null; }
  }
  if (!mk.home) return false;
  const L = MK_HOME_LAYOUTS.wide;
  const k = Math.max(W / (L.W - 2 * L.b), Hh / (L.H * 0.8));            // (fill it: cut a little at the sides or the bottom)
  const V = { L, k, dpr: 1, Wc: W, Hc: Hh, ox: Math.round((W - L.W * k) / 2), oy: Math.round(-L.b * k) };
  const n = typeof mkNight === "function" ? Math.max(0, Math.min(1, mkNight())) : 0;
  ctx.save();
  try { mkHomeDrawRoom(ctx, V, n, mkHomeScene(L), true); } catch (error) { reportProblem(error, "home backdrop"); }
  ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "rgba(255,246,228,0.16)"; ctx.fillRect(0, 0, W, Hh); // (softer, so the pet in front stands out)
  return true;
}

// An empty place: a dashed outline and a "+" (it breathes a little, so you see you can tap it).
function mkHomeEmpty(ctx, kind, sp, t) {
  const pulse = 0.55 + 0.25 * Math.sin(t * 2.4 + (sp.i || 0));
  ctx.save();
  ctx.setLineDash([7, 6]); ctx.lineWidth = 3;
  const outline = () => { ctx.strokeStyle = "rgba(50,30,15,0.35)"; ctx.lineWidth = 4.5; ctx.stroke(); ctx.strokeStyle = `rgba(255,252,240,${pulse})`; ctx.lineWidth = 2.6; ctx.stroke(); };
  let px, py, r = 17;
  if (kind === "wall") { const s = sp.cap * 0.62; mkRoundRect(ctx, sp.x - s / 2, sp.y - s / 2, s, s, 10); outline(); px = sp.x; py = sp.y; }
  else if (kind === "top") { mkEllipse(ctx, sp.x, sp.base - 2, sp.cap * 0.3, sp.cap * 0.09); outline(); px = sp.x; py = sp.base - sp.cap * 0.32; r = 13; }
  else if (kind === "floor") { mkEllipse(ctx, sp.x, sp.base - 6, sp.cap * 0.3, sp.cap * 0.1); outline(); px = sp.x; py = sp.base - sp.cap * 0.22; }
  else { px = sp.x; py = sp.y; r = 13; }
  ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fillStyle = `rgba(255,250,236,${0.55 + pulse * 0.4})`; ctx.fill();
  ctx.strokeStyle = "rgba(60,40,20,0.45)"; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = "#2f7d4f"; ctx.lineWidth = r * 0.26; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(px - r * 0.5, py); ctx.lineTo(px + r * 0.5, py); ctx.moveTo(px, py - r * 0.5); ctx.lineTo(px, py + r * 0.5); ctx.stroke();
  ctx.restore();
}

// The buttons: 🐾 my pets and 🛍️ where to buy (bottom left), how cozy my home is (bottom right), "out" by the door.
function mkHomeHud(ctx, V) {
  const d = V.dpr, H = mk.home;
  H.hud = [];
  const pill = (x, y, icon, english, hebrew, go, alignRight, dry) => {
    let [top, topLang, bottom] = typeof uiPair === "function" ? uiPair(english, hebrew) : [hebrew, "he", english];
    if (!top) top = english;
    if (bottom === top) bottom = "";
    ctx.font = `600 ${14 * d}px Rubik, system-ui, sans-serif`; const w1 = ctx.measureText(`${icon} ${top}`).width;
    ctx.font = `${10.5 * d}px Rubik, system-ui, sans-serif`; const w2 = bottom ? ctx.measureText(bottom).width : 0;
    const w = Math.max(w1, w2) + 22 * d, h = (bottom ? 42 : 32) * d;
    const bx = alignRight ? x - w : x, by = y - h;
    if (dry) return w; // (only measuring)
    ctx.fillStyle = "rgba(0,0,0,0.3)"; mkRoundRect(ctx, bx + 1 * d, by + 3 * d, w, h, 14 * d); ctx.fill();
    ctx.fillStyle = "rgba(255,250,238,0.95)"; mkRoundRect(ctx, bx, by, w, h, 14 * d); ctx.fill();
    ctx.fillStyle = "#2b1d10"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.direction = topLang === "he" ? "rtl" : "ltr";
    ctx.font = `600 ${14 * d}px Rubik, system-ui, sans-serif`; ctx.fillText(`${icon} ${top}`, bx + w / 2, by + (bottom ? 15 : 16) * d);
    ctx.direction = "ltr";
    if (bottom) { ctx.font = `${10.5 * d}px Rubik, system-ui, sans-serif`; ctx.fillStyle = "rgba(43,29,16,0.7)"; ctx.fillText(bottom, bx + w / 2, by + 31 * d); }
    ctx.textBaseline = "alphabetic";
    if (go) H.hud.push({ x: bx, y: by, w, h, go });
    return w;
  };
  const m = 10 * d, y = V.Hc - m;
  const pets = mkSave().pets.length, cozy = mkHomeCozy();
  const P = ["🐾", `Pets${pets ? " " + pets : ""}`, `חַיּוֹת${pets ? " " + pets : ""}`, mkHomeOpenPets];
  const B = ["🛍️", "Where to buy", "אֵיפֹה קוֹנִים", mkHomeOpenShops];
  const hearts = "❤️".repeat(cozy) + "🤍".repeat(5 - cozy);
  const C = ["🏠", hearts, hearts, () => showToast(`🏠 Cozy home: ${cozy}/5. Fill the empty places to make it cozier.`, `🏠 בַּיִת נָעִים: ${cozy}/5. מְמַלְּאִים אֶת הַמְּקוֹמוֹת הָרֵיקִים כְּדֵי שֶׁיִּהְיֶה נָעִים יוֹתֵר.`)];
  // (all in one row if they fit; else "where to buy" goes above "pets")
  const wP = pill(m, y, ...P, false, true), wB = pill(m, y, ...B, false, true), wC = pill(m, y, ...C, true, true);
  const oneRow = m + wP + 8 * d + wB + 12 * d + wC + m <= V.Wc;
  pill(m, y, ...P);
  pill(oneRow ? m + wP + 8 * d : m, oneRow ? y : y - 50 * d, ...B);
  pill(V.Wc - m, y, ...C, true);
  // "out" over the door
  const L = V.L, [dx] = L.door;
  const sx = V.ox + dx * V.k, sy = V.oy + (L.H - L.b - 4) * V.k;
  let [top, topLang] = typeof uiPair === "function" ? uiPair("Out", "הַחוּצָה") : ["הַחוּצָה", "he"];
  if (!top) top = "Out";
  ctx.font = `700 ${12 * d}px Rubik, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.direction = topLang === "he" ? "rtl" : "ltr";
  const tw = ctx.measureText(`🚪 ${top} ⬇`).width + 14 * d, th = 20 * d, ty = sy - 15 * V.k - th / 2;
  ctx.fillStyle = "rgba(0,0,0,0.3)"; mkRoundRect(ctx, sx - tw / 2, ty + 2 * d, tw, th, 10 * d); ctx.fill();
  ctx.fillStyle = "rgba(47,125,79,0.95)"; mkRoundRect(ctx, sx - tw / 2, ty, tw, th, 10 * d); ctx.fill();
  ctx.fillStyle = "#ffffff"; ctx.textBaseline = "middle"; ctx.fillText(`🚪 ${top} ⬇`, sx, ty + th / 2);
  ctx.textBaseline = "alphabetic"; ctx.direction = "ltr";
  H.hud.push({ x: sx - tw / 2, y: ty, w: tw, h: th, go: mkLeaveHome });
}
