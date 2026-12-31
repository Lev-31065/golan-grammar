// market-homeplus.js — MARKET TRADERS: MORE IN MY HOUSE (2026-12-31b). Written by Claude.
// Daniel 2026-12-31: "It needs to be possible to place the pet bed and scratching post and make other things able to
// place in your house. Some of the furniture should automatically change orientation and show a different visual based on
// the direction when placed next to different walls. More plus signs for placing should open when others are taken. Also
// need ... ability to put in doors to lock animals in rooms."
//
// 1. SMALL THINGS: pet-shop things, shells, stones, toys, books… can stand on the dresser or on the floor (mkHomeKinds).
// 2. WHICH WAY IT FACES: each floor place knows its wall (mkHouseFaceOf). By the left or right wall a sofa, bed, bookcase…
//    is seen from the side (MKH_SIDE, drawn for the LEFT wall; the right wall = the same picture turned over), by the
//    wall nearest to us from behind (MKH_BACK). No drawing for a kind = it looks the same everywhere.
// 3. MORE PLACES: MK_HOUSE_MORE (extra places per plan) show their "+" only once the usual places of that room are full.
//    ⚠️ Saved by number: add new ones at the END only. They were checked: with every place full, all rooms can be reached.
// 4. DOORS: in every doorway; saved in s.doors[the house] = { h0: 1 open | 2 closed, v0: … }. A closed door stops the pets
//    who live at home; I walk through it (it opens for me). mkHouseRegions() = which squares belong together right now.

// ════════ 1. SMALL THINGS ════════

const MK_HOME_SMALL = new Set(["antique", "craft", "crystal", "fossil", "flower", "music", "souvenir", "stone", "shell", "toy", "book", "pettoy"]);
// These two are real furniture for pets (they look like the ones made for a home).
const MK_HOME_PETSHOP = {
  "pet-bed": { size: 122, box: [42, 6], art: (it) => ({ art: "home", type: "petbed", c: it.art.c }) },
  scratcher: { size: 132, box: [24, -40], art: (it) => ({ art: "home", type: "scratcher", c: it.art.c }) },
};
const MKH_SMALL_TYPE = { size: 74, box: [34, -20], small: true };
function mkHomeIsBed(it) { return Boolean(it) && (it.id === "pet-bed" || (it.art && it.art.art === "home" && it.art.type === "petbed")); }
function mkHomeIsToy(it) { return Boolean(it) && ((it.art && it.art.art === "home" && it.art.type === "toybox") || it.id === "yarn-ball" || it.id === "toy-mouse" || it.id === "dog-ball"); }
// Every kind of place a thing can go to, the best one first.
function mkHomeKinds(it) {
  const k = mkHomeKind(it);
  if (!k) return [];
  return k === "top" ? ["top", "floor"] : [k];
}

MKH_DRAW.scratcher = function (ctx, art) {
  const base = mkbC(art, 1, "#7a5a8a"), rope = mkbC(art, 0, "#c8a070");
  mkbShadow(ctx, 32, MKH_G, 0.32);
  mkRoundRect(ctx, -28, 30, 56, 9, 3); ctx.fillStyle = mkbVert(ctx, 30, 39, mkbTone(base, -0.1)); ctx.fill(); mkbLine(ctx, 1.1);
  mkEllipse(ctx, 0, 30, 28, 6); ctx.fillStyle = mkbTone(base, 0.18); ctx.fill(); mkbLine(ctx, 1);
  ctx.fillStyle = mkbCyl(ctx, -7, 7, rope); ctx.fillRect(-7, -30, 14, 61);
  ctx.strokeStyle = mkbA(mkbTone(rope, -0.45), 0.65); ctx.lineWidth = 0.8;
  for (let y = -28; y < 31; y += 2.6) { ctx.beginPath(); ctx.moveTo(-7, y); ctx.quadraticCurveTo(0, y + 2, 7, y); ctx.stroke(); }
  ctx.strokeStyle = mkbTone(rope, 0.5); ctx.lineWidth = 0.7; for (const [x, y] of [[-4, 0], [-1, 3], [3, -2], [1, 12]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 1.5, y + 7); ctx.stroke(); } // (used already)
  mkRoundRect(ctx, -15, -38, 30, 9, 4); ctx.fillStyle = mkbVert(ctx, -38, -29, base); ctx.fill(); mkbLine(ctx, 1.1);
  ctx.strokeStyle = "#8a7a6a"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(13, -31); ctx.quadraticCurveTo(17, -22, 15, -14); ctx.stroke();
  ctx.beginPath(); ctx.arc(15, -11, 4, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 15, -11, 4, "#e8546a"); ctx.fill(); mkbLine(ctx, 0.8);
};

// ════════ 2. WHICH WAY IT FACES ════════

