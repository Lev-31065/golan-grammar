// market-salon.js — MARKET TRADERS: the barber and the clothes shop as REAL SHOPS (2026-12-24e). Written by Claude.
// Daniel 2026-12-24: "The barber shop needs to be a real shop."
//
// • On the map (Jerusalem: two slots in the alleys below the shuk, market-map.js MKM_ALLEYS; service points with
//   front: true, market-needs.js mkPlaceServices): a shop front drawn in code: a stone house, a big shop window
//   (the barber: a mirror and a red barber's chair; clothes: shirts on stands), a striped awning, the shop's sign in
//   the language you learn, the spinning barber's pole, and the shopkeeper standing in the open door.
// • The barber is a face-to-face scene now, like a trader's stall (mk.scene.kind = "salon"): the barber greets you,
//   the haircuts are cards with YOUR face, tapping one shows it on you in the big mirror, you ask for it in the
//   language you learn, the barber says the price, ✅ deal pays (mkPayService), and the mirror shows the new you.
//   (The old panel is kept as mkOpenBarberPanel.) The clothes shop still opens its panel (a wide one with colors).

const MK_SALON_PEOPLE = {
  barber: {
    il: { name: ["מֹשֶׁה", "Moshe"], stall: ["הַמִּסְפָּרָה שֶׁל מֹשֶׁה", "Moshe's Barbershop"], look: { g: "m", age: "adult", skin: "s3", hair: "short", hairColor: "black", beard: "mustache", hat: "none", glasses: false, shirt: "#ffffff", apron: "#2f5fb5", extra: "none" } },
    mx: { name: ["Don Chuy", "Don Chuy"], stall: ["Peluquería Don Chuy", "Don Chuy's Barbershop"], look: { g: "m", age: "old", skin: "s4", hair: "short", hairColor: "gray", beard: "mustache", hat: "none", glasses: true, shirt: "#ffffff", apron: "#c8303a", extra: "none" } },
    us: { name: ["Tony", "טוֹנִי"], stall: ["Tony's Barbershop", "הַמִּסְפָּרָה שֶׁל טוֹנִי"], look: { g: "m", age: "adult", skin: "s2", hair: "short", hairColor: "brown", beard: "short", hat: "none", glasses: false, shirt: "#ffffff", apron: "#2b2b2b", extra: "none" } },
    de: { name: ["Jens", "יֶנְס"], stall: ["Friseur Jens", "הַמִּסְפָּרָה שֶׁל יֶנְס"], look: { g: "m", age: "adult", skin: "s1", hair: "short", hairColor: "blond", beard: "stubble", hat: "none", glasses: false, shirt: "#2b2b2b", apron: "#5a5a64", extra: "none" } },
  },
  clothes: {
    il: { name: ["רִבְקָה", "Rivka"], stall: ["הַבְּגָדִים שֶׁל רִבְקָה", "Rivka's Clothes"], look: { g: "f", age: "adult", skin: "s2", hair: "bun", hairColor: "brown", beard: "none", hat: "none", glasses: true, shirt: "#2f6f9a", apron: null, extra: "necklace" } },
    mx: { name: ["Lupita", "Lupita"], stall: ["Ropa Lupita", "Lupita's Clothes"], look: { g: "f", age: "adult", skin: "s4", hair: "braids", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#e63946", apron: null, extra: "necklace" } },
    us: { name: ["Megan", "מֵגָן"], stall: ["Megan's Clothes", "הַבְּגָדִים שֶׁל מֵגָן"], look: { g: "f", age: "adult", skin: "s1", hair: "ponytail", hairColor: "red", beard: "none", hat: "none", glasses: false, shirt: "#2a9d8f", apron: null, extra: "none" } },
    de: { name: ["Anke", "אַנְקֶה"], stall: ["Mode Anke", "הַבְּגָדִים שֶׁל אַנְקֶה"], look: { g: "f", age: "adult", skin: "s1", hair: "short", hairColor: "blond", beard: "none", hat: "none", glasses: true, shirt: "#8338ec", apron: null, extra: "none" } },
  },
};
function mkSalonPerson(svc) {
  const P = MK_SALON_PEOPLE[svc] || MK_SALON_PEOPLE.barber;
  const p = P[mk.country] || P.il;
  return { id: `salon-${svc}`, svc, awning: svc === "barber" ? ["#d0342c", "#ffffff"] : ["#2f6f9a", "#ffffff"], lines: {}, ...p };
}

// The haircuts' names in Spanish and German (MK_HAIR_STYLES has English and Hebrew).
const MK_HAIR_WORDS = {
  ponytail: { es: "una coleta", de: "einen Pferdeschwanz" }, long: { es: "largo", de: "lang" }, wavy: { es: "ondulado", de: "gewellt" },
  curly: { es: "rizado", de: "lockig" }, bun: { es: "un chongo", de: "einen Dutt" }, braids: { es: "trenzas", de: "Zöpfe" },
  short: { es: "corto", de: "kurz" }, buzz: { es: "rapado", de: "ganz kurz" }, bald: { es: "pelón", de: "eine Glatze" },
};
function mkHairWord(id) {
  const g = mkMe().g === "f" ? "f" : "m";
  const row = MK_HAIR_STYLES[g].find((x) => x[0] === id) || MK_HAIR_STYLES.m.find((x) => x[0] === id) || [id, id, id];
  const L = mkLang();
  if (L === "he") return { t: row[2], n: row[1].toLowerCase() };
  if (L === "en") return { t: row[1].toLowerCase(), n: row[2] };
  return { t: (MK_HAIR_WORDS[id] || {})[L] || row[1], n: L === "es" ? row[1].toLowerCase() : row[2] };
}
// [learned language, translation, learned language said by / to a girl]
const MK_SALON_SAY = {
  ask: { he: ["אֲנִי רוֹצֶה {style}, בְּבַקָּשָׁה.", "I'd like {style}, please.", "אֲנִי רוֹצָה {style}, בְּבַקָּשָׁה."], es: ["Quiero {style}, por favor.", "I'd like {style}, please."], en: ["I'd like {style}, please.", "אני רוצה {style}, בבקשה."], de: ["Ich möchte {style}, bitte.", "אני רוצה {style}, בבקשה."] },
  price: { he: ["בְּשִׂמְחָה! זֶה עוֹלֶה {price}.", "Sure! That costs {price}."], es: ["¡Claro! Son {price}.", "Sure! That's {price}."], en: ["Sure! That's {price}.", "בשמחה! זה עולה {price}."], de: ["Gern! Das macht {price}.", "בשמחה! זה עולה {price}."] },
  snip: { he: ["רֶגַע אֶחָד… קְצָת פֹּה, קְצָת שָׁם…", "One moment… a bit here, a bit there…"], es: ["Un momento… un poco aquí, un poco allá…", "One moment… a bit here, a bit there…"], en: ["One moment… a bit here, a bit there…", "רגע אחד… קצת פה, קצת שם…"], de: ["Einen Moment… ein bisschen hier, ein bisschen da…", "רגע אחד… קצת פה, קצת שם…"] },
  poor: { he: ["אוֹי, חָסֵר כֶּסֶף? אֵין בְּעָיָה, תַּחְזֹר אַחַר כָּךְ.", "Oh, not enough money? No problem, come back later.", "אוֹי, חָסֵר כֶּסֶף? אֵין בְּעָיָה, תַּחְזְרִי אַחַר כָּךְ."], es: ["Ay, ¿no te alcanza? No pasa nada, vuelve luego.", "Oh, not enough? No problem, come back later."], en: ["Oh, not enough money? No problem, come back later.", "אוי, חסר כסף? אין בעיה, תחזרו אחר כך."], de: ["Oh, reicht das Geld nicht? Kein Problem, komm später wieder.", "אוי, חסר כסף? אין בעיה, תחזרו אחר כך."] },
};
function mkSalonLine(key, v = {}) {
  const L = mkTalkPick("salon", key, MK_SALON_SAY[key][mkLang()] || MK_SALON_SAY[key].en);
  const fem = typeof myGender !== "undefined" && myGender === "f";
  let t = fem && L[2] ? L[2] : L[0], n = L[1];
  if (v.style) { t = t.split("{style}").join(v.style.t); n = n.split("{style}").join(v.style.n); }
  if (v.price !== undefined) { t = t.split("{price}").join(mkWords(v.price, mk.country)); n = n.split("{price}").join(mkDigits(v.price)); }
  return { t, n };
}

// ---------- 💈 The barber's scene ----------

function mkOpenSalonBarber() {
  const person = mkSalonPerson("barber");
  const b = mkBody(), me = mkMe();
  const price = mkLocal(40);
  mk.scene = { kind: "salon", svc: "barber", person, mood: "happy", enterAt: performance.now(), talkUntil: 0, step: "pick", pick: null, price };
  const sc = mk.scene;
  mkOpenSceneShell(person.stall[0], person.stall[1]);
  mkSay(mkShopLine("barber"), "happy");
  // the haircuts: cards with my own face
  const box = document.getElementById("mk-goods");
  box.replaceChildren();
  const current = b.hair !== "messy" && !mkHairGrown() ? b.hair : null;
  for (const [id, en, he] of MK_HAIR_STYLES[me.g === "f" ? "f" : "m"]) {
    const card = mkNode("button", "mk-good mk-hair-card"); card.type = "button"; card.dataset.id = id;
    const c = mkNode("canvas", "mk-pic"); c.width = c.height = 128;
    try { const ctx = c.getContext("2d"); mkDrawPortrait(ctx, 64, 58, 30, { ...mkMyLook(), hair: id, messy: false }, "happy"); } catch (error) { reportProblem(error, "market salon card"); }
    card.append(c);
    const w = mkHairWord(id);
    card.append(mkTwo(mkNode("span", "mk-good-name"), { t: mkLang() === "he" ? he : w.t, n: mkLang() === "he" ? en : w.n }));
    if (id === current) card.append(mkNode("span", "mk-tag", "✓"));
    card.addEventListener("click", () => mkSalonPick(id));
    box.append(card);
  }
  const grown = current ? Math.max(1, MK.hairDays - (mkDay() - b.hairDay)) : 0;
  if (grown) mkHintIn(`💈 Yours looks good for ${grown} more days. A new one: ${mkDigits(price)}`, `💈 הַתִּסְפֹּרֶת טוֹבָה לְעוֹד ${grown} יָמִים. חֲדָשָׁה: ${mkDigits(price)}`);
  else mkHintIn(`💈 Tap a haircut to try it on (${mkDigits(price)}).`, `💈 לוֹחֲצִים עַל תִּסְפֹּרֶת וּמְנַסִּים אוֹתָהּ (${mkDigits(price)}).`);
  mkActions([{ english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) }]);
  void sc;
}
function mkSalonPick(id) {
  const sc = mk.scene;
  if (!sc || sc.kind !== "salon" || sc.step === "cutting") return;
  sc.pick = id; sc.step = "ask";
  for (const c of document.querySelectorAll("#mk-goods .mk-good")) c.classList.toggle("on", c.dataset.id === id);
  playSound("click", 0.4);
  const style = mkHairWord(id);
  const ask = mkSalonLine("ask", { style });
  mkActions([
    { line: ask, cls: "mk-good-act", go: () => {
      mkActions([]);
      mkISay(ask);
      mkLater(1.1, () => {
        if (mk.scene !== sc) return;
        mkSay(mkSalonLine("price", { price: sc.price }), "happy");
        const deal = mkPhrase("deal");
        mkActions([
          { line: deal, cls: "mk-good-act", go: () => mkSalonCut(sc, id, deal) },
          { line: mkPhrase("noThanks"), cls: "mk-quiet", go: () => { mkISay(mkPhrase("noThanks")); sc.step = "pick"; mkActions([{ english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) }]); } },
        ]);
      });
    } },
    { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) },
  ]);
  mkHintIn("👀 That's you in the mirror. Like it? Ask for it!", "👀 זֶה אַתֶּם בַּמַּרְאָה. אוֹהֲבִים? מְבַקְּשִׁים!");
}
function mkSalonCut(sc, id, deal) {
  if (mk.scene !== sc || sc.step === "cutting" || sc.step === "done") return;
  mkActions([]);
  mkISay(deal);
  if (mkSave().money < sc.price) {
    mkLater(1, () => { if (mk.scene === sc) { mkSay(mkSalonLine("poor"), "calm"); sc.step = "pick"; mkActions([{ english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) }]); } });
    mkHintIn(`Not enough money: it costs ${mkDigits(sc.price)}.`, `אֵין מַסְפִּיק כֶּסֶף: זֶה עוֹלֶה ${mkDigits(sc.price)}.`);
    return;
  }
  sc.step = "cutting";
  mkLater(1, () => {
    if (mk.scene !== sc) return;
    mkSay(mkSalonLine("snip"), "think");
    playSound("click", 0.5); mkLater(0.4, () => playSound("click", 0.5)); mkLater(0.8, () => playSound("click", 0.5));
    mkLater(2.2, () => {
      if (mk.scene !== sc) return;
      if (!mkPayService(sc.price, "haircut")) { sc.step = "pick"; return; }
      const b = mkBody();
      b.hair = id; b.hairDay = mkDay();
      mkStore();
      sc.step = "done"; sc.doneAt = performance.now();
      playSound("win");
      mkFloat(`✂️ −${mkDigits(sc.price)}`);
      mkSay(mkShopLine("thanks"), "laugh");
      mkShowMeButton();
      for (const c of document.querySelectorAll("#mk-goods .mk-good")) { const tag = c.querySelector(".mk-tag"); if (tag) tag.remove(); if (c.dataset.id === id) c.append(mkNode("span", "mk-tag", "✓")); }
      mkHintIn("✂️ A new haircut! Look in the mirror.", "✂️ תִּסְפֹּרֶת חֲדָשָׁה! מִסְתַּכְּלִים בַּמַּרְאָה.");
      mkActions([{ english: "👋 Thanks, bye!", hebrew: "👋 תּוֹדָה, לְהִתְרָאוֹת!", cls: "mk-quiet", go: () => mkCloseScene(true) }]);
    });
  });
}
if (typeof mkOpenBarber === "function") {
  var mkOpenBarberPanel = mkOpenBarber; // (the old panel, kept)
  mkOpenBarber = mkOpenSalonBarber;
}

