// market-art-a.js — MARKET TRADERS: item pictures drawn by code, part A: fruit & vegetables, spice heaps, bread, sweets,
// cheese, fish, meat, cooked food, drinks, jars, plants, Dead Sea beauty things, wood, craft materials and pet things.
// Every drawing works inside a 100 × 100 box centered on (0, 0) (we scale it to the real size), with the light coming from
// the top-left, a soft shadow under it, a gentle dark outline and a little shine. market-art.js calls these (MK_ART[kind]).

// ---------- Wood colors (market-art-b.js uses them for furniture too) ----------
// base = the wood, dark = shadows and cracks, light = the lit side, grain = the lines in the wood, bark = the outside of a log.
const MK_WOOD_COLORS = {
  pine:     { base: "#dcaa68", dark: "#a5703a", light: "#f2d39a", grain: "#b57f45", bark: "#7b4a30" },
  oak:      { base: "#b9844c", dark: "#7a5027", light: "#dbb07a", grain: "#875a2d", bark: "#5f5448" },
  carob:    { base: "#8c5333", dark: "#58301b", light: "#b47752", grain: "#62351d", bark: "#5b4a3e" },
  almond:   { base: "#c88d64", dark: "#8f573a", light: "#e8b994", grain: "#9e603e", bark: "#4f3d33" },
  olive:    { base: "#e6cd9f", dark: "#8c6840", light: "#f7e9cb", grain: "#6b4824", bark: "#8a8376" },
  walnut:   { base: "#70492e", dark: "#40271a", light: "#9a6d4b", grain: "#382215", bark: "#6b6159" },
  cedar:    { base: "#bb663e", dark: "#7c3a1f", light: "#dc916a", grain: "#8a4426", bark: "#7a5543" },
  birch:    { base: "#f0e3c6", dark: "#c0aa82", light: "#fcf6e6", grain: "#cbb690", bark: "#f1eee6" },
  mahogany: { base: "#8f3b27", dark: "#5a1e12", light: "#b8624a", grain: "#60221a", bark: "#5e3a2a" },
  painted:  { base: "#4f90c2", dark: "#2d5f88", light: "#8cbde3", grain: "#3c76a4", bark: "#6b5a48" },
  wicker:   { base: "#d8b06e", dark: "#9a7236", light: "#f0d6a0", grain: "#b38a4b", bark: "#9a7a4a" },
};

// ---------- Color helpers ----------
// A color ("#abc", "#aabbcc" or "rgb(…)") as [r, g, b].
function mkaRGB(c) {
  const s = String(c || "#888888").trim();
  let m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(s);
  if (m) return [parseInt(m[1] + m[1], 16), parseInt(m[2] + m[2], 16), parseInt(m[3] + m[3], 16)];
  m = /^#([0-9a-f]{6})/i.exec(s);
  if (m) { const n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  m = /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i.exec(s);
  if (m) return [+m[1], +m[2], +m[3]];
  return [136, 136, 136];
}
// A color made lighter (amt > 0) or darker (amt < 0), and see-through if a < 1.
function mkaC(c, amt = 0, a = 1) {
  let [r, g, b] = mkaRGB(c);
  const to = amt > 0 ? 255 : 0, k = Math.min(1, Math.abs(amt));
  r = Math.round(r + (to - r) * k); g = Math.round(g + (to - g) * k); b = Math.round(b + (to - b) * k);
  return a < 1 ? `rgba(${r},${g},${b},${a})` : `rgb(${r},${g},${b})`;
}
// Two colors mixed (t = 0 → the first, 1 → the second).
function mkaMix(c1, c2, t, a = 1) {
  const p = mkaRGB(c1), q = mkaRGB(c2);
  const v = p.map((x, i) => Math.round(x + (q[i] - x) * t));
  return a < 1 ? `rgba(${v[0]},${v[1]},${v[2]},${a})` : `rgb(${v[0]},${v[1]},${v[2]})`;
}
// Is it a reddish color? (to pick raspberry or blueberry, and so on)
function mkaIsRed(c) { const [r, g, b] = mkaRGB(c); return r > b + 40 && r > g + 30; }

// ---------- Drawing helpers (all in the 100 × 100 box) ----------
const MKA_TAU = Math.PI * 2;

// The soft shadow on the ground under a thing.
function mkaShadow(ctx, x, y, rx, ry, a = 0.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, `rgba(50,32,20,${a})`); g.addColorStop(0.55, `rgba(50,32,20,${a * 0.55})`); g.addColorStop(1, "rgba(50,32,20,0)");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, rx, 0, MKA_TAU); ctx.fill();
  ctx.restore();
}

// Paint a shape as a round, lit thing: path() makes the path; (x, y, r) = its middle and size.
// o: hi / lo = how light / dark, rim = the dark inner edge (0 = none), lw = outline width, flat = less round.
function mkaPaint(ctx, path, col, x, y, r, o = {}) {
  const hi = o.hi === undefined ? 0.38 : o.hi, lo = o.lo === undefined ? -0.42 : o.lo;
  path();
  const g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.45, r * 0.05, x, y, r * 1.3);
  g.addColorStop(0, mkaC(col, hi)); g.addColorStop(o.flat ? 0.7 : 0.45, mkaC(col, 0)); g.addColorStop(1, mkaC(col, lo));
  ctx.fillStyle = g; ctx.fill();
  if (o.rim !== 0) {
    ctx.save(); path(); ctx.clip();
    path(); ctx.lineWidth = r * (o.rim || 0.2); ctx.strokeStyle = mkaC(col, -0.55, 0.22); ctx.stroke();
    ctx.restore();
  }
  if (o.lw !== 0) mkaLine(ctx, path, col, o.lw || 1.8);
}
// The gentle dark outline of a shape.
function mkaLine(ctx, path, col, lw = 1.8, a = 0.6) {
  path(); ctx.lineWidth = lw; ctx.strokeStyle = mkaC(col, -0.68, a); ctx.stroke();
}
// Paint with a side-to-side light (for bottles, cans, cups, logs): dark edges, a bright stripe at the left.
function mkaCyl(ctx, x0, x1, col, a = 1, k = 1) {
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, mkaC(col, -0.35 * k, a)); g.addColorStop(0.22, mkaC(col, 0.3 * k, a)); g.addColorStop(0.45, mkaC(col, 0.05, a));
  g.addColorStop(0.85, mkaC(col, -0.25 * k, a)); g.addColorStop(1, mkaC(col, -0.45 * k, a));
  return g;
}
// A top-to-bottom gradient.
function mkaVert(ctx, y0, y1, col, hi = 0.25, lo = -0.3, a = 1) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, mkaC(col, hi, a)); g.addColorStop(1, mkaC(col, lo, a));
  return g;
}
// A soft white shine.
function mkaHi(ctx, x, y, rx, ry, rot = -0.6, a = 0.6) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(0.5, `rgba(255,255,255,${a * 0.45})`); g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, rx, 0, MKA_TAU); ctx.fill();
  ctx.restore();
}
// A small sharp shine dot (for shiny things).
function mkaSpark(ctx, x, y, r, a = 0.85) {
  ctx.fillStyle = `rgba(255,255,255,${a})`;
  mkEllipse(ctx, x, y, r, r * 0.75, -0.6); ctx.fill();
}
// A curved stalk / stem (drawn twice: dark edge, then the color).
function mkaStem(ctx, x0, y0, cx, cy, x1, y1, w, col) {
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1);
  ctx.strokeStyle = mkaC(col, -0.55); ctx.lineWidth = w + 1.6; ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
  ctx.strokeStyle = mkaC(col, 0.35, 0.7); ctx.lineWidth = w * 0.35;
  ctx.beginPath(); ctx.moveTo(x0 - w * 0.2, y0); ctx.quadraticCurveTo(cx - w * 0.2, cy, x1 - w * 0.2, y1); ctx.stroke();
}
// A leaf from (x, y) pointing at angle ang, len long, w wide; bend curls it.
function mkaLeaf(ctx, x, y, len, w, ang, col, bend = 0, vein = true) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(ang);
  const path = () => {
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.25, -w * 1.1 + bend, len * 0.7, -w * 0.9 + bend, len, bend);
    ctx.bezierCurveTo(len * 0.7, w * 0.9 + bend, len * 0.25, w * 1.1 + bend, 0, 0);
    ctx.closePath();
  };
  path();
  const g = ctx.createLinearGradient(0, -w, 0, w);
  g.addColorStop(0, mkaC(col, 0.28)); g.addColorStop(0.5, col); g.addColorStop(1, mkaC(col, -0.35));
  ctx.fillStyle = g; ctx.fill();
  mkaLine(ctx, path, col, Math.max(0.8, w * 0.14));
  if (vein) {
    ctx.strokeStyle = mkaC(col, 0.4, 0.75); ctx.lineWidth = Math.max(0.5, w * 0.11);
    ctx.beginPath(); ctx.moveTo(len * 0.05, 0); ctx.quadraticCurveTo(len * 0.5, bend * 0.6, len * 0.88, bend * 0.95); ctx.stroke();
    if (len > 14) {
      ctx.lineWidth = Math.max(0.4, w * 0.06);
      for (let k = 1; k <= 3; k++) {
        const t = k / 4.2, bx = len * t, by = bend * t;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + len * 0.12, by - w * 0.55); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + len * 0.12, by + w * 0.55); ctx.stroke();
      }
    }
  }
  ctx.restore();
}
// A wobbly round path (natural, not a perfect circle).
function mkaBlobPath(ctx, x, y, rx, ry, wob, n, rand) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * MKA_TAU, k = 1 + (rand() - 0.5) * wob;
    pts.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]);
  }
  return () => mkBlob(ctx, pts);
}
// A simple circle path maker.
function mkaCirc(ctx, x, y, rx, ry = rx, rot = 0) { return () => mkEllipse(ctx, x, y, rx, ry, rot); }
// A rounded-box path maker.
function mkaBox(ctx, x, y, w, h, r) { return () => mkRoundRect(ctx, x, y, w, h, r); }
// Run fn while clipped to a path.
function mkaClip(ctx, path, fn) { ctx.save(); path(); ctx.clip(); fn(); ctx.restore(); }

// A kind's drawing function from a table of shapes: { shape: { c: [default colors], draw(ctx, c, art, rand) } }.
// key = which art field names the shape; generic = the shape to use when it is missing or unknown.
function mkaKind(table, generic, key = "shape") {
  return function (ctx, size, art, rand) {
    art = art || {};
    const name = art[key] || art.shape || art.type;
    const d = table[name] || table[generic];
    const c = d.c.slice();
    if (Array.isArray(art.c)) art.c.forEach((v, i) => { if (v) c[i] = v; });
    ctx.scale(size / 100, size / 100);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    const sh = d.sh === undefined ? [2, 38, 36, 7] : d.sh;   // the shadow on the ground (sh: false = it draws its own)
    if (sh) mkaShadow(ctx, sh[0], sh[1], sh[2], sh[3]);
    d.draw(ctx, c, art, rand || Math.random);
  };
}
// Sesame seeds sprinkled inside a path.
function mkaSesame(ctx, path, x0, y0, w, h, n, rand, col = "#f3e2b4") {
  mkaClip(ctx, path, () => {
    for (let i = 0; i < n; i++) {
      const x = x0 + rand() * w, y = y0 + rand() * h, a = rand() * 3;
      ctx.fillStyle = "rgba(90,50,10,0.35)"; mkEllipse(ctx, x + 0.4, y + 0.5, 1.5, 0.85, a); ctx.fill();
      ctx.fillStyle = col; mkEllipse(ctx, x, y, 1.4, 0.75, a); ctx.fill();
    }
  });
}

// ---------- 1. Fruit & vegetables (produce) ----------
// Each one is drawn standing on (0, 0) in about a 80 × 80 space. solo = it is alone (then some show a cut piece too).

// A round fruit body with a shine.
function mkaFruitBody(ctx, path, col, x, y, r, gloss = 0.55) {
  mkaPaint(ctx, path, col, x, y, r);
  mkaHi(ctx, x - r * 0.38, y - r * 0.42, r * 0.36, r * 0.2, -0.65, gloss);
  if (gloss > 0.5) mkaSpark(ctx, x - r * 0.5, y - r * 0.38, r * 0.07, gloss);
}
// A little star of green leaves on top (tomato, strawberry, eggplant).
function mkaCalyx(ctx, x, y, r, col, n = 5, rand) {
  ctx.save(); ctx.translate(x, y);
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / n) * MKA_TAU + 0.3 + (rand ? (rand() - 0.5) * 0.3 : 0);
    const ang = a + Math.PI / 2;
    mkaLeaf(ctx, 0, 0, r * (0.9 + (rand ? rand() * 0.3 : 0)), r * 0.26, Math.atan2(Math.sin(ang) * 0.45, Math.cos(ang)), col, 0, false);
  }
  ctx.restore();
}

const MKA_PRODUCE = {
  round: { c: ["#e8742f", "#f2b13a", "#4f9a35"], draw(ctx, c, art, rand) {
    const p = mkaCirc(ctx, 0, 3, 34, 32);
    mkaFruitBody(ctx, p, c[0], 0, 3, 34);
    mkaClip(ctx, p, () => { ctx.fillStyle = mkaC(c[1], 0, 0.35); mkEllipse(ctx, 14, -8, 18, 22, 0.4); ctx.fill(); });
    mkaStem(ctx, 0, -26, 1, -32, 3, -38, 3, "#6b4a2a");
    mkaLeaf(ctx, 3, -34, 22, 7, -0.35, c[2], -2);
  } },
  apple: { c: ["#d63a2c", "#f2c14a", "#4f9a35"], draw(ctx, c) {
    const p = () => { ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(12, -35, 40, -29, 38, 0); ctx.bezierCurveTo(37, 26, 18, 38, 8, 36);
      ctx.bezierCurveTo(4, 35, -4, 35, -8, 36); ctx.bezierCurveTo(-18, 38, -37, 26, -38, 0); ctx.bezierCurveTo(-40, -29, -12, -35, 0, -22); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], -2, 2, 38);
    mkaClip(ctx, p, () => {
      const g = ctx.createRadialGradient(24, 14, 2, 24, 14, 26); g.addColorStop(0, mkaC(c[1], 0, 0.55)); g.addColorStop(1, mkaC(c[1], 0, 0));
      ctx.fillStyle = g; ctx.fillRect(-40, -40, 80, 80);
      ctx.strokeStyle = mkaC(c[1], 0.2, 0.25); ctx.lineWidth = 1;
      for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 9, -20); ctx.quadraticCurveTo(k * 13, 5, k * 8, 34); ctx.stroke(); }
    });
    mkaHi(ctx, -17, -12, 13, 7, -0.7, 0.7); mkaSpark(ctx, -22, -11, 2.4);
    ctx.fillStyle = mkaC(c[0], -0.45, 0.5); mkEllipse(ctx, 0, -21, 6, 2.5); ctx.fill();
    mkaStem(ctx, 0, -22, 0, -32, 4, -38, 3, "#6b4a2a");
    mkaLeaf(ctx, 3, -32, 22, 7.5, -0.45, c[2], -2);
  } },
  tomato: { c: ["#e2301f", "#ff7a52", "#3f8f2f"], draw(ctx, c, art, rand) {
    const p = () => { ctx.beginPath(); ctx.moveTo(0, -24);
      ctx.bezierCurveTo(14, -30, 40, -26, 40, 2); ctx.bezierCurveTo(40, 26, 20, 34, 0, 34);
      ctx.bezierCurveTo(-20, 34, -40, 26, -40, 2); ctx.bezierCurveTo(-40, -26, -14, -30, 0, -24); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], -2, 4, 40, { hi: 0.42 });
    mkaClip(ctx, p, () => {
      ctx.strokeStyle = mkaC(c[0], -0.4, 0.3); ctx.lineWidth = 1.4;
      for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 8, -24); ctx.quadraticCurveTo(k * 22, 0, k * 14, 32); ctx.stroke(); }
    });
    mkaHi(ctx, -18, -10, 15, 8, -0.5, 0.75); mkaSpark(ctx, -24, -10, 3); mkaSpark(ctx, 20, -12, 1.6, 0.5);
    mkaCalyx(ctx, 0, -23, 15, c[2], 5, rand);
    mkaStem(ctx, 0, -23, 0, -28, 2, -31, 3.2, mkaC(c[2], -0.1));
  } },
  oval: { c: ["#7b3a80", "#c58bd0", "#4f9a35"], draw(ctx, c) {
    const p = mkaCirc(ctx, 0, 3, 29, 36, 0.25);
    mkaPaint(ctx, p, c[0], 0, 3, 36);
    mkaClip(ctx, p, () => {
      ctx.strokeStyle = mkaC(c[0], -0.45, 0.5); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-6, -32); ctx.bezierCurveTo(6, -14, 8, 14, 2, 38); ctx.stroke();
      ctx.fillStyle = mkaC(c[1], 0.3, 0.22); mkEllipse(ctx, -10, -4, 14, 24, 0.3); ctx.fill();
    });
    mkaHi(ctx, -12, -14, 10, 6, -1, 0.55);
    mkaStem(ctx, -6, -31, -6, -37, -2, -41, 2.6, "#6b4a2a");
    mkaLeaf(ctx, -3, -38, 18, 6, -0.2, c[2], -2);
  } },
  long: { c: ["#3f7c2b", "#a9cf6a", "#5d8f3a"], draw(ctx, c, art, rand) {
    ctx.save(); ctx.rotate(-0.55);
    const p = () => { ctx.beginPath(); ctx.moveTo(-42, -4); ctx.bezierCurveTo(-42, -14, -20, -13, 0, -13); ctx.bezierCurveTo(26, -13, 42, -12, 43, 0);
      ctx.bezierCurveTo(43, 12, 24, 12, 0, 12); ctx.bezierCurveTo(-22, 12, -42, 8, -42, -4); ctx.closePath(); };
    p(); ctx.fillStyle = mkaVert(ctx, -13, 12, c[0], 0.3, -0.4); ctx.fill();
    mkaClip(ctx, p, () => {
      ctx.strokeStyle = mkaC(c[1], 0, 0.4); ctx.lineWidth = 2.2;
      for (const y of [-7, -1, 5]) { ctx.beginPath(); ctx.moveTo(-40, y * 0.8); ctx.bezierCurveTo(-10, y, 10, y, 42, y * 0.8); ctx.stroke(); }
      ctx.fillStyle = mkaC(c[1], 0.3, 0.6);
      for (let i = 0; i < 26; i++) { mkEllipse(ctx, -38 + rand() * 78, -10 + rand() * 20, 0.9, 0.7); ctx.fill(); }
      ctx.fillStyle = "rgba(255,255,255,0.35)"; mkEllipse(ctx, -2, -7, 32, 3); ctx.fill();
    });
    mkaLine(ctx, p, c[0]);
    ctx.fillStyle = mkaC(c[2], -0.1); mkEllipse(ctx, 43, 0, 3, 5); ctx.fill();
    mkaStem(ctx, -42, -3, -46, -3, -48, -6, 4, mkaC(c[2], -0.15));
    ctx.restore();
  } },
  banana: { c: ["#f5cf3a", "#8ab83a", "#6b4a2a"], draw(ctx, c) {
    const one = (dy, rot) => {
      ctx.save(); ctx.translate(0, dy); ctx.rotate(rot);
      const p = () => { ctx.beginPath(); ctx.moveTo(-34, -14); ctx.bezierCurveTo(-26, 18, 16, 20, 38, -10);
        ctx.lineTo(37, -15); ctx.bezierCurveTo(14, 4, -20, 2, -28, -18); ctx.closePath(); };
      p(); const g = ctx.createLinearGradient(0, -12, 0, 16);
      g.addColorStop(0, mkaC(c[0], 0.35)); g.addColorStop(0.5, c[0]); g.addColorStop(1, mkaC(c[0], -0.3)); ctx.fillStyle = g; ctx.fill();
      mkaClip(ctx, p, () => {
        ctx.strokeStyle = mkaC(c[0], -0.35, 0.45); ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(-30, -14); ctx.bezierCurveTo(-20, 8, 14, 10, 37, -12); ctx.stroke();
        const gg = ctx.createLinearGradient(-36, 0, -18, 0); gg.addColorStop(0, mkaC(c[1], 0, 0.8)); gg.addColorStop(1, mkaC(c[1], 0, 0));
        ctx.fillStyle = gg; ctx.fillRect(-40, -20, 24, 40);
        ctx.fillStyle = "rgba(90,55,20,0.45)";
        for (const [x, y] of [[4, 8], [14, 4], [-6, 6], [22, -1]]) { mkEllipse(ctx, x, y, 1.2, 0.9); ctx.fill(); }
      });
      mkaLine(ctx, p, c[0]);
      ctx.fillStyle = "#4a3320"; mkEllipse(ctx, 37.5, -12.5, 2.2, 3, 0.4); ctx.fill();
      ctx.restore();
    };
    one(-8, -0.12); one(0, 0); one(9, 0.1);
    mkaStem(ctx, -31, -18, -36, -24, -38, -30, 6, mkaMix(c[1], c[2], 0.5));
    ctx.fillStyle = c[2]; mkEllipse(ctx, -38, -30, 3.4, 2.4); ctx.fill();
  } },
  pear: { c: ["#b9c94a", "#d9893a", "#4f9a35"], draw(ctx, c, art, rand) {
    const p = () => { ctx.beginPath(); ctx.moveTo(0, -30); ctx.bezierCurveTo(9, -30, 10, -14, 16, -4); ctx.bezierCurveTo(31, 10, 29, 37, 0, 37);
      ctx.bezierCurveTo(-29, 37, -31, 10, -16, -4); ctx.bezierCurveTo(-10, -14, -9, -30, 0, -30); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], -2, 10, 34);
    mkaClip(ctx, p, () => {
      const g = ctx.createRadialGradient(18, 18, 2, 18, 18, 22); g.addColorStop(0, mkaC(c[1], 0, 0.5)); g.addColorStop(1, mkaC(c[1], 0, 0));
      ctx.fillStyle = g; ctx.fillRect(-40, -40, 80, 80);
      ctx.fillStyle = mkaC(c[0], -0.5, 0.35);
      for (let i = 0; i < 30; i++) { mkEllipse(ctx, -24 + rand() * 48, -24 + rand() * 58, 0.7, 0.7); ctx.fill(); }
    });
    mkaHi(ctx, -12, 4, 9, 14, 0.2, 0.55);
    mkaStem(ctx, 0, -29, 1, -36, 6, -41, 3, "#6b4a2a");
    mkaLeaf(ctx, 3, -36, 20, 6.5, -0.5, c[2], -2);
  } },
  heart: { c: ["#e0263a", "#ffe58a", "#3f9a35"], draw(ctx, c, art, rand) {
    // a strawberry
    const p = () => { ctx.beginPath(); ctx.moveTo(0, 38); ctx.bezierCurveTo(-18, 32, -36, 4, -32, -14); ctx.bezierCurveTo(-28, -28, -10, -26, 0, -24);
      ctx.bezierCurveTo(10, -26, 28, -28, 32, -14); ctx.bezierCurveTo(36, 4, 18, 32, 0, 38); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], -2, 2, 36, { hi: 0.4 });
    mkaClip(ctx, p, () => {
      for (let row = 0; row < 7; row++) {
        const y = -16 + row * 7.6, half = 30 - row * 3.6;
        for (let x = -half + (row % 2) * 4; x <= half; x += 8.5) {
          ctx.fillStyle = mkaC(c[0], -0.45, 0.6); mkEllipse(ctx, x, y + 0.6, 1.9, 2.4); ctx.fill();
          ctx.fillStyle = c[1]; mkEllipse(ctx, x, y, 1.1, 1.7); ctx.fill();
        }
      }
    });
    mkaHi(ctx, -15, -8, 11, 6, -0.6, 0.65);
    mkaCalyx(ctx, 0, -23, 16, c[2], 6, rand);
    mkaStem(ctx, 0, -24, 1, -31, 4, -36, 3, mkaC(c[2], -0.1));
  } },
  grapes: { c: ["#6d2b72", "#b77ec0", "#5f9a3a"], draw(ctx, c, art, rand) {
    mkaStem(ctx, 2, -22, 2, -34, 8, -40, 3, "#7a5a32");
    mkaLeaf(ctx, 6, -34, 24, 10, -0.15, c[2], -3);
    const rows = [[-15, 4], [-3, 4], [9, 3], [20, 3], [30, 2], [39, 1]];
    rows.forEach(([y, n], ri) => {
      for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) / 2) * 14 + (rand() - 0.5) * 3 - ri * 0.8, yy = y - 12 + (rand() - 0.5) * 3, r = 8.2;
        const col = mkaC(c[0], (rand() - 0.5) * 0.15);
        mkaPaint(ctx, mkaCirc(ctx, x, yy, r, r * 1.08), col, x, yy, r, { lw: 1.3, rim: 0.25 });
        ctx.fillStyle = mkaC(c[1], 0.3, 0.25); mkEllipse(ctx, x + 1, yy + 1, r * 0.7, r * 0.75); ctx.fill();
        mkaSpark(ctx, x - 3, yy - 3.5, 1.7, 0.75);
      }
    });
  } },
  citrus: { c: ["#f39a1e", "#fff1c4", "#3f8f2f"], draw(ctx, c, art, rand, solo) {
    const p = mkaCirc(ctx, solo ? -6 : 0, solo ? -2 : 3, 33, 32);
    const x0 = solo ? -6 : 0, y0 = solo ? -2 : 3;
    mkaFruitBody(ctx, p, c[0], x0, y0, 33, 0.6);
    mkaClip(ctx, p, () => {
      for (let i = 0; i < 70; i++) { ctx.fillStyle = mkaC(c[0], rand() < 0.5 ? -0.25 : 0.25, 0.45); mkEllipse(ctx, x0 - 32 + rand() * 64, y0 - 32 + rand() * 64, 0.9, 0.9); ctx.fill(); }
    });
    mkaLeaf(ctx, x0 + 2, y0 - 30, 22, 7, -0.5, c[2], -2);
    ctx.fillStyle = mkaC(c[2], -0.2); mkEllipse(ctx, x0 + 1, y0 - 30, 3, 2); ctx.fill();
    if (solo) {
      // a cut half in front
      const cx = 20, cy = 22;
      mkaPaint(ctx, mkaCirc(ctx, cx, cy, 20, 13), c[0], cx, cy, 20, { rim: 0 });
      ctx.fillStyle = c[1]; mkEllipse(ctx, cx, cy - 2, 18, 10.5); ctx.fill();
      ctx.fillStyle = mkaC(c[0], 0.1); mkEllipse(ctx, cx, cy - 2, 16, 9); ctx.fill();
      for (let k = 0; k < 9; k++) {
        const a = (k / 9) * MKA_TAU;
        ctx.fillStyle = mkaC(c[0], 0.3 + (k % 2) * 0.08);
        ctx.beginPath(); ctx.moveTo(cx, cy - 2);
        ctx.ellipse(cx, cy - 2, 14.5, 7.8, 0, a + 0.06, a + MKA_TAU / 9 - 0.06); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = c[1]; mkEllipse(ctx, cx, cy - 2, 2, 1.2); ctx.fill();
      mkaHi(ctx, cx - 6, cy - 6, 7, 3, 0, 0.5);
    }
  } },
  melon: { c: ["#a9a35a", "#f2a35b", "#8a7a3a"], draw(ctx, c, art, rand, solo) {
    const p = mkaCirc(ctx, 0, -2, 38, 32);
    mkaFruitBody(ctx, p, c[0], 0, -2, 38, 0.35);
    mkaClip(ctx, p, () => {
      // the net on its skin
      const pts = [];
      for (let j = 0; j < 8; j++) { pts.push([]); for (let i = 0; i < 10; i++) pts[j].push([-42 + i * 9.5 + (rand() - 0.5) * 5 + (j % 2) * 4, -36 + j * 9.5 + (rand() - 0.5) * 5]); }
      ctx.strokeStyle = mkaC(c[0], 0.55, 0.85); ctx.lineWidth = 1.5;
      for (let j = 0; j < 8; j++) for (let i = 0; i < 10; i++) {
        const [x, y] = pts[j][i];
        ctx.beginPath();
        if (i < 9) { ctx.moveTo(x, y); ctx.lineTo(pts[j][i + 1][0], pts[j][i + 1][1]); }
        if (j < 7) { ctx.moveTo(x, y); ctx.lineTo(pts[j + 1][i][0], pts[j + 1][i][1]); }
        ctx.stroke();
      }
      ctx.strokeStyle = mkaC(c[0], -0.35, 0.4); ctx.lineWidth = 1.6;
      for (const k of [-2, -1, 0, 1, 2]) { ctx.beginPath(); ctx.moveTo(k * 6, -34); ctx.quadraticCurveTo(k * 26, -2, k * 6, 30); ctx.stroke(); }
      const g = ctx.createRadialGradient(-14, -16, 2, 0, 0, 44); g.addColorStop(0, "rgba(255,255,255,0.25)"); g.addColorStop(0.5, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(40,30,0,0.35)");
      ctx.fillStyle = g; ctx.fillRect(-40, -40, 80, 80);
    });
    ctx.fillStyle = c[2]; mkEllipse(ctx, 0, -33, 3, 2); ctx.fill();
    if (solo) {
      // a slice
      ctx.save(); ctx.translate(14, 26);
      const s = () => { ctx.beginPath(); ctx.moveTo(-26, -4); ctx.quadraticCurveTo(0, 22, 26, -4); ctx.lineTo(20, -8); ctx.quadraticCurveTo(0, 10, -20, -8); ctx.closePath(); };
      s(); ctx.fillStyle = mkaVert(ctx, -8, 10, c[1], 0.2, -0.15); ctx.fill();
      ctx.strokeStyle = mkaC(c[0], -0.1); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-25, -3); ctx.quadraticCurveTo(0, 22, 25, -3); ctx.stroke();
      ctx.strokeStyle = "#a6c46a"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-23, -4); ctx.quadraticCurveTo(0, 18, 23, -4); ctx.stroke();
      ctx.fillStyle = "#f3e2b5"; for (let k = -3; k <= 3; k++) { mkEllipse(ctx, k * 4.5, -6 + Math.abs(k) * -0.4, 1.4, 0.8, 0.2); ctx.fill(); }
      mkaLine(ctx, s, c[1], 1.2);
      ctx.restore();
    }
  } },
  watermelon: { c: ["#2f7a33", "#e63b4a", "#a7d36d"], draw(ctx, c, art, rand, solo) {
    const p = mkaCirc(ctx, solo ? -4 : 0, solo ? -6 : 0, 41, 30, -0.1);
    const x0 = solo ? -4 : 0, y0 = solo ? -6 : 0;
    mkaPaint(ctx, p, c[0], x0, y0, 41);
    mkaClip(ctx, p, () => {
      ctx.strokeStyle = mkaC(c[0], -0.45, 0.85); ctx.lineWidth = 4;
      for (let k = -4; k <= 4; k++) {
        ctx.beginPath(); ctx.moveTo(x0 + k * 10 - 6, y0 - 32);
        for (let t = 0; t <= 8; t++) ctx.lineTo(x0 + k * 10 * (1 - 0.3 * Math.sin(t / 8 * Math.PI)) + (t % 2 ? 2.5 : -2.5), y0 - 32 + t * 8);
        ctx.stroke();
      }
      ctx.fillStyle = mkaC(c[2], 0, 0.25); mkEllipse(ctx, x0 - 10, y0 - 10, 22, 12, -0.2); ctx.fill();
    });
    mkaHi(ctx, x0 - 18, y0 - 14, 14, 6, -0.3, 0.45);
    if (solo) {
      ctx.save(); ctx.translate(16, 28);
      const s = () => { ctx.beginPath(); ctx.moveTo(-24, -10); ctx.quadraticCurveTo(0, 18, 24, -10); ctx.closePath(); };
      s(); ctx.fillStyle = mkaC(c[0], -0.05); ctx.fill();
      ctx.fillStyle = c[2]; ctx.beginPath(); ctx.moveTo(-22, -10); ctx.quadraticCurveTo(0, 14, 22, -10); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-20, -10); ctx.quadraticCurveTo(0, 11, 20, -10); ctx.closePath();
      const g = ctx.createLinearGradient(0, -12, 0, 8); g.addColorStop(0, mkaC(c[1], 0.15)); g.addColorStop(1, mkaC(c[1], -0.15)); ctx.fillStyle = g; ctx.fill();
      ctx.fillStyle = "#2a1a12";
      for (const [x, y] of [[-10, -6], [-3, -3], [5, -5], [12, -7], [0, -8], [-6, -1], [8, -1]]) { mkEllipse(ctx, x, y, 1, 1.6, 0.3); ctx.fill(); }
      ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(-20, -11, 40, 1.6);
      mkaLine(ctx, s, c[0], 1.3);
      ctx.restore();
    }
  } },
  pomegranate: { c: ["#b51a2d", "#e94a5a", "#8a1a22"], draw(ctx, c, art, rand, solo) {
    const x0 = solo ? -5 : 0, y0 = solo ? -2 : 4;
    const p = () => { ctx.beginPath(); ctx.moveTo(x0 - 8, y0 - 29); ctx.bezierCurveTo(x0 - 30, y0 - 26, x0 - 38, y0 - 4, x0 - 32, y0 + 14);
      ctx.bezierCurveTo(x0 - 24, y0 + 36, x0 + 24, y0 + 36, x0 + 32, y0 + 14); ctx.bezierCurveTo(x0 + 38, y0 - 4, x0 + 30, y0 - 26, x0 + 8, y0 - 29); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], x0, y0 + 2, 36);
    mkaClip(ctx, p, () => {
      const g = ctx.createRadialGradient(x0 + 14, y0 + 10, 2, x0 + 14, y0 + 10, 26); g.addColorStop(0, "rgba(240,190,90,0.35)"); g.addColorStop(1, "rgba(240,190,90,0)");
      ctx.fillStyle = g; ctx.fillRect(x0 - 40, y0 - 40, 80, 80);
      ctx.fillStyle = mkaC(c[0], -0.4, 0.3); for (let i = 0; i < 20; i++) { mkEllipse(ctx, x0 - 30 + rand() * 60, y0 - 25 + rand() * 55, 0.8, 0.8); ctx.fill(); }
    });
    mkaHi(ctx, x0 - 16, y0 - 12, 12, 7, -0.7, 0.6); mkaSpark(ctx, x0 - 21, y0 - 12, 2.2);
    // the crown
    ctx.save(); ctx.translate(x0, y0 - 28);
    const cr = () => { ctx.beginPath(); ctx.moveTo(-9, 3); ctx.lineTo(-10, -6); ctx.lineTo(-6, -3); ctx.lineTo(-4, -10); ctx.lineTo(-1, -4);
      ctx.lineTo(2, -11); ctx.lineTo(4, -4); ctx.lineTo(8, -9); ctx.lineTo(7, -2); ctx.lineTo(10, -5); ctx.lineTo(9, 3); ctx.closePath(); };
    cr(); ctx.fillStyle = mkaVert(ctx, -11, 3, c[2], 0.15, -0.3); ctx.fill(); mkaLine(ctx, cr, c[2], 1.2);
    ctx.fillStyle = mkaC(c[2], -0.5); mkEllipse(ctx, 0, 0, 5, 1.8); ctx.fill();
    ctx.restore();
    if (solo) {
      const cx = 20, cy = 24;
      mkaPaint(ctx, mkaCirc(ctx, cx, cy, 19, 13), c[0], cx, cy, 19, { rim: 0 });
      ctx.fillStyle = "#f4e1c4"; mkEllipse(ctx, cx, cy - 2, 16.5, 10); ctx.fill();
      for (let i = 0; i < 34; i++) {
        const a = rand() * MKA_TAU, d = Math.sqrt(rand()), x = cx + Math.cos(a) * 14 * d, y = cy - 2 + Math.sin(a) * 8 * d;
        ctx.fillStyle = mkaC(c[1], (rand() - 0.5) * 0.3); mkEllipse(ctx, x, y, 2.1, 1.7, rand()); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.7)"; mkEllipse(ctx, x - 0.6, y - 0.6, 0.6, 0.45); ctx.fill();
      }
    }
  } },
  fig: { c: ["#5e2d58", "#e86a7a", "#5f9a3a"], draw(ctx, c, art, rand, solo) {
    const x0 = solo ? -8 : 0;
    const p = () => { ctx.beginPath(); ctx.moveTo(x0, -32); ctx.bezierCurveTo(x0 + 8, -30, x0 + 8, -18, x0 + 18, -8); ctx.bezierCurveTo(x0 + 34, 8, x0 + 26, 36, x0, 36);
      ctx.bezierCurveTo(x0 - 26, 36, x0 - 34, 8, x0 - 18, -8); ctx.bezierCurveTo(x0 - 8, -18, x0 - 8, -30, x0, -32); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], x0, 10, 32);
    mkaClip(ctx, p, () => { ctx.strokeStyle = mkaC(c[0], 0.25, 0.3); ctx.lineWidth = 1;
      for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(x0 + k, -30); ctx.quadraticCurveTo(x0 + k * 9, 6, x0 + k * 5, 36); ctx.stroke(); } });
    mkaHi(ctx, x0 - 10, 6, 7, 12, 0.2, 0.45);
    mkaStem(ctx, x0, -31, x0 + 1, -36, x0 + 4, -39, 3.2, "#6f8a3a");
    if (solo) {
      ctx.save(); ctx.translate(20, 22);
      const h = () => { ctx.beginPath(); ctx.moveTo(0, -18); ctx.bezierCurveTo(6, -16, 6, -8, 12, -2); ctx.bezierCurveTo(22, 8, 16, 20, 0, 20); ctx.bezierCurveTo(-16, 20, -22, 8, -12, -2); ctx.bezierCurveTo(-6, -8, -6, -16, 0, -18); ctx.closePath(); };
      h(); ctx.fillStyle = mkaC(c[0], 0.05); ctx.fill();
      ctx.fillStyle = "#f3e6cf"; ctx.save(); ctx.scale(0.86, 0.86); h(); ctx.fill();
      const g = ctx.createRadialGradient(0, 6, 1, 0, 6, 14); g.addColorStop(0, mkaC(c[1], -0.2)); g.addColorStop(1, mkaC(c[1], 0.2));
      ctx.scale(0.8, 0.8); h(); ctx.fillStyle = g; ctx.fill(); ctx.restore();
      ctx.fillStyle = "#f6dc9a"; for (let i = 0; i < 22; i++) { mkEllipse(ctx, (rand() - 0.5) * 18, 6 + (rand() - 0.5) * 16, 0.8, 0.6); ctx.fill(); }
      mkaLine(ctx, h, c[0], 1.3);
      ctx.restore();
    }
  } },
  date: { c: ["#8c4214", "#d08a3a", "#a07a3a"], draw(ctx, c, art, rand) {
    const one = (x, y, rot) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      const p = () => { ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(9, -21, 11, -8, 10, 4); ctx.bezierCurveTo(9, 16, 6, 22, 0, 22);
        ctx.bezierCurveTo(-7, 22, -10, 14, -10, 2); ctx.bezierCurveTo(-10, -10, -8, -21, 0, -22); ctx.closePath(); };
      mkaPaint(ctx, p, c[0], -2, -2, 20, { hi: 0.5, lo: -0.5 });
      mkaClip(ctx, p, () => {
        ctx.fillStyle = mkaC(c[1], 0, 0.35); mkEllipse(ctx, 4, 4, 5, 14); ctx.fill();
        ctx.strokeStyle = mkaC(c[0], -0.5, 0.45); ctx.lineWidth = 0.9;
        for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-9, -15 + k * 6); ctx.quadraticCurveTo(-2, -13 + k * 6 + (rand() - 0.5) * 4, 2 + rand() * 6, -15 + k * 6 + 3); ctx.stroke(); } });
      mkaHi(ctx, -4, -8, 3, 9, 0.1, 0.8); mkaSpark(ctx, -4.5, -12, 1.2);
      ctx.fillStyle = c[2]; mkEllipse(ctx, 0, -19.5, 3, 1.5); ctx.fill();
      ctx.restore();
    };
    one(-13, 14, 1.35); one(14, 16, 1.8); one(1, -2, 1.5);
  } },
  olive: { c: ["#6f7d2a", "#b7bf8a", "#6f8f5e"], draw(ctx, c, art, rand) {
    mkaStem(ctx, -34, -30, -10, -20, 20, -32, 2.2, "#7a6a4a");
    for (const [x, y, a] of [[-24, -27, -0.6], [-12, -24, 0.5], [2, -27, -0.4], [12, -28, 0.6]]) mkaLeaf(ctx, x, y, 22, 4.2, a - 0.4, c[2], 0, true);
    for (const [x, y, r] of [[-14, 4, 0.3], [12, 2, -0.4], [-2, 18, 0.1], [20, 20, 0.6], [-22, 20, -0.5]]) {
      const col = mkaC(c[0], (rand() - 0.5) * 0.2);
      mkaPaint(ctx, mkaCirc(ctx, x, y, 9.5, 12.5, r), col, x, y, 12, { hi: 0.4, rim: 0.25 });
      mkaHi(ctx, x - 3, y - 5, 3, 5.5, r, 0.7); mkaSpark(ctx, x - 3.5, y - 5, 1.2);
    }
  } },
  cherry: { c: ["#b8102a", "#ff6a7a", "#4f9a35"], draw(ctx, c) {
    mkaStem(ctx, -14, 4, -10, -24, 6, -38, 2.4, "#6f8a3a");
    mkaStem(ctx, 16, 8, 12, -20, 6, -38, 2.4, "#6f8a3a");
    mkaLeaf(ctx, 6, -38, 26, 9, -0.25, c[2], -3);
    for (const [x, y] of [[-14, 18], [16, 22]]) {
      const p = () => { ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.bezierCurveTo(x + 6, y - 17, x + 18, y - 12, x + 17, y + 2);
        ctx.bezierCurveTo(x + 16, y + 16, x - 16, y + 16, x - 17, y + 2); ctx.bezierCurveTo(x - 18, y - 12, x - 6, y - 17, x, y - 12); ctx.closePath(); };
      mkaPaint(ctx, p, c[0], x, y, 17, { hi: 0.45 });
      mkaHi(ctx, x - 6, y - 5, 6, 3.5, -0.6, 0.8); mkaSpark(ctx, x - 8, y - 5, 1.8);
    }
  } },
  berry: { c: ["#3c4f9c", "#a9b6e0", "#4f9a35"], draw(ctx, c, art, rand) {
    const rasp = mkaIsRed(c[0]);
    mkaLeaf(ctx, -6, -18, 28, 10, -2.6, c[2], 2);
    mkaLeaf(ctx, 4, -20, 26, 9, -0.6, c[2], -2);
    const spots = [[-16, -6], [2, -10], [18, -4], [-24, 12], [-6, 8], [12, 12], [26, 16], [-14, 26], [6, 28]];
    for (const [x, y] of spots) {
      const r = rasp ? 10 : 9.5, col = mkaC(c[0], (rand() - 0.5) * 0.18);
      if (rasp) {
        mkaPaint(ctx, mkaCirc(ctx, x, y, r, r * 1.05), col, x, y, r, { lw: 1.2 });
        for (let i = 0; i < 9; i++) { const a = i * 0.7 + rand(), d = (i % 3) * 3 + 2; const xx = x + Math.cos(a) * d, yy = y + Math.sin(a) * d;
          ctx.fillStyle = mkaC(col, 0.15); mkEllipse(ctx, xx, yy, 2.6, 2.6); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.55)"; mkEllipse(ctx, xx - 0.8, yy - 0.8, 0.8, 0.6); ctx.fill(); }
      } else {
        mkaPaint(ctx, mkaCirc(ctx, x, y, r), col, x, y, r, { lw: 1.2 });
        ctx.fillStyle = mkaC(c[1], 0, 0.3); mkEllipse(ctx, x, y, r * 0.8, r * 0.8); ctx.fill();
        ctx.fillStyle = mkaC(c[0], -0.55); ctx.beginPath();
        for (let k = 0; k < 5; k++) { const a = k / 5 * MKA_TAU - 1.57; ctx.lineTo(x + 1 + Math.cos(a) * 3, y - 3 + Math.sin(a) * 2); ctx.lineTo(x + 1 + Math.cos(a + 0.63) * 1.2, y - 3 + Math.sin(a + 0.63) * 0.8); }
        ctx.closePath(); ctx.fill();
        mkaSpark(ctx, x - 4, y - 3, 1.4, 0.6);
      }
    }
  } },
  pepper: { c: ["#d82a1c", "#ff8a6a", "#3f8a2f"], draw(ctx, c) {
    const p = () => { ctx.beginPath(); ctx.moveTo(0, -24); ctx.bezierCurveTo(14, -32, 34, -28, 34, -8); ctx.bezierCurveTo(34, 12, 30, 30, 20, 36);
      ctx.bezierCurveTo(14, 40, 8, 34, 0, 37); ctx.bezierCurveTo(-8, 40, -14, 36, -20, 36); ctx.bezierCurveTo(-30, 30, -34, 12, -34, -8);
      ctx.bezierCurveTo(-34, -28, -14, -32, 0, -24); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], -2, 4, 38, { hi: 0.45 });
    mkaClip(ctx, p, () => {
      ctx.strokeStyle = mkaC(c[0], -0.45, 0.45); ctx.lineWidth = 2.4;
      for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 9, -22); ctx.bezierCurveTo(k * 14, 0, k * 10, 20, k * 8, 38); ctx.stroke(); }
      ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.beginPath(); ctx.moveTo(-22, -16); ctx.quadraticCurveTo(-26, 6, -18, 26); ctx.quadraticCurveTo(-21, 4, -17, -14); ctx.fill();
    });
    mkaSpark(ctx, -18, -14, 2.4); mkaSpark(ctx, 20, -16, 1.6, 0.6);
    const cap = () => { ctx.beginPath(); ctx.moveTo(-12, -24); ctx.quadraticCurveTo(0, -32, 12, -24); ctx.quadraticCurveTo(0, -20, -12, -24); ctx.closePath(); };
    cap(); ctx.fillStyle = mkaC(c[2], -0.05); ctx.fill(); mkaLine(ctx, cap, c[2], 1.2);
    mkaStem(ctx, 0, -26, -1, -34, 6, -40, 5, c[2]);
  } },
  chili: { c: ["#d0241a", "#ff8a6a", "#3f8a2f"], draw(ctx, c) {
    const one = (dx, dy, rot, col) => {
      ctx.save(); ctx.translate(dx, dy); ctx.rotate(rot);
      const p = () => { ctx.beginPath(); ctx.moveTo(-30, -6); ctx.bezierCurveTo(-10, -12, 18, -6, 36, 16); ctx.bezierCurveTo(38, 19, 35, 20, 32, 18);
        ctx.bezierCurveTo(14, 4, -10, 6, -30, 6); ctx.closePath(); };
      mkaPaint(ctx, p, col, -4, 0, 30, { hi: 0.45, rim: 0.12 });
      ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-24, -5); ctx.bezierCurveTo(-8, -8, 10, -4, 22, 5); ctx.stroke();
      const cap = mkaCirc(ctx, -31, 0, 5, 7.5);
      cap(); ctx.fillStyle = mkaVert(ctx, -8, 8, c[2], 0.2, -0.3); ctx.fill(); mkaLine(ctx, cap, c[2], 1.2);
      mkaStem(ctx, -35, 0, -42, -2, -44, -10, 3, c[2]);
      ctx.restore();
    };
    one(-2, -12, 0.15, mkaC(c[0], -0.12)); one(2, 6, -0.05, c[0]);
  } },
  carrot: { c: ["#f07a1e", "#ffb15a", "#4f9a35"], draw(ctx, c) {
    const one = (dx, rot) => {
      ctx.save(); ctx.translate(dx, 4); ctx.rotate(rot);
      for (let k = -2; k <= 2; k++) mkaStem(ctx, 0, -24, k * 5, -36, k * 9, -46, 2, c[2]);
      for (let k = -2; k <= 2; k++) mkaLeaf(ctx, k * 9, -46, 8, 4, -1.57 + k * 0.4, c[2], 0, false);
      const p = () => { ctx.beginPath(); ctx.moveTo(-11, -24); ctx.quadraticCurveTo(0, -28, 11, -24); ctx.bezierCurveTo(12, -6, 4, 24, 1, 40); ctx.quadraticCurveTo(0, 42, -1, 40); ctx.bezierCurveTo(-4, 24, -12, -6, -11, -24); ctx.closePath(); };
      p(); ctx.fillStyle = mkaCyl(ctx, -12, 12, c[0]); ctx.fill();
      ctx.strokeStyle = mkaC(c[0], -0.35, 0.6); ctx.lineWidth = 1.1;
      for (let k = 0; k < 7; k++) { const y = -16 + k * 7.5, w = 10 - k * 1.3; ctx.beginPath(); ctx.moveTo(-w * 0.9, y); ctx.quadraticCurveTo(-w * 0.2, y + 1.5, w * 0.1, y + 0.5); ctx.stroke(); }
      mkaLine(ctx, p, c[0]);
      ctx.restore();
    };
    one(-12, -0.18); one(12, 0.2);
  } },
  onion: { c: ["#c77a35", "#f2d2a0", "#8a6a3a"], draw(ctx, c) {
    const p = () => { ctx.beginPath(); ctx.moveTo(0, -36); ctx.bezierCurveTo(4, -24, 34, -18, 34, 6); ctx.bezierCurveTo(34, 26, 18, 34, 0, 34);
      ctx.bezierCurveTo(-18, 34, -34, 26, -34, 6); ctx.bezierCurveTo(-34, -18, -4, -24, 0, -36); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], -2, 4, 36);
    mkaClip(ctx, p, () => {
      ctx.lineWidth = 1.2;
      for (let k = -4; k <= 4; k++) { ctx.strokeStyle = k % 2 ? mkaC(c[1], 0, 0.4) : mkaC(c[0], -0.4, 0.4);
        ctx.beginPath(); ctx.moveTo(0, -34); ctx.bezierCurveTo(k * 8, -14, k * 9, 20, k * 3, 34); ctx.stroke(); }
    });
    mkaHi(ctx, -14, -2, 8, 13, 0.3, 0.5);
    ctx.strokeStyle = mkaC(c[2], 0); ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, -35); ctx.quadraticCurveTo(-2, -40, 2, -44); ctx.stroke();
    ctx.strokeStyle = "#cdb48a"; ctx.lineWidth = 0.9;
    for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(k, 33); ctx.lineTo(k * 2.2, 39 + Math.abs(k) * -0.5); ctx.stroke(); }
  } },
  garlic: { c: ["#f2ece0", "#b06aa0", "#cdb48a"], draw(ctx, c) {
    const p = () => { ctx.beginPath(); ctx.moveTo(0, -30); ctx.bezierCurveTo(6, -18, 36, -14, 36, 10); ctx.bezierCurveTo(36, 30, 14, 34, 0, 34);
      ctx.bezierCurveTo(-14, 34, -36, 30, -36, 10); ctx.bezierCurveTo(-36, -14, -6, -18, 0, -30); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], -2, 6, 36, { lo: -0.3 });
    mkaClip(ctx, p, () => {
      ctx.strokeStyle = mkaC(c[0], -0.3, 0.8); ctx.lineWidth = 1.5;
      for (const k of [-2.2, -1, 0.2, 1.4, 2.4]) { ctx.beginPath(); ctx.moveTo(0, -28); ctx.bezierCurveTo(k * 8, -12, k * 12, 18, k * 5, 34); ctx.stroke(); }
      ctx.strokeStyle = mkaC(c[1], 0, 0.35); ctx.lineWidth = 1;
      for (const k of [-1.6, -0.4, 0.8, 1.9]) { ctx.beginPath(); ctx.moveTo(k * 3, -22); ctx.bezierCurveTo(k * 8, -8, k * 10, 14, k * 5, 30); ctx.stroke(); }
    });
    mkaHi(ctx, -16, 2, 8, 12, 0.3, 0.7);
    ctx.fillStyle = mkaC(c[2], 0.2); ctx.beginPath(); ctx.moveTo(-3, -29); ctx.lineTo(-2, -40); ctx.lineTo(2, -40); ctx.lineTo(3, -29); ctx.fill();
    ctx.strokeStyle = "#b8a07a"; ctx.lineWidth = 0.9;
    for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(k * 1.5, 33); ctx.lineTo(k * 2.6, 39); ctx.stroke(); }
  } },
  potato: { c: ["#c79f68", "#8a6a3e", "#6b4f30"], draw(ctx, c, art, rand) {
    const p = mkaBlobPath(ctx, 0, 4, 38, 28, 0.16, 10, rand);
    mkaPaint(ctx, p, c[0], 0, 4, 38, { hi: 0.3 });
    mkaClip(ctx, p, () => {
      for (let i = 0; i < 50; i++) { ctx.fillStyle = mkaC(c[1], 0, 0.3); mkEllipse(ctx, -36 + rand() * 72, -24 + rand() * 54, 1 + rand() * 1.5, 0.8 + rand()); ctx.fill(); }
      ctx.strokeStyle = mkaC(c[2], -0.2, 0.75); ctx.lineWidth = 1.4;
      for (const [x, y] of [[-16, -6], [10, -12], [20, 12], [-8, 16]]) { ctx.beginPath(); ctx.arc(x, y, 3, 0.3, 2.6); ctx.stroke(); }
    });
    mkaHi(ctx, -16, -10, 12, 6, -0.3, 0.35);
  } },
  eggplant: { c: ["#4a1d55", "#9a6ac0", "#4f8a35"], draw(ctx, c) {
    ctx.save(); ctx.rotate(0.35);
    const p = () => { ctx.beginPath(); ctx.moveTo(0, -30); ctx.bezierCurveTo(14, -30, 16, -14, 20, 2); ctx.bezierCurveTo(26, 26, 16, 42, 0, 42);
      ctx.bezierCurveTo(-16, 42, -26, 26, -20, 2); ctx.bezierCurveTo(-16, -14, -14, -30, 0, -30); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], -2, 10, 32, { hi: 0.4, lo: -0.5 });
    mkaClip(ctx, p, () => { ctx.fillStyle = mkaC(c[1], 0, 0.25); mkEllipse(ctx, 10, 20, 8, 18); ctx.fill(); });
    ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.beginPath(); ctx.moveTo(-12, -10); ctx.quadraticCurveTo(-18, 10, -12, 30); ctx.quadraticCurveTo(-14, 10, -9, -10); ctx.fill();
    mkaSpark(ctx, -11, -12, 2);
    const cap = () => { ctx.beginPath(); ctx.moveTo(-15, -20); ctx.lineTo(-10, -12); ctx.lineTo(-5, -18); ctx.lineTo(0, -10); ctx.lineTo(5, -18); ctx.lineTo(10, -12); ctx.lineTo(15, -20);
      ctx.quadraticCurveTo(0, -34, -15, -20); ctx.closePath(); };
    cap(); ctx.fillStyle = mkaVert(ctx, -32, -10, c[2], 0.25, -0.3); ctx.fill(); mkaLine(ctx, cap, c[2], 1.3);
    mkaStem(ctx, 0, -30, -1, -38, 3, -42, 5, c[2]);
    ctx.restore();
  } },
  corn: { c: ["#f2c83a", "#fff0a0", "#6faa3a"], draw(ctx, c) {
    ctx.save(); ctx.rotate(-0.5);
    const cob = () => { ctx.beginPath(); ctx.moveTo(-36, 0); ctx.bezierCurveTo(-36, -12, -10, -13, 10, -12); ctx.bezierCurveTo(30, -11, 40, -6, 40, 0);
      ctx.bezierCurveTo(40, 6, 30, 11, 10, 12); ctx.bezierCurveTo(-10, 13, -36, 12, -36, 0); ctx.closePath(); };
    cob(); ctx.fillStyle = mkaVert(ctx, -12, 12, c[0], 0.1, -0.3); ctx.fill();
    mkaClip(ctx, cob, () => {
      for (let x = -34; x < 42; x += 5) for (let y = -11; y < 12; y += 4.6) {
        const w = 12 - Math.abs(y);
        ctx.fillStyle = mkaC(c[0], -0.05 - Math.abs(y) / 40); mkRoundRect(ctx, x + (Math.round(y) % 2) * 1.5, y, 4.4, 4, 1.6); ctx.fill();
        if (w > 4) { ctx.fillStyle = mkaC(c[1], 0, 0.75); mkEllipse(ctx, x + 1.6 + (Math.round(y) % 2) * 1.5, y + 1.2, 1.2, 0.8); ctx.fill(); }
      }
    });
    mkaLine(ctx, cob, c[0]);
    for (const s of [-1, 1]) {
      const h = () => { ctx.beginPath(); ctx.moveTo(-44, 2 * s); ctx.bezierCurveTo(-20, 4 * s, -4, 16 * s, 22, 15 * s); ctx.bezierCurveTo(4, 10 * s, -14, 2 * s, -30, -2 * s); ctx.closePath(); };
      h(); ctx.fillStyle = mkaVert(ctx, -4, 16, c[2], s < 0 ? 0.3 : 0, -0.3); ctx.fill(); mkaLine(ctx, h, c[2], 1.2);
    }
    ctx.strokeStyle = "#b5893a"; ctx.lineWidth = 1;
    for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(40, k); ctx.quadraticCurveTo(46, k * 3, 48, k * 4 - 2); ctx.stroke(); }
    ctx.restore();
  } },
  leafy: { c: ["#7fbf4a", "#d8f0a0", "#4f8a2f"], draw(ctx, c, art, rand) {
    const leaf = (x, y, rx, ry, rot, col) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      const p = () => { ctx.beginPath(); ctx.moveTo(0, ry);
        for (let i = 0; i <= 16; i++) { const a = Math.PI * 0.5 + (i / 16) * MKA_TAU; const w = 1 + Math.sin(i * 2.1) * 0.06; ctx.lineTo(Math.cos(a) * rx * w, Math.sin(a) * ry * w); }
        ctx.closePath(); };
      mkaPaint(ctx, p, col, 0, 0, Math.max(rx, ry), { rim: 0.12, lw: 1.3 });
      ctx.strokeStyle = mkaC(c[1], 0.2, 0.7); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, ry * 0.9); ctx.lineTo(0, -ry * 0.6); ctx.stroke();
      ctx.lineWidth = 0.8;
      for (let k = 0; k < 3; k++) { const yy = ry * 0.6 - k * ry * 0.45; ctx.beginPath(); ctx.moveTo(0, yy); ctx.quadraticCurveTo(rx * 0.4, yy - ry * 0.2, rx * 0.75, yy - ry * 0.35); ctx.moveTo(0, yy); ctx.quadraticCurveTo(-rx * 0.4, yy - ry * 0.2, -rx * 0.75, yy - ry * 0.35); ctx.stroke(); }
      ctx.restore();
    };
    leaf(-20, 4, 20, 28, -0.6, mkaC(c[0], -0.2)); leaf(20, 4, 20, 28, 0.6, mkaC(c[0], -0.2));
    leaf(-12, 0, 18, 30, -0.3, mkaC(c[0], -0.08)); leaf(12, 0, 18, 30, 0.3, mkaC(c[0], -0.05));
    leaf(0, 4, 20, 30, 0, c[0]);
    leaf(0, 10, 12, 18, 0, mkaMix(c[0], c[1], 0.5));
    mkaHi(ctx, -10, -18, 10, 5, -0.4, 0.4);
  } },
  herbs: { c: ["#3f9a3a", "#c9a86a", "#2f7a2a"], draw(ctx, c, art, rand) {
    const tips = [];
    for (let k = 0; k < 9; k++) {
      const a = -Math.PI / 2 + (k - 4) * 0.17, len = 52 + rand() * 12;
      const x1 = Math.cos(a) * len, y1 = 34 + Math.sin(a) * len;
      ctx.strokeStyle = mkaC(c[2], -0.1); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, 36); ctx.quadraticCurveTo(x1 * 0.4, 0, x1, y1); ctx.stroke();
      tips.push([x1, y1, a]);
    }
    for (const [x1, y1, a] of tips) {
      for (let i = 0; i < 6; i++) {
        const t = 0.45 + i * 0.1, x = x1 * t * 0.95, y = 36 + (y1 - 36) * t;
        mkaLeaf(ctx, x, y, 9 + rand() * 3, 3.4, a + (i % 2 ? 0.7 : -0.7) + Math.PI * 0, mkaC(c[0], (rand() - 0.5) * 0.25), 0, false);
      }
      mkaLeaf(ctx, x1, y1, 9, 3.6, a, mkaC(c[0], 0.1), 0, false);
    }
    ctx.fillStyle = mkaC(c[1], 0); mkRoundRect(ctx, -6, 22, 12, 6, 2); ctx.fill();
    ctx.strokeStyle = mkaC(c[1], -0.4); ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = mkaC(c[1], -0.1); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(4, 28); ctx.quadraticCurveTo(10, 34, 8, 40); ctx.stroke();
  } },
  mushroom: { c: ["#b98a5e", "#f3e8d8", "#7a5a3a"], draw(ctx, c, art, rand) {
    const one = (x, y, k) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
      const st = () => { ctx.beginPath(); ctx.moveTo(-9, -6); ctx.bezierCurveTo(-11, 10, -13, 24, -10, 28); ctx.quadraticCurveTo(0, 32, 10, 28); ctx.bezierCurveTo(13, 24, 11, 10, 9, -6); ctx.closePath(); };
      st(); ctx.fillStyle = mkaCyl(ctx, -12, 12, c[1], 1, 0.6); ctx.fill(); mkaLine(ctx, st, c[1], 1.3);
      const gills = mkaCirc(ctx, 0, -6, 26, 7);
      gills(); ctx.fillStyle = mkaC(c[1], -0.25); ctx.fill();
      ctx.strokeStyle = mkaC(c[1], -0.45, 0.6); ctx.lineWidth = 0.8;
      for (let k2 = -6; k2 <= 6; k2++) { ctx.beginPath(); ctx.moveTo(k2 * 1.5, -4); ctx.lineTo(k2 * 3.8, -1); ctx.stroke(); }
      const cap = () => { ctx.beginPath(); ctx.moveTo(-28, -6); ctx.bezierCurveTo(-28, -30, 28, -30, 28, -6); ctx.quadraticCurveTo(0, -1, -28, -6); ctx.closePath(); };
      mkaPaint(ctx, cap, c[0], -4, -16, 26);
      ctx.fillStyle = mkaC(c[1], 0.2, 0.55);
      for (let i = 0; i < 5; i++) { mkEllipse(ctx, -18 + rand() * 34, -22 + rand() * 12, 1.6 + rand() * 1.5, 1.2 + rand()); ctx.fill(); }
      mkaHi(ctx, -10, -20, 9, 4, -0.3, 0.6);
      ctx.restore();
    };
    one(14, 2, 0.75); one(-8, 8, 1);
  } },
  avocado: { c: ["#3c5a1f", "#d9e58a", "#8a5a2a"], draw(ctx, c, art, rand, solo) {
    const body = (x, y, k) => () => { ctx.beginPath(); ctx.moveTo(x, y - 34 * k); ctx.bezierCurveTo(x + 12 * k, y - 34 * k, x + 14 * k, y - 16 * k, x + 20 * k, y - 4 * k);
      ctx.bezierCurveTo(x + 30 * k, y + 12 * k, x + 24 * k, y + 34 * k, x, y + 34 * k); ctx.bezierCurveTo(x - 24 * k, y + 34 * k, x - 30 * k, y + 12 * k, x - 20 * k, y - 4 * k);
      ctx.bezierCurveTo(x - 14 * k, y - 16 * k, x - 12 * k, y - 34 * k, x, y - 34 * k); ctx.closePath(); };
    const x0 = solo ? -10 : 0, p = body(x0, 0, 1);
    mkaPaint(ctx, p, c[0], x0, 6, 32);
    mkaClip(ctx, p, () => { for (let i = 0; i < 60; i++) { ctx.fillStyle = mkaC(c[0], rand() < 0.5 ? 0.25 : -0.3, 0.5); mkEllipse(ctx, x0 - 26 + rand() * 52, -32 + rand() * 66, 1.2, 1); ctx.fill(); } });
    mkaHi(ctx, x0 - 10, 2, 6, 12, 0.2, 0.4);
    ctx.fillStyle = "#5a3a1a"; mkEllipse(ctx, x0, -33, 2.5, 2); ctx.fill();
    if (solo) {
      const h = body(20, 12, 0.72);
      mkaPaint(ctx, h, c[0], 20, 14, 24, { rim: 0 });
      ctx.save(); ctx.translate(20, 12); ctx.scale(0.88, 0.9); ctx.translate(-20, -12);
      h(); const g = ctx.createRadialGradient(20, 18, 2, 20, 14, 24); g.addColorStop(0, mkaC(c[1], 0.3)); g.addColorStop(0.7, c[1]); g.addColorStop(1, "#8fb84a");
      ctx.fillStyle = g; ctx.fill(); ctx.restore();
      mkaPaint(ctx, mkaCirc(ctx, 20, 18, 8.5, 9), c[2], 20, 18, 9, { hi: 0.45 });
      mkaSpark(ctx, 17, 15, 1.8);
    }
  } },
  coconut: { c: ["#7a4a28", "#f7f2e6", "#5a3418"], draw(ctx, c, art, rand, solo) {
    const x0 = solo ? -8 : 0, y0 = solo ? -4 : 2;
    const p = mkaCirc(ctx, x0, y0, 32, 31);
    mkaPaint(ctx, p, c[0], x0, y0, 32, { hi: 0.25 });
    mkaClip(ctx, p, () => {
      ctx.lineWidth = 0.9;
      for (let i = 0; i < 90; i++) { const x = x0 - 32 + rand() * 64, y = y0 - 32 + rand() * 64, a = rand() * 3;
        ctx.strokeStyle = mkaC(c[0], rand() < 0.5 ? 0.3 : -0.35, 0.6); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6); ctx.stroke(); }
    });
    for (const [x, y] of [[-5, -10], [5, -10], [0, -2]]) { ctx.fillStyle = c[2]; mkEllipse(ctx, x0 + x, y0 + y, 3, 3.6); ctx.fill(); }
    if (solo) {
      const cx = 18, cy = 22;
      mkaPaint(ctx, mkaCirc(ctx, cx, cy, 20, 13), c[0], cx, cy, 20, { rim: 0 });
      ctx.fillStyle = c[1]; mkEllipse(ctx, cx, cy - 3, 17, 9.5); ctx.fill();
      const g = ctx.createRadialGradient(cx, cy - 1, 1, cx, cy - 2, 13); g.addColorStop(0, "#e9e2d0"); g.addColorStop(1, "#cfc4a8");
      ctx.fillStyle = g; mkEllipse(ctx, cx, cy - 2, 12.5, 6.5); ctx.fill();
      mkaHi(ctx, cx - 7, cy - 6, 6, 2.5, 0, 0.7);
    }
  } },
  pineapple: { c: ["#e2a43a", "#8a5a1a", "#3f8a3a"], draw(ctx, c) {
    for (let k = -3; k <= 3; k++) mkaLeaf(ctx, 0, -12, 22 + (3 - Math.abs(k)) * 5, 4.2, -1.57 + k * 0.32, mkaC(c[2], (Math.abs(k) % 2) * 0.12), 0, false);
    const p = mkaCirc(ctx, 0, 14, 24, 28);
    mkaPaint(ctx, p, c[0], 0, 14, 28);
    mkaClip(ctx, p, () => {
      ctx.strokeStyle = mkaC(c[1], 0, 0.75); ctx.lineWidth = 1.3;
      for (let k = -8; k <= 8; k++) { ctx.beginPath(); ctx.moveTo(-30 + k * 7, -16); ctx.lineTo(30 + k * 7, 46); ctx.stroke(); ctx.beginPath(); ctx.moveTo(30 + k * 7, -16); ctx.lineTo(-30 + k * 7, 46); ctx.stroke(); }
      ctx.fillStyle = mkaC(c[0], 0.35, 0.8);
      for (let x = -28; x < 30; x += 7) for (let y = -14; y < 44; y += 7) { mkEllipse(ctx, x + ((y + 14) / 7 % 2) * 3.5, y + 1, 1, 1); ctx.fill(); }
    });
    mkaHi(ctx, -10, 4, 6, 12, 0.2, 0.35);
  } },
  mango: { c: ["#f2a52a", "#e2423a", "#7aaa3a"], draw(ctx, c) {
    const p = () => { ctx.beginPath(); ctx.moveTo(-4, -30); ctx.bezierCurveTo(24, -34, 40, -8, 32, 14); ctx.bezierCurveTo(24, 36, -6, 40, -22, 26);
      ctx.bezierCurveTo(-36, 12, -30, -26, -4, -30); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], 0, 2, 36, { hi: 0.4 });
    mkaClip(ctx, p, () => {
      let g = ctx.createRadialGradient(18, -20, 2, 18, -20, 34); g.addColorStop(0, mkaC(c[1], 0, 0.85)); g.addColorStop(1, mkaC(c[1], 0, 0));
      ctx.fillStyle = g; ctx.fillRect(-40, -40, 80, 80);
      g = ctx.createRadialGradient(-22, 22, 2, -22, 22, 26); g.addColorStop(0, mkaC(c[2], 0, 0.7)); g.addColorStop(1, mkaC(c[2], 0, 0));
      ctx.fillStyle = g; ctx.fillRect(-40, -40, 80, 80);
    });
    mkaHi(ctx, -12, -14, 12, 6, -0.6, 0.6); mkaSpark(ctx, -16, -14, 2);
    mkaStem(ctx, -2, -30, -2, -35, 2, -38, 3, "#6b4a2a");
  } },
  peach: { c: ["#f7a76a", "#e24a3a", "#4f9a35"], draw(ctx, c) {
    const p = () => { ctx.beginPath(); ctx.moveTo(0, -26); ctx.bezierCurveTo(12, -36, 38, -26, 36, 2); ctx.bezierCurveTo(34, 28, 14, 36, 0, 36);
      ctx.bezierCurveTo(-14, 36, -34, 28, -36, 2); ctx.bezierCurveTo(-38, -26, -12, -36, 0, -26); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], -2, 4, 36, { hi: 0.3 });
    mkaClip(ctx, p, () => {
      const g = ctx.createRadialGradient(14, -4, 2, 14, -4, 32); g.addColorStop(0, mkaC(c[1], 0, 0.8)); g.addColorStop(1, mkaC(c[1], 0, 0));
      ctx.fillStyle = g; ctx.fillRect(-40, -40, 80, 80);
      ctx.strokeStyle = mkaC(c[1], -0.35, 0.5); ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(0, -26); ctx.bezierCurveTo(10, -8, 10, 16, 2, 34); ctx.stroke();
    });
    mkaHi(ctx, -16, -8, 14, 9, -0.5, 0.35);
    mkaStem(ctx, 0, -26, 0, -32, 3, -35, 3, "#6b4a2a");
    mkaLeaf(ctx, 2, -32, 24, 8, -0.4, c[2], -2);
  } },
  nut: { c: ["#b98a5a", "#7a5530", "#e8d2a8"], draw(ctx, c, art, rand) {
    const one = (x, y, k, rot) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
      const p = mkaBlobPath(ctx, 0, 0, 20, 17, 0.06, 12, rand);
      mkaPaint(ctx, p, c[0], 0, 0, 20, { hi: 0.3 });
      mkaClip(ctx, p, () => {
        ctx.strokeStyle = mkaC(c[1], -0.1, 0.7); ctx.lineWidth = 1.2;
        for (let i = 0; i < 14; i++) { const x0 = -18 + rand() * 36, y0 = -15 + rand() * 30; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + (rand() - 0.5) * 12, y0 + (rand() - 0.5) * 10, x0 + (rand() - 0.5) * 14, y0 + (rand() - 0.5) * 12); ctx.stroke(); }
      });
      ctx.strokeStyle = mkaC(c[1], -0.3); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(0, -17); ctx.quadraticCurveTo(3, 0, 0, 17); ctx.stroke();
      ctx.strokeStyle = mkaC(c[0], 0.4, 0.6); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(-1.5, -16); ctx.quadraticCurveTo(1.5, 0, -1.5, 16); ctx.stroke();
      mkaHi(ctx, -9, -7, 6, 3, -0.5, 0.45);
      ctx.restore();
    };
    one(-15, -8, 0.95, -0.3); one(16, -6, 0.9, 0.4); one(0, 14, 1.05, 0.1);
  } },
};

// Where the pieces of a little heap sit: [x, y, scale], back ones first.
const MKA_HEAP = {
  1: [[0, 0, 1]],
  2: [[-15, -2, 0.72], [16, 4, 0.72]],
  3: [[0, -12, 0.64], [-17, 8, 0.64], [17, 9, 0.64]],
  4: [[-14, -12, 0.58], [14, -13, 0.58], [-18, 10, 0.58], [16, 11, 0.58]],
  5: [[-14, -14, 0.52], [14, -15, 0.52], [-24, 8, 0.52], [0, 10, 0.52], [24, 9, 0.52]],
};

MK_ART.produce = function (ctx, size, art, rand) {
  art = art || {};
  const d = MKA_PRODUCE[art.shape] || MKA_PRODUCE.round;
  const c = d.c.slice();
  if (Array.isArray(art.c)) art.c.forEach((v, i) => { if (v) c[i] = v; });
  ctx.scale(size / 100, size / 100);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const n = Math.max(1, Math.min(5, Math.round(art.n || 1)));
  mkaShadow(ctx, 2, 40, n > 1 ? 44 : 36, n > 1 ? 8 : 7);
  for (const [x, y, k] of MKA_HEAP[n]) {
    ctx.save(); ctx.translate(x, y + (n > 1 ? (1 - k) * 30 : 0)); ctx.scale(k * 1.02, k * 1.02);
    d.draw(ctx, c, art, rand, n === 1);
    ctx.restore();
  }
};

// ---------- 2. Heaps in a container (pile): the spice towers of the shuk, sacks of rice, bowls of nuts ----------
// container: sack|bowl|basket|cone|tray|bag|jar · grain: powder|seeds|nuts|beans|leaves|candy|rice|coffee|tea|dried · c: [main, accent]

const MKA_GRAIN_COL = {
  powder: ["#c8452a", "#e8a040"], seeds: ["#e6d3a0", "#4a3424"], nuts: ["#c99a62", "#8fbf5a"], beans: ["#8a3a2a", "#e8d8b8"],
  leaves: ["#6f8a3a", "#a8b86a"], candy: ["#f04a6a", "#ffd23a"], rice: ["#f4efe2", "#e0d4bb"], coffee: ["#5e3722", "#2a160c"],
  tea: ["#3d4a2a", "#7a8a3a"], dried: ["#e8902a", "#5a2a2a"],
};

// Many little ellipses as one path, filled once (much faster than one by one). list = [[x, y, rx, ry, angle], …]
function mkaDots(ctx, list, fill) {
  if (!list.length) return;
  ctx.beginPath();
  for (const [x, y, rx, ry, a] of list) { ctx.moveTo(x + Math.cos(a) * rx, y + Math.sin(a) * rx); ctx.ellipse(x, y, rx, ry, a, 0, MKA_TAU); }
  ctx.fillStyle = fill; ctx.fill();
}
// Fill a box (x0, y0, w, h) with little grains of one kind (clip first!). Drawn in bands from the back to the front.
function mkaGrains(ctx, grain, main, acc, x0, y0, w, h, rand) {
  const area = w * h;
  const big = { nuts: [4.6, 2.9, 2.2], beans: [3.4, 2.3, 2.2], coffee: [3.2, 2.4, 2.2], candy: [3.4, 3.1, 2], dried: [3.8, 3, 2.1] }[grain];
  const small = { powder: [0.8, 0.6, 9], seeds: [1.6, 0.75, 8], rice: [2, 0.75, 7], leaves: [2.2, 1.6, 6], tea: [1.7, 1.1, 5] }[grain] || [0.8, 0.6, 9];
  const n = big ? Math.round(area / (big[0] * big[1] * big[2])) : Math.round(area / small[2]);
  const pts = [];
  for (let i = 0; i < n; i++) pts.push([x0 + rand() * w, y0 + rand() * h, rand(), rand() * 7]);
  pts.sort((a, b) => a[1] - b[1]);
  const shades = [-0.25, -0.08, 0.08, 0.25];
  if (!big) {
    // tiny grains: a few colors, all in one go
    const buckets = [[], [], [], []], accs = [], shadow = [];
    for (const [x, y, r, a] of pts) {
      const rx = small[0] * (grain === "powder" ? 0.6 + r * 0.8 : 1), ry = small[1] * (grain === "powder" ? 0.6 + r * 0.7 : 1);
      if (grain !== "powder") shadow.push([x + 0.4, y + 0.5, rx * 1.05, ry * 1.1, a]);
      (r < (grain === "rice" ? 0 : 0.14) ? accs : buckets[Math.floor(r * 3.999)]).push([x, y, rx, ry, a]);
    }
    mkaDots(ctx, shadow, grain === "rice" ? "rgba(110,90,60,0.35)" : "rgba(50,30,15,0.3)");
    buckets.forEach((b, i) => mkaDots(ctx, b, mkaC(main, shades[i] * (grain === "leaves" || grain === "tea" ? 1.8 : 1.3), grain === "powder" ? 0.8 : 1)));
    mkaDots(ctx, accs, mkaC(acc, 0, 0.9));
    return;
  }
  const candy = [main, acc, "#4ab8f0", "#7ad04a", "#ffffff", "#b06ad0", "#ff9a3a"];
  for (let start = 0; start < pts.length;) {
    // one band of grains (about 7 units tall)
    let end = start; const by = pts[start][1];
    while (end < pts.length && pts[end][1] < by + 7) end++;
    const band = pts.slice(start, end); start = end;
    const shadow = [], hi = [], groups = {}, lines = [];
    for (const [x, y, r, a] of band) {
      let col, rx = big[0], ry = big[1];
      if (grain === "candy") col = candy[Math.floor(r * 7) % 7];
      else if (grain === "dried") { const isA = r < 0.6; col = isA ? mkaC(main, (r - 0.3) * 0.3) : mkaC(acc, (r - 0.8) * 0.3); if (!isA) { rx = 2.3; ry = 1.8; } else lines.push([x, y, a, 1]); }
      else if (grain === "nuts" && r < 0.3) col = acc;
      else col = mkaC(main, shades[Math.floor(r * 3.999)]);
      if (grain === "coffee" || grain === "nuts") lines.push([x, y, a, 0]);
      shadow.push([x + 0.5, y + 0.7, rx + 0.5, ry + 0.5, a]);
      (groups[col] = groups[col] || []).push([x, y, rx, ry, a]);
      hi.push([x - 1, y - 0.9, rx * 0.32, ry * 0.26, a]);
      if (grain === "beans") hi.push([x + Math.sin(a) * 1.1, y - Math.cos(a) * 1.1, 0.9, 0.5, a]);
    }
    mkaDots(ctx, shadow, "rgba(40,22,10,0.45)");
    for (const col in groups) { mkaDots(ctx, groups[col], col); }
    if (lines.length) {
      ctx.beginPath();
      for (const [x, y, a, kind] of lines) {
        if (kind) { ctx.moveTo(x + 2.6, y); ctx.arc(x + 0.8, y, 1.8, 0, 2.4); }
        else { ctx.moveTo(x - Math.cos(a) * 2.4, y - Math.sin(a) * 2.4); ctx.quadraticCurveTo(x + Math.sin(a) * 0.6, y - Math.cos(a) * 0.6, x + Math.cos(a) * 2.4, y + Math.sin(a) * 2.4); }
      }
      ctx.strokeStyle = grain === "coffee" ? mkaC(acc, 0, 0.9) : "rgba(70,40,15,0.4)"; ctx.lineWidth = 0.6; ctx.stroke();
    }
    mkaDots(ctx, hi, grain === "candy" ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.5)");
  }
}

// The heap itself: a mound standing on the rim ellipse (0, y, rx, ry), up to `top`. cone = a tall pointed spice tower.
function mkaHeap(ctx, y, rx, ry, top, grain, main, acc, rand, cone) {
  const path = () => {
    ctx.beginPath(); ctx.moveTo(-rx, y);
    if (cone) {
      ctx.bezierCurveTo(-rx * 0.65, y - (y - top) * 0.25, -rx * 0.12, top + 8, -3, top + 1.5);
      ctx.quadraticCurveTo(0, top - 1, 3, top + 1.5);
      ctx.bezierCurveTo(rx * 0.12, top + 8, rx * 0.65, y - (y - top) * 0.25, rx, y);
    } else {
      ctx.bezierCurveTo(-rx * 0.85, y - (y - top) * 0.75, -rx * 0.4, top, 0, top);
      ctx.bezierCurveTo(rx * 0.4, top, rx * 0.85, y - (y - top) * 0.75, rx, y);
    }
    ctx.ellipse(0, y, rx, ry, 0, 0, Math.PI);
    ctx.closePath();
  };
  path();
  // (the light spot must stay inside the big circle, or part of the heap is left unpainted)
  const gy = (top + y) / 2, gr = Math.max(rx, (y - top) * 0.6) * 1.25;
  const g = ctx.createRadialGradient(-rx * 0.3, top + (y - top) * 0.3, 1, 0, gy, gr);
  g.addColorStop(0, mkaC(main, 0.3)); g.addColorStop(0.5, main); g.addColorStop(1, mkaC(main, -0.4));
  ctx.fillStyle = g; ctx.fill();
  mkaClip(ctx, path, () => {
    mkaGrains(ctx, grain, main, acc, -rx - 4, top - 4, rx * 2 + 8, y - top + ry + 8, rand);
    if (cone) {
      // the grooves pressed into a spice tower
      for (let k = 1; k < 7; k++) {
        const yy = top + (y - top) * (k / 7.2), w = rx * Math.pow(k / 7.2, 0.8) * 1.05;
        ctx.strokeStyle = mkaC(main, -0.45, 0.45); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(0, yy, w, w * 0.22, 0, 0.15, Math.PI - 0.15); ctx.stroke();
        ctx.strokeStyle = mkaC(main, 0.4, 0.4); ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.ellipse(0, yy - 1.4, w, w * 0.22, 0, 0.3, Math.PI - 0.3); ctx.stroke();
      }
    }
    const s = cone ? ctx.createLinearGradient(-rx, 0, rx, 0) : ctx.createLinearGradient(-rx, top, rx, y);
    s.addColorStop(0, "rgba(255,250,235,0.28)"); s.addColorStop(0.45, "rgba(255,255,255,0)"); s.addColorStop(1, "rgba(40,20,5,0.3)");
    ctx.fillStyle = s; ctx.fillRect(-rx - 2, top - 2, rx * 2 + 4, y - top + ry + 4);
  });
  mkaLine(ctx, path, main, 1.5, 0.45);
}

// Woven lines (burlap, baskets) inside the current clip.
function mkaWeave(ctx, x0, y0, w, h, col, step, a = 0.35) {
  ctx.strokeStyle = mkaC(col, -0.45, a); ctx.lineWidth = 0.8;
  for (let x = x0; x < x0 + w; x += step) { ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + 1, y0 + h); ctx.stroke(); }
  ctx.strokeStyle = mkaC(col, 0.3, a);
  for (let y = y0; y < y0 + h; y += step) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y + 1); ctx.stroke(); }
}

MK_ART.pile = function (ctx, size, art, rand) {
  art = art || {};
  const grain = MKA_GRAIN_COL[art.grain] ? art.grain : "powder";
  const main = (art.c && art.c[0]) || MKA_GRAIN_COL[grain][0], acc = (art.c && art.c[1]) || MKA_GRAIN_COL[grain][1];
  const ct = ["sack", "bowl", "basket", "cone", "tray", "bag", "jar"].includes(art.container) ? art.container : "bowl";
  ctx.scale(size / 100, size / 100);
  ctx.lineCap = "round"; ctx.lineJoin = "round";

  if (ct === "cone") {
    mkaShadow(ctx, 2, 38, 44, 8);
    // a brass tray, then the tall spice tower
    const tr = mkaCirc(ctx, 0, 33, 44, 11);
    tr(); ctx.fillStyle = mkaCyl(ctx, -44, 44, "#c9a046"); ctx.fill(); mkaLine(ctx, tr, "#c9a046", 1.5);
    ctx.fillStyle = mkaVert(ctx, 22, 40, "#e2bd62", 0.2, -0.2); mkEllipse(ctx, 0, 31, 40, 9); ctx.fill();
    mkaHeap(ctx, 30, 33, 7, -44, grain, main, acc, rand, true);
    mkaHi(ctx, -12, -8, 5, 16, 0.25, 0.25);
  } else if (ct === "tray") {
    mkaShadow(ctx, 2, 36, 46, 8);
    const tr = mkaCirc(ctx, 0, 24, 46, 15);
    tr(); ctx.fillStyle = mkaCyl(ctx, -46, 46, "#b8742e"); ctx.fill(); mkaLine(ctx, tr, "#b8742e", 1.5);
    ctx.fillStyle = mkaVert(ctx, 10, 36, "#d68f45", 0.25, -0.15); mkEllipse(ctx, 0, 22, 42, 12.5); ctx.fill();
    ctx.strokeStyle = "rgba(255,230,180,0.5)"; ctx.lineWidth = 0.8; mkEllipse(ctx, 0, 22, 36, 10); ctx.stroke();
    mkaHeap(ctx, 21, 36, 9, -14, grain, main, acc, rand, false);
  } else if (ct === "bowl") {
    mkaShadow(ctx, 2, 39, 38, 7);
    const glaze = "#2f6aa3";
    ctx.fillStyle = mkaC(glaze, -0.45); mkEllipse(ctx, 0, 6, 42, 11); ctx.fill();
    mkaHeap(ctx, 6, 39, 9.5, -30, grain, main, acc, rand, false);
    const body = () => { ctx.beginPath(); ctx.moveTo(-42, 6); ctx.ellipse(0, 6, 42, 11, 0, Math.PI, 0, true); ctx.bezierCurveTo(42, 22, 30, 34, 14, 36); ctx.lineTo(-14, 36); ctx.bezierCurveTo(-30, 34, -42, 22, -42, 6); ctx.closePath(); };
    body(); ctx.fillStyle = mkaCyl(ctx, -42, 42, glaze); ctx.fill();
    mkaClip(ctx, body, () => {
      ctx.strokeStyle = "#f4efe2"; ctx.lineWidth = 2.2;
      ctx.beginPath(); for (let k = 0; k <= 16; k++) ctx.lineTo(-40 + k * 5, 22 + (k % 2 ? -4 : 3) + Math.abs(k - 8) * -0.3); ctx.stroke();
      ctx.fillStyle = "#f2c94a"; for (let k = -3; k <= 3; k++) { mkEllipse(ctx, k * 10, 30 - Math.abs(k) * 0.8, 1.6, 1.6); ctx.fill(); }
      ctx.fillStyle = "rgba(255,255,255,0.35)"; mkEllipse(ctx, -26, 18, 4, 9, 0.4); ctx.fill();
    });
    mkaLine(ctx, body, glaze, 1.6);
    ctx.strokeStyle = mkaC(glaze, 0.5, 0.7); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(0, 6, 41, 10.5, 0, 0.05, Math.PI - 0.05); ctx.stroke();
    ctx.fillStyle = mkaC(glaze, -0.3); mkRoundRect(ctx, -15, 35, 30, 4, 2); ctx.fill();
  } else if (ct === "basket") {
    mkaShadow(ctx, 2, 39, 36, 7);
    const wick = "#c99a55";
    ctx.fillStyle = mkaC(wick, -0.5); mkEllipse(ctx, 0, 2, 38, 10); ctx.fill();
    mkaHeap(ctx, 2, 36, 9, -32, grain, main, acc, rand, false);
    const body = () => { ctx.beginPath(); ctx.moveTo(-38, 2); ctx.ellipse(0, 2, 38, 10, 0, Math.PI, 0, true); ctx.lineTo(30, 34); ctx.quadraticCurveTo(0, 42, -30, 34); ctx.closePath(); };
    body(); ctx.fillStyle = mkaCyl(ctx, -38, 38, wick); ctx.fill();
    mkaClip(ctx, body, () => {
      for (let row = 0; row < 8; row++) for (let k = -10; k <= 10; k++) {
        const y = 8 + row * 4, x = k * 4.4 + (row % 2) * 2.2;
        ctx.fillStyle = mkaC(wick, 0.25 - Math.abs(x) / 90); mkEllipse(ctx, x, y + Math.abs(x) * 0.02, 2.3, 1.9); ctx.fill();
        ctx.fillStyle = mkaC(wick, -0.35, 0.6); mkEllipse(ctx, x + 1.2, y + 1.4, 1.2, 0.6); ctx.fill();
      }
      const s = ctx.createLinearGradient(-38, 0, 38, 0); s.addColorStop(0, "rgba(60,30,0,0.4)"); s.addColorStop(0.3, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(60,30,0,0.5)");
      ctx.fillStyle = s; ctx.fillRect(-40, 0, 80, 42);
    });
    mkaLine(ctx, body, wick, 1.6);
    // a braided rim
    for (let k = 0; k < 26; k++) { const a = Math.PI * (k / 25); const x = -Math.cos(a) * 38, y = 2 + Math.sin(a) * 10;
      ctx.fillStyle = mkaC(wick, (k % 2) * 0.2 - 0.05); mkEllipse(ctx, x, y, 3.2, 2.2, a + 0.6); ctx.fill(); }
  } else if (ct === "sack") {
    mkaShadow(ctx, 2, 39, 38, 7);
    const burl = "#c9a571";
    const body = () => { ctx.beginPath(); ctx.moveTo(-32, -8); ctx.bezierCurveTo(-42, 6, -44, 30, -34, 38); ctx.quadraticCurveTo(0, 44, 34, 38);
      ctx.bezierCurveTo(44, 30, 42, 6, 32, -8); ctx.closePath(); };
    body(); ctx.fillStyle = mkaCyl(ctx, -44, 44, burl); ctx.fill();
    mkaClip(ctx, body, () => { mkaWeave(ctx, -44, -10, 88, 52, burl, 2.6, 0.3);
      ctx.strokeStyle = mkaC(burl, -0.35, 0.5); ctx.lineWidth = 1.2;
      for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 20, -4); ctx.quadraticCurveTo(k * 30, 18, k * 22, 38); ctx.stroke(); } });
    mkaLine(ctx, body, burl, 1.6);
    ctx.fillStyle = mkaC(burl, -0.55); mkEllipse(ctx, 0, -8, 32, 8); ctx.fill();
    mkaHeap(ctx, -8, 30, 7, -36, grain, main, acc, rand, false);
    // the rolled-down top
    const cuff = () => { ctx.beginPath(); ctx.ellipse(0, -8, 34, 9.5, 0, -0.1, Math.PI + 0.1); ctx.ellipse(0, -4, 36, 11, 0, Math.PI + 0.1, -0.1, true); ctx.closePath(); };
    cuff(); ctx.fillStyle = mkaVert(ctx, -8, 8, burl, 0.25, -0.2); ctx.fill(); mkaLine(ctx, cuff, burl, 1.3);
    // a brass scoop stuck in
    ctx.save(); ctx.translate(16, -26); ctx.rotate(0.5);
    const sc = () => { ctx.beginPath(); ctx.moveTo(-8, -2); ctx.lineTo(8, -2); ctx.quadraticCurveTo(8, 10, 0, 11); ctx.quadraticCurveTo(-8, 10, -8, -2); ctx.closePath(); };
    sc(); ctx.fillStyle = mkaCyl(ctx, -8, 8, "#d4a640"); ctx.fill(); mkaLine(ctx, sc, "#d4a640", 1.1);
    ctx.fillStyle = mkaC("#d4a640", -0.4); mkEllipse(ctx, 0, -2, 8, 2.2); ctx.fill();
    ctx.restore();
  } else if (ct === "bag") {
    mkaShadow(ctx, 2, 39, 34, 6);
    const kraft = "#c89a62";
    ctx.fillStyle = mkaC(kraft, -0.3); ctx.beginPath(); ctx.moveTo(-28, -8); ctx.lineTo(-24, -20); ctx.lineTo(24, -20); ctx.lineTo(28, -8); ctx.closePath(); ctx.fill();
    mkaHeap(ctx, -8, 27, 6, -32, grain, main, acc, rand, false);
    const body = () => { ctx.beginPath(); ctx.moveTo(-28, -8);
      for (let k = 0; k <= 8; k++) ctx.lineTo(-28 + k * 7, -8 + (k % 2 ? 2.5 : 0));
      ctx.lineTo(31, 38); ctx.lineTo(-31, 38); ctx.closePath(); };
    body(); ctx.fillStyle = mkaCyl(ctx, -31, 31, kraft, 1, 0.7); ctx.fill();
    mkaClip(ctx, body, () => {
      ctx.strokeStyle = mkaC(kraft, -0.3, 0.5); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-29, -2); ctx.lineTo(29, -2); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.3)"; ctx.beginPath(); ctx.moveTo(-28, -1); ctx.lineTo(28, -1); ctx.stroke();
      ctx.fillStyle = mkaC(main, 0, 0.85); mkRoundRect(ctx, -14, 10, 28, 18, 4); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.75)"; mkRoundRect(ctx, -11, 13, 22, 4, 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.5)"; mkRoundRect(ctx, -8, 20, 16, 3, 1.5); ctx.fill();
    });
    mkaLine(ctx, body, kraft, 1.5);
  } else { // jar
    mkaShadow(ctx, 2, 40, 32, 6);
    const body = () => mkRoundRect(ctx, -28, -24, 56, 64, 12);
    mkaClip(ctx, body, () => {
      ctx.fillStyle = main; ctx.fillRect(-30, -12, 60, 54);
      mkaGrains(ctx, grain, main, acc, -30, -14, 60, 56, rand);
      ctx.fillStyle = mkaC(main, 0.2); mkEllipse(ctx, 0, -12, 28, 5); ctx.fill();
      mkaGrains(ctx, grain, main, acc, -28, -16, 56, 8, rand);
      ctx.fillStyle = mkaCyl(ctx, -28, 28, "#d8ecf0", 0.35); ctx.fillRect(-30, -26, 60, 70);
      ctx.fillStyle = "rgba(255,255,255,0.55)"; mkRoundRect(ctx, -22, -18, 5, 48, 2.5); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.3)"; mkRoundRect(ctx, 16, -14, 3, 40, 1.5); ctx.fill();
    });
    body(); ctx.strokeStyle = "rgba(90,120,130,0.7)"; ctx.lineWidth = 1.8; ctx.stroke();
    const lid = () => mkRoundRect(ctx, -24, -36, 48, 13, 3);
    lid(); ctx.fillStyle = mkaCyl(ctx, -24, 24, "#c9a046"); ctx.fill(); mkaLine(ctx, lid, "#c9a046", 1.3);
    ctx.strokeStyle = "rgba(90,60,10,0.35)"; ctx.lineWidth = 0.8;
    for (let x = -21; x < 24; x += 3) { ctx.beginPath(); ctx.moveTo(x, -34); ctx.lineTo(x, -25); ctx.stroke(); }
  }
};

// ---------- 3. Bread & baking (bread) ----------
// A golden-baked surface with a soft egg-wash shine.
function mkaBake(ctx, path, col, x, y, r, gloss = 0.4) {
  mkaPaint(ctx, path, col, x, y, r, { hi: 0.4, lo: -0.45 });
  mkaHi(ctx, x - r * 0.35, y - r * 0.4, r * 0.4, r * 0.18, -0.4, gloss);
}
// Flour dust.
function mkaFlour(ctx, path, x0, y0, w, h, n, rand) {
  mkaClip(ctx, path, () => { for (let i = 0; i < n; i++) { ctx.fillStyle = `rgba(255,250,240,${0.3 + rand() * 0.4})`; mkEllipse(ctx, x0 + rand() * w, y0 + rand() * h, 0.6 + rand() * 1.4, 0.5 + rand()); ctx.fill(); } });
}

const MKA_BREAD = {
  loaf: { c: ["#c98a3e", "#f3dcae"], draw(ctx, c, art, rand) {
    const p = () => { ctx.beginPath(); ctx.moveTo(-41, 16); ctx.bezierCurveTo(-44, -14, -20, -26, 0, -26); ctx.bezierCurveTo(20, -26, 44, -14, 41, 16);
      ctx.bezierCurveTo(38, 32, -38, 32, -41, 16); ctx.closePath(); };
    mkaBake(ctx, p, c[0], 0, 0, 42);
    for (const k of [-1, 0, 1]) {
      ctx.save(); ctx.translate(k * 17, -6 + Math.abs(k) * 3); ctx.rotate(0.6);
      const s = () => { ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(0, -5, 14, 0); ctx.quadraticCurveTo(0, 4, -14, 0); ctx.closePath(); };
      s(); const g = ctx.createLinearGradient(0, -4, 0, 4); g.addColorStop(0, mkaC(c[0], -0.45)); g.addColorStop(0.5, c[1]); g.addColorStop(1, mkaC(c[1], -0.1));
      ctx.fillStyle = g; ctx.fill();
      ctx.restore();
    }
    mkaFlour(ctx, p, -36, -26, 72, 30, 70, rand);
  } },
  pita: { c: ["#e6c385", "#a8682e"], draw(ctx, c, art, rand) {
    const disc = (y, rx, ry) => {
      const p = mkaCirc(ctx, 0, y, rx, ry);
      mkaPaint(ctx, p, c[0], 0, y, rx, { hi: 0.3, lo: -0.3, rim: 0.12 });
      mkaClip(ctx, p, () => { for (let i = 0; i < 14; i++) { const x = (rand() - 0.5) * rx * 1.6, yy = y + (rand() - 0.5) * ry * 1.4;
        const g = ctx.createRadialGradient(x, yy, 0, x, yy, 5); g.addColorStop(0, mkaC(c[1], 0, 0.55)); g.addColorStop(1, mkaC(c[1], 0, 0));
        ctx.fillStyle = g; mkEllipse(ctx, x, yy, 5, 3); ctx.fill(); } });
    };
    disc(18, 41, 15); disc(10, 40, 14); disc(1, 39, 14);
    ctx.strokeStyle = mkaC(c[0], 0.4, 0.7); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 1, 36, 11, 0, 3.6, 5.8); ctx.stroke();
    mkaHi(ctx, -14, -6, 14, 4, -0.1, 0.35);
  } },
  challah: { c: ["#b96a22", "#f3e2b4"], draw(ctx, c, art, rand) {
    // a braided loaf: a soft base, then two rows of slanted plaits
    const base = () => { ctx.beginPath(); ctx.moveTo(-44, 10); ctx.bezierCurveTo(-46, -12, -24, -22, 0, -22); ctx.bezierCurveTo(24, -22, 46, -12, 44, 10);
      ctx.bezierCurveTo(40, 26, -40, 26, -44, 10); ctx.closePath(); };
    mkaBake(ctx, base, mkaC(c[0], -0.2), 0, 2, 44, 0);
    for (const row of [-1, 1]) for (let i = 0; i < 6; i++) {
      const t = (i + (row > 0 ? 0.5 : 0)) / 6 - 0.46, taper = 1 - Math.abs(t) * 1.1;
      const x = t * 80, y = row * 7 * (0.4 + taper * 0.6) + 2, rx = 6 + 7 * taper, ry = 5 + 5 * taper;
      const p = mkaCirc(ctx, x, y, rx, ry, -row * 0.75);
      mkaBake(ctx, p, c[0], x, y, rx, 0.65);
      mkaSesame(ctx, p, x - rx, y - ry, rx * 2, ry * 1.6, Math.round(rx * 0.7), rand, c[1]);
    }
  } },
  kaak: { c: ["#c47a34", "#f3e2b4"], draw(ctx, c, art, rand) {
    // the long Jerusalem sesame bagel
    const p = () => { ctx.beginPath(); ctx.ellipse(0, 2, 44, 25, -0.08, 0, MKA_TAU); ctx.ellipse(0, 1, 26, 8, -0.08, 0, MKA_TAU, true); };
    p(); const g = ctx.createRadialGradient(-14, -14, 2, 0, 2, 50); g.addColorStop(0, mkaC(c[0], 0.35)); g.addColorStop(0.5, c[0]); g.addColorStop(1, mkaC(c[0], -0.45));
    ctx.fillStyle = g; ctx.fill("evenodd");
    ctx.save(); p(); ctx.clip("evenodd");
    ctx.strokeStyle = mkaC(c[0], -0.4, 0.4); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 1, 27, 9, -0.08, 0, MKA_TAU); ctx.stroke();
    ctx.restore();
    ctx.save(); p(); ctx.clip("evenodd");
    for (let i = 0; i < 170; i++) { const x = -44 + rand() * 88, y = -24 + rand() * 52, a = rand() * 3;
      ctx.fillStyle = "rgba(90,45,10,0.35)"; mkEllipse(ctx, x + 0.4, y + 0.5, 1.5, 0.8, a); ctx.fill();
      ctx.fillStyle = mkaC(c[1], (rand() - 0.5) * 0.2); mkEllipse(ctx, x, y, 1.4, 0.72, a); ctx.fill(); }
    ctx.restore();
    ctx.strokeStyle = mkaC(c[0], -0.65, 0.55); ctx.lineWidth = 1.7; p(); ctx.stroke();
    mkaHi(ctx, -22, -12, 12, 4, -0.25, 0.35);
  } },
  bagel: { c: ["#c98a42", "#f3e2b4"], draw(ctx, c, art, rand) {
    const p = () => { ctx.beginPath(); ctx.ellipse(0, 4, 38, 30, 0, 0, MKA_TAU); ctx.ellipse(0, 1, 10, 6, 0, 0, MKA_TAU, true); };
    p(); const g = ctx.createRadialGradient(-12, -12, 2, 0, 4, 42); g.addColorStop(0, mkaC(c[0], 0.4)); g.addColorStop(0.55, c[0]); g.addColorStop(1, mkaC(c[0], -0.45));
    ctx.fillStyle = g; ctx.fill("evenodd");
    ctx.save(); p(); ctx.clip("evenodd");
    ctx.fillStyle = mkaC(c[0], -0.55, 0.6); mkEllipse(ctx, 0, 3, 14, 9); ctx.fill();
    ctx.restore();
    ctx.save(); p(); ctx.clip("evenodd");
    for (let i = 0; i < 26; i++) { const a = rand() * MKA_TAU, d = 16 + rand() * 14; const x = Math.cos(a) * d, y = Math.sin(a) * d * 0.7 - 3;
      ctx.fillStyle = mkaC(c[1], 0); mkEllipse(ctx, x, y, 1.5, 0.8, rand() * 3); ctx.fill(); }
    ctx.restore();
    ctx.strokeStyle = mkaC(c[0], -0.65, 0.55); ctx.lineWidth = 1.7; p(); ctx.stroke();
    mkaHi(ctx, -18, -12, 12, 5, -0.5, 0.55);
  } },
  roll: { c: ["#c8843a", "#f3d9a8"], draw(ctx, c, art, rand) {
    const one = (x, y, k) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
      const p = () => { ctx.beginPath(); ctx.moveTo(-30, 12); ctx.bezierCurveTo(-34, -20, 34, -20, 30, 12); ctx.bezierCurveTo(26, 22, -26, 22, -30, 12); ctx.closePath(); };
      mkaBake(ctx, p, c[0], 0, 0, 30, 0.55);
      const s = () => { ctx.beginPath(); ctx.moveTo(-18, -2); ctx.quadraticCurveTo(0, -12, 18, -4); ctx.quadraticCurveTo(0, -4, -18, -2); ctx.closePath(); };
      s(); ctx.fillStyle = c[1]; ctx.fill(); ctx.strokeStyle = mkaC(c[0], -0.4, 0.6); ctx.lineWidth = 1; ctx.stroke();
      mkaFlour(ctx, p, -26, -14, 52, 18, 20, rand);
      ctx.restore();
    };
    one(-14, -6, 0.8); one(14, 8, 0.95);
  } },
  croissant: { c: ["#d48a34", "#f3d29a"], draw(ctx, c) {
    const segs = [];
    for (let i = 0; i < 7; i++) {
      const t = i / 6, a = Math.PI * (1.1 + t * 0.8), k = 1 - Math.abs(t - 0.5) * 1.3;
      segs.push([Math.cos(a) * 32, 26 + Math.sin(a) * 30, 7 + 15 * k, 7 + 6 * k, a]);
    }
    for (const i of [0, 6, 1, 5, 2, 4, 3]) {
      const [x, y, rl, rs, a] = segs[i];
      const p = mkaCirc(ctx, x, y, rl, rs, a);
      mkaBake(ctx, p, c[0], x, y, rl, 0.55);
      ctx.strokeStyle = mkaC(c[1], 0, 0.6); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(x, y, rl * 0.75, rs * 0.55, a, -0.9, 0.9); ctx.stroke();
    }
  } },
  rugelach: { c: ["#c98a3e", "#5a2e1a"], draw(ctx, c) {
    const one = (x, y, rot, k) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
      const p = () => { ctx.beginPath(); ctx.moveTo(-25, 8); ctx.bezierCurveTo(-27, -17, 27, -17, 25, 8); ctx.quadraticCurveTo(0, 3, -25, 8); ctx.closePath(); };
      mkaBake(ctx, p, c[0], 0, -2, 25, 0.5);
      mkaClip(ctx, p, () => {
        // the chocolate showing between the rolled-up layers
        for (const k2 of [-13, -4, 5, 14]) {
          ctx.strokeStyle = mkaC(c[1], 0, 0.9); ctx.lineWidth = 2.8; ctx.beginPath(); ctx.moveTo(k2 - 5, -15); ctx.quadraticCurveTo(k2 + 2, -4, k2 - 1, 9); ctx.stroke();
          ctx.strokeStyle = mkaC(c[0], 0.4, 0.6); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(k2 - 2, -15); ctx.quadraticCurveTo(k2 + 5, -4, k2 + 2, 9); ctx.stroke();
        }
      });
      mkaLine(ctx, p, c[0], 1.4);
      ctx.fillStyle = "rgba(255,255,255,0.9)"; for (const [sx, sy] of [[-10, -9], [3, -11], [13, -5], [-17, -1], [8, -1]]) { mkEllipse(ctx, sx, sy, 1, 0.8); ctx.fill(); }
      ctx.restore();
    };
    one(-17, -9, -0.15, 0.78); one(17, -7, 0.2, 0.78); one(0, 13, 0, 0.98);
  } },
  burekas: { c: ["#d9973e", "#f3e2b4"], draw(ctx, c, art, rand) {
    const one = (x, y, rot, k) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
      const p = () => { ctx.beginPath(); ctx.moveTo(-26, 14); ctx.quadraticCurveTo(-30, 18, -24, 20); ctx.lineTo(24, 20); ctx.quadraticCurveTo(30, 18, 26, 14);
        ctx.lineTo(4, -20); ctx.quadraticCurveTo(0, -25, -4, -20); ctx.closePath(); };
      mkaBake(ctx, p, c[0], 0, 4, 26, 0.55);
      mkaClip(ctx, p, () => {
        ctx.strokeStyle = mkaC(c[0], -0.35, 0.6); ctx.lineWidth = 1;
        for (let k2 = 0; k2 < 3; k2++) { ctx.beginPath(); ctx.moveTo(-26, 15 + k2 * 1.8); ctx.lineTo(26, 15 + k2 * 1.8); ctx.stroke(); }
        ctx.fillStyle = mkaC(c[1], 0.1, 0.5); mkEllipse(ctx, 0, 21, 22, 2); ctx.fill();
      });
      mkaSesame(ctx, p, -16, -12, 32, 24, 22, rand, c[1]);
      ctx.restore();
    };
    one(-12, -6, -0.25, 0.85); one(13, 6, 0.15, 1);
  } },
  baguette: { c: ["#c98637", "#f3dcae"], draw(ctx, c, art, rand) {
    ctx.save(); ctx.rotate(-0.55);
    const p = () => { ctx.beginPath(); ctx.moveTo(-46, 2); ctx.bezierCurveTo(-46, -10, -30, -12, 0, -12); ctx.bezierCurveTo(30, -12, 46, -10, 46, 0);
      ctx.bezierCurveTo(46, 10, 30, 11, 0, 11); ctx.bezierCurveTo(-30, 11, -46, 12, -46, 2); ctx.closePath(); };
    mkaBake(ctx, p, c[0], 0, -2, 40, 0.5);
    for (let k = -2; k <= 2; k++) {
      ctx.save(); ctx.translate(k * 16, -2); ctx.rotate(0.5);
      ctx.beginPath(); ctx.moveTo(-9, 0); ctx.quadraticCurveTo(0, -4, 9, 0); ctx.quadraticCurveTo(0, 3, -9, 0); ctx.closePath();
      const g = ctx.createLinearGradient(0, -3, 0, 3); g.addColorStop(0, mkaC(c[0], -0.45)); g.addColorStop(0.5, c[1]); g.addColorStop(1, c[1]);
      ctx.fillStyle = g; ctx.fill();
      ctx.restore();
    }
    mkaFlour(ctx, p, -44, -12, 88, 22, 40, rand);
    ctx.restore();
  } },
  pretzel: { c: ["#8a4418", "#ffffff"], draw(ctx, c, art, rand) {
    const rope = () => { ctx.beginPath(); ctx.moveTo(-26, 18); ctx.bezierCurveTo(-10, 8, 6, -6, 10, -16); ctx.bezierCurveTo(16, -34, 42, -28, 36, -4);
      ctx.bezierCurveTo(32, 20, 12, 32, 0, 32); ctx.bezierCurveTo(-12, 32, -32, 20, -36, -4); ctx.bezierCurveTo(-42, -28, -16, -34, -10, -16);
      ctx.bezierCurveTo(-6, -6, 10, 8, 26, 18); };
    ctx.lineCap = "round";
    rope(); ctx.strokeStyle = mkaC(c[0], -0.5); ctx.lineWidth = 13; ctx.stroke();
    rope(); ctx.strokeStyle = c[0]; ctx.lineWidth = 10.5; ctx.stroke();
    ctx.save(); ctx.translate(-1.5, -2); rope(); ctx.strokeStyle = mkaC(c[0], 0.3); ctx.lineWidth = 4.5; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(-2.2, -3); rope(); ctx.strokeStyle = "rgba(255,230,190,0.4)"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
    for (let i = 0; i < 26; i++) {
      const t = rand();
      const pts = [[-26, 18], [10, -16], [36, -4], [0, 32], [-36, -4], [-10, -16], [26, 18], [24, -26], [-24, -26], [20, 24], [-20, 24]];
      const q = pts[Math.floor(t * pts.length)];
      const x = q[0] + (rand() - 0.5) * 8, y = q[1] + (rand() - 0.5) * 6 - 2;
      ctx.fillStyle = mkaC(c[1], 0, 0.95); ctx.beginPath(); ctx.moveTo(x, y - 1.6); ctx.lineTo(x + 1.5, y); ctx.lineTo(x, y + 1.4); ctx.lineTo(x - 1.5, y); ctx.closePath(); ctx.fill();
    }
  } },
  tortilla: { c: ["#ecd29a", "#9a6a32"], draw(ctx, c, art, rand) {
    for (let i = 0; i < 4; i++) {
      const y = 20 - i * 6;
      const p = mkaBlobPath(ctx, 0, y, 42, 14, 0.05, 14, rand);
      mkaPaint(ctx, p, c[0], 0, y, 42, { hi: 0.25, lo: -0.25, rim: 0.08, lw: 1.3 });
      if (i === 3) mkaClip(ctx, p, () => { for (let k = 0; k < 22; k++) { const x = (rand() - 0.5) * 70, yy = y + (rand() - 0.5) * 20;
        const g = ctx.createRadialGradient(x, yy, 0, x, yy, 4); g.addColorStop(0, mkaC(c[1], 0, 0.7)); g.addColorStop(1, mkaC(c[1], 0, 0)); ctx.fillStyle = g; mkEllipse(ctx, x, yy, 4, 2.4); ctx.fill(); } });
    }
  } },
  concha: { c: ["#d9a35a", "#f6bfcf"], draw(ctx, c) {
    const base = () => { ctx.beginPath(); ctx.moveTo(-36, 14); ctx.bezierCurveTo(-38, -20, 38, -20, 36, 14); ctx.bezierCurveTo(32, 26, -32, 26, -36, 14); ctx.closePath(); };
    mkaBake(ctx, base, c[0], 0, 4, 36, 0.3);
    const top = () => { ctx.beginPath(); ctx.moveTo(-33, 8); ctx.bezierCurveTo(-36, -24, 36, -24, 33, 8); ctx.quadraticCurveTo(0, 16, -33, 8); ctx.closePath(); };
    mkaPaint(ctx, top, c[1], 0, -4, 34, { hi: 0.4, lo: -0.25 });
    mkaClip(ctx, top, () => {
      ctx.strokeStyle = mkaC(c[1], -0.35, 0.75); ctx.lineWidth = 1.6;
      for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(k * 12, -22); ctx.stroke(); }
      for (let r = 10; r < 44; r += 9) { ctx.beginPath(); ctx.ellipse(0, 14, r, r * 0.8, 0, Math.PI, MKA_TAU); ctx.stroke(); }
    });
    mkaHi(ctx, -14, -10, 12, 5, -0.4, 0.5);
  } },
  cake: { c: ["#f6c3d4", "#eac08a", "#d6283a"], draw(ctx, c) {
    const top = -12, bot = 30, rx = 36, ry = 11;
    const side = () => { ctx.beginPath(); ctx.moveTo(-rx, top); ctx.lineTo(-rx, bot); ctx.ellipse(0, bot, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(rx, top); ctx.closePath(); };
    side(); ctx.fillStyle = mkaCyl(ctx, -rx, rx, c[0]); ctx.fill();
    mkaClip(ctx, side, () => {
      // drips of icing
      ctx.fillStyle = mkaC(c[0], 0.2);
      ctx.beginPath(); ctx.moveTo(-rx, top);
      for (let k = 0; k <= 12; k++) { const x = -rx + k * rx / 6, d = 6 + ((k * 7) % 5) * 3; ctx.quadraticCurveTo(x - 3, top + d + 6, x, top + d); }
      ctx.lineTo(rx, top - 5); ctx.lineTo(-rx, top - 5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.75)"; for (let k = -3; k <= 3; k++) { mkEllipse(ctx, k * 10, 20 + Math.abs(k) * 0.3, 2.2, 2.2); ctx.fill(); }
    });
    mkaLine(ctx, side, c[0], 1.6);
    const tp = mkaCirc(ctx, 0, top, rx, ry);
    tp(); ctx.fillStyle = mkaVert(ctx, top - ry, top + ry, c[0], 0.45, 0.05); ctx.fill(); mkaLine(ctx, tp, c[0], 1.4);
    for (let k = 0; k < 10; k++) { const a = k / 10 * MKA_TAU; const x = Math.cos(a) * rx * 0.82, y = top + Math.sin(a) * ry * 0.75;
      ctx.fillStyle = mkaC(c[0], 0.35); mkEllipse(ctx, x, y, 3.6, 2.6); ctx.fill(); ctx.strokeStyle = mkaC(c[0], -0.3, 0.6); ctx.lineWidth = 0.7; ctx.stroke(); }
    for (const [x, y] of [[-12, -16], [10, -17], [0, -9]]) {
      mkaPaint(ctx, mkaCirc(ctx, x, y, 5.5, 5.2), c[2], x, y, 5.5, { hi: 0.45, lw: 1 });
      mkaSpark(ctx, x - 2, y - 2, 1.2);
      ctx.strokeStyle = "#4a7a2a"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.quadraticCurveTo(x + 2, y - 9, x + 4, y - 11); ctx.stroke();
    }
  } },
  cookie: { c: ["#d39a52", "#4a2614"], draw(ctx, c, art, rand) {
    const one = (x, y, rx, ry, rot) => {
      const p = mkaBlobPath(ctx, x, y, rx, ry, 0.07, 12, rand);
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.translate(-x, -y);
      ctx.fillStyle = mkaC(c[0], -0.35); mkEllipse(ctx, x, y + 3, rx, ry); ctx.fill();
      mkaPaint(ctx, p, c[0], x, y, rx, { hi: 0.35, lo: -0.3 });
      mkaClip(ctx, p, () => {
        ctx.strokeStyle = mkaC(c[0], -0.3, 0.5); ctx.lineWidth = 0.9;
        for (let i = 0; i < 6; i++) { const a = rand() * 6, d = rand() * rx * 0.6; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.5); ctx.lineTo(x + Math.cos(a) * d + 5, y + Math.sin(a) * d * 0.5 + 2); ctx.stroke(); }
        for (let i = 0; i < 8; i++) { const a = rand() * 6.3, d = Math.sqrt(rand()) * rx * 0.8, cx = x + Math.cos(a) * d, cy = y + Math.sin(a) * d * (ry / rx);
          ctx.fillStyle = c[1]; mkEllipse(ctx, cx, cy, 3, 2.4, rand()); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.35)"; mkEllipse(ctx, cx - 0.8, cy - 0.8, 1, 0.6); ctx.fill(); }
      });
      ctx.restore();
    };
    one(-14, -10, 22, 14, -0.1); one(12, 2, 24, 15, 0.1); one(-4, 18, 26, 15, 0);
  } },
  donut: { c: ["#d89a52", "#f37aa8"], draw(ctx, c, art, rand) {
    const ring = () => { ctx.beginPath(); ctx.ellipse(0, 6, 40, 30, 0, 0, MKA_TAU); ctx.ellipse(0, 1, 11, 7, 0, 0, MKA_TAU, true); };
    ring(); ctx.fillStyle = mkaVert(ctx, -24, 36, c[0], 0.2, -0.4); ctx.fill("evenodd"); mkaLine(ctx, ring, c[0], 1.6);
    const glaze = () => { ctx.beginPath();
      for (let i = 0; i <= 40; i++) { const a = i / 40 * MKA_TAU, k = 0.84 + Math.sin(i * 1.7) * 0.05 + (i % 3 ? 0 : 0.04); const x = Math.cos(a) * 40 * k, y = 2 + Math.sin(a) * 28 * k; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.closePath(); ctx.ellipse(0, 1, 13, 8.5, 0, 0, MKA_TAU, true); };
    glaze(); const g = ctx.createRadialGradient(-12, -12, 2, 0, 2, 40); g.addColorStop(0, mkaC(c[1], 0.45)); g.addColorStop(0.6, c[1]); g.addColorStop(1, mkaC(c[1], -0.25));
    ctx.fillStyle = g; ctx.fill("evenodd");
    ctx.save(); glaze(); ctx.clip("evenodd");
    const sp = ["#ffffff", "#ffd23a", "#4ab8f0", "#7ad04a", "#b06ad0"];
    for (let i = 0; i < 45; i++) { const a = rand() * MKA_TAU, d = 15 + rand() * 18, x = Math.cos(a) * d, y = 2 + Math.sin(a) * d * 0.72;
      ctx.strokeStyle = sp[i % 5]; ctx.lineWidth = 1.6; const r = rand() * 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(r) * 3, y + Math.sin(r) * 3); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = mkaC(c[1], -0.4, 0.5); ctx.lineWidth = 1.2; glaze(); ctx.stroke();
    mkaHi(ctx, -20, -10, 10, 4, -0.5, 0.7);
  } },
  pie: { c: ["#d9a052", "#b0243a"], draw(ctx, c) {
    const tin = () => { ctx.beginPath(); ctx.ellipse(0, 4, 44, 20, 0, 0, Math.PI); ctx.lineTo(-44, 4); ctx.closePath(); };
    ctx.fillStyle = mkaCyl(ctx, -44, 44, "#a9a9b0"); ctx.beginPath(); ctx.moveTo(-44, 4); ctx.ellipse(0, 4, 44, 20, 0, Math.PI, 0, true); ctx.lineTo(40, 16); ctx.ellipse(0, 16, 40, 18, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
    void tin;
    const top = mkaCirc(ctx, 0, 2, 42, 18);
    top(); ctx.fillStyle = mkaC(c[1], -0.1); ctx.fill();
    mkaClip(ctx, top, () => {
      ctx.fillStyle = mkaC(c[1], 0.2); for (let k = 0; k < 14; k++) { mkEllipse(ctx, -36 + (k * 37) % 72, -10 + (k * 13) % 24, 3, 2); ctx.fill(); }
      for (let k = -4; k <= 4; k++) for (const dir of [1, -1]) {
        ctx.save(); ctx.translate(k * 10, 2); ctx.scale(1, 0.43); ctx.rotate(dir * 0.75);
        mkRoundRect(ctx, -3.6, -60, 7.2, 120, 3.6); ctx.fillStyle = mkaCyl(ctx, -3.6, 3.6, c[0]); ctx.fill();
        ctx.strokeStyle = mkaC(c[0], -0.5, 0.5); ctx.lineWidth = 1.2; ctx.stroke();
        ctx.restore();
      }
    });
    // the crimped edge
    for (let k = 0; k < 28; k++) { const a = k / 28 * MKA_TAU, x = Math.cos(a) * 41, y = 2 + Math.sin(a) * 17.5;
      mkaPaint(ctx, mkaCirc(ctx, x, y, 5, 3.6, a), c[0], x, y, 5, { lw: 0.9, rim: 0 }); }
    mkaHi(ctx, -18, -6, 14, 4, -0.15, 0.4);
  } },
  slice: { c: ["#b86e2a", "#f2dcae"], draw(ctx, c, art, rand) {
    const shape = (dx, dy) => () => { ctx.beginPath(); ctx.moveTo(-28 + dx, 34 + dy); ctx.lineTo(-30 + dx, -6 + dy);
      ctx.bezierCurveTo(-44 + dx, -12 + dy, -40 + dx, -38 + dy, -18 + dx, -34 + dy); ctx.bezierCurveTo(-8 + dx, -44 + dy, 8 + dx, -44 + dy, 18 + dx, -34 + dy);
      ctx.bezierCurveTo(40 + dx, -38 + dy, 44 + dx, -12 + dy, 30 + dx, -6 + dy); ctx.lineTo(28 + dx, 34 + dy); ctx.closePath(); };
    const back = shape(5, 4), front = shape(0, 0);
    back(); ctx.fillStyle = mkaC(c[0], -0.25); ctx.fill(); mkaLine(ctx, back, c[0], 1.5);
    front(); ctx.fillStyle = mkaVert(ctx, -40, 34, c[0], 0.1, -0.2); ctx.fill();
    ctx.save(); ctx.translate(0, 1); ctx.scale(0.86, 0.87);
    const inner = shape(0, 0); inner(); const g = ctx.createRadialGradient(-10, -14, 2, 0, 0, 44); g.addColorStop(0, mkaC(c[1], 0.3)); g.addColorStop(1, mkaC(c[1], -0.08));
    ctx.fillStyle = g; ctx.fill();
    mkaClip(ctx, inner, () => { for (let i = 0; i < 60; i++) { ctx.fillStyle = mkaC(c[1], -0.25, 0.6); mkEllipse(ctx, -30 + rand() * 60, -36 + rand() * 70, 0.6 + rand() * 1.4, 0.5 + rand()); ctx.fill(); } });
    ctx.restore();
    mkaLine(ctx, front, c[0], 1.6);
  } },
};
MK_ART.bread = mkaKind(MKA_BREAD, "loaf");

// ---------- 4. Sweets (dessert) ----------
// A box seen from above-front: top face, front face and right side (for halva, cheese blocks, knafeh …).
// (x, y) = front-top-left corner, w × h front, d = depth (goes up-right).
function mkaBlock(ctx, x, y, w, h, d, colTop, colFront, colSide, lw = 1.6) {
  const dx = d * 0.6, dy = -d * 0.5;
  const top = () => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx, y + dy); ctx.lineTo(x + w + dx, y + dy); ctx.lineTo(x + w, y); ctx.closePath(); };
  const front = () => { ctx.beginPath(); ctx.rect(x, y, w, h); };
  const side = () => { ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w + dx, y + dy); ctx.lineTo(x + w + dx, y + dy + h); ctx.lineTo(x + w, y + h); ctx.closePath(); };
  side(); ctx.fillStyle = mkaVert(ctx, y + dy, y + h, colSide, -0.1, -0.35); ctx.fill();
  front(); ctx.fillStyle = mkaVert(ctx, y, y + h, colFront, 0.08, -0.2); ctx.fill();
  top(); ctx.fillStyle = mkaVert(ctx, y + dy, y, colTop, 0.3, 0.05); ctx.fill();
  const all = () => { ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y); ctx.lineTo(x + dx, y + dy); ctx.lineTo(x + w + dx, y + dy); ctx.lineTo(x + w + dx, y + dy + h); ctx.lineTo(x + w, y + h); ctx.closePath(); };
  mkaLine(ctx, all, colFront, lw, 0.55);
  ctx.strokeStyle = mkaC(colTop, 0.5, 0.6); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 1, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w + dx - 0.5, y + dy + 0.5); ctx.stroke();
  return { top, front, side, dx, dy };
}

const MKA_DESSERT = {
  halva: { c: ["#e6cf9f", "#6e4128", "#8fbf5a"], draw(ctx, c, art, rand) {
    // wax paper under it
    ctx.fillStyle = "#f6f2ea"; ctx.beginPath(); ctx.moveTo(-44, 26); ctx.lineTo(-30, 12); ctx.lineTo(44, 14); ctx.lineTo(36, 34); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(120,100,80,0.35)"; ctx.lineWidth = 1; ctx.stroke();
    const b = mkaBlock(ctx, -34, -4, 54, 30, 36, c[0], mkaC(c[0], -0.05), mkaC(c[0], -0.15));
    // marble swirls on the top and the front, pistachios on top
    mkaClip(ctx, b.top, () => {
      ctx.strokeStyle = mkaC(c[1], 0, 0.85); ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(-34, -10); ctx.bezierCurveTo(-14, -24, -2, 2, 14, -14); ctx.bezierCurveTo(24, -24, 34, -14, 44, -20); ctx.stroke();
      ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-26, -6); ctx.bezierCurveTo(-8, -14, 6, -2, 30, -10); ctx.stroke();
      for (let i = 0; i < 16; i++) { ctx.fillStyle = mkaC(c[2], (rand() - 0.5) * 0.4); mkEllipse(ctx, -28 + rand() * 66, -20 + rand() * 16, 2.2, 1.6, rand() * 3); ctx.fill(); }
    });
    mkaClip(ctx, b.front, () => {
      ctx.strokeStyle = mkaC(c[0], -0.25, 0.5); ctx.lineWidth = 0.7;
      for (let i = 0; i < 40; i++) { const x = -34 + rand() * 54, y = -4 + rand() * 30; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 2 + rand() * 4, y + (rand() - 0.5)); ctx.stroke(); }
      ctx.strokeStyle = mkaC(c[1], 0, 0.85); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-34, 6); ctx.bezierCurveTo(-20, 0, -10, 18, 2, 8); ctx.bezierCurveTo(10, 2, 16, 14, 22, 10); ctx.stroke();
      ctx.fillStyle = mkaC(c[2], 0); for (let i = 0; i < 5; i++) { mkEllipse(ctx, -30 + rand() * 48, 2 + rand() * 20, 2, 1.4, rand() * 3); ctx.fill(); }
    });
  } },
  baklava: { c: ["#d9a040", "#7aaa3a", "#f3d08a"], draw(ctx, c, art, rand) {
    const one = (x, y, k) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
      const top = () => { ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(0, -11); ctx.lineTo(22, 0); ctx.lineTo(0, 11); ctx.closePath(); };
      const side = () => { ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(0, 11); ctx.lineTo(22, 0); ctx.lineTo(22, 10); ctx.lineTo(0, 21); ctx.lineTo(-22, 10); ctx.closePath(); };
      side(); ctx.fillStyle = mkaC(c[2], -0.05); ctx.fill();
      mkaClip(ctx, side, () => { for (let i = 0; i < 6; i++) { ctx.strokeStyle = i % 2 ? mkaC(c[0], -0.25) : mkaC(c[2], 0.3); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(-22, 1.5 + i * 1.6); ctx.lineTo(0, 12.5 + i * 1.6); ctx.lineTo(22, 1.5 + i * 1.6); ctx.stroke(); }
        ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.beginPath(); ctx.moveTo(0, 11); ctx.lineTo(22, 0); ctx.lineTo(22, 12); ctx.lineTo(0, 22); ctx.fill(); });
      top(); const g = ctx.createLinearGradient(-20, -10, 20, 10); g.addColorStop(0, mkaC(c[0], 0.35)); g.addColorStop(1, mkaC(c[0], -0.15)); ctx.fillStyle = g; ctx.fill();
      mkaClip(ctx, top, () => { ctx.strokeStyle = mkaC(c[0], -0.3, 0.5); ctx.lineWidth = 0.8; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(-22 + i * 3, i * 1.5); ctx.lineTo(i * 3, 11 + i * 1.5 - 22); ctx.stroke(); } });
      for (let i = 0; i < 12; i++) { ctx.fillStyle = mkaC(c[1], (rand() - 0.5) * 0.4); mkEllipse(ctx, (rand() - 0.5) * 12, (rand() - 0.5) * 5, 1.6, 1.2, rand() * 3); ctx.fill(); }
      mkaHi(ctx, -8, -3, 8, 2.5, -0.45, 0.6);
      const out = () => { ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(0, -11); ctx.lineTo(22, 0); ctx.lineTo(22, 10); ctx.lineTo(0, 21); ctx.lineTo(-22, 10); ctx.closePath(); };
      mkaLine(ctx, out, c[0], 1.3);
      ctx.restore();
    };
    one(-17, -12, 0.9); one(17, -12, 0.9); one(0, 8, 1.05);
  } },
  pudding: { c: ["#f6efe0", "#d8304a", "#8fbf5a"], draw(ctx, c, art, rand) {
    // malabi in a glass: milk pudding, rose syrup, pistachios
    const glass = () => { ctx.beginPath(); ctx.moveTo(-28, -22); ctx.lineTo(28, -22); ctx.bezierCurveTo(28, 10, 20, 30, 0, 32); ctx.bezierCurveTo(-20, 30, -28, 10, -28, -22); ctx.closePath(); };
    mkaClip(ctx, glass, () => {
      ctx.fillStyle = mkaCyl(ctx, -28, 28, c[0], 1, 0.4); ctx.fillRect(-30, -12, 60, 46);
      ctx.fillStyle = mkaC(c[1], 0); ctx.beginPath(); ctx.ellipse(0, -12, 28, 6, 0, 0, MKA_TAU); ctx.fill();
      ctx.fillStyle = mkaC(c[1], -0.15); ctx.fillRect(-30, -12, 60, 4);
    });
    ctx.fillStyle = mkaC(c[1], 0.15); mkEllipse(ctx, 0, -14, 26, 5.5); ctx.fill();
    ctx.fillStyle = mkaC(c[1], 0.45, 0.6); mkEllipse(ctx, -8, -15, 10, 2); ctx.fill();
    for (let i = 0; i < 14; i++) { ctx.fillStyle = i % 3 ? mkaC(c[2], (rand() - 0.5) * 0.4) : "#fffaf0"; mkEllipse(ctx, (rand() - 0.5) * 34, -14 + (rand() - 0.5) * 6, 1.6, 1.1, rand() * 3); ctx.fill(); }
    // the glass
    glass(); ctx.fillStyle = "rgba(220,240,250,0.18)"; ctx.fill();
    ctx.strokeStyle = "rgba(90,120,140,0.75)"; ctx.lineWidth = 1.6; glass(); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-22, -16); ctx.bezierCurveTo(-22, 4, -18, 18, -10, 24); ctx.stroke();
    ctx.strokeStyle = "rgba(90,120,140,0.5)"; ctx.lineWidth = 1.2; mkEllipse(ctx, 0, -22, 28, 5); ctx.stroke();
    // a little foot
    ctx.fillStyle = "rgba(200,225,235,0.7)"; mkEllipse(ctx, 0, 34, 16, 4); ctx.fill(); ctx.strokeStyle = "rgba(90,120,140,0.6)"; ctx.stroke();
  } },
  chocolate: { c: ["#5a2e1c", "#c8283a", "#d8d8e0"], draw(ctx, c) {
    ctx.save(); ctx.rotate(-0.35);
    // the bar
    mkaBlock(ctx, -26, -30, 46, 52, 8, mkaC(c[0], 0.1), c[0], mkaC(c[0], -0.2));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
      const x = -24 + i * 15, y = -28 + j * 12.5;
      ctx.fillStyle = mkaC(c[0], 0.12); mkRoundRect(ctx, x + 0.5, y + 0.5, 13, 11, 1.5); ctx.fill();
      ctx.fillStyle = mkaC(c[0], -0.25); mkRoundRect(ctx, x + 2.5, y + 2.5, 10, 8, 1.2); ctx.fill();
      ctx.fillStyle = mkaC(c[0], 0.05); mkRoundRect(ctx, x + 3, y + 2.8, 8.5, 6.8, 1.2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(x + 3, y + 2.8, 8.5, 1.5);
    }
    // silver foil, then the paper wrapper on the lower half
    ctx.fillStyle = mkaCyl(ctx, -28, 28, c[2]); ctx.beginPath(); ctx.moveTo(-28, 10); ctx.lineTo(-20, 6); ctx.lineTo(-12, 9); ctx.lineTo(-4, 5); ctx.lineTo(4, 9); ctx.lineTo(12, 5); ctx.lineTo(22, 8); ctx.lineTo(28, 6); ctx.lineTo(28, 40); ctx.lineTo(-28, 40); ctx.closePath(); ctx.fill();
    const wrap = () => mkRoundRect(ctx, -29, 14, 58, 28, 2);
    wrap(); ctx.fillStyle = mkaCyl(ctx, -29, 29, c[1], 1, 0.6); ctx.fill(); mkaLine(ctx, wrap, c[1], 1.4);
    ctx.fillStyle = "#f4e3b0"; mkRoundRect(ctx, -20, 22, 40, 12, 6); ctx.fill();
    ctx.fillStyle = c[0]; mkRoundRect(ctx, -14, 26, 28, 2.4, 1.2); ctx.fill(); mkRoundRect(ctx, -10, 30, 20, 1.6, 0.8); ctx.fill();
    ctx.restore();
  } },
  candy: { c: ["#e8344a", "#ffd23a", "#4ab8f0"], draw(ctx, c) {
    const one = (x, y, rot, col, col2) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      for (const s of [-1, 1]) {
        const tw = () => { ctx.beginPath(); ctx.moveTo(s * 12, 0); ctx.lineTo(s * 24, -9); ctx.quadraticCurveTo(s * 21, 0, s * 24, 9); ctx.closePath(); };
        tw(); ctx.fillStyle = mkaVert(ctx, -9, 9, col, 0.3, -0.3); ctx.fill(); mkaLine(ctx, tw, col, 1.2);
        ctx.strokeStyle = mkaC(col, -0.3, 0.6); ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(s * 14, 0); ctx.lineTo(s * 22, -5); ctx.moveTo(s * 14, 0); ctx.lineTo(s * 22, 5); ctx.stroke();
      }
      const p = mkaCirc(ctx, 0, 0, 14, 11);
      mkaPaint(ctx, p, col, 0, 0, 14, { hi: 0.5 });
      mkaClip(ctx, p, () => { ctx.strokeStyle = col2; ctx.lineWidth = 3; for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 7 - 6, -12); ctx.lineTo(k * 7 + 6, 12); ctx.stroke(); } });
      mkaLine(ctx, p, col, 1.3);
      mkaHi(ctx, -4, -5, 6, 2.5, -0.3, 0.9);
      ctx.restore();
    };
    one(-14, -14, -0.3, c[1], "rgba(255,255,255,0.7)"); one(16, -8, 0.4, c[2], "rgba(255,255,255,0.7)"); one(0, 14, 0.05, c[0], "rgba(255,255,255,0.75)");
  } },
  lollipop: { c: ["#e8344a", "#ffffff", "#4ab8f0"], draw(ctx, c) {
    ctx.fillStyle = mkaCyl(ctx, -2, 2, "#f2efe8"); ctx.fillRect(-2, 4, 4, 38); ctx.strokeStyle = "rgba(120,110,100,0.5)"; ctx.lineWidth = 1; ctx.strokeRect(-2, 4, 4, 38);
    const p = mkaCirc(ctx, 0, -10, 29, 29);
    p(); ctx.fillStyle = c[0]; ctx.fill();
    mkaClip(ctx, p, () => {
      for (let k = 0; k < 3; k++) {
        ctx.strokeStyle = [c[1], c[2], c[1]][k]; ctx.lineWidth = 5;
        ctx.beginPath();
        for (let t = 0; t < 16; t += 0.15) { const r = t * 2, a = t + k * 2.1; const x = Math.cos(a) * r, y = -10 + Math.sin(a) * r; t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
      const g = ctx.createRadialGradient(-10, -22, 2, 0, -10, 32); g.addColorStop(0, "rgba(255,255,255,0.35)"); g.addColorStop(0.6, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(0,0,0,0.3)");
      ctx.fillStyle = g; ctx.fillRect(-30, -40, 60, 60);
    });
    mkaLine(ctx, p, c[0], 1.8);
    mkaHi(ctx, -12, -22, 9, 4.5, -0.7, 0.85);
    // cellophane twist under it
    ctx.fillStyle = "rgba(240,240,255,0.5)"; ctx.beginPath(); ctx.moveTo(-6, 18); ctx.lineTo(6, 18); ctx.lineTo(3, 24); ctx.lineTo(-3, 24); ctx.closePath(); ctx.fill();
  } },
  icecream: { c: ["#f6b8c8", "#fff3d6", "#8a4a2a"], draw(ctx, c, art) {
    // the waffle cone
    const cone = () => { ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.lineTo(1.5, 44); ctx.quadraticCurveTo(0, 46, -1.5, 44); ctx.closePath(); };
    cone(); ctx.fillStyle = mkaCyl(ctx, -20, 20, "#d9a052"); ctx.fill();
    mkaClip(ctx, cone, () => { ctx.strokeStyle = "rgba(120,70,20,0.6)"; ctx.lineWidth = 1.1;
      for (let k = -6; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(k * 7, 0); ctx.lineTo(k * 7 + 26, 44); ctx.stroke(); ctx.beginPath(); ctx.moveTo(k * 7, 0); ctx.lineTo(k * 7 - 26, 44); ctx.stroke(); } });
    mkaLine(ctx, cone, "#d9a052", 1.5);
    const scoop = (x, y, r, col) => {
      const p = () => { ctx.beginPath(); ctx.moveTo(-r + x, y + r * 0.35);
        for (let k = 0; k <= 8; k++) ctx.quadraticCurveTo(x - r + (k + 0.5) * r / 4, y + r * 0.6 + (k % 2 ? -1 : 3), x - r + (k + 1) * r / 4, y + r * 0.4);
        ctx.bezierCurveTo(x + r * 1.15, y - r * 0.5, x + r * 0.5, y - r * 1.05, x, y - r); ctx.bezierCurveTo(x - r * 0.5, y - r * 1.05, x - r * 1.15, y - r * 0.5, x - r, y + r * 0.35); ctx.closePath(); };
      mkaPaint(ctx, p, col, x, y, r, { hi: 0.4, lo: -0.3 });
      mkaHi(ctx, x - r * 0.35, y - r * 0.5, r * 0.35, r * 0.18, -0.5, 0.7);
    };
    scoop(0, -4, 22, c[1]);
    scoop(0, -26, 18, c[0]);
    ctx.fillStyle = mkaC(c[2], 0); for (const [x, y, a] of [[-6, -34, 0.5], [6, -30, -0.6], [-2, -22, 1.2], [10, -36, 0.1], [-12, -26, -0.4]]) { mkRoundRect(ctx, x - 2, y - 0.7, 4, 1.4, 0.7); ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = ["#ffd23a", "#4ab8f0", "#7ad04a", "#ffffff", "#e8344a"][Math.round(Math.abs(x)) % 5]; ctx.fillRect(-2, -0.7, 4, 1.4); ctx.restore(); }
    mkaPaint(ctx, mkaCirc(ctx, 2, -44, 5, 5), "#d6182a", 2, -44, 5, { hi: 0.5, lw: 1 });
    mkaSpark(ctx, 0, -46, 1.2);
    void art;
  } },
  honeycomb: { c: ["#f2a81e", "#f7d77a", "#c97a10"], draw(ctx, c) {
    const slab = () => { ctx.beginPath(); ctx.moveTo(-40, -22); ctx.lineTo(36, -26); ctx.lineTo(40, 18); ctx.quadraticCurveTo(10, 26, -36, 22); ctx.closePath(); };
    ctx.fillStyle = mkaC(c[2], -0.2); ctx.save(); ctx.translate(2, 5); slab(); ctx.fill(); ctx.restore();
    slab(); ctx.fillStyle = mkaC(c[0], -0.1); ctx.fill();
    mkaClip(ctx, slab, () => {
      const r = 5.4, w = r * Math.sqrt(3);
      for (let row = -6; row < 7; row++) for (let col = -6; col < 7; col++) {
        const x = col * w + (row % 2 ? w / 2 : 0), y = row * r * 1.5;
        ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; ctx.lineTo(x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.86); } ctx.closePath();
        const capped = (row * 7 + col * 3) % 5 === 0;
        const g = ctx.createLinearGradient(x, y - r, x, y + r);
        if (capped) { g.addColorStop(0, mkaC(c[1], 0.4)); g.addColorStop(1, c[1]); }
        else { g.addColorStop(0, mkaC(c[0], -0.35)); g.addColorStop(1, mkaC(c[0], 0.25)); }
        ctx.fillStyle = g; ctx.fill();
        ctx.strokeStyle = mkaC(c[1], 0.3, 0.9); ctx.lineWidth = 1.2; ctx.stroke();
        if (!capped) { ctx.fillStyle = "rgba(255,255,255,0.55)"; mkEllipse(ctx, x - 1.5, y - 1.8, 1.2, 0.7, -0.5); ctx.fill(); }
      }
    });
    mkaLine(ctx, slab, c[2], 1.6);
    // a honey drip
    const drip = () => { ctx.beginPath(); ctx.moveTo(10, 20); ctx.quadraticCurveTo(12, 30, 13, 34); ctx.arc(14.5, 35, 3, Math.PI, 0, true); ctx.quadraticCurveTo(17, 28, 20, 20); ctx.closePath(); };
    drip(); ctx.fillStyle = mkaCyl(ctx, 10, 20, c[0]); ctx.fill(); mkaHi(ctx, 13, 30, 1.2, 3, 0, 0.8);
    mkaHi(ctx, -20, -14, 16, 5, -0.1, 0.35);
  } },
  jelly: { c: ["#e8344a", "#f2f2f6"], draw(ctx, c) {
    ctx.fillStyle = mkaCyl(ctx, -42, 42, c[1]); mkEllipse(ctx, 0, 28, 42, 10); ctx.fill(); ctx.strokeStyle = "rgba(90,100,120,0.5)"; ctx.lineWidth = 1.3; ctx.stroke();
    const p = () => { ctx.beginPath(); ctx.moveTo(-32, 26);
      ctx.bezierCurveTo(-34, 8, -28, -4, -22, -10); ctx.lineTo(-24, -16); ctx.bezierCurveTo(-20, -34, 20, -34, 24, -16); ctx.lineTo(22, -10);
      ctx.bezierCurveTo(28, -4, 34, 8, 32, 26); ctx.quadraticCurveTo(0, 34, -32, 26); ctx.closePath(); };
    p(); const g = ctx.createRadialGradient(-10, -14, 2, 0, 6, 40); g.addColorStop(0, mkaC(c[0], 0.45, 0.95)); g.addColorStop(0.5, mkaC(c[0], 0, 0.9)); g.addColorStop(1, mkaC(c[0], -0.35, 0.95));
    ctx.fillStyle = g; ctx.fill();
    mkaClip(ctx, p, () => {
      ctx.strokeStyle = mkaC(c[0], -0.3, 0.45); ctx.lineWidth = 1.6;
      for (const k of [-2, -1, 0, 1, 2]) { ctx.beginPath(); ctx.moveTo(k * 7, -26); ctx.quadraticCurveTo(k * 15, 0, k * 13, 30); ctx.stroke(); }
      ctx.fillStyle = mkaC(c[0], 0.5, 0.5); mkEllipse(ctx, 6, 18, 18, 6); ctx.fill();
    });
    mkaLine(ctx, p, c[0], 1.6);
    mkaHi(ctx, -14, -18, 8, 4, -0.6, 0.9); mkaHi(ctx, -22, 4, 3, 10, 0.2, 0.6); mkaSpark(ctx, -16, -20, 2);
  } },
  marzipan: { c: ["#f29ab0", "#f6c04a", "#a8d070"], draw(ctx, c, art, rand) {
    // little marzipan fruits: a strawberry, an orange, a pear (soft, matte)
    ctx.save(); ctx.translate(-18, 0); ctx.scale(0.55, 0.55); MKA_PRODUCE.heart.draw(ctx, ["#e85a6a", "#fff0c0", "#8ac060"], art, rand); ctx.restore();
    ctx.save(); ctx.translate(18, -6); ctx.scale(0.5, 0.5); MKA_PRODUCE.citrus.draw(ctx, [c[1], "#fff0c0", "#8ac060"], art, rand, false); ctx.restore();
    ctx.save(); ctx.translate(0, 18); ctx.scale(0.55, 0.55); MKA_PRODUCE.pear.draw(ctx, [c[2], "#f2a070", "#7ab050"], art, rand); ctx.restore();
    void c;
  } },
  macaron: { c: ["#f6a8c0", "#a8d8b0", "#c8b0e8"], draw(ctx, c) {
    const one = (y, col, fill) => {
      const shell = (yy) => () => { ctx.beginPath(); ctx.ellipse(0, yy, 28, 9, 0, 0, MKA_TAU); };
      // bottom shell, filling, top shell (with the ruffled "feet")
      mkaPaint(ctx, shell(y + 7), col, 0, y + 7, 28, { hi: 0.2, rim: 0.1, lw: 1.3 });
      ctx.fillStyle = fill; mkRoundRect(ctx, -25, y - 2, 50, 7, 3.5); ctx.fill(); ctx.strokeStyle = mkaC(fill, -0.3, 0.6); ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = mkaC(col, -0.12); for (let k = -12; k <= 12; k++) { mkEllipse(ctx, k * 2.1, y - 1.5 + (k % 2) * 0.6, 1.4, 1.6); ctx.fill(); }
      const top = () => { ctx.beginPath(); ctx.moveTo(-27, y - 2); ctx.bezierCurveTo(-28, y - 16, 28, -16 + y, 27, y - 2); ctx.quadraticCurveTo(0, y + 2, -27, y - 2); ctx.closePath(); };
      mkaPaint(ctx, top, col, 0, y - 6, 28, { hi: 0.35, rim: 0.1, lw: 1.3 });
      mkaHi(ctx, -9, y - 9, 10, 2.5, -0.1, 0.6);
    };
    one(24, c[2], "#fff3e0"); one(4, c[1], "#fff3e0"); one(-16, c[0], "#fff3e0");
  } },
  churro: { c: ["#c98a3e", "#e23a3a", "#ffffff"], draw(ctx, c, art, rand) {
    const stick = (x, rot, len) => {
      ctx.save(); ctx.translate(x, 6); ctx.rotate(rot);
      const p = () => mkRoundRect(ctx, -5.5, -len, 11, len + 10, 5);
      p(); ctx.fillStyle = mkaCyl(ctx, -5.5, 5.5, c[0]); ctx.fill();
      ctx.strokeStyle = mkaC(c[0], -0.45, 0.7); ctx.lineWidth = 1; for (const k of [-2.8, 0, 2.8]) { ctx.beginPath(); ctx.moveTo(k, -len + 2); ctx.lineTo(k, 8); ctx.stroke(); }
      ctx.fillStyle = "rgba(255,255,255,0.9)"; for (let i = 0; i < 18; i++) { mkEllipse(ctx, (rand() - 0.5) * 9, -len + rand() * (len + 6), 0.7, 0.6); ctx.fill(); }
      mkaLine(ctx, p, c[0], 1.3);
      ctx.restore();
    };
    stick(-10, -0.3, 40); stick(10, 0.3, 40); stick(0, 0, 46);
    // the striped paper cone
    const cone = () => { ctx.beginPath(); ctx.moveTo(-24, 4); ctx.lineTo(24, 4); ctx.lineTo(10, 42); ctx.lineTo(-10, 42); ctx.closePath(); };
    cone(); ctx.fillStyle = c[2]; ctx.fill();
    mkaClip(ctx, cone, () => { ctx.fillStyle = c[1]; for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(k * 10, 4); ctx.lineTo(k * 10 + 5, 4); ctx.lineTo(k * 4 + 2.5, 42); ctx.lineTo(k * 4, 42); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = mkaCyl(ctx, -24, 24, "#888888", 0.35); ctx.fillRect(-26, 2, 52, 42); });
    mkaLine(ctx, cone, c[1], 1.5);
    ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.fillRect(-23, 4, 46, 2);
  } },
  knafeh: { c: ["#e8742a", "#fbf6ea", "#7aaa3a"], draw(ctx, c, art, rand) {
    ctx.fillStyle = mkaCyl(ctx, -44, 44, "#c0c4cc"); mkEllipse(ctx, 0, 24, 44, 14); ctx.fill(); ctx.strokeStyle = "rgba(80,90,110,0.5)"; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = "#e6e9ee"; mkEllipse(ctx, 0, 22, 38, 11); ctx.fill();
    const b = mkaBlock(ctx, -26, -2, 44, 22, 26, c[0], c[1], mkaC(c[1], -0.1));
    // the layers on the front: crispy bottom, white stretchy cheese, orange top
    mkaClip(ctx, b.front, () => {
      ctx.fillStyle = mkaC(c[0], -0.1); ctx.fillRect(-26, -2, 44, 6);
      ctx.fillStyle = mkaC(c[0], -0.2); ctx.fillRect(-26, 15, 44, 5);
      ctx.strokeStyle = mkaC(c[1], -0.15, 0.7); ctx.lineWidth = 0.8; for (let i = 0; i < 10; i++) { const x = -24 + rand() * 40; ctx.beginPath(); ctx.moveTo(x, 5); ctx.quadraticCurveTo(x + 2, 10, x, 14); ctx.stroke(); }
    });
    mkaClip(ctx, b.side, () => { ctx.fillStyle = mkaC(c[0], -0.25); ctx.fillRect(18, -20, 20, 10); ctx.fillRect(18, 4, 20, 16); });
    mkaClip(ctx, b.top, () => {
      ctx.strokeStyle = mkaC(c[0], -0.25, 0.8); ctx.lineWidth = 0.9;
      for (let i = 0; i < 70; i++) { const x = -26 + rand() * 60, y = -16 + rand() * 16; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 2, y - 1.5, x + 4, y + (rand() - 0.5) * 2); ctx.stroke(); }
      ctx.strokeStyle = mkaC(c[0], 0.3, 0.6); for (let i = 0; i < 30; i++) { const x = -26 + rand() * 60, y = -16 + rand() * 16; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 3, y - 0.5); ctx.stroke(); }
      for (let i = 0; i < 14; i++) { ctx.fillStyle = mkaC(c[2], (rand() - 0.5) * 0.4); mkEllipse(ctx, -12 + rand() * 34, -12 + rand() * 9, 1.6, 1.1, rand() * 3); ctx.fill(); }
      ctx.fillStyle = "rgba(255,255,255,0.3)"; mkEllipse(ctx, -4, -8, 14, 3); ctx.fill();
    });
  } },
};
MK_ART.dessert = mkaKind(MKA_DESSERT, "halva");

// ---------- 5. Cheese, milk and eggs (dairy) ----------
function mkaHoles(ctx, path, x0, y0, w, h, col, n, rand) {
  mkaClip(ctx, path, () => { for (let i = 0; i < n; i++) { const x = x0 + rand() * w, y = y0 + rand() * h, r = 1.8 + rand() * 3.2;
    ctx.fillStyle = mkaC(col, -0.22); mkEllipse(ctx, x, y, r, r * 0.85); ctx.fill();
    ctx.fillStyle = mkaC(col, 0.25); mkEllipse(ctx, x + r * 0.25, y + r * 0.3, r * 0.65, r * 0.5); ctx.fill(); } });
}
const MKA_DAIRY = {
  wedge: { c: ["#f2c84a", "#e0a630"], draw(ctx, c, art, rand) {
    const holes = art.holes !== false;
    const top = () => { ctx.beginPath(); ctx.moveTo(-40, 4); ctx.lineTo(28, -26); ctx.lineTo(40, -10); ctx.closePath(); };
    const front = () => { ctx.beginPath(); ctx.moveTo(-40, 4); ctx.lineTo(40, -10); ctx.lineTo(40, 18); ctx.lineTo(-40, 32); ctx.closePath(); };
    const rind = () => { ctx.beginPath(); ctx.moveTo(40, -10); ctx.lineTo(28, -26); ctx.lineTo(28, 0); ctx.lineTo(40, 18); ctx.closePath(); };
    rind(); ctx.fillStyle = mkaC(c[1], -0.15); ctx.fill();
    front(); ctx.fillStyle = mkaVert(ctx, -10, 32, c[0], 0.05, -0.2); ctx.fill();
    top(); ctx.fillStyle = mkaVert(ctx, -26, 4, c[0], 0.35, 0.1); ctx.fill();
    if (holes) { mkaHoles(ctx, front, -36, -4, 74, 32, c[0], 9, rand); mkaHoles(ctx, top, -30, -22, 66, 22, mkaC(c[0], 0.2), 3, rand); }
    const all = () => { ctx.beginPath(); ctx.moveTo(-40, 4); ctx.lineTo(28, -26); ctx.lineTo(40, -10); ctx.lineTo(40, 18); ctx.lineTo(-40, 32); ctx.closePath(); };
    mkaLine(ctx, all, c[0], 1.6);
    ctx.strokeStyle = mkaC(c[0], 0.5, 0.8); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(-38, 4); ctx.lineTo(39, -10); ctx.stroke();
  } },
  wheel: { c: ["#f2c84a", "#c8682a"], draw(ctx, c, art, rand) {
    const side = () => { ctx.beginPath(); ctx.moveTo(-40, -10); ctx.lineTo(-40, 12); ctx.ellipse(0, 12, 40, 14, 0, Math.PI, 0, true); ctx.lineTo(40, -10); ctx.closePath(); };
    side(); ctx.fillStyle = mkaCyl(ctx, -40, 40, c[1]); ctx.fill(); mkaLine(ctx, side, c[1]);
    const top = mkaCirc(ctx, 0, -10, 40, 14);
    top(); ctx.fillStyle = mkaVert(ctx, -24, 4, mkaMix(c[0], c[1], 0.45), 0.25, -0.05); ctx.fill(); mkaLine(ctx, top, c[1], 1.4);
    ctx.strokeStyle = mkaC(c[1], -0.2, 0.5); ctx.lineWidth = 1.2; mkEllipse(ctx, 0, -10, 18, 6); ctx.stroke(); mkEllipse(ctx, 0, -10, 12, 4); ctx.stroke();
    mkaHi(ctx, -22, -14, 10, 3, 0, 0.4);
    // a cut wedge in front
    ctx.save(); ctx.translate(20, 22); ctx.scale(0.45, 0.45);
    MKA_DAIRY.wedge.draw(ctx, [c[0], c[1]], art, rand);
    ctx.restore();
  } },
  block: { c: ["#f7f3e6", "#e8e0c8"], draw(ctx, c, art, rand) {
    ctx.fillStyle = "#cfe3ee"; mkEllipse(ctx, 0, 24, 44, 12); ctx.fill(); ctx.strokeStyle = "rgba(80,110,130,0.45)"; ctx.lineWidth = 1.3; ctx.stroke();
    const b = mkaBlock(ctx, -30, -6, 48, 28, 30, c[0], mkaC(c[0], -0.04), c[1]);
    mkaClip(ctx, b.front, () => { for (let i = 0; i < 30; i++) { ctx.fillStyle = mkaC(c[1], -0.15, 0.5); mkEllipse(ctx, -28 + rand() * 46, -4 + rand() * 26, 0.8 + rand(), 0.7 + rand() * 0.8); ctx.fill(); } });
    if (art.holes) mkaHoles(ctx, b.front, -28, -4, 46, 26, c[0], 6, rand);
    mkaClip(ctx, b.top, () => { ctx.fillStyle = "rgba(255,255,255,0.5)"; mkEllipse(ctx, -4, -16, 20, 3, -0.3); ctx.fill(); });
    // crumbs
    for (const [x, y] of [[-34, 26], [26, 24], [30, 30]]) { mkaPaint(ctx, mkaBlobPath(ctx, x, y, 3, 2.4, 0.4, 6, rand), c[0], x, y, 3, { lw: 0.8, rim: 0 }); }
  } },
  ball: { c: ["#f8f5ec", "#7a9a3a"], draw(ctx, c, art, rand) {
    ctx.fillStyle = mkaCyl(ctx, -42, 42, "#e9dcc0"); mkEllipse(ctx, 0, 24, 44, 13); ctx.fill(); ctx.strokeStyle = "rgba(120,100,70,0.5)"; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = "rgba(200,170,60,0.35)"; mkEllipse(ctx, 0, 22, 36, 9); ctx.fill();
    for (const [x, y, r] of [[-16, 2, 15], [16, 2, 15], [0, 14, 16]]) {
      const p = mkaCirc(ctx, x, y, r, r * 0.95);
      mkaPaint(ctx, p, c[0], x, y, r, { hi: 0.4, lo: -0.18, rim: 0.12 });
      mkaHi(ctx, x - r * 0.35, y - r * 0.4, r * 0.35, r * 0.2, -0.6, 0.95);
      mkaClip(ctx, p, () => { for (let i = 0; i < 10; i++) { ctx.fillStyle = mkaC(c[1], (rand() - 0.5) * 0.5); mkEllipse(ctx, x + (rand() - 0.5) * r * 1.6, y - r * 0.2 + (rand() - 0.5) * r * 1.2, 0.9, 0.7, rand() * 3); ctx.fill(); } });
    }
  } },
  tub: { c: ["#fbf8f0", "#2f6fb8", "#d8dce6"], draw(ctx, c) {
    const body = () => { ctx.beginPath(); ctx.moveTo(-30, -18); ctx.lineTo(30, -18); ctx.lineTo(24, 34); ctx.ellipse(0, 34, 24, 6, 0, 0, Math.PI); ctx.lineTo(-30, -18); ctx.closePath(); };
    body(); ctx.fillStyle = mkaCyl(ctx, -30, 30, c[0], 1, 0.6); ctx.fill();
    mkaClip(ctx, body, () => {
      ctx.fillStyle = mkaCyl(ctx, -30, 30, c[1]); ctx.fillRect(-32, -2, 64, 20);
      ctx.fillStyle = "#ffffff"; mkRoundRect(ctx, -14, 2, 28, 7, 3.5); ctx.fill();
      ctx.fillStyle = c[1]; mkRoundRect(ctx, -9, 4.5, 18, 2, 1); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.7)"; for (const [x, y] of [[-14, 13], [8, 14]]) { mkEllipse(ctx, x, y, 3, 2); ctx.fill(); }
    });
    mkaLine(ctx, body, c[1], 1.5);
    // the foil lid, a little lifted
    const lid = mkaCirc(ctx, 0, -18, 32, 9);
    lid(); ctx.fillStyle = mkaVert(ctx, -27, -9, c[2], 0.5, -0.2); ctx.fill(); mkaLine(ctx, lid, c[2], 1.3);
    ctx.fillStyle = mkaC(c[2], -0.1); ctx.beginPath(); ctx.moveTo(24, -22); ctx.quadraticCurveTo(34, -30, 40, -26); ctx.lineTo(36, -18); ctx.closePath(); ctx.fill();
    mkaHi(ctx, -10, -21, 14, 3, -0.05, 0.6);
  } },
  bottle: { c: ["#fbfaf5", "#2f6fb8"], draw(ctx, c) {
    const glass = () => { ctx.beginPath(); ctx.moveTo(-10, -34); ctx.lineTo(10, -34); ctx.lineTo(10, -26); ctx.bezierCurveTo(10, -16, 22, -14, 22, -2); ctx.lineTo(22, 34); ctx.quadraticCurveTo(22, 40, 16, 40); ctx.lineTo(-16, 40); ctx.quadraticCurveTo(-22, 40, -22, 34); ctx.lineTo(-22, -2); ctx.bezierCurveTo(-22, -14, -10, -16, -10, -26); ctx.closePath(); };
    mkaClip(ctx, glass, () => { ctx.fillStyle = mkaCyl(ctx, -22, 22, c[0], 1, 0.4); ctx.fillRect(-24, -22, 48, 64); ctx.fillStyle = "rgba(230,240,245,0.4)"; ctx.fillRect(-24, -36, 48, 14);
      ctx.fillStyle = c[1]; mkRoundRect(ctx, -22, 6, 44, 18, 0); ctx.fill(); ctx.fillStyle = "#ffffff"; mkEllipse(ctx, 0, 15, 12, 6); ctx.fill();
      ctx.fillStyle = c[1]; mkRoundRect(ctx, -7, 13.5, 14, 3, 1.5); ctx.fill(); });
    ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-16, 34); ctx.stroke();
    glass(); ctx.strokeStyle = "rgba(90,110,130,0.7)"; ctx.lineWidth = 1.6; ctx.stroke();
    const cap = () => mkRoundRect(ctx, -11.5, -40, 23, 9, 3);
    cap(); ctx.fillStyle = mkaCyl(ctx, -11.5, 11.5, c[1]); ctx.fill(); mkaLine(ctx, cap, c[1], 1.3);
  } },
  eggs: { c: ["#f0dcc0", "#c9b48e"], draw(ctx, c) {
    // a cardboard tray with eggs
    const tray = () => { ctx.beginPath(); ctx.moveTo(-44, 6); ctx.lineTo(44, 6); ctx.lineTo(40, 30); ctx.lineTo(-40, 30); ctx.closePath(); };
    ctx.fillStyle = mkaC(c[1], -0.25); ctx.beginPath(); ctx.moveTo(-44, 6); ctx.lineTo(-36, -4); ctx.lineTo(36, -4); ctx.lineTo(44, 6); ctx.closePath(); ctx.fill();
    for (const [x, y] of [[-24, -14], [0, -16], [24, -14], [-13, 0], [13, 0]]) {
      const p = () => { ctx.beginPath(); ctx.moveTo(x, y - 16); ctx.bezierCurveTo(x + 11, y - 16, x + 13, y + 2, x + 12, y + 6); ctx.bezierCurveTo(x + 10, y + 14, x - 10, y + 14, x - 12, y + 6); ctx.bezierCurveTo(x - 13, y + 2, x - 11, y - 16, x, y - 16); ctx.closePath(); };
      mkaPaint(ctx, p, c[0], x, y - 2, 14, { hi: 0.45, lo: -0.3, rim: 0.12, lw: 1.3 });
      mkaHi(ctx, x - 4, y - 8, 3.5, 6, 0.3, 0.7);
    }
    tray(); ctx.fillStyle = mkaVert(ctx, 6, 30, c[1], 0.1, -0.2); ctx.fill();
    mkaClip(ctx, tray, () => { ctx.fillStyle = mkaC(c[1], -0.2, 0.6); for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 13 - 1, 6); ctx.quadraticCurveTo(k * 13 + 6.5, 22, k * 13 + 14, 6); ctx.fill(); } });
    mkaLine(ctx, tray, c[1], 1.5);
  } },
};
MK_ART.dairy = mkaKind(MKA_DAIRY, "wedge");

// ---------- 6. Fish & seafood (fish) ----------
// A fish lying on its side (x, y = middle, len long), facing left.
function mkaFishBody(ctx, x, y, len, col, belly, rand, smoked) {
  const h = len * 0.32;
  ctx.save(); ctx.translate(x, y);
  // tail and fins
  const tail = () => { ctx.beginPath(); ctx.moveTo(len * 0.42, 0); ctx.lineTo(len * 0.62, -h * 0.75); ctx.quadraticCurveTo(len * 0.55, 0, len * 0.62, h * 0.75); ctx.closePath(); };
  mkaPaint(ctx, tail, mkaC(col, -0.1), len * 0.52, 0, h, { rim: 0, lw: 1.3 });
  ctx.strokeStyle = mkaC(col, -0.4, 0.5); ctx.lineWidth = 0.7; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(len * 0.45, 0); ctx.lineTo(len * 0.6, k * h * 0.3); ctx.stroke(); }
  const fin = () => { ctx.beginPath(); ctx.moveTo(-len * 0.05, -h * 0.9); ctx.quadraticCurveTo(len * 0.1, -h * 1.5, len * 0.28, -h * 0.7); ctx.closePath(); };
  mkaPaint(ctx, fin, mkaC(col, -0.15), len * 0.1, -h, h * 0.6, { rim: 0, lw: 1.2 });
  const body = () => { ctx.beginPath(); ctx.moveTo(-len * 0.5, h * 0.05); ctx.bezierCurveTo(-len * 0.42, -h * 1.05, len * 0.2, -h * 1.15, len * 0.45, -h * 0.12);
    ctx.lineTo(len * 0.45, h * 0.12); ctx.bezierCurveTo(len * 0.2, h * 1.05, -len * 0.4, h * 0.95, -len * 0.5, h * 0.05); ctx.closePath(); };
  body(); const g = ctx.createLinearGradient(0, -h, 0, h);
  g.addColorStop(0, mkaC(col, -0.25)); g.addColorStop(0.45, mkaC(col, 0.2)); g.addColorStop(0.6, belly); g.addColorStop(1, mkaC(belly, -0.2));
  ctx.fillStyle = g; ctx.fill();
  mkaClip(ctx, body, () => {
    ctx.strokeStyle = smoked ? "rgba(90,40,10,0.35)" : "rgba(255,255,255,0.35)"; ctx.lineWidth = 0.7;
    for (let i = -6; i < 9; i++) for (let j = -2; j <= 2; j++) { ctx.beginPath(); ctx.arc(-len * 0.15 + i * len * 0.055, j * h * 0.38 + (i % 2) * h * 0.19, len * 0.04, -1.2, 1.2); ctx.stroke(); }
    ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(-len * 0.5, -h * 0.05, len, h * 0.08);
    if (smoked) { const s = ctx.createLinearGradient(0, -h, 0, h); s.addColorStop(0, "rgba(80,30,5,0.45)"); s.addColorStop(1, "rgba(255,200,80,0.1)"); ctx.fillStyle = s; ctx.fillRect(-len, -h, len * 2, h * 2); }
  });
  mkaLine(ctx, body, col, 1.6);
  // gill, eye, mouth, a little fin
  ctx.strokeStyle = mkaC(col, -0.45, 0.7); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(-len * 0.32, 0, h * 0.62, -1.0, 1.0); ctx.stroke();
  ctx.fillStyle = "#ffffff"; mkEllipse(ctx, -len * 0.39, -h * 0.25, h * 0.2, h * 0.2); ctx.fill();
  ctx.fillStyle = "#1a1a22"; mkEllipse(ctx, -len * 0.39, -h * 0.25, h * 0.12, h * 0.12); ctx.fill();
  ctx.fillStyle = "#ffffff"; mkEllipse(ctx, -len * 0.4, -h * 0.29, h * 0.04, h * 0.04); ctx.fill();
  ctx.strokeStyle = mkaC(col, -0.5, 0.8); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-len * 0.5, h * 0.08); ctx.lineTo(-len * 0.44, h * 0.15); ctx.stroke();
  const pf = () => { ctx.beginPath(); ctx.moveTo(-len * 0.22, h * 0.3); ctx.quadraticCurveTo(-len * 0.12, h * 0.55, -len * 0.06, h * 0.35); ctx.closePath(); };
  pf(); ctx.fillStyle = mkaC(col, 0.1, 0.8); ctx.fill();
  mkaHi(ctx, -len * 0.1, -h * 0.5, len * 0.2, h * 0.14, 0, smoked ? 0.55 : 0.45);
  ctx.restore();
  void rand;
}
const MKA_FISH = {
  whole: { c: ["#6f8fae", "#f2f2ee", "#f2d04a"], draw(ctx, c, art, rand) {
    // on a bed of ice with a lemon slice
    for (let i = 0; i < 14; i++) { const x = -38 + rand() * 76, y = 18 + rand() * 14; ctx.fillStyle = `rgba(225,240,250,${0.7 + rand() * 0.3})`; mkRoundRect(ctx, x - 4, y - 3, 8, 6, 2); ctx.fill(); ctx.strokeStyle = "rgba(120,160,190,0.6)"; ctx.lineWidth = 0.8; ctx.stroke(); }
    mkaFishBody(ctx, 0, 2, 88, c[0], c[1], rand, false);
    ctx.save(); ctx.translate(24, 24);
    ctx.fillStyle = mkaC(c[2], -0.1); mkEllipse(ctx, 0, 0, 10, 5); ctx.fill(); ctx.fillStyle = mkaC(c[2], 0.5); mkEllipse(ctx, 0, -0.6, 8.5, 4); ctx.fill();
    ctx.strokeStyle = mkaC(c[2], -0.1); ctx.lineWidth = 0.8; for (let k = 0; k < 6; k++) { const a = k / 6 * MKA_TAU; ctx.beginPath(); ctx.moveTo(0, -0.6); ctx.lineTo(Math.cos(a) * 8, -0.6 + Math.sin(a) * 4); ctx.stroke(); }
    ctx.restore();
  } },
  fillet: { c: ["#f2825a", "#fbd8c4", "#8a8a92"], draw(ctx, c, art, rand) {
    ctx.save(); ctx.rotate(-0.15);
    const skin = () => { ctx.beginPath(); ctx.moveTo(-42, 6); ctx.bezierCurveTo(-38, -14, 20, -22, 42, -10); ctx.bezierCurveTo(46, 0, 40, 16, 30, 20); ctx.bezierCurveTo(10, 26, -30, 24, -42, 14); ctx.closePath(); };
    ctx.save(); ctx.translate(1, 4); skin(); ctx.fillStyle = mkaC(c[2], -0.1); ctx.fill(); ctx.restore();
    const meat = skin;
    mkaPaint(ctx, meat, c[0], -4, 0, 42, { hi: 0.3, lo: -0.25 });
    mkaClip(ctx, meat, () => {
      ctx.strokeStyle = mkaC(c[1], 0, 0.85); ctx.lineWidth = 1.8;
      for (let k = -5; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(k * 8 - 6, -24); ctx.bezierCurveTo(k * 8 + 6, -6, k * 8 - 6, 6, k * 8 + 4, 28); ctx.stroke(); }
      ctx.fillStyle = "rgba(255,255,255,0.3)"; mkEllipse(ctx, -6, -8, 26, 5, -0.15); ctx.fill();
    });
    mkaLine(ctx, meat, c[0], 1.6);
    // dill
    ctx.strokeStyle = "#4f8a2f"; ctx.lineWidth = 1;
    for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.moveTo(8, -4); ctx.lineTo(8 + Math.cos(-2.4 + k * 0.4) * 12, -4 + Math.sin(-2.4 + k * 0.4) * 9); ctx.stroke(); }
    ctx.restore();
    void rand;
  } },
  smoked: { c: ["#c8862e", "#f2c870"], draw(ctx, c, art, rand) {
    ctx.fillStyle = "#f2ead8"; ctx.beginPath(); ctx.moveTo(-46, 18); ctx.lineTo(-36, 4); ctx.lineTo(44, 6); ctx.lineTo(40, 26); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(120,100,70,0.4)"; ctx.lineWidth = 1; ctx.stroke();
    mkaFishBody(ctx, 2, 0, 86, c[0], c[1], rand, true);
    // string around the tail
    ctx.strokeStyle = "#e8dcc0"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(37, -8); ctx.lineTo(39, 8); ctx.moveTo(39, -7); ctx.quadraticCurveTo(44, -16, 40, -24); ctx.stroke();
  } },
  shrimp: { c: ["#f2805a", "#ffd2b8"], draw(ctx, c) {
    const one = (x, y, k, rot) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
      // legs and feelers
      ctx.strokeStyle = mkaC(c[0], -0.2); ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) { const a = 0.6 + i * 0.35; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 12, Math.sin(a) * 12); ctx.lineTo(Math.cos(a) * 8 + 2, Math.sin(a) * 8 + 8); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(-14, -18); ctx.bezierCurveTo(-30, -30, -36, -10, -46, -20); ctx.moveTo(-12, -20); ctx.bezierCurveTo(-20, -40, -40, -34, -44, -40); ctx.stroke();
      // the curled body, segment by segment
      const segs = 7;
      for (let i = segs - 1; i >= 0; i--) {
        const a = -2.2 + i * 0.52, r = 17, sx = Math.cos(a) * r, sy = Math.sin(a) * r, w = 10 - i * 0.9;
        const p = mkaCirc(ctx, sx, sy, w, w * 0.8, a + Math.PI / 2);
        mkaPaint(ctx, p, mkaC(c[0], i % 2 ? 0 : 0.05), sx, sy, w, { lw: 1, rim: 0.15, hi: 0.4 });
        ctx.strokeStyle = mkaC(c[1], 0, 0.8); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, r + w * 0.5, a - 0.2, a + 0.2); ctx.stroke();
      }
      // tail fan
      const ta = -2.2 + segs * 0.52, tx = Math.cos(ta) * 15, ty = Math.sin(ta) * 15;
      ctx.save(); ctx.translate(tx, ty); ctx.rotate(ta + 1.2);
      const tf = () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-7, 10); ctx.quadraticCurveTo(0, 13, 7, 10); ctx.closePath(); };
      mkaPaint(ctx, tf, mkaC(c[0], -0.1), 0, 6, 8, { lw: 1, rim: 0 });
      ctx.restore();
      // the head with an eye
      const hx = Math.cos(-2.2) * 17, hy = Math.sin(-2.2) * 17;
      const hd = mkaCirc(ctx, hx - 3, hy - 3, 11, 8, -0.6);
      mkaPaint(ctx, hd, c[0], hx - 3, hy - 3, 11, { lw: 1.2, hi: 0.45 });
      ctx.fillStyle = "#1a1a1a"; mkEllipse(ctx, hx - 7, hy - 6, 1.8, 1.8); ctx.fill();
      mkaHi(ctx, -6, -14, 6, 2.5, 0.3, 0.6);
      ctx.restore();
    };
    one(-10, 4, 1.05, 0); one(18, -6, 0.75, 0.5);
  } },
  crab: { c: ["#d8402a", "#f2a070"], draw(ctx, c) {
    ctx.strokeStyle = mkaC(c[0], -0.35); ctx.lineCap = "round";
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
      const y = 0 + k * 6;
      ctx.lineWidth = 4.5; ctx.strokeStyle = mkaC(c[0], -0.4);
      ctx.beginPath(); ctx.moveTo(s * 20, y); ctx.quadraticCurveTo(s * 34, y - 8 + k * 2, s * 42, y + 6 + k * 3); ctx.stroke();
      ctx.lineWidth = 3; ctx.strokeStyle = mkaC(c[0], -0.05); ctx.stroke();
    }
    for (const s of [-1, 1]) {
      ctx.lineWidth = 6; ctx.strokeStyle = mkaC(c[0], -0.4); ctx.beginPath(); ctx.moveTo(s * 16, -8); ctx.quadraticCurveTo(s * 26, -20, s * 24, -26); ctx.stroke();
      ctx.lineWidth = 4; ctx.strokeStyle = c[0]; ctx.stroke();
      const claw = () => { ctx.beginPath(); ctx.moveTo(s * 18, -26); ctx.bezierCurveTo(s * 10, -36, s * 20, -46, s * 30, -40); ctx.lineTo(s * 24, -36); ctx.lineTo(s * 34, -34); ctx.bezierCurveTo(s * 36, -26, s * 28, -22, s * 18, -26); ctx.closePath(); };
      mkaPaint(ctx, claw, c[0], s * 24, -34, 12, { lw: 1.3, hi: 0.45 });
      // eyes on stalks
      ctx.strokeStyle = mkaC(c[0], -0.3); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s * 5, -12); ctx.lineTo(s * 7, -20); ctx.stroke();
      ctx.fillStyle = "#1a1a1a"; mkEllipse(ctx, s * 7, -21, 2.6, 2.6); ctx.fill(); ctx.fillStyle = "#ffffff"; mkEllipse(ctx, s * 6.3, -21.8, 0.9, 0.9); ctx.fill();
    }
    const shell = () => { ctx.beginPath(); ctx.moveTo(-26, 0); ctx.bezierCurveTo(-28, -16, 28, -16, 26, 0); ctx.bezierCurveTo(24, 16, -24, 16, -26, 0); ctx.closePath(); };
    mkaPaint(ctx, shell, c[0], 0, 0, 26, { hi: 0.4 });
    mkaClip(ctx, shell, () => { ctx.fillStyle = mkaC(c[1], 0, 0.5); for (const [x, y] of [[-10, 2], [10, 2], [0, 8], [-16, -4], [16, -4]]) { mkEllipse(ctx, x, y, 2.4, 1.8); ctx.fill(); } });
    mkaHi(ctx, -8, -6, 10, 3.5, -0.2, 0.6);
  } },
  can: { c: ["#b8c0cc", "#2f6fb8", "#9aa6b4"], draw(ctx, c, art, rand) {
    // an open sardine tin
    const tin = () => mkRoundRect(ctx, -40, -16, 80, 44, 14);
    ctx.fillStyle = mkaC(c[0], -0.3); ctx.save(); ctx.translate(0, 5); tin(); ctx.fill(); ctx.restore();
    tin(); ctx.fillStyle = mkaVert(ctx, -16, 28, c[0], 0.3, -0.15); ctx.fill(); mkaLine(ctx, tin, c[0], 1.5);
    const inside = () => mkRoundRect(ctx, -35, -11, 70, 34, 10);
    inside(); ctx.fillStyle = "#d8b860"; ctx.fill();
    mkaClip(ctx, inside, () => {
      for (let i = 0; i < 4; i++) {
        ctx.save(); ctx.translate(-14 + i * 10, 6 + (i % 2) * 2); ctx.rotate(-0.25 + i * 0.12);
        const f = () => { ctx.beginPath(); ctx.moveTo(-30, 0); ctx.bezierCurveTo(-24, -7, 20, -7, 30, 0); ctx.bezierCurveTo(20, 7, -24, 7, -30, 0); ctx.closePath(); };
        f(); const g = ctx.createLinearGradient(0, -6, 0, 6); g.addColorStop(0, "#4a5a72"); g.addColorStop(0.45, "#c8d2de"); g.addColorStop(1, "#eef2f6"); ctx.fillStyle = g; ctx.fill();
        ctx.strokeStyle = "rgba(40,50,70,0.5)"; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.fillRect(-24, -2.5, 44, 1.2);
        ctx.restore();
      }
      ctx.fillStyle = "rgba(240,200,80,0.25)"; ctx.fillRect(-40, -12, 80, 36);
    });
    mkaLine(ctx, inside, c[0], 1.2);
    // the peeled lid rolled up at the back with its key
    const lid = () => { ctx.beginPath(); ctx.moveTo(-36, -14); ctx.bezierCurveTo(-30, -34, 30, -34, 36, -14); ctx.lineTo(32, -12); ctx.bezierCurveTo(26, -26, -26, -26, -32, -12); ctx.closePath(); };
    lid(); ctx.fillStyle = mkaVert(ctx, -32, -12, c[1], 0.2, -0.2); ctx.fill(); mkaLine(ctx, lid, c[1], 1.2);
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 7px sans-serif"; ctx.textAlign = "center"; ctx.fillText("~ ~ ~", 0, -23);
    ctx.fillStyle = mkaCyl(ctx, -38, -30, c[2]); mkRoundRect(ctx, -40, -18, 8, 8, 2); ctx.fill();
    void rand;
  } },
};
MK_ART.fish = mkaKind(MKA_FISH, "whole");

// ---------- 7. Meat (meat) ----------
const MKA_MEAT = {
  sausage: { c: ["#a8452a", "#e8b080"], draw(ctx, c) {
    // three plump sausages, tied at the ends
    const one = (x, y, rot, len) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      const p = () => { ctx.beginPath(); ctx.moveTo(-len, 0); ctx.bezierCurveTo(-len, -9, -len * 0.4, -12, 0, -11); ctx.bezierCurveTo(len * 0.4, -12, len, -9, len, 0);
        ctx.bezierCurveTo(len, 8, len * 0.4, 10, 0, 9); ctx.bezierCurveTo(-len * 0.4, 10, -len, 8, -len, 0); ctx.closePath(); };
      mkaPaint(ctx, p, c[0], -4, -3, len, { hi: 0.4, lo: -0.45, rim: 0.12 });
      ctx.strokeStyle = "rgba(255,235,210,0.75)"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-len * 0.7, -6); ctx.quadraticCurveTo(0, -9, len * 0.6, -6); ctx.stroke();
      ctx.fillStyle = "rgba(60,20,10,0.3)"; for (let k = -3; k <= 3; k++) { mkEllipse(ctx, k * len * 0.24, 2 + (k % 2), 1, 0.7); ctx.fill(); }
      for (const s of [-1, 1]) { ctx.fillStyle = mkaC(c[1], -0.1); mkEllipse(ctx, s * (len + 2), 0, 2.4, 3.2); ctx.fill(); ctx.strokeStyle = mkaC(c[1], -0.5, 0.7); ctx.lineWidth = 0.8; ctx.stroke(); }
      ctx.restore();
    };
    one(-2, -14, -0.12, 34); one(4, 2, 0.05, 36); one(-3, 19, 0.12, 33);
  } },
  salami: { c: ["#9a2a2a", "#f4e2d0", "#e8e0d0"], draw(ctx, c, art, rand) {
    ctx.save(); ctx.rotate(-0.3);
    const log = () => { ctx.beginPath(); ctx.moveTo(-40, -13); ctx.lineTo(22, -13); ctx.ellipse(22, 0, 7, 13, 0, -Math.PI / 2, Math.PI / 2); ctx.lineTo(-40, 13); ctx.ellipse(-40, 0, 7, 13, 0, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); };
    log(); ctx.fillStyle = mkaVert(ctx, -13, 13, mkaC(c[0], -0.15), 0.25, -0.3); ctx.fill();
    mkaClip(ctx, log, () => { ctx.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 40; i++) { mkEllipse(ctx, -46 + rand() * 70, -12 + rand() * 24, 1.2, 0.8); ctx.fill(); }
      ctx.strokeStyle = mkaC(c[2], 0, 0.7); ctx.lineWidth = 0.9; for (let k = -6; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 8, -14); ctx.lineTo(k * 8 + 8, 14); ctx.moveTo(k * 8 + 8, -14); ctx.lineTo(k * 8, 14); ctx.stroke(); } });
    mkaLine(ctx, log, c[0], 1.6);
    // the cut end
    const end = mkaCirc(ctx, 22, 0, 7, 13);
    end(); ctx.fillStyle = c[0]; ctx.fill();
    mkaClip(ctx, end, () => { for (let i = 0; i < 16; i++) { ctx.fillStyle = c[1]; mkEllipse(ctx, 22 + (rand() - 0.5) * 11, (rand() - 0.5) * 22, 1, 1.4); ctx.fill(); } });
    mkaLine(ctx, end, c[0], 1.3);
    ctx.strokeStyle = c[2]; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-47, 0); ctx.quadraticCurveTo(-54, -8, -48, -14); ctx.stroke();
    ctx.restore();
    // slices in front
    for (const [x, y] of [[8, 26], [26, 22]]) {
      const s = mkaCirc(ctx, x, y, 12, 8);
      ctx.fillStyle = mkaC(c[0], -0.4); mkEllipse(ctx, x, y + 2, 12, 8); ctx.fill();
      mkaPaint(ctx, s, c[0], x, y, 12, { lw: 1.2, rim: 0.1 });
      mkaClip(ctx, s, () => { for (let i = 0; i < 14; i++) { ctx.fillStyle = c[1]; mkEllipse(ctx, x + (rand() - 0.5) * 20, y + (rand() - 0.5) * 13, 1.3, 1); ctx.fill(); } });
    }
  } },
  skewer: { c: ["#8a4a24", "#e8c040", "#d83a2a"], draw(ctx, c, art, rand) {
    ctx.save(); ctx.rotate(-0.6);
    ctx.fillStyle = mkaVert(ctx, -1.5, 1.5, "#b8bcc4", 0.4, -0.3); ctx.fillRect(-48, -1.5, 96, 3);
    ctx.fillStyle = mkaCyl(ctx, 38, 48, "#7a5a3a"); mkRoundRect(ctx, 36, -3.5, 12, 7, 2); ctx.fill();
    const pieces = [[-34, "meat"], [-22, "pep"], [-10, "meat"], [2, "on"], [14, "meat"], [26, "pep"]];
    for (const [x, kind] of pieces) {
      if (kind === "meat") {
        const p = mkaBlobPath(ctx, x, 0, 7.5, 9, 0.25, 7, rand);
        mkaPaint(ctx, p, c[0], x, 0, 9, { hi: 0.3, lw: 1.3 });
        mkaClip(ctx, p, () => { ctx.strokeStyle = "rgba(40,15,5,0.6)"; ctx.lineWidth = 1.4; for (const k of [-4, 0, 4]) { ctx.beginPath(); ctx.moveTo(x + k - 4, -9); ctx.lineTo(x + k + 4, 9); ctx.stroke(); } });
      } else {
        const col = kind === "pep" ? (x < 0 ? c[2] : "#4f9a35") : c[1];
        const p = mkaBox(ctx, x - 3.5, -9, 7, 18, 2.5);
        mkaPaint(ctx, p, col, x, 0, 9, { hi: 0.45, lw: 1.2 });
      }
    }
    ctx.restore();
  } },
  steak: { c: ["#c23a3a", "#f6e6dc", "#f2e4c8"], draw(ctx, c, art, rand) {
    // a T-bone steak on butcher paper
    ctx.fillStyle = "#efe2c8"; ctx.beginPath(); ctx.moveTo(-46, 10); ctx.lineTo(-20, -30); ctx.lineTo(46, -18); ctx.lineTo(30, 34); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(130,100,60,0.4)"; ctx.lineWidth = 1; ctx.stroke();
    const p = () => { ctx.beginPath(); ctx.moveTo(-36, -4); ctx.bezierCurveTo(-36, -24, -6, -28, 14, -22); ctx.bezierCurveTo(36, -16, 40, 4, 32, 16); ctx.bezierCurveTo(22, 30, -8, 30, -22, 22); ctx.bezierCurveTo(-34, 16, -36, 8, -36, -4); ctx.closePath(); };
    ctx.fillStyle = mkaC(c[2], -0.25); ctx.save(); ctx.translate(1, 4); p(); ctx.fill(); ctx.restore();
    p(); ctx.fillStyle = c[2]; ctx.fill();
    const meat = () => { ctx.beginPath(); ctx.moveTo(-31, -3); ctx.bezierCurveTo(-31, -19, -6, -23, 12, -18); ctx.bezierCurveTo(31, -13, 34, 3, 28, 13); ctx.bezierCurveTo(19, 25, -7, 25, -19, 18); ctx.bezierCurveTo(-29, 13, -31, 6, -31, -3); ctx.closePath(); };
    mkaPaint(ctx, meat, c[0], 0, 0, 34, { hi: 0.25, lo: -0.3, lw: 1 });
    mkaClip(ctx, meat, () => {
      ctx.strokeStyle = mkaC(c[1], 0, 0.8);
      for (let i = 0; i < 16; i++) { ctx.lineWidth = 0.5 + rand() * 1.2; const x = -26 + rand() * 52, y = -16 + rand() * 34;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 3, y - 3, x + 5, y + 3, x + 8 + rand() * 6, y + (rand() - 0.5) * 6); ctx.stroke(); }
      ctx.fillStyle = "rgba(255,255,255,0.22)"; mkEllipse(ctx, -8, -8, 18, 5, -0.2); ctx.fill();
    });
    // the rib bone along the left edge
    const bone = () => { ctx.beginPath(); ctx.moveTo(-34, -14); ctx.bezierCurveTo(-40, -6, -38, 10, -26, 20); ctx.lineTo(-21, 16); ctx.bezierCurveTo(-30, 8, -31, -4, -28, -11); ctx.closePath(); };
    mkaPaint(ctx, bone, "#f4ead6", -32, 2, 16, { hi: 0.3, lo: -0.25, lw: 1.1, rim: 0 });
    ctx.fillStyle = "#e8d8b8"; mkEllipse(ctx, -31, -13, 4, 3, 0.5); ctx.fill(); ctx.strokeStyle = "rgba(120,90,60,0.5)"; ctx.lineWidth = 0.8; ctx.stroke();
    mkaLine(ctx, p, c[2], 1.5);
  } },
  chicken: { c: ["#d9963a", "#f6e6d0", "#7aaa3a"], draw(ctx, c) {
    ctx.fillStyle = mkaCyl(ctx, -44, 44, "#eef0f2"); mkEllipse(ctx, 0, 26, 44, 13); ctx.fill(); ctx.strokeStyle = "rgba(90,100,120,0.45)"; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = "#ffffff"; mkEllipse(ctx, 0, 24, 38, 10); ctx.fill();
    for (const [x, y] of [[-34, 22], [34, 22], [-24, 30], [26, 30]]) mkaLeaf(ctx, x, y, 10, 4, x < 0 ? -2.6 : -0.5, c[2], 0, false);
    // the round roasted body
    const body = () => { ctx.beginPath(); ctx.moveTo(-34, 14); ctx.bezierCurveTo(-38, -12, -18, -26, 0, -26); ctx.bezierCurveTo(18, -26, 38, -12, 34, 14); ctx.bezierCurveTo(24, 26, -24, 26, -34, 14); ctx.closePath(); };
    mkaPaint(ctx, body, c[0], 0, -2, 36, { hi: 0.45, lo: -0.45 });
    mkaClip(ctx, body, () => { ctx.strokeStyle = mkaC(c[0], -0.35, 0.5); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(3, -6, 0, 6); ctx.stroke();
      ctx.fillStyle = "rgba(120,50,10,0.25)"; for (let i = 0; i < 18; i++) { mkEllipse(ctx, (i * 37 % 60) - 30, (i * 23 % 40) - 24, 1.5, 1); ctx.fill(); } });
    mkaHi(ctx, -12, -14, 12, 5, -0.4, 0.75); mkaSpark(ctx, -16, -15, 2);
    // two drumsticks in front, pointing up, with paper frills on the bones
    for (const s of [-1, 1]) {
      const d = () => { ctx.beginPath(); ctx.moveTo(s * 6, 20); ctx.bezierCurveTo(s * 2, 8, s * 10, -2, s * 20, -4); ctx.bezierCurveTo(s * 28, -4, s * 30, 6, s * 26, 12); ctx.bezierCurveTo(s * 22, 20, s * 12, 24, s * 6, 20); ctx.closePath(); };
      mkaPaint(ctx, d, mkaC(c[0], 0.05), s * 16, 8, 16, { hi: 0.45 });
      mkaHi(ctx, s * 14 - 3, 2, 5, 2.5, -0.5, 0.6);
      ctx.fillStyle = c[1]; mkEllipse(ctx, s * 22, -6, 3, 3.6, s * 0.6); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(s * 20, -8); ctx.lineTo(s * 22, -18); ctx.lineTo(s * 24, -14); ctx.lineTo(s * 27, -17); ctx.lineTo(s * 26, -8); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(120,120,120,0.5)"; ctx.lineWidth = 0.8; ctx.stroke();
    }
  } },
  doner: { c: ["#a8582a", "#d8402a", "#c0c4cc"], draw(ctx, c, art, rand) {
    // the shawarma spit: a cone of meat on a pole
    ctx.fillStyle = mkaCyl(ctx, -2, 2, c[2]); ctx.fillRect(-2, -46, 4, 84);
    ctx.fillStyle = mkaCyl(ctx, -26, 26, c[2]); mkEllipse(ctx, 0, 38, 26, 6); ctx.fill(); ctx.strokeStyle = "rgba(60,70,80,0.5)"; ctx.lineWidth = 1.2; ctx.stroke();
    const cone = () => { ctx.beginPath(); ctx.moveTo(-26, -32); ctx.quadraticCurveTo(-22, 4, -14, 32); ctx.lineTo(14, 32); ctx.quadraticCurveTo(22, 4, 26, -32); ctx.closePath(); };
    cone(); ctx.fillStyle = mkaCyl(ctx, -26, 26, c[0]); ctx.fill();
    mkaClip(ctx, cone, () => {
      for (let y = -32; y < 34; y += 3.2) { ctx.strokeStyle = (Math.round(y) % 2) ? "rgba(60,20,5,0.4)" : "rgba(255,210,150,0.3)"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(-28, y + rand() * 1.5); ctx.quadraticCurveTo(0, y + 4, 28, y + rand() * 1.5); ctx.stroke(); }
      // crispy, shaved spots
      for (let i = 0; i < 18; i++) { ctx.fillStyle = rand() < 0.5 ? "rgba(70,25,5,0.55)" : "rgba(230,160,90,0.5)"; mkEllipse(ctx, (rand() - 0.5) * 40, -30 + rand() * 60, 2 + rand() * 3, 1 + rand()); ctx.fill(); }
      const g = ctx.createLinearGradient(-26, 0, 26, 0); g.addColorStop(0, "rgba(255,140,40,0.0)"); g.addColorStop(0.75, "rgba(255,140,40,0)"); g.addColorStop(1, "rgba(255,120,20,0.35)"); ctx.fillStyle = g; ctx.fillRect(-28, -34, 56, 68);
    });
    mkaLine(ctx, cone, c[0], 1.6);
    // tomato and onion on top
    ctx.fillStyle = mkaC(c[0], -0.2); mkEllipse(ctx, 0, -32, 26, 6); ctx.fill();
    mkaPaint(ctx, mkaCirc(ctx, 0, -38, 10, 6), c[1], 0, -38, 10, { lw: 1.2, hi: 0.4 });
    ctx.fillStyle = "#f4ecd8"; mkEllipse(ctx, 0, -43, 6, 3); ctx.fill(); ctx.strokeStyle = "rgba(150,120,80,0.5)"; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.fillStyle = mkaCyl(ctx, -3, 3, c[2]); ctx.beginPath(); ctx.moveTo(-2, -46); ctx.lineTo(0, -50); ctx.lineTo(2, -46); ctx.fill();
    mkaHi(ctx, -14, -10, 4, 16, 0.1, 0.35);
  } },
};
MK_ART.meat = mkaKind(MKA_MEAT, "sausage");

// ---------- 8. Cooked food (dish) ----------
// A round plate seen from the front-top: (y = middle, rx, ry). Returns nothing; the food goes on (0, y).
function mkaPlate(ctx, y, rx, ry, col = "#f6f2ea", deep = 0) {
  ctx.fillStyle = mkaC(col, -0.3); mkEllipse(ctx, 0, y + 3 + deep, rx * 0.8, ry * 0.8); ctx.fill();
  const p = mkaCirc(ctx, 0, y, rx, ry);
  p(); ctx.fillStyle = mkaVert(ctx, y - ry, y + ry, col, 0.3, -0.15); ctx.fill(); mkaLine(ctx, p, col, 1.4, 0.5);
  ctx.fillStyle = mkaVert(ctx, y - ry, y + ry, col, -0.12, 0.2); mkEllipse(ctx, 0, y + 1, rx * 0.72, ry * 0.68); ctx.fill();
  ctx.strokeStyle = mkaC(col, -0.2, 0.5); ctx.lineWidth = 0.8; mkEllipse(ctx, 0, y + 1, rx * 0.72, ry * 0.68); ctx.stroke();
}
// A deep bowl: rim at y; returns the path of the liquid/food surface region (the inside ellipse).
function mkaBowl(ctx, y, rx, ry, depth, col, pattern) {
  ctx.fillStyle = mkaC(col, -0.35); mkEllipse(ctx, 0, y, rx, ry); ctx.fill();
  return () => {
    const body = () => { ctx.beginPath(); ctx.moveTo(-rx, y); ctx.ellipse(0, y, rx, ry, 0, Math.PI, 0, true); ctx.bezierCurveTo(rx, y + depth * 0.6, rx * 0.6, y + depth, rx * 0.3, y + depth); ctx.lineTo(-rx * 0.3, y + depth); ctx.bezierCurveTo(-rx * 0.6, y + depth, -rx, y + depth * 0.6, -rx, y); ctx.closePath(); };
    body(); ctx.fillStyle = mkaCyl(ctx, -rx, rx, col, 1, 0.8); ctx.fill();
    if (pattern) mkaClip(ctx, body, () => { ctx.strokeStyle = pattern; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, y + depth * 0.25, rx * 0.95, ry * 0.9, 0, 0.1, Math.PI - 0.1); ctx.stroke(); ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, y + depth * 0.4, rx * 0.9, ry * 0.85, 0, 0.1, Math.PI - 0.1); ctx.stroke(); });
    mkaLine(ctx, body, col, 1.5);
    ctx.strokeStyle = mkaC(col, 0.5, 0.8); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, y, rx - 0.6, ry - 0.6, 0, 0.1, Math.PI - 0.1); ctx.stroke();
  };
}
// Little bits of parsley.
function mkaParsley(ctx, x0, y0, w, h, n, rand, col = "#3f9a3a") {
  for (let i = 0; i < n; i++) { ctx.fillStyle = mkaC(col, (rand() - 0.5) * 0.4); const x = x0 + rand() * w, y = y0 + rand() * h, a = rand() * 6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 2.2, y + Math.sin(a) * 1.6); ctx.lineTo(x + Math.cos(a + 1.6) * 1.8, y + Math.sin(a + 1.6) * 1.4); ctx.closePath(); ctx.fill(); }
}
// A small steam swirl.
function mkaSteam(ctx, x, y, h) {
  ctx.lineCap = "round";
  for (const [dx, a] of [[-6, 0.45], [4, 0.35]]) {
    ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(x + dx, y); ctx.bezierCurveTo(x + dx - 5, y - h * 0.3, x + dx + 5, y - h * 0.6, x + dx, y - h); ctx.stroke();
    ctx.strokeStyle = `rgba(160,170,180,${a * 0.5})`; ctx.lineWidth = 0.8; ctx.stroke();
  }
}
// A falafel ball.
function mkaFalafel(ctx, x, y, r, col, rand) {
  const p = mkaBlobPath(ctx, x, y, r, r * 0.92, 0.15, 9, rand);
  mkaPaint(ctx, p, col, x, y, r, { hi: 0.3, lo: -0.45, lw: 1.1 });
  mkaClip(ctx, p, () => { for (let i = 0; i < 10; i++) { ctx.fillStyle = rand() < 0.5 ? mkaC(col, -0.45, 0.7) : mkaC(col, 0.35, 0.7); mkEllipse(ctx, x + (rand() - 0.5) * r * 1.6, y + (rand() - 0.5) * r * 1.6, 0.9, 0.7); ctx.fill(); }
    ctx.fillStyle = "rgba(90,140,60,0.5)"; mkEllipse(ctx, x + r * 0.3, y + r * 0.2, 1, 0.8); ctx.fill(); });
}

const MKA_DISH = {
  hummus: { c: ["#e8cf98", "#f4efe6", "#d8b02a"], draw(ctx, c, art, rand) {
    mkaPlate(ctx, 10, 46, 24, c[1]);
    const h = mkaBlobPath(ctx, 0, 8, 34, 17, 0.08, 12, rand);
    mkaPaint(ctx, h, c[0], 0, 8, 34, { hi: 0.3, lo: -0.2, rim: 0.15, lw: 1.2 });
    // the swirl (a ring) with the olive-oil well in the middle
    ctx.strokeStyle = mkaC(c[0], -0.25, 0.6); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(0, 8, 22, 10, 0, 0, MKA_TAU * 0.9); ctx.stroke();
    ctx.strokeStyle = mkaC(c[0], 0.35, 0.8); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 7, 24, 11, 0, 0.3, MKA_TAU * 0.8); ctx.stroke();
    const oil = mkaCirc(ctx, 0, 8, 14, 6);
    oil(); ctx.fillStyle = mkaC(c[2], 0, 0.85); ctx.fill(); mkaHi(ctx, -4, 6, 6, 1.6, 0, 0.8);
    ctx.fillStyle = "rgba(200,50,20,0.7)"; for (let i = 0; i < 26; i++) { mkEllipse(ctx, (rand() - 0.5) * 22, 8 + (rand() - 0.5) * 8, 0.8, 0.6); ctx.fill(); }
    for (const [x, y] of [[-4, 7], [5, 9], [1, 4], [8, 6]]) { mkaPaint(ctx, mkaCirc(ctx, x, y, 2.6, 2.3), "#e2c37a", x, y, 2.6, { lw: 0.7, rim: 0 }); }
    mkaParsley(ctx, -8, 3, 16, 9, 8, rand);
    // a quarter of pita at the side
    ctx.save(); ctx.translate(30, -6); ctx.rotate(0.5);
    const pt = () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 18, -0.2, 1.4); ctx.closePath(); };
    mkaPaint(ctx, pt, "#e2bd80", 6, 6, 14, { lw: 1.2, rim: 0 });
    ctx.restore();
  } },
  falafel: { c: ["#8a5a26", "#e6c385", "#f4ecd8"], draw(ctx, c, art, rand) {
    // a pita pocket full of falafel and salad
    const back = () => { ctx.beginPath(); ctx.moveTo(-36, -6); ctx.quadraticCurveTo(0, -18, 36, -6); ctx.lineTo(30, 0); ctx.lineTo(-30, 0); ctx.closePath(); };
    back(); ctx.fillStyle = mkaC(c[1], -0.2); ctx.fill();
    mkaLeaf(ctx, -26, -6, 22, 7, -2.2, "#6fb83a", 2, true); mkaLeaf(ctx, 24, -6, 20, 6, -0.9, "#6fb83a", -2, true);
    mkaFalafel(ctx, -14, -12, 10, c[0], rand); mkaFalafel(ctx, 6, -16, 10, c[0], rand);
    mkaPaint(ctx, mkaCirc(ctx, 20, -8, 7, 6), "#d83a2a", 20, -8, 7, { lw: 1, hi: 0.4 });
    ctx.fillStyle = "#f6d0c8"; mkEllipse(ctx, 20, -8, 4, 3.4); ctx.fill();
    mkaFalafel(ctx, -4, -4, 10, mkaC(c[0], 0.08), rand);
    ctx.fillStyle = "#8fcf5a"; mkRoundRect(ctx, -26, -6, 8, 6, 1.5); ctx.fill(); ctx.fillStyle = "#e6f6c8"; mkRoundRect(ctx, -25, -5, 6, 4, 1); ctx.fill();
    // tahini drizzle
    ctx.strokeStyle = c[2]; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-20, -14); ctx.bezierCurveTo(-10, -24, -4, -2, 4, -14); ctx.bezierCurveTo(10, -22, 16, -6, 22, -14); ctx.stroke();
    const pita = () => { ctx.beginPath(); ctx.moveTo(-38, -4); ctx.quadraticCurveTo(0, 6, 38, -4); ctx.bezierCurveTo(40, 30, 20, 42, 0, 42); ctx.bezierCurveTo(-20, 42, -40, 30, -38, -4); ctx.closePath(); };
    mkaPaint(ctx, pita, c[1], 0, 16, 38, { hi: 0.3, lo: -0.3 });
    mkaClip(ctx, pita, () => { for (let i = 0; i < 10; i++) { const x = (rand() - 0.5) * 60, y = 6 + rand() * 32; const g = ctx.createRadialGradient(x, y, 0, x, y, 5); g.addColorStop(0, "rgba(160,100,40,0.5)"); g.addColorStop(1, "rgba(160,100,40,0)"); ctx.fillStyle = g; mkEllipse(ctx, x, y, 5, 3); ctx.fill(); } });
    // a paper wrap
    const wrap = () => { ctx.beginPath(); ctx.moveTo(-34, 20); ctx.lineTo(34, 14); ctx.bezierCurveTo(30, 36, 16, 44, 0, 44); ctx.bezierCurveTo(-18, 44, -32, 36, -34, 20); ctx.closePath(); };
    wrap(); ctx.fillStyle = mkaVert(ctx, 14, 44, "#f6f2ea", 0.2, -0.15); ctx.fill(); mkaLine(ctx, wrap, "#d8cfbf", 1.2);
  } },
  plate: { c: ["#9a5a2a", "#f4efe2", "#f6f2ea"], draw(ctx, c, art, rand) {
    mkaPlate(ctx, 8, 46, 26, c[2]);
    // rice
    const r = mkaBlobPath(ctx, -14, 4, 18, 11, 0.15, 10, rand);
    mkaPaint(ctx, r, c[1], -14, 4, 18, { hi: 0.2, lo: -0.15, lw: 1 });
    mkaClip(ctx, r, () => { ctx.fillStyle = mkaC(c[1], -0.15); for (let i = 0; i < 60; i++) { mkEllipse(ctx, -32 + rand() * 36, -8 + rand() * 24, 1.6, 0.6, rand() * 3); ctx.fill(); } });
    // a piece of grilled meat
    const m = mkaBlobPath(ctx, 14, 2, 16, 10, 0.2, 8, rand);
    mkaPaint(ctx, m, c[0], 14, 2, 16, { hi: 0.35, lw: 1.2 });
    mkaClip(ctx, m, () => { ctx.strokeStyle = "rgba(40,15,5,0.6)"; ctx.lineWidth = 1.6; for (const k of [-8, -2, 4, 10]) { ctx.beginPath(); ctx.moveTo(14 + k - 4, -8); ctx.lineTo(14 + k + 4, 12); ctx.stroke(); } });
    mkaHi(ctx, 9, -2, 6, 2, -0.3, 0.5);
    // salad: tomato and cucumber slices
    for (const [x, y, col, inn] of [[-2, 20, "#d83a2a", "#f28a7a"], [10, 21, "#5a9a3a", "#d8f0b0"], [20, 18, "#d83a2a", "#f28a7a"]]) {
      ctx.fillStyle = col; mkEllipse(ctx, x, y, 6, 3.6); ctx.fill(); ctx.fillStyle = inn; mkEllipse(ctx, x, y - 0.4, 4.6, 2.6); ctx.fill();
    }
    mkaParsley(ctx, -24, -6, 22, 8, 6, rand);
  } },
  soup: { c: ["#e89a3a", "#f4efe2", "#3f9a3a"], draw(ctx, c, art, rand) {
    mkaPlate(ctx, 22, 46, 15, "#f6f2ea");
    const front = mkaBowl(ctx, 0, 36, 13, 28, c[1], "#2f6aa3");
    const soup = mkaCirc(ctx, 0, 1, 33, 11);
    soup(); ctx.fillStyle = mkaVert(ctx, -10, 12, c[0], 0.15, -0.2); ctx.fill();
    mkaHi(ctx, -10, -2, 12, 3, 0, 0.45);
    for (let i = 0; i < 6; i++) { const x = (rand() - 0.5) * 44, y = 1 + (rand() - 0.5) * 12; mkaPaint(ctx, mkaBox(ctx, x - 2.5, y - 2, 5, 4, 1), "#d9a052", x, y, 3, { lw: 0.7, rim: 0 }); }
    mkaParsley(ctx, -22, -5, 44, 12, 12, rand, c[2]);
    front();
    // a spoon
    ctx.save(); ctx.translate(26, -10); ctx.rotate(0.6);
    ctx.fillStyle = mkaCyl(ctx, -2, 2, "#c8ccd4"); mkRoundRect(ctx, -2, -24, 4, 24, 2); ctx.fill();
    ctx.restore();
    mkaSteam(ctx, -6, -10, 26);
  } },
  salad: { c: ["#d83a2a", "#6fa83a", "#f6f2ea"], draw(ctx, c, art, rand) {
    const front = mkaBowl(ctx, 0, 40, 14, 30, c[2], "#3f8a6a");
    const top = mkaCirc(ctx, 0, 0, 37, 12);
    top(); ctx.fillStyle = "#b8d88a"; ctx.fill();
    mkaClip(ctx, top, () => {
      const cubes = [];
      for (let i = 0; i < 36; i++) cubes.push([(rand() - 0.5) * 70, -12 + rand() * 24, rand()]);
      cubes.sort((a, b) => a[1] - b[1]);
      for (const [x, y, r] of cubes) {
        const col = r < 0.45 ? c[0] : r < 0.85 ? c[1] : "#f4f0e8";
        ctx.fillStyle = mkaC(col, -0.3); mkRoundRect(ctx, x - 3, y - 2, 7, 6, 1.4); ctx.fill();
        ctx.fillStyle = col; mkRoundRect(ctx, x - 3.5, y - 3, 6.5, 5.5, 1.4); ctx.fill();
        ctx.fillStyle = r < 0.45 ? "rgba(255,190,170,0.7)" : r < 0.85 ? "rgba(225,245,200,0.9)" : "rgba(255,255,255,0.6)"; mkRoundRect(ctx, x - 2.4, y - 2.2, 3.6, 2.6, 1); ctx.fill();
      }
      mkaParsley(ctx, -32, -12, 64, 24, 30, rand);
    });
    front();
  } },
  taco: { c: ["#e8b85a", "#8a4a24", "#6fb83a"], draw(ctx, c, art, rand) {
    const back = () => { ctx.beginPath(); ctx.moveTo(-38, 10); ctx.bezierCurveTo(-36, -30, 36, -30, 38, 10); ctx.closePath(); };
    back(); ctx.fillStyle = mkaC(c[0], -0.2); ctx.fill(); mkaLine(ctx, back, c[0], 1.3);
    // fillings
    for (let i = 0; i < 9; i++) mkaLeaf(ctx, -28 + i * 7, -2, 12, 4, -1.9 + i * 0.12, c[2], 0, false);
    for (let i = 0; i < 12; i++) { const x = -26 + rand() * 52, y = -8 + rand() * 10; mkaPaint(ctx, mkaBlobPath(ctx, x, y, 4.5, 3.5, 0.4, 6, rand), c[1], x, y, 4.5, { lw: 0.8, rim: 0 }); }
    for (let i = 0; i < 6; i++) { const x = -20 + rand() * 40, y = -12 + rand() * 6; ctx.fillStyle = "#d83a2a"; mkRoundRect(ctx, x, y, 5, 4, 1); ctx.fill(); ctx.fillStyle = "#f6c84a"; ctx.fillRect(x + 6, y + 2, 4, 1.4); }
    const front = () => { ctx.beginPath(); ctx.moveTo(-40, 6); ctx.bezierCurveTo(-38, 40, 38, 40, 40, 6); ctx.bezierCurveTo(30, 0, -30, 0, -40, 6); ctx.closePath(); };
    mkaPaint(ctx, front, c[0], 0, 16, 40, { hi: 0.35, lo: -0.3 });
    mkaClip(ctx, front, () => { for (let i = 0; i < 16; i++) { ctx.fillStyle = mkaC(c[0], -0.35, 0.5); mkEllipse(ctx, (rand() - 0.5) * 70, 8 + rand() * 24, 1.6, 1); ctx.fill(); } });
  } },
  sandwich: { c: ["#e8c88a", "#6fb83a", "#d83a2a"], draw(ctx, c) {
    const half = (x, y, rot) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      const layers = [[c[0], 6], ["#f2c84a", 3], [c[2], 3.5], ["#f2a8a0", 3.5], [c[1], 3], [c[0], 6]];
      let yy = 22;
      for (const [col, t] of layers) {
        const p = () => { ctx.beginPath(); ctx.moveTo(-28, yy); ctx.lineTo(28, yy); ctx.lineTo(0, yy - 40); ctx.closePath(); };
        yy -= t;
        if (col === c[1]) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-30, yy + t); for (let k = 0; k <= 12; k++) ctx.lineTo(-30 + k * 5, yy + t + (k % 2 ? 2.5 : -1)); ctx.lineTo(30, yy); ctx.lineTo(-30, yy); ctx.fill(); continue; }
        ctx.save(); ctx.beginPath(); ctx.rect(-28, yy, 56, t); ctx.clip();
        ctx.fillStyle = mkaVert(ctx, yy, yy + t, col, 0.2, -0.2); ctx.fillRect(-40, yy, 80, t);
        ctx.restore();
        void p;
      }
      // the triangle face of the top slice (bread crumb)
      const face = () => { ctx.beginPath(); ctx.moveTo(-28, yy + 1); ctx.lineTo(28, yy + 1); ctx.lineTo(4, yy - 26); ctx.quadraticCurveTo(0, yy - 30, -4, yy - 26); ctx.closePath(); };
      face(); ctx.fillStyle = mkaVert(ctx, yy - 28, yy, "#f6e6c0", 0.3, -0.05); ctx.fill();
      ctx.strokeStyle = mkaC(c[0], -0.3); ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = mkaC(c[0], -0.6, 0.6); ctx.lineWidth = 1.2; ctx.strokeRect(-28, yy, 56, 22 - yy);
      ctx.restore();
    };
    half(-12, 6, -0.12); half(14, 14, 0.15);
  } },
  hotdog: { c: ["#d9a052", "#c0502a", "#f2c81e"], draw(ctx, c) {
    ctx.save(); ctx.rotate(-0.2);
    const backBun = () => { ctx.beginPath(); ctx.moveTo(-40, -2); ctx.bezierCurveTo(-40, -16, 40, -16, 40, -2); ctx.closePath(); };
    mkaPaint(ctx, backBun, c[0], 0, -8, 40, { hi: 0.35 });
    const dog = () => { ctx.beginPath(); ctx.moveTo(-44, 0); ctx.bezierCurveTo(-44, -9, 44, -9, 44, 0); ctx.bezierCurveTo(44, 8, -44, 8, -44, 0); ctx.closePath(); };
    mkaPaint(ctx, dog, c[1], 0, -2, 44, { hi: 0.4 });
    ctx.strokeStyle = "rgba(255,230,210,0.6)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-36, -4); ctx.lineTo(34, -4); ctx.stroke();
    ctx.strokeStyle = c[2]; ctx.lineWidth = 2.4; ctx.beginPath(); for (let k = 0; k <= 12; k++) ctx.lineTo(-32 + k * 5.4, -4 + (k % 2 ? -3 : 2)); ctx.stroke();
    const bun = () => { ctx.beginPath(); ctx.moveTo(-42, 2); ctx.bezierCurveTo(-36, 0, 36, 0, 42, 2); ctx.bezierCurveTo(44, 20, -44, 20, -42, 2); ctx.closePath(); };
    mkaPaint(ctx, bun, c[0], 0, 8, 42, { hi: 0.35, lo: -0.35 });
    mkaHi(ctx, -12, 8, 18, 3, 0, 0.35);
    ctx.restore();
  } },
  pizza: { c: ["#f2c84a", "#c8302a", "#d9a052"], draw(ctx, c, art, rand) {
    ctx.save(); ctx.translate(0, -2);
    const slice = () => { ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(-34, -26); ctx.quadraticCurveTo(0, -40, 34, -26); ctx.closePath(); };
    ctx.fillStyle = mkaC(c[2], -0.35); ctx.save(); ctx.translate(1, 4); slice(); ctx.fill(); ctx.restore();
    slice(); ctx.fillStyle = mkaVert(ctx, -36, 40, c[0], 0.3, -0.1); ctx.fill();
    mkaClip(ctx, slice, () => {
      ctx.fillStyle = mkaC(c[1], 0.1, 0.35); for (let i = 0; i < 10; i++) { mkEllipse(ctx, (rand() - 0.5) * 50, -20 + rand() * 50, 5, 3); ctx.fill(); }
      for (const [x, y] of [[-12, -16], [12, -14], [0, 2], [-6, 18], [10, 12]]) {
        mkaPaint(ctx, mkaCirc(ctx, x, y, 6.5, 6), c[1], x, y, 6.5, { lw: 1, hi: 0.3 });
        ctx.fillStyle = "rgba(255,240,220,0.5)"; for (let k = 0; k < 3; k++) { mkEllipse(ctx, x + (rand() - 0.5) * 7, y + (rand() - 0.5) * 7, 0.8, 0.6); ctx.fill(); }
      }
      mkaLeaf(ctx, -4, -6, 10, 4, 0.3, "#3f8a2f", 0, true); mkaLeaf(ctx, 4, 24, 9, 3.5, -2.4, "#3f8a2f", 0, true);
      ctx.fillStyle = "rgba(255,250,220,0.5)"; mkEllipse(ctx, -8, -8, 10, 4, -0.5); ctx.fill();
    });
    mkaLine(ctx, slice, c[2], 1.6);
    // the crust
    const crust = () => { ctx.beginPath(); ctx.moveTo(-36, -24); ctx.quadraticCurveTo(0, -42, 36, -24); ctx.lineTo(33, -20); ctx.quadraticCurveTo(0, -34, -33, -20); ctx.closePath(); };
    ctx.lineWidth = 7; ctx.strokeStyle = mkaC(c[2], -0.4); ctx.beginPath(); ctx.moveTo(-34, -24); ctx.quadraticCurveTo(0, -40, 34, -24); ctx.stroke();
    ctx.lineWidth = 5; ctx.strokeStyle = c[2]; ctx.stroke(); ctx.lineWidth = 1.6; ctx.strokeStyle = mkaC(c[2], 0.4); ctx.beginPath(); ctx.moveTo(-30, -27); ctx.quadraticCurveTo(0, -42, 30, -27); ctx.stroke();
    void crust;
    // a cheese drip
    ctx.fillStyle = c[0]; ctx.beginPath(); ctx.moveTo(-4, 30); ctx.quadraticCurveTo(-3, 42, -1, 44); ctx.arc(0, 44, 1.6, Math.PI, 0, true); ctx.quadraticCurveTo(2, 38, 3, 32); ctx.fill();
    ctx.restore();
  } },
  shakshuka: { c: ["#c8302a", "#ffffff", "#f2b51e"], draw(ctx, c, art, rand) {
    // a black pan with a handle
    ctx.fillStyle = mkaCyl(ctx, 30, 48, "#3a3a40"); ctx.save(); ctx.translate(36, -2); ctx.rotate(-0.3); mkRoundRect(ctx, 0, -4, 16, 8, 3); ctx.restore(); ctx.fill();
    ctx.fillStyle = mkaCyl(ctx, -40, 40, "#2e2e34"); mkEllipse(ctx, 0, 8, 40, 22); ctx.fill();
    ctx.fillStyle = "#18181c"; mkEllipse(ctx, 0, 6, 36, 19); ctx.fill();
    const sauce = mkaCirc(ctx, 0, 6, 34, 17.5);
    sauce(); ctx.fillStyle = mkaVert(ctx, -10, 24, c[0], 0.15, -0.25); ctx.fill();
    mkaClip(ctx, sauce, () => { for (let i = 0; i < 26; i++) { ctx.fillStyle = rand() < 0.5 ? mkaC(c[0], 0.3, 0.6) : mkaC(c[0], -0.3, 0.6); mkEllipse(ctx, (rand() - 0.5) * 64, 6 + (rand() - 0.5) * 32, 2 + rand() * 2, 1.4 + rand()); ctx.fill(); } });
    for (const [x, y] of [[-14, 2], [12, 0], [0, 14]]) {
      const w = mkaBlobPath(ctx, x, y, 11, 7, 0.25, 9, rand);
      mkaPaint(ctx, w, c[1], x, y, 11, { hi: 0.2, lo: -0.12, lw: 1, rim: 0 });
      mkaPaint(ctx, mkaCirc(ctx, x + 1, y - 0.5, 4.6, 4), c[2], x + 1, y - 0.5, 4.6, { hi: 0.5, lw: 0.9, rim: 0 });
      mkaSpark(ctx, x - 0.5, y - 2, 1.1);
    }
    mkaParsley(ctx, -28, -6, 56, 24, 22, rand);
    ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.beginPath(); ctx.ellipse(0, 8, 39, 21, 0, 3.4, 4.4); ctx.lineTo(0, 8); ctx.fill();
  } },
  rice: { c: ["#f6f2e6", "#f6f2ea", "#3f9a3a"], draw(ctx, c, art, rand) {
    const front = mkaBowl(ctx, 4, 36, 12, 30, c[1], "#c8302a");
    const mound = () => { ctx.beginPath(); ctx.moveTo(-34, 4); ctx.bezierCurveTo(-30, -26, 30, -26, 34, 4); ctx.ellipse(0, 4, 34, 11, 0, 0, Math.PI); ctx.closePath(); };
    mkaPaint(ctx, mound, c[0], 0, -6, 34, { hi: 0.2, lo: -0.2, lw: 1.2 });
    mkaClip(ctx, mound, () => { const pts = [];
      for (let i = 0; i < 160; i++) pts.push([-34 + rand() * 68, -24 + rand() * 36, 1.7, 0.7, rand() * 3]);
      mkaDots(ctx, pts.map(p => [p[0] + 0.3, p[1] + 0.4, 1.8, 0.8, p[4]]), "rgba(140,120,90,0.35)"); mkaDots(ctx, pts, mkaC(c[0], 0.3)); });
    mkaParsley(ctx, -8, -16, 16, 6, 6, rand, c[2]);
    front();
  } },
  noodles: { c: ["#f2d488", "#f6f2ea", "#c8302a"], draw(ctx, c, art, rand) {
    const front = mkaBowl(ctx, 2, 38, 13, 30, c[1], c[2]);
    const top = mkaCirc(ctx, 0, 2, 35, 11);
    top(); ctx.fillStyle = "#c8843a"; ctx.fill();
    mkaClip(ctx, top, () => {
      for (let i = 0; i < 22; i++) { const y = -9 + rand() * 20, x = -36 + rand() * 20;
        ctx.strokeStyle = mkaC(c[0], -0.3); ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x, y);
        for (let k = 1; k <= 6; k++) ctx.quadraticCurveTo(x + k * 8 - 4, y + (k % 2 ? -4 : 4), x + k * 8, y); ctx.stroke();
        ctx.strokeStyle = c[0]; ctx.lineWidth = 1.6; ctx.stroke(); }
      // half an egg, green onion
      ctx.fillStyle = "#ffffff"; mkEllipse(ctx, 14, -2, 8, 5); ctx.fill(); ctx.fillStyle = "#f2a81e"; mkEllipse(ctx, 14, -2, 4, 2.6); ctx.fill();
      for (let i = 0; i < 10; i++) { ctx.fillStyle = "#6fb83a"; mkEllipse(ctx, -20 + rand() * 30, -6 + rand() * 10, 1.6, 1.6); ctx.fill(); ctx.fillStyle = "#d8f0b0"; mkEllipse(ctx, -20 + rand() * 30, -6 + rand() * 10, 0.8, 0.8); ctx.fill(); }
    });
    front();
    // chopsticks
    for (const dx of [0, 5]) { ctx.save(); ctx.translate(-4 + dx, -6); ctx.rotate(0.9 + dx * 0.02); ctx.fillStyle = mkaCyl(ctx, -1.6, 1.6, "#c98a4a"); mkRoundRect(ctx, -1.6, -46, 3.2, 52, 1.6); ctx.fill(); ctx.strokeStyle = "rgba(90,50,20,0.5)"; ctx.lineWidth = 0.8; ctx.stroke(); ctx.restore(); }
    mkaSteam(ctx, 0, -10, 22);
  } },
  skewers: { c: ["#8a4a24", "#e8c040", "#d83a2a"], draw(ctx, c, art, rand) {
    mkaPlate(ctx, 14, 46, 24, "#f6f2ea");
    for (const [x, y, rot] of [[-2, 2, -0.15], [2, 16, -0.05]]) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(0.82, 0.82);
      ctx.rotate(0.6);
      MKA_MEAT.skewer.draw(ctx, c, art, rand);
      ctx.restore();
    }
    mkaParsley(ctx, -30, 18, 20, 10, 10, rand);
    ctx.fillStyle = "#f2e04a"; mkEllipse(ctx, 30, 24, 7, 4); ctx.fill(); ctx.fillStyle = "#faf2a0"; mkEllipse(ctx, 30, 23.4, 5.5, 3); ctx.fill();
  } },
};
MK_ART.dish = mkaKind(MKA_DISH, "plate");

// ---------- 9. Drinks (drink) ---- c: [liquid, container] ----------
// A see-through container: path = its outline, level = the liquid's top (y), liquid drawn inside.
function mkaGlassy(ctx, path, liq, level, x0, x1, extra) {
  mkaClip(ctx, path, () => {
    if (liq) {
      ctx.fillStyle = mkaCyl(ctx, x0, x1, liq, 0.92, 0.6); ctx.fillRect(x0 - 2, level, x1 - x0 + 4, 100);
      ctx.fillStyle = mkaC(liq, 0.25, 0.9); mkEllipse(ctx, (x0 + x1) / 2, level, (x1 - x0) / 2, 3); ctx.fill();
    }
    if (extra) extra();
    ctx.fillStyle = "rgba(225,240,248,0.22)"; ctx.fillRect(x0 - 2, -60, x1 - x0 + 4, 120);
    ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.fillRect(x0 + (x1 - x0) * 0.12, -60, (x1 - x0) * 0.08, 120);
    ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(x0 + (x1 - x0) * 0.78, -60, (x1 - x0) * 0.04, 120);
  });
  path(); ctx.strokeStyle = "rgba(80,110,130,0.7)"; ctx.lineWidth = 1.6; ctx.stroke();
}
// An ice cube.
function mkaIce(ctx, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  mkRoundRect(ctx, -s, -s, s * 2, s * 2, s * 0.35); ctx.fillStyle = "rgba(240,250,255,0.55)"; ctx.fill(); ctx.strokeStyle = "rgba(150,190,210,0.8)"; ctx.lineWidth = 0.8; ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.8)"; mkRoundRect(ctx, -s * 0.7, -s * 0.7, s * 0.7, s * 0.4, s * 0.2); ctx.fill();
  ctx.restore();
}
const MKA_DRINK = {
  cup: { c: ["#5a3420", "#f6f2ea", "#c8302a"], draw(ctx, c) {
    // a take-away cup with a lid, a sleeve and a straw
    const body = () => { ctx.beginPath(); ctx.moveTo(-24, -22); ctx.lineTo(24, -22); ctx.lineTo(18, 38); ctx.quadraticCurveTo(0, 41, -18, 38); ctx.closePath(); };
    body(); ctx.fillStyle = mkaCyl(ctx, -24, 24, c[1], 1, 0.7); ctx.fill(); mkaLine(ctx, body, c[1], 1.5);
    const sleeve = () => { ctx.beginPath(); ctx.moveTo(-22.6, -4); ctx.lineTo(22.6, -4); ctx.lineTo(20.4, 22); ctx.lineTo(-20.4, 22); ctx.closePath(); };
    sleeve(); ctx.fillStyle = mkaCyl(ctx, -23, 23, "#b98a52"); ctx.fill(); mkaLine(ctx, sleeve, "#b98a52", 1.2);
    ctx.fillStyle = c[2]; mkEllipse(ctx, 0, 9, 8, 6); ctx.fill(); ctx.fillStyle = "#ffffff"; mkEllipse(ctx, 0, 9, 4, 3); ctx.fill();
    const lid = () => { ctx.beginPath(); ctx.moveTo(-27, -22); ctx.lineTo(27, -22); ctx.lineTo(25, -28); ctx.quadraticCurveTo(0, -34, -25, -28); ctx.closePath(); };
    lid(); ctx.fillStyle = mkaVert(ctx, -32, -22, c[1], 0.3, -0.15); ctx.fill(); mkaLine(ctx, lid, c[1], 1.3);
    ctx.fillStyle = mkaCyl(ctx, 4, 9, c[2]); ctx.save(); ctx.translate(6, -30); ctx.rotate(0.25); ctx.fillRect(-2.5, -16, 5, 18); ctx.restore();
    mkaSpark(ctx, -18, -14, 1.5, 0.5);
    void c[0];
  } },
  glass: { c: ["#f2a03a", "#d8ecf4"], draw(ctx, c) {
    const g = () => { ctx.beginPath(); ctx.moveTo(-24, -32); ctx.lineTo(24, -32); ctx.lineTo(20, 36); ctx.quadraticCurveTo(0, 40, -20, 36); ctx.closePath(); };
    mkaGlassy(ctx, g, c[0], -16, -24, 24, () => { mkaIce(ctx, -8, -12, 7, 0.3); mkaIce(ctx, 8, -10, 6.5, -0.4); mkaIce(ctx, 0, 0, 6, 0.1); });
    ctx.strokeStyle = "rgba(80,110,130,0.5)"; ctx.lineWidth = 1.2; mkEllipse(ctx, 0, -32, 24, 4); ctx.stroke();
    // a lemon slice on the rim
    ctx.save(); ctx.translate(20, -32); ctx.rotate(-0.4);
    ctx.fillStyle = "#e8c81e"; ctx.beginPath(); ctx.arc(0, 0, 11, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#faf0a0"; ctx.beginPath(); ctx.arc(0, 0, 9, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#e8c81e"; ctx.lineWidth = 0.8; for (let k = 1; k < 6; k++) { const a = Math.PI + k * Math.PI / 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 9, Math.sin(a) * 9); ctx.stroke(); }
    ctx.restore();
  } },
  mug: { c: ["#5a3420", "#d8542a"], draw(ctx, c) {
    const handle = () => { ctx.beginPath(); ctx.moveTo(24, -12); ctx.bezierCurveTo(44, -14, 44, 22, 22, 20); ctx.lineTo(22, 12); ctx.bezierCurveTo(34, 12, 34, -4, 24, -4); ctx.closePath(); };
    mkaPaint(ctx, handle, c[1], 32, 4, 14, { lw: 1.4 });
    const body = () => { ctx.beginPath(); ctx.moveTo(-26, -22); ctx.lineTo(-26, 30); ctx.ellipse(0, 30, 26, 8, 0, Math.PI, 0, true); ctx.lineTo(26, -22); ctx.closePath(); };
    body(); ctx.fillStyle = mkaCyl(ctx, -26, 26, c[1]); ctx.fill();
    mkaClip(ctx, body, () => { ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.beginPath(); for (let k = 0; k < 5; k++) { const x = -18 + k * 9; ctx.moveTo(x + 3, 8); ctx.arc(x, 8, 3, 0, MKA_TAU); } ctx.fill(); });
    mkaLine(ctx, body, c[1], 1.5);
    const rim = mkaCirc(ctx, 0, -22, 26, 8);
    rim(); ctx.fillStyle = mkaC(c[1], 0.2); ctx.fill(); mkaLine(ctx, rim, c[1], 1.3);
    ctx.fillStyle = mkaVert(ctx, -28, -16, c[0], 0.2, -0.2); mkEllipse(ctx, 0, -21, 22.5, 6.2); ctx.fill();
    ctx.fillStyle = mkaC(c[0], 0.45, 0.6); mkEllipse(ctx, -5, -22, 8, 2); ctx.fill();
    mkaSteam(ctx, 0, -28, 18);
  } },
  can: { c: ["#e8343a", "#e8343a", "#ffffff"], draw(ctx, c) {
    const col = c[1];
    const body = () => { ctx.beginPath(); ctx.moveTo(-20, -28); ctx.lineTo(20, -28); ctx.lineTo(22, -24); ctx.lineTo(22, 32); ctx.lineTo(19, 38); ctx.ellipse(0, 38, 19, 5, 0, 0, Math.PI); ctx.lineTo(-22, 32); ctx.lineTo(-22, -24); ctx.closePath(); };
    body(); ctx.fillStyle = mkaCyl(ctx, -22, 22, col, 1, 1.2); ctx.fill();
    mkaClip(ctx, body, () => {
      ctx.strokeStyle = c[2]; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-24, 14); ctx.bezierCurveTo(-8, 2, 8, 22, 24, 6); ctx.stroke();
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-24, 22); ctx.bezierCurveTo(-8, 10, 8, 30, 24, 14); ctx.stroke();
      ctx.fillStyle = c[2]; ctx.font = "bold 10px sans-serif"; ctx.textAlign = "center"; ctx.fillText("● ●", 0, -6);
      ctx.fillStyle = mkaCyl(ctx, -22, 22, "#c8ccd4"); ctx.fillRect(-24, -30, 48, 6); ctx.fillRect(-24, 32, 48, 10);
    });
    mkaLine(ctx, body, col, 1.5);
    ctx.fillStyle = mkaVert(ctx, -33, -24, "#d8dce4", 0.3, -0.2); mkEllipse(ctx, 0, -28, 20, 5); ctx.fill(); ctx.strokeStyle = "rgba(80,90,110,0.6)"; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.fillStyle = "#a8aeb8"; mkRoundRect(ctx, -6, -31, 12, 5, 2.5); ctx.fill(); ctx.fillStyle = "#6a7080"; mkEllipse(ctx, -3, -28.5, 2, 1.2); ctx.fill();
    void c[0];
  } },
  bottle: { c: ["#e8742a", "#2f9a4a"], draw(ctx, c) {
    const b = () => { ctx.beginPath(); ctx.moveTo(-6, -34); ctx.lineTo(6, -34); ctx.lineTo(6, -26); ctx.bezierCurveTo(6, -18, 18, -16, 18, -4); ctx.lineTo(18, 34); ctx.quadraticCurveTo(18, 40, 12, 40); ctx.lineTo(-12, 40); ctx.quadraticCurveTo(-18, 40, -18, 34); ctx.lineTo(-18, -4); ctx.bezierCurveTo(-18, -16, -6, -18, -6, -26); ctx.closePath(); };
    mkaGlassy(ctx, b, c[0], -14, -18, 18, () => {
      ctx.fillStyle = c[1]; ctx.fillRect(-20, 2, 40, 20); ctx.fillStyle = "#ffffff"; mkEllipse(ctx, 0, 12, 10, 6); ctx.fill();
      ctx.fillStyle = c[0]; mkEllipse(ctx, 0, 12, 5, 4); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.6)"; for (const [x, y] of [[-8, -6], [6, -10], [10, 28], [-6, 30]]) { mkEllipse(ctx, x, y, 1.2, 1.2); ctx.fill(); }
    });
    const cap = () => mkRoundRect(ctx, -7.5, -41, 15, 8, 2);
    cap(); ctx.fillStyle = mkaCyl(ctx, -7.5, 7.5, c[1]); ctx.fill(); mkaLine(ctx, cap, c[1], 1.2);
    ctx.strokeStyle = "rgba(0,0,0,0.2)"; ctx.lineWidth = 0.7; for (let x = -6; x <= 6; x += 2) { ctx.beginPath(); ctx.moveTo(x, -40); ctx.lineTo(x, -34); ctx.stroke(); }
  } },
  juice: { c: ["#c8203a", "#f2a03a"], draw(ctx, c) {
    const g = () => { ctx.beginPath(); ctx.moveTo(-18, -30); ctx.lineTo(18, -30); ctx.lineTo(15, 38); ctx.quadraticCurveTo(0, 41, -15, 38); ctx.closePath(); };
    // the straw (behind the front glass)
    ctx.save(); ctx.translate(4, -14); ctx.rotate(0.3); ctx.fillStyle = "#ffffff"; ctx.fillRect(-2.5, -36, 5, 50); ctx.fillStyle = "#2fa0d8"; for (let k = 0; k < 6; k++) ctx.fillRect(-2.5, -36 + k * 8, 5, 3); ctx.restore();
    mkaGlassy(ctx, g, c[0], -22, -18, 18, () => { ctx.fillStyle = "rgba(255,255,255,0.4)"; for (let i = 0; i < 8; i++) { mkEllipse(ctx, -10 + (i * 7) % 20, -14 + i * 6, 1, 1); ctx.fill(); } });
    ctx.strokeStyle = "rgba(80,110,130,0.5)"; ctx.lineWidth = 1.2; mkEllipse(ctx, 0, -30, 18, 3.6); ctx.stroke();
    // a fruit wedge on the rim
    ctx.save(); ctx.translate(-16, -30); ctx.rotate(0.5);
    ctx.fillStyle = mkaC(c[1], -0.1); ctx.beginPath(); ctx.arc(0, 0, 12, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mkaC(c[1], 0.45); ctx.beginPath(); ctx.arc(0, 0, 10, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = mkaC(c[1], 0); ctx.lineWidth = 0.8; for (let k = 1; k < 6; k++) { const a = Math.PI + k * Math.PI / 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 10, Math.sin(a) * 10); ctx.stroke(); }
    ctx.restore();
  } },
  coffee: { c: ["#4a2614", "#f6f2ea"], draw(ctx, c) {
    mkaPlate(ctx, 30, 40, 10, c[1]);
    const handle = () => { ctx.beginPath(); ctx.moveTo(20, 0); ctx.bezierCurveTo(36, -4, 36, 20, 16, 18); ctx.lineTo(17, 12); ctx.bezierCurveTo(28, 12, 28, 4, 20, 6); ctx.closePath(); };
    mkaPaint(ctx, handle, c[1], 26, 8, 12, { lw: 1.3 });
    const cup = () => { ctx.beginPath(); ctx.moveTo(-26, -6); ctx.bezierCurveTo(-26, 20, -16, 30, 0, 30); ctx.bezierCurveTo(16, 30, 26, 20, 26, -6); ctx.closePath(); };
    cup(); ctx.fillStyle = mkaCyl(ctx, -26, 26, c[1], 1, 0.7); ctx.fill(); mkaLine(ctx, cup, c[1], 1.5);
    ctx.fillStyle = mkaC(c[1], -0.05); mkEllipse(ctx, 0, -6, 26, 7.5); ctx.fill(); mkaLine(ctx, mkaCirc(ctx, 0, -6, 26, 7.5), c[1], 1.2);
    ctx.fillStyle = c[0]; mkEllipse(ctx, 0, -5.5, 23, 6); ctx.fill();
    ctx.fillStyle = "#c8945a"; mkEllipse(ctx, 0, -5.5, 20, 5); ctx.fill();
    ctx.strokeStyle = "#f2e2c8"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-6, -6); ctx.bezierCurveTo(-2, -10, 2, -2, 6, -6); ctx.moveTo(0, -9); ctx.lineTo(0, -2); ctx.stroke();
    mkaSteam(ctx, 0, -12, 22);
  } },
  tea: { c: ["#c8601a", "#d8ecf4", "#3f9a3a"], draw(ctx, c, art, rand) {
    mkaPlate(ctx, 32, 34, 9, "#e8c870");
    // a tulip-shaped tea glass with mint (nana) leaves
    const g = () => { ctx.beginPath(); ctx.moveTo(-18, -30); ctx.lineTo(18, -30); ctx.bezierCurveTo(16, -18, 10, -10, 12, 4); ctx.bezierCurveTo(14, 18, 20, 26, 14, 32); ctx.lineTo(-14, 32); ctx.bezierCurveTo(-20, 26, -14, 18, -12, 4); ctx.bezierCurveTo(-10, -10, -16, -18, -18, -30); ctx.closePath(); };
    mkaGlassy(ctx, g, c[0], -22, -20, 20, () => {
      for (let i = 0; i < 4; i++) mkaLeaf(ctx, -8 + i * 5, -16 + i * 6, 11, 4, 0.6 + i * 0.9, c[2], 0, true);
      ctx.fillStyle = "rgba(255,230,180,0.25)"; ctx.fillRect(-20, -22, 40, 54);
    });
    ctx.strokeStyle = "rgba(220,170,40,0.95)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-17.5, -27); ctx.lineTo(17.5, -27); ctx.stroke();
    mkaLeaf(ctx, 10, -32, 14, 5, -0.9, c[2], -1, true); mkaLeaf(ctx, 10, -32, 12, 4.5, -2.2, mkaC(c[2], 0.1), 1, true);
    mkaSteam(ctx, -2, -34, 14);
    void rand;
  } },
  coconut: { c: ["#f6f2ea", "#7aaa3a", "#e8343a"], draw(ctx, c, art, rand) {
    const shell = () => { ctx.beginPath(); ctx.moveTo(-30, -8); ctx.bezierCurveTo(-36, 20, -20, 38, 0, 38); ctx.bezierCurveTo(20, 38, 36, 20, 30, -8); ctx.closePath(); };
    mkaPaint(ctx, shell, c[1], 0, 12, 34, { hi: 0.3 });
    mkaClip(ctx, shell, () => { ctx.strokeStyle = mkaC(c[1], -0.35, 0.4); ctx.lineWidth = 1; for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 9, -8); ctx.quadraticCurveTo(k * 12, 16, k * 4, 38); ctx.stroke(); } });
    ctx.fillStyle = "#f6f0dc"; mkEllipse(ctx, 0, -8, 30, 9); ctx.fill(); ctx.strokeStyle = mkaC(c[1], -0.4, 0.7); ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "#e8ecd8"; mkEllipse(ctx, 0, -7, 22, 6); ctx.fill();
    // straw and a paper umbrella
    ctx.save(); ctx.translate(6, -10); ctx.rotate(0.35); ctx.fillStyle = c[2]; ctx.fillRect(-2, -34, 4, 34); ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.fillRect(-1.2, -34, 1, 34); ctx.restore();
    ctx.save(); ctx.translate(-10, -12); ctx.rotate(-0.35);
    ctx.strokeStyle = "#8a6a4a"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -30); ctx.stroke();
    const um = () => { ctx.beginPath(); ctx.moveTo(-16, -28); ctx.quadraticCurveTo(0, -42, 16, -28); ctx.quadraticCurveTo(0, -32, -16, -28); ctx.closePath(); };
    mkaPaint(ctx, um, "#f2c81e", 0, -32, 16, { lw: 1.1 });
    ctx.strokeStyle = "#e8743a"; ctx.lineWidth = 1; for (const k of [-8, 0, 8]) { ctx.beginPath(); ctx.moveTo(0, -36); ctx.lineTo(k * 1.6, -29); ctx.stroke(); }
    ctx.restore();
    void c[0]; void rand;
  } },
  carton: { c: ["#f6f2ea", "#2f8ad8", "#f6f2ea"], draw(ctx, c) {
    // a gable-top carton (milk or juice)
    const front = () => { ctx.beginPath(); ctx.rect(-22, -14, 30, 52); };
    const side = () => { ctx.beginPath(); ctx.moveTo(8, -14); ctx.lineTo(22, -20); ctx.lineTo(22, 32); ctx.lineTo(8, 38); ctx.closePath(); };
    const roofF = () => { ctx.beginPath(); ctx.moveTo(-22, -14); ctx.lineTo(8, -14); ctx.lineTo(1, -32); ctx.lineTo(-15, -32); ctx.closePath(); };
    const roofS = () => { ctx.beginPath(); ctx.moveTo(8, -14); ctx.lineTo(22, -20); ctx.lineTo(15, -36); ctx.lineTo(1, -32); ctx.closePath(); };
    side(); ctx.fillStyle = mkaVert(ctx, -20, 38, c[1], -0.15, -0.35); ctx.fill();
    front(); ctx.fillStyle = mkaVert(ctx, -14, 38, c[2], 0.15, -0.1); ctx.fill();
    mkaClip(ctx, front, () => { ctx.fillStyle = c[1]; ctx.fillRect(-24, 14, 34, 26); ctx.fillStyle = "#ffffff"; mkEllipse(ctx, -7, 6, 10, 7); ctx.fill();
      ctx.fillStyle = mkaC(c[0] === "#f6f2ea" ? c[1] : c[0], 0); mkEllipse(ctx, -7, 6, 6, 4.5); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.9)"; mkRoundRect(ctx, -18, 22, 22, 4, 2); ctx.fill(); mkRoundRect(ctx, -15, 29, 16, 3, 1.5); ctx.fill(); });
    roofS(); ctx.fillStyle = mkaC(c[1], -0.2); ctx.fill();
    roofF(); ctx.fillStyle = mkaVert(ctx, -32, -14, c[2], 0.3, 0); ctx.fill();
    ctx.fillStyle = mkaC(c[2], -0.1); ctx.beginPath(); ctx.moveTo(-15, -32); ctx.lineTo(1, -32); ctx.lineTo(15, -36); ctx.lineTo(-1, -36); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mkaC(c[2], -0.15); ctx.fillRect(-15, -38, 30, 4);
    const all = () => { ctx.beginPath(); ctx.moveTo(-22, 38); ctx.lineTo(-22, -14); ctx.lineTo(-15, -32); ctx.lineTo(-15, -38); ctx.lineTo(15, -38); ctx.lineTo(15, -36); ctx.lineTo(22, -20); ctx.lineTo(22, 32); ctx.lineTo(8, 38); ctx.closePath(); };
    mkaLine(ctx, all, c[1], 1.5);
    ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-21, -13); ctx.lineTo(7, -13); ctx.stroke();
  } },
  wine: { c: ["#7a1a2a", "#2a4a2a", "#f2e6c8"], draw(ctx, c) {
    // a bottle behind, a glass in front
    const b = () => { ctx.beginPath(); ctx.moveTo(-26, -44); ctx.lineTo(-16, -44); ctx.lineTo(-16, -22); ctx.bezierCurveTo(-16, -14, -6, -14, -6, -4); ctx.lineTo(-6, 34); ctx.lineTo(-36, 34); ctx.lineTo(-36, -4); ctx.bezierCurveTo(-36, -14, -26, -14, -26, -22); ctx.closePath(); };
    b(); ctx.fillStyle = mkaCyl(ctx, -36, -6, c[1], 1, 1.2); ctx.fill(); mkaLine(ctx, b, c[1], 1.4);
    ctx.fillStyle = c[2]; ctx.fillRect(-35, 2, 28, 20); ctx.fillStyle = c[0]; ctx.fillRect(-30, 8, 18, 3); ctx.fillRect(-27, 14, 12, 2);
    ctx.fillStyle = mkaCyl(ctx, -26, -16, c[0]); ctx.fillRect(-26.5, -46, 11, 10);
    ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.fillRect(-32, -4, 2.4, 36);
    // the glass
    const bowl = () => { ctx.beginPath(); ctx.moveTo(4, -28); ctx.lineTo(36, -28); ctx.bezierCurveTo(38, -10, 32, 4, 20, 4); ctx.bezierCurveTo(8, 4, 2, -10, 4, -28); ctx.closePath(); };
    ctx.fillStyle = "rgba(220,235,245,0.6)"; ctx.fillRect(18.5, 4, 3, 28); ctx.strokeStyle = "rgba(80,110,130,0.6)"; ctx.lineWidth = 1; ctx.strokeRect(18.5, 4, 3, 28);
    ctx.fillStyle = "rgba(220,235,245,0.6)"; mkEllipse(ctx, 20, 34, 12, 3.5); ctx.fill(); ctx.stroke();
    mkaGlassy(ctx, bowl, c[0], -14, 4, 36);
  } },
  finjan: { c: ["#3a1e10", "#d8a640"], draw(ctx, c) {
    // the long-handled brass pot for Turkish / Arabic coffee, and a little cup
    ctx.save(); ctx.translate(-8, 0);
    ctx.fillStyle = mkaCyl(ctx, 14, 46, c[1]); ctx.save(); ctx.translate(14, -12); ctx.rotate(-0.45); mkRoundRect(ctx, 0, -3, 40, 6, 3); ctx.restore(); ctx.fill();
    ctx.strokeStyle = mkaC(c[1], -0.6, 0.6); ctx.lineWidth = 1.2; ctx.stroke();
    const pot = () => { ctx.beginPath(); ctx.moveTo(-18, -22); ctx.lineTo(-24, -26); ctx.lineTo(-14, -24); ctx.lineTo(14, -24); ctx.bezierCurveTo(10, -10, 22, 10, 20, 26); ctx.quadraticCurveTo(0, 32, -20, 26); ctx.bezierCurveTo(-22, 10, -10, -10, -18, -22); ctx.closePath(); };
    pot(); ctx.fillStyle = mkaCyl(ctx, -22, 22, c[1], 1, 1.2); ctx.fill();
    mkaClip(ctx, pot, () => { ctx.strokeStyle = mkaC(c[1], -0.4, 0.5); ctx.lineWidth = 1; for (const y of [0, 4, 18]) { ctx.beginPath(); ctx.moveTo(-24, y); ctx.lineTo(24, y + 1); ctx.stroke(); }
      ctx.fillStyle = mkaC(c[1], -0.4, 0.4); for (let k = -3; k <= 3; k++) { mkEllipse(ctx, k * 5, 11, 1.4, 1.4); ctx.fill(); } });
    mkaLine(ctx, pot, c[1], 1.5);
    ctx.fillStyle = c[0]; mkEllipse(ctx, 0, -24, 14, 3); ctx.fill(); ctx.fillStyle = "#a8743a"; mkEllipse(ctx, 1, -24, 9, 2); ctx.fill();
    ctx.restore();
    // the small cup
    const cup = () => { ctx.beginPath(); ctx.moveTo(18, 18); ctx.lineTo(40, 18); ctx.lineTo(37, 36); ctx.quadraticCurveTo(29, 39, 21, 36); ctx.closePath(); };
    cup(); ctx.fillStyle = mkaCyl(ctx, 18, 40, "#f6f2ea", 1, 0.7); ctx.fill(); mkaLine(ctx, cup, "#f6f2ea", 1.3);
    ctx.strokeStyle = "#2f6aa3"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(19, 24); ctx.lineTo(39, 24); ctx.stroke();
    ctx.fillStyle = c[0]; mkEllipse(ctx, 29, 18, 11, 2.6); ctx.fill();
    mkaSteam(ctx, 30, 12, 14);
  } },
};
MK_ART.drink = mkaKind(MKA_DRINK, "glass");

// ---------- 10. Jars, bottles and packages (jar) ---- c: [contents, lid / label] · label: false = no label ----------
// A paper label: a rounded band across a container.
function mkaLabel(ctx, x, y, w, h, col, ink, round = 2) {
  const p = mkaBox(ctx, x, y, w, h, round);
  p(); ctx.fillStyle = mkaCyl(ctx, x, x + w, col, 1, 0.5); ctx.fill(); mkaLine(ctx, p, col, 1, 0.45);
  ctx.fillStyle = ink; mkRoundRect(ctx, x + w * 0.2, y + h * 0.28, w * 0.6, h * 0.16, h * 0.08); ctx.fill();
  ctx.globalAlpha = 0.6; mkRoundRect(ctx, x + w * 0.3, y + h * 0.56, w * 0.4, h * 0.11, h * 0.05); ctx.fill(); ctx.globalAlpha = 1;
}
// A screw lid (metal or colored) on top of a jar: (x, y) = its top-left.
function mkaLid(ctx, x, y, w, h, col) {
  const p = mkaBox(ctx, x, y, w, h, 2.5);
  p(); ctx.fillStyle = mkaCyl(ctx, x, x + w, col); ctx.fill(); mkaLine(ctx, p, col, 1.3);
  ctx.strokeStyle = mkaC(col, -0.4, 0.4); ctx.lineWidth = 0.7;
  for (let k = x + 3; k < x + w - 1; k += 2.6) { ctx.beginPath(); ctx.moveTo(k, y + 2); ctx.lineTo(k, y + h - 1.5); ctx.stroke(); }
}
// A glass jar body (rounded box) with something inside.
function mkaJarBody(ctx, x, y, w, h, r, inside) {
  const body = mkaBox(ctx, x, y, w, h, r);
  mkaClip(ctx, body, () => {
    inside();
    ctx.fillStyle = mkaCyl(ctx, x, x + w, "#d8ecf0", 0.28); ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
    ctx.fillStyle = "rgba(255,255,255,0.6)"; mkRoundRect(ctx, x + w * 0.12, y + 6, w * 0.09, h - 14, 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.28)"; mkRoundRect(ctx, x + w * 0.8, y + 8, w * 0.05, h - 20, 1.5); ctx.fill();
  });
  body(); ctx.strokeStyle = "rgba(80,110,125,0.75)"; ctx.lineWidth = 1.7; ctx.stroke();
}
const MKA_JAR = {
  jar: { c: ["#d8a24a", "#c9a046", "#f6efe0"], draw(ctx, c, art) {
    mkaJarBody(ctx, -26, -24, 52, 64, 10, () => { ctx.fillStyle = mkaCyl(ctx, -26, 26, c[0]); ctx.fillRect(-28, -16, 56, 58); ctx.fillStyle = mkaC(c[0], 0.25); mkEllipse(ctx, 0, -16, 26, 4); ctx.fill(); });
    if (art.label !== false) mkaLabel(ctx, -27, 0, 54, 24, c[2] || "#f6efe0", mkaC(c[0], -0.3));
    mkaLid(ctx, -24, -36, 48, 13, c[1]);
  } },
  bottle: { c: ["#7a2a1a", "#c9a046", "#f6efe0"], draw(ctx, c, art) {
    const b = () => { ctx.beginPath(); ctx.moveTo(-7, -32); ctx.lineTo(7, -32); ctx.lineTo(7, -20); ctx.bezierCurveTo(7, -10, 20, -10, 20, 2); ctx.lineTo(20, 36); ctx.quadraticCurveTo(20, 40, 16, 40); ctx.lineTo(-16, 40); ctx.quadraticCurveTo(-20, 40, -20, 36); ctx.lineTo(-20, 2); ctx.bezierCurveTo(-20, -10, -7, -10, -7, -20); ctx.closePath(); };
    mkaGlassy(ctx, b, c[0], -14, -20, 20);
    if (art.label !== false) mkaLabel(ctx, -20, 6, 40, 22, c[2] || "#f6efe0", c[1]);
    mkaLid(ctx, -8.5, -40, 17, 9, c[1]);
  } },
  tin: { c: ["#2f6aa3", "#d8a640", "#c8302a"], draw(ctx, c) {
    const side = () => { ctx.beginPath(); ctx.moveTo(-28, -14); ctx.lineTo(-28, 30); ctx.ellipse(0, 30, 28, 9, 0, Math.PI, 0, true); ctx.lineTo(28, -14); ctx.closePath(); };
    side(); ctx.fillStyle = mkaCyl(ctx, -28, 28, c[0], 1, 1.1); ctx.fill();
    mkaClip(ctx, side, () => {
      ctx.strokeStyle = c[1]; ctx.lineWidth = 2; for (const y of [-8, 26]) { ctx.beginPath(); ctx.ellipse(0, y, 28, 9, 0, 0, Math.PI); ctx.stroke(); }
      // a little flower ornament
      for (let k = 0; k < 6; k++) { const a = k / 6 * MKA_TAU; ctx.fillStyle = k % 2 ? c[1] : c[2]; mkEllipse(ctx, Math.cos(a) * 5, 10 + Math.sin(a) * 5, 3.4, 2.2, a); ctx.fill(); }
      ctx.fillStyle = "#ffffff"; mkEllipse(ctx, 0, 10, 2.4, 2.4); ctx.fill();
      for (const x of [-18, 18]) { ctx.fillStyle = c[1]; mkEllipse(ctx, x, 12, 2.6, 2.6); ctx.fill(); }
    });
    mkaLine(ctx, side, c[0], 1.5);
    const lidS = () => { ctx.beginPath(); ctx.moveTo(-30, -20); ctx.lineTo(-30, -12); ctx.ellipse(0, -12, 30, 9.5, 0, Math.PI, 0, true); ctx.lineTo(30, -20); ctx.closePath(); };
    lidS(); ctx.fillStyle = mkaCyl(ctx, -30, 30, c[1]); ctx.fill(); mkaLine(ctx, lidS, c[1], 1.3);
    const top = mkaCirc(ctx, 0, -20, 30, 9.5);
    top(); ctx.fillStyle = mkaVert(ctx, -30, -10, c[1], 0.45, -0.1); ctx.fill(); mkaLine(ctx, top, c[1], 1.2);
    ctx.strokeStyle = mkaC(c[1], -0.3, 0.5); ctx.lineWidth = 1; mkEllipse(ctx, 0, -20, 20, 6); ctx.stroke();
    mkaHi(ctx, -12, -23, 10, 2.5, 0, 0.6);
  } },
  box: { c: ["#e8743a", "#f6f0e2", "#2f6aa3"], draw(ctx, c) {
    const b = mkaBlock(ctx, -28, -22, 42, 60, 22, mkaC(c[1], -0.05), c[1], mkaC(c[1], -0.15));
    mkaClip(ctx, b.front, () => {
      ctx.fillStyle = c[2]; ctx.fillRect(-30, -24, 46, 12);
      ctx.fillStyle = "#ffffff"; mkRoundRect(ctx, -22, -20, 30, 4, 2); ctx.fill();
      // a window showing what is inside
      ctx.fillStyle = mkaC(c[0], 0.1); mkRoundRect(ctx, -20, -2, 26, 26, 4); ctx.fill();
      ctx.fillStyle = mkaC(c[0], -0.25); for (let i = 0; i < 10; i++) { mkEllipse(ctx, -16 + (i * 7) % 20, 2 + (i * 5) % 20, 3, 2, i); ctx.fill(); }
      ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.fillRect(-18, 0, 4, 22);
      ctx.strokeStyle = mkaC(c[1], -0.4); ctx.lineWidth = 1.2; mkRoundRect(ctx, -20, -2, 26, 26, 4); ctx.stroke();
      ctx.fillStyle = c[2]; ctx.fillRect(-30, 30, 46, 10);
    });
    mkaClip(ctx, b.side, () => { ctx.fillStyle = mkaC(c[2], -0.15); ctx.fillRect(14, -40, 20, 20); ctx.fillRect(14, 26, 20, 20); });
  } },
  tube: { c: ["#f6f2ea", "#2fa06a", "#ffffff"], draw(ctx, c) {
    ctx.save(); ctx.rotate(-0.55);
    const t = () => { ctx.beginPath(); ctx.moveTo(-40, -14); ctx.lineTo(-36, -14); ctx.bezierCurveTo(-10, -14, 14, -10, 26, -7); ctx.lineTo(26, 7); ctx.bezierCurveTo(14, 10, -10, 14, -36, 14); ctx.lineTo(-40, 14); ctx.closePath(); };
    t(); ctx.fillStyle = mkaVert(ctx, -14, 14, c[1], 0.35, -0.3); ctx.fill();
    mkaClip(ctx, t, () => { ctx.fillStyle = c[2]; mkRoundRect(ctx, -22, -6, 30, 12, 6); ctx.fill(); ctx.fillStyle = c[1]; mkRoundRect(ctx, -16, -2, 18, 4, 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.fillRect(-40, -10, 66, 3); });
    mkaLine(ctx, t, c[1], 1.5);
    ctx.fillStyle = mkaC(c[1], -0.15); ctx.fillRect(-44, -15, 6, 30); ctx.strokeStyle = mkaC(c[1], -0.5, 0.6); ctx.lineWidth = 0.8;
    for (let y = -13; y < 14; y += 3) { ctx.beginPath(); ctx.moveTo(-44, y); ctx.lineTo(-38, y); ctx.stroke(); }
    const cap = mkaBox(ctx, 26, -8, 14, 16, 3);
    cap(); ctx.fillStyle = mkaVert(ctx, -8, 8, c[2], 0.3, -0.25); ctx.fill(); mkaLine(ctx, cap, c[2], 1.2);
    ctx.restore();
    void c[0];
  } },
  pouch: { c: ["#8a5a2a", "#3f8a5a", "#f6f0e2"], draw(ctx, c, art, rand) {
    const p = () => { ctx.beginPath(); ctx.moveTo(-26, -34); ctx.lineTo(26, -34); ctx.lineTo(28, 28); ctx.quadraticCurveTo(30, 40, 20, 40); ctx.lineTo(-20, 40); ctx.quadraticCurveTo(-30, 40, -28, 28); ctx.closePath(); };
    p(); ctx.fillStyle = mkaCyl(ctx, -28, 28, c[1], 1, 0.8); ctx.fill();
    mkaClip(ctx, p, () => {
      ctx.fillStyle = mkaC(c[1], -0.2); ctx.fillRect(-30, -30, 60, 3);
      ctx.fillStyle = c[2]; mkRoundRect(ctx, -18, -20, 36, 12, 3); ctx.fill(); ctx.fillStyle = c[1]; mkRoundRect(ctx, -12, -16, 24, 4, 2); ctx.fill();
      // the clear window with the contents
      const w = mkaBox(ctx, -14, -2, 28, 32, 10);
      w(); ctx.fillStyle = c[0]; ctx.fill();
      mkaClip(ctx, w, () => mkaGrains(ctx, "beans", c[0], mkaC(c[0], 0.4), -16, -4, 32, 36, rand));
      ctx.fillStyle = "rgba(255,255,255,0.3)"; mkRoundRect(ctx, -12, 0, 4, 26, 2); ctx.fill();
      w(); ctx.strokeStyle = mkaC(c[1], -0.4, 0.7); ctx.lineWidth = 1; ctx.stroke();
    });
    mkaLine(ctx, p, c[1], 1.5);
    ctx.fillStyle = "rgba(0,0,0,0.12)"; for (let x = -24; x < 26; x += 3) { ctx.fillRect(x, -34, 1.5, 4); }
  } },
  can: { c: ["#d83a2a", "#f6e6a0", "#2f8a3a"], draw(ctx, c) {
    const side = () => { ctx.beginPath(); ctx.moveTo(-24, -24); ctx.lineTo(-24, 30); ctx.ellipse(0, 30, 24, 7, 0, Math.PI, 0, true); ctx.lineTo(24, -24); ctx.closePath(); };
    side(); ctx.fillStyle = mkaCyl(ctx, -24, 24, "#c8ccd4", 1, 1.2); ctx.fill();
    mkaClip(ctx, side, () => {
      ctx.fillStyle = mkaCyl(ctx, -24, 24, c[1], 1, 0.6); ctx.fillRect(-26, -16, 52, 40);
      mkaPaint(ctx, mkaCirc(ctx, 0, 4, 11, 10), c[0], 0, 4, 11, { lw: 1, hi: 0.4 });
      mkaLeaf(ctx, 2, -6, 10, 3.5, -0.8, c[2], 0, false);
      ctx.fillStyle = c[2]; ctx.fillRect(-26, 17, 52, 4);
      ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 0.8; for (const y of [-21, -18, 27, 30]) { ctx.beginPath(); ctx.ellipse(0, y, 24, 7, 0, 0, Math.PI); ctx.stroke(); }
    });
    mkaLine(ctx, side, "#8a8e98", 1.5);
    const top = mkaCirc(ctx, 0, -24, 24, 7);
    top(); ctx.fillStyle = mkaVert(ctx, -31, -17, "#d8dce4", 0.3, -0.2); ctx.fill(); mkaLine(ctx, top, "#8a8e98", 1.2);
    ctx.strokeStyle = "rgba(90,100,120,0.5)"; ctx.lineWidth = 1; mkEllipse(ctx, 0, -24, 20, 5.4); ctx.stroke();
  } },
  honey: { c: ["#f2a81e", "#c98a3a", "#f6efe0"], draw(ctx, c, art) {
    // a hexagon jar with a wooden honey dipper
    const hex = () => { ctx.beginPath(); ctx.moveTo(-26, -18); ctx.lineTo(26, -18); ctx.lineTo(30, -12); ctx.lineTo(30, 32); ctx.lineTo(26, 38); ctx.lineTo(-26, 38); ctx.lineTo(-30, 32); ctx.lineTo(-30, -12); ctx.closePath(); };
    mkaClip(ctx, hex, () => {
      const g = ctx.createLinearGradient(-30, 0, 30, 0); g.addColorStop(0, mkaC(c[0], -0.3)); g.addColorStop(0.3, mkaC(c[0], 0.25)); g.addColorStop(0.7, c[0]); g.addColorStop(1, mkaC(c[0], -0.35));
      ctx.fillStyle = g; ctx.fillRect(-32, -12, 64, 52);
      ctx.fillStyle = "rgba(255,240,180,0.6)"; ctx.fillRect(-32, -12, 64, 3);
      ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.fillRect(-23, -14, 4, 48);
      ctx.fillStyle = "rgba(200,225,235,0.25)"; ctx.fillRect(-32, -20, 64, 8);
      ctx.strokeStyle = "rgba(255,255,255,0.3)"; ctx.lineWidth = 1; for (const x of [-26, 26]) { ctx.beginPath(); ctx.moveTo(x, -18); ctx.lineTo(x, 38); ctx.stroke(); }
    });
    hex(); ctx.strokeStyle = "rgba(120,80,20,0.7)"; ctx.lineWidth = 1.6; ctx.stroke();
    if (art.label !== false) {
      const l = mkaBox(ctx, -18, 4, 36, 20, 3); l(); ctx.fillStyle = c[2]; ctx.fill(); mkaLine(ctx, l, c[2], 1);
      ctx.fillStyle = mkaC(c[0], -0.1); ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + Math.PI / 6; ctx.lineTo(Math.cos(a) * 6, 14 + Math.sin(a) * 6); } ctx.closePath(); ctx.fill();
    }
    mkaLid(ctx, -24, -28, 48, 11, c[1]);
    // the dipper
    ctx.save(); ctx.translate(18, -30); ctx.rotate(0.5);
    ctx.fillStyle = mkaCyl(ctx, -2, 2, "#c98a4a"); mkRoundRect(ctx, -2, -24, 4, 26, 2); ctx.fill();
    const d = mkaBox(ctx, -7, 0, 14, 16, 6);
    mkaPaint(ctx, d, "#c98a4a", 0, 8, 8, { lw: 1.1 });
    ctx.strokeStyle = "#8a5a2a"; ctx.lineWidth = 1.2; for (const y of [4, 8, 12]) { ctx.beginPath(); ctx.moveTo(-7, y); ctx.lineTo(7, y); ctx.stroke(); }
    ctx.fillStyle = mkaC(c[0], 0, 0.9); ctx.beginPath(); ctx.moveTo(-5, 14); ctx.quadraticCurveTo(0, 26, 1, 28); ctx.arc(1.5, 28, 1.8, Math.PI, 0, true); ctx.quadraticCurveTo(4, 22, 5, 14); ctx.closePath(); ctx.fill();
    ctx.restore();
  } },
  jam: { c: ["#b8203a", "#d83a3a", "#f6efe0"], draw(ctx, c, art, rand) {
    mkaJarBody(ctx, -26, -20, 52, 60, 12, () => {
      ctx.fillStyle = mkaCyl(ctx, -26, 26, c[0]); ctx.fillRect(-28, -14, 56, 56);
      for (let i = 0; i < 12; i++) { ctx.fillStyle = mkaC(c[0], -0.3, 0.8); mkEllipse(ctx, -20 + rand() * 40, -8 + rand() * 46, 3, 2.2, rand() * 3); ctx.fill(); }
      ctx.fillStyle = "rgba(255,200,200,0.25)"; ctx.fillRect(-28, -14, 56, 4);
    });
    if (art.label !== false) mkaLabel(ctx, -22, 8, 44, 18, c[2], c[0], 9);
    // a checked cloth cover tied with string
    const cloth = () => { ctx.beginPath(); ctx.moveTo(-30, -16); ctx.lineTo(-34, -4); ctx.lineTo(-24, -10); ctx.lineTo(-16, -2); ctx.lineTo(-8, -10); ctx.lineTo(0, -1); ctx.lineTo(8, -10); ctx.lineTo(16, -2); ctx.lineTo(24, -10); ctx.lineTo(34, -4); ctx.lineTo(30, -16);
      ctx.bezierCurveTo(26, -34, -26, -34, -30, -16); ctx.closePath(); };
    cloth(); ctx.fillStyle = "#ffffff"; ctx.fill();
    mkaClip(ctx, cloth, () => { ctx.fillStyle = mkaC(c[1], 0, 0.55); for (let x = -36; x < 36; x += 8) ctx.fillRect(x, -36, 4, 40); for (let y = -36; y < 4; y += 8) ctx.fillRect(-36, y, 72, 4);
      const g = ctx.createLinearGradient(-34, -30, 34, 0); g.addColorStop(0, "rgba(255,255,255,0.3)"); g.addColorStop(1, "rgba(0,0,0,0.25)"); ctx.fillStyle = g; ctx.fillRect(-36, -36, 72, 40); });
    mkaLine(ctx, cloth, c[1], 1.3);
    ctx.strokeStyle = "#c8a46a"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-28, -14); ctx.quadraticCurveTo(0, -10, 28, -14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, -12); ctx.quadraticCurveTo(10, -4, 6, 2); ctx.moveTo(4, -12); ctx.quadraticCurveTo(-2, -4, 0, 2); ctx.stroke();
  } },
  pickles: { c: ["#6f8a2a", "#c9a046", "#c8d88a"], draw(ctx, c, art, rand) {
    mkaJarBody(ctx, -28, -26, 56, 66, 12, () => {
      ctx.fillStyle = mkaC(c[2], 0, 0.85); ctx.fillRect(-30, -18, 60, 60);
      for (let i = 0; i < 5; i++) {
        ctx.save(); ctx.translate(-18 + i * 9, 10 + (i % 2) * 4); ctx.rotate((i - 2) * 0.12);
        const p = mkaBox(ctx, -5.5, -26, 11, 52, 5.5);
        mkaPaint(ctx, p, mkaC(c[0], (rand() - 0.5) * 0.2), 0, -4, 14, { hi: 0.35, lw: 1.1, rim: 0.2 });
        ctx.fillStyle = mkaC(c[0], -0.4, 0.6); for (let k = 0; k < 7; k++) { mkEllipse(ctx, (rand() - 0.5) * 7, -22 + k * 7, 1, 0.8); ctx.fill(); }
        ctx.restore();
      }
      ctx.strokeStyle = "#4f7a2a"; ctx.lineWidth = 1; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(8, -12); ctx.lineTo(8 + Math.cos(-2 + k * 0.5) * 10, -12 + Math.sin(-2 + k * 0.5) * 10); ctx.stroke(); }
      ctx.fillStyle = "#f6f0e0"; mkEllipse(ctx, -14, 30, 4, 3); ctx.fill(); mkEllipse(ctx, 16, 26, 3.5, 3); ctx.fill();
      ctx.fillStyle = "rgba(255,255,230,0.3)"; ctx.fillRect(-30, -18, 60, 3);
    });
    if (art.label === true) mkaLabel(ctx, -24, 12, 48, 18, "#f6efe0", c[0]);
    mkaLid(ctx, -26, -38, 52, 13, c[1]);
  } },
  sauce: { c: ["#d82a1a", "#f6efe0", "#2f8a3a"], draw(ctx, c, art) {
    const b = () => { ctx.beginPath(); ctx.moveTo(-4, -30); ctx.lineTo(4, -30); ctx.lineTo(4, -14); ctx.bezierCurveTo(4, -6, 14, -4, 14, 6); ctx.lineTo(14, 36); ctx.quadraticCurveTo(14, 40, 10, 40); ctx.lineTo(-10, 40); ctx.quadraticCurveTo(-14, 40, -14, 36); ctx.lineTo(-14, 6); ctx.bezierCurveTo(-14, -4, -4, -6, -4, -14); ctx.closePath(); };
    mkaGlassy(ctx, b, c[0], -18, -14, 14);
    if (art.label !== false) {
      mkaLabel(ctx, -14, 10, 28, 20, c[1], c[0]);
      ctx.save(); ctx.translate(0, 19); ctx.rotate(0.5); ctx.fillStyle = c[0]; ctx.beginPath(); ctx.moveTo(-6, -2); ctx.quadraticCurveTo(0, -5, 7, 2); ctx.quadraticCurveTo(0, 1, -6, 2); ctx.fill(); ctx.fillStyle = c[2]; mkEllipse(ctx, -7, 0, 2, 2.4); ctx.fill(); ctx.restore();
    }
    const cap = mkaBox(ctx, -5.5, -44, 11, 15, 3);
    cap(); ctx.fillStyle = mkaCyl(ctx, -5.5, 5.5, c[2]); ctx.fill(); mkaLine(ctx, cap, c[2], 1.2);
  } },
  oil: { c: ["#b8a82a", "#5a3a1a", "#f6efe0"], draw(ctx, c, art) {
    const b = () => { ctx.beginPath(); ctx.moveTo(-5, -38); ctx.lineTo(5, -38); ctx.lineTo(5, -22); ctx.quadraticCurveTo(5, -14, 15, -8); ctx.lineTo(15, 36); ctx.quadraticCurveTo(15, 40, 11, 40); ctx.lineTo(-11, 40); ctx.quadraticCurveTo(-15, 40, -15, 36); ctx.lineTo(-15, -8); ctx.quadraticCurveTo(-5, -14, -5, -22); ctx.closePath(); };
    mkaGlassy(ctx, b, c[0], -12, -15, 15);
    if (art.label !== false) {
      mkaLabel(ctx, -15, 6, 30, 24, c[2], "#5a7a2a");
      mkaLeaf(ctx, -8, 20, 9, 2.4, -0.4, "#6f8a3a", 0, false); mkaLeaf(ctx, -2, 18, 9, 2.4, -0.9, "#6f8a3a", 0, false);
      ctx.fillStyle = "#3a4a1a"; mkEllipse(ctx, 6, 20, 2.4, 3); ctx.fill();
    }
    const cork = mkaBox(ctx, -5, -46, 10, 10, 2);
    cork(); ctx.fillStyle = mkaCyl(ctx, -5, 5, "#c89a62"); ctx.fill(); mkaLine(ctx, cork, "#c89a62", 1.1);
    ctx.fillStyle = mkaC(c[1], 0); ctx.fillRect(-6, -38, 12, 3);
  } },
};
MK_ART.jar = mkaKind(MKA_JAR, "jar");

// ---------- 11. Flowers and plants (plant) ---- c: [petal, leaf, pot] ----------
// A clay pot; the plant goes on the soil at y.
function mkaPot(ctx, y, w, h, col) {
  const body = () => { ctx.beginPath(); ctx.moveTo(-w, y); ctx.lineTo(w, y); ctx.lineTo(w * 0.78, y + h); ctx.quadraticCurveTo(0, y + h + 3, -w * 0.78, y + h); ctx.closePath(); };
  body(); ctx.fillStyle = mkaCyl(ctx, -w, w, col); ctx.fill(); mkaLine(ctx, body, col, 1.5);
  const rim = mkaBox(ctx, -w - 3, y - 3, w * 2 + 6, 9, 2.5);
  rim(); ctx.fillStyle = mkaCyl(ctx, -w - 3, w + 3, mkaC(col, 0.05)); ctx.fill(); mkaLine(ctx, rim, col, 1.3);
  ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(-w - 1, y - 2, w * 2 + 2, 1.5);
}
// Soil seen on top of a pot.
function mkaSoil(ctx, y, w) {
  ctx.fillStyle = "#4a3220"; mkEllipse(ctx, 0, y - 2, w, 3.2); ctx.fill();
  ctx.fillStyle = "#6a4a30"; for (let k = -3; k <= 3; k++) { mkEllipse(ctx, k * w * 0.25, y - 2.4 + (k % 2) * 0.6, 1.4, 0.8); ctx.fill(); }
}
// A round flower head seen from the front: n petals.
function mkaBloom(ctx, x, y, r, n, petal, center, rand, pointy) {
  for (let layer = 0; layer < 2; layer++) {
    for (let i = 0; i < n; i++) {
      const a = (i + layer * 0.5) / n * MKA_TAU + (rand ? rand() * 0.15 : 0);
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      const pr = r * (layer ? 0.8 : 1);
      const p = () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(pr * 0.3, -pr * (pointy ? 0.25 : 0.42), pr * 0.85, -pr * (pointy ? 0.22 : 0.4), pr, 0); ctx.bezierCurveTo(pr * 0.85, pr * (pointy ? 0.22 : 0.4), pr * 0.3, pr * (pointy ? 0.25 : 0.42), 0, 0); ctx.closePath(); };
      p(); const g = ctx.createLinearGradient(0, 0, pr, 0); g.addColorStop(0, mkaC(petal, layer ? 0.05 : -0.2)); g.addColorStop(1, mkaC(petal, layer ? 0.35 : 0.15));
      ctx.fillStyle = g; ctx.fill(); mkaLine(ctx, p, petal, 0.9, 0.45);
      ctx.restore();
    }
  }
  if (center) {
    mkaPaint(ctx, mkaCirc(ctx, x, y, r * 0.3, r * 0.3), center, x, y, r * 0.3, { lw: 0.9, hi: 0.4 });
  }
}
const MKA_PLANT = {
  flower: { c: ["#f27aa0", "#4f9a35", "#c8642a"], draw(ctx, c, art, rand) {
    mkaStem(ctx, 0, 40, -4, 10, 2, -14, 2.6, c[1]);
    mkaStem(ctx, 0, 40, 14, 20, 22, 6, 2.2, c[1]);
    mkaLeaf(ctx, -1, 26, 22, 7, -2.6, c[1], 2); mkaLeaf(ctx, 3, 30, 22, 7, -0.4, c[1], -2);
    mkaBloom(ctx, 2, -18, 20, 7, c[0], "#f6c81e", rand);
    // a bud
    const bud = mkaCirc(ctx, 23, 2, 6, 8, 0.4);
    mkaPaint(ctx, bud, c[0], 23, 2, 8, { lw: 1 });
    ctx.fillStyle = c[1]; ctx.beginPath(); ctx.moveTo(18, 6); ctx.quadraticCurveTo(22, 12, 26, 8); ctx.lineTo(23, 2); ctx.closePath(); ctx.fill();
  } },
  rose: { c: ["#c8102a", "#3f7a2f", "#c8642a"], draw(ctx, c) {
    mkaStem(ctx, 4, 44, 0, 18, -2, -6, 3, c[1]);
    ctx.fillStyle = mkaC(c[1], -0.2); for (const [x, y, s] of [[1, 28, 1], [-1, 12, -1], [2, 36, -1]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * 4, y - 3); ctx.lineTo(x, y - 2); ctx.closePath(); ctx.fill(); }
    mkaLeaf(ctx, 0, 22, 20, 8, -0.5, c[1], -2); mkaLeaf(ctx, -1, 30, 18, 7, -2.7, c[1], 2);
    // sepals under the bloom
    for (const a of [-2.4, -0.8, 0.5]) mkaLeaf(ctx, -2, -6, 12, 3, a + 0.3, c[1], 0, false);
    // the bloom: outer cup and spiral petals
    const cup = () => { ctx.beginPath(); ctx.moveTo(-22, -20); ctx.bezierCurveTo(-24, 0, 22, 0, 20, -20); ctx.bezierCurveTo(16, -30, -18, -30, -22, -20); ctx.closePath(); };
    mkaPaint(ctx, cup, c[0], 0, -14, 22, { hi: 0.3, lo: -0.45 });
    for (const [x, y, rx, ry, a0, a1] of [[-8, -18, 14, 12, 1.2, 3.8], [8, -18, 14, 12, -0.7, 1.9], [0, -24, 12, 8, 3, 6.2], [-2, -22, 7, 5, 0.5, 4.5], [1, -23, 4, 3, 3.5, 7.5]]) {
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, a0, a1);
      ctx.strokeStyle = mkaC(c[0], -0.5, 0.8); ctx.lineWidth = 1.4; ctx.stroke();
      ctx.save(); ctx.translate(-0.8, -0.8); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, a0, a1); ctx.strokeStyle = mkaC(c[0], 0.35, 0.7); ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    }
    mkaHi(ctx, -10, -24, 6, 3, -0.4, 0.5);
  } },
  tulip: { c: ["#e8343a", "#5a9a3a", "#c8642a"], draw(ctx, c) {
    mkaStem(ctx, 0, 44, 2, 10, 0, -10, 3, c[1]);
    const lf = (s) => { ctx.beginPath(); ctx.moveTo(0, 42); ctx.bezierCurveTo(s * 20, 30, s * 22, 4, s * 14, -8); ctx.bezierCurveTo(s * 10, 10, s * 6, 26, 0, 38); ctx.closePath(); };
    for (const s of [-1, 1]) { const p = () => lf(s); p(); ctx.fillStyle = mkaCyl(ctx, s < 0 ? -20 : 0, s < 0 ? 0 : 20, c[1]); ctx.fill(); mkaLine(ctx, p, c[1], 1.2); }
    const side = (s) => () => { ctx.beginPath(); ctx.moveTo(0, -6); ctx.bezierCurveTo(s * 20, -6, s * 20, -26, s * 14, -40); ctx.lineTo(s * 4, -30); ctx.lineTo(0, -40); ctx.closePath(); };
    mkaPaint(ctx, side(-1), mkaC(c[0], -0.1), -8, -20, 20, { hi: 0.35 });
    mkaPaint(ctx, side(1), mkaC(c[0], -0.15), 8, -20, 20, { hi: 0.3 });
    const mid = () => { ctx.beginPath(); ctx.moveTo(0, -4); ctx.bezierCurveTo(-14, -6, -12, -30, -6, -38); ctx.lineTo(0, -44); ctx.lineTo(6, -38); ctx.bezierCurveTo(12, -30, 14, -6, 0, -4); ctx.closePath(); };
    mkaPaint(ctx, mid, c[0], -2, -22, 20, { hi: 0.4 });
    mkaHi(ctx, -4, -28, 3, 8, 0.1, 0.6);
  } },
  sunflower: { c: ["#f6c21e", "#4f8a2f", "#5a3418"], draw(ctx, c, art, rand) {
    mkaStem(ctx, 4, 46, 0, 20, 0, 0, 4, c[1]);
    mkaLeaf(ctx, 1, 28, 26, 11, -0.5, c[1], -3); mkaLeaf(ctx, 0, 36, 22, 10, -2.7, c[1], 3);
    mkaBloom(ctx, 0, -14, 30, 14, c[0], null, rand, true);
    const ctr = mkaCirc(ctx, 0, -14, 13, 13);
    mkaPaint(ctx, ctr, c[2], 0, -14, 13, { hi: 0.25, lw: 1.2 });
    mkaClip(ctx, ctr, () => { for (let i = 0; i < 80; i++) { const a = i * 2.39996, d = Math.sqrt(i) * 1.4; ctx.fillStyle = i % 2 ? mkaC(c[2], 0.25) : mkaC(c[2], -0.3); mkEllipse(ctx, Math.cos(a) * d, -14 + Math.sin(a) * d, 0.9, 0.9); ctx.fill(); } });
  } },
  anemone: { c: ["#d8102a", "#4f8a2f", "#1a1418"], draw(ctx, c, art, rand) {
    // the red kalanit of the Israeli hills
    mkaStem(ctx, 2, 46, -2, 20, 0, -2, 2.6, c[1]);
    for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.45; mkaLeaf(ctx, 0, 12, 10, 2.4, a + Math.PI * 0, c[1], 0, false); }
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) mkaLeaf(ctx, 2, 42, 10 + k * 2, 2.6, -Math.PI / 2 + s * (0.5 + k * 0.3), c[1], 0, false);
    // 6 big rounded petals
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * MKA_TAU + 0.3;
      ctx.save(); ctx.translate(0, -16); ctx.rotate(a);
      const p = () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(6, -12, 26, -14, 27, 0); ctx.bezierCurveTo(26, 14, 6, 12, 0, 0); ctx.closePath(); };
      p(); const g = ctx.createLinearGradient(0, 0, 27, 0); g.addColorStop(0, mkaC(c[0], -0.3)); g.addColorStop(0.5, c[0]); g.addColorStop(1, mkaC(c[0], 0.25));
      ctx.fillStyle = g; ctx.fill(); mkaLine(ctx, p, c[0], 1);
      ctx.fillStyle = "rgba(255,255,255,0.85)"; mkEllipse(ctx, 6, 0, 3.4, 2.4); ctx.fill();
      ctx.restore();
    }
    // the black center with a ring of stamens
    ctx.fillStyle = c[2];
    for (let i = 0; i < 20; i++) { const a = i / 20 * MKA_TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 5, -16 + Math.sin(a) * 5); ctx.lineTo(Math.cos(a) * 10, -16 + Math.sin(a) * 10); ctx.strokeStyle = c[2]; ctx.lineWidth = 1; ctx.stroke(); mkEllipse(ctx, Math.cos(a) * 10, -16 + Math.sin(a) * 10, 1.2, 1.2); ctx.fill(); }
    mkaPaint(ctx, mkaCirc(ctx, 0, -16, 6, 6), "#2a2440", 0, -16, 6, { lw: 1, hi: 0.4 });
    void rand;
  } },
  bouquet: { c: ["#f27aa0", "#4f9a35", "#d8b07a"], draw(ctx, c, art, rand) {
    const cols = [c[0], "#f6c21e", "#ffffff", "#b06ad0", "#e8343a"];
    for (let i = 0; i < 6; i++) mkaLeaf(ctx, 0, 0, 22, 6, -Math.PI / 2 + (i - 2.5) * 0.4, c[1], 0, true);
    const heads = [[-18, -18, 11], [16, -20, 11], [0, -30, 12], [-8, -8, 10], [10, -6, 10], [-26, -4, 8], [26, -6, 8]];
    heads.forEach(([x, y, r], i) => mkaBloom(ctx, x, y, r, 6, cols[i % 5], i % 5 === 2 ? "#f6c21e" : mkaC(cols[i % 5], -0.4), rand));
    // the paper cone with a bow
    const paper = () => { ctx.beginPath(); ctx.moveTo(-30, -2); ctx.lineTo(30, -2); ctx.lineTo(6, 44); ctx.lineTo(-6, 44); ctx.closePath(); };
    paper(); ctx.fillStyle = mkaCyl(ctx, -30, 30, c[2], 1, 0.7); ctx.fill();
    mkaClip(ctx, paper, () => { ctx.strokeStyle = mkaC(c[2], -0.3, 0.4); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-8, -2); ctx.lineTo(2, 44); ctx.moveTo(10, -2); ctx.lineTo(4, 44); ctx.stroke(); });
    mkaLine(ctx, paper, c[2], 1.4);
    ctx.fillStyle = "#e8343a"; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 22); ctx.quadraticCurveTo(s * 14, 12, s * 12, 26); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(s * 8, 36); ctx.lineTo(s * 4, 36); ctx.closePath(); ctx.fill(); }
    mkaPaint(ctx, mkaCirc(ctx, 0, 22, 3.4, 3), "#e8343a", 0, 22, 3.4, { lw: 0.9 });
  } },
  potted: { c: ["#e8343a", "#4f9a35", "#c8642a"], draw(ctx, c, art, rand) {
    // a geranium in a clay pot
    for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.36, x = Math.cos(a) * 20, y = 4 + Math.sin(a) * 18;
      const p = mkaCirc(ctx, x, y, 10, 8, a);
      mkaPaint(ctx, p, mkaC(c[1], (rand() - 0.5) * 0.2), x, y, 10, { lw: 1, rim: 0.15 });
      ctx.strokeStyle = mkaC(c[1], -0.35, 0.5); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, 5, 0, MKA_TAU); ctx.stroke(); }
    for (const [x, y, r] of [[-14, -18, 10], [10, -24, 11], [0, -10, 9]]) {
      mkaStem(ctx, x * 0.5, 4, x * 0.7, y + 10, x, y, 1.4, c[1]);
      for (let k = 0; k < 9; k++) { const a = rand() * MKA_TAU, d = rand() * r * 0.7;
        mkaBloom(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d, 4, 5, mkaC(c[0], (rand() - 0.5) * 0.25), null, null); }
    }
    mkaPot(ctx, 12, 22, 28, c[2]);
  } },
  cactus: { c: ["#f27aa0", "#4f9a4a", "#c8642a"], draw(ctx, c) {
    const col = c[1];
    const arm = (s) => () => { ctx.beginPath(); ctx.moveTo(s * 8, 2); ctx.lineTo(s * 18, 2); ctx.quadraticCurveTo(s * 24, 2, s * 24, -4); ctx.lineTo(s * 24, -18); ctx.quadraticCurveTo(s * 24, -24, s * 19, -24); ctx.quadraticCurveTo(s * 14, -24, s * 14, -18); ctx.lineTo(s * 14, -6); ctx.lineTo(s * 8, -6); ctx.closePath(); };
    for (const s of [-1, 1]) { const a = arm(s); a(); ctx.fillStyle = mkaCyl(ctx, s < 0 ? -24 : 14, s < 0 ? -14 : 24, col); ctx.fill(); mkaLine(ctx, a, col, 1.3); }
    const body = mkaBox(ctx, -11, -38, 22, 60, 11);
    body(); ctx.fillStyle = mkaCyl(ctx, -11, 11, col); ctx.fill();
    mkaClip(ctx, body, () => { ctx.strokeStyle = mkaC(col, -0.35, 0.6); ctx.lineWidth = 1; for (const x of [-5, 0, 5]) { ctx.beginPath(); ctx.moveTo(x, -36); ctx.lineTo(x, 24); ctx.stroke(); } });
    mkaLine(ctx, body, col, 1.4);
    ctx.strokeStyle = "rgba(255,255,240,0.95)"; ctx.lineWidth = 0.8;
    for (const [x, y] of [[-8, -28], [8, -24], [-8, -12], [8, -8], [-8, 6], [8, 10], [0, -32], [-20, -14], [20, -10], [0, -18], [0, 0]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 2.5, y - 1.5); ctx.moveTo(x, y); ctx.lineTo(x + 2.5, y - 1.5); ctx.stroke(); }
    mkaBloom(ctx, 0, -38, 6, 6, c[0], "#f6c21e", null);
    mkaPot(ctx, 18, 20, 24, c[2]);
    mkaSoil(ctx, 18, 18);
  } },
  succulent: { c: ["#e88aa0", "#7ab8a0", "#c8642a"], draw(ctx, c) {
    for (let layer = 0; layer < 3; layer++) {
      const n = 8 - layer, r = 24 - layer * 7;
      for (let i = 0; i < n; i++) {
        const a = Math.PI + (i + 0.5) / n * Math.PI + layer * 0.2;
        ctx.save(); ctx.translate(0, 4 - layer * 3); ctx.rotate(a);
        const p = () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(r * 0.3, -r * 0.35, r * 0.8, -r * 0.3, r, 0); ctx.bezierCurveTo(r * 0.8, r * 0.3, r * 0.3, r * 0.35, 0, 0); ctx.closePath(); };
        p(); const g = ctx.createLinearGradient(0, 0, r, 0); g.addColorStop(0, mkaC(c[1], -0.2)); g.addColorStop(0.75, mkaC(c[1], 0.2 + layer * 0.08)); g.addColorStop(1, c[0]);
        ctx.fillStyle = g; ctx.fill(); mkaLine(ctx, p, c[1], 1);
        ctx.restore();
      }
    }
    mkaPot(ctx, 10, 24, 26, c[2]);
    ctx.fillStyle = mkaC(c[1], 0.3); mkEllipse(ctx, 0, 0, 4, 3); ctx.fill();
  } },
  herbpot: { c: ["#ffffff", "#3f9a3a", "#c8642a"], draw(ctx, c, art, rand) {
    // a pot of basil / mint
    const leaves = [];
    for (let i = 0; i < 22; i++) { const a = -Math.PI / 2 + (rand() - 0.5) * 2.6, d = 6 + rand() * 22; leaves.push([Math.cos(a) * d, 4 + Math.sin(a) * d * 1.1, a]); }
    leaves.sort((p, q) => p[1] - q[1]);
    for (const [x, y] of leaves) { mkaStem(ctx, 0, 6, x * 0.4, y * 0.5 + 4, x, y, 1.1, mkaC(c[1], -0.1)); }
    for (const [x, y, a] of leaves) {
      const col = mkaC(c[1], (rand() - 0.3) * 0.3);
      const p = mkaCirc(ctx, x, y, 7, 5, a + Math.PI / 2 + (rand() - 0.5));
      mkaPaint(ctx, p, col, x, y, 7, { lw: 1, rim: 0.12, hi: 0.4 });
      ctx.strokeStyle = mkaC(col, 0.35, 0.7); ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(x - Math.cos(a + 1.57) * 4, y - Math.sin(a + 1.57) * 3); ctx.lineTo(x + Math.cos(a + 1.57) * 4, y + Math.sin(a + 1.57) * 3); ctx.stroke();
    }
    mkaPot(ctx, 12, 22, 28, c[2]);
    ctx.fillStyle = "#f6f0e0"; mkRoundRect(ctx, -10, 20, 20, 10, 2); ctx.fill(); ctx.fillStyle = c[1]; mkRoundRect(ctx, -6, 23.5, 12, 2.4, 1.2); ctx.fill();
    void c[0];
  } },
  seedling: { c: ["#7ac84a", "#5aa83a", "#a8784a"], draw(ctx, c) {
    // a little paper pot with soil and a sprout
    mkaStem(ctx, 0, 8, -1, -4, 1, -16, 2.2, c[1]);
    mkaLeaf(ctx, 1, -16, 20, 8, -0.45, c[0], -2); mkaLeaf(ctx, 1, -16, 18, 7, Math.PI + 0.35, c[0], 2);
    mkaLeaf(ctx, 1, -14, 8, 3, -1.57, mkaC(c[0], 0.2), 0, false);
    const pot = () => { ctx.beginPath(); ctx.moveTo(-22, 6); ctx.lineTo(22, 6); ctx.lineTo(16, 40); ctx.lineTo(-16, 40); ctx.closePath(); };
    pot(); ctx.fillStyle = mkaCyl(ctx, -22, 22, c[2], 1, 0.8); ctx.fill();
    mkaClip(ctx, pot, () => { ctx.strokeStyle = mkaC(c[2], -0.3, 0.5); ctx.lineWidth = 1; for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(k * 5.5, 6); ctx.lineTo(k * 4, 40); ctx.stroke(); } });
    mkaLine(ctx, pot, c[2], 1.4);
    mkaSoil(ctx, 9, 21);
  } },
  bulb: { c: ["#c8a070", "#6fb83a", "#e8e0c8"], draw(ctx, c) {
    mkaLeaf(ctx, 0, -18, 26, 4, -1.4, c[1], 0, true); mkaLeaf(ctx, 0, -18, 22, 3.6, -1.85, mkaC(c[1], 0.15), 0, true);
    const p = () => { ctx.beginPath(); ctx.moveTo(0, -24); ctx.bezierCurveTo(6, -10, 30, -6, 28, 14); ctx.bezierCurveTo(26, 30, -26, 30, -28, 14); ctx.bezierCurveTo(-30, -6, -6, -10, 0, -24); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], -2, 6, 30, { hi: 0.3 });
    mkaClip(ctx, p, () => { ctx.strokeStyle = mkaC(c[0], -0.35, 0.5); ctx.lineWidth = 1.1; for (const k of [-2, -1, 0, 1, 2]) { ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(k * 8, -6, k * 10, 16, k * 4, 28); ctx.stroke(); }
      ctx.fillStyle = mkaC(c[2], 0, 0.6); mkEllipse(ctx, -10, 6, 7, 12, 0.2); ctx.fill(); });
    ctx.strokeStyle = c[2]; ctx.lineWidth = 1.1;
    for (let k = -5; k <= 5; k++) { ctx.beginPath(); ctx.moveTo(k * 2, 27); ctx.quadraticCurveTo(k * 3, 34, k * 4 + (k % 2) * 2, 40); ctx.stroke(); }
  } },
  wreath: { c: ["#d8102a", "#3f7a3a", "#c8a046"], draw(ctx, c, art, rand) {
    for (let i = 0; i < 34; i++) { const a = i / 34 * MKA_TAU, r = 28 + (i % 3) * 3;
      mkaLeaf(ctx, Math.cos(a) * r, Math.sin(a) * r * 0.95, 13, 4.5, a + 2 + (i % 2) * 0.6, mkaC(c[1], (i % 3 - 1) * 0.12), 0, true); }
    for (let i = 0; i < 9; i++) { const a = i / 9 * MKA_TAU + 0.3, r = 30; const x = Math.cos(a) * r, y = Math.sin(a) * r * 0.95;
      for (const [dx, dy] of [[0, 0], [3, 2], [-2, 3]]) { mkaPaint(ctx, mkaCirc(ctx, x + dx, y + dy, 2.6, 2.6), c[0], x + dx, y + dy, 2.6, { lw: 0.7, hi: 0.5, rim: 0 }); } }
    // a bow at the bottom
    for (const s of [-1, 1]) { const l = () => { ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(s * 18, 16, s * 22, 36, 0, 32); ctx.closePath(); }; mkaPaint(ctx, l, c[2], s * 10, 28, 10, { lw: 1 });
      const t = () => { ctx.beginPath(); ctx.moveTo(0, 32); ctx.lineTo(s * 10, 46); ctx.lineTo(s * 4, 46); ctx.closePath(); }; mkaPaint(ctx, t, c[2], s * 6, 40, 8, { lw: 1 }); }
    mkaPaint(ctx, mkaCirc(ctx, 0, 31, 4, 3.5), c[2], 0, 31, 4, { lw: 1 });
    void rand;
  } },
  dried: { c: ["#c88aa0", "#9aa07a", "#c8a46a"], draw(ctx, c, art, rand) {
    // a bunch of dried flowers, tied, hanging upside down
    const cols = [c[0], mkaMix(c[0], "#f2e2c0", 0.5), "#d8b060", "#a8688a"];
    for (let i = 0; i < 9; i++) {
      const a = Math.PI / 2 + (i - 4) * 0.13, len = 42 + rand() * 10, x1 = Math.cos(a) * len, y1 = -30 + Math.sin(a) * len;
      ctx.strokeStyle = mkaC(c[1], -0.15); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(x1 * 0.4, 0, x1, y1); ctx.stroke();
      for (let k = 0; k < 2; k++) mkaLeaf(ctx, x1 * 0.6, -30 + (y1 + 30) * 0.6, 7, 2, a + (k ? 0.6 : -0.6), c[1], 0, false);
      const col = cols[i % 4];
      for (let k = 0; k < 7; k++) { const px = x1 + (rand() - 0.5) * 8, py = y1 + (rand() - 0.5) * 7; ctx.fillStyle = mkaC(col, (rand() - 0.5) * 0.3); mkEllipse(ctx, px, py, 2.6, 2.2); ctx.fill(); }
    }
    // twine and a loop to hang it
    ctx.fillStyle = c[2]; mkRoundRect(ctx, -5, -32, 10, 7, 2); ctx.fill(); ctx.strokeStyle = mkaC(c[2], -0.4); ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = c[2]; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-2, -32); ctx.quadraticCurveTo(-6, -44, 0, -45); ctx.quadraticCurveTo(6, -44, 2, -32); ctx.stroke();
  } },
  lavender: { c: ["#8a6ad0", "#8aa87a", "#f6f0e0"], draw(ctx, c, art, rand) {
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI / 2 + (i - 4) * 0.12, len = 70 + rand() * 8, x1 = Math.cos(a) * len, y1 = 40 + Math.sin(a) * len;
      ctx.strokeStyle = c[1]; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(x1, y1); ctx.stroke();
      for (let k = 0; k < 9; k++) { const t = 0.68 + k * 0.04, x = x1 * t, y = 40 + (y1 - 40) * t;
        for (const s of [-1, 1]) { ctx.fillStyle = mkaC(c[0], (k % 2 ? 0.15 : -0.1) + (s > 0 ? -0.1 : 0.05)); mkEllipse(ctx, x + s * 2, y, 2.2, 1.8, a); ctx.fill(); } }
    }
    // a ribbon bow
    ctx.fillStyle = c[2]; mkRoundRect(ctx, -6, 18, 12, 6, 2); ctx.fill();
    for (const s of [-1, 1]) { const l = () => { ctx.beginPath(); ctx.moveTo(0, 21); ctx.bezierCurveTo(s * 14, 10, s * 16, 28, 0, 22); ctx.closePath(); }; mkaPaint(ctx, l, c[2], s * 8, 20, 8, { lw: 1 });
      ctx.strokeStyle = mkaC(c[2], -0.3); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 23); ctx.lineTo(s * 8, 36); ctx.stroke(); }
  } },
  blossom: { c: ["#fbe6ee", "#5a4030", "#7aaa4a"], draw(ctx, c, art, rand) {
    // an almond-blossom branch
    ctx.lineCap = "round";
    const br = (x0, y0, x1, y1, cx, cy, w) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.strokeStyle = mkaC(c[1], -0.4); ctx.lineWidth = w + 1.5; ctx.stroke(); ctx.strokeStyle = c[1]; ctx.lineWidth = w; ctx.stroke(); };
    br(-40, 36, 38, -34, -4, 10, 4.5); br(-10, 12, -30, -28, -24, -6, 2.6); br(14, -10, 36, 4, 28, -8, 2.2);
    const spots = [[-34, 28], [-22, 16], [-28, -22], [-16, -6], [0, 4], [6, -14], [20, -22], [34, -30], [26, -2], [36, 4], [-6, 14]];
    for (const [x, y] of spots) {
      for (let i = 0; i < 5; i++) {
        const a = i / 5 * MKA_TAU + rand();
        const p = mkaCirc(ctx, x + Math.cos(a) * 4.6, y + Math.sin(a) * 4.6, 4.4, 3.6, a);
        p(); ctx.fillStyle = mkaC(c[0], (rand() - 0.5) * 0.1); ctx.fill(); mkaLine(ctx, p, "#c88aa0", 0.7, 0.5);
      }
      ctx.fillStyle = "#e8507a"; mkEllipse(ctx, x, y, 2.2, 2.2); ctx.fill();
      ctx.fillStyle = "#f6d040"; for (let k = 0; k < 5; k++) { const a = k * 1.25; mkEllipse(ctx, x + Math.cos(a) * 2.6, y + Math.sin(a) * 2.6, 0.7, 0.7); ctx.fill(); }
    }
    mkaLeaf(ctx, 30, -6, 10, 3.5, 0.4, c[2], 0, false);
  } },
  palmfrond: { c: ["#5a9a3a", "#3f7a2f", "#c8b06a"], draw(ctx, c) {
    ctx.save(); ctx.rotate(0.35);
    // the central rib, then leaflets on both sides
    for (let i = 0; i < 16; i++) {
      const y = 40 - i * 5.4, len = 10 + Math.sin(i / 15 * Math.PI) * 14;
      for (const s of [-1, 1]) mkaLeaf(ctx, 0, y, len + 6, 2.4, (s < 0 ? Math.PI : 0) + s * -0.9, mkaC(c[0], s * 0.08 + (i % 2) * 0.05), s * 2, false);
    }
    mkaLeaf(ctx, 0, -44, 12, 2.6, -Math.PI / 2, c[0], 0, false);
    ctx.strokeStyle = mkaC(c[2], -0.3); ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(0, 48); ctx.lineTo(0, -44); ctx.stroke();
    ctx.strokeStyle = c[2]; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.restore();
    void c[1];
  } },
};
MK_ART.plant = mkaKind(MKA_PLANT, "flower");

// ---------- 12. Dead Sea mud, salt and beauty things (beauty) ----------
// Glossy black mud inside a path.
function mkaMud(ctx, path, col, x, y, r, rand) {
  mkaPaint(ctx, path, col, x, y, r, { hi: 0.25, lo: -0.5 });
  mkaClip(ctx, path, () => {
    ctx.strokeStyle = mkaC(col, 0.35, 0.55); ctx.lineWidth = 1.4;
    for (let i = 0; i < 6; i++) { const sx = x + (rand() - 0.6) * r * 1.4, sy = y + (rand() - 0.6) * r; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + 6, sy - 3, sx + 12 + rand() * 6, sy + rand() * 3); ctx.stroke(); }
  });
  mkaHi(ctx, x - r * 0.35, y - r * 0.35, r * 0.35, r * 0.14, -0.3, 0.75); mkaSpark(ctx, x - r * 0.45, y - r * 0.4, r * 0.06, 0.9);
}
// Little salt cubes (halite) heaped up.
function mkaSaltCubes(ctx, list, col) {
  for (const [x, y, s, rot] of list) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    const top = () => { ctx.beginPath(); ctx.moveTo(-s, -s * 0.3); ctx.lineTo(0, -s * 0.8); ctx.lineTo(s, -s * 0.3); ctx.lineTo(0, s * 0.2); ctx.closePath(); };
    const l = () => { ctx.beginPath(); ctx.moveTo(-s, -s * 0.3); ctx.lineTo(0, s * 0.2); ctx.lineTo(0, s * 1.1); ctx.lineTo(-s, s * 0.6); ctx.closePath(); };
    const r = () => { ctx.beginPath(); ctx.moveTo(s, -s * 0.3); ctx.lineTo(0, s * 0.2); ctx.lineTo(0, s * 1.1); ctx.lineTo(s, s * 0.6); ctx.closePath(); };
    l(); ctx.fillStyle = mkaC(col, -0.12); ctx.fill(); r(); ctx.fillStyle = mkaC(col, -0.28); ctx.fill(); top(); ctx.fillStyle = mkaC(col, 0.4); ctx.fill();
    ctx.strokeStyle = mkaC(col, -0.5, 0.55); ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(-s, -s * 0.3); ctx.lineTo(0, -s * 0.8); ctx.lineTo(s, -s * 0.3); ctx.lineTo(s, s * 0.6); ctx.lineTo(0, s * 1.1); ctx.lineTo(-s, s * 0.6); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.beginPath(); ctx.moveTo(-s * 0.8, -s * 0.3); ctx.lineTo(0, -s * 0.65); ctx.stroke();
    ctx.restore();
  }
}
// A sparkle star.
function mkaTwinkle(ctx, x, y, r) {
  ctx.fillStyle = "rgba(255,255,255,0.95)";
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
}
// A Dead Sea label: white with blue waves.
function mkaSeaLabel(ctx, x, y, w, h, blue) {
  const p = mkaBox(ctx, x, y, w, h, 2.5);
  p(); ctx.fillStyle = mkaCyl(ctx, x, x + w, "#fbfaf5", 1, 0.5); ctx.fill(); mkaLine(ctx, p, "#c8d0d8", 1, 0.5);
  mkaClip(ctx, p, () => {
    ctx.fillStyle = blue; ctx.beginPath(); ctx.moveTo(x, y + h * 0.62);
    for (let k = 0; k <= 6; k++) ctx.quadraticCurveTo(x + (k + 0.5) * w / 6, y + h * (k % 2 ? 0.5 : 0.74), x + (k + 1) * w / 6, y + h * 0.62);
    ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f2b51e"; mkEllipse(ctx, x + w * 0.75, y + h * 0.32, h * 0.14, h * 0.14); ctx.fill();
    ctx.fillStyle = mkaC(blue, -0.2); mkRoundRect(ctx, x + w * 0.15, y + h * 0.22, w * 0.4, h * 0.12, 1); ctx.fill();
  });
}
const MKA_BEAUTY = {
  mudjar: { c: ["#3a3430", "#2f8ac8", "#f6f2ea"], draw(ctx, c, art, rand) {
    // the lid leaning at the back
    ctx.save(); ctx.translate(22, -20); ctx.rotate(0.35);
    const lid = mkaCirc(ctx, 0, 0, 18, 7); lid(); ctx.fillStyle = mkaCyl(ctx, -18, 18, c[2]); ctx.fill(); mkaLine(ctx, lid, c[2], 1.2);
    ctx.fillStyle = mkaCyl(ctx, -18, 18, c[2]); mkRoundRect(ctx, -18, 0, 36, 6, 2); ctx.fill(); ctx.restore();
    const body = () => { ctx.beginPath(); ctx.moveTo(-28, -10); ctx.lineTo(-28, 30); ctx.ellipse(0, 30, 28, 9, 0, Math.PI, 0, true); ctx.lineTo(28, -10); ctx.closePath(); };
    body(); ctx.fillStyle = mkaCyl(ctx, -28, 28, c[2], 1, 0.6); ctx.fill(); mkaLine(ctx, body, "#b8c0c8", 1.5);
    mkaSeaLabel(ctx, -28, 4, 56, 22, c[1]);
    ctx.fillStyle = mkaC(c[2], -0.15); mkEllipse(ctx, 0, -10, 28, 9); ctx.fill(); mkaLine(ctx, mkaCirc(ctx, 0, -10, 28, 9), "#b8c0c8", 1.3);
    const mud = () => { ctx.beginPath(); ctx.moveTo(-24, -9); ctx.bezierCurveTo(-20, -22, -8, -16, 0, -22); ctx.bezierCurveTo(8, -26, 18, -16, 24, -9); ctx.ellipse(0, -9, 24, 7, 0, 0, Math.PI); ctx.closePath(); };
    mkaMud(ctx, mud, c[0], 0, -12, 24, rand);
  } },
  mudheap: { c: ["#3a3430", "#c8a06a"], draw(ctx, c, art, rand) {
    // a wooden plate with a glossy heap of mud
    ctx.fillStyle = mkaCyl(ctx, -44, 44, c[1]); mkEllipse(ctx, 0, 26, 44, 13); ctx.fill(); mkaLine(ctx, mkaCirc(ctx, 0, 26, 44, 13), c[1], 1.3);
    ctx.strokeStyle = mkaC(c[1], -0.25, 0.5); ctx.lineWidth = 0.8; for (const k of [30, 22, 14]) { mkEllipse(ctx, 0, 24, k, k * 0.28); ctx.stroke(); }
    const heap = () => { ctx.beginPath(); ctx.moveTo(-36, 22); ctx.bezierCurveTo(-38, 4, -26, -6, -14, -10); ctx.bezierCurveTo(-6, -26, 10, -28, 16, -14); ctx.bezierCurveTo(30, -12, 40, 6, 36, 22); ctx.quadraticCurveTo(0, 32, -36, 22); ctx.closePath(); };
    mkaMud(ctx, heap, c[0], -2, 4, 38, rand);
    // a little wooden spatula stuck in
    ctx.save(); ctx.translate(18, -16); ctx.rotate(0.6); ctx.fillStyle = mkaCyl(ctx, -3, 3, "#d8b07a"); mkRoundRect(ctx, -3, -26, 6, 30, 3); ctx.fill(); ctx.strokeStyle = "rgba(90,60,20,0.5)"; ctx.lineWidth = 0.8; ctx.stroke(); ctx.restore();
  } },
  saltjar: { c: ["#f6f8fa", "#2f8ac8", "#c8d4dc"], draw(ctx, c, art, rand) {
    mkaJarBody(ctx, -26, -22, 52, 62, 10, () => {
      ctx.fillStyle = "#e8eef2"; ctx.fillRect(-28, -14, 56, 56);
      const cubes = []; for (let i = 0; i < 40; i++) cubes.push([-24 + rand() * 48, -14 + rand() * 54, 2.4 + rand() * 2.4, (rand() - 0.5) * 1.2]);
      cubes.sort((a, b) => a[1] - b[1]); mkaSaltCubes(ctx, cubes, c[0]);
    });
    if (art.label !== false) mkaSeaLabel(ctx, -27, 6, 54, 22, c[1]);
    mkaLid(ctx, -24, -34, 48, 13, c[2]);
    mkaTwinkle(ctx, -14, -10, 4);
  } },
  saltcrystals: { c: ["#f2f4f6", "#c8dce8"], draw(ctx, c, art, rand) {
    const cubes = [];
    for (let i = 0; i < 18; i++) { const a = rand() * MKA_TAU, d = Math.sqrt(rand()); cubes.push([Math.cos(a) * 30 * d, 16 + Math.sin(a) * 14 * d - (1 - d) * 18, 5 + rand() * 6, (rand() - 0.5) * 0.8]); }
    cubes.sort((a, b) => a[1] - b[1]);
    mkaSaltCubes(ctx, cubes, c[0]);
    // one big crystal in front
    mkaSaltCubes(ctx, [[8, 18, 13, 0.15]], mkaMix(c[0], c[1], 0.3));
    mkaTwinkle(ctx, -14, -6, 5); mkaTwinkle(ctx, 16, 6, 3.5); mkaTwinkle(ctx, 26, -10, 2.5);
  } },
  soap: { c: ["#e8dcae", "#8aa05a"], draw(ctx, c, art, rand) {
    const top = () => { ctx.beginPath(); ctx.moveTo(-36, 2); ctx.bezierCurveTo(-36, -10, -24, -18, 0, -18); ctx.bezierCurveTo(24, -18, 36, -10, 36, 2); ctx.bezierCurveTo(36, 12, 24, 16, 0, 16); ctx.bezierCurveTo(-24, 16, -36, 12, -36, 2); ctx.closePath(); };
    ctx.fillStyle = mkaC(c[0], -0.25); ctx.save(); ctx.translate(0, 12); top(); ctx.fill(); ctx.restore();
    ctx.fillStyle = mkaC(c[0], -0.15); ctx.fillRect(-36, 2, 72, 12);
    mkaPaint(ctx, top, c[0], 0, -2, 36, { hi: 0.35, lo: -0.15 });
    // an olive-branch stamp pressed in
    ctx.strokeStyle = mkaC(c[0], -0.3, 0.8); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, -1, 22, 10, 0, 0, MKA_TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-12, 3); ctx.quadraticCurveTo(0, -2, 12, -5); ctx.stroke();
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(-8 + k * 6, -2 - k * 1.5 + (k % 2 ? -3 : 3), 3, 1.4, -0.3 + (k % 2 ? -0.5 : 0.5), 0, MKA_TAU); ctx.stroke(); }
    mkaHi(ctx, -16, -10, 12, 3, -0.15, 0.55);
    // bubbles
    for (const [x, y, r] of [[28, -20, 5], [36, -30, 3], [-30, -18, 3.5]]) { ctx.fillStyle = "rgba(220,240,255,0.35)"; mkEllipse(ctx, x, y, r, r); ctx.fill(); ctx.strokeStyle = "rgba(120,170,210,0.7)"; ctx.lineWidth = 0.9; ctx.stroke(); mkaSpark(ctx, x - r * 0.35, y - r * 0.35, r * 0.25); }
    void rand;
  } },
  soapstack: { c: ["#e8dcae", "#c8a0c8", "#a8d0b8"], draw(ctx, c) {
    const bar = (y, col, rot) => {
      ctx.save(); ctx.translate(0, y); ctx.rotate(rot);
      const b = mkaBlock(ctx, -30, -6, 50, 12, 18, mkaC(col, 0.1), col, mkaC(col, -0.15), 1.3);
      mkaClip(ctx, b.top, () => { ctx.strokeStyle = mkaC(col, -0.25, 0.6); ctx.lineWidth = 1; mkEllipse(ctx, 0, -10, 12, 3); ctx.stroke(); });
      ctx.restore();
    };
    bar(26, c[0], 0.03); bar(10, c[1], -0.05); bar(-6, c[2], 0.04);
    // twine around them
    ctx.strokeStyle = "#c8a46a"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(-6, 38); ctx.moveTo(-6, -12); ctx.lineTo(4, -18); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, -12); ctx.quadraticCurveTo(-16, -24, -10, -26); ctx.quadraticCurveTo(-4, -24, -6, -12); ctx.quadraticCurveTo(4, -26, 8, -22); ctx.quadraticCurveTo(8, -16, -6, -12); ctx.stroke();
  } },
  creamjar: { c: ["#f6f2ea", "#d8a640", "#fbf8f2"], draw(ctx, c) {
    // the gold lid lying behind
    ctx.save(); ctx.translate(16, -18); ctx.rotate(-0.25);
    const lid = mkaCirc(ctx, 0, 0, 22, 8); ctx.fillStyle = mkaCyl(ctx, -22, 22, c[1]); mkRoundRect(ctx, -22, 0, 44, 7, 2); ctx.fill();
    lid(); ctx.fillStyle = mkaVert(ctx, -8, 8, c[1], 0.45, -0.2); ctx.fill(); mkaLine(ctx, lid, c[1], 1.2); ctx.restore();
    const body = () => { ctx.beginPath(); ctx.moveTo(-30, -2); ctx.lineTo(-30, 26); ctx.ellipse(0, 26, 30, 10, 0, Math.PI, 0, true); ctx.lineTo(30, -2); ctx.closePath(); };
    body(); ctx.fillStyle = mkaCyl(ctx, -30, 30, c[0], 1, 0.6); ctx.fill(); mkaLine(ctx, body, "#c0c4c8", 1.5);
    ctx.strokeStyle = c[1]; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 20, 30, 10, 0, 0.1, Math.PI - 0.1); ctx.stroke();
    ctx.fillStyle = c[1]; mkRoundRect(ctx, -12, 6, 24, 3, 1.5); ctx.fill();
    ctx.fillStyle = mkaC(c[0], -0.1); mkEllipse(ctx, 0, -2, 30, 10); ctx.fill();
    // a swirl of cream
    ctx.fillStyle = c[2]; mkEllipse(ctx, 0, -2, 26, 8); ctx.fill();
    const sw = () => { ctx.beginPath(); ctx.moveTo(-14, -2); ctx.bezierCurveTo(-14, -12, 10, -14, 10, -6); ctx.bezierCurveTo(10, 0, -4, 0, -2, -6); ctx.quadraticCurveTo(0, -12, 4, -16); ctx.quadraticCurveTo(2, -8, 6, -6); ctx.bezierCurveTo(14, -4, 16, 2, 4, 3); ctx.bezierCurveTo(-8, 4, -14, 2, -14, -2); ctx.closePath(); };
    mkaPaint(ctx, sw, c[2], -2, -6, 16, { hi: 0.2, lo: -0.15, lw: 1 });
    mkaHi(ctx, -18, 4, 4, 9, 0.2, 0.6);
  } },
  tube: { c: ["#7ac0d8", "#f6f2ea", "#2f6aa3"], draw(ctx, c) {
    // standing on its cap
    const t = () => { ctx.beginPath(); ctx.moveTo(-24, -40); ctx.lineTo(24, -40); ctx.bezierCurveTo(22, -10, 14, 10, 12, 22); ctx.lineTo(-12, 22); ctx.bezierCurveTo(-14, 10, -22, -10, -24, -40); ctx.closePath(); };
    t(); ctx.fillStyle = mkaCyl(ctx, -24, 24, c[0], 1, 0.8); ctx.fill();
    mkaClip(ctx, t, () => { ctx.fillStyle = c[1]; ctx.beginPath(); ctx.moveTo(-30, -10); ctx.quadraticCurveTo(0, -18, 30, -10); ctx.lineTo(30, 4); ctx.quadraticCurveTo(0, -4, -30, 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = c[2]; mkRoundRect(ctx, -10, -11, 20, 3, 1.5); ctx.fill(); mkRoundRect(ctx, -6, -6, 12, 2, 1); ctx.fill(); });
    mkaLine(ctx, t, c[0], 1.4);
    ctx.fillStyle = mkaC(c[0], -0.15); ctx.fillRect(-25, -44, 50, 5); ctx.strokeStyle = mkaC(c[0], -0.5, 0.5); ctx.lineWidth = 0.8;
    for (let x = -23; x < 25; x += 3) { ctx.beginPath(); ctx.moveTo(x, -44); ctx.lineTo(x, -39); ctx.stroke(); }
    const cap = mkaBox(ctx, -14, 22, 28, 16, 3);
    cap(); ctx.fillStyle = mkaCyl(ctx, -14, 14, c[2]); ctx.fill(); mkaLine(ctx, cap, c[2], 1.2);
  } },
  oilbottle: { c: ["#b86a1a", "#c89a62", "#f6efe0"], draw(ctx, c) {
    const b = () => { ctx.beginPath(); ctx.moveTo(-6, -30); ctx.lineTo(6, -30); ctx.lineTo(6, -20); ctx.bezierCurveTo(30, -16, 30, 38, 0, 38); ctx.bezierCurveTo(-30, 38, -30, -16, -6, -20); ctx.closePath(); };
    mkaGlassy(ctx, b, mkaC(c[0], -0.1), -10, -28, 28, () => { ctx.fillStyle = "rgba(255,200,120,0.25)"; mkEllipse(ctx, 6, 16, 10, 12); ctx.fill(); });
    const cork = mkaBox(ctx, -6.5, -40, 13, 12, 2.5);
    cork(); ctx.fillStyle = mkaCyl(ctx, -6.5, 6.5, c[1]); ctx.fill(); mkaLine(ctx, cork, c[1], 1.1);
    // a little tag on a string
    ctx.strokeStyle = "#a08060"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(6, -24); ctx.quadraticCurveTo(18, -18, 20, -8); ctx.stroke();
    ctx.save(); ctx.translate(20, -4); ctx.rotate(0.3); const tag = mkaBox(ctx, -6, -4, 13, 18, 2); tag(); ctx.fillStyle = c[2]; ctx.fill(); mkaLine(ctx, tag, c[2], 0.9);
    ctx.fillStyle = mkaC(c[0], -0.2); mkRoundRect(ctx, -3, 3, 7, 1.6, 0.8); ctx.fill(); mkRoundRect(ctx, -3, 7, 5, 1.4, 0.7); ctx.fill(); ctx.restore();
  } },
  dropper: { c: ["#e8b84a", "#4a4a52", "#f6efe0"], draw(ctx, c) {
    const b = mkaBox(ctx, -16, -6, 32, 44, 6);
    mkaGlassy(ctx, b, c[0], 4, -16, 16, () => { ctx.fillStyle = "rgba(120,60,10,0.35)"; ctx.fillRect(-18, -8, 36, 50); });
    mkaLabel(ctx, -16, 12, 32, 18, c[2], c[1]);
    const neck = mkaBox(ctx, -9, -14, 18, 10, 2); neck(); ctx.fillStyle = mkaCyl(ctx, -9, 9, c[1]); ctx.fill(); mkaLine(ctx, neck, c[1], 1.1);
    const bulb = () => { ctx.beginPath(); ctx.moveTo(-7, -14); ctx.bezierCurveTo(-10, -26, -8, -40, 0, -40); ctx.bezierCurveTo(8, -40, 10, -26, 7, -14); ctx.closePath(); };
    mkaPaint(ctx, bulb, c[1], -2, -28, 12, { hi: 0.4 });
    mkaHi(ctx, -3, -32, 2, 5, 0.1, 0.6);
    // a drop
    ctx.fillStyle = c[0]; ctx.beginPath(); ctx.moveTo(26, -8); ctx.quadraticCurveTo(31, 0, 29, 3); ctx.arc(26, 2, 3, 0.3, Math.PI - 0.3); ctx.quadraticCurveTo(21, 0, 26, -8); ctx.fill(); mkaSpark(ctx, 25, 0, 0.9);
  } },
  perfume: { c: ["#f28ab0", "#d8a640", "#f6f2ea"], draw(ctx, c) {
    // a faceted bottle with a gold atomizer and a tassel
    const b = () => { ctx.beginPath(); ctx.moveTo(-16, -12); ctx.lineTo(16, -12); ctx.lineTo(28, 4); ctx.lineTo(24, 34); ctx.lineTo(-24, 34); ctx.lineTo(-28, 4); ctx.closePath(); };
    mkaGlassy(ctx, b, c[0], -4, -28, 28, () => {
      ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.beginPath(); ctx.moveTo(-28, 4); ctx.lineTo(-16, -12); ctx.lineTo(-8, 4); ctx.lineTo(-12, 34); ctx.lineTo(-24, 34); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.beginPath(); ctx.moveTo(28, 4); ctx.lineTo(16, -12); ctx.lineTo(10, 4); ctx.lineTo(14, 34); ctx.lineTo(24, 34); ctx.closePath(); ctx.fill();
    });
    ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-8, 4); ctx.lineTo(10, 4); ctx.stroke();
    const neck = mkaBox(ctx, -6, -20, 12, 9, 2); neck(); ctx.fillStyle = mkaCyl(ctx, -6, 6, c[1]); ctx.fill(); mkaLine(ctx, neck, c[1], 1);
    ctx.fillStyle = mkaCyl(ctx, -3, 3, c[1]); ctx.fillRect(-2.5, -26, 5, 7);
    ctx.strokeStyle = c[1]; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -24); ctx.bezierCurveTo(14, -34, 22, -30, 24, -24); ctx.stroke();
    mkaPaint(ctx, mkaCirc(ctx, 26, -20, 7, 8), c[0], 26, -20, 8, { lw: 1, hi: 0.4 });
    ctx.strokeStyle = c[1]; ctx.lineWidth = 1; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(26, -12); ctx.lineTo(26 + k * 1.4, -2); ctx.stroke(); }
    mkaTwinkle(ctx, -12, 0, 4);
  } },
  bathsalt: { c: ["#f2a8c8", "#b8a0e8", "#a8e0d0"], draw(ctx, c, art, rand) {
    const b = () => { ctx.beginPath(); ctx.moveTo(-10, -26); ctx.lineTo(10, -26); ctx.lineTo(10, -18); ctx.bezierCurveTo(26, -14, 26, -6, 26, 6); ctx.lineTo(26, 34); ctx.quadraticCurveTo(26, 40, 20, 40); ctx.lineTo(-20, 40); ctx.quadraticCurveTo(-26, 40, -26, 34); ctx.lineTo(-26, 6); ctx.bezierCurveTo(-26, -6, -26, -14, -10, -18); ctx.closePath(); };
    mkaGlassy(ctx, b, null, 0, -26, 26, () => {
      const layers = [[-12, "#ffffff"], [-4, c[2]], [8, c[1]], [22, c[0]]];
      for (const [y, col] of layers) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-28, y); for (let k = 0; k <= 8; k++) ctx.lineTo(-28 + k * 7, y + (rand() - 0.5) * 4); ctx.lineTo(28, 44); ctx.lineTo(-28, 44); ctx.closePath(); ctx.fill();
        const pts = []; for (let i = 0; i < 30; i++) pts.push([-26 + rand() * 52, y + rand() * 12, 1.2, 0.9, rand() * 3]); mkaDots(ctx, pts, mkaC(col, 0.4)); }
    });
    const cork = mkaBox(ctx, -11, -36, 22, 12, 3); cork(); ctx.fillStyle = mkaCyl(ctx, -11, 11, "#c89a62"); ctx.fill(); mkaLine(ctx, cork, "#c89a62", 1.1);
    ctx.fillStyle = mkaC("#c89a62", -0.2); for (let i = 0; i < 8; i++) { mkEllipse(ctx, -8 + rand() * 16, -34 + rand() * 8, 0.7, 0.7); ctx.fill(); }
    ctx.strokeStyle = "#e86a9a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-11, -20); ctx.lineTo(11, -20); ctx.stroke();
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -20); ctx.quadraticCurveTo(s * 10, -28, s * 8, -16); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(s * 6, -8); ctx.stroke(); }
  } },
  candle: { c: ["#f6ead6", "#f2a81e"], draw(ctx, c) {
    // the glow
    const g = ctx.createRadialGradient(0, -34, 2, 0, -34, 30); g.addColorStop(0, "rgba(255,220,120,0.55)"); g.addColorStop(1, "rgba(255,220,120,0)");
    ctx.fillStyle = g; ctx.fillRect(-32, -64, 64, 60);
    const body = () => { ctx.beginPath(); ctx.moveTo(-20, -16); ctx.lineTo(-20, 32); ctx.ellipse(0, 32, 20, 6, 0, Math.PI, 0, true); ctx.lineTo(20, -16); ctx.closePath(); };
    body(); ctx.fillStyle = mkaCyl(ctx, -20, 20, c[0], 1, 0.7); ctx.fill(); mkaLine(ctx, body, c[0], 1.4);
    // wax drips
    ctx.fillStyle = mkaC(c[0], 0.3);
    ctx.beginPath(); ctx.moveTo(-20, -16); for (const [x, d] of [[-16, 10], [-10, 4], [-4, 14], [4, 6], [10, 12], [16, 4], [20, 0]]) { ctx.quadraticCurveTo(x - 2, -16 + d + 3, x, -16 + d); ctx.lineTo(x, -14); } ctx.lineTo(20, -18); ctx.lineTo(-20, -18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mkaVert(ctx, -22, -10, c[0], 0.2, -0.15); mkEllipse(ctx, 0, -16, 20, 6); ctx.fill(); mkaLine(ctx, mkaCirc(ctx, 0, -16, 20, 6), c[0], 1.1);
    ctx.fillStyle = mkaC(c[0], -0.15); mkEllipse(ctx, 0, -15, 9, 2.4); ctx.fill();
    ctx.strokeStyle = "#2a2018"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -15); ctx.quadraticCurveTo(1, -19, 0, -22); ctx.stroke();
    // the flame
    const fl = () => { ctx.beginPath(); ctx.moveTo(0, -42); ctx.bezierCurveTo(6, -32, 7, -24, 0, -20); ctx.bezierCurveTo(-7, -24, -6, -32, 0, -42); ctx.closePath(); };
    fl(); const fg = ctx.createLinearGradient(0, -42, 0, -20); fg.addColorStop(0, "#fff6c0"); fg.addColorStop(0.5, c[1]); fg.addColorStop(1, "#e8501a"); ctx.fillStyle = fg; ctx.fill();
    ctx.fillStyle = "rgba(255,255,240,0.9)"; mkEllipse(ctx, 0, -27, 2, 4.5); ctx.fill();
    ctx.fillStyle = "rgba(80,140,255,0.6)"; mkEllipse(ctx, 0, -21.5, 2.4, 1.4); ctx.fill();
  } },
  incense: { c: ["#8a4a24", "#c8a06a", "#5a3a8a"], draw(ctx, c) {
    // a wooden holder with sticks and curling smoke
    for (const [x, rot] of [[-6, -0.35], [6, -0.12]]) {
      ctx.save(); ctx.translate(x, 22); ctx.rotate(rot);
      ctx.fillStyle = c[1]; ctx.fillRect(-0.8, -10, 1.6, 10);
      ctx.fillStyle = mkaCyl(ctx, -2, 2, c[0]); mkRoundRect(ctx, -2, -50, 4, 42, 2); ctx.fill();
      ctx.fillStyle = "#e8501a"; mkEllipse(ctx, 0, -50, 2, 1.6); ctx.fill(); ctx.fillStyle = "#b8b0a8"; ctx.fillRect(-2, -52, 4, 2);
      ctx.restore();
    }
    ctx.lineCap = "round";
    for (const [x0, y0, s] of [[-22, -24, 1], [-5, -26, -1]]) {
      ctx.strokeStyle = "rgba(170,170,190,0.55)"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + s * 8, y0 - 6, x0 - s * 6, y0 - 12, x0 + s * 2, y0 - 18); ctx.bezierCurveTo(x0 + s * 10, y0 - 24, x0 - s * 2, y0 - 30, x0 + s * 6, y0 - 36); ctx.stroke();
    }
    const holder = () => { ctx.beginPath(); ctx.moveTo(-42, 18); ctx.quadraticCurveTo(0, 30, 42, 18); ctx.quadraticCurveTo(36, 32, 0, 34); ctx.quadraticCurveTo(-36, 32, -42, 18); ctx.closePath(); };
    mkaPaint(ctx, holder, c[1], 0, 26, 40, { hi: 0.3 });
    ctx.strokeStyle = mkaC(c[1], -0.3, 0.6); ctx.lineWidth = 0.8; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(-34, 24 + k); ctx.quadraticCurveTo(0, 32 + k, 34, 24 + k); ctx.stroke(); }
    ctx.fillStyle = "#b8b0a8"; for (const x of [-18, 22, 28]) { mkEllipse(ctx, x, 23, 2.4, 1); ctx.fill(); }
    void c[2];
  } },
  lipstick: { c: ["#c8203a", "#d8a640", "#2a2a30"], draw(ctx, c) {
    ctx.save(); ctx.rotate(0.15);
    const base = mkaBox(ctx, -14, 4, 28, 36, 3); base(); ctx.fillStyle = mkaCyl(ctx, -14, 14, c[2], 1, 1.3); ctx.fill(); mkaLine(ctx, base, c[2], 1.3);
    const ring = mkaBox(ctx, -12, -8, 24, 13, 2); ring(); ctx.fillStyle = mkaCyl(ctx, -12, 12, c[1], 1, 1.2); ctx.fill(); mkaLine(ctx, ring, c[1], 1.1);
    const bullet = () => { ctx.beginPath(); ctx.moveTo(-9, -8); ctx.lineTo(-9, -26); ctx.lineTo(9, -40); ctx.lineTo(9, -8); ctx.closePath(); };
    bullet(); ctx.fillStyle = mkaCyl(ctx, -9, 9, c[0], 1, 1); ctx.fill(); mkaLine(ctx, bullet, c[0], 1.2);
    ctx.fillStyle = mkaC(c[0], 0.3); ctx.beginPath(); ctx.moveTo(-9, -26); ctx.lineTo(9, -40); ctx.lineTo(6, -38); ctx.lineTo(-9, -23); ctx.closePath(); ctx.fill();
    ctx.restore();
    // the cap lying beside
    ctx.save(); ctx.translate(28, 26); ctx.rotate(-1.35);
    const cap = mkaBox(ctx, -12, -8, 30, 16, 3); cap(); ctx.fillStyle = mkaVert(ctx, -8, 8, c[2], 0.3, -0.3); ctx.fill(); mkaLine(ctx, cap, c[2], 1.2);
    ctx.fillStyle = c[1]; ctx.fillRect(-12, -8, 3, 16);
    ctx.restore();
  } },
  sachet: { c: ["#c8b0e0", "#8a6ad0", "#ffffff"], draw(ctx, c, art, rand) {
    const bag = () => { ctx.beginPath(); ctx.moveTo(-14, -12); ctx.bezierCurveTo(-32, -8, -34, 30, -24, 38); ctx.quadraticCurveTo(0, 44, 24, 38); ctx.bezierCurveTo(34, 30, 32, -8, 14, -12); ctx.closePath(); };
    mkaPaint(ctx, bag, c[0], 0, 14, 32, { hi: 0.3 });
    mkaClip(ctx, bag, () => { ctx.fillStyle = mkaC(c[1], 0, 0.35); for (let i = 0; i < 14; i++) { const x = -22 + rand() * 44, y = -4 + rand() * 40; for (let k = 0; k < 5; k++) { mkEllipse(ctx, x + Math.cos(k * 1.26) * 2, y + Math.sin(k * 1.26) * 2, 1.3, 1.3); ctx.fill(); } }
      ctx.strokeStyle = mkaC(c[0], -0.3, 0.5); ctx.lineWidth = 1; for (const k of [-10, 0, 10]) { ctx.beginPath(); ctx.moveTo(k, -8); ctx.quadraticCurveTo(k * 1.6, 14, k * 1.2, 38); ctx.stroke(); } });
    // the gathered top (frill)
    const top = () => { ctx.beginPath(); ctx.moveTo(-14, -12); for (let k = 0; k <= 6; k++) ctx.lineTo(-18 + k * 6, k % 2 ? -32 : -26); ctx.lineTo(14, -12); ctx.closePath(); };
    mkaPaint(ctx, top, c[0], 0, -20, 16, { hi: 0.3, lw: 1.1 });
    ctx.fillStyle = c[1]; mkRoundRect(ctx, -16, -16, 32, 5, 2.5); ctx.fill();
    for (const s of [-1, 1]) { const l = () => { ctx.beginPath(); ctx.moveTo(0, -14); ctx.bezierCurveTo(s * 14, -24, s * 18, -8, 0, -13); ctx.closePath(); }; mkaPaint(ctx, l, c[1], s * 8, -15, 9, { lw: 1 });
      ctx.strokeStyle = c[1]; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(s * 8, 2); ctx.stroke(); }
    // a lavender sprig tucked in
    ctx.strokeStyle = "#7a9a6a"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(8, -14); ctx.lineTo(18, -40); ctx.stroke();
    for (let k = 0; k < 6; k++) { ctx.fillStyle = mkaC(c[1], k % 2 ? 0.1 : -0.1); mkEllipse(ctx, 16 + k * 0.4 + (k % 2 ? 1.5 : -1.5), -30 - k * 2, 1.8, 1.5); ctx.fill(); }
    void c[2];
  } },
  loofah: { c: ["#e2cc96", "#c8a46a"], draw(ctx, c, art, rand) {
    ctx.save(); ctx.rotate(-0.4);
    const p = () => { ctx.beginPath(); ctx.moveTo(-36, -12); ctx.bezierCurveTo(-20, -18, 20, -18, 36, -12); ctx.quadraticCurveTo(42, 0, 36, 12); ctx.bezierCurveTo(20, 18, -20, 18, -36, 12); ctx.quadraticCurveTo(-42, 0, -36, -12); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], 0, 0, 38, { hi: 0.25 });
    mkaClip(ctx, p, () => {
      ctx.strokeStyle = mkaC(c[1], -0.15, 0.85); ctx.lineWidth = 1.1;
      for (let i = 0; i < 70; i++) { const x = -40 + rand() * 80, y = -16 + rand() * 32; ctx.beginPath(); ctx.ellipse(x, y, 2.5 + rand() * 2, 1.5 + rand(), rand() * 3, 0, MKA_TAU); ctx.stroke(); }
      ctx.fillStyle = "rgba(90,60,20,0.2)"; ctx.fillRect(-40, 6, 80, 12);
    });
    mkaLine(ctx, p, c[1], 1.4);
    ctx.restore();
    ctx.strokeStyle = "#e8e0d0"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-32, 12); ctx.bezierCurveTo(-46, 0, -44, -24, -30, -22); ctx.bezierCurveTo(-22, -20, -24, -6, -32, 6); ctx.stroke();
  } },
};
MK_ART.beauty = mkaKind(MKA_BEAUTY, "soap");

// ---------- 13. Wood (wood) ---- wood: pine|oak|carob|almond|olive|walnut|cedar|birch|mahogany ----------
function mkaWood(art, def) { return MK_WOOD_COLORS[art && art.wood] || MK_WOOD_COLORS[def] || MK_WOOD_COLORS.pine; }
// The cut end of a log: rings, a crack, a dark heart.
function mkaRings(ctx, x, y, rx, ry, W, rand, olive) {
  const p = mkaCirc(ctx, x, y, rx, ry);
  p(); const g = ctx.createRadialGradient(x - rx * 0.3, y - ry * 0.3, 1, x, y, Math.max(rx, ry)); g.addColorStop(0, W.light); g.addColorStop(1, W.base); ctx.fillStyle = g; ctx.fill();
  mkaClip(ctx, p, () => {
    ctx.strokeStyle = mkaC(W.grain, 0, olive ? 0.75 : 0.55); ctx.lineWidth = olive ? 1.1 : 0.8;
    const cx = x + (rand() - 0.5) * rx * 0.2, cy = y + (rand() - 0.5) * ry * 0.2;
    for (let k = 1; k <= 6; k++) {
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) { const a = i / 24 * MKA_TAU, w = 1 + (olive ? Math.sin(a * 3 + k) * 0.18 : Math.sin(a * 2 + k) * 0.05);
        const px = cx + Math.cos(a) * rx * k / 6.6 * w, py = cy + Math.sin(a) * ry * k / 6.6 * w; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.closePath(); ctx.stroke();
    }
    ctx.fillStyle = W.dark; mkEllipse(ctx, cx, cy, rx * 0.08, ry * 0.08); ctx.fill();
    ctx.strokeStyle = mkaC(W.dark, -0.2, 0.7); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + rx * 0.55, cy - ry * 0.25); ctx.lineTo(cx + rx * 0.7, cy - ry * 0.2); ctx.stroke();
  });
  ctx.strokeStyle = mkaC(W.bark, -0.2); ctx.lineWidth = Math.max(1.6, rx * 0.12); p(); ctx.stroke();
  ctx.strokeStyle = mkaC(W.bark, -0.6, 0.6); ctx.lineWidth = 0.8; mkEllipse(ctx, x, y, rx + rx * 0.06, ry + ry * 0.06); ctx.stroke();
}
// Bark texture on a log's side (lines running along it). isBirch: white with dark marks.
function mkaBarkTex(ctx, path, W, x0, y0, w, h, rand, isBirch, vertical) {
  mkaClip(ctx, path, () => {
    if (isBirch) {
      ctx.fillStyle = "#2a2622";
      for (let i = 0; i < 14; i++) { const x = x0 + rand() * w, y = y0 + rand() * h; if (vertical) { mkEllipse(ctx, x, y, 3 + rand() * 4, 0.9, 0); } else { mkEllipse(ctx, x, y, 0.9, 2 + rand() * 4, 0); } ctx.fill(); }
      return;
    }
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 18; i++) {
      ctx.strokeStyle = i % 3 ? mkaC(W.bark, -0.45, 0.7) : mkaC(W.bark, 0.3, 0.5);
      ctx.beginPath();
      if (vertical) { const x = x0 + rand() * w; ctx.moveTo(x, y0); ctx.bezierCurveTo(x + (rand() - 0.5) * 6, y0 + h * 0.3, x + (rand() - 0.5) * 6, y0 + h * 0.7, x + (rand() - 0.5) * 4, y0 + h); }
      else { const y = y0 + rand() * h; ctx.moveTo(x0, y); ctx.bezierCurveTo(x0 + w * 0.3, y + (rand() - 0.5) * 5, x0 + w * 0.7, y + (rand() - 0.5) * 5, x0 + w, y + (rand() - 0.5) * 3); }
      ctx.stroke();
    }
  });
}
// A log lying, its cut end at the left (x0) and the far end at x1, radius r.
function mkaLog(ctx, x0, x1, y, r, W, rand, isBirch, isOlive) {
  const ex = r * 0.5;
  const side = () => { ctx.beginPath(); ctx.moveTo(x0, y - r); ctx.lineTo(x1, y - r); ctx.ellipse(x1, y, ex, r, 0, -Math.PI / 2, Math.PI / 2); ctx.lineTo(x0, y + r); ctx.closePath(); };
  side(); const g = ctx.createLinearGradient(0, y - r, 0, y + r);
  g.addColorStop(0, mkaC(W.bark, 0.25)); g.addColorStop(0.35, W.bark); g.addColorStop(1, mkaC(W.bark, -0.45));
  ctx.fillStyle = g; ctx.fill();
  mkaBarkTex(ctx, side, W, x0, y - r, x1 - x0 + ex, r * 2, rand, isBirch, false);
  mkaLine(ctx, side, W.bark, 1.5);
  mkaRings(ctx, x0, y, ex, r, W, rand, isOlive);
}
const MKA_WOOD = {
  log: { c: [], draw(ctx, c, art, rand) {
    const W = mkaWood(art, "pine");
    mkaLog(ctx, -24, 34, 4, 22, W, rand, art.wood === "birch", art.wood === "olive");
    // a small twig stub and a few leaves of moss
    ctx.fillStyle = mkaC(W.bark, -0.1); mkEllipse(ctx, 12, -18, 4, 2.4); ctx.fill(); ctx.strokeStyle = mkaC(W.bark, -0.5); ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = mkaC(W.light, 0.1); mkEllipse(ctx, 12, -18.4, 2.4, 1.3); ctx.fill();
  } },
  logs: { c: [], draw(ctx, c, art, rand) {
    const W = mkaWood(art, "oak"), birch = art.wood === "birch", olive = art.wood === "olive";
    // a little pile: three at the bottom, two, then one. First every log's side (going back), then the cut ends.
    const spots = [[0, -18, 13], [-13, 4, 13], [13, 4, 13], [-26, 26, 13], [0, 27, 13.5], [26, 26, 13]];
    for (const [x, y, r] of spots) {
      const side = () => { ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + 9, y - r - 4); ctx.ellipse(x + 9, y - 4, r * 0.45, r, 0, -Math.PI / 2, Math.PI / 2); ctx.lineTo(x, y + r); ctx.closePath(); };
      side(); ctx.fillStyle = mkaVert(ctx, y - r - 4, y + r, W.bark, 0.15, -0.4); ctx.fill();
      mkaBarkTex(ctx, side, W, x, y - r - 6, 18, r * 2 + 6, rand, birch, false);
      mkaLine(ctx, side, W.bark, 1.2);
    }
    for (const [x, y, r] of spots) {
      ctx.fillStyle = mkaC(W.bark, -0.1); mkEllipse(ctx, x, y, r * 1.06, r * 1.06); ctx.fill();
      mkaRings(ctx, x, y, r * 0.9, r * 0.9, W, rand, olive);
    }
  } },
  plank: { c: [], draw(ctx, c, art, rand) {
    const W = mkaWood(art, "pine");
    ctx.save(); ctx.rotate(-0.42);
    const b = mkaBlock(ctx, -44, -4, 88, 6, 22, W.light, W.base, W.dark, 1.4);
    mkaClip(ctx, b.top, () => {
      ctx.strokeStyle = mkaC(W.grain, 0, 0.7); ctx.lineWidth = 0.9;
      for (let k = 0; k < 7; k++) { const yy = -14 + k * 1.6; ctx.beginPath(); ctx.moveTo(-50, yy); ctx.bezierCurveTo(-20, yy + (rand() - 0.5) * 4, 10, yy + (rand() - 0.5) * 4, 50, yy); ctx.stroke(); }
      // a knot
      ctx.fillStyle = mkaC(W.grain, -0.1); mkEllipse(ctx, 6, -10, 3, 1.6); ctx.fill(); ctx.strokeStyle = mkaC(W.grain, 0, 0.7); mkEllipse(ctx, 6, -10, 5.5, 3); ctx.stroke();
    });
    ctx.restore();
  } },
  planks: { c: [], draw(ctx, c, art, rand) {
    const W = mkaWood(art, "pine");
    for (let i = 0; i < 4; i++) {
      const y = 26 - i * 9, dx = (i % 2 ? 4 : -4);
      const b = mkaBlock(ctx, -38 + dx, y, 62, 8, 30, W.light, W.base, W.dark, 1.3);
      mkaClip(ctx, b.top, () => { ctx.strokeStyle = mkaC(W.grain, 0, 0.65); ctx.lineWidth = 0.8;
        for (let k = 0; k < 5; k++) { const yy = y - 2 - k * 2.6; ctx.beginPath(); ctx.moveTo(-50, yy + 6); ctx.bezierCurveTo(-10, yy + (rand() - 0.5) * 3, 20, yy - 8 + (rand() - 0.5) * 3, 50, yy - 10); ctx.stroke(); } });
      mkaClip(ctx, b.front, () => { ctx.strokeStyle = mkaC(W.grain, 0, 0.5); ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(-40, y + 4); ctx.lineTo(40, y + 4); ctx.stroke();
        for (const ex of [-38 + dx]) { ctx.fillStyle = W.light; ctx.fillRect(ex, y, 3, 8); } });
    }
  } },
  branch: { c: [], draw(ctx, c, art, rand) {
    const W = mkaWood(art, "oak");
    const leafCol = { olive: "#8a9a6a", pine: "#3f6a3a", cedar: "#3f6a3a", birch: "#8ab84a", almond: "#6fa84a", carob: "#3f7a2f" }[art.wood] || "#5a8a3a";
    const seg = (x0, y0, x1, y1, w) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + (rand() - 0.5) * 8, (y0 + y1) / 2 + (rand() - 0.5) * 6, x1, y1);
      ctx.strokeStyle = mkaC(W.bark, -0.5); ctx.lineWidth = w + 2; ctx.stroke(); ctx.strokeStyle = W.bark; ctx.lineWidth = w; ctx.stroke();
      ctx.strokeStyle = mkaC(W.bark, 0.3, 0.7); ctx.lineWidth = w * 0.3; ctx.stroke(); };
    seg(-42, 30, 40, -24, 7);
    seg(-14, 12, -26, -20, 4); seg(10, -4, 24, 16, 3.6); seg(-26, -20, -36, -30, 2); seg(-26, -20, -16, -36, 2); seg(24, 16, 36, 20, 1.8);
    ctx.fillStyle = mkaC(W.light, 0.1); mkEllipse(ctx, -42, 30, 2.8, 3.4, 0.5); ctx.fill(); ctx.strokeStyle = W.dark; ctx.lineWidth = 0.8; ctx.stroke();
    for (const [x, y, a] of [[40, -24, -0.6], [-36, -30, -2.2], [-16, -36, -1.2], [36, 20, 0.4], [30, -18, 0.6], [-30, -24, -2.8]]) mkaLeaf(ctx, x, y, 12, 3.6, a, leafCol, 0, true);
  } },
  bundle: { c: [], draw(ctx, c, art, rand) {
    const W = mkaWood(art, "oak");
    // a bundle of firewood sticks lying, tied with rope in two places
    ctx.save(); ctx.rotate(-0.3);
    const sticks = [];
    for (let i = 0; i < 11; i++) sticks.push([-40 + rand() * 6, 40 - rand() * 6, -14 + i * 2.8 + (rand() - 0.5) * 2, 2.6 + rand() * 1.6]);
    sticks.sort((p, q) => p[2] - q[2]);
    for (const [x0, x1, y, w] of sticks) {
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo(0, y + (rand() - 0.5) * 3, x1, y + (rand() - 0.5) * 2);
      ctx.strokeStyle = mkaC(W.bark, -0.5); ctx.lineWidth = w * 2 + 1.4; ctx.stroke();
      ctx.strokeStyle = mkaC(W.bark, (rand() - 0.5) * 0.3); ctx.lineWidth = w * 2; ctx.stroke();
      ctx.strokeStyle = mkaC(W.bark, 0.35, 0.6); ctx.lineWidth = w * 0.6; ctx.beginPath(); ctx.moveTo(x0 + 2, y - w * 0.5); ctx.lineTo(x1 - 2, y - w * 0.5); ctx.stroke();
      ctx.fillStyle = W.light; mkEllipse(ctx, x0, y, w * 0.55, w * 0.85); ctx.fill(); ctx.fillStyle = W.grain; mkEllipse(ctx, x0, y, w * 0.15, w * 0.2); ctx.fill();
    }
    for (const rx of [-16, 18]) {
      ctx.strokeStyle = "#7a5a2a"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(rx - 1, -20); ctx.quadraticCurveTo(rx + 3, 0, rx + 1, 20); ctx.stroke();
      ctx.strokeStyle = "#d8b878"; ctx.lineWidth = 3.4; ctx.stroke();
      ctx.strokeStyle = "#8a6a3a"; ctx.lineWidth = 0.8; for (let k = 0; k < 9; k++) { const y = -18 + k * 4.4; ctx.beginPath(); ctx.moveTo(rx - 1, y); ctx.lineTo(rx + 2.5, y + 2.4); ctx.stroke(); }
    }
    ctx.restore();
  } },
  pinecone: { c: ["#9a6038", "#6a3a1e"], draw(ctx, c, art, rand) {
    const col = art.c && art.c[0] ? c[0] : "#9a6038";
    mkaStem(ctx, 0, -32, 1, -38, 4, -42, 2.6, "#6a4a2a");
    // scales in rows, small at the top, bigger in the middle
    for (let row = 0; row < 9; row++) {
      const y = -30 + row * 8, wid = 22 * Math.sin(Math.min(Math.PI, (row + 1) / 10 * Math.PI)) + 4, n = 3 + Math.round(wid / 6);
      for (let i = 0; i < n; i++) {
        const t = n === 1 ? 0 : i / (n - 1) - 0.5, x = t * wid * 1.7 + (row % 2) * 2, sw = 7 + wid * 0.12;
        const p = () => { ctx.beginPath(); ctx.moveTo(x - sw * 0.6, y - 2); ctx.quadraticCurveTo(x - sw * 0.6, y + 6, x, y + 8); ctx.quadraticCurveTo(x + sw * 0.6, y + 6, x + sw * 0.6, y - 2); ctx.closePath(); };
        const sc = mkaC(col, (rand() - 0.5) * 0.15 - Math.abs(t) * 0.3);
        p(); ctx.fillStyle = mkaVert(ctx, y - 2, y + 8, sc, -0.25, 0.25); ctx.fill(); mkaLine(ctx, p, sc, 1);
        ctx.fillStyle = mkaC(sc, 0.35, 0.7); mkEllipse(ctx, x, y + 5.5, sw * 0.28, 1.4); ctx.fill();
      }
    }
    mkaHi(ctx, -10, -6, 4, 14, 0.15, 0.3);
  } },
  acorn: { c: ["#b9803a", "#7a5a32", "#6a8a3a"], draw(ctx, c) {
    mkaLeaf(ctx, -4, -14, 36, 10, -0.7, c[2], -3);
    const one = (x, y, k, rot) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
      const nut = () => { ctx.beginPath(); ctx.moveTo(-13, -4); ctx.bezierCurveTo(-14, 14, -4, 24, 0, 26); ctx.bezierCurveTo(4, 24, 14, 14, 13, -4); ctx.closePath(); };
      mkaPaint(ctx, nut, c[0], -2, 8, 16, { hi: 0.4 });
      mkaHi(ctx, -5, 6, 3, 8, 0.1, 0.6);
      ctx.fillStyle = mkaC(c[0], -0.5); mkEllipse(ctx, 0, 25, 1.5, 1.5); ctx.fill();
      const cap = () => { ctx.beginPath(); ctx.moveTo(-16, -2); ctx.bezierCurveTo(-16, -18, 16, -18, 16, -2); ctx.quadraticCurveTo(0, 4, -16, -2); ctx.closePath(); };
      mkaPaint(ctx, cap, c[1], 0, -8, 16, { hi: 0.25 });
      mkaClip(ctx, cap, () => { ctx.strokeStyle = mkaC(c[1], -0.4, 0.7); ctx.lineWidth = 0.9;
        for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const xx = -14 + i * 3.5 + (r % 2) * 1.7, yy = -14 + r * 4; ctx.beginPath(); ctx.arc(xx, yy, 1.8, 0, Math.PI); ctx.stroke(); } });
      mkaStem(ctx, 0, -12, 0, -16, 2, -19, 2.2, c[1]);
      ctx.restore();
    };
    one(-12, 2, 1, -0.25); one(16, 8, 0.9, 0.3);
  } },
  carob: { c: ["#4a2614", "#7a4a2a"], draw(ctx, c) {
    const pod = (x, y, rot, len) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      const p = () => { ctx.beginPath(); ctx.moveTo(-len, -2); ctx.bezierCurveTo(-len * 0.4, -14, len * 0.4, -12, len, -4); ctx.quadraticCurveTo(len + 3, 0, len - 1, 3); ctx.bezierCurveTo(len * 0.4, -4, -len * 0.4, -4, -len, 6); ctx.quadraticCurveTo(-len - 3, 2, -len, -2); ctx.closePath(); };
      mkaPaint(ctx, p, c[0], -4, -4, len, { hi: 0.45, lo: -0.4 });
      mkaClip(ctx, p, () => { ctx.fillStyle = mkaC(c[1], 0.1, 0.5); for (let k = -3; k <= 3; k++) { mkEllipse(ctx, k * len * 0.24, -4 - Math.cos(k / 3) * 3, len * 0.08, 2.6, 0); ctx.fill(); } });
      ctx.strokeStyle = "rgba(255,230,200,0.55)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-len * 0.7, -6); ctx.bezierCurveTo(-len * 0.2, -11, len * 0.3, -10, len * 0.7, -6); ctx.stroke();
      ctx.fillStyle = "#6a4a2a"; mkEllipse(ctx, -len - 1, 2, 2, 2.5); ctx.fill();
      ctx.restore();
    };
    pod(0, -14, -0.25, 38); pod(2, 4, 0.05, 40); pod(-2, 22, -0.1, 36);
  } },
  almond: { c: ["#c8945e", "#8a5a32", "#8ab85a"], draw(ctx, c, art, rand) {
    const nut = (x, y, rot, k) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
      const p = () => { ctx.beginPath(); ctx.moveTo(0, -22); ctx.bezierCurveTo(10, -14, 14, 6, 10, 14); ctx.bezierCurveTo(6, 22, -6, 22, -10, 14); ctx.bezierCurveTo(-14, 6, -10, -14, 0, -22); ctx.closePath(); };
      mkaPaint(ctx, p, c[0], -2, 0, 16, { hi: 0.35 });
      mkaClip(ctx, p, () => { ctx.fillStyle = mkaC(c[1], 0, 0.6); for (let i = 0; i < 22; i++) { mkEllipse(ctx, (rand() - 0.5) * 20, -18 + rand() * 38, 0.9, 1.4); ctx.fill(); } });
      ctx.strokeStyle = mkaC(c[1], -0.2, 0.6); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -21); ctx.quadraticCurveTo(-3, 0, 0, 19); ctx.stroke();
      ctx.restore();
    };
    nut(-18, 4, -0.4, 1); nut(4, 8, 0.15, 1.05);
    // the green fuzzy hull, split open
    ctx.save(); ctx.translate(24, -6); ctx.rotate(0.5);
    const hull = () => { ctx.beginPath(); ctx.moveTo(0, -20); ctx.bezierCurveTo(14, -12, 16, 10, 0, 18); ctx.bezierCurveTo(-16, 10, -14, -12, 0, -20); ctx.closePath(); };
    mkaPaint(ctx, hull, c[2], 0, 0, 16, { hi: 0.3 });
    ctx.fillStyle = mkaC(c[0], 0.1); ctx.beginPath(); ctx.moveTo(0, -14); ctx.quadraticCurveTo(7, 0, 0, 12); ctx.quadraticCurveTo(-5, 0, 0, -14); ctx.fill();
    ctx.restore();
  } },
  stump: { c: [], draw(ctx, c, art, rand) {
    const W = mkaWood(art, "oak");
    // roots
    for (const [x, s] of [[-30, -1], [30, 1], [-12, -0.4], [14, 0.5]]) { const r = () => { ctx.beginPath(); ctx.moveTo(x * 0.7, 20); ctx.quadraticCurveTo(x + s * 6, 26, x + s * 12, 34); ctx.lineTo(x + s * 4, 34); ctx.quadraticCurveTo(x * 0.6, 30, x * 0.5, 24); ctx.closePath(); };
      r(); ctx.fillStyle = mkaVert(ctx, 20, 34, W.bark, 0.1, -0.3); ctx.fill(); mkaLine(ctx, r, W.bark, 1.2); }
    const side = () => { ctx.beginPath(); ctx.moveTo(-28, -10); ctx.lineTo(-30, 22); ctx.quadraticCurveTo(0, 34, 30, 22); ctx.lineTo(28, -10); ctx.closePath(); };
    side(); ctx.fillStyle = mkaCyl(ctx, -30, 30, W.bark, 1, 1); ctx.fill();
    mkaBarkTex(ctx, side, W, -32, -12, 64, 46, rand, art.wood === "birch", true);
    mkaLine(ctx, side, W.bark, 1.5);
    mkaRings(ctx, 0, -10, 28, 11, W, rand, art.wood === "olive");
    // moss and a tiny mushroom
    ctx.fillStyle = "#6f9a3a"; for (let i = 0; i < 12; i++) { mkEllipse(ctx, -26 + rand() * 12, 10 + rand() * 12, 2, 1.6); ctx.fill(); }
    ctx.fillStyle = "#f2ece0"; ctx.fillRect(22, 20, 3, 8); mkaPaint(ctx, () => { ctx.beginPath(); ctx.ellipse(23.5, 20, 6, 4, 0, Math.PI, 0); ctx.closePath(); }, "#d8402a", 23.5, 18, 6, { lw: 1, rim: 0 });
    ctx.fillStyle = "#ffffff"; mkEllipse(ctx, 21, 18, 1, 0.8); ctx.fill(); mkEllipse(ctx, 26, 17.5, 0.8, 0.7); ctx.fill();
  } },
  bark: { c: [], draw(ctx, c, art, rand) {
    const W = mkaWood(art, "oak");
    ctx.save(); ctx.rotate(-0.3);
    // the curled inside (light) then the rough outside
    const inner = () => { ctx.beginPath(); ctx.moveTo(-40, -6); ctx.bezierCurveTo(-20, -16, 20, -16, 40, -8); ctx.lineTo(40, 4); ctx.bezierCurveTo(20, -4, -20, -4, -40, 6); ctx.closePath(); };
    inner(); ctx.fillStyle = mkaVert(ctx, -14, 4, W.light, -0.1, 0.1); ctx.fill(); mkaLine(ctx, inner, W.base, 1.1);
    const outer = () => { ctx.beginPath(); ctx.moveTo(-40, 6); ctx.bezierCurveTo(-20, -4, 20, -4, 40, 4); ctx.lineTo(42, 14); ctx.bezierCurveTo(20, 24, -20, 24, -42, 16); ctx.closePath(); };
    outer(); ctx.fillStyle = mkaVert(ctx, -4, 24, W.bark, 0.2, -0.35); ctx.fill();
    mkaBarkTex(ctx, outer, W, -44, -6, 88, 32, rand, art.wood === "birch", false);
    mkaClip(ctx, outer, () => { ctx.strokeStyle = mkaC(W.bark, -0.55, 0.8); ctx.lineWidth = 1.6; for (let i = 0; i < 9; i++) { const x = -36 + i * 9 + rand() * 3; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + (rand() - 0.5) * 4, 22); ctx.stroke(); } });
    mkaLine(ctx, outer, W.bark, 1.4);
    ctx.restore();
  } },
};
MK_ART.wood = mkaKind(MKA_WOOD, "log");

// ---------- 14. Craft materials (material) ---- metal: silver|gold|copper|brass|iron (wire, chain, ingot, sheet, nails) ----------
const MKA_METAL = { silver: "#c9ced8", gold: "#e8b830", copper: "#c8703a", brass: "#d6a843", iron: "#7c818a" };
function mkaMetal(art, def) { return MKA_METAL[art && art.metal] || (art && art.c && art.c[0]) || MKA_METAL[def]; }
// A shiny metal stroke along the current path (dark edge, the metal, a bright line).
function mkaMetalStroke(ctx, path, col, w) {
  path(); ctx.strokeStyle = mkaC(col, -0.6); ctx.lineWidth = w + 1.4; ctx.stroke();
  path(); ctx.strokeStyle = mkaC(col, -0.1); ctx.lineWidth = w; ctx.stroke();
  ctx.save(); ctx.translate(-w * 0.18, -w * 0.22); path(); ctx.strokeStyle = mkaC(col, 0.55); ctx.lineWidth = w * 0.35; ctx.stroke(); ctx.restore();
}
const MKA_MATERIAL = {
  wire: { c: [], draw(ctx, c, art, rand) {
    const col = mkaMetal(art, "silver");
    // a coil of wire: many loops, back halves first, then front halves
    const loops = 9;
    for (let half = 0; half < 2; half++) for (let i = 0; i < loops; i++) {
      const x = -10 + i * 2.6, y = 2 + i * 0.6;
      const p = () => { ctx.beginPath(); ctx.ellipse(x, y, 30, 22, -0.25, half ? 0 : Math.PI, half ? Math.PI : MKA_TAU); };
      mkaMetalStroke(ctx, p, half ? col : mkaC(col, -0.15), 2.4);
    }
    // the loose end
    const end = () => { ctx.beginPath(); ctx.moveTo(18, 22); ctx.bezierCurveTo(30, 30, 40, 18, 42, 30); };
    mkaMetalStroke(ctx, end, col, 2.4);
    void rand;
  } },
  chain: { c: [], draw(ctx, c, art) {
    const col = mkaMetal(art, "silver");
    // links along a curve: flat ones and edge-on ones in turn
    const n = 11;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), x = -40 + t * 80, y = -18 + Math.sin(t * Math.PI) * 40 - t * 8, a = Math.atan2(Math.cos(t * Math.PI) * 40 * Math.PI / 80 - 0.1, 1);
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      if (i % 2 === 0) { const p = () => { ctx.beginPath(); ctx.ellipse(0, 0, 7, 4.6, 0, 0, MKA_TAU); }; mkaMetalStroke(ctx, p, col, 2.4); }
      else { const p = () => { ctx.beginPath(); ctx.moveTo(-6.5, 0); ctx.lineTo(6.5, 0); }; mkaMetalStroke(ctx, p, col, 3.2); }
      ctx.restore();
    }
    // a clasp at one end
    const cl = () => { ctx.beginPath(); ctx.arc(42, -30, 5, 0, MKA_TAU); };
    mkaMetalStroke(ctx, cl, col, 2.6);
  } },
  cord: { c: ["#7a4a2a", "#c8a46a"], draw(ctx, c) {
    // a coil of leather / waxed cord with a paper band
    for (let half = 0; half < 2; half++) for (let i = 0; i < 6; i++) {
      const p = () => { ctx.beginPath(); ctx.ellipse(-6 + i * 2.6, 2 + i * 0.8, 30, 22, -0.2, half ? 0 : Math.PI, half ? Math.PI : MKA_TAU); };
      p(); ctx.strokeStyle = mkaC(c[0], -0.5); ctx.lineWidth = 5; ctx.stroke();
      p(); ctx.strokeStyle = mkaC(c[0], half ? 0.05 : -0.15); ctx.lineWidth = 3.6; ctx.stroke();
      ctx.save(); ctx.translate(-0.6, -0.8); p(); ctx.strokeStyle = mkaC(c[0], 0.4, 0.6); ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    }
    const band = () => { ctx.beginPath(); ctx.moveTo(18, 4); ctx.lineTo(28, 0); ctx.lineTo(34, 26); ctx.lineTo(24, 30); ctx.closePath(); };
    band(); ctx.fillStyle = mkaVert(ctx, 0, 30, c[1], 0.3, -0.2); ctx.fill(); mkaLine(ctx, band, c[1], 1.1);
    const end = () => { ctx.beginPath(); ctx.moveTo(10, 24); ctx.bezierCurveTo(16, 36, 34, 34, 42, 38); };
    end(); ctx.strokeStyle = mkaC(c[0], -0.5); ctx.lineWidth = 5; ctx.stroke(); end(); ctx.strokeStyle = c[0]; ctx.lineWidth = 3.6; ctx.stroke();
  } },
  beads: { c: ["#2f8ac8", "#e8343a", "#f2c81e", "#3fa84a", "#ffffff", "#b06ad0"], draw(ctx, c, art, rand) {
    // a string with beads, and a little heap of loose beads
    const str = () => { ctx.beginPath(); ctx.moveTo(-42, -30); ctx.bezierCurveTo(-20, -6, 10, -36, 42, -16); };
    str(); ctx.strokeStyle = "#8a8070"; ctx.lineWidth = 1; ctx.stroke();
    for (let i = 0; i < 9; i++) { const t = (i + 0.5) / 9, mt = 1 - t;
      const x = mt * mt * mt * -42 + 3 * mt * mt * t * -20 + 3 * mt * t * t * 10 + t * t * t * 42, y = mt * mt * mt * -30 + 3 * mt * mt * t * -6 + 3 * mt * t * t * -36 + t * t * t * -16;
      const col = c[i % c.length]; mkaPaint(ctx, mkaCirc(ctx, x, y, 4.6, 4.6), col, x, y, 4.6, { lw: 0.9, hi: 0.5, rim: 0 }); mkaSpark(ctx, x - 1.6, y - 1.6, 1); }
    const heap = [];
    for (let i = 0; i < 26; i++) { const a = rand() * MKA_TAU, d = Math.sqrt(rand()); heap.push([Math.cos(a) * 30 * d, 20 + Math.sin(a) * 12 * d - (1 - d) * 10, 4 + rand() * 2.4, c[Math.floor(rand() * c.length)]]); }
    heap.sort((p, q) => p[1] - q[1]);
    for (const [x, y, r, col] of heap) {
      mkaPaint(ctx, mkaCirc(ctx, x, y, r, r), col, x, y, r, { lw: 0.9, hi: 0.5, rim: 0 });
      ctx.fillStyle = mkaC(col, -0.55, 0.8); mkEllipse(ctx, x + r * 0.15, y + r * 0.1, r * 0.25, r * 0.25); ctx.fill();
      mkaSpark(ctx, x - r * 0.4, y - r * 0.4, r * 0.2);
    }
  } },
  clay: { c: ["#c8744a", "#e8a07a"], draw(ctx, c, art, rand) {
    // a block of wet clay, cut with a wire on top, with a few fingerprints
    const b = mkaBlock(ctx, -32, -6, 48, 36, 28, mkaC(c[0], 0.1), c[0], mkaC(c[0], -0.12));
    mkaClip(ctx, b.top, () => { ctx.strokeStyle = mkaC(c[0], -0.25, 0.5); ctx.lineWidth = 0.8; for (let k = 0; k < 8; k++) { const y = -20 + k * 2; ctx.beginPath(); ctx.moveTo(-34, y + 8); ctx.quadraticCurveTo(0, y + (rand() - 0.5) * 3, 34, y - 6); ctx.stroke(); }
      mkaHi(ctx, -6, -12, 16, 3, -0.3, 0.45); });
    mkaClip(ctx, b.front, () => {
      for (const [x, y] of [[-20, 10], [2, 18]]) { ctx.strokeStyle = mkaC(c[0], -0.3, 0.6); ctx.lineWidth = 0.7; for (let r = 1; r < 5; r++) { mkEllipse(ctx, x, y, r * 1.6, r * 1.2); ctx.stroke(); } }
      ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(-32, -4, 48, 3);
    });
    // a little wire cutter with wooden handles
    ctx.strokeStyle = "#8a8e96"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-40, 36); ctx.quadraticCurveTo(0, 30, 40, 36); ctx.stroke();
    for (const x of [-40, 40]) { ctx.fillStyle = mkaCyl(ctx, x - 3, x + 3, "#c89a62"); mkRoundRect(ctx, x - 3, 30, 6, 12, 3); ctx.fill(); }
  } },
  wax: { c: ["#f2c04a", "#c8902a"], draw(ctx, c) {
    const disc = (y, k) => {
      const side = () => { ctx.beginPath(); ctx.moveTo(-34 * k, y); ctx.lineTo(-34 * k, y + 10); ctx.ellipse(0, y + 10, 34 * k, 12 * k, 0, Math.PI, 0, true); ctx.lineTo(34 * k, y); ctx.closePath(); };
      side(); ctx.fillStyle = mkaCyl(ctx, -34, 34, c[0]); ctx.fill(); mkaLine(ctx, side, c[1], 1.4);
      const top = mkaCirc(ctx, 0, y, 34 * k, 12 * k);
      top(); ctx.fillStyle = mkaVert(ctx, y - 12, y + 12, c[0], 0.35, -0.05); ctx.fill();
      mkaClip(ctx, top, () => {
        ctx.strokeStyle = mkaC(c[1], 0, 0.55); ctx.lineWidth = 1;
        const r = 4.2;
        for (let row = -3; row <= 3; row++) for (let col = -6; col <= 6; col++) { const x = col * r * 1.73 + (row % 2 ? r * 0.87 : 0), yy = y + row * r * 0.75;
          ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; ctx.lineTo(x + Math.cos(a) * r * 0.9, yy + Math.sin(a) * r * 0.45); } ctx.closePath(); ctx.stroke(); }
      });
      mkaLine(ctx, top, c[1], 1.3);
      mkaHi(ctx, -12, y - 4, 12, 3, 0, 0.5);
    };
    disc(18, 1); disc(-4, 0.85);
  } },
  thread: { c: ["#e8343a", "#2f8ac8", "#f2c81e", "#d8b07a"], draw(ctx, c) {
    const spool = (x, y, col, k) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
      const wood = c[3];
      const bot = mkaCirc(ctx, 0, 22, 15, 5); bot(); ctx.fillStyle = mkaCyl(ctx, -15, 15, wood); ctx.fill(); mkaLine(ctx, bot, wood, 1.1);
      const th = mkaBox(ctx, -11, -20, 22, 42, 2);
      th(); ctx.fillStyle = mkaCyl(ctx, -11, 11, col); ctx.fill();
      mkaClip(ctx, th, () => { ctx.strokeStyle = mkaC(col, -0.3, 0.5); ctx.lineWidth = 0.7; for (let yy = -19; yy < 22; yy += 1.8) { ctx.beginPath(); ctx.moveTo(-12, yy); ctx.lineTo(12, yy + 1.2); ctx.stroke(); } });
      mkaLine(ctx, th, col, 1.1);
      const top = mkaCirc(ctx, 0, -20, 15, 5); top(); ctx.fillStyle = mkaVert(ctx, -25, -15, wood, 0.3, -0.1); ctx.fill(); mkaLine(ctx, top, wood, 1.1);
      ctx.fillStyle = mkaC(wood, -0.5); mkEllipse(ctx, 0, -20, 3, 1.2); ctx.fill();
      ctx.restore();
    };
    spool(-20, -6, c[1], 0.8); spool(18, -8, c[2], 0.8); spool(0, 8, c[0], 0.95);
    // a loose end of thread with a needle
    ctx.strokeStyle = c[0]; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(10, 14); ctx.bezierCurveTo(24, 22, 30, 34, 42, 30); ctx.stroke();
    ctx.strokeStyle = "#a8aeb8"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(30, 40); ctx.lineTo(46, 26); ctx.stroke();
  } },
  yarn: { c: ["#d8406a", "#c89a62"], draw(ctx, c, art, rand) {
    // two knitting needles behind, then the ball of yarn
    for (const [a, x] of [[-0.6, -6], [-0.35, 6]]) { ctx.save(); ctx.translate(x, 0); ctx.rotate(a); ctx.fillStyle = mkaCyl(ctx, -1.6, 1.6, c[1]); mkRoundRect(ctx, -1.6, -46, 3.2, 70, 1.6); ctx.fill();
      ctx.fillStyle = mkaC(c[1], -0.2); mkEllipse(ctx, 0, -46, 3.2, 3.2); ctx.fill(); ctx.restore(); }
    const ball = mkaCirc(ctx, -2, 6, 30, 29);
    mkaPaint(ctx, ball, c[0], -2, 6, 30, { hi: 0.3, lo: -0.4 });
    mkaClip(ctx, ball, () => {
      ctx.lineWidth = 1.6;
      for (let k = 0; k < 4; k++) {
        const a = k * 0.8 + rand() * 0.3;
        for (let j = -6; j <= 6; j++) {
          ctx.strokeStyle = j % 2 ? mkaC(c[0], 0.3, 0.6) : mkaC(c[0], -0.35, 0.6);
          ctx.save(); ctx.translate(-2, 6); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0, j * 4, 34, 10, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); ctx.restore();
        }
      }
    });
    mkaLine(ctx, ball, c[0], 1.6);
    // the loose strand
    ctx.strokeStyle = mkaC(c[0], -0.4); ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(18, 28); ctx.bezierCurveTo(30, 40, 40, 30, 46, 40); ctx.stroke();
    ctx.strokeStyle = c[0]; ctx.lineWidth = 2.2; ctx.stroke();
  } },
  buttons: { c: ["#e8343a", "#2f8ac8", "#f2c81e", "#3fa84a", "#f6f2ea"], draw(ctx, c, art, rand) {
    const list = [[-18, -14, 13], [16, -16, 11], [-22, 14, 10], [4, 8, 15], [26, 14, 9], [-2, -30, 8]];
    list.forEach(([x, y, r], i) => {
      const col = c[i % c.length];
      ctx.fillStyle = mkaC(col, -0.5, 0.6); mkEllipse(ctx, x + 1, y + 2, r, r * 0.9); ctx.fill();
      mkaPaint(ctx, mkaCirc(ctx, x, y, r, r * 0.9), col, x, y, r, { hi: 0.35, lw: 1.1, rim: 0.12 });
      ctx.strokeStyle = mkaC(col, -0.3, 0.6); ctx.lineWidth = 1; mkEllipse(ctx, x, y, r * 0.72, r * 0.65); ctx.stroke();
      const n = i % 3 === 1 ? 2 : 4;
      for (let k = 0; k < n; k++) { const a = k / n * MKA_TAU + 0.8, hx = x + Math.cos(a) * r * 0.25, hy = y + Math.sin(a) * r * 0.22;
        ctx.fillStyle = mkaC(col, -0.6); mkEllipse(ctx, hx, hy, r * 0.1, r * 0.1); ctx.fill(); }
      mkaHi(ctx, x - r * 0.4, y - r * 0.4, r * 0.3, r * 0.14, -0.6, 0.7);
    });
    void rand;
  } },
  leather: { c: ["#8a4a24", "#f2e2c0"], draw(ctx, c, art, rand) {
    // a rolled hide with a stitched edge and a cord around it
    const flat = () => { ctx.beginPath(); ctx.moveTo(-40, 12); ctx.bezierCurveTo(-30, 6, -10, 18, 4, 10); ctx.lineTo(40, 26); ctx.bezierCurveTo(30, 40, -20, 40, -44, 30); ctx.closePath(); };
    mkaPaint(ctx, flat, c[0], -4, 22, 40, { hi: 0.2, lo: -0.35 });
    ctx.strokeStyle = c[1]; ctx.lineWidth = 1.2; ctx.setLineDash([3, 2.4]); ctx.beginPath(); ctx.moveTo(-38, 28); ctx.bezierCurveTo(-18, 36, 22, 36, 36, 26); ctx.stroke(); ctx.setLineDash([]);
    const roll = () => { ctx.beginPath(); ctx.moveTo(-34, -20); ctx.lineTo(26, -20); ctx.ellipse(26, -4, 8, 16, 0, -Math.PI / 2, Math.PI / 2); ctx.lineTo(-34, 12); ctx.closePath(); };
    roll(); ctx.fillStyle = mkaVert(ctx, -20, 12, c[0], 0.3, -0.35); ctx.fill();
    mkaClip(ctx, roll, () => { for (let i = 0; i < 30; i++) { ctx.fillStyle = mkaC(c[0], -0.35, 0.35); mkEllipse(ctx, -34 + rand() * 66, -20 + rand() * 32, 1.2, 0.8); ctx.fill(); } });
    mkaLine(ctx, roll, c[0], 1.4);
    // the spiral end
    ctx.fillStyle = mkaC(c[0], 0.15); mkEllipse(ctx, -34, -4, 8, 16); ctx.fill(); mkaLine(ctx, mkaCirc(ctx, -34, -4, 8, 16), c[0], 1.2);
    ctx.strokeStyle = mkaC(c[0], -0.45); ctx.lineWidth = 1; ctx.beginPath(); for (let t = 0; t < 14; t += 0.2) { const r = t * 0.5; ctx.lineTo(-34 + Math.cos(t) * r * 0.5, -4 + Math.sin(t) * r); } ctx.stroke();
    ctx.strokeStyle = mkaC(c[1], -0.2); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-4, -21); ctx.lineTo(-4, 13); ctx.stroke();
  } },
  nails: { c: [], draw(ctx, c, art, rand) {
    const col = mkaMetal(art, "iron");
    const list = [];
    for (let i = 0; i < 12; i++) list.push([(rand() - 0.5) * 60, 10 + (rand() - 0.5) * 30, rand() * MKA_TAU, 22 + rand() * 10]);
    list.sort((p, q) => p[1] - q[1]);
    for (const [x, y, a, len] of list) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      const shaft = () => { ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.lineTo(len / 2, 0); };
      mkaMetalStroke(ctx, shaft, col, 2.4);
      ctx.fillStyle = mkaC(col, -0.3); ctx.beginPath(); ctx.moveTo(len / 2, -1.6); ctx.lineTo(len / 2 + 4, 0); ctx.lineTo(len / 2, 1.6); ctx.fill();
      const head = mkaBox(ctx, -len / 2 - 2, -4, 2.6, 8, 1); head(); ctx.fillStyle = mkaCyl(ctx, -len / 2 - 2, -len / 2 + 1, col); ctx.fill(); mkaLine(ctx, head, col, 0.8);
      ctx.restore();
    }
  } },
  glue: { c: ["#f6f4ee", "#f28a1e", "#2f8ac8"], draw(ctx, c) {
    const b = () => { ctx.beginPath(); ctx.moveTo(-18, -14); ctx.lineTo(18, -14); ctx.quadraticCurveTo(22, -14, 22, -8); ctx.lineTo(22, 34); ctx.quadraticCurveTo(22, 40, 16, 40); ctx.lineTo(-16, 40); ctx.quadraticCurveTo(-22, 40, -22, 34); ctx.lineTo(-22, -8); ctx.quadraticCurveTo(-22, -14, -18, -14); ctx.closePath(); };
    b(); ctx.fillStyle = mkaCyl(ctx, -22, 22, c[0], 1, 0.6); ctx.fill(); mkaLine(ctx, b, "#b8bcc4", 1.5);
    mkaLabel(ctx, -22, 4, 44, 22, c[2], "#ffffff");
    ctx.fillStyle = "#ffffff"; mkEllipse(ctx, 0, 15, 6, 3.6); ctx.fill();
    const cap = () => { ctx.beginPath(); ctx.moveTo(-12, -14); ctx.lineTo(12, -14); ctx.lineTo(10, -22); ctx.lineTo(3, -40); ctx.lineTo(-3, -40); ctx.lineTo(-10, -22); ctx.closePath(); };
    cap(); ctx.fillStyle = mkaCyl(ctx, -12, 12, c[1]); ctx.fill(); mkaLine(ctx, cap, c[1], 1.3);
    ctx.fillStyle = "#ffffff"; mkEllipse(ctx, 0, -41, 2.6, 1.4); ctx.fill();
  } },
  paint: { c: ["#2f8ac8", "#c8ccd4", "#c89a62"], draw(ctx, c) {
    const side = () => { ctx.beginPath(); ctx.moveTo(-28, -12); ctx.lineTo(-28, 30); ctx.ellipse(0, 30, 28, 9, 0, Math.PI, 0, true); ctx.lineTo(28, -12); ctx.closePath(); };
    side(); ctx.fillStyle = mkaCyl(ctx, -28, 28, c[1], 1, 1.1); ctx.fill();
    mkaClip(ctx, side, () => { ctx.fillStyle = mkaCyl(ctx, -28, 28, c[0]); ctx.fillRect(-30, 2, 60, 22); ctx.fillStyle = "#ffffff"; mkRoundRect(ctx, -14, 8, 28, 9, 4.5); ctx.fill(); ctx.fillStyle = c[0]; mkEllipse(ctx, 0, 12.5, 5, 3); ctx.fill(); });
    mkaLine(ctx, side, "#7a8090", 1.5);
    // the paint inside and drips down the side
    ctx.fillStyle = mkaC(c[1], -0.25); mkEllipse(ctx, 0, -12, 28, 9); ctx.fill();
    ctx.fillStyle = mkaVert(ctx, -20, -4, c[0], 0.2, -0.1); mkEllipse(ctx, 0, -12, 25, 7.5); ctx.fill();
    mkaHi(ctx, -8, -14, 10, 2.4, 0, 0.6);
    ctx.fillStyle = c[0]; for (const [x, d] of [[-20, 14], [-10, 8], [16, 18]]) { ctx.beginPath(); ctx.moveTo(x - 3, -6); ctx.lineTo(x - 2, -6 + d); ctx.arc(x, -6 + d, 2, Math.PI, 0, true); ctx.lineTo(x + 3, -6); ctx.closePath(); ctx.fill(); }
    // a brush resting across it
    ctx.save(); ctx.translate(6, -18); ctx.rotate(-0.4);
    ctx.fillStyle = mkaCyl(ctx, -3, 3, c[2]); mkRoundRect(ctx, 14, -3, 30, 6, 3); ctx.fill();
    ctx.fillStyle = mkaCyl(ctx, -4, 4, "#c8ccd4"); ctx.fillRect(4, -4.5, 11, 9);
    ctx.fillStyle = c[0]; ctx.beginPath(); ctx.moveTo(4, -4.5); ctx.lineTo(-10, -3.5); ctx.quadraticCurveTo(-14, 0, -10, 3.5); ctx.lineTo(4, 4.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  } },
  dye: { c: ["#c8203a", "#d8a060", "#f6f2ea"], draw(ctx, c) {
    // a dye pot with colored water and a dyed skein of wool hanging over the side
    const front = mkaBowl(ctx, -2, 36, 12, 36, c[1], mkaC(c[1], -0.3));
    ctx.fillStyle = mkaVert(ctx, -10, 8, c[0], 0.15, -0.25); mkEllipse(ctx, 0, -1, 33, 10); ctx.fill();
    mkaHi(ctx, -10, -4, 12, 2.5, 0, 0.5);
    ctx.fillStyle = "rgba(255,255,255,0.6)"; for (const [x, y] of [[8, -2], [14, 2], [-16, 2]]) { mkEllipse(ctx, x, y, 1.6, 1); ctx.fill(); }
    front();
    // the skein: loops of dyed yarn over the rim
    ctx.lineCap = "round";
    for (let k = 0; k < 6; k++) {
      const p = () => { ctx.beginPath(); ctx.moveTo(-12 + k * 2, 0); ctx.bezierCurveTo(-18 + k * 2, -26, 6 + k * 2, -34, 10 + k * 2, -4); ctx.bezierCurveTo(14 + k * 2, 14, 18 + k * 2, 24, 16 + k * 2, 34); };
      p(); ctx.strokeStyle = mkaC(c[0], -0.45); ctx.lineWidth = 3.4; ctx.stroke(); p(); ctx.strokeStyle = mkaC(c[0], (k % 2) * 0.2); ctx.lineWidth = 2.2; ctx.stroke();
    }
    ctx.fillStyle = c[0]; ctx.beginPath(); ctx.moveTo(19, 34); ctx.quadraticCurveTo(20, 40, 21, 42); ctx.arc(21, 42, 1.6, Math.PI, 0, true); ctx.quadraticCurveTo(23, 38, 22, 34); ctx.fill();
    void c[2];
  } },
  ingot: { c: [], draw(ctx, c, art) {
    const col = mkaMetal(art, "gold");
    const bar = (x, y) => {
      const top = () => { ctx.beginPath(); ctx.moveTo(x - 20, y - 8); ctx.lineTo(x + 20, y - 8); ctx.lineTo(x + 26, y - 16); ctx.lineTo(x - 14, y - 16); ctx.closePath(); };
      const front = () => { ctx.beginPath(); ctx.moveTo(x - 20, y - 8); ctx.lineTo(x + 20, y - 8); ctx.lineTo(x + 26, y + 6); ctx.lineTo(x - 26, y + 6); ctx.closePath(); };
      const side = () => { ctx.beginPath(); ctx.moveTo(x + 20, y - 8); ctx.lineTo(x + 26, y - 16); ctx.lineTo(x + 32, y - 2); ctx.lineTo(x + 26, y + 6); ctx.closePath(); };
      side(); ctx.fillStyle = mkaC(col, -0.35); ctx.fill();
      front(); const g = ctx.createLinearGradient(x - 26, y - 8, x + 26, y + 6); g.addColorStop(0, mkaC(col, 0.1)); g.addColorStop(0.4, mkaC(col, 0.45)); g.addColorStop(0.6, col); g.addColorStop(1, mkaC(col, -0.3)); ctx.fillStyle = g; ctx.fill();
      top(); ctx.fillStyle = mkaVert(ctx, y - 16, y - 8, col, 0.55, 0.1); ctx.fill();
      ctx.strokeStyle = mkaC(col, -0.25, 0.7); ctx.lineWidth = 1; mkRoundRect(ctx, x - 10, y - 5, 20, 8, 2); ctx.stroke();
      const all = () => { ctx.beginPath(); ctx.moveTo(x - 26, y + 6); ctx.lineTo(x - 20, y - 8); ctx.lineTo(x - 14, y - 16); ctx.lineTo(x + 26, y - 16); ctx.lineTo(x + 32, y - 2); ctx.lineTo(x + 26, y + 6); ctx.closePath(); };
      mkaLine(ctx, all, col, 1.4);
      mkaTwinkle(ctx, x - 6, y - 12, 3.5);
    };
    bar(-14, 26); bar(18, 28); bar(2, 6);
  } },
  sheet: { c: [], draw(ctx, c, art) {
    const col = mkaMetal(art, "copper");
    const p = () => { ctx.beginPath(); ctx.moveTo(-40, -6); ctx.lineTo(10, -26); ctx.lineTo(42, 4); ctx.lineTo(16, 22); ctx.quadraticCurveTo(8, 34, -6, 30); ctx.closePath(); };
    ctx.fillStyle = mkaC(col, -0.45); ctx.save(); ctx.translate(0, 3); p(); ctx.fill(); ctx.restore();
    p(); const g = ctx.createLinearGradient(-40, -26, 42, 30); g.addColorStop(0, mkaC(col, 0.1)); g.addColorStop(0.35, mkaC(col, 0.5)); g.addColorStop(0.5, col); g.addColorStop(0.75, mkaC(col, 0.25)); g.addColorStop(1, mkaC(col, -0.25));
    ctx.fillStyle = g; ctx.fill(); mkaLine(ctx, p, col, 1.4);
    // the curled corner
    const curl = () => { ctx.beginPath(); ctx.moveTo(16, 22); ctx.quadraticCurveTo(10, 12, 2, 18); ctx.quadraticCurveTo(-2, 26, -6, 30); ctx.quadraticCurveTo(8, 34, 16, 22); ctx.closePath(); };
    curl(); ctx.fillStyle = mkaCyl(ctx, -6, 16, mkaC(col, -0.15)); ctx.fill(); mkaLine(ctx, curl, col, 1.1);
    ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-24, -8); ctx.lineTo(14, -20); ctx.stroke();
  } },
};
MK_ART.material = mkaKind(MKA_MATERIAL, "beads");

// ---------- 15. Pet things (petstuff) ----------
// A cute little animal face (for labels): kind cat|dog|bird.
function mkaPetFace(ctx, x, y, r, kind, col) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = col; ctx.strokeStyle = mkaC(col, -0.5); ctx.lineWidth = r * 0.08;
  if (kind === "cat") { for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * r * 0.85, -r * 0.2); ctx.lineTo(s * r * 0.75, -r * 1.15); ctx.lineTo(s * r * 0.2, -r * 0.75); ctx.closePath(); ctx.fill(); ctx.stroke(); } }
  if (kind === "dog") { for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * r * 0.9, r * 0.05, r * 0.32, r * 0.62, s * 0.35, 0, MKA_TAU); ctx.fillStyle = mkaC(col, -0.3); ctx.fill(); ctx.stroke(); } ctx.fillStyle = col; }
  mkEllipse(ctx, 0, 0, r, r * 0.88); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#2a2020"; for (const s of [-1, 1]) { mkEllipse(ctx, s * r * 0.36, -r * 0.1, r * 0.13, r * 0.16); ctx.fill(); }
  ctx.fillStyle = "#ffffff"; for (const s of [-1, 1]) { mkEllipse(ctx, s * r * 0.36 - r * 0.04, -r * 0.15, r * 0.05, r * 0.05); ctx.fill(); }
  ctx.fillStyle = kind === "dog" ? "#2a2020" : "#f27a8a"; mkEllipse(ctx, 0, r * 0.22, r * (kind === "dog" ? 0.18 : 0.12), r * 0.1); ctx.fill();
  ctx.strokeStyle = "#2a2020"; ctx.lineWidth = r * 0.06; ctx.beginPath(); ctx.moveTo(-r * 0.16, r * 0.42); ctx.quadraticCurveTo(0, r * 0.52, 0, r * 0.3); ctx.quadraticCurveTo(0, r * 0.52, r * 0.16, r * 0.42); ctx.stroke();
  if (kind === "cat") { ctx.strokeStyle = "rgba(40,30,30,0.6)"; ctx.lineWidth = r * 0.04; for (const s of [-1, 1]) for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * r * 0.3, r * 0.3); ctx.lineTo(s * r * 1.1, r * (0.2 + k * 0.12)); ctx.stroke(); } }
  ctx.restore();
}
// Little kibble pieces (rounds, bones, triangles).
function mkaKibble(ctx, list, col) {
  for (const [x, y, k, kind] of list) {
    const c2 = mkaC(col, (k - 0.5) * 0.35);
    ctx.fillStyle = mkaC(c2, -0.5, 0.6);
    if (kind < 0.4) { mkEllipse(ctx, x + 0.5, y + 0.7, 3.6, 3.2); ctx.fill(); ctx.fillStyle = c2; mkEllipse(ctx, x, y, 3.4, 3); ctx.fill(); ctx.fillStyle = mkaC(c2, -0.4); mkEllipse(ctx, x, y, 1, 0.9); ctx.fill(); }
    else if (kind < 0.7) { ctx.save(); ctx.translate(x, y); ctx.rotate(k * 6); ctx.fillStyle = c2; mkRoundRect(ctx, -3.5, -1.2, 7, 2.4, 1.2); ctx.fill(); for (const s of [-1, 1]) for (const t of [-1, 1]) { mkEllipse(ctx, s * 3.5, t * 1.2, 1.4, 1.4); ctx.fill(); } ctx.restore(); }
    else { ctx.save(); ctx.translate(x, y); ctx.rotate(k * 6); ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(0, -3.4); ctx.lineTo(3.2, 2.4); ctx.lineTo(-3.2, 2.4); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = "rgba(255,255,255,0.35)"; mkEllipse(ctx, x - 1, y - 1, 1, 0.6); ctx.fill();
  }
}
const MKA_PET = {
  catfood: { c: ["#f2a83a", "#f6f2ea", "#e8a06a"], draw(ctx, c) {
    const side = () => { ctx.beginPath(); ctx.moveTo(-30, -6); ctx.lineTo(-30, 26); ctx.ellipse(0, 26, 30, 9, 0, Math.PI, 0, true); ctx.lineTo(30, -6); ctx.closePath(); };
    side(); ctx.fillStyle = mkaCyl(ctx, -30, 30, "#c8ccd4", 1, 1.1); ctx.fill();
    mkaClip(ctx, side, () => { ctx.fillStyle = mkaCyl(ctx, -30, 30, c[0]); ctx.fillRect(-32, 0, 64, 24); });
    mkaLine(ctx, side, "#7a8090", 1.5);
    mkaPetFace(ctx, 0, 11, 10, "cat", c[2]);
    // a fish shape on the label
    ctx.fillStyle = "#2f8ac8"; ctx.beginPath(); ctx.moveTo(16, 12); ctx.quadraticCurveTo(21, 7, 26, 12); ctx.quadraticCurveTo(21, 17, 16, 12); ctx.fill(); ctx.beginPath(); ctx.moveTo(26, 12); ctx.lineTo(29, 9); ctx.lineTo(29, 15); ctx.fill();
    // the pulled-open lid and the food
    ctx.fillStyle = mkaC("#c8ccd4", -0.2); mkEllipse(ctx, 0, -6, 30, 9); ctx.fill();
    ctx.fillStyle = mkaVert(ctx, -14, 2, "#a8603a", 0.2, -0.2); mkEllipse(ctx, 0, -6, 27, 7.5); ctx.fill();
    ctx.fillStyle = "rgba(255,220,180,0.4)"; for (const [x, y] of [[-10, -8], [4, -5], [12, -9], [-4, -3]]) { mkEllipse(ctx, x, y, 3, 1.6); ctx.fill(); }
    ctx.save(); ctx.translate(14, -18); ctx.rotate(0.5); const lid = mkaCirc(ctx, 0, 0, 20, 7); lid(); ctx.fillStyle = mkaVert(ctx, -7, 7, "#d8dce4", 0.3, -0.2); ctx.fill(); mkaLine(ctx, lid, "#7a8090", 1.2);
    ctx.fillStyle = "#a8aeb8"; mkRoundRect(ctx, -16, -3, 9, 5, 2.5); ctx.fill(); ctx.restore();
    void c[1];
  } },
  dogfood: { c: ["#c8302a", "#f6f2ea", "#c8945a"], draw(ctx, c, art, rand) {
    const bag = () => { ctx.beginPath(); ctx.moveTo(-28, -34); ctx.lineTo(28, -34); ctx.lineTo(32, 32); ctx.quadraticCurveTo(32, 40, 24, 40); ctx.lineTo(-24, 40); ctx.quadraticCurveTo(-32, 40, -32, 32); ctx.closePath(); };
    bag(); ctx.fillStyle = mkaCyl(ctx, -32, 32, c[0], 1, 0.8); ctx.fill();
    mkaClip(ctx, bag, () => {
      ctx.fillStyle = mkaC(c[0], -0.25); for (let x = -30; x < 30; x += 3) ctx.fillRect(x, -34, 1.6, 5);
      ctx.fillStyle = c[1]; mkEllipse(ctx, 0, 2, 22, 20); ctx.fill();
      mkaPetFace(ctx, 0, 2, 12, "dog", c[2]);
      ctx.fillStyle = "#ffffff"; mkRoundRect(ctx, -18, -26, 36, 8, 4); ctx.fill(); ctx.fillStyle = c[0]; mkRoundRect(ctx, -12, -23.5, 24, 3, 1.5); ctx.fill();
      // a bone picture at the bottom
      ctx.fillStyle = "#ffffff"; mkRoundRect(ctx, -10, 28, 20, 4, 2); ctx.fill(); for (const s of [-1, 1]) for (const t of [-1, 1]) { mkEllipse(ctx, s * 10, 30 + t * 2, 2.6, 2.6); ctx.fill(); }
    });
    mkaLine(ctx, bag, c[0], 1.6);
    mkaKibble(ctx, [[30, 36, 0.3, 0.2], [38, 34, 0.6, 0.5], [34, 40, 0.8, 0.9], [-36, 38, 0.5, 0.3]], c[2]);
    void rand;
  } },
  kibble: { c: ["#b8763a", "#2f8ac8"], draw(ctx, c, art, rand) {
    const front = mkaBowl(ctx, 0, 40, 13, 26, c[1], null);
    const list = []; for (let i = 0; i < 40; i++) { const a = rand() * MKA_TAU, d = Math.sqrt(rand()); list.push([Math.cos(a) * 34 * d, -2 + Math.sin(a) * 9 * d - (1 - d) * 10, rand(), rand()]); }
    list.sort((p, q) => p[1] - q[1]);
    mkaKibble(ctx, list, c[0]);
    front();
    // a paw print on the bowl
    ctx.fillStyle = "rgba(255,255,255,0.85)"; mkEllipse(ctx, 0, 14, 4.6, 3.6); ctx.fill();
    for (const [x, y] of [[-5, 8.5], [-1.8, 6.8], [1.8, 6.8], [5, 8.5]]) { mkEllipse(ctx, x, y, 1.5, 1.5); ctx.fill(); }
  } },
  fishbone: { c: ["#f2ece0", "#8aa8c8"], draw(ctx, c) {
    ctx.save(); ctx.rotate(-0.15);
    // head
    const head = () => { ctx.beginPath(); ctx.moveTo(-14, -16); ctx.bezierCurveTo(-30, -16, -44, -6, -44, 0); ctx.bezierCurveTo(-44, 6, -30, 16, -14, 16); ctx.quadraticCurveTo(-10, 0, -14, -16); ctx.closePath(); };
    mkaPaint(ctx, head, c[1], -28, 0, 18, { hi: 0.35 });
    ctx.fillStyle = "#ffffff"; mkEllipse(ctx, -30, -4, 4.4, 4.4); ctx.fill(); ctx.strokeStyle = "#2a2020"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-32, -6); ctx.lineTo(-28, -2); ctx.moveTo(-28, -6); ctx.lineTo(-32, -2); ctx.stroke();
    // spine and ribs
    const spine = () => { ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(28, 0); };
    spine(); ctx.strokeStyle = mkaC(c[0], -0.45); ctx.lineWidth = 5; ctx.stroke(); spine(); ctx.strokeStyle = c[0]; ctx.lineWidth = 3.4; ctx.stroke();
    for (let k = 0; k < 5; k++) { const x = -6 + k * 7, h = 14 - k * 1.8;
      const rib = () => { ctx.beginPath(); ctx.moveTo(x + 3, -h); ctx.quadraticCurveTo(x - 2, 0, x + 3, h); };
      rib(); ctx.strokeStyle = mkaC(c[0], -0.45); ctx.lineWidth = 3.6; ctx.stroke(); rib(); ctx.strokeStyle = c[0]; ctx.lineWidth = 2.2; ctx.stroke(); }
    // tail
    const tail = () => { ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(42, -12); ctx.quadraticCurveTo(38, 0, 42, 12); ctx.closePath(); };
    mkaPaint(ctx, tail, c[0], 34, 0, 12, { lw: 1.3 });
    ctx.restore();
  } },
  bone: { c: ["#f6eedc"], draw(ctx, c) {
    ctx.save(); ctx.rotate(-0.4);
    const p = () => { ctx.beginPath(); ctx.moveTo(-26, -6); ctx.lineTo(26, -6);
      ctx.arc(30, -10, 8, Math.PI * 0.75, Math.PI * 2.1); ctx.arc(32, 8, 8, -Math.PI * 0.4, Math.PI * 1.2); ctx.lineTo(-26, 6);
      ctx.arc(-30, 10, 8, -Math.PI * 0.25, Math.PI * 1.1); ctx.arc(-32, -8, 8, Math.PI * 0.6, Math.PI * 1.9 + 0.3); ctx.closePath(); };
    mkaPaint(ctx, p, c[0], -4, -2, 40, { hi: 0.35, lo: -0.3 });
    mkaHi(ctx, -10, -4, 16, 2, 0, 0.7); mkaHi(ctx, -34, -12, 4, 3, 0, 0.7);
    ctx.restore();
  } },
  seeds: { c: ["#e8c060", "#8a6a3a", "#c8402a"], draw(ctx, c, art, rand) {
    // a spray of millet and a little heap of mixed bird seeds
    ctx.save(); ctx.rotate(-0.5);
    ctx.strokeStyle = mkaC(c[0], -0.3); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 46); ctx.lineTo(0, -40); ctx.stroke();
    for (let i = 0; i < 110; i++) { const t = i / 110, y = -38 + t * 64, w = 5 * Math.sin(t * Math.PI) + 2.4; const x = (rand() - 0.5) * w * 2;
      ctx.fillStyle = mkaC(c[0], (rand() - 0.5) * 0.3); mkEllipse(ctx, x, y, 2, 1.7); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.5)"; mkEllipse(ctx, x - 0.6, y - 0.6, 0.6, 0.5); ctx.fill(); }
    ctx.restore();
    const heap = []; for (let i = 0; i < 60; i++) { const a = rand() * MKA_TAU, d = Math.sqrt(rand()); heap.push([14 + Math.cos(a) * 24 * d, 30 + Math.sin(a) * 8 * d - (1 - d) * 7, rand()]); }
    heap.sort((p, q) => p[1] - q[1]);
    for (const [x, y, r] of heap) { const col = r < 0.5 ? c[0] : r < 0.8 ? c[1] : r < 0.9 ? "#f2ece0" : c[2]; ctx.fillStyle = mkaC(col, -0.5, 0.5); mkEllipse(ctx, x + 0.4, y + 0.5, 2.2, 1.6, r * 5); ctx.fill();
      ctx.fillStyle = col; mkEllipse(ctx, x, y, 2, 1.5, r * 5); ctx.fill(); }
  } },
  toymouse: { c: ["#a8a8b0", "#f6a8b8"], draw(ctx, c) {
    // the tail
    ctx.strokeStyle = mkaC(c[1], -0.2); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(26, 12); ctx.bezierCurveTo(40, 14, 44, -4, 36, -12); ctx.bezierCurveTo(30, -18, 40, -28, 46, -24); ctx.stroke();
    const body = () => { ctx.beginPath(); ctx.moveTo(-36, 10); ctx.bezierCurveTo(-30, -10, -10, -22, 8, -18); ctx.bezierCurveTo(26, -14, 34, 4, 28, 16); ctx.quadraticCurveTo(0, 24, -32, 18); ctx.quadraticCurveTo(-38, 16, -36, 10); ctx.closePath(); };
    mkaPaint(ctx, body, c[0], -2, 0, 34, { hi: 0.3, lo: -0.35 });
    // felt stitches
    ctx.strokeStyle = mkaC(c[0], 0.5); ctx.lineWidth = 1; ctx.setLineDash([2.4, 2]); ctx.beginPath(); ctx.moveTo(-28, 4); ctx.bezierCurveTo(-20, -10, 0, -18, 16, -12); ctx.stroke(); ctx.setLineDash([]);
    // ear, eye, nose and whiskers
    const ear = mkaCirc(ctx, -12, -16, 8, 9, -0.3); mkaPaint(ctx, ear, c[0], -12, -16, 9, { lw: 1.2 });
    ctx.fillStyle = c[1]; mkEllipse(ctx, -12, -15, 5, 6, -0.3); ctx.fill();
    ctx.fillStyle = "#2a2020"; mkEllipse(ctx, -24, 0, 2, 2.2); ctx.fill(); ctx.fillStyle = "#ffffff"; mkEllipse(ctx, -24.6, -0.6, 0.7, 0.7); ctx.fill();
    ctx.fillStyle = c[1]; mkEllipse(ctx, -37, 10, 3, 2.6); ctx.fill();
    ctx.strokeStyle = "rgba(60,60,60,0.6)"; ctx.lineWidth = 0.8; for (const k of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo(-34, 10); ctx.lineTo(-44, 6 + k * 4); ctx.stroke(); }
  } },
  collar: { c: ["#d8343a", "#d8a640", "#c8ccd4"], draw(ctx, c) {
    // the band (back half, then front half), buckle and a tag
    const band = (half) => () => { ctx.beginPath(); ctx.ellipse(0, -2, 36, 20, 0, half ? 0 : Math.PI, half ? Math.PI : MKA_TAU); };
    band(0)(); ctx.strokeStyle = mkaC(c[0], -0.5); ctx.lineWidth = 11; ctx.stroke(); band(0)(); ctx.strokeStyle = mkaC(c[0], -0.25); ctx.lineWidth = 9; ctx.stroke();
    band(1)(); ctx.strokeStyle = mkaC(c[0], -0.5); ctx.lineWidth = 11; ctx.stroke(); band(1)(); ctx.strokeStyle = c[0]; ctx.lineWidth = 9; ctx.stroke();
    ctx.save(); ctx.translate(0, 1); band(1)(); ctx.strokeStyle = mkaC(c[0], 0.35, 0.7); ctx.lineWidth = 1.4; ctx.setLineDash([3, 2.5]); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    // the buckle on the left
    ctx.save(); ctx.translate(-30, 8); ctx.rotate(0.6);
    const bk = () => { ctx.beginPath(); ctx.rect(-6, -8, 12, 16); };
    bk(); ctx.strokeStyle = mkaC(c[2], -0.5); ctx.lineWidth = 3.4; ctx.stroke(); bk(); ctx.strokeStyle = c[2]; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.restore();
    // the ring and the tag
    ctx.strokeStyle = c[2]; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(0, 21, 4, 0, MKA_TAU); ctx.stroke();
    const tag = mkaCirc(ctx, 0, 32, 9, 9);
    mkaPaint(ctx, tag, c[1], 0, 32, 9, { hi: 0.5, lw: 1.2 });
    ctx.fillStyle = mkaC(c[1], -0.35); mkEllipse(ctx, 0, 34, 2.6, 2); ctx.fill();
    for (const [x, y] of [[-3, 30], [-1, 28.6], [1, 28.6], [3, 30]]) { mkEllipse(ctx, x, y, 0.9, 0.9); ctx.fill(); }
  } },
  leash: { c: ["#2f6aa3", "#c8ccd4"], draw(ctx, c) {
    // a coiled strap with a handle loop and a clip
    for (let i = 0; i < 4; i++) {
      const p = () => { ctx.beginPath(); ctx.ellipse(-4 + i * 4, 8 + i * 2, 30, 18, -0.2, 0, MKA_TAU); };
      p(); ctx.strokeStyle = mkaC(c[0], -0.5); ctx.lineWidth = 6.4; ctx.stroke(); p(); ctx.strokeStyle = mkaC(c[0], i % 2 ? 0 : 0.12); ctx.lineWidth = 5; ctx.stroke();
    }
    const handle = () => { ctx.beginPath(); ctx.moveTo(-20, -10); ctx.bezierCurveTo(-30, -34, -6, -44, 0, -24); };
    handle(); ctx.strokeStyle = mkaC(c[0], -0.5); ctx.lineWidth = 6.4; ctx.stroke(); handle(); ctx.strokeStyle = c[0]; ctx.lineWidth = 5; ctx.stroke();
    // the metal clip
    const strap = () => { ctx.beginPath(); ctx.moveTo(24, 18); ctx.quadraticCurveTo(34, 26, 36, 30); };
    strap(); ctx.strokeStyle = mkaC(c[0], -0.5); ctx.lineWidth = 6.4; ctx.stroke(); strap(); ctx.strokeStyle = c[0]; ctx.lineWidth = 5; ctx.stroke();
    const clip = () => { ctx.beginPath(); ctx.moveTo(36, 30); ctx.lineTo(40, 34); ctx.arc(42, 40, 5, -2, 2.6); ctx.lineTo(38, 38); };
    mkaMetalStroke(ctx, clip, c[1], 2.6);
  } },
  bed: { c: ["#8a6ad0", "#f6ead6", "#ffffff"], draw(ctx, c) {
    const outer = mkaCirc(ctx, 0, 8, 44, 26);
    mkaPaint(ctx, outer, c[0], 0, 4, 44, { hi: 0.3, lo: -0.35 });
    // the rim stitching and the soft cushion inside
    ctx.strokeStyle = mkaC(c[0], 0.35, 0.8); ctx.lineWidth = 1.2; ctx.setLineDash([3, 2.5]); mkEllipse(ctx, 0, 6, 38, 21); ctx.stroke(); ctx.setLineDash([]);
    const inner = mkaCirc(ctx, 0, 10, 30, 15);
    inner(); ctx.fillStyle = mkaC(c[0], -0.45); ctx.fill();
    const cush = mkaCirc(ctx, 0, 12, 27, 12);
    mkaPaint(ctx, cush, c[1], 0, 10, 27, { hi: 0.3, lo: -0.2, lw: 1.2 });
    ctx.fillStyle = mkaC(c[0], 0.1, 0.8); mkEllipse(ctx, 0, 13, 4.6, 3.2); ctx.fill();
    for (const [x, y] of [[-5, 8.4], [-1.8, 7], [1.8, 7], [5, 8.4]]) { mkEllipse(ctx, x, y, 1.5, 1.2); ctx.fill(); }
    mkaHi(ctx, -20, -6, 14, 4, -0.1, 0.5);
    void c[2];
  } },
  ball: { c: ["#d8e83a", "#ffffff"], draw(ctx, c, art, rand) {
    const p = mkaCirc(ctx, 0, 2, 32, 32);
    mkaPaint(ctx, p, c[0], 0, 2, 32, { hi: 0.4, lo: -0.4 });
    mkaClip(ctx, p, () => {
      for (let i = 0; i < 90; i++) { ctx.fillStyle = mkaC(c[0], rand() < 0.5 ? 0.25 : -0.2, 0.5); mkEllipse(ctx, -32 + rand() * 64, -30 + rand() * 64, 0.8, 0.8); ctx.fill(); }
      for (const [s, w, col] of [[1, 6, mkaC(c[0], -0.5, 0.25)], [1, 3.4, c[1]]]) {
        ctx.strokeStyle = col; ctx.lineWidth = w;
        ctx.beginPath(); ctx.arc(-34, 2, 26, -1.1, 1.1); ctx.stroke(); ctx.beginPath(); ctx.arc(34, 2, 26, Math.PI - 1.1, Math.PI + 1.1); ctx.stroke(); void s;
      }
    });
    mkaHi(ctx, -12, -12, 10, 6, -0.6, 0.55);
  } },
  scratcher: { c: ["#d8c08a", "#8a6ad0", "#f2a83a"], draw(ctx, c, art, rand) {
    const base = mkaBlock(ctx, -34, 26, 54, 9, 22, mkaC(c[1], 0.1), c[1], mkaC(c[1], -0.15), 1.3);
    void base;
    // the post wrapped in sisal rope
    const post = mkaBox(ctx, -12, -26, 20, 54, 2);
    post(); ctx.fillStyle = mkaCyl(ctx, -12, 8, c[0]); ctx.fill();
    mkaClip(ctx, post, () => { for (let y = -26; y < 30; y += 3) { ctx.strokeStyle = mkaC(c[0], -0.35, 0.8); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-14, y); ctx.lineTo(10, y + 2); ctx.stroke();
      ctx.strokeStyle = mkaC(c[0], 0.3, 0.6); ctx.beginPath(); ctx.moveTo(-14, y + 1.2); ctx.lineTo(10, y + 3.2); ctx.stroke(); } });
    mkaLine(ctx, post, c[0], 1.3);
    mkaBlock(ctx, -24, -32, 40, 7, 18, mkaC(c[1], 0.1), c[1], mkaC(c[1], -0.15), 1.3);
    // a pompom toy on a string
    ctx.strokeStyle = "#5a4a3a"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(14, -30); ctx.quadraticCurveTo(22, -16, 20, -4); ctx.stroke();
    const pom = mkaBlobPath(ctx, 20, 0, 6, 6, 0.35, 10, rand);
    mkaPaint(ctx, pom, c[2], 20, 0, 6, { lw: 1 });
  } },
  cage: { c: ["#f2c81e", "#d8a640", "#3fa84a"], draw(ctx, c) {
    const metal = c[1];
    // base tray
    const tray = () => { ctx.beginPath(); ctx.moveTo(-32, 28); ctx.lineTo(32, 28); ctx.lineTo(30, 38); ctx.lineTo(-30, 38); ctx.closePath(); };
    tray(); ctx.fillStyle = mkaCyl(ctx, -32, 32, metal); ctx.fill(); mkaLine(ctx, tray, metal, 1.3);
    // the perch and a little bird
    ctx.strokeStyle = "#8a5a2a"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-24, 10); ctx.lineTo(24, 10); ctx.stroke();
    const bird = () => { ctx.beginPath(); ctx.moveTo(-10, 6); ctx.bezierCurveTo(-12, -6, -4, -12, 2, -10); ctx.bezierCurveTo(8, -8, 10, 0, 6, 6); ctx.lineTo(14, 10); ctx.lineTo(4, 8); ctx.closePath(); };
    mkaPaint(ctx, bird, c[0], -2, -2, 12, { hi: 0.4, lw: 1.1 });
    ctx.fillStyle = mkaC(c[2], 0); ctx.beginPath(); ctx.moveTo(-2, -2); ctx.quadraticCurveTo(6, -2, 8, 4); ctx.quadraticCurveTo(0, 4, -2, -2); ctx.fill();
    ctx.fillStyle = "#f28a1e"; ctx.beginPath(); ctx.moveTo(-10, -6); ctx.lineTo(-14, -4); ctx.lineTo(-10, -3); ctx.fill();
    ctx.fillStyle = "#1a1a1a"; mkEllipse(ctx, -6, -6, 1.2, 1.2); ctx.fill();
    // bars and the dome
    ctx.lineCap = "round";
    for (let k = -6; k <= 6; k++) { const x = k * 5; const bar = () => { ctx.beginPath(); ctx.moveTo(x, 28); ctx.lineTo(x, -6); ctx.quadraticCurveTo(x * 0.9, -26 + Math.abs(k) * 0.4, x * 0.15, -34); };
      bar(); ctx.strokeStyle = mkaC(metal, -0.45); ctx.lineWidth = 1.8; ctx.stroke(); bar(); ctx.strokeStyle = mkaC(metal, Math.abs(k) < 3 ? 0.25 : 0); ctx.lineWidth = 1.1; ctx.stroke(); }
    for (const y of [-6, 18]) { const r = () => { ctx.beginPath(); ctx.moveTo(-30, y); ctx.lineTo(30, y); }; mkaMetalStroke(ctx, r, metal, 2.2); }
    const ring = () => { ctx.beginPath(); ctx.arc(0, -40, 5, 0, MKA_TAU); };
    mkaMetalStroke(ctx, ring, metal, 2);
  } },
};
MK_ART.petstuff = mkaKind(MKA_PET, "bone");
