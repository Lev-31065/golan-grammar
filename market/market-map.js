// market-map.js — MARKET TRADERS: the 4 places of each country (the market, the town, nature, the beach):
// where the stalls, walls, water and people are, and the drawing of each place in that country's look
// (Jerusalem stone and the Dead Sea; Mexican colors with papel picado; Seattle brick and fir trees; Berlin's
// graffiti wall, Altbau houses and Rügen's chalk cliffs).
//
// A place is a grid of squares (MK.tile map units each). Every place has the same layout in every country,
// drawn in that country's look: the market has 8 stalls (4 up, 4 down) and MY stall in the middle; the
// town has 2 shops and a cart; nature has 1 shop; the beach has 2. Which trader stands where: MK_ROSTER.

const MK_ROSTER = {
  il: { market: ["rocks", "produce", "spices", "sweets", "deli", "jewelry", "crafts", "flowers"], town: ["antiques", "souvenirs", "kaak"], nature: ["deadsea"], beach: ["kiosk", "flea"] },
  mx: { market: ["rocks", "produce", "chiles", "sweets", "crafts", "silver", "toys", "juice"], town: ["antiques", "books", "street"], nature: ["pyramid"], beach: ["playa", "fisher"] },
  us: { market: ["rocks", "produce", "fish", "flowers", "bakery", "honey", "crafts", "spices"], town: ["antiques", "books", "cart"], nature: ["gift"], beach: ["kiosk", "surf"] },
  de: { market: ["rocks", "antiques", "vinyl", "clothes", "toys", "books", "imbiss", "obst"], town: ["spaeti", "baeckerei", "doener"], nature: ["kiosk"], beach: ["bernstein", "fisch"] },
};

const MK_THEMES = {
  il: {
    market: { ground: "#d9c7a3", pave: "slab", bld: ["#eadcbf", "#e3d2b0", "#efe1c6"], roof: "#cbb690", win: "arch", over: "roof" },
    town: { ground: "#d5c29d", pave: "big", bld: ["#e7d6b4", "#dfcca7", "#e9dbbd"], roof: "#c6b088", win: "arch", band: "jerusalem" },
    nature: { ground: "#e7d2a5", pave: "sand", water: "#55b8c6", shore: "#f4efe3", band: "deadsea", things: ["rock", "salt", "acacia", "rock", "salt"] },
    beach: { ground: "#f1d9a1", pave: "sand", water: "#2f88c4", walk: "#d8d0c3", bld: ["#f4f2ec", "#eee8da", "#e9e2d0"], win: "square", band: "jaffa", things: ["umbrella", "palm", "umbrella"] },
  },
  mx: {
    market: { ground: "#c98a62", pave: "terracotta", bld: ["#e46b8f", "#f2c14e", "#3a86c8", "#f08a3c", "#4fb286"], roof: "#a65b3b", win: "square", over: "papel" },
    town: { ground: "#bab4a9", pave: "big", bld: ["#c98f6b", "#dab48d", "#b8735a", "#e0c49b"], roof: "#9c6a4e", win: "arch", band: "zocalo" },
    nature: { ground: "#d6c388", pave: "drygrass", band: "pyramid", noWater: true, things: ["cactus", "agave", "rock", "cactus", "agave"] },
    beach: { ground: "#efcf8e", pave: "sand", water: "#1f7fb8", walk: "#d4b68c", bld: ["#f3e2c7", "#f08a3c", "#3a86c8", "#e46b8f"], win: "square", band: "palms", things: ["umbrella", "palm", "palm"] },
  },
  us: {
    market: { ground: "#8d6c55", pave: "plank", bld: ["#9c4a3a", "#a85a44", "#7d3f33"], roof: "#5a3a30", win: "square", over: "roof", sign: true },
    town: { ground: "#aaa59b", pave: "cobble", bld: ["#9c4a3a", "#b3684e", "#7d5546", "#c08a5e"], roof: "#5a3a30", win: "square", band: "seattle" },
    nature: { ground: "#79a660", pave: "grass", water: "#4b7d99", shore: "#cfc6ae", band: "firs", things: ["fir", "rock", "fern", "fir", "fern"] },
    beach: { ground: "#d9ccad", pave: "sand", water: "#4b7d99", walk: "#bab6ae", bld: ["#e9e4d8", "#c4d4dc", "#d8c3a5"], win: "square", band: "olympics", things: ["log", "log", "umbrella"] },
  },
  de: {
    market: { ground: "#bab39d", pave: "gravel", bld: ["#e8dfc9", "#d9c7a6", "#cfd8d6", "#e6c9b5"], roof: "#8b6f5c", win: "square", over: "tents", band: "mauer" },
    town: { ground: "#a9a49b", pave: "cobble", bld: ["#e9c9a0", "#b9d1c9", "#e6b8a8", "#d8d0e8", "#f0e2b0"], roof: "#8b5a48", win: "square", band: "kreuzberg" },
    nature: { ground: "#6f9a56", pave: "forest", water: "#3f6f86", shore: "#c9c2a4", band: "pines", things: ["pine", "rock", "bush", "pine", "pine"] },
    beach: { ground: "#ebe1c4", pave: "sand", water: "#5f8fa6", walk: "#cfc8b8", bld: ["#f2efe6"], win: "square", band: "chalk", things: ["strandkorb", "strandkorb", "umbrella"] },
  },
};

const MK_W = 26, MK_H = 20;

// ---------- Building a place ----------

