// market-scenes.js — MARKET TRADERS: the pictures behind the faces (Daniel 2026-12-22: "all of the visuals need to be WAY
// better"). Three things, all drawn by code:
//   mkDrawBackdrop(ctx, W, H, opts)  what you see behind a trader: their stall, shop or workshop WITH THEIR REAL THINGS on the
//                                    shelves, the forest, the Dead Sea, an alley… (soft, so the face in front pops)
//   mkDrawCounter(ctx, W, H, opts)   the counter or table in front of them (the bottom 24% of the picture)
//   mkDrawStallFront(ctx, W, H, layout, opts)  MY stall seen by a customer, to arrange my tables, shelves and crates
// The face moves every frame but the room behind it doesn't, so a backdrop is drawn once and kept as a picture.
// Loads after market-draw.js and market-art.js (uses mkRand, mkEllipse, mkRoundRect, mkDrawArt).

// ---------- Colors ----------

// "#rrggbb" or "rgb(r,g,b)" → [r, g, b]
function mkScRgb(c) {
  const s = String(c || "#888888");
  let m = /^#?([0-9a-f]{6})$/i.exec(s);
  if (m) { const n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(s);
  if (m) return [parseInt(m[1] + m[1], 16), parseInt(m[2] + m[2], 16), parseInt(m[3] + m[3], 16)];
  m = /rgba?\(([^)]+)\)/.exec(s);
  if (m) { const p = m[1].split(",").map(Number); return [p[0] || 0, p[1] || 0, p[2] || 0]; }
  return [136, 136, 136];
}
// Two colors mixed: t = 0 → a, t = 1 → b.
function mkScMix(a, b, t) {
  const p = mkScRgb(a), q = mkScRgb(b);
  return `rgb(${Math.round(p[0] + (q[0] - p[0]) * t)},${Math.round(p[1] + (q[1] - p[1]) * t)},${Math.round(p[2] + (q[2] - p[2]) * t)})`;
}
// Lighter (k > 0) or darker (k < 0).
function mkScLit(c, k) { return k >= 0 ? mkScMix(c, "#ffffff", k) : mkScMix(c, "#000000", -k); }
function mkScA(c, a) { const p = mkScRgb(c); return `rgba(${p[0]},${p[1]},${p[2]},${a})`; }
// A gradient from a list of colors (evenly spaced) or [stop, color] pairs.
function mkScLin(g, x0, y0, x1, y1, stops) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  stops.forEach((s, i) => (Array.isArray(s) ? gr.addColorStop(s[0], s[1]) : gr.addColorStop(i / Math.max(1, stops.length - 1), s)));
  return gr;
}
function mkScRad(g, x, y, r0, r1, stops) {
  const gr = g.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.1, r1));
  stops.forEach((s, i) => (Array.isArray(s) ? gr.addColorStop(s[0], s[1]) : gr.addColorStop(i / Math.max(1, stops.length - 1), s)));
  return gr;
}
function mkScCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h));
  return c;
}
// Can this browser blur a drawing? (older iPhones can't: then the soft look comes from drawing small and stretching)
const mkScBlurOK = (function () { try { return typeof document.createElement("canvas").getContext("2d").filter === "string"; } catch (e) { return false; } })();

// The color words of the items files, as paint.
const MK_SC_NAMED = { red: "#c8372d", orange: "#e8812a", yellow: "#efc12e", green: "#5e9a3a", blue: "#2f6fb3", purple: "#7a4aa0",
  pink: "#e57aa5", brown: "#8a5a35", black: "#2f2a26", white: "#f2efe8", gray: "#9a9894", silver: "#c4c8cc", gold: "#d4a531", multi: "#d0684a" };
