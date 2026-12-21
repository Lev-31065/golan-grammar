// levels-more-en.js — 8 more levels at the TOP of the English course (Daniel 2026-12-21: "let's write more levels"):
// the past perfect, reported speech, the third conditional, modal perfects, used to, more futures, connectors, and question tags. Each level has an A part, a B part (mixing in earlier topics) and a C part (more forms).
//
// ⚠️ Written by Claude's writers. Nobody has checked these lists yet.
//
// The same plain text as levels-en.js and levels-more-he.js (see there for how a level and a line look).
// It loads after levels-more-he.js (readMoreLevels) and before words.js, and adds its levels after the
// course's own: LEVELS_EN, LEVEL_B_EN, LEVEL_C_EN, CHECKPOINTS_EN.
(function addMoreEnglish() {
  const more = readMoreLevels(String.raw`
=== en-past-perfect | עבר מושלם: had done | Past perfect: had done
--- A
// --- had + צורה שלישית ---
הלכתי (עם had) = I had gone | I had went | I had go | I had goed # go
הוא אכל (עם had) = he had eaten | he had ate | he had eat | he had eated # eat
היא ראתה (עם had) = she had seen | she had saw | she had see | she had seed # see
הם עזבו (עם had) = they had left | they had leaved | they had leave | they had lefted # leave
עשינו (עם had) = we had done | we had did | we had do | we had doed # do
שכחת (עם had) = you had forgotten | you had forgetted | you had forget | you had forgotted # forget
הוא כתב (עם had) = he had written | he had wrote | he had writed | he had write # write
// --- שלילה, שאלה, קיצור ---
היא לא ראתה (עם had) = she hadn't seen | she hadn't saw | she didn't had seen | she hadn't see
לא סיימנו (עם had) = we hadn't finished | we didn't had finished | we hadn't finish | we haven't had finished
האם הוא עזב? (עם had) = had he left? | did he had left? | had he leaved? | had left he?
הוא כבר הלך (בקיצור, עם had) = he'd already gone | he'd already went | he'd already go | he's already went
// --- כבר: קרה עוד לפני ---
כשהגעתי לתחנה, הרכבת כבר יצאה = When I got to the station, the train had already left | When I got to the station, the train has already left | When I got to the station, the train had already leave | When I got to the station, the train was already leave
כשהתקשרתי, הוא כבר הלך לישון = When I called, he had already gone to bed | When I called, he has already gone to bed | When I called, he had already went to bed | When I called, he had already go to bed
כשהגענו, הסרט כבר התחיל = When we arrived, the movie had already started | When we arrived, the movie has already started | When we arrived, the movie had already start | When we arrived, the movie was already start
כשהגעתי הביתה, אמא כבר בישלה ארוחת ערב = When I got home, Mom had already cooked dinner | When I got home, Mom has already cooked dinner | When I got home, Mom had already cook dinner | When I got home, Mom had already cooking dinner
כשהיא התעוררה, כולם כבר יצאו = When she woke up, everyone had already gone out | When she woke up, everyone has already gone out | When she woke up, everyone had already went out | When she woke up, everyone have already gone out
כשיצאנו, הגשם כבר נפסק = When we went out, the rain had already stopped | When we went out, the rain has already stopped | When we went out, the rain had already stop | When we went out, the rain had already stoped
הם כבר מכרו את כל הכרטיסים כשהגענו לקופה = They had already sold all the tickets when we got to the box office | They have already sold all the tickets when we got to the box office | They had already selled all the tickets when we got to the box office | They had already sell all the tickets when we got to the box office
// --- just: בדיוק ---
הוא בדיוק יצא כשהגעתי = He had just left when I arrived | He has just left when I arrived | He had just leaved when I arrived | He had just leave when I arrived
השיעור בדיוק התחיל כשנכנסתי = The lesson had just started when I came in | The lesson has just started when I came in | The lesson had just start when I came in | The lesson had just starting when I came in
// --- never ... before: אף פעם לפני כן ---
מעולם לא ראיתי שלג לפני הטיול ההוא = I had never seen snow before that trip | I have never seen snow before that trip | I had never saw snow before that trip | I had never see snow before that trip
לא הכרתי אותו כי מעולם לא פגשתי אותו קודם = I didn't recognize him because I had never met him before | I didn't recognize him because I have never met him before | I didn't recognize him because I had never meet him before | I didn't recognize him because I hadn't never met him before
לפני הקיץ ההוא, היא מעולם לא הייתה בפריז = Before that summer, she had never been to Paris | Before that summer, she has never been to Paris | Before that summer, she had never went to Paris | Before that summer, she had never be to Paris
היא מעולם לא טסה במטוס לפני שהיא נסעה ללונדון = She had never flown on a plane before she went to London | She has never flown on a plane before she went to London | She had never flew on a plane before she went to London | She had never fly on a plane before she went to London
לפני שהוא הצטרף לקבוצה, הוא מעולם לא שיחק כדורסל = Before he joined the team, he had never played basketball | Before he joined the team, he has never played basketball | Before he joined the team, he had never play basketball | Before he joined the team, he hadn't never played basketball
// --- למה? כי משהו קרה קודם ---
הוא היה עייף כי הוא עבד כל היום = He was tired because he had worked all day | He was tired because he has worked all day | He was tired because he had work all day | He was tired because he was worked all day
היא בכתה כי היא איבדה את הכלב שלה = She was crying because she had lost her dog | She was crying because she has lost her dog | She was crying because she had losed her dog | She was crying because she was lost her dog
הייתי רעב כי לא אכלתי כלום כל היום = I was hungry because I hadn't eaten anything all day | I was hungry because I haven't eaten anything all day | I was hungry because I hadn't ate anything all day | I was hungry because I didn't had eaten anything all day || הייתי רעבה כי לא אכלתי כלום כל היום =
הם שמחו כי הם ניצחו במשחק = They were happy because they had won the game | They were happy because they have won the game | They were happy because they had winned the game | They were happy because they had win the game
// --- by the time: עד ש... ---
עד שהגענו, כולם כבר הלכו = By the time we arrived, everyone had already left | By the time we arrived, everyone has already left | By the time we arrived, everyone had already leave | By the time we arrived, everyone have already left
עד שהמשטרה הגיעה, הגנב ברח = By the time the police arrived, the thief had run away | By the time the police arrived, the thief had ran away | By the time the police arrived, the thief has run away | By the time the police arrived, the thief had runned away
עד שהוא התעורר, השמש כבר זרחה = By the time he woke up, the sun had already risen | By the time he woke up, the sun had already rose | By the time he woke up, the sun has already risen | By the time he woke up, the sun had already rised
עד שהיא הייתה בת עשר, היא כבר קראה מאות ספרים = By the time she was ten, she had already read hundreds of books | By the time she was ten, she has already read hundreds of books | By the time she was ten, she had already readed hundreds of books | By the time she was ten, she had already read hundred of books
// --- before / after ---
אחרי שהיא סיימה את שיעורי הבית, היא יצאה לשחק = After she had finished her homework, she went out to play | After she had finish her homework, she went out to play | After she has finished her homework, she went out to play | After she had finished her homework, she goes out to play
הוא נעל את הדלת אחרי שכולם יצאו = He locked the door after everyone had left | He locked the door after everyone has left | He locked the door after everyone had leaved | He locked the door after everyone have left
אחרי שהם אכלו, הם שטפו את הכלים = After they had eaten, they washed the dishes | After they had ate, they washed the dishes | After they have eaten, they washed the dishes | After they had eaten, they wash the dishes
לפני שעברנו לתל אביב, גרנו בחיפה חמש שנים = Before we moved to Tel Aviv, we had lived in Haifa for five years | Before we moved to Tel Aviv, we have lived in Haifa for five years | Before we moved to Tel Aviv, we had live in Haifa for five years | Before we moved to Tel Aviv, we had lived in Haifa since five years
// --- שלילה ---
הם עוד לא סיימו כשהמורה נכנסה = They hadn't finished yet when the teacher came in | They haven't finished yet when the teacher came in | They hadn't finish yet when the teacher came in | They didn't had finished yet when the teacher came in
היא לא ידעה שהוא כבר עזב = She didn't know that he had already left | She didn't know that he has already left | She didn't knew that he had already left | She didn't know that he had already leaved
מעולם לא שמעתי את השיר הזה לפני המסיבה = I had never heard this song before the party | I have never heard this song before the party | I had never hear this song before the party | I had never heared this song before the party
// --- שאלות ---
האם כבר אכלת כשהוא הגיע? = Had you already eaten when he arrived? | Have you already eaten when he arrived? | Did you already had eaten when he arrived? | Had you already ate when he arrived?
האם הם נפגשו לפני המסיבה? = Had they met before the party? | Had they meeted before the party? | Did they had met before the party? | Had they meet before the party?
כשהלכתם לסרט, האם היא כבר ראתה אותו? = When you went to the movie, had she already seen it? | When you went to the movie, has she already seen it? | When you went to the movie, did she already had seen it? | When you went to the movie, had she already saw it?
לפני אותו יום, האם אי פעם ראית אותו? = Before that day, had you ever seen him? | Before that day, have you ever seen him? | Before that day, did you ever had seen him? | Before that day, had you ever saw him?
// --- עבר פשוט או עבר מושלם? ---
כשהוא הגיע, יצאנו (אחרי שהוא הגיע) = When he arrived, we left | When he arrived, we leaved | When he arrive, we left | When he was arrived, we left
כשהוא הגיע, כבר יצאנו (לפני שהוא הגיע) = When he arrived, we had already left | When he arrived, we have already left | When he arrived, we had already leave | When he arrived, we already had leaved
כשהסרט נגמר, הלכנו הביתה = When the movie ended, we went home | When the movie ended, we had went home | When the movie ended, we goed home | When the movie was ended, we went home
--- B
כשהגענו, העוגה כבר נאכלה = When we arrived, the cake had already been eaten | When we arrived, the cake had already eaten | When we arrived, the cake has already been eaten | When we arrived, the cake had already been ate
היא מצאה את המפתחות שהיא איבדה = She found the keys that she had lost | She found the keys that she has lost | She found the keys that she had losed | She found the keys who she had lost
הוא אמר לי שהוא כבר ראה את הסרט = He told me that he had already seen the movie | He said me that he had already seen the movie | He told me that he had already saw the movie | He told to me that he had already seen the movie
לפני הטיול להודו, מעולם לא אכלתי אוכל כל כך חריף = Before the trip to India, I had never eaten such spicy food | Before the trip to India, I have never eaten such spicy food | Before the trip to India, I had never ate such spicy food | Before the trip to India, I had never eaten so spicy food
כשהגעתי לשם, הם כבר כיבו את האורות = When I got there, they had already turned off the lights | When I got there, they have already turned off the lights | When I got there, they had already turned of the lights | When I got there, they had already turn off the lights
זה היה הסרט הכי טוב שראיתי עד אז = It was the best movie I had ever seen | It was the goodest movie I had ever seen | It was the best movie I had ever saw | It was the most good movie I had ever seen
הוא לא יכול היה להיכנס כי הוא שכח את המפתחות שלו = He couldn't get in because he had forgotten his keys | He couldn't get in because he has forgotten his keys | He couldn't get in because he had forgetted his keys | He couldn't got in because he had forgotten his keys
אחרי שהם סיימו לאכול, הם הלכו לשחק כדורגל = After they had finished eating, they went to play soccer | After they had finished to eat, they went to play soccer | After they had finish eating, they went to play soccer | After they has finished eating, they went to play soccer
כשהתעוררתי, כבר הפסיק לרדת גשם = When I woke up, it had already stopped raining | When I woke up, it had already stopped to rain | When I woke up, it has already stopped raining | When I woke up, it had already stop raining
היא הייתה עצובה כי לא הזמינו אותה = She was sad because she hadn't been invited | She was sad because she hadn't invited | She was sad because she hasn't been invited | She was sad because she wasn't been invited
האם הם נפגשו לפני שהם התחילו לעבוד ביחד? = Had they met before they started working together? | Have they met before they started working together? | Had they met before they started to working together? | Did they had met before they started working together?
כשהגענו לחוף, הם כבר היו במים חצי שעה = When we got to the beach, they had been in the water for half an hour | When we got to the beach, they had been in the water since half an hour | When we got to the beach, they have been in the water for half an hour | When we got to the beach, they had be in the water for half an hour
הוא רץ יותר מהר ממה שהוא רץ אי פעם = He ran faster than he had ever run | He ran faster then he had ever run | He ran more fast than he had ever run | He ran faster than he had ever ran
לפני שהיא באה לישראל, היא מעולם לא למדה עברית = Before she came to Israel, she had never studied Hebrew | Before she came to Israel, she has never studied Hebrew | Before she came to Israel, she had never study Hebrew | Before she came to Israel, she hadn't never studied Hebrew
כשהוא חזר, הכלב כבר אכל את כל האוכל = When he came back, the dog had already eaten all the food | When he came back, the dog has already eaten all the food | When he came back, the dog had already ate all the food | When he came back, the dog was already eaten all the food
גילינו שמישהו לקח את האופניים שלנו = We found out that someone had taken our bikes | We found out that someone has taken our bikes | We found out that someone had took our bikes | We found out that someone had taked our bikes
הוא נאלץ לרוץ כי הוא קם מאוחר = He had to run because he had gotten up late | He must run because he had gotten up late | He had to run because he has gotten up late | He had to run because he had get up late
היא שתתה הרבה מים כי היא רצה עשרה קילומטרים = She drank a lot of water because she had run ten kilometers | She drank a lot of water because she had ran ten kilometers | She drank a lot of water because she has run ten kilometers | She drank a lot of water because she had runned ten kilometers
כשהשיעור התחיל, הוא עוד לא הגיע = When the lesson started, he hadn't arrived yet | When the lesson started, he hasn't arrived yet | When the lesson started, he didn't had arrived yet | When the lesson started, he hadn't arrive yet
היא סיפרה לנו על העיר שבה היא גדלה = She told us about the city where she had grown up | She told us about the city where she had grew up | She told us about the city which she had grown up | She told us about the city where she has grown up
עד סוף השנה, הוא קרא חמישים ספרים = By the end of the year, he had read fifty books | By the end of the year, he has read fifty books | By the end of the year, he had readed fifty books | By the end of the year, he had read fifty book
כשהגענו, מישהו כבר נעל את הדלת = When we arrived, someone had already locked the door | When we arrived, someone has already locked the door | When we arrived, someone had already lock the door | When we arrived, someone was already locked the door
אחרי שהוא הסביר את זה פעמיים, הבנו = After he had explained it twice, we understood | After he had explain it twice, we understood | After he has explained it twice, we understood | After he had explained it twice, we understanded
הם ניצחו כי הם התאמנו קשה = They won because they had practiced hard | They won because they had practiced hardly | They won because they have practiced hard | They won because they had practice hard
לא יכולנו לקנות כרטיסים כי כולם נמכרו = We couldn't buy tickets because they had all been sold | We couldn't buy tickets because they have all been sold | We couldn't buy tickets because they had all been selled | We can't buy tickets because they had all been sold
כשהמורה בדקה את המבחנים, היא ראתה שמישהו העתיק = When the teacher checked the tests, she saw that someone had copied | When the teacher checked the tests, she saw that someone has copied | When the teacher checked the tests, she saw that someone had copy | When the teacher checked the tests, she seen that someone had copied
כבר אספנו את כל הצעצועים כשאמא חזרה = We had already picked up all the toys when Mom came back | We have already picked up all the toys when Mom came back | We had already pick up all the toys when Mom came back | We had already picked on all the toys when Mom came back
לפני הטיול ליפן, האם הוא אי פעם טעם סושי? = Before the trip to Japan, had he ever tried sushi? | Before the trip to Japan, has he ever tried sushi? | Before the trip to Japan, did he ever had tried sushi? | Before the trip to Japan, had he ever try sushi?
היא הייתה מאושרת כי היא סוף סוף מצאה עבודה = She was happy because she had finally found a job | She was happy because she has finally found a job | She was happy because she had finally finded a job | She was happy because she had finally find a job
כשהם הגיעו לפסגה, הם הלכו כבר שש שעות = When they reached the top, they had walked for six hours | When they reached the top, they had walked since six hours | When they reached the top, they have walked for six hours | When they reached the top, they had walk for six hours
עד שהגעתי למסיבה, הם כבר אכלו את כל הפיצה = By the time I got to the party, they had already eaten all the pizza | By the time I got to the party, they have already eaten all the pizza | By the time I got to the party, they had already ate all the pizza | By the time I got to the party, they had already eaten all of pizza
חשבתי שראיתי אותו לפני כן = I thought I had seen him before | I thought I had seen he before | I thought I had saw him before | I thinked I had seen him before
נזכרתי ששכחתי לכבות את התנור = I remembered that I had forgotten to turn off the oven | I remembered that I had forgotten to turn of the oven | I remembered that I had forgetted to turn off the oven | I remembered that I had forgotten turn off the oven
האם הם כבר הזמינו אוכל כשהגעת? = Had they already ordered food when you arrived? | Have they already ordered food when you arrived? | Did they already had ordered food when you arrived? | Had they already order food when you arrived?
הוא הפסיק לעשן אחרי שהרופא הזהיר אותו = He stopped smoking after the doctor had warned him | He stopped to smoke after the doctor had warned him | He stopped smoking after the doctor has warned him | He stopped smoking after the doctor had warn him
כשהגענו לשדה התעופה, המטוס שלנו כבר המריא = When we got to the airport, our plane had already taken off | When we got to the airport, our plane has already taken off | When we got to the airport, our plane had already took off | When we got to the airport, our plane had already taken of
הם גרו בבית שסבא שלהם בנה = They lived in a house that their grandfather had built | They lived in a house that their grandfather had builded | They lived in a house that their grandfather has built | They lived in a house who their grandfather had built
--- C
// --- כל הגופים: had + צורה שלישית ---
כשהם הגיעו, כבר ניקיתי את החדר = When they arrived, I had already cleaned my room | When they arrived, I have already cleaned my room | When they arrived, I had already clean my room | When they arrived, I has already cleaned my room
כשהתקשרתי, כבר יצאת (אתה) = When I called, you had already gone out | When I called, you have already gone out | When I called, you had already went out | When I called, you has already gone out
כשהגעתי, הוא כבר אכל = When I arrived, he had already eaten | When I arrived, he has already eaten | When I arrived, he had already ate | When I arrived, he have already eaten
כשהוא שאל, היא כבר ענתה = When he asked, she had already answered | When he asked, she has already answered | When he asked, she had already answer | When he asked, she have already answered
כשהגענו, החנות כבר נסגרה = When we arrived, the store had already closed | When we arrived, the store has already closed | When we arrived, the store had already close | When we arrived, the store had already closing
כשהם התקשרו, כבר שילמנו = When they called, we had already paid | When they called, we have already paid | When they called, we had already payed | When they called, we had already pay
כשהמורה נכנסה, כבר התחלתם (אתם) = When the teacher came in, you had already started | When the teacher came in, you have already started | When the teacher came in, you had already start | When the teacher came in, you has already started
כשהגענו, הם כבר הלכו הביתה = When we arrived, they had already gone home | When we arrived, they have already gone home | When we arrived, they had already went home | When we arrived, they had already go home
// --- שלילה: hadn't ---
עוד לא התלבשתי כשהמונית הגיעה = I hadn't gotten dressed yet when the taxi came | I haven't gotten dressed yet when the taxi came | I didn't had gotten dressed yet when the taxi came | I hadn't get dressed yet when the taxi came
עוד לא החלטתי כשהוא שאל אותי = I hadn't decided yet when he asked me | I haven't decided yet when he asked me | I didn't had decided yet when he asked me | I hadn't decide yet when he asked me
הוא כעס כי לא התקשרת אליו (אתה) = He was angry because you hadn't called him | He was angry because you haven't called him | He was angry because you hadn't call him | He was angry because you didn't had called him
הוא לא אכל כלום מהבוקר, אז הוא היה רעב = He hadn't eaten anything since the morning, so he was hungry | He hasn't eaten anything since the morning, so he was hungry | He hadn't ate anything since the morning, so he was hungry | He didn't eat anything since the morning, so he was hungry
לפני אותו יום, היא מעולם לא נהגה = Before that day, she had never driven | Before that day, she has never driven | Before that day, she had never drove | Before that day, she had never drive
הסרט עוד לא התחיל כשנכנסנו = The movie hadn't started yet when we came in | The movie hasn't started yet when we came in | The movie hadn't start yet when we came in | The movie didn't had started yet when we came in
לא ראינו אותם הרבה זמן, אז שמחנו מאוד = We hadn't seen them for a long time, so we were very happy | We haven't seen them for a long time, so we were very happy | We hadn't saw them for a long time, so we were very happy | We hadn't see them for a long time, so we were very happy
לא למדתם מספיק, אז נכשלתם = You hadn't studied enough, so you failed | You haven't studied enough, so you failed | You hadn't study enough, so you failed | You didn't had studied enough, so you failed
הם לא הבינו כי אף אחד לא הסביר להם = They didn't understand because nobody had explained it to them | They didn't understand because nobody has explained it to them | They didn't understand because nobody had explain it to them | They didn't understand because nobody hadn't explained it to them
// --- שאלות: Had ...? ---
האם כבר היית שם לפני הטיול? = Had you been there before the trip? | Were you been there before the trip? | Did you had been there before the trip? | Had you be there before the trip?
האם הוא כבר עזב כשהגעת? = Had he already left when you arrived? | Has he already left when you arrived? | Did he already had left when you arrived? | Had he already leaved when you arrived?
האם היא כבר אכלה כשהם הגיעו? = Had she already eaten when they arrived? | Has she already eaten when they arrived? | Did she already had eaten when they arrived? | Had she already ate when they arrived?
האם הגשם כבר נפסק כשיצאתם? = Had the rain already stopped when you went out? | Has the rain already stopped when you went out? | Did the rain already had stopped when you went out? | Had the rain already stop when you went out?
האם כבר נפגשנו לפני המסיבה ההיא? = Had we met before that party? | Have we met before that party? | Did we had met before that party? | Had we meet before that party?
האם הם כבר שמעו את החדשות כשהתקשרת? = Had they already heard the news when you called? | Have they already heard the news when you called? | Did they already had heard the news when you called? | Had they already hear the news when you called?
לפני הטיול ההוא, האם היא אי פעם הייתה בחו"ל? = Before that trip, had she ever been abroad? | Before that trip, has she ever been abroad? | Before that trip, did she ever had been abroad? | Before that trip, had she ever be abroad?
האם כבר סגרתם את החלונות כשהתחיל לרדת גשם? = Had you already closed the windows when it started raining? | Have you already closed the windows when it started raining? | Did you already had closed the windows when it started raining? | Had you already close the windows when it started raining?
// --- שאלות עם מילת שאלה ---
כמה ספרים הוא כבר כתב עד אז? = How many books had he written by then? | How many books has he written by then? | How many books did he had written by then? | How many books had he wrote by then?
איפה הם גרו לפני שהם עברו לכאן? = Where had they lived before they moved here? | Where have they lived before they moved here? | Where they had lived before they moved here? | Where had they live before they moved here?
למה הם כבר הלכו כשהגעת? = Why had they already left when you arrived? | Why have they already left when you arrived? | Why they had already left when you arrived? | Why had they already leave when you arrived?
// --- תשובות קצרות ---
כן (תשובה ל-Had you eaten?) = Yes, I had | Yes, I have | Yes, I did | Yes, I was
לא (תשובה ל-Had she left?) = No, she hadn't | No, she hasn't | No, she didn't | No, she wasn't
כן (תשובה ל-Had they met before?) = Yes, they had | Yes, they have | Yes, they did | Yes, they were
לא (תשובה ל-Had it started?) = No, it hadn't | No, it hasn't | No, it didn't | No, it wasn't
לא (תשובה ל-Had you seen it before?) = No, I hadn't | No, I haven't | No, I didn't | No, I wasn't
// --- צורה שלישית של פעלים חריגים ---
הוא נהג (עם had) = he had driven | he had drove | he had drived | he had drive # drive
הם בחרו (עם had) = they had chosen | they had chose | they had choosed | they had choose # choose
היא שברה (עם had) = she had broken | she had broke | she had breaked | she had break # break
לקחנו (עם had) = we had taken | we had took | we had taked | we had take # take
הוא גנב (עם had) = he had stolen | he had stole | he had stealed | he had steal # steal
התחלתי (עם had) = I had begun | I had began | I had beginned | I had begin # begin
הם טסו (עם had) = they had flown | they had flew | they had flied | they had fly # fly
היא נפלה (עם had) = she had fallen | she had fell | she had falled | she had fall # fall
זרקתם (עם had) = you had thrown | you had threw | you had throwed | you had throw # throw
הוא תפס (עם had) = he had caught | he had catched | he had catch | he had caughted # catch
היא לימדה (עם had) = she had taught | she had teached | she had teach | she had taughted # teach
הבאנו (עם had) = we had brought | we had bringed | we had brang | we had bring # bring
חשבתי (עם had) = I had thought | I had thinked | I had think | I had thoughted # think
נתת (עם had) = you had given | you had gave | you had gived | you had give # give
// --- בקיצור ---
כבר אכלתי (בקיצור, עם had) = I'd already eaten | I'd already ate | I'd already eat | I'm already ate
היא כבר הלכה (בקיצור, עם had) = she'd already left | she'd already leaved | she'd already leave | she's already leaved
הם עוד לא באו (בקיצור, עם had) = they hadn't come yet | they hadn't came yet | they didn't had come yet | they hadn't coming yet
// --- by the time, before, after: כל הגופים ---
עד שהגעתי, אתה כבר הלכת = By the time I arrived, you had already left | By the time I arrived, you have already left | By the time I arrived, you had already leave | By the time I will arrive, you had already left
עד שהיא הגיעה, כבר סיימנו = By the time she arrived, we had already finished | By the time she arrived, we have already finished | By the time she arrived, we had already finish | By the time she arrived, we has already finished
עד שהם התקשרו, הוא כבר הלך לישון = By the time they called, he had already gone to sleep | By the time they called, he has already gone to sleep | By the time they called, he had already went to sleep | By the time they called, he had already go to sleep
עד שהסרט נגמר, הילדים כבר נרדמו = By the time the movie ended, the kids had already fallen asleep | By the time the movie ended, the kids have already fallen asleep | By the time the movie ended, the kids had already fell asleep | By the time the movie ended, the kids had already falled asleep
אחרי שהוא קרא את המכתב, הוא בכה = After he had read the letter, he cried | After he had readed the letter, he cried | After he has read the letter, he cried | After he had read the letter, he cries
אחרי שקנינו כרטיסים, נכנסנו = After we had bought tickets, we went in | After we had buyed tickets, we went in | After we have bought tickets, we went in | After we had bought tickets, we go in
היא הגיעה אחרי שהשיעור התחיל = She arrived after the lesson had started | She arrived after the lesson has started | She arrived after the lesson had start | She arrived after the lesson had starting
הם עזבו עוד לפני שהגענו = They had left before we arrived | They have left before we arrived | They had leaved before we arrived | They had leave before we arrived
// --- עבר פשוט או עבר מושלם? ---
כשהיא התקשרה, יצאתי מהבית (מיד אחרי השיחה) = When she called, I left the house | When she called, I leaved the house | When she call, I left the house | When she called, I was leave the house
כשהיא התקשרה, כבר יצאתי מהבית = When she called, I had already left the house | When she called, I have already left the house | When she called, I had already leave the house | When she called, I had already leaved the house
ראיתי שמישהו פתח את המכתב שלי = I saw that someone had opened my letter | I saw that someone has opened my letter | I saw that someone had open my letter | I seen that someone had opened my letter
היא כבר שכחה את השם שלו כשהיא פגשה אותו שוב = She had already forgotten his name when she met him again | She has already forgotten his name when she met him again | She had already forgetted his name when she met him again | She had already forgotten him name when she met him again
// --- סביל: had been + צורה שלישית ---
כשהמנהל ביקש אותם, המכתבים כבר נשלחו = When the manager asked for them, the letters had already been sent | When the manager asked for them, the letters had already sent | When the manager asked for them, the letters have already been sent | When the manager asked for them, the letters had already been send
הבית כבר נמכר כשהתקשרנו = The house had already been sold when we called | The house has already been sold when we called | The house had already been selled when we called | The house had already be sold when we called
הוא לא הוזמן, אז הוא לא בא = He hadn't been invited, so he didn't come | He hadn't invited, so he didn't come | He hasn't been invited, so he didn't come | He hadn't be invited, so he didn't come
החלון כבר תוקן כשחזרנו = The window had already been fixed when we came back | The window had already fixed when we came back | The window has already been fixed when we came back | The window had already been fix when we came back
// --- ever, never, just ---
זה היה האוכל הכי טעים שאי פעם אכלתי = It was the most delicious food I had ever eaten | It was the deliciousest food I had ever eaten | It was the most delicious food I had ever ate | It was the most delicious food I had never eaten
הם בדיוק התיישבו כשהטלפון צלצל = They had just sat down when the phone rang | They have just sat down when the phone rang | They had just sit down when the phone rang | They had just sat down when the phone ringed
עד אותו יום, מעולם לא ראינו דבר כזה = Until that day, we had never seen anything like that | Until that day, we have never seen anything like that | Until that day, we had never saw anything like that | Until that day, we had ever seen anything like that
האם כבר סיימת כשהפעמון צלצל? (אתה) = Had you already finished when the bell rang? | Have you already finished when the bell rang? | Did you already had finished when the bell rang? | Had you already finish when the bell rang?
היא עוד לא שמעה על זה כשסיפרתי לה = She hadn't heard about it when I told her | She hasn't heard about it when I told her | She hadn't heared about it when I told her | She didn't had heard about it when I told her
עד שאבא חזר, כבר שטפנו את הכלים = By the time Dad came back, we had already washed the dishes | By the time Dad came back, we have already washed the dishes | By the time Dad came back, we had already wash the dishes | By the time Dad came back, we had already washing the dishes
אחרי שהם ראו את הסרט, הם הלכו לישון = After they had seen the movie, they went to bed | After they had saw the movie, they went to bed | After they have seen the movie, they went to bed | After they had seen the movie, they go to bed

=== en-reported | דיבור עקיף: היא אמרה ש... | Reported speech: she said (that)…
--- A
// --- say או tell? ---
היא אמרה לי = she told me | she said me | she told to me | she say me
הוא אמר ש... = he said that | he told that | he said me that | he told to that
הם אמרו לנו ש... = they told us that | they said us that | they told to us that | they told we that
תגיד לי את האמת = Tell me the truth | Say me the truth | Tell to me the truth | Say to me the truth
// --- הזמן זז אחורה: is → was ---
היא אמרה: "אני עייפה" (דיבור עקיף) = She said she was tired | She said she were tired | She said me she was tired | She told she was tired
הוא אמר: "אני גר בחיפה" (דיבור עקיף) = He said he lived in Haifa | He said he live in Haifa | He said me he lived in Haifa | He told he lived in Haifa
הם אמרו: "אנחנו רעבים" (דיבור עקיף) = They said they were hungry | They said they was hungry | They said us they were hungry | They told they were hungry
היא אמרה: "אני עובדת" (דיבור עקיף) = She said she was working | She said she was work | She said she were working | She said me she was working
הוא אמר: "אני לא יודע" (דיבור עקיף) = He said he didn't know | He said he didn't knew | He said he not knew | He said me he didn't know
// --- will → would, can → could ---
היא אמרה: "אני אעזור" (דיבור עקיף) = She said she would help | She said she would helped | She said me she would help | She said she would to help
הוא אמר: "אני יכול לשחות" (דיבור עקיף) = He said he could swim | He said he could swam | He said he could to swim | He said he can to swim
// --- did / have done → had done ---
הוא אמר: "ראיתי את הסרט" (דיבור עקיף) = He said he had seen the movie | He said he had saw the movie | He said me he had seen the movie | He said he has saw the movie
הם אמרו: "כבר אכלנו" (דיבור עקיף) = They said they had already eaten | They said they had already ate | They said they had already eat | They told they had already eaten
היא אמרה: "אני צריכה ללכת" (דיבור עקיף) = She said she had to go | She said she had go | She said she has to went | She said me she had to go
// --- הוא אמר שיעשה... אבל לא עשה ---
הוא אמר שהוא יבוא, אבל הוא לא בא = He said he would come, but he didn't | He said he will come, but he didn't | He said he would came, but he didn't | He told he would come, but he didn't
היא אמרה שהיא תתקשר, אבל היא שכחה = She said she would call, but she forgot | She said she will call, but she forgot | She said me she would call, but she forgot | She said she would called, but she forgot
הם אמרו שהמבחן יהיה קל, אבל הוא לא היה = They said the test would be easy, but it wasn't | They said the test will be easy, but it wasn't | They said the test would easy, but it wasn't | They said the test would be easy, but it weren't
היא אמרה שהיא תהיה שם בשמונה, אבל היא איחרה = She said she would be there at eight, but she was late | She said she will be there at eight, but she was late | She said she would be there in eight, but she was late | She said she would there at eight, but she was late
הוא אמר שהוא יכול לתקן את זה, אבל הוא לא הצליח = He said he could fix it, but he couldn't | He said he could fixed it, but he couldn't | He told he could fix it, but he couldn't | He said he could to fix it, but he couldn't
// --- told me to: אמר לי לעשות ---
הוא אמר לי לחכות = He told me to wait | He said me to wait | He told me wait | He told to me to wait
היא ביקשה ממני לעזור לה = She asked me to help her | She asked from me to help her | She asked me help her | She asked me to helping her
המורה אמרה לנו לא לדבר = The teacher told us not to talk | The teacher told us don't talk | The teacher said us not to talk | The teacher told us to not talking
אמא אמרה לי לסדר את החדר = Mom told me to clean up my room | Mom said me to clean up my room | Mom told me clean up my room | Mom told me cleaning up my room
הוא ביקש מהם לא לאחר = He asked them not to be late | He asked from them not to be late | He asked them don't be late | He asked them not be late
הוא אמר לי לא לדאוג = He told me not to worry | He told me don't worry | He said me not to worry | He told me not worry
// --- asked if / whether: שאל אם ---
היא שאלה אם אני רעב = She asked if I was hungry | She asked if was I hungry | She asked am I hungry | She asked that I was hungry || היא שאלה אם אני רעבה =
הם שאלו אם אני מכיר אותו = They asked if I knew him | They asked if did I know him | They asked do I know him | They asked that I knew him || הם שאלו אם אני מכירה אותו =
הוא שאל אם אנחנו באים = He asked whether we were coming | He asked whether were we coming | He asked are we coming | He asked that we were coming || הוא שאל אם אנחנו באות =
היא שאלה אותי אם ראיתי את הכלב שלה = She asked me if I had seen her dog | She asked me if had I seen her dog | She asked me did I see her dog | She asked me if I had saw her dog
שאלתי אם יש חלב = I asked if there was any milk | I asked if was there any milk | I asked is there any milk | I asked if there were any milk
// --- מילת שאלה: בלי do / does / did, ובלי היפוך ---
היא שאלה איפה אני גר = She asked where I lived | She asked where did I live | She asked where do I live | She asked where I did live || היא שאלה איפה אני גרה =
הוא שאל מה השעה = He asked what time it was | He asked what time was it | He asked what time is it | He asked what time it were
הם שאלו למה אנחנו צוחקים = They asked why we were laughing | They asked why were we laughing | They asked why are we laughing | They asked why we was laughing || הם שאלו למה אנחנו צוחקות =
המורה שאלה מי שבר את החלון = The teacher asked who had broken the window | The teacher asked who had broke the window | The teacher asked who did break the window | The teacher asked who had breaked the window
היא שאלה אותי כמה אחים יש לי = She asked me how many brothers I had | She asked me how many brothers did I have | She asked me how many brothers do I have | She asked me how many brothers had I
הוא שאל איפה התחנה = He asked where the station was | He asked where was the station | He asked where is the station | He asked where the station were
שאלתי אותה מתי היא תחזור = I asked her when she would come back | I asked her when would she come back | I asked her when will she come back | I asked her when she would came back
// --- משפטים ---
אתמול בלילה הוא אמר לי שהוא חולה = Last night he told me he was sick | Last night he said me he was sick | Last night he told me he were sick | Last night he told to me he was sick
היא אמרה לנו שהיא מעולם לא הייתה בלונדון = She told us she had never been to London | She told us she had never went to London | She said us she had never been to London | She told us she had never be to London
הוא אמר שהוא יקנה את זה למחרת = He said he would buy it the next day | He said he would buy it the tomorrow | He said he would bought it the next day | He said me he would buy it the next day
הם אמרו לי שהם לא אוהבים קפה = They told me they didn't like coffee | They told me they didn't liked coffee | They said me they didn't like coffee | They told me they doesn't like coffee
היא אמרה לו: "אני אוהבת אותך" (דיבור עקיף) = She told him she loved him | She told him she loved he | She said him she loved him | She told him she love him
היא שאלה אותי אם אני יכול לעזור לה = She asked me if I could help her | She asked me if could I help her | She asked me can I help her | She asked me if I could helped her || היא שאלה אותי אם אני יכולה לעזור לה =
אמרתי לו שאני מצטער = I told him I was sorry | I said him I was sorry | I told to him I was sorry | I told him I were sorry || אמרתי לו שאני מצטערת =
הוא אמר שהוא כבר סיים את שיעורי הבית = He said he had already finished his homework | He said he had already finish his homework | He said me he had already finished his homework | He said he had already finished him homework
הוא שאל אותי מה אני עושה = He asked me what I was doing | He asked me what was I doing | He asked me what am I doing | He asked me what I was do
--- B
היא אמרה שהיא גרה בבית שסבא שלה בנה = She said she lived in a house that her grandfather had built | She said she lived in a house who her grandfather had built | She said she lived in a house that her grandfather had builded | She said me she lived in a house that her grandfather had built
הוא אמר לי שהוא קם בשש כל בוקר = He told me he got up at six every morning | He told me he got up in six every morning | He said me he got up at six every morning | He told me he get up at six every morning
המורה שאלה אותנו אם סיימנו לקרוא את הספר = The teacher asked us if we had finished reading the book | The teacher asked us if we had finished to read the book | The teacher asked us if had we finished reading the book | The teacher asked us if we had finish reading the book
הם אמרו שהבית נבנה לפני מאה שנה = They said the house had been built a hundred years ago | They said the house had been builded a hundred years ago | They said the house had built a hundred years ago | They said us the house had been built a hundred years ago
היא שאלה אותי איפה קניתי את הנעליים שלי = She asked me where I had bought my shoes | She asked me where had I bought my shoes | She asked me where did I buy my shoes | She asked me where I had buyed my shoes
הוא אמר שאם ירד גשם, הוא יישאר בבית = He said that if it rained, he would stay home | He said that if it would rain, he would stay home | He said that if it rained, he will stay home | He told that if it rained, he would stay home
אבא אמר לי לכבות את הטלוויזיה = Dad told me to turn off the TV | Dad told me to turn of the TV | Dad said me to turn off the TV | Dad told me turn off the TV
שאלתי אותו למה הוא הפסיק לנגן = I asked him why he had stopped playing | I asked him why had he stopped playing | I asked him why he had stopped to play | I asked him why did he stop playing
היא אמרה שאחיה גבוה יותר ממנה = She said her brother was taller than her | She said her brother was more tall than her | She said her brother was taller then her | She said she brother was taller than her
הם שאלו אותנו אם אנחנו אוהבים לשחות = They asked us if we liked swimming | They asked us if we liked swim | They asked us do we like swimming | They asked us if liked we swimming || הם שאלו אותנו אם אנחנו אוהבות לשחות =
הרופא אמר לו להפסיק לעשן = The doctor told him to stop smoking | The doctor told him to stop to smoke | The doctor said him to stop smoking | The doctor told him stop smoking
היא אמרה לי שהיא צריכה לקום מוקדם = She told me she had to get up early | She told me she had get up early | She said me she had to get up early | She told me she had to got up early
הוא שאל אותי מה הייתי עושה אם הייתי זוכה בלוטו = He asked me what I would do if I won the lottery | He asked me what would I do if I won the lottery | He asked me what I would do if I would win the lottery | He asked me what I would did if I won the lottery
הם אמרו לנו שהם עוד לא החליטו = They told us they hadn't decided yet | They told us they didn't had decided yet | They said us they hadn't decided yet | They told us they hadn't decide yet
הוא שאל אותי אם אי פעם הייתי ביפן = He asked me if I had ever been to Japan | He asked me if had I ever been to Japan | He asked me have I ever been to Japan | He asked me if I had ever went to Japan
אמרתי לה שאני לא יכול לבוא כי אני חולה = I told her I couldn't come because I was sick | I said her I couldn't come because I was sick | I told her I couldn't came because I was sick | I told to her I couldn't come because I was sick || אמרתי לה שאני לא יכולה לבוא כי אני חולה =
היא אמרה שהעוגה הוכנה על ידי אמא שלה = She said the cake had been made by her mom | She said the cake had been maked by her mom | She said the cake had made by her mom | She said the cake had been made from her mom
המורה אמרה לנו לא לשכוח להביא את הספרים = The teacher told us not to forget to bring our books | The teacher told us don't forget to bring our books | The teacher told us not to forget bringing our books | The teacher said us not to forget to bring our books
הוא שאל אותנו איפה נפגוש אותו = He asked us where we would meet him | He asked us where would we meet him | He asked us where we would met him | He asked to us where we would meet him
הם אמרו שהם מחפשים את הכלב שלהם = They said they were looking for their dog | They said they were looking their dog | They said they were looking after their dog | They said they was looking for their dog
היא שאלה אם מישהו ראה את המפתחות שלה = She asked if anyone had seen her keys | She asked if had anyone seen her keys | She asked did anyone see her keys | She asked if anyone had saw her keys
אמרתי לך שזה יהיה קשה! = I told you it would be hard! | I said you it would be hard! | I told you it would hard! | I told to you it would be hard!
הוא אמר לי שהוא מתכנן לנסוע לאמריקה = He told me he was planning to travel to America | He told me he was planning traveling to America | He said me he was planning to travel to America | He told me he was planning to travel in America
היא שאלה את המלצר מה הוא ממליץ = She asked the waiter what he recommended | She asked the waiter what did he recommend | She asked the waiter what he recommend | She asked the waiter what does he recommend
הם שאלו אותי למה לא באתי למסיבה = They asked me why I hadn't come to the party | They asked me why hadn't I come to the party | They asked me why didn't I come to the party | They asked me why I hadn't came to the party
הוא אמר שהסרט היה הכי טוב שהוא ראה אי פעם = He said the movie was the best he had ever seen | He said the movie was the goodest he had ever seen | He said the movie was the best he had ever saw | He said me the movie was the best he had ever seen
אמא שאלה אותנו אם אנחנו רוצים עוד פיצה = Mom asked us if we wanted more pizza | Mom asked us if did we want more pizza | Mom asked us do we want more pizza | Mom asked us if we wants more pizza || אמא שאלה אותנו אם אנחנו רוצות עוד פיצה =
היא אמרה לי שהיא לא מצליחה למצוא את הטלפון שלה = She told me she couldn't find her phone | She told me she can't found her phone | She said me she couldn't find her phone | She told me she couldn't find she phone
השוטר שאל אותו מה הוא עושה שם = The police officer asked him what he was doing there | The police officer asked him what was he doing there | The police officer asked him what he was do there | The police officer asked him what is he doing there
הוא אמר שהמכונית שלו נגנבה = He said his car had been stolen | He said his car had stolen | He said his car had been stole | He said him car had been stolen
ביקשתי מהם לעזור לי להעביר את הספה = I asked them to help me move the couch | I asked from them to help me move the couch | I asked them help me move the couch | I asked them to helping me move the couch
היא אמרה שהיא תתקשר כשהיא תגיע = She said she would call when she arrived | She said she would call when she would arrive | She said she will call when she would arrive | She said me she would call when she arrived
הם אמרו לי שאני חייב לנסות את המסעדה הזאת = They told me I had to try that restaurant | They told me I had try that restaurant | They said me I had to try that restaurant | They told me I must to try that restaurant || הם אמרו לי שאני חייבת לנסות את המסעדה הזאת =
הוא שאל אותי אם אני יודע לבשל = He asked me if I could cook | He asked me if could I cook | He asked me can I cook | He asked me if I could to cook || הוא שאל אותי אם אני יודעת לבשל =
היא אמרה לנו שהיא נולדה בירושלים = She told us she was born in Jerusalem | She told us she born in Jerusalem | She said us she was born in Jerusalem | She told us she was borned in Jerusalem
המורה שאלה למה התלמידים לא מקשיבים = The teacher asked why the students weren't listening | The teacher asked why weren't the students listening | The teacher asked why the students didn't listening | The teacher asked why the students wasn't listening
--- C
// --- said: כל הגופים ---
אמרתי שאני עייף = I said I was tired | I said I were tired | I said me I was tired | I told I was tired || אמרתי שאני עייפה =
אמרת שאתה מוכן = You said you were ready | You said you was ready | You said me you were ready | You told you were ready
הוא אמר שהוא רעב = He said he was hungry | He said he were hungry | He said me he was hungry | He told he was hungry
היא אמרה שהיא שמחה = She said she was happy | She said she were happy | She said me she was happy | She told she was happy
הם אמרו שזה קל = They said it was easy | They said it were easy | They said us it was easy | They told it was easy
אמרנו שאנחנו מוכנים = We said we were ready | We said we was ready | We said them we were ready | We told we were ready || אמרנו שאנחנו מוכנות =
אמרתם שאתם עסוקים = You said you were busy | You said you was busy | You said us you were busy | You told you were busy
// --- told + מישהו: כל הגופים ---
הוא אמר לי שהוא אוהב כדורגל = He told me he liked soccer | He said me he liked soccer | He told to me he liked soccer | He told me he like soccer
היא אמרה לנו שהיא עוברת דירה = She told us she was moving | She said us she was moving | She told to us she was moving | She told us she were moving
אמרתי להם שאני לא יכול לבוא = I told them I couldn't come | I said them I couldn't come | I told them I couldn't came | I told they I couldn't come || אמרתי להם שאני לא יכולה לבוא =
אמרת לי שאתה יודע את התשובה = You told me you knew the answer | You said me you knew the answer | You told me you knowed the answer | You told to me you knew the answer
הם אמרו לו שהם יעזרו = They told him they would help | They said him they would help | They told him they would helped | They told he they would help
אמרנו לה שאנחנו מצטערים = We told her we were sorry | We said her we were sorry | We told her we was sorry | We told to her we were sorry || אמרנו לה שאנחנו מצטערות =
// --- הווה פשוט → עבר פשוט ---
היא אמרה: "אני לא אוכלת בשר" (דיבור עקיף) = She said she didn't eat meat | She said she didn't ate meat | She said she not ate meat | She said me she didn't eat meat
הוא אמר: "אני משחק טניס" (דיבור עקיף) = He said he played tennis | He said he play tennis | He said he playing tennis | He said me he played tennis
הם אמרו: "אנחנו מכירים אותו" (דיבור עקיף) = They said they knew him | They said they knowed him | They said they know he | They said us they knew him
// --- הווה ממושך → עבר ממושך ---
הוא אמר: "אני מחכה" (דיבור עקיף) = He said he was waiting | He said he was wait | He said he were waiting | He said he waiting
הם אמרו: "אנחנו אוכלים" (דיבור עקיף) = They said they were eating | They said they was eating | They said they were eat | They said they eating
הוא אמר: "אני הולך לקנות את זה" (דיבור עקיף) = He said he was going to buy it | He said he was going buy it | He said he was go to buy it | He said he were going to buy it
// --- עבר → had + צורה שלישית ---
היא אמרה: "שכחתי" (דיבור עקיף) = She said she had forgotten | She said she had forgetted | She said she had forget | She said she has forgetted
הוא אמר: "מעולם לא הייתי שם" (דיבור עקיף) = He said he had never been there | He said he had never went there | He said he had never be there | He said he hadn't never been there
הם אמרו: "לא ראינו כלום" (דיבור עקיף) = They said they hadn't seen anything | They said they hadn't saw anything | They said they hadn't seen nothing | They said they didn't had seen anything
אמרתי: "כבר אכלתי" (דיבור עקיף) = I said I had already eaten | I said I had already ate | I said I had already eat | I said me I had already eaten
// --- will → would, can → could, have to → had to ---
הוא אמר: "אני אתקשר" (דיבור עקיף) = He said he would call | He said he would called | He said he would to call | He said he would calling
היא אמרה: "לא אשכח" (דיבור עקיף) = She said she wouldn't forget | She said she wouldn't forgot | She said she won't forgot | She said she wouldn't to forget
היא אמרה: "אני אהיה שם" (דיבור עקיף) = She said she would be there | She said she would there | She said she would being there | She said she would is there
הם אמרו: "אנחנו יכולים לבוא" (דיבור עקיף) = They said they could come | They said they could came | They said they could to come | They said they cans come
אמרנו: "לא נאחר" (דיבור עקיף) = We said we wouldn't be late | We said we wouldn't late | We said we wouldn't being late | We said we not would be late
הוא אמר: "אני לא יכול לשמוע" (דיבור עקיף) = He said he couldn't hear | He said he couldn't heard | He said he couldn't to hear | He said he not could hear
הם אמרו: "אנחנו צריכים לעזוב" (דיבור עקיף) = They said they had to leave | They said they had leave | They said they have to left | They said they had to left
// --- כינויים מתחלפים ---
היא אמרה לי: "אתה צודק" (דיבור עקיף) = She told me I was right | She told me you were right | She told me I were right | She said me I was right
הוא אמר לה: "אני אוהב אותך" (דיבור עקיף) = He told her he loved her | He told her he loved she | He said her he loved her | He told her I loved you
// --- told / asked + to ---
הוא אמר לי לשבת = He told me to sit down | He said me to sit down | He told me sit down | He told me to sitting down
היא אמרה לנו להיכנס = She told us to come in | She said us to come in | She told us come in | She told to us to come in
הם אמרו לו ללכת הביתה = They told him to go home | They said him to go home | They told him go home | They told he to go home
המורה אמרה להם לא להעתיק = The teacher told them not to copy | The teacher told them don't copy | The teacher told them not copy | The teacher said them not to copy
אמרת לי לא לבוא = You told me not to come | You told me don't come | You said me not to come | You told me not come
היא אמרה לי: "תתקשר אליי" (דיבור עקיף) = She told me to call her | She told me call her | She said me to call her | She told me to call me
ביקשתי ממנו לסגור את הדלת = I asked him to close the door | I asked from him to close the door | I asked him close the door | I asked him to closing the door
היא ביקשה מאיתנו לחכות = She asked us to wait | She asked from us to wait | She asked us wait | She asked us to waiting
הם ביקשו ממני לא לספר לאף אחד = They asked me not to tell anyone | They asked from me not to tell anyone | They asked me don't tell anyone | They asked me not to say anyone
// --- asked if: כל הגופים ---
הוא שאל אם אני עייף = He asked if I was tired | He asked if was I tired | He asked am I tired | He asked that I was tired || הוא שאל אם אני עייפה =
היא שאלה אם אתה בא = She asked if you were coming | She asked if were you coming | She asked are you coming | She asked if you was coming
שאלתי אם הוא בבית = I asked if he was at home | I asked if was he at home | I asked is he at home | I asked that he was at home
הם שאלו אם היא יודעת = They asked if she knew | They asked if did she know | They asked does she know | They asked if she knowed
שאלנו אם זה יקר = We asked if it was expensive | We asked if was it expensive | We asked is it expensive | We asked if it were expensive
היא שאלה אם אנחנו מוכנים = She asked if we were ready | She asked if were we ready | She asked are we ready | She asked if we was ready || היא שאלה אם אנחנו מוכנות =
הוא שאל אם הם הגיעו = He asked if they had arrived | He asked if had they arrived | He asked did they arrive | He asked if they had arrive
שאלתי אותם אם הם ירצו לבוא = I asked them if they would like to come | I asked them if would they like to come | I asked them will they like to come | I asked them if they would like come
היא שאלה אותי אם אני אוהב חתולים = She asked me whether I liked cats | She asked me whether did I like cats | She asked me do I like cats | She asked me whether I liked cat || היא שאלה אותי אם אני אוהבת חתולים =
שאלתי אותה: "את רעבה?" (דיבור עקיף) = I asked her if she was hungry | I asked her if was she hungry | I asked her are you hungry | I asked her if she were hungry
// --- מילת שאלה: בלי do / does / did ---
הוא שאל מה אני רוצה = He asked what I wanted | He asked what did I want | He asked what do I want | He asked what I did want
היא שאלה איפה הם גרים = She asked where they lived | She asked where did they live | She asked where do they live | She asked where they did live
שאלתי מתי הסרט מתחיל = I asked when the movie started | I asked when did the movie start | I asked when does the movie start | I asked when the movie did start
הם שאלו למה היא בוכה = They asked why she was crying | They asked why was she crying | They asked why is she crying | They asked why she were crying
הוא שאל אותנו כמה זה עלה = He asked us how much it had cost | He asked us how much had it cost | He asked us how much did it cost | He asked us how much it had costed
היא שאלה מי רוצה גלידה = She asked who wanted ice cream | She asked who did want ice cream | She asked who want ice cream | She asked who did wanted ice cream
הם שאלו אותי מה עשיתי בסוף השבוע = They asked me what I had done on the weekend | They asked me what had I done on the weekend | They asked me what did I do on the weekend | They asked me what I had did on the weekend
המורה שאלה איזה ספר קראנו = The teacher asked which book we had read | The teacher asked which book had we read | The teacher asked which book did we read | The teacher asked which book we had readed
הוא שאל אותי מתי אחזור = He asked me when I would come back | He asked me when would I come back | He asked me when will I come back | He asked me when I would came back
הם שאלו אותנו: "איפה אתם גרים?" (דיבור עקיף) = They asked us where we lived | They asked us where did we live | They asked us where you lived | They asked us where do we live
// --- say או tell? ---
היא אמרה שלום = She said hello | She told hello | She said hello to | She telled hello
הוא סיפר לנו סיפור = He told us a story | He said us a story | He told to us a story | He said a story us
אל תספר לאף אחד! = Don't tell anyone! | Don't say anyone! | Don't tell to anyone! | Don't said anyone!
היא אמרה תודה = She said thank you | She told thank you | She said thanks you | She telled thank you
הוא תמיד אומר את האמת = He always tells the truth | He always says the truth | He always tell the truth | He tells always the truth
תגיד לי מה קרה = Tell me what happened | Say me what happened | Tell me what did happen | Tell to me what happened
מה הוא אמר? = What did he say? | What did he tell? | What he said? | What did he said?
מה היא אמרה לך? = What did she tell you? | What did she say you? | What she told you? | What did she told you?
המורה שאלה: "מי יודע את התשובה?" (דיבור עקיף) = The teacher asked who knew the answer | The teacher asked who did know the answer | The teacher asked who knowed the answer | The teacher asked who did knew the answer
הם שאלו אותי: "למה אתה עצוב?" (דיבור עקיף) = They asked me why I was sad | They asked me why was I sad | They asked me why are you sad | They asked me why I were sad || הם שאלו אותי: "למה את עצובה?" (דיבור עקיף) =
אבא אמר לנו: "אל תאחרו" (דיבור עקיף) = Dad told us not to be late | Dad told us don't be late | Dad said us not to be late | Dad told us not be late
היא אמרה: "אני כבר יודעת" (דיבור עקיף) = She said she already knew | She said she already knowed | She said she already know | She said me she already knew
שאלתי אותם: "מתי אתם מגיעים?" (דיבור עקיף) = I asked them when they were arriving | I asked them when were they arriving | I asked them when are you arriving | I asked them when they was arriving

=== en-third-conditional | תנאי בעבר: if I had known | Third conditional: if I had known, I would have come
--- A
// --- would have + צורה שלישית ---
הייתי בא (בעבר) = I would have come | I would came | I would have came | I will have come # come || הייתי באה (בעבר) =
הוא היה עוזר (בעבר) = he would have helped | he would helped | he would have help | he will have helped # help
היינו מנצחים (בעבר) = we would have won | we would won | we would have win | we would have winned # win || היינו מנצחות (בעבר) =
היא הייתה אומרת (בעבר) = she would have said | she would said | she would have say | she would have sayed # say
הם לא היו מגיעים (בעבר) = they wouldn't have arrived | they wouldn't arrived | they wouldn't have arrive | they won't have arrived # arrive
// --- if + had + צורה שלישית ---
אילו ידעתי... (בעבר) = if I had known | if I would have known | if I had knew | if I have known # know
אילו היא באה... (בעבר) = if she had come | if she would have come | if she had came | if she has come # come
אילו הם ראו... (בעבר) = if they had seen | if they would have seen | if they had saw | if they have seen # see
אילו לא שכחנו... (בעבר) = if we hadn't forgotten | if we wouldn't have forgotten | if we hadn't forgetted | if we haven't forgotten # forget
// --- if + had done, would have done ---
אילו ידעתי שאתה חולה, הייתי בא לבקר אותך = If I had known you were sick, I would have come to visit you | If I would have known you were sick, I would have come to visit you | If I had known you were sick, I would have came to visit you | If I have known you were sick, I would have come to visit you || אילו ידעתי שאתה חולה, הייתי באה לבקר אותך =
אם היית קם מוקדם יותר הבוקר, לא היית מפספס את האוטובוס = If you had gotten up earlier this morning, you wouldn't have missed the bus | If you would have gotten up earlier this morning, you wouldn't have missed the bus | If you had gotten up earlier this morning, you wouldn't missed the bus | If you had get up earlier this morning, you wouldn't have missed the bus
אם הוא היה לומד, הוא היה עובר את המבחן אתמול = If he had studied, he would have passed the test yesterday | If he would have studied, he would have passed the test yesterday | If he had studied, he would passed the test yesterday | If he had study, he would have passed the test yesterday
אם היא הייתה מבקשת אתמול, הייתי עוזר לה = If she had asked yesterday, I would have helped her | If she would have asked yesterday, I would have helped her | If she had asked yesterday, I would have help her | If she has asked yesterday, I would have helped her || אם היא הייתה מבקשת אתמול, הייתי עוזרת לה =
אם לא היה יורד גשם בשבת, היינו הולכים לים = If it hadn't rained on Saturday, we would have gone to the beach | If it wouldn't have rained on Saturday, we would have gone to the beach | If it hadn't rained on Saturday, we would have went to the beach | If it hadn't rain on Saturday, we would have gone to the beach || אם לא היה יורד גשם בשבת, היינו הולכות לים =
אם הם היו יוצאים אתמול מוקדם יותר, הם לא היו מאחרים = If they had left earlier yesterday, they wouldn't have been late | If they would have left earlier yesterday, they wouldn't have been late | If they had left earlier yesterday, they wouldn't have be late | If they had leaved earlier yesterday, they wouldn't have been late
אם הייתי רואה אותך אתמול, הייתי אומר שלום = If I had seen you yesterday, I would have said hello | If I would have seen you yesterday, I would have said hello | If I had saw you yesterday, I would have said hello | If I had seen you yesterday, I would have say hello || אם הייתי רואה אותך אתמול, הייתי אומרת שלום =
אם לא היית עוזר לי אתמול, לא הייתי מסיים בזמן = If you hadn't helped me yesterday, I wouldn't have finished on time | If you wouldn't have helped me yesterday, I wouldn't have finished on time | If you hadn't helped me yesterday, I wouldn't have finish on time | If you haven't helped me yesterday, I wouldn't have finished on time || אם לא היית עוזר לי אתמול, לא הייתי מסיימת בזמן =
אם הוא היה רץ מהר יותר, הוא היה זוכה במרוץ אתמול = If he had run faster, he would have won the race yesterday | If he would have run faster, he would have won the race yesterday | If he had ran faster, he would have won the race yesterday | If he had run faster, he would have winned the race yesterday
אם היא הייתה יודעת את התשובה בשיעור אתמול, היא הייתה עונה = If she had known the answer in class yesterday, she would have answered | If she would have known the answer in class yesterday, she would have answered | If she had knew the answer in class yesterday, she would have answered | If she had known the answer in class yesterday, she would answered
// --- שלילה ---
לא הייתי עושה את זה (בעבר) = I wouldn't have done that | I wouldn't done that | I wouldn't have did that | I won't have done that
הם לא היו מוצאים אותנו בלי המפה (בעבר) = They wouldn't have found us without the map | They wouldn't found us without the map | They wouldn't have find us without the map | They won't have found us without the map
// --- שאלות ---
מה היית עושה אם היית מפספס את הטיסה אתמול? = What would you have done if you had missed the flight yesterday? | What would you have done if you would have missed the flight yesterday? | What would you have did if you had missed the flight yesterday? | What you would have done if you had missed the flight yesterday?
האם היית בא למסיבה אתמול אם הייתי מזמין אותך? = Would you have come to the party yesterday if I had invited you? | Would you have come to the party yesterday if I would have invited you? | Would you have came to the party yesterday if I had invited you? | Will you have come to the party yesterday if I had invited you? || האם היית בא למסיבה אתמול אם הייתי מזמינה אותך? =
מה היה קורה אם לא היית מגיע? = What would have happened if you hadn't come? | What would have happened if you wouldn't have come? | What would have happen if you hadn't come? | What would happened if you hadn't come?
האם הם היו מסכימים אתמול אם היינו שואלים אותם? = Would they have agreed yesterday if we had asked them? | Would they have agreed yesterday if we would have asked them? | Would they agreed yesterday if we had asked them? | Will they have agreed yesterday if we had asked them? || האם הם היו מסכימים אתמול אם היינו שואלות אותם? =
// --- I wish / if only: הלוואי, לו רק ---
הלוואי שהייתי לומד יותר לפני המבחן = I wish I had studied more before the test | I wish I would have studied more before the test | I wish I have studied more before the test | I wish I had study more before the test || הלוואי שהייתי לומדת יותר לפני המבחן =
הלוואי שלא אמרתי את זה = I wish I hadn't said that | I wish I wouldn't have said that | I wish I haven't said that | I wish I hadn't say that
הלוואי שלא אכלתי כל כך הרבה = I wish I hadn't eaten so much | I wish I wouldn't have eaten so much | I wish I haven't eaten so much | I wish I hadn't ate so much
הלוואי שהיית איתנו אתמול = I wish you had been with us yesterday | I wish you would have been with us yesterday | I wish you have been with us yesterday | I wish you had be with us yesterday
הוא מתחרט שהוא לא בא (wish) = He wishes he had come | He wishes he would have come | He wishes he has come | He wish he had come
לו רק הייתי יודע! = If only I had known! | If only I would have known! | If only I have known! | If only I had knew! || לו רק הייתי יודעת! =
לו רק הם היו מקשיבים לנו אתמול! = If only they had listened to us yesterday! | If only they would have listened to us yesterday! | If only they had listen to us yesterday! | If only they have listened to us yesterday!
// --- could have / might have ---
יכולנו לנצח (אבל לא ניצחנו) = We could have won | We could won | We could have win | We can have won
הוא יכול היה להיפגע = He could have been hurt | He could been hurt | He could have be hurt | He can have been hurt
הוא יכול היה להתקשר! (ולא התקשר) = He could have called! | He could called! | He could have call! | He can have called!
אם היית מבקש, אולי הוא היה עוזר לך = If you had asked, he might have helped you | If you would have asked, he might have helped you | If you had asked, he might helped you | If you had asked, he might have help you
אם היינו יוצאים מוקדם יותר, יכולנו לתפוס את הרכבת = If we had left earlier, we could have caught the train | If we would have left earlier, we could have caught the train | If we had left earlier, we could have catched the train | If we had left earlier, we could caught the train
אם היא הייתה מתאמנת יותר, אולי היא הייתה מנצחת = If she had practiced more, she might have won | If she would have practiced more, she might have won | If she had practiced more, she might have winned | If she had practiced more, she might won
// --- תנאי מעורב: קרה בעבר, התוצאה עכשיו ---
אם הייתי אוכל ארוחת בוקר, לא הייתי רעב עכשיו = If I had eaten breakfast, I wouldn't be hungry now | If I had eaten breakfast, I wouldn't have been hungry now | If I would have eaten breakfast, I wouldn't be hungry now | If I had ate breakfast, I wouldn't be hungry now || אם הייתי אוכלת ארוחת בוקר, לא הייתי רעבה עכשיו =
אם הוא היה לוקח את המפתחות, הוא היה בבית עכשיו = If he had taken his keys, he would be home now | If he had taken his keys, he would have been home now | If he would have taken his keys, he would be home now | If he had took his keys, he would be home now
אם לא היינו עוברים דירה, היינו גרים בחיפה עכשיו = If we hadn't moved, we would live in Haifa now | If we hadn't moved, we would have lived in Haifa now | If we wouldn't have moved, we would live in Haifa now | If we haven't moved, we would live in Haifa now || אם לא היינו עוברות דירה, היינו גרות בחיפה עכשיו =
// --- תנאי מעורב: נכון תמיד, התוצאה בעבר ---
אם הייתי גבוה יותר, הייתי מתקבל לקבוצה בשנה שעברה = If I were taller, I would have made the team last year | If I would be taller, I would have made the team last year | If I am taller, I would have made the team last year | If I were taller, I would made the team last year || אם הייתי גבוהה יותר, הייתי מתקבלת לקבוצה בשנה שעברה =
אם היא לא הייתה כל כך ביישנית, היא הייתה מדברת איתו אתמול = If she weren't so shy, she would have talked to him yesterday | If she wouldn't be so shy, she would have talked to him yesterday | If she isn't so shy, she would have talked to him yesterday | If she weren't so shy, she would talked to him yesterday
// --- אמיתי, דמיוני או בעבר? ---
אם ירד גשם מחר, נישאר בבית = If it rains tomorrow, we will stay home | If it rained tomorrow, we will stay home | If it will rain tomorrow, we will stay home | If it had rained tomorrow, we would stay home
אם היה יורד גשם עכשיו, היינו נשארים בבית = If it were raining now, we would stay home | If it had rained now, we would have stayed home | If it would rain now, we would stay home | If it rains now, we would stay home || אם היה יורד גשם עכשיו, היינו נשארות בבית =
אם היה יורד גשם אתמול, היינו נשארים בבית = If it had rained yesterday, we would have stayed home | If it rained yesterday, we would stay home | If it would have rained yesterday, we would have stayed home | If it had rained yesterday, we would have stay home || אם היה יורד גשם אתמול, היינו נשארות בבית =
--- B
אילו ידעתי שהסרט כל כך משעמם, לא הייתי הולך = If I had known the movie was so boring, I wouldn't have gone | If I had known the movie was so bored, I wouldn't have gone | If I would have known the movie was so boring, I wouldn't have gone | If I had known the movie was so boring, I wouldn't have went || אילו ידעתי שהסרט כל כך משעמם, לא הייתי הולכת =
אילו הקשבת למורה אתמול, היית מבין את השיעור = If you had listened to the teacher yesterday, you would have understood the lesson | If you had listened the teacher yesterday, you would have understood the lesson | If you would have listened to the teacher yesterday, you would have understood the lesson | If you had listened to the teacher yesterday, you would have understand the lesson
אילו הם היו מזמינים כרטיסים מראש, הם היו מקבלים מקומות טובים יותר = If they had booked tickets in advance, they would have gotten better seats | If they had booked tickets in advance, they would have gotten gooder seats | If they would have booked tickets in advance, they would have gotten better seats | If they had booked tickets in advance, they would have get better seats
אילו לא איבדתי את הטלפון, הייתי מתקשר אליך = If I hadn't lost my phone, I would have called you | If I hadn't losed my phone, I would have called you | If I wouldn't have lost my phone, I would have called you | If I hadn't lost my phone, I would have call you || אילו לא איבדתי את הטלפון, הייתי מתקשרת אליך =
הלוואי שהייתי מתאמן יותר לפני המשחק = I wish I had practiced more before the game | I wish I would have practiced more before the game | I wish I had practice more before the game | I wish I have practiced more before the game || הלוואי שהייתי מתאמנת יותר לפני המשחק =
אילו המכונית תוקנה בזמן, לא היינו צריכים ללכת ברגל = If the car had been fixed on time, we wouldn't have had to walk | If the car had fixed on time, we wouldn't have had to walk | If the car would have been fixed on time, we wouldn't have had to walk | If the car had been fixed on time, we wouldn't have to walked || אילו המכונית תוקנה בזמן, לא היינו צריכות ללכת ברגל =
אם הוא היה נוהג לאט יותר, התאונה לא הייתה קורית = If he had driven more slowly, the accident wouldn't have happened | If he had drove more slowly, the accident wouldn't have happened | If he would have driven more slowly, the accident wouldn't have happened | If he had driven more slowly, the accident wouldn't have happen
אם הייתי במקומך, הייתי מתנצל אתמול = If I were you, I would have apologized yesterday | If I would be you, I would have apologized yesterday | If I am you, I would have apologized yesterday | If I were you, I would apologized yesterday || אם הייתי במקומך, הייתי מתנצלת אתמול =
היא הייתה מצליחה במבחן אילו היא לא הייתה כל כך עייפה = She would have done well on the test if she hadn't been so tired | She would have done well on the test if she wouldn't have been so tired | She would have did well on the test if she hadn't been so tired | She would have done good on the test if she hadn't been so tired
אילו הגענו מוקדם יותר, היינו פוגשים את השחקן המפורסם = If we had arrived earlier, we would have met the famous actor | If we had arrived more early, we would have met the famous actor | If we would have arrived earlier, we would have met the famous actor | If we had arrived earlier, we would have meet the famous actor || אילו הגענו מוקדם יותר, היינו פוגשות את השחקן המפורסם =
הוא היה יכול להיות רופא אילו הוא היה לומד יותר = He could have been a doctor if he had studied more | He could been a doctor if he had studied more | He could have been a doctor if he would have studied more | He could have be a doctor if he had studied more
אילו היא לא הייתה שוכחת את הדרכון, היא הייתה טסה איתנו = If she hadn't forgotten her passport, she would have flown with us | If she hadn't forgotten her passport, she would have flew with us | If she wouldn't have forgotten her passport, she would have flown with us | If she hadn't forgotten she passport, she would have flown with us
אילו לא היית מעיר אותי, הייתי ישן עד הצהריים = If you hadn't woken me up, I would have slept until noon | If you wouldn't have woken me up, I would have slept until noon | If you hadn't woken me up, I would have sleeped until noon | If you hadn't woken me up, I would slept until noon || אילו לא היית מעיר אותי, הייתי ישנה עד הצהריים =
מה היית אומר אילו הוא היה שואל אותך? = What would you have said if he had asked you? | What would you have said if he would have asked you? | What would you have say if he had asked you? | What you would have said if he had asked you?
אם מישהו היה מספר לי, לא הייתי מאמין = If someone had told me, I wouldn't have believed it | If someone had said me, I wouldn't have believed it | If someone would have told me, I wouldn't have believed it | If someone had told me, I wouldn't have believe it || אם מישהו היה מספר לי, לא הייתי מאמינה =
הלוואי שקניתי את הנעליים האלה כשהן היו בהנחה = I wish I had bought those shoes when they were on sale | I wish I would have bought those shoes when they were on sale | I wish I had buyed those shoes when they were on sale | I wish I had bought those shoes when they were in sale
אם היינו לוקחים מונית, היינו כבר שם עכשיו = If we had taken a taxi, we would already be there now | If we had taken a taxi, we would have already been there now | If we would have taken a taxi, we would already be there now | If we had took a taxi, we would already be there now || אם היינו לוקחות מונית, היינו כבר שם עכשיו =
אילו המשחק לא היה מבוטל, היינו משחקים נגד הקבוצה הכי טובה בליגה = If the game hadn't been canceled, we would have played against the best team in the league | If the game hadn't canceled, we would have played against the best team in the league | If the game wouldn't have been canceled, we would have played against the best team in the league | If the game hadn't been canceled, we would have played against the goodest team in the league || אילו המשחק לא היה מבוטל, היינו משחקות נגד הקבוצה הכי טובה בליגה =
לו רק לא הייתי נרדם באמצע הסרט! = If only I hadn't fallen asleep in the middle of the movie! | If only I wouldn't have fallen asleep in the middle of the movie! | If only I hadn't fell asleep in the middle of the movie! | If only I haven't fallen asleep in the middle of the movie! || לו רק לא הייתי נרדמת באמצע הסרט! =
אולי הוא היה מקבל את העבודה אילו הוא היה מגיע בזמן לראיון = He might have gotten the job if he had arrived on time for the interview | He might gotten the job if he had arrived on time for the interview | He might have gotten the job if he would have arrived on time for the interview | He might have get the job if he had arrived on time for the interview
אילו ידעתי שאת אוהבת שוקולד, הייתי קונה לך עוגת שוקולד = If I had known you liked chocolate, I would have bought you a chocolate cake | If I had known you liked chocolate, I would have buyed you a chocolate cake | If I would have known you liked chocolate, I would have bought you a chocolate cake | If I had known you liked chocolate, I would bought you a chocolate cake
אם הם היו מתאמנים קשה יותר, הם היו מנצחים במשחק אתמול = If they had trained harder, they would have won the game yesterday | If they had trained more hard, they would have won the game yesterday | If they would have trained harder, they would have won the game yesterday | If they had trained harder, they would have winned the game yesterday
אילו היא לא הייתה עוזרת לי, הייתי עדיין מחפש את המפתחות שלי = If she hadn't helped me, I would still be looking for my keys | If she hadn't helped me, I would still be looking my keys | If she wouldn't have helped me, I would still be looking for my keys | If she hadn't helped me, I would still looking for my keys || אילו היא לא הייתה עוזרת לי, הייתי עדיין מחפשת את המפתחות שלי =
אילו נולדתי באמריקה, הייתי מדבר אנגלית מושלמת = If I had been born in America, I would speak perfect English | If I had born in America, I would speak perfect English | If I would have been born in America, I would speak perfect English | If I had been born in America, I would have speak perfect English || אילו נולדתי באמריקה, הייתי מדברת אנגלית מושלמת =
הלוואי שהם היו מספרים לנו קודם = I wish they had told us earlier | I wish they would have told us earlier | I wish they had said us earlier | I wish they have told us earlier
אם הייתם מגיעים בזמן, הייתם רואים את ההתחלה = If you had arrived on time, you would have seen the beginning | If you would have arrived on time, you would have seen the beginning | If you had arrived on time, you would have saw the beginning | If you had arrived on time, you would seen the beginning
אילו הוא היה מתקשר אליי, הייתי אוסף אותו מהתחנה = If he had called me, I would have picked him up from the station | If he had called me, I would have picked up him from the station | If he would have called me, I would have picked him up from the station | If he had called me, I would have pick him up from the station || אילו הוא היה מתקשר אליי, הייתי אוספת אותו מהתחנה =
היא לא הייתה נופלת אילו היא הייתה נזהרת יותר = She wouldn't have fallen if she had been more careful | She wouldn't have fell if she had been more careful | She wouldn't have fallen if she would have been more careful | She wouldn't have fallen if she had been carefuller
אילו לא שכחת להזמין אותו, הוא היה בא = If you hadn't forgotten to invite him, he would have come | If you hadn't forgotten inviting him, he would have come | If you wouldn't have forgotten to invite him, he would have come | If you hadn't forgotten to invite him, he would have came
אולי הייתי נהנה יותר אילו הסרט היה קצר יותר = I might have enjoyed it more if the movie had been shorter | I might have enjoyed it more if the movie would have been shorter | I might have enjoyed it more if the movie had been more short | I might enjoyed it more if the movie had been shorter || אולי הייתי נהנית יותר אילו הסרט היה קצר יותר =
אילו לא היה פקק, היינו מגיעים לפני כולם = If there hadn't been a traffic jam, we would have arrived before everyone | If there wouldn't have been a traffic jam, we would have arrived before everyone | If there hadn't been a traffic jam, we would have arrive before everyone | If it hadn't been a traffic jam, we would have arrived before everyone || אילו לא היה פקק, היינו מגיעות לפני כולם =
אילו הייתי לוקח מטרייה, לא הייתי נרטב = If I had taken an umbrella, I wouldn't have gotten wet | If I had took an umbrella, I wouldn't have gotten wet | If I would have taken an umbrella, I wouldn't have gotten wet | If I had taken an umbrella, I wouldn't have get wet || אילו הייתי לוקחת מטרייה, לא הייתי נרטבת =
הם היו עוברים דירה אילו הם היו מוצאים בית גדול יותר = They would have moved if they had found a bigger house | They would have moved if they had finded a bigger house | They would have moved if they would have found a bigger house | They would have moved if they had found a more big house
הלוואי שיכולתי לבוא לחתונה שלך בשבוע שעבר = I wish I could have come to your wedding last week | I wish I could came to your wedding last week | I wish I can have come to your wedding last week | I wish I could have came to your wedding last week
אילו הוא לא היה משקר, היינו סומכים עליו עכשיו = If he hadn't lied, we would trust him now | If he hadn't lied, we would have trusted him now | If he wouldn't have lied, we would trust him now | If he hadn't lie, we would trust him now || אילו הוא לא היה משקר, היינו סומכות עליו עכשיו =
אילו היית אומר לי שאתה צמחוני, הייתי מבשל משהו אחר = If you had told me you were a vegetarian, I would have cooked something else | If you had said me you were a vegetarian, I would have cooked something else | If you would have told me you were a vegetarian, I would have cooked something else | If you had told me you were a vegetarian, I would have cook something else || אילו היית אומר לי שאתה צמחוני, הייתי מבשלת משהו אחר =
הם לא היו מפספסים את הטיסה אילו הם לא היו נתקעים בפקק = They wouldn't have missed the flight if they hadn't gotten stuck in traffic | They wouldn't have missed the flight if they wouldn't have gotten stuck in traffic | They wouldn't missed the flight if they hadn't gotten stuck in traffic | They wouldn't have missed the flight if they hadn't get stuck in traffic
--- C
// --- would have: כל הגופים ---
הייתי עוזר לך (בעבר) = I would have helped you | I would helped you | I would have help you | I will have helped you || הייתי עוזרת לך (בעבר) =
היית נהנה (בעבר) = you would have enjoyed it | you would enjoyed it | you would have enjoy it | you will have enjoyed it
הוא היה מנצח (בעבר) = he would have won | he would won | he would have win | he would have winned
היא הייתה בוכה (בעבר) = she would have cried | she would cried | she would have cry | she would have cryed
זה היה עובד (בעבר) = it would have worked | it would worked | it would have work | it will have worked
זה היה נחמד (בעבר) = it would have been nice | it would been nice | it would have be nice | it will have been nice
היינו נשארים (בעבר) = we would have stayed | we would stayed | we would have stay | we will have stayed || היינו נשארות (בעבר) =
הייתם צוחקים (בעבר) = you would have laughed | you would laughed | you would have laugh | you will have laughed
הם היו באים (בעבר) = they would have come | they would came | they would have came | they will have come
// --- wouldn't have ---
לא הייתי אומר את זה (בעבר) = I wouldn't have said that | I wouldn't said that | I wouldn't have say that | I won't have said that || לא הייתי אומרת את זה (בעבר) =
לא היית מאמין (בעבר) = you wouldn't have believed it | you wouldn't believed it | you wouldn't have believe it | you won't have believed it
הוא לא היה שם לב (בעבר) = he wouldn't have noticed | he wouldn't noticed | he wouldn't have notice | he won't have noticed
היא לא הייתה מסכימה (בעבר) = she wouldn't have agreed | she wouldn't agreed | she wouldn't have agree | she won't have agreed
לא היינו מצליחים בלעדיך (בעבר) = we wouldn't have made it without you | we wouldn't made it without you | we wouldn't have make it without you | we won't have made it without you || לא היינו מצליחות בלעדיך (בעבר) =
הם לא היו מוצאים את זה (בעבר) = they wouldn't have found it | they wouldn't found it | they wouldn't have find it | they won't have found it
// --- if + had: כל הגופים ---
אילו נשארתי... = if I had stayed | if I would have stayed | if I had stay | if I have stayed
אילו שאלת... = if you had asked | if you would have asked | if you had ask | if you have asked
אילו הוא ניסה... = if he had tried | if he would have tried | if he had try | if he has tried
אילו היא ידעה... (בעבר) = if she had known | if she would have known | if she had knew | if she has known
אילו זה קרה... = if it had happened | if it would have happened | if it had happen | if it has happened
אילו ניצחנו... = if we had won | if we would have won | if we had win | if we have won
אילו הם הגיעו... = if they had arrived | if they would have arrived | if they had arrive | if they have arrived
// --- if + hadn't ---
אילו לא הלכתי... = if I hadn't gone | if I wouldn't have gone | if I hadn't went | if I haven't gone
אילו הוא לא נפל... = if he hadn't fallen | if he wouldn't have fallen | if he hadn't fell | if he hasn't fallen
אילו לא ראינו את זה... = if we hadn't seen it | if we wouldn't have seen it | if we hadn't saw it | if we haven't seen it
אילו הם לא איחרו... = if they hadn't been late | if they wouldn't have been late | if they hadn't be late | if they haven't been late
// --- משפטים שלמים: כל הגופים ---
אילו שאלת אותי, הייתי אומר לך = If you had asked me, I would have told you | If you would have asked me, I would have told you | If you had asked me, I would have said you | If you had asked me, I would told you || אילו שאלת אותי, הייתי אומרת לך =
אילו הוא ניסה, הוא היה מצליח = If he had tried, he would have succeeded | If he would have tried, he would have succeeded | If he had tried, he would have succeed | If he had tryed, he would have succeeded
אילו היא שמעה את זה, היא הייתה כועסת = If she had heard it, she would have been angry | If she would have heard it, she would have been angry | If she had heard it, she would have be angry | If she had heared it, she would have been angry
אילו זה היה קורה לי, הייתי בוכה = If it had happened to me, I would have cried | If it would have happened to me, I would have cried | If it had happened to me, I would have cryed | If it had happen to me, I would have cried
אילו ניצחנו, היינו חוגגים כל הלילה = If we had won, we would have celebrated all night | If we would have won, we would have celebrated all night | If we had won, we would have celebrate all night | If we had winned, we would have celebrated all night || אילו ניצחנו, היינו חוגגות כל הלילה =
אילו הגעתם בזמן, הייתם פוגשים אותו = If you had arrived on time, you would have met him | If you would have arrived on time, you would have met him | If you had arrived on time, you would have meet him | If you had arrived on time, you would met him
אילו הם התקשרו, היינו עונים = If they had called, we would have answered | If they would have called, we would have answered | If they had called, we would have answer | If they had call, we would have answered || אילו הם התקשרו, היינו עונות =
אילו היה לי כסף אז, הייתי קונה את זה = If I had had money then, I would have bought it | If I would have had money then, I would have bought it | If I had have money then, I would have bought it | If I had had money then, I would have buyed it
אילו היא הייתה כאן אתמול, היא הייתה עוזרת לנו = If she had been here yesterday, she would have helped us | If she would have been here yesterday, she would have helped us | If she had be here yesterday, she would have helped us | If she had been here yesterday, she would have help us
אילו לא היה כל כך קר אתמול, היינו יוצאים = If it hadn't been so cold yesterday, we would have gone out | If it wouldn't have been so cold yesterday, we would have gone out | If it hadn't been so cold yesterday, we would have went out | If it hasn't been so cold yesterday, we would have gone out || אילו לא היה כל כך קר אתמול, היינו יוצאות =
אילו לא ירד שלג, הטיסה לא הייתה מתבטלת = If it hadn't snowed, the flight wouldn't have been canceled | If it wouldn't have snowed, the flight wouldn't have been canceled | If it hadn't snowed, the flight wouldn't have canceled | If it hadn't snow, the flight wouldn't have been canceled
// --- שאלות ---
מה היית עושה במקומי? (בעבר) = What would you have done in my place? | What would you have did in my place? | What you would have done in my place? | What will you have done in my place?
איפה היית גר אילו לא עברת לכאן? = Where would you have lived if you hadn't moved here? | Where would you have lived if you wouldn't have moved here? | Where you would have lived if you hadn't moved here? | Where would you have live if you hadn't moved here?
האם הוא היה בא אילו הזמנו אותו? = Would he have come if we had invited him? | Would he have come if we would have invited him? | Would he have came if we had invited him? | Will he have come if we had invited him?
האם היא הייתה מסכימה אילו שאלת אותה? = Would she have agreed if you had asked her? | Would she have agreed if you would have asked her? | Would she agreed if you had asked her? | Would she have agree if you had asked her?
מה הם היו אומרים אילו הם ראו אותנו? = What would they have said if they had seen us? | What would they have said if they would have seen us? | What would they have say if they had seen us? | What would they have said if they had saw us?
האם הייתם נוסעים אילו היה לכם זמן? (בעבר) = Would you have gone if you had had time? | Would you have gone if you would have had time? | Would you have gone if you had have time? | Would you have went if you had had time?
// --- תשובות קצרות ---
כן (תשובה ל-Would you have come?) = Yes, I would have | Yes, I will have | Yes, I had | Yes, I would had
לא (תשובה ל-Would she have known?) = No, she wouldn't have | No, she won't have | No, she hadn't | No, she wouldn't had
כן (תשובה ל-Would they have won?) = Yes, they would have | Yes, they will have | Yes, they had | Yes, they would had
לא (תשובה ל-Would it have helped?) = No, it wouldn't have | No, it won't have | No, it hadn't | No, it wouldn't had
// --- wish / if only: כל הגופים ---
הלוואי שהלכתי איתם = I wish I had gone with them | I wish I would have gone with them | I wish I had went with them | I wish I have gone with them
הלוואי שהייתי יודע את זה קודם = I wish I had known that earlier | I wish I would have known that earlier | I wish I had knew that earlier | I wish I have known that earlier || הלוואי שהייתי יודעת את זה קודם =
הלוואי שראית את זה = I wish you had seen it | I wish you would have seen it | I wish you had saw it | I wish you have seen it
הלוואי שהיית אומר לי קודם = I wish you had told me earlier | I wish you would have told me earlier | I wish you had said me earlier | I wish you have told me earlier
הלוואי שהוא לא היה הולך = I wish he hadn't gone | I wish he wouldn't have gone | I wish he hadn't went | I wish he hasn't gone
הוא מתחרט שהוא לא למד (wish) = He wishes he had studied | He wishes he would have studied | He wishes he has studied | He wish he had studied
היא מתחרטת שהיא מכרה את המכונית שלה (wish) = She wishes she hadn't sold her car | She wishes she wouldn't have sold her car | She wishes she hadn't selled her car | She wish she hadn't sold her car
הלוואי שלא הפסדנו במשחק = I wish we hadn't lost the game | I wish we wouldn't have lost the game | I wish we hadn't losed the game | I wish we haven't lost the game
הם מתחרטים שהם לא באו (wish) = They wish they had come | They wish they would have come | They wish they had came | They wishes they had come
לו רק היא הייתה מקשיבה! (בעבר) = If only she had listened! | If only she would have listened! | If only she had listen! | If only she has listened!
לו רק לא אמרנו את זה! = If only we hadn't said that! | If only we wouldn't have said that! | If only we hadn't say that! | If only we haven't said that!
// --- could have / might have: כל הגופים ---
יכולתי לבוא (אבל לא באתי) = I could have come | I could came | I could have came | I can have come
יכולת להתקשר! (ולא התקשרת) = You could have called! | You could called! | You could have call! | You can have called!
הוא יכול היה ליפול = He could have fallen | He could fallen | He could have fell | He can have fallen
היא יכלה לעזור לנו (ולא עזרה) = She could have helped us | She could helped us | She could have help us | She can have helped us
יכולנו ללכת לים (אבל לא הלכנו) = We could have gone to the beach | We could gone to the beach | We could have went to the beach | We can have gone to the beach
היא אולי הייתה מנצחת = She might have won | She might won | She might have win | She might have winned
אולי הם היו עוזרים = They might have helped | They might helped | They might have help | They may helped
אולי הייתי בא אילו ידעתי = I might have come if I had known | I might have come if I would have known | I might came if I had known | I might have come if I had knew || אולי הייתי באה אילו ידעתי =
לא יכולת לדעת = You couldn't have known | You couldn't known | You couldn't have know | You can't have knew
// --- תנאי מעורב ---
אילו הלכתי לישון מוקדם, לא הייתי עייף עכשיו = If I had gone to bed early, I wouldn't be tired now | If I would have gone to bed early, I wouldn't be tired now | If I had went to bed early, I wouldn't be tired now | If I had gone to bed early, I won't be tired now || אילו הלכתי לישון מוקדם, לא הייתי עייפה עכשיו =
אילו לא הייתי שובר את הרגל, הייתי משחק היום = If I hadn't broken my leg, I would be playing today | If I hadn't broke my leg, I would be playing today | If I wouldn't have broken my leg, I would be playing today | If I hadn't breaked my leg, I would be playing today || אילו לא הייתי שוברת את הרגל, הייתי משחקת היום =
אילו היא הייתה מתעוררת בזמן, היא הייתה כאן עכשיו = If she had woken up on time, she would be here now | If she had woken up on time, she would have been here now | If she would have woken up on time, she would be here now | If she had woke up on time, she would be here now
אילו הם היו חוסכים כסף, הם היו עשירים עכשיו = If they had saved money, they would be rich now | If they had saved money, they would have been rich now | If they would have saved money, they would be rich now | If they had saved money, they will be rich now
אילו הוא היה מדבר אנגלית, הוא היה מקבל את העבודה בשנה שעברה = If he spoke English, he would have gotten the job last year | If he would speak English, he would have gotten the job last year | If he speaks English, he would have gotten the job last year | If he spoke English, he would got the job last year

=== en-modal-perfect | מודאלים על העבר: should have, must have | Modals about the past: should have, must have
--- A
// --- צורות בודדות ---
הייתי צריך ללכת (ולא הלכתי) = I should have gone | I should gone | I should have went | I should went # go || הייתי צריכה ללכת (ולא הלכתי) =
הוא בטח שכח = he must have forgotten | he must forgotten | he must forgot | he must has forgotten # forget
היא אולי עזבה = she might have left | she might left | she might have leaved | she might has left # leave
יכולת ליפול = you could have fallen | you could fallen | you could have fell | you could fell # fall
לא יכול להיות שהם ראו = they can't have seen | they can't seen | they can't have saw | they can't saw # see
לא היה צורך שתדאג = you needn't have worried | you needn't worried | you needn't to have worried | you needn't have worry # worry
// --- should have / shouldn't have: חרטה וביקורת ---
הייתי צריך ללמוד יותר (ולא למדתי) = I should have studied more | I should studied more | I should have study more | I must have studied more || הייתי צריכה ללמוד יותר (ולא למדתי) =
היית צריך לספר לי! = You should have told me! | You should told me! | You should have tell me! | You should have said me!
הוא היה צריך להגיע מוקדם יותר (ולא הגיע) = He should have arrived earlier | He should arrived earlier | He should have arrive earlier | He should had arrived earlier
היית צריך לראות את הפנים שלו! = You should have seen his face! | You should seen his face! | You should have saw his face! | You should have see his face!
לא הייתי צריך לאכול כל כך הרבה (ואכלתי) = I shouldn't have eaten so much | I shouldn't eaten so much | I shouldn't have ate so much | I didn't should have eaten so much || לא הייתי צריכה לאכול כל כך הרבה (ואכלתי) =
לא היית צריך לצעוק עליה (וצעקת) = You shouldn't have shouted at her | You shouldn't shouted at her | You shouldn't have shout at her | You shouldn't have shouted on her
היא לא הייתה צריכה לקנות את זה (וקנתה) = She shouldn't have bought that | She shouldn't bought that | She shouldn't have buyed that | She shouldn't have buy that
הם לא היו צריכים להשאיר את הדלת פתוחה = They shouldn't have left the door open | They shouldn't left the door open | They shouldn't have leave the door open | They shouldn't have leaved the door open
// --- must have: בטח (מסקנה על העבר) ---
הוא בטח שכח את הפגישה = He must have forgotten the meeting | He must forgot the meeting | He must has forgotten the meeting | He should have forgotten the meeting
היא בטח הייתה עייפה מאוד = She must have been very tired | She must been very tired | She must have be very tired | She must was very tired
הם בטח יצאו מוקדם = They must have left early | They must left early | They must have leaved early | They must had left early
הכביש רטוב. בטח ירד גשם = The road is wet. It must have rained | The road is wet. It must rained | The road is wet. It must have rain | The road is wet. It must had rained
בטח איבדתי את המפתחות שלי באוטובוס = I must have lost my keys on the bus | I must lost my keys on the bus | I must have losed my keys on the bus | I must had lost my keys on the bus
מישהו בטח לקח את זה = Someone must have taken it | Someone must took it | Someone must have took it | Someone must have taked it
הוא בטח לא ראה את ההודעה שלי = He must not have seen my message | He must not saw my message | He must not have saw my message | He doesn't must have seen my message
// --- can't have: לא יכול להיות ש... ---
לא יכול להיות שהוא ראה אותנו = He can't have seen us | He can't seen us | He can't have saw us | He doesn't can have seen us
לא יכול להיות שהיא אמרה את זה = She can't have said that | She can't said that | She can't have say that | She can't has said that
לא יכול להיות שהם כבר הגיעו = They can't have arrived already | They can't arrived already | They can't have arrive already | They can't has arrived already
// --- might have / could have: אולי, יכול היה ---
אולי הוא הלך הביתה = He might have gone home | He might went home | He might have went home | He might gone home
אולי היא לא שמעה אותך = She might not have heard you | She might not heard you | She might have not hear you | She might didn't hear you
אולי הם התקשרו כשלא היינו בבית = They might have called when we were out | They might called when we were out | They might have call when we were out | They might have called when we was out
הוא יכול היה להיפגע קשה = He could have been badly hurt | He could been badly hurt | He could have be badly hurt | He can have been badly hurt
יכולת לשאול אותי! = You could have asked me! | You could asked me! | You could have ask me! | You can have asked me!
יכולנו לנצח, אבל לא שיחקנו טוב = We could have won, but we didn't play well | We could won, but we didn't play well | We could have win, but we didn't play well | We could have won, but we didn't play good
// --- needn't have / didn't need to / didn't have to ---
לא היית צריך להביא מתנה (אבל הבאת, תודה!) = You didn't have to bring a present | You didn't had to bring a present | You hadn't to bring a present | You didn't have to brought a present
לא היה צורך שנמהר, כי הרכבת איחרה = We needn't have hurried, because the train was late | We needn't hurried, because the train was late | We needn't to have hurried, because the train was late | We needn't have hurry, because the train was late
לא הייתי צריך לעבוד אתמול, אז נשארתי במיטה = I didn't need to work yesterday, so I stayed in bed | I didn't needed to work yesterday, so I stayed in bed | I needn't to work yesterday, so I stayed in bed | I didn't need work yesterday, so I stayed in bed || לא הייתי צריכה לעבוד אתמול, אז נשארתי במיטה =
// --- מסקנות על עכשיו: must be, can't be, might be ---
הוא בטח עייף = He must be tired | He must is tired | He must to be tired | He must being tired
זה לא יכול להיות נכון = That can't be true | That can't is true | That can't to be true | That doesn't can be true
אולי היא בבית = She might be at home | She might is at home | She might to be at home | She might being at home
הם בטח רעבים = They must be hungry | They must are hungry | They must to be hungry | They must being hungry
לא יכול להיות שאתה רציני! = You can't be serious! | You can't are serious! | You can't to be serious! | You don't can be serious!
אולי הוא ישן עכשיו = He might be sleeping now | He might sleeping now | He might is sleeping now | He might to be sleeping now
// --- עכשיו או בעבר? ---
הוא בטח בבית עכשיו = He must be at home now | He must have been at home now | He must is at home now | He must to be at home now
הוא בטח היה בבית אתמול = He must have been at home yesterday | He must be at home yesterday | He must was at home yesterday | He must had been at home yesterday
אולי היא חולה היום = She might be sick today | She might sick today | She might is sick today | She might to be sick today
אולי היא הייתה חולה אתמול = She might have been sick yesterday | She might be sick yesterday | She might was sick yesterday | She might had been sick yesterday
// --- שאלות ---
מה הייתי צריך לעשות? = What should I have done? | What should I done? | What I should have done? | What should I have did? || מה הייתי צריכה לעשות? =
איפה הוא יכול היה לשים את זה? = Where could he have put it? | Where could he have putted it? | Where he could have put it? | Where could he put it have?
האם הייתי צריך להתקשר אליה? = Should I have called her? | Should I called her? | Did I should have called her? | Should I have call her? || האם הייתי צריכה להתקשר אליה? =
--- B
היית צריך ללבוש מעיל אתמול = You should have worn a coat yesterday | You should have wore a coat yesterday | You should have weared a coat yesterday | You should worn a coat yesterday
הם בטח כבר שמעו את החדשות = They must have heard the news already | They must heard the news already | They must have hear the news already | They must have heared the news already
לא הייתי צריך להשאיר את הטלפון שלי באוטו = I shouldn't have left my phone in the car | I shouldn't have leaved my phone in the car | I shouldn't left my phone in the car | I shouldn't have left mine phone in the car || לא הייתי צריכה להשאיר את הטלפון שלי באוטו =
המכתב בטח נשלח לכתובת הלא נכונה = The letter must have been sent to the wrong address | The letter must have sent to the wrong address | The letter must been sent to the wrong address | The letter must have been send to the wrong address
היא לא יכולה להיות בבית. ראיתי אותה בעיר לפני חמש דקות = She can't be at home. I saw her in town five minutes ago | She can't is at home. I saw her in town five minutes ago | She can't be at home. I seen her in town five minutes ago | She can't be at home. I saw her in town before five minutes
אולי הוא שכח לכבות את האור = He might have forgotten to turn off the light | He might have forgotten turning off the light | He might forgot to turn off the light | He might have forgotten to turn of the light
היית צריך לבקש עזרה מהמורה = You should have asked the teacher for help | You should have asked from the teacher help | You should asked the teacher for help | You should have ask the teacher for help
הם לא היו צריכים לקנות כל כך הרבה אוכל (וקנו) = They shouldn't have bought so much food | They shouldn't have bought so many food | They shouldn't have buyed so much food | They shouldn't bought so much food
זה בטח היה הסרט הכי מפחיד שראיתי = That must have been the scariest movie I have ever seen | That must have been the scariest movie I have ever saw | That must been the scariest movie I have ever seen | That must have be the scariest movie I have ever seen
אם היא הייתה רעבה, היא הייתה צריכה להגיד משהו = If she was hungry, she should have said something | If she was hungry, she should said something | If she was hungry, she should have say something | If she was hungry, she should have told something
לא יכול להיות שהוא הכין את העוגה הזאת לבד. היא מושלמת מדי = He can't have made this cake by himself. It's too perfect | He can't have maked this cake by himself. It's too perfect | He can't made this cake by himself. It's too perfect | He can't have make this cake by himself. It's too perfect
אולי הם לא קיבלו את ההזמנה שלנו = They might not have gotten our invitation | They might not have get our invitation | They might not gotten our invitation | They might didn't get our invitation
הייתי צריך לקום מוקדם יותר הבוקר = I should have gotten up earlier this morning | I should gotten up earlier this morning | I should have get up earlier this morning | I should have gotten up more early this morning || הייתי צריכה לקום מוקדם יותר הבוקר =
בטח היה פקק. כולם איחרו = There must have been a traffic jam. Everyone was late | There must have been a traffic jam. Everyone were late | There must been a traffic jam. Everyone was late | There must have be a traffic jam. Everyone was late
החלון שבור. מישהו בטח זרק עליו כדור = The window is broken. Someone must have thrown a ball at it | The window is broken. Someone must have threw a ball at it | The window is broken. Someone must have throwed a ball at it | The window is broken. Someone must thrown a ball at it
יכולת להיפגע! למה לא חבשת קסדה? = You could have been hurt! Why didn't you wear a helmet? | You could have been hurt! Why you didn't wear a helmet? | You could been hurt! Why didn't you wear a helmet? | You could have been hurt! Why didn't you wore a helmet?
היא אמרה שהיא הייתה צריכה להתקשר אליו = She said she should have called him | She said she should called him | She said me she should have called him | She said she should have call him
לא היה צורך שניקח מטרייה. בכלל לא ירד גשם = We needn't have taken an umbrella. It didn't rain at all | We needn't have took an umbrella. It didn't rain at all | We needn't taken an umbrella. It didn't rain at all | We needn't have taken an umbrella. It didn't rained at all
הוא בטח עובד עכשיו. הוא לא עונה לטלפון = He must be working now. He isn't answering the phone | He must working now. He isn't answering the phone | He must be work now. He isn't answering the phone | He must be working now. He doesn't answering the phone
אולי השארתי את הארנק שלי במסעדה שבה אכלנו = I might have left my wallet at the restaurant where we ate | I might have left my wallet at the restaurant which we ate | I might left my wallet at the restaurant where we ate | I might have leaved my wallet at the restaurant where we ate
לא היית צריך לספר לה את הסוד = You shouldn't have told her the secret | You shouldn't have said her the secret | You shouldn't told her the secret | You shouldn't have tell her the secret
הם בטח היו מאוד שמחים כשהם ניצחו = They must have been very happy when they won | They must have been very happy when they winned | They must been very happy when they won | They must have been very happy when they win
היא לא יכולה להיות יותר מעשרים. היא נראית צעירה מאוד = She can't be more than twenty. She looks very young | She can't be more then twenty. She looks very young | She can't is more than twenty. She looks very young | She can't be more than twenty. She looks very youngly
אולי הוא היה בא איתנו אם היינו מזמינים אותו = He might have come with us if we had invited him | He might have come with us if we would have invited him | He might came with us if we had invited him | He might have came with us if we had invited him || אולי הוא היה בא איתנו אם היינו מזמינות אותו =
לא הייתי צריך לשתות קפה כל כך מאוחר. עכשיו אני לא יכול לישון = I shouldn't have drunk coffee so late. Now I can't sleep | I shouldn't drunk coffee so late. Now I can't sleep | I shouldn't have drinked coffee so late. Now I can't sleep | I shouldn't have drunk coffee so late. Now I can't to sleep || לא הייתי צריכה לשתות קפה כל כך מאוחר. עכשיו אני לא יכולה לישון =
השיעור בטח כבר התחיל = The lesson must have already started | The lesson must already started | The lesson must have already start | The lesson must has already started
בטח היה לו קשה לעבור לארץ חדשה = It must have been hard for him to move to a new country | It must been hard for him to move to a new country | It must have been hard to him to move to a new country | It must had been hard for him to move to a new country
מי יכול היה לאכול את כל העוגיות? = Who could have eaten all the cookies? | Who could have ate all the cookies? | Who could eaten all the cookies? | Who could has eaten all the cookies?
היית צריך לחכות עד שהרמזור יתחלף לירוק = You should have waited until the light turned green | You should have waited until the light will turn green | You should waited until the light turned green | You should have wait until the light turned green
הוא לא היה צריך לנהוג כל כך מהר = He shouldn't have driven so fast | He shouldn't have drove so fast | He shouldn't have driven so fastly | He shouldn't driven so fast
הם בטח מתאמנים הרבה. הם משחקים מצוין = They must practice a lot. They play really well | They must to practice a lot. They play really well | They must practicing a lot. They play really well | They must practice a lot. They play really good
אולי היא כבר הלכה הביתה = She might have already gone home | She might already went home | She might have already went home | She might has already gone home
היית יכול לפחות להגיד תודה! = You could at least have said thank you! | You could at least said thank you! | You could at least have say thank you! | You can at least have said thank you!
לא היינו צריכים לבשל, כי סבתא הביאה אוכל = We didn't need to cook, because Grandma brought food | We didn't needed to cook, because Grandma brought food | We needn't to cook, because Grandma brought food | We didn't need cooking, because Grandma brought food || לא היינו צריכות לבשל, כי סבתא הביאה אוכל =
החיבור הזה בטח נכתב על ידי מבוגר = This essay must have been written by an adult | This essay must have written by an adult | This essay must have been wrote by an adult | This essay must been written by an adult
איפה הם יכלו להחביא את המתנות? = Where could they have hidden the presents? | Where they could have hidden the presents? | Where could they hidden the presents? | Where could they have hide the presents?
--- C
// --- should have: כל הגופים ---
הייתי צריך להקשיב = I should have listened | I should listened | I should have listen | I should had listened || הייתי צריכה להקשיב =
היית צריך לחכות = You should have waited | You should waited | You should have wait | You should had waited
הוא היה צריך לשאול = He should have asked | He should asked | He should have ask | He should had asked
היא הייתה צריכה לנוח = She should have rested | She should rested | She should have rest | She should had rested
זה היה צריך להיות קל יותר = It should have been easier | It should been easier | It should have be easier | It should have been more easy
היינו צריכים לבוא מוקדם יותר = We should have come earlier | We should came earlier | We should have came earlier | We should had come earlier || היינו צריכות לבוא מוקדם יותר =
היינו צריכים להזמין שולחן = We should have booked a table | We should booked a table | We should have book a table | We should had booked a table || היינו צריכות להזמין שולחן =
הייתם צריכים לספר לנו = You should have told us | You should told us | You should have tell us | You should have said us
הם היו צריכים להתאמן יותר = They should have practiced more | They should practiced more | They should have practice more | They should had practiced more
// --- shouldn't have ---
לא הייתי צריך לצעוק = I shouldn't have shouted | I shouldn't shouted | I shouldn't have shout | I didn't should have shouted || לא הייתי צריכה לצעוק =
לא היית צריך לשקר = You shouldn't have lied | You shouldn't lied | You shouldn't have lie | You didn't should have lied
הוא לא היה צריך לבוא = He shouldn't have come | He shouldn't came | He shouldn't have came | He didn't should have come
היא לא הייתה צריכה לנסוע לבד = She shouldn't have traveled alone | She shouldn't traveled alone | She shouldn't have travel alone | She didn't should have traveled alone
לא היינו צריכים לאכול את כל העוגה = We shouldn't have eaten the whole cake | We shouldn't eaten the whole cake | We shouldn't have ate the whole cake | We didn't should have eaten the whole cake || לא היינו צריכות לאכול את כל העוגה =
הם לא היו צריכים לצחוק עליו = They shouldn't have laughed at him | They shouldn't laughed at him | They shouldn't have laughed on him | They didn't should have laughed at him
// --- must have: כל הגופים ---
בטח טעיתי = I must have made a mistake | I must made a mistake | I must have make a mistake | I must have did a mistake
בטח שכחתי את זה בבית = I must have left it at home | I must left it at home | I must have leaved it at home | I must has left it at home
בטח היית עייף מאוד = You must have been very tired | You must been very tired | You must have be very tired | You must was very tired
הוא בטח לקח את האוטובוס = He must have taken the bus | He must took the bus | He must have took the bus | He must have taked the bus
היא בטח ידעה = She must have known | She must knew | She must have knew | She must have know
זה בטח עלה הרבה כסף = It must have cost a lot of money | It must have costed a lot of money | It must costed a lot of money | It must has cost a lot of money
בטח שמענו את זה לא נכון = We must have heard it wrong | We must heard it wrong | We must have hear it wrong | We must have heared it wrong
בטח הלכתם לאיבוד = You must have gotten lost | You must got lost | You must have get lost | You must have losed
הם בטח שכחו = They must have forgotten | They must forgot | They must have forgetted | They must has forgotten
בטח היה לך כיף! = You must have had fun! | You must had fun! | You must have have fun! | You must have has fun!
הם בטח לא ראו אותנו = They must not have seen us | They must not saw us | They doesn't must have seen us | They must not have saw us
// --- can't have ---
לא יכול להיות שאיבדתי את זה = I can't have lost it | I can't lost it | I can't have losed it | I can't has lost it
לא יכול להיות שהוא אכל את כל זה = He can't have eaten all that | He can't ate all that | He can't have ate all that | He can't eaten all that
לא יכול להיות שהיא שכחה = She can't have forgotten | She can't forgot | She can't have forgetted | She can't has forgotten
לא יכול להיות שהם הלכו כבר = They can't have left already | They can't left already | They can't have leaved already | They can't has left already
לא יכול להיות שזה היה הוא = It can't have been him | It can't been him | It can't have be him | It can't was him
// --- might have / might not have ---
אולי טעיתי = I might have been wrong | I might been wrong | I might have be wrong | I might was wrong
אולי לא נעלתי את הדלת = I might not have locked the door | I might not locked the door | I might not have lock the door | I might didn't lock the door
אולי ראית אותו = You might have seen him | You might saw him | You might have saw him | You might seen him
אולי הוא פספס את הרכבת = He might have missed the train | He might missed the train | He might have miss the train | He might has missed the train
אולי היא לא הבינה = She might not have understood | She might not understood | She might not have understand | She might didn't understand
אולי זה נפל מהתיק = It might have fallen out of the bag | It might fell out of the bag | It might have fell out of the bag | It might have falled out of the bag
אולי הם יצאו = They might have gone out | They might went out | They might have went out | They might gone out
אולי הם לא שמעו את הפעמון = They might not have heard the bell | They might not heard the bell | They might not have hear the bell | They might didn't hear the bell
// --- could have / couldn't have ---
יכולתי לעזור לך (אבל לא ביקשת) = I could have helped you | I could helped you | I could have help you | I can have helped you
יכולת לעזור לי! (ולא עזרת) = You could have helped me! | You could helped me! | You could have help me! | You can have helped me!
היא יכלה להיות זמרת = She could have been a singer | She could been a singer | She could have be a singer | She can have been a singer
יכולנו ללכת ברגל (אבל לקחנו מונית) = We could have walked | We could walked | We could have walk | We can have walked
הם יכלו לספר לנו! = They could have told us! | They could told us! | They could have tell us! | They could have said us!
הוא לא יכול היה לדעת = He couldn't have known | He couldn't known | He couldn't have knew | He couldn't has known
// --- needn't have / didn't have to ---
לא היה צורך שאקנה לחם = I needn't have bought bread | I needn't bought bread | I needn't to have bought bread | I needn't have buyed bread
לא היה צורך שתבוא (אבל באת) = You needn't have come | You needn't came | You needn't to have come | You needn't have came
לא היה צורך שהיא תחכה = She needn't have waited | She needn't waited | She needn't to have waited | She needn't have wait
הוא לא היה צריך לעבוד בשבת = He didn't have to work on Saturday | He didn't had to work on Saturday | He hadn't to work on Saturday | He didn't have to worked on Saturday
לא היינו צריכים לשלם = We didn't have to pay | We didn't had to pay | We hadn't to pay | We didn't have to paid || לא היינו צריכות לשלם =
האם היית צריך לחכות הרבה? = Did you have to wait long? | Did you had to wait long? | Had you to wait long? | Did you have to waited long?
// --- סביל ---
זה בטח נגנב = It must have been stolen | It must have stolen | It must been stolen | It must have been stole
זה היה צריך להיעשות אתמול = It should have been done yesterday | It should have done yesterday | It should been done yesterday | It should have been did yesterday
// --- מסקנות על עכשיו ---
אני בטח נראה נורא = I must look terrible | I must to look terrible | I must looks terrible | I must looking terrible || אני בטח נראית נורא =
אתה בטח צוחק! = You must be joking! | You must joking! | You must to be joking! | You must are joking!
היא בטח בעבודה = She must be at work | She must is at work | She must to be at work | She must being at work
היא בטח לא בבית = She must not be at home | She must not is at home | She doesn't must be at home | She must not to be at home
זה לא יכול להיות שלו = It can't be his | It can't is his | It can't to be his | It doesn't can be his
זה לא יכול להיות הבית שלהם = That can't be their house | That can't is their house | That can't be there house | That can't to be their house
אנחנו בטח קרובים = We must be close | We must are close | We must to be close | We must being close || אנחנו בטח קרובות =
אתם בטח הילדים של דני = You must be Dani's kids | You must are Dani's kids | You must be Dani kids | You must to be Dani's kids
הם לא יכולים להיות אחים. הם בכלל לא דומים = They can't be brothers. They don't look alike at all | They can't are brothers. They don't look alike at all | They can't to be brothers. They don't look alike at all | They can't be brothers. They don't look like at all
אולי הוא בחדר שלו = He might be in his room | He might is in his room | He might to be in his room | He might being in his room
אולי הם עדיין ישנים = They might still be sleeping | They might still sleeping | They might still are sleeping | They might still to be sleeping
// --- שאלות ---
מה היית צריך להגיד? = What should you have said? | What should you said? | What you should have said? | What should you have say?
מה יכול היה לקרות? = What could have happened? | What could happened? | What could have happen? | What could has happened?
מי יכול היה לקחת את זה? = Who could have taken it? | Who could have took it? | Who could taken it? | Who could have take it?
לאן היא יכלה ללכת? = Where could she have gone? | Where could she gone? | Where could she have went? | Where she could have gone?
האם הייתי צריך להביא משהו? = Should I have brought something? | Should I brought something? | Should I have bring something? | Did I should have brought something? || האם הייתי צריכה להביא משהו? =
האם הם היו צריכים לשאול קודם? = Should they have asked first? | Should they asked first? | Did they should have asked first? | Should they have ask first?
// --- תשובות קצרות ---
כן (תשובה ל-Should I have called?) = Yes, you should have | Yes, you should had | Yes, you should has | Yes, you have should
לא (תשובה ל-Could he have known?) = No, he couldn't have | No, he couldn't had | No, he can't had | No, he couldn't has
=== en-used-to | הרגלים בעבר: used to, be used to | Past habits: used to, be used to
--- A
// --- used to + פועל: הרגל או מצב בעבר ---
נהגתי לשחק (used to) = I used to play | I use to play | I used to played | I used to playing # play
הוא נהג לעשן (used to) = he used to smoke | he used to smoked | he uses to smoke | he used to smoking # smoke
היא נהגה לרקוד (used to) = she used to dance | she use to dance | she used to danced | she was used to dance # dance
הם נהגו לרוץ (used to) = they used to run | they used to ran | they use to run | they used to running # run
פעם היה לנו (used to) = we used to have | we used to had | we use to have | we used to having # have
פעם הייתי (used to) = I used to be | I used to was | I use to be | I used to being # be
פעם ידעת (used to) = you used to know | you used to knew | you use to know | you used to knowing # know
// --- didn't use to ---
לא נהגתי לאכול בשר (used to) = I didn't use to eat meat | I didn't use to ate meat | I don't use to eat meat | I not used to eat meat
היא לא נהגה לשתות קפה (used to) = she didn't use to drink coffee | she didn't use to drank coffee | she doesn't use to drink coffee | she not used to drink coffee
פעם הם לא אהבו ירקות (used to) = they didn't use to like vegetables | they didn't use to liked vegetables | they don't use to like vegetables | they weren't used to like vegetables
// --- Did ... use to ...? ---
האם נהגת לשחק כדורגל? (אתה) = Did you use to play soccer? | Did you use to played soccer? | Do you used to play soccer? | Were you used to play soccer?
האם הוא נהג לגור כאן? = Did he use to live here? | Did he use to lived here? | Does he used to live here? | Was he used to live here?
איפה גרת פעם? (את) = Where did you use to live? | Where did you use to lived? | Where you used to live? | Where were you used to live?
// --- would: פעולה שחזרה בעבר (הרגל) ---
בכל קיץ היינו נוסעים לים (הרגל) = Every summer we would go to the beach | Every summer we would went to the beach | Every summer we will go to the beach | Every summer we would going to the beach
סבתא הייתה מספרת לנו סיפורים (הרגל) = Grandma would tell us stories | Grandma would told us stories | Grandma will tell us stories | Grandma would telling us stories
אחרי בית הספר הוא היה משחק בחוץ (הרגל) = After school he would play outside | After school he would played outside | After school he will play outside | After school he would to play outside
בימי שישי אבא היה מכין פיצה (הרגל) = On Fridays Dad would make pizza | On Fridays Dad would made pizza | On Fridays Dad will make pizza | On Fridays Dad would making pizza
היא הייתה מתקשרת אליי כל ערב (הרגל) = She would call me every evening | She would called me every evening | She would to call me every evening | She will call me every evening
// --- be used to + ing / שם עצם: רגיל ל... ---
אני רגיל לזה = I'm used to it | I used to it | I'm use to it | I'm used it || אני רגילה לזה =
אני רגיל לקום מוקדם = I'm used to getting up early | I'm used to get up early | I used to getting up early | I'm use to getting up early || אני רגילה לקום מוקדם =
היא רגילה לחום = She's used to the heat | She used to the heat | She's used the heat | She's use to the heat
הוא לא רגיל לעבוד בלילה = He isn't used to working at night | He isn't used to work at night | He didn't use to working at night | He isn't use to working at night
אנחנו רגילים לרעש = We're used to the noise | We used to the noise | We're used the noise | We're use to the noise || אנחנו רגילות לרעש =
האם את רגילה לאוכל החריף? = Are you used to the spicy food? | Do you used to the spicy food? | Are you used the spicy food? | Are you use to the spicy food?
הם רגילים לנהוג בצד ימין = They're used to driving on the right | They're used to drive on the right | They used to driving on the right | They're use to driving on the right
הייתי רגיל לעבוד לבד = I was used to working alone | I was used to work alone | I used to working alone | I was use to working alone || הייתי רגילה לעבוד לבד =
// --- get used to: להתרגל ל... ---
אני מתרגל לזה = I'm getting used to it | I'm getting use to it | I'm get used to it | I'm getting used it || אני מתרגלת לזה =
התרגלתי לאקלים = I got used to the climate | I get used to the climate | I got use to the climate | I got used the climate
הוא יתרגל לבית הספר החדש = He'll get used to the new school | He'll get use to the new school | He'll getting used to the new school | He'll got used to the new school
קשה להתרגל לקום בשש = It's hard to get used to getting up at six | It's hard to get used to get up at six | It's hard to get use to getting up at six | It's hard to got used to getting up at six
היא התרגלה לגור לבד = She got used to living alone | She got used to live alone | She got use to living alone | She get used to living alone
אתם תתרגלו לזה = You'll get used to it | You'll get use to it | You'll getting used to it | You'll be get used to it
// --- used to או be used to? ---
פעם עבדתי בלילה = I used to work at night | I'm used to working at night | I used to working at night | I use to work at night
אני רגיל לעבוד בלילה = I'm used to working at night | I used to work at night | I'm used to work at night | I use to working at night || אני רגילה לעבוד בלילה =
פעם הוא שתה הרבה קפה = He used to drink a lot of coffee | He's used to drinking a lot of coffee | He used to drinking a lot of coffee | He use to drink a lot of coffee
היא רגילה לשתות הרבה קפה = She's used to drinking a lot of coffee | She used to drink a lot of coffee | She's used to drink a lot of coffee | She's use to drinking a lot of coffee
// --- משפטים מלאים ---
כשהייתי ילד, פחדתי מהחושך = When I was a child, I used to be afraid of the dark | When I was a child, I used to being afraid of the dark | When I was a child, I was used to be afraid of the dark | When I was a child, I use to be afraid of the dark || כשהייתי ילדה, פחדתי מהחושך =
פעם היו כאן הרבה עצים = There used to be a lot of trees here | It used to be a lot of trees here | There use to be a lot of trees here | There was used to be a lot of trees here
הוא היה רזה יותר פעם = He used to be thinner | He used to be more thin | He used to was thinner | He was used to be thinner
פעם לא אהבתי זיתים, אבל עכשיו אני אוהב אותם = I didn't use to like olives, but now I like them | I didn't use to liked olives, but now I like them | I don't use to like olives, but now I like them | I wasn't used to like olives, but now I like them || פעם לא אהבתי זיתים, אבל עכשיו אני אוהבת אותם =
בילדותי הייתי הולך לבית הספר ברגל (הרגל) = As a child, I would walk to school | As a child, I would walked to school | As a child, I will walk to school | As a child, I would walking to school || בילדותי הייתי הולכת לבית הספר ברגל (הרגל) =
גרתי בניו יורק שלוש שנים, אז אני רגיל לרעש = I lived in New York for three years, so I'm used to noise | I lived in New York for three years, so I used to noise | I lived in New York for three years, so I'm use to noise | I lived in New York for three years, so I'm used noise || גרתי בניו יורק שלוש שנים, אז אני רגילה לרעש =
בהתחלה זה היה קשה, אבל התרגלתי לזה = At first it was hard, but I got used to it | At first it was hard, but I get used to it | At first it was hard, but I used to it | At first it was hard, but I got use to it
היא לא רגילה ללבוש מדים = She isn't used to wearing a uniform | She isn't used to wear a uniform | She didn't use to wearing a uniform | She isn't use to wearing a uniform
האם כבר התרגלת לעבודה החדשה? (את) = Have you gotten used to the new job yet? | Have you gotten use to the new job yet? | Have you getting used to the new job yet? | Are you gotten used to the new job yet?
פעם הוא לא היה מדבר איתנו בכלל, אבל עכשיו הוא חבר טוב = He didn't use to talk to us at all, but now he's a good friend | He didn't use to talked to us at all, but now he's a good friend | He doesn't use to talk to us at all, but now he's a good friend | He wasn't used to talk to us at all, but now he's a good friend
--- B
פעם הוא גר בחיפה, אבל לפני שנתיים הוא עבר לתל אביב = He used to live in Haifa, but two years ago he moved to Tel Aviv | He used to live in Haifa, but two years ago he has moved to Tel Aviv | He used to living in Haifa, but two years ago he moved to Tel Aviv | He was used to live in Haifa, but two years ago he moved to Tel Aviv
אני גר פה כבר עשר שנים, אז כבר התרגלתי למזג האוויר = I've lived here for ten years, so I've already gotten used to the weather | I live here for ten years, so I've already gotten used to the weather | I've lived here since ten years, so I've already gotten used to the weather | I've lived here for ten years, so I've already gotten use to the weather || אני גרה פה כבר עשר שנים, אז כבר התרגלתי למזג האוויר =
עד שעזבתי את הכפר, כבר התרגלתי לשקט = By the time I left the village, I had gotten used to the quiet | By the time I left the village, I have gotten used to the quiet | By the time I left the village, I had gotten use to the quiet | By the time I left the village, I had get used to the quiet
אם היית גר כאן, היית מתרגל לחום = If you lived here, you would get used to the heat | If you would live here, you would get used to the heat | If you lived here, you would get use to the heat | If you lived here, you will get used to the heat
אם תעבור לאילת, תתרגל לחום (אתה) = If you move to Eilat, you'll get used to the heat | If you will move to Eilat, you'll get used to the heat | If you move to Eilat, you'll get use to the heat | If you moved to Eilat, you'll get used to the heat
פעם מכתבים נכתבו ביד = Letters used to be written by hand | Letters used to written by hand | Letters used to be wrote by hand | Letters were used to be written by hand
הכביש הזה היה נסגר בכל חורף (הרגל) = This road would be closed every winter | This road would closed every winter | This road would be close every winter | This road will be closed every winter
פעם השיר הזה הושמע ברדיו כל יום = This song used to be played on the radio every day | This song used to be play on the radio every day | This song was used to be played on the radio every day | This song used to been played on the radio every day
פעם לימדו את הספר הזה בכל בית ספר = This book used to be taught in every school | This book used to be teached in every school | This book used to taught in every school | This book use to be taught in every school
פעם שילמו לו פחות = He used to be paid less | He used to be payed less | He used to paid less | He was used to be paid less
התלמידים לא היו רגילים שבודקים אותם כל כך הרבה = The students weren't used to being tested so much | The students weren't used to be tested so much | The students didn't use to being tested so much | The students weren't use to being tested so much
אני לא רגיל שמדברים אליי ככה = I'm not used to being spoken to like that | I'm not used to be spoken to like that | I'm not used to speaking to like that | I didn't use to being spoken to like that || אני לא רגילה שמדברים אליי ככה =
מאז שעברנו לעיר, התרגלנו לתנועה = Since we moved to the city, we've gotten used to the traffic | Since we moved to the city, we've gotten use to the traffic | Since we moved to the city, we've getting used to the traffic | Since we moved to the city, we're gotten used to the traffic
הוא רץ מהר יותר ממה שהוא נהג לרוץ = He runs faster than he used to | He runs faster then he used to | He runs more fast than he used to | He runs faster than he use to
היא לא מטיילת כמו שהיא נהגה פעם = She doesn't travel as much as she used to | She doesn't travel as much as she use to | She doesn't travel so much like she used to | She doesn't travel as much than she used to
לפני שהיא הכירה אותו, היא נהגה לצאת כל ערב = Before she met him, she used to go out every night | Before she meets him, she used to go out every night | Before she met him, she was used to go out every night | Before she met him, she use to go out every night
הפסקתי לעשן לפני שנה, אבל עדיין לא התרגלתי לזה = I stopped smoking a year ago, but I still haven't gotten used to it | I stopped to smoke a year ago, but I still haven't gotten used to it | I stopped smoking a year ago, but I still haven't gotten use to it | I stopped smoke a year ago, but I still haven't gotten used to it
כשהייתי קטן, אמא שלי הייתה קוראת לי כל לילה (הרגל) = When I was little, my mom would read to me every night | When I was little, my mom would reads to me every night | When I was little, my mom will read to me every night | When I was little, my mom would reading to me every night || כשהייתי קטנה, אמא שלי הייתה קוראת לי כל לילה (הרגל) =
אם הייתי יודע שאתה רגיל לאוכל חריף, הייתי מכין קארי = If I had known you were used to spicy food, I would have made curry | If I would have known you were used to spicy food, I would have made curry | If I had known you were used to spicy food, I would made curry | If I had known you used to spicy food, I would have made curry || אם הייתי יודעת שאתה רגיל לאוכל חריף, הייתי מכינה קארי =
עוד לא התרגלתי לטלפון החדש שלי = I haven't gotten used to my new phone yet | I haven't gotten use to my new phone yet | I haven't get used to my new phone yet | I'm not gotten used to my new phone yet
הוא אף פעם לא התרגל לקור = He never got used to the cold | He never get used to the cold | He never got use to the cold | He never got used the cold
פעם הייתה כאן חנות ספרים, אבל היא נסגרה = There used to be a bookstore here, but it closed down | It used to be a bookstore here, but it closed down | There used to was a bookstore here, but it closed down | There use to be a bookstore here, but it closed down
הם נהגו לנסוע לאירופה כל שנה, עד שהם קנו בית = They used to travel to Europe every year until they bought a house | They used to traveled to Europe every year until they bought a house | They used to travel to Europe every year until they buy a house | They were used to travel to Europe every year until they bought a house
אני אף פעם לא אתרגל לזה = I'll never get used to it | I'll never get use to it | I'll never getting used to it | I'll never got used to it
בצבא התרגלתי לישון בכל מקום = In the army, I got used to sleeping anywhere | In the army, I got used to sleep anywhere | In the army, I used to sleeping anywhere | In the army, I got use to sleeping anywhere
פעם היה לך שיער ארוך, לא? (את) = You used to have long hair, didn't you? | You used to have long hair, wasn't it? | You used to have long hair, don't you? | You used to had long hair, didn't you?
פעם לא אכלת בשר, נכון? (אתה) = You didn't use to eat meat, did you? | You didn't use to eat meat, didn't you? | You didn't use to eat meat, were you? | You didn't use to eat meat, do you?
ביום שישי הייתי מבקר את סבא, ואחר כך היינו אוכלים יחד (הרגל) = On Fridays I would visit Grandpa, and then we would eat together | On Fridays I would visit Grandpa, and then we would ate together | On Fridays I would visited Grandpa, and then we would eat together | On Fridays I will visit Grandpa, and then we will eat together || ביום שישי הייתי מבקרת את סבא, ואחר כך היינו אוכלים יחד (הרגל) =
כמה זמן לקח לך להתרגל לזה? (אתה) = How long did it take you to get used to it? | How long did it take you to get use to it? | How long it took you to get used to it? | How long did it take you to got used to it?
זה הבית שבו נהגתי לגור = This is the house where I used to live | This is the house where I use to live | This is the house which I used to live | This is the house where I used to lived
היא הייתה עייפה כי היא לא הייתה רגילה לעבוד כל כך קשה = She was tired because she wasn't used to working so hard | She was tired because she wasn't used to work so hard | She was tired because she didn't use to working so hard | She was tired because she wasn't use to working so hard
אם לא היית רגיל לזה, היית מתלונן (אתה) = If you weren't used to it, you would complain | If you wouldn't be used to it, you would complain | If you weren't used to it, you will complain | If you weren't use to it, you would complain
כשהיינו בתיכון, היינו נפגשים כל יום אחרי הלימודים (הרגל) = When we were in high school, we would meet every day after school | When we were in high school, we would met every day after school | When we were in high school, we will meet every day after school | When we were in high school, we would meeting every day after school
אמרו לנו שנתרגל לזה מהר = We were told that we would get used to it quickly | We told that we would get used to it quickly | We were told that we would get use to it quickly | We were said that we would get used to it quickly
פעם הוא היה השחקן הכי טוב בקבוצה = He used to be the best player on the team | He used to be the goodest player on the team | He used to be the most good player on the team | He was used to be the best player on the team
הם התרגלו לחיים בעיר אחרי שהם עברו מהקיבוץ = They got used to city life after they moved from the kibbutz | They got used to city life after they move from the kibbutz | They got use to city life after they moved from the kibbutz | They used to city life after they moved from the kibbutz
לפני שהתחלתי לעבוד כאן, מעולם לא הייתי צריך לקום כל כך מוקדם = Before I started working here, I had never had to get up so early | Before I started working here, I have never had to get up so early | Before I started working here, I had never have to get up so early | Before I started working here, I had never had to got up so early || לפני שהתחלתי לעבוד כאן, מעולם לא הייתי צריכה לקום כל כך מוקדם =
--- C
// --- used to: כל הגופים ---
פעם ניגנתי בגיטרה = I used to play the guitar | I used to played the guitar | I use to play the guitar | I used to playing the guitar
פעם ניגנת בפסנתר (אתה) = You used to play the piano | You used to played the piano | You use to play the piano | You were used to play the piano
פעם הוא אסף בולים = He used to collect stamps | He use to collect stamps | He used to collected stamps | He uses to collect stamps
פעם היא עבדה בבנק = She used to work at a bank | She used to worked at a bank | She was used to work at a bank | She use to work at a bank
פעם גרנו בירושלים = We used to live in Jerusalem | We used to lived in Jerusalem | We use to live in Jerusalem | We were used to live in Jerusalem
פעם גרתם ליד הים (אתם) = You used to live near the sea | You used to lived near the sea | You use to live near the sea | You were used to live near the sea
פעם הם הלכו לאותו בית ספר = They used to go to the same school | They used to went to the same school | They use to go to the same school | They used to going to the same school
פעם החתול ישן על המיטה שלי = The cat used to sleep on my bed | The cat used to slept on my bed | The cat use to sleep on my bed | The cat was used to sleep on my bed
פעם הייתי ביישן = I used to be shy | I used to was shy | I was used to be shy | I use to be shy || פעם הייתי ביישנית =
פעם הייתם חברים טובים (אתם) = You used to be good friends | You used to were good friends | You use to be good friends | You were used to be good friends
פעם היה להם כלב = They used to have a dog | They used to had a dog | They use to have a dog | They used to having a dog
// --- didn't use to: כל הגופים ---
פעם לא אהבתי לקרוא = I didn't use to like reading | I didn't use to liked reading | I don't use to like reading | I wasn't used to like reading
פעם לא עשית ספורט (את) = You didn't use to exercise | You didn't use to exercised | You don't use to exercise | You weren't used to exercise
פעם הוא לא דיבר כל כך הרבה = He didn't use to talk so much | He didn't use to talked so much | He doesn't use to talk so much | He wasn't used to talk so much
פעם היא לא אכלה דגים = She didn't use to eat fish | She didn't use to ate fish | She doesn't use to eat fish | She wasn't used to eat fish
פעם לא היה לנו רכב = We didn't use to have a car | We didn't use to had a car | We don't use to have a car | We weren't used to have a car
פעם לא הייתם כל כך עסוקים (אתם) = You didn't use to be so busy | You didn't use to were so busy | You don't use to be so busy | You weren't used to be so busy
פעם הם לא גרו כאן = They didn't use to live here | They didn't use to lived here | They don't use to live here | They weren't used to live here
פעם לא היו כאן מכוניות = There didn't use to be cars here | It didn't use to be cars here | There didn't use to was cars here | There weren't used to be cars here
// --- Did ... use to ...? ותשובות קצרות ---
האם נהגת לשחק טניס? (את) = Did you use to play tennis? | Did you use to played tennis? | Do you used to play tennis? | Were you used to play tennis?
כן, נהגתי (תשובה קצרה ל-Did you use to) = Yes, I did | Yes, I was | Yes, I do | Yes, I use
לא, לא נהגתי (תשובה קצרה ל-Did you use to) = No, I didn't | No, I wasn't | No, I don't | No, I didn't use
האם הוא נהג לעבוד כאן? = Did he use to work here? | Did he use to worked here? | Does he used to work here? | Was he used to work here?
כן, הוא נהג (תשובה קצרה ל-Did he use to) = Yes, he did | Yes, he was | Yes, he does | Yes, he use
האם היא נהגה ללמד באוניברסיטה? = Did she use to teach at the university? | Did she use to taught at the university? | Does she used to teach at the university? | Was she used to teach at the university?
האם נהגתם לבוא לכאן? (אתם) = Did you use to come here? | Did you use to came here? | Do you used to come here? | Were you used to come here?
האם הם נהגו לשחק יחד? = Did they use to play together? | Did they use to played together? | Do they used to play together? | Were they used to play together?
לא, הם לא נהגו (תשובה קצרה ל-Did they use to) = No, they didn't | No, they weren't | No, they don't | No, they didn't use
מה נהגת לעשות בקיץ? (אתה) = What did you use to do in the summer? | What did you use to did in the summer? | What you used to do in the summer? | What were you used to do in the summer?
מי נהג לגור בבית הזה? = Who used to live in this house? | Who used to lived in this house? | Who use to live in this house? | Who was used to live in this house?
איפה הם נהגו לבלות? = Where did they use to hang out? | Where they used to hang out? | Where did they use to hung out? | Where were they used to hang out?
היא נהגה לטייל הרבה, נכון? = She used to travel a lot, didn't she? | She used to travel a lot, wasn't she? | She used to travel a lot, doesn't she? | She used to travel a lot, hadn't she?
// --- would (הרגל): כל הגופים ---
בכל בוקר הייתי שותה תה (הרגל) = Every morning I would drink tea | Every morning I would drank tea | Every morning I will drink tea | Every morning I would drinking tea
בכל ערב היית מתקשר אליה (אתה, הרגל) = Every evening you would call her | Every evening you would called her | Every evening you will call her | Every evening you would to call her
בכל שבת הוא היה רוכב על אופניים (הרגל) = Every Saturday he would ride his bike | Every Saturday he would rode his bike | Every Saturday he will ride his bike | Every Saturday he would riding his bike
בחגים היא הייתה אופה עוגות (הרגל) = On holidays she would bake cakes | On holidays she would baked cakes | On holidays she will bake cakes | On holidays she would baking cakes
בקיץ היינו ישנים באוהל (הרגל) = In the summer we would sleep in a tent | In the summer we would slept in a tent | In the summer we will sleep in a tent | In the summer we would sleeping in a tent
אחרי הלימודים הייתם משחקים כדורסל (אתם, הרגל) = After school you would play basketball | After school you would played basketball | After school you will play basketball | After school you would to play basketball
בכל חופש הם היו מבקרים את סבתא (הרגל) = Every vacation they would visit Grandma | Every vacation they would visited Grandma | Every vacation they will visit Grandma | Every vacation they would visiting Grandma
// --- מצב בעבר: רק used to, לא would ---
פעם היה לי אופנוע = I used to have a motorcycle | I would have a motorcycle | I used to had a motorcycle | I use to have a motorcycle
פעם הוא היה מורה = He used to be a teacher | He would be a teacher | He used to was a teacher | He was used to be a teacher
פעם גרנו ליד הפארק = We used to live near the park | We would live near the park | We used to lived near the park | We were used to live near the park
פעם היא ידעה צרפתית = She used to know French | She would know French | She used to knew French | She use to know French
// --- be used to: כל הגופים ---
אני רגיל לקור = I'm used to the cold | I used to the cold | I'm use to the cold | I'm used the cold || אני רגילה לקור =
אתה רגיל לעבוד קשה = You're used to working hard | You're used to work hard | You used to working hard | You're use to working hard
את רגילה לנהוג בלילה = You're used to driving at night | You're used to drive at night | You used to driving at night | You're use to driving at night
הוא רגיל לאוכל של אמא שלו = He's used to his mom's food | He used to his mom's food | He's used his mom's food | He's use to his mom's food
היא רגילה לקום בחמש = She's used to getting up at five | She's used to get up at five | She used to getting up at five | She's use to getting up at five
אנחנו רגילים לחכות = We're used to waiting | We're used to wait | We used to waiting | We're use to waiting || אנחנו רגילות לחכות =
אתם רגילים לחום = You're used to the heat | You used to the heat | You're use to the heat | You're used the heat
הן רגילות לעבוד ביחד = They're used to working together | They're used to work together | They used to working together | They're use to working together
// --- be used to: שלילה, שאלה, תשובה קצרה ---
אני לא רגיל לזה = I'm not used to it | I don't used to it | I'm not use to it | I'm not used it || אני לא רגילה לזה =
היא לא רגילה לשלג = She isn't used to snow | She doesn't used to snow | She isn't use to snow | She isn't used snow
הם לא רגילים לדבר אנגלית = They aren't used to speaking English | They aren't used to speak English | They didn't use to speaking English | They aren't use to speaking English
האם אתה רגיל לזה? = Are you used to it? | Do you used to it? | Are you use to it? | Are you used it?
כן, אני רגיל (תשובה קצרה ל-Are you used to) = Yes, I am | Yes, I do | Yes, I did | Yes, I used || כן, אני רגילה (תשובה קצרה ל-Are you used to) =
לא, היא לא רגילה (תשובה קצרה ל-Is she used to) = No, she isn't | No, she doesn't | No, she didn't | No, she wasn't
האם הם רגילים לעבוד בלילה? = Are they used to working at night? | Do they used to working at night? | Are they used to work at night? | Are they use to working at night?
// --- be used to בעבר ובעתיד ---
לא הייתי רגיל לאוכל חריף = I wasn't used to spicy food | I didn't use to spicy food | I wasn't use to spicy food | I wasn't used spicy food || לא הייתי רגילה לאוכל חריף =
הוא היה רגיל לנסוע באוטובוס = He was used to taking the bus | He was used to take the bus | He used to taking the bus | He was use to taking the bus
האם היית רגיל לזה? (אתה) = Were you used to it? | Did you used to it? | Were you use to it? | Did you use to it?
כן, הייתי רגיל (תשובה קצרה ל-Were you used to) = Yes, I was | Yes, I did | Yes, I am | Yes, I used || כן, הייתי רגילה (תשובה קצרה ל-Were you used to) =
בקרוב תהיה רגיל לזה (אתה) = Soon you'll be used to it | Soon you'll used to it | Soon you'll be use to it | Soon you're be used to it
// --- get used to: כל הגופים והזמנים ---
אני מתרגל לעבודה החדשה = I'm getting used to the new job | I'm getting use to the new job | I'm get used to the new job | I'm getting used the new job || אני מתרגלת לעבודה החדשה =
את מתרגלת לגור לבד = You're getting used to living alone | You're getting used to live alone | You're getting use to living alone | You're get used to living alone
הוא התרגל לשעות הארוכות = He got used to the long hours | He get used to the long hours | He got use to the long hours | He used to the long hours
היא תתרגל לעיר = She'll get used to the city | She'll get use to the city | She'll getting used to the city | She'll got used to the city
התרגלנו לדבר עברית = We got used to speaking Hebrew | We got used to speak Hebrew | We got use to speaking Hebrew | We used to speaking Hebrew
אתם תתרגלו לנסוע ברכבת = You'll get used to taking the train | You'll get used to take the train | You'll get use to taking the train | You'll got used to taking the train
הם מתרגלים לאקלים = They're getting used to the climate | They're getting use to the climate | They're get used to the climate | They getting used to the climate
// --- get used to: שלילה, שאלה, תשובה קצרה ---
אף פעם לא התרגלתי לזה = I never got used to it | I never get used to it | I never got use to it | I never got used it
היא לא מצליחה להתרגל לרעש = She can't get used to the noise | She can't get use to the noise | She can't getting used to the noise | She can't got used to the noise
האם כבר התרגלתם למזג האוויר? (אתם) = Have you gotten used to the weather yet? | Have you gotten use to the weather yet? | Have you get used to the weather yet? | Are you gotten used to the weather yet?
האם הוא יתרגל לזה? = Will he get used to it? | Will he get use to it? | Will he gets used to it? | Is he get used to it?
כן, הוא יתרגל (תשובה קצרה ל-Will he get used to) = Yes, he will | Yes, he does | Yes, he is | Yes, he gets
// --- הכול ביחד ---
פעם שנאתי לרוץ, אבל עכשיו אני רגיל לזה = I used to hate running, but now I'm used to it | I used to hate running, but now I used to it | I'm used to hate running, but now I'm used to it | I use to hate running, but now I'm used to it || פעם שנאתי לרוץ, אבל עכשיו אני רגילה לזה =
פעם הוא היה מאחר כל יום, אבל עכשיו הוא רגיל לקום מוקדם = He used to be late every day, but now he's used to getting up early | He used to be late every day, but now he's used to get up early | He used to be late every day, but now he used to getting up early | He was used to be late every day, but now he's used to getting up early
=== en-future-more | עוד עתיד: will be doing, will have done | More future: will be doing, will have done
--- A
// --- will be + ing: צורות ---
אני אעבוד (באמצע פעולה) = I will be working | I will be work | I will working | I will be worked # work
הוא יישן (באמצע פעולה) = he will be sleeping | he will be sleep | he will sleeping | he will be slept # sleep
נאכל (באמצע פעולה) = we will be eating | we will be eat | we will eating | we will be ate # eat
הם ייסעו (באמצע פעולה) = they will be traveling | they will be travel | they will traveling | they will be traveled # travel
היא תלמד (באמצע פעולה, בקיצור) = she'll be studying | she'll be study | she'll studying | she's be studying # study
לא אחכה (באמצע פעולה, בקיצור) = I won't be waiting | I won't be wait | I willn't be waiting | I won't waiting # wait
// --- will have + צורה שלישית: צורות ---
אסיים (עם will have) = I will have finished | I will have finish | I will has finished | I will had finished # finish
הוא יעזוב (עם will have) = he will have left | he will have leaved | he will has left | he will have leave # leave
הם יבנו (עם will have) = they will have built | they will have builded | they will have build | they will has built # build
היא תכתוב (עם will have, בקיצור) = she'll have written | she'll have wrote | she'll has written | she'll have write # write
לא נראה (עם will have, בקיצור) = we won't have seen | we won't have saw | we won't has seen | we willn't have seen # see
// --- by או until ---
עד יום שישי (לא יאוחר מ) = by Friday | until Friday | since Friday | at Friday
עד יום שישי (כל הזמן עד אז) = until Friday | by Friday | since Friday | in Friday
// --- be about to: צורות ---
אני עומד לצאת = I'm about to leave | I'm about leave | I'm about leaving | I'm going about to leave || אני עומדת לצאת =
הסרט עומד להתחיל = The movie is about to start | The movie is about start | The movie is about starting | The movie about to start
// --- will be + ing: באמצע פעולה בזמן מסוים בעתיד ---
מחר בשעה הזאת אני אטוס לניו יורק = This time tomorrow I'll be flying to New York | This time tomorrow I'll be fly to New York | This time tomorrow I'll flying to New York | This time tomorrow I'm be flying to New York
בשמונה הערב נצפה במשחק (באמצע פעולה) = At eight tonight we'll be watching the game | At eight tonight we'll be watch the game | At eight tonight we'll watching the game | At eight tonight we're be watching the game
אל תתקשר בשבע, אנחנו נאכל ארוחת ערב (באמצע פעולה) = Don't call at seven, we'll be having dinner | Don't call at seven, we'll be have dinner | Don't call at seven, we'll having dinner | Don't call at seven, we're be having dinner
כשתגיע, אני אחכה לך בתחנה (באמצע פעולה) = When you arrive, I'll be waiting for you at the station | When you will arrive, I'll be waiting for you at the station | When you arrive, I'll be wait for you at the station | When you arrive, I'll waiting for you at the station
בשבוע הבא בזמן הזה הם ישכבו על החוף בתאילנד = This time next week they'll be lying on the beach in Thailand | This time next week they'll be lie on the beach in Thailand | This time next week they'll lying on the beach in Thailand | This time next week they're be lying on the beach in Thailand
היא לא תעבוד ביום שישי, אז היא יכולה לבוא (באמצע פעולה) = She won't be working on Friday, so she can come | She won't be work on Friday, so she can come | She willn't be working on Friday, so she can come | She won't working on Friday, so she can come
מה תעשה מחר בעשר בבוקר? (באמצע פעולה) = What will you be doing at ten tomorrow morning? | What will you be do at ten tomorrow morning? | What you will be doing at ten tomorrow morning? | What will you doing at ten tomorrow morning?
האם תשתמש במכונית מחר? (שאלה מנומסת, will be) = Will you be using the car tomorrow? | Will you be use the car tomorrow? | Are you will be using the car tomorrow? | Will you using the car tomorrow?
בעוד שעה הוא עדיין יעבוד על הפרויקט (באמצע פעולה) = In an hour, he'll still be working on the project | In an hour, he'll still be work on the project | In an hour, he'll still working on the project | In an hour, he's still be working on the project
// --- will have + צורה שלישית: יסתיים לפני זמן מסוים ---
עד מחר כבר אסיים את הספר = I will have finished the book by tomorrow | I will finished the book by tomorrow | I will have finish the book by tomorrow | I will have finished the book until tomorrow
עד סוף החודש הם כבר יבנו את הגשר = By the end of the month, they will have built the bridge | Until the end of the month, they will have built the bridge | By the end of the month, they will have builded the bridge | By the end of the month, they will has built the bridge
עד 2030 הוא כבר יסיים את הלימודים שלו = By 2030, he will have finished his studies | Until 2030, he will have finished his studies | By 2030, he will have finish his studies | By 2030, he will finished his studies
בעוד שנה כבר נחסוך מספיק כסף = In a year, we will have saved enough money | In a year, we will have save enough money | In a year, we will saved enough money | In a year, we will has saved enough money
עד שתגיע, אני כבר אבשל ארוחת ערב = By the time you arrive, I'll have already cooked dinner | By the time you will arrive, I'll have already cooked dinner | By the time you arrive, I'll have already cook dinner | Until you arrive, I'll have already cooked dinner
עד שהסרט יתחיל, הם כבר יאכלו את כל הפופקורן = By the time the movie starts, they'll have eaten all the popcorn | By the time the movie will start, they'll have eaten all the popcorn | By the time the movie starts, they'll have ate all the popcorn | By the time the movie starts, they'll eaten all the popcorn
עד שנגיע, הרכבת כבר תצא = By the time we get there, the train will have left | By the time we will get there, the train will have left | By the time we get there, the train will have leaved | By the time we get there, the train will has left
עד יום שני היא עוד לא תסיים את הפרויקט = She won't have finished the project by Monday | She won't have finish the project by Monday | She willn't have finished the project by Monday | She won't has finished the project by Monday
האם תסיים עד חמש? (will have) = Will you have finished by five? | Will you have finish by five? | Will you has finished by five? | Will have you finished by five?
כמה ספרים תקרא עד סוף השנה? (will have) = How many books will you have read by the end of the year? | How many books will you have readed by the end of the year? | How many books you will have read by the end of the year? | How many books will you has read by the end of the year?
// --- by: לא יאוחר מ / until: כל הזמן עד ---
אני צריך את הדוח עד יום שני (לא יאוחר מ) = I need the report by Monday | I need the report until Monday | I need the report since Monday | I need the report at Monday || אני צריכה את הדוח עד יום שני (לא יאוחר מ) =
נחכה עד שהוא יגיע (כל הזמן עד אז) = We'll wait until he arrives | We'll wait by he arrives | We'll wait until he will arrive | We'll wait until he arrive
החנות פתוחה עד עשר בלילה (כל הזמן עד אז) = The store is open until ten at night | The store is open by ten at night | The store is open since ten at night | The store is opened until ten at night
תחזיר לי את הספר עד יום ראשון (לא יאוחר מ) = Give the book back to me by Sunday | Give the book back to me until Sunday | Give the book back to me since Sunday | Give the book back to me in Sunday
// --- be about to: עומד ל... ---
הם עמדו לאכול כשהטלפון צלצל = They were about to eat when the phone rang | They were about eat when the phone rang | They are about to eat when the phone rang | They were about to eating when the phone rang
היזהר! הכוס עומדת ליפול = Be careful! The glass is about to fall | Be careful! The glass is about falling | Be careful! The glass is about fall | Be careful! The glass will about to fall
אנחנו עומדים לעלות למטוס, נתקשר אחר כך = We're about to board the plane, we'll call later | We're about boarding the plane, we'll call later | We're about board the plane, we'll call later | We'll about to board the plane, we'll call later || אנחנו עומדות לעלות למטוס, נתקשר אחר כך =
היא בדיוק עמדה לצאת כשהגעתי = She was just about to leave when I arrived | She was just about leave when I arrived | She is just about to leave when I arrived | She was just about to left when I arrived
// --- going to / will / הווה ממושך: מה מתאים? ---
קניתי צבע. אני הולך לצבוע את החדר שלי (תוכנית) = I bought paint. I'm going to paint my room | I bought paint. I'm going to painting my room | I bought paint. I'm going paint my room | I bought paint. I go to paint my room || קניתי צבע. אני הולכת לצבוע את החדר שלי (תוכנית) =
אין חלב? אני אקנה בדרך הביתה (החלטה עכשיו) = There's no milk? I'll buy some on the way home | There's no milk? I'm going buy some on the way home | There's no milk? I buy some on the way home | There's no milk? I will buying some on the way home
קר פה. אני אסגור את החלון (החלטה עכשיו) = It's cold in here. I'll close the window | It's cold in here. I'm going close the window | It's cold in here. I close the window | It's cold in here. I will closing the window
תסתכל על העננים! הולך לרדת גשם (תחזית לפי מה שרואים) = Look at those clouds! It's going to rain | Look at those clouds! It's going rain | Look at those clouds! It goes to rain | Look at those clouds! It's going to raining
הוא נוהג מהר מדי, הוא הולך לעשות תאונה (תחזית לפי מה שרואים) = He's driving too fast, he's going to have an accident | He's driving too fast, he's going have an accident | He's driving too fast, he goes to have an accident | He's driving too fast, he's going to having an accident
אני חושב שהם ינצחו (דעה) = I think they'll win | I think they'll won | I think they will to win | I think they're win || אני חושבת שהם ינצחו (דעה) =
אני פוגש את הרופא ביום שלישי בעשר (סידור שנקבע) = I'm seeing the doctor on Tuesday at ten | I'm seeing the doctor at Tuesday at ten | I'm see the doctor on Tuesday at ten | I seeing the doctor on Tuesday at ten || אני פוגשת את הרופא ביום שלישי בעשר (סידור שנקבע) =
הם עוברים דירה בשבוע הבא, הכל כבר מסודר (סידור שנקבע) = They're moving next week, everything is already arranged | They will moving next week, everything is already arranged | They moving next week, everything is already arranged | They're move next week, everything is already arranged
מה אתם עושים בשישי בערב? (סידור שנקבע) = What are you doing on Friday night? | What do you do on Friday night? | What you are doing on Friday night? | What are you do on Friday night?
--- B
אם תתקשר אליי בשמונה, אני אנהג (באמצע פעולה) = If you call me at eight, I'll be driving | If you will call me at eight, I'll be driving | If you call me at eight, I'll be drive | If you called me at eight, I'll be driving
עד שהוא יחזור, הבית כבר ינוקה = By the time he gets back, the house will have been cleaned | By the time he gets back, the house will have cleaned | By the time he will get back, the house will have been cleaned | By the time he gets back, the house will have been clean
הגשר כבר ייבנה עד 2030 = The bridge will have been built by 2030 | The bridge will have built by 2030 | The bridge will have been builded by 2030 | The bridge will has been built by 2030
אתמול בשעה הזאת טסתי, ומחר בשעה הזאת אני אטוס שוב = Yesterday at this time I was flying, and tomorrow at this time I'll be flying again | Yesterday at this time I was flying, and tomorrow at this time I'll be fly again | Yesterday at this time I was fly, and tomorrow at this time I'll be flying again | Yesterday at this time I am flying, and tomorrow at this time I'll be flying again
הייתי בלונדון פעמיים, ועד דצמבר אהיה שם כבר שלוש פעמים = I've been to London twice, and by December I'll have been there three times | I've been to London twice, and by December I'll be there three times | I've been to London twice, and until December I'll have been there three times | I was to London twice, and by December I'll have been there three times
עד שהגענו, הסרט כבר התחיל = By the time we arrived, the movie had already started | By the time we arrived, the movie will have already started | By the time we arrived, the movie has already started | By the time we arrived, the movie had already start
עד שנגיע, הסרט כבר יתחיל = By the time we arrive, the movie will have already started | By the time we arrive, the movie had already started | By the time we will arrive, the movie will have already started | By the time we arrive, the movie will have already start
אם לא נמהר, עד שנגיע כולם כבר ילכו = If we don't hurry, everyone will have left by the time we get there | If we won't hurry, everyone will have left by the time we get there | If we don't hurry, everyone will have leave by the time we get there | If we don't hurry, everyone will left by the time we get there
הוא אמר שהוא עומד לעזוב = He said he was about to leave | He said he was about leave | He said he was about to leaving | He told he was about to leave
היא אמרה שהיא תסיים עד יום שישי = She said she would finish by Friday | She said she will finished by Friday | She said she would finish until Friday | She told she would finish by Friday
המכתבים יישלחו מחר = The letters will be sent tomorrow | The letters will be send tomorrow | The letters will sent tomorrow | The letters will been sent tomorrow
הם עמדו לצאת כשהתחיל לרדת גשם = They were about to leave when it started raining | They were about to leave when it started to raining | They are about to leave when it started raining | They were about leaving when it started raining
עוד לא סיימתי, אבל עד הערב אסיים = I haven't finished yet, but I'll have finished by this evening | I haven't finished yet, but I'll have finished until this evening | I haven't finish yet, but I'll have finished by this evening | I haven't finished yet, but I'll had finished by this evening
האם תשתמשי במחשב הערב? אם לא, אני רוצה לשאול אותו = Will you be using the computer tonight? If not, I want to borrow it | Will you be use the computer tonight? If not, I want to borrow it | Are you will be using the computer tonight? If not, I want to borrow it | Will you be using the computer tonight? If not, I want borrow it
המכונית שלו נגנבה, אז מחר הוא ייסע באוטובוס (באמצע פעולה) = His car was stolen, so he'll be taking the bus tomorrow | His car was stealed, so he'll be taking the bus tomorrow | His car stole, so he'll be taking the bus tomorrow | His car was stolen, so he'll be take the bus tomorrow
בחודש הבא נגור כאן כבר עשר שנים = Next month, we will have lived here for ten years | Next month, we will have lived here since ten years | Next month, we will have live here for ten years | Next month, we will has lived here for ten years
הספר שלה כבר יתורגם לעשר שפות עד סוף השנה = Her book will have been translated into ten languages by the end of the year | Her book will have translated into ten languages by the end of the year | Her book will have been translate into ten languages by the end of the year | Her book will has been translated into ten languages by the end of the year
אם תגיע אחרי תשע, אני כבר אלך לישון = If you come after nine, I'll have already gone to bed | If you will come after nine, I'll have already gone to bed | If you come after nine, I'll have already went to bed | If you came after nine, I'll have already gone to bed
עד ספטמבר היא תהיה בצבא כבר שנה = By September, she will have been in the army for a year | By September, she will have been in the army since a year | By September, she will have be in the army for a year | By September, she will has been in the army for a year
בזמן שאתה תישן, אנחנו ננהג = While you're sleeping, we'll be driving | While you'll be sleeping, we'll be driving | While you're sleeping, we'll be drive | While you sleeping, we'll be driving
הם אמרו שהם יגיעו עד שמונה = They said they would arrive by eight | They said they would arrive until eight | They said they would arrived by eight | They told they would arrive by eight
האם תסיים לקרוא את הספר עד שהסרט ייצא? = Will you have finished reading the book by the time the movie comes out? | Will you have finished reading the book by the time the movie will come out? | Will you have finished to read the book by the time the movie comes out? | Will you have finish reading the book by the time the movie comes out?
הוא עמד לוותר, אבל אז הוא ניצח = He was about to give up, but then he won | He was about to giving up, but then he won | He was about give up, but then he won | He was about to give up, but then he winned
אמרתי לך שהולך לרדת גשם! = I told you it was going to rain! | I told you it is going to raining! | I said you it was going to rain! | I told you it was going rain!
אם לא תחסוך, עד סוף החודש תבזבז את כל הכסף שלך = If you don't save, you'll have spent all your money by the end of the month | If you won't save, you'll have spent all your money by the end of the month | If you don't save, you'll have spend all your money by the end of the month | If you don't save, you'll have spent all your money until the end of the month
בפעם הבאה שתראה אותה, היא כבר תהיה נשואה = The next time you see her, she'll have gotten married | The next time you'll see her, she'll have gotten married | The next time you see her, she'll have get married | The next time you see her, she'll has gotten married
האם הם עדיין יגורו כאן בשנה הבאה? (באמצע פעולה) = Will they still be living here next year? | Will they still be live here next year? | Are they will still be living here next year? | Will they still living here next year?
אילו ידעתי שאתה מגיע, הייתי מבשל ארוחת ערב = If I had known you were coming, I would have cooked dinner | If I knew you were coming, I would have cooked dinner | If I had known you were coming, I would cooked dinner | If I would have known you were coming, I would have cooked dinner || אילו ידעתי שאתה מגיע, הייתי מבשלת ארוחת ערב =
אני בטוח שתעבור את המבחן (דעה) = I'm sure you'll pass the test | I'm sure you pass the test | I'm sure you'll passing the test | I'm sure you will to pass the test || אני בטוחה שתעבור את המבחן (דעה) =
מחר בשעה הזאת המבחן כבר ייגמר = By this time tomorrow, the exam will have ended | Until this time tomorrow, the exam will have ended | By this time tomorrow, the exam will have end | By this time tomorrow, the exam will ended
המנהל לא יהיה זמין מחר כי הוא יטוס לברלין = The manager won't be available tomorrow because he'll be flying to Berlin | The manager won't be available tomorrow because he'll be fly to Berlin | The manager won't be available tomorrow because he will flying to Berlin | The manager won't available tomorrow because he'll be flying to Berlin
השיר שלהם יושמע ברדיו בפעם הראשונה הערב = Their song will be played on the radio for the first time tonight | Their song will be play on the radio for the first time tonight | Their song will played on the radio for the first time tonight | Their song will being played on the radio for the first time tonight
כמעט נרדמתי כשהטלפון צלצל (עמדתי ל...) = I was about to fall asleep when the phone rang | I was about falling asleep when the phone rang | I was about to fell asleep when the phone rang | I am about to fall asleep when the phone rang
עד שהוא סיים את הצבא, הוא כבר חסך מספיק לטיול = By the time he finished his army service, he had already saved enough for the trip | By the time he finished his army service, he will have already saved enough for the trip | By the time he finished his army service, he has already saved enough for the trip | By the time he finished his army service, he had already save enough for the trip
עד שהוא יסיים את הצבא, הוא כבר יחסוך מספיק לטיול = By the time he finishes his army service, he will have already saved enough for the trip | By the time he will finish his army service, he will have already saved enough for the trip | By the time he finishes his army service, he had already saved enough for the trip | By the time he finishes his army service, he will have already save enough for the trip
אם הייתה לי מכונית, הייתי נוסע איתך מחר = If I had a car, I would drive with you tomorrow | If I would have a car, I would drive with you tomorrow | If I had a car, I will drive with you tomorrow | If I have a car, I would drive with you tomorrow || אם הייתה לי מכונית, הייתי נוסעת איתך מחר =
עד שהוא יגיע, ההחלטה כבר תתקבל = By the time he arrives, the decision will have been made | By the time he arrives, the decision will have made | By the time he arrives, the decision will have been make | By the time he will arrive, the decision will have been made
הם עומדים לפתוח מסעדה חדשה, ראיתי את השלט = They're about to open a new restaurant, I saw the sign | They're about opening a new restaurant, I saw the sign | They're about to open a new restaurant, I seen the sign | They about to open a new restaurant, I saw the sign
--- C
// --- כל הגופים: will be + ing ---
בשעה הזאת מחר אני אשב בכיתה = This time tomorrow I'll be sitting in class | This time tomorrow I'll be sit in class | This time tomorrow I'll sitting in class | This time tomorrow I'm be sitting in class
בשעה הזאת מחר אתה תנהג לאילת = This time tomorrow you'll be driving to Eilat | This time tomorrow you'll be drive to Eilat | This time tomorrow you'll driving to Eilat | This time tomorrow you're be driving to Eilat
בשעה הזאת מחר את תרקדי בחתונה = This time tomorrow you'll be dancing at the wedding | This time tomorrow you'll be dance at the wedding | This time tomorrow you'll dancing at the wedding | This time tomorrow you'll be danced at the wedding
בשעה הזאת מחר הוא ייבחן בנהיגה = This time tomorrow he'll be taking his driving test | This time tomorrow he'll be take his driving test | This time tomorrow he'll taking his driving test | This time tomorrow he's be taking his driving test
בשעה הזאת מחר היא תשחה בים = This time tomorrow she'll be swimming in the sea | This time tomorrow she'll be swiming in the sea | This time tomorrow she'll be swim in the sea | This time tomorrow she'll swimming in the sea
בשעה הזאת מחר נטפס על ההר = This time tomorrow we'll be climbing the mountain | This time tomorrow we'll be climb the mountain | This time tomorrow we'll climbing the mountain | This time tomorrow we'll be climbed the mountain
בשעה הזאת מחר אתם תשחקו כדורגל = This time tomorrow you'll be playing soccer | This time tomorrow you'll be play soccer | This time tomorrow you'll playing soccer | This time tomorrow you're be playing soccer
בשעה הזאת מחר הן יחגגו = This time tomorrow they'll be celebrating | This time tomorrow they'll be celebrate | This time tomorrow they'll celebrating | This time tomorrow they'll be celebrated
בשעה הזאת מחר כנראה ירד שלג = This time tomorrow it'll probably be snowing | This time tomorrow it'll probably be snow | This time tomorrow it'll probably snowing | This time tomorrow it's probably be snowing
// --- שלילה: won't be + ing ---
אני לא אעבוד מחר (באמצע פעולה) = I won't be working tomorrow | I won't be work tomorrow | I willn't be working tomorrow | I won't working tomorrow
אתה לא תעבוד לבד (באמצע פעולה) = You won't be working alone | You won't be work alone | You don't will be working alone | You won't working alone
הוא לא ינהג הלילה (באמצע פעולה) = He won't be driving tonight | He won't be drive tonight | He willn't be driving tonight | He won't driving tonight
היא לא תבוא למסיבה (באמצע פעולה) = She won't be coming to the party | She won't be come to the party | She won't coming to the party | She doesn't will be coming to the party
לא נשתמש במכונית בסוף השבוע (באמצע פעולה) = We won't be using the car this weekend | We won't be use the car this weekend | We won't using the car this weekend | We willn't be using the car this weekend
אתן לא תחכו הרבה זמן (באמצע פעולה) = You won't be waiting long | You won't be wait long | You won't waiting long | You willn't be waiting long
הם לא יגורו כאן בשנה הבאה (באמצע פעולה) = They won't be living here next year | They won't be live here next year | They won't living here next year | They don't will be living here next year
// --- שאלות: Will ... be + ing? ---
האם תישאר בבית הערב? (באמצע פעולה) = Will you be staying home tonight? | Will you be stay home tonight? | Are you will be staying home tonight? | Will you staying home tonight?
האם הוא יבוא איתנו? (באמצע פעולה) = Will he be coming with us? | Will be he coming with us? | Will he be come with us? | Does he will be coming with us?
האם היא תעבוד ביום שבת? (באמצע פעולה) = Will she be working on Saturday? | Will be she working on Saturday? | Will she be work on Saturday? | Is she will be working on Saturday?
איפה תשהו בפריז? (אתם, באמצע פעולה) = Where will you be staying in Paris? | Where you will be staying in Paris? | Where will you be stay in Paris? | Where will you staying in Paris?
מתי הם יגיעו? (באמצע פעולה) = When will they be arriving? | When they will be arriving? | When will they be arrive? | When will be they arriving?
האם נאכל ארוחת ערב ביחד? (באמצע פעולה) = Will we be having dinner together? | Will we be have dinner together? | Are we will be having dinner together? | Will we having dinner together?
כמה זמן תישאר אצלנו? (אתה, באמצע פעולה) = How long will you be staying with us? | How long you will be staying with us? | How long will you be stay with us? | How long will you staying with us?
// --- כל הגופים: will have + צורה שלישית ---
עד הצהריים כבר אסדר את החדר שלי = By noon, I'll have cleaned my room | By noon, I'll have clean my room | Until noon, I'll have cleaned my room | By noon, I'll cleaned my room
עד שתחזור, אתה כבר תשכח הכל = By the time you come back, you'll have forgotten everything | By the time you'll come back, you'll have forgotten everything | By the time you come back, you'll have forgetted everything | By the time you come back, you'll have forget everything
עד יום שני את כבר תקבלי את התוצאות = By Monday, you'll have received the results | By Monday, you'll have receive the results | Until Monday, you'll have received the results | By Monday, you'll has received the results
עד סוף השבוע הוא כבר יקרא את כל הספר = By the end of the week, he'll have read the whole book | By the end of the week, he'll have readed the whole book | By the end of the week, he'll has read the whole book | Until the end of the week, he'll have read the whole book
עד שנתחתן, היא כבר תסיים את התואר שלה = By the time we get married, she'll have finished her degree | By the time we will get married, she'll have finished her degree | By the time we get married, she'll have finish her degree | By the time we get married, she'll finished her degree
עד הקיץ כבר נחסוך מספיק לטיול = By the summer, we'll have saved enough for the trip | By the summer, we'll have save enough for the trip | Until the summer, we'll have saved enough for the trip | By the summer, we'll saved enough for the trip
עד שתגיעו, אתם כבר תפספסו את ההתחלה = By the time you get there, you'll have missed the beginning | By the time you'll get there, you'll have missed the beginning | By the time you get there, you'll have miss the beginning | By the time you get there, you'll has missed the beginning
עד 2040 הם כבר יצאו לפנסיה = By 2040, they'll have retired | By 2040, they'll have retire | Until 2040, they'll have retired | By 2040, they'll retired
עד מחר השלג כבר יימס = By tomorrow, the snow will have melted | By tomorrow, the snow will have melt | Until tomorrow, the snow will have melted | By tomorrow, the snow will melted
// --- שלילה: won't have + צורה שלישית ---
עד שמונה עוד לא אסיים = I won't have finished by eight | I won't have finish by eight | I willn't have finished by eight | I won't has finished by eight
עד שתתעורר, הוא עוד לא יחזור = He won't have come back by the time you wake up | He won't have came back by the time you wake up | He won't have come back by the time you will wake up | He won't has come back by the time you wake up
היא עוד לא תסיים לבשל עד שהאורחים יגיעו = She won't have finished cooking by the time the guests arrive | She won't have finished to cook by the time the guests arrive | She won't have finished cooking by the time the guests will arrive | She won't have finish cooking by the time the guests arrive
עד יום שישי עוד לא נקבל תשובה = We won't have received an answer by Friday | We won't have receive an answer by Friday | We willn't have received an answer by Friday | We won't has received an answer by Friday
הם עוד לא יסיימו לבנות את הבית עד החורף = They won't have finished building the house by winter | They won't have finished to build the house by winter | They won't have finish building the house by winter | They didn't have finished building the house by winter
עד שתגיעו לשם, החנות עוד לא תיפתח = The store won't have opened by the time you get there | The store won't have open by the time you get there | The store won't have opened by the time you will get there | The store won't has opened by the time you get there
// --- שאלות: Will ... have + צורה שלישית? ---
האם תסיים עד שאחזור? (will have) = Will you have finished by the time I get back? | Will you have finished by the time I will get back? | Will have you finished by the time I get back? | Will you have finish by the time I get back?
האם הם יגיעו עד שהטקס יתחיל? (will have) = Will they have arrived by the time the ceremony starts? | Will they have arrived by the time the ceremony will start? | Will they have arrive by the time the ceremony starts? | Have they will arrived by the time the ceremony starts?
כמה כסף נחסוך עד סוף השנה? (will have) = How much money will we have saved by the end of the year? | How much money we will have saved by the end of the year? | How much money will we have save by the end of the year? | How many money will we have saved by the end of the year?
האם היא תחזור עד שמונה? (will have) = Will she have come back by eight? | Will she have came back by eight? | Will she have come back until eight? | Will have she come back by eight?
כמה קילומטרים הוא ירוץ עד סוף המרוץ? (will have) = How many kilometers will he have run by the end of the race? | How many kilometers will he have ran by the end of the race? | How many kilometers will he have runned by the end of the race? | How many kilometers he will have run by the end of the race?
// --- קיצורים ---
אני אעבוד (באמצע פעולה, בקיצור) = I'll be working | I'll working | I'm be working | I'd be working # work
אתה תישן (באמצע פעולה, בקיצור) = you'll be sleeping | you're be sleeping | you'd be sleeping | you'll sleeping # sleep
הוא יסיים (עם will have, בקיצור) = he'll have finished | he'd have finished | he's have finished | he'll had finished # finish
לא אסיים (עם will have, בקיצור) = I won't have finished | I don't will have finished | I wouldn't have finished | I won't have finish # finish
לא נחכה (באמצע פעולה, בקיצור) = we won't be waiting | we wouldn't be waiting | we don't be waiting | we won't waiting # wait
היא עומדת לבכות (בקיצור) = she's about to cry | she's about crying | she'll about to cry | she's about cry # cry
הם עומדים ללכת (בקיצור) = they're about to go | they're about going | they'll about to go | they're about go # go
אנחנו הולכים לנצח (בקיצור, תחזית לפי מה שרואים) = we're going to win | we're going win | we're go to win | we'll going to win # win || אנחנו הולכות לנצח (בקיצור, תחזית לפי מה שרואים) =
זה הולך להיות קשה (בקיצור, תחזית לפי מה שרואים) = it's going to be hard | it's going be hard | it's go to be hard | it'll going to be hard # be
// --- כל הגופים: be about to ---
אני עומד לסיים = I'm about to finish | I'm about finish | I'm about finishing | I'm about to finished || אני עומדת לסיים =
אתה עומד לפספס את האוטובוס = You're about to miss the bus | You're about miss the bus | You're about missing the bus | You about to miss the bus
את עומדת להתחיל עבודה חדשה = You're about to start a new job | You're about start a new job | You're about starting a new job | You're about to started a new job
הוא עמד לעזוב כשהיא נכנסה = He was about to leave when she came in | He is about to leave when she came in | He was about leave when she came in | He was about to left when she came in
לא עמדנו לוותר = We weren't about to give up | We didn't about to give up | We weren't about give up | We weren't about to giving up
האם אתם עומדים לצאת? = Are you about to go out? | Do you about to go out? | Are you about going out? | Are you about to going out?
הן עומדות להגיע = They're about to arrive | They about to arrive | They're about arrive | They're about to arriving
העוגה עומדת להישרף! = The cake is about to burn! | The cake is about burning! | The cake about to burn! | The cake is about to burned!
// --- going to: כל הגופים, שלילה ושאלה ---
אני לא הולך לוותר (תוכנית) = I'm not going to give up | I don't going to give up | I'm not going give up | I'm not go to give up || אני לא הולכת לוותר (תוכנית) =
האם אתה הולך לקנות את הטלפון הזה? (תוכנית) = Are you going to buy that phone? | Do you going to buy that phone? | Are you going buy that phone? | Are you go to buy that phone?
היא הולכת ללמוד רפואה בשנה הבאה (תוכנית) = She's going to study medicine next year | She going to study medicine next year | She's going study medicine next year | She's going to studying medicine next year
מה הם הולכים לעשות בקיץ? (תוכנית) = What are they going to do this summer? | What they are going to do this summer? | What are they going do this summer? | What do they going to do this summer?
הוא לא הולך לאהוב את זה (תחזית לפי מה שרואים) = He isn't going to like this | He doesn't going to like this | He isn't going like this | He not going to like this
אנחנו הולכים לאחר! (תחזית לפי מה שרואים) = We're going to be late! | We going to be late! | We're going be late! | We're going to late! || אנחנו הולכות לאחר! (תחזית לפי מה שרואים) =
אתן הולכות לגור ביחד? (תוכנית) = Are you going to live together? | Do you going to live together? | Are you going live together? | Are you go to live together?
זה לא הולך לעבוד (תחזית לפי מה שרואים) = This isn't going to work | This doesn't going to work | This isn't going work | This not going to work
// --- מה מתאים: will / going to / הווה ממושך? ---
אני אקח את המעיל הכחול (החלטה עכשיו, בחנות) = I'll take the blue coat | I take the blue coat | I'm take the blue coat | I will taking the blue coat
מחר אנחנו טסים לרומא, כבר יש לנו כרטיסים (סידור שנקבע) = We're flying to Rome tomorrow, we already have tickets | We'll fly to Rome tomorrow, we already have tickets | We flying to Rome tomorrow, we already have tickets | We're fly to Rome tomorrow, we already have tickets || מחר אנחנו טסות לרומא, כבר יש לנו כרטיסים (סידור שנקבע) =
אתה צמא? אני אביא לך מים (החלטה עכשיו) = Are you thirsty? I'll get you some water | Are you thirsty? I'm go to get you some water | Are you thirsty? I get you some water | Are you thirsty? I will getting you some water
תיזהר! אתה הולך ליפול! (תחזית לפי מה שרואים) = Watch out! You're going to fall! | Watch out! You're going fall! | Watch out! You go to fall! | Watch out! You're going to falling!
אני חושב שהיא תאהב את המתנה (דעה) = I think she'll like the gift | I think she'll likes the gift | I think she will to like the gift | I think she's like the gift || אני חושבת שהיא תאהב את המתנה (דעה) =
היא נפגשת עם חברים הערב (סידור שנקבע) = She's meeting friends tonight | She will meeting friends tonight | She meeting friends tonight | She's meet friends tonight
שכחתי את הארנק! אני אחזור להביא אותו (החלטה עכשיו) = I forgot my wallet! I'll go back and get it | I forgot my wallet! I go back and get it | I forgot my wallet! I'm go back and get it | I forgot my wallet! I will going back and get it
הם מתחתנים ביוני (סידור שנקבע) = They're getting married in June | They will getting married in June | They're get married in June | They getting married in June
השמיים מתבהרים, זה הולך להיות יום יפה (תחזית לפי מה שרואים) = The sky is clearing, it's going to be a nice day | The sky is clearing, it's going be a nice day | The sky is clearing, it goes to be a nice day | The sky is clearing, it's going to being a nice day
=== en-connectors | מילות קישור: although, despite, unless | Linking words: although, despite, unless
--- A
// --- המילים עצמן ---
למרות ש... (+ משפט) = although | despite | in spite | however
למרות (+ שם עצם) = despite | although | even though | despite of
למרות העובדה ש... = despite the fact that | despite of the fact that | in spite the fact that | although the fact that
אף על פי ש... = even though | even so | despite of | in spite
אלא אם כן = unless | until | as long as | otherwise
כל עוד / בתנאי ש... = as long as | as soon as | as long | as far as
ברגע ש... = as soon as | as long as | as soon | so soon as
כדי ש... (+ משפט) = so that | for that | such that | so as
כדי (+ פועל) = in order to | in order for | in order of | so that to
לכן = therefore | however | otherwise | whereas
אחרת = otherwise | therefore | unless | however
עם זאת / אולם = however | therefore | although | despite
ואילו / בעוד ש... = whereas | whether | however | therefore
// --- ביטויים קצרים ---
למרות הגשם = despite the rain | despite of the rain | although the rain | despite it rained
למרות הרעש = in spite of the noise | in spite the noise | in spite of noisy | although the noise
למרות שהיה קר = although it was cold | despite it was cold | despite of it was cold | although the cold
למרות שהוא עייף = even though he's tired | even he's tired | even though he tired | despite he's tired
למרות היותו עייף = despite being tired | despite to be tired | despite of being tired | despite be tired
אלא אם כן ירד גשם = unless it rains | unless it will rain | unless it doesn't rain | unless it raining
אלא אם כן אתה עסוק = unless you're busy | unless you aren't busy | unless you will be busy | unless are you busy
כל עוד אתה נזהר = as long as you're careful | as long as you'll be careful | as long you're careful | as long as you careful
ברגע שהוא יגיע = as soon as he arrives | as soon as he will arrive | as soon as he arrive | as soon he arrives
כדי לחסוך כסף = in order to save money | in order to saving money | in order for save money | in order saving money
כדי שהיא תוכל לשמוע = so that she can hear | so that she can to hear | in order to she can hear | for that she can hear
כדי לא לאחר = in order not to be late | in order to don't be late | in order to not being late | in order not being late
// --- although / even though + משפט ---
למרות שירד גשם, יצאנו לטייל = Although it was raining, we went for a walk | Despite it was raining, we went for a walk | Although the rain, we went for a walk | Although it was raining, but we went for a walk
למרות שהוא עשיר, הוא לא מאושר = Even though he's rich, he isn't happy | Even though he's rich, but he isn't happy | Despite he's rich, he isn't happy | Even he's rich, he isn't happy
היא הלכה לעבודה למרות שהיא הייתה חולה = She went to work even though she was sick | She went to work despite she was sick | She went to work even though she sick | She went to work despite of she was sick
למרות שלמדתי קשה, נכשלתי במבחן = Although I studied hard, I failed the test | Although I studied hard, but I failed the test | Despite I studied hard, I failed the test | Although I studied hardly, I failed the test
// --- despite / in spite of + שם עצם או -ing ---
למרות מזג האוויר הגרוע, המשחק התקיים = Despite the bad weather, the game took place | Despite of the bad weather, the game took place | Although the bad weather, the game took place | Despite the bad weather, the game was took place
הם ניצחו למרות הפציעה של השחקן הכי טוב שלהם = They won in spite of their best player's injury | They won in spite their best player's injury | They won despite of their best player's injury | They won although their best player's injury
למרות שהיא הייתה רעבה, היא לא אכלה כלום (despite + -ing) = Despite being hungry, she didn't eat anything | Despite she was hungry, she didn't eat anything | Despite of being hungry, she didn't eat anything | Despite be hungry, she didn't eat anything
למרות העובדה שהיה מאוחר, הם המשיכו לדבר = Despite the fact that it was late, they kept talking | Despite of the fact that it was late, they kept talking | Although the fact that it was late, they kept talking | Despite the fact that it was late, they kept to talk
// --- however ---
הסרט היה ארוך. עם זאת, הוא היה מעניין = The movie was long. However, it was interesting | The movie was long. Although, it was interesting | The movie was long. Despite, it was interesting | The movie was long. Unless, it was interesting
המלון היה זול. אולם, החדרים היו נקיים מאוד = The hotel was cheap. However, the rooms were very clean | The hotel was cheap. Although, the rooms were very clean | The hotel was cheap. Therefore, the rooms were very clean | The hotel was cheap. Whereas, the rooms were very clean
// --- unless ---
לא אלך למסיבה אלא אם כן תבוא איתי (אתה) = I won't go to the party unless you come with me | I won't go to the party unless you will come with me | I won't go to the party unless you don't come with me | I won't go to the party unless you came with me
אלא אם כן נמהר, נפספס את הרכבת = Unless we hurry, we'll miss the train | Unless we don't hurry, we'll miss the train | Unless we will hurry, we'll miss the train | Unless we hurried, we'll miss the train
הוא לא יעזור לך אלא אם כן תבקש יפה = He won't help you unless you ask nicely | He won't help you unless you won't ask nicely | He won't help you unless you ask nice | He won't help you if unless you ask nicely
// --- as long as ---
אתה יכול לשאול את המכונית כל עוד תחזיר אותה עד עשר = You can borrow the car as long as you bring it back by ten | You can borrow the car as long as you will bring it back by ten | You can borrow the car as long you bring it back by ten | You can borrow the car as long as you bring it back until ten
// --- in order to / so that ---
היא קמה מוקדם כדי להספיק לאוטובוס = She got up early in order to catch the bus | She got up early in order to catching the bus | She got up early for to catch the bus | She got up early in order catch the bus
דיברתי לאט כדי שכולם יבינו = I spoke slowly so that everyone would understand | I spoke slowly so that everyone understand | I spoke slowly in order to everyone understand | I spoke slowly for that everyone would understand
הוא חוסך כסף כדי שהוא יוכל לקנות מכונית = He's saving money so that he can buy a car | He's saving money so that he can buys a car | He's saving money in order to he can buy a car | He's saving money so that he can to buy a car
אני לומד כל ערב כדי לעבור את המבחן = I study every evening in order to pass the test | I study every evening in order to passing the test | I study every evening for pass the test | I study every evening in order for passing the test || אני לומדת כל ערב כדי לעבור את המבחן =
// --- whereas ---
אני אוהב קפה, ואילו אחותי אוהבת תה = I like coffee, whereas my sister likes tea | I like coffee, whereas my sister like tea | I like coffee, despite my sister likes tea | I like coffee, unless my sister likes tea || אני אוהבת קפה, ואילו אחותי אוהבת תה =
בעוד שאחי גבוה, אני די נמוך = Whereas my brother is tall, I'm pretty short | Whereas my brother tall, I'm pretty short | Despite my brother is tall, I'm pretty short | However my brother is tall, I'm pretty short || בעוד שאחי גבוה, אני די נמוכה =
// --- therefore ---
הכביש היה סגור, לכן חזרנו הביתה = The road was closed. Therefore, we went back home | The road was closed. Although, we went back home | The road was closed. Therefore, we went back to home | The road was closed. Otherwise, we went back home
הוא לא שילם את החשבון, ולכן החשמל נותק = He didn't pay the bill, and therefore the power was cut off | He didn't pay the bill, and therefore the power is cut off | He didn't pay the bill, and otherwise the power was cut off | He didn't pay the bill, and therefore the power was cutted off
// --- as soon as ---
אתקשר אליך ברגע שאגיע = I'll call you as soon as I arrive | I'll call you as soon as I'll arrive | I'll call you as soon as I arrived | I call you as soon as I'll arrive
ברגע שהיא ראתה אותו, היא התחילה לצחוק = As soon as she saw him, she started laughing | As soon as she has seen him, she started laughing | As soon she saw him, she started laughing | As long as she saw him, she started laughing
// --- otherwise ---
תלבש מעיל, אחרת יהיה לך קר = Put on a coat, otherwise you'll be cold | Put on a coat, unless you'll be cold | Put on a coat, otherwise you'll have cold | Put on a coat, therefore you'll be cold
צריך לצאת עכשיו, אחרת נאחר = We need to leave now, otherwise we'll be late | We need to leave now, unless we'll be late | We need to leave now, otherwise we late | We need to leave now, otherwise we'll late
--- B
// --- עם present perfect / past perfect ---
למרות שהוא גר בלונדון חמש שנים, הוא מעולם לא ראה את ביג בן = Although he has lived in London for five years, he has never seen Big Ben | Although he lives in London since five years, he has never seen Big Ben | Despite he has lived in London for five years, he has never seen Big Ben | Although he has lived in London for five years, but he has never seen Big Ben
למרות שהיא כבר אכלה, היא הזמינה פיצה = Although she had already eaten, she ordered a pizza | Although she has already eaten, she ordered a pizza | Despite she had already eaten, she ordered a pizza | Although she had already ate, she ordered a pizza
למרות שהם התאמנו קשה, הם הפסידו = Although they had trained hard, they lost | Although they had trained hardly, they lost | Despite they had trained hard, they lost | Although they had trained hard, but they lost
למרות שהזמנו חדר, למלון לא היה שום רישום של זה = Even though we had booked a room, the hotel had no record of it | Even though we have booked a room, the hotel had no record of it | Even though we had booked a room, but the hotel had no record of it | Despite we had booked a room, the hotel had no record of it
למרות שהיא ביקרה בפריז שלוש פעמים, היא אף פעם לא עלתה למגדל אייפל = Although she has visited Paris three times, she has never gone up the Eiffel Tower | Although she has visited Paris three times, she has never went up the Eiffel Tower | Despite she has visited Paris three times, she has never gone up the Eiffel Tower | Although she has visited Paris three times, but she has never gone up the Eiffel Tower
כבר ראיתי את הסרט הזה. עם זאת, אני רוצה לראות אותו שוב = I've already seen this movie. However, I want to see it again | I've already saw this movie. However, I want to see it again | I've already seen this movie. Although, I want to see it again | I've already seen this movie. However, I want see it again
לאחי יש הרבה חברים, ואילו אני אף פעם לא הייתי פופולרי = My brother has a lot of friends, whereas I've never been popular | My brother has a lot of friends, whereas I've never was popular | My brother has a lot of friends, despite I've never been popular | My brother has a lot of friends, whereas I never been popular || לאחי יש הרבה חברים, ואילו אני אף פעם לא הייתי פופולרית =
היא סיימה את התואר, ואילו אני עדיין לא = She has finished her degree, whereas I still haven't | She has finished her degree, whereas I still hasn't | She has finished her degree, whereas I still don't | She has finished her degree, despite I still haven't
הוא לא ישן כל הלילה, ולכן הוא נרדם בשיעור = He hadn't slept all night, and therefore he fell asleep in class | He hasn't slept all night, and therefore he fell asleep in class | He hadn't slept all night, and therefore he felt asleep in class | He hadn't slept all night, and otherwise he fell asleep in class
ברגע שסיימתי את שיעורי הבית, יצאתי לשחק (עם had) = As soon as I had finished my homework, I went out to play | As soon as I have finished my homework, I went out to play | As soon as I had finish my homework, I went out to play | As soon I had finished my homework, I went out to play
ברגע שהיא נכנסה, הבנתי שמשהו קרה = As soon as she came in, I realized that something had happened | As soon as she came in, I realized that something has happened | As soon as she came in, I realized that something had happen | As soon as she had came in, I realized that something had happened
אחזיר לך את הספר ברגע שאסיים לקרוא אותו (עם have) = I'll give you back the book as soon as I've finished reading it | I'll give you back the book as soon as I'll have finished reading it | I'll give you back the book as soon as I've finished to read it | I'll give you back the book as soon as I've finish reading it
אל תתקשר אליי אלא אם כן קרה משהו חשוב = Don't call me unless something important has happened | Don't call me unless nothing important has happened | Don't call me unless something important will happen | Don't call me unless something important has happen
// --- עם סביל (passive) ---
הבית נבנה למרות ההתנגדות של השכנים = The house was built despite the neighbors' opposition | The house was built despite of the neighbors' opposition | The house built despite the neighbors' opposition | The house was built although the neighbors' opposition
ההופעה בוטלה למרות שכל הכרטיסים נמכרו = The concert was canceled even though all the tickets had been sold | The concert canceled even though all the tickets had been sold | The concert was canceled despite all the tickets had been sold | The concert was canceled even though all the tickets had been selled
למרות שהוא נפצע, הוא סיים את המרוץ = Although he was injured, he finished the race | Although he injured, he finished the race | Despite he was injured, he finished the race | Although he was injured, but he finished the race
למרות שהוזהרו, הם שחו בים הסוער (despite + -ing) = Despite having been warned, they swam in the stormy sea | Despite they had been warned, they swam in the stormy sea | Despite of having been warned, they swam in the stormy sea | Despite having warned, they swam in the stormy sea
למרות שהבעיה דווחה כמה פעמים, היא עדיין לא תוקנה = Although the problem has been reported several times, it still hasn't been fixed | Although the problem has reported several times, it still hasn't been fixed | Despite the problem has been reported several times, it still hasn't been fixed | Although the problem has been reported several times, it still hasn't fixed
אלא אם כן הוא ישתנה, הוא יפוטר = Unless he changes, he'll be fired | Unless he doesn't change, he'll be fired | Unless he will change, he'll be fired | Unless he changes, he'll fire
אלא אם כן הזמינו אותך, אתה לא יכול להיכנס = Unless you've been invited, you can't come in | Unless you haven't been invited, you can't come in | Unless you've invited, you can't come in | Unless you've been invite, you can't come in
אלא אם כן יגידו לך אחרת, תגיע בשמונה (אתה) = Unless you're told otherwise, come at eight | Unless you'll be told otherwise, come at eight | Unless you tell otherwise, come at eight | Unless you aren't told otherwise, come at eight
ברגע שהמכתב נשלח, הוא התחרט = As soon as the letter was sent, he regretted it | As soon as the letter sent, he regretted it | As soon as the letter was sended, he regretted it | As long as the letter was sent, he regretted it
הוא התאמן כל יום כדי שיבחרו בו לנבחרת = He practiced every day so that he would be chosen for the team | He practiced every day so that he would choose for the team | He practiced every day so that he will chosen for the team | He practiced every day in order to he would be chosen for the team
הוא עבד קשה כדי שיקדמו אותו = He worked hard in order to be promoted | He worked hard in order to promote | He worked hard in order to being promoted | He worked hard in order for be promoted
החלונות נסגרו כדי שהגשם לא ייכנס = The windows were closed so that the rain wouldn't get in | The windows were closed so that the rain doesn't got in | The windows were closed in order to the rain wouldn't get in | The windows were closed so that the rain wouldn't got in
היא תתקבל לעבודה בתנאי שהיא תעבור את הראיון = She'll be hired as long as she passes the interview | She'll be hired as long as she will pass the interview | She'll hire as long as she passes the interview | She'll be hired as long she passes the interview
השיעורים בוטלו, ואילו המבחנים לא נדחו = The classes were canceled, whereas the exams weren't postponed | The classes were canceled, whereas the exams didn't postponed | The classes were canceled, whereas the exams weren't postpone | The classes were canceled, despite the exams weren't postponed
המכונית תוקנה, לכן נוכל לצאת עכשיו = The car has been fixed. Therefore, we can leave now | The car has fixed. Therefore, we can leave now | The car has been fixed. Otherwise, we can leave now | The car has been fixed. Therefore, we can to leave now
// --- עם משפטי תנאי ---
אילו הייתי יודע, הייתי בא למרות הגשם = If I had known, I would have come despite the rain | If I would have known, I would have come despite the rain | If I had known, I would have came despite the rain | If I had known, I would have come although the rain || אילו הייתי יודעת, הייתי באה למרות הגשם =
אילו הייתי במקומך, הייתי לוקח את העבודה למרות המשכורת הנמוכה = If I were you, I'd take the job despite the low salary | If I were you, I'd take the job despite of the low salary | If I am you, I'd take the job despite the low salary | If I were you, I'd take the job although the low salary || אילו הייתי במקומך, הייתי לוקחת את העבודה למרות המשכורת הנמוכה =
אם הייתי עשיר, הייתי קונה בית גדול כדי שכל המשפחה תוכל לגור בו = If I were rich, I would buy a big house so that the whole family could live in it | If I would be rich, I would buy a big house so that the whole family could live in it | If I were rich, I would buy a big house so that the whole family can living in it | If I were rich, I would buy a big house in order to the whole family could live in it || אם הייתי עשירה, הייתי קונה בית גדול כדי שכל המשפחה תוכל לגור בו =
לא הייתי קונה את זה אלא אם כן זה היה במבצע = I wouldn't buy it unless it was on sale | I wouldn't buy it unless it would be on sale | I wouldn't buy it unless it wasn't on sale | I won't buy it unless it was on sale
טוב שעזרת לי. אחרת, הייתי נכשל = It's good that you helped me. Otherwise, I would have failed | It's good that you helped me. Otherwise, I would failed | It's good that you helped me. Otherwise, I will have failed | It's good that you helped me. Unless, I would have failed || טוב שעזרת לי. אחרת, הייתי נכשלת =
הם הזמינו מקום מראש. אחרת, הם לא היו מקבלים שולחן = They booked in advance. Otherwise, they wouldn't have gotten a table | They booked in advance. Otherwise, they wouldn't have get a table | They booked in advance. Unless, they wouldn't have gotten a table | They booked in advance. Otherwise, they won't have gotten a table
אלא אם כן נזמין שולחן, לא נקבל מקום = Unless we book a table, we won't get a seat | Unless we don't book a table, we won't get a seat | Unless we will book a table, we won't get a seat | Unless we book a table, we don't will get a seat
כל עוד תסיים את העבודה בזמן, תוכל ללכת הביתה מוקדם = As long as you finish the work on time, you can go home early | As long as you will finish the work on time, you can go home early | As long you finish the work on time, you can go home early | As long as you finished the work on time, you can go home early
כדאי לך לשמור את הקבלה, אחרת לא יחזירו לך את הכסף = You should keep the receipt, otherwise you won't get your money back | You should keep the receipt, unless you won't get your money back | You should keep the receipt, otherwise you don't will get your money back | You should keep the receipt, otherwise you won't get your money return
// --- עם עבר פשוט ---
בשנה שעברה הוא גר בחיפה, ואילו אני גרתי בירושלים = Last year he lived in Haifa, whereas I lived in Jerusalem | Last year he lived in Haifa, whereas I living in Jerusalem | Last year he lived in Haifa, whereas I was live in Jerusalem | Last year he lived in Haifa, despite I lived in Jerusalem
היא לא ענתה לטלפון. לכן, הנחנו שהיא ישנה = She didn't answer the phone. Therefore, we assumed she was asleep | She didn't answer the phone. Therefore, we assumed she asleep | She didn't answer the phone. Otherwise, we assumed she was asleep | She didn't answer the phone. Therefore, we was assumed she was asleep
הם עזבו מוקדם כדי לא להיתקע בפקקים = They left early in order not to get stuck in traffic | They left early in order to don't get stuck in traffic | They left early in order not getting stuck in traffic | They left early for not to get stuck in traffic
ברגע שתקבל את התוצאות, תתקשר אליי (אתה) = As soon as you get the results, call me | As soon as you will get the results, call me | As soon as you got the results, call me | As soon you get the results, call me
--- C
// --- although / even though: כל הגופים ---
למרות שאני עייף, אני אבוא למסיבה = Although I'm tired, I'll come to the party | Although I'm tired, but I'll come to the party | Despite I'm tired, I'll come to the party | Although I tired, I'll come to the party || למרות שאני עייפה, אני אבוא למסיבה =
למרות שאתה צודק, אף אחד לא יקשיב לך = Even though you're right, nobody will listen to you | Even though you're right, nobody won't listen to you | Even though you're right, but nobody will listen to you | Even you're right, nobody will listen to you
למרות שאת לא מכירה אותו, את תאהבי אותו = Although you don't know him, you'll love him | Although you aren't know him, you'll love him | Despite you don't know him, you'll love him | Although you don't know him, but you'll love him
למרות שהוא לא אוהב ספורט, הוא בא לכל משחק = Even though he doesn't like sports, he comes to every game | Even though he don't like sports, he comes to every game | Even though he doesn't like sports, he come to every game | Despite he doesn't like sports, he comes to every game
למרות שהיא לא הזמינה אותנו, הלכנו למסיבה = Although she didn't invite us, we went to the party | Although she didn't invited us, we went to the party | Although she didn't invite us, but we went to the party | In spite she didn't invite us, we went to the party
למרות שלא היה לנו כסף, נהנינו מאוד = Although we didn't have any money, we had a great time | Although we didn't have any money, we enjoyed very much | Despite we didn't have any money, we had a great time | Although we didn't had any money, we had a great time
למרות שאתם צעירים, אתם מאוד אחראים = Even though you're young, you're very responsible | Even though you young, you're very responsible | Even though you're young, but you're very responsible | Despite you're young, you're very responsible
למרות שהם גרים קרוב, הם אף פעם לא מבקרים = Although they live nearby, they never visit | Although they lives nearby, they never visit | Although they live nearby, they don't never visit | Despite they live nearby, they never visit
למרות שלא הייתי רעב, אכלתי הכל = Even though I wasn't hungry, I ate everything | Even though I wasn't hungry, I eat everything | Even though I wasn't hungry, but I ate everything | Despite I wasn't hungry, I ate everything || למרות שלא הייתי רעבה, אכלתי הכל =
היא המשיכה לחייך למרות שהיא הייתה עצובה = She kept smiling even though she was sad | She kept to smile even though she was sad | She kept smiling despite she was sad | She kept smiling even she was sad
האם אתה בא למרות שיורד גשם? = Are you coming even though it's raining? | Are you coming even though it raining? | Are you coming despite it's raining? | Are you coming even though is raining?
// --- despite / in spite of + שם עצם ---
למרות החום = despite the heat | despite of the heat | although the heat | in spite the heat
למרות הבעיות = in spite of the problems | in spite the problems | despite of the problems | although the problems
למרות הכל, אנחנו עדיין חברים = Despite everything, we're still friends | Despite of everything, we're still friends | Although everything, we're still friends | Despite everything, we still friends || למרות הכל, אנחנו עדיין חברות =
הטיסה יצאה בזמן למרות הסופה = The flight left on time despite the storm | The flight left on time despite of the storm | The flight left on time although the storm | The flight left on time in spite the storm
הם התחתנו למרות ההתנגדות של ההורים שלהם = They got married in spite of their parents' opposition | They got married in spite their parents' opposition | They got married although their parents' opposition | They got married despite of their parents' opposition
היא קיבלה את העבודה למרות חוסר הניסיון שלה = She got the job despite her lack of experience | She got the job despite of her lack of experience | She got the job although her lack of experience | She got the job in spite her lack of experience
// --- despite / in spite of + -ing ---
למרות שהוא רץ מהר, הוא הפסיד (despite + -ing) = Despite running fast, he lost | Despite run fast, he lost | Despite to run fast, he lost | Despite he ran fast, he lost
למרות שהיא עבדה קשה, היא לא קיבלה העלאה (in spite of + -ing) = In spite of working hard, she didn't get a raise | In spite of work hard, she didn't get a raise | In spite working hard, she didn't get a raise | In spite of she worked hard, she didn't get a raise
למרות שלא ישנתי בכלל, הרגשתי טוב (despite + -ing) = Despite not having slept at all, I felt fine | Despite not having sleep at all, I felt fine | Despite I hadn't slept at all, I felt fine | Despite of not having slept at all, I felt fine
למרות שהם הפסידו, הם חגגו (despite + -ing) = Despite losing, they celebrated | Despite lose, they celebrated | Despite they lost, they celebrated | Despite of losing, they celebrated
למרות שאנחנו גרים קרוב, אנחנו כמעט לא נפגשים (despite + -ing) = Despite living close by, we hardly ever meet | Despite live close by, we hardly ever meet | Despite we live close by, we hardly ever meet | Despite living close by, we almost don't meet || למרות שאנחנו גרות קרוב, אנחנו כמעט לא נפגשות (despite + -ing) =
למרות שהוא נולד באנגליה, הוא לא מדבר אנגלית (despite + -ing) = Despite being born in England, he doesn't speak English | Despite born in England, he doesn't speak English | Despite he was born in England, he doesn't speak English | Despite being born in England, he don't speak English
למרות שהיא לא ידעה את התשובה, היא הרימה את היד (despite + -ing) = Despite not knowing the answer, she raised her hand | Despite not know the answer, she raised her hand | Despite she didn't know the answer, she raised her hand | Despite of not knowing the answer, she raised her hand
// --- despite the fact that / in spite of the fact that ---
למרות העובדה שהוא מבוגר, הוא עדיין רץ כל בוקר = Despite the fact that he's old, he still runs every morning | Despite the fact that he old, he still runs every morning | Despite of the fact that he's old, he still runs every morning | Despite the fact that he's old, he still run every morning
למרות העובדה שהם הבטיחו, הם לא באו = In spite of the fact that they promised, they didn't come | In spite the fact that they promised, they didn't come | In spite of the fact that they promised, they didn't came | Although the fact that they promised, they didn't come
// --- however ---
הוא מוכשר מאוד. עם זאת, הוא עצלן = He's very talented. However, he's lazy | He's very talented. Although, he's lazy | He's very talented. However, he lazy | He's very talented. Despite, he's lazy
ניסינו להתקשר. עם זאת, אף אחד לא ענה = We tried to call. However, nobody answered | We tried to call. However, nobody didn't answer | We tried to call. Although, nobody answered | We tried to call. Unless, nobody answered
התוכנית טובה. אולם, היא יקרה מדי = The plan is good. However, it's too expensive | The plan is good. However, it's too much expensive | The plan is good. Although, it's too expensive | The plan is good. Whereas, it's too expensive
היא אמרה שהיא תבוא. אולם, היא לא הגיעה = She said she would come. However, she didn't show up | She said she would come. However, she didn't showed up | She said she would come. Although, she didn't show up | She said she would come. Otherwise, she didn't show up
// --- unless: כל הגופים, חיובי ושלילי ---
לא אצליח אלא אם כן תעזור לי (אתה) = I won't succeed unless you help me | I won't succeed unless you don't help me | I won't succeed unless you will help me | I won't succeed unless you helped me
אלא אם כן את מתאמנת, את לא תשתפרי = Unless you practice, you won't improve | Unless you don't practice, you won't improve | Unless you will practice, you won't improve | Unless you practice, you don't will improve
הוא לא יבוא אלא אם כן נזמין אותו = He won't come unless we invite him | He won't come unless we don't invite him | He won't come unless we will invite him | He won't come unless we invite he
היא לא אוכלת בשר אלא אם כן הוא אורגני = She doesn't eat meat unless it's organic | She doesn't eat meat unless it isn't organic | She don't eat meat unless it's organic | She doesn't eat meat unless it will be organic
אלא אם כן הם יתנצלו, לא נדבר איתם = Unless they apologize, we won't talk to them | Unless they will apologize, we won't talk to them | Unless they don't apologize, we won't talk to them | Unless they apologizes, we won't talk to them
אתם לא יכולים להיכנס אלא אם כן יש לכם כרטיס = You can't come in unless you have a ticket | You can't come in unless you don't have a ticket | You can't come in unless you will have a ticket | You can't come in unless you has a ticket
אני לא שותה קפה אלא אם כן אני עייף מאוד = I don't drink coffee unless I'm very tired | I don't drink coffee unless I'm not very tired | I don't drink coffee unless I'll be very tired | I don't drink coffee unless I very tired || אני לא שותה קפה אלא אם כן אני עייפה מאוד =
לא נצא אלא אם כן הגשם ייפסק = We won't go out unless the rain stops | We won't go out unless the rain doesn't stop | We won't go out unless the rain will stop | We won't go out unless the rain stop
// --- as long as: כל הגופים ---
אני אבוא, כל עוד אתה נוהג = I'll come as long as you drive | I'll come as long as you'll drive | I'll come as long you drive | I'll come as long as you drives
כל עוד היא לומדת, היא יכולה להישאר כאן = As long as she's studying, she can stay here | As long as she studying, she can stay here | As long as she's studying, she can to stay here | As long as she will study, she can stay here
כל עוד אנחנו ביחד, הכל יהיה בסדר = As long as we're together, everything will be fine | As long as we'll be together, everything will be fine | As long as we together, everything will be fine | As long we're together, everything will be fine
הם יכולים לשחק בחוץ כל עוד הם לא מתרחקים = They can play outside as long as they don't go too far | They can play outside as long as they won't go too far | They can play outside as long as they doesn't go too far | They can play outside as long they don't go too far
כל עוד לא תספר לאף אחד, אגיד לך את הסוד (אתה) = As long as you don't tell anyone, I'll tell you the secret | As long as you won't tell anyone, I'll tell you the secret | As long as you don't tell no one, I'll tell you the secret | As long as you don't tell anyone, I'll say you the secret
כל עוד אני חי, אזכור את היום הזה = As long as I live, I'll remember this day | As long as I'll live, I'll remember this day | As long as I living, I'll remember this day | As long I live, I'll remember this day || כל עוד אני חיה, אזכור את היום הזה =
// --- so that: כל הגופים ---
אני אסביר שוב כדי שתבין (אתה) = I'll explain again so that you understand | I'll explain again so that you will understanding | I'll explain again in order to you understand | I'll explain again for that you understand
היא כתבה את זה כדי שהיא לא תשכח = She wrote it down so that she wouldn't forget | She wrote it down so that she won't forgot | She wrote it down in order to she wouldn't forget | She wrote it down so that she wouldn't forgot
הדלקנו את האור כדי שהילדים לא יפחדו = We turned on the light so that the kids wouldn't be scared | We turned on the light so that the kids wouldn't scared | We turned on the light in order to the kids wouldn't be scared | We turned on the light so that the kids won't be scare
הוא דיבר בשקט כדי שהתינוק לא יתעורר = He spoke quietly so that the baby wouldn't wake up | He spoke quietly so that the baby wouldn't woke up | He spoke quiet so that the baby wouldn't wake up | He spoke quietly in order to the baby wouldn't wake up
תן לי את המספר שלך כדי שאוכל להתקשר אליך = Give me your number so that I can call you | Give me your number so that I can to call you | Give me your number in order to I can call you | Give me your number so that I can calling you
הם עברו לעיר כדי שהילדים שלהם יוכלו ללמוד בבית ספר טוב = They moved to the city so that their kids could go to a good school | They moved to the city so that their kids could to go to a good school | They moved to the city in order to their kids could go to a good school | They moved to the city so that their kids can went to a good school
שמתי את העוגה במקרר כדי שהיא לא תתקלקל = I put the cake in the fridge so that it wouldn't go bad | I put the cake in the fridge so that it wouldn't went bad | I put the cake in the fridge in order to it wouldn't go bad | I put the cake in the fridge so that it doesn't would go bad
// --- in order to / in order not to ---
הוא הלך לספרייה כדי ללמוד = He went to the library in order to study | He went to the library in order to studying | He went to the library for study | He went to the library in order for study
אני רץ כל בוקר כדי לשמור על הכושר = I run every morning in order to stay in shape | I run every morning in order to staying in shape | I run every morning for to stay in shape | I run every morning in order stay in shape || אני רצה כל בוקר כדי לשמור על הכושר =
היא חסכה כסף כדי לטוס לחו"ל = She saved money in order to fly abroad | She saved money in order to flying abroad | She saved money in order to fly to abroad | She saved money for fly abroad
התקשרנו כדי לברר מה קרה = We called in order to find out what happened | We called in order to finding out what happened | We called in order to find out what was happened | We called for find out what happened
הם קמו מוקדם כדי לא לפספס את הזריחה = They got up early in order not to miss the sunrise | They got up early in order to don't miss the sunrise | They got up early in order not missing the sunrise | They got up early in order to not missing the sunrise
דיברתי בשקט כדי לא להעיר אותה = I spoke quietly in order not to wake her up | I spoke quietly in order to not waking her up | I spoke quietly in order to don't wake her up | I spoke quietly in order not to wake up she
כדי לקבל את המשרה, אתה צריך לדבר אנגלית = In order to get the job, you need to speak English | In order to getting the job, you need to speak English | In order get the job, you need to speak English | In order to get the job, you need speak English
// --- whereas ---
אני מעדיף את הים, ואילו החברים שלי מעדיפים את ההרים = I prefer the beach, whereas my friends prefer the mountains | I prefer the beach, whereas my friends prefers the mountains | I prefer the beach, unless my friends prefer the mountains | I prefer the beach, despite my friends prefer the mountains || אני מעדיפה את הים, ואילו החברים שלי מעדיפים את ההרים =
הוא מדבר הרבה, ואילו היא כמעט לא אומרת כלום = He talks a lot, whereas she hardly says anything | He talks a lot, whereas she hardly says nothing | He talks a lot, whereas she hardly say anything | He talks a lot, despite she hardly says anything
בעוד שאתם גרים בעיר, הם גרים בכפר = Whereas you live in the city, they live in a village | Whereas you lives in the city, they live in a village | Despite you live in the city, they live in a village | Whereas you live in the city, they lives in a village
בעוד שהבית שלנו קטן, הבית שלהם ענק = Whereas our house is small, theirs is huge | Whereas our house is small, their is huge | Whereas our house is small, theirs are huge | Despite our house is small, theirs is huge
// --- therefore ---
הוא חולה, לכן הוא לא בא לבית הספר = He's sick. Therefore, he didn't come to school | He's sick. However, he didn't come to school | He's sick. Therefore, he didn't came to school | He's sick. Therefore, he not came to school
אין לי זמן, לכן אני לא יכול לעזור = I don't have time. Therefore, I can't help | I don't have time. Therefore, I can't to help | I don't have time. Otherwise, I can't help | I don't have time. Therefore, I don't can help || אין לי זמן, לכן אני לא יכולה לעזור =
הם התאמנו כל יום, ולכן הם ניצחו = They practiced every day. Therefore, they won | They practiced every day. Therefore, they winned | They practiced every day. However, they won | They practice every day. Therefore, they won
לא הבנו את השאלה, לכן שאלנו את המורה = We didn't understand the question. Therefore, we asked the teacher | We didn't understood the question. Therefore, we asked the teacher | We didn't understand the question. Therefore, we asked to the teacher | We didn't understand the question. Unless, we asked the teacher
היא לא התקבלה, לכן היא מנסה שוב השנה = She wasn't accepted. Therefore, she's trying again this year | She didn't accepted. Therefore, she's trying again this year | She wasn't accepted. Therefore, she trying again this year | She wasn't accepted. Otherwise, she's trying again this year
// --- as soon as: כל הגופים ---
אני אכתוב לך ברגע שאגיע הביתה (אתה) = I'll text you as soon as I get home | I'll text you as soon as I'll get home | I'll text you as soon as I got home | I'll text you as soon I get home
ברגע שתסיים, תגיד לי (אתה) = Tell me as soon as you finish | Tell me as soon as you will finish | Tell me as soon as you finished | Say me as soon as you finish
היא תתקשר אלינו ברגע שהיא תנחת = She'll call us as soon as she lands | She'll call us as soon as she will land | She'll call us as soon as she land | She'll call us as long as she lands
ברגע שהוא ראה את המשטרה, הוא ברח = As soon as he saw the police, he ran away | As soon as he saw the police, he run away | As soon as he has seen the police, he ran away | As soon he saw the police, he ran away
נתחיל לאכול ברגע שכולם יגיעו = We'll start eating as soon as everyone arrives | We'll start eating as soon as everyone will arrive | We'll start eating as soon as everyone arrive | We'll start to eating as soon as everyone arrives
ברגע שהם שמעו את החדשות, הם התקשרו אליי = As soon as they heard the news, they called me | As soon as they heard the news, they called to me | As soon as they hear the news, they called me | As soon as they heared the news, they called me
האם תתקשרו אלינו ברגע שתגיעו? (אתם) = Will you call us as soon as you arrive? | Will you call us as soon as you will arrive? | Will you call us as soon as you arrived? | Will you call to us as soon as you arrive?
ברגע שהגשם נפסק, יצאנו = As soon as the rain stopped, we went out | As soon as the rain stoped, we went out | As soon as the rain had stop, we went out | As long as the rain stopped, we went out
// --- otherwise: כל הגופים ---
תתלבש מהר, אחרת נאחר = Get dressed quickly, otherwise we'll be late | Get dressed quickly, otherwise we'll late | Get dressed quickly, unless we'll be late | Get dressed quickly, otherwise we late
את צריכה לישון, אחרת תהיי עייפה מחר = You need to sleep, otherwise you'll be tired tomorrow | You need to sleep, otherwise you'll tired tomorrow | You need to sleep, unless you'll be tired tomorrow | You need to sleep, otherwise you'll be tire tomorrow
הוא חייב ללמוד, אחרת הוא ייכשל = He has to study, otherwise he'll fail | He has to study, otherwise he'll failed | He have to study, otherwise he'll fail | He has to study, unless he'll fail
היא שמרה את הקבלה. אחרת, היא לא הייתה יכולה להחזיר את הנעליים = She kept the receipt. Otherwise, she couldn't have returned the shoes | She kept the receipt. Otherwise, she couldn't returned the shoes | She kept the receipt. Unless, she couldn't have returned the shoes | She kept the receipt. Otherwise, she can't have returned the shoes
אנחנו חייבים לחסוך, אחרת לא נוכל לנסוע לטיול = We have to save, otherwise we won't be able to go on the trip | We have to save, otherwise we won't can go on the trip | We have to save, unless we won't be able to go on the trip | We must to save, otherwise we won't be able to go on the trip || אנחנו חייבות לחסוך, אחרת לא נוכל לנסוע לטיול =
תשמרו על השקט, אחרת התינוק יתעורר (אתם) = Keep quiet, otherwise the baby will wake up | Keep quiet, otherwise the baby will woke up | Keep quiet, unless the baby will wake up | Keep quietly, otherwise the baby will wake up
// --- שאלות ושלילה ---
למה יצאת למרות שהיה קר? (אתה) = Why did you go out even though it was cold? | Why did you go out even though was cold? | Why did you went out even though it was cold? | Why did you go out despite it was cold?
למה הוא לא בא למרות שהוא הבטיח? = Why didn't he come even though he had promised? | Why didn't he come even though he has promised? | Why he didn't come even though he had promised? | Why didn't he came even though he had promised?
אני יכול להיכנס, כל עוד אני שקט? = Can I come in as long as I'm quiet? | Can I come in as long as I'll be quiet? | Can I come in as long as I quiet? | Can I come in as long I'm quiet? || אני יכולה להיכנס, כל עוד אני שקטה? =
=== en-questions-tags | שאלות: נכון?, האם אתה יודע איפה... | Questions: tags, indirect questions
--- A
// --- תשובות קצרות: גם אני / גם אני לא ---
גם אני (תשובה קצרה, בדיבור) = Me too | Too me | Also me | I also too
גם אני לא (תשובה קצרה, בדיבור) = Me neither | Me too not | Also me not | Me not too
היא אוהבת פיצה. – גם אני. (עם so) = So do I | So am I | So I do | So does I
הוא עייף. – גם אני. (עם so) = So am I | So do I | So have I | So is I
הם לא אוכלים בשר. – גם אני לא. (עם neither) = Neither do I | Neither am I | Neither I do | Neither don't I
היא ראתה את הסרט. – גם אני. (עם so) = So did I | So do I | So was I | So saw I
הוא לא יכול לבוא. – גם אני לא. (עם neither) = Neither can I | Neither do I | Neither can't I | Neither I can
// --- תגית שאלה: משפט חיובי, תגית שלילית ---
זה קר היום, נכון? = It's cold today, isn't it? | It's cold today, doesn't it? | It's cold today, isn't this? | It's cold today, is not it?
הוא רופא, נכון? = He's a doctor, isn't he? | He's a doctor, doesn't he? | He's a doctor, isn't it? | He's a doctor, wasn't he?
את עייפה, נכון? = You're tired, aren't you? | You're tired, isn't it? | You're tired, don't you? | You're tired, weren't you?
הם גרים בחיפה, נכון? = They live in Haifa, don't they? | They live in Haifa, aren't they? | They live in Haifa, doesn't they? | They live in Haifa, didn't they?
היא מדברת ספרדית, נכון? = She speaks Spanish, doesn't she? | She speaks Spanish, isn't she? | She speaks Spanish, don't she? | She speaks Spanish, isn't it?
ראית את המשחק אתמול, נכון? = You saw the game yesterday, didn't you? | You saw the game yesterday, haven't you? | You saw the game yesterday, don't you? | You saw the game yesterday, weren't you?
הם יבואו מחר, נכון? = They'll come tomorrow, won't they? | They'll come tomorrow, don't they? | They'll come tomorrow, willn't they? | They'll come tomorrow, aren't they?
היא יכולה לשחות, נכון? = She can swim, can't she? | She can swim, doesn't she? | She can swim, isn't she? | She can swim, couldn't she?
כבר אכלתם, נכון? = You've already eaten, haven't you? | You've already eaten, didn't you? | You've already eaten, aren't you? | You've already eaten, hadn't you?
אנחנו מאחרים, נכון? = We're late, aren't we? | We're late, isn't it? | We're late, don't we? | We're late, weren't we? || אנחנו מאחרות, נכון? =
// --- תגית שאלה: משפט שלילי, תגית חיובית ---
זה לא יקר, נכון? = It isn't expensive, is it? | It isn't expensive, isn't it? | It isn't expensive, does it? | It isn't expensive, it is?
הוא לא אוהב קפה, נכון? = He doesn't like coffee, does he? | He doesn't like coffee, doesn't he? | He doesn't like coffee, is he? | He doesn't like coffee, do he?
לא שכחת את הכרטיסים, נכון? = You didn't forget the tickets, did you? | You didn't forget the tickets, didn't you? | You didn't forget the tickets, do you? | You didn't forget the tickets, have you?
הם לא יאחרו, נכון? = They won't be late, will they? | They won't be late, won't they? | They won't be late, are they? | They won't be late, do they?
אתה לא יכול לנהוג, נכון? = You can't drive, can you? | You can't drive, can't you? | You can't drive, do you? | You can't drive, could you?
היא לא הייתה שם, נכון? = She wasn't there, was she? | She wasn't there, wasn't she? | She wasn't there, did she? | She wasn't there, is she?
// --- תגיות מיוחדות: aren't I, shall we, will you, there ---
אני צודק, נכון? = I'm right, aren't I? | I'm right, isn't I? | I'm right, don't I? | I'm right, aren't me? || אני צודקת, נכון? =
בואו נלך, טוב? = Let's go, shall we? | Let's go, do we? | Let's go, don't we? | Let's go, aren't we?
תסגור את החלון, בבקשה, טוב? = Close the window, will you? | Close the window, do you? | Close the window, shall we? | Close the window, aren't you?
יש פה מישהו, נכון? = There's someone here, isn't there? | There's someone here, isn't it? | There's someone here, isn't he? | There's someone here, doesn't there?
אף אחד לא התקשר, נכון? = Nobody called, did they? | Nobody called, didn't they? | Nobody called, did it? | Nobody called, do they?
// --- שאלות שליליות ---
לא ראית את זה? = Didn't you see it? | Didn't you saw it? | Don't you saw it? | Haven't you see it?
אתה לא עייף? = Aren't you tired? | Don't you tired? | Isn't you tired? | Aren't you tire?
היא לא תבוא? = Won't she come? | Won't she comes? | Doesn't she will come? | Isn't she come?
למה לא אמרת לי? = Why didn't you tell me? | Why you didn't tell me? | Why didn't you told me? | Why don't you told me?
אתה לא אוהב שוקולד? = Don't you like chocolate? | Doesn't you like chocolate? | Aren't you like chocolate? | Don't you likes chocolate?
// --- שאלות על הנושא: מי? מה? (בלי do) ---
מה קרה? = What happened? | What was happened? | What did it happen? | What has happen?
מי התקשר אליך? = Who called you? | Who did you call? | Who you called? | Who did called you?
מי שבר את החלון? = Who broke the window? | Who did the window break? | Who breaked the window? | Who broken the window?
מי גר בבית הזה? = Who lives in this house? | Who does he live in this house? | Who live in this house? | Who is live in this house?
כמה אנשים באו למסיבה? = How many people came to the party? | How many people did they come to the party? | How many people did came to the party? | How many people come to the party?
מה גרם לתאונה? = What caused the accident? | What did the accident cause? | What did caused the accident? | What was caused the accident?
// --- שאלות עקיפות: בלי היפוך, בלי do ---
אתה יודע איפה התחנה? = Do you know where the station is? | Do you know where is the station? | Do you know where the station? | You know where is the station?
אתה יכול להגיד לי מתי הסרט מתחיל? = Can you tell me when the movie starts? | Can you tell me when does the movie start? | Can you tell me when the movie start? | Can you tell me when starts the movie?
את יודעת באיזו שעה זה מתחיל? = Do you know what time it starts? | Do you know what time does it start? | Do you know what time it start? | Do you know what time starts it?
אתה יודע מה השעה? = Do you know what time it is? | Do you know what time is it? | Do you know what time it? | Do you know what is time?
את יודעת איך קוראים לו? = Do you know what his name is? | Do you know what is his name? | Do you know how is his name? | Do you know how his name is?
אני לא יודע איפה הוא גר = I don't know where he lives | I don't know where does he live | I don't know where he live | I don't know where lives he || אני לא יודעת איפה הוא גר =
אתה יודע אם הוא בבית? = Do you know if he's home? | Do you know if is he home? | Do you know if he home? | Do you know whether is he home?
תגיד לי מה אתה רוצה = Tell me what you want | Tell me what do you want | Tell me what you wants | Tell me what want you
אתה זוכר איפה שמת את המפתחות? = Do you remember where you put the keys? | Do you remember where did you put the keys? | Do you remember where you putted the keys? | Do you remember where put you the keys?
אני תוהה למה היא עזבה = I wonder why she left | I wonder why did she leave | I wonder why she leaved | I wonder why left she
אתה יכול להגיד לי כמה זה עולה? = Can you tell me how much it costs? | Can you tell me how much does it cost? | Can you tell me how much it cost? | Can you tell me how many it costs?
// --- גם אני / גם אני לא בתוך משפט ---
היא עייפה, וגם אני = She's tired, and so am I | She's tired, and so do I | She's tired, and so have I | She's tired, and so is I
הוא לא אוכל בשר, וגם אני לא = He doesn't eat meat, and neither do I | He doesn't eat meat, and neither am I | He doesn't eat meat, and so don't I | He doesn't eat meat, and neither I do
הם נסעו לאילת, וגם אנחנו = They went to Eilat, and so did we | They went to Eilat, and so do we | They went to Eilat, and so were we | They went to Eilat, and so went we
היא יכולה לבוא, וגם הוא = She can come, and so can he | She can come, and so does he | She can come, and so can't he | She can come, and so is he
--- B
// --- עבר פשוט, הווה מושלם, עבר מושלם ---
הוא כבר סיים, נכון? = He has already finished, hasn't he? | He has already finished, didn't he? | He has already finished, isn't he? | He has already finished, hadn't he?
לא היית שם אף פעם, נכון? = You've never been there, have you? | You've never been there, haven't you? | You've never been there, did you? | You've never went there, have you?
עוד לא סיימת? = Haven't you finished yet? | Hasn't you finished yet? | Haven't you finish yet? | Didn't you finished yet?
הם עוד לא התחתנו, נכון? = They haven't gotten married yet, have they? | They haven't gotten married yet, haven't they? | They haven't gotten married yet, did they? | They haven't gotten married yet, are they?
לפני המסיבה, מעולם לא פגשת אותה, נכון? = Before the party, you had never met her, had you? | Before the party, you had never met her, hadn't you? | Before the party, you had never met her, did you? | Before the party, you had never meet her, had you?
היא כבר יצאה כשהגעת, נכון? = She had already left when you arrived, hadn't she? | She had already left when you arrived, didn't she? | She had already left when you arrived, wasn't she? | She has already left when you arrived, hadn't she?
אתה יודע אם הם כבר הגיעו? = Do you know if they've already arrived? | Do you know if have they already arrived? | Do you know if they've already arrive? | Do you know if they're already arrived?
אתה יודע כמה זמן הוא גר כאן? = Do you know how long he has lived here? | Do you know how long has he lived here? | Do you know how long he lives here? | Do you know how long he has live here?
מי אכל את העוגה שלי? = Who ate my cake? | Who did my cake eat? | Who has ate my cake? | Who eated my cake?
מה קרה לך אתמול? = What happened to you yesterday? | What did you happen yesterday? | What happened you yesterday? | What was happened to you yesterday?
// --- שאלות מדווחות: הוא שאל איפה... ---
היא שאלה אותו איפה הוא גר = She asked him where he lived | She asked him where did he live | She asked him where he did live | She asked him where lived he
הוא שאל אותי אם ראיתי את הסרט = He asked me if I had seen the movie | He asked me if had I seen the movie | He asked me if I had saw the movie | He asked me if I had see the movie
היא רצתה לדעת מה קרה = She wanted to know what had happened | She wanted to know what had it happened | She wanted to know what was happened | She wanted to know what had happen
המורה שאלה מי שבר את החלון = The teacher asked who had broken the window | The teacher asked who had broke the window | The teacher asked who the window had broken | The teacher asked who had breaked the window
// --- משפטי תנאי ---
אם היה לך כסף, היית קונה את זה, נכון? = If you had money, you would buy it, wouldn't you? | If you had money, you would buy it, didn't you? | If you had money, you would buy it, hadn't you? | If you would have money, you would buy it, wouldn't you?
אם יירד גשם, נישאר בבית, נכון? = If it rains, we'll stay home, won't we? | If it will rain, we'll stay home, won't we? | If it rains, we'll stay home, don't we? | If it rains, we'll stay home, will we?
אם הייתי יודע, הייתי אומר לך, נכון? = If I had known, I would have told you, wouldn't I? | If I had known, I would have told you, hadn't I? | If I had known, I would have told you, didn't I? | If I would have known, I would have told you, wouldn't I? || אם הייתי יודעת, הייתי אומרת לך, נכון? =
מה היית עושה אם היית זוכה בלוטו? = What would you do if you won the lottery? | What would you do if you would win the lottery? | What will you do if you won the lottery? | What would you do if you win the lottery?
מה היה קורה אם היא לא הייתה מגיעה? = What would have happened if she hadn't come? | What would have happened if she wouldn't have come? | What would happen if she hadn't came? | What would have happen if she hadn't come?
לא היית מעדיף להישאר בבית? = Wouldn't you rather stay home? | Wouldn't you rather to stay home? | Won't you rather stay home? | Wouldn't you rather staying home?
אתה לא היית עוזב בלי להגיד לי, נכון? = You wouldn't leave without telling me, would you? | You wouldn't leave without telling me, wouldn't you? | You wouldn't leave without telling me, will you? | You wouldn't leave without tell me, would you?
אתה יודע מה היא הייתה עושה במקומי? = Do you know what she would do in my place? | Do you know what would she do in my place? | Do you know what she will do in my place? | Do you know what she would does in my place?
אם הוא יתקשר, תגיד לי, טוב? = If he calls, tell me, will you? | If he will call, tell me, will you? | If he calls, tell me, do you? | If he calls, tell me, shall we?
// --- סביל ---
הבית הזה נבנה לפני מאה שנה, נכון? = This house was built a hundred years ago, wasn't it? | This house was built a hundred years ago, didn't it? | This house was built a hundred years ago, isn't it? | This house built a hundred years ago, wasn't it?
הם לא הוזמנו, נכון? = They weren't invited, were they? | They weren't invited, weren't they? | They weren't invited, did they? | They didn't invited, were they?
היא נולדה בשנות התשעים, נכון? = She was born in the nineties, wasn't she? | She was born in the nineties, didn't she? | She was born in the nineties, isn't she? | She born in the nineties, wasn't she?
את יודעת למה הטיסה בוטלה? = Do you know why the flight was canceled? | Do you know why was the flight canceled? | Do you know why the flight canceled? | Do you know why the flight was cancel?
אתה יודע מי צייר את התמונה הזאת? = Do you know who painted this picture? | Do you know who did this picture paint? | Do you know who this picture painted? | Do you know who was painted this picture?
מי הוזמן למסיבה? = Who was invited to the party? | Who did invite to the party? | Who invited to the party? | Who was invite to the party?
מה נאמר בפגישה? = What was said at the meeting? | What did say at the meeting? | What said at the meeting? | What was say at the meeting?
המכתבים כבר נשלחו, נכון? = The letters have already been sent, haven't they? | The letters have already been sent, didn't they? | The letters have already been sent, weren't they? | The letters have already sent, haven't they?
אתה יודע מתי הגשר נבנה? = Do you know when the bridge was built? | Do you know when was the bridge built? | Do you know when the bridge built? | Do you know when the bridge was build?
// --- גם אני / גם אני לא בזמנים שונים ---
הוא עוד לא סיים את שיעורי הבית, וגם אני לא = He hasn't finished his homework yet, and neither have I | He hasn't finished his homework yet, and neither did I | He hasn't finished his homework yet, and neither do I | He hasn't finished his homework yet, and so haven't I
היא הייתה בלונדון פעמיים, וגם אני = She has been to London twice, and so have I | She has been to London twice, and so did I | She has been to London twice, and so was I | She has been to London twice, and so am I
אם הוא היה מזמין אותי, הייתי הולך, וגם היא = If he invited me, I would go, and so would she | If he invited me, I would go, and so did she | If he invited me, I would go, and so will she | If he invited me, I would go, and so does she || אם הוא היה מזמין אותי, הייתי הולכת, וגם היא =
לא הזמינו אותי למסיבה, וגם אותם לא = I wasn't invited to the party, and neither were they | I wasn't invited to the party, and neither did they | I wasn't invited to the party, and neither weren't they | I wasn't invited to the party, and neither they were
// --- עוד שאלות ותגיות ---
לא אמרתי לך שזה יקרה? = Didn't I tell you this would happen? | Didn't I told you this would happen? | Don't I tell you this would happen? | Didn't I tell you this would happened?
כולם נהנו, נכון? = Everyone had fun, didn't they? | Everyone had fun, hadn't they? | Everyone had fun, didn't it? | Everyone had fun, doesn't they?
את יכולה להגיד לי איך הגעת לכאן? = Can you tell me how you got here? | Can you tell me how did you get here? | Can you tell me how you getted here? | Can you tell me how got you here?
אתה זוכר מה הוא אמר? = Do you remember what he said? | Do you remember what did he say? | Do you remember what he say? | Do you remember what said he?
השיעור בוטל, לא? = The class was canceled, wasn't it? | The class was canceled, didn't it? | The class was canceled, isn't it? | The class canceled, wasn't it?
--- C
// --- be בהווה: כל הגופים ---
אני מאחר, נכון? = I'm late, aren't I? | I'm late, isn't I? | I'm late, don't I? | I'm late, wasn't I? || אני מאחרת, נכון? =
אתה רעב, נכון? = You're hungry, aren't you? | You're hungry, isn't you? | You're hungry, don't you? | You're hungry, aren't they?
היא בבית, נכון? = She's at home, isn't she? | She's at home, isn't it? | She's at home, doesn't she? | She's at home, aren't she?
זה הטלפון שלך, נכון? = This is your phone, isn't it? | This is your phone, isn't this? | This is your phone, doesn't it? | This is your phone, aren't it?
אנחנו מוכנים, נכון? = We're ready, aren't we? | We're ready, isn't we? | We're ready, don't we? | We're ready, aren't us? || אנחנו מוכנות, נכון? =
אתן חברות, נכון? = You're friends, aren't you? | You're friends, isn't it? | You're friends, don't you? | You're friends, aren't they?
הם לא כאן, נכון? = They aren't here, are they? | They aren't here, aren't they? | They aren't here, do they? | They aren't here, is it?
הוא לא כועס, נכון? = He isn't angry, is he? | He isn't angry, isn't he? | He isn't angry, does he? | He isn't angry, is it?
אני לא בצרות, נכון? = I'm not in trouble, am I? | I'm not in trouble, aren't I? | I'm not in trouble, do I? | I'm not in trouble, is I?
// --- הווה פשוט: do / does ---
אני מכיר אותך, נכון? = I know you, don't I? | I know you, doesn't I? | I know you, aren't I? | I know you, didn't I? || אני מכירה אותך, נכון? =
אתה עובד כאן, נכון? = You work here, don't you? | You work here, aren't you? | You work here, doesn't you? | You work here, won't you?
הוא משחק כדורגל, נכון? = He plays soccer, doesn't he? | He plays soccer, don't he? | He plays soccer, isn't he? | He plays soccer, didn't he?
החנות נפתחת בתשע, נכון? = The store opens at nine, doesn't it? | The store opens at nine, isn't it? | The store opens at nine, don't it? | The store opens at nine, doesn't she?
אנחנו צריכים כרטיסים, נכון? = We need tickets, don't we? | We need tickets, aren't we? | We need tickets, doesn't we? | We need tickets, didn't we? || אנחנו צריכות כרטיסים, נכון? =
היא לא אוכלת בשר, נכון? = She doesn't eat meat, does she? | She doesn't eat meat, doesn't she? | She doesn't eat meat, is she? | She doesn't eat meat, do she?
אתם לא גרים פה, נכון? = You don't live here, do you? | You don't live here, don't you? | You don't live here, are you? | You don't live here, does you?
הם לא מבינים עברית, נכון? = They don't understand Hebrew, do they? | They don't understand Hebrew, don't they? | They don't understand Hebrew, are they? | They don't understand Hebrew, does they?
// --- הווה מתמשך ---
את מתבדחת, נכון? = You're joking, aren't you? | You're joking, don't you? | You're joking, isn't it? | You're joking, weren't you?
יורד גשם, נכון? = It's raining, isn't it? | It's raining, doesn't it? | It's raining, isn't there? | It's raining, wasn't it?
הם לא מקשיבים, נכון? = They aren't listening, are they? | They aren't listening, aren't they? | They aren't listening, do they? | They aren't listening, is it?
// --- עבר פשוט: did / was / were ---
הלכתי לשם פעם אחת, נכון? = I went there once, didn't I? | I went there once, wasn't I? | I went there once, haven't I? | I went there once, don't I?
הוא התקשר אלייך, נכון? = He called you, didn't he? | He called you, wasn't he? | He called you, doesn't he? | He called you, hasn't he?
הם ניצחו, נכון? = They won, didn't they? | They won, weren't they? | They won, haven't they? | They won, don't they?
היא לא אמרה כלום, נכון? = She didn't say anything, did she? | She didn't say anything, didn't she? | She didn't say anything, was she? | She didn't say anything, does she?
הוא לא ידע, נכון? = He didn't know, did he? | He didn't know, didn't he? | He didn't know, was he? | He didn't know, does he?
לא נעלתם את הדלת, נכון? = You didn't lock the door, did you? | You didn't lock the door, didn't you? | You didn't lock the door, were you? | You didn't lock the door, do you?
הייתם בים, נכון? = You were at the beach, weren't you? | You were at the beach, didn't you? | You were at the beach, wasn't you? | You were at the beach, aren't you?
זה היה כיף, נכון? = It was fun, wasn't it? | It was fun, didn't it? | It was fun, isn't it? | It was fun, weren't it?
הוא לא היה מוכן, נכון? = He wasn't ready, was he? | He wasn't ready, wasn't he? | He wasn't ready, did he? | He wasn't ready, is he?
// --- עבר מתמשך ---
היא ישנה כשהתקשרת, נכון? = She was sleeping when you called, wasn't she? | She was sleeping when you called, didn't she? | She was sleeping when you called, weren't she? | She was sleeping when you called, isn't she?
// --- הווה מושלם: have / has ---
כבר אכלתי את זה פעם, נכון? = I've eaten this before, haven't I? | I've eaten this before, didn't I? | I've eaten this before, hasn't I? | I've eaten this before, aren't I?
הוא כבר גמר את העבודה, נכון? = He has already finished the job, hasn't he? | He has already finished the job, didn't he? | He has already finished the job, isn't he? | He has already finished the job, haven't he?
היא מעולם לא הייתה בחו"ל, נכון? = She has never been abroad, has she? | She has never been abroad, hasn't she? | She has never been abroad, did she? | She has never been abroad, is she?
הם עוד לא התקשרו, נכון? = They haven't called yet, have they? | They haven't called yet, haven't they? | They haven't called yet, did they? | They haven't called yet, are they?
עוד לא החלטנו, נכון? = We haven't decided yet, have we? | We haven't decided yet, haven't we? | We haven't decided yet, did we? | We haven't decided yet, do we?
// --- עבר מושלם: had ---
כשהגעת, הסרט כבר התחיל, נכון? = When you arrived, the movie had already started, hadn't it? | When you arrived, the movie had already started, didn't it? | When you arrived, the movie had already started, hasn't it? | When you arrived, the movie had already started, wasn't it?
הם לא אכלו כלום עד אז, נכון? = They hadn't eaten anything until then, had they? | They hadn't eaten anything until then, hadn't they? | They hadn't eaten anything until then, did they? | They hadn't eaten anything until then, have they?
// --- עתיד: will / going to ---
תבוא למסיבה, נכון? = You'll come to the party, won't you? | You'll come to the party, don't you? | You'll come to the party, aren't you? | You'll come to the party, wouldn't you?
זה לא ייקח הרבה זמן, נכון? = It won't take long, will it? | It won't take long, won't it? | It won't take long, does it? | It won't take long, is it?
הם הולכים לעבור דירה, נכון? = They're going to move, aren't they? | They're going to move, won't they? | They're going to move, don't they? | They're going to move, isn't it?
היא לא הולכת להגיד לו, נכון? = She isn't going to tell him, is she? | She isn't going to tell him, isn't she? | She isn't going to tell him, will she? | She isn't going to tell him, does she?
אני אצליח, נכון? = I'll make it, won't I? | I'll make it, don't I? | I'll make it, willn't I? | I'll make it, aren't I?
נתראה מחר, נכון? = We'll see each other tomorrow, won't we? | We'll see each other tomorrow, don't we? | We'll see each other tomorrow, aren't we? | We'll see each other tomorrow, wouldn't we?
אתם לא תספרו לאף אחד, נכון? = You won't tell anyone, will you? | You won't tell anyone, won't you? | You won't tell anyone, do you? | You won't tell anyone, are you?
// --- מודלים: can, should, would, have to ---
אתה יכול לעזור לי, נכון? = You can help me, can't you? | You can help me, don't you? | You can help me, aren't you? | You can help me, couldn't you?
הם לא יכולים לבוא, נכון? = They can't come, can they? | They can't come, can't they? | They can't come, do they? | They can't come, could they?
הייתי צריך להתקשר, נכון? = I should have called, shouldn't I? | I should have called, haven't I? | I should have called, didn't I? | I should have called, shouldn't have I? || הייתי צריכה להתקשר, נכון? =
היא לא צריכה לעבוד מחר, נכון? = She doesn't have to work tomorrow, does she? | She doesn't have to work tomorrow, doesn't she? | She doesn't have to work tomorrow, has she? | She doesn't have to work tomorrow, is she?
הוא היה עוזר לנו, נכון? = He would help us, wouldn't he? | He would help us, didn't he? | He would help us, won't he? | He would help us, hadn't he?
לא כדאי לנו ללכת, נכון? = We shouldn't go, should we? | We shouldn't go, shouldn't we? | We shouldn't go, do we? | We shouldn't go, shall we?
// --- סביל ---
הוא נעצר אתמול, נכון? = He was arrested yesterday, wasn't he? | He was arrested yesterday, didn't he? | He was arrested yesterday, isn't he? | He was arrested yesterday, hasn't he?
התוכנית לא שונתה, נכון? = The plan wasn't changed, was it? | The plan wasn't changed, wasn't it? | The plan wasn't changed, did it? | The plan wasn't changed, has it?
המשחק יבוטל, נכון? = The game will be canceled, won't it? | The game will be canceled, isn't it? | The game will be canceled, wasn't it? | The game will be canceled, doesn't it?
הכלים כבר נשטפו, נכון? = The dishes have already been washed, haven't they? | The dishes have already been washed, didn't they? | The dishes have already been washed, weren't they? | The dishes have already been washed, hasn't it?
// --- מקרים מיוחדים: Let's, ציווי, there, nobody, everyone ---
בואו נזמין פיצה, טוב? = Let's order pizza, shall we? | Let's order pizza, will we? | Let's order pizza, don't we? | Let's order pizza, do we?
בוא לא נריב, טוב? = Let's not fight, shall we? | Let's not fight, do we? | Let's not fight, don't we? | Let's not fight, aren't we?
תעזור לי עם התיק, טוב? = Help me with the bag, will you? | Help me with the bag, do you? | Help me with the bag, shall we? | Help me with the bag, don't you?
יש חלב במקרר, נכון? = There's milk in the fridge, isn't there? | There's milk in the fridge, isn't it? | There's milk in the fridge, doesn't there? | There's milk in the fridge, hasn't it?
לא היו הרבה אנשים, נכון? = There weren't many people, were there? | There weren't many people, were they? | There weren't many people, weren't there? | There weren't many people, did there?
שום דבר לא קרה, נכון? = Nothing happened, did it? | Nothing happened, didn't it? | Nothing happened, did they? | Nothing happened, does it?
כולם יודעים, נכון? = Everyone knows, don't they? | Everyone knows, doesn't they? | Everyone knows, isn't it? | Everyone knows, didn't they?
// --- שאלות עקיפות ---
אתה יודע איפה הבנק? = Do you know where the bank is? | Do you know where is the bank? | Do you know where the bank? | Do you know where it is the bank?
את יכולה להגיד לי איפה השירותים? = Can you tell me where the restroom is? | Can you tell me where is the restroom? | Can you tell me where the restroom? | Can you tell me where are the restroom?
אתה יודע מי זה? = Do you know who that is? | Do you know who is that? | Do you know who that? | Do you know who is it that?
אתה יודע למה הוא כועס? = Do you know why he's angry? | Do you know why is he angry? | Do you know why he angry? | Do you know why angry he is?
אני לא זוכר מה היא אמרה = I don't remember what she said | I don't remember what did she say | I don't remember what she say | I don't remember what said she || אני לא זוכרת מה היא אמרה =
תוכל להסביר לי איך זה עובד? = Could you explain to me how it works? | Could you explain to me how does it work? | Could you explain me how it works? | Could you explain to me how it work?
אתה יודע מתי היא חוזרת? = Do you know when she's coming back? | Do you know when is she coming back? | Do you know when she coming back? | Do you know when she's come back?
אתה יודע אם יירד גשם מחר? = Do you know if it will rain tomorrow? | Do you know if will it rain tomorrow? | Do you know if it rains tomorrow? | Do you know if it will rains tomorrow?
אין לי מושג איפה הם גרים = I have no idea where they live | I have no idea where do they live | I have no idea where they lives | I have no idea where live they
את זוכרת איפה חנינו? = Do you remember where we parked? | Do you remember where did we park? | Do you remember where we did park? | Do you remember where parked we?
אפשר לשאול כמה אתה מרוויח? = Can I ask how much you earn? | Can I ask how much do you earn? | Can I ask how much you earns? | Can I ask how many you earn?
אני רוצה לדעת מה קרה = I want to know what happened | I want to know what was happened | I want to know what did it happen | I want to know what happen
אתה יודע כמה זמן לוקח להגיע לשם? = Do you know how long it takes to get there? | Do you know how long does it take to get there? | Do you know how long it take to get there? | Do you know how long takes it to get there?
שאלתי אותו מתי הרכבת יוצאת = I asked him when the train left | I asked him when did the train leave | I asked him when left the train | I asked him when the train did leave
אתה יודע איזה אוטובוס נוסע לעיר? = Do you know which bus goes to the city? | Do you know which bus it goes to the city? | Do you know which bus go to the city? | Do you know which bus is go to the city?
// --- מי? מה? על הנושא או על המושא ---
מי ניצח במשחק? = Who won the game? | Who did the game win? | Who winned the game? | Who did won the game?
מה עשית אתמול? = What did you do yesterday? | What you did yesterday? | What did you did yesterday? | What you do yesterday?
מי יודע את התשובה? = Who knows the answer? | Who know the answer? | Who does he know the answer? | Who is knows the answer?
מה הצחיק אותך? = What made you laugh? | What did you make laugh? | What made you to laugh? | What did made you laugh?
את מי פגשת? = Who did you meet? | Who met you? | Who you met? | Who did you met?
// --- גם אני / גם אני לא: כל הזמנים ---
היא גרה בתל אביב, וגם אני = She lives in Tel Aviv, and so do I | She lives in Tel Aviv, and so am I | She lives in Tel Aviv, and so does I | She lives in Tel Aviv, and so live I
הוא לא היה בבית, וגם אני לא = He wasn't home, and neither was I | He wasn't home, and neither did I | He wasn't home, and neither wasn't I | He wasn't home, and neither I was
הם כבר ראו את הסרט, וגם אנחנו = They've already seen the movie, and so have we | They've already seen the movie, and so did we | They've already seen the movie, and so saw we | They've already seen the movie, and so are we
אני לא אבוא, וגם היא לא = I won't come, and neither will she | I won't come, and neither does she | I won't come, and neither won't she | I won't come, and neither she will
הייתי שמח לעזור, וגם הם = I'd be happy to help, and so would they | I'd be happy to help, and so will they | I'd be happy to help, and so do they | I'd be happy to help, and so were they || הייתי שמחה לעזור, וגם הם =
// --- שאלות שליליות ---
לא שמעת עליו? = Haven't you heard of him? | Hasn't you heard of him? | Didn't you heard of him? | Haven't you hear of him?
לא היית אמור להיות בעבודה? = Weren't you supposed to be at work? | Didn't you supposed to be at work? | Weren't you suppose to be at work? | Wasn't you supposed to be at work?
אתה לא יכול להישאר עוד קצת? = Can't you stay a little longer? | Don't you can stay a little longer? | Can't you to stay a little longer? | Can't you staying a little longer?
`, "levels-more-en.js");
  LEVELS_EN.push(...more.levels);
  Object.assign(LEVEL_B_EN, more.B);
  Object.assign(LEVEL_C_EN, more.C);
  CHECKPOINTS_EN.push(...more.checkpoints);
})();
