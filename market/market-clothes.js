// market-clothes.js — MARKET TRADERS: the clothes shop as a real shop where you BARGAIN (2026-12-24f). Written by Claude.
// Daniel 2026-12-24: "The clothes shop especially should be bargainable, with lots of different clothes."
//
// • A face-to-face scene like the barber (mk.scene.kind = "clothes"): Rivka (or Lupita / Megan / Anke: market-salon.js
//   MK_SALON_PEOPLE) behind the counter, racks of clothes, a tall mirror that shows ALL of you in what you picked.
// • Lots of clothes in 4 tabs: 👕 tops (every cut in 3 colors, striped and star T-shirts), 👖 pants and skirts, 🧢 hats
//   (caps, beanies, a fedora, a straw hat, a kippah…), 🕶️ extras (glasses, scarves, a necklace, a bow tie, earrings…).
//   Each card shows you wearing it.
// • Bargaining: ask the price (she asks a lot), then 🤏 offer less with the price picker (mkPicker, the same one the
//   traders use). Too low and she's offended; in between she meets you halfway; after 3 rounds it's her last price.
//   ✅ take it = pay (mkPayService) and wear it. Clothes you own stay yours: tap one to put it on (or take it off) free.
// • What I wear: mkBody().wear gets hat, hatColor, glasses, extra, scarfColor, graphic (mkWearLook is wrapped).
//   The old outfit panel is kept as mkOpenClothesPanel.

const MK_CLOTH_TABS = [["top", "👕", "Tops", "חֻלְצוֹת"], ["bottom", "👖", "Pants & skirts", "מִכְנָסַיִם וַחֲצָאִיּוֹת"], ["hat", "🧢", "Hats", "כּוֹבָעִים"], ["extra", "🕶️", "Extras", "אַבְזָרִים"]];
// Names: [English, Hebrew, Spanish, German]
const MK_CLOTH_NAMES = {
  tee: ["T-shirt", "חֻלְצַת טִי", "Camiseta", "T-Shirt"], collar: ["Shirt", "חֻלְצָה מְכֻפְתֶּרֶת", "Camisa", "Hemd"], blouse: ["Blouse", "חֻלְצָה מְכֻפְתֶּרֶת", "Blusa", "Bluse"],
  vneck: ["V-neck", "צַוָּארוֹן וִי", "Cuello en V", "V-Ausschnitt"], scoop: ["Top", "גּוּפִיָּה", "Top", "Top"], hoodie: ["Hoodie", "קַפּוּצ׳וֹן", "Sudadera", "Kapuzenpulli"],
  cardigan: ["Cardigan", "קַרְדִּיגָן", "Cárdigan", "Strickjacke"], stripe: ["Striped T-shirt", "חֻלְצַת פַּסִּים", "Camiseta de rayas", "Ringelshirt"], star: ["Star T-shirt", "חֻלְצָה עִם כּוֹכָב", "Camiseta con estrella", "Sternshirt"],
  pants: ["Pants", "מִכְנָסַיִם", "Pantalón", "Hose"], skirt: ["Skirt", "חֲצָאִית", "Falda", "Rock"],
  cap: ["Cap", "כּוֹבַע מִצְחִיָּה", "Gorra", "Kappe"], beanie: ["Beanie", "כּוֹבַע גֶּרֶב", "Gorro", "Mütze"], sunhat: ["Sun hat", "כּוֹבַע שֶׁמֶשׁ", "Sombrero de sol", "Sonnenhut"],
  fedora: ["Fedora", "כּוֹבַע לֶבֶד", "Sombrero de fieltro", "Filzhut"], straw: ["Straw hat", "כּוֹבַע קַשׁ", "Sombrero de paja", "Strohhut"], flatcap: ["Flat cap", "כּוֹבַע קַסְקֶט", "Boina", "Schiebermütze"],
  bandana: ["Bandana", "בַּנְדָנָה", "Paliacate", "Bandana"], kippah: ["Kippah", "כִּפָּה", "Kipá", "Kippa"], tichel: ["Headscarf", "מִטְפַּחַת", "Pañuelo", "Kopftuch"],
  glasses: ["Glasses", "מִשְׁקָפַיִם", "Lentes", "Brille"], scarf: ["Scarf", "צָעִיף", "Bufanda", "Schal"], necklace: ["Necklace", "שַׁרְשֶׁרֶת", "Collar", "Halskette"],
  bowtie: ["Bow tie", "עֲנִיבַת פַּרְפַּר", "Moño", "Fliege"], earrings: ["Earrings", "עֲגִילִים", "Aretes", "Ohrringe"], flower: ["A flower", "פֶּרַח", "Una flor", "Eine Blume"],
};
const MK_CLOTH_PRICE = { tee: 30, collar: 45, blouse: 45, vneck: 35, scoop: 35, hoodie: 60, cardigan: 55, stripe: 38, star: 38, pants: 50, skirt: 45,
  cap: 25, beanie: 22, sunhat: 30, fedora: 55, straw: 28, flatcap: 35, bandana: 15, kippah: 12, tichel: 25, glasses: 70, scarf: 30, necklace: 45, bowtie: 25, earrings: 40, flower: 8 };