function mkScItemColor(it, i = 0) {
  const c = it && it.art && it.art.c;
  if (Array.isArray(c) && typeof c[i] === "string" && /^#/.test(c[i])) return c[i];
  return MK_SC_NAMED[it && it.color] || "#b08a5a";
}

// Wood: [base, dark, light]
const MK_SC_WOODS = {
  pine: ["#d9a86c", "#a8743f", "#f0cb98"], oak: ["#a8743f", "#74481f", "#cf9e66"], walnut: ["#6e4529", "#45291a", "#93633f"],
  cedar: ["#b8693f", "#84442a", "#d98e5f"], olive: ["#c9a877", "#8d6a42", "#e6cfa4"], white: ["#ebe5d8", "#bdb3a0", "#fbf8f1"],
  blue: ["#3f6fb0", "#284c80", "#6f99d0"], green: ["#4f7f5f", "#325a40", "#78a686"], dark: ["#4f3828", "#2e1f15", "#735339"],
  gray: ["#a7a29a", "#77736c", "#c9c5be"], teal: ["#2f8f8a", "#1e605c", "#5fbab4"],
};

// Each country's look: walls, wood, accents, sky, the haze that softens the back.
const MK_SC_LAND = {
  il: { wall: "stone", stone: ["#ead8b1", "#dfc595", "#e9cdb0", "#e3d2b4"], mortar: "#b9a17b", wood: "oak", shelf: "olive",
    accent: "#2f6fa3", accent2: "#3d7a4f", door: "#2f6fa3", haze: "#f5e6c6", ground: "#cdb48a", sky: ["#9fcfee", "#fbeed6"] },
  mx: { wall: "plaster", plaster: ["#e04f8a", "#f2b632", "#2f63b5", "#2fa37a", "#e8743b", "#8e4fb5"], wood: "blue", shelf: "blue",
    accent: "#e0457b", accent2: "#f2b632", door: "#2fa37a", haze: "#ffe5c9", ground: "#c98d64", sky: ["#86cdf4", "#ffe2b8"] },
  us: { wall: "brick", brick: "#9a4b37", mortar: "#cbbcaa", wood: "dark", shelf: "walnut", accent: "#c63a2e", accent2: "#3f6b4b",
    door: "#3f6b4b", haze: "#e4e6e6", ground: "#8c8780", sky: ["#b7c8d6", "#e9edf0"] },
  de: { wall: "altbau", plaster: ["#d8cfbf", "#cdbd9f", "#bfc8c9", "#d9c2a8"], brick: "#b98a5c", mortar: "#d8cbb4", wood: "white",
    shelf: "white", accent: "#2f5b4f", accent2: "#d4a72c", door: "#2f5b4f", haze: "#e7eaea", ground: "#9a9590", sky: ["#c0d1de", "#eef0ef"] },
};

// ---------- Item pictures (drawn once per size, then copied) ----------

const mkScSprites = new Map();
function mkScSprite(item, px) {
  px = Math.max(16, Math.min(320, Math.ceil(px / 16) * 16));
  const key = (item.id || item.emoji || "?") + "@" + px;
  let c = mkScSprites.get(key);
  if (c) return c;
  c = mkScCanvas(px, px);
  const g = c.getContext("2d");
  let ok = false;
  if (item._draw) { mkScFiller(g, px, item); ok = true; }
  else if (item.art && typeof mkDrawArt === "function") { try { ok = mkDrawArt(g, px / 2, px / 2, px * 0.96, item.art, item.id); } catch (e) { ok = false; } }
  if (!ok && !item.emoji) { mkScFiller(g, px, { _draw: mkScRgb(mkScItemColor(item))[0] % 2 ? "jar" : "box", c: mkScItemColor(item) }); ok = true; }
  if (!ok) {
    g.fillStyle = "rgba(50,30,15,0.22)"; mkEllipse(g, px / 2, px * 0.86, px * 0.3, px * 0.07); g.fill();
    const emoji = item.emoji;
    const many = [...emoji].filter((ch) => /\p{Extended_Pictographic}/u.test(ch)).length;
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#000000"; // (an emoji takes the fill's see-through-ness)
    g.font = `${Math.round(px * (many > 1 ? 0.44 : 0.72))}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;
    g.fillText(emoji, px / 2, px * 0.52);
  }
  if (mkScSprites.size > 600) mkScSprites.clear();
  mkScSprites.set(key, c);
  return c;
}
// Draw an item centered at (x, y) in a size box. o.res = how sharp (the soft far layer is drawn at half size).
function mkScItem(g, item, x, y, size, o, tilt = 0) {
  if (!item || size < 2) return;
  const pic = mkScSprite(item, size * ((o && o.res) || 1));
  if (tilt) { g.save(); g.translate(x, y); g.rotate(tilt); g.drawImage(pic, -size / 2, -size / 2, size, size); g.restore(); }
  else g.drawImage(pic, x - size / 2, y - size / 2, size, size);
}
// When a trader has nothing to show: plain painted boxes and jars.
const MK_SC_FILLER = [{ id: "_box1", _draw: "box", c: "#c99a5c" }, { id: "_jar1", _draw: "jar", c: "#d9a441" }, { id: "_box2", _draw: "box", c: "#7aa0b8" },
  { id: "_jar2", _draw: "jar", c: "#a8463a" }, { id: "_jar3", _draw: "jar", c: "#6f9a4a" }];
function mkScFiller(g, px, item) {
  const s = px;
  g.fillStyle = "rgba(40,25,10,0.22)"; mkEllipse(g, s / 2, s * 0.86, s * 0.3, s * 0.06); g.fill();
  if (item._draw === "box") {
    g.fillStyle = mkScLin(g, 0, s * 0.35, 0, s * 0.86, [mkScLit(item.c, 0.15), mkScLit(item.c, -0.15)]);
    mkRoundRect(g, s * 0.22, s * 0.36, s * 0.56, s * 0.5, s * 0.04); g.fill();
    g.fillStyle = mkScLit(item.c, 0.3); g.fillRect(s * 0.22, s * 0.36, s * 0.56, s * 0.08);
    g.fillStyle = "rgba(255,255,255,0.5)"; g.fillRect(s * 0.44, s * 0.36, s * 0.12, s * 0.5);
  } else {
    g.fillStyle = mkScLin(g, s * 0.25, 0, s * 0.75, 0, [mkScLit(item.c, -0.2), mkScLit(item.c, 0.25), mkScLit(item.c, -0.25)]);
    mkRoundRect(g, s * 0.27, s * 0.34, s * 0.46, s * 0.52, s * 0.1); g.fill();
    g.fillStyle = "#8a6a45"; mkRoundRect(g, s * 0.29, s * 0.26, s * 0.42, s * 0.1, s * 0.03); g.fill();
    g.fillStyle = "#f4ead2"; g.fillRect(s * 0.32, s * 0.5, s * 0.36, s * 0.18);
    g.fillStyle = "rgba(255,255,255,0.4)"; g.fillRect(s * 0.33, s * 0.38, s * 0.05, s * 0.4);
  }
}
// Hands out the trader's items one after another (shuffled the same way each time).
function mkScCycle(items, rand) {
  const list = (items && items.length ? items : MK_SC_FILLER).slice();
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  let i = 0;
  return () => list[i++ % list.length];
}
// Things that come in heaps (fruit, stones, coins…) vs things you show one or two of.
function mkScHeapy(it) {
  if (!it || it._draw) return false;
  if (!it.art) return true;
  return ["produce", "pile", "bread", "dessert", "stone", "shell", "crystal", "fossil", "coin", "dairy", "fish", "meat", "wood", "petstuff", "beauty"].includes(it.art.art);
}

// ---------- Walls ----------

// Jerusalem stone: big chiseled blocks, cream, gold and a little pink.
function mkScStone(g, x, y, w, h, o, tones, mortar, bhU = 7) {
  const u = o.u, rand = o.rand, bh = bhU * u, gp = 0.32 * u;
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = mortar; g.fillRect(x, y, w, h);
  for (let yy = y - rand() * bh; yy < y + h; yy += bh) {
    let xx = x - rand() * 12 * u;
    while (xx < x + w) {
      const bw = (bhU * 1.4 + rand() * bhU * 1.4) * u;
      const base = mkScLit(tones[Math.floor(rand() * tones.length)], (rand() - 0.5) * 0.12);
      mkRoundRect(g, xx + gp, yy + gp, bw - 2 * gp, bh - 2 * gp, 0.9 * u);
      g.fillStyle = mkScLin(g, xx, yy, xx + bw * 0.35, yy + bh, [mkScLit(base, 0.12), base, mkScLit(base, -0.12)]);
      g.fill();
      g.strokeStyle = mkScA(mkScLit(base, -0.4), 0.13); g.lineWidth = Math.max(0.6, 0.16 * u);
      for (let k = 0; k < 6; k++) {
        const px = xx + 3 * gp + rand() * (bw - 7 * gp), py = yy + 3 * gp + rand() * (bh - 7 * gp);
        g.beginPath(); g.moveTo(px, py); g.lineTo(px + 0.8 * u, py + 0.5 * u); g.stroke();
      }
      g.fillStyle = "rgba(255,255,255,0.2)"; g.fillRect(xx + 2 * gp, yy + gp, bw - 4 * gp, 0.32 * u);
      g.fillStyle = "rgba(60,40,20,0.1)"; g.fillRect(xx + 2 * gp, yy + bh - gp - 0.45 * u, bw - 4 * gp, 0.45 * u);
      if (rand() < 0.35) { g.fillStyle = mkScA(mkScLit(base, -0.35), 0.09); mkEllipse(g, xx + rand() * bw, yy + rand() * bh, (1 + rand() * 3) * u, (0.6 + rand()) * u); g.fill(); }
      xx += bw;
    }
  }
  g.restore();
}
function mkScBrick(g, x, y, w, h, o, base, mortar) {
  const u = o.u, rand = o.rand, bh = 3.2 * u, bw = 7.6 * u, gp = 0.28 * u;
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = mortar; g.fillRect(x, y, w, h);
  let row = 0;
  for (let yy = y; yy < y + h; yy += bh, row++) {
    for (let xx = x - (row % 2 ? bw / 2 : 0); xx < x + w; xx += bw) {
      const c = mkScLit(base, (rand() - 0.5) * 0.22);
      g.fillStyle = mkScLin(g, 0, yy, 0, yy + bh, [mkScLit(c, 0.08), c, mkScLit(c, -0.12)]);
      g.fillRect(xx + gp, yy + gp, bw - 2 * gp, bh - 2 * gp);
      if (rand() < 0.2) { g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(xx + gp + rand() * bw * 0.6, yy + gp, bw * 0.3, bh - 2 * gp); }
    }
  }
  g.restore();
}
function mkScPlaster(g, x, y, w, h, o, color) {
  const u = o.u, rand = o.rand;
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = mkScLin(g, 0, y, 0, y + h, [mkScLit(color, 0.1), color, mkScLit(color, -0.12)]); g.fillRect(x, y, w, h);
  for (let i = 0; i < (w * h) / (60 * u * u); i++) {
    const light = rand() < 0.5;
    g.fillStyle = mkScA(light ? "#ffffff" : mkScLit(color, -0.5), light ? 0.04 + rand() * 0.04 : 0.025 + rand() * 0.025);
    mkEllipse(g, x + rand() * w, y + rand() * h, (2 + rand() * 6) * u, (1 + rand() * 3) * u, rand() * 3); g.fill();
  }
  g.strokeStyle = mkScA(mkScLit(color, -0.4), 0.25); g.lineWidth = Math.max(0.5, 0.15 * u);
  for (let i = 0; i < 3; i++) {
    let px = x + rand() * w, py = y + rand() * h; g.beginPath(); g.moveTo(px, py);
    for (let k = 0; k < 5; k++) { px += (rand() - 0.5) * 4 * u; py += rand() * 3 * u; g.lineTo(px, py); }
    g.stroke();
  }
  g.restore();
}
function mkScPlanks(g, x, y, w, h, o, wood, pwU = 6) {
  const u = o.u, rand = o.rand, pw = pwU * u;
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  for (let xx = x; xx < x + w; xx += pw) {
    const c = mkScLit(wood[0], (rand() - 0.5) * 0.16);
    g.fillStyle = mkScLin(g, xx, 0, xx + pw, 0, [mkScLit(c, -0.08), mkScLit(c, 0.06), mkScLit(c, -0.1)]);
    g.fillRect(xx, y, pw, h);
    g.strokeStyle = mkScA(wood[1], 0.3); g.lineWidth = Math.max(0.5, 0.14 * u);
    for (let k = 0; k < 3; k++) {
      const gx = xx + pw * (0.2 + rand() * 0.6); g.beginPath(); g.moveTo(gx, y);
      for (let yy = y; yy <= y + h; yy += 6 * u) g.lineTo(gx + (rand() - 0.5) * 0.6 * u, yy);
      g.stroke();
    }
    if (rand() < 0.3) { g.fillStyle = mkScA(wood[1], 0.5); mkEllipse(g, xx + pw * (0.3 + rand() * 0.4), y + rand() * h, 0.6 * u, 0.9 * u); g.fill(); }
    g.fillStyle = mkScA(wood[1], 0.75); g.fillRect(xx, y, Math.max(1, 0.28 * u), h);
  }
  g.restore();
}
function mkScTiles(g, x, y, w, h, o, colors, tU = 6) {
  const u = o.u, t = tU * u;
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = "#e9e3d6"; g.fillRect(x, y, w, h);
  let row = 0;
  for (let yy = y; yy < y + h; yy += t, row++) {
    let col = 0;
    for (let xx = x; xx < x + w; xx += t, col++) {
      g.fillStyle = mkScLin(g, xx, yy, xx + t, yy + t, ["#fbf8f0", "#e7e0d0"]);
      g.fillRect(xx + 0.2 * u, yy + 0.2 * u, t - 0.4 * u, t - 0.4 * u);
      const c = colors[(row + col) % colors.length];
      // a little talavera flower in each tile
      g.fillStyle = c; mkEllipse(g, xx + t / 2, yy + t / 2, t * 0.2, t * 0.2); g.fill();
      for (let k = 0; k < 4; k++) {
        const a = k * Math.PI / 2 + Math.PI / 4;
        mkEllipse(g, xx + t / 2 + Math.cos(a) * t * 0.3, yy + t / 2 + Math.sin(a) * t * 0.3, t * 0.09, t * 0.09); g.fill();
      }
      g.fillStyle = colors[(row + col + 1) % colors.length]; mkEllipse(g, xx + t / 2, yy + t / 2, t * 0.08, t * 0.08); g.fill();
    }
  }
  g.restore();
}
// Graffiti on a Berlin wall: fat round letters and tags.
function mkScGraffiti(g, x, y, w, h, o) {
  const u = o.u, rand = o.rand, cols = ["#e94b6a", "#3fb4d8", "#f4c542", "#6ccf6c", "#9b5de5"];
  for (let i = 0; i < Math.max(2, Math.round(w / (30 * u))); i++) {
    const cx = x + rand() * w, cy = y + rand() * h, c = cols[Math.floor(rand() * cols.length)];
    const n = 3 + Math.floor(rand() * 3), lw = 3.2 * u;
    g.lineWidth = lw * 1.5; g.strokeStyle = "rgba(30,30,40,0.6)"; g.lineJoin = "round"; g.lineCap = "round";
    const pts = [];
    for (let k = 0; k < n; k++) pts.push([cx + k * 4.5 * u, cy + (rand() - 0.5) * 3 * u]);
    const path = () => { g.beginPath(); pts.forEach((p, k) => { if (!k) g.moveTo(p[0], p[1]); else g.quadraticCurveTo(p[0] - 2 * u, p[1] - 4 * u, p[0], p[1]); }); };
    path(); g.stroke(); g.lineWidth = lw; g.strokeStyle = c; path(); g.stroke();
    g.lineWidth = lw * 0.25; g.strokeStyle = "rgba(255,255,255,0.6)"; path(); g.stroke();
  }
}
function mkScWall(g, x, y, w, h, o, kind) {
  const L = o.land;
  kind = kind || L.wall;
  if (kind === "stone") mkScStone(g, x, y, w, h, o, L.stone || MK_SC_LAND.il.stone, L.mortar || MK_SC_LAND.il.mortar);
  else if (kind === "brick") mkScBrick(g, x, y, w, h, o, L.brick || "#9a4b37", L.mortar || "#cbbcaa");
  else if (kind === "plaster") {
    const cols = L.plaster, n = Math.max(1, Math.round(w / (40 * o.u)));
    for (let i = 0; i < n; i++) mkScPlaster(g, x + (w * i) / n, y, w / n + 1, h, o, cols[(i + Math.floor(o.rand() * 3)) % cols.length]);
  } else { // altbau: plaster with patches where the bricks show, and graffiti low on the wall
    mkScPlaster(g, x, y, w, h, o, L.plaster[Math.floor(o.rand() * L.plaster.length)]);
    for (let i = 0; i < 2; i++) {
      const px = x + o.rand() * w * 0.8, py = y + o.rand() * h * 0.6, pw = (8 + o.rand() * 10) * o.u, ph = (5 + o.rand() * 5) * o.u;
      g.save(); mkEllipse(g, px, py, pw, ph, o.rand()); g.clip(); mkScBrick(g, px - pw, py - ph, pw * 2, ph * 2, o, L.brick, L.mortar); g.restore();
    }
    mkScGraffiti(g, x, y + h * 0.55, w, h * 0.35, o);
  }
}

// ---------- Furniture and goods ----------

// A shelf board: items standing on it at y = ys (the board's top).
function mkScShelfRow(g, x0, x1, ys, next, size, o, wood, opts = {}) {
  const u = o.u, rand = o.rand, th = Math.max(1.1 * u, size * 0.14);
  const gap = size * (opts.gap || 1.05), n = Math.max(1, Math.floor((x1 - x0) / gap));
  const start = x0 + ((x1 - x0) - n * gap) / 2 + gap / 2;
  // a soft shadow on the wall behind the row
  g.fillStyle = mkScLin(g, 0, ys - size, 0, ys, ["rgba(40,25,10,0)", "rgba(40,25,10,0.18)"]); g.fillRect(x0, ys - size, x1 - x0, size);
  for (let i = 0; i < n; i++) {
    const it = next(), s = size * (0.88 + rand() * 0.18);
    if (opts.skip && opts.skip(start + i * gap)) continue;
    mkScItem(g, it, start + i * gap + (rand() - 0.5) * gap * 0.12, ys - s * 0.43, s, o);
  }
  mkScBoard(g, x0, ys - th * 0.15, x1 - x0, th, wood, o);
}
// A plank seen from the front: a light top edge, the grain, a shadow under it.
function mkScBoard(g, x, y, w, h, wood, o) {
  const u = o.u, rand = o.rand;
  g.fillStyle = mkScLin(g, 0, y, 0, y + h, [[0, wood[2]], [0.22, wood[0]], [1, wood[1]]]); g.fillRect(x, y, w, h);
  g.strokeStyle = mkScA(wood[1], 0.35); g.lineWidth = Math.max(0.5, h * 0.07);
  for (let k = 0; k < 2; k++) {
    const yy = y + h * (0.4 + rand() * 0.45); g.beginPath(); g.moveTo(x, yy);
    for (let xx = x; xx <= x + w; xx += 8 * u) g.lineTo(xx, yy + (rand() - 0.5) * h * 0.2);
    g.stroke();
  }
  g.fillStyle = mkScLin(g, 0, y + h, 0, y + h + 2.2 * u, ["rgba(30,15,5,0.38)", "rgba(30,15,5,0)"]); g.fillRect(x, y + h, w, 2.2 * u);
}
// A heap of one item (fruit in a crate, stones in a tray…), sitting on y.
function mkScHeap(g, item, cx, y, w, o) {
  const rand = o.rand;
  if (mkScHeapy(item)) {
    const s = w * 0.36;
    const spots = [[0, -1.05], [-0.18, -0.62], [0.18, -0.6], [-0.34, -0.22], [0, -0.2], [0.34, -0.24]];
    for (const [dx, dy] of spots) mkScItem(g, item, cx + dx * w + (rand() - 0.5) * s * 0.15, y + dy * s, s * (0.92 + rand() * 0.16), o, (rand() - 0.5) * 0.5);
  } else {
    const s = w * 0.55;
    mkScItem(g, item, cx - w * 0.17, y - s * 0.42, s * 0.92, o, -0.08);
    mkScItem(g, item, cx + w * 0.17, y - s * 0.38, s, o, 0.06);
  }
}
// A wooden crate with a heap of goods in it. (x, yb) = its bottom-left.
function mkScCrate(g, x, yb, w, h, wood, item, o) {
  const u = o.u, rand = o.rand, top = yb - h;
  g.fillStyle = mkScLit(wood[1], -0.35); g.fillRect(x + w * 0.04, top - h * 0.1, w * 0.92, h * 0.3);
  mkScHeap(g, item, x + w / 2, top + h * 0.22, w * 0.86, o);
  const slats = 3, sh = h / slats;
  for (let i = 0; i < slats; i++) {
    const c = mkScLit(wood[0], (rand() - 0.5) * 0.12);
    g.fillStyle = mkScLin(g, 0, top + i * sh, 0, top + (i + 1) * sh, [mkScLit(c, 0.14), c, mkScLit(c, -0.16)]);
    g.fillRect(x, top + i * sh + sh * 0.06, w, sh * 0.82);
    g.strokeStyle = mkScA(wood[1], 0.35); g.lineWidth = Math.max(0.5, 0.12 * u);
    g.beginPath(); g.moveTo(x, top + i * sh + sh * 0.45); g.lineTo(x + w, top + i * sh + sh * (0.4 + rand() * 0.15)); g.stroke();
  }
  g.fillStyle = mkScLin(g, x, 0, x + w * 0.1, 0, [wood[1], mkScLit(wood[0], -0.05)]); g.fillRect(x, top, w * 0.09, h);
  g.fillStyle = mkScLin(g, x + w * 0.91, 0, x + w, 0, [mkScLit(wood[0], -0.05), wood[1]]); g.fillRect(x + w * 0.91, top, w * 0.09, h);
  g.fillStyle = "rgba(40,30,20,0.55)";
  for (const nx of [x + w * 0.045, x + w * 0.955]) for (let i = 0; i < slats; i++) { mkEllipse(g, nx, top + i * sh + sh * 0.45, 0.32 * u, 0.32 * u); g.fill(); }
  // a faded stencil mark
  if (rand() < 0.6) { g.strokeStyle = "rgba(60,30,20,0.25)"; g.lineWidth = Math.max(0.6, 0.35 * u); mkEllipse(g, x + w * 0.5, top + sh * 1.45, sh * 0.32, sh * 0.32); g.stroke(); }
  g.fillStyle = "rgba(20,10,5,0.25)"; mkEllipse(g, x + w / 2, yb + 0.3 * u, w * 0.52, 1.1 * u); g.fill();
}
// A burlap sack, rim rolled down, full of the item.
function mkScSack(g, cx, yb, w, h, item, o) {
  const u = o.u, rand = o.rand, top = yb - h, c = mkScItemColor(item);
  g.fillStyle = "rgba(20,10,5,0.28)"; mkEllipse(g, cx, yb, w * 0.55, 1.4 * u); g.fill();
  g.beginPath();
  g.moveTo(cx - w * 0.42, top + h * 0.2);
  g.bezierCurveTo(cx - w * 0.56, top + h * 0.5, cx - w * 0.56, yb - h * 0.05, cx - w * 0.4, yb);
  g.lineTo(cx + w * 0.4, yb);
  g.bezierCurveTo(cx + w * 0.56, yb - h * 0.05, cx + w * 0.56, top + h * 0.5, cx + w * 0.42, top + h * 0.2);
  g.closePath();
  g.fillStyle = mkScLin(g, cx - w * 0.5, 0, cx + w * 0.5, 0, ["#9f7c4c", "#cfae79", "#b8945f", "#876538"]); g.fill();
  g.save(); g.clip(); g.strokeStyle = "rgba(90,60,30,0.18)"; g.lineWidth = Math.max(0.5, 0.12 * u);
  for (let yy = top; yy < yb; yy += 0.9 * u) { g.beginPath(); g.moveTo(cx - w, yy); g.lineTo(cx + w, yy); g.stroke(); }
  g.fillStyle = mkScLin(g, 0, top, 0, yb, ["rgba(0,0,0,0)", "rgba(40,20,5,0.25)"]); g.fillRect(cx - w, top, w * 2, h);
  g.restore();
  // the heap inside
  g.fillStyle = mkScLin(g, 0, top - h * 0.12, 0, top + h * 0.2, [mkScLit(c, 0.2), c, mkScLit(c, -0.25)]);
  g.beginPath(); g.moveTo(cx - w * 0.44, top + h * 0.2); g.quadraticCurveTo(cx, top - h * 0.32, cx + w * 0.44, top + h * 0.2); g.closePath(); g.fill();
  g.fillStyle = mkScA(mkScLit(c, -0.4), 0.35);
  for (let i = 0; i < 26; i++) { mkEllipse(g, cx + (rand() - 0.5) * w * 0.7, top + h * (0.15 - rand() * 0.22), 0.25 * u, 0.25 * u); g.fill(); }
  // the rolled rim
  g.fillStyle = mkScLin(g, 0, top + h * 0.12, 0, top + h * 0.3, ["#d9bb88", "#a7834f"]);
  g.beginPath(); mkEllipse(g, cx, top + h * 0.21, w * 0.45, h * 0.08); g.fill();
  g.strokeStyle = "rgba(90,60,30,0.4)"; g.lineWidth = Math.max(0.5, 0.15 * u); g.stroke();
  mkScItem(g, item, cx + w * 0.05, top - h * 0.06, Math.min(w * 0.5, h * 0.55), o, 0.1);
}
// A round wicker basket with a heap inside.
function mkScBasket(g, cx, yb, w, h, item, o) {
  const u = o.u, top = yb - h;
  g.fillStyle = "rgba(20,10,5,0.28)"; mkEllipse(g, cx, yb, w * 0.52, 1.3 * u); g.fill();
  g.fillStyle = "#6e4b25"; mkEllipse(g, cx, top, w * 0.5, h * 0.16); g.fill();
  mkScHeap(g, item, cx, top + h * 0.1, w * 0.82, o);
  g.beginPath(); g.moveTo(cx - w * 0.5, top); g.lineTo(cx + w * 0.5, top); g.lineTo(cx + w * 0.4, yb); g.lineTo(cx - w * 0.4, yb); g.closePath();
  g.fillStyle = mkScLin(g, cx - w / 2, 0, cx + w / 2, 0, ["#8d6534", "#d0a564", "#b88a4b", "#7c5628"]); g.fill();
  g.save(); g.clip();
  g.strokeStyle = "rgba(80,50,20,0.45)"; g.lineWidth = Math.max(0.6, 0.22 * u);
  for (let yy = top + h * 0.15; yy < yb; yy += h * 0.17) { g.beginPath(); g.moveTo(cx - w, yy); g.quadraticCurveTo(cx, yy + h * 0.08, cx + w, yy); g.stroke(); }
  for (let xx = cx - w * 0.5; xx < cx + w * 0.5; xx += w * 0.09) { g.beginPath(); g.moveTo(xx, top); g.lineTo(cx + (xx - cx) * 0.8, yb); g.stroke(); }
  g.restore();
  g.strokeStyle = "#a77c43"; g.lineWidth = Math.max(1, h * 0.09); mkEllipse(g, cx, top, w * 0.5, h * 0.12); g.stroke();
}
// Something hanging on a string from y0.
function mkScHang(g, x, y0, len, item, size, o) {
  const u = o.u;
  g.strokeStyle = "rgba(60,40,25,0.75)"; g.lineWidth = Math.max(0.7, 0.22 * u);
  g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + len + size * 0.08); g.stroke();
  mkScItem(g, item, x, y0 + len + size * 0.42, size, o, (o.rand() - 0.5) * 0.2);
}

// ---------- Lights ----------

// A bare bulb on a cord (the shuk's lights). Its glow is added in the light pass.
function mkScBulb(g, x, y0, y1, r, o, warm = "#ffd27a") {
  g.strokeStyle = "#2a2420"; g.lineWidth = Math.max(0.8, r * 0.16);
  g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke();
  g.fillStyle = "#3a3330"; g.fillRect(x - r * 0.38, y1 - r * 0.15, r * 0.76, r * 0.7);
  g.fillStyle = mkScRad(g, x, y1 + r, 0, r * 3.2, ["rgba(255,225,160,0.55)", "rgba(255,200,120,0)"]); mkEllipse(g, x, y1 + r, r * 3.2, r * 3.2); g.fill();
  g.fillStyle = mkScRad(g, x - r * 0.2, y1 + r * 0.8, 0, r, ["#fffdf0", warm, mkScLit(warm, -0.15)]); mkEllipse(g, x, y1 + r * 1.05, r * 0.78, r * 0.95); g.fill();
  o.lights.push({ x, y: y1 + r, r: r * 18, a: 1 });
}
// A brass lantern with colored glass (the Old City / the shuk).
function mkScLantern(g, x, y0, y1, r, o, glass = "#e0a040") {
  g.strokeStyle = "#3a2a1a"; g.lineWidth = Math.max(0.8, r * 0.1);
  g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke();
  const brass = mkScLin(g, x - r, 0, x + r, 0, ["#7a5520", "#e2b65a", "#9a6d28"]);
  g.fillStyle = brass; g.beginPath(); g.moveTo(x, y1); g.lineTo(x + r * 0.7, y1 + r * 0.7); g.lineTo(x - r * 0.7, y1 + r * 0.7); g.closePath(); g.fill();
  g.fillStyle = mkScRad(g, x, y1 + r * 1.5, 0, r, ["#fff6d0", glass, mkScLit(glass, -0.3)]);
  g.beginPath(); g.moveTo(x - r * 0.62, y1 + r * 0.7); g.lineTo(x + r * 0.62, y1 + r * 0.7); g.lineTo(x + r * 0.75, y1 + r * 1.6); g.lineTo(x + r * 0.45, y1 + r * 2.4);
  g.lineTo(x - r * 0.45, y1 + r * 2.4); g.lineTo(x - r * 0.75, y1 + r * 1.6); g.closePath(); g.fill();
  g.strokeStyle = "#8a6528"; g.lineWidth = Math.max(0.6, r * 0.09);
  g.stroke(); g.beginPath(); g.moveTo(x, y1 + r * 0.7); g.lineTo(x, y1 + r * 2.4); g.moveTo(x - r * 0.75, y1 + r * 1.6); g.lineTo(x + r * 0.75, y1 + r * 1.6); g.stroke();
  g.fillStyle = brass; g.fillRect(x - r * 0.5, y1 + r * 2.4, r, r * 0.3);
  g.beginPath(); g.moveTo(x - r * 0.3, y1 + r * 2.7); g.lineTo(x + r * 0.3, y1 + r * 2.7); g.lineTo(x, y1 + r * 3.2); g.closePath(); g.fill();
  o.lights.push({ x, y: y1 + r * 1.6, r: r * 14, a: 1 });
}
// A pendant lamp with a shade (shops, workshops).
function mkScPendant(g, x, y0, y1, r, color, o) {
  g.strokeStyle = "#2a2420"; g.lineWidth = Math.max(0.8, r * 0.08);
  g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke();
  g.fillStyle = mkScRad(g, x, y1 + r * 0.9, 0, r * 2.6, ["rgba(255,225,160,0.45)", "rgba(255,200,120,0)"]); mkEllipse(g, x, y1 + r * 1.2, r * 2.6, r * 2); g.fill();
  g.fillStyle = mkScLin(g, x - r, 0, x + r, 0, [mkScLit(color, -0.25), mkScLit(color, 0.2), mkScLit(color, -0.3)]);
  g.beginPath(); g.moveTo(x - r * 0.25, y1); g.lineTo(x + r * 0.25, y1); g.quadraticCurveTo(x + r * 0.4, y1 + r * 0.5, x + r, y1 + r * 0.85);
  g.lineTo(x - r, y1 + r * 0.85); g.quadraticCurveTo(x - r * 0.4, y1 + r * 0.5, x - r * 0.25, y1); g.closePath(); g.fill();
  g.fillStyle = "#fff6d8"; mkEllipse(g, x, y1 + r * 0.85, r * 0.92, r * 0.16); g.fill();
  g.fillStyle = mkScRad(g, x, y1 + r * 0.9, 0, r * 0.4, ["#ffffff", "#ffe6a8"]); mkEllipse(g, x, y1 + r * 0.92, r * 0.36, r * 0.16); g.fill();
  o.lights.push({ x, y: y1 + r * 1.2, r: r * 9, a: 1 });
}
// A string of little bulbs sagging between two points.
function mkScBulbString(g, x0, x1, y, sag, n, o, colors) {
  const u = o.u;
  g.strokeStyle = "rgba(40,30,25,0.8)"; g.lineWidth = Math.max(0.6, 0.18 * u);
  g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + sag * 2, x1, y); g.stroke();
  for (let i = 1; i < n; i++) {
    const t = i / n, xx = x0 + (x1 - x0) * t, yy = y + 2 * sag * 2 * t * (1 - t) * 0.5 * 2;
    const c = colors ? colors[i % colors.length] : "#ffd98a";
    g.fillStyle = mkScRad(g, xx, yy + 0.9 * u, 0, 2.4 * u, [mkScA(c, 0.5), mkScA(c, 0)]); mkEllipse(g, xx, yy + 0.9 * u, 2.4 * u, 2.4 * u); g.fill();
    g.fillStyle = mkScRad(g, xx, yy + 0.8 * u, 0, 0.8 * u, ["#fffdf0", c]); mkEllipse(g, xx, yy + 0.9 * u, 0.55 * u, 0.75 * u); g.fill();
    o.lights.push({ x: xx, y: yy + u, r: 7 * u, a: 0.5 });
  }
}
// Papel picado: strings of cut paper flags (Mexico).
function mkScPapel(g, x0, x1, y, sag, o) {
  const u = o.u, rand = o.rand, cols = ["#e94f8a", "#f39a2b", "#f4d03f", "#3fbf7f", "#3f8fe0", "#9b59b6"];
  g.strokeStyle = "rgba(60,50,40,0.6)"; g.lineWidth = Math.max(0.5, 0.15 * u);
  g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + sag * 2, x1, y); g.stroke();
  const fw = 5.4 * u, n = Math.floor((x1 - x0) / (fw * 1.1));
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, xx = x0 + (x1 - x0) * t, yy = y + 2 * sag * t * (1 - t) * 2;
    const c = cols[i % cols.length];
    g.save(); g.translate(xx, yy); g.rotate((rand() - 0.5) * 0.15 + (t - 0.5) * 0.3);
    g.fillStyle = mkScLin(g, 0, 0, 0, fw * 1.2, [mkScLit(c, 0.15), c]);
    g.beginPath(); g.moveTo(-fw / 2, 0); g.lineTo(fw / 2, 0); g.lineTo(fw / 2, fw * 1.05);
    for (let k = 4; k >= 0; k--) g.lineTo(-fw / 2 + (fw * k) / 4 + (k % 2 ? 0 : 0), fw * (k % 2 ? 1.2 : 1.05));
    g.closePath(); g.fill();
    g.fillStyle = "rgba(255,255,255,0.45)";
    mkEllipse(g, 0, fw * 0.5, fw * 0.16, fw * 0.16); g.fill();
    for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; mkEllipse(g, Math.cos(a) * fw * 0.27, fw * 0.5 + Math.sin(a) * fw * 0.27, fw * 0.06, fw * 0.06); g.fill(); }
    g.restore();
  }
}

// ---------- Plants, windows, people far away ----------

function mkScPlant(g, cx, yb, s, kind, o, pot = "terracotta") {
  const u = o.u, rand = o.rand;
  g.fillStyle = "rgba(20,10,5,0.25)"; mkEllipse(g, cx, yb, s * 0.32, s * 0.05); g.fill();
  const pc = { terracotta: "#c4683f", white: "#f1efe9", blue: "#2f6fa3", tin: "#b9bdbf", green: "#4f8a5a" }[pot] || pot;
  const pw = s * 0.42, ph = s * 0.36;
  if (pot === "tin") { // an old olive-oil tin, Jerusalem style
    g.fillStyle = mkScLin(g, cx - pw / 2, 0, cx + pw / 2, 0, ["#8d9396", "#dfe3e4", "#9ba1a4"]); g.fillRect(cx - pw / 2, yb - ph, pw, ph);
    g.fillStyle = "#c33d2f"; g.fillRect(cx - pw / 2, yb - ph * 0.7, pw, ph * 0.38);
    g.fillStyle = "#f2c94c"; mkEllipse(g, cx, yb - ph * 0.51, pw * 0.14, ph * 0.12); g.fill();
  } else {
    g.fillStyle = mkScLin(g, cx - pw / 2, 0, cx + pw / 2, 0, [mkScLit(pc, -0.2), mkScLit(pc, 0.15), mkScLit(pc, -0.25)]);
    g.beginPath(); g.moveTo(cx - pw / 2, yb - ph); g.lineTo(cx + pw / 2, yb - ph); g.lineTo(cx + pw * 0.38, yb); g.lineTo(cx - pw * 0.38, yb); g.closePath(); g.fill();
    g.fillStyle = mkScLit(pc, -0.08); g.fillRect(cx - pw * 0.55, yb - ph, pw * 1.1, ph * 0.2);
  }
  const top = yb - ph;
  if (kind === "succulent") {
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI / 2 + (i - 4) * 0.33, l = s * (0.22 + rand() * 0.08);
      g.fillStyle = mkScLin(g, cx, top, cx + Math.cos(a) * l, top + Math.sin(a) * l, ["#5f8f6a", "#a8cbb0"]);
      g.save(); g.translate(cx, top); g.rotate(a); mkEllipse(g, l * 0.5, 0, l * 0.5, s * 0.06); g.fill(); g.restore();
    }
  } else if (kind === "palm" || kind === "fern") {
    g.strokeStyle = "#3f7a3a"; g.lineWidth = Math.max(1, s * 0.03);
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.38, l = s * (0.45 + rand() * 0.2);
      g.beginPath(); g.moveTo(cx, top); g.quadraticCurveTo(cx + Math.cos(a) * l * 0.6, top + Math.sin(a) * l * 0.9, cx + Math.cos(a) * l, top + Math.sin(a) * l * 0.55); g.stroke();
      g.fillStyle = i % 2 ? "#4f8f45" : "#6aa955";
      for (let k = 1; k < 6; k++) { const t = k / 6; mkEllipse(g, cx + Math.cos(a) * l * t, top + Math.sin(a) * l * (0.9 * t - 0.3 * t * t), s * 0.05, s * 0.018, a + 0.8); g.fill(); }
    }
  } else { // geranium / leafy bush with flowers
    const fl = kind === "geranium" ? "#e0344a" : kind === "lavender" ? "#9b7fd0" : kind === "white" ? "#f6f1f3" : null;
    for (let i = 0; i < 14; i++) {
      const lx = cx + (rand() - 0.5) * s * 0.55, ly = top - rand() * s * 0.35;
      g.fillStyle = mkScRad(g, lx - s * 0.02, ly - s * 0.02, 0, s * 0.1, ["#7fb35a", "#3e7a35"]); mkEllipse(g, lx, ly, s * 0.09, s * 0.075); g.fill();
    }
    if (fl) for (let i = 0; i < 6; i++) {
      const fx = cx + (rand() - 0.5) * s * 0.5, fy = top - s * (0.15 + rand() * 0.3);
      for (let k = 0; k < 5; k++) { g.fillStyle = k % 2 ? fl : mkScLit(fl, 0.15); mkEllipse(g, fx + Math.cos(k * 1.26) * s * 0.03, fy + Math.sin(k * 1.26) * s * 0.03, s * 0.03, s * 0.03); g.fill(); }
    }
  }
}
// A window with a view. style: arch (Jerusalem, Berlin) | square | shop (big glass)
function mkScWindow(g, x, y, w, h, o, style = "square", frame = "#f2ece0", shutters = null) {
  const u = o.u, n = o.night;
  g.save();
  const path = () => {
    g.beginPath();
    if (style === "arch") { g.moveTo(x, y + h); g.lineTo(x, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w, y + h); g.closePath(); }
    else g.rect(x, y, w, h);
  };
  // the deep frame shadow
  path(); g.fillStyle = mkScLit(frame, -0.35); g.fill();
  const ix = x + w * 0.08, iy = y + h * 0.06, iw = w * 0.84, ih = h * 0.88;
  g.beginPath();
  if (style === "arch") { g.moveTo(ix, iy + ih); g.lineTo(ix, iy + iw / 2); g.arc(ix + iw / 2, iy + iw / 2, iw / 2, Math.PI, 0); g.lineTo(ix + iw, iy + ih); g.closePath(); }
  else g.rect(ix, iy, iw, ih);
  g.clip();
  const sky = o.land.sky;
  g.fillStyle = mkScLin(g, 0, iy, 0, iy + ih, [mkScMix(sky[0], "#16204a", n * 0.9), mkScMix(sky[1], "#3a3f6a", n * 0.85)]); g.fillRect(ix, iy, iw, ih);
  // houses across the street, soft
  const rand = o.rand;
  for (let k = 0; k < 4; k++) {
    const hx = ix + (k / 4) * iw - rand() * 3 * u, hw = iw / 3, hh = ih * (0.35 + rand() * 0.3);
    const hc = o.country === "mx" ? o.land.plaster[k % o.land.plaster.length] : o.country === "us" ? "#a0584a" : o.country === "de" ? "#d6cdbb" : "#e5d3b0";
    g.fillStyle = mkScMix(mkScLit(hc, 0.25), "#2a2c48", n * 0.7); g.fillRect(hx, iy + ih - hh, hw, hh);
    g.fillStyle = n > 0.4 ? "rgba(255,210,130,0.85)" : "rgba(80,90,110,0.35)";
    for (let wy = iy + ih - hh + 2 * u; wy < iy + ih - 2 * u; wy += 4 * u) for (let wx = hx + 1.5 * u; wx < hx + hw - 2 * u; wx += 4 * u) if (rand() < 0.7) g.fillRect(wx, wy, 1.4 * u, 2 * u);
  }
  g.fillStyle = mkScLin(g, ix, iy, ix + iw, iy + ih, ["rgba(255,255,255,0.35)", "rgba(255,255,255,0)", "rgba(255,255,255,0.12)"]); g.fillRect(ix, iy, iw, ih);
  g.restore();
  // mullions
  g.strokeStyle = frame; g.lineWidth = Math.max(1, w * 0.04);
  g.beginPath(); g.moveTo(x + w / 2, y + (style === "arch" ? w * 0.08 : h * 0.06)); g.lineTo(x + w / 2, y + h * 0.94);
  if (style !== "shop") { g.moveTo(x + w * 0.08, y + h * 0.55); g.lineTo(x + w * 0.92, y + h * 0.55); }
  g.stroke();
  // frame
  g.lineWidth = Math.max(1.5, w * 0.08); path(); g.strokeStyle = frame; g.stroke();
  g.lineWidth = Math.max(0.6, w * 0.015); g.strokeStyle = "rgba(0,0,0,0.25)"; path(); g.stroke();
  // sill
  g.fillStyle = mkScLin(g, 0, y + h, 0, y + h + 1.6 * u, [mkScLit(frame, 0.1), mkScLit(frame, -0.3)]); g.fillRect(x - w * 0.08, y + h - 0.2 * u, w * 1.16, 1.6 * u);
  if (shutters) for (const side of [-1, 1]) {
    const sx = side < 0 ? x - w * 0.48 : x + w * 1.02, sw = w * 0.46;
    g.fillStyle = mkScLin(g, sx, 0, sx + sw, 0, [mkScLit(shutters, -0.15), mkScLit(shutters, 0.1)]); g.fillRect(sx, y + (style === "arch" ? w * 0.3 : 0), sw, h - (style === "arch" ? w * 0.3 : 0));
    g.strokeStyle = mkScA(mkScLit(shutters, -0.45), 0.6); g.lineWidth = Math.max(0.5, 0.18 * u);
    for (let yy = y + (style === "arch" ? w * 0.34 : h * 0.05); yy < y + h; yy += 1.3 * u) { g.beginPath(); g.moveTo(sx + sw * 0.1, yy); g.lineTo(sx + sw * 0.9, yy); g.stroke(); }
  }
  if (n > 0.3) o.lights.push({ x: x + w / 2, y: y + h / 2, r: w * 0.6, a: 0.25, cool: true });
}
// A shopper far away, soft (just a shape: head, shoulders, a bag).
function mkScShopper(g, cx, yb, h, o) {
  const rand = o.rand, c = ["#c0504d", "#4f81bd", "#9bbb59", "#8064a2", "#f79646", "#2c3e50", "#d9c3a5", "#5b8c85"][Math.floor(rand() * 8)];
  const skin = ["#f1c9a5", "#d9a27c", "#a8714c", "#6d4630"][Math.floor(rand() * 4)];
  g.fillStyle = mkScLin(g, 0, yb - h * 0.75, 0, yb, [mkScLit(c, 0.1), mkScLit(c, -0.25)]);
  mkRoundRect(g, cx - h * 0.17, yb - h * 0.74, h * 0.34, h * 0.74, h * 0.12); g.fill();
  g.fillStyle = skin; mkEllipse(g, cx, yb - h * 0.84, h * 0.11, h * 0.12); g.fill();
  g.fillStyle = ["#2b211b", "#5b3b22", "#9b9a98", "#d8b468"][Math.floor(rand() * 4)];
  g.beginPath(); g.arc(cx, yb - h * 0.86, h * 0.115, Math.PI, 0); g.fill();
  if (rand() < 0.5) { g.fillStyle = ["#e8d9b8", "#c94f4f", "#7fb069"][Math.floor(rand() * 3)]; mkRoundRect(g, cx + h * 0.14, yb - h * 0.42, h * 0.16, h * 0.2, h * 0.03); g.fill(); }
}

// ---------- The awning (stripes, folds and scallops, seen from the front) ----------

function mkScAwning(g, W, c1, c2, o, depthU = 12, under = false) {
  const u = o.u, y1 = depthU * u, n = Math.max(5, Math.round(W / (11 * u))), sw = W / n, sc = 2.6 * u;
  g.fillStyle = mkScLin(g, 0, y1, 0, y1 + 15 * u, ["rgba(40,22,10,0.36)", "rgba(40,22,10,0)"]); g.fillRect(0, y1, W, 15 * u);
  for (let i = 0; i < n; i++) {
    const col = under ? mkScLit(i % 2 ? c2 : c1, -0.18) : i % 2 ? c2 : c1, x = i * sw;
    g.fillStyle = mkScLin(g, x, 0, x + sw, 0, [[0, mkScLit(col, -0.17)], [0.35, mkScLit(col, 0.07)], [0.6, mkScLit(col, 0.03)], [1, mkScLit(col, -0.2)]]);
    g.beginPath(); g.moveTo(x - 0.5, 0); g.lineTo(x + sw + 0.5, 0); g.lineTo(x + sw + 0.5, y1);
    g.quadraticCurveTo(x + sw / 2, y1 + sc * 2, x - 0.5, y1); g.closePath(); g.fill();
    g.strokeStyle = "rgba(60,30,10,0.22)"; g.lineWidth = Math.max(0.6, 0.25 * u);
    g.beginPath(); g.moveTo(x + sw + 0.5, y1); g.quadraticCurveTo(x + sw / 2, y1 + sc * 2, x - 0.5, y1); g.stroke();
  }
  g.fillStyle = mkScLin(g, 0, 0, 0, y1 * 0.85, [under ? "rgba(20,10,5,0.5)" : "rgba(30,15,5,0.32)", "rgba(30,15,5,0)"]); g.fillRect(0, 0, W, y1);
  g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(0, y1 - 2.6 * u, W, 0.35 * u);
  g.strokeStyle = "rgba(255,255,255,0.5)"; g.setLineDash([0.9 * u, 0.7 * u]); g.lineWidth = Math.max(0.6, 0.2 * u);
  g.beginPath(); g.moveTo(0, y1 - 1.5 * u); g.lineTo(W, y1 - 1.5 * u); g.stroke(); g.setLineDash([]);
  // a little light catching the folds
  g.fillStyle = "rgba(255,250,235,0.12)"; g.fillRect(0, y1 - 2.2 * u, W, 0.5 * u);
}
// A wooden post at the side of the stall.
function mkScPost(g, x, y0, y1, w, wood) {
  g.fillStyle = mkScLin(g, x - w / 2, 0, x + w / 2, 0, [wood[1], wood[2], wood[0], wood[1]]); g.fillRect(x - w / 2, y0, w, y1 - y0);
}

// ---------- Outdoors: sky, hills, trees ----------

function mkScSky(g, W, top, bottom, o, day, night) {
  const n = o.night;
  day = day || o.land.sky;
  night = night || ["#0d1430", "#3b3f6e"];
  g.fillStyle = mkScLin(g, 0, top, 0, bottom, [mkScMix(day[0], night[0], n), mkScMix(day[1], night[1], n)]); g.fillRect(0, top, W, bottom - top);
  const u = o.u, rand = mkRand(o.seed + "stars");
  if (n > 0.35) {
    for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,240,${(n - 0.3) * (0.4 + rand() * 0.6)})`; mkEllipse(g, rand() * W, top + rand() * (bottom - top) * 0.8, 0.2 * u + rand() * 0.25 * u, 0.2 * u + rand() * 0.25 * u); g.fill(); }
    const mx = W * 0.82, my = top + (bottom - top) * 0.25;
    g.fillStyle = mkScRad(g, mx, my, 0, 10 * u, [`rgba(255,250,225,${0.35 * n})`, "rgba(255,250,225,0)"]); mkEllipse(g, mx, my, 10 * u, 10 * u); g.fill();
    g.fillStyle = `rgba(255,250,228,${n})`; mkEllipse(g, mx, my, 3 * u, 3 * u); g.fill();
    g.fillStyle = mkScMix(night[0], "#3a4070", 0.3); mkEllipse(g, mx + 1.2 * u, my - 0.6 * u, 2.6 * u, 2.6 * u); g.fill();
  } else {
    // the sun's glow and a few soft clouds
    const sx = W * 0.16, sy = top + (bottom - top) * 0.2;
    g.fillStyle = mkScRad(g, sx, sy, 0, 30 * u, [`rgba(255,248,220,${0.7 * (1 - n)})`, "rgba(255,240,200,0)"]); g.fillRect(0, top, W, bottom - top);
    for (let i = 0; i < 4; i++) {
      const cx = rand() * W, cy = top + (bottom - top) * (0.15 + rand() * 0.35), cw = (10 + rand() * 14) * u;
      g.fillStyle = `rgba(255,255,255,${0.35 * (1 - n)})`;
      for (let k = 0; k < 5; k++) { mkEllipse(g, cx + (k - 2) * cw * 0.25, cy - (k % 2) * cw * 0.08, cw * 0.28, cw * 0.14); g.fill(); }
    }
  }
}
// A line of hills from y (its middle), filled down to `bottom`.
function mkScRidge(g, W, y, amp, bumps, color, bottom, o, terraces = false) {
  const rand = o.rand, u = o.u, pts = [];
  const ph = rand() * 6, ph2 = rand() * 6;
  for (let i = 0; i <= 40; i++) {
    const x = (W * i) / 40;
    pts.push([x, y - amp * (0.55 * Math.sin((i / 40) * Math.PI * bumps + ph) + 0.3 * Math.sin((i / 40) * Math.PI * bumps * 2.7 + ph2) + 0.15 * (rand() - 0.5))]);
  }
  g.beginPath(); g.moveTo(0, bottom); pts.forEach((p) => g.lineTo(p[0], p[1])); g.lineTo(W, bottom); g.closePath();
  g.fillStyle = mkScLin(g, 0, y - amp, 0, bottom, [mkScLit(color, 0.08), color, mkScLit(color, -0.08)]); g.fill();
  if (terraces) {
    g.save(); g.clip(); g.strokeStyle = mkScA(mkScLit(color, 0.25), 0.5); g.lineWidth = Math.max(0.6, 0.3 * u);
    for (let k = 1; k < 7; k++) {
      g.beginPath(); pts.forEach((p, i) => { const yy = p[1] + k * 2.6 * u + Math.sin(i * 0.7 + k) * 0.4 * u; if (!i) g.moveTo(p[0], yy); else g.lineTo(p[0], yy); }); g.stroke();
    }
    g.restore();
  }
  return pts;
}
// A clump of leaves/needles: a dark ball with a lit top-left.
function mkScClump(g, x, y, rx, ry, dark, light) {
  g.fillStyle = dark; mkEllipse(g, x, y, rx, ry); g.fill();
  g.fillStyle = mkScRad(g, x - rx * 0.35, y - ry * 0.45, 0, rx * 1.1, [light, mkScA(light, 0)]); mkEllipse(g, x - rx * 0.08, y - ry * 0.12, rx * 0.88, ry * 0.8); g.fill();
}
// A big mass of branches and needles (the near trees' crowns at the top of the picture).
function mkScCanopy(g, x, y, w, h, leaf, o, fir) {
  const u = o.u, rand = o.rand;
  // dark branches inside
  g.strokeStyle = "#3a2a1c"; g.lineCap = "round";
  for (let i = 0; i < 4; i++) {
    g.lineWidth = (1.4 - i * 0.2) * u; const bx = x + rand() * w, by = y + h * 0.4;
    g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + (rand() - 0.5) * w * 0.2, by + h * 0.15, bx + (rand() - 0.5) * w * 0.3, by + h * 0.35); g.stroke();
  }
  // clumps: back (dark) to front (lit)
  for (let layer = 0; layer < 3; layer++) {
    const dark = mkScMix(leaf[0], "#101a10", 0.25 - layer * 0.12), light = mkScMix(leaf[1], "#fff6c0", layer * 0.08);
    for (let i = 0; i < 9; i++) {
      const t = rand(), cx = x + t * w, cy = y + h * (0.2 + rand() * 0.55) * (0.6 + 0.4 * Math.sin(t * Math.PI));
      const rx = (5 + rand() * 5) * u * (1 - layer * 0.18), ry = rx * (0.55 + rand() * 0.2);
      mkScClump(g, cx, cy, rx, ry, dark, light);
      // a few needle strokes on the lit side
      g.strokeStyle = mkScA(fir ? "#5f8a6a" : "#a8c070", 0.55); g.lineWidth = Math.max(0.5, 0.2 * u);
      for (let k = 0; k < 6; k++) {
        const a = Math.PI * (1.1 + rand() * 0.8), ex = cx + Math.cos(a) * rx * 0.7 * rand(), ey = cy + Math.sin(a) * ry * 0.6 * rand();
        g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + 0.9 * u, ey - 0.5 * u); g.stroke();
      }
    }
  }
}
// A tree standing at (x, yb), h tall. style: aleppo (Jerusalem pine) | fir | pine | round (oak/carob) | olive | palm | birch
function mkScTree(g, x, yb, h, style, o, haze = 0) {
  const rand = o.rand;
  const fade = (c) => (haze ? mkScMix(c, o.hazeColor || "#c9d6d0", haze) : c);
  const trunk = fade(style === "birch" ? "#e8e4dc" : style === "pine" ? "#9a5a36" : "#6a4a32");
  if (style === "fir") {
    g.fillStyle = trunk; g.fillRect(x - h * 0.025, yb - h * 0.2, h * 0.05, h * 0.2);
    for (let i = 0; i < 6; i++) {
      const t = i / 6, w = h * (0.32 - t * 0.24), yy = yb - h * (0.12 + t * 0.78);
      g.fillStyle = fade(i % 2 ? "#2d4f3a" : "#355b43");
      g.beginPath(); g.moveTo(x, yy - h * 0.22); g.lineTo(x + w, yy); g.quadraticCurveTo(x, yy + h * 0.05, x - w, yy); g.closePath(); g.fill();
      g.fillStyle = fade("#4f7b5a"); g.beginPath(); g.moveTo(x, yy - h * 0.22); g.lineTo(x - w * 0.6, yy - h * 0.03); g.lineTo(x - w * 0.1, yy - h * 0.06); g.closePath(); g.fill();
    }
    return;
  }
  if (style === "palm") {
    // a ringed, leaning trunk
    const tx = x + h * 0.05, ty = yb - h * 0.9;
    const TP = (t) => [x + (tx - x) * t + Math.sin(t * Math.PI) * h * 0.08, yb + (ty - yb) * t];
    g.beginPath();
    for (let i = 0; i <= 12; i++) { const [px, py] = TP(i / 12), r = h * (0.034 - (i / 12) * 0.012); if (!i) g.moveTo(px - r, py); else g.lineTo(px - r, py); }
    for (let i = 12; i >= 0; i--) { const [px, py] = TP(i / 12), r = h * (0.034 - (i / 12) * 0.012); g.lineTo(px + r, py); }
    g.closePath(); g.fillStyle = mkScLin(g, x - h * 0.04, 0, x + h * 0.1, 0, [fade("#6a4e34"), fade("#a88a62"), fade("#7a5a3e")]); g.fill();
    g.strokeStyle = fade("#5a4028"); g.lineWidth = Math.max(0.5, h * 0.004);
    for (let i = 1; i < 26; i++) { const [px, py] = TP(i / 26), r = h * (0.034 - (i / 26) * 0.012); g.beginPath(); g.moveTo(px - r, py); g.quadraticCurveTo(px, py + r * 0.35, px + r, py); g.stroke(); }
    // fronds: a curved rib with leaflets hanging from it
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI + (i / 8) * Math.PI + (rand() - 0.5) * 0.2, l = h * (0.32 + rand() * 0.1), side = Math.cos(a);
      const ex = tx + side * l, ey = ty + Math.abs(side) * l * 0.45 - Math.sin(-a) * l * 0.25, mx = tx + side * l * 0.5, my = ty - l * 0.22 * (1 - Math.abs(side) * 0.3);
      const dark = fade(i % 2 ? "#2f7a34" : "#3f8f3a"), light = fade("#7fc060");
      for (let k = 2; k <= 14; k++) {
        const t = k / 14, px = (1 - t) * (1 - t) * tx + 2 * (1 - t) * t * mx + t * t * ex, py = (1 - t) * (1 - t) * ty + 2 * (1 - t) * t * my + t * t * ey;
        const ll = h * 0.1 * (1 - t * 0.6);
        g.strokeStyle = k % 3 ? dark : light; g.lineWidth = Math.max(0.6, h * 0.012);
        g.beginPath(); g.moveTo(px, py); g.lineTo(px + ll * 0.4 * side, py + ll); g.moveTo(px, py); g.lineTo(px - ll * 0.3 * side, py + ll * 0.8); g.stroke();
      }
      g.strokeStyle = fade("#5a7a3a"); g.lineWidth = Math.max(0.6, h * 0.008);
      g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(mx, my, ex, ey); g.stroke();
    }
    g.fillStyle = fade("#c07a2a"); for (let k = 0; k < 7; k++) { mkEllipse(g, tx + (k - 3) * h * 0.012, ty + h * (0.02 + (k % 2) * 0.012), h * 0.01, h * 0.012); g.fill(); }
    return;
  }
  // trunk + branches
  const lean = (rand() - 0.5) * h * 0.12;
  g.strokeStyle = trunk; g.lineCap = "round";
  g.lineWidth = h * (style === "pine" ? 0.045 : style === "birch" ? 0.04 : 0.06);
  g.beginPath(); g.moveTo(x, yb); g.quadraticCurveTo(x + lean * 0.5, yb - h * 0.4, x + lean, yb - h * (style === "pine" ? 0.8 : 0.55)); g.stroke();
  if (style === "birch") { g.fillStyle = fade("#2a2a2a"); for (let i = 0; i < 6; i++) g.fillRect(x - h * 0.02, yb - h * (0.1 + i * 0.1), h * 0.025, h * 0.008); }
  g.lineWidth = h * 0.025;
  for (let i = 0; i < 3; i++) { const by = yb - h * (0.4 + i * 0.12); g.beginPath(); g.moveTo(x + lean * 0.6, by); g.lineTo(x + lean + (i % 2 ? 1 : -1) * h * 0.18, by - h * 0.12); g.stroke(); }
  const pal = { aleppo: ["#3f5a32", "#7f9a55"], pine: ["#2f4f2c", "#5f8a45"], round: ["#3f6a32", "#8ab05a"], olive: ["#6b7d58", "#b9c49a"], birch: ["#5f8a3c", "#b9d46a"] }[style] || ["#3f6a32", "#8ab05a"];
  const dark = fade(pal[0]), light = fade(pal[1]);
  if (style === "aleppo" || style === "pine") {
    const tiers = style === "pine" ? [0.72, 0.84, 0.95] : [0.5, 0.66, 0.8, 0.92];
    g.lineWidth = h * 0.018;
    tiers.forEach((t, i) => {
      const n = 2 + (i < 2 ? 1 : 0), spread = h * (0.34 - i * 0.05);
      for (let k = 0; k < n; k++) {
        const cx = x + lean * t + (k - (n - 1) / 2) * spread * 0.8 + (rand() - 0.5) * h * 0.08, cy = yb - h * t + (rand() - 0.5) * h * 0.04;
        g.beginPath(); g.moveTo(x + lean * t * 0.8, yb - h * (t - 0.08)); g.lineTo(cx, cy + h * 0.02); g.stroke();
        mkScClump(g, cx, cy, h * (0.11 + rand() * 0.05), h * (0.045 + rand() * 0.02), dark, light);
      }
    });
  } else {
    const top = yb - h * 0.62;
    for (let i = 0; i < 9; i++) {
      const a = rand() * Math.PI * 2, d = rand() * h * 0.18;
      mkScClump(g, x + lean + Math.cos(a) * d * 1.4, top + Math.sin(a) * d * 0.8, h * (0.12 + rand() * 0.08), h * (0.1 + rand() * 0.06), dark, light);
    }
    if (style === "olive") { g.fillStyle = fade("#3c3a2c"); for (let i = 0; i < 12; i++) { mkEllipse(g, x + lean + (rand() - 0.5) * h * 0.5, top + (rand() - 0.5) * h * 0.3, h * 0.008, h * 0.008); g.fill(); } }
  }
}
// Grass tufts and little flowers along the ground.
function mkScMeadow(g, x0, x1, y0, y1, o, flowers) {
  const u = o.u, rand = o.rand;
  for (let i = 0; i < ((x1 - x0) * (y1 - y0)) / (6 * u * u); i++) {
    const x = x0 + rand() * (x1 - x0), y = y0 + rand() * (y1 - y0), l = (1.2 + rand() * 1.8) * u * (0.5 + (y - y0) / (y1 - y0 + 1));
    g.strokeStyle = rand() < 0.5 ? "#6f8f3f" : "#9aae5a"; g.lineWidth = Math.max(0.5, 0.25 * u);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rand() - 0.5) * l, y - l); g.stroke();
    if (flowers && rand() < 0.12) {
      const fc = flowers[Math.floor(rand() * flowers.length)], fr = (0.45 + rand() * 0.4) * u * (0.5 + (y - y0) / (y1 - y0 + 1));
      for (let k = 0; k < 5; k++) { g.fillStyle = fc; mkEllipse(g, x + Math.cos(k * 1.26) * fr, y - l + Math.sin(k * 1.26) * fr, fr * 0.75, fr * 0.75); g.fill(); }
      g.fillStyle = "#2a1a1a"; mkEllipse(g, x, y - l, fr * 0.45, fr * 0.45); g.fill();
    }
  }
}
// A pile of logs, ends towards us (rings and bark).
function mkScLogPile(g, x, yb, w, o, wood = MK_SC_WOODS.pine) {
  const rand = o.rand, r = w / 9;
  g.fillStyle = "rgba(20,10,5,0.3)"; mkEllipse(g, x + w / 2, yb, w * 0.55, r * 0.5); g.fill();
  let row = 0;
  for (let n = 4; n >= 1; n--, row++) {
    for (let i = 0; i < n; i++) {
      const cx = x + w / 2 + (i - (n - 1) / 2) * r * 2.05 + (rand() - 0.5) * r * 0.2, cy = yb - r - row * r * 1.75;
      const rr = r * (0.9 + rand() * 0.15);
      g.fillStyle = mkScLin(g, cx - rr, cy - rr, cx + rr, cy + rr, ["#7a5234", "#4a3020"]); mkEllipse(g, cx, cy, rr, rr); g.fill();
      g.fillStyle = mkScRad(g, cx - rr * 0.2, cy - rr * 0.2, 0, rr * 0.85, [wood[2], wood[0], mkScLit(wood[0], -0.1)]); mkEllipse(g, cx, cy, rr * 0.82, rr * 0.82); g.fill();
      g.strokeStyle = mkScA(wood[1], 0.5); g.lineWidth = Math.max(0.5, rr * 0.05);
      for (let k = 1; k < 4; k++) { mkEllipse(g, cx + rr * 0.04, cy + rr * 0.03, rr * 0.2 * k, rr * 0.19 * k); g.stroke(); }
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + rr * 0.6, cy - rr * 0.35); g.stroke();
    }
  }
}

