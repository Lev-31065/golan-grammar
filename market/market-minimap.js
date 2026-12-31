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
  // the map (its picture, the red pointer and what taps do: mkDrawBigMap, mkPinSet, mkMapHands)
  mk.bigZoom = 0; mk.mapPin = null;
  const frame = mkNode("div", "mk-bigmap-frame"), box = mkNode("div", "mk-bigmap-box"), wrap = mkNode("div", "mk-map-wrap");
  const canvas = document.createElement("canvas");
  canvas.className = "mk-bigmap-canvas";
  wrap.append(canvas); box.append(wrap); frame.append(box);
  const hint = mkNode("p", "mk-bigmap-hint");
  setBilingual(hint, "Tap a place, then tap Go.", 'לוֹחֲצִים עַל מָקוֹם, וְאָז עַל "לָלֶכֶת".');
  // all the places of the country: a tap puts the pointer there (a place far away: at the bus stop)
  const strip = mkNode("div", "mk-bigmap-places");
  const near = new Set(mkBigLayout().map((p) => p.z.id));
  const zones = mkZoneList();
  const pinZone = (zid, n) => {
    const icon = MK_ZONE_ICONS[zid] || "📍", part = canvas.mkMap.parts.find((q) => q.z.id === zid);
    const z = part ? part.z : mk.zone, at = part || canvas.mkMap.parts[0];
    const p = part ? z.points.find((o) => o.kind === "mine" || o.kind === "trader") : z.points.find((o) => o.kind === "stop");
    if (!p) { mkCloseBigMap(); if (!part) mkBusTo(zid); return; }
    const [x, y] = mkPointMiddle(p);
    mkMapCenter(canvas, box, at.x + x, at.y + y);
    mkPinSet(canvas, box, { sx: at.x + x, sy: at.y + y, icon: part ? icon : icon + "🚌", name: n,
      go: () => (part ? mkGoToSpot(zid, (p.x + 0.5) * MK.tile, (p.y + 0.5) * MK.tile) : mkBusTo(zid)) });
  };
  zones.forEach((zid, i) => {
    const n = MK_COUNTRIES[mk.country].zones[zid] || [zid, ""];
    const b = mkNode("button", "mk-bigmap-place" + (zid === mk.zone.id ? " here" : near.has(zid) ? " near" : ""));
    b.type = "button";
    const ic = mkNode("span", "mk-bigmap-place-icon", (MK_ZONE_ICONS[zid] || "📍") + (near.has(zid) ? "" : "🚌"));
    const label = mkNode("span", "mk-bigmap-place-name");
    mkTwo(label, { t: n[0], n: n[1] && n[1] !== n[0] ? n[1] : "" });
    b.append(ic, label);
    if (zid === mk.zone.id) { const here = mkNode("small", "mk-bigmap-here"); setBilingual(here, "📍 You are here", "📍 אַתֶּם כָּאן"); b.append(here); b.addEventListener("click", () => mkMapCenter(canvas, box, ...canvas.mkMap.me)); }
    else b.addEventListener("click", () => pinZone(zid, n));
    strip.append(b);
    if (i < zones.length - 1) strip.append(mkNode("span", "mk-bigmap-link", "·"));
  });
  mkBigEl.append(frame, hint, strip);
  mkMapHands(canvas, box, frame);
  const draw = () => { mk.bigZoom = 0; mkDrawBigMap(canvas, box); mkMapCenter(canvas, box, ...canvas.mkMap.me); }; // (start with me in the middle)
  draw();
  const first = mk.bigZoom;
  requestAnimationFrame(() => { if (mkBigOpen() && canvas.isConnected && !mk.mapPin && mk.bigZoom === first) draw(); });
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

// ---------- The big map's picture (made again 2026-12-31) ----------
// Daniel: "The map should be better. Clicking on a location should make a little red map pointer with a goto button
// underneath." Every shop is a round marker at its exact spot, with a picture of what it sells. Names are written only
// where there is room for them (before, they lay on top of each other): zoom in (➕, two fingers, the wheel) for more.
// A tap puts the 📍 red pointer there, with the name and "Go" under it. Nobody walks off by mistake any more.