function mkMakeZone(country, zoneId) {
  const z = {
    id: zoneId, country, w: MK_W, h: MK_H,
    theme: MK_THEMES[country][zoneId],
    solid: new Uint8Array(MK_W * MK_H),
    things: [],        // what is drawn (buildings, stalls, trees…), each { kind, x, y, w, h, … } in squares
    points: [],        // where you can do something: { kind: "trader" | "mine" | "person" | "stop" | "exit", x, y, … }
    findTiles: [],     // squares where finds can show up
    walkTiles: [],     // squares where the crowd may walk
  };
  const block = (x, y, w, h, kind, more = {}) => {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < MK_W && j < MK_H) z.solid[j * MK_W + i] = 1;
    if (kind) z.things.push({ kind, x, y, w, h, ...more });
  };
  const roster = MK_ROSTER[country][zoneId];
  const trader = (k, box, at, face, style = "stall") => {
    const id = roster[k];
    block(box[0], box[1], box[2], box[3], style, { trader: id, face });
    z.points.push({ kind: "trader", id, x: at[0], y: at[1], box });
  };
  const rand = mkRand(country + zoneId);
  const T = z.theme;

  if (zoneId === "market") {
    block(0, 0, MK_W, 3, "band");                 // the houses along the top
    block(0, 17, MK_W, 3, "band", { low: true }); // …and along the bottom
    block(0, 3, 1, 6); block(0, 11, 1, 6);        // left wall (a gap at rows 9–10: the way to the town)
    block(MK_W - 1, 3, 1, 14);                    // right wall
    [1, 7, 14, 20].forEach((x, k) => trader(k, [x, 3, 5, 2], [x + 2, 5], "down"));
    [1, 7, 14, 20].forEach((x, k) => trader(k + 4, [x, 14, 5, 2], [x + 2, 13], "up"));
    block(11, 8, 4, 2, "mine");
    z.points.push({ kind: "mine", x: 13, y: 10, box: [11, 8, 4, 2] });
    z.points.push({ kind: "stop", x: 23, y: 16 });
    z.things.push({ kind: "busstop", x: 23, y: 16, w: 1, h: 1 });
    z.points.push({ kind: "exit", x: 0, y: 9, to: "town" }, { kind: "exit", x: 0, y: 10, to: "town" });
    z.things.push({ kind: "arrow", x: 1, y: 9, w: 1, h: 2, to: "town", dir: "left" });
    z.people = [[4, 9], [20, 10]];
    for (const [x, y] of [[6, 6], [19, 6], [6, 12], [19, 12]]) block(x, y, 1, 1, "crate", { n: Math.floor(rand() * 3) });
  } else if (zoneId === "town") {
    block(0, 0, MK_W, 4, "band");
    block(0, 4, 5, 5, "house");
    block(0, 9, 1, 3);
    block(0, 12, 5, 8, "house");
    block(8, 16, 4, 4, "house"); block(15, 16, 4, 4, "house");
    trader(0, [8, 14, 4, 2], [9, 13], "up");
    trader(1, [15, 14, 4, 2], [16, 13], "up");
    trader(2, [10, 6, 2, 1], [10, 7], "down", "cart");
    block(22, 12, 4, 8, "house"); block(21, 4, 5, 4, "house");
    block(MK_W - 1, 8, 1, 1); block(MK_W - 1, 11, 1, 1);
    block(5, 19, 17, 1, "house");
    z.points.push({ kind: "exit", x: MK_W - 1, y: 9, to: "market" }, { kind: "exit", x: MK_W - 1, y: 10, to: "market" });
    z.things.push({ kind: "arrow", x: MK_W - 2, y: 9, w: 1, h: 2, to: "market", dir: "right" });
    block(16, 9, 2, 2, "fountain");
    z.people = [[17, 6], [6, 16]];
  } else if (zoneId === "nature") {
    block(0, 0, MK_W, 4, "band");
    if (!T.noWater) block(0, 15, MK_W, 5, "water");
    else block(0, 16, MK_W, 4, "field");
    block(18, 5, 4, 2, "hut", { trader: roster[0] });
    z.points.push({ kind: "trader", id: roster[0], x: 19, y: 7, box: [18, 5, 4, 2] });
    z.points.push({ kind: "stop", x: 3, y: 5 });
    z.things.push({ kind: "busstop", x: 3, y: 5, w: 1, h: 1 });
    const keep = new Set(["3,5", "3,6", "19,7", "8,10", "15,12", "4,6", "19,8"]);
    for (let i = 0; i < 26; i++) {
      const x = 1 + Math.floor(rand() * (MK_W - 2)), y = 5 + Math.floor(rand() * 9);
      if (keep.has(`${x},${y}`) || (x >= 17 && x <= 22 && y <= 8) || z.solid[y * MK_W + x]) continue;
      const kind = T.things[i % T.things.length];
      block(x, y, 1, 1, kind, { r: rand() });
    }
    z.people = [[8, 10], [15, 12]];
  } else if (zoneId === "beach") {
    block(0, 0, MK_W, 3, "band");
    block(0, 15, MK_W, 5, "water");
    trader(0, [4, 5, 4, 2], [5, 7], "down", "kiosk");
    trader(1, [17, 5, 4, 2], [18, 7], "down", "kiosk");
    z.points.push({ kind: "stop", x: 23, y: 4 });
    z.things.push({ kind: "busstop", x: 23, y: 4, w: 1, h: 1 });
    block(12, 8, 2, 2, "lifeguard");
    const spots = [[2, 10], [9, 11], [16, 10], [22, 12], [7, 8], [20, 9]];
    spots.forEach(([x, y], i) => block(x, y, 1, 1, T.things[i % T.things.length], { r: rand() }));
    z.people = [[10, 12], [21, 11]];
  }

  // Squares to find things on, and for the crowd to walk on.
  const used = new Set(z.points.map((p) => `${p.x},${p.y}`));
  for (let y = 0; y < MK_H; y++) for (let x = 0; x < MK_W; x++) {
    if (z.solid[y * MK_W + x]) continue;
    if (x === 0 || x === MK_W - 1) continue;
    z.walkTiles.push([x, y]);
    if (used.has(`${x},${y}`)) continue;
    if (zoneId === "beach" && y < 8) continue;
    if (zoneId === "market" && (y === 5 || y === 13)) continue; // (not right in front of a stall)
    z.findTiles.push([x, y]);
  }
  return z;
}

function mkSolid(z, x, y) {
  if (x < 0 || y < 0 || x >= z.w || y >= z.h) return true;
  return z.solid[y * z.w + x] === 1;
}

// The shortest way from one square to another (8 directions, no cutting corners). A list of squares, or null.
function mkPath(z, from, to) {
  const W = z.w, N = W * z.h;
  const start = from[1] * W + from[0], goal = to[1] * W + to[0];
  if (mkSolid(z, to[0], to[1])) return null;
  const dist = new Float32Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1), done = new Uint8Array(N);
  dist[start] = 0;
  const open = [start];
  while (open.length) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (dist[open[i]] < dist[open[bi]]) bi = i;
    const cur = open[bi];
    open[bi] = open[open.length - 1]; open.pop();
    if (done[cur]) continue;
    done[cur] = 1;
    if (cur === goal) break;
    const cx = cur % W, cy = (cur / W) | 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const nx = cx + dx, ny = cy + dy;
      if (mkSolid(z, nx, ny)) continue;
      if (dx && dy && (mkSolid(z, cx + dx, cy) || mkSolid(z, cx, cy + dy))) continue;
      const ni = ny * W + nx, nd = dist[cur] + (dx && dy ? 1.414 : 1);
      if (nd < dist[ni]) { dist[ni] = nd; prev[ni] = cur; open.push(ni); }
    }
  }
  if (!done[goal]) return null;
  const path = [];
  for (let at = goal; at !== -1 && at !== start; at = prev[at]) path.push([at % W, (at / W) | 0]);
  return path.reverse();
}

// ---------- Drawing a place (once, into its own picture) ----------

