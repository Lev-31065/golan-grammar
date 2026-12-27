// market-minimap.js — MARKET TRADERS: the MINI-MAP and the BIG MAP, and the door of my house on the map.
// Daniel 2026-12-23: "Make a map that is shown small while walking around, clicking on it opens the large map showing
// where everything is."
//   • THE MINI-MAP: a small picture of the place I'm in, in the top-right corner, with dots: me (yellow, pulsing),
//     my stall ⭐, my house 🏠, the traders, the bus stop 🚌 and the ways out (arrows). A white box = what's on screen.
//   • THE BIG MAP (tap the mini-map): the whole place, big, with every stall's name (in the language you learn), my
//     stall, my house, the bus stop and where each way out goes. Tap anywhere on it to walk there (tap a stall = go
//     and talk to them). Under it: all the places of the country; tap another one to take the bus.
//   • THE DOOR OF MY HOUSE: drawn on the map where a point { kind: "home" } is (market-map.js); tap it to go in
//     (market-home.js).

const MK_MINI = {
  maxShape: 0.8,     // a tall place (the towns): at most this × the width high; then the mini-map gets narrower
  width: 140,        // the mini-map's width in CSS pixels (sideways phones and computers)
  widthUpright: 112, // …on an upright phone
  bigScreens: 4,     // the big map on an upright phone: at most this many screens wide (you scroll sideways)
};

// ---------- Names ----------

// My house's name: [in the language I learn, in my own language].
const MK_HOME_NAMES = { he: "הַבַּיִת שֶׁלִּי", en: "My home", es: "Mi casa", de: "Mein Zuhause" };
function mkHomeName() {
  if (typeof mkHomePlaceName === "function") { try { const n = mkHomePlaceName(); if (n && n[0]) return n; } catch {} }
  const gloss = mkGlossLang();
  return [MK_HOME_NAMES[mkLang()] || "🏠", gloss ? MK_HOME_NAMES[gloss] : ""];
}
// The name of a point on the map: [learned, gloss, icon], or null.
function mkPointName(p) {
  if (p.kind === "trader" || p.kind === "gate") {
    const person = mkPersonById(p.id);
    if (!person) return null;
    const stall = person.stall || person.name || [];
    return [stall[0] || "", stall[1] || "", p.kind === "gate" ? "🎟️" : ""];
  }
  if (p.kind === "mine") {
    const st = mkPeople().stall;
    return [st ? st.t : "⭐", st ? st.n : "", "⭐"];
  }
  if (p.kind === "home") { const n = mkHomeName(); return [n[0], n[1], "🏠"]; }
  if (p.kind === "stop") return ["", "", "🚌"];
  if (p.kind === "food") { const P = mkFoodPlace(p.place); return P ? ["", "", P.icon] : null; } // (26c: restaurants, and places for sale)
  if (p.kind === "eats") return ["", "", "🎮"]; // (the players' shops board: market-players.js)
  if (p.kind === "rest") { const r = mkRest(); return !r ? ["", "", "🏷️"] : r.id === p.rest ? ["", "", "⭐🍽️"] : null; }
  if (p.kind === "exit" && !p.door) { // (a shop door: no arrow, market-inside.js)
    const n = MK_COUNTRIES[mk.country].zones[p.to] || [p.to, ""];
    return [n[0], n[1], (MK_ZONE_ICONS[p.to] || "") + (p.x === 0 ? " ⬅" : " ➡")];
  }
  return null;
}

// ---------- The door of my house (drawn on the map every frame, by mkDrawMap) ----------

