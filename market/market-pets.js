// market-pets.js — MARKET TRADERS: pets and street animals, drawn by code (Daniel 2026-12-22: "lots of personalities
// and pets and relationship dynamics"). Loads after market-draw.js (it uses mkRand, mkAlpha, mkPpHex, mkPpMix).
//
// A pet: { kind: "cat"|"dog"|"hyrax"|"hedgehog"|"parrot"|"tortoise"|"rabbit", c1, c2: "#colors",
//          pat: "solid"|"tabby"|"calico"|"tuxedo"|"spots"|"stripes", name }
//   c1 = the main fur/feather/shell color, c2 = the second color (stripes, spots, a white chest, a parrot's wing…).
//   (a rock hyrax, שְׁפַן סֶלַע, is the cute furry "potato" that lives on the rocks by the Dead Sea)
//
// mkDrawPet(ctx, x, y, h, pet, dir, step, pose) — a pet on the map, standing at (x, y) = its feet. h = its size
//   (MK_PET_KINDS[kind].size × the tile size is a good h). dir: "down"|"up"|"left"|"right".
//   pose: "walk" (step = the walking phase, like the people's step, or null standing still) | "sit" | "sleep" |
//   "happy" | "eat". For the other poses, step can be a clock in seconds (breathing, wagging, chewing) or null.
// mkDrawPetPortrait(ctx, cx, cy, s, pet, mood, blink) — the big view (the middle of the face at cx, cy; s = head size).
//   mood: "calm" | "happy" | "hungry" | "sleepy" | "love". blink: true = eyes shut.
// mkPetRandom(kind, seed) — a random pet of that kind (for strays): { kind, c1, c2, pat }.

// Every kind of pet: its size on the map (in tiles), the coats it can have ([c1, c2, pattern]), and its patterns.
const MK_PET_KINDS = {
  cat: { size: 0.45, patterns: ["solid", "tabby", "calico", "tuxedo", "spots"], colors: [
    ["#e8954a", "#b25a1e", "tabby"], ["#9c9a98", "#55524f", "tabby"], ["#a57a50", "#5a3e26", "tabby"], ["#e8954a", "#2e2a2a", "calico"],
    ["#2e2a2a", "#f6f2ea", "tuxedo"], ["#2e2a2a", "#2e2a2a", "solid"], ["#f6f2ea", "#e8954a", "spots"], ["#f1d9b5", "#d9a76a", "solid"],
    ["#6e7078", "#f6f2ea", "tuxedo"]] },
  dog: { size: 0.6, patterns: ["solid", "spots", "tuxedo", "stripes"], colors: [
    ["#c9934f", "#f6ecd9", "solid"], ["#3a3330", "#f4efe6", "tuxedo"], ["#f4efe6", "#6b4a32", "spots"], ["#8a5a3a", "#e8d2b0", "solid"],
    ["#d9c3a0", "#8a6a4a", "spots"], ["#a0703e", "#5a3a22", "stripes"], ["#e8d7b5", "#c9934f", "solid"]] },
  hyrax: { size: 0.4, patterns: ["solid"], colors: [["#8a6b4c", "#d0b48e", "solid"], ["#7a6248", "#bfa47c", "solid"], ["#9a7d5a", "#dcc39e", "solid"]] },
  hedgehog: { size: 0.3, patterns: ["solid"], colors: [["#6e5640", "#efdcc2", "solid"], ["#8f7a60", "#f5e6d0", "solid"], ["#5a4a3e", "#e8d2b8", "solid"]] },
  parrot: { size: 0.4, patterns: ["solid"], colors: [
    ["#3fae49", "#e63946", "solid"], ["#2f80ed", "#ffbe0b", "solid"], ["#f4c93e", "#ee6c4d", "solid"], ["#8d99ae", "#d62828", "solid"], ["#7bd389", "#3a86ff", "solid"]] },
  tortoise: { size: 0.35, patterns: ["solid"], colors: [["#8a7346", "#b9a777", "solid"], ["#6b5a36", "#a89a6a", "solid"], ["#9a7a44", "#c2b28a", "solid"]] },
  rabbit: { size: 0.45, patterns: ["solid", "spots", "tuxedo"], colors: [
    ["#f6f2ea", "#f2a6b8", "solid"], ["#a57a50", "#f6f2ea", "solid"], ["#77726d", "#f6f2ea", "tuxedo"], ["#2e2a2a", "#f6f2ea", "tuxedo"],
    ["#f6f2ea", "#77726d", "spots"], ["#e0c39a", "#fbf3e6", "solid"]] },
  // (2026-12-31b, Daniel: "need more kinds of animals")
  fox: { size: 0.52, patterns: ["solid"], colors: [["#e0702a", "#fbf6ee", "solid"], ["#c8582a", "#f6ecd9", "solid"], ["#8d8f98", "#f6f2ea", "solid"], ["#f0e8da", "#ffffff", "solid"]] },
  squirrel: { size: 0.38, patterns: ["solid"], colors: [["#b5622e", "#fbf0dc", "solid"], ["#8a8784", "#f6f2ea", "solid"], ["#5a4032", "#e8d2b0", "solid"]] },
  hamster: { size: 0.3, patterns: ["solid", "spots"], colors: [["#e8b06a", "#fff6e6", "solid"], ["#f6efe2", "#d99a5a", "spots"], ["#a8a09a", "#fbf8f2", "solid"], ["#c98a5a", "#fff2de", "solid"]] },
  goat: { size: 0.62, patterns: ["solid", "spots", "tuxedo"], colors: [["#f4efe4", "#a8815a", "spots"], ["#8a5f40", "#f0e2c8", "solid"], ["#3a3432", "#f4efe6", "tuxedo"], ["#efe6d4", "#efe6d4", "solid"]] },
  lamb: { size: 0.52, patterns: ["solid"], colors: [["#fbf7ec", "#3a302c", "solid"], ["#fbf7ec", "#f0d9bc", "solid"], ["#5a4a42", "#2e2624", "solid"], ["#e6d6bc", "#8a6a50", "solid"]] },
  duck: { size: 0.42, patterns: ["solid"], colors: [["#fbf8ee", "#fbf8ee", "solid"], ["#b8a68c", "#2f7a4a", "solid"], ["#f6d95a", "#f6d95a", "solid"], ["#9a7a56", "#7a5c3e", "solid"]] },
  chicken: { size: 0.42, patterns: ["solid"], colors: [["#fbf8ee", "#e6ddc8", "solid"], ["#b5602c", "#7a3a1a", "solid"], ["#3a3436", "#6a6068", "solid"], ["#e8c07a", "#b98a48", "solid"]] },
  frog: { size: 0.3, patterns: ["solid"], colors: [["#5fae3f", "#e6efb0", "solid"], ["#3f9a78", "#d8f0d0", "solid"], ["#a8a03a", "#f2ecb8", "solid"]] },
};

// A random pet of one kind (the same seed always gives the same pet).
function mkPetRandom(kind, seed) {
  const K = MK_PET_KINDS[kind] || MK_PET_KINDS.cat;
  const r = mkRand("pet" + kind + (seed === undefined ? Math.random() : seed));
  const coat = K.colors[Math.floor(r() * K.colors.length)];
  return { kind: MK_PET_KINDS[kind] ? kind : "cat", c1: coat[0], c2: coat[1], pat: coat[2] };
}

// All the colors of one pet, worked out once and kept.
const mkPetLooks = new WeakMap();
function mkPetColors(pet) {
  const key = [pet.kind, pet.c1, pet.c2, pet.pat, pet.name].join("|");
  const had = mkPetLooks.get(pet);
  if (had && had.key === key) return had;
  const kind = MK_PET_KINDS[pet.kind] ? pet.kind : "cat";
  const K = MK_PET_KINDS[kind];
  const isHex = (h) => /^#[0-9a-f]{6}$/i.test(h || "");
  const c1 = isHex(pet.c1) ? pet.c1 : K.colors[0][0], c2 = isHex(pet.c2) ? pet.c2 : K.colors[0][1];
  const pat = K.patterns.includes(pet.pat) ? pet.pat : "solid";
  const C = { key, kind, c1, c2, pat };
  C.base = pat === "calico" ? "#fbf6ee" : c1;                     // the main color of the body
  C.dark = mkPpMix(C.base, "#1a0c08", 0.28);
  C.light = mkPpHex(C.base, 0.3);
  C.line = mkPpMix(C.base === "#fbf6ee" || C.base === "#f6f2ea" || C.base === "#f4efe6" ? "#8a7a6a" : C.base, "#140806", 0.6);
  C.belly = pat === "tuxedo" ? c2 : pat === "calico" ? "#fbf6ee" : mkPpMix(c1, "#fff6e8", 0.55);
  C.nose = kind === "cat" || kind === "rabbit" ? "#ee8a9c" : "#2a1e1a";
  const darkFur = parseInt(c1.slice(1, 3), 16) < 90;
  C.eye = kind === "cat" ? (darkFur ? "#f2c230" : "#8cc63f") : kind === "parrot" ? "#f2c230" : "#2a1a12";
  C.inEar = kind === "cat" || kind === "rabbit" ? "#f4a6b4" : mkPpMix(c1, "#f4a6b4", 0.4);
  if (kind === "fox") C.belly = c2;
  if (kind === "hamster") C.nose = "#ee9aa4";
  if (kind === "goat") C.nose = mkPpMix(c1, "#5a2a26", 0.55);
  if (kind === "hamster" || kind === "goat") C.inEar = mkPpMix(c1, "#f4a6b4", 0.6);
  C.head = C.base;                                                // (a lamb's face has a color of its own)
  if (kind === "lamb") { C.head = c2; C.belly = mkPpMix(c2, "#fff6e8", 0.35); C.dark = mkPpMix(c1, "#1a0c08", 0.16); C.line = mkPpMix(c1, "#2a1a10", 0.55); }
  C.r = () => mkRand("petpat" + key);
  mkPetLooks.set(pet, C);
  return C;
}

// Drawing helpers shared by the pets (inside a ctx.save / scale).
function mkPetKit(ctx, LW) {
  const TAU = Math.PI * 2;
  const k = {
    fill: (col) => { ctx.fillStyle = col; ctx.fill(); },
    line: (col, w = LW) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); },
    ell: (x, y, rx, ry, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.001, rx), Math.max(0.001, ry), rot, 0, TAU); },
    // fill a shape, put a pattern inside it, shade its lower right, outline it
    paint: (path, col, lineCol, pattern, shadeCol) => {
      path(); ctx.fillStyle = col; ctx.fill();
      if (pattern || shadeCol) {
        ctx.save(); path(); ctx.clip();
        if (pattern) pattern();
        if (shadeCol) {
          const b = path.box || [0, 0, 1, 1];
          ctx.beginPath(); ctx.rect(-9, -9, 18, 18); ctx.moveTo(b[0] - b[2] * 0.15 + b[2], b[1] - b[3] * 0.2);
          ctx.ellipse(b[0] - b[2] * 0.15, b[1] - b[3] * 0.2, b[2], b[3], 0, 0, TAU);
          ctx.fillStyle = shadeCol; ctx.fill("evenodd");
        }
        ctx.restore();
      }
      path(); ctx.strokeStyle = lineCol; ctx.lineWidth = LW; ctx.stroke();
    },
    // a rounded stick (a leg, a tail) with an outline
    stick: (pts, w, col, lineCol) => {
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      if (pts.length === 2) ctx.lineTo(pts[1][0], pts[1][1]);
      else if (pts.length === 3) ctx.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
      else ctx.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
      ctx.lineWidth = w + LW * 2; ctx.strokeStyle = lineCol; ctx.stroke();
      ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
    },
    eye: (x, y, r, col, look = 0) => { // a big shiny eye
      k.ell(x, y, r, r * 1.08); k.fill("#1c120e");
      if (col !== "#2a1a12") { k.ell(x + look * r * 0.2, y + r * 0.1, r * 0.72, r * 0.8); k.fill(col); k.ell(x + look * r * 0.2, y + r * 0.12, r * 0.35, r * 0.62); k.fill("#140c08"); }
      k.ell(x - r * 0.3, y - r * 0.35, r * 0.34, r * 0.34); k.fill("#ffffff");
      k.ell(x + r * 0.35, y + r * 0.4, r * 0.14, r * 0.14); k.fill("rgba(255,255,255,0.8)");
    },
    shut: (x, y, r, happy) => { // a closed eye: ‿ sleeping, ^ happy
      ctx.beginPath();
      if (happy) ctx.arc(x, y + r * 0.5, r, Math.PI * 1.15, Math.PI * 1.85); else ctx.arc(x, y - r * 0.4, r, Math.PI * 0.2, Math.PI * 0.8);
      k.line("#1c120e", r * 0.38);
    },
    heart: (x, y, r, col = "#ff4d6d") => {
      ctx.beginPath(); ctx.moveTo(x, y + r * 0.9);
      ctx.bezierCurveTo(x - r * 1.4, y - r * 0.1, x - r * 0.7, y - r * 1.2, x, y - r * 0.4);
      ctx.bezierCurveTo(x + r * 0.7, y - r * 1.2, x + r * 1.4, y - r * 0.1, x, y + r * 0.9);
      ctx.closePath(); k.fill(col); k.line(mkPpMix(col, "#300010", 0.5), r * 0.15);
    },
    zzz: (x, y, s, t) => { // floating Z's
      ctx.save(); ctx.fillStyle = "rgba(60,80,140,0.85)"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (let i = 0; i < 3; i++) {
        const f = ((t * 0.5 + i / 3) % 1);
        ctx.globalAlpha = Math.min(1, (1 - f) * 2) * 0.9;
        ctx.font = `bold ${s * (0.6 + f * 0.6)}px sans-serif`;
        ctx.fillText("z", x + f * s * 1.2 + Math.sin(f * 6) * s * 0.15, y - f * s * 2.2);
      }
      ctx.restore();
    },
  };
  return k;
}

