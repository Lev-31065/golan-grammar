// market-quarter.js — MARKET TRADERS: THE JEWISH QUARTER, a new Old City neighborhood (2026-12-25c). Written by Claude.
// Daniel: "you should build another very cool neighborhood in the old city" + "a lot of random neighborhood of non
// rentable houses" (for the 🛵 delivery job later).
//
// It stands below the Old City's covered souk, where only rooftops were (x 0–35, y 20–38 of Jerusalem's big place), so
// the map did not grow. Ways in: three arches from the souk, and the front paths of the Nachlaot lane on the right.
//   • Hurva Square: the domed synagogue, a fountain, olive trees, benches.   • The Cardo: a Roman street with columns.
//   • 4 streets of houses, 21 front doors with numbers: z.homes = [{ id: "jq-1", no, street, x, y (where you stand),
//     box, person }]. Nobody can rent them. Tap a house → walk to its door, knock, and talk to whoever lives there.

const MKQ = {
  area: { x: 0, y: 20, w: 36, h: 19 },
  gates: [[6, 2], [15, 3], [25, 2]], // the arches from the souk: x, width (y 20–22)
  streets: {
    yehudim: ["רְחוֹב הַיְּהוּדִים", "Jewish Quarter Street"],
    tiferet: ["רְחוֹב תִּפְאֶרֶת יִשְׂרָאֵל", "Tiferet Yisrael Street"],
    karaim: ["רְחוֹב הַקָּרָאִים", "Karaites Street"],
    or: ["רְחוֹב אוֹר הַחַיִּים", "Or HaChaim Street"],
  },
  // [street, y of the roof, [x, width]…]: each house is 3 rows deep, its door faces down
  rows: [
    ["yehudim", 20, [[0, 3], [3, 3], [8, 4], [12, 3], [18, 4], [22, 3], [27, 5]]],
    ["tiferet", 25, [[7, 3], [10, 3], [26, 4], [30, 4]]],
    ["karaim", 30, [[7, 3], [10, 3], [26, 4], [30, 4]]],
    ["or", 35, [[7, 3], [10, 3], [14, 5], [20, 5], [26, 4], [30, 4]]],
  ],
  hurva: [16, 25, 7, 5],
  signs: [["yehudim", 8, 20], ["yehudim", 27, 20], ["tiferet", 10, 25], ["tiferet", 30, 25], ["karaim", 10, 30], ["karaim", 30, 30], ["or", 14, 35], ["or", 30, 35]],
  away: 0.2,            // how often nobody is home (each door, each day)
  asleep: [23, 6.5],    // the hours when everyone sleeps
};

