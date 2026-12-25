// market-singular.js — MARKET TRADERS: HEBREW THAT TALKS TO ONE PERSON (2026-12-25b). Written by Claude.
// Daniel 2026-12-25: "a lot of times the speech and stuff is in plural when it should be singular. At least for hebrew."
//
// The game's Hebrew used to say אַתֶּם / לָכֶם / לוֹחֲצִים to everyone. Now every Hebrew line that is shown in the market
// goes through mkHeOne(text), which turns it into "you" for ONE person: a boy or a girl (myGender).
// • MK_HE_YOU = words that always mean "you" (אתם, לכם, הגעתם…): [to a boy, to a girl].
// • MK_HE_DO = verbs: [he does, she does, do it! (boy), do it! (girl)]. They change only where they talk to the player:
//   right after אתם ("you are…") or at the start of a sentence / a part of one ("Tap the tree"). "The customers want"
//   stays as it is.
// • A line that is really about many people: put it in MK_HE_KEEP. New text can go on being written with אתם / לוחצים.
// Loaded right after market-game.js; it wraps setBilingual, showToast and mkTwo.

const MK_HE_YOU = {
  "אליכם": ["אֵלֶיךָ", "אֵלַיִךְ"], "לכו": ["לֵךְ", "לְכִי"],
  "אתם": ["אַתָּה", "אַתְּ"], "לכם": ["לְךָ", "לָךְ"], "שלכם": ["שֶׁלְּךָ", "שֶׁלָּךְ"], "משלכם": ["מִשֶּׁלְּךָ", "מִשֶּׁלָּךְ"],
  "אתכם": ["אִתְּךָ", "אִתָּךְ"], "בכם": ["בְּךָ", "בָּךְ"], "עליכם": ["עָלֶיךָ", "עָלַיִךְ"], "בשבילכם": ["בִּשְׁבִילְךָ", "בִּשְׁבִילֵךְ"],
  "הייתם": ["הָיִיתָ", "הָיִית"], "הלכתם": ["הָלַכְתָּ", "הָלַכְתְּ"], "הורדתם": ["הוֹרַדְתָּ", "הוֹרַדְתְּ"], "נתתם": ["נָתַתָּ", "נָתַתְּ"], "רשמתם": ["רָשַׁמְתָּ", "רָשַׁמְתְּ"],
  "קבלתם": ["קִבַּלְתָּ", "קִבַּלְתְּ"], "קיבלתם": ["קִבַּלְתָּ", "קִבַּלְתְּ"], "הפסקתם": ["הִפְסַקְתָּ", "הִפְסַקְתְּ"], "עבדתם": ["עָבַדְתָּ", "עָבַדְתְּ"],
  "הרוחתם": ["הִרְוַחְתָּ", "הִרְוַחְתְּ"], "הרווחתם": ["הִרְוַחְתָּ", "הִרְוַחְתְּ"], "חדשתם": ["חִדַּשְׁתָּ", "חִדַּשְׁתְּ"], "מכרתם": ["מָכַרְתָּ", "מָכַרְתְּ"], "הגעתם": ["הִגַּעְתָּ", "הִגַּעְתְּ"],
  "תהנו": ["תֵּהָנֶה", "תֵּהָנִי"], "תחזרו": ["תַּחֲזֹר", "תַּחְזְרִי"], "תהיו": ["תִּהְיֶה", "תִּהְיִי"], "תבואו": ["תָּבוֹא", "תָּבוֹאִי"], "תסתכלו": ["תִּסְתַּכֵּל", "תִּסְתַּכְּלִי"],
  "בואו": ["בּוֹא", "בּוֹאִי"], "קחו": ["קַח", "קְחִי"], "שבו": ["שֵׁב", "שְׁבִי"], "חכו": ["חַכֵּה", "חַכִּי"], "נסו": ["נַסֵּה", "נַסִּי"],
  "הראו": ["לְהַרְאוֹת", "לְהַרְאוֹת"], "כשרעבים": ["כְּשֶׁתִּהְיֶה רָעֵב", "כְּשֶׁתִּהְיִי רְעֵבָה"], "שרוצים": ["שֶׁתִּרְצֶה", "שֶׁתִּרְצִי"],
};
const MK_HE_DO = {
  // about you: only after אתם (or as a question): no "do it!" form
  "רעבים": ["רָעֵב", "רְעֵבָה"], "שבעים": ["שָׂבֵעַ", "שְׂבֵעָה"], "חדשים": ["חָדָשׁ", "חֲדָשָׁה"], "רוצים": ["רוֹצֶה", "רוֹצָה"], "אוהבים": ["אוֹהֵב", "אוֹהֶבֶת"],
  "צריכים": ["צָרִיךְ", "צְרִיכָה"], "מחברים": ["מְחֻבָּר", "מְחֻבֶּרֶת"], "מחוברים": ["מְחֻבָּר", "מְחֻבֶּרֶת"], "מוכנים": ["מוּכָן", "מוּכָנָה"], "מסודרים": ["מְסֻדָּר", "מְסֻדֶּרֶת"], "מסדרים": ["מְסַדֵּר", "מְסַדֶּרֶת", "סַדֵּר", "סַדְּרִי"],
  "נראים": ["נִרְאֶה", "נִרְאֵית"], "מרושלים": ["מְרֻשָּׁל", "מְרֻשֶּׁלֶת"], "מרשלים": ["מְרֻשָּׁל", "מְרֻשֶּׁלֶת"], "יכולים": ["יָכוֹל", "יְכוֹלָה"],
  // things to do
  "לוחצים": ["לוֹחֵץ", "לוֹחֶצֶת", "לְחַץ", "לַחֲצִי"], "הולכים": ["הוֹלֵךְ", "הוֹלֶכֶת", "לֵךְ", "לְכִי"], "משלמים": ["מְשַׁלֵּם", "מְשַׁלֶּמֶת", "שַׁלֵּם", "שַׁלְּמִי"],
  "קונים": ["קוֹנֶה", "קוֹנָה", "קְנֵה", "קְנִי"], "אוכלים": ["אוֹכֵל", "אוֹכֶלֶת", "תֹּאכַל", "תֹּאכְלִי"], "לוקחים": ["לוֹקֵחַ", "לוֹקַחַת", "קַח", "קְחִי"],
  "מביאים": ["מֵבִיא", "מְבִיאָה", "תָּבִיא", "תָּבִיאִי"], "מוכרים": ["מוֹכֵר", "מוֹכֶרֶת", "מְכֹר", "מִכְרִי"], "סוגרים": ["סוֹגֵר", "סוֹגֶרֶת", "סְגֹר", "סִגְרִי"],
  "מדברים": ["מְדַבֵּר", "מְדַבֶּרֶת", "דַּבֵּר", "דַּבְּרִי"], "שמים": ["שָׂם", "שָׂמָה", "שִׂים", "שִׂימִי"], "מוצאים": ["מוֹצֵא", "מוֹצֵאת", "מְצָא", "מִצְאִי"],
  "חוזרים": ["חוֹזֵר", "חוֹזֶרֶת", "חֲזֹר", "חִזְרִי"], "מחפשים": ["מְחַפֵּשׂ", "מְחַפֶּשֶׂת", "חַפֵּשׂ", "חַפְּשִׂי"], "מחכים": ["מְחַכֶּה", "מְחַכָּה", "חַכֵּה", "חַכִּי"],
  "מחדשים": ["מְחַדֵּשׁ", "מְחַדֶּשֶׁת", "חַדֵּשׁ", "חַדְּשִׁי"], "קוטפים": ["קוֹטֵף", "קוֹטֶפֶת", "קְטֹף", "קִטְפִי"], "ממלאים": ["מְמַלֵּא", "מְמַלֵּאת", "מַלֵּא", "מַלְּאִי"],
  "מבקשים": ["מְבַקֵּשׁ", "מְבַקֶּשֶׁת", "בַּקֵּשׁ", "בַּקְּשִׁי"], "אוספים": ["אוֹסֵף", "אוֹסֶפֶת", "תֶּאֱסֹף", "תַּאַסְפִי"], "שוכרים": ["שׂוֹכֵר", "שׂוֹכֶרֶת", "שְׂכֹר", "שִׂכְרִי"],
  "שואלים": ["שׁוֹאֵל", "שׁוֹאֶלֶת", "שְׁאַל", "שַׁאֲלִי"], "מקשיבים": ["מַקְשִׁיב", "מַקְשִׁיבָה", "תַּקְשִׁיב", "תַּקְשִׁיבִי"], "מאכילים": ["מַאֲכִיל", "מַאֲכִילָה", "תַּאֲכִיל", "תַּאֲכִילִי"],
  "מלטפים": ["מְלַטֵּף", "מְלַטֶּפֶת", "לַטֵּף", "לַטְּפִי"], "אומרים": ["אוֹמֵר", "אוֹמֶרֶת", "תַּגִּיד", "תַּגִּידִי"], "מתקנים": ["מְתַקֵּן", "מְתַקֶּנֶת", "תַּקֵּן", "תַּקְּנִי"],
  "מציעים": ["מַצִּיעַ", "מַצִּיעָה", "תַּצִּיעַ", "תַּצִּיעִי"], "עונים": ["עוֹנֶה", "עוֹנָה", "עֲנֵה", "עֲנִי"], "שומרים": ["שׁוֹמֵר", "שׁוֹמֶרֶת", "שְׁמֹר", "שִׁמְרִי"],
  "מגישים": ["מַגִּישׁ", "מַגִּישָׁה", "תַּגִּישׁ", "תַּגִּישִׁי"], "מסתפרים": ["מִסְתַּפֵּר", "מִסְתַּפֶּרֶת", "תִּסְתַּפֵּר", "תִּסְתַּפְּרִי"], "מרויחים": ["מַרְוִיחַ", "מַרְוִיחָה", "תַּרְוִיחַ", "תַּרְוִיחִי"],
  "מבשלים": ["מְבַשֵּׁל", "מְבַשֶּׁלֶת", "בַּשֵּׁל", "בַּשְּׁלִי"], "שוטפים": ["שׁוֹטֵף", "שׁוֹטֶפֶת", "שְׁטֹף", "שִׁטְפִי"], "מנסים": ["מְנַסֶּה", "מְנַסָּה", "נַסֵּה", "נַסִּי"],
  "מברכים": ["מְבָרֵךְ", "מְבָרֶכֶת", "בָּרֵךְ", "בָּרְכִי"], "רושמים": ["רוֹשֵׁם", "רוֹשֶׁמֶת", "רְשֹׁם", "רִשְׁמִי"], "שולחים": ["שׁוֹלֵחַ", "שׁוֹלַחַת", "שְׁלַח", "שִׁלְחִי"],
  "מזמינים": ["מַזְמִין", "מַזְמִינָה", "תַּזְמִין", "תַּזְמִינִי"], "מכבסים": ["מְכַבֵּס", "מְכַבֶּסֶת", "כַּבֵּס", "כַּבְּסִי"], "בוחרים": ["בּוֹחֵר", "בּוֹחֶרֶת", "בְּחַר", "בַּחֲרִי"],
  "מקבלים": ["מְקַבֵּל", "מְקַבֶּלֶת", "תְּקַבֵּל", "תְּקַבְּלִי"], "מוסרים": ["מוֹסֵר", "מוֹסֶרֶת", "מְסֹר", "מִסְרִי"], "נותנים": ["נוֹתֵן", "נוֹתֶנֶת", "תֵּן", "תְּנִי"],
  "פותחים": ["פּוֹתֵחַ", "פּוֹתַחַת", "פְּתַח", "פִּתְחִי"], "רואים": ["רוֹאֶה", "רוֹאָה", "תִּרְאֶה", "תִּרְאִי"], "נכנסים": ["נִכְנָס", "נִכְנֶסֶת", "תִּכָּנֵס", "תִּכָּנְסִי"],
  "מתמקחים": ["מִתְמַקֵּחַ", "מִתְמַקַּחַת", "תִּתְמַקֵּחַ", "תִּתְמַקְּחִי"], "חוסכים": ["חוֹסֵךְ", "חוֹסֶכֶת", "חֲסֹךְ", "חִסְכִי"], "מטילים": ["מְטַיֵּל", "מְטַיֶּלֶת", "טַיֵּל", "טַיְּלִי"], "מטיילים": ["מְטַיֵּל", "מְטַיֶּלֶת", "טַיֵּל", "טַיְּלִי"],
  "כורתים": ["כּוֹרֵת", "כּוֹרֶתֶת", "כְּרֹת", "כִּרְתִי"], "מסתכלים": ["מִסְתַּכֵּל", "מִסְתַּכֶּלֶת", "תִּסְתַּכֵּל", "תִּסְתַּכְּלִי"], "זוכרים": ["זוֹכֵר", "זוֹכֶרֶת", "זְכֹר", "זִכְרִי"],
  "מצלצלים": ["מְצַלְצֵל", "מְצַלְצֶלֶת", "צַלְצֵל", "צַלְצְלִי"], "קוראים": ["קוֹרֵא", "קוֹרֵאת", "קְרָא", "קִרְאִי"], "מחליפים": ["מַחְלִיף", "מַחְלִיפָה", "תַּחְלִיף", "תַּחְלִיפִי"],
  "מרוקנים": ["מְרוֹקֵן", "מְרוֹקֶנֶת", "רוֹקֵן", "רוֹקְנִי"], "מקשטים": ["מְקַשֵּׁט", "מְקַשֶּׁטֶת", "קַשֵּׁט", "קַשְּׁטִי"], "מודדים": ["מוֹדֵד", "מוֹדֶדֶת", "מְדֹד", "מִדְדִי"],
  "גוררים": ["גּוֹרֵר", "גּוֹרֶרֶת", "גְּרֹר", "גִּרְרִי"], "כותבים": ["כּוֹתֵב", "כּוֹתֶבֶת", "כְּתֹב", "כִּתְבִי"], "עולים": ["עוֹלֶה", "עוֹלָה", "עֲלֵה", "עֲלִי"], "מכינים": ["מֵכִין", "מְכִינָה", "תָּכִין", "תָּכִינִי"],
  "עובדים": ["עוֹבֵד", "עוֹבֶדֶת", "עֲבֹד", "עִבְדִי"], "מתחילים": ["מַתְחִיל", "מַתְחִילָה", "תַּתְחִיל", "תַּתְחִילִי"], "נוסעים": ["נוֹסֵעַ", "נוֹסַעַת", "סַע", "סְעִי"], "מפסיקים": ["מַפְסִיק", "מַפְסִיקָה", "תַּפְסִיק", "תַּפְסִיקִי"],
  "מסכימים": ["מַסְכִּים", "מַסְכִּימָה"], "עושים": ["עוֹשֶׂה", "עוֹשָׂה"], "חוטבים": ["חוֹטֵב", "חוֹטֶבֶת", "חֲטֹב", "חִטְבִי"], "מפנים": ["מְפַנֶּה", "מְפַנָּה", "פַּנֵּה", "פַּנִּי"],
};
// Lines that stay exactly as they are (they are about more than one person, or about "how one does it").
const MK_HE_KEEP = /^[^א-ת]*(?:קוטפים|אוספים|ממלאים|חוטבים|מרימים|אוכלים|מחליפים)[!…]/; // (without nikud)
// Whole pieces that need their own words: [what it says, to a boy, to a girl].
const MK_HE_PIECES = [
  ["אֶתְכֶם", "אוֹתְךָ", "אוֹתָךְ"], // (not אִתְּכֶם = with you)
  ["הוֹלְכִים לְאַט וְאִי", "אַתָּה הוֹלֵךְ לְאַט, וְאִי", "אַתְּ הוֹלֶכֶת לְאַט, וְאִי"],
  ["רְעֵבִים מְאוֹד!", "אַתָּה מְאוֹד רָעֵב!", "אַתְּ מְאוֹד רְעֵבָה!"],
  ["עַד שֶׁתִּרְאוּ מְסֻדָּרִים", "עַד שֶׁתֵּרָאֶה מְסֻדָּר", "עַד שֶׁתֵּרָאִי מְסֻדֶּרֶת"],
  ["נִרְאִים מְרֻשָּׁלִים", "אַתָּה נִרְאֶה מְרֻשָּׁל", "אַתְּ נִרְאֵית מְרֻשֶּׁלֶת"],
  ["נִרְאִים מְצֻיָּן", "נִרְאֶה מְצֻיָּן", "נִרְאֵית מְצֻיָּן"],
];