// The furry ones (cat, dog, rabbit, hyrax, and since 31b fox, squirrel, hamster, goat, lamb) share a body plan. Sizes in units of h (the ground is y = 0).
const MK_PET_PLAN = {
  cat:    { bl: 0.36, bh: 0.16, leg: 0.22, hr: 0.26, hx: 0.36, hy: -0.62, ear: "point", tail: "long", snout: 0.0, legW: 0.085, whisk: true },
  dog:    { bl: 0.4, bh: 0.19, leg: 0.25, hr: 0.27, hx: 0.4, hy: -0.7, ear: "flop", tail: "dog", snout: 0.15, legW: 0.1 },
  rabbit: { bl: 0.3, bh: 0.22, leg: 0.05, hr: 0.23, hx: 0.28, hy: -0.5, ear: "long", tail: "puff", snout: 0.04, legW: 0.09, low: true, hop: true, whisk: true, teeth: true },
  hyrax:  { bl: 0.36, bh: 0.2, leg: 0.05, hr: 0.22, hx: 0.33, hy: -0.38, ear: "round", tail: null, snout: 0.07, legW: 0.08, low: true },
  // low = short legs under a round body; hop = hops when it walks; ear "side" = ears that stick out; tail "bush" / "curl" / "stub"
  fox:      { bl: 0.37, bh: 0.15, leg: 0.22, hr: 0.25, hx: 0.37, hy: -0.6, ear: "point", tail: "bush", tailW: 0.14, tip: true, snout: 0.13, legW: 0.08, cheeks: true },
  squirrel: { bl: 0.27, bh: 0.19, leg: 0.05, hr: 0.22, hx: 0.27, hy: -0.47, ear: "point", tail: "curl", tailW: 0.2, snout: 0.03, legW: 0.08, low: true, hop: true, whisk: true, teeth: true, cheeks: true },
  hamster:  { bl: 0.32, bh: 0.24, leg: 0.03, hr: 0.27, hx: 0.24, hy: -0.4, ear: "round", tail: null, snout: 0.02, legW: 0.08, low: true, whisk: true, cheeks: true },
  goat:     { bl: 0.38, bh: 0.18, leg: 0.27, hr: 0.22, hx: 0.42, hy: -0.76, ear: "side", tail: "stub", tailW: 0.09, snout: 0.11, legW: 0.08, horns: true, hoof: true },
  lamb:     { bl: 0.36, bh: 0.22, leg: 0.2, hr: 0.21, hx: 0.4, hy: -0.64, ear: "side", tail: "stub", tailW: 0.12, snout: 0.08, legW: 0.08, wool: true, hoof: true },
};

// A pet on the map.
function mkDrawPet(ctx, x, y, h, pet, dir = "down", step = null, pose = "walk") {
  pet = pet || { kind: "cat" };
  const C = mkPetColors(pet);
  const walking = pose === "walk" && step !== null && step !== undefined;
  const t = step || 0;
  ctx.save();
  ctx.translate(x, y);
  // a soft shadow
  const sw = { parrot: 0.22, hedgehog: 0.36, tortoise: 0.45, duck: 0.32, chicken: 0.28, frog: 0.4 }[C.kind] || (pose === "sleep" ? 0.48 : 0.42);
  ctx.fillStyle = "rgba(30,20,10,0.16)"; ctx.beginPath(); ctx.ellipse(0, 0, h * sw, h * 0.1, 0, 0, Math.PI * 2); ctx.fill();
  ctx.scale(h, h);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const LW = Math.min(0.05, Math.max(0.022, 1.1 / h));     // about one pixel of outline, whatever the size
  const kit = mkPetKit(ctx, LW);
  const side = dir === "left" || dir === "right";
  let view = pose === "sleep" ? "curl" : pose === "eat" ? "side" : pose === "sit" || pose === "happy" ? (dir === "up" ? "back" : "front") : side ? "side" : dir === "up" ? "back" : "front";
  if (view === "side" && (dir === "left" || (pose === "eat" && dir === "up"))) ctx.scale(-1, 1);
  try {
    if (C.kind === "hedgehog") mkPetHog(ctx, kit, C, view, pose, t, walking, LW);
    else if (C.kind === "parrot") mkPetBird(ctx, kit, C, view, pose, t, walking, LW);
    else if (C.kind === "tortoise") mkPetTurtle(ctx, kit, C, view, pose, t, walking, LW);
    else if (C.kind === "duck" || C.kind === "chicken") mkPetFowl(ctx, kit, C, view, pose, t, walking, LW);
    else if (C.kind === "frog") mkPetFrog(ctx, kit, C, view, pose, t, walking, LW);
    else mkPetFurry(ctx, kit, C, MK_PET_PLAN[C.kind], view, pose, t, walking, LW);
  } catch (error) { if (typeof reportProblem === "function") reportProblem(error, "pet"); }
  ctx.restore();
}

// The patterns on fur, inside a clipped shape. part: "body" | "head" | "tail"; (cx, cy, w, hh) = the shape's box.
function mkPetPattern(ctx, C, part, cx, cy, w, hh) {
  const r = C.r();
  if (part === "head") r(); // (a different spot layout on the head)
  if (C.pat === "tabby" || C.pat === "stripes") {
    ctx.strokeStyle = mkAlpha(C.c2, 0.85); ctx.lineWidth = Math.max(w, hh) * 0.13;
    if (part === "head") { for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(cx + i * w * 0.28, cy - hh); ctx.lineTo(cx + i * w * 0.2, cy - hh * 0.45); ctx.stroke(); } }
    else if (part === "tail") { ctx.lineWidth = w * 0.6; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(cx, cy, (i + 1) * w * 0.9, 0, Math.PI * 2); ctx.stroke(); } }
    else for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(cx + i * w * 0.32, cy - hh * 1.2); ctx.quadraticCurveTo(cx + i * w * 0.32 + w * 0.12, cy, cx + i * w * 0.3, cy + hh * 0.2); ctx.stroke(); }
  } else if (C.pat === "calico" || C.pat === "spots") {
    const cols = C.pat === "calico" ? [C.c1, C.c2, C.c1] : [C.c2];
    const n = part === "head" ? 1 : part === "tail" ? 0 : 3;
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = cols[i % cols.length];
      const px = cx + (r() - 0.5) * w * 1.4, py = cy + (r() - 0.7) * hh * 1.2, rr = (0.3 + r() * 0.3) * Math.max(w, hh) * (C.pat === "spots" ? 0.55 : 0.8);
      ctx.beginPath(); ctx.ellipse(px, py, rr, rr * 0.8, r() * 3, 0, Math.PI * 2); ctx.fill();
    }
    if (part === "head") { ctx.fillStyle = cols[cols.length > 1 ? 1 : 0]; ctx.beginPath(); ctx.ellipse(cx + w * 0.5, cy - hh * 0.6, w * 0.45, hh * 0.45, 0.4, 0, Math.PI * 2); ctx.fill(); }
    if (part === "tail" && C.pat === "calico") { ctx.fillStyle = C.c1; ctx.fillRect(cx - 5, cy - 5, 10, 10); }
  } else if (C.pat === "tuxedo" && part === "body") {
    ctx.fillStyle = C.c2; ctx.beginPath(); ctx.ellipse(cx + w * 0.3, cy + hh * 0.75, w * 0.75, hh * 0.6, 0, 0, Math.PI * 2); ctx.fill();
  }
}