const MK_CLOTH_BARGAIN = { ask: 1.45, floor: 0.8, insult: 0.65, rounds: 3 };

// Every piece the shop has (for a boy or a girl): { id, tab, kind, set (what it changes in mkBody().wear), price, color }
function mkClothPieces() {
  const g = mkMe().g === "f" ? "f" : "m", out = [];
  const C = MK_CLOTH_COLORS, P = MK_PANTS_COLORS;
  const add = (tab, kind, set, color) => out.push({ id: `${kind}-${(color || "x").replace("#", "")}`, tab, kind, set, color, price: MK_CLOTH_PRICE[kind] || 30 });
  MK_TOPS[g].forEach(([top], i) => { for (const k of [i, i + 3, i + 6]) add("top", top, { top, shirt: C[k % C.length], graphic: "none" }, C[k % C.length]); });
  for (const col of [C[0], C[4]]) add("top", "stripe", { top: "tee", shirt: col, graphic: "stripe" }, col);
  for (const col of [C[9], C[6]]) add("top", "star", { top: "tee", shirt: col, graphic: "star" }, col);
  for (const col of P) add("bottom", "pants", { pants: col, skirt: null }, col);
  if (g === "f") for (const col of ["#2f3a56", "#6b2f3a", "#3f5a3a", "#8a6a3a", "#c0392b"]) add("bottom", "skirt", { skirt: col }, col);
  for (const [hat, col] of [["cap", "#c0392b"], ["cap", "#2f5fb5"], ["beanie", "#2e7d5b"], ["beanie", "#555555"], ["sunhat", "#f2e3c2"], ["fedora", "#3d3a36"], ["straw", "#e3c07a"], ["flatcap", "#6a6058"], ["bandana", "#c0392b"]]) add("hat", hat, { hat, hatColor: col }, col);
  if (g === "m") { add("hat", "kippah", { hat: "kippah", hatColor: "#2b3a67" }, "#2b3a67"); add("hat", "kippah", { hat: "kippah", hatColor: "#f4f1ea" }, "#f4f1ea"); }
  else add("hat", "tichel", { hat: "tichel", hatColor: "#7b3f8c" }, "#7b3f8c");
  add("extra", "glasses", { glasses: true }, "#2a2a2a");
  for (const col of ["#c0392b", "#e9a23b", "#3d5a80"]) add("extra", "scarf", { extra: "scarf", scarfColor: col }, col);
  add("extra", "necklace", { extra: "necklace" }, "#e6c25a");
  if (g === "m") add("extra", "bowtie", { extra: "bowtie" }, "#c0392b");
  else { add("extra", "earrings", { extra: "earrings" }, "#e6c25a"); add("extra", "flower", { extra: "flower" }, "#ff70a6"); }
  return out;
}
function mkClothName(piece) {
  const N = MK_CLOTH_NAMES[piece.kind] || [piece.kind, piece.kind, piece.kind, piece.kind];
  const L = mkLang(), learn = { en: N[0], he: N[1], es: N[2], de: N[3] }[L] || N[0];
  return { t: learn, n: L === "he" ? N[0] : N[1] };
}
// Am I wearing it? Do I own it?
function mkClothWorn(piece) {
  const w = mkBody().wear;
  if (w.old && (piece.tab === "top" || piece.tab === "bottom")) return false;
  return Object.entries(piece.set).every(([k, v]) => (w[k] ?? (k === "graphic" ? "none" : null)) === v);
}
function mkClothOwned(piece) { const b = mkBody(); return Boolean(b.closet && b.closet[piece.id]); }
function mkWearPiece(piece) {
  const b = mkBody(), w = b.wear;
  Object.assign(w, piece.set);
  if (piece.tab === "top") { w.old = false; if (!w.graphic) w.graphic = "none"; }
  if (piece.tab === "top" || piece.tab === "bottom") b.clean = 100; // (new clothes are clean)
  if (!b.closet || typeof b.closet !== "object") b.closet = {};
  b.closet[piece.id] = 1;
  mkStore();
  mkShowMeButton();
}
function mkTakeOff(piece) {
  const w = mkBody().wear;
  if (piece.tab === "hat") w.hat = null;
  else if (piece.kind === "glasses") w.glasses = false;
  else if (piece.tab === "extra") w.extra = null;
  mkStore(); mkShowMeButton();
}
if (typeof mkWearLook === "function") {
  const mkWearLookBeforeClothes = mkWearLook;
  mkWearLook = function (look) {
    mkWearLookBeforeClothes(look);
    if (!mk.country || !MK_COUNTRIES[mk.country] || !progress.mk || !progress.mk.c || !progress.mk.c[mk.country]) return;
    const w = mkBody().wear;
    if (w.hat) { look.hat = w.hat; if (w.hatColor) look.hatColor = w.hatColor; }
    if (w.glasses) look.glasses = true;
    if (w.extra) { look.extra = w.extra; if (w.scarfColor) look.scarfColor = w.scarfColor; }
    if (w.graphic && !w.old) look.graphic = w.graphic;
  };
}

