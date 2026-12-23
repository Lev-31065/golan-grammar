// market-people-il.js — Market Traders: the people of Israel (written by Claude, 2026-12-22)
MK_PEOPLE.il = {
  stall: { t: "הַדּוּכָן הַקָּטָן שֶׁלִּי", n: "My Little Stall" },

  traders: [
    // ───────────── market: rocks ─────────────
    { id: "rocks", name: ["רוּתִי", "Ruti"], stall: ["הָאֲבָנִים שֶׁל רוּתִי", "Ruti's Stones"],
      look: { g: "f", age: "old", skin: "s2", hair: "curly", hairColor: "gray", beard: "none", hat: "sunhat", glasses: true, shirt: "#5b7f4a", apron: "#d9c9a3", extra: "necklace" },
      awning: ["#3d6b5a", "#efe4cc"],
      style: "friendly",
      markup: 1.3, floor: 0.88, give: 0.5, patience: 5, touchy: 0.5,
      buys: ["stone", "crystal", "fossil", "shell"], buyPay: 0.55, swap: true,
      lines: {
        hello: [
          ["שָׁלוֹם! בּוֹא, תִּסְתַּכֵּל עַל הָאֲבָנִים.", "Hello! Come, look at the stones.", "שָׁלוֹם! בּוֹאִי, תִּסְתַּכְּלִי עַל הָאֲבָנִים."],
          ["אַהֲלָן! כָּל אֶבֶן פֹּה מְסַפֶּרֶת סִפּוּר.", "Hi! Every stone here tells a story."],
          ["בֹּקֶר טוֹב! אַתָּה אוֹהֵב אֲבָנִים? גַּם אֲנִי!", "Good morning! You love stones? Me too!", "בֹּקֶר טוֹב! אַתְּ אוֹהֶבֶת אֲבָנִים? גַּם אֲנִי!"],
          ["הוֹ, לָקוֹחַ חָדָשׁ! בָּרוּךְ הַבָּא.", "Oh, a new customer! Welcome.", "הוֹ, לְקוֹחָה חֲדָשָׁה! בְּרוּכָה הַבָּאָה."]
        ],
        price: [
          ["{item}? {price}. מֵהַטֶּבַע, בְּלִי פִילְטֶר!", "{item}? {price}. Straight from nature, no filter!"],
          ["זֶה? {price}. דָּבָר כָּזֶה לֹא מוֹצְאִים כָּל יוֹם.", "This? {price}. You don't find something like this every day."],
          ["{item}, {price}. תַּחֲזִיק בַּיָּד, תַּרְגִּישׁ.", "{item}, {price}. Hold it in your hand, feel it.", "{item}, {price}. תַּחֲזִיקִי בַּיָּד, תַּרְגִּישִׁי."],
          ["בִּשְׁבִילְךָ? {price}. מְחִיר שֶׁל חוֹבְבִים.", "For you? {price}. A price between hobbyists.", "בִּשְׁבִילֵךְ? {price}. מְחִיר שֶׁל חוֹבְבִים."]
        ],
        counter: [
          ["{offer}? אוֹי, לֹא. {price}, וְזֶה עוֹד זוֹל.", "{offer}? Oh, no. {price}, and that's still cheap."],
          ["{offer}? זֶה בֶּן מִילְיוֹנֵי שָׁנִים! {price}.", "{offer}? It's millions of years old! {price}."],
          ["{offer}? נוּ, בּוֹא נִפָּגֵשׁ בָּאֶמְצַע. {price}?", "{offer}? Come on, let's meet in the middle. {price}?", "{offer}? נוּ, בּוֹאִי נִפָּגֵשׁ בָּאֶמְצַע. {price}?"],
          ["{offer}? חָמוּד, אֲבָל לֹא. {price}.", "{offer}? Cute, but no. {price}."]
        ],
        accept: [
          ["{offer}? טוֹב, סָגַרְנוּ. שֶׁיִּהְיֶה לְךָ בְּהַצְלָחָה!", "{offer}? Okay, deal. Good luck with it!", "{offer}? טוֹב, סָגַרְנוּ. שֶׁיִּהְיֶה לָךְ בְּהַצְלָחָה!"],
          ["יַאלְלָה, {offer}. זֶה מָצָא בַּיִת טוֹב.", "Yalla, {offer}. It found a good home."],
          ["{offer}, בְּסֵדֶר. אֲנִי לֹא יְכוֹלָה לְסָרֵב לְחוֹבֵב אֲבָנִים.", "{offer}, fine. I can't say no to a stone lover.", "{offer}, בְּסֵדֶר. אֲנִי לֹא יְכוֹלָה לְסָרֵב לְחוֹבֶבֶת אֲבָנִים."]
        ],
        final: [
          ["{price}, וְזֶה הַמְּחִיר הָאַחֲרוֹן שֶׁלִּי.", "{price}, and that's my last price."],
          ["{price}. פָּחוֹת מִזֶּה אֲנִי לֹא יְכוֹלָה.", "{price}. I can't go lower than that."]
        ],
        refuse: [
          ["חֲבָל, אֲבָל לֹא. זֶה נִשְׁאָר אִתִּי.", "Too bad, but no. It stays with me."],
          ["לֹא הַיּוֹם, מֹתֶק. אוּלַי מָחָר.", "Not today, sweetie. Maybe tomorrow."]
        ],
        insult: [
          ["{offer}? בִּשְׁבִיל זֶה תֵּלֵךְ לַחוֹף וְתִמְצָא חָצָץ!", "{offer}? For that, go to the beach and find gravel!", "{offer}? בִּשְׁבִיל זֶה תֵּלְכִי לַחוֹף וְתִמְצְאִי חָצָץ!"],
          ["{offer}?! אוֹי, הַלֵּב שֶׁלִּי. זֶה בֶּן מִילְיוֹן שָׁנָה!", "{offer}?! Oh, my heart. It's a million years old!"],
          ["{offer}? יֵשׁ לְךָ חוּשׁ הוּמוֹר, אֲנִי רוֹאָה.", "{offer}? You've got a sense of humor, I see.", "{offer}? יֵשׁ לָךְ חוּשׁ הוּמוֹר, אֲנִי רוֹאָה."]
        ],
        confused: [
          ["מָה? לֹא הֵבַנְתִּי. תַּגִּיד שׁוּב?", "What? I didn't get that. Say it again?", "מָה? לֹא הֵבַנְתִּי. תַּגִּידִי שׁוּב?"],
          ["סְלִיחָה, הָרֹאשׁ שֶׁלִּי בָּאֲבָנִים. מָה אָמַרְתָּ?", "Sorry, my head's in the stones. What did you say?", "סְלִיחָה, הָרֹאשׁ שֶׁלִּי בָּאֲבָנִים. מָה אָמַרְתְּ?"]
        ],
        thanks: [
          ["תּוֹדָה! תִּתְחַדֵּשׁ!", "Thanks! Enjoy it!", "תּוֹדָה! תִּתְחַדְּשִׁי!"],
          ["תּוֹדָה רַבָּה! תָּבוֹא לְהַרְאוֹת לִי עוֹד מְצִיאוֹת.", "Thank you! Come show me more finds.", "תּוֹדָה רַבָּה! תָּבוֹאִי לְהַרְאוֹת לִי עוֹד מְצִיאוֹת."],
          ["בְּשָׂעָה טוֹבָה! עוֹד אַסְפָן נוֹלַד.", "Congratulations! Another collector is born.", "בְּשָׂעָה טוֹבָה! עוֹד אַסְפָנִית נוֹלְדָה."]
        ],
        bye: [
          ["לְהִתְרָאוֹת! תָּבִיא לִי אֲבָנִים מִיָּם הַמֶּלַח!", "Bye! Bring me stones from the Dead Sea!", "לְהִתְרָאוֹת! תָּבִיאִי לִי אֲבָנִים מִיָּם הַמֶּלַח!"],
          ["בַּיי, מֹתֶק! תִּסְתַּכֵּל לְמַטָּה, יֵשׁ שָׁם אוֹצָרוֹת.", "Bye, sweetie! Look down, there are treasures there.", "בַּיי, מֹתֶק! תִּסְתַּכְּלִי לְמַטָּה, יֵשׁ שָׁם אוֹצָרוֹת."],
          ["שָׁלוֹם שָׁלוֹם! תַּחֲזֹר מָתַי שֶׁתִּרְצֶה.", "Bye bye! Come back whenever you like.", "שָׁלוֹם שָׁלוֹם! תַּחַזְרִי מָתַי שֶׁתִּרְצִי."]
        ],
        chat: [
          ["הָיִיתִי מוֹרָה לְגֵאוֹלוֹגְיָה שְׁלוֹשִׁים שָׁנָה.", "I was a geology teacher for thirty years."],
          ["אֶבֶן אֵילַת הִיא הָאֶבֶן הַלְּאֻמִּית שֶׁל יִשְׂרָאֵל.", "Eilat stone is Israel's national stone."],
          ["בְּמַכְתֵּשׁ רָמוֹן יֵשׁ אֲבָנִים בְּכָל הַצְּבָעִים.", "In the Ramon Crater there are stones of every color."],
          ["הַחוֹל בְּיָפוֹ מַגִּיעַ מֵהַנִּילוּס, אַתָּה יוֹדֵעַ?", "The sand in Jaffa comes from the Nile, you know?", "הַחוֹל בְּיָפוֹ מַגִּיעַ מֵהַנִּילוּס, אַתְּ יוֹדַעַת?"],
          ["בְּיָם הַמֶּלַח, הַמֶּלַח עוֹשֶׂה גְּבִישִׁים כְּמוֹ קֶרַח.", "At the Dead Sea, the salt makes crystals like ice."],
          ["אֶבֶן יְרוּשַׁלְמִית? כָּל הָעִיר בְּנוּיָה מִמֶּנָּה!", "Jerusalem stone? The whole city is built from it!"]
        ],
        buy: [
          ["וָאוּ, {item}! אֲנִי נוֹתֶנֶת לְךָ {price}.", "Wow, {item}! I'll give you {price}.", "וָאוּ, {item}! אֲנִי נוֹתֶנֶת לָךְ {price}."],
          ["{item}? יָפֶה מְאֹד. {price}, מַתְאִים לְךָ?", "{item}? Very nice. {price}, does that work for you?", "{item}? יָפֶה מְאֹד. {price}, מַתְאִים לָךְ?"],
          ["{item}? אֵיפֹה מָצָאתָ אֶת זֶה? {price}, בְּסֵדֶר?", "{item}? Where did you find this? {price}, okay?", "{item}? אֵיפֹה מָצָאת אֶת זֶה? {price}, בְּסֵדֶר?"]
        ],
        swap: [
          ["אֲנִי נוֹתֶנֶת {offer}, וְאַתָּה נוֹתֵן {item}. עִסְקָה?", "I give you {offer}, and you give me {item}. Deal?", "אֲנִי נוֹתֶנֶת {offer}, וְאַתְּ נוֹתֶנֶת {item}. עִסְקָה?"],
          ["בּוֹא נַחְלִיף! {item} תְּמוּרַת {offer}?", "Let's swap! Your {item} for my {offer}?", "בּוֹאִי נַחְלִיף! {item} תְּמוּרַת {offer}?"]
        ],
        nobuy: [
          ["אוֹי, אֶת זֶה כְּבָר יֵשׁ לִי הַרְבֵּה. לֹא, תּוֹדָה.", "Oh, I already have lots of that. No, thanks."],
          ["זֶה לֹא בִּשְׁבִילִי, מֹתֶק. רַק אֲבָנִים וּצְדָפִים.", "That's not for me, sweetie. Only stones and shells."]
        ]
      } },

    // ───────────── market: produce ─────────────
    { id: "produce", name: ["מוֹשִׁיקוֹ", "Moshiko"], stall: ["פֵּרוֹת וִירָקוֹת מוֹשִׁיקוֹ", "Moshiko's Fruit & Veg"],
      look: { g: "m", age: "adult", skin: "s4", hair: "short", hairColor: "black", beard: "stubble", hat: "kippah", glasses: false, shirt: "#c0392b", apron: "#2e7d32", extra: "none" },
      awning: ["#d64933", "#f4d35e"],
      style: "dramatic",
      markup: 1.25, floor: 0.8, give: 0.55, patience: 4, touchy: 0.5,
      lines: {
        hello: [
          ["בְּעֶשֶׂר שֶׁקֶל, בְּעֶשֶׂר! בּוֹא, אָחִי, בּוֹא!", "Ten shekels, ten! Come, bro, come!", "בְּעֶשֶׂר שֶׁקֶל, בְּעֶשֶׂר! בּוֹאִי, אֲחוֹתִי, בּוֹאִי!"],
          ["עַגְבָנִיּוֹת כְּמוֹ דְּבַשׁ! מִי עוֹד לֹא קָנָה?!", "Tomatoes sweet as honey! Who hasn't bought yet?!"],
          ["יַאלְלָה, יַאלְלָה, הַכֹּל טָרִי מֵהַבֹּקֶר!", "Yalla, yalla, everything's fresh from this morning!"],
          ["אָחִי! אַתָּה נִרְאֶה רָעֵב. בּוֹא!", "Bro! You look hungry. Come!", "מָאמִי! אַתְּ נִרְאֵית רְעֵבָה. בּוֹאִי!"]
        ],
        price: [
          ["{item}? {price}! מְצִיאָה! רַק הַיּוֹם!", "{item}? {price}! A steal! Today only!"],
          ["{price}, אָחִי! אֶצְלִי הַכֹּל מִן הַמּוֹשָׁב!", "{price}, bro! Everything I've got is straight from the moshav!", "{price}, אֲחוֹתִי! אֶצְלִי הַכֹּל מִן הַמּוֹשָׁב!"],
          ["תִּטְעַם קֹדֶם! {price}, וְאַתָּה עוֹד תּוֹדֶה לִי.", "Taste first! {price}, and you'll thank me.", "תִּטְעֲמִי קֹדֶם! {price}, וְאַתְּ עוֹד תּוֹדִי לִי."],
          ["{item}? כְּמוֹ בְּגַן עֵדֶן! {price}.", "{item}? Like in paradise! {price}."]
        ],
        counter: [
          ["{offer}?! אַתָּה רוֹצֶה שֶׁהַיְּלָדִים שֶׁלִּי יִהְיוּ רְעֵבִים? {price}!", "{offer}?! You want my kids to go hungry? {price}!", "{offer}?! אַתְּ רוֹצָה שֶׁהַיְּלָדִים שֶׁלִּי יִהְיוּ רְעֵבִים? {price}!"],
          ["{offer}? אוֹי, אַתָּה הוֹרֵג אוֹתִי! {price}, וְדַי!", "{offer}? Oy, you're killing me! {price}, and that's it!", "{offer}? אוֹי, אַתְּ הוֹרֶגֶת אוֹתִי! {price}, וְדַי!"],
          ["וַאלְלָה, {offer}? בִּשְׁבִילְךָ... {price}!", "Wallah, {offer}? For you... {price}!", "וַאלְלָה, {offer}? בִּשְׁבִילֵךְ... {price}!"],
          ["{offer}? מָה, אֲנִי מְחַלֵּק בְּחִנָּם? {price}!", "{offer}? What, am I giving it away? {price}!"]
        ],
        accept: [
          ["{offer}?! יַאלְלָה, קַח, לִפְנֵי שֶׁאֶתְחָרֵט!", "{offer}?! Yalla, take it, before I change my mind!", "{offer}?! יַאלְלָה, קְחִי, לִפְנֵי שֶׁאֶתְחָרֵט!"],
          ["טוֹב, {offer}. רַק כִּי אַתָּה חָמוּד!", "Fine, {offer}. Only because you're cute!", "טוֹב, {offer}. רַק כִּי אַתְּ חֲמוּדָה!"],
          ["{offer}, סָגַרְנוּ! תַּגִּיד לְכֻלָּם: {name} נָדִיב!", "{offer}, deal! Tell everyone: {name} is generous!", "{offer}, סָגַרְנוּ! תַּגִּידִי לְכֻלָּם: {name} נָדִיב!"]
        ],
        final: [
          ["{price}, אָחִי. זֶה הַמְּחִיר הָאַחֲרוֹן, בְּחַיַּי!", "{price}, bro. That's the last price, I swear!", "{price}, אֲחוֹתִי. זֶה הַמְּחִיר הָאַחֲרוֹן, בְּחַיַּי!"],
          ["{price}! אִם לֹא, אֲנִי סוֹגֵר אֶת הַדּוּכָן וְהוֹלֵךְ הַבַּיְתָה!", "{price}! If not, I'm closing the stall and going home!"]
        ],
        refuse: [
          ["לֹא, לֹא, לֹא! אֲנִי לֹא מוֹכֵר בְּהֶפְסֵד!", "No, no, no! I don't sell at a loss!"],
          ["יַאלְלָה, לֵךְ תִּשְׁאַל אֶת הַשָּׁכֵן! נִרְאֶה אִם הוּא זוֹל יוֹתֵר!", "Yalla, go ask the neighbor! Let's see if he's cheaper!", "יַאלְלָה, לְכִי תִּשְׁאֲלִי אֶת הַשָּׁכֵן! נִרְאֶה אִם הוּא זוֹל יוֹתֵר!"]
        ],
        insult: [
          ["{offer}?! מָה זֶה, בְּדִיחָה? כָּל הַשּׁוּק צוֹחֵק!", "{offer}?! What is this, a joke? The whole market's laughing!"],
          ["{offer}? בִּשְׁבִיל זֶה אֲנִי נוֹתֵן לְךָ לְהָרִיחַ, לֹא לִקְנוֹת!", "{offer}? For that I'll let you smell it, not buy it!", "{offer}? בִּשְׁבִיל זֶה אֲנִי נוֹתֵן לָךְ לְהָרִיחַ, לֹא לִקְנוֹת!"]
        ],
        confused: [
          ["מָה? יֵשׁ פֹּה רַעַשׁ, אָחִי! עוֹד פַּעַם!", "What? It's noisy here, bro! Again!", "מָה? יֵשׁ פֹּה רַעַשׁ, אֲחוֹתִי! עוֹד פַּעַם!"],
          ["לֹא הֵבַנְתִּי כְּלוּם. אַתָּה קוֹנֶה אוֹ לֹא?", "I didn't understand a thing. Are you buying or not?", "לֹא הֵבַנְתִּי כְּלוּם. אַתְּ קוֹנָה אוֹ לֹא?"]
        ],
        thanks: [
          ["בְּתֵאָבוֹן! וְשַׁבָּת שָׁלוֹם!", "Enjoy your meal! And Shabbat shalom!"],
          ["תּוֹדָה, אָחִי! תָּבוֹא מָחָר, יִהְיוּ אֲבַטִּיחִים!", "Thanks, bro! Come tomorrow, there'll be watermelons!", "תּוֹדָה, אֲחוֹתִי! תָּבוֹאִי מָחָר, יִהְיוּ אֲבַטִּיחִים!"],
          ["תַּגִּיד לְאִמָּא שֶׁלְּךָ: {name} מוֹסֵר דְּרִישַׁת שָׁלוֹם!", "Tell your mom: {name} says hi!", "תַּגִּידִי לְאִמָּא שֶׁלָּךְ: {name} מוֹסֵר דְּרִישַׁת שָׁלוֹם!"]
        ],
        bye: [
          ["יַאלְלָה בַּיי! אַל תִּשְׁכַּח אוֹתִי!", "Yalla bye! Don't forget me!", "יַאלְלָה בַּיי! אַל תִּשְׁכְּחִי אוֹתִי!"],
          ["לָמָּה אַתָּה הוֹלֵךְ? הָעַגְבָנִיּוֹת בּוֹכוֹת!", "Why are you leaving? The tomatoes are crying!", "לָמָּה אַתְּ הוֹלֶכֶת? הָעַגְבָנִיּוֹת בּוֹכוֹת!"],
          ["לֵךְ, לֵךְ... אֲבָל תַּחֲזֹר!", "Go, go... but come back!", "לְכִי, לְכִי... אֲבָל תַּחַזְרִי!"]
        ],
        chat: [
          ["אֲנִי פֹּה בַּשּׁוּק מִגִּיל עֶשֶׂר. גַּם אַבָּא שֶׁלִּי!", "I've been here in the market since I was ten. My dad too!"],
          ["בְּיוֹם שִׁשִּׁי פֹּה מְשֻׁגָּע! כָּל יְרוּשָׁלַיִם קוֹנָה לְשַׁבָּת.", "Friday here is crazy! All of Jerusalem shops for Shabbat."],
          ["בַּלַּיְלָה הַשּׁוּק נֶהְפָּךְ לְבָרִים וּמוּזִיקָה.", "At night the market turns into bars and music."],
          ["רוֹאֶה אֶת הָרִמּוֹנִים? מֵהַגָּלִיל! מְתוּקִים כְּמוֹ סֻכָּר!", "See the pomegranates? From the Galilee! Sweet as sugar!", "רוֹאָה אֶת הָרִמּוֹנִים? מֵהַגָּלִיל! מְתוּקִים כְּמוֹ סֻכָּר!"],
          ["אִמָּא שֶׁלִּי אוֹמֶרֶת שֶׁאֲנִי צוֹעֵק. אֲנִי לֹא צוֹעֵק!!!", "My mom says I shout. I DON'T SHOUT!!!"],
          ["מַחֲנֵה יְהוּדָה נִפְתַּח לִפְנֵי יוֹתֵר מִמֵּאָה שָׁנָה.", "Machane Yehuda opened more than a hundred years ago."]
        ]
      } },

    // ───────────── market: spices ─────────────
    { id: "spices", name: ["עֶזְרָא", "Ezra"], stall: ["תַּבְלִינֵי עֶזְרָא", "Ezra's Spices"],
      look: { g: "m", age: "old", skin: "s4", hair: "short", hairColor: "white", beard: "full", hat: "kippah", glasses: false, shirt: "#7a5c3e", apron: "#e8d5b0", extra: "none" },
      awning: ["#b5651d", "#f6e7c1"],
      style: "friendly",
      markup: 1.15, floor: 0.92, give: 0.35, patience: 5, touchy: 0.45,
      lines: {
        hello: [
          ["שָׁלוֹם, בְּנִי. תָּרִיחַ, תָּרִיחַ, בְּלִי לַחַץ.", "Hello, my son. Smell, smell, no pressure.", "שָׁלוֹם, בִּתִּי. תָּרִיחִי, תָּרִיחִי, בְּלִי לַחַץ."],
          ["בָּרוּךְ הַבָּא לַדּוּכָן שֶׁל סַבָּא עֶזְרָא.", "Welcome to Grandpa Ezra's stall.", "בְּרוּכָה הַבָּאָה לַדּוּכָן שֶׁל סַבָּא עֶזְרָא."],
          ["אַהֲלָן. שֵׁב, שֵׁב. רוֹצֶה כּוֹס תֵּה?", "Hello. Sit, sit. Want a cup of tea?", "אַהֲלָן. שְׁבִי, שְׁבִי. רוֹצָה כּוֹס תֵּה?"]
        ],
        price: [
          ["{item}? {price}. מְחִיר הוֹגֵן, כְּמוֹ תָּמִיד.", "{item}? {price}. A fair price, as always."],
          ["זֶה {price}, בְּנִי. אֲנִי לֹא מְרַמֶּה אַף אֶחָד.", "That's {price}, my son. I don't cheat anyone.", "זֶה {price}, בִּתִּי. אֲנִי לֹא מְרַמֶּה אַף אֶחָד."],
          ["{item}... {price}. אִשְׁתִּי טוֹחֶנֶת אֶת זֶה בְּעַצְמָהּ.", "{item}... {price}. My wife grinds it herself."]
        ],
        counter: [
          ["{offer}? אוֹי, בְּנִי... {price}, וּבְרָכָה בְּמַתָּנָה.", "{offer}? Oh, my son... {price}, and a blessing for free.", "{offer}? אוֹי, בִּתִּי... {price}, וּבְרָכָה בְּמַתָּנָה."],
          ["{offer} זֶה קְצָת מְעַט. נַגִּיד {price}?", "{offer} is a bit little. Let's say {price}?"],
          ["{offer}? סַבְלָנוּת, סַבְלָנוּת. {price}, וְאֶתֵּן לְךָ קְצָת זַעְתָּר.", "{offer}? Patience, patience. {price}, and I'll add a little za'atar.", "{offer}? סַבְלָנוּת, סַבְלָנוּת. {price}, וְאֶתֵּן לָךְ קְצָת זַעְתָּר."]
        ],
        accept: [
          ["{offer}? טוֹב, בְּנִי. שֶׁיִּהְיֶה לִבְרִיאוּת.", "{offer}? Okay, my son. To your health.", "{offer}? טוֹב, בִּתִּי. שֶׁיִּהְיֶה לִבְרִיאוּת."],
          ["נוּ, {offer}. אֵיךְ אֶפְשָׁר לְסָרֵב לְחִיּוּךְ כָּזֶה?", "Well, {offer}. How can I say no to a smile like that?"],
          ["{offer}, בְּסֵדֶר. הַשֵּׁם יִשְׁמֹר אוֹתְךָ.", "{offer}, fine. God bless you.", "{offer}, בְּסֵדֶר. הַשֵּׁם יִשְׁמֹר אוֹתָךְ."]
        ],
        final: [
          ["{price}, בְּנִי. יוֹתֵר מִזֶּה אֲנִי לֹא יָכוֹל לָרֶדֶת.", "{price}, my son. I can't go down any more than that.", "{price}, בִּתִּי. יוֹתֵר מִזֶּה אֲנִי לֹא יָכוֹל לָרֶדֶת."],
          ["{price}. זֶה מְחִיר שֶׁל סַבָּא, לֹא שֶׁל סוֹחֵר.", "{price}. That's a grandpa's price, not a merchant's."]
        ],
        refuse: [
          ["לֹא, בְּנִי. אֲבָל הַתֵּה עָלַי.", "No, my son. But the tea's on me.", "לֹא, בִּתִּי. אֲבָל הַתֵּה עָלַי."],
          ["אוּלַי פַּעַם אַחֶרֶת. אֲנִי לֹא כּוֹעֵס.", "Maybe another time. I'm not angry."]
        ],
        insult: [
          ["{offer}? בְּנִי, בִּשְׁבִיל זֶה אֲפִילוּ הֶחָתוּל לֹא יָבוֹא.", "{offer}? My son, for that not even the cat would come.", "{offer}? בִּתִּי, בִּשְׁבִיל זֶה אֲפִילוּ הֶחָתוּל לֹא יָבוֹא."],
          ["אוֹי וַאֲבוֹי. {offer}? סַבְתָּא שֶׁלִּי הָיְתָה מִתְעַלֶּפֶת.", "Oh dear. {offer}? My grandmother would have fainted."]
        ],
        confused: [
          ["סְלִיחָה, הָאָזְנַיִם שֶׁלִּי זְקֵנוֹת. עוֹד פַּעַם, לְאַט?", "Sorry, my ears are old. Again, slowly?"],
          ["מָה אָמַרְתָּ, בְּנִי? לֹא שָׁמַעְתִּי.", "What did you say, my son? I didn't hear.", "מָה אָמַרְתְּ, בִּתִּי? לֹא שָׁמַעְתִּי."]
        ],
        thanks: [
          ["תּוֹדָה, בְּנִי. בְּתֵאָבוֹן, וּבְרִיאוּת.", "Thank you, my son. Enjoy, and good health.", "תּוֹדָה, בִּתִּי. בְּתֵאָבוֹן, וּבְרִיאוּת."],
          ["תְּבַשֵּׁל מַשֶּׁהוּ טָעִים וְתִזְכֹּר אוֹתִי.", "Cook something tasty and remember me.", "תְּבַשְּׁלִי מַשֶּׁהוּ טָעִים וְתִזְכְּרִי אוֹתִי."],
          ["תּוֹדָה רַבָּה. כָּל טוּב לְךָ.", "Thank you very much. All the best to you.", "תּוֹדָה רַבָּה. כָּל טוּב לָךְ."]
        ],
        bye: [
          ["לֵךְ לְשָׁלוֹם, בְּנִי.", "Go in peace, my son.", "לְכִי לְשָׁלוֹם, בִּתִּי."],
          ["לְהִתְרָאוֹת. הַתֵּה יְחַכֶּה לְךָ.", "Goodbye. The tea will be waiting for you.", "לְהִתְרָאוֹת. הַתֵּה יְחַכֶּה לָךְ."],
          ["שָׁלוֹם, וּשְׁמֹר עַל עַצְמְךָ.", "Goodbye, and take care of yourself.", "שָׁלוֹם, וְשִׁמְרִי עַל עַצְמֵךְ."]
        ],
        chat: [
          ["בָּאתִי מִבַּגְדָּד כְּשֶׁהָיִיתִי יֶלֶד קָטָן.", "I came from Baghdad when I was a little boy."],
          ["זַעְתַּר עִם שֶׁמֶן זַיִת וּפִתָּה, זֶה כָּל מָה שֶׁצָּרִיךְ.", "Za'atar with olive oil and pita, that's all you need."],
          ["הֵל בַּקָּפֶה, זֶה הַסּוֹד שֶׁל הַבֹּקֶר.", "Cardamom in the coffee, that's the secret of the morning."],
          ["כֻּרְכּוּם צוֹבֵעַ הַכֹּל בְּצָהֹב. גַּם אֶת הַיָּדַיִם!", "Turmeric dyes everything yellow. Even your hands!"],
          ["פַּפְּרִיקָה לְשַׁקְשׁוּקָה, בַּהָרָט לְבָשָׂר. תִּרְשֹׁם!", "Paprika for shakshuka, baharat for meat. Write it down!", "פַּפְּרִיקָה לְשַׁקְשׁוּקָה, בַּהָרָט לְבָשָׂר. תִּרְשְׁמִי!"],
          ["סַבְלָנוּת, בְּנִי, הִיא הַתַּבְלִין הֲכִי חָשׁוּב.", "Patience, my son, is the most important spice.", "סַבְלָנוּת, בִּתִּי, הִיא הַתַּבְלִין הֲכִי חָשׁוּב."]
        ]
      } },

    // ───────────── market: sweets ─────────────
    { id: "sweets", name: ["שׁוּלָה", "Shula"], stall: ["הַמְּתוּקִים שֶׁל שׁוּלָה", "Shula's Sweets"],
      look: { g: "f", age: "adult", skin: "s4", hair: "bun", hairColor: "black", beard: "none", hat: "tichel", glasses: false, shirt: "#8e3b8a", apron: "#f7c6d9", extra: "earrings" },
      awning: ["#e07a9c", "#fff1e0"],
      style: "flatterer",
      markup: 1.4, floor: 0.85, give: 0.5, patience: 4, touchy: 0.5,
      lines: {
        hello: [
          ["אַהֲלָן, נְשָׁמָה! בּוֹא, תִּטְעַם חַלְוָה!", "Hi, sweetheart! Come, taste some halva!", "אַהֲלָן, נְשָׁמָה! בּוֹאִי, תִּטְעֲמִי חַלְוָה!"],
          ["אֵיזֶה יֹפִי שֶׁבָּאתָ! הַיּוֹם יֵשׁ רוּגָלָךְ חַם!", "How lovely that you came! Today there's warm rugelach!", "אֵיזֶה יֹפִי שֶׁבָּאת! הַיּוֹם יֵשׁ רוּגָלָךְ חַם!"],
          ["וַאי, אֵיזֶה חָמוּד! מִי אִמָּא שֶׁלְּךָ?", "Wow, how cute! Who's your mother?", "וַאי, אֵיזוֹ חֲמוּדָה! מִי אִמָּא שֶׁלָּךְ?"]
        ],
        price: [
          ["{item}? בִּשְׁבִילְךָ, מֹתֶק, רַק {price}.", "{item}? For you, sweetie, only {price}.", "{item}? בִּשְׁבִילֵךְ, מֹתֶק, רַק {price}."],
          ["{price}, נְשָׁמָה. וְזֶה מָתוֹק כְּמוֹךָ!", "{price}, sweetheart. And it's as sweet as you!", "{price}, נְשָׁמָה. וְזֶה מָתוֹק כְּמוֹךְ!"],
          ["זֶה? {price}. אֵין כָּמוֹהוּ בְּכָל הַשּׁוּק!", "This? {price}. Nothing like it in the whole market!"]
        ],
        counter: [
          ["{offer}? אוֹי, אַתָּה מָתוֹק, אֲבָל לֹא. {price}.", "{offer}? Oh, you're sweet, but no. {price}.", "{offer}? אוֹי, אַתְּ מְתוּקָה, אֲבָל לֹא. {price}."],
          ["{offer}? כַּפָּרָה עָלֶיךָ... {price}, וְזֶהוּ.", "{offer}? Oh, darling... {price}, and that's it.", "{offer}? כַּפָּרָה עָלַיִךְ... {price}, וְזֶהוּ."],
          ["{offer}? נְשָׁמָה, הַחֶמְאָה יְקָרָה הַיּוֹם! {price}.", "{offer}? Sweetheart, butter is expensive these days! {price}."]
        ],
        accept: [
          ["{offer}? בִּשְׁבִיל עֵינַיִם יָפוֹת כָּאֵלֶּה, סָגַרְנוּ!", "{offer}? For such beautiful eyes, deal!"],
          ["טוֹב, {offer}, כַּפָּרָה. וְעוֹד חֲתִיכָה בְּמַתָּנָה!", "Okay, {offer}, darling. And another piece for free!"],
          ["יַאלְלָה, {offer}. רַק כִּי אֲנִי אוֹהֶבֶת אוֹתְךָ!", "Yalla, {offer}. Only because I love you!", "יַאלְלָה, {offer}. רַק כִּי אֲנִי אוֹהֶבֶת אוֹתָךְ!"]
        ],
        final: [
          ["{price}, מֹתֶק. פָּחוֹת מִזֶּה אֲנִי מַפְסִידָה.", "{price}, sweetie. Any lower and I lose money."],
          ["{price}, נְשָׁמָה. מִלָּה שֶׁל {name}!", "{price}, sweetheart. {name}'s word!"]
        ],
        refuse: [
          ["לֹא, כַּפָּרָה, אֲבָל קַח טְעִימָה בְּחִנָּם.", "No, darling, but take a free taste.", "לֹא, כַּפָּרָה, אֲבָל קְחִי טְעִימָה בְּחִנָּם."],
          ["אוֹי, לֹא הַיּוֹם, מֹתֶק. תָּבוֹא מָחָר?", "Oh, not today, sweetie. Come tomorrow?", "אוֹי, לֹא הַיּוֹם, מֹתֶק. תָּבוֹאִי מָחָר?"]
        ],
        insult: [
          ["{offer}?! מָה אֲנִי, סַבְתָּא שֶׁלְּךָ? גַּם הִיא לֹא הָיְתָה נוֹתֶנֶת!", "{offer}?! What am I, your grandma? Even she wouldn't give it to you!", "{offer}?! מָה אֲנִי, סַבְתָּא שֶׁלָּךְ? גַּם הִיא לֹא הָיְתָה נוֹתֶנֶת!"],
          ["{offer}? וַאי וַאי וַאי, אַתָּה רוֹצֶה שֶׁאֶבְכֶּה?", "{offer}? Oh my oh my, do you want me to cry?", "{offer}? וַאי וַאי וַאי, אַתְּ רוֹצָה שֶׁאֶבְכֶּה?"]
        ],
        confused: [
          ["מָה, נְשָׁמָה? לֹא הֵבַנְתִּי.", "What, sweetheart? I didn't get it."],
          ["אוֹי, אֲנִי לֹא מְבִינָה. תַּגִּיד עוֹד פַּעַם?", "Oh, I don't understand. Say it again?", "אוֹי, אֲנִי לֹא מְבִינָה. תַּגִּידִי עוֹד פַּעַם?"]
        ],
        thanks: [
          ["תּוֹדָה, נְשָׁמָה! שֶׁיִּהְיֶה לְךָ שָׁבוּעַ מָתוֹק!", "Thanks, sweetheart! Have a sweet week!", "תּוֹדָה, נְשָׁמָה! שֶׁיִּהְיֶה לָךְ שָׁבוּעַ מָתוֹק!"],
          ["בְּתֵאָבוֹן, מֹתֶק! תְּחַלֵּק גַּם לַחֲבֵרִים.", "Enjoy, sweetie! Share with your friends too.", "בְּתֵאָבוֹן, מֹתֶק! תְּחַלְּקִי גַּם לַחֲבֵרוֹת."],
          ["תּוֹדָה, כַּפָּרָה! אַתָּה הַלָּקוֹחַ הֲכִי טוֹב שֶׁלִּי.", "Thanks, darling! You're my best customer.", "תּוֹדָה, כַּפָּרָה! אַתְּ הַלְּקוֹחָה הֲכִי טוֹבָה שֶׁלִּי."]
        ],
        bye: [
          ["בַּיי, נְשָׁמָה! אַל תֹּאכַל הַכֹּל בַּדֶּרֶךְ!", "Bye, sweetheart! Don't eat it all on the way!", "בַּיי, נְשָׁמָה! אַל תֹּאכְלִי הַכֹּל בַּדֶּרֶךְ!"],
          ["לְהִתְרָאוֹת, מֹתֶק! נְשִׁיקוֹת לְאִמָּא!", "See you, sweetie! Kisses to your mom!"],
          ["כְּבָר הוֹלֵךְ? חֲבָל! תַּחֲזֹר מַהֵר!", "Leaving already? Too bad! Come back soon!", "כְּבָר הוֹלֶכֶת? חֲבָל! תַּחַזְרִי מַהֵר!"]
        ],
        chat: [
          ["אֶת הָרוּגָלָךְ אֲנִי אוֹפָה מֵאַרְבַּע בַּבֹּקֶר.", "I bake the rugelach from four in the morning."],
          ["בַּמִּימוּנָה אֲנִי עוֹשָׂה מוּפְלֵטָה לְכָל הַשְּׁכוּנָה!", "On Mimouna I make mufleta for the whole neighborhood!"],
          ["חַלְוָה עוֹשִׂים מִטְּחִינָה וְסֻכָּר. זֶהוּ!", "Halva is made from tahini and sugar. That's it!"],
          ["הַתְּמָרִים מַגִּיעִים מִבִּקְעַת הַיַּרְדֵּן. מֶג׳הוּל!", "The dates come from the Jordan Valley. Medjool!"],
          ["אִמָּא שֶׁלִּי בָּאָה מִמָּרוֹקוֹ, וְכָל הַמַּתְכּוֹנִים אִתָּהּ.", "My mother came from Morocco, and all the recipes came with her."],
          ["סֻכָּר? מָה זֶה סֻכָּר? זֶה אַהֲבָה!", "Sugar? What's sugar? It's love!"]
        ]
      } },

    // ───────────── market: deli ─────────────
    { id: "deli", name: ["עוּזִי", "Uzi"], stall: ["זֵיתִים וַחֲמוּצִים עוּזִי", "Uzi's Olives & Pickles"],
      look: { g: "m", age: "adult", skin: "s3", hair: "bald", hairColor: "black", beard: "mustache", hat: "none", glasses: false, shirt: "#4a5568", apron: "#f0f0f0", extra: "pencil" },
      awning: ["#5b8c3a", "#f5f0dc"],
      style: "grumpy",
      markup: 1.3, floor: 0.9, give: 0.3, patience: 3, touchy: 0.6,
      lines: {
        hello: [
          ["כֵּן? מָה אַתָּה רוֹצֶה?", "Yes? What do you want?", "כֵּן? מָה אַתְּ רוֹצָה?"],
          ["נוּ, בּוֹא, אַל תַּעֲמֹד בָּאֶמְצַע.", "Well, come on, don't stand in the middle.", "נוּ, בּוֹאִי, אַל תַּעַמְדִי בָּאֶמְצַע."],
          ["שָׁלוֹם. זֵיתִים, חֲמוּצִים, גְּבִינָה. תִּבְחַר.", "Hello. Olives, pickles, cheese. Choose.", "שָׁלוֹם. זֵיתִים, חֲמוּצִים, גְּבִינָה. תִּבְחֲרִי."]
        ],
        price: [
          ["{item}? {price}. כָּתוּב עַל הַשֶּׁלֶט.", "{item}? {price}. It's written on the sign."],
          ["{price}. רוֹצֶה אוֹ לֹא?", "{price}. Want it or not?", "{price}. רוֹצָה אוֹ לֹא?"],
          ["זֶה {price}. וְאַל תִּגַּע בַּזֵּיתִים!", "That's {price}. And don't touch the olives!", "זֶה {price}. וְאַל תִּגְּעִי בַּזֵּיתִים!"]
        ],
        counter: [
          ["{offer}? לֹא. {price}.", "{offer}? No. {price}."],
          ["מָה {offer}? {price}. אֲנִי לֹא פֹּה בִּשְׁבִיל לְהִתְוַכֵּחַ.", "What, {offer}? {price}. I'm not here to argue."],
          ["{offer}... אוּף. {price}, וְדַי.", "{offer}... ugh. {price}, and enough."]
        ],
        accept: [
          ["אוּף. {offer}. קַח וְלֵךְ.", "Ugh. {offer}. Take it and go.", "אוּף. {offer}. קְחִי וּלְכִי."],
          ["{offer}. טוֹב. אַל תְּסַפֵּר לְאַף אֶחָד.", "{offer}. Fine. Don't tell anyone.", "{offer}. טוֹב. אַל תְּסַפְּרִי לְאַף אֶחָד."],
          ["נוּ, {offer}. אֲנִי כְּבָר עָיֵף מִמְּךָ.", "Well, {offer}. You've worn me out.", "נוּ, {offer}. אֲנִי כְּבָר עָיֵף מִמֵּךְ."]
        ],
        final: [
          ["{price}. נְקֻדָּה.", "{price}. Period."],
          ["{price}. לֹא אֲגוֹרָה פָּחוֹת.", "{price}. Not one agora less."]
        ],
        refuse: [
          ["לֹא. הַבָּא בַּתּוֹר!", "No. Next in line!"],
          ["אֵין עִסְקָה. יֵשׁ פֹּה תּוֹר, אַתָּה יוֹדֵעַ.", "No deal. There's a line here, you know.", "אֵין עִסְקָה. יֵשׁ פֹּה תּוֹר, אַתְּ יוֹדַעַת."]
        ],
        insult: [
          ["{offer}?! בִּשְׁבִיל זֶה תִּקְנֶה מְלָפְפוֹן אֶחָד.", "{offer}?! For that you can buy one cucumber.", "{offer}?! בִּשְׁבִיל זֶה תִּקְנִי מְלָפְפוֹן אֶחָד."],
          ["{offer}? אַתָּה צוֹחֵק עָלַי? אֲנִי לֹא צוֹחֵק.", "{offer}? Are you kidding me? I'm not laughing.", "{offer}? אַתְּ צוֹחֶקֶת עָלַי? אֲנִי לֹא צוֹחֵק."]
        ],
        confused: [
          ["מָה? דַּבֵּר בָּרוּר.", "What? Speak clearly.", "מָה? דַּבְּרִי בָּרוּר."],
          ["לֹא הֵבַנְתִּי. וְאֵין לִי כֹּחַ לְנַחֵשׁ.", "Didn't get it. And I've got no energy to guess."]
        ],
        thanks: [
          ["תּוֹדָה. וְשַׁבָּת שָׁלוֹם, נוּ.", "Thanks. And Shabbat shalom, I guess."],
          ["טוֹב. בְּתֵאָבוֹן. הַזֵּיתִים מְצֻיָּנִים, תִּרְאֶה.", "Okay. Enjoy. The olives are excellent, you'll see.", "טוֹב. בְּתֵאָבוֹן. הַזֵּיתִים מְצֻיָּנִים, תִּרְאִי."],
          ["תּוֹדָה. תִּזְכֹּר: הַחֲמוּצִים בַּמְּקָרֵר!", "Thanks. Remember: pickles go in the fridge!", "תּוֹדָה. תִּזְכְּרִי: הַחֲמוּצִים בַּמְּקָרֵר!"]
        ],
        bye: [
          ["כֵּן, כֵּן. בַּיי.", "Yeah, yeah. Bye."],
          ["לְהִתְרָאוֹת. אַל תַּחְסֹם אֶת הַמַּעֲבָר.", "See you. Don't block the aisle.", "לְהִתְרָאוֹת. אַל תַּחְסְמִי אֶת הַמַּעֲבָר."],
          ["יַאלְלָה, שָׁלוֹם. אוּלַי תַּחֲזֹר.", "Yalla, bye. Maybe you'll come back.", "יַאלְלָה, שָׁלוֹם. אוּלַי תַּחַזְרִי."]
        ],
        chat: [
          ["שְׁלוֹשִׁים שָׁנָה אֲנִי מוֹכֵר זֵיתִים. אַף פַּעַם לֹא חֻפְשָׁה.", "Thirty years I've sold olives. Never a vacation."],
          ["הַזֵּיתִים הָאֵלֶּה מֵהַגָּלִיל. הֲכִי טוֹבִים בָּעוֹלָם. וְזֶהוּ.", "These olives are from the Galilee. Best in the world. That's it."],
          ["הַתַּיָּרִים מְצַלְּמִים אֶת הַחֲמוּצִים. מָה יֵשׁ לְצַלֵּם?", "Tourists photograph the pickles. What's there to photograph?"],
          ["חוּמוּס טוֹב? רַק עִם הַרְבֵּה טְחִינָה. אַל תִּתְוַכֵּחַ.", "Good hummus? Only with lots of tahini. Don't argue.", "חוּמוּס טוֹב? רַק עִם הַרְבֵּה טְחִינָה. אַל תִּתְוַכְּחִי."],
          ["חַם הַיּוֹם. תָּמִיד חַם. יְרוּשָׁלַיִם.", "Hot today. Always hot. Jerusalem."],
          ["הַגְּבִינָה הַבֻּלְגָּרִית הַזֹּאת? מְלוּחָה, כְּמוֹ הַחַיִּים.", "This Bulgarian cheese? Salty, like life."]
        ]
      } },

    // ───────────── market: jewelry ─────────────
    { id: "jewelry", name: ["נָטַשָׁה", "Natasha"], stall: ["כֶּסֶף נָטַשָׁה", "Natasha Silver"],
      look: { g: "f", age: "adult", skin: "s1", hair: "ponytail", hairColor: "blond", beard: "none", hat: "none", glasses: true, shirt: "#1f2a44", apron: null, extra: "earrings" },
      awning: ["#2c3e50", "#d9d9d9"],
      style: "stubborn",
      markup: 1.35, floor: 0.93, give: 0.25, patience: 4, touchy: 0.6,
      lines: {
        hello: [
          ["שָׁלוֹם. כֶּסֶף תְּשַׁע מֵאוֹת עֶשְׂרִים וְחָמֵשׁ. רַק אֵיכוּת.", "Hello. 925 silver. Only quality."],
          ["שָׁלוֹם. אַתָּה מְחַפֵּשׂ מַתָּנָה?", "Hello. Are you looking for a gift?", "שָׁלוֹם. אַתְּ מְחַפֶּשֶׂת מַתָּנָה?"],
          ["בּוֹא, תִּסְתַּכֵּל. אֲבָל בָּעֵינַיִם, לֹא בַּיָּדַיִם.", "Come, look. But with your eyes, not your hands.", "בּוֹאִי, תִּסְתַּכְּלִי. אֲבָל בָּעֵינַיִם, לֹא בַּיָּדַיִם."]
        ],
        price: [
          ["{item}? {price}. עֲבוֹדַת יָד.", "{item}? {price}. Handmade."],
          ["{price}. אֲנִי עוֹשָׂה כָּל אֶחָד בְּעַצְמִי.", "{price}. I make every one myself."],
          ["זֶה {price}. אֶבֶן אֲמִתִּית, לֹא פְּלַסְטִיק.", "That's {price}. Real stone, not plastic."]
        ],
        counter: [
          ["{offer}? לֹא. {price}. זֶה כֶּסֶף אֲמִתִּי.", "{offer}? No. {price}. It's real silver."],
          ["{offer}? כֶּסֶף לֹא נוֹפֵל מֵהַשָּׁמַיִם. {price}.", "{offer}? Silver doesn't fall from the sky. {price}."],
          ["{offer}? אֲנִי יְכוֹלָה לַעֲשׂוֹת לְךָ {price}.", "{offer}? I can do {price} for you.", "{offer}? אֲנִי יְכוֹלָה לַעֲשׂוֹת לָךְ {price}."]
        ],
        accept: [
          ["{offer}. טוֹב. אֲבָל רַק הַפַּעַם.", "{offer}. Fine. But only this once."],
          ["נוּ, {offer}. אַתָּה עַקְשָׁן כְּמוֹ אִמָּא שֶׁלִּי.", "Well, {offer}. You're as stubborn as my mother.", "נוּ, {offer}. אַתְּ עַקְשָׁנִית כְּמוֹ אִמָּא שֶׁלִּי."],
          ["{offer}. מַגִּיעַ לְךָ. יֵשׁ לְךָ טַעַם טוֹב.", "{offer}. You deserve it. You have good taste.", "{offer}. מַגִּיעַ לָךְ. יֵשׁ לָךְ טַעַם טוֹב."]
        ],
        final: [
          ["{price}. אֲנִי לֹא זָזָה.", "{price}. I'm not budging."],
          ["{price}, וְזֶה סוֹפִי. כֶּסֶף זֶה כֶּסֶף.", "{price}, and that's final. Silver is silver."]
        ],
        refuse: [
          ["לֹא. אֲנִי לֹא מוֹכֶרֶת אֶת הָעֲבוֹדָה שֶׁלִּי בְּזוֹל.", "No. I don't sell my work cheap."],
          ["לֹא מַתְאִים. אוּלַי פַּעַם אַחֶרֶת.", "Doesn't work for me. Maybe another time."]
        ],
        insult: [
          ["{offer}? בִּשְׁבִיל זֶה תִּקְנֶה שַׁרְשֶׁרֶת פְּלַסְטִיק בַּקִּיּוֹסְק.", "{offer}? For that, buy a plastic necklace at the kiosk.", "{offer}? בִּשְׁבִיל זֶה תִּקְנִי שַׁרְשֶׁרֶת פְּלַסְטִיק בַּקִּיּוֹסְק."],
          ["{offer}?! אֲנִי צְרִיכָה לָשֶׁבֶת רֶגַע.", "{offer}?! I need to sit down for a moment."]
        ],
        confused: [
          ["סְלִיחָה? לֹא הֵבַנְתִּי אוֹתְךָ.", "Sorry? I didn't understand you.", "סְלִיחָה? לֹא הֵבַנְתִּי אוֹתָךְ."],
          ["מָה? תְּדַבֵּר לְאַט, בְּבַקָּשָׁה.", "What? Speak slowly, please.", "מָה? תְּדַבְּרִי לְאַט, בְּבַקָּשָׁה."]
        ],
        thanks: [
          ["תּוֹדָה. תִּלְבַּשׁ אֶת זֶה בְּשִׂמְחָה.", "Thank you. Wear it with joy.", "תּוֹדָה. תִּלְבְּשִׁי אֶת זֶה בְּשִׂמְחָה."],
          ["תִּתְחַדֵּשׁ. לָזֶה יֵשׁ אַחֲרָיוּת לְכָל הַחַיִּים.", "Enjoy it. It comes with a lifetime guarantee.", "תִּתְחַדְּשִׁי. לָזֶה יֵשׁ אַחֲרָיוּת לְכָל הַחַיִּים."],
          ["תּוֹדָה. רוֹצֶה קֻפְסָה לְמַתָּנָה?", "Thanks. Want a gift box?", "תּוֹדָה. רוֹצָה קֻפְסָה לְמַתָּנָה?"]
        ],
        bye: [
          ["לְהִתְרָאוֹת. וְאַל תִּשְׁכַּח: רַק כֶּסֶף אֲמִתִּי.", "Goodbye. And don't forget: only real silver.", "לְהִתְרָאוֹת. וְאַל תִּשְׁכְּחִי: רַק כֶּסֶף אֲמִתִּי."],
          ["שָׁלוֹם. יוֹם טוֹב.", "Goodbye. Have a good day."],
          ["לְהִתְרָאוֹת. הַטַּבַּעַת תְּחַכֶּה.", "Goodbye. The ring will wait."]
        ],
        chat: [
          ["עָלִיתִי מִסַּנְקְט פֶּטֶרְבּוּרְג לִפְנֵי עֶשְׂרִים שָׁנָה.", "I made aliyah from Saint Petersburg twenty years ago."],
          ["אֶבֶן אֵילַת יֵשׁ רַק בָּאֵזוֹר שֶׁל אֵילַת. הַמִּכְרוֹת סְגוּרִים הַיּוֹם.", "Eilat stone only comes from around Eilat. The mines are closed today."],
          ["תְּשַׁע מֵאוֹת עֶשְׂרִים וְחָמֵשׁ, זֶה אוֹמֵר כֶּסֶף אֲמִתִּי.", "925 means real silver."],
          ["אֲנִי לֹא אוֹהֶבֶת לְהִתְמַקֵּחַ. אֲבָל אֲנִי יוֹדַעַת אֵיךְ.", "I don't like haggling. But I know how."],
          ["הַתֵּימָנִים עוֹשִׂים פִילִיגְרָן מֻפְלָא. לָמַדְתִּי מֵהֶם.", "Yemenite silversmiths make amazing filigree. I learned from them."]
        ]
      } },

    // ───────────── market: crafts ─────────────
    { id: "crafts", name: ["הָגוֹפּ", "Hagop"], stall: ["קֵרָמִיקָה אַרְמֶנִית הָגוֹפּ", "Hagop's Armenian Ceramics"],
      look: { g: "m", age: "old", skin: "s2", hair: "short", hairColor: "gray", beard: "mustache", hat: "flatcap", glasses: false, shirt: "#1d4e89", apron: "#f2e8cf", extra: "none" },
      awning: ["#1d6fa3", "#f7f1e1"],
      style: "stubborn",
      markup: 1.25, floor: 0.95, give: 0.25, patience: 3, touchy: 0.55,
      lines: {
        hello: [
          ["בָּרוּךְ הַבָּא. הַכֹּל פֹּה מְצֻיָּר בַּיָּד.", "Welcome. Everything here is hand-painted.", "בְּרוּכָה הַבָּאָה. הַכֹּל פֹּה מְצֻיָּר בַּיָּד."],
          ["שָׁלוֹם, יְדִידִי. תִּרְאֶה אֶת הַצְּבָעִים.", "Hello, my friend. Look at the colors.", "שָׁלוֹם, יְדִידָתִי. תִּרְאִי אֶת הַצְּבָעִים."],
          ["בּוֹא, בּוֹא. קֵרָמִיקָה אַרְמֶנִית, כְּמוֹ פַּעַם.", "Come, come. Armenian ceramics, like in the old days.", "בּוֹאִי, בּוֹאִי. קֵרָמִיקָה אַרְמֶנִית, כְּמוֹ פַּעַם."]
        ],
        price: [
          ["{item}? {price}. הַבַּת שֶׁלִּי צִיְּרָה אֶת זֶה.", "{item}? {price}. My daughter painted this."],
          ["{price}. שְׁלוֹשָׁה יָמִים שֶׁל עֲבוֹדָה.", "{price}. Three days of work."],
          ["זֶה {price}. אֵין עוֹד אֶחָד כָּזֶה.", "That's {price}. There's no other one like it."]
        ],
        counter: [
          ["{offer}? לֹא, יְדִידִי. {price}. זוֹ אָמָּנוּת.", "{offer}? No, my friend. {price}. This is art.", "{offer}? לֹא, יְדִידָתִי. {price}. זוֹ אָמָּנוּת."],
          ["{offer}? הַצֶּבַע לְבַד עוֹלֶה יוֹתֵר. {price}.", "{offer}? The paint alone costs more. {price}."],
          ["{offer}? אֲנִי לֹא אוֹהֵב לְהִתְמַקֵּחַ. {price}.", "{offer}? I don't like to haggle. {price}."]
        ],
        accept: [
          ["{offer}... טוֹב. כִּי יֵשׁ לְךָ עַיִן טוֹבָה.", "{offer}... okay. Because you have a good eye.", "{offer}... טוֹב. כִּי יֵשׁ לָךְ עַיִן טוֹבָה."],
          ["נוּ, {offer}. אֲבָל תִּשְׁמֹר עַל זֶה יָפֶה.", "Well, {offer}. But take good care of it.", "נוּ, {offer}. אֲבָל תִּשְׁמְרִי עַל זֶה יָפֶה."],
          ["{offer}. בְּסֵדֶר. סַבָּא שֶׁלִּי הָיָה כּוֹעֵס, אֲבָל בְּסֵדֶר.", "{offer}. Okay. My grandfather would be angry, but okay."]
        ],
        final: [
          ["{price}. זֶה הַמְּחִיר, יְדִידִי.", "{price}. That's the price, my friend.", "{price}. זֶה הַמְּחִיר, יְדִידָתִי."],
          ["{price}, וְלֹא פָּחוֹת. מֵאָה שָׁנָה אֲנַחְנוּ פֹּה.", "{price}, not less. We've been here a hundred years."]
        ],
        refuse: [
          ["לֹא. אֲנִי מַעֲדִיף לְהַשְׁאִיר אֶת זֶה עַל הַמַּדָּף.", "No. I'd rather leave it on the shelf."],
          ["אֵין עִסְקָה. אֲבָל תָּמִיד מֻתָּר לְהִסְתַּכֵּל.", "No deal. But you're always welcome to look."]
        ],
        insult: [
          ["{offer}? זֶה לֹא מִסִּין, יְדִידִי. זֶה מִירוּשָׁלַיִם.", "{offer}? This isn't from China, my friend. It's from Jerusalem.", "{offer}? זֶה לֹא מִסִּין, יְדִידָתִי. זֶה מִירוּשָׁלַיִם."],
          ["{offer}?! אִם סַבְתָּא שֶׁלִּי הָיְתָה שׁוֹמַעַת...", "{offer}?! If my grandmother heard that..."]
        ],
        confused: [
          ["סְלִיחָה, לֹא הֵבַנְתִּי. עוֹד פַּעַם?", "Sorry, I didn't understand. Once more?"],
          ["מָה? הָעִבְרִית שֶׁלִּי טוֹבָה, אֲבָל אֶת זֶה לֹא הֵבַנְתִּי.", "What? My Hebrew is good, but that I didn't get."]
        ],
        thanks: [
          ["תּוֹדָה. זֶה יָבִיא לְךָ מַזָּל.", "Thank you. It'll bring you luck.", "תּוֹדָה. זֶה יָבִיא לָךְ מַזָּל."],
          ["תִּתְחַדֵּשׁ. תִּזָּהֵר, זֶה שָׁבִיר!", "Enjoy it. Careful, it's fragile!", "תִּתְחַדְּשִׁי. תִּזָּהֲרִי, זֶה שָׁבִיר!"],
          ["תּוֹדָה רַבָּה. אֲנִי עוֹטֵף לְךָ בְּעִתּוֹן.", "Thank you very much. I'll wrap it in newspaper for you.", "תּוֹדָה רַבָּה. אֲנִי עוֹטֵף לָךְ בְּעִתּוֹן."]
        ],
        bye: [
          ["לְהִתְרָאוֹת. תְּבַקֵּר בָּרֹבַע הָאַרְמֶנִי!", "Goodbye. Visit the Armenian Quarter!", "לְהִתְרָאוֹת. תְּבַקְּרִי בָּרֹבַע הָאַרְמֶנִי!"],
          ["שָׁלוֹם, יְדִידִי.", "Goodbye, my friend.", "שָׁלוֹם, יְדִידָתִי."],
          ["לֵךְ לְשָׁלוֹם. וְתָבוֹא שׁוּב.", "Go in peace. And come again.", "לְכִי לְשָׁלוֹם. וְתָבוֹאִי שׁוּב."]
        ],
        chat: [
          ["הַמִּשְׁפָּחָה שֶׁלִּי בִּירוּשָׁלַיִם כְּבָר מֵאָה שָׁנָה.", "My family has been in Jerusalem for a hundred years."],
          ["הָאַרְמֶנִים הֵבִיאוּ אֶת הַקֵּרָמִיקָה הַזֹּאת לִירוּשָׁלַיִם.", "The Armenians brought this kind of ceramics to Jerusalem."],
          ["כָּחֹל, טוּרְקִיז, לָבָן. אֵלֶּה הַצְּבָעִים שֶׁלָּנוּ.", "Blue, turquoise, white. These are our colors."],
          ["רִמּוֹן עַל צַלַּחַת, זֶה סִימָן לִבְרָכָה.", "A pomegranate on a plate is a sign of blessing."],
          ["חַמְסָה? הִיא שׁוֹמֶרֶת עַל הַבַּיִת מֵעַיִן הָרָע.", "A hamsa? It guards the home from the evil eye."],
          ["אֲנִי מְדַבֵּר אַרְמֶנִית, עִבְרִית, עֲרָבִית וְאַנְגְּלִית.", "I speak Armenian, Hebrew, Arabic and English."]
        ]
      } },

    // ───────────── market: flowers ─────────────
    { id: "flowers", name: ["גַּל", "Gal"], stall: ["הַפְּרָחִים שֶׁל גַּל", "Gal's Flowers"],
      look: { g: "f", age: "adult", skin: "s2", hair: "wavy", hairColor: "brown", beard: "none", hat: "beanie", glasses: false, shirt: "#9ccc65", apron: "#6d4c41", extra: "necklace" },
      awning: ["#7cb342", "#fff8e1"],
      style: "sleepy",
      markup: 1.2, floor: 0.8, give: 0.65, patience: 3, touchy: 0.35,
      lines: {
        hello: [
          ["אָה... הַיי. רוֹצֶה פְּרָחִים?", "Oh... hey. Want flowers?", "אָה... הַיי. רוֹצָה פְּרָחִים?"],
          ["בֹּקֶר טוֹב... אוֹ צָהֳרַיִם? לֹא מְשַׁנֶּה. הַיי.", "Good morning... or afternoon? Doesn't matter. Hi."],
          ["שָׁלוֹם... תָּרִיחַ, זֶה מַרְגִּיעַ.", "Hello... smell, it's calming.", "שָׁלוֹם... תָּרִיחִי, זֶה מַרְגִּיעַ."]
        ],
        price: [
          ["{item}? אֶמְ... {price}, נִדְמֶה לִי.", "{item}? Um... {price}, I think."],
          ["{price}. זֶה פּוֹרֵחַ כָּל כָּךְ יָפֶה...", "{price}. It's blooming so beautifully..."],
          ["זֶה? {price}. קָטַפְנוּ הַבֹּקֶר, מֻקְדָּם מִדַּי...", "This? {price}. We picked it this morning, way too early..."]
        ],
        counter: [
          ["{offer}? אֶמְ... אוּלַי {price}?", "{offer}? Um... maybe {price}?"],
          ["{offer}... אוּף, אֲנִי עֲיֵפָה. {price}, טוֹב?", "{offer}... ugh, I'm tired. {price}, okay?"],
          ["וַאלְלָה... {offer}? בּוֹא נַגִּיד {price}.", "Wallah... {offer}? Let's say {price}.", "וַאלְלָה... {offer}? בּוֹאִי נַגִּיד {price}."]
        ],
        accept: [
          ["{offer}? סַבָּבָה... קַח.", "{offer}? Cool... take it.", "{offer}? סַבָּבָה... קְחִי."],
          ["כֵּן, כֵּן, {offer}. הַכֹּל טוֹב.", "Yeah, yeah, {offer}. All good."],
          ["{offer}... יַאלְלָה, שֶׁיִּהְיֶה לַפְּרָחִים בַּיִת.", "{offer}... yalla, let the flowers have a home."]
        ],
        final: [
          ["{price}... זֶה הֲכִי נָמוּךְ. אֲנִי חוֹשֶׁבֶת.", "{price}... that's the lowest. I think."],
          ["{price}, וְאַחַר כָּךְ אֲנִי הוֹלֶכֶת לִישֹׁן.", "{price}, and after that I'm going to sleep."]
        ],
        refuse: [
          ["לֹא... אֵין לִי כֹּחַ לָזֶה עַכְשָׁו.", "No... I don't have the energy for this now."],
          ["אֶמְ, לֹא. אוּלַי מָחָר? אוֹ בַּשָּׁבוּעַ הַבָּא?", "Um, no. Maybe tomorrow? Or next week?"]
        ],
        insult: [
          ["{offer}? וַאי, זֶה הֵעִיר אוֹתִי.", "{offer}? Whoa, that woke me up."],
          ["{offer}?... אֲפִילוּ הַדְּבוֹרִים מְשַׁלְּמוֹת יוֹתֵר.", "{offer}?... Even the bees pay more."]
        ],
        confused: [
          ["מָה? סְלִיחָה, נִרְדַּמְתִּי לְרֶגַע.", "What? Sorry, I dozed off for a second."],
          ["הָא? לֹא הֵבַנְתִּי... תַּגִּיד שׁוּב?", "Huh? I didn't get it... say it again?", "הָא? לֹא הֵבַנְתִּי... תַּגִּידִי שׁוּב?"]
        ],
        thanks: [
          ["תּוֹדָה... אַל תִּשְׁכַּח לְהַשְׁקוֹת.", "Thanks... don't forget to water.", "תּוֹדָה... אַל תִּשְׁכְּחִי לְהַשְׁקוֹת."],
          ["סַבָּבָה. שַׁבָּת שָׁלוֹם, אוֹ מָה שֶׁהַיּוֹם.", "Cool. Shabbat shalom, or whatever day it is."],
          ["תּוֹדָה. פְּרָחִים זֶה שִׂמְחָה, אַתָּה יוֹדֵעַ?", "Thanks. Flowers are happiness, you know?", "תּוֹדָה. פְּרָחִים זֶה שִׂמְחָה, אַתְּ יוֹדַעַת?"]
        ],
        bye: [
          ["בַּיי... אֲנִי חוֹזֶרֶת לַכִּסֵּא שֶׁלִּי.", "Bye... I'm going back to my chair."],
          ["יַאלְלָה, בַּיי. תִּהְיֶה רָגוּעַ.", "Yalla, bye. Stay chill.", "יַאלְלָה, בַּיי. תִּהְיִי רְגוּעָה."],
          ["לַיְלָה טוֹב... אָה, זֶה עֲדַיִן יוֹם? בַּיי.", "Good night... oh, it's still daytime? Bye."]
        ],
        chat: [
          ["בְּיוֹם שִׁשִּׁי כֻּלָּם קוֹנִים פְּרָחִים לְשַׁבָּת. אֲנִי מֵתָה מֵעֲיֵפוּת.", "On Friday everyone buys flowers for Shabbat. I'm dead tired."],
          ["הַכַּלָּנִיּוֹת פּוֹרְחוֹת בַּדָּרוֹם בַּחֹרֶף. אָדֹם בְּכָל מָקוֹם.", "Anemones bloom in the south in winter. Red everywhere."],
          ["הַכַּלָּנִית הִיא הַפֶּרַח הַלְּאֻמִּי שֶׁל יִשְׂרָאֵל.", "The anemone is Israel's national flower."],
          ["אֲנִי קָמָה בְּאַרְבַּע לַשּׁוּק הַסִּיטוֹנָאִי. אַרְבַּע!", "I get up at four for the wholesale market. Four!"],
          ["עָצִיץ נַעֲנָע זֶה הֲכִי טוֹב. תֵּה עִם נַעֲנָע!", "A pot of mint is the best. Tea with mint!"],
          ["צַבָּר זֶה כְּמוֹ יִשְׂרְאֵלִים: קוֹצָנִי בַּחוּץ, מָתוֹק בִּפְנִים.", "A sabra cactus is like Israelis: prickly outside, sweet inside."]
        ]
      } },

    // ───────────── town: antiques ─────────────
    { id: "antiques", name: ["אַבּוּ סָלִים", "Abu Salim"], stall: ["עַתִּיקוֹת אַבּוּ סָלִים", "Abu Salim Antiquities"],
      look: { g: "m", age: "old", skin: "s4", hair: "short", hairColor: "gray", beard: "short", hat: "keffiyeh", glasses: true, shirt: "#e9e4d8", apron: null, extra: "none" },
      awning: ["#8b5e34", "#f0e2c0"],
      style: "tough",
      markup: 1.7, floor: 0.85, give: 0.3, patience: 5, touchy: 0.6,
      buys: ["coin", "antique"], buyPay: 0.5, swap: false,
      lines: {
        hello: [
          ["אַהְלָן וְסַהְלָן. שֵׁב, תִּשְׁתֶּה קָפֶה.", "Welcome, welcome. Sit, have a coffee.", "אַהְלָן וְסַהְלָן. שְׁבִי, תִּשְׁתִּי קָפֶה."],
          ["בּוֹא, בָּחוּר. פֹּה יֵשׁ הִיסְטוֹרְיָה, לֹא מַזְכָּרוֹת.", "Come, young man. Here there's history, not souvenirs.", "בּוֹאִי, בַּחוּרָה. פֹּה יֵשׁ הִיסְטוֹרְיָה, לֹא מַזְכָּרוֹת."],
          ["שָׁלוֹם. הַכֹּל פֹּה עִם תְּעוּדָה, הַכֹּל חֻקִּי.", "Hello. Everything here comes with a certificate, all legal."]
        ],
        price: [
          ["{item}? {price}. וְזֶה עִם תְּעוּדָה.", "{item}? {price}. And that's with a certificate."],
          ["{item}? הִיסְטוֹרְיָה בַּיָּד שֶׁלְּךָ. {price}.", "{item}? History in your hand. {price}.", "{item}? הִיסְטוֹרְיָה בַּיָּד שֶׁלָּךְ. {price}."],
          ["{price}. בְּמוּזֵיאוֹן זֶה הָיָה מֵאֲחוֹרֵי זְכוּכִית.", "{price}. In a museum this would be behind glass."]
        ],
        counter: [
          ["{offer}? לֹא, לֹא. {price}. זֶה לֹא שׁוּק יְרָקוֹת.", "{offer}? No, no. {price}. This isn't a vegetable market."],
          ["{offer}? אַתָּה יוֹדֵעַ כַּמָּה זֶה יָשָׁן? {price}.", "{offer}? Do you know how old this is? {price}.", "{offer}? אַתְּ יוֹדַעַת כַּמָּה זֶה יָשָׁן? {price}."],
          ["{offer}? שְׁתֵה עוֹד קָפֶה, וְתַחְשֹׁב. {price}.", "{offer}? Drink some more coffee, and think. {price}.", "{offer}? שְׁתִי עוֹד קָפֶה, וְתַחְשְׁבִי. {price}."]
        ],
        accept: [
          ["{offer}. טוֹב. אַתָּה סוֹחֵר קָשֶׁה, בָּחוּר.", "{offer}. Fine. You're a tough trader, young man.", "{offer}. טוֹב. אַתְּ סוֹחֶרֶת קָשָׁה, בַּחוּרָה."],
          ["וַאלְלָה, {offer}. מַגִּיעַ לְךָ, יֵשׁ לְךָ סַבְלָנוּת.", "Wallah, {offer}. You deserve it, you have patience.", "וַאלְלָה, {offer}. מַגִּיעַ לָךְ, יֵשׁ לָךְ סַבְלָנוּת."],
          ["{offer}. סָגַרְנוּ. אֲנִי כּוֹתֵב לְךָ קַבָּלָה וּתְעוּדָה.", "{offer}. Deal. I'll write you a receipt and a certificate.", "{offer}. סָגַרְנוּ. אֲנִי כּוֹתֵב לָךְ קַבָּלָה וּתְעוּדָה."]
        ],
        final: [
          ["{price}. אֲנִי לֹא יוֹרֵד יוֹתֵר. מִלָּה שֶׁל {name}.", "{price}. I won't go lower. {name}'s word."],
          ["{price}, וְזֶה מְחִיר שֶׁל חָבֵר.", "{price}, and that's a friend's price."]
        ],
        refuse: [
          ["לֹא. הִיסְטוֹרְיָה לֹא מוֹכְרִים בְּזוֹל.", "No. You don't sell history cheap."],
          ["אֵין עִסְקָה. אֲבָל הַקָּפֶה עֲדַיִן עָלַי.", "No deal. But the coffee's still on me."]
        ],
        insult: [
          ["{offer}? בִּשְׁבִיל זֶה תִּקְנֶה מַגְנֵט בִּרְחוֹב דָּוִד.", "{offer}? For that, buy a magnet on David Street.", "{offer}? בִּשְׁבִיל זֶה תִּקְנִי מַגְנֵט בִּרְחוֹב דָּוִד."],
          ["{offer}?! הָרוֹמָאִים הָיוּ צוֹחֲקִים עָלֶיךָ.", "{offer}?! The Romans would laugh at you.", "{offer}?! הָרוֹמָאִים הָיוּ צוֹחֲקִים עָלַיִךְ."]
        ],
        confused: [
          ["מָה? לֹא הֵבַנְתִּי, בָּחוּר.", "What? I didn't understand, young man.", "מָה? לֹא הֵבַנְתִּי, בַּחוּרָה."],
          ["אֲנִי מְדַבֵּר חָמֵשׁ שָׂפוֹת, וְאֶת זֶה לֹא הֵבַנְתִּי.", "I speak five languages, and that I didn't understand."]
        ],
        thanks: [
          ["תּוֹדָה. תִּשְׁמֹר עַל זֶה, זֶה שָׂרַד הַרְבֵּה שָׁנִים.", "Thanks. Take care of it, it has survived many years.", "תּוֹדָה. תִּשְׁמְרִי עַל זֶה, זֶה שָׂרַד הַרְבֵּה שָׁנִים."],
          ["מַבְרוּק! עַכְשָׁו אַתָּה אַסְפָן אֲמִתִּי.", "Mabrouk! Now you're a real collector.", "מַבְרוּק! עַכְשָׁו אַתְּ אַסְפָנִית אֲמִתִּית."],
          ["תּוֹדָה, בָּחוּר. וְאַל תְּאַבֵּד אֶת הַתְּעוּדָה.", "Thanks, young man. And don't lose the certificate.", "תּוֹדָה, בַּחוּרָה. וְאַל תְּאַבְּדִי אֶת הַתְּעוּדָה."]
        ],
        bye: [
          ["מַעַ סַלָּאמָה. לֵךְ לְשָׁלוֹם.", "Ma'a salama. Go in peace.", "מַעַ סַלָּאמָה. לְכִי לְשָׁלוֹם."],
          ["לְהִתְרָאוֹת. הַחֲנוּת פְּתוּחָה מֵהַבֹּקֶר עַד הָעֶרֶב.", "Goodbye. The shop is open from morning till evening."],
          ["שָׁלוֹם, וְתָבִיא לִי מַטְבְּעוֹת יְשָׁנִים אִם תִּמְצָא.", "Bye, and bring me old coins if you find any.", "שָׁלוֹם, וְתָבִיאִי לִי מַטְבְּעוֹת יְשָׁנִים אִם תִּמְצְאִי."]
        ],
        chat: [
          ["הַחֲנוּת הַזֹּאת שֶׁל הַמִּשְׁפָּחָה שֶׁלִּי כְּבָר אַרְבָּעָה דּוֹרוֹת.", "This shop has been in my family for four generations."],
          ["תַּחְשֹׁב: כַּמָּה יָדַיִם נָגְעוּ בַּמַּטְבֵּעַ הַזֶּה?", "Think: how many hands have touched this coin?", "תַּחְשְׁבִי: כַּמָּה יָדַיִם נָגְעוּ בַּמַּטְבֵּעַ הַזֶּה?"],
          ["בְּיִשְׂרָאֵל מֻתָּר לִמְכֹּר עַתִּיקוֹת רַק עִם רִשָּׁיוֹן.", "In Israel you may sell antiquities only with a license."],
          ["נֵר חֶרֶס רוֹמִי, זֶה הַחַשְׁמַל שֶׁל פַּעַם.", "A Roman clay oil lamp, that's the electricity of the old days."],
          ["זְכוּכִית רוֹמִית מְקַבֶּלֶת צֶבַע שֶׁל קֶשֶׁת מֵהָאֲדָמָה.", "Roman glass gets its rainbow colors from the earth."],
          ["שַׁעַר יָפוֹ נִבְנָה לִפְנֵי כִּמְעַט חֲמֵשׁ מֵאוֹת שָׁנָה.", "Jaffa Gate was built almost five hundred years ago."]
        ],
        buy: [
          ["{item}? מְעַנְיֵן... אֲנִי נוֹתֵן לְךָ {price}.", "{item}? Interesting... I'll give you {price}.", "{item}? מְעַנְיֵן... אֲנִי נוֹתֵן לָךְ {price}."],
          ["רֶגַע, זְכוּכִית מַגְדֶּלֶת... {item}. טוֹב, {price}.", "One moment, magnifying glass... {item}. Okay, {price}."],
          ["{item}? אֵיפֹה מָצָאתָ אֶת זֶה? {price}, וְזֶהוּ.", "{item}? Where did you find this? {price}, and that's it.", "{item}? אֵיפֹה מָצָאת אֶת זֶה? {price}, וְזֶהוּ."]
        ],
        nobuy: [
          ["זֶה? זֶה מִלִּפְנֵי שָׁבוּעַ, לֹא מִלִּפְנֵי אַלְפַּיִם שָׁנָה.", "This? This is from last week, not from two thousand years ago."],
          ["לֹא, תּוֹדָה. אֲנִי קוֹנֶה רַק מַטְבְּעוֹת וְעַתִּיקוֹת.", "No, thanks. I only buy coins and antiques."]
        ]
      } },

    // ───────────── town: souvenirs ─────────────
    { id: "souvenirs", name: ["גַ׳מִיל", "Jamil"], stall: ["מַזְכָּרוֹת גַ׳מִיל", "Jamil's Souvenirs"],
      look: { g: "m", age: "adult", skin: "s3", hair: "short", hairColor: "black", beard: "stubble", hat: "none", glasses: false, shirt: "#e63946", apron: null, extra: "necklace" },
      awning: ["#e63946", "#f1faee"],
      style: "flatterer",
      markup: 2.2, floor: 0.8, give: 0.6, patience: 6, touchy: 0.35,
      lines: {
        hello: [
          ["הַלּוֹ, חַבִּיבִּי! בּוֹא, רַק לְהִסְתַּכֵּל, בְּחִנָּם!", "Hello, habibi! Come, just look, it's free!", "הַלּוֹ, חַבִּיבְּתִי! בּוֹאִי, רַק לְהִסְתַּכֵּל, בְּחִנָּם!"],
          ["אֵיפֹה הָיִיתָ? חִכִּיתִי לְךָ כָּל הַבֹּקֶר!", "Where were you? I've waited for you all morning!", "אֵיפֹה הָיִית? חִכִּיתִי לָךְ כָּל הַבֹּקֶר!"],
          ["חָבֵר שֶׁלִּי! מֵאֵיפֹה אַתָּה? אֲמֶרִיקָה? צָרְפַת?", "My friend! Where are you from? America? France?", "חֲבֵרָה שֶׁלִּי! מֵאֵיפֹה אַתְּ? אֲמֶרִיקָה? צָרְפַת?"]
        ],
        price: [
          ["{item}? לְכֻלָּם יֵשׁ מְחִיר אֶחָד, לְךָ {price}.", "{item}? Everyone gets one price, for you {price}.", "{item}? לְכֻלָּם יֵשׁ מְחִיר אֶחָד, לָךְ {price}."],
          ["{price}, חַבִּיבִּי. מְחִיר מְיֻחָד, רַק לְךָ.", "{price}, habibi. Special price, just for you.", "{price}, חַבִּיבְּתִי. מְחִיר מְיֻחָד, רַק לָךְ."],
          ["זֶה? {price}. עֲבוֹדַת יָד, מְקוֹרִי מְאֹד!", "This? {price}. Handmade, very original!"]
        ],
        counter: [
          ["{offer}? חַבִּיבִּי, אַתָּה שׁוֹבֵר לִי אֶת הַלֵּב. {price}.", "{offer}? Habibi, you're breaking my heart. {price}.", "{offer}? חַבִּיבְּתִי, אַתְּ שׁוֹבֶרֶת לִי אֶת הַלֵּב. {price}."],
          ["{offer}? בִּשְׁבִיל הַחִיּוּךְ שֶׁלְּךָ, {price}.", "{offer}? For your smile, {price}.", "{offer}? בִּשְׁבִיל הַחִיּוּךְ שֶׁלָּךְ, {price}."],
          ["אוֹקֵיי, אוֹקֵיי. {offer} לֹא, אֲבָל {price}. מָה אַתָּה אוֹמֵר?", "Okay, okay. Not {offer}, but {price}. What do you say?", "אוֹקֵיי, אוֹקֵיי. {offer} לֹא, אֲבָל {price}. מָה אַתְּ אוֹמֶרֶת?"]
        ],
        accept: [
          ["{offer}! בִּשְׁבִילְךָ, חָבֵר, הַכֹּל!", "{offer}! For you, my friend, anything!", "{offer}! בִּשְׁבִילֵךְ, חֲבֵרָה, הַכֹּל!"],
          ["יַאלְלָה, {offer}. אֲבָל אַל תַּגִּיד לְאַף אֶחָד!", "Yalla, {offer}. But don't tell anyone!", "יַאלְלָה, {offer}. אֲבָל אַל תַּגִּידִי לְאַף אֶחָד!"],
          ["{offer}? אַתָּה סוֹחֵר טוֹב! כְּמוֹ אַבָּא שֶׁלִּי!", "{offer}? You're a good trader! Like my father!", "{offer}? אַתְּ סוֹחֶרֶת טוֹבָה! כְּמוֹ אַבָּא שֶׁלִּי!"]
        ],
        final: [
          ["{price}. אֲנִי נִשְׁבָּע, זֶה מָה שֶׁזֶּה עָלָה לִי.", "{price}. I swear, that's what it cost me."],
          ["{price}, חָבֵר. פָּחוֹת מִזֶּה, אֲנִי בְּהֶפְסֵד.", "{price}, friend. Any lower and I lose money.", "{price}, חֲבֵרָה. פָּחוֹת מִזֶּה, אֲנִי בְּהֶפְסֵד."]
        ],
        refuse: [
          ["אוֹי, לֹא, לֹא. אֲבָל תַּחֲזֹר! אֲנִי פֹּה כָּל יוֹם!", "Oh, no, no. But come back! I'm here every day!", "אוֹי, לֹא, לֹא. אֲבָל תַּחַזְרִי! אֲנִי פֹּה כָּל יוֹם!"],
          ["לֹא יָכוֹל, חַבִּיבִּי. אֲבָל תִּסְתַּכֵּל עוֹד!", "Can't, habibi. But keep looking!", "לֹא יָכוֹל, חַבִּיבְּתִי. אֲבָל תִּסְתַּכְּלִי עוֹד!"]
        ],
        insult: [
          ["{offer}?! חַבִּיבִּי, יֵשׁ לִי שִׁבְעָה יְלָדִים בַּבַּיִת!", "{offer}?! Habibi, I have seven kids at home!", "{offer}?! חַבִּיבְּתִי, יֵשׁ לִי שִׁבְעָה יְלָדִים בַּבַּיִת!"],
          ["{offer}? חָה חָה! אַתָּה מַצְחִיק! אֲנִי אוֹהֵב אוֹתְךָ!", "{offer}? Ha ha! You're funny! I like you!", "{offer}? חָה חָה! אַתְּ מַצְחִיקָה! אֲנִי אוֹהֵב אוֹתָךְ!"]
        ],
        confused: [
          ["מָה? אִינְגְּלִישׁ? עִבְרִית? עֲרָבִית? אֲנִי מְדַבֵּר הַכֹּל!", "What? English? Hebrew? Arabic? I speak everything!"],
          ["לֹא הֵבַנְתִּי, חָבֵר. אֲבָל תִּרְאֶה אֶת הַצָּעִיף הַזֶּה!", "Didn't understand, friend. But look at this scarf!", "לֹא הֵבַנְתִּי, חֲבֵרָה. אֲבָל תִּרְאִי אֶת הַצָּעִיף הַזֶּה!"]
        ],
        thanks: [
          ["תּוֹדָה, חָבֵר! תְּסַפֵּר לְכָל הַחֲבֵרִים עַל {name}!", "Thanks, friend! Tell all your friends about {name}!", "תּוֹדָה, חֲבֵרָה! תְּסַפְּרִי לְכָל הַחֲבֵרוֹת עַל {name}!"],
          ["שׁוּקְרָן! תִּתְחַדֵּשׁ!", "Shukran! Enjoy it!", "שׁוּקְרָן! תִּתְחַדְּשִׁי!"],
          ["תּוֹדָה! וְעַכְשָׁו, אוּלַי גַּם מַגְנֵט?", "Thanks! And now, maybe a magnet too?"]
        ],
        bye: [
          ["בַּיי, חַבִּיבִּי! זְכֹר: חֲנוּת מִסְפָּר שֶׁבַע!", "Bye, habibi! Remember: shop number seven!", "בַּיי, חַבִּיבְּתִי! זִכְרִי: חֲנוּת מִסְפָּר שֶׁבַע!"],
          ["לְאָן? חַכֶּה רֶגַע! יֵשׁ לִי עוֹד דְּבָרִים!", "Where to? Wait a second! I've got more things!", "לְאָן? חַכִּי רֶגַע! יֵשׁ לִי עוֹד דְּבָרִים!"],
          ["יַאלְלָה, מַעַ סַלָּאמָה, חָבֵר!", "Yalla, ma'a salama, friend!", "יַאלְלָה, מַעַ סַלָּאמָה, חֲבֵרָה!"]
        ],
        chat: [
          ["רְחוֹב דָּוִד הוּא הָרְחוֹב הֲכִי עָמוּס בָּעִיר הָעַתִּיקָה.", "David Street is the busiest street in the Old City."],
          ["בָּעִיר הָעַתִּיקָה יֵשׁ אַרְבָּעָה רְבָעִים: יְהוּדִי, נוֹצְרִי, מֻסְלְמִי וְאַרְמֶנִי.", "The Old City has four quarters: Jewish, Christian, Muslim and Armenian."],
          ["אֲנִי מְדַבֵּר שֵׁשׁ שָׂפוֹת. כֻּלָּן רַק בִּשְׁבִיל לִמְכֹּר!", "I speak six languages. All of them just for selling!"],
          ["סַבָּא שֶׁלִּי פָּתַח אֶת הַחֲנוּת הַזֹּאת. הוּא הָיָה עוֹד יוֹתֵר טוֹב מִמֶּנִּי.", "My grandpa opened this shop. He was even better than me."],
          ["כְּלָל רִאשׁוֹן בַּשּׁוּק: אַף פַּעַם לֹא מְשַׁלְּמִים אֶת הַמְּחִיר הָרִאשׁוֹן!", "First rule of the market: never pay the first price!"],
          ["פֹּה יֵשׁ מְחִירִים לְתַיָּרִים... אֲבָל לְךָ? מְחִיר שֶׁל מִשְׁפָּחָה!", "Here there are tourist prices... but for you? A family price!", "פֹּה יֵשׁ מְחִירִים לְתַיָּרִים... אֲבָל לָךְ? מְחִיר שֶׁל מִשְׁפָּחָה!"]
        ]
      } },

    // ───────────── town: kaak ─────────────
    { id: "kaak", name: ["מַחְמוּד", "Mahmoud"], stall: ["הַכַּעַךְ שֶׁל מַחְמוּד", "Mahmoud's Ka'ak"],
      look: { g: "m", age: "adult", skin: "s4", hair: "short", hairColor: "black", beard: "short", hat: "cap", glasses: false, shirt: "#f4a261", apron: "#ffffff", extra: "none" },
      awning: ["#f4a261", "#fefae0"],
      style: "friendly",
      markup: 1.1, floor: 0.9, give: 0.5, patience: 2, touchy: 0.5,
      lines: {
        hello: [
          ["כַּעַךְ! כַּעַךְ חַם! עִם זַעְתַּר!", "Ka'ak! Hot ka'ak! With za'atar!"],
          ["בֹּקֶר טוֹב! בּוֹא, הַכַּעַךְ עוֹד חַם מֵהַתַּנּוּר.", "Good morning! Come, the ka'ak is still warm from the oven.", "בֹּקֶר טוֹב! בּוֹאִי, הַכַּעַךְ עוֹד חַם מֵהַתַּנּוּר."],
          ["אַהְלָן! רָעֵב? צָמֵא? יֵשׁ לִי הַכֹּל!", "Hi! Hungry? Thirsty? I've got everything!", "אַהְלָן! רְעֵבָה? צְמֵאָה? יֵשׁ לִי הַכֹּל!"]
        ],
        price: [
          ["{item}? {price}. טָרִי טָרִי!", "{item}? {price}. Super fresh!"],
          ["{price}, אָחִי. עִם זַעְתַּר בְּחִנָּם.", "{price}, bro. With free za'atar.", "{price}, אֲחוֹתִי. עִם זַעְתַּר בְּחִנָּם."],
          ["זֶה {price}. הֲכִי טוֹב לְיַד שַׁעַר יָפוֹ!", "That's {price}. The best near Jaffa Gate!"]
        ],
        counter: [
          ["{offer}? אָחִי, זֹאת עֲגָלָה, לֹא בַּנְק. {price}.", "{offer}? Bro, this is a cart, not a bank. {price}.", "{offer}? אֲחוֹתִי, זֹאת עֲגָלָה, לֹא בַּנְק. {price}."],
          ["{offer}? אֵין הֲנָחוֹת עַל כַּעַךְ. טוֹב, {price}.", "{offer}? No discounts on ka'ak. Okay, {price}."],
          ["{offer}? לֹא. {price}, וַאֲנִי מוֹסִיף לְךָ בֵּיצָה.", "{offer}? No. {price}, and I'll throw in an egg.", "{offer}? לֹא. {price}, וַאֲנִי מוֹסִיף לָךְ בֵּיצָה."]
        ],
        accept: [
          ["{offer}? יַאלְלָה, בְּסֵדֶר. בְּתֵאָבוֹן!", "{offer}? Yalla, fine. Enjoy!"],
          ["טוֹב, {offer}. אַתָּה הַלָּקוֹחַ הָרִאשׁוֹן הַיּוֹם, זֶה מַזָּל.", "Okay, {offer}. You're my first customer today, that's lucky.", "טוֹב, {offer}. אַתְּ הַלְּקוֹחָה הָרִאשׁוֹנָה הַיּוֹם, זֶה מַזָּל."],
          ["{offer}. סַבָּבָה, קַח.", "{offer}. Cool, take it.", "{offer}. סַבָּבָה, קְחִי."]
        ],
        final: [
          ["{price}. זֶה הַמְּחִיר שֶׁל כֻּלָּם.", "{price}. That's everyone's price."],
          ["{price}, אָחִי. אֲפִילוּ לְאִמָּא שֶׁלִּי.", "{price}, bro. Even for my own mother.", "{price}, אֲחוֹתִי. אֲפִילוּ לְאִמָּא שֶׁלִּי."]
        ],
        refuse: [
          ["לֹא, אָחִי. יֵשׁ תּוֹר אַחֲרֶיךָ.", "No, bro. There's a line behind you.", "לֹא, אֲחוֹתִי. יֵשׁ תּוֹר אַחֲרַיִךְ."],
          ["לֹא הַיּוֹם. אֲבָל לְהָרִיחַ זֶה בְּחִנָּם!", "Not today. But smelling is free!"]
        ],
        insult: [
          ["{offer}? בִּשְׁבִיל זֶה אֲנִי נוֹתֵן לְךָ שׁוּמְשׁוּם אֶחָד.", "{offer}? For that I'll give you one sesame seed.", "{offer}? בִּשְׁבִיל זֶה אֲנִי נוֹתֵן לָךְ שׁוּמְשׁוּם אֶחָד."],
          ["{offer}?! חָה חָה! הַכַּעַךְ צוֹחֵק עָלֶיךָ!", "{offer}?! Ha ha! The ka'ak is laughing at you!", "{offer}?! חָה חָה! הַכַּעַךְ צוֹחֵק עָלַיִךְ!"]
        ],
        confused: [
          ["מָה? הָאוֹטוֹבּוּס עָבַר, לֹא שָׁמַעְתִּי.", "What? A bus went by, I didn't hear."],
          ["לֹא הֵבַנְתִּי, אָחִי. כַּעַךְ אוֹ מִיץ?", "Didn't get it, bro. Ka'ak or juice?", "לֹא הֵבַנְתִּי, אֲחוֹתִי. כַּעַךְ אוֹ מִיץ?"]
        ],
        thanks: [
          ["בְּתֵאָבוֹן! תֹּאכַל כָּל עוֹד זֶה חַם!", "Enjoy! Eat it while it's hot!", "בְּתֵאָבוֹן! תֹּאכְלִי כָּל עוֹד זֶה חַם!"],
          ["שׁוּקְרָן! יוֹם טוֹב!", "Shukran! Have a good day!"],
          ["תּוֹדָה, אָחִי. מָחָר, אוֹתוֹ מָקוֹם!", "Thanks, bro. Tomorrow, same place!", "תּוֹדָה, אֲחוֹתִי. מָחָר, אוֹתוֹ מָקוֹם!"]
        ],
        bye: [
          ["יַאלְלָה, בַּיי!", "Yalla, bye!"],
          ["מַעַ סַלָּאמָה! תִּזָּהֵר בַּמַּדְרֵגוֹת, הֵן חֲלַקְלַקּוֹת.", "Ma'a salama! Careful on the steps, they're slippery.", "מַעַ סַלָּאמָה! תִּזָּהֲרִי בַּמַּדְרֵגוֹת, הֵן חֲלַקְלַקּוֹת."],
          ["לְהִתְרָאוֹת! אֲנִי פֹּה כָּל בֹּקֶר מִשֵּׁשׁ.", "See you! I'm here every morning from six."]
        ],
        chat: [
          ["כַּעַךְ יְרוּשַׁלְמִי זֶה לֹא בֵּייגֶל. הוּא אָרֹךְ וְרַךְ יוֹתֵר.", "Jerusalem ka'ak isn't a bagel. It's longer and softer."],
          ["סַחְלָבּ עִם קִנָּמוֹן וֶאֱגוֹזִים, הֲכִי טוֹב בַּחֹרֶף.", "Sachlab with cinnamon and nuts, the best thing in winter."],
          ["כַּעַךְ, בֵּיצָה וְזַעְתַּר. זֹאת אֲרוּחַת בֹּקֶר אֲמִתִּית!", "Ka'ak, egg and za'atar. That's a real breakfast!"],
          ["סַבָּא שֶׁלִּי מָכַר כַּעַךְ בְּדִיּוּק פֹּה, בַּפִּנָּה הַזֹּאת.", "My grandpa sold ka'ak exactly here, on this corner."],
          ["בַּקַּיִץ מִיץ רִמּוֹנִים, בַּחֹרֶף סַחְלָבּ. פָּשׁוּט.", "Pomegranate juice in summer, sachlab in winter. Simple."],
          ["הֶחָתוּלִים פֹּה מַכִּירִים אוֹתִי. כֻּלָּם רוֹצִים פֵּרוּרִים.", "The cats here know me. They all want crumbs."]
        ]
      } },

    // ───────────── nature: deadsea ─────────────
    { id: "deadsea", name: ["סִיוָן", "Sivan"], stall: ["אוֹצְרוֹת יָם הַמֶּלַח", "Dead Sea Treasures"],
      look: { g: "f", age: "adult", skin: "s3", hair: "long", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#e0f7fa", apron: null, extra: "earrings" },
      awning: ["#48cae4", "#fdf6e3"],
      style: "dramatic",
      markup: 2.0, floor: 0.75, give: 0.6, patience: 5, touchy: 0.4,
      lines: {
        hello: [
          ["הַיי! תֵּן לִי אֶת הַיָּד, רַק שְׁנִיָּה!", "Hi! Give me your hand, just a second!", "הַיי! תְּנִי לִי אֶת הַיָּד, רַק שְׁנִיָּה!"],
          ["וַאי, הָעוֹר שֶׁלְּךָ צָמֵא! בּוֹא, בּוֹא!", "Oh my, your skin is thirsty! Come, come!", "וַאי, הָעוֹר שֶׁלָּךְ צָמֵא! בּוֹאִי, בּוֹאִי!"],
          ["בָּרוּךְ הַבָּא לַמָּקוֹם הֲכִי נָמוּךְ בָּעוֹלָם!", "Welcome to the lowest place on Earth!", "בְּרוּכָה הַבָּאָה לַמָּקוֹם הֲכִי נָמוּךְ בָּעוֹלָם!"]
        ],
        price: [
          ["{item}? רַק {price}! קְלֵאוֹפַּטְרָה הִשְׁתַּמְּשָׁה בָּזֶה!", "{item}? Only {price}! Cleopatra used this!"],
          ["{price}, וְהָעוֹר שֶׁלְּךָ יִהְיֶה כְּמוֹ שֶׁל תִּינוֹק!", "{price}, and your skin will be like a baby's!", "{price}, וְהָעוֹר שֶׁלָּךְ יִהְיֶה כְּמוֹ שֶׁל תִּינוֹק!"],
          ["זֶה? {price}. תִּרְאֶה אוֹתִי! אֲנִי בַּת שִׁשִּׁים!", "This? {price}. Look at me! I'm sixty!", "זֶה? {price}. תִּרְאִי אוֹתִי! אֲנִי בַּת שִׁשִּׁים!"]
        ],
        counter: [
          ["{offer}?! אֲבָל אֵלֶּה מִינֵרָלִים מִיָּם הַמֶּלַח! {price}!", "{offer}?! But these are minerals from the Dead Sea! {price}!"],
          ["{offer}? אוֹי, אַתָּה פּוֹגֵעַ בִּי. {price}, וְזֶהוּ!", "{offer}? Oh, you hurt my feelings. {price}, and that's it!", "{offer}? אוֹי, אַתְּ פּוֹגַעַת בִּי. {price}, וְזֶהוּ!"],
          ["{offer}? אֵין לִי בְּרֵרָה... {price}, וְדֻגְמִית בְּמַתָּנָה!", "{offer}? I have no choice... {price}, and a free sample!"]
        ],
        accept: [
          ["{offer}? אוֹי, הַבּוֹס שֶׁלִּי יִצְעַק עָלַי! קַח, מַהֵר!", "{offer}? Oh, my boss will yell at me! Take it, quick!", "{offer}? אוֹי, הַבּוֹס שֶׁלִּי יִצְעַק עָלַי! קְחִי, מַהֵר!"],
          ["{offer}... בִּשְׁבִילְךָ, כִּי יֵשׁ לְךָ עוֹר יָפֶה.", "{offer}... for you, because you have lovely skin.", "{offer}... בִּשְׁבִילֵךְ, כִּי יֵשׁ לָךְ עוֹר יָפֶה."],
          ["טוֹב, {offer}! אֲבָל רַק הַיּוֹם, רַק עַכְשָׁו!", "Okay, {offer}! But only today, only now!"]
        ],
        final: [
          ["{price}! עוֹד הֲנָחָה וַאֲנִי הוֹלֶכֶת לָצוּף בַּיָּם!", "{price}! One more discount and I'm going off to float in the sea!"],
          ["{price}, וְזֶה סוֹפִי. בֶּאֱמֶת, בֶּאֱמֶת סוֹפִי.", "{price}, and that's final. Really, really final."]
        ],
        refuse: [
          ["לֹא, לֹא! מִינֵרָלִים לֹא מוֹכְרִים בְּזוֹל!", "No, no! You don't sell minerals cheap!"],
          ["אִי אֶפְשָׁר! אֲבָל קַח דֻּגְמִית, אוּלַי תִּתְחָרֵט.", "Impossible! But take a sample, maybe you'll change your mind.", "אִי אֶפְשָׁר! אֲבָל קְחִי דֻּגְמִית, אוּלַי תִּתְחָרְטִי."]
        ],
        insult: [
          ["{offer}?! אֲנִי מִתְעַלֶּפֶת! מַיִם! מַיִם!", "{offer}?! I'm fainting! Water! Water!"],
          ["{offer}? בִּשְׁבִיל זֶה תִּקַּח חוֹל מֵהַחוֹף!", "{offer}? For that, go take some sand from the beach!", "{offer}? בִּשְׁבִיל זֶה תִּקְחִי חוֹל מֵהַחוֹף!"]
        ],
        confused: [
          ["מָה? הַחֹם הַזֶּה, אֲנִי לֹא שׁוֹמַעַת כְּלוּם!", "What? This heat, I can't hear a thing!"],
          ["סְלִיחָה, מָה? אַתָּה רוֹצֶה בֹּץ אוֹ מֶלַח?", "Sorry, what? Do you want mud or salt?", "סְלִיחָה, מָה? אַתְּ רוֹצָה בֹּץ אוֹ מֶלַח?"]
        ],
        thanks: [
          ["תּוֹדָה! עוֹד שָׁבוּעַ תִּרְאֶה הֶבְדֵּל!", "Thanks! In a week you'll see a difference!", "תּוֹדָה! עוֹד שָׁבוּעַ תִּרְאִי הֶבְדֵּל!"],
          ["תִּתְחַדֵּשׁ! וְאַל תְּשַׁכְשֵׁךְ בַּמַּיִם, זֶה שׂוֹרֵף בָּעֵינַיִם!", "Enjoy! And don't splash in the water, it stings your eyes!", "תִּתְחַדְּשִׁי! וְאַל תְּשַׁכְשְׁכִי בַּמַּיִם, זֶה שׂוֹרֵף בָּעֵינַיִם!"],
          ["תּוֹדָה, יָפֶה שֶׁלִּי! תְּסַפֵּר לַחֲבֵרִים!", "Thanks, gorgeous! Tell your friends!", "תּוֹדָה, יָפָה שֶׁלִּי! תְּסַפְּרִי לַחֲבֵרוֹת!"]
        ],
        bye: [
          ["בַּיי! תִּשְׁתֶּה הַרְבֵּה מַיִם, חַם פֹּה!", "Bye! Drink lots of water, it's hot here!", "בַּיי! תִּשְׁתִּי הַרְבֵּה מַיִם, חַם פֹּה!"],
          ["רֶגַע! עוֹד מוּצָר אֶחָד! ...טוֹב, בַּיי.", "Wait! Just one more product! ...okay, bye."],
          ["לְהִתְרָאוֹת! תָּצוּף בְּכֵיף!", "See you! Have a fun float!", "לְהִתְרָאוֹת! תָּצוּפִי בְּכֵיף!"]
        ],
        chat: [
          ["יָם הַמֶּלַח נִמְצָא בְּעֵרֶךְ אַרְבַּע מֵאוֹת וּשְׁלוֹשִׁים מֶטֶר מִתַּחַת לִפְנֵי הַיָּם.", "The Dead Sea is about 430 meters below sea level."],
          ["בְּיָם הַמֶּלַח כֻּלָּם צָפִים. אֲפִילוּ מִי שֶׁלֹּא יוֹדֵעַ לִשְׂחוֹת!", "In the Dead Sea everyone floats. Even people who can't swim!"],
          ["הַמַּיִם פֹּה מְלוּחִים פִּי עֶשֶׂר מֵהַיָּם הָרָגִיל.", "The water here is ten times saltier than a regular sea."],
          ["אַף דָּג לֹא חַי בְּיָם הַמֶּלַח. רַק אֲנִי!", "No fish live in the Dead Sea. Only me!"],
          ["אֶת הַבֹּץ מוֹרְחִים עַל כָּל הַגּוּף, מְחַכִּים, וְשׁוֹטְפִים.", "You spread the mud all over your body, wait, and rinse it off."],
          ["הַיָּם יוֹרֵד בְּיוֹתֵר מִמֶּטֶר כָּל שָׁנָה. עָצוּב, נָכוֹן?", "The sea drops by more than a meter every year. Sad, right?"]
        ]
      } },

    // ───────────── beach: kiosk ─────────────
    { id: "kiosk", name: ["קוֹבִּי", "Kobi"], stall: ["הַקִּיּוֹסְק שֶׁל קוֹבִּי", "Kobi's Kiosk"],
      look: { g: "m", age: "adult", skin: "s6", hair: "buzz", hairColor: "black", beard: "none", hat: "cap", glasses: false, shirt: "#ffb703", apron: null, extra: "none" },
      awning: ["#0096c7", "#ffd166"],
      style: "fixed",
      markup: 1.0, floor: 1.0, give: 0.2, patience: 2, touchy: 0.4,
      lines: {
        hello: [
          ["אַהֲלָן! חַם, אָה? יֵשׁ אַרְטִיקִים!", "Hi! Hot, huh? There are ice pops!"],
          ["שָׁלוֹם, אָחִי! מַיִם קָרִים, מַטְקוֹת, הַכֹּל פֹּה.", "Hello, bro! Cold water, matkot paddles, it's all here.", "שָׁלוֹם, אֲחוֹתִי! מַיִם קָרִים, מַטְקוֹת, הַכֹּל פֹּה."],
          ["מָה קוֹרֶה? הַמְּחִירִים עַל הַלּוּחַ.", "What's up? The prices are on the board."]
        ],
        price: [
          ["{item}? {price}. כָּתוּב עַל הַלּוּחַ.", "{item}? {price}. It's on the board."],
          ["{price}, אָחִי. מְחִיר קָבוּעַ.", "{price}, bro. Fixed price.", "{price}, אֲחוֹתִי. מְחִיר קָבוּעַ."],
          ["זֶה {price}. קַר כְּמוֹ קֶרַח!", "That's {price}. Cold as ice!"]
        ],
        counter: [
          ["{offer}? סְלִיחָה, אֵין מַשָּׂא וּמַתָּן. {price}.", "{offer}? Sorry, no haggling. {price}."],
          ["{offer}? אָחִי, זֶה קִיּוֹסְק, לֹא שׁוּק. {price}.", "{offer}? Bro, this is a kiosk, not a market. {price}.", "{offer}? אֲחוֹתִי, זֶה קִיּוֹסְק, לֹא שׁוּק. {price}."],
          ["{offer}? הַמְּחִיר הוּא הַמְּחִיר. {price}.", "{offer}? The price is the price. {price}."]
        ],
        accept: [
          ["{offer}? מְצֻיָּן, סָגַרְנוּ.", "{offer}? Great, deal."],
          ["סַבָּבָה, {offer}. הִנֵּה.", "Cool, {offer}. Here you go."],
          ["{offer}, יֹפִי. רוֹצֶה שַׂקִּית?", "{offer}, great. Want a bag?", "{offer}, יֹפִי. רוֹצָה שַׂקִּית?"]
        ],
        final: [
          ["{price}. זֶה מָה שֶׁכָּתוּב.", "{price}. That's what it says."],
          ["{price}, אָחִי. לְכֻלָּם אוֹתוֹ מְחִיר.", "{price}, bro. Same price for everyone.", "{price}, אֲחוֹתִי. לְכֻלָּם אוֹתוֹ מְחִיר."]
        ],
        refuse: [
          ["לֹא, סְלִיחָה. פֹּה לֹא מִתְמַקְּחִים.", "No, sorry. No haggling here."],
          ["אֵין מָה לַעֲשׂוֹת, אָחִי. מְחִיר קָבוּעַ.", "Nothing I can do, bro. Fixed price.", "אֵין מָה לַעֲשׂוֹת, אֲחוֹתִי. מְחִיר קָבוּעַ."]
        ],
        insult: [
          ["{offer}? חָה חָה. הַמְּחִיר עַל הַלּוּחַ, אָחִי.", "{offer}? Ha ha. The price is on the board, bro.", "{offer}? חָה חָה. הַמְּחִיר עַל הַלּוּחַ, אֲחוֹתִי."],
          ["{offer}? בִּשְׁבִיל זֶה יֵשׁ לִי... קֻבִּיַּת קֶרַח.", "{offer}? For that I've got... an ice cube."]
        ],
        confused: [
          ["מָה? הַיָּם עוֹשֶׂה רַעַשׁ. עוֹד פַּעַם?", "What? The sea is loud. Once more?"],
          ["לֹא הֵבַנְתִּי, אָחִי. אַרְטִיק? מַיִם?", "Didn't get it, bro. Ice pop? Water?", "לֹא הֵבַנְתִּי, אֲחוֹתִי. אַרְטִיק? מַיִם?"]
        ],
        thanks: [
          ["תּוֹדָה! תִּשְׁמֹר עַל עַצְמְךָ מֵהַשֶּׁמֶשׁ.", "Thanks! Protect yourself from the sun.", "תּוֹדָה! תִּשְׁמְרִי עַל עַצְמֵךְ מֵהַשֶּׁמֶשׁ."],
          ["בְּכֵיף! תֵּהָנֶה בַּיָּם!", "My pleasure! Enjoy the sea!", "בְּכֵיף! תֵּהָנִי בַּיָּם!"],
          ["תּוֹדָה רַבָּה. אַל תִּשְׁכַּח לִשְׁתּוֹת!", "Thanks a lot. Don't forget to drink!", "תּוֹדָה רַבָּה. אַל תִּשְׁכְּחִי לִשְׁתּוֹת!"]
        ],
        bye: [
          ["יַאלְלָה, בַּיי. תִּזָּהֵר מֵהַמְּדוּזוֹת!", "Yalla, bye. Watch out for jellyfish!", "יַאלְלָה, בַּיי. תִּזָּהֲרִי מֵהַמְּדוּזוֹת!"],
          ["לְהִתְרָאוֹת! אֲנִי פֹּה עַד הַשְּׁקִיעָה.", "See you! I'm here till sunset."],
          ["בַּיי, אָחִי! תָּבוֹא לִרְאוֹת אֶת הַשְּׁקִיעָה.", "Bye, bro! Come watch the sunset.", "בַּיי, אֲחוֹתִי! תָּבוֹאִי לִרְאוֹת אֶת הַשְּׁקִיעָה."]
        ],
        chat: [
          ["מַטְקוֹת זֶה הַסְּפּוֹרְט הַלְּאֻמִּי שֶׁל הַחוֹף. טַק, טַק, טַק!", "Matkot is the national sport of the beach. Tak, tak, tak!"],
          ["הַמַּצִּיל אוֹמֵר: שׂוֹחִים רַק כְּשֶׁיֵּשׁ מַצִּיל!", "The lifeguard says: swim only when there's a lifeguard!"],
          ["בַּקַּיִץ יֵשׁ מְדוּזוֹת. אִם עָקְצָה אוֹתְךָ, לֹא לְשַׁפְשֵׁף!", "In summer there are jellyfish. If one stings you, don't rub!", "בַּקַּיִץ יֵשׁ מְדוּזוֹת. אִם עָקְצָה אוֹתָךְ, לֹא לְשַׁפְשֵׁף!"],
          ["הַשְּׁקִיעָה בְּיָפוֹ הִיא הֲכִי יָפָה בָּעוֹלָם. בֶּאֱמֶת.", "The sunset in Jaffa is the most beautiful in the world. Really."],
          ["הַהוֹרִים שֶׁלִּי עָלוּ מֵאֶתְיוֹפְּיָה. אֲנִי נוֹלַדְתִּי פֹּה, בְּבַת יָם.", "My parents made aliyah from Ethiopia. I was born here, in Bat Yam."],
          ["אַרְטִיק לִימוֹן בְּיוֹם חַם... אֵין דָּבָר יוֹתֵר טוֹב.", "A lemon ice pop on a hot day... nothing's better."]
        ]
      } },

    // ───────────── beach: flea ─────────────
    { id: "flea", name: ["צִילָה", "Tzila"], stall: ["הַפִּשְׁפְּשִׁים שֶׁל צִילָה", "Tzila's Flea Stall"],
      look: { g: "f", age: "old", skin: "s2", hair: "bun", hairColor: "white", beard: "none", hat: "straw", glasses: true, shirt: "#6a4c93", apron: "#c9ada7", extra: "scarf" },
      awning: ["#6a4c93", "#ffe8d6"],
      style: "tough",
      markup: 1.6, floor: 0.7, give: 0.45, patience: 6, touchy: 0.4,
      buys: ["beach", "antique"], buyPay: 0.45, swap: true,
      lines: {
        hello: [
          ["בּוֹא, חָמוּד, לְכָל דָּבָר פֹּה יֵשׁ סִפּוּר.", "Come, cutie, everything here has a story.", "בּוֹאִי, חֲמוּדָה, לְכָל דָּבָר פֹּה יֵשׁ סִפּוּר."],
          ["שָׁלוֹם, שָׁלוֹם. תְּחַפֵּשׂ, אוּלַי תִּמְצָא אוֹצָר.", "Hello, hello. Dig around, maybe you'll find a treasure.", "שָׁלוֹם, שָׁלוֹם. תְּחַפְּשִׂי, אוּלַי תִּמְצְאִי אוֹצָר."],
          ["אַהֲלָן! אַתָּה מְחַפֵּשׂ מַשֶּׁהוּ מְיֻחָד? יֵשׁ לִי הַכֹּל.", "Hi! Looking for something special? I have everything.", "אַהֲלָן! אַתְּ מְחַפֶּשֶׂת מַשֶּׁהוּ מְיֻחָד? יֵשׁ לִי הַכֹּל."]
        ],
        price: [
          ["{item}? אוֹ, יֵשׁ לָזֶה סִפּוּר! {price}.", "{item}? Oh, that one has a story! {price}."],
          ["זֶה? {price}. זֶה הָיָה שַׁיָּךְ לְזַמָּר מְפֻרְסָם. אוּלַי.", "This? {price}. It belonged to a famous singer. Maybe."],
          ["{price}. מִפָּרִיז, שְׁנוֹת הַחֲמִשִּׁים. כִּמְעַט בָּטוּחַ.", "{price}. From Paris, the fifties. Almost certainly."]
        ],
        counter: [
          ["{offer}? לֹא, לֹא, חָמוּד. {price}.", "{offer}? No, no, cutie. {price}.", "{offer}? לֹא, לֹא, חֲמוּדָה. {price}."],
          ["{offer}? אֲנִי זְקֵנָה, לֹא טִפְּשָׁה! {price}.", "{offer}? I'm old, not silly! {price}."],
          ["{offer}? בּוֹא נַעֲשֶׂה עִסְקָה: {price}, וְאַתָּה מְקַבֵּל גַּם סִפּוּר.", "{offer}? Let's make a deal: {price}, and you get a story too.", "{offer}? בּוֹאִי נַעֲשֶׂה עִסְקָה: {price}, וְאַתְּ מְקַבֶּלֶת גַּם סִפּוּר."]
        ],
        accept: [
          ["{offer}? נוּ, טוֹב. בִּשְׁבִיל הַמַּזָּל שֶׁל הַבֹּקֶר.", "{offer}? Well, okay. For the morning's luck."],
          ["{offer}. קַח, חָמוּד, לִפְנֵי שֶׁבַּעֲלִי רוֹאֶה.", "{offer}. Take it, cutie, before my husband sees.", "{offer}. קְחִי, חֲמוּדָה, לִפְנֵי שֶׁבַּעֲלִי רוֹאֶה."],
          ["טוֹב, {offer}. אַתָּה מַזְכִּיר לִי אֶת הַנֶּכֶד שֶׁלִּי.", "Fine, {offer}. You remind me of my grandchild.", "טוֹב, {offer}. אַתְּ מַזְכִּירָה לִי אֶת הַנֶּכְדָּה שֶׁלִּי."]
        ],
        final: [
          ["{price}. שִׁשִּׁים שָׁנָה אֲנִי בַּשּׁוּק, עָלַי זֶה לֹא עוֹבֵד.", "{price}. Sixty years in the market, that doesn't work on me."],
          ["{price}, וְזֶהוּ. אַחֶרֶת זֶה חוֹזֵר לַמַּדָּף.", "{price}, and that's it. Otherwise it goes back on the shelf."]
        ],
        refuse: [
          ["לֹא, מֹתֶק. זֶה מְחַכֶּה לַלָּקוֹחַ הַנָּכוֹן.", "No, sweetie. It's waiting for the right customer."],
          ["אֵין עִסְקָה. אֲבָל תָּבוֹא בְּיוֹם שִׁשִּׁי, יֵשׁ סְחוֹרָה חֲדָשָׁה.", "No deal. But come on Friday, there's new stuff.", "אֵין עִסְקָה. אֲבָל תָּבוֹאִי בְּיוֹם שִׁשִּׁי, יֵשׁ סְחוֹרָה חֲדָשָׁה."]
        ],
        insult: [
          ["{offer}?! מָה אַתָּה חוֹשֵׁב, שֶׁמָּצָאתִי אֶת זֶה בַּפַּח?", "{offer}?! What do you think, I found this in the trash?", "{offer}?! מָה אַתְּ חוֹשֶׁבֶת, שֶׁמָּצָאתִי אֶת זֶה בַּפַּח?"],
          ["{offer}? אוֹי, אֲנִי צְרִיכָה לָשֶׁבֶת. אֲנִי כְּבָר יוֹשֶׁבֶת? אָז לִשְׁכַּב!", "{offer}? Oy, I need to sit down. I'm already sitting? Then lie down!"]
        ],
        confused: [
          ["מָה? מַכְשִׁיר הַשְּׁמִיעָה שֶׁלִּי... עוֹד פַּעַם?", "What? My hearing aid... once more?"],
          ["לֹא הֵבַנְתִּי, מֹתֶק. בְּיָפוֹ מְדַבְּרִים לְאַט.", "Didn't get it, sweetie. In Jaffa we speak slowly."]
        ],
        thanks: [
          ["תּוֹדָה, חָמוּד. שֶׁזֶּה יָבִיא לְךָ מַזָּל.", "Thanks, cutie. May it bring you luck.", "תּוֹדָה, חֲמוּדָה. שֶׁזֶּה יָבִיא לָךְ מַזָּל."],
          ["תִּתְחַדֵּשׁ! וְתִשְׁמֹר אֶת הַסִּפּוּר.", "Enjoy it! And keep the story.", "תִּתְחַדְּשִׁי! וְתִשְׁמְרִי אֶת הַסִּפּוּר."],
          ["תּוֹדָה. לֵךְ, לֵךְ, לִפְנֵי שֶׁאֲנִי מִתְגַּעְגַּעַת לָזֶה.", "Thanks. Go, go, before I start missing it.", "תּוֹדָה. לְכִי, לְכִי, לִפְנֵי שֶׁאֲנִי מִתְגַּעְגַּעַת לָזֶה."]
        ],
        bye: [
          ["שָׁלוֹם, חָמוּד! תָּבִיא לִי דְּבָרִים מֵהַחוֹף!", "Bye, cutie! Bring me things from the beach!", "שָׁלוֹם, חֲמוּדָה! תָּבִיאִי לִי דְּבָרִים מֵהַחוֹף!"],
          ["לְהִתְרָאוֹת. אֲנִי פֹּה, אֵיפֹה עוֹד אֶהְיֶה?", "See you. I'm here, where else would I be?"],
          ["בַּיי, מֹתֶק. תִּזָּהֵר מֵהַקּוֹרְקִינֶטִים!", "Bye, sweetie. Watch out for the scooters!", "בַּיי, מֹתֶק. תִּזָּהֲרִי מֵהַקּוֹרְקִינֶטִים!"]
        ],
        chat: [
          ["שׁוּק הַפִּשְׁפְּשִׁים בְּיָפוֹ קַיָּם יוֹתֵר מִמֵּאָה שָׁנָה.", "The Jaffa flea market has been here for over a hundred years."],
          ["פִּשְׁפְּשִׁים זֶה חֲרָקִים קְטַנִּים. אֲבָל אֶצְלִי אֵין, אַל תִּדְאַג!", "Pishpeshim means little bugs. But I don't have any, don't worry!", "פִּשְׁפְּשִׁים זֶה חֲרָקִים קְטַנִּים. אֲבָל אֶצְלִי אֵין, אַל תִּדְאֲגִי!"],
          ["מִגְדַּל הַשָּׁעוֹן? הַטּוּרְקִים בָּנוּ אוֹתוֹ.", "The clock tower? The Turks built it."],
          ["תַּקְלִיטִים שֶׁל זֹהַר אַרְגוֹב, שֶׁל עָפְרָה חָזָה... יֵשׁ לִי הַכֹּל!", "Records of Zohar Argov, of Ofra Haza... I have everything!"],
          ["פַּעַם הָיִיתִי רַקְדָנִית. עַכְשָׁו אֲנִי רוֹקֶדֶת עִם הַמְּחִירִים.", "I used to be a dancer. Now I dance with the prices."],
          ["בְּיָפוֹ יְהוּדִים וַעֲרָבִים גָּרִים יַחַד, כְּבָר הַרְבֵּה שָׁנִים.", "In Jaffa, Jews and Arabs have lived together for many years."]
        ],
        buy: [
          ["{item}? אוֹ, אֲנִי אוֹהֶבֶת! {price}, טוֹב?", "{item}? Oh, I love it! {price}, okay?"],
          ["{item}? אֲנִי נוֹתֶנֶת לְךָ {price}. לֹא אֲגוֹרָה יוֹתֵר.", "{item}? I'll give you {price}. Not one agora more.", "{item}? אֲנִי נוֹתֶנֶת לָךְ {price}. לֹא אֲגוֹרָה יוֹתֵר."],
          ["{item}? יָפֶה! {price}, וְאַתָּה מְסַפֵּר לִי אֶת הַסִּפּוּר.", "{item}? Nice! {price}, and you tell me its story.", "{item}? יָפֶה! {price}, וְאַתְּ מְסַפֶּרֶת לִי אֶת הַסִּפּוּר."]
        ],
        swap: [
          ["אֲנִי נוֹתֶנֶת {offer}, וְאַתָּה נוֹתֵן {item}. מָה אַתָּה אוֹמֵר?", "I give you {offer}, and you give me {item}. What do you say?", "אֲנִי נוֹתֶנֶת {offer}, וְאַתְּ נוֹתֶנֶת {item}. מָה אַתְּ אוֹמֶרֶת?"],
          ["כְּמוֹ פַּעַם! {item} תְּמוּרַת {offer}. עִסְקָה?", "Like the old days! Your {item} for my {offer}. Deal?"]
        ],
        nobuy: [
          ["זֶה? לֹא, מֹתֶק, יֵשׁ לִי אַרְבָּעִים כָּאֵלֶּה.", "That? No, sweetie, I have forty of those."],
          ["אוֹי, לֹא. אֲפִילוּ בְּיָפוֹ אַף אֶחָד לֹא יִקְנֶה אֶת זֶה.", "Oh, no. Even in Jaffa nobody would buy that."]
        ]
      } }
  ],

  customers: [
    { id: "kid-1", kind: "kid", name: ["נוֹעָה", "Noa"],
      look: { g: "f", age: "teen", skin: "s3", hair: "braids", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#ff8fab", apron: null, extra: "none" },
      pay: [0.5, 1.0], wants: ["shell", "stone", "toy", "sweet"],
      lines: {
        hello: [
          ["הַיי! אֲנִי {name}! אֲנִי בַּת תֵּשַׁע!", "Hi! I'm {name}! I'm nine!"],
          ["וָאוּ, יֵשׁ לְךָ דּוּכָן מַמָּשׁ!", "Wow, you have a real stall!", "וָאוּ, יֵשׁ לָךְ דּוּכָן מַמָּשׁ!"],
          ["שָׁלוֹם! אִמָּא נָתְנָה לִי כֶּסֶף מִשֶּׁלִּי!", "Hello! Mom gave me my very own money!"]
        ],
        want: [
          ["יֵשׁ לְךָ {item}? אֲנִי אוֹסֶפֶת!", "Do you have {item}? I collect them!", "יֵשׁ לָךְ {item}? אֲנִי אוֹסֶפֶת!"],
          ["אֲנִי רוֹצָה {item}! בְּבַקָּשָׁה?", "I want {item}! Please?"],
          ["אוּלַי יֵשׁ לְךָ {item}? לַחֲבֵרָה שֶׁלִּי יֵשׁ.", "Maybe you have {item}? My friend has some.", "אוּלַי יֵשׁ לָךְ {item}? לַחֲבֵרָה שֶׁלִּי יֵשׁ."]
        ],
        howmuch: [
          ["כַּמָּה זֶה עוֹלֶה?", "How much does it cost?"],
          ["כַּמָּה? אֲבָל תַּגִּיד מְחִיר שֶׁל יְלָדִים!", "How much? But say a kid's price!", "כַּמָּה? אֲבָל תַּגִּידִי מְחִיר שֶׁל יְלָדִים!"],
          ["זֶה יָקָר? כַּמָּה?", "Is it expensive? How much?"]
        ],
        counter: [
          ["{price}? יֵשׁ לִי רַק {offer}...", "{price}? I only have {offer}..."],
          ["{price}?! זֶה הַרְבֵּה! {offer}, בְּבַקָּשָׁה?", "{price}?! That's a lot! {offer}, please?"],
          ["{price}? אִמָּא אָמְרָה לְהִתְמַקֵּחַ. {offer}?", "{price}? Mom said to haggle. {offer}?"]
        ],
        accept: [
          ["{price}? יֶשׁ! טוֹב!", "{price}? Yesss! Okay!"],
          ["סָגַרְנוּ! כְּמוֹ גְּדוֹלִים!", "Deal! Like grown-ups!"],
          ["טוֹב, {price}. הִנֵּה, תִּסְפֹּר.", "Okay, {price}. Here, count it.", "טוֹב, {price}. הִנֵּה, תִּסְפְּרִי."]
        ],
        leave: [
          ["אוֹף, אֵין לִי מַסְפִּיק כֶּסֶף.", "Ugh, I don't have enough money."],
          ["טוֹב, אֲנִי אֶשְׁאַל אֶת אַבָּא. בַּיי!", "Okay, I'll ask Dad. Bye!"],
          ["אוּלַי לְיוֹם הַהֻלֶּדֶת שֶׁלִּי. בַּיי!", "Maybe for my birthday. Bye!"]
        ],
        thanks: [
          ["תּוֹדָה! זֶה הַדָּבָר הֲכִי יָפֶה בָּעוֹלָם!", "Thanks! It's the most beautiful thing in the world!"],
          ["יֶשׁ! אֲנִי מַרְאָה אֶת זֶה לְכֻלָּם בַּכִּתָּה!", "Yesss! I'm showing it to everyone in class!"],
          ["תּוֹדָה רַבָּה! אַתָּה הַמּוֹכֵר הֲכִי טוֹב!", "Thank you! You're the best seller!", "תּוֹדָה רַבָּה! אַתְּ הַמּוֹכֶרֶת הֲכִי טוֹבָה!"]
        ]
      } },

    { id: "kid-2", kind: "kid", name: ["אִיתַי", "Itai"],
      look: { g: "m", age: "teen", skin: "s4", hair: "short", hairColor: "black", beard: "none", hat: "cap", glasses: false, shirt: "#3a86ff", apron: null, extra: "none" },
      pay: [0.5, 1.0], wants: ["toy", "sweet", "stone", "beach"],
      lines: {
        hello: [
          ["מָה נִשְׁמָע? אַתָּה מוֹכֵר פֹּה?", "What's up? Are you the seller here?", "מָה נִשְׁמָע? אַתְּ מוֹכֶרֶת פֹּה?"],
          ["אַהֲלָן! אֲנִי {name}. יֵשׁ לְךָ דְּבָרִים מְגַנְּבִים?", "Hey! I'm {name}. Got any cool stuff?", "אַהֲלָן! אֲנִי {name}. יֵשׁ לָךְ דְּבָרִים מְגַנְּבִים?"],
          ["הַיי! אַבָּא מְחַכֶּה לִי לְיַד הַפָלָאפֶל.", "Hi! Dad's waiting for me by the falafel stand."]
        ],
        want: [
          ["יֵשׁ לְךָ {item}? אֲנִי צָרִיךְ דָּחוּף!", "Do you have {item}? I need it urgently!", "יֵשׁ לָךְ {item}? אֲנִי צָרִיךְ דָּחוּף!"],
          ["אֲנִי מְחַפֵּשׂ {item}. יֵשׁ?", "I'm looking for {item}. Got any?"],
          ["אַבָּא אָמַר שֶׁמֻּתָּר לִי {item}. יֵשׁ לְךָ?", "Dad said I'm allowed {item}. Do you have it?", "אַבָּא אָמַר שֶׁמֻּתָּר לִי {item}. יֵשׁ לָךְ?"]
        ],
        howmuch: [
          ["כַּמָּה זֶה, אָחִי?", "How much is it, bro?", "כַּמָּה זֶה, אֲחוֹתִי?"],
          ["כַּמָּה זֶה עוֹלֶה? תַּגִּיד בְּכֵנוּת.", "How much does it cost? Tell me honestly.", "כַּמָּה זֶה עוֹלֶה? תַּגִּידִי בְּכֵנוּת."],
          ["וְכַמָּה זֶה?", "And how much is that?"]
        ],
        counter: [
          ["{price}?! אַתָּה רְצִינִי? {offer}!", "{price}?! Are you serious? {offer}!", "{price}?! אַתְּ רְצִינִית? {offer}!"],
          ["{price}? אֲנִי רַק יֶלֶד! {offer}?", "{price}? I'm just a kid! {offer}?"],
          ["{price}... יֵשׁ לִי {offer} וְעוֹד מַסְטִיק.", "{price}... I've got {offer} and a piece of gum."]
        ],
        accept: [
          ["{price}? סַבָּבָה! קַח!", "{price}? Cool! Here!", "{price}? סַבָּבָה! קְחִי!"],
          ["טוֹב, דִּיל!", "Okay, deal!"],
          ["יַאלְלָה, סָגַרְנוּ!", "Yalla, deal!"]
        ],
        leave: [
          ["יָקָר מִדַּי. אֲנִי הוֹלֵךְ לִקְנוֹת גְּלִידָה.", "Too expensive. I'm going to buy ice cream."],
          ["אוּף... טוֹב, בַּיי.", "Ugh... okay, bye."],
          ["אַבָּא קוֹרֵא לִי! בַּיי!", "Dad's calling me! Bye!"]
        ],
        thanks: [
          ["יֶשׁ! תּוֹדָה, אָחִי!", "Yesss! Thanks, bro!", "יֶשׁ! תּוֹדָה, אֲחוֹתִי!"],
          ["תּוֹדָה! זֶה הֲכִי מְגַנֵּב!", "Thanks! This is the coolest!"],
          ["אֲנִי אֲסַפֵּר עָלֶיךָ לְכָל הַחֲבֵרִים!", "I'll tell all my friends about you!", "אֲנִי אֲסַפֵּר עָלַיִךְ לְכָל הַחֲבֵרִים!"]
        ]
      } },

    { id: "tourist-1", kind: "tourist", name: ["מַייק", "Mike"],
      look: { g: "m", age: "adult", skin: "s1", hair: "short", hairColor: "red", beard: "none", hat: "cap", glasses: true, shirt: "#4361ee", apron: null, extra: "none" },
      pay: [1.3, 2.0], wants: ["souvenir", "jewelry", "shell", "stone", "craft"],
      lines: {
        hello: [
          ["שָׁלוֹם! אֲנִי מֵאֲמֶרִיקָה. אֲנִי לוֹמֵד עִבְרִית!", "Shalom! I'm from America. I'm learning Hebrew!"],
          ["סְלִיחָה... אַתָּה מְדַבֵּר אַנְגְּלִית? לֹא? טוֹב, עִבְרִית!", "Excuse me... do you speak English? No? Okay, Hebrew!", "סְלִיחָה... אַתְּ מְדַבֶּרֶת אַנְגְּלִית? לֹא? טוֹב, עִבְרִית!"],
          ["הַיי! זֶה הַיּוֹם הָרִאשׁוֹן שֶׁלִּי בִּירוּשָׁלַיִם!", "Hi! It's my first day in Jerusalem!"]
        ],
        want: [
          ["יֵשׁ לְךָ {item}? לְמַזְכֶּרֶת.", "Do you have {item}? As a souvenir.", "יֵשׁ לָךְ {item}? לְמַזְכֶּרֶת."],
          ["אֲנִי מְחַפֵּשׂ {item}. בִּשְׁבִיל אִמָּא שֶׁלִּי.", "I'm looking for {item}. For my mom."],
          ["אֶפְשָׁר לְקַבֵּל {item}? אִשְׁתִּי אוֹהֶבֶת.", "Can I get {item}? My wife loves that."]
        ],
        howmuch: [
          ["כַּמָּה זֶה... עוֹלֶה? נָכוֹן?", "How much does it... cost? Did I say it right?"],
          ["סְלִיחָה, מָה הַמְּחִיר?", "Excuse me, what's the price?"],
          ["כַּמָּה זֶה בִּשְׁקָלִים?", "How much is it in shekels?"]
        ],
        counter: [
          ["{price}? הַמַּדְרִיךְ אָמַר לְהִתְמַקֵּחַ. {offer}?", "{price}? The guide said to haggle. {offer}?"],
          ["אֶה... {price}? אוּלַי {offer}?", "Uh... {price}? Maybe {offer}?"],
          ["{price} זֶה קְצָת יָקָר. {offer}, בְּבַקָּשָׁה?", "{price} is a bit expensive. {offer}, please?"]
        ],
        accept: [
          ["{price}? אוֹקֵיי! זֶה בְּסֵדֶר!", "{price}? Okay! That's fine!"],
          ["מְצֻיָּן! אֲנִי קוֹנֶה!", "Great! I'm buying!"],
          ["טוֹב, {price}. הִנֵּה הַכֶּסֶף!", "Okay, {price}. Here's the money!"]
        ],
        leave: [
          ["אֶה... אֲנִי צָרִיךְ לַחְשֹׁב. תּוֹדָה!", "Uh... I need to think. Thanks!"],
          ["סְלִיחָה, הָאוֹטוֹבּוּס שֶׁל הַטִּיּוּל! בַּיי!", "Sorry, the tour bus! Bye!"],
          ["זֶה יָקָר מִדַּי בִּשְׁבִילִי. שָׁלוֹם!", "That's too expensive for me. Shalom!"]
        ],
        thanks: [
          ["תּוֹדָה רַבָּה! אָמַרְתִּי נָכוֹן? תּוֹדָה רַבָּה!", "Thank you very much! Did I say it right? Toda raba!"],
          ["מַדְהִים! אִמָּא שֶׁלִּי תֹּאהַב אֶת זֶה!", "Amazing! My mom will love it!"],
          ["תּוֹדָה! יְרוּשָׁלַיִם הִיא הֲכִי יָפָה!", "Thanks! Jerusalem is the most beautiful!"]
        ]
      } },

    { id: "tourist-2", kind: "tourist", name: ["מָרִי", "Marie"],
      look: { g: "f", age: "adult", skin: "s1", hair: "long", hairColor: "brown", beard: "none", hat: "sunhat", glasses: false, shirt: "#f1c0e8", apron: null, extra: "scarf" },
      pay: [1.3, 1.9], wants: ["jewelry", "beauty", "craft", "spice", "clothing"],
      lines: {
        hello: [
          ["בּוֹנְז׳וּר... אוּפְּס, שָׁלוֹם!", "Bonjour... oops, shalom!"],
          ["שָׁלוֹם! אֲנִי מִפָּרִיז. כָּאן הַכֹּל כָּל כָּךְ צִבְעוֹנִי!", "Hello! I'm from Paris. Everything here is so colorful!"],
          ["סְלִיחָה, אֶפְשָׁר לְהִסְתַּכֵּל?", "Excuse me, may I look?"]
        ],
        want: [
          ["יֵשׁ לְךָ {item}? רָאִיתִי בָּאִינְסְטָגְרָם!", "Do you have {item}? I saw it on Instagram!", "יֵשׁ לָךְ {item}? רָאִיתִי בָּאִינְסְטָגְרָם!"],
          ["אֲנִי מְחַפֶּשֶׂת {item}. מַשֶּׁהוּ מְיֻחָד.", "I'm looking for {item}. Something special."],
          ["אוּלַי יֵשׁ לְךָ {item}? בִּשְׁבִיל הַחֲבֵרָה שֶׁלִּי.", "Maybe you have {item}? For my friend.", "אוּלַי יֵשׁ לָךְ {item}? בִּשְׁבִיל הַחֲבֵרָה שֶׁלִּי."]
        ],
        howmuch: [
          ["כַּמָּה זֶה, בְּבַקָּשָׁה?", "How much is it, please?"],
          ["וּמָה הַמְּחִיר?", "And what's the price?"],
          ["זֶה יָפֶה! כַּמָּה?", "It's lovely! How much?"]
        ],
        counter: [
          ["{price}? אוֹ לָה לָה. {offer}?", "{price}? Oh la la. {offer}?"],
          ["{price}? בְּפָּרִיז זֶה יוֹתֵר זוֹל! {offer}?", "{price}? In Paris it's cheaper! {offer}?"],
          ["אֲנִי יוֹדַעַת שֶׁפֹּה מִתְמַקְּחִים. {price}? {offer}!", "I know you haggle here. {price}? {offer}!"]
        ],
        accept: [
          ["{price}? טוֹב, מָנִיפִיק!", "{price}? Okay, magnifique!"],
          ["בְּסֵדֶר, אֲנִי לוֹקַחַת!", "Fine, I'll take it!"],
          ["{price}, סָגַרְנוּ. לָמַדְתִּי אֶת הַמִּלָּה הַזֹּאת אֶתְמוֹל!", "{price}, deal. I learned that word yesterday!"]
        ],
        leave: [
          ["חֲבָל... זֶה יָקָר מִדַּי. אוֹ רְבוּאָר!", "Too bad... it's too expensive. Au revoir!"],
          ["אֲנִי אֶחְשֹׁב עַל זֶה. אוּלַי מָחָר.", "I'll think about it. Maybe tomorrow."],
          ["לֹא, תּוֹדָה. אֲנִי מְמַהֶרֶת לַכֹּתֶל.", "No, thanks. I'm hurrying to the Western Wall."]
        ],
        thanks: [
          ["מֶרְסִי! זֹאת אוֹמֶרֶת, תּוֹדָה!", "Merci! I mean, thank you!"],
          ["תּוֹדָה רַבָּה! זֶה מְקֻסָּם!", "Thank you so much! It's charming!"],
          ["נֶהֱדָר! זֶה יִהְיֶה בַּבַּיִת שֶׁלִּי בְּפָּרִיז.", "Wonderful! This will be in my home in Paris."]
        ]
      } },

    { id: "collector-1", kind: "collector", name: ["דּוֹב", "Dov"],
      look: { g: "m", age: "old", skin: "s2", hair: "short", hairColor: "white", beard: "full", hat: "none", glasses: true, shirt: "#6b705c", apron: null, extra: "pencil" },
      pay: [1.1, 1.7], wants: ["coin", "antique", "fossil", "stone"],
      lines: {
        hello: [
          ["צָהֳרַיִם טוֹבִים. אֲנִי פְּרוֹפֶסוֹר {name}, אַסְפָן.", "Good afternoon. I'm Professor {name}, a collector."],
          ["שָׁלוֹם, צָעִיר. יֵשׁ מַשֶּׁהוּ מְעַנְיֵן הַיּוֹם?", "Hello, young man. Anything interesting today?", "שָׁלוֹם, צְעִירָה. יֵשׁ מַשֶּׁהוּ מְעַנְיֵן הַיּוֹם?"],
          ["אָה, דּוּכָן חָדָשׁ. נִרְאֶה, נִרְאֶה...", "Ah, a new stall. Let's see, let's see..."]
        ],
        want: [
          ["יֵשׁ לְךָ {item}? זֶה חָסֵר לִי בָּאֹסֶף.", "Do you have {item}? It's missing from my collection.", "יֵשׁ לָךְ {item}? זֶה חָסֵר לִי בָּאֹסֶף."],
          ["אֲנִי מְחַפֵּשׂ {item}. בְּמַצָּב טוֹב, כַּמּוּבָן.", "I'm looking for {item}. In good condition, of course."],
          ["{item}... שָׁלוֹשׁ שָׁנִים אֲנִי מְחַפֵּשׂ. יֵשׁ לְךָ?", "{item}... I've been looking for three years. Do you have it?", "{item}... שָׁלוֹשׁ שָׁנִים אֲנִי מְחַפֵּשׂ. יֵשׁ לָךְ?"]
        ],
        howmuch: [
          ["וְכַמָּה אַתָּה מְבַקֵּשׁ?", "And how much are you asking?", "וְכַמָּה אַתְּ מְבַקֶּשֶׁת?"],
          ["מָה הַמְּחִיר? וּבְלִי מְחִירֵי תַּיָּרִים.", "What's the price? And no tourist prices."],
          ["מְעַנְיֵן מְאֹד. כַּמָּה?", "Very interesting. How much?"]
        ],
        counter: [
          ["{price}? בַּקָּטָלוֹג זֶה פָּחוֹת. {offer}.", "{price}? In the catalog it's less. {offer}."],
          ["{price}? יֵשׁ פֹּה סֶדֶק קָטָן. {offer}.", "{price}? There's a small crack here. {offer}."],
          ["{price} זֶה מֻגְזָם. אֲנִי מַצִּיעַ {offer}.", "{price} is too much. I offer {offer}."]
        ],
        accept: [
          ["{price}. מְקֻבָּל.", "{price}. Agreed."],
          ["טוֹב מְאֹד. עִסְקָה הוֹגֶנֶת.", "Very well. A fair deal."],
          ["{price}... נוּ, בִּשְׁבִיל הַמַּדָּע.", "{price}... well, for science."]
        ],
        leave: [
          ["לֹא, תּוֹדָה. זֶה לֹא שָׁוֶה אֶת זֶה.", "No, thank you. It's not worth it."],
          ["אֲנִי אֲחַכֶּה. אַסְפָן טוֹב יוֹדֵעַ לְחַכּוֹת.", "I'll wait. A good collector knows how to wait."],
          ["חֲבָל. יוֹם טוֹב לְךָ.", "A pity. Good day to you.", "חֲבָל. יוֹם טוֹב לָךְ."]
        ],
        thanks: [
          ["תּוֹדָה. סוֹף סוֹף, אַחֲרֵי שָׁלוֹשׁ שָׁנִים!", "Thank you. Finally, after three years!"],
          ["מְצֻיָּן. זֶה יִכָּנֵס לַוִּיטְרִינָה.", "Excellent. This goes into the display case."],
          ["תּוֹדָה, צָעִיר. יֵשׁ לְךָ עַיִן טוֹבָה.", "Thank you, young man. You have a good eye.", "תּוֹדָה, צְעִירָה. יֵשׁ לָךְ עַיִן טוֹבָה."]
        ]
      } },

    { id: "collector-2", kind: "collector", name: ["הִילָה", "Hila"],
      look: { g: "f", age: "adult", skin: "s3", hair: "ponytail", hairColor: "black", beard: "none", hat: "cap", glasses: false, shirt: "#2a9d8f", apron: null, extra: "necklace" },
      pay: [1.1, 1.8], wants: ["shell", "crystal", "stone", "beach"],
      lines: {
        hello: [
          ["הַיי! אֲנִי אוֹסֶפֶת צְדָפִים. יֵשׁ לְךָ?", "Hi! I collect shells. Got any?", "הַיי! אֲנִי אוֹסֶפֶת צְדָפִים. יֵשׁ לָךְ?"],
          ["שָׁלוֹם! רָאִיתִי אֶת הַדּוּכָן שֶׁלְּךָ בַּטִּיקְטוֹק!", "Hello! I saw your stall on TikTok!", "שָׁלוֹם! רָאִיתִי אֶת הַדּוּכָן שֶׁלָּךְ בַּטִּיקְטוֹק!"],
          ["אַהֲלָן! אֲנִי {name}. אֲנִי מְשֻׁגַּעַת עַל אֲבָנִים.", "Hey! I'm {name}. I'm crazy about stones."]
        ],
        want: [
          ["יֵשׁ לְךָ {item}? אֲנִי חַיֶּבֶת!", "Do you have {item}? I must have it!", "יֵשׁ לָךְ {item}? אֲנִי חַיֶּבֶת!"],
          ["אֲנִי מְחַפֶּשֶׂת {item} לָאֹסֶף שֶׁלִּי.", "I'm looking for {item} for my collection."],
          ["חָסֵר לִי רַק דָּבָר אֶחָד: {item}! יֵשׁ?", "I'm missing just one thing: {item}! Got it?"]
        ],
        howmuch: [
          ["כַּמָּה? תַּגִּיד מַהֵר, אֲנִי מִתְרַגֶּשֶׁת!", "How much? Say it fast, I'm excited!", "כַּמָּה? תַּגִּידִי מַהֵר, אֲנִי מִתְרַגֶּשֶׁת!"],
          ["כַּמָּה זֶה עוֹלֶה?", "How much does it cost?"],
          ["וָאוּ. וְכַמָּה?", "Wow. And how much?"]
        ],
        counter: [
          ["{price}? אֲנִי סְטוּדֶנְטִית! {offer}?", "{price}? I'm a student! {offer}?"],
          ["{price}... בַּחוֹף מָצָאתִי כָּזֶה בְּחִנָּם. {offer}?", "{price}... I found one like it on the beach for free. {offer}?"],
          ["אוּלַי {offer} בִּמְקוֹם {price}?", "Maybe {offer} instead of {price}?"]
        ],
        accept: [
          ["{price}? כֵּן! כֵּן! כֵּן!", "{price}? Yes! Yes! Yes!"],
          ["טוֹב, {price}. זֶה שָׁוֶה כָּל שֶׁקֶל.", "Okay, {price}. It's worth every shekel."],
          ["סָגַרְנוּ! הִנֵּה הַכֶּסֶף!", "Deal! Here's the money!"]
        ],
        leave: [
          ["אוּף, יָקָר לִי. אֲנִי אֶמְצָא בַּחוֹף.", "Ugh, too pricey for me. I'll find one on the beach."],
          ["לֹא הַיּוֹם. אֲבָל אֲנִי עוֹקֶבֶת אַחֲרֶיךָ!", "Not today. But I'm following you!", "לֹא הַיּוֹם. אֲבָל אֲנִי עוֹקֶבֶת אַחֲרַיִךְ!"],
          ["חֲבָל... טוֹב, בַּיי.", "Too bad... okay, bye."]
        ],
        thanks: [
          ["תּוֹדָה! זֶה הַיּוֹם הֲכִי טוֹב שֶׁלִּי!", "Thanks! This is my best day!"],
          ["וָאוּ, תּוֹדָה! אֲנִי מְצַלֶּמֶת אֶת זֶה עַכְשָׁו.", "Wow, thanks! I'm taking a photo of it right now."],
          ["תּוֹדָה! אַתָּה אַגָּדָה!", "Thanks! You're a legend!", "תּוֹדָה! אַתְּ אַגָּדָה!"]
        ]
      } },

    { id: "chef-1", kind: "chef", name: ["אָסָף", "Assaf"],
      look: { g: "m", age: "adult", skin: "s3", hair: "short", hairColor: "black", beard: "stubble", hat: "bandana", glasses: false, shirt: "#ffffff", apron: "#264653", extra: "none" },
      pay: [0.95, 1.3], wants: ["produce", "spice", "food", "drink"],
      lines: {
        hello: [
          ["בֹּקֶר! אֲנִי שֶׁף, וַאֲנִי מְמַהֵר.", "Morning! I'm a chef, and I'm in a hurry."],
          ["שָׁלוֹם, אָחִי. מָה טָרִי הַיּוֹם?", "Hello, bro. What's fresh today?", "שָׁלוֹם, אֲחוֹתִי. מָה טָרִי הַיּוֹם?"],
          ["יֵשׁ לִי מִסְעָדָה מֵאָה מֶטֶר מִכָּאן. נִרְאֶה מָה יֵשׁ.", "I have a restaurant a hundred meters from here. Let's see what you've got."]
        ],
        want: [
          ["יֵשׁ לְךָ {item}? אֲנִי צָרִיךְ לַתַּפְרִיט.", "Do you have {item}? I need it for the menu.", "יֵשׁ לָךְ {item}? אֲנִי צָרִיךְ לַתַּפְרִיט."],
          ["תֵּן לִי {item}. הֲכִי טוֹב שֶׁיֵּשׁ.", "Give me {item}. The best you've got.", "תְּנִי לִי {item}. הֲכִי טוֹב שֶׁיֵּשׁ."],
          ["אֲנִי מְחַפֵּשׂ {item}. לַמָּנָה הַחֲדָשָׁה שֶׁלִּי.", "I'm looking for {item}. For my new dish."]
        ],
        howmuch: [
          ["כַּמָּה? וּמְחִיר שֶׁל מִסְעָדָה, אָחִי.", "How much? And give me a restaurant price, bro.", "כַּמָּה? וּמְחִיר שֶׁל מִסְעָדָה, אֲחוֹתִי."],
          ["כַּמָּה זֶה? תַּגִּיד מַהֵר.", "How much? Say it quickly.", "כַּמָּה זֶה? תַּגִּידִי מַהֵר."],
          ["מָה הַמְּחִיר הַיּוֹם?", "What's the price today?"]
        ],
        counter: [
          ["{price}? אֲנִי קוֹנֶה כָּל שָׁבוּעַ! {offer}.", "{price}? I buy every week! {offer}."],
          ["{price}? בַּשּׁוּק הַסִּיטוֹנָאִי זֶה פָּחוֹת. {offer}.", "{price}? At the wholesale market it's less. {offer}."],
          ["אָחִי, {price}? תֵּן {offer} וַאֲנִי חוֹזֵר מָחָר.", "Bro, {price}? Make it {offer} and I'll be back tomorrow.", "אֲחוֹתִי, {price}? תְּנִי {offer} וַאֲנִי חוֹזֵר מָחָר."]
        ],
        accept: [
          ["{price}. סָגַרְנוּ, יַאלְלָה.", "{price}. Deal, yalla."],
          ["טוֹב. זֶה אֵיכוּתִי, זֶה שָׁוֶה.", "Okay. It's quality, it's worth it."],
          ["{price}, מְצֻיָּן. תָּבוֹא לֶאֱכֹל אֶצְלִי!", "{price}, great. Come eat at my place!", "{price}, מְצֻיָּן. תָּבוֹאִי לֶאֱכֹל אֶצְלִי!"]
        ],
        leave: [
          ["לֹא, יָקָר לִי. יֵשׁ לִי מִסְעָדָה, לֹא בַּנְק.", "No, too pricey. I have a restaurant, not a bank."],
          ["אֵין לִי זְמַן לָזֶה. בַּיי!", "No time for this. Bye!"],
          ["אֲנִי אֶקְנֶה אֵצֶל מוֹשִׁיקוֹ.", "I'll buy from Moshiko."]
        ],
        thanks: [
          ["תּוֹדָה, אָחִי. הַמָּנָה תִּהְיֶה אֵשׁ!", "Thanks, bro. The dish is going to be fire!", "תּוֹדָה, אֲחוֹתִי. הַמָּנָה תִּהְיֶה אֵשׁ!"],
          ["מְעֻלֶּה. אֲנִי אֶכְתֹּב אֶת הַשֵּׁם שֶׁלְּךָ בַּתַּפְרִיט.", "Excellent. I'll put your name on the menu.", "מְעֻלֶּה. אֲנִי אֶכְתֹּב אֶת הַשֵּׁם שֶׁלָּךְ בַּתַּפְרִיט."],
          ["תּוֹדָה! נִתְרָאֶה בַּשָּׁבוּעַ הַבָּא.", "Thanks! See you next week."]
        ]
      } },

    { id: "grandma-1", kind: "grandma", name: ["רִבְקָה", "Rivka"],
      look: { g: "f", age: "old", skin: "s3", hair: "bun", hairColor: "gray", beard: "none", hat: "none", glasses: true, shirt: "#9d4edd", apron: null, extra: "scarf" },
      pay: [0.75, 1.05], wants: ["produce", "sweet", "home", "flower"],
      lines: {
        hello: [
          ["שָׁלוֹם, חָמוּד. מָה אַתָּה מוֹכֵר פֹּה?", "Hello, dear. What are you selling here?", "שָׁלוֹם, חֲמוּדָה. מָה אַתְּ מוֹכֶרֶת פֹּה?"],
          ["אוֹי, הָרַגְלַיִם שֶׁלִּי. טוֹב, נִרְאֶה מָה יֵשׁ.", "Oy, my legs. Okay, let's see what you've got."],
          ["בֹּקֶר טוֹב. אָכַלְתָּ הַיּוֹם? אַתָּה רָזֶה!", "Good morning. Have you eaten today? You're so thin!", "בֹּקֶר טוֹב. אָכַלְתְּ הַיּוֹם? אַתְּ רָזָה!"]
        ],
        want: [
          ["יֵשׁ לְךָ {item}? לַנְּכָדִים.", "Do you have {item}? For the grandkids.", "יֵשׁ לָךְ {item}? לַנְּכָדִים."],
          ["אֲנִי צְרִיכָה {item} לְשַׁבָּת.", "I need {item} for Shabbat."],
          ["תַּגִּיד, יֵשׁ {item}? אֲבָל טוֹב, לֹא שְׁטֻיּוֹת.", "Tell me, is there {item}? But good, not junk.", "תַּגִּידִי, יֵשׁ {item}? אֲבָל טוֹב, לֹא שְׁטֻיּוֹת."]
        ],
        howmuch: [
          ["נוּ, כַּמָּה?", "Well, how much?"],
          ["כַּמָּה אַתָּה רוֹצֶה עַל זֶה?", "How much do you want for it?", "כַּמָּה אַתְּ רוֹצָה עַל זֶה?"],
          ["וְכַמָּה זֶה? וְאַל תְּרַמֶּה אֶת סַבְתָּא!", "And how much? And don't cheat Grandma!", "וְכַמָּה זֶה? וְאַל תְּרַמִּי אֶת סַבְתָּא!"]
        ],
        counter: [
          ["{price}?! בַּזְּמַנִּים שֶׁלִּי זֶה עָלָה לִירָה! {offer}.", "{price}?! In my day this cost one lira! {offer}."],
          ["{price}? מָה, אַתָּה רוֹצֶה שֶׁאֶמְכֹּר אֶת הַבַּיִת? {offer}.", "{price}? What, you want me to sell my house? {offer}.", "{price}? מָה, אַתְּ רוֹצָה שֶׁאֶמְכֹּר אֶת הַבַּיִת? {offer}."],
          ["{price}? אֲנִי פֶּנְסְיוֹנֶרִית, חָמוּד. {offer}.", "{price}? I'm a pensioner, dear. {offer}.", "{price}? אֲנִי פֶּנְסְיוֹנֶרִית, חֲמוּדָה. {offer}."]
        ],
        accept: [
          ["נוּ, טוֹב, {price}. אַתָּה יֶלֶד טוֹב.", "Well, okay, {price}. You're a good kid.", "נוּ, טוֹב, {price}. אַתְּ יַלְדָּה טוֹבָה."],
          ["{price}... בְּסֵדֶר. אֲבָל רַק בִּגְלַל הַחִיּוּךְ.", "{price}... fine. But only because of the smile."],
          ["טוֹב, אֲנִי לוֹקַחַת. אַל תְּסַפֵּר לְבַעֲלִי.", "Okay, I'll take it. Don't tell my husband.", "טוֹב, אֲנִי לוֹקַחַת. אַל תְּסַפְּרִי לְבַעֲלִי."]
        ],
        leave: [
          ["יָקָר! אֵצֶל מוֹשִׁיקוֹ זֶה חֲצִי מְחִיר. שָׁלוֹם!", "Expensive! At Moshiko's it's half price. Goodbye!"],
          ["אוֹי, אוֹי. לֹא. אֲנִי הוֹלֶכֶת.", "Oy, oy. No. I'm leaving."],
          ["תִּתְבַּיֵּשׁ לְךָ! ...אֲבָל תֹּאכַל מַשֶּׁהוּ.", "Shame on you! ...But eat something.", "תִּתְבַּיְּשִׁי לָךְ! ...אֲבָל תֹּאכְלִי מַשֶּׁהוּ."]
        ],
        thanks: [
          ["תּוֹדָה, חָמוּד. שֶׁתִּהְיֶה בָּרִיא.", "Thank you, dear. Stay healthy.", "תּוֹדָה, חֲמוּדָה. שֶׁתִּהְיִי בְּרִיאָה."],
          ["תּוֹדָה, יַקִּירִי. תָּבוֹא לְשַׁבָּת, אֲנִי מְבַשֶּׁלֶת.", "Thanks, dear. Come for Shabbat, I'm cooking.", "תּוֹדָה, יַקִּירָתִי. תָּבוֹאִי לְשַׁבָּת, אֲנִי מְבַשֶּׁלֶת."],
          ["תּוֹדָה. הַנְּכָדִים יִשְׂמְחוּ.", "Thanks. The grandkids will be happy."]
        ]
      } },

    { id: "local-1", kind: "local", name: ["אַבְרָהָם", "Avraham"],
      look: { g: "m", age: "adult", skin: "s2", hair: "short", hairColor: "black", beard: "full", hat: "fedora", glasses: true, shirt: "#ffffff", apron: null, extra: "none" },
      pay: [0.85, 1.15], wants: ["food", "sweet", "flower", "produce", "home"],
      lines: {
        hello: [
          ["שָׁלוֹם עֲלֵיכֶם. יֵשׁ פֹּה דְּבָרִים לְשַׁבָּת?", "Shalom aleichem. Do you have things for Shabbat?"],
          ["בָּרוּךְ הַשֵּׁם, יוֹם יָפֶה. מָה יֵשׁ?", "Thank God, a beautiful day. What do you have?"],
          ["שָׁלוֹם. אִשְׁתִּי שָׁלְחָה אוֹתִי עִם רְשִׁימָה אֲרֻכָּה.", "Hello. My wife sent me with a long list."]
        ],
        want: [
          ["יֵשׁ לְךָ {item}? זֶה בָּרְשִׁימָה.", "Do you have {item}? It's on the list.", "יֵשׁ לָךְ {item}? זֶה בָּרְשִׁימָה."],
          ["אֲנִי צָרִיךְ {item}. לְשַׁבָּת, בְּעֶזְרַת הַשֵּׁם.", "I need {item}. For Shabbat, God willing."],
          ["אוּלַי יֵשׁ {item}? יֵשׁ לִי שְׁמוֹנָה יְלָדִים.", "Maybe there's {item}? I have eight kids."]
        ],
        howmuch: [
          ["כַּמָּה זֶה, בְּבַקָּשָׁה?", "How much is it, please?"],
          ["וְכַמָּה זֶה עוֹלֶה?", "And how much does it cost?"],
          ["מָה הַמְּחִיר? יֵשׁ הֲנָחָה לְמִשְׁפָּחָה גְּדוֹלָה?", "What's the price? Is there a big-family discount?"]
        ],
        counter: [
          ["{price}? שְׁמוֹנָה יְלָדִים, יְדִידִי. {offer}?", "{price}? Eight kids, my friend. {offer}?", "{price}? שְׁמוֹנָה יְלָדִים, גְּבִרְתִּי. {offer}?"],
          ["{price}... אוּלַי {offer}, וְכֻלָּם מְרֻצִּים?", "{price}... maybe {offer}, and everyone's happy?"],
          ["{price}? בְּיוֹם שִׁשִּׁי בַּצָּהֳרַיִם זֶה {offer}.", "{price}? On Friday afternoon this goes for {offer}."]
        ],
        accept: [
          ["{price}. בְּסֵדֶר גָּמוּר.", "{price}. Perfectly fine."],
          ["טוֹב, בָּרוּךְ הַשֵּׁם. אֲנִי לוֹקֵחַ.", "Okay, thank God. I'll take it."],
          ["{price}, סָגַרְנוּ. אִשְׁתִּי תִּהְיֶה מְרֻצָּה.", "{price}, deal. My wife will be pleased."]
        ],
        leave: [
          ["לֹא, תּוֹדָה. אֲנִי אֶשְׁאַל אֶת אִשְׁתִּי.", "No, thanks. I'll ask my wife."],
          ["יָקָר מִדַּי בִּשְׁבִילִי. שַׁבָּת שָׁלוֹם.", "Too expensive for me. Shabbat shalom."],
          ["אוּלַי פַּעַם אַחֶרֶת, בְּעֶזְרַת הַשֵּׁם.", "Maybe another time, God willing."]
        ],
        thanks: [
          ["תּוֹדָה רַבָּה. שַׁבָּת שָׁלוֹם!", "Thank you very much. Shabbat shalom!"],
          ["שֶׁתִּהְיֶה לְךָ פַּרְנָסָה טוֹבָה.", "May you make a good living.", "שֶׁתִּהְיֶה לָךְ פַּרְנָסָה טוֹבָה."],
          ["תּוֹדָה. אִשְׁתִּי תַּגִּיד: סוֹף סוֹף קָנִיתָ נָכוֹן!", "Thanks. My wife will say: finally you bought the right thing!"]
        ]
      } },

    { id: "teacher-1", kind: "teacher", name: ["רָנָא", "Rana"],
      look: { g: "f", age: "adult", skin: "s4", hair: "long", hairColor: "black", beard: "none", hat: "none", glasses: true, shirt: "#ffb4a2", apron: null, extra: "scarf" },
      pay: [0.9, 1.2], wants: ["book", "craft", "toy", "stone", "shell"],
      lines: {
        hello: [
          ["שָׁלוֹם! אֲנִי מוֹרָה, וַאֲנִי מְחַפֶּשֶׂת דְּבָרִים לַכִּתָּה.", "Hello! I'm a teacher, and I'm looking for things for my class."],
          ["מַרְחַבָּא! זֶה ׳שָׁלוֹם׳ בַּעֲרָבִית.", "Marhaba! That's 'hello' in Arabic."],
          ["צָהֳרַיִם טוֹבִים. אֵיזֶה דּוּכָן יָפֶה!", "Good afternoon. What a beautiful stall!"]
        ],
        want: [
          ["יֵשׁ לְךָ {item}? לַשִּׁעוּר עַל הַטֶּבַע.", "Do you have {item}? For the nature lesson.", "יֵשׁ לָךְ {item}? לַשִּׁעוּר עַל הַטֶּבַע."],
          ["אֲנִי צְרִיכָה {item}. הַתַּלְמִידִים יִשְׂמְחוּ.", "I need {item}. The students will be happy."],
          ["תַּגִּיד, יֵשׁ לְךָ {item}? לַתַּעֲרוּכָה בְּבֵית הַסֵּפֶר.", "Tell me, do you have {item}? For the exhibit at school.", "תַּגִּידִי, יֵשׁ לָךְ {item}? לַתַּעֲרוּכָה בְּבֵית הַסֵּפֶר."]
        ],
        howmuch: [
          ["וְכַמָּה עוֹלֶה דָּבָר כָּזֶה?", "And how much does something like that cost?"],
          ["כַּמָּה? יֵשׁ הֲנָחָה לְמוֹרִים?", "How much? Is there a teacher discount?"],
          ["מָה הַמְּחִיר, בְּבַקָּשָׁה?", "What's the price, please?"]
        ],
        counter: [
          ["{price}? מַשְׂכֹּרֶת שֶׁל מוֹרָה, אַתָּה יוֹדֵעַ... {offer}?", "{price}? A teacher's salary, you know... {offer}?", "{price}? מַשְׂכֹּרֶת שֶׁל מוֹרָה, אַתְּ יוֹדַעַת... {offer}?"],
          ["{price} זֶה קְצָת הַרְבֵּה. {offer}?", "{price} is a bit much. {offer}?"],
          ["זֶה לַיְּלָדִים! {price}? אוּלַי {offer}.", "It's for the kids! {price}? Maybe {offer}."]
        ],
        accept: [
          ["{price}, מְצֻיָּן. הַתַּלְמִידִים יִשְׂמְחוּ!", "{price}, excellent. The students will be happy!"],
          ["טוֹב, סָגַרְנוּ. תּוֹדָה עַל הַסַּבְלָנוּת.", "Okay, deal. Thanks for your patience."],
          ["{price}? יַאלְלָה, בְּסֵדֶר.", "{price}? Yalla, okay."]
        ],
        leave: [
          ["חֲבָל, זֶה מֵעַל הַתַּקְצִיב שֶׁלִּי.", "Too bad, it's over my budget."],
          ["אֲנִי אֶבְדֹּק עִם בֵּית הַסֵּפֶר. יוֹם טוֹב!", "I'll check with the school. Have a good day!"],
          ["לֹא, תּוֹדָה. מַעַ סַלָּאמָה.", "No, thanks. Ma'a salama."]
        ],
        thanks: [
          ["שׁוּקְרָן! זֹאת אוֹמֶרֶת, תּוֹדָה!", "Shukran! I mean, thank you!"],
          ["תּוֹדָה! לָמַדְתִּי מִמְּךָ מַשֶּׁהוּ הַיּוֹם.", "Thanks! I learned something from you today.", "תּוֹדָה! לָמַדְתִּי מִמֵּךְ מַשֶּׁהוּ הַיּוֹם."],
          ["תּוֹדָה. מָחָר זֶה כְּבָר בַּכִּתָּה!", "Thanks. Tomorrow it'll be in the classroom!"]
        ]
      } },

    { id: "student-1", kind: "student", name: ["תּוֹמֶר", "Tomer"],
      look: { g: "m", age: "adult", skin: "s5", hair: "curly", hairColor: "black", beard: "stubble", hat: "none", glasses: true, shirt: "#8338ec", apron: null, extra: "none" },
      pay: [0.7, 1.05], wants: ["book", "music", "food", "drink", "sweet"],
      lines: {
        hello: [
          ["הַיי, מָה קוֹרֶה? יֵשׁ פֹּה מַשֶּׁהוּ זוֹל?", "Hey, what's up? Anything cheap here?"],
          ["אַהֲלָן! אֲנִי סְטוּדֶנְט, אָז... תִּתְחַשֵּׁב.", "Hi! I'm a student, so... go easy on me.", "אַהֲלָן! אֲנִי סְטוּדֶנְט, אָז... תִּתְחַשְּׁבִי."],
          ["שָׁלוֹם! יֵשׁ לִי עוֹד שָׁעָה עַד הַהַרְצָאָה.", "Hello! I've got an hour until my lecture."]
        ],
        want: [
          ["יֵשׁ לְךָ {item}? זוֹל, כֵּן?", "Do you have {item}? Cheap, right?", "יֵשׁ לָךְ {item}? זוֹל, כֵּן?"],
          ["אֲנִי מְחַפֵּשׂ {item}. לַשֻּׁתָּפִים בַּדִּירָה.", "I'm looking for {item}. For my roommates."],
          ["אוּלַי יֵשׁ {item}? הַחֲבֵרִים שֶׁלִּי בָּאִים הָעֶרֶב.", "Maybe there's {item}? My friends are coming over tonight."]
        ],
        howmuch: [
          ["כַּמָּה? תִּזְכֹּר, סְטוּדֶנְט.", "How much? Remember, I'm a student.", "כַּמָּה? תִּזְכְּרִי, סְטוּדֶנְט."],
          ["כַּמָּה זֶה? בְּמִסְפָּרִים קְטַנִּים, בְּבַקָּשָׁה.", "How much? In small numbers, please."],
          ["וְזֶה? כַּמָּה?", "And this? How much?"]
        ],
        counter: [
          ["{price}? אָחִי, אֲנִי חַי עַל פִּתָּה וְחוּמוּס. {offer}?", "{price}? Bro, I live on pita and hummus. {offer}?", "{price}? אֲחוֹתִי, אֲנִי חַי עַל פִּתָּה וְחוּמוּס. {offer}?"],
          ["{price}? יֵשׁ לִי {offer} וְכַרְטִיס רַב־קַו רֵיק.", "{price}? I have {offer} and an empty bus card."],
          ["{price}?! אוּלַי {offer}? שְׂכַר דִּירָה בִּירוּשָׁלַיִם, אַתָּה יוֹדֵעַ.", "{price}?! Maybe {offer}? Rent in Jerusalem, you know.", "{price}?! אוּלַי {offer}? שְׂכַר דִּירָה בִּירוּשָׁלַיִם, אַתְּ יוֹדַעַת."]
        ],
        accept: [
          ["{price}? אוֹקֵיי, שָׁוֶה!", "{price}? Okay, worth it!"],
          ["סַבָּבָה, סָגַרְנוּ.", "Cool, deal."],
          ["{price}... טוֹב, לֹא אֹכַל צָהֳרַיִם. שָׁוֶה.", "{price}... okay, I'll skip lunch. Worth it."]
        ],
        leave: [
          ["יָקָר לִי, אָחִי. אוּלַי אַחֲרֵי הַמִּלְגָּה.", "Too pricey for me, bro. Maybe after my scholarship comes in.", "יָקָר לִי, אֲחוֹתִי. אוּלַי אַחֲרֵי הַמִּלְגָּה."],
          ["אוּף, אֲנִי מְאַחֵר לַהַרְצָאָה! בַּיי!", "Ugh, I'm late for my lecture! Bye!"],
          ["לֹא, תּוֹדָה. אֲנִי אֶחְזֹר אַחֲרֵי הַמִּבְחָנִים.", "No, thanks. I'll come back after exams."]
        ],
        thanks: [
          ["תּוֹדָה, אַתָּה תּוֹתָח!", "Thanks, you're awesome!", "תּוֹדָה, אַתְּ תּוֹתָחִית!"],
          ["תּוֹדָה! הַשֻּׁתָּפִים יִשְׂמְחוּ.", "Thanks! My roommates will be happy."],
          ["סַבָּבָה, תּוֹדָה! בְּהַצְלָחָה עִם הַדּוּכָן!", "Cool, thanks! Good luck with the stall!"]
        ]
      } },

    { id: "local-2", kind: "local", name: ["אוֹרְלִי", "Orly"],
      look: { g: "f", age: "adult", skin: "s3", hair: "short", hairColor: "red", beard: "none", hat: "none", glasses: false, shirt: "#ff006e", apron: null, extra: "earrings" },
      pay: [0.85, 1.15], wants: ["produce", "flower", "jewelry", "drink", "food"],
      lines: {
        hello: [
          ["מָה נִשְׁמָע, נְשָׁמָה? הַמּוֹנִית שֶׁלִּי בַּחֲנָיָה כְּפוּלָה, אָז מַהֵר!", "How's it going, dear? My taxi is double-parked, so quick!"],
          ["אַהֲלָן! אֲנִי נַהֶגֶת מוֹנִית, אֲנִי מַכִּירָה אֶת כָּל הַשּׁוּק.", "Hi! I'm a taxi driver, I know the whole market."],
          ["בֹּקֶר! מָה יֵשׁ לְךָ טוֹב הַיּוֹם?", "Morning! What have you got that's good today?", "בֹּקֶר! מָה יֵשׁ לָךְ טוֹב הַיּוֹם?"]
        ],
        want: [
          ["יֵשׁ לְךָ {item}? אֲנִי צְרִיכָה מַהֵר.", "Do you have {item}? I need it fast.", "יֵשׁ לָךְ {item}? אֲנִי צְרִיכָה מַהֵר."],
          ["תֵּן לִי {item}, נְשָׁמָה.", "Give me {item}, dear.", "תְּנִי לִי {item}, נְשָׁמָה."],
          ["אֲנִי מְחַפֶּשֶׂת {item}. לְאִמָּא שֶׁלִּי, הִיא בַּת שְׁמוֹנִים.", "I'm looking for {item}. For my mom, she's eighty."]
        ],
        howmuch: [
          ["כַּמָּה? מַהֵר, יֵשׁ לִי נוֹסֵעַ!", "How much? Quick, I have a passenger!"],
          ["כַּמָּה זֶה, מָאמִי?", "How much is it, honey?"],
          ["נוּ, כַּמָּה?", "Well, how much?"]
        ],
        counter: [
          ["{price}? מָה אֲנִי, תַּיֶּרֶת? {offer}.", "{price}? What am I, a tourist? {offer}."],
          ["{price}? אֲנִי מְקוֹמִית, נְשָׁמָה. {offer}.", "{price}? I'm a local, dear. {offer}."],
          ["{price}? זֶה שְׁתֵּי נְסִיעוֹת בַּמּוֹנִית! {offer}.", "{price}? That's two taxi rides! {offer}."]
        ],
        accept: [
          ["{price}? יַאלְלָה, סָגַרְנוּ!", "{price}? Yalla, deal!"],
          ["טוֹב, לוֹקַחַת. הִנֵּה, בְּלִי עֹדֶף.", "Okay, I'm taking it. Here, exact change."],
          ["{price}, הוֹגֵן. אַתָּה בְּסֵדֶר.", "{price}, fair. You're alright.", "{price}, הוֹגֵן. אַתְּ בְּסֵדֶר."]
        ],
        leave: [
          ["יָקָר! יַאלְלָה, הַנּוֹסֵעַ מְחַכֶּה. בַּיי!", "Expensive! Yalla, my passenger's waiting. Bye!"],
          ["לֹא, נְשָׁמָה. אֲנִי מַכִּירָה מְחִירִים.", "No, dear. I know prices."],
          ["תִּשְׁמַע, זֶה לֹא בִּשְׁבִילִי. בַּיי!", "Listen, it's not for me. Bye!", "תִּשְׁמְעִי, זֶה לֹא בִּשְׁבִילִי. בַּיי!"]
        ],
        thanks: [
          ["תּוֹדָה, נְשָׁמָה! צָרִיךְ מוֹנִית? תִּתְקַשֵּׁר!", "Thanks, dear! Need a taxi? Call me!", "תּוֹדָה, נְשָׁמָה! צְרִיכָה מוֹנִית? תִּתְקַשְּׁרִי!"],
          ["תּוֹדָה! אִמָּא שֶׁלִּי תִּשְׂמַח.", "Thanks! My mom will be happy."],
          ["סַבָּבָה, תּוֹדָה. יוֹם טוֹב לְךָ!", "Cool, thanks. Have a good day!", "סַבָּבָה, תּוֹדָה. יוֹם טוֹב לָךְ!"]
        ]
      } }
  ],

  street: [
    // ───────────── market ─────────────
    { id: "busker", zone: "market", name: ["אֵלִי", "Eli"],
      look: { g: "m", age: "adult", skin: "s5", hair: "curly", hairColor: "black", beard: "short", hat: "none", glasses: false, shirt: "#ff9f1c", apron: null, extra: "necklace" },
      lines: { chat: [
        ["דַּרְבּוּקָה! תִּשְׁמַע: דּוּם, טַק, טַק!", "Darbuka! Listen: doom, tak, tak!", "דַּרְבּוּקָה! תִּשְׁמְעִי: דּוּם, טַק, טַק!"],
        ["בַּלַּיְלָה הַשּׁוּק מָלֵא מוּזִיקָה. תָּבוֹא!", "At night the market is full of music. Come!", "בַּלַּיְלָה הַשּׁוּק מָלֵא מוּזִיקָה. תָּבוֹאִי!"],
        ["רוֹצֶה לְנַסּוֹת? שִׂים יָד פֹּה, וְתַכֶּה!", "Want to try? Put your hand here, and hit!", "רוֹצָה לְנַסּוֹת? שִׂימִי יָד פֹּה, וְתַכִּי!"],
        ["עַל הַתְּרִיסִים שֶׁל הַחֲנֻיּוֹת יֵשׁ צִיּוּרִים שֶׁל פַּרְצוּפִים. תִּרְאֶה בַּלַּיְלָה!", "The shop shutters have painted faces on them. See them at night!", "עַל הַתְּרִיסִים שֶׁל הַחֲנֻיּוֹת יֵשׁ צִיּוּרִים שֶׁל פַּרְצוּפִים. תִּרְאִי בַּלַּיְלָה!"],
        ["מִי שֶׁשָּׂם מַטְבֵּעַ בַּכּוֹבַע, מְקַבֵּל שִׁיר!", "Whoever puts a coin in the hat gets a song!"],
        ["יוֹם שִׁשִּׁי פֹּה זֶה כְּמוֹ פֶסְטִיבָל.", "Friday here is like a festival."],
        ["אֲנִי מְנַגֵּן פֹּה עֶשֶׂר שָׁנִים. אֲפִילוּ הַיּוֹנִים מַכִּירוֹת אֶת הַשִּׁירִים.", "I've played here ten years. Even the pigeons know the songs."]
      ] } },

    { id: "shopper", zone: "market", name: ["פְּנִינָה", "Pnina"],
      look: { g: "f", age: "old", skin: "s4", hair: "bun", hairColor: "gray", beard: "none", hat: "tichel", glasses: false, shirt: "#06d6a0", apron: null, extra: "none" },
      lines: { chat: [
        ["אֶת עֲגָלַת הַקְּנִיּוֹת הַזֹּאת יֵשׁ לִי שְׁלוֹשִׁים שָׁנָה.", "I've had this shopping trolley for thirty years."],
        ["טִיפּ מִסַּבְתָּא: קוֹנִים בְּיוֹם שִׁשִּׁי בַּצָּהֳרַיִם, הַכֹּל זוֹל!", "A tip from Grandma: shop Friday at noon, everything's cheap!"],
        ["אַל תִּקְנֶה בַּדּוּכָן הָרִאשׁוֹן! תִּסְתּוֹבֵב קֹדֶם.", "Don't buy at the first stall! Walk around first.", "אַל תִּקְנִי בַּדּוּכָן הָרִאשׁוֹן! תִּסְתּוֹבְבִי קֹדֶם."],
        ["אַתָּה רוֹאֶה? מְלָפְפוֹן צָרִיךְ לִהְיוֹת קָשֶׁה, לֹא רַךְ.", "You see? A cucumber should be firm, not soft.", "אַתְּ רוֹאָה? מְלָפְפוֹן צָרִיךְ לִהְיוֹת קָשֶׁה, לֹא רַךְ."],
        ["אֲנִי מְבַשֶּׁלֶת לְעֶשְׂרִים אִישׁ כָּל שַׁבָּת. בָּרוּךְ הַשֵּׁם!", "I cook for twenty people every Shabbat. Thank God!"],
        ["הַשּׁוּק נִקְרָא עַל שֵׁם הַשְּׁכוּנָה, מַחֲנֵה יְהוּדָה.", "The market is named after the neighborhood, Machane Yehuda."],
        ["תָּמִיד תְּבַקֵּשׁ לִטְעֹם לִפְנֵי שֶׁקּוֹנִים. זֶה מֻתָּר!", "Always ask to taste before you buy. It's allowed!", "תָּמִיד תְּבַקְּשִׁי לִטְעֹם לִפְנֵי שֶׁקּוֹנִים. זֶה מֻתָּר!"]
      ] } },

    // ───────────── town ─────────────
    { id: "guide", zone: "town", name: ["נוּרִית", "Nurit"],
      look: { g: "f", age: "adult", skin: "s2", hair: "short", hairColor: "brown", beard: "none", hat: "sunhat", glasses: true, shirt: "#118ab2", apron: null, extra: "scarf" },
      lines: { chat: [
        ["שָׁלוֹם! אֲנִי מַדְרִיכַת טִיּוּלִים. שְׁאֵלוֹת?", "Hello! I'm a tour guide. Questions?"],
        ["אֶת הַחוֹמוֹת שֶׁל הָעִיר הָעַתִּיקָה בָּנָה סֻלְטָן סֻלֵימָאן.", "Sultan Suleiman built the walls of the Old City."],
        ["לָעִיר הָעַתִּיקָה יֵשׁ שְׁמוֹנָה שְׁעָרִים. אֶחָד סָגוּר!", "The Old City has eight gates. One of them is sealed!"],
        ["רוֹצֶה לָלֶכֶת לַכֹּתֶל? יָשָׁר, וְאַחַר כָּךְ שְׂמֹאלָה.", "Want to go to the Western Wall? Straight, and then left.", "רוֹצָה לָלֶכֶת לַכֹּתֶל? יָשָׁר, וְאַחַר כָּךְ שְׂמֹאלָה."],
        ["תָּמִיד תִּשְׁתֶּה מַיִם! בִּירוּשָׁלַיִם יֵשׁ הַרְבֵּה עֲלִיּוֹת.", "Always drink water! Jerusalem has lots of uphill.", "תָּמִיד תִּשְׁתִּי מַיִם! בִּירוּשָׁלַיִם יֵשׁ הַרְבֵּה עֲלִיּוֹת."],
        ["תַּעֲלֶה עַל הַחוֹמוֹת, הַנּוֹף מַדְהִים!", "Go up on the walls, the view is amazing!", "תַּעֲלִי עַל הַחוֹמוֹת, הַנּוֹף מַדְהִים!"],
        ["מִגְדַּל דָּוִד הוּא מוּזֵיאוֹן. בַּלַּיְלָה יֵשׁ שָׁם מוֹפַע אוֹרוֹת.", "The Tower of David is a museum. At night there's a light show there."]
      ] } },

    { id: "alley-kid", zone: "town", name: ["סָמִיר", "Samir"],
      look: { g: "m", age: "teen", skin: "s4", hair: "short", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#ef476f", apron: null, extra: "none" },
      lines: { chat: [
        ["אַהְלָן! הָלַכְתָּ לְאִבּוּד? כֻּלָּם הוֹלְכִים לְאִבּוּד פֹּה.", "Hi! Are you lost? Everyone gets lost here.", "אַהְלָן! הָלַכְתְּ לְאִבּוּד? כֻּלָּם הוֹלְכִים לְאִבּוּד פֹּה."],
        ["אֲנִי גָּר פֹּה מֵאָז שֶׁנּוֹלַדְתִּי. אֲנִי מַכִּיר כָּל סִמְטָה.", "I've lived here since I was born. I know every alley."],
        ["סוֹד: הָרְחוֹב הַזֶּה מַגִּיעַ לְשַׁעַר שְׁכֶם.", "A secret: this street leads to Damascus Gate."],
        ["הֶחָתוּלִים הֵם הַמְּלָכִים שֶׁל הָעִיר הָעַתִּיקָה.", "The cats are the kings of the Old City."],
        ["אֲנִי מְדַבֵּר עֲרָבִית, עִבְרִית וְאַנְגְּלִית. וּקְצָת סִינִית!", "I speak Arabic, Hebrew and English. And a little Chinese!"],
        ["פַּעַם מָצָאתִי מַטְבֵּעַ יָשָׁן בֵּין הָאֲבָנִים. אוּלַי גַּם אַתָּה תִּמְצָא!", "Once I found an old coin between the stones. Maybe you'll find one too!", "פַּעַם מָצָאתִי מַטְבֵּעַ יָשָׁן בֵּין הָאֲבָנִים. אוּלַי גַּם אַתְּ תִּמְצְאִי!"],
        ["בַּסִּמְטָאוֹת אֵין מְכוֹנִיּוֹת. רַק טְרַקְטוֹרִים קְטַנְטַנִּים!", "No cars in the alleys. Just tiny little tractors!"]
      ] } },

    // ───────────── nature ─────────────
    { id: "ranger", zone: "nature", name: ["אִיצִיק", "Itzik"],
      look: { g: "m", age: "adult", skin: "s3", hair: "short", hairColor: "brown", beard: "short", hat: "sunhat", glasses: false, shirt: "#606c38", apron: null, extra: "none" },
      lines: { chat: [
        ["שָׁלוֹם! אֲנִי פַּקָּח בִּרְשׁוּת הַטֶּבַע וְהַגַּנִּים.", "Hello! I'm a ranger with the Nature and Parks Authority."],
        ["רָאִיתָ יְעֵלִים? הֵם בָּאִים לִשְׁתּוֹת בְּעֵין גֶּדִי.", "Have you seen the ibexes? They come to drink at Ein Gedi.", "רָאִית יְעֵלִים? הֵם בָּאִים לִשְׁתּוֹת בְּעֵין גֶּדִי."],
        ["בַּמִּדְבָּר שׁוֹתִים מַיִם כָּל שָׁעָה. גַּם כְּשֶׁלֹּא צְמֵאִים!", "In the desert you drink water every hour. Even when you're not thirsty!"],
        ["תִּסְתַּכֵּל עַל הַשְּׁכָבוֹת בַּסְּלָעִים. הֵן בְּנוֹת מִילְיוֹנֵי שָׁנִים.", "Look at the layers in the rocks. They're millions of years old.", "תִּסְתַּכְּלִי עַל הַשְּׁכָבוֹת בַּסְּלָעִים. הֵן בְּנוֹת מִילְיוֹנֵי שָׁנִים."],
        ["מֶלַח מֵהַחוֹף מֻתָּר לְהָרִים. פְּרָחִים לֹא קוֹטְפִים!", "You may pick up salt from the shore. Flowers, we don't pick!"],
        ["מְצָדָה קְרוֹבָה. עוֹלִים בִּשְׁבִיל הַנָּחָשׁ לִפְנֵי הַזְּרִיחָה.", "Masada is close by. You climb the Snake Path before sunrise."],
        ["תִּזָּהֵר מִבּוֹלְעָנִים! יֵשׁ שְׁלָטִים, תַּקְשִׁיב לָהֶם.", "Watch out for sinkholes! There are signs, listen to them.", "תִּזָּהֲרִי מִבּוֹלְעָנִים! יֵשׁ שְׁלָטִים, תַּקְשִׁיבִי לָהֶם."]
      ] } },

    { id: "lifeguard", zone: "nature", name: ["דּוּדוּ", "Dudu"],
      look: { g: "m", age: "adult", skin: "s4", hair: "buzz", hairColor: "black", beard: "none", hat: "cap", glasses: false, shirt: "#d00000", apron: null, extra: "necklace" },
      lines: { chat: [
        ["אֲנִי הַמַּצִּיל פֹּה בְּעֵין בּוֹקֵק. תַּקְשִׁיב לִי טוֹב.", "I'm the lifeguard here at Ein Bokek. Listen to me well.", "אֲנִי הַמַּצִּיל פֹּה בְּעֵין בּוֹקֵק. תַּקְשִׁיבִי לִי טוֹב."],
        ["בְּיָם הַמֶּלַח שׁוֹכְבִים עַל הַגַּב. לֹא שׂוֹחִים עַל הַבֶּטֶן!", "In the Dead Sea you lie on your back. No swimming on your belly!"],
        ["מַיִם בָּעֵינַיִם? לֹא לְשַׁפְשֵׁף! מַהֵר לַמִּקְלַחַת!", "Water in your eyes? Don't rub! Quick, to the shower!"],
        ["עֶשְׂרִים דַּקּוֹת בַּמַּיִם, זֶה מַסְפִּיק. אַחַר כָּךְ, מִקְלַחַת.", "Twenty minutes in the water is enough. Then, a shower."],
        ["אַל תִּשְׁתֶּה אֶת הַמַּיִם! הֵם מְלוּחִים נוֹרָא.", "Don't drink the water! It's terribly salty.", "אַל תִּשְׁתִּי אֶת הַמַּיִם! הֵם מְלוּחִים נוֹרָא."],
        ["פֹּה כִּמְעַט אַף פַּעַם לֹא יוֹרֵד גֶּשֶׁם. שֶׁמֶשׁ כָּל הַשָּׁנָה!", "It almost never rains here. Sun all year round!"],
        ["רוֹאֶה אֶת הֶהָרִים מִמּוּל? זֶה יַרְדֵּן.", "See the mountains across the water? That's Jordan.", "רוֹאָה אֶת הֶהָרִים מִמּוּל? זֶה יַרְדֵּן."]
      ] } },

    // ───────────── beach ─────────────
    { id: "fisher", zone: "beach", name: ["אַבּוּ גְ׳וֹרְג׳", "Abu George"],
      look: { g: "m", age: "old", skin: "s4", hair: "short", hairColor: "white", beard: "mustache", hat: "flatcap", glasses: false, shirt: "#457b9d", apron: null, extra: "none" },
      lines: { chat: [
        ["בֹּקֶר טוֹב! הַדָּגִים לֹא נוֹשְׁכִים הַיּוֹם. גַּם לֹא אֶתְמוֹל.", "Good morning! The fish aren't biting today. Or yesterday."],
        ["אֲנִי דַּיָּג בִּנְמַל יָפוֹ חֲמִשִּׁים שָׁנָה.", "I've been a fisherman at Jaffa Port for fifty years."],
        ["נְמַל יָפוֹ הוּא אֶחָד הַנְּמֵלִים הָעַתִּיקִים בָּעוֹלָם.", "Jaffa Port is one of the oldest ports in the world."],
        ["יוֹנָה הַנָּבִיא יָצָא מִפֹּה, מִיָּפוֹ. וְאָז... הַדָּג הַגָּדוֹל!", "Jonah the prophet set sail from here, from Jaffa. And then... the big fish!"],
        ["אַחֲרֵי סְעָרָה, הַחוֹף מָלֵא צְדָפִים. תָּבוֹא מֻקְדָּם בַּבֹּקֶר.", "After a storm, the beach is full of shells. Come early in the morning.", "אַחֲרֵי סְעָרָה, הַחוֹף מָלֵא צְדָפִים. תָּבוֹאִי מֻקְדָּם בַּבֹּקֶר."],
        ["הַמִּלָּה הֲכִי חֲשׁוּבָה לְדַיָּג? סַבְלָנוּת.", "The most important word for a fisherman? Patience."],
        ["דָּג טָרִי, לִימוֹן, מֶלַח, וְזֶהוּ. לֹא צָרִיךְ יוֹתֵר.", "Fresh fish, lemon, salt, and that's it. You don't need more."]
      ] } },

    { id: "matkot", zone: "beach", name: ["שִׁירָה", "Shira"],
      look: { g: "f", age: "teen", skin: "s2", hair: "ponytail", hairColor: "blond", beard: "none", hat: "cap", glasses: false, shirt: "#ffbe0b", apron: null, extra: "none" },
      lines: { chat: [
        ["רוֹצֶה לְשַׂחֵק מַטְקוֹת? אֲנִי מַבְטִיחָה לֹא לְהַכּוֹת חָזָק!", "Want to play matkot? I promise not to hit hard!", "רוֹצָה לְשַׂחֵק מַטְקוֹת? אֲנִי מַבְטִיחָה לֹא לְהַכּוֹת חָזָק!"],
        ["בְּמַטְקוֹת אֵין מְנַצְּחִים. רַק לֹא לְהַפִּיל אֶת הַכַּדּוּר!", "In matkot there are no winners. Just don't drop the ball!"],
        ["תִּמְרַח קְרֶם הֲגָנָה! הַשֶּׁמֶשׁ פֹּה לֹא צוֹחֶקֶת.", "Put on sunscreen! The sun here isn't joking.", "תִּמְרְחִי קְרֶם הֲגָנָה! הַשֶּׁמֶשׁ פֹּה לֹא צוֹחֶקֶת."],
        ["מָצָאתִי פֹּה זְכוּכִית יָם יְרֻקָּה! הַגַּלִּים מְלַטְּשִׁים אוֹתָהּ שָׁנִים.", "I found green sea glass here! The waves polish it for years."],
        ["דֶּגֶל שָׁחֹר אוֹמֵר: אָסוּר לְהִכָּנֵס לַמַּיִם!", "A black flag means: no going into the water!"],
        ["בַּשְּׁקִיעָה כֻּלָּם עוֹצְרִים לְהִסְתַּכֵּל. מַמָּשׁ!", "At sunset everyone stops to watch. Really!"],
        ["רוֹאֶה אֶת יָפוֹ הָעַתִּיקָה? מִשָּׁם רוֹאִים אֶת כָּל תֵּל אָבִיב.", "See Old Jaffa? From up there you can see all of Tel Aviv.", "רוֹאָה אֶת יָפוֹ הָעַתִּיקָה? מִשָּׁם רוֹאִים אֶת כָּל תֵּל אָבִיב."]
      ] } }
  ]
};