// ---------- Light, haze, night (done once over the whole picture) ----------

function mkScFinish(g, W, H, o) {
  const u = o.u, n = o.night, cx = o.cx, fy = H * 0.48;
  // the light behind the face: calm and a little brighter, so the face pops
  g.fillStyle = mkScRad(g, cx, fy, 0, o.fh * 1.4, [mkScA(o.hazeColor, 0.24 * (1 - n * 0.6)), mkScA(o.hazeColor, 0.1 * (1 - n * 0.6)), mkScA(o.hazeColor, 0)]);
  g.fillRect(0, 0, W, H);
  // a warm color grade: corners and ceiling darker, so the middle glows (depth, and the face pops)
  const R0 = Math.max(W, H);
  g.globalCompositeOperation = "multiply";
  g.fillStyle = mkScRad(g, cx, H * 0.46, R0 * 0.22, R0 * 0.78, ["#ffffff", o.gradeColor || (o.indoor ? "#d9b994" : "#e6d4ba")]); g.fillRect(0, 0, W, H);
  if (o.indoor) { g.fillStyle = mkScLin(g, 0, 0, 0, 30 * u, [o.gradeColor || "#c9a882", "#ffffff"]); g.fillRect(0, 0, W, 30 * u); }
  g.globalCompositeOperation = "source-over";
  // warm sunlight from the top-left
  if (!o.indoor || o.kind === "workwood") {
    g.fillStyle = mkScLin(g, 0, 0, W * 0.7, H, ["rgba(255,226,170,0.18)", "rgba(255,226,170,0)"]); g.fillRect(0, 0, W, H);
  }
  // night: everything bluer and darker…
  if (n > 0.01) {
    g.globalCompositeOperation = "multiply";
    g.fillStyle = mkScMix("#ffffff", o.indoor ? "#6a5a78" : "#2c3560", n * (o.indoor ? 0.6 : 0.82)); g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "source-over";
  }
  // …and the lamps glow (a little in the day, a lot at night)
  g.globalCompositeOperation = "lighter";
  for (const L of o.lights) {
    const a = (0.06 + 0.5 * n) * (L.a || 1);
    const c = L.cool ? "160,180,255" : "255,178,92";
    g.fillStyle = mkScRad(g, L.x, L.y, 0, L.r, [`rgba(${c},${a})`, `rgba(${c},${a * 0.35})`, `rgba(${c},0)`]);
    g.fillRect(L.x - L.r, L.y - L.r, L.r * 2, L.r * 2);
  }
  if (n > 0.01) { // the trader stands in warm lamplight
    g.fillStyle = mkScRad(g, cx, fy, 0, o.fh * 1.6, [`rgba(255,190,120,${0.22 * n})`, "rgba(255,190,120,0)"]); g.fillRect(0, 0, W, H);
  }
  g.globalCompositeOperation = "source-over";
  // a soft dark edge all around
  const R = Math.max(W, H);
  g.fillStyle = mkScRad(g, cx, H * 0.45, R * 0.38, R * 0.85, ["rgba(30,18,10,0)", `rgba(30,18,10,${0.32 + n * 0.15})`]); g.fillRect(0, 0, W, H);
  void u;
}

// ---------- The scenes ----------
// Each kind: far(g, W, H, o) = the back (drawn small and soft), near(g, W, H, o) = the sides and top (sharper).
// o: u (1% of the height), cx, fh (half the width of the person in front), side (how wide the free sides are),
// land (the country's look), items, awning, night, rand, lights.

const MK_SC_KINDS = {};

