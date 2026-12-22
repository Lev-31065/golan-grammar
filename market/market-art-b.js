// market-art-b.js — MARKET TRADERS: item pictures drawn by code, part B (Daniel 2026-12-22: "all of the visuals need to be
// WAY better including the items"). Kinds here: jewelry, coin, note (banknotes), pottery, glass, textile, clothes, furniture,
// book, toy, object, art. Each one is MK_ART[kind] = function (ctx, size, art, rand): it draws CENTERED on (0, 0), inside a
// size × size box, with its own soft shadow. Every drawing works in a 100 × 100 box (-50 … 50) and is scaled to `size`.
// Light comes from the top-left; a gentle dark outline; rich gradients; small details. Unknown type → a generic picture.
// Loads AFTER market-draw.js, market-art.js and market-art-a.js (uses MK_WOOD_COLORS from market-art-a.js if it is there).

// ---------- Small helpers (all names start with mkb so they never clash with other files) ----------

let mkbU = 1;                                            // how many pixels one of our 100-box units is (set per drawing)
const mkbLW = (k) => Math.max(k, 0.85 / mkbU);           // a line width that never gets thinner than ~1 pixel

// "#abc" / "#aabbcc" → [r, g, b]
function mkbRGB(hex) {
  let s = String(hex || "#888888").replace("#", "");
  if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
  const n = /^[0-9a-f]{6}$/i.test(s) ? parseInt(s, 16) : 0x888888;
  return [n >> 16, (n >> 8) & 255, n & 255];
}
// A color made lighter (amount > 0) or darker (amount < 0), as "#rrggbb" (so it can be changed again).
function mkbTone(hex, amount) {
  const c = mkbRGB(hex), to = amount > 0 ? 255 : 0, k = Math.min(1, Math.abs(amount || 0));
  return "#" + c.map((v) => Math.round(v + (to - v) * k).toString(16).padStart(2, "0")).join("");
}
// Two colors mixed (t = 0 → a, 1 → b).
function mkbMix(a, b, t) {
  const p = mkbRGB(a), q = mkbRGB(b);
  return "#" + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
function mkbA(hex, a) { const c = mkbRGB(hex); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; }
// Pick color i from art.c, else the default.
function mkbC(art, i, def) { const c = art && art.c; return (c && c[i] && /^#/.test(c[i])) ? c[i] : def; }

// A soft round shadow on the ground under the item.
function mkbShadow(ctx, w, y, a, x) {
  ctx.save();
  ctx.translate(x || 2, y);
  ctx.scale(1, 0.24);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, w);
  const k = a || 0.34;
  g.addColorStop(0, `rgba(35,25,15,${k})`); g.addColorStop(0.55, `rgba(35,25,15,${k * 0.6})`); g.addColorStop(1, "rgba(35,25,15,0)");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, w, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
// The gentle dark outline (of the current path).
function mkbLine(ctx, k, col) { ctx.strokeStyle = col || "rgba(28,18,10,0.42)"; ctx.lineWidth = mkbLW(k || 1.6); ctx.stroke(); }
// Fill the current path, then outline it.
function mkbPaint(ctx, fill, k, col) { ctx.fillStyle = fill; ctx.fill(); mkbLine(ctx, k, col); }

function mkbLin(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const s of stops) g.addColorStop(s[0], s[1]);
  return g;
}
// Round-body shading (a cylinder seen from the side): dark edges, a bright stripe left of the middle.
function mkbCyl(ctx, x0, x1, hex, k) {
  k = k == null ? 1 : k;
  return mkbLin(ctx, x0, 0, x1, 0, [[0, mkbTone(hex, -0.42 * k)], [0.2, mkbTone(hex, 0.05 * k)], [0.33, mkbTone(hex, 0.32 * k)],
    [0.5, hex], [0.82, mkbTone(hex, -0.22 * k)], [1, mkbTone(hex, -0.48 * k)]]);
}
// Ball shading: lit from the top-left.
function mkbBall(ctx, x, y, r, hex) {
  const g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.08);
  g.addColorStop(0, mkbTone(hex, 0.55)); g.addColorStop(0.3, mkbTone(hex, 0.12)); g.addColorStop(0.75, hex); g.addColorStop(1, mkbTone(hex, -0.45));
  return g;
}
// Top-to-bottom shading.
function mkbVert(ctx, y0, y1, hex, k) {
  k = k == null ? 1 : k;
  return mkbLin(ctx, 0, y0, 0, y1, [[0, mkbTone(hex, 0.22 * k)], [0.55, hex], [1, mkbTone(hex, -0.3 * k)]]);
}
// A soft white shine.
function mkbShine(ctx, x, y, rx, ry, rot, a) {
  ctx.fillStyle = `rgba(255,255,255,${a == null ? 0.45 : a})`;
  mkEllipse(ctx, x, y, rx, ry, rot || 0); ctx.fill();
}
// A twinkle (4-pointed star of light).
function mkbSparkle(ctx, x, y, r, a) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = `rgba(255,255,255,${a == null ? 0.95 : a})`;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.12, -r * 0.12, r, 0); ctx.quadraticCurveTo(r * 0.12, r * 0.12, 0, r);
  ctx.quadraticCurveTo(-r * 0.12, r * 0.12, -r, 0); ctx.quadraticCurveTo(-r * 0.12, -r * 0.12, 0, -r);
  ctx.fill();
  ctx.restore();
}
// A smooth curve through points (Catmull-Rom). closed = loop back to the start.
function mkbCurve(ctx, pts, closed, noBegin) {
  const n = pts.length;
  if (!noBegin) ctx.beginPath();
  if (n < 2) return;
  const P = (i) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  ctx.moveTo(pts[0][0], pts[0][1]);
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
  if (closed) ctx.closePath();
}
// A round pot/vase shape from its half-profile: [[y, halfWidth], ...] from the top down. The bottom curves a little
// (we see it from slightly above), and extra points keep the corners from curling.
function mkbLathe(ctx, prof, bulge) {
  const b = bulge == null ? 0.16 : bulge;
  const f = prof[0], l = prof[prof.length - 1];
  const right = prof.map((p) => [p[1], p[0]]);
  const left = prof.slice().reverse().map((p) => [-p[1], p[0]]);
  const bottom = [[l[1] * 0.55, l[0] + l[1] * b * 0.75], [0, l[0] + l[1] * b], [-l[1] * 0.55, l[0] + l[1] * b * 0.75]];
  const top = [[-f[1] * 0.4, f[0]], [f[1] * 0.4, f[0]]];
  mkbCurve(ctx, right.concat(bottom, left, top), true);
}
function mkbPoly(ctx, pts) {
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath();
}
function mkbStar(ctx, x, y, r, r2, n, rot) {
  ctx.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const a = (rot || -Math.PI / 2) + i * Math.PI / n, rr = i % 2 ? r2 : r;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
}
function mkbHeart(ctx, x, y, s) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.9);
  ctx.bezierCurveTo(x - s * 1.25, y + s * 0.05, x - s * 0.8, y - s * 0.95, x, y - s * 0.38);
  ctx.bezierCurveTo(x + s * 0.8, y - s * 0.95, x + s * 1.25, y + s * 0.05, x, y + s * 0.9);
  ctx.closePath();
}
// A thick curved stroke along points (for handles, cords, straps).
function mkbRope(ctx, pts, w, col, outline) {
  mkbCurve(ctx, pts, false);
  if (outline !== false) { ctx.strokeStyle = "rgba(28,18,10,0.45)"; ctx.lineWidth = w + mkbLW(1.6) * 1.2; ctx.stroke(); }
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
}
// Text that fits.
function mkbText(ctx, txt, x, y, px, col, font, align) {
  ctx.font = `${font || "bold"} ${px}px ${font && /serif|Georgia/.test(font) ? "" : "Arial, sans-serif"}`.replace(/\s+$/, "");
  ctx.textAlign = align || "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = col;
  ctx.fillText(String(txt), x, y);
}
// Each kind's drawing works in a 100 × 100 box; this scales it to the real size (mkDrawArt catches any error).
function mkbKind(fn) {
  const draw = function (ctx, size, art, rand) {
    mkbU = size / 100;
    ctx.save();
    ctx.scale(mkbU, mkbU);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    try { fn(ctx, art || {}, rand || Math.random); }
    finally { ctx.restore(); }
  };
  draw.raw = fn;   // the drawing itself, already in the 100-box (for one kind to borrow another's picture)
  return draw;
}

// ---------- Metals ----------
// [shine, light, middle, dark]
const MKB_METAL = {
  silver: ["#ffffff", "#dfe5ee", "#a9b3c2", "#5f6878"],
  gold: ["#fff6c4", "#f6cd52", "#cf9526", "#7d5010"],
  copper: ["#ffe0c4", "#e9996a", "#b4623a", "#68311a"],
  brass: ["#fff4c0", "#e2c065", "#b08f34", "#6a5418"],
  bronze: ["#f6d3a0", "#c4955a", "#8d6234", "#4f3418"],
  nickel: ["#ffffff", "#d3d5cf", "#9c9e97", "#5c5d58"],
  iron: ["#c9ced4", "#8a9098", "#5d636b", "#30343a"],
  steel: ["#f4f7fa", "#c3cad3", "#8a929d", "#4a515b"],
  leather: ["#d9a070", "#a8693e", "#7a4524", "#432210"],
};
function mkbMetalSet(m) {
  if (MKB_METAL[m]) return MKB_METAL[m];
  if (/^#/.test(String(m))) return [mkbTone(m, 0.75), mkbTone(m, 0.3), m, mkbTone(m, -0.5)];
  return MKB_METAL.silver;
}
// A shiny metal gradient across a box (diagonal bands of light and dark: what makes metal look like metal).
function mkbMetal(ctx, x0, y0, x1, y1, m) {
  const s = mkbMetalSet(m);
  return mkbLin(ctx, x0, y0, x1, y1, [[0, s[1]], [0.18, s[0]], [0.36, s[1]], [0.55, s[2]], [0.74, s[3]], [0.88, s[2]], [1, s[1]]]);
}

// A gem: art.stone may be a color ("#2a7fd4") or a whole stone picture ({shape, c, pat, gloss}) drawn small.
function mkbGem(ctx, x, y, r, stone, cut) {
  if (stone && typeof stone === "object") {
    ctx.save();
    // a bright little cup behind it so it sits in the setting
    mkDrawStone(ctx, x, y + r * 0.1, r * 2.5, stone, "gem" + String(stone.c || "") + (stone.pat || "") + (stone.shape || ""));
    ctx.restore();
    return;
  }
  const c = /^#/.test(String(stone)) ? stone : "#2f86d6";
  ctx.save();
  ctx.translate(x, y);
  if (cut === "oval") ctx.scale(0.8, 1.05);
  // body: dark rim, bright heart
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2);
  const g = ctx.createRadialGradient(-r * 0.15, -r * 0.2, r * 0.05, 0, 0, r);
  g.addColorStop(0, mkbTone(c, 0.6)); g.addColorStop(0.45, mkbTone(c, 0.1)); g.addColorStop(0.85, mkbTone(c, -0.3)); g.addColorStop(1, mkbTone(c, -0.55));
  ctx.fillStyle = g; ctx.fill();
  // facets: an octagon table and lines to the edge
  const t = r * 0.5;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8; ctx.lineTo(Math.cos(a) * t, Math.sin(a) * t); }
  ctx.closePath();
  ctx.fillStyle = mkbA(mkbTone(c, 0.45), 0.55); ctx.fill();
  ctx.strokeStyle = mkbA(mkbTone(c, 0.7), 0.6); ctx.lineWidth = mkbLW(r * 0.06);
  ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8; ctx.moveTo(Math.cos(a) * t, Math.sin(a) * t); ctx.lineTo(Math.cos(a) * r * 0.97, Math.sin(a) * r * 0.97); }
  ctx.strokeStyle = mkbA(mkbTone(c, -0.5), 0.35); ctx.stroke();
  // a dark facet bottom-right, a glint top-left
  ctx.fillStyle = mkbA(mkbTone(c, -0.6), 0.35);
  ctx.beginPath(); ctx.moveTo(t * 0.4, t); ctx.lineTo(r * 0.9, r * 0.35); ctx.lineTo(r * 0.35, r * 0.9); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.strokeStyle = mkbA(mkbTone(c, -0.65), 0.7); ctx.lineWidth = mkbLW(r * 0.09); ctx.stroke();
  ctx.restore();
  mkbSparkle(ctx, x - r * 0.35, y - r * 0.38, r * 0.55);
}
// A metal cup (bezel) holding a gem.
function mkbSetting(ctx, x, y, r, m, stone, prongs) {
  const s = mkbMetalSet(m);
  ctx.beginPath(); ctx.arc(x, y, r * 1.22, 0, Math.PI * 2);
  mkbPaint(ctx, mkbMetal(ctx, x - r, y - r, x + r, y + r, m), 1.3);
  ctx.beginPath(); ctx.arc(x, y, r * 1.04, 0, Math.PI * 2);
  ctx.fillStyle = s[3]; ctx.fill();
  if (prongs) {
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + i * Math.PI / 2;
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * r * 0.98, y + Math.sin(a) * r * 0.98, r * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = s[1]; ctx.fill();
    }
  }
  mkbGem(ctx, x, y, r, stone);
  if (prongs) {
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + i * Math.PI / 2;
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92, r * 0.15, 0, Math.PI * 2);
      ctx.fillStyle = s[0]; ctx.fill(); ctx.strokeStyle = mkbA(s[3], 0.6); ctx.lineWidth = mkbLW(0.6); ctx.stroke();
    }
  }
}
// Points along a path: f(t) → [x, y], t = 0 … 1.
function mkbAlong(f, n) { const out = []; for (let i = 0; i < n; i++) out.push(f(n === 1 ? 0.5 : i / (n - 1))); return out; }
// A chain along a path: little links, one flat, one edge-on.
function mkbChain(ctx, f, n, m, link) {
  const s = mkbMetalSet(m);
  const L = link || 4;
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), p = f(t), q = f(Math.min(1, t + 0.01)), o = f(Math.max(0, t - 0.01));
      const a = Math.atan2(q[1] - o[1], q[0] - o[0]);
      ctx.beginPath();
      if (i % 2) ctx.ellipse(p[0], p[1], L * 0.62, L * 0.36, a, 0, Math.PI * 2);
      else { ctx.moveTo(p[0] - Math.cos(a) * L * 0.6, p[1] - Math.sin(a) * L * 0.6); ctx.lineTo(p[0] + Math.cos(a) * L * 0.6, p[1] + Math.sin(a) * L * 0.6); }
      ctx.strokeStyle = pass ? (i % 2 ? s[1] : s[0]) : s[3];
      ctx.lineWidth = pass ? mkbLW(L * 0.28) : mkbLW(L * 0.28) + mkbLW(1.1);
      ctx.stroke();
    }
  }
}
// A string of beads along a path (colors cycle).
function mkbBeads(ctx, f, n, r, cols, sizes) {
  const pts = mkbAlong(f, n);
  ctx.strokeStyle = "rgba(60,45,30,0.6)"; ctx.lineWidth = mkbLW(0.8);
  mkbCurve(ctx, pts, false); ctx.stroke();
  pts.forEach((p, i) => {
    const rr = r * (sizes ? sizes(i, n) : 1), col = cols[i % cols.length];
    ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, Math.PI * 2);
    ctx.fillStyle = mkbBall(ctx, p[0], p[1], rr, col); ctx.fill();
    ctx.strokeStyle = mkbA(mkbTone(col, -0.6), 0.5); ctx.lineWidth = mkbLW(0.7); ctx.stroke();
    mkbShine(ctx, p[0] - rr * 0.35, p[1] - rr * 0.4, rr * 0.3, rr * 0.18, -0.6, 0.7);
  });
}

// ---------- Little emblems used on jewelry, coins and objects ----------

function mkbHamsa(ctx, x, y, s) {
  ctx.beginPath();
  ctx.moveTo(x - s * 0.62, y + s * 0.15);
  ctx.lineTo(x - s * 0.62, y - s * 0.35); ctx.quadraticCurveTo(x - s * 0.62, y - s * 0.55, x - s * 0.47, y - s * 0.55);
  ctx.quadraticCurveTo(x - s * 0.36, y - s * 0.55, x - s * 0.36, y - s * 0.4);
  ctx.lineTo(x - s * 0.36, y - s * 0.62); ctx.quadraticCurveTo(x - s * 0.36, y - s * 0.82, x - s * 0.21, y - s * 0.82);
  ctx.quadraticCurveTo(x - s * 0.08, y - s * 0.82, x - s * 0.08, y - s * 0.62);
  ctx.lineTo(x - s * 0.08, y - s * 0.78); ctx.quadraticCurveTo(x - s * 0.08, y - s * 0.97, x + s * 0.06, y - s * 0.97);
  ctx.quadraticCurveTo(x + s * 0.2, y - s * 0.97, x + s * 0.2, y - s * 0.78);
  ctx.lineTo(x + s * 0.2, y - s * 0.62); ctx.quadraticCurveTo(x + s * 0.2, y - s * 0.82, x + s * 0.35, y - s * 0.82);
  ctx.quadraticCurveTo(x + s * 0.48, y - s * 0.82, x + s * 0.48, y - s * 0.62);
  ctx.lineTo(x + s * 0.48, y - s * 0.35); ctx.quadraticCurveTo(x + s * 0.48, y - s * 0.55, x + s * 0.62, y - s * 0.55);
  ctx.quadraticCurveTo(x + s * 0.76, y - s * 0.55, x + s * 0.76, y - s * 0.35);
  ctx.lineTo(x + s * 0.62, y + s * 0.15);
  ctx.quadraticCurveTo(x + s * 0.55, y + s * 0.8, x + s * 0.07, y + s * 0.85);
  ctx.quadraticCurveTo(x - s * 0.55, y + s * 0.8, x - s * 0.62, y + s * 0.15);
  ctx.closePath();
}
function mkbDavid(ctx, x, y, s, w) {
  ctx.lineWidth = w;
  for (let k = 0; k < 2; k++) {
    ctx.beginPath();
    for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + k * Math.PI + i * Math.PI * 2 / 3; ctx.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); }
    ctx.closePath(); ctx.stroke();
  }
}
// The evil eye (nazar): blue glass, white, light blue, dark middle.
function mkbEye(ctx, x, y, r) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, x, y, r, "#1d4fb8"); ctx.fill(); mkbLine(ctx, 1);
  ctx.beginPath(); ctx.arc(x, y, r * 0.62, 0, Math.PI * 2); ctx.fillStyle = "#f6f8fb"; ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r * 0.44, 0, Math.PI * 2); ctx.fillStyle = "#5fb8ec"; ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r * 0.22, 0, Math.PI * 2); ctx.fillStyle = "#0d1830"; ctx.fill();
  mkbShine(ctx, x - r * 0.4, y - r * 0.45, r * 0.3, r * 0.16, -0.7, 0.65);
}

// A pendant/charm emblem made of metal (or glass for the eye).
function mkbEmblem(ctx, sym, x, y, s, m, stone) {
  const met = (path) => { path(); mkbPaint(ctx, mkbMetal(ctx, x - s, y - s, x + s, y + s, m), 1.3); };
  if (sym === "hamsa") {
    met(() => mkbHamsa(ctx, x, y, s));
    const st = mkbMetalSet(m);
    ctx.strokeStyle = mkbA(st[3], 0.5); ctx.lineWidth = mkbLW(s * 0.05);
    mkbHamsa(ctx, x, y + s * 0.04, s * 0.78); ctx.stroke();
    if (stone) mkbGem(ctx, x + s * 0.06, y + s * 0.2, s * 0.24, stone); else mkbEye(ctx, x + s * 0.06, y + s * 0.2, s * 0.26);
  } else if (sym === "star" || sym === "david") {
    ctx.strokeStyle = mkbMetalSet(m)[3]; mkbDavid(ctx, x + 0.6, y + 0.8, s * 0.9, s * 0.24);
    ctx.strokeStyle = mkbMetal(ctx, x - s, y - s, x + s, y + s, m); mkbDavid(ctx, x, y, s * 0.9, s * 0.17);
    if (stone) mkbGem(ctx, x, y, s * 0.25, stone);
  } else if (sym === "heart") {
    met(() => mkbHeart(ctx, x, y, s * 0.85));
    if (stone) mkbGem(ctx, x, y + s * 0.05, s * 0.3, stone);
  } else if (sym === "chai") {
    met(() => { ctx.beginPath(); ctx.arc(x, y, s * 0.85, 0, Math.PI * 2); });
    ctx.font = `bold ${s * 1.05}px "Times New Roman", serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = mkbMetalSet(m)[3]; ctx.fillText("חי", x + 0.6, y + s * 0.08 + 0.7);
    ctx.fillStyle = mkbMetalSet(m)[0]; ctx.fillText("חי", x, y + s * 0.08);
  } else if (sym === "eye") {
    met(() => { ctx.beginPath(); ctx.arc(x, y, s * 0.92, 0, Math.PI * 2); });
    mkbEye(ctx, x, y, s * 0.78);
  } else if (sym === "moon") {
    met(() => { ctx.beginPath(); ctx.arc(x, y, s * 0.85, 0.6, Math.PI * 2 - 0.6, false); ctx.arc(x + s * 0.38, y, s * 0.6, Math.PI * 2 - 1.1, 1.1, true); ctx.closePath(); });
  } else if (sym === "pomegranate") {
    met(() => { ctx.beginPath(); ctx.arc(x, y + s * 0.15, s * 0.7, 0, Math.PI * 2); });
    met(() => mkbPoly(ctx, [[x - s * 0.3, y - s * 0.45], [x - s * 0.36, y - s * 0.85], [x - s * 0.12, y - s * 0.6], [x, y - s * 0.9], [x + s * 0.12, y - s * 0.6], [x + s * 0.36, y - s * 0.85], [x + s * 0.3, y - s * 0.45]]));
    if (stone) mkbGem(ctx, x, y + s * 0.15, s * 0.3, stone);
  } else {
    // a teardrop
    met(() => { ctx.beginPath(); ctx.moveTo(x, y - s * 0.95); ctx.bezierCurveTo(x + s * 0.9, y - s * 0.1, x + s * 0.75, y + s * 0.85, x, y + s * 0.85); ctx.bezierCurveTo(x - s * 0.75, y + s * 0.85, x - s * 0.9, y - s * 0.1, x, y - s * 0.95); ctx.closePath(); });
    if (stone) mkbGem(ctx, x, y + s * 0.25, s * 0.34, stone);
  }
}

// ---------- Jewelry ----------
// type: ring|pendant|necklace|earrings|bracelet|anklet|brooch|charm|beads|chain|cufflinks|tiara
// metal: silver|gold|copper|brass|leather|bead · stone: a color or a stone picture · c: bead colors · sym (extra, optional):
// hamsa|star|heart|chai|eye|moon|pomegranate (what a pendant/charm is shaped like)

MK_ART.jewelry = mkbKind(function (ctx, art, rand) {
  const type = art.type || "ring";
  let m = art.metal || "silver";
  const cord = m === "leather", beady = m === "bead";
  if (cord || beady) m = art.metal2 || "silver";
  const stone = art.stone;
  const beadCols = art.c && art.c.length ? art.c : ["#2aa6c9", "#f2f2ee", "#d84a3a", "#e8b53a"];
  const ms = mkbMetalSet(m);
  const strand = (f, n, r) => {
    if (beady) mkbBeads(ctx, f, n, r || 3.2, beadCols);
    else if (cord) { const pts = mkbAlong(f, 24); mkbRope(ctx, pts, 3.2, "#7a4524"); ctx.strokeStyle = "rgba(255,210,160,0.35)"; ctx.lineWidth = mkbLW(1); mkbCurve(ctx, pts, false); ctx.stroke(); }
    else mkbChain(ctx, f, n, m, 3.6);
  };

  if (type === "ring") {
    mkbShadow(ctx, 34, 40);
    const cx = 0, cy = 14, rx = 27, ry = 21;
    // back of the band (darker), then the front (shiny)
    ctx.lineWidth = 8.5;
    ctx.strokeStyle = ms[3]; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 7; ctx.strokeStyle = mkbLin(ctx, -rx, 0, rx, 0, [[0, ms[2]], [0.5, ms[3]], [1, ms[2]]]);
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, Math.PI, Math.PI * 2); ctx.stroke();
    if (beady) {
      mkbBeads(ctx, (t) => [cx + Math.cos(t * Math.PI * 2) * rx, cy + Math.sin(t * Math.PI * 2) * ry], 22, 3.6, beadCols);
    } else {
      ctx.lineWidth = 9.5; ctx.strokeStyle = "rgba(28,18,10,0.45)";
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI); ctx.stroke();
      ctx.lineWidth = 8; ctx.strokeStyle = mkbMetal(ctx, -rx, cy - ry, rx, cy + ry, m);
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI); ctx.stroke();
      ctx.lineWidth = mkbLW(1.4); ctx.strokeStyle = mkbA(ms[0], 0.9);
      ctx.beginPath(); ctx.ellipse(cx, cy, rx + 2, ry + 2, 0, 0.5, 1.6); ctx.stroke();
    }
    if (stone || art.sym) {
      // the setting stands up from the band
      ctx.beginPath(); ctx.moveTo(-9, -7); ctx.lineTo(9, -7); ctx.lineTo(5, -1); ctx.lineTo(-5, -1); ctx.closePath();
      mkbPaint(ctx, mkbMetal(ctx, -9, -8, 9, 0, m), 1.2);
      if (art.sym) mkbEmblem(ctx, art.sym, 0, -17, 13, m, stone);
      else mkbSetting(ctx, 0, -17, 12.5, m, stone, typeof stone !== "object");
    } else if (!beady) {
      mkbSparkle(ctx, -18, 24, 5);
    }
    return;
  }

  if (type === "pendant" || type === "charm") {
    mkbShadow(ctx, 22, 42);
    const big = type === "pendant";
    const py = big ? 14 : 8, s = big ? 22 : 24;
    if (big) {
      strand((t) => [-36 + t * 36, -44 + Math.sin(t * Math.PI * 0.5) * 50 - t * t * 0], 13);
      strand((t) => [36 - t * 36, -44 + Math.sin(t * Math.PI * 0.5) * 50], 13);
    }
    // the little ring (bail) it hangs from
    ctx.beginPath(); ctx.ellipse(0, py - s - 4, 4, 5.5, 0, 0, Math.PI * 2);
    ctx.strokeStyle = ms[3]; ctx.lineWidth = 3.4; ctx.stroke(); ctx.strokeStyle = ms[1]; ctx.lineWidth = 2.2; ctx.stroke();
    if (!big) {
      // a lobster clasp above the charm
      ctx.beginPath(); ctx.ellipse(0, py - s - 14, 3.6, 6, 0, 0, Math.PI * 2); mkbPaint(ctx, mkbMetal(ctx, -4, py - s - 20, 4, py - s - 8, m), 1);
    }
    const sym = art.sym || (big ? (stone ? null : "drop") : "heart");
    if (!art.sym && stone && big) mkbSetting(ctx, 0, py, 14, m, stone, false);
    else mkbEmblem(ctx, sym, 0, py, s, m, stone);
    mkbSparkle(ctx, -s * 0.45, py - s * 0.45, 5);
    return;
  }

  if (type === "necklace" || type === "beads") {
    mkbShadow(ctx, 38, 40);
    const loop = (t) => { const a = t * Math.PI * 2; return [Math.sin(a) * 36, -6 - Math.cos(a) * 28 + (1 - Math.abs(Math.cos(a / 2))) * 0 + Math.max(0, -Math.cos(a)) * 6]; };
    if (type === "beads" || beady) {
      const cols = type === "beads" && !art.c ? ["#d99a2b", "#c7741c", "#e6b54a"] : beadCols;
      mkbBeads(ctx, loop, 34, type === "beads" ? 3.9 : 3.4, cols);
      if (type === "beads") {
        // a tassel at the bottom
        const tc = cols[1] || cols[0];
        ctx.beginPath(); ctx.arc(0, 32, 4.6, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 0, 32, 4.6, tc); ctx.fill(); mkbLine(ctx, 1);
        for (let i = -4; i <= 4; i++) { ctx.strokeStyle = i % 2 ? mkbTone(tc, -0.3) : mkbTone(tc, 0.15); ctx.lineWidth = mkbLW(1.5); ctx.beginPath(); ctx.moveTo(i * 0.6, 35); ctx.lineTo(i * 1.4, 46); ctx.stroke(); }
      } else if (stone) mkbSetting(ctx, 0, 30, 7.5, m, stone, false);
    } else {
      // back part fainter, front part shiny; the stone hangs in the middle
      ctx.globalAlpha = 0.65; strand((t) => loop(0.72 + t * 0.56 > 1 ? 0.72 + t * 0.56 - 1 : 0.72 + t * 0.56), 18); ctx.globalAlpha = 1;
      strand((t) => loop(0.28 + t * 0.44), 30);
      if (stone || art.sym) {
        ctx.beginPath(); ctx.ellipse(0, 26, 3, 4, 0, 0, Math.PI * 2); ctx.strokeStyle = ms[2]; ctx.lineWidth = 2; ctx.stroke();
        if (art.sym) mkbEmblem(ctx, art.sym, 0, 38, 9, m, stone); else mkbSetting(ctx, 0, 36, 8, m, stone, false);
      } else {
        for (const k of [-1, 0, 1]) { ctx.beginPath(); ctx.arc(k * 10, 21 - Math.abs(k) * 2, 2.8, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, k * 10, 21, 2.8, "#f4f1ea"); ctx.fill(); }
      }
    }
    return;
  }

  if (type === "earrings") {
    mkbShadow(ctx, 36, 42);
    for (const k of [-1, 1]) {
      ctx.save();
      ctx.translate(k * 17, k > 0 ? 3 : -2);
      if (k > 0) ctx.scale(0.94, 0.94);
      // hook
      ctx.beginPath(); ctx.moveTo(0, -18); ctx.bezierCurveTo(0, -38, -12, -38, -10, -26);
      ctx.strokeStyle = ms[3]; ctx.lineWidth = 3.2; ctx.stroke(); ctx.strokeStyle = ms[1]; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -16, 3.2, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 0, -16, 3.2, ms[1]); ctx.fill();
      if (beady) {
        mkbBeads(ctx, (t) => [0, -11 + t * 30], 5, 3.4, beadCols, (i, n) => 0.7 + i / n * 0.6);
      } else if (art.sym) {
        mkbEmblem(ctx, art.sym, 0, 2, 12, m, stone);
      } else {
        ctx.strokeStyle = ms[2]; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(0, -6); ctx.stroke();
        if (stone) mkbSetting(ctx, 0, 4, 9, m, stone, false);
        else mkbEmblem(ctx, "drop", 0, 6, 12, m, null);
        ctx.beginPath(); ctx.arc(0, 18, 2.4, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 0, 18, 2.4, ms[1]); ctx.fill();
      }
      ctx.restore();
    }
    return;
  }

  if (type === "bracelet" || type === "anklet") {
    mkbShadow(ctx, 40, 38);
    const rx = 36, ry = type === "anklet" ? 18 : 20, cy = 10;
    const back = (t) => { const a = Math.PI + t * Math.PI; return [Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
    const front = (t) => { const a = t * Math.PI; return [Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
    if (type === "anklet" || cord) {
      ctx.globalAlpha = 0.7; strand(back, 22); ctx.globalAlpha = 1;
      strand(front, 24);
      if (type === "anklet") {
        // little charms hanging from the front
        for (let i = 1; i <= 5; i++) {
          const p = front(i / 6);
          ctx.strokeStyle = ms[2]; ctx.lineWidth = mkbLW(1.2); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], p[1] + 5); ctx.stroke();
          if (stone && i === 3) mkbGem(ctx, p[0], p[1] + 9, 4.2, stone);
          else if (i % 2) { ctx.beginPath(); ctx.arc(p[0], p[1] + 8, 3, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, p[0], p[1] + 8, 3, ms[1]); ctx.fill(); mkbLine(ctx, 0.8); }
          else { mkbHeart(ctx, p[0], p[1] + 8, 3); ctx.fillStyle = beadCols[i % beadCols.length]; ctx.fill(); }
        }
      } else if (stone) mkbSetting(ctx, 0, cy + ry, 6, "silver", stone, false);
      return;
    }
    if (beady) {
      mkbBeads(ctx, back, 14, 4.2, beadCols.map((c) => mkbTone(c, -0.2)));
      mkbBeads(ctx, front, 15, 5, beadCols);
      if (stone) mkbGem(ctx, 0, cy + ry, 6, stone);
      return;
    }
    // a bangle: a wide shiny band
    ctx.lineWidth = 9; ctx.strokeStyle = mkbLin(ctx, -rx, 0, rx, 0, [[0, ms[2]], [0.5, ms[3]], [1, ms[2]]]);
    ctx.beginPath(); ctx.ellipse(0, cy, rx, ry, 0, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 11; ctx.strokeStyle = "rgba(28,18,10,0.45)"; ctx.beginPath(); ctx.ellipse(0, cy, rx, ry, 0, 0, Math.PI); ctx.stroke();
    ctx.lineWidth = 9.5; ctx.strokeStyle = mkbMetal(ctx, -rx, cy - ry, rx, cy + ry * 1.5, m); ctx.beginPath(); ctx.ellipse(0, cy, rx, ry, 0, 0, Math.PI); ctx.stroke();
    ctx.lineWidth = mkbLW(1.3); ctx.strokeStyle = mkbA(ms[0], 0.95); ctx.beginPath(); ctx.ellipse(0, cy - 2.5, rx, ry, 0, 0.25, 1.3); ctx.stroke();
    // engraved dots
    for (let i = 1; i < 12; i++) { const p = front(i / 12); if (Math.abs(p[0]) < 8 && stone) continue; ctx.beginPath(); ctx.arc(p[0], p[1], 0.9, 0, Math.PI * 2); ctx.fillStyle = ms[3]; ctx.fill(); }
    if (stone) { const ns = typeof stone === "object" ? 1 : 3; for (let i = 0; i < ns; i++) { const p = front(ns === 1 ? 0.5 : 0.32 + i * 0.18); mkbSetting(ctx, p[0], p[1], ns === 1 ? 7 : 4.6, m, stone, false); } }
    return;
  }

  if (type === "brooch") {
    mkbShadow(ctx, 30, 38);
    // the pin behind
    ctx.strokeStyle = ms[3]; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-34, 14); ctx.lineTo(34, -2); ctx.stroke();
    ctx.strokeStyle = ms[1]; ctx.lineWidth = 1.2; ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      ctx.save(); ctx.translate(Math.cos(a) * 15, Math.sin(a) * 15); ctx.rotate(a);
      mkEllipse(ctx, 0, 0, 13, 7.5); mkbPaint(ctx, mkbMetal(ctx, -12, -8, 12, 8, m), 1.2);
      ctx.strokeStyle = mkbA(ms[3], 0.5); ctx.lineWidth = mkbLW(0.8); ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.stroke();
      ctx.restore();
    }
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4 + Math.PI / 8;
      const px = Math.cos(a) * 21, py = Math.sin(a) * 21;
      ctx.beginPath(); ctx.arc(px, py, 3.4, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, px, py, 3.4, beady ? beadCols[i % beadCols.length] : "#f3eee4"); ctx.fill(); mkbLine(ctx, 0.8);
    }
    mkbSetting(ctx, 0, 0, 10, m, stone || "#b3243a", typeof stone !== "object");
    return;
  }

  if (type === "chain") {
    mkbShadow(ctx, 38, 36);
    mkbChain(ctx, (t) => { const a = t * Math.PI * 2 * 1.75; const r = 30 - t * 12; return [Math.cos(a) * r + t * 6, 8 + Math.sin(a) * r * 0.5 - t * 4]; }, 70, m, 4.4);
    mkbChain(ctx, (t) => [16 + t * 22, 2 + t * 26 - Math.sin(t * Math.PI) * 6], 12, m, 4.4);
    // clasp at the end
    ctx.beginPath(); ctx.ellipse(39, 31, 3.5, 5.5, -0.4, 0, Math.PI * 2); mkbPaint(ctx, mkbMetal(ctx, 35, 26, 43, 36, m), 1);
    return;
  }

  if (type === "cufflinks") {
    mkbShadow(ctx, 38, 38);
    for (const k of [-1, 1]) {
      const x = k * 18, y = k > 0 ? 6 : -4;
      // the post and the toggle under it
      ctx.fillStyle = ms[3]; ctx.fillRect(x - 2, y + 6, 4, 12);
      mkRoundRect(ctx, x - 9, y + 16, 18, 5, 2.5); mkbPaint(ctx, mkbMetal(ctx, x - 9, y + 16, x + 9, y + 21, m), 1);
      mkRoundRect(ctx, x - 14, y - 14, 28, 24, 6); mkbPaint(ctx, mkbMetal(ctx, x - 14, y - 14, x + 14, y + 10, m), 1.4);
      mkRoundRect(ctx, x - 10, y - 10, 20, 16, 4); ctx.strokeStyle = mkbA(ms[3], 0.55); ctx.lineWidth = mkbLW(1); ctx.stroke();
      if (stone) mkbGem(ctx, x, y - 2, 6.5, stone);
      else { ctx.fillStyle = beadCols[0]; mkRoundRect(ctx, x - 8, y - 8, 16, 12, 3); ctx.fill(); mkbShine(ctx, x - 3, y - 5, 4, 1.6, 0, 0.6); }
    }
    return;
  }

  if (type === "tiara") {
    mkbShadow(ctx, 40, 36);
    const peaks = [[-34, 4, 6], [-22, -8, 10], [-11, -16, 13], [0, -28, 20], [11, -16, 13], [22, -8, 10], [34, 4, 6]];
    // the band
    ctx.beginPath(); ctx.moveTo(-42, 22); ctx.quadraticCurveTo(0, 0, 42, 22); ctx.lineTo(40, 28); ctx.quadraticCurveTo(0, 7, -40, 28); ctx.closePath();
    mkbPaint(ctx, mkbMetal(ctx, -40, 0, 40, 30, m), 1.4);
    // the points (filigree arches)
    for (const p of peaks) {
      const by = 12 + Math.abs(p[0]) * 0.22;
      ctx.beginPath(); ctx.moveTo(p[0] - 7, by + 2); ctx.quadraticCurveTo(p[0] - 4, p[1] + 6, p[0], p[1]); ctx.quadraticCurveTo(p[0] + 4, p[1] + 6, p[0] + 7, by + 2);
      ctx.strokeStyle = "rgba(28,18,10,0.4)"; ctx.lineWidth = 4.2; ctx.stroke();
      ctx.strokeStyle = mkbMetal(ctx, p[0] - 7, p[1], p[0] + 7, by, m); ctx.lineWidth = 2.8; ctx.stroke();
    }
    for (const p of peaks) {
      const col = typeof stone === "string" ? stone : stone ? null : "#e8f4ff";
      if (p[2] === 20 && stone && typeof stone === "object") mkbSetting(ctx, p[0], p[1], 6.5, m, stone, false);
      else mkbGem(ctx, p[0], p[1], p[2] * 0.3, col || "#e8f4ff");
    }
    for (let i = -5; i <= 5; i++) { const x = i * 7, y = 17 + x * x * 0.0045 * 1.1; ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fillStyle = "#fbf8f0"; ctx.fill(); }
    return;
  }

  // unknown → a ring
  MK_ART.jewelry.raw(ctx, Object.assign({}, art, { type: "ring" }), rand);
});

// ---------- Coins ----------
// metal: silver|gold|bronze|copper|nickel|brass · sym: palm|menorah|lyre|eagle|star|david|grapes|pomegranate|head|tree|ship|
// number|owl|hole|slot · worn: 0..1 (old coins look old!) · shape: round|irregular|square · value: "1", "10" …

// The picture on a coin, drawn in the current fill/stroke color (called 3 times to make it look raised).
function mkbCoinSym(ctx, sym, s, rand) {
  const st = () => ctx.stroke(), fl = () => ctx.fill();
  ctx.lineWidth = s * 0.09;
  if (sym === "palm") {
    ctx.beginPath(); ctx.moveTo(-s * 0.05, s * 0.85); ctx.quadraticCurveTo(s * 0.1, s * 0.2, 0, -s * 0.35); ctx.lineWidth = s * 0.12; st();
    ctx.lineWidth = s * 0.08;
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.48;
      ctx.beginPath(); ctx.moveTo(0, -s * 0.38);
      ctx.quadraticCurveTo(Math.cos(a) * s * 0.45, -s * 0.38 + Math.sin(a) * s * 0.45 - s * 0.12, Math.cos(a) * s * 0.78, -s * 0.38 + Math.sin(a) * s * 0.55 + s * 0.22); st();
    }
    for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(k * s * (0.14 + i * 0.05), -s * 0.18 + i * s * 0.1, s * 0.07, 0, Math.PI * 2); fl(); }
  } else if (sym === "menorah") {
    ctx.beginPath(); ctx.moveTo(0, -s * 0.55); ctx.lineTo(0, s * 0.45); st();
    for (let k = 1; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(-k * s * 0.2, -s * 0.55); ctx.quadraticCurveTo(-k * s * 0.2, s * 0.15 * k / 3 + s * 0.05, 0, s * 0.05 + k * s * 0.04); ctx.quadraticCurveTo(k * s * 0.2, s * 0.05 + k * s * 0.05, k * s * 0.2, -s * 0.55); st(); }
    ctx.beginPath(); ctx.moveTo(-s * 0.3, s * 0.72); ctx.lineTo(0, s * 0.42); ctx.lineTo(s * 0.3, s * 0.72); st();
    for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.ellipse(k * s * 0.2, -s * 0.66, s * 0.05, s * 0.09, 0, 0, Math.PI * 2); fl(); }
  } else if (sym === "lyre") {
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * s * 0.15, s * 0.6); ctx.bezierCurveTo(k * s * 0.7, s * 0.45, k * s * 0.05, -s * 0.3, k * s * 0.45, -s * 0.7); ctx.lineWidth = s * 0.12; st(); }
    ctx.lineWidth = s * 0.08; ctx.beginPath(); ctx.moveTo(-s * 0.36, -s * 0.42); ctx.lineTo(s * 0.36, -s * 0.42); st();
    mkRoundRect(ctx, -s * 0.28, s * 0.5, s * 0.56, s * 0.2, s * 0.05); fl();
    ctx.lineWidth = s * 0.04; for (let i = -1.5; i <= 1.5; i++) { ctx.beginPath(); ctx.moveTo(i * s * 0.09, -s * 0.42); ctx.lineTo(i * s * 0.09, s * 0.5); st(); }
  } else if (sym === "eagle") {
    mkEllipse(ctx, 0, s * 0.05, s * 0.16, s * 0.38); fl();
    ctx.beginPath(); ctx.arc(0, -s * 0.4, s * 0.13, 0, Math.PI * 2); fl();
    ctx.beginPath(); ctx.moveTo(s * 0.1, -s * 0.42); ctx.lineTo(s * 0.26, -s * 0.36); ctx.lineTo(s * 0.1, -s * 0.32); fl();
    for (const k of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(k * s * 0.1, -s * 0.15);
      ctx.quadraticCurveTo(k * s * 0.5, -s * 0.65, k * s * 0.82, -s * 0.45);
      for (let i = 0; i < 4; i++) ctx.lineTo(k * s * (0.78 - i * 0.14), -s * (0.3 - i * 0.12) + (i % 2) * s * 0.0);
      ctx.lineTo(k * s * 0.12, s * 0.15); ctx.closePath(); fl();
    }
    ctx.beginPath(); ctx.moveTo(-s * 0.18, s * 0.4); ctx.lineTo(0, s * 0.7); ctx.lineTo(s * 0.18, s * 0.4); fl();
  } else if (sym === "star") {
    mkbStar(ctx, 0, 0, s * 0.75, s * 0.3, 5); fl();
  } else if (sym === "david") {
    mkbDavid(ctx, 0, 0, s * 0.7, s * 0.12);
  } else if (sym === "grapes") {
    ctx.beginPath(); ctx.moveTo(0, -s * 0.55); ctx.lineTo(s * 0.05, -s * 0.8); st();
    ctx.beginPath(); ctx.moveTo(s * 0.05, -s * 0.6); ctx.quadraticCurveTo(s * 0.55, -s * 0.85, s * 0.5, -s * 0.4); ctx.quadraticCurveTo(s * 0.3, -s * 0.45, s * 0.05, -s * 0.6); fl();
    const rows = [3, 4, 3, 2, 1];
    rows.forEach((n, j) => { for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.arc((i - (n - 1) / 2) * s * 0.24, -s * 0.38 + j * s * 0.22, s * 0.12, 0, Math.PI * 2); fl(); } });
  } else if (sym === "pomegranate") {
    ctx.beginPath(); ctx.moveTo(0, s * 0.8); ctx.lineTo(0, -s * 0.05); st();
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, s * 0.4); ctx.quadraticCurveTo(k * s * 0.4, s * 0.3, k * s * 0.45, -s * 0.05); st(); ctx.beginPath(); ctx.arc(k * s * 0.45, -s * 0.18, s * 0.15, 0, Math.PI * 2); fl(); }
    ctx.beginPath(); ctx.arc(0, -s * 0.3, s * 0.3, 0, Math.PI * 2); fl();
    mkbPoly(ctx, [[-s * 0.15, -s * 0.52], [-s * 0.2, -s * 0.78], [-s * 0.05, -s * 0.62], [0, -s * 0.82], [s * 0.05, -s * 0.62], [s * 0.2, -s * 0.78], [s * 0.15, -s * 0.52]]); fl();
  } else if (sym === "head") {
    ctx.beginPath();
    ctx.moveTo(-s * 0.35, s * 0.75); ctx.quadraticCurveTo(-s * 0.3, s * 0.3, -s * 0.48, 0);
    ctx.bezierCurveTo(-s * 0.6, -s * 0.55, -s * 0.15, -s * 0.85, s * 0.2, -s * 0.62);
    ctx.quadraticCurveTo(s * 0.32, -s * 0.48, s * 0.3, -s * 0.3); ctx.lineTo(s * 0.45, -s * 0.12); ctx.lineTo(s * 0.32, -s * 0.06);
    ctx.quadraticCurveTo(s * 0.36, s * 0.04, s * 0.3, s * 0.1); ctx.quadraticCurveTo(s * 0.32, s * 0.2, s * 0.22, s * 0.26);
    ctx.quadraticCurveTo(s * 0.06, s * 0.36, s * 0.08, s * 0.5); ctx.quadraticCurveTo(s * 0.35, s * 0.6, s * 0.45, s * 0.78);
    ctx.closePath(); fl();
  } else if (sym === "tree") {
    ctx.lineWidth = s * 0.14; ctx.beginPath(); ctx.moveTo(0, s * 0.8); ctx.lineTo(0, -s * 0.1); st();
    for (const p of [[0, -s * 0.35, 0.42], [-s * 0.3, -s * 0.1, 0.3], [s * 0.3, -s * 0.1, 0.3], [0, -s * 0.62, 0.25]]) { ctx.beginPath(); ctx.arc(p[0], p[1], s * p[2], 0, Math.PI * 2); fl(); }
  } else if (sym === "ship") {
    ctx.beginPath(); ctx.moveTo(-s * 0.75, s * 0.15); ctx.quadraticCurveTo(-s * 0.4, s * 0.5, 0, s * 0.48); ctx.quadraticCurveTo(s * 0.5, s * 0.48, s * 0.78, s * 0.05); ctx.lineTo(-s * 0.75, s * 0.15); fl();
    ctx.lineWidth = s * 0.07; ctx.beginPath(); ctx.moveTo(0, s * 0.2); ctx.lineTo(0, -s * 0.75); st();
    ctx.beginPath(); ctx.moveTo(-s * 0.4, -s * 0.65); ctx.quadraticCurveTo(0, -s * 0.5, s * 0.4, -s * 0.65); ctx.lineTo(s * 0.35, -s * 0.05); ctx.quadraticCurveTo(0, s * 0.05, -s * 0.35, -s * 0.05); ctx.closePath(); fl();
    ctx.lineWidth = s * 0.05; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-s * 0.45 + i * s * 0.2, s * 0.4); ctx.lineTo(-s * 0.55 + i * s * 0.2, s * 0.7); st(); }
  } else if (sym === "owl") {
    mkEllipse(ctx, 0, s * 0.1, s * 0.4, s * 0.58); fl();
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * s * 0.32, -s * 0.3); ctx.lineTo(k * s * 0.4, -s * 0.62); ctx.lineTo(k * s * 0.12, -s * 0.38); fl(); }
    ctx.beginPath(); ctx.moveTo(s * 0.4, -s * 0.5); ctx.quadraticCurveTo(s * 0.75, -s * 0.6, s * 0.75, -s * 0.2); st();
    ctx.beginPath(); ctx.ellipse(s * 0.62, -s * 0.48, s * 0.1, s * 0.05, -0.5, 0, Math.PI * 2); fl();
  } else if (sym === "leaf") {
    ctx.beginPath(); ctx.moveTo(0, -s * 0.8); ctx.quadraticCurveTo(s * 0.6, -s * 0.2, 0, s * 0.65); ctx.quadraticCurveTo(-s * 0.6, -s * 0.2, 0, -s * 0.8); fl();
  }
}

MK_ART.coin = mkbKind(function (ctx, art, rand) {
  const metal = art.metal || (art.c && art.c[0]) || "silver";
  const worn = Math.max(0, Math.min(1, art.worn || 0));
  const shape = art.shape || (worn > 0.6 ? "irregular" : "round");
  const sym = art.sym || (art.value ? "number" : "star");
  const base = mkbMetalSet(metal);
  // old coins: duller and browner (bronze/copper get green patina)
  const dull = (c) => mkbMix(c, metal === "bronze" || metal === "copper" ? "#6b5a3a" : "#8a8070", worn * 0.45);
  const s = base.map(dull);
  const R = 37, th = 5.5;
  const pts = [];
  if (shape === "irregular") for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, k = 1 + (rand() - 0.5) * 0.14; pts.push([Math.cos(a) * R * k, Math.sin(a) * R * 0.98 * k]); }
  const outline = (dy) => {
    if (shape === "irregular") { ctx.beginPath(); const q = pts.map((p) => [p[0], p[1] + dy]); mkbCurve(ctx, q, true); }
    else if (shape === "square") mkRoundRect(ctx, -R * 0.88, -R * 0.88 + dy, R * 1.76, R * 1.76, R * 0.25);
    else { ctx.beginPath(); ctx.arc(0, dy, R, 0, Math.PI * 2); }
    if (sym === "hole") { ctx.moveTo(7, dy); ctx.arc(0, dy, 7, 0, Math.PI * 2, true); }
  };
  mkbShadow(ctx, 40, 40);
  // the edge (thickness)
  outline(th - 3);
  ctx.fillStyle = mkbLin(ctx, -R, 0, R, 0, [[0, s[3]], [0.3, s[2]], [0.6, s[3]], [1, mkbTone(s[3], -0.3)]]);
  ctx.fill("evenodd"); mkbLine(ctx, 1.4);
  if (shape === "round" && worn < 0.5) {
    ctx.save(); outline(th - 3); ctx.clip("evenodd");
    ctx.strokeStyle = mkbA(s[3], 0.6); ctx.lineWidth = mkbLW(0.7);
    for (let i = 0; i < 60; i++) { const a = Math.PI * 0.05 + i / 60 * Math.PI * 0.9; ctx.beginPath(); ctx.moveTo(Math.cos(a) * R, Math.sin(a) * R - 3); ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R + th - 3); ctx.stroke(); }
    ctx.restore();
  }
  // the face
  outline(-3);
  const g = ctx.createRadialGradient(-R * 0.4, -R * 0.5, R * 0.05, 0, -3, R * 1.1);
  g.addColorStop(0, s[0]); g.addColorStop(0.35, s[1]); g.addColorStop(0.8, s[2]); g.addColorStop(1, s[3]);
  ctx.fillStyle = g; ctx.fill("evenodd");
  ctx.save(); outline(-3); ctx.clip("evenodd");
  // a band of light across (metal shine), weaker when worn
  ctx.fillStyle = mkbLin(ctx, -R, -R, R, R, [[0.25, "rgba(255,255,255,0)"], [0.38, `rgba(255,255,255,${0.35 * (1 - worn)})`], [0.5, "rgba(255,255,255,0)"]]);
  ctx.fillRect(-R, -R - 3, R * 2, R * 2);
  ctx.translate(0, -3);
  // rim: raised ring (new coins) or a dotted border (ancient)
  if (shape === "irregular" || worn > 0.55) {
    ctx.fillStyle = mkbA(s[3], 0.55 * (1 - worn * 0.4));
    const ox = (rand() - 0.5) * 6, oy = (rand() - 0.5) * 6;
    for (let i = 0; i < 34; i++) { const a = i / 34 * Math.PI * 2; ctx.beginPath(); ctx.arc(ox + Math.cos(a) * R * 0.82, oy + Math.sin(a) * R * 0.82, 1.3, 0, Math.PI * 2); ctx.fill(); }
  } else if (shape === "square") {
    mkRoundRect(ctx, -R * 0.75, -R * 0.75, R * 1.5, R * 1.5, R * 0.18); ctx.strokeStyle = mkbA(s[3], 0.6); ctx.lineWidth = 1.8; ctx.stroke();
    mkRoundRect(ctx, -R * 0.75 - 0.8, -R * 0.75 - 0.8, R * 1.5, R * 1.5, R * 0.18); ctx.strokeStyle = mkbA(s[0], 0.7); ctx.lineWidth = 1; ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(0, 0, R * 0.86, 0, Math.PI * 2); ctx.strokeStyle = mkbA(s[3], 0.65); ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(-0.6, -0.7, R * 0.86, 0, Math.PI * 2); ctx.strokeStyle = mkbA(s[0], 0.8); ctx.lineWidth = 1; ctx.stroke();
  }
  // the raised picture: shadow, light edge, then the face of it
  const relief = (fn) => {
    ctx.globalAlpha = 1 - worn * 0.5;
    ctx.save(); ctx.translate(0.9, 1.1); ctx.fillStyle = ctx.strokeStyle = mkbA(s[3], 0.9); fn(); ctx.restore();
    ctx.save(); ctx.translate(-0.7, -0.8); ctx.fillStyle = ctx.strokeStyle = s[0]; fn(); ctx.restore();
    ctx.fillStyle = ctx.strokeStyle = mkbMix(s[1], s[2], 0.45); fn();
    ctx.globalAlpha = 1;
  };
  const val = art.value != null ? String(art.value) : "";
  const big = sym === "number" || sym === "hole" || sym === "slot";
  if (sym === "slot") {
    // a token (like the old Israeli phone "asimon"): grooves across
    for (const y of [-7, 7]) { mkRoundRect(ctx, -22, y - 1.6, 44, 3.2, 1.6); ctx.fillStyle = s[3]; ctx.fill(); ctx.fillStyle = mkbA(s[0], 0.6); ctx.fillRect(-21, y + 1, 42, 0.9); }
  } else if (!big) {
    ctx.save(); if (val) ctx.translate(0, -4); relief(() => mkbCoinSym(ctx, sym, R * (val ? 0.52 : 0.62), rand)); ctx.restore();
  }
  if (val) {
    const px = sym === "hole" ? 13 : big ? (val.length > 2 ? 20 : val.length > 1 ? 26 : 32) : 10;
    const y = big ? (sym === "hole" ? -19 : 1) : R * 0.62;
    relief(() => { ctx.font = `bold ${px}px Georgia, serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(val, 0, y); });
    if (sym === "hole") relief(() => { ctx.font = `bold ${px * 0.75}px Georgia, serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(val, 0, 19); });
  } else if (sym === "number") relief(() => mkbCoinSym(ctx, "star", R * 0.5, rand));
  // wear: scratches and patina
  if (worn > 0) {
    ctx.strokeStyle = mkbA(s[0], 0.35 * worn); ctx.lineWidth = mkbLW(0.6);
    for (let i = 0; i < 3 + worn * 6; i++) { const x = (rand() - 0.5) * R * 1.6, y = (rand() - 0.5) * R * 1.6, a = rand() * 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); ctx.stroke(); }
    const pat = metal === "bronze" || metal === "copper" ? "#4f8a6e" : "#5a5040";
    for (let i = 0; i < worn * 9; i++) { ctx.fillStyle = mkbA(pat, 0.18 + rand() * 0.25); mkEllipse(ctx, (rand() - 0.5) * R * 1.7, (rand() - 0.5) * R * 1.7, 3 + rand() * 7, 2 + rand() * 5, rand() * 3); ctx.fill(); }
  }
  ctx.restore();
  outline(-3); mkbLine(ctx, 1.5);
  if (worn < 0.4) { mkbShine(ctx, -R * 0.42, -R * 0.55, R * 0.3, R * 0.11, -0.6, 0.5); mkbSparkle(ctx, R * 0.5, -R * 0.55, 6); }
});

// ---------- Banknotes ----------
// c: [main, accent] · value: "50" · pat: portrait|building|bird|flower

MK_ART.note = mkbKind(function (ctx, art, rand) {
  const main = mkbC(art, 0, "#86c49a"), acc = mkbC(art, 1, mkbTone(main, -0.55));
  const val = art.value != null ? String(art.value) : "100";
  const pat = art.pat || "portrait";
  const W = 84, H = 46;
  mkbShadow(ctx, 44, 34);
  const paper = (x, y, rot, front) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    mkRoundRect(ctx, -W / 2, -H / 2, W, H, 2.5);
    ctx.fillStyle = mkbLin(ctx, -W / 2, -H / 2, W / 2, H / 2, [[0, mkbTone(main, 0.45)], [0.5, mkbTone(main, 0.15)], [1, mkbTone(main, -0.08)]]);
    ctx.fill(); mkbLine(ctx, 1.2);
    if (!front) { ctx.restore(); return; }
    ctx.save(); mkRoundRect(ctx, -W / 2, -H / 2, W, H, 2.5); ctx.clip();
    // guilloche: fine wavy security lines
    ctx.strokeStyle = mkbA(acc, 0.22); ctx.lineWidth = mkbLW(0.5);
    for (let k = 0; k < 9; k++) { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const xx = -W / 2 + i * W / 40; ctx.lineTo(xx, -H / 2 + 4 + k * 4.8 + Math.sin(i * 0.6 + k) * 1.6); } ctx.stroke(); }
    // a rosette
    ctx.strokeStyle = mkbA(acc, 0.35);
    for (let k = 0; k < 12; k++) { ctx.beginPath(); ctx.ellipse(-22, 2, 10, 4, k * Math.PI / 12, 0, Math.PI * 2); ctx.stroke(); }
    // watermark window
    ctx.fillStyle = "rgba(255,255,255,0.35)"; mkEllipse(ctx, -22, 2, 8, 10); ctx.fill();
    // security thread
    ctx.strokeStyle = mkbA(acc, 0.55); ctx.lineWidth = mkbLW(1.1); ctx.setLineDash([2.5, 1.8]);
    ctx.beginPath(); ctx.moveTo(-6, -H / 2); ctx.lineTo(-6, H / 2); ctx.stroke(); ctx.setLineDash([]);
    // the picture
    ctx.save(); ctx.translate(20, 2);
    mkEllipse(ctx, 0, 0, 15, 17); ctx.fillStyle = mkbA(mkbTone(main, 0.5), 0.7); ctx.fill();
    ctx.strokeStyle = mkbA(acc, 0.7); ctx.lineWidth = mkbLW(1); ctx.stroke();
    ctx.fillStyle = mkbA(acc, 0.85); ctx.strokeStyle = mkbA(acc, 0.85);
    if (pat === "building") {
      ctx.fillRect(-10, 2, 20, 9); ctx.beginPath(); ctx.arc(0, 2, 7, Math.PI, 0); ctx.fill();
      ctx.fillStyle = mkbTone(main, 0.4); for (let i = -2; i <= 2; i++) ctx.fillRect(i * 4 - 1, 4, 2, 7);
    } else if (pat === "bird") {
      ctx.beginPath(); ctx.moveTo(-11, -3); ctx.quadraticCurveTo(-4, -10, 0, -1); ctx.quadraticCurveTo(4, -10, 11, -5); ctx.quadraticCurveTo(4, -4, 1, 4); ctx.quadraticCurveTo(-3, -4, -11, -3); ctx.fill();
    } else if (pat === "flower") {
      for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; mkEllipse(ctx, Math.cos(a) * 5, Math.sin(a) * 5, 4.5, 2.6, a); ctx.fill(); }
      ctx.fillStyle = mkbTone(main, 0.5); ctx.beginPath(); ctx.arc(0, 0, 2.5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(0, -4, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-11, 15); ctx.quadraticCurveTo(-10, 2, 0, 3); ctx.quadraticCurveTo(10, 2, 11, 15); ctx.fill();
      ctx.strokeStyle = mkbA(mkbTone(main, 0.6), 0.5); ctx.lineWidth = mkbLW(0.5);
      for (let i = -10; i < 10; i += 2) { ctx.beginPath(); ctx.moveTo(i, 3); ctx.lineTo(i + 4, 15); ctx.stroke(); }
    }
    ctx.restore();
    // border and value
    ctx.strokeStyle = mkbA(acc, 0.8); ctx.lineWidth = mkbLW(1.2); mkRoundRect(ctx, -W / 2 + 2.5, -H / 2 + 2.5, W - 5, H - 5, 1.5); ctx.stroke();
    const px = val.length > 3 ? 9 : val.length > 2 ? 11 : 13;
    ctx.font = `bold ${px}px Georgia, serif`; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillStyle = mkbA(mkbTone(main, 0.7), 0.9); ctx.fillText(val, -W / 2 + 5.6, -H / 2 + 4.6);
    ctx.fillStyle = acc; ctx.fillText(val, -W / 2 + 5, -H / 2 + 4);
    ctx.textAlign = "right"; ctx.textBaseline = "bottom"; ctx.font = `bold ${px * 0.75}px Georgia, serif`;
    ctx.fillText(val, W / 2 - 5, H / 2 - 4);
    // a little serial number in red
    ctx.fillStyle = "rgba(180,40,40,0.75)"; ctx.font = "bold 4px Arial"; ctx.textAlign = "left"; ctx.fillText("A" + Math.floor(rand() * 9e6 + 1e6), -W / 2 + 6, H / 2 - 4);
    // the fold line
    ctx.fillStyle = mkbLin(ctx, -3, 0, 3, 0, [[0, "rgba(0,0,0,0)"], [0.5, "rgba(0,0,0,0.08)"], [0.51, "rgba(255,255,255,0.18)"], [1, "rgba(255,255,255,0)"]]);
    ctx.fillRect(-3, -H / 2, 6, H);
    ctx.restore();
    ctx.restore();
  };
  paper(-3, -6, -0.16, false);
  paper(2, 4, -0.05, true);
});

// ---------- Pottery ----------
// type: vase|jug|bowl|plate|cup|mug|teapot|oillamp|amphora|pot|tile|figurine|pitcher · c: [glaze, paint, accent]
// pat: armenian (Jerusalem's painted Armenian ceramics: white with cobalt, turquoise, green and yellow birds, flowers and vines)|
// talavera|stripes|dots|floral|plain|ancient|bluewhite|geometric

// The colors of each painting style: glaze, main paint, accent, 2 more, the fine dark outline.
function mkbPotColors(art, type) {
  const pat = art.pat || "plain";
  const earthy = type === "oillamp" || type === "amphora" || type === "jug" || type === "pot";
  const d = {
    armenian: ["#f8f3e7", "#1f4c9c", "#2a9d96", "#4a8c3a", "#e9b22c", "#2a2238"],
    talavera: ["#f7f1e2", "#1c3d96", "#f09a1c", "#3f8a3a", "#d4402a", "#1a2450"],
    bluewhite: ["#f7f8f4", "#1d3f8c", "#5c7fc4", "#1d3f8c", "#9fb4e0", "#16285a"],
    ancient: ["#c0703e", "#2e1d14", "#ead2ac", "#8a3a1e", "#2e1d14", "#3a2416"],
    geometric: ["#f2ead8", "#1f5f8a", "#d8642a", "#2a8a7a", "#e8b84a", "#2a2a2a"],
    plain: [earthy ? "#c4743f" : "#3f8f86", "#2a4a6a", "#e8d8b0", "#5a8a3a", "#e8b84a", "#2a2a2a"],
  }[pat] || ["#efe4cc", "#2a6fb0", "#d0702a", "#4a8c3a", "#e8b84a", "#2a2a2a"];
  const c = d.slice();
  for (let i = 0; i < 3; i++) c[i] = mkbC(art, i, c[i]);
  return { glaze: c[0], paint: c[1], acc: c[2], green: c[3], yellow: c[4], ink: c[5], pat, matte: pat === "ancient" || (pat === "plain" && earthy && !art.c) };
}

// Little painted motifs (drawn at (0, 0), size s).
function mkbLeaf(ctx, x, y, s, rot, col, ink) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * 0.5, -s * 0.45, s, 0); ctx.quadraticCurveTo(s * 0.5, s * 0.45, 0, 0);
  ctx.fillStyle = col; ctx.fill();
  if (ink) { ctx.strokeStyle = ink; ctx.lineWidth = mkbLW(s * 0.08); ctx.stroke(); }
  ctx.restore();
}
function mkbRosette(ctx, x, y, s, k, petal, mid, dot, ink) {
  for (let i = 0; i < k; i++) {
    const a = i * Math.PI * 2 / k;
    mkEllipse(ctx, x + Math.cos(a) * s * 0.55, y + Math.sin(a) * s * 0.55, s * 0.45, s * 0.26, a);
    ctx.fillStyle = i % 2 && k > 6 ? mid : petal; ctx.fill();
    if (ink) { ctx.strokeStyle = ink; ctx.lineWidth = mkbLW(s * 0.07); ctx.stroke(); }
  }
  ctx.beginPath(); ctx.arc(x, y, s * 0.3, 0, Math.PI * 2); ctx.fillStyle = dot; ctx.fill();
  if (ink) { ctx.strokeStyle = ink; ctx.lineWidth = mkbLW(s * 0.07); ctx.stroke(); }
}
function mkbTulip(ctx, x, y, s, col, leaf, ink) {
  ctx.strokeStyle = leaf; ctx.lineWidth = mkbLW(s * 0.12);
  ctx.beginPath(); ctx.moveTo(x, y + s); ctx.quadraticCurveTo(x - s * 0.1, y + s * 0.4, x, y); ctx.stroke();
  mkbLeaf(ctx, x, y + s * 0.7, s * 0.6, -0.7, leaf, ink); mkbLeaf(ctx, x, y + s * 0.6, s * 0.6, Math.PI + 0.7, leaf, ink);
  ctx.beginPath(); ctx.moveTo(x - s * 0.38, y - s * 0.55); ctx.lineTo(x - s * 0.15, y - s * 0.25); ctx.lineTo(x, y - s * 0.62); ctx.lineTo(x + s * 0.15, y - s * 0.25); ctx.lineTo(x + s * 0.38, y - s * 0.55);
  ctx.quadraticCurveTo(x + s * 0.42, y + s * 0.05, x, y + s * 0.05); ctx.quadraticCurveTo(x - s * 0.42, y + s * 0.05, x - s * 0.38, y - s * 0.55); ctx.closePath();
  ctx.fillStyle = col; ctx.fill(); if (ink) { ctx.strokeStyle = ink; ctx.lineWidth = mkbLW(s * 0.07); ctx.stroke(); }
}
// The Armenian bird: turquoise body, cobalt wing with yellow scallops, a long three-feather tail, a crest.
function mkbBird(ctx, x, y, s, P, flip) {
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
  const ink = P.ink, lw = mkbLW(s * 0.05);
  ctx.lineWidth = lw; ctx.strokeStyle = ink;
  // tail feathers
  const tails = [[-0.95, 0.55, P.green], [-1.05, 0.15, P.paint], [-0.85, 0.85, P.yellow]];
  for (const t of tails) {
    ctx.beginPath(); ctx.moveTo(-s * 0.3, s * 0.12);
    ctx.quadraticCurveTo(s * t[0] * 0.6, s * t[1] * 0.4, s * t[0], s * t[1]);
    ctx.quadraticCurveTo(s * t[0] * 0.55, s * t[1] * 0.9, -s * 0.2, s * 0.28); ctx.closePath();
    ctx.fillStyle = t[2]; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(s * t[0] * 0.88, s * t[1] * 0.9, s * 0.07, 0, Math.PI * 2); ctx.fillStyle = P.paint; ctx.fill();
  }
  // body
  ctx.beginPath(); ctx.moveTo(-s * 0.42, s * 0.18);
  ctx.bezierCurveTo(-s * 0.3, -s * 0.25, s * 0.15, -s * 0.38, s * 0.35, -s * 0.4);
  ctx.bezierCurveTo(s * 0.5, -s * 0.62, s * 0.78, -s * 0.5, s * 0.66, -s * 0.28);
  ctx.bezierCurveTo(s * 0.62, s * 0.15, s * 0.35, s * 0.42, -s * 0.05, s * 0.38);
  ctx.quadraticCurveTo(-s * 0.3, s * 0.34, -s * 0.42, s * 0.18); ctx.closePath();
  ctx.fillStyle = P.acc; ctx.fill(); ctx.stroke();
  // wing
  ctx.beginPath(); ctx.moveTo(-s * 0.25, s * 0.05); ctx.quadraticCurveTo(s * 0.05, -s * 0.28, s * 0.38, -s * 0.12); ctx.quadraticCurveTo(s * 0.2, s * 0.3, -s * 0.25, s * 0.05); ctx.closePath();
  ctx.fillStyle = P.paint; ctx.fill(); ctx.stroke();
  ctx.fillStyle = P.yellow;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-s * 0.08 + i * s * 0.13, -s * 0.02 + i * s * 0.0, s * 0.05, 0, Math.PI * 2); ctx.fill(); }
  // beak, eye, crest, a little breast dot
  ctx.beginPath(); ctx.moveTo(s * 0.68, -s * 0.42); ctx.lineTo(s * 0.88, -s * 0.36); ctx.lineTo(s * 0.67, -s * 0.31); ctx.closePath(); ctx.fillStyle = P.yellow; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(s * 0.55, -s * 0.42, s * 0.055, 0, Math.PI * 2); ctx.fillStyle = ink; ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(s * 0.48, -s * 0.55); ctx.lineTo(s * (0.3 + i * 0.12), -s * (0.78 - i * 0.03)); ctx.stroke(); ctx.beginPath(); ctx.arc(s * (0.3 + i * 0.12), -s * (0.78 - i * 0.03), s * 0.045, 0, Math.PI * 2); ctx.fillStyle = [P.paint, P.yellow, P.green][i]; ctx.fill(); }
  ctx.beginPath(); ctx.arc(s * 0.45, -s * 0.1, s * 0.07, 0, Math.PI * 2); ctx.fillStyle = P.yellow; ctx.fill();
  ctx.restore();
}
// A curly vine with leaves and berries along a row.
function mkbVine(ctx, x0, x1, y, amp, P, rand) {
  ctx.strokeStyle = P.green; ctx.lineWidth = mkbLW(1.3);
  ctx.beginPath();
  const n = Math.max(2, Math.round((x1 - x0) / 10));
  for (let i = 0; i <= n * 4; i++) { const t = i / (n * 4), x = x0 + (x1 - x0) * t; ctx.lineTo(x, y + Math.sin(t * n * Math.PI * 2) * amp); }
  ctx.stroke();
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * (i + 0.25) / n, up = i % 2 ? 1 : -1;
    mkbLeaf(ctx, x, y + up * amp * 0.6, amp * 1.4, up * -0.9, i % 2 ? P.green : P.acc, P.ink);
    ctx.beginPath(); ctx.arc(x + (x1 - x0) / n * 0.5, y - up * amp * 1.1, amp * 0.32, 0, Math.PI * 2); ctx.fillStyle = i % 3 ? P.yellow : P.paint; ctx.fill();
  }
}

// A round medallion (plates, tiles, bowl insides): painted in the style.
function mkbMedallion(ctx, R, P, rand, square) {
  const pat = P.pat;
  if (pat === "plain") return;
  ctx.save();
  if (pat === "armenian") {
    // border: cobalt band with white scallops, a ring of flowers and leaves, a bird in the middle
    ctx.lineWidth = R * 0.13; ctx.strokeStyle = P.paint;
    ctx.beginPath(); ctx.arc(0, 0, R * 0.9, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = P.glaze;
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(a) * R * 0.9, Math.sin(a) * R * 0.9, R * 0.035, 0, Math.PI * 2); ctx.fill(); }
    ctx.lineWidth = mkbLW(R * 0.02); ctx.strokeStyle = P.ink;
    ctx.beginPath(); ctx.arc(0, 0, R * 0.83, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, R * 0.97, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 - Math.PI / 2, rx = Math.cos(a) * R * 0.66, ry = Math.sin(a) * R * 0.66;
      if (i % 2) mkbRosette(ctx, rx, ry, R * 0.12, 6, P.yellow, P.yellow, P.paint, P.ink);
      else { mkbLeaf(ctx, rx, ry, R * 0.24, a + Math.PI / 2 - 0.5, P.green, P.ink); mkbLeaf(ctx, rx, ry, R * 0.24, a - Math.PI / 2 + 0.5 + Math.PI, P.acc, P.ink); }
    }
    ctx.beginPath(); ctx.arc(0, 0, R * 0.46, 0, Math.PI * 2); ctx.strokeStyle = P.acc; ctx.lineWidth = mkbLW(R * 0.025); ctx.stroke();
    mkbBird(ctx, R * 0.05, R * 0.06, R * 0.42, P);
  } else if (pat === "talavera") {
    ctx.lineWidth = R * 0.1; ctx.strokeStyle = P.paint; ctx.beginPath(); ctx.arc(0, 0, R * 0.9, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; mkbLeaf(ctx, Math.cos(a) * R * 0.66, Math.sin(a) * R * 0.66, R * 0.18, a + 1.2, P.acc, null); ctx.beginPath(); ctx.arc(Math.cos(a + 0.26) * R * 0.75, Math.sin(a + 0.26) * R * 0.75, R * 0.04, 0, Math.PI * 2); ctx.fillStyle = P.paint; ctx.fill(); }
    mkbRosette(ctx, 0, 0, R * 0.42, 8, P.paint, P.paint, P.yellow, null);
    mkbRosette(ctx, 0, 0, R * 0.2, 6, P.acc, P.acc, P.paint, null);
  } else if (pat === "bluewhite") {
    for (const r of [0.92, 0.84, 0.5]) { ctx.beginPath(); ctx.arc(0, 0, R * r, 0, Math.PI * 2); ctx.strokeStyle = P.paint; ctx.lineWidth = mkbLW(R * 0.03); ctx.stroke(); }
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; ctx.globalAlpha = 0.85; mkbLeaf(ctx, Math.cos(a) * R * 0.55, Math.sin(a) * R * 0.55, R * 0.25, a + 0.6, P.paint, null); }
    ctx.globalAlpha = 1;
    mkbRosette(ctx, 0, 0, R * 0.3, 7, P.acc, P.acc, P.paint, P.paint);
  } else if (pat === "geometric") {
    mkbStar(ctx, 0, 0, R * 0.85, R * 0.55, 8, 0); ctx.fillStyle = P.paint; ctx.fill(); mkbLine(ctx, 1, P.ink);
    mkbStar(ctx, 0, 0, R * 0.55, R * 0.36, 8, Math.PI / 8); ctx.fillStyle = P.acc; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, R * 0.25, 0, Math.PI * 2); ctx.fillStyle = P.yellow; ctx.fill();
    if (!square) { ctx.beginPath(); ctx.arc(0, 0, R * 0.95, 0, Math.PI * 2); ctx.strokeStyle = P.green; ctx.lineWidth = R * 0.06; ctx.stroke(); }
  } else if (pat === "stripes") {
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(0, 0, R * (0.92 - k * 0.22), 0, Math.PI * 2); ctx.strokeStyle = k % 2 ? P.acc : P.paint; ctx.lineWidth = R * 0.07; ctx.stroke(); }
  } else if (pat === "dots") {
    for (let k = 1; k <= 3; k++) for (let i = 0; i < k * 6; i++) { const a = i / (k * 6) * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(a) * R * k * 0.28, Math.sin(a) * R * k * 0.28, R * 0.06, 0, Math.PI * 2); ctx.fillStyle = P.paint; ctx.fill(); }
  } else if (pat === "ancient") {
    for (const r of [0.9, 0.78, 0.3]) { ctx.beginPath(); ctx.arc(0, 0, R * r, 0, Math.PI * 2); ctx.strokeStyle = mkbA(P.paint, 0.75); ctx.lineWidth = R * 0.04; ctx.stroke(); }
    ctx.beginPath(); for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2, r = R * (0.55 + Math.sin(i * 1.5) * 0.08); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.stroke();
  } else {
    // floral (and anything else)
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; mkbRosette(ctx, Math.cos(a) * R * 0.62, Math.sin(a) * R * 0.62, R * 0.15, 5, P.paint, P.paint, P.yellow, null); mkbLeaf(ctx, Math.cos(a + 0.45) * R * 0.62, Math.sin(a + 0.45) * R * 0.62, R * 0.15, a, P.green, null); }
    mkbRosette(ctx, 0, 0, R * 0.25, 6, P.acc, P.acc, P.yellow, null);
  }
  ctx.restore();
}

// Paint bands around a round body (fakes the wrap: motifs get narrower toward the sides).
function mkbPotBands(ctx, P, top, bot, hw, rand, sizeK) {
  const pat = P.pat, H = bot - top, k = sizeK || 1;
  const row = (y, step, fn) => {
    const W = hw(y);
    for (let a = -Math.PI / 2 + step / 2; a < Math.PI / 2; a += step) {
      const x = Math.sin(a) * W, sx = Math.cos(a);
      if (sx < 0.15) continue;
      ctx.save(); ctx.translate(x, y); ctx.scale(sx, 1); fn(a); ctx.restore();
    }
  };
  const band = (y, h, col) => { ctx.fillStyle = col; ctx.fillRect(-60, y - h / 2, 120, h); };
  if (pat === "plain") return;
  if (pat === "armenian") {
    band(top + H * 0.1, H * 0.06, P.paint);
    row(top + H * 0.1, 0.35, () => { ctx.beginPath(); ctx.arc(0, 0, H * 0.018 + 0.4, 0, Math.PI * 2); ctx.fillStyle = P.glaze; ctx.fill(); });
    const vy = top + H * 0.22;
    ctx.save(); ctx.beginPath(); ctx.rect(-60, vy - H * 0.08, 120, H * 0.16); ctx.clip();
    mkbVine(ctx, -hw(vy) * 1.05, hw(vy) * 1.05, vy, H * 0.035 * k + 1, P, rand); ctx.restore();
    const my = top + H * 0.55;
    row(my, 1.05, (a) => { if (Math.abs(a) < 0.3) mkbBird(ctx, 0, 0, H * 0.2 * k + 3, P); else mkbTulip(ctx, 0, -H * 0.05, H * 0.12 * k + 2, a > 0 ? P.yellow : P.acc, P.green, P.ink); });
    band(top + H * 0.86, H * 0.035, P.paint);
    band(top + H * 0.92, H * 0.015, P.acc);
  } else if (pat === "talavera") {
    band(top + H * 0.1, H * 0.08, P.paint);
    row(top + H * 0.5, 0.75, (a) => mkbRosette(ctx, 0, 0, H * 0.14 * k + 2, 8, P.paint, P.paint, P.acc, null));
    row(top + H * 0.25, 0.45, () => { ctx.beginPath(); ctx.arc(0, 0, H * 0.025 + 0.5, 0, Math.PI * 2); ctx.fillStyle = P.acc; ctx.fill(); });
    band(top + H * 0.82, H * 0.06, P.acc); band(top + H * 0.9, H * 0.04, P.paint);
  } else if (pat === "bluewhite") {
    band(top + H * 0.08, H * 0.03, P.paint); band(top + H * 0.14, H * 0.012, P.paint);
    row(top + H * 0.48, 0.8, () => { ctx.globalAlpha = 0.9; mkbRosette(ctx, 0, 0, H * 0.12 * k + 2, 6, P.acc, P.acc, P.paint, P.paint); mkbLeaf(ctx, H * 0.08, H * 0.1, H * 0.16 * k + 2, 0.6, P.paint, null); mkbLeaf(ctx, -H * 0.08, H * 0.1, H * 0.16 * k + 2, Math.PI - 0.6, P.paint, null); ctx.globalAlpha = 1; });
    band(top + H * 0.84, H * 0.03, P.paint); band(top + H * 0.9, H * 0.012, P.paint);
  } else if (pat === "ancient") {
    for (const f of [0.18, 0.24, 0.8]) band(top + H * f, H * 0.025, mkbA(P.paint, 0.75));
    ctx.strokeStyle = mkbA(P.paint, 0.75); ctx.lineWidth = H * 0.02 + 0.5;
    ctx.beginPath(); for (let x = -50; x <= 50; x += 1) ctx.lineTo(x, top + H * 0.5 + Math.sin(x * 0.45) * H * 0.05); ctx.stroke();
  } else if (pat === "stripes") {
    for (let i = 0; i < 6; i++) band(top + H * (0.12 + i * 0.15), H * 0.06, i % 2 ? P.acc : P.paint);
  } else if (pat === "dots") {
    for (let j = 0; j < 5; j++) { ctx.save(); row(top + H * (0.15 + j * 0.18), 0.42 + (j % 2) * 0.0, (a) => { ctx.beginPath(); ctx.arc(j % 2 ? H * 0.04 : 0, 0, H * 0.04 * k + 0.8, 0, Math.PI * 2); ctx.fillStyle = P.paint; ctx.fill(); }); ctx.restore(); }
  } else if (pat === "geometric") {
    band(top + H * 0.15, H * 0.04, P.paint);
    const zz = (y, h, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-60, y + h); for (let x = -60; x <= 60; x += h * 1.2) { ctx.lineTo(x, y + h); ctx.lineTo(x + h * 0.6, y - h); } ctx.lineTo(60, y + h); ctx.closePath(); ctx.fill(); };
    zz(top + H * 0.35, H * 0.08, P.acc); zz(top + H * 0.6, H * 0.08, P.paint); band(top + H * 0.8, H * 0.05, P.green);
  } else {
    row(top + H * 0.35, 0.6, (a) => { mkbRosette(ctx, 0, 0, H * 0.09 * k + 1.5, 5, P.paint, P.paint, P.yellow, null); });
    row(top + H * 0.65, 0.6, (a) => { mkbRosette(ctx, H * 0.06, 0, H * 0.08 * k + 1.5, 5, P.acc, P.acc, P.yellow, null); mkbLeaf(ctx, -H * 0.05, 0, H * 0.12 * k + 1, 2.5, P.green, null); });
  }
}

// A turned body: fill, paint, shade, outline, shine.
function mkbPotBody(ctx, prof, P, rand, opts) {
  opts = opts || {};
  const top = prof[0][0], bot = prof[prof.length - 1][0];
  const W = Math.max(...prof.map((p) => p[1]));
  const hw = (y) => {
    for (let i = 0; i < prof.length - 1; i++) if (y >= prof[i][0] && y <= prof[i + 1][0]) { const t = (y - prof[i][0]) / ((prof[i + 1][0] - prof[i][0]) || 1); return prof[i][1] + (prof[i + 1][1] - prof[i][1]) * t; }
    return W;
  };
  mkbLathe(ctx, prof); ctx.fillStyle = P.glaze; ctx.fill();
  ctx.save(); mkbLathe(ctx, prof); ctx.clip();
  const bt = opts.bandTop != null ? opts.bandTop : top, bb = opts.bandBot != null ? opts.bandBot : bot;
  if (!opts.noPaint) mkbPotBands(ctx, P, bt, bb, hw, rand, opts.k);
  if (P.matte) {
    // clay: speckles, no shine
    for (let i = 0; i < 40; i++) { ctx.fillStyle = mkbA(i % 2 ? "#ffffff" : "#000000", 0.08); ctx.fillRect((rand() - 0.5) * W * 2, top + rand() * (bot - top), 1.2, 1.2); }
  }
  ctx.fillStyle = mkbLin(ctx, -W, 0, W, 0, [[0, "rgba(20,10,30,0.42)"], [0.16, "rgba(20,10,30,0.08)"], [0.32, `rgba(255,255,255,${P.matte ? 0.12 : 0.22})`], [0.5, "rgba(255,255,255,0)"], [0.78, "rgba(20,10,30,0.14)"], [1, "rgba(20,10,30,0.5)"]]);
  ctx.fillRect(-W - 2, top - 2, W * 2 + 4, bot - top + 4);
  ctx.fillStyle = mkbLin(ctx, 0, top, 0, bot, [[0, "rgba(255,255,255,0.05)"], [0.75, "rgba(0,0,0,0)"], [1, "rgba(30,15,5,0.28)"]]);
  ctx.fillRect(-W - 2, top - 2, W * 2 + 4, bot - top + 4);
  ctx.restore();
  mkbLathe(ctx, prof); mkbLine(ctx, 1.5, mkbA(mkbTone(P.glaze, -0.7), 0.55));
  if (!P.matte) {
    const gy = top + (bot - top) * 0.45;
    mkbShine(ctx, -W * 0.52, gy, W * 0.08, (bot - top) * 0.2, 0.08, 0.5);
    mkbShine(ctx, -W * 0.45, top + (bot - top) * 0.18, W * 0.05, (bot - top) * 0.05, 0, 0.7);
  }
  return hw;
}
// The open mouth of a pot.
function mkbMouth(ctx, y, rx, ry, P, lip) {
  mkEllipse(ctx, 0, y, rx + (lip || 1.5), ry + (lip || 1.5) * 0.5); ctx.fillStyle = mkbTone(P.glaze, P.matte ? -0.05 : 0.1); ctx.fill(); mkbLine(ctx, 1.3, mkbA(mkbTone(P.glaze, -0.7), 0.55));
  mkEllipse(ctx, 0, y + 0.4, rx, ry);
  ctx.fillStyle = mkbLin(ctx, 0, y - ry, 0, y + ry, [[0, mkbTone(P.glaze, -0.65)], [1, mkbTone(P.glaze, -0.25)]]); ctx.fill();
  if (P.pat === "armenian" || P.pat === "talavera" || P.pat === "bluewhite") { mkEllipse(ctx, 0, y, rx + 0.8, ry + 0.4); ctx.strokeStyle = P.paint; ctx.lineWidth = mkbLW(1.1); ctx.stroke(); }
}
// A handle: a loop from (x0, y0) out to the side and back to (x1, y1).
function mkbHandle(ctx, x0, y0, x1, y1, out, P, w) {
  const dir = Math.sign(x0) || 1;
  out = Math.abs(out);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + dir * out, y0 - 4, x1 + dir * out, y1 + 2, x1, y1);
  ctx.strokeStyle = mkbA(mkbTone(P.glaze, -0.7), 0.55); ctx.lineWidth = (w || 5) + mkbLW(1.5) * 1.3; ctx.stroke();
  ctx.strokeStyle = mkbTone(P.glaze, -0.12); ctx.lineWidth = w || 5; ctx.stroke();
  ctx.strokeStyle = mkbA("#ffffff", P.matte ? 0.15 : 0.4); ctx.lineWidth = (w || 5) * 0.3;
  ctx.beginPath(); ctx.moveTo(x0 + dir * 2, y0 - 1); ctx.bezierCurveTo(x0 + dir * out * 0.95, y0 - 4.5, x1 + dir * out * 0.95, y1, x1 + dir * 2, y1); ctx.stroke();
  if (P.pat === "armenian" || P.pat === "talavera") { ctx.strokeStyle = P.paint; ctx.lineWidth = mkbLW(0.9); ctx.setLineDash([2, 2]); out = Math.abs(out);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + dir * out, y0 - 4, x1 + dir * out, y1 + 2, x1, y1); ctx.stroke(); ctx.setLineDash([]); }
}

MK_ART.pottery = mkbKind(function (ctx, art, rand) {
  const type = art.type || "vase";
  const P = mkbPotColors(art, type);
  const ink = mkbA(mkbTone(P.glaze, -0.7), 0.55);

  if (type === "plate" || type === "tile") {
    mkbShadow(ctx, 40, 43);
    if (type === "tile") {
      // the tile's thickness, then its face
      mkRoundRect(ctx, -36, -34, 76, 76, 3); ctx.fillStyle = mkbTone(P.glaze, -0.35); ctx.fill(); mkbLine(ctx, 1.4);
      mkRoundRect(ctx, -39, -39, 76, 76, 3); ctx.fillStyle = P.glaze; ctx.fill();
      ctx.save(); mkRoundRect(ctx, -39, -39, 76, 76, 3); ctx.clip(); ctx.translate(-1, -1);
      if (P.pat !== "plain") {
        // corner quarter-flowers make the tiles join into a pattern
        for (const cx of [-38, 36]) for (const cy of [-38, 36]) mkbRosette(ctx, cx, cy, 11, 8, P.paint, P.acc, P.yellow, P.pat === "armenian" ? P.ink : null);
      }
      mkbMedallion(ctx, 30, P, rand, true);
      ctx.fillStyle = mkbLin(ctx, -38, -38, 38, 38, [[0, "rgba(255,255,255,0.25)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,0.12)"]]); ctx.fillRect(-40, -40, 80, 80);
      ctx.restore();
      mkRoundRect(ctx, -39, -39, 76, 76, 3); mkbLine(ctx, 1.4, ink);
      mkbShine(ctx, -24, -28, 10, 3, -0.6, 0.45);
      return;
    }
    // a plate standing on its rim, face toward us
    const R = 42;
    ctx.beginPath(); ctx.arc(1.5, 2, R, 0, Math.PI * 2); ctx.fillStyle = mkbTone(P.glaze, -0.35); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fillStyle = mkbLin(ctx, -R, -R, R, R, [[0, mkbTone(P.glaze, 0.12)], [1, mkbTone(P.glaze, -0.12)]]); ctx.fill(); mkbLine(ctx, 1.5, ink);
    // the well (lower middle) with a soft rim shadow
    ctx.beginPath(); ctx.arc(0, 0, R * 0.78, 0, Math.PI * 2); ctx.fillStyle = P.glaze; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.clip();
    mkbMedallion(ctx, R * 0.98, P, rand);
    ctx.beginPath(); ctx.arc(0, 0, R * 0.78, 0, Math.PI * 2); ctx.strokeStyle = "rgba(40,30,20,0.18)"; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.beginPath(); ctx.arc(0.8, 1, R * 0.78, Math.PI * 0.9, Math.PI * 1.6); ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = mkbLin(ctx, -R, -R, R, R, [[0, "rgba(255,255,255,0.22)"], [0.45, "rgba(255,255,255,0)"], [1, "rgba(30,20,40,0.2)"]]); ctx.fillRect(-R, -R, R * 2, R * 2);
    ctx.restore();
    if (!P.matte) { mkbShine(ctx, -R * 0.55, -R * 0.55, R * 0.22, R * 0.07, -0.78, 0.55); mkbSparkle(ctx, -R * 0.42, -R * 0.68, 4); }
    return;
  }

  if (type === "bowl") {
    mkbShadow(ctx, 36, 36);
    const prof = [[-10, 40.5], [0, 38], [14, 29], [24, 18], [29, 15], [31, 15.5]];
    // foot ring
    mkEllipse(ctx, 0, 30, 15, 4); ctx.fillStyle = mkbTone(P.glaze, -0.3); ctx.fill(); mkbLine(ctx, 1.2, ink);
    mkbPotBody(ctx, prof, P, rand, { bandTop: -6, bandBot: 34, k: 0.8 });
    // inside, seen from above: the painted medallion, squashed
    mkEllipse(ctx, 0, -10, 42, 13); ctx.fillStyle = mkbTone(P.glaze, 0.1); ctx.fill(); mkbLine(ctx, 1.4, ink);
    ctx.save(); mkEllipse(ctx, 0, -10, 39.5, 11.5); ctx.clip();
    ctx.fillStyle = P.glaze; ctx.fillRect(-45, -25, 90, 30);
    ctx.save(); ctx.translate(0, -8); ctx.scale(1, 0.29); mkbMedallion(ctx, 37, P, rand); ctx.restore();
    ctx.fillStyle = mkbLin(ctx, 0, -22, 0, 2, [[0, "rgba(30,20,10,0.38)"], [0.45, "rgba(30,20,10,0.05)"], [1, "rgba(255,255,255,0.2)"]]); ctx.fillRect(-45, -25, 90, 30);
    ctx.restore();
    if (P.pat === "armenian" || P.pat === "talavera" || P.pat === "bluewhite") { mkEllipse(ctx, 0, -10, 41, 12.5); ctx.strokeStyle = P.paint; ctx.lineWidth = 1.4; ctx.stroke(); }
    return;
  }

  if (type === "oillamp") {
    mkbShadow(ctx, 40, 30);
    // the ancient clay oil lamp, seen from above-side: round body, a long nozzle, a filling hole, a little handle
    const body = () => { ctx.beginPath(); ctx.ellipse(-6, 8, 30, 18, 0, Math.PI * 0.18, Math.PI * 1.82); ctx.quadraticCurveTo(20, -4, 34, -1); ctx.quadraticCurveTo(44, 6, 34, 14); ctx.quadraticCurveTo(22, 18, -6 + Math.cos(Math.PI * 0.18) * 30, 8 + Math.sin(Math.PI * 0.18) * 18); ctx.closePath(); };
    ctx.save(); ctx.translate(0, 5); body(); ctx.fillStyle = mkbTone(P.glaze, -0.35); ctx.fill(); ctx.restore();
    body(); ctx.fillStyle = mkbBall(ctx, -10, 4, 40, P.glaze); ctx.fill();
    ctx.save(); body(); ctx.clip();
    ctx.strokeStyle = mkbA(P.pat === "ancient" ? "#4a2a18" : P.paint, 0.45); ctx.lineWidth = mkbLW(1.2);
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(-6 + Math.cos(a) * 14, 6 + Math.sin(a) * 8); ctx.lineTo(-6 + Math.cos(a) * 24, 6 + Math.sin(a) * 14); ctx.stroke(); }
    ctx.restore();
    body(); ctx.save(); ctx.translate(0, 8); ctx.restore(); mkbLine(ctx, 1.5, ink);
    ctx.save(); ctx.translate(0, 0); ctx.beginPath(); ctx.ellipse(-6, 8, 30, 18, 0, 0, Math.PI); ctx.restore();
    // side wall
    ctx.beginPath(); ctx.ellipse(-6, 8, 30, 18, 0, Math.PI * 0.05, Math.PI * 0.95); ctx.lineTo(-6 - 30 * Math.cos(Math.PI * 0.05), 15); ctx.strokeStyle = "rgba(0,0,0,0)"; ctx.stroke();
    mkEllipse(ctx, -6, 6, 12, 7); ctx.fillStyle = mkbTone(P.glaze, -0.12); ctx.fill(); mkbLine(ctx, 1.1, ink);
    mkEllipse(ctx, -6, 6.5, 4.5, 2.8); ctx.fillStyle = "#1e120a"; ctx.fill();
    mkEllipse(ctx, 37, 6, 3.6, 2.5); ctx.fillStyle = "#1e120a"; ctx.fill();
    // a flame at the nozzle
    ctx.beginPath(); ctx.moveTo(37, 5); ctx.quadraticCurveTo(31, -6, 38, -18); ctx.quadraticCurveTo(44, -6, 39, 5); ctx.closePath();
    ctx.fillStyle = mkbLin(ctx, 0, -18, 0, 5, [[0, "rgba(255,230,120,0.2)"], [0.4, "#ffb230"], [1, "#ff6a10"]]); ctx.fill();
    ctx.beginPath(); ctx.moveTo(37.5, 4); ctx.quadraticCurveTo(35, -3, 38, -9); ctx.quadraticCurveTo(41, -3, 38.5, 4); ctx.fillStyle = "#fff4c0"; ctx.fill();
    // handle
    ctx.beginPath(); ctx.moveTo(-34, 4); ctx.quadraticCurveTo(-46, 2, -42, 12); ctx.quadraticCurveTo(-40, 16, -34, 12);
    ctx.fillStyle = mkbTone(P.glaze, -0.15); ctx.fill(); mkbLine(ctx, 1.2, ink);
    return;
  }

  if (type === "figurine") {
    mkbShadow(ctx, 30, 36);
    // a little painted bird sitting on a round base
    mkEllipse(ctx, 0, 31, 24, 6); ctx.fillStyle = mkbTone(P.glaze, -0.3); ctx.fill(); mkbLine(ctx, 1.2, ink);
    mkEllipse(ctx, 0, 27.5, 24, 6); ctx.fillStyle = P.paint; ctx.fill(); mkbLine(ctx, 1.2, ink);
    const body = () => { ctx.beginPath(); ctx.moveTo(-30, 2); ctx.quadraticCurveTo(-36, -8, -40, -14); ctx.quadraticCurveTo(-26, -8, -18, -6); ctx.bezierCurveTo(-8, -18, 8, -10, 12, -16); ctx.bezierCurveTo(12, -34, 34, -34, 32, -18); ctx.quadraticCurveTo(30, -4, 24, 6); ctx.bezierCurveTo(18, 30, -18, 34, -30, 2); ctx.closePath(); };
    body(); ctx.fillStyle = mkbBall(ctx, -4, -6, 40, P.glaze); ctx.fill();
    ctx.save(); body(); ctx.clip();
    if (P.pat !== "plain") {
      ctx.beginPath(); ctx.moveTo(-18, 0); ctx.quadraticCurveTo(0, -14, 16, -2); ctx.quadraticCurveTo(4, 22, -18, 0); ctx.fillStyle = P.paint; ctx.fill(); mkbLine(ctx, 1, P.ink);
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-10 + i * 6, 2 + i * 0.8, 1.8, 0, Math.PI * 2); ctx.fillStyle = P.yellow; ctx.fill(); }
      for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-4 + i * 6, 18 - Math.abs(i - 2) * 2, 1.6, 0, Math.PI * 2); ctx.fillStyle = P.acc; ctx.fill(); }
      mkbRosette(ctx, 10, 16, 3.5, 6, P.acc, P.acc, P.yellow, null);
    }
    ctx.fillStyle = mkbLin(ctx, -40, 0, 34, 0, [[0, "rgba(0,0,0,0.25)"], [0.35, "rgba(255,255,255,0.18)"], [0.6, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,0.3)"]]); ctx.fillRect(-45, -40, 90, 80);
    ctx.restore();
    body(); mkbLine(ctx, 1.5, ink);
    ctx.beginPath(); ctx.moveTo(31, -22); ctx.lineTo(40, -19); ctx.lineTo(31, -16); ctx.closePath(); ctx.fillStyle = P.yellow; ctx.fill(); mkbLine(ctx, 1, ink);
    ctx.beginPath(); ctx.arc(24, -22, 2.4, 0, Math.PI * 2); ctx.fillStyle = P.ink; ctx.fill();
    mkbShine(ctx, 18, -27, 4, 2, -0.5, 0.7); mkbShine(ctx, -8, -8, 7, 2.5, -0.3, 0.45);
    return;
  }

  // Standing round pots: each a half-profile [y, half-width] from the top down.
  const PROF = {
    vase: [[-40, 10], [-36, 8], [-28, 7], [-18, 13], [-6, 24], [8, 27], [20, 22], [30, 13], [36, 11], [41, 13], [42, 12]],
    jug: [[-34, 9], [-30, 8], [-20, 9], [-10, 18], [4, 26], [18, 25], [30, 17], [38, 13], [40, 12]],
    pitcher: [[-38, 15], [-32, 13], [-20, 14], [-4, 20], [12, 24], [26, 21], [36, 16], [40, 15]],
    amphora: [[-42, 8], [-38, 6.5], [-28, 7], [-18, 15], [-4, 22], [10, 21], [24, 13], [34, 6], [40, 3], [42, 2.5]],
    pot: [[-22, 26], [-18, 24], [-8, 31], [8, 34], [22, 28], [32, 20], [34, 18]],
    cup: [[-2, 17], [10, 15], [20, 12], [24, 9], [25, 9]],
    mug: [[-22, 20], [10, 20], [30, 19], [33, 18]],
    teapot: [[-10, 13], [-6, 22], [6, 29], [18, 27], [27, 20], [31, 16]],
  };
  const t = PROF[type] ? type : "vase";
  const prof = PROF[t];
  const top = prof[0][0], bot = prof[prof.length - 1][0];
  mkbShadow(ctx, Math.max(...prof.map((p) => p[1])) * 1.05, bot + 1);
  if (t === "cup") {
    // the saucer
    mkEllipse(ctx, 0, 27, 38, 9); ctx.fillStyle = mkbTone(P.glaze, -0.3); ctx.fill(); mkbLine(ctx, 1.3, ink);
    mkEllipse(ctx, 0, 24.5, 38, 9); ctx.fillStyle = mkbLin(ctx, 0, 16, 0, 34, [[0, mkbTone(P.glaze, 0.1)], [1, mkbTone(P.glaze, -0.15)]]); ctx.fill(); mkbLine(ctx, 1.3, ink);
    if (P.pat !== "plain") { mkEllipse(ctx, 0, 24.5, 33, 7.4); ctx.strokeStyle = P.paint; ctx.lineWidth = 1.6; ctx.stroke(); ctx.fillStyle = P.acc; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(a) * 35.5, 24.5 + Math.sin(a) * 8, 1.1, 0, Math.PI * 2); ctx.fill(); } }
    mkEllipse(ctx, 0, 24, 18, 4.5); ctx.fillStyle = "rgba(40,30,20,0.2)"; ctx.fill();
    mkbHandle(ctx, 15, 2, 12, 16, 12, P, 4);
  }
  if (t === "mug") mkbHandle(ctx, 19, -14, 19, 20, 17, P, 6);
  if (t === "jug" || t === "pitcher") mkbHandle(ctx, -(t === "jug" ? 9 : 14), -26, -24, 10, -18, P, t === "jug" ? 5 : 6);
  if (t === "amphora") { mkbHandle(ctx, -7, -32, -16, -16, -14, P, 4.5); mkbHandle(ctx, 7, -32, 16, -16, 14, P, 4.5); }
  if (t === "teapot") {
    // spout (behind the body) and handle
    ctx.beginPath(); ctx.moveTo(20, 6); ctx.quadraticCurveTo(34, 4, 40, -12); ctx.lineTo(45, -14); ctx.quadraticCurveTo(40, 6, 24, 18); ctx.closePath();
    ctx.fillStyle = mkbLin(ctx, 20, -14, 44, 18, [[0, mkbTone(P.glaze, 0.1)], [1, mkbTone(P.glaze, -0.3)]]); ctx.fill(); mkbLine(ctx, 1.4, ink);
    if (P.pat !== "plain") { ctx.strokeStyle = P.paint; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(41, -13); ctx.lineTo(44.5, -14); ctx.stroke(); }
    mkbHandle(ctx, -24, -4, -24, 18, -16, P, 5.5);
  }
  mkbPotBody(ctx, prof, P, rand, { k: t === "cup" || t === "mug" ? 0.9 : 1 });
  if (t === "teapot") {
    // the lid with a knob
    mkEllipse(ctx, 0, -10, 15, 4.5); ctx.fillStyle = mkbTone(P.glaze, -0.2); ctx.fill(); mkbLine(ctx, 1.2, ink);
    ctx.beginPath(); ctx.moveTo(-14, -10); ctx.quadraticCurveTo(-12, -20, 0, -21); ctx.quadraticCurveTo(12, -20, 14, -10); ctx.closePath();
    ctx.fillStyle = mkbCyl(ctx, -14, 14, P.glaze, 0.8); ctx.fill(); mkbLine(ctx, 1.2, ink);
    if (P.pat !== "plain") { ctx.strokeStyle = P.paint; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-12, -13.5); ctx.quadraticCurveTo(0, -17.5, 12, -13.5); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, -24, 4.2, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 0, -24, 4.2, P.pat === "plain" ? P.glaze : P.paint); ctx.fill(); mkbLine(ctx, 1, ink);
    return;
  }
  if (t === "pot") {
    // a thick rolled rim and two little lug handles
    mkbMouth(ctx, top, 25, 6.5, P, 3);
    for (const k of [-1, 1]) { mkEllipse(ctx, k * 33, 4, 4, 2.6); ctx.fillStyle = mkbTone(P.glaze, -0.15); ctx.fill(); mkbLine(ctx, 1.1, ink); }
    return;
  }
  const mouth = { vase: [11, 3.5, 2], jug: [9, 3, 1.5], pitcher: [15, 4.5, 1.5], amphora: [8, 2.5, 2.5], cup: [17, 4.5, 1], mug: [20, 5, 1] }[t];
  mkbMouth(ctx, top, mouth[0], mouth[1], P, mouth[2]);
  if (t === "pitcher" || t === "jug") {
    // the pinched spout
    ctx.beginPath(); ctx.moveTo(mouth[0] - 4, top - 2); ctx.quadraticCurveTo(mouth[0] + 6, top - 6, mouth[0] + 7, top - 2); ctx.quadraticCurveTo(mouth[0] + 2, top + 2, mouth[0] - 2, top + 3); ctx.closePath();
    ctx.fillStyle = mkbTone(P.glaze, 0.05); ctx.fill(); mkbLine(ctx, 1.2, ink);
  }
  if (t === "cup" && art.full !== false) {
    // Turkish coffee in the cup
    mkEllipse(ctx, 0, top + 1.5, 15, 3.6); ctx.fillStyle = "#3a2214"; ctx.fill(); mkbShine(ctx, -6, top + 0.8, 4, 0.9, 0, 0.35);
  }
});

// ---------- Glass ----------
// type: bottle|vase|bead|marble|cup|bowl|lamp|ornament|roman · c: [tint] · iridescent: true (old Roman glass shimmer)

// See-through glass: a tinted fill, darker edges, highlights, an optional rainbow shimmer and weathering.
function mkbGlass(ctx, path, tint, x0, x1, y0, y1, irid, rand, strong) {
  const k = strong || 1;
  path(); ctx.fillStyle = mkbA(tint, 0.3 * k); ctx.fill();
  ctx.save(); path(); ctx.clip();
  ctx.fillStyle = mkbLin(ctx, x0, 0, x1, 0, [[0, mkbA(mkbTone(tint, -0.45), 0.85)], [0.1, mkbA(tint, 0.55 * k)], [0.3, mkbA(mkbTone(tint, 0.4), 0.18)], [0.65, mkbA(tint, 0.22 * k)], [0.9, mkbA(tint, 0.6 * k)], [1, mkbA(mkbTone(tint, -0.45), 0.85)]]);
  ctx.fillRect(x0 - 2, y0 - 2, x1 - x0 + 4, y1 - y0 + 4);
  // caustic glow at the bottom
  ctx.fillStyle = mkbLin(ctx, 0, y0, 0, y1, [[0, "rgba(255,255,255,0.08)"], [0.8, "rgba(255,255,255,0)"], [1, mkbA(mkbTone(tint, 0.5), 0.5)]]);
  ctx.fillRect(x0 - 2, y0 - 2, x1 - x0 + 4, y1 - y0 + 4);
  if (irid) {
    ctx.globalCompositeOperation = "source-atop";
    // weathered crust patches with gold/blue/pink shimmer
    for (let i = 0; i < 14; i++) {
      const cx = x0 + rand() * (x1 - x0), cy = y0 + rand() * (y1 - y0), r = 3 + rand() * 9;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      const col = ["#f2d28a", "#8fd0f0", "#e8a0d8", "#c8f0b0", "#e8e0c8"][i % 5];
      g.addColorStop(0, mkbA(col, 0.85)); g.addColorStop(1, mkbA(col, 0));
      ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    ctx.fillStyle = mkbLin(ctx, x0, y0, x1, y1, [[0, "rgba(255,120,200,0.38)"], [0.25, "rgba(255,230,120,0.4)"], [0.5, "rgba(120,240,180,0.35)"], [0.75, "rgba(110,170,255,0.42)"], [1, "rgba(200,120,255,0.38)"]]);
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    ctx.globalCompositeOperation = "source-over";
  }
  // highlights
  const w = x1 - x0, h = y1 - y0;
  ctx.fillStyle = mkbLin(ctx, x0 + w * 0.15, 0, x0 + w * 0.3, 0, [[0, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,0.75)"], [1, "rgba(255,255,255,0)"]]);
  ctx.fillRect(x0 + w * 0.15, y0 + h * 0.08, w * 0.15, h * 0.78);
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(x0 + w * 0.8, y0 + h * 0.2, Math.max(1, w * 0.035), h * 0.5);
  ctx.restore();
  path(); ctx.strokeStyle = mkbA(mkbTone(tint, -0.55), 0.75); ctx.lineWidth = mkbLW(1.3); ctx.stroke();
}
function mkbGlassShadow(ctx, w, y, tint) {
  mkbShadow(ctx, w, y, 0.22);
  ctx.save(); ctx.translate(6, y); ctx.scale(1, 0.25);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.7); g.addColorStop(0, mkbA(mkbTone(tint, 0.2), 0.45)); g.addColorStop(1, mkbA(tint, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, w * 0.7, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

MK_ART.glass = mkbKind(function (ctx, art, rand) {
  const type = art.type || "bottle";
  const irid = !!art.iridescent || (type === "roman" && art.iridescent !== false);
  const tint = mkbC(art, 0, { roman: "#8fc9b4", lamp: "#e05a3a", bead: "#1f4fb8", marble: "#d84040", ornament: "#c0306a", bottle: "#3a9a6a", vase: "#2a72c8", cup: "#8cc8e0", bowl: "#e8a040" }[type] || "#3a9ac8");

  if (type === "marble") {
    mkbGlassShadow(ctx, 30, 36, tint);
    const R = 30;
    ctx.beginPath(); ctx.arc(0, 2, R, 0, Math.PI * 2); ctx.fillStyle = mkbA("#dff2ff", 0.45); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 2, R, 0, Math.PI * 2); ctx.clip();
    // the twisted colored ribbons inside (cat's eye)
    const cols = [tint, mkbC(art, 1, "#f2c030"), mkbC(art, 2, "#2a8ad8")];
    for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.translate(0, 2); ctx.rotate(i * Math.PI / 4 + 0.3);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(8, -6, 16, 6, 26, -2); ctx.bezierCurveTo(16, 2, 8, -12, 0, 0);
      ctx.moveTo(0, 0); ctx.bezierCurveTo(-8, 6, -16, -6, -26, 2); ctx.bezierCurveTo(-16, -2, -8, 12, 0, 0);
      ctx.fillStyle = cols[i % 3]; ctx.fill(); ctx.restore();
    }
    ctx.fillStyle = mkbBall(ctx, 0, 2, R, "#ffffff"); ctx.globalAlpha = 0.18; ctx.fillRect(-R, -R, R * 2, R * 2 + 4); ctx.globalAlpha = 1;
    const rim = ctx.createRadialGradient(0, 2, R * 0.6, 0, 2, R);
    rim.addColorStop(0, "rgba(20,40,70,0)"); rim.addColorStop(1, "rgba(20,40,70,0.45)"); ctx.fillStyle = rim; ctx.fillRect(-R, -R, R * 2, R * 2 + 4);
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, 2, R, 0, Math.PI * 2); mkbLine(ctx, 1.4);
    mkbShine(ctx, -11, -11, 9, 5, -0.7, 0.85); mkbShine(ctx, 12, 18, 6, 2.5, -0.7, 0.3); mkbSparkle(ctx, -5, -17, 5);
    return;
  }

  if (type === "bead") {
    // Hebron glass beads: a big one and two small ones, with dots and a hole
    mkbShadow(ctx, 40, 36, 0.28);
    const bead = (x, y, r, col, dots) => {
      mkEllipse(ctx, x, y, r, r * 0.9); ctx.fillStyle = mkbBall(ctx, x, y, r, col); ctx.fill(); mkbLine(ctx, 1.2);
      if (dots) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3; const px = x + Math.cos(a) * r * 0.62, py = y + Math.sin(a) * r * 0.55; ctx.beginPath(); ctx.arc(px, py, r * 0.15, 0, Math.PI * 2); ctx.fillStyle = "#f8f4e8"; ctx.fill(); ctx.beginPath(); ctx.arc(px, py, r * 0.08, 0, Math.PI * 2); ctx.fillStyle = mkbC(art, 1, "#e8b830"); ctx.fill(); }
      mkEllipse(ctx, x, y, r * 0.2, r * 0.18); ctx.fillStyle = "#14101c"; ctx.fill();
      mkbShine(ctx, x - r * 0.38, y - r * 0.42, r * 0.3, r * 0.14, -0.6, 0.75);
    };
    bead(-24, 20, 11, mkbC(art, 2, "#2aa0a0"), false);
    bead(26, 22, 10, mkbC(art, 1, "#e8b830"), false);
    bead(0, -2, 26, tint, true);
    mkbSparkle(ctx, -10, -16, 5);
    return;
  }

  if (type === "lamp") {
    // a mosaic glass hanging lamp: colored pieces in a brass frame
    mkbShadow(ctx, 22, 44, 0.25);
    const cols = art.c && art.c.length > 1 ? art.c : [tint, "#f2b030", "#2a9ad0", "#3aa060", "#c03070"];
    ctx.strokeStyle = "#7a5a1a"; ctx.lineWidth = mkbLW(1.4); ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(0, -32); ctx.stroke();
    for (let i = 0; i < 3; i++) { mkEllipse(ctx, 0, -46 + i * 5, 1.6, 2.4); ctx.strokeStyle = "#c8a040"; ctx.stroke(); }
    const globe = () => { ctx.beginPath(); ctx.moveTo(-8, -26); ctx.bezierCurveTo(-36, -20, -36, 22, -6, 30); ctx.lineTo(6, 30); ctx.bezierCurveTo(36, 22, 36, -20, 8, -26); ctx.closePath(); };
    globe(); ctx.fillStyle = "#2a1a10"; ctx.fill();
    ctx.save(); globe(); ctx.clip();
    for (let y = -28; y < 32; y += 4.2) for (let x = -34; x < 34; x += 4.2) {
      const col = cols[Math.floor(rand() * cols.length)];
      const lit = 0.35 - Math.hypot(x + 6, y + 6) / 60;
      ctx.fillStyle = mkbTone(col, Math.max(-0.4, lit));
      ctx.fillRect(x + (Math.floor(y / 4.2) % 2) * 2.1, y, 3.4, 3.4);
    }
    const glow = ctx.createRadialGradient(-4, 0, 2, 0, 2, 32);
    glow.addColorStop(0, "rgba(255,240,180,0.55)"); glow.addColorStop(0.5, "rgba(255,200,100,0.12)"); glow.addColorStop(1, "rgba(0,0,0,0.35)");
    ctx.fillStyle = glow; ctx.fillRect(-36, -30, 72, 62);
    ctx.restore();
    globe(); mkbLine(ctx, 1.4);
    mkbShine(ctx, -16, -8, 3.5, 9, 0.3, 0.5);
    // brass cap and bottom
    ctx.beginPath(); ctx.moveTo(-12, -24); ctx.quadraticCurveTo(0, -38, 12, -24); ctx.closePath(); mkbPaint(ctx, mkbMetal(ctx, -12, -36, 12, -24, "brass"), 1.2);
    mkRoundRect(ctx, -10, 28, 20, 5, 2); mkbPaint(ctx, mkbMetal(ctx, -10, 28, 10, 33, "brass"), 1.1);
    ctx.beginPath(); ctx.moveTo(-4, 33); ctx.lineTo(0, 42); ctx.lineTo(4, 33); ctx.closePath(); mkbPaint(ctx, mkbMetal(ctx, -4, 33, 4, 42, "brass"), 1);
    return;
  }

  if (type === "ornament") {
    mkbGlassShadow(ctx, 26, 42, tint);
    const R = 28;
    ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(0, -34); ctx.strokeStyle = "#a08030"; ctx.lineWidth = mkbLW(1.2); ctx.stroke();
    mkEllipse(ctx, 0, -42, 3.5, 4); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 6, R, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 0, 6, R, tint); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 6, R, 0, Math.PI * 2); ctx.clip();
    ctx.strokeStyle = mkbA(mkbC(art, 1, "#f6e0a0"), 0.85); ctx.lineWidth = 2.4;
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(-30, 6 + i * 9); ctx.bezierCurveTo(-10, -4 + i * 9, 10, 16 + i * 9, 30, 6 + i * 9); ctx.stroke(); }
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, 6, R, 0, Math.PI * 2); mkbLine(ctx, 1.4);
    mkRoundRect(ctx, -6, -28, 12, 8, 2); mkbPaint(ctx, mkbMetal(ctx, -6, -28, 6, -20, "gold"), 1.1);
    mkbShine(ctx, -11, -6, 8, 4, -0.7, 0.8); mkbSparkle(ctx, 14, -6, 5);
    return;
  }

  // Hollow glass vessels
  const shapes = {
    bottle: { prof: [[-44, 4.5], [-40, 4.5], [-30, 5], [-14, 7], [-6, 15], [2, 17], [38, 17], [40, 16]], mouth: [4.5, 1.6] },
    vase: { prof: [[-40, 14], [-34, 10], [-22, 8], [-8, 14], [10, 24], [26, 22], [36, 14], [40, 13]], mouth: [14, 4] },
    roman: { prof: [[-42, 8], [-39, 5], [-30, 3.5], [-14, 4], [-2, 8], [10, 18], [24, 20], [33, 14], [38, 9], [39, 8]], mouth: [8, 2.5] },
    cup: { prof: [[-30, 22], [34, 16], [36, 16]], mouth: [22, 5.5] },
    bowl: { prof: [[-8, 38.5], [0, 36], [6, 33], [20, 22], [26, 16], [28, 16]], mouth: [40, 11] },
  };
  const sh = shapes[type] || shapes.bottle;
  const prof = sh.prof, top = prof[0][0], bot = prof[prof.length - 1][0], W = Math.max(...prof.map((p) => p[1]));
  mkbGlassShadow(ctx, W * 1.1, bot + 1, tint);
  const path = () => mkbLathe(ctx, prof);
  // the back rim seen through the glass
  mkEllipse(ctx, 0, top, sh.mouth[0], sh.mouth[1]); ctx.strokeStyle = mkbA(mkbTone(tint, -0.3), 0.5); ctx.lineWidth = mkbLW(1.2); ctx.stroke();
  if (type === "cup" || type === "bowl") {
    // the base seen through the glass
    mkEllipse(ctx, 0, bot - 3, prof[prof.length - 1][1] * 0.9, 3); ctx.fillStyle = mkbA(tint, 0.35); ctx.fill();
  }
  mkbGlass(ctx, path, tint, -W, W, top, bot, irid, rand, type === "bowl" ? 1.2 : 1);
  if (type === "cup") {
    // a thick glass bottom
    ctx.save(); path(); ctx.clip(); ctx.fillStyle = mkbA(mkbTone(tint, -0.2), 0.45); ctx.fillRect(-W, bot - 6, W * 2, 6); ctx.restore();
  }
  // the front rim
  mkEllipse(ctx, 0, top, sh.mouth[0], sh.mouth[1]);
  ctx.strokeStyle = mkbA(mkbTone(tint, 0.6), 0.9); ctx.lineWidth = mkbLW(1.6); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, top, sh.mouth[0], sh.mouth[1], 0, 0.1, Math.PI - 0.1); ctx.strokeStyle = mkbA(mkbTone(tint, -0.5), 0.7); ctx.lineWidth = mkbLW(1.1); ctx.stroke();
  if (type === "bottle") {
    // a cork
    mkRoundRect(ctx, -4, top - 6, 8, 8, 1.5); mkbPaint(ctx, mkbCyl(ctx, -4, 4, "#c89a5a"), 1);
  }
  mkbSparkle(ctx, -W * 0.45, top + (bot - top) * 0.35, 4.5);
});

// ---------- Cloth: patterns shared by textiles and clothes ----------
// pat: plain|stripes|checks|dots|floral|embroidered|ikat|tartan|denim|lace|knit (and serape: many-colored stripes)

const MKB_CLOTH = {
  plain: ["#d9c7a8", "#b8a37f", "#f2e8d4"], stripes: ["#f2ede2", "#2f5f9a", "#c8303a"], checks: ["#f6f6f6", "#c0303a", "#ffffff"],
  dots: ["#2a4a7a", "#ffffff", "#f2c040"], floral: ["#f3e3c8", "#c8405a", "#3a8a4a"], embroidered: ["#1e2028", "#c8303a", "#2f7a4a"],
  ikat: ["#3a2a6a", "#e8b830", "#28a8a8"], tartan: ["#2f5a3a", "#a82a2a", "#e8c050"], denim: ["#3d5f8f", "#e0a040", "#f2f2f2"],
  lace: ["#f6f2e8", "#e2d8c4", "#ffffff"], knit: ["#c8603a", "#f2e6d0", "#3a5a8a"], serape: ["#c8303a", "#f2b030", "#2a8a8a"],
};
function mkbClothColors(art, pat, def) {
  const d = def || MKB_CLOTH[pat] || MKB_CLOTH.plain;
  return { main: mkbC(art, 0, d[0]), pat: mkbC(art, 1, d[1] || mkbTone(d[0], -0.3)), acc: mkbC(art, 2, d[2] || mkbTone(d[0], 0.4)) };
}

// Fill the box (x, y, w, h) with the cloth pattern (the caller clips to the shape). s = pattern size.
function mkbFabric(ctx, pat, C, x, y, w, h, rand, s) {
  s = s || 1;
  ctx.fillStyle = C.main; ctx.fillRect(x, y, w, h);
  const x1 = x + w, y1 = y + h;
  if (pat === "stripes") {
    for (let yy = y; yy < y1; yy += 10 * s) { ctx.fillStyle = C.pat; ctx.fillRect(x, yy, w, 4 * s); ctx.fillStyle = mkbA(C.acc, 0.8); ctx.fillRect(x, yy + 6.5 * s, w, 0.9 * s); }
  } else if (pat === "serape") {
    const cols = [C.main, C.pat, C.acc, "#2a2a6a", "#f2f2e8", C.pat, "#3a9a4a"];
    let i = 0;
    for (let yy = y; yy < y1; i++) { const hh = (i % 3 === 0 ? 6 : i % 3 === 1 ? 2.5 : 4) * s; ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(x, yy, w, hh); yy += hh; }
  } else if (pat === "checks") {
    ctx.fillStyle = mkbA(C.pat, 0.5);
    for (let xx = x; xx < x1; xx += 10 * s) ctx.fillRect(xx, y, 5 * s, h);
    for (let yy = y; yy < y1; yy += 10 * s) ctx.fillRect(x, yy, w, 5 * s);
  } else if (pat === "tartan") {
    ctx.fillStyle = mkbA(C.pat, 0.55);
    for (let xx = x; xx < x1; xx += 16 * s) ctx.fillRect(xx, y, 7 * s, h);
    for (let yy = y; yy < y1; yy += 16 * s) ctx.fillRect(x, yy, w, 7 * s);
    ctx.fillStyle = mkbA(C.acc, 0.9);
    for (let xx = x + 11 * s; xx < x1; xx += 16 * s) ctx.fillRect(xx, y, 1 * s, h);
    for (let yy = y + 11 * s; yy < y1; yy += 16 * s) ctx.fillRect(x, yy, w, 1 * s);
    ctx.fillStyle = "rgba(0,0,0,0.12)";
    for (let xx = x + 3 * s; xx < x1; xx += 16 * s) ctx.fillRect(xx, y, 0.8 * s, h);
  } else if (pat === "dots") {
    ctx.fillStyle = C.pat;
    let r = 0;
    for (let yy = y + 3 * s; yy < y1 + 4; yy += 7 * s, r++) for (let xx = x + (r % 2 ? 3.5 * s : 0); xx < x1 + 4; xx += 7 * s) { ctx.beginPath(); ctx.arc(xx, yy, 1.7 * s, 0, Math.PI * 2); ctx.fill(); }
  } else if (pat === "floral") {
    let r = 0;
    const leaf = /^#[0-9a-f]{6}$/i.test(C.acc) ? C.acc : "#3a8a4a";
    for (let yy = y + 5 * s; yy < y1 + 6; yy += 12 * s, r++) for (let xx = x + (r % 2 ? 6 * s : 0); xx < x1 + 6; xx += 12 * s) {
      mkbLeaf(ctx, xx + 1.5 * s, yy + 1.5 * s, 4 * s, 0.6, leaf, null);
      for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5; mkEllipse(ctx, xx + Math.cos(a) * 1.9 * s, yy + Math.sin(a) * 1.9 * s, 1.7 * s, 1.1 * s, a); ctx.fillStyle = C.pat; ctx.fill(); }
      ctx.beginPath(); ctx.arc(xx, yy, 0.9 * s, 0, Math.PI * 2); ctx.fillStyle = "#f6d24a"; ctx.fill();
    }
  } else if (pat === "embroidered") {
    // cross-stitch bands (like Palestinian/Bedouin tatreez): diamonds and little crosses
    const cell = 1.6 * s;
    for (let yy = y + 6 * s, b = 0; yy < y1; yy += 18 * s, b++) {
      for (let xx = x - 4 * s; xx < x1; xx += 9 * s) {
        for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
          const d = Math.abs(i) + Math.abs(j);
          if (d === 3 || d === 1) { ctx.fillStyle = d === 3 ? C.pat : C.acc; ctx.fillRect(xx + i * cell, yy + j * cell, cell * 0.85, cell * 0.85); }
        }
      }
      ctx.fillStyle = C.acc; for (let xx = x; xx < x1; xx += cell * 2) ctx.fillRect(xx, yy + 7 * s, cell * 0.85, cell * 0.85);
    }
  } else if (pat === "ikat") {
    for (let xx = x + 6 * s, k = 0; xx < x1 + 10; xx += 14 * s, k++) for (let yy = y + (k % 2 ? 9 * s : 0); yy < y1 + 10; yy += 18 * s) {
      for (const [r, col] of [[1, C.pat], [0.55, C.acc], [0.22, C.main]]) {
        ctx.fillStyle = col; ctx.beginPath();
        for (let i = 0; i <= 12; i++) { const t = i / 12, jag = (i % 2 ? 1.2 : -0.6) * s; ctx.lineTo(xx + (5.5 * s * r + jag * r) * Math.sin(t * Math.PI), yy - 8 * s * r + t * 16 * s * r); }
        for (let i = 12; i >= 0; i--) { const t = i / 12, jag = (i % 2 ? 1.2 : -0.6) * s; ctx.lineTo(xx - (5.5 * s * r + jag * r) * Math.sin(t * Math.PI), yy - 8 * s * r + t * 16 * s * r); }
        ctx.fill();
      }
    }
  } else if (pat === "denim") {
    ctx.strokeStyle = "rgba(255,255,255,0.13)"; ctx.lineWidth = 0.7 * s;
    for (let k = -h; k < w; k += 2.2 * s) { ctx.beginPath(); ctx.moveTo(x + k, y1); ctx.lineTo(x + k + h * 0.6, y); ctx.stroke(); }
    for (let i = 0; i < 6; i++) { ctx.fillStyle = "rgba(255,255,255,0.07)"; mkEllipse(ctx, x + rand() * w, y + rand() * h, 3 * s + rand() * 6, 10 * s, 0.1); ctx.fill(); }
  } else if (pat === "lace") {
    ctx.strokeStyle = mkbA(mkbTone(C.main, -0.3), 0.7); ctx.lineWidth = mkbLW(0.6 * s);
    let r = 0;
    for (let yy = y + 3 * s; yy < y1 + 5; yy += 8 * s, r++) for (let xx = x + (r % 2 ? 4 * s : 0); xx < x1 + 5; xx += 8 * s) {
      ctx.beginPath(); ctx.arc(xx, yy, 2.5 * s, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(xx, yy, 0.9 * s, 0, Math.PI * 2); ctx.fillStyle = mkbA(mkbTone(C.main, -0.35), 0.6); ctx.fill();
    }
  } else if (pat === "knit") {
    ctx.lineWidth = 0.9 * s;
    let r = 0;
    for (let yy = y; yy < y1 + 3; yy += 3.2 * s, r++) for (let xx = x; xx < x1 + 3; xx += 3.2 * s) {
      ctx.strokeStyle = mkbA(mkbTone(C.main, -0.4), 0.45); ctx.beginPath(); ctx.moveTo(xx - 1.4 * s, yy - 1.2 * s); ctx.lineTo(xx, yy + 1.4 * s); ctx.lineTo(xx + 1.4 * s, yy - 1.2 * s); ctx.stroke();
      ctx.strokeStyle = mkbA(mkbTone(C.main, 0.35), 0.35); ctx.beginPath(); ctx.moveTo(xx - 1.2 * s, yy - 1.6 * s); ctx.lineTo(xx, yy + 0.8 * s); ctx.stroke();
    }
  } else {
    // plain: a faint weave
    ctx.fillStyle = mkbA(mkbTone(C.main, -0.3), 0.08);
    for (let yy = y; yy < y1; yy += 1.6 * s) ctx.fillRect(x, yy, w, 0.5 * s);
  }
}
// Soft fold lines: [x0, y0, x1, y1] each (a dark crease with a light side).
function mkbFolds(ctx, folds, w) {
  for (const f of folds) {
    ctx.beginPath(); ctx.moveTo(f[0], f[1]); ctx.quadraticCurveTo((f[0] + f[2]) / 2 + (f[4] || 0), (f[1] + f[3]) / 2, f[2], f[3]);
    ctx.strokeStyle = "rgba(20,10,30,0.16)"; ctx.lineWidth = w || 3.2; ctx.stroke();
    ctx.save(); ctx.translate(-(w || 3.2) * 0.8, 0); ctx.strokeStyle = "rgba(255,255,255,0.14)"; ctx.lineWidth = (w || 3.2) * 0.7; ctx.stroke(); ctx.restore();
  }
}
// A piece of cloth: fill with the pattern, shade it (light top-left), fold lines, outline.
function mkbCloth(ctx, path, pat, C, rand, box, folds, s, light) {
  path(); ctx.fillStyle = C.main; ctx.fill();
  ctx.save(); path(); ctx.clip();
  mkbFabric(ctx, pat, C, box[0], box[1], box[2], box[3], rand, s);
  if (folds) mkbFolds(ctx, folds);
  ctx.fillStyle = mkbLin(ctx, box[0], box[1], box[0] + box[2], box[1] + box[3], [[0, `rgba(255,255,255,${light == null ? 0.2 : light})`], [0.45, "rgba(255,255,255,0)"], [1, "rgba(20,10,30,0.28)"]]);
  ctx.fillRect(box[0], box[1], box[2], box[3]);
  ctx.restore();
  path(); mkbLine(ctx, 1.5, mkbA(mkbTone(C.main, -0.65), 0.6));
}
// A row of stitches along a path.
function mkbStitch(ctx, pts, col, closed) {
  ctx.save(); ctx.setLineDash([1.8, 1.6]); ctx.strokeStyle = col; ctx.lineWidth = mkbLW(0.8);
  mkbCurve(ctx, pts, closed); ctx.stroke(); ctx.restore();
}
function mkbButton(ctx, x, y, r, col) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, x, y, r, col); ctx.fill(); mkbLine(ctx, 0.8);
  ctx.fillStyle = mkbA(mkbTone(col, -0.6), 0.7);
  for (const d of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { ctx.beginPath(); ctx.arc(x + d[0] * r * 0.28, y + d[1] * r * 0.28, r * 0.13, 0, Math.PI * 2); ctx.fill(); }
}
function mkbFringe(ctx, x0, y0, x1, y1, len, col, n) {
  ctx.strokeStyle = col; ctx.lineWidth = mkbLW(1.1);
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (i % 2 ? 0.6 : -0.6), y + len * (0.85 + (i % 3) * 0.08)); ctx.stroke();
  }
}

// ---------- Textiles ----------
// type: folded|roll|scarf|rug|towel|tablecloth|blanket|pillow|tote|tallit|embroidery · pat (above) · c: [main, pattern, accent]

// A neat folded pile of cloth seen from the front-top: top face, front with rounded layer edges, side.
function mkbFoldedPile(ctx, pat, C, rand, layers, thick, top) {
  const L = layers || 3, th = thick || 9;
  const x0 = -40, x1 = 32, dx = 10, dy = -16;
  const yTop = (top != null ? top : 30) - L * th;
  const front = () => {
    ctx.beginPath(); ctx.moveTo(x0 + 2, yTop);
    ctx.lineTo(x1 - 2, yTop);
    for (let i = 0; i < L; i++) { const y = yTop + i * th; ctx.quadraticCurveTo(x1 + 3, y + th * 0.5, x1 - 1, y + th); }
    ctx.lineTo(x0 + 1, yTop + L * th);
    for (let i = L - 1; i >= 0; i--) { const y = yTop + i * th; ctx.quadraticCurveTo(x0 - 3, y + th * 0.5, x0 + 2, y); }
    ctx.closePath();
  };
  const side = () => mkbPoly(ctx, [[x1 - 1, yTop], [x1 - 1 + dx, yTop + dy], [x1 - 1 + dx, yTop + dy + L * th], [x1 - 1, yTop + L * th]]);
  const topF = () => mkbPoly(ctx, [[x0 + 2, yTop], [x0 + 2 + dx, yTop + dy], [x1 - 1 + dx, yTop + dy], [x1 - 1, yTop]]);
  mkbShadow(ctx, 44, yTop + L * th + 2);
  // side (darker)
  side(); ctx.fillStyle = mkbTone(C.main, -0.3); ctx.fill();
  ctx.save(); side(); ctx.clip(); ctx.globalAlpha = 0.55; mkbFabric(ctx, pat, { main: mkbTone(C.main, -0.3), pat: mkbTone(C.pat, -0.3), acc: mkbTone(C.acc, -0.3) }, x1 - 2, yTop + dy, dx + 2, L * th - dy, rand); ctx.globalAlpha = 1;
  ctx.fillStyle = "rgba(20,10,30,0.25)"; ctx.fillRect(x1 - 2, yTop + dy, dx + 3, L * th - dy); ctx.restore();
  side(); mkbLine(ctx, 1.3, mkbA(mkbTone(C.main, -0.65), 0.6));
  // front: the folded edges (each layer bulges)
  mkbCloth(ctx, front, pat, C, rand, [x0 - 4, yTop, x1 - x0 + 8, L * th], null, 1, 0.1);
  ctx.save(); front(); ctx.clip();
  for (let i = 0; i < L; i++) {
    const y = yTop + i * th;
    ctx.fillStyle = mkbLin(ctx, 0, y, 0, y + th, [[0, "rgba(255,255,255,0.22)"], [0.35, "rgba(255,255,255,0)"], [0.8, "rgba(20,10,30,0.12)"], [1, "rgba(20,10,30,0.35)"]]);
    ctx.fillRect(x0 - 4, y, x1 - x0 + 8, th);
  }
  ctx.restore();
  // top face (lightest), with the pattern lying flat
  topF(); ctx.fillStyle = C.main; ctx.fill();
  ctx.save(); topF(); ctx.clip();
  ctx.translate(x0 + 2, yTop); ctx.transform(1, 0, dx / 18, dy / 18, 0, 0);
  mkbFabric(ctx, pat, C, -6, -2, x1 - x0 + 14, 22, rand, 1);
  ctx.setTransform(ctx.getTransform());
  ctx.restore();
  ctx.save(); topF(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.fillRect(x0, yTop + dy - 2, x1 - x0 + dx + 4, -dy + 4); ctx.restore();
  topF(); mkbLine(ctx, 1.3, mkbA(mkbTone(C.main, -0.65), 0.6));
  return { yTop, x0, x1, dx, dy, th, L };
}

MK_ART.textile = mkbKind(function (ctx, art, rand) {
  const type = art.type || "folded";
  const defPat = { rug: "ikat", tablecloth: "checks", blanket: "tartan", towel: "plain", tallit: "plain", embroidery: "plain" }[type] || "plain";
  const pat = art.pat || defPat;
  let C = mkbClothColors(art, pat, type === "rug" && !art.pat ? ["#a8302a", "#1f3a6a", "#e8c070"] : type === "towel" ? ["#f4f1ea", "#3a7fc0", "#ffffff"] : type === "tallit" ? ["#f6f4ee", "#1a1a22", "#c8ccd8"] : null);
  const edge = mkbA(mkbTone(C.main, -0.65), 0.6);

  if (type === "roll") {
    // a bolt of fabric lying down, the end showing the rolled layers, a loose end hanging in front
    mkbShadow(ctx, 44, 30);
    const body = () => { mkRoundRect(ctx, -42, -20, 72, 36, 4); };
    mkbCloth(ctx, body, pat, C, rand, [-44, -22, 76, 40], null, 1);
    ctx.save(); body(); ctx.clip();
    ctx.fillStyle = mkbLin(ctx, 0, -20, 0, 16, [[0, "rgba(255,255,255,0.3)"], [0.25, "rgba(255,255,255,0.05)"], [0.7, "rgba(20,10,30,0.1)"], [1, "rgba(20,10,30,0.42)"]]); ctx.fillRect(-44, -22, 76, 40);
    ctx.restore();
    // the end: spiral of layers and the cardboard core
    mkEllipse(ctx, 30, -2, 9, 18); ctx.fillStyle = mkbTone(C.main, -0.15); ctx.fill(); mkbLine(ctx, 1.3, edge);
    ctx.strokeStyle = mkbA(mkbTone(C.main, -0.5), 0.55); ctx.lineWidth = mkbLW(0.8);
    for (let k = 1; k <= 4; k++) { mkEllipse(ctx, 30 + k * 0.4, -2, 9 - k * 1.6, 18 - k * 3.2); ctx.stroke(); }
    mkEllipse(ctx, 31.5, -2, 2.6, 5); ctx.fillStyle = "#c8a070"; ctx.fill(); mkEllipse(ctx, 31.8, -2, 1.3, 2.8); ctx.fillStyle = "#4a3020"; ctx.fill();
    // the loose end
    const flap = () => { ctx.beginPath(); ctx.moveTo(-30, 14); ctx.lineTo(14, 14); ctx.quadraticCurveTo(16, 26, 12, 40); ctx.quadraticCurveTo(0, 36, -8, 41); ctx.quadraticCurveTo(-20, 37, -32, 42); ctx.quadraticCurveTo(-28, 28, -30, 14); ctx.closePath(); };
    mkbCloth(ctx, flap, pat, C, rand, [-34, 12, 52, 32], [[-12, 16, -16, 40, 2], [4, 16, 6, 38, -2]], 1);
    ctx.save(); flap(); ctx.clip(); ctx.fillStyle = mkbLin(ctx, 0, 14, 0, 22, [[0, "rgba(20,10,30,0.35)"], [1, "rgba(20,10,30,0)"]]); ctx.fillRect(-34, 12, 52, 12); ctx.restore();
    return;
  }

  if (type === "scarf") {
    // hanging over a peg: a loop on top, two tails with fringe
    mkbShadow(ctx, 30, 45, 0.25);
    const left = () => { ctx.beginPath(); ctx.moveTo(-14, -34); ctx.quadraticCurveTo(-6, -44, 4, -38); ctx.lineTo(-2, -30); ctx.bezierCurveTo(-4, -4, 2, 14, -2, 38); ctx.lineTo(-24, 36); ctx.bezierCurveTo(-18, 12, -22, -10, -14, -34); ctx.closePath(); };
    const right = () => { ctx.beginPath(); ctx.moveTo(-2, -38); ctx.quadraticCurveTo(10, -44, 16, -32); ctx.bezierCurveTo(22, -8, 18, 10, 26, 30); ctx.lineTo(6, 36); ctx.bezierCurveTo(2, 12, 4, -10, -2, -30); ctx.closePath(); };
    mkbCloth(ctx, right, pat, C, rand, [-6, -46, 36, 84], [[10, -28, 14, 30, 2]], 0.9);
    mkbFringe(ctx, 7, 35.5, 25, 30, 8, C.pat === C.main ? mkbTone(C.main, -0.2) : C.main, 8);
    mkbCloth(ctx, left, pat, C, rand, [-26, -46, 34, 86], [[-12, -24, -14, 32, -2]], 0.9);
    mkbFringe(ctx, -23, 36, -3, 38, 8, C.pat === C.main ? mkbTone(C.main, -0.2) : C.main, 8);
    // the peg
    ctx.beginPath(); ctx.arc(0, -40, 3.2, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 0, -40, 3.2, "#a87a4a"); ctx.fill(); mkbLine(ctx, 1);
    return;
  }

  if (type === "rug") {
    mkbShadow(ctx, 46, 34);
    ctx.save(); ctx.translate(0, 8); ctx.scale(1, 0.62);
    const field = () => { ctx.beginPath(); ctx.rect(-40, -34, 80, 72); };
    // fringes
    for (const y of [-34, 38]) { ctx.save(); ctx.translate(0, 0); mkbFringe(ctx, -38, y, 38, y, y < 0 ? -6 : 7, "#efe4cc", 26); ctx.restore(); }
    field(); ctx.fillStyle = C.main; ctx.fill();
    ctx.save(); field(); ctx.clip();
    mkbFabric(ctx, pat === "plain" ? "plain" : pat, C, -40, -34, 80, 72, rand, 1.2);
    // borders: a wide one with a zigzag, then a thin line
    ctx.strokeStyle = C.pat === C.main ? mkbTone(C.main, -0.4) : (pat === "plain" ? C.pat : mkbTone(C.main, -0.45)); ctx.lineWidth = 9; ctx.strokeRect(-35.5, -29.5, 71, 63);
    ctx.strokeStyle = C.acc; ctx.lineWidth = 1.6; ctx.beginPath();
    for (let x = -36; x <= 36; x += 4) ctx.lineTo(x, -29.5 + ((x / 4) % 2 ? 2.4 : -2.4)); ctx.stroke();
    ctx.beginPath(); for (let x = -36; x <= 36; x += 4) ctx.lineTo(x, 33.5 + ((x / 4) % 2 ? 2.4 : -2.4)); ctx.stroke();
    ctx.beginPath(); for (let y = -28; y <= 32; y += 4) ctx.lineTo(-35.5 + ((y / 4) % 2 ? 2.4 : -2.4), y); ctx.stroke();
    ctx.beginPath(); for (let y = -28; y <= 32; y += 4) ctx.lineTo(35.5 + ((y / 4) % 2 ? 2.4 : -2.4), y); ctx.stroke();
    if (pat === "plain") {
      // the medallion
      mkbPoly(ctx, [[0, -20], [22, 2], [0, 24], [-22, 2]]); ctx.fillStyle = C.pat; ctx.fill();
      mkbPoly(ctx, [[0, -12], [14, 2], [0, 16], [-14, 2]]); ctx.fillStyle = C.acc; ctx.fill();
      mkbPoly(ctx, [[0, -5], [7, 2], [0, 9], [-7, 2]]); ctx.fillStyle = C.main; ctx.fill();
      for (const p of [[-24, -18], [24, -18], [-24, 22], [24, 22]]) { mkbPoly(ctx, [[p[0], p[1] - 5], [p[0] + 5, p[1]], [p[0], p[1] + 5], [p[0] - 5, p[1]]]); ctx.fillStyle = C.acc; ctx.fill(); }
    }
    ctx.fillStyle = mkbLin(ctx, -40, -34, 40, 38, [[0, "rgba(255,255,255,0.15)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(20,10,30,0.25)"]]); ctx.fillRect(-40, -34, 80, 72);
    ctx.restore();
    field(); mkbLine(ctx, 1.6, edge);
    ctx.restore();
    return;
  }

  if (type === "towel" || type === "folded" || type === "blanket" || type === "tallit") {
    if (type === "towel") {
      const f = mkbFoldedPile(ctx, "plain", C, rand, 2, 12, 28);
      // the stripe band near the edge, and terry loops
      ctx.save(); ctx.beginPath(); ctx.rect(-44, f.yTop - 1, 80, f.L * f.th + 2); ctx.clip();
      ctx.fillStyle = C.pat; ctx.fillRect(14, f.yTop, 4, f.L * f.th); ctx.fillRect(20, f.yTop, 1.6, f.L * f.th);
      ctx.restore();
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      for (let i = 0; i < 60; i++) { ctx.beginPath(); ctx.arc(-38 + rand() * 66, f.yTop + rand() * f.L * f.th, 0.6, 0, Math.PI * 2); ctx.fill(); }
      // second, smaller rolled towel on top
      ctx.save(); ctx.translate(-2, f.yTop - 10);
      mkRoundRect(ctx, -26, -8, 46, 16, 8); ctx.fillStyle = mkbLin(ctx, 0, -8, 0, 8, [[0, mkbTone(C.pat, 0.35)], [0.5, C.pat], [1, mkbTone(C.pat, -0.3)]]); ctx.fill(); mkbLine(ctx, 1.3, mkbA(mkbTone(C.pat, -0.6), 0.6));
      mkEllipse(ctx, 20, 0, 5, 8); ctx.fillStyle = mkbTone(C.pat, 0.15); ctx.fill(); mkbLine(ctx, 1.1, mkbA(mkbTone(C.pat, -0.6), 0.6));
      ctx.beginPath(); ctx.arc(20, 0, 4, -1.4, 3.4); ctx.strokeStyle = mkbA(mkbTone(C.pat, -0.5), 0.6); ctx.lineWidth = mkbLW(0.8); ctx.stroke();
      ctx.restore();
      return;
    }
    const blanket = type === "blanket";
    const f = mkbFoldedPile(ctx, type === "tallit" ? "plain" : pat, C, rand, blanket ? 2 : 3, blanket ? 14 : 9, 30);
    if (type === "tallit") {
      // black stripes near the ends, the silver neckband on top, fringes (tzitzit) at the corners
      ctx.save(); ctx.beginPath(); ctx.rect(-44, f.yTop - 20, 90, f.L * f.th + 22); ctx.clip();
      for (const x of [-32, -28, -24, 14, 18, 22]) { ctx.fillStyle = mkbA(C.pat, 0.85); ctx.fillRect(x, f.yTop, x === -28 || x === 18 ? 1.4 : 2.6, f.L * f.th); }
      ctx.restore();
      ctx.save(); ctx.translate(f.x0 + 2, f.yTop); ctx.transform(1, 0, f.dx / 18, f.dy / 18, 0, 0);
      ctx.fillStyle = mkbMetal(ctx, 16, 4, 52, 14, "silver"); ctx.fillRect(16, 5, 36, 9);
      ctx.strokeStyle = "rgba(90,100,120,0.6)"; ctx.lineWidth = mkbLW(0.5); for (let x = 18; x < 52; x += 3) { ctx.beginPath(); ctx.moveTo(x, 6); ctx.lineTo(x + 1.5, 13); ctx.stroke(); }
      ctx.restore();
      for (const x of [f.x0 + 1, f.x1 - 1]) {
        const y = f.yTop + f.L * f.th;
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = mkbLW(1.1);
        for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(x, y - 2); ctx.quadraticCurveTo(x + i, y + 6, x + i * 1.4, y + 13); ctx.stroke(); }
        ctx.strokeStyle = "rgba(120,120,130,0.7)"; ctx.lineWidth = mkbLW(0.6); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(x + i * 1.4 + 0.5, y + 1); ctx.lineTo(x + i * 1.4 + 0.5, y + 13); ctx.stroke(); }
        mkEllipse(ctx, x, y + 3, 2.2, 1.6); ctx.fillStyle = "#f4f4f0"; ctx.fill(); mkbLine(ctx, 0.6);
      }
    } else if (blanket) {
      // blanket stitch along the front edge and a fringe on the side
      ctx.strokeStyle = mkbA(C.acc, 0.9); ctx.lineWidth = mkbLW(1);
      for (let x = f.x0 + 3; x < f.x1 - 2; x += 3.5) { ctx.beginPath(); ctx.moveTo(x, f.yTop + f.L * f.th - 0.5); ctx.lineTo(x, f.yTop + f.L * f.th - 4); ctx.stroke(); }
      mkbFringe(ctx, f.x1 + 1, f.yTop + 2, f.x1 + 1, f.yTop + f.L * f.th - 2, 0, C.pat, 1);
      ctx.strokeStyle = C.acc; ctx.lineWidth = mkbLW(1.2);
      for (let y = f.yTop + 2; y < f.yTop + f.L * f.th; y += 2.5) { ctx.beginPath(); ctx.moveTo(f.x1 + 1, y); ctx.lineTo(f.x1 + 7, y + 1); ctx.stroke(); }
    } else if (pat === "lace") {
      // scalloped lace edge
      ctx.fillStyle = C.main;
      for (let x = f.x0 + 3; x < f.x1; x += 5) { ctx.beginPath(); ctx.arc(x, f.yTop + f.L * f.th, 2.5, 0, Math.PI); ctx.fill(); ctx.strokeStyle = edge; ctx.lineWidth = mkbLW(0.7); ctx.stroke(); }
    }
    return;
  }

  if (type === "tablecloth") {
    // draped over a little round table
    mkbShadow(ctx, 40, 42);
    const top = () => mkEllipse(ctx, 0, -18, 40, 12);
    const skirt = () => {
      ctx.beginPath(); ctx.moveTo(-40, -18); ctx.ellipse(0, -18, 40, 12, 0, Math.PI, 0, true);
      ctx.quadraticCurveTo(44, 10, 40, 34);
      for (let i = 0; i <= 8; i++) { const x = 40 - i * 10; ctx.quadraticCurveTo(x - 5, 40 + (i % 2) * 2, x - 10, 34 + ((i + 1) % 2) * 3); }
      ctx.quadraticCurveTo(-44, 10, -40, -18); ctx.closePath();
    };
    mkbCloth(ctx, skirt, pat, C, rand, [-46, -20, 92, 62], [[-26, -6, -30, 36, -3], [-8, -4, -10, 38, 2], [12, -4, 12, 38, -2], [30, -8, 32, 36, 3]], 1);
    ctx.save(); top(); ctx.clip(); ctx.translate(0, -18); ctx.scale(1, 0.32);
    mkbFabric(ctx, pat, C, -42, -40, 84, 80, rand, 1);
    ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fillRect(-42, -40, 84, 80);
    ctx.restore();
    top(); mkbLine(ctx, 1.2, mkbA(mkbTone(C.main, -0.6), 0.35));
    return;
  }

  if (type === "pillow") {
    mkbShadow(ctx, 40, 36);
    const path = () => {
      ctx.beginPath(); ctx.moveTo(-38, -30);
      ctx.quadraticCurveTo(0, -24, 38, -32); ctx.quadraticCurveTo(32, 0, 40, 30);
      ctx.quadraticCurveTo(0, 24, -40, 32); ctx.quadraticCurveTo(-32, 0, -38, -30); ctx.closePath();
    };
    mkbCloth(ctx, path, pat, C, rand, [-42, -34, 84, 68], [[-36, -28, -12, -8, 2], [36, -30, 14, -8, -2], [-38, 30, -14, 10, 2], [38, 28, 14, 10, -2]], 1.1);
    ctx.save(); path(); ctx.clip();
    const g = ctx.createRadialGradient(-8, -8, 4, 0, 0, 50); g.addColorStop(0, "rgba(255,255,255,0.28)"); g.addColorStop(0.6, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(20,10,30,0.3)");
    ctx.fillStyle = g; ctx.fillRect(-44, -36, 88, 72); ctx.restore();
    // piping around the edge, tassels at the corners
    path(); ctx.strokeStyle = C.acc; ctx.lineWidth = 1.6; ctx.stroke();
    for (const p of [[-38, -30], [38, -32], [40, 30], [-40, 32]]) {
      ctx.beginPath(); ctx.arc(p[0], p[1], 2.4, 0, Math.PI * 2); ctx.fillStyle = C.acc; ctx.fill();
      mkbFringe(ctx, p[0] - 1.5, p[1] + 1, p[0] + 1.5, p[1] + 1, 6, C.acc, 3);
    }
    return;
  }

  if (type === "tote") {
    mkbShadow(ctx, 36, 42);
    // handles behind
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 18, -12); ctx.bezierCurveTo(k * 18, -46, k * 4, -46, k * 4, -12); ctx.strokeStyle = mkbA(mkbTone(C.main, -0.6), 0.6); ctx.lineWidth = 6.4; ctx.stroke(); ctx.strokeStyle = mkbTone(C.main, -0.12); ctx.lineWidth = 4.6; ctx.stroke(); }
    const bag = () => { ctx.beginPath(); ctx.moveTo(-30, -14); ctx.lineTo(30, -14); ctx.lineTo(34, 38); ctx.quadraticCurveTo(0, 41, -34, 38); ctx.closePath(); };
    mkbCloth(ctx, bag, pat, C, rand, [-36, -16, 72, 58], [[-14, -12, -18, 36, -2], [16, -12, 20, 36, 2]], 1);
    mkbStitch(ctx, [[-29, -10], [29, -10]], mkbA(mkbTone(C.main, -0.5), 0.7));
    if (pat === "plain") {
      // a printed design on plain bags
      mkbHeart(ctx, 0, 12, 10); ctx.fillStyle = C.pat; ctx.fill();
      mkbShine(ctx, -4, 7, 3, 1.5, -0.5, 0.35);
    }
    return;
  }

  if (type === "embroidery") {
    // an embroidery hoop with a cross-stitched flower, a needle and thread
    mkbShadow(ctx, 40, 38);
    const R = 34;
    ctx.beginPath(); ctx.arc(0, 0, R + 3, 0, Math.PI * 2); ctx.fillStyle = mkbTone("#c8995a", -0.15); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fillStyle = C.main; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = mkbA(mkbTone(C.main, -0.3), 0.18); for (let x = -R; x < R; x += 2) ctx.fillRect(x, -R, 0.5, R * 2);
    const cell = 3.2;
    const px = (i, j, col) => {
      ctx.strokeStyle = col; ctx.lineWidth = mkbLW(1.1);
      const x = i * cell, y = j * cell;
      ctx.beginPath(); ctx.moveTo(x - 1.2, y - 1.2); ctx.lineTo(x + 1.2, y + 1.2); ctx.moveTo(x + 1.2, y - 1.2); ctx.lineTo(x - 1.2, y + 1.2); ctx.stroke();
    };
    for (let i = -4; i <= 4; i++) for (let j = -6; j <= 2; j++) { const d = Math.hypot(i, (j + 2) * 1.1); if (d < 3.6) px(i, j, d < 1.4 ? C.acc === C.main ? "#e8b830" : "#e8b830" : C.pat); }
    for (let j = 2; j <= 8; j++) px(0, j, C.acc);
    for (const s of [-1, 1]) for (let k = 1; k <= 3; k++) px(s * k, 5 - k + (s > 0 ? 0 : 1), C.acc);
    // a border of little diamonds
    for (let i = -7; i <= 7; i += 2) px(i, -9, C.pat);
    ctx.fillStyle = mkbLin(ctx, -R, -R, R, R, [[0, "rgba(255,255,255,0.18)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(20,10,30,0.15)"]]); ctx.fillRect(-R, -R, R * 2, R * 2);
    ctx.restore();
    // the wooden hoop and its screw
    ctx.beginPath(); ctx.arc(0, 0, R + 1.5, 0, Math.PI * 2); ctx.strokeStyle = "#8a5a2a"; ctx.lineWidth = 6.5; ctx.stroke();
    ctx.strokeStyle = mkbLin(ctx, -R, -R, R, R, [[0, "#f0cf98"], [0.5, "#c8995a"], [1, "#9a6a34"]]); ctx.lineWidth = 4.8; ctx.stroke();
    mkRoundRect(ctx, -5, -R - 10, 10, 8, 2); mkbPaint(ctx, mkbMetal(ctx, -5, -R - 10, 5, -R - 2, "brass"), 1);
    // needle and thread
    ctx.strokeStyle = C.pat; ctx.lineWidth = mkbLW(1.1); ctx.beginPath(); ctx.moveTo(8, -6); ctx.bezierCurveTo(30, -20, 44, 10, 30, 30); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, 24); ctx.lineTo(42, 42); ctx.strokeStyle = "#5a6070"; ctx.lineWidth = 2.6; ctx.stroke(); ctx.strokeStyle = "#e8eef4"; ctx.lineWidth = 1.4; ctx.stroke();
    return;
  }

  // folded (and unknown)
  const f = mkbFoldedPile(ctx, pat, C, rand, 3, 9, 30);
  if (pat === "lace") { ctx.fillStyle = C.main; for (let x = f.x0 + 3; x < f.x1; x += 5) { ctx.beginPath(); ctx.arc(x, f.yTop + f.L * f.th, 2.5, 0, Math.PI); ctx.fill(); ctx.strokeStyle = edge; ctx.lineWidth = mkbLW(0.7); ctx.stroke(); } }
});

// ---------- Clothes ----------
// type: shirt|tshirt|blouse|dress|skirt|pants|jeans|shorts|jacket|coat|sweater|hoodie|hat|cap|beanie|sunhat|kippah|scarf|socks|
// sandals|shoes|boots|apron|vest|poncho|sombrero|gloves|swimsuit|sunglasses|belt · pat (as textile) · c: [main, pattern, accent]

const MKB_CLOTHES_DEF = {
  shirt: "#8fb4dc", tshirt: "#e85a4a", blouse: "#f4cdd8", dress: "#d84a6a", skirt: "#3a5a9a", pants: "#c8b48a", jeans: "#3d5f8f",
  shorts: "#e8a040", jacket: "#5d6b3a", coat: "#a8743e", sweater: "#c8503a", hoodie: "#5a6ab0", hat: "#5a4a3a", cap: "#d83a3a",
  beanie: "#2a8a8a", sunhat: "#e8cf8a", kippah: "#f4f4f0", scarf: "#c8303a", socks: "#f0f0f0", sandals: "#a8683a", shoes: "#3d6fd8",
  boots: "#7a4a2a", apron: "#3a7a5a", vest: "#4a4a5a", poncho: "#c8303a", sombrero: "#e8cf8a", gloves: "#7a3a2a", swimsuit: "#1fa0c8",
  sunglasses: "#2a2a2a", belt: "#6a3a1a",
};

MK_ART.clothes = mkbKind(function (ctx, art, rand) {
  const type = art.type || "tshirt";
  const pat = art.pat || { jeans: "denim", sweater: "knit", beanie: "knit", poncho: "serape", kippah: "knit", socks: "stripes", scarf: "stripes" }[type] || "plain";
  const def = MKB_CLOTHES_DEF[type] || "#7a8ab0";
  const C = mkbClothColors(art, pat, [def, pat === "plain" ? mkbTone(def, -0.25) : (MKB_CLOTH[pat] || [])[1] || mkbTone(def, -0.3), (MKB_CLOTH[pat] || [])[2] || mkbTone(def, 0.4)]);
  if (pat === "denim" && !art.c) C.main = "#3d5f8f";
  const edge = mkbA(mkbTone(C.main, -0.65), 0.6);
  const darker = mkbTone(C.main, -0.18);
  const box = [-46, -46, 92, 92];
  const cloth = (path, folds, s) => mkbCloth(ctx, path, pat, C, rand, box, folds, s || 1);
  const trim = (path, col) => { path(); ctx.fillStyle = col || darker; ctx.fill(); mkbLine(ctx, 1.2, edge); };

  // tops: a body with sleeves (laid flat)
  const top = (sleeve, len, opts) => {
    opts = opts || {};
    const by = len || 38, sh = -32, nw = opts.neckW || 10;
    const path = () => {
      ctx.beginPath();
      ctx.moveTo(-nw, sh - 4);
      ctx.lineTo(-24, sh);
      if (sleeve === "long") { ctx.lineTo(-38, sh + 12); ctx.lineTo(-44, 30); ctx.lineTo(-33, 32); ctx.lineTo(-28, sh + 22); }
      else if (sleeve === "puff") { ctx.bezierCurveTo(-46, sh - 6, -50, sh + 16, -36, sh + 18); ctx.lineTo(-27, sh + 14); }
      else if (sleeve === "short") { ctx.lineTo(-44, sh + 14); ctx.lineTo(-36, sh + 24); ctx.lineTo(-27, sh + 18); }
      else { ctx.quadraticCurveTo(-22, sh + 12, -27, sh + 18); }
      ctx.lineTo(-27 - (opts.flare || 0), by);
      ctx.quadraticCurveTo(0, by + 2, 27 + (opts.flare || 0), by);
      ctx.lineTo(27, sh + 18);
      if (sleeve === "long") { ctx.lineTo(28, sh + 22); ctx.lineTo(33, 32); ctx.lineTo(44, 30); ctx.lineTo(38, sh + 12); }
      else if (sleeve === "puff") { ctx.lineTo(36, sh + 18); ctx.bezierCurveTo(50, sh + 16, 46, sh - 6, 24, sh); }
      else if (sleeve === "short") { ctx.lineTo(36, sh + 24); ctx.lineTo(44, sh + 14); }
      else { ctx.quadraticCurveTo(22, sh + 12, 24, sh); }
      ctx.lineTo(24, sh); ctx.lineTo(nw, sh - 4);
      if (opts.vneck) ctx.lineTo(0, sh + opts.vneck); else ctx.quadraticCurveTo(0, sh + 6, -nw, sh - 4);
      ctx.closePath();
    };
    // the inside back of the neck
    ctx.beginPath(); ctx.moveTo(-nw, sh - 4); ctx.quadraticCurveTo(0, sh - 7, nw, sh - 4); ctx.lineTo(nw, sh - 2); ctx.quadraticCurveTo(0, sh + 6, -nw, sh - 2); ctx.closePath();
    ctx.fillStyle = mkbTone(C.main, -0.4); ctx.fill(); mkbLine(ctx, 1.1, edge);
    cloth(path, [[-14, sh + 8, -16, by - 2, -2], [12, sh + 10, 16, by - 2, 2], [-28, sh + 16, -38, 26, 0], [28, sh + 16, 38, 26, 0]]);
    return { path, sh, by, nw };
  };

  if (type === "tshirt" || type === "shirt" || type === "blouse" || type === "sweater" || type === "hoodie" || type === "swimsuit") {
    mkbShadow(ctx, 40, 42, 0.25);
    if (type === "hoodie") {
      // the hood behind the neck
      ctx.beginPath(); ctx.moveTo(-16, -34); ctx.bezierCurveTo(-22, -50, 22, -50, 16, -34); ctx.closePath(); ctx.fillStyle = mkbTone(C.main, -0.25); ctx.fill(); mkbLine(ctx, 1.2, edge);
    }
    if (type === "swimsuit") {
      const path = () => {
        ctx.beginPath(); ctx.moveTo(-14, -40); ctx.lineTo(-10, -40); ctx.quadraticCurveTo(-8, -26, 0, -22); ctx.quadraticCurveTo(8, -26, 10, -40); ctx.lineTo(14, -40);
        ctx.quadraticCurveTo(14, -24, 20, -16); ctx.quadraticCurveTo(14, 4, 20, 22); ctx.quadraticCurveTo(10, 24, 6, 36); ctx.lineTo(-6, 36); ctx.quadraticCurveTo(-10, 24, -20, 22); ctx.quadraticCurveTo(-14, 4, -20, -16); ctx.quadraticCurveTo(-14, -24, -14, -40); ctx.closePath();
      };
      cloth(path, [[-8, -14, -6, 20, -2], [8, -14, 6, 20, 2]]);
      mkbShine(ctx, -9, -8, 3, 10, 0.1, 0.25);
      return;
    }
    const sl = type === "tshirt" ? "short" : type === "blouse" ? "puff" : "long";
    const t = top(sl, 38, { vneck: type === "blouse" ? 12 : 0, neckW: type === "blouse" ? 11 : 10 });
    if (type === "sweater" || type === "hoodie") {
      // ribbed cuffs, waistband, collar
      const rib = (x, y, w, h) => { mkRoundRect(ctx, x, y, w, h, 1.5); ctx.fillStyle = darker; ctx.fill(); mkbLine(ctx, 1.1, edge); ctx.strokeStyle = mkbA(mkbTone(C.main, -0.45), 0.5); ctx.lineWidth = mkbLW(0.6); for (let i = x + 1.5; i < x + w; i += 1.8) { ctx.beginPath(); ctx.moveTo(i, y + 0.5); ctx.lineTo(i, y + h - 0.5); ctx.stroke(); } };
      rib(-28, 32, 56, 7);
      ctx.save(); ctx.translate(-38.5, 30); ctx.rotate(0.06); rib(-5.5, -1, 11, 6); ctx.restore();
      ctx.save(); ctx.translate(38.5, 30); ctx.rotate(-0.06); rib(-5.5, -1, 11, 6); ctx.restore();
      if (type === "sweater") { ctx.beginPath(); ctx.moveTo(-10, -36); ctx.quadraticCurveTo(0, -24, 10, -36); ctx.strokeStyle = darker; ctx.lineWidth = 3.4; ctx.stroke(); }
      if (type === "hoodie") {
        ctx.beginPath(); ctx.moveTo(-15, 12); ctx.lineTo(15, 12); ctx.lineTo(19, 28); ctx.lineTo(-19, 28); ctx.closePath(); ctx.fillStyle = mkbA(mkbTone(C.main, -0.12), 1); ctx.fill(); mkbLine(ctx, 1.1, edge);
        for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 5, -30); ctx.quadraticCurveTo(k * 6, -18, k * 4, -8); ctx.strokeStyle = C.acc; ctx.lineWidth = 1.4; ctx.stroke(); ctx.beginPath(); ctx.arc(k * 4, -7, 1.4, 0, Math.PI * 2); ctx.fillStyle = "#c0c4cc"; ctx.fill(); }
      }
    }
    if (type === "shirt") {
      // collar points, button placket, a pocket
      for (const k of [-1, 1]) { mkbPoly(ctx, [[k * 2, -32], [k * 11, -38], [k * 13, -26]]); ctx.fillStyle = mkbTone(C.main, 0.08); ctx.fill(); mkbLine(ctx, 1.1, edge); }
      ctx.strokeStyle = edge; ctx.lineWidth = mkbLW(0.8); ctx.beginPath(); ctx.moveTo(-3, -30); ctx.lineTo(-3, 38); ctx.moveTo(3, -30); ctx.lineTo(3, 38); ctx.stroke();
      for (let y = -24; y < 36; y += 11) mkbButton(ctx, 0, y, 1.8, "#f4f2ea");
      mkRoundRect(ctx, 9, -16, 11, 12, 1.5); ctx.strokeStyle = edge; ctx.stroke();
      for (const k of [-1, 1]) { mkRoundRect(ctx, k * 38.5 - 5, 27, 10, 5, 1); ctx.fillStyle = darker; ctx.fill(); }
    }
    if (type === "blouse") {
      // a ruffle along the neckline
      ctx.strokeStyle = C.acc; ctx.lineWidth = 1.8;
      ctx.beginPath(); for (let i = 0; i <= 10; i++) { const t = i / 10; const x = -11 + t * 11, y = -36 + t * 12; ctx.lineTo(x + Math.sin(i * 1.8) * 0.8, y); } ctx.stroke();
      ctx.beginPath(); for (let i = 0; i <= 10; i++) { const t = i / 10; const x = 11 - t * 11, y = -36 + t * 12; ctx.lineTo(x + Math.sin(i * 1.8) * 0.8, y); } ctx.stroke();
      mkbButton(ctx, 0, -18, 1.6, "#f8f4ec"); mkbButton(ctx, 0, -8, 1.6, "#f8f4ec");
    }
    if (type === "tshirt" && pat === "plain") {
      // a little printed star
      mkbStar(ctx, 0, -6, 8, 3.6, 5); ctx.fillStyle = mkbA(C.acc, 0.9); ctx.fill();
      mkbStitch(ctx, [[-26, 34], [26, 34]], mkbA(mkbTone(C.main, -0.5), 0.6));
    }
    return;
  }

  if (type === "jacket" || type === "coat" || type === "vest") {
    mkbShadow(ctx, 40, 44, 0.25);
    const len = type === "coat" ? 44 : 34;
    // the lining showing in the open neck
    mkbPoly(ctx, [[-10, -36], [10, -36], [0, -4]]); ctx.fillStyle = type === "vest" ? "#f2f2ee" : mkbTone(C.acc, -0.2); ctx.fill();
    const t = top(type === "vest" ? "none" : "long", len, { vneck: 30, neckW: 10, flare: type === "coat" ? 4 : 0 });
    // lapels
    if (type !== "vest") for (const k of [-1, 1]) { mkbPoly(ctx, [[k * 10, -36], [k * 18, -32], [k * 13, -22], [k * 6, -14], [k * 1, -6]]); ctx.fillStyle = mkbTone(C.main, -0.08); ctx.fill(); mkbLine(ctx, 1.1, edge); }
    ctx.strokeStyle = edge; ctx.lineWidth = mkbLW(1); ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, len); ctx.stroke();
    const bcol = type === "coat" ? "#3a2a1a" : type === "vest" ? "#d8d0c0" : "#2a2a2a";
    if (type === "coat") { for (let y = -2; y < 20; y += 10) for (const k of [-1, 1]) mkbButton(ctx, k * 6, y, 2.2, bcol); mkRoundRect(ctx, -28, 8, 56, 5, 1); ctx.fillStyle = darker; ctx.fill(); mkbLine(ctx, 1, edge); mkRoundRect(ctx, -4, 7, 8, 7, 1); ctx.strokeStyle = "#c8a050"; ctx.lineWidth = 1.2; ctx.stroke(); }
    else for (let y = -2; y < len - 4; y += 9) mkbButton(ctx, 2.8, y, 1.9, bcol);
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 8, len - 16); ctx.lineTo(k * 22, len - 17); ctx.strokeStyle = edge; ctx.lineWidth = mkbLW(1.2); ctx.stroke(); }
    return;
  }

  if (type === "dress" || type === "skirt" || type === "apron") {
    mkbShadow(ctx, 40, 44, 0.25);
    if (type === "dress") {
      const path = () => {
        ctx.beginPath(); ctx.moveTo(-12, -42); ctx.lineTo(-9, -42); ctx.quadraticCurveTo(-6, -30, 0, -28); ctx.quadraticCurveTo(6, -30, 9, -42); ctx.lineTo(12, -42);
        ctx.quadraticCurveTo(16, -30, 16, -22); ctx.quadraticCurveTo(13, -14, 12, -6);
        ctx.quadraticCurveTo(30, 16, 40, 38); for (let i = 0; i <= 6; i++) { const x = 40 - i * 80 / 6; ctx.quadraticCurveTo(x - 80 / 12, 44 - (i % 2) * 2, x - 80 / 6, 38 + (i % 2) * 2); }
        ctx.quadraticCurveTo(-30, 16, -12, -6); ctx.quadraticCurveTo(-13, -14, -16, -22); ctx.quadraticCurveTo(-16, -30, -12, -42); ctx.closePath();
      };
      cloth(path, [[-4, -4, -14, 40, -2], [4, -4, 12, 40, 2], [-10, -4, -30, 38, 0], [10, -4, 30, 38, 0]]);
      mkRoundRect(ctx, -13, -9, 26, 5, 2); ctx.fillStyle = C.acc === C.main ? darker : C.acc; ctx.fill(); mkbLine(ctx, 1, edge);
      return;
    }
    if (type === "skirt") {
      const path = () => { ctx.beginPath(); ctx.moveTo(-18, -28); ctx.lineTo(18, -28); ctx.quadraticCurveTo(34, 6, 40, 34); for (let i = 0; i <= 6; i++) { const x = 40 - i * 80 / 6; ctx.quadraticCurveTo(x - 80 / 12, 40 - (i % 2) * 2, x - 80 / 6, 34 + (i % 2) * 2); } ctx.quadraticCurveTo(-34, 6, -18, -28); ctx.closePath(); };
      cloth(path, [[-6, -24, -16, 36, -2], [6, -24, 14, 36, 2], [-14, -24, -32, 32, 0], [14, -24, 32, 32, 0]]);
      trim(() => mkRoundRect(ctx, -19, -34, 38, 7, 2));
      mkbButton(ctx, 13, -30.5, 1.8, "#e8e4da");
      return;
    }
    // apron: bib, waist ties, a pocket
    const path = () => { ctx.beginPath(); ctx.moveTo(-14, -34); ctx.lineTo(14, -34); ctx.lineTo(15, -10); ctx.quadraticCurveTo(22, -8, 24, -4); ctx.quadraticCurveTo(28, 18, 26, 40); ctx.lineTo(-26, 40); ctx.quadraticCurveTo(-28, 18, -24, -4); ctx.quadraticCurveTo(-22, -8, -15, -10); ctx.closePath(); };
    ctx.beginPath(); ctx.moveTo(-13, -33); ctx.bezierCurveTo(-14, -52, 14, -52, 13, -33); ctx.strokeStyle = C.acc === C.main ? darker : C.acc; ctx.lineWidth = 2.4; ctx.stroke();
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 24, -4); ctx.quadraticCurveTo(k * 36, -2, k * 40, 10); ctx.strokeStyle = C.acc === C.main ? darker : C.acc; ctx.lineWidth = 2.4; ctx.stroke(); }
    cloth(path, [[-10, 0, -12, 38, -1], [10, 0, 12, 38, 1]]);
    const pk = () => mkRoundRect(ctx, -14, 8, 28, 14, 2);
    pk(); ctx.fillStyle = mkbTone(C.main, -0.08); ctx.fill(); mkbLine(ctx, 1, edge);
    mkbStitch(ctx, [[-12, 10], [12, 10]], mkbA(mkbTone(C.main, 0.5), 0.8));
    mkbStitch(ctx, [[0, 9], [0, 21]], mkbA(mkbTone(C.main, -0.5), 0.6));
    return;
  }

  if (type === "pants" || type === "jeans" || type === "shorts") {
    if (type === "shorts") { ctx.translate(0, 12); ctx.scale(1.15, 1.15); }
    mkbShadow(ctx, 36, type === "shorts" ? 14 : 44, 0.25);
    const L = type === "shorts" ? 10 : 40;
    const path = () => { ctx.beginPath(); ctx.moveTo(-22, -32); ctx.lineTo(22, -32); ctx.lineTo(type === "shorts" ? 30 : 26, L); ctx.lineTo(type === "shorts" ? 6 : 5, L); ctx.lineTo(0, -6); ctx.lineTo(type === "shorts" ? -6 : -5, L); ctx.lineTo(type === "shorts" ? -30 : -26, L); ctx.closePath(); };
    cloth(path, type === "shorts" ? [[-14, -20, -18, 8, -1], [14, -20, 18, 8, 1]] : [[-15, -8, -16, 38, -1], [15, -8, 16, 38, 1], [-4, 6, -8, 30, 1]]);
    trim(() => mkRoundRect(ctx, -23, -38, 46, 7, 1.5));
    const thread = type === "jeans" ? "#e0a040" : mkbA(mkbTone(C.main, -0.5), 0.6);
    // fly, pockets, belt loops
    mkbStitch(ctx, [[0, -31], [4, -24], [4, -14], [0, -8]], thread);
    for (const k of [-1, 1]) {
      mkbStitch(ctx, [[k * 21, -22], [k * 13, -24], [k * 10, -31]], thread);
      ctx.fillStyle = darker; ctx.fillRect(k * 14 - 1.2, -39, 2.4, 8);
      if (type === "jeans") { ctx.beginPath(); ctx.arc(k * 20, -22, 1.2, 0, Math.PI * 2); ctx.fillStyle = mkbMetal(ctx, k * 20 - 1, -23, k * 20 + 1, -21, "copper"); ctx.fill(); }
      mkbStitch(ctx, [[k * (type === "shorts" ? 30 : 26) - k * 1, L - 3], [k * (type === "shorts" ? 6 : 5) + k * 1, L - 3]], thread);
    }
    mkbButton(ctx, 0, -34.5, 2, type === "jeans" ? "#c88a3a" : "#d8d0c0");
    return;
  }

  if (type === "poncho") {
    mkbShadow(ctx, 42, 42, 0.25);
    const path = () => { ctx.beginPath(); ctx.moveTo(-12, -36); ctx.lineTo(12, -36); ctx.lineTo(44, 4); ctx.lineTo(40, 32); ctx.lineTo(-40, 32); ctx.lineTo(-44, 4); ctx.closePath(); };
    cloth(path, [[-16, -20, -30, 30, -2], [16, -20, 30, 30, 2], [0, -20, 0, 30, 0]]);
    mkbFringe(ctx, -40, 32, 40, 32, 7, C.main, 26);
    ctx.beginPath(); ctx.ellipse(0, -33.5, 8.5, 3.4, 0, 0, Math.PI * 2); ctx.fillStyle = mkbTone(C.main, -0.5); ctx.fill(); mkbLine(ctx, 1, edge);
    return;
  }

  if (type === "scarf") { MK_ART.textile.raw(ctx, Object.assign({}, art, { art: "textile", type: "scarf", pat }), rand); return; }

  if (type === "socks" || type === "gloves") {
    mkbShadow(ctx, 40, 42, 0.25);
    for (const k of [1, -1]) {
      ctx.save(); ctx.translate(k * 12 - 2, k > 0 ? -2 : 2); ctx.rotate(k * 0.12);
      if (type === "socks") {
        const path = () => { ctx.beginPath(); ctx.moveTo(-9, -38); ctx.lineTo(9, -38); ctx.lineTo(9, 14); ctx.quadraticCurveTo(10, 24, 22, 26); ctx.quadraticCurveTo(32, 30, 26, 38); ctx.lineTo(0, 38); ctx.quadraticCurveTo(-11, 36, -9, 18); ctx.closePath(); };
        cloth(path, [[0, -30, 0, 14, 1]]);
        ctx.save(); path(); ctx.clip();
        ctx.fillStyle = C.acc === C.main ? darker : C.acc; ctx.beginPath(); ctx.arc(-6, 30, 10, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(30, 33, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C.pat; ctx.fillRect(-10, -38, 20, 7); ctx.fillStyle = mkbA("#000000", 0.12); for (let x = -9; x < 10; x += 2) ctx.fillRect(x, -38, 0.6, 7);
        ctx.restore(); path(); mkbLine(ctx, 1.4, edge);
      } else {
        const path = () => {
          ctx.beginPath(); ctx.moveTo(-11, 36); ctx.lineTo(-11, 14); ctx.lineTo(-18, 2); ctx.quadraticCurveTo(-20, -2, -16, -3); ctx.lineTo(-10, 4); ctx.lineTo(-10, -22);
          for (let i = 0; i < 4; i++) { const x = -10 + i * 5.4, top = -34 + Math.abs(i - 1.3) * 3; ctx.quadraticCurveTo(x, top - 2, x + 2.6, top - 2); ctx.quadraticCurveTo(x + 5.4, top - 2, x + 5.4, top + 4); if (i < 3) ctx.lineTo(x + 5.4, -16); }
          ctx.lineTo(11.6, 14); ctx.lineTo(11, 36); ctx.closePath();
        };
        cloth(path, [[-4, -14, -4, 10, 0], [2, -14, 2, 10, 0]]);
        mkRoundRect(ctx, -12, 26, 24, 11, 2); ctx.fillStyle = darker; ctx.fill(); mkbLine(ctx, 1, edge);
      }
      ctx.restore();
    }
    return;
  }

  if (type === "shoes" || type === "boots") {
    mkbShadow(ctx, 44, 38, 0.3);
    for (const k of [0, 1]) {
      ctx.save(); ctx.translate(k ? 8 : -6, k ? 4 : -6); if (!k) ctx.scale(0.92, 0.92);
      if (type === "shoes") {
        const upper = () => { ctx.beginPath(); ctx.moveTo(-34, 18); ctx.lineTo(-32, -2); ctx.quadraticCurveTo(-30, -8, -22, -8); ctx.lineTo(-6, -6); ctx.quadraticCurveTo(10, 0, 26, 6); ctx.quadraticCurveTo(38, 10, 36, 18); ctx.closePath(); };
        cloth(upper, null);
        ctx.beginPath(); ctx.moveTo(-26, 12); ctx.quadraticCurveTo(-6, 14, 16, 2); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.4; ctx.stroke();
        mkRoundRect(ctx, -36, 16, 74, 8, 3.5); ctx.fillStyle = mkbLin(ctx, 0, 16, 0, 24, [[0, "#ffffff"], [1, "#cfd2d8"]]); ctx.fill(); mkbLine(ctx, 1.2);
        ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = mkbLW(0.7); ctx.beginPath(); ctx.moveTo(-34, 21); ctx.lineTo(36, 21); ctx.stroke();
        ctx.strokeStyle = "#f4f4f4"; ctx.lineWidth = 1.6; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-16 + i * 5, -6 + i * 1.5); ctx.lineTo(-11 + i * 5, -2 + i * 1.5); ctx.stroke(); }
        mkEllipse(ctx, -27, -6, 5, 2); ctx.fillStyle = mkbTone(C.main, -0.5); ctx.fill();
      } else {
        const upper = () => { ctx.beginPath(); ctx.moveTo(-30, 18); ctx.lineTo(-30, -38); ctx.lineTo(-10, -38); ctx.lineTo(-8, -6); ctx.quadraticCurveTo(10, -2, 26, 4); ctx.quadraticCurveTo(36, 10, 34, 18); ctx.closePath(); };
        cloth(upper, [[-20, -34, -20, 10, 1]]);
        ctx.fillStyle = mkbA(mkbTone(C.main, 0.4), 0.3); ctx.fillRect(-28, -36, 3, 50);
        mkRoundRect(ctx, -32, 16, 68, 6, 2); ctx.fillStyle = "#3a2a1e"; ctx.fill(); mkbLine(ctx, 1.1);
        mkRoundRect(ctx, -32, 20, 16, 6, 1.5); ctx.fillStyle = "#2a1e14"; ctx.fill();
        mkbStitch(ctx, [[-28, 12], [-8, 12], [20, 12], [32, 14]], mkbA(mkbTone(C.main, 0.4), 0.8));
        mkEllipse(ctx, -20, -38, 10, 2.2); ctx.fillStyle = mkbTone(C.main, -0.5); ctx.fill();
      }
      ctx.restore();
    }
    return;
  }

  if (type === "sandals") {
    // a pair of leather sandals (Israeli "biblical" sandals), seen from above
    mkbShadow(ctx, 40, 40, 0.25);
    for (const k of [-1, 1]) {
      ctx.save(); ctx.translate(k * 17, k * 2); ctx.scale(k, 1); ctx.rotate(-0.08);
      const sole = () => { ctx.beginPath(); ctx.moveTo(0, -40); ctx.bezierCurveTo(14, -40, 14, -14, 10, 0); ctx.bezierCurveTo(8, 14, 12, 36, 0, 38); ctx.bezierCurveTo(-11, 38, -9, 14, -9, 2); ctx.bezierCurveTo(-11, -18, -12, -40, 0, -40); ctx.closePath(); };
      ctx.save(); ctx.translate(1.2, 2); sole(); ctx.fillStyle = "#4a2e18"; ctx.fill(); ctx.restore();
      sole(); ctx.fillStyle = mkbLin(ctx, -10, -40, 12, 38, [[0, mkbTone(C.main, 0.3)], [1, mkbTone(C.main, -0.15)]]); ctx.fill(); mkbLine(ctx, 1.3);
      mkEllipse(ctx, 1, -28, 6, 7); ctx.fillStyle = "rgba(60,30,10,0.18)"; ctx.fill(); mkEllipse(ctx, 0, 22, 5, 8); ctx.fill();
      // straps: a toe loop and two crossing straps
      const strap = (pts) => mkbRope(ctx, pts, 4.4, mkbTone(C.main, -0.22));
      strap([[-10, -12], [0, -16], [11, -12]]);
      strap([[-10, 2], [0, -4], [11, 4]]);
      strap([[-3, -30], [-4, -24], [-1, -15]]);
      ctx.restore();
    }
    return;
  }

  if (type === "belt") {
    mkbShadow(ctx, 40, 36, 0.25);
    // coiled belt
    ctx.save(); ctx.translate(0, 4);
    for (let i = 2; i >= 0; i--) {
      const r = 18 + i * 7;
      ctx.beginPath(); ctx.ellipse(0, 0, r + 3.5, (r + 3.5) * 0.72, 0, 0, Math.PI * 2); ctx.ellipse(0, 0, r - 3.5, (r - 3.5) * 0.72, 0, 0, Math.PI * 2, true);
      ctx.fillStyle = mkbLin(ctx, -r, -r, r, r, [[0, mkbTone(C.main, 0.25)], [1, mkbTone(C.main, -0.25)]]); ctx.fill("evenodd"); mkbLine(ctx, 1.1);
      ctx.save(); ctx.setLineDash([1.6, 1.4]); ctx.strokeStyle = mkbA(mkbTone(C.main, 0.5), 0.7); ctx.lineWidth = mkbLW(0.6); mkEllipse(ctx, 0, 0, r + 2, (r + 2) * 0.72); ctx.stroke(); mkEllipse(ctx, 0, 0, r - 2, (r - 2) * 0.72); ctx.stroke(); ctx.restore();
    }
    // the free end with holes, and the buckle
    mkRoundRect(ctx, 6, 18, 36, 7, 3); ctx.fillStyle = mkbLin(ctx, 0, 18, 0, 25, [[0, mkbTone(C.main, 0.2)], [1, mkbTone(C.main, -0.2)]]); ctx.fill(); mkbLine(ctx, 1.1);
    for (let x = 18; x < 40; x += 5) { ctx.beginPath(); ctx.arc(x, 21.5, 1, 0, Math.PI * 2); ctx.fillStyle = "#1e120a"; ctx.fill(); }
    mkRoundRect(ctx, -12, -36, 20, 14, 3); ctx.strokeStyle = "#5a4010"; ctx.lineWidth = 4.6; ctx.stroke();
    ctx.strokeStyle = mkbMetal(ctx, -12, -36, 8, -22, mkbC(art, 2, "gold")); ctx.lineWidth = 3.2; ctx.stroke();
    ctx.restore();
    return;
  }

  if (type === "sunglasses") {
    mkbShadow(ctx, 40, 22, 0.25);
    const frame = C.main;
    // temples folded behind
    ctx.strokeStyle = mkbTone(frame, -0.2); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-38, -6); ctx.lineTo(-20, 4); ctx.moveTo(38, -6); ctx.lineTo(20, 4); ctx.stroke();
    for (const k of [-1, 1]) {
      const lens = () => { ctx.beginPath(); ctx.moveTo(k * 4, -10); ctx.quadraticCurveTo(k * 22, -14, k * 40, -10); ctx.quadraticCurveTo(k * 42, 14, k * 22, 14); ctx.quadraticCurveTo(k * 6, 14, k * 4, -10); ctx.closePath(); };
      lens(); ctx.fillStyle = mkbLin(ctx, 0, -12, 0, 14, [[0, mkbC(art, 1, "#1a2a3a")], [1, mkbTone(mkbC(art, 1, "#1a2a3a"), 0.35)]]); ctx.fill();
      ctx.save(); lens(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.moveTo(k * 8, -12); ctx.lineTo(k * 20, -12); ctx.lineTo(k * 10, 16); ctx.lineTo(k * 2, 16); ctx.fill(); ctx.restore();
      lens(); ctx.strokeStyle = frame; ctx.lineWidth = 3.4; ctx.stroke(); ctx.strokeStyle = mkbA("#ffffff", 0.25); ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(-5, -8); ctx.quadraticCurveTo(0, -13, 5, -8); ctx.strokeStyle = frame; ctx.lineWidth = 3; ctx.stroke();
    return;
  }

  // ---- hats ----
  if (type === "hat" || type === "sunhat" || type === "sombrero") {
    const brimR = type === "sombrero" ? 46 : type === "sunhat" ? 44 : 38, brimY = type === "sombrero" ? 18 : 16;
    const straw = type !== "hat" && pat === "plain";
    mkbShadow(ctx, brimR, brimY + 14, 0.25);
    const brim = () => { ctx.beginPath(); if (type === "sombrero") { ctx.moveTo(-brimR, brimY - 6); ctx.quadraticCurveTo(-brimR + 4, brimY + 14, 0, brimY + 14); ctx.quadraticCurveTo(brimR - 4, brimY + 14, brimR, brimY - 6); ctx.quadraticCurveTo(brimR - 10, brimY + 4, 0, brimY + 4); ctx.quadraticCurveTo(-brimR + 10, brimY + 4, -brimR, brimY - 6); ctx.closePath(); } else mkEllipse(ctx, 0, brimY, brimR, brimR * 0.32); };
    const weave = (x, y, w, h) => { ctx.strokeStyle = mkbA(mkbTone(C.main, -0.35), 0.45); ctx.lineWidth = mkbLW(0.7); for (let yy = y; yy < y + h; yy += 2.4) { ctx.beginPath(); for (let xx = x; xx < x + w; xx += 3) { ctx.moveTo(xx, yy); ctx.lineTo(xx + 1.6, yy + 1.2); } ctx.stroke(); } };
    const fillPart = (path, b) => { if (straw) { path(); ctx.fillStyle = mkbLin(ctx, b[0], b[1], b[0] + b[2], b[1] + b[3], [[0, mkbTone(C.main, 0.25)], [1, mkbTone(C.main, -0.25)]]); ctx.fill(); ctx.save(); path(); ctx.clip(); weave(b[0], b[1], b[2], b[3]); ctx.restore(); path(); mkbLine(ctx, 1.3, edge); } else mkbCloth(ctx, path, pat, C, rand, b, null, 1); };
    if (type === "sombrero") {
      // the brim's far side, the tall crown, the near side
      ctx.beginPath(); ctx.ellipse(0, brimY - 4, brimR - 2, 12, 0, Math.PI, 0); ctx.quadraticCurveTo(brimR - 10, brimY + 4, 0, brimY + 4); ctx.quadraticCurveTo(-brimR + 10, brimY + 4, -brimR + 2, brimY - 4); ctx.closePath();
      ctx.fillStyle = mkbTone(C.main, -0.12); ctx.fill(); mkbLine(ctx, 1.2, edge);
      const crown = () => { ctx.beginPath(); ctx.moveTo(-15, brimY - 2); ctx.quadraticCurveTo(-14, -26, -6, -36); ctx.quadraticCurveTo(0, -40, 6, -36); ctx.quadraticCurveTo(14, -26, 15, brimY - 2); ctx.quadraticCurveTo(0, brimY + 3, -15, brimY - 2); ctx.closePath(); };
      fillPart(crown, [-16, -40, 32, 60]);
      ctx.save(); crown(); ctx.clip(); ctx.fillStyle = mkbC(art, 1, "#c8303a"); ctx.fillRect(-16, 2, 32, 9); ctx.fillStyle = mkbC(art, 2, "#2a8a4a"); for (let x = -14; x < 16; x += 5) { ctx.beginPath(); ctx.arc(x, 6.5, 1.5, 0, Math.PI * 2); ctx.fill(); } ctx.restore();
      fillPart(brim, [-brimR, brimY - 8, brimR * 2, 24]);
      ctx.strokeStyle = mkbC(art, 1, "#c8303a"); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-brimR + 3, brimY - 3); ctx.quadraticCurveTo(-brimR + 6, brimY + 11, 0, brimY + 11); ctx.quadraticCurveTo(brimR - 6, brimY + 11, brimR - 3, brimY - 3); ctx.stroke();
      return;
    }
    fillPart(brim, [-brimR, brimY - 14, brimR * 2, 28]);
    const crown = type === "hat"
      ? () => { ctx.beginPath(); ctx.moveTo(-20, brimY); ctx.quadraticCurveTo(-24, -14, -16, -22); ctx.quadraticCurveTo(-8, -18, 0, -24); ctx.quadraticCurveTo(8, -18, 16, -22); ctx.quadraticCurveTo(24, -14, 20, brimY); ctx.quadraticCurveTo(0, brimY + 5, -20, brimY); ctx.closePath(); }
      : () => { ctx.beginPath(); ctx.moveTo(-20, brimY); ctx.bezierCurveTo(-22, -22, 22, -22, 20, brimY); ctx.quadraticCurveTo(0, brimY + 5, -20, brimY); ctx.closePath(); };
    fillPart(crown, [-24, -26, 48, brimY + 32]);
    ctx.save(); crown(); ctx.clip();
    ctx.fillStyle = mkbLin(ctx, -22, 0, 22, 0, [[0, "rgba(20,10,30,0.3)"], [0.35, "rgba(255,255,255,0.15)"], [1, "rgba(20,10,30,0.35)"]]); ctx.fillRect(-24, -26, 48, 50);
    // hat band
    ctx.fillStyle = type === "sunhat" ? mkbC(art, 1, "#d8506a") : mkbC(art, 1, "#2a2420"); ctx.fillRect(-24, brimY - 8, 48, 7);
    ctx.restore();
    crown(); mkbLine(ctx, 1.3, edge);
    if (type === "sunhat") { const bc = mkbC(art, 1, "#d8506a"); for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(14 + k * 5, brimY - 4, 5, 3, k * 0.5, 0, Math.PI * 2); ctx.fillStyle = bc; ctx.fill(); mkbLine(ctx, 0.9); } ctx.beginPath(); ctx.moveTo(14, brimY - 3); ctx.quadraticCurveTo(18, brimY + 8, 22, brimY + 12); ctx.strokeStyle = bc; ctx.lineWidth = 2.4; ctx.stroke(); }
    return;
  }

  if (type === "cap") {
    mkbShadow(ctx, 40, 30, 0.25);
    const bill = () => { ctx.beginPath(); ctx.moveTo(-4, 8); ctx.quadraticCurveTo(26, 2, 44, 14); ctx.quadraticCurveTo(34, 26, 8, 22); ctx.closePath(); };
    const dome = () => { ctx.beginPath(); ctx.moveTo(-34, 16); ctx.bezierCurveTo(-36, -30, 26, -34, 24, 12); ctx.quadraticCurveTo(-4, 22, -34, 16); ctx.closePath(); };
    mkbCloth(ctx, dome, pat, C, rand, [-38, -30, 66, 50], null, 1);
    ctx.save(); dome(); ctx.clip(); ctx.fillStyle = mkbLin(ctx, -34, 0, 24, 0, [[0, "rgba(20,10,30,0.3)"], [0.4, "rgba(255,255,255,0.18)"], [1, "rgba(20,10,30,0.3)"]]); ctx.fillRect(-38, -30, 66, 50); ctx.restore();
    mkbStitch(ctx, [[-6, -22], [-10, -4], [-8, 17]], mkbA(mkbTone(C.main, -0.5), 0.6));
    mkbStitch(ctx, [[-6, -22], [8, -6], [14, 14]], mkbA(mkbTone(C.main, -0.5), 0.6));
    mkbCloth(ctx, bill, "plain", { main: C.acc === C.main ? mkbTone(C.main, -0.1) : C.pat, pat: C.pat, acc: C.acc }, rand, [-6, 0, 52, 26], null, 1);
    mkbStitch(ctx, [[2, 13], [24, 9], [38, 15]], mkbA("#ffffff", 0.6));
    ctx.beginPath(); ctx.arc(-6, -22, 3, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, -6, -22, 3, mkbTone(C.main, -0.1)); ctx.fill(); mkbLine(ctx, 0.9);
    return;
  }

  if (type === "beanie") {
    mkbShadow(ctx, 34, 38, 0.25);
    const dome = () => { ctx.beginPath(); ctx.moveTo(-30, 18); ctx.bezierCurveTo(-32, -34, 32, -34, 30, 18); ctx.closePath(); };
    mkbCloth(ctx, dome, pat, C, rand, [-34, -30, 68, 50], null, 1);
    ctx.save(); dome(); ctx.clip(); ctx.fillStyle = mkbLin(ctx, -30, 0, 30, 0, [[0, "rgba(20,10,30,0.3)"], [0.35, "rgba(255,255,255,0.15)"], [1, "rgba(20,10,30,0.35)"]]); ctx.fillRect(-34, -30, 68, 50); ctx.restore();
    const cuff = () => mkRoundRect(ctx, -33, 12, 66, 18, 5);
    cuff(); ctx.fillStyle = C.pat === C.main ? darker : C.pat; ctx.fill();
    ctx.save(); cuff(); ctx.clip(); ctx.strokeStyle = "rgba(0,0,0,0.2)"; ctx.lineWidth = mkbLW(0.9); for (let x = -32; x < 34; x += 3) { ctx.beginPath(); ctx.moveTo(x, 12); ctx.lineTo(x, 30); ctx.stroke(); } ctx.fillStyle = mkbLin(ctx, 0, 12, 0, 30, [[0, "rgba(255,255,255,0.2)"], [1, "rgba(0,0,0,0.2)"]]); ctx.fillRect(-34, 12, 68, 18); ctx.restore();
    cuff(); mkbLine(ctx, 1.3, edge);
    // pompom
    const pc = C.acc;
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(a) * 6, -26 + Math.sin(a) * 5, 5, 0, Math.PI * 2); ctx.fillStyle = mkbTone(pc, -0.2 + (i % 3) * 0.12); ctx.fill(); }
    ctx.beginPath(); ctx.arc(-2, -28, 6, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, -2, -28, 8, pc); ctx.fill();
    return;
  }

  if (type === "kippah") {
    // a knitted (or velvet) kippah, seen a little from above, with a patterned border
    mkbShadow(ctx, 40, 22, 0.3);
    if (!art.c) { C.main = pat === "plain" ? "#1e1e24" : "#2a4a8a"; C.pat = "#f4f4f0"; C.acc = "#e0b030"; }
    // the dome: taller on top than below (we look at it from the side and a bit above)
    const dome = () => { ctx.beginPath(); ctx.ellipse(0, 3, 38, 26, 0, Math.PI, 0); ctx.ellipse(0, 3, 38, 16, 0, 0, Math.PI); ctx.closePath(); };
    const velvet = pat === "plain";
    dome(); ctx.fillStyle = C.main; ctx.fill();
    ctx.save(); dome(); ctx.clip();
    if (velvet) {
      ctx.fillStyle = mkbLin(ctx, -38, -20, 38, 28, [[0, mkbTone(C.main, 0.3)], [0.4, C.main], [1, mkbTone(C.main, -0.4)]]); ctx.fillRect(-40, -22, 80, 52);
      ctx.strokeStyle = mkbA(mkbTone(C.main, -0.4), 0.5); ctx.lineWidth = mkbLW(0.8); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(-Math.cos(a) * 38, 4 - Math.sin(a) * 24); ctx.lineTo(Math.cos(a) * 38, 4 + Math.sin(a) * 24); ctx.stroke(); }
    } else {
      // rings of knit stitches
      ctx.lineWidth = mkbLW(0.9);
      // rings of knit stitches around the top (the rings sit lower as they get wider: it's a dome)
      const ring = (k) => [0, -12 + k * 1.55, k * 4.1, k * 2.75];
      for (let k = 1; k <= 9; k++) {
        const [cx, cy, rx, ry] = ring(k), n = Math.max(6, k * 7);
        for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry; ctx.strokeStyle = mkbA(mkbTone(C.main, 0.5), 0.35); ctx.beginPath(); ctx.moveTo(x - 1, y - 0.8); ctx.lineTo(x, y + 0.8); ctx.lineTo(x + 1, y - 0.8); ctx.stroke(); }
      }
      // border pattern near the rim: colored bands and little diamonds
      const rim = (k) => { const r = ring(k); mkEllipse(ctx, r[0], r[1], r[2], r[3]); };
      ctx.lineWidth = 3.6; ctx.strokeStyle = C.pat; rim(8); ctx.stroke();
      ctx.lineWidth = 1.6; ctx.strokeStyle = C.acc; rim(6.8); ctx.stroke();
      const r7 = ring(7.4);
      for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, x = Math.cos(a) * r7[2], y = r7[1] + Math.sin(a) * r7[3]; ctx.fillStyle = i % 2 ? C.acc : C.pat; mkbPoly(ctx, [[x, y - 1.7], [x + 1.7, y], [x, y + 1.7], [x - 1.7, y]]); ctx.fill(); }
      ctx.lineWidth = 2; ctx.strokeStyle = C.acc; rim(9.1); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -10.5, 2.2, 0, Math.PI * 2); ctx.fillStyle = C.acc; ctx.fill();
    }
    const g = ctx.createRadialGradient(-12, -14, 2, 0, 0, 46); g.addColorStop(0, "rgba(255,255,255,0.3)"); g.addColorStop(0.5, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(20,10,30,0.35)");
    ctx.fillStyle = g; ctx.fillRect(-40, -22, 80, 52);
    ctx.restore();
    dome(); mkbLine(ctx, 1.4, edge);
    if (velvet) mkbShine(ctx, -12, -6, 10, 4, -0.3, 0.3);
    // a little hair clip
    mkRoundRect(ctx, 22, -6, 12, 3, 1.5); mkbPaint(ctx, mkbMetal(ctx, 22, -6, 34, -3, "silver"), 0.8);
    return;
  }

  // unknown → a T-shirt
  MK_ART.clothes.raw(ctx, Object.assign({}, art, { type: "tshirt" }), rand);
});

// ---------- Furniture and wooden things ----------
// type: stool|chair|table|shelf|box|chest|crate|basket|bench|cabinet|frame|board|bowl|spoon|tray|toybox|case|rack|barrel|lamp|
// mirror|cradle|backgammon · wood: pine|oak|olive|carob|almond|walnut|cedar|birch|mahogany|painted|wicker · c: [paint, accent]

// Our own wood colors, used only if market-art-a.js has not given MK_WOOD_COLORS.
const mkbWoodFallback = {
  pine: { base: "#e2bb7f", dark: "#b98a4e", light: "#f3d9a8", grain: "#a8743a" },
  oak: { base: "#c8955a", dark: "#93622f", light: "#e0b77f", grain: "#7a4c22" },
  carob: { base: "#8a5532", dark: "#5c341a", light: "#a87048", grain: "#4a2812" },
  almond: { base: "#d8a878", dark: "#a8764a", light: "#ecc8a0", grain: "#8a5a32" },
  olive: { base: "#e6d3a6", dark: "#8a6a3a", light: "#f6ead0", grain: "#5e3f1e" },
  walnut: { base: "#6e4a2e", dark: "#462c18", light: "#8e6644", grain: "#2e1c0e" },
  cedar: { base: "#b8673e", dark: "#84401f", light: "#d48a5e", grain: "#6a3014" },
  birch: { base: "#efdcb8", dark: "#c9ad80", light: "#faf0dc", grain: "#b89a68" },
  mahogany: { base: "#8a3a22", dark: "#5a2212", light: "#a85a3a", grain: "#3e160a" },
  painted: { base: "#3a7fb0", dark: "#245a80", light: "#6aa6d0", grain: "#1e4a6a" },
  wicker: { base: "#d2a865", dark: "#9a7038", light: "#ecc98a", grain: "#7a5428" },
};
// The colors of a wood kind (+ the paint color for painted wood).
function mkbWood(art) {
  const kind = art.wood || "oak";
  const T = typeof MK_WOOD_COLORS !== "undefined" && MK_WOOD_COLORS ? MK_WOOD_COLORS : {};
  const w = Object.assign({}, mkbWoodFallback.oak, mkbWoodFallback[kind] || {}, T[kind] || {});
  w.kind = kind;
  if (kind === "painted") { const p = mkbC(art, 0, "#3a7fb0"); w.base = p; w.dark = mkbTone(p, -0.35); w.light = mkbTone(p, 0.3); w.grain = mkbTone(p, -0.3); }
  return w;
}

// Wood grain inside the clipped face: lines flowing at angle `ang`, bending around knots. Olive wood gets bold swirls.
function mkbGrain(ctx, Wd, cx, cy, R, ang, rand) {
  const olive = Wd.kind === "olive", walnut = Wd.kind === "walnut" || Wd.kind === "carob";
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang || 0);
  const knots = [];
  const nk = olive ? 3 : rand() < 0.5 ? 1 : 0;
  for (let i = 0; i < nk; i++) knots.push([(rand() - 0.5) * R * 1.4, (rand() - 0.5) * R * 1.2, R * (olive ? 0.18 + rand() * 0.14 : 0.08 + rand() * 0.06)]);
  const gap = olive ? 2.2 : 2.6;
  const yOf = (x, y0, i) => {
    let y = y0 + (olive ? Math.sin(x * (0.05 + (i % 5) * 0.02) + i * 1.3) * (1.5 + (i * 7 % 5) * 0.6) + Math.sin(x * 0.21 + i) * 0.6 : Math.sin(x * 0.05 + i * 0.7) * 0.8);
    for (const k of knots) { const dx = x - k[0], dy = y0 - k[1], d2 = dx * dx + dy * dy, r2 = k[2] * k[2] * 4; y += Math.sign(dy || 1) * k[2] * 1.6 * r2 / (d2 + r2); }
    return y;
  };
  let i = 0;
  for (let y0 = -R; y0 <= R; y0 += gap, i++) {
    ctx.beginPath();
    for (let x = -R; x <= R; x += R / 12) { const y = yOf(x, y0, i); if (x === -R) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    const heavy = olive ? i % 3 === 0 : i % 4 === 0;
    ctx.strokeStyle = mkbA(Wd.grain, heavy ? (olive ? 0.75 : 0.42) : (olive ? 0.32 : 0.2));
    ctx.lineWidth = heavy ? (olive ? 1.3 : 0.9) : 0.55;
    ctx.stroke();
    if (olive && i % 5 === 2) { ctx.lineWidth = 2.6; ctx.strokeStyle = mkbA(Wd.grain, 0.18); ctx.stroke(); }
  }
  for (const k of knots) {
    for (let r = k[2] * 0.3; r < k[2] * (olive ? 0.95 : 1); r += olive ? 2.4 : 1.6) { mkEllipse(ctx, k[0], k[1], r * (olive ? 2.2 : 1.5), r); ctx.strokeStyle = mkbA(Wd.grain, olive ? 0.5 : 0.4); ctx.lineWidth = 0.7; ctx.stroke(); }
    mkEllipse(ctx, k[0], k[1], k[2] * 0.4, k[2] * 0.28); ctx.fillStyle = mkbA(Wd.grain, 0.7); ctx.fill();
  }
  if (walnut) { ctx.fillStyle = mkbA(Wd.light, 0.08); for (let k = 0; k < 4; k++) ctx.fillRect(-R, -R + rand() * R * 2, R * 2, 2 + rand() * 4); }
  ctx.restore();
}
// Wicker: woven strands.
function mkbWeave(ctx, Wd, x, y, w, h, s) {
  s = s || 1;
  const cw = 6 * s, ch = 4 * s;
  for (let r = 0, yy = y; yy < y + h + ch; yy += ch, r++) for (let c = 0, xx = x - (r % 2) * cw / 2; xx < x + w + cw; xx += cw, c++) {
    mkRoundRect(ctx, xx + 0.4, yy + 0.4, cw - 0.8, ch - 0.8, ch * 0.45);
    ctx.fillStyle = mkbLin(ctx, 0, yy, 0, yy + ch, [[0, Wd.light], [0.6, Wd.base], [1, Wd.dark]]); ctx.fill();
  }
  ctx.fillStyle = mkbA(Wd.grain, 0.5);
  for (let r = 0, yy = y; yy < y + h + ch; yy += ch, r++) for (let xx = x - (r % 2) * cw / 2; xx < x + w + cw; xx += cw) ctx.fillRect(xx - 0.5, yy + 0.4, 1, ch - 0.8);
}
// Fill a face (current path from `path`) with wood: base color shaded, grain, and an outline.
function mkbWoodFace(ctx, path, Wd, b, ang, shade, rand) {
  path(); ctx.fillStyle = mkbTone(Wd.base, shade); ctx.fill();
  ctx.save(); path(); ctx.clip();
  if (Wd.kind === "wicker") mkbWeave(ctx, Wd, b[0], b[1], b[2], b[3], 0.8);
  else {
    const R = Math.max(b[2], b[3]) * 0.75 + 2;
    if (Wd.kind === "painted") ctx.globalAlpha = 0.35;
    mkbGrain(ctx, Wd, b[0] + b[2] / 2, b[1] + b[3] / 2, R, ang, rand);
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = mkbLin(ctx, b[0], b[1], b[0] + b[2], b[1] + b[3], [[0, `rgba(255,250,235,${0.14 + Math.max(0, shade) * 0.6})`], [0.5, "rgba(255,255,255,0)"], [1, `rgba(30,15,5,${0.12 - Math.min(0, shade) * 0.4})`]]);
  ctx.fillRect(b[0], b[1], b[2], b[3]);
  if (shade < 0) { ctx.fillStyle = `rgba(30,15,5,${-shade * 0.7})`; ctx.fillRect(b[0], b[1], b[2], b[3]); }
  ctx.restore();
  path(); mkbLine(ctx, 1.3, mkbA(mkbTone(Wd.dark, -0.4), 0.6));
}

// A tiny 3D helper: X to the right, Y up, Z away from us (drawn going up and to the right).
const mkbP = (X, Y, Z) => [X + Z * 0.5, -Y - Z * 0.35];
// A wooden block: front, top and right side.
function mkbBlock(ctx, Wd, x, y, z, w, h, d, rand, o) {
  o = o || {};
  const f = [mkbP(x, y, z), mkbP(x + w, y, z), mkbP(x + w, y + h, z), mkbP(x, y + h, z)];
  const t = [mkbP(x, y + h, z), mkbP(x + w, y + h, z), mkbP(x + w, y + h, z + d), mkbP(x, y + h, z + d)];
  const s = [mkbP(x + w, y, z), mkbP(x + w, y, z + d), mkbP(x + w, y + h, z + d), mkbP(x + w, y + h, z)];
  const bb = (pts) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)]; };
  const W2 = o.wood || Wd;
  if (!o.noSide && d > 0) mkbWoodFace(ctx, () => mkbPoly(ctx, s), W2, bb(s), h > d * 1.5 ? Math.PI / 2 : -0.61, -0.2, rand);
  if (!o.noFront) mkbWoodFace(ctx, () => mkbPoly(ctx, f), W2, bb(f), h > w * 1.4 ? Math.PI / 2 : 0, o.frontShade || 0, rand);
  if (!o.noTop && d > 0) mkbWoodFace(ctx, () => mkbPoly(ctx, t), W2, bb(t), w >= d ? 0 : -0.61, 0.12, rand);
  return { f, t, s };
}
// Scale and center a 3D thing (its X, Y, Z ranges) to fill the box, and draw its shadow.
function mkbFit(ctx, X0, X1, Y0, Y1, Z0, Z1, max) {
  const sx0 = X0 + Z0 * 0.5, sx1 = X1 + Z1 * 0.5, sy0 = -Y1 - Z1 * 0.35, sy1 = -Y0 - Z0 * 0.35;
  const k = Math.min(86 / (sx1 - sx0), 78 / (sy1 - sy0), max || 1.5);
  ctx.translate(0, 0); ctx.scale(k, k); ctx.translate(-(sx0 + sx1) / 2, -(sy0 + sy1) / 2 - 1 / k);
  mkbU *= k;
  const c = mkbP((X0 + X1) / 2, Y0, (Z0 + Z1) / 2);
  ctx.save(); ctx.translate(c[0], 0); mkbShadow(ctx, (X1 - X0) * 0.62 + (Z1 - Z0) * 0.25, c[1] + 1, 0.3, 0); ctx.restore();
  return k;
}
function mkbKnob(ctx, x, y, r, m) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, x, y, r, mkbMetalSet(m || "brass")[1]); ctx.fill(); mkbLine(ctx, 0.8); }

MK_ART.furniture = mkbKind(function (ctx, art, rand) {
  const type = art.type || "box";
  const Wd = mkbWood(art);
  const B = (x, y, z, w, h, d, o) => mkbBlock(ctx, Wd, x, y, z, w, h, d, rand, o);
  const edge = mkbA(mkbTone(Wd.dark, -0.4), 0.6);

  if (type === "stool" || type === "chair" || type === "table" || type === "bench") {
    const dims = { stool: [40, 34, 30, 4.5], chair: [40, 32, 32, 4.5], table: [76, 40, 44, 5.5], bench: [84, 26, 22, 5] }[type];
    const [w, h, d, t] = dims, L = t - 0.5;
    mkbFit(ctx, 0, w, 0, type === "chair" ? 72 : h + t, 0, d);
    const legs = (z) => { for (const x of [2, w - 2 - L]) B(x, 0, z, L, h, L); };
    if (type === "chair") {
      // back legs go up into the backrest
      for (const x of [2, w - 2 - L]) B(x, 0, d - 2 - L, L, 72, L);
      B(2 + L, 56, d - 2 - L * 0.7, w - 4 - L * 2, 12, 2.4);
      for (const x of [w * 0.36, w * 0.56]) B(x, h + t, d - 2 - L * 0.6, 4, 56 - h - t, 2);
    } else legs(d - 2 - L);
    if (type !== "bench") B(2 + L, 6, d - 2 - L * 0.5, w - 4 - L * 2, 2.5, 1.5);
    legs(2);
    if (type === "stool" || type === "chair") B(2 + L, 8, 2.5, w - 4 - L * 2, 2.5, 1.5);
    if (type === "table" || type === "bench") B(1, h - 5, 1, w - 2, 5, 1.5, { noTop: true });
    // the top / seat
    if (type === "bench") { B(0, h, 0, w, t, d * 0.48); B(0, h, d * 0.52, w, t, d * 0.48, { noFront: true }); B(0, h, 0, w, t, d * 0.48); }
    else B(0, h, 0, w, t, d);
    if (type === "chair" && Wd.kind !== "wicker" && art.cushion !== false) {
      // a little seat cushion
      const cc = mkbC(art, 1, "#c8503a");
      const p = [mkbP(4, h + t + 0.2, 4), mkbP(w - 4, h + t + 0.2, 4), mkbP(w - 4, h + t + 0.2, d - 6), mkbP(4, h + t + 0.2, d - 6)];
      mkbCurve(ctx, p, true); ctx.fillStyle = mkbLin(ctx, p[0][0], p[2][1], p[1][0], p[0][1], [[0, mkbTone(cc, 0.3)], [1, mkbTone(cc, -0.2)]]); ctx.fill(); mkbLine(ctx, 1.2);
    }
    return;
  }

  if (type === "shelf" || type === "cabinet" || type === "case") {
    const w = type === "case" ? 60 : 50, h = type === "case" ? 26 : 70, d = 24, t = 3.5;
    mkbFit(ctx, 0, w, 0, type === "case" ? h + 22 : h, 0, d);
    if (type === "shelf") {
      // back panel, shelves with things on them, then the two sides
      const back = [mkbP(t, t, d - 2), mkbP(w - t, t, d - 2), mkbP(w - t, h - t, d - 2), mkbP(t, h - t, d - 2)];
      mkbWoodFace(ctx, () => mkbPoly(ctx, back), Wd, [back[0][0], back[2][1], w, h], Math.PI / 2, -0.35, rand);
      const rows = [0, 22, 44, h - t];
      rows.forEach((y, i) => {
        B(t, y, 0, w - 2 * t, t, d - 2, { noSide: true });
        if (i < 3) {
          // jars and books on each shelf
          const cols = ["#c8403a", "#3a7ab0", "#e0b040", "#4a9a5a", "#8a4ab0", "#e07a3a"];
          let x = t + 2;
          while (x < w - t - 6) {
            const bw = 3 + rand() * 4, bh = 10 + rand() * 8, col = cols[Math.floor(rand() * cols.length)];
            if (rand() < 0.3) { const p = mkbP(x + 3, y + t, 8); ctx.beginPath(); ctx.ellipse(p[0] + 3, p[1] - 5, 4, 5.5, 0, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, p[0] + 3, p[1] - 5, 5, col); ctx.fill(); mkbLine(ctx, 0.8); x += 9; }
            else { const p = mkbP(x, y + t, 8); mkRoundRect(ctx, p[0], p[1] - bh, bw, bh, 0.8); ctx.fillStyle = mkbCyl(ctx, p[0], p[0] + bw, col); ctx.fill(); mkbLine(ctx, 0.8); ctx.fillStyle = "rgba(255,240,200,0.7)"; ctx.fillRect(p[0], p[1] - bh * 0.7, bw, 1); x += bw + 0.6; }
          }
        }
      });
      B(0, 0, 0, t, h, d); B(w - t, 0, 0, t, h, d);
      return;
    }
    if (type === "cabinet") {
      for (const x of [2, w - 6]) B(x, 0, 2, 4, 5, 4);
      B(0, 5, 0, w, h - 9, d);
      B(-1.5, h - 4, -1.5, w + 3, 4, d + 3);
      // two doors and a drawer on the front
      const panel = (x, y, ww, hh) => { const p = [mkbP(x, y, -0.1), mkbP(x + ww, y, -0.1), mkbP(x + ww, y + hh, -0.1), mkbP(x, y + hh, -0.1)]; mkbPoly(ctx, p); ctx.strokeStyle = edge; ctx.lineWidth = mkbLW(1); ctx.stroke(); mkbPoly(ctx, p.map((q) => [q[0] + 0.8, q[1] + 0.8])); ctx.strokeStyle = mkbA(Wd.light, 0.6); ctx.lineWidth = mkbLW(0.7); ctx.stroke(); };
      panel(3, h - 18, w - 6, 9); mkbKnob(ctx, ...mkbP(w / 2, h - 13.5, 0), 1.6);
      panel(3, 9, w / 2 - 4, h - 30); panel(w / 2 + 1, 9, w / 2 - 4, h - 30);
      mkbKnob(ctx, ...mkbP(w / 2 - 3.5, 30, 0), 1.6); mkbKnob(ctx, ...mkbP(w / 2 + 3.5, 30, 0), 1.6);
      return;
    }
    // case: a wooden base, a glass top with velvet and jewels inside
    B(0, 0, 0, w, h, d);
    const vel = mkbC(art, 1, "#5a1e3a");
    const fl = [mkbP(2, h, 2), mkbP(w - 2, h, 2), mkbP(w - 2, h, d - 2), mkbP(2, h, d - 2)];
    mkbPoly(ctx, fl); ctx.fillStyle = vel; ctx.fill();
    for (let i = 0; i < 5; i++) { const p = mkbP(8 + i * 10, h, 6 + (i % 2) * 8); mkbGem(ctx, p[0], p[1] - 2, 2.6, ["#2aa6c9", "#e0b040", "#c8303a", "#3cbf6a", "#f2f2f2"][i]); }
    const gh = 20;
    const gf = [mkbP(0, h, 0), mkbP(w, h, 0), mkbP(w, h + gh, 0), mkbP(0, h + gh, 0)];
    const gs = [mkbP(w, h, 0), mkbP(w, h, d), mkbP(w, h + gh, d), mkbP(w, h + gh, 0)];
    const gt = [mkbP(0, h + gh, 0), mkbP(w, h + gh, 0), mkbP(w, h + gh, d), mkbP(0, h + gh, d)];
    for (const [poly, a] of [[gs, 0.28], [gf, 0.16], [gt, 0.22]]) { mkbPoly(ctx, poly); ctx.fillStyle = `rgba(200,232,255,${a})`; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = mkbLW(1); ctx.stroke(); }
    ctx.save(); mkbPoly(ctx, gf); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.beginPath(); ctx.moveTo(gf[0][0] + 6, gf[0][1]); ctx.lineTo(gf[0][0] + 14, gf[0][1]); ctx.lineTo(gf[0][0] + 24, gf[3][1]); ctx.lineTo(gf[0][0] + 16, gf[3][1]); ctx.fill(); ctx.restore();
    for (const p of [[0, 0], [w, 0], [w, d]]) { const a = mkbP(p[0], h, p[1]), b = mkbP(p[0], h + gh, p[1]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.strokeStyle = Wd.dark; ctx.lineWidth = 1.6; ctx.stroke(); }
    mkbPoly(ctx, gt); ctx.strokeStyle = Wd.dark; ctx.lineWidth = 1.6; ctx.stroke();
    return;
  }

  if (type === "box" || type === "toybox" || type === "crate" || type === "cradle") {
    const w = type === "box" ? 54 : type === "cradle" ? 60 : 56, h = type === "box" ? 22 : type === "cradle" ? 24 : 34, d = type === "box" ? 36 : 34;
    mkbFit(ctx, 0, w, type === "cradle" ? -10 : 0, h + (type === "toybox" ? 16 : 6), 0, d);
    if (type === "crate" || type === "cradle") {
      const y0 = type === "cradle" ? 0 : 0;
      if (type === "cradle") {
        // rockers
        for (const z of [d - 4, 2]) { const a = mkbP(-6, 2, z), b = mkbP(w / 2, -10, z), c = mkbP(w + 6, 2, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(b[0], b[1] + 10, c[0], c[1]); ctx.strokeStyle = edge; ctx.lineWidth = 5.4; ctx.stroke(); ctx.strokeStyle = Wd.base; ctx.lineWidth = 4; ctx.stroke(); if (z === 2) break; }
      }
      // floor and the inside, then slats on every side
      const fl = [mkbP(0, y0 + 1, 0), mkbP(w, y0 + 1, 0), mkbP(w, y0 + 1, d), mkbP(0, y0 + 1, d)];
      mkbPoly(ctx, fl); ctx.fillStyle = mkbTone(Wd.dark, -0.35); ctx.fill();
      const n = 3, sh = h / n - 2.2;
      for (let i = 0; i < n; i++) B(0, y0 + i * (sh + 2.2), d - 2.5, w, sh, 2.5, { frontShade: -0.35 });
      for (let i = 0; i < n; i++) B(0, y0 + i * (sh + 2.2), 0, 2.5, sh, d, { frontShade: -0.3 });
      if (type === "cradle") {
        // a little blanket inside
        const bl = mkbC(art, 1, "#8ac0e8");
        const p = [mkbP(3, h - 4, 4), mkbP(w - 3, h - 4, 4), mkbP(w - 3, h - 2, d - 4), mkbP(3, h - 2, d - 4)];
        mkbCurve(ctx, p, true); ctx.fillStyle = bl; ctx.fill(); mkbLine(ctx, 1);
        ctx.save(); mkbCurve(ctx, p, true); ctx.clip(); mkbFabric(ctx, "checks", { main: bl, pat: "#ffffff", acc: "#ffffff" }, p[0][0] - 4, p[2][1] - 4, w + 30, 30, rand, 0.7); ctx.restore();
      }
      for (let i = 0; i < n; i++) B(w - 2.5, y0 + i * (sh + 2.2), 0, 2.5, sh, d);
      if (type === "cradle") { for (let x = 4; x < w - 4; x += 6) B(x, y0, 0, 2.5, h, 2.5); B(0, h - 3, 0, w, 3, 2.5); }
      else for (let i = 0; i < n; i++) B(0, y0 + i * (sh + 2.2), 0, w, sh, 2.5);
      // corner posts
      if (type === "crate") { B(0, 0, 0, 3, h, 3); B(w - 3, 0, 0, 3, h, 3); }
      return;
    }
    if (type === "toybox") {
      const pc = mkbC(art, 0, "#d8403a");
      const PW = Object.assign({}, Wd, { kind: "painted", base: pc, dark: mkbTone(pc, -0.35), light: mkbTone(pc, 0.3), grain: mkbTone(pc, -0.3) });
      mkbBlock(ctx, PW, 0, 0, 0, w, h, d, rand);
      // the lid, open: leaning back
      const L = [mkbP(0, h, d), mkbP(w, h, d), mkbP(w, h + 16, d + 8), mkbP(0, h + 16, d + 8)];
      // toys peeking out: a ball and a block
      const bp = mkbP(w * 0.62, h + 2, d * 0.5); ctx.beginPath(); ctx.arc(bp[0], bp[1] - 2, 8, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, bp[0], bp[1] - 2, 8, "#f2c030"); ctx.fill(); mkbLine(ctx, 1);
      ctx.beginPath(); ctx.arc(bp[0], bp[1] - 2, 8, -0.4, 1.1); ctx.strokeStyle = "#3a8ad8"; ctx.lineWidth = 2.4; ctx.stroke();
      const kp = mkbP(w * 0.22, h, d * 0.45); mkRoundRect(ctx, kp[0], kp[1] - 10, 10, 10, 1.5); ctx.fillStyle = "#4aa05a"; ctx.fill(); mkbLine(ctx, 1); mkbText(ctx, "A", kp[0] + 5, kp[1] - 4.8, 7, "#ffffff");
      const pf = [mkbP(0, h, 0), mkbP(w, h, 0), mkbP(w, h, d), mkbP(0, h, d)];
      mkbPoly(ctx, L); ctx.fillStyle = mkbTone(pc, -0.2); ctx.fill(); mkbLine(ctx, 1.2, edge);
      // painted stars on the front
      for (const [x, y, r] of [[12, 12, 5], [28, 20, 4], [44, 11, 5]]) { const p = mkbP(x, y, 0); mkbStar(ctx, p[0], p[1], r, r * 0.45, 5); ctx.fillStyle = mkbC(art, 1, "#ffe070"); ctx.fill(); }
      return;
    }
    // a lidded box (olive wood box!) with a brass clasp and an inlaid lid
    B(0, 0, 0, w, h, d);
    B(-1, h, -1, w + 2, 6, d + 2);
    const tl = [mkbP(6, h + 6.05, 5), mkbP(w - 6, h + 6.05, 5), mkbP(w - 6, h + 6.05, d - 5), mkbP(6, h + 6.05, d - 5)];
    mkbPoly(ctx, tl); ctx.strokeStyle = mkbA(Wd.kind === "olive" ? "#5e3f1e" : Wd.light, 0.7); ctx.lineWidth = mkbLW(1.1); ctx.stroke();
    const c0 = mkbP(w / 2, h + 6.05, d / 2); mkbStar(ctx, c0[0], c0[1], 6, 2.6, 8, 0); ctx.fillStyle = mkbA(Wd.kind === "walnut" ? "#f2e6c8" : "#4a2a14", 0.55); ctx.save(); ctx.translate(c0[0], c0[1]); ctx.scale(1, 0.6); ctx.translate(-c0[0], -c0[1]); ctx.fill(); ctx.restore();
    const cp = mkbP(w / 2, h + 1, -1.2); mkRoundRect(ctx, cp[0] - 3.5, cp[1] - 4, 7, 8, 1.2); mkbPaint(ctx, mkbMetal(ctx, cp[0] - 3.5, cp[1] - 4, cp[0] + 3.5, cp[1] + 4, "brass"), 0.9);
    return;
  }

  if (type === "chest") {
    const w = 60, h = 28, d = 34, R = 11;
    mkbFit(ctx, 0, w, 0, h + R, 0, d);
    B(0, 0, 0, w, h, d);
    // the curved lid: top surface between its left and right arches, then the right end
    const arc = (x) => { const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; pts.push(mkbP(x, h + Math.sin(a) * R, d / 2 - Math.cos(a) * d / 2)); } return pts; };
    const left = arc(0), right = arc(w);
    // only the front part of the curved lid shows (up to its highest line on screen)
    let ip = 0; left.forEach((p, i) => { if (p[1] < left[ip][1]) ip = i; });
    const topPath = () => { ctx.beginPath(); for (let i = 0; i <= ip; i++) (i ? ctx.lineTo(left[i][0], left[i][1]) : ctx.moveTo(left[i][0], left[i][1])); for (let i = ip; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]); ctx.closePath(); };
    const xs = left.concat(right);
    const bb = [Math.min(...xs.map((p) => p[0])), Math.min(...xs.map((p) => p[1])), w + d, R + d];
    mkbWoodFace(ctx, topPath, Wd, bb, 0, 0.08, rand);
    ctx.save(); topPath(); ctx.clip(); ctx.fillStyle = mkbLin(ctx, 0, bb[1], 0, bb[1] + bb[3], [[0, "rgba(255,240,210,0.25)"], [1, "rgba(30,15,5,0.2)"]]); ctx.fillRect(bb[0], bb[1], bb[2], bb[3]); ctx.restore();
    const endPath = () => { ctx.beginPath(); right.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
    mkbWoodFace(ctx, endPath, Wd, [right[0][0], right[6][1], d, R + d * 0.35], -0.61, -0.2, rand);
    // iron bands and the lock
    const band = (x) => { const a = arc(x).slice(0, ip + 1); const f0 = mkbP(x, 0, 0); ctx.beginPath(); ctx.moveTo(f0[0], f0[1]); a.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.strokeStyle = "#3a3634"; ctx.lineWidth = 4.2; ctx.stroke(); ctx.strokeStyle = mkbMetal(ctx, f0[0], a[ip][1], f0[0] + 20, f0[1], "iron"); ctx.lineWidth = 2.8; ctx.stroke(); };
    band(8); band(w - 8);
    const lp = mkbP(w / 2, h - 2, -0.2); mkRoundRect(ctx, lp[0] - 5, lp[1] - 5, 10, 11, 2); mkbPaint(ctx, mkbMetal(ctx, lp[0] - 5, lp[1] - 5, lp[0] + 5, lp[1] + 6, "gold"), 1);
    ctx.beginPath(); ctx.arc(lp[0], lp[1] - 0.5, 1.4, 0, Math.PI * 2); ctx.fillStyle = "#2a1a0a"; ctx.fill(); ctx.fillRect(lp[0] - 0.6, lp[1] - 0.5, 1.2, 3.2);
    return;
  }

  if (type === "barrel") {
    mkbShadow(ctx, 32, 42);
    const prof = [[-36, 24], [-20, 29], [0, 31], [20, 29], [36, 24], [40, 23.5]];
    mkbLathe(ctx, prof, 0.25); ctx.fillStyle = Wd.base; ctx.fill();
    ctx.save(); mkbLathe(ctx, prof, 0.25); ctx.clip();
    // staves
    for (let i = -5; i <= 5; i++) {
      const x = Math.sin(i / 6 * Math.PI / 2) * 31;
      ctx.save(); ctx.beginPath(); ctx.rect(x - 3.2, -50, 6.4, 100); ctx.clip();
      ctx.fillStyle = mkbTone(Wd.base, (i % 2) * 0.06); ctx.fillRect(x - 4, -50, 8, 100);
      mkbGrain(ctx, Wd, x, 0, 40, Math.PI / 2, rand);
      ctx.restore();
      ctx.strokeStyle = mkbA(Wd.dark, 0.7); ctx.lineWidth = mkbLW(0.8); ctx.beginPath(); ctx.moveTo(x - 3.2 * Math.cos(i / 6 * Math.PI / 2), -50); ctx.lineTo(x - 3.2 * Math.cos(i / 6 * Math.PI / 2), 50); ctx.stroke();
    }
    ctx.fillStyle = mkbLin(ctx, -31, 0, 31, 0, [[0, "rgba(30,15,5,0.5)"], [0.3, "rgba(255,240,210,0.2)"], [0.55, "rgba(0,0,0,0)"], [1, "rgba(30,15,5,0.55)"]]); ctx.fillRect(-32, -40, 64, 90);
    // iron hoops
    for (const y of [-28, -18, 18, 30]) { const W = 24 + (31 - 24) * (1 - Math.abs(y) / 38); ctx.beginPath(); ctx.ellipse(0, y, W + 1, 5, 0, 0, Math.PI); ctx.strokeStyle = "#2e2a28"; ctx.lineWidth = 3.6; ctx.stroke(); ctx.strokeStyle = mkbMetal(ctx, -W, y, W, y + 5, "iron"); ctx.lineWidth = 2.4; ctx.stroke(); }
    ctx.restore();
    mkbLathe(ctx, prof, 0.25); mkbLine(ctx, 1.5, edge);
    // the lid on top
    mkEllipse(ctx, 0, -36, 24, 7); mkbWoodFace(ctx, () => mkEllipse(ctx, 0, -36, 24, 7), Wd, [-24, -43, 48, 14], 0, 0.15, rand);
    ctx.strokeStyle = mkbA(Wd.dark, 0.6); ctx.lineWidth = mkbLW(0.8); for (const x of [-8, 8]) { ctx.beginPath(); ctx.moveTo(x, -42.6); ctx.lineTo(x, -29.4); ctx.stroke(); }
    mkEllipse(ctx, 0, -36, 24, 7); ctx.strokeStyle = "#2e2a28"; ctx.lineWidth = 2; ctx.stroke();
    return;
  }

  if (type === "basket") {
    mkbShadow(ctx, 38, 40);
    const Wk = mkbWood({ wood: Wd.kind === "painted" ? "wicker" : (Wd.kind === "wicker" ? "wicker" : "wicker") });
    // handle (back half), body, rim, handle (front)
    mkEllipse(ctx, 0, -6, 36, 11); ctx.fillStyle = mkbTone(Wk.dark, -0.4); ctx.fill();
    const body = () => { ctx.beginPath(); ctx.moveTo(-37, -6); ctx.quadraticCurveTo(-34, 34, -20, 36); ctx.lineTo(20, 36); ctx.quadraticCurveTo(34, 34, 37, -6); ctx.ellipse(0, -6, 37, 11, 0, 0, Math.PI, false); ctx.closePath(); };
    body(); ctx.fillStyle = Wk.base; ctx.fill();
    ctx.save(); body(); ctx.clip(); mkbWeave(ctx, Wk, -40, -10, 80, 50, 1.1);
    ctx.fillStyle = mkbLin(ctx, -37, 0, 37, 0, [[0, "rgba(30,15,5,0.45)"], [0.3, "rgba(255,240,210,0.15)"], [0.6, "rgba(0,0,0,0)"], [1, "rgba(30,15,5,0.5)"]]); ctx.fillRect(-40, -10, 80, 50); ctx.restore();
    body(); mkbLine(ctx, 1.4);
    ctx.beginPath(); ctx.ellipse(0, -6, 37, 11, 0, 0, Math.PI * 2); ctx.strokeStyle = Wk.dark; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = Wk.light; ctx.lineWidth = 3; ctx.setLineDash([3, 2]); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(-30, -4); ctx.bezierCurveTo(-30, -50, 30, -50, 30, -4); ctx.strokeStyle = Wk.dark; ctx.lineWidth = 5.4; ctx.stroke(); ctx.strokeStyle = Wk.base; ctx.lineWidth = 3.6; ctx.stroke(); ctx.strokeStyle = Wk.light; ctx.lineWidth = 1.2; ctx.setLineDash([2.5, 2.5]); ctx.stroke(); ctx.setLineDash([]);
    return;
  }

  if (type === "frame" || type === "mirror") {
    mkbShadow(ctx, 30, 44, 0.3);
    const oval = type === "mirror";
    const ow = oval ? 30 : 34, oh = oval ? 40 : 40, fw = 7;
    const outer = () => { if (oval) mkEllipse(ctx, 0, -2, ow, oh); else mkRoundRect(ctx, -ow, -oh - 2, ow * 2, oh * 2, 2); };
    const inner = () => { if (oval) mkEllipse(ctx, 0, -2, ow - fw, oh - fw); else ctx.rect(-ow + fw, -oh - 2 + fw, (ow - fw) * 2, (oh - fw) * 2); };
    if (oval) { ctx.strokeStyle = Wd.dark; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-10, 30); ctx.lineTo(-18, 44); ctx.moveTo(10, 30); ctx.lineTo(18, 44); ctx.stroke(); }
    const ring = () => { outer(); if (!oval) ctx.moveTo(-ow + fw, -oh - 2 + fw); inner(); };
    mkbWoodFace(ctx, () => { ctx.beginPath(); if (oval) { ctx.ellipse(0, -2, ow, oh, 0, 0, Math.PI * 2); ctx.moveTo(ow - fw, -2); ctx.ellipse(0, -2, ow - fw, oh - fw, 0, 0, Math.PI * 2, true); } else { ctx.rect(-ow, -oh - 2, ow * 2, oh * 2); ctx.rect(ow - fw, -oh - 2 + fw, -(ow - fw) * 2, (oh - fw) * 2); } }, Wd, [-ow, -oh - 2, ow * 2, oh * 2], oval ? 0 : Math.PI / 2, 0, rand);
    // bevel: inner edge darker
    ctx.beginPath(); inner(); ctx.strokeStyle = mkbA(mkbTone(Wd.dark, -0.3), 0.8); ctx.lineWidth = 1.6; ctx.stroke();
    ctx.save(); ctx.beginPath(); inner(); ctx.clip();
    if (oval) {
      ctx.fillStyle = mkbLin(ctx, -ow, -oh, ow, oh, [[0, "#e8f2f8"], [0.45, "#b4c8d8"], [1, "#7a90a8"]]); ctx.fillRect(-ow, -oh - 4, ow * 2, oh * 2 + 4);
      ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.beginPath(); ctx.moveTo(-20, 10); ctx.lineTo(-4, -34); ctx.lineTo(4, -34); ctx.lineTo(-12, 10); ctx.fill(); ctx.beginPath(); ctx.moveTo(-6, 20); ctx.lineTo(10, -24); ctx.lineTo(13, -24); ctx.lineTo(-3, 20); ctx.fill();
    } else {
      // a little landscape picture: sky, sun, hills
      ctx.fillStyle = mkbLin(ctx, 0, -42, 0, 30, [[0, "#8cc8ec"], [1, "#f2e2b8"]]); ctx.fillRect(-40, -46, 80, 80);
      ctx.beginPath(); ctx.arc(10, -18, 6, 0, Math.PI * 2); ctx.fillStyle = "#f8d060"; ctx.fill();
      ctx.fillStyle = "#7aa860"; ctx.beginPath(); ctx.moveTo(-30, 10); ctx.quadraticCurveTo(-14, -12, 4, 6); ctx.quadraticCurveTo(18, -6, 30, 8); ctx.lineTo(30, 34); ctx.lineTo(-30, 34); ctx.fill();
      ctx.fillStyle = "#4e8a48"; ctx.beginPath(); ctx.moveTo(-30, 22); ctx.quadraticCurveTo(0, 6, 30, 24); ctx.lineTo(30, 34); ctx.lineTo(-30, 34); ctx.fill();
    }
    ctx.restore();
    if (!oval) { ctx.strokeStyle = mkbA(Wd.dark, 0.6); ctx.lineWidth = mkbLW(0.9); for (const [a, b] of [[[-ow, -oh - 2], [-ow + fw, -oh - 2 + fw]], [[ow, -oh - 2], [ow - fw, -oh - 2 + fw]], [[-ow, oh - 2], [-ow + fw, oh - 2 - fw]], [[ow, oh - 2], [ow - fw, oh - 2 - fw]]]) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
    return;
  }

  if (type === "board" || type === "tray") {
    mkbShadow(ctx, 44, 30);
    ctx.save(); ctx.translate(0, 6); ctx.rotate(-0.12);
    const isTray = type === "tray";
    const shape = (dy) => { if (isTray) { mkRoundRect(ctx, -40, -22 + dy, 80, 40, 5); } else { ctx.beginPath(); ctx.moveTo(-30, -20 + dy); ctx.lineTo(22, -20 + dy); ctx.quadraticCurveTo(28, -20 + dy, 30, -12 + dy); ctx.lineTo(34, -8 + dy); ctx.lineTo(46, -8 + dy); ctx.quadraticCurveTo(50, -8 + dy, 50, -2 + dy); ctx.quadraticCurveTo(50, 4 + dy, 46, 4 + dy); ctx.lineTo(34, 4 + dy); ctx.lineTo(30, 10 + dy); ctx.quadraticCurveTo(28, 18 + dy, 22, 18 + dy); ctx.lineTo(-30, 18 + dy); ctx.quadraticCurveTo(-38, 18 + dy, -38, 10 + dy); ctx.lineTo(-38, -12 + dy); ctx.quadraticCurveTo(-38, -20 + dy, -30, -20 + dy); ctx.closePath(); } };
    ctx.translate(isTray ? 0 : -6, 0);
    shape(4); ctx.fillStyle = mkbTone(Wd.base, -0.35); ctx.fill(); mkbLine(ctx, 1.3, edge);
    mkbWoodFace(ctx, () => shape(0), Wd, [-40, -22, 92, 40], 0, 0.05, rand);
    if (isTray) {
      // raised rim and cut-out handles
      mkRoundRect(ctx, -35, -17, 70, 30, 3); ctx.strokeStyle = mkbA(mkbTone(Wd.dark, -0.2), 0.7); ctx.lineWidth = 1.6; ctx.stroke();
      mkRoundRect(ctx, -34.4, -16.4, 70, 30, 3); ctx.strokeStyle = mkbA(Wd.light, 0.6); ctx.lineWidth = 0.8; ctx.stroke();
      for (const k of [-1, 1]) { mkRoundRect(ctx, k * 37 - 2.2, -7, 4.4, 10, 2.2); ctx.fillStyle = mkbTone(Wd.dark, -0.4); ctx.fill(); }
    } else {
      ctx.beginPath(); ctx.arc(45, -2, 2.4, 0, Math.PI * 2); ctx.fillStyle = mkbTone(Wd.dark, -0.5); ctx.fill();
      mkbShine(ctx, -18, -14, 14, 2, 0, 0.25);
    }
    ctx.restore();
    return;
  }

  if (type === "bowl") {
    mkbShadow(ctx, 36, 36);
    const prof = [[-8, 40], [6, 36], [18, 26], [26, 15], [28, 14]];
    mkEllipse(ctx, 0, 28, 14, 3.5); ctx.fillStyle = mkbTone(Wd.dark, -0.2); ctx.fill();
    mkbWoodFace(ctx, () => mkbLathe(ctx, prof, 0.2), Wd, [-40, -10, 80, 42], 0, -0.05, rand);
    ctx.save(); mkbLathe(ctx, prof, 0.2); ctx.clip(); ctx.fillStyle = mkbLin(ctx, -40, 0, 40, 0, [[0, "rgba(30,15,5,0.4)"], [0.3, "rgba(255,240,210,0.18)"], [0.6, "rgba(0,0,0,0)"], [1, "rgba(30,15,5,0.45)"]]); ctx.fillRect(-42, -12, 84, 48); ctx.restore();
    // the inside, with turned rings of grain
    mkEllipse(ctx, 0, -8, 40, 12.5); ctx.fillStyle = Wd.base; ctx.fill(); mkbLine(ctx, 1.4, edge);
    ctx.save(); mkEllipse(ctx, 0, -8, 37, 11); ctx.clip();
    ctx.fillStyle = mkbTone(Wd.base, 0.08); ctx.fillRect(-40, -22, 80, 30);
    ctx.save(); ctx.translate(0, -6); ctx.scale(1, 0.32); mkbGrain(ctx, Wd, 0, 0, 40, 0.2, rand); ctx.restore();
    ctx.fillStyle = mkbLin(ctx, 0, -19, 0, 3, [[0, "rgba(30,15,5,0.45)"], [0.5, "rgba(30,15,5,0.05)"], [1, "rgba(255,240,210,0.25)"]]); ctx.fillRect(-40, -22, 80, 30);
    ctx.restore();
    mkEllipse(ctx, 0, -8, 37, 11); ctx.strokeStyle = mkbA(Wd.light, 0.7); ctx.lineWidth = 1; ctx.stroke();
    return;
  }

  if (type === "spoon") {
    mkbShadow(ctx, 38, 34, 0.25);
    ctx.save(); ctx.rotate(-0.7);
    const path = () => { ctx.beginPath(); ctx.moveTo(-6, 4); ctx.bezierCurveTo(-30, 14, -36, -14, -22, -16); ctx.bezierCurveTo(-12, -18, -6, -6, -4, -2); ctx.lineTo(38, -3); ctx.quadraticCurveTo(44, 0, 38, 3); ctx.closePath(); };
    mkbWoodFace(ctx, path, Wd, [-36, -18, 82, 24], 0, 0.05, rand);
    mkEllipse(ctx, -19, -1, 10, 8.5, 0.2); ctx.fillStyle = mkbA(mkbTone(Wd.dark, -0.2), 0.35); ctx.fill();
    mkbShine(ctx, -22, -6, 5, 2.4, 0.2, 0.3);
    ctx.restore();
    return;
  }

  if (type === "rack") {
    mkbFit(ctx, 0, 70, 0, 72, 0, 20);
    for (const x of [0, 66]) { B(x - 6, 0, 2, 16, 3, 16); B(x, 0, 8, 4, 70, 4); }
    const bar = (p) => p;
    const a = mkbP(2, 66, 10), b = mkbP(68, 66, 10);
    // hangers with clothes
    const cols = [mkbC(art, 0, "#d84a6a"), mkbC(art, 1, "#3a7ab0"), mkbC(art, 2, "#e8b030")];
    for (let i = 0; i < 3; i++) {
      const x = a[0] + 14 + i * 16, y = a[1];
      ctx.strokeStyle = "#8a8f98"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y - 2, 2.4, Math.PI, Math.PI * 2.4); ctx.stroke();
      ctx.save(); ctx.translate(x, y + 22); ctx.scale(0.42, 0.5);
      MK_ART.clothes.raw(ctx, { type: ["dress", "shirt", "tshirt"][i], c: [cols[i]] }, rand);
      ctx.restore();
    }
    ctx.beginPath(); ctx.moveTo(a[0] - 2, a[1]); ctx.lineTo(b[0] + 6, b[1]); ctx.strokeStyle = edge; ctx.lineWidth = 4.6; ctx.stroke(); ctx.strokeStyle = Wd.base; ctx.lineWidth = 3.2; ctx.stroke(); ctx.strokeStyle = mkbA(Wd.light, 0.7); ctx.lineWidth = 1; ctx.stroke();
    return;
  }

  if (type === "lamp") {
    mkbShadow(ctx, 26, 44);
    // a turned wooden base and a cloth shade, glowing warm
    const prof = [[-4, 4], [4, 6], [14, 10], [24, 9], [32, 5], [38, 14], [42, 15]];
    mkbWoodFace(ctx, () => mkbLathe(ctx, prof, 0.18), Wd, [-16, -4, 32, 48], Math.PI / 2, 0, rand);
    ctx.save(); mkbLathe(ctx, prof, 0.18); ctx.clip(); ctx.fillStyle = mkbLin(ctx, -15, 0, 15, 0, [[0, "rgba(30,15,5,0.4)"], [0.3, "rgba(255,240,210,0.2)"], [1, "rgba(30,15,5,0.5)"]]); ctx.fillRect(-16, -6, 32, 52); ctx.restore();
    const sc = mkbC(art, 1, "#f2e2c0");
    const glow = ctx.createRadialGradient(0, -14, 2, 0, -14, 44); glow.addColorStop(0, "rgba(255,220,140,0.35)"); glow.addColorStop(1, "rgba(255,220,140,0)"); ctx.fillStyle = glow; ctx.fillRect(-46, -50, 92, 80);
    const shade = () => { ctx.beginPath(); ctx.moveTo(-14, -40); ctx.lineTo(14, -40); ctx.lineTo(28, -6); ctx.quadraticCurveTo(0, -1, -28, -6); ctx.closePath(); };
    mkbCloth(ctx, shade, "plain", { main: sc, pat: sc, acc: sc }, rand, [-30, -42, 60, 40], [[-6, -38, -12, -4, 0], [6, -38, 12, -4, 0]], 1, 0.1);
    ctx.save(); shade(); ctx.clip(); ctx.fillStyle = mkbLin(ctx, -28, 0, 28, 0, [[0, "rgba(120,70,20,0.3)"], [0.45, "rgba(255,230,160,0.4)"], [1, "rgba(120,70,20,0.35)"]]); ctx.fillRect(-30, -42, 60, 40); ctx.restore();
    mkEllipse(ctx, 0, -40, 14, 2.6); ctx.fillStyle = mkbTone(sc, -0.3); ctx.fill();
    return;
  }

  if (type === "backgammon") {
    // an open sheshbesh board (two halves), points, checkers and two dice
    mkbShadow(ctx, 46, 34);
    ctx.save(); ctx.translate(0, 2); ctx.scale(1, 0.78);
    const W = 88, H = 62;
    mkRoundRect(ctx, -W / 2 + 1.5, -H / 2 + 5, W, H, 3); ctx.fillStyle = mkbTone(Wd.dark, -0.4); ctx.fill();
    mkbWoodFace(ctx, () => mkRoundRect(ctx, -W / 2, -H / 2, W, H, 3), Wd, [-W / 2, -H / 2, W, H], 0, 0, rand);
    const felt = mkbC(art, 1, Wd.kind === "olive" || Wd.kind === "birch" || Wd.kind === "pine" ? "#5a3a20" : "#ead7b0");
    for (const s of [-1, 1]) {
      const x0 = s < 0 ? -W / 2 + 4 : 3, iw = W / 2 - 7, y0 = -H / 2 + 4, ih = H - 8;
      ctx.fillStyle = felt; ctx.fillRect(x0, y0, iw, ih);
      for (let i = 0; i < 6; i++) for (const top of [0, 1]) {
        const px = x0 + i * iw / 6, col = (i + top) % 2 ? mkbC(art, 2, "#b8302a") : (felt === "#ead7b0" ? "#2a2420" : "#f2e6cc");
        ctx.beginPath();
        if (top) { ctx.moveTo(px, y0); ctx.lineTo(px + iw / 12, y0 + ih * 0.42); ctx.lineTo(px + iw / 6, y0); }
        else { ctx.moveTo(px, y0 + ih); ctx.lineTo(px + iw / 12, y0 + ih * 0.58); ctx.lineTo(px + iw / 6, y0 + ih); }
        ctx.closePath(); ctx.fillStyle = col; ctx.fill();
      }
      ctx.strokeStyle = mkbA(Wd.dark, 0.8); ctx.lineWidth = 1; ctx.strokeRect(x0, y0, iw, ih);
    }
    // the hinge bar
    ctx.fillStyle = mkbLin(ctx, -3, 0, 3, 0, [[0, Wd.dark], [0.5, Wd.light], [1, Wd.dark]]); ctx.fillRect(-3, -H / 2, 6, H);
    ctx.restore();
    // checkers: a few stacks (drawn without the squash so they stay round)
    const chk = (x, y, col) => { mkEllipse(ctx, x, y + 1.2, 4.6, 3.4); ctx.fillStyle = mkbTone(col, -0.4); ctx.fill(); mkEllipse(ctx, x, y, 4.6, 3.4); ctx.fillStyle = mkbBall(ctx, x, y, 4.6, col); ctx.fill(); mkbLine(ctx, 0.8); mkEllipse(ctx, x, y, 2.6, 1.9); ctx.strokeStyle = mkbA(mkbTone(col, -0.3), 0.6); ctx.lineWidth = mkbLW(0.6); ctx.stroke(); };
    const light = "#f4ecdc", dark = "#3a2a22";
    for (let i = 0; i < 3; i++) chk(-36.5, -16 + i * 5.5, light);
    for (let i = 0; i < 2; i++) chk(-15, 16 - i * 5.5, dark);
    for (let i = 0; i < 3; i++) chk(36.5, 16 - i * 5.5, dark);
    for (let i = 0; i < 2; i++) chk(15, -16 + i * 5.5, light);
    // dice
    const die = (x, y, n, r) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); mkRoundRect(ctx, -4.5, -4.5, 9, 9, 2); ctx.fillStyle = "#fbf8f0"; ctx.fill(); mkbLine(ctx, 0.9); ctx.fillStyle = "#2a2a2a"; const dots = { 1: [[0, 0]], 3: [[-2.2, -2.2], [0, 0], [2.2, 2.2]], 5: [[-2.2, -2.2], [2.2, -2.2], [0, 0], [-2.2, 2.2], [2.2, 2.2]] }[n]; for (const d of dots) { ctx.beginPath(); ctx.arc(d[0], d[1], 0.9, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); };
    die(22, 0, 5, 0.3); die(30, 4, 3, -0.2);
    return;
  }

  // unknown → a wooden box
  MK_ART.furniture.raw(ctx, Object.assign({}, art, { type: "box" }), rand);
});

// ---------- Books, paper and media ----------
// type: book|stack|map|scroll|newspaper|postcard|comic|notebook|vinyl|cassette|cd|photo|stamp|letter|poster|sheetmusic · c

// A sheet of paper (rotated), with a soft edge shadow; returns nothing — draw on it after with the same transform.
function mkbSheet(ctx, x, y, w, h, rot, col, curl) {
  ctx.translate(x, y); ctx.rotate(rot || 0);
  ctx.save(); ctx.translate(1.5, 2.5); mkRoundRect(ctx, -w / 2, -h / 2, w, h, 1.5); ctx.fillStyle = "rgba(40,30,20,0.18)"; ctx.fill(); ctx.restore();
  mkRoundRect(ctx, -w / 2, -h / 2, w, h, 1.5);
  ctx.fillStyle = mkbLin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, mkbTone(col, 0.25)], [1, mkbTone(col, -0.08)]]); ctx.fill(); mkbLine(ctx, 1.1);
  if (curl) {
    ctx.beginPath(); ctx.moveTo(w / 2 - 12, h / 2); ctx.quadraticCurveTo(w / 2 - 6, h / 2 - 4, w / 2, h / 2 - 12); ctx.lineTo(w / 2, h / 2); ctx.closePath(); ctx.fillStyle = "rgba(244,239,226,1)"; ctx.fill();
    ctx.beginPath(); ctx.moveTo(w / 2 - 12, h / 2); ctx.quadraticCurveTo(w / 2 - 9, h / 2 - 9, w / 2, h / 2 - 12); ctx.quadraticCurveTo(w / 2 - 4, h / 2 - 3, w / 2 - 12, h / 2); ctx.fillStyle = mkbLin(ctx, w / 2 - 12, h / 2 - 12, w / 2, h / 2, [[0, "#ffffff"], [1, mkbTone(col, -0.2)]]); ctx.fill(); mkbLine(ctx, 0.9);
  }
}
function mkbTextLines(ctx, x, y, w, n, gap, col, rand) {
  ctx.strokeStyle = col; ctx.lineWidth = mkbLW(1.1);
  for (let i = 0; i < n; i++) { const ww = w * (i === n - 1 ? 0.55 : 0.8 + rand() * 0.2); ctx.beginPath(); ctx.moveTo(x, y + i * gap); ctx.lineTo(x + ww, y + i * gap); ctx.stroke(); }
}

MK_ART.book = mkbKind(function (ctx, art, rand) {
  const type = art.type || "book";
  const c0 = mkbC(art, 0, { book: "#8a2a3a", notebook: "#2f7a9a", comic: "#e83a3a", vinyl: "#f2b030", cassette: "#2a2a30", stamp: "#3a8ad0", poster: "#2a3a6a", map: "#f2e6c4", scroll: "#efe0b8", letter: "#f4ecd8", postcard: "#f8f4ea", photo: "#ffffff", newspaper: "#f2efe6", sheetmusic: "#f8f4e8", cd: "#c8d0e0" }[type] || "#8a2a3a");
  const c1 = mkbC(art, 1, "#e8c050");
  const paper = "#f6efdc";

  if (type === "book" || type === "notebook") {
    mkbShadow(ctx, 36, 41);
    ctx.save(); ctx.translate(-12, 34);
    const w = 44, h = 66, d = 12;
    // pages (right side and top), the spine (left), the cover
    const side = [mkbP(w, 0, 1), mkbP(w, 0, d - 1), mkbP(w, h - 1, d - 1), mkbP(w, h - 1, 1)];
    mkbPoly(ctx, side); ctx.fillStyle = mkbLin(ctx, side[0][0], 0, side[1][0], 0, [[0, "#e8dcc0"], [1, paper]]); ctx.fill(); mkbLine(ctx, 1);
    ctx.strokeStyle = "rgba(120,100,70,0.35)"; ctx.lineWidth = mkbLW(0.5);
    for (let i = 1; i < 6; i++) { const a = mkbP(w, 1, 1 + i * (d - 2) / 6), b = mkbP(w, h - 2, 1 + i * (d - 2) / 6); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    const back = [mkbP(0, 0, d), mkbP(w, 0, d), mkbP(w, h, d), mkbP(0, h, d)];
    const top = [mkbP(1, h, 1), mkbP(w, h, 1), mkbP(w, h, d), mkbP(1, h, d)];
    mkbPoly(ctx, top); ctx.fillStyle = paper; ctx.fill(); mkbLine(ctx, 1);
    if (type === "notebook") {
      // spiral rings along the top
      const f = [mkbP(0, 0, 0), mkbP(w, 0, 0), mkbP(w, h, 0), mkbP(0, h, 0)];
      mkbPoly(ctx, f); ctx.fillStyle = mkbLin(ctx, f[0][0], f[2][1], f[1][0], f[0][1], [[0, mkbTone(c0, 0.25)], [1, mkbTone(c0, -0.2)]]); ctx.fill(); mkbLine(ctx, 1.3);
      mkRoundRect(ctx, f[0][0] + 8, f[2][1] + 18, w - 16, 14, 2); ctx.fillStyle = "#fbf8f0"; ctx.fill(); mkbLine(ctx, 0.9);
      mkbTextLines(ctx, f[0][0] + 11, f[2][1] + 23, w - 22, 2, 4.5, "rgba(80,90,120,0.6)", rand);
      ctx.strokeStyle = "rgba(0,0,0,0.15)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(f[0][0] + w - 9, f[2][1]); ctx.lineTo(f[0][0] + w - 9, f[0][1]); ctx.stroke();
      ctx.fillStyle = mkbA(mkbTone(c0, -0.5), 0.8); ctx.fillRect(f[0][0] + w - 10.5, f[2][1], 3, h);
      for (let x = 5; x < w - 2; x += 5) { const p = mkbP(x, h, 0); ctx.beginPath(); ctx.ellipse(p[0] + 1.5, p[1] - 1, 1.8, 3.6, 0.3, 0, Math.PI * 2); ctx.strokeStyle = "#8a9098"; ctx.lineWidth = 1.4; ctx.stroke(); }
    } else {
      const f = [mkbP(0, 0, 0), mkbP(w, 0, 0), mkbP(w, h, 0), mkbP(0, h, 0)];
      mkbPoly(ctx, f); ctx.fillStyle = mkbLin(ctx, f[0][0], f[2][1], f[1][0], f[0][1], [[0, mkbTone(c0, 0.2)], [1, mkbTone(c0, -0.25)]]); ctx.fill(); mkbLine(ctx, 1.4);
      // the spine hinge, gold frame, a title plate and an emblem
      ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(f[0][0] + 4, f[2][1], 1.6, h);
      ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.fillRect(f[0][0] + 5.6, f[2][1], 1, h);
      mkRoundRect(ctx, f[0][0] + 10, f[2][1] + 6, w - 15, h - 12, 2); ctx.strokeStyle = c1; ctx.lineWidth = 1.2; ctx.stroke();
      mkRoundRect(ctx, f[0][0] + 13, f[2][1] + 14, w - 21, 10, 1.5); ctx.fillStyle = c1; ctx.fill();
      ctx.strokeStyle = mkbTone(c1, -0.5); ctx.lineWidth = mkbLW(0.9); ctx.beginPath(); ctx.moveTo(f[0][0] + 16, f[2][1] + 19); ctx.lineTo(f[0][0] + w - 11, f[2][1] + 19); ctx.stroke();
      mkbStar(ctx, f[0][0] + 7 + w / 2, f[2][1] + 42, 7, 3.2, 6, 0); ctx.fillStyle = c1; ctx.fill();
      mkbShine(ctx, f[0][0] + 14, f[2][1] + 34, 2, 16, 0, 0.18);
    }
    ctx.restore();
    return;
  }

  if (type === "stack") {
    mkbShadow(ctx, 42, 40);
    const books = [[-38, 26, 70, 12, c0], [-32, 13, 62, 11, mkbC(art, 1, "#2f6a9a")], [-36, 2, 66, 9, mkbC(art, 2, "#3f8a4a")], [-28, -9, 54, 10, "#c88a2a"]];
    for (const [x, y, w, h, col] of books) {
      const d = 22;
      const top = [[x, y - h], [x + w, y - h], [x + w + d * 0.5, y - h - d * 0.35], [x + d * 0.5, y - h - d * 0.35]];
      const side = [[x + w, y], [x + w + d * 0.5, y - d * 0.35], [x + w + d * 0.5, y - h - d * 0.35], [x + w, y - h]];
      mkbPoly(ctx, side); ctx.fillStyle = paper; ctx.fill(); mkbLine(ctx, 1);
      ctx.strokeStyle = "rgba(120,100,70,0.35)"; ctx.lineWidth = mkbLW(0.5); for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + w, y - i * h / 4); ctx.lineTo(x + w + d * 0.5, y - i * h / 4 - d * 0.35); ctx.stroke(); }
      mkbPoly(ctx, top); ctx.fillStyle = mkbTone(col, 0.12); ctx.fill(); mkbLine(ctx, 1);
      mkRoundRect(ctx, x, y - h, w, h, 1.5); ctx.fillStyle = mkbLin(ctx, 0, y - h, 0, y, [[0, mkbTone(col, 0.25)], [0.5, col], [1, mkbTone(col, -0.3)]]); ctx.fill(); mkbLine(ctx, 1.2);
      ctx.fillStyle = c1 === col ? "#ffffff" : "#e8c050"; ctx.fillRect(x + 6, y - h + 1.2, 2, h - 2.4); ctx.fillRect(x + w - 8, y - h + 1.2, 2, h - 2.4);
      mkRoundRect(ctx, x + w * 0.3, y - h * 0.68, w * 0.4, h * 0.36, 1); ctx.fillStyle = "rgba(255,240,200,0.75)"; ctx.fill();
    }
    return;
  }

  if (type === "map") {
    mkbShadow(ctx, 44, 38);
    // three folded panels, zig-zag
    const panels = [[-42, -28, -14, -32, -14, 30, -42, 34], [-14, -32, 14, -28, 14, 34, -14, 30], [14, -28, 42, -32, 42, 30, 14, 34]];
    panels.forEach((p, i) => {
      const path = () => mkbPoly(ctx, [[p[0], p[1]], [p[2], p[3]], [p[4], p[5]], [p[6], p[7]]]);
      path(); ctx.fillStyle = c0; ctx.fill();
      ctx.save(); path(); ctx.clip();
      // sea and land
      ctx.fillStyle = "#9cc8e0"; ctx.fillRect(-44, -34, 90, 70);
      ctx.fillStyle = "#e8d8a8"; ctx.beginPath(); ctx.moveTo(-44, -10); ctx.bezierCurveTo(-20, -30, 0, 0, 20, -20); ctx.bezierCurveTo(30, -28, 40, -10, 46, -14); ctx.lineTo(46, 36); ctx.lineTo(-44, 36); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#a8c880"; mkEllipse(ctx, -20, 14, 14, 8); ctx.fill(); mkEllipse(ctx, 22, 10, 12, 10); ctx.fill();
      ctx.fillStyle = "#c8a070"; mkbPoly(ctx, [[18, 6], [22, -2], [26, 6]]); ctx.fill(); mkbPoly(ctx, [[24, 8], [28, 0], [32, 8]]); ctx.fill();
      ctx.fillStyle = i === 1 ? "rgba(255,255,255,0.12)" : "rgba(40,30,20,0.12)"; ctx.fillRect(-44, -34, 90, 70);
      ctx.restore();
      path(); mkbLine(ctx, 1.1);
    });
    // the dotted route and the X
    ctx.save(); ctx.setLineDash([2.5, 2]); ctx.strokeStyle = "#c8302a"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-34, 24); ctx.bezierCurveTo(-14, 0, 4, 30, 26, 14); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = "#c8302a"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(22, 10); ctx.lineTo(30, 18); ctx.moveTo(30, 10); ctx.lineTo(22, 18); ctx.stroke();
    mkbStar(ctx, -32, -18, 6, 1.6, 4, -Math.PI / 2); ctx.fillStyle = "#3a3a4a"; ctx.fill();
    return;
  }

  if (type === "scroll") {
    // a scroll on two wooden rollers, open in the middle with columns of writing
    mkbShadow(ctx, 44, 38);
    const parch = c0;
    mkRoundRect(ctx, -30, -26, 60, 52, 1); ctx.fillStyle = mkbLin(ctx, -30, -26, 30, 26, [[0, mkbTone(parch, 0.2)], [1, mkbTone(parch, -0.12)]]); ctx.fill(); mkbLine(ctx, 1.1);
    ctx.fillStyle = "rgba(40,25,10,0.7)";
    for (const cx of [-15, 8]) for (let i = 0; i < 8; i++) { const yy = -19 + i * 5.2; for (let x = cx - 11; x < cx + 11;) { const ww = 1.6 + rand() * 3; ctx.fillRect(x, yy, ww, 1.8); x += ww + 1 + rand() * 1.2; } }
    for (const k of [-1, 1]) {
      const x = k * 34;
      // rolled parchment
      mkRoundRect(ctx, x - 6, -28, 12, 56, 5); ctx.fillStyle = mkbCyl(ctx, x - 6, x + 6, parch); ctx.fill(); mkbLine(ctx, 1.1);
      // the wooden rod with handles
      ctx.fillStyle = mkbCyl(ctx, x - 2, x + 2, "#8a5530"); ctx.fillRect(x - 2, -42, 4, 84);
      for (const y of [-31, 31]) { mkEllipse(ctx, x, y, 8, 2.6); ctx.fillStyle = mkbTone("#8a5530", y < 0 ? 0.1 : -0.1); ctx.fill(); mkbLine(ctx, 0.9); }
      for (const y of [-42, 40]) { ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, x, y, 3.4, "#c89040"); ctx.fill(); mkbLine(ctx, 0.8); }
    }
    return;
  }

  if (type === "newspaper") {
    mkbShadow(ctx, 40, 38);
    ctx.save(); mkbSheet(ctx, 0, 0, 70, 78, -0.08, c0, true);
    mkbText(ctx, art.text || "NEWS", 0, -30, 13, "#1e1e22", "bold");
    ctx.fillStyle = "#1e1e22"; ctx.fillRect(-31, -22, 62, 1.2); ctx.fillRect(-31, -20, 62, 0.5);
    ctx.fillStyle = "#3a3a40"; ctx.fillRect(-30, -16, 60, 4);
    ctx.fillStyle = mkbLin(ctx, 0, -9, 0, 12, [[0, "#9ab4c8"], [1, "#5a7890"]]); ctx.fillRect(-30, -9, 32, 22);
    ctx.fillStyle = "#e8e0c8"; ctx.beginPath(); ctx.arc(-20, -1, 4, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(-26, 4, 12, 9);
    mkbTextLines(ctx, 6, -8, 24, 6, 3.6, "rgba(40,40,46,0.55)", rand);
    mkbTextLines(ctx, -30, 18, 28, 5, 3.6, "rgba(40,40,46,0.55)", rand);
    mkbTextLines(ctx, 2, 18, 28, 5, 3.6, "rgba(40,40,46,0.55)", rand);
    ctx.restore();
    return;
  }

  if (type === "postcard" || type === "photo") {
    mkbShadow(ctx, 40, 38);
    ctx.save();
    const pol = type === "photo";
    mkbSheet(ctx, 0, 0, pol ? 64 : 80, pol ? 74 : 56, pol ? 0.07 : -0.06, c0, false);
    const iw = pol ? 54 : 70, ih = pol ? 52 : 46, iy = pol ? -6 : 0;
    ctx.save(); ctx.beginPath(); ctx.rect(-iw / 2, iy - ih / 2, iw, ih); ctx.clip();
    if (pol) {
      // a sunset at the beach
      ctx.fillStyle = mkbLin(ctx, 0, iy - ih / 2, 0, iy + ih / 2, [[0, "#f6a060"], [0.5, "#fcd890"], [0.55, "#3a8ab8"], [1, "#2a6a98"]]); ctx.fillRect(-iw / 2, iy - ih / 2, iw, ih);
      ctx.beginPath(); ctx.arc(0, iy + 1, 9, Math.PI, 0); ctx.fillStyle = "#fff0b0"; ctx.fill();
      ctx.fillStyle = "#e8d098"; ctx.beginPath(); ctx.moveTo(-iw / 2, iy + ih / 2); ctx.quadraticCurveTo(0, iy + 12, iw / 2, iy + ih / 2 - 4); ctx.lineTo(iw / 2, iy + ih / 2); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = mkbLW(0.8); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-8 + i * 2, iy + 5 + i * 3); ctx.lineTo(8 - i * 2, iy + 5 + i * 3); ctx.stroke(); }
    } else {
      // Jerusalem: blue sky, the stone wall, a golden dome
      ctx.fillStyle = mkbLin(ctx, 0, -23, 0, 23, [[0, "#4a9ad8"], [1, "#bfe0f2"]]); ctx.fillRect(-40, -30, 80, 60);
      ctx.fillStyle = "#e8d2a0"; ctx.fillRect(-36, 4, 72, 20);
      ctx.fillStyle = "#d8bc84"; for (let x = -36; x < 36; x += 8) ctx.fillRect(x, 0, 5, 5);
      ctx.strokeStyle = "rgba(150,120,70,0.5)"; ctx.lineWidth = mkbLW(0.5); for (let y = 8; y < 24; y += 4) { ctx.beginPath(); ctx.moveTo(-36, y); ctx.lineTo(36, y); ctx.stroke(); }
      ctx.fillStyle = "#3a8ab0"; ctx.fillRect(-10, -6, 20, 10);
      ctx.beginPath(); ctx.arc(0, -6, 9, Math.PI, 0); ctx.fillStyle = mkbLin(ctx, -9, -15, 9, -6, [[0, "#fff2a0"], [0.4, "#f2c440"], [1, "#b8861a"]]); ctx.fill();
      ctx.fillStyle = "#4a8a3a"; mkEllipse(ctx, -26, 2, 5, 8); ctx.fill(); mkEllipse(ctx, 27, 3, 4, 7); ctx.fill();
    }
    ctx.restore();
    if (pol) { ctx.save(); ctx.rotate(-0.25); ctx.fillStyle = "rgba(240,230,190,0.75)"; ctx.fillRect(-8, -42, 16, 7); ctx.restore(); mkbTextLines(ctx, -16, 27, 30, 1, 4, "rgba(60,60,140,0.6)", rand); }
    else { mkRoundRect(ctx, 22, -20, 12, 14, 1); ctx.fillStyle = "#c8403a"; ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1; ctx.stroke(); }
    ctx.restore();
    return;
  }

  if (type === "stamp") {
    mkbShadow(ctx, 36, 38);
    const one = (x, y, r, col, sym) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(r);
      // perforated edge
      ctx.beginPath(); ctx.rect(-20, -24, 40, 48);
      ctx.fillStyle = "#fbf8f0"; ctx.fill();
      ctx.fillStyle = "rgba(244,236,220,1)";
      for (let i = -20; i <= 20; i += 4) for (const yy of [-24, 24]) { ctx.beginPath(); ctx.arc(i, yy, 1.5, 0, Math.PI * 2); ctx.fill(); }
      for (let i = -24; i <= 24; i += 4) for (const xx of [-20, 20]) { ctx.beginPath(); ctx.arc(xx, i, 1.5, 0, Math.PI * 2); ctx.fill(); }
      ctx.strokeStyle = "rgba(40,30,20,0.25)"; ctx.lineWidth = mkbLW(0.6); ctx.strokeRect(-20, -24, 40, 48);
      ctx.fillStyle = mkbLin(ctx, 0, -20, 0, 20, [[0, mkbTone(col, 0.3)], [1, col]]); ctx.fillRect(-16, -20, 32, 40);
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      if (sym) { ctx.beginPath(); ctx.moveTo(-10, 0); ctx.quadraticCurveTo(-4, -10, 0, -1); ctx.quadraticCurveTo(4, -10, 10, -4); ctx.quadraticCurveTo(4, -2, 1, 6); ctx.quadraticCurveTo(-3, -1, -10, 0); ctx.fill(); }
      else mkbRosette(ctx, 0, -2, 7, 6, "#ffffff", "#ffe8a0", "#f2b030", null);
      mkbText(ctx, sym ? "2" : "5", -9, 14, 8, "#ffffff", "bold");
      ctx.restore();
    };
    one(-12, -4, -0.12, mkbC(art, 1, "#3a9a5a"), false);
    one(12, 6, 0.1, c0, true);
    return;
  }

  if (type === "letter") {
    mkbShadow(ctx, 42, 34);
    ctx.save(); ctx.rotate(-0.06);
    mkRoundRect(ctx, -42, -26, 84, 54, 2); ctx.fillStyle = mkbLin(ctx, -42, -26, 42, 28, [[0, mkbTone(c0, 0.3)], [1, mkbTone(c0, -0.1)]]); ctx.fill(); mkbLine(ctx, 1.2);
    ctx.strokeStyle = mkbA(mkbTone(c0, -0.45), 0.6); ctx.lineWidth = mkbLW(1); ctx.beginPath(); ctx.moveTo(-42, 28); ctx.lineTo(-6, 2); ctx.moveTo(42, 28); ctx.lineTo(6, 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-42, -26); ctx.lineTo(0, 6); ctx.lineTo(42, -26); ctx.closePath(); ctx.fillStyle = mkbLin(ctx, 0, -26, 0, 6, [[0, mkbTone(c0, 0.15)], [1, mkbTone(c0, -0.12)]]); ctx.fill(); mkbLine(ctx, 1.1);
    // a wax seal
    const sc = mkbC(art, 1, "#b8202a");
    ctx.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = 9 + (i % 2) * 1.2; ctx.lineTo(Math.cos(a) * r, 6 + Math.sin(a) * r); } ctx.closePath();
    ctx.fillStyle = mkbBall(ctx, 0, 6, 10, sc); ctx.fill(); mkbLine(ctx, 1);
    ctx.beginPath(); ctx.arc(0, 6, 5.6, 0, Math.PI * 2); ctx.strokeStyle = mkbA(mkbTone(sc, -0.4), 0.8); ctx.lineWidth = 1.2; ctx.stroke();
    mkbHeart(ctx, 0, 5.5, 3); ctx.fillStyle = mkbTone(sc, -0.35); ctx.fill();
    mkRoundRect(ctx, 26, -22, 11, 13, 1); ctx.fillStyle = "#3a7ac8"; ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.restore();
    return;
  }

  if (type === "poster" || type === "comic" || type === "sheetmusic") {
    mkbShadow(ctx, 36, 41);
    ctx.save();
    const w = type === "comic" ? 60 : 64, h = 80;
    mkbSheet(ctx, 0, -1, w, h, type === "comic" ? -0.06 : 0.05, type === "sheetmusic" ? c0 : "#f8f4ea", type !== "comic");
    if (type === "poster") {
      ctx.save(); ctx.beginPath(); ctx.rect(-w / 2 + 4, -h / 2 + 4, w - 8, h - 8); ctx.clip();
      ctx.fillStyle = mkbLin(ctx, 0, -36, 0, 36, [[0, c0], [1, mkbTone(c0, 0.35)]]); ctx.fillRect(-30, -40, 60, 80);
      ctx.beginPath(); ctx.arc(0, -6, 16, 0, Math.PI * 2); ctx.fillStyle = c1; ctx.fill();
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 19, -6 + Math.sin(a) * 19); ctx.lineTo(Math.cos(a) * 24, -6 + Math.sin(a) * 24); ctx.strokeStyle = c1; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.fillStyle = mkbTone(c0, -0.3); ctx.beginPath(); ctx.moveTo(-30, 18); ctx.quadraticCurveTo(-10, 6, 6, 16); ctx.quadraticCurveTo(18, 8, 30, 14); ctx.lineTo(30, 40); ctx.lineTo(-30, 40); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.fillRect(-20, 24, 40, 4); ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.fillRect(-14, 31, 28, 2.4);
      ctx.restore();
      for (const p of [[-w / 2 + 3, -h / 2 + 3], [w / 2 - 3, -h / 2 + 3]]) { ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(p[0] < 0 ? -0.7 : 0.7); ctx.fillStyle = "rgba(240,230,190,0.85)"; ctx.fillRect(-6, -2.5, 12, 5); ctx.restore(); }
    } else if (type === "comic") {
      ctx.fillStyle = c0; ctx.fillRect(-w / 2 + 3, -h / 2 + 3, w - 6, 15);
      mkbText(ctx, art.text || "WOW!", 0, -h / 2 + 11, 10, "#ffffff", "bold");
      const panels = [[-27, -20, 26, 26, "#8ad0f0"], [2, -20, 25, 26, "#f6d060"], [-27, 9, 54, 28, "#f2a0b0"]];
      for (const [x, y, ww, hh, col] of panels) { ctx.fillStyle = col; ctx.fillRect(x, y, ww, hh); ctx.strokeStyle = "#1e1e22"; ctx.lineWidth = 1.2; ctx.strokeRect(x, y, ww, hh); }
      mkbStar(ctx, -14, -7, 10, 5, 9); ctx.fillStyle = "#ffe040"; ctx.fill(); ctx.strokeStyle = "#c8302a"; ctx.lineWidth = 1; ctx.stroke();
      mkbText(ctx, "POW", -14, -7, 5.5, "#c8302a", "bold");
      ctx.beginPath(); ctx.arc(14, -8, 6, 0, Math.PI * 2); ctx.fillStyle = "#f2c8a0"; ctx.fill(); ctx.strokeStyle = "#1e1e22"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "#1e1e22"; ctx.beginPath(); ctx.arc(12, -9, 0.9, 0, Math.PI * 2); ctx.arc(16, -9, 0.9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff"; mkEllipse(ctx, 0, 19, 18, 6); ctx.fill(); ctx.strokeStyle = "#1e1e22"; ctx.stroke(); mkbTextLines(ctx, -11, 18, 22, 2, 3, "rgba(30,30,30,0.6)", rand);
    } else {
      // sheet music: staves and notes
      ctx.strokeStyle = "rgba(40,40,46,0.6)"; ctx.lineWidth = mkbLW(0.6);
      for (let s = 0; s < 4; s++) for (let l = 0; l < 5; l++) { const y = -30 + s * 17 + l * 2.2; ctx.beginPath(); ctx.moveTo(-26, y); ctx.lineTo(26, y); ctx.stroke(); }
      ctx.fillStyle = "#1e1e22"; ctx.strokeStyle = "#1e1e22"; ctx.lineWidth = mkbLW(0.9);
      for (let s = 0; s < 4; s++) for (let i = 0; i < 6; i++) {
        const x = -16 + i * 7.5, y = -30 + s * 17 + Math.floor(rand() * 5) * 1.1;
        mkEllipse(ctx, x, y + 1, 1.7, 1.2, -0.4); ctx.fill();
        ctx.beginPath(); ctx.moveTo(x + 1.5, y + 1); ctx.lineTo(x + 1.5, y - 6); ctx.stroke();
      }
      for (let s = 0; s < 4; s++) { const y = -30 + s * 17; ctx.beginPath(); ctx.moveTo(-22, y + 10); ctx.bezierCurveTo(-26, y + 4, -19, y - 1, -21.5, y + 5); ctx.bezierCurveTo(-24, y + 9, -18, y + 9, -20, y + 3); ctx.lineTo(-21, y - 3); ctx.stroke(); }
    }
    ctx.restore();
    return;
  }

  if (type === "vinyl") {
    mkbShadow(ctx, 42, 40);
    // the record sliding out of its sleeve
    const rx = 12, R = 32;
    ctx.beginPath(); ctx.arc(rx, -2, R, 0, Math.PI * 2); ctx.fillStyle = "#16161a"; ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.08)"; ctx.lineWidth = mkbLW(0.5); for (let r = 13; r < R - 1; r += 1.6) { ctx.beginPath(); ctx.arc(rx, -2, r, 0, Math.PI * 2); ctx.stroke(); }
    ctx.fillStyle = "rgba(255,255,255,0.16)"; ctx.beginPath(); ctx.moveTo(rx, -2); ctx.arc(rx, -2, R, -1.1, -0.7); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(rx, -2); ctx.arc(rx, -2, R, 2.0, 2.4); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(rx, -2, 11, 0, Math.PI * 2); ctx.fillStyle = mkbC(art, 1, "#d8403a"); ctx.fill(); ctx.beginPath(); ctx.arc(rx, -2, 1.6, 0, Math.PI * 2); ctx.fillStyle = "#eee"; ctx.fill();
    mkRoundRect(ctx, -44, -36, 64, 66, 2); ctx.fillStyle = mkbLin(ctx, -44, -36, 20, 30, [[0, mkbTone(c0, 0.2)], [1, mkbTone(c0, -0.2)]]); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.save(); mkRoundRect(ctx, -44, -36, 64, 66, 2); ctx.clip();
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-12, -3, 26 - i * 5, 0, Math.PI * 2); ctx.fillStyle = i % 2 ? mkbTone(c0, 0.35) : mkbC(art, 2, "#e8503a"); ctx.fill(); }
    ctx.restore();
    mkbText(ctx, art.text || "LP", -12, -3, 9, "#ffffff", "bold");
    return;
  }

  if (type === "cassette") {
    mkbShadow(ctx, 42, 32);
    ctx.save(); ctx.rotate(-0.08);
    mkRoundRect(ctx, -42, -26, 84, 54, 4); ctx.fillStyle = mkbLin(ctx, 0, -26, 0, 28, [[0, mkbTone(c0, 0.25)], [1, mkbTone(c0, -0.2)]]); ctx.fill(); mkbLine(ctx, 1.3);
    mkRoundRect(ctx, -34, -20, 68, 30, 2); ctx.fillStyle = mkbC(art, 1, "#f2e6c4"); ctx.fill();
    ctx.fillStyle = mkbC(art, 2, "#e8503a"); ctx.fillRect(-34, -20, 68, 6);
    mkbTextLines(ctx, -28, -9, 30, 1, 4, "rgba(40,40,120,0.6)", rand);
    mkRoundRect(ctx, -20, -4, 40, 12, 5); ctx.fillStyle = "#3a3a40"; ctx.fill();
    for (const x of [-12, 12]) { ctx.beginPath(); ctx.arc(x, 2, 5, 0, Math.PI * 2); ctx.fillStyle = "#f4f4f4"; ctx.fill(); ctx.fillStyle = "#3a3a40"; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ctx.fillRect(x + Math.cos(a) * 3 - 0.6, 2 + Math.sin(a) * 3 - 0.6, 1.2, 1.2); } }
    ctx.fillStyle = "#6a4a2a"; ctx.fillRect(-7, -2, 14, 8);
    ctx.beginPath(); ctx.moveTo(-24, 28); ctx.lineTo(-18, 16); ctx.lineTo(18, 16); ctx.lineTo(24, 28); ctx.fillStyle = mkbTone(c0, -0.15); ctx.fill(); mkbLine(ctx, 1);
    for (const p of [[-37, -21], [37, -21], [-37, 23], [37, 23]]) { ctx.beginPath(); ctx.arc(p[0], p[1], 1.4, 0, Math.PI * 2); ctx.fillStyle = "#9aa0a8"; ctx.fill(); }
    ctx.restore();
    return;
  }

  if (type === "cd") {
    mkbShadow(ctx, 40, 38);
    // the jewel case behind, the shiny disc in front
    ctx.save(); ctx.rotate(-0.1); mkRoundRect(ctx, -40, -34, 58, 56, 2); ctx.fillStyle = "rgba(210,225,240,0.55)"; ctx.fill(); mkbLine(ctx, 1.1);
    mkRoundRect(ctx, -36, -30, 50, 48, 1); ctx.fillStyle = mkbC(art, 1, "#3a6ab0"); ctx.fill();
    mkbText(ctx, art.text || "CD", -11, -6, 10, "#ffffff", "bold"); ctx.restore();
    const x = 10, y = 8, R = 30;
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.arc(x, y, 4, 0, Math.PI * 2, true);
    const g = ctx.createConicGradient ? ctx.createConicGradient(0.6, x, y) : null;
    if (g) { ["#e8eef8", "#ff9ad0", "#ffe58a", "#9cf2c0", "#8ac8ff", "#d8a8ff", "#e8eef8", "#c8d4e4", "#ffb0d8", "#a8f0ff", "#e8eef8"].forEach((c, i, a) => g.addColorStop(i / (a.length - 1), c)); ctx.fillStyle = g; }
    else ctx.fillStyle = mkbLin(ctx, x - R, y - R, x + R, y + R, [[0, "#e8eef8"], [0.3, "#ff9ad0"], [0.5, "#9cf2c0"], [0.7, "#8ac8ff"], [1, "#e8eef8"]]);
    ctx.fill("evenodd"); mkbLine(ctx, 1.1);
    ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.arc(x, y, 4, 0, Math.PI * 2, true); ctx.fillStyle = "rgba(230,236,244,0.85)"; ctx.fill("evenodd");
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.strokeStyle = "rgba(0,0,0,0.3)"; ctx.lineWidth = mkbLW(0.8); ctx.stroke();
    mkbSparkle(ctx, x - 14, y - 14, 5);
    return;
  }

  // unknown → a book
  MK_ART.book.raw(ctx, Object.assign({}, art, { type: "book" }), rand);
});

// ---------- Toys and games ----------
// type: ball|doll|teddy|car|dreidel|top|kite|yoyo|puzzle|blocks|marbles|robot|pinata|alebrije|luchamask|duck|plane|train|boat|
// balloon|jumprope|cards|dice|board|matkot · c

function mkbDie(ctx, x, y, s, n, rot, col, dot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  // a little 3D cube: top and side faces
  mkbPoly(ctx, [[-s / 2, -s / 2], [-s / 2 + s * 0.3, -s / 2 - s * 0.25], [s / 2 + s * 0.3, -s / 2 - s * 0.25], [s / 2, -s / 2]]); ctx.fillStyle = mkbTone(col, 0.1); ctx.fill(); mkbLine(ctx, 1);
  mkbPoly(ctx, [[s / 2, -s / 2], [s / 2 + s * 0.3, -s / 2 - s * 0.25], [s / 2 + s * 0.3, s / 2 - s * 0.25], [s / 2, s / 2]]); ctx.fillStyle = mkbTone(col, -0.25); ctx.fill(); mkbLine(ctx, 1);
  mkRoundRect(ctx, -s / 2, -s / 2, s, s, s * 0.14); ctx.fillStyle = mkbLin(ctx, -s / 2, -s / 2, s / 2, s / 2, [[0, mkbTone(col, 0.2)], [1, mkbTone(col, -0.08)]]); ctx.fill(); mkbLine(ctx, 1.1);
  const q = s * 0.26, P = { 1: [[0, 0]], 2: [[-q, -q], [q, q]], 3: [[-q, -q], [0, 0], [q, q]], 4: [[-q, -q], [q, -q], [-q, q], [q, q]], 5: [[-q, -q], [q, -q], [0, 0], [-q, q], [q, q]], 6: [[-q, -q], [q, -q], [-q, 0], [q, 0], [-q, q], [q, q]] }[n] || [[0, 0]];
  ctx.fillStyle = dot || "#1e1e22"; for (const d of P) { ctx.beginPath(); ctx.arc(d[0], d[1], s * 0.085, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.fillRect(-s / 2 + s * 0.3, -s / 2 - s * 0.16, s * 0.4, s * 0.05);
  ctx.restore();
}

MK_ART.toy = mkbKind(function (ctx, art, rand) {
  const type = art.type || "ball";
  const c0 = mkbC(art, 0, { doll: "#e85a7a", teddy: "#b8804a", car: "#d83a3a", dreidel: "#3a6fc8", top: "#e8503a", kite: "#e84a5a", yoyo: "#3a8ad8", robot: "#a8b4c4", pinata: "#e8408a", alebrije: "#3a9ad8", luchamask: "#d83a3a", duck: "#ffd23a", plane: "#e8503a", train: "#3a6ab0", boat: "#d83a3a", balloon: "#e83a5a", jumprope: "#e8603a", cards: "#c8203a", dice: "#fbf8f0", board: "#6a3a1a", matkot: "#c88a4a", blocks: "#e8503a", puzzle: "#3a9ad0", marbles: "#3a8ad8" }[type] || "#e8503a");
  const c1 = mkbC(art, 1, "#f2c030"), c2 = mkbC(art, 2, "#3a8ad8");
  const ball = (x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, x, y, r, col); ctx.fill(); mkbLine(ctx, 1.2); };

  if (type === "ball") {
    mkbShadow(ctx, 32, 40);
    const R = 34;
    ctx.save(); ctx.beginPath(); ctx.arc(0, 2, R, 0, Math.PI * 2); ctx.clip();
    const cols = [c0, "#ffffff", c1, "#ffffff", c2, "#ffffff"];
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-8, -14); ctx.arc(-8, -14, 80, i * Math.PI / 3 + 0.3, (i + 1) * Math.PI / 3 + 0.3); ctx.closePath(); ctx.fillStyle = cols[i]; ctx.fill(); }
    const g = ctx.createRadialGradient(-12, -12, 2, 0, 2, R * 1.1); g.addColorStop(0, "rgba(255,255,255,0.45)"); g.addColorStop(0.5, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(0,0,0,0.35)");
    ctx.fillStyle = g; ctx.fillRect(-R, -R, R * 2, R * 2 + 4);
    ctx.restore();
    ctx.beginPath(); ctx.arc(-8, -14, 4.5, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 2, R, 0, Math.PI * 2); mkbLine(ctx, 1.5);
    mkbShine(ctx, -16, -16, 8, 4, -0.7, 0.6);
    return;
  }

  if (type === "marbles") {
    mkbShadow(ctx, 40, 36);
    const m = [[-22, 18, 12, c0], [4, 20, 13, c1], [26, 16, 11, c2], [-10, -2, 12, "#3ab06a"], [14, -2, 11, "#c84ad8"]];
    for (const [x, y, r, col] of m) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = mkbA("#e8f4ff", 0.55); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
      ctx.translate(x, y); ctx.rotate(x * 0.1);
      for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(r * 0.4, -r * 0.3, r * 0.6, r * 0.3, r, 0); ctx.bezierCurveTo(r * 0.6, r * 0.1, r * 0.3, -r * 0.5, 0, 0); ctx.fillStyle = col; ctx.fill(); }
      ctx.restore();
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r); g.addColorStop(0, "rgba(255,255,255,0.4)"); g.addColorStop(0.7, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(20,40,70,0.4)"); ctx.fillStyle = g; ctx.fill(); mkbLine(ctx, 1);
      mkbShine(ctx, x - r * 0.35, y - r * 0.4, r * 0.3, r * 0.17, -0.7, 0.85);
    }
    return;
  }

  if (type === "doll") {
    mkbShadow(ctx, 26, 44);
    const skin = "#f2c8a0", hair = mkbC(art, 2, "#8a4a20");
    // legs and shoes
    for (const k of [-1, 1]) { ctx.fillStyle = "#ffffff"; mkRoundRect(ctx, k * 6 - 3, 20, 6, 18, 3); ctx.fill(); mkbLine(ctx, 1); mkEllipse(ctx, k * 6, 39, 5, 3); ctx.fillStyle = "#3a2a2a"; ctx.fill(); }
    // braids
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 14, -26); ctx.quadraticCurveTo(k * 22, -8, k * 18, 4); ctx.strokeStyle = mkbTone(hair, -0.3); ctx.lineWidth = 6.4; ctx.stroke(); ctx.strokeStyle = hair; ctx.lineWidth = 5; ctx.stroke(); mkEllipse(ctx, k * 18, 5, 3, 2); ctx.fillStyle = c1; ctx.fill(); }
    // dress
    const dress = () => { ctx.beginPath(); ctx.moveTo(-9, -12); ctx.lineTo(9, -12); ctx.lineTo(20, 24); ctx.quadraticCurveTo(0, 28, -20, 24); ctx.closePath(); };
    mkbCloth(ctx, dress, "dots", { main: c0, pat: "#ffffff", acc: "#ffffff" }, rand, [-22, -14, 44, 42], [[-4, -8, -8, 22, 0], [4, -8, 8, 22, 0]], 0.8);
    // arms
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 8, -9); ctx.quadraticCurveTo(k * 18, 0, k * 20, 10); ctx.strokeStyle = "rgba(40,20,10,0.45)"; ctx.lineWidth = 6.2; ctx.stroke(); ctx.strokeStyle = skin; ctx.lineWidth = 4.8; ctx.stroke(); }
    // head
    ball(0, -26, 15, skin);
    ctx.beginPath(); ctx.arc(0, -28, 15.5, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(6, -34, 0, -32); ctx.quadraticCurveTo(-8, -36, -15.5, -28); ctx.fillStyle = mkbLin(ctx, 0, -44, 0, -28, [[0, mkbTone(hair, 0.2)], [1, hair]]); ctx.fill(); mkbLine(ctx, 1);
    ctx.fillStyle = "#2a1a14"; ctx.beginPath(); ctx.arc(-5, -25, 1.8, 0, Math.PI * 2); ctx.arc(5, -25, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.beginPath(); ctx.arc(-4.4, -25.7, 0.6, 0, Math.PI * 2); ctx.arc(5.6, -25.7, 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(240,110,110,0.45)"; mkEllipse(ctx, -9, -20, 3, 2); ctx.fill(); mkEllipse(ctx, 9, -20, 3, 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -21, 3.4, 0.3, Math.PI - 0.3); ctx.strokeStyle = "#a83a3a"; ctx.lineWidth = 1.2; ctx.stroke();
    return;
  }

  if (type === "teddy") {
    mkbShadow(ctx, 34, 42);
    const fur = c0, light = mkbTone(c0, 0.35);
    const part = (x, y, rx, ry, col) => { mkEllipse(ctx, x, y, rx, ry); ctx.fillStyle = mkbBall(ctx, x, y, Math.max(rx, ry), col); ctx.fill(); mkbLine(ctx, 1.3); };
    part(-16, 30, 11, 9, fur); part(16, 30, 11, 9, fur);
    part(-16, 32, 6, 5, light); part(16, 32, 6, 5, light);
    part(0, 14, 22, 22, fur); part(0, 18, 12, 13, light);
    part(-22, 8, 7, 12, fur); part(22, 8, 7, 12, fur);
    part(-17, -34, 8, 8, fur); part(17, -34, 8, 8, fur); part(-17, -34, 4, 4, light); part(17, -34, 4, 4, light);
    part(0, -18, 20, 18, fur);
    part(0, -11, 9, 7, light);
    ctx.fillStyle = "#2a1a10"; mkEllipse(ctx, 0, -14, 3.4, 2.4); ctx.fill();
    ctx.beginPath(); ctx.arc(-7, -22, 2.4, 0, Math.PI * 2); ctx.arc(7, -22, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(-6.3, -22.8, 0.8, 0, Math.PI * 2); ctx.arc(7.7, -22.8, 0.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -11.5); ctx.lineTo(0, -8); ctx.moveTo(-3, -6.5); ctx.quadraticCurveTo(0, -5, 3, -6.5); ctx.strokeStyle = "#2a1a10"; ctx.lineWidth = 1.1; ctx.stroke();
    // a bow
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -1); ctx.lineTo(k * 9, -5); ctx.lineTo(k * 9, 3); ctx.closePath(); ctx.fillStyle = c1 === "#f2c030" ? "#d83a4a" : c1; ctx.fill(); mkbLine(ctx, 1); }
    ctx.beginPath(); ctx.arc(0, -1, 2.4, 0, Math.PI * 2); ctx.fillStyle = mkbTone(c1 === "#f2c030" ? "#d83a4a" : c1, -0.2); ctx.fill();
    return;
  }

  if (type === "car" || type === "train") {
    mkbShadow(ctx, 44, 30);
    if (type === "car") {
      const body = () => { ctx.beginPath(); ctx.moveTo(-44, 16); ctx.lineTo(-44, 2); ctx.quadraticCurveTo(-42, -6, -30, -6); ctx.lineTo(-20, -6); ctx.quadraticCurveTo(-12, -24, 4, -24); ctx.lineTo(14, -24); ctx.quadraticCurveTo(24, -22, 30, -6); ctx.quadraticCurveTo(44, -4, 44, 6); ctx.lineTo(44, 16); ctx.closePath(); };
      body(); ctx.fillStyle = mkbVert(ctx, -24, 16, c0); ctx.fill(); mkbLine(ctx, 1.4);
      for (const w of [[-14, -20, -2, -20, -2, -7, -18, -7], [2, -20, 14, -20, 24, -7, 2, -7]]) { mkbPoly(ctx, [[w[0], w[1]], [w[2], w[3]], [w[4], w[5]], [w[6], w[7]]]); ctx.fillStyle = mkbLin(ctx, 0, -20, 0, -7, [[0, "#d8f0ff"], [1, "#7ab0d8"]]); ctx.fill(); mkbLine(ctx, 1); }
      ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(-40, -2, 78, 2);
      ctx.beginPath(); ctx.arc(40, 2, 2.6, 0, Math.PI * 2); ctx.fillStyle = "#fff4a0"; ctx.fill();
      for (const x of [-26, 26]) { ball(x, 16, 10, "#2a2a30"); ball(x, 16, 4.5, "#c8ccd4"); }
      return;
    }
    // train engine
    mkRoundRect(ctx, -10, -30, 30, 36, 3); ctx.fillStyle = mkbVert(ctx, -30, 6, c0); ctx.fill(); mkbLine(ctx, 1.3);
    mkRoundRect(ctx, -14, -36, 38, 7, 2); ctx.fillStyle = mkbTone(c1, -0.1); ctx.fill(); mkbLine(ctx, 1.1);
    mkRoundRect(ctx, -4, -24, 18, 13, 2); ctx.fillStyle = mkbLin(ctx, 0, -24, 0, -11, [[0, "#d8f0ff"], [1, "#7ab0d8"]]); ctx.fill(); mkbLine(ctx, 1);
    mkRoundRect(ctx, -44, -12, 38, 20, 8); ctx.fillStyle = mkbVert(ctx, -12, 8, mkbC(art, 2, "#d83a3a")); ctx.fill(); mkbLine(ctx, 1.3);
    mkRoundRect(ctx, -36, -28, 9, 18, 2); ctx.fillStyle = mkbCyl(ctx, -36, -27, "#3a3a40"); ctx.fill(); mkbLine(ctx, 1);
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-30 + i * 6, -36 - i * 4, 4 + i, 0, Math.PI * 2); ctx.fillStyle = `rgba(240,240,245,${0.85 - i * 0.2})`; ctx.fill(); }
    mkRoundRect(ctx, -46, 6, 70, 6, 2); ctx.fillStyle = "#3a3a40"; ctx.fill();
    for (const [x, r] of [[-34, 8], [-14, 8], [12, 10]]) { ball(x, 14, r, c1); ball(x, 14, r * 0.4, "#3a3a40"); }
    return;
  }

  if (type === "dreidel" || type === "top") {
    mkbShadow(ctx, 22, 42);
    if (type === "top") {
      // a spinning top with stripes, and motion lines
      ctx.strokeStyle = "rgba(80,80,100,0.35)"; ctx.lineWidth = 1.4; for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0, 4, 40 + i * 4, k > 0 ? -0.3 : Math.PI - 0.3, k > 0 ? 0.3 : Math.PI + 0.3); ctx.stroke(); }
      const body = () => { ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-10, 30, -34, 8, -32, -4); ctx.quadraticCurveTo(0, -20, 32, -4); ctx.bezierCurveTo(34, 8, 10, 30, 0, 40); ctx.closePath(); };
      body(); ctx.fillStyle = c0; ctx.fill();
      ctx.save(); body(); ctx.clip(); for (let i = 0; i < 4; i++) { ctx.fillStyle = [c1, c2, "#ffffff", c1][i]; ctx.beginPath(); ctx.ellipse(0, 4 + i * 7, 40, 8, 0, 0, Math.PI); ctx.ellipse(0, 7 + i * 7, 40, 8, 0, Math.PI, 0, true); ctx.fill(); }
      ctx.fillStyle = mkbCyl(ctx, -34, 34, "#808080", 1); ctx.globalAlpha = 0.35; ctx.globalCompositeOperation = "multiply"; ctx.fillRect(-36, -20, 72, 62); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.restore();
      body(); mkbLine(ctx, 1.4);
      mkEllipse(ctx, 0, -6, 32, 9); ctx.fillStyle = mkbTone(c0, 0.2); ctx.fill(); mkbLine(ctx, 1.1);
      mkRoundRect(ctx, -3, -26, 6, 20, 3); ctx.fillStyle = mkbCyl(ctx, -3, 3, "#c8904a"); ctx.fill(); mkbLine(ctx, 1);
      return;
    }
    // dreidel: two faces of the cube with Hebrew letters, a handle, a point
    const L = "נגהשפ";
    const left = [[-26, -20], [0, -14], [0, 22], [-26, 14]], right = [[0, -14], [24, -22], [24, 14], [0, 22]], top = [[-26, -20], [-2, -28], [24, -22], [0, -14]];
    mkbPoly(ctx, left); ctx.fillStyle = mkbTone(c0, 0.1); ctx.fill(); mkbLine(ctx, 1.3);
    mkbPoly(ctx, right); ctx.fillStyle = mkbTone(c0, -0.25); ctx.fill(); mkbLine(ctx, 1.3);
    mkbPoly(ctx, top); ctx.fillStyle = mkbTone(c0, 0.3); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.beginPath(); ctx.moveTo(-26, 14); ctx.lineTo(0, 22); ctx.lineTo(24, 14); ctx.lineTo(0, 42); ctx.closePath(); ctx.fillStyle = mkbLin(ctx, -26, 0, 24, 0, [[0, mkbTone(c0, 0)], [0.5, mkbTone(c0, -0.15)], [1, mkbTone(c0, -0.4)]]); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(0, 42); ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = mkbLW(0.8); ctx.stroke();
    ctx.save(); ctx.font = 'bold 22px "Times New Roman", serif'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.save(); ctx.transform(1, 0.23, 0, 1, -13, 2); ctx.fillStyle = c1; ctx.fillText(art.letters ? art.letters[0] : L[0], 0, 0); ctx.restore();
    ctx.save(); ctx.transform(1, -0.33, 0, 1, 12, 0); ctx.fillStyle = mkbTone(c1, -0.15); ctx.fillText(art.letters ? art.letters[1] || L[1] : L[1], 0, 0); ctx.restore();
    ctx.restore();
    mkRoundRect(ctx, -3.5, -42, 7, 18, 3); ctx.fillStyle = mkbCyl(ctx, -3.5, 3.5, mkbTone(c0, -0.1)); ctx.fill(); mkbLine(ctx, 1);
    mkbShine(ctx, -18, -4, 2, 10, 0.2, 0.3);
    return;
  }

  if (type === "kite") {
    mkbShadow(ctx, 20, 46, 0.18);
    ctx.save(); ctx.rotate(0.15);
    const pts = [[0, -44], [26, -8], [0, 30], [-26, -8]];
    const cols = [c0, c1, c2, mkbC(art, 3, "#3ab06a")];
    for (let i = 0; i < 4; i++) { const a = pts[i], b = pts[(i + 1) % 4]; mkbPoly(ctx, [[0, -8], a, b]); ctx.fillStyle = mkbLin(ctx, a[0], a[1], b[0], b[1], [[0, mkbTone(cols[i], 0.15)], [1, mkbTone(cols[i], -0.1)]]); ctx.fill(); }
    mkbPoly(ctx, pts); mkbLine(ctx, 1.4);
    ctx.strokeStyle = "#7a5a3a"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(0, 30); ctx.moveTo(-26, -8); ctx.lineTo(26, -8); ctx.stroke();
    ctx.strokeStyle = "#5a5a60"; ctx.lineWidth = mkbLW(0.9); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-12, 36, 10, 40, -4, 48); ctx.stroke();
    for (const [x, y, col] of [[-3, 35, c0], [2, 41, c1]]) { for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + k * 5, y - 2.5); ctx.lineTo(x + k * 5, y + 2.5); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); } }
    ctx.restore();
    return;
  }

  if (type === "yoyo") {
    mkbShadow(ctx, 28, 42);
    ctx.strokeStyle = "#f2f2f2"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(4, -6); ctx.bezierCurveTo(10, -30, 24, -44, 30, -40); ctx.stroke();
    ctx.beginPath(); ctx.arc(32, -41, 3.4, 0, Math.PI * 2); ctx.strokeStyle = "#f2f2f2"; ctx.stroke();
    mkEllipse(ctx, 7, 8, 26, 28); ctx.fillStyle = mkbTone(c0, -0.35); ctx.fill(); mkbLine(ctx, 1.2);
    mkEllipse(ctx, 2, 6, 26, 28); ctx.fillStyle = mkbBall(ctx, 2, 6, 28, c0); ctx.fill(); mkbLine(ctx, 1.3);
    mkEllipse(ctx, 2, 6, 15, 16); ctx.fillStyle = mkbBall(ctx, 2, 6, 16, c1); ctx.fill(); mkbLine(ctx, 1);
    mkbStar(ctx, 2, 6, 8, 3.5, 5); ctx.fillStyle = "#ffffff"; ctx.fill();
    mkbShine(ctx, -10, -8, 7, 3, -0.7, 0.55);
    return;
  }

  if (type === "puzzle") {
    mkbShadow(ctx, 40, 36);
    const piece = (x, y, s, rot, col, tabs) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      const h = s / 2, t = s * 0.18;
      ctx.beginPath(); ctx.moveTo(-h, -h);
      ctx.lineTo(-t, -h); ctx.arc(0, -h - t * 0.6 * tabs[0], t, Math.PI * 0.8, Math.PI * 2.2, tabs[0] < 0); ctx.lineTo(h, -h);
      ctx.lineTo(h, -t); ctx.arc(h + t * 0.6 * tabs[1], 0, t, Math.PI * 1.3, Math.PI * 0.7 + Math.PI * 2, tabs[1] < 0); ctx.lineTo(h, h);
      ctx.lineTo(t, h); ctx.arc(0, h + t * 0.6 * tabs[2], t, -Math.PI * 0.2, Math.PI * 1.2, tabs[2] < 0); ctx.lineTo(-h, h);
      ctx.lineTo(-h, t); ctx.arc(-h - t * 0.6 * tabs[3], 0, t, Math.PI * 0.3, -Math.PI * 0.3 + Math.PI * 2, tabs[3] < 0); ctx.closePath();
      ctx.save(); ctx.translate(1.5, 2.5); ctx.fillStyle = mkbTone(col, -0.5); ctx.fill(); ctx.restore();
      ctx.fillStyle = mkbLin(ctx, -h, -h, h, h, [[0, mkbTone(col, 0.3)], [1, mkbTone(col, -0.15)]]); ctx.fill(); mkbLine(ctx, 1.2);
      ctx.restore();
    };
    piece(-14, -10, 34, -0.15, c0, [1, 1, -1, -1]);
    piece(20, 6, 32, 0.25, c1, [-1, 1, 1, -1]);
    piece(-12, 24, 28, 0.1, "#3ab06a", [1, -1, 1, 1]);
    return;
  }

  if (type === "blocks") {
    mkbShadow(ctx, 42, 38);
    const letters = art.letters || ["A", "B", "C"];
    const block = (x, y, s, col, ch, rot) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      const d = s * 0.3;
      mkbPoly(ctx, [[-s / 2, -s / 2], [-s / 2 + d, -s / 2 - d * 0.8], [s / 2 + d, -s / 2 - d * 0.8], [s / 2, -s / 2]]); ctx.fillStyle = mkbTone(col, 0.25); ctx.fill(); mkbLine(ctx, 1.1);
      mkbPoly(ctx, [[s / 2, -s / 2], [s / 2 + d, -s / 2 - d * 0.8], [s / 2 + d, s / 2 - d * 0.8], [s / 2, s / 2]]); ctx.fillStyle = mkbTone(col, -0.3); ctx.fill(); mkbLine(ctx, 1.1);
      mkRoundRect(ctx, -s / 2, -s / 2, s, s, 2); ctx.fillStyle = col; ctx.fill(); mkbLine(ctx, 1.2);
      mkRoundRect(ctx, -s / 2 + 3, -s / 2 + 3, s - 6, s - 6, 1.5); ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 1.4; ctx.stroke();
      mkbText(ctx, ch, 0, 1, s * 0.62, "#ffffff", "bold");
      ctx.restore();
    };
    block(-20, 18, 30, c0, letters[0], -0.04);
    block(16, 20, 28, c2, letters[1] || "B", 0.05);
    block(-2, -12, 28, "#3ab06a", letters[2] || "C", 0.08);
    return;
  }

  if (type === "robot") {
    mkbShadow(ctx, 30, 44);
    const metal = (x, y, w, h, r) => { mkRoundRect(ctx, x, y, w, h, r); ctx.fillStyle = mkbMetal(ctx, x, y, x + w, y + h, c0); ctx.fill(); mkbLine(ctx, 1.2); };
    metal(-18, 28, 12, 12, 2); metal(6, 28, 12, 12, 2);
    metal(-32, -4, 8, 26, 4); metal(24, -4, 8, 26, 4);
    metal(-22, -8, 44, 38, 4);
    mkRoundRect(ctx, -14, 0, 28, 16, 2); ctx.fillStyle = "#2a3040"; ctx.fill();
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-8 + i * 8, 8, 2.6, 0, Math.PI * 2); ctx.fillStyle = [c1, "#3ae08a", "#e83a3a"][i]; ctx.fill(); }
    metal(-16, -36, 32, 26, 5);
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 7, -25, 4.5, 0, Math.PI * 2); ctx.fillStyle = "#fff8c0"; ctx.fill(); mkbLine(ctx, 1); ctx.beginPath(); ctx.arc(k * 7, -25, 2, 0, Math.PI * 2); ctx.fillStyle = "#2a2a30"; ctx.fill(); }
    ctx.fillStyle = "#2a2a30"; for (let i = 0; i < 4; i++) ctx.fillRect(-7 + i * 4, -17, 2.4, 3);
    ctx.strokeStyle = "#5a5a60"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, -36); ctx.lineTo(0, -44); ctx.stroke();
    ball(0, -45, 3, "#e83a3a");
    return;
  }

  if (type === "pinata") {
    // a star piñata with cones and paper fringes and streamers
    mkbShadow(ctx, 30, 46, 0.2);
    const cols = [c0, c1, c2, "#3ab06a", "#e8503a", "#9a4ad8", "#ffffff"];
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + i * Math.PI * 2 / 7;
      const tip = [Math.cos(a) * 44, Math.sin(a) * 44 + 2], l = [Math.cos(a - 0.4) * 14, Math.sin(a - 0.4) * 14 + 2], r = [Math.cos(a + 0.4) * 14, Math.sin(a + 0.4) * 14 + 2];
      mkbPoly(ctx, [l, tip, r]); ctx.fillStyle = mkbLin(ctx, l[0], l[1], r[0], r[1], [[0, mkbTone(cols[i], 0.25)], [1, mkbTone(cols[i], -0.2)]]); ctx.fill(); mkbLine(ctx, 1.1);
      ctx.strokeStyle = mkbA("#ffffff", 0.6); ctx.lineWidth = mkbLW(0.8); for (let k = 1; k < 4; k++) { const t = k / 4; ctx.beginPath(); ctx.moveTo(l[0] + (tip[0] - l[0]) * t, l[1] + (tip[1] - l[1]) * t); ctx.lineTo(r[0] + (tip[0] - r[0]) * t, r[1] + (tip[1] - r[1]) * t); ctx.stroke(); }
      ctx.strokeStyle = cols[(i + 2) % 7]; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.quadraticCurveTo(tip[0] + 3, tip[1] + 6, tip[0] - 1, tip[1] + 10); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(0, 2, 17, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 0, 2, 17, mkbC(art, 3, "#f2e040")); ctx.fill(); mkbLine(ctx, 1.2);
    // fringe rings
    for (let k = 0; k < 3; k++) { ctx.strokeStyle = cols[k + 3]; ctx.lineWidth = 1.2; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, r0 = 6 + k * 4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, 2 + Math.sin(a) * r0); ctx.lineTo(Math.cos(a) * (r0 + 3.5), 2 + Math.sin(a) * (r0 + 3.5)); ctx.stroke(); } }
    return;
  }

  if (type === "alebrije") {
    // a fantasy animal from Oaxaca, painted in bright patterns
    mkbShadow(ctx, 36, 42);
    const body = () => { ctx.beginPath(); ctx.moveTo(-30, 0); ctx.bezierCurveTo(-30, -18, 10, -20, 18, -8); ctx.bezierCurveTo(26, 4, 16, 16, 0, 16); ctx.bezierCurveTo(-18, 16, -30, 14, -30, 0); ctx.closePath(); };
    // tail
    ctx.beginPath(); ctx.moveTo(-28, -2); ctx.bezierCurveTo(-46, -10, -44, -36, -30, -34); ctx.bezierCurveTo(-24, -33, -26, -24, -32, -26); ctx.strokeStyle = "rgba(40,20,10,0.5)"; ctx.lineWidth = 6.2; ctx.stroke(); ctx.strokeStyle = c1; ctx.lineWidth = 4.8; ctx.stroke();
    // legs
    for (const [x, col] of [[-22, c2], [-10, c1], [6, c2], [14, c1]]) { mkRoundRect(ctx, x - 3.5, 8, 7, 28, 3.5); ctx.fillStyle = col; ctx.fill(); mkbLine(ctx, 1); for (let y = 14; y < 34; y += 6) { ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, 1.2, 0, Math.PI * 2); ctx.fill(); } }
    body(); ctx.fillStyle = c0; ctx.fill();
    ctx.save(); body(); ctx.clip();
    for (let i = -32; i < 26; i += 7) { ctx.fillStyle = (i / 7) % 2 ? c1 : "#e8408a"; ctx.beginPath(); ctx.moveTo(i, -20); ctx.lineTo(i + 3.5, -20); ctx.lineTo(i + 6, 20); ctx.lineTo(i + 2.5, 20); ctx.fill(); }
    for (let i = 0; i < 12; i++) { ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(-26 + i * 4.4, 2 + Math.sin(i) * 4, 1.3, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore(); body(); mkbLine(ctx, 1.4);
    // head with ears and a curly tongue
    const head = () => { ctx.beginPath(); ctx.moveTo(10, -10); ctx.bezierCurveTo(14, -34, 40, -34, 42, -18); ctx.bezierCurveTo(44, -8, 30, -2, 18, -4); ctx.closePath(); };
    for (const k of [0, 1]) { mkbPoly(ctx, [[18 + k * 8, -26], [16 + k * 12, -42], [26 + k * 8, -28]]); ctx.fillStyle = k ? c2 : "#e8408a"; ctx.fill(); mkbLine(ctx, 1); }
    head(); ctx.fillStyle = mkbC(art, 3, "#3ab06a"); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.beginPath(); ctx.arc(30, -20, 4.4, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill(); mkbLine(ctx, 0.9); ctx.beginPath(); ctx.arc(31, -20, 2, 0, Math.PI * 2); ctx.fillStyle = "#1e1e22"; ctx.fill();
    ctx.strokeStyle = "#e83a3a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(40, -12); ctx.quadraticCurveTo(48, -10, 46, -4); ctx.quadraticCurveTo(43, -2, 44, -6); ctx.stroke();
    for (let i = 0; i < 4; i++) { ctx.fillStyle = [c1, "#ffffff", "#e8408a", c2][i]; ctx.beginPath(); ctx.arc(18 + i * 4, -12 + (i % 2) * 2, 1.4, 0, Math.PI * 2); ctx.fill(); }
    return;
  }

  if (type === "luchamask") {
    mkbShadow(ctx, 26, 44);
    const face = () => { ctx.beginPath(); ctx.moveTo(0, -42); ctx.bezierCurveTo(30, -42, 32, -10, 28, 10); ctx.bezierCurveTo(24, 32, 12, 40, 0, 40); ctx.bezierCurveTo(-12, 40, -24, 32, -28, 10); ctx.bezierCurveTo(-32, -10, -30, -42, 0, -42); ctx.closePath(); };
    face(); ctx.fillStyle = mkbBall(ctx, -6, -6, 46, c0); ctx.fill();
    ctx.save(); face(); ctx.clip();
    // a center stripe and flame trims around the eyes
    ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(-4, -44); ctx.lineTo(4, -44); ctx.lineTo(2, -14); ctx.lineTo(-2, -14); ctx.fill();
    for (const k of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(k * 3, -10); ctx.quadraticCurveTo(k * 30, -26, k * 26, -2); ctx.quadraticCurveTo(k * 18, 6, k * 3, -2); ctx.closePath(); ctx.fillStyle = "#ffffff"; ctx.fill();
      ctx.beginPath(); ctx.moveTo(k * 6, -8); ctx.quadraticCurveTo(k * 24, -20, k * 22, -4); ctx.quadraticCurveTo(k * 16, 2, k * 6, -3); ctx.closePath(); ctx.fillStyle = c1; ctx.fill();
    }
    ctx.restore();
    for (const k of [-1, 1]) { mkEllipse(ctx, k * 13, -6, 7, 4.6, k * 0.25); ctx.fillStyle = "#1a1418"; ctx.fill(); }
    mkEllipse(ctx, 0, 20, 8, 5); ctx.fillStyle = "#1a1418"; ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(-4, 12); ctx.lineTo(4, 12); ctx.closePath(); ctx.strokeStyle = mkbA(mkbTone(c0, -0.5), 0.6); ctx.lineWidth = 1; ctx.stroke();
    face(); mkbLine(ctx, 1.5);
    mkbShine(ctx, -16, -26, 5, 9, 0.4, 0.35);
    return;
  }

  if (type === "duck") {
    mkbShadow(ctx, 34, 40);
    const body = () => { ctx.beginPath(); ctx.moveTo(-34, -4); ctx.quadraticCurveTo(-30, 2, -24, 0); ctx.bezierCurveTo(-10, -6, 0, -4, 6, -2); ctx.bezierCurveTo(30, -8, 40, 12, 30, 28); ctx.bezierCurveTo(20, 40, -24, 40, -32, 20); ctx.quadraticCurveTo(-36, 10, -34, -4); ctx.closePath(); };
    body(); ctx.fillStyle = mkbBall(ctx, -4, 6, 40, c0); ctx.fill(); mkbLine(ctx, 1.4);
    ctx.beginPath(); ctx.moveTo(-14, 10); ctx.bezierCurveTo(-4, 4, 12, 8, 10, 20); ctx.bezierCurveTo(0, 22, -10, 18, -14, 10); ctx.fillStyle = mkbTone(c0, -0.12); ctx.fill(); mkbLine(ctx, 1);
    ball(14, -20, 17, c0);
    ctx.beginPath(); ctx.moveTo(26, -18); ctx.quadraticCurveTo(40, -22, 42, -14); ctx.quadraticCurveTo(38, -8, 26, -10); ctx.closePath(); ctx.fillStyle = mkbLin(ctx, 0, -22, 0, -8, [[0, "#ffa040"], [1, "#e86a1a"]]); ctx.fill(); mkbLine(ctx, 1.1);
    ctx.beginPath(); ctx.arc(18, -24, 3, 0, Math.PI * 2); ctx.fillStyle = "#1e1e22"; ctx.fill(); ctx.beginPath(); ctx.arc(19, -25, 1, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill();
    mkbShine(ctx, 6, -30, 6, 3, -0.6, 0.6);
    return;
  }

  if (type === "plane") {
    mkbShadow(ctx, 40, 40, 0.2);
    ctx.save(); ctx.rotate(-0.12);
    mkbPoly(ctx, [[-30, -4], [-40, -22], [-32, -22], [-20, -6]]); ctx.fillStyle = mkbTone(c0, -0.1); ctx.fill(); mkbLine(ctx, 1.1);
    mkbPoly(ctx, [[-4, -2], [-16, -30], [-6, -30], [12, -2]]); ctx.fillStyle = mkbTone(c1, -0.15); ctx.fill(); mkbLine(ctx, 1.2);
    const body = () => { ctx.beginPath(); ctx.moveTo(-40, -6); ctx.quadraticCurveTo(-10, -12, 30, -8); ctx.quadraticCurveTo(44, -4, 44, 2); ctx.quadraticCurveTo(44, 8, 30, 10); ctx.quadraticCurveTo(-10, 12, -40, 2); ctx.closePath(); };
    body(); ctx.fillStyle = mkbVert(ctx, -12, 12, c0); ctx.fill(); mkbLine(ctx, 1.3);
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-14 + i * 9, -2, 2.4, 0, Math.PI * 2); ctx.fillStyle = "#cfeaff"; ctx.fill(); mkbLine(ctx, 0.7); }
    mkbPoly(ctx, [[-4, 4], [-14, 34], [-2, 34], [14, 4]]); ctx.fillStyle = c1; ctx.fill(); mkbLine(ctx, 1.2);
    ctx.beginPath(); ctx.arc(46, 1, 2, 0, Math.PI * 2); ctx.fillStyle = "#3a3a40"; ctx.fill();
    ctx.fillStyle = "rgba(200,200,210,0.85)"; mkEllipse(ctx, 47, 1, 1.6, 10); ctx.fill();
    ctx.restore();
    return;
  }

  if (type === "boat") {
    mkbShadow(ctx, 38, 40);
    ctx.strokeStyle = "#7a5a3a"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -44); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2, -40); ctx.quadraticCurveTo(26, -12, 32, 12); ctx.lineTo(2, 12); ctx.closePath(); ctx.fillStyle = mkbLin(ctx, 2, -40, 32, 12, [[0, "#ffffff"], [1, "#d8dce4"]]); ctx.fill(); mkbLine(ctx, 1.2);
    ctx.beginPath(); ctx.moveTo(-2, -34); ctx.quadraticCurveTo(-18, -10, -24, 12); ctx.lineTo(-2, 12); ctx.closePath(); ctx.fillStyle = mkbLin(ctx, -24, -34, -2, 12, [[0, mkbTone(c1, 0.2)], [1, c1]]); ctx.fill(); mkbLine(ctx, 1.2);
    mkbPoly(ctx, [[2, -44], [14, -40], [2, -36]]); ctx.fillStyle = c2; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-40, 14); ctx.lineTo(40, 14); ctx.quadraticCurveTo(32, 34, 22, 34); ctx.lineTo(-24, 34); ctx.quadraticCurveTo(-34, 32, -40, 14); ctx.closePath(); ctx.fillStyle = mkbVert(ctx, 14, 34, c0); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(-36, 19, 72, 2.4);
    return;
  }

  if (type === "balloon") {
    const b = (x, y, r, col, sx) => {
      ctx.strokeStyle = "rgba(90,90,100,0.7)"; ctx.lineWidth = mkbLW(0.8); ctx.beginPath(); ctx.moveTo(x, y + r * 1.2); ctx.bezierCurveTo(x + 4, y + r * 1.8, sx - 4, 30, sx, 44); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y + r * 1.2); ctx.bezierCurveTo(x - r * 1.2, y + r * 0.6, x - r, y - r, x, y - r); ctx.bezierCurveTo(x + r, y - r, x + r * 1.2, y + r * 0.6, x, y + r * 1.2); ctx.fillStyle = mkbBall(ctx, x, y, r * 1.1, col); ctx.fill(); mkbLine(ctx, 1.1);
      mkbPoly(ctx, [[x, y + r * 1.15], [x - 2.5, y + r * 1.4], [x + 2.5, y + r * 1.4]]); ctx.fillStyle = mkbTone(col, -0.2); ctx.fill();
      mkbShine(ctx, x - r * 0.4, y - r * 0.45, r * 0.18, r * 0.32, 0.5, 0.65);
    };
    mkbShadow(ctx, 14, 46, 0.2);
    b(-16, -14, 15, c1, 0); b(18, -20, 15, c2, 0); b(0, -4, 17, c0, 0);
    return;
  }

  if (type === "jumprope") {
    mkbShadow(ctx, 40, 40);
    ctx.beginPath(); ctx.moveTo(-26, -20); ctx.bezierCurveTo(-46, 50, 44, 50, 26, -20); ctx.strokeStyle = "rgba(40,20,10,0.45)"; ctx.lineWidth = 4.6; ctx.stroke(); ctx.strokeStyle = c0; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.save(); ctx.setLineDash([2, 3]); ctx.strokeStyle = mkbTone(c0, 0.45); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
    for (const [x, r] of [[-26, -0.4], [26, 0.4]]) { ctx.save(); ctx.translate(x, -20); ctx.rotate(r); mkRoundRect(ctx, -4.5, -24, 9, 24, 4.5); ctx.fillStyle = mkbCyl(ctx, -4.5, 4.5, c1); ctx.fill(); mkbLine(ctx, 1.2); ctx.restore(); }
    return;
  }

  if (type === "cards") {
    mkbShadow(ctx, 40, 40);
    const suits = ["♥", "♠", "♦", "♣"];
    for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.translate(0, 38); ctx.rotate(-0.5 + i * 0.33); ctx.translate(0, -44);
      mkRoundRect(ctx, -17, -24, 34, 48, 3); ctx.fillStyle = "#fbf9f4"; ctx.fill(); mkbLine(ctx, 1.1);
      const red = i % 2 === 0;
      mkbText(ctx, ["A", "K", "Q", "J"][i], -11, -16, 9, red ? c0 : "#1e1e22", "bold");
      mkbText(ctx, suits[i], 0, 2, 18, red ? c0 : "#1e1e22", "bold");
      ctx.restore();
    }
    return;
  }

  if (type === "dice") {
    mkbShadow(ctx, 38, 34);
    mkbDie(ctx, -14, 6, 28, 5, -0.15, c0, mkbC(art, 1, "#1e1e22"));
    mkbDie(ctx, 18, 14, 24, 3, 0.2, mkbC(art, 2, "#d8303a"), "#ffffff");
    return;
  }

  if (type === "board") {
    // a chess board with a few pieces
    mkbShadow(ctx, 46, 34);
    ctx.save(); ctx.translate(0, 6); ctx.scale(1, 0.6); ctx.rotate(Math.PI / 4);
    mkRoundRect(ctx, -34, -34, 68, 68, 2); ctx.fillStyle = c0; ctx.fill(); mkbLine(ctx, 1.5);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { ctx.fillStyle = (i + j) % 2 ? "#5a3a20" : "#ead2a6"; ctx.fillRect(-30 + i * 7.5, -30 + j * 7.5, 7.5, 7.5); }
    ctx.restore();
    const piece = (x, y, col, h, crown) => {
      mkEllipse(ctx, x, y, 5.4, 2.4); ctx.fillStyle = mkbTone(col, -0.3); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - 5, y); ctx.quadraticCurveTo(x - 2, y - h * 0.5, x - 2.4, y - h * 0.8); ctx.lineTo(x + 2.4, y - h * 0.8); ctx.quadraticCurveTo(x + 2, y - h * 0.5, x + 5, y); ctx.closePath(); ctx.fillStyle = mkbCyl(ctx, x - 5, x + 5, col); ctx.fill(); mkbLine(ctx, 1);
      ctx.beginPath(); ctx.arc(x, y - h * 0.86, crown ? 3.6 : 3, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, x, y - h * 0.86, 3.6, col); ctx.fill(); mkbLine(ctx, 0.9);
      if (crown) { ctx.fillStyle = col; ctx.fillRect(x - 0.8, y - h - 3, 1.6, 5); ctx.fillRect(x - 2.4, y - h - 1.6, 4.8, 1.6); }
    };
    piece(-10, 0, "#2a2420", 22, true); piece(8, -6, "#f2ead8", 16, false); piece(14, 10, "#f2ead8", 24, true); piece(-22, 10, "#2a2420", 16, false);
    return;
  }

  if (type === "matkot") {
    // the Israeli beach game: two wooden paddles and a little rubber ball
    mkbShadow(ctx, 42, 38);
    const Wd = mkbWood({ wood: art.wood || "oak" });
    const paddle = (x, y, rot, col) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      mkRoundRect(ctx, -4.5, 14, 9, 22, 3); ctx.fillStyle = mkbCyl(ctx, -4.5, 4.5, "#2a2a30"); ctx.fill(); mkbLine(ctx, 1);
      ctx.strokeStyle = "rgba(255,255,255,0.25)"; ctx.lineWidth = mkbLW(0.7); for (let yy = 17; yy < 35; yy += 3) { ctx.beginPath(); ctx.moveTo(-4, yy); ctx.lineTo(4, yy + 1.5); ctx.stroke(); }
      ctx.save(); ctx.translate(1.4, 2.6); mkEllipse(ctx, 0, -6, 19, 23); ctx.fillStyle = mkbTone(Wd.dark, -0.3); ctx.fill(); ctx.restore();
      mkbWoodFace(ctx, () => mkEllipse(ctx, 0, -6, 19, 23), Wd, [-19, -29, 38, 46], Math.PI / 2, 0.05, rand);
      ctx.save(); mkEllipse(ctx, 0, -6, 19, 23); ctx.clip(); ctx.fillStyle = col; ctx.globalAlpha = 0.85; ctx.fillRect(-20, -12, 40, 6); ctx.globalAlpha = 1; ctx.restore();
      ctx.restore();
    };
    paddle(-16, -2, -0.35, c0 === "#c88a4a" ? "#2a8ad8" : c0);
    paddle(18, 2, 0.35, mkbC(art, 1, "#e8503a"));
    ball(2, 30, 5.5, mkbC(art, 2, "#3ad06a"));
    return;
  }

  // unknown → a ball
  MK_ART.toy.raw(ctx, Object.assign({}, art, { type: "ball" }), rand);
});

// ---------- Objects ----------
// type: key|lantern|candle|candlesticks|menorah|hanukkiah|mezuzah|hamsa|evileye|clock|watch|camera|radio|phone|glasses|bell|
// compass|teapot|coffeepot|kettle|spoon|scissors|umbrella|fan|mirror|padlock|magnifier|binoculars|flag|sign|trophy|medal|
// musicbox|snowglobe|magnet|keychain|shofar|kiddushcup|spicebox|windchime|horseshoe|messagebottle|ticket|axe|bucket|shovel|saw|
// hammer|net|fishingrod|backpack|wallet · c: [main, accent] (a metal name works too: "silver", "gold", "brass", "copper")

// A candle flame with a soft glow.
function mkbFlame(ctx, x, y, s) {
  const g = ctx.createRadialGradient(x, y - s, 0, x, y - s, s * 3.2);
  g.addColorStop(0, "rgba(255,220,120,0.45)"); g.addColorStop(1, "rgba(255,200,100,0)");
  ctx.fillStyle = g; ctx.fillRect(x - s * 3.2, y - s * 4.2, s * 6.4, s * 6.4);
  ctx.beginPath(); ctx.moveTo(x, y - s * 2.2); ctx.quadraticCurveTo(x + s * 0.9, y - s * 0.6, x, y); ctx.quadraticCurveTo(x - s * 0.9, y - s * 0.6, x, y - s * 2.2);
  ctx.fillStyle = mkbLin(ctx, 0, y - s * 2.2, 0, y, [[0, "#ffd24a"], [0.6, "#ff9a1a"], [1, "#ff6a10"]]); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x, y - s * 1.3); ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.4, x, y - s * 0.1); ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.4, x, y - s * 1.3); ctx.fillStyle = "#fff8d0"; ctx.fill();
}
function mkbCandle(ctx, x, y, w, h, col) {
  mkRoundRect(ctx, x - w / 2, y - h, w, h, w * 0.2); ctx.fillStyle = mkbCyl(ctx, x - w / 2, x + w / 2, col || "#f6f0e2", 0.6); ctx.fill(); mkbLine(ctx, 0.9);
  ctx.strokeStyle = "#3a2a1a"; ctx.lineWidth = mkbLW(0.8); ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x, y - h - 2); ctx.stroke();
  mkbFlame(ctx, x, y - h - 1.5, Math.max(2, w * 0.55));
}

MK_ART.object = mkbKind(function (ctx, art, rand) {
  const type = art.type || "key";
  const M = (i, d) => { const c = art.c && art.c[i]; return c ? c : d; };       // a color or a metal name
  const main = M(0, { key: "brass", lantern: "brass", candlesticks: "silver", menorah: "gold", hanukkiah: "silver", mezuzah: "#3a7ab0", hamsa: "#2a7ab8", clock: "#d83a3a", watch: "gold", camera: "#2a2a30", radio: "#c8503a", phone: "#2a6a5a", glasses: "#3a2a1e", bell: "brass", compass: "brass", teapot: "silver", coffeepot: "brass", kettle: "#d8403a", spoon: "silver", scissors: "#d83a3a", umbrella: "#d83a4a", fan: "#c8203a", mirror: "silver", padlock: "brass", magnifier: "brass", binoculars: "#2a2a30", trophy: "gold", medal: "gold", musicbox: "#8a5532", snowglobe: "#8a5532", magnet: "#d8303a", keychain: "silver", shofar: "#c8a070", kiddushcup: "silver", spicebox: "silver", windchime: "silver", horseshoe: "iron", messagebottle: "#5aa080", ticket: "#f2c040", axe: "steel", bucket: "steel", shovel: "steel", saw: "steel", hammer: "steel", net: "#c8b080", fishingrod: "#3a5a8a", backpack: "#d8503a", wallet: "#7a4a2a", candle: "#f6f0e2", sign: "#a87040", flag: "#ffffff", evileye: "#1d4fb8" }[type] || "#8a8f98");
  const acc = M(1, "#e8b030");
  const isMetal = (m) => !!MKB_METAL[m] || false;
  const met = (x0, y0, x1, y1, m) => mkbMetal(ctx, x0, y0, x1, y1, m || main);
  const fillMain = (x0, y0, x1, y1) => isMetal(main) ? met(x0, y0, x1, y1) : mkbLin(ctx, x0, y0, x1, y1, [[0, mkbTone(main, 0.3)], [0.5, main], [1, mkbTone(main, -0.3)]]);
  const P = (path, fill, k) => { path(); mkbPaint(ctx, fill, k || 1.3); };
  const col = (m) => isMetal(m) ? MKB_METAL[m][2] : m;

  switch (type) {
  case "key": {
    mkbShadow(ctx, 38, 34, 0.25);
    ctx.save(); ctx.rotate(-0.6);
    ctx.beginPath(); ctx.arc(-26, 0, 14, 0, Math.PI * 2); ctx.moveTo(-18, 0); ctx.arc(-26, 0, 7.5, 0, Math.PI * 2, true);
    ctx.fillStyle = met(-40, -14, -12, 14); ctx.fill("evenodd"); mkbLine(ctx, 1.3);
    for (const a of [0, 1, 2, 3, 4, 5]) { ctx.beginPath(); ctx.arc(-26 + Math.cos(a) * 11, Math.sin(a) * 11, 1, 0, Math.PI * 2); ctx.fillStyle = mkbA(mkbMetalSet(main)[3], 0.6); ctx.fill(); }
    mkRoundRect(ctx, -13, -3, 52, 6, 3); ctx.fillStyle = met(-13, -3, 39, 3); ctx.fill(); mkbLine(ctx, 1.2);
    mkbPoly(ctx, [[26, 2], [38, 2], [38, 16], [34, 16], [34, 10], [30, 10], [30, 14], [26, 14]]); ctx.fillStyle = met(26, 2, 38, 16); ctx.fill(); mkbLine(ctx, 1.2);
    for (const x of [-8, -4]) { mkRoundRect(ctx, x, -4.5, 2.4, 9, 1); ctx.fillStyle = met(x, -4, x + 2, 4); ctx.fill(); mkbLine(ctx, 0.8); }
    ctx.restore(); mkbSparkle(ctx, -22, 4, 4);
    return;
  }
  case "lantern": {
    mkbShadow(ctx, 22, 44, 0.25);
    ctx.strokeStyle = mkbMetalSet(main)[2]; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -42, 4, 0, Math.PI * 2); ctx.stroke();
    P(() => { ctx.beginPath(); ctx.moveTo(-16, -22); ctx.quadraticCurveTo(-14, -34, 0, -38); ctx.quadraticCurveTo(14, -34, 16, -22); ctx.closePath(); }, met(-16, -38, 16, -22));
    const glass = [M(1, "#e8503a"), "#3a9ad8", "#f2c030"];
    const glow = ctx.createRadialGradient(0, 4, 2, 0, 4, 40); glow.addColorStop(0, "rgba(255,220,130,0.4)"); glow.addColorStop(1, "rgba(255,220,130,0)"); ctx.fillStyle = glow; ctx.fillRect(-44, -36, 88, 80);
    const panes = [[-20, -10], [-7, 7], [7, 20]];
    panes.forEach((p, i) => {
      const path = () => { ctx.beginPath(); ctx.moveTo(p[0], -22); ctx.lineTo(p[1], -22); ctx.lineTo(p[1] * 0.85, 28); ctx.lineTo(p[0] * 0.85, 28); ctx.closePath(); };
      path(); ctx.fillStyle = mkbLin(ctx, 0, -22, 0, 28, [[0, mkbTone(glass[i], 0.5)], [0.5, mkbTone(glass[i], 0.2)], [1, glass[i]]]); ctx.globalAlpha = i === 1 ? 0.95 : 0.8; ctx.fill(); ctx.globalAlpha = 1;
    });
    ctx.fillStyle = "#fff4c0"; mkEllipse(ctx, 0, 6, 4, 10); ctx.globalAlpha = 0.7; ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = mkbMetalSet(main)[3]; ctx.lineWidth = 3; for (const x of [-20, -7, 7, 20]) { ctx.beginPath(); ctx.moveTo(x, -22); ctx.lineTo(x * 0.85, 28); ctx.stroke(); }
    ctx.strokeStyle = mkbMetalSet(main)[1]; ctx.lineWidth = 1.6; for (const x of [-20, -7, 7, 20]) { ctx.beginPath(); ctx.moveTo(x, -22); ctx.lineTo(x * 0.85, 28); ctx.stroke(); }
    P(() => mkRoundRect(ctx, -22, -25, 44, 5, 2), met(-22, -25, 22, -20), 1.1);
    P(() => { ctx.beginPath(); ctx.moveTo(-19, 27); ctx.lineTo(19, 27); ctx.lineTo(14, 36); ctx.lineTo(-14, 36); ctx.closePath(); }, met(-19, 27, 19, 36), 1.1);
    return;
  }
  case "candle": {
    mkbShadow(ctx, 26, 42, 0.25);
    mkEllipse(ctx, 0, 36, 24, 6); ctx.fillStyle = met(-24, 30, 24, 42, "brass"); ctx.fill(); mkbLine(ctx, 1.1);
    mkRoundRect(ctx, -14, -20, 28, 54, 4); ctx.fillStyle = mkbCyl(ctx, -14, 14, main, 0.6); ctx.fill(); mkbLine(ctx, 1.2);
    mkEllipse(ctx, 0, -20, 14, 4); ctx.fillStyle = mkbTone(main, 0.15); ctx.fill();
    for (const [x, l] of [[-9, 10], [4, 16], [11, 7]]) { ctx.beginPath(); ctx.moveTo(x - 2.4, -20); ctx.lineTo(x - 2.4, -20 + l); ctx.arc(x, -20 + l, 2.4, Math.PI, 0, true); ctx.lineTo(x + 2.4, -20); ctx.fillStyle = mkbTone(main, 0.08); ctx.fill(); }
    ctx.strokeStyle = "#3a2a1a"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, -21); ctx.lineTo(0, -25); ctx.stroke();
    mkbFlame(ctx, 0, -24, 6);
    return;
  }
  case "candlesticks": {
    mkbShadow(ctx, 36, 44, 0.25);
    for (const k of [-1, 1]) {
      const x = k * 16;
      const prof = [[-12, 4], [-8, 6], [-2, 3], [10, 3.5], [16, 5], [22, 3], [34, 9], [40, 11], [42, 11]];
      ctx.save(); ctx.translate(x, 0);
      P(() => mkbLathe(ctx, prof, 0.2), met(-11, -12, 11, 42));
      mkEllipse(ctx, 0, -12, 8, 2.4); ctx.fillStyle = met(-8, -14, 8, -10); ctx.fill(); mkbLine(ctx, 0.9);
      ctx.restore();
      mkbCandle(ctx, x, -12, 6, 22, "#fbf8f0");
    }
    return;
  }
  case "menorah": case "hanukkiah": {
    mkbShadow(ctx, 36, 44, 0.25);
    const n = type === "menorah" ? 7 : 9, mid = (n - 1) / 2, gap = type === "menorah" ? 11 : 9;
    const ms = mkbMetalSet(main);
    const arm = (k) => { ctx.beginPath(); ctx.moveTo(k * gap, -18); ctx.quadraticCurveTo(k * gap, 12, 0, 12); };
    for (const pass of [0, 1]) {
      ctx.strokeStyle = pass ? met(-40, -20, 40, 20) : ms[3]; ctx.lineWidth = pass ? 3.4 : 5;
      for (let i = 1; i <= mid; i++) for (const s of [-1, 1]) { arm(s * i); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(0, type === "menorah" ? -18 : -26); ctx.lineTo(0, 30); ctx.stroke();
    }
    P(() => { ctx.beginPath(); ctx.moveTo(-6, 28); ctx.lineTo(6, 28); ctx.lineTo(16, 40); ctx.lineTo(-16, 40); ctx.closePath(); }, met(-16, 28, 16, 40));
    for (let i = 0; i < n; i++) {
      const k = i - mid, x = k * gap, top = k === 0 && type === "hanukkiah" ? -26 : -18;
      P(() => mkRoundRect(ctx, x - 3.4, top - 3, 6.8, 4, 1.5), met(x - 3, top - 3, x + 3, top + 1), 0.9);
      if (type === "menorah") mkbFlame(ctx, x, top - 3, 3);
      else mkbCandle(ctx, x, top - 3, 3, 9, ["#f6f0e2", "#5ab0e8", "#f2d040", "#e85a8a", "#f6f0e2"][(i + (k === 0 ? 0 : 1)) % 5]);
    }
    return;
  }
  case "mezuzah": {
    mkbShadow(ctx, 16, 44, 0.25);
    ctx.save(); ctx.rotate(0.12);
    P(() => mkRoundRect(ctx, -10, -42, 20, 82, 8), fillMain(-10, -42, 10, 40));
    ctx.save(); mkRoundRect(ctx, -10, -42, 20, 82, 8); ctx.clip();
    ctx.fillStyle = mkbCyl(ctx, -10, 10, "#808080"); ctx.globalAlpha = 0.25; ctx.globalCompositeOperation = "multiply"; ctx.fillRect(-10, -42, 20, 82); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    // little painted dots and a vine
    for (let y = -6; y < 34; y += 6) { ctx.beginPath(); ctx.arc(0, y, 1.6, 0, Math.PI * 2); ctx.fillStyle = mkbA(isMetal(acc) ? mkbMetalSet(acc)[1] : acc, 0.9); ctx.fill(); }
    ctx.restore();
    ctx.font = 'bold 20px "Times New Roman", serif'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = mkbA("#000000", 0.35); ctx.fillText("ש", 0.6, -21.4); ctx.fillStyle = isMetal(acc) ? met(-6, -30, 6, -14, acc) : acc; ctx.fillText("ש", 0, -22);
    for (const y of [-38, 36]) { ctx.beginPath(); ctx.arc(0, y, 1.8, 0, Math.PI * 2); ctx.fillStyle = "#6a6a70"; ctx.fill(); }
    mkbShine(ctx, -5, 0, 1.6, 18, 0, 0.35);
    ctx.restore();
    return;
  }
  case "hamsa": {
    mkbShadow(ctx, 28, 44, 0.25);
    ctx.strokeStyle = "#8a6a4a"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-10, -48); ctx.lineTo(0, -38); ctx.lineTo(10, -48); ctx.stroke();
    mkbHamsa(ctx, -1, 6, 46); ctx.fillStyle = mkbTone(isMetal(main) ? mkbMetalSet(main)[3] : main, -0.4); ctx.save(); ctx.translate(1.5, 2.5); ctx.fill(); ctx.restore();
    mkbHamsa(ctx, -1, 6, 46); ctx.fillStyle = isMetal(main) ? met(-30, -40, 30, 45) : mkbBall(ctx, -6, -8, 56, main); ctx.fill(); mkbLine(ctx, 1.4);
    ctx.save(); mkbHamsa(ctx, -1, 6, 46); ctx.clip();
    ctx.strokeStyle = isMetal(acc) ? mkbMetalSet(acc)[1] : acc; ctx.lineWidth = 1.6; mkbHamsa(ctx, -1, 8, 38); ctx.stroke();
    ctx.fillStyle = "#ffffff"; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-14 + i * 7, -10 + Math.abs(i - 2) * 2, 1.6, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    mkbEye(ctx, 2, 15, 10);
    mkbShine(ctx, -18, -14, 3, 9, 0.1, 0.4);
    return;
  }
  case "evileye": {
    mkbShadow(ctx, 30, 44, 0.25);
    ctx.strokeStyle = "#c8303a"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(0, -32); ctx.stroke();
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0, -44 + i * 4, 2, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 0, -44 + i * 4, 2, "#2a6ad8"); ctx.fill(); }
    ctx.beginPath(); ctx.arc(0, 4, 36, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 0, 4, 36, main); ctx.fill(); mkbLine(ctx, 1.4);
    mkbEye(ctx, 0, 4, 34);
    ctx.beginPath(); ctx.arc(0, 4, 36, 0, Math.PI * 2); ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 1.4; ctx.stroke();
    mkbSparkle(ctx, -18, -14, 6);
    return;
  }
  case "clock": {
    mkbShadow(ctx, 30, 44, 0.25);
    for (const k of [-1, 1]) { ctx.strokeStyle = "#3a3a40"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(k * 18, 26); ctx.lineTo(k * 24, 40); ctx.stroke(); }
    for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 22, -30); ctx.rotate(k * 0.6); ctx.beginPath(); ctx.arc(0, 0, 10, Math.PI, 0); ctx.closePath(); ctx.fillStyle = met(-10, -10, 10, 0, "silver"); ctx.fill(); mkbLine(ctx, 1.1); ctx.restore(); }
    ctx.strokeStyle = "#5a5a60"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-14, -40); ctx.quadraticCurveTo(0, -46, 14, -40); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 2, 32, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, 0, 2, 32, main); ctx.fill(); mkbLine(ctx, 1.4);
    ctx.beginPath(); ctx.arc(0, 2, 25, 0, Math.PI * 2); ctx.fillStyle = "#fbf8f0"; ctx.fill(); mkbLine(ctx, 1.1);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.strokeStyle = "#2a2a30"; ctx.lineWidth = i % 3 ? 1 : 2.2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 20, 2 + Math.sin(a) * 20); ctx.lineTo(Math.cos(a) * 23, 2 + Math.sin(a) * 23); ctx.stroke(); }
    ctx.strokeStyle = "#2a2a30"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(9, -8); ctx.stroke(); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(-4, -17); ctx.stroke();
    ctx.strokeStyle = "#d8303a"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(14, 12); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 2, 2, 0, Math.PI * 2); ctx.fillStyle = "#2a2a30"; ctx.fill();
    mkbShine(ctx, -12, -12, 9, 4, -0.7, 0.45);
    return;
  }
  case "watch": {
    mkbShadow(ctx, 22, 44, 0.25);
    const strap = M(1, "#6a3a1a");
    for (const y of [-44, 20]) { mkRoundRect(ctx, -12, y, 24, 24, 3); ctx.fillStyle = mkbLin(ctx, -12, 0, 12, 0, [[0, mkbTone(strap, -0.2)], [0.4, mkbTone(strap, 0.2)], [1, mkbTone(strap, -0.3)]]); ctx.fill(); mkbLine(ctx, 1.1); }
    mkbStitch(ctx, [[-9, -42], [-9, -24]], mkbA("#f2e0c0", 0.6)); mkbStitch(ctx, [[9, -42], [9, -24]], mkbA("#f2e0c0", 0.6));
    for (let y = 26; y < 42; y += 5) { ctx.beginPath(); ctx.arc(0, y, 1.2, 0, Math.PI * 2); ctx.fillStyle = "#2a1a0a"; ctx.fill(); }
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fillStyle = met(-22, -22, 22, 22); ctx.fill(); mkbLine(ctx, 1.3);
    P(() => mkRoundRect(ctx, 21, -3, 5, 6, 1.5), met(21, -3, 26, 3), 0.9);
    ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.fillStyle = "#fbf8f0"; ctx.fill(); mkbLine(ctx, 1);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.fillStyle = "#2a2a30"; ctx.beginPath(); ctx.arc(Math.cos(a) * 14, Math.sin(a) * 14, i % 3 ? 0.7 : 1.3, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = "#2a2a30"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(6, -7); ctx.stroke(); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-2, -12); ctx.stroke();
    mkbShine(ctx, -8, -9, 7, 3, -0.7, 0.55);
    return;
  }
  case "camera": {
    mkbShadow(ctx, 42, 36, 0.25);
    P(() => mkRoundRect(ctx, -26, -30, 16, 8, 2), met(-26, -30, -10, -22, "silver"), 1);
    P(() => mkRoundRect(ctx, -42, -24, 84, 52, 6), mkbVert(ctx, -24, 28, main));
    ctx.fillStyle = mkbA("#000000", 0.25); for (let y = -16; y < 22; y += 3) ctx.fillRect(-40, y, 80, 1);
    P(() => mkRoundRect(ctx, -42, -24, 84, 9, 4), met(-42, -24, 42, -15, "silver"), 1);
    P(() => mkRoundRect(ctx, 22, -32, 12, 8, 2), met(22, -32, 34, -24, "silver"), 1);
    ctx.beginPath(); ctx.arc(0, 4, 21, 0, Math.PI * 2); ctx.fillStyle = met(-21, -17, 21, 25, "steel"); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.beginPath(); ctx.arc(0, 4, 15, 0, Math.PI * 2); ctx.fillStyle = "#14161c"; ctx.fill();
    const lg = ctx.createRadialGradient(-4, 0, 1, 0, 4, 13); lg.addColorStop(0, "#6a8ad8"); lg.addColorStop(0.4, "#2a3a6a"); lg.addColorStop(1, "#0a0c14");
    ctx.beginPath(); ctx.arc(0, 4, 12, 0, Math.PI * 2); ctx.fillStyle = lg; ctx.fill();
    mkbShine(ctx, -5, -2, 4, 2.4, -0.6, 0.8); ctx.beginPath(); ctx.arc(5, 9, 1.6, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.fill();
    mkRoundRect(ctx, 28, -14, 10, 7, 1.5); ctx.fillStyle = "#e8f0ff"; ctx.fill(); mkbLine(ctx, 0.8);
    return;
  }
  case "radio": {
    mkbShadow(ctx, 40, 38, 0.25);
    ctx.strokeStyle = "#9aa0a8"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(24, -20); ctx.lineTo(40, -46); ctx.stroke(); ctx.beginPath(); ctx.arc(40, -46, 1.8, 0, Math.PI * 2); ctx.fillStyle = "#9aa0a8"; ctx.fill();
    P(() => mkRoundRect(ctx, -40, -22, 80, 54, 8), mkbVert(ctx, -22, 32, main));
    P(() => mkRoundRect(ctx, -34, -14, 40, 40, 4), mkbLin(ctx, 0, -14, 0, 26, [[0, "#f2e6cc"], [1, "#c8b890"]]), 1);
    ctx.fillStyle = "rgba(60,40,20,0.45)"; for (let y = -10; y < 24; y += 3.4) for (let x = -30; x < 4; x += 3.4) { ctx.beginPath(); ctx.arc(x, y, 0.9, 0, Math.PI * 2); ctx.fill(); }
    P(() => mkRoundRect(ctx, 12, -14, 22, 12, 2), "#f8eec8", 1);
    ctx.strokeStyle = "#5a4a3a"; ctx.lineWidth = mkbLW(0.6); for (let x = 14; x < 33; x += 2) { ctx.beginPath(); ctx.moveTo(x, -6); ctx.lineTo(x, x % 4 ? -4 : -3); ctx.stroke(); } ctx.strokeStyle = "#d8303a"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(22, -13); ctx.lineTo(22, -3); ctx.stroke();
    for (const x of [16, 30]) { ctx.beginPath(); ctx.arc(x, 14, 5, 0, Math.PI * 2); ctx.fillStyle = met(x - 5, 9, x + 5, 19, "silver"); ctx.fill(); mkbLine(ctx, 1); }
    return;
  }
  case "phone": {
    // an old rotary telephone
    mkbShadow(ctx, 40, 40, 0.25);
    P(() => { ctx.beginPath(); ctx.moveTo(-30, 36); ctx.lineTo(30, 36); ctx.quadraticCurveTo(34, 36, 32, 30); ctx.lineTo(24, -6); ctx.lineTo(-24, -6); ctx.lineTo(-32, 30); ctx.quadraticCurveTo(-34, 36, -30, 36); ctx.closePath(); }, mkbVert(ctx, -6, 36, main));
    ctx.beginPath(); ctx.arc(0, 16, 15, 0, Math.PI * 2); ctx.fillStyle = "#f6f2e8"; ctx.fill(); mkbLine(ctx, 1.1);
    for (let i = 0; i < 10; i++) { const a = -Math.PI * 0.35 + i * Math.PI * 0.15; ctx.beginPath(); ctx.arc(Math.cos(a) * 10.5, 16 + Math.sin(a) * 10.5, 2.4, 0, Math.PI * 2); ctx.fillStyle = "#3a3a40"; ctx.fill(); }
    ctx.beginPath(); ctx.arc(0, 16, 5, 0, Math.PI * 2); ctx.fillStyle = mkbTone(main, 0.3); ctx.fill();
    P(() => { ctx.beginPath(); ctx.moveTo(-40, -14); ctx.quadraticCurveTo(-36, -26, -26, -24); ctx.quadraticCurveTo(0, -32, 26, -24); ctx.quadraticCurveTo(36, -26, 40, -14); ctx.quadraticCurveTo(34, -6, 28, -12); ctx.quadraticCurveTo(0, -18, -28, -12); ctx.quadraticCurveTo(-34, -6, -40, -14); ctx.closePath(); }, mkbVert(ctx, -30, -6, mkbTone(main, 0.1)));
    mkbShine(ctx, -12, -24, 10, 1.6, -0.05, 0.4);
    ctx.strokeStyle = mkbTone(main, -0.3); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-32, 30); for (let i = 0; i < 8; i++) ctx.arc(-36 - i * 1.2, 34 + i * 1.5, 2, -Math.PI / 2, Math.PI * 1.5); ctx.stroke();
    return;
  }
  case "glasses": {
    mkbShadow(ctx, 40, 22, 0.2);
    ctx.strokeStyle = mkbTone(col(main), -0.15); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-40, -6); ctx.lineTo(-24, 8); ctx.moveTo(40, -6); ctx.lineTo(24, 8); ctx.stroke();
    for (const k of [-1, 1]) {
      ctx.beginPath(); ctx.arc(k * 19, 2, 15, 0, Math.PI * 2); ctx.fillStyle = "rgba(210,235,250,0.35)"; ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(k * 19, 2, 15, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.beginPath(); ctx.moveTo(k * 19 - 10, -14); ctx.lineTo(k * 19 - 4, -14); ctx.lineTo(k * 19 - 14, 18); ctx.lineTo(k * 19 - 20, 18); ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.arc(k * 19, 2, 15, 0, Math.PI * 2); ctx.strokeStyle = isMetal(main) ? met(-34, -13, 34, 17) : main; ctx.lineWidth = 3; ctx.stroke(); mkbLine(ctx, 0.6);
    }
    ctx.beginPath(); ctx.moveTo(-5, -2); ctx.quadraticCurveTo(0, -8, 5, -2); ctx.strokeStyle = isMetal(main) ? met(-5, -8, 5, -2) : main; ctx.lineWidth = 2.6; ctx.stroke();
    return;
  }
  case "bell": {
    mkbShadow(ctx, 30, 42, 0.25);
    P(() => mkRoundRect(ctx, -5, -44, 10, 24, 4), mkbCyl(ctx, -5, 5, M(1, "#6a3a1a")));
    P(() => { ctx.beginPath(); ctx.moveTo(-8, -20); ctx.bezierCurveTo(-24, -16, -18, 20, -34, 30); ctx.quadraticCurveTo(0, 38, 34, 30); ctx.bezierCurveTo(18, 20, 24, -16, 8, -20); ctx.closePath(); }, met(-34, -20, 34, 34));
    mkEllipse(ctx, 0, 31, 33, 6); ctx.fillStyle = mkbMetalSet(isMetal(main) ? main : "brass")[3]; ctx.fill();
    ctx.beginPath(); ctx.arc(4, 36, 5, 0, Math.PI * 2); ctx.fillStyle = met(-1, 31, 9, 41); ctx.fill(); mkbLine(ctx, 0.9);
    mkbShine(ctx, -12, 2, 3, 14, 0.3, 0.5); mkbSparkle(ctx, -14, -6, 4);
    return;
  }
  case "compass": {
    mkbShadow(ctx, 36, 40, 0.25);
    ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.fillStyle = met(-38, -38, 38, 38); ctx.fill(); mkbLine(ctx, 1.4);
    P(() => { ctx.beginPath(); ctx.arc(0, -40, 5, 0, Math.PI * 2); }, met(-5, -45, 5, -35), 1);
    ctx.beginPath(); ctx.arc(0, 0, 31, 0, Math.PI * 2); ctx.fillStyle = "#f6efdc"; ctx.fill(); mkbLine(ctx, 1);
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; ctx.strokeStyle = "#5a4a3a"; ctx.lineWidth = i % 4 ? 0.6 : 1.4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 26, Math.sin(a) * 26); ctx.lineTo(Math.cos(a) * 30, Math.sin(a) * 30); ctx.stroke(); }
    mkbStar(ctx, 0, 0, 22, 5, 4, -Math.PI / 2); ctx.fillStyle = "rgba(90,74,58,0.25)"; ctx.fill();
    for (const [ch, a] of [["N", -Math.PI / 2], ["E", 0], ["S", Math.PI / 2], ["W", Math.PI]]) mkbText(ctx, ch, Math.cos(a) * 20, Math.sin(a) * 20, 6, "#3a2a1a", "bold");
    ctx.save(); ctx.rotate(0.35); mkbPoly(ctx, [[0, -24], [4, 0], [-4, 0]]); ctx.fillStyle = "#d8303a"; ctx.fill(); mkbPoly(ctx, [[0, 24], [4, 0], [-4, 0]]); ctx.fillStyle = "#e8e8f0"; ctx.fill(); mkbLine(ctx, 0.8); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, Math.PI * 2); ctx.fillStyle = met(-3, -3, 3, 3); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, 31, 0, Math.PI * 2); ctx.fillStyle = mkbLin(ctx, -31, -31, 31, 31, [[0, "rgba(255,255,255,0.35)"], [0.4, "rgba(255,255,255,0)"]]); ctx.fill();
    return;
  }
  case "teapot": case "coffeepot": case "kettle": {
    mkbShadow(ctx, 32, 42, 0.25);
    const fill = (x0, y0, x1, y1) => isMetal(main) ? met(x0, y0, x1, y1) : mkbCyl(ctx, x0, x1, main);
    if (type === "coffeepot") {
      // a dallah: the Arab coffee pot with a long beak
      P(() => { ctx.beginPath(); ctx.moveTo(14, -14); ctx.quadraticCurveTo(30, -18, 34, -40); ctx.lineTo(44, -42); ctx.quadraticCurveTo(36, -36, 30, -8); ctx.closePath(); }, fill(14, -42, 44, -8));
      ctx.beginPath(); ctx.moveTo(-14, -18); ctx.bezierCurveTo(-36, -18, -36, 22, -18, 20); ctx.strokeStyle = mkbMetalSet(isMetal(main) ? main : "brass")[3]; ctx.lineWidth = 4.6; ctx.stroke(); ctx.strokeStyle = isMetal(main) ? mkbMetalSet(main)[1] : main; ctx.lineWidth = 3; ctx.stroke();
      const prof = [[-26, 9], [-14, 7], [-4, 9], [4, 18], [18, 24], [30, 20], [38, 16], [40, 17]];
      P(() => mkbLathe(ctx, prof, 0.2), fill(-24, -26, 24, 40));
      ctx.save(); mkbLathe(ctx, prof, 0.2); ctx.clip(); for (const y of [-12, 4, 30]) { ctx.fillStyle = mkbA(mkbMetalSet(isMetal(main) ? main : "brass")[3], 0.5); ctx.fillRect(-30, y, 60, 1.4); } ctx.restore();
      P(() => { ctx.beginPath(); ctx.moveTo(-10, -26); ctx.quadraticCurveTo(-8, -38, 0, -40); ctx.quadraticCurveTo(8, -38, 10, -26); ctx.closePath(); }, fill(-10, -40, 10, -26));
      ctx.beginPath(); ctx.arc(0, -44, 3.6, 0, Math.PI * 2); ctx.fillStyle = met(-4, -48, 4, -40, isMetal(main) ? main : "brass"); ctx.fill(); mkbLine(ctx, 0.9);
      mkbSparkle(ctx, -12, 14, 4);
      return;
    }
    const kettle = type === "kettle";
    // spout and handle, then the round body and its lid
    P(() => { ctx.beginPath(); ctx.moveTo(18, 4); ctx.quadraticCurveTo(32, 0, 40, -18); ctx.lineTo(45, -16); ctx.quadraticCurveTo(38, 6, 22, 18); ctx.closePath(); }, fill(18, -18, 45, 18));
    if (kettle) { ctx.beginPath(); ctx.moveTo(-18, -16); ctx.bezierCurveTo(-18, -44, 18, -44, 18, -16); ctx.strokeStyle = "#2a2a30"; ctx.lineWidth = 5.4; ctx.stroke(); ctx.strokeStyle = "#4a4a52"; ctx.lineWidth = 3.4; ctx.stroke(); }
    else { ctx.beginPath(); ctx.moveTo(-22, -8); ctx.bezierCurveTo(-40, -10, -40, 20, -22, 18); ctx.strokeStyle = isMetal(main) ? mkbMetalSet(main)[3] : mkbTone(main, -0.4); ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = isMetal(main) ? mkbMetalSet(main)[1] : main; ctx.lineWidth = 3.2; ctx.stroke(); }
    const prof = kettle ? [[-16, 16], [-10, 24], [6, 30], [22, 28], [34, 24], [36, 24]] : [[-18, 10], [-10, 20], [4, 27], [20, 24], [32, 14], [36, 15]];
    P(() => mkbLathe(ctx, prof, 0.2), fill(-30, -18, 30, 38));
    if (!isMetal(main)) { ctx.save(); mkbLathe(ctx, prof, 0.2); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.9)"; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-16 + i * 8, 10, 2, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }
    P(() => { ctx.beginPath(); ctx.moveTo(-13, -16); ctx.quadraticCurveTo(-10, kettle ? -24 : -34, 0, kettle ? -24 : -38); ctx.quadraticCurveTo(10, kettle ? -24 : -34, 13, -16); ctx.closePath(); }, fill(-13, -38, 13, -16));
    ctx.beginPath(); ctx.arc(0, kettle ? -26 : -40, 3.4, 0, Math.PI * 2); ctx.fillStyle = kettle ? "#2a2a30" : met(-3, -44, 3, -36); ctx.fill(); mkbLine(ctx, 0.9);
    mkbShine(ctx, -14, 6, 3, 10, 0.2, 0.5);
    return;
  }
  case "spoon": {
    mkbShadow(ctx, 36, 34, 0.22);
    ctx.save(); ctx.rotate(-0.7);
    P(() => { ctx.beginPath(); ctx.moveTo(-8, 0); ctx.bezierCurveTo(-30, 14, -40, -14, -22, -14); ctx.bezierCurveTo(-12, -14, -8, -4, -6, -1.5); ctx.lineTo(36, -3.5); ctx.quadraticCurveTo(44, 0, 36, 4); ctx.closePath(); }, met(-38, -14, 44, 12));
    mkEllipse(ctx, -21, 0, 10, 7.5, 0.1); ctx.fillStyle = mkbA(mkbMetalSet(isMetal(main) ? main : "silver")[3], 0.3); ctx.fill();
    mkbShine(ctx, -24, -4, 5, 2, 0.1, 0.7);
    ctx.restore(); mkbSparkle(ctx, 10, -8, 4);
    return;
  }
  case "scissors": {
    mkbShadow(ctx, 36, 36, 0.22);
    ctx.save(); ctx.rotate(-0.5);
    for (const k of [-1, 1]) {
      ctx.save(); ctx.rotate(k * 0.22);
      P(() => { ctx.beginPath(); ctx.moveTo(-2, -2.5 * k); ctx.lineTo(44, -0.5 * k); ctx.lineTo(-2, 3 * k); ctx.closePath(); }, met(-2, -4, 44, 4, "steel"), 1.1);
      ctx.beginPath(); ctx.ellipse(-22, 0, 13, 8, 0, 0, Math.PI * 2); ctx.moveTo(-14, 0); ctx.ellipse(-22, 0, 8, 4, 0, 0, Math.PI * 2, true);
      ctx.fillStyle = mkbBall(ctx, -22, 0, 13, col(main)); ctx.fill("evenodd"); mkbLine(ctx, 1.1);
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, Math.PI * 2); ctx.fillStyle = met(-3, -3, 3, 3, "silver"); ctx.fill(); mkbLine(ctx, 0.8);
    ctx.restore();
    return;
  }
  case "umbrella": {
    mkbShadow(ctx, 36, 44, 0.22);
    ctx.strokeStyle = "#3a3a40"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(0, -36); ctx.lineTo(0, 32); ctx.arc(-6, 32, 6, 0, Math.PI); ctx.stroke();
    const can = () => { ctx.beginPath(); ctx.moveTo(-44, 0); ctx.quadraticCurveTo(-40, -38, 0, -40); ctx.quadraticCurveTo(40, -38, 44, 0); for (let i = 0; i < 6; i++) { const x = 44 - i * 88 / 6; ctx.quadraticCurveTo(x - 88 / 12, -9, x - 88 / 6, 0); } ctx.closePath(); };
    can(); ctx.fillStyle = col(main); ctx.fill();
    ctx.save(); can(); ctx.clip();
    for (let i = 0; i < 6; i++) if (i % 2) { const x = 44 - i * 88 / 6; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(x, 0); ctx.lineTo(x - 88 / 6, 0); ctx.closePath(); ctx.fillStyle = acc === "#e8b030" ? "#ffffff" : col(acc); ctx.fill(); }
    ctx.fillStyle = mkbLin(ctx, -44, 0, 44, 0, [[0, "rgba(0,0,0,0.3)"], [0.35, "rgba(255,255,255,0.2)"], [1, "rgba(0,0,0,0.35)"]]); ctx.fillRect(-46, -42, 92, 44);
    ctx.restore(); can(); mkbLine(ctx, 1.3);
    ctx.beginPath(); ctx.arc(0, -42, 2.4, 0, Math.PI * 2); ctx.fillStyle = "#3a3a40"; ctx.fill();
    return;
  }
  case "fan": {
    mkbShadow(ctx, 36, 38, 0.22);
    const n = 9;
    ctx.save(); ctx.translate(0, 30);
    for (let i = 0; i < n; i++) { const a = -Math.PI * 0.92 + i * (Math.PI * 0.84) / (n - 1); ctx.strokeStyle = "#5a3a20"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 26, Math.sin(a) * 26); ctx.stroke(); }
    for (let i = 0; i < n - 1; i++) {
      const a0 = -Math.PI * 0.92 + i * (Math.PI * 0.84) / (n - 1), a1 = a0 + (Math.PI * 0.84) / (n - 1);
      ctx.beginPath(); ctx.moveTo(Math.cos(a0) * 22, Math.sin(a0) * 22); ctx.lineTo(Math.cos(a0) * 54, Math.sin(a0) * 54); ctx.lineTo(Math.cos(a1) * 54, Math.sin(a1) * 54); ctx.lineTo(Math.cos(a1) * 22, Math.sin(a1) * 22); ctx.closePath();
      ctx.fillStyle = i % 2 ? col(main) : mkbTone(col(main), -0.18); ctx.fill(); mkbLine(ctx, 0.8);
    }
    for (let i = 0; i < 4; i++) { const a = -Math.PI * 0.82 + i * 0.6; mkbRosette(ctx, Math.cos(a) * 40, Math.sin(a) * 40, 5, 5, col(acc), col(acc), "#ffffff", null); }
    ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fillStyle = met(-3, -3, 3, 3, "gold"); ctx.fill();
    ctx.restore();
    return;
  }
  case "mirror": {
    // an oval hand mirror with a fancy frame and handle
    mkbShadow(ctx, 26, 44, 0.22);
    P(() => { ctx.beginPath(); ctx.moveTo(-5, 20); ctx.quadraticCurveTo(-3, 30, -6, 40); ctx.quadraticCurveTo(0, 46, 6, 40); ctx.quadraticCurveTo(3, 30, 5, 20); ctx.closePath(); }, met(-6, 20, 6, 46));
    mkEllipse(ctx, 0, -12, 28, 34); ctx.fillStyle = met(-28, -46, 28, 22); ctx.fill(); mkbLine(ctx, 1.3);
    const ms = mkbMetalSet(isMetal(main) ? main : "silver");
    ctx.fillStyle = ms[0]; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; ctx.beginPath(); ctx.arc(Math.cos(a) * 25, -12 + Math.sin(a) * 31, 1.4, 0, Math.PI * 2); ctx.fill(); }
    mkEllipse(ctx, 0, -12, 21, 27); ctx.fillStyle = mkbLin(ctx, -21, -39, 21, 15, [[0, "#f4fafd"], [0.45, "#b4c8da"], [1, "#6a82a0"]]); ctx.fill(); mkbLine(ctx, 1);
    ctx.save(); mkEllipse(ctx, 0, -12, 21, 27); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.beginPath(); ctx.moveTo(-14, 4); ctx.lineTo(2, -40); ctx.lineTo(10, -40); ctx.lineTo(-6, 4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-2, 10); ctx.lineTo(12, -30); ctx.lineTo(15, -30); ctx.lineTo(1, 10); ctx.fill(); ctx.restore();
    mkbRosette(ctx, 0, -42, 5, 6, ms[1], ms[1], col(acc === "#e8b030" ? "#c8304a" : acc), mkbA(ms[3], 0.6));
    mkbSparkle(ctx, 12, -26, 4);
    return;
  }
  case "magnifier": {
    mkbShadow(ctx, 30, 42, 0.22);
    ctx.save(); ctx.rotate(-0.5);
    P(() => mkRoundRect(ctx, -5, 18, 10, 30, 4), type === "magnifier" ? mkbCyl(ctx, -5, 5, "#5a3a20") : met(-5, 18, 5, 48));
    ctx.beginPath(); ctx.arc(0, -8, 28, 0, Math.PI * 2); ctx.fillStyle = met(-28, -36, 28, 20); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.beginPath(); ctx.arc(0, -8, 22, 0, Math.PI * 2);
    ctx.fillStyle = type === "mirror" ? mkbLin(ctx, -22, -30, 22, 14, [[0, "#eef6fb"], [0.5, "#b8cad8"], [1, "#7a90a8"]]) : "rgba(215,240,255,0.45)"; ctx.fill(); mkbLine(ctx, 1);
    ctx.save(); ctx.beginPath(); ctx.arc(0, -8, 22, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.beginPath(); ctx.moveTo(-16, 10); ctx.lineTo(0, -32); ctx.lineTo(8, -32); ctx.lineTo(-8, 10); ctx.fill(); ctx.restore();
    ctx.restore();
    return;
  }
  case "padlock": {
    mkbShadow(ctx, 28, 42, 0.25);
    ctx.beginPath(); ctx.moveTo(-16, -2); ctx.lineTo(-16, -22); ctx.arc(0, -22, 16, Math.PI, 0); ctx.lineTo(16, -8);
    ctx.strokeStyle = "#4a4e56"; ctx.lineWidth = 8; ctx.stroke(); ctx.strokeStyle = met(-16, -38, 16, -2, "steel"); ctx.lineWidth = 6; ctx.stroke();
    P(() => mkRoundRect(ctx, -28, -6, 56, 44, 7), met(-28, -6, 28, 38));
    ctx.beginPath(); ctx.arc(0, 12, 5, 0, Math.PI * 2); ctx.fillStyle = "#2a1a0a"; ctx.fill(); ctx.fillRect(-2, 12, 4, 12);
    mkbShine(ctx, -18, 4, 4, 10, 0.1, 0.4);
    return;
  }
  case "binoculars": {
    mkbShadow(ctx, 40, 38, 0.25);
    for (const k of [-1, 1]) {
      P(() => mkRoundRect(ctx, k * 18 - 13, -30, 26, 44, 6), mkbCyl(ctx, k * 18 - 13, k * 18 + 13, col(main)));
      ctx.fillStyle = mkbA("#000000", 0.3); for (let y = -24; y < 10; y += 3) ctx.fillRect(k * 18 - 12, y, 24, 1);
      ctx.beginPath(); ctx.ellipse(k * 18, 22, 15, 8, 0, 0, Math.PI * 2); ctx.fillStyle = met(k * 18 - 15, 14, k * 18 + 15, 30, "steel"); ctx.fill(); mkbLine(ctx, 1.1);
      ctx.beginPath(); ctx.ellipse(k * 18, 22, 11, 5.5, 0, 0, Math.PI * 2); const g = ctx.createRadialGradient(k * 18 - 3, 20, 1, k * 18, 22, 11); g.addColorStop(0, "#7a9ad8"); g.addColorStop(1, "#0e1220"); ctx.fillStyle = g; ctx.fill();
      mkbShine(ctx, k * 18 - 4, 20, 3, 1.4, 0, 0.7);
    }
    P(() => mkRoundRect(ctx, -6, -22, 12, 20, 3), met(-6, -22, 6, -2, "steel"), 1);
    return;
  }
  case "flag": {
    mkbShadow(ctx, 18, 46, 0.2, -26);
    ctx.fillStyle = mkbCyl(ctx, -34, -30, "#b8bcc4"); ctx.fillRect(-34, -44, 4, 90); mkbLine(ctx, 0.8);
    ctx.beginPath(); ctx.arc(-32, -45, 3.4, 0, Math.PI * 2); ctx.fillStyle = met(-35, -48, -29, -42, "gold"); ctx.fill();
    const wave = () => { ctx.beginPath(); ctx.moveTo(-30, -40); ctx.bezierCurveTo(-10, -48, 10, -32, 42, -40); ctx.lineTo(42, 6); ctx.bezierCurveTo(10, 14, -10, -2, -30, 6); ctx.closePath(); };
    wave(); ctx.fillStyle = "#ffffff"; ctx.fill();
    ctx.save(); wave(); ctx.clip();
    if (art.c && art.c.length >= 2) { const n = art.c.length; art.c.forEach((cc, i) => { ctx.fillStyle = cc; ctx.fillRect(-32, -50 + i * 60 / n, 80, 60 / n + 0.5); }); }
    else {
      // the flag of Israel
      ctx.fillStyle = "#1f4fb8"; ctx.fillRect(-32, -38, 80, 6); ctx.fillRect(-32, -4, 80, 6);
      ctx.strokeStyle = "#1f4fb8"; mkbDavid(ctx, 6, -18, 9, 2.2);
    }
    ctx.fillStyle = mkbLin(ctx, -30, 0, 42, 0, [[0, "rgba(0,0,0,0.12)"], [0.3, "rgba(255,255,255,0.2)"], [0.55, "rgba(0,0,0,0.15)"], [0.8, "rgba(255,255,255,0.15)"], [1, "rgba(0,0,0,0.1)"]]); ctx.fillRect(-32, -50, 80, 60);
    ctx.restore(); wave(); mkbLine(ctx, 1.2);
    return;
  }
  case "sign": {
    mkbShadow(ctx, 32, 44, 0.22);
    const Wd = mkbWood({ wood: art.wood || "oak" });
    ctx.strokeStyle = "#3a3a40"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-24, -42); ctx.lineTo(-20, -24); ctx.moveTo(24, -42); ctx.lineTo(20, -24); ctx.stroke();
    ctx.fillStyle = "#4a4a52"; ctx.fillRect(-40, -46, 80, 4);
    const board = () => mkRoundRect(ctx, -40, -24, 80, 46, 5);
    ctx.save(); ctx.translate(1.5, 2.5); board(); ctx.fillStyle = mkbTone(Wd.dark, -0.4); ctx.fill(); ctx.restore();
    if (art.c) { board(); ctx.fillStyle = mkbVert(ctx, -24, 22, main); ctx.fill(); mkbLine(ctx, 1.3); }
    else mkbWoodFace(ctx, board, Wd, [-40, -24, 80, 46], 0, 0.05, rand);
    mkRoundRect(ctx, -35, -19, 70, 36, 3); ctx.strokeStyle = mkbA(art.c ? "#ffffff" : Wd.dark, 0.6); ctx.lineWidth = 1.2; ctx.stroke();
    const t = art.text || "";
    if (t) mkbText(ctx, t, 0, -1, t.length > 6 ? 11 : 15, art.c ? "#ffffff" : "#3a2410", "bold");
    else { mkbPoly(ctx, [[-22, -6], [8, -6], [8, -13], [24, -1], [8, 11], [8, 4], [-22, 4]]); ctx.fillStyle = art.c ? "#ffffff" : "#c8403a"; ctx.fill(); mkbLine(ctx, 1); }
    return;
  }
  case "trophy": {
    mkbShadow(ctx, 30, 44, 0.25);
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 20, -30); ctx.bezierCurveTo(k * 40, -30, k * 38, -4, k * 14, -2); ctx.strokeStyle = mkbMetalSet(isMetal(main) ? main : "gold")[3]; ctx.lineWidth = 5.4; ctx.stroke(); ctx.strokeStyle = met(-40, -30, 40, 0); ctx.lineWidth = 3.6; ctx.stroke(); }
    P(() => { ctx.beginPath(); ctx.moveTo(-24, -38); ctx.lineTo(24, -38); ctx.bezierCurveTo(24, -6, 12, 6, 4, 8); ctx.lineTo(-4, 8); ctx.bezierCurveTo(-12, 6, -24, -6, -24, -38); ctx.closePath(); }, met(-24, -38, 24, 8));
    mkEllipse(ctx, 0, -38, 24, 4.5); ctx.fillStyle = mkbMetalSet(isMetal(main) ? main : "gold")[3]; ctx.fill();
    P(() => mkRoundRect(ctx, -4, 6, 8, 14, 1.5), met(-4, 6, 4, 20));
    P(() => mkRoundRect(ctx, -16, 20, 32, 8, 2), met(-16, 20, 16, 28));
    P(() => mkRoundRect(ctx, -22, 28, 44, 12, 2), mkbVert(ctx, 28, 40, "#3a2a22"));
    mkRoundRect(ctx, -10, 31, 20, 6, 1); ctx.fillStyle = met(-10, 31, 10, 37, "gold"); ctx.fill();
    mkbStar(ctx, 0, -20, 8, 3.5, 5); ctx.fillStyle = mkbA("#ffffff", 0.55); ctx.fill();
    mkbShine(ctx, -13, -24, 3, 10, 0.2, 0.55);
    return;
  }
  case "medal": {
    mkbShadow(ctx, 24, 44, 0.25);
    const rc = M(1, "#2a5fb8");
    for (const k of [-1, 1]) { mkbPoly(ctx, [[k * 4, -46], [k * 22, -46], [k * 8, 6], [k * -6, 6]].map((p) => [p[0], p[1]])); ctx.fillStyle = k < 0 ? rc : mkbTone(rc, -0.2); ctx.fill(); mkbLine(ctx, 1); }
    ctx.fillStyle = "#ffffff"; mkbPoly(ctx, [[-10, -46], [-4, -46], [2, 2], [-4, 2]]); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 18, 22, 0, Math.PI * 2); ctx.fillStyle = met(-22, -4, 22, 40); ctx.fill(); mkbLine(ctx, 1.4);
    ctx.beginPath(); ctx.arc(0, 18, 16, 0, Math.PI * 2); ctx.strokeStyle = mkbA(mkbMetalSet(isMetal(main) ? main : "gold")[3], 0.6); ctx.lineWidth = 1.4; ctx.stroke();
    mkbStar(ctx, 0, 18, 11, 4.6, 5); ctx.fillStyle = mkbMetalSet(isMetal(main) ? main : "gold")[0]; ctx.fill(); ctx.strokeStyle = mkbA(mkbMetalSet(isMetal(main) ? main : "gold")[3], 0.6); ctx.lineWidth = 1; ctx.stroke();
    mkbSparkle(ctx, -10, 6, 5);
    return;
  }
  case "musicbox": {
    mkbShadow(ctx, 40, 40, 0.25);
    const Wd = mkbWood({ wood: art.wood || "walnut" });
    mkbFit(ctx, 0, 52, 0, 40, 0, 32, 1.1);
    mkbBlock(ctx, Wd, 0, 0, 0, 52, 22, 32, rand);
    // open lid with a mirror, the comb and cylinder inside
    const L = [mkbP(0, 22, 32), mkbP(52, 22, 32), mkbP(52, 46, 36), mkbP(0, 46, 36)];
    mkbPoly(ctx, L); ctx.fillStyle = mkbTone(Wd.base, -0.15); ctx.fill(); mkbLine(ctx, 1.1);
    const Lm = [mkbP(4, 25, 32.5), mkbP(48, 25, 32.5), mkbP(48, 43, 35.5), mkbP(4, 43, 35.5)]; mkbPoly(ctx, Lm); ctx.fillStyle = mkbLin(ctx, Lm[0][0], Lm[2][1], Lm[1][0], Lm[0][1], [[0, "#eef6fb"], [1, "#8aa0b8"]]); ctx.fill();
    const fl = [mkbP(3, 22.1, 3), mkbP(49, 22.1, 3), mkbP(49, 22.1, 29), mkbP(3, 22.1, 29)]; mkbPoly(ctx, fl); ctx.fillStyle = M(1, "#7a1f3a"); ctx.fill();
    const c0 = mkbP(10, 24, 14), c1 = mkbP(40, 24, 14); mkRoundRect(ctx, c0[0], c0[1] - 4, c1[0] - c0[0], 6, 3); ctx.fillStyle = met(c0[0], c0[1] - 4, c1[0], c0[1] + 2, "brass"); ctx.fill(); mkbLine(ctx, 0.8);
    ctx.fillStyle = "#3a2a2a"; for (const [x, y, ch] of [[mkbP(20, 50, 20)[0], mkbP(20, 50, 20)[1], "♪"], [mkbP(38, 56, 20)[0], mkbP(38, 56, 20)[1], "♫"]]) mkbText(ctx, ch, x, y, 12, "#3a2a50", "bold");
    const k0 = mkbP(52, 11, 16); ctx.strokeStyle = met(k0[0], k0[1] - 4, k0[0] + 8, k0[1] + 4, "brass"); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(k0[0], k0[1]); ctx.lineTo(k0[0] + 6, k0[1]); ctx.lineTo(k0[0] + 6, k0[1] - 6); ctx.stroke();
    return;
  }
  case "snowglobe": {
    mkbShadow(ctx, 30, 44, 0.25);
    const Wd = mkbWood({ wood: "walnut" });
    mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.moveTo(-26, 24); ctx.lineTo(26, 24); ctx.lineTo(30, 40); ctx.lineTo(-30, 40); ctx.closePath(); }, Wd, [-30, 24, 60, 16], 0, 0, rand);
    ctx.beginPath(); ctx.arc(0, -4, 30, 0, Math.PI * 2); ctx.fillStyle = mkbLin(ctx, 0, -34, 0, 26, [[0, "#cfe8f8"], [1, "#e8f4fb"]]); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, -4, 30, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = "#ffffff"; mkEllipse(ctx, 0, 22, 32, 10); ctx.fill();
    ctx.fillStyle = M(1, "#3a8a4a"); mkbPoly(ctx, [[-14, 16], [-6, 16], [-10, -2]]); ctx.fill(); mkbPoly(ctx, [[-16, 8], [-4, 8], [-10, -8]]); ctx.fill();
    ctx.fillStyle = "#e8d2a0"; ctx.fillRect(2, 2, 16, 14); mkbPoly(ctx, [[0, 3], [10, -8], [20, 3]]); ctx.fillStyle = "#c8403a"; ctx.fill();
    ctx.fillStyle = "#f2c040"; ctx.fillRect(8, 8, 4, 4);
    ctx.fillStyle = "#ffffff"; for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc((rand() - 0.5) * 56, -30 + rand() * 46, 0.6 + rand() * 1, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, -4, 30, 0, Math.PI * 2); mkbLine(ctx, 1.3, "rgba(60,90,120,0.5)");
    mkbShine(ctx, -14, -18, 6, 12, 0.6, 0.55); mkbSparkle(ctx, 14, -22, 4);
    return;
  }
  case "magnet": {
    mkbShadow(ctx, 30, 42, 0.25);
    ctx.beginPath(); ctx.moveTo(-26, 30); ctx.lineTo(-26, -6); ctx.arc(0, -6, 26, Math.PI, 0); ctx.lineTo(26, 30);
    ctx.strokeStyle = "rgba(30,15,5,0.5)"; ctx.lineWidth = 19; ctx.stroke(); ctx.strokeStyle = mkbCyl(ctx, -34, 34, col(main)); ctx.lineWidth = 17; ctx.stroke();
    for (const k of [-1, 1]) P(() => mkRoundRect(ctx, k * 26 - 8.5, 26, 17, 12, 1.5), met(k * 26 - 8, 26, k * 26 + 8, 38, "silver"));
    ctx.strokeStyle = "rgba(80,80,100,0.5)"; ctx.lineWidth = 1.2; for (const k of [-1, 1]) for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(k * (20 + i * 10), 44); ctx.lineTo(k * (24 + i * 10), 48); ctx.stroke(); }
    mkbShine(ctx, -18, -22, 4, 8, -0.6, 0.45);
    return;
  }
  case "keychain": {
    mkbShadow(ctx, 34, 40, 0.22);
    ctx.beginPath(); ctx.arc(-14, -24, 14, 0, Math.PI * 2); ctx.strokeStyle = "#5a5e66"; ctx.lineWidth = 3.2; ctx.stroke(); ctx.strokeStyle = mkbMetalSet("silver")[1]; ctx.lineWidth = 1.8; ctx.stroke();
    const key = (r, m) => { ctx.save(); ctx.translate(-14, -10); ctx.rotate(r); ctx.beginPath(); ctx.arc(0, 4, 7, 0, Math.PI * 2); ctx.moveTo(3, 4); ctx.arc(0, 4, 3, 0, Math.PI * 2, true); ctx.fillStyle = met(-7, -3, 7, 11, m); ctx.fill("evenodd"); mkbLine(ctx, 1); P(() => { ctx.beginPath(); ctx.moveTo(-2.5, 10); ctx.lineTo(2.5, 10); ctx.lineTo(2.5, 38); ctx.lineTo(-1, 38); ctx.lineTo(-1, 34); ctx.lineTo(-4, 32); ctx.lineTo(-1, 28); ctx.lineTo(-4, 24); ctx.lineTo(-2.5, 20); ctx.closePath(); }, met(-4, 10, 3, 38, m), 1); ctx.restore(); };
    key(0.5, "brass"); key(-0.1, "silver");
    ctx.save(); ctx.translate(14, 6); ctx.rotate(-0.3);
    ctx.strokeStyle = "#8a8f98"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-20, -26); ctx.lineTo(0, -8); ctx.stroke();
    mkbHeart(ctx, 0, 6, 14); ctx.fillStyle = mkbBall(ctx, -4, 0, 18, col(acc === "#e8b030" ? "#e84a6a" : acc)); ctx.fill(); mkbLine(ctx, 1.1);
    mkbShine(ctx, -5, -1, 4, 2, -0.6, 0.6);
    ctx.restore();
    return;
  }
  case "shofar": {
    mkbShadow(ctx, 40, 34, 0.25);
    // the ram's horn: a curving, widening tube with ridges
    const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([-40 + t * 76 + Math.sin(t * Math.PI) * 4, 18 - Math.sin(t * Math.PI * 1.1) * 30 + t * t * 8 - (t > 0.8 ? (t - 0.8) * 60 : 0)]); }
    const w = (t) => 2.5 + t * t * 13;
    const left = [], right = [];
    pts.forEach((p, i) => { const q = pts[Math.min(20, i + 1)], o = pts[Math.max(0, i - 1)], a = Math.atan2(q[1] - o[1], q[0] - o[0]) + Math.PI / 2, ww = w(i / 20); left.push([p[0] + Math.cos(a) * ww, p[1] + Math.sin(a) * ww]); right.push([p[0] - Math.cos(a) * ww, p[1] - Math.sin(a) * ww]); });
    const path = () => { ctx.beginPath(); left.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]); ctx.closePath(); };
    path(); ctx.fillStyle = mkbLin(ctx, -40, 0, 40, 0, [[0, "#5a3a20"], [0.35, main], [0.8, mkbTone(main, 0.3)], [1, mkbTone(main, 0.15)]]); ctx.fill();
    ctx.save(); path(); ctx.clip(); ctx.strokeStyle = "rgba(60,35,15,0.35)"; ctx.lineWidth = 0.9; for (let i = 2; i < 20; i += 1.3) { const k = Math.floor(i); ctx.beginPath(); ctx.moveTo(left[k][0], left[k][1]); ctx.lineTo(right[k][0], right[k][1]); ctx.stroke(); }
    ctx.fillStyle = "rgba(255,240,210,0.25)"; ctx.beginPath(); right.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); for (let i = 20; i >= 0; i--) ctx.lineTo(pts[i][0], pts[i][1]); ctx.fill(); ctx.restore();
    path(); mkbLine(ctx, 1.3);
    const e = pts[20]; mkEllipse(ctx, e[0], e[1], 7, 14, -0.4); ctx.fillStyle = "#3a2414"; ctx.fill(); mkbLine(ctx, 1);
    return;
  }
  case "kiddushcup": {
    mkbShadow(ctx, 26, 44, 0.25);
    P(() => { ctx.beginPath(); ctx.moveTo(-22, -40); ctx.lineTo(22, -40); ctx.lineTo(18, -4); ctx.quadraticCurveTo(14, 4, 4, 6); ctx.lineTo(-4, 6); ctx.quadraticCurveTo(-14, 4, -18, -4); ctx.closePath(); }, met(-22, -40, 22, 6));
    mkEllipse(ctx, 0, -40, 22, 4); ctx.fillStyle = "#7a1830"; ctx.fill(); mkbLine(ctx, 1);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-22, -40); ctx.lineTo(22, -40); ctx.lineTo(18, -4); ctx.lineTo(-18, -4); ctx.clip();
    ctx.strokeStyle = mkbA(mkbMetalSet(isMetal(main) ? main : "silver")[3], 0.6); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-22, -30); ctx.lineTo(22, -30); ctx.moveTo(-22, -16); ctx.lineTo(22, -16); ctx.stroke();
    for (let x = -18; x < 20; x += 6) { mkbPoly(ctx, [[x, -23], [x + 3, -27], [x + 6, -23], [x + 3, -19]]); ctx.stroke(); }
    ctx.restore();
    P(() => mkRoundRect(ctx, -3, 6, 6, 18, 2), met(-3, 6, 3, 24));
    ctx.beginPath(); ctx.arc(0, 14, 4.5, 0, Math.PI * 2); ctx.fillStyle = met(-4, 10, 4, 18); ctx.fill(); mkbLine(ctx, 0.9);
    P(() => { ctx.beginPath(); ctx.moveTo(-4, 24); ctx.quadraticCurveTo(-18, 30, -20, 38); ctx.lineTo(20, 38); ctx.quadraticCurveTo(18, 30, 4, 24); ctx.closePath(); }, met(-20, 24, 20, 38));
    mkbShine(ctx, -13, -24, 2.6, 12, 0.1, 0.6); mkbSparkle(ctx, 12, -32, 4);
    return;
  }
  case "spicebox": {
    // a havdalah spice tower: a little silver tower with windows and a flag
    mkbShadow(ctx, 22, 44, 0.25);
    P(() => { ctx.beginPath(); ctx.moveTo(-14, 40); ctx.lineTo(14, 40); ctx.lineTo(10, 34); ctx.lineTo(-10, 34); ctx.closePath(); }, met(-14, 34, 14, 40));
    P(() => mkRoundRect(ctx, -2.4, 18, 4.8, 16, 1.5), met(-3, 18, 3, 34));
    P(() => mkRoundRect(ctx, -14, -12, 28, 32, 2), met(-14, -12, 14, 20));
    ctx.fillStyle = "#3a3436"; for (const x of [-8, 2]) { ctx.beginPath(); ctx.moveTo(x, 12); ctx.lineTo(x, 0); ctx.arc(x + 3, 0, 3, Math.PI, 0); ctx.lineTo(x + 6, 12); ctx.fill(); }
    ctx.strokeStyle = mkbA(mkbMetalSet("silver")[3], 0.6); ctx.lineWidth = 0.8; for (let x = -12; x < 14; x += 4) { ctx.beginPath(); ctx.moveTo(x, -10); ctx.lineTo(x + 2, -6); ctx.lineTo(x + 4, -10); ctx.stroke(); }
    P(() => { ctx.beginPath(); ctx.moveTo(-16, -12); ctx.lineTo(16, -12); ctx.lineTo(0, -34); ctx.closePath(); }, met(-16, -34, 16, -12));
    ctx.strokeStyle = "#8a8f98"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, -46); ctx.stroke();
    mkbPoly(ctx, [[0, -46], [10, -43], [0, -40]]); ctx.fillStyle = met(0, -46, 10, -40); ctx.fill(); mkbLine(ctx, 0.8);
    for (const x of [-14, 14]) { ctx.beginPath(); ctx.arc(x, -12, 1.8, 0, Math.PI * 2); ctx.fillStyle = met(x - 2, -14, x + 2, -10); ctx.fill(); }
    return;
  }
  case "windchime": {
    mkbShadow(ctx, 22, 46, 0.18);
    ctx.strokeStyle = "#6a6a70"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(0, -38); ctx.stroke();
    P(() => mkEllipse(ctx, 0, -36, 22, 5), mkbVert(ctx, -41, -31, "#a87040"), 1);
    const lens = [30, 40, 50, 42, 34];
    lens.forEach((L, i) => { const x = -16 + i * 8; ctx.strokeStyle = "#8a8f98"; ctx.lineWidth = mkbLW(0.6); ctx.beginPath(); ctx.moveTo(x, -34); ctx.lineTo(x, -28); ctx.stroke(); P(() => mkRoundRect(ctx, x - 2.4, -28, 4.8, L * 0.8, 2.2), met(x - 2.4, -28, x + 2.4, -28 + L * 0.8), 0.9); });
    ctx.strokeStyle = "#8a8f98"; ctx.lineWidth = mkbLW(0.6); ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, 18); ctx.stroke();
    P(() => { ctx.beginPath(); ctx.moveTo(0, 18); ctx.quadraticCurveTo(10, 30, 0, 44); ctx.quadraticCurveTo(-10, 30, 0, 18); ctx.closePath(); }, mkbVert(ctx, 18, 44, col(acc === "#e8b030" ? "#3a8ad8" : acc)), 1);
    return;
  }
  case "horseshoe": {
    mkbShadow(ctx, 32, 40, 0.25);
    ctx.beginPath(); ctx.moveTo(-24, 32); ctx.lineTo(-28, 0); ctx.arc(0, -4, 28, Math.PI * 1.05, -0.05 * Math.PI); ctx.lineTo(24, 32);
    ctx.strokeStyle = "rgba(20,15,10,0.6)"; ctx.lineWidth = 16; ctx.stroke(); ctx.strokeStyle = met(-36, -32, 36, 32, isMetal(main) ? main : "iron"); ctx.lineWidth = 13.5; ctx.stroke();
    ctx.fillStyle = "#1e1e22"; for (const a of [0.95, 1.15, 1.35, 1.65, 1.85, 2.05]) { ctx.beginPath(); ctx.arc(Math.cos(a * Math.PI) * 28, -4 + Math.sin(a * Math.PI) * 28, 1.5, 0, Math.PI * 2); ctx.fill(); }
    return;
  }
  case "messagebottle": {
    // a bottle lying on the sand with a rolled letter inside
    mkbShadow(ctx, 44, 28, 0.25);
    ctx.save(); ctx.translate(0, 4); ctx.rotate(1.2);
    const prof = [[-44, 5], [-40, 5], [-30, 5.5], [-16, 8], [-8, 16], [0, 17], [34, 17], [36, 16]];
    ctx.save(); mkbLathe(ctx, prof); ctx.clip();
    mkRoundRect(ctx, -6, -6, 12, 36, 5); ctx.fillStyle = mkbLin(ctx, -6, 0, 6, 0, [[0, "#d8c090"], [0.4, "#fbf0d4"], [1, "#c8ac78"]]); ctx.fill(); mkbLine(ctx, 0.9);
    ctx.fillStyle = "#c8403a"; ctx.fillRect(-6, 10, 12, 2.4);
    ctx.restore();
    mkbGlass(ctx, () => mkbLathe(ctx, prof), col(main), -17, 17, -44, 36, false, rand, 0.8);
    mkRoundRect(ctx, -5, -50, 10, 9, 2); mkbPaint(ctx, mkbCyl(ctx, -5, 5, "#c89a5a"), 1);
    ctx.restore();
    return;
  }
  case "ticket": {
    mkbShadow(ctx, 40, 32, 0.22);
    ctx.save(); ctx.rotate(-0.1);
    const t = () => { ctx.beginPath(); ctx.moveTo(-42, -20); ctx.lineTo(42, -20); ctx.lineTo(42, -6); ctx.arc(42, 0, 6, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(42, 20); ctx.lineTo(-42, 20); ctx.lineTo(-42, 6); ctx.arc(-42, 0, 6, Math.PI / 2, -Math.PI / 2, true); ctx.closePath(); };
    t(); ctx.fillStyle = mkbLin(ctx, -42, -20, 42, 20, [[0, mkbTone(col(main), 0.3)], [1, mkbTone(col(main), -0.1)]]); ctx.fill(); mkbLine(ctx, 1.2);
    ctx.save(); ctx.setLineDash([2, 2]); ctx.strokeStyle = "rgba(60,40,20,0.6)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(20, -20); ctx.lineTo(20, 20); ctx.stroke(); ctx.restore();
    mkRoundRect(ctx, -34, -14, 48, 28, 2); ctx.strokeStyle = mkbA("#3a2410", 0.5); ctx.lineWidth = 1; ctx.stroke();
    mkbText(ctx, art.text || "TICKET", -10, -4, art.text && art.text.length > 6 ? 7 : 9, "#3a2410", "bold");
    mkbTextLines(ctx, -26, 7, 32, 1, 3, "rgba(60,40,20,0.5)", rand);
    mkbStar(ctx, 31, 0, 6, 2.6, 5); ctx.fillStyle = "#c8403a"; ctx.fill();
    ctx.restore();
    return;
  }
  case "axe": case "hammer": case "shovel": case "saw": {
    mkbShadow(ctx, 40, 36, 0.22);
    const Wd = mkbWood({ wood: "oak" });
    ctx.save(); ctx.rotate(type === "saw" ? -0.2 : -0.75);
    if (type === "saw") {
      P(() => { ctx.beginPath(); ctx.moveTo(-24, -12); ctx.lineTo(44, -2); ctx.lineTo(44, 6); ctx.lineTo(-24, 12); ctx.closePath(); }, met(-24, -12, 44, 12, "steel"));
      ctx.fillStyle = mkbMetalSet("steel")[2]; ctx.beginPath(); for (let x = -22; x < 44; x += 3.4) { const yb = 12 - (x + 24) / 68 * 6; ctx.moveTo(x, yb); ctx.lineTo(x + 1.7, yb + 3); ctx.lineTo(x + 3.4, yb); } ctx.fill();
      mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.moveTo(-44, -16); ctx.lineTo(-22, -16); ctx.lineTo(-22, 16); ctx.lineTo(-44, 16); ctx.quadraticCurveTo(-48, 0, -44, -16); ctx.closePath(); ctx.moveTo(-28, -8); ctx.lineTo(-38, -8); ctx.lineTo(-38, 8); ctx.lineTo(-28, 8); ctx.closePath(); }, Wd, [-48, -16, 26, 32], Math.PI / 2, 0, rand);
      ctx.restore(); return;
    }
    mkbWoodFace(ctx, () => mkRoundRect(ctx, -44, -3.5, 76, 7, 3.5), Wd, [-44, -4, 76, 8], 0, 0.05, rand);
    if (type === "axe") P(() => { ctx.beginPath(); ctx.moveTo(18, -6); ctx.lineTo(30, -6); ctx.quadraticCurveTo(34, -18, 42, -24); ctx.quadraticCurveTo(48, 0, 42, 24); ctx.quadraticCurveTo(34, 18, 30, 6); ctx.lineTo(18, 6); ctx.closePath(); }, met(18, -24, 48, 24, "steel"));
    if (type === "hammer") { P(() => mkRoundRect(ctx, 22, -18, 14, 36, 2), met(22, -18, 36, 18, "steel")); P(() => mkRoundRect(ctx, 20, 12, 18, 8, 2), met(20, 12, 38, 20, "steel"), 1); }
    if (type === "shovel") P(() => { ctx.beginPath(); ctx.moveTo(26, -10); ctx.lineTo(40, -12); ctx.quadraticCurveTo(54, 0, 40, 12); ctx.lineTo(26, 10); ctx.closePath(); }, met(26, -12, 54, 12, art.c ? col(main) : "steel"));
    if (type === "axe") { ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(42, -22); ctx.quadraticCurveTo(47, 0, 42, 22); ctx.stroke(); }
    ctx.restore();
    return;
  }
  case "bucket": {
    mkbShadow(ctx, 32, 42, 0.25);
    const plastic = !!art.c && !isMetal(main);
    const fill = (x0, y0, x1, y1) => plastic ? mkbCyl(ctx, x0, x1, main) : met(x0, y0, x1, y1, "steel");
    ctx.beginPath(); ctx.moveTo(-28, -16); ctx.bezierCurveTo(-30, -52, 30, -52, 28, -16); ctx.strokeStyle = "#4a4e56"; ctx.lineWidth = 2.4; ctx.stroke();
    const body = () => { ctx.beginPath(); ctx.moveTo(-30, -18); ctx.lineTo(30, -18); ctx.lineTo(23, 36); ctx.quadraticCurveTo(0, 41, -23, 36); ctx.closePath(); };
    P(body, fill(-30, -18, 30, 38));
    if (!plastic) { ctx.save(); body(); ctx.clip(); ctx.strokeStyle = "rgba(60,70,80,0.35)"; ctx.lineWidth = 1.4; for (const y of [-4, 14, 28]) { ctx.beginPath(); ctx.moveTo(-32, y); ctx.quadraticCurveTo(0, y + 4, 32, y); ctx.stroke(); } ctx.restore(); }
    mkEllipse(ctx, 0, -18, 30, 8); ctx.fillStyle = plastic ? mkbTone(main, -0.4) : "#4a4e56"; ctx.fill(); mkbLine(ctx, 1.2);
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 28, -14, 2.4, 0, Math.PI * 2); ctx.fillStyle = "#6a6e76"; ctx.fill(); }
    return;
  }
  case "net": {
    mkbShadow(ctx, 40, 40, 0.22);
    const blob = () => { ctx.beginPath(); ctx.moveTo(-40, 30); ctx.bezierCurveTo(-44, -10, -20, -40, 0, -36); ctx.bezierCurveTo(24, -40, 46, -6, 40, 30); ctx.quadraticCurveTo(0, 40, -40, 30); ctx.closePath(); };
    blob(); ctx.fillStyle = mkbA(col(main), 0.25); ctx.fill();
    ctx.save(); blob(); ctx.clip(); ctx.strokeStyle = mkbTone(col(main), -0.15); ctx.lineWidth = 1.1;
    for (let k = -60; k < 60; k += 6) { ctx.beginPath(); ctx.moveTo(k, -40); ctx.quadraticCurveTo(k + 10, 0, k + 30, 40); ctx.stroke(); ctx.beginPath(); ctx.moveTo(k + 30, -40); ctx.quadraticCurveTo(k + 20, 0, k, 40); ctx.stroke(); }
    ctx.fillStyle = "rgba(20,30,40,0.2)"; ctx.fillRect(-46, 0, 92, 40); ctx.restore();
    blob(); mkbLine(ctx, 1.2);
    for (const [x, y] of [[-30, 24], [-10, 30], [12, 30], [32, 22], [-34, -6]]) { mkEllipse(ctx, x, y, 5, 3.4); ctx.fillStyle = mkbBall(ctx, x, y, 5, col(acc === "#e8b030" ? "#e85a2a" : acc)); ctx.fill(); mkbLine(ctx, 0.9); }
    ctx.strokeStyle = "#c8a870"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-36, -16); ctx.bezierCurveTo(-10, -30, 20, -10, 38, -20); ctx.stroke();
    return;
  }
  case "fishingrod": {
    mkbShadow(ctx, 40, 40, 0.2);
    ctx.strokeStyle = "#3a3a40"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(-40, 36); ctx.lineTo(-20, 10); ctx.stroke();
    ctx.strokeStyle = col(main); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-20, 10); ctx.quadraticCurveTo(10, -30, 40, -40); ctx.stroke();
    ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(10, -22); ctx.lineTo(40, -40); ctx.stroke();
    ctx.strokeStyle = "rgba(60,60,70,0.7)"; ctx.lineWidth = mkbLW(0.6); ctx.beginPath(); ctx.moveTo(40, -40); ctx.quadraticCurveTo(44, -10, 34, 18); ctx.stroke();
    ctx.beginPath(); ctx.arc(31, 20, 3, 0, Math.PI); ctx.strokeStyle = "#8a8f98"; ctx.lineWidth = 1.2; ctx.stroke();
    mkEllipse(ctx, 35, 6, 3, 4.6); ctx.fillStyle = "#e83a3a"; ctx.fill(); ctx.beginPath(); ctx.rect(32, 6, 6, 4.6); ctx.fillStyle = "#ffffff"; ctx.fill();
    ctx.beginPath(); ctx.arc(-26, 22, 8, 0, Math.PI * 2); ctx.fillStyle = met(-34, 14, -18, 30, "silver"); ctx.fill(); mkbLine(ctx, 1.1);
    ctx.beginPath(); ctx.arc(-26, 22, 4, 0, Math.PI * 2); ctx.fillStyle = col(acc === "#e8b030" ? "#3a3a40" : acc); ctx.fill();
    ctx.strokeStyle = "#5a5e66"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-26, 22); ctx.lineTo(-18, 30); ctx.stroke();
    return;
  }
  case "backpack": {
    mkbShadow(ctx, 34, 44, 0.25);
    ctx.beginPath(); ctx.moveTo(-10, -32); ctx.bezierCurveTo(-12, -48, 12, -48, 10, -32); ctx.strokeStyle = mkbTone(col(main), -0.4); ctx.lineWidth = 4; ctx.stroke();
    const body = () => { ctx.beginPath(); ctx.moveTo(-28, 40); ctx.lineTo(-30, -14); ctx.quadraticCurveTo(-30, -36, 0, -36); ctx.quadraticCurveTo(30, -36, 30, -14); ctx.lineTo(28, 40); ctx.closePath(); };
    mkbCloth(ctx, body, art.pat || "plain", { main: col(main), pat: mkbTone(col(main), -0.2), acc: col(acc) }, rand, [-32, -38, 64, 80], [[-16, -20, -18, 36, -1], [16, -20, 18, 36, 1]], 1);
    ctx.beginPath(); ctx.moveTo(-28, -10); ctx.quadraticCurveTo(0, -20, 28, -10); ctx.lineTo(28, -4); ctx.quadraticCurveTo(0, -14, -28, -4); ctx.closePath(); ctx.fillStyle = mkbTone(col(main), -0.15); ctx.fill(); mkbLine(ctx, 1);
    const pocket = () => mkRoundRect(ctx, -18, 8, 36, 26, 6);
    pocket(); ctx.fillStyle = mkbVert(ctx, 8, 34, mkbTone(col(main), 0.08)); ctx.fill(); mkbLine(ctx, 1.1);
    mkbStitch(ctx, [[-15, 11], [15, 11]], mkbA("#ffffff", 0.5));
    P(() => mkRoundRect(ctx, -3, 8, 6, 8, 1.5), met(-3, 8, 3, 16, "silver"), 0.8);
    mkRoundRect(ctx, -6, -32, 12, 5, 2); ctx.fillStyle = col(acc); ctx.fill(); mkbLine(ctx, 0.8);
    return;
  }
  case "wallet": {
    mkbShadow(ctx, 40, 34, 0.25);
    ctx.save(); ctx.rotate(-0.08);
    mkRoundRect(ctx, -30, -30, 50, 24, 2); ctx.fillStyle = "#86c49a"; ctx.fill(); mkbLine(ctx, 0.9);
    ctx.fillStyle = "#2f6b48"; mkbText(ctx, "100", -14, -22, 6, "#2f6b48", "bold");
    mkRoundRect(ctx, 4, -24, 30, 18, 2); ctx.fillStyle = "#3a7ad8"; ctx.fill(); mkbLine(ctx, 0.9); ctx.fillStyle = "#f2c040"; ctx.fillRect(8, -20, 6, 4);
    const body = () => mkRoundRect(ctx, -40, -14, 80, 46, 6);
    body(); ctx.fillStyle = mkbLin(ctx, -40, -14, 40, 32, [[0, mkbTone(col(main), 0.25)], [0.5, col(main)], [1, mkbTone(col(main), -0.3)]]); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.save(); body(); ctx.clip(); ctx.fillStyle = "rgba(0,0,0,0.06)"; for (let i = 0; i < 80; i++) { ctx.beginPath(); ctx.arc(-40 + rand() * 80, -14 + rand() * 46, 0.6, 0, Math.PI * 2); ctx.fill(); } ctx.restore();
    mkRoundRect(ctx, -36, -10, 72, 38, 4); ctx.save(); ctx.setLineDash([1.8, 1.6]); ctx.strokeStyle = mkbA("#f2d8a8", 0.7); ctx.lineWidth = 0.9; ctx.stroke(); ctx.restore();
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(-1, -14, 2, 46);
    ctx.restore();
    return;
  }
  default: {
    // unknown → a little wrapped gift box
    mkbShadow(ctx, 34, 40, 0.25);
    const g = mkbC(art, 0, "#d83a5a"), r = mkbC(art, 1, "#f2c040");
    mkRoundRect(ctx, -30, -10, 60, 46, 3); ctx.fillStyle = mkbVert(ctx, -10, 36, g); ctx.fill(); mkbLine(ctx, 1.3);
    mkRoundRect(ctx, -34, -20, 68, 12, 3); ctx.fillStyle = mkbVert(ctx, -20, -8, mkbTone(g, 0.1)); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.fillStyle = r; ctx.fillRect(-5, -20, 10, 56);
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -20); ctx.bezierCurveTo(k * 22, -42, k * 26, -18, 0, -20); ctx.fillStyle = r; ctx.fill(); mkbLine(ctx, 1); }
    return;
  }
  }
});

// ---------- Art ----------
// type: painting|print|poster|sculpture|mosaic|tile|icon|card|calligraphy|papelpicado|frame · c

// An ornate gold frame around (x, y, w, h); inner = the picture's box.
function mkbGoldFrame(ctx, x, y, w, h, fw, m) {
  ctx.beginPath(); ctx.rect(x - fw, y - fw, w + fw * 2, h + fw * 2); ctx.rect(x + w, y, -w, h);
  ctx.fillStyle = mkbMetal(ctx, x - fw, y - fw, x + w + fw, y + h + fw, m || "gold"); ctx.fill("evenodd"); mkbLine(ctx, 1.3);
  const s = mkbMetalSet(m || "gold");
  ctx.strokeStyle = mkbA(s[3], 0.7); ctx.lineWidth = mkbLW(0.9); ctx.strokeRect(x - fw * 0.5, y - fw * 0.5, w + fw, h + fw);
  ctx.strokeStyle = mkbA(s[0], 0.8); ctx.strokeRect(x - 0.6, y - 0.6, w + 1.2, h + 1.2);
  // little beads and corner ornaments
  ctx.fillStyle = mkbA(s[0], 0.85);
  for (let i = 0; i <= 10; i++) for (const yy of [y - fw * 0.5, y + h + fw * 0.5]) { ctx.beginPath(); ctx.arc(x + i * w / 10, yy, fw * 0.12, 0, Math.PI * 2); ctx.fill(); }
  for (const [cx, cy] of [[x - fw / 2, y - fw / 2], [x + w + fw / 2, y - fw / 2], [x - fw / 2, y + h + fw / 2], [x + w + fw / 2, y + h + fw / 2]]) { mkbRosette(ctx, cx, cy, fw * 0.55, 6, s[1], s[1], s[0], mkbA(s[3], 0.6)); }
  ctx.fillStyle = "rgba(30,20,10,0.25)"; ctx.fillRect(x, y, w, 2); ctx.fillRect(x, y, 2, h);
}
// A little landscape (Jerusalem hills at golden hour) in a box.
function mkbLandscape(ctx, x, y, w, h, art) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const sky = mkbC(art, 0, "#f2a868"), hill = mkbC(art, 1, "#6a8a4a");
  ctx.fillStyle = mkbLin(ctx, 0, y, 0, y + h, [[0, mkbTone(sky, -0.1)], [0.55, mkbTone(sky, 0.4)], [1, mkbTone(sky, 0.2)]]); ctx.fillRect(x, y, w, h);
  ctx.beginPath(); ctx.arc(x + w * 0.7, y + h * 0.4, h * 0.12, 0, Math.PI * 2); ctx.fillStyle = "#fff2c0"; ctx.fill();
  const layer = (yy, amp, c) => { ctx.beginPath(); ctx.moveTo(x, y + h); for (let i = 0; i <= 12; i++) ctx.lineTo(x + i * w / 12, y + h * yy - Math.sin(i * 1.3 + yy * 7) * h * amp); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); };
  layer(0.55, 0.06, mkbTone(hill, 0.35)); layer(0.68, 0.07, mkbTone(hill, 0.15)); layer(0.82, 0.05, hill);
  // the old city: a golden dome and walls
  ctx.fillStyle = "#e8cf98"; ctx.fillRect(x + w * 0.15, y + h * 0.56, w * 0.32, h * 0.1);
  ctx.beginPath(); ctx.arc(x + w * 0.3, y + h * 0.56, h * 0.07, Math.PI, 0); ctx.fillStyle = "#f2c440"; ctx.fill();
  ctx.fillStyle = "#3a6a3a"; for (const k of [0.08, 0.55, 0.88]) { mkEllipse(ctx, x + w * k, y + h * 0.8, w * 0.03, h * 0.1); ctx.fill(); }
  // brush strokes
  ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 1; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(x + (i * 37 % 100) / 100 * w, y + (i * 53 % 100) / 100 * h); ctx.lineTo(x + (i * 37 % 100) / 100 * w + 6, y + (i * 53 % 100) / 100 * h - 1); ctx.stroke(); }
  ctx.restore();
}

MK_ART.art = mkbKind(function (ctx, art, rand) {
  const type = art.type || "painting";
  const c0 = mkbC(art, 0, "#2a6ab0"), c1 = mkbC(art, 1, "#e8b030"), c2 = mkbC(art, 2, "#c8403a");

  if (type === "painting" || type === "frame") {
    mkbShadow(ctx, 40, 44, 0.25);
    const fw = 8;
    if (type === "painting") mkbLandscape(ctx, -34, -28, 68, 56, art);
    else { ctx.fillStyle = "rgba(60,40,30,0.08)"; ctx.fillRect(-34, -28, 68, 56); }
    mkbGoldFrame(ctx, -34, -28, 68, 56, fw, art.metal || "gold");
    if (type === "painting") { ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.beginPath(); ctx.moveTo(-34, -28); ctx.lineTo(-10, -28); ctx.lineTo(-34, 10); ctx.closePath(); ctx.fill(); }
    return;
  }
  if (type === "print" || type === "card") {
    mkbShadow(ctx, 36, 42, 0.22);
    ctx.save();
    if (type === "card") {
      // a greeting card standing open: the back half, then the front with a pomegranate
      mkbPoly(ctx, [[2, -34], [34, -40], [34, 34], [2, 38]]); ctx.fillStyle = "#f2ece0"; ctx.fill(); mkbLine(ctx, 1);
      mkbTextLines(ctx, 10, -20, 18, 4, 5, "rgba(60,60,120,0.5)", rand);
      mkbPoly(ctx, [[2, -34], [-36, -28], [-36, 32], [2, 38]]); ctx.fillStyle = mkbLin(ctx, -36, 0, 2, 0, [[0, mkbTone(c0, 0.2)], [1, c0]]); ctx.fill(); mkbLine(ctx, 1.1);
      ctx.beginPath(); ctx.arc(-17, 4, 11, 0, Math.PI * 2); ctx.fillStyle = mkbBall(ctx, -17, 4, 11, c2); ctx.fill(); mkbLine(ctx, 1);
      mkbPoly(ctx, [[-21, -6], [-22, -12], [-19, -9], [-17, -13], [-15, -9], [-12, -12], [-13, -6]]); ctx.fillStyle = mkbTone(c2, -0.1); ctx.fill(); mkbLine(ctx, 0.8);
      mkbLeaf(ctx, -14, -8, 10, -0.6, "#4a9a4a", null);
      ctx.fillStyle = c1; for (let i = 0; i < 5; i++) mkbSparkle(ctx, -30 + i * 7, -20 + (i % 2) * 4, 2.2, 0.95), ctx.fillStyle = c1;
      ctx.restore();
      return;
    }
    // a print on paper with a mat: a bold, few-color bird and sun
    mkbSheet(ctx, 0, 0, 74, 84, 0.04, "#f6f1e6", false);
    ctx.fillStyle = mkbTone(c0, 0.6); ctx.fillRect(-27, -32, 54, 54);
    ctx.beginPath(); ctx.arc(10, -14, 11, 0, Math.PI * 2); ctx.fillStyle = c1; ctx.fill();
    ctx.fillStyle = c0; ctx.beginPath(); ctx.moveTo(-27, 22); ctx.quadraticCurveTo(-4, 2, 27, 14); ctx.lineTo(27, 22); ctx.fill();
    ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(-18, -2); ctx.quadraticCurveTo(-10, -14, -2, -6); ctx.quadraticCurveTo(6, -16, 14, -10); ctx.quadraticCurveTo(4, -6, -2, 2); ctx.quadraticCurveTo(-8, -4, -18, -2); ctx.fill();
    mkbTextLines(ctx, 10, 30, 16, 1, 3, "rgba(60,60,60,0.5)", rand);
    ctx.restore();
    return;
  }
  if (type === "poster") { MK_ART.book.raw(ctx, Object.assign({}, art, { type: "poster" }), rand); return; }
  if (type === "tile") { MK_ART.pottery.raw(ctx, Object.assign({ pat: "armenian" }, art, { type: "tile" }), rand); return; }
  if (type === "sculpture") {
    mkbShadow(ctx, 30, 44, 0.28);
    // a stone plinth, then a smooth curvy figure with a hole through it
    const stone = mkbC(art, 0, "#b87a4a");
    mkbPoly(ctx, [[-22, 24], [22, 24], [28, 19], [-16, 19]]); ctx.fillStyle = "#f2efe8"; ctx.fill(); mkbLine(ctx, 1.1);
    mkbPoly(ctx, [[22, 24], [28, 19], [28, 37], [22, 42]]); ctx.fillStyle = "#b8b4ac"; ctx.fill(); mkbLine(ctx, 1.1);
    ctx.beginPath(); ctx.rect(-22, 24, 44, 18); ctx.fillStyle = mkbVert(ctx, 24, 42, "#dcd8d0"); ctx.fill(); mkbLine(ctx, 1.1);
    const fig = () => {
      ctx.beginPath(); ctx.moveTo(-14, 22); ctx.bezierCurveTo(-26, 6, -6, -4, -12, -20); ctx.bezierCurveTo(-16, -34, 4, -46, 12, -34);
      ctx.bezierCurveTo(18, -24, 6, -18, 12, -6); ctx.bezierCurveTo(18, 4, 24, 14, 16, 22); ctx.closePath();
      ctx.moveTo(4, 4); ctx.bezierCurveTo(4, -6, -6, -6, -4, 4); ctx.bezierCurveTo(-2, 10, 4, 10, 4, 4); ctx.closePath();
    };
    fig(); ctx.fillStyle = mkbLin(ctx, -24, -40, 24, 22, [[0, mkbTone(stone, 0.45)], [0.35, mkbTone(stone, 0.12)], [0.7, stone], [1, mkbTone(stone, -0.4)]]); ctx.fill("evenodd"); mkbLine(ctx, 1.3);
    ctx.beginPath(); ctx.moveTo(4, 4); ctx.bezierCurveTo(4, -6, -6, -6, -4, 4); ctx.strokeStyle = mkbA(mkbTone(stone, -0.5), 0.6); ctx.lineWidth = 2; ctx.stroke();
    mkbShine(ctx, -10, -24, 3, 8, 0.4, 0.4); mkbShine(ctx, 8, -36, 3, 1.6, 0.5, 0.45);
    return;
  }
  if (type === "mosaic") {
    mkbShadow(ctx, 40, 44, 0.25);
    // tesserae: little stones colored by the picture (a bird among leaves, Byzantine style)
    const S = 4.2, x0 = -38, y0 = -38, N = 18;
    const bg = mkbC(art, 3, "#efe2c4");
    ctx.fillStyle = "#b8a888"; ctx.fillRect(x0 - 2, y0 - 2, S * N + 4, S * N + 4);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const cx = i - N / 2 + 0.5, cy = j - N / 2 + 0.5;
      let col = bg;
      if (i === 0 || j === 0 || i === N - 1 || j === N - 1) col = (i + j) % 2 ? c2 : "#3a2a22";
      else if (i === 1 || j === 1 || i === N - 2 || j === N - 2) col = bg;
      else {
        const body = ((cx + 1) / 4.5) ** 2 + ((cy - 0.5) / 3) ** 2 < 1;
        const head = (cx - 4) ** 2 + (cy + 2) ** 2 < 3.2;
        const tail = cx < -3 && cx > -7 && Math.abs(cy - 1 - (cx + 3) * -0.4) < 1.3;
        const leg = (cx === -0.5 || cx === 1.5) && cy > 3 && cy < 6;
        const vine = Math.abs(cy - 6.5 - Math.sin(cx * 0.8) * 0.8) < 0.7;
        if (head && (cx - 4.5) ** 2 + (cy + 2.5) ** 2 < 0.5) col = "#1e1e22";
        else if (body || head) col = cy < 0 ? c0 : mkbTone(c0, -0.2);
        else if (tail) col = c1;
        else if (cx > 5 && cx < 7 && Math.abs(cy + 2) < 0.6) col = c1;
        else if (leg) col = c2;
        else if (vine) col = "#4a8a4a";
        else if ((i * 7 + j * 3) % 11 === 0) col = mkbTone(bg, -0.08);
      }
      const jx = (rand() - 0.5) * 0.8, jy = (rand() - 0.5) * 0.8;
      ctx.fillStyle = col; ctx.fillRect(x0 + i * S + 0.4 + jx, y0 + j * S + 0.4 + jy, S - 0.8, S - 0.8);
      ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(x0 + i * S + 0.4 + jx, y0 + j * S + 0.4 + jy, S - 0.8, 0.8);
    }
    ctx.fillStyle = mkbLin(ctx, x0, y0, x0 + S * N, y0 + S * N, [[0, "rgba(255,255,255,0.15)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,0.15)"]]); ctx.fillRect(x0, y0, S * N, S * N);
    ctx.beginPath(); ctx.rect(x0 - 2, y0 - 2, S * N + 4, S * N + 4); mkbLine(ctx, 1.3);
    return;
  }
  if (type === "icon") {
    // a gilded wooden icon panel with an arched top: a figure with a halo
    mkbShadow(ctx, 30, 44, 0.25);
    const panel = (k) => { ctx.beginPath(); ctx.moveTo(-28 * k, 40); ctx.lineTo(-28 * k, -18); ctx.arc(0, -18, 28 * k, Math.PI, 0); ctx.lineTo(28 * k, 40); ctx.closePath(); };
    panel(1); ctx.fillStyle = mkbVert(ctx, -46, 40, "#7a3a1e"); ctx.fill(); mkbLine(ctx, 1.3);
    ctx.save(); ctx.translate(0, 2); ctx.scale(0.82, 0.86); panel(1); ctx.restore();
    ctx.fillStyle = mkbMetal(ctx, -24, -40, 24, 38, "gold"); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -16, 12, 0, Math.PI * 2); ctx.fillStyle = mkbMetal(ctx, -12, -28, 12, -4, "gold"); ctx.fill(); ctx.strokeStyle = "#9a6a1a"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -15, 6.5, 0, Math.PI * 2); ctx.fillStyle = "#d8a878"; ctx.fill(); mkbLine(ctx, 0.9);
    ctx.beginPath(); ctx.moveTo(-7, -18); ctx.quadraticCurveTo(0, -26, 7, -18); ctx.lineTo(8, -10); ctx.quadraticCurveTo(0, -14, -8, -10); ctx.closePath(); ctx.fillStyle = c0; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-6, -8); ctx.quadraticCurveTo(-20, 0, -18, 34); ctx.lineTo(18, 34); ctx.quadraticCurveTo(20, 0, 6, -8); ctx.closePath(); ctx.fillStyle = mkbVert(ctx, -8, 34, c2); ctx.fill(); mkbLine(ctx, 1);
    ctx.beginPath(); ctx.moveTo(-4, -6); ctx.quadraticCurveTo(-14, 10, -8, 34); ctx.lineTo(4, 34); ctx.quadraticCurveTo(4, 10, 4, -6); ctx.closePath(); ctx.fillStyle = mkbVert(ctx, -6, 34, c0); ctx.fill();
    ctx.strokeStyle = c1; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-8, 34); ctx.quadraticCurveTo(-14, 10, -4, -6); ctx.stroke();
    return;
  }
  if (type === "calligraphy") {
    mkbShadow(ctx, 36, 44, 0.25);
    const Wd = mkbWood({ wood: art.wood || "walnut" });
    mkbWoodFace(ctx, () => { ctx.beginPath(); ctx.rect(-38, -32, 76, 66); ctx.rect(32, -26, -64, 54); }, Wd, [-38, -32, 76, 66], 0, 0, rand);
    ctx.fillStyle = mkbLin(ctx, -32, -26, 32, 28, [[0, "#f8eed4"], [1, "#e2cfa4"]]); ctx.fillRect(-32, -26, 64, 54);
    ctx.strokeStyle = mkbA(c1 === "#e8b030" ? "#c89a30" : c1, 0.9); ctx.lineWidth = 1.2; ctx.strokeRect(-28, -22, 56, 46);
    for (const [x, y] of [[-28, -22], [28, -22], [-28, 24], [28, 24]]) mkbRosette(ctx, x, y, 3, 6, "#c89a30", "#c89a30", "#8a2a2a", null);
    const word = art.text || "שָׁלוֹם";
    ctx.font = `bold ${word.length > 8 ? 12 : 18}px "Times New Roman", serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(0,0,0,0.15)"; ctx.fillText(word, 0.6, 0.6); ctx.fillStyle = mkbC(art, 0, "#1e2a5a"); ctx.fillText(word, 0, 0);
    ctx.strokeStyle = "#c89a30"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-18, 14); ctx.quadraticCurveTo(0, 20, 18, 14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-18, -14); ctx.quadraticCurveTo(0, -20, 18, -14); ctx.stroke();
    ctx.beginPath(); ctx.rect(-32, -26, 64, 54); ctx.strokeStyle = "rgba(40,20,10,0.4)"; ctx.lineWidth = 1.4; ctx.stroke();
    return;
  }
  if (type === "papelpicado") {
    // Mexican cut-paper flags on a string
    mkbShadow(ctx, 40, 44, 0.15);
    ctx.strokeStyle = "#6a5a4a"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-48, -36); ctx.quadraticCurveTo(0, -26, 48, -36); ctx.stroke();
    const cols = art.c && art.c.length ? art.c : ["#e8408a", "#f2b030", "#3ab0d8", "#7ac83a"];
    for (let i = 0; i < 3; i++) {
      const x = -30 + i * 30, y = -33 + (i === 1 ? 3 : 0), w = 26, h = 44, col = cols[i % cols.length];
      ctx.save(); ctx.translate(x, y); ctx.rotate((i - 1) * 0.06);
      ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, 0); ctx.lineTo(w / 2, h - 6);
      for (let k = 0; k <= 6; k++) { const xx = w / 2 - k * w / 6; ctx.lineTo(xx, h - (k % 2 ? 0 : 5)); }
      ctx.lineTo(-w / 2, 0); ctx.closePath();
      // cut-outs (holes) made with even-odd filling
      ctx.moveTo(-3, 18); ctx.lineTo(0, 12); ctx.lineTo(3, 18); ctx.lineTo(0, 24); ctx.closePath();
      for (const [cx, cy] of [[-7, 10], [7, 10], [-7, 26], [7, 26]]) { ctx.moveTo(cx + 2.2, cy); ctx.arc(cx, cy, 2.2, 0, Math.PI * 2); }
      for (let k = 0; k < 5; k++) { const xx = -9 + k * 4.5; ctx.moveTo(xx, 4); ctx.lineTo(xx + 2, 4); ctx.lineTo(xx + 1, 6.5); ctx.closePath(); }
      ctx.moveTo(-6, 32); ctx.quadraticCurveTo(0, 28, 6, 32); ctx.quadraticCurveTo(0, 36, -6, 32); ctx.closePath();
      ctx.fillStyle = mkbLin(ctx, -w / 2, 0, w / 2, h, [[0, mkbTone(col, 0.2)], [1, mkbTone(col, -0.1)]]); ctx.globalAlpha = 0.95; ctx.fill("evenodd"); ctx.globalAlpha = 1;
      ctx.strokeStyle = mkbA(mkbTone(col, -0.5), 0.5); ctx.lineWidth = mkbLW(0.7); ctx.stroke();
      ctx.restore();
    }
    return;
  }
  // unknown → a painting
  MK_ART.art.raw(ctx, Object.assign({}, art, { type: "painting" }), rand);
});
