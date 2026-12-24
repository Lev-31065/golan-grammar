// market-gather.js — MARKET TRADERS: gathering made CLEAR (2026-12-24e). Written by Claude.
// Daniel 2026-12-24: "picking fruit from fruit trees is not clear at all how to do it", "The lumberjack should be more
// obvious … it should be obvious which trees I can cut and how to do it."
//
// • A SIGN over every gathering spot near me (drawn on top, MK_OVER_EXTRAS): 🧺 on a fruit tree with ripe fruit, 🪓 on a
//   tree you can chop (faded with a 🔒 while you have no axe), 🪵 on branches, 🪣 on mud, 🧂 on salt. A spot that was
//   just used shows a little clock filling up until it's back. The signs bob gently so they catch the eye.
// • A BIGGER TAP: tapping anywhere on a tree's leaves (not only its trunk's square) walks you to it and starts.
// • The FIRST TIME you come near a fruit tree / a tree to chop / Gidi without an axe, a hint says what to do
//   (s.tips: once each).
// • Over Gidi's wood yard, while you have no axe: a big orange "Axe 🪓" sign.
// The forest itself (one long main path, side paths with trees to chop) is mkmHills in market-map.js.

const MK_GATHER_SIGN = { range: 12, tipRange: 3.5 }; // (squares: signs are shown this close; the first-time hint this close)
const MK_GATHER_ICON = { branch: "🪵", mud: "🪣", salt: "🧂" };
const MK_AXE_SIGN = { he: "גַּרְזֶן 🪓", es: "Hacha 🪓", en: "Axe 🪓", de: "Axt 🪓" };

function mkGatherInfo(p) {
  const g = MK_GATHER[p.res];
  if (!g) return null;
  const tall = MK_TALL_RES.includes(p.res);
  const icon = g.fruit ? "🧺" : g.tool === "axe" ? "🪓" : MK_GATHER_ICON[p.res] || "✨";
  const locked = Boolean(g.tool) && !mkHasTool(g.tool);
  return { g, tall, icon, locked };
}

// ---------- The signs ----------