// The market hall/alley above the stall's back wall, per country.
function mkScHall(g, W, H, o, bottom) {
  const u = o.u, L = o.land, rand = o.rand, c = o.country;
  if (c === "mx") {
    mkScWall(g, 0, 0, W, bottom, o, "plaster");
    g.fillStyle = mkScLin(g, 0, 0, 0, 10 * u, ["#6d7a8a", "#9aa6b4"]); g.fillRect(0, 0, W, 9 * u);
    g.strokeStyle = "rgba(40,50,60,0.35)"; g.lineWidth = 0.4 * u;
    for (let x = 0; x < W; x += 2.4 * u) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 9 * u); g.stroke(); }
    mkScPapel(g, -2 * u, W * 0.55, 12 * u, 3 * u, o); mkScPapel(g, W * 0.45, W + 2 * u, 14 * u, 3 * u, o); mkScPapel(g, -2 * u, W + 2 * u, 22 * u, 4 * u, o);
  } else if (c === "us") {
    mkScWall(g, 0, 0, W, bottom, o, "brick");
    g.fillStyle = "#2f241d"; g.fillRect(0, 0, W, 6 * u);
    for (let x = W * 0.08; x < W; x += W * 0.28) { g.fillStyle = mkScLin(g, x - u, 0, x + u, 0, ["#2c211a", "#5a4535", "#2c211a"]); g.fillRect(x - 1.2 * u, 0, 2.4 * u, bottom); }
    // the neon MARKET sign
    const sx = W * 0.5, sy = 20 * u;
    g.fillStyle = "#3a2a22"; mkRoundRect(g, sx - 22 * u, sy - 5 * u, 44 * u, 10 * u, 1.2 * u); g.fill();
    g.font = `bold ${7 * u}px "Arial Black", Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
    g.shadowColor = "#ff4b3a"; g.shadowBlur = 3 * u; g.fillStyle = "#ff8a6a"; g.fillText("MARKET", sx, sy + 0.4 * u); g.shadowBlur = 0;
    o.lights.push({ x: sx, y: sy, r: 30 * u, a: 0.7 });
    for (const x of [W * 0.15, W * 0.85]) mkScPendant(g, x, 6 * u, 14 * u, 3.2 * u, "#3f6b4b", o);
  } else if (c === "de") {
    mkScBrick(g, 0, 0, W, bottom, o, L.brick, L.mortar);
    const n = Math.max(2, Math.round(W / (34 * u)));
    for (let i = 0; i < n; i++) { const wx = (W * (i + 0.5)) / n - 8 * u; mkScWindow(g, wx, 2 * u, 16 * u, bottom - 4 * u, o, "arch", "#3f5f53"); }
    g.fillStyle = "#3f5f53"; g.fillRect(0, 0, W, 2 * u);
    for (let i = 0; i <= n; i++) { const x = (W * i) / n; g.fillStyle = mkScLin(g, x - u, 0, x + u, 0, ["#2f4a40", "#5f8a7a", "#2f4a40"]); g.fillRect(x - u, 0, 2 * u, bottom); }
  } else { // Jerusalem: stone, arches into other alleys, the iron roof with its light panels
    mkScWall(g, 0, 8 * u, W, bottom - 8 * u, o, "stone");
    const n = Math.max(2, Math.round(W / (30 * u)));
    for (let i = 0; i < n; i++) {
      const ax = (W * (i + 0.5)) / n, aw = 14 * u;
      g.fillStyle = mkScLin(g, 0, 12 * u, 0, bottom, ["#4a3828", "#6b5238"]);
      g.beginPath(); g.moveTo(ax - aw / 2, bottom); g.lineTo(ax - aw / 2, 16 * u); g.arc(ax, 16 * u, aw / 2, Math.PI, 0); g.lineTo(ax + aw / 2, bottom); g.closePath(); g.fill();
      g.strokeStyle = "#d9c08e"; g.lineWidth = 1.2 * u; g.stroke();
      // goods glowing in the alley behind
      for (let k = 0; k < 3; k++) { g.fillStyle = ["#d9783a", "#e8c04a", "#8fb04a"][k]; mkEllipse(g, ax - 4 * u + k * 4 * u, bottom - 2 * u, 2.2 * u, 1.6 * u); g.fill(); }
      mkScBulb(g, ax, 10 * u, 15 * u, 0.9 * u, o);
    }
    g.fillStyle = mkScLin(g, 0, 0, 0, 9 * u, ["#d9e2d8", "#b8c4b8"]); g.fillRect(0, 0, W, 9 * u);
    g.fillStyle = "rgba(255,255,240,0.5)";
    for (let x = rand() * 6 * u; x < W; x += 13 * u) g.fillRect(x, 0, 6 * u, 8 * u);
    g.fillStyle = "#3e4640"; g.fillRect(0, 8 * u, W, 1.4 * u);
    g.strokeStyle = "#3e4640"; g.lineWidth = 0.7 * u;
    for (let x = 0; x < W; x += 13 * u) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 6.5 * u, 8 * u); g.lineTo(x + 13 * u, 0); g.stroke(); }
    mkScBulbString(g, -2 * u, W + 2 * u, 10 * u, 4 * u, Math.round(W / (8 * u)), o);
  }
}

MK_SC_KINDS.stall = {
  far(g, W, H, o) {
    const u = o.u, wood = MK_SC_WOODS[o.land.shelf];
    mkScHall(g, W, H, o, 36 * u);
    // the back of the stall: boards, and three shelves of their things
    const bw = MK_SC_WOODS[o.land.wood];
    mkScPlanks(g, 0, 33 * u, W, H - 33 * u, o, [mkScLit(bw[0], -0.25), mkScLit(bw[1], -0.25), bw[0]]);
    g.fillStyle = mkScLin(g, 0, 33 * u, 0, H, ["rgba(30,15,5,0.5)", "rgba(30,15,5,0.1)", "rgba(30,15,5,0.3)"]); g.fillRect(0, 33 * u, W, H);
    const next = mkScCycle(o.items, o.rand);
    mkScShelfRow(g, 0, W, 48 * u, next, 10 * u, o, wood);
    mkScShelfRow(g, 0, W, 63 * u, next, 11 * u, o, wood);
    mkScShelfRow(g, 0, W, 79 * u, next, 12 * u, o, wood);
  },
  near(g, W, H, o) {
    const u = o.u, wood = MK_SC_WOODS[o.land.wood], rand = o.rand;
    const next = mkScCycle(o.items, mkRand(o.seed + "side"));
    mkScSideGoods(g, W, H, o, next, wood);
    // goods hanging from the awning's frame
    for (const side of [0, 1]) {
      const n = Math.max(1, Math.floor(o.side / (11 * u)));
      for (let i = 0; i < n; i++) {
        const x = side ? W - o.side + (o.side * (i + 0.5)) / n : (o.side * (i + 0.5)) / n;
        mkScHang(g, x, 11 * u, (5 + rand() * 6) * u, next(), 8.5 * u, o);
      }
    }
    mkScPost(g, 1.4 * u, 0, H, 2.8 * u, wood); mkScPost(g, W - 1.4 * u, 0, H, 2.8 * u, wood);
    mkScAwning(g, W, o.awning[0], o.awning[1], o, 12);
    const lx = o.cx - o.fh - 3 * u, rx = o.cx + o.fh + 3 * u;
    if (o.country === "il") { mkScLantern(g, lx, 13 * u, 17 * u, 1.8 * u, o); mkScLantern(g, rx, 13 * u, 19 * u, 1.8 * u, o, "#d0583a"); }
    else { mkScBulb(g, lx, 13 * u, 20 * u, 1.3 * u, o); mkScBulb(g, rx, 13 * u, 18 * u, 1.3 * u, o); }
  },
};
// Crates, sacks and baskets in two steps on both sides of the trader.
function mkScSideGoods(g, W, H, o, next, wood) {
  const u = o.u, rand = o.rand, side = o.side;
  for (const s of [0, 1]) {
    const x0 = s ? W - side : 0;
    // the back step (higher, a little smaller), then the front step
    for (const [yb, k] of [[55 * u, 0.8], [76 * u, 1]]) {
      const cols = Math.max(1, Math.floor(side / (24 * u * k))), cw = (side / cols) * 0.9;
      const ch = Math.min(cw * 0.5, 11 * u * k);
      mkScBoard(g, x0, yb, side, 1.6 * u, wood, o);
      for (let i = 0; i < cols; i++) {
        const cx = x0 + (side * (i + 0.5)) / cols, it = next(), r = rand();
        if (r < 0.25 && k === 1) mkScSack(g, cx, yb, cw * 0.85, ch * 1.4, it, o);
        else if (r < 0.4) mkScBasket(g, cx, yb, cw * 0.9, ch * 0.9, it, o);
        else mkScCrate(g, cx - cw / 2, yb, cw, ch, wood, it, o);
      }
    }
  }
}

// Inside a small shop: shelves of their things, a window, a sign.
MK_SC_KINDS.shop = {
  indoor: true,
  far(g, W, H, o) {
    const u = o.u, L = o.land, c = o.country;
    if (c === "mx") { mkScWall(g, 0, 0, W, H, o, "plaster"); mkScTiles(g, 0, 60 * u, W, H, o, ["#2f63b5", "#f2b632", "#2fa37a"], 7); }
    else if (c === "us") { mkScPlanks(g, 0, 0, W, H, o, MK_SC_WOODS.dark, 7); }
    else if (c === "de") { mkScPlaster(g, 0, 0, W, H, o, "#e6e1d6"); mkScTiles(g, 0, 60 * u, W, H, o, ["#3f6a8a"], 5); }
    else {
      mkScWall(g, 0, 0, W, H, o, "stone");
      // the old stone vault
      g.fillStyle = mkScLin(g, 0, 0, 0, 30 * u, ["rgba(60,40,20,0.45)", "rgba(60,40,20,0)"]);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, 28 * u); g.quadraticCurveTo(W / 2, -8 * u, 0, 28 * u); g.closePath(); g.fill();
    }
    // the window to the street, the sign above it
    const ww = Math.min(40 * u, W * 0.4);
    mkScWindow(g, o.cx - ww / 2, 10 * u, ww, 34 * u, o, c === "il" || c === "de" ? "arch" : "shop", c === "il" ? "#2f6fa3" : "#efe8da");
    mkScSign(g, o.cx, 4.5 * u, Math.min(46 * u, W * 0.5), 6 * u, o);
    const next = mkScCycle(o.items, o.rand), wood = MK_SC_WOODS[L.shelf];
    mkScShelfRow(g, 0, W, 60 * u, next, 10 * u, o, wood);
    mkScShelfRow(g, 0, W, 77 * u, next, 11 * u, o, wood);
  },
  near(g, W, H, o) {
    const u = o.u, wood = MK_SC_WOODS[o.land.shelf];
    const next = mkScCycle(o.items, mkRand(o.seed + "side"));
    mkScShelfUnits(g, W, H, o, next, wood);
    mkScPendant(g, o.cx - o.fh - 4 * u, 0, 9 * u, 3.4 * u, o.land.accent, o);
    mkScPendant(g, o.cx + o.fh + 4 * u, 0, 7 * u, 3.4 * u, o.land.accent, o);
  },
};
// A shop sign: a painted board with a border and little painted shapes (no words: every country can read it).
function mkScSign(g, cx, cy, w, h, o, color) {
  const u = o.u, c = color || o.awning[0];
  g.fillStyle = "rgba(20,10,5,0.3)"; mkRoundRect(g, cx - w / 2 + 0.6 * u, cy - h / 2 + 0.8 * u, w, h, 1.2 * u); g.fill();
  g.fillStyle = mkScLin(g, 0, cy - h / 2, 0, cy + h / 2, [mkScLit(c, 0.12), mkScLit(c, -0.15)]); mkRoundRect(g, cx - w / 2, cy - h / 2, w, h, 1.2 * u); g.fill();
  g.strokeStyle = o.awning[1] || "#f5efe0"; g.lineWidth = Math.max(0.8, 0.4 * u); mkRoundRect(g, cx - w / 2 + 0.9 * u, cy - h / 2 + 0.9 * u, w - 1.8 * u, h - 1.8 * u, 0.8 * u); g.stroke();
  g.fillStyle = o.awning[1] || "#f5efe0";
  for (let i = -2; i <= 2; i++) { mkEllipse(g, cx + i * w * 0.15, cy, h * 0.16, h * 0.16); g.fill(); }
  const it = o.items[0];
  if (it) { mkScItem(g, it, cx - w / 2 - h * 0.2, cy, h * 1.4, o); mkScItem(g, it, cx + w / 2 + h * 0.2, cy, h * 1.4, o); }
}
// Tall shelf units on both sides, floor to ceiling, full of things.
function mkScShelfUnits(g, W, H, o, next, wood, rows = [22, 41, 60, 79], size = 10) {
  const u = o.u, side = o.side;
  for (const s of [0, 1]) {
    const x0 = s ? W - side : 0;
    const light = mkScRgb(wood[0]).reduce((a, b) => a + b) > 600;
    // the back boards of the unit, lit warmly from above
    if (light) mkScPlanks(g, x0, 0, side, H, o, [mkScLit(wood[0], -0.04), mkScLit(wood[0], -0.14), wood[2]], 7);
    else mkScPlanks(g, x0, 0, side, H, o, [mkScLit(wood[0], -0.3), mkScLit(wood[1], -0.35), mkScLit(wood[0], -0.15)], 7);
    for (const r of rows) { g.fillStyle = mkScRad(g, x0 + side / 2, (r - 17) * u, 0, side * 0.7, ["rgba(255,225,170,0.28)", "rgba(255,225,170,0)"]); g.fillRect(x0, (r - 19) * u, side, 19 * u); }
    g.fillStyle = mkScLin(g, x0 + (s ? 0 : side), 0, x0 + (s ? side : 0), 0, ["rgba(0,0,0,0)", light ? "rgba(0,0,0,0.08)" : "rgba(0,0,0,0.25)"]); g.fillRect(x0, 0, side, H);
    for (const r of rows) mkScShelfRow(g, x0 + 1.5 * u, x0 + side - 1.5 * u, r * u, next, size * u, o, wood, { gap: 1.12 });
    const pw = 2.2 * u;
    mkScPost(g, s ? x0 + pw / 2 : x0 + side - pw / 2, 0, H, pw, wood);
  }
}

// The carpenter: tools on a pegboard, planks, sawdust, a half-made chair.
MK_SC_KINDS.workwood = {
  indoor: true,
  far(g, W, H, o) {
    const u = o.u, c = o.country;
    if (c === "il") mkScWall(g, 0, 0, W, H, o, "stone"); else mkScPlanks(g, 0, 0, W, H, o, MK_SC_WOODS.pine, 8);
    // planks lying on a rack near the ceiling
    for (let i = 0; i < 4; i++) { mkScBoard(g, -2 * u, (3 + i * 2.2) * u, W + 4 * u, 2 * u, [MK_SC_WOODS.pine, MK_SC_WOODS.oak, MK_SC_WOODS.walnut, MK_SC_WOODS.cedar][i], o); }
    // the window with dusty sunbeams
    const wx = o.cx - 30 * u;
    mkScWindow(g, wx, 14 * u, 18 * u, 22 * u, o, "square", "#e9dfc9");
    // the pegboard with tools
    const px = o.cx + 6 * u, pw = Math.min(34 * u, W - px - 2 * u);
    g.fillStyle = "#b99a6a"; g.fillRect(px, 14 * u, pw, 26 * u);
    g.fillStyle = "rgba(60,40,20,0.35)";
    for (let y = 16 * u; y < 39 * u; y += 2.2 * u) for (let x = px + 1.5 * u; x < px + pw; x += 2.2 * u) { mkEllipse(g, x, y, 0.3 * u, 0.3 * u); g.fill(); }
    mkScTools(g, px, 14 * u, pw, 26 * u, o);
    const next = mkScCycle(o.items, o.rand);
    mkScShelfRow(g, 0, W, 58 * u, next, 11 * u, o, MK_SC_WOODS.oak);
    mkScShelfRow(g, 0, W, 76 * u, next, 12 * u, o, MK_SC_WOODS.oak);
  },
  near(g, W, H, o) {
    const u = o.u, rand = o.rand, side = o.side;
    // planks leaning on the left wall
    for (let i = 0; i < 6; i++) {
      const wd = [MK_SC_WOODS.pine, MK_SC_WOODS.oak, MK_SC_WOODS.olive, MK_SC_WOODS.walnut, MK_SC_WOODS.cedar, MK_SC_WOODS.pine][i];
      const bx = side * (0.08 + i * 0.12), bw = 4.2 * u;
      g.save(); g.translate(bx, H); g.rotate(-0.12 - i * 0.015);
      g.fillStyle = mkScLin(g, 0, 0, bw, 0, [wd[1], wd[2], wd[0]]); g.fillRect(0, -H * 0.86, bw, H * 0.86);
      g.strokeStyle = mkScA(wd[1], 0.5); g.lineWidth = Math.max(0.5, 0.15 * u);
      for (let k = 0; k < 2; k++) { g.beginPath(); g.moveTo(bw * (0.3 + k * 0.35), 0); g.lineTo(bw * (0.3 + k * 0.35) + (rand() - 0.5) * u, -H * 0.86); g.stroke(); }
      g.restore();
    }
    // the workbench on the right with a half-made chair on it
    const bx = W - side;
    mkScBoard(g, bx, 64 * u, side, 3 * u, MK_SC_WOODS.oak, o);
    g.fillStyle = mkScLin(g, 0, 67 * u, 0, H, ["#7a5434", "#4a3020"]); g.fillRect(bx + 2 * u, 67 * u, side - 4 * u, H - 67 * u);
    mkScChair(g, bx + side * 0.55, 64 * u, Math.min(side * 0.5, 24 * u), o);
    // sawdust and curls on the bench
    for (let i = 0; i < 30; i++) {
      g.fillStyle = rand() < 0.5 ? "#f0d7a8" : "#e2bf86"; const sx = bx + rand() * side, sy = 63.6 * u - rand() * 0.8 * u;
      mkEllipse(g, sx, sy, (0.3 + rand() * 0.6) * u, 0.3 * u); g.fill();
    }
    g.strokeStyle = "#e9c88f"; g.lineWidth = 0.4 * u;
    for (let i = 0; i < 5; i++) { const sx = bx + side * 0.15 + rand() * side * 0.3; g.beginPath(); g.arc(sx, 62.5 * u, 0.9 * u, 0, Math.PI * 1.6); g.stroke(); }
    // a saw and clamp hanging on the right wall
    mkScPendant(g, o.cx - o.fh - 3 * u, 0, 10 * u, 3.6 * u, "#56636b", o);
    mkScPendant(g, o.cx + o.fh + 3 * u, 0, 8 * u, 3.6 * u, "#56636b", o);
    // sunbeams with floating dust
    g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 3; i++) {
      const x0 = o.cx - 30 * u + i * 6 * u;
      g.fillStyle = mkScLin(g, x0, 14 * u, x0 + 40 * u, 90 * u, [`rgba(255,230,170,${0.14 * (1 - o.night)})`, "rgba(255,230,170,0)"]);
      g.beginPath(); g.moveTo(x0, 14 * u); g.lineTo(x0 + 5 * u, 14 * u); g.lineTo(x0 + 45 * u, 95 * u); g.lineTo(x0 + 30 * u, 95 * u); g.closePath(); g.fill();
    }
    g.fillStyle = `rgba(255,240,200,${0.5 * (1 - o.night)})`;
    for (let i = 0; i < 40; i++) { mkEllipse(g, o.cx - 25 * u + rand() * 50 * u, 20 * u + rand() * 60 * u, 0.22 * u, 0.22 * u); g.fill(); }
    g.globalCompositeOperation = "source-over";
  },
};
// Tool shapes on the pegboard.
function mkScTools(g, x, y, w, h, o) {
  const u = o.u, steel = "#9aa3a8", handle = "#a0522d";
  const n = Math.max(3, Math.floor(w / (6 * u)));
  for (let i = 0; i < n; i++) {
    const tx = x + (w * (i + 0.5)) / n, ty = y + 3 * u, kind = i % 5;
    g.lineCap = "round";
    if (kind === 0) { // saw
      g.fillStyle = mkScLin(g, tx - 2 * u, 0, tx + 2 * u, 0, ["#c8cfd3", "#8a9399"]);
      g.beginPath(); g.moveTo(tx - 1.6 * u, ty + 4 * u); g.lineTo(tx + 1.6 * u, ty + 4 * u); g.lineTo(tx + 0.8 * u, ty + 20 * u); g.lineTo(tx - 1.6 * u, ty + 20 * u); g.closePath(); g.fill();
      g.fillStyle = handle; mkRoundRect(g, tx - 2.2 * u, ty, 4.4 * u, 5 * u, 1.2 * u); g.fill();
    } else if (kind === 1) { // hammer
      g.strokeStyle = handle; g.lineWidth = 1.1 * u; g.beginPath(); g.moveTo(tx, ty + 2 * u); g.lineTo(tx, ty + 14 * u); g.stroke();
      g.fillStyle = "#5a6268"; mkRoundRect(g, tx - 3 * u, ty, 6 * u, 2.4 * u, 0.5 * u); g.fill();
    } else if (kind === 2) { // chisels
      for (let k = -1; k <= 1; k++) {
        g.strokeStyle = steel; g.lineWidth = 0.7 * u; g.beginPath(); g.moveTo(tx + k * 1.6 * u, ty + 5 * u); g.lineTo(tx + k * 1.6 * u, ty + 11 * u); g.stroke();
        g.strokeStyle = "#d9a441"; g.lineWidth = 1.1 * u; g.beginPath(); g.moveTo(tx + k * 1.6 * u, ty); g.lineTo(tx + k * 1.6 * u, ty + 5 * u); g.stroke();
      }
    } else if (kind === 3) { // square
      g.strokeStyle = "#c9cfd2"; g.lineWidth = 1 * u; g.beginPath(); g.moveTo(tx - 2 * u, ty); g.lineTo(tx - 2 * u, ty + 14 * u); g.lineTo(tx + 4 * u, ty + 14 * u); g.stroke();
    } else { // clamp
      g.strokeStyle = "#c0392b"; g.lineWidth = 1.2 * u; g.beginPath(); g.moveTo(tx + 2 * u, ty); g.lineTo(tx - 2 * u, ty); g.lineTo(tx - 2 * u, ty + 10 * u); g.lineTo(tx + 2 * u, ty + 10 * u); g.stroke();
      g.strokeStyle = steel; g.lineWidth = 0.5 * u; g.beginPath(); g.moveTo(tx + 1.5 * u, ty); g.lineTo(tx + 1.5 * u, ty + 9 * u); g.stroke();
    }
  }
}
// A half-made chair: bare light wood, the seat on, no back slats yet.
function mkScChair(g, cx, yb, s, o) {
  const w = MK_SC_WOODS.pine, u = o.u;
  g.fillStyle = "rgba(20,10,5,0.25)"; mkEllipse(g, cx, yb, s * 0.45, 0.8 * u); g.fill();
  const leg = (x0, y0, x1, y1, t) => { g.strokeStyle = w[1]; g.lineWidth = t * 1.25; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = w[0]; g.lineWidth = t; g.stroke(); };
  g.lineCap = "butt";
  leg(cx - s * 0.32, yb, cx - s * 0.3, yb - s * 0.55, s * 0.07);
  leg(cx + s * 0.32, yb, cx + s * 0.3, yb - s * 0.55, s * 0.07);
  leg(cx - s * 0.22, yb - s * 0.06, cx - s * 0.2, yb - s * 0.5, s * 0.05);
  leg(cx + s * 0.22, yb - s * 0.06, cx + s * 0.2, yb - s * 0.5, s * 0.05);
  leg(cx - s * 0.3, yb - s * 0.2, cx + s * 0.3, yb - s * 0.2, s * 0.04);
  // the seat
  g.fillStyle = mkScLin(g, 0, yb - s * 0.62, 0, yb - s * 0.5, [w[2], w[0]]);
  g.beginPath(); g.moveTo(cx - s * 0.34, yb - s * 0.55); g.lineTo(cx + s * 0.34, yb - s * 0.55); g.lineTo(cx + s * 0.27, yb - s * 0.64); g.lineTo(cx - s * 0.27, yb - s * 0.64); g.closePath(); g.fill();
  g.fillStyle = w[1]; g.fillRect(cx - s * 0.34, yb - s * 0.55, s * 0.68, s * 0.04);
  // the back posts, no slats yet; one slat leaning against it
  leg(cx - s * 0.27, yb - s * 0.62, cx - s * 0.29, yb - s * 1.15, s * 0.06);
  leg(cx + s * 0.27, yb - s * 0.62, cx + s * 0.29, yb - s * 1.15, s * 0.06);
  leg(cx - s * 0.28, yb - s * 1.05, cx + s * 0.28, yb - s * 1.05, s * 0.05);
  // pencil marks
  g.strokeStyle = "rgba(60,60,70,0.6)"; g.lineWidth = Math.max(0.4, 0.12 * u);
  g.beginPath(); g.moveTo(cx - s * 0.28, yb - s * 0.85); g.lineTo(cx + s * 0.28, yb - s * 0.85); g.stroke();
}

// The tailor: bolts of fabric, a sewing machine, a dress form, spools.
MK_SC_KINDS.workcloth = {
  indoor: true,
  far(g, W, H, o) {
    const u = o.u, rand = o.rand;
    // striped wallpaper with little flowers
    g.fillStyle = "#f3e4d6"; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 6 * u) { g.fillStyle = "rgba(200,140,140,0.18)"; g.fillRect(x, 0, 2.4 * u, H); }
    g.fillStyle = "rgba(190,110,120,0.35)";
    for (let y = 3 * u; y < H; y += 9 * u) for (let x = 4.2 * u + ((y / (9 * u)) % 2) * 3 * u; x < W; x += 12 * u) { mkEllipse(g, x, y, 0.7 * u, 0.7 * u); g.fill(); }
    // the big wall of fabric bolts
    const cols = ["#c0392b", "#2c6e9e", "#e8b23a", "#3f8f5a", "#8e44ad", "#e67e22", "#1abc9c", "#f5f0e6", "#34495e", "#d35485", "#7f5a3a", "#95a5a6"];
    const pats = ["plain", "stripes", "dots", "checks", "plain", "floral"];
    for (const [y0, bh] of [[16 * u, 17 * u], [36 * u, 17 * u], [56 * u, 17 * u]]) {
      mkScBoard(g, 0, y0 + bh, W, 1.6 * u, MK_SC_WOODS.walnut, o);
      // standing bolts, then a stack of folded cloth, again and again
      for (let x = 0.5 * u, grp = 0; x < W; grp++) {
        if (grp % 2) {
          const sw = 11 * u, n = 4 + Math.floor(rand() * 3), lh = (bh * (0.55 + rand() * 0.25)) / n;
          for (let k = 0; k < n; k++) mkScFold(g, x + (rand() - 0.5) * 0.8 * u, y0 + bh - (k + 1) * lh, sw, lh, cols[Math.floor(rand() * cols.length)], pats[Math.floor(rand() * pats.length)], o);
          x += sw + 1.2 * u;
        } else {
          const n = 2 + Math.floor(rand() * 3);
          for (let k = 0; k < n; k++) {
            const c = cols[Math.floor(rand() * cols.length)], p = pats[Math.floor(rand() * pats.length)], h = bh * (0.82 + rand() * 0.16);
            mkScBolt(g, x, y0 + bh - h, 5.4 * u, h, c, p, o);
            x += 5.8 * u;
          }
          x += 0.8 * u;
        }
      }
    }
    // a pegboard of thread spools (top left)
    const sx = 2 * u, sw = Math.min(o.side, 34 * u);
    g.fillStyle = "#d9c3a0"; g.fillRect(sx, 2 * u, sw, 12 * u);
    for (let i = 0; i < Math.floor(sw / (2.6 * u)); i++) for (let r = 0; r < 2; r++) {
      const c = cols[(i + r * 5) % cols.length], x = sx + 1.6 * u + i * 2.6 * u, y = 4 * u + r * 5 * u;
      g.fillStyle = "#e8d3b0"; g.fillRect(x - 0.9 * u, y - 0.4 * u, 1.8 * u, 4 * u);
      g.fillStyle = mkScLin(g, x - 0.8 * u, 0, x + 0.8 * u, 0, [mkScLit(c, -0.2), mkScLit(c, 0.25), mkScLit(c, -0.2)]); g.fillRect(x - 0.75 * u, y + 0.2 * u, 1.5 * u, 2.8 * u);
    }
    const next = mkScCycle(o.items, o.rand);
    mkScShelfRow(g, 0, W, 86 * u, next, 11 * u, o, MK_SC_WOODS.walnut);
  },
  near(g, W, H, o) {
    const u = o.u, side = o.side;
    // the dress form on the left, a cloth thrown over it
    mkScDressForm(g, side * 0.5, 82 * u, Math.min(side * 0.8, 40 * u), o);
    // the sewing machine on its table on the right
    const tx = W - side;
    mkScBoard(g, tx, 66 * u, side, 2.6 * u, MK_SC_WOODS.walnut, o);
    g.fillStyle = mkScLin(g, 0, 68 * u, 0, H, ["#5a3a24", "#3a2416"]); g.fillRect(tx + 3 * u, 68 * u, side - 6 * u, H);
    mkScSewing(g, tx + side * 0.5, 66 * u, Math.min(side * 0.8, 34 * u), o);
    // a clothes rail across the top with their things
    const next = mkScCycle(o.items, mkRand(o.seed + "rail"));
    for (const s of [0, 1]) {
      const x0 = s ? W - side : 0;
      g.strokeStyle = "#8a8f94"; g.lineWidth = 0.8 * u; g.beginPath(); g.moveTo(x0, 6 * u); g.lineTo(x0 + side, 6 * u); g.stroke();
      const n = Math.max(1, Math.floor(side / (11 * u)));
      for (let i = 0; i < n; i++) mkScHanger(g, x0 + (side * (i + 0.5)) / n, 6 * u, next(), 10 * u, o);
    }
    mkScPendant(g, o.cx - o.fh - 4 * u, 0, 12 * u, 3.4 * u, "#c0504d", o);
    mkScPendant(g, o.cx + o.fh + 4 * u, 0, 10 * u, 3.4 * u, "#c0504d", o);
  },
};
// A bolt of fabric standing on a shelf.
function mkScBolt(g, x, y, w, h, c, pat, o) {
  const u = o.u;
  g.fillStyle = mkScLin(g, x, 0, x + w, 0, [mkScLit(c, -0.25), mkScLit(c, 0.15), c, mkScLit(c, -0.3)]); mkRoundRect(g, x, y, w, h, w * 0.18); g.fill();
  g.save(); mkRoundRect(g, x, y, w, h, w * 0.18); g.clip();
  const pc = mkScLit(c, mkScRgb(c)[0] + mkScRgb(c)[1] > 360 ? -0.35 : 0.45);
  g.fillStyle = mkScA(pc, 0.6); g.strokeStyle = mkScA(pc, 0.6); g.lineWidth = Math.max(0.5, 0.3 * u);
  if (pat === "stripes") for (let yy = y; yy < y + h; yy += 1.6 * u) g.fillRect(x, yy, w, 0.5 * u);
  else if (pat === "dots") for (let yy = y + u; yy < y + h; yy += 1.8 * u) for (let xx = x + 0.9 * u; xx < x + w; xx += 1.8 * u) { mkEllipse(g, xx, yy, 0.3 * u, 0.3 * u); g.fill(); }
  else if (pat === "checks") { for (let yy = y; yy < y + h; yy += 2 * u) g.fillRect(x, yy, w, 0.8 * u); for (let xx = x; xx < x + w; xx += 2 * u) g.fillRect(xx, y, 0.8 * u, h); }
  else if (pat === "floral") for (let yy = y + u; yy < y + h; yy += 3 * u) { for (let k = 0; k < 4; k++) { mkEllipse(g, x + w / 2 + Math.cos(k * 1.57) * 0.5 * u, yy + Math.sin(k * 1.57) * 0.5 * u, 0.4 * u, 0.4 * u); g.fill(); } }
  g.restore();
  g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(x + w * 0.2, y + 0.4 * u, w * 0.12, h - 0.8 * u);
  // the cloth wound round the board: a rolled top and the edges of the layers
  g.fillStyle = mkScLin(g, 0, y, 0, y + w * 0.5, [mkScLit(c, 0.3), mkScLit(c, -0.1)]); mkEllipse(g, x + w / 2, y + w * 0.22, w * 0.5, w * 0.22); g.fill();
  g.strokeStyle = mkScA(mkScLit(c, -0.45), 0.45); g.lineWidth = Math.max(0.5, 0.15 * u);
  for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(x + w * 0.08 * k, y + w * 0.3); g.lineTo(x + w * 0.08 * k, y + h - 0.6 * u); g.stroke(); }
}
// A folded piece of cloth lying in a stack (rounded front edge, a fold line).
function mkScFold(g, x, y, w, h, c, pat, o) {
  const u = o.u;
  g.fillStyle = mkScLin(g, 0, y, 0, y + h, [mkScLit(c, 0.18), c, mkScLit(c, -0.28)]); mkRoundRect(g, x, y, w, h, h * 0.45); g.fill();
  g.save(); mkRoundRect(g, x, y, w, h, h * 0.45); g.clip();
  const pc = mkScA(mkScLit(c, mkScRgb(c)[0] + mkScRgb(c)[1] > 360 ? -0.35 : 0.45), 0.55);
  g.fillStyle = pc;
  if (pat === "stripes") for (let xx = x; xx < x + w; xx += 1.6 * u) g.fillRect(xx, y, 0.5 * u, h);
  else if (pat === "dots" || pat === "floral") for (let xx = x + u; xx < x + w; xx += 2 * u) { mkEllipse(g, xx, y + h / 2, 0.3 * u, 0.3 * u); g.fill(); }
  else if (pat === "checks") { for (let xx = x; xx < x + w; xx += 2 * u) g.fillRect(xx, y, 0.8 * u, h); g.fillRect(x, y + h * 0.4, w, h * 0.2); }
  g.restore();
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = Math.max(0.5, 0.2 * u);
  g.beginPath(); g.moveTo(x + h * 0.4, y + h * 0.25); g.lineTo(x + w - h * 0.4, y + h * 0.25); g.stroke();
  g.fillStyle = "rgba(30,15,5,0.25)"; g.fillRect(x + h * 0.3, y + h - Math.max(0.5, 0.25 * u), w - h * 0.6, Math.max(0.5, 0.25 * u));
}
// Something on a coat hanger hanging from a rail at y.
function mkScHanger(g, x, y, item, size, o) {
  const u = o.u;
  g.strokeStyle = "#7a7f84"; g.lineWidth = Math.max(0.6, 0.3 * u);
  g.beginPath(); g.arc(x, y + 0.7 * u, 0.7 * u, Math.PI, Math.PI * 2.4); g.stroke();
  g.strokeStyle = "#a0703f"; g.lineWidth = Math.max(0.8, 0.5 * u);
  g.beginPath(); g.moveTo(x, y + 1.4 * u); g.lineTo(x - size * 0.4, y + 3.2 * u); g.lineTo(x + size * 0.4, y + 3.2 * u); g.closePath(); g.stroke();
  mkScItem(g, item, x, y + 3 * u + size * 0.42, size, o);
}
function mkScDressForm(g, cx, yb, s, o) {
  const u = o.u;
  g.fillStyle = "rgba(20,10,5,0.25)"; mkEllipse(g, cx, yb, s * 0.3, 0.9 * u); g.fill();
  g.strokeStyle = "#3a2a20"; g.lineWidth = s * 0.03;
  g.beginPath(); g.moveTo(cx, yb - s * 0.45); g.lineTo(cx, yb); g.moveTo(cx - s * 0.22, yb); g.lineTo(cx, yb - s * 0.12); g.lineTo(cx + s * 0.22, yb); g.stroke();
  // the body
  const top = yb - s * 1.25;
  g.fillStyle = mkScLin(g, cx - s * 0.3, 0, cx + s * 0.3, 0, ["#a88a6a", "#e8d6bc", "#b89a78"]);
  g.beginPath(); g.moveTo(cx - s * 0.06, top); g.lineTo(cx + s * 0.06, top);
  g.quadraticCurveTo(cx + s * 0.3, top + s * 0.05, cx + s * 0.27, top + s * 0.25);
  g.quadraticCurveTo(cx + s * 0.18, top + s * 0.5, cx + s * 0.28, top + s * 0.78);
  g.lineTo(cx - s * 0.28, top + s * 0.78);
  g.quadraticCurveTo(cx - s * 0.18, top + s * 0.5, cx - s * 0.27, top + s * 0.25);
  g.quadraticCurveTo(cx - s * 0.3, top + s * 0.05, cx - s * 0.06, top); g.closePath(); g.fill();
  // a half-sewn dress pinned on it
  const dc = o.awning[0] || "#c0392b";
  g.fillStyle = mkScLin(g, cx - s * 0.4, 0, cx + s * 0.4, 0, [mkScLit(dc, -0.25), mkScLit(dc, 0.15), mkScLit(dc, -0.2)]);
  g.beginPath(); g.moveTo(cx - s * 0.2, top + s * 0.22); g.quadraticCurveTo(cx, top + s * 0.3, cx + s * 0.2, top + s * 0.22);
  g.lineTo(cx + s * 0.25, top + s * 0.55); g.quadraticCurveTo(cx + s * 0.42, top + s * 0.85, cx + s * 0.38, top + s * 1.0);
  g.quadraticCurveTo(cx, top + s * 1.06, cx - s * 0.38, top + s * 1.0); g.quadraticCurveTo(cx - s * 0.42, top + s * 0.85, cx - s * 0.25, top + s * 0.55); g.closePath(); g.fill();
  g.strokeStyle = mkScA(mkScLit(dc, -0.4), 0.5); g.lineWidth = Math.max(0.5, 0.2 * u);
  for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(cx + k * s * 0.06, top + s * 0.6); g.quadraticCurveTo(cx + k * s * 0.1, top + s * 0.85, cx + k * s * 0.13, top + s * 1.0); g.stroke(); }
  // a measuring tape around the neck
  g.strokeStyle = "#f2d14a"; g.lineWidth = s * 0.025;
  g.beginPath(); g.moveTo(cx - s * 0.08, top + s * 0.03); g.quadraticCurveTo(cx - s * 0.2, top + s * 0.4, cx - s * 0.16, top + s * 0.6); g.moveTo(cx + s * 0.08, top + s * 0.03); g.quadraticCurveTo(cx + s * 0.22, top + s * 0.35, cx + s * 0.2, top + s * 0.5); g.stroke();
  g.fillStyle = "#3a2a20"; mkEllipse(g, cx, top - s * 0.02, s * 0.05, s * 0.03); g.fill();
  g.fillStyle = "#e0e0e0"; for (let k = 0; k < 5; k++) { mkEllipse(g, cx - s * 0.15 + k * s * 0.07, top + s * 0.4, s * 0.012, s * 0.012); g.fill(); }
}
function mkScSewing(g, cx, yb, s, o) {
  const u = o.u;
  g.fillStyle = "rgba(20,10,5,0.3)"; mkEllipse(g, cx, yb, s * 0.5, 0.9 * u); g.fill();
  // cloth under the needle
  g.fillStyle = mkScLin(g, 0, yb - s * 0.08, 0, yb, ["#7fb0d8", "#4f86b8"]);
  g.beginPath(); g.moveTo(cx - s * 0.55, yb); g.lineTo(cx - s * 0.4, yb - s * 0.07); g.lineTo(cx + s * 0.3, yb - s * 0.06); g.lineTo(cx + s * 0.45, yb); g.closePath(); g.fill();
  const black = mkScLin(g, 0, yb - s * 0.6, 0, yb, ["#3a3a3e", "#141416"]);
  g.fillStyle = black;
  mkRoundRect(g, cx - s * 0.45, yb - s * 0.12, s * 0.9, s * 0.1, s * 0.03); g.fill();
  mkRoundRect(g, cx + s * 0.18, yb - s * 0.55, s * 0.18, s * 0.45, s * 0.05); g.fill();
  mkRoundRect(g, cx - s * 0.35, yb - s * 0.58, s * 0.7, s * 0.14, s * 0.06); g.fill();
  mkRoundRect(g, cx - s * 0.38, yb - s * 0.5, s * 0.1, s * 0.3, s * 0.02); g.fill();
  g.strokeStyle = "#c9cfd2"; g.lineWidth = Math.max(0.5, s * 0.012); g.beginPath(); g.moveTo(cx - s * 0.33, yb - s * 0.2); g.lineTo(cx - s * 0.33, yb - s * 0.1); g.stroke();
  // gold decorations and a highlight
  g.strokeStyle = "#d4a531"; g.lineWidth = Math.max(0.5, s * 0.01);
  g.beginPath(); g.moveTo(cx - s * 0.2, yb - s * 0.52); g.quadraticCurveTo(cx - s * 0.05, yb - s * 0.48, cx + s * 0.1, yb - s * 0.52); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(cx - s * 0.3, yb - s * 0.57, s * 0.55, s * 0.025);
  // the hand wheel and a spool on top
  g.fillStyle = "#5a5a60"; mkEllipse(g, cx + s * 0.4, yb - s * 0.36, s * 0.05, s * 0.12); g.fill();
  g.fillStyle = "#e8d3b0"; g.fillRect(cx + s * 0.02, yb - s * 0.7, s * 0.06, s * 0.12);
  g.fillStyle = "#c0392b"; g.fillRect(cx + s * 0.025, yb - s * 0.68, s * 0.05, s * 0.08);
  // a tomato pin cushion
  g.fillStyle = mkScRad(g, cx - s * 0.62, yb - s * 0.1, 0, s * 0.09, ["#ff6b5a", "#c0392b"]); mkEllipse(g, cx - s * 0.6, yb - s * 0.06, s * 0.09, s * 0.07); g.fill();
  g.fillStyle = "#3f8f3a"; mkEllipse(g, cx - s * 0.6, yb - s * 0.13, s * 0.03, s * 0.015); g.fill();
}

// The silversmith: a dark wall, a bench with a bright lamp, tiny tools, a glass case.
MK_SC_KINDS.workjewel = {
  indoor: true,
  far(g, W, H, o) {
    const u = o.u;
    g.fillStyle = mkScLin(g, 0, 0, 0, H, ["#1f4a4c", "#14302f"]); g.fillRect(0, 0, W, H);
    // gold filigree swirls (Yemenite silverwork)
    g.strokeStyle = "rgba(212,170,80,0.22)"; g.lineWidth = Math.max(0.5, 0.25 * u);
    for (let y = 6 * u; y < H; y += 12 * u) for (let x = ((y / (12 * u)) % 2) * 7 * u; x < W; x += 14 * u) {
      for (const sgn of [-1, 1]) { g.beginPath(); g.arc(x + sgn * 2 * u, y, 2 * u, 0, Math.PI * 1.5 * sgn, sgn < 0); g.stroke(); }
      g.beginPath(); mkEllipse(g, x, y - 3 * u, 0.8 * u, 1.4 * u); g.stroke();
    }
    // lit glass cabinets
    const next = mkScCycle(o.items, o.rand);
    const n = Math.max(2, Math.round(W / (34 * u)));
    for (let i = 0; i < n; i++) {
      const cw = Math.min(26 * u, W / n - 4 * u), x = (W * (i + 0.5)) / n - cw / 2;
      mkScCabinet(g, x, 12 * u, cw, 62 * u, next, 8 * u, o);
    }
  },
  near(g, W, H, o) {
    const u = o.u, side = o.side;
    // the tall display case on the left
    const next = mkScCycle(o.items, mkRand(o.seed + "case"));
    mkScCabinet(g, side * 0.08, 8 * u, side * 0.84, 80 * u, next, Math.min(11 * u, side * 0.3), o);
    // the bench on the right
    const bx = W - side;
    mkScBoard(g, bx, 64 * u, side, 3.2 * u, MK_SC_WOODS.walnut, o);
    g.fillStyle = mkScLin(g, 0, 67 * u, 0, H, ["#4a2e1c", "#24160c"]); g.fillRect(bx + 2 * u, 67 * u, side - 4 * u, H);
    // the bench pin (a wooden wedge) and tiny tools
    g.fillStyle = MK_SC_WOODS.pine[0]; g.beginPath(); g.moveTo(bx + side * 0.3, 63.8 * u); g.lineTo(bx + side * 0.55, 63.8 * u); g.lineTo(bx + side * 0.5, 62.4 * u); g.lineTo(bx + side * 0.32, 62.4 * u); g.closePath(); g.fill();
    for (let i = 0; i < 5; i++) {
      const tx = bx + side * (0.62 + i * 0.07);
      g.fillStyle = ["#c0392b", "#2c6e9e", "#d4a531", "#3f8f5a", "#7f5a3a"][i]; g.fillRect(tx - 0.5 * u, 52 * u, 1 * u, 5 * u);
      g.fillStyle = "#b9c0c4"; g.fillRect(tx - 0.25 * u, 57 * u, 0.5 * u, 6 * u);
    }
    g.fillStyle = "#6a4a32"; g.fillRect(bx + side * 0.58, 56 * u, side * 0.38, 7.8 * u);
    // a little torch flame
    const fx = bx + side * 0.2;
    g.fillStyle = "#8a8f94"; g.fillRect(fx - 0.4 * u, 58 * u, 0.8 * u, 5.8 * u);
    g.fillStyle = mkScRad(g, fx, 56 * u, 0, 2.2 * u, ["#ffffff", "#7fd0ff", "rgba(60,120,255,0)"]); mkEllipse(g, fx, 56 * u, 0.9 * u, 2.2 * u); g.fill();
    o.lights.push({ x: fx, y: 56 * u, r: 8 * u, a: 0.6, cool: true });
    // the gooseneck lamp reaching over the bench, a bright pool of light
    const lx = bx + side * 0.5;
    g.strokeStyle = "#2a2a2e"; g.lineWidth = 1 * u; g.lineCap = "round";
    g.beginPath(); g.moveTo(W - 2 * u, 64 * u); g.lineTo(W - 4 * u, 30 * u); g.quadraticCurveTo(W - 10 * u, 22 * u, lx + 4 * u, 34 * u); g.stroke();
    g.fillStyle = "#2a2a2e"; g.beginPath(); g.moveTo(lx + 6 * u, 33 * u); g.lineTo(lx - 2 * u, 36 * u); g.lineTo(lx + 1 * u, 41 * u); g.closePath(); g.fill();
    g.globalCompositeOperation = "lighter";
    g.fillStyle = mkScLin(g, 0, 38 * u, 0, 64 * u, ["rgba(255,240,200,0.28)", "rgba(255,240,200,0.06)"]);
    g.beginPath(); g.moveTo(lx - 1 * u, 37 * u); g.lineTo(lx + 2 * u, 40 * u); g.lineTo(lx + 14 * u, 64 * u); g.lineTo(lx - 14 * u, 64 * u); g.closePath(); g.fill();
    g.globalCompositeOperation = "source-over";
    o.lights.push({ x: lx, y: 58 * u, r: 22 * u, a: 1.2 });
    mkScSparkles(g, 0, 0, W, H, o, 14);
  },
};
// A glass cabinet with a light inside and items on velvet shelves.
function mkScCabinet(g, x, y, w, h, next, size, o) {
  const u = o.u;
  g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(x + u, y + u, w, h);
  g.fillStyle = mkScLin(g, x, 0, x + w, 0, ["#3a2416", "#6a4a32", "#3a2416"]); g.fillRect(x, y, w, h);
  const ix = x + 1.2 * u, iy = y + 1.2 * u, iw = w - 2.4 * u, ih = h - 2.4 * u;
  g.fillStyle = mkScLin(g, 0, iy, 0, iy + ih, ["#5a1e2e", "#3a1220"]); g.fillRect(ix, iy, iw, ih);
  g.fillStyle = mkScRad(g, x + w / 2, iy, 0, ih * 0.8, ["rgba(255,230,190,0.35)", "rgba(255,230,190,0)"]); g.fillRect(ix, iy, iw, ih);
  const rows = Math.max(1, Math.floor(ih / (size * 1.5)));
  for (let r = 1; r <= rows; r++) {
    const ys = iy + (ih * r) / rows - 0.8 * u;
    const n = Math.max(1, Math.floor(iw / (size * 1.1)));
    for (let i = 0; i < n; i++) mkScItem(g, next(), ix + (iw * (i + 0.5)) / n, ys - size * 0.45, size, o);
    g.fillStyle = "rgba(210,230,235,0.5)"; g.fillRect(ix, ys, iw, 0.5 * u);
  }
  g.fillStyle = "rgba(255,255,255,0.12)";
  g.beginPath(); g.moveTo(ix + iw * 0.1, iy); g.lineTo(ix + iw * 0.3, iy); g.lineTo(ix + iw * 0.05, iy + ih * 0.4); g.lineTo(ix, iy + ih * 0.3); g.closePath(); g.fill();
  o.lights.push({ x: x + w / 2, y: y + h * 0.3, r: w * 0.9, a: 0.5 });
}
// Little four-pointed glints.
function mkScSparkles(g, x, y, w, h, o, n) {
  const u = o.u, rand = o.rand;
  g.fillStyle = "rgba(255,255,255,0.9)";
  for (let i = 0; i < n; i++) {
    const sx = x + rand() * w, sy = y + rand() * h, r = (0.5 + rand()) * u;
    if (Math.abs(sx - o.cx) < o.fh) continue;
    g.beginPath(); g.moveTo(sx, sy - r * 2); g.quadraticCurveTo(sx, sy, sx + r * 2, sy); g.quadraticCurveTo(sx, sy, sx, sy + r * 2); g.quadraticCurveTo(sx, sy, sx - r * 2, sy); g.quadraticCurveTo(sx, sy, sx, sy - r * 2); g.fill();
  }
}

// The Dead Sea cosmetics shop: white shelves, a big photo of the sea, plants, a salt lamp.
MK_SC_KINDS.beauty = {
  indoor: true,
  grade: "#e2e8e6",
  hazeColor: "#f4f8f7",
  far(g, W, H, o) {
    const u = o.u;
    g.fillStyle = mkScLin(g, 0, 0, 0, H, ["#fbfaf6", "#e9ece8"]); g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(160,170,165,0.25)"; g.lineWidth = 0.3 * u;
    for (let x = 0; x < W; x += 16 * u) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    g.fillStyle = "#7fcfc8"; g.fillRect(0, 46 * u, W, 1.2 * u);
    // the big framed photo of the Dead Sea
    const pw = Math.min(56 * u, W * 0.6), px = o.cx - pw / 2, py = 5 * u, ph = 34 * u;
    g.fillStyle = "rgba(0,0,0,0.15)"; g.fillRect(px + u, py + u, pw, ph);
    g.fillStyle = "#f7f3ea"; g.fillRect(px, py, pw, ph);
    g.save(); g.beginPath(); g.rect(px + 1.8 * u, py + 1.8 * u, pw - 3.6 * u, ph - 3.6 * u); g.clip();
    const ix = px + 1.8 * u, iw = pw - 3.6 * u, iy = py + 1.8 * u, ih = ph - 3.6 * u;
    g.fillStyle = mkScLin(g, 0, iy, 0, iy + ih * 0.45, ["#cfe6ef", "#f4e6d3"]); g.fillRect(ix, iy, iw, ih);
    const sub = Object.assign({}, o, { rand: mkRand(o.seed + "photo") });
    g.save(); g.translate(ix, 0); mkScRidge(g, iw, iy + ih * 0.38, ih * 0.08, 2, "#c9a58a", iy + ih, sub); mkScRidge(g, iw, iy + ih * 0.45, ih * 0.05, 3, "#b48c74", iy + ih, sub); g.restore();
    g.fillStyle = mkScLin(g, 0, iy + ih * 0.5, 0, iy + ih, ["#7fd3cf", "#bdeee6"]); g.fillRect(ix, iy + ih * 0.5, iw, ih);
    g.fillStyle = "#f8f8f2";
    for (let i = 0; i < 6; i++) { mkEllipse(g, ix + iw * (0.1 + i * 0.16), iy + ih * (0.8 + (i % 2) * 0.06), iw * 0.05, ih * 0.03); g.fill(); }
    g.fillStyle = "#efe4cf"; g.fillRect(ix, iy + ih * 0.9, iw, ih * 0.1);
    g.restore();
    const next = mkScCycle(o.items, o.rand);
    mkScShelfRow(g, 0, W, 60 * u, next, 10 * u, o, MK_SC_WOODS.white);
    mkScShelfRow(g, 0, W, 77 * u, next, 11 * u, o, MK_SC_WOODS.white);
  },
  near(g, W, H, o) {
    const u = o.u, side = o.side;
    const next = mkScCycle(o.items, mkRand(o.seed + "side"));
    mkScShelfUnits(g, W, H, o, next, MK_SC_WOODS.white, [24, 44, 64, 82], 9.5);
    // plants and a glowing salt lamp on top
    mkScPlant(g, side * 0.3, 14 * u, 14 * u, "fern", o, "white");
    mkScPlant(g, W - side * 0.7, 14 * u, 11 * u, "succulent", o, "white");
    const lx = W - side * 0.25, ly = 14 * u;
    g.fillStyle = "#6a4a32"; g.fillRect(lx - 2.2 * u, ly - 1.2 * u, 4.4 * u, 1.2 * u);
    g.fillStyle = mkScRad(g, lx, ly - 4 * u, 0, 4 * u, ["#ffe0c8", "#f29a7a", "#d0644a"]);
    mkBlob(g, [[lx - 2.4 * u, ly - 1.2 * u], [lx - 2.6 * u, ly - 4 * u], [lx - 0.6 * u, ly - 7 * u], [lx + 1.6 * u, ly - 6 * u], [lx + 2.5 * u, ly - 3 * u], [lx + 2 * u, ly - 1.2 * u]]); g.fill();
    o.lights.push({ x: lx, y: ly - 4 * u, r: 16 * u, a: 0.8 });
    // rolled towels
    for (let i = 0; i < 3; i++) for (let k = 0; k <= i; k++) {
      const tx = side * 0.75 + (k - i / 2) * 3.6 * u, ty = 14 * u - (2 - i) * 3.2 * u - 1.8 * u;
      g.fillStyle = (i + k) % 2 ? "#9fdcd6" : "#ffffff"; mkEllipse(g, tx, ty, 1.8 * u, 1.6 * u); g.fill();
      g.strokeStyle = "rgba(0,80,80,0.2)"; g.lineWidth = 0.2 * u; mkEllipse(g, tx, ty, 0.9 * u, 0.8 * u); g.stroke();
    }
  },
};

// A kiosk: a glowing fridge of drinks, snacks on strips, beach things, a sunny window.
MK_SC_KINDS.kiosk = {
  indoor: true,
  far(g, W, H, o) {
    const u = o.u, rand = o.rand;
    mkScPlaster(g, 0, 0, W, H, o, o.country === "mx" ? "#f2b632" : o.country === "de" ? "#dfe8e4" : "#bfe6e0");
    // the window with the bright outside
    mkScWindow(g, o.cx - 22 * u, 10 * u, 44 * u, 28 * u, o, "shop", "#f4f0e6");
    // the drinks fridge (left of center)
    const fx = Math.max(2 * u, o.cx - o.fh - 26 * u), fw = 22 * u;
    g.fillStyle = "#d8dde0"; mkRoundRect(g, fx, 18 * u, fw, 70 * u, 1.5 * u); g.fill();
    g.fillStyle = mkScLin(g, 0, 20 * u, 0, 86 * u, ["#dff4ff", "#a8d8f0"]); g.fillRect(fx + 1.5 * u, 22 * u, fw - 3 * u, 62 * u);
    const bc = ["#e74c3c", "#f39c12", "#27ae60", "#2980b9", "#f1c40f", "#8e44ad"];
    for (let r = 0; r < 4; r++) {
      const sy = 36 * u + r * 15 * u;
      for (let x = fx + 2.6 * u; x < fx + fw - 2.6 * u; x += 2.8 * u) {
        const c = bc[Math.floor(rand() * bc.length)];
        g.fillStyle = mkScLin(g, x - u, 0, x + u, 0, [mkScLit(c, -0.2), mkScLit(c, 0.3), c]); mkRoundRect(g, x - 1 * u, sy - 8 * u, 2 * u, 8 * u, 0.6 * u); g.fill();
        g.fillStyle = "#f4f4f4"; g.fillRect(x - 0.5 * u, sy - 9.4 * u, 1 * u, 1.6 * u);
      }
      g.fillStyle = "#c8d0d4"; g.fillRect(fx + 1.5 * u, sy, fw - 3 * u, 0.6 * u);
    }
    g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(fx + 3 * u, 22 * u, 1.5 * u, 62 * u);
    o.lights.push({ x: fx + fw / 2, y: 50 * u, r: 30 * u, a: 0.6, cool: true });
    // snack strips hanging
    for (let s = 0; s < 3; s++) {
      const sx = o.cx + o.fh * 0.4 + s * 9 * u;
      g.fillStyle = "#c0c6ca"; g.fillRect(sx - 0.3 * u, 40 * u, 0.6 * u, 36 * u);
      for (let k = 0; k < 4; k++) {
        const c = bc[(s + k) % bc.length];
        g.fillStyle = mkScLin(g, sx - 3 * u, 0, sx + 3 * u, 0, [mkScLit(c, -0.15), mkScLit(c, 0.25), mkScLit(c, -0.1)]);
        g.beginPath(); g.moveTo(sx - 3 * u, 42 * u + k * 8.5 * u); g.lineTo(sx + 3 * u, 42 * u + k * 8.5 * u); g.lineTo(sx + 2.7 * u, 49 * u + k * 8.5 * u); g.lineTo(sx - 2.7 * u, 49 * u + k * 8.5 * u); g.closePath(); g.fill();
        g.fillStyle = "rgba(255,255,255,0.7)"; mkEllipse(g, sx, 45.5 * u + k * 8.5 * u, 1.4 * u, 1 * u); g.fill();
      }
    }
    const next = mkScCycle(o.items, o.rand);
    mkScShelfRow(g, 0, W, 80 * u, next, 11 * u, o, MK_SC_WOODS.white);
  },
  near(g, W, H, o) {
    const u = o.u, side = o.side, rand = o.rand;
    const next = mkScCycle(o.items, mkRand(o.seed + "side"));
    // hats, a swim ring and flip-flops hanging on the left
    for (let i = 0; i < Math.max(1, Math.floor(side / (12 * u))); i++) {
      const x = 6 * u + i * 12 * u;
      if (i % 2 === 0) { // a swim ring
        g.strokeStyle = "#ff6b6b"; g.lineWidth = 2.6 * u; mkEllipse(g, x, 28 * u, 4.2 * u, 4.2 * u); g.stroke();
        g.strokeStyle = "#ffffff"; g.setLineDash([2.2 * u, 2.2 * u]); mkEllipse(g, x, 28 * u, 4.2 * u, 4.2 * u); g.stroke(); g.setLineDash([]);
        g.strokeStyle = "#555"; g.lineWidth = 0.3 * u; g.beginPath(); g.moveTo(x, 12 * u); g.lineTo(x, 22.5 * u); g.stroke();
      } else mkScHang(g, x, 12 * u, 6 * u, next(), 9 * u, o);
    }
    // shelves of their things on both sides, low
    for (const s of [0, 1]) {
      const x0 = s ? W - side : 0;
      mkScShelfRow(g, x0 + u, x0 + side - u, 56 * u, next, 10 * u, o, MK_SC_WOODS.white);
      mkScShelfRow(g, x0 + u, x0 + side - u, 75 * u, next, 11 * u, o, MK_SC_WOODS.white);
    }
    // a postcard spinner on the right
    const px = W - side * 0.5;
    g.strokeStyle = "#9aa0a4"; g.lineWidth = 0.6 * u; g.beginPath(); g.moveTo(px, 14 * u); g.lineTo(px, 40 * u); g.stroke();
    for (let r = 0; r < 3; r++) for (let k = -1; k <= 1; k++) {
      const c = ["#7fd3cf", "#f6c26b", "#e88a8a", "#9ad07a"][(r + k + 4) % 4];
      g.fillStyle = "#ffffff"; g.fillRect(px + k * 4.6 * u - 2 * u, 16 * u + r * 8 * u, 4 * u, 6 * u);
      g.fillStyle = c; g.fillRect(px + k * 4.6 * u - 1.6 * u, 16.4 * u + r * 8 * u, 3.2 * u, 3.6 * u);
    }
    mkScAwning(g, W, o.awning[0], o.awning[1], o, 8);
    void rand;
  },
};

// The ticket booth: we look through its window at the cashier.
MK_SC_KINDS.booth = {
  indoor: true,
  hazeColor: "#fbeedd",
  far(g, W, H, o) {
    const u = o.u, n = o.night, rand = o.rand, c = o.country;
    // the little room: cream plaster above, painted boards below
    mkScPlaster(g, 0, 0, W, H, o, "#f1e4c8");
    mkScPlanks(g, 0, 50 * u, W, H, o, [c === "il" ? "#3f8f9a" : mkScLit(o.land.accent, 0.1), c === "il" ? "#2a6a72" : mkScLit(o.land.accent, -0.2), "#6fbac2"], 5);
    g.fillStyle = "#e8dcc0"; g.fillRect(0, 49 * u, W, 1.4 * u);
    // a window behind with the beach and the sea (Moab's mountains for Israel)
    const bw = Math.min(34 * u, W * 0.34), bx = Math.min(W - bw - 3 * u, o.cx + o.fh * 0.25), by = 12 * u, bh = 24 * u;
    g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip();
    g.fillStyle = mkScLin(g, 0, by, 0, by + bh, [mkScMix("#bfe0f0", "#16204a", n), mkScMix("#f7e8d0", "#3a3f6a", n)]); g.fillRect(bx, by, bw, bh);
    const sub = Object.assign({}, o, { rand: mkRand("boothview") });
    g.save(); g.translate(bx, 0);
    mkScRidge(g, bw, by + bh * 0.5, bh * 0.1, 2, mkScMix(c === "il" ? "#c9a58a" : "#7f9a8a", "#2a2c48", n * 0.7), by + bh, sub);
    g.restore();
    g.fillStyle = mkScLin(g, 0, by + bh * 0.58, 0, by + bh, [mkScMix("#7fd3cf", "#1a2448", n * 0.8), mkScMix("#c6efe8", "#2a3458", n * 0.8)]); g.fillRect(bx, by + bh * 0.58, bw, bh);
    g.fillStyle = mkScMix("#eadcbf", "#3a3f6a", n * 0.7); g.fillRect(bx, by + bh * 0.86, bw, bh);
    g.fillStyle = "#e0a030"; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(bx + bw * (0.2 + k * 0.3), by + bh * 0.7); g.lineTo(bx + bw * (0.2 + k * 0.3) + 3 * u, by + bh * 0.8); g.lineTo(bx + bw * (0.2 + k * 0.3) - 3 * u, by + bh * 0.8); g.fill(); }
    g.restore();
    g.strokeStyle = "#f8f4ea"; g.lineWidth = 1.2 * u; g.strokeRect(bx, by, bw, bh); g.beginPath(); g.moveTo(bx + bw / 2, by); g.lineTo(bx + bw / 2, by + bh); g.stroke();
    // a poster of someone floating in the sea, reading a newspaper
    const px = Math.max(3 * u, o.cx - o.fh - 24 * u), pw = 18 * u, py = 10 * u, ph = 24 * u;
    g.fillStyle = "rgba(0,0,0,0.2)"; g.fillRect(px + 0.8 * u, py + 0.8 * u, pw, ph);
    g.fillStyle = mkScLin(g, 0, py, 0, py + ph, ["#5fc8e0", "#2f8fc0"]); g.fillRect(px, py, pw, ph);
    g.fillStyle = "#ffd84a"; mkEllipse(g, px + pw * 0.72, py + ph * 0.22, pw * 0.13, pw * 0.13); g.fill();
    g.fillStyle = "#f4f2ea"; mkEllipse(g, px + pw * 0.45, py + ph * 0.62, pw * 0.28, ph * 0.05); g.fill();
    g.fillStyle = "#d9a27c"; mkEllipse(g, px + pw * 0.2, py + ph * 0.58, pw * 0.07, pw * 0.07); g.fill();
    g.fillStyle = "#ffffff"; g.fillRect(px + pw * 0.3, py + ph * 0.5, pw * 0.22, ph * 0.1);
    g.fillStyle = "#f4ead2"; g.fillRect(px, py + ph * 0.82, pw, ph * 0.18);
    g.fillStyle = "#c0392b"; for (let k = 0; k < 3; k++) g.fillRect(px + pw * 0.15, py + ph * (0.86 + k * 0.04), pw * (0.7 - k * 0.15), ph * 0.02);
    // a clock and a calendar
    const kx = o.cx - 2 * u;
    g.fillStyle = "#fbfbf7"; mkEllipse(g, kx, 7 * u, 3.6 * u, 3.6 * u); g.fill(); g.strokeStyle = "#3a3a3a"; g.lineWidth = 0.6 * u; g.stroke();
    g.beginPath(); g.moveTo(kx, 7 * u); g.lineTo(kx, 4.6 * u); g.moveTo(kx, 7 * u); g.lineTo(kx + 1.6 * u, 7.6 * u); g.stroke();
    const cx0 = px + pw + 3 * u;
    if (cx0 + 11 * u < bx) { g.fillStyle = "#ffffff"; g.fillRect(cx0, 14 * u, 11 * u, 14 * u); g.fillStyle = "#c0392b"; g.fillRect(cx0, 14 * u, 11 * u, 3 * u);
      g.fillStyle = "rgba(60,60,60,0.4)"; for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) g.fillRect(cx0 + 1.2 * u + k * 2.5 * u, 19 * u + r * 2.2 * u, 1.3 * u, 1.2 * u); }
    // a shelf: ticket rolls, a cash box, a desk fan, a radio, their things
    const sy = 46 * u;
    mkScBoard(g, 0, sy, W, 1.6 * u, MK_SC_WOODS.oak, o);
    const next = mkScCycle(o.items, rand);
    for (let i = 0; i < 4; i++) {
      const tx = 4 * u + i * 5.5 * u, tc = ["#f4d03f", "#7fd3cf", "#f19a9a", "#a8e08a"][i];
      g.fillStyle = mkScLin(g, tx - 2.4 * u, 0, tx + 2.4 * u, 0, [mkScLit(tc, -0.2), mkScLit(tc, 0.2), tc]); g.fillRect(tx - 2.4 * u, sy - 3.6 * u, 4.8 * u, 3.6 * u);
      g.fillStyle = mkScLit(tc, 0.3); mkEllipse(g, tx, sy - 3.6 * u, 2.4 * u, 0.7 * u); g.fill(); g.fillStyle = "#8a6a45"; mkEllipse(g, tx, sy - 3.6 * u, 0.6 * u, 0.25 * u); g.fill();
    }
    const fx = W - 10 * u; // the fan
    g.fillStyle = "#5a6a72"; g.fillRect(fx - 0.5 * u, sy - 5 * u, u, 5 * u); mkEllipse(g, fx, sy - 0.4 * u, 2.6 * u, 0.6 * u); g.fill();
    g.fillStyle = "rgba(220,235,240,0.7)"; mkEllipse(g, fx, sy - 8.5 * u, 4 * u, 4 * u); g.fill();
    g.strokeStyle = "#5a6a72"; g.lineWidth = 0.3 * u; mkEllipse(g, fx, sy - 8.5 * u, 4 * u, 4 * u); g.stroke();
    for (let k = 0; k < 3; k++) { g.fillStyle = "rgba(120,140,150,0.6)"; mkEllipse(g, fx + Math.cos(k * 2.1) * 2 * u, sy - 8.5 * u + Math.sin(k * 2.1) * 2 * u, 1.8 * u, 0.9 * u, k * 2.1); g.fill(); }
    const rx = W - 22 * u; // the radio
    g.fillStyle = "#b5432f"; mkRoundRect(g, rx - 4 * u, sy - 5 * u, 8 * u, 5 * u, 1 * u); g.fill();
    g.fillStyle = "#f0e6cc"; mkEllipse(g, rx - 1.6 * u, sy - 2.5 * u, 1.5 * u, 1.5 * u); g.fill(); g.fillStyle = "#3a3a3a"; g.fillRect(rx + 0.8 * u, sy - 3.6 * u, 2.4 * u, 0.4 * u);
    for (let i = 0; i < 3; i++) mkScItem(g, next(), 30 * u + i * 9 * u, sy - 4 * u, 8 * u, o);
  },
  near(g, W, H, o) {
    const u = o.u, frame = o.country === "il" ? "#2f6fa3" : o.land.accent;
    // the booth's outside wall around the window
    const ix = 6 * u, iy = 14 * u, iw = W - 12 * u, ih = H;
    g.save(); g.beginPath(); g.rect(0, 0, W, H); g.rect(ix, iy, iw, ih); g.clip("evenodd");
    mkScPlaster(g, 0, 0, W, H, o, "#f5eedf");
    g.fillStyle = frame; g.fillRect(0, 0, W, 2 * u);
    for (let x = 0; x < W; x += 6 * u) { g.fillStyle = (x / (6 * u)) % 2 ? "#ffffff" : frame; g.fillRect(x, 2 * u, 6 * u, 1.6 * u); }
    g.restore();
    // the window frame: thick, painted, with a shadow inside
    g.fillStyle = mkScLin(g, 0, iy, 0, iy + 4 * u, ["rgba(30,20,10,0.35)", "rgba(30,20,10,0)"]); g.fillRect(ix, iy, iw, 4 * u);
    g.fillStyle = mkScLin(g, ix, 0, ix + 3 * u, 0, ["rgba(30,20,10,0.3)", "rgba(30,20,10,0)"]); g.fillRect(ix, iy, 3 * u, H);
    g.strokeStyle = frame; g.lineWidth = 2.6 * u; g.strokeRect(ix, iy, iw, ih);
    g.strokeStyle = mkScLit(frame, 0.35); g.lineWidth = 0.5 * u; g.strokeRect(ix - 1 * u, iy - 1 * u, iw + 2 * u, ih);
    // the sign above: a ticket and waves
    const sx = o.cx, sy = 8.4 * u, sw = Math.min(34 * u, W * 0.5);
    g.fillStyle = "rgba(0,0,0,0.2)"; mkRoundRect(g, sx - sw / 2 + 0.5 * u, sy - 4.4 * u + 0.7 * u, sw, 8.8 * u, 1.4 * u); g.fill();
    g.fillStyle = mkScLin(g, 0, sy - 4.4 * u, 0, sy + 4.4 * u, [mkScLit(frame, 0.15), mkScLit(frame, -0.15)]); mkRoundRect(g, sx - sw / 2, sy - 4.4 * u, sw, 8.8 * u, 1.4 * u); g.fill();
    g.fillStyle = "#f4d03f";
    g.beginPath(); g.moveTo(sx - 11 * u, sy - 2.6 * u); g.lineTo(sx - 1 * u, sy - 2.6 * u); g.arc(sx - 1 * u, sy, 1 * u, -Math.PI / 2, Math.PI / 2, true); g.lineTo(sx - 11 * u, sy + 2.6 * u); g.arc(sx - 11 * u, sy, 1 * u, Math.PI / 2, -Math.PI / 2, true); g.fill();
    g.strokeStyle = "rgba(160,110,20,0.7)"; g.setLineDash([0.5 * u, 0.5 * u]); g.lineWidth = 0.3 * u; g.beginPath(); g.moveTo(sx - 4 * u, sy - 2.4 * u); g.lineTo(sx - 4 * u, sy + 2.4 * u); g.stroke(); g.setLineDash([]);
    g.strokeStyle = "#ffffff"; g.lineWidth = 0.7 * u;
    for (let k = 0; k < 2; k++) { g.beginPath(); for (let x = 0; x <= 10; x++) { const px = sx + 2 * u + x * u, py = sy - 1.2 * u + k * 2.4 * u + Math.sin(x * 1.2) * 0.6 * u; if (!x) g.moveTo(px, py); else g.lineTo(px, py); } g.stroke(); }
    // the glass: a faint tint and reflections in the corners (the face stays clear)
    g.fillStyle = "rgba(200,230,240,0.08)"; g.fillRect(ix, iy, iw, ih);
    g.fillStyle = "rgba(255,255,255,0.22)";
    g.beginPath(); g.moveTo(ix, iy + ih * 0.12); g.lineTo(ix + iw * 0.1, iy); g.lineTo(ix + iw * 0.17, iy); g.lineTo(ix, iy + ih * 0.22); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(ix, iy + ih * 0.27); g.lineTo(ix + iw * 0.2, iy); g.lineTo(ix + iw * 0.22, iy); g.lineTo(ix, iy + ih * 0.3); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(ix + iw, iy + ih * 0.3); g.lineTo(ix + iw * 0.86, iy + ih * 0.78); g.lineTo(ix + iw * 0.83, iy + ih * 0.78); g.lineTo(ix + iw, iy + ih * 0.2); g.closePath(); g.fill();
    // the round speaking grille, an "open" sticker
    const gx = ix + Math.max(6 * u, iw * 0.08), gy = iy + 34 * u;
    g.fillStyle = "rgba(205,215,220,0.8)"; mkEllipse(g, gx, gy, 4 * u, 4 * u); g.fill(); g.strokeStyle = "rgba(120,130,140,0.8)"; g.lineWidth = 0.4 * u; g.stroke();
    g.fillStyle = "rgba(60,70,80,0.7)";
    for (let a = 0; a < 3; a++) for (let k = 0; k < 6 + a * 4; k++) { const ang = (k / (6 + a * 4)) * Math.PI * 2; mkEllipse(g, gx + Math.cos(ang) * a * 1.2 * u, gy + Math.sin(ang) * a * 1.2 * u, 0.3 * u, 0.3 * u); g.fill(); }
    const ox = ix + iw - Math.max(6 * u, iw * 0.08), oy = iy + 6 * u;
    g.fillStyle = "#3fae5a"; mkEllipse(g, ox, oy, 3.2 * u, 3.2 * u); g.fill();
    g.strokeStyle = "#ffffff"; g.lineWidth = 0.5 * u; mkEllipse(g, ox, oy, 2.2 * u, 2.2 * u); g.stroke();
    g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox, oy - 1.4 * u); g.moveTo(ox, oy); g.lineTo(ox + 1 * u, oy + 0.4 * u); g.stroke();
    mkScBulb(g, o.cx + o.fh + 4 * u, iy, iy + 4 * u, 1.2 * u, o);
  },
};
// Outdoors in the hills / the forest: pines, far hills (Jerusalem far away), a log pile.
MK_SC_KINDS.forest = {
  hazeColor: "#e6eee6",
  far(g, W, H, o) {
    const u = o.u, c = o.country;
    mkScSky(g, W, 0, 62 * u, o, c === "us" ? ["#a9c4d8", "#e7eef0"] : ["#9fd0ef", "#fdf1d8"]);
    const hz = o.night > 0.4 ? "#4a5478" : "#c9d8d6";
    o.hazeColor0 = hz;
    if (c === "us") { // a snowy mountain far away
      g.fillStyle = mkScMix("#b8c4d0", hz, 0.3); g.beginPath(); g.moveTo(W * 0.45, 52 * u); g.lineTo(W * 0.7, 18 * u); g.lineTo(W * 0.98, 52 * u); g.fill();
      g.fillStyle = "#f4f6f8"; g.beginPath(); g.moveTo(W * 0.64, 26 * u); g.lineTo(W * 0.7, 18 * u); g.lineTo(W * 0.77, 27 * u); g.lineTo(W * 0.72, 25 * u); g.lineTo(W * 0.68, 28 * u); g.fill();
    } else if (c === "mx") {
      g.fillStyle = mkScMix("#a8a0b0", hz, 0.3); g.beginPath(); g.moveTo(W * 0.5, 52 * u); g.lineTo(W * 0.68, 22 * u); g.lineTo(W * 0.74, 22 * u); g.lineTo(W * 0.95, 52 * u); g.fill();
      g.fillStyle = "#f4f6f8"; g.beginPath(); g.moveTo(W * 0.64, 28 * u); g.lineTo(W * 0.68, 22 * u); g.lineTo(W * 0.74, 22 * u); g.lineTo(W * 0.78, 28 * u); g.fill();
    }
    const far = mkScRidge(g, W, 44 * u, 4 * u, 2, mkScMix("#a9b79a", hz, 0.45), H, o, c === "il");
    if (c === "il") { // Jerusalem far away on the hill: houses of cream stone and a golden dome
      const jx = W * 0.72, jy = far[Math.round(0.72 * 40)][1];
      const rand = o.rand;
      for (let i = 0; i < 16; i++) { g.fillStyle = mkScMix(["#eadcbf", "#e2d0ae", "#f0e6d0"][i % 3], hz, 0.35); const bw = (1.5 + rand() * 2.5) * u, bh = (1 + rand() * 3) * u; g.fillRect(jx - 14 * u + rand() * 28 * u, jy - bh + 0.8 * u, bw, bh); }
      g.fillStyle = mkScMix("#d9a93a", hz, 0.25); g.beginPath(); g.arc(jx, jy - 2.2 * u, 1.6 * u, Math.PI, 0); g.fill();
      g.fillStyle = mkScMix("#eadcbf", hz, 0.35); g.fillRect(jx - 1.8 * u, jy - 2.2 * u, 3.6 * u, 2.4 * u); g.fillRect(jx + 8 * u, jy - 6 * u, 1.2 * u, 6 * u);
    }
    mkScRidge(g, W, 50 * u, 3 * u, 3, mkScMix("#8c9f78", hz, 0.3), H, o, c === "il");
    // a line of trees on the far slope, then nearer ones
    const style = c === "us" ? "fir" : c === "il" ? "aleppo" : c === "de" ? "pine" : "pine";
    o.hazeColor = hz;
    for (let x = -4 * u; x < W + 4 * u; x += 5 * u) mkScTree(g, x + o.rand() * 3 * u, 56 * u, (10 + o.rand() * 5) * u, style, o, 0.45);
    mkScRidge(g, W, 60 * u, 2 * u, 2, c === "il" ? "#9a9a62" : "#7f9a5a", H, o);
    for (let x = -6 * u; x < W + 6 * u; x += 12 * u) mkScTree(g, x + o.rand() * 6 * u, 66 * u, (24 + o.rand() * 10) * u, o.rand() < 0.25 && c === "il" ? "olive" : style, o, 0.18);
    // the ground and a dirt path
    g.fillStyle = mkScLin(g, 0, 64 * u, 0, H, [c === "il" ? "#b8a873" : "#8aa25f", c === "il" ? "#8f7f52" : "#5f7a3f"]); g.fillRect(0, 64 * u, W, H);
    g.fillStyle = "#cdb48a"; g.beginPath(); g.moveTo(o.cx - 2 * u, 64 * u); g.quadraticCurveTo(o.cx + 10 * u, 78 * u, o.cx - 20 * u, H); g.lineTo(o.cx + 22 * u, H); g.quadraticCurveTo(o.cx + 14 * u, 78 * u, o.cx + 2 * u, 64 * u); g.closePath(); g.fill();
    mkScMeadow(g, 0, W, 64 * u, H, o, c === "il" ? ["#e0242c", "#e0242c", "#f4e04a"] : ["#f4e04a", "#ffffff", "#b38ad8"]);
  },
  near(g, W, H, o) {
    const u = o.u, side = o.side, c = o.country, rand = o.rand;
    // a big tree trunk on the left, its branches over the top
    const tx = side * 0.3;
    g.fillStyle = mkScLin(g, tx - 4 * u, 0, tx + 4 * u, 0, ["#4a3424", "#8a6a4a", "#5a4030"]);
    g.beginPath(); g.moveTo(tx - 3 * u, H); g.quadraticCurveTo(tx - 1 * u, 50 * u, tx - 2.4 * u, 0); g.lineTo(tx + 2.6 * u, 0); g.quadraticCurveTo(tx + 1.5 * u, 50 * u, tx + 3.6 * u, H); g.closePath(); g.fill();
    g.strokeStyle = "rgba(30,20,10,0.4)"; g.lineWidth = 0.35 * u;
    for (let y = 4 * u; y < H; y += 3 * u) { g.beginPath(); g.moveTo(tx - 2.5 * u, y); g.quadraticCurveTo(tx, y + 1.2 * u, tx + 2.8 * u, y + rand() * u); g.stroke(); }
    const leaf = c === "us" ? ["#22402e", "#3f6a4a"] : c === "il" ? ["#33502c", "#7a9a50"] : ["#2f4f2c", "#6f9a4a"];
    mkScCanopy(g, -10 * u, -6 * u, side + 26 * u, 24 * u, leaf, o, c === "us");
    mkScCanopy(g, W - side * 0.8, -8 * u, side, 18 * u, leaf, o, c === "us");
    // a lantern hung on the trunk
    mkScLantern(g, tx + 6 * u, 26 * u, 30 * u, 1.6 * u, o);
    // the wood yard on the right: a log pile, a stump with an axe, their things on the stump
    const lw = Math.min(side * 0.9, 40 * u);
    mkScLogPile(g, W - side + (side - lw) / 2, 75 * u, lw, o);
    const sx = side * 0.62, sy = 75 * u, sw = Math.min(side * 0.5, 22 * u);
    g.fillStyle = mkScLin(g, sx - sw / 2, 0, sx + sw / 2, 0, ["#5a3e28", "#8a6444", "#4a3020"]); g.fillRect(sx - sw / 2, sy - 9 * u, sw, 9 * u);
    g.fillStyle = mkScRad(g, sx, sy - 9 * u, 0, sw / 2, ["#f0cb98", "#d9a86c", "#b07a45"]); mkEllipse(g, sx, sy - 9 * u, sw / 2, sw * 0.14); g.fill();
    g.strokeStyle = "rgba(120,80,40,0.5)"; g.lineWidth = 0.25 * u; for (let k = 1; k < 4; k++) { mkEllipse(g, sx, sy - 9 * u, (sw / 2) * k * 0.25, sw * 0.14 * k * 0.25); g.stroke(); }
    const next = mkScCycle(o.items, mkRand(o.seed + "stump"));
    mkScItem(g, next(), sx - sw * 0.2, sy - 9 * u - sw * 0.16, sw * 0.42, o);
    mkScItem(g, next(), sx + sw * 0.22, sy - 9 * u - sw * 0.14, sw * 0.38, o);
    // the axe stuck in a log by the pile
    const ax = W - side * 0.12, ay = 66 * u;
    g.strokeStyle = "#a0703f"; g.lineWidth = 1 * u; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax - 6 * u, ay - 9 * u); g.stroke();
    g.fillStyle = "#8a9399"; g.beginPath(); g.moveTo(ax - 1 * u, ay - 1 * u); g.lineTo(ax + 2.4 * u, ay - 2.8 * u); g.lineTo(ax + 2.8 * u, ay + 1.2 * u); g.closePath(); g.fill();
    // grass and flowers in front
    mkScMeadow(g, 0, W, 74 * u, H, o, c === "il" ? ["#e0242c", "#e0242c", "#ffffff"] : ["#f4e04a", "#ffffff"]);
    // sunbeams through the trees
    if (o.night < 0.5) {
      g.globalCompositeOperation = "lighter";
      for (let i = 0; i < 4; i++) {
        const x0 = W * (0.05 + i * 0.12);
        g.fillStyle = mkScLin(g, x0, 0, x0 + 30 * u, 90 * u, [`rgba(255,240,190,${0.12 * (1 - o.night * 2)})`, "rgba(255,240,190,0)"]);
        g.beginPath(); g.moveTo(x0, 0); g.lineTo(x0 + 4 * u, 0); g.lineTo(x0 + 40 * u, 95 * u); g.lineTo(x0 + 28 * u, 95 * u); g.closePath(); g.fill();
      }
      g.globalCompositeOperation = "source-over";
    } else { // fireflies
      for (let i = 0; i < 14; i++) { const fx = rand() * W, fy = (50 + rand() * 30) * u; if (Math.abs(fx - o.cx) < o.fh) continue; g.fillStyle = "#fff7a0"; mkEllipse(g, fx, fy, 0.35 * u, 0.35 * u); g.fill(); o.lights.push({ x: fx, y: fy, r: 3 * u, a: 0.8 }); }
    }
  },
};

// The Dead Sea beach (or each country's sea): far mountains, the water, salt, a parasol.
MK_SC_KINDS.sea = {
  hazeColor: "#f3ece0",
  far(g, W, H, o) {
    const u = o.u, c = o.country, rand = o.rand, n = o.night;
    const sky = { il: ["#cfe6ef", "#f7ead8"], mx: ["#6fc3f0", "#d9f1fb"], us: ["#b7c8d6", "#e9edf0"], de: ["#a9cbe6", "#eef4f6"] }[c];
    mkScSky(g, W, 0, 50 * u, o, sky);
    const hz = n > 0.4 ? "#4a5478" : sky[1];
    if (c === "il") { // the mountains of Moab, pink and hazy
      mkScRidge(g, W, 34 * u, 5 * u, 1.5, mkScMix("#c9a58a", hz, 0.35), 50 * u, o);
      mkScRidge(g, W, 40 * u, 3 * u, 2.5, mkScMix("#b48c74", hz, 0.2), 50 * u, o);
    } else if (c === "us") {
      mkScRidge(g, W, 36 * u, 6 * u, 3, mkScMix("#8796a8", hz, 0.3), 50 * u, o);
      g.fillStyle = mkScA("#f4f6f8", 0.8); for (let i = 0; i < 5; i++) { const px = W * (0.1 + i * 0.2); g.beginPath(); g.moveTo(px - 3 * u, 33 * u); g.lineTo(px, 30 * u); g.lineTo(px + 3 * u, 33 * u); g.fill(); }
      mkScRidge(g, W, 44 * u, 2 * u, 4, "#3f5a48", 50 * u, o);
    } else if (c === "mx") {
      mkScRidge(g, W, 44 * u, 3 * u, 1.2, mkScMix("#4f8a4a", hz, 0.3), 50 * u, o);
    } else {
      mkScRidge(g, W, 45 * u, 1.6 * u, 3, mkScMix("#3f6a48", hz, 0.3), 50 * u, o);
    }
    // the water
    const water = { il: ["#8fd8d2", "#c6efe8"], mx: ["#2f8fd0", "#5fd0e0"], us: ["#6f8ea4", "#9ab4c4"], de: ["#4f8fb8", "#8ec0d8"] }[c];
    g.fillStyle = mkScLin(g, 0, 48 * u, 0, 68 * u, [mkScMix(water[0], "#1a2448", n * 0.8), mkScMix(water[1], "#2a3458", n * 0.8)]); g.fillRect(0, 48 * u, W, 22 * u);
    g.strokeStyle = `rgba(255,255,255,${0.35 * (1 - n * 0.6)})`; g.lineWidth = 0.3 * u;
    for (let i = 0; i < 40; i++) { const wx = rand() * W, wy = (49 + rand() * 18) * u, wl = (1 + rand() * 3) * u * (0.5 + (wy / u - 48) / 18); g.beginPath(); g.moveTo(wx, wy); g.lineTo(wx + wl, wy); g.stroke(); }
    if (n > 0.4) { g.fillStyle = `rgba(255,250,220,${0.4 * n})`; for (let i = 0; i < 10; i++) g.fillRect(W * 0.82 - (2 - i * 0.2) * u, (50 + i * 1.6) * u, (4 - i * 0.3) * u, 0.4 * u); }
    if (c === "il") {
      // white salt islands and people floating, reading newspapers
      for (let i = 0; i < 7; i++) {
        const sx = rand() * W, sy = (57 + rand() * 9) * u, sw = (2 + rand() * 4) * u;
        g.fillStyle = "#fbfbf6"; mkBlob(g, [[sx - sw, sy], [sx - sw * 0.6, sy - sw * 0.3], [sx, sy - sw * 0.45], [sx + sw * 0.7, sy - sw * 0.25], [sx + sw, sy], [sx, sy + sw * 0.12]]); g.fill();
        g.fillStyle = "rgba(255,255,255,0.4)"; mkEllipse(g, sx, sy + sw * 0.2, sw, sw * 0.15); g.fill();
      }
      for (let i = 0; i < 4; i++) {
        const fx = W * (0.1 + i * 0.25) + rand() * 6 * u, fy = (52 + rand() * 6) * u;
        if (Math.abs(fx - o.cx) < o.fh * 0.6) continue;
        g.fillStyle = ["#e74c3c", "#2980b9", "#f39c12", "#27ae60"][i]; mkEllipse(g, fx, fy, 2.2 * u, 0.6 * u); g.fill();
        g.fillStyle = "#d9a27c"; mkEllipse(g, fx - 2.4 * u, fy - 0.5 * u, 0.7 * u, 0.7 * u); g.fill();
        g.fillStyle = "#f4f2ea"; g.fillRect(fx - 1.6 * u, fy - 2.2 * u, 2.4 * u, 1.6 * u);
      }
    } else if (c === "us") { // a ferry
      const fx = W * 0.7, fy = 52 * u;
      g.fillStyle = "#f4f4f0"; g.fillRect(fx - 7 * u, fy - 2 * u, 14 * u, 2 * u); g.fillRect(fx - 4 * u, fy - 4 * u, 8 * u, 2 * u);
      g.fillStyle = "#2f7a4a"; g.fillRect(fx - 7 * u, fy - 0.6 * u, 14 * u, 0.6 * u);
    } else if (c === "de") { // sailboats
      for (let i = 0; i < 3; i++) { const fx = W * (0.15 + i * 0.32), fy = (51 + i * 2) * u; g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx, fy - 6 * u); g.lineTo(fx + 3.5 * u, fy); g.fill(); g.fillStyle = "#8a5a35"; g.fillRect(fx - 2 * u, fy, 6 * u, 0.8 * u); }
    }
    // the beach
    const sand = { il: ["#e6d8bd", "#cdb894"], mx: ["#f2deb0", "#e2c68e"], us: ["#b8ab98", "#9a8c78"], de: ["#efe4c8", "#ddcfa8"] }[c];
    g.fillStyle = mkScLin(g, 0, 66 * u, 0, H, sand); g.beginPath(); g.moveTo(0, 68 * u); g.quadraticCurveTo(W * 0.5, 63 * u, W, 67 * u); g.lineTo(W, H); g.lineTo(0, H); g.fill();
    if (c === "il") { g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 1.2 * u; g.beginPath(); g.moveTo(0, 67.6 * u); g.quadraticCurveTo(W * 0.5, 62.6 * u, W, 66.6 * u); g.stroke(); }
    g.fillStyle = "rgba(120,100,70,0.25)";
    for (let i = 0; i < 80; i++) { mkEllipse(g, rand() * W, (68 + rand() * 30) * u, 0.3 * u, 0.2 * u); g.fill(); }
  },
  near(g, W, H, o) {
    const u = o.u, side = o.side, c = o.country, rand = o.rand;
    // the parasol on the left (straw for Israel and Mexico, striped elsewhere)
    const px = side * 0.45;
    g.strokeStyle = "#8a6a48"; g.lineWidth = 1.2 * u; g.beginPath(); g.moveTo(px, 10 * u); g.lineTo(px, 82 * u); g.stroke();
    g.fillStyle = "rgba(60,40,20,0.2)"; mkEllipse(g, px + 4 * u, 82 * u, 14 * u, 2.4 * u); g.fill();
    if (c === "il" || c === "mx") {
      g.fillStyle = mkScLin(g, 0, 2 * u, 0, 16 * u, ["#e6c985", "#b8934f"]);
      g.beginPath(); g.moveTo(px, 2 * u); g.lineTo(px + side * 0.6, 15 * u); g.lineTo(px - side * 0.6, 15 * u); g.closePath(); g.fill();
      g.strokeStyle = "rgba(120,90,40,0.6)"; g.lineWidth = 0.3 * u;
      for (let k = -8; k <= 8; k++) { g.beginPath(); g.moveTo(px, 2 * u); g.lineTo(px + (k / 8) * side * 0.6, 15 * u + rand() * 2 * u); g.stroke(); }
      for (let k = -14; k <= 14; k++) { g.beginPath(); g.moveTo(px + (k / 14) * side * 0.6, 15 * u); g.lineTo(px + (k / 14) * side * 0.6 + (rand() - 0.5) * u, (16.5 + rand() * 1.5) * u); g.stroke(); }
    } else {
      const cols = [o.awning[0], "#ffffff"];
      for (let k = 0; k < 8; k++) {
        g.fillStyle = cols[k % 2]; g.beginPath(); g.moveTo(px, 3 * u);
        g.lineTo(px - side * 0.6 + (k * side * 1.2) / 8, 14 * u); g.quadraticCurveTo(px - side * 0.6 + ((k + 0.5) * side * 1.2) / 8, 16 * u, px - side * 0.6 + ((k + 1) * side * 1.2) / 8, 14 * u); g.closePath(); g.fill();
      }
    }
    // on the right: a shower (Israel), a palm (Mexico), driftwood (Seattle), a beach basket chair (Berlin / the Baltic)
    const rx = W - side * 0.5;
    if (c === "il") {
      g.strokeStyle = "#c8d0d4"; g.lineWidth = 1.2 * u; g.beginPath(); g.moveTo(rx, 82 * u); g.lineTo(rx, 22 * u); g.lineTo(rx - 6 * u, 22 * u); g.stroke();
      g.fillStyle = "#9aa3a8"; mkEllipse(g, rx - 6 * u, 23 * u, 2 * u, 0.8 * u); g.fill();
      g.strokeStyle = "rgba(200,235,255,0.7)"; g.lineWidth = 0.3 * u;
      for (let k = 0; k < 10; k++) { const dx = rx - 7.5 * u + rand() * 3 * u; g.beginPath(); g.moveTo(dx, 25 * u + rand() * 10 * u); g.lineTo(dx, 27 * u + rand() * 14 * u); g.stroke(); }
    } else if (c === "mx") mkScTree(g, rx, 84 * u, 70 * u, "palm", o);
    else if (c === "de") {
      g.fillStyle = mkScLin(g, rx - 9 * u, 0, rx + 9 * u, 0, ["#b8935a", "#e6c98a", "#b8935a"]); mkRoundRect(g, rx - 9 * u, 54 * u, 18 * u, 28 * u, 3 * u); g.fill();
      for (let k = 0; k < 5; k++) { g.fillStyle = k % 2 ? "#ffffff" : "#2f6fb3"; g.fillRect(rx - 8 * u + k * 3.2 * u, 56 * u, 3.2 * u, 10 * u); }
      g.fillStyle = "#2a2420"; g.fillRect(rx - 7 * u, 66 * u, 14 * u, 4 * u);
    } else { g.fillStyle = mkScLin(g, 0, 74 * u, 0, 80 * u, ["#c9bba4", "#8f826e"]); mkRoundRect(g, W - side, 74 * u, side * 0.9, 5 * u, 2.5 * u); g.fill(); }
    // a towel on the sand with their things
    const tx = W - side * 0.55, ty = 74 * u, tw = Math.min(side * 0.85, 34 * u);
    g.fillStyle = o.awning[0]; g.beginPath(); g.moveTo(tx - tw / 2, ty); g.lineTo(tx + tw / 2, ty); g.lineTo(tx + tw / 2 - 2 * u, ty - 6 * u); g.lineTo(tx - tw / 2 + 2 * u, ty - 6 * u); g.closePath(); g.fill();
    g.fillStyle = o.awning[1]; for (let k = 0; k < 3; k++) g.fillRect(tx - tw / 2 + 1 * u + k * 0.1, ty - 5 * u + k * 2 * u, tw - 2 * u, 0.7 * u);
    const next = mkScCycle(o.items, mkRand(o.seed + "towel"));
    mkScItem(g, next(), tx - tw * 0.22, ty - 7 * u, tw * 0.34, o); mkScItem(g, next(), tx + tw * 0.2, ty - 6.6 * u, tw * 0.3, o);
    mkScItem(g, next(), side * 0.22, 68 * u, Math.min(side * 0.4, 14 * u), o);
  },
};

// An alley: stone walls, steps, an arch, plants, laundry, a cat.
MK_SC_KINDS.street = {
  far(g, W, H, o) {
    const u = o.u, c = o.country, rand = o.rand, L = o.land;
    const vy = 44 * u, ew = Math.max(18 * u, Math.min(W * 0.2, o.fh * 0.95)), ex0 = o.cx - ew, ex1 = o.cx + ew, top = 8 * u, floor = 60 * u;
    mkScSky(g, W, 0, 30 * u, o);
    // the house at the end of the alley (flat, far)
    mkScWall(g, ex0 - u, top, ew * 2 + 2 * u, floor - top + u, o);
    const dx = o.cx;
    g.fillStyle = mkScLin(g, dx - 10 * u, 0, dx + 10 * u, 0, ["#4a3828", "#7a6044"]);
    g.beginPath(); g.moveTo(dx - 8 * u, floor); g.lineTo(dx - 8 * u, 32 * u); g.arc(dx, 32 * u, 8 * u, Math.PI, 0); g.lineTo(dx + 8 * u, floor); g.closePath(); g.fill();
    g.strokeStyle = c === "il" ? "#d9c08e" : mkScLit(L.accent, 0.2); g.lineWidth = 1.2 * u; g.stroke();
    for (let k = 0; k < 5; k++) {
      const sy = floor - k * 3 * u, sw = 9 * u - k * 0.5 * u, sc = c === "il" ? "#e3d2b4" : "#bdb6aa";
      g.fillStyle = mkScLin(g, 0, sy - 3 * u, 0, sy, [mkScLit(sc, 0.12), mkScLit(sc, -0.2)]); g.fillRect(dx - sw, sy - 3 * u, sw * 2, 3 * u);
    }
    mkScPlant(g, dx - 7 * u, floor - 12 * u, 7 * u, "geranium", o, c === "il" ? "tin" : "terracotta");
    mkScCat(g, dx + 4 * u, floor - 9 * u, 4 * u, o);
    // the two side walls going away from us
    const stones = c === "il" ? null : c;
    mkScSideWall(g, 0, ex0, -14 * u, top, 104 * u, floor, o, stones);
    mkScSideWall(g, W, ex1, -14 * u, top, 104 * u, floor, o, stones);
    // a blue door on the left wall, a shuttered window on the right wall
    const at = (xN, xF, yTN, yTF, yBN, yBF, s0, s1, f0, f1) => { // a quad on a side wall: s = along the wall, f = height (0 top, 1 bottom)
      const P = (s, f) => { const x = xN + (xF - xN) * s, yt = yTN + (yTF - yTN) * s, yb = yBN + (yBF - yBN) * s; return [x, yt + (yb - yt) * f]; };
      return [P(s0, f0), P(s1, f0), P(s1, f1), P(s0, f1)];
    };
    const quad = (q, fill) => { g.beginPath(); g.moveTo(q[0][0], q[0][1]); for (let i = 1; i < 4; i++) g.lineTo(q[i][0], q[i][1]); g.closePath(); g.fillStyle = fill; g.fill(); };
    const door = at(0, ex0, -14 * u, top, 104 * u, floor, 0.55, 0.72, 0.42, 1);
    quad(at(0, ex0, -14 * u, top, 104 * u, floor, 0.53, 0.74, 0.39, 1), c === "il" ? "#c9b48a" : mkScLit(L.accent, 0.3));
    quad(door, mkScLin(g, door[0][0], 0, door[1][0], 0, [mkScLit(L.door, 0.1), mkScLit(L.door, -0.2)]));
    g.strokeStyle = mkScA(mkScLit(L.door, -0.45), 0.6); g.lineWidth = 0.3 * u;
    for (let k = 1; k < 4; k++) { const a = at(0, ex0, -14 * u, top, 104 * u, floor, 0.55 + 0.0425 * k, 0.55 + 0.0425 * k, 0.42, 1); g.beginPath(); g.moveTo(a[0][0], a[0][1]); g.lineTo(a[3][0], a[3][1]); g.stroke(); }
    const win = at(W, ex1, -14 * u, top, 104 * u, floor, 0.45, 0.62, 0.22, 0.45);
    quad(at(W, ex1, -14 * u, top, 104 * u, floor, 0.43, 0.64, 0.2, 0.47), "#3a2a20");
    quad(win, mkScLin(g, 0, win[0][1], 0, win[2][1], [mkScMix("#9fc4dc", "#1a2448", o.night), mkScMix("#4a6a82", "#3a3f6a", o.night)]));
    for (const [s0, s1] of [[0.36, 0.45], [0.62, 0.71]]) {
      const sh = at(W, ex1, -14 * u, top, 104 * u, floor, s0, s1, 0.2, 0.47);
      quad(sh, mkScLin(g, sh[0][0], 0, sh[1][0], 0, [mkScLit(c === "il" ? "#3f7f9a" : L.accent, 0.1), mkScLit(c === "il" ? "#3f7f9a" : L.accent, -0.2)]));
    }
    if (o.night > 0.3) o.lights.push({ x: (win[0][0] + win[1][0]) / 2, y: (win[0][1] + win[2][1]) / 2, r: 14 * u, a: 0.7 });
    // the laundry line across the alley
    g.strokeStyle = "rgba(60,50,40,0.6)"; g.lineWidth = 0.25 * u;
    const ly0 = 6 * u, sag = 7 * u;
    g.beginPath(); g.moveTo(0, ly0); g.quadraticCurveTo(W / 2, ly0 + sag * 2, W, ly0); g.stroke();
    const lc = ["#e74c3c", "#f4f2ea", "#3f8fe0", "#f4d03f", "#7fb069", "#e88aa8"];
    for (let i = 0; i < Math.round(W / (11 * u)); i++) {
      const lx = (i + 0.5) * 11 * u + (rand() - 0.5) * 3 * u, t = lx / W, ly = ly0 + 2 * sag * 2 * t * (1 - t) - 0.3 * u, cc = lc[i % lc.length];
      if (Math.abs(lx - o.cx) < 7 * u) continue;
      g.fillStyle = mkScLin(g, lx - 3 * u, 0, lx + 3 * u, 0, [mkScLit(cc, -0.15), cc]);
      if (i % 3 === 0) { g.beginPath(); g.moveTo(lx - 3 * u, ly); g.lineTo(lx + 3 * u, ly); g.lineTo(lx + 4 * u, ly + 2 * u); g.lineTo(lx + 2.4 * u, ly + 2.4 * u); g.lineTo(lx + 2.4 * u, ly + 7 * u); g.lineTo(lx - 2.4 * u, ly + 7 * u); g.lineTo(lx - 2.4 * u, ly + 2.4 * u); g.lineTo(lx - 4 * u, ly + 2 * u); g.closePath(); g.fill(); }
      else if (i % 3 === 1) g.fillRect(lx - 2.5 * u, ly, 5 * u, 6 * u);
      else { g.beginPath(); g.moveTo(lx - 2 * u, ly); g.lineTo(lx + 2 * u, ly); g.lineTo(lx + 2 * u, ly + 7 * u); g.lineTo(lx + 0.4 * u, ly + 7 * u); g.lineTo(lx, ly + 3 * u); g.lineTo(lx - 0.4 * u, ly + 7 * u); g.lineTo(lx - 2 * u, ly + 7 * u); g.closePath(); g.fill(); }
      g.fillStyle = "#c9a060"; g.fillRect(lx - 0.3 * u, ly - 0.6 * u, 0.6 * u, 1.2 * u);
    }
    // the paving, in depth
    mkScPaving(g, W, H, o, floor, ex0, ex1, 104 * u, c === "il" ? "#d6c29c" : c === "mx" ? "#b8a088" : "#b0aaa0");
    void vy;
  },
  near(g, W, H, o) {
    const u = o.u, side = o.side, c = o.country, rand = o.rand;
    // bougainvillea pouring over the top corners
    const fl = c === "il" || c === "mx" ? null : c === "de" ? ["#f4f0ff", "#d8c8f0", "#ffffff", "#c8b0e8"] : [];
    mkScBougainvillea(g, 0, 0, side * 0.9, 26 * u, o, false, fl);
    mkScBougainvillea(g, W, 0, side * 0.7, 20 * u, o, true, fl);
    // a wall lantern, potted plants along the wall, a little outdoor display of their things
    if (c === "il") mkScLantern(g, side * 0.55, 24 * u, 27 * u, 1.8 * u, o); else mkScBulb(g, side * 0.55, 24 * u, 28 * u, 1.3 * u, o);
    const pot = c === "il" ? "tin" : c === "mx" ? "terracotta" : c === "de" ? "white" : "green";
    const n = Math.max(2, Math.floor(side / (12 * u)));
    const kinds = ["geranium", "succulent", "fern", "geranium", "lavender"];
    for (let i = 0; i < n; i++) mkScPlant(g, 6 * u + i * 11 * u, (74 - i * 1.5) * u, (13 - i) * u, kinds[i % kinds.length], o, i % 2 ? pot : "terracotta");
    const next = mkScCycle(o.items, mkRand(o.seed + "out"));
    const wood = MK_SC_WOODS[o.land.wood], cw = Math.min(side * 0.6, 22 * u);
    mkScBoard(g, W - side + 2 * u, 62 * u, side - 2 * u, 1.6 * u, wood, o);
    g.fillStyle = mkScLin(g, 0, 63.6 * u, 0, H, [wood[1], mkScLit(wood[1], -0.4)]); g.fillRect(W - side + 4 * u, 63.6 * u, 1.4 * u, H); g.fillRect(W - 4 * u, 63.6 * u, 1.4 * u, H);
    for (let i = 0; i < Math.max(1, Math.floor((side - 4 * u) / (cw + 2 * u))); i++) mkScCrate(g, W - side + 4 * u + i * (cw + 2 * u), 62 * u, cw, cw * 0.48, wood, next(), o);
    void rand;
  },
};
// A side wall of an alley in perspective: the near edge at x = xN (top yTN, bottom yBN), the far edge at xF.
function mkScSideWall(g, xN, xF, yTN, yTF, yBN, yBF, o, other) {
  const u = o.u, rand = o.rand, L = o.land;
  const P = (s, f) => { const x = xN + (xF - xN) * s, yt = yTN + (yTF - yTN) * s, yb = yBN + (yBF - yBN) * s; return [x, yt + (yb - yt) * f]; };
  const tones = other ? (L.plaster || [L.brick || "#9a4b37"]) : L.stone, mortar = other ? mkScLit(tones[0], -0.2) : L.mortar;
  g.beginPath(); g.moveTo(xN, yTN); g.lineTo(xF, yTF); g.lineTo(xF, yBF); g.lineTo(xN, yBN); g.closePath();
  const smooth = other && (L.wall === "plaster" || L.wall === "altbau");
  if (smooth) { // painted plaster: one color, darker further away, a few cracks
    const pc = L.plaster[(xN > xF ? 1 : 0) % L.plaster.length];
    g.fillStyle = mkScLin(g, xN, 0, xF, 0, [mkScLit(pc, 0.05), mkScMix(pc, "#6a5a48", 0.3)]); g.fill();
    g.strokeStyle = mkScA(mkScLit(pc, -0.4), 0.3); g.lineWidth = Math.max(0.5, 0.15 * u);
    for (let i = 0; i < 3; i++) { let p = P(rand() * 0.5, rand() * 0.8); g.beginPath(); g.moveTo(p[0], p[1]); for (let k = 0; k < 4; k++) { p = [p[0] + (rand() - 0.5) * 3 * u, p[1] + rand() * 3 * u]; g.lineTo(p[0], p[1]); } g.stroke(); }
    if (L.wall === "altbau") { const p = P(0.15, 0.62); mkScGraffiti(g, Math.min(p[0], xN + (xF - xN) * 0.5), p[1], Math.abs(xF - xN) * 0.4, 12 * u, o); }
  } else { g.fillStyle = mortar; g.fill(); }
  const brick = other && !smooth;
  const cols = brick ? 16 : 9, rows = smooth ? 0 : brick ? 30 : 14, a = 0.45, Z = (k) => (1 - 1 / (1 + k * a)) / (1 - 1 / (1 + cols * a));
  for (let r = 0; r < rows; r++) for (let k = -1; k < cols; k++) {
    const k0 = Math.max(0, k + (r % 2) * 0.5), k1 = Math.min(cols, k + 1 + (r % 2) * 0.5);
    if (k1 <= k0) continue;
    const s0 = Z(k0), s1 = Z(k1), f0 = r / rows, f1 = (r + 1) / rows, gs = (s1 - s0) * 0.04, gf = 0.06 / rows;
    const q = [P(s0 + gs, f0 + gf), P(s1 - gs, f0 + gf), P(s1 - gs, f1 - gf), P(s0 + gs, f1 - gf)];
    const depth = (s0 + s1) / 2;
    const base = other && L.wall === "plaster" ? tones[0] : tones[Math.floor(rand() * tones.length)];
    g.beginPath(); g.moveTo(q[0][0], q[0][1]); for (let i = 1; i < 4; i++) g.lineTo(q[i][0], q[i][1]); g.closePath();
    g.fillStyle = mkScMix(mkScLit(base, (rand() - 0.5) * 0.12), "#6a5a48", 0.08 + depth * 0.28); g.fill();
    if (!(other && L.wall === "plaster")) { g.fillStyle = "rgba(255,255,255,0.16)"; g.fillRect(Math.min(q[0][0], q[1][0]), q[0][1], Math.abs(q[1][0] - q[0][0]), Math.max(0.5, 0.25 * u * (1 - depth))); }
  }
  // the wall darker where it meets the ground, lighter at the top
  g.save(); g.beginPath(); g.moveTo(xN, yTN); g.lineTo(xF, yTF); g.lineTo(xF, yBF); g.lineTo(xN, yBN); g.closePath(); g.clip();
  g.fillStyle = mkScLin(g, 0, yTF, 0, yBN, ["rgba(255,240,210,0.12)", "rgba(40,25,10,0)", "rgba(40,25,10,0.3)"]); g.fillRect(Math.min(xN, xF), yTN, Math.abs(xF - xN), yBN - yTN);
  g.restore();
}
// Paving stones from the far end (y0, between x0 and x1) to the bottom (y1), rows getting bigger towards us.
function mkScPaving(g, W, H, o, y0, x0, x1, y1, color) {
  const u = o.u, rand = o.rand, cx = (x0 + x1) / 2, vy = y0 - 18 * u;
  g.fillStyle = mkScLit(color, -0.3); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y0); g.lineTo(W + 60 * u, y1); g.lineTo(-60 * u, y1); g.closePath(); g.fill();
  const rows = 9, cols = 14, Y = (t) => y0 + (y1 - y0) * Math.pow(t, 1.7);
  for (let r = 0; r < rows; r++) {
    const ya = Y(r / rows), yb = Y((r + 1) / rows);
    for (let k = 0; k < cols; k++) {
      const off = (r % 2) * 0.5;
      const xb0 = -60 * u + ((W + 120 * u) * (k + off - 0.5)) / (cols - 1), xb1 = -60 * u + ((W + 120 * u) * (k + off + 0.5)) / (cols - 1);
      const X = (xb, y) => cx + (xb - cx) * ((y - vy) / (y1 - vy));
      const gx = (xb1 - xb0) * 0.03, gy = (yb - ya) * 0.08;
      g.beginPath(); g.moveTo(X(xb0 + gx, ya + gy), ya + gy); g.lineTo(X(xb1 - gx, ya + gy), ya + gy); g.lineTo(X(xb1 - gx, yb - gy), yb - gy); g.lineTo(X(xb0 + gx, yb - gy), yb - gy); g.closePath();
      const tone = mkScLit(color, (rand() - 0.5) * 0.16);
      g.fillStyle = mkScLin(g, 0, ya, 0, yb, [mkScLit(tone, 0.1), mkScLit(tone, -0.06)]); g.fill();
    }
  }
  g.fillStyle = mkScLin(g, 0, y0, 0, y0 + 10 * u, ["rgba(30,20,10,0.3)", "rgba(30,20,10,0)"]); g.fillRect(0, y0, W, 10 * u);
}
// Bougainvillea: magenta flowers and leaves pouring down from a top corner.
function mkScBougainvillea(g, x, y, w, h, o, right, flowers) {
  const u = o.u, rand = o.rand, dir = right ? -1 : 1;
  g.strokeStyle = "#5a3a22"; g.lineWidth = 0.5 * u;
  for (let i = 0; i < 4; i++) { const ex = x + dir * rand() * w, ey = y + h * (0.4 + rand() * 0.6); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + dir * w * 0.5, y + h * 0.1, ex, ey); g.stroke(); }
  const spot = () => { const t = rand(); return [x + dir * t * w * (0.4 + rand() * 0.6), y + rand() * h * (1 - t * 0.6)]; };
  for (let i = 0; i < 34; i++) { const [px, py] = spot(); const r = (1 + rand() * 1.4) * u; mkScClump(g, px, py, r * 1.3, r, "#3f7a32", "#8ab85a"); }
  const pinks = flowers || ["#d6287a", "#e8449a", "#f06aae", "#c21d6a"]; // (ivy in Seattle: no flowers; Berlin: pale lilac)
  for (let i = 0; i < (pinks.length ? 26 : 0); i++) {
    const [px, py] = spot(), r = (0.9 + rand() * 0.8) * u;
    for (let k = 0; k < 4; k++) {
      const a = rand() * Math.PI * 2, bx = px + Math.cos(a) * r * 1.4, by = py + Math.sin(a) * r * 1.1;
      for (let p = 0; p < 3; p++) { g.fillStyle = pinks[(k + p) % pinks.length]; mkEllipse(g, bx + Math.cos(p * 2.1) * r * 0.45, by + Math.sin(p * 2.1) * r * 0.45, r * 0.5, r * 0.36, p * 2.1); g.fill(); }
      g.fillStyle = "#fff6c8"; mkEllipse(g, bx, by, r * 0.12, r * 0.12); g.fill();
    }
  }
}
// A cat sitting (for alleys).
function mkScCat(g, x, yb, s, o) {
  const fur = "#e09a4a";
  g.fillStyle = "rgba(20,10,5,0.25)"; mkEllipse(g, x, yb, s * 0.5, s * 0.1); g.fill();
  g.fillStyle = mkScLin(g, x - s * 0.4, 0, x + s * 0.4, 0, [mkScLit(fur, -0.15), mkScLit(fur, 0.15)]);
  mkEllipse(g, x, yb - s * 0.38, s * 0.34, s * 0.4); g.fill();
  mkEllipse(g, x, yb - s * 0.92, s * 0.25, s * 0.22); g.fill();
  g.beginPath(); g.moveTo(x - s * 0.22, yb - s * 1.0); g.lineTo(x - s * 0.18, yb - s * 1.22); g.lineTo(x - s * 0.06, yb - s * 1.08); g.fill();
  g.beginPath(); g.moveTo(x + s * 0.22, yb - s * 1.0); g.lineTo(x + s * 0.18, yb - s * 1.22); g.lineTo(x + s * 0.06, yb - s * 1.08); g.fill();
  g.strokeStyle = fur; g.lineWidth = s * 0.1; g.lineCap = "round";
  g.beginPath(); g.moveTo(x + s * 0.28, yb - s * 0.08); g.quadraticCurveTo(x + s * 0.7, yb - s * 0.05, x + s * 0.6, yb - s * 0.4); g.stroke();
  g.strokeStyle = mkScLit(fur, -0.25); g.lineWidth = s * 0.04;
  for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x - s * 0.25, yb - s * (0.3 + k * 0.15)); g.lineTo(x - s * 0.1, yb - s * (0.28 + k * 0.15)); g.stroke(); }
  g.fillStyle = "#2a2a1a"; mkEllipse(g, x - s * 0.09, yb - s * 0.94, s * 0.035, s * 0.05); g.fill(); mkEllipse(g, x + s * 0.09, yb - s * 0.94, s * 0.035, s * 0.05); g.fill();
}

// MY stall, seen from behind my counter: the market across the aisle, my awning above, my things at the sides.
MK_SC_KINDS.mine = {
  far(g, W, H, o) {
    const u = o.u, rand = o.rand, c = o.country;
    mkScHall(g, W, H, o, 34 * u);
    // the stalls across the aisle, each with its own awning and heaps of color
    const n = Math.max(2, Math.round(W / (36 * u)));
    const aw = [["#d64933", "#f4d35e"], ["#3d6b5a", "#efe4cc"], ["#1d6fa3", "#f7f1e1"], ["#e07a9c", "#fff1e0"], ["#7cb342", "#fff8e1"], ["#6a4c93", "#ffe8d6"]];
    for (let i = 0; i < n; i++) {
      const sw = W / n, x0 = i * sw, a = aw[(i + Math.floor(rand() * 6)) % aw.length];
      g.fillStyle = mkScLin(g, 0, 30 * u, 0, 62 * u, ["#5a4030", "#3a2a1e"]); g.fillRect(x0 + u, 30 * u, sw - 2 * u, 34 * u);
      for (let r = 0; r < 3; r++) for (let k = 0; k < Math.floor(sw / (5 * u)); k++) {
        const hc = ["#d9483a", "#f0a030", "#e8d04a", "#7fb04a", "#b04a8a", "#f4f0e0", "#8a5a35"][Math.floor(rand() * 7)];
        g.fillStyle = mkScRad(g, x0 + 3 * u + k * 5 * u - u, 40 * u + r * 9 * u - u, 0, 3 * u, [mkScLit(hc, 0.3), hc, mkScLit(hc, -0.3)]);
        mkEllipse(g, x0 + 3.5 * u + k * 5 * u, 41 * u + r * 9 * u, 2.4 * u, 2 * u); g.fill();
      }
      for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? a[1] : a[0]; g.fillRect(x0 + (k * sw) / 6, 26 * u, sw / 6 + 0.5, 5 * u); g.beginPath(); g.arc(x0 + ((k + 0.5) * sw) / 6, 31 * u, sw / 12, 0, Math.PI); g.fill(); }
      mkScBulb(g, x0 + sw / 2, 31 * u, 34 * u, 0.8 * u, o);
      g.fillStyle = mkScLin(g, 0, 62 * u, 0, 70 * u, ["#8a6a48", "#5a4030"]); g.fillRect(x0 + u, 60 * u, sw - 2 * u, 8 * u);
    }
    // the aisle floor and people walking by
    g.fillStyle = mkScLin(g, 0, 66 * u, 0, H, [c === "il" ? "#cdb894" : "#a59f96", c === "il" ? "#b09a74" : "#8a847a"]); g.fillRect(0, 66 * u, W, H);
    for (let i = 0; i < Math.round(W / (14 * u)); i++) {
      const px = rand() * W, h = (26 + rand() * 10) * u;
      if (Math.abs(px - o.cx) < o.fh * 0.8) continue;
      mkScShopper(g, px, 72 * u + rand() * 8 * u, h, o);
    }
  },
  near(g, W, H, o) {
    const u = o.u, wood = MK_SC_WOODS.pine;
    // my awning seen from underneath, my posts, my things on little side shelves
    mkScPost(g, 2 * u, 0, H, 3 * u, wood); mkScPost(g, W - 2 * u, 0, H, 3 * u, wood);
    const next = mkScCycle(o.items, mkRand(o.seed + "mine"));
    if (o.items.length) for (const s of [0, 1]) {
      const sw = Math.min(o.side * 0.7, 30 * u), x0 = s ? W - 4 * u - sw : 4 * u;
      mkScShelfRow(g, x0, x0 + sw, 70 * u, next, 10 * u, o, wood);
    }
    mkScAwning(g, W, o.awning[0], o.awning[1], o, 10, true);
    mkScBulb(g, o.cx - o.fh - 2 * u, 10 * u, 16 * u, 1.3 * u, o);
    mkScBulb(g, o.cx + o.fh + 2 * u, 10 * u, 14 * u, 1.3 * u, o);
  },
};

// ---------- Building and keeping the pictures ----------

const mkScKept = new Map();
function mkScKeep(key, make) {
  if (mkScKept.has(key)) { const c = mkScKept.get(key); mkScKept.delete(key); mkScKept.set(key, c); return c; }
  const c = make();
  mkScKept.set(key, c);
  while (mkScKept.size > 8) mkScKept.delete(mkScKept.keys().next().value);
  return c;
}
function mkScOpts(opts, W, H) {
  const country = MK_SC_LAND[opts.country] ? opts.country : "il";
  const kind = MK_SC_KINDS[opts.kind] ? opts.kind : "stall";
  const items = (Array.isArray(opts.items) ? opts.items : []).filter((it) => it && typeof it === "object").slice(0, 30);
  const awning = Array.isArray(opts.awning) && opts.awning.length >= 2 ? opts.awning : kind === "mine" ? ["#f2b134", "#fff7e0"] : ["#c0392b", "#f5efe0"];
  const u = H / 100, s = Math.min(W * 0.17, H * 0.2);
  const fh = 1.2 * s;
  const side = Math.max(W * 0.16, Math.min(W * 0.36, W / 2 - fh - u));
  return { country, kind, items, awning, night: Math.max(0, Math.min(1, +opts.night || 0)), seed: String(opts.seed || kind + country),
    land: MK_SC_LAND[country], u, W, H, cx: W / 2, fh, side, lights: [], res: 1, indoor: !!MK_SC_KINDS[kind].indoor, gradeColor: MK_SC_KINDS[kind].grade,
    hazeColor: MK_SC_KINDS[kind].hazeColor || MK_SC_LAND[country].haze };
}
function mkScBuild(W, H, o) {
  const K = MK_SC_KINDS[o.kind], u = o.u;
  const out = mkScCanvas(W, H), g = out.getContext("2d");
  // 1. the back, drawn at half size and stretched (soft, far away)
  const q = 0.5, far = mkScCanvas(W * q, H * q), fg = far.getContext("2d");
  fg.scale(q, q); fg.lineCap = "round"; fg.lineJoin = "round";
  o.rand = mkRand(o.seed + "far"); o.res = q;
  try { K.far(fg, W, H, o); } catch (e) { if (typeof reportProblem === "function") reportProblem(e, "market scene " + o.kind); }
  if (mkScBlurOK) g.filter = `blur(${(0.35 * u).toFixed(2)}px)`;
  g.drawImage(far, 0, 0, W, H);
  g.filter = "none";
  // 2. a veil of haze over the back (air between it and us)
  g.fillStyle = mkScA(o.hazeColor, 0.07); g.fillRect(0, 0, W, H);
  // 3. the near things: sides and top, sharper
  const near = mkScCanvas(W, H), ng = near.getContext("2d");
  ng.lineCap = "round"; ng.lineJoin = "round";
  o.rand = mkRand(o.seed + "near"); o.res = 1;
  try { K.near(ng, W, H, o); } catch (e) { if (typeof reportProblem === "function") reportProblem(e, "market scene " + o.kind); }
  if (mkScBlurOK) g.filter = `blur(${(0.12 * u).toFixed(2)}px)`;
  g.drawImage(near, 0, 0);
  g.filter = "none";
  // 4. light, the calm glow behind the face, night
  mkScFinish(g, W, H, o);
  return out;
}

// What you see behind a trader. opts = { country, kind, awning: [c1, c2], items: [the things they sell], night: 0..1, seed }
// kind: stall | shop | workwood | workcloth | workjewel | beauty | kiosk | booth | forest | sea | street | mine
function mkDrawBackdrop(ctx, W, H, opts = {}) {
  W = Math.max(2, Math.round(W)); H = Math.max(2, Math.round(H));
  const o = mkScOpts(opts || {}, W, H);
  const key = ["bd", W, H, o.kind, o.country, o.awning.join(","), o.seed, Math.round(o.night * 20), o.items.map((it) => it.id).join(",")].join("|");
  const pic = mkScKeep(key, () => {
    const k = Math.min(1, Math.sqrt(900000 / (W * H)));
    if (k > 0.95) return mkScBuild(W, H, o);
    const w = Math.round(W * k), h = Math.round(H * k);
    return mkScBuild(w, h, mkScOpts(opts || {}, w, h));
  });
  ctx.drawImage(pic, 0, 0, W, H);
}

// ---------- The counter in front of the trader ----------

// The counter along the bottom 24%: its top (where the row of goods sits) and its front. opts = { country, kind, awning, night }
function mkDrawCounter(ctx, W, H, opts = {}) {
  W = Math.max(2, Math.round(W)); H = Math.max(2, Math.round(H));
  const o = mkScOpts(opts || {}, W, H);
  const key = ["ct", W, H, o.kind, o.country, o.awning.join(","), Math.round(o.night * 20)].join("|");
  const y0 = Math.round(H * 0.7);
  const pic = mkScKeep(key, () => {
    const c = mkScCanvas(W, H - y0), g = c.getContext("2d");
    g.translate(0, -y0); o.rand = mkRand("counter" + o.kind);
    mkScCounter(g, W, H, o);
    return c;
  });
  ctx.drawImage(pic, 0, y0);
}
function mkScCounter(g, W, H, o) {
  const u = o.u, rand = o.rand, top = H * 0.76, lip = top + 6 * u, face = lip + 1.8 * u, k = o.kind, c = o.country;
  // its shadow on the person behind it
  g.fillStyle = mkScLin(g, 0, top - 3 * u, 0, top, ["rgba(30,15,5,0)", "rgba(30,15,5,0.3)"]); g.fillRect(0, top - 3 * u, W, 3 * u);
  // what it's made of
  let mat = "wood", wood = MK_SC_WOODS.oak, frontWood = null, cloth = null;
  if (k === "beauty") mat = "marble";
  else if (k === "booth") mat = "metal";
  else if (k === "kiosk") mat = "laminate";
  else if (k === "workjewel") { wood = MK_SC_WOODS.walnut; mat = "leather"; }
  else if (k === "workwood") mat = "butcher";
  else if (k === "workcloth") { wood = MK_SC_WOODS.pine; mat = "ruler"; }
  else if (k === "forest") mat = "log";
  else if (k === "sea") { wood = MK_SC_WOODS.white; cloth = [c === "il" ? "#2fb3c8" : o.awning[0], "#ffffff", "stripes"]; }
  else if (k === "street") mat = c === "il" ? "stone" : "wood";
  else if (k === "mine") { wood = MK_SC_WOODS.pine; cloth = o.awning; }
  else if (c === "mx") { wood = MK_SC_WOODS.cedar; frontWood = "tiles"; }
  else if (c === "us") wood = MK_SC_WOODS.dark;
  else if (c === "de") { wood = MK_SC_WOODS.white; cloth = ["#c8372d", "#ffffff", "checks"]; }
  else if (c === "il") { wood = MK_SC_WOODS.oak; cloth = k === "stall" ? ["#a07a48", "#cfb07a", "burlap"] : null; }
  const topC = { marble: ["#f6f4ef", "#dedad2"], metal: ["#c9d3d8", "#9aa6ad"], laminate: [o.country === "mx" ? "#f2b632" : "#2fb3a8", o.country === "mx" ? "#d99a20" : "#1f8a80"],
    stone: ["#ead8b1", "#cdb48a"] }[mat] || [wood[2], wood[0]];
  // the top surface (seen a little from above: lighter at the back edge)
  g.fillStyle = mkScLin(g, 0, top, 0, lip, [mkScLit(topC[0], 0.08), topC[1]]); g.fillRect(0, top, W, lip - top);
  if (mat === "wood" || mat === "leather" || mat === "ruler") {
    g.strokeStyle = mkScA(wood[1], 0.35); g.lineWidth = Math.max(0.5, 0.15 * u);
    for (let i = 0; i < 6; i++) { const yy = top + (lip - top) * (0.15 + i * 0.14); g.beginPath(); g.moveTo(0, yy); for (let x = 0; x <= W; x += 10 * u) g.lineTo(x, yy + (rand() - 0.5) * 0.5 * u); g.stroke(); }
    for (let i = 0; i < 3; i++) { g.fillStyle = mkScA(wood[1], 0.4); mkEllipse(g, rand() * W, top + (lip - top) * (0.3 + rand() * 0.5), 1.4 * u, 0.5 * u); g.fill(); }
    for (let x = W / 3; x < W; x += W / 3) { g.fillStyle = mkScA(wood[1], 0.5); g.fillRect(x, top, 0.25 * u, lip - top); }
  }
  if (mat === "marble") { g.strokeStyle = "rgba(140,140,150,0.35)"; g.lineWidth = 0.2 * u; for (let i = 0; i < 6; i++) { let x = rand() * W, y = top; g.beginPath(); g.moveTo(x, y); while (y < lip) { x += (rand() - 0.3) * 5 * u; y += rand() * 2 * u; g.lineTo(x, y); } g.stroke(); } }
  if (mat === "butcher") for (let x = 0, i = 0; x < W; x += 4 * u, i++) { g.fillStyle = [MK_SC_WOODS.pine[0], MK_SC_WOODS.oak[2], MK_SC_WOODS.pine[2]][i % 3]; g.fillRect(x, top, 4 * u, lip - top); g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(x, top, 0.2 * u, lip - top); }
  if (mat === "log") { g.fillStyle = mkScLin(g, 0, top, 0, lip, ["#f0cb98", "#d9a86c"]); g.fillRect(0, top, W, lip - top); g.strokeStyle = "rgba(140,90,40,0.35)"; g.lineWidth = 0.25 * u; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(0, top + i * 1.2 * u); g.bezierCurveTo(W * 0.3, top + i * 1.2 * u - u, W * 0.6, top + i * 1.2 * u + u, W, top + i * 1.2 * u); g.stroke(); } }
  if (mat === "stone") { g.fillStyle = "rgba(120,90,60,0.12)"; for (let i = 0; i < 40; i++) { mkEllipse(g, rand() * W, top + rand() * (lip - top), 0.3 * u, 0.2 * u); g.fill(); } }
  if (mat === "leather") { g.fillStyle = mkScLin(g, 0, top + u, 0, lip - u, ["#3f6a4a", "#2f5238"]); mkRoundRect(g, W * 0.08, top + 1.2 * u, W * 0.84, lip - top - 2.4 * u, 0.8 * u); g.fill(); g.strokeStyle = "#d4a531"; g.setLineDash([0.6 * u, 0.6 * u]); g.lineWidth = 0.2 * u; mkRoundRect(g, W * 0.08 + 0.6 * u, top + 1.8 * u, W * 0.84 - 1.2 * u, lip - top - 3.6 * u, 0.6 * u); g.stroke(); g.setLineDash([]); }
  // the front edge (a bright lip)
  const lipC = mat === "metal" ? "#e4eaee" : mat === "marble" ? "#ffffff" : mat === "laminate" ? "#dfe4e6" : mat === "stone" ? "#f2e4c4" : mat === "log" ? "#7a5234" : mkScLit(topC[0], 0.1);
  g.fillStyle = mkScLin(g, 0, lip, 0, face, [lipC, mkScLit(lipC, -0.25)]); g.fillRect(0, lip, W, face - lip);
  if (mat === "ruler") { g.fillStyle = "#f4e6a0"; g.fillRect(0, lip - 1.4 * u, W, 1.4 * u); g.fillStyle = "#5a4a2a"; for (let x = 0, i = 0; x < W; x += 1.2 * u, i++) g.fillRect(x, lip - 1.4 * u, Math.max(0.5, 0.12 * u), i % 5 ? 0.6 * u : 1.1 * u); }
  // the front
  if (mat === "log") {
    g.fillStyle = mkScLin(g, 0, face, 0, H, ["#6a4a32", "#3a2818"]); g.fillRect(0, face, W, H - face);
    g.strokeStyle = "rgba(20,10,5,0.45)"; g.lineWidth = 0.4 * u; for (let x = rand() * 3 * u; x < W; x += (2 + rand() * 3) * u) { g.beginPath(); g.moveTo(x, face); g.lineTo(x + (rand() - 0.5) * 2 * u, H); g.stroke(); }
  } else if (frontWood === "tiles") {
    mkScTiles(g, 0, face, W, H - face, o, ["#2f63b5", "#f2b632", "#2fa37a"], 7);
  } else if (mat === "marble") {
    g.fillStyle = mkScLin(g, 0, face, 0, H, ["#f4f3ee", "#dcdcd6"]); g.fillRect(0, face, W, H - face);
    g.fillStyle = "#7fcfc8"; g.fillRect(0, face + 2 * u, W, 0.8 * u);
    for (let x = W / 4; x < W; x += W / 4) { g.fillStyle = "rgba(0,0,0,0.07)"; g.fillRect(x, face, 0.3 * u, H); }
  } else if (mat === "metal" || mat === "laminate") {
    const base = mat === "metal" ? (c === "il" ? "#f3efe6" : "#e6e6e0") : mkScLit(topC[1], -0.1);
    g.fillStyle = mkScLin(g, 0, face, 0, H, [base, mkScLit(base, -0.15)]); g.fillRect(0, face, W, H - face);
    if (mat === "metal") {
      g.fillStyle = c === "il" ? "#2f6fa3" : o.land.accent; g.fillRect(0, face + 3 * u, W, 2 * u);
      // the money tray dip
      g.fillStyle = mkScLin(g, 0, lip - 2 * u, 0, face, ["#7f8a90", "#b9c2c7"]); mkRoundRect(g, W * 0.12, lip - 2.2 * u, W * 0.16, 3.4 * u, 1.2 * u); g.fill();
    } else for (let i = 0; i < 4; i++) { // stickers
      const sx = W * (0.12 + i * 0.25), sy = face + 6 * u;
      g.fillStyle = ["#ffd166", "#ef476f", "#06d6a0", "#ffffff"][i]; mkEllipse(g, sx, sy, 3 * u, 3 * u); g.fill();
      g.fillStyle = "rgba(0,0,0,0.15)"; mkEllipse(g, sx, sy, 1.4 * u, 1.4 * u); g.fill();
    }
  } else if (mat === "stone") {
    mkScStone(g, 0, face, W, H - face, o, MK_SC_LAND.il.stone, MK_SC_LAND.il.mortar, 6);
  } else { // wood planks, upright
    const fw = frontWood || mkScLit(wood[0], -0.12);
    for (let x = 0, i = 0; x < W; x += 9 * u, i++) {
      const pc = mkScLit(wood[0], -0.1 + ((i * 37) % 10) / 70);
      g.fillStyle = mkScLin(g, x, 0, x + 9 * u, 0, [mkScLit(pc, -0.12), mkScLit(pc, 0.05), mkScLit(pc, -0.15)]); g.fillRect(x, face, 9 * u, H - face);
      g.strokeStyle = mkScA(wood[1], 0.35); g.lineWidth = Math.max(0.5, 0.15 * u);
      for (let kk = 0; kk < 2; kk++) { const gx = x + (2 + kk * 4 + rand() * 2) * u; g.beginPath(); g.moveTo(gx, face); g.quadraticCurveTo(gx + (rand() - 0.5) * 2 * u, (face + H) / 2, gx + (rand() - 0.5) * u, H); g.stroke(); }
      g.fillStyle = mkScA(wood[1], 0.8); g.fillRect(x, face, Math.max(1, 0.3 * u), H - face);
    }
    void fw;
    if (k === "workwood") { // the vise handle
      g.fillStyle = "#56636b"; g.fillRect(W * 0.82, face + 1 * u, 8 * u, 5 * u); g.strokeStyle = "#9aa3a8"; g.lineWidth = 0.8 * u; g.beginPath(); g.moveTo(W * 0.82 - 3 * u, face + 3.5 * u); g.lineTo(W * 0.82 + 11 * u, face + 3.5 * u); g.stroke();
    }
  }
  // a cloth over the front edge (burlap in the shuk, checks in Berlin, my own colors at my stall)
  if (cloth) {
    const cy = face, ch = 7 * u;
    g.save(); g.beginPath(); g.moveTo(0, cy - 0.5 * u);
    const n = Math.max(6, Math.round(W / (9 * u)));
    g.lineTo(W, cy - 0.5 * u); g.lineTo(W, cy + ch);
    for (let i = n; i > 0; i--) { const x1 = (W * (i - 1)) / n, xm = (W * (i - 0.5)) / n; g.quadraticCurveTo(xm, cy + ch + 2.4 * u, x1, cy + ch); }
    g.closePath(); g.clip();
    if (cloth[2] === "checks") {
      g.fillStyle = cloth[1]; g.fillRect(0, cy - u, W, ch + 4 * u); g.fillStyle = mkScA(cloth[0], 0.55);
      for (let x = 0; x < W; x += 3 * u) g.fillRect(x, cy - u, 1.5 * u, ch + 4 * u);
      for (let y = cy - u; y < cy + ch + 3 * u; y += 3 * u) g.fillRect(0, y, W, 1.5 * u);
    } else if (cloth[2] === "burlap") {
      g.fillStyle = mkScLin(g, 0, cy, 0, cy + ch, [cloth[1], cloth[0]]); g.fillRect(0, cy - u, W, ch + 4 * u);
      g.strokeStyle = "rgba(90,60,30,0.2)"; g.lineWidth = 0.15 * u;
      for (let y = cy; y < cy + ch + 3 * u; y += 0.8 * u) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      // a woven band: red and black zigzags
      g.fillStyle = "#8a2a22"; g.fillRect(0, cy + ch - 3.4 * u, W, 2.2 * u);
      g.fillStyle = "#2a1a14"; for (let x = 0; x < W; x += 2.2 * u) { g.beginPath(); g.moveTo(x, cy + ch - 3.4 * u); g.lineTo(x + 1.1 * u, cy + ch - 1.2 * u); g.lineTo(x + 2.2 * u, cy + ch - 3.4 * u); g.closePath(); g.fill(); }
      g.fillStyle = "#e8c45a"; for (let x = 1.1 * u; x < W; x += 2.2 * u) { mkEllipse(g, x, cy + ch - 2.9 * u, 0.25 * u, 0.25 * u); g.fill(); }
    } else {
      const n2 = Math.max(6, Math.round(W / (9 * u)));
      for (let i = 0; i < n2; i++) { g.fillStyle = i % 2 ? cloth[1] : cloth[0]; g.fillRect((W * i) / n2, cy - u, W / n2 + 0.5, ch + 4 * u); }
    }
    g.fillStyle = mkScLin(g, 0, cy, 0, cy + ch + 2.4 * u, ["rgba(255,255,255,0.15)", "rgba(0,0,0,0.18)"]); g.fillRect(0, cy - u, W, ch + 4 * u);
    g.restore();
  }
  // shade at the bottom, and night
  g.fillStyle = mkScLin(g, 0, face, 0, H, ["rgba(20,10,5,0)", "rgba(20,10,5,0.35)"]); g.fillRect(0, face, W, H - face);
  g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(0, top, W, Math.max(1, 0.25 * u));
  if (o.night > 0.01) {
    g.globalCompositeOperation = "multiply";
    g.fillStyle = mkScMix("#ffffff", "#5a5070", o.night * 0.55); g.fillRect(0, top, W, H - top);
    g.globalCompositeOperation = "lighter";
    g.fillStyle = mkScRad(g, o.cx, top, 0, W * 0.5, [`rgba(255,180,100,${0.18 * o.night})`, "rgba(255,180,100,0)"]); g.fillRect(0, top, W, H - top);
    g.globalCompositeOperation = "source-over";
  }
}

// ---------- My stall from the front: arranging it ----------

// layout = 6 places: back-left, back-center, back-right, front-left, front-center, front-right.
// Each { fixture: null | "table" | "shelf" | "crate" | "basket" | "case" | "rack" | "barrel", slots: [{ item, n } | null, …] }
// opts = { country, awning, night, hang (an item hanging from the awning), floor (a rug / plant / sign in front),
//          pet (my pet, asleep in front), highlight: { pos, slot } (slot -1 = the whole thing) }
// Returns the places you can tap: [{ pos, slot, x, y, w, h }] in canvas pixels. Front places come first, and in each
// place its slots come before the furniture itself, so the first rect that contains the finger is the one to use.
function mkDrawStallFront(ctx, W, H, layout, opts = {}) {
  W = Math.max(2, Math.round(W)); H = Math.max(2, Math.round(H));
  opts = opts || {};
  const o = mkScOpts({ country: opts.country, kind: "stall", awning: opts.awning || ["#f2b134", "#fff7e0"], night: opts.night, seed: "front" }, W, H);
  const u = o.u;
  // the stall's frame and back wall, kept as a picture
  const key = ["sf", W, H, o.country, o.awning.join(","), Math.round(o.night * 20)].join("|");
  const bg = mkScKeep(key, () => mkScFrontBack(W, H, o));
  ctx.save();
  ctx.drawImage(bg, 0, 0);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  o.rand = mkRand("frontitems");
  const places = mkScFrontPlaces(W, H);
  const lay = Array.isArray(layout) ? layout : [];
  const hits = [];
  // a rug lies under everything
  const floor = opts.floor && typeof opts.floor === "object" ? opts.floor : null;
  const isRug = floor && ((floor.art && floor.art.type === "rug") || /rug/.test(floor.id || ""));
  if (isRug) mkScRug(ctx, W, H, floor, o);
  // back row first, then the front row over it
  const order = [0, 1, 2, 3, 4, 5];
  const rectsByPos = [];
  for (const pos of order) {
    const p = places[pos], spot = lay[pos] || null;
    const fx = spot && spot.fixture;
    const slots = (spot && Array.isArray(spot.slots)) ? spot.slots : [];
    let r;
    if (fx && MK_SC_FIXTURES[fx]) r = MK_SC_FIXTURES[fx](ctx, p, slots, o);
    else r = mkScEmptyPlace(ctx, p, o);
    rectsByPos[pos] = r;
  }
  // hanging decoration on the awning
  const hang = opts.hang && typeof opts.hang === "object" ? opts.hang : null;
  if (hang) for (const x of [W * 0.335, W * 0.665]) { const s = 8 * u; ctx.strokeStyle = "rgba(60,40,25,0.8)"; ctx.lineWidth = Math.max(0.8, 0.25 * u); ctx.beginPath(); ctx.moveTo(x, 12 * u); ctx.lineTo(x, 14 * u); ctx.stroke(); mkScItem(ctx, hang, x, 14 * u + s * 0.45, s, o); }
  // a plant or sign standing in front
  if (floor && !isRug) mkScItem(ctx, floor, W * 0.035 + 7 * u, H - 8 * u, 16 * u, o);
  // my pet, asleep in front
  if (opts.pet && typeof mkDrawPet === "function") { try { mkDrawPet(ctx, W * 0.335, H * 0.985, H * 0.12, opts.pet, "down", null, "sleep"); } catch (e) { if (typeof reportProblem === "function") reportProblem(e, "market stall pet"); } }
  // the glow on the highlighted place
  const hl = opts.highlight;
  if (hl && rectsByPos[hl.pos]) {
    const r = rectsByPos[hl.pos], target = hl.slot >= 0 ? r.slots[hl.slot] : r.whole;
    if (target) mkScGlow(ctx, target, u);
  }
  // night over the furniture too (the backdrop picture is already dark)
  if (o.night > 0.01) {
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = mkScMix("#ffffff", "#5a5878", o.night * 0.45); ctx.fillRect(0, 13 * u, W, H);
    ctx.globalCompositeOperation = "lighter";
    for (const x of [W * 0.2, W * 0.5, W * 0.8]) { ctx.fillStyle = mkScRad(ctx, x, 34 * u, 0, 40 * u, [`rgba(255,185,105,${0.16 * o.night})`, "rgba(255,185,105,0)"]); ctx.fillRect(x - 40 * u, 0, 80 * u, H); }
    ctx.globalCompositeOperation = "source-over";
  }
  ctx.restore();
  // the tap rects: front places first, slots before their furniture
  for (const pos of [3, 4, 5, 0, 1, 2]) {
    const r = rectsByPos[pos];
    // the front-most slots first (their bottoms are lower), so a tap on a front thing never picks the one behind it
    const order = r.slots.map((s, i) => [s, i]).filter((p) => p[0]).sort((a, b) => (b[0].y + b[0].h) - (a[0].y + a[0].h));
    for (const [s, i] of order) hits.push({ pos, slot: i, x: s.x, y: s.y, w: s.w, h: s.h });
    hits.push({ pos, slot: -1, x: r.whole.x, y: r.whole.y, w: r.whole.w, h: r.whole.h });
  }
  return hits;
}
// Where the six places are: back ones higher and smaller, front ones lower and bigger.
function mkScFrontPlaces(W, H) {
  const bw = Math.min(W * 0.29, H * 0.62), fw = Math.min(W * 0.315, H * 0.7);
  const out = [];
  for (const cx of [0.2, 0.5, 0.8]) out.push({ x: W * cx - bw / 2, y: H * 0.15, w: bw, h: H * 0.45, back: true });
  for (const cx of [0.18, 0.5, 0.82]) out.push({ x: W * cx - fw / 2, y: H * 0.56, w: fw, h: H * 0.41, back: false });
  return out;
}
// The back of my stall: posts, a cloth back wall, the awning, the paving in front. (A picture, kept.)
function mkScFrontBack(W, H, o) {
  const c = mkScCanvas(W, H), g = c.getContext("2d"), u = o.u;
  g.lineCap = "round"; g.lineJoin = "round";
  o.rand = mkRand("frontback"); o.lights = [];
  // the market behind (soft)
  const q = 0.5, far = mkScCanvas(W * q, H * q), fg = far.getContext("2d");
  fg.scale(q, q); o.res = q;
  mkScHall(fg, W, H, o, 40 * u);
  mkScWall(fg, 0, 40 * u, W, 30 * u, o);
  if (mkScBlurOK) g.filter = `blur(${(0.3 * u).toFixed(2)}px)`;
  g.drawImage(far, 0, 0, W, H); g.filter = "none";
  g.fillStyle = mkScA(o.land.haze, 0.3); g.fillRect(0, 0, W, H);
  o.res = 1;
  // the stall's back: a cloth in my awning's light color, hanging in soft folds
  const bc = mkScMix(o.awning[1], "#d9c29a", 0.55);
  g.fillStyle = bc; g.fillRect(4 * u, 12 * u, W - 8 * u, 50 * u);
  for (let x = 4 * u; x < W - 4 * u; x += 7 * u) {
    g.fillStyle = mkScLin(g, x, 0, x + 7 * u, 0, ["rgba(60,30,10,0.14)", "rgba(255,255,255,0.12)", "rgba(60,30,10,0.08)"]); g.fillRect(x, 12 * u, 7 * u, 50 * u);
  }
  g.fillStyle = mkScLin(g, 0, 46 * u, 0, 62 * u, ["rgba(40,25,10,0)", "rgba(40,25,10,0.28)"]); g.fillRect(4 * u, 46 * u, W - 8 * u, 16 * u);
  // the ground: paving stones in rows, smaller further back
  const gc = o.country === "il" ? "#d8c49e" : o.country === "mx" ? "#c99a74" : o.country === "us" ? "#9a948a" : "#a8a299";
  g.fillStyle = mkScLit(gc, -0.25); g.fillRect(0, 58 * u, W, H);
  for (let r = 0, y = 58 * u; y < H; r++) {
    const sh = (2.4 + r * 1.1) * u, sw = sh * 2.4;
    for (let x = -((r % 2) * sw) / 2; x < W; x += sw) {
      const tone = mkScLit(gc, (o.rand() - 0.5) * 0.14);
      g.fillStyle = mkScLin(g, 0, y, 0, y + sh, [mkScLit(tone, 0.08), mkScLit(tone, -0.06)]);
      mkRoundRect(g, x + 0.25 * u, y + 0.25 * u, sw - 0.5 * u, sh - 0.5 * u, 0.7 * u); g.fill();
    }
    y += sh;
  }
  g.fillStyle = mkScLin(g, 0, 58 * u, 0, 66 * u, ["rgba(30,15,5,0.3)", "rgba(30,15,5,0)"]); g.fillRect(0, 58 * u, W, 8 * u);
  // posts and the awning
  const wood = MK_SC_WOODS.pine;
  mkScPost(g, 2.2 * u, 8 * u, 61 * u, 3.4 * u, wood); mkScPost(g, W - 2.2 * u, 8 * u, 61 * u, 3.4 * u, wood);
  g.fillStyle = "rgba(20,10,5,0.25)"; mkEllipse(g, 2.2 * u, 61 * u, 3 * u, 0.8 * u); g.fill(); mkEllipse(g, W - 2.2 * u, 61 * u, 3 * u, 0.8 * u); g.fill();
  mkScAwning(g, W, o.awning[0], o.awning[1], o, 11);
  for (const x of [W * 0.2, W * 0.5, W * 0.8]) mkScBulb(g, x, 11 * u, 13.5 * u, 0.9 * u, o);
  const fin = Object.assign({}, o, { fh: W * 0.25, cx: W / 2, indoor: false, hazeColor: o.land.haze });
  // a gentler finish than the trader backdrop: no big glow in the middle
  if (o.night > 0.01) {
    g.globalCompositeOperation = "multiply"; g.fillStyle = mkScMix("#ffffff", "#2c3560", o.night * 0.7); g.fillRect(0, 0, W, H); g.globalCompositeOperation = "source-over";
  }
  g.globalCompositeOperation = "lighter";
  for (const L of o.lights) { const a = (0.05 + 0.3 * o.night) * (L.a || 1); g.fillStyle = mkScRad(g, L.x, L.y, 0, L.r, [`rgba(255,178,92,${a})`, "rgba(255,178,92,0)"]); g.fillRect(L.x - L.r, L.y - L.r, L.r * 2, L.r * 2); }
  g.globalCompositeOperation = "source-over";
  void fin;
  return c;
}
// An empty place: a dashed outline with a "+".
function mkScEmptyPlace(g, p, o) {
  const u = o.u, x = p.x + p.w * 0.08, w = p.w * 0.84, h = p.h * (p.back ? 0.62 : 0.7), y = p.y + p.h - h - u;
  g.fillStyle = "rgba(255,255,255,0.22)"; mkRoundRect(g, x, y, w, h, 2 * u); g.fill();
  g.strokeStyle = "rgba(90,60,30,0.55)"; g.lineWidth = Math.max(1, 0.45 * u); g.setLineDash([2 * u, 1.4 * u]);
  mkRoundRect(g, x, y, w, h, 2 * u); g.stroke(); g.setLineDash([]);
  const r = Math.min(w, h) * 0.16, cx = x + w / 2, cy = y + h / 2;
  g.fillStyle = "rgba(255,255,255,0.75)"; mkEllipse(g, cx, cy, r, r); g.fill();
  g.strokeStyle = "rgba(90,60,30,0.7)"; g.lineWidth = Math.max(1.5, r * 0.18);
  g.beginPath(); g.moveTo(cx - r * 0.5, cy); g.lineTo(cx + r * 0.5, cy); g.moveTo(cx, cy - r * 0.5); g.lineTo(cx, cy + r * 0.5); g.stroke();
  return { whole: { x, y, w, h }, slots: [] };
}
// One thing in a slot: the item (or a faint spot if empty), a little "×n" badge for more than one.
function mkScSlotItem(g, slot, x, y, size, o, pile) {
  const u = o.u;
  if (!slot || !slot.item) {
    g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = Math.max(1, 0.3 * u); g.setLineDash([1.2 * u, 1 * u]);
    mkEllipse(g, x, y + size * 0.3, size * 0.34, size * 0.12); g.stroke(); g.setLineDash([]);
    return;
  }
  const n = Math.max(1, slot.n | 0 || 1);
  if (pile && n > 1) {
    const k = Math.min(3, n);
    for (let i = k - 1; i >= 0; i--) mkScItem(g, slot.item, x + (i - (k - 1) / 2) * size * 0.32, y - (i === 1 ? size * 0.16 : 0) + (k === 3 && i !== 1 ? size * 0.04 : 0), size * 0.82, o, (i - 1) * 0.15);
  } else mkScItem(g, slot.item, x, y, size, o);
  if (n > 1) mkScBadge(g, x + size * 0.36, y + size * 0.3, Math.max(6, size * 0.17), n);
}
// A little red "×3" badge.
function mkScBadge(g, bx, by, r, n) {
  g.fillStyle = "#c0392b"; mkRoundRect(g, bx - r * 1.1, by - r * 0.75, r * 2.2, r * 1.5, r * 0.75); g.fill();
  g.strokeStyle = "#ffffff"; g.lineWidth = Math.max(1, r * 0.15); g.stroke();
  g.fillStyle = "#ffffff"; g.font = `bold ${Math.round(r * 1.05)}px system-ui, Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("×" + n, bx, by + r * 0.05);
}
function mkScGlow(g, r, u) {
  g.save();
  g.shadowColor = "rgba(255,210,60,0.95)"; g.shadowBlur = 3 * u;
  g.strokeStyle = "#ffd54a"; g.lineWidth = Math.max(2, 0.7 * u);
  mkRoundRect(g, r.x, r.y, r.w, r.h, 1.6 * u); g.stroke();
  g.shadowBlur = 0;
  g.fillStyle = "rgba(255,220,90,0.18)"; mkRoundRect(g, r.x, r.y, r.w, r.h, 1.6 * u); g.fill();
  g.restore();
}
function mkScShadow(g, cx, y, rx, ry) { g.fillStyle = "rgba(20,10,5,0.28)"; mkEllipse(g, cx, y, rx, ry); g.fill(); }