// Cats, dogs, rabbits and hyraxes.
function mkPetFurry(ctx, kit, C, P, view, pose, t, walking, LW) {
  const { fill, line, ell, paint, stick } = kit;
  const ph = walking ? t * Math.PI * 2 : 0;
  const TAU = Math.PI * 2;
  const kind = C.kind;
  const hop = P.hop && walking ? Math.max(0, Math.sin(ph)) * 0.16 : 0;
  const breathe = pose === "sleep" ? Math.sin(t * 2.5) * 0.015 : 0;
  const happy = pose === "happy";
  const bounce = happy ? Math.abs(Math.sin(t * 7)) * 0.07 : 0;
  const wag = happy ? Math.sin(t * 18) : walking ? Math.sin(ph) * 0.5 : Math.sin(t * 1.5) * 0.3;
  const hr = P.hr;
  // a lamb's wool: little curls all around an oval
  const woolly = (cx, cy, rx, ry, rr, n) => {
    for (let i = 0; i < n; i++) { const a = (i / n) * TAU; ell(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, rr, rr); fill(C.base); line(C.line); }
    ell(cx, cy, rx + rr * 0.35, ry + rr * 0.35); fill(C.base);
    ctx.strokeStyle = mkAlpha(C.dark, 0.9); ctx.lineWidth = LW * 0.8;
    for (let i = 0; i < Math.max(3, n / 2); i++) { const a = i * 2.4, d = 0.62 * Math.sqrt((i + 0.5) / (n / 2)); ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, rr * 0.5, a, a + 3.6); ctx.stroke(); }
  };
  const horn = (x, y, sd, s) => stick([[x, y], [x + sd * s * 0.12, y - s * 0.55], [x + sd * s * 0.42, y - s * 0.72]], s * 0.17, "#c9b48e", "#6a5636");

  // ---- the head, seen from the front (sit, happy, walking down, sleeping) ----
  const earsFront = (hx, hy, s, back) => {
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      if (P.ear === "point") { ctx.moveTo(hx + sd * s * 0.88, hy - s * 0.15); ctx.lineTo(hx + sd * s * 0.78, hy - s * 1.25); ctx.lineTo(hx + sd * s * 0.18, hy - s * 0.72); ctx.closePath(); }
      else if (P.ear === "long") { const lop = pose === "sleep" ? 1 : 0; ctx.ellipse(hx + sd * s * (0.38 + lop * 0.5), hy - s * (1.25 - lop * 0.7), s * 0.24, s * 0.62, sd * (0.18 + lop * 1.1), 0, TAU); }
      else if (P.ear === "round") { ctx.ellipse(hx + sd * s * 0.7, hy - s * 0.62, s * 0.2, s * 0.17, 0, 0, TAU); }
      else if (P.ear === "side") { ctx.ellipse(hx + sd * s * 1.12, hy - s * 0.2, s * 0.42, s * 0.19, sd * 0.35, 0, TAU); }
      else { ctx.ellipse(hx + sd * s * 0.88, hy + s * 0.05, s * 0.26, s * 0.52, sd * -0.25, 0, TAU); }
      const earCol = C.pat === "spots" && kind === "dog" ? C.c2 : P.ear === "flop" ? C.dark : C.head;
      fill(C.pat === "calico" && sd < 0 ? C.c1 : earCol); line(C.line);
      if (!back && P.ear !== "flop") {
        ctx.beginPath();
        if (P.ear === "point") { ctx.moveTo(hx + sd * s * 0.74, hy - s * 0.3); ctx.lineTo(hx + sd * s * 0.72, hy - s * 1.0); ctx.lineTo(hx + sd * s * 0.32, hy - s * 0.66); ctx.closePath(); }
        else if (P.ear === "long") { const lop = pose === "sleep" ? 1 : 0; ctx.ellipse(hx + sd * s * (0.38 + lop * 0.5), hy - s * (1.2 - lop * 0.7), s * 0.12, s * 0.45, sd * (0.18 + lop * 1.1), 0, TAU); }
        else if (P.ear === "side") ctx.ellipse(hx + sd * s * 1.14, hy - s * 0.19, s * 0.26, s * 0.09, sd * 0.35, 0, TAU);
        else ctx.ellipse(hx + sd * s * 0.7, hy - s * 0.62, s * 0.1, s * 0.08, 0, 0, TAU);
        fill(C.inEar);
      }
    }
  };
  const headFront = (hx, hy, s, face) => { // face: "open" | "happy" | "sleep" | "back"
    const back = face === "back";
    if (P.ear === "flop" && !back) earsFront(hx, hy, s, back);  // floppy ears hang beside the head
    if (P.ear !== "flop") earsFront(hx, hy, s, back);
    const hp = () => { ctx.beginPath(); ctx.ellipse(hx, hy, s * (kind === "hyrax" ? 1.0 : 1.05), s * 0.92, 0, 0, TAU); };
    hp.box = [hx, hy, s, s];
    paint(hp, C.head, C.line, C.pat !== "solid" ? () => mkPetPattern(ctx, C, "head", hx, hy, s, s) : null, mkAlpha(kind === "lamb" ? mkPpMix(C.head, "#1a0c08", 0.3) : C.dark, 0.5));
    if (P.wool) woolly(hx, hy - s * 0.72, s * 0.5, s * 0.16, s * 0.22, 9);
    if (P.horns) for (const sd of [-1, 1]) horn(hx + sd * s * 0.32, hy - s * 0.78, sd, s);
    if (P.ear === "flop" && back) earsFront(hx, hy, s, back);
    if (back) return;
    if (P.cheeks) for (const sd of [-1, 1]) { ell(hx + sd * s * 0.52, hy + s * 0.32, s * 0.36, s * 0.34); fill(C.belly); }
    if (kind === "goat") { ctx.beginPath(); ctx.moveTo(hx - s * 0.2, hy + s * 0.8); ctx.quadraticCurveTo(hx, hy + s * 1.75, hx + s * 0.2, hy + s * 0.8); ctx.closePath(); fill(C.belly); line(C.line, LW * 0.8); }
    // muzzle
    const mz = kind === "dog" ? 0.42 : 0.32;
    ell(hx - s * 0.2, hy + s * 0.38, s * mz, s * mz * 0.75); fill(C.belly);
    ell(hx + s * 0.2, hy + s * 0.38, s * mz, s * mz * 0.75); fill(C.belly);
    if (kind === "dog") { ell(hx, hy + s * 0.45, s * 0.42, s * 0.32); fill(C.belly); }
    // eyes
    const er = s * (kind === "dog" ? 0.17 : 0.19), ey = hy - s * 0.08, ex = s * 0.42;
    for (const sd of [-1, 1]) {
      if (face === "sleep") kit.shut(hx + sd * ex, ey + s * 0.05, er, false);
      else if (face === "happy") kit.shut(hx + sd * ex, ey, er, true);
      else kit.eye(hx + sd * ex, ey, er, C.eye);
    }
    // nose and mouth
    ctx.beginPath(); const nw = s * (kind === "dog" ? 0.17 : 0.1), ny = hy + s * (kind === "dog" ? 0.25 : 0.24);
    ctx.moveTo(hx - nw, ny); ctx.quadraticCurveTo(hx, ny - nw * 0.4, hx + nw, ny); ctx.quadraticCurveTo(hx + nw * 0.4, ny + nw, hx, ny + nw * 1.0); ctx.quadraticCurveTo(hx - nw * 0.4, ny + nw, hx - nw, ny); ctx.closePath();
    fill(C.nose); line(mkPpMix(C.nose, "#000000", 0.4), LW * 0.7);
    ctx.beginPath(); ctx.moveTo(hx, ny + nw); ctx.lineTo(hx, ny + nw + s * 0.1);
    ctx.moveTo(hx - s * 0.2, ny + nw + s * 0.08); ctx.quadraticCurveTo(hx - s * 0.1, ny + nw + s * 0.18, hx, ny + nw + s * 0.1); ctx.quadraticCurveTo(hx + s * 0.1, ny + nw + s * 0.18, hx + s * 0.2, ny + nw + s * 0.08);
    line(C.line, LW * 0.8);
    if (face === "happy" || (kind === "dog" && face === "open" && pose !== "sit")) {
      ctx.beginPath(); ctx.ellipse(hx, ny + nw + s * 0.2, s * 0.13, s * 0.15, 0, 0, Math.PI); ctx.closePath(); fill("#e8607a"); line(C.line, LW * 0.7);
    }
    if (P.teeth) { ctx.fillStyle = "#ffffff"; ctx.fillRect(hx - s * 0.07, ny + nw + s * 0.1, s * 0.14, s * 0.1); }
    if (P.whisk) { // whiskers
      ctx.strokeStyle = mkAlpha("#ffffff", 0.8); ctx.lineWidth = LW * 0.6;
      for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(hx + sd * s * 0.35, ny + s * 0.08 + i * s * 0.08); ctx.lineTo(hx + sd * s * 0.95, ny + i * s * 0.12); ctx.stroke(); }
    }
    // pink cheeks
    ell(hx - s * 0.62, hy + s * 0.22, s * 0.14, s * 0.08); fill("rgba(240,110,130,0.35)");
    ell(hx + s * 0.62, hy + s * 0.22, s * 0.14, s * 0.08); fill("rgba(240,110,130,0.35)");
  };

  // ---- tails ----
  const tail = (x0, y0, dx, up, w) => { // from (x0, y0); dx: which way it goes
    if (!P.tail) return;
    if (P.tail === "puff") { ell(x0, y0, 0.09, 0.08); fill("#fbf8f2"); line(C.line); return; }
    const sway = wag * 0.12;
    if (P.tail === "stub") { stick([[x0, y0], [x0 + dx * 0.07 + sway * 0.4, y0 - 0.09]], P.tailW, C.base, C.line); return; }
    if (P.tail === "curl") { // a squirrel's: up behind its back, and over
      stick([[x0, y0 + 0.06], [x0 + dx * 0.34, y0 + 0.04], [x0 + dx * 0.3 + sway * 0.5, y0 - 0.5], [x0 + dx * 0.02 + sway * 0.5, y0 - 0.44]], P.tailW, C.base, C.line);
      stick([[x0 + dx * 0.12, y0 - 0.02], [x0 + dx * 0.27, y0 - 0.12], [x0 + dx * 0.2 + sway * 0.5, y0 - 0.38]], P.tailW * 0.3, C.light, C.light);
      return;
    }
    if (P.tail === "bush") w = P.tailW;
    const pts = P.tail === "long" || P.tail === "bush"
      ? [[x0, y0], [x0 + dx * 0.25, y0 + 0.05], [x0 + dx * 0.3 + sway, y0 - up * 0.5], [x0 + dx * 0.18 + sway * 1.5, y0 - up * 0.6]]
      : [[x0, y0], [x0 + dx * 0.15, y0 - up * 0.1], [x0 + dx * 0.22 + sway, y0 - up * 0.32]];
    const col = C.pat === "calico" ? C.c1 : C.pat === "tuxedo" && kind === "cat" ? C.base : C.base;
    stick(pts, w, col, C.line);
    if (C.pat === "tabby" || C.pat === "tuxedo" || C.pat === "spots" || P.tip) { // a different-colored tip
      const e = pts[pts.length - 1];
      ell(e[0], e[1], w * 0.5, w * 0.5); fill(C.pat === "tabby" ? C.c2 : C.c2);
    }
  };

  if (view === "side") {
    // ---------- side view, facing right ----------
    const eat = pose === "eat";
    const by = -(P.leg + P.bh) - hop;
    if (eat) { // the bowl in front
      const bx = P.hx + 0.22;
      ctx.beginPath(); ctx.moveTo(bx - 0.2, -0.1); ctx.lineTo(bx + 0.2, -0.1); ctx.lineTo(bx + 0.15, 0); ctx.lineTo(bx - 0.15, 0); ctx.closePath(); fill("#d1495b"); line("#6a1a22");
      ell(bx, -0.1, 0.2, 0.05); fill("#7a1e2a"); ell(bx, -0.11, 0.16, 0.035); fill(P.low || P.hoof ? "#7bc950" : "#b5763a");
    }
    // legs (the far ones darker)
    const legTop = by + P.bh * 0.3, L = -legTop - (hop > 0 ? hop * 0.6 : 0);
    const legs = [[P.bl * 0.55, 0], [-P.bl * 0.55, Math.PI]];
    for (const far of [true, false]) for (const [lx, off] of legs) {
      const a = walking && !P.hop ? Math.sin(ph + off + (far ? Math.PI : 0)) * 0.45 : 0;
      const fx = lx + (far ? 0.03 : -0.03) + Math.sin(a) * L, fy = legTop + Math.cos(a) * L;
      if (P.low) { if (!far) { ell(lx + (lx > 0 ? 0.04 : -0.02), -0.035 - hop * 0.3, 0.1, 0.04); fill(C.belly); line(C.line); } continue; }
      stick([[lx, legTop], [fx, fy - P.legW * 0.4]], P.legW, far ? C.dark : C.pat === "tuxedo" ? C.base : C.base, C.line);
      if (P.hoof) { ell(fx, fy - P.legW * 0.3, P.legW * 0.6, P.legW * 0.42); fill("#3a2a22"); }
      else if (C.pat === "tuxedo" && !far) { ell(fx, fy - P.legW * 0.4, P.legW * 0.55, P.legW * 0.45); fill(C.c2); }
    }
    // the tail behind
    tail(-P.bl * 0.9, by - P.bh * 0.2, -1, kind === "dog" ? 0.9 : 1, kind === "dog" ? 0.075 : 0.065);
    // the body
    const bp = () => { ctx.beginPath(); ctx.ellipse(0, by + breathe, P.bl, P.bh + (kind === "hyrax" ? 0.02 : 0), eat ? 0.12 : 0, 0, TAU); };
    bp.box = [0, by, P.bl, P.bh];
    paint(bp, C.base, C.line, C.pat !== "solid" ? () => mkPetPattern(ctx, C, "body", 0, by, P.bl, P.bh) : null, mkAlpha(C.dark, 0.55));
    if (P.wool) woolly(0, by, P.bl * 0.86, P.bh * 0.82, 0.085, 13);
    // the head
    const hx = eat ? P.hx + 0.1 : P.hx, hy = eat ? -hr * 0.85 + Math.sin(t * 9) * 0.015 : P.hy - hop + (walking ? Math.sin(ph * 2) * 0.01 : 0);
    // the far ear
    const earSide = (near) => {
      const ox = near ? 0 : 0.07;
      ctx.beginPath();
      if (P.ear === "point") { ctx.moveTo(hx - hr * 0.55 + ox, hy - hr * 0.5); ctx.lineTo(hx - hr * 0.2 + ox, hy - hr * 1.35); ctx.lineTo(hx + hr * 0.25 + ox, hy - hr * 0.75); ctx.closePath(); }
      else if (P.ear === "long") ctx.ellipse(hx - hr * 0.35 + ox, hy - hr * 1.35, hr * 0.22, hr * 0.7, -0.35, 0, TAU);
      else if (P.ear === "round") ctx.ellipse(hx - hr * 0.45 + ox, hy - hr * 0.7, hr * 0.2, hr * 0.17, 0, 0, TAU);
      else if (P.ear === "side") ctx.ellipse(hx - hr * 0.75 + ox, hy - hr * 0.3, hr * 0.42, hr * 0.18, -0.4, 0, TAU);
      else return;
      fill(near ? (C.pat === "calico" ? C.c2 : C.head) : C.dark); line(C.line);
      if (near && P.ear !== "round" && P.ear !== "side") { ctx.beginPath(); if (P.ear === "point") { ctx.moveTo(hx - hr * 0.4, hy - hr * 0.6); ctx.lineTo(hx - hr * 0.2, hy - hr * 1.1); ctx.lineTo(hx + hr * 0.08, hy - hr * 0.75); ctx.closePath(); } else ctx.ellipse(hx - hr * 0.35, hy - hr * 1.33, hr * 0.1, hr * 0.5, -0.35, 0, TAU); fill(C.inEar); }
    };
    earSide(false);
    if (P.horns) for (const near of [false, true]) stick([[hx + (near ? -0.02 : 0.03), hy - hr * 0.75], [hx - hr * 0.1, hy - hr * 1.5], [hx - hr * 0.75, hy - hr * 1.55]], hr * 0.18, near ? "#c9b48e" : "#a8946e", "#6a5636");
    const hp = () => { ctx.beginPath(); ctx.ellipse(hx, hy, hr, hr * 0.9, 0, 0, TAU); };
    hp.box = [hx, hy, hr, hr];
    if (kind === "goat") { ctx.beginPath(); ctx.moveTo(hx + hr * 0.45, hy + hr * 0.5); ctx.quadraticCurveTo(hx + hr * 0.6, hy + hr * 1.5, hx + hr * 0.95, hy + hr * 0.5); ctx.closePath(); fill(C.belly); line(C.line, LW * 0.8); }
    paint(hp, C.head, C.line, C.pat !== "solid" ? () => mkPetPattern(ctx, C, "head", hx, hy, hr, hr) : null, mkAlpha(kind === "lamb" ? mkPpMix(C.head, "#1a0c08", 0.3) : C.dark, 0.45));
    if (P.cheeks) { ell(hx + hr * 0.35, hy + hr * 0.38, hr * 0.5, hr * 0.42); fill(C.belly); }
    if (P.wool) woolly(hx - hr * 0.15, hy - hr * 0.72, hr * 0.5, hr * 0.16, hr * 0.22, 9);
    // snout / muzzle
    const sn = P.snout;
    const mp = () => { ctx.beginPath(); ctx.ellipse(hx + hr * 0.72 + sn * 0.5, hy + hr * 0.3, hr * 0.32 + sn * 0.6, hr * 0.3, 0, 0, TAU); };
    mp(); fill(C.belly); if (sn > 0.1) { mp(); line(C.line, LW * 0.8); }
    ell(hx + hr * 0.98 + sn * 1.05, hy + hr * 0.16, hr * 0.12 + sn * 0.25, hr * 0.1 + sn * 0.15); fill(C.nose);
    earSide(true);
    if (P.ear === "flop") { ctx.beginPath(); ctx.ellipse(hx - hr * 0.25, hy + hr * 0.1, hr * 0.28, hr * 0.55, 0.35 + (walking ? Math.sin(ph) * 0.15 : 0), 0, TAU); fill(C.pat === "spots" ? C.c2 : C.dark); line(C.line); }
    // the eye (closed while eating)
    if (eat) kit.shut(hx + hr * 0.38, hy - hr * 0.12, hr * 0.17, true);
    else kit.eye(hx + hr * 0.4, hy - hr * 0.12, hr * 0.19, C.eye, 1);
    ell(hx + hr * 0.25, hy + hr * 0.35, hr * 0.15, hr * 0.08); fill("rgba(240,110,130,0.35)");
    if (kind === "dog" && walking) { ctx.beginPath(); ctx.ellipse(hx + hr * 0.85 + sn * 0.6, hy + hr * 0.62, hr * 0.12, hr * 0.2, 0.3, 0, Math.PI); fill("#e8607a"); }
  } else if (view === "front" || view === "back") {
    const back = view === "back";
    const sitting = pose === "sit" || pose === "happy";
    ctx.translate(0, -bounce - hop);
    if (sitting) {
      // ---------- sitting ----------
      const tall = P.low ? 0.8 : 1;
      if (!back) tail(0.18, -0.05, 1, 0.25, 0.07);
      const bp = () => { ctx.beginPath(); ctx.ellipse(0, -0.26 * tall + breathe, 0.25, 0.27 * tall, 0, 0, TAU); ctx.moveTo(0.33, -0.1); ctx.ellipse(0.2, -0.1, 0.13, 0.1, 0, 0, TAU); ctx.moveTo(-0.07, -0.1); ctx.ellipse(-0.2, -0.1, 0.13, 0.1, 0, 0, TAU); };
      bp.box = [0, -0.26, 0.28, 0.3];
      ctx.save(); bp(); ctx.lineWidth = LW * 2; ctx.strokeStyle = C.line; ctx.stroke(); ctx.restore();
      bp(); fill(C.base);
      ctx.save(); bp(); ctx.clip();
      if (C.pat !== "solid") mkPetPattern(ctx, C, "body", 0, -0.26, 0.25, 0.27);
      if (!back) { ell(0, -0.2, 0.13, 0.2); fill(C.belly); }
      ctx.beginPath(); ctx.rect(-2, -2, 4, 4); ctx.moveTo(0.18, -0.3); ctx.ellipse(-0.06, -0.3, 0.24, 0.3, 0, 0, TAU); ctx.fillStyle = mkAlpha(C.dark, 0.5); ctx.fill("evenodd");
      ctx.restore();
      if (P.wool) woolly(0, -0.27, 0.2, 0.2, 0.085, 12);
      if (back) tail(0.0, -0.06, 1, 0.5, 0.07);
      if (!back && !P.low) { // front legs
        for (const sd of [-1, 1]) { stick([[sd * 0.07, -0.25], [sd * 0.075, -0.04]], P.legW * 0.95, C.base, C.line); ell(sd * 0.075, -0.035, P.legW * 0.62, P.legW * 0.42); fill(P.hoof ? "#3a2a22" : C.pat === "tuxedo" ? C.c2 : C.base); line(C.line); }
      } else if (!back) for (const sd of [-1, 1]) { ell(sd * 0.08, -0.04, 0.07, 0.045); fill(C.belly); line(C.line); }
      headFront(0, -0.58 * tall - (happy ? 0.03 : 0), hr, back ? "back" : happy ? "happy" : "open");
      if (happy) { const f = (t * 0.8) % 1; ctx.globalAlpha = 1 - f; kit.heart(0.32, -0.95 - f * 0.35, 0.09); ctx.globalAlpha = 1; }
    } else {
      // ---------- standing / walking, from the front or the back ----------
      const by = -(P.leg + P.bh);
      const legs = (front) => {
        for (const sd of [-1, 1]) {
          const lift = walking && !P.hop ? Math.max(0, Math.sin(ph + (sd > 0 ? 0 : Math.PI) + (front ? 0 : Math.PI))) * 0.05 : 0;
          const lx = sd * (front ? 0.09 : 0.13);
          if (P.low) { ell(lx, -0.035, 0.065, 0.04); fill(C.belly); line(C.line); continue; }
          stick([[lx, by + 0.05], [lx, -0.04 - lift]], P.legW, front ? C.base : C.dark, C.line);
          if (P.hoof) { ell(lx, -0.035 - lift, P.legW * 0.6, P.legW * 0.42); fill("#3a2a22"); }
          else if (C.pat === "tuxedo" && front) { ell(lx, -0.04 - lift, P.legW * 0.55, P.legW * 0.45); fill(C.c2); }
        }
      };
      if (!back) tail(0.12, by - 0.05, 1, 0.6, 0.065);
      legs(back);
      const bp = () => { ctx.beginPath(); ctx.ellipse(0, by, P.bh * 1.25, P.bh * 1.15, 0, 0, TAU); };
      bp.box = [0, by, P.bh * 1.2, P.bh * 1.1];
      paint(bp, C.base, C.line, () => { if (C.pat !== "solid") mkPetPattern(ctx, C, "body", 0, by, P.bh * 1.2, P.bh); if (!back) { ell(0, by + P.bh * 0.3, P.bh * 0.6, P.bh * 0.8); fill(C.belly); } }, mkAlpha(C.dark, 0.5));
      if (P.wool) woolly(0, by, P.bh * 1.05, P.bh * 0.95, 0.08, 12);
      legs(!back);
      if (back) tail(0, by - 0.02, 1, 0.75, 0.065);
      headFront(0, back ? P.hy + 0.06 : P.hy + 0.1, hr, back ? "back" : "open");
    }
  } else {
    // ---------- curled up asleep ----------
    const sb = 1 + breathe * 3;
    if (P.tail && P.tail !== "puff") { ctx.beginPath(); ctx.moveTo(0.36, -0.1); ctx.bezierCurveTo(0.42, 0.04, 0.1, 0.05, -0.32, 0.0); ctx.lineWidth = (P.tail === "stub" ? 0.02 : P.tailW || 0.08) + LW * 2; ctx.strokeStyle = C.line; ctx.stroke(); }
    const bp = () => { ctx.beginPath(); ctx.ellipse(0.04, -0.18 * sb, 0.42, 0.2 * sb, 0, 0, TAU); };
    bp.box = [0.04, -0.18, 0.42, 0.2];
    paint(bp, C.base, C.line, C.pat !== "solid" ? () => mkPetPattern(ctx, C, "body", 0.04, -0.15, 0.42, 0.2) : null, mkAlpha(C.dark, 0.45));
    if (P.tail && P.tail !== "puff") { ctx.beginPath(); ctx.moveTo(0.36, -0.1); ctx.bezierCurveTo(0.42, 0.04, 0.1, 0.05, -0.32, 0.0); ctx.lineWidth = P.tail === "stub" ? 0.02 : P.tailW || 0.08; ctx.strokeStyle = C.pat === "calico" ? C.c1 : C.base; ctx.stroke(); if (P.tip) { ell(-0.32, 0, P.tailW * 0.5, P.tailW * 0.45); fill(C.c2); } }
    if (P.wool) woolly(0.04, -0.18, 0.34, 0.13, 0.085, 13);
    if (P.tail === "puff") { ell(0.44, -0.16, 0.08, 0.07); fill("#fbf8f2"); line(C.line); }
    headFront(-0.2, -0.2, hr * 0.85, "sleep");
    kit.zzz(0.15, -0.5, 0.22, t);
  }
}

