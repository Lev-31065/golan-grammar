// market-say-more.js — MARKET TRADERS 2: more phrases (loads after market-rules.js).
// It only ADDS keys to MK_SAY.he / .es / .de / .en (never replaces the old ones).
// Lines: [learning language, native language, learning language for a female player, native for a female player].
// (he/es: native = English. de/en: native = Hebrew without nikud.)
//
// About {item}: these lines put {item} where the item's `ask` form fits ("un anillo de plata", "einen Ring",
// "a silver ring"), so call them with askForm: true. Hebrew and English names work either way.
// The "their" lines are fallbacks for people who have none of their own: they never say "I" with a gendered
// word (we don't know if the speaker is a man or a woman), and they talk to a girl in the female form.
// Pets are talked to in the masculine (Hebrew's normal way for an animal you don't know yet).

// ---------- Hebrew (Israel) ----------
Object.assign(MK_SAY.he, {
  // What I say:
  askCraft: [["אֶפְשָׁר לְהָכִין לִי {item}?", "Could you make me {item}?"], ["אֶפְשָׁר לְהַזְמִין {item}?", "Can I order {item}?"],
    ["אֲנִי רוֹצֶה לְהַזְמִין {item}.", "I'd like to order {item}.", "אֲנִי רוֹצָה לְהַזְמִין {item}."]],
  craftYes: [["כֵּן, בְּבַקָּשָׁה! סָגַרְנוּ.", "Yes, please! Deal."], ["מְעֻלֶּה, אֲנִי מַזְמִין!", "Great, I'm ordering it!", "מְעֻלֶּה, אֲנִי מַזְמִינָה!"]],
  askTicket: [["כַּרְטִיס אֶחָד, בְּבַקָּשָׁה.", "One ticket, please."], ["אֶפְשָׁר כַּרְטִיס לַחוֹף?", "Can I have a ticket to the beach?"],
    ["אֲנִי רוֹצֶה לִקְנוֹת כַּרְטִיס.", "I want to buy a ticket.", "אֲנִי רוֹצָה לִקְנוֹת כַּרְטִיס."]],
  gift: [["זוֹ מַתָּנָה!", "It's a gift!"], ["הֵבֵאתִי מַתָּנָה!", "I brought a present!"], ["הַפְתָּעָה! יֵשׁ לִי מַתָּנָה.", "Surprise! I have a present."]],
  deliver: [["הִנֵּה, הֵבֵאתִי {item}!", "Here, I brought {item}!"], ["הִנֵּה הַהַזְמָנָה: {item}.", "Here is the order: {item}."]],
  petCall: [["פְּס, פְּס, פְּס! בּוֹא הֵנָּה!", "Psst, psst, psst! Come here!"], ["בּוֹא, חָמוּד, בּוֹא אֵלַי!", "Come, cutie, come to me!"]],
  petFeed: [["אַתָּה רָעֵב? הִנֵּה!", "Are you hungry? Here!"], ["הִנֵּה, מַשֶּׁהוּ טָעִים בִּשְׁבִילְךָ!", "Here, something yummy for you!"]],
  petPraise: [["כָּל הַכָּבוֹד, {name}!", "Good job, {name}!"], ["{name}, אַתָּה הֲכִי מָתוֹק בָּעוֹלָם!", "{name}, you're the sweetest in the world!"],
    ["אֲנִי אוֹהֵב אוֹתְךָ, {name}!", "I love you, {name}!", "אֲנִי אוֹהֶבֶת אוֹתְךָ, {name}!"]],
  askNeed: [["צָרִיךְ מַשֶּׁהוּ?", "Need anything?"], ["אֶפְשָׁר לַעֲזֹר בְּמַשֶּׁהוּ?", "Can I help with anything?"]],
  adopt: [["בּוֹא הַבַּיְתָה אִתִּי!", "Come home with me!"], ["רוֹצֶה לָגוּר אִתִּי?", "Want to live with me?"]],

  // What they say (when a person has no line of their own):
  giftLove: [["וַאי, זֶה בְּדִיּוּק מָה שֶׁרָצִיתִי! תּוֹדָה!", "Wow, that's exactly what I wanted! Thanks!"],
    ["אֵיזוֹ מַתָּנָה! אֵיךְ יָדַעְתָּ?", "What a gift! How did you know?", "אֵיזוֹ מַתָּנָה! אֵיךְ יָדַעַתְּ?"],
    ["אַתָּה פָּשׁוּט מַלְאָךְ! תּוֹדָה רַבָּה!", "You're simply an angel! Thank you so much!", "אַתְּ פָּשׁוּט מַלְאָךְ! תּוֹדָה רַבָּה!"]],
  giftLike: [["תּוֹדָה, זֶה מַמָּשׁ יָפֶה!", "Thanks, that's really nice!"], ["אֵיזֶה יֹפִי, תּוֹדָה רַבָּה!", "How lovely, thank you!"],
    ["נֶחְמָד מִמְּךָ, תּוֹדָה!", "That's kind of you, thanks!", "נֶחְמָד מִמֵּךְ, תּוֹדָה!"]],
  giftMeh: [["אָה... תּוֹדָה.", "Oh... thanks."], ["מְעַנְיֵן. אֶמְצָא לָזֶה מָקוֹם.", "Interesting. I'll find a place for it."]],
  giftHate: [["פִיכְס! זֶה מַמָּשׁ לֹא בִּשְׁבִילִי.", "Yuck! That's really not for me."],
    ["אוֹי, לֹא... קַח אֶת זֶה בַּחֲזָרָה.", "Oh, no... take it back.", "אוֹי, לֹא... קְחִי אֶת זֶה בַּחֲזָרָה."]],
  levelUp: [["אַתָּה כְּבָר כְּמוֹ בֶּן מִשְׁפָּחָה!", "You're like family now!", "אַתְּ כְּבָר כְּמוֹ בַּת מִשְׁפָּחָה!"],
    ["מֵעַכְשָׁו, בִּשְׁבִילְךָ יֵשׁ מְחִיר שֶׁל חֲבֵרִים!", "From now on, you get a friends' price!", "מֵעַכְשָׁו, בִּשְׁבִילֵךְ יֵשׁ מְחִיר שֶׁל חֲבֵרִים!"],
    ["אִתְּךָ כֵּיף לַעֲשׂוֹת עֲסָקִים!", "It's fun doing business with you!", "אִתָּךְ כֵּיף לַעֲשׂוֹת עֲסָקִים!"]],
  request: [["תּוּכַל לְהָבִיא לִי {item}?", "Could you bring me {item}?", "תּוּכְלִי לְהָבִיא לִי {item}?"],
    ["חָסֵר לִי {item}. תַּעֲזֹר לִי?", "I'm missing {item}. Will you help me?", "חָסֵר לִי {item}. תַּעַזְרִי לִי?"],
    ["אִם תִּמְצָא {item}, תָּבִיא לִי. אֲשַׁלֵּם יָפֶה!", "If you find {item}, bring it to me. I'll pay well!", "אִם תִּמְצְאִי {item}, תָּבִיאִי לִי. אֲשַׁלֵּם יָפֶה!"]],
  requestThanks: [["הֵבֵאתָ! תּוֹדָה רַבָּה!", "You brought it! Thank you so much!", "הֵבֵאת! תּוֹדָה רַבָּה!"],
    ["אַלּוּף! בְּדִיּוּק מָה שֶׁחִפַּשְׂתִּי.", "Champ! Exactly what I was looking for.", "אַלּוּפָה! בְּדִיּוּק מָה שֶׁחִפַּשְׂתִּי."]],
  waiting: [["נוּ, מָצָאתָ כְּבָר {item}?", "So, did you find {item} yet?", "נוּ, מָצָאת כְּבָר {item}?"],
    ["אַל תִּשְׁכַּח: {item}!", "Don't forget: {item}!", "אַל תִּשְׁכְּחִי: {item}!"]],
  craftPrice: [["{item}? הָעֲבוֹדָה עוֹלָה {price}.", "{item}? The work costs {price}."], ["עַל {item} הָעֲבוֹדָה הִיא {price}.", "For {item}, the work is {price}."]],
  craftWait: [["תַּחֲזֹר עוֹד כַּמָּה דַּקּוֹת.", "Come back in a few minutes.", "תַּחְזְרִי עוֹד כַּמָּה דַּקּוֹת."],
    ["זֶה בָּעֲבוֹדָה! עוֹד קְצָת סַבְלָנוּת.", "It's in the works! Just a little more patience."], ["עֲבוֹדַת יָד לוֹקַחַת זְמַן.", "Handwork takes time."]],
  craftReady: [["מוּכָן! הִנֵּה {item}, בִּשְׁבִילְךָ.", "Ready! Here's {item}, for you.", "מוּכָן! הִנֵּה {item}, בִּשְׁבִילֵךְ."],
    ["סִיַּמְתִּי! תִּרְאֶה אֵיזֶה יֹפִי: {item}.", "Done! Look how beautiful: {item}.", "סִיַּמְתִּי! תִּרְאִי אֵיזֶה יֹפִי: {item}."]],
  jealous: [["רָאִיתִי שֶׁקָּנִיתָ אֵצֶל {name}. בַּפַּעַם הַבָּאָה, בּוֹא אֵלַי!", "I saw you bought from {name}. Next time, come to me!", "רָאִיתִי שֶׁקָּנִית אֵצֶל {name}. בַּפַּעַם הַבָּאָה, בּוֹאִי אֵלַי!"],
    ["אֵצֶל {name}?! אֵצְלִי זֶה יוֹתֵר טוֹב וְיוֹתֵר זוֹל!", "At {name}'s?! Mine is better and cheaper!"]],
  ticketPrice: [["כַּרְטִיס לַחוֹף עוֹלֶה {price}.", "A ticket to the beach costs {price}."],
    ["{price} לְכַרְטִיס. יֵשׁ לְךָ כּוֹבַע?", "{price} a ticket. Do you have a hat?", "{price} לְכַרְטִיס. יֵשׁ לָךְ כּוֹבַע?"],
    ["הַכְּנִיסָה עוֹלָה {price}. תִּשְׁתֶּה הַרְבֵּה מַיִם!", "Entry costs {price}. Drink lots of water!", "הַכְּנִיסָה עוֹלָה {price}. תִּשְׁתִּי הַרְבֵּה מַיִם!"]],
  noTicket: [["סְלִיחָה, בְּלִי כַּרְטִיס אִי אֶפְשָׁר לְהִכָּנֵס.", "Sorry, you can't go in without a ticket."], ["רֶגַע! קֹדֶם קוֹנִים כַּרְטִיס.", "Wait! First you buy a ticket."]],
  gossip: [["שָׁמַעְתָּ? לַחֲתוּלָה שֶׁל הַשּׁוּק נוֹלְדוּ אַרְבָּעָה גּוּרִים!", "Did you hear? The market cat had four kittens!", "שָׁמַעַתְּ? לַחֲתוּלָה שֶׁל הַשּׁוּק נוֹלְדוּ אַרְבָּעָה גּוּרִים!"],
    ["אוֹמְרִים שֶׁמִּישֶׁהוּ מָצָא פֹּה פַּעַם מַטְבֵּעַ עַתִּיק בֵּין הָעַגְבָנִיּוֹת!", "They say someone once found an ancient coin here among the tomatoes!"]],
});
MK_SAY.he.distract.push(["יֵשׁ לִי חֲתוּלָה.", "I have a cat."], ["אֵיפֹה הַנַּגָּר?", "Where is the carpenter?"],
  ["אֲנִי אוֹהֵב אֶת יְרוּשָׁלַיִם!", "I love Jerusalem!", "אֲנִי אוֹהֶבֶת אֶת יְרוּשָׁלַיִם!"]);
