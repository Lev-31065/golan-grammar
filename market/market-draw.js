// market-draw.js — MARKET TRADERS: drawing by code. Rocks and shells (each kind its own shape, colors and
// pattern: the `art` of an item in market-items-XX.js), item pictures for the cards, the traders' faces in the
// stall view (with moods and a talking mouth), and the little people walking on the map.

// ---------- Small helpers ----------

// A random-number maker that always gives the same numbers for the same seed (so a stone always looks the same).
function mkRand(seed) {
  let s = 0;
  for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  s = s || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// A color made lighter (amount > 0) or darker (amount < 0): -1 … 1.
function mkShade(hex, amount) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "#888888"));
  const n = m ? parseInt(m[1], 16) : 0x888888;
  let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const to = amount > 0 ? 255 : 0, k = Math.min(1, Math.abs(amount));
  r = Math.round(r + (to - r) * k); g = Math.round(g + (to - g) * k); b = Math.round(b + (to - b) * k);
  return `rgb(${r},${g},${b})`;
}
function mkAlpha(hex, a) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "#888888"));
  const n = m ? parseInt(m[1], 16) : 0x888888;
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}

function mkEllipse(ctx, x, y, rx, ry, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2);
}

function mkRoundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// A smooth closed shape through points (for pebbles and blobs).
function mkBlob(ctx, pts) {
  ctx.beginPath();
  const n = pts.length;
  for (let i = 0; i <= n; i++) {
    const p = pts[i % n], q = pts[(i + 1) % n];
    const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    if (i === 0) ctx.moveTo(mx, my);
    else ctx.quadraticCurveTo(p[0], p[1], mx, my);
  }
  ctx.closePath();
}

// ---------- Stones, crystals, fossils, sea glass ----------

function mkStoneOutline(ctx, shape, r, rand) {
  const pts = [];
  const make = (n, sx, sy, wobble) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rand() * 0.2;
      const k = 1 + (rand() - 0.5) * wobble;
      pts.push([Math.cos(a) * r * sx * k, Math.sin(a) * r * sy * k]);
    }
  };
  if (shape === "heart") {
    ctx.beginPath();
    ctx.moveTo(0, r * 0.85);
    ctx.bezierCurveTo(-r * 1.2, r * 0.05, -r * 0.75, -r * 0.95, 0, -r * 0.4);
    ctx.bezierCurveTo(r * 0.75, -r * 0.95, r * 1.2, r * 0.05, 0, r * 0.85);
    ctx.closePath();
    return;
  }
  if (shape === "slab") { mkRoundRect(ctx, -r, -r * 0.7, r * 2, r * 1.4, r * 0.25); return; }
  if (shape === "oval") make(12, 1, 0.68, 0.12);
  else if (shape === "flat") make(12, 1.05, 0.55, 0.1);
  else if (shape === "chunky") make(7, 0.95, 0.85, 0.35);
  else if (shape === "tumbled") make(10, 0.95, 0.78, 0.2);
  else if (shape === "geode") make(11, 1, 0.9, 0.18);
  else make(12, 0.95, 0.88, 0.12); // round
  mkBlob(ctx, pts);
}

// One crystal point (a 6-sided prism with a tip).
function mkCrystalPoint(ctx, x, y, w, h, tilt, c0, c1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  const hw = w / 2, tip = w * 0.9;
  // left face, middle face, right face
  const faces = [
    [[-hw, 0], [-hw * 0.4, 0], [-hw * 0.4 + 0, -h], [0, -h - tip], [-hw, -h]],
    [[-hw * 0.4, 0], [hw * 0.4, 0], [hw * 0.4, -h], [0, -h - tip], [-hw * 0.4, -h]],
    [[hw * 0.4, 0], [hw, 0], [hw, -h], [0, -h - tip], [hw * 0.4, -h]],
  ];
  const fills = [mkShade(c0, -0.15), mkShade(c0, 0.25), mkShade(c1 || c0, -0.3)];
  faces.forEach((f, i) => {
    ctx.beginPath();
    f.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    ctx.globalAlpha = 0.88;
    ctx.fillStyle = fills[i];
    ctx.fill();
  });
  ctx.globalAlpha = 0.9;
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = Math.max(0.6, w * 0.05);
  ctx.beginPath(); ctx.moveTo(-hw * 0.4, 0); ctx.lineTo(-hw * 0.4, -h); ctx.lineTo(0, -h - tip); ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.restore();
}