// Each piece of furniture: draws itself in place p and returns { whole, slots: [rect…] }.
const MK_SC_FIXTURES = {
  // a table with a cloth: 2 at the back, 2 at the front
  table(g, p, slots, o) {
    const u = o.u, x = p.x, w = p.w, yb = p.y + p.h, ty = p.y + p.h * 0.42, th = p.h * 0.14, wood = MK_SC_WOODS.oak;
    mkScShadow(g, x + w / 2, yb, w * 0.5, 1.4 * u);
    // legs
    for (const lx of [x + w * 0.08, x + w * 0.88]) { g.fillStyle = mkScLin(g, lx, 0, lx + w * 0.04, 0, [wood[1], wood[0]]); g.fillRect(lx, ty + th, w * 0.04, yb - ty - th); }
    // the top (a slightly tilted plane)
    g.fillStyle = mkScLin(g, 0, ty, 0, ty + th, [wood[2], wood[0]]);
    g.beginPath(); g.moveTo(x + w * 0.06, ty); g.lineTo(x + w * 0.94, ty); g.lineTo(x + w, ty + th); g.lineTo(x, ty + th); g.closePath(); g.fill();
    // a cloth hanging over the front, in my awning colors
    const cl = o.awning[0];
    g.fillStyle = mkScLin(g, 0, ty + th, 0, ty + th + p.h * 0.2, [mkScLit(cl, 0.1), mkScLit(cl, -0.2)]);
    g.beginPath(); g.moveTo(x - w * 0.01, ty + th - 0.4 * u); g.lineTo(x + w * 1.01, ty + th - 0.4 * u); g.lineTo(x + w * 1.01, ty + th + p.h * 0.17);
    const n = 6; for (let i = n; i > 0; i--) g.quadraticCurveTo(x + (w * (i - 0.5)) / n, ty + th + p.h * 0.22, x + (w * (i - 1)) / n, ty + th + p.h * 0.17);
    g.closePath(); g.fill();
    g.strokeStyle = mkScA(o.awning[1], 0.8); g.lineWidth = Math.max(1, 0.4 * u); g.beginPath(); g.moveTo(x, ty + th + 1.2 * u); g.lineTo(x + w, ty + th + 1.2 * u); g.stroke();
    const s = Math.min(w * 0.36, p.h * 0.34), out = [];
    const spots = [[0.3, ty + th * 0.2], [0.7, ty + th * 0.2], [0.24, ty + th * 0.95], [0.76, ty + th * 0.95]];
    spots.forEach(([fx, sy], i) => {
      const cx = x + w * fx, cy = sy - s * 0.42;
      mkScSlotItem(g, slots[i], cx, cy, s * (i < 2 ? 0.9 : 1), o, true);
      out.push({ x: cx - w * 0.22, y: cy - s * 0.5, w: w * 0.44, h: s * (i < 2 ? 0.82 : 0.95) });
    });
    return { whole: { x, y: ty - s, w, h: yb - ty + s }, slots: out };
  },
  // a shelf unit: 3 boards × 2
  shelf(g, p, slots, o) {
    const u = o.u, x = p.x + p.w * 0.06, w = p.w * 0.88, yb = p.y + p.h, top = p.y + (p.back ? 0 : p.h * 0.08), wood = MK_SC_WOODS[o.land.shelf] || MK_SC_WOODS.pine;
    const h = yb - top;
    mkScShadow(g, x + w / 2, yb, w * 0.52, 1.2 * u);
    g.fillStyle = mkScLin(g, 0, top, 0, yb, [mkScLit(wood[1], -0.15), mkScLit(wood[1], -0.35)]); g.fillRect(x, top, w, h);
    const pw = Math.max(2, w * 0.05);
    mkScPost(g, x + pw / 2, top, yb, pw, wood); mkScPost(g, x + w - pw / 2, top, yb, pw, wood);
    g.fillStyle = mkScLin(g, 0, top - 1.2 * u, 0, top + 0.6 * u, [wood[2], wood[0]]); g.fillRect(x - u, top - 1.2 * u, w + 2 * u, 1.8 * u);
    const rows = 3, rh = (h - 1.4 * u) / rows, s = Math.min(w * 0.4, rh * 0.82), out = [];
    for (let r = 0; r < rows; r++) {
      const ys = top + rh * (r + 1);
      for (let col = 0; col < 2; col++) {
        const i = r * 2 + col, cx = x + w * (col ? 0.72 : 0.28);
        mkScSlotItem(g, slots[i], cx, ys - s * 0.44, s, o, false);
        out[i] = { x: cx - w * 0.23, y: ys - rh + 0.6 * u, w: w * 0.46, h: rh - 0.6 * u };
      }
      mkScBoard(g, x + pw * 0.6, ys - 0.6 * u, w - pw * 1.2, Math.max(1.2 * u, rh * 0.08), wood, o);
    }
    return { whole: { x, y: top - 1.2 * u, w, h: h + 1.2 * u }, slots: out };
  },
  // a crate with three heaps
  crate(g, p, slots, o) {
    const u = o.u, x = p.x + p.w * 0.04, w = p.w * 0.92, yb = p.y + p.h, ch = p.h * 0.36, top = yb - ch, wood = MK_SC_WOODS.pine;
    mkScShadow(g, x + w / 2, yb, w * 0.52, 1.3 * u);
    g.fillStyle = mkScLit(wood[1], -0.35); g.fillRect(x + w * 0.03, top - ch * 0.12, w * 0.94, ch * 0.3);
    const s = Math.min(w * 0.31, p.h * 0.36), out = [];
    for (let i = 0; i < 3; i++) {
      const cx = x + w * (0.18 + i * 0.32);
      mkScSlotItem(g, slots[i], cx, top - s * 0.18, s, o, true);
      out.push({ x: cx - w * 0.16, y: top - s * 0.75, w: w * 0.32, h: s * 0.75 + ch * 0.5 });
    }
    // the crate's front slats and the dividers
    const sl = 3, sh = ch / sl;
    for (let i = 0; i < sl; i++) { const c = mkScLit(wood[0], (o.rand() - 0.5) * 0.1); g.fillStyle = mkScLin(g, 0, top + i * sh, 0, top + (i + 1) * sh, [mkScLit(c, 0.14), c, mkScLit(c, -0.16)]); g.fillRect(x, top + i * sh + sh * 0.06, w, sh * 0.84); }
    for (const fx of [0, 0.33, 0.66, 0.955]) { g.fillStyle = mkScLin(g, x + w * fx, 0, x + w * (fx + 0.045), 0, [wood[1], wood[0]]); g.fillRect(x + w * fx, top - (fx > 0 && fx < 0.9 ? ch * 0.1 : 0), w * 0.045, ch + (fx > 0 && fx < 0.9 ? ch * 0.1 : 0)); }
    return { whole: { x, y: top - s * 0.75, w, h: ch + s * 0.75 }, slots: out };
  },
  // a round basket: two low, one on top
  basket(g, p, slots, o) {
    const u = o.u, cx = p.x + p.w / 2, w = Math.min(p.w * 0.86, p.h * 1.5), yb = p.y + p.h, h = p.h * 0.36, top = yb - h;
    mkScShadow(g, cx, yb, w * 0.5, 1.3 * u);
    g.fillStyle = "#6e4b25"; mkEllipse(g, cx, top, w * 0.5, h * 0.16); g.fill();
    const s = Math.min(w * 0.36, p.h * 0.38), out = [];
    const spots = [[-0.24, 0.02], [0.24, 0.02], [0, -0.42]];
    for (const i of [2, 0, 1]) {
      const [dx, dy] = spots[i], ix = cx + dx * w, iy = top + dy * s - s * 0.12;
      mkScSlotItem(g, slots[i], ix, iy, s, o, true);
      out[i] = { x: ix - s * 0.55, y: iy - s * 0.5, w: s * 1.1, h: s * (i === 2 ? 0.62 : 0.85) };
    }
    g.beginPath(); g.moveTo(cx - w * 0.5, top); g.lineTo(cx + w * 0.5, top); g.lineTo(cx + w * 0.4, yb); g.lineTo(cx - w * 0.4, yb); g.closePath();
    g.fillStyle = mkScLin(g, cx - w / 2, 0, cx + w / 2, 0, ["#8d6534", "#d0a564", "#b88a4b", "#7c5628"]); g.fill();
    g.save(); g.clip(); g.strokeStyle = "rgba(80,50,20,0.45)"; g.lineWidth = Math.max(0.8, 0.3 * u);
    for (let yy = top + h * 0.15; yy < yb; yy += h * 0.16) { g.beginPath(); g.moveTo(cx - w, yy); g.quadraticCurveTo(cx, yy + h * 0.08, cx + w, yy); g.stroke(); }
    for (let xx = cx - w * 0.5; xx < cx + w * 0.5; xx += w * 0.08) { g.beginPath(); g.moveTo(xx, top); g.lineTo(cx + (xx - cx) * 0.8, yb); g.stroke(); }
    g.restore();
    g.strokeStyle = "#a77c43"; g.lineWidth = Math.max(1.5, h * 0.1); mkEllipse(g, cx, top, w * 0.5, h * 0.13); g.stroke();
    return { whole: { x: cx - w / 2, y: top - s * 0.95, w, h: h + s * 0.95 }, slots: out };
  },
  // a glass case on legs, things on velvet
  case(g, p, slots, o) {
    const u = o.u, x = p.x + p.w * 0.05, w = p.w * 0.9, yb = p.y + p.h, top = p.y + p.h * (p.back ? 0.2 : 0.12), bh = p.h * 0.5, wood = MK_SC_WOODS.walnut;
    mkScShadow(g, x + w / 2, yb, w * 0.5, 1.2 * u);
    for (const lx of [x + w * 0.06, x + w * 0.9]) { g.fillStyle = mkScLin(g, lx, 0, lx + w * 0.04, 0, [wood[1], wood[2]]); g.fillRect(lx, top + bh, w * 0.04, yb - top - bh); }
    g.fillStyle = mkScLin(g, 0, top + bh - 2 * u, 0, top + bh + 2.4 * u, [wood[2], wood[1]]); g.fillRect(x - u, top + bh - 1.6 * u, w + 2 * u, 3.4 * u);
    // velvet
    const vy = top + bh - 1.6 * u;
    g.fillStyle = mkScLin(g, 0, top, 0, vy, ["#3a1a40", "#6a2a5a"]); g.fillRect(x, top, w, vy - top);
    g.fillStyle = mkScRad(g, x + w / 2, top, 0, bh, ["rgba(255,230,200,0.3)", "rgba(255,230,200,0)"]); g.fillRect(x, top, w, vy - top);
    const s = Math.min(w * 0.3, bh * 0.7), out = [];
    for (let i = 0; i < 3; i++) {
      const cx = x + w * (0.19 + i * 0.31);
      g.fillStyle = "rgba(0,0,0,0.25)"; mkEllipse(g, cx, vy - 0.4 * u, s * 0.34, s * 0.08); g.fill();
      mkScSlotItem(g, slots[i], cx, vy - s * 0.46, s, o, false);
      out.push({ x: cx - w * 0.155, y: top, w: w * 0.31, h: vy - top });
    }
    // the glass and its frame
    g.fillStyle = "rgba(200,230,240,0.12)"; g.fillRect(x, top, w, vy - top);
    g.fillStyle = "rgba(255,255,255,0.35)";
    g.beginPath(); g.moveTo(x + w * 0.04, top); g.lineTo(x + w * 0.14, top); g.lineTo(x + w * 0.02, vy); g.lineTo(x, vy); g.lineTo(x, top + (vy - top) * 0.2); g.closePath(); g.fill();
    g.strokeStyle = "#c9a54a"; g.lineWidth = Math.max(1, 0.5 * u); g.strokeRect(x, top, w, vy - top);
    g.fillStyle = mkScLin(g, 0, top - 1.6 * u, 0, top, [wood[2], wood[0]]); g.fillRect(x - u, top - 1.6 * u, w + 2 * u, 1.6 * u);
    mkScSparkles(g, x, top, w, vy - top, Object.assign({}, o, { cx: -1e4, fh: 0 }), 3);
    return { whole: { x, y: top - 1.6 * u, w, h: yb - top + 1.6 * u }, slots: out };
  },
  // a clothes rack: 4 hangers
  rack(g, p, slots, o) {
    const u = o.u, x = p.x + p.w * 0.06, w = p.w * 0.88, yb = p.y + p.h, ry = p.y + p.h * 0.1;
    mkScShadow(g, x + w / 2, yb, w * 0.5, 1.2 * u);
    g.strokeStyle = "#5a5f64"; g.lineWidth = Math.max(1.5, 0.8 * u);
    g.beginPath(); g.moveTo(x + w * 0.03, yb); g.lineTo(x + w * 0.03, ry); g.lineTo(x + w * 0.97, ry); g.lineTo(x + w * 0.97, yb); g.stroke();
    g.beginPath(); g.moveTo(x - w * 0.04, yb); g.lineTo(x + w * 0.1, yb); g.moveTo(x + w * 0.9, yb); g.lineTo(x + w * 1.04, yb); g.stroke();
    g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = Math.max(0.6, 0.25 * u); g.beginPath(); g.moveTo(x + w * 0.03, ry - 0.2 * u); g.lineTo(x + w * 0.97, ry - 0.2 * u); g.stroke();
    const s = Math.min(w * 0.27, (yb - ry) * 0.62), out = [];
    for (let i = 0; i < 4; i++) {
      const cx = x + w * (0.16 + i * 0.227);
      if (slots[i] && slots[i].item) mkScHanger(g, cx, ry, slots[i].item, s, o);
      else { g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = Math.max(1, 0.3 * u); g.beginPath(); g.arc(cx, ry + 0.7 * u, 0.7 * u, Math.PI, Math.PI * 2.4); g.stroke(); }
      if (slots[i] && slots[i].item && slots[i].n > 1) mkScBadge(g, cx + s * 0.32, ry + 3 * u + s * 0.75, Math.max(6, s * 0.17), slots[i].n);
      out.push({ x: cx - w * 0.113, y: ry, w: w * 0.226, h: s + 4 * u });
    }
    return { whole: { x, y: ry - u, w, h: yb - ry + u }, slots: out };
  },
  // a barrel with two things on its lid
  barrel(g, p, slots, o) {
    const u = o.u, cx = p.x + p.w / 2, w = Math.min(p.w * 0.6, p.h * 0.75), yb = p.y + p.h, h = p.h * 0.5, top = yb - h, wood = MK_SC_WOODS.oak;
    mkScShadow(g, cx, yb, w * 0.55, 1.3 * u);
    g.beginPath(); g.moveTo(cx - w * 0.44, top); g.quadraticCurveTo(cx - w * 0.56, top + h / 2, cx - w * 0.44, yb); g.lineTo(cx + w * 0.44, yb); g.quadraticCurveTo(cx + w * 0.56, top + h / 2, cx + w * 0.44, top); g.closePath();
    g.fillStyle = mkScLin(g, cx - w / 2, 0, cx + w / 2, 0, [wood[1], wood[2], wood[0], wood[1]]); g.fill();
    g.save(); g.clip();
    g.strokeStyle = mkScA(wood[1], 0.6); g.lineWidth = Math.max(0.6, 0.2 * u);
    for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(cx + k * w * 0.12, top); g.quadraticCurveTo(cx + k * w * 0.15, top + h / 2, cx + k * w * 0.12, yb); g.stroke(); }
    g.fillStyle = mkScLin(g, 0, 0, 0, 1, ["#4a4f54", "#4a4f54"]);
    for (const hy of [0.18, 0.78]) { g.fillStyle = mkScLin(g, 0, top + h * hy - u, 0, top + h * hy + u, ["#7a8288", "#3a3f44"]); g.fillRect(cx - w, top + h * hy - 1 * u, w * 2, 2 * u); }
    g.restore();
    g.fillStyle = mkScLin(g, 0, top - h * 0.1, 0, top + h * 0.1, [wood[2], wood[0]]); mkEllipse(g, cx, top, w * 0.44, h * 0.1); g.fill();
    g.strokeStyle = "#3a3f44"; g.lineWidth = Math.max(1, 0.5 * u); mkEllipse(g, cx, top, w * 0.44, h * 0.1); g.stroke();
    const s = Math.min(w * 0.46, p.h * 0.4), out = [];
    for (let i = 0; i < 2; i++) {
      const ix = cx + (i ? 0.2 : -0.2) * w;
      mkScSlotItem(g, slots[i], ix, top - s * 0.3, s, o, true);
      out.push({ x: ix - w * 0.24, y: top - s * 0.82, w: w * 0.48, h: s * 0.82 + h * 0.12 });
    }
    return { whole: { x: cx - w / 2, y: top - s * 0.82, w, h: h + s * 0.82 }, slots: out };
  },
};
// A rug lying on the ground in front of my stall.
function mkScRug(g, W, H, item, o) {
  const u = o.u, c1 = mkScItemColor(item, 0), c2 = mkScItemColor(item, 1) === c1 ? "#f4e6c8" : mkScItemColor(item, 1);
  const y0 = H * 0.86, y1 = H * 0.995, x0 = W * 0.2, x1 = W * 0.8;
  g.fillStyle = "rgba(20,10,5,0.25)"; g.beginPath(); g.moveTo(x0 + u, y0 + u); g.lineTo(x1 + u, y0 + u); g.lineTo(x1 + W * 0.05 + u, y1 + 0.5 * u); g.lineTo(x0 - W * 0.05 + u, y1 + 0.5 * u); g.fill();
  const path = () => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y0); g.lineTo(x1 + W * 0.05, y1); g.lineTo(x0 - W * 0.05, y1); g.closePath(); };
  path(); g.fillStyle = c1; g.fill();
  g.save(); path(); g.clip();
  g.strokeStyle = c2; g.lineWidth = 1.2 * u; g.beginPath(); g.moveTo(x0 + 2 * u, y0 + 1.5 * u); g.lineTo(x1 - 2 * u, y0 + 1.5 * u); g.lineTo(x1 + W * 0.04, y1 - 1.5 * u); g.lineTo(x0 - W * 0.04, y1 - 1.5 * u); g.closePath(); g.stroke();
  g.fillStyle = c2;
  for (let i = 0; i < 5; i++) { const dx = x0 + ((x1 - x0) * (i + 0.5)) / 5, dy = (y0 + y1) / 2; g.beginPath(); g.moveTo(dx, dy - 2 * u); g.lineTo(dx + 3 * u, dy); g.lineTo(dx, dy + 2 * u); g.lineTo(dx - 3 * u, dy); g.closePath(); g.fill(); }
  g.restore();
  g.strokeStyle = mkScA(c2, 0.9); g.lineWidth = Math.max(0.6, 0.25 * u);
  for (let x = x0 - W * 0.05; x < x1 + W * 0.05; x += 1.2 * u) { g.beginPath(); g.moveTo(x, y1); g.lineTo(x, y1 + 1 * u); g.stroke(); }
}