function mkDrawPave(ctx, z, px, py, pw, ph, T, rand) {
  const t = MK.tile;
  ctx.fillStyle = T.ground;
  ctx.fillRect(px, py, pw, ph);
  const kind = T.pave;
  ctx.save();
  ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
  if (kind === "slab" || kind === "big" || kind === "terracotta" || kind === "cobble") {
    const size = kind === "slab" ? t * 0.75 : kind === "big" ? t : kind === "terracotta" ? t * 0.5 : t * 0.33;
    for (let y = py; y < py + ph; y += size) {
      const off = (Math.round((y - py) / size) % 2) * size * 0.5;
      for (let x = px - off; x < px + pw; x += size) {
        ctx.fillStyle = mkShade(T.ground, (rand() - 0.5) * 0.12);
        if (kind === "cobble") { mkEllipse(ctx, x + size / 2, y + size / 2, size * 0.46, size * 0.4); ctx.fill(); }
        else ctx.fillRect(x + 1, y + 1, size - 2, size - 2);
      }
    }
    ctx.strokeStyle = "rgba(90,70,50,0.12)"; ctx.lineWidth = 1;
  } else if (kind === "plank") {
    const size = t * 0.35;
    for (let y = py; y < py + ph; y += size) {
      ctx.fillStyle = mkShade(T.ground, (rand() - 0.5) * 0.15);
      ctx.fillRect(px, y, pw, size - 2);
      ctx.fillStyle = "rgba(40,20,10,0.25)";
      for (let x = px + rand() * t * 3; x < px + pw; x += t * (2 + rand() * 3)) ctx.fillRect(x, y, 2, size - 2);
    }
  } else {
    // sand, grass, gravel, forest floor: lots of little specks and tufts
    const count = (pw * ph) / (t * t) * 26;
    for (let i = 0; i < count; i++) {
      const x = px + rand() * pw, y = py + rand() * ph;
      ctx.fillStyle = mkShade(T.ground, (rand() - 0.5) * (kind === "sand" ? 0.18 : 0.3));
      if (kind === "grass" || kind === "forest" || kind === "drygrass") {
        ctx.fillRect(x, y, 2, 5 + rand() * 4);
      } else { mkEllipse(ctx, x, y, 1 + rand() * 2.5, 1 + rand() * 2); ctx.fill(); }
    }
    if (kind === "forest") for (let i = 0; i < count / 12; i++) { ctx.fillStyle = rand() < 0.5 ? "#8a6a3a" : "#5c7a3a"; mkEllipse(ctx, px + rand() * pw, py + rand() * ph, 3, 1.6, rand() * 3); ctx.fill(); }
  }
  ctx.restore();
}

function mkWindow(ctx, x, y, w, h, style, wall) {
  ctx.fillStyle = mkShade(wall, -0.55);
  if (style === "arch") {
    ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + w / 2); ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(120,170,200,0.35)"; ctx.fillRect(x + 2, y + w / 2, w - 4, h - w / 2 - 2);
  } else {
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(140,180,210,0.4)"; ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    ctx.fillStyle = mkShade(wall, -0.25); ctx.fillRect(x - 2, y + h, w + 4, 3);
  }
}

// A house seen from above and a little from the front: its roof, then its wall with windows.
function mkDrawHouse(ctx, x, y, w, h, wall, roof, win, rand, low) {
  const wallH = Math.min(h * 0.62, MK.tile * (low ? 1.1 : 1.7));
  ctx.fillStyle = roof || mkShade(wall, -0.18);
  ctx.fillRect(x, y, w, h - wallH);
  ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.fillRect(x, y, w, 3);
  ctx.fillStyle = wall;
  ctx.fillRect(x, y + h - wallH, w, wallH);
  const g = ctx.createLinearGradient(0, y + h - wallH, 0, y + h);
  g.addColorStop(0, "rgba(0,0,0,0.12)"); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.fillRect(x, y + h - wallH, w, wallH);
  const ww = MK.tile * 0.28, wh = wallH * 0.36;
  for (let wx = x + MK.tile * 0.25; wx < x + w - ww; wx += MK.tile * 0.62) {
    if (rand() < 0.15) continue;
    mkWindow(ctx, wx, y + h - wallH + wallH * 0.18, ww, wh, win, wall);
  }
  ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(x, y + h, w, 5);
}