function mkDrawStone(ctx, x, y, size, art, seed) {
  const rand = mkRand(seed || "stone");
  const c = (art && art.c && art.c.length ? art.c : ["#9a9184", "#6f675c"]);
  const c0 = c[0], c1 = c[1] || mkShade(c0, -0.3), c2 = c[2] || mkShade(c0, 0.35);
  const shape = (art && art.shape) || "round", pat = (art && art.pat) || "plain";
  const gloss = art && typeof art.gloss === "number" ? art.gloss : 0.4;
  const r = size * 0.42;
  ctx.save();
  ctx.translate(x, y);
  // shadow
  ctx.fillStyle = "rgba(40,30,20,0.22)";
  mkEllipse(ctx, size * 0.04, r * 0.82, r * 1.0, r * 0.22); ctx.fill();

  if (shape === "point" || shape === "cluster") {
    if (shape === "point") mkCrystalPoint(ctx, 0, r * 0.75, r * 0.75, r * 0.95, -0.12, c0, c1);
    else {
      const base = mkShade(c1, -0.2);
      ctx.fillStyle = base;
      mkEllipse(ctx, 0, r * 0.6, r * 1.05, r * 0.35); ctx.fill();
      const n = 6;
      for (let i = 0; i < n; i++) {
        const t = (i / (n - 1)) - 0.5;
        mkCrystalPoint(ctx, t * r * 1.5, r * 0.65 + Math.abs(t) * r * 0.1, r * (0.32 + rand() * 0.15), r * (0.45 + (1 - Math.abs(t) * 1.6) * 0.5 + rand() * 0.2), t * 0.9, i % 2 ? c0 : c2, c1);
      }
    }
    ctx.restore();
    return;
  }

  mkStoneOutline(ctx, shape, r, rand);
  ctx.save();
  ctx.clip();
  // the body: lighter top-left, darker bottom-right
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r * 1.25);
  g.addColorStop(0, mkShade(c0, 0.25));
  g.addColorStop(0.6, c0);
  g.addColorStop(1, mkShade(c0, -0.35));
  ctx.fillStyle = g;
  if (pat === "glass" || pat === "bug") ctx.globalAlpha = 0.82;
  ctx.fillRect(-r * 1.3, -r * 1.3, r * 2.6, r * 2.6);
  ctx.globalAlpha = 1;

  // the pattern
  if (pat === "bands") {
    const cx = (rand() - 0.5) * r * 0.5, cy = (rand() - 0.5) * r * 0.4;
    for (let k = 9; k >= 1; k--) {
      ctx.fillStyle = k % 3 === 0 ? c1 : k % 3 === 1 ? c2 : c0;
      ctx.globalAlpha = 0.85;
      mkEllipse(ctx, cx, cy, r * 0.14 * k * (1 + rand() * 0.08), r * 0.1 * k, rand() * 0.4); ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (pat === "speckle") {
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = i % 3 ? c1 : c2;
      const rr = r * (0.03 + rand() * 0.06);
      mkEllipse(ctx, (rand() - 0.5) * r * 2.2, (rand() - 0.5) * r * 2, rr, rr * (0.6 + rand() * 0.5), rand() * 3); ctx.fill();
    }
  } else if (pat === "veins") {
    ctx.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = i % 2 ? c1 : c2;
      ctx.lineWidth = r * (0.03 + rand() * 0.07);
      ctx.beginPath();
      ctx.moveTo(-r * 1.2, (rand() - 0.5) * r * 2);
      ctx.bezierCurveTo((rand() - 0.5) * r, (rand() - 0.5) * r * 2, (rand() - 0.5) * r, (rand() - 0.5) * r * 2, r * 1.2, (rand() - 0.5) * r * 2);
      ctx.stroke();
    }
  } else if (pat === "spots") {
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = i % 2 ? c1 : c2;
      ctx.globalAlpha = 0.85;
      const rr = r * (0.1 + rand() * 0.18);
      mkEllipse(ctx, (rand() - 0.5) * r * 1.8, (rand() - 0.5) * r * 1.6, rr, rr * (0.6 + rand() * 0.4), rand() * 3); ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (pat === "layers") {
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = [c1, c2, c0][i % 3];
      ctx.globalAlpha = 0.7;
      const yy = -r + i * r * 0.26;
      ctx.beginPath();
      ctx.moveTo(-r * 1.3, yy);
      for (let k = 0; k <= 6; k++) ctx.lineTo(-r * 1.3 + k * r * 0.45, yy + Math.sin(k + i) * r * 0.06);
      ctx.lineTo(r * 1.3, yy + r * 0.13);
      ctx.lineTo(-r * 1.3, yy + r * 0.13);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (pat === "crystal" || shape === "geode") {
    // facets (or, in a geode, the sparkly cave inside)
    const inner = shape === "geode" ? 0.68 : 1.2;
    if (shape === "geode") {
      ctx.fillStyle = mkShade(c1, 0.15);
      mkEllipse(ctx, 0, 0, r * 0.78, r * 0.7); ctx.fill();
    }
    for (let i = 0; i < 26; i++) {
      const a = rand() * Math.PI * 2, d = rand() * r * inner * 0.9;
      const px = Math.cos(a) * d, py = Math.sin(a) * d * 0.9;
      const s = r * (0.1 + rand() * 0.16);
      ctx.fillStyle = rand() < 0.5 ? mkShade(c2, 0.2) : mkShade(c1, rand() * 0.4);
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.moveTo(px, py - s); ctx.lineTo(px + s * 0.8, py + s * 0.4); ctx.lineTo(px - s * 0.8, py + s * 0.5);
      ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (shape === "geode") {
      ctx.strokeStyle = mkShade(c0, -0.25);
      ctx.lineWidth = r * 0.12;
      mkEllipse(ctx, 0, 0, r * 0.8, r * 0.72); ctx.stroke();
    }
  } else if (pat === "metal") {
    const m = ctx.createLinearGradient(-r, -r, r, r);
    m.addColorStop(0, mkShade(c0, 0.5)); m.addColorStop(0.35, c0); m.addColorStop(0.5, mkShade(c2, 0.4));
    m.addColorStop(0.7, mkShade(c0, -0.3)); m.addColorStop(1, mkShade(c1, 0.2));
    ctx.fillStyle = m; ctx.globalAlpha = 0.85;
    ctx.fillRect(-r * 1.3, -r * 1.3, r * 2.6, r * 2.6); ctx.globalAlpha = 1;
  } else if (pat === "fossil") {
    ctx.strokeStyle = c1; ctx.lineWidth = r * 0.07;
    ctx.beginPath();
    for (let t = 0; t < 14; t += 0.1) {
      const rr = r * 0.06 * Math.exp(t * 0.17);
      const px = Math.cos(t) * rr, py = Math.sin(t) * rr;
      if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.lineWidth = r * 0.03; ctx.strokeStyle = c2;
    for (let t = 2; t < 14; t += 0.35) {
      const rr = r * 0.06 * Math.exp(t * 0.17), r2 = r * 0.06 * Math.exp((t - Math.PI * 2) * 0.17);
      ctx.beginPath(); ctx.moveTo(Math.cos(t) * rr, Math.sin(t) * rr); ctx.lineTo(Math.cos(t) * r2, Math.sin(t) * r2); ctx.stroke();
    }
  } else if (pat === "star") {
    ctx.fillStyle = c1;
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI / 2 + k * Math.PI * 2 / 5;
      for (let d = 0.15; d < 0.85; d += 0.12) {
        for (const side of [-1, 1]) {
          const aa = a + side * 0.12 * (1 - d);
          mkEllipse(ctx, Math.cos(aa) * r * d, Math.sin(aa) * r * d, r * 0.035, r * 0.035); ctx.fill();
        }
      }
    }
  } else if (pat === "glass" || pat === "bug") {
    // frosted sea glass / honey-clear amber: a soft glow inside
    const gl = ctx.createRadialGradient(-r * 0.2, -r * 0.2, 0, 0, 0, r);
    gl.addColorStop(0, "rgba(255,255,255,0.45)"); gl.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gl; ctx.fillRect(-r * 1.2, -r * 1.2, r * 2.4, r * 2.4);
    if (pat === "glass") {
      for (let i = 0; i < 40; i++) {
        ctx.fillStyle = "rgba(255,255,255,0.18)";
        mkEllipse(ctx, (rand() - 0.5) * r * 2, (rand() - 0.5) * r * 2, r * 0.05, r * 0.05); ctx.fill();
      }
    } else {
      // a little insect caught inside
      ctx.save();
      ctx.rotate(rand() - 0.5);
      ctx.fillStyle = "rgba(50,25,5,0.85)"; ctx.strokeStyle = "rgba(50,25,5,0.85)"; ctx.lineWidth = r * 0.025;
      mkEllipse(ctx, 0, 0, r * 0.16, r * 0.07); ctx.fill();
      mkEllipse(ctx, r * 0.18, 0, r * 0.06, r * 0.05); ctx.fill();
      for (let k = -1; k <= 1; k++) {
        ctx.beginPath(); ctx.moveTo(k * r * 0.07, 0); ctx.lineTo(k * r * 0.1 - r * 0.04, r * 0.16); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(k * r * 0.07, 0); ctx.lineTo(k * r * 0.1 - r * 0.04, -r * 0.16); ctx.stroke();
      }
      ctx.fillStyle = "rgba(220,235,255,0.5)";
      mkEllipse(ctx, -r * 0.02, -r * 0.12, r * 0.13, r * 0.05, -0.5); ctx.fill();
      ctx.restore();
    }
  } else if (pat === "rainbow") {
    const rb = ctx.createLinearGradient(-r, -r * 0.6, r, r * 0.6);
    ["#ff5f6d", "#ffc371", "#7cf29a", "#56ccf2", "#b06ab3", "#ff5f6d"].forEach((col, i) => rb.addColorStop(i / 5, col));
    ctx.fillStyle = rb; ctx.globalAlpha = 0.35; ctx.globalCompositeOperation = "lighter";
    mkEllipse(ctx, 0, -r * 0.05, r * 0.85, r * 0.45, -0.3); ctx.fill();
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
  }
  // a soft dark rim, and the shine
  ctx.restore();
  mkStoneOutline(ctx, shape, r, mkRand(seed || "stone"));
  ctx.strokeStyle = mkShade(c0, -0.45); ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(1, r * 0.05); ctx.stroke(); ctx.globalAlpha = 1;
  if (pat === "hole") {
    ctx.globalCompositeOperation = "destination-out";
    mkEllipse(ctx, r * 0.15, -r * 0.05, r * 0.24, r * 0.2, 0.4); ctx.fill();
    ctx.globalCompositeOperation = "source-over";
    ctx.strokeStyle = mkShade(c0, -0.5); ctx.lineWidth = r * 0.06;
    mkEllipse(ctx, r * 0.15, -r * 0.05, r * 0.24, r * 0.2, 0.4); ctx.stroke();
  }
  ctx.fillStyle = `rgba(255,255,255,${0.12 + gloss * 0.5})`;
  mkEllipse(ctx, -r * 0.35, -r * 0.42, r * 0.32, r * 0.14, -0.5); ctx.fill();
  if (gloss > 0.6) { mkEllipse(ctx, -r * 0.08, -r * 0.55, r * 0.07, r * 0.05); ctx.fill(); }
  ctx.restore();
}

// ---------- Shells ----------

function mkShellPattern(ctx, pat, r, c1, c2, rand) {
  if (pat === "spots") {
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = i % 3 ? c1 : c2;
      const rr = r * (0.04 + rand() * 0.07);
      mkEllipse(ctx, (rand() - 0.5) * r * 2, (rand() - 0.5) * r * 2, rr, rr * 0.8); ctx.fill();
    }
  } else if (pat === "zigzag") {
    ctx.strokeStyle = c1; ctx.lineWidth = r * 0.06;
    for (let k = -4; k <= 4; k++) {
      ctx.beginPath();
      for (let i = 0; i <= 10; i++) ctx.lineTo(-r * 1.2 + i * r * 0.24, k * r * 0.24 + (i % 2 ? r * 0.08 : -r * 0.08));
      ctx.stroke();
    }
  } else if (pat === "stripes") {
    ctx.strokeStyle = c1; ctx.lineWidth = r * 0.08; ctx.globalAlpha = 0.75;
    for (let k = -5; k <= 5; k++) { ctx.beginPath(); ctx.moveTo(k * r * 0.24, -r * 1.3); ctx.lineTo(k * r * 0.24 + r * 0.3, r * 1.3); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
}

function mkDrawShell(ctx, x, y, size, art, seed) {
  const rand = mkRand(seed || "shell");
  const c = (art && art.c && art.c.length ? art.c : ["#f1e3cf", "#c98f63"]);
  const c0 = c[0], c1 = c[1] || mkShade(c0, -0.3), c2 = c[2] || mkShade(c0, 0.4);
  const shape = (art && art.shape) || "scallop", pat = (art && art.pat) || "plain";
  const r = size * 0.42;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(40,30,20,0.2)";
  mkEllipse(ctx, size * 0.03, r * 0.86, r * 0.95, r * 0.2); ctx.fill();
  const body = (grad = true) => {
    if (!grad) { ctx.fillStyle = c0; return; }
    const g = ctx.createLinearGradient(0, -r, 0, r);
    g.addColorStop(0, mkShade(c0, 0.25)); g.addColorStop(1, mkShade(c0, -0.2));
    ctx.fillStyle = g;
  };
  const outline = () => { ctx.strokeStyle = mkShade(c1, -0.3); ctx.globalAlpha = 0.6; ctx.lineWidth = Math.max(1, r * 0.04); ctx.stroke(); ctx.globalAlpha = 1; };
  const clipPattern = (path) => { ctx.save(); path(); ctx.clip(); mkShellPattern(ctx, pat, r, c1, c2, rand); ctx.restore(); };

  if (shape === "scallop" || shape === "cockle") {
    const ribs = shape === "scallop" ? 15 : 20;
    const fan = () => {
      ctx.beginPath();
      ctx.moveTo(0, r * 0.75);
      const spread = shape === "scallop" ? 1.05 : 0.95;
      for (let i = 0; i <= ribs * 2; i++) {
        const a = -Math.PI / 2 - spread + (i / (ribs * 2)) * spread * 2;
        const rr = r * (i % 2 ? 1.0 : 0.94) * (shape === "cockle" ? 0.95 : 1);
        ctx.lineTo(Math.cos(a) * rr, r * 0.55 + Math.sin(a) * rr * 1.25);
      }
      ctx.closePath();
    };
    fan(); body(); ctx.fill();
    // ears at the hinge
    if (shape === "scallop") {
      ctx.fillStyle = mkShade(c0, -0.1);
      ctx.beginPath(); ctx.moveTo(-r * 0.42, r * 0.55); ctx.lineTo(r * 0.42, r * 0.55); ctx.lineTo(r * 0.3, r * 0.85); ctx.lineTo(-r * 0.3, r * 0.85); ctx.closePath(); ctx.fill();
    }
    clipPattern(fan);
    // ribs
    ctx.strokeStyle = mkShade(c1, -0.1); ctx.globalAlpha = 0.55; ctx.lineWidth = r * 0.035;
    for (let i = 0; i < ribs; i++) {
      const a = -Math.PI / 2 - 1 + (i + 0.5) / ribs * 2;
      ctx.beginPath(); ctx.moveTo(0, r * 0.72); ctx.lineTo(Math.cos(a) * r * 0.95, r * 0.55 + Math.sin(a) * r * 1.18); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    if (pat === "rings" || pat === "plain") {
      ctx.strokeStyle = c1; ctx.globalAlpha = 0.4; ctx.lineWidth = r * 0.05;
      for (let k = 1; k <= 3; k++) { ctx.beginPath(); ctx.arc(0, r * 0.65, r * 0.3 * k, -Math.PI * 0.85, -Math.PI * 0.15); ctx.stroke(); }
      ctx.globalAlpha = 1;
    }
    fan(); outline();
  } else if (shape === "clam" || shape === "mussel" || shape === "oyster") {
    const path = () => {
      if (shape === "mussel") {
        ctx.beginPath();
        ctx.moveTo(-r * 0.15, r * 0.95);
        ctx.bezierCurveTo(-r * 0.7, r * 0.4, -r * 0.55, -r * 0.8, r * 0.05, -r * 0.98);
        ctx.bezierCurveTo(r * 0.6, -r * 0.8, r * 0.45, r * 0.4, -r * 0.15, r * 0.95);
        ctx.closePath();
      } else if (shape === "oyster") {
        const pts = [];
        for (let i = 0; i < 11; i++) { const a = (i / 11) * Math.PI * 2; const k = 0.8 + rand() * 0.35; pts.push([Math.cos(a) * r * 0.95 * k, Math.sin(a) * r * 0.8 * k]); }
        mkBlob(ctx, pts);
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.8);
        ctx.bezierCurveTo(r * 0.9, -r * 0.7, r * 1.15, r * 0.55, 0, r * 0.75);
        ctx.bezierCurveTo(-r * 1.15, r * 0.55, -r * 0.9, -r * 0.7, 0, -r * 0.8);
        ctx.closePath();
      }
    };
    path(); body(); ctx.fill();
    clipPattern(path);
    ctx.save(); path(); ctx.clip();
    if (shape === "mussel") {
      const sh = ctx.createLinearGradient(-r, 0, r, 0);
      sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(0.5, mkAlpha(c2, 0.45)); sh.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sh; ctx.fillRect(-r, -r, r * 2, r * 2);
    }
    if (pat === "pearl" || shape === "oyster") {
      const pg = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.7);
      pg.addColorStop(0, "rgba(240,240,255,0.85)"); pg.addColorStop(0.6, "rgba(210,220,240,0.5)"); pg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = pg; mkEllipse(ctx, 0, 0, r * 0.62, r * 0.5); ctx.fill();
    }
    ctx.strokeStyle = mkShade(c1, 0); ctx.globalAlpha = 0.45; ctx.lineWidth = r * 0.04;
    for (let k = 1; k <= 5; k++) { mkEllipse(ctx, 0, shape === "mussel" ? r * 0.6 : r * 0.55, r * 0.22 * k, r * 0.2 * k); ctx.stroke(); }
    ctx.globalAlpha = 1;
    ctx.restore();
    path(); outline();
  } else if (shape === "cowrie" || shape === "olive" || shape === "cone") {
    const path = () => {
      if (shape === "cone") {
        ctx.beginPath();
        ctx.moveTo(0, r * 1.0);
        ctx.lineTo(-r * 0.62, -r * 0.55); ctx.quadraticCurveTo(0, -r * 0.95, r * 0.62, -r * 0.55);
        ctx.closePath();
      } else if (shape === "olive") mkEllipse(ctx, 0, 0, r * 0.42, r * 0.95);
      else mkEllipse(ctx, 0, 0, r * 0.68, r * 0.92);
    };
    path(); body(); ctx.fill();
    clipPattern(path);
    // gloss
    ctx.save(); path(); ctx.clip();
    ctx.fillStyle = "rgba(255,255,255,0.4)"; mkEllipse(ctx, -r * 0.2, -r * 0.35, r * 0.18, r * 0.4, 0.2); ctx.fill();
    if (shape === "cowrie") {
      ctx.strokeStyle = mkShade(c1, -0.4); ctx.lineWidth = r * 0.06;
      ctx.beginPath(); ctx.moveTo(r * 0.05, -r * 0.8); ctx.quadraticCurveTo(r * 0.22, 0, r * 0.05, r * 0.8); ctx.stroke();
      ctx.lineWidth = r * 0.03;
      for (let k = -6; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(r * 0.1, k * r * 0.11); ctx.lineTo(r * 0.24, k * r * 0.11); ctx.stroke(); }
    }
    if (shape === "olive") { ctx.strokeStyle = mkShade(c1, -0.3); ctx.lineWidth = r * 0.04; ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.55); ctx.lineTo(r * 0.4, -r * 0.7); ctx.stroke(); }
    if (shape === "cone") { ctx.strokeStyle = mkShade(c1, -0.3); ctx.lineWidth = r * 0.04; for (let k = 1; k < 3; k++) { ctx.beginPath(); ctx.arc(0, -r * 1.6, r * (0.9 + k * 0.1), Math.PI * 0.35, Math.PI * 0.65); ctx.stroke(); } }
    ctx.restore();
    path(); outline();
  } else if (shape === "conch" || shape === "whelk" || shape === "murex" || shape === "auger" || shape === "turban" || shape === "tusk") {
    // spiral shells, standing up: a body whorl and a spire of smaller whorls
    const long = { auger: 1.9, whelk: 1.25, murex: 1.2, conch: 1.0, turban: 0.85, tusk: 1.9 }[shape];
    const whorls = { auger: 9, whelk: 5, murex: 5, conch: 5, turban: 4, tusk: 1 }[shape];
    if (shape === "tusk") {
      ctx.beginPath();
      ctx.moveTo(-r * 0.25, r * 0.95); ctx.quadraticCurveTo(-r * 0.1, -r * 0.2, r * 0.45, -r * 0.95);
      ctx.lineTo(r * 0.52, -r * 0.9); ctx.quadraticCurveTo(r * 0.15, -r * 0.1, r * 0.12, r * 0.98); ctx.closePath();
      body(); ctx.fill(); outline();
      ctx.restore();
      return;
    }
    const top = -r * long * 0.55, bottom = r * 0.95;
    for (let i = whorls - 1; i >= 0; i--) {
      const t = i / whorls;
      const wy = bottom - (bottom - top) * (1 - Math.pow(1 - t, 1.3)) - r * 0.25;
      const wr = r * (shape === "auger" ? 0.42 : 0.72) * Math.pow(0.72, i) * (shape === "turban" ? 1.15 : 1);
      const path = () => mkEllipse(ctx, 0, wy, wr, wr * (shape === "turban" ? 0.75 : 0.62));
      path(); body(); ctx.fill();
      clipPattern(path);
      path(); outline();
      if (shape === "murex" || shape === "conch") {
        ctx.fillStyle = mkShade(c0, -0.15);
        const spikes = shape === "murex" ? 7 : 5;
        for (let k = 0; k < spikes; k++) {
          const a = Math.PI + (k / (spikes - 1)) * Math.PI;
          const sx = Math.cos(a) * wr, sy = wy + Math.sin(a) * wr * 0.62;
          ctx.beginPath(); ctx.moveTo(sx - wr * 0.12, sy); ctx.lineTo(sx * 1.25, sy - wr * (shape === "murex" ? 0.45 : 0.28)); ctx.lineTo(sx + wr * 0.12, sy); ctx.closePath(); ctx.fill();
        }
      }
    }
    // the opening (aperture) on the body whorl
    if (shape === "conch") {
      const lip = ctx.createLinearGradient(0, 0, r, r);
      lip.addColorStop(0, mkShade(c2, 0.3)); lip.addColorStop(1, c1);
      ctx.fillStyle = lip;
      ctx.beginPath(); ctx.moveTo(r * 0.05, -r * 0.1); ctx.quadraticCurveTo(r * 1.05, r * 0.1, r * 0.35, r * 0.95); ctx.quadraticCurveTo(r * 0.05, r * 0.5, r * 0.05, -r * 0.1); ctx.fill();
    } else if (shape !== "turban") {
      ctx.fillStyle = mkShade(c1, -0.2);
      mkEllipse(ctx, r * 0.12, r * 0.55, r * 0.16, r * 0.3, -0.2); ctx.fill();
    } else {
      ctx.fillStyle = mkShade(c2, 0.4);
      mkEllipse(ctx, r * 0.2, r * 0.45, r * 0.28, r * 0.22); ctx.fill();
    }
    ctx.fillStyle = "rgba(255,255,255,0.35)"; mkEllipse(ctx, -r * 0.25, r * 0.2, r * 0.12, r * 0.25, 0.3); ctx.fill();
  } else if (shape === "limpet") {
    const path = () => mkEllipse(ctx, 0, r * 0.1, r * 0.95, r * 0.8);
    path(); body(); ctx.fill();
    ctx.strokeStyle = c1; ctx.lineWidth = r * 0.06;
    for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, -r * 0.1); ctx.lineTo(Math.cos(a) * r * 0.92, r * 0.1 + Math.sin(a) * r * 0.78); ctx.stroke(); }
    ctx.fillStyle = mkShade(c2, 0.3); mkEllipse(ctx, 0, -r * 0.1, r * 0.12, r * 0.1); ctx.fill();
    path(); outline();
  } else if (shape === "moon" || shape === "nautilus") {
    const path = () => mkEllipse(ctx, 0, 0, r * 0.95, r * 0.88);
    path(); body(); ctx.fill();
    ctx.save(); path(); ctx.clip();
    if (shape === "nautilus") {
      ctx.strokeStyle = c1; ctx.lineWidth = r * 0.12;
      for (let k = 0; k < 9; k++) { const a = -0.8 + k * 0.32; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.2, Math.sin(a) * r * 0.2); ctx.quadraticCurveTo(Math.cos(a + 0.4) * r * 0.7, Math.sin(a + 0.4) * r * 0.7, Math.cos(a + 0.2) * r, Math.sin(a + 0.2) * r); ctx.stroke(); }
    } else mkShellPattern(ctx, pat, r, c1, c2, rand);
    ctx.strokeStyle = mkShade(c1, -0.2); ctx.lineWidth = r * 0.05;
    ctx.beginPath();
    for (let t = 0; t < 12.5; t += 0.1) { const rr = r * 0.05 * Math.exp(t * 0.24); const px = Math.cos(t) * rr * 0.9, py = Math.sin(t) * rr * 0.85; if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.35)"; mkEllipse(ctx, -r * 0.35, -r * 0.4, r * 0.25, r * 0.12, -0.5); ctx.fill();
    ctx.restore();
    path(); outline();
  } else if (shape === "sanddollar" || shape === "urchin") {
    const path = () => mkEllipse(ctx, 0, 0, r * 0.95, r * (shape === "urchin" ? 0.88 : 0.9));
    if (shape === "urchin" && pat !== "plain") {
      ctx.strokeStyle = c1; ctx.lineWidth = r * 0.06; ctx.lineCap = "round";
      for (let k = 0; k < 44; k++) { const a = k / 44 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.7, Math.sin(a) * r * 0.65); ctx.lineTo(Math.cos(a) * r * 1.15, Math.sin(a) * r * 1.08); ctx.stroke(); }
    }
    path(); body(); ctx.fill();
    ctx.fillStyle = mkShade(c1, 0);
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI / 2 + k * Math.PI * 2 / 5;
      ctx.save(); ctx.rotate(a);
      if (shape === "sanddollar") { ctx.globalAlpha = 0.6; mkEllipse(ctx, r * 0.36, 0, r * 0.3, r * 0.09); ctx.fill(); ctx.globalAlpha = 1; }
      else for (let d = 0.2; d < 0.85; d += 0.13) { mkEllipse(ctx, r * d, -r * 0.06, r * 0.035, r * 0.035); ctx.fill(); mkEllipse(ctx, r * d, r * 0.06, r * 0.035, r * 0.035); ctx.fill(); }
      ctx.restore();
    }
    path(); outline();
  } else if (shape === "starfish") {
    const path = () => {
      ctx.beginPath();
      for (let k = 0; k < 10; k++) {
        const a = -Math.PI / 2 + k * Math.PI / 5;
        const rr = k % 2 ? r * 0.38 : r * 1.0;
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr + r * 0.05);
      }
      ctx.closePath();
    };
    ctx.lineJoin = "round";
    path(); body(); ctx.fill();
    ctx.fillStyle = c1;
    for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 5; for (let d = 0.15; d < 0.85; d += 0.14) { mkEllipse(ctx, Math.cos(a) * r * d, Math.sin(a) * r * d + r * 0.05, r * 0.045, r * 0.045); ctx.fill(); } }
    path(); ctx.lineWidth = r * 0.05; outline();
  } else if (shape === "crab") {
    ctx.fillStyle = mkShade(c0, -0.15);
    for (const s of [-1, 1]) {
      for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(s * r * (0.7 + k * 0.08), r * (0.05 + k * 0.22), r * 0.32, r * 0.07, s * (0.5 + k * 0.25), 0, Math.PI * 2); ctx.fill(); }
      mkEllipse(ctx, s * r * 0.72, -r * 0.55, r * 0.22, r * 0.17, s * 0.5); ctx.fill();
    }
    const path = () => mkEllipse(ctx, 0, 0, r * 0.72, r * 0.52);
    path(); body(); ctx.fill();
    clipPattern(path);
    path(); outline();
  } else if (shape === "coral") {
    ctx.strokeStyle = c0; ctx.lineCap = "round";
    const branch = (x0, y0, a, len, w, depth) => {
      const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len;
      ctx.lineWidth = w; ctx.strokeStyle = depth % 2 ? c0 : mkShade(c0, 0.15);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      if (depth > 0) { branch(x1, y1, a - 0.45 - rand() * 0.2, len * 0.72, w * 0.72, depth - 1); branch(x1, y1, a + 0.45 + rand() * 0.2, len * 0.72, w * 0.72, depth - 1); }
    };
    branch(0, r * 0.95, -Math.PI / 2, r * 0.55, r * 0.22, 3);
  } else {
    mkEllipse(ctx, 0, 0, r * 0.9, r * 0.8); body(); ctx.fill();
  }
  ctx.restore();
}

