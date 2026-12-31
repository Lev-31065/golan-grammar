// market-speech.js — MARKET TRADERS: HOW HARD THE TRADERS TALK (2026-12-31). Written by Claude.
// Daniel 2026-12-31: "the level of trader speech could be very simple if someone is at easy levels, but get more advanced
// as they go on to harder levels. Make 5-10 levels of trader speech, each associated with a percentage through the course.
// The percentage through the course of questions is tracked, and the level with the closest percentage is chosen."
//
// • mkCoursePercent() = how far my question level is through the course (0 = the first level, 100 = the last one).
// • MK_SPEECH_LEVELS = 8 speech levels, each with its percentage. The closest one is used (mkSpeechLevel).
//     1 one or two words · 2 tiny sentences · 3 short sentences · 4 two short sentences · 5 everyday talk
//     6 the trader's own lines, the easy ones · 7 all their own lines · 8 mostly their hardest lines
//   Levels 1–5 use the lines below (the same for everyone), and from level 4 a trader's own SHORT lines join in.
// • To change a line: one row = level key | the learned language | translation | said to / by a girl (only if different).
//   {price} {offer} {item} {name} must stay in every row of the same key. Nothing here says "I want" in Hebrew with a
//   gender: the same row is said by men and women.
// • The keys: the traders' (hello, price, counter, accept, final, refuse, insult, confused, thanks, bye, buy, nobuy, swap,
//   chat) and the customers' at my stall (want, howmuch, cCounter, cAccept, leave). A customer bargains the other way
//   round: {price} is what I ask, {offer} is what they'd pay.

const MK_SPEECH_LEVELS = [0, 8, 18, 30, 45, 62, 80, 100]; // the percentages, level 1 to 8
const MK_SPEECH_OWN = { 4: 3, 5: 6 };                      // at these levels a trader's own lines of at most this many words join in