// The duck and the chicken: c1 = the feathers, c2 = the duck's head (a green one!) / the chicken's wings and tail.
function mkPetFowl(ctx, kit, C, view, pose, t, walking, LW) {
  const { fill, line, ell, stick } = kit;
  const duck = C.kind === "duck", ph = walking ? t * Math.PI * 2 : 0;
  const body = C.c1, head = duck ? C.c2 : C.c1, wing = duck ? mkPpMix(C.c1, "#6a5a40", 0.14) : C.c2, lineC = mkPpMix(C.c1, "#2a1a08", 0.55);
  const beak = duck ? "#f2952e" : "#f2b632", foot = duck ? "#f2862e" : "#e8a53a", beakL = "#8a4a10", red = "#d8302e";
  const bounce = pose === "happy" ? Math.abs(Math.sin(t * 7)) * 0.07 : walking ? Math.abs(Math.sin(ph)) * 0.025 : 0;
  const feet = (xs) => xs.forEach((x, i) => {
    const up = walking ? Math.max(0, Math.sin(ph + i * Math.PI)) * 0.05 : 0;
    stick([[x, -0.16], [x, -0.03 - up]], 0.035, foot, beakL); ell(x + (view === "side" ? 0.03 : 0), -0.02 - up, 0.06, 0.025); fill(foot); line(beakL, LW * 0.7);
  });
  const comb = (x, y, s) => { if (duck) return; for (const [a, b, r] of [[-0.06, 0.02, 0.035], [0, -0.01, 0.045], [0.06, 0.02, 0.035]]) { ell(x + a * s, y + b, r, r * 1.2); fill(red); line("#7a1416", LW * 0.7); } };
  if (pose === "sleep") {
    ell(0, -0.2, 0.33, 0.2); fill(body); line(lineC);
    ell(0.08, -0.21, 0.2, 0.13, -0.15); fill(wing); line(lineC);
    comb(-0.16, -0.47, 1);
    ell(-0.16, -0.34, 0.13, 0.12); fill(head); line(lineC);
    ell(-0.3, -0.31, 0.06, 0.03, -0.2); fill(beak); line(beakL, LW * 0.8);
    kit.shut(-0.19, -0.35, 0.028, false); kit.zzz(0.1, -0.5, 0.18, t);
    return;
  }
  if (view === "side") {
    const eat = pose === "eat", dip = eat ? 0.24 + Math.sin(t * 9) * 0.02 : 0;
    if (eat) for (let i = 0; i < 6; i++) { ell(0.36 + (i % 3) * 0.05, -0.01 - (i % 2) * 0.012, 0.016, 0.012); fill("#d9b45a"); }
    feet([-0.05, 0.07]);
    ctx.translate(0, -bounce);
    if (duck) { ctx.beginPath(); ctx.moveTo(-0.22, -0.36); ctx.quadraticCurveTo(-0.42, -0.46, -0.44, -0.36); ctx.quadraticCurveTo(-0.36, -0.26, -0.22, -0.22); ctx.closePath(); fill(body); line(lineC); }
    else for (let i = 0; i < 3; i++) { ell(-0.31 - i * 0.015, -0.42 + i * 0.07, 0.13, 0.05, 0.7 - i * 0.25); fill(wing); line(lineC); }
    // the neck, then the body over it
    stick([[0.16, -0.3], [0.2 + dip * 0.3, -0.5 + dip], [0.22 + dip * 0.5, -0.6 + dip * 1.9]], 0.13, head, lineC);
    ell(0, -0.3, 0.29, 0.19, -0.12); fill(body); line(lineC);
    if (duck && head !== body) { ell(0.2, -0.42, 0.075, 0.035, 0.5); fill("#ffffff"); }
    const flap = pose === "happy" ? Math.sin(t * 18) * 0.4 : 0;
    ctx.save(); ctx.translate(0.06, -0.36); ctx.rotate(-flap); ell(-0.1, 0.05, 0.18, 0.1, 0.12); fill(wing); line(lineC);
    ctx.strokeStyle = mkAlpha(lineC, 0.6); ctx.lineWidth = LW * 0.7; for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(-0.14 + i * 0.07, 0.03, 0.08, 0.5, 1.9); ctx.stroke(); } ctx.restore();
    const hx = 0.23 + dip * 0.5, hy = -0.66 + dip * 1.9;
    comb(hx - 0.01, hy - 0.13, 1);
    ell(hx, hy, 0.13, 0.12); fill(head); line(lineC);
    if (duck) { ctx.beginPath(); ctx.moveTo(hx + 0.1, hy - 0.03); ctx.quadraticCurveTo(hx + 0.2, hy - 0.02, hx + 0.27, hy + 0.03); ctx.quadraticCurveTo(hx + 0.2, hy + 0.08, hx + 0.09, hy + 0.06); ctx.closePath(); }
    else { ell(hx + 0.1, hy + 0.12, 0.03, 0.05); fill(red); ctx.beginPath(); ctx.moveTo(hx + 0.1, hy - 0.04); ctx.lineTo(hx + 0.23, hy + 0.02); ctx.lineTo(hx + 0.09, hy + 0.06); ctx.closePath(); }
    fill(beak); line(beakL, LW * 0.8);
    if (eat) kit.shut(hx + 0.04, hy - 0.03, 0.028, true); else kit.eye(hx + 0.05, hy - 0.03, 0.028, "#2a1a12");
    return;
  }
  const back = view === "back";
  feet([-0.08, 0.08]);
  ctx.translate(0, -bounce);
  const flap = pose === "happy" ? Math.sin(t * 18) * 0.5 + 0.3 : 0;
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 0.2, -0.4); ctx.rotate(-sd * flap); ell(sd * 0.03, 0.11, 0.08, 0.15, sd * -0.15); fill(wing); line(lineC); ctx.restore(); }
  ell(0, -0.3, 0.22, 0.2); fill(body); line(lineC);
  if (back) { for (let i = -1; i <= 1; i++) { ell(i * 0.06, -0.3, 0.05, duck ? 0.09 : 0.15, i * 0.35); fill(duck ? body : wing); line(lineC); } }
  else { ell(0, -0.25, 0.13, 0.13); fill(mkPpHex(body, 0.35)); }
  stick([[0, -0.4], [0, -0.56]], 0.13, head, lineC);
  if (duck && head !== body) { ell(0, -0.46, 0.085, 0.025); fill("#ffffff"); }
  comb(0, -0.8, 1.2);
  ell(0, -0.65, 0.14, 0.13); fill(head); line(lineC);
  if (back) return;
  for (const sd of [-1, 1]) { if (pose === "happy") kit.shut(sd * 0.065, -0.68, 0.03, true); else kit.eye(sd * 0.065, -0.68, 0.03, "#2a1a12"); }
  if (duck) { ell(0, -0.6, 0.08, 0.035); fill(beak); line(beakL, LW * 0.8); ctx.beginPath(); ctx.moveTo(-0.06, -0.595); ctx.quadraticCurveTo(0, -0.575, 0.06, -0.595); line(beakL, LW * 0.6); }
  else { ell(0, -0.54, 0.035, 0.045); fill(red); ctx.beginPath(); ctx.moveTo(-0.045, -0.63); ctx.lineTo(0.045, -0.63); ctx.lineTo(0, -0.56); ctx.closePath(); fill(beak); line(beakL, LW * 0.8); }
  if (pose === "happy") { const f = (t * 0.8) % 1; ctx.globalAlpha = 1 - f; kit.heart(0.25, -0.8 - f * 0.3, 0.07); ctx.globalAlpha = 1; }
}
function mkFowlPortrait(ctx, kit, C, bigEye, blush, shadeIn, mood) {
  const { fill, line, ell } = kit, duck = C.kind === "duck", TAU = Math.PI * 2;
  const body = C.c1, head = duck ? C.c2 : C.c1, lineC = mkPpMix(C.c1, "#2a1a08", 0.55), headL = mkPpMix(head, "#1a0e06", 0.55), red = "#d8302e";
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 0.92, 1.55, 0.32, 0.7, sd * 0.25, 0, TAU); fill(duck ? mkPpMix(body, "#6a5a40", 0.14) : C.c2); line(lineC); }
  const bp = () => { ctx.beginPath(); ctx.ellipse(0, 1.5, 0.95, 0.85, 0, 0, TAU); };
  bp(); fill(body); shadeIn(bp, mkAlpha(mkPpMix(body, "#3a2a10", 0.35), 0.5), -0.2, 1.25, 0.9, 0.8); bp(); line(lineC);
  ctx.beginPath(); ctx.moveTo(-0.45, 1.05); ctx.lineTo(-0.5, 0.4); ctx.lineTo(0.5, 0.4); ctx.lineTo(0.45, 1.05); ctx.quadraticCurveTo(0, 1.2, -0.45, 1.05); ctx.closePath(); fill(head); line(headL);
  if (duck && head !== body) { ctx.beginPath(); ctx.moveTo(-0.46, 0.92); ctx.quadraticCurveTo(0, 1.1, 0.46, 0.92); ctx.lineTo(0.46, 1.04); ctx.quadraticCurveTo(0, 1.22, -0.46, 1.04); ctx.closePath(); fill("#ffffff"); }
  if (!duck) for (const [x, y, r] of [[-0.3, -0.85, 0.2], [0, -0.98, 0.26], [0.3, -0.85, 0.2]]) { ell(x, y, r, r * 1.2); fill(red); line("#7a1416"); }
  const hp = () => { ctx.beginPath(); ctx.ellipse(0, 0, 0.86, 0.84, 0, 0, TAU); };
  hp(); fill(head); shadeIn(hp, mkAlpha(mkPpMix(head, "#2a1a08", 0.4), 0.45), -0.15, -0.15, 0.85, 0.82); hp(); line(headL);
  bigEye(-0.38, -0.12, 0.15, 0.17, "#2a1a12"); bigEye(0.38, -0.12, 0.15, 0.17, "#2a1a12");
  blush(0.2, 0.6);
  const open = mood === "happy" || mood === "love" || mood === "hungry";
  if (duck) {
    if (open) { ell(0, 0.48, 0.34, 0.17); fill("#c8601e"); line("#8a4a10"); ell(0, 0.5, 0.2, 0.08); fill("#ee7a8e"); }
    ctx.beginPath(); ctx.moveTo(-0.46, 0.34); ctx.quadraticCurveTo(-0.3, 0.12, 0, 0.12); ctx.quadraticCurveTo(0.3, 0.12, 0.46, 0.34); ctx.quadraticCurveTo(0, 0.56, -0.46, 0.34); ctx.closePath(); fill("#f2952e"); line("#8a4a10");
    for (const sd of [-1, 1]) { ell(sd * 0.09, 0.22, 0.03, 0.02); fill("#8a4a10"); }
  } else {
    for (const sd of [-1, 1]) { ell(sd * 0.1, 0.72, 0.12, 0.2); fill(red); line("#7a1416"); }
    if (open) { ctx.beginPath(); ctx.moveTo(-0.15, 0.36); ctx.lineTo(0.15, 0.36); ctx.lineTo(0, 0.62); ctx.closePath(); fill("#c8801e"); line("#8a4a10"); }
    ctx.beginPath(); ctx.moveTo(-0.22, 0.2); ctx.quadraticCurveTo(0, 0.08, 0.22, 0.2); ctx.lineTo(0, open ? 0.44 : 0.54); ctx.closePath(); fill("#f2b632"); line("#8a4a10");
  }
}