const MK_BIG = {
  marker: 12,      // a marker's half width in CSS px
  tapNear: 24,     // a tap this close to a marker (CSS px) means that marker
  zoomMax: 4,      // how far you can zoom in (1 = the whole map)
  zoomStep: 1.5,   // one tap on ➕ or ➖
  pixels: 12e6,    // the biggest picture we ask a phone for (an iPhone stops at about 16 million)
  startSquare: 7.5, // the map opens with a square at least this big (CSS px), so shops can be told apart; ➖ = the whole map
};
// What a shop sells → the picture on its marker (from the things it sells: the most common kind)
const MK_CAT_ICONS = {
  stone: "🪨", crystal: "💎", fossil: "🦴", shell: "🐚", beach: "🐚", nature: "🍂", coin: "🪙", antique: "🏺", jewelry: "💍", craft: "🎨",
  clothing: "👕", clothes: "👕", toy: "🧸", book: "📚", music: "🎵", souvenir: "🎁", beauty: "🧴", home: "🫖", tool: "🔨", produce: "🍅",
  spice: "🌶️", sweet: "🍬", food: "🥖", drink: "🥤", flower: "💐", petfood: "🐾", wood: "🪵", cloth: "🧵", supply: "🧵", mud: "🏺", salt: "🧂",
  furniture: "🪑", fixture: "🪑", decor: "🪴", ticket: "🎟️",
};
let mkShopIcons = { country: null, map: null };
function mkShopIcon(id) {
  if (mkShopIcons.country !== mk.country) {
    const count = {};
    for (const it of mkItems()) for (const who of it.sold || []) { const c = count[who] = count[who] || {}; c[it.cat] = (c[it.cat] || 0) + 1; }
    const map = {};
    for (const who of Object.keys(count)) map[who] = MK_CAT_ICONS[Object.entries(count[who]).sort((a, b) => b[1] - a[1])[0][0]];
    mkShopIcons = { country: mk.country, map };
  }
  return mkShopIcons.map[id] || "🛍️";
}
// A point as a place on the map: { icon, name: [learned, my language] or ui: [English, Hebrew], color, rank (names of a
// low rank are written first) }, or null (not on the map).
function mkMapPlaceOf(p) {
  if (p.kind === "exit") {
    const I = p.door && typeof mkIndoorOf === "function" ? mkIndoorOf(p.to) : null;
    if (!I || I.kind === "food") return null; // (a restaurant has its own point)
    const n = mkIndoorName(I);
    return { icon: n.icon, name: n.name, color: "#7b4bb0", rank: 3 };
  }
  if (p.kind === "stop") return { icon: "🚌", ui: ["Bus stop", "תַּחֲנַת אוֹטוֹבּוּס"], color: "#1d5fa8", rank: 2 };
  if (p.kind === "eats") return { icon: "🎮", ui: ["Players' shops", "חֲנוּיוֹת שֶׁל שַׂחְקָנִים"], color: "#1d5fa8", rank: 4 };
  if (p.kind === "food") { const P = mkFoodPlace(p.place); return P ? { icon: P.icon, name: P.name, color: "#c8452f", rank: 3 } : null; }
  if (p.kind === "rest") {
    const r = mkRest();
    if (!r) return { icon: "🏷️", ui: ["Restaurant for sale", "מִסְעָדָה לִמְכִירָה"], color: "#8a8a8a", rank: 5 };
    return r.id === p.rest ? { icon: "🍽️", ui: ["My restaurant", "הַמִּסְעָדָה שֶׁלִּי"], color: "#d99a00", rank: 0 } : null;
  }
  if (!["trader", "gate", "mine", "home"].includes(p.kind)) return null;
  const n = mkPointName(p);
  if (!n) return null;
  if (p.kind === "mine") return { icon: "⭐", name: n, color: "#d99a00", rank: 0 };
  if (p.kind === "home") return { icon: "🏠", name: n, color: "#2a5d8a", rank: 0 };
  if (p.kind === "gate") return { icon: "🎟️", name: n, color: "#7b4bb0", rank: 3 };
  const fav = typeof mkIsFavShop === "function" && mkIsFavShop(p.id);
  return { icon: mkShopIcon(p.id), name: n, color: fav ? "#d99a00" : "#c2701c", rank: fav ? 1 : 4, fav };
}
// The middle of a point, in squares of its place.
function mkPointMiddle(p) { return p.box ? [p.box[0] + p.box[2] / 2, p.box[1] + p.box[3] / 2] : [p.x + 0.5, p.y + 0.5]; }