// Each country's big picture along the top of a place (the city wall, the pyramid, the chalk cliffs…).
function mkDrawBand(ctx, z, T, rand) {
  const t = MK.tile, W = z.w * t;
  const thing = z.things.find((th) => th.kind === "band" && !th.low);
  const h = thing.h * t;
  const band = T.band || "houses";
  const sky = (top, bottom) => { const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bottom); ctx.fillStyle = g; ctx.fillRect(0, 0, W, h); };
  if (band === "jerusalem") {
    sky("#a9d4f0", "#e8f1f2");
    ctx.fillStyle = "#e2cfa6"; // the city wall with battlements
    ctx.fillRect(0, h * 0.45, W, h * 0.55);
    for (let x = 0; x < W; x += t * 0.5) ctx.fillRect(x, h * 0.38, t * 0.28, h * 0.08);
    ctx.fillStyle = "rgba(120,90,50,0.15)"; for (let y = h * 0.5; y < h; y += t * 0.33) ctx.fillRect(0, y, W, 1);
    const tx = W * 0.5; // Jaffa Gate with the Tower of David behind it
    ctx.fillStyle = "#d8c398"; ctx.fillRect(tx + t * 2, h * 0.05, t * 1.6, h * 0.5);
    ctx.fillStyle = "#cdb88c"; mkEllipse(ctx, tx + t * 2.8, h * 0.08, t * 0.8, t * 0.25); ctx.fill();
    ctx.fillStyle = "#e6d3aa"; ctx.fillRect(tx - t * 1.2, h * 0.25, t * 2.4, h * 0.75);
    for (let x = tx - t * 1.2; x < tx + t * 1.2; x += t * 0.4) ctx.fillRect(x, h * 0.19, t * 0.22, h * 0.07);
    ctx.fillStyle = "#5b4a36"; ctx.beginPath(); ctx.moveTo(tx - t * 0.5, h); ctx.lineTo(tx - t * 0.5, h * 0.62); ctx.arc(tx, h * 0.62, t * 0.5, Math.PI, 0); ctx.lineTo(tx + t * 0.5, h); ctx.fill();
  } else if (band === "zocalo") {
    sky("#8fc9f2", "#e9f3f7");
    ctx.fillStyle = "#c7a886"; ctx.fillRect(t * 4, h * 0.3, t * 10, h * 0.7); // the cathedral
    for (const bx of [t * 4, t * 12]) { ctx.fillStyle = "#bf9d7a"; ctx.fillRect(bx, h * 0.02, t * 2, h * 0.98); ctx.fillStyle = "#9c7b5c"; mkEllipse(ctx, bx + t, h * 0.04, t * 0.7, t * 0.35); ctx.fill(); }
    ctx.fillStyle = "#8a6a4e"; mkEllipse(ctx, t * 9, h * 0.32, t * 1.1, t * 0.6); ctx.fill();
    ctx.fillStyle = "#4a3a2a"; ctx.beginPath(); ctx.moveTo(t * 8.4, h); ctx.lineTo(t * 8.4, h * 0.62); ctx.arc(t * 9, h * 0.62, t * 0.6, Math.PI, 0); ctx.lineTo(t * 9.6, h); ctx.fill();
    ctx.fillStyle = "#d8b48a"; ctx.fillRect(t * 15, h * 0.45, W - t * 15, h * 0.55); // the palace
    for (let x = t * 15.4; x < W; x += t * 0.8) { ctx.fillStyle = "#6a4e36"; ctx.fillRect(x, h * 0.6, t * 0.3, h * 0.25); }
    ctx.strokeStyle = "#666"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(t * 19, h); ctx.lineTo(t * 19, h * 0.02); ctx.stroke(); // the big flag
    const fw = t * 2.4, fh = t * 1.4;
    ["#006847", "#ffffff", "#ce1126"].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(t * 19, h * 0.03 + 0, 0, 0); ctx.fillRect(t * 19 + i * fw / 3, h * 0.03, fw / 3, fh); });
    ctx.fillStyle = "#8a5a2a"; mkEllipse(ctx, t * 19 + fw / 2, h * 0.03 + fh / 2, t * 0.15, t * 0.15); ctx.fill();
    ctx.fillStyle = "#e0d6c3"; ctx.fillRect(0, h * 0.55, t * 4, h * 0.45);
  } else if (band === "seattle") {
    sky("#b9c9d6", "#dde5ea");
    ctx.fillStyle = "#9fb0bd"; // the skyline far away, with the Space Needle
    for (let x = 0; x < W; x += t * 0.9) { const bh = h * (0.3 + rand() * 0.45); ctx.fillRect(x, h - bh, t * 0.8, bh); }
    const nx = W * 0.78;
    ctx.fillStyle = "#7f8f9b"; ctx.fillRect(nx - 2, h * 0.12, 4, h * 0.88);
    ctx.beginPath(); ctx.moveTo(nx - t * 0.6, h); ctx.lineTo(nx - 3, h * 0.3); ctx.lineTo(nx + 3, h * 0.3); ctx.lineTo(nx + t * 0.6, h); ctx.fill();
    mkEllipse(ctx, nx, h * 0.12, t * 0.75, t * 0.15); ctx.fill();
    ctx.fillRect(nx - 1, 0, 2, h * 0.1);
    for (let x = 0; x < W; x += t * 3) mkDrawHouse(ctx, x, h * 0.35, t * 3, h * 0.65, T.bld[Math.floor(rand() * T.bld.length)], T.roof, T.win, rand, true);
  } else if (band === "kreuzberg") {
    sky("#c3d6e6", "#eef2f4");
    ctx.fillStyle = "#9aa7b2"; const fx = W * 0.2; // the TV tower far away
    ctx.fillRect(fx - 3, h * 0.05, 6, h * 0.9); mkEllipse(ctx, fx, h * 0.25, t * 0.32, t * 0.32); ctx.fill(); ctx.fillRect(fx - 1, 0, 2, h * 0.1);
    for (let x = 0; x < W; x += t * 2.5) mkDrawHouse(ctx, x, h * 0.18, t * 2.5, h * 0.82, T.bld[Math.floor(rand() * T.bld.length)], T.roof, T.win, rand);
    // the elevated U-Bahn with a yellow train
    ctx.fillStyle = "#5a5f63"; ctx.fillRect(0, h * 0.55, W, t * 0.25);
    for (let x = t; x < W; x += t * 3) ctx.fillRect(x, h * 0.55, t * 0.2, h * 0.45);
    ctx.fillStyle = "#f5c518"; mkRoundRect(ctx, W * 0.45, h * 0.55 - t * 0.55, t * 5, t * 0.55, 6); ctx.fill();
    ctx.fillStyle = "#3a4a5a"; for (let x = W * 0.45 + t * 0.3; x < W * 0.45 + t * 4.8; x += t * 0.6) ctx.fillRect(x, h * 0.55 - t * 0.45, t * 0.35, t * 0.22);
  } else if (band === "deadsea") {
    sky("#9fd3ee", "#f3e6d0");
    ctx.fillStyle = "#c79e7f"; ctx.beginPath(); ctx.moveTo(0, h); // the mountains of Moab across the water, pink in the haze
    for (let x = 0; x <= W; x += t) ctx.lineTo(x, h * (0.25 + Math.sin(x * 0.013) * 0.08 + rand() * 0.06));
    ctx.lineTo(W, h); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(0, h * 0.5, W, h * 0.5);
    ctx.fillStyle = "#b98d6a"; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h * 0.55);
    for (let x = 0; x <= W; x += t) ctx.lineTo(x, h * (0.62 + rand() * 0.08)); ctx.lineTo(W, h); ctx.fill();
  } else if (band === "pyramid") {
    sky("#8fc9f2", "#eaf2f0");
    ctx.fillStyle = "#9aa28a"; ctx.beginPath(); ctx.moveTo(0, h); for (let x = 0; x <= W; x += t) ctx.lineTo(x, h * (0.35 + Math.sin(x * 0.01) * 0.1)); ctx.lineTo(W, h); ctx.fill();
    const px = W * 0.55, base = t * 9; // the Pyramid of the Sun, in steps
    for (let k = 0; k < 5; k++) {
      const bw = base * (1 - k * 0.17), y = h - (k + 1) * h * 0.17;
      ctx.fillStyle = k % 2 ? "#a88a66" : "#b89a74";
      ctx.fillRect(px - bw / 2, y, bw, h * 0.17 + 1);
    }
    ctx.fillStyle = "#8f7454"; ctx.fillRect(px - t * 0.3, h * 0.15, t * 0.6, h * 0.85);
  } else if (band === "firs" || band === "pines") {
    sky(band === "firs" ? "#b9c9d6" : "#bcd3e4", "#e5ece6");
    for (let row = 0; row < 3; row++) for (let x = -t * 0.5; x < W + t; x += t * (0.55 + rand() * 0.3)) {
      const th = h * (0.55 + rand() * 0.35), bx = x, by = h * (0.55 + row * 0.2);
      mkDrawTree(ctx, bx, by, th, band === "firs" ? "fir" : "pine", rand, row);
    }
  } else if (band === "jaffa" || band === "palms") {
    sky("#8fd0f2", "#eef6f4");
    if (band === "jaffa") { // old Jaffa on its hill, with the clock tower
      ctx.fillStyle = "#e2cfa6"; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h * 0.35); ctx.quadraticCurveTo(t * 4, h * 0.1, t * 8, h * 0.45); ctx.lineTo(t * 8, h); ctx.fill();
      ctx.fillStyle = "#d8c398"; ctx.fillRect(t * 3, h * 0.02, t * 0.9, h * 0.5); ctx.fillStyle = "#fff"; mkEllipse(ctx, t * 3.45, h * 0.15, t * 0.25, t * 0.25); ctx.fill();
    }
    for (let x = band === "jaffa" ? t * 8 : 0; x < W; x += t * 2.6) mkDrawHouse(ctx, x, h * 0.25, t * 2.4, h * 0.75, T.bld[Math.floor(rand() * T.bld.length)], null, T.win, rand, true);
  } else if (band === "olympics") {
    sky("#b9cbe0", "#e8eef0");
    ctx.fillStyle = "#c9d3de"; ctx.beginPath(); ctx.moveTo(0, h * 0.7); // the Olympic mountains over the water
    for (let x = 0; x <= W; x += t * 0.8) ctx.lineTo(x, h * (0.15 + Math.abs(Math.sin(x * 0.02)) * 0.3 + rand() * 0.08));
    ctx.lineTo(W, h * 0.7); ctx.fill();
    ctx.fillStyle = "#f4f7fa"; ctx.beginPath(); for (let x = 0; x <= W; x += t * 0.8) { const yy = h * (0.15 + Math.abs(Math.sin(x * 0.02)) * 0.3); ctx.moveTo(x - t * 0.3, yy + 10); ctx.lineTo(x, yy); ctx.lineTo(x + t * 0.3, yy + 10); } ctx.fill();
    for (let x = 0; x < W; x += t * 3.2) mkDrawHouse(ctx, x, h * 0.55, t * 3, h * 0.45, T.bld[Math.floor(rand() * T.bld.length)], null, T.win, rand, true);
  } else if (band === "chalk") {
    sky("#a9c7e0", "#eef2f4");
    ctx.fillStyle = "#f6f4ee"; ctx.beginPath(); ctx.moveTo(0, h); // Rügen's white chalk cliffs, with beech trees on top
    for (let x = 0; x <= W; x += t * 0.7) ctx.lineTo(x, h * (0.2 + Math.abs(Math.sin(x * 0.03)) * 0.2 + rand() * 0.05));
    ctx.lineTo(W, h); ctx.fill();
    ctx.strokeStyle = "rgba(150,140,120,0.35)"; for (let x = 0; x < W; x += t * 0.4) { ctx.beginPath(); ctx.moveTo(x, h * 0.35); ctx.lineTo(x + 6, h); ctx.stroke(); }
    ctx.fillStyle = "#5f8a3a"; for (let x = 0; x < W; x += t * 0.5) { mkEllipse(ctx, x, h * (0.18 + Math.abs(Math.sin(x * 0.03)) * 0.2), t * 0.4, t * 0.25); ctx.fill(); }
  } else if (band === "mauer") {
    sky("#bcd3e4", "#eef2f4");
    // the old Wall with its graffiti, Mauerpark's famous one
    ctx.fillStyle = "#cfcac0"; ctx.fillRect(0, h * 0.25, W, h * 0.75);
    ctx.fillStyle = "#bfb9ae"; ctx.fillRect(0, h * 0.2, W, h * 0.08);
    const paint = ["#e63946", "#f4a261", "#2a9d8f", "#457b9d", "#ffbe0b", "#8338ec", "#3a86ff", "#06d6a0", "#ff006e"];
    for (let i = 0; i < 70; i++) {
      ctx.fillStyle = paint[i % paint.length]; ctx.globalAlpha = 0.75;
      const x = rand() * W, y = h * (0.3 + rand() * 0.6);
      if (i % 3 === 0) { ctx.font = `900 ${Math.round(t * (0.4 + rand() * 0.4))}px sans-serif`; ctx.fillText(["MAUER", "PARK", "BERLIN", "♥", "ZUSAMMEN", "★", "FRIEDEN"][i % 7], x, y + t * 0.3); }
      else { mkEllipse(ctx, x, y, t * (0.3 + rand() * 0.6), t * (0.15 + rand() * 0.3), rand() * 3); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    for (let x = 0; x < W; x += t * 1.2) { ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(x, h * 0.25, 2, h * 0.75); }
  } else {
    // a row of houses (the market's top and bottom)
    sky("#a9d4f0", "#e8f1f2");
    for (let x = 0; x < W; x += t * 2.6) mkDrawHouse(ctx, x, 0, t * 2.6, h, T.bld[Math.floor(rand() * T.bld.length)], T.roof, T.win, rand);
    if (T.sign) { // Seattle's market: the big red sign and the clock
      const sx = W * 0.5;
      ctx.fillStyle = "#2b2b2b"; mkRoundRect(ctx, sx - t * 3.5, h * 0.12, t * 7, t * 0.9, 6); ctx.fill();
      ctx.fillStyle = "#ff3b2f"; ctx.font = `900 ${Math.round(t * 0.6)}px sans-serif`; ctx.textAlign = "center";
      ctx.shadowColor = "#ff3b2f"; ctx.shadowBlur = 12; ctx.fillText("PUBLIC MARKET", sx, h * 0.12 + t * 0.68); ctx.shadowBlur = 0;
      ctx.fillStyle = "#fff"; mkEllipse(ctx, sx + t * 4.4, h * 0.3, t * 0.5, t * 0.5); ctx.fill(); ctx.strokeStyle = "#222"; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sx + t * 4.4, h * 0.3); ctx.lineTo(sx + t * 4.4, h * 0.3 - t * 0.35); ctx.moveTo(sx + t * 4.4, h * 0.3); ctx.lineTo(sx + t * 4.65, h * 0.3); ctx.stroke();
      ctx.textAlign = "start";
    }
  }
}

