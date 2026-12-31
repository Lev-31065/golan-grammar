// market-people-il-more.js — Market Traders 2: more people of Israel (written by Claude, 2026-12-22)
// Loads AFTER market-people-il.js. It adds:
//   (a) 12 new traders: the streets around the shuk (Agripas St. & Nachlaot), the Jerusalem hills, the Dead Sea;
//   (b) friendships, rivals, likes and new lines (gifts, gossip, requests…) for everyone who was already there;
//   (c) new street people (a cat lady, a backgammon grandpa, a student, a forest ranger, a hiker);
//   (d) new customers for my stall (furniture, clothes, Dead Sea cosmetics, a bride, a kid with a cat);
//   (e) Hebrew pet names.
// A line is [Hebrew, English, Hebrew-said-to-a-girl, English-said-to-a-girl] (the last two only when they differ).
// Placeholders: {item} {price} {offer} {name} (in "jealous" lines: the rival's name).

// Find a trader or street person of Israel by id and add lines to them (new keys, or more lines for a key).
function mkAddLines(id, more) {
  const il = MK_PEOPLE.il;
  const person = (il.traders || []).find((p) => p.id === id) || (il.street || []).find((p) => p.id === id);
  if (!person) return null;
  person.lines = person.lines || {};
  for (const key of Object.keys(more)) person.lines[key] = (person.lines[key] || []).concat(more[key]);
  return person;
}

// Give an existing person their relationship data (loves, likes, hates, rivals, friends, wants…) and new lines.
function mkMoreAbout(id, data, lines) {
  const person = mkAddLines(id, lines || {});
  if (person) Object.assign(person, data);
  return person;
}

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
// (a) NEW TRADERS
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
MK_PEOPLE.il.traders.push(

  // ───────────── streets: makolet (a gruff old corner grocer, cheaper than the shuk) ─────────────
  { id: "makolet", zone: "streets", name: ["שְׁמוּלִיק", "Shmulik"], stall: ["הַמַּכּוֹלֶת שֶׁל שְׁמוּלִיק", "Shmulik's Corner Store"],
    look: { g: "m", age: "old", skin: "s2", hair: "bald", hairColor: "gray", beard: "mustache", hat: "flatcap", glasses: true, shirt: "#7d8c6a", apron: "#8a6d4b", extra: "pencil" },
    awning: ["#2f6f8f", "#f3ead3"],
    style: "grumpy",
    markup: 1.05, floor: 0.92, give: 0.3, patience: 3, touchy: 0.6,
    buys: ["produce", "food"], buyPay: 0.5, swap: false,
    pet: { kind: "cat", c1: "#e8913a", c2: "#fff3e0", pat: "tabby", name: ["גִ׳ינְגִ׳י", "Ginger"] },
    loves: ["bamba", "sachlab", "cat-food"], likes: ["food", "drink", "produce"], hates: ["decor", "souvenir", "beauty"],
    rivals: ["deli", "falafel"], friends: ["secondhand", "grandpa", "catlady"],
    wants: ["olive-oil", "tahini", "lemon", "fixture-shelf"],
    lines: {
      hello: [
        ["כֵּן, כֵּן, נִכְנָסִים. אַל תַּעֲמֹד בַּדֶּלֶת.", "Yes, yes, come in. Don't stand in the doorway.", "כֵּן, כֵּן, נִכְנָסִים. אַל תַּעַמְדִי בַּדֶּלֶת."],
        ["שֶׁקֶט! יֵשׁ חֲדָשׁוֹת בָּרַדְיוֹ... טוֹב, מָה אַתָּה צָרִיךְ?", "Quiet! The news is on the radio... okay, what do you need?", "שֶׁקֶט! יֵשׁ חֲדָשׁוֹת בָּרַדְיוֹ... טוֹב, מָה אַתְּ צְרִיכָה?"],
        ["חֲמִשִּׁים שָׁנָה אֲנִי פֹּה בִּרְחוֹב אַגְרִיפָּס. נוּ, מָה?", "Fifty years I've been here on Agripas Street. Well, what?"]
      ],
      price: [
        ["{item}? {price}. יוֹתֵר זוֹל מֵהַשּׁוּק, תִּבְדֹּק.", "{item}? {price}. Cheaper than the shuk, go check.", "{item}? {price}. יוֹתֵר זוֹל מֵהַשּׁוּק, תִּבְדְּקִי."],
        ["{price}. בְּלִי צְעָקוֹת, בְּלִי הַצָּגוֹת.", "{price}. No shouting, no show."],
        ["זֶה {price}. אֲנִי לֹא מוֹשִׁיקוֹ, אֲנִי לֹא צוֹעֵק מְחִירִים.", "That's {price}. I'm not Moshiko, I don't shout prices."]
      ],
      counter: [
        ["{offer}? בַּמַּכּוֹלֶת לֹא מִתְמַקְּחִים. נוּ, טוֹב... {price}.", "{offer}? You don't haggle at a corner store. Well, okay... {price}."],
        ["{offer}? אֲנִי כְּבָר הֲכִי זוֹל בָּרְחוֹב. {price}.", "{offer}? I'm already the cheapest on the street. {price}."],
        ["{offer}? אוּף. {price}, וְאַל תְּסַפֵּר לָאַרְנָק שֶׁלִּי.", "{offer}? Ugh. {price}, and don't tell my wallet.", "{offer}? אוּף. {price}, וְאַל תְּסַפְּרִי לָאַרְנָק שֶׁלִּי."]
      ],
      accept: [
        ["{offer}. טוֹב. אֲבָל רַק הַפַּעַם!", "{offer}. Fine. But only this time!"],
        ["נוּ, {offer}. קַח, וְתַגִּיד שָׁלוֹם לְאִמָּא.", "Well, {offer}. Take it, and say hi to your mom.", "נוּ, {offer}. קְחִי, וְתַגִּידִי שָׁלוֹם לְאִמָּא."],
        ["{offer}... אוּף, אֲנִי רַךְ מִדַּי. אַל תְּסַפֵּר לְאַף אֶחָד.", "{offer}... ugh, I'm too soft. Don't tell anyone.", "{offer}... אוּף, אֲנִי רַךְ מִדַּי. אַל תְּסַפְּרִי לְאַף אֶחָד."]
      ],
      final: [
        ["{price}. זֹאת מַכּוֹלֶת, לֹא שׁוּק פִּשְׁפְּשִׁים.", "{price}. This is a grocery, not a flea market."],
        ["{price}. זֶה הָיָה הַמְּחִיר גַּם בִּשְׁנוֹת הַשִּׁבְעִים. כִּמְעַט.", "{price}. That was the price in the seventies too. Almost."]
      ],
      refuse: [
        ["לֹא. וְתִסְגֹּר אֶת הַמְּקָרֵר, הֶחָלָב מִתְחַמֵּם!", "No. And close the fridge, the milk's getting warm!", "לֹא. וְתִסְגְּרִי אֶת הַמְּקָרֵר, הֶחָלָב מִתְחַמֵּם!"],
        ["לֹא, לֹא. מִי שֶׁמִּתְמַקֵּחַ לֹא נִכְנָס לַפִּנְקָס.", "No, no. Hagglers don't get into my notebook."]
      ],
      insult: [
        ["{offer}?! בִּשְׁבִיל זֶה תִּקְנֶה... שַׂקִּית. רֵיקָה.", "{offer}?! For that you can buy... a bag. An empty one.", "{offer}?! בִּשְׁבִיל זֶה תִּקְנִי... שַׂקִּית. רֵיקָה."],
        ["{offer}? אֲפִילוּ הֶחָתוּל שֶׁלִּי מְשַׁלֵּם יוֹתֵר!", "{offer}? Even my cat pays more!"]
      ],
      confused: [
        ["מָה? הָרַדְיוֹ חָזָק. עוֹד פַּעַם.", "What? The radio's loud. Again."],
        ["לֹא הֵבַנְתִּי. תְּדַבֵּר בָּרוּר, כְּמוֹ בֶּן אָדָם.", "Didn't get it. Talk clearly, like a person.", "לֹא הֵבַנְתִּי. תְּדַבְּרִי בָּרוּר, כְּמוֹ בֶּן אָדָם."]
      ],
      thanks: [
        ["תּוֹדָה. קַח סֻכָּרִיָּה, אֲבָל אַל תְּסַפֵּר.", "Thanks. Take a candy, but don't tell.", "תּוֹדָה. קְחִי סֻכָּרִיָּה, אֲבָל אַל תְּסַפְּרִי."],
        ["טוֹב. בְּתֵאָבוֹן. וְתִסְגֹּר אֶת הַדֶּלֶת, יֵשׁ זְבוּבִים.", "Okay. Enjoy. And close the door, there are flies.", "טוֹב. בְּתֵאָבוֹן. וְתִסְגְּרִי אֶת הַדֶּלֶת, יֵשׁ זְבוּבִים."],
        ["תּוֹדָה. אַתָּה לָקוֹחַ טוֹב. אַל תִּתְרַגֵּל לַמַּחְמָאוֹת.", "Thanks. You're a good customer. Don't get used to compliments.", "תּוֹדָה. אַתְּ לְקוֹחָה טוֹבָה. אַל תִּתְרַגְּלִי לַמַּחְמָאוֹת."]
      ],
      bye: [
        ["כֵּן, שָׁלוֹם. הַדֶּלֶת!", "Yeah, bye. The door!"],
        ["לְהִתְרָאוֹת. אֲנִי פָּתוּחַ עַד שֶׁאֲנִי עָיֵף.", "See you. I'm open until I'm tired."],
        ["יַאלְלָה. תִּסְתַּכֵּל לַצְּדָדִים כְּשֶׁאַתָּה חוֹצֶה, יֵשׁ רַכֶּבֶת קַלָּה!", "Yalla. Look both ways when you cross, there's the light rail!", "יַאלְלָה. תִּסְתַּכְּלִי לַצְּדָדִים כְּשֶׁאַתְּ חוֹצָה, יֵשׁ רַכֶּבֶת קַלָּה!"]
      ],
      chat: [
        ["פָּתַחְתִּי אֶת הַמַּכּוֹלֶת לִפְנֵי חֲמִשִּׁים שָׁנָה.", "I opened the store fifty years ago."],
        ["מַכּוֹלֶת זֶה כְּמוֹ מִשְׁפָּחָה. כֻּלָּם בָּאִים, כֻּלָּם מִתְלוֹנְנִים.", "A corner store is like a family. Everyone comes, everyone complains."],
        ["בַּפִּנְקָס שֶׁלִּי כָּתוּב מִי חַיָּב לִי כֶּסֶף. חֲצִי שְׁכוּנָה!", "My notebook says who owes me money. Half the neighborhood!"],
        ["רְחוֹב אַגְרִיפָּס נִקְרָא עַל שֵׁם מֶלֶךְ!", "Agripas Street is named after a king!"],
        ["יֵשׁ חֲדָשׁוֹת בָּרַדְיוֹ? כֻּלָּם פֹּה שׁוֹתְקִים!", "News on the radio? Everyone here goes quiet!"],
        ["לָמָּה גִ׳ינְגִ׳י? כִּי הוּא כָּתֹם!", "Why Ginger? Because he's orange!"]
      ],
      buy: [
        ["{item}? נוּ, אֶת זֶה אֶפְשָׁר לִמְכֹּר. {price}.", "{item}? Well, that I can sell. {price}."],
        ["{item}... טוֹב. {price}, וְזֶה נָדִיב.", "{item}... fine. {price}, and that's generous."]
      ],
      swap: [
        ["{item} תְּמוּרַת {offer}? פַּעַם כָּכָה עָבְדוּ. טוֹב.", "Your {item} for my {offer}? That's how it worked in the old days. Fine."],
        ["אֲנִי נוֹתֵן {offer}, אַתָּה נוֹתֵן {item}. בְּלִי סִפּוּרִים.", "I give {offer}, you give {item}. No stories.", "אֲנִי נוֹתֵן {offer}, אַתְּ נוֹתֶנֶת {item}. בְּלִי סִפּוּרִים."]
      ],
      nobuy: [
        ["זֶה? מָה אֲנִי, מוּזֵיאוֹן? לֹא.", "That? What am I, a museum? No."],
        ["לֹא, תּוֹדָה. אֲנִי מוֹכֵר חָלָב וְלֶחֶם, לֹא אֶת זֶה.", "No, thanks. I sell milk and bread, not that."]
      ],
      giftLove: [
        ["{item}? בִּשְׁבִילִי? ...יֵשׁ לִי מַשֶּׁהוּ בָּעַיִן. אָבָק. רַק אָבָק.", "{item}? For me? ...I've got something in my eye. Dust. Just dust."],
        ["וַאלְלָה. {item}. אַף אֶחָד לֹא נָתַן לִי מַתָּנָה מֵאָז שְׁנוֹת הַשִּׁבְעִים.", "Wallah. {item}. Nobody has given me a present since the seventies."]
      ],
      giftLike: [
        ["{item}? נוּ, יָפֶה. תּוֹדָה.", "{item}? Well, nice. Thanks."],
        ["זֶה... בְּסֵדֶר. בְּסֵדֶר גָּמוּר. תּוֹדָה.", "This is... fine. Perfectly fine. Thanks."]
      ],
      giftMeh: [
        ["אָה. {item}. טוֹב. אֲנִי אָשִׂים אֶת זֶה... אֵיפֹשֶׁהוּ.", "Oh. {item}. Okay. I'll put it... somewhere."],
        ["מָה אֲנִי אֶעֱשֶׂה עִם זֶה? טוֹב, תּוֹדָה.", "What am I going to do with this? Well, thanks."]
      ],
      giftHate: [
        ["{item}?! בַּחֲנוּת שֶׁלִּי אֵין מָקוֹם אֲפִילוּ לִזְבוּב!", "{item}?! In my store there's no room even for a fly!"],
        ["לֹא, לֹא, לֹא. תַּחֲזִיר אֶת זֶה לְאֵיפֹה שֶׁזֶּה בָּא.", "No, no, no. Take that back where it came from.", "לֹא, לֹא, לֹא. תַּחֲזִירִי אֶת זֶה לְאֵיפֹה שֶׁזֶּה בָּא."]
      ],
      levelUp: [
        ["טוֹב, אַתָּה בְּסֵדֶר. מֵעַכְשָׁו אַתָּה בַּפִּנְקָס, בַּצַּד הַטּוֹב.", "Okay, you're alright. From now on you're in my notebook, on the good side.", "טוֹב, אַתְּ בְּסֵדֶר. מֵעַכְשָׁו אַתְּ בַּפִּנְקָס, בַּצַּד הַטּוֹב."],
        ["בּוֹא, שֵׁב עַל הַשְּׁרַפְרַף שֶׁלִּי!", "Come, sit on my stool!", "בּוֹאִי, שְׁבִי עַל הַשְּׁרַפְרַף שֶׁלִּי!"]
      ],
      gossip: [
        ["סַסּוֹן שָׂם כִּסְאוֹת עַל הַמִּדְרָכָה שֶׁלִּי. עֶשְׂרִים שָׁנָה!", "Sasson puts chairs on my sidewalk. Twenty years!"],
        ["הַחֲמוּצִים שֶׁל עוּזִי טוֹבִים. שֶׁלִּי יוֹתֵר זוֹלִים!", "Uzi's pickles are good. Mine are cheaper!"],
        ["שִׁימִי קָנָה מִמֶּנִּי מְקָרֵר שָׁבוּר. הוּא עוֹד אֶצְלוֹ!", "Shimi bought a broken fridge from me. He still has it!"],
        ["סַבָּא נִסִּים תָּמִיד מְנַצֵּחַ אוֹתִי בְּשֵׁשׁ־בֵּשׁ.", "Grandpa Nissim always beats me at backgammon."]
      ],
      jealous: [
        ["קָנִיתָ אֵצֶל {name}? אֶצְלִי זֶה יוֹתֵר זוֹל!", "You bought from {name}? It's cheaper here!", "קָנִית אֵצֶל {name}? אֶצְלִי זֶה יוֹתֵר זוֹל!"],
        ["{name}? נוּ, לְכָל אֶחָד יֵשׁ טַעַם.", "{name}? Well, everyone has their own taste."]
      ],
      request: [
        ["תַּגִּיד, אַתָּה יָכוֹל לְהָבִיא לִי {item}? הַסַּפָּק שׁוּב מְאַחֵר.", "Say, could you bring me {item}? The supplier is late again.", "תַּגִּידִי, אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? הַסַּפָּק שׁוּב מְאַחֵר."],
        ["נִגְמַר לִי {item}. תָּבִיא לִי, וַאֲנִי אֶזְכֹּר אֶת זֶה.", "I've run out of {item}. Bring me some, and I'll remember it.", "נִגְמַר לִי {item}. תָּבִיאִי לִי, וַאֲנִי אֶזְכֹּר אֶת זֶה."]
      ],
      requestThanks: [
        ["הֵבֵאתָ! אַתָּה יוֹתֵר אָמִין מֵהַסַּפָּק שֶׁלִּי.", "You brought it! You're more reliable than my supplier.", "הֵבֵאת! אַתְּ יוֹתֵר אֲמִינָה מֵהַסַּפָּק שֶׁלִּי."],
        ["יֹפִי. אֲנִי כּוֹתֵב אוֹתְךָ בַּפִּנְקָס, בַּדַּף שֶׁל הַחֲבֵרִים.", "Great. I'm writing you in my notebook, on the friends page.", "יֹפִי. אֲנִי כּוֹתֵב אוֹתָךְ בַּפִּנְקָס, בַּדַּף שֶׁל הַחֲבֵרִים."]
      ],
      waiting: [
        ["נוּ? אֵיפֹה {item}? הַמַּדָּף עוֹד רֵיק.", "Well? Where's the {item}? The shelf is still empty."],
        ["עֲדַיִן אֵין {item}. אֲנִי סַבְלָן. לֹא בֶּאֱמֶת.", "Still no {item}. I'm patient. Not really."]
      ]
    } },

  // ───────────── streets: fabric (fabrics, threads, cords, beads, bags; she knows ALL the gossip) ─────────────
  { id: "fabric", zone: "streets", name: ["מַרְגָּלִית", "Margalit"], stall: ["הַבַּדִּים שֶׁל מַרְגָּלִית", "Margalit's Fabrics"],
    look: { g: "f", age: "old", skin: "s3", hair: "short", hairColor: "red", beard: "none", hat: "none", glasses: true, shirt: "#c2185b", apron: null, extra: "necklace" },
    awning: ["#8e44ad", "#fdebd0"],
    style: "flatterer",
    markup: 1.15, floor: 0.85, give: 0.5, patience: 5, touchy: 0.45,
    buys: ["cloth", "supply", "clothing", "clothes"], buyPay: 0.5, swap: true,
    loves: ["cloth-silk", "cloth-embroidered", "glass-beads"], likes: ["cloth", "supply", "flower", "sweet", "clothes"], hates: ["mud", "deadsea-mud", "pickles"],
    rivals: ["souvenirs"], friends: ["tailor", "petshop", "sweets"],
    wants: ["cloth-silk", "cloth-linen", "glass-beads", "leather-cord"],
    lines: {
      hello: [
        ["אַהֲלָן, בּוּבָּה! בּוֹא, תִּגַּע, זֶה מֶשִׁי אֲמִתִּי!", "Hi, doll! Come, touch it, it's real silk!", "אַהֲלָן, בּוּבָּה! בּוֹאִי, תִּגְּעִי, זֶה מֶשִׁי אֲמִתִּי!"],
        ["שָׁלוֹם, מֹתֶק! רֶגַע, תַּעֲמֹד יָשָׁר... מֶטֶר וּשְׁלוֹשִׁים, בְּדִיּוּק!", "Hello, sweetie! Wait, stand up straight... one meter thirty, exactly!", "שָׁלוֹם, מֹתֶק! רֶגַע, תַּעַמְדִי יָשָׁר... מֶטֶר וּשְׁלוֹשִׁים, בְּדִיּוּק!"],
        ["בָּרוּךְ הַבָּא! שָׁמַעְתָּ מָה קָרָה הַבֹּקֶר? לֹא? אֲנִי אֲסַפֵּר!", "Welcome! Did you hear what happened this morning? No? I'll tell you!", "בְּרוּכָה הַבָּאָה! שָׁמַעְתְּ מָה קָרָה הַבֹּקֶר? לֹא? אֲנִי אֲסַפֵּר!"]
      ],
      price: [
        ["{item}? {price}, וַאֲנִי מוֹדֶדֶת לְךָ בְּנָדִיבוּת.", "{item}? {price}, and I measure generously for you.", "{item}? {price}, וַאֲנִי מוֹדֶדֶת לָךְ בְּנָדִיבוּת."],
        ["{price}, מֹתֶק. תַּרְגִּישׁ כַּמָּה זֶה רַךְ!", "{price}, sweetie. Feel how soft it is!", "{price}, מֹתֶק. תַּרְגִּישִׁי כַּמָּה זֶה רַךְ!"],
        ["זֶה? {price}. בַּצֶּבַע הַזֶּה אַתָּה תִּהְיֶה כּוֹכָב!", "This? {price}. In this color you'll be a star!", "זֶה? {price}. בַּצֶּבַע הַזֶּה אַתְּ תִּהְיִי כּוֹכֶבֶת!"]
      ],
      counter: [
        ["{offer}? אוֹי, בּוּבָּה, תִּרְאֶה אֵיזוֹ אֵיכוּת! {price}.", "{offer}? Oh, doll, look at the quality! {price}.", "{offer}? אוֹי, בּוּבָּה, תִּרְאִי אֵיזוֹ אֵיכוּת! {price}."],
        ["{offer}? בִּשְׁבִיל הָעֵינַיִם הַיָּפוֹת שֶׁלְּךָ... {price}.", "{offer}? For your pretty eyes... {price}.", "{offer}? בִּשְׁבִיל הָעֵינַיִם הַיָּפוֹת שֶׁלָּךְ... {price}."],
        ["{offer}? בּוֹא נַחְתֹּךְ בָּאֶמְצַע, כְּמוֹ בַּד. {price}?", "{offer}? Let's cut it down the middle, like fabric. {price}?", "{offer}? בּוֹאִי נַחְתֹּךְ בָּאֶמְצַע, כְּמוֹ בַּד. {price}?"]
      ],
      accept: [
        ["{offer}? יַאלְלָה, בּוּבָּה, סָגַרְנוּ! רַק אַל תְּסַפֵּר לַאֲחוֹתִי.", "{offer}? Yalla, doll, deal! Just don't tell my sister.", "{offer}? יַאלְלָה, בּוּבָּה, סָגַרְנוּ! רַק אַל תְּסַפְּרִי לַאֲחוֹתִי."],
        ["{offer}. בְּסֵדֶר, מֹתֶק. וְעוֹד סְלִיל חוּט בְּמַתָּנָה!", "{offer}. Okay, sweetie. And a spool of thread as a gift!"],
        ["טוֹב, {offer}. אֲנִי לֹא יְכוֹלָה לְהַגִּיד לֹא לְחִיּוּךְ כָּזֶה.", "Okay, {offer}. I can't say no to a smile like that."]
      ],
      final: [
        ["{price}, בּוּבָּה. זֶה כְּבָר בְּלִי רֶוַח.", "{price}, doll. There's no profit left in that."],
        ["{price}. מִלָּה שֶׁל {name}, וְהִיא חֲזָקָה כְּמוֹ חוּט כָּפוּל.", "{price}. {name}'s word, and it's as strong as double thread."]
      ],
      refuse: [
        ["לֹא, מֹתֶק. אֲבָל תִּסְתַּכֵּל, יֵשׁ עוֹד צְבָעִים!", "No, sweetie. But look, there are more colors!", "לֹא, מֹתֶק. אֲבָל תִּסְתַּכְּלִי, יֵשׁ עוֹד צְבָעִים!"],
        ["אוֹי, לֹא. הַבַּד הַזֶּה יְחַכֶּה לְמִישֶׁהוּ שֶׁמַּעֲרִיךְ אוֹתוֹ.", "Oh, no. This fabric will wait for someone who appreciates it."]
      ],
      insult: [
        ["{offer}?! בִּשְׁבִיל זֶה תִּקְנֶה מַגֶּבֶת מִטְבָּח. מְשֻׁמֶּשֶׁת.", "{offer}?! For that, buy a kitchen towel. A used one.", "{offer}?! בִּשְׁבִיל זֶה תִּקְנִי מַגֶּבֶת מִטְבָּח. מְשֻׁמֶּשֶׁת."],
        ["{offer}? אוֹי, הַסַּרְגֵּל שֶׁלִּי נָפַל מֵרֹב הֶלֶם.", "{offer}? Oy, my ruler fell over from the shock."]
      ],
      confused: [
        ["מָה, בּוּבָּה? מְכוֹנַת הַתְּפִירָה שֶׁל אֲחוֹתִי רוֹעֶשֶׁת. עוֹד פַּעַם?", "What, doll? My sister's sewing machine is noisy. Again?"],
        ["לֹא הֵבַנְתִּי, מֹתֶק. תַּגִּיד שׁוּב, לְאַט?", "I didn't get it, sweetie. Say it again, slowly?", "לֹא הֵבַנְתִּי, מֹתֶק. תַּגִּידִי שׁוּב, לְאַט?"]
      ],
      thanks: [
        ["תּוֹדָה, בּוּבָּה! תִּתְפֹּר מַשֶּׁהוּ יָפֶה וְתַרְאֶה לִי!", "Thanks, doll! Sew something pretty and show me!", "תּוֹדָה, בּוּבָּה! תִּתְפְּרִי מַשֶּׁהוּ יָפֶה וְתַרְאִי לִי!"],
        ["תִּתְחַדֵּשׁ, מֹתֶק! וְאִם צָרִיךְ תּוֹפֶרֶת, אֲחוֹתִי מִמּוּל.", "Enjoy, sweetie! And if you need a tailor, my sister is right across the street.", "תִּתְחַדְּשִׁי, מֹתֶק! וְאִם צָרִיךְ תּוֹפֶרֶת, אֲחוֹתִי מִמּוּל."]
      ],
      bye: [
        ["בַּיי, בּוּבָּה! תָּבוֹא, בְּיוֹם רִאשׁוֹן מַגִּיעַ מֶשִׁי חָדָשׁ!", "Bye, doll! Come back, new silk arrives on Sunday!", "בַּיי, בּוּבָּה! תָּבוֹאִי, בְּיוֹם רִאשׁוֹן מַגִּיעַ מֶשִׁי חָדָשׁ!"],
        ["לְהִתְרָאוֹת, מֹתֶק! תַּגִּיד שָׁלוֹם לַאֲבִיבָה מִמֶּנִּי.", "See you, sweetie! Say hi to Aviva for me.", "לְהִתְרָאוֹת, מֹתֶק! תַּגִּידִי שָׁלוֹם לַאֲבִיבָה מִמֶּנִּי."]
      ],
      chat: [
        ["אֲנִי מוֹכֶרֶת בַּדִּים כְּבָר אַרְבָּעִים שָׁנָה!", "I've sold fabric for forty years!"],
        ["כֻּתְנָה בָּאָה מִצֶּמַח. צֶמֶר בָּא מִכְּבָשִׂים. וּמֶשִׁי? מִתּוֹלָעִים קְטַנּוֹת!", "Cotton comes from a plant. Wool comes from sheep. And silk? From tiny worms!"],
        ["פִּשְׁתָּן הוּא בַּד עַתִּיק. הוּא גַּם בַּתַּנַ״ךְ!", "Linen is an ancient fabric. It's even in the Bible!"],
        ["אֲחוֹתִי אֲבִיבָה הָיְתָה זַמֶּרֶת אוֹפֶּרָה. עַכְשָׁו הִיא שָׁרָה לַבְּגָדִים.", "My sister Aviva was an opera singer. Now she sings to the clothes."],
        ["לַבַּד שֶׁל הַגִ׳ינְס קוֹרְאִים דֶּנִים.", "The fabric of jeans is called denim."],
        ["טֶלֶפוֹן? לֹא צָרִיךְ. כֻּלָּם מְסַפְּרִים לִי הַכֹּל!", "A phone? No need. Everyone tells me everything!"]
      ],
      buy: [
        ["{item}? אוֹ, אֲנִי אוֹהֶבֶת! {price}, טוֹב, בּוּבָּה?", "{item}? Oh, I love it! {price}, okay, doll?"],
        ["{item}... תֵּן לִי לִמְדֹּד. {price}.", "{item}... let me measure. {price}.", "{item}... תְּנִי לִי לִמְדֹּד. {price}."]
      ],
      swap: [
        ["בּוֹא נַחְלִיף, מֹתֶק! {item} תְּמוּרַת {offer}?", "Let's swap, sweetie! Your {item} for my {offer}?", "בּוֹאִי נַחְלִיף, מֹתֶק! {item} תְּמוּרַת {offer}?"],
        ["אֲנִי נוֹתֶנֶת {offer}, וְאַתָּה נוֹתֵן {item}. מַתְאִים כְּמוֹ כַּפְתּוֹר!", "I give {offer}, and you give {item}. Fits like a button!", "אֲנִי נוֹתֶנֶת {offer}, וְאַתְּ נוֹתֶנֶת {item}. מַתְאִים כְּמוֹ כַּפְתּוֹר!"]
      ],
      nobuy: [
        ["אוֹי, בּוּבָּה, אֲנִי קוֹנָה רַק בַּדִּים וְחוּטִים.", "Oh, doll, I only buy fabrics and threads."],
        ["לֹא, מֹתֶק. אֵין לִי מָקוֹם, אֲפִילוּ לְכַפְתּוֹר אֶחָד.", "No, sweetie. I have no room, not even for one button."]
      ],
      giftLove: [
        ["{item}! אוֹי, אֲנִי בּוֹכָה! תֵּן חִבּוּק!", "{item}! Oh, I'm crying! Give me a hug!", "{item}! אוֹי, אֲנִי בּוֹכָה! תְּנִי חִבּוּק!"],
        ["זֶה בְּדִיּוּק מָה שֶׁרָצִיתִי! אֵיךְ יָדַעְתָּ? אֲחוֹתִי סִפְּרָה לְךָ?", "That's exactly what I wanted! How did you know? Did my sister tell you?", "זֶה בְּדִיּוּק מָה שֶׁרָצִיתִי! אֵיךְ יָדַעְתְּ? אֲחוֹתִי סִפְּרָה לָךְ?"]
      ],
      giftLike: [
        ["{item}? אֵיזֶה מָתוֹק אַתָּה! תּוֹדָה, בּוּבָּה.", "{item}? How sweet of you! Thanks, doll.", "{item}? אֵיזוֹ מְתוּקָה אַתְּ! תּוֹדָה, בּוּבָּה."],
        ["יָפֶה! אֲנִי אָשִׂים אֶת זֶה בַּחַלּוֹן, שֶׁכֻּלָּם יִרְאוּ.", "Pretty! I'll put it in the window so everyone can see."]
      ],
      giftMeh: [
        ["אָה... {item}. מְעַנְיֵן. תּוֹדָה, מֹתֶק.", "Oh... {item}. Interesting. Thanks, sweetie."],
        ["תּוֹדָה, בּוּבָּה. אֲנִי אֶמְצָא לָזֶה מָקוֹם... אוּלַי.", "Thanks, doll. I'll find a place for it... maybe."]
      ],
      giftHate: [
        ["{item}?! זֶה יְלַכְלֵךְ לִי אֶת כָּל הַבַּדִּים! הַחוּצָה, הַחוּצָה!", "{item}?! It'll get all my fabrics dirty! Out, out!"],
        ["אוֹי, לֹא, מֹתֶק. זֶה מַמָּשׁ לֹא... אֲנִי.", "Oh, no, sweetie. That's really not... me."]
      ],
      levelUp: [
        ["אַתָּה כְּבָר כְּמוֹ מִשְׁפָּחָה! מֵעַכְשָׁו, מְחִיר שֶׁל מִשְׁפָּחָה.", "You're like family now! From now on, a family price.", "אַתְּ כְּבָר כְּמוֹ מִשְׁפָּחָה! מֵעַכְשָׁו, מְחִיר שֶׁל מִשְׁפָּחָה."],
        ["בּוֹא, אֲסַפֵּר לְךָ סוֹד... אֲבָל רַק לְךָ!", "Come, I'll tell you a secret... but only you!", "בּוֹאִי, אֲסַפֵּר לָךְ סוֹד... אֲבָל רַק לָךְ!"]
      ],
      gossip: [
        ["שָׁמַעְתָּ? שׁוּלָה מְאֹהֶבֶת בְּעוּזִי! כֻּלָּם יוֹדְעִים.", "Did you hear? Shula is in love with Uzi! Everyone knows.", "שָׁמַעְתְּ? שׁוּלָה מְאֹהֶבֶת בְּעוּזִי! כֻּלָּם יוֹדְעִים."],
        ["אֲחוֹתִי אֲבִיבָה שָׁרָה חָזָק מִדַּי. אֲנִי אוֹהֶבֶת אוֹתָהּ!", "My sister Aviva sings too loud. I love her!"],
        ["הַמֶּשִׁי שֶׁל גַ׳מִיל? זֶה בִּכְלָל פּוֹלִיאֶסְטֶר!", "Jamil's silk? It's really polyester!"],
        ["אֲנִי נוֹתֶנֶת לְמָאיָה צֶמֶר לַחֲתוּלִים. הֵם מְשַׂחֲקִים!", "I give Maya wool for the cats. They play!"]
      ],
      jealous: [
        ["קָנִיתָ אֵצֶל {name}? אוֹי, הַלֵּב שֶׁלִּי!", "You bought from {name}? Oh, my heart!", "קָנִית אֵצֶל {name}? אוֹי, הַלֵּב שֶׁלִּי!"],
        ["{name}? בַּפַּעַם הַבָּאָה תָּבוֹא אֵלַי!", "{name}? Next time, come to me!", "{name}? בַּפַּעַם הַבָּאָה תָּבוֹאִי אֵלַי!"]
      ],
      request: [
        ["בּוּבָּה, אַתָּה יָכוֹל לְהָבִיא לִי {item}? בִּשְׁבִיל הַחַלּוֹן הֶחָדָשׁ.", "Doll, could you bring me {item}? For my new window display.", "בּוּבָּה, אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? בִּשְׁבִיל הַחַלּוֹן הֶחָדָשׁ."],
        ["אֲנִי צְרִיכָה {item}, מֹתֶק. תָּבִיא לִי, וּתְקַבֵּל הַפְתָּעָה!", "I need {item}, sweetie. Bring it to me, and you'll get a surprise!", "אֲנִי צְרִיכָה {item}, מֹתֶק. תָּבִיאִי לִי, וּתְקַבְּלִי הַפְתָּעָה!"]
      ],
      requestThanks: [
        ["הֵבֵאתָ! אֵיזֶה מַלְאָךְ!", "You brought it! What an angel!", "הֵבֵאת! אֵיזֶה מַלְאָךְ!"],
        ["תּוֹדָה, בּוּבָּה! אֲנִי מְסַפֶּרֶת לְכָל הַשְּׁכוּנָה כַּמָּה אַתָּה טוֹב.", "Thanks, doll! I'm telling the whole neighborhood how great you are.", "תּוֹדָה, בּוּבָּה! אֲנִי מְסַפֶּרֶת לְכָל הַשְּׁכוּנָה כַּמָּה אַתְּ טוֹבָה."]
      ],
      waiting: [
        ["נוּ, מֹתֶק? עֲדַיִן אֵין {item}? הַחַלּוֹן מְחַכֶּה!", "Well, sweetie? Still no {item}? The window display is waiting!"],
        ["אַל תִּשְׁכַּח אוֹתִי, בּוּבָּה: {item}!", "Don't forget me, doll: {item}!", "אַל תִּשְׁכְּחִי אוֹתִי, בּוּבָּה: {item}!"]
      ]
    } },

  // ───────────── streets: carpenter (a philosopher woodworker; crafts wood into furniture) ─────────────
  { id: "carpenter", zone: "streets", crafts: true, name: ["נַחוּם", "Nachum"], stall: ["הַנַּגָּרִיָּה שֶׁל נַחוּם", "Nachum's Woodshop"],
    look: { g: "m", age: "old", skin: "s2", hair: "wavy", hairColor: "gray", beard: "full", hat: "none", glasses: true, shirt: "#a1887f", apron: "#6d4c41", extra: "pencil" },
    awning: ["#795548", "#efe0c9"],
    style: "friendly",
    markup: 1.2, floor: 0.9, give: 0.35, patience: 5, touchy: 0.5,
    buys: ["wood"], buyPay: 0.6, swap: true,
    pet: { kind: "cat", c1: "#e9d8b4", c2: "#fff8ec", pat: "solid", name: ["נְסֹרֶת", "Sawdust"] },
    loves: ["log-olive", "log-carob", "pine-cone"], likes: ["wood", "furniture", "fixture", "book", "drink"], hates: ["mud", "halva"],
    rivals: ["secondhand"], friends: ["lumberjack", "crafts", "grandpa"],
    wants: ["log-oak", "log-olive", "plank-pine", "branch"],
    lines: {
      hello: [
        ["שָׁלוֹם. תִּנְשֹׁם עָמֹק... מָה אַתָּה מֵרִיחַ? אֹרֶן.", "Hello. Breathe in deep... what do you smell? Pine.", "שָׁלוֹם. תִּנְשְׁמִי עָמֹק... מָה אַתְּ מְרִיחָה? אֹרֶן."],
        ["בָּרוּךְ הַבָּא לַנַּגָּרִיָּה. זְהִירוּת, נְסֹרֶת יְשֵׁנָה עַל הַכִּסֵּא.", "Welcome to the woodshop. Careful, Sawdust is asleep on the chair.", "בְּרוּכָה הַבָּאָה לַנַּגָּרִיָּה. זְהִירוּת, נְסֹרֶת יְשֵׁנָה עַל הַכִּסֵּא."],
        ["אָה, אוֹרֵחַ. כָּל אוֹרֵחַ הוּא שְׁאֵלָה חֲדָשָׁה.", "Ah, a guest. Every guest is a new question.", "אָה, אוֹרַחַת. כָּל אוֹרַחַת הִיא שְׁאֵלָה חֲדָשָׁה."]
      ],
      price: [
        ["{item}? {price}. עֵץ גָּדֵל שָׁנִים, וַאֲנִי בּוֹנֶה יָמִים.", "{item}? {price}. A tree grows for years, and I build for days."],
        ["{price}. תַּעֲבִיר יָד עַל זֶה. חָלָק כְּמוֹ מַחְשָׁבָה טוֹבָה.", "{price}. Run your hand over it. Smooth as a good thought.", "{price}. תַּעֲבִירִי יָד עַל זֶה. חָלָק כְּמוֹ מַחְשָׁבָה טוֹבָה."],
        ["זֶה {price}. בְּלִי מַסְמְרִים. רַק עֵץ, דֶּבֶק וְסַבְלָנוּת.", "That's {price}. No nails. Just wood, glue and patience."]
      ],
      counter: [
        ["{offer}? הַמְמְ... מָדַדְתִּי פַּעֲמַיִם. {price}.", "{offer}? Hmm... I measured twice. {price}."],
        ["{offer}? שְׁאֵלָה טוֹבָה. הַתְּשׁוּבָה: {price}.", "{offer}? A good question. The answer: {price}."],
        ["{offer}? הָעֵץ לֹא מִתְמַקֵּחַ עִם הַגֶּשֶׁם. אֲבָל אֲנִי... {price}.", "{offer}? The tree doesn't haggle with the rain. But I... {price}."]
      ],
      accept: [
        ["{offer}. טוֹב. לְכָל דָּבָר יֵשׁ בַּיִת, וְזֶה הַבַּיִת שֶׁלּוֹ.", "{offer}. Fine. Everything has a home, and this is its home."],
        ["{offer}... אַתָּה מִתְמַקֵּחַ כְּמוֹ פִילוֹסוֹף. סָגַרְנוּ.", "{offer}... you haggle like a philosopher. Deal.", "{offer}... אַתְּ מִתְמַקַּחַת כְּמוֹ פִילוֹסוֹפִית. סָגַרְנוּ."]
      ],
      final: [
        ["{price}. מוֹדְדִים פַּעֲמַיִם, חוֹתְכִים פַּעַם אַחַת, וּמַחְלִיטִים פַּעַם אַחַת.", "{price}. Measure twice, cut once, and decide once."],
        ["{price}. זֶה הַמְּחִיר, כְּמוֹ שֶׁאַלּוֹן הוּא אַלּוֹן.", "{price}. That's the price, just as an oak is an oak."]
      ],
      refuse: [
        ["לֹא. אֲבָל תֵּשֵׁב רֶגַע עַל הַכִּסֵּא. תַּרְגִּישׁ אוֹתוֹ.", "No. But sit on the chair a moment. Feel it.", "לֹא. אֲבָל תֵּשְׁבִי רֶגַע עַל הַכִּסֵּא. תַּרְגִּישִׁי אוֹתוֹ."],
        ["לֹא הַיּוֹם. הָעֵץ מְלַמֵּד: יֵשׁ זְמַן לְכָל דָּבָר.", "Not today. Wood teaches us: there's a time for everything."]
      ],
      insult: [
        ["{offer}? בִּשְׁבִיל זֶה תִּקְנֶה... קֵיסָם.", "{offer}? For that you can buy... a toothpick.", "{offer}? בִּשְׁבִיל זֶה תִּקְנִי... קֵיסָם."],
        ["{offer}?! גַּם הַנְּסֹרֶת עַל הָרִצְפָּה שָׁוָה יוֹתֵר.", "{offer}?! Even the sawdust on the floor is worth more."]
      ],
      confused: [
        ["הַמְמְ? הַמַּסּוֹר הָיָה חָזָק. עוֹד פַּעַם?", "Hmm? The saw was loud. Again?"],
        ["שְׁאֵלָה מְעַנְיֶנֶת. אֲבָל לֹא הֵבַנְתִּי אוֹתָהּ.", "An interesting question. But I didn't understand it."]
      ],
      thanks: [
        ["תּוֹדָה. תִּשְׁמֹר עָלָיו, וְהוּא יִשְׁמֹר עָלֶיךָ.", "Thank you. Take care of it, and it'll take care of you.", "תּוֹדָה. תִּשְׁמְרִי עָלָיו, וְהוּא יִשְׁמֹר עָלַיִךְ."],
        ["תִּתְחַדֵּשׁ. עֵץ טוֹב חַי יוֹתֵר מִכֻּלָּנוּ.", "Enjoy it. Good wood outlives us all.", "תִּתְחַדְּשִׁי. עֵץ טוֹב חַי יוֹתֵר מִכֻּלָּנוּ."]
      ],
      bye: [
        ["לֵךְ לְשָׁלוֹם. וְתַחְשֹׁב: מָה בָּא קֹדֶם, הָעֵץ אוֹ הַזֶּרַע?", "Go in peace. And think: which came first, the tree or the seed?", "לְכִי לְשָׁלוֹם. וְתַחְשְׁבִי: מָה בָּא קֹדֶם, הָעֵץ אוֹ הַזֶּרַע?"],
        ["שָׁלוֹם. הַדֶּלֶת חוֹרֶקֶת, אֲנִי יוֹדֵעַ. נַגָּר עִם דֶּלֶת חוֹרֶקֶת!", "Goodbye. The door squeaks, I know. A carpenter with a squeaky door!"]
      ],
      chat: [
        ["כָּל טַבַּעַת בַּגֶּזַע הִיא שָׁנָה אַחַת.", "Every ring in the trunk is one year."],
        ["עֵץ זַיִת הוּא יָקָר. הוּא גָּדֵל לְאַט.", "Olive wood is expensive. It grows slowly."],
        ["אֹרֶן קַל וְרַךְ. אַלּוֹן כָּבֵד וְקָשֶׁה.", "Pine is light and soft. Oak is heavy and hard."],
        ["אָדָם הוּא כְּמוֹ כִּסֵּא: צָרִיךְ רַגְלַיִם טוֹבוֹת.", "A person is like a chair: you need good legs."],
        ["כָּל קֶשֶׁר בָּעֵץ הוּא זִכָּרוֹן שֶׁל עָנָף.", "Every knot in the wood is the memory of a branch."],
        ["גִּידִי מֵבִיא לִי עֵצִים מֵהָרֵי יְרוּשָׁלַיִם.", "Gidi brings me wood from the Jerusalem hills."]
      ],
      buy: [
        ["{item}? הַמְמְ, עֵץ יָפֶה. {price}.", "{item}? Hmm, beautiful wood. {price}."],
        ["{item}... אֲנִי כְּבָר רוֹאֶה מָה יֵצֵא מִמֶּנּוּ. {price}?", "{item}... I can already see what it will become. {price}?"]
      ],
      swap: [
        ["{item} תְּמוּרַת {offer}? עֵץ תְּמוּרַת עֵץ. הוֹגֵן.", "Your {item} for my {offer}? Wood for wood. Fair."],
        ["אֲנִי נוֹתֵן {offer}, אַתָּה נוֹתֵן {item}. מָה דַּעְתְּךָ?", "I give {offer}, you give {item}. What do you think?", "אֲנִי נוֹתֵן {offer}, אַתְּ נוֹתֶנֶת {item}. מָה דַּעְתֵּךְ?"]
      ],
      nobuy: [
        ["זֶה לֹא עֵץ, יְדִידִי. אֲנִי קוֹנֶה רַק עֵץ.", "That's not wood, my friend. I only buy wood.", "זֶה לֹא עֵץ, יְדִידָתִי. אֲנִי קוֹנֶה רַק עֵץ."],
        ["לֹא, תּוֹדָה. מָה אֲנִי אֶבְנֶה מִזֶּה?", "No, thanks. What would I build from that?"]
      ],
      giftLove: [
        ["{item}! הַמְמְ... יֵשׁ דְּבָרִים שֶׁמִּלִּים לֹא מַסְפִּיקוֹת לָהֶם. תּוֹדָה.", "{item}! Hmm... some things are bigger than words. Thank you."],
        ["אֵיזוֹ מַתָּנָה! אֲנִי שׂוֹמֵר אֶת זֶה עַל הַמַּדָּף הֲכִי גָּבוֹהַּ.", "What a gift! I'm keeping it on the highest shelf."]
      ],
      giftLike: [
        ["{item}? נֶחְמָד מְאֹד. תּוֹדָה, יְדִידִי.", "{item}? Very nice. Thank you, my friend.", "{item}? נֶחְמָד מְאֹד. תּוֹדָה, יְדִידָתִי."],
        ["תּוֹדָה. מַתָּנָה הִיא כְּמוֹ גֶּשֶׁר בֵּין שְׁנֵי אֲנָשִׁים.", "Thank you. A gift is like a bridge between two people."]
      ],
      giftMeh: [
        ["{item}. הַמְמְ. גַּם לָזֶה יֵשׁ מַטָּרָה. אֲנִי עוֹד לֹא יוֹדֵעַ אֵיזוֹ.", "{item}. Hmm. This has a purpose too. I just don't know which yet."],
        ["תּוֹדָה. אֲנִי אֶחְשֹׁב עַל זֶה. הַרְבֵּה.", "Thanks. I'll think about it. A lot."]
      ],
      giftHate: [
        ["{item}? בַּנַּגָּרִיָּה? זֶה יִדָּבֵק לַכֹּל!", "{item}? In the woodshop? It'll stick to everything!"],
        ["לֹא, יְדִידִי. גַּם פִילוֹסוֹף יוֹדֵעַ לְהַגִּיד לֹא.", "No, my friend. Even a philosopher knows how to say no.", "לֹא, יְדִידָתִי. גַּם פִילוֹסוֹף יוֹדֵעַ לְהַגִּיד לֹא."]
      ],
      levelUp: [
        ["אַתָּה כְּמוֹ עֵץ טוֹב: חָזָק וְיָפֶה!", "You're like good wood: strong and beautiful!", "אַתְּ כְּמוֹ עֵץ טוֹב: חֲזָקָה וְיָפָה!"],
        ["מֵעַכְשָׁו אַתָּה יוֹשֵׁב עַל הַכִּסֵּא הַטּוֹב. נְסֹרֶת תָּזוּז.", "From now on you sit on the good chair. Sawdust will move over.", "מֵעַכְשָׁו אַתְּ יוֹשֶׁבֶת עַל הַכִּסֵּא הַטּוֹב. נְסֹרֶת תָּזוּז."]
      ],
      gossip: [
        ["גִּידִי מֵבִיא לְגַל אִצְטְרֻבָּלִים. כָּל שָׁבוּעַ! הַמְמְ...", "Gidi brings Gal pine cones. Every week! Hmm..."],
        ["שִׁימִי מוֹכֵר כִּסְאוֹת פְּלַסְטִיק. כִּסֵּא בְּלִי נְשָׁמָה!", "Shimi sells plastic chairs. A chair without a soul!"],
        ["הָגוֹפּ מַזְמִין אֶצְלִי מִסְגְּרוֹת. אֲנַחְנוּ מְדַבְּרִים שָׁעוֹת!", "Hagop orders frames from me. We talk for hours!"]
      ],
      jealous: [
        ["קָנִיתָ אֵצֶל {name}? הַמְמְ. זֹאת דֶּרֶךְ עֲקֻמָּה.", "You bought from {name}? Hmm. That's a crooked path.", "קָנִית אֵצֶל {name}? הַמְמְ. זֹאת דֶּרֶךְ עֲקֻמָּה."],
        ["{name}? בְּסֵדֶר. אֲבָל תִּבְדֹּק אֶת הָרַגְלַיִם. הֵן מִתְנַדְנְדוֹת, נָכוֹן?", "{name}? Fine. But check the legs. They wobble, right?", "{name}? בְּסֵדֶר. אֲבָל תִּבְדְּקִי אֶת הָרַגְלַיִם. הֵן מִתְנַדְנְדוֹת, נָכוֹן?"]
      ],
      request: [
        ["אֲנִי צָרִיךְ {item} בִּשְׁבִיל עֲבוֹדָה חֲדָשָׁה. אַתָּה יָכוֹל לְהָבִיא?", "I need {item} for a new piece. Could you bring some?", "אֲנִי צָרִיךְ {item} בִּשְׁבִיל עֲבוֹדָה חֲדָשָׁה. אַתְּ יְכוֹלָה לְהָבִיא?"],
        ["תָּבִיא לִי {item} מֵהֶהָרִים? אֲנִי אֶזְכֹּר אֶת זֶה.", "Will you bring me {item} from the hills? I'll remember it.", "תָּבִיאִי לִי {item} מֵהֶהָרִים? אֲנִי אֶזְכֹּר אֶת זֶה."]
      ],
      requestThanks: [
        ["הֵבֵאתָ. מִלָּה שֶׁל אָדָם הִיא כְּמוֹ קוֹרָה: עָלֶיהָ בּוֹנִים.", "You brought it. A person's word is like a beam: you build on it.", "הֵבֵאת. מִלָּה שֶׁל אָדָם הִיא כְּמוֹ קוֹרָה: עָלֶיהָ בּוֹנִים."],
        ["תּוֹדָה. מִזֶּה יֵצֵא מַשֶּׁהוּ יָפֶה. אוּלַי גַּם בִּשְׁבִילְךָ.", "Thanks. Something beautiful will come of this. Maybe for you, too.", "תּוֹדָה. מִזֶּה יֵצֵא מַשֶּׁהוּ יָפֶה. אוּלַי גַּם בִּשְׁבִילֵךְ."]
      ],
      waiting: [
        ["{item}? עוֹד לֹא? אֲנִי יָכוֹל לְחַכּוֹת.", "{item}? Not yet? I can wait."],
        ["אֲנִי עֲדַיִן צָרִיךְ {item}. בְּלִי לַחַץ. קְצָת לַחַץ.", "I still need {item}. No pressure. A little pressure."]
      ],
      craftPrice: [
        ["{item}? הָעֲבוֹדָה עוֹלָה {price}. וְהַסַּבְלָנוּת בְּחִנָּם.", "{item}? The work costs {price}. And the patience is free."],
        ["בִּשְׁבִיל {item}, הָעֲבוֹדָה שֶׁלִּי {price}. מָה אַתָּה אוֹמֵר?", "For {item}, my work is {price}. What do you say?", "בִּשְׁבִיל {item}, הָעֲבוֹדָה שֶׁלִּי {price}. מָה אַתְּ אוֹמֶרֶת?"]
      ],
      craftWait: [
        ["עֵץ לֹא אוֹהֵב לְמַהֵר. תַּחֲזֹר עוֹד כַּמָּה דַּקּוֹת.", "Wood doesn't like to hurry. Come back in a few minutes.", "עֵץ לֹא אוֹהֵב לְמַהֵר. תַּחַזְרִי עוֹד כַּמָּה דַּקּוֹת."],
        ["אֲנִי מְשַׁיֵּף, אֲנִי מְשַׁיֵּף... עוֹד קְצָת.", "I'm sanding, I'm sanding... a little longer."]
      ],
      craftReady: [
        ["הִנֵּה {item}! תַּעֲבִיר יָד. מַרְגִּישׁ? זֶה הַזְּמַן שֶׁשַּׂמְתִּי בִּפְנִים.", "Here's your {item}! Run your hand over it. Feel that? That's the time I put inside.", "הִנֵּה {item}! תַּעֲבִירִי יָד. מַרְגִּישָׁה? זֶה הַזְּמַן שֶׁשַּׂמְתִּי בִּפְנִים."],
        ["{item}, מוּכָן לְךָ. מָדַדְתִּי פַּעֲמַיִם, חָתַכְתִּי פַּעַם אַחַת.", "Your {item}, ready for you. I measured twice and cut once.", "{item}, מוּכָן לָךְ. מָדַדְתִּי פַּעֲמַיִם, חָתַכְתִּי פַּעַם אַחַת."]
      ]
    } },

  // ───────────── streets: tailor (a retired opera singer; crafts cloth into clothes) ─────────────
  { id: "tailor", zone: "streets", crafts: true, name: ["אֲבִיבָה", "Aviva"], stall: ["הַמִּתְפָּרָה שֶׁל אֲבִיבָה", "Aviva's Tailor Shop"],
    look: { g: "f", age: "old", skin: "s1", hair: "bun", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#b71c1c", apron: "#f8bbd0", extra: "scarf" },
    awning: ["#a4161a", "#fff0f3"],
    style: "dramatic",
    markup: 1.2, floor: 0.85, give: 0.5, patience: 4, touchy: 0.5,
    buys: ["cloth"], buyPay: 0.6, swap: true,
    pet: { kind: "cat", c1: "#222222", c2: "#ffffff", pat: "tuxedo", name: ["כַּרְמֶן", "Carmen"] },
    loves: ["cloth-silk", "roses", "record"], likes: ["cloth", "clothes", "flower", "music", "sweet"], hates: ["pickles", "mud"],
    rivals: ["falafel"], friends: ["fabric", "jewelry"],
    wants: ["cloth-silk", "cloth-wool", "leather-cord", "roses"],
    lines: {
      hello: [
        ["♪ בָּרוּךְ הַבָּא! ♪ סְלִיחָה, אֲנִי תָּמִיד שָׁרָה.", "♪ Welcome! ♪ Sorry, I always sing.", "♪ בְּרוּכָה הַבָּאָה! ♪ סְלִיחָה, אֲנִי תָּמִיד שָׁרָה."],
        ["אָה! לָקוֹחַ! הַבָּמָה מוּכָנָה, הַמָּסָךְ עוֹלֶה!", "Ah! A customer! The stage is set, the curtain rises!", "אָה! לְקוֹחָה! הַבָּמָה מוּכָנָה, הַמָּסָךְ עוֹלֶה!"],
        ["שָׁלוֹם, יַקִּירִי. תַּעֲמֹד פֹּה, אֲנִי רַק מוֹדֶדֶת אֶת הַכְּתֵפַיִם.", "Hello, darling. Stand here, I'm just measuring your shoulders.", "שָׁלוֹם, יַקִּירָתִי. תַּעַמְדִי פֹּה, אֲנִי רַק מוֹדֶדֶת אֶת הַכְּתֵפַיִם."]
      ],
      price: [
        ["{item}? {price}. תָּפוּר בַּיָּד, כְּמוֹ לַבָּמָה בְּמִילָאנוֹ!", "{item}? {price}. Hand-sewn, like for the stage in Milan!"],
        ["{price}, יַקִּירִי. אַרְיָה שְׁלֵמָה שֶׁל תְּפָרִים!", "{price}, darling. A whole aria of stitches!", "{price}, יַקִּירָתִי. אַרְיָה שְׁלֵמָה שֶׁל תְּפָרִים!"]
      ],
      counter: [
        ["{offer}?! ♪ אוֹי, הַלֵּב שֶׁלִּי נִשְׁבָּר! ♪ {price}.", "{offer}?! ♪ Oh, my heart is breaking! ♪ {price}."],
        ["{offer}? בָּאוֹפֶּרָה, זֶה הָרֶגַע שֶׁהַגִּבּוֹרָה מִתְעַלֶּפֶת. {price}!", "{offer}? In an opera, this is the moment the heroine faints. {price}!"],
        ["{offer}? נוּ, בּוֹא נַגִּיד {price}, וַאֲנִי שָׁרָה לְךָ שִׁיר.", "{offer}? Well, let's say {price}, and I'll sing you a song.", "{offer}? נוּ, בּוֹאִי נַגִּיד {price}, וַאֲנִי שָׁרָה לָךְ שִׁיר."]
      ],
      accept: [
        ["{offer}! בְּרָאבוֹ! מְחִיאוֹת כַּפַּיִם!", "{offer}! Bravo! Applause!"],
        ["{offer}... טוֹב, יַקִּירִי. רַק בִּשְׁבִילְךָ!", "{offer}... okay, darling. Only for you!", "{offer}... טוֹב, יַקִּירָתִי. רַק בִּשְׁבִילֵךְ!"]
      ],
      final: [
        ["{price}! זֶה הַצְּלִיל הָאַחֲרוֹן שֶׁל הָאוֹפֶּרָה!", "{price}! That's the final note of the opera!"],
        ["{price}. גַּם בְּמִילָאנוֹ לֹא יָרַדְתִּי מִתַּחַת לָזֶה.", "{price}. Even in Milan I never went below that."]
      ],
      refuse: [
        ["לֹא, לֹא, לֹא! ♪ לֹא וָלֹא וָלֹא! ♪", "No, no, no! ♪ No and no and no! ♪"],
        ["אוֹי, לֹא, יַקִּירִי. הַמָּסָךְ יוֹרֵד.", "Oh, no, darling. The curtain falls.", "אוֹי, לֹא, יַקִּירָתִי. הַמָּסָךְ יוֹרֵד."]
      ],
      insult: [
        ["{offer}?! ♪ טְרָגֶדְיָה! טְרָגֶדְיָה בִּשְׁלוֹשָׁה חֲלָקִים! ♪", "{offer}?! ♪ A tragedy! A tragedy in three acts! ♪"],
        ["{offer}? אֲפִילוּ כַּפְתּוֹר לֹא תִּקְנֶה בָּזֶה, יַקִּירִי.", "{offer}? You couldn't even buy a button with that, darling.", "{offer}? אֲפִילוּ כַּפְתּוֹר לֹא תִּקְנִי בָּזֶה, יַקִּירָתִי."]
      ],
      confused: [
        ["מָה? הָיִיתִי בְּאֶמְצַע אַרְיָה. עוֹד פַּעַם?", "What? I was in the middle of an aria. Again?"],
        ["סְלִיחָה, יַקִּירִי, הָאָזְנַיִם שֶׁלִּי עוֹד בַּתֵּאַטְרוֹן. מָה אָמַרְתָּ?", "Sorry, darling, my ears are still at the theater. What did you say?", "סְלִיחָה, יַקִּירָתִי, הָאָזְנַיִם שֶׁלִּי עוֹד בַּתֵּאַטְרוֹן. מָה אָמַרְתְּ?"]
      ],
      thanks: [
        ["תּוֹדָה! תִּלְבַּשׁ אֶת זֶה כְּמוֹ כּוֹכָב עַל הַבָּמָה!", "Thank you! Wear it like a star on the stage!", "תּוֹדָה! תִּלְבְּשִׁי אֶת זֶה כְּמוֹ כּוֹכֶבֶת עַל הַבָּמָה!"],
        ["♪ תּוֹ־דָה רַ־בָּה! ♪ זֶה הָיָה הַהַדְרָן.", "♪ Thank you so much! ♪ That was the encore."]
      ],
      bye: [
        ["♪ לְהִתְרָאוֹת, לְהִתְרָאוֹת! ♪", "♪ Goodbye, goodbye! ♪"],
        ["צֵא מֵהַבָּמָה בִּצְעָדִים גְּדוֹלִים, יַקִּירִי! כָּכָה!", "Exit the stage with big steps, darling! Like this!", "צְאִי מֵהַבָּמָה בִּצְעָדִים גְּדוֹלִים, יַקִּירָתִי! כָּכָה!"]
      ],
      chat: [
        ["שַׁרְתִּי שְׁלוֹשִׁים שָׁנָה בָּאוֹפֶּרָה. עַכְשָׁו הַמְּכוֹנָה שָׁרָה, וַאֲנִי תּוֹפֶרֶת.", "I sang in the opera for thirty years. Now the machine sings, and I sew."],
        ["כַּרְמֶן? זוֹ אוֹפֶּרָה מְפֻרְסֶמֶת. וְגַם הֶחָתוּלָה שֶׁלִּי!", "Carmen? It's a famous opera. And also my cat!"],
        ["מְכוֹנַת הַתְּפִירָה הָיְתָה שֶׁל סַבְתָּא. הִיא עוֹד עוֹבֶדֶת!", "The sewing machine was my grandmother's. It still works!"],
        ["בַּד גּוֹזְרִים לְפִי הַכִּוּוּן שֶׁל הַחוּטִים. אַחֶרֶת הַבֶּגֶד מִתְעַקֵּם.", "You cut fabric along the direction of the threads. Otherwise the garment twists."],
        ["אֲחוֹתִי מַרְגָּלִית מוֹכֶרֶת בַּדִּים, וַאֲנִי תּוֹפֶרֶת!", "My sister Margalit sells fabric, and I sew!"],
        ["כִּפָּה סְרוּגָה עוֹשִׂים בְּמַסְרֵגָה קְטַנָּה, עַיִן אַחֲרֵי עַיִן.", "A knitted kippah is made with a tiny crochet hook, loop after loop."]
      ],
      buy: [
        ["{item}? אוֹ, בַּד יָפֶה! {price}, יַקִּירִי?", "{item}? Oh, lovely fabric! {price}, darling?", "{item}? אוֹ, בַּד יָפֶה! {price}, יַקִּירָתִי?"],
        ["{item}... ♪ אֲנִי רוֹאָה שִׂמְלָה! ♪ {price}.", "{item}... ♪ I see a dress! ♪ {price}."]
      ],
      swap: [
        ["{item} תְּמוּרַת {offer}? דּוּאֶט מֻשְׁלָם!", "Your {item} for my {offer}? A perfect duet!"],
        ["אֲנִי נוֹתֶנֶת {offer}, וְאַתָּה נוֹתֵן {item}. בְּרָאבוֹ?", "I give {offer}, and you give {item}. Bravo?", "אֲנִי נוֹתֶנֶת {offer}, וְאַתְּ נוֹתֶנֶת {item}. בְּרָאבוֹ?"]
      ],
      nobuy: [
        ["זֶה לֹא בַּד, יַקִּירִי. זֶה לֹא בָּאוֹפֶּרָה שֶׁלִּי.", "That's not fabric, darling. It's not in my opera.", "זֶה לֹא בַּד, יַקִּירָתִי. זֶה לֹא בָּאוֹפֶּרָה שֶׁלִּי."],
        ["לֹא, תּוֹדָה. אֲנִי קוֹנָה רַק בַּדִּים.", "No, thank you. I only buy fabric."]
      ],
      giftLove: [
        ["{item}! ♪ אֵיזֶה אֹשֶׁר! אֵיזוֹ שִׂמְחָה! ♪", "{item}! ♪ What joy! What happiness! ♪"],
        ["זֶה כְּמוֹ זֵר פְּרָחִים אַחֲרֵי הוֹפָעָה! תּוֹדָה, יַקִּירִי!", "It's like a bouquet after a performance! Thank you, darling!", "זֶה כְּמוֹ זֵר פְּרָחִים אַחֲרֵי הוֹפָעָה! תּוֹדָה, יַקִּירָתִי!"]
      ],
      giftLike: [
        ["{item}? חָמוּד! תּוֹדָה, יַקִּירִי.", "{item}? Lovely! Thank you, darling.", "{item}? חָמוּד! תּוֹדָה, יַקִּירָתִי."],
        ["תּוֹדָה! זֶה מָקוֹם שֵׁנִי... בַּתַּחֲרוּת שֶׁל הַמַּתָּנוֹת.", "Thanks! That's second place... in the gift competition."]
      ],
      giftMeh: [
        ["אָה. {item}. אֵיךְ אוֹמְרִים... מְעַנְיֵן.", "Oh. {item}. How do you say it... interesting."],
        ["תּוֹדָה. אֲנִי אָשִׂים אֶת זֶה מֵאֲחוֹרֵי הַקְּלָעִים.", "Thanks. I'll put it backstage."]
      ],
      giftHate: [
        ["{item}?! עַל הַבַּדִּים שֶׁלִּי?! ♪ אָסוֹן! ♪", "{item}?! On my fabrics?! ♪ Disaster! ♪"],
        ["לֹא, לֹא, יַקִּירִי. זֶה מַמָּשׁ לֹא הַסִּגְנוֹן שֶׁלִּי.", "No, no, darling. That's really not my style.", "לֹא, לֹא, יַקִּירָתִי. זֶה מַמָּשׁ לֹא הַסִּגְנוֹן שֶׁלִּי."]
      ],
      levelUp: [
        ["מֵעַכְשָׁו אַתָּה בַּשּׁוּרָה הָרִאשׁוֹנָה בָּאוֹפֶּרָה שֶׁלִּי!", "From now on you're in the front row of my opera!", "מֵעַכְשָׁו אַתְּ בַּשּׁוּרָה הָרִאשׁוֹנָה בָּאוֹפֶּרָה שֶׁלִּי!"],
        ["♪ חָבֵר חָדָשׁ! ♪ אֲנִי כּוֹתֶבֶת עָלֶיךָ שִׁיר!", "♪ A new friend! ♪ I'm writing a song about you!", "♪ חֲבֵרָה חֲדָשָׁה! ♪ אֲנִי כּוֹתֶבֶת עָלַיִךְ שִׁיר!"]
      ],
      gossip: [
        ["הָרֵיחַ שֶׁל הַפָלָאפֶל נִכְנָס לִי לַמֶּשִׁי!", "The falafel smell gets into my silk!"],
        ["נָטַשָׁה וַאֲנִי שׁוֹמְעוֹת אוֹפֶּרָה וּבוֹכוֹת בְּיַחַד.", "Natasha and I listen to opera and cry together."],
        ["אֵלִי מְנַגֵּן מִתַּחַת לַחַלּוֹן. אָז אֲנִי שָׁרָה!", "Eli plays under the window. So I sing!"],
        ["אֲחוֹתִי מַרְגָּלִית יוֹדַעַת אֶת כָּל הַסּוֹדוֹת!", "My sister Margalit knows all the secrets!"]
      ],
      jealous: [
        ["קָנִיתָ אֵצֶל {name}? ♪ בְּגִידָה! ♪ ...טוֹב, אֲנִי סוֹלַחַת.", "You bought from {name}? ♪ Betrayal! ♪ ...okay, I forgive you.", "קָנִית אֵצֶל {name}? ♪ בְּגִידָה! ♪ ...טוֹב, אֲנִי סוֹלַחַת."],
        ["{name}? הַמָּסָךְ יוֹרֵד, וַאֲנִי לְבַד עַל הַבָּמָה...", "{name}? The curtain falls, and I'm alone on the stage..."]
      ],
      request: [
        ["יַקִּירִי, תָּבִיא לִי {item}? יֵשׁ לִי הַזְמָנָה גְּדוֹלָה.", "Darling, would you bring me {item}? I have a big order.", "יַקִּירָתִי, תָּבִיאִי לִי {item}? יֵשׁ לִי הַזְמָנָה גְּדוֹלָה."],
        ["חָסֵר לִי {item} בִּשְׁבִיל תִּלְבֹּשֶׁת. בִּשְׁבִיל הַהַצָּגָה!", "I'm missing {item} for a costume. For the show!"]
      ],
      requestThanks: [
        ["♪ הֵבֵאתָ! הֵבֵאתָ! ♪ בְּרָאבוֹ!", "♪ You brought it! You brought it! ♪ Bravo!", "♪ הֵבֵאת! הֵבֵאת! ♪ בְּרָאבוֹ!"],
        ["תּוֹדָה, יַקִּירִי. הַתִּלְבֹּשֶׁת תִּהְיֶה מֻשְׁלֶמֶת.", "Thank you, darling. The costume will be perfect.", "תּוֹדָה, יַקִּירָתִי. הַתִּלְבֹּשֶׁת תִּהְיֶה מֻשְׁלֶמֶת."]
      ],
      waiting: [
        ["עֲדַיִן אֵין {item}? הַהַצָּגָה מִתְקָרֶבֶת!", "Still no {item}? The show is getting close!"],
        ["♪ אֲנִי מְחַכָּה וּמְחַכָּה... ♪ אֵיפֹה {item}?", "♪ I'm waiting and waiting... ♪ Where's the {item}?"]
      ],
      craftPrice: [
        ["{item}? הָעֲבוֹדָה {price}, וְהַשִּׁיר בְּחִנָּם.", "{item}? The work is {price}, and the song is free."],
        ["בִּשְׁבִיל {item}, הַתְּפִירָה עוֹלָה {price}. מַתְאִים לְךָ?", "For {item}, the sewing costs {price}. Does that suit you?", "בִּשְׁבִיל {item}, הַתְּפִירָה עוֹלָה {price}. מַתְאִים לָךְ?"]
      ],
      craftWait: [
        ["הַמְּכוֹנָה עוֹד שָׁרָה. תַּחֲזֹר עוֹד כַּמָּה דַּקּוֹת!", "The machine is still singing. Come back in a few minutes!", "הַמְּכוֹנָה עוֹד שָׁרָה. תַּחַזְרִי עוֹד כַּמָּה דַּקּוֹת!"],
        ["סַבְלָנוּת, יַקִּירִי. אוֹפֶּרָה לֹא כּוֹתְבִים בְּיוֹם אֶחָד.", "Patience, darling. You don't write an opera in one day.", "סַבְלָנוּת, יַקִּירָתִי. אוֹפֶּרָה לֹא כּוֹתְבִים בְּיוֹם אֶחָד."]
      ],
      craftReady: [
        ["♪ טָה־דָם! ♪ הִנֵּה {item}!", "♪ Ta-dah! ♪ Here's your {item}!"],
        ["הַמָּסָךְ עוֹלֶה... {item}! מְחִיאוֹת כַּפַּיִם, בְּבַקָּשָׁה!", "The curtain rises... {item}! Applause, please!"]
      ]
    } },

  // ───────────── streets: silversmith (Yemenite filigree, taught by his grandfather; crafts jewelry) ─────────────
  { id: "silversmith", zone: "streets", crafts: true, name: ["סְעַדְיָה", "Saadia"], stall: ["הַפִילִיגְרָן שֶׁל סְעַדְיָה", "Saadia's Filigree"],
    look: { g: "m", age: "old", skin: "s5", hair: "short", hairColor: "white", beard: "full", hat: "kippah", glasses: true, shirt: "#f5f5f5", apron: "#37474f", extra: "none" },
    awning: ["#455a64", "#eceff1"],
    style: "stubborn",
    markup: 1.2, floor: 0.93, give: 0.3, patience: 5, touchy: 0.55,
    buys: ["stone", "crystal", "supply", "jewelry"], buyPay: 0.6, swap: true,
    loves: ["eilat-stone", "silver-wire", "malachite"], likes: ["stone", "crystal", "supply", "jewelry", "spice"], hates: ["magnet", "souvenir", "mud"],
    rivals: ["souvenirs"], friends: ["jewelry", "spices", "rocks"],
    wants: ["silver-wire", "eilat-stone", "rose-quartz", "silver-chain"],
    lines: {
      hello: [
        ["שָׁלוֹם וּבְרָכָה. בּוֹא, תִּרְאֶה אֵיךְ חוּט כֶּסֶף נֶהְפָּךְ לְפֶרַח.", "Peace and blessings. Come, see how a silver wire becomes a flower.", "שָׁלוֹם וּבְרָכָה. בּוֹאִי, תִּרְאִי אֵיךְ חוּט כֶּסֶף נֶהְפָּךְ לְפֶרַח."],
        ["אַהְלָן, אַהְלָן. שֵׁב, אֲנִי רַק גּוֹמֵר אֶת הַלּוּלָאָה הַזֹּאת.", "Welcome, welcome. Sit, I'm just finishing this little loop.", "אַהְלָן, אַהְלָן. שְׁבִי, אֲנִי רַק גּוֹמֵר אֶת הַלּוּלָאָה הַזֹּאת."],
        ["בָּרוּךְ הַבָּא. סַבָּא שֶׁלִּי הָיָה אוֹמֵר: לָקוֹחַ הוּא אוֹרֵחַ.", "Welcome. My grandfather used to say: a customer is a guest.", "בְּרוּכָה הַבָּאָה. סַבָּא שֶׁלִּי הָיָה אוֹמֵר: לְקוֹחָה הִיא אוֹרַחַת."]
      ],
      price: [
        ["{item}? {price}. כָּל חוּט כָּאן מְסֻלְסָל בַּיָּד.", "{item}? {price}. Every wire here is curled by hand."],
        ["{price}. סַבָּא שֶׁלִּי בְּצַנְעָא הָיָה מְבַקֵּשׁ יוֹתֵר.", "{price}. My grandfather in Sana'a would have asked more."],
        ["זֶה {price}. שָׁבוּעַ שֶׁל עֲבוֹדָה, עִם זְכוּכִית מַגְדֶּלֶת.", "That's {price}. A week of work, with a magnifying glass."]
      ],
      counter: [
        ["{offer}? בְּנִי, פִילִיגְרָן לֹא עוֹשִׂים מַהֵר. {price}.", "{offer}? My son, filigree isn't made fast. {price}.", "{offer}? בִּתִּי, פִילִיגְרָן לֹא עוֹשִׂים מַהֵר. {price}."],
        ["{offer}? הַחֳמָרִים לְבַד עוֹלִים יוֹתֵר. {price}.", "{offer}? The materials alone cost more. {price}."],
        ["{offer}? נוּ, {price}, וְאֶת הַבְּרָכָה אֲנִי מוֹסִיף בְּחִנָּם.", "{offer}? Well, {price}, and I add the blessing for free."]
      ],
      accept: [
        ["{offer}. טוֹב. שֶׁיִּהְיֶה לְךָ לְמַזָּל טוֹב.", "{offer}. Fine. May it bring you good luck.", "{offer}. טוֹב. שֶׁיִּהְיֶה לָךְ לְמַזָּל טוֹב."],
        ["{offer}... סַבָּא הָיָה מְחַיֵּךְ עַכְשָׁו. סָגַרְנוּ.", "{offer}... Grandpa would be smiling now. Deal."]
      ],
      final: [
        ["{price}. זֶה הַמְּחִיר שֶׁל הַיָּדַיִם וְשֶׁל הַזְּמַן.", "{price}. That's the price of the hands and of the time."],
        ["{price}, בְּנִי. עֲבוֹדַת יָד, מְחִיר נָקִי.", "{price}, my son. Handmade, an honest price.", "{price}, בִּתִּי. עֲבוֹדַת יָד, מְחִיר נָקִי."]
      ],
      refuse: [
        ["לֹא, בְּנִי. אֲבָל תָּמִיד מֻתָּר לְהִסְתַּכֵּל.", "No, my son. But you're always welcome to look.", "לֹא, בִּתִּי. אֲבָל תָּמִיד מֻתָּר לְהִסְתַּכֵּל."],
        ["לֹא הַיּוֹם. הַתַּכְשִׁיט הַזֶּה עוֹד מְחַכֶּה לַבְּעָלִים הַנְּכוֹנִים.", "Not today. This piece is still waiting for its right owner."]
      ],
      insult: [
        ["{offer}? בִּשְׁבִיל זֶה תִּקְנֶה חוּט... שֶׁל תְּפִירָה.", "{offer}? For that you can buy wire... sewing thread.", "{offer}? בִּשְׁבִיל זֶה תִּקְנִי חוּט... שֶׁל תְּפִירָה."],
        ["{offer}?! הַפִּינְצֶטָה נָפְלָה לִי מֵהַיָּד.", "{offer}?! The tweezers fell out of my hand."]
      ],
      confused: [
        ["מָה, בְּנִי? הָרֹאשׁ שֶׁלִּי הָיָה בְּתוֹךְ הַלּוּלָאוֹת.", "What, my son? My head was inside the loops.", "מָה, בִּתִּי? הָרֹאשׁ שֶׁלִּי הָיָה בְּתוֹךְ הַלּוּלָאוֹת."],
        ["סְלִיחָה, לֹא שָׁמַעְתִּי. תַּגִּיד שׁוּב, לְאַט.", "Sorry, I didn't hear. Say it again, slowly.", "סְלִיחָה, לֹא שָׁמַעְתִּי. תַּגִּידִי שׁוּב, לְאַט."]
      ],
      thanks: [
        ["תּוֹדָה. תַּעֲנֹד אֶת זֶה בְּשִׂמְחָה, וְזֶה יִזְכֹּר אוֹתְךָ.", "Thank you. Wear it with joy, and it will remember you.", "תּוֹדָה. תַּעַנְדִי אֶת זֶה בְּשִׂמְחָה, וְזֶה יִזְכֹּר אוֹתָךְ."],
        ["תִּתְחַדֵּשׁ. כֶּסֶף שֶׁעוֹנְדִים מַבְרִיק יוֹתֵר.", "Enjoy it. Silver that's worn shines brighter.", "תִּתְחַדְּשִׁי. כֶּסֶף שֶׁעוֹנְדִים מַבְרִיק יוֹתֵר."]
      ],
      bye: [
        ["לֵךְ לְשָׁלוֹם, בְּנִי, וְתַחֲזֹר לְשָׁלוֹם.", "Go in peace, my son, and come back in peace.", "לְכִי לְשָׁלוֹם, בִּתִּי, וְתַחַזְרִי לְשָׁלוֹם."],
        ["שָׁלוֹם. הַמְּנוֹרָה שֶׁלִּי דּוֹלֶקֶת עַד הָעֶרֶב.", "Goodbye. My lamp stays on until evening."]
      ],
      chat: [
        ["סַבָּא שֶׁלִּי הָיָה צוֹרֵף בְּתֵימָן. הוּא לִמֵּד אוֹתִי.", "My grandfather was a silversmith in Yemen. He taught me."],
        ["פִילִיגְרָן עוֹשִׂים מֵחוּטֵי כֶּסֶף דַּקִּים, מְסֻלְסָלִים כְּמוֹ תַּחְרָה.", "Filigree is made from thin silver wires, curled like lace."],
        ["יְהוּדֵי תֵּימָן הָיוּ צוֹרְפִים מְפֻרְסָמִים מְאוֹד.", "The Jews of Yemen were very famous silversmiths."],
        ["נָטַשָׁה הָיְתָה הַתַּלְמִידָה שֶׁלִּי. עַכְשָׁו הִיא צוֹרֶפֶת!", "Natasha was my student. Now she's a silversmith!"],
        ["כֶּסֶף מַשְׁחִיר עִם הַזְּמַן. מְנַקִּים אוֹתוֹ!", "Silver turns dark over time. You clean it!"],
        ["בַּחֲתֻנָּה תֵּימָנִית הַכַּלָּה עוֹנֶדֶת הַרְבֵּה תַּכְשִׁיטִים, וְכֶתֶר גָּבוֹהַּ!", "At a Yemenite wedding the bride wears lots of jewelry, and a tall crown!"]
      ],
      buy: [
        ["{item}? יָפֶה. {price}, וַאֲנִי אֶעֱשֶׂה מִזֶּה מַשֶּׁהוּ מֻפְלָא.", "{item}? Beautiful. {price}, and I'll make something wonderful from it."],
        ["{item}... תֵּן לִי לְהִסְתַּכֵּל בַּזְּכוּכִית. טוֹב, {price}.", "{item}... let me look through the glass. Okay, {price}.", "{item}... תְּנִי לִי לְהִסְתַּכֵּל בַּזְּכוּכִית. טוֹב, {price}."]
      ],
      swap: [
        ["{item} תְּמוּרַת {offer}? כְּמוֹ בַּשּׁוּק שֶׁל צַנְעָא!", "Your {item} for my {offer}? Like in the market of Sana'a!"],
        ["אֲנִי נוֹתֵן {offer}, אַתָּה נוֹתֵן {item}. עִסְקָה הוֹגֶנֶת?", "I give {offer}, you give {item}. A fair deal?", "אֲנִי נוֹתֵן {offer}, אַתְּ נוֹתֶנֶת {item}. עִסְקָה הוֹגֶנֶת?"]
      ],
      nobuy: [
        ["זֶה לֹא בִּשְׁבִילִי, בְּנִי. אֲנִי קוֹנֶה אֲבָנִים, גְּבִישִׁים וְכֶסֶף.", "That's not for me, my son. I buy stones, crystals and silver.", "זֶה לֹא בִּשְׁבִילִי, בִּתִּי. אֲנִי קוֹנֶה אֲבָנִים, גְּבִישִׁים וְכֶסֶף."],
        ["לֹא, תּוֹדָה. אֶת זֶה אִי אֶפְשָׁר לִשְׁבֹּץ בְּטַבַּעַת.", "No, thanks. You can't set that in a ring."]
      ],
      giftLove: [
        ["{item}... בִּשְׁבִילִי? יְבָרֶכְךָ הַשֵּׁם, בְּנִי.", "{item}... for me? God bless you, my son.", "{item}... בִּשְׁבִילִי? יְבָרְכֵךְ הַשֵּׁם, בִּתִּי."],
        ["אֵיזוֹ מַתָּנָה! סַבָּא שֶׁלִּי הָיָה אוֹמֵר: לֵב טוֹב שָׁוֶה יוֹתֵר מִזָּהָב.", "What a gift! My grandfather used to say: a good heart is worth more than gold."]
      ],
      giftLike: [
        ["{item}? יָפֶה מְאֹד. תּוֹדָה רַבָּה.", "{item}? Very nice. Thank you very much."],
        ["תּוֹדָה, בְּנִי. זֶה יַעֲמֹד לְיַד הַמְּנוֹרָה שֶׁלִּי.", "Thank you, my son. It'll stand next to my lamp.", "תּוֹדָה, בִּתִּי. זֶה יַעֲמֹד לְיַד הַמְּנוֹרָה שֶׁלִּי."]
      ],
      giftMeh: [
        ["אָה, {item}. תּוֹדָה. אֲנִי בָּטוּחַ שֶׁמִּישֶׁהוּ יִשְׂמַח בָּזֶה.", "Ah, {item}. Thanks. I'm sure someone will enjoy it."],
        ["תּוֹדָה. הַכַּוָּנָה הִיא הָעִקָּר.", "Thank you. It's the thought that counts."]
      ],
      giftHate: [
        ["{item}? עַל הַשֻּׁלְחָן הַנָּקִי שֶׁלִּי? אוֹי, לֹא, לֹא.", "{item}? On my clean workbench? Oh, no, no."],
        ["סְלִיחָה, בְּנִי. אֶת זֶה אֲנִי לֹא יָכוֹל לְקַבֵּל.", "Sorry, my son. That I can't accept.", "סְלִיחָה, בִּתִּי. אֶת זֶה אֲנִי לֹא יָכוֹל לְקַבֵּל."]
      ],
      levelUp: [
        ["אַתָּה סַבְלָן כְּמוֹ צוֹרֵף. אוּלַי יוֹם אֶחָד אֲלַמֵּד אוֹתְךָ.", "You're as patient as a silversmith. Maybe one day I'll teach you.", "אַתְּ סַבְלָנִית כְּמוֹ צוֹרֶפֶת. אוּלַי יוֹם אֶחָד אֲלַמֵּד אוֹתָךְ."],
        ["מֵעַכְשָׁו, הַקָּפֶה עִם הַחַוָּאיִג׳ עָלַי. זֶה תַּבְלִין תֵּימָנִי!", "From now on, the coffee with hawaij is on me. It's a Yemenite spice mix!"]
      ],
      gossip: [
        ["עֶזְרָא וַאֲנִי מִתְוַכְּחִים: הֵל אוֹ חַוָּאיִג׳ בַּקָּפֶה?", "Ezra and I argue: cardamom or hawaij in the coffee?"],
        ["הַכֶּסֶף שֶׁל גַ׳מִיל מַשְׁחִיר אַחֲרֵי שָׁבוּעַ!", "Jamil's silver turns black after a week!"],
        ["רוּתִי מְבִיאָה לִי אַבְנֵי אֵילַת יָפוֹת.", "Ruti brings me beautiful Eilat stones."]
      ],
      jealous: [
        ["קָנִיתָ אֵצֶל {name}? תִּבְדֹּק שֶׁזֶּה כֶּסֶף אֲמִתִּי!", "You bought from {name}? Check that it's real silver!", "קָנִית אֵצֶל {name}? תִּבְדְּקִי שֶׁזֶּה כֶּסֶף אֲמִתִּי!"],
        ["{name}? אֲנִי לֹא אוֹמֵר כְּלוּם. הַמְמְ.", "{name}? I'm not saying anything. Hmm."]
      ],
      request: [
        ["בְּנִי, תּוּכַל לְהָבִיא לִי {item}? יֵשׁ לִי רַעְיוֹן!", "My son, could you bring me {item}? I have an idea!", "בִּתִּי, תּוּכְלִי לְהָבִיא לִי {item}? יֵשׁ לִי רַעְיוֹן!", "My daughter, could you bring me {item}? I have an idea!"],
        ["אִם תִּמְצָא {item}, תָּבִיא לִי. יֵצֵא מִזֶּה תַּכְשִׁיט יָפֶה.", "If you find {item}, bring it to me. A lovely jewel will come of it.", "אִם תִּמְצְאִי {item}, תָּבִיאִי לִי. יֵצֵא מִזֶּה תַּכְשִׁיט יָפֶה."]
      ],
      requestThanks: [
        ["הֵבֵאתָ! יְבָרֶכְךָ הַשֵּׁם.", "You brought it! God bless you.", "הֵבֵאת! יְבָרְכֵךְ הַשֵּׁם."],
        ["תּוֹדָה, בְּנִי. הָרַעְיוֹן שֶׁלִּי יִתְגַּשֵּׁם.", "Thank you, my son. My idea will come true.", "תּוֹדָה, בִּתִּי. הָרַעְיוֹן שֶׁלִּי יִתְגַּשֵּׁם."]
      ],
      waiting: [
        ["עֲדַיִן אֵין {item}? אֵין דָּבָר. צוֹרֵף יוֹדֵעַ לְחַכּוֹת.", "Still no {item}? Never mind. A silversmith knows how to wait."],
        ["הַשֻּׁלְחָן מוּכָן, הַמְּנוֹרָה דּוֹלֶקֶת. רַק {item} חָסֵר.", "The bench is ready, the lamp is on. Only the {item} is missing."]
      ],
      craftPrice: [
        ["{item}? עֲבוֹדַת הַפִילִיגְרָן עוֹלָה {price}.", "{item}? The filigree work costs {price}."],
        ["בִּשְׁבִיל {item}, אֲנִי מְבַקֵּשׁ {price}. וְאֶת הַבְּרָכָה בְּחִנָּם.", "For {item}, I ask {price}. And the blessing is free."]
      ],
      craftWait: [
        ["חוּט אַחֲרֵי חוּט... תַּחֲזֹר עוֹד כַּמָּה דַּקּוֹת, בְּנִי.", "Wire after wire... come back in a few minutes, my son.", "חוּט אַחֲרֵי חוּט... תַּחַזְרִי עוֹד כַּמָּה דַּקּוֹת, בִּתִּי."],
        ["הַכֶּסֶף עוֹד חַם. סַבְלָנוּת.", "The silver is still hot. Patience."]
      ],
      craftReady: [
        ["הִנֵּה {item}. תִּסְתַּכֵּל בָּאוֹר, אֵיךְ זֶה נוֹצֵץ!", "Here's your {item}. Look at it in the light, how it sparkles!", "הִנֵּה {item}. תִּסְתַּכְּלִי בָּאוֹר, אֵיךְ זֶה נוֹצֵץ!"],
        ["גָּמַרְתִּי! הִנֵּה {item}. סַבָּא שֶׁלִּי הָיָה גֵּאֶה.", "Finished! Here's your {item}. My grandfather would be proud."]
      ]
    } },

  // ───────────── streets: petshop (a teenager running her grandma's pet shop; knows every cat) ─────────────
  { id: "petshop", zone: "streets", name: ["מָאיָה", "Maya"], stall: ["הַחַיּוֹת שֶׁל מָאיָה", "Maya's Pet Shop"],
    look: { g: "f", age: "teen", skin: "s3", hair: "ponytail", hairColor: "brown", beard: "none", hat: "beanie", glasses: true, shirt: "#26a69a", apron: "#ffd54f", extra: "none" },
    awning: ["#26a69a", "#fff8e1"],
    style: "friendly",
    markup: 1.1, floor: 0.88, give: 0.5, patience: 4, touchy: 0.4,
    buys: ["petfood", "pettoy"], buyPay: 0.5, swap: true,
    pet: { kind: "parrot", c1: "#43a047", c2: "#fdd835", pat: "solid", name: ["פְּרוֹפֶסוֹר", "Professor"] },
    loves: ["yarn-ball", "pet-treats", "hyrax-greens"], likes: ["petfood", "pettoy", "sweet", "toy", "nature"], hates: ["pickles", "axe"],
    rivals: ["secondhand"], friends: ["fabric", "falafel", "catlady", "student"],
    wants: ["cat-food", "bird-seeds", "collar", "yarn-ball"],
    lines: {
      hello: [
        ["הַיי! סְלִיחָה עַל הַבָּלָגָן, הָאַרְנָב בָּרַח שׁוּב.", "Hi! Sorry about the mess, the rabbit escaped again."],
        ["אַהֲלָן! פְּרוֹפֶסוֹר, תַּגִּיד שָׁלוֹם! ...הוּא בַּיְשָׁן הַיּוֹם.", "Hey! Professor, say hello! ...He's shy today."],
        ["שָׁלוֹם! יֵשׁ לְךָ חַיַּת מַחְמָד? סַפֵּר לִי הַכֹּל!", "Hello! Do you have a pet? Tell me everything!", "שָׁלוֹם! יֵשׁ לָךְ חַיַּת מַחְמָד? סַפְּרִי לִי הַכֹּל!"]
      ],
      price: [
        ["{item}? {price}. הֶחָתוּלִים שֶׁל הַשְּׁכוּנָה מְשֻׁגָּעִים עַל זֶה!", "{item}? {price}. The neighborhood cats are crazy about it!"],
        ["פְּרוֹפֶסוֹר, כַּמָּה זֶה? ...הוּא אוֹמֵר {price}.", "Professor, how much is it? ...He says {price}."],
        ["זֶה {price}. סַבְתָּא שֶׁלִּי קָבְעָה אֶת הַמְּחִירִים, לֹא אֲנִי!", "That's {price}. My grandma set the prices, not me!"]
      ],
      counter: [
        ["{offer}? אֶמְ... סַבְתָּא תִּכְעַס עָלַי. {price}?", "{offer}? Um... Grandma will be mad at me. {price}?"],
        ["{offer}? אוּף, אֲנִי גְּרוּעָה בְּמַשָּׂא וּמַתָּן. {price}, טוֹב?", "{offer}? Ugh, I'm bad at haggling. {price}, okay?"],
        ["{offer}? הַחַיּוֹת פֹּה אוֹכְלוֹת הַמּוֹן, וְזֶה עוֹלֶה לָנוּ! {price}.", "{offer}? The animals here eat loads, and that costs us! {price}."]
      ],
      accept: [
        ["{offer}? סַבָּבָה! רַק אַל תַּגִּיד לְסַבְתָּא.", "{offer}? Cool! Just don't tell Grandma.", "{offer}? סַבָּבָה! רַק אַל תַּגִּידִי לְסַבְתָּא."],
        ["יֶשׁ! {offer}! פְּרוֹפֶסוֹר, רָשַׁמְתָּ?", "Yes! {offer}! Professor, did you write that down?"]
      ],
      final: [
        ["{price}. זֶה בֶּאֱמֶת הֲכִי נָמוּךְ. נִשְׁבַּעַת.", "{price}. That really is the lowest. I swear."],
        ["{price}. אֲנִי צְרִיכָה לִקְנוֹת חוֹל לַחֲתוּלִים, אַתָּה מֵבִין?", "{price}. I need to buy cat litter, you understand?", "{price}. אֲנִי צְרִיכָה לִקְנוֹת חוֹל לַחֲתוּלִים, אַתְּ מְבִינָה?"]
      ],
      refuse: [
        ["סְלִיחָה, לֹא יְכוֹלָה. אֲבָל אַתָּה רוֹצֶה לְלַטֵּף אֶת הָאַרְנָב?", "Sorry, I can't. But do you want to pet the rabbit?", "סְלִיחָה, לֹא יְכוֹלָה. אֲבָל אַתְּ רוֹצָה לְלַטֵּף אֶת הָאַרְנָב?"],
        ["לֹא הַיּוֹם. יֵשׁ לִי מִבְחָן מָחָר.", "Not today. I have a test tomorrow."]
      ],
      insult: [
        ["{offer}?! גַּם הַתֻּכִּי צוֹחֵק עָלֶיךָ!", "{offer}?! Even the parrot is laughing at you!", "{offer}?! גַּם הַתֻּכִּי צוֹחֵק עָלַיִךְ!"],
        ["{offer}? וָאוּ. לֹא. פָּשׁוּט לֹא.", "{offer}? Wow. No. Just no."]
      ],
      confused: [
        ["מָה? הַכְּלָבִים נָבְחוּ. עוֹד פַּעַם?", "What? The dogs were barking. Again?"],
        ["אֶמְ... לֹא הֵבַנְתִּי. פְּרוֹפֶסוֹר, אַתָּה הֵבַנְתָּ?", "Um... I didn't get it. Professor, did you?"]
      ],
      thanks: [
        ["תּוֹדָה! תִּתֵּן לוֹ נְשִׁיקָה מִמֶּנִּי!", "Thanks! Give your pet a kiss from me!", "תּוֹדָה! תִּתְּנִי לוֹ נְשִׁיקָה מִמֶּנִּי!"],
        ["יֶשׁ, תּוֹדָה! עוֹד חַיָּה אַחַת מְאֻשֶּׁרֶת בָּעוֹלָם!", "Yay, thanks! One more happy animal in the world!"]
      ],
      bye: [
        ["בַּיי! תָּבוֹא לְבַקֵּר אֶת הַגּוּרִים!", "Bye! Come visit the babies!", "בַּיי! תָּבוֹאִי לְבַקֵּר אֶת הַגּוּרִים!"],
        ["לְהִתְרָאוֹת! פְּרוֹפֶסוֹר, תַּגִּיד בַּיי! ...״בַּיי, בַּיי!״", "See you! Professor, say bye! ...\"Bye, bye!\""]
      ],
      chat: [
        ["אַחֲרֵי בֵּית הַסֵּפֶר אֲנִי תָּמִיד פֹּה.", "After school I'm always here."],
        ["אֲנִי מַכִּירָה כָּל חָתוּל בְּנַחְלָאוֹת בַּשֵּׁם. יֵשׁ מֵאוֹת!", "I know every cat in Nachlaot by name. There are hundreds!"],
        ["חֲתוּלִים יְשֵׁנִים בְּעֵרֶךְ שֵׁשׁ עֶשְׂרֵה שָׁעוֹת בַּיּוֹם. אֵיזֶה חַיִּים!", "Cats sleep about sixteen hours a day. What a life!"],
        ["תֻּכִּים יְכוֹלִים לִחְיוֹת יוֹתֵר מֵחֲמִשִּׁים שָׁנָה!", "Parrots can live more than fifty years!"],
        ["כֶּלֶב מְכַשְׁכֵּשׁ בַּזָּנָב כְּשֶׁהוּא שָׂמֵחַ. חָתוּל? כְּשֶׁהוּא עַצְבָּנִי!", "A dog wags its tail when it's happy. A cat? When it's annoyed!"],
        ["הַקָּרוֹב שֶׁל שְׁפַן הַסְּלָעִים הוּא הַפִּיל!", "The rock hyrax's relative is the elephant!"]
      ],
      buy: [
        ["{item}? אוֹ, זֶה טוֹב לַחֲתוּלִים! {price}?", "{item}? Oh, that's good for the cats! {price}?"],
        ["{item}? סַבָּבָה, אֲנִי לוֹקַחַת. {price}.", "{item}? Cool, I'll take it. {price}."]
      ],
      swap: [
        ["{item} תְּמוּרַת {offer}? דִּיל!", "Your {item} for my {offer}? Deal!"],
        ["אֲנִי נוֹתֶנֶת {offer}, אַתָּה נוֹתֵן {item}. סַבָּבָה?", "I give {offer}, you give {item}. Cool?", "אֲנִי נוֹתֶנֶת {offer}, אַתְּ נוֹתֶנֶת {item}. סַבָּבָה?"]
      ],
      nobuy: [
        ["אֶמְ, אֲנִי קוֹנָה רַק דְּבָרִים לְחַיּוֹת.", "Um, I only buy things for animals."],
        ["לֹא, תּוֹדָה. פְּרוֹפֶסוֹר אוֹמֵר ׳לֹא, לֹא, לֹא׳.", "No, thanks. Professor says 'no, no, no'."]
      ],
      giftLove: [
        ["{item}?! אֲנִי מֵתָה! זֶה הַדָּבָר הֲכִי חָמוּד בָּעוֹלָם!", "{item}?! I'm dying! It's the cutest thing in the world!"],
        ["תּוֹדָה, תּוֹדָה, תּוֹדָה! פְּרוֹפֶסוֹר, תִּרְאֶה מָה קִבַּלְנוּ!", "Thank you, thank you, thank you! Professor, look what we got!"]
      ],
      giftLike: [
        ["{item}? סַבָּבָה! תּוֹדָה!", "{item}? Cool! Thanks!"],
        ["אוֹ, נֶחְמָד! הַחֲתוּלִים יִשְׂמְחוּ. אוּלַי.", "Oh, nice! The cats will be happy. Maybe."]
      ],
      giftMeh: [
        ["אֶמְ... {item}? תּוֹדָה, נִרְאֶה לִי.", "Um... {item}? Thanks, I guess."],
        ["תּוֹדָה. אֲנִי אֶשְׁאַל אֶת סַבְתָּא מָה עוֹשִׂים עִם זֶה.", "Thanks. I'll ask Grandma what you do with it."]
      ],
      giftHate: [
        ["{item}?! זֶה מְסֻכָּן לְחַיּוֹת! תַּרְחִיק אֶת זֶה מֵהֶחָתוּלִים!", "{item}?! That's dangerous for animals! Keep it away from the cats!", "{item}?! זֶה מְסֻכָּן לְחַיּוֹת! תַּרְחִיקִי אֶת זֶה מֵהֶחָתוּלִים!"],
        ["אִיכְס. לֹא, תּוֹדָה. סְלִיחָה, אֲבָל אִיכְס.", "Ew. No, thanks. Sorry, but ew."]
      ],
      levelUp: [
        ["אַתָּה כְּבָר חֵלֶק מֵהַחֲנוּת! רוֹצֶה לָתֵת אֹכֶל לַדָּגִים?", "You're part of the shop now! Want to feed the fish?", "אַתְּ כְּבָר חֵלֶק מֵהַחֲנוּת! רוֹצָה לָתֵת אֹכֶל לַדָּגִים?"],
        ["פְּרוֹפֶסוֹר לָמַד אֶת הַשֵּׁם שֶׁלְּךָ! זֶה כָּבוֹד גָּדוֹל.", "Professor learned your name! That's a big honor.", "פְּרוֹפֶסוֹר לָמַד אֶת הַשֵּׁם שֶׁלָּךְ! זֶה כָּבוֹד גָּדוֹל."]
      ],
      gossip: [
        ["סַסּוֹן נוֹתֵן לַכֶּלֶב שֶׁלּוֹ פָלָאפֶל. אָסוּר!", "Sasson gives his dog falafel. Not allowed!"],
        ["שִׁימִי מוֹצֵא גּוּרֵי חֲתוּלִים בַּקֻּפְסָאוֹת שֶׁלּוֹ!", "Shimi finds kittens in his boxes!"],
        ["חַנָּה מַאֲכִילָה אַרְבָּעִים חֲתוּלִים. אֲנִי אוֹהֶבֶת אוֹתָהּ!", "Chana feeds forty cats. I love her!"],
        ["מַרְגָּלִית יוֹדַעַת הַכֹּל עַל כֻּלָּם. הַכֹּל!", "Margalit knows everything about everyone. Everything!"]
      ],
      jealous: [
        ["קָנִיתָ אֵצֶל {name}? בְּסֵדֶר... אֲנִי לֹא נֶעֱלֶבֶת. טוֹב, קְצָת.", "You bought from {name}? Okay... I'm not offended. Okay, a little.", "קָנִית אֵצֶל {name}? בְּסֵדֶר... אֲנִי לֹא נֶעֱלֶבֶת. טוֹב, קְצָת."],
        ["{name}? אוּף. פְּרוֹפֶסוֹר, תַּגִּיד לוֹ מָה אֲנַחְנוּ חוֹשְׁבִים.", "{name}? Ugh. Professor, tell them what we think.", "{name}? אוּף. פְּרוֹפֶסוֹר, תַּגִּיד לָהּ מָה אֲנַחְנוּ חוֹשְׁבִים."]
      ],
      request: [
        ["אַתָּה יָכוֹל לְהָבִיא לִי {item}? נִגְמַר לָנוּ, וְהַחֲתוּלִים מְחַכִּים.", "Could you bring me {item}? We ran out, and the cats are waiting.", "אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? נִגְמַר לָנוּ, וְהַחֲתוּלִים מְחַכִּים."],
        ["אֲנִי צְרִיכָה {item} דָּחוּף! וַאֲנִי בְּבֵית סֵפֶר עַד אַרְבַּע...", "I need {item} urgently! And I'm at school till four..."]
      ],
      requestThanks: [
        ["יֶשׁ! הֵבֵאתָ! אַתָּה הָאַלּוּף!", "Yay! You brought it! You're the champ!", "יֶשׁ! הֵבֵאת! אַתְּ הָאַלּוּפָה!"],
        ["תּוֹדָה! הַחֲתוּלִים אוֹמְרִים ׳מְיָאוּ׳. זֶה ׳תּוֹדָה׳ בְּשָׂפַת חֲתוּלִים.", "Thanks! The cats say 'meow'. That's 'thank you' in Cat."]
      ],
      waiting: [
        ["עֲדַיִן אֵין {item}? הַחֲתוּלִים מִסְתַּכְּלִים עָלַי עִם עֵינַיִם גְּדוֹלוֹת...", "Still no {item}? The cats are looking at me with big eyes..."],
        ["אַל תִּשְׁכַּח: {item}! פְּרוֹפֶסוֹר זוֹכֵר הַכֹּל.", "Don't forget: {item}! Professor remembers everything.", "אַל תִּשְׁכְּחִי: {item}! פְּרוֹפֶסוֹר זוֹכֵר הַכֹּל."]
      ]
    } },

  // ───────────── streets: secondhand (bric-a-brac, furniture & stall fixtures; buys almost anything, cheaply) ─────────────
  { id: "secondhand", zone: "streets", name: ["שִׁימִי", "Shimi"], stall: ["יַד שְׁנִיָּה אֵצֶל שִׁימִי", "Shimi's Secondhand"],
    look: { g: "m", age: "adult", skin: "s3", hair: "curly", hairColor: "brown", beard: "full", hat: "cap", glasses: false, shirt: "#ff7043", apron: "#5d4037", extra: "none" },
    awning: ["#6d4c41", "#ffe0b2"],
    style: "tough",
    markup: 1.2, floor: 0.75, give: 0.55, patience: 6, touchy: 0.35,
    buys: ["stone", "crystal", "fossil", "shell", "beach", "nature", "coin", "antique", "jewelry", "craft", "clothing", "clothes",
      "toy", "book", "music", "souvenir", "home", "tool", "fixture", "decor", "furniture", "wood", "cloth", "supply", "pettoy"],
    buyPay: 0.35, swap: true,
    pet: { kind: "hedgehog", c1: "#8d6e63", c2: "#d7ccc8", pat: "solid", name: ["קוֹצִי", "Kotzi"] },
    loves: ["old-key", "record", "message-bottle"], likes: ["antique", "furniture", "fixture", "toy", "book", "coin"], hates: ["pickles", "deadsea-mud"],
    rivals: ["flea", "carpenter", "petshop"], friends: ["antiques", "makolet"],
    wants: ["old-key", "record", "fixture-crate", "stamp"],
    lines: {
      hello: [
        ["בּוֹא, בּוֹא! פֹּה כָּל דָּבָר הוּא אוֹצָר! כִּמְעַט.", "Come in, come in! Here everything is a treasure! Almost.", "בּוֹאִי, בּוֹאִי! פֹּה כָּל דָּבָר הוּא אוֹצָר! כִּמְעַט."],
        ["אַהֲלָן! תִּזָּהֵר מֵהָעֲרֵמָה מִשְּׂמֹאל, הִיא זָזָה.", "Hi! Watch out for the pile on the left, it moves.", "אַהֲלָן! תִּזָּהֲרִי מֵהָעֲרֵמָה מִשְּׂמֹאל, הִיא זָזָה."],
        ["שָׁלוֹם! מַשֶּׁהוּ לִמְכֹּר? מַשֶּׁהוּ לִקְנוֹת? אֲנִי עוֹשֶׂה הַכֹּל!", "Hello! Something to sell? Something to buy? I do it all!"]
      ],
      price: [
        ["{item}? {price}. מְצִיאָה! כְּמוֹ חָדָשׁ. כְּמוֹ כִּמְעַט חָדָשׁ.", "{item}? {price}. A bargain! Like new. Like almost new."],
        ["{price}. זֶה הָיָה שַׁיָּךְ לְשַׂחְקָן מְפֻרְסָם. אוֹ לַשָּׁכֵן שֶׁלּוֹ.", "{price}. It belonged to a famous actor. Or his neighbor."],
        ["זֶה? {price}. תְּנַקֶּה קְצָת אָבָק, וְזֶה מַבְרִיק!", "This? {price}. Wipe off a little dust, and it shines!", "זֶה? {price}. תְּנַקִּי קְצָת אָבָק, וְזֶה מַבְרִיק!"]
      ],
      counter: [
        ["{offer}? אָחִי, גַּם אֲנִי מְשַׁלֵּם שְׂכַר דִּירָה! {price}.", "{offer}? Bro, I pay rent too! {price}.", "{offer}? אֲחוֹתִי, גַּם אֲנִי מְשַׁלֵּם שְׂכַר דִּירָה! {price}.", "{offer}? Sis, I pay rent too! {price}."],
        ["{offer}? בּוֹא נַחְלִיט בְּיַחַד: {price}.", "{offer}? Let's decide together: {price}.", "{offer}? בּוֹאִי נַחְלִיט בְּיַחַד: {price}."],
        ["{offer}? חָה! אַתָּה לוֹמֵד מַהֵר. {price}.", "{offer}? Ha! You learn fast. {price}.", "{offer}? חָה! אַתְּ לוֹמֶדֶת מַהֵר. {price}."]
      ],
      accept: [
        ["{offer}! סָגַרְנוּ! עוֹד דָּבָר יָצָא מֵהַחֲנוּת, יֵשׁ מָקוֹם לִנְשֹׁם!", "{offer}! Deal! One more thing out of the shop, now there's room to breathe!"],
        ["יַאלְלָה, {offer}. קַח לִפְנֵי שֶׁאֲנִי מִתְאַהֵב בּוֹ שׁוּב.", "Yalla, {offer}. Take it before I fall in love with it again.", "יַאלְלָה, {offer}. קְחִי לִפְנֵי שֶׁאֲנִי מִתְאַהֵב בּוֹ שׁוּב."]
      ],
      final: [
        ["{price}. אַחֶרֶת זֶה חוֹזֵר לָעֲרֵמָה!", "{price}. Otherwise it goes back on the pile!"],
        ["{price}, וְזֶהוּ. גַּם לִמְצִיאוֹת יֵשׁ גְּבוּל.", "{price}, and that's it. Even bargains have limits."]
      ],
      refuse: [
        ["לֹא, אָחִי. אֲבָל תִּסְתּוֹבֵב, יֵשׁ עוֹד שְׁלוֹשָׁה חֲדָרִים!", "No, bro. But look around, there are three more rooms!", "לֹא, אֲחוֹתִי. אֲבָל תִּסְתּוֹבְבִי, יֵשׁ עוֹד שְׁלוֹשָׁה חֲדָרִים!"],
        ["אֵין עִסְקָה. מָחָר יַגִּיעוּ דְּבָרִים חֲדָשִׁים!", "No deal. New things arrive tomorrow!"]
      ],
      insult: [
        ["{offer}?! בִּשְׁבִיל זֶה תִּקְנֶה... אֶת הָאָבָק.", "{offer}?! For that you can buy... the dust.", "{offer}?! בִּשְׁבִיל זֶה תִּקְנִי... אֶת הָאָבָק."],
        ["{offer}? אֲפִילוּ צִילָה מִיָּפוֹ לֹא הָיְתָה מַצִּיעָה דָּבָר כָּזֶה!", "{offer}? Even Tzila from Jaffa wouldn't offer something like that!"]
      ],
      confused: [
        ["מָה? מֵאֲחוֹרֵי הָאָרוֹן לֹא שׁוֹמְעִים טוֹב. עוֹד פַּעַם!", "What? You can't hear well behind the wardrobe. Again!"],
        ["לֹא הֵבַנְתִּי, אָחִי. אַתָּה קוֹנֶה אוֹ מוֹכֵר?", "Didn't get it, bro. Are you buying or selling?", "לֹא הֵבַנְתִּי, אֲחוֹתִי. אַתְּ קוֹנָה אוֹ מוֹכֶרֶת?"]
      ],
      thanks: [
        ["תּוֹדָה! וְאִם זֶה נִשְׁבָּר, זֶה הָיָה כָּכָה. סְתָם, סְתָם!", "Thanks! And if it breaks, it came that way. Just kidding!"],
        ["תִּתְחַדֵּשׁ! עוֹד אוֹצָר מָצָא בַּיִת!", "Enjoy it! Another treasure found a home!", "תִּתְחַדְּשִׁי! עוֹד אוֹצָר מָצָא בַּיִת!"]
      ],
      bye: [
        ["בַּיי! וְאִם יֵשׁ לְךָ דְּבָרִים יְשָׁנִים בַּבַּיִת, אֲנִי קוֹנֶה!", "Bye! And if you have old things at home, I'm buying!", "בַּיי! וְאִם יֵשׁ לָךְ דְּבָרִים יְשָׁנִים בַּבַּיִת, אֲנִי קוֹנֶה!"],
        ["לְהִתְרָאוֹת! תִּזָּהֵר בַּיְּצִיאָה, יֵשׁ שָׁם קֻמְקוּם.", "See you! Careful on the way out, there's a kettle there.", "לְהִתְרָאוֹת! תִּזָּהֲרִי בַּיְּצִיאָה, יֵשׁ שָׁם קֻמְקוּם."]
      ],
      chat: [
        ["פַּעַם מָצָאתִי בְּתוֹךְ אָרוֹן יָשָׁן מִכְתָּב מִלִּפְנֵי מֵאָה שָׁנָה!", "Once I found a letter from a hundred years ago inside an old wardrobe!"],
        ["יַד שְׁנִיָּה זֶה טוֹב לְכַדּוּר הָאָרֶץ!", "Secondhand is good for the planet!"],
        ["קוֹצִי הַקִּפּוֹד גָּר מֵאֲחוֹרֵי הַסְּפָרִים!", "Kotzi the hedgehog lives behind the books!"],
        ["קִפּוֹדִים יְשֵׁנִים בַּיּוֹם, כְּמוֹ כַּדּוּר קָטָן.", "Hedgehogs sleep in the day, like a little ball."],
        ["צָרִיךְ מַשֶּׁהוּ לַדּוּכָן? יֵשׁ לִי שֻׁלְחָנוֹת וּמַדָּפִים!", "Need something for your stall? I've got tables and shelves!", "צְרִיכָה מַשֶּׁהוּ לַדּוּכָן? יֵשׁ לִי שֻׁלְחָנוֹת וּמַדָּפִים!"],
        ["אֲנִי קוֹנֶה כִּמְעַט הַכֹּל. אֲבָל בְּזוֹל!", "I buy almost anything. But cheap!"]
      ],
      buy: [
        ["{item}? אֲנִי לוֹקֵחַ! {price}. מְחִיר טוֹב!", "{item}? I'll take it! {price}. Good price!"],
        ["{item}... יֵשׁ לִי כְּבָר שְׁלוֹשָׁה. אֲבָל בְּסֵדֶר, {price}.", "{item}... I already have three. But okay, {price}."],
        ["{item}? מְצִיאָה! בִּשְׁבִילִי, לֹא בִּשְׁבִילְךָ. {price}.", "{item}? A bargain! For me, not for you. {price}.", "{item}? מְצִיאָה! בִּשְׁבִילִי, לֹא בִּשְׁבִילֵךְ. {price}."]
      ],
      swap: [
        ["{item} תְּמוּרַת {offer}? אֲנִי אוֹהֵב הַחְלָפוֹת!", "Your {item} for my {offer}? I love swaps!"],
        ["אֲנִי נוֹתֵן {offer}, אַתָּה נוֹתֵן {item}. כֻּלָּם מְרֻצִּים!", "I give {offer}, you give {item}. Everybody's happy!", "אֲנִי נוֹתֵן {offer}, אַתְּ נוֹתֶנֶת {item}. כֻּלָּם מְרֻצִּים!"]
      ],
      nobuy: [
        ["אֶת זֶה? אֲפִילוּ אֲנִי לֹא קוֹנֶה. וַאֲנִי קוֹנֶה הַכֹּל!", "That? Even I don't buy that. And I buy everything!"],
        ["אֹכֶל? לֹא, אָחִי. זֶה יִתְקַלְקֵל לִי בֵּין הָעֲרֵמוֹת.", "Food? No, bro. It'll go bad between my piles.", "אֹכֶל? לֹא, אֲחוֹתִי. זֶה יִתְקַלְקֵל לִי בֵּין הָעֲרֵמוֹת."]
      ],
      giftLove: [
        ["{item}! אוֹצָר! אֲנִי שָׂם אֶת זֶה בַּחַלּוֹן, וְזֶה לֹא לִמְכִירָה!", "{item}! A treasure! I'm putting it in the window, and it's not for sale!"],
        ["וָאוּ! אַף אֶחָד אַף פַּעַם לֹא נוֹתֵן לִי כְּלוּם. בְּדֶרֶךְ כְּלָל אֲנִי הַקּוֹנֶה!", "Wow! Nobody ever gives me anything. Usually I'm the one buying!"]
      ],
      giftLike: [
        ["{item}? יֹפִי! זֶה יִמָּכֵר מַהֵר. סְתָם! אֲנִי שׁוֹמֵר.", "{item}? Great! That'll sell fast. Kidding! I'm keeping it."],
        ["תּוֹדָה, אָחִי! יֵשׁ לִי בְּדִיּוּק אֶת הַמָּקוֹם בִּשְׁבִילוֹ.", "Thanks, bro! I have exactly the spot for it.", "תּוֹדָה, אֲחוֹתִי! יֵשׁ לִי בְּדִיּוּק אֶת הַמָּקוֹם בִּשְׁבִילוֹ."]
      ],
      giftMeh: [
        ["אָה, {item}. יֵשׁ לִי כְּבָר עֶשְׂרִים כָּאֵלֶּה. אֲבָל תּוֹדָה!", "Ah, {item}. I already have twenty of those. But thanks!"],
        ["תּוֹדָה. זֶה הוֹלֵךְ לָעֲרֵמָה. עֲרֵמָה טוֹבָה!", "Thanks. It goes on the pile. A good pile!"]
      ],
      giftHate: [
        ["{item}? זֶה יַבְרִיחַ לִי אֶת הַלָּקוֹחוֹת! לֹא, לֹא.", "{item}? That'll scare off my customers! No, no."],
        ["אֲפִילוּ אֲנִי לֹא יָכוֹל לִמְכֹּר אֶת זֶה. וַאֲנִי מוֹכֵר הַכֹּל!", "Even I can't sell that. And I sell everything!"]
      ],
      levelUp: [
        ["אַתָּה חָבֵר שֶׁל הַחֲנוּת עַכְשָׁו!", "You're a friend of the shop now!", "אַתְּ חֲבֵרָה שֶׁל הַחֲנוּת עַכְשָׁו!"],
        ["בּוֹא, אַרְאֶה לְךָ אֶת הַחֶדֶר הַסּוֹדִי!", "Come, I'll show you the secret room!", "בּוֹאִי, אַרְאֶה לָךְ אֶת הַחֶדֶר הַסּוֹדִי!"]
      ],
      gossip: [
        ["צִילָה תָּמִיד מַגִּיעָה לָאֲרוֹנוֹת הַיְשָׁנִים רִאשׁוֹנָה!", "Tzila always gets to the old wardrobes first!"],
        ["נַחוּם אוֹמֵר שֶׁלַּכִּסְאוֹת שֶׁלִּי אֵין נְשָׁמָה!", "Nachum says my chairs have no soul!"],
        ["אֲנִי שׁוֹלֵחַ לְאַבּוּ סָלִים כָּל מַטְבֵּעַ יָשָׁן.", "I send Abu Salim every old coin."],
        ["מָאיָה כּוֹעֶסֶת עָלַי: יֵשׁ חֲתוּלִים בַּקֻּפְסָאוֹת שֶׁלִּי!", "Maya is mad at me: there are cats in my boxes!"]
      ],
      jealous: [
        ["קָנִיתָ אֵצֶל {name}? אֶצְלִי יֵשׁ אָבָק בְּחִנָּם!", "You bought from {name}? I give free dust!", "קָנִית אֵצֶל {name}? אֶצְלִי יֵשׁ אָבָק בְּחִנָּם!"],
        ["{name}?! אוֹי, אָחִי, שָׁבַרְתָּ לִי אֶת הַלֵּב!", "{name}?! Oy, bro, you broke my heart!", "{name}?! אוֹי, אֲחוֹתִי, שָׁבַרְתְּ לִי אֶת הַלֵּב!", "{name}?! Oy, sis, you broke my heart!"]
      ],
      request: [
        ["אַתָּה יָכוֹל לְהָבִיא לִי {item}? יֵשׁ לִי לָקוֹחַ שֶׁמְּחַפֵּשׂ.", "Could you bring me {item}? I've got a customer looking for one.", "אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? יֵשׁ לִי לָקוֹחַ שֶׁמְּחַפֵּשׂ."],
        ["אִם תִּמְצָא {item}, אֲנִי קוֹנֶה! טוֹב, אַתָּה יוֹדֵעַ, בְּזוֹל.", "If you find {item}, I'm buying! Well, you know, cheap.", "אִם תִּמְצְאִי {item}, אֲנִי קוֹנֶה! טוֹב, אַתְּ יוֹדַעַת, בְּזוֹל."]
      ],
      requestThanks: [
        ["הֵבֵאתָ! הַלָּקוֹחַ שֶׁלִּי יִשְׂמַח. וַאֲנִי עוֹד יוֹתֵר!", "You brought it! My customer will be happy. And me even more!", "הֵבֵאת! הַלָּקוֹחַ שֶׁלִּי יִשְׂמַח. וַאֲנִי עוֹד יוֹתֵר!"],
        ["יֹפִי! אַתָּה מְצֻיָּן בִּמְצִיאַת דְּבָרִים. אוּלַי תַּעֲבֹד אֶצְלִי?", "Great! You're excellent at finding things. Maybe you should work for me?", "יֹפִי! אַתְּ מְצֻיֶּנֶת בִּמְצִיאַת דְּבָרִים. אוּלַי תַּעַבְדִי אֶצְלִי?"]
      ],
      waiting: [
        ["נוּ? {item}? הַלָּקוֹחַ שֶׁלִּי מִתְקַשֵּׁר כָּל שָׁעָה!", "Well? {item}? My customer calls every hour!"],
        ["אֲנִי עוֹד מְחַכֶּה. {item}, זוֹכֵר?", "I'm still waiting. {item}, remember?", "אֲנִי עוֹד מְחַכֶּה. {item}, זוֹכֶרֶת?"]
      ]
    } },

  // ───────────── streets: falafel (cheap food, endless jokes, and his dog Hummus) ─────────────
  { id: "falafel", zone: "streets", name: ["סַסּוֹן", "Sasson"], stall: ["פָלָאפֶל סַסּוֹן", "Sasson's Falafel"],
    look: { g: "m", age: "adult", skin: "s4", hair: "short", hairColor: "black", beard: "mustache", hat: "bandana", glasses: false, shirt: "#fff176", apron: "#e65100", extra: "none" },
    awning: ["#f9a825", "#fffde7"],
    style: "friendly",
    markup: 1.05, floor: 0.9, give: 0.4, patience: 3, touchy: 0.45,
    buys: [], buyPay: 0.5, swap: false,
    pet: { kind: "dog", c1: "#d9b77e", c2: "#f5e6c8", pat: "solid", name: ["חוּמוּס", "Hummus"] },
    loves: ["tahini", "lemon", "dog-ball"], likes: ["food", "produce", "spice", "drink", "pettoy"], hates: ["beauty", "mud"],
    rivals: ["makolet", "kiosk", "tailor"], friends: ["kaak", "produce", "petshop", "grandpa", "busker"],
    wants: ["tahini", "olive-oil", "lemon", "dog-food"],
    lines: {
      hello: [
        ["פָלָאפֶל! פָלָאפֶל חַם! חֲצִי מָנָה, מָנָה, מָנָה וָחֵצִי!", "Falafel! Hot falafel! Half portion, portion, portion and a half!"],
        ["אַהֲלָן, אַלּוּף! רוֹצֶה לִשְׁמֹעַ בְּדִיחָה?", "Hey, champ! Want to hear a joke?", "אַהֲלָן, אַלּוּפָה! רוֹצָה לִשְׁמֹעַ בְּדִיחָה?"],
        ["חוּמוּס, תַּגִּיד שָׁלוֹם! ...לֹא אַתָּה, הַכֶּלֶב.", "Hummus, say hello! ...Not you, the dog.", "חוּמוּס, תַּגִּיד שָׁלוֹם! ...לֹא אַתְּ, הַכֶּלֶב."]
      ],
      price: [
        ["{item}? {price}. וְהַבְּדִיחָה בְּחִנָּם!", "{item}? {price}. And the joke is free!"],
        ["{price}, וַחֲמוּצִים תָּשִׂים כַּמָּה שֶׁאַתָּה רוֹצֶה.", "{price}, and you can pile on as many pickles as you want.", "{price}, וַחֲמוּצִים תָּשִׂימִי כַּמָּה שֶׁאַתְּ רוֹצָה."],
        ["זֶה {price}. הֲכִי זוֹל בִּירוּשָׁלַיִם, אוּלַי בָּעוֹלָם!", "That's {price}. Cheapest in Jerusalem, maybe in the world!"]
      ],
      counter: [
        ["{offer}? אָחִי, זֶה כְּבָר כִּמְעַט בְּחִנָּם! {price}.", "{offer}? Bro, it's already almost free! {price}.", "{offer}? אֲחוֹתִי, זֶה כְּבָר כִּמְעַט בְּחִנָּם! {price}."],
        ["{offer}? אֲנִי אַגִּיד לְךָ בְּדִיחָה: {offer}! חָה! {price}.", "{offer}? I'll tell you a joke: {offer}! Ha! {price}.", "{offer}? אֲנִי אַגִּיד לָךְ בְּדִיחָה: {offer}! חָה! {price}."],
        ["{offer}? טוֹב, {price}, וַחֲבִילַת פִּתּוֹת בְּמַתָּנָה.", "{offer}? Okay, {price}, plus a pack of pitas for free."]
      ],
      accept: [
        ["{offer}? יַאלְלָה, סַבָּבָה! בְּתֵאָבוֹן, אַלּוּף!", "{offer}? Yalla, cool! Enjoy, champ!", "{offer}? יַאלְלָה, סַבָּבָה! בְּתֵאָבוֹן, אַלּוּפָה!"],
        ["{offer}. בְּסֵדֶר. חוּמוּס, לֹא לִבְכּוֹת, זֶה בְּסֵדֶר.", "{offer}. Fine. Hummus, don't cry, it's okay."]
      ],
      final: [
        ["{price}. זֶה הַמְּחִיר, וְזֹאת לֹא בְּדִיחָה.", "{price}. That's the price, and that's no joke."],
        ["{price}. גַּם הַכֶּלֶב שֶׁלִּי מְשַׁלֵּם אֶת זֶה. בְּכִשְׁכּוּשֵׁי זָנָב.", "{price}. Even my dog pays that. In tail wags."]
      ],
      refuse: [
        ["לֹא, אָחִי. אֲבָל קַח כַּדּוּר פָלָאפֶל לִטְעִימָה.", "No, bro. But take a falafel ball to taste.", "לֹא, אֲחוֹתִי. אֲבָל קְחִי כַּדּוּר פָלָאפֶל לִטְעִימָה."],
        ["לֹא יָכוֹל. הַשֶּׁמֶן יָקָר, הַחוּמוּס יָקָר, וְהַכֶּלֶב אוֹכֵל הַרְבֵּה!", "Can't. Oil is expensive, chickpeas are expensive, and the dog eats a lot!"]
      ],
      insult: [
        ["{offer}? בִּשְׁבִיל זֶה אֲנִי נוֹתֵן לְךָ... לְהָרִיחַ.", "{offer}? For that I'll let you... smell it.", "{offer}? בִּשְׁבִיל זֶה אֲנִי נוֹתֵן לָךְ... לְהָרִיחַ."],
        ["{offer}?! אֲפִילוּ חוּמוּס נָבַח עָלֶיךָ עַכְשָׁו.", "{offer}?! Even Hummus just barked at you.", "{offer}?! אֲפִילוּ חוּמוּס נָבַח עָלַיִךְ עַכְשָׁו."]
      ],
      confused: [
        ["מָה? הַשֶּׁמֶן מְבַעְבֵּעַ, לֹא שָׁמַעְתִּי!", "What? The oil is sizzling, I didn't hear!"],
        ["לֹא הֵבַנְתִּי, אַלּוּף. חָרִיף אוֹ לֹא חָרִיף?", "Didn't get it, champ. Spicy or not spicy?", "לֹא הֵבַנְתִּי, אַלּוּפָה. חָרִיף אוֹ לֹא חָרִיף?"]
      ],
      thanks: [
        ["בְּתֵאָבוֹן! וְאַל תִּתֵּן לְחוּמוּס, הוּא בְּדִיאֶטָה.", "Enjoy! And don't give any to Hummus, he's on a diet.", "בְּתֵאָבוֹן! וְאַל תִּתְּנִי לְחוּמוּס, הוּא בְּדִיאֶטָה."],
        ["תּוֹדָה! לָמָּה הַפָלָאפֶל עָגֹל? כְּדֵי שֶׁיִּתְגַּלְגֵּל לְךָ יָשָׁר לַפֶּה!", "Thanks! Why is falafel round? So it rolls straight into your mouth!", "תּוֹדָה! לָמָּה הַפָלָאפֶל עָגֹל? כְּדֵי שֶׁיִּתְגַּלְגֵּל לָךְ יָשָׁר לַפֶּה!"]
      ],
      bye: [
        ["בַּיי, אַלּוּף! תַּחֲזֹר כְּשֶׁאַתָּה רָעֵב!", "Bye, champ! Come back when you're hungry!", "בַּיי, אַלּוּפָה! תַּחַזְרִי כְּשֶׁאַתְּ רְעֵבָה!"],
        ["לְהִתְרָאוֹת! חוּמוּס, תְּנוֹפֵף בַּזָּנָב!", "See you! Hummus, wave your tail!"]
      ],
      chat: [
        ["פָלָאפֶל עוֹשִׂים מֵחוּמוּס טָחוּן, פֶּטְרוֹזִילְיָה וְתַבְלִינִים. וְהַרְבֵּה אַהֲבָה!", "Falafel is made from ground chickpeas, parsley and spices. And lots of love!"],
        ["מָה אָמַר הַפָלָאפֶל לַפִּתָּה? ׳אַתְּ הַבַּיִת שֶׁלִּי!׳", "What did the falafel say to the pita? 'You're my home!'"],
        ["לָמָּה הָעַגְבָנִיָּה הִסְמִיקָה? כִּי הִיא רָאֲתָה אֶת הַסָּלָט מִתְלַבֵּשׁ!", "Why did the tomato blush? Because it saw the salad dressing!"],
        ["סַבָּא שֶׁלִּי בָּא מֵעִירָאק וּפָתַח פֹּה דּוּכָן.", "My grandpa came from Iraq and opened a stand here."],
        ["עַמְבָּה זֶה רֹטֶב מַנְגּוֹ חָמוּץ. טָעִים!", "Amba is a tangy mango sauce. Yummy!"],
        ["חוּמוּס הַכֶּלֶב הוּא הַמְּנַהֵל פֹּה!", "Hummus the dog is the boss here!"]
      ],
      buy: [
        ["{item}? אָשִׂים אֶת זֶה בַּפִּתָּה! {price}.", "{item}? I'll put it in the pita! {price}."],
        ["{item}? טוֹב, {price}. אֲבָל רַק כִּי אַתָּה מַצְחִיק.", "{item}? Okay, {price}. But only because you're funny.", "{item}? טוֹב, {price}. אֲבָל רַק כִּי אַתְּ מַצְחִיקָה."]
      ],
      swap: [
        ["{item} תְּמוּרַת {offer}? עִסְקָה עִם טְחִינָה!", "Your {item} for my {offer}? A deal with tahini on top!"],
        ["אֲנִי נוֹתֵן {offer}, אַתָּה נוֹתֵן {item}. סַבָּבָה?", "I give {offer}, you give {item}. Cool?", "אֲנִי נוֹתֵן {offer}, אַתְּ נוֹתֶנֶת {item}. סַבָּבָה?"]
      ],
      nobuy: [
        ["אָחִי, אֲנִי מוֹכֵר פָלָאפֶל, לֹא קוֹנֶה דְּבָרִים.", "Bro, I sell falafel, I don't buy stuff.", "אֲחוֹתִי, אֲנִי מוֹכֵר פָלָאפֶל, לֹא קוֹנֶה דְּבָרִים."],
        ["זֶה? אֶפְשָׁר לְטַגֵּן אֶת זֶה? לֹא? אָז לֹא.", "That? Can you fry it? No? Then no."]
      ],
      giftLove: [
        ["{item}?! בִּשְׁבִילִי? מֵרֹב שִׂמְחָה אֲנִי נוֹתֵן לְךָ מָנָה בְּחִנָּם!", "{item}?! For me? I'm so happy, I'm giving you a free portion!", "{item}?! בִּשְׁבִילִי? מֵרֹב שִׂמְחָה אֲנִי נוֹתֵן לָךְ מָנָה בְּחִנָּם!"],
        ["אֵין עָלֶיךָ! חוּמוּס, תִּרְאֶה מָה קִבַּלְנוּ!", "You're the best! Hummus, look what we got!", "אֵין עָלַיִךְ! חוּמוּס, תִּרְאֶה מָה קִבַּלְנוּ!"]
      ],
      giftLike: [
        ["{item}? יֹפִי! תּוֹדָה, אַלּוּף.", "{item}? Great! Thanks, champ.", "{item}? יֹפִי! תּוֹדָה, אַלּוּפָה."],
        ["נֶחְמָד! אָשִׂים אֶת זֶה לְיַד הַקֻּפָּה.", "Nice! I'll put it next to the register."]
      ],
      giftMeh: [
        ["{item}? אֶפְשָׁר לֶאֱכֹל אֶת זֶה? לֹא? טוֹב, תּוֹדָה.", "{item}? Can you eat it? No? Okay, thanks."],
        ["תּוֹדָה... חוּמוּס, אַתָּה רוֹצֶה אֶת זֶה? גַּם הוּא לֹא.", "Thanks... Hummus, do you want it? He doesn't either."]
      ],
      giftHate: [
        ["{item}? לְיַד הַשֶּׁמֶן הָרוֹתֵחַ? אַתָּה מְשֻׁגָּע?", "{item}? Next to the boiling oil? Are you crazy?", "{item}? לְיַד הַשֶּׁמֶן הָרוֹתֵחַ? אַתְּ מְשֻׁגַּעַת?"],
        ["לֹא, תּוֹדָה, אַלּוּף. גַּם לֹא תְּמוּרַת בְּדִיחָה.", "No thanks, champ. Not even in exchange for a joke.", "לֹא, תּוֹדָה, אַלּוּפָה. גַּם לֹא תְּמוּרַת בְּדִיחָה."]
      ],
      levelUp: [
        ["מֵעַכְשָׁו אַתָּה מְקַבֵּל כַּדּוּר פָלָאפֶל נוֹסָף בְּכָל מָנָה!", "From now on you get an extra falafel ball in every portion!", "מֵעַכְשָׁו אַתְּ מְקַבֶּלֶת כַּדּוּר פָלָאפֶל נוֹסָף בְּכָל מָנָה!"],
        ["חוּמוּס נוֹתֵן לְךָ יָד! זֶה אוֹמֵר שֶׁאַתָּה מִשְׁפָּחָה.", "Hummus is giving you his paw! That means you're family.", "חוּמוּס נוֹתֵן לָךְ יָד! זֶה אוֹמֵר שֶׁאַתְּ מִשְׁפָּחָה."]
      ],
      gossip: [
        ["שְׁמוּלִיק כּוֹעֵס עַל הַכִּסְאוֹת שֶׁלִּי, אֲבָל יוֹשֵׁב עֲלֵיהֶם!", "Shmulik is mad about my chairs, but he sits on them!"],
        ["קוֹבִּי אוֹהֵד מַכַּבִּי. אֲנִי הַפּוֹעֵל! אֲנַחְנוּ לֹא מְדַבְּרִים.", "Kobi is a Maccabi fan. I'm Hapoel! We don't talk."],
        ["אֲבִיבָה קוֹנָה פָלָאפֶל כָּל יוֹם רִאשׁוֹן. בְּסוֹד!", "Aviva buys falafel every Sunday. In secret!"],
        ["מַחְמוּד וַאֲנִי מַחֲלִיפִים: כַּעַךְ תְּמוּרַת פָלָאפֶל!", "Mahmoud and I swap: ka'ak for falafel!"]
      ],
      jealous: [
        ["קָנִיתָ אֵצֶל {name}? בּוֹגֵד! סְתָם, סְתָם. אֲבָל קְצָת בּוֹגֵד.", "You bought from {name}? Traitor! Just kidding. But a little bit traitor.", "קָנִית אֵצֶל {name}? בּוֹגֶדֶת! סְתָם, סְתָם. אֲבָל קְצָת בּוֹגֶדֶת."],
        ["{name}? חוּמוּס, שָׁמַעְתָּ? {name}! עַכְשָׁו חוּמוּס עָצוּב.", "{name}? Hummus, did you hear? {name}! Now Hummus is sad."]
      ],
      request: [
        ["אַלּוּף, תּוּכַל לְהָבִיא לִי {item}? נִגְמַר לִי!", "Champ, could you bring me {item}? I ran out!", "אַלּוּפָה, תּוּכְלִי לְהָבִיא לִי {item}? נִגְמַר לִי!"],
        ["תָּבִיא לִי {item}, וּתְקַבֵּל מָנָה עַל חֶשְׁבּוֹן הַבַּיִת!", "Bring me {item}, and you get a portion on the house!", "תָּבִיאִי לִי {item}, וּתְקַבְּלִי מָנָה עַל חֶשְׁבּוֹן הַבַּיִת!"]
      ],
      requestThanks: [
        ["הֵבֵאתָ! אַתָּה הָאַלּוּף שֶׁל הָאַלּוּפִים!", "You brought it! You're the champion of champions!", "הֵבֵאת! אַתְּ הָאַלּוּפָה שֶׁל הָאַלּוּפוֹת!"],
        ["תּוֹדָה! הַמָּנָה הַבָּאָה עָלַי. וְגַם הַבְּדִיחָה.", "Thanks! The next portion's on me. And the joke too."]
      ],
      waiting: [
        ["נוּ, אַלּוּף? {item}? הַתּוֹר מִתְאָרֵךְ!", "Well, champ? {item}? The line's getting longer!", "נוּ, אַלּוּפָה? {item}? הַתּוֹר מִתְאָרֵךְ!"],
        ["עֲדַיִן אֵין {item}. חוּמוּס כְּבָר שׁוֹאֵל עָלֶיךָ.", "Still no {item}. Hummus keeps asking about you.", "עֲדַיִן אֵין {item}. חוּמוּס כְּבָר שׁוֹאֵל עָלַיִךְ."]
      ]
    } },

  // ───────────── hills: lumberjack (a quiet giant at the wood yard; logs, planks, the axe; puppies!) ─────────────
  { id: "lumberjack", zone: "hills", name: ["גִּידִי", "Gidi"], stall: ["מַחְסַן הָעֵצִים שֶׁל גִּידִי", "Gidi's Wood Yard"],
    look: { g: "m", age: "adult", skin: "s2", hair: "short", hairColor: "red", beard: "full", hat: "beanie", glasses: false, shirt: "#c62828", apron: null, extra: "none" },
    awning: ["#2e7d32", "#f1e3c6"],
    style: "tough",
    markup: 1.1, floor: 0.85, give: 0.4, patience: 4, touchy: 0.5,
    buys: ["wood"], buyPay: 0.6, swap: false,
    pet: { kind: "dog", c1: "#7b5130", c2: "#e0c9a6", pat: "solid", name: ["דֻּבָּה", "Duba"] },
    loves: ["sachlab", "dates", "pine-cone"], likes: ["wood", "food", "drink", "tool", "pettoy"], hates: ["beauty", "decor"],
    rivals: ["farmstand"], friends: ["carpenter", "flowers", "kklranger"],
    wants: ["dog-food", "bucket", "sachlab"],
    lines: {
      hello: [
        ["הַמְמְ. שָׁלוֹם.", "Hmm. Hello."],
        ["בּוֹא. תִּזָּהֵר מֵהַגּוּרִים, הֵם נוֹשְׁכִים נַעֲלַיִם.", "Come in. Watch out for the puppies, they bite shoes.", "בּוֹאִי. תִּזָּהֲרִי מֵהַגּוּרִים, הֵם נוֹשְׁכִים נַעֲלַיִם."],
        ["אָה. לָקוֹחַ. עֵצִים? יֵשׁ.", "Ah. A customer. Wood? Got it.", "אָה. לְקוֹחָה. עֵצִים? יֵשׁ."]
      ],
      price: [
        ["{item}? {price}. זֶהוּ.", "{item}? {price}. That's it."],
        ["{price}. חָתַכְתִּי בְּעַצְמִי.", "{price}. Cut it myself."],
        ["{price}. עֵץ טוֹב. יָבֵשׁ. בּוֹעֵר יָפֶה.", "{price}. Good wood. Dry. Burns nicely."]
      ],
      counter: [
        ["{offer}? לֹא. {price}.", "{offer}? No. {price}."],
        ["{offer}? הַמְמְ... {price}. וּבְלִי וִכּוּחִים.", "{offer}? Hmm... {price}. And no arguing."],
        ["{offer}? עֵץ זֶה עֲבוֹדָה קָשָׁה. {price}.", "{offer}? Wood is hard work. {price}."]
      ],
      accept: [
        ["{offer}. טוֹב.", "{offer}. Okay."],
        ["{offer}. סַבָּבָה. קַח.", "{offer}. Cool. Take it.", "{offer}. סַבָּבָה. קְחִי."]
      ],
      final: [
        ["{price}. זֶהוּ.", "{price}. That's it."],
        ["{price}. אֲנִי לֹא אִישׁ שֶׁל הַרְבֵּה מִלִּים.", "{price}. I'm not a man of many words."]
      ],
      refuse: [
        ["לֹא.", "No."],
        ["לֹא. דֻּבָּה, בּוֹאִי. הוֹלְכִים.", "No. Duba, come. We're going."]
      ],
      insult: [
        ["{offer}?! ...הַמְמְ. לֹא.", "{offer}?! ...Hmm. No."],
        ["{offer}? בִּשְׁבִיל זֶה תִּקְנֶה זֶרֶד. אֶחָד.", "{offer}? For that you get a twig. One.", "{offer}? בִּשְׁבִיל זֶה תִּקְנִי זֶרֶד. אֶחָד."]
      ],
      confused: [
        ["הַמְמְ? עוֹד פַּעַם.", "Hmm? Again."],
        ["לֹא הֵבַנְתִּי. הַמַּסּוֹר הָיָה רוֹעֵשׁ.", "Didn't get it. The saw was loud."]
      ],
      thanks: [
        ["תּוֹדָה. תִּשְׁמֹר עַל עַצְמְךָ בַּיַּעַר.", "Thanks. Take care of yourself in the forest.", "תּוֹדָה. תִּשְׁמְרִי עַל עַצְמֵךְ בַּיַּעַר."],
        ["תּוֹדָה. עַל כָּל עֵץ שֶׁנִּכְרָת, שׁוֹתְלִים שְׁנַיִם.", "Thanks. For every tree that's cut, we plant two."]
      ],
      bye: [
        ["יַאלְלָה.", "Yalla."],
        ["שָׁלוֹם. וְלֹא מַדְלִיקִים אֵשׁ בַּיַּעַר!", "Bye. And no lighting fires in the forest!"]
      ],
      chat: [
        ["אֲנִי כּוֹרֵת רַק עֵצִים חוֹלִים.", "I only cut sick trees."],
        ["כְּשֶׁיֵּשׁ פָּחוֹת עֵצִים, יֵשׁ יוֹתֵר אוֹר.", "When there are fewer trees, there's more light."],
        ["דֻּבָּה יָלְדָה חֲמִשָּׁה גּוּרִים. אֲנִי לֹא יָשֵׁן!", "Duba had five puppies. I don't sleep!"],
        ["אַלּוֹן גָּדֵל לְאַט, אֲבָל חַי מֵאוֹת שָׁנִים.", "An oak grows slowly, but lives for hundreds of years."],
        ["הַמְמְ... גַּל מֵהַפְּרָחִים אוֹהֶבֶת אִצְטְרֻבָּלִים? אֲנִי שׁוֹאֵל בִּשְׁבִיל... חָבֵר.", "Hmm... does Gal from the flowers like pine cones? I'm asking for... a friend."],
        ["בּוּלֵי עֵץ זַיִת הֵם הֲכִי יְקָרִים.", "Olive logs are the most expensive."]
      ],
      buy: [
        ["{item}? עֵץ טוֹב. {price}.", "{item}? Good wood. {price}."],
        ["{item}... הַמְמְ. יָבֵשׁ? {price}.", "{item}... Hmm. Dry? {price}."]
      ],
      swap: [
        ["{item} תְּמוּרַת {offer}? טוֹב.", "Your {item} for my {offer}? Okay."],
        ["אֲנִי {offer}, אַתָּה {item}. כֵּן?", "Me {offer}, you {item}. Yes?", "אֲנִי {offer}, אַתְּ {item}. כֵּן?"]
      ],
      nobuy: [
        ["לֹא עֵץ. לֹא קוֹנֶה.", "Not wood. Not buying."],
        ["הַמְמְ. לֹא. רַק עֵצִים.", "Hmm. No. Only wood."]
      ],
      giftLove: [
        ["{item}... בִּשְׁבִילִי? ...תּוֹדָה. בֶּאֱמֶת.", "{item}... for me? ...Thanks. Really."],
        ["הַמְמְ! זֶה... זֶה בְּדִיּוּק מָה שֶׁרָצִיתִי. דֻּבָּה, תִּרְאִי!", "Hmm! This is... exactly what I wanted. Duba, look!"]
      ],
      giftLike: [
        ["{item}. טוֹב. תּוֹדָה.", "{item}. Good. Thanks."],
        ["תּוֹדָה. אֶשְׁמֹר אֶת זֶה בַּבִּקְתָּה.", "Thanks. I'll keep it in the hut."]
      ],
      giftMeh: [
        ["הַמְמְ. {item}. אוֹקֵיי.", "Hmm. {item}. Okay."],
        ["תּוֹדָה... אֲנִי חוֹשֵׁב.", "Thanks... I think."]
      ],
      giftHate: [
        ["{item}? בַּיַּעַר? לֹא.", "{item}? In the forest? No."],
        ["לֹא, תּוֹדָה. דֻּבָּה נוֹבַחַת עַל זֶה.", "No, thanks. Duba is barking at it."]
      ],
      levelUp: [
        ["אַתָּה בְּסֵדֶר. מֻתָּר לְךָ לְהַחֲזִיק גּוּר.", "You're alright. You're allowed to hold a puppy.", "אַתְּ בְּסֵדֶר. מֻתָּר לָךְ לְהַחֲזִיק גּוּר."],
        ["הַמְמְ. חָבֵר. ...זֶה הַרְבֵּה מִלִּים בִּשְׁבִילִי.", "Hmm. Friend. ...That's a lot of words for me."]
      ],
      gossip: [
        ["נַחוּם הַנַּגָּר מְדַבֵּר עִם הָעֵצִים. בֶּאֱמֶת!", "Nachum the carpenter talks to the trees. Really!"],
        ["נַעֲמָה קָמָה בְּאַרְבַּע. הָעִזִּים שֶׁלָּהּ צוֹעֲקוֹת!", "Na'ama gets up at four. Her goats yell!"],
        ["יָעֵל בּוֹדֶקֶת לִי אֶת הָאִשּׁוּרִים כָּל שָׁבוּעַ!", "Yael checks my permits every week!"],
        ["גַּל... מֵהַפְּרָחִים... הַמְמְ. שׁוּם דָּבָר. לֹא אָמַרְתִּי כְּלוּם.", "Gal... from the flowers... hmm. Nothing. I didn't say anything."]
      ],
      jealous: [
        ["{name}? הַמְמְ.", "{name}? Hmm."],
        ["קָנִיתָ אֵצֶל {name}. בְּסֵדֶר. דֻּבָּה עֲצוּבָה.", "You bought from {name}. Fine. Duba is sad.", "קָנִית אֵצֶל {name}. בְּסֵדֶר. דֻּבָּה עֲצוּבָה."]
      ],
      request: [
        ["אַתָּה יָכוֹל לְהָבִיא {item}? אֲנִי צָרִיךְ.", "Can you bring {item}? I need it.", "אַתְּ יְכוֹלָה לְהָבִיא {item}? אֲנִי צָרִיךְ."],
        ["{item}. אִם תִּמְצָא. תּוֹדָה.", "{item}. If you find some. Thanks.", "{item}. אִם תִּמְצְאִי. תּוֹדָה."]
      ],
      requestThanks: [
        ["הֵבֵאתָ. אַלּוּף.", "You brought it. Champ.", "הֵבֵאת. אַלּוּפָה."],
        ["תּוֹדָה. דֻּבָּה, תַּגִּידִי תּוֹדָה. ...הַב!", "Thanks. Duba, say thank you. ...Woof!"]
      ],
      waiting: [
        ["{item}? עוֹד לֹא?", "{item}? Not yet?"],
        ["אֲנִי עוֹד מְחַכֶּה. {item}.", "I'm still waiting. {item}."]
      ]
    } },

  // ───────────── hills: farmstand (goat cheese, honey, herbs, almonds, eggs; goats named after singers) ─────────────
  { id: "farmstand", zone: "hills", name: ["נַעֲמָה", "Na'ama"], stall: ["הַמֶּשֶׁק שֶׁל נַעֲמָה", "Na'ama's Farm Stand"],
    look: { g: "f", age: "adult", skin: "s2", hair: "braids", hairColor: "blond", beard: "none", hat: "straw", glasses: false, shirt: "#8bc34a", apron: "#795548", extra: "none" },
    awning: ["#689f38", "#fff3d6"],
    style: "friendly",
    markup: 1.1, floor: 0.85, give: 0.5, patience: 4, touchy: 0.4,
    buys: ["produce", "flower"], buyPay: 0.5, swap: true,
    pet: { kind: "tortoise", c1: "#6d8b3a", c2: "#c8b273", pat: "spots", name: ["שְׁלֹמֹה", "Shlomo"] },
    loves: ["sunflowers", "olive-sapling", "basil"], likes: ["produce", "flower", "nature", "spice"], hates: ["bamba", "beauty"],
    rivals: ["deli", "lumberjack"], friends: ["flowers", "sweets", "hiker"],
    wants: ["bucket", "olive-sapling", "basil", "fixture-basket"],
    lines: {
      hello: [
        ["בֹּקֶר טוֹב! אֲנִי עֵרָה מֵאַרְבַּע!", "Good morning! I've been up since four!"],
        ["שָׁלוֹם! בּוֹא, תִּטְעַם גְּבִינַת עִזִּים!", "Hello! Come, taste the goat cheese!", "שָׁלוֹם! בּוֹאִי, תִּטְעֲמִי גְּבִינַת עִזִּים!"],
        ["אַהֲלָן! הַכֹּל פֹּה מֵהַמֶּשֶׁק שֶׁלִּי, מֵהֶהָרִים. טָרִי טָרִי!", "Hi! Everything here is from my farm, from the hills. Super fresh!"]
      ],
      price: [
        ["{item}? {price}. מֵהָעֵז יָשָׁר אֵלֶיךָ!", "{item}? {price}. Straight from the goat to you!", "{item}? {price}. מֵהָעֵז יָשָׁר אֵלַיִךְ!"],
        ["{price}. הַדְּבוֹרִים עָבְדוּ קָשֶׁה עַל זֶה!", "{price}. The bees worked hard on this!"],
        ["זֶה {price}. בְּלִי כִּימִיקָלִים, רַק טֶבַע.", "That's {price}. No chemicals, just nature."]
      ],
      counter: [
        ["{offer}? אוֹי, הָעִזִּים יִתְבַּיְּשׁוּ! {price}.", "{offer}? Oh, the goats would be ashamed! {price}."],
        ["{offer}? טוֹב, נִפָּגֵשׁ בָּאֶמְצַע. {price}?", "{offer}? Okay, let's meet in the middle. {price}?"],
        ["{offer}? {price}, וַאֲנִי מוֹסִיפָה לְךָ זַעְתָּר מֵהַגִּנָּה.", "{offer}? {price}, and I'll add za'atar from the garden.", "{offer}? {price}, וַאֲנִי מוֹסִיפָה לָךְ זַעְתָּר מֵהַגִּנָּה."]
      ],
      accept: [
        ["{offer}? יֹפִי! שׁוֹשַׁנָּה הָעֵז מַסְכִּימָה.", "{offer}? Great! Shoshana the goat agrees."],
        ["{offer}. סַבָּבָה. בְּתֵאָבוֹן וּבְרִיאוּת!", "{offer}. Cool. Enjoy, and good health!"]
      ],
      final: [
        ["{price}. אֲנִי צְרִיכָה לִקְנוֹת חָצִיר לָעִזִּים!", "{price}. I need to buy hay for the goats!"],
        ["{price}, וְזֶהוּ. הָעִזִּים אָכְלוּ לִי אֶת הַמַּחְשְׁבוֹן.", "{price}, and that's it. The goats ate my calculator."]
      ],
      refuse: [
        ["לֹא, יַקִּירִי. אֲבָל קַח עֲלֵה נַעְנַע, בְּחִנָּם.", "No, dear. But take a mint leaf, for free.", "לֹא, יַקִּירָתִי. אֲבָל קְחִי עֲלֵה נַעְנַע, בְּחִנָּם."],
        ["לֹא הַיּוֹם. הָעִזִּים צְרִיכוֹת לֶאֱכֹל, וְגַם אֲנִי.", "Not today. The goats need to eat, and so do I."]
      ],
      insult: [
        ["{offer}?! אֲפִילוּ עֵז לֹא הָיְתָה מַסְכִּימָה. וְעִזִּים אוֹכְלוֹת הַכֹּל!", "{offer}?! Even a goat wouldn't agree. And goats eat anything!"],
        ["{offer}? בִּשְׁבִיל זֶה תְּקַבֵּל... רֵיחַ שֶׁל גְּבִינָה.", "{offer}? For that you get... the smell of cheese.", "{offer}? בִּשְׁבִיל זֶה תְּקַבְּלִי... רֵיחַ שֶׁל גְּבִינָה."]
      ],
      confused: [
        ["מָה? הָעִזִּים צוֹעֲקוֹת! עוֹד פַּעַם!", "What? The goats are yelling! Again!"],
        ["סְלִיחָה, לֹא הֵבַנְתִּי. אֲנִי עֵרָה מֵאַרְבַּע...", "Sorry, didn't get that. I've been up since four..."]
      ],
      thanks: [
        ["תּוֹדָה! תִּשְׁמֹר אֶת הַגְּבִינָה בַּמְּקָרֵר!", "Thanks! Keep the cheese in the fridge!", "תּוֹדָה! תִּשְׁמְרִי אֶת הַגְּבִינָה בַּמְּקָרֵר!"],
        ["בְּתֵאָבוֹן! תָּבוֹא בָּאָבִיב לִרְאוֹת אֶת הַגְּדָיִים!", "Enjoy! Come in spring to see the baby goats!", "בְּתֵאָבוֹן! תָּבוֹאִי בָּאָבִיב לִרְאוֹת אֶת הַגְּדָיִים!"]
      ],
      bye: [
        ["בַּיי! תִּזָּהֵר מֵהָעִזִּים, הֵן אוֹכְלוֹת כּוֹבָעִים!", "Bye! Watch out for the goats, they eat hats!", "בַּיי! תִּזָּהֲרִי מֵהָעִזִּים, הֵן אוֹכְלוֹת כּוֹבָעִים!"],
        ["לְהִתְרָאוֹת! תַּגִּיד שָׁלוֹם לְגַל בַּשּׁוּק!", "See you! Say hi to Gal at the shuk!", "לְהִתְרָאוֹת! תַּגִּידִי שָׁלוֹם לְגַל בַּשּׁוּק!"]
      ],
      chat: [
        ["לָעִזִּים שֶׁלִּי יֵשׁ שְׁמוֹת שֶׁל זַמָּרִים: שׁוֹשַׁנָּה, אַרִיק, יַרְדֵּנָה...", "My goats are named after singers: Shoshana, Arik, Yardena..."],
        ["דְּבוֹרָה מְבַקֶּרֶת בְּאַלְפֵי פְּרָחִים כְּדֵי לַעֲשׂוֹת כַּפִּית דְּבַשׁ אַחַת.", "A bee visits thousands of flowers to make one spoonful of honey."],
        ["הַשְּׁקֵדִיָּה פּוֹרַחַת, וְכָל הָהָר וָרֹד וְלָבָן!", "The almond tree blooms, and the whole hill is pink and white!"],
        ["עֵז אַחַת עָלְתָה לִי עַל הָאוֹטוֹ!", "One goat climbed on my car!"],
        ["הַבּוֹס הָאֲמִתִּי פֹּה הוּא שְׁלֹמֹה הַצָּב!", "The real boss here is Shlomo the tortoise!"],
        ["אֶת הַטֵּרָסוֹת בָּנוּ לִפְנֵי אַלְפֵי שָׁנִים!", "The terraces were built thousands of years ago!"]
      ],
      buy: [
        ["{item}? יֹפִי, אֲנִי לוֹקַחַת! {price}?", "{item}? Great, I'll take it! {price}?"],
        ["{item}? הָעִזִּים יִשְׂמְחוּ. {price}.", "{item}? The goats will be happy. {price}."]
      ],
      swap: [
        ["{item} תְּמוּרַת {offer}? כְּמוֹ פַּעַם בַּמּוֹשָׁב!", "Your {item} for my {offer}? Like in the old days on the moshav!"],
        ["אֲנִי נוֹתֶנֶת {offer}, אַתָּה נוֹתֵן {item}. מַתְאִים?", "I give {offer}, you give {item}. Okay?", "אֲנִי נוֹתֶנֶת {offer}, אַתְּ נוֹתֶנֶת {item}. מַתְאִים?"]
      ],
      nobuy: [
        ["לֹא, יַקִּירִי. אֲנִי קוֹנָה רַק פֵּרוֹת, יְרָקוֹת וּפְרָחִים.", "No, dear. I only buy fruit, vegetables and flowers.", "לֹא, יַקִּירָתִי. אֲנִי קוֹנָה רַק פֵּרוֹת, יְרָקוֹת וּפְרָחִים."],
        ["זֶה? הָעִזִּים יֹאכְלוּ אֶת זֶה תּוֹךְ דַּקָּה. לֹא, תּוֹדָה.", "That? The goats would eat it in a minute. No, thanks."]
      ],
      giftLove: [
        ["{item}! אֵיזֶה כֵּיף! אֲנִי מְחַבֶּקֶת אוֹתְךָ, וְגַם שׁוֹשַׁנָּה!", "{item}! How fun! I'm hugging you, and so is Shoshana!", "{item}! אֵיזֶה כֵּיף! אֲנִי מְחַבֶּקֶת אוֹתָךְ, וְגַם שׁוֹשַׁנָּה!"],
        ["וָאוּ! זֶה יוֹתֵר טוֹב מִזְּרִיחָה בֶּהָרִים!", "Wow! That's better than a sunrise in the hills!"]
      ],
      giftLike: [
        ["{item}? תּוֹדָה! נֶחְמָד מְאֹד.", "{item}? Thanks! Very nice."],
        ["יֹפִי! אָשִׂים אֶת זֶה בַּדּוּכָן, אֵיפֹה שֶׁהָעִזִּים לֹא מַגִּיעוֹת.", "Great! I'll put it on the stand, where the goats can't reach."]
      ],
      giftMeh: [
        ["אָה, {item}. תּוֹדָה... אוּלַי הָעִזִּים יִרְצוּ.", "Oh, {item}. Thanks... maybe the goats will want it."],
        ["תּוֹדָה. זֶה... מְעַנְיֵן.", "Thanks. That's... interesting."]
      ],
      giftHate: [
        ["{item}? אִיכְס! זֶה בִּכְלָל לֹא טִבְעִי!", "{item}? Yuck! That's not natural at all!"],
        ["לֹא, תּוֹדָה. אֲפִילוּ הָעִזִּים לֹא יֹאכְלוּ אֶת זֶה.", "No, thanks. Even the goats won't eat that."]
      ],
      levelUp: [
        ["מֵעַכְשָׁו מֻתָּר לְךָ לַחְלֹב אֶת שׁוֹשַׁנָּה! זֶה כָּבוֹד גָּדוֹל.", "From now on you may milk Shoshana! That's a big honor.", "מֵעַכְשָׁו מֻתָּר לָךְ לַחְלֹב אֶת שׁוֹשַׁנָּה! זֶה כָּבוֹד גָּדוֹל."],
        ["אַתָּה חָבֵר שֶׁל הַמֶּשֶׁק! קַח דְּבַשׁ!", "You're a friend of the farm! Have some honey!", "אַתְּ חֲבֵרָה שֶׁל הַמֶּשֶׁק! קְחִי דְּבַשׁ!"]
      ],
      gossip: [
        ["עוּזִי חוֹשֵׁב שֶׁהַגְּבִינָה שֶׁלּוֹ יוֹתֵר טוֹבָה. חָה!", "Uzi thinks his cheese is better. Ha!"],
        ["הַכֶּלֶב שֶׁל גִּידִי רוֹדֵף אַחֲרֵי הָעִזִּים שֶׁלִּי!", "Gidi's dog chases my goats!"],
        ["גַּל תָּמִיד נִרְדֶּמֶת עַל הַדּוּכָן שֶׁלִּי!", "Gal always falls asleep at my stand!"],
        ["שׁוּלָה אוֹפָה עוּגָה מֵהַדְּבַשׁ שֶׁלִּי. טָעִים!", "Shula bakes a cake with my honey. Yummy!"]
      ],
      jealous: [
        ["קָנִיתָ אֵצֶל {name}? טוֹב... שׁוֹשַׁנָּה הָעֵז נֶעֶלְבָה.", "You bought from {name}? Okay... Shoshana the goat is offended.", "קָנִית אֵצֶל {name}? טוֹב... שׁוֹשַׁנָּה הָעֵז נֶעֶלְבָה."],
        ["{name}?! בַּפַּעַם הַבָּאָה תָּבוֹא קֹדֶם אֵלַי, כֵּן?", "{name}?! Next time come to me first, okay?", "{name}?! בַּפַּעַם הַבָּאָה תָּבוֹאִי קֹדֶם אֵלַי, כֵּן?"]
      ],
      request: [
        ["תּוּכַל לְהָבִיא לִי {item}? הָעִזִּים מְחַכּוֹת!", "Could you bring me {item}? The goats are waiting!", "תּוּכְלִי לְהָבִיא לִי {item}? הָעִזִּים מְחַכּוֹת!"],
        ["חָסֵר לִי {item} בַּמֶּשֶׁק. תָּבִיא לִי, וּתְקַבֵּל גְּבִינָה!", "I'm missing {item} on the farm. Bring it, and you'll get cheese!", "חָסֵר לִי {item} בַּמֶּשֶׁק. תָּבִיאִי לִי, וּתְקַבְּלִי גְּבִינָה!"]
      ],
      requestThanks: [
        ["הֵבֵאתָ! הָעִזִּים מוֹחֲאוֹת כַּפַּיִם! טוֹב, פַּרְסוֹת.", "You brought it! The goats are clapping! Well, hooves.", "הֵבֵאת! הָעִזִּים מוֹחֲאוֹת כַּפַּיִם! טוֹב, פַּרְסוֹת."],
        ["תּוֹדָה! אַתָּה שָׁוֶה זָהָב. אוֹ לְפָחוֹת דְּבַשׁ.", "Thanks! You're worth gold. Or at least honey.", "תּוֹדָה! אַתְּ שָׁוָה זָהָב. אוֹ לְפָחוֹת דְּבַשׁ."]
      ],
      waiting: [
        ["נוּ? {item}? שׁוֹשַׁנָּה שׁוֹאֶלֶת עָלֶיךָ.", "Well? {item}? Shoshana keeps asking about you.", "נוּ? {item}? שׁוֹשַׁנָּה שׁוֹאֶלֶת עָלַיִךְ."],
        ["עֲדַיִן אֵין {item}... טוֹב, אֲנִי סַבְלָנִית. כְּמוֹ שְׁלֹמֹה הַצָּב.", "Still no {item}... okay, I'm patient. Like Shlomo the tortoise."]
      ]
    } },

  // ───────────── nature: cosmetics (a chemist's Dead Sea lab; BUYS mud & salt at good prices; crafts cosmetics) ─────────────
  { id: "cosmetics", zone: "nature", crafts: true, name: ["עוֹפֵר", "Ofer"], stall: ["הַמַּעְבָּדָה שֶׁל יָם הַמֶּלַח", "The Dead Sea Lab"],
    look: { g: "m", age: "adult", skin: "s3", hair: "short", hairColor: "brown", beard: "none", hat: "none", glasses: true, shirt: "#ffffff", apron: "#b2ebf2", extra: "pencil" },
    awning: ["#00838f", "#e0f7fa"],
    style: "stubborn",
    markup: 1.3, floor: 0.88, give: 0.35, patience: 4, touchy: 0.55,
    buys: ["mud", "salt", "beauty"], buyPay: 0.9, swap: false,
    loves: ["deadsea-mud", "deadsea-salt", "salt-crystal"], likes: ["mud", "salt", "beauty", "crystal", "book"], hates: ["souvenir", "magnet"],
    rivals: ["deadsea"], friends: ["rocks", "gate"],
    wants: ["deadsea-mud", "deadsea-salt", "olive-oil", "bucket"],
    lines: {
      hello: [
        ["שָׁלוֹם! בָּרוּךְ הַבָּא לַמַּעְבָּדָה. אַל תִּגַּע בַּמַּבְחֵנוֹת.", "Hello! Welcome to the lab. Don't touch the test tubes.", "שָׁלוֹם! בְּרוּכָה הַבָּאָה לַמַּעְבָּדָה. אַל תִּגְּעִי בַּמַּבְחֵנוֹת."],
        ["אַהֲלָן! הֵבֵאתָ בֹּץ? אֲנִי קוֹנֶה בֹּץ. בֶּאֱמֶת!", "Hi! Did you bring mud? I buy mud. Really!", "אַהֲלָן! הֵבֵאת בֹּץ? אֲנִי קוֹנֶה בֹּץ. בֶּאֱמֶת!"],
        ["שָׁלוֹם. מַגְנֶזְיוּם, אֶשְׁלְגָן, סִידָן... סְלִיחָה, הִתְרַגַּשְׁתִּי. שָׁלוֹם!", "Hello. Magnesium, potassium, calcium... sorry, I got excited. Hello!"]
      ],
      price: [
        ["{item}? {price}. עָשׂוּי מִבֹּץ שֶׁל יָם הַמֶּלַח, לְפִי הַמַּדָּע.", "{item}? {price}. Made from Dead Sea mud, according to science."],
        ["{price}. בָּדַקְתִּי בַּמַּעְבָּדָה. פַּעֲמַיִם.", "{price}. I tested it in the lab. Twice."],
        ["זֶה {price}. בְּלִי סִפּוּרִים עַל קְלֵאוֹפַּטְרָה, רַק עֻבְדּוֹת.", "That's {price}. No stories about Cleopatra, just facts."]
      ],
      counter: [
        ["{offer}? לְפִי הַחִשּׁוּב שֶׁלִּי... {price}.", "{offer}? According to my calculation... {price}."],
        ["{offer}? הַמִּינֵרָלִים לֹא מִתְמַקְּחִים. {price}.", "{offer}? Minerals don't haggle. {price}."],
        ["{offer}? נִסּוּי מְעַנְיֵן. הַתּוֹצָאָה: {price}.", "{offer}? An interesting experiment. The result: {price}."]
      ],
      accept: [
        ["{offer}. מְקֻבָּל. רָשַׁמְתִּי בַּמַּחְבֶּרֶת.", "{offer}. Accepted. I've noted it in my notebook."],
        ["{offer}... טוֹב. הַנִּסּוּי הִצְלִיחַ!", "{offer}... okay. The experiment succeeded!"]
      ],
      final: [
        ["{price}. זֶה מַדָּע מְדֻיָּק.", "{price}. That's exact science."],
        ["{price}. פָּחוֹת מִזֶּה, וְהַמַּעְבָּדָה נִסְגֶּרֶת.", "{price}. Any less, and the lab closes."]
      ],
      refuse: [
        ["לֹא. הַנְּתוּנִים לֹא מַתְאִימִים.", "No. The data doesn't add up."],
        ["לֹא, סְלִיחָה. אֲבָל אַתָּה רוֹצֶה לִרְאוֹת בֹּץ בַּמִּיקְרוֹסְקוֹפּ?", "No, sorry. But do you want to see mud under the microscope?", "לֹא, סְלִיחָה. אֲבָל אַתְּ רוֹצָה לִרְאוֹת בֹּץ בַּמִּיקְרוֹסְקוֹפּ?"]
      ],
      insult: [
        ["{offer}?! זֶה פָּחוֹת מֵהַמְּחִיר שֶׁל הַחֳמָרִים!", "{offer}?! That's less than the price of the ingredients!"],
        ["{offer}? אֲפִילוּ סִיוָן לֹא מוֹכֶרֶת בִּמְחִיר כָּזֶה!", "{offer}? Not even Sivan sells at that price!"]
      ],
      confused: [
        ["מָה? הָיִיתִי בְּאֶמְצַע נִסּוּי. עוֹד פַּעַם?", "What? I was in the middle of an experiment. Again?"],
        ["לֹא הֵבַנְתִּי. תַּגִּיד אֶת זֶה בְּנוּסְחָה?", "I didn't get it. Could you say it as a formula?", "לֹא הֵבַנְתִּי. תַּגִּידִי אֶת זֶה בְּנוּסְחָה?"]
      ],
      thanks: [
        ["תּוֹדָה! מוֹרְחִים, מְחַכִּים עֶשֶׂר דַּקּוֹת, וְשׁוֹטְפִים. מַדָּע!", "Thanks! Spread it on, wait ten minutes, and rinse. Science!"],
        ["תּוֹדָה רַבָּה. וְאִם יֵשׁ לְךָ עוֹד בֹּץ, אֲנִי פֹּה!", "Thank you very much. And if you have more mud, I'm here!", "תּוֹדָה רַבָּה. וְאִם יֵשׁ לָךְ עוֹד בֹּץ, אֲנִי פֹּה!"]
      ],
      bye: [
        ["לְהִתְרָאוֹת! תָּבִיא לִי בֹּץ מֵהַחוֹף!", "Goodbye! Bring me mud from the beach!", "לְהִתְרָאוֹת! תָּבִיאִי לִי בֹּץ מֵהַחוֹף!"],
        ["שָׁלוֹם. תִּשְׁתֶּה מַיִם, יֵשׁ פֹּה אַרְבָּעִים מַעֲלוֹת.", "Bye. Drink water, it's forty degrees here.", "שָׁלוֹם. תִּשְׁתִּי מַיִם, יֵשׁ פֹּה אַרְבָּעִים מַעֲלוֹת."]
      ],
      chat: [
        ["הָיִיתִי כִּימַאי. עַכְשָׁו אֲנִי עוֹשֶׂה סַבּוֹן.", "I was a chemist. Now I make soap."],
        ["הַבֹּץ פֹּה שָׁחֹר, עִם הַרְבֵּה מִינֵרָלִים.", "The mud here is black, with lots of minerals."],
        ["יָם הַמֶּלַח מָלוּחַ מְאוֹד: שְׁלוֹשִׁים וְאַרְבָּעָה אֲחוּזִים!", "The Dead Sea is very salty: about 34 percent!"],
        ["רוּתִי מֵהָאֲבָנִים הָיְתָה הַמּוֹרָה שֶׁלִּי לְגֵאוֹלוֹגְיָה. בִּגְלָלָהּ אֲנִי פֹּה!", "Ruti from the stones was my geology teacher. Because of her, I'm here!"],
        ["סִיוָן וַאֲנִי מוֹכְרִים בֹּץ. שֶׁלִּי יוֹתֵר טוֹב!", "Sivan and I both sell mud. Mine is better!"],
        ["לַגְּבִישִׁים שֶׁל הַמֶּלַח יֵשׁ צוּרָה שֶׁל קֻבִּיָּה!", "Salt crystals are shaped like cubes!"]
      ],
      buy: [
        ["{item}? מְצֻיָּן! זֶה בְּדִיּוּק מָה שֶׁאֲנִי צָרִיךְ. {price}!", "{item}? Excellent! That's exactly what I need. {price}!"],
        ["{item}... רֶגַע, אֲנִי בּוֹדֵק... אֵיכוּת גְּבוֹהָה! {price}.", "{item}... wait, I'm checking... high quality! {price}."],
        ["{item}? אַתָּה מֵבִיא, אֲנִי מְשַׁלֵּם טוֹב. {price}.", "{item}? You bring it, I pay well. {price}.", "{item}? אַתְּ מְבִיאָה, אֲנִי מְשַׁלֵּם טוֹב. {price}."]
      ],
      swap: [
        ["{item} תְּמוּרַת {offer}? הַחְלָפָה כִּימִית מֻשְׁלֶמֶת!", "Your {item} for my {offer}? A perfect chemical exchange!"],
        ["אֲנִי נוֹתֵן {offer}, אַתָּה נוֹתֵן {item}. מְאֻזָּן?", "I give {offer}, you give {item}. Balanced?", "אֲנִי נוֹתֵן {offer}, אַתְּ נוֹתֶנֶת {item}. מְאֻזָּן?"]
      ],
      nobuy: [
        ["זֶה לֹא בֹּץ. זֶה לֹא מֶלַח. לֹא, תּוֹדָה.", "It's not mud. It's not salt. No, thanks."],
        ["לֹא, תּוֹדָה. רַק בֹּץ, מֶלַח וּמוּצְרֵי טִפּוּחַ.", "No, thanks. Only mud, salt and beauty products."]
      ],
      giftLove: [
        ["{item}! אוֹ! זֶה כְּמוֹ לְגַלּוֹת יְסוֹד חָדָשׁ בַּטַּבְלָה הַמַּחְזוֹרִית!", "{item}! Oh! It's like discovering a new element on the periodic table!"],
        ["תּוֹדָה! אֲנִי שָׂם אֶת זֶה בַּוִּיטְרִינָה שֶׁל הַמַּעְבָּדָה.", "Thank you! I'm putting it in the lab's display case."]
      ],
      giftLike: [
        ["{item}? נֶחְמָד. תּוֹדָה.", "{item}? Nice. Thanks."],
        ["תּוֹדָה! אֲנִי אֶבְדֹּק אֶת זֶה בַּמִּיקְרוֹסְקוֹפּ אַחַר כָּךְ.", "Thanks! I'll look at it under the microscope later."]
      ],
      giftMeh: [
        ["{item}. מְעַנְיֵן... מָה הַהֶרְכֵּב הַכִּימִי שֶׁל זֶה?", "{item}. Interesting... what's its chemical makeup?"],
        ["תּוֹדָה. אֲנִי אֶרְשֹׁם אֶת זֶה בַּמַּחְבֶּרֶת.", "Thanks. I'll note it down in my notebook."]
      ],
      giftHate: [
        ["{item}? זֶה יְלַכְלֵךְ לִי אֶת הַמַּעְבָּדָה הַנְּקִיָּה!", "{item}? That'll dirty my spotless lab!"],
        ["לֹא, תּוֹדָה. בַּמַּעְבָּדָה שֶׁלִּי יֵשׁ חֻקִּים.", "No, thanks. My lab has rules."]
      ],
      levelUp: [
        ["אַתָּה עוֹזֵר מַעְבָּדָה מְצֻיָּן! הִנֵּה חָלוּק לָבָן.", "You're an excellent lab assistant! Here's a white coat.", "אַתְּ עוֹזֶרֶת מַעְבָּדָה מְצֻיֶּנֶת! הִנֵּה חָלוּק לָבָן."],
        ["מֵעַכְשָׁו אַתָּה שֻׁתָּף לַמֶּחְקָר! זֶה מַדָּע שֶׁל חֲבֵרוּת.", "From now on you're my research partner! That's the science of friendship.", "מֵעַכְשָׁו אַתְּ שֻׁתָּפָה לַמֶּחְקָר! זֶה מַדָּע שֶׁל חֲבֵרוּת."]
      ],
      gossip: [
        ["סִיוָן אוֹמֶרֶת שֶׁהִיא בַּת שִׁשִּׁים. לֹא נָכוֹן!", "Sivan says she's sixty. Not true!"],
        ["רוּתִי עוֹד שׁוֹלַחַת לִי שִׁעוּרֵי בַּיִת!", "Ruti still sends me homework!"],
        ["בְּרָכָה פּוֹתֶרֶת תַּשְׁבֵּצִים כָּל הַיּוֹם.", "Bracha does crosswords all day."]
      ],
      jealous: [
        ["קָנִיתָ אֵצֶל {name}? בָּדַקְתָּ אֶת הָרְכִיבִים? אֲנִי בָּדַקְתִּי. הַמְמְ.", "You bought from {name}? Did you check the ingredients? I did. Hmm.", "קָנִית אֵצֶל {name}? בָּדַקְתְּ אֶת הָרְכִיבִים? אֲנִי בָּדַקְתִּי. הַמְמְ."],
        ["{name}? שָׁם מוֹכְרִים סִפּוּרִים. פֹּה מוֹכְרִים מַדָּע.", "{name}? There they sell stories. Here we sell science."]
      ],
      request: [
        ["אֲנִי צָרִיךְ {item} לַנִּסּוּי הַבָּא. אַתָּה יָכוֹל לְהָבִיא?", "I need {item} for my next experiment. Could you bring some?", "אֲנִי צָרִיךְ {item} לַנִּסּוּי הַבָּא. אַתְּ יְכוֹלָה לְהָבִיא?"],
        ["אִם תָּבִיא לִי {item}, אֶהְיֶה מְאֻשָּׁר. מַדָּעִית.", "If you bring me {item}, I'll be happy. Scientifically.", "אִם תָּבִיאִי לִי {item}, אֶהְיֶה מְאֻשָּׁר. מַדָּעִית."]
      ],
      requestThanks: [
        ["הֵבֵאתָ! הַנִּסּוּי יָכוֹל לְהַתְחִיל!", "You brought it! The experiment can begin!", "הֵבֵאת! הַנִּסּוּי יָכוֹל לְהַתְחִיל!"],
        ["תּוֹדָה! אֶכְתֹּב אֶת הַשֵּׁם שֶׁלְּךָ בַּמַּאֲמָר הַמַּדָּעִי.", "Thanks! I'll put your name in the scientific paper.", "תּוֹדָה! אֶכְתֹּב אֶת הַשֵּׁם שֶׁלָּךְ בַּמַּאֲמָר הַמַּדָּעִי."]
      ],
      waiting: [
        ["{item}? הַמַּבְחֵנוֹת רֵיקוֹת וּמְחַכּוֹת.", "{item}? The test tubes are empty and waiting."],
        ["עֲדַיִן אֵין {item}. הַנִּסּוּי בְּהַמְתָּנָה.", "Still no {item}. The experiment is on hold."]
      ],
      craftPrice: [
        ["{item}? הָעֲבוֹדָה בַּמַּעְבָּדָה עוֹלָה {price}.", "{item}? The lab work costs {price}."],
        ["בִּשְׁבִיל {item}: הַחֳמָרִים שֶׁלְּךָ, הַמַּדָּע שֶׁלִּי. הָעֲבוֹדָה {price}.", "For {item}: your materials, my science. The work is {price}.", "בִּשְׁבִיל {item}: הַחֳמָרִים שֶׁלָּךְ, הַמַּדָּע שֶׁלִּי. הָעֲבוֹדָה {price}."]
      ],
      craftWait: [
        ["עַכְשָׁו מְעַרְבְּבִים... וּמְחַכִּים. תַּחֲזֹר עוֹד כַּמָּה דַּקּוֹת.", "Now we mix... and wait. Come back in a few minutes.", "עַכְשָׁו מְעַרְבְּבִים... וּמְחַכִּים. תַּחַזְרִי עוֹד כַּמָּה דַּקּוֹת."],
        ["הַתַּעֲרֹבֶת עוֹד מִתְיַבֶּשֶׁת. סַבְלָנוּת מַדָּעִית!", "The mixture is still drying. Scientific patience!"]
      ],
      craftReady: [
        ["הִנֵּה {item}! הַנִּסּוּי הִצְלִיחַ!", "Here's your {item}! The experiment worked!"],
        ["מוּכָן! {item}. אֵיכוּת שֶׁל מַעְבָּדָה.", "Ready! Your {item}. Lab quality."]
      ]
    } },

  // ───────────── nature: gate (the Dead Sea beach ticket booth; sells deadsea-ticket; crosswords) ─────────────
  { id: "gate", zone: "nature", name: ["בְּרָכָה", "Bracha"], stall: ["קֻפַּת הַחוֹף", "Beach Ticket Booth"],
    look: { g: "f", age: "adult", skin: "s4", hair: "bun", hairColor: "black", beard: "none", hat: "cap", glasses: true, shirt: "#0277bd", apron: null, extra: "earrings" },
    awning: ["#0277bd", "#fff8e1"],
    style: "fixed",
    markup: 1.0, floor: 1.0, give: 0.2, patience: 2, touchy: 0.4,
    buys: [], buyPay: 0.5, swap: false,
    loves: ["artik", "water", "sunglasses"], likes: ["drink", "sweet", "book", "flower"], hates: ["mud", "deadsea-mud"],
    rivals: [], friends: ["kiosk", "cosmetics", "lifeguard", "deadsea"],
    wants: ["water", "artik", "decor-plant"],
    lines: {
      hello: [
        ["כַּרְטִיסִים לַחוֹף! שָׁלוֹם. הַבָּא בַּתּוֹר.", "Beach tickets! Hello. Next in line."],
        ["שָׁלוֹם, חָמוּד. כַּרְטִיס? רֶגַע, אֲנִי גּוֹמֶרֶת אֶת הַתַּשְׁבֵּץ.", "Hello, dear. A ticket? Wait, I'm finishing the crossword.", "שָׁלוֹם, חֲמוּדָה. כַּרְטִיס? רֶגַע, אֲנִי גּוֹמֶרֶת אֶת הַתַּשְׁבֵּץ."],
        ["בֹּקֶר טוֹב. כּוֹבַע? מַיִם? קְרֶם הֲגָנָה?", "Good morning. Hat? Water? Sunscreen?"]
      ],
      price: [
        ["{item}? {price}. מְחִיר קָבוּעַ, כָּתוּב עַל הַשֶּׁלֶט.", "{item}? {price}. Fixed price, it's on the sign."],
        ["{price}. כְּמוֹ אֶתְמוֹל, כְּמוֹ מָחָר.", "{price}. Same as yesterday, same as tomorrow."]
      ],
      counter: [
        ["{offer}? חָמוּד, זוֹ קֻפָּה, לֹא שׁוּק. {price}.", "{offer}? Dear, this is a ticket booth, not a market. {price}.", "{offer}? חֲמוּדָה, זוֹ קֻפָּה, לֹא שׁוּק. {price}."],
        ["{offer}? הַמַּחְשֵׁב לֹא מַסְכִּים. {price}.", "{offer}? The computer doesn't agree. {price}."]
      ],
      accept: [
        ["{offer}. בְּסֵדֶר. הִנֵּה.", "{offer}. Fine. Here you go."],
        ["{offer}? מְצֻיָּן. תֵּהָנֶה בַּחוֹף!", "{offer}? Excellent. Enjoy the beach!", "{offer}? מְצֻיָּן. תֵּהָנִי בַּחוֹף!"]
      ],
      final: [
        ["{price}. זֶה מָה שֶׁכָּתוּב.", "{price}. That's what it says."],
        ["{price}. גַּם לְרֹאשׁ הַמֶּמְשָׁלָה.", "{price}. Even for the prime minister."]
      ],
      refuse: [
        ["לֹא, חָמוּד. פֹּה לֹא מִתְמַקְּחִים.", "No, dear. No haggling here.", "לֹא, חֲמוּדָה. פֹּה לֹא מִתְמַקְּחִים."],
        ["אֵין מָה לַעֲשׂוֹת. הַחֻקִּים הֵם הַחֻקִּים.", "Nothing I can do. Rules are rules."]
      ],
      insult: [
        ["{offer}? חָה. אֶפְשָׁר לְהִסְתַּכֵּל עַל הַיָּם מִפֹּה.", "{offer}? Ha. You can look at the sea from here."],
        ["{offer}? בַּתַּשְׁבֵּץ זֶה נִקְרָא: ׳לֹא׳. שְׁתֵּי אוֹתִיּוֹת.", "{offer}? In the crossword that's called: 'no'. Two letters."]
      ],
      confused: [
        ["מָה? הָרוּחַ לוֹקַחַת אֶת הַמִּלִּים. עוֹד פַּעַם?", "What? The wind takes the words away. Again?"],
        ["סְלִיחָה, לֹא שָׁמַעְתִּי. כַּרְטִיס אֶחָד?", "Sorry, I didn't hear. One ticket?"]
      ],
      thanks: [
        ["תּוֹדָה. אַל תִּשְׁכַּח: עֶשְׂרִים דַּקּוֹת בַּמַּיִם, לֹא יוֹתֵר!", "Thanks. Don't forget: twenty minutes in the water, no more!", "תּוֹדָה. אַל תִּשְׁכְּחִי: עֶשְׂרִים דַּקּוֹת בַּמַּיִם, לֹא יוֹתֵר!"],
        ["תֵּהָנֶה! וְאַל תַּכְנִיס אֶת הָרֹאשׁ לַמַּיִם!", "Have fun! And don't put your head in the water!", "תֵּהָנִי! וְאַל תַּכְנִיסִי אֶת הָרֹאשׁ לַמַּיִם!"]
      ],
      bye: [
        ["שָׁלוֹם. הַבָּא בַּתּוֹר!", "Bye. Next in line!"],
        ["לְהִתְרָאוֹת, חָמוּד. תִּשְׁתֶּה מַיִם!", "See you, dear. Drink water!", "לְהִתְרָאוֹת, חֲמוּדָה. תִּשְׁתִּי מַיִם!"]
      ],
      chat: [
        ["אֲנִי יוֹשֶׁבֶת בַּקֻּפָּה הַזֹּאת עֶשְׂרִים שָׁנָה.", "I've sat in this booth for twenty years."],
        ["הַכֶּסֶף מֵהַכַּרְטִיסִים הוֹלֵךְ לַמִּקְלָחוֹת, לַמַּצִּילִים וְלַנִּקָּיוֹן שֶׁל הַחוֹף.", "The ticket money goes to the showers, the lifeguards and cleaning the beach."],
        ["קוֹבִּי מֵהַקִּיּוֹסְק בְּיָפוֹ הוּא בֶּן הַדּוֹד שֶׁלִּי.", "Kobi from the kiosk in Jaffa is my cousin."],
        ["יֵשׁ מְחִיר מְיֻחָד לְנֹעַר. זֶה אַתָּה!", "There's a special price for youth. That's you!", "יֵשׁ מְחִיר מְיֻחָד לְנֹעַר. זֹאת אַתְּ!"],
        ["הַמָּקוֹם הֲכִי נָמוּךְ בָּעוֹלָם? יָם הַמֶּלַח!", "The lowest place in the world? The Dead Sea!"],
        ["אֲנָשִׁים בַּבֹּץ נִרְאִים כְּמוֹ שׁוֹקוֹלָד!", "People in the mud look like chocolate!"]
      ],
      buy: [
        ["{item}? אֲנִי לֹא קוֹנָה דְּבָרִים, אֲבָל... טוֹב, {price}.", "{item}? I don't buy things, but... okay, {price}."],
        ["{item}? יָפֶה. {price}, וְזֶהוּ.", "{item}? Nice. {price}, and that's that."]
      ],
      swap: [
        ["{item} תְּמוּרַת {offer}? זֶה לֹא לְפִי הַנֹּהַל... אֲבָל טוֹב.", "Your {item} for my {offer}? That's not by the rules... but okay."],
        ["אֲנִי נוֹתֶנֶת {offer}, אַתָּה נוֹתֵן {item}. רַק הַפַּעַם.", "I give {offer}, you give {item}. Just this once.", "אֲנִי נוֹתֶנֶת {offer}, אַתְּ נוֹתֶנֶת {item}. רַק הַפַּעַם."]
      ],
      nobuy: [
        ["חָמוּד, זוֹ קֻפָּה. אֲנִי רַק מוֹכֶרֶת כַּרְטִיסִים.", "Dear, this is a ticket booth. I only sell tickets.", "חֲמוּדָה, זוֹ קֻפָּה. אֲנִי רַק מוֹכֶרֶת כַּרְטִיסִים."],
        ["לֹא, תּוֹדָה. אֵין לִי מָקוֹם בַּקֻּפָּה, אֲפִילוּ לָרַגְלַיִם.", "No, thanks. There's no room in the booth, not even for my legs."]
      ],
      giftLove: [
        ["{item}? בִּשְׁבִילִי? אוֹי, עֶשְׂרִים שָׁנָה אַף אֶחָד לֹא הֵבִיא לִי כְּלוּם לַקֻּפָּה!", "{item}? For me? Oh, in twenty years nobody has brought me anything at the booth!"],
        ["אֵיזֶה מָתוֹק אַתָּה! זֶה יוֹתֵר טוֹב מִתַּשְׁבֵּץ פָּתוּר!", "How sweet you are! That's better than a solved crossword!", "אֵיזוֹ מְתוּקָה אַתְּ! זֶה יוֹתֵר טוֹב מִתַּשְׁבֵּץ פָּתוּר!"]
      ],
      giftLike: [
        ["{item}? נֶחְמָד. תּוֹדָה, חָמוּד.", "{item}? Nice. Thanks, dear.", "{item}? נֶחְמָד. תּוֹדָה, חֲמוּדָה."],
        ["תּוֹדָה. אָשִׂים אֶת זֶה לְיַד הַמְּאַוְרֵר.", "Thanks. I'll put it next to the fan."]
      ],
      giftMeh: [
        ["אָה. {item}. תּוֹדָה... הַבָּא בַּתּוֹר?", "Oh. {item}. Thanks... next in line?"],
        ["תּוֹדָה. זֶה... בְּסֵדֶר.", "Thanks. That's... fine."]
      ],
      giftHate: [
        ["{item}? בַּקֻּפָּה? בַּחֹם הַזֶּה? לֹא, לֹא.", "{item}? In the booth? In this heat? No, no."],
        ["לֹא, תּוֹדָה, חָמוּד. זֶה לֹא לְפִי הַנֹּהַל.", "No, thanks, dear. That's against the rules.", "לֹא, תּוֹדָה, חֲמוּדָה. זֶה לֹא לְפִי הַנֹּהַל."]
      ],
      levelUp: [
        ["אֲנִי שׁוֹמֶרֶת לְךָ מָקוֹם בַּצֵּל!", "I'm saving you a spot in the shade!", "אֲנִי שׁוֹמֶרֶת לָךְ מָקוֹם בַּצֵּל!"],
        ["מֵעַכְשָׁו אַתָּה עוֹזֵר לִי בַּתַּשְׁבֵּץ. זֶה כָּבוֹד!", "From now on you help me with the crossword. That's an honor!", "מֵעַכְשָׁו אַתְּ עוֹזֶרֶת לִי בַּתַּשְׁבֵּץ. זֶה כָּבוֹד!"]
      ],
      gossip: [
        ["הַתַּיָּרִים שֶׁל סִיוָן מִתְקַלְּחִים אֶצְלִי. הַכֹּל בֹּץ!", "Sivan's tourists shower at my place. Mud everywhere!"],
        ["עוֹפֶר דִּבֵּר עַל מֶלַח שָׁעָה שְׁלֵמָה!", "Ofer talked about salt for a whole hour!"],
        ["דּוּדוּ הַמַּצִּיל שׁוֹרֵק כָּל הַיּוֹם!", "Dudu the lifeguard whistles all day!"]
      ],
      jealous: [
        ["{name}? אֵצֶל {name} אֵין כַּרְטִיסִים לַחוֹף. רַק אֶצְלִי.", "{name}? {name} doesn't have beach tickets. Only I do."],
        ["קָנִיתָ אֵצֶל {name}? בְּסֵדֶר. אֲבָל לַחוֹף נִכְנָסִים רַק דַּרְכִּי.", "You bought from {name}? Fine. But you only get to the beach through me.", "קָנִית אֵצֶל {name}? בְּסֵדֶר. אֲבָל לַחוֹף נִכְנָסִים רַק דַּרְכִּי."]
      ],
      request: [
        ["חָמוּד, תּוּכַל לְהָבִיא לִי {item}? אֲנִי בַּקֻּפָּה.", "Dear, could you bring me {item}? I'm in the booth.", "חֲמוּדָה, תּוּכְלִי לְהָבִיא לִי {item}? אֲנִי בַּקֻּפָּה."],
        ["תָּבִיא לִי {item}? חַם פֹּה כְּמוֹ בְּתַנּוּר.", "Would you bring me {item}? It's as hot as an oven in here.", "תָּבִיאִי לִי {item}? חַם פֹּה כְּמוֹ בְּתַנּוּר."]
      ],
      requestThanks: [
        ["הֵבֵאתָ! אַתָּה מַלְאָךְ. מַלְאָךְ עִם כַּרְטִיס.", "You brought it! You're an angel. An angel with a ticket.", "הֵבֵאת! אַתְּ מַלְאָךְ. מַלְאָךְ עִם כַּרְטִיס."],
        ["תּוֹדָה, חָמוּד. אֶת זֶה לֹא אֶשְׁכַּח.", "Thanks, dear. I won't forget this.", "תּוֹדָה, חֲמוּדָה. אֶת זֶה לֹא אֶשְׁכַּח."]
      ],
      waiting: [
        ["{item}? עוֹד לֹא? הַחֹם לֹא מְחַכֶּה.", "{item}? Not yet? The heat doesn't wait."],
        ["אֲנִי עוֹד פֹּה, עִם הַתַּשְׁבֵּץ. בְּלִי {item}.", "I'm still here, with the crossword. Without the {item}."]
      ],
      ticketPrice: [
        ["כַּרְטִיס לַחוֹף? {price}. מְחִיר נֹעַר.", "A beach ticket? {price}. Youth price."],
        ["כְּנִיסָה לַחוֹף: {price}. כּוֹלֵל מִקְלָחוֹת וּמַצִּיל.", "Beach entry: {price}. Showers and a lifeguard included."],
        ["{price}, בְּבַקָּשָׁה. וְהַשֶּׁמֶשׁ בְּחִנָּם.", "{price}, please. And the sun is free."]
      ],
      noTicket: [
        ["רֶגַע, רֶגַע! בְּלִי כַּרְטִיס אֵין כְּנִיסָה לַחוֹף.", "Wait, wait! No ticket, no beach."],
        ["סְלִיחָה, חָמוּד. קֹדֶם קוֹנִים כַּרְטִיס בַּקֻּפָּה.", "Sorry, dear. First you buy a ticket at the booth.", "סְלִיחָה, חֲמוּדָה. קֹדֶם קוֹנִים כַּרְטִיס בַּקֻּפָּה."],
        ["אֵין כַּרְטִיס? אֵין חוֹף. כָּכָה זֶה.", "No ticket? No beach. That's how it is."]
      ]
    } }
);

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
// (b) EVERYONE WHO WAS ALREADY THERE: who they love, who they can't stand, and new things to say
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════

// Ruti, the old stone lady (she taught Ofer the chemist; she thinks Sivan's mud is "just wet dirt").
mkMoreAbout("rocks", {
  loves: ["eilat-stone", "trilobite", "quartz-geode", "fossil"], likes: ["stone", "crystal", "shell"], hates: ["beauty", "souvenir"],
  rivals: ["deadsea"], friends: ["silversmith", "cosmetics", "student"],
  wants: ["ammonite", "malachite", "salt-crystal", "flint"]
}, {
  giftLove: [
    ["{item}! וָואו, אֲנִי אָשִׂים אֶת זֶה בַּמָּקוֹם הֲכִי טוֹב בַּדּוּכָן!", "{item}! Wow, I'll put it in the best spot on my stall!"],
    ["אֵיזֶה יֹפִי! {item}! אַתָּה מֵבִין בַּאֲבָנִים, אַתָּה יוֹדֵעַ?", "How beautiful! {item}! You really know stones, you know?", "אֵיזֶה יֹפִי! {item}! אַתְּ מְבִינָה בַּאֲבָנִים, אַתְּ יוֹדַעַת?"]
  ],
  giftLike: [
    ["{item}? יָפֶה מְאוֹד. תּוֹדָה רַבָּה!", "{item}? Very nice. Thank you!"],
    ["תּוֹדָה! זֶה יַעֲמֹד לְיַד הַגֵּאוֹדוֹת שֶׁלִּי.", "Thanks! It'll go next to my geodes."]
  ],
  giftMeh: [
    ["אָה, {item}. נֶחְמָד. אֲבָל זֶה לֹא אֶבֶן...", "Oh, {item}. Nice. But it's not a stone..."],
    ["תּוֹדָה, מָתוֹק. אֲנִי אֶמְצָא לָזֶה מָקוֹם.", "Thanks, sweetie. I'll find a place for it.", "תּוֹדָה, מְתוּקָה. אֲנִי אֶמְצָא לָזֶה מָקוֹם."]
  ],
  giftHate: [
    ["{item}? אוֹי. זֶה בְּדִיּוּק מָה שֶׁסִּיוָן מוֹכֶרֶת. לֹא, תּוֹדָה.", "{item}? Oy. That's exactly what Sivan sells. No, thanks."],
    ["אֲנִי אוֹהֶבֶת דְּבָרִים אֲמִתִּיִּים מֵהָאֲדָמָה. זֶה... לֹא.", "I love real things from the earth. This... isn't."]
  ],
  levelUp: [
    ["אַתָּה יוֹדֵעַ מָה? מֵעַכְשָׁו אַתָּה גֵּאוֹלוֹג שֶׁל כָּבוֹד!", "You know what? From now on you're an honorary geologist!", "אַתְּ יוֹדַעַת מָה? מֵעַכְשָׁו אַתְּ גֵּאוֹלוֹגִית שֶׁל כָּבוֹד!"],
    ["לְחָבֵר טוֹב אֲנִי מַרְאָה אֶת הַקֻּפְסָה הַסּוֹדִית שֶׁלִּי. תִּרְאֶה!", "To a good friend I show my secret box. Look!", "לַחֲבֵרָה טוֹבָה אֲנִי מַרְאָה אֶת הַקֻּפְסָה הַסּוֹדִית שֶׁלִּי. תִּרְאִי!"]
  ],
  gossip: [
    ["סִיוָן אוֹמֶרֶת שֶׁהַבֹּץ שֶׁלָּהּ מְרַפֵּא הַכֹּל. הַכֹּל?!", "Sivan says her mud heals everything. Everything?!"],
    ["עוֹפֶר הָיָה הַתַּלְמִיד שֶׁלִּי. אֲנִי גֵּאָה!", "Ofer was my student. I'm proud!"],
    ["סְעַדְיָה בּוֹדֵק כָּל אֶבֶן מוּל הַשֶּׁמֶשׁ!", "Saadia checks every stone against the sun!"]
  ],
  jealous: [
    ["קָנִיתָ אֵצֶל {name}? טוֹב... אֲבָל אֶצְלִי הָאֲבָנִים אֲמִתִּיּוֹת.", "You bought from {name}? Okay... but my stones are real.", "קָנִית אֵצֶל {name}? טוֹב... אֲבָל אֶצְלִי הָאֲבָנִים אֲמִתִּיּוֹת."],
    ["{name}? לֹא כָּל מָה שֶׁמַּבְרִיק הוּא זָהָב.", "{name}? Not all that glitters is gold."]
  ],
  request: [
    ["אַתָּה יָכוֹל לְחַפֵּשׂ לִי {item}? חָסֵר לִי בָּאוֹסֶף.", "Could you look for {item} for me? It's missing from my collection.", "אַתְּ יְכוֹלָה לְחַפֵּשׂ לִי {item}? חָסֵר לִי בָּאוֹסֶף."],
    ["תָּבִיא לִי {item}? אֶשְׁמֹר לְךָ מַשֶּׁהוּ מְיֻחָד!", "Will you bring me {item}? I'll save you something special!", "תָּבִיאִי לִי {item}? אֶשְׁמֹר לָךְ מַשֶּׁהוּ מְיֻחָד!"]
  ],
  requestThanks: [
    ["מָצָאתָ! אַתָּה חוֹקֵר אֲמִתִּי!", "You found it! You're a real explorer!", "מָצָאת! אַתְּ חוֹקֶרֶת אֲמִתִּית!"],
    ["תּוֹדָה! עַכְשָׁו הָאוֹסֶף שֶׁלִּי כִּמְעַט שָׁלֵם.", "Thanks! Now my collection is almost complete."]
  ],
  waiting: [
    ["נוּ, מָצָאתָ {item}? אֲנִי מְחַכָּה!", "So, did you find {item}? I'm waiting!", "נוּ, מָצָאת {item}? אֲנִי מְחַכָּה!"],
    ["עוֹד אֵין {item}? סַבְלָנוּת. אֲבָנִים מְחַכּוֹת מִילְיוֹנֵי שָׁנִים.", "Still no {item}? Patience. Stones wait millions of years."]
  ]
});

// Moshiko, the loud fruit man (once sold parsley as "fresh za'atar" and Ezra never forgot).
mkMoreAbout("produce", {
  loves: ["pomegranate", "falafel", "sachlab"], likes: ["produce", "food", "drink"], hates: ["cumin", "stone"],
  rivals: ["spices"], friends: ["falafel", "shopper", "kaak", "busker"],
  wants: ["water", "decor-sign", "fixture-crate"]
}, {
  giftLove: [
    ["{item}?! לִי?! אֲנִי מַזְמִין אוֹתְךָ לַאֲבַטִּיחַ! עָלַי!", "{item}?! For me?! I'm treating you to watermelon! On me!", "{item}?! לִי?! אֲנִי מַזְמִין אוֹתָךְ לַאֲבַטִּיחַ! עָלַי!"],
    ["וַאי וַאי וַאי, {item}! אַתָּה מֶלֶךְ! מֶלֶךְ הַשּׁוּק!", "Wow wow wow, {item}! You're a king! King of the shuk!", "וַאי וַאי וַאי, {item}! אַתְּ מַלְכָּה! מַלְכַּת הַשּׁוּק!", "Wow wow wow, {item}! You're a queen! Queen of the shuk!"]
  ],
  giftLike: [
    ["יָפֶה! תּוֹדָה, אָחִי!", "Nice! Thanks, bro!", "יָפֶה! תּוֹדָה, אֲחוֹתִי!", "Nice! Thanks, sis!"],
    ["{item}? אַחְלָה! שָׂם לְיַד הָעַגְבָנִיּוֹת.", "{item}? Great! Putting it next to the tomatoes."]
  ],
  giftMeh: [
    ["{item}? אֶה... תּוֹדָה. אֶפְשָׁר לֶאֱכֹל אֶת זֶה?", "{item}? Eh... thanks. Can you eat it?"],
    ["נוּ, תּוֹדָה. זֶה לֹא אֹכֶל, אֲבָל תּוֹדָה.", "Well, thanks. It's not food, but thanks."]
  ],
  giftHate: [
    ["{item}?! זֶה מֵהַדּוּכָן שֶׁל עֶזְרָא? לֹא רוֹצֶה!", "{item}?! Is that from Ezra's stall? Don't want it!"],
    ["מָה אֲנִי אֶעֱשֶׂה עִם זֶה? אֲנִי מוֹכֵר פֵּרוֹת, לֹא אֶת זֶה!", "What would I do with this? I sell fruit, not this!"]
  ],
  levelUp: [
    ["מֵהַיּוֹם אַתָּה מִשְׁפָּחָה!", "From today you're family!", "מֵהַיּוֹם אַתְּ מִשְׁפָּחָה!"],
    ["אַתָּה יוֹדֵעַ מָה? תַּעֲמֹד לְיָדִי וְתִצְעַק אִתִּי: 'אֲבַטִּיחַ, אֲבַטִּיחַ!'", "You know what? Stand next to me and shout with me: 'Watermelon, watermelon!'", "אַתְּ יוֹדַעַת מָה? תַּעַמְדִי לְיָדִי וְתִצְעֲקִי אִתִּי: 'אֲבַטִּיחַ, אֲבַטִּיחַ!'"]
  ],
  gossip: [
    ["מָכַרְתִּי לְעֶזְרָא פֶּטְרוֹזִילְיָה בְּתוֹר זַעְתָּר. פַּעַם אַחַת!", "I sold Ezra parsley as za'atar. Once!"],
    ["סַסּוֹן אִישׁ טוֹב. אֲבָל הַבְּדִיחוֹת שֶׁלּוֹ גְּרוּעוֹת!", "Sasson is a good man. But his jokes are terrible!"],
    ["פְּנִינָה בּוֹדֶקֶת כָּל מְלָפְפוֹן. כָּל אֶחָד!", "Pnina checks every cucumber. Every one!"]
  ],
  jealous: [
    ["קָנִיתָ אֵצֶל {name}?! וּמָה אִתִּי? אֶצְלִי הַכֹּל טָרִי!", "You bought from {name}?! What about me? Everything here is fresh!", "קָנִית אֵצֶל {name}?! וּמָה אִתִּי? אֶצְלִי הַכֹּל טָרִי!"],
    ["{name}?! אוֹי, הַלֵּב שֶׁלִּי. הַלֵּב!", "{name}?! Oy, my heart. My heart!"]
  ],
  request: [
    ["אָחִי, תָּבִיא לִי {item}? אֲנִי עָסוּק בַּדּוּכָן!", "Bro, bring me {item}? I'm busy at the stall!", "אֲחוֹתִי, תָּבִיאִי לִי {item}? אֲנִי עָסוּק בַּדּוּכָן!", "Sis, bring me {item}? I'm busy at the stall!"],
    ["חַבִּיבִּי, צָרִיךְ {item}. דָּחוּף! אַתָּה הַתִּקְוָה שֶׁלִּי.", "Habibi, I need {item}. Urgent! You're my hope.", "חַבִּיבְּתִי, צָרִיךְ {item}. דָּחוּף! אַתְּ הַתִּקְוָה שֶׁלִּי.", "Habibti, I need {item}. Urgent! You're my hope."]
  ],
  requestThanks: [
    ["אַלּוּף! אַתָּה אַלּוּף!", "Champ! You're a champ!", "אַלּוּפָה! אַתְּ אַלּוּפָה!"],
    ["הֵבֵאתָ! קַח תַּפּוּז, עַל חֶשְׁבּוֹן הַבַּיִת!", "You brought it! Take an orange, on the house!", "הֵבֵאת! קְחִי תַּפּוּז, עַל חֶשְׁבּוֹן הַבַּיִת!"]
  ],
  waiting: [
    ["נוּ, אָחִי? מָה עִם {item}?", "So, bro? What about the {item}?", "נוּ, אֲחוֹתִי? מָה עִם {item}?", "So, sis? What about the {item}?"],
    ["עוֹד מְחַכֶּה, הָא! {item}, זוֹכֵר?", "Still waiting, huh! {item}, remember?", "עוֹד מְחַכֶּה, הָא! {item}, זוֹכֶרֶת?"]
  ]
});

// Ezra, the calm old spice man, and his gray cat Hel ("cardamom").
mkMoreAbout("spices", {
  pet: { kind: "cat", c1: "#9a9a9a", c2: "#dcdcdc", pat: "tabby", name: ["הֵל", "Cardamom"] },
  loves: ["zaatar", "dates", "sachlab"], likes: ["spice", "sweet", "drink", "flower"], hates: ["pickles", "bamba"],
  rivals: ["produce"], friends: ["deli", "silversmith", "sweets"],
  wants: ["mint", "olive-oil", "fixture-shelf"]
}, {
  giftLove: [
    ["{item}... אַתָּה יוֹדֵעַ מָה אֲנִי אוֹהֵב. נְשָׁמָה טוֹבָה יֵשׁ לְךָ.", "{item}... you know what I love. You have a good soul.", "{item}... אַתְּ יוֹדַעַת מָה אֲנִי אוֹהֵב. נְשָׁמָה טוֹבָה יֵשׁ לָךְ."],
    ["אוֹהוֹ! {item}! בּוֹא, שֵׁב, נִשְׁתֶּה תֵּה עִם נַעְנַע.", "Oho! {item}! Come, sit, we'll drink mint tea.", "אוֹהוֹ! {item}! בּוֹאִי, שְׁבִי, נִשְׁתֶּה תֵּה עִם נַעְנַע."]
  ],
  giftLike: [
    ["תּוֹדָה, בְּנִי. יָפֶה מְאוֹד.", "Thank you, my son. Very nice.", "תּוֹדָה, בִּתִּי. יָפֶה מְאוֹד.", "Thank you, my daughter. Very nice."],
    ["{item}? בְּרָכָה. תּוֹדָה.", "{item}? A blessing. Thanks."]
  ],
  giftMeh: [
    ["{item}. נוּ, עַכְשָׁו לַחֲתוּל שֶׁלִּי, הֵל, יֵשׁ מַשֶּׁהוּ חָדָשׁ לְהָרִיחַ.", "{item}. Well, now my cat Cardamom has something new to sniff."],
    ["תּוֹדָה. הַכַּוָּנָה הִיא הָעִקָּר.", "Thanks. It's the thought that counts."]
  ],
  giftHate: [
    ["{item}? זֶה מֵרִיחַ כְּמוֹ הַדּוּכָן שֶׁל מוֹשִׁיקוֹ. לֹא, תּוֹדָה.", "{item}? It smells like Moshiko's stall. No, thanks."],
    ["אוֹי, הַתַּבְלִינִים שֶׁלִּי יִבְרְחוּ מִזֶּה. תִּשְׁמֹר אַתָּה.", "Oy, my spices will run away from this. You keep it.", "אוֹי, הַתַּבְלִינִים שֶׁלִּי יִבְרְחוּ מִזֶּה. תִּשְׁמְרִי אַתְּ."]
  ],
  levelUp: [
    ["סוֹד לֶחָבֵר שֶׁלִּי: חַוַאיְג׳ צָרִיךְ סַבְלָנוּת.", "A secret for my friend: hawaij needs patience.", "סוֹד לַחֲבֵרָה שֶׁלִּי: חַוַאיְג׳ צָרִיךְ סַבְלָנוּת."],
    ["לְחָבֵר אֲנִי מְעַרְבֵּב תַּעֲרֹבֶת מְיֻחֶדֶת. רַק לְךָ.", "For a friend I mix a special blend. Just for you.", "לַחֲבֵרָה אֲנִי מְעַרְבֵּב תַּעֲרֹבֶת מְיֻחֶדֶת. רַק לָךְ."]
  ],
  gossip: [
    ["מוֹשִׁיקוֹ מָכַר לִי פֶּטְרוֹזִילְיָה בְּתוֹר זַעְתָּר!", "Moshiko sold me parsley as za'atar!"],
    ["סְעַדְיָה וַאֲנִי מִתְוַכְּחִים עַל קָפֶה שְׁלוֹשִׁים שָׁנָה!", "Saadia and I have argued about coffee for thirty years!"],
    ["שׁוּלָה תָּמִיד מִסְתַּכֶּלֶת עַל עוּזִי. שֶׁקֶט, זֶה סוֹד!", "Shula always looks at Uzi. Shh, it's a secret!"]
  ],
  jealous: [
    ["{name}? נוּ. לְכָל אֶחָד יֵשׁ אַף מִשֶּׁלּוֹ.", "{name}? Well. Everyone has their own nose."],
    ["קָנִיתָ אֵצֶל {name}... אֲנִי לֹא כּוֹעֵס. רַק קְצָת עָצוּב.", "You bought from {name}... I'm not angry. Just a little sad.", "קָנִית אֵצֶל {name}... אֲנִי לֹא כּוֹעֵס. רַק קְצָת עָצוּב."]
  ],
  request: [
    ["בְּנִי, תּוּכַל לְהָבִיא לִי {item}? הָרַגְלַיִם כּוֹאֲבוֹת.", "My son, could you bring me {item}? My legs hurt.", "בִּתִּי, תּוּכְלִי לְהָבִיא לִי {item}? הָרַגְלַיִם כּוֹאֲבוֹת.", "My daughter, could you bring me {item}? My legs hurt."],
    ["חָסֵר לִי {item} לַתַּעֲרֹבֶת הַחֲדָשָׁה. תָּבִיא?", "I'm missing {item} for my new blend. Will you bring it?", "חָסֵר לִי {item} לַתַּעֲרֹבֶת הַחֲדָשָׁה. תָּבִיאִי?"]
  ],
  requestThanks: [
    ["תּוֹדָה, יַלְדִּי. שֶׁיִּהְיֶה לְךָ רַק טוֹב.", "Thank you, my child. May you have only good things.", "תּוֹדָה, יַלְדָּתִי. שֶׁיִּהְיֶה לָךְ רַק טוֹב."],
    ["בְּדִיּוּק מָה שֶׁהָיָה חָסֵר. תּוֹדָה!", "Exactly what was missing. Thank you!"]
  ],
  waiting: [
    ["{item}? עוֹד לֹא? אֵין לַחַץ. הַקָּפֶה מְחַכֶּה.", "{item}? Not yet? No pressure. The coffee is waiting."],
    ["הַתַּעֲרֹבֶת שֶׁלִּי עוֹד מְחַכָּה. {item}, זוֹכֵר?", "My blend is still waiting. {item}, remember?", "הַתַּעֲרֹבֶת שֶׁלִּי עוֹד מְחַכָּה. {item}, זוֹכֶרֶת?"]
  ]
});

// Shula, the sweets lady (secretly in love with Uzi from the olives; ka'ak man Mahmoud is her rival).
mkMoreAbout("sweets", {
  loves: ["roses", "dates", "olives"], likes: ["sweet", "flower", "jewelry"], hates: ["mud", "tool"],
  rivals: ["kaak"], friends: ["deli", "farmstand", "spices", "fabric"],
  wants: ["pistachios", "dates", "roses"]
}, {
  giftLove: [
    ["{item}! אוֹי, אַתָּה מָתוֹק יוֹתֵר מֵהַבַּקְלָאוָה שֶׁלִּי!", "{item}! Oh, you're sweeter than my baklava!", "{item}! אוֹי, אַתְּ מְתוּקָה יוֹתֵר מֵהַבַּקְלָאוָה שֶׁלִּי!"],
    ["בִּשְׁבִילִי? {item}? אֲנִי מַסְמִיקָה!", "For me? {item}? I'm blushing!"]
  ],
  giftLike: [
    ["תּוֹדָה, חָמוּד! קַח רוּגָלָךְ.", "Thanks, sweetie! Have a rugelach.", "תּוֹדָה, חֲמוּדָה! קְחִי רוּגָלָךְ."],
    ["{item}? יָפֶה! תּוֹדָה רַבָּה.", "{item}? Lovely! Thank you so much."]
  ],
  giftMeh: [
    ["אָה, {item}. נוּ, תּוֹדָה, חָמוּד.", "Oh, {item}. Well, thanks, sweetie.", "אָה, {item}. נוּ, תּוֹדָה, חֲמוּדָה."],
    ["תּוֹדָה... אֲנִי אֶתֵּן אֶת זֶה לָאַחְיָנִית שֶׁלִּי.", "Thanks... I'll give it to my niece."]
  ],
  giftHate: [
    ["{item}? לְיַד הָעוּגוֹת שֶׁלִּי?! חַס וְחָלִילָה!", "{item}? Next to my cakes?! Heaven forbid!"],
    ["אוֹי, לֹא. זֶה מְלַכְלֵךְ. קַח אֶת זֶה מִפֹּה, חָמוּד.", "Oh no. That's messy. Take it away, sweetie.", "אוֹי, לֹא. זֶה מְלַכְלֵךְ. קְחִי אֶת זֶה מִפֹּה, חֲמוּדָה."]
  ],
  levelUp: [
    ["מֵעַכְשָׁו אַתָּה מְקַבֵּל רוּגָלָךְ מֵהַתַּבְנִית הַחַמָּה. רַק לַחֲבֵרִים!", "From now on you get rugelach from the hot tray. Friends only!", "מֵעַכְשָׁו אַתְּ מְקַבֶּלֶת רוּגָלָךְ מֵהַתַּבְנִית הַחַמָּה. רַק לַחֲבֵרִים!"],
    ["אַתָּה כְּמוֹ מִשְׁפָּחָה. תָּבוֹא לֶאֱכֹל אֶצְלִי בְּשַׁבָּת!", "You're like family. Come eat at my place on Shabbat!", "אַתְּ כְּמוֹ מִשְׁפָּחָה. תָּבוֹאִי לֶאֱכֹל אֶצְלִי בְּשַׁבָּת!"]
  ],
  gossip: [
    ["לְעוּזִי יֵשׁ עֵינַיִם יָפוֹת, לֹא? שֶׁקֶט!", "Uzi has nice eyes, doesn't he? Shh!"],
    ["הַכַּעַךְ שֶׁל מַחְמוּד טָעִים? הָרוּגָלָךְ שֶׁלִּי טָעִים יוֹתֵר!", "Mahmoud's ka'ak is tasty? My rugelach is tastier!"],
    ["לָעִזִּים שֶׁל נַעֲמָה יֵשׁ שֵׁמוֹת שֶׁל זַמָּרִים!", "Na'ama's goats have singers' names!"]
  ],
  jealous: [
    ["קָנִיתָ אֵצֶל {name}? בְּלִי לִטְעֹם אֶצְלִי קֹדֶם? אוֹי, אוֹי.", "You bought from {name}? Without tasting mine first? Oy, oy.", "קָנִית אֵצֶל {name}? בְּלִי לִטְעֹם אֶצְלִי קֹדֶם? אוֹי, אוֹי."],
    ["{name}... טוֹב, שֶׁיִּהְיֶה. אֲבָל הַמָּתוֹק נִמְצָא פֹּה!", "{name}... fine, whatever. But the sweet stuff is here!"]
  ],
  request: [
    ["חָמוּד, תּוּכַל לְהָבִיא לִי {item}? זֶה לָעוּגָה!", "Sweetie, could you bring me {item}? It's for the cake!", "חֲמוּדָה, תּוּכְלִי לְהָבִיא לִי {item}? זֶה לָעוּגָה!"],
    ["תָּבִיא לִי {item}? אֶתֵּן לְךָ עוּגָה שְׁלֵמָה!", "Bring me {item}? I'll give you a whole cake!", "תָּבִיאִי לִי {item}? אֶתֵּן לָךְ עוּגָה שְׁלֵמָה!"]
  ],
  requestThanks: [
    ["אוֹי, תּוֹדָה! אַתָּה מַלְאָךְ!", "Oh, thank you! You're an angel!", "אוֹי, תּוֹדָה! אַתְּ מַלְאָךְ!"],
    ["בְּדִיּוּק מָה שֶׁהָיִיתִי צְרִיכָה. קַח בַּקְלָאוָה, קַח!", "Exactly what I needed. Take a baklava, take!", "בְּדִיּוּק מָה שֶׁהָיִיתִי צְרִיכָה. קְחִי בַּקְלָאוָה, קְחִי!"]
  ],
  waiting: [
    ["חָמוּד, מָה עִם {item}? הַבָּצֵק מְחַכֶּה!", "Sweetie, what about the {item}? The dough is waiting!", "חֲמוּדָה, מָה עִם {item}? הַבָּצֵק מְחַכֶּה!"],
    ["עוֹד אֵין {item}? אֲנִי סַבְלָנִית... כְּמוֹ בָּצֵק שֶׁתּוֹפֵחַ.", "Still no {item}? I'm patient... like rising dough."]
  ]
});

// Uzi, olives & pickles (secretly saves the best olives for Shula; can't stand Shmulik's canned pickles).
mkMoreAbout("deli", {
  loves: ["rugelach", "halva"], likes: ["food", "produce", "spice"], hates: ["flower", "decor", "beauty"],
  rivals: ["makolet", "farmstand"], friends: ["sweets", "spices"],
  wants: ["lemon", "garinim", "fixture-barrel"]
}, {
  giftLove: [
    ["{item}! אָחִי, זֶה בְּדִיּוּק מָה שֶׁאֲנִי אוֹהֵב!", "{item}! Bro, that's exactly what I love!", "{item}! אֲחוֹתִי, זֶה בְּדִיּוּק מָה שֶׁאֲנִי אוֹהֵב!", "{item}! Sis, that's exactly what I love!"],
    ["וַאלְלָה, {item}? אַתָּה רוֹצֶה שֶׁאֶבְכֶּה? לִפְנֵי כָּל הַשּׁוּק?", "Wallah, {item}? You want me to cry? In front of the whole shuk?", "וַאלְלָה, {item}? אַתְּ רוֹצָה שֶׁאֶבְכֶּה? לִפְנֵי כָּל הַשּׁוּק?"]
  ],
  giftLike: [
    ["תּוֹדָה, יָפֶה. קַח זַיִת.", "Thanks, nice. Have an olive.", "תּוֹדָה, יָפֶה. קְחִי זַיִת."],
    ["{item}? טוֹב מְאוֹד. תּוֹדָה.", "{item}? Very good. Thanks."]
  ],
  giftMeh: [
    ["אֶה... {item}. אָשִׂים לְיַד הַקֻּפָּה.", "Eh... {item}. I'll put it by the register."],
    ["תּוֹדָה. לֹא בְּדִיּוּק הַטַּעַם שֶׁלִּי, אֲבָל תּוֹדָה.", "Thanks. Not exactly my taste, but thanks."]
  ],
  giftHate: [
    ["{item}? אֵצֶל עוּזִי יֵשׁ חֲמוּצִים, לֹא קִשּׁוּטִים!", "{item}? At Uzi's there are pickles, not decorations!"],
    ["מָה אֲנִי, חֲנוּת מַתָּנוֹת? לֹא, תּוֹדָה.", "What am I, a gift shop? No, thanks."]
  ],
  levelUp: [
    ["אַתָּה בְּסֵדֶר, אַתָּה. מֵעַכְשָׁו אַתָּה טוֹעֵם מֵהֶחָבִית הַמְּיֻחֶדֶת.", "You're alright, you. From now on you taste from the special barrel.", "אַתְּ בְּסֵדֶר, אַתְּ. מֵעַכְשָׁו אַתְּ טוֹעֶמֶת מֵהֶחָבִית הַמְּיֻחֶדֶת."],
    ["חָבֵר שֶׁל עוּזִי — חָבֵר לְכָל הַחַיִּים.", "A friend of Uzi's is a friend for life.", "חֲבֵרָה שֶׁל עוּזִי — חֲבֵרָה לְכָל הַחַיִּים."]
  ],
  gossip: [
    ["שְׁמוּלִיק מֵהַמַּכּוֹלֶת מוֹכֵר חֲמוּצִים מִקֻּפְסָה. מִקֻּפְסָה! וְקוֹרֵא לְעַצְמוֹ מַכּוֹלְתָּן.", "Shmulik from the corner store sells pickles from a can. A can! And he calls himself a grocer."],
    ["אֲנִי שׁוֹמֵר לְשׁוּלָה זֵיתִים טוֹבִים. זֶה סוֹד!", "I save good olives for Shula. It's a secret!"],
    ["הַגְּבִינָה שֶׁל נַעֲמָה טוֹבָה. טוֹבָה מִדַּי!", "Na'ama's cheese is good. Too good!"]
  ],
  jealous: [
    ["{name}? הַזֵּיתִים שָׁם מֵהַסּוּפֶּר. תַּאֲמִין לִי.", "{name}? The olives there are from the supermarket. Believe me.", "{name}? הַזֵּיתִים שָׁם מֵהַסּוּפֶּר. תַּאֲמִינִי לִי."],
    ["רָאִיתִי אוֹתְךָ אֵצֶל {name}. רָאִיתִי. לֹא אָמַרְתִּי כְּלוּם.", "I saw you at {name}'s. I saw. I didn't say anything.", "רָאִיתִי אוֹתָךְ אֵצֶל {name}. רָאִיתִי. לֹא אָמַרְתִּי כְּלוּם."]
  ],
  request: [
    ["תַּגִּיד, אַתָּה יָכוֹל לְהָבִיא לִי {item}? צָרִיךְ בִּשְׁבִיל הַחֲמוּצִים.", "Say, could you bring me {item}? I need it for the pickles.", "תַּגִּידִי, אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? צָרִיךְ בִּשְׁבִיל הַחֲמוּצִים."],
    ["חָבֵר, אֲנִי צָרִיךְ {item}. תָּבִיא, וּתְקַבֵּל צִנְצֶנֶת שְׁלֵמָה.", "Friend, I need {item}. Bring it, and you'll get a whole jar.", "חֲבֵרָה, אֲנִי צָרִיךְ {item}. תָּבִיאִי, וּתְקַבְּלִי צִנְצֶנֶת שְׁלֵמָה."]
  ],
  requestThanks: [
    ["הֵבֵאתָ? יֹפִי! קַח צִנְצֶנֶת זֵיתִים. מֵהַטּוֹבִים.", "You brought it? Great! Here, a jar of olives. The good ones.", "הֵבֵאת? יֹפִי! קְחִי צִנְצֶנֶת זֵיתִים. מֵהַטּוֹבִים."],
    ["אַתָּה אַלּוּף. אֲנִי לֹא שׁוֹכֵחַ.", "You're a champ. I don't forget.", "אַתְּ אַלּוּפָה. אֲנִי לֹא שׁוֹכֵחַ."]
  ],
  waiting: [
    ["נוּ? {item}? הַחֲמוּצִים לֹא יַחְמִיצוּ אֶת עַצְמָם.", "Well? {item}? The pickles won't pickle themselves."],
    ["עוֹד אֵין {item}? טוֹב. אֲנִי פֹּה. תָּמִיד פֹּה.", "Still no {item}? Okay. I'm here. Always here."]
  ]
});

// Natasha, silver jewelry (came from Russia; Saadia taught her; Jamil's "silver" drives her mad).
mkMoreAbout("jewelry", {
  loves: ["silver-wire", "eilat-stone", "silver-chain"], likes: ["jewelry", "stone", "crystal", "supply", "music"], hates: ["souvenir", "magnet", "bamba"],
  rivals: ["souvenirs"], friends: ["silversmith", "tailor"],
  wants: ["silver-wire", "malachite", "glass-beads"]
}, {
  giftLove: [
    ["{item}! אוֹי, כַּמָּה יָפֶה! בְּרוּסְיָה אוֹמְרִים... לֹא חָשׁוּב. תּוֹדָה!", "{item}! Oh, how beautiful! In Russia we say... never mind. Thank you!"],
    ["זֶה בְּדִיּוּק מָה שֶׁהָיָה חָסֵר לִי לַשַּׁרְשֶׁרֶת הַחֲדָשָׁה!", "That's exactly what I was missing for my new necklace!"]
  ],
  giftLike: [
    ["תּוֹדָה, יָקָר. יָפֶה.", "Thank you, dear. Lovely.", "תּוֹדָה, יְקָרָה. יָפֶה."],
    ["{item}? נֶחְמָד מְאוֹד. תּוֹדָה.", "{item}? Very nice. Thanks."]
  ],
  giftMeh: [
    ["{item}... מְעַנְיֵן. תּוֹדָה.", "{item}... interesting. Thanks."],
    ["תּוֹדָה. אוּלַי אֶשְׁתַּמֵּשׁ בָּזֶה... פַּעַם.", "Thanks. Maybe I'll use it... someday."]
  ],
  giftHate: [
    ["{item}?! זֶה הַדָּבָר שֶׁגַ׳מִיל מוֹכֵר! לֹא, לֹא, לֹא.", "{item}?! That's the stuff Jamil sells! No, no, no."],
    ["אוֹי. זֶה לֹא תַּכְשִׁיט, זֶה... פְּלַסְטִיק.", "Oy. That's not jewelry, that's... plastic."]
  ],
  levelUp: [
    ["אַתָּה חָבֵר! אַרְאֶה לְךָ אֵיךְ מְלַטְּשִׁים כֶּסֶף.", "You're a friend! I'll show you how to polish silver.", "אַתְּ חֲבֵרָה! אַרְאֶה לָךְ אֵיךְ מְלַטְּשִׁים כֶּסֶף."],
    ["לְחָבֵר טוֹב — טַבַּעַת בִּמְחִיר שֶׁל חָבֵר.", "For a good friend — a ring at a friend's price.", "לַחֲבֵרָה טוֹבָה — טַבַּעַת בִּמְחִיר שֶׁל חֲבֵרָה."]
  ],
  gossip: [
    ["סְעַדְיָה לִמֵּד אוֹתִי. הַיָּדַיִם שֶׁלּוֹ — זָהָב!", "Saadia taught me. His hands — gold!"],
    ["הַכֶּסֶף שֶׁל גַ׳מִיל? זֶה פַּח עִם צֶבַע!", "Jamil's silver? It's tin with paint!"],
    ["אֲבִיבָה שָׁרָה אוֹפֶּרָה, וְכָל הָרְחוֹב שׁוֹמֵעַ!", "Aviva sings opera, and the whole street hears!"]
  ],
  jealous: [
    ["{name}? שָׁם הַכֹּל מַבְרִיק יוֹמַיִם, וְאָז מַשְׁחִיר.", "{name}? Everything there shines for two days, and then turns black."],
    ["קָנִיתָ אֵצֶל {name}... טוֹב. בַּפַּעַם הַבָּאָה תָּבוֹא לְכֶסֶף אֲמִתִּי.", "You bought from {name}... okay. Next time come for real silver.", "קָנִית אֵצֶל {name}... טוֹב. בַּפַּעַם הַבָּאָה תָּבוֹאִי לְכֶסֶף אֲמִתִּי."]
  ],
  request: [
    ["תּוּכַל לְהָבִיא לִי {item}? אֲנִי מְכִינָה תַּכְשִׁיט!", "Could you bring me {item}? I'm making a piece of jewelry!", "תּוּכְלִי לְהָבִיא לִי {item}? אֲנִי מְכִינָה תַּכְשִׁיט!"],
    ["אֲנִי צְרִיכָה {item}. אִם תָּבִיא, אֶעֱשֶׂה לְךָ מַשֶּׁהוּ קָטָן.", "I need {item}. If you bring it, I'll make you something small.", "אֲנִי צְרִיכָה {item}. אִם תָּבִיאִי, אֶעֱשֶׂה לָךְ מַשֶּׁהוּ קָטָן."]
  ],
  requestThanks: [
    ["תּוֹדָה, יָקָר! עַכְשָׁו אֲנִי יְכוֹלָה לְהַתְחִיל לַעֲבֹד!", "Thanks, dear! Now I can start working!", "תּוֹדָה, יְקָרָה! עַכְשָׁו אֲנִי יְכוֹלָה לְהַתְחִיל לַעֲבֹד!"],
    ["מְצֻיָּן! אַתָּה יוֹתֵר מָהִיר מֵהַדֹּאַר.", "Excellent! You're faster than the post office.", "מְצֻיָּן! אַתְּ יוֹתֵר מְהִירָה מֵהַדֹּאַר."]
  ],
  waiting: [
    ["עוֹד אֵין {item}? הָרַעְיוֹן שֶׁלִּי מְחַכֶּה.", "Still no {item}? My idea is waiting."],
    ["נוּ, יָקָר? {item}?", "So, dear? {item}?", "נוּ, יְקָרָה? {item}?"]
  ]
});

// Hagop, Armenian ceramics (an old family feud with Abu Salim, made up over coffee; now coffee every Friday).
mkMoreAbout("crafts", {
  loves: ["pomegranate", "armenian-tile", "fixture-shelf"], likes: ["craft", "antique", "flower"], hates: ["magnet", "souvenir"],
  rivals: ["souvenirs"], friends: ["antiques", "carpenter"],
  wants: ["fixture-shelf", "plank-pine", "sunflowers"]
}, {
  giftLove: [
    ["{item}! אַתָּה יוֹדֵעַ מָה? אֲנִי אֲצַיֵּר אֶת זֶה עַל צַלַּחַת!", "{item}! You know what? I'll paint it on a plate!", "{item}! אַתְּ יוֹדַעַת מָה? אֲנִי אֲצַיֵּר אֶת זֶה עַל צַלַּחַת!"],
    ["אֵיזוֹ מַתָּנָה! סָבָא שֶׁלִּי הָיָה אוֹמֵר: מַתָּנָה מֵהַלֵּב שָׁוָה זָהָב.", "What a gift! My grandfather used to say: a gift from the heart is worth gold."]
  ],
  giftLike: [
    ["תּוֹדָה, יְדִידִי. יָפֶה.", "Thank you, my friend. Nice.", "תּוֹדָה, יְדִידָתִי. יָפֶה."],
    ["{item}? תּוֹדָה! יֵשׁ לִי בְּדִיּוּק מָקוֹם עַל הַמַּדָּף.", "{item}? Thanks! I have just the spot on the shelf."]
  ],
  giftMeh: [
    ["אָה. {item}. נוּ, תּוֹדָה.", "Ah. {item}. Well, thanks."],
    ["תּוֹדָה. אֲנִי לֹא בָּטוּחַ מָה עוֹשִׂים עִם זֶה, אֲבָל תּוֹדָה.", "Thanks. Not sure what one does with it, but thanks."]
  ],
  giftHate: [
    ["{item}? זֶה עָשׂוּי בְּמִפְעָל! אֵין בָּזֶה נְשָׁמָה.", "{item}? That's factory-made! There's no soul in it."],
    ["לֹא, לֹא. אֵצֶל הָגוֹפּ רַק עֲבוֹדַת יָד.", "No, no. At Hagop's, only handmade."]
  ],
  levelUp: [
    ["אַתָּה חָבֵר עַכְשָׁו. אֲלַמֵּד אוֹתְךָ לְצַיֵּר צִפּוֹר אַרְמֶנִית.", "You're a friend now. I'll teach you to paint an Armenian bird.", "אַתְּ חֲבֵרָה עַכְשָׁו. אֲלַמֵּד אוֹתָךְ לְצַיֵּר צִפּוֹר אַרְמֶנִית."],
    ["בּוֹא לִשְׁתּוֹת קָפֶה בַּסַּדְנָה. רַק חֲבֵרִים נִכְנָסִים לְשָׁם.", "Come drink coffee in the workshop. Only friends go in there.", "בּוֹאִי לִשְׁתּוֹת קָפֶה בַּסַּדְנָה. רַק חֲבֵרִים נִכְנָסִים לְשָׁם."]
  ],
  gossip: [
    ["אַבּוּ סָלִים וַאֲנִי שׁוֹתִים קָפֶה כָּל יוֹם שִׁשִּׁי.", "Abu Salim and I drink coffee every Friday."],
    ["הַצִּפּוֹרִים שֶׁל גַ׳מִיל נִרְאוֹת כְּמוֹ תַּרְנְגוֹלוֹת!", "Jamil's birds look like chickens!"],
    ["נַחוּם בָּנָה לִי מַדָּפִים, וְדִבֵּר שָׁלוֹשׁ שָׁעוֹת!", "Nachum built me shelves, and talked for three hours!"]
  ],
  jealous: [
    ["{name}? טוֹב. אֲבָל אֶת זֶה לֹא צִיְּרוּ בַּיָּד.", "{name}? Fine. But that wasn't painted by hand."],
    ["קָנִיתָ אֵצֶל {name}? הַצִּפּוֹרִים שֶׁלִּי עֲצוּבוֹת עַכְשָׁו.", "You bought from {name}? My birds are sad now.", "קָנִית אֵצֶל {name}? הַצִּפּוֹרִים שֶׁלִּי עֲצוּבוֹת עַכְשָׁו."]
  ],
  request: [
    ["יְדִידִי, אַתָּה יָכוֹל לְהָבִיא לִי {item}? צָרִיךְ בִּשְׁבִיל הַסַּדְנָה.", "My friend, could you bring me {item}? The workshop needs it.", "יְדִידָתִי, אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? צָרִיךְ בִּשְׁבִיל הַסַּדְנָה."],
    ["תָּבִיא לִי {item}? אֲצַיֵּר לְךָ אָרִיחַ יָפֶה!", "Will you bring me {item}? I'll paint you a beautiful tile!", "תָּבִיאִי לִי {item}? אֲצַיֵּר לָךְ אָרִיחַ יָפֶה!"]
  ],
  requestThanks: [
    ["מְצֻיָּן! תּוֹדָה, יְדִידִי.", "Excellent! Thank you, my friend.", "מְצֻיָּן! תּוֹדָה, יְדִידָתִי."],
    ["בְּדִיּוּק! עַכְשָׁו אֶפְשָׁר לַעֲבֹד.", "Exactly! Now we can work."]
  ],
  waiting: [
    ["{item}? עוֹד לֹא? הַתַּנּוּר מְחַכֶּה.", "{item}? Not yet? The kiln is waiting."],
    ["לֹא נוֹרָא. גַּם צַלַּחַת טוֹבָה לוֹקַחַת זְמַן. {item}, כֵּן?", "No problem. A good plate takes time too. {item}, yes?"]
  ]
});

// Gal, the sleepy flower girl (Gidi the lumberjack buys one flower a day... she has no idea why).
mkMoreAbout("flowers", {
  loves: ["anemones", "pine-cone", "cactus"], likes: ["flower", "nature", "drink", "decor"], hates: ["axe", "pickles"],
  rivals: [], friends: ["farmstand", "lumberjack", "kklranger"],
  wants: ["bucket", "fixture-basket", "bird-seeds"]
}, {
  giftLove: [
    ["{item}... אֵיזֶה יֹפִי. אֲנִי כִּמְעַט עֵרָה מֵרֹב שִׂמְחָה.", "{item}... how lovely. I'm almost awake from joy."],
    ["אוֹי, {item}! זֶה הַדָּבָר הֲכִי יָפֶה שֶׁקִּבַּלְתִּי הַשָּׁבוּעַ!", "Oh, {item}! That's the most beautiful thing I got this week!"]
  ],
  giftLike: [
    ["תּוֹדָה... מָתוֹק מִצִּדְּךָ.", "Thanks... sweet of you.", "תּוֹדָה... מָתוֹק מִצִּדֵּךְ."],
    ["{item}? נֶחְמָד. אָשִׂים בַּאֲגַרְטָל.", "{item}? Nice. I'll put it in a vase."]
  ],
  giftMeh: [
    ["{item}? אוֹקֵי... תּוֹדָה. *פִּהוּק*", "{item}? Okay... thanks. *yawn*"],
    ["תּוֹדָה. זֶה לֹא פֶּרַח, אֲבָל... גַּם זֶה בְּסֵדֶר.", "Thanks. It's not a flower, but... that's okay too."]
  ],
  giftHate: [
    ["אוֹי, לֹא. זֶה עוֹשֶׂה לַפְּרָחִים שֶׁלִּי עֶצֶב.", "Oh no. That makes my flowers sad."],
    ["{item}? לֹא, תּוֹדָה. זֶה בִּכְלָל לֹא בִּשְׁבִילִי.", "{item}? No, thanks. That's not for me at all."]
  ],
  levelUp: [
    ["אַתָּה חָבֵר שֶׁלִּי! בּוֹא, קַח פֶּרַח.", "You're my friend! Come, take a flower.", "אַתְּ חֲבֵרָה שֶׁלִּי! בּוֹאִי, קְחִי פֶּרַח."],
    ["בִּשְׁבִיל חֲבֵרִים אֲנִי אֲפִילוּ מִתְעוֹרֶרֶת מֻקְדָּם!", "For friends I even wake up early!"]
  ],
  gossip: [
    ["גִּידִי קוֹנֶה פֶּרַח אֶחָד כָּל יוֹם. לְמִי?", "Gidi buys one flower every day. For whom?"],
    ["נַעֲמָה נוֹתֶנֶת לִי זַרְעֵי חַמָּנִיּוֹת.", "Na'ama gives me sunflower seeds."],
    ["אִיצִיק אוֹמֵר: אָסוּר לִקְטֹף כַּלָּנִיּוֹת בַּטֶּבַע!", "Itzik says: no picking anemones in the wild!"]
  ],
  jealous: [
    ["קָנִיתָ אֵצֶל {name}? בְּסֵדֶר... גַּם לְשָׁם מַגִּיעָה שֶׁמֶשׁ.", "You bought from {name}? That's okay... the sun shines there too.", "קָנִית אֵצֶל {name}? בְּסֵדֶר... גַּם לְשָׁם מַגִּיעָה שֶׁמֶשׁ."],
    ["{name}? נוּ, יֵשׁ מָקוֹם לְכֻלָּם בַּשּׁוּק.", "{name}? Well, there's room for everyone in the shuk."]
  ],
  request: [
    ["אַתָּה יָכוֹל לְהָבִיא לִי {item}? אֲנִי... מְאוֹד עֲיֵפָה הַיּוֹם.", "Could you bring me {item}? I'm... very tired today.", "אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? אֲנִי... מְאוֹד עֲיֵפָה הַיּוֹם."],
    ["אִם תִּמְצָא {item}, תַּחְשֹׁב עָלַי?", "If you find {item}, will you think of me?", "אִם תִּמְצְאִי {item}, תַּחְשְׁבִי עָלַי?"]
  ],
  requestThanks: [
    ["אוֹי, תּוֹדָה! הַפְּרָחִים שֶׁלִּי שְׂמֵחִים.", "Oh, thanks! My flowers are happy."],
    ["אַתָּה כְּמוֹ גֶּשֶׁם רִאשׁוֹן. תּוֹדָה!", "You're like the first rain. Thank you!", "אַתְּ כְּמוֹ גֶּשֶׁם רִאשׁוֹן. תּוֹדָה!"]
  ],
  waiting: [
    ["{item}...? אָה, נִרְדַּמְתִּי. עוֹד לֹא הֵבֵאתָ, נָכוֹן?", "{item}...? Oh, I dozed off. You haven't brought it yet, right?", "{item}...? אָה, נִרְדַּמְתִּי. עוֹד לֹא הֵבֵאת, נָכוֹן?"],
    ["אֲנִי עוֹד מְחַכָּה... בְּשֶׁקֶט... {item}.", "I'm still waiting... quietly... {item}."]
  ]
});

// Abu Salim, antiquities (the plate feud with Hagop is over; Tzila calls everything "antique" and it drives him mad).
mkMoreAbout("antiques", {
  loves: ["roman-coin", "oil-lamp", "bar-kokhba"], likes: ["coin", "antique", "drink"], hates: ["magnet", "toy"],
  rivals: ["flea"], friends: ["crafts", "secondhand", "souvenirs", "guide"],
  wants: ["roman-coin", "oil-lamp", "stamp"]
}, {
  giftLove: [
    ["{item}! יָא סַלַאם! זֶה יָשָׁן? זֶה מְקוֹרִי? אַתָּה גָּאוֹן!", "{item}! Ya salaam! Is it old? Is it original? You're a genius!", "{item}! יָא סַלַאם! זֶה יָשָׁן? זֶה מְקוֹרִי? אַתְּ גְּאוֹנָה!"],
    ["חַבִּיבִּי, {item}... לְכָל דָּבָר יָשָׁן יֵשׁ סִפּוּר. וְגַם לָזֶה.", "Habibi, {item}... every old thing has a story. This one too.", "חַבִּיבְּתִי, {item}... לְכָל דָּבָר יָשָׁן יֵשׁ סִפּוּר. וְגַם לָזֶה.", "Habibti, {item}... every old thing has a story. This one too."]
  ],
  giftLike: [
    ["תּוֹדָה, חַבִּיבִּי. יָפֶה.", "Thanks, habibi. Nice.", "תּוֹדָה, חַבִּיבְּתִי. יָפֶה.", "Thanks, habibti. Nice."],
    ["{item}? טוֹב! אֶשְׁמֹר אֶת זֶה בַּוִּיטְרִינָה.", "{item}? Good! I'll keep it in the display case."]
  ],
  giftMeh: [
    ["{item}? חָדָשׁ מִדַּי בִּשְׁבִילִי. אוּלַי בְּעוֹד מֵאָה שָׁנָה.", "{item}? Too new for me. Maybe in a hundred years."],
    ["תּוֹדָה. נוּ, גַּם זֶה יִהְיֶה עַתִּיק יוֹם אֶחָד.", "Thanks. Well, this will be an antique one day too."]
  ],
  giftHate: [
    ["{item}? זֶה פְּלַסְטִיק! בַּחֲנוּת שֶׁלִּי, פְּלַסְטִיק?!", "{item}? That's plastic! Plastic, in my shop?!"],
    ["לֹא, חַבִּיבִּי. זֶה צַעֲצוּעַ, לֹא עַתִּיקָה.", "No, habibi. That's a toy, not an antique.", "לֹא, חַבִּיבְּתִי. זֶה צַעֲצוּעַ, לֹא עַתִּיקָה.", "No, habibti. That's a toy, not an antique."]
  ],
  levelUp: [
    ["אַתָּה חָבֵר! אַרְאֶה לְךָ מַטְבֵּעַ יָשָׁן מְאוֹד.", "You're a friend! I'll show you a very old coin.", "אַתְּ חֲבֵרָה! אַרְאֶה לָךְ מַטְבֵּעַ יָשָׁן מְאוֹד."],
    ["שֵׁב, שֵׁב. קָפֶה? לְחָבֵר תָּמִיד יֵשׁ קָפֶה.", "Sit, sit. Coffee? For a friend there's always coffee.", "שְׁבִי, שְׁבִי. קָפֶה? לַחֲבֵרָה תָּמִיד יֵשׁ קָפֶה."]
  ],
  gossip: [
    ["הַסַּבִּים שֶׁל הָגוֹפּ וְשֶׁלִּי רָבוּ עַל צַלַּחַת!", "Hagop's grandfather and mine fought over a plate!"],
    ["צִילָה מָכְרָה לִי טֶלֶפוֹן יָשָׁן בְּתוֹר 'עַתִּיקָה'!", "Tzila sold me an old phone as an 'antique'!"],
    ["כֻּלָּם כּוֹעֲסִים עַל גַ׳מִיל. יֵשׁ לוֹ לֵב טוֹב.", "Everyone's angry at Jamil. He has a good heart."]
  ],
  jealous: [
    ["{name}? שָׁם הָ'עַתִּיקוֹת' מֵאֶתְמוֹל.", "{name}? The 'antiques' there are from yesterday."],
    ["קָנִיתָ אֵצֶל {name}? חַבִּיבִּי, תָּבוֹא אֵלַי קֹדֶם!", "You bought from {name}? Habibi, come to me first!", "קָנִית אֵצֶל {name}? חַבִּיבְּתִי, תָּבוֹאִי אֵלַי קֹדֶם!", "You bought from {name}? Habibti, come to me first!"]
  ],
  request: [
    ["חַבִּיבִּי, אִם תִּמְצָא {item}, תָּבִיא לִי? אֲנִי מְשַׁלֵּם טוֹב.", "Habibi, if you find {item}, bring it to me? I pay well.", "חַבִּיבְּתִי, אִם תִּמְצְאִי {item}, תָּבִיאִי לִי? אֲנִי מְשַׁלֵּם טוֹב.", "Habibti, if you find {item}, bring it to me? I pay well."],
    ["יֵשׁ לָקוֹחַ מִלּוֹנְדוֹן שֶׁרוֹצֶה {item}. אַתָּה יָכוֹל לַעֲזֹר?", "There's a customer from London who wants {item}. Can you help?", "יֵשׁ לָקוֹחַ מִלּוֹנְדוֹן שֶׁרוֹצֶה {item}. אַתְּ יְכוֹלָה לַעֲזֹר?"]
  ],
  requestThanks: [
    ["בְּדִיּוּק כְּמוֹ שֶׁרָצִיתִי! אַתָּה עוֹבֵד כְּמוֹ אַרְכֵאוֹלוֹג.", "Just as I wanted! You work like an archaeologist.", "בְּדִיּוּק כְּמוֹ שֶׁרָצִיתִי! אַתְּ עוֹבֶדֶת כְּמוֹ אַרְכֵאוֹלוֹגִית."],
    ["תּוֹדָה רַבָּה. הַלָּקוֹחַ מִלּוֹנְדוֹן יִהְיֶה מְאֻשָּׁר.", "Thank you so much. The customer from London will be thrilled."]
  ],
  waiting: [
    ["נוּ? {item}? הַלָּקוֹחַ שׁוֹאֵל כָּל יוֹם.", "Well? {item}? The customer asks every day."],
    ["עוֹד לֹא? אֵין דָּבָר. עַתִּיקוֹת יוֹדְעוֹת לְחַכּוֹת. {item}, כֵּן?", "Not yet? No matter. Antiques know how to wait. {item}, yes?"]
  ]
});

// Jamil, souvenirs (everybody's rival, and he honestly doesn't understand why; Mahmoud is his cousin).
mkMoreAbout("souvenirs", {
  loves: ["magnet", "sunglasses", "falafel"], likes: ["souvenir", "jewelry", "toy", "clothing"], hates: ["fossil", "mud"],
  rivals: ["jewelry", "crafts", "fabric", "silversmith"], friends: ["kaak", "antiques", "alley-kid"],
  wants: ["red-string", "hamsa-necklace", "tembel-hat"]
}, {
  giftLove: [
    ["{item}! אַחְלָה! אֲנִי אֶמְכֹּר... לֹא, לֹא! אֲנִי שׁוֹמֵר! זֶה מַתָּנָה!", "{item}! Awesome! I'll sell... no, no! I'm keeping it! It's a gift!"],
    ["וָואו, {item}! אַתָּה הֶחָבֵר הֲכִי טוֹב שֶׁלִּי. אוּלַי הַיָּחִיד...", "Wow, {item}! You're my best friend. Maybe my only one...", "וָואו, {item}! אַתְּ הַחֲבֵרָה הֲכִי טוֹבָה שֶׁלִּי. אוּלַי הַיְּחִידָה..."]
  ],
  giftLike: [
    ["תּוֹדָה, אָחִי! יָפֶה!", "Thanks, bro! Nice!", "תּוֹדָה, אֲחוֹתִי! יָפֶה!", "Thanks, sis! Nice!"],
    ["{item}? מַגְנִיב. תּוֹדָה!", "{item}? Cool. Thanks!"]
  ],
  giftMeh: [
    ["{item}? אֶה... אֶפְשָׁר לִכְתֹּב עָלָיו 'אֲנִי ❤ יְרוּשָׁלַיִם'?", "{item}? Eh... can I write 'I ❤ Jerusalem' on it?"],
    ["תּוֹדָה. תַּיָּרִים לֹא יִקְנוּ אֶת זֶה, אֲבָל תּוֹדָה.", "Thanks. Tourists won't buy it, but thanks."]
  ],
  giftHate: [
    ["{item}? זֶה יָשָׁן וּמְאֻבָּק! אֲנִי אוֹהֵב דְּבָרִים חֲדָשִׁים וּמַבְרִיקִים!", "{item}? It's old and dusty! I like new shiny things!"],
    ["אוּף, זֶה מְלַכְלֵךְ לִי אֶת כָּל הַמַּגְנֵטִים!", "Ugh, that gets all my magnets dirty!"]
  ],
  levelUp: [
    ["אַתָּה לֹא כּוֹעֵס עָלַי? אַתָּה חָבֵר אֲמִתִּי!", "You're not angry at me? You're a real friend!", "אַתְּ לֹא כּוֹעֶסֶת עָלַי? אַתְּ חֲבֵרָה אֲמִתִּית!"],
    ["לְחָבֵר — מַגְנֵט בְּחִנָּם! לֹא, שְׁנַיִם!", "For a friend — a free magnet! No, two!", "לַחֲבֵרָה — מַגְנֵט בְּחִנָּם! לֹא, שְׁנַיִם!"]
  ],
  gossip: [
    ["כֻּלָּם כּוֹעֲסִים עָלַי. אֲנִי רַק מוֹכֵר מַגְנֵטִים!", "Everyone's angry at me. I just sell magnets!"],
    ["מַחְמוּד נוֹתֵן לִי כַּעַךְ. אֲנִי נוֹתֵן מַגְנֵט!", "Mahmoud gives me ka'ak. I give a magnet!"],
    ["אַבּוּ סָלִים אוֹמֵר שֶׁיֵּשׁ לִי לֵב טוֹב.", "Abu Salim says I have a good heart."]
  ],
  jealous: [
    ["קָנִיתָ אֵצֶל {name}? שָׁם יָקָר! אֶצְלִי שְׁלוֹשָׁה בְּעֶשֶׂר!", "You bought from {name}? It's expensive there! Here it's three for ten!", "קָנִית אֵצֶל {name}? שָׁם יָקָר! אֶצְלִי שְׁלוֹשָׁה בְּעֶשֶׂר!"],
    ["{name}?! גַּם אַתָּה? אוּף, כֻּלָּם נֶגְדִּי!", "{name}?! You too? Ugh, everyone's against me!", "{name}?! גַּם אַתְּ? אוּף, כֻּלָּם נֶגְדִּי!"]
  ],
  request: [
    ["אָחִי, תָּבִיא לִי {item}? תַּיָּרִים שׁוֹאֲלִים כָּל הַזְּמַן!", "Bro, bring me {item}? Tourists ask all the time!", "אֲחוֹתִי, תָּבִיאִי לִי {item}? תַּיָּרִים שׁוֹאֲלִים כָּל הַזְּמַן!", "Sis, bring me {item}? Tourists ask all the time!"],
    ["אִם תָּבִיא לִי {item}, אֶתֵּן לְךָ מַגְנֵט. מַגְנֵט זָהָב!", "If you bring me {item}, I'll give you a magnet. A gold magnet!", "אִם תָּבִיאִי לִי {item}, אֶתֵּן לָךְ מַגְנֵט. מַגְנֵט זָהָב!"]
  ],
  requestThanks: [
    ["יֵשׁ! תּוֹדָה! הַתַּיָּרִים יִשְׂמְחוּ!", "Yes! Thanks! The tourists will be happy!"],
    ["אַתָּה הָאַלּוּף שֶׁל הַשּׁוּק!", "You're the champion of the shuk!", "אַתְּ הָאַלּוּפָה שֶׁל הַשּׁוּק!"]
  ],
  waiting: [
    ["נוּ, אָחִי? {item}? הָאוֹטוֹבּוּס שֶׁל הַתַּיָּרִים מַגִּיעַ!", "So, bro? {item}? The tourist bus is coming!", "נוּ, אֲחוֹתִי? {item}? הָאוֹטוֹבּוּס שֶׁל הַתַּיָּרִים מַגִּיעַ!", "So, sis? {item}? The tourist bus is coming!"],
    ["עוֹד אֵין {item}? אוּף. טוֹב, אֲנִי מְחַכֶּה.", "Still no {item}? Ugh. Okay, I'm waiting."]
  ]
});

// Mahmoud, ka'ak cart (Jamil's cousin; trades ka'ak for falafel with Sasson every day; feeds the street cats).
mkMoreAbout("kaak", {
  loves: ["zaatar", "sachlab", "cat-food"], likes: ["food", "spice", "drink"], hates: ["mud", "beauty"],
  rivals: ["sweets"], friends: ["souvenirs", "falafel", "alley-kid", "produce"],
  wants: ["olive-oil", "cat-food", "decor-lantern"]
}, {
  giftLove: [
    ["{item}! וַאלְלָה, אֵיזֶה יֹפִי! אַתָּה יוֹדֵעַ בְּדִיּוּק מָה אֲנִי אוֹהֵב.", "{item}! Wallah, how lovely! You know exactly what I love.", "{item}! וַאלְלָה, אֵיזֶה יֹפִי! אַתְּ יוֹדַעַת בְּדִיּוּק מָה אֲנִי אוֹהֵב."],
    ["אוֹהוֹ! {item}! מָחָר הַכַּעַךְ הָרִאשׁוֹן — שֶׁלְּךָ!", "Oho! {item}! Tomorrow the first ka'ak is yours!", "אוֹהוֹ! {item}! מָחָר הַכַּעַךְ הָרִאשׁוֹן — שֶׁלָּךְ!"]
  ],
  giftLike: [
    ["תּוֹדָה, חַבִּיבִּי!", "Thanks, habibi!", "תּוֹדָה, חַבִּיבְּתִי!", "Thanks, habibti!"],
    ["{item}? יָפֶה. תּוֹדָה רַבָּה.", "{item}? Nice. Thank you very much."]
  ],
  giftMeh: [
    ["{item}? אֶה, תּוֹדָה. אֶתֵּן לְאִמָּא שֶׁלִּי.", "{item}? Eh, thanks. I'll give it to my mom."],
    ["טוֹב, תּוֹדָה. אֲבָל כַּעַךְ יוֹתֵר טָעִים.", "Okay, thanks. But ka'ak is tastier."]
  ],
  giftHate: [
    ["{item}? עַל הָעֲגָלָה שֶׁלִּי? הַכַּעַךְ יִתְלַכְלֵךְ!", "{item}? On my cart? The ka'ak will get dirty!"],
    ["לֹא, תּוֹדָה, חַבִּיבִּי. זֶה לֹא בִּשְׁבִילִי.", "No, thanks, habibi. That's not for me.", "לֹא, תּוֹדָה, חַבִּיבְּתִי. זֶה לֹא בִּשְׁבִילִי.", "No, thanks, habibti. That's not for me."]
  ],
  levelUp: [
    ["מֵהַיּוֹם, כָּל בֹּקֶר כַּעַךְ חַם בִּשְׁבִילְךָ. יָשָׁר מֵהַתַּנּוּר!", "From today, a hot ka'ak for you every morning. Straight from the oven!", "מֵהַיּוֹם, כָּל בֹּקֶר כַּעַךְ חַם בִּשְׁבִילֵךְ. יָשָׁר מֵהַתַּנּוּר!"],
    ["אַתָּה חָבֵר! אַרְאֶה לְךָ אֶת הַמַּאֲפִיָּה שֶׁל אַבָּא.", "You're a friend! I'll show you my father's bakery.", "אַתְּ חֲבֵרָה! אַרְאֶה לָךְ אֶת הַמַּאֲפִיָּה שֶׁל אַבָּא."]
  ],
  gossip: [
    ["הָרוּגָלָךְ שֶׁל שׁוּלָה טָעִים. אַל תַּגִּיד לָהּ!", "Shula's rugelach is tasty. Don't tell her!", "הָרוּגָלָךְ שֶׁל שׁוּלָה טָעִים. אַל תַּגִּידִי לָהּ!"],
    ["גַ׳מִיל נָתַן לִי חֲמִשִּׁים מַגְנֵטִים לַמְּקָרֵר!", "Jamil gave me fifty magnets for the fridge!"],
    ["סַסּוֹן וַאֲנִי מַחֲלִיפִים כַּעַךְ וּפָלָאפֶל כָּל יוֹם!", "Sasson and I swap ka'ak and falafel every day!"]
  ],
  jealous: [
    ["קָנִיתָ אֵצֶל {name}? טוֹב, אֲבָל אֶצְלִי זֶה חַם!", "You bought from {name}? Okay, but mine is hot!", "קָנִית אֵצֶל {name}? טוֹב, אֲבָל אֶצְלִי זֶה חַם!"],
    ["{name}? נוּ, חַבִּיבִּי... גַּם כַּעַךְ זֶה קִנּוּחַ, אַתָּה יוֹדֵעַ.", "{name}? Well, habibi... ka'ak is a treat too, you know.", "{name}? נוּ, חַבִּיבְּתִי... גַּם כַּעַךְ זֶה קִנּוּחַ, אַתְּ יוֹדַעַת.", "{name}? Well, habibti... ka'ak is a treat too, you know."]
  ],
  request: [
    ["חַבִּיבִּי, תּוּכַל לְהָבִיא לִי {item}? אֲנִי עִם הָעֲגָלָה.", "Habibi, could you bring me {item}? I'm with the cart.", "חַבִּיבְּתִי, תּוּכְלִי לְהָבִיא לִי {item}? אֲנִי עִם הָעֲגָלָה.", "Habibti, could you bring me {item}? I'm with the cart."],
    ["צָרִיךְ {item}. תָּבִיא, וְכָל הַשָּׁבוּעַ כַּעַךְ בְּחִנָּם!", "I need {item}. Bring it, and ka'ak is free all week!", "צָרִיךְ {item}. תָּבִיאִי, וְכָל הַשָּׁבוּעַ כַּעַךְ בְּחִנָּם!"]
  ],
  requestThanks: [
    ["תּוֹדָה! הִנֵּה, כַּעַךְ עִם זַעְתָּר. חַם!", "Thanks! Here, ka'ak with za'atar. Hot!"],
    ["אַתָּה זָהָב, חַבִּיבִּי.", "You're gold, habibi.", "אַתְּ זָהָב, חַבִּיבְּתִי.", "You're gold, habibti."]
  ],
  waiting: [
    ["נוּ? {item}? אֲנִי פֹּה כָּל הַיּוֹם!", "Well? {item}? I'm here all day!"],
    ["עוֹד אֵין {item}? בְּסֵדֶר, מָחָר.", "Still no {item}? Okay, tomorrow."]
  ]
});

// Sivan, Dead Sea treasures (she smells the mud; Ofer the chemist puts it under a microscope; they argue every day).
mkMoreAbout("deadsea", {
  loves: ["deadsea-mud", "mud-mask", "roses"], likes: ["beauty", "jewelry", "salt", "mud"], hates: ["fossil", "stone"],
  rivals: ["cosmetics", "rocks"], friends: ["lifeguard", "gate"],
  wants: ["deadsea-mud", "deadsea-salt", "sunflowers"]
}, {
  giftLove: [
    ["{item}! אוֹי, אֲנִי מֵתָה עַל זֶה! זֶה טוֹב לָעוֹר, אַתָּה יוֹדֵעַ?", "{item}! Oh, I'm crazy about it! It's good for the skin, you know?", "{item}! אוֹי, אֲנִי מֵתָה עַל זֶה! זֶה טוֹב לָעוֹר, אַתְּ יוֹדַעַת?"],
    ["אֵיזוֹ מַתָּנָה! אַתָּה מֵבִין בְּיֹפִי!", "What a gift! You understand beauty!", "אֵיזוֹ מַתָּנָה! אַתְּ מְבִינָה בְּיֹפִי!"]
  ],
  giftLike: [
    ["תּוֹדָה, מֹתֶק! יָפֶה!", "Thanks, honey! Lovely!"],
    ["{item}? מַקְסִים. תּוֹדָה.", "{item}? Charming. Thanks."]
  ],
  giftMeh: [
    ["{item}? אוֹקֵי... זֶה לֹא בְּדִיּוּק סְפָּא.", "{item}? Okay... it's not exactly a spa."],
    ["תּוֹדָה, מֹתֶק. אֶמְצָא לָזֶה מָקוֹם.", "Thanks, honey. I'll find a place for it."]
  ],
  giftHate: [
    ["{item}? זֶה בִּשְׁבִיל רוּתִי, לֹא בִּשְׁבִילִי! אֲנִי מוֹכֶרֶת יֹפִי.", "{item}? That's for Ruti, not me! I sell beauty."],
    ["אוֹי, זֶה מְאֻבָּק! הַבֹּץ שֶׁלִּי נָקִי יוֹתֵר מִזֶּה.", "Oy, that's dusty! My mud is cleaner than that."]
  ],
  levelUp: [
    ["אַתָּה חָבֵר עַכְשָׁו — מַסֵּכַת הַבֹּץ הָרִאשׁוֹנָה עָלַי!", "You're a friend now — your first mud mask is on me!", "אַתְּ חֲבֵרָה עַכְשָׁו — מַסֵּכַת הַבֹּץ הָרִאשׁוֹנָה עָלַי!"],
    ["סוֹד: בְּיָם הַמֶּלַח כֻּלָּם צָפִים!", "A secret: in the Dead Sea everyone floats!"]
  ],
  gossip: [
    ["עוֹפֶר בּוֹדֵק בֹּץ בְּמִיקְרוֹסְקוֹפּ. אֲנִי פָּשׁוּט מְרִיחָה!", "Ofer checks mud with a microscope. I just smell it!"],
    ["רוּתִי אוֹמֶרֶת שֶׁהַבֹּץ שֶׁלִּי הוּא סְתָם אֲדָמָה. סְתָם?!", "Ruti says my mud is just dirt. Just?!"],
    ["דּוּדוּ צוֹעֵק: לֹא לָשִׂים רֹאשׁ בַּמַּיִם!", "Dudu shouts: don't put your head in the water!"]
  ],
  jealous: [
    ["קָנִיתָ אֵצֶל {name}? מֹתֶק... אֶצְלִי הַכֹּל טִבְעִי!", "You bought from {name}? Honey... everything here is natural!", "קָנִית אֵצֶל {name}? מֹתֶק... אֶצְלִי הַכֹּל טִבְעִי!"],
    ["{name}? טוֹב. בַּפַּעַם הַבָּאָה תָּבוֹא קֹדֶם אֵלַי.", "{name}? Fine. Next time come to me first.", "{name}? טוֹב. בַּפַּעַם הַבָּאָה תָּבוֹאִי קֹדֶם אֵלַי."]
  ],
  request: [
    ["מֹתֶק, אַתָּה יָכוֹל לְהָבִיא לִי {item}? הַמַּדָּף רֵיק!", "Honey, could you bring me {item}? The shelf is empty!", "מֹתֶק, אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? הַמַּדָּף רֵיק!"],
    ["אִם תֵּלֵךְ לַחוֹף, תָּבִיא לִי {item}?", "If you go to the beach, will you bring me {item}?", "אִם תֵּלְכִי לַחוֹף, תָּבִיאִי לִי {item}?"]
  ],
  requestThanks: [
    ["תּוֹדָה, מֹתֶק! אַתָּה מֻשְׁלָם.", "Thanks, honey! You're perfect.", "תּוֹדָה, מֹתֶק! אַתְּ מֻשְׁלֶמֶת."],
    ["יֵשׁ! עַכְשָׁו יֵשׁ לִי מָה לִמְכֹּר!", "Yes! Now I have something to sell!"]
  ],
  waiting: [
    ["מֹתֶק? {item}? הַתַּיָּרִים מְחַכִּים.", "Honey? {item}? The tourists are waiting."],
    ["עוֹד אֵין {item}? אוֹי. טוֹב, אֲנִי מְחַכָּה.", "Still no {item}? Oy. Okay, I'm waiting."]
  ]
});

// Kobi, the kiosk (a Maccabi fan, which makes Hapoel-fan Sasson his rival; Bracha at the Dead Sea gate is his cousin).
mkMoreAbout("kiosk", {
  loves: ["artik", "matkot", "watermelon"], likes: ["drink", "beach", "sweet"], hates: ["sachlab", "wood"],
  rivals: ["falafel"], friends: ["gate", "flea", "matkot", "fisher"],
  wants: ["watermelon", "lemon", "decor-chimes"]
}, {
  giftLove: [
    ["{item}! יֵשׁ! כְּמוֹ גּוֹל שֶׁל מַכַּבִּי בַּדַּקָּה הָאַחֲרוֹנָה!", "{item}! Yes! Like a Maccabi goal in the last minute!"],
    ["וַאלְלָה, {item}? אַתָּה מֶלֶךְ!", "Wallah, {item}? You're a king!", "וַאלְלָה, {item}? אַתְּ מַלְכָּה!", "Wallah, {item}? You're a queen!"]
  ],
  giftLike: [
    ["תּוֹדָה, אָחִי!", "Thanks, bro!", "תּוֹדָה, אֲחוֹתִי!", "Thanks, sis!"],
    ["{item}? סַבָּבָה. תּוֹדָה!", "{item}? Cool. Thanks!"]
  ],
  giftMeh: [
    ["{item}? אֶה... אֶפְשָׁר לִשְׁתּוֹת אֶת זֶה? לֹא? טוֹב, תּוֹדָה.", "{item}? Eh... can I drink it? No? Okay, thanks."],
    ["תּוֹדָה. אָשִׂים מֵאֲחוֹרֵי הַדֶּלְפֵּק.", "Thanks. I'll put it behind the counter."]
  ],
  giftHate: [
    ["{item}?! אֵין לִי מָקוֹם בַּקִּיּוֹסְק אֲפִילוּ לְמַסְטִיק!", "{item}?! I don't even have room for a piece of gum in the kiosk!"],
    ["אוּף, לֹא. זֶה כְּמוֹ מִשְׂחָק שֶׁל הַפּוֹעֵל — לֹא בִּשְׁבִילִי!", "Ugh, no. That's like a Hapoel game — not for me!"]
  ],
  levelUp: [
    ["אַתָּה חָבֵר שֶׁל הַקִּיּוֹסְק! קַח אַרְטִיק, עָלַי.", "You're a friend of the kiosk! Have an ice pop, on me.", "אַתְּ חֲבֵרָה שֶׁל הַקִּיּוֹסְק! קְחִי אַרְטִיק, עָלַי."],
    ["מֵעַכְשָׁו אַתָּה רוֹאֶה אִתִּי אֶת הַמִּשְׂחָקִים בַּטֶּלֶוִיזְיָה הַקְּטַנָּה!", "From now on you watch the games with me on the little TV!", "מֵעַכְשָׁו אַתְּ רוֹאָה אִתִּי אֶת הַמִּשְׂחָקִים בַּטֶּלֶוִיזְיָה הַקְּטַנָּה!"]
  ],
  gossip: [
    ["סַסּוֹן אוֹהֵד הַפּוֹעֵל. הַפּוֹעֵל! אֲנִי מַכַּבִּי!", "Sasson is a Hapoel fan. Hapoel! I'm Maccabi!"],
    ["בְּרָכָה הִיא בַּת הַדּוֹד שֶׁלִּי. הִיא חֲכָמָה!", "Bracha is my cousin. She's smart!"],
    ["צִילָה קוֹנָה סוֹדָה וּמְסַפֶּרֶת לִי חֲדָשׁוֹת.", "Tzila buys a soda and tells me the news."]
  ],
  jealous: [
    ["קָנִיתָ אֵצֶל {name}? מָה, אֶצְלִי אֵין שְׁתִיָּה קָרָה?", "You bought from {name}? What, don't I have cold drinks?", "קָנִית אֵצֶל {name}? מָה, אֶצְלִי אֵין שְׁתִיָּה קָרָה?"],
    ["{name}?! זֶה כְּמוֹ לְהַחְלִיף קְבוּצָה, אָחִי!", "{name}?! That's like switching teams, bro!", "{name}?! זֶה כְּמוֹ לְהַחְלִיף קְבוּצָה, אֲחוֹתִי!", "{name}?! That's like switching teams, sis!"]
  ],
  request: [
    ["אָחִי, תָּבִיא לִי {item}? הַמְּקָרֵר רֵיק.", "Bro, bring me {item}? The fridge is empty.", "אֲחוֹתִי, תָּבִיאִי לִי {item}? הַמְּקָרֵר רֵיק.", "Sis, bring me {item}? The fridge is empty."],
    ["תּוּכַל לְהָבִיא לִי {item}? יֵשׁ עַכְשָׁו מִשְׂחָק!", "Could you bring me {item}? There's a game on!", "תּוּכְלִי לְהָבִיא לִי {item}? יֵשׁ עַכְשָׁו מִשְׂחָק!"]
  ],
  requestThanks: [
    ["גּוֹל! תּוֹדָה!", "Goal! Thanks!"],
    ["אַתָּה אַלּוּף! קַח שְׁתִיָּה, עָלַי.", "You're a champ! Have a drink, on me.", "אַתְּ אַלּוּפָה! קְחִי שְׁתִיָּה, עָלַי."]
  ],
  waiting: [
    ["נוּ? {item}? הַמַּחֲצִית כִּמְעַט נִגְמֶרֶת!", "Well? {item}? It's almost half-time!"],
    ["עוֹד אֵין {item}? סַבָּבָה, אֲנִי פֹּה.", "Still no {item}? Fine, I'm here."]
  ]
});

// Tzila, the flea market (and her little white dog Marshmallow; Shimi from the secondhand shop "stole" her customer).
mkMoreAbout("flea", {
  pet: { kind: "dog", c1: "#ffffff", c2: "#f1d9cc", pat: "solid", name: ["מַרְשְׁמֶלוֹ", "Marshmallow"] },
  loves: ["record", "message-bottle", "old-key"], likes: ["antique", "beach", "clothing", "music", "decor"], hates: ["mud", "tool"],
  rivals: ["antiques", "secondhand"], friends: ["kiosk", "fisher"],
  wants: ["record", "message-bottle", "decor-garland"]
}, {
  giftLove: [
    ["{item}! אוֹי, זֶה אוֹצָר! אַתָּה יוֹדֵעַ כַּמָּה זֶה שָׁוֶה? אֲנִי לֹא מוֹכֶרֶת! אַף פַּעַם!", "{item}! Oh, it's a treasure! You know what it's worth? I'm not selling! Never!", "{item}! אוֹי, זֶה אוֹצָר! אַתְּ יוֹדַעַת כַּמָּה זֶה שָׁוֶה? אֲנִי לֹא מוֹכֶרֶת! אַף פַּעַם!"],
    ["מַרְשְׁמֶלוֹ, תִּרְאִי! תִּרְאִי מָה קִבַּלְנוּ! {item}!", "Marshmallow, look! Look what we got! {item}!"]
  ],
  giftLike: [
    ["תּוֹדָה, מָתוֹק!", "Thanks, sweetie!", "תּוֹדָה, מְתוּקָה!"],
    ["{item}? יָפֶה. זֶה יִהְיֶה עַתִּיק בְּעוֹד חֲמִשִּׁים שָׁנָה.", "{item}? Nice. It'll be an antique in fifty years."]
  ],
  giftMeh: [
    ["{item}? טוֹב... אָשִׂים בַּקֻּפְסָה שֶׁל 'הַכֹּל בְּשֶׁקֶל'.", "{item}? Okay... I'll put it in the 'everything a shekel' box."],
    ["תּוֹדָה, מָתוֹק. מַרְשְׁמֶלוֹ, תְּרַחְרְחִי.", "Thanks, sweetie. Marshmallow, sniff it.", "תּוֹדָה, מְתוּקָה. מַרְשְׁמֶלוֹ, תְּרַחְרְחִי."]
  ],
  giftHate: [
    ["{item}?! מַרְשְׁמֶלוֹ נוֹבַחַת. כְּשֶׁמַּרְשְׁמֶלוֹ נוֹבַחַת — זֶה לֹא טוֹב.", "{item}?! Marshmallow is barking. When Marshmallow barks — that's not good."],
    ["לֹא, לֹא. זֶה מְלַכְלֵךְ לִי אֶת הַשָּׁטִיחַ.", "No, no. That gets my rug dirty."]
  ],
  levelUp: [
    ["אַתָּה חָבֵר! מַרְשְׁמֶלוֹ רוֹצָה שֶׁתְּלַטֵּף אוֹתָהּ!", "You're a friend! Marshmallow wants you to pet her!", "אַתְּ חֲבֵרָה! מַרְשְׁמֶלוֹ רוֹצָה שֶׁתְּלַטְּפִי אוֹתָהּ!"],
    ["הַדְּבָרִים הַטּוֹבִים נִמְצָאִים מִתַּחַת לַשֻּׁלְחָן. רַק לַחֲבֵרִים!", "The good stuff is under the table. Only for friends!"]
  ],
  gossip: [
    ["שִׁימִי גָּנַב לִי לָקוֹחַ! אֵיזוֹ חֻצְפָּה!", "Shimi stole a customer from me! What chutzpah!"],
    ["אֲנִי בַּת שִׁבְעִים. גַּם אֲנִי עַתִּיקָה!", "I'm seventy. I'm antique too!"],
    ["אַבּוּ גְ׳וֹרְג׳ מָצָא בַּיָּם מִכְתַּב אַהֲבָה!", "Abu George found a love letter in the sea!"]
  ],
  jealous: [
    ["קָנִיתָ אֵצֶל {name}? הָאָבָק שֶׁלִּי יוֹתֵר טוֹב!", "You bought from {name}? My dust is better!", "קָנִית אֵצֶל {name}? הָאָבָק שֶׁלִּי יוֹתֵר טוֹב!"],
    ["{name}? מַרְשְׁמֶלוֹ, שָׁמַעְתְּ? {name}!", "{name}? Marshmallow, did you hear? {name}!"]
  ],
  request: [
    ["מָתוֹק, אִם תִּמְצָא {item}, תָּבִיא לְצִילָה?", "Sweetie, if you find {item}, will you bring it to Tzila?", "מְתוּקָה, אִם תִּמְצְאִי {item}, תָּבִיאִי לְצִילָה?"],
    ["יֵשׁ לִי לָקוֹחַ שֶׁמְּחַפֵּשׂ {item}. אַתָּה יָכוֹל לַעֲזֹר לִי?", "I have a customer looking for {item}. Can you help me?", "יֵשׁ לִי לָקוֹחַ שֶׁמְּחַפֵּשׂ {item}. אַתְּ יְכוֹלָה לַעֲזֹר לִי?"]
  ],
  requestThanks: [
    ["אוֹצָר! אַתָּה אוֹצָר!", "Treasure! You're a treasure!", "אוֹצָר! אַתְּ אוֹצָר!"],
    ["תּוֹדָה, מָתוֹק. מַרְשְׁמֶלוֹ, תַּגִּידִי תּוֹדָה!", "Thanks, sweetie. Marshmallow, say thank you!", "תּוֹדָה, מְתוּקָה. מַרְשְׁמֶלוֹ, תַּגִּידִי תּוֹדָה!"]
  ],
  waiting: [
    ["{item}? עוֹד לֹא? הַלָּקוֹחַ שׁוֹאֵל.", "{item}? Not yet? The customer is asking."],
    ["אֲנִי לֹא מְמַהֶרֶת, מָתוֹק. אֲבָל... {item}?", "I'm not in a hurry, sweetie. But... {item}?", "אֲנִי לֹא מְמַהֶרֶת, מְתוּקָה. אֲבָל... {item}?"]
  ]
});

// ───────────── the street people who were already there ─────────────
// (Street people don't sell, so they have no "jealous" lines.)

// Eli the darbuka player (drums under Aviva the tailor's window; she says he ruins her arias).
mkMoreAbout("busker", {
  loves: ["record", "falafel", "fixture-barrel"], likes: ["music", "food", "drink"], hates: ["pickles", "beauty"],
  rivals: ["tailor"], friends: ["produce", "falafel"],
  wants: ["record", "falafel", "fixture-barrel"]
}, {
  giftLove: [
    ["{item}! וָואו! אֲנִי כּוֹתֵב עָלֶיךָ שִׁיר!", "{item}! Wow! I'm writing a song about you!", "{item}! וָואו! אֲנִי כּוֹתֵב עָלַיִךְ שִׁיר!"],
    ["דּוּם־טַק! {item}! זֶה הַקֶּצֶב שֶׁל הַלֵּב שֶׁלִּי!", "Doom-tak! {item}! That's the beat of my heart!"]
  ],
  giftLike: [
    ["תּוֹדָה, אָחִי! מַגִּיעַ לְךָ שִׁיר בְּחִנָּם.", "Thanks, bro! You get a free song.", "תּוֹדָה, אֲחוֹתִי! מַגִּיעַ לָךְ שִׁיר בְּחִנָּם.", "Thanks, sis! You get a free song."],
    ["{item}? יָפֶה! תּוֹדָה!", "{item}? Nice! Thanks!"]
  ],
  giftMeh: [
    ["{item}? אֶפְשָׁר לְתוֹפֵף עַל זֶה? ...לֹא. טוֹב, תּוֹדָה.", "{item}? Can I drum on it? ...No. Okay, thanks."],
    ["תּוֹדָה. אָשִׂים בַּכּוֹבַע, עִם הַמַּטְבְּעוֹת.", "Thanks. I'll put it in the hat, with the coins."]
  ],
  giftHate: [
    ["{item}? אוּף. זֶה הוֹרֵס לִי אֶת הַקֶּצֶב.", "{item}? Ugh. That ruins my rhythm."],
    ["לֹא, תּוֹדָה. מוּזִיקָאִי צָרִיךְ יָדַיִם נְקִיּוֹת.", "No, thanks. A musician needs clean hands."]
  ],
  levelUp: [
    ["אַתָּה בַּלַּהֲקָה עַכְשָׁו! בּוֹא, תְּתוֹפֵף אִתִּי.", "You're in the band now! Come, drum with me.", "אַתְּ בַּלַּהֲקָה עַכְשָׁו! בּוֹאִי, תְּתוֹפְפִי אִתִּי."],
    ["הַשִּׁיר הַבָּא — בִּשְׁבִילְךָ!", "The next song is for you!", "הַשִּׁיר הַבָּא — בִּשְׁבִילֵךְ!"]
  ],
  gossip: [
    ["אֲבִיבָה שָׁרָה בַּחַלּוֹן, וַאֲנִי מְתוֹפֵף לְמַטָּה!", "Aviva sings at the window, and I drum below!"],
    ["מוֹשִׁיקוֹ צוֹעֵק 'אֲבַטִּיחַ!' בַּקֶּצֶב שֶׁלִּי. אֲנַחְנוּ לַהֲקָה!", "Moshiko shouts 'watermelon!' to my beat. We're a band!"]
  ],
  request: [
    ["אָחִי, תּוּכַל לְהָבִיא לִי {item}? אֲנִי מְנַגֵּן!", "Bro, could you bring me {item}? I'm playing!", "אֲחוֹתִי, תּוּכְלִי לְהָבִיא לִי {item}? אֲנִי מְנַגֵּן!", "Sis, could you bring me {item}? I'm playing!"],
    ["אִם תָּבִיא לִי {item}, אַקְדִּישׁ לְךָ שִׁיר.", "If you bring me {item}, I'll dedicate a song to you.", "אִם תָּבִיאִי לִי {item}, אַקְדִּישׁ לָךְ שִׁיר."]
  ],
  requestThanks: [
    ["תּוֹדָה! דּוּם־טַק־טַק! זֶה שִׁיר הַתּוֹדָה.", "Thanks! Doom-tak-tak! That's the thank-you song."],
    ["אַתָּה כּוֹכָב רוֹק!", "You're a rock star!", "אַתְּ כּוֹכֶבֶת רוֹק!"]
  ],
  waiting: [
    ["{item}? עוֹד לֹא? אֲנִי מְנַגֵּן בֵּינְתַיִם.", "{item}? Not yet? I'll play in the meantime."],
    ["אֲנִי עוֹד מְחַכֶּה. דּוּם... {item}... טַק.", "I'm still waiting. Doom... {item}... tak."]
  ]
});

// Pnina with the shopping trolley (cooks for twenty every Shabbat; knows all the gossip).
mkMoreAbout("shopper", {
  loves: ["olive-oil", "roses", "sufganiya"], likes: ["produce", "food", "flower", "sweet"], hates: ["toy", "music"],
  friends: ["produce", "catlady", "grandpa"],
  wants: ["olive-oil", "lemon", "tomato"]
}, {
  giftLove: [
    ["{item}! אוֹי, אֵיזֶה יֶלֶד טוֹב! אִמָּא שֶׁלְּךָ בֶּטַח גֵּאָה.", "{item}! Oh, what a good boy! Your mother must be proud.", "{item}! אוֹי, אֵיזוֹ יַלְדָּה טוֹבָה! אִמָּא שֶׁלָּךְ בֶּטַח גֵּאָה.", "{item}! Oh, what a good girl! Your mother must be proud."],
    ["בִּשְׁבִילִי? {item}? אַתָּה מֻזְמָן אֵלַי לְשַׁבָּת!", "For me? {item}? You're invited to my place for Shabbat!", "בִּשְׁבִילִי? {item}? אַתְּ מֻזְמֶנֶת אֵלַי לְשַׁבָּת!"]
  ],
  giftLike: [
    ["תּוֹדָה, חָמוּד. בָּרוּךְ הַשֵּׁם.", "Thanks, dear. Thank God.", "תּוֹדָה, חֲמוּדָה. בָּרוּךְ הַשֵּׁם."],
    ["{item}? יָפֶה. אֲנִי שָׂמָה בָּעֲגָלָה.", "{item}? Nice. I'm putting it in the trolley."]
  ],
  giftMeh: [
    ["{item}? מָה אֶעֱשֶׂה עִם זֶה, חָמוּד? טוֹב, תּוֹדָה.", "{item}? What will I do with this, dear? Okay, thanks.", "{item}? מָה אֶעֱשֶׂה עִם זֶה, חֲמוּדָה? טוֹב, תּוֹדָה."],
    ["תּוֹדָה. אֶתֵּן לַנְּכָדִים.", "Thanks. I'll give it to the grandkids."]
  ],
  giftHate: [
    ["{item}? רַעַשׁ וּבָלָגָן! לֹא, לֹא.", "{item}? Noise and mess! No, no."],
    ["לֹא, תּוֹדָה. יֵשׁ לִי כְּבָר שְׁלוֹשָׁה כָּאֵלֶּה בַּמְּגֵרָה.", "No, thanks. I already have three of those in a drawer."]
  ],
  levelUp: [
    ["אַתָּה כְּמוֹ נֶכֶד בִּשְׁבִילִי עַכְשָׁו. תָּבוֹא לְשַׁבָּת!", "You're like a grandson to me now. Come for Shabbat!", "אַתְּ כְּמוֹ נֶכְדָּה בִּשְׁבִילִי עַכְשָׁו. תָּבוֹאִי לְשַׁבָּת!", "You're like a granddaughter to me now. Come for Shabbat!"],
    ["לְךָ אֲגַלֶּה אֵיפֹה הָעַגְבָנִיּוֹת הֲכִי טוֹבוֹת בַּשּׁוּק.", "To you I'll reveal where the best tomatoes in the shuk are.", "לָךְ אֲגַלֶּה אֵיפֹה הָעַגְבָנִיּוֹת הֲכִי טוֹבוֹת בַּשּׁוּק."]
  ],
  gossip: [
    ["מוֹשִׁיקוֹ צוֹעֵק כָּל הַיּוֹם, אֲבָל הָעַגְבָנִיּוֹת שֶׁלּוֹ — זָהָב.", "Moshiko shouts all day, but his tomatoes — gold."],
    ["חַנָּה מַאֲכִילָה אַרְבָּעִים חֲתוּלִים! וַאֲנִי רַק עֶשְׂרִים אוֹרְחִים.", "Chana feeds forty cats! And I only feed twenty guests."],
    ["שׁוּלָה וְעוּזִי... כֻּלָּם רוֹאִים. רַק הֵם לֹא רוֹאִים!", "Shula and Uzi... everyone sees it. Only they don't!"]
  ],
  request: [
    ["חָמוּד, אַתָּה יָכוֹל לְהָבִיא לִי {item}? הַגַּב שֶׁלִּי...", "Dear, could you bring me {item}? My back...", "חֲמוּדָה, אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? הַגַּב שֶׁלִּי..."],
    ["שָׁכַחְתִּי לִקְנוֹת {item}! אַתָּה תָּבִיא לִי?", "I forgot to buy {item}! Will you bring it?", "שָׁכַחְתִּי לִקְנוֹת {item}! אַתְּ תָּבִיאִי לִי?"]
  ],
  requestThanks: [
    ["תּוֹדָה, חָמוּד! קַח סֻכָּרִיָּה.", "Thanks, dear! Have a candy.", "תּוֹדָה, חֲמוּדָה! קְחִי סֻכָּרִיָּה."],
    ["אֵיזֶה יֶלֶד טוֹב. בָּרוּךְ הַשֵּׁם.", "What a good boy. Thank God.", "אֵיזוֹ יַלְדָּה טוֹבָה. בָּרוּךְ הַשֵּׁם.", "What a good girl. Thank God."]
  ],
  waiting: [
    ["{item}, חָמוּד? הַסִּיר כְּבָר עַל הָאֵשׁ!", "{item}, dear? The pot's already on the fire!", "{item}, חֲמוּדָה? הַסִּיר כְּבָר עַל הָאֵשׁ!"],
    ["אֲנִי עוֹד מְחַכָּה. וְשַׁבָּת לֹא מְחַכָּה!", "I'm still waiting. And Shabbat doesn't wait!"]
  ]
});

// Nurit the tour guide.
mkMoreAbout("guide", {
  loves: ["roman-coin", "water", "eilat-pendant"], likes: ["antique", "book", "drink"], hates: ["magnet"],
  friends: ["antiques", "hiker"],
  wants: ["roman-coin", "water", "oil-lamp"]
}, {
  giftLove: [
    ["{item}! אוֹי, אֵיזוֹ מַתָּנָה! אַרְאֶה אֶת זֶה לַקְּבוּצָה שֶׁלִּי!", "{item}! Oh, what a gift! I'll show it to my group!"],
    ["תּוֹדָה רַבָּה! אַתָּה הַתַּיָּר הֲכִי טוֹב שֶׁהָיָה לִי.", "Thank you so much! You're the best tourist I've ever had.", "תּוֹדָה רַבָּה! אַתְּ הַתַּיֶּרֶת הֲכִי טוֹבָה שֶׁהָיְתָה לִי."]
  ],
  giftLike: [
    ["תּוֹדָה! נֶחְמָד מְאוֹד.", "Thanks! Very nice."],
    ["{item}? יָפֶה. אֲנִי שָׂמָה בַּתִּיק.", "{item}? Nice. I'm putting it in my bag."]
  ],
  giftMeh: [
    ["{item}? אֶה... תּוֹדָה. יֵשׁ לָזֶה הִיסְטוֹרְיָה?", "{item}? Eh... thanks. Does it have any history?"],
    ["תּוֹדָה. אֶמְצָא לָזֶה מָקוֹם.", "Thanks. I'll find a place for it."]
  ],
  giftHate: [
    ["{item}? זֶה בְּדִיּוּק מָה שֶׁאֲנִי אוֹמֶרֶת לַתַּיָּרִים לֹא לִקְנוֹת!", "{item}? That's exactly what I tell tourists not to buy!"],
    ["לֹא, תּוֹדָה. אֲנִי אוֹהֶבֶת דְּבָרִים עִם סִפּוּר.", "No, thanks. I like things with a story."]
  ],
  levelUp: [
    ["אַתָּה חָבֵר עַכְשָׁו — סִיּוּר בְּחִנָּם בָּעִיר הָעַתִּיקָה!", "You're a friend now — a free tour of the Old City!", "אַתְּ חֲבֵרָה עַכְשָׁו — סִיּוּר בְּחִנָּם בָּעִיר הָעַתִּיקָה!"],
    ["בּוֹא, אַרְאֶה לְךָ גַּג עִם נוֹף יָפֶה!", "Come, I'll show you a roof with a beautiful view!", "בּוֹאִי, אַרְאֶה לָךְ גַּג עִם נוֹף יָפֶה!"]
  ],
  gossip: [
    ["אַבּוּ סָלִים יוֹדֵעַ יוֹתֵר הִיסְטוֹרְיָה מִמֶּנִּי. שֶׁקֶט!", "Abu Salim knows more history than me. Shh!"],
    ["אַבְשָׁלוֹם הָלַךְ אֶת כָּל שְׁבִיל יִשְׂרָאֵל. פַּעֲמַיִם!", "Avshalom walked the whole Israel Trail. Twice!"]
  ],
  request: [
    ["אַתָּה יָכוֹל לְהָבִיא לִי {item}? אֲנִי רוֹצָה לְהַרְאוֹת לַקְּבוּצָה.", "Could you bring me {item}? I want to show my group.", "אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? אֲנִי רוֹצָה לְהַרְאוֹת לַקְּבוּצָה."],
    ["אִם תִּמְצָא {item}, תָּבִיא לִי? זֶה יַעֲזֹר לִי בַּסִּיּוּר.", "If you find {item}, bring it to me? It'll help with my tour.", "אִם תִּמְצְאִי {item}, תָּבִיאִי לִי? זֶה יַעֲזֹר לִי בַּסִּיּוּר."]
  ],
  requestThanks: [
    ["מְצֻיָּן! הַקְּבוּצָה תִּתְלַהֵב!", "Excellent! The group will love it!"],
    ["תּוֹדָה! אַתָּה מַדְרִיךְ אֲמִתִּי!", "Thanks! You're a real guide!", "תּוֹדָה! אַתְּ מַדְרִיכָה אֲמִתִּית!"]
  ],
  waiting: [
    ["{item}? הַסִּיּוּר מַתְחִיל בְּעוֹד שָׁעָה!", "{item}? The tour starts in an hour!"],
    ["עוֹד אֵין {item}? טוֹב, בֵּינְתַיִם אֲסַפֵּר עַל הַחוֹמָה.", "Still no {item}? Okay, meanwhile I'll talk about the city wall."]
  ]
});

// Samir, the alley kid.
mkMoreAbout("alley-kid", {
  loves: ["matkot", "marble", "bamba"], likes: ["toy", "sweet", "coin"], hates: ["beauty", "cloth"],
  friends: ["kaak", "souvenirs"],
  wants: ["marble", "bamba", "bottle-cap"]
}, {
  giftLove: [
    ["{item}?! יֵשׁ! אַתָּה הֲכִי מַגְנִיב!", "{item}?! Yes! You're the coolest!", "{item}?! יֵשׁ! אַתְּ הֲכִי מַגְנִיבָה!"],
    ["וָואו! {item}! אֲנִי מַרְאֶה לְכָל הַחֲבֵרִים!", "Wow! {item}! I'm showing all my friends!"]
  ],
  giftLike: [
    ["תּוֹדָה! סַבָּבָה.", "Thanks! Cool."],
    ["{item}? נֶחְמָד. תּוֹדָה!", "{item}? Nice. Thanks!"]
  ],
  giftMeh: [
    ["{item}? אֶה... זֶה בִּשְׁבִיל מְבֻגָּרִים.", "{item}? Eh... that's for grown-ups."],
    ["טוֹב, תּוֹדָה. אֶתֵּן לְאִמָּא.", "Okay, thanks. I'll give it to Mom."]
  ],
  giftHate: [
    ["{item}? אִיכְס! לֹא, תּוֹדָה!", "{item}? Yuck! No, thanks!"],
    ["מָה אֶעֱשֶׂה עִם זֶה? אִי אֶפְשָׁר לְשַׂחֵק בָּזֶה!", "What would I do with this? You can't play with it!"]
  ],
  levelUp: [
    ["אַתָּה חָבֵר! אַרְאֶה לְךָ דֶּרֶךְ סוֹדִית!", "You're a friend! I'll show you a secret way!", "אַתְּ חֲבֵרָה! אַרְאֶה לָךְ דֶּרֶךְ סוֹדִית!"],
    ["רוֹצֶה לְשַׂחֵק אִתִּי בְּגֻלּוֹת? רַק חֲבֵרִים מְשַׂחֲקִים!", "Want to play marbles with me? Only friends get to play!", "רוֹצָה לְשַׂחֵק אִתִּי בְּגֻלּוֹת? רַק חֲבֵרִים מְשַׂחֲקִים!"]
  ],
  gossip: [
    ["אֲנִי דּוֹחֵף אֶת הָעֲגָלָה, וּמַחְמוּד נוֹתֵן כַּעַךְ!", "I push the cart, and Mahmoud gives me ka'ak!"],
    ["גַ׳מִיל נָתַן לִי מַגְנֵט שֶׁל גָּמָל!", "Jamil gave me a camel magnet!"]
  ],
  request: [
    ["יֵשׁ לְךָ {item}? אֲנִי מְחַפֵּשׂ כְּבָר שָׁבוּעַ!", "Do you have {item}? I've been looking for a week!", "יֵשׁ לָךְ {item}? אֲנִי מְחַפֵּשׂ כְּבָר שָׁבוּעַ!"],
    ["תָּבִיא לִי {item}? בְּבַקָּשָׁה, בְּבַקָּשָׁה, בְּבַקָּשָׁה!", "Bring me {item}? Please, please, please!", "תָּבִיאִי לִי {item}? בְּבַקָּשָׁה, בְּבַקָּשָׁה, בְּבַקָּשָׁה!"]
  ],
  requestThanks: [
    ["יֵשׁ! אַתָּה הֲכִי טוֹב בָּעוֹלָם!", "Yes! You're the best in the world!", "יֵשׁ! אַתְּ הֲכִי טוֹבָה בָּעוֹלָם!"],
    ["תּוֹדָה! עַכְשָׁו אֲנִי הַמֶּלֶךְ שֶׁל הַסִּמְטָה!", "Thanks! Now I'm the king of the alley!"]
  ],
  waiting: [
    ["נוּ? {item}? נוּ? נוּ?", "So? {item}? So? So?"],
    ["עוֹד לֹא הֵבֵאתָ {item}? אוּף!", "You still haven't brought {item}? Ugh!", "עוֹד לֹא הֵבֵאת {item}? אוּף!"]
  ]
});

// Itzik the nature ranger ("no picking wildflowers!").
mkMoreAbout("ranger", {
  loves: ["water", "hyrax-greens", "dates"], likes: ["drink", "nature", "food"], hates: ["flower", "anemones"],
  friends: ["kklranger", "lifeguard"],
  wants: ["water", "hyrax-greens", "bucket"]
}, {
  giftLove: [
    ["{item}! בְּדִיּוּק מָה שֶׁצָּרִיךְ בַּשֶּׁטַח. תּוֹדָה!", "{item}! Exactly what you need out in the field. Thanks!"],
    ["וָואו, {item}! גַּם הַשְּׁפַנִּים יַגִּידוּ לְךָ תּוֹדָה.", "Wow, {item}! The hyraxes will thank you too.", "וָואו, {item}! גַּם הַשְּׁפַנִּים יַגִּידוּ לָךְ תּוֹדָה."]
  ],
  giftLike: [
    ["תּוֹדָה, יָפֶה מְאוֹד.", "Thanks, very nice."],
    ["{item}? טוֹב. אֶקַּח אִתִּי לַסִּיּוּר.", "{item}? Good. I'll take it on patrol."]
  ],
  giftMeh: [
    ["{item}? אֶה... זֶה לֹא בְּדִיּוּק צִיּוּד שֶׁטַח.", "{item}? Eh... that's not exactly field gear."],
    ["תּוֹדָה. אֶשְׁמֹר בַּג׳יפּ.", "Thanks. I'll keep it in the jeep."]
  ],
  giftHate: [
    ["{item}?! קָטַפְתָּ פְּרָחִים?! אָסוּר לִקְטֹף פִּרְחֵי בַּר!", "{item}?! Did you pick flowers?! Picking wildflowers is forbidden!", "{item}?! קָטַפְתְּ פְּרָחִים?! אָסוּר לִקְטֹף פִּרְחֵי בַּר!"],
    ["לֹא, לֹא. מָה שֶׁבַּטֶּבַע — נִשְׁאָר בַּטֶּבַע.", "No, no. What's in nature stays in nature."]
  ],
  levelUp: [
    ["אַתָּה שׁוֹמֵר טֶבַע אֲמִתִּי! מֵעַכְשָׁו אַתָּה בָּא אִתִּי לַסִּיּוּרִים.", "You're a real nature guardian! From now on you come with me on patrols.", "אַתְּ שׁוֹמֶרֶת טֶבַע אֲמִתִּית! מֵעַכְשָׁו אַתְּ בָּאָה אִתִּי לַסִּיּוּרִים."],
    ["לְחָבֵר אֲנִי מַרְאֶה אֵיפֹה הַיְּעֵלִים שׁוֹתִים בַּבֹּקֶר.", "To a friend I show where the ibex drink in the morning.", "לַחֲבֵרָה אֲנִי מַרְאֶה אֵיפֹה הַיְּעֵלִים שׁוֹתִים בַּבֹּקֶר."]
  ],
  gossip: [
    ["יָעֵל שָׁתְלָה יוֹתֵר עֵצִים מִמֶּנִּי. הַרְבֵּה יוֹתֵר!", "Yael planted more trees than me. Lots more!"],
    ["דּוּדוּ וַאֲנִי שׁוֹתִים קָפֶה כָּל בֹּקֶר.", "Dudu and I have coffee every morning."]
  ],
  request: [
    ["אַתָּה יָכוֹל לְהָבִיא לִי {item}? זֶה בִּשְׁבִיל הַחַיּוֹת.", "Could you bring me {item}? It's for the animals.", "אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? זֶה בִּשְׁבִיל הַחַיּוֹת."],
    ["צָרִיךְ {item} בַּשֶּׁטַח. תַּעֲזֹר לִי?", "I need {item} out in the field. Will you help me?", "צָרִיךְ {item} בַּשֶּׁטַח. תַּעַזְרִי לִי?"]
  ],
  requestThanks: [
    ["תּוֹדָה! הַטֶּבַע מוֹדֶה לְךָ.", "Thanks! Nature thanks you.", "תּוֹדָה! הַטֶּבַע מוֹדֶה לָךְ."],
    ["מְצֻיָּן. אַתָּה פַּקָּח לֶעָתִיד!", "Excellent. You're a future ranger!", "מְצֻיָּן. אַתְּ פַּקָּחִית לֶעָתִיד!"]
  ],
  waiting: [
    ["{item}? עוֹד לֹא? הַחַיּוֹת מְחַכּוֹת.", "{item}? Not yet? The animals are waiting."],
    ["אֲנִי בְּסִיּוּר. כְּשֶׁיִּהְיֶה לְךָ {item} — תִּקְרָא לִי.", "I'm on patrol. When you have {item} — call me.", "אֲנִי בְּסִיּוּר. כְּשֶׁיִּהְיֶה לָךְ {item} — תִּקְרְאִי לִי."]
  ]
});

// Dudu the Dead Sea lifeguard.
mkMoreAbout("lifeguard", {
  loves: ["water", "artik", "sunscreen"], likes: ["drink", "beach", "sweet"], hates: ["pickles", "deadsea-salt"],
  friends: ["gate", "deadsea", "ranger"],
  wants: ["water", "sunscreen", "artik"]
}, {
  giftLove: [
    ["{item}! אַחְלָה! בְּדִיּוּק מָה שֶׁצָּרִיךְ בַּחֹם הַזֶּה!", "{item}! Awesome! Exactly what you need in this heat!"],
    ["וַאלְלָה, {item}? אַתָּה מַצִּיל אֶת הַמַּצִּיל!", "Wallah, {item}? You're saving the lifeguard!", "וַאלְלָה, {item}? אַתְּ מַצִּילָה אֶת הַמַּצִּיל!"]
  ],
  giftLike: [
    ["תּוֹדָה, אָחִי!", "Thanks, bro!", "תּוֹדָה, אֲחוֹתִי!", "Thanks, sis!"],
    ["{item}? סַבָּבָה. תּוֹדָה.", "{item}? Cool. Thanks."]
  ],
  giftMeh: [
    ["{item}? אֶה, תּוֹדָה. אָשִׂים בַּסֻּכָּה שֶׁל הַמַּצִּילִים.", "{item}? Eh, thanks. I'll put it in the lifeguard hut."],
    ["טוֹב. תּוֹדָה. רַק אַל תִּכָּנֵס עִם זֶה לַמַּיִם.", "Okay. Thanks. Just don't go in the water with it.", "טוֹב. תּוֹדָה. רַק אַל תִּכָּנְסִי עִם זֶה לַמַּיִם."]
  ],
  giftHate: [
    ["{item}? עוֹד מֶלַח?! יֵשׁ לִי מֶלַח בָּעֵינַיִם כָּל הַיּוֹם!", "{item}? More salt?! I've got salt in my eyes all day!"],
    ["לֹא, תּוֹדָה. זֶה רַק יַעֲשֶׂה לִי צָמָא.", "No, thanks. That'll just make me thirsty."]
  ],
  levelUp: [
    ["אַתָּה חָבֵר שֶׁל הַמַּצִּיל! מֵעַכְשָׁו אַתָּה יוֹשֵׁב אִתִּי בַּצֵּל.", "You're the lifeguard's friend! From now on you sit with me in the shade.", "אַתְּ חֲבֵרָה שֶׁל הַמַּצִּיל! מֵעַכְשָׁו אַתְּ יוֹשֶׁבֶת אִתִּי בַּצֵּל."],
    ["לְחָבֵר אֲנִי מַשְׁאִיל אֶת הַמַּשְׁרוֹקִית. רַק לְשָׁנִיָּה!", "To a friend I lend my whistle. Just for a second!", "לַחֲבֵרָה אֲנִי מַשְׁאִיל אֶת הַמַּשְׁרוֹקִית. רַק לְשָׁנִיָּה!"]
  ],
  gossip: [
    ["אֵין כַּרְטִיס? בְּרָכָה אוֹמֶרֶת לֹא. אֲפִילוּ לִי!", "No ticket? Bracha says no. Even to me!"],
    ["סִיוָן וְעוֹפֶר רָבִים עַל בֹּץ כָּל יוֹם!", "Sivan and Ofer argue about mud every day!"]
  ],
  request: [
    ["אָחִי, תּוּכַל לְהָבִיא לִי {item}? אֲנִי שׁוֹמֵר פֹּה.", "Bro, could you bring me {item}? I'm on duty here.", "אֲחוֹתִי, תּוּכְלִי לְהָבִיא לִי {item}? אֲנִי שׁוֹמֵר פֹּה.", "Sis, could you bring me {item}? I'm on duty here."],
    ["חַם פֹּה! צָרִיךְ {item}. דָּחוּף!", "It's hot here! I need {item}. Urgent!"]
  ],
  requestThanks: [
    ["הִצַּלְתָּ אוֹתִי! תּוֹדָה!", "You saved me! Thanks!", "הִצַּלְתְּ אוֹתִי! תּוֹדָה!"],
    ["אַחְלָה! אַתָּה מַצִּיל אֲמִתִּי.", "Awesome! You're a real lifesaver.", "אַחְלָה! אַתְּ מַצִּילָה אֲמִתִּית."]
  ],
  waiting: [
    ["{item}? עוֹד לֹא? אֲנִי נָמֵס פֹּה!", "{item}? Not yet? I'm melting here!"],
    ["אֲנִי מְחַכֶּה, אָחִי. {item}, זוֹכֵר?", "I'm waiting, bro. {item}, remember?", "אֲנִי מְחַכֶּה, אֲחוֹתִי. {item}, זוֹכֶרֶת?", "I'm waiting, sis. {item}, remember?"]
  ]
});

// Abu George the fisherman.
mkMoreAbout("fisher", {
  loves: ["fishing-float", "lemon", "sachlab"], likes: ["beach", "food", "drink"], hates: ["mud", "decor"],
  friends: ["flea", "kiosk"],
  wants: ["fishing-float", "lemon", "bucket"]
}, {
  giftLove: [
    ["{item}! יָא חַבִּיבִּי! הַיָּם שָׁלַח אוֹתְךָ אֵלַי!", "{item}! Ya habibi! The sea sent you to me!", "{item}! יָא חַבִּיבְּתִי! הַיָּם שָׁלַח אוֹתָךְ אֵלַי!", "{item}! Ya habibti! The sea sent you to me!"],
    ["אֵיזוֹ מַתָּנָה! הַיּוֹם בֶּטַח יִהְיֶה דָּג גָּדוֹל!", "What a gift! Today there'll surely be a big fish!"]
  ],
  giftLike: [
    ["תּוֹדָה, חַבִּיבִּי.", "Thanks, habibi.", "תּוֹדָה, חַבִּיבְּתִי.", "Thanks, habibti."],
    ["{item}? יָפֶה. אָשִׂים בַּסִּירָה.", "{item}? Nice. I'll put it in the boat."]
  ],
  giftMeh: [
    ["{item}? הַדָּגִים לֹא יֹאכְלוּ אֶת זֶה. אֲבָל תּוֹדָה.", "{item}? The fish won't eat that. But thanks."],
    ["תּוֹדָה. אֶתֵּן לְצִילָה, הִיא אוֹהֶבֶת הַכֹּל.", "Thanks. I'll give it to Tzila, she loves everything."]
  ],
  giftHate: [
    ["{item}? בַּסִּירָה שֶׁלִּי? הִיא תִּטְבַּע!", "{item}? In my boat? She'll sink!"],
    ["לֹא, חַבִּיבִּי. דַּיָּג צָרִיךְ רַק חַכָּה וְסַבְלָנוּת.", "No, habibi. A fisherman needs only a rod and patience.", "לֹא, חַבִּיבְּתִי. דַּיָּג צָרִיךְ רַק חַכָּה וְסַבְלָנוּת.", "No, habibti. A fisherman needs only a rod and patience."]
  ],
  levelUp: [
    ["אַתָּה חָבֵר שֶׁל הַיָּם! מָחָר תְּקַבֵּל דָּג!", "You're a friend of the sea! Tomorrow you get a fish!", "אַתְּ חֲבֵרָה שֶׁל הַיָּם! מָחָר תְּקַבְּלִי דָּג!"],
    ["שֵׁב, חַבִּיבִּי. אֲלַמֵּד אוֹתְךָ לִקְשֹׁר קֶשֶׁר שֶׁל דַּיָּגִים.", "Sit, habibi. I'll teach you to tie a fisherman's knot.", "שְׁבִי, חַבִּיבְּתִי. אֲלַמֵּד אוֹתָךְ לִקְשֹׁר קֶשֶׁר שֶׁל דַּיָּגִים.", "Sit, habibti. I'll teach you to tie a fisherman's knot."]
  ],
  gossip: [
    ["צִילָה קוֹנָה מִמֶּנִּי כָּל בַּקְבּוּק מֵהַיָּם.", "Tzila buys every bottle I get from the sea."],
    ["קוֹבִּי שׁוֹמֵר לִי לִימוֹנָדָה קָרָה. חָבֵר טוֹב!", "Kobi saves me cold lemonade. A good friend!"]
  ],
  request: [
    ["חַבִּיבִּי, אִם תִּמְצָא {item}, תָּבִיא לִי? בִּשְׁבִיל הַסִּירָה.", "Habibi, if you find {item}, will you bring it? For the boat.", "חַבִּיבְּתִי, אִם תִּמְצְאִי {item}, תָּבִיאִי לִי? בִּשְׁבִיל הַסִּירָה.", "Habibti, if you find {item}, will you bring it? For the boat."],
    ["צָרִיךְ {item}. הַדָּגִים לֹא מְחַכִּים.", "I need {item}. The fish don't wait."]
  ],
  requestThanks: [
    ["תּוֹדָה, חַבִּיבִּי! הַיָּם יִזְכֹּר אוֹתְךָ.", "Thanks, habibi! The sea will remember you.", "תּוֹדָה, חַבִּיבְּתִי! הַיָּם יִזְכֹּר אוֹתָךְ.", "Thanks, habibti! The sea will remember you."],
    ["יֹפִי! עַכְשָׁו אֶפְשָׁר לָצֵאת לַיָּם.", "Great! Now we can go out to sea."]
  ],
  waiting: [
    ["{item}? עוֹד לֹא? בְּסֵדֶר. דַּיָּג יוֹדֵעַ לְחַכּוֹת.", "{item}? Not yet? Fine. A fisherman knows how to wait."],
    ["הַגַּלִּים בָּאִים וְהוֹלְכִים... אֲבָל {item} עוֹד לֹא.", "The waves come and go... but no {item} yet."]
  ]
});

// Shira, the matkot champion.
mkMoreAbout("matkot", {
  loves: ["matkot", "artik", "sunglasses"], likes: ["toy", "beach", "sweet"], hates: ["book", "antique"],
  friends: ["kiosk"],
  wants: ["artik", "sunglasses", "matkot"]
}, {
  giftLove: [
    ["{item}! אֵין עָלֶיךָ! אַתָּה הֲכִי!", "{item}! You're the best! The very best!", "{item}! אֵין עָלַיִךְ! אַתְּ הֲכִי!"],
    ["יֵשׁ! {item}! עַכְשָׁו אֲנִי אֲנַצֵּחַ בְּכָל מִשְׂחָק!", "Yes! {item}! Now I'll win every game!"]
  ],
  giftLike: [
    ["תּוֹדָה! סַבָּבָה.", "Thanks! Cool."],
    ["{item}? נֶחְמָד. תּוֹדָה!", "{item}? Nice. Thanks!"]
  ],
  giftMeh: [
    ["{item}? אֶה... אֶפְשָׁר לְשַׂחֵק עִם זֶה בַּחוֹף? לֹא? טוֹב.", "{item}? Eh... can I play with it on the beach? No? Okay."],
    ["תּוֹדָה... אֶתֵּן לְאַבָּא שֶׁלִּי.", "Thanks... I'll give it to my dad."]
  ],
  giftHate: [
    ["{item}? מְשַׁעֲמֵם! אֲנִי בְּחֻפְשָׁה!", "{item}? Boring! I'm on vacation!"],
    ["לֹא, תּוֹדָה. זֶה בִּשְׁבִיל מוּזֵיאוֹן, לֹא בִּשְׁבִיל חוֹף.", "No, thanks. That's for a museum, not a beach."]
  ],
  levelUp: [
    ["אַתָּה הַשֻּׁתָּף שֶׁלִּי לְמַטְקוֹת עַכְשָׁו! טִיק־טַק־טִיק!", "You're my matkot partner now! Tik-tak-tik!", "אַתְּ הַשֻּׁתָּפָה שֶׁלִּי לְמַטְקוֹת עַכְשָׁו! טִיק־טַק־טִיק!"],
    ["בּוֹא, נְשַׂחֵק עַד הַשְּׁקִיעָה!", "Come on, let's play till sunset!", "בּוֹאִי, נְשַׂחֵק עַד הַשְּׁקִיעָה!"]
  ],
  gossip: [
    ["כְּשֶׁאֲנִי מְנַצַּחַת, קוֹבִּי נוֹתֵן לִי אַרְטִיק!", "When I win, Kobi gives me an ice pop!"],
    ["הַכַּדּוּר עָף לַמַּיִם, וְהַמַּצִּיל שׁוֹרֵק!", "The ball flies into the water, and the lifeguard whistles!"]
  ],
  request: [
    ["יֵשׁ לְךָ {item}? הַשֶּׁמֶשׁ חֲזָקָה הַיּוֹם!", "Got {item}? The sun is strong today!", "יֵשׁ לָךְ {item}? הַשֶּׁמֶשׁ חֲזָקָה הַיּוֹם!"],
    ["תָּבִיא לִי {item}? אֲנִי בְּאֶמְצַע מִשְׂחָק!", "Bring me {item}? I'm in the middle of a game!", "תָּבִיאִי לִי {item}? אֲנִי בְּאֶמְצַע מִשְׂחָק!"]
  ],
  requestThanks: [
    ["יֵשׁ! תּוֹדָה! אַתָּה תּוֹתָח!", "Yes! Thanks! You're awesome!", "יֵשׁ! תּוֹדָה! אַתְּ תּוֹתָחִית!"],
    ["תּוֹדָה! עַכְשָׁו אֶפְשָׁר לְהַמְשִׁיךְ לְשַׂחֵק!", "Thanks! Now we can keep playing!"]
  ],
  waiting: [
    ["נוּ? {item}? אֲנִי מְחַכָּה!", "So? {item}? I'm waiting!"],
    ["עוֹד אֵין {item}? אוּף, הַמִּשְׂחָק תָּקוּעַ.", "Still no {item}? Ugh, the game's stuck."]
  ]
});

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
// (c) NEW STREET PEOPLE
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
MK_PEOPLE.il.street.push(

  // ───────────── streets: Chana, who feeds forty cats in Nachlaot ─────────────
  { id: "catlady", zone: "streets", name: ["חַנָּה", "Chana"],
    look: { g: "f", age: "old", skin: "s3", hair: "curly", hairColor: "white", beard: "none", hat: "sunhat", glasses: true, shirt: "#b56576", apron: null, extra: "scarf" },
    pet: { kind: "cat", c1: "#f4f1ea", c2: "#3b3b3b", pat: "calico", name: ["מִיצִי", "Mitzi"] },
    loves: ["cat-food", "pet-treats", "yarn-ball"], likes: ["petfood", "pettoy", "flower", "sweet"], hates: ["dog-food", "dog-ball"],
    friends: ["petshop", "makolet", "shopper"],
    wants: ["cat-food", "pet-treats", "yarn-ball", "collar"],
    lines: {
      chat: [
        ["אֲנִי מַאֲכִילָה אַרְבָּעִים חֲתוּלִים בְּנַחְלָאוֹת. לְכָל אֶחָד יֵשׁ שֵׁם!", "I feed forty cats in Nachlaot. Every one has a name!"],
        ["בִּירוּשָׁלַיִם יֵשׁ הֲמוֹן חֲתוּלֵי רְחוֹב!", "Jerusalem has loads of street cats!"],
        ["לֹא נוֹתְנִים לַחֲתוּלִים חָלָב! רַק מַיִם.", "Don't give cats milk! Only water."],
        ["חָתוּל עִם חֲתָךְ בָּאֹזֶן? הַוֵּטֵרִינָר טִפֵּל בּוֹ.", "A cat with a notch in its ear? The vet took care of it."],
        ["חָתוּל שָׂמֵחַ מְגַרְגֵּר. תַּקְשִׁיב!", "A happy cat purrs. Listen!", "חָתוּל שָׂמֵחַ מְגַרְגֵּר. תַּקְשִׁיבִי!"],
        ["בְּנַחְלָאוֹת יֵשׁ הַרְבֵּה שְׁכוּנוֹת קְטַנּוֹת.", "Nachlaot has lots of little neighborhoods."],
        ["חֲתוּלִים יְשֵׁנִים חֲצִי יוֹם! כְּמוֹ גַּל מֵהַפְּרָחִים.", "Cats sleep half the day! Like Gal from the flowers."]
      ],
      adopt: [
        ["הַחֲתוּלָה הַזֹּאת אוֹהֶבֶת אוֹתְךָ! תִּקַּח אוֹתָהּ הַבַּיְתָה?", "This cat likes you! Will you take her home?", "הַחֲתוּלָה הַזֹּאת אוֹהֶבֶת אוֹתָךְ! תִּקְחִי אוֹתָהּ הַבַּיְתָה?"],
        ["תִּרְאֶה, הִיא הוֹלֶכֶת אַחֲרֶיךָ! זֶה סִימָן. הִיא בָּחֲרָה בְּךָ.", "Look, she's following you! That's a sign. She chose you.", "תִּרְאִי, הִיא הוֹלֶכֶת אַחֲרַיִךְ! זֶה סִימָן. הִיא בָּחֲרָה בָּךְ."],
        ["חָתוּל צָרִיךְ בַּיִת חַם וּמִישֶׁהוּ שֶׁיֹּאהַב אוֹתוֹ. אַתָּה מוּכָן?", "A cat needs a warm home and someone to love it. Are you ready?", "חָתוּל צָרִיךְ בַּיִת חַם וּמִישֶׁהוּ שֶׁיֹּאהַב אוֹתוֹ. אַתְּ מוּכָנָה?"]
      ],
      feed: [
        ["הִיא רְעֵבָה, מִסְכֵּנָה. יֵשׁ לְךָ אֹכֶל לַחֲתוּלִים?", "She's hungry, poor thing. Do you have cat food?", "הִיא רְעֵבָה, מִסְכֵּנָה. יֵשׁ לָךְ אֹכֶל לַחֲתוּלִים?"],
        ["הִיא רְעֵבָה. קוֹנִים אֹכֶל אֵצֶל מָאיָה.", "She's hungry. You can buy food from Maya."]
      ],
      giftLove: [
        ["{item}! אוֹי, הַחֲתוּלִים שֶׁלִּי יַחְגְּגוּ הַלַּיְלָה!", "{item}! Oh, my cats will party tonight!"],
        ["אַתָּה מַלְאָךְ שֶׁל חֲתוּלִים! תּוֹדָה, תּוֹדָה!", "You're a cat angel! Thank you, thank you!", "אַתְּ מַלְאָךְ שֶׁל חֲתוּלִים! תּוֹדָה, תּוֹדָה!"]
      ],
      giftLike: [
        ["תּוֹדָה, מָתוֹק. גַּם מִיצִי אוֹמֶרֶת תּוֹדָה.", "Thanks, sweetie. Mitzi says thanks too.", "תּוֹדָה, מְתוּקָה. גַּם מִיצִי אוֹמֶרֶת תּוֹדָה."],
        ["{item}? יָפֶה. תּוֹדָה.", "{item}? Lovely. Thanks."]
      ],
      giftMeh: [
        ["{item}? אֶפְשָׁר לָתֵת אֶת זֶה לַחֲתוּלִים? לֹא? טוֹב, תּוֹדָה.", "{item}? Can I give it to the cats? No? Okay, thanks."],
        ["תּוֹדָה, מָתוֹק. לְפָחוֹת הַחֲתוּלִים יְשַׂחֲקוּ עִם הַקֻּפְסָה.", "Thanks, sweetie. At least the cats will play with the box.", "תּוֹדָה, מְתוּקָה. לְפָחוֹת הַחֲתוּלִים יְשַׂחֲקוּ עִם הַקֻּפְסָה."]
      ],
      giftHate: [
        ["{item}? זֶה בִּשְׁבִיל כְּלָבִים! הַחֲתוּלִים שֶׁלִּי יֵעָלְבוּ!", "{item}? That's for dogs! My cats will be insulted!"],
        ["לֹא, לֹא. אִם הַחֲתוּלִים יִרְאוּ אֶת זֶה, הֵם יִבְרְחוּ.", "No, no. If the cats see that, they'll run away."]
      ],
      levelUp: [
        ["אַתָּה חָבֵר שֶׁל הַחֲתוּלִים עַכְשָׁו. וְגַם שֶׁלִּי.", "You're a friend of the cats now. And mine too.", "אַתְּ חֲבֵרָה שֶׁל הַחֲתוּלִים עַכְשָׁו. וְגַם שֶׁלִּי."],
        ["בּוֹא, תַּכִּיר אֶת כָּל הַחֲתוּלִים שֶׁלִּי!", "Come, meet all my cats!", "בּוֹאִי, תַּכִּירִי אֶת כָּל הַחֲתוּלִים שֶׁלִּי!"]
      ],
      gossip: [
        ["שְׁמוּלִיק נוֹתֵן מַיִם לַחֲתוּלִים כָּל לַיְלָה.", "Shmulik gives the cats water every night."],
        ["מָאיָה מַכִּירָה כָּל חָתוּל בַּשְּׁכוּנָה!", "Maya knows every cat in the neighborhood!"],
        ["הַכֶּלֶב שֶׁל סַסּוֹן אוֹהֵב חֲתוּלִים. הֵם לֹא!", "Sasson's dog loves cats. They don't!"]
      ],
      request: [
        ["מָתוֹק, אַתָּה יָכוֹל לְהָבִיא לִי {item}? בִּשְׁבִיל הַחֲתוּלִים.", "Sweetie, could you bring me {item}? For the cats.", "מְתוּקָה, אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? בִּשְׁבִיל הַחֲתוּלִים."],
        ["נִגְמַר לִי {item}, וְאַרְבָּעִים חֲתוּלִים מְחַכִּים. תַּעֲזֹר לִי?", "I've run out of {item}, and forty cats are waiting. Will you help me?", "נִגְמַר לִי {item}, וְאַרְבָּעִים חֲתוּלִים מְחַכִּים. תַּעַזְרִי לִי?"]
      ],
      requestThanks: [
        ["תּוֹדָה, מָתוֹק! הַחֲתוּלִים אוֹמְרִים מְיָאוּ!", "Thanks, sweetie! The cats say meow!", "תּוֹדָה, מְתוּקָה! הַחֲתוּלִים אוֹמְרִים מְיָאוּ!"],
        ["אַתָּה צַדִּיק. תּוֹדָה.", "You're a saint. Thank you.", "אַתְּ צַדֶּקֶת. תּוֹדָה."]
      ],
      waiting: [
        ["{item}? הַחֲתוּלִים עוֹד מְחַכִּים...", "{item}? The cats are still waiting..."],
        ["מִיצִי שׁוֹאֶלֶת אֵיפֹה {item}. גַּם אֲנִי.", "Mitzi is asking where the {item} is. So am I."]
      ]
    } },

  // ───────────── streets: Grandpa Nissim, backgammon king of Agripas Street ─────────────
  { id: "grandpa", zone: "streets", name: ["סַבָּא נִסִּים", "Grandpa Nissim"],
    look: { g: "m", age: "old", skin: "s4", hair: "short", hairColor: "white", beard: "mustache", hat: "kippah", glasses: true, shirt: "#c9b79c", apron: null, extra: "none" },
    loves: ["sachlab", "garinim", "dates"], likes: ["drink", "food", "antique", "music", "furniture"], hates: ["sunscreen", "beauty"],
    friends: ["makolet", "falafel", "carpenter", "shopper"],
    wants: ["garinim", "sachlab", "record"],
    lines: {
      chat: [
        ["בְּטוּרְקִית, 'שֵׁשׁ־בֵּשׁ' זֶה 'שֵׁשׁ וְחָמֵשׁ'!", "In Turkish, 'shesh-besh' is 'six and five'!"],
        ["הַשְּׁכוּנָה הָרִאשׁוֹנָה מִחוּץ לַחוֹמוֹת: מִשְׁכְּנוֹת שַׁאֲנַנִּים!", "The first neighborhood outside the walls: Mishkenot Sha'ananim!"],
        ["פַּעַם לַשּׁוּק לֹא הָיָה גַּג. כֻּלָּם נִרְטְבוּ!", "Once the market had no roof. Everyone got wet!"],
        ["לִפְעָמִים יוֹרֵד שֶׁלֶג בִּירוּשָׁלַיִם. כֻּלָּם יוֹצְאִים לְשַׂחֵק!", "Sometimes it snows in Jerusalem. Everyone goes out to play!"],
        ["כָּל הַבָּתִּים בִּירוּשָׁלַיִם מְצֻפִּים בְּאֶבֶן. זֶה חֹק!", "All the houses in Jerusalem are covered in stone. It's the law!"],
        ["פַּעַם הָיוּ בִּרְחוֹב יָפוֹ סוּסִים וַעֲגָלוֹת!", "Once there were horses and carts on Jaffa Street!"],
        ["פַּעַם הָיָה בְּכָל חָצֵר בּוֹר מַיִם.", "Once every courtyard had a water cistern."]
      ],
      giftLove: [
        ["{item}! אוֹי, יַלְדִּי... זֶה מַזְכִּיר לִי אֶת הַיָּמִים הַטּוֹבִים.", "{item}! Oh, my child... this reminds me of the good old days.", "{item}! אוֹי, יַלְדָּתִי... זֶה מַזְכִּיר לִי אֶת הַיָּמִים הַטּוֹבִים."],
        ["בִּשְׁבִיל סַבָּא? {item}? בּוֹא, נְשַׂחֵק שֵׁשׁ־בֵּשׁ. אֶתֵּן לְךָ לְנַצֵּחַ... אוּלַי.", "For Grandpa? {item}? Come, let's play backgammon. I'll let you win... maybe.", "בִּשְׁבִיל סַבָּא? {item}? בּוֹאִי, נְשַׂחֵק שֵׁשׁ־בֵּשׁ. אֶתֵּן לָךְ לְנַצֵּחַ... אוּלַי."]
      ],
      giftLike: [
        ["תּוֹדָה, יַלְדִּי. כָּל הַכָּבוֹד.", "Thank you, my child. Well done.", "תּוֹדָה, יַלְדָּתִי. כָּל הַכָּבוֹד."],
        ["{item}? יָפֶה. בַּזְּמַנִּים שֶׁלִּי זֶה עָלָה גְּרוּשׁ.", "{item}? Nice. In my day that cost a penny."]
      ],
      giftMeh: [
        ["{item}? מָה זֶה? בַּזְּמַנִּים שֶׁלִּי לֹא הָיָה דָּבָר כָּזֶה.", "{item}? What's this? In my day there was no such thing."],
        ["תּוֹדָה, תּוֹדָה. אֶתֵּן לְסַבְתָּא, הִיא תֵּדַע מָה לַעֲשׂוֹת עִם זֶה.", "Thanks, thanks. I'll give it to Grandma, she'll know what to do with it."]
      ],
      giftHate: [
        ["{item}? לֹא, יַלְדִּי. בַּגִּיל שֶׁלִּי לֹא צָרִיךְ אֶת זֶה.", "{item}? No, my child. At my age you don't need that.", "{item}? לֹא, יַלְדָּתִי. בַּגִּיל שֶׁלִּי לֹא צָרִיךְ אֶת זֶה."],
        ["אוֹי, הָרֵיחַ! זֶה עוֹשֶׂה לִי עִטּוּשׁ!", "Oy, the smell! That makes me sneeze!"]
      ],
      levelUp: [
        ["אַתָּה כְּמוֹ נֶכֶד שֶׁלִּי. אֲלַמֵּד אוֹתְךָ טְרִיק!", "You're like my grandson. I'll teach you a trick!", "אַתְּ כְּמוֹ נֶכְדָּה שֶׁלִּי. אֲלַמֵּד אוֹתָךְ טְרִיק!", "You're like my granddaughter. I'll teach you a trick!"],
        ["אֲסַפֵּר לְךָ עַל הַשֶּׁלֶג שֶׁל 1950!", "I'll tell you about the snow of 1950!", "אֲסַפֵּר לָךְ עַל הַשֶּׁלֶג שֶׁל 1950!"]
      ],
      gossip: [
        ["שְׁמוּלִיק לֹא יוֹדֵעַ לְשַׂחֵק שֵׁשׁ־בֵּשׁ. חַ!", "Shmulik doesn't know how to play backgammon. Ha!"],
        ["נַחוּם אוֹמֵר שֶׁעֵץ זוֹכֵר. עֵץ זוֹכֵר?!", "Nachum says wood remembers. Wood remembers?!"],
        ["הִכַּרְתִּי אֶת סַבָּא שֶׁל סַסּוֹן. אִישׁ מַצְחִיק!", "I knew Sasson's grandfather. A funny man!"]
      ],
      request: [
        ["יַלְדִּי, תּוּכַל לְהָבִיא לְסַבָּא {item}?", "My child, could you bring Grandpa {item}?", "יַלְדָּתִי, תּוּכְלִי לְהָבִיא לְסַבָּא {item}?"],
        ["תָּבִיא לִי {item}? אֲסַפֵּר לְךָ סִפּוּר!", "Will you bring me {item}? I'll tell you a story!", "תָּבִיאִי לִי {item}? אֲסַפֵּר לָךְ סִפּוּר!"]
      ],
      requestThanks: [
        ["תּוֹדָה, יַלְדִּי. שֶׁתִּהְיֶה בָּרִיא!", "Thank you, my child. Stay healthy!", "תּוֹדָה, יַלְדָּתִי. שֶׁתִּהְיִי בְּרִיאָה!"],
        ["כָּל הַכָּבוֹד! אַתָּה זָרִיז יוֹתֵר מִמֶּנִּי בְּגִיל שְׁמוֹנִים.", "Well done! You're quicker than I am at eighty.", "כָּל הַכָּבוֹד! אַתְּ זְרִיזָה יוֹתֵר מִמֶּנִּי בְּגִיל שְׁמוֹנִים."]
      ],
      waiting: [
        ["{item}, יַלְדִּי? סַבָּא מְחַכֶּה. סַבָּא תָּמִיד מְחַכֶּה.", "{item}, my child? Grandpa is waiting. Grandpa is always waiting.", "{item}, יַלְדָּתִי? סַבָּא מְחַכֶּה. סַבָּא תָּמִיד מְחַכֶּה."],
        ["אֵין לַחַץ. יֵשׁ לִי זְמַן. {item}?", "No pressure. I have time. {item}?"]
      ]
    } },

  // ───────────── streets: Noga, a biology student at the Hebrew University ─────────────
  { id: "student", zone: "streets", name: ["נֹגַהּ", "Noga"],
    look: { g: "f", age: "adult", skin: "s2", hair: "ponytail", hairColor: "red", beard: "none", hat: "none", glasses: true, shirt: "#4a7bd0", apron: null, extra: "earrings" },
    loves: ["falafel", "trilobite", "pigeon-feather"], likes: ["book", "nature", "fossil", "drink"], hates: ["souvenir", "magnet"],
    friends: ["petshop", "hiker", "rocks"],
    wants: ["fish-fossil", "raven-feather", "hyrax-greens"],
    lines: {
      chat: [
        ["אֲנִי לוֹמֶדֶת בִּיּוֹלוֹגְיָה בָּאוּנִיבֶרְסִיטָה הָעִבְרִית.", "I study biology at the Hebrew University."],
        ["הַכְּתָבִים שֶׁל אַיְנְשְׁטַיְן נִמְצָאִים בָּאוּנִיבֶרְסִיטָה שֶׁלָּנוּ!", "Einstein's papers are at our university!"],
        ["הַדּוּכִיפַת הִיא הַצִּפּוֹר הַלְּאֻמִּית שֶׁל יִשְׂרָאֵל.", "The hoopoe is Israel's national bird."],
        ["הַשָּׁפָן הוּא קְרוֹב מִשְׁפָּחָה רָחוֹק שֶׁל הַפִּיל. בֶּאֱמֶת! תִּבְדֹּק.", "The hyrax is a distant relative of the elephant. Really! Check it.", "הַשָּׁפָן הוּא קְרוֹב מִשְׁפָּחָה רָחוֹק שֶׁל הַפִּיל. בֶּאֱמֶת! תִּבְדְּקִי."],
        ["יְרוּשָׁלַיִם גְּבוֹהָה, לָכֵן הַלֵּילוֹת פֹּה קְרִירִים.", "Jerusalem is high, so the nights here are cool."],
        ["עוֹרֵב יָכוֹל לִזְכֹּר פַּרְצוּף שֶׁל בֶּן אָדָם!", "A crow can remember a human face!"],
        ["בַּגַּן הַבּוֹטָנִי שֶׁל הָאוּנִיבֶרְסִיטָה יֵשׁ צְמָחִים מִכָּל הָעוֹלָם.", "The university's botanical garden has plants from all over the world."]
      ],
      giftLove: [
        ["{item}! וָואו! אֲנִי חַיֶּבֶת לְהַרְאוֹת לַמַּרְצָה שֶׁלִּי!", "{item}! Wow! I have to show my professor!"],
        ["אוֹ מַיי גָּאד, {item}! זֶה מֻשְׁלָם לָעֲבוֹדָה שֶׁלִּי!", "Oh my gosh, {item}! It's perfect for my project!"]
      ],
      giftLike: [
        ["תּוֹדָה! מַגְנִיב.", "Thanks! Cool."],
        ["{item}? מְעַנְיֵן. תּוֹדָה!", "{item}? Interesting. Thanks!"]
      ],
      giftMeh: [
        ["{item}? אֶה... אֵין לִי מָקוֹם בַּמְּעוֹנוֹת, אֲבָל תּוֹדָה.", "{item}? Eh... I've got no room in the dorms, but thanks."],
        ["תּוֹדָה. אָשִׂים אֶת זֶה לְיַד הַסְּפָרִים.", "Thanks. I'll put it by the books."]
      ],
      giftHate: [
        ["{item}? זֶה הוֹלֵךְ יָשָׁר לַפַּח. לֹא, תּוֹדָה.", "{item}? That goes straight in the trash. No, thanks."],
        ["אֲנִי סְטוּדֶנְטִית לְבִיּוֹלוֹגְיָה. אֲנִי אוֹהֶבֶת דְּבָרִים מֵהַטֶּבַע, לֹא אֶת זֶה.", "I'm a biology student. I love things from nature, not this."]
      ],
      levelUp: [
        ["אַתָּה חָבֵר! בּוֹא, אַרְאֶה לְךָ מִיקְרוֹסְקוֹפּ!", "You're a friend! Come, I'll show you a microscope!", "אַתְּ חֲבֵרָה! בּוֹאִי, אַרְאֶה לָךְ מִיקְרוֹסְקוֹפּ!"],
        ["לְחָבֵר אֲנִי מַשְׁאִילָה אֶת הַסִּכּוּמִים שֶׁלִּי. הֵם מֻשְׁלָמִים!", "To a friend I lend my notes. They're perfect!", "לַחֲבֵרָה אֲנִי מַשְׁאִילָה אֶת הַסִּכּוּמִים שֶׁלִּי. הֵם מֻשְׁלָמִים!"]
      ],
      gossip: [
        ["מָאיָה רוֹצָה לִהְיוֹת וֵטֵרִינָרִית. אֲנִי עוֹזֶרֶת לָהּ!", "Maya wants to be a vet. I'm helping her!"],
        ["אַבְשָׁלוֹם הַמְּטַיֵּל מְסַפֵּר שֶׁרָאָה תַּן בַּלַּיְלָה בַּגְּבָעוֹת. אֲנִי מְקַנֵּאת!", "Avshalom the hiker says he saw a jackal at night in the hills. I'm jealous!"],
        ["רוּתִי מֵהָאֲבָנִים יוֹדַעַת יוֹתֵר גֵּאוֹלוֹגְיָה מֵהַמַּרְצֶה שֶׁלִּי. אֲבָל שֶׁקֶט!", "Ruti from the stones knows more geology than my lecturer. But shh!"]
      ],
      request: [
        ["אַתָּה יָכוֹל לְהָבִיא לִי {item}? זֶה בִּשְׁבִיל עֲבוֹדָה בְּבִיּוֹלוֹגְיָה.", "Could you bring me {item}? It's for a biology project.", "אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? זֶה בִּשְׁבִיל עֲבוֹדָה בְּבִיּוֹלוֹגְיָה."],
        ["אִם תִּמְצָא {item}, תִּשְׁמֹר לִי? הַמַּרְצֶה יִתְלַהֵב!", "If you find {item}, will you save it for me? My lecturer will be thrilled!", "אִם תִּמְצְאִי {item}, תִּשְׁמְרִי לִי? הַמַּרְצֶה יִתְלַהֵב!"]
      ],
      requestThanks: [
        ["תּוֹדָה! עַכְשָׁו אֲקַבֵּל מֵאָה בָּעֲבוֹדָה!", "Thanks! Now I'll get a hundred on my project!"],
        ["אַתָּה מַדְעָן אֲמִתִּי!", "You're a real scientist!", "אַתְּ מַדְעָנִית אֲמִתִּית!"]
      ],
      waiting: [
        ["{item}? הַהַגָּשָׁה בְּעוֹד שָׁבוּעַ!", "{item}? It's due in a week!"],
        ["עוֹד אֵין {item}? טוֹב, בֵּינְתַיִם אֲנִי לוֹמֶדֶת.", "Still no {item}? Okay, I'll study meanwhile."]
      ]
    } },

  // ───────────── hills: Yael, a KKL forester ─────────────
  { id: "kklranger", zone: "hills", name: ["יָעֵל", "Yael"],
    look: { g: "f", age: "adult", skin: "s3", hair: "braids", hairColor: "brown", beard: "none", hat: "cap", glasses: false, shirt: "#4f7942", apron: null, extra: "none" },
    loves: ["olive-sapling", "pine-cone", "water"], likes: ["nature", "drink", "produce"], hates: ["bottle-cap", "message-bottle"],
    friends: ["lumberjack", "hiker", "ranger", "flowers"],
    wants: ["olive-sapling", "bucket", "water"],
    lines: {
      chat: [
        ["אֶת יַעַר יְרוּשָׁלַיִם שָׁתְלוּ בַּיָּד. כָּל עֵץ!", "The Jerusalem Forest was planted by hand. Every tree!"],
        ["קֶרֶן קַיֶּמֶת שָׁתְלָה בְּיִשְׂרָאֵל יוֹתֵר מִמָּאתַיִם וַחֲמִשִּׁים מִילְיוֹן עֵצִים.", "KKL has planted more than 250 million trees in Israel."],
        ["הָאִצְטְרֻבָּלִים שֶׁל הָאֹרֶן נִפְתָּחִים בַּחֹם.", "Pine cones open up in the heat."],
        ["פַּעַם שָׁקְלוּ זָהָב עִם זְרָעִים שֶׁל חָרוּב!", "People once weighed gold with carob seeds!"],
        ["הַשְּׁקֵדִיָּה פּוֹרַחַת רִאשׁוֹנָה, בִּסְבִיבוֹת ט״וּ בִּשְׁבָט.", "The almond tree blooms first, around Tu BiShvat."],
        ["יֵשׁ בָּאָרֶץ עֲצֵי זַיִת שֶׁחַיִּים יוֹתֵר מֵאֶלֶף שָׁנָה!", "There are olive trees in this land that have lived more than a thousand years!"],
        ["הַמַּדְרֵגוֹת בַּגְּבָעוֹת הֵן טֶרָסוֹת. הֵן עַתִּיקוֹת מְאוֹד!", "The steps on the hills are terraces. They're very old!"],
        ["בַּקַּיִץ אָסוּר לְהַדְלִיק אֵשׁ בַּיַּעַר. וְאֶת הַזֶּבֶל לוֹקְחִים הַבַּיְתָה!", "In summer you mustn't light fires in the forest. And you take your trash home!"]
      ],
      giftLove: [
        ["{item}! בְּדִיּוּק מָה שֶׁהַיַּעַר צָרִיךְ! תּוֹדָה!", "{item}! Exactly what the forest needs! Thanks!"],
        ["וָואו! אַתָּה יוֹדֵעַ מָה? אֶשְׁתֹּל עֵץ עַל שִׁמְךָ.", "Wow! You know what? I'll plant a tree in your name.", "וָואו! אַתְּ יוֹדַעַת מָה? אֶשְׁתֹּל עֵץ עַל שִׁמֵךְ."]
      ],
      giftLike: [
        ["תּוֹדָה! יָפֶה מְאוֹד.", "Thanks! Very nice."],
        ["{item}? נֶחְמָד. אֶקַּח לַבִּקְתָּה.", "{item}? Nice. I'll take it to the cabin."]
      ],
      giftMeh: [
        ["{item}? תּוֹדָה... אֲבָל אֵין לָזֶה מָקוֹם בַּתַּרְמִיל.", "{item}? Thanks... but there's no room for it in my backpack."],
        ["טוֹב, תּוֹדָה. אֶמְצָא לָזֶה שִׁמּוּשׁ.", "Okay, thanks. I'll find a use for it."]
      ],
      giftHate: [
        ["{item}? זֶה בְּדִיּוּק מָה שֶׁאֲנִי מוֹצֵאת בַּיַּעַר אַחֲרֵי פִּיקְנִיקִים! זֶבֶל!", "{item}? That's exactly what I find in the forest after picnics! Trash!"],
        ["לֹא, תּוֹדָה. בַּטֶּבַע זֶה רַק מְלַכְלֵךְ.", "No, thanks. In nature that just makes a mess."]
      ],
      levelUp: [
        ["אַתָּה שׁוֹמֵר יַעַר שֶׁל כָּבוֹד עַכְשָׁו! בּוֹא נִשְׁתֹּל בְּיַחַד.", "You're an honorary forest keeper now! Let's plant together.", "אַתְּ שׁוֹמֶרֶת יַעַר שֶׁל כָּבוֹד עַכְשָׁו! בּוֹאִי נִשְׁתֹּל בְּיַחַד."],
        ["יֵשׁ לִי עֵץ סוֹדִי: אַלּוֹן עַתִּיק!", "I have a secret tree: an ancient oak!"]
      ],
      gossip: [
        ["גִּידִי כּוֹרֵת וַאֲנִי שׁוֹתֶלֶת. זֶה בְּסֵדֶר!", "Gidi cuts and I plant. It's fine!"],
        ["אִיצִיק אוֹהֵב חַיּוֹת, וַאֲנִי אוֹהֶבֶת עֵצִים.", "Itzik loves animals, and I love trees."],
        ["אַבְשָׁלוֹם שׁוֹאֵל וְשׁוֹאֵל. הוּא אוֹהֵב לְדַבֵּר!", "Avshalom asks and asks. He loves to talk!"]
      ],
      request: [
        ["אַתָּה יָכוֹל לְהָבִיא לִי {item}? יֵשׁ לִי שְׁתִילִים צְמֵאִים.", "Could you bring me {item}? I have thirsty saplings.", "אַתְּ יְכוֹלָה לְהָבִיא לִי {item}? יֵשׁ לִי שְׁתִילִים צְמֵאִים."],
        ["אִם תָּבִיא {item}, נִשְׁתֹּל עוֹד עֵץ בְּיַחַד.", "If you bring {item}, we'll plant another tree together.", "אִם תָּבִיאִי {item}, נִשְׁתֹּל עוֹד עֵץ בְּיַחַד."]
      ],
      requestThanks: [
        ["תּוֹדָה! הַיַּעַר מוֹדֶה לְךָ.", "Thanks! The forest thanks you.", "תּוֹדָה! הַיַּעַר מוֹדֶה לָךְ."],
        ["מְצֻיָּן! עוֹד עֵץ אֶחָד יִגְדַּל בִּזְכוּתְךָ.", "Excellent! One more tree will grow thanks to you.", "מְצֻיָּן! עוֹד עֵץ אֶחָד יִגְדַּל בִּזְכוּתֵךְ."]
      ],
      waiting: [
        ["{item}? הַשְּׁתִילִים עוֹד מְחַכִּים.", "{item}? The saplings are still waiting."],
        ["עֵץ גָּדֵל לְאַט. אֲנִי יְכוֹלָה לְחַכּוֹת. {item}?", "A tree grows slowly. I can wait. {item}?"]
      ]
    } },

  // ───────────── hills: Avshalom, who has walked the Israel Trail twice ─────────────
  { id: "hiker", zone: "hills", name: ["אַבְשָׁלוֹם", "Avshalom"],
    look: { g: "m", age: "adult", skin: "s3", hair: "wavy", hairColor: "brown", beard: "full", hat: "sunhat", glasses: false, shirt: "#e07a2f", apron: null, extra: "scarf" },
    loves: ["dates", "water", "pistachios"], likes: ["food", "nature", "tool"], hates: ["watermelon", "fixture-barrel"],
    friends: ["kklranger", "guide", "student", "farmstand"],
    wants: ["dates", "water", "bag-medium"],
    lines: {
      chat: [
        ["שְׁבִיל יִשְׂרָאֵל אָרֹךְ בְּעֵרֶךְ אֶלֶף קִילוֹמֶטֶר!", "The Israel Trail is about a thousand kilometers long!"],
        ["בַּסָּטָף יֵשׁ מַעְיָנוֹת וְטֶרָסוֹת עַתִּיקוֹת.", "At Sataf there are springs and ancient terraces."],
        ["כַּלָּנִיּוֹת פּוֹרְחוֹת בַּחֹרֶף. אֲבָל אָסוּר לִקְטֹף!", "Anemones bloom in winter. But no picking!"],
        ["יֵשׁ גַּם מְעָרָה עִם הַשֵּׁם שֶׁלִּי: מְעָרַת אַבְשָׁלוֹם!", "There's a cave with my name too: Avshalom Cave!"],
        ["בְּעֵמֶק הַצְּבָאִים, בְּאֶמְצַע יְרוּשָׁלַיִם, חַיִּים צְבָאִים אֲמִתִּיִּים!", "In Gazelle Valley, right in the middle of Jerusalem, real gazelles live!"],
        ["בַּלַּיְלָה שׁוֹמְעִים תַּנִּים בַּגְּבָעוֹת. אַל תִּפְחַד!", "At night you hear jackals in the hills. Don't be scared!", "בַּלַּיְלָה שׁוֹמְעִים תַּנִּים בַּגְּבָעוֹת. אַל תִּפְחֲדִי!"],
        ["בְּטִיּוּל שׁוֹתִים הַרְבֵּה מַיִם, גַּם כְּשֶׁלֹּא צְמֵאִים!", "On a hike you drink lots of water, even when you're not thirsty!"]
      ],
      giftLove: [
        ["{item}! בְּדִיּוּק מָה שֶׁצָּרִיךְ לַשְּׁבִיל! תּוֹדָה, חָבֵר!", "{item}! Exactly what you need for the trail! Thanks, friend!", "{item}! בְּדִיּוּק מָה שֶׁצָּרִיךְ לַשְּׁבִיל! תּוֹדָה, חֲבֵרָה!"],
        ["וָואו, {item}! זֶה נִכְנָס יָשָׁר לַתַּרְמִיל.", "Wow, {item}! That goes straight into the backpack."]
      ],
      giftLike: [
        ["תּוֹדָה! יָפֶה.", "Thanks! Nice."],
        ["{item}? טוֹב לַדֶּרֶךְ. תּוֹדָה.", "{item}? Good for the road. Thanks."]
      ],
      giftMeh: [
        ["{item}? אֶה... זֶה כָּבֵד לַתַּרְמִיל. אֲבָל תּוֹדָה.", "{item}? Eh... that's heavy for the backpack. But thanks."],
        ["תּוֹדָה. אַשְׁאִיר אֶת זֶה בַּבַּיִת, בֵּין טִיּוּל לְטִיּוּל.", "Thanks. I'll leave it at home, between hikes."]
      ],
      giftHate: [
        ["{item}?! אַתָּה רוֹצֶה שֶׁאֶסְחֹב אֶת זֶה בָּעֲלִיָּה?!", "{item}?! You want me to carry that uphill?!", "{item}?! אַתְּ רוֹצָה שֶׁאֶסְחֹב אֶת זֶה בָּעֲלִיָּה?!"],
        ["לֹא, תּוֹדָה. בַּשְּׁבִיל לוֹקְחִים רַק מָה שֶׁצָּרִיךְ.", "No, thanks. On the trail you only take what you need."]
      ],
      levelUp: [
        ["אַתָּה חָבֵר לַשְּׁבִיל עַכְשָׁו! בַּפַּעַם הַבָּאָה נֵלֵךְ בְּיַחַד.", "You're a trail buddy now! Next time we'll walk together.", "אַתְּ חֲבֵרָה לַשְּׁבִיל עַכְשָׁו! בַּפַּעַם הַבָּאָה נֵלֵךְ בְּיַחַד."],
        ["לְחָבֵר אֲנִי מַרְאֶה אֶת הַמַּעְיָן הַסּוֹדִי שֶׁלִּי.", "To a friend I show my secret spring.", "לַחֲבֵרָה אֲנִי מַרְאֶה אֶת הַמַּעְיָן הַסּוֹדִי שֶׁלִּי."]
      ],
      gossip: [
        ["יָעֵל יוֹדַעַת אֶת הַשֵּׁם שֶׁל כָּל עֵץ!", "Yael knows the name of every tree!"],
        ["הָעֵז שׁוֹשַׁנָּה חוֹשֶׁבֶת שֶׁגָּנַבְתִּי אֶת הַגְּבִינָה!", "Shoshana the goat thinks I stole the cheese!"],
        ["אֲנִי מְדַבֵּר יוֹתֵר מִדַּי? אֲנִי?! טוֹב, אוּלַי.", "I talk too much? Me?! Okay, maybe."]
      ],
      request: [
        ["תּוּכַל לְהָבִיא לִי {item}? הַדֶּרֶךְ אֲרֻכָּה!", "Could you bring me {item}? It's a long way!", "תּוּכְלִי לְהָבִיא לִי {item}? הַדֶּרֶךְ אֲרֻכָּה!"],
        ["חָסֵר לִי {item} לַטִּיּוּל. תָּבִיא?", "I'm missing {item} for the hike. Will you bring it?", "חָסֵר לִי {item} לַטִּיּוּל. תָּבִיאִי?"]
      ],
      requestThanks: [
        ["תּוֹדָה! עַכְשָׁו אֶפְשָׁר לָצֵאת לַדֶּרֶךְ!", "Thanks! Now I can hit the road!"],
        ["אַלּוּף! נִפָּגֵשׁ בַּשְּׁבִיל.", "Champ! See you on the trail.", "אַלּוּפָה! נִפָּגֵשׁ בַּשְּׁבִיל."]
      ],
      waiting: [
        ["{item}? עוֹד לֹא? בֵּינְתַיִם אֲנִי עוֹשֶׂה מְתִיחוֹת.", "{item}? Not yet? I'll do some stretches meanwhile."],
        ["הַשְּׁבִיל מְחַכֶּה... וַאֲנִי מְחַכֶּה לְךָ. {item}?", "The trail is waiting... and I'm waiting for you. {item}?", "הַשְּׁבִיל מְחַכֶּה... וַאֲנִי מְחַכֶּה לָךְ. {item}?"]
      ]
    } }
);

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
// (d) NEW CUSTOMERS AT MY STALL (they want the new kinds of things)
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
MK_PEOPLE.il.customers.push(

  // Ido, an interior designer who just moved to Nachlaot (furniture, fixtures, wood, decorations).
  { id: "furniture-1", kind: "designer", name: ["עִידוֹ", "Ido"],
    look: { g: "m", age: "adult", skin: "s2", hair: "short", hairColor: "black", beard: "short", hat: "none", glasses: true, shirt: "#2b2d42", apron: null, extra: "none" },
    pay: [1.1, 1.6], wants: ["furniture", "fixture", "wood", "decor"],
    lines: {
      hello: [
        ["שָׁלוֹם! אֲנִי מְעַצֵּב פְּנִים. אֲנִי מְחַפֵּשׂ דְּבָרִים עִם נְשָׁמָה.", "Hello! I'm an interior designer. I'm looking for things with soul."],
        ["הַיי! עָבַרְתִּי לְדִירָה חֲדָשָׁה בְּנַחְלָאוֹת, וְהִיא רֵיקָה לְגַמְרֵי.", "Hi! I moved to a new apartment in Nachlaot, and it's totally empty."],
        ["אֵיזֶה דּוּכָן יָפֶה! מִי סִדֵּר פֹּה? אַתָּה?", "What a pretty stall! Who arranged it? You?", "אֵיזֶה דּוּכָן יָפֶה! מִי סִדֵּר פֹּה? אַתְּ?"]
      ],
      want: [
        ["יֵשׁ לְךָ {item}? זֶה יִהְיֶה מֻשְׁלָם לַסָּלוֹן.", "Do you have {item}? It'd be perfect for the living room.", "יֵשׁ לָךְ {item}? זֶה יִהְיֶה מֻשְׁלָם לַסָּלוֹן."],
        ["אֲנִי מְחַפֵּשׂ {item}. מַשֶּׁהוּ שֶׁאֵין לְאַף אֶחָד.", "I'm looking for {item}. Something nobody else has."],
        ["תֵּן לִי לִרְאוֹת {item}. אֲנִי רוֹצֶה לָגַעַת בַּחֹמֶר.", "Let me see {item}. I want to feel the material.", "תְּנִי לִי לִרְאוֹת {item}. אֲנִי רוֹצֶה לָגַעַת בַּחֹמֶר."]
      ],
      howmuch: [
        ["כַּמָּה זֶה עוֹלֶה?", "How much does it cost?"],
        ["וְכַמָּה זֶה? עַל עִצּוּב טוֹב אֲנִי מוּכָן לְשַׁלֵּם.", "And how much? For good design I'm willing to pay."],
        ["מָה הַמְּחִיר? תַּגִּיד בְּכֵנוּת.", "What's the price? Tell me honestly.", "מָה הַמְּחִיר? תַּגִּידִי בְּכֵנוּת."]
      ],
      counter: [
        ["{price}? זֶה יָפֶה, אֲבָל... {offer}?", "{price}? It's beautiful, but... {offer}?"],
        ["{price}? בַּקַּנְיוֹן זֶה פָּחוֹת. אֲבָל בַּקַּנְיוֹן אֵין נְשָׁמָה. {offer}.", "{price}? At the mall it's less. But the mall has no soul. {offer}."],
        ["אִם תִּתֵּן {offer}, אֲסַפֵּר עָלֶיךָ לְכָל הַלָּקוֹחוֹת שֶׁלִּי.", "If you give it for {offer}, I'll tell all my clients about you.", "אִם תִּתְּנִי {offer}, אֲסַפֵּר עָלַיִךְ לְכָל הַלָּקוֹחוֹת שֶׁלִּי."]
      ],
      accept: [
        ["{price}. סָגַרְנוּ! זֶה יֵרָאֶה מַדְהִים.", "{price}. Deal! It's going to look amazing."],
        ["טוֹב, {price}. אֵיכוּת עוֹלָה כֶּסֶף.", "Okay, {price}. Quality costs money."],
        ["{price}, בְּסֵדֶר. יֵשׁ לְךָ טַעַם טוֹב.", "{price}, fine. You have good taste.", "{price}, בְּסֵדֶר. יֵשׁ לָךְ טַעַם טוֹב."]
      ],
      leave: [
        ["לֹא, זֶה יָקָר מִדַּי בִּשְׁבִיל הַתַּקְצִיב שֶׁלִּי.", "No, that's too much for my budget."],
        ["חֲבָל. אוּלַי אֶמְצָא מַשֶּׁהוּ אֵצֶל שִׁימִי בַּיַּד הַשְּׁנִיָּה.", "Too bad. Maybe I'll find something at Shimi's secondhand shop."],
        ["אֲנִי צָרִיךְ לַחְשֹׁב עַל זֶה. בַּיי!", "I need to think about it. Bye!"]
      ],
      thanks: [
        ["תּוֹדָה! הַדִּירָה שֶׁלִּי סוֹף סוֹף תִּהְיֶה בַּיִת.", "Thanks! My apartment will finally be a home."],
        ["מְעֻלֶּה. אֲצַלֵּם וְאַעֲלֶה לָרֶשֶׁת!", "Excellent. I'll take a photo and post it online!"],
        ["תּוֹדָה רַבָּה. אֲנִי עוֹד אֶחְזֹר!", "Thanks a lot. I'll be back!"]
      ]
    } },

  // Liora, a fashion student at Bezalel (clothes, cloth, jewelry).
  { id: "fashion-1", kind: "student", name: ["לִיאוֹרָה", "Liora"],
    look: { g: "f", age: "adult", skin: "s4", hair: "long", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#e63946", apron: null, extra: "earrings" },
    pay: [0.9, 1.3], wants: ["clothes", "cloth", "clothing", "jewelry"],
    lines: {
      hello: [
        ["הַיי! אֲנִי לוֹמֶדֶת אָפְנָה בְּבֵצַלְאֵל.", "Hi! I study fashion at Bezalel."],
        ["שָׁלוֹם! יֵשׁ לִי תְּצוּגַת אָפְנָה בְּעוֹד שָׁבוּעַ, וַאֲנִי בְּלַחַץ!", "Hello! I have a fashion show in a week, and I'm stressed!"],
        ["וָואו, אֵיזֶה צְבָעִים! אֶפְשָׁר לְהִסְתַּכֵּל?", "Wow, what colors! Can I look?"]
      ],
      want: [
        ["יֵשׁ לְךָ {item}? זֶה בְּדִיּוּק מָה שֶׁחָסֵר לִי.", "Do you have {item}? That's exactly what I'm missing.", "יֵשׁ לָךְ {item}? זֶה בְּדִיּוּק מָה שֶׁחָסֵר לִי."],
        ["אֲנִי מְחַפֶּשֶׂת {item} לַתְּצוּגָה.", "I'm looking for {item} for the show."],
        ["תַּרְאֶה לִי {item}, בְּבַקָּשָׁה!", "Show me {item}, please!", "תַּרְאִי לִי {item}, בְּבַקָּשָׁה!"]
      ],
      howmuch: [
        ["כַּמָּה? אֲנִי סְטוּדֶנְטִית, תִּזְכֹּר...", "How much? I'm a student, remember...", "כַּמָּה? אֲנִי סְטוּדֶנְטִית, תִּזְכְּרִי..."],
        ["כַּמָּה זֶה עוֹלֶה?", "How much is it?"],
        ["מָה הַמְּחִיר? בְּבַקָּשָׁה תַּגִּיד מַשֶּׁהוּ נֶחְמָד.", "What's the price? Please say something nice.", "מָה הַמְּחִיר? בְּבַקָּשָׁה תַּגִּידִי מַשֶּׁהוּ נֶחְמָד."]
      ],
      counter: [
        ["{price}? אוֹי, הַמִּלְגָּה שֶׁלִּי... {offer}?", "{price}? Oh, my scholarship... {offer}?"],
        ["{price}? אֲנִי סְטוּדֶנְטִית! {offer}, בְּבַקָּשָׁה?", "{price}? I'm a student! {offer}, please?"],
        ["אִם תִּתֵּן {offer}, אֶכְתֹּב אֶת הַשֵּׁם שֶׁלְּךָ בַּתְּצוּגָה!", "If you give it for {offer}, I'll put your name in the show!", "אִם תִּתְּנִי {offer}, אֶכְתֹּב אֶת הַשֵּׁם שֶׁלָּךְ בַּתְּצוּגָה!"]
      ],
      accept: [
        ["{price}! יֵשׁ! זֶה יִהְיֶה מֻשְׁלָם!", "{price}! Yes! It'll be perfect!"],
        ["טוֹב, {price}. אֹכַל פָלָאפֶל כָּל הַשָּׁבוּעַ, אֲבָל שָׁוֶה.", "Okay, {price}. I'll eat falafel all week, but it's worth it."],
        ["{price}. סָגַרְנוּ!", "{price}. Deal!"]
      ],
      leave: [
        ["אֵין לִי מַסְפִּיק כֶּסֶף... חֲבָל.", "I don't have enough money... too bad."],
        ["אֵלֵךְ לְמַרְגָּלִית בַּחֲנוּת הַבַּדִּים.", "I'll go to Margalit at the fabric shop."],
        ["יָקָר לִי מִדַּי. אוּלַי אַחֲרֵי הַמִּלְגָּה.", "Too expensive for me. Maybe after my scholarship comes."]
      ],
      thanks: [
        ["תּוֹדָה! תָּבוֹא לַתְּצוּגָה!", "Thanks! Come to the show!", "תּוֹדָה! תָּבוֹאִי לַתְּצוּגָה!"],
        ["אַתָּה הִצַּלְתָּ לִי אֶת הַפְּרוֹיֶקְט!", "You saved my project!", "אַתְּ הִצַּלְתְּ לִי אֶת הַפְּרוֹיֶקְט!"],
        ["תּוֹדָה רַבָּה! אֲנִי עוֹד אֶחְזֹר!", "Thank you so much! I'll be back!"]
      ]
    } },

  // Greta, a tourist from Germany who is learning Hebrew (Dead Sea cosmetics, mud, salt).
  { id: "tourist-3", kind: "tourist", name: ["גְּרֶטָה", "Greta"],
    look: { g: "f", age: "old", skin: "s1", hair: "short", hairColor: "white", beard: "none", hat: "sunhat", glasses: true, shirt: "#90e0ef", apron: null, extra: "necklace" },
    pay: [1.3, 2.0], wants: ["beauty", "mud", "salt"],
    lines: {
      hello: [
        ["שָׁ... לוֹם! אֲנִי מִגֶּרְמַנְיָה. אֲנִי לוֹמֶדֶת עִבְרִית!", "Sha... lom! I'm from Germany. I'm learning Hebrew!"],
        ["שָׁלוֹם! מָחָר אֲנִי נוֹסַעַת לְיָם הַמֶּלַח!", "Hello! Tomorrow I'm going to the Dead Sea!"],
        ["בֹּקֶר טוֹב! הָעוֹר שֶׁלִּי צָרִיךְ עֶזְרָה. הַשֶּׁמֶשׁ פֹּה חֲזָקָה!", "Good morning! My skin needs help. The sun here is strong!"]
      ],
      want: [
        ["יֵשׁ לְךָ {item}? מִיָּם הַמֶּלַח?", "Do you have {item}? From the Dead Sea?", "יֵשׁ לָךְ {item}? מִיָּם הַמֶּלַח?"],
        ["אֲנִי רוֹצָה {item} בִּשְׁבִיל הַחֲבֵרוֹת שֶׁלִּי בְּבֶרְלִין.", "I want {item} for my friends in Berlin."],
        ["{item}, בְּבַקָּשָׁה. אוֹמְרִים שֶׁזֶּה עוֹשֶׂה עוֹר שֶׁל תִּינוֹק!", "{item}, please. They say it gives you baby skin!"]
      ],
      howmuch: [
        ["כַּמָּה... זֶה... עוֹלֶה?", "How... much... does it cost?"],
        ["כַּמָּה? בִּשְׁקָלִים, בְּבַקָּשָׁה.", "How much? In shekels, please."],
        ["מָה הַמְּחִיר? אֲנִי עוֹד לֹא מְבִינָה טוֹב בְּמַטְבְּעוֹת.", "What's the price? I still don't understand the coins well."]
      ],
      counter: [
        ["{price}? בְּגֶרְמַנְיָה לֹא מִתְמַקְּחִים. אֲבָל פֹּה כֵּן! {offer}?", "{price}? In Germany we don't haggle. But here we do! {offer}?"],
        ["{price}? הַמַּדְרִיכָה אָמְרָה לְהַצִּיעַ פָּחוֹת. {offer}?", "{price}? The guide said to offer less. {offer}?"],
        ["{offer}? זֶה בְּסֵדֶר?", "{offer}? Is that okay?"]
      ],
      accept: [
        ["{price}. וּנְדֶרְבָּר! זֹאת אוֹמֶרֶת... נִפְלָא!", "{price}. Wunderbar! I mean... wonderful!"],
        ["טוֹב, {price}. הַחֲבֵרוֹת שֶׁלִּי יִשְׂמְחוּ.", "Okay, {price}. My friends will be happy."],
        ["{price}. תּוֹדָה רַבָּה, אֲדוֹנִי!", "{price}. Thank you very much, sir!", "{price}. תּוֹדָה רַבָּה, גְּבִרְתִּי!", "{price}. Thank you very much, madam!"]
      ],
      leave: [
        ["אוֹ, זֶה יָקָר. אֶקְנֶה בַּמָּלוֹן.", "Oh, that's expensive. I'll buy at the hotel."],
        ["לֹא, תּוֹדָה. אֶקְנֶה בְּיָם הַמֶּלַח.", "No, thanks. I'll buy at the Dead Sea."],
        ["סְלִיחָה, אֵין לִי מַסְפִּיק שְׁקָלִים.", "Sorry, I don't have enough shekels."]
      ],
      thanks: [
        ["תּוֹדָה! דַּנְקֶה! תּוֹדָה!", "Thanks! Danke! Thanks!"],
        ["תּוֹדָה רַבָּה! אֲסַפֵּר בְּגֶרְמַנְיָה עַל הַשּׁוּק!", "Thank you so much! I'll tell everyone in Germany about the market!"],
        ["אַתָּה מוֹכֵר נֶחְמָד מְאוֹד!", "You're a very nice seller!", "אַתְּ מוֹכֶרֶת נֶחְמָדָה מְאוֹד!"]
      ]
    } },

  // Esti, a bride-to-be (jewelry, flowers, clothes, decorations for the wedding).
  { id: "bride-1", kind: "bride", name: ["אֶסְתִּי", "Esti"],
    look: { g: "f", age: "adult", skin: "s3", hair: "wavy", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#fde2e4", apron: null, extra: "necklace" },
    pay: [1.0, 1.5], wants: ["jewelry", "flower", "clothes", "decor"],
    lines: {
      hello: [
        ["שָׁלוֹם! אֲנִי מִתְחַתֶּנֶת בְּעוֹד חֹדֶשׁ!", "Hello! I'm getting married in a month!"],
        ["הַיי! אֲנִי כַּלָּה, וְיֵשׁ לִי רְשִׁימָה אֲרֻכָּה מְאוֹד.", "Hi! I'm a bride, and I have a very long list."],
        ["שָׁלוֹם, שָׁלוֹם! אִמָּא שֶׁלִּי אָמְרָה שֶׁיֵּשׁ פֹּה דְּבָרִים יָפִים.", "Hello, hello! My mom said there are pretty things here."]
      ],
      want: [
        ["יֵשׁ לְךָ {item}? זֶה לַחֲתֻנָּה!", "Do you have {item}? It's for the wedding!", "יֵשׁ לָךְ {item}? זֶה לַחֲתֻנָּה!"],
        ["אֲנִי מְחַפֶּשֶׂת {item}. מַשֶּׁהוּ מְיֻחָד, לַיּוֹם הֲכִי חָשׁוּב.", "I'm looking for {item}. Something special, for the most important day."],
        ["{item}! בְּדִיּוּק! הֶחָתָן שֶׁלִּי יִתְעַלֵּף.", "{item}! Exactly! My groom will faint."]
      ],
      howmuch: [
        ["כַּמָּה זֶה? יֵשׁ לִי תַּקְצִיב לַחֲתֻנָּה...", "How much? I have a wedding budget..."],
        ["כַּמָּה? וְתַגִּיד מְחִיר שֶׁל כַּלָּה!", "How much? And give me a bride's price!", "כַּמָּה? וְתַגִּידִי מְחִיר שֶׁל כַּלָּה!"],
        ["מָה הַמְּחִיר?", "What's the price?"]
      ],
      counter: [
        ["{price}? אֲבָל אֲנִי כַּלָּה! {offer}?", "{price}? But I'm a bride! {offer}?"],
        ["{price}? הַחֲתֻנָּה עוֹלָה הוֹן... {offer}, בְּבַקָּשָׁה.", "{price}? The wedding costs a fortune... {offer}, please."],
        ["{offer}, וְאַתָּה מֻזְמָן לַחֲתֻנָּה!", "{offer}, and you're invited to the wedding!", "{offer}, וְאַתְּ מֻזְמֶנֶת לַחֲתֻנָּה!"]
      ],
      accept: [
        ["{price}! מַזָּל טוֹב לִי!", "{price}! Congratulations to me!"],
        ["טוֹב, {price}. עַל חֲתֻנָּה לֹא חוֹסְכִים.", "Okay, {price}. You don't skimp on a wedding."],
        ["{price}. סָגַרְנוּ! אֲנִי כָּל כָּךְ שְׂמֵחָה!", "{price}. Deal! I'm so happy!"]
      ],
      leave: [
        ["אוֹי, זֶה יָקָר. אִמָּא שֶׁלִּי תִּכְעַס.", "Oy, that's expensive. My mom will be cross."],
        ["לֹא, תּוֹדָה. אֵלֵךְ לְנָטַשָׁה.", "No, thanks. I'll go to Natasha."],
        ["חֲבָל. הַתַּקְצִיב נִגְמַר.", "Too bad. The budget's run out."]
      ],
      thanks: [
        ["תּוֹדָה! תָּבוֹא לַחֲתֻנָּה!", "Thanks! Come to the wedding!", "תּוֹדָה! תָּבוֹאִי לַחֲתֻנָּה!"],
        ["אֵיזֶה יֹפִי! אֶהְיֶה הַכַּלָּה הֲכִי יָפָה!", "How lovely! I'll be the most beautiful bride!"],
        ["תּוֹדָה רַבָּה! מַזָּל טוֹב לְכֻלָּנוּ!", "Thanks so much! Mazal tov to us all!"]
      ]
    } },

  // Yonatan, a kid with a brand-new dog (pet food and pet toys).
  { id: "petowner-1", kind: "kid", name: ["יוֹנָתָן", "Yonatan"],
    look: { g: "m", age: "teen", skin: "s5", hair: "curly", hairColor: "black", beard: "none", hat: "cap", glasses: false, shirt: "#ffb703", apron: null, extra: "none" },
    pay: [0.6, 1.0], wants: ["petfood", "pettoy"],
    lines: {
      hello: [
        ["שָׁלוֹם! יֵשׁ לִי כֶּלֶב חָדָשׁ! קוֹרְאִים לוֹ בּוֹבּוֹ!", "Hi! I have a new dog! His name is Bobo!"],
        ["הַיי! אִמָּא נָתְנָה לִי כֶּסֶף בִּשְׁבִיל הֶחָתוּל.", "Hi! Mom gave me money for the cat."],
        ["שָׁלוֹם! יֵשׁ לְךָ דְּבָרִים לְחַיּוֹת?", "Hi! Do you have stuff for pets?", "שָׁלוֹם! יֵשׁ לָךְ דְּבָרִים לְחַיּוֹת?"]
      ],
      want: [
        ["יֵשׁ לְךָ {item}? הַכֶּלֶב שֶׁלִּי יִשְׂמַח!", "Do you have {item}? My dog will be so happy!", "יֵשׁ לָךְ {item}? הַכֶּלֶב שֶׁלִּי יִשְׂמַח!"],
        ["אֲנִי רוֹצֶה {item}! בְּבַקָּשָׁה!", "I want {item}! Please!"],
        ["{item}! זֶה בִּשְׁבִיל הֶחָתוּל שֶׁל סַבְתָּא.", "{item}! It's for Grandma's cat."]
      ],
      howmuch: [
        ["כַּמָּה זֶה? יֵשׁ לִי רַק קְצָת כֶּסֶף.", "How much is it? I only have a little money."],
        ["כַּמָּה? בְּבַקָּשָׁה שֶׁיִּהְיֶה זוֹל!", "How much? Please let it be cheap!"],
        ["כַּמָּה זֶה עוֹלֶה?", "How much does it cost?"]
      ],
      counter: [
        ["{price}? אֲבָל יֵשׁ לִי רַק {offer}...", "{price}? But I only have {offer}..."],
        ["{price}? זֶה כָּל הַכֶּסֶף שֶׁלִּי! {offer}?", "{price}? That's all my money! {offer}?"],
        ["אוּלַי {offer}? בּוֹבּוֹ מְחַכֶּה בַּבַּיִת!", "Maybe {offer}? Bobo's waiting at home!"]
      ],
      accept: [
        ["{price}! יֵשׁ! תּוֹדָה!", "{price}! Yes! Thanks!"],
        ["טוֹב, {price}. זֶה בִּשְׁבִיל הֶחָבֵר שֶׁלִּי עִם אַרְבַּע רַגְלַיִם.", "Okay, {price}. It's for my friend with four legs."],
        ["{price}. סָגַרְנוּ!", "{price}. Deal!"]
      ],
      leave: [
        ["אֵין לִי מַסְפִּיק... אֶשְׁאַל אֶת אִמָּא.", "I don't have enough... I'll ask Mom."],
        ["אֵלֵךְ לְמָאיָה בַּחֲנוּת הַחַיּוֹת.", "I'll go to Maya at the pet shop."],
        ["אוּף, יָקָר. בַּיי.", "Ugh, expensive. Bye."]
      ],
      thanks: [
        ["תּוֹדָה! בּוֹבּוֹ אוֹמֵר הַב־הַב!", "Thanks! Bobo says woof-woof!"],
        ["יֵשׁ! תּוֹדָה רַבָּה!", "Yes! Thank you so much!"],
        ["תּוֹדָה! אָבִיא אֶת בּוֹבּוֹ לְהַגִּיד שָׁלוֹם!", "Thanks! I'll bring Bobo to say hi!"]
      ]
    } }
);

// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
// (e) HEBREW PET NAMES (for strays you adopt and pets you meet)
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
MK_PET_NAMES.il = {
  cat: ["מִיצִי", "שׁוֹקוֹ", "לוּלוּ", "פִּיצִי", "בַּמְבָּה", "זַעְתָּר", "קָפֶה", "פְּתִית", "נְסִיכָה", "טִיגְרִי", "מַנְגּוֹ", "חַלְוָה"],
  dog: ["רֶקְס", "בּוֹבּוֹ", "לַיְקָה", "שׁוּשׁוּ", "חוּמִי", "דֻּבִּי", "טוֹפִי", "צִ׳יפְּס", "נָלָה", "מַקְס", "פִּלְפֵּל", "סוּפָּה"],
  hyrax: ["שְׁפַנְפַן", "פּוּפִּי", "סַלְעִי", "חֲמוּדִי", "שְׁפִיפִי", "גַּבְנוּן"],
  hedgehog: ["קוֹצִי", "סִיכִּית", "קִיפִּי", "מַחְטִי", "דּוּקְרָן", "כַּדּוּרִי"],
  parrot: ["קוֹקוֹ", "פַּטְפְּטָן", "יַרְקוֹן", "רִיקִי", "קַשְׁקְשָׁנִית", "פְּרוֹפֶסוֹר"],
  tortoise: ["שְׁלֹמֹה", "טוּרְבּוֹ", "זְרִיזָה", "שִׁרְיוֹנִי", "מְתוּשֶׁלַח", "לְאַט־לְאַט"],
  rabbit: ["אָזְנִי", "גֶּזֶר", "קְפִיצִי", "שַׁלְגִּי", "פַּרְוִי", "לוֹטוּס"],
  fox: ["שׁוּעָלִי", "גִּ׳ינְגִ׳י", "עַרְמוֹנִי", "זְנַבְנָב", "פִּיקְחִי", "לֶהָבָה"],
  squirrel: ["אֱגוֹזִי", "קָפִיץ", "בַּלּוּטִי", "שָׁקֵד", "זְנַבּוֹן", "פִּיסְטוּק"],
  hamster: ["פִּיצְפּוֹן", "גַּלְגַּלִּי", "בּוֹטֶן", "עוּגִיָּה", "לְחָיַיִם", "פִּינְדּוּק"],
  goat: ["מֶה־מֶה", "קַרְנַיִם", "שׁוֹבָב", "חָלוּמִי", "דִּלּוּגִי", "זְקַנְקָן"],
  lamb: ["צַמְרִירִי", "תַּלְתַּל", "עֲנָנָה", "כּוּתְנָה", "שְׁלֵוִי", "קְצֶפֶת"],
  duck: ["גַּעְגּוּעַ", "שַׁלּוּלִית", "מָקוֹרִי", "נוֹצִית", "קְוַאק", "טִפָּה"],
  chicken: ["תַּרְנְגוּלָה", "חֲבִיתָה", "פּוּפָּה", "כַּרְבֹּלֶת", "גַּרְגִּיר", "קוּקוּ"],
  frog: ["קְוָה־קְוָה", "יְרַקְרַק", "קְפִיצָה", "בִּצָּה", "מְלָפְפוֹן", "נָסִיךְ"]
};