// The frog: c1 = its back, c2 = its belly.
function mkPetFrog(ctx, kit, C, view, pose, t, walking, LW) {
  const { fill, line, ell } = kit, ph = walking ? t * Math.PI * 2 : 0;
  const skin = C.c1, belly = C.c2, lineC = mkPpMix(skin, "#0a1a08", 0.55), dark = mkPpMix(skin, "#0a2a10", 0.3);
  const hop = walking ? Math.max(0, Math.sin(ph)) * 0.3 : pose === "happy" ? Math.abs(Math.sin(t * 6)) * 0.14 : 0;
  ctx.translate(0, -hop);
  if (view === "side") {
    const eat = pose === "eat";
    if (eat) { ell(0.56, -0.12, 0.03, 0.025); fill("#3a3a3a"); }
    ctx.beginPath(); ctx.moveTo(-0.3, -0.05 + hop * 0.4); ctx.lineTo(-0.12, -0.03 + hop * 0.2); line(lineC, 0.09); ctx.beginPath(); ctx.moveTo(-0.3, -0.05 + hop * 0.4); ctx.lineTo(-0.12, -0.03 + hop * 0.2); line(skin, 0.055);
    ell(0, -0.22, 0.33, 0.2, -0.25); fill(skin); line(lineC);
    ell(0.08, -0.14, 0.22, 0.1, -0.2); fill(belly);
    ell(-0.17, -0.15, 0.17, 0.12, -0.5); fill(dark); line(lineC);
    ell(0.17, -0.04, 0.08, 0.035); fill(skin); line(lineC);
    ell(0.18, -0.42, 0.09, 0.09); fill(skin); line(lineC);
    if (eat) { kit.shut(0.2, -0.43, 0.05, true); ctx.beginPath(); ctx.moveTo(0.33, -0.24); ctx.lineTo(0.54, -0.13); line("#ee7a8e", 0.04); } else kit.eye(0.2, -0.43, 0.058, "#f2c230");
    ctx.beginPath(); ctx.moveTo(0.12, -0.24); ctx.quadraticCurveTo(0.26, -0.18, 0.34, -0.28); line(lineC, LW * 0.8);
    return;
  }
  const back = view === "back", sleep = pose === "sleep";
  for (const sd of [-1, 1]) { ell(sd * 0.27, -0.12, 0.13, 0.13); fill(dark); line(lineC); ell(sd * 0.32, -0.02, 0.1, 0.03); fill(skin); line(lineC); }
  ell(0, -0.2, 0.31, 0.2); fill(skin); line(lineC);
  if (!back) { ell(0, -0.13, 0.22, 0.12); fill(belly); }
  for (const sd of [-1, 1]) { ell(sd * 0.15, -0.39, 0.095, 0.095); fill(skin); line(lineC); }
  if (back) { for (const [x, y] of [[-0.1, -0.22], [0.08, -0.26], [0.02, -0.14]]) { ell(x, y, 0.04, 0.03); fill(dark); } return; }
  for (const sd of [-1, 1]) { if (sleep) kit.shut(sd * 0.15, -0.4, 0.05, false); else if (pose === "happy") kit.shut(sd * 0.15, -0.4, 0.05, true); else kit.eye(sd * 0.15, -0.4, 0.06, "#f2c230"); }
  ctx.beginPath(); ctx.moveTo(-0.2, -0.25); ctx.quadraticCurveTo(0, -0.15, 0.2, -0.25); line(lineC, LW * 0.9);
  for (const sd of [-1, 1]) { ell(sd * 0.22, -0.21, 0.035, 0.02); fill("rgba(240,110,130,0.45)"); ell(sd * 0.1, -0.02, 0.07, 0.03); fill(skin); line(lineC); }
  if (sleep) kit.zzz(0.15, -0.5, 0.18, t);
  if (pose === "happy") { const f = (t * 0.8) % 1; ctx.globalAlpha = 1 - f; kit.heart(0.3, -0.55 - f * 0.3, 0.07); ctx.globalAlpha = 1; }
}
function mkFrogPortrait(ctx, kit, C, bigEye, blush, shadeIn, mood) {
  const { fill, line, ell } = kit, TAU = Math.PI * 2, skin = C.c1, belly = C.c2, lineC = mkPpMix(skin, "#0a1a08", 0.55), dark = mkPpMix(skin, "#0a2a10", 0.3);
  for (const sd of [-1, 1]) { ell(sd * 0.95, 1.6, 0.45, 0.5); fill(dark); line(lineC); }
  const bp = () => { ctx.beginPath(); ctx.ellipse(0, 1.45, 0.95, 0.8, 0, 0, TAU); };
  bp(); fill(skin); ell(0, 1.55, 0.65, 0.65); fill(belly); bp(); line(lineC);
  for (const sd of [-1, 1]) { ell(sd * 0.55, -0.62, 0.36, 0.36); fill(skin); line(lineC); }
  const hp = () => { ctx.beginPath(); ctx.ellipse(0, 0.1, 1.12, 0.76, 0, 0, TAU); };
  hp(); fill(skin); shadeIn(hp, mkAlpha(dark, 0.55), -0.15, 0, 1.1, 0.72);
  ctx.save(); hp(); ctx.clip(); ell(0, 0.78, 0.95, 0.42); fill(belly); ctx.restore(); hp(); line(lineC);
  for (const sd of [-1, 1]) { ell(sd * 0.55, -0.6, 0.3, 0.3); fill(skin); bigEye(sd * 0.55, -0.62, 0.23, 0.23, "#f2c230"); }
  blush(0.25, 0.8);
  for (const sd of [-1, 1]) { ell(sd * 0.08, 0.02, 0.025, 0.02); fill(lineC); }
  if (mood === "happy" || mood === "love" || mood === "hungry") { const mp = () => { ctx.beginPath(); ctx.moveTo(-0.62, 0.25); ctx.quadraticCurveTo(0, 0.42, 0.62, 0.25); ctx.quadraticCurveTo(0.4, 0.74, 0, 0.74); ctx.quadraticCurveTo(-0.4, 0.74, -0.62, 0.25); ctx.closePath(); }; mp(); fill("#7a2a32"); ctx.save(); mp(); ctx.clip(); ell(0, 0.75, 0.3, 0.18); fill("#ee7a8e"); ctx.restore(); mp(); line(lineC); }
  else { ctx.beginPath(); ctx.moveTo(-0.68, 0.26); ctx.quadraticCurveTo(0, 0.6, 0.68, 0.26); line(lineC, 0.045); }
}

// The hedgehog: a round ball of spikes with a pointy, friendly face.
function mkPetHog(ctx, kit, C, view, pose, t, walking, LW) {
  const { fill, line, ell } = kit;
  const TAU = Math.PI * 2;
  const ph = walking ? t * Math.PI * 2 : 0;
  const bob = walking ? Math.abs(Math.sin(ph * 2)) * 0.02 : pose === "happy" ? Math.abs(Math.sin(t * 7)) * 0.06 : 0;
  const curled = pose === "sleep";
  ctx.translate(0, -bob);
  const spikes = (cx, cy, rx, ry, a0, a1, n, len) => { // a crown of little spikes along an oval
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0) * (i / n), am = a0 + (a1 - a0) * ((i + 0.5) / n);
      const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      if (i < n) ctx.lineTo(cx + Math.cos(am) * (rx + len), cy + Math.sin(am) * (ry + len));
    }
  };
  const spikeCol = C.c1, spikeDark = mkPpMix(C.c1, "#100806", 0.45), face = C.c2;
  if (curled) {
    spikes(0, -0.22, 0.3, 0.2, 0, TAU, 22, 0.08); ctx.closePath(); fill(spikeCol); line(spikeDark);
    ell(0, -0.22, 0.26, 0.17); fill(mkPpHex(spikeCol, 0.12));
    ctx.strokeStyle = spikeDark; ctx.lineWidth = LW * 0.8;
    for (let i = 0; i < 9; i++) { const a = i * 0.7; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 0.1, -0.22 + Math.sin(a) * 0.07); ctx.lineTo(Math.cos(a) * 0.2, -0.22 + Math.sin(a) * 0.13); ctx.stroke(); }
    ell(-0.2, -0.14, 0.08, 0.06); fill(face); line(spikeDark); ell(-0.27, -0.13, 0.025, 0.02); fill("#1c120e");
    kit.zzz(0.15, -0.45, 0.18, t);
    return;
  }
  if (view === "side") {
    const eat = pose === "eat";
    if (eat) { ell(0.42, -0.03, 0.07, 0.05); fill("#c0392b"); line("#5a1010"); ell(0.47, -0.06, 0.03, 0.03); fill("#e74c3c"); }
    for (const [lx, off] of [[0.12, 0], [-0.12, Math.PI]]) { const a = walking ? Math.sin(ph + off) * 0.04 : 0; ell(lx + a, -0.03, 0.05, 0.035); fill(mkPpMix(face, "#3a2a20", 0.3)); line(spikeDark); }
    // face cone
    const fx = eat ? 0.32 : 0.3, fy = eat ? -0.1 : -0.16;
    ctx.beginPath(); ctx.moveTo(0.05, -0.32); ctx.quadraticCurveTo(fx + 0.12, fy - 0.08, fx + 0.14, fy + 0.02); ctx.quadraticCurveTo(fx + 0.05, fy + 0.13, 0.05, -0.04); ctx.closePath(); fill(face); line(spikeDark);
    ell(fx + 0.15, fy + 0.01, 0.035, 0.03); fill("#1c120e");
    spikes(0, -0.18, 0.28, 0.17, Math.PI * 0.55, Math.PI * 2.1, 18, 0.08); ctx.lineTo(0.0, -0.04); ctx.closePath();
    fill(spikeCol); line(spikeDark);
    ctx.save(); ctx.clip(); ctx.strokeStyle = mkAlpha(spikeDark, 0.7); ctx.lineWidth = LW * 0.8;
    for (let i = 0; i < 12; i++) { const a = Math.PI * (0.7 + i * 0.11); ctx.beginPath(); ctx.moveTo(Math.cos(a) * 0.12, -0.18 + Math.sin(a) * 0.08); ctx.lineTo(Math.cos(a) * 0.28, -0.18 + Math.sin(a) * 0.17); ctx.stroke(); }
    ctx.restore();
    ell(0.08, -0.31, 0.035, 0.03); fill(mkPpMix(face, "#3a2a20", 0.3));
    if (eat) kit.shut(fx + 0.02, fy - 0.03, 0.035, true); else kit.eye(fx + 0.03, fy - 0.04, 0.035, C.eye);
    return;
  }
  const back = view === "back";
  for (const sd of [-1, 1]) { ell(sd * 0.1, -0.03, 0.05, 0.035); fill(mkPpMix(face, "#3a2a20", 0.3)); line(spikeDark); }
  spikes(0, -0.2, 0.28, 0.18, Math.PI * (back ? 0 : 0.95), Math.PI * (back ? 2 : 2.05), back ? 24 : 16, 0.08);
  ctx.closePath(); fill(spikeCol); line(spikeDark);
  ctx.save(); ctx.clip(); ctx.strokeStyle = mkAlpha(spikeDark, 0.7); ctx.lineWidth = LW * 0.8;
  for (let i = 0; i < 14; i++) { const a = Math.PI * (1.0 + i * 0.075); ctx.beginPath(); ctx.moveTo(Math.cos(a) * 0.12, -0.2 + Math.sin(a) * 0.07); ctx.lineTo(Math.cos(a) * 0.27, -0.2 + Math.sin(a) * 0.17); ctx.stroke(); }
  ctx.restore();
  if (back) return;
  // the face, looking at us
  ctx.beginPath(); ctx.moveTo(-0.2, -0.2); ctx.quadraticCurveTo(-0.18, -0.05, 0, -0.02); ctx.quadraticCurveTo(0.18, -0.05, 0.2, -0.2); ctx.quadraticCurveTo(0, -0.3, -0.2, -0.2); fill(face); line(spikeDark);
  for (const sd of [-1, 1]) { ell(sd * 0.14, -0.28, 0.04, 0.035); fill(mkPpMix(face, "#3a2a20", 0.3)); line(spikeDark); }
  if (pose === "happy") { kit.shut(-0.08, -0.15, 0.035, true); kit.shut(0.08, -0.15, 0.035, true); }
  else { kit.eye(-0.08, -0.15, 0.035, C.eye); kit.eye(0.08, -0.15, 0.035, C.eye); }
  ell(0, -0.06, 0.035, 0.028); fill("#1c120e");
  ell(-0.13, -0.09, 0.03, 0.018); fill("rgba(240,110,130,0.4)"); ell(0.13, -0.09, 0.03, 0.018); fill("rgba(240,110,130,0.4)");
  if (pose === "happy") { const f = (t * 0.8) % 1; ctx.globalAlpha = 1 - f; kit.heart(0.25, -0.45 - f * 0.3, 0.06); ctx.globalAlpha = 1; }
}