Object.assign(MK_SAY.he.cats, {
  wood: ["עֵצִים", "wood"], cloth: ["בַּדִּים", "fabric"], supply: ["חָמְרֵי יְצִירָה", "craft supplies"], mud: ["בֹּץ", "mud"], salt: ["מֶלַח", "salt"],
  fixture: ["רָהִיטִים לַדּוּכָן", "stall furniture"], decor: ["קִשּׁוּטִים", "decorations"], petfood: ["אֹכֶל לְחַיּוֹת", "pet food"],
  pettoy: ["צַעֲצוּעִים לְחַיּוֹת", "pet toys"], ticket: ["כַּרְטִיסִים", "tickets"], furniture: ["רָהִיטִים", "furniture"], clothes: ["בְּגָדִים", "clothes"],
});

// ---------- Spanish (Mexico City) ----------
// I talk to grown-ups with "usted" (polite, like a kid in Mexico); they talk to me with "tú".
Object.assign(MK_SAY.es, {
  askCraft: [["¿Me puede hacer {item}?", "Can you make me {item}?"], ["Quiero mandar hacer {item}.", "I want to have {item} made."], ["¿Me hace {item}, por favor?", "Will you make me {item}, please?"]],
  craftYes: [["Sí, por favor, hágalo.", "Yes, please, make it."], ["¡Órale, sí! Trato hecho.", "Alright, yes! Deal."]],
  askTicket: [["Un boleto, por favor.", "One ticket, please."], ["¿Me da un boleto para la playa?", "Can I have a ticket to the beach?"], ["Quiero comprar un boleto.", "I want to buy a ticket."]],
  gift: [["¡Esto es para usted!", "This is for you!"], ["¡Le traje un regalo!", "I brought you a present!"], ["¡Sorpresa! Es un regalo.", "Surprise! It's a gift."]],
  deliver: [["¡Le traje {item}!", "I brought you {item}!"], ["Aquí está el pedido: {item}.", "Here is the order: {item}."]],
  petCall: [["¡Michi, michi, michi! ¡Ven!", "Kitty, kitty, kitty! Come!"], ["¡Ven aquí, chiquito!", "Come here, little one!"]],
  petFeed: [["¿Tienes hambre? ¡Toma!", "Are you hungry? Here!"], ["¡Mira, comida rica para ti!", "Look, yummy food for you!"]],
  petPraise: [["¡Muy bien, {name}!", "Very good, {name}!"], ["¡Bravo, {name}!", "Bravo, {name}!"], ["¡Te quiero mucho, {name}!", "I love you so much, {name}!"]],
  askNeed: [["¿Necesita algo?", "Do you need anything?"], ["¿Le puedo ayudar en algo?", "Can I help you with anything?"]],
  adopt: [["¡Vente a casa conmigo!", "Come home with me!"], ["¿Quieres vivir conmigo?", "Do you want to live with me?"]],

  giftLove: [["¡Ay, qué maravilla! ¡Es justo lo que quería!", "Oh, how wonderful! It's just what I wanted!"], ["¡No puede ser! ¿Cómo sabías?", "No way! How did you know?"],
    ["¡Gracias, gracias! Eres un sol.", "Thank you, thank you! You're a sweetheart."]],
  giftLike: [["¡Qué bonito! Muchas gracias.", "How pretty! Thank you very much."], ["¡Ay, qué amable! Gracias.", "Oh, how kind! Thanks."]],
  giftMeh: [["Ah... gracias.", "Oh... thanks."], ["Mmm, bueno. Gracias, supongo.", "Hmm, OK. Thanks, I guess."]],
  giftHate: [["¡Guácala! Eso no me gusta nada.", "Yuck! I don't like that at all."], ["Ay, no... mejor llévatelo.", "Oh, no... better take it back."]],
  levelUp: [["¡Ya eres como de la familia!", "You're like family now!"], ["¡Para ti, siempre hay precio especial!", "For you, there's always a special price!"],
    ["¡Qué gusto hacer negocios contigo!", "It's such a pleasure doing business with you!"]],
  request: [["¿Me podrías traer {item}?", "Could you bring me {item}?"], ["Ando buscando {item}. ¿Me ayudas?", "I'm looking for {item}. Will you help me?"],
    ["Si encuentras {item}, avísame. ¡Te pago bien!", "If you find {item}, let me know. I'll pay you well!"]],
  requestThanks: [["¡Justo lo que necesitaba! Mil gracias.", "Just what I needed! Thanks a million."], ["¡Qué buena onda eres! Gracias.", "You're so nice! Thanks."]],
  waiting: [["¿Ya encontraste {item}?", "Did you find {item} yet?"], ["Sigo esperando {item}, ¿eh?", "I'm still waiting for {item}, OK?"]],
  craftPrice: [["¿{item}? La mano de obra cuesta {price}.", "{item}? The work costs {price}."], ["Por hacerte {item}, te cobro {price}.", "To make you {item}, I charge {price}."]],
  craftWait: [["Regresa en unos minutos.", "Come back in a few minutes."], ["Ya casi está. ¡Paciencia!", "It's almost done. Patience!"], ["Lo hecho a mano toma tiempo.", "Handmade things take time."]],
  craftReady: [["¡Listo! Aquí tienes {item}.", "Ready! Here's {item}."], ["¡Terminé! Mira qué bonito quedó: {item}.", "Done! Look how nice it turned out: {item}."]],
  jealous: [["Te vi comprándole a {name}... ¿y yo qué?", "I saw you buying from {name}... what about me?"], ["¿Con {name}? ¡Aquí está mejor y más barato!", "From {name}? It's better and cheaper here!"]],
  ticketPrice: [["El boleto cuesta {price}.", "The ticket costs {price}."], ["Son {price} por persona. ¡No olvides tu sombrero!", "It's {price} per person. Don't forget your hat!"]],
  noTicket: [["Lo siento, sin boleto no puedes pasar.", "Sorry, you can't go in without a ticket."], ["¡Alto! Primero compra tu boleto.", "Stop! Buy your ticket first."]],
  gossip: [["¿Ya supiste? La gata del mercado tuvo cuatro gatitos.", "Did you hear? The market cat had four kittens."],
    ["Dicen que alguien encontró una moneda antigua entre los jitomates.", "They say someone found an old coin among the tomatoes."]],
});
MK_SAY.es.distract.push(["Tengo un gato.", "I have a cat."], ["¿Dónde está el carpintero?", "Where is the carpenter?"], ["¡Me encanta esta ciudad!", "I love this city!"]);
Object.assign(MK_SAY.es.cats, {
  wood: ["madera", "wood"], cloth: ["telas", "fabric"], supply: ["material para manualidades", "craft supplies"], mud: ["lodo", "mud"], salt: ["sal", "salt"],
  fixture: ["muebles para el puesto", "stall furniture"], decor: ["adornos", "decorations"], petfood: ["comida para mascotas", "pet food"],
  pettoy: ["juguetes para mascotas", "pet toys"], ticket: ["boletos", "tickets"], furniture: ["muebles", "furniture"], clothes: ["ropa", "clothes"],
});

