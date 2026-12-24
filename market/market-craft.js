// market-craft.js — MARKET TRADERS 2: craftsmen, gathering, and the Dead Sea gate (Daniel 2026-12-22: "craftsmen that can
// turn wood into furniture, cloth into clothes, and stones into jewelry … you give them extra stuff or pay them but they
// will make stuff for you instead of you having to pay retail price … the jerusalem hills with trees (wood and
// lumberjacks) and the dead sea with an entry fee to get to the beach but there you could also find mud").
//
//   • 🛠️ MAKE (at a craftsman: the carpenter, the tailor, the silversmith, the Dead Sea cosmetics shop): pick what to make
//     (MK_RECIPES, market-items-il-more.js), pick your material (which stone, which wood, which cloth), ask for it in the
//     language you learn, haggle the price of the work, pay, and come back when it's ready (📜 the notebook says when).
//     The thing is named after its material: "a ring with an Eilat stone", "an olive-wood bowl" (market-game.js mkMadeItem).
//   • GATHERING: trees in the Jerusalem forest (an axe from the lumberjack), fallen branches, Dead Sea mud (a bucket from
//     the kiosk) and salt. Each spot grows back after a few minutes (MK.regrow).
//   • THE DEAD SEA GATE: the beach is behind a fence: buy a ticket at the booth (or use one you have). One visit each.

// ---------- 🛠️ Making things ----------

function mkRecipesOf(person) { return (MK_RECIPES[mk.country] || []).filter((r) => r.by === person.id); }
// The thing a recipe makes, with a material (a template's id + material id), or the recipe's own item.
function mkRecipeProduct(r, materialId) {
  const templates = MK_PRODUCTS[mk.country] || {};
  if (templates[r.product]) return materialId ? mkItem(`${r.product}+${materialId}`) : null;
  return mkItem(r.product);
}
// Things in my bag that fit a need ({ id } or { cat }).
function mkFits(need) {
  const s = mkSave();
  return Object.keys(s.inv).map(mkItem).filter((it) => it && s.inv[it.id] >= (need.n || 1) && (need.id ? it.id === need.id : it.cat === need.cat) && !s.lock[it.id]);
}
function mkNeedName(need) {
  if (need.id) { const it = mkItem(need.id); return it ? [it.t, it.n] : [need.id, need.id]; }
  const c = MK_SAY[mkLang()].cats[need.cat];
  return c ? [c[0], c[1]] : [need.cat, need.cat];
}
// A picture for a recipe card: the product made of the first material I have (or any that fits).
function mkRecipePreview(r) {
  const pick = r.needs.find((n) => n.pick);
  if (!pick) return mkRecipeProduct(r);
  const mine = mkFits(pick)[0];
  const any = mine || mkItems().find((it) => (pick.id ? it.id === pick.id : it.cat === pick.cat));
  return any ? mkRecipeProduct(r, any.id) : null;
}