// ---------- Item pictures (for the cards: drawn once, kept as pictures) ----------

const mkPictureCache = new Map();
function mkItemPicture(item, px = 96) {
  const key = (item ? item.id : "?") + "@" + px;
  if (mkPictureCache.has(key)) return mkPictureCache.get(key);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = px;
  const ctx = canvas.getContext("2d");
  try {
    if (item && item.art && item.art.art === "shell") mkDrawShell(ctx, px / 2, px * 0.48, px * 0.92, item.art, item.id);
    else if (item && item.art) mkDrawStone(ctx, px / 2, px * 0.48, px * 0.92, item.art, item.id);
    else {
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      const emoji = (item && item.emoji) || "❓";
      const many = [...emoji].filter((ch) => /\p{Extended_Pictographic}/u.test(ch)).length;
      ctx.font = `${Math.round(px * (many > 1 ? 0.48 : 0.7))}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
      ctx.fillText(emoji, px / 2, px * 0.54);
    }
  } catch (error) { reportProblem(error, "market picture"); }
  const url = canvas.toDataURL();
  mkPictureCache.set(key, url);
  return url;
}

// ---------- People ----------

const MK_SKIN = { s1: "#f6d8c4", s2: "#eec3a3", s3: "#d9a27c", s4: "#b97c56", s5: "#8b5a3c", s6: "#5d3b27" };
const MK_HAIR = { black: "#221c19", brown: "#5b3b22", blond: "#d8b468", red: "#a8492a", gray: "#9b9a98", white: "#e9e6df" };

function mkLookColors(look) {
  look = look || {};
  const skin = MK_SKIN[look.skin] || MK_SKIN.s3;
  let hair = MK_HAIR[look.hairColor] || MK_HAIR.brown;
  if (look.age === "old" && !look.hairColor) hair = MK_HAIR.gray;
  return { skin, hair, shirt: look.shirt || "#3b6ea5", apron: look.apron || null };
}

// A hat's color: from the look (look.hatColor), or a nice one for that kind of hat.
function mkHatColor(look) {
  if (look.hatColor) return look.hatColor;
  return { kippah: "#2b3a67", cap: "#c0392b", sunhat: "#f2e3c2", tichel: "#7b3f8c", beanie: "#2e7d5b", fedora: "#3d3a36", straw: "#e3c07a", bandana: "#c0392b", keffiyeh: "#f4f1ea", sombrero: "#d8b56a", flatcap: "#5a5248" }[look.hat] || "#555";
}

// A trader or customer, big: head and shoulders, centered at (cx, cy) = the middle of the face. s = head size.
// mood: "calm" | "happy" | "laugh" | "annoyed" | "angry" | "think" | "surprised" | "sad". talk: 0…1 (mouth open). blink: true = eyes shut.
function mkDrawPortrait(ctx, cx, cy, s, look, mood = "calm", talk = 0, blink = false) {
  look = look || {};
  const col = mkLookColors(look);
  const fem = look.g === "f";
  const old = look.age === "old", teen = look.age === "teen" || look.age === "kid";
  const hairStyle = look.hair || (fem ? "long" : "short");
  const hatKind = look.hat && look.hat !== "none" ? look.hat : null;
  const hatCol = mkHatColor(look);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineCap = "round"; ctx.lineJoin = "round";

  // --- body ---
  const shW = s * (teen ? 1.45 : 1.75) * (fem ? 0.92 : 1);
  ctx.fillStyle = col.shirt;
  ctx.beginPath();
  ctx.moveTo(-shW, s * 3.2);
  ctx.bezierCurveTo(-shW, s * 1.55, -shW * 0.75, s * 1.15, -s * 0.35, s * 1.05);
  ctx.lineTo(s * 0.35, s * 1.05);
  ctx.bezierCurveTo(shW * 0.75, s * 1.15, shW, s * 1.55, shW, s * 3.2);
  ctx.closePath(); ctx.fill();
  // shirt shading
  const sg = ctx.createLinearGradient(-shW, 0, shW, 0);
  sg.addColorStop(0, "rgba(0,0,0,0.18)"); sg.addColorStop(0.4, "rgba(255,255,255,0.06)"); sg.addColorStop(1, "rgba(0,0,0,0.22)");
  ctx.fillStyle = sg; ctx.fill();
  // neck
  ctx.fillStyle = mkShade(col.skin, -0.12);
  ctx.beginPath(); ctx.moveTo(-s * 0.3, s * 0.6); ctx.lineTo(-s * 0.33, s * 1.12); ctx.quadraticCurveTo(0, s * 1.38, s * 0.33, s * 1.12); ctx.lineTo(s * 0.3, s * 0.6); ctx.closePath(); ctx.fill();
  // collar
  ctx.strokeStyle = mkShade(col.shirt, -0.35); ctx.lineWidth = s * 0.06;
  ctx.beginPath(); ctx.moveTo(-s * 0.42, s * 1.08); ctx.lineTo(0, s * 1.45); ctx.lineTo(s * 0.42, s * 1.08); ctx.stroke();
  if (col.apron) {
    ctx.fillStyle = col.apron;
    mkRoundRect(ctx, -shW * 0.62, s * 1.75, shW * 1.24, s * 1.6, s * 0.15); ctx.fill();
    ctx.strokeStyle = mkShade(col.apron, -0.2); ctx.lineWidth = s * 0.09;
    ctx.beginPath(); ctx.moveTo(-shW * 0.5, s * 1.8); ctx.lineTo(-s * 0.3, s * 1.1); ctx.moveTo(shW * 0.5, s * 1.8); ctx.lineTo(s * 0.3, s * 1.1); ctx.stroke();
    ctx.fillStyle = mkShade(col.apron, -0.12);
    mkRoundRect(ctx, -s * 0.45, s * 2.3, s * 0.9, s * 0.45, s * 0.08); ctx.fill(); // a pocket
  }
  if (look.extra === "necklace") {
    ctx.strokeStyle = "#d4af37"; ctx.lineWidth = s * 0.05;
    ctx.beginPath(); ctx.arc(0, s * 0.95, s * 0.48, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke();
    ctx.fillStyle = "#2a9d8f"; mkEllipse(ctx, 0, s * 1.43, s * 0.08, s * 0.1); ctx.fill();
  }
  if (look.extra === "scarf") {
    ctx.fillStyle = look.scarfColor || "#c0392b";
    ctx.beginPath(); ctx.moveTo(-s * 0.6, s * 0.95); ctx.quadraticCurveTo(0, s * 1.45, s * 0.6, s * 0.95); ctx.lineTo(s * 0.55, s * 1.3); ctx.quadraticCurveTo(0, s * 1.7, -s * 0.55, s * 1.3); ctx.closePath(); ctx.fill();
    mkRoundRect(ctx, s * 0.15, s * 1.3, s * 0.3, s * 0.9, s * 0.08); ctx.fill();
  }

  // --- hair behind the head (long hair, braids, ponytail) ---
  ctx.fillStyle = col.hair;
  if (!hatKind || hatKind === "kippah" || hatKind === "cap" || hatKind === "bandana" || hatKind === "flatcap" || hatKind === "beanie") {
    if (hairStyle === "long" || hairStyle === "wavy") {
      ctx.beginPath();
      ctx.moveTo(-s * 0.95, -s * 0.2);
      ctx.quadraticCurveTo(-s * 1.15, s * 0.9, -s * 0.85, s * 1.5);
      ctx.lineTo(s * 0.85, s * 1.5);
      ctx.quadraticCurveTo(s * 1.15, s * 0.9, s * 0.95, -s * 0.2);
      ctx.closePath(); ctx.fill();
    } else if (hairStyle === "braids") {
      for (const sd of [-1, 1]) for (let k = 0; k < 5; k++) { mkEllipse(ctx, sd * s * 0.86, s * (0.2 + k * 0.3), s * 0.16, s * 0.17); ctx.fill(); }
    } else if (hairStyle === "ponytail") {
      mkEllipse(ctx, s * 0.95, s * 0.1, s * 0.25, s * 0.6, 0.35); ctx.fill();
    }
  }

  // --- head ---
  // ears
  ctx.fillStyle = mkShade(col.skin, -0.05);
  mkEllipse(ctx, -s * 0.86, s * 0.02, s * 0.16, s * 0.24); ctx.fill();
  mkEllipse(ctx, s * 0.86, s * 0.02, s * 0.16, s * 0.24); ctx.fill();
  const hg = ctx.createRadialGradient(-s * 0.25, -s * 0.35, s * 0.2, 0, 0, s * 1.15);
  hg.addColorStop(0, mkShade(col.skin, 0.1)); hg.addColorStop(1, mkShade(col.skin, -0.12));
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.62, -s, s * 0.88, -s * 0.55, s * 0.86, -s * 0.05);
  ctx.bezierCurveTo(s * 0.86, s * 0.55, s * 0.5, s * 0.9, 0, s * (fem ? 0.9 : 0.95));
  ctx.bezierCurveTo(-s * 0.5, s * 0.9, -s * 0.86, s * 0.55, -s * 0.86, -s * 0.05);
  ctx.bezierCurveTo(-s * 0.88, -s * 0.55, -s * 0.62, -s, 0, -s);
  ctx.closePath(); ctx.fill();
  if (look.extra === "earrings") {
    ctx.fillStyle = "#e3b341";
    mkEllipse(ctx, -s * 0.86, s * 0.3, s * 0.07, s * 0.07); ctx.fill();
    mkEllipse(ctx, s * 0.86, s * 0.3, s * 0.07, s * 0.07); ctx.fill();
  }

  // --- beard (under the mouth) ---
  const beard = look.beard || "none";
  if (beard === "stubble") {
    ctx.fillStyle = mkAlpha(look.hairColor === "white" || look.hairColor === "gray" ? "#8a8a8a" : "#3a2f2a", 0.28);
    ctx.beginPath(); ctx.moveTo(-s * 0.75, s * 0.15); ctx.quadraticCurveTo(-s * 0.6, s * 0.9, 0, s * 0.93); ctx.quadraticCurveTo(s * 0.6, s * 0.9, s * 0.75, s * 0.15); ctx.quadraticCurveTo(0, s * 0.55, -s * 0.75, s * 0.15); ctx.fill();
  } else if (beard === "short" || beard === "full") {
    const long = beard === "full" ? 1.35 : 1.0;
    ctx.fillStyle = col.hair;
    ctx.beginPath(); ctx.moveTo(-s * 0.84, -s * 0.05);
    ctx.quadraticCurveTo(-s * 0.8, s * 0.9 * long, 0, s * 1.05 * long);
    ctx.quadraticCurveTo(s * 0.8, s * 0.9 * long, s * 0.84, -s * 0.05);
    ctx.quadraticCurveTo(s * 0.62, s * 0.4, s * 0.3, s * 0.42);
    ctx.quadraticCurveTo(0, s * 0.3, -s * 0.3, s * 0.42);
    ctx.quadraticCurveTo(-s * 0.62, s * 0.4, -s * 0.84, -s * 0.05);
    ctx.fill();
  }

  // --- face ---
  const ey = -s * 0.08, ex = s * 0.33;
  // eyebrows (they show the mood)
  const brow = { calm: [0, 0], happy: [-0.06, 0.1], laugh: [-0.08, 0.12], annoyed: [0.06, -0.22], angry: [0.1, -0.35], think: [-0.1, 0.2], surprised: [-0.16, 0.05], sad: [0.0, 0.3] }[mood] || [0, 0];
  ctx.strokeStyle = look.hairColor === "white" ? "#bdb8ad" : mkShade(col.hair, -0.1);
  ctx.lineWidth = s * 0.075;
  for (const sd of [-1, 1]) {
    const tilt = (mood === "think" && sd === 1) ? -0.12 : 0;
    ctx.beginPath();
    ctx.moveTo(sd * ex - sd * s * 0.17, ey - s * 0.24 + brow[0] * s + tilt * s);
    ctx.quadraticCurveTo(sd * ex, ey - s * 0.3 + brow[0] * s + tilt * s, sd * ex + sd * s * 0.17, ey - s * 0.24 + brow[0] * s - brow[1] * s * 0.5 + tilt * s);
    ctx.stroke();
  }
  // eyes
  const happyEyes = mood === "laugh";
  for (const sd of [-1, 1]) {
    if (blink || happyEyes) {
      ctx.strokeStyle = "#2b211c"; ctx.lineWidth = s * 0.05;
      ctx.beginPath();
      if (happyEyes) ctx.arc(sd * ex, ey + s * 0.03, s * 0.1, Math.PI * 1.15, Math.PI * 1.85);
      else { ctx.moveTo(sd * ex - s * 0.11, ey); ctx.lineTo(sd * ex + s * 0.11, ey); }
      ctx.stroke();
      continue;
    }
    const open = mood === "surprised" ? 1.25 : mood === "annoyed" ? 0.7 : 1;
    ctx.fillStyle = "#ffffff";
    mkEllipse(ctx, sd * ex, ey, s * 0.14, s * 0.11 * open); ctx.fill();
    ctx.fillStyle = look.eyes || "#3b2a20";
    mkEllipse(ctx, sd * ex + s * 0.01, ey + s * 0.005, s * 0.075, s * 0.08 * Math.min(1, open)); ctx.fill();
    ctx.fillStyle = "#ffffff";
    mkEllipse(ctx, sd * ex + s * 0.035, ey - s * 0.03, s * 0.025, s * 0.025); ctx.fill();
    if (mood === "annoyed" || mood === "angry") { // heavy lids
      ctx.fillStyle = mkShade(col.skin, -0.08);
      ctx.fillRect(sd * ex - s * 0.16, ey - s * 0.15, s * 0.32, s * 0.09);
    }
  }
  if (old) {
    ctx.strokeStyle = mkAlpha("#6b4a35", 0.35); ctx.lineWidth = s * 0.025;
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * (ex + s * 0.2), ey); ctx.lineTo(sd * (ex + s * 0.3), ey - s * 0.05); ctx.moveTo(sd * (ex + s * 0.2), ey + s * 0.05); ctx.lineTo(sd * (ex + s * 0.3), ey + s * 0.08); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-s * 0.3, -s * 0.55); ctx.quadraticCurveTo(0, -s * 0.6, s * 0.3, -s * 0.55); ctx.stroke();
  }
  // glasses
  if (look.glasses) {
    ctx.strokeStyle = "#2a2a2a"; ctx.lineWidth = s * 0.045;
    for (const sd of [-1, 1]) { mkRoundRect(ctx, sd * ex - s * 0.2, ey - s * 0.15, s * 0.4, s * 0.3, s * 0.1); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-ex + s * 0.2, ey - s * 0.03); ctx.quadraticCurveTo(0, ey - s * 0.09, ex - s * 0.2, ey - s * 0.03); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    for (const sd of [-1, 1]) { mkRoundRect(ctx, sd * ex - s * 0.18, ey - s * 0.13, s * 0.36, s * 0.26, s * 0.09); ctx.fill(); }
  }
  // nose
  ctx.strokeStyle = mkShade(col.skin, -0.3); ctx.lineWidth = s * 0.05;
  ctx.beginPath(); ctx.moveTo(-s * 0.02, ey + s * 0.08); ctx.quadraticCurveTo(-s * 0.12, ey + s * 0.33, -s * 0.02, ey + s * 0.36); ctx.quadraticCurveTo(s * 0.06, ey + s * 0.38, s * 0.11, ey + s * 0.33); ctx.stroke();
  // cheeks
  if (mood === "happy" || mood === "laugh" || fem || teen) {
    ctx.fillStyle = "rgba(235,110,100,0.18)";
    mkEllipse(ctx, -s * 0.5, s * 0.25, s * 0.15, s * 0.09); ctx.fill();
    mkEllipse(ctx, s * 0.5, s * 0.25, s * 0.15, s * 0.09); ctx.fill();
  }
  // mouth
  const my = s * 0.52;
  const lip = fem ? "#b44a55" : mkShade(col.skin, -0.45);
  const open = Math.max(talk, mood === "laugh" ? 0.7 : mood === "surprised" ? 0.6 : 0);
  if (open > 0.08) {
    ctx.fillStyle = "#5a2026";
    const w = mood === "surprised" ? s * 0.13 : s * 0.24;
    mkEllipse(ctx, 0, my + s * 0.02, w, s * 0.05 + open * s * 0.13); ctx.fill();
    if (mood === "laugh" || mood === "happy") { ctx.fillStyle = "#ffffff"; ctx.fillRect(-w * 0.7, my - s * 0.03, w * 1.4, s * 0.05); }
  } else {
    ctx.strokeStyle = lip; ctx.lineWidth = s * 0.06;
    ctx.beginPath();
    if (mood === "happy") { ctx.moveTo(-s * 0.24, my - s * 0.04); ctx.quadraticCurveTo(0, my + s * 0.16, s * 0.24, my - s * 0.04); }
    else if (mood === "annoyed" || mood === "angry" || mood === "sad") { ctx.moveTo(-s * 0.2, my + s * 0.06); ctx.quadraticCurveTo(0, my - s * 0.06, s * 0.2, my + s * 0.06); }
    else if (mood === "think") { ctx.moveTo(-s * 0.15, my + s * 0.02); ctx.lineTo(s * 0.18, my - s * 0.03); }
    else { ctx.moveTo(-s * 0.18, my); ctx.quadraticCurveTo(0, my + s * 0.06, s * 0.18, my); }
    ctx.stroke();
  }
  if (beard === "mustache" || beard === "short" || beard === "full") {
    ctx.fillStyle = col.hair;
    ctx.beginPath(); ctx.moveTo(-s * 0.32, my - s * 0.02); ctx.quadraticCurveTo(-s * 0.15, my - s * 0.2, 0, my - s * 0.12); ctx.quadraticCurveTo(s * 0.15, my - s * 0.2, s * 0.32, my - s * 0.02); ctx.quadraticCurveTo(0, my - s * 0.06, -s * 0.32, my - s * 0.02); ctx.fill();
  }

  // --- hair on top ---
  ctx.fillStyle = col.hair;
  const covered = hatKind && ["tichel", "keffiyeh", "beanie", "sunhat", "straw", "sombrero", "fedora"].includes(hatKind);
  if (!covered && hairStyle !== "bald") {
    if (hairStyle === "buzz") {
      ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.moveTo(-s * 0.84, -s * 0.2); ctx.bezierCurveTo(-s * 0.85, -s * 1.05, s * 0.85, -s * 1.05, s * 0.84, -s * 0.2); ctx.quadraticCurveTo(0, -s * 0.78, -s * 0.84, -s * 0.2); ctx.fill();
      ctx.globalAlpha = 1;
    } else if (hairStyle === "curly") {
      for (let k = 0; k < 13; k++) {
        const a = Math.PI * 1.02 + (k / 12) * Math.PI * 0.96;
        mkEllipse(ctx, Math.cos(a) * s * 0.86, -s * 0.12 + Math.sin(a) * s * 0.95, s * 0.24, s * 0.22); ctx.fill();
      }
      mkEllipse(ctx, 0, -s * 0.78, s * 0.6, s * 0.28); ctx.fill();
    } else {
      // a cap of hair with a part
      ctx.beginPath();
      ctx.moveTo(-s * 0.9, s * (hairStyle === "short" ? -0.05 : 0.15));
      ctx.bezierCurveTo(-s * 1.0, -s * 1.15, s * 1.0, -s * 1.15, s * 0.9, s * (hairStyle === "short" ? -0.05 : 0.15));
      ctx.quadraticCurveTo(s * 0.8, -s * 0.5, s * 0.25, -s * 0.62);
      ctx.quadraticCurveTo(-s * 0.4, -s * 0.5, -s * 0.72, -s * 0.35);
      ctx.quadraticCurveTo(-s * 0.85, -s * 0.2, -s * 0.9, s * (hairStyle === "short" ? -0.05 : 0.15));
      ctx.fill();
      if (hairStyle === "bun") { mkEllipse(ctx, 0, -s * 1.08, s * 0.3, s * 0.24); ctx.fill(); }
      if (hairStyle === "wavy") { for (let k = 0; k < 4; k++) { mkEllipse(ctx, -s * 0.55 + k * s * 0.36, -s * 0.78, s * 0.22, s * 0.16); ctx.fill(); } }
    }
  } else if (hairStyle === "bald" && old && !hatKind) {
    ctx.globalAlpha = 0.8;
    for (const sd of [-1, 1]) { mkEllipse(ctx, sd * s * 0.8, -s * 0.25, s * 0.13, s * 0.3, sd * 0.2); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  // a pencil behind the ear
  if (look.extra === "pencil") {
    ctx.fillStyle = "#f2c230"; ctx.save(); ctx.translate(s * 0.86, -s * 0.15); ctx.rotate(-0.9);
    ctx.fillRect(-s * 0.4, -s * 0.04, s * 0.7, s * 0.08); ctx.fillStyle = "#f3d9b1"; ctx.beginPath(); ctx.moveTo(s * 0.3, -s * 0.04); ctx.lineTo(s * 0.42, 0); ctx.lineTo(s * 0.3, s * 0.04); ctx.fill(); ctx.restore();
  }

  // --- hats ---
  if (hatKind) {
    ctx.fillStyle = hatCol;
    if (hatKind === "kippah") {
      mkEllipse(ctx, s * 0.05, -s * 0.95, s * 0.42, s * 0.16, 0.08); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = s * 0.03; mkEllipse(ctx, s * 0.05, -s * 0.95, s * 0.32, s * 0.1, 0.08); ctx.stroke();
    } else if (hatKind === "cap" || hatKind === "flatcap") {
      ctx.beginPath(); ctx.moveTo(-s * 0.88, -s * 0.35); ctx.bezierCurveTo(-s * 0.9, -s * 1.15, s * 0.9, -s * 1.15, s * 0.88, -s * 0.35); ctx.closePath(); ctx.fill();
      ctx.fillStyle = mkShade(hatCol, -0.2);
      if (hatKind === "cap") { ctx.beginPath(); ctx.ellipse(-s * 0.15, -s * 0.38, s * 0.95, s * 0.16, -0.05, Math.PI, Math.PI * 2); ctx.fill(); }
      else { mkEllipse(ctx, 0, -s * 0.42, s * 0.92, s * 0.13); ctx.fill(); }
    } else if (hatKind === "beanie") {
      ctx.beginPath(); ctx.moveTo(-s * 0.9, -s * 0.25); ctx.bezierCurveTo(-s * 0.95, -s * 1.25, s * 0.95, -s * 1.25, s * 0.9, -s * 0.25); ctx.closePath(); ctx.fill();
      ctx.fillStyle = mkShade(hatCol, -0.2); mkRoundRect(ctx, -s * 0.92, -s * 0.42, s * 1.84, s * 0.24, s * 0.1); ctx.fill();
      ctx.fillStyle = mkShade(hatCol, 0.3); mkEllipse(ctx, 0, -s * 1.12, s * 0.16, s * 0.14); ctx.fill();
    } else if (hatKind === "tichel" || hatKind === "keffiyeh" || hatKind === "bandana") {
      ctx.beginPath();
      if (hatKind === "bandana") { ctx.moveTo(-s * 0.9, -s * 0.3); ctx.bezierCurveTo(-s * 0.95, -s * 1.15, s * 0.95, -s * 1.15, s * 0.9, -s * 0.3); ctx.quadraticCurveTo(0, -s * 0.5, -s * 0.9, -s * 0.3); }
      else {
        ctx.moveTo(-s * 0.95, s * (hatKind === "keffiyeh" ? 1.1 : 0.2));
        ctx.bezierCurveTo(-s * 1.15, -s * 1.3, s * 1.15, -s * 1.3, s * 0.95, s * (hatKind === "keffiyeh" ? 1.1 : 0.2));
        ctx.lineTo(s * 0.8, s * 0.1); ctx.quadraticCurveTo(s * 0.75, -s * 0.58, 0, -s * 0.62); ctx.quadraticCurveTo(-s * 0.75, -s * 0.58, -s * 0.8, s * 0.1);
      }
      ctx.closePath(); ctx.fill();
      ctx.save(); ctx.clip();
      if (hatKind === "keffiyeh") {
        ctx.strokeStyle = "rgba(180,30,40,0.7)"; ctx.lineWidth = s * 0.04;
        for (let k = -12; k <= 12; k++) { ctx.beginPath(); ctx.moveTo(k * s * 0.16, -s * 1.3); ctx.lineTo(k * s * 0.16 + s * 1.2, s * 1.2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(k * s * 0.16, -s * 1.3); ctx.lineTo(k * s * 0.16 - s * 1.2, s * 1.2); ctx.stroke(); }
      } else {
        ctx.fillStyle = mkShade(hatCol, 0.25);
        for (let k = 0; k < 14; k++) { mkEllipse(ctx, -s + (k % 5) * s * 0.5, -s * 1.1 + Math.floor(k / 5) * s * 0.45, s * 0.07, s * 0.07); ctx.fill(); }
      }
      ctx.restore();
      if (hatKind === "keffiyeh") { ctx.fillStyle = "#1d1d1d"; mkEllipse(ctx, 0, -s * 0.72, s * 0.9, s * 0.12); ctx.fill(); }
      if (hatKind === "tichel") { ctx.fillStyle = mkShade(hatCol, -0.15); mkEllipse(ctx, s * 0.1, -s * 1.1, s * 0.35, s * 0.2, 0.3); ctx.fill(); }
    } else if (hatKind === "sunhat" || hatKind === "straw" || hatKind === "sombrero" || hatKind === "fedora") {
      const brim = { sunhat: 1.55, straw: 1.35, sombrero: 2.1, fedora: 1.2 }[hatKind];
      ctx.fillStyle = mkShade(hatCol, -0.1);
      mkEllipse(ctx, 0, -s * 0.62, s * brim, s * 0.22 * (hatKind === "sombrero" ? 1.3 : 1)); ctx.fill();
      ctx.fillStyle = hatCol;
      ctx.beginPath();
      const ch = hatKind === "sombrero" ? 1.75 : hatKind === "fedora" ? 1.35 : 1.25;
      ctx.moveTo(-s * 0.7, -s * 0.62); ctx.bezierCurveTo(-s * 0.72, -s * ch, s * 0.72, -s * ch, s * 0.7, -s * 0.62); ctx.closePath(); ctx.fill();
      ctx.fillStyle = hatKind === "fedora" ? "#1a1a1a" : hatKind === "sombrero" ? "#b3392f" : "#c0392b";
      ctx.fillRect(-s * 0.7, -s * 0.8, s * 1.4, s * 0.12);
      if (hatKind === "straw" || hatKind === "sombrero" || hatKind === "sunhat") {
        ctx.strokeStyle = mkAlpha("#7a5a20", 0.35); ctx.lineWidth = s * 0.02;
        for (let k = 1; k < 4; k++) { mkEllipse(ctx, 0, -s * 0.62, s * brim * k / 4, s * 0.22 * k / 4); ctx.stroke(); }
      }
    }
  }
  ctx.restore();
}

// A little person on the map, standing at (x, y) = their feet. h = their height. dir: "down" | "up" | "left" | "right".
// step: walking (a number that grows while walking: the legs swing), or null standing still.
function mkDrawWalker(ctx, x, y, h, look, dir = "down", step = null, extra = null) {
  look = look || {};
  const col = mkLookColors(look);
  const swing = step === null ? 0 : Math.sin(step * Math.PI * 2);
  const bob = step === null ? 0 : Math.abs(Math.sin(step * Math.PI * 2)) * h * 0.03;
  ctx.save();
  ctx.translate(x, y);
  // shadow
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  mkEllipse(ctx, 0, 0, h * 0.24, h * 0.08); ctx.fill();
  ctx.translate(0, -bob);
  // legs
  ctx.fillStyle = look.pants || "#3a3f4b";
  const side = dir === "left" || dir === "right";
  const lx = side ? 0 : h * 0.07;
  ctx.fillRect(-lx - h * 0.055 + (side ? swing * h * 0.08 : 0), -h * 0.3, h * 0.1, h * 0.3 - (side ? 0 : Math.max(0, swing) * h * 0.04));
  ctx.fillRect(lx - h * 0.045 - (side ? swing * h * 0.08 : 0), -h * 0.3, h * 0.1, h * 0.3 - (side ? 0 : Math.max(0, -swing) * h * 0.04));
  // body
  ctx.fillStyle = col.shirt;
  mkRoundRect(ctx, -h * 0.17, -h * 0.62, h * 0.34, h * 0.36, h * 0.09); ctx.fill();
  if (col.apron && dir !== "up") { ctx.fillStyle = col.apron; ctx.fillRect(-h * 0.12, -h * 0.5, h * 0.24, h * 0.26); }
  // arms
  ctx.fillStyle = mkShade(col.shirt, -0.12);
  if (side) { ctx.save(); ctx.translate(0, -h * 0.56); ctx.rotate(swing * 0.5); ctx.fillRect(-h * 0.04, 0, h * 0.08, h * 0.26); ctx.restore(); }
  else {
    ctx.fillRect(-h * 0.23, -h * 0.58 + swing * h * 0.02, h * 0.07, h * 0.25);
    ctx.fillRect(h * 0.16, -h * 0.58 - swing * h * 0.02, h * 0.07, h * 0.25);
  }
  if (extra) extra(ctx, h); // (a bag, a basket…)
  // head
  const hy = -h * 0.8, hr = h * 0.2;
  ctx.fillStyle = col.skin;
  mkEllipse(ctx, 0, hy, hr, hr * 1.05); ctx.fill();
  // hair / hat
  const hat = look.hat && look.hat !== "none" ? look.hat : null;
  ctx.fillStyle = hat && hat !== "kippah" ? mkHatColor(look) : col.hair;
  if (look.hair !== "bald" || hat) {
    ctx.beginPath();
    if (dir === "up") mkEllipse(ctx, 0, hy, hr * 1.02, hr * 1.07);
    else ctx.ellipse(0, hy - hr * 0.15, hr * 1.04, hr * 0.92, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    if ((look.hair === "long" || look.hair === "braids" || look.hair === "wavy") && !hat) { ctx.fillRect(-hr, hy - hr * 0.2, hr * 2, hr * (dir === "up" ? 1.6 : 0.9)); }
    if (hat === "sunhat" || hat === "straw" || hat === "sombrero" || hat === "fedora") { mkEllipse(ctx, 0, hy - hr * 0.55, hr * (hat === "sombrero" ? 2.0 : 1.55), hr * 0.42); ctx.fill(); }
    if (hat === "kippah") { ctx.fillStyle = mkHatColor(look); mkEllipse(ctx, 0, hy - hr * 0.85, hr * 0.45, hr * 0.2); ctx.fill(); }
  }
  // eyes
  if (dir !== "up") {
    ctx.fillStyle = "#2b211c";
    const ox = dir === "left" ? -hr * 0.35 : dir === "right" ? hr * 0.35 : 0;
    if (dir === "down") { mkEllipse(ctx, -hr * 0.36, hy + hr * 0.1, hr * 0.1, hr * 0.13); ctx.fill(); mkEllipse(ctx, hr * 0.36, hy + hr * 0.1, hr * 0.1, hr * 0.13); ctx.fill(); }
    else { mkEllipse(ctx, ox + (dir === "left" ? -hr * 0.1 : hr * 0.1), hy + hr * 0.1, hr * 0.1, hr * 0.13); ctx.fill(); }
  }
  ctx.restore();
}