// ---------- German (Berlin) ----------
// Everyone says "du" (like at the flea market).
Object.assign(MK_SAY.de, {
  askCraft: [["Kannst du mir {item} machen?", "אפשר להכין לי {item}?"], ["Kann ich {item} bestellen?", "אפשר להזמין {item}?"], ["Ich möchte {item} bestellen.", "אני רוצה להזמין {item}."]],
  craftYes: [["Ja, bitte mach das!", "כן, בבקשה!"], ["Ja, abgemacht!", "כן, סגרנו!"]],
  askTicket: [["Eine Karte, bitte.", "כרטיס אחד, בבקשה."], ["Einmal Eintritt, bitte.", "כניסה אחת, בבקשה."], ["Kann ich ein Ticket für den Strand kaufen?", "אפשר לקנות כרטיס לחוף?"]],
  gift: [["Das ist für dich!", "זה בשבילך!"], ["Ich habe ein Geschenk für dich!", "יש לי מתנה בשבילך!"], ["Überraschung! Ein Geschenk.", "הפתעה! מתנה."]],
  deliver: [["Ich habe dir {item} mitgebracht!", "הבאתי לך {item}!"], ["Hier ist die Bestellung: {item}.", "הנה ההזמנה: {item}."]],
  petCall: [["Miez, miez, miez! Komm her!", "פס פס פס! בוא הנה!"], ["Komm her, mein Kleiner!", "בוא הנה, קטנצ'יק!"]],
  petFeed: [["Hast du Hunger? Hier!", "אתה רעב? הנה!"], ["Hier, was Leckeres für dich!", "הנה, משהו טעים בשבילך!"]],
  petPraise: [["Gut gemacht, {name}!", "כל הכבוד, {name}!"], ["{name}, du bist so süß!", "{name}, אתה כל כך מתוק!"],
    ["Ich hab dich lieb, {name}!", "אני אוהב אותך, {name}!", null, "אני אוהבת אותך, {name}!"]],
  askNeed: [["Brauchst du etwas?", "צריך משהו?"], ["Kann ich dir helfen?", "אפשר לעזור לך?"]],
  adopt: [["Komm mit mir nach Hause!", "בוא איתי הביתה!"], ["Willst du bei mir wohnen?", "רוצה לגור אצלי?"]],

  giftLove: [["Wow, genau das wollte ich! Danke!", "וואו, בדיוק מה שרציתי! תודה!"], ["Das ist ja wunderschön! Woher wusstest du das?", "זה פשוט מהמם! איך ידעת?"],
    ["Du bist ein Schatz! Vielen Dank!", "אתה אוצר! תודה רבה!", null, "את אוצר! תודה רבה!"]],
  giftLike: [["Wie nett, danke schön!", "כמה נחמד, תודה רבה!"], ["Das ist hübsch. Danke!", "זה יפה. תודה!"]],
  giftMeh: [["Äh... danke.", "אה... תודה."], ["Hm, okay. Danke trotzdem.", "הממ, בסדר. תודה בכל זאת."]],
  giftHate: [["Igitt! Das ist echt nichts für mich.", "איכס! זה ממש לא בשבילי."],
    ["Oh nein, nimm das lieber wieder mit.", "אוי לא, עדיף שתיקח את זה בחזרה.", null, "אוי לא, עדיף שתיקחי את זה בחזרה."]],
  levelUp: [["Du gehörst jetzt fast zur Familie!", "אתה כבר כמעט חלק מהמשפחה!", null, "את כבר כמעט חלק מהמשפחה!"],
    ["Für dich gibt's ab jetzt immer einen Freundschaftspreis!", "בשבילך מעכשיו תמיד יש מחיר של חברים!"]],
  request: [["Kannst du mir {item} bringen?", "תוכל להביא לי {item}?", null, "תוכלי להביא לי {item}?"],
    ["Ich brauche {item}. Hilfst du mir?", "חסר לי {item}. תעזור לי?", null, "חסר לי {item}. תעזרי לי?"],
    ["Wenn du {item} findest, sag mir Bescheid!", "אם תמצא {item}, תגיד לי!", null, "אם תמצאי {item}, תגידי לי!"]],
  requestThanks: [["Du hast es gebracht! Tausend Dank!", "הבאת את זה! אלף תודות!"], ["Super, genau das habe ich gesucht!", "סופר, בדיוק מה שחיפשתי!"]],
  waiting: [["Hast du schon {item} gefunden?", "כבר מצאת {item}?"], ["Denk an {item}, ja?", "אל תשכח: {item}, טוב?", null, "אל תשכחי: {item}, טוב?"]],
  craftPrice: [["{item}? Die Arbeit kostet {price}.", "{item}? העבודה עולה {price}."], ["Für {item} kostet die Arbeit {price}.", "על {item} העבודה עולה {price}."]],
  craftWait: [["Komm in ein paar Minuten wieder.", "תחזור בעוד כמה דקות.", null, "תחזרי בעוד כמה דקות."], ["Gut Ding will Weile haben!", "דבר טוב לוקח זמן!"],
    ["Ist in Arbeit. Noch ein bisschen Geduld!", "זה בעבודה. עוד קצת סבלנות!"]],
  craftReady: [["Fertig! Ich habe {item} für dich gemacht.", "מוכן! הכנתי לך {item}."], ["Tadaa! Hier hast du {item}.", "טה-דאם! הנה {item} שלך."]],
  jealous: [["Ich hab gesehen, dass du bei {name} gekauft hast...", "ראיתי שקנית אצל {name}..."], ["Bei {name}? Bei mir ist es besser und billiger!", "אצל {name}? אצלי זה יותר טוב ויותר זול!"]],
  ticketPrice: [["Eine Karte kostet {price}.", "כרטיס עולה {price}."], ["{price} pro Person, bitte. Viel Spaß am Strand!", "{price} לאדם, בבקשה. תיהנה בחוף!", null, "{price} לאדם, בבקשה. תיהני בחוף!"]],
  noTicket: [["Tut mir leid, ohne Karte kommst du nicht rein.", "סליחה, בלי כרטיס אי אפשר להיכנס."], ["Halt! Zuerst brauchst du eine Karte.", "רגע! קודם צריך כרטיס."]],
  gossip: [["Hast du schon gehört? Die Katze vom Flohmarkt hat vier Junge!", "שמעת? לחתולה של השוק נולדו ארבעה גורים!"],
    ["Man sagt, jemand hat hier mal eine uralte Münze gefunden.", "אומרים שמישהו מצא פה פעם מטבע עתיק מאוד."]],
});
MK_SAY.de.distract.push(["Ich habe eine Katze.", "יש לי חתולה."], ["Wo ist der Tischler?", "איפה הנגר?"], ["Ich liebe Berlin!", "אני אוהב את ברלין!", null, "אני אוהבת את ברלין!"]);
Object.assign(MK_SAY.de.cats, {
  wood: ["Holz", "עצים"], cloth: ["Stoffe", "בדים"], supply: ["Bastelmaterial", "חומרי יצירה"], mud: ["Schlamm", "בוץ"], salt: ["Salz", "מלח"],
  fixture: ["Möbel für den Stand", "רהיטים לדוכן"], decor: ["Deko", "קישוטים"], petfood: ["Tierfutter", "אוכל לחיות"],
  pettoy: ["Tierspielzeug", "צעצועים לחיות"], ticket: ["Eintrittskarten", "כרטיסים"], furniture: ["Möbel", "רהיטים"], clothes: ["Kleidung", "בגדים"],
});