function mkCraftMode() {
  const sc = mk.scene, person = sc.person, s = mkSave();
  sc.step = "browse";
  // my orders here: ready ones first
  const mine = s.orders.filter((o) => o.by === person.id);
  const ready = mine.filter((o) => o.ready <= Date.now());
  const waiting = mine.filter((o) => o.ready > Date.now());
  mkGoods(ready.map((o) => mkItem(o.item)).filter(Boolean), () => {}, { tag: () => "✅" });
  const acts = [];
  if (ready.length) {
    const first = ready[0], item = mkItem(first.item);
    if (item) {
      mkSay(mkTheir(person, "craftReady", { item, askForm: true }, "craftReady"), "laugh");
      acts.push({ english: `✅ Take it: ${mkEnName(item)}`, hebrew: `✅ לוֹקְחִים: ${item.t}`, cls: "mk-good-act", go: () => {
        if (!mkBagRoom(item.id)) { mkBagFullHint(); return; }
        const fresh = mkAdd(item.id, 1);
        s.orders = s.orders.filter((o) => o !== first);
        s.stats.made = (s.stats.made || 0) + 1;
        mkStore();
        playSound("win", 0.7);
        mkFloat(`🎁 ${item.n}`);
        if (fresh) mkHint("📖 New in your album!", "📖 חָדָשׁ בָּאַלְבּוֹם!");
        mkSay(mkTheir(person, "thanks", { item }), "happy");
        mkLater(1.4, () => mk.scene && mk.scene.person === person && mkCraftMode());
      } });
    }
  }
  if (waiting.length) {
    const left = Math.max(1, Math.ceil((waiting[0].ready - Date.now()) / 60000));
    mkHintIn(`Working on your order: ready in ${left} min. Meanwhile, order something else:`, `עוֹבְדִים עַל הַהַזְמָנָה: מוּכָן בְּעוֹד ${left} דַּקּוֹת. בֵּינְתַיִם, מַזְמִינִים עוֹד:`);
  } else if (!ready.length) mkHintIn("What should they make? Bring the materials, pay for the work.", "מָה לְהָכִין? מְבִיאִים אֶת הַחֳמָרִים, מְשַׁלְּמִים עַל הָעֲבוֹדָה.");
  // the recipes
  mkList((box) => {
    for (const r of mkRecipesOf(person)) {
      const preview = mkRecipePreview(r);
      const template = (MK_PRODUCTS[mk.country] || {})[r.product];
      const name = template ? { t: template.t, n: template.n } : preview ? { t: preview.t, n: preview.n } : { t: r.product, n: r.product };
      const card = mkNode("button", "mk-recipe");
      card.type = "button";
      if (preview) card.append(mkItemPic(preview, "mk-recipe-pic"));
      const mid = mkNode("div", "mk-recipe-mid");
      mid.append(mkTwo(mkNode("b", "mk-recipe-name"), name));
      const needs = mkNode("div", "mk-recipe-needs");
      let ok = true;
      for (const need of r.needs) {
        const have = need.id ? mkCount(need.id) : mkFits({ ...need, n: 1 }).reduce((m, it) => Math.max(m, mkCount(it.id)), 0);
        const enough = have >= (need.n || 1);
        if (!enough) ok = false;
        const chip = mkNode("span", "mk-need" + (enough ? " ok" : ""));
        const nm = mkNeedName(need);
        const pic = need.id ? mkItem(need.id) : mkFits({ ...need, n: 1 })[0] || mkItems().find((it) => it.cat === need.cat);
        if (pic) chip.append(mkItemPic(pic, "mk-need-pic"));
        chip.append(mkNode("span", null, `${need.n || 1}× ${nm[0]}`));
        if (mkGlossLang() !== null && nm[1] !== nm[0]) chip.title = nm[1];
        needs.append(chip);
      }
      mid.append(needs);
      card.append(mid);
      const value = preview ? preview.price : 0;
      card.append(mkNode("span", "mk-recipe-fee", `🛠️ ${mkDigits(r.fee)}${value ? `\n≈${mkDigits(value)}` : ""}`));
      if (!ok) card.classList.add("mk-missing-mat");
      card.addEventListener("click", () => mkCraftPick(r));
      box.append(card);
    }
  });
  acts.push({ english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene() });
  mkActions(acts);
}

