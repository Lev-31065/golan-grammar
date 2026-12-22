// market-art.js — MARKET TRADERS: every item is drawn by code (Daniel 2026-12-22: "all of the visuals need to be WAY better
// including the items"). An item's `art` says what it is: { art: "produce", shape: "tomato", c: ["#d62f1f"], n: 3 } …
// The drawings live in market-art-a.js (food, plants, beauty, wood, materials, pet things) and market-art-b.js (jewelry, coins,
// pottery, cloth, clothes, furniture, books, toys, objects, art). Rocks and shells are still market-draw.js's.
// The kinds and their shapes are listed in each file. Missing art → the item's emoji, as before.

// kind → function (ctx, size, art, rand): draws centered on (0, 0), inside a size × size box, with its own little shadow.
const MK_ART = {};

// Draw an item's art at (x, y), size = the box it fits in. seed = the item's id (so it always looks the same).
function mkDrawArt(ctx, x, y, size, art, seed) {
  if (!art) return false;
  const kind = art.art || "stone";
  if (kind === "stone" || kind === "crystal" || kind === "fossil") { mkDrawStone(ctx, x, y, size, art, seed); return true; }
  if (kind === "shell") { mkDrawShell(ctx, x, y, size, art, seed); return true; }
  const draw = MK_ART[kind];
  if (!draw) return false;
  ctx.save();
  ctx.translate(x, y);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  try { draw(ctx, size, art, mkRand(String(seed || kind) + kind)); }
  catch (error) { if (typeof reportProblem === "function") reportProblem(error, "market art " + kind); }
  ctx.restore();
  return true;
}