// Who lives there, in the order of the house numbers: name, girl / boy, age, and what they say
// ([Hebrew, English, Hebrew to a girl]). Everyone also says a few of the lines below (MKQ_TALK).
const MKQ_PEOPLE = [
  [["חַנָּה", "Hana"], "f", "old", [["אֲנִי גָּרָה בַּבַּיִת הַזֶּה חֲמִשִּׁים שָׁנָה.", "I've lived in this house for fifty years."], ["רֵיחַ טוֹב, נָכוֹן? אֲנִי אוֹפָה חַלּוֹת.", "Smells good, right? I'm baking challahs."]]],
  [["דָּוִד", "David"], "m", "adult", [["אֲנִי מוֹרֶה לְהִיסְטוֹרְיָה. פֹּה כָּל אֶבֶן הִיא שִׁעוּר!", "I'm a history teacher. Here every stone is a lesson!"], ["מִתַּחַת לַבַּיִת שֶׁלִּי מָצְאוּ קִיר עַתִּיק.", "They found an ancient wall under my house."]]],
  [["נֹעָה", "Noa"], "f", "teen", [["אִמָּא לֹא בַּבַּיִת, אֲבָל אֲנִי פֹּה!", "Mom isn't home, but I'm here!"], ["אֲנִי לוֹמֶדֶת לְנַגֵּן בְּגִיטָרָה. הַשְּׁכֵנִים לֹא שְׂמֵחִים.", "I'm learning to play the guitar. The neighbors aren't happy."]]],
  [["יַעֲקֹב", "Yaakov"], "m", "old", [["לְאַט, לְאַט. אֲנִי כְּבָר בֶּן שְׁמוֹנִים!", "Slowly, slowly. I'm already eighty!"], ["פַּעַם כָּל הַיְּלָדִים שִׂחֲקוּ פֹּה כַּדּוּרֶגֶל.", "Once, all the children played soccer here."]]],
  [["רִבְקָה", "Rivka"], "f", "adult", [["יֵשׁ לִי שִׁשָּׁה יְלָדִים. אַף פַּעַם לֹא שֶׁקֶט פֹּה!", "I have six children. It's never quiet here!"], ["מִישֶׁהוּ רָאָה אֶת הַנַּעַל הַשְּׁנִיָּה?", "Has anybody seen the other shoe?"]]],
  [["אוּרִי", "Uri"], "m", "adult", [["אֲנִי צַיָּר. הָאוֹר בִּירוּשָׁלַיִם מְיֻחָד.", "I'm a painter. The light in Jerusalem is special."], ["סְלִיחָה עַל הַיָּדַיִם, זֶה צֶבַע כָּחֹל.", "Sorry about my hands, it's blue paint."]]],
  [["שׁוֹשַׁנָּה", "Shoshana"], "f", "old", [["אֲנִי מַשְׁקָה אֶת הַפְּרָחִים כָּל בֹּקֶר.", "I water the flowers every morning."], ["הֶחָתוּל הַזֶּה לֹא שֶׁלִּי, אֲבָל הוּא אוֹכֵל פֹּה.", "That cat isn't mine, but he eats here."]]],
  [["אַבְרָהָם", "Avraham"], "m", "adult", [["אֲנִי סוֹפֵר סְתָ״ם. אֲנִי כּוֹתֵב בְּנוֹצָה!", "I'm a Torah scribe. I write with a feather!"], ["אוֹת אַחַת לֹא נְכוֹנָה, וּמַתְחִילִים מֵהַתְחָלָה.", "One wrong letter, and you start over."]]],
  [["תָּמָר", "Tamar"], "f", "adult", [["אֲנִי אַרְכֵאוֹלוֹגִית. אֲנִי עוֹבֶדֶת בַּקַּרְדּוֹ.", "I'm an archaeologist. I work at the Cardo."], ["הַקַּרְדּוֹ הָיָה הָרְחוֹב הָרָאשִׁי לִפְנֵי אֶלֶף וַחֲמֵשׁ מֵאוֹת שָׁנָה.", "The Cardo was the main street fifteen hundred years ago."]]],
  [["אֵיתָן", "Eitan"], "m", "teen", [["רֶגַע, אֲנִי בְּאֶמְצַע מִשְׂחָק!", "One second, I'm in the middle of a game!"], ["אַתָּה יוֹדֵעַ לִפְתֹּר מָתֵמָטִיקָה? אֲנִי צָרִיךְ עֶזְרָה.", "Can you do math? I need help.", "אַתְּ יוֹדַעַת לִפְתֹּר מָתֵמָטִיקָה? אֲנִי צָרִיךְ עֶזְרָה."]]],
  [["לֵאָה", "Leah"], "f", "adult", [["אֲנִי תּוֹפֶרֶת וִילוֹנוֹת וּמַפּוֹת.", "I sew curtains and tablecloths."], ["הַבַּד מֵהַחֲנוּת בְּאַגְרִיפָּס הֲכִי יָפֶה.", "The fabric from the shop on Agripas is the nicest."]]],
  [["מֹשֶׁה", "Moshe"], "m", "old", [["אֲנִי מְנַגֵּן בְּעוּד. בָּעֶרֶב שׁוֹמְעִים אוֹתִי מֵהַגַּג.", "I play the oud. In the evening you can hear me from the roof."], ["מוּזִיקָה טוֹבָה צְרִיכָה זְמַן, כְּמוֹ קָפֶה.", "Good music needs time, like coffee."]]],
  [["אֶסְתֵּר", "Esther"], "f", "old", [["אֲנִי מְבַשֶּׁלֶת מָרָק. הַסּוֹד הוּא הַרְבֵּה לִימוֹן.", "I'm cooking soup. The secret is lots of lemon."], ["הַנְּכָדִים שֶׁלִּי בָּאִים הַיּוֹם!", "My grandchildren are coming today!"]]],
  [["דָּנִי", "Danny"], "m", "adult", [["אֲנִי רוֹפֵא. סוֹף סוֹף יוֹם חֹפֶשׁ!", "I'm a doctor. Finally a day off!"], ["לִשְׁתּוֹת מַיִם וְלָלֶכֶת בָּרֶגֶל. זֶה כָּל הַסּוֹד.", "Drink water and walk. That's the whole secret."]]],
  [["מִרְיָם", "Miriam"], "f", "adult", [["אֲנִי אוֹפָה עוּגוֹת לַמִּסְעָדוֹת בַּשּׁוּק.", "I bake cakes for the restaurants at the market."], ["עוּגַת שׁוֹקוֹלָד בַּתַּנּוּר! אָסוּר לִפְתֹּחַ.", "There's a chocolate cake in the oven! No opening it."]]],
  [["יוֹנָתָן", "Yonatan"], "m", "adult", [["עָבַרְנוּ לְפֹה רַק לִפְנֵי שָׁבוּעַ. הַכֹּל בְּאַרְגָּזִים!", "We moved here only a week ago. Everything's in boxes!"], ["אֵיפֹה קוֹנִים פֹּה רָהִיטִים טוֹבִים?", "Where do you buy good furniture around here?"]]],
  [["הָדַס", "Hadas"], "f", "teen", [["אֲנִי מְצַלֶּמֶת אֶת הַסִּמְטָאוֹת. אֵיזֶה דֶּלֶת יָפָה!", "I take pictures of the alleys. What a beautiful door!"], ["הַתְּמוּנָה הֲכִי יָפָה הִיא בַּשְּׁקִיעָה.", "The best picture is at sunset."]]],
  [["שִׁמְעוֹן", "Shimon"], "m", "old", [["אֲנִי מְתַקֵּן שְׁעוֹנִים. אֲצְלִי תָּמִיד יוֹדְעִים מָה הַשָּׁעָה.", "I fix watches. At my place we always know what time it is."], ["הַשָּׁעוֹן הַזֶּה בֶּן מֵאָה שָׁנָה, וְהוּא עוֹבֵד!", "This clock is a hundred years old, and it works!"]]],
  [["יָעֵל", "Yael"], "f", "adult", [["שֶׁקֶט, בְּבַקָּשָׁה, הַתִּינוֹק יָשֵׁן.", "Quiet, please, the baby is sleeping."], ["הוּא כָּל כָּךְ מָתוֹק כְּשֶׁהוּא יָשֵׁן!", "He's so sweet when he's asleep!"]]],
  [["אָרִיאֵל", "Ariel"], "m", "adult", [["אֲנִי נַגָּר. אֶת הַדֶּלֶת הַזֹּאת בָּנִיתִי לְבַד.", "I'm a carpenter. I built this door myself."], ["עֵץ זַיִת הוּא הֲכִי חָזָק וְהֲכִי יָפֶה.", "Olive wood is the strongest and the most beautiful."]]],
  [["נָעֳמִי", "Naomi"], "f", "old", [["מֵהַגַּג שֶׁלִּי רוֹאִים אֶת הַר הַזֵּיתִים.", "From my roof you can see the Mount of Olives."], ["כְּשֶׁהָיִיתִי יַלְדָּה, שָׁאַבְנוּ מַיִם מֵהַבּוֹר.", "When I was a girl, we drew water from the cistern."]]],
];
const MKQ_TALK = [
  ["שָׁלוֹם! לֹא חִכִּיתִי לְאוֹרְחִים, אֲבָל אֵיזֶה כֵּיף!", "Hello! I wasn't expecting guests, but how nice!"],
  ["אַתָּה חָדָשׁ בַּשְּׁכוּנָה?", "Are you new in the neighborhood?", "אַתְּ חֲדָשָׁה בַּשְּׁכוּנָה?"],
  ["רוֹצֶה כּוֹס מַיִם? חַם בַּחוּץ.", "Want a glass of water? It's hot outside.", "רוֹצָה כּוֹס מַיִם? חַם בַּחוּץ."],
  ["הָיִיתָ כְּבָר בְּכִכַּר הַחֻרְבָּה? יֵשׁ שָׁם כִּפָּה לְבָנָה וּגְדוֹלָה.", "Have you been to Hurva Square yet? There's a big white dome there.", "הָיִית כְּבָר בְּכִכַּר הַחֻרְבָּה? יֵשׁ שָׁם כִּפָּה לְבָנָה וּגְדוֹלָה."],
  ["הַשְּׁכֵנִים פֹּה כְּמוֹ מִשְׁפָּחָה.", "The neighbors here are like family."],
  ["אֲנִי צָרִיךְ לָלֶכֶת לַשּׁוּק, אֲבָל אֵין לִי כּוֹחַ.", "I need to go to the market, but I don't have the energy.", null, "אֲנִי צְרִיכָה לָלֶכֶת לַשּׁוּק, אֲבָל אֵין לִי כּוֹחַ."],
  ["תּוֹדָה שֶׁבָּאתָ! תִּדְפֹּק שׁוּב מָתַי שֶׁתִּרְצֶה.", "Thanks for coming! Knock again whenever you like.", "תּוֹדָה שֶׁבָּאת! תִּדְפְּקִי שׁוּב מָתַי שֶׁתִּרְצִי."],
  ["אֵין פֹּה מְכוֹנִיּוֹת, רַק מַדְרֵגוֹת וַחֲתוּלִים.", "There are no cars here, only stairs and cats."],
];
const MKQ_WHO = ["מִי שָׁם?", "Who's there?"];