// The parrot: c1 = its feathers, c2 = its wings' and tail's color.
function mkPetBird(ctx, kit, C, view, pose, t, walking, LW) {
  const { fill, line, ell, stick } = kit;
  const TAU = Math.PI * 2;
  const ph = walking ? t * Math.PI * 2 : 0;
  const hop = walking ? Math.max(0, Math.sin(ph * 2)) * 0.06 : pose === "happy" ? Math.abs(Math.sin(t * 6)) * 0.06 : 0;
  const body = C.c1, wing = C.c2, dark = mkPpMix(C.c1, "#0a1008", 0.35), lineC = mkPpMix(C.c1, "#0a0806", 0.62);
  const beak = C.c1 === "#8d99ae" ? "#2a2a2a" : "#f2d16b", beakLine = "#6a5010";
  ctx.translate(0, -hop);
  if (walking) ctx.rotate(Math.sin(ph * 2) * 0.08);
  const feet = (xs) => { for (const x of xs) { ctx.beginPath(); ctx.moveTo(x, -0.1 + hop); ctx.lineTo(x, -0.01 + hop); ctx.moveTo(x - 0.04, -0.01 + hop); ctx.lineTo(x + 0.04, -0.01 + hop); line("#7a6a6a", 0.03); } };
  if (pose === "sleep") {
    feet([-0.05, 0.05]);
    stick([[-0.05, -0.18], [-0.12, -0.05], [-0.18, 0.02]], 0.08, wing, lineC);
    ell(0, -0.26, 0.17, 0.17); fill(body); line(lineC);
    ell(0.06, -0.24, 0.1, 0.13, -0.3); fill(wing); line(lineC);
    ell(-0.05, -0.4, 0.1, 0.09); fill(body); line(lineC);
    kit.shut(-0.08, -0.41, 0.025, false);
    kit.zzz(0.1, -0.55, 0.16, t);
    return;
  }
  if (view === "side") {
    const eat = pose === "eat";
    if (eat) for (let i = 0; i < 5; i++) { ell(0.18 + i * 0.03, -0.01, 0.015, 0.01); fill("#d9b45a"); }
    feet([-0.03, 0.04]);
    stick([[-0.08, -0.18], [-0.2, -0.06], [-0.3, 0.0]], 0.08, wing, lineC);         // the tail
    const lean = eat ? 0.6 : 0;
    ctx.save(); ctx.translate(0, -0.12); ctx.rotate(lean); ctx.translate(0, 0.12);
    ell(0, -0.28, 0.13, 0.2, 0.25); fill(body); line(lineC);
    ell(0.02, -0.22, 0.05, 0.1, 0.25); fill(mkPpHex(body, 0.25));
    const flap = pose === "happy" ? Math.sin(t * 20) * 0.5 : 0;
    ctx.save(); ctx.translate(-0.04, -0.32); ctx.rotate(-0.25 - flap); ell(-0.02, 0.08, 0.08, 0.16); fill(wing); line(lineC);
    ctx.strokeStyle = mkAlpha(mkPpMix(wing, "#000000", 0.4), 0.7); ctx.lineWidth = LW * 0.7; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-0.07 + i * 0.03, 0.1); ctx.lineTo(-0.05 + i * 0.03, 0.22); ctx.stroke(); }
    ctx.restore();
    ell(0.06, -0.5, 0.12, 0.11); fill(body); line(lineC);
    // the hooked beak
    ctx.beginPath(); ctx.moveTo(0.14, -0.55); ctx.quadraticCurveTo(0.27, -0.55, 0.24, -0.43); ctx.quadraticCurveTo(0.2, -0.47, 0.15, -0.45); ctx.closePath(); fill(beak); line(beakLine, LW * 0.8);
    ell(0.08, -0.52, 0.045, 0.045); fill("#ffffff"); line(mkAlpha(lineC, 0.4), LW * 0.5);
    if (eat) kit.shut(0.08, -0.53, 0.025, true); else kit.eye(0.085, -0.53, 0.025, C.eye);
    ctx.restore();
    return;
  }
  const back = view === "back";
  feet([-0.05, 0.05]);
  if (back) { stick([[0, -0.2], [0, -0.05], [0, 0.02]], 0.1, wing, lineC); }
  const flap = pose === "happy" ? Math.sin(t * 20) * 0.6 + 0.4 : 0;
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 0.1, -0.36); ctx.rotate(sd * (0.25 + flap)); ell(sd * 0.02, 0.1, 0.07, 0.15); fill(wing); line(lineC); ctx.restore(); }
  ell(0, -0.28, 0.14, 0.2); fill(body); line(lineC);
  if (!back) { ell(0, -0.23, 0.08, 0.12); fill(mkPpHex(body, 0.25)); }
  ell(0, -0.52, 0.13, 0.12); fill(body); line(lineC);
  if (back) { ell(0, -0.52, 0.07, 0.06); fill(dark); return; }
  for (const sd of [-1, 1]) { ell(sd * 0.07, -0.54, 0.045, 0.045); fill("#ffffff"); line(mkAlpha(lineC, 0.4), LW * 0.5); if (pose === "happy") kit.shut(sd * 0.07, -0.55, 0.025, true); else kit.eye(sd * 0.07, -0.55, 0.025, C.eye); }
  ctx.beginPath(); ctx.moveTo(-0.045, -0.5); ctx.quadraticCurveTo(0, -0.53, 0.045, -0.5); ctx.quadraticCurveTo(0.03, -0.4, 0, -0.38); ctx.quadraticCurveTo(-0.03, -0.4, -0.045, -0.5); fill(beak); line(beakLine, LW * 0.8);
  if (pose === "happy") { const f = (t * 0.8) % 1; ctx.globalAlpha = 1 - f; kit.heart(0.2, -0.75 - f * 0.3, 0.06); ctx.globalAlpha = 1; }
}

// The tortoise: c1 = the shell, c2 = the skin.
function mkPetTurtle(ctx, kit, C, view, pose, t, walking, LW) {
  const { fill, line, ell } = kit;
  const TAU = Math.PI * 2;
  const ph = walking ? t * Math.PI * 2 : 0;
  const shell = C.c1, shellD = mkPpMix(shell, "#100806", 0.35), shellL = mkPpHex(shell, 0.25), skin = C.c2, skinD = mkPpMix(skin, "#100806", 0.4);
  const hide = pose === "sleep";
  const legsAt = (pts) => { for (const [x, y, far] of pts) { ell(x, y, 0.065, 0.05); fill(far ? mkPpMix(skin, skinD, 0.4) : skin); line(skinD); } };
  const plates = (cx, cy, rx, ry) => { // the shell's pattern
    ctx.strokeStyle = shellD; ctx.lineWidth = LW * 0.9;
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(cx + i * rx * 0.5, cy - ry); ctx.lineTo(cx + i * rx * 0.45, cy + ry * 0.2); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(cx - rx, cy - ry * 0.25); ctx.quadraticCurveTo(cx, cy - ry * 0.45, cx + rx, cy - ry * 0.25); ctx.stroke();
    ctx.fillStyle = mkAlpha(shellL, 0.6);
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.ellipse(cx + i * rx * 0.48, cy - ry * 0.55, rx * 0.16, ry * 0.18, 0, 0, TAU); ctx.fill(); }
  };
  if (view === "side" || view === "curl") {
    const eat = pose === "eat";
    if (eat) { ctx.beginPath(); ctx.ellipse(0.5, -0.04, 0.1, 0.05, -0.2, 0, TAU); fill("#7bc950"); line("#3a6a1a"); }
    const s1 = walking ? Math.sin(ph) * 0.05 : 0;
    legsAt([[0.18 + s1, -0.04, true], [-0.2 - s1, -0.04, true]]);
    // head and neck
    if (!hide) {
      const hx = eat ? 0.42 : 0.4, hy = eat ? -0.1 : -0.2 + (walking ? Math.sin(ph * 2) * 0.01 : 0);
      ctx.beginPath(); ctx.moveTo(0.2, -0.15); ctx.quadraticCurveTo(hx - 0.05, hy + 0.02, hx, hy); ctx.lineWidth = 0.1 + LW * 2; ctx.strokeStyle = skinD; ctx.stroke(); ctx.lineWidth = 0.1; ctx.strokeStyle = skin; ctx.stroke();
      ell(hx + 0.02, hy - 0.01, 0.085, 0.07); fill(skin); line(skinD);
      if (eat) kit.shut(hx + 0.04, hy - 0.03, 0.022, true); else kit.eye(hx + 0.04, hy - 0.03, 0.024, "#2a1a12");
      ctx.beginPath(); ctx.arc(hx + 0.07, hy + 0.01, 0.03, 0.1, 1.4); line(skinD, LW * 0.8);
    }
    ctx.beginPath(); ctx.moveTo(-0.34, -0.08); ctx.lineTo(-0.42, -0.05); ctx.lineTo(-0.33, -0.04); fill(skin);
    const sp = () => { ctx.beginPath(); ctx.moveTo(-0.36, -0.07); ctx.bezierCurveTo(-0.36, -0.4, 0.34, -0.4, 0.34, -0.07); ctx.closePath(); };
    sp(); fill(shell); ctx.save(); sp(); ctx.clip(); plates(0, -0.1, 0.34, 0.27); ctx.restore(); sp(); line(shellD);
    ctx.beginPath(); ctx.moveTo(-0.38, -0.07); ctx.lineTo(0.36, -0.07); line(shellD, 0.04); ctx.beginPath(); ctx.moveTo(-0.37, -0.07); ctx.lineTo(0.35, -0.07); line(shellL, 0.02);
    legsAt([[0.13 - s1, -0.03, false], [-0.16 + s1, -0.03, false]]);
    if (hide) kit.zzz(0.2, -0.45, 0.18, t);
    return;
  }
  const back = view === "back";
  const bob = pose === "happy" ? Math.abs(Math.sin(t * 5)) * 0.04 : 0;
  const s1 = walking ? Math.sin(ph) * 0.03 : 0;
  legsAt([[-0.24, -0.04 - Math.max(0, s1), false], [0.24, -0.04 - Math.max(0, -s1), false]]);
  if (back) { ctx.beginPath(); ctx.moveTo(-0.03, -0.06); ctx.lineTo(0, 0.0); ctx.lineTo(0.03, -0.06); fill(skin); }
  const sp = () => { ctx.beginPath(); ctx.moveTo(-0.34, -0.08); ctx.bezierCurveTo(-0.36, -0.42, 0.36, -0.42, 0.34, -0.08); ctx.quadraticCurveTo(0, -0.02, -0.34, -0.08); ctx.closePath(); };
  sp(); fill(shell); ctx.save(); sp(); ctx.clip(); plates(0, -0.12, 0.3, 0.26); ctx.restore(); sp(); line(shellD);
  if (back) return;
  const hy = -0.12 - bob;
  ctx.beginPath(); ctx.moveTo(-0.06, -0.06); ctx.lineTo(-0.05, hy); ctx.lineTo(0.05, hy); ctx.lineTo(0.06, -0.06); fill(skin);
  ell(0, hy - 0.02, 0.1, 0.085); fill(skin); line(skinD);
  if (pose === "happy") { kit.shut(-0.045, hy - 0.04, 0.024, true); kit.shut(0.045, hy - 0.04, 0.024, true); }
  else { kit.eye(-0.045, hy - 0.04, 0.025, "#2a1a12"); kit.eye(0.045, hy - 0.04, 0.025, "#2a1a12"); }
  ctx.beginPath(); ctx.arc(0, hy + 0.0, 0.04, 0.2 * Math.PI, 0.8 * Math.PI); line(skinD, LW * 0.8);
  legsAt([[-0.16, -0.02, false], [0.16, -0.02, false]]);
  if (pose === "happy") { const f = (t * 0.8) % 1; ctx.globalAlpha = 1 - f; kit.heart(0.22, -0.45 - f * 0.3, 0.06); ctx.globalAlpha = 1; }
}

