// market-talk.js — MARKET TRADERS: MORE WAYS TO SAY IT (2026-12-25b). Written by Claude.
// Daniel 2026-12-25: "check all of the speech with the shop keepers and in the workplace and make it better / make more
// options where you think it needs it."
// The barber, the clothes shop, the restaurants and the jobs had ONE line for each moment. Here are more; the game picks
// one (mkTalkPick). A row = [the learned language, its translation, the learned language said to / by a girl], the same
// as MK_WORK_SAY, MK_FOOD_SAY, MK_SALON_SAY, MK_CLOTH_SAY and MK_SHOP_HELLO. he / es: translated to English; en / de:
// translated to Hebrew (written with one "you", market-singular.js makes it fit a girl).

const MK_TALK_MORE = {
  // ---------- 💼 At work (market-work.js, market-waiter.js) ----------
  work: {
    jobsHello: {
      he: [["הַיי! בָּאתָ לַעֲבֹד? יֵשׁ לָנוּ מָקוֹם בִּשְׁבִילְךָ.", "Hi! Did you come to work? We have a place for you.", "הַיי! בָּאת לַעֲבֹד? יֵשׁ לָנוּ מָקוֹם בִּשְׁבִילֵךְ."], ["יֵשׁ הַיּוֹם הֲמוֹן לָקוֹחוֹת. רוֹצֶה לַעֲזֹר?", "There are so many customers today. Want to help?", "יֵשׁ הַיּוֹם הֲמוֹן לָקוֹחוֹת. רוֹצָה לַעֲזֹר?"]],
      es: [["¡Hola! ¿Vienes a trabajar? Tenemos un lugar para ti.", "Hi! Did you come to work? We have a place for you."]],
      en: [["Hi! Are you here to work? We've got a spot for you.", "היי! באת לעבוד? יש לנו מקום בשבילך."]],
      de: [["Hallo! Willst du hier arbeiten? Wir haben einen Platz für dich.", "היי! באת לעבוד? יש לנו מקום בשבילך."]],
    },
    welcomeBack: {
      he: [["הִנֵּה אַתָּה! בְּדִיּוּק בַּזְּמַן.", "There you are! Right on time.", "הִנֵּה אַתְּ! בְּדִיּוּק בַּזְּמַן."], ["מָה שְׁלוֹמְךָ הַיּוֹם? מַתְחִילִים?", "How are you today? Shall we start?", "מָה שְׁלוֹמֵךְ הַיּוֹם? מַתְחִילִים?"], ["אֵיזֶה כֵּיף שֶׁחָזַרְתָּ!", "So nice that you're back!", "אֵיזֶה כֵּיף שֶׁחָזַרְתְּ!"]],
      es: [["¡Ahí estás! Justo a tiempo.", "There you are! Right on time."], ["¡Qué bueno que volviste!", "So good that you're back!"]],
      en: [["There you are! Right on time.", "הנה הגעת! בדיוק בזמן."], ["Great to have you back!", "איזה כיף שחזרת!"]],
      de: [["Da bist du ja! Genau pünktlich.", "הנה הגעת! בדיוק בזמן."], ["Schön, dass du wieder da bist!", "איזה כיף שחזרת!"]],
    },
    confused: {
      he: [["סְלִיחָה, לֹא שָׁמַעְתִּי. תַּגִּיד שׁוּב?", "Sorry, I didn't hear. Say it again?", "סְלִיחָה, לֹא שָׁמַעְתִּי. תַּגִּידִי שׁוּב?"], ["מָה? זֹאת לֹא תְּשׁוּבָה לַשְּׁאֵלָה שֶׁלִּי!", "What? That's not an answer to my question!"]],
      es: [["Perdón, no te oí. ¿Me lo repites?", "Sorry, I didn't hear you. Can you say it again?"]],
      en: [["Sorry, I didn't catch that. Say it again?", "סליחה, לא שמעתי. עוד פעם?"]], de: [["Entschuldigung, das habe ich nicht gehört. Noch mal?", "סליחה, לא שמעתי. עוד פעם?"]],
    },
    hired: {
      he: [["אַתָּה מִתְחִיל עַכְשָׁו! הִנֵּה סִנָּר, וּבְהַצְלָחָה!", "You start now! Here's an apron, and good luck!", "אַתְּ מַתְחִילָה עַכְשָׁו! הִנֵּה סִנָּר, וּבְהַצְלָחָה!"]],
      es: [["¡Empiezas ahora! Aquí tienes un delantal. ¡Suerte!", "You start now! Here's an apron. Good luck!"]],
      en: [["You start right now! Here's an apron. Good luck!", "מתחילים עכשיו! הנה סינר, ובהצלחה!"]], de: [["Du fängst gleich an! Hier ist eine Schürze. Viel Glück!", "מתחילים עכשיו! הנה סינר, ובהצלחה!"]],
    },
    shiftStart: {
      he: [["קָדִימָה, הַלָּקוֹחוֹת מְחַכִּים!", "Come on, the customers are waiting!"], ["בְּהַצְלָחָה בַּמִּשְׁמֶרֶת!", "Good luck on your shift!"]],
      es: [["¡Vamos, los clientes esperan!", "Come on, the customers are waiting!"], ["¡Suerte en tu turno!", "Good luck on your shift!"]],
      en: [["Come on, the customers are waiting!", "קדימה, הלקוחות מחכים!"], ["Have a good shift!", "משמרת טובה!"]], de: [["Los, die Gäste warten!", "קדימה, הלקוחות מחכים!"], ["Gute Schicht!", "משמרת טובה!"]],
    },
    dishNeed: {
      he: [["תָּבִיא לִי {items}, בְּבַקָּשָׁה!", "Bring me {items}, please!", "תָּבִיאִי לִי {items}, בְּבַקָּשָׁה!"], ["חָסֵר לִי פֹּה {items}!", "I'm missing {items} here!"]],
      es: [["¡Tráeme {items}, por favor!", "Bring me {items}, please!"]],
      en: [["Can you get me {items}, please?", "תביאו לי {items}, בבקשה!"]], de: [["Bring mir bitte {items}!", "תביאו לי {items}, בבקשה!"]],
    },
    dishHere: { he: [["בְּבַקָּשָׁה, הַכֹּל נָקִי!", "Here you are, everything's clean!"]], es: [["¡Listo, todo limpio!", "Done, all clean!"]], en: [["All clean!", "הכול נקי!"]], de: [["Bitte, alles sauber!", "בבקשה, הכול נקי!"]] },
    dishThanks: {
      he: [["מַהֵר וְנָקִי, כָּל הַכָּבוֹד!", "Fast and clean, well done!"], ["הִצַּלְתָּ אוֹתִי, תּוֹדָה!", "You saved me, thanks!", "הִצַּלְתְּ אוֹתִי, תּוֹדָה!"]],
      es: [["¡Rápido y limpio, muy bien!", "Fast and clean, very good!"], ["¡Me salvaste, gracias!", "You saved me, thanks!"]], en: [["Fast and clean, well done!", "מהר ונקי, כל הכבוד!"], ["You're a lifesaver!", "הצלת אותי!"]], de: [["Schnell und sauber, gut gemacht!", "מהר ונקי, כל הכבוד!"], ["Du hast mich gerettet, danke!", "הצלת אותי, תודה!"]],
    },
    custHi: {
      he: [["הַיי, אֶפְשָׁר לְהַזְמִין?", "Hi, can I order?"], ["שָׁלוֹם, מָה שְׁלוֹמְךָ?", "Hello, how are you?", "שָׁלוֹם, מָה שְׁלוֹמֵךְ?"]],
      es: [["Hola, ¿puedo pedir?", "Hi, can I order?"]], en: [["Hi, can I order, please?", "היי, אפשר להזמין?"]], de: [["Hallo, kann ich bestellen?", "היי, אפשר להזמין?"]],
    },
    waitGreet: { // (said to the customer: the girl's form = the customer is a woman)
      he: [["בָּרוּךְ הַבָּא! מָה בָּא לְךָ לֶאֱכֹל?", "Welcome! What do you feel like eating?", "בְּרוּכָה הַבָּאָה! מָה בָּא לָךְ לֶאֱכֹל?"], ["הַיי! כְּבָר הֶחְלַטְתָּ מָה לְהַזְמִין?", "Hi! Have you decided what to order?", "הַיי! כְּבָר הֶחְלַטְתְּ מָה לְהַזְמִין?"]],
      es: [["¡Bienvenido! ¿Qué le traigo?", "Welcome! What can I bring you?", "¡Bienvenida! ¿Qué le traigo?"], ["Hola, ¿ya sabe qué va a pedir?", "Hi, do you know what you'd like to order?"]],
      en: [["Welcome! What can I get you?", "ברוך הבא! מה להביא לך?"], ["Hello! Are you ready to order?", "שלום! אפשר לקחת הזמנה?"]], de: [["Willkommen! Was möchten Sie essen?", "ברוך הבא! מה בא לך לאכול?"], ["Hallo! Haben Sie schon gewählt?", "שלום! כבר בחרת?"]],
    },
    custHuh: { he: [["לֹא הֵבַנְתִּי… אַתָּה הַמֶּלְצַר?", "I didn't understand… are you the waiter?", "לֹא הֵבַנְתִּי… אַתְּ הַמֶּלְצָרִית?"]], es: [["No entendí… ¿puedo pedir?", "I didn't understand… can I order?"]], en: [["Um… can I just order, please?", "אממ… אפשר פשוט להזמין?"]], de: [["Äh… kann ich bitte bestellen?", "אממ… אפשר פשוט להזמין?"]] },
    custOrder: {
      he: [["אֶפְשָׁר {items}, בְּבַקָּשָׁה?", "Can I have {items}, please?"], ["אֲנִי אֶקַּח {items}.", "I'll have {items}."], ["בָּא לִי {items}!", "I feel like {items}!"]],
      es: [["¿Me trae {items}, por favor?", "Can you bring me {items}, please?"]], en: [["Can I have {items}, please?", "אפשר {items}, בבקשה?"], ["I'll have {items}.", "אני אקח {items}."]], de: [["Kann ich bitte {items} haben?", "אפשר {items}, בבקשה?"], ["Ich nehme {items}.", "אני אקח {items}."]],
    },
    waitServe: { he: [["הִנֵּה הָאֹכֶל. שֶׁיִּהְיֶה טָעִים!", "Here's the food. Enjoy!"]], es: [["Aquí está su comida. ¡Que lo disfrute!", "Here's your food. Enjoy!"]], en: [["Here's your food. Enjoy!", "הנה האוכל. בתיאבון!"]], de: [["Hier ist Ihr Essen. Lassen Sie es sich schmecken!", "הנה האוכל. בתיאבון!"]] },
    custTip: {
      he: [["הָיָה טָעִים מְאוֹד! קַח {price} טִיפּ.", "It was delicious! Here's a tip: {price}.", "הָיָה טָעִים מְאוֹד! קְחִי {price} טִיפּ."], ["אֵיזֶה שֵׁרוּת! {price}, וְתוֹדָה.", "What service! {price}, and thank you."]],
      es: [["¡Qué buen servicio! {price} para ti.", "Great service! {price} for you."]], en: [["Great service! Here's {price} for you.", "איזה שירות! הנה {price} בשבילך."]], de: [["Toller Service! {price} für dich.", "איזה שירות! {price} בשבילך."]],
    },
    cookOrder: { he: [["הַלָּקוֹחַ הִזְמִין {dish}.", "The customer ordered {dish}."]], es: [["¡Sale {dish}!", "One {dish} coming up!"]], en: [["Next up: {dish}!", "הבא בתור: {dish}!"]], de: [["Als Nächstes: {dish}!", "הבא בתור: {dish}!"]] },
    cookWrong: { he: [["לֹא, תִּקְרָא שׁוּב אֶת הַמַּתְכּוֹן.", "No, read the recipe again.", "לֹא, תִּקְרְאִי שׁוּב אֶת הַמַּתְכּוֹן."]], es: [["No, lee otra vez la receta.", "No, read the recipe again."]], en: [["Nope, check the recipe again.", "לא, כדאי לקרוא שוב את המתכון."]], de: [["Nein, lies das Rezept noch mal.", "לא, כדאי לקרוא שוב את המתכון."]] },
    cookThanks: { he: [["מְרִיחַ נֶהְדָּר! אַתָּה טַבָּח אֲמִתִּי.", "Smells wonderful! You're a real cook.", "מְרִיחַ נֶהְדָּר! אַתְּ טַבָּחִית אֲמִתִּית."]], es: [["¡Huele delicioso!", "It smells delicious!"]], en: [["Smells wonderful! You're a real cook.", "מריח נהדר!"]], de: [["Das riecht wunderbar!", "מריח נהדר!"]] },
    wagesHi: { he: [["סִיַּמְתָּ? כָּל הַכָּבוֹד! מָה אַתָּה צָרִיךְ?", "Finished? Well done! What do you need?", "סִיַּמְתְּ? כָּל הַכָּבוֹד! מָה אַתְּ צְרִיכָה?"], ["רָאִיתִי שֶׁעָבַדְתָּ קָשֶׁה הַיּוֹם!", "I saw you worked hard today!", "רָאִיתִי שֶׁעָבַדְתְּ קָשֶׁה הַיּוֹם!"]], es: [["¿Ya terminaste? ¡Muy bien!", "All done? Very good!"]], en: [["All done? Nice work today!", "סיימת? עבודה יפה היום!"]], de: [["Schon fertig? Gut gemacht!", "סיימת? כל הכבוד!"]] },
    askWages: { he: [["הַמִּשְׁמֶרֶת נִגְמְרָה. אֶפְשָׁר אֶת הַכֶּסֶף, בְּבַקָּשָׁה?", "The shift is over. Can I have the money, please?"]], es: [["Se acabó mi turno. ¿Me paga, por favor?", "My shift is over. Can you pay me, please?"]], en: [["My shift is over. Can I get paid, please?", "המשמרת נגמרה. אפשר לקבל את הכסף, בבקשה?"]], de: [["Meine Schicht ist zu Ende. Kann ich bitte mein Geld haben?", "המשמרת נגמרה. אפשר לקבל את הכסף, בבקשה?"]] },
    payday: { he: [["מַגִּיעַ לְךָ! {price}, וְתוֹדָה עַל הָעֲבוֹדָה.", "You earned it! {price}, and thanks for the work.", "מַגִּיעַ לָךְ! {price}, וְתוֹדָה עַל הָעֲבוֹדָה."]], es: [["¡Te lo ganaste! {price}, y gracias.", "You earned it! {price}, and thanks."]], en: [["You earned it! {price}, and thank you.", "מגיע לך! {price}, ותודה."]], de: [["Das hast du verdient! {price}, und danke.", "מגיע לך! {price}, ותודה."]] },
    seeYou: { he: [["לֹא נוֹרָא, תָּבוֹא מָתַי שֶׁנּוֹחַ לְךָ.", "No problem, come whenever it suits you.", "לֹא נוֹרָא, תָּבוֹאִי מָתַי שֶׁנּוֹחַ לָךְ."]], es: [["No pasa nada, vuelve cuando quieras.", "No problem, come back when you like."]], en: [["No problem, come back any time.", "לא נורא, אפשר לחזור מתי שנוח."]], de: [["Kein Problem, komm einfach wieder.", "לא נורא, אפשר לחזור מתי שנוח."]] },
  },
  // ---------- 💈 👕 Hello and goodbye (market-needs.js MK_SHOP_HELLO) ----------
  shop: {
    barber: { he: [["הַיי! בָּאתָ לְהִסְתַּפֵּר?", "Hi! Did you come for a haircut?", "הַיי! בָּאת לְהִסְתַּפֵּר?"], ["אַהְלָן! אֵיזוֹ תִּסְפֹּרֶת אַתָּה רוֹצֶה?", "Hey! Which haircut do you want?", "אַהְלָן! אֵיזוֹ תִּסְפֹּרֶת אַתְּ רוֹצָה?"]], es: [["¡Hola! ¿Vienes a cortarte el pelo?", "Hi! Did you come for a haircut?"]], en: [["Hey! Here for a haircut?", "היי! באת להסתפר?"]], de: [["Hallo! Möchtest du die Haare schneiden lassen?", "היי! באת להסתפר?"]] },
    clothes: { he: [["הַיי! מְחַפֵּשׂ מַשֶּׁהוּ מְיֻחָד?", "Hi! Looking for something special?", "הַיי! מְחַפֶּשֶׂת מַשֶּׁהוּ מְיֻחָד?"], ["תִּכָּנֵס, תִּכָּנֵס! הִגִּיעוּ בְּגָדִים חֲדָשִׁים.", "Come in, come in! New clothes have arrived.", "תִּכָּנְסִי, תִּכָּנְסִי! הִגִּיעוּ בְּגָדִים חֲדָשִׁים."]], es: [["¡Hola! ¿Buscas algo especial?", "Hi! Looking for something special?"]], en: [["Hi! Looking for something special?", "היי! צריך משהו מיוחד?"]], de: [["Hallo! Suchst du etwas Besonderes?", "היי! צריך משהו מיוחד?"]] },
    thanks: { he: [["וָאוּ, זֶה מַמָּשׁ מַתְאִים לְךָ!", "Wow, it really suits you!", "וָאוּ, זֶה מַמָּשׁ מַתְאִים לָךְ!"], ["כָּכָה כֻּלָּם בַּשּׁוּק יִסְתַּכְּלוּ עָלֶיךָ!", "Now everyone in the market will look at you!", "כָּכָה כֻּלָּם בַּשּׁוּק יִסְתַּכְּלוּ עָלַיִךְ!"]], es: [["¡Guau, te queda muy bien!", "Wow, it really suits you!"]], en: [["Wow, that really suits you!", "וואו, זה ממש מתאים לך!"]], de: [["Wow, das steht dir richtig gut!", "וואו, זה ממש מתאים לך!"]] },
  },
  // ---------- 🍽️ Eating out (market-food.js MK_FOOD_SAY) ----------
  food: {
    hello: { he: [["הַיי, טוֹב שֶׁבָּאתָ! מָה בָּא לְךָ לֶאֱכֹל?", "Hi, good that you came! What do you feel like eating?", "הַיי, טוֹב שֶׁבָּאת! מָה בָּא לָךְ לֶאֱכֹל?"], ["שָׁלוֹם! אַתָּה רָעֵב? הַכֹּל טָרִי הַיּוֹם.", "Hello! Are you hungry? Everything's fresh today.", "שָׁלוֹם! אַתְּ רְעֵבָה? הַכֹּל טָרִי הַיּוֹם."]], es: [["¡Hola! ¿Tienes hambre? Todo está recién hecho.", "Hi! Are you hungry? Everything's freshly made."]], en: [["Hi there! Hungry? Everything's fresh today.", "היי! הכול טרי היום."]], de: [["Hallo! Hast du Hunger? Heute ist alles frisch.", "היי! הכול טרי היום."]] },
    served: { he: [["לִבְרִיאוּת! שֶׁיִּהְיֶה טָעִים.", "To your health! Enjoy it."], ["בְּבַקָּשָׁה! זֶה חַם, אָז לְאַט לְאַט.", "Here you are! It's hot, so slowly."]], es: [["¡Aquí tienes! Que lo disfrutes.", "Here you go! Enjoy it."]], en: [["Here you go. Dig in!", "הנה. בתיאבון!"]], de: [["Bitte schön, lass es dir schmecken!", "בבקשה, בתיאבון!"]] },
    more: { he: [["נוּ, אֵיךְ הָיָה? לְהָבִיא לְךָ עוֹד מַשֶּׁהוּ?", "So, how was it? Shall I bring you something else?", "נוּ, אֵיךְ הָיָה? לְהָבִיא לָךְ עוֹד מַשֶּׁהוּ?"]], es: [["¿Te gustó? ¿Te traigo algo más?", "Did you like it? Can I bring you anything else?"]], en: [["Did you like it? Can I get you anything else?", "היה טעים? להביא לך עוד משהו?"]], de: [["War es gut? Möchtest du noch etwas?", "היה טעים? להביא לך עוד משהו?"]] },
  },
  // ---------- 💈 The haircut (market-salon.js MK_SALON_SAY) ----------
  salon: {
    ask: { he: [["אֶפְשָׁר {style}, בְּבַקָּשָׁה?", "Can I have {style}, please?"], ["הַפַּעַם בָּא לִי {style}.", "This time I feel like {style}."]], },
    price: { he: [["אֵין בְּעָיָה, {price}. שֵׁב בְּנוֹחַ.", "No problem, {price}. Sit comfortably.", "אֵין בְּעָיָה, {price}. שְׁבִי בְּנוֹחַ."]], es: [["Muy bien, son {price}.", "Very good, that's {price}."]], en: [["No problem, that's {price}.", "אין בעיה, זה {price}."]], de: [["Kein Problem, das macht {price}.", "אין בעיה, זה {price}."]] },
    snip: { he: [["אַל תָּזוּז… כִּמְעַט סִיַּמְנוּ…", "Don't move… we're almost done…", "אַל תָּזוּזִי… כִּמְעַט סִיַּמְנוּ…"]], es: [["No te muevas… ya casi…", "Don't move… almost done…"]], en: [["Hold still… almost done…", "לא לזוז… כמעט סיימנו…"]], de: [["Nicht bewegen… fast fertig…", "לא לזוז… כמעט סיימנו…"]] },
  },
  // ---------- 👕 Bargaining for clothes (market-clothes.js MK_CLOTH_SAY) ----------
  cloth: {
    price: { he: [["עַיִן טוֹבָה! זֶה עוֹלֶה {price}.", "Good eye! That costs {price}."], ["אֶת זֶה כֻּלָּם אוֹהֲבִים. {price}.", "Everyone loves this one. {price}."]], es: [["¡Buen ojo! Cuesta {price}.", "Good eye! It costs {price}."]], en: [["Good eye! That's {price}.", "עין טובה! זה {price}."]], de: [["Gute Wahl! Das kostet {price}.", "בחירה טובה! זה עולה {price}."]] },
    counter: { he: [["{offer} זֶה מְעַט מִדַּי. בּוֹא נַגִּיד {price}.", "{offer} is too little. Let's say {price}.", "{offer} זֶה מְעַט מִדַּי. בּוֹאִי נַגִּיד {price}."]], es: [["{offer} es muy poco. Digamos {price}.", "{offer} is too little. Let's say {price}."]], en: [["{offer} is too low. Let's say {price}.", "{offer} זה מעט מדי. נגיד {price}."]], de: [["{offer} ist zu wenig. Sagen wir {price}.", "{offer} זה מעט מדי. נגיד {price}."]] },
    accept: { he: [["אַתָּה יוֹדֵעַ לְהִתְמַקֵּחַ! {price}, סָגַרְנוּ.", "You know how to bargain! {price}, deal.", "אַתְּ יוֹדַעַת לְהִתְמַקֵּחַ! {price}, סָגַרְנוּ."]], es: [["¡Sabes regatear! {price}, trato hecho.", "You know how to bargain! {price}, deal."]], en: [["You sure can bargain! {price}, deal.", "התמקחת יפה! {price}, סגרנו."]], de: [["Du kannst gut handeln! {price}, abgemacht.", "התמקחת יפה! {price}, סגרנו."]] },
    browse: { he: [["בְּסֵדֶר גָּמוּר. אֲנִי פֹּה אִם תִּצְטָרֵךְ מַשֶּׁהוּ.", "That's fine. I'm here if you need something.", "בְּסֵדֶר גָּמוּר. אֲנִי פֹּה אִם תִּצְטָרְכִי מַשֶּׁהוּ."]], es: [["Está bien. Aquí estoy si necesitas algo.", "That's fine. I'm here if you need anything."]], en: [["That's fine. I'm here if you need anything.", "בסדר גמור. אני פה אם צריך משהו."]], de: [["Alles klar. Ich bin hier, wenn du etwas brauchst.", "בסדר גמור. אני פה אם צריך משהו."]] },
  },
};

// One of the lines for this moment. row = the first one (from the old table); seed = the same line again for the same
// thing (a customer who repeats an order says it the same way).
function mkTalkPick(set, key, row, seed) {
  const more = MK_TALK_MORE[set] && MK_TALK_MORE[set][key];
  const L = mkLang(), rows = mkSpeechCut([row, ...((more && more[L]) || [])]); // (as hard as my level: market-speech.js)
  if (rows.length < 2) return rows[0];
  let k;
  if (seed !== undefined) { k = 7; for (const ch of String(seed)) k = (k * 31 + ch.codePointAt(0)) % 100003; } else k = Math.floor(Math.random() * rows.length);
  return rows[k % rows.length];
}