function mkDrawHomeDoor(ctx) {
  const t = MK.tile;
  for (const p of mk.zone.points) {
    if (p.kind !== "home" || !p.door) continue;
    const cx = (p.door[0] + 0.5) * t, base = p.door[1] * t;
    const w = t * 0.72, h = t * 1.1;
    ctx.save();
    // the stone frame
    ctx.fillStyle = "#cdb88f";
    ctx.beginPath(); ctx.moveTo(cx - w / 2 - 5, base); ctx.lineTo(cx - w / 2 - 5, base - h + w / 2); ctx.arc(cx, base - h + w / 2, w / 2 + 5, Math.PI, 0); ctx.lineTo(cx + w / 2 + 5, base); ctx.closePath(); ctx.fill();
    // the door (Jerusalem blue), with an arched top
    const g = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
    g.addColorStop(0, "#2a5d8a"); g.addColorStop(0.5, "#3a78ad"); g.addColorStop(1, "#24507a");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(cx - w / 2, base); ctx.lineTo(cx - w / 2, base - h + w / 2); ctx.arc(cx, base - h + w / 2, w / 2, Math.PI, 0); ctx.lineTo(cx + w / 2, base); ctx.closePath(); ctx.fill();
    // two door halves, little panels and a knob
    ctx.strokeStyle = "rgba(10,30,60,0.55)"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cx, base); ctx.lineTo(cx, base - h + w * 0.1); ctx.stroke();
    for (const side of [-1, 1]) { ctx.strokeRect(cx + side * w * 0.27 - w * 0.13, base - h * 0.55, w * 0.26, h * 0.22); ctx.strokeRect(cx + side * w * 0.27 - w * 0.13, base - h * 0.28, w * 0.26, h * 0.2); }
    ctx.fillStyle = "#e8c35a"; ctx.beginPath(); ctx.arc(cx + w * 0.1, base - h * 0.42, 2.6, 0, Math.PI * 2); ctx.fill();
    // a warm light over the door at night
    const night = typeof mkNight === "function" ? mkNight() : 0;
    if (night > 0.05) {
      ctx.globalCompositeOperation = "lighter";
      const lg = ctx.createRadialGradient(cx, base - h, 0, cx, base - h, t * 1.4);
      lg.addColorStop(0, `rgba(255,200,120,${0.5 * night})`); lg.addColorStop(1, "rgba(255,180,90,0)");
      ctx.fillStyle = lg; ctx.fillRect(cx - t * 1.4, base - h - t * 1.4, t * 2.8, t * 2.8);
      ctx.globalCompositeOperation = "source-over";
    }
    // a doormat
    ctx.fillStyle = "#8a5a2b"; mkRoundRect(ctx, cx - w * 0.45, base + 2, w * 0.9, t * 0.16, 3); ctx.fill();
    // the sign above: 🏠 + the name (a rented house already has its gold sign: market-own.js)
    if (p.est) { ctx.restore(); continue; }
    const name = mkHomeName()[0];
    ctx.font = `800 ${Math.round(t * 0.28)}px Rubik, sans-serif`;
    ctx.textAlign = "center"; ctx.direction = mkRtl() ? "rtl" : "ltr";
    const text = `🏠 ${name}`;
    const tw = ctx.measureText(text).width + 18, th = t * 0.42, top = base - h - t * 0.62;
    ctx.shadowColor = "rgba(0,0,0,0.3)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2;
    ctx.fillStyle = "#e8f4ff"; mkRoundRect(ctx, cx - tw / 2, top, tw, th, 9); ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "#2a5d8a"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#173a5e"; ctx.fillText(text, cx, top + th * 0.72);
    ctx.restore();
  }
}

// ---------- The mini-map ----------

let mkMiniEl = null, mkMiniCtx = null;
function mkMiniSetup() {
  if (mkMiniEl) return;
  mkMiniEl = document.createElement("canvas");
  mkMiniEl.id = "mk-minimap";
  mkMiniEl.className = "mk-minimap";
  mkMiniEl.setAttribute("aria-label", "Map · מַפָּה");
  mkMiniEl.hidden = true;
  mkEl.insertBefore(mkMiniEl, document.getElementById("mk-hint"));
  mkMiniCtx = mkMiniEl.getContext("2d");
  mkMiniEl.addEventListener("pointerdown", (event) => { event.stopPropagation(); event.preventDefault(); mkOpenBigMap(); });
}

// A small copy of the place's picture (made once per place: shrinking the big one every frame would be slow).
function mkMiniPicture(z, w) {
  if (z.mini && z.mini.width === w) return z.mini;
  const h = Math.round(w * z.h / z.w);
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  try { ctx.drawImage(z.picture, 0, 0, w, h); if (z.over) ctx.drawImage(z.over, 0, 0, w, h); } catch (error) { reportProblem(error, "market minimap picture"); }
  z.mini = c;
  return c;
}

