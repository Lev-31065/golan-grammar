// levels-more-en.js — more levels at the TOP of the English course (Daniel 2026-12-21: "let's write more levels"):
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
`, "levels-more-en.js");
  LEVELS_EN.push(...more.levels);
  Object.assign(LEVEL_B_EN, more.B);
  Object.assign(LEVEL_C_EN, more.C);
  CHECKPOINTS_EN.push(...more.checkpoints);
})();