const MK_HE_FEEL = /^(?:קדם|קודם|אז|ואז|עכשו|עכשיו|ועכשו|ועכשיו|בינתים|בינתיים|אחר|ואחר|כך|פשוט|שוב|או|יאללה|יאלה|הנה|ורק|רק|גם|מאוד|מאד|כבר|מדי)$/;
function mkHePlain(w) { return w.replace(/[֑-ׇ]/g, ""); }
function mkHePre(pre, form) {
  if (pre !== "ו") return (pre === "כש" ? "כְּשֶׁ" : "שֶׁ") + form;
  const soft = form.normalize("NFC").replace(/^([בגדכפת])([ְ-ֻ]*)ּ/, "$1$2");
  const v = (soft.match(/^[א-ת][ׁׂ]?([ְ-ֻ])/) || [])[1];
  return (v === "ֲ" ? "וַ" : v === "ֱ" ? "וֶ" : v === "ְ" || /^[במפ]/.test(soft) ? "וּ" : "וְ") + soft;
}
const mkHeSeen = new Map();
function mkHeOne(text, fem = typeof myGender !== "undefined" && myGender === "f", light = false) {
  if (typeof text !== "string" || !/[א-ת]/.test(text)) return text;
  text = text.normalize("NFC"); // (nikud always in the same order, so whole pieces can be found)
  const key = (fem ? "f" : "m") + (light ? "l" : "") + text;
  if (mkHeSeen.has(key)) return mkHeSeen.get(key);
  let out = (/[^\sא-ת֑-ׇ]/.test(text[0]) && MK_HE_KEEP.test(mkHePlain(text))) ? text : mkHeTurn(text, fem ? 1 : 0, light);
  if (mkHeSeen.size > 1500) mkHeSeen.clear();
  mkHeSeen.set(key, out);
  return out;
}
let mkHePiecesNfc = null;
function mkHePieces() { return mkHePiecesNfc || (mkHePiecesNfc = MK_HE_PIECES.map((p) => p.map((x) => x.normalize("NFC")))); }
function mkHeTurn(text, g, light) {
  const nikud = /[ְ-ׇ]/.test(text);
  const kept = []; // (finished pieces wait here, so the rest doesn't change them again)
  for (const [from, m, f] of mkHePieces()) if (text.includes(from)) { text = text.split(from).join(String.fromCharCode(0xE000 + kept.length)); kept.push(g ? f : m); }
  // mode: "start" = a sentence (or a part of one) starts here; "you" = after אתם; "do" = after a "do it!"; "" = in the middle
  let mode = "start", did = "";
  const out = text.replace(/([א-ת][א-ת֑-ׇ]*)|([.!?:;,(\n…·=]|[^\sא-ת֑-ׇ])/g, (all, word, mark, at) => {
    if (!word) {
      if (/[.!?:;\n…·=(]/.test(mark)) { mode = "start"; if (mark !== "(") did = ""; }
      else if (mark === ",") mode = did === "you" ? "you" : "start";
      else if (/[\d%}₪"'׳A-Za-z\uE000-\uE0FF-]/.test(mark)) { if (mode === "start") mode = ""; }
      return all;
    }
    const w = mkHePlain(word); if (w === "אתם" && word.includes("אִ")) { mode = ""; return all; } // (אִתָּם = with them)
    if (w === "שבו" && word.includes("ָ")) return all; // (they came back)
    const give = (form) => (nikud ? form : mkHePlain(form));
    let pre = "", base = w;
    if (!MK_HE_YOU[w] && !MK_HE_DO[w]) for (const p of ["כש", "ו", "ש"]) if (w.startsWith(p) && (MK_HE_YOU[w.slice(p.length)] || MK_HE_DO[w.slice(p.length)])) { pre = p; base = w.slice(p.length); break; }
    const dress = (form) => give(pre ? mkHePre(pre, form) : form);
    if (MK_HE_YOU[base]) { if (base === "אתם" || base === "תהיו") { mode = "you"; did = "you"; } else if (mode === "start") mode = ""; return dress(MK_HE_YOU[base][g]); }
    const V = light ? null : MK_HE_DO[base], next = text.slice(at + word.length);
    if ((base === "משלמים" && mode !== "you" && !/^(?: שכירות|:| על העבודה)/.test(mkHePlain(next))) || (base === "קוראים" && /^ ל[יו]/.test(mkHePlain(next)))) { mode = ""; return all; }
    if (V) {
      if (mode === "you" || (pre === "ו" && did === "you")) { did = "you"; mode = ""; return dress(V[g]); }
      if (mode === "start" || (pre === "ו" && did === "do") || mode === "or") {
        if (V[2] && pre !== "ש" && pre !== "כש") { did = "do"; mode = ""; return dress(V[2 + g]); }
        if (!V[2] && mode === "start" && /^\S*\s*\?/.test(next)) { mode = ""; return dress(V[g]); }
      }
      mode = "";
      return all;
    }
    if (w === "או" && did === "do") { mode = "or"; return all; }
    if (MK_HE_FEEL.test(w) && mode) return all;
    mode = "";
    return all;
  });
  return out.replace(/[\uE000-\uE0FF]/g, (c) => kept[c.charCodeAt(0) - 0xE000]);
}

// ---------- "They" = the one person I'm standing in front of ----------
// While I talk to someone (mk.scene.person), "what do they want?" is about him or her: [they, he, she].
const MK_HE_THEM = [
  ["מָה שֶׁהִזְמִינוּ", "מָה שֶׁהוּא הִזְמִין", "מָה שֶׁהִיא הִזְמִינָה"],
  ["הֵם הִזְמִינוּ", "הוּא הִזְמִין", "הִיא הִזְמִינָה"], ["הֵם רוֹצִים", "הוּא רוֹצֶה", "הִיא רוֹצָה"], ["הֵם קוֹנִים", "הוּא קוֹנֶה", "הִיא קוֹנָה"],
  ["הֵם לֹא קוֹנִים", "הוּא לֹא קוֹנֶה", "הִיא לֹא קוֹנָה"], ["הֵם יַצִּיעוּ", "הוּא יַצִּיעַ", "הִיא תַּצִּיעַ"], ["הֵם אוֹהֲבִים", "הוּא אוֹהֵב", "הִיא אוֹהֶבֶת"],
  ["הֵם צְרִיכִים", "הוּא צָרִיךְ", "הִיא צְרִיכָה"], ["= מְשַׁלְּמִים יוֹתֵר", "= הוּא מְשַׁלֵּם יוֹתֵר", "= הִיא מְשַׁלֶּמֶת יוֹתֵר"],
  ["רוֹצִים לִקְנוֹת", "הוּא רוֹצֶה לִקְנוֹת", "הִיא רוֹצָה לִקְנוֹת"], ["שֶׁלָּהֶם", "שֶׁלּוֹ", "שֶׁלָּהּ"], ["לָהֶם", "לוֹ", "לָהּ"], ["אִתָּם", "אִתּוֹ", "אִתָּהּ"],
];
for (const row of MK_HE_THEM) row.forEach((x, i) => { row[i] = x.normalize("NFC"); });
function mkHeThem(text, look) {
  if (!look || typeof text !== "string") return text;
  text = text.normalize("NFC");
  for (const [they, he, she] of MK_HE_THEM) if (text.includes(they)) text = text.split(they).join(look.g === "f" ? she : he);
  return text;
}
function mkHeShow(text) {
  const p = mk.scene && mk.scene.person;
  return mkHeOne(p && p.look ? mkHeThem(text, p.look) : text);
}

// ---------- Every Hebrew line in the market goes through it ----------
if (typeof setBilingual === "function") {
  const setBilingualBeforeOne = setBilingual;
  setBilingual = function (element, english, hebrew) { return setBilingualBeforeOne(element, english, mk.on && hebrew ? mkHeShow(hebrew) : hebrew); };
}
if (typeof showToast === "function") {
  const showToastBeforeOne = showToast;
  showToast = function (english, hebrew) { return showToastBeforeOne(english, mk.on && hebrew ? mkHeShow(hebrew) : hebrew); };
}
// (the small translation under what people say, in the English and German courses)
if (typeof mkTwo === "function") {
  const mkTwoBeforeOne = mkTwo;
  mkTwo = function (el, line, opts) { return mkTwoBeforeOne(el, line && line.n && mkGlossLang() === "he" ? { ...line, n: mkHeOne(line.n, undefined, true) } : line, opts); };
}
