// market-tiles.js — MARKET TRADERS: A BIG MAP DRAWN IN PIECES (2026-12-30). Written by Claude.
// A normal place is ONE picture of the whole place (mkZone in market-game.js), at most 10 million pixels. Jerusalem in
// clear areas is more than twice as big as before, so one picture would be blurry on a phone. A place with
// z.tiled = true is drawn like this instead:
//   • z.picture / z.over = small pictures of the WHOLE place (for the mini-map, the big map, and a part that isn't
//     ready yet).
//   • z.tiles = sharp pieces of MKT.size × MKT.size squares, made only near the player: the piece I look at first,
//     then the ones around it, one at a time (mktWork, a little every frame). Pieces far away are thrown away.
// Every thing on the map is drawn with its own fixed "random" numbers, so a piece looks the same every time, and
// neighboring pieces fit together. (Grass and the road's speckles come from repeating patterns, also for the seams.)
const MKT = {
  size: 8,            // a piece = 8 × 8 squares
  px: 72,             // how sharp a piece is: pixels per square (48 = 1 picture pixel per map unit)
  small: 5e6,         // the small whole picture: at most this many pixels
  keep: 36,           // how many pieces to remember (more on a big screen)
  reach: [6, 7, 6, 4], // a thing may be drawn this many squares past its own box: left, above, right, below
  ahead: 3,           // make pieces this many squares before I get there
};

// ---------- The ground, for a whole place or a piece of it ----------