// Called every frame by mkFrame (even while a stall is open: then it just hides).
function mkMinimapFrame() {
  mkMiniSetup();
  const show = mk.on && !mk.scene && !mk.home && Boolean(mk.zone) && !mkBigOpen();
  if (mkMiniEl.hidden === show) mkMiniEl.hidden = !show;
  if (!show) return;
  const z = mk.zone, t = MK.tile;
  const fullW = innerWidth < innerHeight ? MK_MINI.widthUpright : MK_MINI.width;
  const cssW = Math.round(Math.min(fullW, fullW * MK_MINI.maxShape * z.w / z.h));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = Math.round(cssW * dpr), H = Math.round(W * z.h / z.w);
  if (mkMiniEl.width !== W || mkMiniEl.height !== H) {
    mkMiniEl.width = W; mkMiniEl.height = H;
    mkMiniEl.style.width = cssW + "px"; mkMiniEl.style.height = Math.round(cssW * z.h / z.w) + "px";
  }
  const ctx = mkMiniCtx, k = W / (z.w * t);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(mkMiniPicture(z, W), 0, 0);
  // a little darker at night
  const night = typeof mkNight === "function" ? mkNight() : 0;
  if (night > 0.02) { ctx.fillStyle = `rgba(18,26,64,${0.35 * night})`; ctx.fillRect(0, 0, W, H); }
  // what's on the screen now
  const s = mk.cam.s || 1;
  ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 1.5 * dpr;
  ctx.strokeRect(mk.cam.x * k, mk.cam.y * k, (mkCanvas.width / s) * k, (mkCanvas.height / s) * k);
  // the dots
  const dot = (x, y, r, fill, stroke) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.lineWidth = 1.2 * dpr; ctx.strokeStyle = stroke; ctx.stroke(); } };
  const icon = (text, x, y, size) => { ctx.font = `${Math.round(size)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(text, x, y); };
  const offers = mkSave().offers || {};
  for (const p of z.points) {
    const x = (p.x + 0.5) * t * k, y = (p.y + 0.5) * t * k;
    if (p.kind === "trader") { if (typeof mkIsFavShop === "function" && mkIsFavShop(p.id)) icon("⭐", x, y, 10 * dpr); else dot(x, y, 2.6 * dpr, offers[p.id] ? "#ffb703" : "#e63946", "#fff"); }
    else if (p.kind === "mine") icon("⭐", x, y - 2 * dpr, 13 * dpr);
    else if (p.kind === "home") icon("🏠", x, y - 2 * dpr, 12 * dpr);
    else if (p.kind === "stop") icon("🚌", x, y, 10 * dpr);
    else if (["food", "rest", "eats"].includes(p.kind)) { const nm = mkPointName(p); if (nm) icon(nm[2], x, y, 9 * dpr); }
    else if (p.kind === "exit" && !p.door && p.y === Math.min(...z.points.filter((q) => q.kind === "exit" && q.to === p.to).map((q) => q.y))) {
      ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#1d2a33"; ctx.lineWidth = 1 * dpr;
      const dir = p.x === 0 ? -1 : 1, ax = p.x === 0 ? 5 * dpr : W - 5 * dpr, ay = (p.y + 1) * t * k;
      ctx.beginPath(); ctx.moveTo(ax + dir * 4 * dpr, ay); ctx.lineTo(ax - dir * 3 * dpr, ay - 4 * dpr); ctx.lineTo(ax - dir * 3 * dpr, ay + 4 * dpr); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }
  if (typeof mkOnlineMiniDots === "function") mkOnlineMiniDots(dot, k); // other players: cyan dots (market-online.js)
  // the finds (little sparks) and me
  for (const spot of mk.spots) dot((spot.x + 0.5) * t * k, (spot.y + 0.5) * t * k, 1.8 * dpr, "rgba(255,240,170,0.95)");
  // tonight's party (market-night.js): 🎶 🔥 💃…
  if (typeof mkNightSpots === "function") { try { for (const n of mkNightSpots().slice(0, 6)) icon(n.icon, (n.x + 0.5) * t * k, (n.y + 0.5) * t * k, 10 * dpr); } catch (error) { /* (no party spots) */ } }
  const pulse = 0.5 + Math.sin(mk.time * 5) * 0.5;
  dot(mk.me.x * k, mk.me.y * k, (5 + pulse * 2.5) * dpr, "rgba(255,214,10,0.35)");
  dot(mk.me.x * k, mk.me.y * k, 3.4 * dpr, "#ffd60a", "#1d2a33");
}

// ---------- The big map ----------
// The whole walkable area as ONE map (Jerusalem: the Old City + Agripas & Nachlaot + the shuk, side by side, joined at
// their streets: market-world.js mkNeighbors), every stall's name, my stall, my house, the bus stop. Tap = walk there.
// A second tab, 🏪 Shops: every shop of the country with its keeper; ⭐ = a favorite (they come first and get a star
// on the map), 🧭 = show me the way (a glowing trail), tap the row = walk there.

let mkBigEl = null;
function mkBigOpen() { return Boolean(mkBigEl && !mkBigEl.hidden); }

// The places I can walk to from here, each with its spot on the joined map (in squares): [{ z, x, y }].
function mkBigLayout() {
  const out = [{ z: mk.zone, x: 0, y: 0 }], seen = new Set([mk.zone.id]);
  for (let i = 0; i < out.length; i++) {
    const at = out[i];
    for (const n of typeof mkNeighbors === "function" ? mkNeighbors(at.z) : []) {
      if (seen.has(n.id)) continue;
      seen.add(n.id);
      out.push({ z: n.z, x: at.x + n.ox, y: at.y + n.oy });
    }
  }
  return out;
}
// A place's data (its points), without drawing its picture (for the shop list of far places).
function mkZoneData(id) {
  if (mk.zones[id]) return mk.zones[id];
  mk.zoneData = mk.zoneData || {};
  if (!mk.zoneData[id]) {
    const z = mk.zoneData[id] = mkMakeZone(mk.country, id);
    // (the extras too: fruit trees, the barber, places for rent… so the big map and the 🧭 guide know about them)
    if (typeof MK_ZONE_EXTRAS !== "undefined") for (const add of MK_ZONE_EXTRAS) { try { add(z); } catch (error) { reportProblem(error, "market zone extra"); } }
  }
  return mk.zoneData[id];
}

function mkOpenBigMap(tab) {
  if (mk.busy || mk.scene || mk.home) return;
  if (!mkBigEl) {
    mkBigEl = mkNode("div", "mk-bigmap");
    mkBigEl.hidden = true;
    mkEl.append(mkBigEl);
  }
  mkBigEl.replaceChildren();
  mkBigEl.hidden = false;
  mk.busy = true;
  mk.bigTab = tab || mk.bigTab || "map";
  playSound("tick", 0.6);
  // the title row: tabs and ✕
  const top = mkNode("div", "mk-bigmap-top");
  const tabs = mkNode("div", "mk-bigmap-tabs");
  for (const [id, en, he] of [["map", "🗺️ Map", "🗺️ מַפָּה"], ["shops", "🏪 Shops", "🏪 חֲנֻיּוֹת"], ["people", "❤️ My people", "❤️ הָאֲנָשִׁים שֶׁלִּי"]]) {
    const b = mkNode("button", "mk-tab" + (mk.bigTab === id ? " on" : ""));
    b.type = "button";
    setBilingual(b, en, he);
    b.addEventListener("click", () => { mk.busy = false; mkOpenBigMap(id); });
    tabs.append(b);
  }
  const close = mkNode("button", "mk-round", "✕");
  close.type = "button"; close.setAttribute("aria-label", "Close · סְגִירָה");
  close.addEventListener("click", mkCloseBigMap);
  top.append(tabs, close);
  mkBigEl.append(top);
  if (mk.bigTab === "shops") { mkBigShops(); return; }
  if (mk.bigTab === "people") { mkBigPeople(); return; }
  // the map
  const box = mkNode("div", "mk-bigmap-box");
  const canvas = document.createElement("canvas");
  canvas.className = "mk-bigmap-canvas";
  box.append(canvas);
  const hint = mkNode("p", "mk-bigmap-hint");
  setBilingual(hint, "Tap a place on the map to walk there.", "לוֹחֲצִים עַל מָקוֹם בַּמַּפָּה כְּדֵי לָלֶכֶת אֵלָיו.");
  // all the places of the country (tap one far away = the bus)
  const strip = mkNode("div", "mk-bigmap-places");
  const near = new Set(mkBigLayout().map((p) => p.z.id));
  const zones = mkZoneList();
  zones.forEach((zid, i) => {
    const n = MK_COUNTRIES[mk.country].zones[zid] || [zid, ""];
    const b = mkNode("button", "mk-bigmap-place" + (zid === mk.zone.id ? " here" : near.has(zid) ? " near" : ""));
    b.type = "button";
    const ic = mkNode("span", "mk-bigmap-place-icon", (MK_ZONE_ICONS[zid] || "📍") + (near.has(zid) ? "" : "🚌"));
    const label = mkNode("span", "mk-bigmap-place-name");
    mkTwo(label, { t: n[0], n: n[1] && n[1] !== n[0] ? n[1] : "" });
    b.append(ic, label);
    if (zid === mk.zone.id) { const here = mkNode("small", "mk-bigmap-here"); setBilingual(here, "📍 You are here", "📍 אַתֶּם כָּאן"); b.append(here); }
    else if (near.has(zid)) b.addEventListener("click", () => { mkCloseBigMap(); const z = mkZone(zid); const m = z.points.find((p) => p.kind === "mine" || p.kind === "trader"); if (m) mkGoToSpot(zid, (m.x + 0.5) * MK.tile, (m.y + 0.5) * MK.tile); });
    else b.addEventListener("click", () => { mkCloseBigMap(); mkBusTo(zid); });
    strip.append(b);
    if (i < zones.length - 1) strip.append(mkNode("span", "mk-bigmap-link", "·"));
  });
  mkBigEl.append(box, hint, strip);
  requestAnimationFrame(() => { if (mkBigOpen() && mk.bigTab === "map") mkDrawBigMap(canvas, box); });
  mkDrawBigMap(canvas, box);
  canvas.addEventListener("click", (event) => { // (a click, not pointerdown: a finger that scrolls the map is not a tap)
    const m = canvas.mkMap;
    if (!m) return;
    const rect = canvas.getBoundingClientRect();
    const px = event.clientX - rect.left, py = event.clientY - rect.top;
    const hit = (m.labels || []).find((l) => px >= l.x && px <= l.x + l.w && py >= l.y && py <= l.y + l.h);
    mkCloseBigMap();
    if (hit) { mkGoToPoint(hit.zone, hit.p); return; }
    // which place was tapped?
    const t = MK.tile, sx = px / m.k / t + m.minX, sy = py / m.k / t + m.minY; // (squares on the joined map)
    const part = m.parts.find((q) => sx >= q.x && sy >= q.y && sx < q.x + q.z.w && sy < q.y + q.z.h);
    if (part) mkGoToSpot(part.z.id, (sx - part.x) * t, (sy - part.y) * t);
  });
}

// Walk to a point (a stall, my house…) in any place, as if it were tapped there.
function mkGoToPoint(zoneId, p) {
  const t = MK.tile;
  const wx = p.box ? (p.box[0] + p.box[2] / 2) * t : (p.x + 0.5) * t;
  const wy = p.box ? (p.box[1] + p.box[3] - 0.5) * t : (p.y + 0.5) * t;
  if (typeof mkGoToSpot === "function") mkGoToSpot(zoneId, wx, wy); else mkTap(wx, wy);
}
function mkTapPoint(p) { mkGoToPoint(mk.zone.id, p); }

function mkCloseBigMap() {
  if (!mkBigEl || mkBigEl.hidden) return;
  mkBigEl.hidden = true;
  mk.busy = false;
}

function mkDrawBigMap(canvas, box) {
  const t = MK.tile;
  const parts = mkBigLayout();
  const minX = Math.min(...parts.map((q) => q.x)), minY = Math.min(...parts.map((q) => q.y));
  const maxX = Math.max(...parts.map((q) => q.x + q.z.w)), maxY = Math.max(...parts.map((q) => q.y + q.z.h));
  const bw = box.clientWidth || innerWidth * 0.9, bh = box.clientHeight || innerHeight * 0.6;
  let k = Math.min(bw / ((maxX - minX) * t), bh / ((maxY - minY) * t));              // CSS px per map unit
  // An upright phone: as tall as the screen allows, and scroll sideways (Jerusalem is 100 squares wide, only 23 tall)
  const upright = bh > bw * 1.1;
  if (upright) k = Math.max(k, Math.min(bh * 0.96 / ((maxY - minY) * t), bw * MK_MINI.bigScreens / ((maxX - minX) * t)));
  box.classList.toggle("mk-bigmap-scroll", upright && (maxX - minX) * t * k > bw + 2);
  const cssW = Math.floor((maxX - minX) * t * k), cssH = Math.floor((maxY - minY) * t * k);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(cssW * dpr); canvas.height = Math.round(cssH * dpr);
  canvas.style.width = cssW + "px"; canvas.style.height = cssH + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#1d2a33"; ctx.fillRect(0, 0, cssW, cssH);
  ctx.imageSmoothingQuality = "high";
  const X = (q, sx) => (q.x - minX + sx) * t * k, Y = (q, sy) => (q.y - minY + sy) * t * k;
  for (const q of parts) {
    for (const [a, b] of typeof mkRoofFill === "function" ? [[minY, q.y], [q.y + q.z.h, maxY]] : []) if (b > a) ctx.drawImage(mkRoofFill(q.z, b - a), X(q, 0), (a - minY) * t * k, q.z.w * t * k, (b - a) * t * k);
    ctx.drawImage(q.z.picture, X(q, 0), Y(q, 0), q.z.w * t * k, q.z.h * t * k);
    if (q.z.over) ctx.drawImage(q.z.over, X(q, 0), Y(q, 0), q.z.w * t * k, q.z.h * t * k);
  }
  const night = typeof mkNight === "function" ? mkNight() : 0;
  if (night > 0.02) { ctx.fillStyle = `rgba(18,26,64,${0.3 * night})`; ctx.fillRect(0, 0, cssW, cssH); }
  // each place's name, big and see-through, at its middle
  for (const q of parts) for (const A of q.z.areas || [{ id: q.z.id, x: 0, y: 0, w: q.z.w, h: q.z.h }]) { // (Jerusalem: each of its parts)
    const n = MK_COUNTRIES[mk.country].zones[A.id] || [A.id];
    ctx.font = `900 ${Math.max(13, Math.min(24, cssW / 40))}px Rubik, sans-serif`;
    ctx.textAlign = "center"; ctx.direction = mkRtl() ? "rtl" : "ltr";
    ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.strokeStyle = "rgba(0,0,0,0.55)"; ctx.lineWidth = 4;
    const lx = X(q, A.x + A.w / 2), ly = Y(q, A.nameH || A.y + A.h) - 10;
    ctx.strokeText(`${MK_ZONE_ICONS[A.id] || ""} ${n[0]}`, lx, ly); ctx.fillText(`${MK_ZONE_ICONS[A.id] || ""} ${n[0]}`, lx, ly);
    ctx.direction = "ltr";
  }
  const labels = [];
  // a label: icon + learned name (+ the translation, small), in a rounded box, centered at (x, y) (CSS px)
  const label = (q, p, x, y, style) => {
    const nm = mkPointName(p);
    if (!nm) return;
    const [learn, gloss, ic0] = nm;
    const ic = (p.kind === "trader" && typeof mkIsFavShop === "function" && mkIsFavShop(p.id) ? "⭐" : "") + (ic0 || "");
    const big = Math.max(10, Math.min(15, cssW / (parts.length > 1 ? 90 : 60))), small = big * 0.78;
    ctx.font = `800 ${big}px Rubik, sans-serif`;
    ctx.direction = mkRtl() ? "rtl" : "ltr";
    const line1 = `${ic ? ic + " " : ""}${learn}`.trim();
    const w1 = ctx.measureText(line1).width;
    ctx.font = `600 ${small}px Rubik, sans-serif`; ctx.direction = "ltr";
    const showGloss = gloss && gloss !== learn && cssW / parts.length > 380;
    const w2 = showGloss ? ctx.measureText(gloss).width : 0;
    const w = Math.max(w1, w2) + 12, h = big + (showGloss ? small + 6 : 6) + 2;
    let lx = Math.max(2, Math.min(cssW - w - 2, x - w / 2)), ly = Math.max(2, Math.min(cssH - h - 2, y - h));
    for (let n = 0; n < 6 && labels.some((l) => lx < l.x + l.w && lx + w > l.x && ly < l.y + l.h && ly + h > l.y); n++) ly = Math.min(cssH - h - 2, ly + h * 0.6 + 2);
    const colors = { mine: ["#ffe27a", "#a8650a", "#5a3200"], home: ["#e8f4ff", "#2a5d8a", "#173a5e"], stop: ["#ffffff", "#1d2a33", "#1d2a33"] }[style] || ["rgba(255,250,240,0.95)", "rgba(90,60,30,0.6)", "#4a3520"];
    ctx.shadowColor = "rgba(0,0,0,0.3)"; ctx.shadowBlur = 4;
    ctx.fillStyle = colors[0]; mkRoundRect(ctx, lx, ly, w, h, 7); ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = colors[1]; ctx.lineWidth = style === "mine" || style === "home" ? 2 : 1; ctx.stroke();
    ctx.fillStyle = colors[2]; ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.font = `800 ${big}px Rubik, sans-serif`; ctx.direction = mkRtl() ? "rtl" : "ltr";
    ctx.fillText(line1, lx + w / 2, ly + 3);
    if (showGloss) { ctx.font = `600 ${small}px Rubik, sans-serif`; ctx.direction = "ltr"; ctx.globalAlpha = 0.75; ctx.fillText(gloss, lx + w / 2, ly + big + 5); ctx.globalAlpha = 1; }
    ctx.textBaseline = "alphabetic"; ctx.direction = "ltr";
    labels.push({ x: lx, y: ly, w, h, p, zone: q.z.id });
  };
  const s = mkSave();
  for (const q of parts) {
    const order = [...q.z.points].sort((a, b) => ({ mine: 0, home: 1 }[a.kind] ?? 2) - ({ mine: 0, home: 1 }[b.kind] ?? 2));
    for (const p of order) {
      if (!["trader", "gate", "mine", "home", "stop", "food", "rest", "eats"].includes(p.kind)) continue;
      const cx = p.box ? X(q, p.box[0] + p.box[2] / 2) : X(q, p.x + 0.5);
      const cy = p.box ? Y(q, p.box[1]) + 4 : Y(q, p.y);
      label(q, p, cx, cy, p.kind);
    }
    // ❗ favors and ✅ ready orders
    for (const p of q.z.points) {
      if (p.kind !== "trader") continue;
      const mark = s.orders.some((o) => o.by === p.id && o.ready <= Date.now()) ? "✅" : s.offers[p.id] && !s.tasks.some((task) => task.by === p.id) ? "❗" : null;
      const l = mark && labels.find((x) => x.p === p);
      if (!l) continue;
      ctx.font = `${Math.round(Math.max(12, cssW / 70))}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center";
      ctx.fillText(mark, l.x + l.w + 6, l.y + 10);
    }
  }
  // the 🧭 trail's goal
  if (mk.nav) {
    const q = parts.find((x) => x.z.id === mk.nav.zone);
    const p = q && typeof mkNavPoint === "function" ? mkNavPoint(q.z, mk.nav.id) : null;
    if (p) { ctx.font = `${Math.round(Math.max(18, cssW / 40))}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("📍", X(q, p.x + 0.5), Y(q, p.y + 0.6)); }
  }
  // me
  const meX = X(parts[0], mk.me.x / t), meY = Y(parts[0], mk.me.y / t);
  ctx.fillStyle = "rgba(255,214,10,0.4)"; ctx.beginPath(); ctx.arc(meX, meY, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffd60a"; ctx.strokeStyle = "#1d2a33"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(meX, meY, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.font = `700 ${Math.max(11, Math.min(14, cssW / 60))}px Rubik, sans-serif`; ctx.textAlign = "center"; ctx.fillStyle = "#fff"; ctx.strokeStyle = "rgba(0,0,0,0.7)"; ctx.lineWidth = 3;
  const meText = mkLang() === "he" ? "אֲנִי" : mkLang() === "es" ? "Yo" : mkLang() === "de" ? "Ich" : "Me";
  ctx.strokeText(meText, meX, meY + 22); ctx.fillText(meText, meX, meY + 22);
  canvas.mkMap = { k, labels, parts, minX, minY };
  // start with me in the middle (an upright phone scrolls sideways)
  if (box.scrollWidth > box.clientWidth) box.scrollLeft = X(parts[0], mk.me.x / t) - box.clientWidth / 2;
}

// ---------- The shop list (🏪 tab of the big map) ----------

function mkBigShops() {
  const list = mkNode("div", "mk-shops");
  const near = new Set(mkBigLayout().map((p) => p.z.id));
  const shops = [];
  for (const zid of mkZoneList()) {
    const z = mkZoneData(zid);
    for (const p of z.points) {
      if (p.kind !== "trader") continue;
      const person = mkPersonById(p.id);
      if (person) shops.push({ zid, p, person, fav: mkIsFavShop(p.id), near: near.has(zid) });
    }
  }
  // favorites first, then the shops I can walk to (this place first), then the bus places
  const rank = (x) => (x.fav ? 0 : 3) + (x.zid === mk.zone.id ? 0 : x.near ? 1 : 2);
  shops.sort((a, b) => rank(a) - rank(b));
  const sub = mkNode("p", "mk-panel-sub mk-shops-sub");
  setBilingual(sub, "⭐ = a favorite · 🧭 = show me the way · tap a shop to walk there", "⭐ = מוֹעֲדָף · 🧭 = הַרְאוּ לִי אֶת הַדֶּרֶךְ · לְחִיצָה עַל חֲנוּת = הוֹלְכִים אֵלֶיהָ");
  list.append(sub);
  let lastHead = null;
  for (const x of shops) {
    const head = x.fav ? "fav" : x.zid;
    if (head !== lastHead) {
      lastHead = head;
      const h = mkNode("div", "mk-shops-head");
      if (x.fav) setBilingual(h, "⭐ My favorites", "⭐ הַמּוֹעֲדָפִים שֶׁלִּי");
      else { const n = MK_COUNTRIES[mk.country].zones[x.zid] || [x.zid, ""]; mkTwo(h, { t: `${MK_ZONE_ICONS[x.zid] || ""} ${n[0]}${x.near ? "" : " 🚌"}`, n: n[1] && n[1] !== n[0] ? n[1] : "" }); }
      list.append(h);
    }
    const row = mkNode("div", "mk-shop-row");
    const star = mkNode("button", "mk-shop-star" + (x.fav ? " on" : ""), x.fav ? "⭐" : "☆");
    star.type = "button"; star.setAttribute("aria-label", "Favorite · מוֹעֲדָף");
    star.addEventListener("click", (e) => { e.stopPropagation(); mkToggleFavShop(x.p.id); playSound("tick", 0.6); mkBigShopsRefresh(); });
    const face = mkNode("img", "mk-shop-face");
    face.alt = ""; face.draggable = false;
    if (typeof mkPortraitPic === "function") face.src = mkPortraitPic(x.person.look, "p-" + mk.country + x.person.id);
    const names = mkNode("div", "mk-shop-names");
    const stall = x.person.stall || x.person.name;
    names.append(mkTwo(mkNode("span", "mk-shop-stall"), { t: stall[0], n: stall[1] || "" }));
    const who = mkNode("small", "mk-shop-who", `${x.person.name[0]}${mkGlossLang() && x.person.name[1] && x.person.name[1] !== x.person.name[0] ? " · " + x.person.name[1] : ""}${typeof mkHeartText === "function" && mkSave().fr[x.p.id] && mkSave().fr[x.p.id].met ? "  " + mkHeartText(x.p.id) : ""}`);
    names.append(who);
    const nav = mkNode("button", "mk-shop-nav", "🧭");
    nav.type = "button"; nav.setAttribute("aria-label", "Show me the way · הַדֶּרֶךְ");
    nav.addEventListener("click", (e) => { e.stopPropagation(); mkCloseBigMap(); mkNavTo(x.zid, x.p.id); if (!x.near) mkBusTo(x.zid); });
    row.append(star, face, names, nav);
    row.addEventListener("click", () => { mkCloseBigMap(); if (x.near) mkGoToPoint(x.zid, x.p); else { mkNavTo(x.zid, x.p.id); mkBusTo(x.zid); } });
    list.append(row);
  }
  mkBigEl.append(list);
  return list;
}
// ---------- ❤️ My people (a third tab, 2026-12-24) ----------
// Daniel: "Add another line in the list of shops on the map dedicated to the hearts for my people so the other my people
// page can be removed." Everyone I've met, best friends first: their hearts, 🤝 partner level, where they are, 🧭.
function mkBigPeople() {
  const s = mkSave();
  const list = mkNode("div", "mk-shops");
  const sub = mkNode("p", "mk-panel-sub mk-shops-sub");
  setBilingual(sub, "❤️ = friendship (chat every day, buy and sell) · 🤝 = deals: better prices · 🧭 = show me the way", "❤️ = חֲבֵרוּת (מְדַבְּרִים כָּל יוֹם, קוֹנִים וּמוֹכְרִים) · 🤝 = עִסְקָאוֹת: מְחִירִים טוֹבִים יוֹתֵר · 🧭 = הַדֶּרֶךְ");
  list.append(sub);
  const everyone = [...(mkPeople().traders || []), ...(mkPeople().street || [])].filter((p) => s.fr[p.id] && s.fr[p.id].met);
  everyone.sort((a, b) => (s.fr[b.id].p || 0) - (s.fr[a.id].p || 0));
  if (!everyone.length) { const p = mkNode("p", "mk-panel-tip"); setBilingual(p, "Talk to the traders to meet them!", "מְדַבְּרִים עִם הַסּוֹחֲרִים כְּדֵי לְהַכִּיר אוֹתָם!"); list.append(p); }
  const near = new Set(mkBigLayout().map((p) => p.z.id));
  for (const person of everyone) {
    const h = mkHearts(person.id), lvl = MK_LEVELS[h] || MK_LEVELS[0];
    const zid = typeof mkWhereIs === "function" ? mkWhereIs(person.id) : null;
    const row = mkNode("div", "mk-shop-row");
    const face = mkNode("img", "mk-shop-face"); face.alt = ""; face.draggable = false;
    if (typeof mkPortraitPic === "function") face.src = mkPortraitPic(person.look, "p-" + mk.country + person.id);
    const names = mkNode("div", "mk-shop-names");
    names.append(mkTwo(mkNode("span", "mk-shop-stall"), { t: person.name[0], n: person.name[1] && person.name[1] !== person.name[0] ? person.name[1] : "" }));
    const deals = typeof mkDealLevel === "function" ? mkDealLevel(person.id) : 0;
    names.append(mkNode("small", "mk-shop-who", `${mkHeartText(person.id)}${deals ? "  " + "🤝".repeat(deals) : ""}`));
    const where = mkNode("small", "mk-shop-who");
    const stall = person.stall;
    setBilingual(where, `${zid ? (MK_ZONE_ICONS[zid] || "") + " " : ""}${lvl[0]}${stall ? " · " + (stall[1] || stall[0]) : ""}`, `${zid ? (MK_ZONE_ICONS[zid] || "") + " " : ""}${lvl[1]}${stall ? " · " + stall[0] : ""}`);
    names.append(where);
    row.append(face, names);
    if (zid && typeof mkNavTo === "function") {
      const nav = mkNode("button", "mk-shop-nav", "🧭");
      nav.type = "button"; nav.setAttribute("aria-label", "Show me the way · הַדֶּרֶךְ");
      nav.addEventListener("click", (e) => { e.stopPropagation(); mkCloseBigMap(); mkNavTo(zid, person.id); if (!near.has(zid)) mkBusTo(zid); });
      row.append(nav);
    }
    list.append(row);
  }
  mkBigEl.append(list);
  return list;
}

// (the list again, after a ⭐: rebuilt, keeping where it was scrolled to)
function mkBigShopsRefresh() { const old = mkBigEl.querySelector(".mk-shops"); const top = old ? old.scrollTop : 0; if (old) old.remove(); const fresh = mkBigShops(); fresh.scrollTop = top; }

window.addEventListener("resize", () => { if (mkBigOpen() && mk.bigTab === "map") { const c = mkBigEl.querySelector("canvas"); if (c) mkDrawBigMap(c, mkBigEl.querySelector(".mk-bigmap-box")); } });