// ---------- English (Seattle) ----------
Object.assign(MK_SAY.en, {
  askCraft: [["Could you make me {item}?", "אפשר להכין לי {item}?"], ["Can I order {item}?", "אפשר להזמין {item}?"], ["I'd like to order {item}, please.", "אני רוצה להזמין {item}, בבקשה."]],
  craftYes: [["Yes, please make it!", "כן, בבקשה!"], ["Sounds good, let's do it!", "נשמע טוב, יאללה!"]],
  askTicket: [["One ticket, please.", "כרטיס אחד, בבקשה."], ["Can I get a beach pass?", "אפשר כרטיס כניסה לחוף?"], ["I'd like a ticket, please.", "אני רוצה כרטיס, בבקשה."]],
  gift: [["This is for you!", "זה בשבילך!"], ["I got you a present!", "הבאתי לך מתנה!"], ["Surprise! It's a gift.", "הפתעה! זו מתנה."]],
  deliver: [["I brought you {item}!", "הבאתי לך {item}!"], ["Here is your order: {item}.", "הנה ההזמנה: {item}."]],
  petCall: [["Here, kitty kitty!", "פס פס פס! בוא, חתלתול!"], ["Come here, buddy!", "בוא הנה, חמוד!"]],
  petFeed: [["Are you hungry? Here!", "אתה רעב? הנה!"], ["Here, a yummy snack for you!", "הנה, חטיף טעים בשבילך!"]],
  petPraise: [["Good job, {name}!", "כל הכבוד, {name}!"], ["{name}, you're so cute!", "{name}, אתה כל כך חמוד!"],
    ["I love you, {name}!", "אני אוהב אותך, {name}!", null, "אני אוהבת אותך, {name}!"]],
  askNeed: [["Do you need anything?", "צריך משהו?"], ["Can I help with anything?", "אפשר לעזור במשהו?"]],
  adopt: [["Come home with me!", "בוא איתי הביתה!"], ["Want to live with me?", "רוצה לגור איתי?"]],

  giftLove: [["Oh wow, that's exactly what I wanted! Thank you!", "וואו, בדיוק מה שרציתי! תודה!"], ["No way! How did you know?", "לא יכול להיות! איך ידעת?"],
    ["You're the best! Thank you so much!", "אתה הכי טוב! תודה רבה!", null, "את הכי טובה! תודה רבה!"]],
  giftLike: [["Aw, that's so nice. Thanks!", "אוו, כמה נחמד. תודה!"], ["How sweet of you, thank you!", "כמה מתוק מצדך, תודה!"]],
  giftMeh: [["Oh... thanks.", "אה... תודה."], ["Hmm, okay. Thanks, I guess.", "הממ, בסדר. תודה, נראה לי."]],
  giftHate: [["Ew! That's really not my thing.", "איכס! זה ממש לא בשבילי."], ["Oh no... you can keep it.", "אוי לא... אתה יכול לשמור את זה.", null, "אוי לא... את יכולה לשמור את זה."]],
  levelUp: [["You're practically family now!", "אתה כבר כמעט מהמשפחה!", null, "את כבר כמעט מהמשפחה!"], ["For you, there's always a friend price!", "בשבילך תמיד יש מחיר של חברים!"]],
  request: [["Could you bring me {item}?", "תוכל להביא לי {item}?", null, "תוכלי להביא לי {item}?"],
    ["I'm looking for {item}. Can you help?", "חסר לי {item}. תוכל לעזור?", null, "חסר לי {item}. תוכלי לעזור?"],
    ["If you find {item}, let me know. I'll pay well!", "אם תמצא {item}, תגיד לי. אשלם יפה!", null, "אם תמצאי {item}, תגידי לי. אשלם יפה!"]],
  requestThanks: [["You brought it! Thank you so much!", "הבאת את זה! תודה רבה!"], ["Awesome, just what I was looking for!", "מעולה, בדיוק מה שחיפשתי!"]],
  waiting: [["Did you find {item} yet?", "כבר מצאת {item}?"], ["Don't forget about {item}, OK?", "אל תשכח: {item}, בסדר?", null, "אל תשכחי: {item}, בסדר?"]],
  craftPrice: [["{item}? The work costs {price}.", "{item}? העבודה עולה {price}."], ["To make {item}, I charge {price}.", "על {item} העבודה עולה {price}."]],
  craftWait: [["Come back in a few minutes.", "תחזור בעוד כמה דקות.", null, "תחזרי בעוד כמה דקות."], ["Good things take time!", "דברים טובים לוקחים זמן!"],
    ["Almost done. Just a little longer!", "כמעט מוכן. עוד קצת!"]],
  craftReady: [["All done! Here's {item}, just for you.", "מוכן! הנה {item}, במיוחד בשבילך."], ["Ta-da! I made {item} for you.", "טה-דאם! הכנתי לך {item}."]],
  jealous: [["I saw you shopping at {name}'s...", "ראיתי שקנית אצל {name}..."], ["{name}? My stuff is way better, and cheaper!", "{name}? אצלי זה הרבה יותר טוב, ויותר זול!"]],
  ticketPrice: [["A ticket is {price}.", "כרטיס עולה {price}."], ["That's {price} per person. Enjoy the beach!", "{price} לאדם. תיהנה בחוף!", null, "{price} לאדם. תיהני בחוף!"]],
  noTicket: [["Sorry, you need a ticket to go in.", "סליחה, צריך כרטיס כדי להיכנס."], ["Hold on! Ticket first, please.", "רגע! קודם כרטיס, בבקשה."]],
  gossip: [["Did you hear? The market cat had four kittens!", "שמעת? לחתולה של השוק נולדו ארבעה גורים!"],
    ["They say someone once found real treasure on the beach.", "אומרים שפעם מישהו מצא אוצר אמיתי בחוף."]],
});
MK_SAY.en.distract.push(["I have a cat.", "יש לי חתולה."], ["Where's the carpenter?", "איפה הנגר?"], ["I love Seattle!", "אני אוהב את סיאטל!", null, "אני אוהבת את סיאטל!"]);
Object.assign(MK_SAY.en.cats, {
  wood: ["wood", "עצים"], cloth: ["fabric", "בדים"], supply: ["craft supplies", "חומרי יצירה"], mud: ["mud", "בוץ"], salt: ["salt", "מלח"],
  fixture: ["stall furniture", "רהיטים לדוכן"], decor: ["decorations", "קישוטים"], petfood: ["pet food", "אוכל לחיות"],
  pettoy: ["pet toys", "צעצועים לחיות"], ticket: ["tickets", "כרטיסים"], furniture: ["furniture", "רהיטים"], clothes: ["clothes", "בגדים"],
});