// Pictures that repeat: blades of grass and flowers (sharp), soft light and dark spots (blurry anyway), asphalt specks.
const mktPatterns = {};
function mktPattern(kind, base, px) {
  const key = kind + base + px;
  if (mktPatterns[key]) return mktPatterns[key];
  const t = MK.tile, n = kind === "spots" ? 24 : 12, p = kind === "spots" ? 10 : px, S = n * t;
  const c = document.createElement("canvas"); c.width = c.height = n * p;
  const ctx = c.getContext("2d"), rand = mkRand("pat" + kind);
  ctx.scale(p / t, p / t); ctx.lineCap = "round";
  // (what sticks out on one side comes in again on the other)
  const wrap = (x, y, r, draw) => { for (const dx of [0, S, -S]) for (const dy of [0, S, -S]) if (x + dx > -r && x + dx < S + r && y + dy > -r && y + dy < S + r) draw(x + dx, y + dy); };
  if (kind === "spots") {
    for (let i = 0; i < n * n * 1.2; i++) {
      const light = rand() < 0.5, x = rand() * S, y = rand() * S, rx = t * (0.8 + rand() * 1.6), ry = t * (0.5 + rand() * 0.9);
      wrap(x, y, rx, (X, Y) => mkmSpot(ctx, X, Y, rx, ry, light ? "#d8e88a" : "#3e5a26", light ? 0.18 : 0.16));
    }
  } else if (kind === "blades") {
    for (const col of [mkmC(base, -0.25), mkmC(base, 0.22), mkmC(base, -0.1), "#a5bd5c"]) {
      ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.beginPath();
      for (let i = 0; i < n * n * 30; i++) {
        const x = rand() * S, y = rand() * S, len = 3 + rand() * 5, lean = (rand() - 0.5) * 4;
        wrap(x, y, 9, (X, Y) => { ctx.moveTo(X, Y); ctx.quadraticCurveTo(X + lean * 0.3, Y - len * 0.6, X + lean, Y - len); });
      }
      ctx.stroke();
    }
    for (let i = 0; i < n * n * 1.2; i++) {
      const x = rand() * S, y = rand() * S;
      ctx.fillStyle = ["#ffffff", "#f6e27a", "#f2b8d0"][Math.floor(rand() * 3)];
      for (let k = 0; k < 4; k++) wrap(x + (rand() - 0.5) * 7, y + (rand() - 0.5) * 4, 2, (X, Y) => { mkEllipse(ctx, X, Y, 1.2, 1.1); ctx.fill(); });
    }
  } else { // asphalt
    for (let i = 0; i < n * n * 70; i++) { ctx.fillStyle = rand() < 0.5 ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.1)"; ctx.fillRect(rand() * S, rand() * S, 1.2, 1.2); }
  }
  return (mktPatterns[key] = { c, k: t / p });
}
function mktFillPattern(ctx, kind, base, px, x, y, w, h) {
  const { c, k } = mktPattern(kind, base, px), pat = ctx.createPattern(c, "repeat");
  if (!pat) return;
  pat.setTransform(new DOMMatrix([k, 0, 0, k, 0, 0]));
  ctx.fillStyle = pat; ctx.fillRect(x, y, w, h);
}
// One patch of ground (all of it: what is outside the piece's canvas costs little).
function mktPatch(ctx, z, g, rand, px, win) {
  const t = MK.tile, [gx, gy, gw, gh] = g.r.map((v) => v * t);
  const x = Math.max(gx, win.x), y = Math.max(gy, win.y), w = Math.min(gx + gw, win.x + win.w) - x, h = Math.min(gy + gh, win.y + win.h) - y;
  if (g.k === "grass") {
    const base = g.c || z.theme.ground;
    ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
    mktFillPattern(ctx, "spots", "", 10, x, y, w, h);
    mkmTexture(ctx, gx, gy, gw, gh, 0.9, "grassgrass");
    mktFillPattern(ctx, "blades", base, px, x, y, w, h);
  } else if (g.k === "asphalt") {
    ctx.fillStyle = "#646669"; ctx.fillRect(x, y, w, h);
    mkmTexture(ctx, gx, gy, gw, gh, 0.45, "asphalt");
    mktFillPattern(ctx, "asphalt", "", px, x, y, w, h);
  } else mkmGroundPatch(ctx, z, g, rand, [gx, gy, gw, gh]);
}
function mktGround(ctx, z, px, win) {
  const t = MK.tile, k = px / t;
  z.ground.forEach((g, i) => {
    const rand = mkRand("patch" + z.id + i); // (its own numbers: the same in every piece)
    if (g.pts) {
      const xs = g.pts.map((p) => p[0] * t), ys = g.pts.map((p) => p[1] * t), m = g.wd * t;
      if (Math.min(...xs) - m > win.x + win.w || Math.max(...xs) + m < win.x || Math.min(...ys) - m > win.y + win.h || Math.max(...ys) + m < win.y) return;
      mkmGroundPath(ctx, g, rand, t); return;
    }
    const [gx, gy, gw, gh] = g.r.map((v) => v * t);
    const x0 = Math.max(gx, win.x), y0 = Math.max(gy, win.y), x1 = Math.min(gx + gw, win.x + win.w), y1 = Math.min(gy + gh, win.y + win.h);
    if (x1 <= x0 || y1 <= y0) return;
    if (!g.soft) { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip(); mktPatch(ctx, z, g, rand, px, win); ctx.restore(); return; }
    // a soft patch: on its own sheet, then its edges fade into what is under it (ten rectangles, each a little smaller)
    const sheet = () => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round((x1 - x0) * k)); c.height = Math.max(1, Math.round((y1 - y0) * k)); const q = c.getContext("2d"); q.scale(k, k); q.translate(-x0, -y0); return [c, q]; };
    const [c, q] = sheet(), [mask, m] = sheet();
    q.lineCap = "round"; q.lineJoin = "round";
    mktPatch(q, z, g, rand, px, win);
    const L = gx > 0 ? 1 : 0, T = gy > 0 ? 1 : 0, Rt = gx + gw < z.w * t ? 1 : 0, Bt = gy + gh < z.h * t ? 1 : 0;
    m.globalCompositeOperation = "lighter"; m.fillStyle = "rgba(0,0,0,0.1)";
    for (let i2 = 0; i2 < 10; i2++) { const f = (i2 / 9) * 1.2 * t; m.fillRect(gx + L * f, gy + T * f, gw - (L + Rt) * f, gh - (T + Bt) * f); }
    q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = "destination-in"; q.drawImage(mask, 0, 0);
    ctx.drawImage(c, x0, y0, x1 - x0, y1 - y0);
  });
  mkmTexture(ctx, 0, 0, z.w * t, z.h * t, 0.38, "all" + z.country + z.id);
}