// The scene's picture: the barbershop inside, the mirror with me in it, the barber.
function mkDrawSalonScene(ctx, W, H, now) {
  const sc = mk.scene;
  // the wall (mint tiles) and the floor (black and white)
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, "#d8efe6"); wall.addColorStop(1, "#a9d3c4");
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 1;
  const tile = Math.max(16, W / 22);
  for (let x = 0; x < W; x += tile) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H * 0.8); ctx.stroke(); }
  for (let y = 0; y < H * 0.8; y += tile) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const fy = H * 0.8, sq = Math.max(14, W / 18);
  for (let y = fy, j = 0; y < H; y += sq, j++) for (let x = 0, i = 0; x < W; x += sq, i++) { ctx.fillStyle = (i + j) % 2 ? "#2b2b2b" : "#f4f1ea"; ctx.fillRect(x, y, sq, sq); }
  // a shelf with bottles (right)
  ctx.fillStyle = "#8a5a32"; ctx.fillRect(W * 0.72, H * 0.2, W * 0.25, H * 0.025);
  ["#3a86ff", "#e63946", "#2a9d8f", "#f4a261", "#8338ec"].forEach((c, i) => { const bx = W * 0.74 + i * W * 0.045; ctx.fillStyle = c; ctx.fillRect(bx, H * 0.2 - H * 0.07, W * 0.025, H * 0.07); ctx.fillStyle = "#fff"; ctx.fillRect(bx + W * 0.006, H * 0.2 - H * 0.09, W * 0.013, H * 0.02); });
  // the barber's pole (right edge), its stripes turning
  const px = W * 0.93, py = H * 0.3, pw = W * 0.035, ph = H * 0.34;
  ctx.save(); ctx.beginPath(); ctx.rect(px - pw / 2, py, pw, ph); ctx.clip();
  ctx.fillStyle = "#fff"; ctx.fillRect(px - pw / 2, py, pw, ph);
  const off = (now / 40) % (pw * 2);
  for (let k = -6; k < 20; k++) { ctx.fillStyle = k % 2 ? "#d0342c" : "#2f5fb5"; ctx.beginPath(); const y0 = py + k * pw - off; ctx.moveTo(px - pw / 2, y0); ctx.lineTo(px + pw / 2, y0 - pw * 0.8); ctx.lineTo(px + pw / 2, y0 - pw * 0.8 + pw * 0.5); ctx.lineTo(px - pw / 2, y0 + pw * 0.5); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = "#c8c8c8"; ctx.fillRect(px - pw * 0.7, py - H * 0.02, pw * 1.4, H * 0.02); ctx.fillRect(px - pw * 0.7, py + ph, pw * 1.4, H * 0.02);
  // the big mirror (left) with me in it: the haircut I picked (or the new one)
  const mx = W * 0.05, my = H * 0.17, mw = W * 0.3, mh = H * 0.6; // (below the speech bubble)
  ctx.fillStyle = "#c9b27a"; mkRoundRect(ctx, mx - 6, my - 6, mw + 12, mh + 12, 18); ctx.fill();
  const glass = ctx.createLinearGradient(mx, my, mx + mw, my + mh);
  glass.addColorStop(0, "#e9f6fb"); glass.addColorStop(1, "#b8d8e6");
  ctx.fillStyle = glass; mkRoundRect(ctx, mx, my, mw, mh, 14); ctx.fill();
  ctx.save(); mkRoundRect(ctx, mx, my, mw, mh, 14); ctx.clip();
  const s = Math.min(W * 0.17, H * 0.2);
  const look = { ...mkMyLook(), ...(sc.pick && sc.step !== "done" ? { hair: sc.pick, messy: false } : {}) };
  const sparkle = sc.step === "done" ? Math.max(0, 1 - (now - (sc.doneAt || 0)) / 1500) : 0;
  try { mkDrawPortrait(ctx, mx + mw / 2, my + mh * 0.48, s * 0.85, look, sc.step === "done" ? "happy" : "calm", 0, (Math.floor(now / 110) % 50) === 0); } catch {}
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.moveTo(mx + mw * 0.15, my); ctx.lineTo(mx + mw * 0.35, my); ctx.lineTo(mx, my + mh * 0.4); ctx.lineTo(mx, my + mh * 0.2); ctx.fill();
  ctx.restore();
  if (sparkle > 0) { ctx.font = `${Math.round(s * 0.5)}px "Segoe UI Emoji", sans-serif`; ctx.globalAlpha = sparkle; ctx.textAlign = "center"; ctx.fillText("✨", mx + mw * 0.8, my + mh * 0.2); ctx.fillText("✨", mx + mw * 0.2, my + mh * 0.75); ctx.globalAlpha = 1; }
  // the barber
  const enter = sc.enterAt ? Math.min(1, (now - sc.enterAt) / 450) : 1;
  const x = W * 0.6 + (1 - enter) * W * 0.5;
  const talk = now < (sc.talkUntil || 0) ? (Math.sin(now / 70) * 0.5 + 0.5) : 0;
  const snip = sc.step === "cutting" ? Math.sin(now / 90) * s * 0.03 : 0;
  try { mkDrawPortrait(ctx, x + snip, H * 0.47 + Math.sin(now / 700) * s * 0.02, s, sc.person.look, sc.mood || "happy", talk, (Math.floor(now / 100) % 45) === 0); } catch {}
  if (sc.step === "cutting") { ctx.font = `${Math.round(s * 0.55)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("✂️", x - s * 1.4 + Math.sin(now / 80) * s * 0.15, H * 0.42); }
}
if (typeof mkDrawScene2 === "function") {
  const mkDrawScene2BeforeSalon = mkDrawScene2;
  mkDrawScene2 = function (ctx, W, H, now) {
    if (mk.scene && mk.scene.kind === "salon") { mkDrawSalonScene(ctx, W, H, now); return true; }
    return mkDrawScene2BeforeSalon(ctx, W, H, now);
  };
}

// ---------- The shop fronts on the map ----------

// (2026-12-24k: two floors of stone, the sign, arched windows with awnings, the open door in the middle; the barber /
// the shopkeeper is inside now: walk in, market-inside.js mkDrawShopFront)
function mkDrawSalonFront(ctx, p) {
  const S = MK_SERVICES[p.svc], name = S.name[mkLang()] || S.name.en, barber = p.svc === "barber";
  if (typeof mkDrawShopFront === "function") mkDrawShopFront(ctx, p, { kind: p.svc, text: `${S.icon} ${name}`, color: S.sign, awning: barber ? ["#d0342c", "#ffffff"] : ["#2f6f9a", "#ffffff"], wall: mk.country !== "il" ? mkmFrontWall() : barber ? ["#f1e7d0", "#e2d2ae"] : ["#efe3cf", "#dfcca8"] });
}
MK_SPRITE_EXTRAS.push((sprites, ctx) => {
  if (!mk.zone) return;
  for (const p of mk.zone.points) {
    if (p.kind !== "service" || !p.front) continue;
    const y = (p.box[1] + p.box[3]) * MK.tile - 1;
    sprites.push({ y, draw: () => { try { mkDrawSalonFront(ctx, p); } catch (error) { reportProblem(error, "market salon front"); } } });
  }
});
// (the front stands a square taller than its box: a tap on its sign / roof opens it too)
MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  for (const p of mk.zone.points) {
    if (p.kind !== "service" || !p.front) continue;
    const [bx, by, bw] = p.box;
    if (tx < bx || tx >= bx + bw || ty < by - 2 || ty >= by) continue;
    if (typeof mkIndoorGo === "function") mkIndoorGo(p, p.svc); // (2026-12-24k: walk in)
    else mkWalkTo(p.x, p.y, () => { mk.me.dir = "up"; ({ barber: mkOpenBarber, clothes: mkOpenClothes })[p.svc](); });
    return true;
  }
  return false;
});