function mkDrawGatherSign(ctx, cx, cy, icon, opts = {}) {
  const t = MK.tile, r = t * 0.3;
  ctx.save();
  ctx.globalAlpha = opts.faded ? 0.8 : 1;
  // a little stem down to the tree, a round white badge with the icon
  ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = Math.max(1.5, t * 0.035);
  ctx.beginPath(); ctx.moveTo(cx, cy + r); ctx.lineTo(cx, cy + r + t * 0.18); ctx.stroke();
  ctx.shadowColor = "rgba(0,0,0,0.3)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
  ctx.fillStyle = opts.color || "#ffffff";
  mkEllipse(ctx, cx, cy, r, r); ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.lineWidth = Math.max(2, t * 0.045); ctx.strokeStyle = opts.ring || "#2f7d4f";
  ctx.stroke();
  ctx.font = `${Math.round(t * 0.34)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(icon, cx, cy + 1);
  if (opts.lock) { ctx.font = `${Math.round(t * 0.2)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`; ctx.fillText("🔒", cx + r * 0.8, cy + r * 0.75); }
  ctx.restore();
}
// A small clock: how far the spot has grown back (0…1).
function mkDrawGrowClock(ctx, cx, cy, grow) {
  const t = MK.tile, r = t * 0.17;
  ctx.save();
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = "rgba(255,255,255,0.85)"; mkEllipse(ctx, cx, cy, r + 2, r + 2); ctx.fill();
  ctx.fillStyle = "#8fbf6a";
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * grow); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#5a7a44"; ctx.lineWidth = 1.5; mkEllipse(ctx, cx, cy, r, r); ctx.stroke();
  ctx.restore();
}

MK_OVER_EXTRAS.push((ctx) => {
  const z = mk.zone;
  if (!z || mk.scene || (typeof mkInHouse === "function" && mkInHouse())) return;
  const t = MK.tile, mx = mk.me.x / t, my = mk.me.y / t;
  for (const p of z.points) {
    if (p.kind !== "gather") continue;
    if (Math.hypot(p.x + 0.5 - mx, p.y + 0.5 - my) > MK_GATHER_SIGN.range) continue;
    const info = mkGatherInfo(p);
    if (!info) continue;
    const state = mkGatherState(p);
    const cx = (p.x + 0.5) * t, top = (p.y + 0.85) * t - (info.tall ? 3.05 : 1.15) * t;
    if (!state.ready) { mkDrawGrowClock(ctx, cx, top + t * 0.15, state.grow); continue; }
    const bob = Math.sin(mk.time * 3 + p.x * 0.7 + p.y) * t * 0.06;
    mkDrawGatherSign(ctx, cx, top + bob, info.icon, { faded: info.locked, lock: info.locked, ring: info.g.fruit ? "#e08a1e" : "#2f7d4f" });
  }
  // Gidi's wood yard: a big sign while I have no axe
  if (z.id === "hills" && !mkHasTool("axe")) {
    const p = z.points.find((q) => q.kind === "trader" && q.id === "lumberjack");
    if (p && p.label) {
      const text = MK_AXE_SIGN[mkLang()] || MK_AXE_SIGN.en;
      const x = p.label[0] * t, y = (p.label[1] - 0.75) * t + Math.sin(mk.time * 2.5) * t * 0.06;
      ctx.save();
      ctx.font = `800 ${Math.round(t * 0.32)}px Rubik, "Segoe UI Emoji", sans-serif`;
      const w = ctx.measureText(text).width + t * 0.5, h = t * 0.52;
      ctx.shadowColor = "rgba(0,0,0,0.3)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
      ctx.fillStyle = "#e8731e";
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2) : ctx.rect(x - w / 2, y - h / 2, w, h); ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(text, x, y + 1);
      ctx.restore();
    }
  }
});

// ---------- A bigger tap ----------
// (mkTapCraft in market-craft.js checks only the trunk's column; this first checks the leaves round the tree too)
function mkGatherHit(wx, wy) {
  const z = mk.zone, t = MK.tile;
  let best = null, bestD = Infinity;
  for (const p of z.points) {
    if (p.kind !== "gather" || !MK_GATHER[p.res]) continue;
    const tall = MK_TALL_RES.includes(p.res);
    const cx = (p.x + 0.5) * t, cy = (p.y + 0.85) * t - (tall ? 1.5 : 0.35) * t;
    const d = Math.hypot(wx - cx, (wy - cy) * (tall ? 0.8 : 1)) / t;
    const reach = tall ? 1.15 : 0.8;
    if (d < reach && d < bestD) { best = p; bestD = d; }
  }
  return best;
}
if (typeof mkTapCraft === "function") {
  const mkTapCraftBeforeGather = mkTapCraft;
  mkTapCraft = function (wx, wy, tx, ty) {
    if (mkTapCraftBeforeGather(wx, wy, tx, ty)) return true;
    const p = mkGatherHit(wx, wy);
    if (!p) return false;
    const stand = p.stand || [p.x, p.y + 1];
    mkWalkTo(stand[0], stand[1], () => mkGather(p));
    return true;
  };
}

// ---------- The first time: what to do ----------

function mkGatherTips() {
  const z = mk.zone;
  if (!z || mk.scene || mk.busy) return;
  const s = mkSave();
  if (!s.tips || typeof s.tips !== "object") s.tips = {};
  const tips = s.tips, t = MK.tile, mx = mk.me.x / t, my = mk.me.y / t;
  const near = (p, r) => Math.hypot(p.x + 0.5 - mx, p.y + 0.5 - my) <= r;
  const tell = (key, en, he) => { tips[key] = 1; mkStore(); mkHint(en, he); };
  if (z.id === "hills" && !tips.lumber && !mkHasTool("axe")) {
    const gidi = z.points.find((q) => q.kind === "trader" && q.id === "lumberjack");
    if (gidi && near(gidi, 7)) { tell("lumber", "🪓 This is Gidi's wood yard. Buy an axe here, then chop the trees with the 🪓 sign along the forest paths!", "🪓 זֶה מַחְסַן הָעֵצִים שֶׁל גִּידִי. קוֹנִים כָּאן גַּרְזֶן, וְאָז כּוֹרְתִים אֶת הָעֵצִים עִם הַשֶּׁלֶט 🪓 לְאֹרֶךְ שְׁבִילֵי הַיַּעַר!"); return; }
  }
  for (const p of z.points) {
    if (p.kind !== "gather" || !near(p, MK_GATHER_SIGN.tipRange)) continue;
    const info = mkGatherInfo(p);
    if (!info || !mkGatherState(p).ready) continue;
    if (info.g.fruit && !tips.fruit) {
      tell("fruit", "🧺 A fruit tree with ripe fruit! Tap the tree: you walk to it, answer a question, and the fruit goes in your bag. Then it grows back.", "🧺 עֵץ פְּרִי עִם פְּרִי בָּשֵׁל! לוֹחֲצִים עַל הָעֵץ: הוֹלְכִים אֵלָיו, עוֹנִים עַל שְׁאֵלָה, וְהַפְּרִי נִכְנָס לַתִּיק. אַחַר כָּךְ הוּא גָּדֵל שׁוּב.");
      return;
    }
    if (info.g.tool === "axe" && !tips[info.locked ? "axeNo" : "axe"]) {
      if (info.locked) tell("axeNo", "🪓 Trees with the 🪓 sign can be chopped for wood. First buy an axe from Gidi the lumberjack (by the bus stop in the Jerusalem Forest).", "🪓 אֶת הָעֵצִים עִם הַשֶּׁלֶט 🪓 אֶפְשָׁר לִכְרֹת בִּשְׁבִיל עֵצִים. קֹדֶם קוֹנִים גַּרְזֶן מִגִּידִי הַחוֹטֵב (לְיַד הַתַּחֲנָה בְּיַעַר יְרוּשָׁלַיִם).");
      else tell("axe", "🪓 You have an axe: tap a tree with the 🪓 sign to chop it (2 questions). Sell the logs to the carpenter!", "🪓 יֵשׁ לָכֶם גַּרְזֶן: לוֹחֲצִים עַל עֵץ עִם הַשֶּׁלֶט 🪓 כְּדֵי לִכְרֹת אוֹתוֹ (2 שְׁאֵלוֹת). אֶת הַבּוּלִים מוֹכְרִים לַנַּגָּר!");
      return;
    }
  }
}
if (typeof mkTick === "function") {
  const mkTickBeforeGather = mkTick;
  mkTick = function (dt) {
    mkTickBeforeGather(dt);
    mk.gatherTipT = (mk.gatherTipT || 0) + dt;
    if (mk.gatherTipT > 0.6) { mk.gatherTipT = 0; try { mkGatherTips(); } catch (error) { reportProblem(error, "market gather tips"); } }
  };
}