// ---------- One picture: a window (map units) of the place, px pixels per square ----------

function mktSheet(win, px) {
  const c = document.createElement("canvas"), k = px / MK.tile;
  c.width = Math.round(win.w * k); c.height = Math.round(win.h * k);
  const ctx = c.getContext("2d");
  ctx.scale(k, k); ctx.translate(-win.x, -win.y); ctx.lineCap = "round"; ctx.lineJoin = "round";
  return [c, ctx];
}
// Can this thing be seen in the window?
function mktNear(th, win) {
  const t = MK.tile, [l, u, r, d] = MKT.reach;
  return (th.x - l) * t < win.x + win.w && (th.x + (th.w || 1) + r) * t > win.x && (th.y - u) * t < win.y + win.h && (th.y + (th.h || 1) + d) * t > win.y;
}
const mktFoot = (a, b) => (a.y + a.h) - (b.y + b.h) || a.x - b.x;
function mktSafe(ctx, what, fn) { ctx.save(); try { fn(); } catch (error) { reportProblem(error, "market piece " + what); } finally { ctx.restore(); } }

function mktGroundPicture(z, px, win) {
  const [c, ctx] = mktSheet(win, px), R = mkmR(z, mkItems());
  mktSafe(ctx, "ground", () => mktGround(ctx, z, px, win));
  z.decals.forEach((d, i) => { if (mktNear({ ...d, h: 1 }, win)) mktSafe(ctx, "decal", () => mkmPaintDecal(ctx, d, { ...R, rand: mkRand("decal" + i) })); });
  for (const p of z.points) if (p.kind === "gather" && mktNear(p, win)) mktSafe(ctx, "gather ground", () => mkmGatherGround(ctx, p));
  const things = z.things.filter((th) => MKM_KINDS[th.kind] && mktNear(th, win)).sort(mktFoot);
  for (const th of things) if (MKM_KINDS[th.kind].flat) mktSafe(ctx, th.kind, () => MKM_KINDS[th.kind].draw(ctx, th, R));
  for (const th of things) if (MKM_KINDS[th.kind].sh) mktSafe(ctx, th.kind + " shadow", () => MKM_KINDS[th.kind].sh(ctx, th, R));
  for (const th of things) if (!MKM_KINDS[th.kind].flat && MKM_KINDS[th.kind].draw) mktSafe(ctx, th.kind, () => MKM_KINDS[th.kind].draw(ctx, th, R));
  return c;
}
// (nothing above people's heads here? → null: no picture, no memory)
function mktOverPicture(z, px, win) {
  const things = z.things.filter((th) => MKM_KINDS[th.kind] && MKM_KINDS[th.kind].over && mktNear(th, win)).sort((a, b) => (a.y + a.h) - (b.y + b.h));
  const roof = z.roof && mktNear(z.roof, win) ? z.roof : null;
  if (!things.length && !roof) return null;
  const [c, ctx] = mktSheet(win, px), R = mkmR(z, []);
  for (const th of things) mktSafe(ctx, "over " + th.kind, () => MKM_KINDS[th.kind].over(ctx, th, R));
  if (roof) mktSafe(ctx, "roof", () => roof.draw(ctx, R));
  return c;
}

// ---------- The pieces ----------