function mkDrawTree(ctx, x, y, h, kind, rand, row = 0) {
  ctx.save();
  if (kind === "fir" || kind === "pine") {
    const dark = kind === "fir" ? ["#1f4d3a", "#2a5e44", "#356e4e"] : ["#2f5a2e", "#3d6e37", "#4b7d40"];
    ctx.fillStyle = "#5a3d28"; ctx.fillRect(x - h * 0.03, y - h * 0.2, h * 0.06, h * 0.2);
    if (kind === "pine") { ctx.fillStyle = "#8a5a3a"; ctx.fillRect(x - h * 0.025, y - h * 0.75, h * 0.05, h * 0.6); }
    const layers = kind === "fir" ? 4 : 2;
    for (let k = 0; k < layers; k++) {
      ctx.fillStyle = dark[(k + row) % 3];
      const ly = y - h * 0.15 - k * h * (kind === "fir" ? 0.2 : 0.18) - (kind === "pine" ? h * 0.45 : 0);
      const lw = h * (kind === "fir" ? 0.34 - k * 0.06 : 0.3 - k * 0.05);
      if (kind === "fir") { ctx.beginPath(); ctx.moveTo(x - lw, ly); ctx.lineTo(x, ly - h * 0.35); ctx.lineTo(x + lw, ly); ctx.closePath(); ctx.fill(); }
      else { mkEllipse(ctx, x, ly, lw, h * 0.12); ctx.fill(); }
    }
  } else if (kind === "palm") {
    ctx.strokeStyle = "#8a6a44"; ctx.lineWidth = h * 0.07; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + h * 0.15, y - h * 0.5, x + h * 0.05, y - h * 0.9); ctx.stroke();
    ctx.fillStyle = "#3f8f3a";
    for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.5; ctx.save(); ctx.translate(x + h * 0.05, y - h * 0.9); ctx.rotate(a); mkEllipse(ctx, h * 0.25, 0, h * 0.28, h * 0.06); ctx.fill(); ctx.restore(); }
  } else if (kind === "acacia") {
    ctx.strokeStyle = "#6b4a2e"; ctx.lineWidth = h * 0.05;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h * 0.45); ctx.lineTo(x - h * 0.2, y - h * 0.65); ctx.moveTo(x, y - h * 0.45); ctx.lineTo(x + h * 0.22, y - h * 0.62); ctx.stroke();
    ctx.fillStyle = "#7d9a4a"; mkEllipse(ctx, x, y - h * 0.68, h * 0.42, h * 0.12); ctx.fill();
    ctx.fillStyle = "#93ad5a"; mkEllipse(ctx, x - h * 0.05, y - h * 0.72, h * 0.3, h * 0.07); ctx.fill();
  } else {
    ctx.fillStyle = "#5a3d28"; ctx.fillRect(x - h * 0.04, y - h * 0.3, h * 0.08, h * 0.3);
    ctx.fillStyle = "#4f8a3c"; mkEllipse(ctx, x, y - h * 0.55, h * 0.3, h * 0.28); ctx.fill();
  }
  ctx.restore();
}