function mkDrawBigMap(canvas, box) {
  const t = MK.tile;
  const parts = mkBigLayout();
  const minX = Math.min(...parts.map((q) => q.x)), minY = Math.min(...parts.map((q) => q.y));
  const maxX = Math.max(...parts.map((q) => q.x + q.z.w)), maxY = Math.max(...parts.map((q) => q.y + q.z.h));
  const W = maxX - minX, H = maxY - minY;
  const bw = (box.clientWidth || innerWidth * 0.9) - 6, bh = (box.clientHeight || innerHeight * 0.6) - 6; // (6 = the frame)
  // u = CSS px for one square. The whole map fits; on an upright phone it is as tall as the screen, and you slide sideways.
  let u = Math.min(bw / W, bh / H);
  if (bh > bw * 1.1) u = Math.max(u, Math.min(bh / H, bw * MK_MINI.bigScreens / W));
  if (!mk.bigZoom) mk.bigZoom = Math.max(1, Math.min(MK_BIG.zoomMax, MK_BIG.startSquare / u)); // (just opened)
  u *= mk.bigZoom;
  const cssW = Math.floor(W * u), cssH = Math.floor(H * u);
  const dpr = Math.min(2, window.devicePixelRatio || 1, Math.sqrt(MK_BIG.pixels / (cssW * cssH)));
  canvas.width = Math.round(cssW * dpr); canvas.height = Math.round(cssH * dpr);
  canvas.style.width = cssW + "px"; canvas.style.height = cssH + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#1d2a33"; ctx.fillRect(0, 0, cssW, cssH);
  ctx.imageSmoothingQuality = "high";
  const X = (q, sx) => (q.x - minX + sx) * u, Y = (q, sy) => (q.y - minY + sy) * u;
  for (const q of parts) {
    ctx.drawImage(q.z.picture, X(q, 0), Y(q, 0), q.z.w * u, q.z.h * u);
    if (q.z.over) ctx.drawImage(q.z.over, X(q, 0), Y(q, 0), q.z.w * u, q.z.h * u);
  }
  const night = typeof mkNight === "function" ? mkNight() : 0;
  if (night > 0.02) { ctx.fillStyle = `rgba(18,26,64,${0.3 * night})`; ctx.fillRect(0, 0, cssW, cssH); }
  ctx.fillStyle = "rgba(255,250,235,0.16)"; ctx.fillRect(0, 0, cssW, cssH); // (a little paler: the markers stand out)

  // ---- every place, and where its marker goes ----
  const s = mkSave(), R = MK_BIG.marker, marks = [];
  for (const q of parts) for (const p of q.z.points) {
    const place = mkMapPlaceOf(p);
    if (!place) continue;
    const [mx, my] = mkPointMiddle(p);
    let flag = "";
    if (p.kind === "trader") flag = s.orders.some((o) => o.by === p.id && o.ready <= Date.now()) ? "✅" : s.offers[p.id] && !s.tasks.some((task) => task.by === p.id) ? "❗" : "";
    marks.push({ ...place, p, flag, zone: q.z.id, sx: q.x + mx, sy: q.y + my, x: X(q, mx), y: Y(q, my) });
  }
  marks.sort((a, b) => a.rank - b.rank);
  const taken = []; // boxes [x, y, w, h] where something is already drawn
  const free = (x, y, w, h) => x >= 2 && y >= 2 && x + w <= cssW - 2 && y + h <= cssH - 2 && !taken.some((b) => x < b[0] + b[2] && x + w > b[0] && y < b[1] + b[3] && y + h > b[1]);
  const meX = X(parts[0], mk.me.x / t), meY = Y(parts[0], mk.me.y / t);
  taken.push([meX - 11, meY - 11, 22, 22]);
  // (a marker with another one too close becomes a dot: zoom in to see it)
  for (const m of marks) {
    m.dot = marks.some((o) => o !== m && o.r && Math.hypot(o.x - m.x, o.y - m.y) < R * 1.7);
    m.r = m.dot ? 5 : R;
    taken.push([m.x - m.r, m.y - m.r, m.r * 2, m.r * 2]);
  }

  // ---- the names of the big parts (the shuk, the city center…) ----
  const rtl = mkRtl(), areaSize = Math.max(14, Math.min(22, cssW / 45));
  for (const q of parts) for (const A of q.z.names || q.z.areas || [{ id: q.z.id, x: 0, y: 0, w: q.z.w, h: q.z.h }]) {
    const n = MK_COUNTRIES[mk.country].zones[A.id] || [A.id];
    const text = `${MK_ZONE_ICONS[A.id] || ""} ${n[0]}`.trim();
    ctx.font = `900 ${areaSize}px Rubik, sans-serif`; ctx.direction = rtl ? "rtl" : "ltr"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const w = ctx.measureText(text).width + 8, h = areaSize + 8, cx = X(q, A.x + A.w / 2);
    const lx = Math.max(3, Math.min(cssW - w - 3, cx - w / 2));
    // (the nearest free row to the bottom of the part; no free row = at the bottom anyway)
    const low = Math.min(cssH - h - 3, Y(q, A.nameH || A.y + A.h) - h - 4), top = Y(q, A.y) + 2;
    let ly = low;
    for (let y = low; y >= top; y -= 6) if (free(lx, y, w, h)) { ly = y; break; }
    ctx.lineJoin = "round"; ctx.lineWidth = 5; ctx.strokeStyle = "rgba(20,30,38,0.75)"; ctx.fillStyle = "#fff";
    ctx.strokeText(text, lx + w / 2, ly + h / 2); ctx.fillText(text, lx + w / 2, ly + h / 2);
    taken.push([lx, ly, w, h]);
  }

  // ---- the markers ----
  for (const m of [...marks].reverse()) {
    ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 4; ctx.shadowOffsetY = 1;
    ctx.fillStyle = m.dot ? m.color : "#fffaf0"; ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
    ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.strokeStyle = m.dot ? "#fffaf0" : m.color; ctx.lineWidth = m.dot ? 1.5 : 2.5; ctx.stroke();
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = "ltr"; ctx.fillStyle = "#222";
    if (!m.dot) { ctx.font = `${Math.round(R * 1.2)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`; ctx.fillText(m.icon, m.x, m.y + 1); }
    if (m.flag) { ctx.font = `14px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`; ctx.fillText(m.flag, m.x + m.r, m.y - m.r); }
  }

  // ---- the shops' names: under the marker, over it or beside it, wherever there is room ----
  const labels = [];
  for (const m of marks) {
    if (m.dot || !m.name || !m.name[0]) continue;
    const learn = (m.fav ? "⭐ " : "") + m.name[0], gloss = m.name[1] && m.name[1] !== m.name[0] ? m.name[1] : "";
    ctx.font = "800 12.5px Rubik, sans-serif"; const w1 = ctx.measureText(learn).width;
    ctx.font = "600 10px Rubik, sans-serif"; const w2 = gloss ? ctx.measureText(gloss).width : 0;
    const w = Math.max(w1, w2) + 10, h = gloss ? 31 : 19, g = R + 3;
    const spot = [[m.x - w / 2, m.y + g], [m.x - w / 2, m.y - g - h], [m.x + g, m.y - h / 2], [m.x - g - w, m.y - h / 2]].find(([x, y]) => free(x, y, w, h));
    if (!spot) continue;
    const [x, y] = spot;
    taken.push([x, y, w, h]); labels.push({ x, y, w, h, m });
    ctx.fillStyle = "rgba(255,250,240,0.93)"; mkRoundRect(ctx, x, y, w, h, 6); ctx.fill();
    ctx.fillStyle = "#3a2814"; ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.font = "800 12.5px Rubik, sans-serif"; ctx.direction = rtl ? "rtl" : "ltr"; ctx.fillText(learn, x + w / 2, y + 3.5);
    if (gloss) { ctx.font = "600 10px Rubik, sans-serif"; ctx.direction = "ltr"; ctx.fillStyle = "#7a6650"; ctx.fillText(gloss, x + w / 2, y + 18); }
  }
  ctx.textBaseline = "middle"; ctx.textAlign = "center"; ctx.direction = "ltr";

  // the 🧭 trail's goal
  if (mk.nav) {
    const q = parts.find((x) => x.z.id === mk.nav.zone);
    const p = q && typeof mkNavPoint === "function" ? mkNavPoint(q.z, mk.nav.id) : null;
    if (p) { ctx.font = `20px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`; ctx.fillText("🧭", X(q, p.x + 0.5), Y(q, p.y + 0.6)); }
  }
  // me
  ctx.fillStyle = "rgba(38,132,255,0.3)"; ctx.beginPath(); ctx.arc(meX, meY, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#2684ff"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(meX, meY, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.font = "800 13px Rubik, sans-serif"; ctx.fillStyle = "#fff"; ctx.strokeStyle = "rgba(10,40,90,0.85)"; ctx.lineWidth = 4; ctx.lineJoin = "round";
  const meText = mkLang() === "he" ? "אֲנִי" : mkLang() === "es" ? "Yo" : mkLang() === "de" ? "Ich" : "Me";
  ctx.strokeText(meText, meX, meY + 21); ctx.fillText(meText, meX, meY + 21);
  ctx.textBaseline = "alphabetic";
  canvas.mkMap = { u, marks, labels, parts, minX, minY, cssW, cssH, me: [parts[0].x + mk.me.x / t, parts[0].y + mk.me.y / t] };
  mkPinPlace(canvas, box);
}

// Put a spot of the map (in squares) in the middle of the window.
function mkMapCenter(canvas, box, sx, sy) {
  const m = canvas.mkMap;
  box.scrollLeft = (sx - m.minX) * m.u - box.clientWidth / 2;
  box.scrollTop = (sy - m.minY) * m.u - box.clientHeight / 2;
}
// Zoom, keeping the spot at (x, y) of the window where it is (the middle, or between two fingers).
function mkMapZoom(canvas, box, zoom, x = box.clientWidth / 2, y = box.clientHeight / 2) {
  const m = canvas.mkMap, z = Math.max(1, Math.min(MK_BIG.zoomMax, zoom));
  if (!m || Math.abs(z - (mk.bigZoom || 1)) < 0.01) return;
  const c = canvas.getBoundingClientRect(), b = box.getBoundingClientRect();
  const sx = (b.left + x - c.left) / m.u, sy = (b.top + y - c.top) / m.u;
  mk.bigZoom = z;
  mkDrawBigMap(canvas, box);
  box.scrollLeft = sx * canvas.mkMap.u - x; box.scrollTop = sy * canvas.mkMap.u - y;
}

// ---------- 📍 The red pointer and its "Go" button ----------
// mk.mapPin = { sx, sy (squares on the joined map), icon, name | ui, go() }

function mkPinSet(canvas, box, pin) {
  mk.mapPin = pin;
  playSound("tick", 0.6);
  mkPinPlace(canvas, box, true);
}
function mkPinPlace(canvas, box, fresh) {
  const wrap = canvas.parentElement, pin = mk.mapPin, m = canvas.mkMap;
  const old = wrap.querySelector(".mk-pin");
  if (old) old.remove();
  if (!pin) return;
  const x = (pin.sx - m.minX) * m.u, y = (pin.sy - m.minY) * m.u;
  const el = mkNode("div", "mk-pin" + (fresh ? " drop" : ""));
  el.style.left = x + "px"; el.style.top = y + "px";
  el.innerHTML = '<svg class="mk-pin-red" viewBox="0 0 30 42" aria-hidden="true"><path d="M15 41C12 31 2 25 2 14.5a13 13 0 0 1 26 0C28 25 18 31 15 41Z" fill="#e5322d" stroke="#fff" stroke-width="2"/><circle cx="15" cy="14.5" r="5" fill="#fff"/></svg>';
  const card = mkNode("div", "mk-pin-card");
  const name = mkNode("span", "mk-pin-name");
  if (pin.ui) setBilingual(name, `${pin.icon} ${pin.ui[0]}`, `${pin.icon} ${pin.ui[1]}`);
  else mkTwo(name, { t: `${pin.icon} ${pin.name[0]}`.trim(), n: pin.name[1] && pin.name[1] !== pin.name[0] ? pin.name[1] : "" });
  const go = mkNode("button", "mk-pin-go"); go.type = "button";
  setBilingual(go, "🚶 Go", "🚶 לָלֶכֶת");
  go.addEventListener("click", (e) => { e.stopPropagation(); mkCloseBigMap(); pin.go(); });
  card.append(name, go); el.append(card); wrap.append(el);
  // the card stays inside the map: moved sideways at the edges; at the very bottom it goes over the pointer
  const cw = card.offsetWidth, ch = card.offsetHeight, half = cw / 2 + 4;
  card.style.left = Math.max(half - x, Math.min(m.cssW - half - x, 0)) + "px";
  if (y + ch + 12 > m.cssH && y - ch - 46 > 0) el.classList.add("up");
  if (!fresh) return;
  // and inside the window
  const c = card.getBoundingClientRect(), b = box.getBoundingClientRect(), pad = 8;
  if (c.left < b.left + pad) box.scrollLeft -= b.left + pad - c.left; else if (c.right > b.right - pad) box.scrollLeft += c.right - b.right + pad;
  if (c.bottom > b.bottom - pad) box.scrollTop += c.bottom - b.bottom + pad; else if (c.top < b.top + pad) box.scrollTop -= b.top + pad - c.top;
}
// The pin for a tap at (px, py) on the map (CSS px): the marker or name there, or that very spot of ground.
function mkPinAt(canvas, px, py) {
  const m = canvas.mkMap, t = MK.tile;
  const label = m.labels.find((l) => px >= l.x && px <= l.x + l.w && py >= l.y && py <= l.y + l.h);
  let mark = label ? label.m : null;
  if (!mark) {
    const near = m.marks.map((k) => [Math.hypot(k.x - px, k.y - py), k]).sort((a, b) => a[0] - b[0])[0];
    if (near && near[0] <= MK_BIG.tapNear) mark = near[1];
  }
  if (mark) return { sx: mark.sx, sy: mark.sy, icon: mark.icon, name: mark.name, ui: mark.ui, go: () => mkGoToPoint(mark.zone, mark.p) };
  const sx = px / m.u + m.minX, sy = py / m.u + m.minY;
  const q = m.parts.find((o) => sx >= o.x && sy >= o.y && sx < o.x + o.z.w && sy < o.y + o.z.h);
  if (!q) return null;
  const x = sx - q.x, y = sy - q.y;
  const A = (q.z.names || q.z.areas || []).find((a) => x >= a.x && y >= a.y && x < a.x + a.w && y < a.y + a.h);
  const id = A ? A.id : q.z.id;
  return { sx, sy, icon: MK_ZONE_ICONS[id] || "", name: MK_COUNTRIES[mk.country].zones[id] || [id, ""], go: () => mkGoToSpot(q.z.id, x * t, y * t) };
}

// Everything you can do on the map: tap, ➕ ➖ 🎯, two fingers, the wheel.
function mkMapHands(canvas, box, frame) {
  canvas.addEventListener("click", (event) => { // (a click, not pointerdown: a finger that slides the map is not a tap)
    if (!canvas.mkMap) return;
    const r = canvas.getBoundingClientRect();
    const pin = mkPinAt(canvas, event.clientX - r.left - canvas.clientLeft, event.clientY - r.top - canvas.clientTop);
    if (pin) mkPinSet(canvas, box, pin);
  });
  const tools = mkNode("div", "mk-map-tools");
  for (const [icon, aria, act] of [
    ["➕", "Zoom in · הַגְדָּלָה", () => mkMapZoom(canvas, box, (mk.bigZoom || 1) * MK_BIG.zoomStep)],
    ["➖", "Zoom out · הַקְטָנָה", () => mkMapZoom(canvas, box, (mk.bigZoom || 1) / MK_BIG.zoomStep)],
    ["🎯", "Where am I? · אֵיפֹה אֲנִי?", () => mkMapCenter(canvas, box, ...canvas.mkMap.me)],
  ]) {
    const b = mkNode("button", "mk-map-tool", icon); b.type = "button"; b.setAttribute("aria-label", aria);
    b.addEventListener("click", () => { playSound("tick", 0.6); act(); });
    tools.append(b);
  }
  frame.append(tools);
  let pinch = null, next = null;
  const gap = (e) => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
  box.addEventListener("touchstart", (e) => { if (e.touches.length === 2) pinch = { gap: gap(e), zoom: mk.bigZoom || 1 }; }, { passive: true });
  box.addEventListener("touchmove", (e) => {
    if (!pinch || e.touches.length !== 2) return;
    e.preventDefault();
    const b = box.getBoundingClientRect(), first = next === null;
    next = [pinch.zoom * gap(e) / pinch.gap, (e.touches[0].clientX + e.touches[1].clientX) / 2 - b.left, (e.touches[0].clientY + e.touches[1].clientY) / 2 - b.top];
    if (first) requestAnimationFrame(() => { const n = next; next = null; if (n && mkBigOpen() && canvas.isConnected) mkMapZoom(canvas, box, ...n); });
  }, { passive: false });
  box.addEventListener("touchend", () => { pinch = null; });
  box.addEventListener("wheel", (e) => {
    e.preventDefault();
    const b = box.getBoundingClientRect();
    mkMapZoom(canvas, box, (mk.bigZoom || 1) * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX - b.left, e.clientY - b.top);
  }, { passive: false });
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
  setBilingual(sub, "Tap a shop to walk there. ⭐ = favorite", "לוֹחֲצִים עַל חֲנוּת וְהוֹלְכִים אֵלֶיהָ. ⭐ = מוֹעֲדֶפֶת");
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
  setBilingual(sub, "❤️ = friends · 🤝 = better prices · 🧭 = show me the way", "❤️ = חֲבֵרִים · 🤝 = מְחִירִים טוֹבִים · 🧭 = הַדֶּרֶךְ");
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