// [learned language, translation, learned language to a girl]
const MK_CLOTH_SAY = {
  price: { he: ["זֶה? {price}. אֵיכוּת מְעֻלָּה!", "This one? {price}. Top quality!"], es: ["¿Este? {price}. ¡Es de muy buena calidad!", "This one? {price}. Top quality!"], en: ["This one? {price}. Top quality!", "זה? {price}. איכות מעולה!"], de: ["Das hier? {price}. Beste Qualität!", "זה? {price}. איכות מעולה!"] },
  counter: { he: ["{offer}? לֹא, לֹא… {price}, וְזֶה מְחִיר טוֹב!", "{offer}? No, no… {price}, and that's a good price!"], es: ["¿{offer}? No, no… {price}, y es buen precio.", "{offer}? No, no… {price}, and that's a good price!"], en: ["{offer}? No, no… {price}, and that's a good price!", "{offer}? לא, לא… {price}, וזה מחיר טוב!"], de: ["{offer}? Nein, nein… {price}, das ist ein guter Preis!", "{offer}? לא, לא… {price}, וזה מחיר טוב!"] },
  insult: { he: ["{offer}?! זֶה בַּד אֵיכוּתִי! לֹא פָּחוֹת מִ-{price}.", "{offer}?! This is quality fabric! Not less than {price}."], es: ["¿¡{offer}!? ¡Es tela de calidad! No menos de {price}.", "{offer}?! This is quality fabric! Not less than {price}."], en: ["{offer}?! This is quality fabric! Not less than {price}.", "{offer}?! זה בד איכותי! לא פחות מ-{price}."], de: ["{offer}?! Das ist Qualitätsstoff! Nicht unter {price}.", "{offer}?! זה בד איכותי! לא פחות מ-{price}."] },
  accept: { he: ["נוּ, בְּסֵדֶר… {price}, רַק בִּשְׁבִילְךָ!", "Oh, fine… {price}, just for you!", "נוּ, בְּסֵדֶר… {price}, רַק בִּשְׁבִילֵךְ!"], es: ["Bueno, está bien… {price}, ¡solo por ti!", "Oh, fine… {price}, just for you!"], en: ["Oh, fine… {price}, just for you!", "נו, בסדר… {price}, רק בשבילך!"], de: ["Na gut… {price}, nur für dich!", "נו, בסדר… {price}, רק בשבילך!"] },
  last: { he: ["{price}, זֶה הַמְּחִיר הָאַחֲרוֹן שֶׁלִּי.", "{price}, that's my last price."], es: ["{price}, es mi último precio.", "{price}, that's my last price."], en: ["{price}, that's my final price.", "{price}, זה המחיר האחרון שלי."], de: ["{price}, das ist mein letzter Preis.", "{price}, זה המחיר האחרון שלי."] },
  browse: { he: ["אֵין בְּעָיָה, תִּסְתַּכֵּל עוֹד.", "No problem, take a look around.", "אֵין בְּעָיָה, תִּסְתַּכְּלִי עוֹד."], es: ["No pasa nada, sigue mirando.", "No problem, take a look around."], en: ["No problem, take a look around.", "אין בעיה, תסתכלו עוד."], de: ["Kein Problem, schau dich ruhig um.", "אין בעיה, תסתכלו עוד."] },
  wash: { he: ["הִנֵּה, נָקִי וְרֵיחָנִי!", "Here, clean and fresh!"], es: ["¡Listo, limpia y oliendo rico!", "Here, clean and fresh!"], en: ["Here you go, clean and fresh!", "הנה, נקי וריחני!"], de: ["Bitte, sauber und frisch!", "הנה, נקי וריחני!"] },
};
function mkClothLine(key, v = {}) {
  const L = mkTalkPick("cloth", key, MK_CLOTH_SAY[key][mkLang()] || MK_CLOTH_SAY[key].en);
  const fem = typeof myGender !== "undefined" && myGender === "f";
  let t = fem && L[2] ? L[2] : L[0], n = L[1];
  for (const k of ["price", "offer"]) if (v[k] !== undefined) { t = t.split(`{${k}}`).join(mkWords(v[k], mk.country)); n = n.split(`{${k}}`).join(mkDigits(v[k])); }
  const cap = (text) => text.replace(/^([¿¡„"'(]*)(\p{Ll})/u, (all, lead, ch) => lead + ch.toUpperCase());
  return { t: cap(t), n: cap(n) };
}

// ---------- 👕 The shop ----------

function mkOpenClothesShop() {
  const person = mkSalonPerson("clothes");
  mk.scene = { kind: "clothes", person, mood: "happy", enterAt: performance.now(), talkUntil: 0, tab: "top", piece: null, step: "browse" };
  mkOpenSceneShell(person.stall[0], person.stall[1]);
  mkSay(mkShopLine("clothes"), "happy");
  const tabs = document.getElementById("mk-tabs");
  for (const [tab, icon, en, he] of MK_CLOTH_TABS) {
    const b = mkNode("button", "mk-tab" + (tab === "top" ? " on" : ""));
    b.type = "button"; b.dataset.mode = tab;
    setBilingual(b, `${icon} ${en}`, `${icon} ${he}`);
    b.addEventListener("click", () => mkClothTab(tab));
    tabs.append(b);
  }
  mkClothTab("top");
}
function mkClothDefaultActions() {
  const b = mkBody(), w = b.wear, acts = [];
  if (!w.old && b.clean < 90) {
    const wp = mkLocal(10);
    acts.push({ english: `🧺 Wash my clothes (${mkDigits(wp)})`, hebrew: `🧺 לְכַבֵּס אֶת הַבְּגָדִים (${mkDigits(wp)})`, hand: "wash", go: () => {
      if (!mkPayService(wp, "wash")) return;
      b.clean = 100; mkStore(); playSound("item"); mkShowMeButton();
      mkSay(mkClothLine("wash"), "happy"); mkClothDefaultActions();
    } });
  }
  acts.push({ english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) });
  mkActions(acts);
}
function mkClothTab(tab) {
  const sc = mk.scene;
  if (!sc || sc.kind !== "clothes") return;
  sc.tab = tab; sc.piece = null; sc.step = "browse";
  document.getElementById("mk-picker").hidden = true;
  for (const o of document.getElementById("mk-tabs").children) o.classList.toggle("on", o.dataset.mode === tab);
  mkClothCards();
  mkHintIn("Tap something to see it on you in the mirror. Then ask the price, and bargain!", "לוֹחֲצִים עַל מַשֶּׁהוּ כְּדֵי לִרְאוֹת אוֹתוֹ עֲלֵיכֶם בַּמַּרְאָה. אַחַר כָּךְ שׁוֹאֲלִים כַּמָּה זֶה עוֹלֶה, וּמִתְמַקְּחִים!");
  mkClothDefaultActions();
}
function mkClothCards() {
  const sc = mk.scene, box = document.getElementById("mk-goods");
  box.replaceChildren();
  for (const piece of mkClothPieces().filter((p) => p.tab === sc.tab)) {
    const card = mkNode("button", "mk-good mk-cloth-card"); card.type = "button"; card.dataset.id = piece.id;
    if (sc.piece && sc.piece.id === piece.id) card.classList.add("on");
    const c = mkNode("canvas", "mk-pic"); c.width = c.height = 128;
    try {
      const ctx = c.getContext("2d"), look = { ...mkMyLook(), ...piece.set, dirty: 0, messy: mkMyLook().messy };
      if (piece.tab === "bottom") mkDrawWalker(ctx, 64, 120, 62, look, "down", null);
      else mkDrawPortrait(ctx, 64, piece.tab === "hat" ? 66 : 58, 30, look, "happy");
    } catch (error) { reportProblem(error, "market clothes card"); }
    card.append(c);
    card.append(mkTwo(mkNode("span", "mk-good-name"), mkClothName(piece)));
    const tag = mkClothWorn(piece) ? "✓ 👕" : mkClothOwned(piece) ? "✓" : "";
    if (tag) card.append(mkNode("span", "mk-tag", tag));
    card.addEventListener("click", () => mkClothPick(piece));
    box.append(card);
  }
}
function mkClothPick(piece) {
  const sc = mk.scene;
  if (!sc || sc.kind !== "clothes" || sc.step === "paying") return;
  sc.piece = piece; sc.step = "look"; sc.round = 0; sc.ask = 0;
  document.getElementById("mk-picker").hidden = true;
  for (const c of document.querySelectorAll("#mk-goods .mk-good")) c.classList.toggle("on", c.dataset.id === piece.id);
  playSound("click", 0.4);
  const bye = { english: "← Something else", hebrew: "← מַשֶּׁהוּ אַחֵר", cls: "mk-quiet", go: () => mkClothTab(sc.tab) };
  if (mkClothOwned(piece)) { // mine already: put it on (or take it off), free
    const worn = mkClothWorn(piece), canOff = worn && (piece.tab === "hat" || piece.tab === "extra");
    mkHintIn("👕 You have this one already.", "👕 יֵשׁ לָכֶם אֶת זֶה כְּבָר.");
    const acts = [];
    if (!worn) acts.push({ english: "👕 Put it on", hebrew: "👕 לוֹבְשִׁים", cls: "mk-good-act", go: () => { mkWearPiece(piece); playSound("item"); mkClothCards(); mkClothTab(sc.tab); } });
    if (canOff) acts.push({ english: "🙅 Take it off", hebrew: "🙅 מוֹרִידִים", go: () => { mkTakeOff(piece); playSound("click"); sc.piece = null; mkClothCards(); mkClothTab(sc.tab); } });
    acts.push(bye);
    mkActions(acts);
    return;
  }
  const ask = mkPhrase("askPrice");
  mkHintIn("👀 That's you in the mirror. Like it? Ask the price!", "👀 זֶה אַתֶּם בַּמַּרְאָה. אוֹהֲבִים? שׁוֹאֲלִים כַּמָּה זֶה עוֹלֶה!");
  mkActions([
    { line: ask, cls: "mk-good-act", go: () => {
      mkActions([]); mkISay(ask);
      const base = mkLocal(piece.price), penalty = typeof mkLooksPenalty === "function" ? mkLooksPenalty() : 0;
      sc.ask = mkNice(base * MK_CLOTH_BARGAIN.ask * (1 + penalty) * (0.95 + Math.random() * 0.1));
      sc.floor = Math.max(1, Math.round(base * MK_CLOTH_BARGAIN.floor * (0.95 + Math.random() * 0.1)));
      sc.firstAsk = sc.ask;
      sc.step = "bargain";
      mkLater(1.1, () => { if (mk.scene === sc && sc.piece === piece) { mkSay(mkClothLine("price", { price: sc.ask }), "happy"); mkClothBargainActions(); } });
    } },
    bye,
  ]);
}
function mkClothBargainActions() {
  const sc = mk.scene, piece = sc.piece;
  const take = mkPhrase("take");
  mkHintIn(`She asks ${mkDigits(sc.ask)}. Take it, or offer less 🤏 (she won't go below about what it's worth).`, `הִיא מְבַקֶּשֶׁת ${mkDigits(sc.ask)}. לוֹקְחִים, אוֹ מַצִּיעִים פָּחוֹת 🤏 (מִתַּחַת לְמָה שֶׁזֶּה שָׁוֶה הִיא לֹא תֵּרֵד).`);
  mkActions([
    { line: take, cls: "mk-good-act", go: () => mkClothBuy(piece, sc.ask, take) },
    { english: "🤏 Offer less", hebrew: "🤏 מַצִּיעִים פָּחוֹת", hand: "offer", go: () => mkClothOffer() },
    { line: mkPhrase("noThanks"), cls: "mk-quiet", go: () => { mkISay(mkPhrase("noThanks")); mkLater(1, () => { if (mk.scene === sc) { mkSay(mkClothLine("browse"), "calm"); mkClothTab(sc.tab); } }); } },
  ]);
}
function mkClothOffer() {
  const sc = mk.scene;
  mkPicker(mkNice(sc.ask * 0.7), (offer) => mkClothSayOffer(offer), "offer");
  mkActions([{ english: "← Back", hebrew: "← חֲזָרָה", cls: "mk-quiet", go: () => { document.getElementById("mk-picker").hidden = true; mkClothBargainActions(); } }]); // (mkPicker's own Back is for the traders)
}
function mkClothSayOffer(offer) {
  const sc = mk.scene, piece = sc.piece;
  if (!sc || sc.kind !== "clothes" || !piece) return;
  const said = mkPhrase("offer", { offer });
  mkActions([]); mkISay(said);
  sc.round = (sc.round || 0) + 1;
  mkLater(1.2, () => {
    if (mk.scene !== sc || sc.piece !== piece) return;
    if (offer >= sc.ask) { mkClothBuy(piece, sc.ask, null); return; }
    if (offer >= sc.floor && (offer >= sc.ask * 0.9 || sc.round >= MK_CLOTH_BARGAIN.rounds)) {
      sc.ask = offer; sc.mood = "laugh";
      mkSay(mkClothLine("accept", { price: offer }), "laugh");
      mkLater(1.4, () => { if (mk.scene === sc && sc.piece === piece) mkClothBuy(piece, offer, null); });
      return;
    }
    if (offer < sc.floor * MK_CLOTH_BARGAIN.insult) {
      sc.mood = "annoyed";
      mkSay(mkClothLine("insult", { offer, price: sc.ask }), "annoyed");
    } else if (sc.round >= MK_CLOTH_BARGAIN.rounds) {
      sc.ask = Math.max(sc.floor, Math.min(sc.ask, mkNice((offer + sc.ask) / 2)));
      mkSay(mkClothLine("last", { price: sc.ask }), "calm");
    } else {
      sc.ask = Math.max(sc.floor, Math.min(sc.ask, mkNice((offer + sc.ask) / 2)));
      mkSay(mkClothLine("counter", { offer, price: sc.ask }), "think");
    }
    mkClothBargainActions();
  });
}
function mkClothBuy(piece, price, said) {
  const sc = mk.scene;
  if (!sc || sc.kind !== "clothes" || sc.step === "paying") return;
  if (said) mkISay(said);
  if (!mkPayService(price, "clothes")) { mkClothBargainActions(); return; }
  sc.step = "paying";
  mkActions([]);
  mkWearPiece(piece);
  sc.doneAt = performance.now();
  playSound("win"); mkFloat(`👕 −${mkDigits(price)}`);
  mkLater(said ? 1 : 0.2, () => {
    if (mk.scene !== sc) return;
    mkSay(mkShopLine("thanks"), "laugh");
    const saved = Math.max(0, (sc.firstAsk || price) - price);
    if (saved) mkHintIn(`👕 New! You bargained ${mkDigits(saved)} off.`, `👕 חָדָשׁ! הוֹרַדְתֶּם ${mkDigits(saved)} בַּמִּקּוּחַ.`);
    else mkHintIn("👕 New!", "👕 חָדָשׁ!");
    sc.step = "browse";
    mkClothCards();
    mkClothDefaultActions();
  });
}
if (typeof mkOpenClothes === "function") {
  var mkOpenClothesPanel = mkOpenClothes; // (the old panel, kept)
  mkOpenClothes = mkOpenClothesShop;
}

// The picture: the shop inside (racks of clothes), the tall mirror with all of me in it, the shopkeeper.
function mkDrawClothesScene(ctx, W, H, now) {
  const sc = mk.scene;
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, "#f6e7d4"); wall.addColorStop(1, "#ead3b4");
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(200,150,110,0.18)"; for (let x = 0; x < W; x += Math.max(18, W / 26)) ctx.fillRect(x, 0, Math.max(6, W / 80), H * 0.8);
  const fy = H * 0.8;
  ctx.fillStyle = "#b07a4a"; ctx.fillRect(0, fy, W, H - fy);
  ctx.strokeStyle = "rgba(90,55,25,0.35)"; ctx.lineWidth = 1; for (let x = 0; x < W; x += Math.max(30, W / 12)) { ctx.beginPath(); ctx.moveTo(x, fy); ctx.lineTo(x, H); ctx.stroke(); }
  // two racks with hanging clothes (behind her)
  const rack = (x0, x1, y, seed) => {
    ctx.strokeStyle = "#8a8f98"; ctx.lineWidth = Math.max(2, W / 250);
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0, fy); ctx.moveTo(x1, y); ctx.lineTo(x1, fy); ctx.stroke();
    const rand = mkRand("rack" + seed), n = 7, step = (x1 - x0) / (n + 1);
    for (let i = 1; i <= n; i++) {
      const cx = x0 + i * step, col = MK_CLOTH_COLORS[Math.floor(rand() * MK_CLOTH_COLORS.length)], sw = step * 0.48, sh = H * 0.16;
      ctx.strokeStyle = "#6a6f78"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, y + 4, 3, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx - sw, y + 8); ctx.lineTo(cx + sw, y + 8); ctx.lineTo(cx + sw * 0.8, y + 8 + sh); ctx.lineTo(cx - sw * 0.8, y + 8 + sh); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(cx - sw * 0.8, y + 8 + sh * 0.7, sw * 1.6, sh * 0.3);
    }
  };
  rack(W * 0.42, W * 0.97, H * 0.12, "a");
  // the tall mirror (left): all of me, in what I picked (or just bought)
  const mx = W * 0.05, my = H * 0.17, mw = W * 0.28, mh = H * 0.62;
  ctx.fillStyle = "#c9b27a"; mkRoundRect(ctx, mx - 6, my - 6, mw + 12, mh + 12, 16); ctx.fill();
  const glass = ctx.createLinearGradient(mx, my, mx + mw, my + mh);
  glass.addColorStop(0, "#eef7fb"); glass.addColorStop(1, "#bcd9e6");
  ctx.fillStyle = glass; mkRoundRect(ctx, mx, my, mw, mh, 12); ctx.fill();
  ctx.save(); mkRoundRect(ctx, mx, my, mw, mh, 12); ctx.clip();
  const look = { ...mkMyLook(), ...(sc.piece ? sc.piece.set : {}), ...(sc.piece ? { dirty: 0 } : {}) };
  try { mkDrawWalker(ctx, mx + mw / 2, my + mh * 0.96, Math.min(mh * 0.88, mw * 1.25), look, "down", null); } catch {}
  ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.beginPath(); ctx.moveTo(mx + mw * 0.15, my); ctx.lineTo(mx + mw * 0.38, my); ctx.lineTo(mx, my + mh * 0.35); ctx.lineTo(mx, my + mh * 0.15); ctx.fill();
  ctx.restore();
  const sparkle = sc.doneAt ? Math.max(0, 1 - (now - sc.doneAt) / 1500) : 0;
  if (sparkle > 0) { const s = Math.min(W * 0.17, H * 0.2); ctx.font = `${Math.round(s * 0.5)}px "Segoe UI Emoji", sans-serif`; ctx.globalAlpha = sparkle; ctx.textAlign = "center"; ctx.fillText("✨", mx + mw * 0.82, my + mh * 0.2); ctx.fillText("✨", mx + mw * 0.2, my + mh * 0.7); ctx.globalAlpha = 1; }
  // the counter and her
  const s = Math.min(W * 0.17, H * 0.2);
  const enter = sc.enterAt ? Math.min(1, (now - sc.enterAt) / 450) : 1;
  const x = W * 0.66 + (1 - enter) * W * 0.5;
  const talk = now < (sc.talkUntil || 0) ? (Math.sin(now / 70) * 0.5 + 0.5) : 0;
  try { mkDrawPortrait(ctx, x, H * 0.47 + Math.sin(now / 700) * s * 0.02, s, sc.person.look, sc.mood || "happy", talk, (Math.floor(now / 100) % 45) === 0); } catch {}
  ctx.fillStyle = "#7a4a2a"; ctx.fillRect(W * 0.42, H * 0.72, W * 0.56, H * 0.1);
  ctx.fillStyle = "#94603a"; ctx.fillRect(W * 0.42, H * 0.7, W * 0.56, H * 0.03);
}
if (typeof mkDrawScene2 === "function") {
  const mkDrawScene2BeforeClothes = mkDrawScene2;
  mkDrawScene2 = function (ctx, W, H, now) {
    if (mk.scene && mk.scene.kind === "clothes") { mkDrawClothesScene(ctx, W, H, now); return true; }
    return mkDrawScene2BeforeClothes(ctx, W, H, now);
  };
}