// I picked a recipe: choose the material (if it has a choice), check I have everything, then ask.
function mkCraftPick(r) {
  const sc = mk.scene, person = sc.person;
  const pick = r.needs.find((n) => n.pick);
  const missing = r.needs.filter((need) => !need.pick && (need.id ? mkCount(need.id) < (need.n || 1) : !mkFits(need).length));
  if (pick && !mkFits(pick).length) missing.unshift(pick);
  if (missing.length) {
    const list = missing.map((need) => `${need.n || 1}× ${mkNeedName(need)[mkLang() === "he" ? 1 : 0]}`).join(", ");
    const listT = missing.map((need) => `${need.n || 1}× ${mkNeedName(need)[0]}`).join(", ");
    mkHintIn(`You need: ${list}`, `צָרִיךְ: ${listT}`);
    playSound("wrong", 0.5);
    return;
  }
  const go = (material) => {
    const product = mkRecipeProduct(r, material ? material.id : null);
    if (!product) return;
    sc.craft = { recipe: r, material: material ? material.id : null, product: product.id };
    sc.item = product;
    mkGoods([product], () => {}, { tag: () => `≈${mkDigits(product.price)}` });
    mkList(null);
    mkAskCraft(product);
  };
  if (!pick) { go(null); return; }
  const choices = mkFits(pick);
  if (choices.length === 1) { go(choices[0]); return; }
  mkHintIn("Which one should they use? Tap it.", "בְּאֵיזֶה לְהִשְׁתַּמֵּשׁ? לוֹחֲצִים עָלָיו.");
  mkGoods(choices, (it) => go(it), { tag: (it) => { const p = mkRecipeProduct(r, it.id); return p ? `→ ≈${mkDigits(p.price)}` : `×${mkCount(it.id)}`; } });
  mkActions([{ english: "← Back", hebrew: "← חֲזָרָה", cls: "mk-quiet", go: () => mkCraftMode() }]);
  void person;
}

// Ask for it (one of 3 sentences is right), then they say the price of the work.
function mkAskCraft(product) {
  const sc = mk.scene, person = sc.person, r = sc.craft.recipe;
  const say = MK_SAY[mkLang()];
  const right = mkFill(mkPick(say.askCraft || say.askPrice), { item: product, askForm: true });
  const wrongs = shuffle([...say.distract]).slice(0, 2).map((l) => mkFill(l));
  const hearts = mkHearts(person.id);
  sc.ask = mkNice(r.fee * 1.15 * (1 - Math.min(0.15, hearts * MK.heartDiscount)));
  sc.firstAsk = sc.ask;
  sc.floor = Math.max(1, Math.round(r.fee * 0.85));
  sc.patience = typeof person.patience === "number" ? person.patience : 4;
  sc.done = false;
  mkHintIn("How do you ask them to make it?", "אֵיךְ מְבַקְּשִׁים שֶׁיָּכִינוּ אֶת זֶה?");
  mkActions([
    ...shuffle([{ line: right, ok: true }, ...wrongs.map((l) => ({ line: l, ok: false }))]).map((o) => ({ line: o.line, noGloss: true, cls: "mk-say-opt", go: (button) => {
      mkISay(o.line);
      if (o.ok) {
        playSound("correct", 0.6); button.classList.add("right");
        mkLater(0.9 + o.line.t.length * 0.04, () => { if (!mk.scene) return; sc.step = "price"; mkSay(mkTheir(person, "craftPrice", { item: product, price: sc.ask, askForm: true }, "craftPrice"), "think"); mkBuyChoices(); });
      } else {
        playSound("wrong", 0.7); button.classList.add("wrong"); button.disabled = true;
        mkLater(0.9 + o.line.t.length * 0.04, () => mkSay(mkTheir(person, "confused", {}), "think"));
      }
    } })),
    { english: "← Back", hebrew: "← חֲזָרָה", cls: "mk-quiet", go: () => mkCraftMode() },
  ]);
}