const MK_SPEECH_TEXT = {
  he: `
1 hello | שָׁלוֹם! | Hello!
1 hello | הַיי! | Hi!
1 hello | בֹּקֶר טוֹב! | Good morning!
1 price | {price}. | {price}.
1 price | {item}: {price}. | {item}: {price}.
1 counter | לֹא. {price}. | No. {price}.
1 accept | כֵּן! {offer}. | Yes! {offer}.
1 accept | טוֹב. {offer}. | OK. {offer}.
1 final | {price}. זֶהוּ. | {price}. That's it.
1 refuse | לֹא. סְלִיחָה. | No. Sorry.
1 insult | {offer}? לֹא! | {offer}? No!
1 confused | מָה? | What?
1 confused | סְלִיחָה? | Sorry?
1 thanks | תּוֹדָה! | Thank you!
1 bye | לְהִתְרָאוֹת! | Goodbye!
1 bye | בַּיי! | Bye!
1 buy | {item}? {price}. | {item}? {price}.
1 nobuy | לֹא, תּוֹדָה. | No, thanks.
1 swap | {item}? הִנֵּה {offer}. | {item}? Here's {offer}.
1 want | {item}? | {item}?
1 want | {item}, בְּבַקָּשָׁה. | {item}, please.
1 howmuch | כַּמָּה? | How much?
1 cCounter | {price}? לֹא. {offer}? | {price}? No. {offer}?
1 cAccept | כֵּן! {price}. | Yes! {price}.
1 leave | לֹא, תּוֹדָה. | No, thanks.
1 chat | שָׁלוֹם! מָה נִשְׁמַע? | Hi! What's up?
1 chat | יוֹם טוֹב! | A good day!
1 chat | כֶּלֶב! חָתוּל! | A dog! A cat!
1 chat | חַם הַיּוֹם. | It's hot today.
1 chat | קָפֶה? תֵּה? | Coffee? Tea?
2 hello | שָׁלוֹם! מָה שְׁלוֹמְךָ? | Hello! How are you? | שָׁלוֹם! מָה שְׁלוֹמֵךְ?
2 hello | שָׁלוֹם! אֲנִי {name}. | Hello! I'm {name}.
2 hello | בֹּקֶר טוֹב! מָה נִשְׁמַע? | Good morning! What's up?
2 price | זֶה {price}. | It's {price}.
2 price | {item}? זֶה {price}. | {item}? It's {price}.
2 counter | {offer}? לֹא. {price}. | {offer}? No. {price}.
2 counter | {offer} זֶה מְעַט. {price}? | {offer} is a little. {price}?
2 accept | בְּסֵדֶר, {offer}. | OK, {offer}.
2 accept | טוֹב, {offer}. תּוֹדָה! | Good, {offer}. Thanks!
2 final | {price}. לֹא פָּחוֹת. | {price}. Not less.
2 refuse | לֹא, סְלִיחָה. זֶה שֶׁלִּי. | No, sorry. It's mine.
2 insult | {offer}? זֶה מְעַט מְאֹד! | {offer}? That's very little!
2 confused | סְלִיחָה, מָה? | Sorry, what?
2 confused | עוֹד פַּעַם, בְּבַקָּשָׁה. | Again, please.
2 thanks | תּוֹדָה רַבָּה! | Thank you very much!
2 thanks | תּוֹדָה! יוֹם טוֹב! | Thanks! Have a good day!
2 bye | לְהִתְרָאוֹת! יוֹם טוֹב! | Goodbye! Have a good day!
2 bye | בַּיי! תּוֹדָה! | Bye! Thanks!
2 buy | {item}? יָפֶה! {price}. | {item}? Nice! {price}.
2 nobuy | לֹא, תּוֹדָה. יֵשׁ לִי. | No, thanks. I have some.
2 swap | {item} שֶׁלְּךָ וְ{offer} שֶׁלִּי? | Your {item} and my {offer}? | {item} שֶׁלָּךְ וְ{offer} שֶׁלִּי?
2 want | יֵשׁ {item}? | Do you have {item}?
2 want | שָׁלוֹם! {item}, בְּבַקָּשָׁה. | Hello! {item}, please.
2 howmuch | כַּמָּה זֶה? | How much is it?
2 cCounter | {price}? זֶה הַרְבֵּה. {offer}? | {price}? That's a lot. {offer}?
2 cAccept | {price}? בְּסֵדֶר! | {price}? OK!
2 leave | זֶה הַרְבֵּה. בַּיי! | That's a lot. Bye!
2 chat | יֵשׁ לִי חָתוּל קָטָן. | I have a small cat.
2 chat | הַיּוֹם יוֹם יָפֶה. | Today is a beautiful day.
2 chat | זֶה הַשּׁוּק שֶׁלִּי. | This is my market.
2 chat | הַקָּפֶה פֹּה טוֹב. | The coffee here is good.
2 chat | יֵשׁ פֹּה הַרְבֵּה אֲנָשִׁים. | There are many people here.
2 chat | הַבַּיִת שֶׁלִּי קָרוֹב. | My house is near.
3 hello | שָׁלוֹם! מָה אַתָּה רוֹצֶה הַיּוֹם? | Hello! What do you want today? | שָׁלוֹם! מָה אַתְּ רוֹצָה הַיּוֹם?
3 hello | בֹּקֶר טוֹב! הַכֹּל טוֹב פֹּה. | Good morning! Everything is good here.
3 hello | הַיי! אֲנִי {name}, וְזֶה הַדּוּכָן שֶׁלִּי. | Hi! I'm {name}, and this is my stall.
3 price | {item}? זֶה עוֹלֶה {price}. | {item}? It costs {price}.
3 price | זֶה טוֹב מְאֹד. {price}. | It's very good. {price}.
3 counter | {offer} זֶה מְעַט מִדַּי. אוּלַי {price}? | {offer} is too little. Maybe {price}?
3 counter | לֹא {offer}. בִּשְׁבִילְךָ, {price}. | Not {offer}. For you, {price}. | לֹא {offer}. בִּשְׁבִילֵךְ, {price}.
3 accept | בְּסֵדֶר, {offer}. זֶה שֶׁלְּךָ! | OK, {offer}. It's yours! | בְּסֵדֶר, {offer}. זֶה שֶׁלָּךְ!
3 accept | {offer}? טוֹב, כֵּן. | {offer}? OK, yes.
3 final | {price}, זֶה הַמְּחִיר שֶׁלִּי. | {price}, that's my price.
3 refuse | סְלִיחָה, לֹא בַּמְּחִיר הַזֶּה. | Sorry, not at this price.
3 insult | רַק {offer}? לֹא, לֹא, לֹא! | Only {offer}? No, no, no!
3 confused | סְלִיחָה, לֹא הֵבַנְתִּי. עוֹד פַּעַם? | Sorry, I didn't understand. Again?
3 confused | סְלִיחָה, מָה אָמַרְתָּ? | Sorry, what did you say? | סְלִיחָה, מָה אָמַרְתְּ?
3 thanks | תּוֹדָה רַבָּה! זֶה יָפֶה מְאֹד. | Thank you very much! It's very nice.
3 thanks | תּוֹדָה! יֵשׁ לִי עוֹד מָחָר. | Thanks! I have more tomorrow.
3 bye | לְהִתְרָאוֹת! אֲנִי פֹּה גַּם מָחָר. | Goodbye! I'm here tomorrow too.
3 bye | בַּיי! שַׁבָּת שָׁלוֹם! | Bye! Shabbat shalom!
3 buy | {item}? זֶה יָפֶה! הִנֵּה {price}. | {item}? It's nice! Here's {price}.
3 nobuy | תּוֹדָה, אֲבָל יֵשׁ לִי כְּבָר. | Thanks, but I have some already.
3 swap | אוּלַי {item} שֶׁלְּךָ בִּשְׁבִיל {offer} שֶׁלִּי? | Maybe your {item} for my {offer}? | אוּלַי {item} שֶׁלָּךְ בִּשְׁבִיל {offer} שֶׁלִּי?
3 want | סְלִיחָה, יֵשׁ לְךָ {item}? | Excuse me, do you have {item}? | סְלִיחָה, יֵשׁ לָךְ {item}?
3 want | אֵיפֹה יֵשׁ {item}? זֶה לְאִמָּא שֶׁלִּי. | Where is there {item}? It's for my mom.
3 howmuch | כַּמָּה זֶה עוֹלֶה? | How much does it cost?
3 cCounter | {price} זֶה יָקָר. אוּלַי {offer}? | {price} is expensive. Maybe {offer}?
3 cAccept | {price}? טוֹב, זֶה מְחִיר טוֹב. | {price}? OK, that's a good price.
3 leave | סְלִיחָה, זֶה יָקָר מִדַּי. לְהִתְרָאוֹת! | Sorry, it's too expensive. Goodbye!
3 chat | אֲנִי בַּשּׁוּק כָּל יוֹם, מֵהַבֹּקֶר. | I'm at the market every day, from the morning.
3 chat | הַיּוֹם חַם, אֲבָל מָחָר קַר. | Today it's hot, but tomorrow it's cold.
3 chat | יֵשׁ לִי שְׁנֵי יְלָדִים וְכֶלֶב. | I have two children and a dog.
3 chat | בְּיוֹם שִׁשִּׁי יֵשׁ פֹּה הַרְבֵּה אֲנָשִׁים. | On Friday there are many people here.
3 chat | יֵשׁ פֹּה חָתוּל. הוּא יָשֵׁן כָּל הַיּוֹם. | There's a cat here. It sleeps all day.
3 chat | הָאֹכֶל בַּשּׁוּק טוֹב מְאֹד. | The food at the market is very good.
4 hello | שָׁלוֹם, אֲנִי {name}! מָה אַתָּה מְחַפֵּשׂ? | Hello, I'm {name}! What are you looking for? | שָׁלוֹם, אֲנִי {name}! מָה אַתְּ מְחַפֶּשֶׂת?
4 hello | בָּרוּךְ הַבָּא! יֵשׁ לִי דְּבָרִים יָפִים הַיּוֹם. | Welcome! I have nice things today. | בְּרוּכָה הַבָּאָה! יֵשׁ לִי דְּבָרִים יָפִים הַיּוֹם.
4 price | {item}? זֶה הֲכִי טוֹב בַּשּׁוּק. {price}. | {item}? It's the best in the market. {price}.
4 price | זֶה עוֹלֶה {price}. זֶה מְחִיר טוֹב! | It costs {price}. That's a good price!
4 counter | {offer}? לֹא, זֶה עוֹלֶה לִי יוֹתֵר. נַגִּיד {price}. | {offer}? No, it costs me more. Let's say {price}.
4 counter | {offer} זֶה לֹא מַסְפִּיק. מָה עִם {price}? | {offer} isn't enough. How about {price}?
4 accept | טוֹב, {offer}. רַק הַיּוֹם! | OK, {offer}. Only today!
4 accept | {offer}, בְּסֵדֶר. סָגַרְנוּ! | {offer}, fine. Deal!
4 final | {price}, וְזֶה הַמְּחִיר הָאַחֲרוֹן. | {price}, and that's the last price.
4 refuse | סְלִיחָה, זֶה לֹא מַסְפִּיק. אוּלַי מָחָר. | Sorry, it's not enough. Maybe tomorrow.
4 insult | {offer}? זֶה לֹא מְחִיר, זֹאת בְּדִיחָה! | {offer}? That's not a price, it's a joke!
4 confused | סְלִיחָה, יֵשׁ פֹּה הַרְבֵּה רַעַשׁ. מָה אָמַרְתָּ? | Sorry, it's noisy here. What did you say? | סְלִיחָה, יֵשׁ פֹּה הַרְבֵּה רַעַשׁ. מָה אָמַרְתְּ?
4 thanks | תּוֹדָה רַבָּה! זֶה עוֹשֶׂה לִי שִׂמְחָה. | Thank you! That makes me happy.
4 thanks | תּוֹדָה! לְהִתְרָאוֹת בַּשָּׁבוּעַ הַבָּא. | Thanks! See you next week.
4 bye | לְהִתְרָאוֹת! תָּבוֹא גַּם מָחָר. | Goodbye! Come tomorrow too. | לְהִתְרָאוֹת! תָּבוֹאִי גַּם מָחָר.
4 bye | בַּיי! הָיָה כֵּיף לְדַבֵּר. | Bye! It was fun to talk.
4 buy | {item}? בְּדִיּוּק מָה שֶׁצָּרִיךְ! {price}? | {item}? Just what's needed! {price}?
4 nobuy | זֶה יָפֶה, אֲבָל אֵין לִי מָקוֹם. | It's nice, but I have no room.
4 swap | בּוֹא נַחְלִיף: {item} שֶׁלְּךָ וְ{offer} שֶׁלִּי. | Let's swap: your {item} and my {offer}. | בּוֹאִי נַחְלִיף: {item} שֶׁלָּךְ וְ{offer} שֶׁלִּי.
4 want | שָׁלוֹם! צָרִיךְ {item} לַשַּׁבָּת. יֵשׁ לְךָ? | Hello! We need {item} for Shabbat. Do you have it? | שָׁלוֹם! צָרִיךְ {item} לַשַּׁבָּת. יֵשׁ לָךְ?
4 want | אָמְרוּ לִי שֶׁיֵּשׁ פֹּה {item}. נָכוֹן? | They told me there's {item} here. Right?
4 howmuch | וְכַמָּה זֶה עוֹלֶה, בְּבַקָּשָׁה? | And how much does it cost, please?
4 cCounter | {price}? בַּחֲנוּת הַשְּׁנִיָּה זֶה {offer}. | {price}? In the other shop it's {offer}.
4 cAccept | {price}, בְּסֵדֶר. זֶה בְּדִיּוּק מָה שֶׁחִפַּשְׂתִּי! | {price}, fine. It's exactly what I was looking for!
4 leave | זֶה יָקָר בִּשְׁבִילִי. אוּלַי בַּפַּעַם הַבָּאָה. | It's expensive for me. Maybe next time.
4 chat | אֶתְמוֹל יָרַד גֶּשֶׁם, וְלֹא הָיוּ אֲנָשִׁים בַּשּׁוּק. | It rained yesterday, and there were no people at the market.
4 chat | סַבָּא שֶׁלִּי עָבַד פֹּה לִפְנֵי הַרְבֵּה שָׁנִים. | My grandfather worked here many years ago.
4 chat | בָּעֶרֶב יֵשׁ לָנוּ בַּבַּיִת מָרָק חַם. | In the evening we have hot soup at home.
4 chat | הַיְּלָדִים שֶׁלִּי אוֹהֲבִים לָבוֹא לַשּׁוּק. | My children love to come to the market.
4 chat | בַּבֹּקֶר יֵשׁ פֹּה רֵיחַ שֶׁל לֶחֶם חַם. | In the morning it smells of warm bread here.
5 hello | אַהֲלָן! הִגַּעְתָּ בְּדִיּוּק בַּזְּמַן, הַכֹּל חָדָשׁ מֵהַבֹּקֶר. | Hi! You came just in time, everything is new this morning. | אַהֲלָן! הִגַּעַתְּ בְּדִיּוּק בַּזְּמַן, הַכֹּל חָדָשׁ מֵהַבֹּקֶר.
5 hello | שָׁלוֹם! אִם יֵשׁ שְׁאֵלוֹת, אֲנִי פֹּה. קוֹרְאִים לִי {name}. | Hello! If there are questions, I'm here. My name is {name}.
5 price | {item}? זֶה {price}, וְזֶה שָׁוֶה כָּל שֶׁקֶל. | {item}? It's {price}, and it's worth every shekel.
5 price | הִגִּיעַ רַק הַבֹּקֶר. {price}, וְזֶה שֶׁלְּךָ. | It came only this morning. {price}, and it's yours. | הִגִּיעַ רַק הַבֹּקֶר. {price}, וְזֶה שֶׁלָּךְ.
5 counter | אִם אֶמְכֹּר בְּ-{offer}, לֹא יִשָּׁאֵר לִי כְּלוּם. {price}? | If I sell for {offer}, I'll be left with nothing. {price}?
5 counter | {offer}? בּוֹא נִפָּגֵשׁ בָּאֶמְצַע: {price}. | {offer}? Let's meet in the middle: {price}. | {offer}? בּוֹאִי נִפָּגֵשׁ בָּאֶמְצַע: {price}.
5 accept | טוֹב, הִצְלַחְתָּ. {offer}, וְתִהְיֶה בָּרִיא. | OK, you did it. {offer}, and be well. | טוֹב, הִצְלַחְתְּ. {offer}, וְתִהְיִי בְּרִיאָה.
5 accept | {offer}, סָגַרְנוּ. אֲבָל אַל תְּסַפֵּר לְאַף אֶחָד! | {offer}, deal. But don't tell anyone! | {offer}, סָגַרְנוּ. אֲבָל אַל תְּסַפְּרִי לְאַף אֶחָד!
5 final | {price}, וּפָחוֹת מִזֶּה אִי אֶפְשָׁר. | {price}, and less than that is impossible.
5 refuse | חֲבָל, אֲבָל בַּמְּחִיר הַזֶּה עָדִיף לִי לֹא לִמְכֹּר. | Too bad, but at this price I'd rather not sell.
5 insult | {offer}? גַּם הַחֲתוּלִים בַּשּׁוּק מְשַׁלְּמִים יוֹתֵר! | {offer}? Even the cats in the market pay more!
5 confused | לֹא הֵבַנְתִּי, אֶפְשָׁר לְהַגִּיד אֶת זֶה שׁוּב? | I didn't understand, can you say it again?
5 thanks | תּוֹדָה! עוֹד תֵּהָנֶה מִזֶּה הַרְבֵּה. | Thanks! You will enjoy it a lot. | תּוֹדָה! עוֹד תֵּהָנִי מִזֶּה הַרְבֵּה.
5 thanks | תּוֹדָה רַבָּה! בַּפַּעַם הַבָּאָה תְּקַבֵּל מְחִיר טוֹב. | Thank you! Next time you'll get a good price. | תּוֹדָה רַבָּה! בַּפַּעַם הַבָּאָה תְּקַבְּלִי מְחִיר טוֹב.
5 bye | לְהִתְרָאוֹת! תָּבוֹא שׁוּב כְּשֶׁיִּהְיֶה לְךָ זְמַן. | Goodbye! Come again when you have time. | לְהִתְרָאוֹת! תָּבוֹאִי שׁוּב כְּשֶׁיִּהְיֶה לָךְ זְמַן.
5 buy | {item}! בְּדִיּוּק נִגְמַר לִי. אֶפְשָׁר בְּ-{price}? | {item}! I just ran out. Can it be {price}?
5 nobuy | פַּעַם קָנוּ אֶת זֶה הַרְבֵּה, אֲבָל הַיּוֹם כְּבָר לֹא. | People used to buy that a lot, but not today.
5 swap | אִם תִּתֵּן לִי {item}, תְּקַבֵּל {offer}. מַתְאִים? | If you give me {item}, you'll get {offer}. OK? | אִם תִּתְּנִי לִי {item}, תְּקַבְּלִי {offer}. מַתְאִים?
5 want | כְּבָר הָיִיתִי בְּשָׁלוֹשׁ חֲנֻיּוֹת. יֵשׁ לְךָ {item}? | I've already been to three shops. Do you have {item}? | כְּבָר הָיִיתִי בְּשָׁלוֹשׁ חֲנֻיּוֹת. יֵשׁ לָךְ {item}?
5 howmuch | זֶה נִרְאֶה טוֹב. כַּמָּה זֶה יַעֲלֶה לִי? | It looks good. How much will it cost me?
5 cCounter | {price}? חָשַׁבְתִּי שֶׁזֶּה יַעֲלֶה {offer}. | {price}? I thought it would cost {offer}.
5 cAccept | {price}? בְּסֵדֶר גָּמוּר, שִׁכְנַעְתָּ אוֹתִי. | {price}? All right, you convinced me. | {price}? בְּסֵדֶר גָּמוּר, שִׁכְנַעְתְּ אוֹתִי.
5 leave | אֲנִי אֶחְשֹׁב עַל זֶה, וְאוּלַי אֶחְזֹר מָחָר. | I'll think about it, and maybe I'll come back tomorrow.
5 chat | בַּיַּלְדוּת שֶׁלִּי הַשּׁוּק הָיָה הַרְבֵּה יוֹתֵר קָטָן. | When I was a kid, the market was much smaller.
5 chat | אִם תָּבוֹא בָּעֶרֶב, תִּשְׁמַע פֹּה מוּזִיקָה. | If you come in the evening, you'll hear music here. | אִם תָּבוֹאִי בָּעֶרֶב, תִּשְׁמְעִי פֹּה מוּזִיקָה.
5 chat | אֶתְמוֹל מָכַרְתִּי הַכֹּל לִפְנֵי הַצָּהֳרַיִם! | Yesterday I sold everything before noon!
5 chat | בַּקַּיִץ אֲנִי אֶסַּע לַיָּם עִם כָּל הַמִּשְׁפָּחָה. | In the summer I'll go to the sea with the whole family.
5 chat | תָּמִיד טוֹב לִשְׁאֹל אֶת הַמְּחִיר לִפְנֵי שֶׁקּוֹנִים. | It's always good to ask the price before buying.
`,
  es: `
1 hello | ¡Hola! | Hello!
1 hello | ¡Buenos días! | Good morning!
1 price | {price}. | {price}.
1 price | {item}: {price}. | {item}: {price}.
1 counter | No. {price}. | No. {price}.
1 accept | ¡Sí! {offer}. | Yes! {offer}.
1 final | {price}. Es todo. | {price}. That's all.
1 refuse | No. Lo siento. | No. Sorry.
1 insult | ¿{offer}? ¡No! | {offer}? No!
1 confused | ¿Cómo? | What?
1 confused | ¿Perdón? | Sorry?
1 thanks | ¡Gracias! | Thank you!
1 bye | ¡Adiós! | Goodbye!
1 buy | ¿{item}? {price}. | {item}? {price}.
1 nobuy | No, gracias. | No, thanks.
1 swap | ¿{item} por {offer}? | {item} for {offer}?
1 want | ¿{item}? | {item}?
1 want | {item}, por favor. | {item}, please.
1 howmuch | ¿Cuánto? | How much?
1 cCounter | ¿{price}? No. ¿{offer}? | {price}? No. {offer}?
1 cAccept | ¡Sí! {price}. | Yes! {price}.
1 leave | No, gracias. | No, thanks.
1 chat | ¡Hola! ¿Qué tal? | Hi! How's it going?
1 chat | ¡Un perro! ¡Un gato! | A dog! A cat!
1 chat | Hace calor. | It's hot.
1 chat | ¿Café? ¿Té? | Coffee? Tea?
2 hello | ¡Hola! ¿Cómo estás? | Hello! How are you?
2 hello | ¡Hola! Soy {name}. | Hello! I'm {name}.
2 price | Son {price}. | It's {price}.
2 price | ¿{item}? Son {price}. | {item}? It's {price}.
2 counter | ¿{offer}? No. {price}. | {offer}? No. {price}.
2 counter | {offer} es poco. ¿{price}? | {offer} is a little. {price}?
2 accept | Está bien, {offer}. | OK, {offer}.
2 final | {price}. No menos. | {price}. Not less.
2 refuse | No, lo siento. Es mío. | No, sorry. It's mine.
2 insult | ¿{offer}? ¡Es muy poco! | {offer}? That's very little!
2 confused | Perdón, ¿qué? | Sorry, what?
2 confused | Otra vez, por favor. | Again, please.
2 thanks | ¡Muchas gracias! | Thank you very much!
2 bye | ¡Adiós! ¡Buen día! | Goodbye! Have a good day!
2 buy | ¿{item}? ¡Qué bonito! {price}. | {item}? How nice! {price}.
2 nobuy | No, gracias. Ya tengo. | No, thanks. I have some.
2 swap | ¿Tu {item} por mi {offer}? | Your {item} for my {offer}?
2 want | ¿Tienes {item}? | Do you have {item}?
2 howmuch | ¿Cuánto es? | How much is it?
2 cCounter | ¿{price}? Es mucho. ¿{offer}? | {price}? That's a lot. {offer}?
2 cAccept | ¿{price}? ¡Está bien! | {price}? OK!
2 leave | Es mucho. ¡Adiós! | That's a lot. Bye!
2 chat | Tengo un gato pequeño. | I have a small cat.
2 chat | Hoy es un día bonito. | Today is a beautiful day.
2 chat | El café aquí es bueno. | The coffee here is good.
2 chat | Hay mucha gente aquí. | There are many people here.
2 chat | Mi casa está cerca. | My house is near.
3 hello | ¡Hola! ¿Qué quieres hoy? | Hello! What do you want today?
3 hello | ¡Hola! Soy {name} y este es mi puesto. | Hi! I'm {name} and this is my stall.
3 price | ¿{item}? Cuesta {price}. | {item}? It costs {price}.
3 price | Es muy bueno. {price}. | It's very good. {price}.
3 counter | {offer} es muy poco. ¿Tal vez {price}? | {offer} is too little. Maybe {price}?
3 counter | No, {offer} no. Para ti, {price}. | No, not {offer}. For you, {price}.
3 accept | Está bien, {offer}. ¡Es tuyo! | OK, {offer}. It's yours!
3 final | {price}, ese es mi precio. | {price}, that's my price.
3 refuse | Lo siento, a ese precio no. | Sorry, not at that price.
3 insult | ¿Solo {offer}? ¡No, no, no! | Only {offer}? No, no, no!
3 confused | Perdón, no entiendo. ¿Otra vez? | Sorry, I don't understand. Again?
3 thanks | ¡Muchas gracias! Es muy bonito. | Thank you very much! It's very nice.
3 bye | ¡Adiós! Mañana también estoy aquí. | Goodbye! I'm here tomorrow too.
3 buy | ¿{item}? ¡Me gusta! Te doy {price}. | {item}? I like it! I'll give you {price}.
3 nobuy | Gracias, pero ya tengo muchos. | Thanks, but I already have many.
3 swap | ¿Cambiamos? Tu {item} por mi {offer}. | Shall we swap? Your {item} for my {offer}.
3 want | Disculpa, ¿tienes {item}? | Excuse me, do you have {item}?
3 want | Busco {item} para mi mamá. | I'm looking for {item} for my mom.
3 howmuch | ¿Cuánto cuesta esto? | How much does this cost?
3 cCounter | {price} es caro. ¿Tal vez {offer}? | {price} is expensive. Maybe {offer}?
3 cAccept | ¿{price}? Sí, es un buen precio. | {price}? Yes, it's a good price.
3 leave | Lo siento, es muy caro. ¡Adiós! | Sorry, it's too expensive. Goodbye!
3 chat | Trabajo en el mercado todos los días. | I work at the market every day.
3 chat | Tengo dos hijos y un perro. | I have two children and a dog.
3 chat | Hoy hace calor, pero mañana no. | Today it's hot, but not tomorrow.
3 chat | El gato duerme aquí todo el día. | The cat sleeps here all day.
3 chat | La comida del mercado es muy buena. | The food at the market is very good.
4 hello | ¡Bienvenidos! Hoy tengo cosas muy bonitas. | Welcome! Today I have very nice things.
4 hello | ¡Hola, soy {name}! ¿Qué estás buscando? | Hello, I'm {name}! What are you looking for?
4 price | ¿{item}? Es lo mejor del mercado. {price}. | {item}? It's the best in the market. {price}.
4 price | Cuesta {price}. ¡Es un buen precio! | It costs {price}. It's a good price!
4 counter | ¿{offer}? No, a mí me cuesta más. Digamos {price}. | {offer}? No, it costs me more. Let's say {price}.
4 accept | Bueno, {offer}. ¡Pero solo hoy! | OK, {offer}. But only today!
4 final | {price}, y es el último precio. | {price}, and it's the last price.
4 refuse | Lo siento, no es suficiente. Tal vez mañana. | Sorry, it's not enough. Maybe tomorrow.
4 insult | ¿{offer}? ¡Eso no es un precio, es un chiste! | {offer}? That's not a price, it's a joke!
4 confused | Perdón, hay mucho ruido. ¿Qué dijiste? | Sorry, it's very noisy. What did you say?
4 thanks | ¡Gracias! Nos vemos la próxima semana. | Thanks! See you next week.
4 bye | ¡Adiós! Me gustó hablar contigo. | Goodbye! I liked talking with you.
4 buy | ¿{item}? ¡Justo lo que necesito! ¿{price}? | {item}? Just what I need! {price}?
4 nobuy | Es bonito, pero no tengo lugar. | It's nice, but I have no room.
4 swap | Vamos a cambiar: tu {item} por mi {offer}. | Let's swap: your {item} for my {offer}.
4 want | Necesito {item} para el domingo. ¿Tienes? | I need {item} for Sunday. Do you have it?
4 howmuch | ¿Y cuánto cuesta, por favor? | And how much does it cost, please?
4 cCounter | ¿{price}? En la otra tienda cuesta {offer}. | {price}? In the other shop it costs {offer}.
4 cAccept | {price}, está bien. ¡Es justo lo que buscaba! | {price}, fine. It's just what I was looking for!
4 leave | Es caro para mí. Tal vez la próxima vez. | It's expensive for me. Maybe next time.
4 chat | Ayer llovió y no vino nadie. | It rained yesterday and nobody came.
4 chat | Mi abuelo trabajó aquí hace muchos años. | My grandfather worked here many years ago.
4 chat | Por la noche voy a casa y como sopa. | In the evening I go home and eat soup.
4 chat | A mis hijos les gusta venir al mercado. | My children like to come to the market.
5 hello | ¡Qué bueno que viniste! Todo llegó esta mañana. | How good that you came! Everything arrived this morning.
5 hello | ¡Hola! Me llamo {name}. Si tienes preguntas, aquí estoy. | Hello! My name is {name}. If you have questions, I'm here.
5 price | ¿{item}? Cuesta {price}, y vale cada peso. | {item}? It costs {price}, and it's worth every peso.
5 counter | Si lo vendo en {offer}, no gano nada. ¿{price}? | If I sell it for {offer}, I earn nothing. {price}?
5 counter | ¿{offer}? Mejor a la mitad del camino: {price}. | {offer}? Better to meet halfway: {price}.
5 accept | {offer}, trato hecho. ¡Pero no se lo digas a nadie! | {offer}, deal. But don't tell anyone!
5 final | {price}, y menos que eso no puedo. | {price}, and I can't go lower than that.
5 refuse | Qué pena, pero a ese precio prefiero no vender. | Too bad, but at that price I'd rather not sell.
5 insult | ¿{offer}? ¡Hasta los gatos del mercado pagan más! | {offer}? Even the cats in the market pay more!
5 confused | No te entendí. ¿Puedes decirlo otra vez? | I didn't understand you. Can you say it again?
5 thanks | ¡Gracias! La próxima vez te doy un buen precio. | Thanks! Next time I'll give you a good price.
5 bye | ¡Hasta luego! Vuelve cuando tengas tiempo. | See you later! Come back when you have time.
5 buy | ¡{item}! Se me acaban de terminar. ¿Te parece {price}? | {item}! I just ran out. Does {price} sound OK?
5 nobuy | Antes la gente compraba eso, pero ahora ya no. | People used to buy that, but not anymore.
5 swap | Si me das {item}, te doy {offer}. ¿Qué dices? | If you give me {item}, I'll give you {offer}. What do you say?
5 want | Ya fui a tres tiendas. ¿Tú tienes {item}? | I've already been to three shops. Do you have {item}?
5 howmuch | Se ve muy bien. ¿Cuánto me va a costar? | It looks very good. How much will it cost me?
5 cCounter | ¿{price}? Pensé que costaba {offer}. | {price}? I thought it cost {offer}.
5 cAccept | ¿{price}? Está bien, me convenciste. | {price}? All right, you convinced me.
5 leave | Lo voy a pensar y tal vez vuelva mañana. | I'll think about it and maybe come back tomorrow.
5 chat | Cuando era joven, el mercado era más pequeño. | When I was young, the market was smaller.
5 chat | Si vienes por la noche, vas a oír música. | If you come in the evening, you'll hear music.
5 chat | ¡Ayer vendí todo antes del mediodía! | Yesterday I sold everything before noon!
5 chat | En el verano voy a ir al mar con mi familia. | In the summer I'm going to go to the sea with my family.
`,
  en: `
1 hello | Hello! | שלום!
1 hello | Hi! | היי!
1 price | {price}. | {price}.
1 price | {item}: {price}. | {item}: {price}.
1 counter | No. {price}. | לא. {price}.
1 accept | Yes! {offer}. | כן! {offer}.
1 final | {price}. That's all. | {price}. זהו.
1 refuse | No. Sorry. | לא. סליחה.
1 insult | {offer}? No! | {offer}? לא!
1 confused | What? | מה?
1 confused | Sorry? | סליחה?
1 thanks | Thank you! | תודה!
1 bye | Bye! | ביי!
1 buy | {item}? {price}. | {item}? {price}.
1 nobuy | No, thanks. | לא, תודה.
1 swap | {item} for {offer}? | {item} תמורת {offer}?
1 want | {item}? | {item}?
1 want | {item}, please. | {item}, בבקשה.
1 howmuch | How much? | כמה?
1 cCounter | {price}? No. {offer}? | {price}? לא. {offer}?
1 cAccept | Yes! {price}. | כן! {price}.
1 leave | No, thanks. | לא, תודה.
1 chat | Hi! How are you? | היי! מה שלומך?
1 chat | A dog! A cat! | כלב! חתול!
1 chat | Good day! | יום טוב!
1 chat | Coffee? Tea? | קפה? תה?
2 hello | Hello! I'm {name}. | שלום! אני {name}.
2 hello | Good morning! How are you? | בוקר טוב! מה שלומך?
2 price | It's {price}. | זה {price}.
2 price | {item}? It's {price}. | {item}? זה {price}.
2 counter | {offer}? No. {price}. | {offer}? לא. {price}.
2 counter | {offer} is a little. {price}? | {offer} זה מעט. {price}?
2 accept | OK, {offer}. | בסדר, {offer}.
2 final | {price}. Not less. | {price}. לא פחות.
2 refuse | No, sorry. It's mine. | לא, סליחה. זה שלי.
2 insult | {offer}? That's very little! | {offer}? זה מעט מאוד!
2 confused | Sorry, what? | סליחה, מה?
2 confused | Again, please. | עוד פעם, בבקשה.
2 thanks | Thank you very much! | תודה רבה!
2 bye | Bye! Have a good day! | ביי! יום טוב!
2 buy | {item}? Nice! {price}. | {item}? יפה! {price}.
2 nobuy | No, thanks. I have that. | לא, תודה. יש לי.
2 swap | Your {item} for my {offer}? | {item} שלך תמורת {offer} שלי?
2 want | Do you have {item}? | יש לך {item}?
2 howmuch | How much is it? | כמה זה?
2 cCounter | {price}? That's a lot. {offer}? | {price}? זה הרבה. {offer}?
2 cAccept | {price}? OK! | {price}? בסדר!
2 leave | That's a lot. Bye! | זה הרבה. ביי!
2 chat | I have a small cat. | יש לי חתול קטן.
2 chat | It's a nice day. | היום יום יפה.
2 chat | The coffee here is good. | הקפה פה טוב.
2 chat | My house is near here. | הבית שלי קרוב לפה.
2 chat | This is my market. | זה השוק שלי.
3 hello | Hello! What do you want today? | שלום! מה מתאים לך היום?
3 hello | Hi! I'm {name}, and this is my shop. | היי! אני {name}, וזאת החנות שלי.
3 price | {item}? It costs {price}. | {item}? זה עולה {price}.
3 price | It's very good. {price}. | זה טוב מאוד. {price}.
3 counter | {offer} is too little. Maybe {price}? | {offer} זה מעט מדי. אולי {price}?
3 counter | Not {offer}. For you, {price}. | לא {offer}. בשבילך, {price}.
3 accept | OK, {offer}. It's yours! | בסדר, {offer}. זה שלך!
3 final | {price}. That's my price. | {price}. זה המחיר שלי.
3 refuse | Sorry, not for that price. | סליחה, לא במחיר הזה.
3 insult | Only {offer}? No, no, no! | רק {offer}? לא, לא, לא!
3 confused | Sorry, I don't understand. Again? | סליחה, לא הבנתי. עוד פעם?
3 thanks | Thank you! It's very nice. | תודה! זה יפה מאוד.
3 bye | Bye! I'm here tomorrow too. | ביי! אני פה גם מחר.
3 buy | {item}? I like it! Here is {price}. | {item}? אהבתי! הנה {price}.
3 nobuy | Thanks, but I have a lot of them. | תודה, אבל יש לי הרבה כאלה.
3 swap | Let's swap: your {item} for my {offer}. | נתחלף: {item} שלך תמורת {offer} שלי.
3 want | Excuse me, do you have {item}? | סליחה, יש לך {item}?
3 want | I need {item} for my mother. | צריך {item} בשביל אמא שלי.
3 howmuch | How much does this cost? | כמה זה עולה?
3 cCounter | {price} is expensive. Maybe {offer}? | {price} זה יקר. אולי {offer}?
3 cAccept | {price}? Yes, that's a good price. | {price}? כן, זה מחיר טוב.
3 leave | Sorry, it's too expensive. Bye! | סליחה, זה יקר מדי. ביי!
3 chat | I work here every day. | אני פה בעבודה כל יום.
3 chat | I have two children and a dog. | יש לי שני ילדים וכלב.
3 chat | It's cold today, but I like it. | קר היום, אבל זה נעים לי.
3 chat | The cat sleeps here all day. | החתול ישן פה כל היום.
3 chat | The food at the market is very good. | האוכל בשוק טוב מאוד.
4 hello | Welcome! I have some nice things today. | ברוכים הבאים! יש לי דברים יפים היום.
4 hello | Hello, I'm {name}! What are you looking for? | שלום, אני {name}! מה לחפש בשבילך?
4 price | {item}? It's the best in the market. {price}. | {item}? זה הכי טוב בשוק. {price}.
4 price | It costs {price}. That's a good price! | זה עולה {price}. זה מחיר טוב!
4 counter | {offer}? No, it costs me more. Let's say {price}. | {offer}? לא, זה עולה לי יותר. נגיד {price}.
4 accept | All right, {offer}. But only today! | טוב, {offer}. אבל רק היום!
4 final | {price}, and that's my last price. | {price}, וזה המחיר האחרון שלי.
4 refuse | Sorry, that's not enough. Maybe tomorrow. | סליחה, זה לא מספיק. אולי מחר.
4 insult | {offer}? That's not a price, it's a joke! | {offer}? זה לא מחיר, זאת בדיחה!
4 confused | Sorry, it's noisy here. What did you say? | סליחה, רועש פה. מה אמרת?
4 thanks | Thanks! See you next week. | תודה! נתראה בשבוע הבא.
4 bye | Bye! It was nice to talk to you. | ביי! היה נחמד לדבר איתך.
4 buy | {item}? That's just what I need! {price}? | {item}? זה בדיוק מה שצריך! {price}?
4 nobuy | It's nice, but I don't have room. | זה יפה, אבל אין לי מקום.
4 swap | Do you want to swap? Your {item} for my {offer}. | נתחלף? {item} שלך תמורת {offer} שלי.
4 want | I need {item} for the weekend. Do you have it? | צריך {item} לסוף השבוע. יש לך?
4 howmuch | And how much does it cost, please? | וכמה זה עולה, בבקשה?
4 cCounter | {price}? In the other shop it's {offer}. | {price}? בחנות השנייה זה {offer}.
4 cAccept | {price} is fine. It's just what I wanted! | {price} זה בסדר. זה בדיוק מה שרציתי!
4 leave | It's expensive for me. Maybe next time. | זה יקר בשבילי. אולי בפעם הבאה.
4 chat | It rained yesterday, and nobody came. | אתמול ירד גשם, ואף אחד לא בא.
4 chat | My grandfather worked here many years ago. | סבא שלי עבד פה לפני הרבה שנים.
4 chat | In the evening I go home and eat soup. | בערב אני בבית, עם מרק.
4 chat | My children love coming to the market. | הילדים שלי אוהבים לבוא לשוק.
5 hello | You came at the right time! Everything is fresh this morning. | הגעת בזמן! הכל טרי מהבוקר.
5 hello | Hello! My name is {name}. If you have questions, just ask. | שלום! קוראים לי {name}. אם יש שאלות, אפשר לשאול.
5 price | {item}? It's {price}, and it's worth every dollar. | {item}? זה {price}, וזה שווה כל דולר.
5 counter | If I sell it for {offer}, I don't make any money. {price}? | אם אמכור ב-{offer}, לא ארוויח כלום. {price}?
5 counter | {offer}? Let's meet in the middle: {price}. | {offer}? ניפגש באמצע: {price}.
5 accept | {offer}, it's a deal. But don't tell anyone! | {offer}, סגרנו. אבל לא לספר לאף אחד!
5 final | {price}, and I really can't go lower. | {price}, ובאמת אי אפשר פחות.
5 refuse | Too bad, but I'd rather keep it at that price. | חבל, אבל במחיר הזה עדיף שזה יישאר אצלי.
5 insult | {offer}? Even the cats in the market pay more! | {offer}? אפילו החתולים בשוק משלמים יותר!
5 confused | I didn't understand. Can you say that again? | לא הבנתי. אפשר להגיד את זה שוב?
5 thanks | Thanks! Next time I'll give you a good price. | תודה! בפעם הבאה יהיה לך מחיר טוב.
5 bye | See you later! Come back when you have time. | להתראות! אפשר לחזור כשיש זמן.
5 buy | {item}! I've just run out. How about {price}? | {item}! בדיוק נגמר לי. מה עם {price}?
5 nobuy | People used to buy those, but not anymore. | פעם קנו כאלה, אבל היום כבר לא.
5 swap | If you give me {item}, I'll give you {offer}. OK? | אם אקבל ממך {item}, יהיה לך {offer}. בסדר?
5 want | I've been to three shops already. Do you have {item}? | כבר הייתי בשלוש חנויות. יש לך {item}?
5 howmuch | It looks great. How much will it cost me? | זה נראה מעולה. כמה זה יעלה לי?
5 cCounter | {price}? I thought it would be {offer}. | {price}? חשבתי שזה יהיה {offer}.
5 cAccept | {price}? All right, you've convinced me. | {price}? בסדר, השתכנעתי.
5 leave | I'll think about it. Maybe I'll come back tomorrow. | אני אחשוב על זה. אולי אחזור מחר.
5 chat | When I was a kid, the market was much smaller. | בילדות שלי השוק היה הרבה יותר קטן.
5 chat | If you come in the evening, you'll hear music. | בערב אפשר לשמוע פה מוזיקה.
5 chat | Yesterday I sold everything before noon! | אתמול מכרתי הכל לפני הצהריים!
5 chat | This summer I'm going to the sea with my family. | בקיץ אני בים עם המשפחה שלי.
`,
  de: `
1 hello | Hallo! | שלום!
1 hello | Guten Tag! | יום טוב!
1 price | {price}. | {price}.
1 price | {item}: {price}. | {item}: {price}.
1 counter | Nein. {price}. | לא. {price}.
1 accept | Ja! {offer}. | כן! {offer}.
1 final | {price}. Das ist alles. | {price}. זהו.
1 refuse | Nein. Tut mir leid. | לא. סליחה.
1 insult | {offer}? Nein! | {offer}? לא!
1 confused | Was? | מה?
1 confused | Bitte? | סליחה?
1 thanks | Danke! | תודה!
1 bye | Tschüss! | ביי!
1 buy | {item}? {price}. | {item}? {price}.
1 nobuy | Nein, danke. | לא, תודה.
1 swap | {item}? Hier: {offer}. | {item}? הנה: {offer}.
1 want | {item}? | {item}?
1 want | {item}, bitte. | {item}, בבקשה.
1 howmuch | Wie viel? | כמה?
1 cCounter | {price}? Nein. {offer}? | {price}? לא. {offer}?
1 cAccept | Ja! {price}. | כן! {price}.
1 leave | Nein, danke. | לא, תודה.
1 chat | Hallo! Wie geht's? | היי! מה נשמע?
1 chat | Ein Hund! Eine Katze! | כלב! חתול!
1 chat | Guten Morgen! | בוקר טוב!
1 chat | Kaffee? Tee? | קפה? תה?
2 hello | Hallo! Ich bin {name}. | שלום! אני {name}.
2 hello | Guten Morgen! Wie geht es dir? | בוקר טוב! מה שלומך?
2 price | Das macht {price}. | זה {price}.
2 price | {item}? Das macht {price}. | {item}? זה {price}.
2 counter | {offer}? Nein. {price}. | {offer}? לא. {price}.
2 counter | {offer} ist wenig. {price}? | {offer} זה מעט. {price}?
2 accept | Gut, {offer}. | טוב, {offer}.
2 final | {price}. Nicht weniger. | {price}. לא פחות.
2 refuse | Nein, das ist meins. | לא, זה שלי.
2 insult | {offer}? Das ist sehr wenig! | {offer}? זה מעט מאוד!
2 confused | Wie bitte? | סליחה?
2 confused | Noch einmal, bitte. | עוד פעם, בבקשה.
2 thanks | Vielen Dank! | תודה רבה!
2 bye | Tschüss! Schönen Tag! | ביי! יום טוב!
2 buy | {item}? Schön! {price}. | {item}? יפה! {price}.
2 nobuy | Nein, danke. Ich habe das. | לא, תודה. יש לי.
2 swap | Tauschen wir? {item} gegen {offer}. | נתחלף? {item} תמורת {offer}.
2 want | Hast du {item}? | יש לך {item}?
2 howmuch | Wie viel kostet das? | כמה זה עולה?
2 cCounter | {price}? Das ist viel. {offer}? | {price}? זה הרבה. {offer}?
2 cAccept | {price}? Gut! | {price}? טוב!
2 leave | Das ist viel. Tschüss! | זה הרבה. ביי!
2 chat | Ich habe eine kleine Katze. | יש לי חתולה קטנה.
2 chat | Heute ist ein schöner Tag. | היום יום יפה.
2 chat | Der Kaffee hier ist gut. | הקפה פה טוב.
2 chat | Mein Haus ist nicht weit. | הבית שלי לא רחוק.
2 chat | Hier sind viele Leute. | יש פה הרבה אנשים.
3 hello | Hallo! Was möchtest du heute? | שלום! מה מתאים לך היום?
3 hello | Hallo! Ich bin {name}, und das ist mein Stand. | היי! אני {name}, וזה הדוכן שלי.
3 price | {item}? Das kostet {price}. | {item}? זה עולה {price}.
3 price | Das ist sehr gut. {price}. | זה טוב מאוד. {price}.
3 counter | {offer} ist zu wenig. Vielleicht {price}? | {offer} זה מעט מדי. אולי {price}?
3 counter | Nicht {offer}. Für dich {price}. | לא {offer}. בשבילך {price}.
3 accept | Gut, {offer}. Das ist deins! | טוב, {offer}. זה שלך!
3 final | {price}, das ist mein Preis. | {price}, זה המחיר שלי.
3 refuse | Tut mir leid, nicht für diesen Preis. | סליחה, לא במחיר הזה.
3 insult | Nur {offer}? Nein, nein, nein! | רק {offer}? לא, לא, לא!
3 confused | Entschuldigung, ich verstehe nicht. Noch einmal? | סליחה, לא הבנתי. עוד פעם?
3 thanks | Vielen Dank! Das ist sehr schön. | תודה רבה! זה יפה מאוד.
3 bye | Tschüss! Ich bin morgen auch hier. | ביי! אני פה גם מחר.
3 buy | {item}? Das gefällt mir! Hier sind {price}. | {item}? זה מוצא חן בעיניי! הנה {price}.
3 nobuy | Danke, aber ich habe schon viele. | תודה, אבל כבר יש לי הרבה.
3 swap | Willst du tauschen? {item} gegen {offer}. | נתחלף? {item} תמורת {offer}.
3 want | Entschuldigung, hast du {item}? | סליחה, יש לך {item}?
3 want | Ich suche {item} für meine Mutter. | צריך {item} בשביל אמא שלי.
3 howmuch | Wie viel kostet das, bitte? | כמה זה עולה, בבקשה?
3 cCounter | {price} ist teuer. Vielleicht {offer}? | {price} זה יקר. אולי {offer}?
3 cAccept | {price}? Ja, das ist ein guter Preis. | {price}? כן, זה מחיר טוב.
3 leave | Tut mir leid, das ist zu teuer. Tschüss! | סליחה, זה יקר מדי. ביי!
3 chat | Ich arbeite jeden Tag auf dem Markt. | אני בשוק כל יום.
3 chat | Ich habe zwei Kinder und einen Hund. | יש לי שני ילדים וכלב.
3 chat | Heute ist es kalt, aber schön. | היום קר, אבל יפה.
3 chat | Die Katze schläft hier den ganzen Tag. | החתולה ישנה פה כל היום.
3 chat | Das Essen auf dem Markt ist sehr gut. | האוכל בשוק טוב מאוד.
4 hello | Willkommen! Heute habe ich schöne Sachen. | ברוכים הבאים! היום יש לי דברים יפים.
4 hello | Hallo, ich bin {name}! Was suchst du? | שלום, אני {name}! מה לחפש בשבילך?
4 price | {item}? Das Beste auf dem Markt. {price}. | {item}? הכי טוב בשוק. {price}.
4 price | Das kostet {price}. Das ist ein guter Preis! | זה עולה {price}. זה מחיר טוב!
4 counter | {offer}? Nein, das kostet mich mehr. Sagen wir {price}. | {offer}? לא, זה עולה לי יותר. נגיד {price}.
4 accept | Na gut, {offer}. Aber nur heute! | טוב נו, {offer}. אבל רק היום!
4 final | {price}, und das ist mein letzter Preis. | {price}, וזה המחיר האחרון שלי.
4 refuse | Tut mir leid, das reicht nicht. Vielleicht morgen. | סליחה, זה לא מספיק. אולי מחר.
4 insult | {offer}? Das ist kein Preis, das ist ein Witz! | {offer}? זה לא מחיר, זאת בדיחה!
4 confused | Entschuldigung, es ist laut hier. Was hast du gesagt? | סליחה, רועש פה. מה אמרת?
4 thanks | Danke! Bis nächste Woche. | תודה! נתראה בשבוע הבא.
4 bye | Tschüss! Es war schön, mit dir zu reden. | ביי! היה נחמד לדבר איתך.
4 buy | {item}? Genau das brauche ich! {price}? | {item}? בדיוק מה שצריך! {price}?
4 nobuy | Das ist schön, aber ich habe keinen Platz. | זה יפה, אבל אין לי מקום.
4 swap | Wollen wir tauschen? Du gibst mir {item}, und ich gebe dir {offer}. | נתחלף? {item} בשבילי, ו{offer} בשבילך.
4 want | Ich brauche {item} für Sonntag. Hast du das? | צריך {item} ליום ראשון. יש לך?
4 howmuch | Und wie viel kostet das, bitte? | וכמה זה עולה, בבקשה?
4 cCounter | {price}? Im anderen Laden kostet es {offer}. | {price}? בחנות השנייה זה עולה {offer}.
4 cAccept | {price} ist gut. Genau das habe ich gesucht! | {price} זה טוב. בדיוק את זה חיפשתי!
4 leave | Das ist mir zu teuer. Vielleicht nächstes Mal. | זה יקר לי מדי. אולי בפעם הבאה.
4 chat | Gestern hat es geregnet, und niemand ist gekommen. | אתמול ירד גשם, ואף אחד לא בא.
4 chat | Mein Opa hat hier vor vielen Jahren gearbeitet. | סבא שלי עבד פה לפני הרבה שנים.
4 chat | Am Abend gehe ich nach Hause und esse Suppe. | בערב אני בבית, עם מרק.
4 chat | Meine Kinder kommen gern auf den Markt. | הילדים שלי אוהבים לבוא לשוק.
5 hello | Schön, dass du da bist! Alles ist heute Morgen gekommen. | טוב שבאת! הכל הגיע הבוקר.
5 hello | Hallo! Ich heiße {name}. Wenn du Fragen hast, frag einfach. | שלום! קוראים לי {name}. אם יש שאלות, אפשר לשאול.
5 price | {item}? Das kostet {price}, und das ist es auch wert. | {item}? זה עולה {price}, וזה שווה את זה.
5 counter | Wenn ich es für {offer} verkaufe, verdiene ich nichts. {price}? | אם אמכור ב-{offer}, לא ארוויח כלום. {price}?
5 counter | {offer}? Treffen wir uns in der Mitte: {price}. | {offer}? ניפגש באמצע: {price}.
5 accept | {offer}, abgemacht. Aber sag es niemandem! | {offer}, סגרנו. אבל לא לספר לאף אחד!
5 final | {price}, und weniger geht wirklich nicht. | {price}, ופחות באמת אי אפשר.
5 refuse | Schade, aber für diesen Preis behalte ich es lieber. | חבל, אבל במחיר הזה עדיף שזה יישאר אצלי.
5 insult | {offer}? Sogar die Katzen auf dem Markt zahlen mehr! | {offer}? אפילו החתולים בשוק משלמים יותר!
5 confused | Das habe ich nicht verstanden. Kannst du es noch einmal sagen? | לא הבנתי. אפשר להגיד את זה שוב?
5 thanks | Danke! Nächstes Mal bekommst du einen guten Preis. | תודה! בפעם הבאה יהיה לך מחיר טוב.
5 bye | Bis bald! Komm wieder, wenn du Zeit hast. | להתראות! אפשר לחזור כשיש זמן.
5 buy | {item}! Die sind mir gerade ausgegangen. Wie wäre es mit {price}? | {item}! בדיוק נגמר לי. מה עם {price}?
5 nobuy | Früher haben die Leute so etwas gekauft, aber heute nicht mehr. | פעם קנו דברים כאלה, אבל היום כבר לא.
5 swap | Wenn du mir {item} gibst, bekommst du {offer}. Einverstanden? | אם אקבל ממך {item}, יהיה לך {offer}. בסדר?
5 want | Ich war schon in drei Läden. Hast du {item}? | כבר הייתי בשלוש חנויות. יש לך {item}?
5 howmuch | Das sieht gut aus. Wie viel wird mich das kosten? | זה נראה טוב. כמה זה יעלה לי?
5 cCounter | {price}? Ich dachte, es kostet {offer}. | {price}? חשבתי שזה עולה {offer}.
5 cAccept | {price}? Na gut, du hast mich überzeugt. | {price}? טוב, השתכנעתי.
5 leave | Ich denke darüber nach. Vielleicht komme ich morgen wieder. | אני אחשוב על זה. אולי אחזור מחר.
5 chat | Als ich klein war, war der Markt viel kleiner. | כשהייתי בגן, השוק היה הרבה יותר קטן.
5 chat | Wenn du am Abend kommst, hörst du Musik. | בערב אפשר לשמוע פה מוזיקה.
5 chat | Gestern habe ich alles vor dem Mittag verkauft! | אתמול מכרתי הכל לפני הצהריים!
5 chat | Im Sommer fahre ich mit meiner Familie ans Meer. | בקיץ אני בים עם המשפחה שלי.
`,
};