// A stall: its counter with the trader's things on it, and the striped awning over it.
function mkDrawStallBox(ctx, x, y, w, h, colors, face, goods, kind = "stall") {
  const t = MK.tile;
  const [a, b] = colors && colors.length ? colors : ["#c0392b", "#f5efe0"];
  // poles and the back table
  ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(x + 4, y + h - 4, w - 8, 8);
  const counterY = face === "down" ? y + h * 0.55 : y + h * 0.05;
  // the awning (seen from above: stripes)
  const awY = face === "down" ? y - t * 0.15 : y + h * 0.35;
  const awH = h * 0.6;
  if (kind !== "cart") {
    ctx.save();
    mkRoundRect(ctx, x - 3, awY, w + 6, awH, 6); ctx.clip();
    const stripe = t * 0.4;
    for (let sx = x - 3, k = 0; sx < x + w + 6; sx += stripe, k++) { ctx.fillStyle = k % 2 ? b : a; ctx.fillRect(sx, awY, stripe, awH); }
    ctx.fillStyle = "rgba(255,255,255,0.15)"; ctx.fillRect(x - 3, awY, w + 6, awH * 0.3);
    ctx.restore();
    // scalloped edge on the side facing the walkway
    const edgeY = face === "down" ? awY + awH : awY;
    for (let sx = x - 3, k = 0; sx < x + w + 3; sx += stripe, k++) { ctx.fillStyle = k % 2 ? b : a; ctx.beginPath(); ctx.arc(sx + stripe / 2, edgeY, stripe / 2, 0, Math.PI); ctx.fill(); }
  }
  // the counter
  const cH = h * 0.42;
  const wood = kind === "cart" ? "#3f7fbf" : "#9b6b43";
  ctx.fillStyle = mkShade(wood, -0.25); ctx.fillRect(x + 2, counterY + cH * 0.6, w - 4, cH * 0.45);
  ctx.fillStyle = wood; mkRoundRect(ctx, x, counterY, w, cH * 0.7, 4); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.15)"; ctx.fillRect(x, counterY, w, 3);
  if (kind === "cart") { ctx.fillStyle = "#333"; for (const wx of [x + w * 0.2, x + w * 0.8]) { mkEllipse(ctx, wx, counterY + cH * 1.05, t * 0.14, t * 0.14); ctx.fill(); } ctx.fillStyle = "#e74c3c"; ctx.fillRect(x + w * 0.4, counterY - t * 0.6, 3, t * 0.6); ctx.beginPath(); ctx.arc(x + w * 0.4, counterY - t * 0.6, t * 0.55, Math.PI, 0); ctx.fill(); }
  // the things on the counter
  if (goods && goods.length) {
    const n = Math.min(goods.length, Math.max(2, Math.floor(w / (t * 0.45))));
    for (let i = 0; i < n; i++) {
      const gx = x + (i + 0.5) * (w / n), gy = counterY + cH * 0.32;
      mkDrawItemAt(ctx, goods[i], gx, gy, t * 0.5);
    }
  }
}