// Paid: an order (not a thing to take now), or a beach ticket. True = handled here.
function mkPaidSpecial(sc, change) {
  const s = mkSave();
  if (sc.craft) {
    const r = sc.craft.recipe;
    for (const need of r.needs) {
      const id = need.pick ? sc.craft.material : need.id || (mkFits(need)[0] || {}).id;
      if (id) mkAdd(id, -(need.n || 1));
    }
    s.orders.push({ by: sc.person.id, item: sc.craft.product, ready: Date.now() + (r.minutes || 2) * 60000, at: Date.now() });
    const product = mkItem(sc.craft.product);
    sc.craft = null;
    playSound("thump");
    const after = () => {
      if (!mk.scene) return;
      mkSay(mkTheir(sc.person, "craftWait", { item: product }, "craftWait"), "happy");
      mkHint(`🛠️ Ordered! Ready in ${r.minutes || 2} min (📜 notebook).`, `🛠️ הוּזְמַן! מוּכָן בְּעוֹד ${r.minutes || 2} דַּקּוֹת (📜 מַחְבֶּרֶת).`);
      mkLater(2.2, () => mk.scene && mk.scene.person === sc.person && mkCraftMode());
    };
    if (change > 0) { mkSay(mkPhrase("change", { price: change }), "happy"); mkLater(1.8, after); } else after();
    return true;
  }
  if (sc.item && sc.item.cat === "ticket" && sc.person && sc.person.id === "gate") {
    mkOpenGateNow(sc, change);
    return true;
  }
  return false;
}

// ---------- The Dead Sea gate ----------

function mkOpenGateNow(sc, change) {
  mk.gateOpen = true;
  const s = mkSave();
  s.stats.beach = (s.stats.beach || 0) + 1;
  mkStore();
  playSound("go");
  const done = () => {
    if (!mk.scene) return;
    mkSay(mkTheir(sc.person, "thanks", { item: sc.item }), "laugh");
    mkHint("🎟️ The gate is open: enjoy the beach! (The ticket is for this visit.)", "🎟️ הַשַּׁעַר פָּתוּחַ: תֵּהָנוּ בַּחוֹף! (הַכַּרְטִיס לַבִּקּוּר הַזֶּה.)");
    mkLater(1.8, () => mk.scene === sc && mkCloseScene(true));
  };
  if (change > 0) { mkSay(mkPhrase("change", { price: change }), "happy"); mkLater(1.8, done); } else done();
}

function mkOpenGate() {
  const person = mkPersonById("gate");
  const ticket = mkItem("deadsea-ticket");
  if (!person || !ticket) { mk.gateOpen = true; return; }
  if (mk.gateOpen) { mkHint("The gate is open. Go on in!", "הַשַּׁעַר פָּתוּחַ. נִכְנָסִים!"); return; }
  mk.scene = { kind: "trader", person, trader: person, mood: "happy", enterAt: 0, talkUntil: 0, mode: "ticket", step: "browse" };
  mkOpenSceneShell(person.stall ? person.stall[0] : person.name[0], person.stall ? person.stall[1] : person.name[1]);
  mkSay(mkTheir(person, "hello", { name: person.name }), "happy");
  mkUpdateTitleHearts();
  const sc = mk.scene;
  sc.item = ticket;
  mkGoods([ticket], () => {}, { tag: () => mkDigits(ticket.price) });
  if (mkCount(ticket.id) > 0) {
    mkHintIn("You have a ticket!", "יֵשׁ לָכֶם כַּרְטִיס!");
    mkActions([
      { english: "🎟️ Use my ticket", hebrew: "🎟️ מַשְׁתַּמְּשִׁים בַּכַּרְטִיס", cls: "mk-good-act", go: () => { mkAdd(ticket.id, -1); mkOpenGateNow(sc, 0); } },
      { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) },
    ]);
    return;
  }
  const say = MK_SAY[mkLang()];
  const right = mkFill(mkPick(say.askTicket || say.askPrice));
  const wrongs = shuffle([...say.distract]).slice(0, 2).map((l) => mkFill(l));
  mkHintIn("Ask for a ticket to the beach.", "מְבַקְּשִׁים כַּרְטִיס לַחוֹף.");
  mkActions([
    ...shuffle([{ line: right, ok: true }, ...wrongs.map((l) => ({ line: l, ok: false }))]).map((o) => ({ line: o.line, noGloss: true, cls: "mk-say-opt", go: (button) => {
      mkISay(o.line);
      if (!o.ok) { playSound("wrong", 0.7); button.classList.add("wrong"); button.disabled = true; mkLater(1, () => mkSay(mkTheir(person, "confused", {}), "think")); return; }
      playSound("correct", 0.6); button.classList.add("right");
      mkLater(1, () => {
        if (mk.scene !== sc) return;
        sc.ask = ticket.price; sc.floor = ticket.price; sc.firstAsk = ticket.price; sc.done = true;
        mkSay(mkTheir(person, "ticketPrice", { price: ticket.price, item: ticket }, "ticketPrice"), "happy");
        mkActions([
          { line: mkPhrase("take"), cls: "mk-good-act", go: () => { mkISay(mkPhrase("take")); mkLater(0.8, () => mkPay(ticket.price)); } },
          { line: mkPhrase("noThanks"), cls: "mk-quiet", go: () => { mkISay(mkPhrase("noThanks")); mkLater(0.8, () => mkCloseScene(true)); } },
        ]);
      });
    } })),
    { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) },
  ]);
}

