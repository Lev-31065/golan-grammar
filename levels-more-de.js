// levels-more-de.js — 8 more levels at the TOP of the German course (Daniel 2026-12-21: "let's write more levels"):
// the Plusquamperfekt, Konjunktiv II in the past, indirect speech, zu + infinitive, adjectives with no article, verbs with prepositions, connectors, and real-life German. Each level has an A part, a B part (mixing in earlier topics) and a C part (more forms).
//
// ⚠️ Written by Claude's writers. Nobody has checked these lists yet.
//
// The same plain text as levels-en.js and levels-more-he.js (see there for how a level and a line look).
// It loads after levels-more-he.js (readMoreLevels) and before words.js, and adds its levels after the
// course's own: LEVELS_DE, LEVEL_B_DE, LEVEL_C_DE, CHECKPOINTS_DE.
(function addMoreGerman() {
  const more = readMoreLevels(String.raw`
=== de-plusquamperfekt | עבר מוקדם: hatte gemacht, war gegangen, nachdem | Plusquamperfekt: hatte gemacht, war gegangen, nachdem
--- A
// --- hatte + Partizip ---
כבר אכלתי (לפני כן) = ich hatte schon gegessen | ich war schon gegessen | ich hätte schon gegessen | ich hatte schon geesst # Plusquamperfekt
הוא כבר עשה את זה (לפני כן) = er hatte das schon gemacht | er war das schon gemacht | er hatte das schon machen | er hattet das schon gemacht # Plusquamperfekt
היא כבר ראתה את הסרט = sie hatte den Film schon gesehen | sie war den Film schon gesehen | sie hatte den Film schon gesieht | sie hatte der Film schon gesehen # Plusquamperfekt
כבר קנינו כרטיסים = wir hatten schon Karten gekauft | wir waren schon Karten gekauft | wir hatten schon Karten kaufen | wir hattet schon Karten gekauft # Plusquamperfekt
הם כבר שמעו את זה = sie hatten das schon gehört | sie waren das schon gehört | sie hatten das schon gehören | sie hattet das schon gehört # Plusquamperfekt
אתה כבר שכחת את זה? = Hattest du das schon vergessen? | Warst du das schon vergessen? | Hattest du das schon vergesst? | Hattet du das schon vergessen? # Plusquamperfekt
הם כבר כתבו את המכתב = Sie hatten den Brief schon geschrieben | Sie waren den Brief schon geschrieben | Sie hatten den Brief schon geschreibt | Sie hatten der Brief schon geschrieben # Plusquamperfekt
// --- war + Partizip ---
כבר הלכתי (לפני כן) = ich war schon gegangen | ich hatte schon gegangen | ich wäre schon gegangen | ich war schon gegeht # Plusquamperfekt
הוא כבר נסע = er war schon gefahren | er hatte schon gefahren | er war schon gefahrt | er warst schon gefahren # Plusquamperfekt
היא כבר הגיעה = sie war schon angekommen | sie hatte schon angekommen | sie war schon geankommen | sie war schon angekommt # Plusquamperfekt
כבר נרדמנו = wir waren schon eingeschlafen | wir hatten schon eingeschlafen | wir waren schon geeinschlafen | wir wart schon eingeschlafen # Plusquamperfekt
הרכבת כבר יצאה = der Zug war schon abgefahren | der Zug hatte schon abgefahren | der Zug war schon geabfahren | der Zug war schon abgefahrt # Plusquamperfekt
מה קרה (לפני כן)? = Was war passiert? | Was hatte passiert? | Was war gepassiert? | Was waren passiert? # Plusquamperfekt
הוא היה חולה (לפני כן) = Er war krank gewesen | Er hatte krank gewesen | Er war krank geseint | Er wäre krank gewesen # Plusquamperfekt
נשארנו בבית (לפני כן) = Wir waren zu Hause geblieben | Wir hatten zu Hause geblieben | Wir waren zu Hause gebleibt | Wir waren zu Hause bleiben # Plusquamperfekt
הם כבר עברו דירה = Sie waren schon umgezogen | Sie hatten schon umgezogen | Sie waren schon geumzogen | Sie waren schon umgezieht # Plusquamperfekt
היא כבר קמה = Sie war schon aufgestanden | Sie hatte schon aufgestanden | Sie war schon aufgesteht | Sie war schon geaufstanden # Plusquamperfekt
הוא כבר נעשה רופא = Er war schon Arzt geworden | Er hatte schon Arzt geworden | Er war schon Arzt gewordet | Er war schon Arzt werden # Plusquamperfekt
// --- trennbare Verben, be-, er-, ver-, -ieren ---
הוא כבר התקשר = Er hatte schon angerufen | Er hatte schon geanrufen | Er war schon angerufen | Er hatte schon angeruft # Plusquamperfekt
כבר הזמנתי אותה = Ich hatte sie schon eingeladen | Ich hatte sie schon geeinladen | Ich war sie schon eingeladen | Ich hatte ihr schon eingeladen # Plusquamperfekt
היא כבר הסבירה את זה = Sie hatte das schon erklärt | Sie hatte das schon geerklärt | Sie war das schon erklärt | Sie hatte das schon erklären # Plusquamperfekt
אנחנו כבר תיקנו את המכונית = Wir hatten das Auto schon repariert | Wir hatten das Auto schon gerepariert | Wir waren das Auto schon repariert | Wir hatten den Auto schon repariert # Plusquamperfekt
הוא כבר מכר את הבית = Er hatte das Haus schon verkauft | Er hatte das Haus schon geverkauft | Er war das Haus schon verkauft | Er hatte das Haus schon verkaufen # Plusquamperfekt
כבר נפגשנו (לפני כן) = Wir hatten uns schon getroffen | Wir hatten sich schon getroffen | Wir waren uns schon getroffen | Wir hatten uns schon getrefft # Plusquamperfekt
// --- nachdem + Plusquamperfekt, dann Präteritum ---
אחרי שאכלתי, הלכתי לישון = Nachdem ich gegessen hatte, ging ich schlafen | Nachdem ich gegessen hatte, ich ging schlafen | Nachdem ich hatte gegessen, ging ich schlafen | Nachdem ich gegessen war, ging ich schlafen
אחרי שהוא הגיע, אכלנו = Nachdem er angekommen war, aßen wir | Nachdem er angekommen hatte, aßen wir | Nachdem er angekommen war, wir aßen | Nachdem er war angekommen, aßen wir
אחרי שקראתי את הספר, ראיתי את הסרט = Nachdem ich das Buch gelesen hatte, sah ich den Film | Nachdem ich das Buch gelesen hatte, ich sah den Film | Nachdem ich das Buch gelesen war, sah ich den Film | Nachdem ich das Buch hatte gelesen, sah ich den Film
אחרי שהם עברו לברלין, הם למדו גרמנית = Nachdem sie nach Berlin gezogen waren, lernten sie Deutsch | Nachdem sie nach Berlin gezogen hatten, lernten sie Deutsch | Nachdem sie nach Berlin gezogen waren, sie lernten Deutsch | Nachdem sie waren nach Berlin gezogen, lernten sie Deutsch
אחרי שהתקלחתי, התלבשתי = Nachdem ich geduscht hatte, zog ich mich an | Nachdem ich geduscht hatte, zog ich mir an | Nachdem ich geduscht war, zog ich mich an | Nachdem ich geduscht hatte, ich zog mich an
הלכתי הביתה אחרי שהוא הלך = Ich ging nach Hause, nachdem er gegangen war | Ich ging nach Hause, nachdem er war gegangen | Ich ging nach Hause, nachdem er gegangen hatte | Ich ging nach Hause, nachdem war er gegangen
אחרי שהיא עשתה את שיעורי הבית, היא שיחקה = Nachdem sie die Hausaufgaben gemacht hatte, spielte sie | Nachdem sie die Hausaufgaben gemacht hatte, sie spielte | Nachdem sie die Hausaufgaben gemacht war, spielte sie | Nachdem sie hatte die Hausaufgaben gemacht, spielte sie
אחרי שהיא קמה, היא שתתה קפה = Nachdem sie aufgestanden war, trank sie einen Kaffee | Nachdem sie aufgestanden hatte, trank sie einen Kaffee | Nachdem sie aufgestanden war, sie trank einen Kaffee | Nachdem sie war aufgestanden, trank sie einen Kaffee
// --- nachdem + Perfekt, dann Präsens ---
אחרי שאני אוכל, אני שוטף את הכלים = Nachdem ich gegessen habe, spüle ich das Geschirr | Nachdem ich gegessen habe, ich spüle das Geschirr | Nachdem ich gegessen bin, spüle ich das Geschirr | Nachdem ich esse, spüle ich das Geschirr # Perfekt + Präsens || אחרי שאני אוכלת, אני שוטפת את הכלים =
// --- bevor ---
לפני שהוא בא, כבר ניקינו = Bevor er kam, hatten wir schon geputzt | Bevor er kam, wir hatten schon geputzt | Bevor kam er, hatten wir schon geputzt | Bevor er kam, waren wir schon geputzt
לפני שנסענו, סגרתי את כל החלונות = Bevor wir losfuhren, hatte ich alle Fenster zugemacht | Bevor wir losfuhren, ich hatte alle Fenster zugemacht | Bevor wir fuhren los, hatte ich alle Fenster zugemacht | Bevor wir losfuhren, hatte ich alle Fenster gezumacht
לפני שהיא התחילה לעבוד, היא למדה באוניברסיטה = Bevor sie anfing zu arbeiten, hatte sie studiert | Bevor sie anfing zu arbeiten, sie hatte studiert | Bevor sie fing an zu arbeiten, hatte sie studiert | Bevor sie anfing zu arbeiten, hatte sie gestudiert
לפני שהגעתי לגרמניה, אף פעם לא ראיתי שלג = Bevor ich nach Deutschland kam, hatte ich nie Schnee gesehen | Bevor ich nach Deutschland kam, ich hatte nie Schnee gesehen | Bevor ich kam nach Deutschland, hatte ich nie Schnee gesehen | Bevor ich nach Deutschland kam, war ich nie Schnee gesehen
// --- als …, … schon ---
כשהגעתי, הרכבת כבר יצאה = Als ich ankam, war der Zug schon abgefahren | Als ich ankam, hatte der Zug schon abgefahren | Wenn ich ankam, war der Zug schon abgefahren | Als ich kam an, war der Zug schon abgefahren
כשהתקשרת, כבר הלכתי לישון = Als du anriefst, war ich schon ins Bett gegangen | Als du anriefst, hatte ich schon ins Bett gegangen | Wenn du anriefst, war ich schon ins Bett gegangen | Als du anriefst, ich war schon ins Bett gegangen
כשהגענו לקולנוע, הסרט כבר התחיל = Als wir ins Kino kamen, hatte der Film schon angefangen | Als wir ins Kino kamen, war der Film schon angefangen | Wenn wir ins Kino kamen, hatte der Film schon angefangen | Als wir ins Kino kamen, hatte der Film schon geanfangen
כשהוא התעורר, כולם כבר אכלו = Als er aufwachte, hatten alle schon gegessen | Als er aufwachte, waren alle schon gegessen | Als er wachte auf, hatten alle schon gegessen | Als er aufwachte, hatte alle schon gegessen
כשהגעתי הביתה, הילדים כבר נרדמו = Als ich nach Hause kam, waren die Kinder schon eingeschlafen | Als ich nach Hause kam, hatten die Kinder schon eingeschlafen | Wenn ich nach Hause kam, waren die Kinder schon eingeschlafen | Als ich nach Hause kam, die Kinder waren schon eingeschlafen
// --- weil, dass, Relativsatz ---
הוא היה עייף כי הוא לא ישן = Er war müde, weil er nicht geschlafen hatte | Er war müde, weil er nicht hatte geschlafen | Er war müde, weil er nicht geschlafen war | Er war müde, weil hatte er nicht geschlafen
היא סיפרה שהיא כבר הייתה בברלין = Sie erzählte, dass sie schon in Berlin gewesen war | Sie erzählte, dass sie schon in Berlin war gewesen | Sie erzählte, dass sie schon in Berlin gewesen hatte | Sie erzählte, dass war sie schon in Berlin gewesen
לא ידעתי שהוא כבר נסע = Ich wusste nicht, dass er schon weggefahren war | Ich wusste nicht, dass er schon weggefahren hatte | Ich wusste nicht, dass er schon war weggefahren | Ich wusste nicht, dass er schon gewegfahren war
לא הייתי רעב, כי כבר אכלתי = Ich hatte keinen Hunger, weil ich schon gegessen hatte | Ich hatte keinen Hunger, weil ich hatte schon gegessen | Ich hatte keinen Hunger, weil ich schon gegessen war | Ich hatte keinen Hunger, weil hatte ich schon gegessen || לא הייתי רעבה, כי כבר אכלתי =
מצאתי את המפתח שאיבדתי = Ich fand den Schlüssel, den ich verloren hatte | Ich fand den Schlüssel, den ich hatte verloren | Ich fand den Schlüssel, der ich verloren hatte | Ich fand den Schlüssel, den ich verloren war
הוא הראה לי את התמונות שהוא צילם = Er zeigte mir die Fotos, die er gemacht hatte | Er zeigte mir die Fotos, die er hatte gemacht | Er zeigte mir die Fotos, denen er gemacht hatte | Er zeigte mich die Fotos, die er gemacht hatte
אף פעם לא ראיתי דבר כזה (עד אז) = Ich hatte so etwas noch nie gesehen | Ich war so etwas noch nie gesehen | Ich hatte so etwas noch nie sehen | Ich hatte so etwas noch nie gesieht # Plusquamperfekt
--- B
הוא לא בא, כי הוא שכח את הפגישה = Er kam nicht, weil er den Termin vergessen hatte | Er kam nicht, weil er den Termin hatte vergessen | Er kam nicht, weil er den Termin vergessen war | Er kam nicht, weil er der Termin vergessen hatte
כבר התלבשתי כשהוא צלצל = Ich hatte mich schon angezogen, als er klingelte | Ich hatte mir schon angezogen, als er klingelte | Ich war mich schon angezogen, als er klingelte | Ich hatte mich schon angezogen, wenn er klingelte
הם הכירו זה את זה בברלין (לפני כן) = Sie hatten sich in Berlin kennengelernt | Sie hatten sich in Berlin gekennenlernt | Sie waren sich in Berlin kennengelernt | Sie hatten ihnen in Berlin kennengelernt # Plusquamperfekt
הבית כבר נמכר (לפני כן) = Das Haus war schon verkauft worden | Das Haus war schon verkauft geworden | Das Haus hatte schon verkauft worden | Das Haus war schon worden verkauft # Plusquamperfekt, Passiv
אחרי שהמכונית תוקנה, המשכנו לנסוע = Nachdem das Auto repariert worden war, fuhren wir weiter | Nachdem das Auto repariert geworden war, fuhren wir weiter | Nachdem das Auto repariert worden war, wir fuhren weiter | Nachdem das Auto repariert worden hatte, fuhren wir weiter
הסרט היה טוב יותר ממה שחשבתי = Der Film war besser, als ich gedacht hatte | Der Film war besser, wie ich gedacht hatte | Der Film war besser, als ich hatte gedacht | Der Film war guter, als ich gedacht hatte
היא לא יכלה לבוא (לפני כן) = Sie hatte nicht kommen können | Sie hatte nicht kommen gekonnt | Sie war nicht kommen können | Sie hatte nicht können kommen # Plusquamperfekt + Modalverb
כבר נתתי לו את הספר = Ich hatte ihm das Buch schon gegeben | Ich hatte ihn das Buch schon gegeben | Ich war ihm das Buch schon gegeben | Ich hatte ihm das Buch schon gegebt # Plusquamperfekt
שמתי את המפתח על השולחן, אבל הוא נעלם = Ich hatte den Schlüssel auf den Tisch gelegt, aber er war weg | Ich hatte den Schlüssel auf dem Tisch gelegt, aber er war weg | Ich hatte den Schlüssel auf den Tisch gelegen, aber er war weg | Ich war den Schlüssel auf den Tisch gelegt, aber er war weg # Plusquamperfekt
בגלל הגשם הם כבר ביטלו את המשחק = Wegen des Regens hatten sie das Spiel schon abgesagt | Wegen des Regens sie hatten das Spiel schon abgesagt | Wegen dem Regens hatten sie das Spiel schon abgesagt | Wegen des Regens hatten sie das Spiel schon geabsagt
היא שכחה לנעול את הדלת = Sie hatte vergessen, die Tür abzuschließen | Sie hatte vergessen, die Tür zu abschließen | Sie war vergessen, die Tür abzuschließen | Sie hatte vergessen, die Tür abschließen # Plusquamperfekt
היא אף פעם לא הייתה כל כך מאושרת = Sie war noch nie so glücklich gewesen | Sie hatte noch nie so glücklich gewesen | Sie war noch nie so glücklicher gewesen | Sie war noch nie so glücklich geseint # Plusquamperfekt
כל היום לא אכלנו כלום = Wir hatten den ganzen Tag nichts gegessen | Wir waren den ganzen Tag nichts gegessen | Wir hatten dem ganzen Tag nichts gegessen | Wir hatten den ganzen Tag nichts geesst # Plusquamperfekt
המכתב שהוא כתב לי היה ארוך מאוד = Der Brief, den er mir geschrieben hatte, war sehr lang | Der Brief, der er mir geschrieben hatte, war sehr lang | Der Brief, den er mir hatte geschrieben, war sehr lang | Der Brief, den er mich geschrieben hatte, war sehr lang
שמחתי שהכול הלך טוב = Ich war froh, dass alles gut gegangen war | Ich war froh, dass alles gut gegangen hatte | Ich war froh, dass alles gut war gegangen | Ich war froh, dass war alles gut gegangen
למרות שהיא למדה הרבה, היא לא עברה את המבחן = Obwohl sie viel gelernt hatte, bestand sie die Prüfung nicht | Obwohl sie viel gelernt hatte, sie bestand die Prüfung nicht | Obwohl sie viel hatte gelernt, bestand sie die Prüfung nicht | Obwohl sie viel gelernt war, bestand sie die Prüfung nicht
הוא רצה לדעת איפה הייתי = Er wollte wissen, wo ich gewesen war | Er wollte wissen, wo ich war gewesen | Er wollte wissen, wo war ich gewesen | Er wollte wissen, wo ich gewesen hatte
הבטחתי לאחי לעזור לו = Ich hatte meinem Bruder versprochen, ihm zu helfen | Ich hatte meinen Bruder versprochen, ihm zu helfen | Ich hatte meinem Bruder versprochen, ihn zu helfen | Ich war meinem Bruder versprochen, ihm zu helfen # Plusquamperfekt
אתה כבר פגשת אותו לפני כן? = Hattest du ihn vorher schon getroffen? | Warst du ihn vorher schon getroffen? | Hattest du ihm vorher schon getroffen? | Hattest du ihn vorher schon getrifft? # Plusquamperfekt
כשחזרנו, מישהו כבר פתח את הדלת = Als wir zurückkamen, hatte jemand die Tür schon geöffnet | Als wir zurückkamen, war jemand die Tür schon geöffnet | Wenn wir zurückkamen, hatte jemand die Tür schon geöffnet | Als wir kamen zurück, hatte jemand die Tür schon geöffnet
אחרי שהוא מצא דירה, הוא התקשר להורים שלו = Nachdem er eine Wohnung gefunden hatte, rief er seine Eltern an | Nachdem er eine Wohnung gefunden hatte, rief er seinen Eltern an | Nachdem er eine Wohnung gefunden war, rief er seine Eltern an | Nachdem er eine Wohnung gefunden hatte, er rief seine Eltern an
היא לבשה את השמלה שהיא קנתה בפריז = Sie trug das Kleid, das sie in Paris gekauft hatte | Sie trug das Kleid, die sie in Paris gekauft hatte | Sie trug das Kleid, das sie in Paris hatte gekauft | Sie trug das Kleid, das sie in Paris gekauft war
לא הצלחתי להיכנס לדירה כי שכחתי את המפתח = Ich kam nicht in die Wohnung, weil ich meinen Schlüssel vergessen hatte | Ich kam nicht in die Wohnung, weil ich meinen Schlüssel hatte vergessen | Ich kam nicht in die Wohnung, weil ich mein Schlüssel vergessen hatte | Ich kam nicht in die Wohnung, weil ich meinen Schlüssel vergessen war
המורה שאל אם עשינו את שיעורי הבית = Der Lehrer fragte, ob wir die Hausaufgaben gemacht hatten | Der Lehrer fragte, ob wir die Hausaufgaben hatten gemacht | Der Lehrer fragte, wenn wir die Hausaufgaben gemacht hatten | Der Lehrer fragte, ob wir die Hausaufgaben gemacht waren
קמנו מוקדם יותר מבדרך כלל = Wir waren früher aufgestanden als sonst | Wir hatten früher aufgestanden als sonst | Wir waren früher aufgestanden wie sonst | Wir waren mehr früh aufgestanden als sonst # Plusquamperfekt
הוא נפצע (לפני כן) = Er hatte sich verletzt | Er war sich verletzt | Er hatte sich geverletzt | Er hatte sich verletzen # Plusquamperfekt
אחרי שנפרדנו, נסעתי הביתה = Nachdem wir uns verabschiedet hatten, fuhr ich nach Hause | Nachdem wir uns verabschiedet waren, fuhr ich nach Hause | Nachdem wir sich verabschiedet hatten, fuhr ich nach Hause | Nachdem wir uns verabschiedet hatten, ich fuhr nach Hause
היא לא הבינה מה הוא אמר = Sie verstand nicht, was er gesagt hatte | Sie verstand nicht, was er hatte gesagt | Sie verstand nicht, was hatte er gesagt | Sie verstand nicht, was er gesagt war
כשהמשטרה הגיעה, הגנב כבר ברח = Als die Polizei kam, war der Dieb schon geflohen | Als die Polizei kam, hatte der Dieb schon geflohen | Wenn die Polizei kam, war der Dieb schon geflohen | Als die Polizei kam, war der Dieb schon geflieht
הוא סיפר לנו שהוא גדל בווינה = Er erzählte uns, dass er in Wien aufgewachsen war | Er erzählte uns, dass er in Wien aufgewachsen hatte | Er erzählte uns, dass er in Wien war aufgewachsen | Er erzählte uns, dass er in Wien aufgewachst war
אחרי שהשיעור נגמר, הלכנו לבית קפה = Nachdem der Unterricht zu Ende gegangen war, gingen wir ins Café | Nachdem der Unterricht zu Ende gegangen hatte, gingen wir ins Café | Nachdem der Unterricht zu Ende gegangen war, wir gingen ins Café | Nachdem der Unterricht zu Ende gegangen war, gingen wir im Café
הם שמחו כי הם ניצחו במשחק = Sie waren froh, weil sie das Spiel gewonnen hatten | Sie waren froh, weil sie das Spiel gewonnen waren | Sie waren froh, weil sie das Spiel hatten gewonnen | Sie waren froh, weil sie den Spiel gewonnen hatten
ראיתי שמישהו כבר אכל את העוגה = Ich sah, dass jemand den Kuchen schon gegessen hatte | Ich sah, dass jemand den Kuchen schon gegessen war | Ich sah, dass jemand der Kuchen schon gegessen hatte | Ich sah, dass jemand den Kuchen schon hatte gegessen
המכונית שהוא קנה הייתה זולה יותר משלי = Das Auto, das er gekauft hatte, war billiger als meins | Das Auto, das er gekauft hatte, war billiger wie meins | Das Auto, den er gekauft hatte, war billiger als meins | Das Auto, das er hatte gekauft, war billiger als meins
אחרי שהם התחתנו, הם עברו לגור בכפר = Nachdem sie geheiratet hatten, zogen sie aufs Land | Nachdem sie geheiratet waren, zogen sie aufs Land | Nachdem sie geheiratet hatten, sie zogen aufs Land | Nachdem sie geheiratet hatten, zogen sie auf dem Land
כבר חיכיתי שעה כשהוא סוף סוף הגיע = Ich hatte schon eine Stunde gewartet, als er endlich kam | Ich war schon eine Stunde gewartet, als er endlich kam | Ich hatte schon eine Stunde gewartet, wenn er endlich kam | Ich hatte schon eine Stunde gewartet, als er kam endlich
הגשם כבר הפסיק כשיצאנו = Der Regen hatte schon aufgehört, als wir rausgingen | Der Regen war schon aufgehört, als wir rausgingen | Der Regen hatte schon aufgehört, wenn wir rausgingen | Der Regen hatte schon geaufhört, als wir rausgingen
אחרי שהוא התנצל, היא סלחה לו = Nachdem er sich entschuldigt hatte, verzieh sie ihm | Nachdem er sich entschuldigt war, verzieh sie ihm | Nachdem er sich entschuldigt hatte, verzieh sie ihn | Nachdem er sich entschuldigt hatte, sie verzieh ihm
הוא היה עייף יותר מבדרך כלל, כי הוא עבד כל הלילה = Er war müder als sonst, weil er die ganze Nacht gearbeitet hatte | Er war müder wie sonst, weil er die ganze Nacht gearbeitet hatte | Er war mehr müde als sonst, weil er die ganze Nacht gearbeitet hatte | Er war müder als sonst, weil er die ganze Nacht hatte gearbeitet
התברר שהוא שיקר = Es stellte sich heraus, dass er gelogen hatte | Es stellte sich heraus, dass er gelogen war | Es stellte sich heraus, dass er hatte gelogen | Es stellte sich heraus, dass er gelügt hatte
--- C
// --- hatte + Partizip: alle Personen ---
כבר עשיתי את זה (לפני כן) = ich hatte das schon gemacht | ich hattest das schon gemacht | ich war das schon gemacht | ich hatte das schon machen # Plusquamperfekt
אתה כבר עשית את זה (לפני כן) = du hattest das schon gemacht | du hatte das schon gemacht | du hattet das schon gemacht | du warst das schon gemacht # Plusquamperfekt
הוא כבר עשה את זה (לפני כן) = er hatte das schon gemacht | er hattest das schon gemacht | er hatten das schon gemacht | er war das schon gemacht # Plusquamperfekt
כבר עשינו את זה (לפני כן) = wir hatten das schon gemacht | wir hattet das schon gemacht | wir hatte das schon gemacht | wir waren das schon gemacht # Plusquamperfekt
אתם כבר עשיתם את זה (לפני כן) = ihr hattet das schon gemacht | ihr hatten das schon gemacht | ihr hattest das schon gemacht | ihr wart das schon gemacht # Plusquamperfekt
הם כבר עשו את זה (לפני כן) = sie hatten das schon gemacht | sie hattet das schon gemacht | sie hatte das schon gemacht | sie waren das schon gemacht # Plusquamperfekt
אתה (בנימוס) כבר עשית את זה (לפני כן) = Sie hatten das schon gemacht | Sie hattet das schon gemacht | Sie hattest das schon gemacht | Sie waren das schon gemacht # Plusquamperfekt
כבר קניתי לחם = Ich hatte schon Brot gekauft | Ich war schon Brot gekauft | Ich hatte schon Brot kaufen | Ich hattest schon Brot gekauft # Plusquamperfekt
את כבר ראית את זה? = Hattest du das schon gesehen? | Hattet du das schon gesehen? | Warst du das schon gesehen? | Hattest du das schon gesieht? # Plusquamperfekt
היא כבר כתבה את המייל = Sie hatte die E-Mail schon geschrieben | Sie hatte die E-Mail schon geschreibt | Sie war die E-Mail schon geschrieben | Sie hattest die E-Mail schon geschrieben # Plusquamperfekt
כבר דיברנו איתו = Wir hatten schon mit ihm gesprochen | Wir hatten schon mit ihm gesprecht | Wir waren schon mit ihm gesprochen | Wir hatten schon mit ihn gesprochen # Plusquamperfekt
אתם כבר שתיתם הכול? = Hattet ihr schon alles getrunken? | Hatten ihr schon alles getrunken? | Wart ihr schon alles getrunken? | Hattet ihr schon alles getrinkt? # Plusquamperfekt
הם כבר הבינו את זה = Sie hatten es schon verstanden | Sie hatten es schon geverstanden | Sie waren es schon verstanden | Sie hatten es schon verstehen # Plusquamperfekt
כבר קראתי את הספר = Ich hatte das Buch schon gelesen | Ich hatte das Buch schon geleset | Ich war das Buch schon gelesen | Ich hatte den Buch schon gelesen # Plusquamperfekt
הוא כבר קיבל את המכתב = Er hatte den Brief schon bekommen | Er hatte den Brief schon gebekommen | Er war den Brief schon bekommen | Er hatte den Brief schon bekommt # Plusquamperfekt
כבר ביקרנו את סבתא = Wir hatten Oma schon besucht | Wir hatten Oma schon gebesucht | Wir waren Oma schon besucht | Wir hatten Oma schon besuchen # Plusquamperfekt
אתה כבר שמעת את החדשות? = Hattest du die Nachrichten schon gehört? | Warst du die Nachrichten schon gehört? | Hattest du die Nachrichten schon gehören? | Hattet du die Nachrichten schon gehört? # Plusquamperfekt
הם כבר מצאו את המפתח = Sie hatten den Schlüssel schon gefunden | Sie hatten den Schlüssel schon gefindet | Sie waren den Schlüssel schon gefunden | Sie hatten der Schlüssel schon gefunden # Plusquamperfekt
הוא כבר ידע את זה = Er hatte das schon gewusst | Er hatte das schon gewisst | Er war das schon gewusst | Er hatte das schon gewissen # Plusquamperfekt
היא כבר שילמה = Sie hatte schon bezahlt | Sie hatte schon gebezahlt | Sie war schon bezahlt | Sie hatte schon bezahlen # Plusquamperfekt
הם כבר הזמינו את האוכל = Sie hatten das Essen schon bestellt | Sie hatten das Essen schon gebestellt | Sie waren das Essen schon bestellt | Sie hatten das Essen schon bestellen # Plusquamperfekt
אתה כבר עברת את המבחן? = Hattest du die Prüfung schon bestanden? | Hattest du die Prüfung schon gebestanden? | Warst du die Prüfung schon bestanden? | Hattest du die Prüfung schon bestehen? # Plusquamperfekt
// --- trennbare Verben ---
כבר התקשרתי אליו = Ich hatte ihn schon angerufen | Ich hatte ihn schon geanrufen | Ich hatte ihm schon angerufen | Ich war ihn schon angerufen # Plusquamperfekt
היא כבר עשתה קניות = Sie hatte schon eingekauft | Sie hatte schon geeinkauft | Sie war schon eingekauft | Sie hatte schon einkaufen # Plusquamperfekt
כבר סידרנו את החדר = Wir hatten das Zimmer schon aufgeräumt | Wir hatten das Zimmer schon geaufräumt | Wir waren das Zimmer schon aufgeräumt | Wir hatten das Zimmer schon aufräumen # Plusquamperfekt
אתם כבר הבאתם את הספרים? = Hattet ihr die Bücher schon mitgebracht? | Hattet ihr die Bücher schon gemitbracht? | Wart ihr die Bücher schon mitgebracht? | Hattet ihr die Bücher schon mitgebringt? # Plusquamperfekt
הם כבר סגרו את החנות = Sie hatten das Geschäft schon zugemacht | Sie hatten das Geschäft schon gezumacht | Sie waren das Geschäft schon zugemacht | Sie hatten das Geschäft schon zumachen # Plusquamperfekt
הוא כבר הזמין את כולם = Er hatte schon alle eingeladen | Er hatte schon alle geeinladen | Er war schon alle eingeladen | Er hatte schon alle einladen # Plusquamperfekt
// --- war + Partizip: alle Personen ---
כבר הגעתי = ich war schon angekommen | ich hatte schon angekommen | ich warst schon angekommen | ich war schon geankommen # Plusquamperfekt
אתה כבר הגעת = du warst schon angekommen | du war schon angekommen | du hattest schon angekommen | du wart schon angekommen # Plusquamperfekt
הוא כבר בא = er war schon gekommen | er hatte schon gekommen | er warst schon gekommen | er war schon gekommt # Plusquamperfekt
היא כבר נסעה הביתה = sie war schon nach Hause gefahren | sie hatte schon nach Hause gefahren | sie war schon nach Hause gefahrt | sie war schon nach Hause fahren # Plusquamperfekt
כבר יצאנו לדרך = wir waren schon losgegangen | wir hatten schon losgegangen | wir wart schon losgegangen | wir waren schon gelosgangen # Plusquamperfekt
אתם כבר קמתם = ihr wart schon aufgestanden | ihr waren schon aufgestanden | ihr hattet schon aufgestanden | ihr wart schon aufgesteht # Plusquamperfekt
הם כבר נרדמו = sie waren schon eingeschlafen | sie hatten schon eingeschlafen | sie wart schon eingeschlafen | sie waren schon eingeschlaft # Plusquamperfekt
אתה (בנימוס) כבר היית שם (לפני כן) = Sie waren schon dort gewesen | Sie hatten schon dort gewesen | Sie wart schon dort gewesen | Sie waren schon dort geseint # Plusquamperfekt
כבר נשארתי שם שבוע = Ich war schon eine Woche dort geblieben | Ich hatte schon eine Woche dort geblieben | Ich war schon eine Woche dort gebleibt | Ich war schon einen Woche dort geblieben # Plusquamperfekt
היא כבר נעשתה מורה = Sie war schon Lehrerin geworden | Sie hatte schon Lehrerin geworden | Sie war schon Lehrerin gewordet | Sie war schon Lehrerin werden # Plusquamperfekt
מה קרה לו (לפני כן)? = Was war ihm passiert? | Was hatte ihm passiert? | Was war ihn passiert? | Was war ihm gepassiert? # Plusquamperfekt
הם כבר עברו לברלין = Sie waren schon nach Berlin gezogen | Sie hatten schon nach Berlin gezogen | Sie waren schon nach Berlin geziehen | Sie waren schon nach Berlin ziehen # Plusquamperfekt
כבר טסנו ללונדון = Wir waren schon nach London geflogen | Wir hatten schon nach London geflogen | Wir waren schon nach London gefliegt | Wir waren schon nach London fliegen # Plusquamperfekt
הוא כבר רץ הביתה = Er war schon nach Hause gelaufen | Er hatte schon nach Hause gelaufen | Er war schon nach Hause gelauft | Er war schon nach Hause laufen # Plusquamperfekt
הילד כבר גדל = Das Kind war schon gewachsen | Das Kind hatte schon gewachsen | Das Kind war schon gewachst | Das Kind war schon wachsen # Plusquamperfekt
כבר הייתי חולה (לפני כן) = Ich war schon krank gewesen | Ich hatte schon krank gewesen | Ich war schon krank geseint | Ich warst schon krank gewesen # Plusquamperfekt
// --- haben oder sein? ---
הוא כבר עבד = Er hatte schon gearbeitet | Er war schon gearbeitet | Er hatte schon arbeitet | Er hatte schon gearbeit # Plusquamperfekt
כבר שכחתי את זה = Ich hatte das schon vergessen | Ich war das schon vergessen | Ich hatte das schon vergesst | Ich hatte das schon gevergessen # Plusquamperfekt
כבר היה לנו כלב (לפני כן) = Wir hatten schon einen Hund gehabt | Wir waren schon einen Hund gehabt | Wir hatten schon einen Hund gehaben | Wir hatten schon ein Hund gehabt # Plusquamperfekt
// --- reflexive Verben ---
כבר התלבשתי = Ich hatte mich schon angezogen | Ich hatte mir schon angezogen | Ich war mich schon angezogen | Ich hatte mich schon angezieht # Plusquamperfekt
אתה כבר התגלחת? = Hattest du dich schon rasiert? | Hattest du dir schon rasiert? | Warst du dich schon rasiert? | Hattest du dich schon gerasiert? # Plusquamperfekt
הוא כבר נח = Er hatte sich schon ausgeruht | Er hatte ihm schon ausgeruht | Er war sich schon ausgeruht | Er hatte sich schon geausruht # Plusquamperfekt
כבר נרשמנו = Wir hatten uns schon angemeldet | Wir hatten sich schon angemeldet | Wir waren uns schon angemeldet | Wir hatten uns schon geanmeldet # Plusquamperfekt
אתם כבר הכרתם זה את זה? = Hattet ihr euch schon kennengelernt? | Hattet ihr sich schon kennengelernt? | Wart ihr euch schon kennengelernt? | Hattet ihr euch schon gekennenlernt? # Plusquamperfekt
הם כבר התנצלו = Sie hatten sich schon entschuldigt | Sie hatten ihnen schon entschuldigt | Sie waren sich schon entschuldigt | Sie hatten sich schon geentschuldigt # Plusquamperfekt
הוא כבר נפגש איתה = Er hatte sich schon mit ihr getroffen | Er war sich schon mit ihr getroffen | Er hatte sich schon mit sie getroffen | Er hatte sich schon mit ihr getrefft # Plusquamperfekt
// --- Fragen und Verneinung ---
למה הוא לא בא (לפני כן)? = Warum war er nicht gekommen? | Warum hatte er nicht gekommen? | Warum er war nicht gekommen? | Warum war er nicht gekommt? # Plusquamperfekt
הוא לא אמר כלום (לפני כן) = Er hatte nichts gesagt | Er war nichts gesagt | Er hatte nichts sagen | Er hatte nichts gesagen # Plusquamperfekt
אף פעם לא ראינו אותו (עד אז) = Wir hatten ihn nie gesehen | Wir hatten ihm nie gesehen | Wir waren ihn nie gesehen | Wir hatten ihn nie gesieht # Plusquamperfekt
אתם כבר הייתם שם (לפני כן)? = Wart ihr schon dort gewesen? | Waren ihr schon dort gewesen? | Hattet ihr schon dort gewesen? | Wart ihr schon dort sein? # Plusquamperfekt
אתה (בנימוס) כבר מילאת את הטופס? = Hatten Sie das Formular schon ausgefüllt? | Hatten Sie das Formular schon geausfüllt? | Waren Sie das Formular schon ausgefüllt? | Hattet Sie das Formular schon ausgefüllt? # Plusquamperfekt
היא עוד לא הגיעה (אז) = Sie war noch nicht angekommen | Sie hatte noch nicht angekommen | Sie war noch nicht geankommen | Sie war noch nicht ankommen # Plusquamperfekt
לאן הם נסעו (לפני כן)? = Wohin waren sie gefahren? | Wohin hatten sie gefahren? | Wohin sie waren gefahren? | Wohin waren sie gefahrt? # Plusquamperfekt
מי פתח את החלון (לפני כן)? = Wer hatte das Fenster geöffnet? | Wer war das Fenster geöffnet? | Wer hatte das Fenster öffnen? | Wer hatten das Fenster geöffnet? # Plusquamperfekt
// --- nachdem: alle Personen ---
אחרי שהלכת = nachdem du gegangen warst | nachdem du gegangen hattest | nachdem du warst gegangen | nachdem du gegangen wart
אחרי שאכלנו = nachdem wir gegessen hatten | nachdem wir gegessen waren | nachdem wir hatten gegessen | nachdem wir gegessen hattet
אחרי שהגעתם = nachdem ihr angekommen wart | nachdem ihr angekommen hattet | nachdem ihr wart angekommen | nachdem ihr angekommen waren
אחרי שהם נפרדו = nachdem sie sich verabschiedet hatten | nachdem sie sich verabschiedet waren | nachdem sie hatten sich verabschiedet | nachdem sie ihnen verabschiedet hatten
אחרי שהוא סיים את העבודה = nachdem er die Arbeit beendet hatte | nachdem er die Arbeit beendet war | nachdem er die Arbeit hatte beendet | nachdem er die Arbeit gebeendet hatte
אחרי שהיא נרדמה = nachdem sie eingeschlafen war | nachdem sie eingeschlafen hatte | nachdem sie war eingeschlafen | nachdem sie geeinschlafen war
אחרי שהתעוררתי, קמתי = Nachdem ich aufgewacht war, stand ich auf | Nachdem ich aufgewacht hatte, stand ich auf | Nachdem ich aufgewacht war, ich stand auf | Nachdem ich war aufgewacht, stand ich auf
אחרי שהם הלכו, ניקינו = Nachdem sie gegangen waren, putzten wir | Nachdem sie gegangen hatten, putzten wir | Nachdem sie gegangen waren, wir putzten | Nachdem sie waren gegangen, putzten wir
אחרי שהוא שילם, הוא יצא = Nachdem er bezahlt hatte, ging er | Nachdem er bezahlt war, ging er | Nachdem er bezahlt hatte, er ging | Nachdem er gebezahlt hatte, ging er
// --- nachdem + Perfekt, dann Präsens ---
אחרי שאני אוכל ארוחת בוקר, אני הולך לעבודה = Nachdem ich gefrühstückt habe, gehe ich zur Arbeit | Nachdem ich gefrühstückt habe, ich gehe zur Arbeit | Nachdem ich gefrühstückt bin, gehe ich zur Arbeit | Nachdem ich frühstücke, gehe ich zur Arbeit || אחרי שאני אוכלת ארוחת בוקר, אני הולכת לעבודה =
אחרי שהוא מגיע הביתה, הוא מתקלח = Nachdem er nach Hause gekommen ist, duscht er | Nachdem er nach Hause gekommen hat, duscht er | Nachdem er nach Hause gekommen ist, er duscht | Nachdem er nach Hause kommt, duscht er
אחרי שנאכל, נצא לטייל = Nachdem wir gegessen haben, gehen wir spazieren | Nachdem wir gegessen sind, gehen wir spazieren | Nachdem wir gegessen haben, wir gehen spazieren | Nachdem wir essen, gehen wir spazieren
// --- bevor, als ---
לפני שהם הגיעו, כבר בישלנו = Bevor sie kamen, hatten wir schon gekocht | Bevor sie kamen, wir hatten schon gekocht | Bevor sie kamen, waren wir schon gekocht | Bevor kamen sie, hatten wir schon gekocht
כשהגעת, היא כבר הלכה = Als du kamst, war sie schon gegangen | Als du kamst, hatte sie schon gegangen | Wenn du kamst, war sie schon gegangen | Als du kamst, sie war schon gegangen
כשהתקשרנו, הם כבר יצאו לדרך = Als wir anriefen, waren sie schon losgefahren | Als wir anriefen, hatten sie schon losgefahren | Wenn wir anriefen, waren sie schon losgefahren | Als wir riefen an, waren sie schon losgefahren
כשהם הגיעו, השיעור כבר התחיל = Als sie kamen, hatte der Unterricht schon angefangen | Als sie kamen, war der Unterricht schon angefangen | Wenn sie kamen, hatte der Unterricht schon angefangen | Als sie kamen, hatte der Unterricht schon geanfangen

=== de-konjunktiv-past | הייתי עושה (בעבר): hätte gemacht, wäre gegangen | Konjunktiv II der Vergangenheit: hätte gemacht, wäre gegangen
--- A
// --- hätte + Partizip ---
הייתי עושה את זה (אבל לא עשיתי) = ich hätte das gemacht | ich hatte das gemacht | ich würde das gemacht | ich wäre das gemacht # Konjunktiv II, עבר
היית קונה את זה? (אבל לא קנית) = Hättest du das gekauft? | Hattest du das gekauft? | Würdest du das gekauft? | Wärst du das gekauft? # Konjunktiv II, עבר
הוא היה עוזר לנו (אבל הוא לא עזר) = Er hätte uns geholfen | Er hatte uns geholfen | Er wäre uns geholfen | Er hätte uns geholft # Konjunktiv II, עבר
היינו אוכלים איתכם (אבל לא אכלנו) = Wir hätten mit euch gegessen | Wir hatten mit euch gegessen | Wir wären mit euch gegessen | Wir hätten mit euch geesst # Konjunktiv II, עבר || היינו אוכלות איתכם (אבל לא אכלנו) =
הם היו מתקשרים (אבל הם לא התקשרו) = Sie hätten angerufen | Sie hatten angerufen | Sie wären angerufen | Sie hätten geanrufen # Konjunktiv II, עבר
אתם הייתם רואים את זה (אבל לא ראיתם) = Ihr hättet das gesehen | Ihr hattet das gesehen | Ihr hätten das gesehen | Ihr wärt das gesehen # Konjunktiv II, עבר
// --- wäre + Partizip ---
הייתי בא (אבל לא באתי) = ich wäre gekommen | ich hätte gekommen | ich war gekommen | ich wäre gekommt # Konjunktiv II, עבר || הייתי באה (אבל לא באתי) =
היית הולך? (אבל לא הלכת) = Wärst du gegangen? | Hättest du gegangen? | Warst du gegangen? | Wärst du gegeht? # Konjunktiv II, עבר
היא הייתה נשארת (אבל היא לא נשארה) = Sie wäre geblieben | Sie hätte geblieben | Sie war geblieben | Sie wäre gebleibt # Konjunktiv II, עבר
היינו נוסעים (אבל לא נסענו) = Wir wären gefahren | Wir hätten gefahren | Wir waren gefahren | Wir wären gefahrt # Konjunktiv II, עבר || היינו נוסעות (אבל לא נסענו) =
זה היה קורה (אבל זה לא קרה) = Das wäre passiert | Das hätte passiert | Das war passiert | Das wäre gepassiert # Konjunktiv II, עבר
זה היה נחמד (אבל זה לא קרה) = Das wäre schön gewesen | Das hätte schön gewesen | Das war schön gewesen | Das würde schön gewesen # Konjunktiv II, עבר
הוא היה שמח (אבל הוא לא ידע) = Er wäre froh gewesen | Er hätte froh gewesen | Er war froh gewesen | Er würde froh gewesen # Konjunktiv II, עבר
כמעט נפלתי = Ich wäre fast gefallen | Ich hätte fast gefallen | Ich war fast gefallen | Ich wäre fast gefallt # Konjunktiv II, עבר
כמעט שכחתי את זה = Ich hätte es fast vergessen | Ich wäre es fast vergessen | Ich hätte es fast vergesst | Ich hätte fast es vergessen # Konjunktiv II, עבר
// --- Wenn …, hätte / wäre … ---
אילו ידעתי את זה, הייתי בא = Wenn ich das gewusst hätte, wäre ich gekommen | Wenn ich das gewusst hätte, hätte ich gekommen | Wenn ich das gewusst hätte, ich wäre gekommen | Wenn ich das hätte gewusst, wäre ich gekommen || אילו ידעתי את זה, הייתי באה =
אילו היה לי זמן אתמול, הייתי עוזר לך = Wenn ich gestern Zeit gehabt hätte, hätte ich dir geholfen | Wenn ich gestern Zeit gehabt hätte, ich hätte dir geholfen | Wenn ich gestern Zeit gehabt hätte, hätte ich dich geholfen | Wenn ich gestern Zeit gehabt wäre, hätte ich dir geholfen || אילו היה לי זמן אתמול, הייתי עוזרת לך =
אילו הוא היה בא אתמול, היינו שמחים = Wenn er gestern gekommen wäre, wären wir froh gewesen | Wenn er gestern gekommen hätte, wären wir froh gewesen | Wenn er gestern gekommen wäre, wir wären froh gewesen | Wenn er gestern gekommen wäre, hätten wir froh gewesen || אילו הוא היה בא אתמול, היינו שמחות =
אילו לא ירד גשם, היינו הולכים לים = Wenn es nicht geregnet hätte, wären wir ans Meer gegangen | Wenn es nicht geregnet wäre, wären wir ans Meer gegangen | Wenn es nicht geregnet hätte, hätten wir ans Meer gegangen | Wenn es nicht geregnet hätte, wir wären ans Meer gegangen || אילו לא ירד גשם, היינו הולכות לים =
אילו יצאת מוקדם יותר, לא היית מאחר = Wenn du früher losgegangen wärst, wärst du nicht zu spät gekommen | Wenn du früher losgegangen hättest, wärst du nicht zu spät gekommen | Wenn du früher losgegangen wärst, hättest du nicht zu spät gekommen | Wenn du früher losgegangen wärst, du wärst nicht zu spät gekommen
אילו היא למדה יותר, היא הייתה עוברת את המבחן = Wenn sie mehr gelernt hätte, hätte sie die Prüfung bestanden | Wenn sie mehr gelernt wäre, hätte sie die Prüfung bestanden | Wenn sie mehr gelernt hätte, wäre sie die Prüfung bestanden | Wenn sie mehr gelernt hätte, sie hätte die Prüfung bestanden
מה היית עושה אילו הוא לא היה בא? = Was hättest du gemacht, wenn er nicht gekommen wäre? | Was hättest du gemacht, wenn er nicht gekommen hätte? | Was wärst du gemacht, wenn er nicht gekommen wäre? | Was hättest du gemacht, wenn er wäre nicht gekommen?
אילו הם הזמינו אותנו, היינו באים = Wenn sie uns eingeladen hätten, wären wir gekommen | Wenn sie uns eingeladen wären, wären wir gekommen | Wenn sie uns eingeladen hätten, hätten wir gekommen | Wenn sie uns hätten eingeladen, wären wir gekommen || אילו הם הזמינו אותנו, היינו באות =
לו רק ידעתי את זה! = Hätte ich das nur gewusst! | Hatte ich das nur gewusst! | Hätte ich das nur gewisst! | Wäre ich das nur gewusst!
// --- hätte … können / sollen / müssen ---
הייתי יכול לבוא (אבל לא באתי) = Ich hätte kommen können | Ich hätte kommen gekonnt | Ich wäre kommen können | Ich hätte können kommen || הייתי יכולה לבוא (אבל לא באתי) =
היית צריך להתקשר אליי (אבל לא התקשרת) = Du hättest mich anrufen sollen | Du hättest mich anrufen gesollt | Du hättest mir anrufen sollen | Du wärst mich anrufen sollen
הוא היה יכול לעזור לנו (אבל הוא לא עזר) = Er hätte uns helfen können | Er hätte uns helfen gekonnt | Er hätte uns können helfen | Er hätte uns geholfen können
לא היינו צריכים לקנות את זה = Wir hätten das nicht kaufen sollen | Wir hätten das nicht kaufen gesollt | Wir hätten das nicht gekauft sollen | Wir wären das nicht kaufen sollen || לא היינו צריכות לקנות את זה =
היא הייתה צריכה ללכת לרופא (אבל היא לא הלכה) = Sie hätte zum Arzt gehen sollen | Sie wäre zum Arzt gehen sollen | Sie hätte zum Arzt gehen gesollt | Sie hätte zum Arzt gegangen sollen
הייתם יכולים להגיד לי! = Ihr hättet es mir sagen können! | Ihr hättet es mir sagen gekonnt! | Ihr hättet es mich sagen können! | Ihr hätten es mir sagen können!
לא הייתי צריך לאכול כל כך הרבה = Ich hätte nicht so viel essen sollen | Ich hätte nicht so viel essen gesollt | Ich hätte nicht so viel gegessen sollen | Ich wäre nicht so viel essen sollen || לא הייתי צריכה לאכול כל כך הרבה =
הייתי צריך לדעת את זה = Das hätte ich wissen müssen | Das hätte ich wissen gemusst | Das hätte ich gewusst müssen | Das wäre ich wissen müssen || הייתי צריכה לדעת את זה =
זה היה יכול להיות גרוע יותר = Es hätte schlimmer sein können | Es hätte schlimmer sein gekonnt | Es wäre schlimmer sein können | Es hätte schlimmer gewesen können
// --- Ich wünschte, ich hätte … ---
הלוואי שלמדתי יותר = Ich wünschte, ich hätte mehr gelernt | Ich wünschte, ich hatte mehr gelernt | Ich wünschte, ich wäre mehr gelernt | Ich wünschte, ich hätte mehr lernen
הלוואי שלא אמרתי את זה = Ich wünschte, ich hätte das nicht gesagt | Ich wünschte, ich hatte das nicht gesagt | Ich wünschte, ich wäre das nicht gesagt | Ich wünschte, ich hätte das nicht sagen
הלוואי שבאת איתנו = Ich wünschte, du wärst mitgekommen | Ich wünschte, du hättest mitgekommen | Ich wünschte, du warst mitgekommen | Ich wünschte, du wärst gemitkommen
הלוואי שהוא היה מתקשר = Ich wünschte, er hätte angerufen | Ich wünschte, er hatte angerufen | Ich wünschte, er wäre angerufen | Ich wünschte, er hätte geanrufen
הלוואי שנשארנו בבית = Ich wünschte, wir wären zu Hause geblieben | Ich wünschte, wir hätten zu Hause geblieben | Ich wünschte, wir waren zu Hause geblieben | Ich wünschte, wir wären zu Hause gebleibt
הלוואי שידעתי את זה קודם = Ich wünschte, ich hätte das früher gewusst | Ich wünschte, ich hatte das früher gewusst | Ich wünschte, ich wäre das früher gewusst | Ich wünschte, ich hätte das früher gewisst
// --- als ob, als + Verb ---
הוא מתנהג כאילו הוא חולה = Er tut so, als ob er krank wäre | Er tut so, als ob er krank war | Er tut so, als ob er wäre krank | Er tut so, wie ob er krank wäre
היא מדברת כאילו היא יודעת הכול = Sie redet, als ob sie alles wüsste | Sie redet, als ob sie alles wusste | Sie redet, als ob sie wüsste alles | Sie redet, wie ob sie alles wüsste
הוא נראה כאילו הוא לא ישן = Er sieht aus, als ob er nicht geschlafen hätte | Er sieht aus, als ob er nicht geschlafen wäre | Er sieht aus, als ob er nicht hätte geschlafen | Er sieht aus, als ob er nicht geschlafen hatte
את מתנהגת כאילו שום דבר לא קרה = Du tust so, als ob nichts passiert wäre | Du tust so, als ob nichts passiert hätte | Du tust so, als ob nichts wäre passiert | Du tust so, als ob nichts passiert war
הוא מסתכל עליי כאילו הוא לא מכיר אותי = Er sieht mich an, als würde er mich nicht kennen | Er sieht mich an, als er würde mich nicht kennen | Er sieht mich an, als ob würde er mich nicht kennen | Er sieht mich an, als würde er mir nicht kennen
זה נראה כאילו ירד גשם = Es sieht aus, als hätte es geregnet | Es sieht aus, als es hätte geregnet | Es sieht aus, als wäre es geregnet | Es sieht aus, als hätte es geregnen
הוא מדבר גרמנית כאילו הוא גרמני = Er spricht Deutsch, als wäre er Deutscher | Er spricht Deutsch, als er wäre Deutscher | Er spricht Deutsch, als ob wäre er Deutscher | Er spricht Deutsch, als wäre er Deutschen
// --- more practice ---
בלי העזרה שלך לא הייתי מצליח = Ohne deine Hilfe hätte ich es nicht geschafft | Ohne deine Hilfe ich hätte es nicht geschafft | Ohne deine Hilfe hätte ich es nicht geschaffen | Ohne deine Hilfe wäre ich es nicht geschafft || בלי העזרה שלך לא הייתי מצליחה =
אף אחד לא היה מאמין לזה = Niemand hätte das geglaubt | Niemand wäre das geglaubt | Niemand hätte das glauben | Niemand hätten das geglaubt
הייתי שמח לבוא, אבל הייתי חולה = Ich wäre gern gekommen, aber ich war krank | Ich hätte gern gekommen, aber ich war krank | Ich wäre gern gekommen, aber war ich krank | Ich wäre gern gekommen, aber ich wäre krank || הייתי שמחה לבוא, אבל הייתי חולה =
במקומך הייתי מתקשר אליה כבר אתמול = An deiner Stelle hätte ich sie schon gestern angerufen | An deiner Stelle ich hätte sie schon gestern angerufen | An deiner Stelle hätte ich ihr schon gestern angerufen | An deiner Stelle wäre ich sie schon gestern angerufen || במקומך הייתי מתקשרת אליה כבר אתמול =
--- B
אילו קמת מוקדם יותר, לא היית מפספס את הרכבת = Wenn du früher aufgestanden wärst, hättest du den Zug nicht verpasst | Wenn du früher aufgestanden hättest, hättest du den Zug nicht verpasst | Wenn du früher aufgestanden wärst, du hättest den Zug nicht verpasst | Wenn du früher aufgestanden wärst, hättest du dem Zug nicht verpasst
אילו הוא היה זהיר יותר, הוא לא היה נפצע = Wenn er vorsichtiger gewesen wäre, hätte er sich nicht verletzt | Wenn er vorsichtiger gewesen hätte, hätte er sich nicht verletzt | Wenn er vorsichtiger gewesen wäre, wäre er sich nicht verletzt | Wenn er vorsichtiger gewesen wäre, hätte er sich nicht geverletzt
הלוואי שקניתי את המכונית הזולה יותר = Ich wünschte, ich hätte das billigere Auto gekauft | Ich wünschte, ich hätte den billigeren Auto gekauft | Ich wünschte, ich hatte das billigere Auto gekauft | Ich wünschte, ich hätte das billigeres Auto gekauft
זה היה צריך להיעשות אתמול = Das hätte gestern gemacht werden müssen | Das hätte gestern gemacht worden müssen | Das hätte gestern machen werden müssen | Das wäre gestern gemacht werden müssen # Passiv
הוא דיבר כאילו הוא כבר היה בגרמניה הרבה פעמים = Er sprach, als ob er schon oft in Deutschland gewesen wäre | Er sprach, als ob er schon oft in Deutschland gewesen hätte | Er sprach, als ob er schon oft in Deutschland wäre gewesen | Er sprach, als ob er schon oft in Deutschland gewesen war
האיש שהיה יכול לעזור לנו כבר הלך = Der Mann, der uns hätte helfen können, war schon gegangen | Der Mann, der uns helfen können hätte, war schon gegangen | Der Mann, den uns hätte helfen können, war schon gegangen | Der Mann, der uns hätte helfen gekonnt, war schon gegangen
אילו היה לנו יותר כסף בשנה שעברה, היינו קונים דירה גדולה יותר = Wenn wir letztes Jahr mehr Geld gehabt hätten, hätten wir eine größere Wohnung gekauft | Wenn wir letztes Jahr mehr Geld gehabt hätten, hätten wir eine größer Wohnung gekauft | Wenn wir letztes Jahr mehr Geld gehabt hätten, wären wir eine größere Wohnung gekauft | Wenn wir letztes Jahr mehr Geld hätten gehabt, hätten wir eine größere Wohnung gekauft || אילו היה לנו יותר כסף בשנה שעברה, היינו קונות דירה גדולה יותר =
היית צריך להגיד לי שאתה בא (אבל לא אמרת) = Du hättest mir sagen sollen, dass du kommst | Du hättest mich sagen sollen, dass du kommst | Du hättest mir sagen sollen, dass kommst du | Du hättest mir sagen gesollt, dass du kommst
במקומו הייתי מתנצל (אבל זה כבר מאוחר) = An seiner Stelle hätte ich mich entschuldigt | An seiner Stelle hätte ich mir entschuldigt | An seiner Stelle wäre ich mich entschuldigt | An seiner Stelle ich hätte mich entschuldigt || במקומו הייתי מתנצלת (אבל זה כבר מאוחר) =
לא היית צריך לקנות לי מתנה = Du hättest mir kein Geschenk kaufen müssen | Du hättest mich kein Geschenk kaufen müssen | Du hättest mir kein Geschenk kaufen gemusst | Du hättest mir kein Geschenk gekauft müssen
אילו נסענו ברכבת, היינו מגיעים מהר יותר = Wenn wir mit dem Zug gefahren wären, wären wir schneller angekommen | Wenn wir mit dem Zug gefahren hätten, wären wir schneller angekommen | Wenn wir mit dem Zug gefahren wären, hätten wir schneller angekommen | Wenn wir mit dem Zug gefahren wären, wären wir schnell angekommen || אילו נסענו ברכבת, היינו מגיעות מהר יותר =
היא הסתכלה עליי כאילו היא לא הבינה כלום = Sie sah mich an, als ob sie nichts verstanden hätte | Sie sah mich an, als ob sie nichts verstanden wäre | Sie sah mich an, als ob sie nichts hätte verstanden | Sie sah mich an, als ob sie nichts verstanden hatte
אילו ידעתי שאתה חולה, הייתי מבקר אותך = Wenn ich gewusst hätte, dass du krank bist, hätte ich dich besucht | Wenn ich gewusst hätte, dass du krank bist, hätte ich dir besucht | Wenn ich gewusst hätte, dass du krank bist, wäre ich dich besucht | Wenn ich gewusst hätte, dass du bist krank, hätte ich dich besucht || אילו ידעתי שאתה חולה, הייתי מבקרת אותך =
היינו יכולים לנסוע לים, אבל נשארנו בבית = Wir hätten ans Meer fahren können, aber wir sind zu Hause geblieben | Wir hätten ans Meer fahren gekonnt, aber wir sind zu Hause geblieben | Wir hätten am Meer fahren können, aber wir sind zu Hause geblieben | Wir hätten ans Meer fahren können, aber wir haben zu Hause geblieben || היינו יכולות לנסוע לים, אבל נשארנו בבית =
בלי המפה היינו הולכים לאיבוד = Ohne die Karte hätten wir uns verlaufen | Ohne die Karte hätten wir sich verlaufen | Ohne die Karte wären wir uns verlaufen | Ohne die Karte wir hätten uns verlaufen || בלי המפה היינו הולכות לאיבוד =
הוא היה צריך לקום מוקדם יותר (אבל הוא לא קם) = Er hätte früher aufstehen sollen | Er hätte früher aufzustehen sollen | Er wäre früher aufstehen sollen | Er hätte früher aufgestanden sollen
אילו לא היה כל כך קר אתמול, היינו יושבים בחוץ = Wenn es gestern nicht so kalt gewesen wäre, hätten wir draußen gesessen | Wenn es gestern nicht so kalt gewesen hätte, hätten wir draußen gesessen | Wenn es gestern nicht so kalt gewesen wäre, hätten wir draußen gesitzt | Wenn es gestern nicht so kalt gewesen wäre, wir hätten draußen gesessen || אילו לא היה כל כך קר אתמול, היינו יושבות בחוץ =
הוא מתנהג כאילו הוא הבוס = Er benimmt sich, als ob er der Chef wäre | Er benimmt sich, als ob er der Chef war | Er benimmt sich, als ob er wäre der Chef | Er benimmt sich, wie ob er der Chef wäre
חבל שלא באת, היית נהנה = Schade, dass du nicht gekommen bist, es hätte dir gefallen | Schade, dass du nicht gekommen bist, es hätte dich gefallen | Schade, dass du nicht gekommen bist, es wäre dir gefallen | Schade, dass du nicht gekommen bist, es hätte dir gefällt
אילו לא שכחתי את הטלפון, הייתי מתקשר = Wenn ich mein Handy nicht vergessen hätte, hätte ich angerufen | Wenn ich mein Handy nicht vergessen wäre, hätte ich angerufen | Wenn ich mein Handy nicht vergessen hätte, wäre ich angerufen | Wenn ich mein Handy nicht vergessen hätte, ich hätte angerufen || אילו לא שכחתי את הטלפון, הייתי מתקשרת =
הלוואי שהכרנו מוקדם יותר = Ich wünschte, wir hätten uns früher kennengelernt | Ich wünschte, wir hätten sich früher kennengelernt | Ich wünschte, wir wären uns früher kennengelernt | Ich wünschte, wir hatten uns früher kennengelernt
המסיבה הייתה יכולה להיות טובה יותר = Die Party hätte besser sein können | Die Party hätte besser sein gekonnt | Die Party wäre besser sein können | Die Party hätte guter sein können
מי היה מאמין שהוא יבוא! = Wer hätte gedacht, dass er kommt! | Wer wäre gedacht, dass er kommt! | Wer hätte gedenkt, dass er kommt! | Wer hätte gedacht, dass kommt er!
אילו קראת את המכתב, היית מבין = Wenn du den Brief gelesen hättest, hättest du es verstanden | Wenn du den Brief gelesen hättest, wärst du es verstanden | Wenn du den Brief gelesen wärst, hättest du es verstanden | Wenn du den Brief hättest gelesen, hättest du es verstanden
אילו הוא שילם בזמן, הוא לא היה צריך לשלם קנס = Wenn er pünktlich bezahlt hätte, hätte er keine Strafe zahlen müssen | Wenn er pünktlich bezahlt hätte, hätte er keine Strafe zahlen gemusst | Wenn er pünktlich bezahlt hätte, hätte er keine Strafe gezahlt müssen | Wenn er pünktlich bezahlt wäre, hätte er keine Strafe zahlen müssen
היא דיברה איתי כאילו היינו חברים ותיקים = Sie sprach mit mir, als wären wir alte Freunde | Sie sprach mit mir, als wir wären alte Freunde | Sie sprach mit mir, als wären wir alten Freunde | Sie sprach mit mir, als waren wir alte Freunde || היא דיברה איתי כאילו היינו חברות ותיקות = Sie sprach mit mir, als wären wir alte Freundinnen | Sie sprach mit mir, als wir wären alte Freundinnen | Sie sprach mit mir, als wären wir alten Freundinnen | Sie sprach mit mir, als waren wir alte Freundinnen
יכולת לפחות להתקשר! = Du hättest wenigstens anrufen können! | Du hättest wenigstens anrufen gekonnt! | Du hättest wenigstens anzurufen können! | Du wärst wenigstens anrufen können!
אילו באתם בזמן, הייתם רואים את ההתחלה = Wenn ihr pünktlich gekommen wärt, hättet ihr den Anfang gesehen | Wenn ihr pünktlich gekommen hättet, hättet ihr den Anfang gesehen | Wenn ihr pünktlich gekommen wärt, wärt ihr den Anfang gesehen | Wenn ihr pünktlich gekommen wärt, hätten ihr den Anfang gesehen
הוא נראה כאילו הוא ראה רוח רפאים = Er sah aus, als hätte er ein Gespenst gesehen | Er sah aus, als er hätte ein Gespenst gesehen | Er sah aus, als wäre er ein Gespenst gesehen | Er sah aus, als hätte er einen Gespenst gesehen
אילו הגענו מוקדם יותר, היינו מוצאים מקום חנייה = Wenn wir früher angekommen wären, hätten wir einen Parkplatz gefunden | Wenn wir früher angekommen wären, wären wir einen Parkplatz gefunden | Wenn wir früher angekommen hätten, hätten wir einen Parkplatz gefunden | Wenn wir früher angekommen wären, hätten wir ein Parkplatz gefunden || אילו הגענו מוקדם יותר, היינו מוצאות מקום חנייה =
הייתי צריך להקשיב לאמא שלי = Ich hätte auf meine Mutter hören sollen | Ich hätte auf meiner Mutter hören sollen | Ich hätte auf meine Mutter hören gesollt | Ich wäre auf meine Mutter hören sollen || הייתי צריכה להקשיב לאמא שלי =
אילו לא היה פקק, היינו מגיעים בזמן = Wenn es keinen Stau gegeben hätte, wären wir pünktlich angekommen | Wenn es keinen Stau gegeben wäre, wären wir pünktlich angekommen | Wenn es keinen Stau gegeben hätte, hätten wir pünktlich angekommen | Wenn es kein Stau gegeben hätte, wären wir pünktlich angekommen || אילו לא היה פקק, היינו מגיעות בזמן =
זה לא היה קורה אילו נזהרת = Das wäre nicht passiert, wenn du aufgepasst hättest | Das hätte nicht passiert, wenn du aufgepasst hättest | Das wäre nicht passiert, wenn du aufgepasst wärst | Das wäre nicht passiert, wenn du hättest aufgepasst
מה היית אומר אילו ראית את זה? = Was hättest du gesagt, wenn du das gesehen hättest? | Was wärst du gesagt, wenn du das gesehen hättest? | Was hättest du gesagt, wenn du das gesehen wärst? | Was hättest du gesagt, wenn du hättest das gesehen?
הלוואי שלא שתיתי כל כך הרבה קפה = Ich wünschte, ich hätte nicht so viel Kaffee getrunken | Ich wünschte, ich hätte nicht so viel Kaffee getrinkt | Ich wünschte, ich wäre nicht so viel Kaffee getrunken | Ich wünschte, ich hatte nicht so viel Kaffee getrunken
הם היו צריכים להזמין שולחן מראש (אבל לא הזמינו) = Sie hätten vorher einen Tisch reservieren sollen | Sie hätten vorher einen Tisch reservieren gesollt | Sie hätten vorher einen Tisch reserviert sollen | Sie wären vorher einen Tisch reservieren sollen
--- C
// --- hätte + Partizip: alle Personen ---
הייתי קונה את זה (אבל לא קניתי) = ich hätte das gekauft | ich hättest das gekauft | ich hatte das gekauft | ich wäre das gekauft # Konjunktiv II, עבר
היית אומר לו (אבל לא אמרת) = du hättest es ihm gesagt | du hätte es ihm gesagt | du hattest es ihm gesagt | du hättet es ihm gesagt # Konjunktiv II, עבר
הוא היה כותב לה (אבל לא כתב) = er hätte ihr geschrieben | er hättest ihr geschrieben | er hatte ihr geschrieben | er hätte ihr geschreibt # Konjunktiv II, עבר
היא הייתה שואלת (אבל לא שאלה) = sie hätte gefragt | sie hättet gefragt | sie hatte gefragt | sie wäre gefragt # Konjunktiv II, עבר
היינו מחכים (אבל לא חיכינו) = wir hätten gewartet | wir hättet gewartet | wir hatten gewartet | wir wären gewartet # Konjunktiv II, עבר || היינו מחכות (אבל לא חיכינו) =
הייתם קוראים את זה (אבל לא קראתם) = ihr hättet das gelesen | ihr hätten das gelesen | ihr hattet das gelesen | ihr hättest das gelesen # Konjunktiv II, עבר
הם היו משלמים (אבל לא שילמו) = sie hätten bezahlt | sie hätte bezahlt | sie hatten bezahlt | sie hättet bezahlt # Konjunktiv II, עבר
היית (בנימוס) מתקשר (אבל לא התקשרת) = Sie hätten angerufen | Sie hättet angerufen | Sie hattest angerufen | Sie hättest angerufen # Konjunktiv II, עבר
הייתי מבשל (אבל לא בישלתי) = ich hätte gekocht | ich hättest gekocht | ich hatte gekocht | ich wäre gekocht # Konjunktiv II, עבר || הייתי מבשלת (אבל לא בישלתי) =
היית עוזר לי? (אבל לא עזרת) = Hättest du mir geholfen? | Hättest du mich geholfen? | Hattest du mir geholfen? | Wärst du mir geholfen? # Konjunktiv II, עבר
הוא היה מזמין אותנו (אבל לא הזמין) = Er hätte uns eingeladen | Er hätte uns geeinladen | Er hatte uns eingeladen | Er wäre uns eingeladen # Konjunktiv II, עבר
היינו מסדרים את החדר (אבל לא סידרנו) = Wir hätten das Zimmer aufgeräumt | Wir hätten das Zimmer geaufräumt | Wir hatten das Zimmer aufgeräumt | Wir wären das Zimmer aufgeräumt # Konjunktiv II, עבר || היינו מסדרות את החדר (אבל לא סידרנו) =
הם היו מבינים (אבל לא הבינו) = Sie hätten es verstanden | Sie hätten es geverstanden | Sie hatten es verstanden | Sie wären es verstanden # Konjunktiv II, עבר
// --- wäre + Partizip: alle Personen ---
הייתי נשאר (אבל לא נשארתי) = ich wäre geblieben | ich wärst geblieben | ich hätte geblieben | ich wäre gebleibt # Konjunktiv II, עבר || הייתי נשארת (אבל לא נשארתי) =
היית בא (אבל לא באת) = du wärst gekommen | du wäre gekommen | du hättest gekommen | du wärt gekommen # Konjunktiv II, עבר
הוא היה נוסע (אבל לא נסע) = er wäre gefahren | er wärst gefahren | er hätte gefahren | er war gefahren # Konjunktiv II, עבר
היא הייתה הולכת (אבל לא הלכה) = sie wäre gegangen | sie wären gegangen | sie hätte gegangen | sie wäre gegeht # Konjunktiv II, עבר
היינו טסים (אבל לא טסנו) = wir wären geflogen | wir wärt geflogen | wir hätten geflogen | wir wären gefliegt # Konjunktiv II, עבר || היינו טסות (אבל לא טסנו) =
הייתם באים איתנו (אבל לא באתם) = ihr wärt mitgekommen | ihr wären mitgekommen | ihr hättet mitgekommen | ihr wärt gemitkommen # Konjunktiv II, עבר
הם היו מגיעים (אבל לא הגיעו) = sie wären angekommen | sie wäre angekommen | sie hätten angekommen | sie wären geankommen # Konjunktiv II, עבר
היית (בנימוס) נשאר (אבל לא נשארת) = Sie wären geblieben | Sie wärt geblieben | Sie hätten geblieben | Sie wärst geblieben # Konjunktiv II, עבר
הייתי קם מוקדם (אבל לא קמתי) = Ich wäre früh aufgestanden | Ich hätte früh aufgestanden | Ich wäre früh aufgesteht | Ich wäre früh geaufstanden # Konjunktiv II, עבר || הייתי קמה מוקדם (אבל לא קמתי) =
הוא היה נשאר בבית (אבל לא נשאר) = Er wäre zu Hause geblieben | Er hätte zu Hause geblieben | Er war zu Hause geblieben | Er wäre zu Hause gebleibt # Konjunktiv II, עבר
היא הייתה שמחה (אבל היא לא ידעה) = Sie wäre froh gewesen | Sie hätte froh gewesen | Sie war froh gewesen | Sie würde froh gewesen # Konjunktiv II, עבר
היינו עייפים (אבל לא היינו) = Wir wären müde gewesen | Wir hätten müde gewesen | Wir waren müde gewesen | Wir wären müde geseint # Konjunktiv II, עבר || היינו עייפות (אבל לא היינו) =
// --- hätte … können: alle Personen ---
היית יכול לבוא (אבל לא באת) = Du hättest kommen können | Du hättest kommen gekonnt | Du wärst kommen können | Du hättest können kommen
היא הייתה יכולה לעזור (אבל לא עזרה) = Sie hätte helfen können | Sie hätte helfen gekonnt | Sie wäre helfen können | Sie hätte können helfen
היינו יכולים לנצח (אבל לא ניצחנו) = Wir hätten gewinnen können | Wir hätten gewinnen gekonnt | Wir wären gewinnen können | Wir hätten gewonnen können || היינו יכולות לנצח (אבל לא ניצחנו) =
הייתם יכולים להתקשר (אבל לא התקשרתם) = Ihr hättet anrufen können | Ihr hättet anrufen gekonnt | Ihr hättet anzurufen können | Ihr hätten anrufen können
הם היו יכולים לבוא איתנו = Sie hätten mitkommen können | Sie hätten mitkommen gekonnt | Sie hätten mitzukommen können | Sie wären mitkommen können
// --- hätte … sollen / müssen ---
הייתי צריך להתקשר אליו (אבל לא התקשרתי) = Ich hätte ihn anrufen sollen | Ich hätte ihn anrufen gesollt | Ich hätte ihm anrufen sollen | Ich hätte ihn angerufen sollen || הייתי צריכה להתקשר אליו (אבל לא התקשרתי) =
היית צריך לנוח (אבל לא נחת) = Du hättest dich ausruhen sollen | Du hättest dir ausruhen sollen | Du hättest dich ausruhen gesollt | Du hättest dich auszuruhen sollen
הוא היה צריך לשאול (אבל לא שאל) = Er hätte fragen sollen | Er hätte fragen gesollt | Er hätte gefragt sollen | Er wäre fragen sollen
היינו צריכים לצאת מוקדם יותר = Wir hätten früher losgehen sollen | Wir hätten früher losgehen gesollt | Wir hätten früher losgegangen sollen | Wir wären früher losgehen sollen || היינו צריכות לצאת מוקדם יותר =
הייתם צריכים להגיד לנו = Ihr hättet es uns sagen sollen | Ihr hättet es uns sagen gesollt | Ihr hättet es uns gesagt sollen | Ihr hätten es uns sagen sollen
הם לא היו צריכים לבוא (זה לא היה הכרחי) = Sie hätten nicht kommen müssen | Sie hätten nicht kommen gemusst | Sie hätten nicht gekommen müssen | Sie wären nicht kommen müssen
// --- Wenn … hätte / wäre: das Verb am Ende ---
אילו ידעת = wenn du es gewusst hättest | wenn du es gewusst wärst | wenn du es hättest gewusst | wenn du es gewisst hättest
אילו הוא בא = wenn er gekommen wäre | wenn er gekommen hätte | wenn er wäre gekommen | wenn er gekommt wäre
אילו שאלנו = wenn wir gefragt hätten | wenn wir gefragt wären | wenn wir hätten gefragt | wenn wir gefragt hättet
אילו נשארתם = wenn ihr geblieben wärt | wenn ihr geblieben hättet | wenn ihr wärt geblieben | wenn ihr geblieben wären
אילו הם ראו את זה = wenn sie das gesehen hätten | wenn sie das gesehen wären | wenn sie das hätten gesehen | wenn sie das gesehen hättet
אילו היא הייתה כאן = wenn sie hier gewesen wäre | wenn sie hier gewesen hätte | wenn sie hier wäre gewesen | wenn sie hier geseint wäre
אילו היה לי כסף = wenn ich Geld gehabt hätte | wenn ich Geld gehabt wäre | wenn ich Geld hätte gehabt | wenn ich Geld gehabt hättest
אילו קמתי בזמן, לא הייתי מאחר = Wenn ich rechtzeitig aufgestanden wäre, wäre ich nicht zu spät gekommen | Wenn ich rechtzeitig aufgestanden hätte, wäre ich nicht zu spät gekommen | Wenn ich rechtzeitig aufgestanden wäre, hätte ich nicht zu spät gekommen | Wenn ich rechtzeitig aufgestanden wäre, ich wäre nicht zu spät gekommen || אילו קמתי בזמן, לא הייתי מאחרת =
אילו הוא התקשר, הייתי עונה = Wenn er angerufen hätte, hätte ich geantwortet | Wenn er angerufen wäre, hätte ich geantwortet | Wenn er angerufen hätte, wäre ich geantwortet | Wenn er angerufen hätte, ich hätte geantwortet
אילו היה חם, היינו שוחים = Wenn es warm gewesen wäre, wären wir geschwommen | Wenn es warm gewesen hätte, wären wir geschwommen | Wenn es warm gewesen wäre, wir wären geschwommen | Wenn es warm gewesen wäre, wären wir geschwimmt || אילו היה חם, היינו שוחות =
אילו הם שאלו, היינו עונים = Wenn sie gefragt hätten, hätten wir geantwortet | Wenn sie gefragt wären, hätten wir geantwortet | Wenn sie gefragt hätten, wären wir geantwortet | Wenn sie gefragt hätten, wir hätten geantwortet || אילו הם שאלו, היינו עונות =
אילו לא הייתי עייף, הייתי בא = Wenn ich nicht müde gewesen wäre, wäre ich gekommen | Wenn ich nicht müde gewesen hätte, wäre ich gekommen | Wenn ich nicht müde gewesen wäre, hätte ich gekommen | Wenn ich nicht müde gewesen wäre, ich wäre gekommen || אילו לא הייתי עייפה, הייתי באה =
// --- Hätte ich … / Wäre ich … (ohne wenn) ---
לו רק באתי! = Wäre ich nur gekommen! | Hätte ich nur gekommen! | War ich nur gekommen! | Wäre ich nur gekommt!
לו רק הוא היה שואל! = Hätte er nur gefragt! | Wäre er nur gefragt! | Hatte er nur gefragt! | Hätte er nur gefragen!
// --- Ich wünschte … ---
הלוואי שהיית בא = Ich wünschte, du wärst gekommen | Ich wünschte, du hättest gekommen | Ich wünschte, du warst gekommen | Ich wünschte, du wärst gekommt
הלוואי שהוא לא היה הולך = Ich wünschte, er wäre nicht gegangen | Ich wünschte, er hätte nicht gegangen | Ich wünschte, er war nicht gegangen | Ich wünschte, er wäre nicht gegeht
הלוואי שהם היו מזמינים אותי = Ich wünschte, sie hätten mich eingeladen | Ich wünschte, sie hätten mir eingeladen | Ich wünschte, sie wären mich eingeladen | Ich wünschte, sie hatten mich eingeladen
הלוואי שהייתי שם = Ich wünschte, ich wäre dort gewesen | Ich wünschte, ich hätte dort gewesen | Ich wünschte, ich war dort gewesen | Ich wünschte, ich wäre dort geseint
// --- als ob / als + Verb ---
כאילו הוא עייף = als ob er müde wäre | als ob er müde war | als ob er wäre müde | als wäre er müde ist
כאילו היא בכתה = als ob sie geweint hätte | als ob sie geweint wäre | als ob sie hätte geweint | als ob sie geweint hatte
כאילו הם רצו = als ob sie gelaufen wären | als ob sie gelaufen hätten | als ob sie wären gelaufen | als ob sie gelaufen waren
כאילו אין לו זמן = als hätte er keine Zeit | als er hätte keine Zeit | als ob hätte er keine Zeit | als hätte er kein Zeit
כאילו היא מכירה אותי = als würde sie mich kennen | als sie würde mich kennen | als würde sie mir kennen | als ob würde sie mich kennen
אתה מתנהג כאילו אתה לא שומע אותי = Du tust so, als ob du mich nicht hören würdest | Du tust so, als ob du mich nicht würdest hören | Du tust so, als ob du mir nicht hören würdest | Du tust so, als ob du mich nicht hören wurdest
הם נראו כאילו הם לא ישנו = Sie sahen aus, als hätten sie nicht geschlafen | Sie sahen aus, als sie hätten nicht geschlafen | Sie sahen aus, als wären sie nicht geschlafen | Sie sahen aus, als hätte sie nicht geschlafen
// --- fast ---
כמעט איחרנו = Wir wären fast zu spät gekommen | Wir hätten fast zu spät gekommen | Wir wären fast zu spät gekommt | Wir wärt fast zu spät gekommen # Konjunktiv II, עבר
הוא כמעט שכח את המפתח = Er hätte fast den Schlüssel vergessen | Er wäre fast den Schlüssel vergessen | Er hätte fast den Schlüssel vergesst | Er hätte fast der Schlüssel vergessen # Konjunktiv II, עבר
// --- Fragen und Verneinung ---
מה היית עושה? (אז, בעבר) = Was hättest du gemacht? | Was wärst du gemacht? | Was hattest du gemacht? | Was hättest du machen? # Konjunktiv II, עבר
לאן הייתם נוסעים? (אז, בעבר) = Wohin wärt ihr gefahren? | Wohin hättet ihr gefahren? | Wohin wart ihr gefahren? | Wohin wärt ihr gefahrt? # Konjunktiv II, עבר
מי היה מאמין? = Wer hätte das geglaubt? | Wer wäre das geglaubt? | Wer hatte das geglaubt? | Wer hätte das glauben? # Konjunktiv II, עבר
לא הייתי אומר את זה (אז) = Ich hätte das nicht gesagt | Ich wäre das nicht gesagt | Ich hätte das nicht sagen | Ich hätte das nicht gesagen # Konjunktiv II, עבר || לא הייתי אומרת את זה (אז) =
היא לא הייתה באה בלי אמא שלה = Sie wäre nicht ohne ihre Mutter gekommen | Sie hätte nicht ohne ihre Mutter gekommen | Sie wäre nicht ohne ihrer Mutter gekommen | Sie wäre nicht ohne ihre Mutter gekommt # Konjunktiv II, עבר
הם לא היו מוצאים את הדרך בלעדינו = Sie hätten den Weg ohne uns nicht gefunden | Sie wären den Weg ohne uns nicht gefunden | Sie hätten den Weg ohne uns nicht gefindet | Sie hätten den Weg ohne wir nicht gefunden # Konjunktiv II, עבר
אתה (בנימוס) היית מגיע בזמן? = Wären Sie pünktlich gekommen? | Hätten Sie pünktlich gekommen? | Wärt Sie pünktlich gekommen? | Waren Sie pünktlich gekommen? # Konjunktiv II, עבר
// --- Passiv ---
הבית היה נמכר (אבל הוא לא נמכר) = Das Haus wäre verkauft worden | Das Haus hätte verkauft worden | Das Haus wäre verkauft geworden | Das Haus wäre worden verkauft # Konjunktiv II, עבר, Passiv
הוא היה מוזמן (אבל הוא לא הוזמן) = Er wäre eingeladen worden | Er hätte eingeladen worden | Er wäre eingeladen geworden | Er wäre geeinladen worden # Konjunktiv II, עבר, Passiv
הבעיה הייתה נפתרת (אבל היא לא נפתרה) = Das Problem wäre gelöst worden | Das Problem hätte gelöst worden | Das Problem wäre gelöst geworden | Das Problem wäre gelöst würden # Konjunktiv II, עבר, Passiv

=== de-indirect-speech | דיבור עקיף: er sagt, er sei krank | Indirekte Rede: Konjunktiv I
--- A
// --- sein: sei, seien ---
שהוא חולה (דיבור עקיף) = er sei krank | er seie krank | er seist krank | er sein krank # Konjunktiv I
שהיא עייפה (דיבור עקיף) = sie sei müde | sie seie müde | sie seien müde | sie sein müde # Konjunktiv I
שהם בבית (דיבור עקיף) = sie seien zu Hause | sie sei zu Hause | sie seiet zu Hause | sie seid zu Hause # Konjunktiv I
שאני עייף (דיבור עקיף) = ich sei müde | ich seie müde | ich seist müde | ich sein müde # Konjunktiv I || שאני עייפה (דיבור עקיף) =
שאתה בחופש (דיבור עקיף) = du seist im Urlaub | du seie im Urlaub | du seien im Urlaub | du sei im Urlaub # Konjunktiv I
// --- haben: habe (und hätten) ---
שיש לו זמן (דיבור עקיף) = er habe Zeit | er hab Zeit | er habest Zeit | er habt Zeit # Konjunktiv I
שאין לה כסף (דיבור עקיף) = sie habe kein Geld | sie habt kein Geld | sie habest kein Geld | sie hab kein Geld # Konjunktiv I
שיש להם שאלה (דיבור עקיף) = sie hätten eine Frage | sie hätte eine Frage | sie habe eine Frage | sie hättet eine Frage # Konjunktiv II (כי haben = Indikativ)
// --- andere Verben ---
שהוא בא מחר (דיבור עקיף) = er komme morgen | er kömme morgen | er kommest morgen | er kommen morgen # Konjunktiv I
שהיא עובדת בבנק (דיבור עקיף) = sie arbeite bei einer Bank | sie arbeiten bei einer Bank | sie arbeitest bei einer Bank | sie arbeit bei einer Bank # Konjunktiv I
שהוא יכול לעזור (דיבור עקיף) = er könne helfen | er kanne helfen | er könnt helfen | er können helfen # Konjunktiv I
שהיא צריכה ללכת (דיבור עקיף) = sie müsse gehen | sie musse gehen | sie müssen gehen | sie müsst gehen # Konjunktiv I
שהוא רוצה לבוא (דיבור עקיף) = er wolle kommen | er wölle kommen | er wollen kommen | er woll kommen # Konjunktiv I
שהוא יודע את זה (דיבור עקיף) = er wisse es | er wüsse es | er wissen es | er wisst es # Konjunktiv I
שהוא נוסע לברלין (דיבור עקיף) = er fahre nach Berlin | er fähre nach Berlin | er fahren nach Berlin | er fahrest nach Berlin # Konjunktiv I
שהוא יבוא (דיבור עקיף, עתיד) = er werde kommen | er werdet kommen | er werden kommen | er wurde kommen # Konjunktiv I
// --- Er sagt, er sei … ---
הוא אומר שהוא חולה = Er sagt, er sei krank | Er sagt, er krank sei | Er sagt, er seie krank | Er sagt, dass er sei krank # Konjunktiv I
היא אומרת שאין לה זמן = Sie sagt, sie habe keine Zeit | Sie sagt, sie keine Zeit habe | Sie sagt, sie habest keine Zeit | Sie sagt, dass sie habe keine Zeit # Konjunktiv I
הוא אומר שהיא תבוא מחר = Er sagt, sie komme morgen | Er sagt, sie morgen komme | Er sagt, sie kömme morgen | Er sagt, dass sie komme morgen # Konjunktiv I
המורה אומר שהמבחן קל = Der Lehrer sagt, die Prüfung sei leicht | Der Lehrer sagt, die Prüfung leicht sei | Der Lehrer sagt, die Prüfung seie leicht | Der Lehrer sagt, dass die Prüfung sei leicht # Konjunktiv I
הם אומרים שהם עייפים = Sie sagen, sie seien müde | Sie sagen, sie müde seien | Sie sagen, sie sei müde | Sie sagen, dass sie seien müde # Konjunktiv I
הוא אמר שהוא לא יכול לבוא = Er sagte, er könne nicht kommen | Er sagte, er nicht kommen könne | Er sagte, er kanne nicht kommen | Er sagte, dass er könne nicht kommen # Konjunktiv I
הוא טוען שהוא לא יודע כלום = Er behauptet, er wisse nichts | Er behauptet, er nichts wisse | Er behauptet, er wüsse nichts | Er behauptet, er wissen nichts # Konjunktiv I
הוא אמר שזה לא משנה = Er sagte, das sei egal | Er sagte, das egal sei | Er sagte, das seie egal | Er sagte, dass das sei egal # Konjunktiv I
// --- dass + Konjunktiv I ---
היא אמרה שהיא חולה = Sie sagte, dass sie krank sei | Sie sagte, dass sie sei krank | Sie sagte, dass sei sie krank | Sie sagte, dass sie krank seie # Konjunktiv I
הוא כתב שהוא מגיע ביום שני = Er schrieb, dass er am Montag komme | Er schrieb, dass er komme am Montag | Er schrieb, dass er am Montag kömme | Er schrieb, dass komme er am Montag # Konjunktiv I
// --- Vergangenheit: sei … gewesen, habe … gemacht ---
הוא אמר שהוא היה חולה = Er sagte, er sei krank gewesen | Er sagte, er habe krank gewesen | Er sagte, er sei gewesen krank | Er sagte, er krank gewesen sei # Konjunktiv I
היא אמרה שהיא כבר אכלה = Sie sagte, sie habe schon gegessen | Sie sagte, sie sei schon gegessen | Sie sagte, sie schon gegessen habe | Sie sagte, sie habe schon geesst # Konjunktiv I
הוא סיפר שהוא נסע לאיטליה = Er erzählte, er sei nach Italien gefahren | Er erzählte, er habe nach Italien gefahren | Er erzählte, er nach Italien gefahren sei | Er erzählte, er sei nach Italien gefahrt # Konjunktiv I
העיתון כותב שהשר התפטר = Die Zeitung schreibt, der Minister sei zurückgetreten | Die Zeitung schreibt, der Minister habe zurückgetreten | Die Zeitung schreibt, der Minister zurückgetreten sei | Die Zeitung schreibt, der Minister sei zurückgetretet # Konjunktiv I
היא אמרה שהיא לא ראתה אותו = Sie sagte, sie habe ihn nicht gesehen | Sie sagte, sie sei ihn nicht gesehen | Sie sagte, sie habe ihm nicht gesehen | Sie sagte, sie ihn nicht gesehen habe # Konjunktiv I
הם אמרו שהם כבר הגיעו = Sie sagten, sie seien schon angekommen | Sie sagten, sie hätten schon angekommen | Sie sagten, sie sei schon angekommen | Sie sagten, sie schon angekommen seien # Konjunktiv I
השכן אמר שהמכונית שלו נגנבה = Der Nachbar sagte, sein Auto sei gestohlen worden | Der Nachbar sagte, sein Auto sei gestohlen geworden | Der Nachbar sagte, sein Auto habe gestohlen worden | Der Nachbar sagte, sein Auto gestohlen worden sei # Konjunktiv I, Passiv
// --- Zukunft: werde ---
הוא אמר שהוא יתקשר = Er sagte, er werde anrufen | Er sagte, er werde anzurufen | Er sagte, er werdet anrufen | Er sagte, er anrufen werde # Konjunktiv I
// --- Fragen: ob ---
הוא שואל אם יש לי זמן = Er fragt, ob ich Zeit hätte | Er fragt, ob ich Zeit hättest | Er fragt, ob ich hätte Zeit | Er fragt, wenn ich Zeit hätte # Konjunktiv
היא שאלה אם הוא בבית = Sie fragte, ob er zu Hause sei | Sie fragte, ob er sei zu Hause | Sie fragte, wenn er zu Hause sei | Sie fragte, ob er zu Hause seie # Konjunktiv I
הוא שאל אם היא באה = Er fragte, ob sie komme | Er fragte, ob komme sie | Er fragte, wenn sie komme | Er fragte, ob sie kömme # Konjunktiv I
// --- Fragen: wo, wann, warum, wer ---
היא שאלה איפה הוא גר = Sie fragte, wo er wohne | Sie fragte, wo wohne er | Sie fragte, wo er wohnen | Sie fragte, wohin er wohne # Konjunktiv I
הוא שאל מתי הרכבת יוצאת = Er fragte, wann der Zug abfahre | Er fragte, wann fahre der Zug ab | Er fragte, wann der Zug fahre ab | Er fragte, wenn der Zug abfahre # Konjunktiv I
היא רוצה לדעת למה הוא לא בא = Sie will wissen, warum er nicht gekommen sei | Sie will wissen, warum sei er nicht gekommen | Sie will wissen, warum er nicht gekommen habe | Sie will wissen, warum er nicht sei gekommen # Konjunktiv I
הוא שאל כמה זה עולה = Er fragte, wie viel das koste | Er fragte, wie viel koste das | Er fragte, wie viel das kosten | Er fragte, was viel das koste # Konjunktiv I
הם שאלו מי הוא = Sie fragten, wer er sei | Sie fragten, wer sei er | Sie fragten, wen er sei | Sie fragten, wer er seie # Konjunktiv I
// --- Befehle: er solle … ---
הוא אמר לי לחכות = Er sagte, ich solle warten | Er sagte, ich solle zu warten | Er sagte, ich warten solle | Er sagte, ich sollen warten # Konjunktiv I
הרופא אמר לו לשתות הרבה מים = Der Arzt sagte, er solle viel Wasser trinken | Der Arzt sagte, er solle viel Wasser zu trinken | Der Arzt sagte, er viel Wasser trinken solle | Der Arzt sagte, er sollen viel Wasser trinken # Konjunktiv I
אמא אמרה לנו לסדר את החדר = Mama sagte, wir sollten das Zimmer aufräumen | Mama sagte, wir sollten das Zimmer aufzuräumen | Mama sagte, wir sollte das Zimmer aufräumen | Mama sagte, wir das Zimmer aufräumen sollten # Konjunktiv II (כי sollen = Indikativ)
היא ביקשה שהוא יתיישב = Sie bat, er möge sich setzen | Sie bat, er möge sich zu setzen | Sie bat, er sich setzen möge | Sie bat, er möge ihn setzen # Konjunktiv I
// --- ich / du in der indirekten Rede ---
הוא אמר שאני צריך ללמוד יותר = Er sagte, ich müsse mehr lernen | Er sagte, ich müsse mehr zu lernen | Er sagte, ich mehr lernen müsse | Er sagte, ich müssen mehr lernen # Konjunktiv I || הוא אמר שאני צריכה ללמוד יותר =
היא אמרה שאתה נחמד מאוד = Sie sagte, du seist sehr nett | Sie sagte, du sei sehr nett | Sie sagte, du seiet sehr nett | Sie sagte, du sehr nett seist # Konjunktiv I
--- B
הוא אמר שהוא קנה מכונית חדשה = Er sagte, er habe ein neues Auto gekauft | Er sagte, er habe einen neuen Auto gekauft | Er sagte, er sei ein neues Auto gekauft | Er sagte, er habe ein neue Auto gekauft
היא סיפרה שהיא התחתנה בשנה שעברה = Sie erzählte, sie habe letztes Jahr geheiratet | Sie erzählte, sie sei letztes Jahr geheiratet | Sie erzählte, sie letztes Jahr geheiratet habe | Sie erzählte, sie habe letztes Jahr geheiraten
הוא אמר שהבית נבנה ב־1900 = Er sagte, das Haus sei 1900 gebaut worden | Er sagte, das Haus sei 1900 gebaut geworden | Er sagte, das Haus habe 1900 gebaut worden | Er sagte, das Haus 1900 gebaut worden sei
היא אמרה שהיא מתעניינת באמנות = Sie sagte, sie interessiere sich für Kunst | Sie sagte, sie interessiere sich an Kunst | Sie sagte, sie interessiere ihr für Kunst | Sie sagte, sie sich für Kunst interessiere
הוא שאל אם אני יכול לעזור לו = Er fragte, ob ich ihm helfen könne | Er fragte, ob ich ihn helfen könne | Er fragte, ob ich ihm könne helfen | Er fragte, wenn ich ihm helfen könne || הוא שאל אם אני יכולה לעזור לו =
היא אמרה שהעיר שבה היא גרה קטנה מאוד = Sie sagte, die Stadt, in der sie wohne, sei sehr klein | Sie sagte, die Stadt, in die sie wohne, sei sehr klein | Sie sagte, die Stadt, in der sie wohne, sehr klein sei | Sie sagte, die Stadt, in der sie wohne, seie sehr klein
הוא אמר שהוא קם כל יום בשש = Er sagte, er stehe jeden Tag um sechs auf | Er sagte, er jeden Tag um sechs aufstehe | Er sagte, er aufstehe jeden Tag um sechs | Er sagte, er stehst jeden Tag um sechs auf
הרופא אמר שאסור לו לעשן = Der Arzt sagte, er dürfe nicht rauchen | Der Arzt sagte, er dürfe nicht zu rauchen | Der Arzt sagte, er nicht rauchen dürfe | Der Arzt sagte, er darfe nicht rauchen
היא אמרה שהמסעדה הזאת טובה יותר מהקודמת = Sie sagte, dieses Restaurant sei besser als das letzte | Sie sagte, dieses Restaurant sei besser wie das letzte | Sie sagte, dieses Restaurant sei guter als das letzte | Sie sagte, dieses Restaurant besser als das letzte sei
הוא שאל איפה אפשר לקנות כרטיסים = Er fragte, wo man Karten kaufen könne | Er fragte, wo man Karten könne kaufen | Er fragte, wo könne man Karten kaufen | Er fragte, wo man Karten kaufen können
המורה אמרה שאנחנו צריכים להכין את שיעורי הבית = Die Lehrerin sagte, wir müssten die Hausaufgaben machen | Die Lehrerin sagte, wir müsste die Hausaufgaben machen | Die Lehrerin sagte, wir müssten die Hausaufgaben zu machen | Die Lehrerin sagte, wir die Hausaufgaben machen müssten || המורה אמרה שאנחנו צריכות להכין את שיעורי הבית =
הוא כתב שהוא יגיע מאוחר יותר = Er schrieb, er werde später kommen | Er schrieb, er werde später zu kommen | Er schrieb, er werdet später kommen | Er schrieb, er später kommen werde
השכנה סיפרה שהבן שלה למד בגרמניה = Die Nachbarin erzählte, ihr Sohn habe in Deutschland studiert | Die Nachbarin erzählte, ihr Sohn sei in Deutschland studiert | Die Nachbarin erzählte, ihre Sohn habe in Deutschland studiert | Die Nachbarin erzählte, ihr Sohn in Deutschland studiert habe
הוא אמר שהוא לא יכול היה לבוא כי הוא היה חולה = Er sagte, er habe nicht kommen können, weil er krank gewesen sei | Er sagte, er habe nicht kommen gekonnt, weil er krank gewesen sei | Er sagte, er sei nicht kommen können, weil er krank gewesen sei | Er sagte, er habe nicht kommen können, weil er krank sei gewesen
היא שאלה למה הוא לומד גרמנית = Sie fragte, warum er Deutsch lerne | Sie fragte, warum lerne er Deutsch | Sie fragte, warum er Deutsch lernen | Sie fragte, warum er lerne Deutsch
הם אמרו שהם ייסעו לים בקיץ = Sie sagten, sie würden im Sommer ans Meer fahren | Sie sagten, sie würden im Sommer am Meer fahren | Sie sagten, sie würde im Sommer ans Meer fahren | Sie sagten, sie im Sommer ans Meer fahren würden
הוא אמר שאין לו אח = Er sagte, er habe keinen Bruder | Er sagte, er habe kein Bruder | Er sagte, er keinen Bruder habe | Er sagte, er habest keinen Bruder
היא אמרה לי שאני צריך להתקשר לרופא = Sie sagte mir, ich solle den Arzt anrufen | Sie sagte mir, ich solle den Arzt anzurufen | Sie sagte mir, ich solle dem Arzt anrufen | Sie sagte mir, ich den Arzt anrufen solle || היא אמרה לי שאני צריכה להתקשר לרופא =
הוא אמר שהוא שכח את המפתח שלו = Er sagte, er habe seinen Schlüssel vergessen | Er sagte, er sei seinen Schlüssel vergessen | Er sagte, er habe seinen Schlüssel vergesst | Er sagte, er seinen Schlüssel vergessen habe
בתחזית אמרו שמחר יהיה קר = Im Wetterbericht hieß es, morgen werde es kalt sein | Im Wetterbericht hieß es, morgen es werde kalt sein | Im Wetterbericht hieß es, morgen werde es kalt seien | Im Wetterbericht hieß es, morgen werdet es kalt sein
היא שאלה אותו אם הוא כבר אכל = Sie fragte ihn, ob er schon gegessen habe | Sie fragte ihn, ob er schon gegessen sei | Sie fragte ihn, ob er habe schon gegessen | Sie fragte ihn, wenn er schon gegessen habe
הוא אמר שהוא מעדיף תה על קפה = Er sagte, er trinke lieber Tee als Kaffee | Er sagte, er trinke lieber Tee wie Kaffee | Er sagte, er trinke mehr gern Tee als Kaffee | Er sagte, er lieber Tee als Kaffee trinke
הם שאלו אם החדר כבר נוקה = Sie fragten, ob das Zimmer schon geputzt worden sei | Sie fragten, ob das Zimmer schon geputzt geworden sei | Sie fragten, ob das Zimmer schon geputzt worden habe | Sie fragten, ob das Zimmer schon sei geputzt worden
הוא אמר שהוא היה עושה את זה, אילו היה לו זמן = Er sagte, er würde es machen, wenn er Zeit hätte | Er sagte, er würde es machen, wenn er hätte Zeit | Er sagte, er würde es machen, wenn er Zeit habe | Er sagte, er wurde es machen, wenn er Zeit hätte
היא אמרה שהיא נפגשה עם חברים = Sie sagte, sie habe sich mit Freunden getroffen | Sie sagte, sie sei sich mit Freunden getroffen | Sie sagte, sie habe ihr mit Freunden getroffen | Sie sagte, sie habe sich mit Freunde getroffen
הוא אמר שהספר שהוא קנה משעמם = Er sagte, das Buch, das er gekauft habe, sei langweilig | Er sagte, das Buch, den er gekauft habe, sei langweilig | Er sagte, das Buch, das er gekauft habe, langweilig sei | Er sagte, das Buch, das er habe gekauft, sei langweilig
המנהל שאל מתי אני יכול להתחיל = Der Chef fragte, wann ich anfangen könne | Der Chef fragte, wann könne ich anfangen | Der Chef fragte, wann ich anfangen können | Der Chef fragte, wenn ich anfangen könne || המנהל שאל מתי אני יכולה להתחיל =
היא אמרה שהיא לא אוהבת לטוס = Sie sagte, sie fliege nicht gern | Sie sagte, sie nicht gern fliege | Sie sagte, sie fliegen nicht gern | Sie sagte, sie fliege gern nicht
הוא אמר שהוא גר כאן מאז 2010 = Er sagte, er wohne seit 2010 hier | Er sagte, er seit 2010 hier wohne | Er sagte, er wohnen seit 2010 hier | Er sagte, er wohne für 2010 hier
סבתא אמרה שפעם הכול היה זול יותר = Oma sagte, früher sei alles billiger gewesen | Oma sagte, früher alles billiger gewesen sei | Oma sagte, früher habe alles billiger gewesen | Oma sagte, früher sei alles billig gewesen
הוא שאל אם מישהו ראה את הכלב שלו = Er fragte, ob jemand seinen Hund gesehen habe | Er fragte, ob jemand seinen Hund gesehen sei | Er fragte, ob jemand sein Hund gesehen habe | Er fragte, ob jemand habe seinen Hund gesehen
היא אמרה שאסור לחנות כאן = Sie sagte, man dürfe hier nicht parken | Sie sagte, man dürfe hier nicht zu parken | Sie sagte, man hier nicht parken dürfe | Sie sagte, man darfe hier nicht parken
השוטר שאל אותו מאיפה הוא בא = Der Polizist fragte ihn, woher er komme | Der Polizist fragte ihn, woher komme er | Der Polizist fragte ihn, wohin er komme | Der Polizist fragte ihn, woher er kommen
הוא אמר שהוא יקום מחר מוקדם = Er sagte, er werde morgen früh aufstehen | Er sagte, er werde morgen früh aufzustehen | Er sagte, er werde morgen früh stehen auf | Er sagte, er morgen früh aufstehen werde
הם אמרו שהם לא שמעו כלום = Sie sagten, sie hätten nichts gehört | Sie sagten, sie habe nichts gehört | Sie sagten, sie seien nichts gehört | Sie sagten, sie nichts gehört hätten
היא כתבה שהיא תבוא בשמחה = Sie schrieb, sie komme gern | Sie schrieb, sie gern komme | Sie schrieb, sie kömme gern | Sie schrieb, sie kommen gern
--- C
// --- sein: alle Personen ---
שאני בבית = ich sei zu Hause | ich seie zu Hause | ich seist zu Hause | ich seien zu Hause # Konjunktiv I
שאתה בבית = du seist zu Hause | du sei zu Hause | du seien zu Hause | du seid zu Hause # Konjunktiv I
שהוא בבית = er sei zu Hause | er seie zu Hause | er seist zu Hause | er seien zu Hause # Konjunktiv I
שאנחנו בבית = wir seien zu Hause | wir sei zu Hause | wir seiet zu Hause | wir seid zu Hause # Konjunktiv I
שאתם בבית = ihr seiet zu Hause | ihr seien zu Hause | ihr sei zu Hause | ihr seist zu Hause # Konjunktiv I
שהם בבית = sie seien zu Hause | sie sei zu Hause | sie seiet zu Hause | sie seid zu Hause # Konjunktiv I
שאתה (בנימוס) בבית = Sie seien zu Hause | Sie sei zu Hause | Sie seiet zu Hause | Sie seid zu Hause # Konjunktiv I
שהבית ישן = das Haus sei alt | das Haus seie alt | das Haus seien alt | das Haus sein alt # Konjunktiv I
// --- haben, und hätten statt haben ---
שיש לי זמן = ich hätte Zeit | ich hättest Zeit | ich hätten Zeit | ich habest Zeit # Konjunktiv II (כי habe = Indikativ)
שיש לך זמן = du habest Zeit | du habst Zeit | du habe Zeit | du habet Zeit # Konjunktiv I
שיש לו מכונית = er habe ein Auto | er hab ein Auto | er habest ein Auto | er habt ein Auto # Konjunktiv I
שיש לנו זמן = wir hätten Zeit | wir hättet Zeit | wir hätte Zeit | wir habe Zeit # Konjunktiv II (כי haben = Indikativ)
שיש לכם זמן = ihr hättet Zeit | ihr hätten Zeit | ihr habe Zeit | ihr hättest Zeit # Konjunktiv II
שיש להם זמן = sie hätten Zeit | sie hätte Zeit | sie habe Zeit | sie hättet Zeit # Konjunktiv II (כי haben = Indikativ)
שאין לו מושג = er habe keine Ahnung | er habest keine Ahnung | er haben keine Ahnung | er habe kein Ahnung # Konjunktiv I
// --- können, müssen, wollen, dürfen, sollen, wissen ---
שאני יכול לבוא = ich könne kommen | ich könnest kommen | ich kanne kommen | ich können kommen # Konjunktiv I || שאני יכולה לבוא =
שאתה יכול לבוא = du könnest kommen | du könne kommen | du könnet kommen | du können kommen # Konjunktiv I
שהוא יכול לבוא = er könne kommen | er kanne kommen | er könnt kommen | er können kommen # Konjunktiv I
שהיא צריכה לעבוד = sie müsse arbeiten | sie musse arbeiten | sie müssen arbeiten | sie müsst arbeiten # Konjunktiv I
שאני צריך לחכות = ich müsse warten | ich müssest warten | ich musse warten | ich müssen warten # Konjunktiv I || שאני צריכה לחכות =
שהוא רוצה ללכת = er wolle gehen | er wölle gehen | er wollen gehen | er wollt gehen # Konjunktiv I
שהיא רוצה לישון = sie wolle schlafen | sie wölle schlafen | sie wollen schlafen | sie wollest schlafen # Konjunktiv I
שמותר לו לבוא = er dürfe kommen | er darfe kommen | er dürfen kommen | er dürft kommen # Konjunktiv I
שאסור לה לאכול סוכר = sie dürfe keinen Zucker essen | sie darfe keinen Zucker essen | sie dürfe keinen Zucker zu essen | sie dürfen keinen Zucker essen # Konjunktiv I
שאני צריך לנוח (הוראה) = ich solle mich ausruhen | ich solle mir ausruhen | ich sollen mich ausruhen | ich solle mich auszuruhen # Konjunktiv I || שאני צריכה לנוח (הוראה) =
שהוא צריך להתקשר (הוראה) = er solle anrufen | er solle anzurufen | er sollen anrufen | er sollest anrufen # Konjunktiv I
שהוא יודע את התשובה = er wisse die Antwort | er wüsse die Antwort | er wisst die Antwort | er wissen die Antwort # Konjunktiv I
שהיא לא יודעת = sie wisse es nicht | sie wüsse es nicht | sie wissen es nicht | sie wisst es nicht # Konjunktiv I
// --- andere Verben: er, sie, es ---
שהוא גר בווינה = er wohne in Wien | er wohnen in Wien | er wohnest in Wien | er wohn in Wien # Konjunktiv I
שהיא מדברת שלוש שפות = sie spreche drei Sprachen | sie sprechen drei Sprachen | sie sprich drei Sprachen | sie sprechest drei Sprachen # Konjunktiv I
שהוא לומד רפואה = er studiere Medizin | er studieren Medizin | er studierest Medizin | er studier Medizin # Konjunktiv I
שהיא קוראת הרבה = sie lese viel | sie lies viel | sie lesen viel | sie lesest viel # Konjunktiv I
שהוא לא אוכל בשר = er esse kein Fleisch | er isse kein Fleisch | er essen kein Fleisch | er essest kein Fleisch # Konjunktiv I
שהיא נוסעת מחר = sie fahre morgen | sie fähre morgen | sie fahren morgen | sie fahrest morgen # Konjunktiv I
שהוא נותן לה מתנה = er gebe ihr ein Geschenk | er gibe ihr ein Geschenk | er geben ihr ein Geschenk | er gebe sie ein Geschenk # Konjunktiv I
שהיא עוזרת לו = sie helfe ihm | sie hilfe ihm | sie helfen ihm | sie helfe ihn # Konjunktiv I
שהוא מחפש עבודה = er suche Arbeit | er suchen Arbeit | er suchest Arbeit | er such Arbeit # Konjunktiv I
שהיא מגיעה בשמונה = sie komme um acht an | sie kömme um acht an | sie ankomme um acht | sie kommen um acht an # Konjunktiv I
שהוא קם מאוחר = er stehe spät auf | er aufstehe spät | er stehen spät auf | er stehest spät auf # Konjunktiv I
שזה לא נכון = das stimme nicht | das stimmen nicht | das stimm nicht | das stimmest nicht # Konjunktiv I
שהיא שמחה = sie freue sich | sie freue ihr | sie freuen sich | sie freust sich # Konjunktiv I
שהוא מתעניין בפוליטיקה = er interessiere sich für Politik | er interessiere ihn für Politik | er interessiere sich an Politik | er interessieren sich für Politik # Konjunktiv I
שהיא לא מרגישה טוב = sie fühle sich nicht wohl | sie fühle ihr nicht wohl | sie fühlen sich nicht wohl | sie fühlst sich nicht wohl # Konjunktiv I
// --- Vergangenheit: alle Personen ---
שהייתי חולה = ich sei krank gewesen | ich habe krank gewesen | ich seie krank gewesen | ich sei krank geseint # Konjunktiv I
שהיית בברלין = du seist in Berlin gewesen | du habest in Berlin gewesen | du sei in Berlin gewesen | du seien in Berlin gewesen # Konjunktiv I
שהוא הלך הביתה = er sei nach Hause gegangen | er habe nach Hause gegangen | er sei nach Hause gegeht | er seien nach Hause gegangen # Konjunktiv I
שהיא עבדה כל היום = sie habe den ganzen Tag gearbeitet | sie sei den ganzen Tag gearbeitet | sie habe den ganzen Tag gearbeit | sie haben den ganzen Tag gearbeitet # Konjunktiv I
שטעינו = wir hätten uns geirrt | wir hätte uns geirrt | wir seien uns geirrt | wir hätten sich geirrt # Konjunktiv II (כי haben = Indikativ)
שאתם הגעתם מאוחר מדי = ihr seiet zu spät gekommen | ihr habet zu spät gekommen | ihr seien zu spät gekommen | ihr seiet zu spät gekommt # Konjunktiv I
שהם נסעו לים = sie seien ans Meer gefahren | sie hätten ans Meer gefahren | sie sei ans Meer gefahren | sie seien am Meer gefahren # Konjunktiv I
שהוא קנה דירה = er habe eine Wohnung gekauft | er sei eine Wohnung gekauft | er habe einer Wohnung gekauft | er habe eine Wohnung gekaufen # Konjunktiv I
שהיא ראתה את הסרט = sie habe den Film gesehen | sie sei den Film gesehen | sie habe den Film gesieht | sie habe der Film gesehen # Konjunktiv I
שהוא לא התקשר = er habe nicht angerufen | er sei nicht angerufen | er habe nicht geanrufen | er habe nicht anrufen # Konjunktiv I
שהיא קמה מוקדם = sie sei früh aufgestanden | sie habe früh aufgestanden | sie sei früh aufgesteht | sie sei früh geaufstanden # Konjunktiv I
שהכסף נגנב = das Geld sei gestohlen worden | das Geld sei gestohlen geworden | das Geld habe gestohlen worden | das Geld sei gestehlt worden # Konjunktiv I, Passiv
// --- Zukunft ---
שהוא יבוא מחר = er werde morgen kommen | er werdet morgen kommen | er werden morgen kommen | er werde morgen kommt # Konjunktiv I
שהיא תתקשר = sie werde anrufen | sie werde anzurufen | sie werdest anrufen | sie werden anrufen # Konjunktiv I
שהם יעזרו = sie würden helfen | sie würde helfen | sie werde helfen | sie würdet helfen # Konjunktiv II (כי werden = Indikativ)
שאתה תצליח = du werdest es schaffen | du werde es schaffen | du werden es schaffen | du werdet es schaffen # Konjunktiv I
// --- Fragen: ob, wo, wann, warum ---
הוא שואל אם היא נשואה = Er fragt, ob sie verheiratet sei | Er fragt, ob sie sei verheiratet | Er fragt, wenn sie verheiratet sei | Er fragt, ob sie verheiratet seie # Konjunktiv I
היא שאלה אם הוא רעב = Sie fragte, ob er Hunger habe | Sie fragte, ob er habe Hunger | Sie fragte, wenn er Hunger habe | Sie fragte, ob er Hunger habest # Konjunktiv I
הוא שאל מתי הסרט מתחיל = Er fragte, wann der Film anfange | Er fragte, wann fange der Film an | Er fragte, wann der Film fange an | Er fragte, wenn der Film anfange # Konjunktiv I
היא שאלה למה הוא עצוב = Sie fragte, warum er traurig sei | Sie fragte, warum sei er traurig | Sie fragte, warum er sei traurig | Sie fragte, warum er traurig seie # Konjunktiv I
הם שאלו איפה התחנה = Sie fragten, wo der Bahnhof sei | Sie fragten, wo sei der Bahnhof | Sie fragten, wohin der Bahnhof sei | Sie fragten, wo der Bahnhof seie # Konjunktiv I
הוא שאל מה היא עושה = Er fragte, was sie mache | Er fragte, was mache sie | Er fragte, was sie machen | Er fragte, wo sie mache # Konjunktiv I
היא שאלה כמה זמן זה לוקח = Sie fragte, wie lange es dauere | Sie fragte, wie lange dauere es | Sie fragte, wie lange es dauern | Sie fragte, wie viel es dauere # Konjunktiv I
הוא שאל מי שילם = Er fragte, wer bezahlt habe | Er fragte, wer habe bezahlt | Er fragte, wer bezahlt sei | Er fragte, wen bezahlt habe # Konjunktiv I
// --- Befehle ---
הוא אמר לה לבוא = Er sagte, sie solle kommen | Er sagte, sie solle zu kommen | Er sagte, sie sollen kommen | Er sagte, sie kommen solle # Konjunktiv I
היא אמרה לו לא לשכוח = Sie sagte, er solle es nicht vergessen | Sie sagte, er solle es nicht zu vergessen | Sie sagte, er es nicht vergessen solle | Sie sagte, er sollen es nicht vergessen # Konjunktiv I
המורה אמר לנו לשבת = Der Lehrer sagte, wir sollten uns setzen | Der Lehrer sagte, wir sollten sich setzen | Der Lehrer sagte, wir sollte uns setzen | Der Lehrer sagte, wir uns setzen sollten # Konjunktiv II (כי sollen = Indikativ)
הם אמרו לי לחכות בחוץ = Sie sagten, ich solle draußen warten | Sie sagten, ich solle draußen zu warten | Sie sagten, ich draußen warten solle | Sie sagten, ich sollen draußen warten # Konjunktiv I
הרופא אמר לי לא לעבוד השבוע = Der Arzt sagte, ich solle diese Woche nicht arbeiten | Der Arzt sagte, ich solle diese Woche nicht zu arbeiten | Der Arzt sagte, ich diese Woche nicht arbeiten solle | Der Arzt sagte, ich solle dieser Woche nicht arbeiten # Konjunktiv I

=== de-infinitive-clauses | משפטי מקור: um … zu, ohne … zu, statt … zu | Infinitivsätze: um … zu, ohne … zu, statt … zu
--- A
// --- zu + Infinitiv: trennbare und untrennbare Verben ---
לקום = aufzustehen | zu aufstehen | aufstehenzu | aufzusteht # zu + aufstehen
לאסוף (מישהו) = abzuholen | zu abholen | abholenzu | abzuholt # zu + abholen
לעשות קניות = einzukaufen | zu einkaufen | einkaufenzu | einzukauft # zu + einkaufen
להכיר (מישהו) = kennenzulernen | zu kennenlernen | kennzulernen | kennenlernenzu # zu + kennenlernen
להחליף רכבת = umzusteigen | zu umsteigen | umsteigenzu | umzusteigt # zu + umsteigen
לחזור = zurückzukommen | zu zurückkommen | zurückkommenzu | zurückzukommt # zu + zurückkommen
להתכונן = sich vorzubereiten | sich zu vorbereiten | zu sich vorbereiten | sich vorbereitenzu # zu + sich vorbereiten
לספר = zu erzählen | erzuzählen | zu erzählt | erzählenzu # zu + erzählen
// --- Verb + zu + Infinitiv ---
הוא מבטיח לעזור = Er verspricht zu helfen | Er verspricht helfen | Er verspricht um zu helfen | Er verspricht zu hilft # versprechen
אני מתכנן לנסוע לאוסטריה = Ich habe vor, nach Österreich zu fahren | Ich habe vor, nach Österreich fahren | Ich vorhabe, nach Österreich zu fahren | Ich habe vor, zu nach Österreich fahren # vorhaben || אני מתכננת לנסוע לאוסטריה =
היא החליטה ללמוד רפואה = Sie hat beschlossen, Medizin zu studieren | Sie hat beschlossen, Medizin studieren | Sie hat beschlossen, zu Medizin studieren | Sie ist beschlossen, Medizin zu studieren # beschließen
שכחתי להתקשר אליה = Ich habe vergessen, sie anzurufen | Ich habe vergessen, sie zu anrufen | Ich habe vergessen, ihr anzurufen | Ich habe vergessen, sie anrufen # vergessen
הוא התחיל לעשן = Er hat angefangen zu rauchen | Er hat angefangen rauchen | Er hat angefangen zu geraucht | Er ist angefangen zu rauchen # anfangen
היא הפסיקה לעבוד = Sie hat aufgehört zu arbeiten | Sie hat aufgehört arbeiten | Sie ist aufgehört zu arbeiten | Sie hat aufgehört zu gearbeitet # aufhören
אני מקווה לראות אותך בקרוב = Ich hoffe, dich bald zu sehen | Ich hoffe, dich bald sehen | Ich hoffe, dir bald zu sehen | Ich hoffe, zu dich bald sehen # hoffen
אין לי חשק לעשות קניות = Ich habe keine Lust einzukaufen | Ich habe keine Lust zu einkaufen | Ich habe keine Lust einkaufen | Ich habe keine Lust einkaufenzu # Lust haben
יש לך חשק לבוא איתנו? = Hast du Lust mitzukommen? | Hast du Lust zu mitkommen? | Hast du Lust mitkommen? | Hast du Lust mitzukommst? # Lust haben
הוא ניסה לפתוח את הדלת = Er hat versucht, die Tür aufzumachen | Er hat versucht, die Tür zu aufmachen | Er hat versucht, die Tür aufmachen | Er ist versucht, die Tür aufzumachen # versuchen
ביקשתי ממנו לחכות = Ich habe ihn gebeten zu warten | Ich habe ihm gebeten zu warten | Ich habe ihn gebeten warten | Ich habe ihn gebitten zu warten # bitten
היא אסרה עליו לעשן = Sie hat ihm verboten zu rauchen | Sie hat ihn verboten zu rauchen | Sie hat ihm verboten rauchen | Sie hat ihm verbietet zu rauchen # verbieten
אני ממליץ לך לקחת את הרכבת = Ich empfehle dir, den Zug zu nehmen | Ich empfehle dich, den Zug zu nehmen | Ich empfehle dir, den Zug nehmen | Ich empfehle dir, zu den Zug nehmen # empfehlen || אני ממליצה לך לקחת את הרכבת =
הוא הציע לי לבוא איתו = Er hat mir vorgeschlagen mitzukommen | Er hat mich vorgeschlagen mitzukommen | Er hat mir vorgeschlagen zu mitkommen | Er hat mir vorgeschlägt mitzukommen # vorschlagen
אל תשכח לנעול את הדלת! = Vergiss nicht, die Tür abzuschließen! | Vergiss nicht, die Tür zu abschließen! | Vergiss nicht, die Tür abschließen! | Vergesse nicht, die Tür abzuschließen! # vergessen
// --- Es ist …, … zu …; Angst, Zeit ---
קשה לי לקום מוקדם = Es fällt mir schwer, früh aufzustehen | Es fällt mich schwer, früh aufzustehen | Es fällt mir schwer, früh zu aufstehen | Es fällt mir schwer, früh aufstehen
אסור לעשן בבניין = Es ist verboten, im Gebäude zu rauchen | Es ist verboten, im Gebäude rauchen | Es ist verboten, zu im Gebäude rauchen | Es ist verbietet, im Gebäude zu rauchen
אני מפחד לטוס = Ich habe Angst zu fliegen | Ich habe Angst fliegen | Ich habe Angst um zu fliegen | Ich habe Angst zu fliege || אני מפחדת לטוס =
נעים להכיר אותך = Es freut mich, dich kennenzulernen | Es freut mich, dich zu kennenlernen | Es freut mir, dich kennenzulernen | Es freut mich, dich kennenlernen
זה לא קל למצוא דירה בברלין = Es ist nicht leicht, in Berlin eine Wohnung zu finden | Es ist nicht leicht, in Berlin eine Wohnung finden | Es ist nicht leicht, zu in Berlin eine Wohnung finden | Es ist nicht leicht, in Berlin eine Wohnung zu findet
זה היה נחמד מצדך לעזור לי = Es war nett von dir, mir zu helfen | Es war nett von dir, mich zu helfen | Es war nett von dir, mir helfen | Es war nett von dich, mir zu helfen
// --- um … zu ---
אני לומד גרמנית כדי לעבוד בגרמניה = Ich lerne Deutsch, um in Deutschland zu arbeiten | Ich lerne Deutsch, um in Deutschland arbeiten | Ich lerne Deutsch, für in Deutschland zu arbeiten | Ich lerne Deutsch, um zu in Deutschland arbeiten || אני לומדת גרמנית כדי לעבוד בגרמניה =
היא קמה מוקדם כדי לעשות ספורט = Sie steht früh auf, um Sport zu machen | Sie steht früh auf, um Sport machen | Sie steht früh auf, für Sport zu machen | Sie steht früh auf, damit Sport zu machen
הוא חוסך כסף כדי לקנות מכונית = Er spart Geld, um ein Auto zu kaufen | Er spart Geld, um ein Auto kaufen | Er spart Geld, für ein Auto zu kaufen | Er spart Geld, um zu ein Auto kaufen
נסענו לשדה התעופה כדי לאסוף את סבתא = Wir sind zum Flughafen gefahren, um Oma abzuholen | Wir sind zum Flughafen gefahren, um Oma zu abholen | Wir sind zum Flughafen gefahren, um Oma abholen | Wir sind zum Flughafen gefahren, für Oma abzuholen
// --- ohne … zu ---
הוא הלך בלי להיפרד = Er ist gegangen, ohne sich zu verabschieden | Er ist gegangen, ohne zu sich verabschieden | Er ist gegangen, ohne sich verabschieden | Er ist gegangen, ohne sich zu verabschiedet
היא חצתה את הכביש בלי להסתכל = Sie ist über die Straße gegangen, ohne zu schauen | Sie ist über die Straße gegangen, ohne schauen | Sie ist über die Straße gegangen, ohne zu geschaut | Sie ist über die Straße gegangen, zu ohne schauen
אל תצא לדרך בלי לאכול ארוחת בוקר! = Fahr nicht los, ohne zu frühstücken! | Fahr nicht los, ohne frühstücken! | Fahr nicht los, ohne zu gefrühstückt! | Fahr nicht los, zu ohne frühstücken!
// --- statt … zu ---
במקום ללמוד, הוא משחק = Statt zu lernen, spielt er | Statt zu lernen, er spielt | Statt lernen, spielt er | Für zu lernen, spielt er
היא צופה בטלוויזיה במקום לעשות שיעורי בית = Sie sieht fern, statt Hausaufgaben zu machen | Sie sieht fern, statt Hausaufgaben machen | Sie sieht fern, statt zu Hausaufgaben machen | Sie sieht fern, statt Hausaufgaben zu macht
במקום לנסוע ברכב, סע באופניים! = Statt mit dem Auto zu fahren, fahr mit dem Fahrrad! | Statt mit dem Auto fahren, fahr mit dem Fahrrad! | Statt mit dem Auto zu fahren, du fährst mit dem Fahrrad! | Statt zu mit dem Auto fahren, fahr mit dem Fahrrad!
במקום להתקשר, הוא שלח הודעה = Statt anzurufen, hat er eine Nachricht geschickt | Statt zu anrufen, hat er eine Nachricht geschickt | Statt anzurufen, er hat eine Nachricht geschickt | Statt anrufen, hat er eine Nachricht geschickt
// --- um … zu oder damit? ---
אני עובד כדי להרוויח כסף = Ich arbeite, um Geld zu verdienen | Ich arbeite, damit Geld zu verdienen | Ich arbeite, damit ich Geld zu verdiene | Ich arbeite, um Geld verdienen || אני עובדת כדי להרוויח כסף =
אני מדבר לאט כדי שהילדים יבינו אותי = Ich spreche langsam, damit die Kinder mich verstehen | Ich spreche langsam, um die Kinder mich zu verstehen | Ich spreche langsam, damit die Kinder verstehen mich | Ich spreche langsam, damit die Kinder mich zu verstehen || אני מדברת לאט כדי שהילדים יבינו אותי =
היא נותנת לו כסף כדי שהוא יקנה לחם = Sie gibt ihm Geld, damit er Brot kauft | Sie gibt ihm Geld, um er Brot zu kaufen | Sie gibt ihm Geld, damit er kauft Brot | Sie gibt ihm Geld, damit er Brot zu kaufen
אני רושם את זה כדי לא לשכוח = Ich schreibe das auf, um es nicht zu vergessen | Ich schreibe das auf, um es zu nicht vergessen | Ich schreibe das auf, um es nicht vergessen | Ich schreibe das auf, damit es nicht zu vergessen || אני רושמת את זה כדי לא לשכוח =
הוא שם את הטלפון בתיק כדי שאף אחד לא יגנוב אותו = Er steckt das Handy in die Tasche, damit es niemand stiehlt | Er steckt das Handy in die Tasche, um es niemand zu stehlen | Er steckt das Handy in die Tasche, damit es niemand stehlt | Er steckt das Handy in die Tasche, damit stiehlt es niemand
// --- brauchen nicht zu, haben zu, sein zu ---
אתה לא צריך לבוא = Du brauchst nicht zu kommen | Du brauchst nicht zu kommst | Du brauchst zu nicht kommen | Du brauchst nicht um zu kommen
יש לי הרבה מה לעשות = Ich habe viel zu tun | Ich habe viel tun | Ich habe viel zu tue | Ich habe viel um zu tun
אי אפשר להבין את זה = Das ist nicht zu verstehen | Das ist nicht verstehen | Das ist nicht zu verstanden | Das ist nicht um zu verstehen
--- B
הוא נסע לברלין כדי לבקר את סבא וסבתא שלו = Er ist nach Berlin gefahren, um seine Großeltern zu besuchen | Er ist nach Berlin gefahren, um seinen Großeltern zu besuchen | Er ist nach Berlin gefahren, um seine Großeltern besuchen | Er ist nach Berlin gefahren, für seine Großeltern zu besuchen
אני מצטער שאיחרתי = Es tut mir leid, zu spät gekommen zu sein | Es tut mir leid, zu spät gekommen zu haben | Es tut mir leid, zu spät zu gekommen sein | Es tut mich leid, zu spät gekommen zu sein || אני מצטערת שאיחרתי =
הוא טוען שהוא ראה את הגנב = Er behauptet, den Dieb gesehen zu haben | Er behauptet, den Dieb gesehen zu sein | Er behauptet, den Dieb zu gesehen haben | Er behauptet, der Dieb gesehen zu haben
אני לא אוהב שמפריעים לי = Ich mag es nicht, gestört zu werden | Ich mag es nicht, gestört zu worden | Ich mag es nicht, zu gestört werden | Ich mag es nicht, gestört werden || אני לא אוהבת שמפריעים לי =
התחלתי להתעניין במוזיקה = Ich habe angefangen, mich für Musik zu interessieren | Ich habe angefangen, mich für Musik interessieren | Ich habe angefangen, mir für Musik zu interessieren | Ich habe angefangen, mich an Musik zu interessieren
אל תשכח להתקשר לאמא שלך! = Vergiss nicht, deine Mutter anzurufen! | Vergiss nicht, deiner Mutter anzurufen! | Vergiss nicht, deine Mutter zu anrufen! | Vergiss nicht, deine Mutter anrufen!
הוא עבר לעיר גדולה יותר כדי למצוא עבודה טובה יותר = Er ist in eine größere Stadt gezogen, um eine bessere Arbeit zu finden | Er ist in einer größeren Stadt gezogen, um eine bessere Arbeit zu finden | Er ist in eine größere Stadt gezogen, um eine bessere Arbeit finden | Er ist in eine größere Stadt gezogen, um eine besser Arbeit zu finden
במקום לחכות לאוטובוס, הלכנו ברגל = Statt auf den Bus zu warten, sind wir zu Fuß gegangen | Statt auf den Bus warten, sind wir zu Fuß gegangen | Statt auf dem Bus zu warten, sind wir zu Fuß gegangen | Statt auf den Bus zu warten, wir sind zu Fuß gegangen
אני צריך ללכת = Ich muss gehen | Ich muss zu gehen | Ich muss gehe | Ich habe gehen || אני צריכה ללכת =
אני רוצה ללמוד לנגן בגיטרה = Ich möchte Gitarre spielen lernen | Ich möchte Gitarre zu spielen lernen | Ich möchte zu Gitarre spielen lernen | Ich möchte Gitarre spielen zu lernen
היא יצאה בלי לקחת מטרייה = Sie ist gegangen, ohne einen Regenschirm mitzunehmen | Sie ist gegangen, ohne einen Regenschirm zu mitnehmen | Sie ist gegangen, ohne einen Regenschirm mitnehmen | Sie ist gegangen, ohne ein Regenschirm mitzunehmen
קשה לי להירדם כשחם = Es fällt mir schwer einzuschlafen, wenn es heiß ist | Es fällt mir schwer zu einschlafen, wenn es heiß ist | Es fällt mir schwer einzuschlafen, wenn es ist heiß | Es fällt mich schwer einzuschlafen, wenn es heiß ist
הוא קנה פרחים כדי שאשתו תשמח = Er hat Blumen gekauft, damit seine Frau sich freut | Er hat Blumen gekauft, um seine Frau sich zu freuen | Er hat Blumen gekauft, damit seine Frau freut sich | Er hat Blumen gekauft, damit seine Frau ihr freut
הבטחתי לו לא לספר לאף אחד = Ich habe ihm versprochen, niemandem etwas zu sagen | Ich habe ihn versprochen, niemandem etwas zu sagen | Ich habe ihm versprochen, niemandem etwas sagen | Ich habe ihm versprochen, niemanden etwas zu sagen
מסוכן לשחות כאן = Es ist gefährlich, hier zu schwimmen | Es ist gefährlich, hier schwimmen | Es ist gefährlich, zu hier schwimmen | Es ist gefährlich, hier zu schwimmt
החלטנו לעבור לדירה חדשה = Wir haben beschlossen, in eine neue Wohnung umzuziehen | Wir haben beschlossen, in eine neue Wohnung zu umziehen | Wir haben beschlossen, in einer neuen Wohnung umzuziehen | Wir haben beschlossen, in eine neue Wohnung umziehen
הוא היה עייף מכדי לעבוד = Er war zu müde, um zu arbeiten | Er war zu müde, für zu arbeiten | Er war zu müde, um arbeiten | Er war so müde, um zu arbeiten
היא מבוגרת מספיק כדי לנסוע לבד = Sie ist alt genug, um allein zu fahren | Sie ist genug alt, um allein zu fahren | Sie ist alt genug, um allein fahren | Sie ist alt genug, für allein zu fahren
אני מקווה שלא הפרעתי = Ich hoffe, nicht gestört zu haben | Ich hoffe, nicht gestört zu sein | Ich hoffe, nicht zu gestört haben | Ich hoffe, nicht gestört haben
יש לי עוד הרבה מה ללמוד = Ich habe noch viel zu lernen | Ich habe noch viel lernen | Ich habe noch viel zu lerne | Ich habe noch viel um zu lernen
הוא ביקש מהמלצר להביא את החשבון = Er hat den Kellner gebeten, die Rechnung zu bringen | Er hat dem Kellner gebeten, die Rechnung zu bringen | Er hat den Kellner gebeten, die Rechnung bringen | Er hat den Kellner gebitten, die Rechnung zu bringen
כדאי לך להתחיל ללמוד עכשיו = Du solltest jetzt anfangen zu lernen | Du solltest jetzt anfangen lernen | Du solltest jetzt zu anfangen zu lernen | Du solltest jetzt anzufangen zu lernen
אני מחפש מישהו שיעזור לי לסחוב את הארגזים = Ich suche jemanden, der mir hilft, die Kisten zu tragen | Ich suche jemanden, der mir hilft, die Kisten tragen | Ich suche jemanden, den mir hilft, die Kisten zu tragen | Ich suche jemanden, der mich hilft, die Kisten zu tragen || אני מחפשת מישהו שיעזור לי לסחוב את הארגזים =
במקום לישון, הם דיברו כל הלילה = Statt zu schlafen, haben sie die ganze Nacht geredet | Statt zu schlafen, sie haben die ganze Nacht geredet | Statt schlafen, haben sie die ganze Nacht geredet | Statt zu schlafen, haben sie den ganzen Nacht geredet
הוא נכנס בלי לדפוק = Er ist hereingekommen, ohne anzuklopfen | Er ist hereingekommen, ohne zu anklopfen | Er ist hereingekommen, ohne anklopfen | Er ist hereingekommen, ohne anzuklopft
יש לך זמן לעזור לי? = Hast du Zeit, mir zu helfen? | Hast du Zeit, mich zu helfen? | Hast du Zeit, mir helfen? | Hast du Zeit, zu mir helfen?
היא מתביישת לשאול = Sie schämt sich zu fragen | Sie schämt ihr zu fragen | Sie schämt sich fragen | Sie schämt sich um zu fragen
אני שונא לחכות = Ich hasse es zu warten | Ich hasse es warten | Ich hasse es zu wartet | Ich hasse um zu warten || אני שונאת לחכות =
הוא הלך לבנק כדי לפתוח חשבון = Er ist zur Bank gegangen, um ein Konto zu eröffnen | Er ist zur Bank gegangen, um ein Konto eröffnen | Er ist zur Bank gegangen, für ein Konto zu eröffnen | Er ist zur Bank gegangen, um einen Konto zu eröffnen
שכחת לכבות את האור = Du hast vergessen, das Licht auszumachen | Du hast vergessen, das Licht zu ausmachen | Du hast vergessen, das Licht ausmachen | Du bist vergessen, das Licht auszumachen
הם עוזרים לנו לנקות את הבית = Sie helfen uns, das Haus zu putzen | Sie helfen uns, zu das Haus putzen | Sie helfen uns, das Haus zu putzt | Sie helfen uns, das Haus zu geputzt
נראה שהוא עייף = Er scheint müde zu sein | Er scheint müde sein | Er scheint zu müde sein | Er scheint müde zu ist
חשוב לי לדבר איתך = Es ist mir wichtig, mit dir zu sprechen | Es ist mir wichtig, mit dich zu sprechen | Es ist mir wichtig, mit dir sprechen | Es ist mich wichtig, mit dir zu sprechen
הוא התחיל לעבוד כאן לפני שנה = Er hat vor einem Jahr angefangen, hier zu arbeiten | Er hat vor einem Jahr angefangen, hier arbeiten | Er hat vor einen Jahr angefangen, hier zu arbeiten | Er hat vor einem Jahr angefangen, hier zu gearbeitet
אני ממליץ לך לא לקנות את המכונית הישנה = Ich rate dir, das alte Auto nicht zu kaufen | Ich rate dich, das alte Auto nicht zu kaufen | Ich rate dir, das alte Auto zu nicht kaufen | Ich rate dir, das alten Auto nicht zu kaufen || אני ממליצה לך לא לקנות את המכונית הישנה =
היא הבטיחה לי לבוא מחר = Sie hat mir versprochen, morgen zu kommen | Sie hat mich versprochen, morgen zu kommen | Sie hat mir versprochen, morgen kommen | Sie hat mir versprochen, zu morgen kommen
אסור לעשן כאן = Es ist verboten, hier zu rauchen | Es ist verboten, hier rauchen | Es ist verboten, zu hier rauchen | Es ist verbieten, hier zu rauchen

--- C
// --- zu + Infinitiv: trennbare Verben ---
להתקשר = anzurufen | zu anrufen | anrufenzu | anzuruft # zu + anrufen
לכבות = auszumachen | zu ausmachen | ausmachenzu | auszumacht # zu + ausmachen
לנעול = abzuschließen | zu abschließen | abschließenzu | abzuschließt # zu + abschließen
לסדר = aufzuräumen | zu aufräumen | aufräumenzu | aufzuräumt # zu + aufräumen
לקחת איתי = mitzunehmen | zu mitnehmen | mitnehmenzu | mitzunimmt # zu + mitnehmen
לרדת (מהאוטובוס) = auszusteigen | zu aussteigen | aussteigenzu | auszusteigt # zu + aussteigen
לעלות (לאוטובוס) = einzusteigen | zu einsteigen | einsteigenzu | einzusteigt # zu + einsteigen
להתלבש = sich anzuziehen | sich zu anziehen | zu sich anziehen | sich anzuzieht # zu + sich anziehen
להציג את עצמי = mich vorzustellen | mich zu vorstellen | zu mich vorstellen | mich vorstellenzu # zu + sich vorstellen
לנוח = sich auszuruhen | sich zu ausruhen | zu sich ausruhen | sich auszuruht # zu + sich ausruhen
// --- zu + Infinitiv: untrennbare Verben und -ieren ---
לשלם = zu bezahlen | bezuzahlen | zu bezahlt | bezahlenzu # zu + bezahlen
לשכוח = zu vergessen | verzugessen | zu vergesst | vergessenzu # zu + vergessen
להסביר = zu erklären | erzuklären | zu erklärt | erklärenzu # zu + erklären
לתקן = zu reparieren | reparierenzu | zu repariert | zureparieren # zu + reparieren
למכור = zu verkaufen | verzukaufen | zu verkauft | verkaufenzu # zu + verkaufen
לקבל = zu bekommen | bezukommen | zu bekommt | bekommenzu # zu + bekommen
// --- um … zu: alle Personen ---
אני בא כדי לעזור = Ich komme, um zu helfen | Ich komme, um helfen | Ich komme, für zu helfen | Ich komme, um zu helfe || אני באה כדי לעזור =
אתה בא כדי לעזור = Du kommst, um zu helfen | Du kommst, um zu hilfst | Du kommst, für zu helfen | Du kommst, um helfen
הוא קם מוקדם כדי ללמוד = Er steht früh auf, um zu lernen | Er steht früh auf, um lernen | Er steht früh auf, für zu lernen | Er steht früh auf, um zu lernt
היא חוסכת כדי לטייל = Sie spart, um zu reisen | Sie spart, um reisen | Sie spart, für zu reisen | Sie spart, um zu reist
אנחנו נוסעים לעיר כדי לעשות קניות = Wir fahren in die Stadt, um einzukaufen | Wir fahren in die Stadt, um zu einkaufen | Wir fahren in die Stadt, um einkaufen | Wir fahren in der Stadt, um einzukaufen || אנחנו נוסעות לעיר כדי לעשות קניות =
אתם באים כדי לראות את התינוק? = Kommt ihr, um das Baby zu sehen? | Kommt ihr, um das Baby sehen? | Kommt ihr, um zu das Baby sehen? | Kommt ihr, für das Baby zu sehen?
הם מתקשרים כדי להזמין אותנו = Sie rufen an, um uns einzuladen | Sie rufen an, um uns zu einladen | Sie rufen an, um uns einladen | Sie rufen an, um unser einzuladen
אתה (בנימוס) צריך את הדרכון כדי לטוס = Sie brauchen den Pass, um zu fliegen | Sie brauchen den Pass, um fliegen | Sie brauchen den Pass, für zu fliegen | Sie brauchen den Pass, um zu fliegt
// --- ohne … zu ---
בלי לשאול = ohne zu fragen | ohne fragen | zu ohne fragen | ohne zu fragt
בלי לחשוב = ohne nachzudenken | ohne zu nachdenken | ohne nachdenken | ohne nachzudenkt
בלי להתקשר = ohne anzurufen | ohne zu anrufen | ohne anrufen | ohne anzuruft
הוא אוכל בלי לדבר = Er isst, ohne zu sprechen | Er isst, ohne sprechen | Er isst, ohne zu spricht | Er isst, zu ohne sprechen
היא נכנסה בלי להגיד שלום = Sie kam herein, ohne Hallo zu sagen | Sie kam herein, ohne Hallo sagen | Sie kam herein, ohne zu Hallo sagen | Sie kam herein, ohne Hallo zu sagt
הם יצאו בלי לשלם = Sie sind gegangen, ohne zu bezahlen | Sie sind gegangen, ohne bezahlen | Sie sind gegangen, ohne zu bezahlt | Sie sind gegangen, ohne bezuzahlen
// --- statt … zu ---
במקום לעבוד = statt zu arbeiten | statt arbeiten | zu statt arbeiten | statt zu arbeitet
במקום להתלונן = statt sich zu beschweren | statt zu sich beschweren | statt sich beschweren | statt sich zu beschwert
במקום לבשל, הזמנו פיצה = Statt zu kochen, haben wir Pizza bestellt | Statt zu kochen, wir haben Pizza bestellt | Statt kochen, haben wir Pizza bestellt | Statt zu kochen, haben wir Pizza gebestellt
במקום לנוח, הוא עובד = Statt sich auszuruhen, arbeitet er | Statt sich auszuruhen, er arbeitet | Statt sich zu ausruhen, arbeitet er | Statt ihn auszuruhen, arbeitet er
// --- damit: alle Personen ---
כדי שאתה תבין = damit du verstehst | damit du verstehen | damit verstehst du | um du zu verstehen
כדי שהוא יבוא = damit er kommt | damit er kommen | damit kommt er | um er zu kommen
כדי שנוכל לישון = damit wir schlafen können | damit wir können schlafen | damit können wir schlafen | um wir schlafen zu können
כדי שתמצאו את הדרך = damit ihr den Weg findet | damit ihr findet den Weg | damit ihr den Weg finden | um ihr den Weg zu finden
כדי שהם לא ישכחו = damit sie es nicht vergessen | damit sie es vergessen nicht | damit sie es nicht zu vergessen | um sie es nicht zu vergessen
כדי שתהיה (בנימוס) מרוצה = damit Sie zufrieden sind | damit Sie sind zufrieden | damit Sie zufrieden seid | um Sie zufrieden zu sein
אני מסביר שוב כדי שכולם יבינו = Ich erkläre es noch einmal, damit alle es verstehen | Ich erkläre es noch einmal, damit alle verstehen es | Ich erkläre es noch einmal, um alle es zu verstehen | Ich erkläre es noch einmal, damit alle es zu verstehen || אני מסבירה שוב כדי שכולם יבינו =
// --- um … zu oder damit? ---
אני הולך לרופא כדי להבריא = Ich gehe zum Arzt, um gesund zu werden | Ich gehe zum Arzt, damit gesund zu werden | Ich gehe zum Arzt, um gesund werden | Ich gehe zum Arzt, für gesund zu werden || אני הולכת לרופא כדי להבריא =
אני לוקח את הילד לרופא כדי שהוא יבריא = Ich bringe das Kind zum Arzt, damit es gesund wird | Ich bringe das Kind zum Arzt, um es gesund zu werden | Ich bringe das Kind zum Arzt, damit es wird gesund | Ich bringe das Kind zum Arzt, damit es gesund zu werden || אני לוקחת את הילד לרופא כדי שהוא יבריא =
היא סוגרת את החלון כדי לא להתקרר = Sie macht das Fenster zu, um sich nicht zu erkälten | Sie macht das Fenster zu, um sich zu nicht erkälten | Sie macht das Fenster zu, um ihr nicht zu erkälten | Sie macht das Fenster zu, damit sich nicht zu erkälten
היא סוגרת את החלון כדי שהתינוק לא יתקרר = Sie macht das Fenster zu, damit sich das Baby nicht erkältet | Sie macht das Fenster zu, um sich das Baby nicht zu erkälten | Sie macht das Fenster zu, damit sich das Baby erkältet nicht | Sie macht das Fenster zu, damit sich das Baby nicht zu erkälten
// --- Verben mit zu: verschiedene Personen ---
אתה מנסה לישון = Du versuchst zu schlafen | Du versuchst schlafen | Du versuchst zu schläfst | Du zu versuchst schlafen
היא שכחה לקנות חלב = Sie hat vergessen, Milch zu kaufen | Sie hat vergessen, Milch kaufen | Sie ist vergessen, Milch zu kaufen | Sie hat vergessen, Milch zu gekauft
אנחנו מתחילים לבשל = Wir fangen an zu kochen | Wir fangen an kochen | Wir anfangen zu kochen | Wir fangen an zu kocht || אנחנו מתחילות לבשל =
אתם מפסיקים לדבר? = Hört ihr auf zu reden? | Hört ihr auf reden? | Aufhört ihr zu reden? | Hört ihr auf zu redet?
הם מקווים לנצח = Sie hoffen zu gewinnen | Sie hoffen gewinnen | Sie hoffen zu gewinnt | Sie hoffen um zu gewinnen
היא מבטיחה לבוא בזמן = Sie verspricht, pünktlich zu kommen | Sie verspricht, pünktlich kommen | Sie verspricht, zu pünktlich kommen | Sie verspricht, pünktlich zu kommt
יש לנו חשק לצאת = Wir haben Lust auszugehen | Wir haben Lust zu ausgehen | Wir haben Lust ausgehen | Wir haben Lust auszugeht
אתה (בנימוס) מתכנן להישאר? = Haben Sie vor zu bleiben? | Haben Sie vor bleiben? | Vorhaben Sie zu bleiben? | Haben Sie zu vor bleiben?
הוא החליט לעבור דירה = Er hat sich entschieden umzuziehen | Er hat sich entschieden zu umziehen | Er hat ihn entschieden umzuziehen | Er hat sich entschieden umziehen
// --- reflexive Verben mit zu ---
אל תשכח להתקשר! = Vergiss nicht anzurufen! | Vergiss nicht zu anrufen! | Vergiss nicht anrufen! | Vergiss nicht anzuruf!
הוא מנסה להתרכז = Er versucht, sich zu konzentrieren | Er versucht, zu sich konzentrieren | Er versucht, ihn zu konzentrieren | Er versucht, sich konzentrieren
אין לי זמן להתקלח = Ich habe keine Zeit, mich zu duschen | Ich habe keine Zeit, mir zu duschen | Ich habe keine Zeit, zu mich duschen | Ich habe keine Zeit, sich zu duschen
אנחנו מנסים להירגע = Wir versuchen, uns zu beruhigen | Wir versuchen, sich zu beruhigen | Wir versuchen, zu uns beruhigen | Wir versuchen, uns beruhigen || אנחנו מנסות להירגע =
// --- Modalverben: ohne zu ---
אני יכול לבוא = Ich kann kommen | Ich kann zu kommen | Ich kann komme | Ich kann um zu kommen || אני יכולה לבוא =
הוא רוצה ללמוד גרמנית = Er will Deutsch lernen | Er will Deutsch zu lernen | Er will zu Deutsch lernen | Er will Deutsch lernt
אנחנו צריכים לקום מוקדם = Wir müssen früh aufstehen | Wir müssen früh aufzustehen | Wir müssen früh stehen auf | Wir müssen früh zu aufstehen || אנחנו צריכות לקום מוקדם =
// --- Es ist … zu ---
קשה להבין אותו = Es ist schwer, ihn zu verstehen | Es ist schwer, ihn verstehen | Es ist schwer, ihm zu verstehen | Es ist schwer, zu ihn verstehen
כיף לבשל ביחד = Es macht Spaß, zusammen zu kochen | Es macht Spaß, zusammen kochen | Es macht Spaß, zu zusammen kochen | Es macht Spaß, zusammen zu kocht
חשוב להגיע בזמן = Es ist wichtig, pünktlich anzukommen | Es ist wichtig, pünktlich zu ankommen | Es ist wichtig, pünktlich ankommen | Es ist wichtig, anzukommen pünktlich
// --- haben zu, sein zu, brauchen nicht zu ---
אין לי מה לאכול = Ich habe nichts zu essen | Ich habe nichts essen | Ich habe nichts zu esse | Ich habe nichts um zu essen
יש לנו הרבה מה לספר = Wir haben viel zu erzählen | Wir haben viel erzählen | Wir haben viel zu erzählt | Wir haben viel um zu erzählen
אי אפשר לתקן את זה = Das ist nicht zu reparieren | Das ist nicht reparieren | Das ist nicht zu repariert | Das ist nicht um zu reparieren
אי אפשר לראות אותו = Er ist nicht zu sehen | Er ist nicht sehen | Er ist nicht zu gesehen | Er ist nicht um zu sehen
הוא לא צריך לעבוד היום = Er braucht heute nicht zu arbeiten | Er braucht heute nicht zu arbeitet | Er braucht heute zu nicht arbeiten | Er braucht heute nicht um zu arbeiten
אתם לא צריכים לחכות = Ihr braucht nicht zu warten | Ihr braucht nicht zu wartet | Ihr braucht zu nicht warten | Ihr brauchen nicht zu warten
// --- zu … um zu, genug … um zu ---
הוא צעיר מכדי לנהוג = Er ist zu jung, um Auto zu fahren | Er ist zu jung, um Auto fahren | Er ist zu jung, für Auto zu fahren | Er ist so jung, um Auto zu fahren
יש לנו מספיק זמן כדי לאכול = Wir haben genug Zeit, um zu essen | Wir haben genug Zeit, um essen | Wir haben genug Zeit, für zu essen | Wir haben Zeit genug, um zu esst

=== de-adjective-no-article | שם תואר בלי יידוע, ושם תואר כשם עצם (der Bekannte) | Adjektive ohne Artikel und Adjektive als Nomen
--- A
// --- Nominativ: -er, -e, -es, Plural -e ---
קפה קר = kalter Kaffee | kalte Kaffee | kaltes Kaffee | kalten Kaffee
חלב טרי = frische Milch | frischer Milch | frisches Milch | frischen Milch
מים חמימים = warmes Wasser | warme Wasser | warmer Wasser | warmen Wasser
אנשים נחמדים = nette Leute | netten Leute | netter Leute | nettes Leute
יין אדום = roter Wein | rote Wein | rotes Wein | roten Wein
פטר היקר (במכתב) = Lieber Peter | Liebe Peter | Liebes Peter | Lieben Peter
אנה היקרה (במכתב) = Liebe Anna | Lieber Anna | Liebes Anna | Lieben Anna
גבירותיי ורבותיי (במכתב רשמי) = Sehr geehrte Damen und Herren | Sehr geehrten Damen und Herren | Sehr geehrter Damen und Herren | Sehr geehrtes Damen und Herren
// --- Akkusativ: -en, -e, -es, -e ---
אני שותה קפה שחור = Ich trinke schwarzen Kaffee | Ich trinke schwarzer Kaffee | Ich trinke schwarze Kaffee | Ich trinke schwarzes Kaffee
הוא אוכל גבינה צרפתית = Er isst französischen Käse | Er isst französischer Käse | Er isst französische Käse | Er isst französisches Käse
יש לנו מזג אוויר נהדר = Wir haben herrliches Wetter | Wir haben herrlicher Wetter | Wir haben herrliche Wetter | Wir haben herrlichen Wetter
אנחנו מחפשים עובדים חדשים = Wir suchen neue Mitarbeiter | Wir suchen neuen Mitarbeiter | Wir suchen neuer Mitarbeiter | Wir suchen neues Mitarbeiter || אנחנו מחפשות עובדים חדשים =
היא אוהבת מוזיקה קלאסית = Sie mag klassische Musik | Sie mag klassischer Musik | Sie mag klassisches Musik | Sie mag klassischen Musik
// --- Dativ: -em, -er, -em, -en ---
עם לחם טרי = mit frischem Brot | mit frischen Brot | mit frisches Brot | mit frischer Brot
עם חלב חם = mit warmer Milch | mit warmem Milch | mit warme Milch | mit warmen Milch
בעניין רב = mit großem Interesse | mit großen Interesse | mit großes Interesse | mit großer Interesse
עם אנשים נחמדים = mit netten Leuten | mit nette Leute | mit netten Leute | mit netter Leuten
בשמחה רבה = mit großer Freude | mit großem Freude | mit große Freude | mit großen Freude
// --- feste Ausdrücke ---
בתיאבון! = Guten Appetit! | Gute Appetit! | Guter Appetit! | Gutes Appetit!
תודה רבה! = Vielen Dank! | Viele Dank! | Vieler Dank! | Vielem Dank!
מזל טוב! (ליום הולדת) = Herzlichen Glückwunsch! | Herzliche Glückwunsch! | Herzlicher Glückwunsch! | Herzliches Glückwunsch!
דרישות שלום חמות (בסוף מכתב) = Liebe Grüße | Lieben Grüße | Lieber Grüße | Liebes Grüße
בברכה (רשמי, בסוף מכתב) = Mit freundlichen Grüßen | Mit freundliche Grüßen | Mit freundlichen Grüße | Mit freundlicher Grüßen
נסיעה טובה! = Gute Reise! | Guten Reise! | Guter Reise! | Gutes Reise!
סוף שבוע נעים! = Schönes Wochenende! | Schöne Wochenende! | Schöner Wochenende! | Schönen Wochenende!
// --- Genitiv: -en (+s), -er ---
הצבע של יין אדום = die Farbe roten Weins | die Farbe roter Weins | die Farbe rotes Weins | die Farbe rotem Weins
בגלל גשם חזק = wegen starken Regens | wegen starker Regens | wegen starkes Regens | wegen starkem Regens
למרות מזג אוויר רע = trotz schlechten Wetters | trotz schlechtes Wetters | trotz schlechtem Wetters | trotz schlechter Wetters
המחיר של מזון טרי = der Preis frischer Lebensmittel | der Preis frischen Lebensmittel | der Preis frische Lebensmittel | der Preis frisches Lebensmittel
במהלך שיחות ארוכות = während langer Gespräche | während lange Gespräche | während langen Gespräche | während langer Gesprächen
// --- nach Zahlen, viele, einige — und nach alle ---
שני כלבים גדולים = zwei große Hunde | zwei großen Hunde | zwei großer Hunde | zwei großes Hunde
הרבה אנשים נחמדים = viele nette Leute | viele netten Leute | vielen netten Leute | viele netter Leute
עם הרבה חברים טובים = mit vielen guten Freunden | mit viele gute Freunde | mit vielen gute Freunden | mit vielen guten Freunde
כמה שאלות חשובות = einige wichtige Fragen | einige wichtigen Fragen | einigen wichtigen Fragen | einige wichtiger Fragen
כל האנשים הנחמדים = alle netten Leute | alle nette Leute | allen netten Leute | alle netter Leute
// --- etwas Neues, nichts Gutes, alles Gute ---
משהו חדש = etwas Neues | etwas Neue | etwas Neuer | etwas Neuen
שום דבר טוב = nichts Gutes | nichts Gute | nichts Guter | nichts Guten
משהו מעניין = etwas Interessantes | etwas Interessante | etwas Interessanter | etwas Interessanten
יש לך משהו קר לשתות? = Hast du etwas Kaltes zu trinken? | Hast du etwas Kalte zu trinken? | Hast du etwas Kalter zu trinken? | Hast du etwas Kaltes trinken?
הוא לא אמר שום דבר חדש = Er hat nichts Neues gesagt | Er hat nichts Neue gesagt | Er hat nichts Neuen gesagt | Er hat nicht Neues gesagt
כל טוב! = Alles Gute! | Alles Guten! | Alle Gute! | Alles Guter!
// --- Adjektive als Nomen ---
הזקן = der Alte | der Alter | der Alten | das Alte
מכר = ein Bekannter | ein Bekannte | ein Bekannten | eine Bekannter
המכר = der Bekannte | der Bekannter | der Bekannten | das Bekannte
מכרה = eine Bekannte | eine Bekannter | eine Bekannten | ein Bekannte
הגרמנים = die Deutschen | die Deutsche | die Deutscher | die Deutschern
הוא גרמני = Er ist Deutscher | Er ist Deutsche | Er ist Deutschen | Er ist ein Deutsche
אני גרמני = Ich bin Deutscher | Ich bin Deutsche | Ich bin Deutschen | Ich bin ein Deutsche || אני גרמנייה = Ich bin Deutsche | Ich bin Deutscher | Ich bin Deutschen | Ich bin eine Deutscher
המבוגרים = die Erwachsenen | die Erwachsene | die Erwachsener | die Erwachsenes
הרבה בני נוער גרים כאן = Hier wohnen viele Jugendliche | Hier wohnen viele Jugendlichen | Hier wohnen viele Jugendlicher | Hier wohnen vielen Jugendliche
הרופא עוזר לחולים = Der Arzt hilft den Kranken | Der Arzt hilft den Kranke | Der Arzt hilft die Kranken | Der Arzt hilft den Krankern
אני נפגש עם מכר = Ich treffe mich mit einem Bekannten | Ich treffe mich mit einem Bekannter | Ich treffe mich mit einem Bekannte | Ich treffe mich mit einen Bekannten || אני נפגשת עם מכר =
הקרובים שלי גרים בחו"ל = Meine Verwandten wohnen im Ausland | Meine Verwandte wohnen im Ausland | Meine Verwandter wohnen im Ausland | Meinen Verwandten wohnen im Ausland
הדבר הכי חשוב = das Wichtigste | das Wichtigstes | das Wichtigsten | die Wichtigstes
--- B
בבוקר אני שותה קפה חזק עם הרבה סוכר = Morgens trinke ich starken Kaffee mit viel Zucker | Morgens trinke ich starker Kaffee mit viel Zucker | Morgens ich trinke starken Kaffee mit viel Zucker | Morgens trinke ich starken Kaffee mit vielem Zucker
במסיבה הכרתי הרבה אנשים מעניינים = Auf der Party habe ich viele interessante Leute kennengelernt | Auf der Party habe ich vielen interessanten Leute kennengelernt | Auf der Party habe ich viele interessanten Leute kennengelernt | Auf der Party ich habe viele interessante Leute kennengelernt
הוא סיפר לנו משהו מצחיק = Er hat uns etwas Lustiges erzählt | Er hat uns etwas Lustige erzählt | Er hat uns etwas Lustigen erzählt | Er hat uns etwas Lustiges erzählen
המבוגרים דיברו והילדים שיחקו = Die Erwachsenen redeten, und die Kinder spielten | Die Erwachsene redeten, und die Kinder spielten | Die Erwachsenen redeten, und spielten die Kinder | Die Erwachsener redeten, und die Kinder spielten
החבר שלי התחתן עם גרמנייה = Mein Freund hat eine Deutsche geheiratet | Mein Freund hat eine Deutscher geheiratet | Mein Freund hat ein Deutsche geheiratet | Mein Freund hat eine Deutschen geheiratet
אני אוהב בירה קרה = Ich mag kaltes Bier | Ich mag kalte Bier | Ich mag kalter Bier | Ich mag kalten Bier || אני אוהבת בירה קרה =
הייתי רוצה כוס מים קרים = Ich hätte gern ein Glas kaltes Wasser | Ich hätte gern ein Glas kalter Wasser | Ich hätte gern ein Glas kaltem Wasser | Ich hätte gern ein Glas kalte Wasser
בגלל שלג כבד הטיסה בוטלה = Wegen starken Schneefalls wurde der Flug abgesagt | Wegen starker Schneefalls wurde der Flug abgesagt | Wegen starkem Schneefalls wurde der Flug abgesagt | Wegen starken Schneefalls der Flug wurde abgesagt
אנחנו מחפשים דירה עם מרפסת גדולה = Wir suchen eine Wohnung mit großem Balkon | Wir suchen eine Wohnung mit großen Balkon | Wir suchen eine Wohnung mit großer Balkon | Wir suchen eine Wohnung mit großes Balkon || אנחנו מחפשות דירה עם מרפסת גדולה =
הוא עוזר לאנשים זקנים = Er hilft alten Menschen | Er hilft alte Menschen | Er hilft alter Menschen | Er hilft altem Menschen
יש לי חדשות טובות בשבילך = Ich habe gute Nachrichten für dich | Ich habe guten Nachrichten für dich | Ich habe gute Nachrichten für dir | Ich habe guter Nachrichten für dich
הייתי רוצה לגור בבית עם גינה גדולה = Ich würde gern in einem Haus mit großem Garten wohnen | Ich würde gern in einem Haus mit großen Garten wohnen | Ich würde gern in ein Haus mit großem Garten wohnen | Ich würde gern in einem Haus mit großer Garten wohnen
הגרמנים שפגשתי היו מאוד נחמדים = Die Deutschen, die ich getroffen habe, waren sehr nett | Die Deutsche, die ich getroffen habe, waren sehr nett | Die Deutschen, denen ich getroffen habe, waren sehr nett | Die Deutschen, die ich getroffen habe, sehr nett waren
נתתי לחולה כוס מים = Ich habe dem Kranken ein Glas Wasser gegeben | Ich habe dem Kranke ein Glas Wasser gegeben | Ich habe dem Krankem ein Glas Wasser gegeben | Ich habe den Kranke ein Glas Wasser gegeben
קראתי בעיתון משהו מעניין על גרמניה = Ich habe in der Zeitung etwas Interessantes über Deutschland gelesen | Ich habe in der Zeitung etwas Interessante über Deutschland gelesen | Ich habe in die Zeitung etwas Interessantes über Deutschland gelesen | Ich habe in der Zeitung etwas Interessantes über Deutschland gelest
היא שותה רק מים קרים = Sie trinkt nur kaltes Wasser | Sie trinkt nur kalte Wasser | Sie trinkt nur kalter Wasser | Sie trinkt nur kalten Wasser
כבר שמעת משהו חדש? = Hast du schon etwas Neues gehört? | Hast du schon etwas Neue gehört? | Hast du schon etwas Neues gehören? | Bist du schon etwas Neues gehört?
אתמול פגשתי מכרה ותיקה = Gestern habe ich eine alte Bekannte getroffen | Gestern habe ich eine alte Bekannter getroffen | Gestern habe ich eine alten Bekannte getroffen | Gestern ich habe eine alte Bekannte getroffen
הוא גר אצל קרוב משפחה = Er wohnt bei einem Verwandten | Er wohnt bei einem Verwandter | Er wohnt bei einen Verwandten | Er wohnt bei einem Verwandte
מכר שלי עובד כאן = Ein Bekannter von mir arbeitet hier | Ein Bekannte von mir arbeitet hier | Ein Bekannten von mir arbeitet hier | Ein Bekannter von mich arbeitet hier
אני אוהב לאכול דגים טריים = Ich esse gern frischen Fisch | Ich esse gern frischer Fisch | Ich esse gern frische Fisch | Ich esse gern frisches Fisch || אני אוהבת לאכול דגים טריים =
גברת שמידט הנכבדה (במכתב) = Sehr geehrte Frau Schmidt | Sehr geehrter Frau Schmidt | Sehr geehrten Frau Schmidt | Sehr geehrtes Frau Schmidt
מר מילר הנכבד (במכתב) = Sehr geehrter Herr Müller | Sehr geehrte Herr Müller | Sehr geehrten Herr Müller | Sehr geehrtes Herr Müller
הבית נבנה מעץ ישן = Das Haus wurde aus altem Holz gebaut | Das Haus wurde aus alten Holz gebaut | Das Haus wurde aus altes Holz gebaut | Das Haus wurde aus altem Holz gebauen
הכי טוב זה לישון הרבה = Das Beste ist, viel zu schlafen | Das Besten ist, viel zu schlafen | Das Beste ist, viel schlafen | Der Beste ist, viel zu schlafen
קניתי נעליים חדשות וגרביים אדומים = Ich habe neue Schuhe und rote Socken gekauft | Ich habe neuen Schuhe und roten Socken gekauft | Ich habe neue Schuhe und roter Socken gekauft | Ich habe neues Schuhe und rotes Socken gekauft
שום דבר מיוחד לא קרה = Es ist nichts Besonderes passiert | Es ist nichts Besondere passiert | Es hat nichts Besonderes passiert | Es ist nichts Besonderen passiert
מבוגרים משלמים יותר מילדים = Erwachsene zahlen mehr als Kinder | Erwachsenen zahlen mehr als Kinder | Erwachsene zahlen mehr wie Kinder | Erwachsener zahlen mehr als Kinder
הזר שאל אותי איפה התחנה = Der Fremde fragte mich, wo der Bahnhof ist | Der Fremder fragte mich, wo der Bahnhof ist | Der Fremde fragte mir, wo der Bahnhof ist | Der Fremde fragte mich, wo ist der Bahnhof
חגים שמחים! = Frohe Feiertage! | Frohen Feiertage! | Froher Feiertage! | Frohes Feiertage!
שנה חדשה שמחה! = Frohes neues Jahr! | Frohe neue Jahr! | Froher neuer Jahr! | Frohes neue Jahr!
אני מעדיף יין לבן על יין אדום = Ich trinke lieber weißen als roten Wein | Ich trinke lieber weißer als roter Wein | Ich trinke lieber weißen wie roten Wein | Ich trinke lieber weiße als rote Wein || אני מעדיפה יין לבן על יין אדום =
בני הנוער של היום = die Jugendlichen von heute | die Jugendliche von heute | die Jugendlicher von heute | die Jugendlichern von heute
ביום חם כזה צריך לשתות הרבה מים = An so einem heißen Tag muss man viel Wasser trinken | An so einem heißem Tag muss man viel Wasser trinken | An so ein heißen Tag muss man viel Wasser trinken | An so einem heißen Tag man muss viel Wasser trinken
היא מכינה תה עם דבש ומים חמים = Sie macht Tee mit Honig und warmem Wasser | Sie macht Tee mit Honig und warmen Wasser | Sie macht Tee mit Honig und warmes Wasser | Sie macht Tee mit Honig und warmer Wasser
העובדים קיבלו משכורת גבוהה יותר = Die Angestellten haben ein höheres Gehalt bekommen | Die Angestellte haben ein höheres Gehalt bekommen | Die Angestellten haben ein höheren Gehalt bekommen | Die Angestellter haben ein höheres Gehalt bekommen
--- C
// --- Nominativ ---
יין טוב = guter Wein | gute Wein | gutes Wein | guten Wein
דג טרי = frischer Fisch | frische Fisch | frisches Fisch | frischen Fisch
גשם חזק = starker Regen | starke Regen | starkes Regen | starken Regen
תה שחור = schwarzer Tee | schwarze Tee | schwarzes Tee | schwarzen Tee
חלב קר = kalte Milch | kalter Milch | kaltes Milch | kalten Milch
אוויר צח = frische Luft | frischer Luft | frisches Luft | frischen Luft
מוזיקה טובה = gute Musik | guter Musik | gutes Musik | guten Musik
פירות טריים = frisches Obst | frische Obst | frischer Obst | frischen Obst
בירה קרה = kaltes Bier | kalte Bier | kalter Bier | kalten Bier
לחם רך = weiches Brot | weiche Brot | weicher Brot | weichen Brot
חברים טובים = gute Freunde | guten Freunde | guter Freunde | gutes Freunde
ביצים טריות = frische Eier | frischen Eier | frischer Eier | frisches Eier
ילדים קטנים = kleine Kinder | kleinen Kinder | kleiner Kinder | kleines Kinder
// --- Akkusativ ---
הוא שותה תה שחור = Er trinkt schwarzen Tee | Er trinkt schwarzer Tee | Er trinkt schwarze Tee | Er trinkt schwarzes Tee
אנחנו צריכים דג טרי = Wir brauchen frischen Fisch | Wir brauchen frischer Fisch | Wir brauchen frische Fisch | Wir brauchen frisches Fisch || אנחנו צריכות דג טרי =
אני אוכל סלט ירוק = Ich esse grünen Salat | Ich esse grüner Salat | Ich esse grüne Salat | Ich esse grünes Salat || אני אוכלת סלט ירוק =
הם שותים חלב קר = Sie trinken kalte Milch | Sie trinken kalter Milch | Sie trinken kaltes Milch | Sie trinken kalten Milch
היא שומעת מוזיקה רועשת = Sie hört laute Musik | Sie hört lauter Musik | Sie hört lautes Musik | Sie hört lauten Musik
אנחנו אוכלים פירות טריים = Wir essen frisches Obst | Wir essen frische Obst | Wir essen frischer Obst | Wir essen frischen Obst || אנחנו אוכלות פירות טריים =
הוא שותה בירה קרה = Er trinkt kaltes Bier | Er trinkt kalte Bier | Er trinkt kalter Bier | Er trinkt kalten Bier
יש לי חברים טובים = Ich habe gute Freunde | Ich habe guten Freunde | Ich habe guter Freunde | Ich habe gutes Freunde
היא קונה ביצים טריות = Sie kauft frische Eier | Sie kauft frischen Eier | Sie kauft frischer Eier | Sie kauft frisches Eier
// --- Dativ ---
עם תה חם = mit heißem Tee | mit heißen Tee | mit heißer Tee | mit heißes Tee
עם סלט ירוק = mit grünem Salat | mit grünen Salat | mit grüner Salat | mit grünes Salat
עם חלב קר = mit kalter Milch | mit kaltem Milch | mit kalte Milch | mit kalten Milch
עם מוזיקה רועשת = mit lauter Musik | mit lautem Musik | mit laute Musik | mit lauten Musik
במצב רוח טוב = in guter Stimmung | in gutem Stimmung | in gute Stimmung | in guten Stimmung
עם פירות טריים = mit frischem Obst | mit frischen Obst | mit frisches Obst | mit frischer Obst
במזג אוויר רע = bei schlechtem Wetter | bei schlechten Wetter | bei schlechtes Wetter | bei schlechter Wetter
ממים קרים = aus kaltem Wasser | aus kalten Wasser | aus kaltes Wasser | aus kalter Wasser
עם ילדים קטנים = mit kleinen Kindern | mit kleine Kinder | mit kleinen Kinder | mit kleiner Kindern
עם חברים ותיקים = mit alten Freunden | mit alte Freunde | mit alten Freunde | mit alter Freunden
משכנים נחמדים = von netten Nachbarn | von nette Nachbarn | von netter Nachbarn | von nettem Nachbarn
// --- Genitiv ---
למרות רוח חזקה = trotz starken Windes | trotz starker Windes | trotz starkes Windes | trotz starkem Windes
בגלל ערפל כבד = wegen dichten Nebels | wegen dichter Nebels | wegen dichtes Nebels | wegen dichtem Nebels
הטעם של יין טוב = der Geschmack guten Weins | der Geschmack guter Weins | der Geschmack gutes Weins | der Geschmack gutem Weins
בגלל חום גבוה = wegen hohen Fiebers | wegen hoher Fiebers | wegen hohes Fiebers | wegen hohem Fiebers
הריח של לחם טרי = der Geruch frischen Brotes | der Geruch frisches Brotes | der Geruch frischem Brotes | der Geruch frischer Brotes
הריח של פרחים טריים = der Duft frischer Blumen | der Duft frischen Blumen | der Duft frische Blumen | der Duft frisches Blumen
ההורים של ילדים קטנים = die Eltern kleiner Kinder | die Eltern kleinen Kinder | die Eltern kleine Kinder | die Eltern kleines Kinder
הדעה של צעירים = die Meinung junger Leute | die Meinung jungen Leute | die Meinung junge Leute | die Meinung junges Leute
// --- Zahlen, viele, einige, wenige, mehrere ---
שלושה ספרים חדשים = drei neue Bücher | drei neuen Bücher | drei neuer Bücher | drei neues Bücher
עם שני חברים טובים = mit zwei guten Freunden | mit zwei gute Freunde | mit zwei guten Freunde | mit zwei guter Freunden
מעט אנשים צעירים = wenige junge Leute | wenige jungen Leute | wenigen jungen Leute | wenige junger Leute
כמה דברים חשובים = mehrere wichtige Dinge | mehrere wichtigen Dinge | mehreren wichtigen Dinge | mehrere wichtiger Dinge
עם כמה שכנים חדשים = mit einigen neuen Nachbarn | mit einige neue Nachbarn | mit einigen neue Nachbarn | mit einigen neuen Nachbar
כל הילדים הקטנים = alle kleinen Kinder | alle kleine Kinder | allen kleinen Kinder | alle kleiner Kinder
עם כל החברים הטובים שלי = mit allen meinen guten Freunden | mit alle meine gute Freunde | mit allen meinen gute Freunden | mit allen meinen guten Freunde
// --- etwas, nichts, viel, wenig + Adjektiv ---
משהו יפה = etwas Schönes | etwas Schöne | etwas Schöner | etwas Schönen
שום דבר חדש = nichts Neues | nichts Neue | nichts Neuer | nichts Neuen
הרבה דברים טובים = viel Gutes | viel Gute | viel Guter | viel Guten
מעט חידושים = wenig Neues | wenig Neue | wenig Neuer | wenig Neuen
משהו מתוק = etwas Süßes | etwas Süße | etwas Süßer | etwas Süßen
משהו חם לאכול = etwas Warmes zu essen | etwas Warme zu essen | etwas Warmer zu essen | etwas Warmes essen
שום דבר רע = nichts Schlimmes | nichts Schlimme | nichts Schlimmer | nichts Schlimmen
כל טוב ואהבה (בסוף מכתב) = Alles Liebe | Alles Lieben | Alle Liebe | Alles Lieber
עם משהו חדש = mit etwas Neuem | mit etwas Neues | mit etwas Neuen | mit etwas Neuer
// --- Adjektive als Nomen: der Deutsche, ein Deutscher ---
הגרמני = der Deutsche | der Deutscher | der Deutschen | das Deutsche
גרמני (אחד) = ein Deutscher | ein Deutsche | ein Deutschen | eine Deutscher
הגרמנייה = die Deutsche | die Deutscher | die Deutschen | das Deutsche
גרמנים (בלי יידוע) = Deutsche | Deutschen | Deutscher | Deutsches
עם גרמני = mit einem Deutschen | mit einem Deutscher | mit einem Deutsche | mit einen Deutschen
עם הגרמנים = mit den Deutschen | mit den Deutsche | mit die Deutschen | mit den Deutscher
// --- der Kranke, der Erwachsene, der Angestellte, der Verwandte ---
החולה (גבר) = der Kranke | der Kranker | der Kranken | das Kranke
חולה (גבר אחד) = ein Kranker | ein Kranke | ein Kranken | eine Kranker
מבוגר (אחד) = ein Erwachsener | ein Erwachsene | ein Erwachsenen | eine Erwachsener
לא למבוגרים = nicht für Erwachsene | nicht für Erwachsenen | nicht für Erwachsener | nicht für Erwachsenes
פקיד (אחד) = ein Angestellter | ein Angestellte | ein Angestellten | eine Angestellter
פקידה = eine Angestellte | eine Angestellter | eine Angestellten | ein Angestellte
הפקידים = die Angestellten | die Angestellte | die Angestellter | die Angestellts
קרוב משפחה (אחד) = ein Verwandter | ein Verwandte | ein Verwandten | eine Verwandter
עם הקרובים שלי = mit meinen Verwandten | mit meine Verwandte | mit meinen Verwandte | mit meinem Verwandten
הנוסעים = die Reisenden | die Reisende | die Reisender | die Reisendes
הרבה מובטלים = viele Arbeitslose | viele Arbeitslosen | vielen Arbeitslose | viele Arbeitsloser
// --- das Gute, das Beste, das Neue ---
הדבר הטוב = das Gute | das Guten | der Gute | das Gutes
הדבר הכי יפה = das Schönste | das Schönsten | das Schönstes | der Schönstes
הדבר הכי טוב = das Beste | das Besten | das Bestes | das Gutste
הדבר החדש = das Neue | das Neuen | das Neues | der Neues

=== de-verbs-prepositions | פעלים עם מילות יחס: warten auf, denken an, worauf?, darauf | Verben mit Präpositionen: warten auf, denken an, worauf?, darauf
--- A
// --- Verb + Präposition ---
לחכות ל־ = warten auf | warten für | warten an | warten zu # + Akkusativ
לחשוב על = denken an | denken auf | denken zu | denken für # + Akkusativ
להתעניין ב־ = sich interessieren für | sich interessieren an | sich interessieren in | sich interessieren über # + Akkusativ
לפחד מ־ = Angst haben vor | Angst haben von | Angst haben für | Angst haben über # + Dativ
לחלום על = träumen von | träumen über | träumen an | träumen auf # + Dativ
לטפל ב־ = sich kümmern um | sich kümmern für | sich kümmern an | sich kümmern mit # + Akkusativ
לצפות בקוצר רוח ל־ = sich freuen auf | sich freuen über | sich freuen für | sich freuen vor # + Akkusativ
לשמוח על (משהו שכבר קרה) = sich freuen über | sich freuen auf | sich freuen für | sich freuen von # + Akkusativ
לדבר על = sprechen über | sprechen an | sprechen auf | sprechen zu # + Akkusativ
להיזכר ב־ = sich erinnern an | sich erinnern von | sich erinnern über | sich erinnern auf # + Akkusativ
להתרגל ל־ = sich gewöhnen an | sich gewöhnen zu | sich gewöhnen auf | sich gewöhnen für # + Akkusativ
// --- im Satz: der richtige Fall ---
אני מחכה לאוטובוס = Ich warte auf den Bus | Ich warte auf dem Bus | Ich warte für den Bus | Ich warte den Bus
היא חושבת על החבר שלה = Sie denkt an ihren Freund | Sie denkt an ihrem Freund | Sie denkt auf ihren Freund | Sie denkt ihren Freund
אנחנו מדברים על הסרט = Wir sprechen über den Film | Wir sprechen über dem Film | Wir sprechen an den Film | Wir sprechen den Film || אנחנו מדברות על הסרט =
הוא מדבר עם המורה = Er spricht mit dem Lehrer | Er spricht mit den Lehrer | Er spricht mit der Lehrer | Er spricht bei dem Lehrer
הילד מפחד מהכלב = Das Kind hat Angst vor dem Hund | Das Kind hat Angst vor den Hund | Das Kind hat Angst von dem Hund | Das Kind hat Angst für den Hund
אני חולם על בית גדול = Ich träume von einem großen Haus | Ich träume von ein großes Haus | Ich träume über ein großes Haus | Ich träume an einem großen Haus || אני חולמת על בית גדול =
מי מטפל בילדים? = Wer kümmert sich um die Kinder? | Wer kümmert sich um den Kindern? | Wer kümmert sich für die Kinder? | Wer kümmert um die Kinder?
אני זוכר את החופשה שלנו = Ich erinnere mich an unseren Urlaub | Ich erinnere mich an unserem Urlaub | Ich erinnere mir an unseren Urlaub | Ich erinnere mich von unseren Urlaub || אני זוכרת את החופשה שלנו =
היא כבר התרגלה למזג האוויר = Sie hat sich schon an das Wetter gewöhnt | Sie hat sich schon an dem Wetter gewöhnt | Sie hat sich schon zu dem Wetter gewöhnt | Sie ist sich schon an das Wetter gewöhnt
הוא כועס על הבוס שלו = Er ärgert sich über seinen Chef | Er ärgert sich über seinem Chef | Er ärgert sich auf seinen Chef | Er ärgert ihn über seinen Chef
אנחנו משתתפים בקורס = Wir nehmen an einem Kurs teil | Wir nehmen an einen Kurs teil | Wir nehmen in einem Kurs teil | Wir teilnehmen an einem Kurs || אנחנו משתתפות בקורס =
היא מבקשת עזרה = Sie bittet um Hilfe | Sie bittet für Hilfe | Sie bittet nach Hilfe | Sie bitten um Hilfe
אני מודה לך על המתנה = Ich danke dir für das Geschenk | Ich danke dich für das Geschenk | Ich danke dir über das Geschenk | Ich danke dir für dem Geschenk
זה תלוי במזג האוויר = Das hängt vom Wetter ab | Das hängt am Wetter ab | Das hängt vom Wetter an | Das abhängt vom Wetter
הוא עוסק בפוליטיקה = Er beschäftigt sich mit Politik | Er beschäftigt sich für Politik | Er beschäftigt sich an Politik | Er beschäftigt ihn mit Politik
שים לב לתנועה! = Achte auf den Verkehr! | Achte auf dem Verkehr! | Achte für den Verkehr! | Achte an den Verkehr!
// --- wo- + Präposition: Fragen über Dinge ---
למה אתה מחכה? (לאיזה דבר) = Worauf wartest du? | Wofür wartest du? | Woran wartest du? | Worüber wartest du?
על מה אתה חושב? = Woran denkst du? | Worauf denkst du? | Wofür denkst du? | Wovon denkst du?
במה אתה מתעניין? = Wofür interessierst du dich? | Woran interessierst du dich? | Worin interessierst du dich? | Wofür interessierst du sich?
על מה אתם מדברים? = Worüber sprecht ihr? | Woran sprecht ihr? | Wofür sprecht ihr? | Worauf sprecht ihr?
ממה היא מפחדת? = Wovor hat sie Angst? | Wovon hat sie Angst? | Wofür hat sie Angst? | Worüber hat sie Angst?
על מה חלמת? = Wovon hast du geträumt? | Worüber hast du geträumt? | Woran hast du geträumt? | Worauf hast du geträumt?
במה מדובר? = Worum geht es? | Wofür geht es? | Worüber geht es? | Woran geht es?
// --- Fragen über Personen: auf wen? an wen? ---
למי אתה מחכה? = Auf wen wartest du? | Worauf wartest du? | Auf wem wartest du? | Für wen wartest du?
על מי את חושבת? = An wen denkst du? | Woran denkst du? | An wem denkst du? | Auf wen denkst du?
עם מי דיברת? = Mit wem hast du gesprochen? | Womit hast du gesprochen? | Mit wen hast du gesprochen? | Mit wer hast du gesprochen?
// --- da- + Präposition ---
אני מחכה לזה = Ich warte darauf | Ich warte dafür | Ich warte auf es | Ich warte daran
אני לא חושב על זה = Ich denke nicht daran | Ich denke nicht darauf | Ich denke nicht an es | Ich denke nicht dafür || אני לא חושבת על זה =
היא מתעניינת בזה = Sie interessiert sich dafür | Sie interessiert sich daran | Sie interessiert sich für es | Sie interessiert sich darüber
בוא נדבר על זה = Lass uns darüber sprechen | Lass uns daran sprechen | Lass uns über es sprechen | Lass uns darauf sprechen
אני זוכר את זה טוב = Ich erinnere mich gut daran | Ich erinnere mich gut darauf | Ich erinnere mich gut an es | Ich erinnere mir gut daran || אני זוכרת את זה טוב =
תודה על זה! = Danke dafür! | Danke darüber! | Danke für es! | Danke daran!
תזכור את זה! = Denk daran! | Denk darauf! | Denk an es! | Denk dafür!
עוד לא התרגלתי לזה = Ich habe mich noch nicht daran gewöhnt | Ich habe mich noch nicht darauf gewöhnt | Ich habe mich noch nicht an es gewöhnt | Ich habe mir noch nicht daran gewöhnt
// --- Personen: auf ihn, an sie (nicht darauf) ---
אני מחכה לו = Ich warte auf ihn | Ich warte darauf | Ich warte auf ihm | Ich warte ihm
היא חושבת עליו כל הזמן = Sie denkt die ganze Zeit an ihn | Sie denkt die ganze Zeit daran | Sie denkt die ganze Zeit an ihm | Sie denkt die ganze Zeit auf ihn
// --- darauf, dass … / darauf, … zu … ---
אני מחכה בקוצר רוח לראות אותך = Ich freue mich darauf, dich zu sehen | Ich freue mich darauf, dich sehen | Ich freue mich auf, dich zu sehen | Ich freue mir darauf, dich zu sehen
הוא מחכה שהיא תתקשר = Er wartet darauf, dass sie anruft | Er wartet darauf, dass sie ruft an | Er wartet dafür, dass sie anruft | Er wartet auf, dass sie anruft
זה תלוי אם יש לי זמן = Es hängt davon ab, ob ich Zeit habe | Es hängt davon ab, ob ich habe Zeit | Es hängt darauf ab, ob ich Zeit habe | Es hängt davon an, ob ich Zeit habe
היא שמחה שבאת = Sie freut sich darüber, dass du gekommen bist | Sie freut sich darüber, dass du bist gekommen | Sie freut sich dafür, dass du gekommen bist | Sie freut ihr darüber, dass du gekommen bist
--- B
חיכינו שעה לרכבת = Wir haben eine Stunde auf den Zug gewartet | Wir haben eine Stunde auf dem Zug gewartet | Wir haben eine Stunde für den Zug gewartet | Wir sind eine Stunde auf den Zug gewartet
הוא התאהב באישה מאיטליה = Er hat sich in eine Frau aus Italien verliebt | Er hat sich in einer Frau aus Italien verliebt | Er hat ihn in eine Frau aus Italien verliebt | Er ist sich in eine Frau aus Italien verliebt
אני כבר מחכה בקוצר רוח לסוף השבוע = Ich freue mich schon aufs Wochenende | Ich freue mich schon auf dem Wochenende | Ich freue mich schon über das Wochenende | Ich freue mir schon aufs Wochenende
על מה התלוננת? = Worüber hast du dich beschwert? | Worüber hast du dir beschwert? | Woran hast du dich beschwert? | Worüber bist du dich beschwert?
התלמידים מתכוננים למבחן = Die Schüler bereiten sich auf die Prüfung vor | Die Schüler bereiten sich auf der Prüfung vor | Die Schüler vorbereiten sich auf die Prüfung | Die Schüler bereiten ihnen auf die Prüfung vor
הוא הגיש מועמדות למשרה בברלין = Er hat sich um eine Stelle in Berlin beworben | Er hat sich an eine Stelle in Berlin beworben | Er hat sich um einer Stelle in Berlin beworben | Er ist sich um eine Stelle in Berlin beworben
אני לא מאמין בזה = Ich glaube nicht daran | Ich glaube nicht darauf | Ich glaube nicht an es | Ich glaube nicht dafür || אני לא מאמינה בזה =
הוא תמיד מדבר על העבודה שלו = Er spricht immer über seine Arbeit | Er spricht immer über seiner Arbeit | Er spricht immer an seine Arbeit | Er spricht immer seine Arbeit
אנחנו מחכים שהגשם ייפסק = Wir warten darauf, dass der Regen aufhört | Wir warten darauf, dass der Regen hört auf | Wir warten dafür, dass der Regen aufhört | Wir warten auf, dass der Regen aufhört || אנחנו מחכות שהגשם ייפסק =
הם נלחמו על החופש שלהם = Sie haben für ihre Freiheit gekämpft | Sie haben für ihrer Freiheit gekämpft | Sie haben auf ihre Freiheit gekämpft | Sie sind für ihre Freiheit gekämpft
שאלתי את המוכר על המחיר = Ich habe den Verkäufer nach dem Preis gefragt | Ich habe dem Verkäufer nach dem Preis gefragt | Ich habe den Verkäufer nach den Preis gefragt | Ich habe den Verkäufer für den Preis gefragt
היא דואגת לאמא שלה החולה = Sie kümmert sich um ihre kranke Mutter | Sie kümmert sich um ihrer kranken Mutter | Sie kümmert sich für ihre kranke Mutter | Sie kümmert sich um ihre kranken Mutter
התחלנו את השיעור באיחור = Wir haben mit dem Unterricht zu spät angefangen | Wir haben mit den Unterricht zu spät angefangen | Wir haben an dem Unterricht zu spät angefangen | Wir sind mit dem Unterricht zu spät angefangen
אני זוכר שהיינו שם = Ich erinnere mich daran, dass wir dort waren | Ich erinnere mich daran, dass wir waren dort | Ich erinnere mir daran, dass wir dort waren | Ich erinnere mich darauf, dass wir dort waren || אני זוכרת שהיינו שם =
הוא גאה בבן שלו = Er ist stolz auf seinen Sohn | Er ist stolz auf seinem Sohn | Er ist stolz von seinem Sohn | Er hat stolz auf seinen Sohn
אתה מרוצה מהחדר החדש? = Bist du mit dem neuen Zimmer zufrieden? | Bist du mit den neuen Zimmer zufrieden? | Bist du von dem neuen Zimmer zufrieden? | Bist du für das neue Zimmer zufrieden?
על מי הם צוחקים? = Über wen lachen sie? | Worüber lachen sie? | Über wem lachen sie? | Auf wen lachen sie?
על זה חלמתי = Davon habe ich geträumt | Darauf habe ich geträumt | Daran habe ich geträumt | Davon ich habe geträumt
הייתי רוצה להתנצל על הטעות = Ich möchte mich für den Fehler entschuldigen | Ich möchte mich für dem Fehler entschuldigen | Ich möchte mir für den Fehler entschuldigen | Ich möchte mich über den Fehler entschuldigen
הדירה שאנחנו מחכים לה כבר שנה = die Wohnung, auf die wir seit einem Jahr warten | die Wohnung, auf die warten wir seit einem Jahr | die Wohnung, auf die wir seit ein Jahr warten | die Wohnung, für die wir seit einem Jahr warten || הדירה שאנחנו מחכות לה כבר שנה =
היא נפרדה מהחברים שלה = Sie hat sich von ihren Freunden verabschiedet | Sie hat sich von ihren Freunde verabschiedet | Sie ist sich von ihren Freunden verabschiedet | Sie hat ihr von ihren Freunden verabschiedet
בשביל מה אתה צריך את זה? = Wofür brauchst du das? | Woran brauchst du das? | Worauf brauchst du das? | Womit brauchst du das?
הוא אף פעם לא מסכים איתי = Er ist nie mit mir einverstanden | Er ist nie mit mich einverstanden | Er ist nie von mir einverstanden | Er hat nie mit mir einverstanden
סיפרתי לה על הטיול = Ich habe ihr von der Reise erzählt | Ich habe sie von der Reise erzählt | Ich habe ihr von die Reise erzählt | Ich habe ihr an der Reise erzählt
אני מעדיף לא לחשוב על זה = Ich denke lieber nicht daran | Ich denke lieber nicht darauf | Ich denke lieber nicht an es | Ich denke mehr gern nicht daran || אני מעדיפה לא לחשוב על זה =
הוא שאל עלייך (מה שלומך) = Er hat nach dir gefragt | Er hat nach dich gefragt | Er hat für dich gefragt | Er ist nach dir gefragt
היא שמחה מאוד על התוצאות של המבחן = Sie freut sich sehr über die Ergebnisse der Prüfung | Sie freut sich sehr über die Ergebnisse des Prüfung | Sie freut sich sehr auf die Ergebnisse der Prüfung | Sie freut sich sehr über den Ergebnissen der Prüfung
עוד לא התרגלתי לקום כל כך מוקדם = Ich habe mich noch nicht daran gewöhnt, so früh aufzustehen | Ich habe mich noch nicht darauf gewöhnt, so früh aufzustehen | Ich habe mich noch nicht daran gewöhnt, so früh aufstehen | Ich habe mir noch nicht daran gewöhnt, so früh aufzustehen
היא כבר לא מפחדת מהחושך = Sie hat keine Angst mehr vor der Dunkelheit | Sie hat keine Angst mehr vor die Dunkelheit | Sie hat keine Angst mehr von der Dunkelheit | Sie hat keine Angst mehr für der Dunkelheit
אני מתעניין יותר בהיסטוריה מאשר בפוליטיקה = Ich interessiere mich mehr für Geschichte als für Politik | Ich interessiere mich mehr für Geschichte wie für Politik | Ich interessiere mich mehr an Geschichte als an Politik | Ich interessiere mir mehr für Geschichte als für Politik || אני מתעניינת יותר בהיסטוריה מאשר בפוליטיקה =
הוא התנצל בפני השכנים = Er hat sich bei den Nachbarn entschuldigt | Er hat sich bei die Nachbarn entschuldigt | Er hat sich an den Nachbarn entschuldigt | Er ist sich bei den Nachbarn entschuldigt
אילו ידעתי על זה, הייתי בא = Wenn ich davon gewusst hätte, wäre ich gekommen | Wenn ich darauf gewusst hätte, wäre ich gekommen | Wenn ich davon gewusst hätte, hätte ich gekommen | Wenn ich davon hätte gewusst, wäre ich gekommen || אילו ידעתי על זה, הייתי באה =
הספר שאני מתעניין בו נמכר = Das Buch, für das ich mich interessiere, wurde verkauft | Das Buch, für den ich mich interessiere, wurde verkauft | Das Buch, an das ich mich interessiere, wurde verkauft | Das Buch, für das ich mich interessiere, wurde verkaufen || הספר שאני מתעניינת בו נמכר =
לא חשבתי על זה שהחנות סגורה = Ich habe nicht daran gedacht, dass das Geschäft geschlossen ist | Ich habe nicht darauf gedacht, dass das Geschäft geschlossen ist | Ich habe nicht daran gedacht, dass das Geschäft ist geschlossen | Ich habe nicht daran gedenkt, dass das Geschäft geschlossen ist
תחשוב (בנימוס) על זה בשקט = Denken Sie in Ruhe darüber nach! | Denken Sie in Ruhe daran nach! | Nachdenken Sie in Ruhe darüber! | Denken Sie in Ruhe über es nach!
הוא היה מחכה לך, אילו הוא ידע = Er hätte auf dich gewartet, wenn er es gewusst hätte | Er hätte auf dir gewartet, wenn er es gewusst hätte | Er wäre auf dich gewartet, wenn er es gewusst hätte | Er hätte für dich gewartet, wenn er es gewusst hätte
--- C
// --- warten auf: alle Personen ---
אני מחכה לך = Ich warte auf dich | Ich warte auf dir | Ich warte für dich | Ich warte dich
אתה מחכה לי? = Wartest du auf mich? | Wartest du auf mir? | Wartest du für mich? | Wartest du mich?
הוא מחכה לנו = Er wartet auf uns | Er wartet auf unser | Er wartet für uns | Er wartet uns
אנחנו מחכים לכם = Wir warten auf euch | Wir warten auf eure | Wir warten für euch | Wir warten euch || אנחנו מחכות לכם =
אתם מחכים לה? = Wartet ihr auf sie? | Wartet ihr auf ihr? | Wartet ihr für sie? | Wartet ihr sie?
הם מחכים לו = Sie warten auf ihn | Sie warten auf ihm | Sie warten für ihn | Sie warten ihn
אתה (בנימוס) מחכה לרופא? = Warten Sie auf den Arzt? | Warten Sie auf dem Arzt? | Warten Sie für den Arzt? | Warten Sie den Arzt?
// --- denken an ---
אני חושב עלייך = Ich denke an dich | Ich denke an dir | Ich denke auf dich | Ich denke dich || אני חושבת עלייך =
הוא חושב על העבודה = Er denkt an die Arbeit | Er denkt an der Arbeit | Er denkt auf die Arbeit | Er denkt die Arbeit
אנחנו חושבים על החופשה = Wir denken an den Urlaub | Wir denken an dem Urlaub | Wir denken auf den Urlaub | Wir denken den Urlaub || אנחנו חושבות על החופשה =
אתם חושבים על הילדים? = Denkt ihr an die Kinder? | Denkt ihr an den Kindern? | Denkt ihr auf die Kinder? | Denkt ihr die Kinder?
// --- sich freuen auf / über ---
אני מחכה בקוצר רוח לחג = Ich freue mich auf das Fest | Ich freue mich über das Fest | Ich freue mir auf das Fest | Ich freue mich auf dem Fest
אתה שמח על המתנה? = Freust du dich über das Geschenk? | Freust du dich auf das Geschenk? | Freust du dir über das Geschenk? | Freust du dich über dem Geschenk?
היא מחכה בקוצר רוח לחופשה = Sie freut sich auf den Urlaub | Sie freut sich über den Urlaub | Sie freut ihr auf den Urlaub | Sie freut sich auf dem Urlaub
אנחנו שמחים על הביקור שלכם = Wir freuen uns über euren Besuch | Wir freuen uns auf euren Besuch | Wir freuen sich über euren Besuch | Wir freuen uns über eurem Besuch || אנחנו שמחות על הביקור שלכם =
אתם מחכים בקוצר רוח לקיץ? = Freut ihr euch auf den Sommer? | Freut ihr euch über den Sommer? | Freut ihr sich auf den Sommer? | Freut ihr euch auf dem Sommer?
הם שמחים על הניצחון = Sie freuen sich über den Sieg | Sie freuen sich auf den Sieg | Sie freuen ihnen über den Sieg | Sie freuen sich über dem Sieg
// --- sich interessieren für ---
אני מתעניין באמנות = Ich interessiere mich für Kunst | Ich interessiere mich an Kunst | Ich interessiere mir für Kunst | Ich interessiere für Kunst || אני מתעניינת באמנות =
אתה מתעניין בספורט? = Interessierst du dich für Sport? | Interessierst du dich an Sport? | Interessierst du dir für Sport? | Interessierst du sich für Sport?
היא מתעניינת בפוליטיקה = Sie interessiert sich für Politik | Sie interessiert sich an Politik | Sie interessiert ihr für Politik | Sie interessiert sich in Politik
אתם מתעניינים בדירה? = Interessiert ihr euch für die Wohnung? | Interessiert ihr euch an die Wohnung? | Interessiert ihr sich für die Wohnung? | Interessiert ihr euch für der Wohnung?
// --- Angst haben vor + Dativ ---
אני מפחד מכלבים = Ich habe Angst vor Hunden | Ich habe Angst vor Hunde | Ich habe Angst von Hunden | Ich habe Angst für Hunde || אני מפחדת מכלבים =
אתה מפחד מהמבחן? = Hast du Angst vor der Prüfung? | Hast du Angst vor die Prüfung? | Hast du Angst von der Prüfung? | Hast du Angst für die Prüfung?
הוא מפחד מהחושך = Er hat Angst vor der Dunkelheit | Er hat Angst vor die Dunkelheit | Er hat Angst von der Dunkelheit | Er hat Angst über die Dunkelheit
הם מפחדים מהרופא = Sie haben Angst vor dem Arzt | Sie haben Angst vor den Arzt | Sie haben Angst von dem Arzt | Sie haben Angst für den Arzt
// --- sprechen über / mit ---
אני מדבר עם אחי = Ich spreche mit meinem Bruder | Ich spreche mit meinen Bruder | Ich spreche mit mein Bruder | Ich spreche bei meinem Bruder || אני מדברת עם אחי =
היא מדברת על הילדים שלה = Sie spricht über ihre Kinder | Sie spricht über ihren Kindern | Sie spricht an ihre Kinder | Sie spricht ihre Kinder
דיברנו עם השכנה על הרעש = Wir haben mit der Nachbarin über den Lärm gesprochen | Wir haben mit die Nachbarin über den Lärm gesprochen | Wir haben mit der Nachbarin über dem Lärm gesprochen | Wir haben mit der Nachbarin an den Lärm gesprochen
// --- träumen von, sich kümmern um, sich erinnern an ---
אני חולם על נסיעה לאמריקה = Ich träume von einer Reise nach Amerika | Ich träume von eine Reise nach Amerika | Ich träume über eine Reise nach Amerika | Ich träume an einer Reise nach Amerika || אני חולמת על נסיעה לאמריקה =
אתה חולם עליה? = Träumst du von ihr? | Träumst du von sie? | Träumst du über sie? | Träumst du davon?
אני מטפל בכלב = Ich kümmere mich um den Hund | Ich kümmere mich um dem Hund | Ich kümmere mir um den Hund | Ich kümmere mich für den Hund || אני מטפלת בכלב =
מי מטפל בגינה? = Wer kümmert sich um den Garten? | Wer kümmert sich um dem Garten? | Wer kümmert sich für den Garten? | Wer kümmert ihn um den Garten?
אנחנו מטפלים בזה = Wir kümmern uns darum | Wir kümmern uns darauf | Wir kümmern uns um es | Wir kümmern sich darum || אנחנו מטפלות בזה =
אתה זוכר אותי? = Erinnerst du dich an mich? | Erinnerst du dich an mir? | Erinnerst du dir an mich? | Erinnerst du dich daran?
הם זוכרים את היום הזה = Sie erinnern sich an diesen Tag | Sie erinnern sich an diesem Tag | Sie erinnern ihnen an diesen Tag | Sie erinnern sich von diesem Tag
// --- wo- + Präposition ---
על מה? (warten) = worauf | wofür | woran | worüber
על מה? (denken) = woran | worauf | wofür | wovon
במה? (sich interessieren) = wofür | woran | worin | worauf
על מה? (sprechen) = worüber | woran | worauf | wofür
ממה? (Angst haben) = wovor | wovon | woraus | worüber
על מה? (träumen) = wovon | worüber | woran | worauf
במה? (sich kümmern) = worum | wofür | woran | womit
במה? (sich beschäftigen) = womit | wofür | woran | worum
על מה הוא שמח? = Worüber freut er sich? | Worauf freut er sich? | Wofür freut er sich? | Worüber freut er ihn?
למה היא מצפה בקוצר רוח? = Worauf freut sie sich? | Worüber freut sie sich? | Wofür freut sie sich? | Worauf freut sie ihr?
במה אתם עוסקים? = Womit beschäftigt ihr euch? | Wofür beschäftigt ihr euch? | Woran beschäftigt ihr euch? | Womit beschäftigt ihr sich?
בשביל מה זה? = Wofür ist das? | Woran ist das? | Worauf ist das? | Womit ist das?
// --- da- + Präposition ---
אני מחכה לזה בקוצר רוח = Ich freue mich darauf | Ich freue mich darüber | Ich freue mich dafür | Ich freue mir darauf
אני שמח על זה = Ich freue mich darüber | Ich freue mich darauf | Ich freue mich dafür | Ich freue mir darüber || אני שמחה על זה =
אנחנו מדברים על זה = Wir sprechen darüber | Wir sprechen daran | Wir sprechen darauf | Wir sprechen über es || אנחנו מדברות על זה =
היא מפחדת מזה = Sie hat Angst davor | Sie hat Angst davon | Sie hat Angst darüber | Sie hat Angst vor es
הוא חלם על זה = Er hat davon geträumt | Er hat darüber geträumt | Er hat daran geträumt | Er hat von es geträumt
אתה מתעניין בזה? = Interessierst du dich dafür? | Interessierst du dich daran? | Interessierst du dich darüber? | Interessierst du dich für es?
אתם זוכרים את זה? = Erinnert ihr euch daran? | Erinnert ihr euch darauf? | Erinnert ihr euch an es? | Erinnert ihr sich daran?
הם התרגלו לזה = Sie haben sich daran gewöhnt | Sie haben sich darauf gewöhnt | Sie haben sich an es gewöhnt | Sie sind sich daran gewöhnt
אני משתתף בזה = Ich nehme daran teil | Ich nehme darauf teil | Ich nehme an es teil | Ich teilnehme daran || אני משתתפת בזה =
// --- Person oder Sache? ---
אני מחכה לחברה שלי = Ich warte auf meine Freundin | Ich warte darauf | Ich warte auf meiner Freundin | Ich warte für meine Freundin
אני מחכה לה = Ich warte auf sie | Ich warte darauf | Ich warte auf ihr | Ich warte ihr
אני מחכה לחבילה = Ich warte auf das Paket | Ich warte auf dem Paket | Ich warte für das Paket | Ich warte das Paket
על מי אתה מדבר? = Über wen sprichst du? | Worüber sprichst du? | Über wem sprichst du? | An wen sprichst du?
ממי היא מפחדת? = Vor wem hat sie Angst? | Wovor hat sie Angst? | Vor wen hat sie Angst? | Von wem hat sie Angst?
בשביל מי המתנה? = Für wen ist das Geschenk? | Wofür ist das Geschenk? | Für wem ist das Geschenk? | Für wer ist das Geschenk?
אנחנו מדברים עליו = Wir sprechen über ihn | Wir sprechen darüber | Wir sprechen über ihm | Wir sprechen ihn || אנחנו מדברות עליו =
// --- mehr Verben: sich beschweren, sich vorbereiten, bitten um, fragen nach ---
אני מתלונן על הרעש = Ich beschwere mich über den Lärm | Ich beschwere mich über dem Lärm | Ich beschwere mir über den Lärm | Ich beschwere mich für den Lärm || אני מתלוננת על הרעש =
היא מתלוננת אצל המנהל = Sie beschwert sich beim Chef | Sie beschwert sich bei den Chef | Sie beschwert sich an den Chef | Sie beschwert ihr beim Chef
אנחנו מתכוננים לטיול = Wir bereiten uns auf die Reise vor | Wir bereiten uns auf der Reise vor | Wir bereiten sich auf die Reise vor | Wir vorbereiten uns auf die Reise || אנחנו מתכוננות לטיול =
הוא מבקש את המלח = Er bittet um das Salz | Er bittet für das Salz | Er bittet nach dem Salz | Er bittet um dem Salz
הוא שואל על הדרך = Er fragt nach dem Weg | Er fragt nach den Weg | Er fragt für den Weg | Er fragt über den Weg
אתם מסכימים איתנו? = Seid ihr mit uns einverstanden? | Seid ihr mit unser einverstanden? | Seid ihr von uns einverstanden? | Habt ihr mit uns einverstanden?
היא מאמינה בך = Sie glaubt an dich | Sie glaubt an dir | Sie glaubt auf dich | Sie glaubt für dich
אני מודה לך על העזרה = Ich danke dir für die Hilfe | Ich danke dich für die Hilfe | Ich danke dir über die Hilfe | Ich danke dir für der Hilfe
אנחנו משתתפים בתחרות = Wir nehmen am Wettbewerb teil | Wir nehmen an den Wettbewerb teil | Wir nehmen im Wettbewerb teil | Wir teilnehmen am Wettbewerb || אנחנו משתתפות בתחרות =

=== de-connectors | מילות קישור: obwohl, trotzdem, deshalb | Konnektoren: obwohl, trotzdem, deshalb
--- A
// --- Wörter ---
ובכל זאת = trotzdem | obwohl | deshalb | sondern
למרות ש־ = obwohl | trotzdem | deshalb | damit
לכן = deshalb | trotzdem | obwohl | sondern
לא ... אלא = nicht … sondern | nicht … aber | nicht … oder | nicht … denn
גם ... וגם = sowohl … als auch | weder … noch | entweder … oder | sowohl … oder
לא ... ולא = weder … noch | weder … oder | entweder … noch | nicht … noch
או ... או = entweder … oder | entweder … noch | weder … oder | sowohl … oder
ככל ש־ ... כך = je … desto | je … als | desto … je | so … desto
// --- deshalb, deswegen, darum: das Verb kommt gleich danach ---
לכן אני נשאר בבית = Deshalb bleibe ich zu Hause | Deshalb ich bleibe zu Hause | Deshalb ich zu Hause bleibe | Trotzdem bleibe ich zu Hause || לכן אני נשארת בבית =
ירד גשם, לכן לקחתי מטרייה = Es hat geregnet, deshalb habe ich einen Regenschirm mitgenommen | Es hat geregnet, deshalb ich habe einen Regenschirm mitgenommen | Es hat geregnet, deshalb ich einen Regenschirm mitgenommen habe | Es hat geregnet, trotzdem habe ich einen Regenschirm mitgenommen
אני חולה, ולכן אני לא בא = Ich bin krank, deswegen komme ich nicht | Ich bin krank, deswegen ich komme nicht | Ich bin krank, deswegen ich nicht komme | Ich bin krank, trotzdem komme ich nicht || אני חולה, ולכן אני לא באה =
היא עייפה, לכן היא הולכת לישון = Sie ist müde, darum geht sie schlafen | Sie ist müde, darum sie geht schlafen | Sie ist müde, darum sie schlafen geht | Sie ist müde, obwohl geht sie schlafen
// --- trotzdem und obwohl ---
היה קר, ובכל זאת שחינו = Es war kalt, trotzdem sind wir geschwommen | Es war kalt, trotzdem wir sind geschwommen | Es war kalt, trotzdem wir geschwommen sind | Es war kalt, obwohl sind wir geschwommen
הוא עייף, ובכל זאת הוא עובד = Er ist müde, trotzdem arbeitet er | Er ist müde, trotzdem er arbeitet | Er ist müde, obwohl arbeitet er | Er ist müde, deshalb arbeitet er
למרות שהיה קר, שחינו = Obwohl es kalt war, sind wir geschwommen | Obwohl es kalt war, wir sind geschwommen | Obwohl war es kalt, sind wir geschwommen | Trotzdem es kalt war, sind wir geschwommen
אני עובד למרות שאני חולה = Ich arbeite, obwohl ich krank bin | Ich arbeite, obwohl ich bin krank | Ich arbeite, trotzdem ich krank bin | Ich arbeite, obwohl bin ich krank || אני עובדת למרות שאני חולה =
למרות שהוא לא למד, הוא עבר את המבחן = Obwohl er nicht gelernt hat, hat er die Prüfung bestanden | Obwohl er nicht gelernt hat, er hat die Prüfung bestanden | Obwohl er hat nicht gelernt, hat er die Prüfung bestanden | Trotzdem er nicht gelernt hat, hat er die Prüfung bestanden
// --- sondern oder aber? ---
הוא לא רופא אלא מורה = Er ist kein Arzt, sondern Lehrer | Er ist kein Arzt, aber Lehrer | Er ist nicht ein Arzt, sondern Lehrer | Er ist kein Arzt, oder Lehrer
אנחנו לא נוסעים ברכבת אלא באוטובוס = Wir fahren nicht mit dem Zug, sondern mit dem Bus | Wir fahren nicht mit dem Zug, aber mit dem Bus | Wir fahren nicht mit dem Zug, sondern mit den Bus | Wir fahren nicht mit dem Zug, oder mit dem Bus || אנחנו לא נוסעות ברכבת אלא באוטובוס =
הדירה קטנה, אבל נעימה = Die Wohnung ist klein, aber gemütlich | Die Wohnung ist klein, sondern gemütlich | Die Wohnung ist klein, deshalb gemütlich | Die Wohnung ist klein, obwohl gemütlich
היא לא רק חכמה אלא גם נחמדה = Sie ist nicht nur klug, sondern auch nett | Sie ist nicht nur klug, aber auch nett | Sie ist nicht nur klug, sondern nett auch | Sie ist nur nicht klug, sondern auch nett
אמנם הוא עשיר, אבל הוא לא מאושר = Er ist zwar reich, aber er ist nicht glücklich | Er ist zwar reich, sondern er ist nicht glücklich | Er ist zwar reich, aber ist er nicht glücklich | Er zwar ist reich, aber er ist nicht glücklich
// --- sowohl … als auch, weder … noch, entweder … oder ---
הוא מדבר גם גרמנית וגם אנגלית = Er spricht sowohl Deutsch als auch Englisch | Er spricht sowohl Deutsch oder Englisch | Er spricht weder Deutsch als auch Englisch | Er spricht sowohl Deutsch als Englisch auch
אין לי לא זמן ולא כסף = Ich habe weder Zeit noch Geld | Ich habe weder Zeit oder Geld | Ich habe nicht weder Zeit noch Geld | Ich habe entweder Zeit noch Geld
הוא לא יודע לא לקרוא ולא לכתוב = Er kann weder lesen noch schreiben | Er kann weder lesen oder schreiben | Er kann nicht weder lesen noch schreiben | Er kann entweder lesen noch schreiben
או שנלך לקולנוע או שנישאר בבית = Entweder gehen wir ins Kino, oder wir bleiben zu Hause | Entweder gehen wir ins Kino, noch wir bleiben zu Hause | Weder gehen wir ins Kino, oder wir bleiben zu Hause | Entweder gehen wir in Kino, oder wir bleiben zu Hause
אנחנו מבקרים גם בברלין וגם במינכן = Wir besuchen sowohl Berlin als auch München | Wir besuchen sowohl Berlin oder München | Wir besuchen weder Berlin als auch München | Wir besuchen sowohl Berlin als München auch || אנחנו מבקרות גם בברלין וגם במינכן =
// --- je … desto ---
ככל שאני לומד יותר, כך אני מבין יותר = Je mehr ich lerne, desto mehr verstehe ich | Je mehr ich lerne, desto mehr ich verstehe | Je mehr lerne ich, desto mehr verstehe ich | Desto mehr ich lerne, je mehr verstehe ich || ככל שאני לומדת יותר, כך אני מבינה יותר =
ככל שמוקדם יותר, כך טוב יותר = Je früher, desto besser | Je früher, desto gut | Je früh, desto besser | Desto früher, je besser
ככל שהוא מתבגר, כך הוא נעשה שקט יותר = Je älter er wird, desto ruhiger wird er | Je älter er wird, desto ruhiger er wird | Je älter wird er, desto ruhiger wird er | Je alter er wird, desto ruhiger wird er
ככל שהדירה גדולה יותר, כך היא יקרה יותר = Je größer die Wohnung ist, desto teurer ist sie | Je größer die Wohnung ist, desto teurer sie ist | Je größer ist die Wohnung, desto teurer ist sie | Je größer die Wohnung ist, desto teurer ist er
// --- als, wenn, wann ---
כשהייתי ילד = als ich ein Kind war | wenn ich ein Kind war | wann ich ein Kind war | als ich war ein Kind || כשהייתי ילדה =
כל פעם שהוא בא = immer wenn er kommt | immer als er kommt | immer wann er kommt | immer wenn kommt er
תגיד לי מתי אתה בא = Sag mir, wann du kommst | Sag mir, als du kommst | Sag mir, wann du kommen | Sag mir, ob du kommst
כשסבא שלי היה צעיר, הוא גר בווינה = Als mein Opa jung war, wohnte er in Wien | Wenn mein Opa jung war, wohnte er in Wien | Als mein Opa jung war, er wohnte in Wien | Als mein Opa war jung, wohnte er in Wien
// --- während, seit(dem), sobald, bis, bevor, solange, falls ---
בזמן שהוא מבשל, אני עורך את השולחן = Während er kocht, decke ich den Tisch | Während er kocht, ich decke den Tisch | Während kocht er, decke ich den Tisch | Während er kocht, decke ich dem Tisch || בזמן שהוא מבשל, אני עורכת את השולחן =
מאז שהוא גר כאן, הוא מאושר יותר = Seitdem er hier wohnt, ist er glücklicher | Seitdem er hier wohnt, er ist glücklicher | Seitdem wohnt er hier, ist er glücklicher | Seitdem er hier wohnt, ist er mehr glücklich
ברגע שאני מגיע הביתה, אני מתקשר אליך = Sobald ich nach Hause komme, rufe ich dich an | Sobald ich nach Hause komme, ich rufe dich an | Sobald ich komme nach Hause, rufe ich dich an | Sobald ich nach Hause komme, rufe ich dir an || ברגע שאני מגיעה הביתה, אני מתקשרת אליך =
תחכה עד שאני חוזר! = Warte, bis ich zurückkomme! | Warte, bis ich komme zurück! | Warte, bis zurückkomme ich! | Warte, bevor ich zurückkomme! || תחכה עד שאני חוזרת! =
לפני שאתה יוצא, תסגור את החלון! = Bevor du gehst, mach das Fenster zu! | Bevor du gehst, du machst das Fenster zu! | Bevor gehst du, mach das Fenster zu! | Nachdem du gehst, mach das Fenster zu!
כל עוד יש לך חום, תישאר במיטה! = Solange du Fieber hast, bleib im Bett! | Solange du Fieber hast, du bleibst im Bett! | Solange du hast Fieber, bleib im Bett! | Sobald du Fieber hast, bleib im Bett!
אם במקרה ירד גשם, נישאר בבית = Falls es regnet, bleiben wir zu Hause | Falls es regnet, wir bleiben zu Hause | Falls regnet es, bleiben wir zu Hause | Ob es regnet, bleiben wir zu Hause
בזמן שישנת, אני ניקיתי = Während du geschlafen hast, habe ich geputzt | Während du geschlafen hast, ich habe geputzt | Während du hast geschlafen, habe ich geputzt | Wann du geschlafen hast, habe ich geputzt
מאז שהיא עברה לברלין, היא לא התקשרה = Seit sie nach Berlin gezogen ist, hat sie nicht angerufen | Seit sie nach Berlin gezogen ist, sie hat nicht angerufen | Seit sie ist nach Berlin gezogen, hat sie nicht angerufen | Seit sie nach Berlin gezogen hat, hat sie nicht angerufen
בעוד שאחי אוהב כדורגל, אני מעדיף טניס = Während mein Bruder Fußball mag, mag ich lieber Tennis | Während mein Bruder Fußball mag, ich mag lieber Tennis | Während mag mein Bruder Fußball, mag ich lieber Tennis | Während mein Bruder Fußball mag, mag ich mehr gern Tennis || בעוד שאחי אוהב כדורגל, אני מעדיפה טניס =
// --- denn oder weil? ---
אני לא בא, כי אני חולה = Ich komme nicht, denn ich bin krank | Ich komme nicht, denn ich krank bin | Ich komme nicht, denn bin ich krank | Ich komme nicht, weil ich bin krank # denn || אני לא באה, כי אני חולה =
מכיוון שהיה פקק, איחרנו = Weil es einen Stau gab, sind wir zu spät gekommen | Weil es einen Stau gab, wir sind zu spät gekommen | Weil es gab einen Stau, sind wir zu spät gekommen | Weil es ein Stau gab, sind wir zu spät gekommen
היה פקק, לכן איחרנו = Es gab einen Stau, deshalb sind wir zu spät gekommen | Es gab einen Stau, deshalb wir sind zu spät gekommen | Es gab einen Stau, deshalb wir zu spät gekommen sind | Es gab einen Stau, obwohl sind wir zu spät gekommen
// --- außerdem, dann, sonst ---
חוץ מזה, אין לי זמן = Außerdem habe ich keine Zeit | Außerdem ich habe keine Zeit | Außerdem ich keine Zeit habe | Außerdem habe ich kein Zeit
תמהר, אחרת תפספס את הרכבת! = Beeil dich, sonst verpasst du den Zug! | Beeil dich, sonst du verpasst den Zug! | Beeil dich, sonst du den Zug verpasst! | Beeil dich, sonst verpasst du dem Zug!
קודם אנחנו אוכלים, ואז הולכים לקולנוע = Zuerst essen wir, dann gehen wir ins Kino | Zuerst essen wir, dann wir gehen ins Kino | Zuerst wir essen, dann gehen wir ins Kino | Zuerst essen wir, dann gehen wir im Kino || קודם אנחנו אוכלות, ואז הולכות לקולנוע =
// --- damit ---
אני חוסך כסף כדי שהילדים שלי יוכלו ללמוד = Ich spare Geld, damit meine Kinder studieren können | Ich spare Geld, damit meine Kinder können studieren | Ich spare Geld, um meine Kinder studieren zu können | Ich spare Geld, damit können meine Kinder studieren || אני חוסכת כסף כדי שהילדים שלי יוכלו ללמוד =
--- B
למרות שהוא היה צריך לעבוד, הוא בא למסיבה = Obwohl er arbeiten musste, ist er zur Party gekommen | Obwohl er musste arbeiten, ist er zur Party gekommen | Obwohl er arbeiten musste, er ist zur Party gekommen | Trotzdem er arbeiten musste, ist er zur Party gekommen
הוא שכח את המפתח, לכן הוא היה צריך לחכות בחוץ = Er hatte den Schlüssel vergessen, deshalb musste er draußen warten | Er hatte den Schlüssel vergessen, deshalb er musste draußen warten | Er hatte den Schlüssel vergessen, deshalb er draußen warten musste | Er hatte den Schlüssel vergessen, trotzdem musste er draußen warten
הבית לא נמכר אלא הושכר = Das Haus wurde nicht verkauft, sondern vermietet | Das Haus wurde nicht verkauft, aber vermietet | Das Haus wurde nicht verkauft, oder vermietet | Das Haus wurde nicht verkauft, sondern vermieten
ככל שהסרט היה ארוך יותר, כך הוא היה משעמם יותר = Je länger der Film war, desto langweiliger war er | Je länger der Film war, desto langweiliger er war | Je länger war der Film, desto langweiliger war er | Je langer der Film war, desto langweiliger war er
ברגע שהמכונית תתוקן, ניסע = Sobald das Auto repariert ist, fahren wir los | Sobald das Auto repariert ist, wir fahren los | Sobald das Auto ist repariert, fahren wir los | Sobald das Auto repariert ist, losfahren wir
הוא לא רק שכח את יום ההולדת שלי, אלא גם לא התקשר = Er hat nicht nur meinen Geburtstag vergessen, sondern auch nicht angerufen | Er hat nicht nur meinen Geburtstag vergessen, aber auch nicht angerufen | Er hat nicht nur meinen Geburtstag vergessen, sondern auch nicht anrufen | Er hat nicht nur meinem Geburtstag vergessen, sondern auch nicht angerufen
מאז שאני מכיר אותה, אני מאושר יותר = Seitdem ich sie kenne, bin ich glücklicher | Seitdem ich sie kenne, ich bin glücklicher | Seitdem ich kenne sie, bin ich glücklicher | Seitdem ich sie kenne, bin ich mehr glücklich || מאז שאני מכירה אותה, אני מאושרת יותר =
בזמן שהילדים ישנו, ההורים צפו בסרט = Während die Kinder schliefen, sahen die Eltern einen Film | Während die Kinder schliefen, die Eltern sahen einen Film | Während schliefen die Kinder, sahen die Eltern einen Film | Wann die Kinder schliefen, sahen die Eltern einen Film
אני לא אוכל בשר, ולכן אני מזמין סלט = Ich esse kein Fleisch, deshalb bestelle ich einen Salat | Ich esse kein Fleisch, deshalb ich bestelle einen Salat | Ich esse kein Fleisch, deshalb ich einen Salat bestelle | Ich esse kein Fleisch, trotzdem bestelle ich einen Salat || אני לא אוכלת בשר, ולכן אני מזמינה סלט =
למרות שהיא גרמנייה, היא לא אוהבת בירה = Obwohl sie Deutsche ist, mag sie kein Bier | Obwohl sie Deutsche ist, sie mag kein Bier | Obwohl sie ist Deutsche, mag sie kein Bier | Obwohl sie Deutscher ist, mag sie kein Bier
או שתתקשר אליי או שתשלח לי מייל (אתה) = Entweder rufst du mich an, oder du schreibst mir eine E-Mail | Entweder rufst du mir an, oder du schreibst mir eine E-Mail | Weder rufst du mich an, oder du schreibst mir eine E-Mail | Entweder rufst du mich an, noch du schreibst mir eine E-Mail
הייתי בא, אבל לא ידעתי על המסיבה = Ich wäre gekommen, aber ich wusste nichts von der Party | Ich wäre gekommen, aber wusste ich nichts von der Party | Ich wäre gekommen, sondern ich wusste nichts von der Party | Ich hätte gekommen, aber ich wusste nichts von der Party || הייתי באה, אבל לא ידעתי על המסיבה =
ככל שתתאמן יותר, כך תשחק טוב יותר (אתה) = Je mehr du trainierst, desto besser spielst du | Je mehr du trainierst, desto besser du spielst | Je mehr trainierst du, desto besser spielst du | Je mehr du trainierst, desto guter spielst du
הוא דיבר בשקט, כדי שהתינוק לא יתעורר = Er sprach leise, damit das Baby nicht aufwacht | Er sprach leise, damit das Baby wacht nicht auf | Er sprach leise, um das Baby nicht aufzuwachen | Er sprach leise, deshalb das Baby nicht aufwacht
כשהייתי בגרמניה בפעם הראשונה, לא הבנתי כלום = Als ich zum ersten Mal in Deutschland war, habe ich nichts verstanden | Wenn ich zum ersten Mal in Deutschland war, habe ich nichts verstanden | Als ich zum ersten Mal in Deutschland war, ich habe nichts verstanden | Als ich zum ersten Mal in Deutschland war, habe ich nichts verstehen
כל פעם שאני מבקר את סבתא, היא אופה עוגה = Immer wenn ich Oma besuche, backt sie einen Kuchen | Immer als ich Oma besuche, backt sie einen Kuchen | Immer wenn ich Oma besuche, sie backt einen Kuchen | Immer wenn ich besuche Oma, backt sie einen Kuchen || כל פעם שאני מבקרת את סבתא, היא אופה עוגה =
הוא עשיר, ובכל זאת הוא גר בדירה קטנה = Er ist reich, trotzdem wohnt er in einer kleinen Wohnung | Er ist reich, trotzdem er wohnt in einer kleinen Wohnung | Er ist reich, obwohl wohnt er in einer kleinen Wohnung | Er ist reich, trotzdem wohnt er in einer kleine Wohnung
אנחנו צריכים לצאת עכשיו, אחרת נאחר = Wir müssen jetzt los, sonst kommen wir zu spät | Wir müssen jetzt los, sonst wir kommen zu spät | Wir müssen jetzt los, sonst wir zu spät kommen | Wir müssen jetzt los, trotzdem kommen wir zu spät || אנחנו צריכות לצאת עכשיו, אחרת נאחר =
מאז שהתאונה קרתה, הוא נוהג לאט = Seit der Unfall passiert ist, fährt er langsam | Seit der Unfall passiert ist, er fährt langsam | Seit der Unfall ist passiert, fährt er langsam | Seit der Unfall passiert hat, fährt er langsam
חוץ מזה, הדירה קרובה מדי לכביש = Außerdem liegt die Wohnung zu nah an der Straße | Außerdem die Wohnung liegt zu nah an der Straße | Außerdem liegt die Wohnung zu nah an die Straße | Außerdem die Wohnung zu nah an der Straße liegt
היא לא באה, כי היא הייתה חולה = Sie ist nicht gekommen, denn sie war krank | Sie ist nicht gekommen, denn sie krank war | Sie ist nicht gekommen, denn war sie krank | Sie ist nicht gekommen, weil sie war krank # denn
תתקשר אליי ברגע שאתה יודע משהו! = Ruf mich an, sobald du etwas weißt! | Ruf mich an, sobald du weißt etwas! | Ruf mich an, sobald weißt du etwas! | Ruf mir an, sobald du etwas weißt!
בזמן שהוא חיכה, הוא קרא עיתון = Während er wartete, las er Zeitung | Während er wartete, er las Zeitung | Während wartete er, las er Zeitung | Wann er wartete, las er Zeitung
הוא לא רק מורה, הוא גם סופר = Er ist nicht nur Lehrer, sondern auch Schriftsteller | Er ist nicht nur Lehrer, aber auch Schriftsteller | Er ist nicht nur Lehrer, sondern Schriftsteller auch | Er ist nur nicht Lehrer, sondern auch Schriftsteller
כשאהיה גדול, אני רוצה להיות טייס = Wenn ich groß bin, will ich Pilot werden | Als ich groß bin, will ich Pilot werden | Wenn ich groß bin, ich will Pilot werden | Wenn ich bin groß, will ich Pilot werden || כשאהיה גדולה, אני רוצה להיות טייסת = Wenn ich groß bin, will ich Pilotin werden | Als ich groß bin, will ich Pilotin werden | Wenn ich groß bin, ich will Pilotin werden | Wenn ich bin groß, will ich Pilotin werden
ככל שעובר יותר זמן, כך אני מתגעגע אליה יותר = Je mehr Zeit vergeht, desto mehr vermisse ich sie | Je mehr Zeit vergeht, desto mehr ich vermisse sie | Je mehr Zeit vergeht, desto mehr vermisse ich ihr | Je mehr vergeht Zeit, desto mehr vermisse ich sie || ככל שעובר יותר זמן, כך אני מתגעגעת אליה יותר =
לא היו לנו לא חשמל ולא מים = Wir hatten weder Strom noch Wasser | Wir hatten weder Strom oder Wasser | Wir hatten nicht weder Strom noch Wasser | Wir hatten entweder Strom noch Wasser
הוא עובד קשה כדי שלמשפחה שלו יהיה הכול = Er arbeitet hart, damit seine Familie alles hat | Er arbeitet hart, damit seine Familie hat alles | Er arbeitet hart, um seine Familie alles zu haben | Er arbeitet hart, damit seiner Familie alles hat
מאז שהוא עושה ספורט, הוא מרגיש טוב יותר = Seitdem er Sport macht, fühlt er sich besser | Seitdem er Sport macht, er fühlt sich besser | Seitdem er Sport macht, fühlt er ihn besser | Seitdem er macht Sport, fühlt er sich besser
אני לא אוהב לא קפה ולא תה = Ich mag weder Kaffee noch Tee | Ich mag weder Kaffee oder Tee | Ich mag nicht weder Kaffee noch Tee | Ich mag entweder Kaffee noch Tee || אני לא אוהבת לא קפה ולא תה =
אילו הוא היה שואל, הייתי עוזר לו, אבל הוא לא שאל = Wenn er gefragt hätte, hätte ich ihm geholfen, aber er hat nicht gefragt | Wenn er gefragt hätte, hätte ich ihm geholfen, aber hat er nicht gefragt | Wenn er gefragt hätte, hätte ich ihn geholfen, aber er hat nicht gefragt | Wenn er gefragt hätte, ich hätte ihm geholfen, aber er hat nicht gefragt || אילו הוא היה שואל, הייתי עוזרת לו, אבל הוא לא שאל =
החלון היה פתוח, ולכן היה קר בחדר = Das Fenster war offen, deshalb war es kalt im Zimmer | Das Fenster war offen, deshalb es war kalt im Zimmer | Das Fenster war offen, deshalb es kalt im Zimmer war | Das Fenster war offen, obwohl war es kalt im Zimmer
אחרי שהוא סיים ללמוד, הוא מצא עבודה בבנק = Nachdem er das Studium beendet hatte, fand er eine Stelle bei einer Bank | Nachdem er das Studium beendet hatte, er fand eine Stelle bei einer Bank | Nachdem er das Studium beendet war, fand er eine Stelle bei einer Bank | Nachdem er hatte das Studium beendet, fand er eine Stelle bei einer Bank
למרות שהמסעדה יקרה, האוכל לא טוב = Obwohl das Restaurant teuer ist, ist das Essen nicht gut | Obwohl das Restaurant teuer ist, das Essen ist nicht gut | Obwohl das Restaurant ist teuer, ist das Essen nicht gut | Trotzdem das Restaurant teuer ist, ist das Essen nicht gut
הוא לא בא, למרות שהוא הבטיח = Er ist nicht gekommen, obwohl er es versprochen hatte | Er ist nicht gekommen, obwohl er hatte es versprochen | Er ist nicht gekommen, trotzdem er es versprochen hatte | Er ist nicht gekommen, obwohl er es versprochen war
כדאי לך לקחת מטרייה, אחרת תירטב = Du solltest einen Regenschirm mitnehmen, sonst wirst du nass | Du solltest einen Regenschirm mitnehmen, sonst du wirst nass | Du solltest einen Regenschirm mitnehmen, sonst wirst du nasser | Du solltest einen Regenschirm mitzunehmen, sonst wirst du nass
--- C
// --- deshalb: alle Personen ---
לכן אני הולך = deshalb gehe ich | deshalb ich gehe | deshalb ich gehen | deshalb gehst ich || לכן אני הולכת =
לכן אתה נשאר = deshalb bleibst du | deshalb du bleibst | deshalb bleibt du | deshalb du bleiben
לכן הוא עובד = deshalb arbeitet er | deshalb er arbeitet | deshalb arbeiten er | deshalb er arbeiten
לכן אנחנו נוסעים = deshalb fahren wir | deshalb wir fahren | deshalb fahrt wir | deshalb wir fahrt || לכן אנחנו נוסעות =
לכן אתם באים = deshalb kommt ihr | deshalb ihr kommt | deshalb kommen ihr | deshalb ihr kommen
לכן הם לומדים = deshalb lernen sie | deshalb sie lernen | deshalb lernt sie | deshalb sie lernt
לכן היא מתקשרת = deshalb ruft sie an | deshalb sie ruft an | deshalb anruft sie | deshalb ruft an sie
לכן אני צריך לקום מוקדם = deshalb muss ich früh aufstehen | deshalb ich muss früh aufstehen | deshalb muss ich früh aufzustehen | deshalb ich früh aufstehen muss || לכן אני צריכה לקום מוקדם =
// --- trotzdem: alle Personen ---
ובכל זאת אני הולך = trotzdem gehe ich | trotzdem ich gehe | obwohl gehe ich | trotzdem gehen ich || ובכל זאת אני הולכת =
ובכל זאת אתה צוחק = trotzdem lachst du | trotzdem du lachst | obwohl lachst du | trotzdem lacht du
ובכל זאת היא באה = trotzdem kommt sie | trotzdem sie kommt | obwohl kommt sie | trotzdem kommen sie
ובכל זאת אנחנו משחקים = trotzdem spielen wir | trotzdem wir spielen | obwohl spielen wir | trotzdem spielt wir || ובכל זאת אנחנו משחקות =
ובכל זאת אתם מנצחים = trotzdem gewinnt ihr | trotzdem ihr gewinnt | obwohl gewinnt ihr | trotzdem gewinnen ihr
ובכל זאת הם קנו את זה = trotzdem haben sie es gekauft | trotzdem sie haben es gekauft | obwohl haben sie es gekauft | trotzdem sie es gekauft haben
// --- obwohl: das Verb am Ende ---
למרות שאני עייף = obwohl ich müde bin | obwohl ich bin müde | trotzdem ich müde bin | obwohl bin ich müde || למרות שאני עייפה =
למרות שאתה צודק = obwohl du recht hast | obwohl du hast recht | trotzdem du recht hast | obwohl hast du recht
למרות שהיא עשירה = obwohl sie reich ist | obwohl sie ist reich | trotzdem sie reich ist | obwohl ist sie reich
למרות שאנחנו מכירים אותו = obwohl wir ihn kennen | obwohl wir kennen ihn | trotzdem wir ihn kennen | obwohl kennen wir ihn || למרות שאנחנו מכירות אותו =
למרות שאתם רוצים = obwohl ihr wollt | obwohl wollt ihr | trotzdem ihr wollt | obwohl ihr wollen
למרות שהם לא יכולים לבוא = obwohl sie nicht kommen können | obwohl sie können nicht kommen | trotzdem sie nicht kommen können | obwohl sie nicht können kommen
למרות שהוא קם מוקדם = obwohl er früh aufsteht | obwohl er steht früh auf | trotzdem er früh aufsteht | obwohl er früh steht auf
למרות שהיא כבר אכלה = obwohl sie schon gegessen hat | obwohl sie hat schon gegessen | trotzdem sie schon gegessen hat | obwohl sie schon gegessen ist
// --- weil oder denn? ---
כי אני רעב (weil) = weil ich Hunger habe | weil ich habe Hunger | denn ich Hunger habe | weil habe ich Hunger || כי אני רעבה (weil) =
כי אני רעב (denn) = denn ich habe Hunger | denn ich Hunger habe | denn habe ich Hunger | weil ich habe Hunger || כי אני רעבה (denn) =
כי הוא חולה (weil) = weil er krank ist | weil er ist krank | denn er krank ist | weil ist er krank
כי הוא חולה (denn) = denn er ist krank | denn er krank ist | denn ist er krank | weil er ist krank
// --- aber oder sondern? ---
לא היום אלא מחר = nicht heute, sondern morgen | nicht heute, aber morgen | nicht heute, oder morgen | nicht heute, denn morgen
יקר, אבל טוב = teuer, aber gut | teuer, sondern gut | teuer, oder gut | teuer, denn gut
זה לא שלי אלא שלו = Das ist nicht meins, sondern seins | Das ist nicht meins, aber seins | Das ist nicht meins, oder seins | Das ist nicht mein, sondern sein
אני לא שותה קפה אלא תה = Ich trinke keinen Kaffee, sondern Tee | Ich trinke keinen Kaffee, aber Tee | Ich trinke keinen Kaffee, oder Tee | Ich trinke nicht Kaffee, aber Tee
הוא קטן אבל חזק = Er ist klein, aber stark | Er ist klein, sondern stark | Er ist klein, oder stark | Er ist klein, deshalb stark
// --- weder … noch, sowohl … als auch, entweder … oder ---
לא אני ולא הוא = weder ich noch er | weder ich oder er | entweder ich noch er | nicht ich noch er
גם היום וגם מחר = sowohl heute als auch morgen | sowohl heute oder morgen | weder heute als auch morgen | sowohl heute als morgen auch
או היום או מחר = entweder heute oder morgen | entweder heute noch morgen | weder heute oder morgen | sowohl heute oder morgen
גם חלב וגם סוכר = sowohl Milch als auch Zucker | sowohl Milch oder Zucker | weder Milch als auch Zucker | sowohl Milch als Zucker auch
לא חלב ולא סוכר = weder Milch noch Zucker | weder Milch oder Zucker | entweder Milch noch Zucker | nicht Milch noch Zucker
או קפה או תה = entweder Kaffee oder Tee | entweder Kaffee noch Tee | weder Kaffee oder Tee | sowohl Kaffee oder Tee
// --- als, wenn, wann ---
כשהייתי בן עשר = als ich zehn war | wenn ich zehn war | wann ich zehn war | als ich war zehn || כשהייתי בת עשר =
כשאני עייף = wenn ich müde bin | als ich müde bin | wann ich müde bin | wenn ich bin müde || כשאני עייפה =
מתי אתה בא? = Wann kommst du? | Wenn kommst du? | Als kommst du? | Wann du kommst?
כשהם הגיעו (פעם אחת) = als sie ankamen | wenn sie ankamen | wann sie ankamen | als sie kamen an
כל פעם שהיא התקשרה = immer wenn sie anrief | immer als sie anrief | immer wann sie anrief | immer wenn sie rief an
אני לא יודע מתי הסרט מתחיל = Ich weiß nicht, wann der Film anfängt | Ich weiß nicht, wenn der Film anfängt | Ich weiß nicht, als der Film anfängt | Ich weiß nicht, wann der Film fängt an || אני לא יודעת מתי הסרט מתחיל =
// --- während, seit(dem), sobald, bis, bevor, solange, falls ---
בזמן שאני עובד = während ich arbeite | während arbeite ich | während ich arbeiten | wann ich arbeite || בזמן שאני עובדת =
מאז שאתה כאן = seitdem du hier bist | seitdem du bist hier | seitdem bist du hier | seit du hier sein
ברגע שהוא מגיע = sobald er ankommt | sobald er kommt an | sobald kommt er an | sobald er ankommen
עד שאנחנו חוזרים = bis wir zurückkommen | bis wir kommen zurück | bis zurückkommen wir | bis wir zurückkommt || עד שאנחנו חוזרות =
לפני שאתם יוצאים = bevor ihr geht | bevor geht ihr | bevor ihr gehen | bevor ihr geht los
כל עוד הם ישנים = solange sie schlafen | solange schlafen sie | solange sie schläft | solange sie schlafen sind
אם במקרה יש לך שאלות = falls du Fragen hast | falls du hast Fragen | falls hast du Fragen | falls du Fragen habst
// --- je … desto ---
ככל שזה יותר גדול, כך יותר טוב = je größer, desto besser | je größer, desto gut | je groß, desto besser | desto größer, je besser
ככל שזה זול יותר, כך טוב יותר = je billiger, desto besser | je billiger, desto gut | je billig, desto besser | desto billiger, je besser
ככל שהוא אוכל יותר, כך הוא שמן יותר = Je mehr er isst, desto dicker wird er | Je mehr er isst, desto dicker er wird | Je mehr isst er, desto dicker wird er | Je mehr er isst, desto dick wird er
ככל שקר יותר, כך אנחנו נשארים יותר בבית = Je kälter es ist, desto mehr bleiben wir zu Hause | Je kälter es ist, desto mehr wir bleiben zu Hause | Je kälter ist es, desto mehr bleiben wir zu Hause | Je kalter es ist, desto mehr bleiben wir zu Hause || ככל שקר יותר, כך אנחנו נשארות יותר בבית =
// --- außerdem, dann, sonst, zuerst ---
חוץ מזה הוא נחמד = Außerdem ist er nett | Außerdem er ist nett | Außerdem er nett ist | Außerdem nett ist er
ואז הלכנו הביתה = Dann sind wir nach Hause gegangen | Dann wir sind nach Hause gegangen | Dann wir nach Hause gegangen sind | Dann sind wir nach Hause gegeht
אחרת אתה תהיה חולה = sonst wirst du krank | sonst du wirst krank | sonst wirst du kranke | sonst du krank wirst
קודם אני מתקלח = Zuerst dusche ich | Zuerst ich dusche | Zuerst ich mich dusche | Zuerst duschst ich || קודם אני מתקלחת =
// --- zwar … aber, nicht nur … sondern auch ---
אמנם יקר, אבל טוב = zwar teuer, aber gut | zwar teuer, sondern gut | zwar teuer, deshalb gut | zwar teuer, oder gut
לא רק יפה אלא גם זול = nicht nur schön, sondern auch billig | nicht nur schön, aber auch billig | nicht nur schön, sondern billig auch | nur nicht schön, sondern auch billig
היא לא רק שרה, היא גם רוקדת = Sie singt nicht nur, sondern tanzt auch | Sie singt nicht nur, aber tanzt auch | Sie singt nicht nur, sondern auch tanzt | Sie singt nur nicht, sondern tanzt auch
// --- deswegen, darum ---
בגלל זה הוא כועס = Deswegen ist er sauer | Deswegen er ist sauer | Deswegen er sauer ist | Trotzdem ist er sauer
בגלל זה אנחנו כאן = Darum sind wir hier | Darum wir sind hier | Darum wir hier sind | Darum ist wir hier
// --- Nebensatz zuerst: Verb, Komma, Verb ---
למרות שירד שלג, נסענו = Obwohl es geschneit hat, sind wir gefahren | Obwohl es geschneit hat, wir sind gefahren | Obwohl es hat geschneit, sind wir gefahren | Trotzdem es geschneit hat, sind wir gefahren
למרות שאני לא אוהב את זה, אני אוכל את זה = Obwohl ich es nicht mag, esse ich es | Obwohl ich es nicht mag, ich esse es | Obwohl ich mag es nicht, esse ich es | Trotzdem ich es nicht mag, esse ich es || למרות שאני לא אוהבת את זה, אני אוכלת את זה =
בזמן שהיא קוראת, הוא מבשל = Während sie liest, kocht er | Während sie liest, er kocht | Während liest sie, kocht er | Wann sie liest, kocht er
ברגע שהגשם נפסק, יצאנו = Sobald der Regen aufhörte, gingen wir raus | Sobald der Regen aufhörte, wir gingen raus | Sobald der Regen hörte auf, gingen wir raus | Sobald hörte der Regen auf, gingen wir raus
אם במקרה הוא מתקשר, תגיד לו שאני לא בבית = Falls er anruft, sag ihm, dass ich nicht zu Hause bin | Falls er anruft, sag ihm, dass ich bin nicht zu Hause | Falls er ruft an, sag ihm, dass ich nicht zu Hause bin | Falls er anruft, sag ihn, dass ich nicht zu Hause bin
כל עוד אתה גר כאן, אתה עוזר בבית = Solange du hier wohnst, hilfst du im Haushalt | Solange du hier wohnst, du hilfst im Haushalt | Solange du wohnst hier, hilfst du im Haushalt | Solange du hier wohnst, hilfst du in Haushalt
מאז שאני לומד גרמנית, אני מבין יותר = Seit ich Deutsch lerne, verstehe ich mehr | Seit ich Deutsch lerne, ich verstehe mehr | Seit ich lerne Deutsch, verstehe ich mehr | Seit ich Deutsch lerne, verstehe ich mehrere || מאז שאני לומדת גרמנית, אני מבינה יותר =
לפני שהוא הלך לישון, הוא צחצח שיניים = Bevor er ins Bett ging, putzte er sich die Zähne | Bevor er ins Bett ging, er putzte sich die Zähne | Bevor er ging ins Bett, putzte er sich die Zähne | Bevor er ins Bett ging, putzte er ihm die Zähne
עד שהוא מגיע, אני קורא ספר = Bis er kommt, lese ich ein Buch | Bis er kommt, ich lese ein Buch | Bis kommt er, lese ich ein Buch | Bis er kommt, lese ich einen Buch || עד שהוא מגיע, אני קוראת ספר =
אחרי שאכלנו, שתינו קפה = Nachdem wir gegessen hatten, tranken wir Kaffee | Nachdem wir gegessen hatten, wir tranken Kaffee | Nachdem wir gegessen waren, tranken wir Kaffee | Nachdem wir hatten gegessen, tranken wir Kaffee
ככל שאתה מדבר מהר יותר, כך אני מבין פחות = Je schneller du sprichst, desto weniger verstehe ich | Je schneller du sprichst, desto weniger ich verstehe | Je schneller sprichst du, desto weniger verstehe ich | Je schneller du sprichst, desto wenig verstehe ich || ככל שאתה מדבר מהר יותר, כך אני מבינה פחות =

=== de-real-life | גרמנית בחיים האמיתיים: רופא, משרד, דירה, טלפון | Deutsch im Alltag: Arzt, Amt, Wohnung, Telefon
--- A
// --- höfliche Bitten ---
לדעתי = meiner Meinung nach | meine Meinung nach | meiner Meinung zu | mit meiner Meinung
זה תלוי = Das kommt darauf an | Das kommt daran an | Das kommt darauf | Das kommt auf an
אני לא בטוח = Ich bin mir nicht sicher | Ich bin mich nicht sicher | Ich habe mir nicht sicher | Ich bin mir nicht sichere || אני לא בטוחה =
היית (בנימוס) יכול לחזור על זה לאט יותר? = Könnten Sie das bitte langsamer wiederholen? | Konnten Sie das bitte langsamer wiederholen? | Könnten Sie das bitte langsamer wiederholt? | Könntest Sie das bitte langsamer wiederholen?
אני רוצה (בבקשה) כרטיס לברלין = Ich hätte gern eine Fahrkarte nach Berlin | Ich hatte gern eine Fahrkarte nach Berlin | Ich hätte gern eine Fahrkarte zu Berlin | Ich hätte gern ein Fahrkarte nach Berlin
תוכל (בנימוס) בבקשה לסגור את הדלת? = Würden Sie bitte die Tür schließen? | Wurden Sie bitte die Tür schließen? | Würden Sie bitte die Tür geschlossen? | Würdest Sie bitte die Tür schließen?
אפשר לשלם בכרטיס אשראי? = Kann ich mit Kreditkarte bezahlen? | Kann ich mit Kreditkarte bezahlt? | Kann ich bei Kreditkarte bezahlen? | Kann ich mit Kreditkarte zu bezahlen?
סלח לי (בנימוס), אתה יודע איפה התחנה? = Entschuldigen Sie, wissen Sie, wo der Bahnhof ist? | Entschuldigen Sie, wissen Sie, wo ist der Bahnhof? | Entschuldigen Sie, wisst Sie, wo der Bahnhof ist? | Entschuldigen Sie, kennen Sie, wo der Bahnhof ist?
הייתי רוצה לקבוע תור = Ich möchte einen Termin vereinbaren | Ich möchte einen Termin vereinbart | Ich möchte ein Termin vereinbaren | Ich möchte einen Termin zu vereinbaren
אפשר לקבל קבלה? = Kann ich bitte eine Quittung bekommen? | Kann ich bitte einen Quittung bekommen? | Kann ich bitte eine Quittung bekommt? | Kann ich bitte eine Quittung zu bekommen?
// --- beim Arzt ---
מה כואב לך? (בנימוס) = Was tut Ihnen weh? | Was tut Sie weh? | Was tun Ihnen weh? | Wer tut Ihnen weh?
כואב לי הראש = Ich habe Kopfschmerzen | Ich bin Kopfschmerzen | Mir hat Kopfschmerzen | Ich habe Kopfschmerzen weh
כואב לי הגב = Mir tut der Rücken weh | Mich tut der Rücken weh | Mir tut den Rücken weh | Mir tun der Rücken weh
יש לי חום מאתמול = Ich habe seit gestern Fieber | Ich habe für gestern Fieber | Ich bin seit gestern Fieber | Ich habe von gestern Fieber
אני מרגיש לא טוב = Ich fühle mich nicht wohl | Ich fühle mir nicht wohl | Ich fühle nicht mich wohl | Ich bin mich nicht wohl || אני מרגישה לא טוב =
הרופא רשם לי תרופה = Der Arzt hat mir ein Medikament verschrieben | Der Arzt hat mich ein Medikament verschrieben | Der Arzt hat mir ein Medikament verschreibt | Der Arzt ist mir ein Medikament verschrieben
צריך לקחת את התרופה שלוש פעמים ביום = Das Medikament muss dreimal täglich genommen werden | Das Medikament muss dreimal täglich genommen worden | Das Medikament muss dreimal täglich nehmen werden | Das Medikament muss dreimal täglich werden genommen
אני צריך אישור מחלה = Ich brauche eine Krankschreibung | Ich brauche einen Krankschreibung | Ich brauche ein Krankschreibung | Ich brauche eine Krankschreibungen || אני צריכה אישור מחלה =
הרופא אמר שאני צריך לנוח = Der Arzt hat gesagt, ich solle mich ausruhen | Der Arzt hat gesagt, ich solle mir ausruhen | Der Arzt hat gesagt, ich solle mich auszuruhen | Der Arzt hat gesagt, ich mich ausruhen solle || הרופא אמר שאני צריכה לנוח =
// --- auf dem Amt ---
הייתי רוצה לרשום את הכתובת החדשה שלי = Ich möchte meine neue Adresse anmelden | Ich möchte meinen neuen Adresse anmelden | Ich möchte meine neue Adresse anzumelden | Ich möchte meine neue Adresse melden an
איזה מסמכים אני צריך להביא? = Welche Unterlagen muss ich mitbringen? | Welche Unterlagen muss ich mitzubringen? | Welche Unterlagen ich muss mitbringen? | Welcher Unterlagen muss ich mitbringen? || איזה מסמכים אני צריכה להביא? =
מלא (בנימוס) את הטופס הזה, בבקשה = Füllen Sie bitte dieses Formular aus | Füllen Sie bitte diesen Formular aus | Ausfüllen Sie bitte dieses Formular | Füllen Sie bitte dieses Formular an
איפה אני צריך לחתום? = Wo muss ich unterschreiben? | Wo muss ich unterschrieben? | Wo ich muss unterschreiben? | Wo muss ich zu unterschreiben? || איפה אני צריכה לחתום? =
הדרכון שלי פג תוקף = Mein Reisepass ist abgelaufen | Mein Reisepass hat abgelaufen | Mein Reisepass ist geabgelaufen | Meine Reisepass ist abgelaufen
מתי הבקשה שלי תטופל? = Wann wird mein Antrag bearbeitet? | Wann wird mein Antrag bearbeiten? | Wann werden mein Antrag bearbeitet? | Wann wird meinen Antrag bearbeitet?
// --- die Wohnung ---
אני מחפש דירת שלושה חדרים = Ich suche eine Dreizimmerwohnung | Ich suche einen Dreizimmerwohnung | Ich suche ein Dreizimmerwohnung | Ich suche eine Dreizimmerwohnungen || אני מחפשת דירת שלושה חדרים =
כמה גבוה שכר הדירה? = Wie hoch ist die Miete? | Wie hoch sind die Miete? | Wie viel ist die Miete hoch? | Wie hoch ist der Miete?
ההוצאות הנלוות כלולות בשכר הדירה? = Sind die Nebenkosten in der Miete enthalten? | Ist die Nebenkosten in der Miete enthalten? | Sind die Nebenkosten in die Miete enthalten? | Sind die Nebenkosten in der Miete enthaltet?
מתי אפשר לראות את הדירה? = Wann kann ich die Wohnung besichtigen? | Wann kann ich die Wohnung besichtigt? | Wann ich kann die Wohnung besichtigen? | Wann kann ich der Wohnung besichtigen?
הדירה פנויה מיד = Die Wohnung ist ab sofort frei | Die Wohnung ist an sofort frei | Die Wohnung ist ab sofort freie | Die Wohnung sind ab sofort frei
החימום לא עובד = Die Heizung funktioniert nicht | Die Heizung funktioniert nichts | Die Heizung nicht funktioniert | Der Heizung funktioniert nicht
בעל הבית צריך לתקן את זה = Der Vermieter muss das reparieren | Der Vermieter muss das repariert | Der Vermieter muss das zu reparieren | Der Vermieter muss reparieren das
// --- am Telefon ---
מדברת אנה שמידט (בטלפון) = Hier spricht Anna Schmidt | Hier spreche Anna Schmidt | Hier sprecht Anna Schmidt | Hier Anna Schmidt spricht
אפשר לדבר עם גברת מילר, בבקשה? = Kann ich bitte Frau Müller sprechen? | Kann ich bitte zu Frau Müller sprechen? | Kann ich bitte Frau Müller spreche? | Kann ich bitte Frau Müllers sprechen?
אני מעביר אותך (בנימוס) = Ich verbinde Sie | Ich verbinde Ihnen | Ich verbinden Sie | Ich verbindet Sie || אני מעבירה אותך (בנימוס) =
היא לא נמצאת כרגע = Sie ist im Moment nicht da | Sie ist am Moment nicht da | Sie ist im Moment nichts da | Sie hat im Moment nicht da
אפשר להשאיר הודעה? = Kann ich eine Nachricht hinterlassen? | Kann ich einen Nachricht hinterlassen? | Kann ich eine Nachricht hinterlassen haben? | Kann ich eine Nachricht zu hinterlassen?
תחזור (בנימוס) אליי, בבקשה = Rufen Sie mich bitte zurück | Rufen Sie mir bitte zurück | Zurückrufen Sie mich bitte | Rufen Sie mich bitte an zurück
סליחה, טעיתי במספר = Entschuldigung, ich habe mich verwählt | Entschuldigung, ich habe mir verwählt | Entschuldigung, ich bin mich verwählt | Entschuldigung, ich habe mich geverwählt
// --- E-Mails und Briefe ---
תודה רבה על המייל שלך (בנימוס) = Vielen Dank für Ihre E-Mail | Vielen Dank für Ihrer E-Mail | Vielen Dank über Ihre E-Mail | Viele Dank für Ihre E-Mail
מצורפים קורות החיים שלי = Anbei finden Sie meinen Lebenslauf | Anbei finden Sie mein Lebenslauf | Anbei finden Sie meinem Lebenslauf | Anbei Sie finden meinen Lebenslauf
אני מצפה לתשובתך (בנימוס) = Ich freue mich auf Ihre Antwort | Ich freue mir auf Ihre Antwort | Ich freue mich auf Ihrer Antwort | Ich freue mich für Ihre Antwort
אני כותב לך (בנימוס) בקשר למודעה = Ich schreibe Ihnen wegen der Anzeige | Ich schreibe Sie wegen der Anzeige | Ich schreibe Ihnen wegen die Anzeige | Ich schreibe Ihnen wegen des Anzeige || אני כותבת לך (בנימוס) בקשר למודעה =
אשמח אם תוכל (בנימוס) להתקשר אליי = Ich würde mich freuen, wenn Sie mich anrufen könnten | Ich würde mich freuen, wenn Sie mir anrufen könnten | Ich würde mich freuen, wenn Sie könnten mich anrufen | Ich würde mir freuen, wenn Sie mich anrufen könnten
הייתי רוצה לבטל את המנוי שלי = Ich möchte mein Abonnement kündigen | Ich möchte meinen Abonnement kündigen | Ich möchte mein Abonnement zu kündigen | Ich möchte mein Abonnement gekündigt
// --- Meinungen ---
לדעתי זה רעיון טוב = Meiner Meinung nach ist das eine gute Idee | Meiner Meinung nach das ist eine gute Idee | Meine Meinung nach ist das eine gute Idee | Meiner Meinung nach ist das ein gute Idee
אני בדעה שאתה צודק = Ich bin der Meinung, dass du recht hast | Ich bin der Meinung, dass du hast recht | Ich habe die Meinung, dass du recht hast | Ich bin die Meinung, dass du recht hast
בזה אני מסכים איתך = Da stimme ich dir zu | Da stimme ich dich zu | Da ich stimme dir zu | Da stimme ich mit dir zu || בזה אני מסכימה איתך =
יש לי דעה אחרת = Ich bin anderer Meinung | Ich bin andere Meinung | Ich habe anderer Meinung | Ich bin anderen Meinung
מה דעתך? (בנימוס) = Was meinen Sie? | Was meinst Sie? | Was meinen Ihnen? | Was meint Sie?
--- B
אילו ידעתי שהמשרד סגור, לא הייתי בא = Wenn ich gewusst hätte, dass das Büro geschlossen ist, wäre ich nicht gekommen | Wenn ich gewusst hätte, dass das Büro geschlossen ist, hätte ich nicht gekommen | Wenn ich gewusst hätte, dass das Büro ist geschlossen, wäre ich nicht gekommen | Wenn ich gewusst hätte, dass das Büro geschlossen ist, ich wäre nicht gekommen || אילו ידעתי שהמשרד סגור, לא הייתי באה =
הרופא אמר שאני לא צריך לבוא שוב = Der Arzt sagte, ich müsse nicht wiederkommen | Der Arzt sagte, ich müsse nicht wiederzukommen | Der Arzt sagte, ich nicht wiederkommen müsse | Der Arzt sagte, ich müssen nicht wiederkommen || הרופא אמר שאני לא צריכה לבוא שוב =
הדירה שראינו אתמול הייתה יקרה מדי = Die Wohnung, die wir gestern besichtigt haben, war zu teuer | Die Wohnung, der wir gestern besichtigt haben, war zu teuer | Die Wohnung, die wir gestern haben besichtigt, war zu teuer | Die Wohnung, die wir gestern besichtigt haben, war zu teurer
המכתב נשלח לפני שבוע, אבל עוד לא קיבלתי תשובה = Der Brief wurde vor einer Woche geschickt, aber ich habe noch keine Antwort bekommen | Der Brief wurde vor einer Woche geschickt, aber habe ich noch keine Antwort bekommen | Der Brief wurde vor eine Woche geschickt, aber ich habe noch keine Antwort bekommen | Der Brief wurde vor einer Woche geschickt, aber ich habe noch kein Antwort bekommen
הייתי רוצה לדעת אם הדירה עדיין פנויה = Ich würde gern wissen, ob die Wohnung noch frei ist | Ich würde gern wissen, ob die Wohnung ist noch frei | Ich würde gern wissen, wenn die Wohnung noch frei ist | Ich wurde gern wissen, ob die Wohnung noch frei ist
תוכל (בנימוס) להגיד לי מתי הרכבת הבאה יוצאת? = Könnten Sie mir sagen, wann der nächste Zug abfährt? | Könnten Sie mir sagen, wann fährt der nächste Zug ab? | Könnten Sie mir sagen, wann der nächste Zug fährt ab? | Könnten Sie mich sagen, wann der nächste Zug abfährt?
אני מתקשר בקשר לדירה שהופיעה בעיתון = Ich rufe wegen der Wohnung an, die in der Zeitung stand | Ich rufe wegen der Wohnung an, der in der Zeitung stand | Ich rufe wegen die Wohnung an, die in der Zeitung stand | Ich anrufe wegen der Wohnung, die in der Zeitung stand || אני מתקשרת בקשר לדירה שהופיעה בעיתון =
אחרי שמילאתי את הטופס, הייתי צריך לחכות שעה = Nachdem ich das Formular ausgefüllt hatte, musste ich eine Stunde warten | Nachdem ich das Formular ausgefüllt hatte, ich musste eine Stunde warten | Nachdem ich das Formular ausgefüllt war, musste ich eine Stunde warten | Nachdem ich das Formular hatte ausgefüllt, musste ich eine Stunde warten || אחרי שמילאתי את הטופס, הייתי צריכה לחכות שעה =
לדעתי, הדירה גדולה מספיק בשבילנו = Meiner Meinung nach ist die Wohnung groß genug für uns | Meiner Meinung nach die Wohnung ist groß genug für uns | Meiner Meinung nach ist die Wohnung genug groß für uns | Meiner Meinung nach ist die Wohnung groß genug für wir
המנהל רוצה שאני אעבוד גם בסוף השבוע = Der Chef will, dass ich auch am Wochenende arbeite | Der Chef will, dass ich arbeite auch am Wochenende | Der Chef will, dass ich auch am Wochenende zu arbeiten | Der Chef will, ich auch am Wochenende arbeite
אני לא מסכים איתך, כי המחיר גבוה מדי = Da stimme ich dir nicht zu, weil der Preis zu hoch ist | Da stimme ich dir nicht zu, weil der Preis ist zu hoch | Da stimme ich dich nicht zu, weil der Preis zu hoch ist | Da ich stimme dir nicht zu, weil der Preis zu hoch ist || אני לא מסכימה איתך, כי המחיר גבוה מדי =
כואב לי הגרון מאז יום שני = Ich habe seit Montag Halsschmerzen | Ich habe für Montag Halsschmerzen | Ich bin seit Montag Halsschmerzen | Mir hat seit Montag Halsschmerzen
תוכל (בנימוס) להמליץ לי על רופא טוב? = Können Sie mir einen guten Arzt empfehlen? | Können Sie mich einen guten Arzt empfehlen? | Können Sie mir ein guten Arzt empfehlen? | Können Sie mir einen guten Arzt empfohlen?
שכחתי להביא את הדרכון שלי = Ich habe vergessen, meinen Reisepass mitzubringen | Ich habe vergessen, meinen Reisepass zu mitbringen | Ich habe vergessen, mein Reisepass mitzubringen | Ich bin vergessen, meinen Reisepass mitzubringen
החוזה צריך להיחתם עד יום שישי = Der Vertrag muss bis Freitag unterschrieben werden | Der Vertrag muss bis Freitag unterschrieben worden | Der Vertrag muss bis Freitag unterschreiben werden | Der Vertrag muss bis Freitag werden unterschrieben
אני מחפש דירה שקרובה לעבודה שלי = Ich suche eine Wohnung, die nah an meiner Arbeit liegt | Ich suche eine Wohnung, der nah an meiner Arbeit liegt | Ich suche eine Wohnung, die liegt nah an meiner Arbeit | Ich suche eine Wohnung, die nah an meine Arbeit liegt || אני מחפשת דירה שקרובה לעבודה שלי =
אם יש לך (בנימוס) שאלות, אתה מוזמן לפנות אליי = Wenn Sie Fragen haben, können Sie sich gern an mich wenden | Wenn Sie Fragen haben, Sie können sich gern an mich wenden | Wenn Sie Fragen haben, können Sie sich gern an mir wenden | Wenn Sie haben Fragen, können Sie sich gern an mich wenden
אני מתנצל על האיחור = Ich entschuldige mich für die Verspätung | Ich entschuldige mir für die Verspätung | Ich entschuldige mich über die Verspätung | Ich entschuldige mich für der Verspätung || אני מתנצלת על האיחור =
הוא אמר שהחבילה תגיע מחר = Er sagte, das Paket werde morgen ankommen | Er sagte, das Paket werde morgen anzukommen | Er sagte, das Paket morgen ankommen werde | Er sagte, das Paket werdet morgen ankommen
יום רביעי יתאים לי יותר = Mittwoch würde mir besser passen | Mittwoch würde mich besser passen | Mittwoch wurde mir besser passen | Mittwoch würde mir gut passen
אנחנו מחפשים מישהו שיטפל בכלב שלנו = Wir suchen jemanden, der sich um unseren Hund kümmert | Wir suchen jemanden, den sich um unseren Hund kümmert | Wir suchen jemanden, der sich für unseren Hund kümmert | Wir suchen jemanden, der kümmert sich um unseren Hund || אנחנו מחפשות מישהו שיטפל בכלב שלנו =
למרות שהייתי חולה, הלכתי לעבודה = Obwohl ich krank war, bin ich zur Arbeit gegangen | Obwohl ich krank war, ich bin zur Arbeit gegangen | Obwohl ich krank war, habe ich zur Arbeit gegangen | Obwohl ich war krank, bin ich zur Arbeit gegangen
אני צריך לבטל את התור שלי, כי אני חולה = Ich muss meinen Termin absagen, weil ich krank bin | Ich muss meinen Termin absagen, weil ich bin krank | Ich muss meinen Termin abzusagen, weil ich krank bin | Ich muss mein Termin absagen, weil ich krank bin || אני צריכה לבטל את התור שלי, כי אני חולה =
שכר הדירה משולם בתחילת כל חודש = Die Miete wird am Anfang jedes Monats bezahlt | Die Miete wird am Anfang jedes Monats bezahlen | Die Miete werden am Anfang jedes Monats bezahlt | Die Miete wird am Anfang jedem Monat bezahlt
הייתי צריך להתקשר קודם = Ich hätte vorher anrufen sollen | Ich hätte vorher anrufen gesollt | Ich hätte vorher angerufen sollen | Ich wäre vorher anrufen sollen || הייתי צריכה להתקשר קודם =
תודה רבה על העזרה שלך (בנימוס) = Vielen Dank für Ihre Hilfe | Vielen Dank für Ihrer Hilfe | Vielen Dank über Ihre Hilfe | Viele Dank für Ihre Hilfe
אני שמח שמצאנו דירה כל כך יפה = Ich freue mich, dass wir so eine schöne Wohnung gefunden haben | Ich freue mich, dass wir so eine schöne Wohnung haben gefunden | Ich freue mich, dass wir so ein schöne Wohnung gefunden haben | Ich freue mir, dass wir so eine schöne Wohnung gefunden haben || אני שמחה שמצאנו דירה כל כך יפה =
בבקשה תענה (בנימוס) עד סוף החודש = Bitte antworten Sie bis Ende des Monats | Bitte antworten Sie bis Ende der Monats | Bitte antworten Sie bis Ende des Monat | Bitte antworten Sie bis Ende dem Monat
הבעיה היא שהשכנים רועשים מאוד = Das Problem ist, dass die Nachbarn sehr laut sind | Das Problem ist, dass die Nachbarn sind sehr laut | Der Problem ist, dass die Nachbarn sehr laut sind | Das Problem ist, dass die Nachbarn sehr lauten sind
במקומך הייתי מדבר עם בעל הבית = An deiner Stelle würde ich mit dem Vermieter sprechen | An deiner Stelle ich würde mit dem Vermieter sprechen | An deiner Stelle würde ich mit den Vermieter sprechen | An deiner Stelle würde ich mit dem Vermieter gesprochen || במקומך הייתי מדברת עם בעל הבית =
אפשר לדבר איתך רגע? (בנימוס) = Kann ich kurz mit Ihnen sprechen? | Kann ich kurz mit Sie sprechen? | Kann ich kurz mit Ihnen spreche? | Kann ich kurz Ihnen sprechen?
הוא שאל אם אפשר לשלם במזומן = Er fragte, ob man bar bezahlen könne | Er fragte, ob man bar könne bezahlen | Er fragte, wenn man bar bezahlen könne | Er fragte, ob man bar zu bezahlen könne
מה היית ממליץ לי לעשות? (בנימוס) = Was würden Sie mir raten? | Was würden Sie mich raten? | Was wurden Sie mir raten? | Was würdet Sie mir raten?
לפני שאתה חותם, תקרא את החוזה! = Bevor du unterschreibst, lies den Vertrag! | Bevor du unterschreibst, liest den Vertrag! | Bevor unterschreibst du, lies den Vertrag! | Bevor du unterschreibst, lies dem Vertrag!
אני רוצה להתלונן על הרעש = Ich möchte mich über den Lärm beschweren | Ich möchte mir über den Lärm beschweren | Ich möchte mich über dem Lärm beschweren | Ich möchte mich für den Lärm beschweren
המכונית שלי נגררה, ואני לא יודע למה = Mein Auto wurde abgeschleppt, und ich weiß nicht, warum | Mein Auto wurde abgeschleppt, und weiß ich nicht, warum | Mein Auto wurde geabschleppt, und ich weiß nicht, warum | Mein Auto hat abgeschleppt, und ich weiß nicht, warum || המכונית שלי נגררה, ואני לא יודעת למה =
הייתי שמח אם נוכל לקבוע פגישה בשבוע הבא = Ich würde mich freuen, wenn wir nächste Woche einen Termin vereinbaren könnten | Ich würde mich freuen, wenn wir nächste Woche einen Termin könnten vereinbaren | Ich würde mir freuen, wenn wir nächste Woche einen Termin vereinbaren könnten | Ich würde mich freuen, wenn wir nächster Woche einen Termin vereinbaren könnten || הייתי שמחה אם נוכל לקבוע פגישה בשבוע הבא =
--- C
// --- könnten, würden, hätten: du, ihr, Sie ---
אתה יכול לעזור לי? (היית יכול) = Könntest du mir helfen? | Könnten du mir helfen? | Könntet du mir helfen? | Könntest du mich helfen?
אתם יכולים לחכות רגע? (הייתם יכולים) = Könntet ihr kurz warten? | Könnten ihr kurz warten? | Könntest ihr kurz warten? | Könntet ihr kurz wartet?
אתה (בנימוס) יכול לאיית את זה? = Könnten Sie das buchstabieren? | Könntest Sie das buchstabieren? | Könnten Sie das buchstabiert? | Konnten Sie das buchstabieren?
אתה (בנימוס) יכול להראות לי את הדרך? = Könnten Sie mir den Weg zeigen? | Könnten Sie mich den Weg zeigen? | Könnten Sie mir der Weg zeigen? | Könnten Sie mir den Weg gezeigt?
אתה (בנימוס) יכול להסביר לי את זה? = Könnten Sie mir das erklären? | Könnten Sie mich das erklären? | Könnten Sie mir das erklärt? | Könnten Sie mir das zu erklären?
תדבר (בנימוס) לאט יותר, בבקשה = Würden Sie bitte langsamer sprechen? | Würden Sie bitte langsam sprechen? | Würdest Sie bitte langsamer sprechen? | Würden Sie bitte langsamer sprecht?
תפתח את החלון, בבקשה (אתה) = Würdest du bitte das Fenster aufmachen? | Würdest du bitte das Fenster aufzumachen? | Würdest du bitte den Fenster aufmachen? | Würdet du bitte das Fenster aufmachen?
תביאו את הספרים, בבקשה (אתם) = Würdet ihr bitte die Bücher mitbringen? | Würdet ihr bitte die Bücher mitzubringen? | Würden ihr bitte die Bücher mitbringen? | Würdest ihr bitte die Bücher mitbringen?
יש לך (בנימוס) רגע? = Hätten Sie einen Moment Zeit? | Hatten Sie einen Moment Zeit? | Hättet Sie einen Moment Zeit? | Hätten Sie ein Moment Zeit?
אני רוצה (בבקשה) קפה עם חלב = Ich hätte gern einen Kaffee mit Milch | Ich hätte gern ein Kaffee mit Milch | Ich hatte gern einen Kaffee mit Milch | Ich hätte gern einen Kaffee mit Milche
אנחנו רוצים (בבקשה) את החשבון = Wir hätten gern die Rechnung | Wir hätten gern der Rechnung | Wir hatten gern die Rechnung | Wir hättet gern die Rechnung || אנחנו רוצות (בבקשה) את החשבון =
היא רוצה (בבקשה) חדר עם נוף לים = Sie hätte gern ein Zimmer mit Meerblick | Sie hätte gern einen Zimmer mit Meerblick | Sie hatte gern ein Zimmer mit Meerblick | Sie hätten gern ein Zimmer mit Meerblick
// --- Mir tut … weh: alle Personen ---
הראש כואב לי = Mir tut der Kopf weh | Mich tut der Kopf weh | Mir tut den Kopf weh | Ich tut der Kopf weh
כואבת לך הבטן? = Tut dir der Bauch weh? | Tut dich der Bauch weh? | Tut dir den Bauch weh? | Tust dir der Bauch weh?
כואבת לו השן = Ihm tut der Zahn weh | Ihn tut der Zahn weh | Ihm tut den Zahn weh | Er tut der Zahn weh
כואבת לה היד = Ihr tut die Hand weh | Sie tut die Hand weh | Ihr tut der Hand weh | Ihre tut die Hand weh
כואבות לנו הרגליים = Uns tun die Beine weh | Uns tut die Beine weh | Wir tun die Beine weh | Uns tun den Beinen weh
כואבות לכם העיניים? = Tun euch die Augen weh? | Tut euch die Augen weh? | Tun ihr die Augen weh? | Tun euch den Augen weh?
כואב להם הגב = Ihnen tut der Rücken weh | Sie tut der Rücken weh | Ihnen tun der Rücken weh | Ihnen tut den Rücken weh
כואב לך (בנימוס) הגרון? = Tut Ihnen der Hals weh? | Tut Sie der Hals weh? | Tut Ihnen den Hals weh? | Tun Ihnen der Hals weh?
// --- beim Arzt ---
יש לי שיעול = Ich habe Husten | Ich bin Husten | Mir hat Husten | Ich habe ein Husten
יש לה נזלת = Sie hat Schnupfen | Sie ist Schnupfen | Ihr hat Schnupfen | Sie hat einen Schnupfen haben
הוא הצטנן = Er hat sich erkältet | Er hat ihn erkältet | Er ist sich erkältet | Er hat sich geerkältet
אני אלרגי לאגוזים = Ich bin allergisch gegen Nüsse | Ich bin allergisch für Nüsse | Ich habe allergisch gegen Nüsse | Ich bin allergisch gegen Nüssen || אני אלרגית לאגוזים =
אתה (בנימוס) צריך לקחת את הכדורים האלה = Sie müssen diese Tabletten nehmen | Sie müssen diese Tabletten zu nehmen | Sie müsst diese Tabletten nehmen | Sie müssen diesen Tabletten nehmen
קח (בנימוס) את התרופה אחרי האוכל = Nehmen Sie das Medikament nach dem Essen | Nehmen Sie das Medikament nach das Essen | Nimm Sie das Medikament nach dem Essen | Sie nehmen das Medikament nach dem Essen?
// --- Imperativ mit Sie ---
שב (בנימוס), בבקשה = Setzen Sie sich bitte | Setzen Sie bitte | Setzen Sie Ihnen bitte | Setzt Sie sich bitte
חכה (בנימוס) רגע, בבקשה = Warten Sie bitte einen Moment | Warten Sie bitte ein Moment | Wartet Sie bitte einen Moment | Sie warten bitte einen Moment
היכנס (בנימוס), בבקשה = Kommen Sie bitte herein | Kommen Sie bitte ein | Herein kommen Sie bitte | Kommt Sie bitte herein
התקשר (בנימוס) אליי מחר = Rufen Sie mich morgen an | Rufen Sie mir morgen an | Anrufen Sie mich morgen | Rufen Sie mich morgen
אל תשכח (בנימוס) את המסמכים = Vergessen Sie die Unterlagen nicht | Vergessen Sie nicht die Unterlagen nicht | Vergisst Sie die Unterlagen nicht | Vergessen Sie den Unterlagen nicht
// --- Ihr, Ihre, Ihren, Ihrem ---
השם שלך (בנימוס) = Ihr Name | Ihre Name | Ihren Name | Ihrem Name
הכתובת שלך (בנימוס) = Ihre Adresse | Ihr Adresse | Ihren Adresse | Ihrer Adresse
אני צריך את הדרכון שלך (בנימוס) = Ich brauche Ihren Reisepass | Ich brauche Ihr Reisepass | Ich brauche Ihrem Reisepass | Ich brauche Ihre Reisepass || אני צריכה את הדרכון שלך (בנימוס) =
דיברתי עם הבוס שלך (בנימוס) = Ich habe mit Ihrem Chef gesprochen | Ich habe mit Ihren Chef gesprochen | Ich habe mit Ihr Chef gesprochen | Ich habe mit Ihrer Chef gesprochen
מספר הטלפון שלך (בנימוס) = Ihre Telefonnummer | Ihr Telefonnummer | Ihren Telefonnummer | Ihrem Telefonnummer
// --- Amt, Bank, Post ---
אני רוצה לפתוח חשבון בנק = Ich möchte ein Konto eröffnen | Ich möchte einen Konto eröffnen | Ich möchte ein Konto zu eröffnen | Ich möchte ein Konto eröffnet
הייתי רוצה לשלוח את החבילה הזאת לישראל = Ich möchte dieses Paket nach Israel schicken | Ich möchte diesen Paket nach Israel schicken | Ich möchte dieses Paket zu Israel schicken | Ich möchte dieses Paket nach Israel geschickt
כמה זמן זה לוקח? = Wie lange dauert das? | Wie lange nimmt das? | Wie viel dauert das? | Wie lange dauern das?
אני צריך לחדש את הוויזה שלי = Ich muss mein Visum verlängern | Ich muss meinen Visum verlängern | Ich muss mein Visum zu verlängern | Ich muss mein Visum verlängert || אני צריכה לחדש את הוויזה שלי =
המשרד פתוח מתשע עד שתיים = Das Amt ist von neun bis zwei geöffnet | Das Amt ist von neun zu zwei geöffnet | Das Amt ist ab neun bis zwei geöffnen | Das Amt hat von neun bis zwei geöffnet
לאיזה חלון אני צריך לגשת? = An welchen Schalter muss ich gehen? | An welchem Schalter muss ich gehen? | Zu welcher Schalter muss ich gehen? | An welchen Schalter ich muss gehen? || לאיזה חלון אני צריכה לגשת? =
// --- Wohnung ---
הדירה בקומה השלישית = Die Wohnung liegt im dritten Stock | Die Wohnung liegt im dritte Stock | Die Wohnung liegt in dritten Stock | Die Wohnung liegt auf dem dritte Stock
יש מעלית? = Gibt es einen Aufzug? | Gibt es ein Aufzug? | Gibt es einem Aufzug? | Hat es einen Aufzug?
אסור להחזיק חיות מחמד = Haustiere sind nicht erlaubt | Haustiere ist nicht erlaubt | Haustiere sind nicht erlaubten | Haustiere sind nicht erlaubet
אני רוצה לשכור את הדירה = Ich möchte die Wohnung mieten | Ich möchte die Wohnung vermieten | Ich möchte die Wohnung zu mieten | Ich möchte der Wohnung mieten
השכן שלמטה מתלונן על הרעש = Der Nachbar unten beschwert sich über den Lärm | Der Nachbar unten beschwert sich über dem Lärm | Der Nachbar unten beschwert ihn über den Lärm | Der Nachbar unten beschwert sich für den Lärm
// --- Telefon und E-Mail ---
עם מי אני מדבר? = Mit wem spreche ich? | Mit wen spreche ich? | Mit wer spreche ich? | Womit spreche ich? || עם מי אני מדברת? =
הקו תפוס = Die Leitung ist besetzt | Die Leitung hat besetzt | Die Leitung ist besetzen | Der Leitung ist besetzt
אחזור אליך מאוחר יותר = Ich rufe dich später zurück | Ich rufe dir später zurück | Ich zurückrufe dich später | Ich rufe dich später an zurück
מצורף החשבון = Anbei sende ich Ihnen die Rechnung | Anbei sende ich Sie die Rechnung | Anbei ich sende Ihnen die Rechnung | Anbei sende ich Ihnen der Rechnung
תודה מראש = Vielen Dank im Voraus | Vielen Dank in Voraus | Viele Dank im Voraus | Vielen Dank am Voraus
אני מצפה לשמוע ממך (בנימוס) = Ich freue mich darauf, von Ihnen zu hören | Ich freue mich darauf, von Ihnen hören | Ich freue mich darauf, von Sie zu hören | Ich freue mir darauf, von Ihnen zu hören
// --- Meinungen ---
אני חושב שזה רעיון טוב = Ich finde, dass das eine gute Idee ist | Ich finde, dass das ist eine gute Idee | Ich finde, dass das ein gute Idee ist | Ich finde, das eine gute Idee ist || אני חושבת שזה רעיון טוב =
אני מסכים לגמרי = Ich bin völlig einverstanden | Ich habe völlig einverstanden | Ich bin völlig einverstehen | Ich bin völlig einverstandener || אני מסכימה לגמרי =
אתה צודק = Du hast recht | Du bist recht | Du hast rechts | Du hat recht
אתה (בנימוס) צודק = Sie haben recht | Sie sind recht | Sie hat recht | Sie haben rechts
אתה טועה = Du irrst dich | Du irrst dir | Du irrt dich | Du bist dich geirrt
אני לא חושב כך = Das finde ich nicht | Das finde ich nichts | Das ich finde nicht | Das finde nicht ich || אני לא חושבת כך =
מצד אחד ... מצד שני = einerseits … andererseits | eine Seite … andere Seite | einerseits … zweiterseits | einseitig … andersseitig
לדעתה זה יקר מדי = Ihrer Meinung nach ist das zu teuer | Ihre Meinung nach ist das zu teuer | Ihrer Meinung nach das ist zu teuer | Seiner Meinung nach ist das zu teuer
// --- Termine, Restaurant, Höflichkeit ---
יש לך (בנימוס) זמן ביום שלישי? = Haben Sie am Dienstag Zeit? | Haben Sie im Dienstag Zeit? | Haben Sie am Dienstag Zeiten? | Hat Sie am Dienstag Zeit?
התור נדחה ליום חמישי = Der Termin wurde auf Donnerstag verschoben | Der Termin wurde auf Donnerstag verschiebt | Der Termin wurde an Donnerstag verschoben | Der Termin hat auf Donnerstag verschoben
אני צריך לבטל את הפגישה = Ich muss den Termin absagen | Ich muss den Termin abzusagen | Ich muss dem Termin absagen | Ich muss den Termin sagen ab || אני צריכה לבטל את הפגישה =
מתי נוח לך? (בנימוס) = Wann passt es Ihnen? | Wann passt es Sie? | Wann passen es Ihnen? | Wann passt Ihnen es?
זה מתאים לי = Das passt mir | Das passt mich | Das passe mir | Das passt ich
אפשר להחליף את זה? = Kann ich das umtauschen? | Kann ich das umzutauschen? | Kann ich das tauschen um? | Kann ich das umgetauscht?
השולחן הזה פנוי? = Ist dieser Tisch frei? | Ist diesen Tisch frei? | Ist dieser Tisch freier? | Sind dieser Tisch frei?
אני מעדיף לשבת בחוץ = Ich sitze lieber draußen | Ich sitze mehr gern draußen | Ich sitze lieber außen | Ich lieber sitze draußen || אני מעדיפה לשבת בחוץ =
אפשר לשאול אותך שאלה? (בנימוס) = Darf ich Ihnen eine Frage stellen? | Darf ich Sie eine Frage stellen? | Darf ich Ihnen einen Frage stellen? | Darf ich Ihnen eine Frage stellt?
תודה, זה נחמד מאוד מצדך (בנימוס) = Danke, das ist sehr nett von Ihnen | Danke, das ist sehr nett von Sie | Danke, das ist sehr nett von Ihrer | Danke, das ist sehr nett für Ihnen
אין בעד מה = Gern geschehen | Gern gescheht | Gern geschah | Gut geschehen

`, "levels-more-de.js");
  LEVELS_DE.push(...more.levels);
  Object.assign(LEVEL_B_DE, more.B);
  Object.assign(LEVEL_C_DE, more.C);
  CHECKPOINTS_DE.push(...more.checkpoints);
})();