// An item drawn right onto a picture (its art, or its emoji).
function mkDrawItemAt(ctx, item, x, y, size) {
  if (!item) return;
  if (item.art && item.art.art === "shell") mkDrawShell(ctx, x, y, size, item.art, item.id);
  else if (item.art) mkDrawStone(ctx, x, y, size, item.art, item.id);
  else {
    ctx.save();
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `${Math.round(size * 0.85)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
    ctx.fillText([...(item.emoji || "📦")][0], x, y);
    ctx.restore();
  }
}

function mkDrawThing(ctx, th, T, rand, items) {
  const t = MK.tile;
  const x = th.x * t, y = th.y * t, w = th.w * t, h = th.h * t;
  const k = th.kind;
  if (k === "house") mkDrawHouse(ctx, x, y, w, h, T.bld[Math.floor(rand() * T.bld.length)], T.roof, T.win, rand);
  else if (k === "band" && th.low) {
    for (let bx = 0; bx < w; bx += t * 2.6) mkDrawHouse(ctx, bx, y, t * 2.6, h, T.bld[Math.floor(rand() * T.bld.length)], T.roof, T.win, rand, true);
  } else if (k === "stall" || k === "kiosk" || k === "cart") {
    const person = mkPersonById(th.trader);
    const goods = (items || []).filter((it) => (it.sold || []).includes(th.trader)).slice(0, 8);
    if (k === "kiosk") { // a little hut with a window
      ctx.fillStyle = "#f2efe6"; ctx.fillRect(x, y, w, h * 0.75);
      ctx.fillStyle = (person && person.awning && person.awning[0]) || "#2f88c4"; ctx.fillRect(x - 4, y - 6, w + 8, h * 0.28);
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(x, y + h * 0.75, w, 6);
      mkDrawStallBox(ctx, x + t * 0.3, y + h * 0.3, w - t * 0.6, h * 0.7, person && person.awning, "down", goods, "cart");
    } else mkDrawStallBox(ctx, x, y, w, h, person && person.awning, th.face, goods, k);
  } else if (k === "mine") {
    mkDrawStallBox(ctx, x, y, w, h, ["#f2b134", "#fff7e0"], "up", null);
    ctx.fillStyle = "#fff8e7"; mkRoundRect(ctx, x + w * 0.2, y + h * 0.82, w * 0.6, t * 0.42, 5); ctx.fill();
    ctx.strokeStyle = "#b8862b"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#7a4e12"; ctx.font = `800 ${Math.round(t * 0.3)}px sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("⭐", x + w / 2, y + h * 0.82 + t * 0.21); ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
  } else if (k === "crate") {
    ctx.fillStyle = "#a9773f"; ctx.fillRect(x + 6, y + 10, t - 12, t - 14);
    ctx.strokeStyle = "#7d5428"; ctx.lineWidth = 2; ctx.strokeRect(x + 6, y + 10, t - 12, t - 14);
    ctx.font = `${Math.round(t * 0.32)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center";
    ctx.fillText(["🍊", "🍅", "🥔"][th.n || 0], x + t * 0.35, y + t * 0.5); ctx.fillText(["🍊", "🍅", "🥔"][th.n || 0], x + t * 0.65, y + t * 0.55); ctx.textAlign = "start";
  } else if (k === "fountain") {
    ctx.fillStyle = "#bdb5a5"; mkEllipse(ctx, x + w / 2, y + h / 2, w * 0.48, h * 0.42); ctx.fill();
    ctx.fillStyle = "#6fb6d6"; mkEllipse(ctx, x + w / 2, y + h / 2, w * 0.38, h * 0.32); ctx.fill();
    ctx.fillStyle = "#cfc7b6"; mkEllipse(ctx, x + w / 2, y + h / 2, w * 0.1, h * 0.1); ctx.fill();
  } else if (k === "busstop") {
    ctx.fillStyle = "#555"; ctx.fillRect(x + t * 0.45, y - t * 0.6, 4, t * 0.9);
    ctx.fillStyle = "#1f6fd1"; mkRoundRect(ctx, x + t * 0.2, y - t * 0.8, t * 0.6, t * 0.4, 5); ctx.fill();
    ctx.font = `${Math.round(t * 0.28)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("🚌", x + t * 0.5, y - t * 0.5); ctx.textAlign = "start";
  } else if (k === "arrow") {
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    const cx = x + w / 2, cy = y + h / 2, d = th.dir === "left" ? -1 : 1;
    ctx.beginPath(); ctx.moveTo(cx + d * t * 0.35, cy); ctx.lineTo(cx - d * t * 0.1, cy - t * 0.3); ctx.lineTo(cx - d * t * 0.1, cy + t * 0.3); ctx.fill();
  } else if (k === "water") {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, mkShade(T.water, 0.15)); g.addColorStop(1, mkShade(T.water, -0.25));
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    if (T.band === "deadsea") { // white salt crusts along the shore
      ctx.fillStyle = "#f7f5ef";
      for (let i = 0; i < 26; i++) { mkEllipse(ctx, rand() * w, y + rand() * t * 1.2, t * (0.3 + rand() * 0.5), t * (0.1 + rand() * 0.15)); ctx.fill(); }
    }
    ctx.fillStyle = T.shore || mkShade(T.ground, 0.15); ctx.fillRect(x, y - 5, w, 6);
  } else if (k === "field") {
    ctx.fillStyle = mkShade(T.ground, -0.1); ctx.fillRect(x, y, w, h);
    for (let i = 0; i < 60; i++) mkDrawPlant(ctx, x + rand() * w, y + t * 0.6 + rand() * (h - t * 0.6), t * (0.5 + rand() * 0.4), rand() < 0.5 ? "agave" : "cactus", rand);
  } else if (k === "hut") {
    const person = mkPersonById(th.trader);
    mkDrawHouse(ctx, x, y - t * 0.6, w, h + t * 0.6, "#efe6d2", (person && person.awning && person.awning[0]) || "#b85c38", "square", rand, true);
    const goods = (items || []).filter((it) => (it.sold || []).includes(th.trader)).slice(0, 6);
    mkDrawStallBox(ctx, x + t * 0.3, y + h * 0.45, w - t * 0.6, h * 0.6, person && person.awning, "down", goods, "cart");
  } else if (k === "lifeguard") {
    ctx.strokeStyle = "#8a6a44"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x + 6, y + h); ctx.lineTo(x + w * 0.3, y + h * 0.3); ctx.moveTo(x + w - 6, y + h); ctx.lineTo(x + w * 0.7, y + h * 0.3); ctx.stroke();
    ctx.fillStyle = "#e9e2d0"; ctx.fillRect(x + w * 0.15, y + h * 0.05, w * 0.7, h * 0.35);
    ctx.fillStyle = "#e63946"; ctx.fillRect(x + w * 0.1, y - h * 0.05, w * 0.8, h * 0.14);
  } else mkDrawPlant(ctx, x + t / 2, y + t * 0.9, t, k, rand, th.r);
}