// ---------- Gathering: trees, branches, mud, salt ----------

function mkGatherKey(p) { return `${mk.zone.id}:${p.gid}`; }
function mkGatherState(p) {
  const t = mkSave().gath[mkGatherKey(p)];
  const need = (MK.regrow[p.res] || 5) * 60000;
  if (!t) return { ready: true, grow: 1 };
  const grow = Math.min(1, (Date.now() - t) / need);
  return { ready: grow >= 1, grow };
}
const MK_GATHER = {
  // (a tree to chop: 8 questions and 3–4 logs, 2026-12-24f Daniel: "each one should take 8 questions")
  pine: { yields: "log-pine", tool: "axe", questions: 8, logs: 3, sound: "thump" }, oak: { yields: "log-oak", tool: "axe", questions: 8, logs: 3, sound: "thump" },
  carob: { yields: "log-carob", tool: "axe", questions: 8, logs: 3, sound: "thump" }, almond: { yields: "log-almond", tool: "axe", questions: 8, logs: 3, sound: "thump" },
  olive: { yields: "log-olive", tool: "axe", questions: 8, logs: 3, sound: "thump" }, branch: { yields: "branch", questions: 1, sound: "clack" },
  mud: { yields: "deadsea-mud", tool: "bucket", questions: 1, sound: "splat" }, salt: { yields: "deadsea-salt", questions: 1, sound: "item" },
};
function mkHasTool(tool) {
  const s = mkSave();
  return Object.keys(s.inv).some((id) => { const it = mkItem(id); return it && s.inv[id] > 0 && (it.tool === tool || it.id === tool); });
}

function mkGatherSprites(sprites, ctx) {
  if (typeof mkDrawGather !== "function") return;
  const t = MK.tile;
  for (const p of mk.zone.points) {
    if (p.kind !== "gather") continue;
    const state = mkGatherState(p);
    sprites.push({ x: (p.x + 0.5) * t, y: (p.y + 1) * t - 2, draw: () => { try { mkDrawGather(ctx, p, state, mk.time); } catch (error) { reportProblem(error, "market gather"); } } });
  }
}

// Tapping the world: a gather spot, or the gate booth. True = handled.
function mkTapCraft(wx, wy, tx, ty) {
  const z = mk.zone;
  for (const p of z.points) {
    if (p.kind === "gate") {
      const inBox = p.box && tx >= p.box[0] && tx < p.box[0] + p.box[2] && ty >= p.box[1] && ty < p.box[1] + p.box[3];
      if (inBox || (p.x === tx && p.y === ty)) { mkWalkTo(p.x, p.y, mkOpenGate); return true; }
    }
    if (p.kind === "gather") {
      const tall = MK_TALL_RES.includes(p.res);
      const hit = tx === p.x && (ty === p.y || (tall && (ty === p.y - 1 || ty === p.y - 2)));
      if (!hit) continue;
      const stand = p.stand || [p.x, p.y + 1];
      mkWalkTo(stand[0], stand[1], () => mkGather(p));
      return true;
    }
  }
  return false;
}