// ---------- Pet names (the Hebrew ones are in market-people-il-more.js) ----------
// By language (es, de, en) and, the same lists, by country (mx, us; "de" is both).
MK_PET_NAMES.es = {
  cat: ["Michi", "Pelusa", "Canela", "Nieve", "Tigre", "Luna", "Chispa", "Bigotes", "Mango", "Nube", "Pantera", "Garabato"],
  dog: ["Firulais", "Chocolate", "Max", "Toby", "Lola", "Manchas", "Pancho", "Frijolito", "Rocky", "Coco", "Pirata", "Lucas"],
  hyrax: ["Gordito", "Pipo", "Tito", "Bolita", "Pancha", "Chato"],
  hedgehog: ["Espinita", "Pinchi", "Picos", "Cactus", "Mora", "Erizo"],
  parrot: ["Lorenzo", "Paco", "Kiwi", "Pepe", "Rosita", "Chicharrón"],
  tortoise: ["Manuelita", "Don Lento", "Tortu", "Pedrito", "Piedrita", "Chabelo"],
  rabbit: ["Copito", "Saltarín", "Zanahoria", "Orejas", "Algodón", "Pelusín"],
  fox: ["Zorrito", "Canelo", "Fuego", "Astuto", "Rojo", "Chispas"], squirrel: ["Nuez", "Bellota", "Colita", "Avellana", "Brinco", "Almendra"],
  hamster: ["Cachetes", "Bolita", "Galleta", "Maní", "Rueda", "Pompón"], goat: ["Cuernitos", "Barbas", "Travieso", "Saltamontes", "Quesito", "Trueno"],
  lamb: ["Lanita", "Nube", "Algodón", "Rizos", "Copo", "Borreguito"], duck: ["Cuac", "Patito", "Charco", "Plumas", "Gotita", "Donaldo"],
  chicken: ["Pío", "Clarita", "Plumitas", "Maíz", "Coqueta", "Kika"], frog: ["Croac", "Verdi", "Saltos", "Charquito", "Pepino", "Príncipe"],
};
MK_PET_NAMES.de = {
  cat: ["Mieze", "Minka", "Felix", "Tiger", "Luna", "Schnurri", "Krümel", "Mausi", "Socke", "Nala", "Pünktchen", "Flocke"],
  dog: ["Bello", "Struppi", "Rex", "Bruno", "Lotte", "Fiete", "Paul", "Emma", "Wuschel", "Keks", "Balu", "Frieda"],
  hyrax: ["Klippi", "Moppel", "Pummel", "Fritzi", "Knopf", "Brummi"],
  hedgehog: ["Mecki", "Stachel", "Pieks", "Igor", "Kugel", "Borste"],
  parrot: ["Coco", "Kiki", "Lora", "Plapper", "Pauli", "Rio"],
  tortoise: ["Schildi", "Kurt", "Oskar", "Hilde", "Trödel", "Langsam"],
  rabbit: ["Hoppel", "Möhre", "Schnuffel", "Flöckchen", "Mümmel", "Löffel"],
  fox: ["Foxi", "Rotpelz", "Funke", "Rusty", "Zimt", "Schlaufuchs"], squirrel: ["Nüsschen", "Hörnchen", "Puschel", "Eichel", "Hasel", "Flitzi"],
  hamster: ["Bäckchen", "Kugel", "Keks", "Erdnuss", "Rädchen", "Krümel"], goat: ["Mecki", "Bart", "Hörnle", "Hops", "Heidi", "Käse"],
  lamb: ["Wölkchen", "Wolle", "Locke", "Flocke", "Watte", "Schäfchen"], duck: ["Quak", "Pfütze", "Feder", "Tröpfchen", "Schnabel", "Erpel"],
  chicken: ["Berta", "Gackel", "Eierkuchen", "Henne", "Korn", "Lotte"], frog: ["Quaki", "Prinz", "Hüpfer", "Gurke", "Pfützi", "Grüni"],
};
MK_PET_NAMES.en = {
  cat: ["Whiskers", "Mittens", "Shadow", "Pumpkin", "Luna", "Oliver", "Cleo", "Tiger", "Pepper", "Smokey", "Ginger", "Biscuit"],
  dog: ["Buddy", "Max", "Bella", "Daisy", "Rocky", "Charlie", "Lucy", "Cooper", "Rosie", "Scout", "Bear", "Waffles"],
  hyrax: ["Pebble", "Nugget", "Boulder", "Muffin", "Peanut", "Sunny"],
  hedgehog: ["Spike", "Quill", "Prickles", "Hazel", "Bramble", "Pinecone"],
  parrot: ["Polly", "Kiwi", "Mango", "Captain", "Rio", "Pickles"],
  tortoise: ["Shelly", "Sheldon", "Speedy", "Tank", "Myrtle", "Franklin"],
  rabbit: ["Thumper", "Clover", "Cocoa", "Hopper", "Snowball", "Bun Bun"],
  fox: ["Rusty", "Foxy", "Ember", "Copper", "Maple", "Scarlet"], squirrel: ["Acorn", "Hazelnut", "Nutmeg", "Zippy", "Twig", "Chestnut"],
  hamster: ["Peanut", "Cheeks", "Cookie", "Wheelie", "Nibbles", "Pudding"], goat: ["Billy", "Pickle", "Bounce", "Feta", "Thunder", "Whiskery"],
  lamb: ["Cotton", "Cloud", "Curly", "Woolly", "Marshmallow", "Fluffy"], duck: ["Puddles", "Quackers", "Feathers", "Waddles", "Splash", "Bill"],
  chicken: ["Henrietta", "Nugget", "Omelet", "Clucky", "Popcorn", "Penny"], frog: ["Ribbit", "Lily", "Hoppy", "Prince", "Pickle", "Bubbles"],
};
MK_PET_NAMES.mx = MK_PET_NAMES.es;
MK_PET_NAMES.us = MK_PET_NAMES.en;