// A block seen from the front and from above: the front face (x, y, w, h) and its top, going back by d.
function mkhSlab(ctx, x, y, w, h, d, hex, r = 0) {
  if (d) { mkRoundRect(ctx, x, y - d, w, d + Math.min(h, 4), r); ctx.fillStyle = mkbLin(ctx, 0, y - d, 0, y, [[0, mkbTone(hex, 0.1)], [1, mkbTone(hex, 0.28)]]); ctx.fill(); mkbLine(ctx, 1.1); }
  mkRoundRect(ctx, x, y, w, h, r); ctx.fillStyle = mkbVert(ctx, y, y + h, mkbTone(hex, -0.08)); ctx.fill(); mkbLine(ctx, 1.2);
}
function mkhWoodSlab(ctx, Wd, x, y, w, h, d, rand) {
  if (d) mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(x, y - d, w, d); }, Wd, [x, y - d, w, d], Math.PI / 2, 0.16, rand);
  mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(x, y, w, h); }, Wd, [x, y, w, h], h > w ? Math.PI / 2 : 0, -0.06, rand);
}
function mkhWoodOf(art) { return mkbWood({ wood: art.wood || "oak", c: art.wc }); }
// A sofa or an armchair by the left wall: its back at the wall, len = how far it goes along the wall.
function mkhSofaSide(ctx, F, pillows, len) {
  mkbShadow(ctx, 34, MKH_G, 0.32);
  for (const x of [-26, 18]) { ctx.fillStyle = "#4a2e1a"; ctx.fillRect(x, 33, 4, 7); }
  mkhSlab(ctx, -16, 12 - len, 38, 10, 7, mkbTone(F, 0.02), 4);                    // the far arm
  mkhSlab(ctx, -14, 16, 36, 18, len + 2, mkbTone(F, 0.08), 3);                    // the seat
  ctx.strokeStyle = mkbA(mkbTone(F, -0.45), 0.55); ctx.lineWidth = mkbLW(1);
  if (len > 24) { ctx.beginPath(); ctx.moveTo(-13, 15 - len / 2); ctx.lineTo(21, 15 - len / 2); ctx.stroke(); }
  mkhSlab(ctx, -30, -10, 17, 44, len + 4, F, 6);                                  // the back, against the wall
  ctx.fillStyle = mkbTone(F, -0.3); for (let k = 0; k < (len > 24 ? 4 : 2); k++) { mkEllipse(ctx, -21, -14 - k * 9, 1.2, 1); ctx.fill(); }
  pillows.forEach((c, i) => mkhPillow(ctx, -6, 8 - i * (len - 9), 7.5, c, 0.35, i === 0));
  mkhSlab(ctx, -18, 4, 41, 30, 9, mkbTone(F, 0.04), 6);                           // the arm nearest to us
}
function mkhBoxSide(ctx, Wd, w, h, len, rand, shelves) { // a tall cupboard by the left wall: its side, its top, a bit of its front
  mkbShadow(ctx, w + 6, MKH_G, 0.32, -10);
  const x = -30, y = MKH_G - h, sk = 9;
  // the front (towards the room), seen from very near its side
  const face = () => { ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w + sk, y - len * 0.8); ctx.lineTo(x + w + sk, MKH_G - len * 0.8); ctx.lineTo(x + w, MKH_G); ctx.closePath(); };
  face(); ctx.fillStyle = shelves ? "#33200f" : mkbTone(Wd.base || "#b07e4e", -0.2); ctx.fill();
  if (shelves) {
    ctx.save(); face(); ctx.clip();
    const cols = ["#c8453a", "#3f6fa8", "#f2c14e", "#3d7a4f", "#8a5aa8", "#e8833a", "#f3ead6"];
    for (let s = 0; s < 4; s++) for (let k = 0; k < 5; k++) { const u = (k + 0.1) / 5, yb = y + (s + 1) * h / 4 - len * 0.8 * u; ctx.fillStyle = cols[Math.floor(rand() * cols.length)]; ctx.fillRect(x + w + sk * u, yb - h / 4 * (0.6 + rand() * 0.2), sk / 5 + 0.4, h / 4 * 0.7); }
    ctx.strokeStyle = Wd.light || "#d8a868"; ctx.lineWidth = 2; for (let s = 1; s < 4; s++) { ctx.beginPath(); ctx.moveTo(x + w, y + s * h / 4 + 2); ctx.lineTo(x + w + sk, y + s * h / 4 + 2 - len * 0.8); ctx.stroke(); }
    ctx.restore();
  }
  face(); mkbLine(ctx, 1.1);
  mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w + sk, y - len * 0.8); ctx.lineTo(x + sk * 0.4, y - len * 0.8); ctx.closePath(); }, Wd, [x, y - len, w + sk, len], Math.PI / 2, 0.18, rand);
  mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(x, y, w, h); }, Wd, [x, y, w, h], Math.PI / 2, -0.04, rand);
  ctx.strokeStyle = mkbA(Wd.dark, 0.55); ctx.lineWidth = mkbLW(1); ctx.strokeRect(x + 3.5, y + 5, w - 7, h - 11);
}
function mkhBoxBack(ctx, Wd, w, h, rand) { // a cupboard from behind: boards and two bars
  mkbShadow(ctx, w / 2 + 6, MKH_G, 0.32);
  const x = -w / 2, y = MKH_G - h;
  mkhBox(ctx, Wd, x, y, w, h, 6, rand);
  ctx.strokeStyle = mkbA(Wd.dark, 0.5); ctx.lineWidth = mkbLW(1);
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x + w * k / 4, y + 2); ctx.lineTo(x + w * k / 4, MKH_G - 2); ctx.stroke(); }
  for (const yy of [y + h * 0.18, y + h * 0.72]) mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(x + 2, yy, w - 4, 5); }, Wd, [x, yy, w, 5], 0, -0.14, rand);
}
function mkhTableSide(ctx, Wd, rand, over) { // a table that stands along the left wall: narrow and long
  mkbShadow(ctx, 32, MKH_G, 0.3);
  const leg = (x, y) => mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(x, y, 4.5, MKH_G - y - (y < 0 ? 26 : 0)); }, Wd, [x, y, 5, 30], Math.PI / 2, -0.1, rand);
  leg(-22, -14); leg(18, -14);
  leg(-23, 14); leg(19, 14);
  mkhWoodSlab(ctx, Wd, -26, 10, 52, 6, 42, rand);
  if (over) over();
}