function mkGather(p) {
  const g = MK_GATHER[p.res];
  if (!g) return;
  const item = mkItem(typeof g.yields === "object" ? g.yields[mk.country] : g.yields); // (a fruit tree: its fruit in this country, market-needs.js)
  if (!item) return;
  const state = mkGatherState(p);
  if (!state.ready) {
    const left = Math.max(1, Math.ceil((1 - state.grow) * (MK.regrow[p.res] || 5)));
    mkHint(`Nothing here right now: it grows back in ${left} min.`, `אֵין פֹּה כְּלוּם עַכְשָׁו: זֶה חוֹזֵר בְּעוֹד ${left} דַּקּוֹת.`);
    return;
  }
  if (g.tool && !mkHasTool(g.tool)) {
    if (g.tool === "axe") mkHint("You need an axe 🪓: the lumberjack at the wood yard sells them.", "צָרִיךְ גַּרְזֶן 🪓: חוֹטֵב הָעֵצִים בְּמַחְסַן הָעֵצִים מוֹכֵר.");
    else mkHint("You need a bucket 🪣: the kiosk by the bus stop sells them.", "צָרִיךְ דְּלִי 🪣: הַקִּיּוֹסְק לְיַד הַתַּחֲנָה מוֹכֵר.");
    playSound("wrong", 0.5);
    return;
  }
  if (!mkBagRoom(item.id)) { mkBagFullHint(); return; }
  // (a tree takes 8 questions: stop halfway and the chops so far stay, for that tree, 2026-12-24f)
  const half = mkSave().chopping, key = mkGatherKey(p);
  let got = half && half.k === key ? Math.min(g.questions - 1, half.got || 0) : 0;
  mk.busy = true;
  const ask = () => {
    const titleEn = g.questions > 1 ? `${g.tool === "axe" ? "🪓 Chop!" : "✨ Gather!"} (${got + 1} of ${g.questions})` : g.tool === "bucket" ? "🪣 Scoop!" : g.fruit ? "🧺 Pick!" : "✨ Gather!";
    const titleHe = g.questions > 1 ? `${g.tool === "axe" ? "🪓 חוֹטְבִים!" : "✨ אוֹסְפִים!"} (${got + 1} מִתּוֹךְ ${g.questions})` : g.tool === "bucket" ? "🪣 מְמַלְּאִים!" : g.fruit ? "🧺 קוֹטְפִים!" : "✨ אוֹסְפִים!";
    openQuiz({
      title: titleEn, titleHe,
      onCorrect: () => {
        got++;
        playSound(g.sound, 0.8);
        if (g.questions > 2) mkSave().chopping = got < g.questions ? { k: key, got } : null;
        if (got < g.questions) { mkLater(0.8, ask); return; }
        mk.busy = false;
        mkSave().gath[mkGatherKey(p)] = Date.now();
        const extra = g.fruit ? 1 + (Math.random() < 0.5 ? 1 : 0) : g.logs ? g.logs - 1 + (Math.random() < 0.4 ? 1 : 0) : Math.random() < 0.3 ? 1 : 0; // (a fruit tree gives 2 or 3)
        if (extra) mkAdd(item.id, extra);
        const s = mkSave(); s.stats.gathered = (s.stats.gathered || 0) + 1 + extra;
        mkFound(item);
        if (extra) mkHint(`+${extra} more ${mkEnName(item)}!`, `עוֹד ${extra}! ${item.t}`);
      },
    });
  };
  ask();
  const watch = setInterval(() => {
    if (!mk.on) { clearInterval(watch); return; }
    if (typeof quiz !== "undefined" && !quiz.open && mk.busy && got < g.questions) { mk.busy = false; clearInterval(watch); }
    if (got >= g.questions) clearInterval(watch);
  }, 400);
}