// ---------- The big view of a pet ----------
// (cx, cy) = the middle of its face, s = the head size. mood: calm | happy | hungry | sleepy | love.
function mkDrawPetPortrait(ctx, cx, cy, s, pet, mood = "calm", blink = false) {
  pet = pet || { kind: "cat" };
  const C = mkPetColors(pet);
  const kind = C.kind;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const LW = 0.035, TAU = Math.PI * 2;
  const kit = mkPetKit(ctx, LW);
  const { fill, line, ell } = kit;
  const r = C.r();
  const shadeIn = (path, col, lx, ly, rx, ry) => {
    ctx.save(); path(); ctx.clip(); ctx.beginPath(); ctx.rect(-6, -6, 12, 12); ctx.moveTo(lx + rx, ly); ctx.ellipse(lx, ly, rx, ry, 0, 0, TAU);
    ctx.fillStyle = col; ctx.fill("evenodd"); ctx.restore();
  };
  const eyesShut = blink || mood === "happy";
  const sleepy = mood === "sleepy";
  // big portrait eyes: shiny, with mood
  const bigEye = (x, y, rx, ry, col, slit) => {
    if (blink || mood === "happy") { ctx.beginPath(); if (mood === "happy" && !blink) ctx.arc(x, y + ry * 0.4, rx, Math.PI * 1.15, Math.PI * 1.85); else ctx.arc(x, y - ry * 0.3, rx, Math.PI * 0.15, Math.PI * 0.85); line("#1c120e", 0.06); return; }
    const ep = () => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); };
    ep(); fill("#1c120e");
    if (col !== "#2a1a12") {
      ell(x, y + ry * 0.05, rx * 0.86, ry * 0.88); const g = ctx.createRadialGradient(x, y + ry * 0.4, 0, x, y, ry); g.addColorStop(0, mkPpHex(col, 0.45)); g.addColorStop(1, mkPpMix(col, "#000000", 0.3)); ctx.fillStyle = g; ctx.fill();
      if (mood === "love") kit.heart(x, y + ry * 0.05, rx * 0.5, "#ff4d6d");
      else { ell(x, y + ry * 0.05, rx * (slit && mood === "calm" ? 0.22 : mood === "hungry" ? 0.62 : 0.5), ry * 0.78); fill("#120a06"); }
    } else if (mood === "love") kit.heart(x, y + ry * 0.05, rx * 0.55, "#ff4d6d");
    ell(x - rx * 0.32, y - ry * 0.38, rx * 0.32, ry * 0.3); fill("#ffffff");
    ell(x + rx * 0.35, y + ry * 0.38, rx * 0.14, ry * 0.13); fill("rgba(255,255,255,0.85)");
    if (mood === "hungry") { ell(x + rx * 0.3, y - ry * 0.45, rx * 0.15, ry * 0.14); fill("#ffffff"); }
    if (sleepy) { ctx.save(); ep(); ctx.clip(); ctx.fillStyle = C.base; ctx.fillRect(x - rx * 1.2, y - ry * 1.2, rx * 2.4, ry * 1.15); ctx.restore(); ctx.beginPath(); ctx.moveTo(x - rx, y - ry * 0.05); ctx.lineTo(x + rx, y - ry * 0.05); line("#1c120e", 0.05); }
    ep(); line("#1c120e", 0.03);
  };
  const blush = (y, dx = 0.58) => { for (const sd of [-1, 1]) { const g = ctx.createRadialGradient(sd * dx, y, 0, sd * dx, y, 0.2); g.addColorStop(0, `rgba(245,110,130,${mood === "love" ? 0.6 : 0.4})`); g.addColorStop(1, "rgba(245,110,130,0)"); ctx.fillStyle = g; ctx.fillRect(sd * dx - 0.2, y - 0.2, 0.4, 0.4); } };
  const mouthFurry = (y, wide) => {
    ctx.beginPath(); ctx.moveTo(0, y - 0.08); ctx.lineTo(0, y);
    if (mood === "happy" || mood === "love" || mood === "hungry") {
      line(C.line);
      const mp = () => { ctx.beginPath(); ctx.moveTo(-0.2 * wide, y); ctx.quadraticCurveTo(0, y + 0.02, 0.2 * wide, y); ctx.quadraticCurveTo(0.15 * wide, y + 0.3, 0, y + 0.3); ctx.quadraticCurveTo(-0.15 * wide, y + 0.3, -0.2 * wide, y); ctx.closePath(); };
      mp(); fill("#7a2a32"); ctx.save(); mp(); ctx.clip(); ell(0, y + 0.3, 0.14 * wide, 0.12); fill("#ee7a8e"); ctx.restore(); mp(); line(C.line);
      if (mood === "hungry") { ctx.beginPath(); ctx.ellipse(0.12 * wide, y + 0.26, 0.07, 0.11, -0.3, 0, TAU); fill("#ee7a8e"); line("#a84050", 0.02); ell(-0.16 * wide, y + 0.38, 0.03, 0.05); fill("#cfeeff"); line("#5aa0d0", 0.015); }
    } else if (sleepy) { line(C.line); ell(0, y + 0.08, 0.06, 0.08); fill("#7a2a32"); line(C.line); }
    else { ctx.moveTo(-0.17, y + 0.06); ctx.quadraticCurveTo(-0.08, y + 0.1, 0, y); ctx.quadraticCurveTo(0.08, y + 0.1, 0.17, y + 0.06); line(C.line); }
  };
  const extras = () => {
    if (mood === "love") { for (let i = 0; i < 3; i++) kit.heart(-0.9 + i * 0.85 + (i === 1 ? 0.1 : 0), -1.25 - (i % 2) * 0.2, 0.12, "#ff4d6d"); }
    if (sleepy) kit.zzz(0.85, -0.85, 0.35, 0.4);
    if (mood === "hungry") { // a little thought: food
      ell(1.05, -1.05, 0.28, 0.22); fill("#ffffff"); line("#9a8a7a", 0.025); ell(0.78, -0.75, 0.06, 0.05); fill("#ffffff"); line("#9a8a7a", 0.02);
      const fish = kind === "cat" || kind === "frog", bone = kind === "dog" || kind === "fox";
      if (fish) { ell(1.03, -1.05, 0.13, 0.07); fill("#7aa6c2"); ctx.beginPath(); ctx.moveTo(1.15, -1.05); ctx.lineTo(1.25, -1.12); ctx.lineTo(1.25, -0.98); ctx.closePath(); fill("#7aa6c2"); }
      else if (bone) { ctx.beginPath(); ctx.moveTo(0.92, -1.05); ctx.lineTo(1.18, -1.05); line("#f4ecd8", 0.07); for (const x of [0.92, 1.18]) for (const dy of [-0.035, 0.035]) { ell(x, -1.05 + dy, 0.035, 0.035); fill("#f4ecd8"); } }
      else { ell(1.05, -1.05, 0.1, 0.1); fill(kind === "parrot" ? "#e8b04b" : "#7bc950"); line("#3a5a1a", 0.02); }
    }
  };

  if (kind === "hedgehog") {
    const spikeCol = C.c1, spikeDark = mkPpMix(C.c1, "#100806", 0.45);
    ctx.beginPath(); const n = 26;
    for (let i = 0; i <= n; i++) { const a = Math.PI * (0.85 + (1.3 * i) / n), am = Math.PI * (0.85 + (1.3 * (i + 0.5)) / n); const x = Math.cos(a) * 1.05, y = 0.1 + Math.sin(a) * 1.0; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); if (i < n) ctx.lineTo(Math.cos(am) * 1.42, 0.1 + Math.sin(am) * 1.35); }
    ctx.lineTo(1.2, 1.6); ctx.lineTo(-1.2, 1.6); ctx.closePath(); fill(spikeCol); line(spikeDark);
    ctx.save(); ctx.clip(); ctx.strokeStyle = mkAlpha(spikeDark, 0.6); ctx.lineWidth = 0.03;
    for (let i = 0; i < 40; i++) { const a = Math.PI * (0.85 + r() * 1.3), d = 0.9 + r() * 0.4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * d, 0.1 + Math.sin(a) * d); ctx.lineTo(Math.cos(a) * (d + 0.18), 0.1 + Math.sin(a) * (d + 0.18)); ctx.stroke(); }
    ctx.restore();
    for (const sd of [-1, 1]) { ell(sd * 0.62, -0.62, 0.15, 0.13); fill(mkPpMix(C.c2, "#3a2a20", 0.25)); line(spikeDark); }
    const fp = () => { ctx.beginPath(); ctx.moveTo(-0.85, -0.2); ctx.bezierCurveTo(-0.85, -0.75, 0.85, -0.75, 0.85, -0.2); ctx.bezierCurveTo(0.8, 0.5, 0.3, 0.75, 0, 0.78); ctx.bezierCurveTo(-0.3, 0.75, -0.8, 0.5, -0.85, -0.2); ctx.closePath(); };
    fp(); fill(C.c2); shadeIn(fp, mkAlpha(mkPpMix(C.c2, "#3a2a20", 0.4), 0.5), -0.1, -0.1, 0.8, 0.85); fp(); line(spikeDark);
    bigEye(-0.34, -0.05, 0.14, 0.16, "#2a1a12"); bigEye(0.34, -0.05, 0.14, 0.16, "#2a1a12");
    blush(0.25, 0.5);
    ell(0, 0.45, 0.13, 0.1); fill("#1c120e"); ell(-0.04, 0.42, 0.04, 0.03); fill("rgba(255,255,255,0.6)");
    if (mood === "happy" || mood === "love" || mood === "hungry") { ctx.beginPath(); ctx.arc(0, 0.55, 0.1, 0.15 * Math.PI, 0.85 * Math.PI); line("#1c120e", 0.035); }
    extras(); ctx.restore(); return;
  }

  if (kind === "parrot") {
    const body = C.c1, wing = C.c2, lineC = mkPpMix(body, "#0a0806", 0.62), beak = body === "#8d99ae" ? "#3a3a3a" : "#f2d16b";
    // body and wings
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 0.85, 1.3, 0.35, 0.8, sd * 0.25, 0, TAU); fill(wing); line(lineC); }
    const bp = () => { ctx.beginPath(); ctx.ellipse(0, 1.35, 0.95, 0.85, 0, 0, TAU); };
    bp(); fill(body); shadeIn(bp, mkAlpha(mkPpMix(body, "#000000", 0.3), 0.6), -0.2, 1.1, 0.9, 0.8); bp(); line(lineC);
    // feathers on the head
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.ellipse(i * 0.15, -0.95, 0.1, 0.25, i * 0.35, 0, TAU); fill(i === 0 ? wing : body); line(lineC); }
    const hp = () => { ctx.beginPath(); ctx.ellipse(0, 0, 0.92, 0.88, 0, 0, TAU); };
    hp(); fill(body); shadeIn(hp, mkAlpha(mkPpMix(body, "#000000", 0.3), 0.55), -0.15, -0.15, 0.88, 0.85);
    ctx.save(); hp(); ctx.clip(); ctx.fillStyle = mkAlpha(mkPpHex(body, 0.4), 0.6); for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-0.6 + (i % 3) * 0.6, 0.4 + Math.floor(i / 3) * 0.2, 0.2, 0, Math.PI); ctx.fill(); } ctx.restore();
    hp(); line(lineC);
    for (const sd of [-1, 1]) { ell(sd * 0.42, -0.12, 0.27, 0.27); fill("#fbf8f2"); line(mkAlpha(lineC, 0.4), 0.02); bigEye(sd * 0.42, -0.12, 0.15, 0.16, "#f2c230", false); }
    blush(0.22, 0.62);
    // the big hooked beak
    ctx.beginPath(); ctx.moveTo(-0.24, 0.12); ctx.bezierCurveTo(-0.2, -0.05, 0.2, -0.05, 0.24, 0.12); ctx.bezierCurveTo(0.24, 0.45, 0.08, 0.68, 0, 0.72); ctx.bezierCurveTo(-0.08, 0.6, -0.24, 0.45, -0.24, 0.12); ctx.closePath();
    fill(beak); line(mkPpMix(beak, "#000000", 0.55));
    ctx.beginPath(); ctx.moveTo(-0.15, 0.4); ctx.quadraticCurveTo(0, 0.48, 0.15, 0.4); line(mkPpMix(beak, "#000000", 0.45), 0.025);
    ell(-0.08, 0.1, 0.06, 0.04); fill("rgba(255,255,255,0.5)");
    extras(); ctx.restore(); return;
  }

  if (kind === "tortoise") {
    const shell = C.c1, shellD = mkPpMix(shell, "#100806", 0.35), skin = C.c2, skinD = mkPpMix(skin, "#100806", 0.45);
    const sp = () => { ctx.beginPath(); ctx.moveTo(-1.6, 1.8); ctx.bezierCurveTo(-1.6, 0.4, 1.6, 0.4, 1.6, 1.8); ctx.closePath(); };
    sp(); fill(shell); ctx.save(); sp(); ctx.clip(); ctx.strokeStyle = shellD; ctx.lineWidth = 0.05;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 0.6, 0.8); ctx.lineTo(i * 0.7, 1.9); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-1.6, 1.3); ctx.quadraticCurveTo(0, 1.1, 1.6, 1.3); ctx.stroke(); ctx.restore(); sp(); line(shellD);
    // the neck with wrinkles
    ctx.beginPath(); ctx.moveTo(-0.45, 1.2); ctx.lineTo(-0.4, 0.4); ctx.lineTo(0.4, 0.4); ctx.lineTo(0.45, 1.2); ctx.closePath(); fill(skin); line(skinD);
    ctx.strokeStyle = mkAlpha(skinD, 0.6); ctx.lineWidth = 0.03; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-0.3, 0.7 + i * 0.15); ctx.quadraticCurveTo(0, 0.76 + i * 0.15, 0.3, 0.7 + i * 0.15); ctx.stroke(); }
    const hp = () => { ctx.beginPath(); ctx.ellipse(0, 0, 0.85, 0.72, 0, 0, TAU); };
    hp(); fill(skin); shadeIn(hp, mkAlpha(skinD, 0.35), -0.1, -0.1, 0.8, 0.7); hp(); line(skinD);
    ctx.fillStyle = mkAlpha(skinD, 0.25); for (let i = 0; i < 7; i++) { ell(-0.5 + r(), -0.55 + r() * 0.3, 0.07, 0.05); ctx.fill(); }
    bigEye(-0.36, -0.08, 0.13, 0.15, "#2a1a12"); bigEye(0.36, -0.08, 0.13, 0.15, "#2a1a12");
    blush(0.2, 0.55);
    ell(-0.08, 0.12, 0.025, 0.02); fill(skinD); ell(0.08, 0.12, 0.025, 0.02); fill(skinD);
    if (mood === "happy" || mood === "love" || mood === "hungry") { ctx.beginPath(); ctx.moveTo(-0.32, 0.3); ctx.quadraticCurveTo(0, 0.55, 0.32, 0.3); ctx.quadraticCurveTo(0, 0.42, -0.32, 0.3); fill("#7a2a32"); line(skinD, 0.03); }
    else { ctx.beginPath(); ctx.moveTo(-0.3, 0.32); ctx.quadraticCurveTo(0, 0.42, 0.3, 0.32); line(skinD, 0.035); }
    if (mood === "hungry") { ctx.beginPath(); ctx.ellipse(0.4, 0.5, 0.22, 0.12, -0.4, 0, TAU); fill("#7bc950"); line("#3a6a1a", 0.025); }
    extras(); ctx.restore(); return;
  }

  if (kind === "duck" || kind === "chicken" || kind === "frog") {
    if (kind === "frog") mkFrogPortrait(ctx, kit, C, bigEye, blush, shadeIn, mood); else mkFowlPortrait(ctx, kit, C, bigEye, blush, shadeIn, mood);
    extras(); ctx.restore(); return;
  }

  // ---- the furry ones: cat, dog, rabbit, hyrax, fox, squirrel, hamster, goat, lamb ----
  const P = MK_PET_PLAN[kind];
  const curls = (cx, cy, rx, ry, rr, n) => {
    for (let i = 0; i < n; i++) { const a = (i / n) * TAU; ell(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, rr, rr); fill(C.base); line(C.line); }
    ell(cx, cy, rx + rr * 0.35, ry + rr * 0.35); fill(C.base);
    for (let i = 0; i < n / 2; i++) { const a = i * 2.4, d = 0.7 * Math.sqrt((i + 0.5) / (n / 2)); ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, rr * 0.5, a, a + 3.6); line(mkAlpha(C.dark, 0.9), 0.03); }
  };
  if (P.tail === "curl") { ctx.beginPath(); ctx.moveTo(0.5, 2); ctx.bezierCurveTo(1.9, 1.9, 1.9, -0.7, 1.15, -0.75); ctx.lineWidth = 0.78; ctx.strokeStyle = C.line; ctx.stroke(); ctx.lineWidth = 0.7; ctx.strokeStyle = C.base; ctx.stroke(); ctx.lineWidth = 0.25; ctx.strokeStyle = C.light; ctx.stroke(); }
  // body and front paws
  const bp = () => { ctx.beginPath(); ctx.ellipse(0, 1.45, kind === "dog" ? 1.0 : 0.9, 0.9, 0, 0, TAU); };
  bp(); fill(C.base);
  ctx.save(); bp(); ctx.clip(); if (C.pat !== "solid") mkPetPattern(ctx, C, "body", 0, 1.4, 0.9, 0.6); ell(0, 1.5, 0.45, 0.7); fill(C.belly); ctx.restore();
  shadeIn(bp, mkAlpha(C.dark, 0.5), -0.15, 1.3, 0.85, 0.85); bp(); line(C.line);
  if (P.wool) curls(0, 1.45, 0.82, 0.72, 0.24, 15);
  for (const sd of [-1, 1]) { const pp = () => { ctx.beginPath(); ctx.ellipse(sd * 0.38, 2.0, 0.24, 0.18, 0, 0, TAU); }; pp(); fill(P.hoof ? "#3a2a22" : C.pat === "tuxedo" ? C.c2 : C.base); pp(); line(C.line); for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(sd * 0.38 + i * 0.08, 2.08); ctx.lineTo(sd * 0.38 + i * 0.08, 2.15); line(C.line, 0.025); } }
  // ears behind the head
  const ear = (sd, inner) => {
    ctx.beginPath();
    if (P.ear === "point") { if (inner) { ctx.moveTo(sd * 0.72, -0.5); ctx.lineTo(sd * 0.72, -1.12); ctx.lineTo(sd * 0.3, -0.72); } else { ctx.moveTo(sd * 0.95, -0.3); ctx.lineTo(sd * 0.82, -1.35); ctx.lineTo(sd * 0.15, -0.8); } ctx.closePath(); }
    else if (P.ear === "long") { const droop = sleepy ? 0.8 : 0; ctx.ellipse(sd * (0.4 + droop * 0.4), -1.3 + droop * 0.6, inner ? 0.12 : 0.24, inner ? 0.52 : 0.72, sd * (0.15 + droop), 0, TAU); }
    else if (P.ear === "round") { const k = kind === "hamster" ? 1.5 : 1; ctx.ellipse(sd * 0.72, -0.68, (inner ? 0.1 : 0.2) * k, (inner ? 0.08 : 0.17) * k, 0, 0, TAU); }
    else if (P.ear === "side") ctx.ellipse(sd * 1.12, -0.18, inner ? 0.26 : 0.42, inner ? 0.09 : 0.19, sd * (sleepy ? 0.8 : mood === "happy" || mood === "love" ? 0.05 : 0.35), 0, TAU);
    else { const perk = mood === "happy" || mood === "love" ? -0.25 : 0; ctx.ellipse(sd * 0.95, 0.12 + perk, 0.3, 0.6, sd * -0.3, 0, TAU); }
  };
  for (const sd of [-1, 1]) {
    if (P.ear === "flop") continue;
    ear(sd, false); fill(C.pat === "calico" && sd < 0 ? C.c1 : C.pat === "calico" ? C.c2 : C.head); line(C.line);
    ear(sd, true); fill(C.inEar);
  }
  const hp = () => { ctx.beginPath(); if (kind === "hyrax") ctx.ellipse(0, 0, 0.92, 0.85, 0, 0, TAU); else { ctx.moveTo(0, -0.86); ctx.bezierCurveTo(0.7, -0.86, 1.0, -0.45, 1.0, 0.0); ctx.bezierCurveTo(1.0, 0.55, 0.6, 0.85, 0, 0.85); ctx.bezierCurveTo(-0.6, 0.85, -1.0, 0.55, -1.0, 0.0); ctx.bezierCurveTo(-1.0, -0.45, -0.7, -0.86, 0, -0.86); ctx.closePath(); } };
  if (kind === "goat") { ctx.beginPath(); ctx.moveTo(-0.2, 0.72); ctx.quadraticCurveTo(0, 1.6, 0.2, 0.72); ctx.closePath(); fill(C.belly); line(C.line); }
  hp(); fill(C.head);
  ctx.save(); hp(); ctx.clip();
  if (C.pat === "tabby" || C.pat === "stripes") { ctx.strokeStyle = mkAlpha(C.c2, 0.85); ctx.lineWidth = 0.09; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 0.2, -0.9); ctx.lineTo(i * 0.14, -0.5); ctx.stroke(); } for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(sd * 1.05, -0.05 + i * 0.2); ctx.lineTo(sd * 0.78, 0.0 + i * 0.18); ctx.stroke(); } }
  else if (C.pat === "calico") { ell(-0.6, -0.55, 0.5, 0.42, 0.3); fill(C.c1); ell(0.62, -0.5, 0.42, 0.38, -0.3); fill(C.c2); }
  else if (C.pat === "spots") { ell(0.45, -0.3, 0.38, 0.34, 0.3); fill(C.c2); }
  else if (C.pat === "tuxedo") { ctx.beginPath(); ctx.moveTo(0, -0.2); ctx.quadraticCurveTo(0.3, 0.1, 0.55, 0.85); ctx.lineTo(-0.55, 0.85); ctx.quadraticCurveTo(-0.3, 0.1, 0, -0.2); fill(C.c2); }
  ctx.restore();
  shadeIn(hp, mkAlpha(kind === "lamb" ? mkPpMix(C.head, "#1a0c08", 0.3) : C.dark, 0.45), -0.15, -0.15, 0.95, 0.9);
  if (kind === "hyrax" || kind === "rabbit" || P.cheeks) { for (const sd of [-1, 1]) { ell(sd * 0.55, 0.38, 0.35, 0.28); fill(mkAlpha(C.belly, 0.9)); } }
  hp(); line(C.line);
  if (P.wool) curls(0, -0.72, 0.46, 0.16, 0.2, 10);
  if (P.horns) for (const sd of [-1, 1]) kit.stick([[sd * 0.3, -0.76], [sd * 0.4, -1.3], [sd * 0.72, -1.45]], 0.17, "#c9b48e", "#6a5636");
  if (P.ear === "flop") for (const sd of [-1, 1]) { ear(sd, false); fill(C.pat === "spots" ? C.c2 : C.dark); ear(sd, false); line(C.line); }
  // muzzle
  const mzY = kind === "dog" ? 0.38 : 0.36;
  for (const sd of [-1, 1]) { ell(sd * (kind === "dog" ? 0.2 : 0.17), mzY, kind === "dog" ? 0.3 : 0.22, kind === "dog" ? 0.24 : 0.18); fill(C.belly); }
  if (kind === "dog") { ell(0, mzY + 0.1, 0.3, 0.22); fill(C.belly); }
  // eyes
  const eyCol = C.eye, er = kind === "dog" ? 0.17 : kind === "hyrax" ? 0.14 : 0.19;
  for (const sd of [-1, 1]) bigEye(sd * 0.4, -0.08, er, er * 1.12, eyCol, kind === "cat");
  if (kind === "dog" && !eyesShut) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 0.28, -0.38 + (mood === "hungry" ? -0.05 : 0)); ctx.quadraticCurveTo(sd * 0.4, -0.45, sd * 0.52, -0.38 + (mood === "hungry" ? 0.05 : 0)); line(C.dark, 0.05); }
  blush(0.25);
  // nose
  const nw = kind === "dog" ? 0.15 : kind === "hyrax" ? 0.09 : 0.08, ny = kind === "dog" ? 0.24 : 0.26;
  ctx.beginPath(); ctx.moveTo(-nw, ny); ctx.quadraticCurveTo(0, ny - nw * 0.5, nw, ny); ctx.quadraticCurveTo(nw * 0.5, ny + nw, 0, ny + nw * 1.05); ctx.quadraticCurveTo(-nw * 0.5, ny + nw, -nw, ny); ctx.closePath();
  fill(C.nose); line(mkPpMix(C.nose, "#000000", 0.45), 0.025);
  ell(-nw * 0.35, ny + nw * 0.1, nw * 0.3, nw * 0.2); fill("rgba(255,255,255,0.55)");
  mouthFurry(ny + nw * 1.05 + 0.08, kind === "dog" ? 1.2 : 0.85);
  if (P.teeth) { ctx.fillStyle = "#ffffff"; mkRoundRect(ctx, -0.09, ny + nw + 0.12, 0.18, 0.14, 0.03); ctx.fill(); line(C.line, 0.02); ctx.beginPath(); ctx.moveTo(0, ny + nw + 0.12); ctx.lineTo(0, ny + nw + 0.26); line(C.line, 0.015); }
  if (P.whisk) { // whiskers
    ctx.strokeStyle = mkAlpha(C.base === "#f6f2ea" || C.base === "#fbf6ee" ? "#8a7a6a" : "#ffffff", 0.85); ctx.lineWidth = 0.02;
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(sd * 0.35, 0.38 + i * 0.07); ctx.quadraticCurveTo(sd * 0.8, 0.3 + i * 0.1, sd * 1.25, 0.28 + i * 0.16); ctx.stroke(); }
  }
  extras();
  ctx.restore();
}