// By the LEFT wall (drawn again the other way round for the right one).
const MKH_SIDE = {
  sofa: (ctx, art) => mkhSofaSide(ctx, mkbC(art, 0, "#3f6fa8"), [mkbC(art, 1, "#f2c14e"), mkbC(art, 2, "#e8836a")], 32),
  armchair: (ctx, art) => mkhSofaSide(ctx, mkbC(art, 0, "#4f8a5a"), [mkbC(art, 1, "#f3e6c8")], 16),
  bed(ctx, art, rand) { // its head at the wall, its foot in the room
    const B = mkbC(art, 0, "#8a6ac0"), sheet = mkbC(art, 1, "#fbf8f1"), Wd = mkbWood({ wood: "oak" }), star = mkbC(art, 3, "#f2c14e");
    mkbShadow(ctx, 50, MKH_G, 0.32);
    for (const x of [-44, 40]) { ctx.fillStyle = Wd.dark; ctx.fillRect(x, 33, 4, 7); }
    mkhSlab(ctx, -40, 16, 82, 12, 32, sheet, 3);
    mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(-42, 27, 86, 7); }, Wd, [-42, 27, 86, 7], 0, -0.05, rand);
    mkhCushion(ctx, -37, -13, 17, 13, 5, "#ffffff"); mkhCushion(ctx, -37, 1, 17, 13, 5, "#ffffff");
    mkhSlab(ctx, -14, 16, 57, 14, 33, B, 3);
    ctx.fillStyle = mkbA(star, 0.9); for (let i = 0; i < 10; i++) { mkbStar(ctx, -6 + (i % 5) * 10.5, -9 + Math.floor(i / 5) * 14 + (i % 2) * 4, 2.6, 1.1, 5); ctx.fill(); }
    mkRoundRect(ctx, -16, -17, 6, 46, 2); ctx.fillStyle = sheet; ctx.fill(); mkbLine(ctx, 0.9);
    mkhWoodSlab(ctx, Wd, -47, -12, 7, 50, 26, rand);
    mkhWoodSlab(ctx, Wd, 42, 12, 5, 26, 26, rand);
  },
  table: (ctx, art, rand) => mkhTableSide(ctx, mkhWoodOf(art), rand, art.wood ? null : () => {
    const cloth = mkbC(art, 0, "#2f6fa3"), fruit = mkbC(art, 2, "#e8833a");
    ctx.beginPath(); ctx.rect(-26, -20, 52, 16); ctx.fillStyle = mkbTone(cloth, 0.08); ctx.fill(); mkbLine(ctx, 0.9);
    ctx.strokeStyle = mkbA("#ffffff", 0.7); ctx.lineWidth = 0.8; ctx.setLineDash([1.6, 1.2]); ctx.strokeRect(-23, -18, 46, 12); ctx.setLineDash([]);
    for (const [x, y, c] of [[-5, -17, fruit], [2, -19, "#d0342c"], [6, -16, "#8cc63f"], [-1, -15, "#f2c94c"]]) { ctx.beginPath(); ctx.arc(x, y, 3.6, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, x, y, 3.6, c); ctx.fill(); mkbLine(ctx, 0.7); }
    ctx.beginPath(); ctx.moveTo(-10, -15); ctx.quadraticCurveTo(0, -5, 10, -15); ctx.closePath(); ctx.fillStyle = mkbVert(ctx, -15, -9, "#f6f0e2"); ctx.fill(); mkbLine(ctx, 0.9);
  }),
  bookcase: (ctx, art, rand) => mkhBoxSide(ctx, mkbWood({ wood: "oak" }), 19, 66, 27, rand, true),
  shelf: (ctx, art, rand) => mkhBoxSide(ctx, mkhWoodOf(art), 19, 62, 30, rand, true),
  cabinet: (ctx, art, rand) => mkhBoxSide(ctx, mkhWoodOf(art), 22, 60, 30, rand, false),
  bench: (ctx, art, rand) => { const Wd = mkhWoodOf(art); mkbShadow(ctx, 24, MKH_G, 0.3); for (const x of [-16, 11]) { ctx.fillStyle = Wd.dark; ctx.fillRect(x, 18, 5, 22); } mkhWoodSlab(ctx, Wd, -19, 14, 38, 6, 44, rand); },
  chair(ctx, art, rand) {
    const Wd = mkhWoodOf(art); mkbShadow(ctx, 24, MKH_G, 0.3);
    const leg = (x, y, h) => mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(x, y, 4, h); }, Wd, [x, y, 4, h], Math.PI / 2, -0.1, rand);
    leg(-16, -42, 70); leg(14, 6, 22);
    mkhWoodSlab(ctx, Wd, -18, 14, 38, 5, 16, rand);
    leg(-18, -34, 74); leg(15, 18, 22);
    for (const y of [-31, -20, -9]) { ctx.beginPath(); ctx.moveTo(-18, y); ctx.lineTo(-13, y - 9); ctx.lineTo(-11, y - 9); ctx.lineTo(-14, y); ctx.closePath(); ctx.fillStyle = Wd.dark; ctx.fill(); }
  },
  fishtank(ctx, art, rand) {
    const Wd = mkbWood({ wood: "walnut" }), water = mkbC(art, 1, "#3fb0d0");
    mkbShadow(ctx, 28, MKH_G, 0.32);
    mkhWoodSlab(ctx, Wd, -22, 16, 40, 24, 30, rand);
    ctx.strokeStyle = mkbA(Wd.dark, 0.8); ctx.lineWidth = mkbLW(1); ctx.strokeRect(-18, 20, 32, 16);
    ctx.fillStyle = mkbLin(ctx, 0, -52, 0, -14, [[0, mkbTone(water, 0.55)], [1, mkbTone(water, 0.3)]]); ctx.fillRect(-19, -46, 34, 28);    // the water from above
    ctx.fillStyle = "rgba(255,255,255,0.35)"; for (const [x, y] of [[-10, -38], [4, -30], [-4, -24]]) { mkEllipse(ctx, x, y, 6, 1); ctx.fill(); }
    ctx.fillStyle = mkbLin(ctx, 0, -18, 0, 14, [[0, mkbTone(water, 0.2)], [1, mkbTone(water, -0.35)]]); ctx.fillRect(-19, -18, 34, 32);
    ctx.strokeStyle = "#3f9a44"; ctx.lineWidth = 2.2; for (const [px, ph] of [[-13, 22], [9, 17]]) { ctx.beginPath(); ctx.moveTo(px, 11); for (let k = 1; k <= 6; k++) ctx.lineTo(px + Math.sin(k * 1.3 + px) * 2.2, 11 - ph * k / 6); ctx.stroke(); }
    for (let i = 0; i < 24; i++) { ctx.fillStyle = ["#e8d2a0", "#c9a06a", "#f3ead6", "#d97a5a"][i % 4]; mkEllipse(ctx, -19 + rand() * 34, 13 - rand() * 3, 1.2, 0.9); ctx.fill(); }
    for (const [x, y, c] of [[-6, -7, "#f28a2a"], [3, 1, "#e84a6a"]]) { mkEllipse(ctx, x, y, 2.6, 3.4); ctx.fillStyle = mkbBall(ctx, x, y, 3.4, c); ctx.fill(); ctx.fillStyle = "#1a1410"; mkEllipse(ctx, x - 1.5, y - 0.6, 0.6, 0.6); ctx.fill(); mkEllipse(ctx, x + 1.5, y - 0.6, 0.6, 0.6); ctx.fill(); }
    ctx.strokeStyle = "rgba(210,244,255,0.95)"; ctx.lineWidth = mkbLW(1.3); ctx.strokeRect(-19, -46, 34, 28); ctx.strokeRect(-19, -18, 34, 32);
    ctx.fillStyle = "#2a2a2e"; ctx.fillRect(-20, -47, 9, 30);
  },
  toybox(ctx, art, rand) {
    const P = mkbC(art, 0, "#c8453a"), A = mkbC(art, 1, "#f2c14e"), Wd = mkbWood({ wood: "painted", c: [P] });
    mkbShadow(ctx, 30, MKH_G, 0.32);
    mkhWoodSlab(ctx, Wd, -24, -24, 5, 34, 24, rand); // the lid, open against the wall
    ctx.fillStyle = "#3a2014"; ctx.fillRect(-19, -22, 38, 32);
    for (const [x, y, s, c] of [[-8, -10, 8, "#3f7fd0"], [9, -12, 7, "#c48a4f"], [2, 0, 8, A], [-10, 4, 6, "#5aa85a"]]) { ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, x, y, s, c); ctx.fill(); mkbLine(ctx, 0.9); }
    ctx.strokeStyle = mkbTone(P, 0.15); ctx.lineWidth = 3; ctx.strokeRect(-19, -22, 38, 32);
    mkbWoodFace(ctx, () => { mkRoundRect(ctx, -21, 9, 42, 31, 3); }, Wd, [-21, 9, 42, 31], 0, 0, rand);
    ctx.fillStyle = A; mkbStar(ctx, 0, 24, 7, 3, 5); ctx.fill();
  },
  petbed(ctx, art) {
    const R = mkbC(art, 0, "#c8556a"), C = mkbC(art, 1, "#fbe6d8");
    mkbShadow(ctx, 40, MKH_G, 0.3);
    mkEllipse(ctx, 0, 16, 36, 21); ctx.fillStyle = mkbLin(ctx, -36, 0, 36, 0, [[0, mkbTone(R, 0.2)], [1, mkbTone(R, -0.15)]]); ctx.fill(); mkbLine(ctx, 1.2);
    mkEllipse(ctx, 5, 18, 25, 14); ctx.fillStyle = mkbLin(ctx, -20, 0, 30, 0, [[0, mkbTone(C, -0.18)], [1, C]]); ctx.fill(); mkbLine(ctx, 0.9);
    ctx.beginPath(); ctx.moveTo(-10, -5); ctx.bezierCurveTo(-34, -18, -46, 6, -36, 26); ctx.bezierCurveTo(-30, 38, -16, 38, -8, 35); ctx.bezierCurveTo(-24, 26, -26, 6, -10, -5); ctx.closePath(); // its high side, at the wall
    ctx.fillStyle = mkbLin(ctx, -42, 0, -10, 0, [[0, mkbTone(R, 0.25)], [1, mkbTone(R, -0.25)]]); ctx.fill(); mkbLine(ctx, 1.2);
    ctx.fillStyle = mkbA("#ffffff", 0.85); mkEllipse(ctx, -30, 16, 2.6, 3.2); ctx.fill(); for (const [x, y] of [[-26, 12], [-25, 15], [-25, 18.5], [-26, 21.5]]) { mkEllipse(ctx, x, y, 1.1, 1.1); ctx.fill(); }
  },
  cattree: (ctx, art, rand) => MKH_DRAW.cattree(ctx, art, rand),
};
// By the wall nearest to us: we see its back.
const MKH_BACK = {
  sofa(ctx, art) {
    const F = mkbC(art, 0, "#3f6fa8");
    mkbShadow(ctx, 52, MKH_G, 0.32);
    for (const x of [-43, 39]) { ctx.fillStyle = "#4a2e1a"; ctx.fillRect(x, 33, 4, 7); }
    mkhPillow(ctx, -26, -21, 8, mkbC(art, 1, "#f2c14e"), -0.18, true); mkhPillow(ctx, 24, -21, 8, mkbC(art, 2, "#e8836a"), 0.16);
    for (const s of [-1, 1]) mkhSlab(ctx, s < 0 ? -51 : 40, 0, 11, 34, 14, mkbTone(F, -0.06), 5);
    mkhSlab(ctx, -44, -14, 88, 48, 8, F, 7);
    ctx.strokeStyle = mkbA(mkbTone(F, -0.45), 0.55); ctx.lineWidth = mkbLW(1); for (const x of [-15, 15]) { ctx.beginPath(); ctx.moveTo(x, -10); ctx.lineTo(x, 31); ctx.stroke(); }
    ctx.setLineDash([2, 2]); ctx.beginPath(); ctx.moveTo(-40, 27); ctx.lineTo(40, 27); ctx.stroke(); ctx.setLineDash([]);
  },
  armchair(ctx, art) {
    const F = mkbC(art, 0, "#4f8a5a");
    mkbShadow(ctx, 38, MKH_G, 0.32);
    for (const x of [-28, 24]) { ctx.fillStyle = "#4a2e1a"; ctx.fillRect(x, 32, 4, 8); }
    for (const s of [-1, 1]) mkhSlab(ctx, s < 0 ? -37 : 27, 2, 10, 31, 12, mkbTone(F, -0.06), 5);
    ctx.beginPath(); ctx.moveTo(-30, 34); ctx.lineTo(-30, -18); ctx.bezierCurveTo(-30, -40, 30, -40, 30, -18); ctx.lineTo(30, 34); ctx.closePath();
    ctx.fillStyle = mkbLin(ctx, 0, -36, 0, 34, [[0, mkbTone(F, 0.2)], [1, mkbTone(F, -0.3)]]); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.strokeStyle = mkbA(mkbTone(F, -0.45), 0.5); ctx.lineWidth = mkbLW(1); ctx.beginPath(); ctx.moveTo(0, -32); ctx.lineTo(0, 32); ctx.stroke();
    ctx.setLineDash([2, 2]); ctx.beginPath(); ctx.moveTo(-26, 27); ctx.lineTo(26, 27); ctx.stroke(); ctx.setLineDash([]);
  },
  bed(ctx, art, rand) { // the head of the bed is near us
    const B = mkbC(art, 0, "#8a6ac0"), sheet = mkbC(art, 1, "#fbf8f1"), Wd = mkbWood({ wood: "oak" }), star = mkbC(art, 3, "#f2c14e");
    mkbShadow(ctx, 50, MKH_G, 0.32);
    mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(-40, -44, 80, 6); }, Wd, [-40, -44, 80, 6], 0, 0, rand);
    mkRoundRect(ctx, -40, -38, 80, 34, 3); ctx.fillStyle = mkbLin(ctx, 0, -38, 0, -4, [[0, mkbTone(B, -0.05)], [1, mkbTone(B, 0.22)]]); ctx.fill(); mkbLine(ctx, 1.2);
    ctx.fillStyle = mkbA(star, 0.9); for (let i = 0; i < 9; i++) { mkbStar(ctx, -31 + (i % 5) * 15.5 + (i > 4 ? 8 : 0), -30 + (i > 4 ? 13 : 0), 2.8, 1.2, 5); ctx.fill(); }
    mkRoundRect(ctx, -41, -9, 82, 18, 2); ctx.fillStyle = sheet; ctx.fill(); mkbLine(ctx, 1);
    mkhCushion(ctx, -34, -6, 31, 13, 5, "#ffffff"); mkhCushion(ctx, 3, -6, 31, 13, 5, "#ffffff");
    mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.moveTo(-43, 40); ctx.lineTo(-43, 8); ctx.quadraticCurveTo(0, -8, 43, 8); ctx.lineTo(43, 40); ctx.closePath(); }, Wd, [-43, 0, 86, 40], 0, -0.02, rand);
    ctx.beginPath(); ctx.moveTo(-36, 35); ctx.lineTo(-36, 13); ctx.quadraticCurveTo(0, 0, 36, 13); ctx.lineTo(36, 35); ctx.closePath(); ctx.strokeStyle = mkbA(Wd.dark, 0.6); ctx.lineWidth = mkbLW(1.2); ctx.stroke();
  },
  bookcase: (ctx, art, rand) => mkhBoxBack(ctx, mkbWood({ wood: "oak" }), 54, 80, rand),
  shelf: (ctx, art, rand) => mkhBoxBack(ctx, mkhWoodOf(art), 66, 74, rand),
  cabinet: (ctx, art, rand) => mkhBoxBack(ctx, mkhWoodOf(art), 68, 70, rand),
  chair(ctx, art, rand) {
    const Wd = mkhWoodOf(art); mkbShadow(ctx, 26, MKH_G, 0.3);
    mkhWoodSlab(ctx, Wd, -19, 12, 38, 5, 12, rand);
    for (const x of [-20, 16]) mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(x, -38, 4.5, 78); }, Wd, [x, -38, 5, 78], Math.PI / 2, 0, rand);
    for (const y of [-36, -22, -8]) mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(-17, y, 34, 6); }, Wd, [-17, y, 34, 6], 0, 0.06, rand);
  },
  toybox(ctx, art, rand) {
    const P = mkbC(art, 0, "#c8453a"), Wd = mkbWood({ wood: "painted", c: [P] });
    mkbShadow(ctx, 36, MKH_G, 0.32);
    mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.moveTo(-28, 8); ctx.lineTo(28, 8); ctx.lineTo(31, -18); ctx.lineTo(-31, -18); ctx.closePath(); }, Wd, [-31, -18, 62, 26], 0, 0.12, rand);
    mkbWoodFace(ctx, () => { mkRoundRect(ctx, -32, 6, 64, 34, 3); }, Wd, [-32, 6, 64, 34], 0, -0.06, rand);
    for (const x of [-18, 12]) { ctx.fillStyle = "#c9a043"; mkRoundRect(ctx, x, 2, 6, 9, 1); ctx.fill(); mkbLine(ctx, 0.8); }
  },
};