// ---------- The place's name, and the people standing around ----------

MK_COUNTRIES.il.zones.quarter = ["הָרֹבַע הַיְּהוּדִי", "The Jewish Quarter"];
MK_ZONE_ICONS.quarter = "🕍";
if (MK_PEOPLE.il && MK_PEOPLE.il.street) MK_PEOPLE.il.street.push(
  { id: "hurva-potter", zone: "quarter", name: ["גִּילָה", "Gila"],
    look: { g: "f", age: "adult", skin: "s3", hair: "curly", hairColor: "red", beard: "none", hat: "none", glasses: true, shirt: "#2a6f9a", apron: "#e9dcc0", extra: "necklace" },
    lines: { chat: [
      ["אֲנִי עוֹשָׂה אֶת הַמִּסְפָּרִים הַכְּחֻלִּים שֶׁעַל הַבָּתִּים.", "I make the blue numbers on the houses."],
      ["לְכָל בַּיִת פֹּה יֵשׁ מִסְפָּר. מֵאֶחָד עַד עֶשְׂרִים וְאֶחָד!", "Every house here has a number. From one to twenty-one!"],
      ["אֶפְשָׁר לִדְפֹּק עַל הַדְּלָתוֹת. הָאֲנָשִׁים פֹּה נֶחְמָדִים.", "You can knock on the doors. The people here are nice."],
      ["הַקֵּרָמִיקָה צְרִיכָה לִהְיוֹת בַּתַּנּוּר לַיְלָה שָׁלֵם.", "The ceramics need to be in the oven a whole night."],
    ] } },
  { id: "cardo-kid", zone: "quarter", name: ["אֲבִיגַיִל", "Avigail"],
    look: { g: "f", age: "teen", skin: "s2", hair: "ponytail", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#e9c46a", apron: null, extra: "none" },
    lines: { chat: [
      ["אֲנִי סוֹפֶרֶת עַמּוּדִים. תָּמִיד יוֹצֵא לִי מִסְפָּר אַחֵר!", "I'm counting columns. I always get a different number!"],
      ["לִפְנֵי הַרְבֵּה שָׁנִים הָיוּ פֹּה חֲנוּיוֹת שֶׁל רוֹמָאִים.", "Many years ago there were Roman shops here."],
      ["בּוֹא נְשַׂחֵק מַחְבּוֹאִים בֵּין הָעַמּוּדִים!", "Let's play hide and seek between the columns!", "בּוֹאִי נְשַׂחֵק מַחְבּוֹאִים בֵּין הָעַמּוּדִים!"],
      ["אָחִי הַקָּטָן מִתְחַבֵּא. אֲבָל רוֹאִים לוֹ אֶת הָרַגְלַיִם.", "My little brother is hiding. But you can see his feet."],
    ] } },
);

// ---------- Building it (market-map.js mkmNachlaotLane calls it) ----------

function mkmQuarter(B, J) {
  const z = B.z, A = MKQ.area, bottom = A.y + A.h;
  const town = z.areas.find((a) => a.id === "town");
  if (town) town.nameH = A.y; // (the big map writes "The Old City" above the quarter, not on top of its name)
  z.areas.push({ id: "quarter", ...A, theme: town && town.theme, over: true });
  B.solid(0, 23, 1, 16); B.thing("edge", 0, 23, 1, 16, { side: "left" });
  // the arches from the souk
  for (const [x, w] of MKQ.gates) { B.thing("passage", x, 20, w, 3, { face: 2, lantern: true, wide: w > 2 }); B.noFind(x, 20, w, 3); }
  // the houses
  z.homes = [];
  let no = 0;
  for (const [street, y, list] of MKQ.rows) for (const [x, w] of list) {
    const door = x + (w >> 1), who = MKQ_PEOPLE[no % MKQ_PEOPLE.length];
    no++;
    B.block("qhouse", x, y, w, 3, { face: 2, tone: (no * 3 + 1) % 5, red: no % 6 === 2, no, door });
    B.noFind(x, y + 3, w, 1);
    z.homes.push({ id: "jq-" + no, no, street, x: door, y: y + 3, box: [x, y, w, 3], who });
  }
  for (const [street, x, y] of MKQ.signs) B.thing("qsign", x, y, 1, 3, { text: MKQ.streets[street][0] });
  // Hurva Square
  const [hx, hy, hw, hh] = MKQ.hurva;
  B.ground("promenade", [14, 30, 11, 5]);
  B.block("hurva", hx, hy, hw, hh, {});
  B.noFind(hx, hy + hh, hw, 1);
  B.block("fountain", 18, 32, 2, 2, { look: "il" });
  B.prop("olivepot", 14, 30); B.prop("olivepot", 24, 30);
  B.prop("bench", 15, 33, { w2: true }); B.prop("bench", 22, 33, { w2: true });
  B.prop("lamppost", 14, 26); B.prop("lamppost", 24, 26);
  B.prop("planter", 15, 28); B.prop("planter", 23, 28);
  // the Cardo: columns on both sides, a stone beam over its start
  for (let y = 26; y <= 35; y += 3) { B.block("qcolumn", 1, y, 1, 1, { broken: y === 32 }); B.block("qcolumn", 5, y, 1, 1, { broken: y === 35 }); }
  B.thing("qbeam", 1, 26, 5, 1, {});
  B.prop("ceramics", 3, 37);
  // little things
  B.prop("olivepot", 33, 23); B.prop("sheshbesh", 13, 30);
  B.deco("catbowl", 25, 34); B.deco("drain", 4, 24); B.deco("leaves", 20, 23); B.deco("drain", 29, 29); B.deco("leaves", 9, 34); B.deco("drain", 34, 32);
  for (const [x, y] of [[4.5, 23.2], [11.5, 23.2], [21.5, 23.2], [29.5, 23.2], [14.5, 25.6], [24.5, 25.6], [9.8, 28.2], [30, 28.2], [9.8, 33.2], [30, 33.2], [19.5, 31.2], [3.3, 30], [3.3, 35], [12.5, 38.2], [25.4, 38.2], [34.5, 30], [34.5, 36]]) B.lamp(x, y);
  z.people.push([21, 31, "quarter"], [3, 29, "quarter"]);
  z.petSpots.push([24, 32, "quarter-0"]);
}

// ---------- Drawing ----------

function mkmQHouse(ctx, th, R) {
  const t = MK.tile, rand = mkRand("qhouse" + th.no), look = "jstone";
  const x = th.x * t, y = th.y * t, w = th.w * t, base = (th.y + th.h) * t, faceH = th.face * t, top = base - faceH;
  const wall = R.S.walls[th.tone % R.S.walls.length];
  mkmRoof(ctx, x, y, w, top - y, th, R, rand, wall);
  mkmWallFace(ctx, x, top, w, faceH, wall, look, rand);
  ctx.fillStyle = mkmMix(wall, "#ffffff", 0.3); ctx.fillRect(x, top, w, 5);
  ctx.fillStyle = "rgba(40,25,15,0.28)"; ctx.fillRect(x, top + 5, w, 3);
  ctx.fillStyle = "rgba(40,25,15,0.3)"; ctx.fillRect(x + w - 1.5, top, 1.5, faceH);
  // the door, in the middle of its square, under an arch of big stones
  const dw = t * 0.56, dh = t * 1.12, cx = (th.door + 0.5) * t, dx = cx - dw / 2;
  const cols = ["#2f6f9a", "#3a7d5c", "#8a4a2a", "#a23b3b", "#4a5f9a", "#6a4a2a"];
  ctx.strokeStyle = mkmMix(wall, "#ffffff", 0.4); ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(dx - 5, base); ctx.lineTo(dx - 5, base - dh + dw / 2); ctx.arc(cx, base - dh + dw / 2, dw / 2 + 5, Math.PI, 0); ctx.lineTo(dx + dw + 5, base); ctx.stroke();
  mkmDoor(ctx, dx, base - dh, dw, dh - 3, cols[th.no % cols.length], look, rand);
  // windows on both sides
  const ww = t * 0.36, wh = t * 0.56, wy = base - t * 1.25;
  for (const wx of [x + t * 0.5 - ww / 2, x + w - t * 0.5 - ww / 2]) mkmWindow(ctx, wx, wy, ww, wh, look, R, rand, { wall, grille: rand() < 0.4, shutters: true, flowers: rand() < 0.6 });
  // the house number on a blue ceramic tile over the door
  const s = t * 0.46, sy = base - dh - s - 9;
  ctx.fillStyle = "#ffffff"; mkRoundRect(ctx, cx - s * 0.6, sy, s * 1.2, s, 4); ctx.fill();
  ctx.fillStyle = "#1f5fa8"; mkRoundRect(ctx, cx - s * 0.6 + 2, sy + 2, s * 1.2 - 4, s - 4, 3); ctx.fill();
  ctx.fillStyle = "#ffffff"; ctx.font = `800 ${Math.round(s * 0.78)}px Rubik, "Segoe UI", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(String(th.no), cx, sy + s * 0.55);
  ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
  mkmWallLamp(ctx, cx + dw / 2 + 11, base - dh + 2);
  mkmPot(ctx, cx - dw / 2 - 13, base + 2, 14, th.no % 2 ? "blue" : "terra", rand);
  if (rand() < 0.55) mkmBougainvillea(ctx, x + (rand() < 0.5 ? 0 : w - t * 1.1), top - 4, t * 1.1, rand);
}

// A street's name on a ceramic sign, on the top corner of a house.
function mkmQSign(ctx, th) {
  const t = MK.tile, x = th.x * t + 4, y = (th.y + 1) * t + 10, text = th.text;
  ctx.font = `700 ${Math.round(t * 0.22)}px Rubik, "Segoe UI", sans-serif`;
  const w = ctx.measureText(text).width + 12, h = t * 0.34;
  ctx.fillStyle = "#1f5fa8"; mkRoundRect(ctx, x, y, w, h, 3); ctx.fill();
  ctx.fillStyle = "#fbf7ea"; mkRoundRect(ctx, x + 2, y + 2, w - 4, h - 4, 2); ctx.fill();
  ctx.fillStyle = "#1f3f78"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(text, x + w / 2, y + h * 0.54);
  ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
}

// The Hurva Synagogue: tall arches, a ring of windows, a big white dome.
function mkmHurva(ctx, th, R) {
  const t = MK.tile, rand = mkRand("hurva"), x = th.x * t, w = th.w * t, y = th.y * t, base = (th.y + th.h) * t, top = base - t * 3, cx = x + w / 2;
  const wall = "#e9dcbd";
  ctx.fillStyle = "#d9ccac"; ctx.fillRect(x, y + t * 0.9, w, top - y - t * 0.9); mkmTexture(ctx, x, y + t * 0.9, w, top - y - t * 0.9, 0.5, "hurva");
  ctx.fillStyle = "#f0e5ca"; ctx.fillRect(x, y + t * 0.9, w, 6); ctx.fillRect(x, y + t * 0.9, 7, top - y - t * 0.9); ctx.fillRect(x + w - 7, y + t * 0.9, 7, top - y - t * 0.9);
  mkmWallFace(ctx, x, top, w, base - top, wall, "jstone", rand);
  ctx.fillStyle = "#f7efda"; ctx.fillRect(x - 4, top - 4, w + 8, 9);
  ctx.fillStyle = "rgba(60,40,20,0.25)"; ctx.fillRect(x - 4, top + 5, w + 8, 3);
  const arch = (ax, aw, ay, fill) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(ax - aw / 2, base); ctx.lineTo(ax - aw / 2, ay + aw / 2); ctx.arc(ax, ay + aw / 2, aw / 2, Math.PI, 0); ctx.lineTo(ax + aw / 2, base); ctx.closePath(); ctx.fill(); };
  // the great arch in the middle with its windows, a smaller one on each side
  arch(cx, t * 2.9, top + t * 0.22, "#cdbb92"); arch(cx, t * 2.6, top + t * 0.36, "#f0e5ca");
  for (const s of [-1, 1]) {
    const ax = cx + s * t * 2.45;
    arch(ax, t * 1.2, top + t * 0.75, "#cdbb92"); arch(ax, t * 1.0, top + t * 0.85, "#f0e5ca");
    mkmWindow(ctx, ax - t * 0.24, top + t * 1.2, t * 0.48, t * 0.95, "jstone", R, rand, { wall, grille: true });
  }
  for (const s of [-1, 0, 1]) mkmWindow(ctx, cx + s * t * 0.72 - t * 0.2, top + t * (s ? 0.95 : 0.7), t * 0.4, t * 0.72, "jstone", R, rand, { wall, shutters: false });
  mkmDoor(ctx, cx - t * 0.45, base - t * 1.2, t * 0.9, t * 1.2 - 3, "#5a3a1e", "jstone", rand);
  // little corner towers
  for (const px of [x + t * 0.35, x + w - t * 0.35]) { ctx.fillStyle = "#f0e5ca"; ctx.fillRect(px - 11, top - t * 0.42, 22, t * 0.42); ctx.fillStyle = "#fbf6e8"; ctx.beginPath(); ctx.arc(px, top - t * 0.42, 11, Math.PI, 0); ctx.fill(); }
  // the ring of windows, and the dome
  const r = t * 1.75, dy = top - t * 0.42;
  ctx.fillStyle = "#e6d8b6"; ctx.fillRect(cx - r, dy, r * 2, t * 0.42);
  ctx.fillStyle = "#4a5a6a"; for (let i = -4; i <= 4; i++) { const px = cx + Math.sin(i / 4.6 * Math.PI / 2) * r * 0.98; mkRoundRect(ctx, px - 4 + Math.abs(i) * 0.4, dy + 6, 8 - Math.abs(i) * 0.8, t * 0.24, 3); ctx.fill(); }
  ctx.fillStyle = "#fbf6e8"; ctx.fillRect(cx - r - 3, dy - 3, r * 2 + 6, 5);
  const g = ctx.createRadialGradient(cx - r * 0.35, dy - t * 0.85, t * 0.1, cx, dy, r * 1.1);
  g.addColorStop(0, "#ffffff"); g.addColorStop(0.6, "#f1ecde"); g.addColorStop(1, "#c9bfa6");
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, dy - 3, r, t * 1.18, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = "rgba(120,105,80,0.28)"; ctx.lineWidth = 1.2;
  for (const k of [0.33, 0.7]) { ctx.beginPath(); ctx.ellipse(cx, dy - 3, r * k, t * 1.18, 0, Math.PI, 0); ctx.stroke(); }
  ctx.fillStyle = "#d9b44a"; ctx.fillRect(cx - 1.5, dy - t * 1.42, 3, t * 0.24); mkEllipse(ctx, cx, dy - t * 1.42, 4, 4); ctx.fill();
}

// A Roman column. (Its top is in the "over" picture: people walk behind it.)
function mkmQColumn(ctx, th, R, part) {
  const t = MK.tile, cx = (th.x + 0.5) * t, foot = (th.y + 0.86) * t, H = t * (th.broken ? 0.95 : 1.85), r = t * 0.19;
  if (part === "over") { ctx.beginPath(); ctx.rect(th.x * t - t, (th.y - 3) * t, t * 3, t * 3.05); ctx.clip(); }
  else mkmShadow(ctx, cx + 9, foot, t * 0.42, 7, 0.28);
  ctx.fillStyle = "#cbbb97"; ctx.fillRect(cx - r - 6, foot - 7, r * 2 + 12, 8);
  ctx.fillStyle = "#e6d9ba"; ctx.fillRect(cx - r - 4, foot - 12, r * 2 + 8, 6);
  const g = ctx.createLinearGradient(cx - r, 0, cx + r, 0); g.addColorStop(0, "#f7efdc"); g.addColorStop(0.55, "#e2d4b2"); g.addColorStop(1, "#b7a57e");
  ctx.fillStyle = g; ctx.fillRect(cx - r, foot - H, r * 2, H - 11);
  ctx.strokeStyle = "rgba(110,90,60,0.25)"; ctx.lineWidth = 1;
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(cx + i * r * 0.5, foot - H + 2); ctx.lineTo(cx + i * r * 0.5, foot - 12); ctx.stroke(); }
  if (th.broken) { ctx.fillStyle = "#efe4c8"; mkmPoly(ctx, [[cx - r, foot - H], [cx - r * 0.3, foot - H - 7], [cx + r * 0.2, foot - H - 2], [cx + r, foot - H - 9], [cx + r, foot - H + 2], [cx - r, foot - H + 2]]); ctx.fill(); return; }
  ctx.fillStyle = "#efe4c8"; mkmPoly(ctx, [[cx - r, foot - H + 3], [cx - r - 7, foot - H - 9], [cx + r + 7, foot - H - 9], [cx + r, foot - H + 3]]); ctx.fill();
  ctx.fillStyle = "#d8c9a4"; ctx.fillRect(cx - r - 9, foot - H - 14, r * 2 + 18, 6);
}
function mkmQBeam(ctx, th) {
  const t = MK.tile, x = (th.x + 0.15) * t, w = (th.w - 0.3) * t, y = (th.y + 0.86 - 1.85) * t - 14, h = t * 0.36;
  ctx.fillStyle = "#e6d9ba"; ctx.fillRect(x, y - h, w, h);
  ctx.fillStyle = "#f7efdc"; ctx.fillRect(x - 4, y - h - 5, w + 8, 6);
  ctx.fillStyle = "rgba(90,70,40,0.25)"; ctx.fillRect(x, y - 3, w, 3);
  ctx.fillStyle = "#5a4526"; ctx.font = `800 ${Math.round(t * 0.26)}px Rubik, "Segoe UI", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("הַקַּרְדּוֹ", x + w / 2, y - h * 0.48);
  ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
}
MKM_KINDS.qhouse = { sh: mkmHouseShadow, draw: mkmQHouse };
MKM_KINDS.qsign = { over: mkmQSign };
MKM_KINDS.hurva = { sh: (ctx, th, R) => mkmHouseShadow(ctx, { ...th, face: 3 }, R), draw: mkmHurva };
MKM_KINDS.qcolumn = { draw: (ctx, th, R) => mkmQColumn(ctx, th, R, "ground"), over: (ctx, th, R) => mkmQColumn(ctx, th, R, "over") };
MKM_KINDS.qbeam = { over: mkmQBeam };

// ---------- Knocking ----------

function mkqPerson(h) {
  if (h.person) return h.person;
  const [name, g, age, own] = h.who, rand = mkRand("resident" + h.id), look = mkRandomLook(rand);
  look.g = g; look.age = age;
  look.hair = g === "f" ? ["long", "bun", "ponytail", "curly", "wavy"][Math.floor(rand() * 5)] : age === "old" ? "short" : ["short", "curly"][Math.floor(rand() * 2)];
  if (age === "old") look.hairColor = "gray";
  if (look.hat !== "none" && !(g === "m" && look.hat === "kippah")) look.hat = "none"; // (at home)
  const toFem = typeof myGender !== "undefined" && myGender === "f";
  // (a line: what they say to a boy, the translation, to a girl, and how a woman says it)
  // (…, and the translation when a woman says it: market-homes.js)
  const line = (l) => [g === "f" && l[3] ? l[3] : toFem && l[2] ? l[2] : l[0], g === "f" && l[4] ? l[4] : l[1]];
  const talk = [...(h.talk || MKQ_TALK)];
  for (let i = talk.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [talk[i], talk[j]] = [talk[j], talk[i]]; }
  return (h.person = { id: "home-" + h.id, name, look, lines: { chat: [...own, ...talk.slice(0, 4)].map(line) } });
}
function mkqHomeAt(z, tx, ty) {
  return (z.homes || []).find(({ box: [x, y, w, d] }) => tx >= x && tx < x + w && ty >= y && ty < y + d);
}
function mkqAsleep() { const hr = mkHour(); return hr >= MKQ.asleep[0] || hr < MKQ.asleep[1]; }
function mkqAway(h) { return mkRand("away" + h.id + mkDay())() < MKQ.away; }
function mkqKnock(h) {
  if (mk.busy || mk.scene) return;
  const zone = mk.zone, person = mkqPerson(h), at = [mk.me.x, mk.me.y];
  mk.me.dir = "up";
  playSound("tick", 0.8); setTimeout(() => playSound("tick", 0.8), 220);
  mkHint(`🚪 Knock knock! House number ${h.no}.`, `🚪 טוּק טוּק! בַּיִת מִסְפָּר ${h.no}.`);
  const here = () => mk.zone === zone && !mk.busy && !mk.scene && mk.me.x === at[0] && mk.me.y === at[1]; // (I didn't walk away)
  setTimeout(() => {
    if (!here()) return;
    if (mkqAsleep()) { mkHint("🌙 It's late, everyone is asleep. Come back in the morning.", "🌙 מְאֻחָר, כֻּלָּם יְשֵׁנִים. כְּדַאי לַחֲזֹר בַּבֹּקֶר."); return; }
    if (mkqAway(h)) { mkHint("🚪 Nobody is home today. Try another house.", "🚪 אֵין אַף אֶחָד בַּבַּיִת הַיּוֹם. אֶפְשָׁר לְנַסּוֹת בַּיִת אַחֵר."); return; }
    const who = h.knock || MKQ_WHO;
    mkSpeak(who[0], null, person);
    mk.roomWord = { word: who[0], n: mkGlossLang() ? who[1] : "", x: (h.x + 0.5) * MK.tile, y: (h.y - 1.75) * MK.tile, at: mk.time, zone };
    setTimeout(() => { if (here()) mkOpenChat(person); }, 1100);
  }, 700);
}
MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  const h = mkqHomeAt(mk.zone, tx, ty);
  if (!h) return false;
  mkWalkTo(h.x, h.y, () => mkqKnock(h));
  return true;
});

// The first time I come here: what is this place?
{
  const mkShowPlaceBeforeQuarter = mkShowPlace;
  mkShowPlace = function () {
    mkShowPlaceBeforeQuarter();
    if (mk.shownPlace !== "quarter") return;
    const s = mkSave();
    if (s.quarterSeen) return;
    s.quarterSeen = 1; mkStore();
    const ic = MK_ZONE_ICONS.quarter;
    mkHint(`${ic} A new neighborhood! Tap a house to knock on its door.`, `${ic} שְׁכוּנָה חֲדָשָׁה! לוֹחֲצִים עַל בַּיִת כְּדֵי לִדְפֹּק בַּדֶּלֶת.`);
  };
}
