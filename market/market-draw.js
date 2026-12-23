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
    if (item && item.art && typeof mkDrawArt === "function" && mkDrawArt(ctx, px / 2, px * 0.48, px * 0.92, item.art, item.id)) { /* drawn */ }
    else if (item && item.art && typeof mkDrawArt === "function") {
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = `${Math.round(px * 0.7)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
      ctx.fillText(item.emoji || "❓", px / 2, px * 0.54);
    } else if (item && item.art && item.art.art === "shell") mkDrawShell(ctx, px / 2, px * 0.48, px * 0.92, item.art, item.id);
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
// Faces (big, in the stall view) and little walkers (on the map) are drawn with shapes: a fill, a soft shadow
// on the right side (the light comes from the top left) and a thin darker outline. Everything comes from `look`:
//   g: "m"|"f"   age: "kid"|"teen"|"adult"|"old"   skin: "s1" (light) … "s6" (dark)
//   hair: short|buzz|curly|long|wavy|braids|ponytail|bun|bald   hairColor: black|brown|blond|red|auburn|gray|white
//   beard: none|stubble|mustache|short|full   glasses: true|false   shirt: "#color"   apron: "#color" or null
//   hat: none|kippah|cap|beanie|flatcap|fedora|straw|sunhat|sombrero|tichel|keffiyeh|bandana
//   extra: none|necklace|scarf|earrings|pencil|flower|bowtie
//   (optional) eyes, pants, hatColor, scarfColor: "#color"; top: collar|tee|vneck|scoop|blouse|cardigan|hoodie

const MK_SKIN = { s1: "#f8dcc8", s2: "#f0c5a3", s3: "#dba37c", s4: "#bb7b52", s5: "#8e5a3a", s6: "#5f3c27" };
const MK_HAIR = { black: "#2b2220", brown: "#6b4325", blond: "#e2bd6c", red: "#b5512b", auburn: "#7e3420", gray: "#a7a49f", white: "#ece8e0" };

// A color made lighter (amount > 0) or darker (amount < 0), given back as "#rrggbb" (so it can be shaded again).
function mkPpHex(hex, amount) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "#888888"));
  const n = m ? parseInt(m[1], 16) : 0x888888;
  const to = amount > 0 ? 255 : 0, k = Math.min(1, Math.abs(amount));
  const f = (v) => Math.round(v + (to - v) * k);
  return "#" + ((1 << 24) | (f(n >> 16) << 16) | (f((n >> 8) & 255) << 8) | f(n & 255)).toString(16).slice(1);
}
// Two colors mixed: t = 0 → all a, t = 1 → all b.
function mkPpMix(a, b, t) {
  const ma = /^#?([0-9a-f]{6})$/i.exec(String(a || "#888888")), mb = /^#?([0-9a-f]{6})$/i.exec(String(b || "#888888"));
  const na = ma ? parseInt(ma[1], 16) : 0x888888, nb = mb ? parseInt(mb[1], 16) : 0x888888;
  const f = (sh) => Math.round(((na >> sh) & 255) * (1 - t) + ((nb >> sh) & 255) * t);
  return "#" + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1);
}

// All the colors (and the little choices: which collar, which glasses…) of one look. Worked out once and kept.
const mkPpLooks = new WeakMap();
function mkLookColors(look) {
  look = look || {};
  const key = [look.g, look.age, look.skin, look.hair, look.hairColor, look.shirt, look.apron, look.hat, look.hatColor,
    look.extra, look.beard, look.eyes, look.pants, look.top, look.scarfColor, look.glasses, look.skirt, look.graphic].join("|");
  const had = mkPpLooks.get(look);
  if (had && had.key === key) return had;
  const r = mkRand(key);
  const pick = (list) => list[Math.floor(r() * list.length) % list.length];
  const isHex = (h) => /^#[0-9a-f]{6}$/i.test(h || "");
  const fem = look.g === "f", old = look.age === "old", young = look.age === "teen" || look.age === "kid";
  const skin = MK_SKIN[look.skin] || MK_SKIN.s3;
  const hair = MK_HAIR[look.hairColor] || (old ? MK_HAIR.gray : MK_HAIR.brown);
  const pale = look.hairColor === "white" || look.hairColor === "gray" || look.hairColor === "blond";
  const shirt = isHex(look.shirt) ? look.shirt : "#3b6ea5";
  const apron = isHex(look.apron) ? look.apron : null;
  const lightSkin = ["s1", "s2", "s3"].includes(look.skin || "s3");
  const c = { key, skin, hair, shirt, apron };
  c.skinShadow = mkPpMix(skin, "#7a2a3a", 0.26);
  c.skinDeep = mkPpMix(skin, "#4a1a20", 0.42);
  c.skinLight = mkPpHex(skin, 0.22);
  c.skinLine = mkPpMix(skin, "#2a120c", 0.6);
  c.hairDark = mkPpMix(hair, "#1a0c08", look.hairColor === "white" ? 0.25 : 0.38);
  c.hairLight = mkPpHex(hair, look.hairColor === "black" ? 0.28 : 0.35);
  c.hairLine = mkPpMix(hair, "#1a0c08", look.hairColor === "white" ? 0.45 : 0.6);
  c.brow = look.hairColor === "white" ? "#b9b3a8" : look.hairColor === "gray" ? "#7d7a75" : look.hairColor === "blond" ? mkPpMix(hair, "#5a3a1a", 0.45) : mkPpMix(hair, "#120806", 0.35);
  c.shirtDark = mkPpMix(shirt, "#1a1030", 0.3);
  c.shirtLight = mkPpHex(shirt, 0.25);
  c.shirtLine = mkPpMix(shirt, "#140a10", 0.62);
  if (apron) { c.apronDark = mkPpMix(apron, "#2a1a20", 0.22); c.apronLine = mkPpMix(apron, "#2a1a10", 0.55); }
  c.lip = fem ? mkPpMix(skin, "#c2405a", young ? 0.3 : 0.5) : mkPpMix(skin, "#a04848", 0.3);
  c.lipLine = mkPpMix(skin, "#3a0e14", 0.6);
  // the little choices (the same every time for the same look)
  c.eyes = isHex(look.eyes) ? look.eyes : pick(lightSkin ? ["#5a3a22", "#4a7aa8", "#5f8a4a", "#7a5a2a", "#3d2516", "#6a8094"] : ["#4a2c1a", "#3d2516", "#5a3a22", "#6b4423"]);
  c.top = look.top || pick(young ? ["hoodie", "tee", "tee", "collar"] : fem ? (old ? ["blouse", "cardigan", "scoop"] : ["scoop", "vneck", "blouse", "tee"]) : (old ? ["collar", "cardigan", "collar"] : ["collar", "tee", "vneck", "collar"]));
  c.inner = pick(["#f4efe4", "#ffffff", "#e9e1cf"]);
  c.graphic = look.graphic || (young ? pick(["stripe", "star", "none"]) : "none");
  c.pants = isHex(look.pants) ? look.pants : pick(["#3b5b85", "#2f3440", "#7d6b4f", "#4b3b30", "#55606e"]);
  c.skirt = look.skirt !== undefined ? (isHex(look.skirt) ? look.skirt : null) : fem && (look.hat === "tichel" || r() < 0.4) ? pick(["#2f3a56", "#6b2f3a", "#3f5a3a", "#5a4a6a", "#8a6a3a"]) : null;
  c.skirtLong = !!c.skirt && (look.hat === "tichel" || old);
  c.shoes = young ? pick(["#f1f1f1", "#d04a3a", "#2a2a2e"]) : pick(["#3a2a22", "#2a2a2e", "#6b4a32"]);
  c.glassShape = fem && old ? pick(["cat", "round"]) : pick(["round", "rect", "rect"]);
  c.glassCol = pick(fem ? ["#2a2a2a", "#6b3e1f", "#b8323b", "#a8862a"] : ["#2a2a2a", "#6b3e1f", "#2a2a2a", "#a8862a", "#2a4a6a"]);
  c.earring = pick(["hoop", "drop", "stud"]);
  c.gem = pick(["#2a9d8f", "#d1495b", "#4361ee", "#e9c46a", "#8e44ad"]);
  c.pendant = fem && old && r() < 0.5 ? "pearls" : pick(["gem", "heart", "coin"]);
  c.scarf = isHex(look.scarfColor) ? look.scarfColor : pick(["#c0392b", "#e9a23b", "#2a9d8f", "#6a4c93", "#d1495b", "#3d5a80"]);
  c.scarfPat = pick(["stripes", "plain", "dots"]);
  c.bangs = fem && r() < 0.45;
  c.freckles = lightSkin && (look.hairColor === "red" || look.hairColor === "auburn" || (young && r() < 0.35));
  c.nose = !fem && !young && (old || r() < 0.4) ? "long" : pick(["soft", "button"]);
  c.hatCol = mkHatColor(look);
  c.hatDark = mkPpMix(c.hatCol, "#1a1020", 0.3);
  c.hatLight = mkPpHex(c.hatCol, 0.3);
  c.hatLine = mkPpMix(c.hatCol, "#120a08", 0.6);
  c.hatTrim = pick(["#ffffff", "#e9c46a", "#2b3a67", "#c0392b"]);
  c.paleHair = pale;
  c.kefPat = pick(["#b3262e", "#222222"]);
  mkPpLooks.set(look, c);
  return c;
}

// A hat's color: from the look (look.hatColor), or a nice one for that kind of hat.
function mkHatColor(look) {
  if (look && /^#[0-9a-f]{6}$/i.test(look.hatColor || "")) return look.hatColor;
  return { kippah: "#2b3a67", cap: "#c0392b", sunhat: "#f2e3c2", tichel: "#7b3f8c", beanie: "#2e7d5b", fedora: "#3d3a36", straw: "#e3c07a", bandana: "#c0392b", keffiyeh: "#f4f1ea", sombrero: "#d8b56a", flatcap: "#6a6058" }[look && look.hat] || "#555555";
}

// How each mood moves the face. lid: how far the upper eyelid comes down (0 open … 1 shut, below 0 = wide open);
// low: the lower lid comes up (smiling eyes); slant: + inner side lower (angry), − outer side lower (sad);
// bIn / bOut: the eyebrow's inner / outer end up (−) or down (+); arch: how round the brow is;
// smile: −1 frown … 1 big smile; open: the mouth open (0 … 1); lx, ly: where the eyes look; blush: pink cheeks.
const MK_PP_MOODS = {
  calm:      { lid: 0.1, low: 0.08, slant: 0, bIn: 0, bOut: 0, arch: 0.05, smile: 0.35, open: 0, lx: 0, ly: 0.1, blush: 0.18 },
  happy:     { lid: 0.04, low: 0.42, slant: 0, bIn: -0.06, bOut: -0.02, arch: 0.09, smile: 0.95, open: 0.3, lx: 0, ly: 0, blush: 0.42 },
  laugh:     { shut: "smile", bIn: -0.09, bOut: -0.04, arch: 0.11, smile: 1, open: 0.85, lx: 0, ly: 0, blush: 0.55, mark: "joy" },
  annoyed:   { lid: 0.46, low: 0.12, slant: 0.12, bIn: 0.06, bOut: -0.02, arch: 0, smile: -0.3, open: 0, lx: 0.5, ly: 0, side: 0.06, blush: 0.08, mark: "sweat" },
  angry:     { lid: 0.3, low: 0.18, slant: 0.55, bIn: 0.15, bOut: -0.09, arch: -0.03, smile: -0.75, open: 0.2, grit: true, lx: 0, ly: 0, blush: 0.35, mark: "vein", red: true },
  think:     { lid: 0.2, low: 0.06, slant: 0, bIn: 0, bOut: 0, arch: 0.05, smile: 0.08, open: 0, lx: 0.55, ly: -0.65, side: 0.08, raise: 0.1, hand: true, blush: 0.12 },
  surprised: { lid: -0.22, low: -0.06, slant: 0, bIn: -0.15, bOut: -0.11, arch: 0.13, smile: 0, open: 0.6, round: true, pupil: 0.6, lx: 0, ly: 0, blush: 0.18, mark: "pop" },
  sad:       { lid: 0.32, low: 0.06, slant: -0.5, bIn: -0.13, bOut: 0.07, arch: -0.03, smile: -0.6, open: 0, lx: -0.15, ly: 0.4, blush: 0.15, mark: "tear", wet: true },
};

// A trader or customer, big: head and shoulders, centered at (cx, cy) = the middle of the face. s = head size.
// mood: "calm" | "happy" | "laugh" | "annoyed" | "angry" | "think" | "surprised" | "sad". talk: 0…1 (mouth open). blink: true = eyes shut.
function mkDrawPortrait(ctx, cx, cy, s, look, mood = "calm", talk = 0, blink = false) {
  look = look || {};
  const c = mkLookColors(look);
  const M = MK_PP_MOODS[mood] || MK_PP_MOODS.calm;
  const fem = look.g === "f", old = look.age === "old", kid = look.age === "kid", teen = look.age === "teen", young = kid || teen;
  const hairStyle = look.hair || (fem ? "long" : "short");
  const hat = look.hat && look.hat !== "none" ? look.hat : null;
  const wrapped = hat === "tichel" || hat === "keffiyeh";            // these cover all the hair
  const brimmed = ["fedora", "straw", "sunhat", "sombrero"].includes(hat);
  const capped = brimmed || ["cap", "beanie", "flatcap", "bandana"].includes(hat);
  const beard = look.beard || "none";
  const TAU = Math.PI * 2, LW = 0.032;
  const rnd = mkRand(c.key);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);                        // from here on, 1 = the head size
  ctx.lineCap = "round"; ctx.lineJoin = "round";

  // little drawing helpers
  const fill = (col) => { ctx.fillStyle = col; ctx.fill(); };
  const line = (col, w = LW) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); };
  const ell = (x, y, rx, ry, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.001, rx), Math.max(0.001, ry), rot, 0, TAU); };
  // a shadow on the lower right of a shape: everything inside the shape except a lit oval at the top left
  const shadeIn = (path, col, lx, ly, rx, ry) => {
    ctx.save(); path(); ctx.clip();
    ctx.beginPath(); ctx.rect(-6, -6, 12, 12); ctx.moveTo(lx + rx, ly); ctx.ellipse(lx, ly, rx, ry, 0, 0, TAU);
    ctx.fillStyle = col; ctx.fill("evenodd"); ctx.restore();
  };

  // ---- sizes ----
  let W = kid ? 0.88 : 0.85;                                       // half the face width
  let chin = kid ? 0.84 : teen ? 0.9 : fem ? 0.93 : 0.98;
  let jaw = kid ? 0.5 : fem || teen ? 0.4 : 0.56;                  // wider = a squarer jaw
  // the face's shape (the character maker, Market Traders 4: round / oval / long / square; oval = as it was)
  if (look.face === "round") { W *= 1.06; chin *= 0.92; jaw += 0.16; }
  else if (look.face === "long") { W *= 0.92; chin *= 1.08; jaw -= 0.05; }
  else if (look.face === "square") { W *= 1.02; jaw += 0.3; chin *= 0.97; }
  const SW = kid ? 1.25 : teen ? 1.45 : fem ? 1.58 : old ? 1.72 : 1.85;   // half the shoulder width
  const neckW = kid ? 0.25 : fem || teen ? 0.28 : 0.34;
  const nY = 1.12;                                                 // where the neck meets the shoulders
  const eyeX = kid ? 0.33 : 0.34, eyeY = kid ? 0.06 : 0.02;
  const eyeRx = kid ? 0.18 : teen ? 0.165 : 0.15, eyeRy = (kid ? 0.165 : teen ? 0.15 : 0.13) + (fem ? 0.01 : 0);
  const mouthY = (kid ? 0.47 : 0.5) + (beard === "short" || beard === "full" ? 0.04 : 0);

  const headPath = () => {
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(0.58, -1, W, -0.66, W, -0.08);
    ctx.bezierCurveTo(W, 0.46, jaw + 0.1, chin, 0, chin);
    ctx.bezierCurveTo(-jaw - 0.1, chin, -W, 0.46, -W, -0.08);
    ctx.bezierCurveTo(-W, -0.66, -0.58, -1, 0, -1);
    ctx.closePath();
  };

  // ================= BEHIND THE HEAD =================
  // a headscarf / keffiyeh hanging down the back
  if (hat === "keffiyeh" || hat === "tichel") {
    const k = hat === "keffiyeh";
    ctx.beginPath();
    ctx.moveTo(-1.02, -0.5);
    ctx.bezierCurveTo(-1.1, 0.4, k ? -1.45 : -1.05, 1.2, k ? -1.5 : -0.95, k ? 2.2 : 1.35);
    ctx.lineTo(k ? 1.5 : 0.95, k ? 2.2 : 1.35);
    ctx.bezierCurveTo(k ? 1.45 : 1.05, 1.2, 1.1, 0.4, 1.02, -0.5);
    ctx.closePath();
    fill(c.hatDark); line(c.hatLine);
  }
  // long hair hanging behind the shoulders
  if (!wrapped && (hairStyle === "long" || hairStyle === "wavy" || (hairStyle === "curly" && fem))) {
    const len = hairStyle === "curly" ? 1.15 : 1.75;
    ctx.beginPath();
    ctx.moveTo(-W - 0.1, -0.5);
    if (hairStyle === "wavy") {
      ctx.bezierCurveTo(-W - 0.35, 0.2, -W - 0.15, 0.8, -W - 0.4, len);
      for (let k = 0; k <= 6; k++) ctx.quadraticCurveTo(-W - 0.4 + (k + 0.5) * (2 * W + 0.8) / 7, len + 0.22 * (k % 2 ? -1 : 1), -W - 0.4 + (k + 1) * (2 * W + 0.8) / 7, len);
      ctx.bezierCurveTo(W + 0.15, 0.8, W + 0.35, 0.2, W + 0.1, -0.5);
    } else if (hairStyle === "curly") {
      ctx.bezierCurveTo(-W - 0.5, 0.0, -W - 0.45, 0.8, -W - 0.2, len);
      ctx.quadraticCurveTo(0, len + 0.25, W + 0.2, len);
      ctx.bezierCurveTo(W + 0.45, 0.8, W + 0.5, 0.0, W + 0.1, -0.5);
    } else {
      ctx.bezierCurveTo(-W - 0.3, 0.3, -W - 0.3, 1.0, -W - 0.35, len);
      ctx.quadraticCurveTo(-0.5, len + 0.12, 0, len - 0.05);
      ctx.quadraticCurveTo(0.5, len + 0.12, W + 0.35, len);
      ctx.bezierCurveTo(W + 0.3, 1.0, W + 0.3, 0.3, W + 0.1, -0.5);
    }
    ctx.closePath();
    fill(mkPpMix(c.hair, c.hairDark, 0.55)); line(c.hairLine);
  }
  // a ponytail swinging out behind the head
  if (!wrapped && hairStyle === "ponytail") {
    ctx.beginPath();
    ctx.moveTo(0.45, -0.95);
    ctx.bezierCurveTo(1.25, -1.05, 1.35, -0.2, 1.15, 0.45);
    ctx.quadraticCurveTo(1.12, 0.85, 0.95, 1.05);
    ctx.quadraticCurveTo(1.02, 0.6, 0.85, 0.2);
    ctx.bezierCurveTo(0.95, -0.3, 0.85, -0.65, 0.45, -0.7);
    ctx.closePath();
    fill(c.hair);
    ctx.save(); ctx.clip();
    ctx.strokeStyle = c.hairDark; ctx.lineWidth = 0.025;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(0.6 + k * 0.1, -0.85); ctx.bezierCurveTo(1.15 + k * 0.03, -0.7, 1.15, 0.1, 1.0 + k * 0.03, 0.8); ctx.stroke(); }
    ctx.restore();
    line(c.hairLine);
  }
  // a bun on top
  if (!wrapped && hairStyle === "bun" && !capped) {
    const by = old ? -1.02 : -1.12;
    ell(0.05, by, 0.32, 0.27); fill(c.hair); line(c.hairLine);
    ctx.strokeStyle = c.hairDark; ctx.lineWidth = 0.025;
    ctx.beginPath(); ctx.arc(0.05, by, 0.17, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(0.05, by + 0.02, 0.25, Math.PI * 0.9, Math.PI * 1.35); ctx.stroke();
    ctx.strokeStyle = c.hairLight; ctx.lineWidth = 0.04;
    ctx.beginPath(); ctx.arc(0.05, by, 0.21, Math.PI * 1.25, Math.PI * 1.55); ctx.stroke();
    if (old) { ctx.strokeStyle = "#c9a227"; ctx.lineWidth = 0.035; ctx.beginPath(); ctx.moveTo(-0.25, by - 0.1); ctx.lineTo(0.3, by + 0.12); ctx.stroke(); }
  }
  // a hoodie's hood behind the neck
  if (c.top === "hoodie") {
    ctx.beginPath();
    ctx.moveTo(-0.95, nY + 0.25);
    ctx.bezierCurveTo(-1.05, 0.35, -0.6, 0.55, 0, 0.55);
    ctx.bezierCurveTo(0.6, 0.55, 1.05, 0.35, 0.95, nY + 0.25);
    ctx.closePath();
    fill(c.shirtDark); line(c.shirtLine);
  }

  // ================= NECK AND BODY =================
  const neckPath = () => {
    ctx.beginPath();
    ctx.moveTo(-neckW, 0.3); ctx.lineTo(-neckW * 1.05, nY + 0.1); ctx.lineTo(-0.55, nY + 0.2); ctx.lineTo(0, nY + 0.9);
    ctx.lineTo(0.55, nY + 0.2); ctx.lineTo(neckW * 1.05, nY + 0.1); ctx.lineTo(neckW, 0.3); ctx.closePath();
  };
  neckPath(); fill(c.skin);
  ctx.save(); neckPath(); ctx.clip();
  ell(0.05, chin + 0.02, 0.62, 0.26); fill(c.skinShadow);                 // the shadow under the chin
  ctx.beginPath(); ctx.moveTo(neckW * 0.45, 0.6); ctx.lineTo(neckW, 0.6); ctx.lineTo(neckW * 1.05, nY + 0.1); ctx.lineTo(neckW * 0.6, nY + 0.1); ctx.closePath();
  fill(mkAlpha(c.skinShadow, 0.6));
  ctx.restore();
  ctx.strokeStyle = c.skinLine; ctx.lineWidth = LW;
  ctx.beginPath(); ctx.moveTo(-neckW, 0.4); ctx.lineTo(-neckW * 1.05, nY + 0.08); ctx.moveTo(neckW, 0.4); ctx.lineTo(neckW * 1.05, nY + 0.08); ctx.stroke();
  // the inner shirt under a cardigan
  if (c.top === "cardigan") {
    ctx.beginPath(); ctx.moveTo(-0.6, nY); ctx.quadraticCurveTo(0, nY + 0.32, 0.6, nY); ctx.lineTo(0.6, nY + 1.4); ctx.lineTo(-0.6, nY + 1.4); ctx.closePath();
    fill(c.inner); line(mkPpHex(c.inner, -0.45));
  }
  const deep = { tee: 0.14, collar: 0.2, vneck: 0.62, scoop: 0.36, blouse: 0.18, cardigan: 0.95, hoodie: 0.14 }[c.top] || 0.15;
  const nW = neckW + 0.12;
  const bodyPath = () => {
    ctx.beginPath();
    ctx.moveTo(-SW, 3.7);
    ctx.lineTo(-SW, 2.3);
    ctx.bezierCurveTo(-SW, 1.62, -SW * 0.8, 1.3, -nW - 0.15, nY + 0.03);
    ctx.lineTo(-nW, nY);
    if (c.top === "vneck" || c.top === "cardigan") ctx.lineTo(0, nY + deep);
    else ctx.bezierCurveTo(-nW * 0.6, nY + deep * 1.3, nW * 0.6, nY + deep * 1.3, nW, nY);
    ctx.lineTo(nW, nY);
    ctx.lineTo(nW + 0.15, nY + 0.03);
    ctx.bezierCurveTo(SW * 0.8, 1.3, SW, 1.62, SW, 2.3);
    ctx.lineTo(SW, 3.7);
    ctx.closePath();
  };
  bodyPath(); fill(c.shirt);
  shadeIn(bodyPath, mkAlpha(c.shirtDark, 0.75), -0.4, 2.0, SW * 1.0, 1.35);
  { // a soft light on the left shoulder
    const g = ctx.createRadialGradient(-SW * 0.55, 1.6, 0, -SW * 0.55, 1.6, 0.8);
    g.addColorStop(0, "rgba(255,255,255,0.22)"); g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.save(); bodyPath(); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(-SW, 1, SW, 1.4);
    // where the arms meet the body, and a few folds
    ctx.strokeStyle = mkAlpha(c.shirtLine, 0.45); ctx.lineWidth = 0.03;
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sd * (SW - 0.38), 1.75); ctx.quadraticCurveTo(sd * (SW - 0.48), 2.6, sd * (SW - 0.45), 3.7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sd * (SW - 0.5), 2.2); ctx.quadraticCurveTo(sd * (SW - 0.75), 2.35, sd * (SW - 0.85), 2.6); ctx.stroke();
    }
    // a teen's t-shirt picture
    if (c.graphic === "stripe") { ctx.fillStyle = mkAlpha(c.shirtLight, 0.9); ctx.fillRect(-SW, 2.35, SW * 2, 0.22); ctx.fillStyle = mkAlpha(c.shirtDark, 0.8); ctx.fillRect(-SW, 2.65, SW * 2, 0.1); }
    if (c.graphic === "star" && c.top !== "hoodie") {
      ctx.fillStyle = "#ffffff"; ctx.beginPath();
      for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 0.13 : 0.3; ctx.lineTo(-0.15 + Math.cos(a) * rr, 2.5 + Math.sin(a) * rr); }
      ctx.closePath(); ctx.fill();
    }
    // dirty clothes (Market Traders 4: you start out grubby; new clothes are clean): mud and food stains, a patch
    if (look.dirty) {
      const k = Math.max(0.2, Math.min(1, look.dirty === true ? 1 : look.dirty));
      const rr = mkRand("dirt" + c.key);
      for (let i = 0; i < 7; i++) {
        const dx = (rr() * 2 - 1) * SW * 0.85, dy = 1.55 + rr() * 1.9, r0 = 0.09 + rr() * 0.16;
        ell(dx, dy, r0 * 1.3, r0, rr() * 3); fill(`rgba(${90 + Math.round(rr() * 30)},${62 + Math.round(rr() * 20)},30,${(0.28 + rr() * 0.22) * k})`);
        if (i % 2) { ell(dx + r0, dy - r0 * 0.6, r0 * 0.35, r0 * 0.3); fill(`rgba(95,70,35,${0.3 * k})`); }
      }
      ctx.save(); ctx.translate(SW * 0.45, 2.75); ctx.rotate(-0.12);
      ctx.beginPath(); ctx.rect(-0.22, -0.18, 0.44, 0.36); fill(mkPpMix(c.shirt, "#8a7a5a", 0.5));
      ctx.setLineDash([0.04, 0.035]); line("#5a4a30", 0.022); ctx.setLineDash([]);
      ctx.restore();
    }
    ctx.restore();
  }
  bodyPath(); line(c.shirtLine);
  // collars
  ctx.lineWidth = LW;
  if (c.top === "tee" || c.top === "hoodie" || c.top === "scoop") {
    ctx.beginPath(); ctx.moveTo(-nW, nY); ctx.bezierCurveTo(-nW * 0.6, nY + deep * 1.3, nW * 0.6, nY + deep * 1.3, nW, nY);
    ctx.strokeStyle = c.shirtDark; ctx.lineWidth = 0.09; ctx.stroke();
    ctx.strokeStyle = c.shirtLine; ctx.lineWidth = LW; ctx.stroke();
  } else if (c.top === "vneck") {
    ctx.beginPath(); ctx.moveTo(-nW, nY); ctx.lineTo(0, nY + deep); ctx.lineTo(nW, nY);
    ctx.strokeStyle = c.shirtDark; ctx.lineWidth = 0.09; ctx.stroke(); ctx.strokeStyle = c.shirtLine; ctx.lineWidth = LW; ctx.stroke();
  } else if (c.top === "collar" || c.top === "blouse") {
    const col = c.top === "blouse" ? mkPpHex(c.shirt, 0.55) : c.shirtLight;
    // the buttons down the front
    ctx.strokeStyle = mkAlpha(c.shirtLine, 0.6); ctx.lineWidth = 0.025;
    ctx.beginPath(); ctx.moveTo(0, nY + 0.3); ctx.lineTo(0, 3.7); ctx.stroke();
    for (let k = 0; k < 3; k++) { ell(0.06, nY + 0.5 + k * 0.55, 0.045, 0.045); fill(mkPpHex(c.shirt, 0.45)); line(c.shirtLine, 0.015); }
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      if (c.top === "blouse") { ctx.moveTo(sd * 0.02, nY + 0.22); ctx.quadraticCurveTo(sd * 0.1, nY + 0.55, sd * 0.42, nY + 0.4); ctx.quadraticCurveTo(sd * 0.62, nY + 0.15, sd * (nW + 0.05), nY - 0.04); ctx.quadraticCurveTo(sd * 0.25, nY + 0.15, sd * 0.02, nY + 0.22); }
      else { ctx.moveTo(sd * 0.02, nY + 0.25); ctx.lineTo(sd * 0.36, nY + 0.55); ctx.lineTo(sd * 0.55, nY + 0.05); ctx.lineTo(sd * (nW - 0.02), nY - 0.06); ctx.quadraticCurveTo(sd * 0.22, nY + 0.12, sd * 0.02, nY + 0.25); }
      ctx.closePath(); fill(col); line(c.shirtLine);
    }
  } else if (c.top === "cardigan") {
    ctx.strokeStyle = c.shirtLight; ctx.lineWidth = 0.1;
    ctx.beginPath(); ctx.moveTo(-nW, nY); ctx.lineTo(-0.02, nY + deep); ctx.lineTo(-0.02, 3.7); ctx.moveTo(nW, nY); ctx.lineTo(0.02, nY + deep); ctx.lineTo(0.02, 3.7); ctx.stroke();
    ctx.strokeStyle = c.shirtLine; ctx.lineWidth = LW;
    ctx.beginPath(); ctx.moveTo(-nW, nY); ctx.lineTo(0, nY + deep); ctx.lineTo(0, 3.7); ctx.moveTo(nW, nY); ctx.lineTo(0, nY + deep); ctx.stroke();
    for (let k = 0; k < 3; k++) { ell(-0.12, nY + deep + 0.25 + k * 0.48, 0.05, 0.05); fill(c.shirtDark); line(c.shirtLine, 0.015); }
  }
  if (c.top === "hoodie") { // the strings
    for (const sd of [-1, 1]) {
      ctx.strokeStyle = "#f4f1ea"; ctx.lineWidth = 0.045;
      ctx.beginPath(); ctx.moveTo(sd * 0.2, nY + 0.12); ctx.quadraticCurveTo(sd * 0.24, nY + 0.45, sd * 0.2 + sd * 0.03, nY + 0.78); ctx.stroke();
      ell(sd * 0.23, nY + 0.82, 0.03, 0.05); fill("#c8c2b4");
    }
  }
  // the apron: a bib with straps, a pocket and stitching
  if (c.apron) {
    const A = c.apron, top = nY + 0.5;
    const apronPath = () => {
      ctx.beginPath();
      ctx.moveTo(-0.52, top); ctx.lineTo(0.52, top);
      ctx.quadraticCurveTo(0.58, top + 0.6, SW * 0.72, 2.45); ctx.lineTo(SW * 0.78, 3.7); ctx.lineTo(-SW * 0.78, 3.7); ctx.lineTo(-SW * 0.72, 2.45);
      ctx.quadraticCurveTo(-0.58, top + 0.6, -0.52, top); ctx.closePath();
    };
    ctx.strokeStyle = c.apronLine; ctx.lineWidth = 0.13;
    ctx.beginPath(); ctx.moveTo(-0.45, top + 0.05); ctx.lineTo(-nW + 0.02, nY - 0.02); ctx.moveTo(0.45, top + 0.05); ctx.lineTo(nW - 0.02, nY - 0.02); ctx.stroke();
    ctx.strokeStyle = c.apronDark; ctx.lineWidth = 0.08; ctx.stroke();
    apronPath(); fill(A);
    shadeIn(apronPath, mkAlpha(c.apronDark, 0.8), -0.35, 2.2, SW * 0.85, 1.3);
    ctx.save(); apronPath(); ctx.clip();
    ctx.setLineDash([0.06, 0.05]); ctx.strokeStyle = mkAlpha(c.apronLine, 0.6); ctx.lineWidth = 0.018;
    ctx.beginPath(); ctx.moveTo(-0.44, top + 0.08); ctx.lineTo(0.44, top + 0.08); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = c.apronDark; ctx.fillRect(-SW, 2.38, SW * 2, 0.12);   // the waist band
    ctx.restore();
    apronPath(); line(c.apronLine);
    const pk = () => { mkRoundRect(ctx, -0.42, 2.75, 0.84, 0.5, 0.08); };
    pk(); fill(mkPpMix(A, c.apronDark, 0.4)); line(c.apronLine, 0.025);
    ctx.setLineDash([0.05, 0.04]); ctx.strokeStyle = mkAlpha("#ffffff", 0.55); ctx.lineWidth = 0.016;
    mkRoundRect(ctx, -0.37, 2.8, 0.74, 0.4, 0.06); ctx.stroke(); ctx.setLineDash([]);
    if (look.extra === "pencil") { ctx.save(); ctx.translate(0.22, 2.75); ctx.rotate(0.15); ctx.fillStyle = "#3d6fb5"; ctx.fillRect(-0.025, -0.3, 0.05, 0.32); ctx.fillStyle = "#c9a227"; ctx.fillRect(-0.03, -0.34, 0.06, 0.06); ctx.restore(); }
  }
  // a bow tie
  if (look.extra === "bowtie") {
    const bc = c.gem;
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, nY + 0.22); ctx.lineTo(sd * 0.26, nY + 0.08); ctx.lineTo(sd * 0.26, nY + 0.38); ctx.closePath(); fill(bc); line(mkPpHex(bc, -0.5)); }
    ell(0, nY + 0.23, 0.07, 0.07); fill(mkPpHex(bc, -0.2)); line(mkPpHex(bc, -0.5));
  }
  // a necklace: pearls, or a gold chain with a little gem, heart or coin
  if (look.extra === "necklace") {
    const y0 = nY - 0.02, dip = c.top === "vneck" || c.top === "scoop" ? 0.48 : 0.4;
    const at = (t) => { const u = 1 - t; return [u * u * -(neckW + 0.06) + 2 * u * t * 0 + t * t * (neckW + 0.06), u * u * y0 + 2 * u * t * (y0 + dip * 2) + t * t * y0]; };
    if (c.pendant === "pearls") {
      for (let k = 0; k <= 14; k++) { const [x, y] = at(k / 14); ell(x, y, 0.045, 0.045); fill("#f6f1e6"); line("#a89f8c", 0.012); ell(x - 0.012, y - 0.014, 0.014, 0.012); fill("#ffffff"); }
    } else {
      ctx.beginPath(); for (let k = 0; k <= 20; k++) { const [x, y] = at(k / 20); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      line("#8a6a1a", 0.04); line("#e6c25a", 0.022);
      const [px, py] = at(0.5);
      if (c.pendant === "heart") {
        ctx.beginPath(); ctx.moveTo(px, py + 0.2); ctx.bezierCurveTo(px - 0.2, py + 0.06, px - 0.12, py - 0.08, px, py + 0.04); ctx.bezierCurveTo(px + 0.12, py - 0.08, px + 0.2, py + 0.06, px, py + 0.2);
        fill(c.gem); line(mkPpHex(c.gem, -0.5), 0.02);
      } else if (c.pendant === "coin") {
        ell(px, py + 0.1, 0.1, 0.1); fill("#e6c25a"); line("#8a6a1a", 0.02); ell(px, py + 0.1, 0.06, 0.06); line("#b8902a", 0.015);
      } else {
        ctx.beginPath(); ctx.moveTo(px, py + 0.02); ctx.quadraticCurveTo(px + 0.12, py + 0.14, px, py + 0.26); ctx.quadraticCurveTo(px - 0.12, py + 0.14, px, py + 0.02);
        fill(c.gem); line("#8a6a1a", 0.022);
        ell(px - 0.025, py + 0.1, 0.025, 0.04); fill("rgba(255,255,255,0.7)");
      }
    }
  }
  // a scarf wrapped around the neck, one end hanging down
  if (look.extra === "scarf") {
    const sc = c.scarf, scD = mkPpMix(sc, "#1a1020", 0.3), scL = mkPpMix(sc, "#1a0a08", 0.58);
    const pat = (path) => {
      ctx.save(); path(); ctx.clip();
      if (c.scarfPat === "stripes") { ctx.fillStyle = mkAlpha(mkPpHex(sc, 0.5), 0.8); for (let k = -6; k < 8; k++) ctx.fillRect(-2, nY - 0.4 + k * 0.2, 4, 0.07); }
      else if (c.scarfPat === "dots") { ctx.fillStyle = mkAlpha("#ffffff", 0.65); for (let k = 0; k < 40; k++) { ell(-0.9 + (k % 8) * 0.25 + (Math.floor(k / 8) % 2) * 0.12, nY - 0.4 + Math.floor(k / 8) * 0.3, 0.035, 0.035); ctx.fill(); } }
      ctx.restore();
    };
    const tail = () => { ctx.beginPath(); ctx.moveTo(0.12, nY + 0.15); ctx.quadraticCurveTo(0.35, nY + 0.8, 0.3, 2.45); ctx.lineTo(0.72, 2.4); ctx.quadraticCurveTo(0.7, nY + 0.7, 0.5, nY + 0.1); ctx.closePath(); };
    tail(); fill(sc); pat(tail); shadeIn(tail, mkAlpha(scD, 0.7), 0.3, 1.6, 0.25, 1.2); tail(); line(scL);
    ctx.strokeStyle = scL; ctx.lineWidth = 0.022;
    for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(0.32 + k * 0.075, 2.43); ctx.lineTo(0.31 + k * 0.078, 2.6); ctx.stroke(); }
    const wrap = () => {
      ctx.beginPath(); ctx.moveTo(-0.66, nY - 0.3);
      ctx.bezierCurveTo(-0.6, nY + 0.32, 0.6, nY + 0.32, 0.66, nY - 0.3);
      ctx.bezierCurveTo(0.6, nY + 0.0, -0.6, nY + 0.0, -0.66, nY - 0.3); ctx.closePath();
      ctx.moveTo(-0.7, nY - 0.08); ctx.bezierCurveTo(-0.6, nY + 0.55, 0.6, nY + 0.55, 0.7, nY - 0.08);
      ctx.bezierCurveTo(0.6, nY + 0.2, -0.6, nY + 0.2, -0.7, nY - 0.08); ctx.closePath();
    };
    wrap(); fill(sc); pat(wrap); shadeIn(wrap, mkAlpha(scD, 0.6), -0.2, nY - 0.1, 0.65, 0.3); wrap(); line(scL);
  }

  // ================= THE HEAD =================
  // ears
  for (const sd of [-1, 1]) {
    ell(sd * (W - 0.02), 0.04, 0.15, 0.22); fill(sd > 0 ? mkPpMix(c.skin, c.skinShadow, 0.5) : c.skin); line(c.skinLine);
    ctx.beginPath(); ctx.arc(sd * (W - 0.0), 0.04, 0.09, sd > 0 ? -1.2 : Math.PI - 1.2 + 2.4 - 2.4, sd > 0 ? 1.2 : Math.PI + 1.2); line(c.skinShadow, 0.04);
  }
  headPath(); fill(c.skin);
  shadeIn(headPath, c.skinShadow, -0.13, -0.12, 0.86, 1.0);
  { // a soft light on the forehead and the left cheek
    const g = ctx.createRadialGradient(-0.3, -0.45, 0, -0.3, -0.45, 0.75);
    g.addColorStop(0, mkAlpha(c.skinLight, 0.55)); g.addColorStop(1, mkAlpha(c.skinLight, 0));
    ctx.save(); headPath(); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(-1, -1.1, 1.6, 1.4);
    if (M.red) { const rg = ctx.createLinearGradient(0, -1, 0, 0.2); rg.addColorStop(0, "rgba(220,40,40,0.32)"); rg.addColorStop(1, "rgba(220,40,40,0)"); ctx.fillStyle = rg; ctx.fillRect(-1, -1.1, 2, 1.4); }
    ctx.restore();
  }
  headPath(); line(c.skinLine);

  // the shadow the hair throws on the forehead
  const hairFront = mkPpHairPath(ctx, hairStyle, fem, old, c.bangs, W, wrapped, capped);
  if (hairFront) { ctx.save(); headPath(); ctx.clip(); ctx.translate(0.03, 0.07); hairFront(); fill(mkAlpha(c.skinShadow, 0.7)); ctx.restore(); }

  // wrinkles (old), freckles, pink cheeks
  if (old) {
    ctx.strokeStyle = mkAlpha(c.skinLine, 0.35); ctx.lineWidth = 0.022;
    if (!capped) for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.moveTo(-0.32, -0.6 + k * 0.1); ctx.quadraticCurveTo(0, -0.66 + k * 0.1, 0.32, -0.6 + k * 0.1); ctx.stroke(); }
    for (const sd of [-1, 1]) {
      for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(sd * (eyeX + eyeRx + 0.05), eyeY + k * 0.05); ctx.lineTo(sd * (eyeX + eyeRx + 0.15), eyeY + k * 0.08); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(sd * 0.2, 0.32); ctx.quadraticCurveTo(sd * 0.32, 0.45, sd * 0.3, 0.62); ctx.stroke();
      ctx.beginPath(); ctx.arc(sd * eyeX, eyeY + 0.08, eyeRx * 0.9, 0.35 * Math.PI, 0.65 * Math.PI); ctx.stroke();
    }
  }
  if (c.freckles) {
    ctx.fillStyle = mkAlpha(c.skinDeep, 0.4);
    for (const sd of [-1, 1]) for (let k = 0; k < 7; k++) { ell(sd * (0.38 + ((k * 37) % 7) * 0.035), 0.24 + ((k * 53) % 5) * 0.035, 0.016, 0.016); ctx.fill(); }
  }
  {
    const b = Math.max(M.blush, fem || young ? 0.28 : 0.12);
    for (const sd of [-1, 1]) {
      const g = ctx.createRadialGradient(sd * 0.5, 0.3, 0, sd * 0.5, 0.3, 0.2);
      g.addColorStop(0, `rgba(240,100,110,${b * 0.55})`); g.addColorStop(1, "rgba(240,100,110,0)");
      ctx.fillStyle = g; ctx.fillRect(sd * 0.5 - 0.22, 0.08, 0.44, 0.44);
    }
  }

  // ---- beard (the mouth is drawn on top of it) ----
  if (beard === "stubble") {
    ctx.save(); headPath(); ctx.clip();
    ctx.beginPath(); ctx.moveTo(-W, 0.0); ctx.quadraticCurveTo(-0.5, 0.4, -0.2, 0.38); ctx.quadraticCurveTo(0, 0.33, 0.2, 0.38); ctx.quadraticCurveTo(0.5, 0.4, W, 0.0); ctx.lineTo(W, 1.2); ctx.lineTo(-W, 1.2); ctx.closePath();
    ctx.fillStyle = mkAlpha(c.paleHair ? "#8a8a8a" : c.hairDark, 0.22); ctx.fill();
    ctx.fillStyle = mkAlpha(c.paleHair ? "#7a7a7a" : c.hairDark, 0.45);
    const rs = mkRand("stub" + c.key);
    for (let k = 0; k < 90; k++) { const a = rs() * Math.PI, rr = 0.5 + rs() * 0.45; ell(Math.cos(a) * rr * W, 0.08 + Math.sin(a) * rr * (chin - 0.05), 0.011, 0.011); ctx.fill(); }
    ctx.restore();
  } else if (beard === "short" || beard === "full") {
    const long = beard === "full" ? 0.42 : 0.1;
    const beardPath = () => {
      ctx.beginPath(); ctx.moveTo(-W + 0.01, -0.2);
      ctx.bezierCurveTo(-W - 0.02, 0.5, -0.55, chin + long, 0, chin + long + 0.04);
      if (beard === "full") { // a fluffy bottom
        ctx.lineTo(0, chin + long + 0.04);
      }
      ctx.bezierCurveTo(0.55, chin + long, W + 0.02, 0.5, W - 0.01, -0.2);
      ctx.lineTo(W - 0.1, -0.2);
      ctx.bezierCurveTo(W - 0.08, 0.2, 0.5, 0.3, 0.3, 0.36);
      ctx.quadraticCurveTo(0, 0.3, -0.3, 0.36);
      ctx.bezierCurveTo(-0.5, 0.3, -W + 0.08, 0.2, -W + 0.1, -0.2);
      ctx.closePath();
    };
    beardPath(); fill(c.hair);
    shadeIn(beardPath, mkAlpha(c.hairDark, 0.8), -0.15, 0.2, 0.75, 0.75);
    ctx.save(); beardPath(); ctx.clip();
    ctx.strokeStyle = mkAlpha(c.hairDark, 0.7); ctx.lineWidth = 0.022;
    for (let k = -5; k <= 5; k++) { ctx.beginPath(); ctx.moveTo(k * 0.15, 0.5); ctx.quadraticCurveTo(k * 0.16, 0.8, k * 0.12, chin + long); ctx.stroke(); }
    ctx.strokeStyle = mkAlpha(c.hairLight, 0.55); ctx.lineWidth = 0.03;
    for (let k = -3; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(k * 0.17 - 0.05, 0.55); ctx.quadraticCurveTo(k * 0.18, 0.75, k * 0.15, chin + long - 0.12); ctx.stroke(); }
    ctx.restore();
    beardPath(); line(c.hairLine);
  }

  // ---- eyes ----
  const shut = blink ? "line" : M.shut || null;
  const lookX = M.lx || 0, lookY = M.ly || 0;
  for (const sd of [-1, 1]) {
    const x0 = sd * eyeX, inner = x0 - sd * eyeRx, outer = x0 + sd * eyeRx;
    const tiltOut = (fem ? -0.015 : 0) + (M.slant < 0 ? -M.slant * 0.06 : 0);
    if (shut) {
      ctx.beginPath();
      if (shut === "smile") { ctx.moveTo(inner, eyeY + 0.03); ctx.quadraticCurveTo(x0, eyeY - eyeRy * 1.3, outer, eyeY + 0.03); }
      else { ctx.moveTo(inner, eyeY); ctx.quadraticCurveTo(x0, eyeY + eyeRy * 0.8, outer, eyeY + tiltOut); }
      line(c.skinLine, 0.05);
      if (fem) { ctx.beginPath(); ctx.moveTo(outer, eyeY + (shut === "smile" ? 0.03 : tiltOut)); ctx.lineTo(outer + sd * 0.06, eyeY - 0.04 + (shut === "smile" ? 0.03 : 0)); line(c.skinLine, 0.035); }
      continue;
    }
    const ht = eyeRy * (1 - (M.lid || 0)), hb = eyeRy * (1 - (M.low || 0));
    const sIn = (M.slant || 0) > 0 ? M.slant : 0, sOut = (M.slant || 0) < 0 ? -M.slant : 0;
    const yIn = eyeY, yOut = eyeY + tiltOut;
    const eyePath = () => {
      ctx.beginPath(); ctx.moveTo(inner, yIn);
      ctx.bezierCurveTo(inner + sd * eyeRx * 0.4, eyeY - ht * 1.33 * (1 - sIn), outer - sd * eyeRx * 0.45, eyeY - ht * 1.33 * (1 - sOut * 0.8), outer, yOut);
      ctx.bezierCurveTo(outer - sd * eyeRx * 0.4, eyeY + hb * 1.33, inner + sd * eyeRx * 0.4, eyeY + hb * 1.33, inner, yIn);
      ctx.closePath();
    };
    eyePath(); fill("#fbf8f3");
    ctx.save(); eyePath(); ctx.clip();
    const ir = eyeRy * 0.98, ix = x0 + lookX * eyeRx * 0.38 + (M.side || 0) * 0.5 * (sd > 0 ? 1 : 1), iy = eyeY + lookY * eyeRy * 0.35 + 0.01;
    const ig = ctx.createRadialGradient(ix, iy + ir * 0.3, 0, ix, iy, ir);
    ig.addColorStop(0, mkPpHex(c.eyes, 0.35)); ig.addColorStop(0.7, c.eyes); ig.addColorStop(1, mkPpMix(c.eyes, "#000000", 0.45));
    ell(ix, iy, ir * 0.82, ir); ctx.fillStyle = ig; ctx.fill();
    ell(ix, iy, ir * 0.82 * (M.pupil || 0.5), ir * (M.pupil || 0.5)); fill("#120a08");
    ell(ix - ir * 0.3, iy - ir * 0.38, ir * 0.24, ir * 0.24); fill("#ffffff");
    ell(ix + ir * 0.3, iy + ir * 0.35, ir * 0.1, ir * 0.1); fill("rgba(255,255,255,0.85)");
    if (M.wet) { ctx.beginPath(); ctx.ellipse(x0, eyeY + hb * 0.6, eyeRx * 0.9, eyeRy * 0.3, 0, 0.1 * Math.PI, 0.9 * Math.PI); line("rgba(190,225,255,0.9)", 0.03); }
    // the eyelid's shadow
    ctx.beginPath(); ctx.moveTo(inner - sd * 0.05, eyeY - ht * 1.1); ctx.bezierCurveTo(inner, eyeY - ht * 1.33 * (1 - sIn) + 0.06, outer, eyeY - ht * 1.33 * (1 - sOut * 0.8) + 0.06, outer + sd * 0.05, yOut - 0.02);
    line(mkAlpha(c.skinDeep, 0.35), 0.05);
    ctx.restore();
    // the upper lash line (thick) and the lower lid (thin)
    ctx.beginPath(); ctx.moveTo(inner, yIn);
    ctx.bezierCurveTo(inner + sd * eyeRx * 0.4, eyeY - ht * 1.33 * (1 - sIn), outer - sd * eyeRx * 0.45, eyeY - ht * 1.33 * (1 - sOut * 0.8), outer, yOut);
    line("#2a1712", young ? 0.045 : 0.05);
    if (fem || kid) { ctx.beginPath(); ctx.moveTo(outer - sd * 0.02, yOut - 0.01); ctx.quadraticCurveTo(outer + sd * 0.05, yOut - 0.03, outer + sd * 0.08, yOut - 0.08); line("#2a1712", 0.035); }
    ctx.beginPath(); ctx.moveTo(outer - sd * 0.03, yOut + 0.01); ctx.bezierCurveTo(outer - sd * eyeRx * 0.4, eyeY + hb * 1.33, inner + sd * eyeRx * 0.4, eyeY + hb * 1.33, inner + sd * 0.02, yIn + 0.01);
    line(mkAlpha(c.skinLine, 0.45), 0.02);
    // a crease above the eye
    if (!young && (M.lid || 0) < 0.3) { ctx.beginPath(); ctx.moveTo(inner + sd * 0.03, eyeY - ht - 0.05); ctx.quadraticCurveTo(x0, eyeY - ht * 1.6 - 0.04, outer, eyeY - ht * 0.9 - 0.04); line(mkAlpha(c.skinLine, 0.3), 0.018); }
  }

  // ---- nose ----
  {
    const ny = eyeY + (kid ? 0.25 : c.nose === "long" ? 0.33 : 0.29);
    const nw = kid ? 0.07 : c.nose === "button" ? 0.08 : c.nose === "long" ? 0.1 : 0.085;
    ell(0.02, ny + 0.035, nw * 1.25, 0.06); fill(mkAlpha(c.skinShadow, 0.85));
    if (c.nose === "button" || kid) { ell(0, ny, nw, nw * 0.85); fill(mkPpMix(c.skin, c.skinLight, 0.3)); }
    ctx.beginPath(); ctx.moveTo(0.05, eyeY + 0.08); ctx.quadraticCurveTo(0.1, ny - 0.08, nw + 0.02, ny + 0.0);
    line(mkAlpha(c.skinLine, kid ? 0 : 0.35), 0.025);
    ctx.beginPath(); ctx.moveTo(-nw - 0.01, ny + 0.02); ctx.quadraticCurveTo(-nw * 0.7, ny + 0.065, -nw * 0.3, ny + 0.05);
    ctx.moveTo(nw + 0.01, ny + 0.02); ctx.quadraticCurveTo(nw * 0.7, ny + 0.065, nw * 0.3, ny + 0.05);
    line(c.skinLine, 0.028);
    ell(-0.025, ny - 0.03, 0.03, 0.022); fill(mkAlpha("#ffffff", 0.45));
  }

  // ---- mouth ----
  {
    let open = Math.max(M.open || 0, talk * 0.6);
    if (mood === "laugh") open = 0.75 + talk * 0.2;
    const mx = M.side ? M.side : 0, my = mouthY;
    const mw = (kid ? 0.16 : fem ? 0.19 : 0.21) * (M.round ? 0.6 : 1) * (mood === "laugh" ? 1.25 : 1);
    const sm = M.smile || 0;
    if (open < 0.1) {
      // closed: a curved line, lips for women
      const cy0 = my - sm * 0.055, ctl = my + sm * 0.13;
      if (beard === "short" || beard === "full") { ell(mx, my + 0.06 + Math.max(0, sm) * 0.04, mw * 0.65, 0.05); fill(mkPpMix(c.lip, c.skin, 0.2)); }
      if (fem && !young) {
        ctx.beginPath(); ctx.moveTo(mx - mw, cy0); ctx.quadraticCurveTo(mx - mw * 0.4, my - 0.06 - sm * 0.02, mx, my - 0.035); ctx.quadraticCurveTo(mx + mw * 0.4, my - 0.06 - sm * 0.02, mx + mw, cy0);
        ctx.quadraticCurveTo(mx, ctl + 0.1, mx - mw, cy0); fill(c.lip);
        ell(mx - 0.03, my + 0.05 + sm * 0.04, mw * 0.35, 0.02); fill(mkAlpha("#ffffff", 0.35));
      }
      ctx.beginPath();
      if (mood === "think" || mood === "annoyed") { ctx.moveTo(mx - mw * 0.8, my + 0.02); ctx.quadraticCurveTo(mx, my + 0.01, mx + mw * 0.8, my - 0.04); }
      else { ctx.moveTo(mx - mw, cy0); ctx.quadraticCurveTo(mx, ctl, mx + mw, cy0); }
      line(c.lipLine, 0.035);
      if (sm > 0.2) { for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(mx + sd * (mw + 0.01), cy0 - 0.01, 0.04, sd > 0 ? -0.4 : Math.PI - 0.6, sd > 0 ? 0.6 : Math.PI + 0.4); line(mkAlpha(c.skinLine, 0.5), 0.02); } }
      if (!fem) { ctx.beginPath(); ctx.moveTo(mx - mw * 0.4, my + 0.1 + Math.max(0, sm) * 0.05); ctx.quadraticCurveTo(mx, my + 0.13 + Math.max(0, sm) * 0.05, mx + mw * 0.4, my + 0.1 + Math.max(0, sm) * 0.05); line(mkAlpha(c.skinShadow, 0.9), 0.025); }
    } else {
      // open: a dark mouth with teeth and a tongue
      const top = my - 0.03 - Math.max(0, sm) * 0.04, cornerY = my - sm * 0.06;
      const bot = my + 0.05 + open * (M.round ? 0.22 : 0.28) + Math.max(0, sm) * 0.06;
      const mouthPath = () => {
        ctx.beginPath();
        if (M.round) { ctx.ellipse(mx, my + 0.04, mw, 0.05 + open * 0.13, 0, 0, TAU); return; }
        ctx.moveTo(mx - mw, cornerY);
        ctx.quadraticCurveTo(mx, top - (sm < 0 ? 0.06 : 0), mx + mw, cornerY);
        ctx.quadraticCurveTo(mx + mw * 0.9, bot, mx, bot);
        ctx.quadraticCurveTo(mx - mw * 0.9, bot, mx - mw, cornerY);
        ctx.closePath();
      };
      mouthPath(); fill("#5a1a22");
      ctx.save(); mouthPath(); ctx.clip();
      if (!M.round) {
        ctx.fillStyle = "#fbf7f0"; ctx.fillRect(mx - mw, top - 0.1, mw * 2, 0.1 + 0.06 + open * 0.02);
        if (M.grit) { ctx.fillRect(mx - mw, bot - 0.08, mw * 2, 0.1); ctx.strokeStyle = "#cfc6b8"; ctx.lineWidth = 0.012; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(mx + k * mw * 0.3, top - 0.1); ctx.lineTo(mx + k * mw * 0.3, bot + 0.1); ctx.stroke(); } }
      }
      if (!M.grit) { ell(mx + 0.02, bot + 0.02, mw * 0.62, 0.08 + open * 0.06); fill("#d9606e"); }
      ctx.restore();
      mouthPath(); line(c.lipLine, 0.032);
      if (fem && !young) { mouthPath(); line(mkAlpha(c.lip, 0.8), 0.022); }
    }
  }
  // the mustache
  if (beard === "mustache" || beard === "short" || beard === "full") {
    const big = beard === "full" ? 1.15 : 1;
    const mp = () => {
      ctx.beginPath(); ctx.moveTo(-0.33 * big, mouthY + 0.03);
      ctx.bezierCurveTo(-0.3 * big, mouthY - 0.15, -0.1, mouthY - 0.2, 0, mouthY - 0.14);
      ctx.bezierCurveTo(0.1, mouthY - 0.2, 0.3 * big, mouthY - 0.15, 0.33 * big, mouthY + 0.03);
      ctx.quadraticCurveTo(0.2, mouthY - 0.06, 0, mouthY - 0.05);
      ctx.quadraticCurveTo(-0.2, mouthY - 0.06, -0.33 * big, mouthY + 0.03); ctx.closePath();
    };
    mp(); fill(c.hair); shadeIn(mp, mkAlpha(c.hairDark, 0.8), -0.1, mouthY - 0.2, 0.3, 0.12); mp(); line(c.hairLine, 0.025);
    ctx.strokeStyle = mkAlpha(c.hairLight, 0.6); ctx.lineWidth = 0.02;
    ctx.beginPath(); ctx.moveTo(-0.22, mouthY - 0.1); ctx.quadraticCurveTo(-0.12, mouthY - 0.14, -0.04, mouthY - 0.12); ctx.stroke();
  }

  // ---- glasses ----
  if (look.glasses) {
    const gc = c.glassCol, gy = eyeY + 0.0;
    const lens = (sd) => {
      const x = sd * eyeX;
      ctx.beginPath();
      if (c.glassShape === "round") ctx.ellipse(x, gy, 0.22, 0.2, 0, 0, TAU);
      else if (c.glassShape === "cat") { ctx.moveTo(x - sd * 0.2, gy - 0.1); ctx.quadraticCurveTo(x, gy - 0.18, x + sd * 0.27, gy - 0.2); ctx.quadraticCurveTo(x + sd * 0.25, gy + 0.18, x, gy + 0.17); ctx.quadraticCurveTo(x - sd * 0.22, gy + 0.15, x - sd * 0.2, gy - 0.1); ctx.closePath(); }
      else mkRoundRect(ctx, x - 0.24, gy - 0.17, 0.48, 0.34, 0.09);
    };
    for (const sd of [-1, 1]) {
      lens(sd); fill("rgba(220,235,255,0.16)");
      ctx.save(); lens(sd); ctx.clip();
      ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.moveTo(sd * eyeX - 0.18, gy + 0.2); ctx.lineTo(sd * eyeX - 0.02, gy - 0.22); ctx.lineTo(sd * eyeX + 0.06, gy - 0.22); ctx.lineTo(sd * eyeX - 0.1, gy + 0.2); ctx.fill();
      ctx.restore();
      lens(sd); line(mkPpHex(gc, -0.4), 0.065); line(gc, 0.04);
      ctx.beginPath(); ctx.moveTo(sd * (eyeX + 0.23), gy - 0.06); ctx.lineTo(sd * (W - 0.02), gy - 0.08); line(gc, 0.035);
    }
    ctx.beginPath(); ctx.moveTo(-eyeX + 0.21, gy - 0.03); ctx.quadraticCurveTo(0, gy - 0.1, eyeX - 0.21, gy - 0.03); line(gc, 0.04);
  }

  // ================= HAIR ON TOP =================
  if (hairFront) {
    hairFront(); line(c.hairLine, LW * 2); fill(c.hair);    // (outline first, so only the outside edge shows)
    ctx.save(); hairFront(); ctx.clip();
    // darker underneath, a shiny band on top, and a few strands
    ctx.fillStyle = mkAlpha(c.hairDark, 0.75);
    ctx.beginPath(); ctx.rect(-3, -3, 6, 6); ctx.moveTo(-0.15 + 1.0, -0.55); ctx.ellipse(-0.15, -0.55, 1.0, 0.75, 0, 0, TAU); ctx.fill("evenodd");
    ctx.strokeStyle = mkAlpha(c.hairLight, 0.7); ctx.lineWidth = 0.07;
    ctx.beginPath(); ctx.ellipse(0, -0.3, 0.72, 0.72, 0, Math.PI * 1.13, Math.PI * 1.42); ctx.stroke();
    ctx.lineWidth = 0.035; ctx.beginPath(); ctx.ellipse(0, -0.3, 0.6, 0.62, 0, Math.PI * 1.5, Math.PI * 1.62); ctx.stroke();
    ctx.strokeStyle = mkAlpha(c.hairDark, 0.8); ctx.lineWidth = 0.022;
    if (hairStyle === "curly") {
      // curls
      for (let k = 0; k < 26; k++) { const a = Math.PI * (1.0 + rnd()), rr = 0.75 + rnd() * 0.45; ctx.beginPath(); ctx.arc(Math.cos(a) * rr, -0.15 + Math.sin(a) * rr, 0.07 + rnd() * 0.05, rnd() * 6, rnd() * 6 + 3.5); ctx.stroke(); }
    } else if (hairStyle === "buzz") {
      ctx.fillStyle = mkAlpha(c.hairDark, 0.5);
      for (let k = 0; k < 120; k++) { ell(-0.9 + rnd() * 1.8, -1.1 + rnd() * 0.75, 0.01, 0.01); ctx.fill(); }
    } else {
      const part = hairStyle === "short" ? 0.28 : 0.08;
      for (let k = 0; k < 7; k++) {
        const t = k / 6, xs = part + (t - 0.5) * 0.1;
        ctx.beginPath(); ctx.moveTo(xs, -1.12);
        if (k % 2) ctx.quadraticCurveTo(part + 0.75, -0.95 + t * 0.2, 0.75 + t * 0.15, -0.25 + t * 0.2);
        else ctx.quadraticCurveTo(part - 0.85, -0.95 + t * 0.2, -0.78 - t * 0.12, -0.25 + t * 0.2);
        ctx.stroke();
      }
      if (hairStyle === "long" || hairStyle === "wavy") for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) {
        ctx.beginPath(); ctx.moveTo(sd * (W + 0.02 + k * 0.05), -0.1);
        if (hairStyle === "wavy") ctx.bezierCurveTo(sd * (W + 0.2), 0.3, sd * (W - 0.05), 0.7, sd * (W + 0.15 + k * 0.04), 1.15);
        else ctx.quadraticCurveTo(sd * (W + 0.1 + k * 0.05), 0.6, sd * (W + 0.15 + k * 0.05), 1.15);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  // braids hanging in front of the shoulders
  if (!wrapped && hairStyle === "braids") {
    for (const sd of [-1, 1]) {
      for (let k = 0; k < 7; k++) {
        const x = sd * (W - 0.02 + k * 0.03), y = 0.15 + k * 0.24;
        ell(x - sd * 0.05 * (k % 2 ? 1 : -1) * 0.5, y, 0.15, 0.15, (k % 2 ? 0.5 : -0.5)); fill(c.hair); line(c.hairLine, 0.025);
        ctx.beginPath(); ctx.arc(x, y - 0.02, 0.09, Math.PI * 1.15, Math.PI * 1.6); line(mkAlpha(c.hairLight, 0.7), 0.03);
      }
      const ex = sd * (W - 0.02 + 7 * 0.03);
      ctx.beginPath(); ctx.moveTo(ex - 0.08, 1.85); ctx.quadraticCurveTo(ex, 2.15, ex + 0.08, 1.85); ctx.closePath(); fill(c.hair); line(c.hairLine, 0.025);
      ell(ex, 1.85, 0.08, 0.05); fill(c.gem); line(mkPpHex(c.gem, -0.5), 0.02);
    }
  }
  if (!wrapped && hairStyle === "ponytail") { ell(0.55, -0.9, 0.09, 0.12, -0.4); fill(c.gem); line(mkPpHex(c.gem, -0.5), 0.02); }
  // a bald head: a shine, and gray hair around the ears for older men
  if (hairStyle === "bald" && !hat) {
    ell(-0.3, -0.72, 0.22, 0.12, -0.5); fill("rgba(255,255,255,0.35)");
  }
  if (hairStyle === "bald" && !wrapped) {
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sd * (W - 0.06), -0.45); ctx.quadraticCurveTo(sd * (W + 0.14), -0.2, sd * (W + 0.05), 0.12); ctx.lineTo(sd * (W - 0.08), 0.05); ctx.quadraticCurveTo(sd * (W - 0.02), -0.2, sd * (W - 0.06), -0.45); ctx.closePath();
      fill(c.hair); line(c.hairLine, 0.025);
    }
  }

  // ---- eyebrows (on top, so they always show the mood) ----
  for (const sd of [-1, 1]) {
    const by = eyeY - (kid ? 0.3 : 0.27) - (M.lid < 0 ? 0.03 : 0);
    const raise = mood === "think" && sd > 0 ? -M.raise : mood === "think" ? 0.03 : 0;
    const xi = sd * (eyeX - 0.17), xo = sd * (eyeX + 0.2);
    const yi = by + (M.bIn || 0) + raise, yo = by + (M.bOut || 0) + raise + 0.02, arch = (M.arch || 0) + 0.04;
    const thick = fem || young ? 0.055 : old ? 0.075 : 0.07;
    ctx.beginPath();
    ctx.moveTo(xi, yi + thick * 0.5);
    ctx.quadraticCurveTo(sd * eyeX, Math.min(yi, yo) - arch - thick * 0.5, xo, yo);
    ctx.quadraticCurveTo(sd * eyeX, Math.min(yi, yo) - arch + thick * 0.5, xi, yi + thick * 1.3);
    ctx.closePath();
    fill(c.brow);
    if (old && !fem) { ctx.strokeStyle = c.brow; ctx.lineWidth = 0.02; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(xi + sd * k * 0.1, yi + 0.02); ctx.lineTo(xi + sd * (k * 0.1 + 0.05), yi - 0.04); ctx.stroke(); } }
  }

  // ================= HATS =================
  if (hat) mkPpHat(ctx, hat, c, W, headPath, LW, rnd, look);

  // earrings (in front of the hair), a pencil behind the ear, a flower in the hair
  if (look.extra === "earrings" && !wrapped) {
    for (const sd of [-1, 1]) {
      const x = sd * (W + 0.0), y = 0.25;
      if (c.earring === "hoop") { ctx.beginPath(); ctx.arc(x, y + 0.11, 0.11, 0, TAU); line("#8a6a1a", 0.045); line("#efcd5c", 0.025); }
      else if (c.earring === "drop") { ell(x, y, 0.035, 0.035); fill("#efcd5c"); ctx.beginPath(); ctx.moveTo(x, y + 0.04); ctx.quadraticCurveTo(x + 0.08, y + 0.16, x, y + 0.24); ctx.quadraticCurveTo(x - 0.08, y + 0.16, x, y + 0.04); fill(c.gem); line(mkPpHex(c.gem, -0.5), 0.015); ell(x - 0.02, y + 0.14, 0.015, 0.025); fill("rgba(255,255,255,0.7)"); }
      else { ell(x, y + 0.02, 0.05, 0.05); fill(c.gem); line("#8a6a1a", 0.02); ell(x - 0.015, y + 0.005, 0.015, 0.015); fill("#ffffff"); }
    }
  }
  if (look.extra === "pencil" && !c.apron) {
    ctx.save(); ctx.translate(W - 0.02, -0.28); ctx.rotate(-0.95);
    ctx.fillStyle = "#f2c230"; ctx.fillRect(-0.42, -0.05, 0.62, 0.1);
    ctx.fillStyle = "#d9a520"; ctx.fillRect(-0.42, 0.015, 0.62, 0.035);
    ctx.fillStyle = "#b9b9b9"; ctx.fillRect(-0.5, -0.05, 0.08, 0.1);
    ctx.fillStyle = "#f08aa0"; mkRoundRect(ctx, -0.6, -0.05, 0.12, 0.1, 0.04); ctx.fill();
    ctx.fillStyle = "#f3d9b1"; ctx.beginPath(); ctx.moveTo(0.2, -0.05); ctx.lineTo(0.33, 0); ctx.lineTo(0.2, 0.05); ctx.fill();
    ctx.fillStyle = "#333333"; ctx.beginPath(); ctx.moveTo(0.29, -0.015); ctx.lineTo(0.34, 0); ctx.lineTo(0.29, 0.015); ctx.fill();
    ctx.strokeStyle = "#7a5a10"; ctx.lineWidth = 0.018; ctx.strokeRect(-0.42, -0.05, 0.62, 0.1);
    ctx.restore();
  }
  if (look.extra === "flower") {
    const fx = -0.62, fy = -0.82;
    for (let k = 0; k < 5; k++) { const a = k * TAU / 5; ell(fx + Math.cos(a) * 0.11, fy + Math.sin(a) * 0.11, 0.09, 0.09); fill("#f28fb1"); line("#a8436a", 0.015); }
    ell(fx, fy, 0.06, 0.06); fill("#ffd166");
  }

  // messy hair (Market Traders 4: you need a haircut): tufts sticking out all over the top of the head
  if (look.messy && hairStyle !== "bald" && !wrapped) {
    const rr = mkRand("messy" + c.key);
    for (let i = 0; i < 13; i++) {
      const a = Math.PI * (1.02 + (i / 12) * 0.96) + (rr() - 0.5) * 0.1;
      const bx = Math.cos(a) * (W + 0.04), by = -0.12 + Math.sin(a) * 0.98;
      const len = 0.16 + rr() * 0.2, bend = (rr() - 0.5) * 0.5;
      const ex = bx + Math.cos(a + bend) * len, ey = by + Math.sin(a + bend) * len;
      ctx.beginPath(); ctx.moveTo(bx - Math.sin(a) * 0.07, by + Math.cos(a) * 0.07);
      ctx.quadraticCurveTo(bx + Math.cos(a) * len * 0.6, by + Math.sin(a) * len * 0.6 + 0.03, ex, ey);
      ctx.quadraticCurveTo(bx + Math.cos(a) * len * 0.5, by + Math.sin(a) * len * 0.5 - 0.03, bx + Math.sin(a) * 0.07, by - Math.cos(a) * 0.07);
      ctx.closePath(); fill(i % 3 ? c.hair : c.hairDark); line(c.hairLine, 0.02);
    }
    for (const sd of [-0.25, 0.18]) { // two strands falling over the forehead
      ctx.beginPath(); ctx.moveTo(sd, -0.78); ctx.quadraticCurveTo(sd + 0.12, -0.55, sd - 0.04, -0.4); line(c.hairDark, 0.05);
    }
  }

  // ================= MOOD EXTRAS =================
  if (M.hand) { // a hand on the chin, thinking
    ctx.save(); ctx.translate(-0.1, -0.1);
    // the forearm in its sleeve, coming up from the lower right
    const arm = () => { ctx.beginPath(); ctx.moveTo(0.75, 3.7); ctx.bezierCurveTo(0.7, 2.8, 0.45, 2.0, 0.4, 1.38); ctx.lineTo(0.86, 1.36); ctx.bezierCurveTo(0.95, 2.0, 1.35, 2.8, 1.5, 3.7); ctx.closePath(); };
    arm(); fill(c.shirt); shadeIn(arm, mkAlpha(c.shirtDark, 0.8), 0.6, 2.4, 0.35, 1.4); arm(); line(c.shirtLine);
    ctx.beginPath(); ctx.moveTo(0.4, 1.42); ctx.quadraticCurveTo(0.63, 1.5, 0.87, 1.4); line(c.shirtDark, 0.06);
    // a loose fist under the chin: the knuckles face us, the thumb points up
    const fist = () => { ctx.beginPath(); ctx.moveTo(0.36, 1.34); ctx.bezierCurveTo(0.28, 1.15, 0.33, 0.94, 0.48, 0.9); ctx.quadraticCurveTo(0.68, 0.84, 0.86, 0.93); ctx.bezierCurveTo(0.95, 1.05, 0.95, 1.28, 0.86, 1.38); ctx.quadraticCurveTo(0.62, 1.47, 0.36, 1.34); ctx.closePath(); };
    fist(); fill(c.skin); shadeIn(fist, c.skinShadow, 0.55, 1.05, 0.32, 0.35); fist(); line(c.skinLine);
    ctx.strokeStyle = mkAlpha(c.skinLine, 0.7); ctx.lineWidth = 0.022;
    for (let k = 0; k < 3; k++) { const yy = 1.03 + k * 0.11; ctx.beginPath(); ctx.moveTo(0.42, yy); ctx.quadraticCurveTo(0.65, yy + 0.04, 0.9, yy - 0.01); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(0.38, 1.12); ctx.quadraticCurveTo(0.46, 1.0, 0.56, 0.98); line(mkAlpha(c.skinLine, 0.7), 0.022);
    ctx.restore();
  }
  if (M.mark === "vein") {
    ctx.save(); ctx.translate(0.62, -0.62);
    for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0.05, -0.16); ctx.quadraticCurveTo(0.05, -0.05, 0.16, -0.05); line("#e0313b", 0.05); }
    ctx.restore();
  } else if (M.mark === "sweat") {
    ctx.beginPath(); ctx.moveTo(-0.92, -0.62); ctx.quadraticCurveTo(-0.78, -0.4, -0.86, -0.33); ctx.quadraticCurveTo(-0.98, -0.3, -1.0, -0.4); ctx.quadraticCurveTo(-1.0, -0.5, -0.92, -0.62); ctx.closePath();
    fill("#bfe6ff"); line("#4a8ab8", 0.025); ell(-0.93, -0.42, 0.02, 0.035); fill("#ffffff");
  } else if (M.mark === "tear") {
    const tx = -eyeX - 0.08, ty = eyeY + 0.2;
    ctx.beginPath(); ctx.moveTo(tx, ty - 0.08); ctx.quadraticCurveTo(tx + 0.07, ty + 0.04, tx, ty + 0.07); ctx.quadraticCurveTo(tx - 0.07, ty + 0.04, tx, ty - 0.08); fill("#bfe6ff"); line("#4a8ab8", 0.018);
  } else if (M.mark === "joy") {
    for (const sd of [-1, 1]) { ell(sd * (eyeX + eyeRx + 0.06), eyeY + 0.08, 0.035, 0.05); fill("#cfeeff"); line("#5aa0d0", 0.014); }
  } else if (M.mark === "pop") {
    ctx.strokeStyle = "#3a2a20"; ctx.lineWidth = 0.035;
    for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + sd * (0.55 + k * 0.28); ctx.beginPath(); ctx.moveTo(Math.cos(a) * 1.3, -0.25 + Math.sin(a) * 1.3); ctx.lineTo(Math.cos(a) * 1.5, -0.25 + Math.sin(a) * 1.5); ctx.stroke(); }
  }
  ctx.restore();
}

// The hair over the forehead, as a path-maker (or null for no hair on top).
function mkPpHairPath(ctx, style, fem, old, bangs, W, wrapped, capped) {
  if (wrapped || style === "bald") return null;
  const TAU = Math.PI * 2;
  if (style === "curly") {
    return () => {
      ctx.beginPath();
      const n = 13, R = fem ? 1.0 : 0.92, low = fem ? 0.75 : 0.0;
      // bumps all around the top
      for (let k = 0; k <= n; k++) {
        const a = Math.PI * (0.98 + (k / n) * 1.04);
        const x = Math.cos(a) * R * 1.02, y = -0.15 + Math.sin(a) * R * 1.02 * (capped ? 0.92 : 1);
        ctx.moveTo(x + 0.22, y); ctx.arc(x, y, 0.22, 0, TAU);
      }
      if (fem) for (const sd of [-1, 1]) for (let k = 0; k < 4; k++) { const x = sd * (W + 0.1 - k * 0.02), y = 0.1 + k * 0.25; ctx.moveTo(x + 0.2, y); ctx.arc(x, y, 0.2, 0, TAU); }
      // a fringe of small curls
      for (let k = 0; k < 6; k++) { const x = -0.55 + k * 0.22, y = -0.62 + Math.abs(k - 2.5) * -0.03; ctx.moveTo(x + 0.15, y); ctx.arc(x, y, 0.15, 0, TAU); }
      ctx.moveTo(0.8, -0.6); ctx.ellipse(0, -0.6, 0.8, 0.45, 0, 0, TAU);
      void low;
    };
  }
  if (style === "buzz") {
    return () => {
      ctx.beginPath(); ctx.moveTo(-W + 0.02, -0.15);
      ctx.bezierCurveTo(-W - 0.02, -1.08, W + 0.02, -1.08, W - 0.02, -0.15);
      ctx.lineTo(W - 0.08, -0.15); ctx.quadraticCurveTo(W - 0.1, -0.5, 0.55, -0.62);
      ctx.quadraticCurveTo(0, -0.7, -0.55, -0.62); ctx.quadraticCurveTo(-W + 0.1, -0.5, -W + 0.08, -0.15); ctx.closePath();
    };
  }
  if (style === "short" && !fem) {
    return () => {
      ctx.beginPath(); ctx.moveTo(-W - 0.02, 0.05);
      ctx.lineTo(-W - 0.04, -0.3);
      ctx.bezierCurveTo(-W - 0.1, -1.02, -0.55, -1.22, 0.05, -1.19);
      ctx.bezierCurveTo(0.65, -1.17, W + 0.1, -0.95, W + 0.04, -0.3);
      ctx.lineTo(W + 0.02, 0.05); ctx.lineTo(W - 0.08, 0.05); ctx.lineTo(W - 0.1, -0.3);
      ctx.quadraticCurveTo(W - 0.18, -0.62, 0.3, -0.64);
      ctx.quadraticCurveTo(-0.15, -0.68, -0.45, -0.52);
      ctx.quadraticCurveTo(-0.35, -0.68, -0.55, -0.56);
      ctx.quadraticCurveTo(-W + 0.08, -0.45, -W + 0.08, -0.3);
      ctx.lineTo(-W + 0.08, 0.05); ctx.closePath();
    };
  }
  if (style === "short") { // a woman's bob, with bangs
    return () => {
      ctx.beginPath(); ctx.moveTo(-W - 0.14, 0.55);
      ctx.bezierCurveTo(-W - 0.25, -0.3, -W - 0.05, -1.2, 0, -1.2);
      ctx.bezierCurveTo(W + 0.05, -1.2, W + 0.25, -0.3, W + 0.14, 0.55);
      ctx.quadraticCurveTo(W, 0.65, W - 0.1, 0.5);
      ctx.quadraticCurveTo(W - 0.02, -0.1, W - 0.1, -0.4);
      for (let k = 0; k < 5; k++) { const x1 = W - 0.1 - (k + 1) * (2 * W - 0.2) / 5; ctx.quadraticCurveTo(x1 + (2 * W - 0.2) / 10, -0.5, x1, -0.42 - (k % 2) * 0.04); }
      ctx.quadraticCurveTo(-W - 0.02, -0.1, -W + 0.1, 0.5);
      ctx.quadraticCurveTo(-W, 0.65, -W - 0.14, 0.55); ctx.closePath();
    };
  }
  // parted hair: long, wavy, braids, ponytail, bun
  const down = style === "long" ? 1.2 : style === "wavy" ? 1.25 : 0.0;
  const pulled = style === "ponytail" || style === "bun" || style === "braids";
  return () => {
    ctx.beginPath();
    const out = pulled ? 0.06 : 0.14;
    ctx.moveTo(-W - out, down);
    ctx.bezierCurveTo(-W - out - 0.08, -0.4, -W, -1.2, 0, -1.2);
    ctx.bezierCurveTo(W, -1.2, W + out + 0.08, -0.4, W + out, down);
    if (down > 0.5) { ctx.quadraticCurveTo(W + 0.05, down + 0.08, W - 0.05, down - 0.05); ctx.quadraticCurveTo(W - 0.02, 0.3, W - 0.06, -0.3); }
    else { ctx.lineTo(W - 0.06, down); ctx.lineTo(W - 0.06, -0.3); }
    if (bangs) {
      // side-swept bangs
      ctx.quadraticCurveTo(W - 0.2, -0.75, 0.2, -0.82);
      ctx.quadraticCurveTo(-0.35, -0.75, -0.65, -0.42);
      ctx.quadraticCurveTo(-0.5, -0.72, 0.05, -0.92);
      ctx.quadraticCurveTo(-0.6, -0.85, -W + 0.06, -0.3);
    } else {
      ctx.quadraticCurveTo(W - 0.12, -0.78, 0.1, -0.92);
      ctx.quadraticCurveTo(-W + 0.12, -0.78, -W + 0.06, -0.3);
    }
    if (down > 0.5) { ctx.quadraticCurveTo(-W + 0.02, 0.3, -W + 0.05, down - 0.05); ctx.quadraticCurveTo(-W - 0.05, down + 0.08, -W - out, down); }
    else ctx.lineTo(-W + 0.06, down);
    ctx.closePath();
  };
}

// The hats, on the big face. (1 = the head size; the face is at 0,0.)
function mkPpHat(ctx, hat, c, W, headPath, LW, rnd, look) {
  const TAU = Math.PI * 2;
  const H = c.hatCol, HD = c.hatDark, HL = c.hatLight, HO = c.hatLine;
  const fill = (col) => { ctx.fillStyle = col; ctx.fill(); };
  const line = (col, w = LW) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); };
  const ell = (x, y, rx, ry, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); };
  const shadeIn = (path, col, lx, ly, rx, ry) => {
    ctx.save(); path(); ctx.clip();
    ctx.beginPath(); ctx.rect(-6, -6, 12, 12); ctx.moveTo(lx + rx, ly); ctx.ellipse(lx, ly, rx, ry, 0, 0, TAU);
    ctx.fillStyle = col; ctx.fill("evenodd"); ctx.restore();
  };
  const faceShadow = (y, ry) => { ctx.save(); headPath(); ctx.clip(); ell(0.05, y, 1.0, ry); fill("rgba(60,20,20,0.22)"); ctx.restore(); };
  const shaded = (path, col, dark, line_, lx, ly, rx, ry) => { path(); fill(col); shadeIn(path, mkAlpha(dark, 0.85), lx, ly, rx, ry); path(); line(line_); };

  if (hat === "kippah") {
    const k = () => { ctx.beginPath(); ctx.arc(0, -0.2, 1.04, Math.PI * 1.3, Math.PI * 1.74); ctx.quadraticCurveTo(0.12, -0.9, Math.cos(Math.PI * 1.3) * 1.04, -0.2 + Math.sin(Math.PI * 1.3) * 1.04); ctx.closePath(); };
    k(); fill(H); shadeIn(k, mkAlpha(HD, 0.8), 0.0, -1.2, 0.35, 0.12);
    ctx.save(); k(); ctx.clip();
    ctx.strokeStyle = c.hatTrim; ctx.lineWidth = 0.05; ctx.beginPath(); ctx.arc(0, -0.2, 0.96, Math.PI * 1.33, Math.PI * 1.71); ctx.stroke();
    ctx.fillStyle = c.hatTrim; for (let i = 0; i < 6; i++) { { const a = Math.PI * (1.37 + i * 0.06); ell(Math.cos(a) * 0.9, -0.2 + Math.sin(a) * 0.9, 0.022, 0.022); }; ctx.fill(); }
    ctx.restore(); k(); line(HO, 0.025);
  } else if (hat === "cap") {
    faceShadow(-0.36, 0.16);
    const crown = () => { ctx.beginPath(); ctx.moveTo(-0.94, -0.38); ctx.bezierCurveTo(-1.0, -1.3, 1.0, -1.3, 0.94, -0.38); ctx.quadraticCurveTo(0, -0.5, -0.94, -0.38); ctx.closePath(); };
    shaded(crown, H, HD, HO, -0.25, -0.95, 0.85, 0.55);
    ctx.save(); crown(); ctx.clip();
    ctx.strokeStyle = mkAlpha(HO, 0.5); ctx.lineWidth = 0.02;
    ctx.beginPath(); ctx.moveTo(0, -1.2); ctx.lineTo(0, -0.45); ctx.moveTo(0, -1.2); ctx.quadraticCurveTo(-0.5, -0.95, -0.62, -0.42); ctx.moveTo(0, -1.2); ctx.quadraticCurveTo(0.5, -0.95, 0.62, -0.42); ctx.stroke();
    ctx.restore();
    ell(0, -1.2, 0.07, 0.04); fill(HD); line(HO, 0.015);
    // a little badge
    ell(-0.3, -0.72, 0.15, 0.13); fill("#ffffff"); line(HO, 0.018);
    ctx.fillStyle = H; ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 0.045 : 0.1; ctx.lineTo(-0.3 + Math.cos(a) * rr, -0.715 + Math.sin(a) * rr); } ctx.closePath(); ctx.fill();
    const brim = () => { ctx.beginPath(); ctx.moveTo(-0.98, -0.42); ctx.bezierCurveTo(-0.9, -0.1, 0.9, -0.1, 0.98, -0.42); ctx.quadraticCurveTo(0, -0.56, -0.98, -0.42); ctx.closePath(); };
    shaded(brim, HD, mkPpHex(HD, -0.3), HO, -0.2, -0.45, 0.8, 0.1);
    ctx.beginPath(); ctx.moveTo(-0.9, -0.36); ctx.bezierCurveTo(-0.8, -0.16, 0.8, -0.16, 0.9, -0.36); line(mkAlpha(HL, 0.6), 0.025);
  } else if (hat === "beanie") {
    const dome = () => { ctx.beginPath(); ctx.moveTo(-0.96, -0.4); ctx.bezierCurveTo(-1.02, -1.38, 1.02, -1.38, 0.96, -0.4); ctx.closePath(); };
    shaded(dome, H, HD, HO, -0.25, -1.0, 0.85, 0.55);
    ctx.save(); dome(); ctx.clip(); ctx.strokeStyle = mkAlpha(HD, 0.8); ctx.lineWidth = 0.025;
    for (let k = -6; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(k * 0.14, -0.45); ctx.quadraticCurveTo(k * 0.1, -1.0, k * 0.02, -1.3); ctx.stroke(); }
    ctx.restore();
    faceShadow(-0.2, 0.12);
    const cuff = () => mkRoundRect(ctx, -1.0, -0.62, 2.0, 0.34, 0.12);
    shaded(cuff, HL, H, HO, -0.3, -0.55, 0.9, 0.15);
    ctx.save(); cuff(); ctx.clip(); ctx.strokeStyle = mkAlpha(HD, 0.6); ctx.lineWidth = 0.035;
    for (let k = -14; k <= 14; k++) { ctx.beginPath(); ctx.moveTo(k * 0.07, -0.62); ctx.lineTo(k * 0.07, -0.28); ctx.stroke(); }
    ctx.restore();
    // a pompom
    for (let k = 0; k < 9; k++) { const a = k * TAU / 9; ell(Math.cos(a) * 0.12, -1.38 + Math.sin(a) * 0.1, 0.1, 0.1); fill(HO); }
    for (let k = 0; k < 9; k++) { const a = k * TAU / 9; ell(Math.cos(a) * 0.1, -1.38 + Math.sin(a) * 0.08, 0.09, 0.09); fill(c.hatTrim === "#2b3a67" ? HL : c.hatTrim); }
    ell(-0.05, -1.42, 0.07, 0.05); fill("rgba(255,255,255,0.5)");
  } else if (hat === "flatcap") {
    faceShadow(-0.4, 0.14);
    const top = () => { ctx.beginPath(); ctx.moveTo(-0.97, -0.42); ctx.bezierCurveTo(-1.05, -0.98, -0.6, -1.22, 0.1, -1.2); ctx.bezierCurveTo(0.85, -1.18, 1.18, -0.9, 1.06, -0.55); ctx.lineTo(0.96, -0.42); ctx.quadraticCurveTo(0, -0.52, -0.97, -0.42); ctx.closePath(); };
    shaded(top, H, HD, HO, -0.25, -0.95, 0.9, 0.45);
    ctx.save(); top(); ctx.clip(); ctx.strokeStyle = mkAlpha(HL, 0.45); ctx.lineWidth = 0.018;
    for (let k = 0; k < 70; k++) { const x = -1 + rnd() * 2.1, y = -1.2 + rnd() * 0.8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.04, y + 0.03); ctx.stroke(); }
    ctx.strokeStyle = mkAlpha(HO, 0.5); ctx.lineWidth = 0.022; ctx.beginPath(); ctx.moveTo(-0.85, -0.55); ctx.quadraticCurveTo(0, -0.85, 0.95, -0.6); ctx.stroke();
    ctx.restore();
    ell(0.15, -1.13, 0.06, 0.035); fill(HD);
    const brim = () => { ctx.beginPath(); ctx.moveTo(-0.72, -0.46); ctx.bezierCurveTo(-0.6, -0.26, 0.6, -0.26, 0.72, -0.46); ctx.quadraticCurveTo(0, -0.54, -0.72, -0.46); ctx.closePath(); };
    shaded(brim, HD, mkPpHex(HD, -0.3), HO, -0.2, -0.5, 0.6, 0.1);
  } else if (hat === "fedora" || hat === "straw" || hat === "sunhat" || hat === "sombrero") {
    const B = { fedora: [1.3, 0.3], straw: [1.45, 0.32], sunhat: [1.7, 0.36], sombrero: [2.15, 0.42] }[hat];
    const by = hat === "sombrero" ? -0.66 : -0.6;
    faceShadow(-0.3, 0.32);
    const brim = () => {
      ctx.beginPath();
      if (hat === "sunhat") {
        const n = 16; // a floppy, wavy edge
        for (let k = 0; k <= n; k++) { const a = (k / n) * TAU, wob = 1 + Math.sin(a * 5) * 0.035; const x = Math.cos(a) * B[0] * wob, y = by + Math.sin(a) * B[1] * wob + (Math.abs(Math.cos(a)) > 0.7 ? 0.08 * Math.abs(Math.cos(a)) : 0); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.closePath();
      } else if (hat === "fedora") {
        ctx.moveTo(-B[0], by - 0.05); ctx.bezierCurveTo(-B[0] * 1.02, by + B[1] * 1.3, B[0] * 1.02, by + B[1] * 1.3, B[0], by - 0.05);
        ctx.bezierCurveTo(B[0] * 0.9, by - B[1] * 1.5, -B[0] * 0.9, by - B[1] * 1.5, -B[0], by - 0.05); ctx.closePath();
      } else ctx.ellipse(0, by, B[0], B[1], 0, 0, TAU);
    };
    const brimCol = hat === "fedora" ? H : mkPpMix(H, HD, 0.25);
    brim(); fill(brimCol); shadeIn(brim, mkAlpha(HD, 0.7), -0.3, by - 0.08, B[0] * 0.95, B[1] * 0.8);
    if (hat === "straw" || hat === "sombrero" || hat === "sunhat") {
      ctx.save(); brim(); ctx.clip(); ctx.strokeStyle = mkAlpha("#7a5a20", 0.3); ctx.lineWidth = 0.02;
      for (let k = 1; k < 7; k++) { ctx.beginPath(); ctx.ellipse(0, by, B[0] * k / 7, B[1] * k / 7, 0, 0, TAU); ctx.stroke(); }
      if (hat !== "sunhat") for (let k = 0; k < 24; k++) { const a = k * TAU / 24; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 0.5, by + Math.sin(a) * 0.1); ctx.lineTo(Math.cos(a) * B[0], by + Math.sin(a) * B[1]); ctx.stroke(); }
      ctx.restore();
    }
    brim(); line(HO);
    if (hat === "sombrero") { ctx.beginPath(); ctx.ellipse(0, by, B[0] - 0.05, B[1] - 0.03, 0, 0, TAU); line(mkAlpha(HO, 0.7), 0.06); ctx.setLineDash([0.08, 0.1]); ctx.beginPath(); ctx.ellipse(0, by, B[0] * 0.82, B[1] * 0.8, 0, 0, TAU); line("#b3392f", 0.04); ctx.setLineDash([]); }
    // the crown
    const ch = { fedora: 1.42, straw: 1.32, sunhat: 1.3, sombrero: 1.95 }[hat], cw = hat === "sombrero" ? 0.62 : 0.74;
    const crown = () => {
      ctx.beginPath(); ctx.moveTo(-cw, by + 0.02);
      if (hat === "fedora") { ctx.bezierCurveTo(-cw - 0.04, -ch + 0.15, -0.45, -ch - 0.02, -0.15, -ch + 0.08); ctx.quadraticCurveTo(0, -ch + 0.18, 0.15, -ch + 0.08); ctx.bezierCurveTo(0.45, -ch - 0.02, cw + 0.04, -ch + 0.15, cw, by + 0.02); }
      else if (hat === "sombrero") { ctx.bezierCurveTo(-cw, -1.4, -0.4, -ch, 0, -ch); ctx.bezierCurveTo(0.4, -ch, cw, -1.4, cw, by + 0.02); }
      else if (hat === "straw") { ctx.bezierCurveTo(-cw, -ch + 0.1, -0.6, -ch, 0, -ch); ctx.bezierCurveTo(0.6, -ch, cw, -ch + 0.1, cw, by + 0.02); }
      else { ctx.bezierCurveTo(-cw - 0.04, -ch - 0.05, cw + 0.04, -ch - 0.05, cw, by + 0.02); }
      ctx.quadraticCurveTo(0, by + 0.12, -cw, by + 0.02); ctx.closePath();
    };
    shaded(crown, H, HD, HO, -0.3, -1.1, 0.6, 0.6);
    if (hat === "straw" || hat === "sombrero" || hat === "sunhat") {
      ctx.save(); crown(); ctx.clip(); ctx.strokeStyle = mkAlpha("#7a5a20", 0.3); ctx.lineWidth = 0.02;
      for (let k = -10; k <= 10; k++) { ctx.beginPath(); ctx.moveTo(k * 0.1, -2); ctx.lineTo(k * 0.1 + 0.4, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(k * 0.1, -2); ctx.lineTo(k * 0.1 - 0.4, 0); ctx.stroke(); }
      ctx.restore();
    }
    if (hat === "fedora") { ctx.beginPath(); ctx.moveTo(-0.15, -ch + 0.1); ctx.quadraticCurveTo(-0.05, -1.05, -0.1, -0.85); line(mkAlpha(HO, 0.5), 0.025); }
    // the band
    const bandCol = hat === "fedora" ? "#1d1a18" : hat === "sombrero" ? "#b3392f" : hat === "sunhat" ? c.gem : "#c0392b";
    ctx.save(); crown(); ctx.clip();
    ctx.fillStyle = bandCol; ctx.beginPath(); ctx.moveTo(-1, by - 0.22); ctx.quadraticCurveTo(0, by - 0.12, 1, by - 0.22); ctx.lineTo(1, by + 0.2); ctx.lineTo(-1, by + 0.2); ctx.fill();
    if (hat === "sombrero") { ctx.strokeStyle = "#f2d16b"; ctx.lineWidth = 0.03; ctx.beginPath(); for (let k = 0; k <= 12; k++) ctx.lineTo(-0.7 + k * 0.12, by - 0.1 + (k % 2 ? -0.07 : 0.03)); ctx.stroke(); }
    ctx.restore();
    crown(); line(HO);
    if (hat === "sunhat") { // a bow on the side
      for (const sd of [-1, 1]) { ell(0.62 + sd * 0.14, by - 0.12, 0.14, 0.08, sd * 0.4); fill(bandCol); line(mkPpHex(bandCol, -0.5), 0.02); }
      ell(0.62, by - 0.12, 0.05, 0.05); fill(mkPpHex(bandCol, -0.2));
      ctx.beginPath(); ctx.moveTo(0.62, by - 0.1); ctx.lineTo(0.7, by + 0.25); ctx.moveTo(0.62, by - 0.1); ctx.lineTo(0.85, by + 0.18); line(bandCol, 0.05);
    }
  } else if (hat === "bandana") {
    faceShadow(-0.42, 0.1);
    const band = () => { ctx.beginPath(); ctx.moveTo(-0.95, -0.3); ctx.bezierCurveTo(-1.02, -1.25, 1.02, -1.25, 0.95, -0.3); ctx.quadraticCurveTo(0.5, -0.55, 0, -0.55); ctx.quadraticCurveTo(-0.5, -0.55, -0.95, -0.3); ctx.closePath(); };
    // the knot and its tails, on the right side
    for (const a of [0.35, -0.25]) { ctx.save(); ctx.translate(0.95, -0.45); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, -0.06); ctx.quadraticCurveTo(0.25, -0.12, 0.42, 0.02); ctx.lineTo(0.3, 0.08); ctx.quadraticCurveTo(0.15, 0.05, 0, 0.08); ctx.closePath(); fill(HD); line(HO, 0.022); ctx.restore(); }
    shaded(band, H, HD, HO, -0.25, -0.95, 0.85, 0.5);
    ctx.save(); band(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.8)";
    for (let k = 0; k < 30; k++) { const x = -0.9 + (k % 6) * 0.36 + (Math.floor(k / 6) % 2) * 0.18, y = -1.2 + Math.floor(k / 6) * 0.18; ell(x, y, 0.04, 0.025, 0.6); ctx.fill(); }
    ctx.restore();
    ell(0.95, -0.45, 0.09, 0.08); fill(H); line(HO, 0.022);
  } else if (hat === "tichel") {
    const wrap = () => {
      ctx.beginPath(); ctx.moveTo(-0.98, 0.4);
      ctx.bezierCurveTo(-1.12, -0.3, -1.15, -1.1, -0.3, -1.28);
      ctx.bezierCurveTo(0.2, -1.4, 0.75, -1.48, 0.95, -1.15);  // the bulge of hair at the back
      ctx.bezierCurveTo(1.15, -0.8, 1.1, -0.1, 0.98, 0.4);
      ctx.lineTo(0.84, 0.32); ctx.bezierCurveTo(0.9, -0.15, 0.85, -0.55, 0.5, -0.62);
      ctx.quadraticCurveTo(0, -0.7, -0.5, -0.62); ctx.bezierCurveTo(-0.85, -0.55, -0.9, -0.15, -0.84, 0.32); ctx.closePath();
    };
    shaded(wrap, H, HD, HO, -0.3, -0.85, 0.95, 0.75);
    ctx.save(); wrap(); ctx.clip(); ctx.fillStyle = mkAlpha(HL, 0.85);
    for (let k = 0; k < 44; k++) { const x = -1.1 + (k % 9) * 0.27 + (Math.floor(k / 9) % 2) * 0.13, y = -1.45 + Math.floor(k / 9) * 0.38; for (let p = 0; p < 4; p++) { ell(x + Math.cos(p * 1.57) * 0.04, y + Math.sin(p * 1.57) * 0.04, 0.03, 0.03); ctx.fill(); } }
    ctx.strokeStyle = mkAlpha(HO, 0.4); ctx.lineWidth = 0.022;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-0.85, -0.2 - k * 0.25); ctx.quadraticCurveTo(-0.2, -1.0 - k * 0.1, 0.8, -1.1 + k * 0.05); ctx.stroke(); }
    ctx.restore();
    wrap(); line(HO);
    // a twisted band across the top, in a second color
    const tc = c.hatTrim === "#ffffff" ? "#e9c46a" : c.hatTrim;
    ctx.beginPath(); ctx.moveTo(-0.9, -0.5); ctx.bezierCurveTo(-0.7, -1.0, 0.7, -1.0, 0.92, -0.5);
    line(mkPpMix(tc, "#100808", 0.5), 0.2); line(tc, 0.15);
    ctx.strokeStyle = mkAlpha(mkPpMix(tc, "#100808", 0.5), 0.8); ctx.lineWidth = 0.02;
    for (let k = 0; k < 11; k++) { const t = k / 10, x = -0.9 + t * 1.82, y = -0.5 - Math.sin(t * Math.PI) * 0.37; ctx.beginPath(); ctx.moveTo(x - 0.04, y - 0.07); ctx.lineTo(x + 0.05, y + 0.07); ctx.stroke(); }
  } else if (hat === "keffiyeh") {
    const pc = c.kefPat;
    const cloth = () => {
      ctx.beginPath(); ctx.moveTo(-1.1, 1.25);
      ctx.bezierCurveTo(-1.2, -0.3, -1.12, -1.3, 0, -1.3);
      ctx.bezierCurveTo(1.12, -1.3, 1.2, -0.3, 1.1, 1.25);
      ctx.lineTo(0.84, 0.85); ctx.bezierCurveTo(0.9, 0.2, 0.86, -0.55, 0.5, -0.66);
      ctx.quadraticCurveTo(0, -0.74, -0.5, -0.66); ctx.bezierCurveTo(-0.86, -0.55, -0.9, 0.2, -0.84, 0.85); ctx.closePath();
    };
    cloth(); fill(H);
    ctx.save(); cloth(); ctx.clip();
    ctx.strokeStyle = mkAlpha(pc, 0.75); ctx.lineWidth = 0.025;
    for (let k = -16; k <= 16; k++) { ctx.beginPath(); ctx.moveTo(k * 0.13, -1.4); ctx.lineTo(k * 0.13 + 2.6, 1.4); ctx.stroke(); ctx.beginPath(); ctx.moveTo(k * 0.13, -1.4); ctx.lineTo(k * 0.13 - 2.6, 1.4); ctx.stroke(); }
    ctx.restore();
    shadeIn(cloth, "rgba(80,60,60,0.22)", -0.3, -0.7, 1.0, 1.1);
    cloth(); line(mkPpMix(H, "#100808", 0.55));
    for (const y of [-0.8, -0.66]) { ctx.beginPath(); ctx.moveTo(-1.02, y + 0.12); ctx.bezierCurveTo(-0.7, y - 0.22, 0.7, y - 0.22, 1.02, y + 0.12); line("#000000", 0.13); line("#3a3a3a", 0.05); }
  }
}

// A little person on the map, standing at (x, y) = their feet. h = their height. dir: "down" | "up" | "left" | "right".
// step: walking (a number that grows while walking: the legs swing), or null standing still.
// extra(ctx, h): draws something they carry (a backpack…), called after the body and before the head.
function mkDrawWalker(ctx, x, y, h, look, dir = "down", step = null, extra = null) {
  look = look || {};
  const c = mkLookColors(look);
  const fem = look.g === "f", old = look.age === "old", kid = look.age === "kid", teen = look.age === "teen";
  const size = kid ? 0.8 : teen ? 0.93 : 1;
  const walking = step !== null && step !== undefined;
  const ph = walking ? step * Math.PI * 2 : 0;
  const swing = walking ? Math.sin(ph) : 0;
  const bob = walking ? Math.abs(Math.cos(ph)) * 0.035 : 0;
  const side = dir === "left" || dir === "right", fx = dir === "left" ? -1 : 1, back = dir === "up";
  const hairStyle = look.hair || (fem ? "long" : "short");
  const hat = look.hat && look.hat !== "none" ? look.hat : null;
  const wrapped = hat === "tichel" || hat === "keffiyeh";
  const longHair = !wrapped && (hairStyle === "long" || hairStyle === "wavy" || (hairStyle === "curly" && fem));
  const OL = "rgba(40,24,18,0.85)", LW = 0.024;
  const TAU = Math.PI * 2;
  ctx.save();
  ctx.translate(x, y);
  // a soft shadow on the ground
  ctx.fillStyle = "rgba(30,20,10,0.13)"; ctx.beginPath(); ctx.ellipse(0, 0, h * 0.27 * size, h * 0.085 * size, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = "rgba(30,20,10,0.16)"; ctx.beginPath(); ctx.ellipse(0, 0, h * 0.17 * size, h * 0.05 * size, 0, 0, TAU); ctx.fill();
  ctx.scale(h * size, h * size);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.lineWidth = LW / size; ctx.strokeStyle = OL;
  const fo = (col) => { ctx.fillStyle = col; ctx.fill(); ctx.stroke(); };   // fill + outline
  const ell = (ex, ey, rx, ry, rot = 0) => { ctx.beginPath(); ctx.ellipse(ex, ey, rx, ry, rot, 0, TAU); };
  const cap = (x1, y1, x2, y2, w, col) => { // a rounded stick (an arm or a leg)
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.lineWidth = w + LW * 2; ctx.strokeStyle = OL; ctx.stroke();
    ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
    ctx.lineWidth = LW; ctx.strokeStyle = OL;
  };

  // ---- legs and shoes ----
  const hipY = -0.33;
  const legCol = c.skirt ? (c.skirtLong ? c.shoes : c.skin) : c.pants;
  if (side) {
    for (const k of [-1, 1]) { // k = -1: the far leg (drawn first, darker)
      const a = swing * 0.5 * k;
      const fx2 = Math.sin(a) * 0.3 * fx, fy2 = hipY + Math.cos(a) * 0.3;
      cap(0, hipY, fx2, fy2 - 0.02, 0.085, k < 0 ? mkPpHex(legCol, -0.2) : legCol);
      ell(fx2 + fx * 0.03, fy2 - 0.015, 0.065, 0.035); fo(k < 0 ? mkPpHex(c.shoes, -0.2) : c.shoes);
    }
  } else {
    for (const k of [-1, 1]) {
      const lift = Math.max(0, swing * k) * 0.06;
      const lx = k * 0.068;
      cap(lx, hipY, lx, -0.035 - lift, 0.088, legCol);
      if (!back) { ell(lx, -0.03 - lift, 0.055, 0.035); fo(c.shoes); }
      else { ell(lx, -0.04 - lift, 0.05, 0.03); fo(mkPpHex(c.shoes, -0.15)); }
    }
  }
  ctx.translate(0, -bob);
  // a skirt
  if (c.skirt) {
    const sy = c.skirtLong ? -0.06 : -0.17;
    ctx.beginPath();
    if (side) { ctx.moveTo(-0.11, hipY - 0.06); ctx.lineTo(0.11, hipY - 0.06); ctx.lineTo(0.16 + swing * 0.03, sy); ctx.quadraticCurveTo(0, sy + 0.03, -0.16 + swing * 0.03, sy); }
    else { ctx.moveTo(-0.14, hipY - 0.06); ctx.lineTo(0.14, hipY - 0.06); ctx.lineTo(0.2, sy); ctx.quadraticCurveTo(0, sy + 0.04, -0.2, sy); }
    ctx.closePath(); fo(c.skirt);
  }

  // ---- arms (the far arm before the body) ----
  const shY = -0.6;
  const arm = (k, near) => {
    const col = near ? c.shirt : mkPpHex(c.shirt, -0.18);
    if (side) {
      const a = -swing * 0.6 * k;
      const hx = Math.sin(a) * 0.25 * fx, hy = shY + Math.cos(a) * 0.25;
      cap(0, shY + 0.03, hx, hy, 0.075, col);
      ell(hx, hy + 0.01, 0.04, 0.04); fo(near ? c.skin : mkPpHex(c.skin, -0.15));
    } else {
      const sx = k * 0.185, fwd = swing * k * (back ? -1 : 1);
      const hx = k * 0.215, hy = shY + 0.25 - Math.abs(fwd) * 0.03 + fwd * 0.02;
      cap(sx, shY + 0.03, hx, hy, 0.075, col);
      ell(hx, hy + 0.012, 0.042, 0.042); fo(c.skin);
    }
  };
  if (side) arm(-1, false);

  // ---- body ----
  const bw = side ? 0.13 : fem ? 0.165 : 0.18, bTop = -0.64, bBot = hipY + 0.04;
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(-bw + 0.02, bTop + 0.01);
    ctx.quadraticCurveTo(-bw - 0.02, bTop + 0.03, -bw, bTop + 0.1);
    ctx.lineTo(-bw * 0.92, bBot); ctx.quadraticCurveTo(0, bBot + 0.04, bw * 0.92, bBot);
    ctx.lineTo(bw, bTop + 0.1); ctx.quadraticCurveTo(bw + 0.02, bTop + 0.03, bw - 0.02, bTop + 0.01);
    ctx.quadraticCurveTo(0, bTop - 0.03, -bw + 0.02, bTop + 0.01);
    ctx.closePath();
  };
  body(); ctx.fillStyle = c.shirt; ctx.fill();
  // shading: the right side darker
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = mkAlpha(c.shirtDark, 0.85); ctx.fillRect(bw * 0.35, bTop - 0.05, bw, 0.5);
  ctx.fillStyle = mkAlpha(c.shirtLight, 0.5); ctx.fillRect(-bw, bTop - 0.05, bw * 0.45, 0.5);
  if (c.apron && !back) {
    if (side) { ctx.fillStyle = c.apron; ctx.fillRect(fx > 0 ? bw * 0.35 : -bw * 1.1, bTop + 0.08, bw * 0.75, 0.4); }
    else {
      ctx.fillStyle = c.apron; ctx.beginPath(); ctx.moveTo(-0.08, bTop + 0.08); ctx.lineTo(0.08, bTop + 0.08); ctx.lineTo(0.12, bTop + 0.2); ctx.lineTo(0.14, bBot + 0.05); ctx.lineTo(-0.14, bBot + 0.05); ctx.lineTo(-0.12, bTop + 0.2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = c.apronDark; ctx.fillRect(-0.06, bTop + 0.22, 0.12, 0.06);
      ctx.strokeStyle = c.apron; ctx.lineWidth = 0.025; ctx.beginPath(); ctx.moveTo(-0.075, bTop + 0.09); ctx.lineTo(-0.1, bTop + 0.0); ctx.moveTo(0.075, bTop + 0.09); ctx.lineTo(0.1, bTop + 0.0); ctx.stroke();
    }
  }
  if (c.apron && back) { ctx.strokeStyle = c.apron; ctx.lineWidth = 0.03; ctx.beginPath(); ctx.moveTo(-bw, bTop + 0.24); ctx.lineTo(bw, bTop + 0.24); ctx.stroke(); }
  if (c.top === "cardigan" && !back && !side) { ctx.fillStyle = c.inner; ctx.beginPath(); ctx.moveTo(-0.05, bTop); ctx.lineTo(0.05, bTop); ctx.lineTo(0, bTop + 0.17); ctx.fill(); }
  if (c.graphic === "stripe") { ctx.fillStyle = mkAlpha(c.shirtLight, 0.9); ctx.fillRect(-bw, bTop + 0.15, bw * 2, 0.045); }
  if (look.dirty) { // dirty clothes (Market Traders 4): stains
    for (const [sx, sy, sr] of [[-0.08, bTop + 0.12, 0.05], [0.07, bTop + 0.22, 0.04], [-0.02, bTop + 0.3, 0.035], [0.1, bTop + 0.06, 0.03]]) { ell(sx, sy, sr * 1.3, sr); ctx.fillStyle = "rgba(100,70,35,0.5)"; ctx.fill(); }
  }
  ctx.restore();
  ctx.lineWidth = LW; ctx.strokeStyle = OL; body(); ctx.stroke();
  if (c.apron && back) { // the apron's bow at the back
    ell(-0.035, bTop + 0.24, 0.035, 0.022, -0.4); fo(c.apron); ell(0.035, bTop + 0.24, 0.035, 0.022, 0.4); fo(c.apron);
  }
  if (!back && !side && (c.top === "collar" || c.top === "blouse")) {
    ctx.fillStyle = mkPpHex(c.shirt, 0.45);
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, bTop + 0.06); ctx.lineTo(k * 0.07, bTop + 0.1); ctx.lineTo(k * 0.085, bTop); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  }
  if (look.extra === "scarf") {
    ctx.beginPath(); ctx.ellipse(0, bTop + 0.02, bw * 0.75, 0.045, 0, 0, TAU); fo(c.scarf);
    if (!back) { ctx.beginPath(); ctx.moveTo(side ? fx * 0.02 : 0.03, bTop + 0.04); ctx.lineTo(side ? fx * 0.06 : 0.07, bTop + 0.18); ctx.lineTo(side ? fx * 0.12 : 0.12, bTop + 0.17); ctx.lineTo(side ? fx * 0.08 : 0.08, bTop + 0.03); ctx.closePath(); fo(c.scarf); }
  }
  if (look.extra === "necklace" && !back && !side) { ctx.beginPath(); ctx.arc(0, bTop - 0.02, 0.07, 0.25 * Math.PI, 0.75 * Math.PI); ctx.strokeStyle = "#e6c25a"; ctx.lineWidth = 0.018; ctx.stroke(); ctx.lineWidth = LW; ctx.strokeStyle = OL; }

  if (side) arm(1, true); else { arm(-1, true); arm(1, true); }
  if (extra) { ctx.save(); ctx.scale(1 / h, 1 / h); extra(ctx, h); ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = OL; }

  // ---- head ----
  const kidHead = kid ? 1.12 : teen ? 1.04 : 1;
  const hy = -0.82, hr = 0.205 * kidHead;
  const hx = 0;
  // hair behind the head (long hair, ponytail, braids, a keffiyeh's drape)
  const hairC = c.hair, hairD = c.hairDark;
  if (hat === "keffiyeh" || hat === "tichel") {
    ctx.beginPath();
    if (side) { ctx.moveTo(-fx * 0.05, hy - hr); ctx.quadraticCurveTo(-fx * (hr + 0.1), hy, -fx * (hr + 0.06), hy + (hat === "keffiyeh" ? 0.3 : 0.2)); ctx.lineTo(-fx * 0.02, hy + 0.2); ctx.closePath(); }
    else { ctx.moveTo(-hr - 0.03, hy); ctx.lineTo(-hr - (hat === "keffiyeh" ? 0.07 : 0.02), hy + (hat === "keffiyeh" ? 0.3 : 0.2)); ctx.lineTo(hr + (hat === "keffiyeh" ? 0.07 : 0.02), hy + (hat === "keffiyeh" ? 0.3 : 0.2)); ctx.lineTo(hr + 0.03, hy); ctx.closePath(); }
    fo(c.hatDark);
  }
  if (longHair && !back) {
    ctx.beginPath();
    const len = hairStyle === "curly" ? 0.17 : 0.27;
    if (side) { ctx.moveTo(-fx * 0.02, hy - hr); ctx.quadraticCurveTo(-fx * (hr + 0.1), hy - 0.05, -fx * (hr + 0.02), hy + len); ctx.lineTo(-fx * 0.02, hy + len - 0.04); ctx.closePath(); }
    else { ctx.moveTo(-hr - 0.02, hy - 0.05); ctx.quadraticCurveTo(-hr - 0.06, hy + len * 0.6, -hr - 0.02, hy + len); ctx.lineTo(hr + 0.02, hy + len); ctx.quadraticCurveTo(hr + 0.06, hy + len * 0.6, hr + 0.02, hy - 0.05); ctx.closePath(); }
    fo(mkPpMix(hairC, hairD, 0.5));
  }
  if (!wrapped && hairStyle === "ponytail" && !back) {
    const sway = swing * 0.04;
    ctx.beginPath();
    if (side) { ctx.moveTo(-fx * hr * 0.6, hy - hr * 0.7); ctx.quadraticCurveTo(-fx * (hr + 0.14), hy - hr * 0.6 + sway, -fx * (hr + 0.1), hy + 0.12 + sway); ctx.quadraticCurveTo(-fx * (hr - 0.02), hy, -fx * hr * 0.6, hy - hr * 0.4); }
    else { ctx.moveTo(0.05, hy - hr * 0.9); ctx.quadraticCurveTo(hr + 0.12 + sway, hy - hr * 0.8, hr + 0.06 + sway, hy + 0.1); ctx.quadraticCurveTo(hr - 0.02, hy, 0.1, hy - hr * 0.5); }
    ctx.closePath(); fo(hairC);
  }
  if (!wrapped && hairStyle === "bun" && !hat) { ell(side ? -fx * 0.06 : 0, hy - hr * 1.05, 0.075, 0.065); fo(hairC); }

  // the head itself
  if (!side) for (const k of [-1, 1]) { ell(k * hr * 0.98, hy + 0.02, 0.04, 0.055); fo(k > 0 ? c.skinShadow : c.skin); }
  const [fsx, fsy] = { round: [1.07, 0.97], long: [0.92, 1.07], square: [1.05, 1] }[look.face] || [1, 1]; // (the face's shape: the character maker)
  ell(hx, hy, hr * 1.02 * fsx, hr * fsy); ctx.fillStyle = c.skinShadow; ctx.fill();
  ell(hx - hr * 0.08, hy - hr * 0.06, hr * 0.92 * fsx, hr * 0.92 * fsy); ctx.fillStyle = c.skin; ctx.fill();
  ell(hx, hy, hr * 1.02 * fsx, hr * fsy); ctx.stroke();
  if (side) { ell(-fx * hr * 0.15, hy + 0.02, 0.04, 0.055); fo(c.skinShadow); }

  // the face
  if (!back) {
    const ex = side ? fx * hr * 0.5 : hr * 0.4, eyeY = hy + hr * 0.12;
    const eye = (px) => {
      if ((Math.floor((step || 0) * 3 + x * 0.013) % 23) === 0 && walking) { ctx.beginPath(); ctx.moveTo(px - 0.018, eyeY); ctx.lineTo(px + 0.018, eyeY); ctx.strokeStyle = "#2a1712"; ctx.lineWidth = 0.014; ctx.stroke(); return; }
      ell(px, eyeY, 0.022 * kidHead, 0.03 * kidHead); ctx.fillStyle = "#2a1712"; ctx.fill();
      ell(px - 0.007, eyeY - 0.01, 0.008, 0.008); ctx.fillStyle = "#ffffff"; ctx.fill();
    };
    ctx.fillStyle = "rgba(240,100,110,0.35)";
    if (side) { ell(fx * hr * 0.55, hy + hr * 0.5, 0.035, 0.02); ctx.fill(); eye(ex); }
    else { ell(-hr * 0.58, hy + hr * 0.45, 0.04, 0.022); ctx.fill(); ell(hr * 0.58, hy + hr * 0.45, 0.04, 0.022); ctx.fill(); eye(-ex); eye(ex); }
    if (side) { ell(fx * hr * 0.98, hy + hr * 0.25, 0.025, 0.025); ctx.fillStyle = c.skin; ctx.fill(); ctx.beginPath(); ctx.arc(fx * hr * 0.98, hy + hr * 0.25, 0.025, fx > 0 ? -1.2 : Math.PI - 1.4, fx > 0 ? 1.4 : Math.PI + 1.2); ctx.lineWidth = LW * 0.8; ctx.stroke(); ctx.lineWidth = LW; }
    // mouth
    ctx.beginPath(); const mx = side ? fx * hr * 0.62 : 0, my = hy + hr * 0.6;
    ctx.arc(mx, my - 0.02, 0.03, 0.2 * Math.PI, 0.8 * Math.PI); ctx.strokeStyle = mkPpMix(c.skin, "#3a1010", 0.6); ctx.lineWidth = 0.016; ctx.stroke(); ctx.lineWidth = LW; ctx.strokeStyle = OL;
    // beard / mustache
    const beard = look.beard || "none";
    if (beard === "short" || beard === "full" || beard === "stubble") {
      ctx.beginPath();
      if (side) { ctx.moveTo(-fx * hr * 0.1, hy + hr * 0.1); ctx.quadraticCurveTo(-fx * 0.0, hy + hr * (beard === "full" ? 1.5 : 1.15), fx * hr * 0.85, hy + hr * 0.55); ctx.lineTo(fx * hr * 0.4, hy + hr * 0.45); ctx.closePath(); }
      else { ctx.moveTo(-hr * 0.95, hy + hr * 0.1); ctx.quadraticCurveTo(-hr * 0.8, hy + hr * (beard === "full" ? 1.6 : 1.2), 0, hy + hr * (beard === "full" ? 1.5 : 1.08)); ctx.quadraticCurveTo(hr * 0.8, hy + hr * (beard === "full" ? 1.6 : 1.2), hr * 0.95, hy + hr * 0.1); ctx.quadraticCurveTo(hr * 0.5, hy + hr * 0.55, 0, hy + hr * 0.5); ctx.quadraticCurveTo(-hr * 0.5, hy + hr * 0.55, -hr * 0.95, hy + hr * 0.1); }
      if (beard === "stubble") { ctx.fillStyle = mkAlpha(c.paleHair ? "#8a8a8a" : c.hairDark, 0.3); ctx.fill(); }
      else fo(hairC);
    }
    if (beard === "mustache" || beard === "short" || beard === "full") { ell(mx, my - 0.035, side ? 0.03 : 0.05, 0.016); ctx.fillStyle = hairC; ctx.fill(); }
    if (look.glasses) {
      ctx.strokeStyle = c.glassCol; ctx.lineWidth = 0.016;
      if (side) { ell(ex, eyeY, 0.04, 0.035); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ex - fx * 0.04, eyeY - 0.01); ctx.lineTo(-fx * hr * 0.1, eyeY - 0.015); ctx.stroke(); }
      else { ell(-ex, eyeY, 0.045, 0.038); ctx.stroke(); ell(ex, eyeY, 0.045, 0.038); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-ex + 0.045, eyeY); ctx.lineTo(ex - 0.045, eyeY); ctx.stroke(); }
      ctx.lineWidth = LW; ctx.strokeStyle = OL;
    }
  }

  // ---- hair on top ----
  const showHair = !wrapped && hairStyle !== "bald" && !(hat && ["beanie", "sombrero"].includes(hat) && hairStyle !== "long" && hairStyle !== "wavy" && hairStyle !== "curly");
  if (showHair) {
    ctx.beginPath();
    const top = hy - hr - (hairStyle === "curly" ? 0.04 : hairStyle === "buzz" ? 0.0 : 0.025);
    if (back) {
      // the back of the head: all hair
      const len = longHair ? (hairStyle === "curly" ? 0.18 : 0.27) : 0.05;
      ctx.moveTo(-hr - 0.02, hy + 0.02);
      ctx.bezierCurveTo(-hr - 0.04, top - 0.02, hr + 0.04, top - 0.02, hr + 0.02, hy + 0.02);
      ctx.lineTo(hr + 0.02, hy + len); ctx.quadraticCurveTo(0, hy + len + 0.04, -hr - 0.02, hy + len); ctx.closePath();
    } else if (side) {
      const len = longHair ? (hairStyle === "curly" ? 0.17 : 0.26) : 0.08;
      ctx.moveTo(fx * hr * 0.75, hy - hr * 0.35);
      ctx.quadraticCurveTo(fx * hr * 0.9, top + 0.02, 0, top);
      ctx.quadraticCurveTo(-fx * (hr + 0.05), top + 0.02, -fx * (hr + 0.03), hy + 0.0);
      ctx.lineTo(-fx * (hr + 0.02), hy + len); ctx.lineTo(-fx * hr * 0.35, hy + len * 0.7);
      ctx.lineTo(-fx * hr * 0.3, hy - hr * 0.05);
      ctx.quadraticCurveTo(fx * hr * 0.2, hy - hr * 0.55, fx * hr * 0.75, hy - hr * 0.35);
      ctx.closePath();
    } else {
      const sideDown = longHair ? hy + hr * 0.9 : hairStyle === "short" && fem ? hy + hr * 0.55 : hy - hr * 0.05;
      ctx.moveTo(-hr - 0.025, sideDown);
      ctx.bezierCurveTo(-hr - 0.05, top - 0.02, hr + 0.05, top - 0.02, hr + 0.025, sideDown);
      ctx.lineTo(hr * 0.78, sideDown - 0.01);
      ctx.quadraticCurveTo(hr * 0.85, hy - hr * 0.35, hr * 0.4, hy - hr * 0.52);
      if (hairStyle === "short" && !fem) { ctx.quadraticCurveTo(0, hy - hr * 0.5, -hr * 0.3, hy - hr * 0.35); ctx.quadraticCurveTo(-hr * 0.4, hy - hr * 0.55, -hr * 0.6, hy - hr * 0.42); }
      else if (c.bangs || (hairStyle === "short" && fem)) { ctx.quadraticCurveTo(0, hy - hr * 0.25, -hr * 0.5, hy - hr * 0.3); }
      else { ctx.quadraticCurveTo(hr * 0.1, hy - hr * 0.6, 0.0, hy - hr * 0.72); ctx.quadraticCurveTo(-hr * 0.1, hy - hr * 0.6, -hr * 0.4, hy - hr * 0.52); }
      ctx.quadraticCurveTo(-hr * 0.85, hy - hr * 0.35, -hr * 0.78, sideDown - 0.01);
      ctx.closePath();
    }
    if (hairStyle === "buzz") { ctx.globalAlpha = 0.85; ctx.fillStyle = hairC; ctx.fill(); ctx.globalAlpha = 1; ctx.save(); ctx.strokeStyle = mkAlpha(c.hairLine, 0.5); ctx.stroke(); ctx.restore(); }
    else fo(hairC);
    if (hairStyle === "curly") { // bumps
      for (let k = 0; k < 7; k++) { const a = Math.PI * (1.05 + k * 0.15); ell(hx + Math.cos(a) * hr * 0.95, hy - 0.02 + Math.sin(a) * hr * 0.98, 0.05, 0.05); fo(hairC); }
    }
    // a shiny highlight
    ctx.beginPath(); ctx.ellipse(hx - hr * 0.25, hy - hr * 0.62, hr * 0.32, hr * 0.12, -0.35, 0, TAU); ctx.fillStyle = mkAlpha(c.hairLight, 0.55); ctx.fill();
    if (look.messy) { // messy hair (Market Traders 4): tufts sticking out
      for (let k = 0; k < 7; k++) {
        const a = Math.PI * (1.05 + k * 0.15), bx = hx + Math.cos(a) * hr * 1.02, by = hy - 0.01 + Math.sin(a) * hr * 1.02;
        const ex = bx + Math.cos(a + (k % 2 ? 0.5 : -0.4)) * 0.08, ey = by + Math.sin(a + (k % 2 ? 0.5 : -0.4)) * 0.08;
        ctx.beginPath(); ctx.moveTo(bx - 0.025, by); ctx.lineTo(ex, ey); ctx.lineTo(bx + 0.025, by + 0.01); ctx.closePath(); fo(k % 3 ? hairC : c.hairDark);
      }
    }
  }
  if (!wrapped && hairStyle === "ponytail" && back) {
    const sway = swing * 0.04;
    ctx.beginPath(); ctx.moveTo(-0.04, hy - 0.06); ctx.quadraticCurveTo(-0.07 + sway, hy + 0.12, sway, hy + 0.24); ctx.quadraticCurveTo(0.07 + sway, hy + 0.12, 0.04, hy - 0.06); ctx.closePath(); fo(hairC);
    ell(0, hy - 0.06, 0.035, 0.02); fo(c.gem);
  }
  if (!wrapped && hairStyle === "braids") {
    for (const k of side ? [-fx] : back ? [-1, 1] : [-1, 1]) {
      const bx = side ? k * hr * 0.5 : k * hr * (back ? 0.55 : 1.0);
      for (let i = 0; i < 4; i++) { ell(bx, hy + 0.06 + i * 0.055, 0.03, 0.032); fo(hairC); }
      ell(bx, hy + 0.06 + 4 * 0.055 - 0.015, 0.018, 0.015); fo(c.gem);
    }
  }
  if (!wrapped && hairStyle === "bun" && !hat && back) { ell(0, hy - hr * 0.6, 0.07, 0.06); fo(hairC); }
  if (hairStyle === "bald" && !wrapped && old && !hat) { // gray hair around the ears
    ctx.beginPath();
    if (back) { ctx.moveTo(-hr, hy - 0.02); ctx.quadraticCurveTo(0, hy + hr * 0.5, hr, hy - 0.02); ctx.lineTo(hr * 0.9, hy + hr * 0.5); ctx.quadraticCurveTo(0, hy + hr * 0.95, -hr * 0.9, hy + hr * 0.5); ctx.closePath(); fo(hairC); }
    else if (side) { ell(-fx * hr * 0.55, hy + 0.0, 0.07, 0.06); fo(hairC); }
    else { ell(-hr * 0.95, hy - 0.01, 0.04, 0.06); fo(hairC); ell(hr * 0.95, hy - 0.01, 0.04, 0.06); fo(hairC); }
  }
  if (hairStyle === "bald" && !hat) { ell(hx - hr * 0.3, hy - hr * 0.6, hr * 0.2, hr * 0.1, -0.4); ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.fill(); }

  // ---- hats ----
  if (hat) {
    const H = c.hatCol, HD = c.hatDark, HL = c.hatLight;
    const dome = (bot, topY, w = 1.06) => {
      ctx.beginPath(); ctx.moveTo(-hr * w, bot); ctx.bezierCurveTo(-hr * w, topY, hr * w, topY, hr * w, bot);
      ctx.quadraticCurveTo(0, bot + (back ? -0.02 : 0.02), -hr * w, bot); ctx.closePath();
    };
    if (hat === "kippah") {
      if (back) ell(0, hy - hr * 0.55, hr * 0.5, hr * 0.32); else if (side) ell(-fx * hr * 0.25, hy - hr * 0.95, hr * 0.42, hr * 0.15, -fx * 0.3); else ell(0, hy - hr * 0.97, hr * 0.48, hr * 0.15);
      fo(H); ctx.save(); ctx.clip(); ctx.strokeStyle = c.hatTrim; ctx.lineWidth = 0.012; ctx.stroke(); ctx.restore(); ctx.stroke();
    } else if (hat === "cap" || hat === "flatcap" || hat === "beanie" || hat === "bandana") {
      const bot = hy - hr * (hat === "beanie" ? 0.3 : 0.38), topY = hy - hr * (hat === "beanie" ? 1.6 : hat === "flatcap" ? 1.3 : 1.45);
      dome(bot, topY); fo(H);
      ctx.save(); ctx.clip(); ctx.fillStyle = mkAlpha(HD, 0.8); ctx.fillRect(hr * 0.35, topY, hr, hr * 2); ctx.restore(); dome(bot, topY); ctx.stroke();
      if (hat === "beanie") { mkRoundRect(ctx, -hr * 1.08, bot - 0.035, hr * 2.16, 0.06, 0.025); fo(HL); ell(0, topY + 0.035, 0.04, 0.035); fo(c.hatTrim === "#2b3a67" ? HL : c.hatTrim); }
      if (hat === "cap") {
        if (side) { ctx.beginPath(); ctx.moveTo(fx * hr * 0.6, bot); ctx.quadraticCurveTo(fx * (hr + 0.12), bot - 0.01, fx * (hr + 0.13), bot + 0.025); ctx.lineTo(fx * hr * 0.6, bot + 0.025); ctx.closePath(); fo(HD); }
        else if (!back) { ctx.beginPath(); ctx.ellipse(0, bot + 0.005, hr * 0.85, 0.05, 0, 0, Math.PI); ctx.closePath(); fo(HD); }
        ell(0, topY + 0.012, 0.015, 0.01); ctx.fillStyle = HD; ctx.fill();
      }
      if (hat === "flatcap" && !back) { ctx.beginPath(); if (side) ctx.ellipse(fx * hr * 0.9, bot + 0.005, hr * 0.35, 0.025, 0, 0, TAU); else ctx.ellipse(0, bot + 0.008, hr * 0.7, 0.03, 0, 0, Math.PI); fo(HD); }
      if (hat === "bandana") { const kx = back ? 0 : side ? -fx * hr * 0.9 : hr * 0.95; ell(kx, bot + 0.0, 0.03, 0.025); fo(HD); ctx.beginPath(); ctx.moveTo(kx, bot); ctx.lineTo(kx + (side ? -fx : 1) * 0.07, bot + 0.05); ctx.lineTo(kx + (side ? -fx : 1) * 0.03, bot + 0.07); ctx.closePath(); fo(HD); }
    } else if (hat === "fedora" || hat === "straw" || hat === "sunhat" || hat === "sombrero") {
      const R = { fedora: 1.45, straw: 1.65, sunhat: 1.9, sombrero: 2.35 }[hat], by = hy - hr * 0.55;
      const brimCol = hat === "fedora" ? H : mkPpMix(H, HD, 0.2);
      if (!back) { ctx.save(); ell(hx, hy, hr * 1.02, hr); ctx.clip(); ell(0, by + 0.04, hr * 1.2, 0.05); ctx.fillStyle = "rgba(60,20,20,0.22)"; ctx.fill(); ctx.restore(); }
      ell(0, by, hr * R, hr * R * 0.3); fo(brimCol);
      ell(0, by - 0.01, hr * R * 0.78, hr * R * 0.22); ctx.fillStyle = mkAlpha(HL, 0.35); ctx.fill();
      const ch = hat === "sombrero" ? 1.0 : hat === "fedora" ? 0.75 : 0.62, cw = hat === "sombrero" ? 0.62 : 0.78;
      ctx.beginPath(); ctx.moveTo(-hr * cw, by); ctx.bezierCurveTo(-hr * cw, by - hr * ch * 1.3, hr * cw, by - hr * ch * 1.3, hr * cw, by);
      ctx.quadraticCurveTo(0, by + 0.025, -hr * cw, by); ctx.closePath(); fo(H);
      ctx.save(); ctx.clip(); ctx.fillStyle = mkAlpha(HD, 0.7); ctx.fillRect(hr * 0.25, by - hr * 1.5, hr, hr * 1.6);
      ctx.fillStyle = hat === "fedora" ? "#1d1a18" : hat === "sunhat" ? c.gem : "#c0392b"; ctx.fillRect(-hr, by - 0.035, hr * 2, 0.03); ctx.restore();
    } else if (hat === "tichel" || hat === "keffiyeh") {
      const k = hat === "keffiyeh";
      ctx.beginPath();
      if (back) { ctx.moveTo(-hr - 0.03, hy + 0.08); ctx.bezierCurveTo(-hr - 0.05, hy - hr * 1.45, hr + 0.05, hy - hr * 1.45, hr + 0.03, hy + 0.08); ctx.lineTo(hr * (k ? 1.4 : 1.1), hy + (k ? 0.3 : 0.18)); ctx.lineTo(-hr * (k ? 1.4 : 1.1), hy + (k ? 0.3 : 0.18)); ctx.closePath(); }
      else if (side) { ctx.moveTo(fx * hr * 0.6, hy - hr * 0.78); ctx.quadraticCurveTo(fx * hr * 0.2, hy - hr * 1.45, -fx * hr * 0.55, hy - hr * 1.15); ctx.quadraticCurveTo(-fx * (hr + 0.08), hy - hr * 0.6, -fx * (hr + (k ? 0.1 : 0.05)), hy + (k ? 0.3 : 0.18)); ctx.lineTo(fx * hr * 0.05, hy + (k ? 0.3 : 0.14)); ctx.quadraticCurveTo(fx * hr * 0.05, hy + hr * 0.1, fx * hr * 0.2, hy - hr * 0.35); ctx.quadraticCurveTo(fx * hr * 0.35, hy - hr * 0.7, fx * hr * 0.6, hy - hr * 0.78); ctx.closePath(); }
      else { ctx.moveTo(-hr - 0.03, hy + (k ? 0.28 : 0.12)); ctx.bezierCurveTo(-hr - 0.06, hy - hr * 1.5, hr + 0.06, hy - hr * 1.5, hr + 0.03, hy + (k ? 0.28 : 0.12)); ctx.lineTo(hr * 0.78, hy + (k ? 0.2 : 0.08)); ctx.quadraticCurveTo(hr * 0.85, hy - hr * 0.55, 0, hy - hr * 0.6); ctx.quadraticCurveTo(-hr * 0.85, hy - hr * 0.55, -hr * 0.78, hy + (k ? 0.2 : 0.08)); ctx.closePath(); }
      fo(H);
      ctx.save(); ctx.clip();
      if (k) { ctx.strokeStyle = mkAlpha(c.kefPat, 0.45); ctx.lineWidth = 0.012; for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(i * 0.04, hy - 0.3); ctx.lineTo(i * 0.04 + 0.4, hy + 0.3); ctx.moveTo(i * 0.04, hy - 0.3); ctx.lineTo(i * 0.04 - 0.4, hy + 0.3); ctx.stroke(); } }
      else { ctx.fillStyle = mkAlpha(HL, 0.8); for (let i = 0; i < 12; i++) { ell(-0.2 + (i % 4) * 0.13 + (Math.floor(i / 4) % 2) * 0.06, hy - 0.22 + Math.floor(i / 4) * 0.1, 0.018, 0.018); ctx.fill(); } }
      ctx.fillStyle = mkAlpha(HD, 0.6); ctx.fillRect(hr * 0.35, hy - 0.4, 0.3, 0.8);
      ctx.restore();
      if (k) { ctx.beginPath(); if (back) ctx.ellipse(0, hy - hr * 0.6, hr * 1.02, hr * 0.28, 0, 0, TAU); else ctx.ellipse(0, hy - hr * 0.72, hr * 1.0, hr * 0.22, 0, Math.PI * 1.0, Math.PI * 2); ctx.strokeStyle = "#111111"; ctx.lineWidth = 0.035; ctx.stroke(); ctx.strokeStyle = OL; ctx.lineWidth = LW; }
      else if (!side) { ell(back ? 0 : hr * 0.1, hy - hr * 1.1 + (back ? hr * 0.3 : 0), hr * 0.45, hr * 0.28); fo(H); }
    }
  }
  ctx.restore();
}