// The home drawings, with art.face = "side" | "back" | nothing (from the front).
const mkhFront = MK_ART.home;
const mkhTurned = mkbKind(function (ctx, art, rand) { (art.face === "back" ? MKH_BACK : MKH_SIDE)[art.type](ctx, art, rand); });
MK_ART.home = function (ctx, size, art, rand) { return (art && art.face && (art.face === "back" ? MKH_BACK : MKH_SIDE)[art.type] ? mkhTurned : mkhFront)(ctx, size, art, rand); };

// What a thing looks like in the house, and which way: { extra: changes to its picture, flip: turned over }.
function mkHouseLook(it, face) {
  const shop = MK_HOME_PETSHOP[it.id], art = shop ? shop.art(it) : it.art, type = art && art.type;
  const own = art && (art.art === "home" || art.art === "furniture");
  if (own && face === "up" && MKH_BACK[type]) return { extra: { ...art, art: "home", face: "back" }, flip: false };
  if (own && (face === "left" || face === "right") && MKH_SIDE[type]) return { extra: { ...art, art: "home", face: "side" }, flip: face === "left" };
  return { extra: shop ? art : null, flip: false };
}
// Which way a floor place faces: "down" (to us), "right" (it stands by the left wall), "left" (by the right wall), "up".
function mkHouseFaceOf(P, tiles) {
  const inside = (x, y) => P.rooms.some((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
  const [a, b] = tiles[0], r = P.rooms.find((q) => a >= q.x && a < q.x + q.w && b >= q.y && b < q.y + q.h);
  if (!r || tiles.some(([, y]) => y === r.y)) return "down";
  const one = tiles.every(([x]) => x === a);
  if (one && !inside(a - 1, b)) return "right";
  if (one && !inside(a + 1, b)) return "left";
  return tiles.some(([, y]) => y === r.y + r.h - 1) ? "up" : "down";
}

// ════════ 3. MORE PLACES ════════

// floor: [x of the middle, foot, biggest size, squares]; wall: [x, the row of the room under it] (like the plans).
const MK_HOUSE_MORE = {
  small: { floor: [
    [1.55, 11.92, 160, [[1, 11]]], [1.55, 10.92, 160, [[1, 10]]], [1.55, 9.92, 160, [[1, 9]]], [3.5, 8.92, 145, [[3, 8]]], [2.5, 12.92, 145, [[2, 12]]], [5.5, 12.92, 145, [[5, 12]]], [3.5, 12.92, 145, [[3, 12]]], [11.45, 11.92, 160, [[11, 11]]], [11.45, 10.92, 160, [[11, 10]]], [10.5, 12.92, 145, [[10, 12]]], [9.5, 12.92, 145, [[9, 12]]], [8.5, 10.92, 145, [[8, 10]]], [6.45, 3.92, 160, [[6, 3]]], [1.55, 4.92, 160, [[1, 4]]], [3.5, 2.92, 145, [[3, 2]]], [4.5, 2.92, 145, [[4, 2]]], [3.5, 5.92, 145, [[3, 5]]], [11.45, 4.92, 160, [[11, 4]]], [10.5, 5.92, 145, [[10, 5]]]],
    wall: [[8.6, 2], [9.8, 2], [11, 2]] },
  medium: { floor: [
    [1.55, 11.92, 160, [[1, 11]]], [1.55, 10.92, 160, [[1, 10]]], [8.45, 9.92, 160, [[8, 9]]], [1.55, 9.92, 160, [[1, 9]]], [2.5, 12.92, 145, [[2, 12]]], [5.5, 12.92, 145, [[5, 12]]], [3.5, 12.92, 145, [[3, 12]]], [15.45, 10.92, 160, [[15, 10]]], [15.45, 11.92, 160, [[15, 11]]], [12.5, 12.92, 145, [[12, 12]]], [13.5, 12.92, 145, [[13, 12]]], [14.5, 12.92, 145, [[14, 12]]], [9.45, 3.92, 160, [[9, 3]]], [1.55, 2.92, 160, [[1, 2]]], [7.5, 2.92, 145, [[7, 2]]], [5.5, 2.92, 145, [[5, 2]]], [4.5, 2.92, 145, [[4, 2]]], [5.5, 5.92, 145, [[5, 5]]], [3.5, 5.92, 145, [[3, 5]]], [15.45, 4.92, 160, [[15, 4]]], [14.5, 2.92, 145, [[14, 2]]]],
    wall: [[11.6, 2]] },
  big: { floor: [
    [1.55, 11.92, 160, [[1, 11]]], [10.45, 9.92, 160, [[10, 9]]], [1.55, 10.92, 160, [[1, 10]]], [1.55, 9.92, 160, [[1, 9]]], [8.5, 8.92, 145, [[8, 8]]], [2.5, 12.92, 145, [[2, 12]]], [7.5, 12.92, 145, [[7, 12]]], [17.45, 12.92, 160, [[17, 12]]], [17.45, 9.92, 160, [[17, 9]]], [13.5, 12.92, 145, [[13, 12]]], [14.5, 12.92, 145, [[14, 12]]], [15.5, 10.92, 145, [[15, 10]]], [19.55, 9.92, 160, [[19, 9]]], [23.45, 10.92, 160, [[23, 10]]], [23.45, 9.92, 160, [[23, 9]]], [23.45, 11.92, 160, [[23, 11]]], [19.55, 12.92, 160, [[19, 12]]], [8.45, 2.92, 160, [[8, 2]]], [1.55, 4.92, 160, [[1, 4]]], [5.5, 2.92, 145, [[5, 2]]], [3.5, 2.92, 145, [[3, 2]]], [6.5, 2.92, 145, [[6, 2]]], [4.5, 2.92, 145, [[4, 2]]], [5.5, 5.92, 145, [[5, 5]]], [14.45, 4.92, 160, [[14, 4]]], [13.5, 2.92, 145, [[13, 2]]], [16.55, 3.92, 160, [[16, 3]]], [23.45, 2.92, 160, [[23, 2]]], [16.55, 4.92, 160, [[16, 4]]], [17.5, 2.92, 145, [[17, 2]]], [20.5, 2.92, 145, [[20, 2]]], [18.5, 2.92, 145, [[18, 2]]], [19.5, 2.92, 145, [[19, 2]]]],
    wall: [[21.6, 8], [3.2, 2], [6, 2], [10.6, 2], [23.2, 2]] },
};
function mkHouseRoomOf(P, x, y) { return P.rooms.find((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) || null; }
// The extra places I can see now: the ones in use, and 2 new ones in a room where every "+" of that kind is taken.
function mkHouseShowMore(list) {
  const free = {}, seen = {};
  for (const sp of list) if (sp.room && !sp.more && !sp.it) free[sp.kind + sp.room] = (free[sp.kind + sp.room] || 0) + 1;
  return list.filter((sp) => {
    if (!sp.more || sp.it) return true;
    const k = sp.kind + sp.room;
    if (free[k]) return false;
    seen[k] = (seen[k] || 0) + 1;
    return seen[k] <= 2;
  });
}

// ════════ 4. DOORS ════════

const MK_DOOR_PRICE = 60; // (in shekels; other countries: mkLocal)

// The doorways of the house I'm in: { key, kind: "h" (through a back wall) | "v" (through a side wall), x, y, w, tiles, rooms }.
function mkHouseDoors() {
  const z = mk.zone, P = z && z.indoor && z.indoor.plan;
  if (!P || !P.rooms) return [];
  if (z.houseDoors) return z.houseDoors;
  const out = [];
  P.doorsH.forEach(([x, y, w], i) => {
    const tiles = []; for (let a = 0; a < w; a++) tiles.push([x + a, y], [x + a, y + 1]);
    out.push({ key: "h" + i, kind: "h", x, y, w, tiles, rooms: [mkHouseRoomOf(P, x, y - 1), mkHouseRoomOf(P, x, y + 2)] });
  });
  P.doorsV.forEach(([x, y], i) => out.push({ key: "v" + i, kind: "v", x, y, w: 1, tiles: [[x, y], [x, y + 1]], rooms: [mkHouseRoomOf(P, x - 1, y), mkHouseRoomOf(P, x + 1, y)] }));
  z.houseDoors = out;
  return out;
}
// What I saved about them (visiting: what the others told me).
function mkDoorsSaved() {
  if (typeof mkVisiting === "function" && mkVisiting()) return (mk.visit && mk.visit.doors) || {};
  const s = mkSave(), est = mk.zone && mk.zone.house && mk.zone.house.est;
  if (!s.doors || typeof s.doors !== "object" || Array.isArray(s.doors)) s.doors = {};
  if (!est) return {};
  return s.doors[est] || (s.doors[est] = {});
}
function mkDoorState(d) { return mkDoorsSaved()[d.key] || 0; }
function mkDoorSet(d, state) {
  const all = mkDoorsSaved();
  if (state) all[d.key] = state; else delete all[d.key];
  if (state === 2) mkDoorClear(d);
  mkStore();
  try { playSound(state === 2 ? "item" : "swish", 0.6); } catch {}
}
// A door just closed: nobody stays inside the doorway, and everyone thinks again about where to go.
function mkDoorClear(d) {
  const t = MK.tile;
  for (const st of mkh.pets.values()) {
    const tx = Math.floor(st.x / t), ty = Math.floor(st.y / t);
    if (d.tiles.some(([a, b]) => a === tx && b === ty)) {
      const to = d.kind === "h" ? [tx, ty === d.y ? d.y - 1 : d.y + 2] : [st.x < (d.x + 0.5) * t ? d.x - 1 : d.x + 1, ty];
      st.x = (to[0] + 0.5) * t; st.y = (to[1] + 0.7) * t;
    }
    if (st.going) { st.going = false; st.route = null; st.target = null; st.pose = "sit"; st.until = mkh.t + 0.3 + Math.random(); }
  }
}
function mkDoorsClosed() { return mkHouseDoors().filter((d) => mkDoorState(d) === 2); }
// Do something while the closed doors are walls (for the pets' way: mkPath asks z.solid).
function mkWithDoorsShut(go) {
  const z = mk.zone, tiles = mkDoorsClosed().flatMap((d) => d.tiles.map(([x, y]) => y * z.w + x)), was = tiles.map((i) => z.solid[i]);
  for (const i of tiles) z.solid[i] = 1;
  try { return go(); } finally { tiles.forEach((i, k) => { z.solid[i] = was[k]; }); }
}
// The parts of the house the pets can walk in right now: { at: a number per square (-1 = nobody), tiles: [squares of part 0, 1…] }.
function mkHouseRegions() {
  const z = mk.zone, key = mkDoorsClosed().map((d) => d.key).join() + "|" + mkh.solidKey;
  if (mkh.regions && mkh.regions.key === key && mkh.regions.zone === z) return mkh.regions;
  const at = new Int8Array(z.w * z.h).fill(-1), tiles = [];
  mkWithDoorsShut(() => {
    for (let y = 0; y < z.h; y++) for (let x = 0; x < z.w; x++) {
      if (at[y * z.w + x] >= 0 || mkSolid(z, x, y)) continue;
      const id = tiles.length, mine = [[x, y]]; at[y * z.w + x] = id;
      for (let i = 0; i < mine.length; i++) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = mine[i][0] + dx, b = mine[i][1] + dy;
        if (a < 0 || b < 0 || a >= z.w || b >= z.h || at[b * z.w + a] >= 0 || mkSolid(z, a, b)) continue;
        at[b * z.w + a] = id; mine.push([a, b]);
      }
      tiles.push(mine);
    }
  });
  mkh.regions = { key, zone: z, at, tiles };
  return mkh.regions;
}
// Which part a spot belongs to (a spot on furniture: the part right next to it), or -1.
function mkHouseRegionAt(x, y) {
  const z = mk.zone, R = mkHouseRegions(), tx = Math.floor(x / MK.tile), ty = Math.floor(y / MK.tile);
  for (const [dx, dy] of [[0, 0], [0, 1], [-1, 0], [1, 0], [0, -1], [-1, 1], [1, 1]]) {
    const a = tx + dx, b = ty + dy;
    if (a >= 0 && b >= 0 && a < z.w && b < z.h && R.at[b * z.w + a] >= 0) return R.at[b * z.w + a];
  }
  return -1;
}
// A free spot on the floor for a pet: in the part of the house where it is now, or (room) in that room.
function mkHousePetSpot(H, from, room) {
  const R = mkHouseRegions(), t = MK.tile, P = mk.zone.indoor && mk.zone.indoor.plan, front = P && P.door;
  let list = from ? R.tiles[mkHouseRegionAt(from.x, from.y)] || [] : R.tiles.flat();
  list = list.filter(([x, y]) => !(front && x === front[0] && y === front[1]));
  if (room && P) { const r = P.rooms.find((q) => q.id === room); const inIt = r ? list.filter(([x, y]) => mkHouseRoomOf(P, x, y) === r) : []; if (inIt.length) list = inIt; }
  if (!list.length) return null;
  const [x, y] = list[Math.floor(Math.random() * list.length)];
  return [(x + 0.2 + Math.random() * 0.6) * t, (y + 0.55 + Math.random() * 0.3) * t];
}
// I leave a pet at home while I'm inside: it starts from where it stands now, and this is its room.
function mkPetDrop(pet) {
  if (!mkInHouse()) return;
  const P = mk.zone.indoor && mk.zone.indoor.plan, t = MK.tile, on = (mk.petsPos || []).find((p) => p.pet === pet);
  const roomAt = (x, y) => (P && P.rooms ? mkHouseRoomOf(P, Math.floor(x / t), Math.floor(y / t)) : null);
  const r = roomAt(mk.me.x, mk.me.y) || roomAt(mk.me.x, mk.me.y - t); // (- t: I stand in the front door)
  // (it stands in another room, a doorway or a wall right now? then next to me)
  const at = on && !mkSolid(mk.zone, Math.floor(on.x / t), Math.floor(on.y / t)) && roomAt(on.x, on.y) === r ? [on.x, on.y] : [mk.me.x, mk.me.y];
  mkh.drops = mkh.drops || new Map();
  mkh.pets.delete(pet);
  mkh.drops.set(pet, at);
  if (r) pet.room = r.id;
}
// Where a pet starts when I come in: where I left it, else in its room while there are closed doors, else anywhere.
function mkHousePetStart(H, pet) {
  const drop = mkh.drops && mkh.drops.get(pet);
  if (drop) { mkh.drops.delete(pet); return drop; }
  return mkHousePetSpot(H, null, mkDoorsClosed().length ? pet.room : null);
}
// Remember which room a pet is in (saved with the next save).
function mkHousePetRoom(pet, st) {
  const P = mk.zone.indoor && mk.zone.indoor.plan;
  if (!P || !P.rooms || !mkInHouse()) return;
  const r = mkHouseRoomOf(P, Math.floor(st.x / MK.tile), Math.floor(st.y / MK.tile));
  if (r) pet.room = r.id;
}

// ---------- Drawing the doors ----------

function mkDoorOpenNow(d) { // (a closed one opens while I'm in the doorway or right next to it)
  if (mkDoorState(d) !== 2) return true;
  const t = MK.tile, mx = mk.me.x / t, my = mk.me.y / t;
  return mx > d.x - 0.75 && mx < d.x + d.w + 0.75 && my > d.y - 0.75 && my < d.y + 2.75;
}
function mkDoorLeaf(ctx, x, y, w, h, knob) { // a door seen from the front: (x, y) = its top left corner
  const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, "#b57a44"); g.addColorStop(0.5, "#a56c3a"); g.addColorStop(1, "#8f5a2e");
  ctx.fillStyle = g; mkRoundRect(ctx, x, y, w, h, 2); ctx.fill(); ctx.strokeStyle = "#5a3518"; ctx.lineWidth = 1.6; ctx.stroke();
  if (w > 16) {
    for (const [a, b] of [[0.08, 0.38], [0.54, 0.38]]) {
      ctx.fillStyle = "rgba(60,30,10,0.22)"; ctx.fillRect(x + w * 0.17, y + h * a, w * 0.66, h * b);
      ctx.strokeStyle = "rgba(255,225,180,0.4)"; ctx.lineWidth = 1; ctx.strokeRect(x + w * 0.17 + 0.5, y + h * a + 0.5, w * 0.66, h * b);
    }
    ctx.fillStyle = "#f2c94c"; ctx.beginPath(); ctx.arc(knob < 0 ? x + w * 0.09 : x + w * 0.91, y + h * 0.52, 2.4, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#7a5a10"; ctx.lineWidth = 0.8; ctx.stroke();
  }
}
function mkDoorSprites(sprites, ctx) {
  const t = MK.tile, mine = mkInHouse();
  for (const d of mkHouseDoors()) {
    const state = mkDoorState(d), x = d.x * t, y = d.y * t, w = d.w * t, foot = (d.y + 2) * t;
    if (!state) {
      if (mine) sprites.push({ y: y + 1, draw: () => { // an empty doorway: a small door with a "+"
        const [px, py] = mkDoorPlus(d), s = t * 0.3, pulse = 0.75 + 0.2 * Math.sin(mk.time * 2.4);
        ctx.save(); ctx.globalAlpha = pulse;
        ctx.fillStyle = "#fffaec"; ctx.beginPath(); ctx.arc(px, py, s * 0.86, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "rgba(60,40,20,0.5)"; ctx.lineWidth = 1.4; ctx.stroke();
        mkDoorLeaf(ctx, px - s * 0.5, py - s * 0.52, s * 0.62, s * 1.04, 1);
        ctx.strokeStyle = "#2f7d4f"; ctx.lineWidth = 2.4; ctx.lineCap = "round"; const cx = px + s * 0.45, r = s * 0.27;
        ctx.beginPath(); ctx.moveTo(cx - r, py); ctx.lineTo(cx + r, py); ctx.moveTo(cx, py - r); ctx.lineTo(cx, py + r); ctx.stroke(); ctx.restore();
      } });
      continue;
    }
    const open = mkDoorOpenNow(d), h = t * 1.5;
    if (d.kind === "h") sprites.push({ y: foot - 3, draw: () => {
      if (open) { for (const [a, k] of [[x + 1, 1], [x + w - t * 0.17 - 1, -1]]) mkDoorLeaf(ctx, a, foot - h, t * 0.17, h + 2, k); return; }
      ctx.fillStyle = "rgba(30,18,8,0.25)"; ctx.fillRect(x, foot - 3, w, 5);
      mkDoorLeaf(ctx, x + 1, foot - h, w / 2 - 1, h, 1); mkDoorLeaf(ctx, x + w / 2, foot - h, w / 2 - 1, h, -1);
    } });
    else if (open) sprites.push({ y: y + t * 0.62, draw: () => mkDoorLeaf(ctx, x + t * 0.7, y + t * 0.6 - h, t * 0.86, h, 1) });
    else sprites.push({ y: foot - 3, draw: () => { // seen from its narrow side: its top, and its end nearest to us
      const a = x + t * 0.4, ww = t * 0.2, end = foot - t * 1.05;
      ctx.fillStyle = "rgba(30,18,8,0.22)"; ctx.fillRect(a + ww, y + t * 0.6, 5, t * 1.4);
      ctx.fillStyle = "#c98f58"; ctx.fillRect(a, y - t * 0.45, ww, end - y + t * 0.45); ctx.strokeStyle = "#5a3518"; ctx.lineWidth = 1.6; ctx.strokeRect(a, y - t * 0.45, ww, end - y + t * 0.45);
      mkDoorLeaf(ctx, a, end, ww, t * 1.05, 1);
      ctx.fillStyle = "#f2c94c"; ctx.beginPath(); ctx.arc(a + ww + 1.5, end + t * 0.42, 2.4, 0, Math.PI * 2); ctx.fill();
    } });
  }
}
function mkDoorPlus(d) { const t = MK.tile; return d.kind === "h" ? [(d.x + d.w / 2) * t, (d.y + 0.42) * t] : [(d.x + 0.5) * t, (d.y + 0.28) * t]; }

// ---------- Tapping a door ----------

function mkDoorTap(wx, wy) {
  if (!mkInHouse()) return false;
  const t = MK.tile;
  for (const d of mkHouseDoors()) {
    const state = mkDoorState(d), x = d.x * t, y = d.y * t, w = d.w * t, foot = (d.y + 2) * t;
    if (!state) {
      const [px, py] = mkDoorPlus(d);
      if (Math.hypot(wx - px, wy - py) < t * 0.38) { mkDoorsOpen(); return true; }
      continue;
    }
    const shut = !mkDoorOpenNow(d), inBox = (a, b, c, e) => wx >= a && wx <= c && wy >= b && wy <= e;
    const hit = d.kind === "h"
      ? shut ? inBox(x, foot - t * 1.5, x + w, foot) : inBox(x - t * 0.15, foot - t * 1.5, x + t * 0.35, foot) || inBox(x + w - t * 0.35, foot - t * 1.5, x + w + t * 0.15, foot)
      : shut ? inBox(x + t * 0.1, y - t * 0.4, x + t * 0.9, foot) : inBox(x + t * 0.65, y - t * 0.9, x + t * 1.6, y + t * 0.6);
    if (!hit) continue;
    mkDoorToggle(d);
    return true;
  }
  return false;
}
function mkDoorToggle(d) {
  const shut = mkDoorState(d) !== 2;
  mkDoorSet(d, shut ? 2 : 1);
  if (shut) mkHint("🚪 Closed. Pets stay in. You can still walk through.", "🚪 סָגוּר. הַחַיּוֹת נִשְׁאָרוֹת בִּפְנִים. אַתֶּם יְכוֹלִים לַעֲבֹר.");
  else mkHint("🚪 Open. Pets can walk through.", "🚪 פָּתוּחַ. הַחַיּוֹת יְכוֹלוֹת לַעֲבֹר.");
}
// 🚪 All the doorways of my house: put a door in, open or close it, take it away.
function mkDoorsOpen() {
  const panel = mkPanel("🚪", "Doors", "דְּלָתוֹת"), body = panel.querySelector(".mk-panel-body");
  const tip = mkNode("p", "mk-panel-sub"); setBilingual(tip, "A closed door keeps your pets in the room.", "דֶּלֶת סְגוּרָה שׁוֹמֶרֶת אֶת הַחַיּוֹת בַּחֶדֶר."); body.append(tip);
  const price = mkLocal(MK_DOOR_PRICE), cost = mkDigits(price);
  const lang = mkLang(), g = mkGlossLang();
  for (const d of mkHouseDoors()) {
    const r = mkNode("div", "mk-row"), mid = mkNode("div", "mk-row-mid"), state = mkDoorState(d);
    const name = (l) => d.rooms.map((q) => { const N = q && MK_ROOM_NAMES[q.id]; return N ? `${N.icon} ${N[l] || N.en}` : ""; }).join(" ↔ ");
    mid.append(mkTwo(mkNode("b"), { t: name(lang), n: name(g) })); r.append(mid);
    const add = (en, he, on, go) => { const b = mkNode("button", "mk-mini" + (on ? " on" : "")); b.type = "button"; setBilingual(b, en, he); b.addEventListener("click", () => { go(); mkDoorsOpen(); }); r.append(b); };
    if (!state) add(`🚪 Put a door: ${cost}`, `🚪 לָשִׂים דֶּלֶת: ${cost}`, false, () => {
      if (mkSave().money < price) { mkHint("Not enough money for a door.", "אֵין מַסְפִּיק כֶּסֶף לְדֶלֶת."); return; }
      mkMoney(-price); mkSave().stats.spent = (mkSave().stats.spent || 0) + price;
      mkDoorSet(d, 1);
      mkHint("🚪 Tap the door to close it.", "🚪 לוֹחֲצִים עַל הַדֶּלֶת כְּדֵי לִסְגֹּר אוֹתָהּ.");
    });
    else {
      add("Open", "פְּתוּחָה", state === 1, () => mkDoorSet(d, 1));
      add("Closed", "סְגוּרָה", state === 2, () => mkDoorSet(d, 2));
      add("✕ Take it away", "✕ לְהוֹרִיד", false, () => { mkDoorSet(d, 0); mkMoney(price); mkStore(); });
    }
    body.append(r);
  }
}