// Called by mkZone for a place with z.tiled: the small whole pictures now, the sharp pieces while playing.
function mktStart(z) {
  const t = MK.tile, all = { x: 0, y: 0, w: z.w * t, h: z.h * t };
  const px = Math.max(8, Math.floor(Math.sqrt(MKT.small / (z.w * z.h))));
  z.picture = mktGroundPicture(z, px, all);
  z.over = mktOverPicture(z, px, all);
  z.pictureK = px / t;
  z.tiles = new Map(); z.tileAt = 0;
}
function mktWindow(z, i, j) { const S = MKT.size * MK.tile; return { x: i * S, y: j * S, w: Math.min(S, z.w * MK.tile - i * S), h: Math.min(S, z.h * MK.tile - j * S) }; }
function mktMake(z, i, j, part) {
  const key = i + "," + j; let T = z.tiles.get(key);
  if (!T) z.tiles.set(key, (T = { i, j, used: z.tileAt, win: mktWindow(z, i, j) }));
  if ((!part || part === "ground") && !T.ground) T.ground = mktGroundPicture(z, MKT.px, T.win);
  if ((!part || part === "over") && T.over === undefined) T.over = mktOverPicture(z, MKT.px, T.win);
  return T;
}
function mktRange(z, view, m) {
  const S = MKT.size * MK.tile, nx = Math.ceil(z.w / MKT.size) - 1, ny = Math.ceil(z.h / MKT.size) - 1;
  return [Math.max(0, Math.floor((view.x - m) / S)), Math.max(0, Math.floor((view.y - m) / S)), Math.min(nx, Math.floor((view.x + view.w + m) / S)), Math.min(ny, Math.floor((view.y + view.h + m) / S))];
}
// A little work each frame: make the missing piece nearest to the middle of the screen (what I see first, then a
// little ahead, slower), and forget the pieces I haven't seen for the longest time.
function mktWork(z, view) {
  z.tileAt++;
  const S = MKT.size * MK.tile, midX = view.x + view.w / 2, midY = view.y + view.h / 2;
  const look = (m) => {
    const [a, b, c, d] = mktRange(z, view, m); let best = null;
    for (let j = b; j <= d; j++) for (let i = a; i <= c; i++) {
      const T = z.tiles.get(i + "," + j);
      if (T) T.used = z.tileAt;
      if (T && T.ground && T.over !== undefined) continue;
      const far = Math.hypot((i + 0.5) * S - midX, (j + 0.5) * S - midY);
      if (!best || far < best.far) best = { i, j, far, part: T && T.ground ? "over" : "ground" };
    }
    return [best, (c - a + 1) * (d - b + 1)];
  };
  const [now] = look(0), [soon, around] = look(MKT.ahead * MK.tile);
  const job = now || (z.tileAt % 5 === 0 ? soon : null);
  if (job) mktMake(z, job.i, job.j, job.part);
  const most = Math.max(MKT.keep, around + 8);
  if (z.tiles.size > most) {
    const old = [...z.tiles.entries()].sort((a, b) => a[1].used - b[1].used).slice(0, z.tiles.size - most);
    for (const [key, T] of old) { if (T.used === z.tileAt) continue; for (const c of [T.ground, T.over]) if (c) c.width = c.height = 0; z.tiles.delete(key); } // (0 × 0: phones free the memory at once)
  }
}
// Draw what is on the screen: the sharp pieces that are ready, the small picture where one isn't.
// (Every piece lands on whole screen pixels, so there are no thin lines between them.)
function mktDraw(ctx, z, part, view) {
  const [a, b, c, d] = mktRange(z, view, 4), m = ctx.getTransform(), small = part === "over" ? z.over : z.picture;
  const px = (v, s, o) => Math.round(v * s + o);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true;
  for (let j = b; j <= d; j++) for (let i = a; i <= c; i++) {
    const T = z.tiles.get(i + "," + j), w = T ? T.win : mktWindow(z, i, j), pic = T && T[part];
    if (T && pic === null) continue;
    const x0 = px(w.x, m.a, m.e), y0 = px(w.y, m.d, m.f), x1 = px(w.x + w.w, m.a, m.e), y1 = px(w.y + w.h, m.d, m.f);
    if (pic) ctx.drawImage(pic, x0, y0, x1 - x0, y1 - y0);
    else if (small) ctx.drawImage(small, w.x * z.pictureK, w.y * z.pictureK, w.w * z.pictureK, w.h * z.pictureK, x0, y0, x1 - x0, y1 - y0);
  }
  ctx.restore();
}