// The rows, sorted: MK_SPEECH[lang][key] = [[level, row], …] (made the first time someone talks).
const MK_SPEECH = {};
function mkSpeechRows(lang) {
  if (!MK_SPEECH[lang]) {
    const all = MK_SPEECH[lang] = {};
    for (const line of (MK_SPEECH_TEXT[lang] || "").split("\n")) {
      const [head, ...row] = line.split("|").map((x) => x.trim());
      const m = /^(\d) (\w+)$/.exec(head);
      if (m && row.length >= 2) (all[m[2]] = all[m[2]] || []).push([Number(m[1]), row]);
    }
  }
  return MK_SPEECH[lang];
}

// How far my question level is through the course: 0 (the first level) to 100 (the last one).
function mkCoursePercent() {
  const ladder = autoLadder(), order = DECKS.findIndex((d) => d.id === playedDeckId());
  if (order === -1 || ladder.length < 2) return 0;
  const at = ladder.filter((d) => DECKS.indexOf(d) <= order).length - 1; // (a checkpoint picked by hand: the level before it)
  return Math.max(0, Math.min(100, (100 * at) / (ladder.length - 1)));
}
// The speech level (1–8) with the closest percentage. (The math courses have no language level: the traders talk as always.)
function mkSpeechLevel() {
  if (MATH_COURSE) return 7;
  const p = mkCoursePercent();
  let best = 0;
  MK_SPEECH_LEVELS.forEach((q, i) => { if (Math.abs(q - p) < Math.abs(MK_SPEECH_LEVELS[best] - p)) best = i; });
  return best + 1;
}
// How hard a line is: its number of words (long words count a little more).
function mkSpeechHard(line) {
  const words = stripNikud(String(line[0])).replace(/\{\w+\}/g, "x").split(/\s+/).filter((w) => /[\p{L}]/u.test(w));
  return words.length + words.filter((w) => w.length > 7).length * 0.5;
}
// (a child does not talk about work or about their own children)
const MK_SPEECH_GROWNUP = /children|worked? |When I was|grandfather|ילדים|ילדות|סבא|hijos|[Tt]rabaj|era joven|abuelo|Kinder|arbeite|gearbeitet|klein war|sold everything|vendí|verkauft/;
// The lines a person can say now. own = their own lines for this moment; person = who (a customer has "want" lines).
function mkSpeechLines(key, own, person) {
  own = own || [];
  const level = mkSpeechLevel();
  if (level === 7 || (level > 5 && own.length < 3)) return own;
  const sorted = [...own].sort((a, b) => mkSpeechHard(a) - mkSpeechHard(b));
  if (level === 6) return sorted.slice(0, Math.max(2, Math.ceil(own.length * 0.6)));   // their easier lines
  if (level === 8) return sorted.slice(Math.floor(own.length * 0.4));                    // their harder lines
  if (person && person.lines && person.lines.want && (key === "counter" || key === "accept")) key = key === "counter" ? "cCounter" : "cAccept";
  const rows = mkSpeechRows(mkLang())[key];
  if (!rows) return own.length ? sorted.slice(0, Math.max(1, Math.ceil(own.length / 3))) : own; // (nothing written for this moment: their easiest)
  const mine = rows.filter((r) => r[0] === level || (key === "chat" && r[0] === level - 1)).map((r) => r[1]); // (chat: the level before too, for variety)
  const child = person && person.look && /^(kid|child|teen)/.test(person.look.age || "");
  if (key === "chat" && child) for (let i = mine.length - 1; i >= 0; i--) if (MK_SPEECH_GROWNUP.test(mine[i][0] + mine[i][1])) mine.splice(i, 1);
  const max = MK_SPEECH_OWN[level];
  return max ? [...mine, ...own.filter((line) => mkSpeechHard(line) <= max)] : mine;
}
// The barber, the clothes shop, restaurants and jobs (market-talk.js mkTalkPick): their lines, easiest first, cut to my level.
function mkSpeechCut(rows) {
  const level = mkSpeechLevel();
  if (rows.length < 2 || level === 7) return rows;
  const sorted = [...rows].sort((a, b) => mkSpeechHard(a) - mkSpeechHard(b));
  if (level === 8) return sorted.slice(Math.floor(rows.length * 0.4));
  return sorted.slice(0, level <= 3 ? 1 : Math.max(1, Math.ceil(rows.length * (level / 8))));
}