function mkDrawPlant(ctx, x, y, s, k, rand, r = 0.5) {
  ctx.save();
  if (k === "rock") {
    ctx.fillStyle = "rgba(0,0,0,0.2)"; mkEllipse(ctx, x, y - s * 0.05, s * 0.4, s * 0.1); ctx.fill();
    mkDrawStone(ctx, x, y - s * 0.3, s * 0.9, { shape: "chunky", c: [r < 0.5 ? "#9a8f80" : "#857a6c", "#6d6458"], pat: "speckle", gloss: 0.1 }, "map" + r);
  } else if (k === "salt") {
    ctx.fillStyle = "#f7f6f1"; ctx.beginPath(); ctx.moveTo(x - s * 0.4, y); ctx.lineTo(x - s * 0.15, y - s * 0.45); ctx.lineTo(x + s * 0.05, y - s * 0.25); ctx.lineTo(x + s * 0.2, y - s * 0.55); ctx.lineTo(x + s * 0.42, y); ctx.fill();
    ctx.fillStyle = "rgba(160,200,210,0.4)"; ctx.fillRect(x - s * 0.4, y - 3, s * 0.82, 3);
  } else if (k === "cactus") {
    ctx.fillStyle = "#4c8a4a";
    mkRoundRect(ctx, x - s * 0.09, y - s * 0.8, s * 0.18, s * 0.8, s * 0.09); ctx.fill();
    mkRoundRect(ctx, x - s * 0.32, y - s * 0.55, s * 0.12, s * 0.3, s * 0.06); ctx.fill(); ctx.fillRect(x - s * 0.3, y - s * 0.3, s * 0.25, s * 0.08);
    mkRoundRect(ctx, x + s * 0.2, y - s * 0.65, s * 0.12, s * 0.35, s * 0.06); ctx.fill(); ctx.fillRect(x + s * 0.05, y - s * 0.35, s * 0.25, s * 0.08);
    if (r > 0.6) { ctx.fillStyle = "#e85d75"; mkEllipse(ctx, x, y - s * 0.82, s * 0.07, s * 0.06); ctx.fill(); }
  } else if (k === "agave") {
    ctx.fillStyle = "#6f9f8a";
    for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.3; ctx.save(); ctx.translate(x, y); ctx.rotate(a); mkEllipse(ctx, s * 0.25, 0, s * 0.28, s * 0.05); ctx.fill(); ctx.restore(); }
  } else if (k === "fern" || k === "bush") {
    ctx.fillStyle = k === "fern" ? "#3f7d3a" : "#4b7a3a";
    for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.42; ctx.save(); ctx.translate(x, y); ctx.rotate(a); mkEllipse(ctx, s * 0.22, 0, s * 0.25, s * 0.08); ctx.fill(); ctx.restore(); }
    if (k === "bush") { mkEllipse(ctx, x, y - s * 0.2, s * 0.32, s * 0.22); ctx.fill(); }
  } else if (k === "umbrella") {
    const cols = [["#e63946", "#fff"], ["#2a9d8f", "#fff"], ["#f4a261", "#fff"], ["#457b9d", "#fff"]][Math.floor(r * 4)];
    ctx.fillStyle = "rgba(0,0,0,0.18)"; mkEllipse(ctx, x + s * 0.15, y - s * 0.05, s * 0.5, s * 0.16); ctx.fill();
    ctx.fillStyle = "#777"; ctx.fillRect(x - 1.5, y - s * 0.8, 3, s * 0.8);
    for (let i = 0; i < 8; i++) { ctx.fillStyle = cols[i % 2]; ctx.beginPath(); ctx.moveTo(x, y - s * 0.85); ctx.arc(x, y - s * 0.75, s * 0.52, Math.PI + (i / 8) * Math.PI, Math.PI + ((i + 1) / 8) * Math.PI); ctx.fill(); }
    ctx.fillStyle = "#f2e6c8"; mkRoundRect(ctx, x - s * 0.3, y - s * 0.12, s * 0.6, s * 0.14, 3); ctx.fill();
  } else if (k === "log") {
    ctx.fillStyle = "#9a8a76"; mkRoundRect(ctx, x - s * 0.55, y - s * 0.28, s * 1.1, s * 0.24, s * 0.12); ctx.fill();
    ctx.fillStyle = "#b8a892"; mkEllipse(ctx, x + s * 0.5, y - s * 0.16, s * 0.08, s * 0.12); ctx.fill();
    ctx.strokeStyle = "rgba(80,60,40,0.3)"; ctx.beginPath(); ctx.moveTo(x - s * 0.5, y - s * 0.17); ctx.lineTo(x + s * 0.4, y - s * 0.17); ctx.stroke();
  } else if (k === "strandkorb") {
    ctx.fillStyle = "rgba(0,0,0,0.18)"; mkEllipse(ctx, x, y, s * 0.4, s * 0.1); ctx.fill();
    ctx.fillStyle = "#d9c08a"; mkRoundRect(ctx, x - s * 0.35, y - s * 0.75, s * 0.7, s * 0.75, s * 0.15); ctx.fill();
    ctx.fillStyle = r < 0.5 ? "#3a7bd5" : "#e63946"; mkRoundRect(ctx, x - s * 0.28, y - s * 0.68, s * 0.56, s * 0.4, s * 0.12); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 2; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x - s * 0.28 + i * s * 0.14, y - s * 0.68); ctx.lineTo(x - s * 0.28 + i * s * 0.14, y - s * 0.28); ctx.stroke(); }
  } else if (["fir", "pine", "palm", "acacia", "tree"].includes(k)) mkDrawTree(ctx, x, y, s * 1.6, k, rand);
  ctx.restore();
}

// Draw the whole place into a picture once (k = sharpness: 1 or more).
function mkRenderZone(z, k, items) {
  const t = MK.tile;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(z.w * t * k);
  canvas.height = Math.round(z.h * t * k);
  const ctx = canvas.getContext("2d");
  ctx.scale(k, k);
  const rand = mkRand("draw" + z.country + z.id);
  const T = z.theme;
  mkDrawPave(ctx, z, 0, 0, z.w * t, z.h * t, T, rand);
  if (z.id === "beach") { // the promenade along the top, and wet sand by the water
    ctx.fillStyle = T.walk; ctx.fillRect(0, 3 * t, z.w * t, 2 * t);
    ctx.fillStyle = "rgba(0,0,0,0.08)"; for (let x = 0; x < z.w * t; x += t * 0.5) ctx.fillRect(x, 3 * t, 1, 2 * t);
    ctx.fillStyle = mkShade(T.ground, -0.12); ctx.fillRect(0, 13.5 * t, z.w * t, 1.5 * t);
  }
  if (z.id === "market" && T.pave === "gravel") { // Mauerpark: patches of grass
    for (let i = 0; i < 10; i++) { ctx.fillStyle = "rgba(110,150,80,0.35)"; mkEllipse(ctx, rand() * z.w * t, (6 + rand() * 7) * t, t * (1 + rand() * 2), t * (0.5 + rand())); ctx.fill(); }
  }
  // the big picture along the top, then everything else from the back to the front
  if (z.things.some((th) => th.kind === "band" && !th.low)) mkDrawBand(ctx, z, T, rand);
  const order = z.things.filter((th) => !(th.kind === "band" && !th.low)).sort((a, b) => (a.kind === "water" ? -1 : 0) - (b.kind === "water" ? -1 : 0) || (a.y + a.h) - (b.y + b.h));
  for (const th of order) {
    try { mkDrawThing(ctx, th, T, rand, items); } catch (error) { reportProblem(error, "market draw " + th.kind); }
  }
  // over everything in the market: papel picado (Mexico), a glass roof's shade (Israel, Seattle), white tents (Berlin)
  if (z.id === "market" && T.over === "papel") {
    const colors = ["#e63946", "#f4a261", "#2a9d8f", "#8338ec", "#ffbe0b", "#ff006e", "#3a86ff"];
    for (let row = 0; row < 4; row++) {
      const yy = (5.2 + row * 2.2) * t;
      ctx.strokeStyle = "rgba(60,60,60,0.5)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(t, yy); ctx.quadraticCurveTo(z.w * t / 2, yy + t * 0.6, (z.w - 1) * t, yy); ctx.stroke();
      for (let x = t * 1.3, i = 0; x < (z.w - 1) * t; x += t * 0.55, i++) {
        const f = (x - t) / ((z.w - 2) * t), sag = 4 * f * (1 - f) * t * 0.3;
        ctx.fillStyle = colors[(i + row) % colors.length]; ctx.globalAlpha = 0.85;
        ctx.beginPath(); ctx.moveTo(x - t * 0.2, yy + sag); ctx.lineTo(x + t * 0.2, yy + sag); ctx.lineTo(x + t * 0.2, yy + sag + t * 0.35); ctx.lineTo(x, yy + sag + t * 0.28); ctx.lineTo(x - t * 0.2, yy + sag + t * 0.35); ctx.closePath(); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  } else if (z.id === "market" && T.over === "roof") {
    ctx.fillStyle = "rgba(60,40,20,0.08)";
    for (let x = 0; x < z.w * t; x += t * 2) ctx.fillRect(x, 3 * t, t * 0.15, 14 * t);
  }
  return canvas;
}

// Someone by id (a trader or a street person) in this country.
function mkPersonById(id) {
  const people = MK_PEOPLE[mkCountryId()];
  if (!people) return null;
  return (people.traders || []).find((p) => p.id === id) || (people.street || []).find((p) => p.id === id) || null;
}
