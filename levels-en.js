// levels-en.js — the ENGLISH course (English learned from Hebrew). Daniel 2026-12-21.
// For Hebrew speakers: the QUESTION is Hebrew (no nikud: the players speak Hebrew), the ANSWERS are
// English (American spelling). Its own order: 2 number levels, 15 word-only levels, then 30 levels
// from "Hello!" to phrasal verbs.
// words.js uses these instead of its Hebrew levels when the course is English (course.js).
// There are no premade (teacher) decks in this course: those are for learning Hebrew only.
//
// ⚠️ Written by Claude's writers. Nobody has checked these lists yet.
//
// HOW A LEVEL LOOKS (plain text, inside the big ENGLISH_COURSE text below):
//   === en-be | אני...: כינויי גוף והפועל to be | I am…: pronouns and the verb to be
//       ↑ the level's id (never change an id: saved progress uses it) | its name in Hebrew | its name in English
//       (a 4th part "basics" = a very first step, like the numbers: no B part, and Auto never starts there)
//   --- A        ← the A part: the level's new words, one question per line
//   --- B        ← the B part: sentences mixing in earlier topics (a level with no B list has no B part)
//   --- C        ← the C part: MORE FORMS of the level's words (every person, plurals, short forms…)
//                  Auto never picks a C level: a player picks it by hand in the list of levels.
//
// HOW A LINE LOOKS:   hebrew = right answer | wrong 1 | wrong 2 | wrong 3
//   הכלבים = the dogs | the dog | a dogs | dogs the
//   Optional:  # hint   (shown small beside the question, like the base form of the verb)
//     הוא הולך = he goes | he go | he going | he gos # go
//   Optional, for a GIRL: || and then her own question (the English answers stay the same):
//     אני עייף = I am tired | I tired | I is tired | I are tired || אני עייפה =
//   Lines starting with // are notes, and empty lines are skipped.
//   Never use = | # or ` inside the words themselves.
//
// This file loads after levels-de.js (it uses its deLines to read a line) and before words.js.

// The checkpoints (✅ reviews) come after these levels:
const CHECKPOINTS_EN = ["level-en-have", "level-en-question-words", "level-en-object-pronouns", "level-en-past-questions", "level-en-present-perfect", "level-en-gerund-phrasal"];

const ENGLISH_COURSE = String.raw`
=== en-num-1 | מספרים 0–20 | Numbers 0–20 | basics
--- A
// --- 0–10 ---
0 = zero | one | ten | zerro
1 = one | on | won | eleven
2 = two | to | twelve | twenty
3 = three | tree | thirteen | thirty
4 = four | for | fourteen | forty
5 = five | fifteen | fifty | four
6 = six | sixteen | sixty | seven
7 = seven | seventeen | seventy | six
8 = eight | eighteen | eighty | eigth
9 = nine | nineteen | ninety | zero
10 = ten | tin | twenty | eleven
// --- 11–20 ---
11 = eleven | oneteen | twelve | elven
12 = twelve | twoteen | twelf | twenty
13 = thirteen | thirty | threeteen | three
14 = fourteen | forty | forteen | four
15 = fifteen | fiveteen | fifty | five
16 = sixteen | sixty | sixten | six
17 = seventeen | seventy | seventen | seven
18 = eighteen | eightteen | eighty | eight
19 = nineteen | ninteen | ninety | nine
20 = twenty | twelve | twoty | twenteen
// --- במילים ---
שבע = seven | seventeen | seventy | eleven
שתים עשרה = twelve | twenty | two | twoteen
שמונה עשרה = eighteen | eighty | eight | eightteen
חמש עשרה = fifteen | fifty | five | fiveteen

=== en-num-2 | מספרים מ-21 ומעלה | Numbers from 21 | basics
--- A
// --- 21–49 ---
21 = twenty-one | one-twenty | twenty-first | twelve-one
22 = twenty-two | twelve-two | two-twenty | twenty-twelve
25 = twenty-five | fifty-two | twenty-fifteen | twelve-five
30 = thirty | thirteen | threety | thirdy
33 = thirty-three | thirteen-three | thirty-tree | three-thirty
35 = thirty-five | fifty-three | thirteen-five | threety-five
40 = forty | fourty | fourteen | fourtie
44 = forty-four | fourty-four | fourteen-four | four-forty
47 = forty-seven | seventy-four | fourty-seven | fourteen-seven
// --- 50–99 ---
50 = fifty | fifteen | fivety | fivty
56 = fifty-six | sixty-five | fivety-six | fifteen-six
60 = sixty | sixteen | sixity | sixtie
68 = sixty-eight | eighty-six | sixteen-eight | sixty-eigth
70 = seventy | seventeen | sevendy | seventie
73 = seventy-three | thirty-seven | seventeen-three | seventy-third
80 = eighty | eighteen | eightty | eigthy
82 = eighty-two | twenty-eight | eighteen-two | eightty-two
90 = ninety | nineteen | ninty | ninetie
99 = ninety-nine | nineteen-nine | ninty-nine | ninety-ninth
// --- מאה, אלף, מיליון ---
100 = one hundred | one thousand | one hundreds | ten hundred
101 = one hundred and one | one hundred and ten | one thousand and one | one hundreds and one
200 = two hundred | two hundreds | two thousand | twenty hundred
350 = three hundred and fifty | three hundred and fifteen | five hundred and thirty | three hundreds and fifty
1000 = one thousand | one hundred | one million | one thousands
2000 = two thousand | two thousands | two hundred | two million
10000 = ten thousand | ten hundred | one hundred thousand | ten thousands
1000000 = one million | one thousand | one millions | ten thousand
// --- ראשון, שני, שלישי ---
ראשון = first | oneth | once | one
שני (אחרי הראשון) = second | twoth | twice | two
שלישי = third | threeth | thirth | thirty
רביעי = fourth | forth | fourty | four
חמישי = fifth | fiveth | fifty | fifteen
שישי = sixth | sixt | sixty | six
שביעי = seventh | sevenst | seventy | seven
שמיני = eighth | eightth | eigth | eighty
תשיעי = ninth | nineth | ninety | nine
עשירי = tenth | tenst | ten | teenth

=== en-words-animals | מילים: בעלי חיים | Words: animals
--- A
// --- חיות מחמד ---
חיה = animal | camel | annual | angel
כלב = dog | dig | duck | frog
חתול = cat | cut | rat | cow
דג = fish | dish | wish | fresh
ציפור = bird | beard | bread | bear
סוס = horse | house | hose | mouse
ארנב = rabbit | robot | habit | rat
עכבר = mouse | mouth | house | moose
אוגר = hamster | hammer | monster | lobster
גור כלבים = puppy | poppy | puppet | kitten
גור חתולים = kitten | kitchen | mitten | puppy
חיית מחמד = pet | pat | pit | bet
// --- בחווה ---
חווה = farm | form | firm | arm
פרה = cow | crow | how | cat
חזיר = pig | big | dig | peg
כבשה = sheep | ship | sheet | shop
עז = goat | coat | boat | got
תרנגולת = chicken | kitchen | children | checking
תרנגול = rooster | roster | booster | turkey
חמור = donkey | monkey | turkey | honey
ברווז = duck | dock | dug | deck
תרנגול הודו = turkey | donkey | turtle | tricky
// --- חיות בר ---
אריה = lion | line | tiger | lemon
טיגריס = tiger | lion | timer | finger
פיל = elephant | element | elegant | eleven
קוף = monkey | donkey | money | month
דוב = bear | beer | bird | beard
זאב = wolf | golf | wool | fox
שועל = fox | box | fax | wolf
ג'ירפה = giraffe | garage | gorilla | zebra
זברה = zebra | zero | giraffe | cobra
נחש = snake | snack | snail | shake
צב = turtle | turkey | title | tunnel
תנין = crocodile | dinosaur | lizard | dragon
גמל = camel | camera | candle | animal
גן חיות = zoo | too | zero | farm
// --- חיות קטנות ---
דבורה = bee | beef | fly | ant
זבוב = fly | flag | bee | fry
פרפר = butterfly | butter | dragonfly | firefly
עכביש = spider | speaker | spinner | ant
נמלה = ant | aunt | and | bee
צפרדע = frog | fog | from | dog
חילזון = snail | snake | nail | sail
יתוש = mosquito | fly | spider | bee
// --- בים ובאוויר ---
כריש = shark | sharp | shake | whale
לווייתן = whale | wheel | while | shark
דולפין = dolphin | penguin | shark | pumpkin
פינגווין = penguin | pumpkin | pigeon | dolphin
יונה = pigeon | penguin | piglet | parrot
ינשוף = owl | oil | bowl | eagle
תוכי = parrot | carrot | pirate | pigeon
// --- חלקים ---
קן = nest | next | net | rest
זנב = tail | tale | tall | nail
כנף = wing | win | ring | king
נוצה = feather | father | weather | leather
--- C
// --- רבים ---
כלבים = dogs | dog | doges | dogies
חתולים = cats | cat | cates | caties
סוסים = horses | horse | horss | horsies
עכברים = mice | mouses | mices | mouse
כבשים = sheep | sheeps | sheepes | ships
דגים = fish | fishs | fishies | dish
ציפורים = birds | bird | birdes | beards
פרות = cows | cow | cowes | cowies
חזירים = pigs | pig | pigges | piges
עיזים = goats | goat | goates | coats
זאבים = wolves | wolfs | wolfes | wolf
שועלים = foxes | foxs | fox | foxies
קופים = monkeys | monkies | monkey | monkeyes
פרפרים = butterflies | butterflys | butterflyes | butterfly
זבובים = flies | flys | flyes | fly
דבורים = bees | bee | bes | beese
גורי כלבים = puppies | puppys | puppyes | puppy
תרנגולות = chickens | chicken | chickenes | kitchens
ברווזים = ducks | duck | duckes | docks
אריות = lions | lion | liones | lines
פילים = elephants | elephant | elephantes | elements
דובים = bears | bear | beares | beers
נחשים = snakes | snake | snaks | snacks
צפרדעים = frogs | frog | froges | fogs
עכבישים = spiders | spider | spideres | spidors
נמלים = ants | ant | antes | aunts
חמורים = donkeys | donkies | donkey | monkeys
תוכים = parrots | carrots | parrot | parrotes
זנבות = tails | tail | tailes | tales
כנפיים = wings | wing | winges | wins
// --- a או an ---
פיל (אחד) = an elephant | a elephant | an elephants | elephant
נמלה (אחת) = an ant | a ant | an ants | ant
ינשוף (אחד) = an owl | a owl | an owls | owl
חיה (אחת) = an animal | a animal | an animals | animal
כלב (אחד) = a dog | an dog | a dogs | dog
סוס (אחד) = a horse | an horse | a horses | horse
ציפור (אחת) = a bird | an bird | a birds | bird

=== en-words-food | מילים: אוכל ושתייה | Words: food and drinks
--- A
// --- אוכל בסיסי ---
אוכל = food | foot | fool | good
לחם = bread | beard | break | bird
חמאה = butter | better | bitter | button
גבינה = cheese | chase | choose | chess
חלב = milk | silk | mild | mill
ביצה = egg | leg | edge | eye
מים = water | waiter | winter | butter
מלח = salt | salad | soft | sold
סוכר = sugar | sweater | super | soup
בשר = meat | meet | met | meal
עוף (אוכל) = chicken | kitchen | children | cheese
אורז = rice | rise | race | ice
מרק = soup | soap | soon | shop
סלט = salad | salt | solid | sandwich
פסטה = pasta | paste | past | pizza
פיצה = pizza | pasta | piece | plaza
כריך = sandwich | sandbox | salad | sausage
דבש = honey | money | hungry | funny
ריבה = jam | jar | ham | gym
// --- פירות וירקות ---
פרי = fruit | front | flute | fresh
ירק = vegetable | table | vegetarian | fruit
תפוח = apple | pineapple | apply | able
בננה = banana | bandana | bean | lemon
תפוז = orange | organ | range | lemon
לימון = lemon | melon | lesson | lime
אבטיח = watermelon | melon | waterfall | lemon
ענבים = grapes | grass | grapefruit | groups
תות = strawberry | blueberry | cherry | straw
אגס = pear | pair | bear | peach
אפרסק = peach | beach | pear | patch
עגבנייה = tomato | potato | tornado | tomorrow
מלפפון = cucumber | computer | number | pumpkin
תפוח אדמה = potato | tomato | photo | carrot
גזר = carrot | parrot | carpet | card
בצל = onion | union | opinion | garlic
תירס = corn | corner | horn | coin
// --- שתייה ---
קפה = coffee | copy | toffee | cough
תה = tea | tie | sea | ten
מיץ = juice | joke | June | jeans
// --- מתוקים ---
עוגה = cake | lake | cook | cookie
שוקולד = chocolate | chalk | cheese | cocoa
גלידה = ice cream | ice cube | iced tea | whipped cream
עוגייה = cookie | cook | cake | candy
סוכרייה = candy | candle | sandy | cookie
// --- ארוחות ---
ארוחה = meal | meat | mail | male
ארוחת בוקר = breakfast | lunch | dinner | break
ארוחת צהריים = lunch | launch | breakfast | dinner
ארוחת ערב = dinner | diner | lunch | breakfast
// --- על השולחן ---
צלחת = plate | place | plane | late
כוס = glass | grass | class | gloss
מזלג = fork | fort | pork | spoon
כף = spoon | soon | moon | fork
סכין = knife | knight | wife | fork
בקבוק = bottle | battle | button | bottom
--- C
// --- רבים ---
ביצים = eggs | egg | egges | legs
תפוחים = apples | apple | applies | appels
בננות = bananas | banana | bananes | bananaes
תפוזים = oranges | orange | orangs | orangies
לימונים = lemons | lemon | lemones | melons
עגבניות = tomatoes | tomatos | tomato | tomatoies
תפוחי אדמה = potatoes | potatos | potato | potatoies
גזרים = carrots | carrot | carrotes | parrots
בצלים = onions | onion | oniones | unions
מלפפונים = cucumbers | cucumber | cucumberes | computers
אגסים = pears | pear | peares | pairs
אפרסקים = peaches | peachs | peach | beaches
תותים = strawberries | strawberrys | strawberry | strawberryes
עוגות = cakes | cake | cakies | caks
עוגיות = cookies | cookie | cookys | cookes
סוכריות = candies | candys | candy | candles
כריכים = sandwiches | sandwichs | sandwich | sandwichies
ירקות = vegetables | vegetable | vegetabls | vegetablies
סכינים = knives | knifes | knifs | knife
מזלגות = forks | fork | forkes | porks
כפות = spoons | spoon | spoones | moons
צלחות = plates | plate | plats | places
כוסות = glasses | glass | glasss | glassies
בקבוקים = bottles | bottle | bottls | battles
ארוחות = meals | meal | meales | mails
// --- a או an ---
תפוח (אחד) = an apple | a apple | an apples | apple
ביצה (אחת) = an egg | a egg | an eggs | egg
תפוז (אחד) = an orange | a orange | an oranges | orange
בצל (אחד) = an onion | a onion | an onions | onion
גלידה (אחת) = an ice cream | a ice cream | an ice creams | ice creams
בננה (אחת) = a banana | an banana | a bananas | banana
לימון (אחד) = a lemon | an lemon | a lemons | lemon
עגבנייה (אחת) = a tomato | an tomato | a tomatoes | tomato
כריך (אחד) = a sandwich | an sandwich | a sandwiches | sandwich

=== en-words-school | מילים: בית הספר | Words: at school
--- A
// --- אנשים בבית הספר ---
בית ספר = school | stool | pool | scholar
כיתה = class | glass | close | clash
תלמיד = student | studio | teacher | study
מורה = teacher | teach | preacher | student
מנהל = principal | principle | prince | teacher
חבר לכיתה = classmate | classroom | roommate | climate
// --- דברים ---
ספר = book | boot | back | cook
מחברת = notebook | textbook | bookcase | notice
עט = pen | pan | pin | pencil
עיפרון = pencil | pen | panel | pedal
מחק = eraser | racer | erase | razor
סרגל = ruler | rule | roller | runner
מספריים = scissors | sisters | scores | scissor
דבק = glue | blue | clue | glow
קלמר = pencil case | pen pocket | bookcase | suitcase
מחשבון = calculator | calendar | computer | collector
תיק גב = backpack | backyard | bagpack | package
לוח = board | bored | bird | bread
גיר = chalk | chair | choke | talk
נייר = paper | pepper | pipe | player
עמוד (בספר) = page | cage | pace | age
מחשב = computer | commuter | calculator | cucumber
מילון = dictionary | diary | dictation | library
שולחן כתיבה = desk | disk | dish | deck
כיסא = chair | cheer | chain | share
ספרייה = library | liberty | laboratory | dictionary
// --- לומדים ---
שיעור = lesson | lemon | listen | less
שיעורי בית = homework | housework | homeworks | homeroom
מבחן = test | text | taste | rest
תרגיל = exercise | excuse | exit | example
שאלה = question | answer | quest | station
תשובה = answer | question | anger | dancer
מילה = word | world | work | ward
משפט (במילים) = sentence | sense | science | sequence
אות = letter | litter | later | ladder
סיפור = story | store | history | storm
שפה = language | luggage | village | lounge
ציון = grade | grape | great | grand
הפסקה = break | brake | bread | brick
טעות = mistake | steak | mistook | mister
דוגמה = example | exam | simple | exercise
// --- מקצועות ---
מתמטיקה = math | match | mat | mouth
היסטוריה = history | story | mystery | historic
מוזיקה = music | magic | museum | mosaic
מדעים = science | sentence | silence | scene
אנגלית = English | England | Irish | Spanish
אמנות = art | arm | ant | are
גאוגרפיה = geography | geometry | biography | geology
--- C
// --- רבים ---
ספרים = books | book | bookes | boots
מחברות = notebooks | notebook | notesbook | notebookes
עטים = pens | pen | penes | pans
עפרונות = pencils | pencil | penciles | pencilies
מחקים = erasers | eraser | eraseres | erasors
סרגלים = rulers | ruler | rulerses | rules
כיתות = classes | classs | class | classies
תלמידים = students | student | studentes | studies
מורים = teachers | teacher | teacheres | teaches
שיעורים = lessons | lesson | lessones | lemons
מבחנים = tests | test | texts | tastes
תרגילים = exercises | exercise | exercisies | excuses
שאלות = questions | question | questiones | questiens
תשובות = answers | answer | answeres | answeries
מילים = words | word | wordes | worlds
משפטים (במילים) = sentences | sentence | sentencies | sciences
סיפורים = stories | storys | storyes | stores
מילונים = dictionaries | dictionarys | dictionary | dictionaryes
ספריות = libraries | librarys | library | libraryes
שפות = languages | language | languagies | luggages
עמודים (בספר) = pages | page | pagies | pags
כיסאות = chairs | chair | chaires | cheers
שולחנות כתיבה = desks | desk | deskes | disks
מחשבים = computers | computer | computeres | calculators
טעויות = mistakes | mistake | mistaks | mistakies
ציונים = grades | grade | gradies | grapes
שיעורי בית (הרבה) = homework | homeworks | a homework | homeworkes
// --- a או an ---
מחק (אחד) = an eraser | a eraser | an erasers | eraser
תרגיל (אחד) = an exercise | a exercise | an exercises | exercise
תשובה (אחת) = an answer | a answer | an answers | answer
דוגמה (אחת) = an example | a example | an examples | example
שיעור אנגלית (אחד) = an English lesson | a English lesson | an English lessons | English lesson
ספר (אחד) = a book | an book | a books | book
עיפרון (אחד) = a pencil | an pencil | a pencils | pencil
שאלה (אחת) = a question | an question | a questions | question
מורה (אחד) = a teacher | an teacher | a teachers | teacher

=== en-words-people | מילים: אנשים, משפחה וגוף | Words: people, family and the body
--- A
// --- אנשים ---
בן אדם = person | parson | prison | purse
גבר = man | men | mat | main
אישה = woman | women | human | warm
ילד = boy | bay | toy | buy
ילדה = girl | grill | gill | boy
תינוק = baby | body | bay | lady
חבר = friend | fried | front | field
שכן = neighbor | neighborhood | nature | number
שם = name | game | same | nail
גיל = age | egg | edge | ago
// --- משפחה ---
משפחה = family | famous | familiar | female
הורים = parents | patients | partners | presents
אבא = dad | bad | did | dead
אמא = mom | man | mop | map
אח = brother | bother | butter | broader
אחות = sister | sitter | system | brother
בן = son | sun | soon | sin
בת = daughter | doctor | laughter | dancer
סבא = grandfather | godfather | grandmother | grandson
סבתא = grandmother | grandfather | granddaughter | godmother
דוד = uncle | ankle | under | aunt
דודה = aunt | ant | art | uncle
בן דוד = cousin | cushion | cuisine | nephew
בעל = husband | wife | hundred | cousin
אישה (בת זוג) = wife | knife | wide | wives
תאומים = twins | twice | towns | wins
// --- הגוף ---
גוף = body | baby | buddy | boy
ראש = head | had | heat | hand
שיער = hair | hare | air | chair
פנים = face | fast | phase | vase
עין = eye | ear | ice | yes
אוזן = ear | eye | air | year
אף = nose | noise | knows | rose
פה = mouth | mouse | month | math
שן = tooth | teeth | too | truth
לשון = tongue | tone | thumb | toe
צוואר = neck | nick | knee | next
כתף = shoulder | soldier | should | folder
כף יד = hand | head | hat | band
זרוע = arm | army | art | harm
אצבע = finger | singer | figure | ginger
כף רגל = foot | food | fool | feet
רגל (כולה) = leg | lag | log | egg
ברך = knee | key | need | neck
בטן = stomach | stamp | storm | stock
גב = back | bag | pack | bake
לב = heart | hurt | heard | hard
עור = skin | skip | ski | sink
--- C
// --- רבים ---
ילדים = children | childs | childrens | child
גברים = men | mans | mens | man
נשים = women | womans | womens | woman
אנשים = people | peoples | person | mans
תינוקות = babies | babys | babyes | baby
חברים = friends | friend | friendes | fries
משפחות = families | familys | familyes | family
אחים = brothers | brother | brotheres | bothers
אחיות = sisters | sister | sisteres | sitters
בנים (ילדים) = boys | boies | boy | boyes
בנות (ילדות) = girls | girl | girles | grills
דודים = uncles | uncle | unclies | ankles
בני דודים = cousins | cousin | cousines | cushions
נשים (נשואות) = wives | wifes | wifs | wife
שכנים = neighbors | neighbor | neighbores | neighbories
שיניים = teeth | tooths | teeths | tooth
כפות רגליים = feet | foots | feets | foot
עיניים = eyes | eye | eyies | ears
אוזניים = ears | ear | eares | eyes
כפות ידיים = hands | hand | handes | heads
רגליים = legs | leg | leges | lags
אצבעות = fingers | finger | fingeres | singers
ברכיים = knees | knee | knies | keys
כתפיים = shoulders | shoulder | shoulderes | soldiers
גופים = bodies | bodys | bodyes | body
ראשים = heads | head | heades | hands
לבבות = hearts | heart | heartes | hurts
// --- a או an ---
דוד (אחד) = an uncle | a uncle | an uncles | uncle
דודה (אחת) = an aunt | a aunt | an aunts | aunt
עין (אחת) = an eye | a eye | an eyes | eye
אוזן (אחת) = an ear | a ear | an ears | ear
זרוע (אחת) = an arm | a arm | an arms | arm
אח (אחד) = a brother | an brother | a brothers | brother
ילדה (אחת) = a girl | an girl | a girls | girl
שן (אחת) = a tooth | an tooth | a teeth | tooth
כף רגל (אחת) = a foot | an foot | a feet | foot
אישה (אחת) = a woman | an woman | a women | woman
גבר (אחד) = a man | an man | a men | man

=== en-words-clothes | מילים: בגדים וצבעים | Words: clothes and colors
--- A
// --- בגדים ---
בגדים = clothes | cloths | closes | clouds
חולצה = shirt | short | skirt | shut
חולצת טי = T-shirt | T-short | T-skirt | tea shirt
מכנסיים = pants | pens | plants | paints
מכנסיים קצרים = shorts | shirts | short | sports
ג'ינס = jeans | genes | jams | jean
חצאית = skirt | shirt | skate | scarf
שמלה = dress | address | dream | desk
סוודר = sweater | sweeter | weather | sweat
מעיל = coat | cot | goat | cat
ז'קט = jacket | pocket | racket | packet
בגד ים = swimsuit | swim shoe | sweatsuit | spacesuit
תלבושת אחידה = uniform | unicorn | union | inform
// --- על הרגליים ---
גרביים = socks | sacks | shocks | rocks
נעליים = shoes | shows | choose | shops
נעלי ספורט = sneakers | snakes | speakers | sneezes
מגפיים = boots | boats | books | roots
סנדלים = sandals | candles | sandwiches | scandals
// --- עוד דברים ---
כובע = hat | hot | hut | cat
צעיף = scarf | scar | scare | shelf
כפפות = gloves | globes | loves | glows
חגורה = belt | bell | bolt | built
משקפיים = glasses | grasses | classes | glass
משקפי שמש = sunglasses | sunflowers | sunshine | sunscreen
כיס = pocket | packet | bucket | jacket
כפתור = button | bottom | butter | bottle
שעון יד = watch | wash | witch | match
תיק = bag | back | big | bug
מטרייה = umbrella | uniform | elbow | Cinderella
טבעת = ring | rink | wing | king
// --- צבעים ---
צבע = color | collar | cooler | caller
אדום = red | read | rod | bed
כחול = blue | blew | glue | black
ירוק = green | grin | great | gray
צהוב = yellow | fellow | pillow | hello
כתום = orange | organ | range | origin
סגול = purple | people | pupil | puzzle
ורוד = pink | pin | punk | pick
לבן = white | wide | what | wait
שחור = black | block | back | blank
חום = brown | brow | broom | crown
אפור = gray | grape | great | grab
זהב = gold | cold | good | goal
כסף (צבע) = silver | sliver | sister | silly
בהיר = light | right | night | late
כהה = dark | duck | park | dart
צבעוני = colorful | careful | cheerful | colorless
--- C
// --- צבע ואחריו הבגד ---
חולצה אדומה = a red shirt | a shirt red | red a shirt | a red shirts
שמלה כחולה = a blue dress | a dress blue | an blue dress | blue a dress
כובע ירוק = a green hat | a hat green | an green hat | a greens hat
מעיל שחור = a black coat | a coat black | black a coat | a black coats
חצאית צהובה = a yellow skirt | a skirt yellow | a yellow shirt | yellow a skirt
סוודר אפור = a gray sweater | a sweater gray | gray a sweater | a grays sweater
צעיף ורוד = a pink scarf | a scarf pink | an pink scarf | a pink scarfs
חגורה חומה = a brown belt | a belt brown | brown a belt | a browns belt
ז'קט לבן = a white jacket | a jacket white | white a jacket | a whites jacket
תיק סגול = a purple bag | a bag purple | an purple bag | a purple bags
טבעת זהב = a gold ring | a ring gold | an gold ring | gold a ring
שעון כסוף = a silver watch | a watch silver | silver a watch | a silvers watch
חולצה כתומה = an orange shirt | a orange shirt | a shirt orange | an shirt orange
מטרייה שחורה = a black umbrella | an black umbrella | an umbrella black | a umbrella black
מטרייה (אחת) = an umbrella | a umbrella | an umbrellas | umbrella
תלבושת אחידה (אחת) = a uniform | an uniform | a uniforms | an uniforms
// --- צבע ובגדים ברבים ---
נעליים שחורות = black shoes | shoes black | blacks shoes | a black shoes
גרביים לבנים = white socks | socks white | whites socks | a white socks
מכנסיים כחולים = blue pants | pants blue | blues pants | a blue pants
כפפות אדומות = red gloves | gloves red | reds gloves | a red gloves
מגפיים חומים = brown boots | boots brown | browns boots | a brown boots
חולצות ירוקות = green shirts | shirts green | greens shirts | green shirt
// --- תמיד ברבים ---
מכנסיים (זוג אחד) = pants | pant | a pants | pantses
ג'ינס (זוג אחד) = jeans | jean | a jeans | jeanses
משקפיים (זוג אחד) = glasses | glass | a glasses | glasss
מכנסיים קצרים (זוג אחד) = shorts | short | a shorts | shortses
נעליים (שתיים) = shoes | shoe | shoeses | shoies
גרביים (שניים) = socks | sock | sockes | sockies
זוג נעליים = a pair of shoes | a pair shoes | a pair of shoe | a pairs of shoes
זוג גרביים = a pair of socks | a pair socks | a pair of sock | pair a socks
זוג מכנסיים = a pair of pants | a pair pants | a pair of pant | a pants pair
// --- רבים ---
חולצות = shirts | shirt | shirtes | shorts
שמלות = dresses | dresss | dress | dressies
כובעים = hats | hat | hates | huts
צעיפים = scarves | scarfes | scarf | scarvs
מעילים = coats | coat | coates | goats
שעונים = watches | watchs | watch | watchies
כפתורים = buttons | button | buttones | bottoms
צבעים = colors | color | colores | collars

=== en-words-actions | מילים: פעלים | Words: action words
--- A
// --- כל יום ---
לאכול = to eat | to it | to heat | to hate
לשתות = to drink | to think | to drunk | to dream
לישון = to sleep | to slip | to sheep | to sweep
ללכת = to go | to grow | to get | to do
ללכת ברגל = to walk | to work | to wake | to talk
לרוץ = to run | to ran | to ring | to rain
לקפוץ = to jump | to dump | to bump | to pump
לשבת = to sit | to seat | to set | to sat
לעמוד = to stand | to stay | to stamp | to start
לבוא = to come | to came | to comb | to calm
// --- לראות, לשמוע, לדבר ---
לראות = to see | to sea | to say | to saw
להסתכל = to look | to lock | to like | to luck
לשמוע = to hear | to here | to heat | to hair
להקשיב = to listen | to lesson | to list | to glisten
לדבר = to speak | to spoke | to spell | to sneak
לשאול = to ask | to answer | to add | to task
לענות = to answer | to ask | to anger | to enter
לצחוק = to laugh | to cough | to launch | to cry
לבכות = to cry | to try | to dry | to fry
// --- בבית הספר ---
לקרוא (ספר) = to read | to red | to ride | to lead
לכתוב = to write | to right | to wrote | to white
ללמוד = to learn | to lean | to earn | to teach
ללמד = to teach | to touch | to reach | to learn
לחשוב = to think | to thank | to sink | to thing
לדעת = to know | to now | to no | to knew
להבין = to understand | to stand under | to understood | to underline
לשכוח = to forget | to forgive | to forgot | to remember
לזכור = to remember | to member | to forget | to remind
// --- לעשות דברים ---
לעשות = to do | to due | to die | to did
לשחק = to play | to pay | to pray | to plan
לעבוד = to work | to walk | to word | to worry
לגור = to live | to leave | to love | to life
לאהוב = to love | to live | to laugh | to leave
לרצות = to want | to went | to wait | to wash
לתת = to give | to gift | to gave | to live
לקחת = to take | to took | to talk | to taste
לקנות = to buy | to bye | to pay | to bought
לשלם = to pay | to play | to buy | to pray
לפתוח = to open | to often | to close | to happen
לסגור = to close | to clothes | to open | to closet
לעזור = to help | to hope | to held | to hold
לחכות = to wait | to wet | to weight | to want
להתחיל = to start | to star | to stay | to stop
לסיים = to finish | to fish | to vanish | to furnish
לעצור = to stop | to step | to shop | to top
// --- בזמן הפנוי ---
לשיר = to sing | to sign | to sink | to song
לרקוד = to dance | to chance | to dense | to date
לצייר = to draw | to drop | to drew | to drive
לשחות = to swim | to swing | to swam | to slim
לעוף = to fly | to fry | to flew | to flow
לנהוג = to drive | to dive | to drove | to ride
לבשל = to cook | to book | to cool | to bake
לנקות = to clean | to clear | to lean | to climb
לרחוץ = to wash | to watch | to wish | to waste
--- C
// --- הוא / היא ---
הוא אוכל = he eats | he eat | he eates | he eating # eat
היא שותה = she drinks | she drink | she drinkes | she drinking # drink
הוא ישן = he sleeps | he sleep | he sleepes | he sleepping # sleep
היא הולכת = she goes | she gos | she go | she going # go
הוא רץ = he runs | he run | he runns | he runes # run
היא יושבת = she sits | she sit | she sitts | she sites # sit
הוא רואה = he sees | he see | he seies | he seeing # see
היא מסתכלת = she looks | she look | she lookes | she looking # look
הוא קורא (ספר) = he reads | he read | he reades | he reading # read
היא כותבת = she writes | she write | she writs | she writting # write
הוא לומד = he learns | he learn | he learnes | he learning # learn
היא מלמדת = she teaches | she teachs | she teach | she teachies # teach
הוא משחק = he plays | he plaies | he play | he playes # play
היא עובדת = she works | she work | she workes | she working # work
הוא עושה = he does | he dos | he do | he doing # do
היא רוחצת = she washes | she washs | she wash | she washies # wash
הוא בוכה = he cries | he crys | he cry | he cryes # cry
היא עפה = she flies | she flys | she fly | she flyes # fly
הוא קונה = he buys | he buies | he buy | he buyes # buy
היא משלמת = she pays | she paies | she pay | she payes # pay
הוא מסיים = he finishes | he finishs | he finish | he finishies # finish
היא יודעת = she knows | she know | she knowes | she knowing # know
הוא שוכח = he forgets | he forget | he forgetes | he forgots # forget
היא סוגרת = she closes | she close | she closies | she closs # close
// --- עכשיו: ing ---
אוכל (עכשיו) = eating | eatting | eatin | eateing # eat
ישן (עכשיו) = sleeping | sleepping | sleping | sleeps # sleep
רץ (עכשיו) = running | runing | runeing | runs # run
יושב (עכשיו) = sitting | siting | siteing | sits # sit
שוחה (עכשיו) = swimming | swiming | swimeing | swims # swim
עוצר (עכשיו) = stopping | stoping | stopeing | stops # stop
כותב (עכשיו) = writing | writting | writeing | writes # write
רוקד (עכשיו) = dancing | danceing | danccing | dances # dance
נוהג (עכשיו) = driving | driveing | drivving | drives # drive
נותן (עכשיו) = giving | giveing | givving | gives # give
לוקח (עכשיו) = taking | takeing | takking | takes # take
בא (עכשיו) = coming | comeing | comming | comes # come
משחק (עכשיו) = playing | plaing | playying | plaiing # play
בוכה (עכשיו) = crying | criing | cring | cryying # cry
קורא (עכשיו) = reading | readding | reding | reads # read
מבשל (עכשיו) = cooking | cookking | cookeing | cooks # cook

=== en-words-describing | מילים: תארים | Words: describing words
--- A
// --- גודל וגיל ---
גדול = big | bag | pig | bug
קטן = small | smell | smile | mall
ארוך = long | lung | song | wrong
קצר = short | shirt | shout | sort
גבוה (אדם) = tall | tell | tail | toll
נמוך (מחיר) = low | law | row | slow
חדש = new | now | knew | few
ישן (לא חדש) = old | cold | odd | gold
צעיר = young | yawn | your | youth
// --- טוב ורע ---
טוב = good | god | wood | food
רע = bad | bed | dad | bat
יפה = beautiful | wonderful | careful | beauty
מכוער = ugly | angry | early | uncle
נחמד = nice | nine | rice | niece
מצחיק = funny | sunny | bunny | honey
מעניין = interesting | interested | internet | interest
משעמם = boring | bored | board | born
חשוב = important | impossible | import | imported
נכון = right | write | light | ride
לא נכון = wrong | wrote | long | strong
// --- איך מרגישים ---
שמח = happy | heavy | hurry | hobby
עצוב = sad | sat | said | bad
כועס = angry | hungry | ugly | anger
רעב = hungry | angry | Hungary | hurry
צמא = thirsty | thirty | Thursday | thirteen
עייף = tired | tried | tied | tire
חולה = sick | six | sink | stick
בריא = healthy | wealthy | heavy | health
עסוק = busy | bossy | easy | buzz
מוכן = ready | really | already | read
// --- הפכים ---
חזק = strong | string | wrong | straight
חלש = weak | week | wake | wick
מהיר = fast | first | feast | fat
איטי = slow | snow | low | show
חם = hot | hat | hit | hut
קר = cold | called | gold | could
קל (לא קשה) = easy | early | lazy | busy
קשה (לא קל) = difficult | different | delicious | dangerous
כבד = heavy | happy | heaven | healthy
קל (לא כבד) = light | right | night | late
נקי = clean | clear | clever | lean
מלוכלך = dirty | thirty | dizzy | duty
מלא = full | fool | fall | fill
ריק = empty | entry | enemy | every
פתוח = open | often | oven | upon
סגור = closed | close | clothes | closet
יקר = expensive | expansive | explosive | cheap
זול = cheap | chip | sheep | cheat
עשיר = rich | reach | ridge | poor
עני = poor | pour | pool | rich
שקט = quiet | quite | quit | quick
רועש = noisy | nosy | noise | nose
חכם = smart | small | start | smell
שונה = different | difficult | differ | deferent
--- C
// --- מאוד ---
גדול מאוד = very big | big very | very bigs | much big
קטן מאוד = very small | small very | very smalls | much small
טוב מאוד = very good | good very | much good | very goods
יפה מאוד = very beautiful | beautiful very | much beautiful | very beauty
עייף מאוד = very tired | tired very | much tired | very tire
שמח מאוד = very happy | happy very | much happy | very happily
קר מאוד = very cold | cold very | much cold | very colds
יקר מאוד = very expensive | expensive very | much expensive | very expense
מעניין מאוד = very interesting | interesting very | very interested | much interesting
קשה מאוד (לא קל) = very difficult | difficult very | much difficult | very different
// --- לא ---
לא גדול = not big | no big | big not | don't big
לא טוב = not good | good not | don't good | not goods
לא חדש = not new | no new | new not | don't new
לא רעב = not hungry | no hungry | hungry not | not angry
לא עייף = not tired | no tired | tired not | don't tired
לא יקר = not expensive | no expensive | expensive not | not expansive
לא מוכן = not ready | no ready | ready not | don't ready
לא קל (לא פשוט) = not easy | no easy | easy not | not early
לא נקי = not clean | no clean | clean not | not clear
// --- תואר ואחריו שם עצם ---
כלב גדול = a big dog | a dog big | big a dog | a bigs dog
חתול קטן = a small cat | a cat small | small a cat | a smalls cat
ספר חדש = a new book | a book new | new a book | an new book
בית ישן = an old house | a old house | a house old | an house old
סרט מעניין = an interesting movie | a interesting movie | a movie interesting | an interested movie
מבחן קל = an easy test | a easy test | a test easy | an test easy
תיק כבד = a heavy bag | a bag heavy | an heavy bag | heavy a bag
ילד שמח = a happy boy | a boy happy | an happy boy | happy a boy
ילדה חכמה = a smart girl | a girl smart | smart a girl | a smarts girl
יום יפה = a beautiful day | a day beautiful | an beautiful day | beautiful a day
חדר נקי = a clean room | a room clean | clean a room | an clean room
שאלה קשה = a difficult question | a question difficult | an difficult question | a different question
מכונית מהירה = a fast car | a car fast | fast a car | a first car
סיפור מצחיק = a funny story | a story funny | funny a story | a sunny story
// --- ברבים ---
כלבים גדולים = big dogs | bigs dogs | dogs big | a big dogs
ספרים חדשים = new books | news books | books new | a new books
ילדים שמחים = happy children | happys children | children happy | happy childrens
מכוניות יקרות = expensive cars | expensives cars | cars expensive | an expensive cars
חברים טובים = good friends | goods friends | friends good | a good friends
נעליים מלוכלכות = dirty shoes | dirties shoes | shoes dirty | a dirty shoes

=== en-words-town | מילים: בעיר | Words: in town
--- A
// --- העיר ---
עיר = city | kitty | sixty | pity
כפר = village | villa | vintage | voyage
רחוב = street | straight | sweet | stream
כביש = road | rod | ride | read
בית = house | horse | mouse | hose
בניין = building | build | bidding | billing
שכונה = neighborhood | neighbor | brotherhood | childhood
מקום = place | plate | plane | palace
כתובת = address | dress | access | actress
מפה = map | mop | nap | cap
// --- חנויות ---
חנות = store | story | star | stare
סופרמרקט = supermarket | superman | superstar | supper
שוק = market | marker | mark | basket
קניון = mall | mail | meal | small
מאפייה = bakery | battery | bake | butcher
בית מרקחת = pharmacy | farm | family | fantasy
מסעדה = restaurant | rest | restroom | resident
בית קפה = coffee shop | coffee shot | coffee ship | copy shop
// --- מקומות חשובים ---
בית חולים = hospital | hostel | hotel | house
מלון (לישון בו) = hotel | hostel | hospital | hole
בנק = bank | bench | back | band
דואר = post office | post officer | police office | box office
תחנת משטרה = police station | police state | policeman | bus station
משרד = office | officer | offer | often
מפעל = factory | victory | fact | history
בית כנסת = synagogue | church | mosque | castle
// --- בילויים ---
מוזיאון = museum | music | musician | stadium
קולנוע = movie theater | movie teacher | move theater | movie theme
תיאטרון = theater | teacher | theme | there
פארק = park | bark | pack | dark
גן שעשועים = playground | background | playroom | play grand
בריכה = pool | pull | poll | fool
אצטדיון = stadium | studio | station | student
// --- ברחוב ---
תחנת אוטובוס = bus stop | bus shop | bus step | boss stop
תחנת רכבת = train station | rain station | train stage | training station
תחנת דלק = gas station | gas stop | glass station | bus station
כיכר = square | squire | share | scare
גשר = bridge | fridge | bride | ridge
פינה = corner | corn | cover | colder
רמזור = traffic light | traffic lamp | traffic line | street light
מעבר חצייה = crosswalk | crossword | sidewalk | cross road
מדרכה = sidewalk | crosswalk | side road | sideways
שלט = sign | sing | sigh | shine
מגדל = tower | towel | town | flower
ספסל = bench | beach | bunch | branch
מזרקה = fountain | mountain | found | fourteen
--- C
// --- רבים ---
ערים = cities | citys | cityes | city
כפרים = villages | village | villagies | villas
רחובות = streets | street | streetes | straights
כבישים = roads | road | roades | rods
בתים = houses | house | housies | horses
בניינים = buildings | building | buildinges | builds
חנויות = stores | store | storees | stories
מסעדות = restaurants | restaurant | restaurantes | restrooms
מאפיות = bakeries | bakerys | bakeryes | bakery
בתי מרקחת = pharmacies | pharmacys | pharmacyes | pharmacy
בתי חולים = hospitals | hospital | hospitales | hostels
בתי מלון = hotels | hotel | hoteles | hostels
בנקים = banks | bank | bankes | benches
תחנות אוטובוס = bus stops | buses stop | bus stop | buses stops
מוזיאונים = museums | museum | museumes | musics
פארקים = parks | park | parkes | barks
גשרים = bridges | bridge | bridgs | fridges
פינות = corners | corner | corneres | corns
כיכרות = squares | square | squars | squaries
מפות = maps | map | mapes | mops
שלטים = signs | sign | signes | sings
ספסלים = benches | benchs | bench | benchies
מפעלים = factories | factorys | factoryes | factory
משרדים = offices | office | officies | officers
מקומות = places | place | placies | plates
כתובות = addresses | addresss | address | addressies
מגדלים = towers | tower | toweres | towels
// --- a או an ---
משרד (אחד) = an office | a office | an offices | office
כתובת (אחת) = an address | a address | an addresses | address
עיר (אחת) = a city | an city | a cities | city
בית חולים (אחד) = a hospital | an hospital | a hospitals | hospital
בנק (אחד) = a bank | an bank | a banks | bank
רחוב (אחד) = a street | an street | a streets | street
מוזיאון (אחד) = a museum | an museum | a museums | museum

=== en-words-nature | מילים: טבע ומזג אוויר | Words: nature and weather
--- A
// --- בשמיים ---
טבע = nature | native | future | mature
שמש = sun | son | soon | sin
ירח = moon | noon | mood | month
כוכב = star | stair | start | store
שמיים = sky | ski | shy | sea
ענן = cloud | clown | loud | could
אוויר = air | hair | ear | are
// --- מזג אוויר ---
מזג אוויר = weather | whether | feather | leather
גשם = rain | train | ran | brain
שלג = snow | slow | show | now
רוח = wind | wing | window | wine
סערה = storm | store | stream | stone
ברק = lightning | lightening | lighting | thunder
רעם = thunder | under | tender | lightning
קשת בענן = rainbow | raincoat | rainfall | elbow
ערפל = fog | frog | fig | dog
קרח = ice | eyes | ace | rice
שמשי = sunny | funny | Sunday | sunly
גשום = rainy | brainy | runny | rained
מעונן = cloudy | cloud | loudly | clowny
עם הרבה רוח = windy | window | winding | wind
חמים = warm | worm | arm | farm
קריר = cool | cook | pool | coal
יבש = dry | try | day | cry
רטוב = wet | wait | vet | west
// --- עונות ---
קיץ = summer | simmer | sooner | summit
חורף = winter | winner | window | water
אביב = spring | string | sprint | bring
סתיו = fall | fell | full | feel
// --- מים ואדמה ---
ים = sea | see | she | tea
חוף = beach | peach | bench | reach
גל = wave | wife | save | cave
נהר = river | liver | driver | rider
אגם = lake | like | cake | leak
הר = mountain | fountain | mouth | maintain
גבעה = hill | heel | hall | hole
עמק = valley | volley | alley | village
מדבר = desert | dessert | desk | deserve
יער = forest | forget | first | frost
שדה = field | filled | fill | feel
אי = island | Iceland | Ireland | inland
אבן = stone | store | stove | tone
חול = sand | send | sad | hand
אש = fire | fair | five | wire
עולם = world | word | would | wood
כדור הארץ = Earth | Heart | East | Ears
// --- צמחים ---
עץ = tree | three | free | true
פרח = flower | flour | floor | flow
עלה = leaf | leave | life | loaf
דשא = grass | glass | gas | grace
ענף = branch | brunch | bench | ranch
צמח = plant | planet | plan | plane
גינה = garden | garage | golden | pardon
--- C
// --- רבים ---
עלים = leaves | leafs | leavs | leaf
עצים = trees | tree | treies | threes
פרחים = flowers | flower | floweres | flours
כוכבים = stars | star | stares | stairs
עננים = clouds | cloud | cloudes | clowns
הרים = mountains | mountain | mountaines | fountains
נהרות = rivers | river | riveres | livers
אגמים = lakes | lake | lakies | cakes
יערות = forests | forest | forestes | forgets
גלים = waves | wave | wavs | wives
חופים = beaches | beachs | beach | peaches
ענפים = branches | branchs | branch | brunches
אבנים = stones | stone | stons | stores
איים = islands | island | islandes | inlands
שדות = fields | field | fieldes | feels
מדבריות = deserts | desert | desertes | desserts
עמקים = valleys | vallies | valley | valleyes
גבעות = hills | hill | hilles | heels
סערות = storms | storm | stormes | stories
צמחים = plants | plant | plantes | planets
גינות = gardens | garden | gardenes | gardans
// --- a או an ---
אי (אחד) = an island | a island | an islands | island
עץ (אחד) = a tree | an tree | a trees | tree
עלה (אחד) = a leaf | an leaf | a leaves | leaf
ענן (אחד) = a cloud | an cloud | a clouds | cloud
הר (אחד) = a mountain | an mountain | a mountains | mountain
פרח (אחד) = a flower | an flower | a flowers | flower
// --- תואר ואחריו שם עצם ---
יום שמשי = a sunny day | a day sunny | a sun day | sunny a day
יום גשום = a rainy day | a day rainy | a rain day | rainy a day
לילה קר = a cold night | a night cold | cold a night | an cold night
רוח חזקה = a strong wind | a wind strong | strong a wind | a strong wing
חורף קר = a cold winter | a winter cold | a cold winner | cold a winter
קיץ חם = a hot summer | a summer hot | hot a summer | an hot summer
עץ גבוה = a tall tree | a tree tall | tall a tree | a tall three

=== en-words-house | מילים: הבית | Words: the house
--- A
// --- חדרים ---
בית (המקום שלי) = home | hole | come | hope
דירה = apartment | department | compartment | appointment
חדר = room | broom | roof | zoom
מטבח = kitchen | chicken | kitten | ketchup
סלון = living room | life room | leaving room | live room
חדר שינה = bedroom | bathroom | bedtime | bad room
חדר אמבטיה = bathroom | bedroom | bathrobe | classroom
מרפסת = balcony | balloon | bacon | bakery
חצר = yard | yarn | card | hard
מוסך = garage | garbage | garden | carriage
// --- חלקי הבית ---
גג = roof | room | root | proof
קיר = wall | well | will | walk
רצפה = floor | flour | flower | door
תקרה = ceiling | sealing | selling | calling
דלת = door | floor | dear | poor
חלון = window | widow | wind | winter
מדרגות = stairs | stars | stares | chairs
מעלית = elevator | escalator | elephant | elevate
מפתח = key | knee | keep | kid
// --- רהיטים ---
רהיטים = furniture | future | furnitures | feature
שולחן = table | cable | tablet | label
כורסה = armchair | wheelchair | high chair | chairman
ספה = sofa | soda | so far | safe
מיטה = bed | bad | bid | bet
ארון בגדים = closet | close | closed | carpet
מדף = shelf | shell | self | chef
מגירה = drawer | draw | driver | dryer
מנורה = lamp | lamb | lump | lap
שטיח = carpet | carrot | pocket | cabinet
וילון = curtain | certain | carton | captain
מראה = mirror | minor | error | miracle
תמונה = picture | pitcher | pasture | mixture
שעון (על הקיר) = clock | cloak | click | lock
כרית = pillow | pillar | yellow | willow
שמיכה = blanket | blank | basket | bracelet
// --- מטבח ואמבטיה ---
מקרר = fridge | bridge | fringe | freezer
תנור = oven | open | over | even
כיור = sink | sing | think | pink
מקלחת = shower | shadow | show | shiver
אסלה = toilet | towel | ticket | tablet
מגבת = towel | tower | vowel | toilet
סבון = soap | soup | soak | rope
מברשת שיניים = toothbrush | toothpaste | hairbrush | teethbrush
מכונת כביסה = washing machine | wash machine | washing engine | watching machine
טלוויזיה = television | telephone | telescope | vision
טלפון = phone | photo | bone | foam
--- C
// --- רבים ---
חדרים = rooms | room | roomes | brooms
דירות = apartments | apartment | apartmentes | departments
מטבחים = kitchens | kitchen | kitchenes | chickens
חדרי שינה = bedrooms | bedsroom | bedroom | bedsrooms
מרפסות = balconies | balconys | balconyes | balcony
קירות = walls | wall | walles | wells
דלתות = doors | door | doores | floors
חלונות = windows | window | windowes | widows
מפתחות = keys | keies | key | keyes
שולחנות = tables | table | tablies | tablets
מיטות = beds | bed | bedes | bads
מדפים = shelves | shelfs | shelfes | shelf
מגירות = drawers | drawer | draweres | draws
מנורות = lamps | lamp | lampes | lambs
שטיחים = carpets | carpet | carpetes | carrots
וילונות = curtains | curtain | curtaines | captains
מראות = mirrors | mirror | mirrores | minors
תמונות = pictures | picture | picturs | pitchers
שעונים (על הקיר) = clocks | clock | clockes | cloaks
כריות = pillows | pillow | pillowes | pillars
שמיכות = blankets | blanket | blanketes | baskets
מגבות = towels | towel | toweles | towers
מברשות שיניים = toothbrushes | toothbrushs | teethbrushes | toothbrush
ספות = sofas | sofa | sofaes | sodas
טלפונים = phones | phone | phons | photos
// --- a או an ---
דירה (אחת) = an apartment | a apartment | an apartments | apartment
מעלית (אחת) = an elevator | a elevator | an elevators | elevator
תנור (אחד) = an oven | a oven | an ovens | oven
כורסה (אחת) = an armchair | a armchair | an armchairs | armchair
חדר (אחד) = a room | an room | a rooms | room
מטבח (אחד) = a kitchen | an kitchen | a kitchens | kitchen
מיטה (אחת) = a bed | an bed | a beds | bed
מדף (אחד) = a shelf | an shelf | a shelves | shelf
חלון (אחד) = a window | an window | a windows | window

=== en-words-time | מילים: זמן, ימים וחודשים | Words: time, days and months
--- A
// --- זמן ---
זמן = time | team | tame | dime
שנייה = second | secret | season | sector
דקה = minute | minus | mint | minor
שעה = hour | our | house | how
יום = day | they | die | date
שבוע = week | weak | wake | work
חודש = month | mouth | moth | math
שנה = year | ear | yeah | your
סוף שבוע = weekend | weekday | week | weakened
תאריך = date | data | gate | diet
לוח שנה = calendar | calculator | colander | candle
// --- חלקי היום ---
בוקר = morning | mourning | moaning | evening
צהריים = noon | moon | none | soon
אחר הצהריים = afternoon | after moon | afterward | evening
ערב = evening | even | event | morning
לילה = night | knight | light | nine
חצות = midnight | midday | middle | goodnight
// --- מתי ---
היום = today | tonight | Tuesday | tomorrow
מחר = tomorrow | tomato | tonight | yesterday
אתמול = yesterday | today | tomorrow | Saturday
עכשיו = now | no | new | know
אחר כך = later | letter | latter | ladder
בקרוב = soon | son | moon | noon
תמיד = always | all ways | also | already
אף פעם = never | ever | nearly | clever
לפעמים = sometimes | sometime | something | someone
שוב = again | against | ago | age
כבר = already | always | ready | early
מוקדם = early | easy | nearly | yearly
מאוחר = late | let | light | lake
// --- ימים מיוחדים ---
יום הולדת = birthday | Thursday | holiday | bedtime
חג = holiday | hobby | holy | hallway
חופשה = vacation | vocation | location | station
// --- ימי השבוע ---
יום ראשון = Sunday | Monday | Saturday | Friday
יום שני = Monday | Sunday | Tuesday | Wednesday
יום שלישי = Tuesday | Thursday | Monday | Wednesday
יום רביעי = Wednesday | Tuesday | Thursday | Monday
יום חמישי = Thursday | Tuesday | Friday | Wednesday
יום שישי = Friday | Thursday | Saturday | Sunday
שבת = Saturday | Sunday | Friday | Thursday
// --- חודשים ---
ינואר = January | February | June | July
פברואר = February | January | Friday | March
מרץ = March | May | April | Mars
אפריל = April | August | March | May
מאי = May | March | June | July
יוני = June | July | January | May
יולי = July | June | January | August
אוגוסט = August | April | October | July
ספטמבר = September | October | November | December
אוקטובר = October | November | September | August
נובמבר = November | December | October | September
דצמבר = December | November | September | October
--- C
// --- איך כותבים ---
יום רביעי (איות) = Wednesday | Wensday | Wendesday | Wednsday
יום שלישי (איות) = Tuesday | Tusday | Teusday | Thuesday
יום חמישי (איות) = Thursday | Thirsday | Thersday | Tursday
שבת (איות) = Saturday | Saterday | Saturdy | Satarday
יום שישי (איות) = Friday | friday | Fryday | Fraiday
יום ראשון (איות) = Sunday | Sanday | Sonday | sunday
פברואר (איות) = February | Febuary | Febrary | Februery
ינואר (איות) = January | Januery | Janury | Jenuary
אוגוסט (איות) = August | Ogust | Augost | august
ספטמבר (איות) = September | Septembar | Setember | september
דצמבר (איות) = December | Desember | Decembar | Dicember
// --- on, in, at ---
ביום שני = on Monday | in Monday | at Monday | on monday
ביום שישי = on Friday | in Friday | at Friday | to Friday
בשבת = on Saturday | in Saturday | at Saturday | of Saturday
ביום ראשון = on Sunday | in Sunday | at Sunday | on the Sunday
במרץ = in March | on March | at March | in the March
ביולי = in July | on July | at July | in the July
בדצמבר = in December | on December | at December | to December
בבוקר = in the morning | on the morning | at the morning | in morning
אחרי הצהריים = in the afternoon | on the afternoon | at the afternoon | in afternoon
בערב = in the evening | on the evening | at the evening | in evening
בלילה = at night | in night | on night | at the night
בצהריים = at noon | in noon | on noon | at the noon
בחצות = at midnight | in midnight | on midnight | at the midnight
בקיץ = in the summer | on the summer | at the summer | in a summer
בסוף השבוע = on the weekend | in the weekend | on weekend | to the weekend
// --- רבים ---
ימים = days | day | dayes | daies
שבועות = weeks | week | weekes | weaks
חודשים = months | month | monthes | mouths
שנים = years | year | yeares | ears
שעות = hours | hour | houres | ours
דקות = minutes | minute | minuts | minits
שניות = seconds | second | secondes | secrets
ימי הולדת = birthdays | birthdaies | birthday | birthsday
חגים = holidays | holidaies | holiday | holydays
לילות = nights | night | nightes | knights
// --- a או an ---
שעה (אחת) = an hour | a hour | an hours | hour
ערב (אחד) = an evening | a evening | an evenings | evening
שנה (אחת) = a year | an year | a years | year
שבוע (אחד) = a week | an week | a weeks | week

=== en-words-travel | מילים: נסיעות ותחבורה | Words: travel and transport
--- A
// --- כלי תחבורה ---
מכונית = car | cat | care | card
אוטובוס = bus | boss | buzz | bush
רכבת = train | rain | trail | tray
מטוס = airplane | airport | air plan | airline
אונייה = ship | sheep | shop | chip
סירה = boat | boot | bought | goat
אופניים = bike | bake | back | pike
אופנוע = motorcycle | bicycle | motor circle | motorway
מונית = taxi | tax | text | taxes
משאית = truck | track | trick | trunk
רכבת תחתית = subway | submarine | highway | sideway
קורקינט = scooter | shooter | scout | skater
מסוק = helicopter | airplane | elevator | helmet
// --- מקומות ודרכים ---
שדה תעופה = airport | airplane | passport | air park
תחנה = station | stadium | nation | statue
נמל = port | pot | part | sport
דרך = way | why | weigh | away
כביש מהיר = highway | hallway | highlight | high street
גבול = border | boarder | order | board
מדינה = country | county | counter | century
חוץ לארץ = abroad | aboard | broad | across
// --- לוקחים לדרך ---
טיול = trip | trap | tip | strip
טיסה = flight | fight | light | fright
כרטיס = ticket | pocket | jacket | cricket
דרכון = passport | password | airport | passenger
מזוודה = suitcase | bookcase | staircase | sweet case
מטען = luggage | language | garbage | village
מצלמה = camera | camel | came | cinema
אוהל = tent | ten | tend | dent
// --- אנשים ---
נוסע = passenger | passage | messenger | passport
נהג = driver | diver | river | drive
טייס = pilot | pirate | pillow | pile
תייר = tourist | tour | artist | florist
מדריך טיולים = guide | guard | guy | glide
// --- כיוונים ---
צפון = north | south | east | west
דרום = south | north | east | west
מזרח = east | west | north | south
מערב = west | east | north | south
ימין = right | left | light | write
שמאל = left | right | lift | let
ישר = straight | street | strange | right
רחוק = far | fur | for | four
קרוב = near | nor | never | fear
// --- בכביש ---
דלק = gas | glass | gap | guess
גלגל = wheel | whale | will | well
חגורת בטיחות = seat belt | sit belt | seat ball | safe belt
קסדה = helmet | hamlet | helper | hammer
פקק תנועה = traffic jam | traffic jar | traffic gym | traffic light
--- C
// --- רבים ---
מכוניות = cars | car | cares | cards
אוטובוסים = buses | buss | bus | busies
רכבות = trains | train | traines | rains
מטוסים = airplanes | airplane | airsplane | airports
אוניות = ships | ship | shipes | sheep
סירות = boats | boat | boates | boots
אופניים (הרבה) = bikes | bike | bikies | bakes
משאיות = trucks | truck | truckes | tracks
תחנות = stations | station | stationes | statues
שדות תעופה = airports | airsport | airport | airsports
כרטיסים = tickets | ticket | ticketes | pockets
דרכונים = passports | passport | passportes | passwords
מזוודות = suitcases | suitcase | suitscase | suitcasies
מצלמות = cameras | camera | cameraes | camels
נוסעים = passengers | passenger | passengeres | messengers
נהגים = drivers | driver | driveres | divers
טייסים = pilots | pilot | pilotes | pirates
תיירים = tourists | tourist | touristes | tours
טיסות = flights | flight | flightes | fights
אוהלים = tents | tent | tentes | tens
מדינות = countries | countrys | countryes | country
גלגלים = wheels | wheel | wheeles | whales
קסדות = helmets | helmet | helmetes | hamlets
טיולים = trips | trip | tripes | traps
גבולות = borders | border | borderes | boarders
מטען (הרבה תיקים) = luggage | luggages | a luggage | luggagies
// --- a או an ---
מטוס (אחד) = an airplane | a airplane | an airplanes | airplane
שדה תעופה (אחד) = an airport | a airport | an airports | airport
אוטובוס (אחד) = a bus | an bus | a buses | bus
רכבת (אחת) = a train | an train | a trains | train
כרטיס (אחד) = a ticket | an ticket | a tickets | ticket
מזוודה (אחת) = a suitcase | an suitcase | a suitcases | suitcase
// --- איך נוסעים ---
באוטובוס (איך נוסעים?) = by bus | with bus | in bus | by a bus
ברכבת (איך נוסעים?) = by train | with train | in train | by a train
במכונית (איך נוסעים?) = by car | with car | on car | by a car
ברגל = on foot | with foot | on feet | in foot

=== en-words-hobbies | מילים: תחביבים, ספורט ומקצועות | Words: hobbies, sports and jobs
--- A
// --- ספורט ---
תחביב = hobby | hobbit | happy | lobby
כדורגל = soccer | socks | saucer | hockey
כדורסל = basketball | baseball | basket | volleyball
כדורעף = volleyball | basketball | valleyball | handball
טניס = tennis | tens | tense | table
שחייה = swimming | swinging | spinning | skiing
ריצה = running | raining | ruling | runner
רכיבה על אופניים = cycling | recycling | circling | cyclone
התעמלות = gymnastics | gymnasium | athletics | acrobatics
שחמט = chess | chest | cheese | check
משחק = game | gum | gate | name
קבוצה = team | time | tea | theme
שחקן (ספורט) = player | prayer | payer | layer
מאמן = coach | couch | catch | coat
כדור = ball | bell | bowl | bill
שער (בכדורגל) = goal | gold | goat | girl
מנצח = winner | winter | dinner | wonder
תחרות = competition | computer | composition | completion
מדליה = medal | metal | model | middle
פרס = prize | price | prince | praise
אימון = practice | practical | princess | perfect
// --- תחביבים ---
שיר = song | sing | son | long
גיטרה = guitar | guitarist | guard | garage
פסנתר = piano | pain | pianist | plane
תופים = drums | dreams | drops | crumbs
ציור = painting | pointing | panting | paint
צילום = photography | photograph | photographer | geography
קריאה = reading | riding | leading | ready
בישול = cooking | cookie | booking | looking
סרט = movie | move | moving | movies
משחק מחשב = computer game | computer play | computer gum | game computer
טיול ברגל = hike | hide | hire | bike
דיג = fishing | finishing | wishing | fish
גינון = gardening | garden | guarding | gardener
// --- מקצועות ---
עבודה = job | jog | joy | jab
רופא = doctor | daughter | dentist | director
אחות (בבית חולים) = nurse | nose | purse | nerve
רופא שיניים = dentist | tooth doctor | dancer | scientist
שוטר = police officer | police office | police station | post officer
כבאי = firefighter | firework | fireplace | fighter
טבח (מקצוע) = cook | cooker | cookie | cooking
מהנדס = engineer | engine | engineering | English
עורך דין = lawyer | liar | layer | lower
חקלאי = farmer | former | framer | farm
זמר = singer | finger | signer | sing
שחקן (בסרטים) = actor | action | active | author
סופר = writer | waiter | rider | written
צייר = painter | printer | pointer | panther
מדען = scientist | science | dentist | student
מלצר = waiter | writer | water | winter
וטרינר = vet | wet | pet | bet
מתכנת = programmer | program | grammar | producer
--- C
// --- רבים ---
תחביבים = hobbies | hobbys | hobbyes | hobby
משחקים = games | game | gamies | gums
קבוצות = teams | team | teames | times
שחקנים (ספורט) = players | player | playeres | prayers
מאמנים = coaches | coachs | coach | couches
כדורים = balls | ball | balles | bells
שערים (בכדורגל) = goals | goal | goales | goats
מדליות = medals | medal | medales | metals
פרסים = prizes | prize | prizs | prices
שירים = songs | song | songes | sings
גיטרות = guitars | guitar | guitares | guitarists
פסנתרים = pianos | pianoes | piano | pianists
סרטים = movies | movie | movys | moves
תחרויות = competitions | competition | competitiones | computers
רופאים = doctors | doctor | doctores | daughters
אחיות (בבית חולים) = nurses | nurse | nursies | noses
רופאי שיניים = dentists | dentist | dentistes | dancers
שוטרים = police officers | polices officer | police officer | polices officers
כבאים = firefighters | firefighter | firesfighter | fireworks
עורכי דין = lawyers | lawyer | lawyeres | layers
חקלאים = farmers | farmer | farmeres | formers
זמרים = singers | singer | singeres | fingers
סופרים = writers | writer | writeres | waiters
מדענים = scientists | scientist | scientistes | sciences
מלצרים = waiters | waiter | waiteres | writers
// --- a או an ---
מהנדס (אחד) = an engineer | a engineer | an engineers | engineer
שחקן בסרטים (אחד) = an actor | a actor | an actors | actor
רופא (אחד) = a doctor | an doctor | a doctors | doctor
תחביב (אחד) = a hobby | an hobby | a hobbies | hobby
עורך דין (אחד) = a lawyer | an lawyer | a lawyers | lawyer
סרט ישן = an old movie | a old movie | a movie old | an movie old
קבוצה טובה = a good team | a team good | an good team | good a team

=== en-words-verbs2 | מילים: עוד פעלים | Words: more action words
--- A
// --- דברים ---
למצוא = to find | to fine | to found | to fund
לאבד = to lose | to loose | to lost | to close
לנצח = to win | to wine | to won | to wind
לשלוח = to send | to sand | to sent | to spend
לקבל = to get | to got | to give | to jet
להביא = to bring | to ring | to brought | to bright
לשים = to put | to pat | to pot | to pull
לזרוק = to throw | to through | to threw | to grow
לתפוס = to catch | to caught | to coach | to cash
למשוך = to pull | to push | to pool | to peel
לדחוף = to push | to pull | to bush | to rush
לבנות = to build | to built | to bill | to bend
לשבור = to break | to brake | to broke | to bake
לתקן = to fix | to fax | to mix | to fit
להשתמש = to use | to us | to used | to choose
ללבוש = to wear | to where | to were | to war
להוציא כסף = to spend | to send | to speed | to spent
// --- לחשוב ולהרגיש ---
לנסות = to try | to tree | to dry | to tray
לבחור = to choose | to chose | to chase | to cheese
להחליט = to decide | to divide | to beside | to decision
לשנות = to change | to chance | to charge | to chain
להמשיך = to continue | to contain | to count | to connect
לקוות = to hope | to hop | to help | to home
להאמין = to believe | to belief | to behave | to leave
להרגיש = to feel | to fill | to fell | to fall
לצטרך = to need | to feed | to knee | to nod
לדאוג = to worry | to sorry | to hurry | to work
להסכים = to agree | to angry | to agreed | to argue
לחלום = to dream | to drum | to cream | to drink
לחייך = to smile | to smell | to small | to mile
// --- עם אנשים ---
להראות = to show | to shop | to snow | to see
לספר (סיפור) = to tell | to tall | to told | to till
להסביר = to explain | to complain | to explore | to expect
לפגוש = to meet | to meat | to met | to melt
לבקר = to visit | to visitor | to vision | to invite
להזמין (חברים) = to invite | to invent | to visit | to inside
להתקשר = to call | to cool | to calm | to cell
// --- לזוז ---
להישאר = to stay | to stand | to star | to say
לעזוב = to leave | to live | to leaf | to left
לחזור (הביתה) = to return | to turn | to retire | to remain
להגיע = to arrive | to alive | to arrival | to drive
למהר = to hurry | to worry | to hungry | to marry
לטייל (בעולם) = to travel | to trouble | to gravel | to trail
לרכוב = to ride | to read | to road | to write
לטפס = to climb | to clean | to claim | to crime
ליפול = to fall | to fell | to fill | to feel
לבעוט = to kick | to pick | to kiss | to click
לגדול = to grow | to glow | to go | to grew
// --- סדר יום ---
להתעורר = to wake up | to walk up | to make up | to wake on
לקום = to get up | to get on | to go up | to get out
להתלבש = to get dressed | to get dress | to get address | to get dresses
להתקלח = to take a shower | to make a shower | to take shower | to do a shower
לצחצח שיניים = to brush your teeth | to wash your teeth | to brush your tooths | to brush you teeth
לנוח = to rest | to rust | to test | to reset
--- C
// --- הוא / היא ---
הוא מוצא = he finds | he find | he findes | he founds # find
היא מאבדת = she loses | she lose | she losses | she losts # lose
הוא שולח = he sends | he send | he sendes | he sents # send
היא מקבלת = she gets | she get | she getes | she gots # get
הוא מביא = he brings | he bring | he bringes | he broughts # bring
היא תופסת = she catches | she catchs | she catch | she catchies # catch
הוא דוחף = he pushes | he pushs | he push | he pushies # push
היא מתקנת = she fixes | she fixs | she fix | she fixies # fix
הוא מנסה = he tries | he trys | he try | he tryes # try
היא דואגת = she worries | she worrys | she worry | she worryes # worry
הוא ממהר = he hurries | he hurrys | he hurry | he hurryes # hurry
היא נשארת = she stays | she staies | she stay | she stayes # stay
הוא בוחר = he chooses | he choose | he choosies | he choses # choose
היא משתמשת = she uses | she use | she usees | she usies # use
הוא עוזב = he leaves | he leave | he leavs | he leafs # leave
היא מרגישה = she feels | she feel | she feeles | she fells # feel
הוא צריך = he needs | he need | he needes | he needing # need
היא לובשת = she wears | she wear | she weares | she wheres # wear
הוא מחליט = he decides | he decide | he decids | he decidies # decide
היא מתקשרת = she calls | she call | she calles | she calling # call
// --- עכשיו: ing ---
מנצח (עכשיו) = winning | wining | wineing | wins # win
שם (עכשיו) = putting | puting | puteing | puts # put
בוחר (עכשיו) = choosing | chooseing | choossing | chooses # choose
משנה (עכשיו) = changing | changeing | changging | changes # change
משתמש (עכשיו) = using | useing | ussing | uses # use
עוזב (עכשיו) = leaving | leaveing | leavving | leaves # leave
מגיע (עכשיו) = arriving | arriveing | arrivving | arrives # arrive
רוכב (עכשיו) = riding | rideing | ridding | rides # ride
מחייך (עכשיו) = smiling | smileing | smilling | smiles # smile
מקווה (עכשיו) = hoping | hopping | hopeing | hopes # hope
מקבל (עכשיו) = getting | geting | geteing | gets # get
מנסה (עכשיו) = trying | triing | tring | tryying # try
נשאר (עכשיו) = staying | staing | staiing | stayying # stay
בונה (עכשיו) = building | builting | buildding | builds # build
נופל (עכשיו) = falling | faling | fallling | falls # fall
מטפס (עכשיו) = climbing | climbbing | climing | climbs # climb
מתעורר (עכשיו) = waking up | wakeing up | wakking up | wakes up # wake up

=== en-words-phrases | מילים: ביטויים קצרים | Words: short everyday phrases
--- A
// --- שלום ותודה ---
שלום = hello | yellow | hollow | help
בוקר טוב = good morning | good evening | good night | well morning
לילה טוב = good night | good evening | good nice | god night
להתראות = goodbye | good buy | good boy | good day
נתראה מחר = see you tomorrow | see you yesterday | look you tomorrow | see your tomorrow
תודה = thank you | thanks you | tank you | think you
תודה רבה = thank you very much | thank you very many | thank you much very | thanks you very much
בבקשה (כשמבקשים) = please | police | pleasure | place
בבקשה (אחרי תודה) = you're welcome | your welcome | you welcome | you're well come
סליחה (מצטער) = sorry | sorrow | worry | story
סליחה (כדי לעבור או לשאול) = excuse me | excuse my | exercise me | sorry me
כן, בבקשה = yes, please | yes, police | yes, pleas | yes, pleased
לא, תודה = no, thanks | not, thanks | no, thank | know, thanks
// --- תשובות קצרות ---
כמובן = of course | off course | of curse | of cause
אין בעיה = no problem | not problem | none problem | no a problem
בסדר = all right | all write | all light | all rights
גם אני = me too | me to | me two | my too
עוד פעם = one more time | one more times | more one time | one time more
לא חשוב = never mind | never mine | ever mind | not mind
כל הכבוד = well done | good done | well do | well down
בהצלחה = good luck | good lock | good look | well luck
מזל טוב = congratulations | congratulation | conversations | good luck
יום הולדת שמח = happy birthday | merry birthday | happily birthday | happy birthdays
בתיאבון = enjoy your meal | enjoy you meal | enjoy your meat | good appetite
לבריאות (אחרי אפצ'י) = bless you | blessed you | bliss you | health you
שיהיה לך יום טוב = have a nice day | have a nice days | has a nice day | have nice a day
// --- אני ---
אני לא יודע = I don't know | I not know | I no know | I don't knows || אני לא יודעת =
אני לא מבין = I don't understand | I not understand | I don't understood | I no understand || אני לא מבינה =
אני רעב = I'm hungry | I hungry | I have hungry | I'm angry || אני רעבה =
אני צמא = I'm thirsty | I thirsty | I have thirsty | I'm thirty || אני צמאה =
אני עייף = I'm tired | I tired | I'm tried | I have tired || אני עייפה =
קר לי = I'm cold | I have cold | Me cold | Cold to me
חם לי = I'm hot | I have hot | Hot to me | Me hot
אני בסדר = I'm fine | I fine | I'm find | I have fine
אני מצטער = I'm sorry | I sorry | I'm sorrow | I have sorry || אני מצטערת =
אני אוהב את זה = I like it | I like | I am like it | I liking it || אני אוהבת את זה =
אני לא רוצה = I don't want | I not want | I no want | I doesn't want
יש לי שאלה = I have a question | I have question | I has a question | There is me a question
אין לי זמן = I don't have time | I no have time | I not have time | I don't has time
אני בא = I'm coming | I coming | I'm come | I'm comming || אני באה =
אני מוכן = I'm ready | I ready | I'm read | I have ready || אני מוכנה =
אני חושב שכן = I think so | I think yes | I think that yes | I thinking so || אני חושבת שכן =
אני מסכים = I agree | I am agree | I agreeing | I'm agree || אני מסכימה =
זה לא משנה = It doesn't matter | It don't matter | It not matter | It doesn't matters
// --- שאלות ---
מה השעה? = What time is it? | Which hour is now? | What time it is? | How time is it?
מה זה? = What is this? | What this? | What is these? | What are this?
איפה השירותים? = Where is the bathroom? | Where the bathroom? | Where are the bathroom? | Were is the bathroom?
כמה זה עולה? = How much is it? | How many is it? | How much it is? | How much cost it?
אתה יכול לעזור לי? = Can you help me? | Can you help I? | Can you helping me? | Can you to help me?
// --- בוא ---
בוא נלך = Let's go | Let go | Let's going | Let's to go
בוא הנה = Come here | Come hear | Came here | Come her
חכה רגע = Wait a minute | Wait a minutes | Weight a minute | Wait minute
זהירות! = Be careful! | Be care! | Be carefully! | Careful be!
מהר! = Hurry up! | Hurry on! | Worry up! | Harry up!
שב בבקשה = Please sit down | Please seat down | Please sit dawn | Please sitting down
--- C
// --- לא יודע, לא מבין ---
הוא לא יודע = He doesn't know | He don't know | He not know | He doesn't knows
היא לא מבינה = She doesn't understand | She don't understand | She not understand | She doesn't understands
אנחנו לא יודעים = We don't know | We doesn't know | We not know | We no know || אנחנו לא יודעות =
הם לא מבינים = They don't understand | They doesn't understand | They not understand | They don't understands
אנחנו לא מבינים = We don't understand | We doesn't understand | We not understand | We no understand || אנחנו לא מבינות =
// --- רעב, עייף, קר ---
הוא רעב = He's hungry | He hungry | He has hungry | He's angry
היא צמאה = She's thirsty | She thirsty | She has thirsty | She's thirty
אנחנו רעבים = We're hungry | We hungry | We have hungry | We's hungry || אנחנו רעבות =
הם עייפים = They're tired | They tired | Their tired | They're tried
היא עייפה = She's tired | She tired | She have tired | She's tried
אנחנו עייפים = We're tired | We tired | Were tired | We is tired || אנחנו עייפות =
קר לו = He's cold | He has cold | Cold to him | Him is cold
חם לנו = We're hot | We have hot | Hot to us | Us are hot
קר לה = She's cold | She has cold | Cold to her | Her is cold
הוא בסדר = He's fine | He fine | He's find | He have fine
הם בסדר = They're fine | They fine | Their fine | They is fine
אנחנו מצטערים = We're sorry | We sorry | We're sorrow | We have sorry || אנחנו מצטערות =
היא מצטערת = She's sorry | She sorry | She's sorrow | She has sorry
// --- אוהב, רוצה, יש, אין ---
הוא אוהב את זה = He likes it | He like it | He is like it | He likes
הם אוהבים את זה = They like it | They likes it | They are like it | They like
היא לא רוצה = She doesn't want | She don't want | She not want | She doesn't wants
אנחנו לא רוצים = We don't want | We doesn't want | We not want | We no want || אנחנו לא רוצות =
יש לו שאלה = He has a question | He have a question | He has question | There is him a question
יש לנו שאלה = We have a question | We has a question | We have question | There is us a question
אין לה זמן = She doesn't have time | She don't have time | She not have time | She doesn't has time
אין לנו זמן = We don't have time | We doesn't have time | We no have time | We not have time
// --- בא, מוכן, מסכים ---
אנחנו באים = We're coming | We coming | We're come | Were coming || אנחנו באות =
היא באה = She's coming | She coming | She's come | She's comming
הוא מוכן = He's ready | He ready | He's read | He has ready
אנחנו מוכנים = We're ready | We ready | We're read | We is ready || אנחנו מוכנות =
הם מוכנים = They're ready | They ready | Their ready | They is ready
אנחנו מסכימים = We agree | We are agree | We agrees | We're agree || אנחנו מסכימות =
היא מסכימה = She agrees | She agree | She is agree | She's agree
הוא חושב שכן = He thinks so | He think so | He thinks yes | He thinking so
// --- גם, לעזור ---
גם אנחנו = us too | us to | us two | our too
גם הוא = him too | him to | his too | him two
אתה יכול לעזור לנו? = Can you help us? | Can you help we? | Can you help our? | Can you to help us?
אתה יכול לעזור לו? = Can you help him? | Can you help he? | Can you help his? | Can you to help him?
מה אלה? = What are these? | What is these? | What these? | What are this?

=== en-hello | שלום! ברכות והיכרות | Hello! Greetings and meeting people
--- A
// --- שלום ולהתראות ---
שלום = hello | goodbye | please | thanks
היי = hi | bye | high | his
להתראות = goodbye | hello | welcome | good morning
ביי = bye | hi | buy | by
בוקר טוב = good morning | good night | good evening | morning good
ערב טוב = good evening | good night | good morning | evening good
לילה טוב = good night | good evening | night good | good morning
נתראה מחר = See you tomorrow | See your tomorrow | See tomorrow you | Seeing you tomorrow
נתראה אחר כך = See you later | See you late | See later you | See your later
ברוכים הבאים = welcome | well come | you're welcome | goodbye
// --- נימוסים ---
בבקשה (כשמבקשים משהו) = please | thank you | sorry | you're welcome
תודה = thank you | please | sorry | excuse me
תודה רבה = thank you very much | thank you very many | thanks you very much | thank very much you
בבקשה (כשעונים לתודה) = you're welcome | your welcome | welcome you | you welcome
סליחה (כשמצטערים) = sorry | please | thanks | welcome
סליחה (כשפונים למישהו) = excuse me | excuse you | sorry me | please me
כן = yes | no | not | yet
לא (ההפך מכן) = no | yes | now | know
כן, בבקשה = Yes, please | Yes, pleased | Yes, sorry | Yes, welcome
לא, תודה = No, thank you | Not, thank you | No, please | No, thank your
אין בעיה = no problem | not problem | no a problem | none problem
// --- מה שלומך? ---
מה שלומך? = How are you? | How you are? | How is you? | Who are you?
טוב, תודה = Fine, thank you | Fine, thanks you | Fine, please | Find, thank you
אני בסדר = I'm fine | I fine | I'm find | Me fine
ואתה? = And you? | And your? | End you? | And yours?
מצוין = great | greet | grate | gray
לא רע = not bad | no bad | not bed | bad not
מה נשמע? = What's up? | What's down? | Who's up? | What up is?
// --- היכרות ---
איך קוראים לך? = What's your name? | How's your name? | What's you name? | How are you called?
השם שלי דני = My name is Dani | My name Dani | Me name is Dani | My name are Dani
קוראים לי נועה = My name is Noa | I name is Noa | My name Noa | My names is Noa
אני תום = I'm Tom | I Tom | I'm a Tom | Me Tom
נעים מאוד = Nice to meet you | Nice meet you | Nice to meeting you | Nice to meet your
גם לי נעים מאוד = Nice to meet you too | Nice to meet you to | Nice to meet you two | Nice too meet you
מאיפה אתה? = Where are you from? | Where you from? | From where you? | Where are from you?
אני מישראל = I'm from Israel | I from Israel | I'm of Israel | I'm for Israel
בן כמה אתה? = How old are you? | How old you are? | How many old are you? | How old you?
אני בן 10 = I'm 10 years old | I have 10 years | I'm 10 years | I 10 years old || אני בת 10 =
זאת אמא שלי = This is my mom | This my mom | It my mom | This is me mom
מר כהן = Mr. Cohen | Mrs. Cohen | Sir Cohen | Man Cohen
// --- ברכות ואיחולים ---
יום טוב! = Have a nice day! | Have nice day! | Has a nice day! | Have a day nice!
בהצלחה = good luck | good lock | luck good | good lucky
יום הולדת שמח = happy birthday | birthday happy | happy birth | merry birthday
// --- הכול ביחד ---
בוקר טוב, מה שלומך? = Good morning, how are you? | Good morning, how you are? | Good night, how are you? | Morning good, how are you?
שלום, אני דנה = Hello, I'm Dana | Hello, I Dana | Hello, I'm a Dana | Goodbye, I'm Dana
תודה, גם לך = Thanks, you too | Thanks, you to | Thanks, your too | Thanks, too you
להתראות, נתראה מחר = Goodbye, see you tomorrow | Goodbye, see your tomorrow | Hello, see you tomorrow | Goodbye, see tomorrow you
סליחה, איך קוראים לך? = Excuse me, what's your name? | Excuse me, how's your name? | Excuse my, what's your name? | Excuse me, what's you name?
--- C
// --- ברכות לכל שעות היום ---
אחר צהריים טובים = good afternoon | good evening | good noon | afternoon good
בוקר טוב, אמא = Good morning, Mom | Good night, Mom | Morning good, Mom | Good evening, Mom
ערב טוב, סבא = Good evening, Grandpa | Good night, Grandpa | Evening good, Grandpa | Good morning, Grandpa
לילה טוב, אבא = Good night, Dad | Good evening, Dad | Night good, Dad | Good nights, Dad
בוקר טוב לכולם = Good morning, everyone | Good morning, every | Good mornings, everyone | Morning good, everyone
לילה טוב וחלומות מתוקים = Good night and sweet dreams | Good night and sweet dream | Good night and sweets dreams | Good evening and sweet dreams
נתראה בקרוב = See you soon | See you son | See soon you | See your soon
// --- מה שלומך? ותשובות ---
מה שלומך היום? = How are you today? | How you are today? | How is you today? | How are today you?
טוב מאוד, תודה = Very well, thank you | Very well, thanks you | Very well, please | Much well, thank you
ככה ככה = so-so | so and so | like this | such such
לא כל כך טוב = Not so good | No so good | Not so bad | So not good
אני בסדר, ומה שלומך? = I'm fine, and how are you? | I'm fine, and how you are? | I fine, and how are you? | I'm fine, and who are you?
// --- איך קוראים לו? לה? ---
איך קוראים לו? = What's his name? | What's he name? | What's her name? | How's his name?
איך קוראים לה? = What's her name? | What's she name? | What's his name? | How's her name?
קוראים לו יואב = His name is Yoav | He name is Yoav | Her name is Yoav | His name Yoav
קוראים לה מאיה = Her name is Maya | She name is Maya | His name is Maya | Her name Maya
מה שם המשפחה שלך? = What's your last name? | What's your name last? | What's you last name? | How's your last name?
// --- מאיפה? ---
אני מתל אביב = I'm from Tel Aviv | I from Tel Aviv | I'm of Tel Aviv | Me from Tel Aviv
הוא מחיפה = He's from Haifa | He from Haifa | His from Haifa | He's of Haifa
היא מירושלים = She's from Jerusalem | She from Jerusalem | Her from Jerusalem | She's of Jerusalem
אנחנו מישראל = We're from Israel | We from Israel | We're of Israel | Our from Israel
מאיפה הוא? = Where is he from? | Where he from? | From where he? | Where is from he?
מאיפה היא? = Where is she from? | Where she is from? | Where is her from? | Where she from?

=== en-be | אני...: כינויי גוף והפועל to be (am, is, are) | I am…: pronouns and the verb to be
--- A
// --- כינויי גוף ---
אני = I | you | he | we
אתה = you | I | he | your
את = you | she | I | they
הוא = he | she | it | they
היא = she | he | it | her
זה (חפץ או חיה) = it | he | she | they
אנחנו = we | they | you | I
אתם = you | we | they | he
הם = they | we | you | he
הן = they | she | we | you
// --- am, is, are ---
אני (להיות) = I am | I is | I are | I be # to be
אתה (להיות) = you are | you is | you am | you be # to be
הוא (להיות) = he is | he are | he am | he be # to be
היא (להיות) = she is | she are | she am | she be # to be
זה (להיות) = it is | it are | it am | its is # to be
אנחנו (להיות) = we are | we is | we am | we be # to be
אתם (להיות) = you are | you is | you am | your are # to be
הם (להיות) = they are | they is | they am | there are # to be
// --- הצורות הקצרות: I'm, you're, he's ---
אני (להיות, בקיצור) = I'm | Im | I'am | I's
אתה (להיות, בקיצור) = you're | your | you'r | youre
הוא (להיות, בקיצור) = he's | his | hes | he'is
היא (להיות, בקיצור) = she's | shes | she'is | her's
זה (להיות, בקיצור) = it's | its | it'is | its'
אנחנו (להיות, בקיצור) = we're | were | where | we'are
הם (להיות, בקיצור) = they're | their | there | theyre
// --- משפטים ---
אני עייף = I am tired | I tired | I is tired | I are tired || אני עייפה =
אני שמח (בקיצור) = I'm happy | I happy | I's happy | I'm a happy || אני שמחה (בקיצור) =
אתה נחמד = You are nice | You nice | You is nice | You am nice
את חכמה (בקיצור) = You're smart | Your smart | You smart | You's smart
הוא גבוה = He is tall | He tall | He are tall | She is tall
היא רופאה = She is a doctor | She a doctor | She are a doctor | He is a doctor
הכלב רעב = The dog is hungry | The dog hungry | The dog are hungry | The dog am hungry
קר היום = It is cold today | Is cold today | It cold today | It are cold today
אנחנו חברים = We are friends | We friends | We is friends | We are friend || אנחנו חברות =
אתם בבית = You are at home | You is at home | You at home | You am at home
הם בבית הספר = They are at school | They is at school | They at school | There are at school
הילדים בפארק = The children are in the park | The children is in the park | The children in the park | The childrens are in the park
אני בן 12 = I am 12 years old | I have 12 years | I am 12 years | I is 12 years old || אני בת 12 =
היא בת 9 = She is 9 years old | She has 9 years | She 9 years old | She are 9 years old
// --- שלילה: not ---
אני לא עייף = I am not tired | I not tired | I no tired | I amn't tired || אני לא עייפה =
אני לא רעב (בקיצור) = I'm not hungry | I amn't hungry | I'm no hungry | I not hungry || אני לא רעבה (בקיצור) =
הוא לא כאן = He is not here | He not here | He no is here | He are not here
היא לא עצובה (בקיצור) = She isn't sad | She aren't sad | She not sad | She no sad
אנחנו לא מאחרים (בקיצור) = We aren't late | We isn't late | We not late | We no late || אנחנו לא מאחרות (בקיצור) =
הם לא בבית = They are not at home | They not at home | They is not at home | They no are at home
זה לא נכון (בקיצור) = It isn't true | It aren't true | It not true | It no true
אתה לא לבד = You are not alone | You not alone | You is not alone | You no alone
// --- שאלות ---
אתה מוכן? = Are you ready? | Is you ready? | You ready? | Do you ready?
היא מורה? = Is she a teacher? | Are she a teacher? | She a teacher? | Does she a teacher?
הוא בבית? = Is he at home? | He at home? | Are he at home? | Does he at home?
הם אחים? = Are they brothers? | Is they brothers? | They brothers? | Are they brother?
אני צודק? = Am I right? | Is I right? | Are I right? | Do I right? || אני צודקת? =
אנחנו מאחרים? = Are we late? | Is we late? | We late? | Do we late? || אנחנו מאחרות? =
איפה אתה? = Where are you? | Where you are? | Where is you? | Where you?
מי היא? = Who is she? | Who she is? | Who are she? | Who she?
מה זה? = What is it? | What it is? | What are it? | What it?
// --- תשובות קצרות ---
כן, אני מוכן (תשובה קצרה) = Yes, I am | Yes, I'm | Yes, I is | Yes, I do || כן, אני מוכנה (תשובה קצרה) =
הוא עייף? לא (תשובה קצרה) = No, he isn't | No, he aren't | No, he not | No, he doesn't
הם כאן? כן (תשובה קצרה) = Yes, they are | Yes, they're | Yes, they is | Yes, they do
--- B
שלום, אני דני = Hello, I am Dani | Hello, I is Dani | Hello, I Dani | Hello, I are Dani
בוקר טוב, אני עייף מאוד (בקיצור) = Good morning, I'm very tired | Good morning, I very tired | Good morning, I'm tired very | Good morning, I's very tired || בוקר טוב, אני עייפה מאוד (בקיצור) =
קוראים לי תום ואני בן 11 = My name is Tom and I'm 11 | My name is Tom and I have 11 | My name Tom and I'm 11 | My name is Tom and I 11 || קוראים לי נועה ואני בת 11 = My name is Noa and I'm 11 | My name is Noa and I have 11 | My name Noa and I'm 11 | My name is Noa and I 11
מה שלומך? אני בסדר = How are you? I'm fine | How are you? I fine | How you are? I'm fine | How are you? I'm find
הוא מישראל = He is from Israel | He from Israel | He are from Israel | He is of Israel
זאת מאיה, היא חברה שלי = This is Maya, she is my friend | This is Maya, he is my friend | This is Maya, she my friend | This is Maya, she are my friend
החתול שחור = The cat is black | The cat black | The cat are black | The black is cat
התפוחים אדומים = The apples are red | The apples is red | The apples red | The apples are reds
המורה שלנו נחמדה מאוד = Our teacher is very nice | Our teacher very nice | Our teacher is nice very | Our teacher are very nice
אנחנו בכיתה = We are in the classroom | We is in the classroom | We in the classroom | We are on the classroom
הספר על השולחן = The book is on the table | The book on the table | The book are on the table | The book is in the table
אמא שלי רופאה = My mom is a doctor | My mom a doctor | My mom are a doctor | My mom she a doctor
אתה רעב? כן, מאוד = Are you hungry? Yes, very | You hungry? Yes, very | Is you hungry? Yes, very | Do you hungry? Yes, very
החולצה לא נקייה (בקיצור) = The shirt isn't clean | The shirt aren't clean | The shirt not clean | The shirt no clean
הנעליים חדשות? = Are the shoes new? | Is the shoes new? | The shoes new? | Are the shoes news?
היום יום שני = Today is Monday | Today Monday | Today are Monday | Today it Monday
השעה שלוש = It is three o'clock | Is three o'clock | It three o'clock | It are three o'clock
תודה, אתה נחמד מאוד = Thank you, you are very nice | Thank you, you very nice | Thank you, you is very nice | Thank you, your very nice
הפיל גדול והעכבר קטן = The elephant is big and the mouse is small | The elephant big and the mouse small | The elephant are big and the mouse is small | The elephant is big and the mouse small
הם לא בבית, הם בים (בקיצור) = They aren't at home, they're at the beach | They isn't at home, they're at the beach | They not at home, they at the beach | They aren't at home, their at the beach
סליחה, אני מאחר (בקיצור) = Sorry, I'm late | Sorry, I late | Sorry, I's late | Sorry, I'm lately || סליחה, אני מאחרת (בקיצור) =
אחותי בת שבע = My sister is seven years old | My sister has seven years | My sister seven years old | My sister is seven years
אנחנו לא עייפים, אנחנו רעבים (בקיצור) = We aren't tired, we're hungry | We isn't tired, we're hungry | We not tired, we hungry | We aren't tired, were hungry || אנחנו לא עייפות, אנחנו רעבות (בקיצור) =
איפה התיק? הוא בחדר = Where is the bag? It is in the room | Where the bag? It is in the room | Where is the bag? He is in the room | Where is the bag? Is in the room
חם מאוד היום = It is very hot today | Is very hot today | It very hot today | It is hot very today
לילה טוב, אתם עייפים? = Good night, are you tired? | Good night, you tired? | Good night, is you tired? | Good night, do you tired?
--- C
// --- am, is, are: הצורה המלאה ---
אני תלמיד = I am a student | I a student | I is a student | I are a student || אני תלמידה =
אתה ילד טוב = You are a good boy | You a good boy | You is a good boy | You are a boy good
הוא נהג = He is a driver | He a driver | He are a driver | She is a driver
היא זמרת = She is a singer | She a singer | She are a singer | He is a singer
היא (המכונית) מהירה = It is fast | She is fast | He is fast | It are fast
אנחנו תלמידים = We are students | We is students | We students | We are student || אנחנו תלמידות =
אתם שחקנים טובים = You are good players | You is good players | You are goods players | You good players
הם שכנים = They are neighbors | They is neighbors | They neighbors | They are neighbor
הן אחיות = They are sisters | They is sisters | She are sisters | They are sister
// --- הצורות הקצרות ---
אני בבית (בקיצור) = I'm at home | I at home | I's at home | Me at home
אתה צודק (בקיצור) = You're right | Your right | You right | You's right
הוא בן 14 (בקיצור) = He's 14 years old | His 14 years old | He has 14 years | He 14 years old
היא חולה (בקיצור) = She's sick | She sick | Her sick | She're sick
זה קל (בקיצור) = It's easy | Its easy | It easy | It're easy
אנחנו מוכנים (בקיצור) = We're ready | Were ready | We ready | We's ready || אנחנו מוכנות (בקיצור) =
אתם מצחיקים (בקיצור) = You're funny | Your funny | You funny | You's funny
הם מאנגליה (בקיצור) = They're from England | Their from England | There from England | They from England
// --- שלילה: הצורה המלאה ---
אני לא רופא = I am not a doctor | I not a doctor | I no a doctor | I amn't a doctor || אני לא רופאה =
אתה לא מאחר = You are not late | You not late | You no late | You is not late
היא לא בכיתה = She is not in the classroom | She not in the classroom | She are not in the classroom | She no in the classroom
זה לא יקר = It is not expensive | It not expensive | It are not expensive | It no expensive
אנחנו לא עצובים = We are not sad | We not sad | We is not sad | We no sad || אנחנו לא עצובות =
אתם לא ילדים קטנים = You are not little kids | You not little kids | You is not little kids | You are not kids little
הן לא מורות = They are not teachers | They not teachers | They is not teachers | They are not teacher
// --- שלילה: הצורה הקצרה ---
אני לא בטוח (בקיצור) = I'm not sure | I amn't sure | I not sure | I'm no sure || אני לא בטוחה (בקיצור) =
אתה לא זקן (בקיצור) = You aren't old | You isn't old | You not old | You no old
הוא לא עסוק (בקיצור) = He isn't busy | He aren't busy | He not busy | He amn't busy
זה לא קשה (בקיצור) = It isn't hard | It aren't hard | It not hard | It no hard
אנחנו לא רעבים (בקיצור) = We aren't hungry | We isn't hungry | We not hungry | We amn't hungry || אנחנו לא רעבות (בקיצור) =
אתם לא מוכנים (בקיצור) = You aren't ready | You isn't ready | You not ready | You no ready
הם לא חברים (בקיצור) = They aren't friends | They isn't friends | They not friends | They aren't friend
// --- שאלות ---
אני מאחר? = Am I late? | Is I late? | Are I late? | Do I late? || אני מאחרת? =
אתה חולה? = Are you sick? | Is you sick? | You sick? | Do you sick?
הוא מורה? = Is he a teacher? | Are he a teacher? | He a teacher? | Does he a teacher?
היא בת 10? = Is she 10 years old? | Has she 10 years? | She 10 years old? | Are she 10 years old?
זה רחוק? = Is it far? | Are it far? | It far? | Does it far?
אנחנו קרובים? (למקום) = Are we close? | Is we close? | We close? | Do we close? || אנחנו קרובות? (למקום) =
אתם אחים? = Are you brothers? | Is you brothers? | You brothers? | Are you brother?
הן בבית? = Are they at home? | Is they at home? | They at home? | Do they at home?
// --- תשובות קצרות ---
אתה עייף? כן (תשובה קצרה) = Yes, I am | Yes, I'm | Yes, I is | Yes, I do
אתה רעב? לא (תשובה קצרה) = No, I'm not | No, I amn't | No, I not | No, I don't
היא כאן? כן (תשובה קצרה) = Yes, she is | Yes, she's | Yes, she are | Yes, she does
היא רופאה? לא (תשובה קצרה) = No, she isn't | No, she aren't | No, she not | No, she doesn't
זה טוב? כן (תשובה קצרה) = Yes, it is | Yes, it's | Yes, it are | Yes, it does
אתם מוכנים? כן (תשובה קצרה) = Yes, we are | Yes, we're | Yes, we is | Yes, you are
אתם עייפים? לא (תשובה קצרה) = No, we aren't | No, we isn't | No, we not | No, we don't
הם מישראל? לא (תשובה קצרה) = No, they aren't | No, they isn't | No, they not | No, they don't
אני צודק? כן (תשובה קצרה) = Yes, you are | Yes, you're | Yes, I am | Yes, you is || אני צודקת? כן (תשובה קצרה) =
// --- שאלות עם מילת שאלה ---
איפה היא? = Where is she? | Where she is? | Where are she? | Where she?
איפה הם? = Where are they? | Where they are? | Where is they? | Where there are?
בן כמה הוא? = How old is he? | How old he is? | How old has he? | How old he?
מי אתם? = Who are you? | Who you are? | Who is you? | How are you?

=== en-articles | a, an, the: מתי ואיך | a, an, the: articles
--- A
// --- a או an ---
כלב = a dog | an dog | the dog | dogs
תפוח = an apple | a apple | the apple | an apples
ביצה = an egg | a egg | the egg | an eggs
חתול = a cat | an cat | the cat | a cats
תפוז = an orange | a orange | the orange | an oranges
ספר = a book | an book | the book | a books
פיל = an elephant | a elephant | the elephant | elephants
מטרייה = an umbrella | a umbrella | the umbrella | an umbrellas
שעה = an hour | a hour | the hour | an hours
אוניברסיטה = a university | an university | the university | a universities
מורה = a teacher | an teacher | the teacher | a teachers
רעיון = an idea | a idea | the idea | an ideas
// --- the ---
הכלב = the dog | a dog | an dog | dog the
התפוח = the apple | an apple | a apple | apple the
השמש = the sun | a sun | sun | an sun
הירח = the moon | a moon | moon | an moon
הילדים = the children | a children | children | an children
// --- שם תואר ושם עצם ---
כלב גדול = a big dog | an big dog | a dog big | big a dog
איש זקן = an old man | a old man | an man old | old a man
ספר מעניין = an interesting book | a interesting book | a book interesting | an book interesting
תפוח אדום = a red apple | an red apple | an apple red | a apple red
ילדה חכמה = a smart girl | an smart girl | a girl smart | smart a girl
רעיון טוב = a good idea | an good idea | an idea good | a idea good
בית ישן = an old house | a old house | a house old | an house old
הכלב הגדול = the big dog | the dog the big | the dog big | a big dog
הילדה הקטנה = the little girl | the girl the little | the little the girl | a little girl
// --- משפטים עם a / an ---
זה כלב = It is a dog | It is dog | It is an dog | It is the dog
זה תפוח = It is an apple | It is a apple | It is apple | It is the apple
היא מורה = She is a teacher | She is teacher | She is an teacher | She is the teacher
הוא שחקן = He is an actor | He is a actor | He is actor | He is the actor
אני ילד = I am a boy | I am boy | I am an boy | I am the boy || אני ילדה = I am a girl | I am girl | I am an girl | I am the girl
זאת מכונית יפה = It is a nice car | It is nice car | It is a car nice | It is an nice car
הוא חבר טוב = He is a good friend | He is good friend | He is a friend good | He is an good friend
הוא רופא טוב = He is a good doctor | He is good doctor | He is an good doctor | He is a doctor good
היא אישה מעניינת = She is an interesting woman | She is a interesting woman | She is interesting woman | She is an woman interesting
מה זה? זה עיפרון = What is it? It is a pencil | What is it? It is pencil | What is it? It is an pencil | What it is? It is a pencil
// --- משפטים עם the ---
השמיים כחולים = The sky is blue | Sky is blue | A sky is blue | The sky is a blue
הדלת פתוחה = The door is open | Door is open | A door is open | The door is an open
החתול על הכיסא = The cat is on the chair | Cat is on the chair | The cat is on chair | A cat is on a chair
זה חתול. החתול שחור = It is a cat. The cat is black | It is the cat. A cat is black | It is cat. Cat is black | It is a cat. A cat is black
// --- בלי a ובלי the ---
אמא במטבח = Mom is in the kitchen | Mom is in kitchen | The mom is in the kitchen | Mom is in a kitchen
אני בבית = I am at home | I am at the home | I am at a home | I am in home
כלבים הם חיות = Dogs are animals | The dogs are animals | Dogs are an animals | A dogs are animals
חתולים חמודים = Cats are cute | The cats are cute | A cats are cute | Cats are a cute
חלב לבן = Milk is white | The milk is white | A milk is white | Milk is a white
הם תלמידים = They are students | They are a students | They are the students | They are student
היא מאנגליה = She is from England | She is from the England | She is from an England | She from England
אנגלית קלה = English is easy | The English is easy | An English is easy | English is a easy
--- B
שלום, אני תלמיד חדש = Hello, I am a new student | Hello, I am new student | Hello, I am an new student | Hello, I am a student new || שלום, אני תלמידה חדשה =
היא לא מורה, היא תלמידה (בקיצור) = She isn't a teacher, she's a student | She isn't teacher, she's student | She isn't an teacher, she's a student | She isn't a teacher, she's student
אתה רופא? = Are you a doctor? | Are you doctor? | Are you an doctor? | Is you a doctor?
הוא שחקן? לא, הוא זמר (בקיצור) = Is he an actor? No, he's a singer | Is he a actor? No, he's a singer | Is he actor? No, he's singer | Is he an actor? No, he's an singer
הכלב שלי כלב חכם = My dog is a smart dog | My dog is smart dog | The my dog is a smart dog | My dog is an smart dog
התפוז על השולחן = The orange is on the table | An orange is on the table | Orange is on the table | The orange is on table
זה לא תפוח, זה תפוז (בקיצור) = It isn't an apple, it's an orange | It isn't a apple, it's a orange | It isn't apple, it's orange | It isn't an apple, it's a orange
אנחנו משפחה גדולה = We are a big family | We are big family | We are an big family | We are a family big
אבא שלי נהג אוטובוס = My dad is a bus driver | My dad is bus driver | My dad is an bus driver | My dad is a driver bus
סבתא שלי אישה זקנה = My grandma is an old woman | My grandma is a old woman | My grandma is old woman | My grandma is an woman old
הפיל חיה גדולה = The elephant is a big animal | The elephant is an big animal | The elephant is big animal | Elephant is a big animal
היום יום יפה = Today is a nice day | Today is nice day | Today is an nice day | Today is a day nice
המורה בכיתה = The teacher is in the classroom | Teacher is in the classroom | The teacher is in classroom | A teacher is in a classroom
הם חברים טובים = They are good friends | They are a good friends | They are the good friends | They are goods friends
את ילדה נחמדה = You are a nice girl | You are nice girl | You are an nice girl | You are a girl nice
זאת שאלה קלה = It is an easy question | It is a easy question | It is easy question | It is an question easy
הים כחול והשמש צהובה = The sea is blue and the sun is yellow | Sea is blue and sun is yellow | A sea is blue and a sun is yellow | The sea is blue and sun is yellow
פילים הם חיות גדולות = Elephants are big animals | The elephants are big animals | Elephants are a big animals | Elephants are bigs animals
אני בן 12 ואני תלמיד = I am 12 and I am a student | I am 12 and I am student | I have 12 and I am a student | I am a 12 and I am a student || אני בת 12 ואני תלמידה =
אמא שלי מורה לאנגלית = My mom is an English teacher | My mom is a English teacher | My mom is English teacher | My mom is an teacher English
זה ספר ישן = It is an old book | It is a old book | It is old book | It is an book old
החתול לא חיה גדולה (בקיצור) = The cat isn't a big animal | The cat isn't big animal | The cat isn't an big animal | The cat aren't a big animal
סליחה, אתה המורה? = Excuse me, are you the teacher? | Excuse me, are you teacher? | Excuse me, you the teacher? | Excuse me, are you an teacher?
תודה, זה רעיון מצוין = Thanks, it is an excellent idea | Thanks, it is a excellent idea | Thanks, it is excellent idea | Thanks, it is an idea excellent
--- C
// --- a או an: עוד שמות עצם ---
עיפרון = a pencil | an pencil | the pencil | a pencils
עין = an eye | a eye | the eye | an eyes
אוזן = an ear | a ear | the ear | an ears
יד = a hand | an hand | the hand | a hands
בית = a house | an house | the house | a houses
אי = an island | a island | the island | an islands
חיה = an animal | a animal | the animal | an animals
תשובה = an answer | a answer | the answer | an answers
בצל = an onion | a onion | the onion | an onions
סוס = a horse | an horse | the horse | a horses
תלבושת אחידה = a uniform | an uniform | the uniform | a uniforms
מטוס = an airplane | a airplane | the airplane | an airplanes
משרד = an office | a office | the office | an offices
דוד = an uncle | a uncle | the uncle | an uncles
דודה = an aunt | a aunt | the aunt | an aunts
שנה = a year | an year | the year | a years
// --- a או an לפני שם תואר ---
מכונית ישנה = an old car | a old car | a car old | an car old
מבחן קל = an easy test | a easy test | a test easy | an test easy
תפוז גדול = a big orange | an big orange | an orange big | a orange big
חולצה כתומה = an orange shirt | a orange shirt | a shirt orange | an shirt orange
סיפור מדהים = an amazing story | a amazing story | a story amazing | an story amazing
ביצה טרייה = a fresh egg | an fresh egg | an egg fresh | a egg fresh
פיל קטן = a small elephant | an small elephant | an elephant small | a elephant small
איש ישר = an honest man | a honest man | a man honest | an man honest
ילד שמח = a happy boy | an happy boy | a boy happy | an boy happy
חבר אמריקאי = an American friend | a American friend | a friend American | an friend American
סרט מעניין = an interesting movie | a interesting movie | a movie interesting | an movie interesting
עיר יפה = a beautiful city | an beautiful city | a city beautiful | beautiful a city
// --- the ---
הבית הישן = the old house | the house the old | the house old | an old house
המורה החדשה = the new teacher | the teacher the new | the teacher new | a new teacher
התפוח האדום = the red apple | the apple the red | the apple red | an red apple
הים = the sea | a sea | sea | an sea
העולם = the world | a world | world | an world
השמיים = the sky | a sky | sky | an sky
// --- משפטים ---
הירח יפה הלילה = The moon is beautiful tonight | Moon is beautiful tonight | A moon is beautiful tonight | The moon is a beautiful tonight
הוא מהנדס = He is an engineer | He is a engineer | He is engineer | He is the engineer
היא אחות (בבית חולים) = She is a nurse | She is nurse | She is an nurse | She is the nurse
אני שחקן כדורגל = I am a soccer player | I am soccer player | I am an soccer player | I am a player soccer || אני שחקנית כדורגל =
זה פיל = It is an elephant | It is a elephant | It is elephant | It is the elephant
זאת מטרייה = It is an umbrella | It is a umbrella | It is umbrella | It is the umbrella
הם רופאים = They are doctors | They are a doctors | They are the doctors | They are doctor
אנחנו ילדים = We are kids | We are a kids | We are the kids | We are kid || אנחנו ילדות = We are girls | We are a girls | We are the girls | We are girl
זה ספר טוב = It is a good book | It is good book | It is an good book | It is a book good
// --- בלי a ובלי the ---
מים חשובים = Water is important | The water is important | A water is important | Water is an important
סוסים מהירים = Horses are fast | The horses are fast | A horses are fast | Horses are a fast
אורז לבן = Rice is white | The rice is white | A rice is white | Rice is a white
ילדים סקרנים = Children are curious | The children are curious | A children are curious | Childrens are curious
תפוחים בריאים = Apples are healthy | The apples are healthy | An apples are healthy | Apples are a healthy
כדורגל כיף = Soccer is fun | The soccer is fun | A soccer is fun | Soccer is a fun
היום יום שישי = Today is Friday | Today is the Friday | Today is an Friday | Today Friday

=== en-plurals | רבים: dogs, boxes, children | Plurals: dogs, boxes, children
--- A
// --- מוסיפים s ---
כלבים = dogs | doges | dog's | dogies
חתולים = cats | cates | cat's | a cats
ספרים = books | bookes | book's | a books
מכוניות = cars | cares | car's | a cars
בנות = girls | girles | girl's | girlies
ימים = days | daies | dayes | day's
בנים = boys | boies | boyes | boy's
// --- מוסיפים es ---
קופסאות = boxes | boxs | boxies | box's
אוטובוסים = buses | buss | busies | bus's
כוסות = glasses | glasss | glassies | glass's
מברשות = brushes | brushs | brushies | brush's
שעוני יד = watches | watchs | watchies | watch's
עגבניות = tomatoes | tomatos | tomatoies | tomato's
תפוחי אדמה = potatoes | potatos | potatoies | potato's
שמלות = dresses | dresss | dressies | dress's
// --- y הופך ל-ies ---
תינוקות = babies | babys | babyes | baby's
ערים = cities | citys | cityes | city's
סיפורים = stories | storys | storyes | story's
מסיבות = parties | partys | partyes | party's
משפחות = families | familys | familyes | family's
// --- f הופך ל-ves ---
סכינים = knives | knifes | knifs | knivs
עלים = leaves | leafs | leafes | leavs
זאבים = wolves | wolfs | wolfes | wolvs
מדפים = shelves | shelfs | shelfes | shelvs
// --- רבים מיוחדים ---
ילדים = children | childs | childrens | childes
גברים = men | mans | mens | manes
נשים = women | womans | womens | womanes
כפות רגליים = feet | foots | feets | footes
שיניים = teeth | tooths | teeths | toothes
עכברים = mice | mouses | mices | mouse's
אנשים = people | peoples | persones | mans
כבשים = sheep | sheeps | sheepes | ships
דגים = fish | fishs | fishies | fishen
// --- עם מספרים ---
שני כלבים = two dogs | two dog | two doges | dogs two
שלושה ילדים = three children | three childs | three child | three childrens
ארבע קופסאות = four boxes | four boxs | four box | boxes four
חמש נשים = five women | five womans | five woman | five womens
שתי כפות רגליים = two feet | two foots | two foot | two feets
עשרה אנשים = ten people | ten peoples | ten persones | ten person
שש ערים = six cities | six citys | six city | six cityes
הרבה ספרים = many books | many book | many bookes | books many
// --- משפטים ---
הכלבים רעבים = The dogs are hungry | The dogs is hungry | The dog are hungry | The dogs are hungries
הילדים בבית = The children are at home | The childs are at home | The children is at home | The childrens are at home
הסכינים על השולחן = The knives are on the table | The knifes are on the table | The knives is on the table | The knife are on the table
הנשים מורות = The women are teachers | The womans are teachers | The women are teacher | The women is teachers
העכברים קטנים = The mice are small | The mouses are small | The mice is small | The mice are smalls
הם תינוקות = They are babies | They are babys | They are a babies | They are baby
השיניים שלי לבנות = My teeth are white | My tooths are white | My teeth is white | My teeth are whites
הפרחים יפים = The flowers are beautiful | The flowers are beautifuls | The flower are beautiful | The flowers is beautiful
העלים ירוקים = The leaves are green | The leafs are green | The leaves is green | The leaves are greens
--- B
שלום ילדים, מה שלומכם? = Hello children, how are you? | Hello childs, how are you? | Hello childrens, how are you? | Hello children, how you are?
החתולים שלי שחורים = My cats are black | My cats is black | My cats are blacks | My cat are black
הן זמרות טובות = They are good singers | They are goods singers | They are a good singers | They are good singer
שלושה תפוחים ותפוז = three apples and an orange | three apple and an orange | three apples and a orange | three apples and orange
שני אוטובוסים ומכונית = two buses and a car | two buss and a car | two bus and a car | two buses and car
הקופסאות לא כבדות (בקיצור) = The boxes aren't heavy | The boxs aren't heavy | The boxes isn't heavy | The boxes aren't heavies
הילדים עייפים? = Are the children tired? | Is the children tired? | Are the childs tired? | The children tired?
הגברים והנשים בעבודה = The men and women are at work | The mans and womans are at work | The men and women is at work | The mens and womens are at work
אנחנו לא תינוקות = We are not babies | We are not babys | We are not a babies | We not babies
העגבניות אדומות = The tomatoes are red | The tomatos are red | The tomatoes is red | The tomatoes are reds
הם אנשים נחמדים = They are nice people | They are nice peoples | They are a nice people | They are nices people
זאבים הם חיות = Wolves are animals | Wolfs are animals | Wolves are animal | Wolves is animals
שעוני היד ישנים = The watches are old | The watchs are old | The watches is old | The watches are olds
הערים בישראל יפות = The cities in Israel are beautiful | The citys in Israel are beautiful | The cities in Israel is beautiful | The cities in Israel are beautifuls
כפות הרגליים שלי קרות = My feet are cold | My foots are cold | My feet is cold | My feets are cold
הכבשים בשדה = The sheep are in the field | The sheeps are in the field | The sheep is in the field | The ships are in the field
אתם אחים? לא, אנחנו חברים = Are you brothers? No, we are friends | Are you brother? No, we are friend | Is you brothers? No, we are friends | Are you brothers? No, we friends || אתן אחיות? לא, אנחנו חברות = Are you sisters? No, we are friends | Are you sister? No, we are friend | Is you sisters? No, we are friends | Are you sisters? No, we friends
הדגים במים = The fish are in the water | The fishs are in the water | The fish am in the water | The fishies are in the water
הסיפורים מעניינים מאוד = The stories are very interesting | The storys are very interesting | The stories is very interesting | The stories are interesting very
המדפים גבוהים = The shelves are high | The shelfs are high | The shelves is high | The shelves are highs
שתי בנות ושלושה בנים = two girls and three boys | two girl and three boy | two girls and three boies | two girles and three boys
העכברים לא גדולים = The mice are not big | The mouses are not big | The mice is not big | The mice not big
תפוחי אדמה הם ירקות = Potatoes are vegetables | Potatos are vegetables | Potatoes are vegetable | Potatoes is vegetables
בוקר טוב, בנים ובנות = Good morning, boys and girls | Good morning, boy and girl | Good morning, boies and girls | Good morning, boys and girles
--- C
// --- מוסיפים s ---
ציפורים = birds | birdes | bird's | a birds
כיסאות = chairs | chaires | chair's | a chairs
שולחנות = tables | tabls | table's | a tables
חברים = friends | friendes | friend's | a friends
מפתחות = keys | keies | keyes | key's
צעצועים = toys | toies | toyes | toy's
קופים = monkeys | monkies | monkeyes | monkey's
// --- מוסיפים es ---
שועלים = foxes | foxs | foxies | fox's
כיתות = classes | classs | classies | class's
חופים = beaches | beachs | beachies | beach's
כריכים = sandwiches | sandwichs | sandwichies | sandwich's
משאלות = wishes | wishs | wishies | wish's
גיבורים = heroes | heros | heroies | hero's
// --- o ורק s ---
פסנתרים = pianos | pianoes | pianies | piano's
תמונות (צילומים) = photos | photoes | photies | photo's
// --- y הופך ל-ies ---
מדינות = countries | countrys | countryes | country's
זבובים = flies | flys | flyes | fly's
גברות = ladies | ladys | ladyes | lady's
גורי כלבים = puppies | puppys | puppyes | puppy's
תותים = strawberries | strawberrys | strawberryes | strawberry's
// --- f הופך ל-ves ---
חיים (הרבים של life) = lives | lifes | lifs | livs
נשים נשואות (הרבים של wife) = wives | wifes | wifs | wivs
גנבים = thieves | thiefs | thiefes | thievs
חצאים = halves | halfs | halfes | halvs
כיכרות לחם = loaves | loafs | loafes | loavs
// --- רבים מיוחדים ---
אווזים = geese | gooses | geeses | goose's
איילים = deer | deers | deeres | dears
// --- עם מספרים ---
שתי שיניים = two teeth | two tooths | two tooth | two teeths
שלושה עכברים = three mice | three mouses | three mouse | three mices
חמישה גברים = five men | five mans | five man | five mens
שבע כבשים = seven sheep | seven sheeps | seven ships | seven sheepes
ארבעה דגים = four fish | four fishs | four fishies | fish four
שמונה תינוקות = eight babies | eight babys | eight baby | eight babyes
תשעה סכינים = nine knives | nine knifes | nine knife | nine knifs
עשר עגבניות = ten tomatoes | ten tomatos | ten tomato | tomatoes ten
שתים עשרה כוסות = twelve glasses | twelve glasss | twelve glass | twelve glassies
אחד עשר ילדים = eleven children | eleven childs | eleven child | eleven childrens
שני אנשים = two people | two peoples | two person | two persones
ילד אחד = one child | one children | one childs | a one child
אישה אחת = one woman | one women | one womans | a one woman
// --- מילים בלי רבים ---
שיעורי בית = homework | homeworks | home works | houseworks
מידע = information | informations | informationes | an information
כסף = money | moneys | moneyes | a money
רהיטים = furniture | furnitures | furnituries | a furniture
השיער שלי ארוך = My hair is long | My hairs are long | My hair are long | My hairs is long
שיעורי הבית קלים = The homework is easy | The homeworks are easy | The homework are easy | The homeworks is easy
הכסף על השולחן = The money is on the table | The moneys are on the table | The money are on the table | The moneys is on the table
// --- משפטים ---
המפתחות בתיק = The keys are in the bag | The keies are in the bag | The keys is in the bag | The key are in the bag
השועלים חכמים = The foxes are smart | The foxs are smart | The foxes is smart | The foxes are smarts
האווזים לבנים = The geese are white | The gooses are white | The geese is white | The geese are whites

=== en-this-there | this, that, these, those ו־there is / there are | this, that, these, those and there is / there are
--- A
// --- this, that, these, those ---
זה (קרוב, יחיד) = this | that | these | those
זה (רחוק, יחיד) = that | this | these | those
אלה (קרוב, רבים) = these | this | that | those
אלה (רחוק, רבים) = those | this | that | these
הספר הזה = this book | these book | this books | book this
הספרים האלה = these books | this books | these book | books these
הילד ההוא = that boy | those boy | that boys | boy that
הילדים ההם = those children | that children | those child | those childs
הכלב הזה (כאן) = this dog | that dog | these dog | the dog this
הבית ההוא (שם) = that house | this house | those house | the house that
הנעליים האלה (כאן) = these shoes | this shoes | those shoes | the shoes these
ההרים ההם (שם) = those mountains | that mountains | these mountains | those mountain
// --- משפטים עם this, that, these, those ---
זה ספר (כאן) = This is a book | That is a book | These is a book | This a book
זאת אחותי (כאן) = This is my sister | This my sister | These is my sister | This are my sister
זה כלב (שם) = That is a dog | This is a dog | Those is a dog | That a dog
אלה חברים שלי (כאן) = These are my friends | This are my friends | These is my friends | These my friends
אלה ציפורים (שם) = Those are birds | That are birds | These are birds | Those is birds
הספר הזה מעניין = This book is interesting | This book interesting | These book is interesting | The book this is interesting
התפוחים האלה טעימים = These apples are tasty | This apples are tasty | These apples is tasty | These apple are tasty
המכונית ההיא מהירה = That car is fast | Those car is fast | That car fast | That car are fast
הילדים ההם רועשים = Those children are noisy | That children are noisy | Those childs are noisy | Those children is noisy
הפרחים האלה יפים = These flowers are beautiful | This flowers are beautiful | These flowers is beautiful | These flower are beautiful
הילדה ההיא חברה שלי = That girl is my friend | Those girl is my friend | That girl my friend | That girls is my friend
מה זה? (כאן) = What is this? | What this is? | What are this? | What this?
מה אלה? (שם) = What are those? | What is those? | What those are? | What are that?
מי זאת? (שם) = Who is that? | Who that is? | Who are that? | Who is those?
// --- there is, there are ---
יש (דבר אחד) = there is | there are | it is | their is
יש (כמה דברים) = there are | there is | they are | their are
אין (דבר אחד, בקיצור) = there isn't | there aren't | there not | there no
אין (כמה דברים, בקיצור) = there aren't | there isn't | there not | they aren't
יש בעיה = There is a problem | There are a problem | Is a problem | Have a problem
יש כלב בגינה = There is a dog in the yard | There are a dog in the yard | Is a dog in the yard | Have a dog in the yard
יש ספר על השולחן = There is a book on the table | There are a book on the table | There is book on the table | Their is a book on the table
יש תפוח בתיק = There is an apple in the bag | There is a apple in the bag | There are an apple in the bag | Is an apple in the bag
יש שני חתולים בבית = There are two cats in the house | There is two cats in the house | There are two cat in the house | Have two cats in the house
יש הרבה ילדים בפארק = There are many children in the park | There is many children in the park | There are many childs in the park | Their are many children in the park
יש חמישה תלמידים בכיתה = There are five students in the class | There is five students in the class | There are five student in the class | Have five students in the class
יש שלוש חנויות ברחוב = There are three stores on the street | There is three stores on the street | There are three store on the street | Have three stores on the street
// --- אין: there isn't, there aren't ---
אין חלב במקרר (בקיצור) = There isn't any milk in the fridge | There aren't any milk in the fridge | There no milk in the fridge | Isn't any milk in the fridge
אין כלב בבית (בקיצור) = There isn't a dog in the house | There aren't a dog in the house | There not a dog in the house | There isn't dog in the house
אין ילדים בכיתה (בקיצור) = There aren't any children in the class | There isn't any children in the class | There aren't any childs in the class | There no children in the class
אין ספרים על המדף (בקיצור) = There aren't any books on the shelf | There isn't any books on the shelf | There aren't any book on the shelf | There not any books on the shelf
// --- שאלות ותשובות קצרות ---
יש חתול בגינה? = Is there a cat in the yard? | There is a cat in the yard? | Are there a cat in the yard? | Does there a cat in the yard?
יש תפוחים במטבח? = Are there any apples in the kitchen? | Is there any apples in the kitchen? | There are any apples in the kitchen? | Are there any apple in the kitchen?
יש בנק ברחוב הזה? = Is there a bank on this street? | Are there a bank on this street? | There is a bank on this street? | Is there bank on this street?
יש חתול? כן (תשובה קצרה) = Yes, there is | Yes, it is | Yes, there are | Yes, there's
יש ילדים? לא (תשובה קצרה) = No, there aren't | No, there isn't | No, they aren't | No, there not
--- B
שלום, זה דני = Hello, this is Dani | Hello, these is Dani | Hello, this Dani | Hello, this are Dani
זאת אמא שלי והיא רופאה = This is my mom and she is a doctor | This my mom and she is a doctor | This is my mom and she is doctor | These is my mom and she is a doctor
אלה ההורים שלי (כאן) = These are my parents | This are my parents | These is my parents | These my parents
יש פיל גדול בגן החיות = There is a big elephant in the zoo | There is an big elephant in the zoo | There are a big elephant in the zoo | There is a elephant big in the zoo
יש שלוש קופסאות על הרצפה = There are three boxes on the floor | There is three boxes on the floor | There are three boxs on the floor | There are three box on the floor
יש שני גברים בחדר = There are two men in the room | There are two mans in the room | There is two men in the room | There are two mens in the room
הנשים האלה מורות = These women are teachers | This women are teachers | These womans are teachers | These women is teachers
התינוק הזה חמוד = This baby is cute | These baby is cute | This baby cute | This baby are cute
התינוקות האלה עייפים = These babies are tired | This babies are tired | These babys are tired | These babies is tired
המכונית ההיא לא חדשה (בקיצור) = That car isn't new | Those car isn't new | That car aren't new | That car not new
הספרים ההם ישנים? = Are those books old? | Is those books old? | Are that books old? | Those books old?
אין אוטובוסים היום (בקיצור) = There aren't any buses today | There isn't any buses today | There aren't any buss today | There aren't any bus today
יש תפוז על הצלחת = There is an orange on the plate | There is a orange on the plate | There are an orange on the plate | There is orange on the plate
יש מורה חדש בבית הספר = There is a new teacher at school | There is new teacher at school | There are a new teacher at school | There is a teacher new at school
זה לא כלב, זה זאב! (שם, בקיצור) = That isn't a dog, that's a wolf! | That aren't a dog, that's a wolf! | That isn't dog, that's wolf! | Those isn't a dog, that's a wolf!
יש עכברים בבית? = Are there any mice in the house? | Is there any mice in the house? | Are there any mouses in the house? | There are any mice in the house?
בוקר טוב, יש ארוחת בוקר? = Good morning, is there breakfast? | Good morning, are there breakfast? | Good morning, there is breakfast? | Good morning, is their breakfast?
הילדים האלה אחים = These children are brothers | This children are brothers | These childs are brothers | These children is brothers
יש שבעה ימים בשבוע = There are seven days in a week | There is seven days in a week | There are seven day in a week | Have seven days in a week
האיש ההוא נהג אוטובוס = That man is a bus driver | Those man is a bus driver | That man is bus driver | That men is a bus driver
מי הילדים ההם? = Who are those children? | Who is those children? | Who are that children? | Who those children are?
יש סכין על השולחן? = Is there a knife on the table? | Are there a knife on the table? | Is there knife on the table? | There is a knife on the table?
יש הרבה אנשים באוטובוס = There are many people on the bus | There is many people on the bus | There are many peoples on the bus | There are many person on the bus
העלים האלה צהובים = These leaves are yellow | This leaves are yellow | These leafs are yellow | These leaves is yellow
אין שמש היום (בקיצור) = There isn't any sun today | There aren't any sun today | There not any sun today | It isn't any sun today
--- C
// --- this / these, that / those ---
הכיסא הזה = this chair | these chair | this chairs | chair this
הכיסאות האלה = these chairs | this chairs | these chair | chairs these
האישה ההיא = that woman | those woman | that women | woman that
הנשים ההן = those women | that women | those woman | those womans
העץ הזה (כאן) = this tree | that tree | these tree | the tree this
העצים ההם (שם) = those trees | these trees | that trees | those tree
הקופסה הזאת = this box | these box | this boxes | box this
הקופסאות האלה = these boxes | this boxes | these boxs | these box
האיש הזה = this man | these man | this men | man this
האנשים האלה = these people | this people | these peoples | these person
העיר ההיא (שם) = that city | this city | those city | that cities
הערים ההן (שם) = those cities | these cities | that cities | those citys
השבוע הזה = this week | these week | this weeks | week this
הימים האלה = these days | this days | these day | these daies
// --- משפטים ---
זה חבר שלי (כאן) = This is my friend | These is my friend | This my friend | This are my friend
זה הבית שלי (שם) = That is my house | Those is my house | That my house | That are my house
אלה הנעליים שלי (כאן) = These are my shoes | This are my shoes | These is my shoes | These my shoes
אלה הספרים שלי (שם) = Those are my books | That are my books | Those is my books | Those my books
זה לא העיפרון שלי (כאן, בקיצור) = This isn't my pencil | These isn't my pencil | This aren't my pencil | This not my pencil
אלה לא המפתחות שלי (כאן, בקיצור) = These aren't my keys | This aren't my keys | These isn't my keys | These not my keys
זה לא חתול (שם, בקיצור) = That isn't a cat | Those isn't a cat | That aren't a cat | That not a cat
אלה לא כלבים (שם, בקיצור) = Those aren't dogs | That aren't dogs | Those isn't dogs | Those not dogs
זה התיק שלך? (כאן) = Is this your bag? | This is your bag? | Are this your bag? | Is these your bag?
אלה העפרונות שלך? (כאן) = Are these your pencils? | Is these your pencils? | These are your pencils? | Are this your pencils?
זה אח שלך? (שם) = Is that your brother? | That is your brother? | Are that your brother? | Is those your brother?
אלה ההורים שלך? (שם) = Are those your parents? | Is those your parents? | Those are your parents? | Are that your parents?
החולצה הזאת יקרה = This shirt is expensive | These shirt is expensive | This shirt expensive | This shirt are expensive
המכנסיים האלה קצרים = These pants are short | This pants is short | These pants is short | This pants are short
// --- there is / there are ---
יש חתול = There is a cat | There are a cat | There is cat | Is a cat
יש חתולים = There are cats | There is cats | Their are cats | There are cat
יש כמה תפוחים = There are some apples | There is some apples | There are some apple | There are any apples
יש קצת חלב = There is some milk | There are some milk | There is a milk | There is any milk
יש עשרה שולחנות בכיתה = There are ten tables in the classroom | There is ten tables in the classroom | There are ten table in the classroom | Their are ten tables in the classroom
יש ציפור על הגג = There is a bird on the roof | There are a bird on the roof | There is bird on the roof | Have a bird on the roof
יש מסיבה היום = There is a party today | There are a party today | Is a party today | Have a party today
יש מים בבקבוק = There is water in the bottle | There are water in the bottle | There is a water in the bottle | Is water in the bottle
יש שאלה (בקיצור) = There's a question | Their's a question | There a question | Theirs a question
// --- אין ---
אין מורה בכיתה (בקיצור) = There isn't a teacher in the classroom | There aren't a teacher in the classroom | There isn't teacher in the classroom | There no teacher in the classroom
אין מים (בקיצור) = There isn't any water | There aren't any water | There not any water | There isn't a water
אין כיסאות (בקיצור) = There aren't any chairs | There isn't any chairs | There aren't any chair | There no any chairs
אין עוגיות בקופסה (בקיצור) = There aren't any cookies in the box | There isn't any cookies in the box | There aren't some cookies in the box | There aren't any cookys in the box
אין טלוויזיה בחדר שלי = There is not a TV in my room | There are not a TV in my room | There not a TV in my room | There is not TV in my room
אין חנויות כאן = There are not any stores here | There is not any stores here | There are not any store here | There not any stores here
// --- שאלות ותשובות קצרות ---
יש שאלות? = Are there any questions? | Is there any questions? | There are any questions? | Are there any question?
יש מחשב בכיתה? = Is there a computer in the classroom? | Are there a computer in the classroom? | There is a computer in the classroom? | Is there computer in the classroom?
יש חלב? = Is there any milk? | Are there any milk? | There is any milk? | Is there a milk?
יש חיות בחווה? = Are there any animals on the farm? | Is there any animals on the farm? | Are there any animal on the farm? | There are any animals on the farm?
יש בעיה? לא (תשובה קצרה) = No, there isn't | No, there aren't | No, it isn't | No, there not
יש שאלות? כן (תשובה קצרה) = Yes, there are | Yes, there is | Yes, they are | Yes, there're

=== en-have | יש לי: have / has | I have, she has: have and has
--- A
// --- have או has ---
יש לי = I have | I has | I am have | there is me # have
יש לך = you have | you has | you are have | your have # have
יש לו = he has | he have | he haves | his has # have
יש לה = she has | she have | she haves | her has # have
יש לזה (חיה או חפץ) = it has | it have | its has | it haves # have
יש לנו = we have | we has | we are have | our have # have
יש לכם = you have | you has | yours have | you haves # have
יש להם = they have | they has | their have | there have # have
יש להן = they have | they has | them have | she have # have
// --- משפטים קצרים ---
יש לי כלב = I have a dog | I has a dog | I have dog | There is to me a dog
יש לך אח = You have a brother | You has a brother | You have brother | You are a brother
יש לו אחות = He has a sister | He have a sister | She has a sister | His has a sister
יש לה חתול = She has a cat | She have a cat | He has a cat | Her has a cat
יש לנו בית גדול = We have a big house | We has a big house | We have a house big | We have big house
יש לכם מכונית = You have a car | You has a car | You have car | Your have a car
יש להם שלושה ילדים = They have three children | They has three children | They have three childs | Their have three children
לכלב יש זנב ארוך = The dog has a long tail | The dog have a long tail | The dog has a tail long | The dog is a long tail
// --- שם עצם בתחילת המשפט ---
לאח שלי יש אופניים = My brother has a bike | My brother have a bike | My brother has bike | To my brother has a bike
לאמא שלי יש מכונית אדומה = My mom has a red car | My mom have a red car | My mom has a car red | My mom has red car
לילדים יש כדור = The children have a ball | The children has a ball | The childrens have a ball | The children have ball
לדני יש שני אחים = Dani has two brothers | Dani have two brothers | Dani has two brother | To Dani has two brothers
לדני ולנועה יש כלב = Dani and Noa have a dog | Dani and Noa has a dog | Dani and Noa have dog | Dani and Noa haves a dog
למורה יש ספר = The teacher has a book | The teacher have a book | The teacher has book | The teacher is a book
לחתולים יש זנבות = Cats have tails | Cats has tails | Cats have a tails | Cats haves tails
להורים שלי יש חנות = My parents have a store | My parents has a store | My parent have a store | My parents have store
לציפור יש כנפיים = A bird has wings | A bird have wings | A bird has wing | A bird haves wings
// --- גוף ומראה ---
יש לה עיניים כחולות = She has blue eyes | She have blue eyes | She has eyes blue | She has blues eyes
יש לו שיער קצר = He has short hair | He have short hair | He has a short hair | He has hair short
יש לי שיער ארוך = I have long hair | I has long hair | I have a long hair | I have hair long
יש לי שתי ידיים = I have two hands | I has two hands | I have two hand | I am two hands
לפיל יש אוזניים גדולות = An elephant has big ears | An elephant have big ears | An elephant has bigs ears | An elephant has ears big
יש לה שיניים לבנות = She has white teeth | She has white tooths | She have white teeth | She has teeth white
לתינוק יש כפות רגליים קטנות = The baby has small feet | The baby have small feet | The baby has small foots | The baby has smalls feet
// --- have או be? ---
יש לי שאלה = I have a question | I has a question | I have question | I am a question
יש לי רעיון = I have an idea | I have a idea | I has an idea | I have idea
יש לי כאב ראש = I have a headache | I have headache | I has a headache | I am a headache
יש לנו שיעור אנגלית היום = We have an English lesson today | We has an English lesson today | We have a English lesson today | We have English lesson today
יש לה הרבה חברים = She has many friends | She have many friends | She has many friend | She has much friends
יש לנו זמן = We have time | We has time | We have a time | We are time
יש לי שיעורי בית = I have homework | I have homeworks | I has homework | I have a homework
יש להם כסף = They have money | They has money | They have moneys | They have a money
יש לך מזל = You are lucky | You have lucky | You has lucky | You are luck
אני רעב = I am hungry | I have hungry | I has hungry | I hungry || אני רעבה =
קר לי = I am cold | I have cold | It is cold me | Me cold
// --- דברים ---
יש לי מחשב חדש = I have a new computer | I has a new computer | I have a computer new | I have new computer
יש לה שמלה יפה = She has a beautiful dress | She have a beautiful dress | She has beautiful dress | She has a dress beautiful
יש לו טלפון = He has a phone | He have a phone | He has phone | He is a phone
יש לנו שני חתולים וכלב = We have two cats and a dog | We has two cats and a dog | We have two cat and a dog | We have two cats and dog
--- B
שלום, אני דני ויש לי כלב (בקיצור) = Hello, I'm Dani and I have a dog | Hello, I'm Dani and I has a dog | Hello, I Dani and I have a dog | Hello, I'm Dani and I have dog
יש לי אח והוא בן שמונה = I have a brother and he is eight | I has a brother and he is eight | I have a brother and he has eight | I have brother and he is eight
היא גבוהה ויש לה שיער ארוך = She is tall and she has long hair | She is tall and she have long hair | She tall and she has long hair | She is tall and she has a long hair
יש לנו מורה חדשה והיא נחמדה = We have a new teacher and she is nice | We has a new teacher and she is nice | We have new teacher and she is nice | We have a new teacher and she nice
זה דני, יש לו שלוש אחיות = This is Dani, he has three sisters | This is Dani, he have three sisters | This is Dani, he has three sister | These is Dani, he has three sisters
לילדים האלה יש אופניים חדשים = These children have new bikes | These children has new bikes | This children have new bikes | These childs have new bikes
לאיש ההוא יש כובע מצחיק = That man has a funny hat | That man have a funny hat | Those man has a funny hat | That man has a hat funny
יש לי תפוח ותפוז = I have an apple and an orange | I have a apple and a orange | I has an apple and an orange | I have apple and orange
יש לה שני תינוקות = She has two babies | She has two babys | She have two babies | She has two baby
לחקלאי יש הרבה כבשים = The farmer has many sheep | The farmer has many sheeps | The farmer have many sheep | The farmer has much sheeps
יש כאן חתול ויש לו עיניים ירוקות = There is a cat here and it has green eyes | There is a cat here and it have green eyes | There are a cat here and it has green eyes | There is a cat here and it has eyes green
אנחנו משפחה גדולה, יש לנו חמישה ילדים = We are a big family, we have five children | We are a big family, we has five children | We are a big family, we have five childs | We are big family, we have five children
לסבא שלי יש מכונית ישנה = My grandpa has an old car | My grandpa has a old car | My grandpa have an old car | My grandpa has an car old
למורים יש חדר בבית הספר = The teachers have a room at school | The teachers has a room at school | The teacher have a room at school | The teachers have room at school
יש לי כאב ראש ואני עייף = I have a headache and I am tired | I have a headache and I tired | I am a headache and I have tired | I has a headache and I am tired || יש לי כאב ראש ואני עייפה =
תודה, יש לי מים = Thanks, I have water | Thanks, I has water | Thanks, I have a water | Thanks, there is me water
לכלב יש ארבע רגליים = A dog has four legs | A dog have four legs | A dog has four leg | A dog is four legs
הן אחיות ויש להן חדר גדול = They are sisters and they have a big room | They are sisters and they has a big room | They is sisters and they have a big room | They are sisters and they have big room
יש לנו מבחן היום = We have a test today | We has a test today | We have test today | We are a test today
יש לו אוזניים גדולות ואף קטן = He has big ears and a small nose | He have big ears and a small nose | He has bigs ears and a small nose | He has big ears and small nose
לנועה יש חברה מאנגליה = Noa has a friend from England | Noa have a friend from England | Noa has friend from England | To Noa has a friend from England
ערב טוב, יש לי חדשות טובות = Good evening, I have good news | Good evening, I has good news | Good evening, I have a good news | Good evening, I have goods news
היא לא עצובה, יש לה הרבה חברים (בקיצור) = She isn't sad, she has many friends | She isn't sad, she have many friends | She not sad, she has many friends | She isn't sad, she has many friend
לאנשים יש שתי עיניים = People have two eyes | People has two eyes | Peoples have two eyes | People have two eye
--- C
// --- משפחה: כל הגופים ---
יש לי אחות קטנה = I have a little sister | I has a little sister | I have a sister little | I have little sister
יש לך משפחה גדולה = You have a big family | You has a big family | You have big family | You have a family big
יש לו סבא וסבתא = He has a grandpa and a grandma | He have a grandpa and a grandma | His has a grandpa and a grandma | He haves a grandpa and a grandma
יש לה שני דודים = She has two uncles | She have two uncles | She has two uncle | Her has two uncles
יש לנו בן דוד באמריקה = We have a cousin in America | We has a cousin in America | We have cousin in America | Our have a cousin in America
יש לכם סבתא נחמדה = You have a nice grandma | You has a nice grandma | You have nice grandma | You have a grandma nice
יש להם תינוק חדש = They have a new baby | They has a new baby | They have new baby | Their have a new baby
יש להן אח גדול = They have a big brother | They has a big brother | She have a big brother | They have a brother big
// --- חיות מחמד ---
יש לי דג זהב = I have a goldfish | I has a goldfish | I have goldfish | I am a goldfish
יש לך ארנב לבן = You have a white rabbit | You has a white rabbit | You have a rabbit white | You have an white rabbit
יש לו סוס = He has a horse | He have a horse | He has an horse | He haves a horse
יש לה שלושה עכברים = She has three mice | She has three mouses | She have three mice | She has three mouse
יש לנו כלב וחתול = We have a dog and a cat | We has a dog and a cat | We have dog and cat | We are a dog and a cat
יש להם הרבה חיות = They have many animals | They has many animals | They have many animal | They have much animals
// --- it has ---
יש לו (לבית) גג אדום = It has a red roof | It have a red roof | He has a red roof | It has a roof red
יש לה (למכונית) ארבעה גלגלים = It has four wheels | It have four wheels | She has four wheels | It has four wheel
יש לו (לחדר) שני חלונות = It has two windows | It have two windows | It has two window | Its has two windows
// --- שם עצם בתחילת המשפט ---
לאבא שלי יש זקן = My dad has a beard | My dad have a beard | My dad has beard | To my dad has a beard
לאחותי יש חדר גדול = My sister has a big room | My sister have a big room | My sister has big room | My sister has a room big
לחברים שלי יש כדורגל = My friends have a soccer ball | My friends has a soccer ball | My friend have a soccer ball | My friends have soccer ball
לנועה יש אופניים ורודים = Noa has a pink bike | Noa have a pink bike | Noa has a bike pink | Noa has pink bike
לתום ולי יש רעיון = Tom and I have an idea | Tom and I has an idea | Tom and I have a idea | Tom and me has an idea
לכלב שלי יש צעצוע = My dog has a toy | My dog have a toy | My dog has toy | My dog is a toy
לחתול יש אף ורוד = The cat has a pink nose | The cat have a pink nose | The cat has a nose pink | The cat has pink nose
לסבתא יש משקפיים = Grandma has glasses | Grandma have glasses | Grandma has a glasses | Grandma haves glasses
לשכנים יש בריכה = The neighbors have a pool | The neighbors has a pool | The neighbor have a pool | The neighbors have pool
לבית הספר יש ספרייה = The school has a library | The school have a library | The school has library | The school haves a library
לנשים האלה יש ילדים = These women have children | These women has children | This women have children | These womans have children
לאנשים האלה יש כרטיסים = These people have tickets | These people has tickets | This people have tickets | These peoples have tickets
לכל ילד יש ספר = Every child has a book | Every child have a book | Every children has a book | Every child has book
// --- גוף ומראה ---
יש לי עיניים חומות = I have brown eyes | I has brown eyes | I have eyes brown | I have browns eyes
יש לך ידיים קרות = You have cold hands | You has cold hands | You have colds hands | You have hands cold
יש לו רגליים ארוכות = He has long legs | He have long legs | He has longs legs | He has legs long
יש לה שיער שחור = She has black hair | She have black hair | She has a black hair | She has hair black
יש לנו עשר אצבעות = We have ten fingers | We has ten fingers | We have ten finger | We are ten fingers
יש להם שיער קצר = They have short hair | They has short hair | They have short hairs | They have hair short
לארנב יש אוזניים ארוכות = A rabbit has long ears | A rabbit have long ears | A rabbit has long ear | A rabbit has ears long
// --- דברים ---
יש לי עיפרון ומחק = I have a pencil and an eraser | I have a pencil and a eraser | I has a pencil and an eraser | I have pencil and eraser
יש לך תיק יפה = You have a nice bag | You has a nice bag | You have nice bag | You have a bag nice
יש לו שעון חדש = He has a new watch | He have a new watch | He has new watch | He has a watch new
יש לה מטרייה = She has an umbrella | She has a umbrella | She have an umbrella | She has umbrella
יש לנו הרבה שיעורי בית = We have a lot of homework | We have a lot of homeworks | We has a lot of homework | We have many homeworks
יש לכם חדר נקי = You have a clean room | You has a clean room | You have clean room | You have a room clean
יש להם מסיבה היום = They have a party today | They has a party today | They have party today | They are a party today
// --- have או be? ---
יש לו חום = He has a fever | He have a fever | He is a fever | His has a fever
יש לה כאב בטן = She has a stomachache | She have a stomachache | She is a stomachache | She haves a stomachache
יש לי זמן היום = I have time today | I has time today | I have a time today | I am time today
הוא צמא = He is thirsty | He has thirsty | He have thirsty | He thirsty
היא צודקת = She is right | She has right | She have right | She right
חם לי = I am hot | I have hot | It is hot me | Me hot

=== en-possessives | שלי, שלך, שלו: my, your, his, her ו־'s | my, your, his, her and 's
--- A
// --- my, your, his, her, its, our, their ---
שלי (לפני שם עצם) = my | me | I | mine
שלך (לפני שם עצם) = your | you | you're | yours
שלו (לפני שם עצם) = his | he | him | he's
שלה (לפני שם עצם) = her | she | hers | she's
שלו / שלה (של חפץ או חיה) = its | it's | it | its'
שלנו (לפני שם עצם) = our | we | us | ours
שלכם (לפני שם עצם) = your | you | yours | you're
שלהם (לפני שם עצם) = their | there | they | they're
// --- צירופים ---
הכלב שלי = my dog | the my dog | me dog | dog my
הספר שלך = your book | you book | the your book | you're book
אמא שלו = his mom | he mom | her mom | him mom
אבא שלה = her dad | his dad | she dad | hers dad
האחות שלו = his sister | her sister | he sister | she sister
האח שלה = her brother | his brother | she brother | he brother
הבית שלנו = our house | we house | us house | the our house
המורה שלכם = your teacher | you teacher | yours teacher | the your teacher
המכונית שלהם = their car | there car | they car | they're car
החברים שלי = my friends | mys friends | the my friends | me friends
הספרים שלו = his books | he books | her books | his book
הנעליים שלה = her shoes | hers shoes | his shoes | she shoes
ההורים שלנו = our parents | ours parents | we parents | us parents
הזנב שלו (של הכלב) = its tail | it's tail | it tail | its' tail
// --- 's ו-s' ---
הכלב של דני = Dani's dog | Danis dog | Dani dog | dog's Dani
הספר של נועה = Noa's book | Noas book | Noa book | book's Noa
המכונית של אבא = Dad's car | Dads car | Dad car | car's Dad
החדר של אחותי = my sister's room | my sisters room | my sister room | my room's sister
התיק של המורה = the teacher's bag | the teachers bag | the teacher bag | the bag's teacher
הצעצועים של התינוק = the baby's toys | the babies toys | the babys toys | the baby toys
החתול של השכנים = the neighbors' cat | the neighbor's cat | the neighbors cat | the cat's neighbors
החדר של הבנים = the boys' room | the boy's room | the boys room | the boys's room
החדר של הילדים = the children's room | the childrens' room | the childrens room | the children room
הנעליים של הגברים = the men's shoes | the mens' shoes | the mens shoes | the men shoes
// --- משפטים ---
זה הכלב שלי (כאן) = This is my dog | This is the my dog | This is me dog | This is dog my
השם שלו תום = His name is Tom | He name is Tom | Her name is Tom | Him name is Tom
אח שלה רופא = Her brother is a doctor | His brother is a doctor | She brother is a doctor | Hers brother is a doctor
הכיתה שלנו גדולה = Our classroom is big | We classroom is big | Ours classroom is big | The our classroom is big
הבית שלהם ישן = Their house is old | There house is old | They're house is old | They house is old
איפה הטלפון שלך? = Where is your phone? | Where is you phone? | Where is you're phone? | Where your phone is?
זה הספר של דני (כאן) = This is Dani's book | This is Danis book | This is Dani book | This is the book Dani
אמא של נועה מורה = Noa's mom is a teacher | Noas mom is a teacher | Noa mom is a teacher | The mom Noa is a teacher
יש לי כלב. השם שלו רקסי = I have a dog. Its name is Rexi | I have a dog. It's name is Rexi | I have a dog. It name is Rexi | I have a dog. Its' name is Rexi
הם בבית שלהם = They are in their house | They are in there house | They are in they're house | There are in their house
// --- של מי? whose ---
של מי? = whose | who's | who | whos
של מי הספר הזה? = Whose book is this? | Who's book is this? | Who book is this? | Of who is this book?
של מי הנעליים האלה? = Whose shoes are these? | Who's shoes are these? | Whose shoes is these? | Of who are these shoes?
// --- mine, yours, his, hers ---
הספר הזה שלי = This book is mine | This book is my | This book is me | This book is mine's
הכדור הזה שלך = This ball is yours | This ball is your | This ball is you | This ball is your's
זה שלו = It is his | It is he | It is him | It is his's
זה שלה = It is hers | It is her | It is she | It is her's
--- B
שלום, השם שלי דני וזאת אחותי = Hello, my name is Dani and this is my sister | Hello, me name is Dani and this is me sister | Hello, my name is Dani and this my sister | Hello, my name Dani and this is my sister
אח שלי בן עשר = My brother is ten years old | My brother has ten years | Me brother is ten years old | The my brother is ten years old
לאחותי יש חתול, והשם שלו מיצי = My sister has a cat and its name is Mitzi | My sister has a cat and it's name is Mitzi | My sister have a cat and its name is Mitzi | My sister has a cat and it name is Mitzi
אלה הנעליים של אבא (כאן) = These are Dad's shoes | These are Dads shoes | This are Dad's shoes | These are the shoes Dad
המכונית של ההורים שלי חדשה = My parents' car is new | My parent's car is new | My parents car is new | My parents' car are new
הצעצועים של הילדים על הרצפה = The children's toys are on the floor | The childrens' toys are on the floor | The children's toys is on the floor | The children toys are on the floor
יש להם כלב והכלב שלהם גדול = They have a dog and their dog is big | They have a dog and there dog is big | They has a dog and their dog is big | They have a dog and they're dog is big
זה לא התיק שלי, זה התיק שלה (בקיצור) = It isn't my bag, it's her bag | It isn't my bag, it's hers bag | It isn't me bag, it's she bag | It isn't my bag, it's his bag
החברה של נועה מאנגליה = Noa's friend is from England | Noas friend is from England | Noa friend is from England | Noa's friend from England
העיניים שלה כחולות = Her eyes are blue | His eyes are blue | She eyes are blue | Her eyes is blue
השיער שלו קצר = His hair is short | Her hair is short | He hair is short | His hair are short
יש שני חדרים בבית שלנו = There are two rooms in our house | There is two rooms in our house | There are two rooms in we house | There are two room in our house
הספרים האלה שלך? = Are these books yours? | Are these books your? | Is these books yours? | Are this books yours?
של מי המפתחות האלה? = Whose keys are these? | Who's keys are these? | Whose keys is these? | Whose keys are this?
התינוק של דודה שלי חמוד = My aunt's baby is cute | My aunts baby is cute | My aunt baby is cute | The baby my aunt is cute
השיניים שלו לבנות = His teeth are white | His tooths are white | He teeth are white | His teeth is white
המורה שלנו אישה נחמדה = Our teacher is a nice woman | Our teacher is nice woman | We teacher is a nice woman | Our teacher is a woman nice
החדר שלך נקי? = Is your room clean? | Are your room clean? | Is you room clean? | Is you're room clean?
בוקר טוב, איפה הילדים שלכם? = Good morning, where are your children? | Good morning, where is your children? | Good morning, where are you children? | Good morning, where are your childs?
לדני יש אחות. השם שלה מיה = Dani has a sister. Her name is Mia | Dani has a sister. His name is Mia | Dani have a sister. Her name is Mia | Dani has a sister. She name is Mia
לנועה יש אח. השם שלו עומר = Noa has a brother. His name is Omer | Noa has a brother. Her name is Omer | Noa has a brother. He name is Omer | Noa have a brother. His name is Omer
הכלב של השכנים לא נחמד (בקיצור) = The neighbors' dog isn't nice | The neighbor's dog isn't nice | The neighbors dog isn't nice | The neighbors' dog aren't nice
אלה לא העפרונות שלי, הם שלו (בקיצור) = These aren't my pencils, they're his | These aren't my pencils, they're him | These aren't me pencils, they're his | This aren't my pencils, they're his
תודה על העזרה שלך = Thank you for your help | Thank you for you help | Thank you for you're help | Thank you for yours help
הכובעים של הגברים שחורים = The men's hats are black | The mens' hats are black | The mans' hats are black | The men hats are black
--- C
// --- my, your, his, her, its, our, their: יחיד ורבים ---
החתול שלי = my cat | me cat | the my cat | cat my
הכלבים שלי = my dogs | mys dogs | the my dogs | me dogs
התיק שלך = your bag | you bag | yours bag | you're bag
הידיים שלך = your hands | yours hands | you hands | you're hands
האופניים שלו = his bike | he bike | her bike | him bike
החברים שלו = his friends | he friends | her friends | him friends
השמלה שלה = her dress | she dress | hers dress | his dress
האחים שלה = her brothers | hers brothers | she brothers | his brothers
השם שלו (של החתול) = its name | it's name | it name | its' name
הרגליים שלו (של השולחן) = its legs | it's legs | it legs | his legs
הכיתה שלנו = our classroom | we classroom | ours classroom | us classroom
המורים שלנו = our teachers | ours teachers | we teachers | the our teachers
החדר שלכם = your room | you room | yours room | the your room
הילדים שלכם = your children | yours children | you children | your childs
הגינה שלהם = their yard | there yard | they yard | they're yard
הצעצועים שלהם = their toys | there toys | they toys | theirs toys
סבא שלי = my grandpa | the my grandpa | me grandpa | mine grandpa
דודה שלו = his aunt | her aunt | he aunt | him aunt
בעלה (הבעל שלה) = her husband | his husband | she husband | hers husband
אשתו (האישה שלו) = his wife | her wife | he wife | him wife
// --- 's עם שמות ושמות עצם ---
הכדור של תום = Tom's ball | Toms ball | Tom ball | ball's Tom
האופניים של מאיה = Maya's bike | Mayas bike | Maya bike | bike's Maya
הכובע של סבא = Grandpa's hat | Grandpas hat | Grandpa hat | hat's Grandpa
הזנב של החתול = the cat's tail | the cats tail | the cat tail | the tail's cat
השם של הילדה = the girl's name | the girls name | the girl name | the name's girl
המשרד של הרופא = the doctor's office | the doctors office | the doctor office | the office's doctor
החבר של אח שלי = my brother's friend | my brothers friend | my brother friend | my friend's brother
הבית של סבתא שלי = my grandma's house | my grandmas house | my grandma house | my house's grandma
יום ההולדת של דני = Dani's birthday | Danis birthday | Dani birthday | birthday's Dani
// --- s' כשיש כמה בעלים ---
החדר של הבנות = the girls' room | the girl's room | the girls room | the girls's room
הבית של ההורים שלי = my parents' house | my parent's house | my parents house | my parents's house
הספרים של התלמידים = the students' books | the student's books | the students books | the students's books
הכלוב של הציפורים = the birds' cage | the bird's cage | the birds cage | the birds's cage
המכונית של הדודים שלי = my uncles' car | my uncle's car | my uncles car | my uncles's car
// --- רבים מיוחדים: children's, men's, women's ---
הכובעים של הנשים = the women's hats | the womens' hats | the womens hats | the women hats
הספרים של הילדים = the children's books | the childrens' books | the childrens books | the children books
הבתים של האנשים = the people's houses | the peoples' houses | the peoples houses | the people houses
הגבינה של העכברים = the mice's cheese | the mices' cheese | the mouses' cheese | the mice cheese
// --- its או it's ---
זה כלב. הזנב שלו ארוך = It is a dog. Its tail is long | It is a dog. It's tail is long | It is a dog. It tail is long | It is a dog. Its' tail is long
זה הכדור שלי (בקיצור) = It's my ball | Its my ball | Its' my ball | It my ball
הקן שלה (של הציפור) קטן = Its nest is small | It's nest is small | It nest is small | Its' nest is small
קר היום (בקיצור) = It's cold today | Its cold today | Its' cold today | Is cold today
// --- their, there או they're ---
הכלב שלהם שם = Their dog is there | There dog is their | They're dog is there | Their dog is their
הם בחדר שלהם (בקיצור) = They're in their room | Their in they're room | There in their room | They're in there room
יש ספרים בתיק שלהם = There are books in their bag | Their are books in there bag | They're books in their bag | There are books in there bag
// --- your או you're ---
אתה החבר שלי (בקיצור) = You're my friend | Your my friend | You my friend | You're me friend
אמא שלך כאן = Your mom is here | You're mom is here | You mom is here | Yours mom is here
// --- של מי? ---
של מי התיק הזה? = Whose bag is this? | Who's bag is this? | Who bag is this? | Of who is this bag?
של מי הכלב ההוא? = Whose dog is that? | Who's dog is that? | Whose dog is those? | Who dog is that?
של מי העפרונות האלה? = Whose pencils are these? | Who's pencils are these? | Whose pencils is these? | Whose pencils are this?
של מי המכונית? של אבא = Whose car is it? It's Dad's | Who's car is it? It's Dad's | Whose car is it? It's Dad | Whose car is it? Its Dads
// --- mine, yours, his, hers, ours, theirs ---
העיפרון הזה שלי = This pencil is mine | This pencil is my | This pencil is me | This pencil is mine's
הספרים האלה שלך = These books are yours | These books are your | These books are your's | These books are you
הכובע הזה שלו = This hat is his | This hat is he | This hat is him | This hat is his's
התיק הזה שלה = This bag is hers | This bag is her | This bag is her's | This bag is she
הבית הזה שלנו = This house is ours | This house is our | This house is our's | This house is us
הכלב הזה שלהם = This dog is theirs | This dog is their | This dog is their's | This dog is them

=== en-present-simple | הווה פשוט: I work, he works | Present simple: I work, he works
--- A
// --- אני, אתה, אנחנו, הם: בלי s ---
אני עובד = I work | I works | I am work | I working # work || אני עובדת =
אתה משחק = you play | you plays | you are play | you playing # play
אנחנו גרים = we live | we lives | we are live | we living # live || אנחנו גרות =
הם אוהבים = they like | they likes | they are like | they liking # like
אני רוצה = I want | I wants | I am want | I wanting # want
אתם לומדים = you study | you studies | you are study | you studys # study
הן קוראות = they read | they reads | they are read | they is read # read
אנחנו אוכלים = we eat | we eats | we are eat | we eates # eat || אנחנו אוכלות =
// --- הוא, היא, זה: עם s ---
הוא עובד = he works | he work | he workes | he is work # work
היא משחקת = she plays | she play | she plaies | she is play # play
הוא גר = he lives | he live | he livs | he is live # live
היא אוהבת = she likes | she like | she liks | she is like # like
הוא רוצה = he wants | he want | he wantes | he is want # want
היא אוכלת = she eats | she eat | she eates | she is eat # eat
הוא שותה = he drinks | he drink | he drinkes | he is drink # drink
היא כותבת = she writes | she write | she writs | she is write # write
הוא (חיה) ישן = it sleeps | it sleep | it sleepes | it is sleep # sleep
הוא יודע = he knows | he know | he knowes | he is know # know
היא באה = she comes | she come | she coms | she is come # come
הוא קורא = he reads | he read | he reades | he is read # read
היא מדברת = she speaks | she speak | she speakes | she is speak # speak
// --- es: אחרי ch, sh, s, x, o ---
הוא צופה = he watches | he watchs | he watch | he watchies # watch
היא רוחצת = she washes | she washs | she wash | she washies # wash
הוא מלמד = he teaches | he teachs | he teach | he teachies # teach
היא הולכת = she goes | she gos | she go | she goies # go
הוא עושה = he does | he dos | he do | he doos # do
הוא מתקן = he fixes | he fixs | he fix | he fixies # fix
היא מסיימת = she finishes | she finishs | she finish | she finishies # finish
// --- y הופך ל-ies (אבל play: plays) ---
הוא לומד = he studies | he studys | he study | he studyes # study
היא מנסה = she tries | she trys | she try | she tryes # try
היא (הציפור) עפה = it flies | it flys | it fly | it flyes # fly
היא בוכה = she cries | she crys | she cry | she cryes # cry
הוא קונה = he buys | he buies | he buy | he buyes # buy
היא נשארת = she stays | she staies | she stay | she stayes # stay
// --- have: has ---
יש לו (הוא) = he has | he have | he haves | he is have # have
// --- משפטים קצרים ---
אני גר בחיפה = I live in Haifa | I lives in Haifa | I am live in Haifa | I living in Haifa || אני גרה בחיפה =
היא גרה בתל אביב = She lives in Tel Aviv | She live in Tel Aviv | She is live in Tel Aviv | She lifes in Tel Aviv
אבא שלי עובד בבנק = My dad works in a bank | My dad work in a bank | My dad is work in a bank | My dad workes in a bank
אמא שלי מלמדת אנגלית = My mom teaches English | My mom teach English | My mom teachs English | My mom is teach English
הילדים משחקים כדורגל = The kids play soccer | The kids plays soccer | The kids are play soccer | The kid play soccer
אחי צופה בטלוויזיה = My brother watches TV | My brother watch TV | My brother watchs TV | My brother watches in TV
אנחנו לומדים אנגלית = We study English | We studies English | We are study English | We study the English || אנחנו לומדות אנגלית =
החתול שותה חלב = The cat drinks milk | The cat drink milk | The cat drinkes milk | The cat is drink milk
אחותי הולכת לבית הספר = My sister goes to school | My sister go to school | My sister gos to school | My sister is go to school
הם אוהבים פיצה = They like pizza | They likes pizza | They are like pizza | They liking pizza
דני קורא ספר = Danny reads a book | Danny read a book | Danny reads book | Danny is read a book
המורה שלנו מדברת עברית = Our teacher speaks Hebrew | Our teacher speak Hebrew | Our teacher speaks the Hebrew | Our teacher is speak Hebrew
אני קם בשבע = I get up at seven | I gets up at seven | I am get up at seven | I get up in seven || אני קמה בשבע =
הוא קם מוקדם = He gets up early | He get up early | He get ups early | He is get up early
סבתא שלי מבשלת כל יום = My grandma cooks every day | My grandma cook every day | My grandma is cook every day | My grandma cookes every day
הכלב שלי רץ מהר = My dog runs fast | My dog run fast | My dog runes fast | My dog is run fast
ההורים שלי עובדים הרבה = My parents work a lot | My parents works a lot | My parents are work a lot | My parent work a lot
התינוק ישן הרבה = The baby sleeps a lot | The baby sleep a lot | The baby is sleep a lot | The baby sleepes a lot
יעל עושה שיעורי בית = Yael does her homework | Yael do her homework | Yael dos her homework | Yael makes her homework
רון ואני משחקים כדורסל = Ron and I play basketball | Ron and I plays basketball | Ron and I am play basketball | Ron and I playing basketball
--- B
יש לי אח והוא גר בירושלים = I have a brother and he lives in Jerusalem | I have a brother and he live in Jerusalem | I have brother and he lives in Jerusalem | I has a brother and he lives in Jerusalem
היא רופאה והיא עובדת בבית חולים = She is a doctor and she works in a hospital | She is doctor and she works in a hospital | She is a doctor and she work in a hospital | She a doctor and she works in a hospital
הכלב שלי אוהב עצמות = My dog likes bones | My dog like bones | My dog likes bone | Mine dog likes bones
הילדים אוכלים תפוחים = The children eat apples | The childs eat apples | The children eats apples | The children eat apple
אחותו לומדת בכיתה שלי = His sister studies in my class | His sister study in my class | Her sister studies in my class | His sister studys in my class
זה חבר שלי והוא מנגן בגיטרה = This is my friend and he plays the guitar | This is my friend and he play the guitar | This my friend and he plays the guitar | These is my friend and he plays the guitar
החתולים האלה ישנים כל היום = These cats sleep all day | This cats sleep all day | These cats sleeps all day | These cat sleep all day
המורה של דנה גרה ברחוב שלנו = Dana's teacher lives on our street | Dana teacher lives on our street | Dana's teacher live on our street | Danas teacher lives on our street
יש לה שלושה ילדים והם אוהבים ספורט = She has three children and they like sports | She have three children and they like sports | She has three childs and they like sports | She has three children and they likes sports
אני תלמיד ואני לומד אנגלית = I am a student and I study English | I am student and I study English | I am a student and I studies English | I a student and I study English || אני תלמידה ואני לומדת אנגלית =
אבא שלי שותה קפה בבוקר = My dad drinks coffee in the morning | My dad drink coffee in the morning | Mine dad drinks coffee in the morning | My dad is drink coffee in the morning
הנשים האלה עובדות בבית הספר = These women work at the school | These womans work at the school | These women works at the school | This women work at the school
אנחנו קוראים ספרים בספרייה = We read books in the library | We reads books in the library | We read book in the library | We are read books in the library || אנחנו קוראות ספרים בספרייה =
החבר שלה אוכל תפוח כל יום = Her friend eats an apple every day | Her friend eats a apple every day | Her friend eat an apple every day | His friend eats an apple every day
התינוק שלהם בוכה בלילה = Their baby cries at night | Their baby crys at night | There baby cries at night | Their baby cry at night
הוא שוטף את הידיים = He washes his hands | He washs his hands | He washes his hand | He wash his hands
היא מצחצחת שיניים בבוקר = She brushes her teeth in the morning | She brushes her tooths in the morning | She brushs her teeth in the morning | She brush her teeth in the morning
שלום, שמי גל ואני גר בחיפה = Hi, my name is Gal and I live in Haifa | Hi, my name Gal and I live in Haifa | Hi, my name is Gal and I lives in Haifa | Hi, my name is Gal and I am live in Haifa || שלום, שמי גל ואני גרה בחיפה =
סבא שלי אוהב את הגינה שלו = My grandpa loves his garden | My grandpa love his garden | My grandpa loves her garden | My grandpa loves the garden his
האנשים האלה מדברים אנגלית = These people speak English | These peoples speak English | These people speaks English | This people speak English
הדודה שלי טסה לאמריקה כל שנה = My aunt flies to America every year | My aunt flys to America every year | My aunt fly to America every year | My aunt is fly to America every year
הכלב שלהם רץ בפארק = Their dog runs in the park | Their dog run in the park | They dog runs in the park | Their dog runs in park
העכברים אוכלים גבינה = The mice eat cheese | The mouses eat cheese | The mice eats cheese | The mices eat cheese
לאחי יש אופניים והוא רוכב לבית הספר = My brother has a bike and he rides to school | My brother have a bike and he rides to school | My brother has a bike and he ride to school | My brother has bike and he rides to school
היא אחות והיא עוזרת לאנשים = She is a nurse and she helps people | She is nurse and she helps people | She is a nurse and she help people | She is a nurse and she helps peoples
אנחנו חברים ואנחנו משחקים ביחד = We are friends and we play together | We friends and we play together | We are friends and we plays together | We are friend and we play together || אנחנו חברות ואנחנו משחקות ביחד =
--- C
// --- אותו פועל, גוף אחר ---
היא עובדת = she works | she work | she workes | she is work # work
הם עובדים = they work | they works | they are work | they is work # work
הוא משחק = he plays | he play | he plaies | he is play # play
אנחנו משחקים = we play | we plays | we are play | we plaies # play || אנחנו משחקות =
היא גרה = she lives | she live | she livs | she is live # live
הם גרים = they live | they lives | they are live | they is live # live
הוא אוהב = he likes | he like | he liks | he is like # like
אני אוהב = I like | I likes | I am like | I liking # like || אני אוהבת =
היא רוצה = she wants | she want | she wantes | she is want # want
הם רוצים = they want | they wants | they are want | they wantes # want
הוא הולך = he goes | he gos | he go | he is go # go
אני הולך = I go | I goes | I am go | I gos # go || אני הולכת =
הם הולכים = they go | they goes | they are go | they gos # go
היא עושה = she does | she dos | she do | she is do # do
אנחנו עושים = we do | we does | we are do | we dos # do || אנחנו עושות =
יש לה (היא) = she has | she have | she haves | she is have # have
יש להם (הם) = they have | they has | they haves | they are have # have
יש לי (אני) = I have | I has | I haves | I am have # have
היא צופה = she watches | she watchs | she watch | she is watch # watch
הם צופים = they watch | they watches | they watchs | they are watch # watch
היא לומדת = she studies | she studys | she study | she studyes # study
אנחנו לומדים = we study | we studies | we studys | we are study # study || אנחנו לומדות =
הוא אוכל = he eats | he eat | he eates | he is eat # eat
הוא כותב = he writes | he write | he writs | he is write # write
אתה כותב = you write | you writes | you are write | you writs # write
היא שותה = she drinks | she drink | she drinkes | she is drink # drink
הם שותים = they drink | they drinks | they are drink | they drinkes # drink
היא קוראת = she reads | she read | she reades | she is read # read
אני קורא = I read | I reads | I am read | I reades # read || אני קוראת =
הוא מדבר = he speaks | he speak | he speakes | he is speak # speak
אתם מדברים = you speak | you speaks | you are speak | you speakes # speak
היא קמה = she gets up | she get up | she get ups | she is get up # get up
הם קמים = they get up | they gets up | they get ups | they are get up # get up
הוא ישן = he sleeps | he sleep | he sleepes | he is sleep # sleep
היא רצה = she runs | she run | she runes | she is run # run
הוא רוחץ = he washes | he washs | he wash | he is wash # wash
היא מלמדת = she teaches | she teachs | she teach | she is teach # teach
הוא מנסה = he tries | he trys | he try | he tryes # try
הם מנסים = they try | they tries | they trys | they are try # try
היא קונה = she buys | she buies | she buy | she is buy # buy
היא יודעת = she knows | she know | she knowes | she is know # know
אנחנו יודעים = we know | we knows | we are know | we knowes # know || אנחנו יודעות =
הוא בא = he comes | he come | he coms | he is come # come
הם באים = they come | they comes | they are come | they coms # come
// --- שם עצם במקום כינוי גוף ---
אמא שלי עובדת = my mom works | my mom work | my mom workes | my mom is work # work
הילדים משחקים = the kids play | the kids plays | the kids are play | the kid play # play
החברים שלי גרים = my friends live | my friends lives | my friend live | my friends are live # live
אחי הולך = my brother goes | my brother go | my brother gos | my brother is go # go
המורה מלמד = the teacher teaches | the teacher teach | the teacher teachs | the teacher is teach # teach
הציפור עפה = the bird flies | the bird flys | the bird fly | the bird flyes # fly
הציפורים עפות = the birds fly | the birds flies | the birds flys | the bird fly # fly
התינוק בוכה = the baby cries | the baby crys | the baby cry | the baby cryes # cry
התינוקות בוכים = the babies cry | the babies cries | the babies crys | the babys cry # cry
סבא שלי קם = my grandpa gets up | my grandpa get up | my grandpa get ups | my grandpa is get up # get up
דנה ורון לומדים = Dana and Ron study | Dana and Ron studies | Dana and Ron studys | Dana and Ron are study # study
הילדה מנסה = the girl tries | the girl trys | the girl try | the girl tryes # try
החתול שלי ישן = my cat sleeps | my cat sleep | my cat sleepes | my cat is sleep # sleep
ההורים שלי יודעים = my parents know | my parents knows | my parent know | my parents are know # know
לאחותי יש = my sister has | my sister have | my sister haves | my sister is have # have

=== en-do-questions | שאלות ושלילה: do, does, don't, doesn't | Questions and negatives: do, does, don't, doesn't
--- A
// --- שלילה: do not, does not ---
אני לא עובד = I do not work | I not work | I am not work | I does not work # work || אני לא עובדת =
אני לא עובד (בקיצור) = I don't work | I doesn't work | I not work | I'm not work # work || אני לא עובדת (בקיצור) =
הוא לא עובד = he does not work | he do not work | he not works | he does not works # work
הוא לא עובד (בקיצור) = he doesn't work | he don't work | he doesn't works | he isn't work # work
היא לא יודעת (בקיצור) = she doesn't know | she don't know | she doesn't knows | she not knows # know
היא לא רוצה = she does not want | she do not want | she does not wants | she not wants # want
אנחנו לא גרים כאן (בקיצור) = we don't live here | we doesn't live here | we not live here | we aren't live here # live || אנחנו לא גרות כאן (בקיצור) =
הם לא רוצים = they do not want | they does not want | they not want | they are not want # want
אתה לא מבין (בקיצור) = you don't understand | you doesn't understand | you not understand | you aren't understand # understand
אני לא מבין (בקיצור) = I don't understand | I doesn't understand | I'm not understand | I no understand # understand || אני לא מבינה (בקיצור) =
זה לא עובד (בקיצור) = it doesn't work | it don't work | it doesn't works | it isn't work # work
// --- שאלות: Do...? Does...? ---
אתה עובד? = Do you work? | Does you work? | Are you work? | Do you works?
הוא עובד? = Does he work? | Do he work? | Does he works? | Is he work?
היא גרה כאן? = Does she live here? | Do she live here? | Does she lives here? | Is she live here?
הם משחקים כדורגל? = Do they play soccer? | Does they play soccer? | Are they play soccer? | Do they plays soccer?
אתם אוהבים פיצה? = Do you like pizza? | Does you like pizza? | Are you like pizza? | Do you likes pizza?
אני מדבר מהר מדי? = Do I speak too fast? | Does I speak too fast? | Am I speak too fast? | Do I speaks too fast? || אני מדברת מהר מדי? =
זה עובד? = Does it work? | Do it work? | Does it works? | Is it work?
// --- do או be? ---
אתה עייף? = Are you tired? | Do you tired? | Does you tired? | Is you tired?
היא מורה? = Is she a teacher? | Does she a teacher? | Do she a teacher? | Is she teacher?
הוא רעב? = Is he hungry? | Does he hungry? | Do he hungry? | Are he hungry?
הם בבית? = Are they at home? | Do they at home? | Does they at home? | Is they at home?
// --- תשובות קצרות ---
אתה אוהב גלידה? כן = Yes, I do | Yes, I does | Yes, I am | Yes, I like || את אוהבת גלידה? כן =
הוא משחק כדורסל? לא (בקיצור) = No, he doesn't | No, he don't | No, he isn't | No, he not
היא גרה כאן? כן = Yes, she does | Yes, she do | Yes, she is | Yes, she lives
הם מדברים עברית? לא (בקיצור) = No, they don't | No, they doesn't | No, they aren't | No, they not
אתם לומדים צרפתית? לא (בקיצור) = No, we don't | No, we doesn't | No, we aren't | No, we not
זה עובד? כן = Yes, it does | Yes, it do | Yes, it is | Yes, it dos
// --- have: Do you have...? I don't have ---
יש לך כלב? = Do you have a dog? | Does you have a dog? | Are you have a dog? | Have you dog?
אין לי אח (בקיצור) = I don't have a brother | I doesn't have a brother | I am not have a brother | I not have a brother
יש לה אחות? = Does she have a sister? | Does she has a sister? | Do she have a sister? | Is she have a sister?
אין לו זמן (בקיצור) = He doesn't have time | He doesn't has time | He don't have time | He not has time
אין לנו שיעורי בית (בקיצור) = We don't have homework | We doesn't have homework | We aren't have homework | We not have homework
// --- משפטים ---
אני לא אוהב דגים (בקיצור) = I don't like fish | I doesn't like fish | I not like fish | I'm not like fish || אני לא אוהבת דגים (בקיצור) =
אמא שלי לא נוהגת (בקיצור) = My mom doesn't drive | My mom don't drive | My mom doesn't drives | My mom isn't drive
אחיך משחק טניס? = Does your brother play tennis? | Do your brother play tennis? | Does your brother plays tennis? | Is your brother play tennis?
ההורים שלך עובדים? = Do your parents work? | Does your parents work? | Are your parents work? | Do your parents works?
הוא לא אוכל בשר = He does not eat meat | He do not eat meat | He does not eats meat | He not eats meat
הילדים לא רוצים לישון (בקיצור) = The kids don't want to sleep | The kids doesn't want to sleep | The kids not want to sleep | The kids don't wants to sleep
אתה מדבר אנגלית? = Do you speak English? | Does you speak English? | Are you speak English? | Do you speaking English?
המורה לא יודעת את השם שלי (בקיצור) = The teacher doesn't know my name | The teacher don't know my name | The teacher doesn't knows my name | The teacher not know my name
הכלב שלך נושך? = Does your dog bite? | Do your dog bite? | Does your dog bites? | Is your dog bite?
אנחנו לא הולכים לבית הספר בשבת (בקיצור) = We don't go to school on Saturday | We doesn't go to school on Saturday | We not go to school on Saturday | We aren't go to school on Saturday || אנחנו לא הולכות לבית הספר בשבת (בקיצור) =
דני עושה שיעורי בית? = Does Danny do his homework? | Does Danny does his homework? | Do Danny do his homework? | Does Danny his homework?
החתולים לא אוהבים מים (בקיצור) = Cats don't like water | Cats doesn't like water | Cats not like water | Cats aren't like water
אחותי לא משחקת כדורגל = My sister does not play soccer | My sister do not play soccer | My sister does not plays soccer | My sister not plays soccer
אתם גרים קרוב לבית הספר? = Do you live near the school? | Does you live near the school? | Are you live near the school? | Do you lives near the school?
יורד כאן שלג בחורף? = Does it snow here in the winter? | Do it snow here in the winter? | Does it snows here in the winter? | Is it snow here in the winter?
--- B
אחותך אוהבת חתולים? = Does your sister like cats? | Do your sister like cats? | Does your sister likes cats? | Does you sister like cats?
אין לי כלב, אבל יש לי חתול (בקיצור) = I don't have a dog, but I have a cat | I don't have dog, but I have a cat | I doesn't have a dog, but I have a cat | I not have a dog, but I have a cat
הוא לא מורה, הוא עובד בחנות = He is not a teacher, he works in a store | He does not a teacher, he works in a store | He is not teacher, he works in a store | He is not a teacher, he work in a store
הילדים שלהם לא אוכלים ירקות (בקיצור) = Their children don't eat vegetables | Their childs don't eat vegetables | Their children doesn't eat vegetables | There children don't eat vegetables
יש לך אחים? = Do you have brothers? | Does you have brothers? | Do you have brother? | Are you have brothers?
זה הספר שלך? = Is this your book? | Does this your book? | Do this your book? | Is this you book?
יש פארק ליד הבית שלך? = Is there a park near your house? | Does there a park near your house? | Is there park near your house? | Are there a park near your house?
החבר שלה לא גר בישראל (בקיצור) = Her friend doesn't live in Israel | Her friend don't live in Israel | Her friend doesn't lives in Israel | His friend doesn't live in Israel
הנשים האלה עובדות כאן? = Do these women work here? | Does these women work here? | Do these womans work here? | Do this women work here?
סבא שלך קורא עיתונים? = Does your grandpa read newspapers? | Do your grandpa read newspapers? | Does your grandpa reads newspapers? | Does your grandpa read newspaper?
אני רעב, אבל אני לא אוהב מרק (בקיצור) = I'm hungry, but I don't like soup | I hungry, but I don't like soup | I'm hungry, but I doesn't like soup | I'm hungry, but I not like soup || אני רעבה, אבל אני לא אוהבת מרק (בקיצור) =
הכלב של רון לא נובח (בקיצור) = Ron's dog doesn't bark | Ron's dog don't bark | Ron dog doesn't bark | Ron's dog doesn't barks
המורים שלכם נותנים שיעורי בית? = Do your teachers give homework? | Does your teachers give homework? | Do your teacher give homework? | Do your teachers gives homework?
היא לא אוכלת ביצים (בקיצור) = She doesn't eat eggs | She don't eat eggs | She doesn't eat egg | She doesn't eats eggs
אבא שלך עובד בבית חולים? כן = Yes, he does | Yes, he do | Yes, he is | Yes, she does
האחיות שלך לומדות כאן? לא (בקיצור) = No, they don't | No, they doesn't | No, they aren't | No, she doesn't
אין לנו מכונית (בקיצור) = We don't have a car | We don't have car | We doesn't have a car | We not have a car
השכנים שלנו לא אוהבים רעש (בקיצור) = Our neighbors don't like noise | Our neighbors doesn't like noise | Our neighbor don't like noise | Ours neighbors don't like noise
לחתול שלך יש שם? = Does your cat have a name? | Does your cat has a name? | Do your cat have a name? | Does your cat have name?
אני לא משחק עם הצעצועים האלה (בקיצור) = I don't play with these toys | I don't play with this toys | I doesn't play with these toys | I don't play with these toyes || אני לא משחקת עם הצעצועים האלה (בקיצור) =
התינוק לא ישן בלילה = The baby does not sleep at night | The baby do not sleep at night | The baby does not sleeps at night | The baby is not sleep at night
אתם אוכלים תפוח כל יום? = Do you eat an apple every day? | Do you eat a apple every day? | Does you eat an apple every day? | Are you eat an apple every day?
האנשים האלה לא מבינים עברית (בקיצור) = These people don't understand Hebrew | These people doesn't understand Hebrew | These peoples don't understand Hebrew | This people don't understand Hebrew
הם תלמידים? = Are they students? | Do they students? | Are they student? | Does they students?
לאחיך יש אופניים? לא (בקיצור) = No, he doesn't | No, he doesn't has | No, he don't | No, he isn't
--- C
// --- שלילה: כל הגופים ---
אני לא יודע = I do not know | I does not know | I not know | I am not know # know || אני לא יודעת =
אני לא יודע (בקיצור) = I don't know | I doesn't know | I no know | I'm not know # know || אני לא יודעת (בקיצור) =
אתה לא מקשיב (בקיצור) = you don't listen | you doesn't listen | you not listen | you aren't listen # listen
אתם לא עוזרים = you do not help | you does not help | you not help | you are not help # help
הוא לא רוצה (בקיצור) = he doesn't want | he don't want | he doesn't wants | he isn't want # want
הוא לא הולך = he does not go | he do not go | he does not goes | he not goes # go
היא לא אוכלת (בקיצור) = she doesn't eat | she don't eat | she doesn't eats | she isn't eat # eat
היא לא לומדת = she does not study | she does not studies | she do not study | she not studies # study
זה לא עוזר (בקיצור) = it doesn't help | it don't help | it doesn't helps | it isn't help # help
אנחנו לא יודעים = we do not know | we does not know | we not know | we are not know # know || אנחנו לא יודעות =
אנחנו לא משחקים (בקיצור) = we don't play | we doesn't play | we not play | we aren't play # play || אנחנו לא משחקות (בקיצור) =
הם לא באים (בקיצור) = they don't come | they doesn't come | they not come | they aren't come # come
הן לא ישנות = they do not sleep | they does not sleep | they not sleep | they are not sleep # sleep
אין לי (בקיצור) = I don't have | I doesn't have | I'm not have | I not have # have
אין לה (בקיצור) = she doesn't have | she doesn't has | she don't have | she not has # have
אין להם = they do not have | they does not have | they not have | they are not have # have
אין לו = he does not have | he does not has | he do not have | he not has # have
// --- שאלות: כל הגופים ---
אתה יודע? = Do you know? | Does you know? | Are you know? | Do you knows?
אתה גר כאן? = Do you live here? | Does you live here? | Are you live here? | Do you lives here?
הוא יודע? = Does he know? | Do he know? | Does he knows? | Is he know?
הוא הולך לבית הספר? = Does he go to school? | Does he goes to school? | Do he go to school? | Is he go to school?
היא לומדת אנגלית? = Does she study English? | Does she studies English? | Do she study English? | Is she study English?
היא רוצה לבוא? = Does she want to come? | Does she wants to come? | Do she want to come? | Is she want to come?
אנחנו מתחילים בשמונה? = Do we start at eight? | Does we start at eight? | Are we start at eight? | Do we starts at eight? || אנחנו מתחילות בשמונה? =
הם גרים בחיפה? = Do they live in Haifa? | Does they live in Haifa? | Are they live in Haifa? | Do they lives in Haifa?
הן יודעות? = Do they know? | Does they know? | Are they know? | Do they knows?
יש לו כלב? = Does he have a dog? | Does he has a dog? | Do he have a dog? | Is he have a dog?
יש להם ילדים? = Do they have children? | Does they have children? | Do they have childs? | Are they have children?
יש לנו זמן? = Do we have time? | Does we have time? | Are we have time? | Do we has time?
אמא שלך עובדת? = Does your mom work? | Do your mom work? | Does your mom works? | Is your mom work?
החברים שלך משחקים? = Do your friends play? | Does your friends play? | Are your friends play? | Do your friends plays?
החתול אוכל דגים? = Does the cat eat fish? | Do the cat eat fish? | Does the cat eats fish? | Is the cat eat fish?
הילדים יודעים? = Do the kids know? | Does the kids know? | Are the kids know? | Do the kids knows?
דנה ורון גרים כאן? = Do Dana and Ron live here? | Does Dana and Ron live here? | Are Dana and Ron live here? | Do Dana and Ron lives here?
// --- תשובות קצרות: כל הגופים ---
אתה מבין? כן = Yes, I do | Yes, I does | Yes, I am | Yes, I understanding || את מבינה? כן =
אתה רוצה? לא (בקיצור) = No, I don't | No, I doesn't | No, I'm not | No, I not || את רוצה? לא (בקיצור) =
הוא יודע? כן = Yes, he does | Yes, he do | Yes, he is | Yes, he dos
הוא שוחה? לא = No, he does not | No, he do not | No, he is not | No, he not
היא שרה? כן = Yes, she does | Yes, she do | Yes, she is | Yes, she dos
היא רוקדת? לא (בקיצור) = No, she doesn't | No, she don't | No, she isn't | No, she not
זה עוזר? לא (בקיצור) = No, it doesn't | No, it don't | No, it isn't | No, it not
אתם גרים כאן? כן = Yes, we do | Yes, we does | Yes, we are | Yes, we live
אתם רוקדים? לא = No, we do not | No, we does not | No, we are not | No, we not
הם יודעים? כן = Yes, they do | Yes, they does | Yes, they are | Yes, they know
הן באות? לא (בקיצור) = No, they don't | No, they doesn't | No, they aren't | No, they not
אני מדבר מהר? כן = Yes, you do | Yes, you does | Yes, you are | Yes, you speak || אני מדברת מהר? כן =
אני שר יפה? לא (בקיצור) = No, you don't | No, you doesn't | No, you aren't | No, you not || אני שרה יפה? לא (בקיצור) =

=== en-question-words | מילות שאלה: who, what, where, when, why, how | Question words: who, what, where, when, why, how
--- A
// --- מילות השאלה ---
מי = who | what | where | how
מה = what | who | which | why
איפה = where | when | who | were
מתי = when | where | then | why
למה = why | who | when | how
איך = how | who | why | what
כמה (דברים שסופרים) = how many | how much | how old | how long
כמה (מים, כסף) = how much | how many | how old | how far
בן כמה = how old | how many | how much | how years
איזה (מבין השניים) = which | witch | who | whose
של מי = whose | who's | who | which
באיזו שעה = what time | what hour | which clock | how time
// --- עם am, is, are ---
מי זה? = Who is this? | Who this? | What is this? | Who are this?
מה זה? = What is this? | What this? | Who is this? | What are this?
איפה אתה? = Where are you? | Where you? | Where is you? | Where do you?
איפה הוא? = Where is he? | Where he? | Where are he? | Where does he?
איך קוראים לך? = What is your name? | How do they call you? | How is your name? | How call you?
בן כמה אתה? = How old are you? | How old you are? | How many years are you? | How old do you?
למה אתה עצוב? = Why are you sad? | Why you are sad? | Why do you sad? | Why you sad?
מתי יום ההולדת שלך? = When is your birthday? | When your birthday? | When does your birthday? | Where is your birthday?
איפה המפתחות? = Where are the keys? | Where is the keys? | Where the keys? | Where does the keys?
מי המורה שלך? = Who is your teacher? | Who your teacher? | Who does your teacher? | Whose is your teacher?
מה השעה? = What time is it? | What hour is it? | What is the clock? | How much time is it?
של מי התיק הזה? = Whose bag is this? | Who's bag is this? | Who bag is this? | Whose is bag this?
איך מזג האוויר? = How is the weather? | How the weather? | How does the weather? | Who is the weather?
// --- עם do, does ---
איפה אתה גר? = Where do you live? | Where you live? | Where does you live? | Where are you live?
איפה הוא גר? = Where does he live? | Where he lives? | Where do he live? | Where does he lives?
איפה הם גרים? = Where do they live? | Where they live? | Where does they live? | Where are they live?
מה אתה רוצה? = What do you want? | What you want? | What does you want? | What are you want?
מה היא אוהבת? = What does she like? | What she likes? | What do she like? | What does she likes?
מתי אתה קם? = When do you get up? | When you get up? | When does you get up? | When are you get up?
מתי מתחיל השיעור? = When does the lesson start? | When starts the lesson? | When do the lesson start? | When does the lesson starts?
למה אתה לומד אנגלית? = Why do you study English? | Why you study English? | Why does you study English? | Why are you study English?
איך אתה מגיע לבית הספר? = How do you get to school? | How you get to school? | How does you get to school? | How are you get to school?
מה אבא שלך עושה? = What does your dad do? | What does your dad? | What do your dad do? | What your dad does?
מה זה אומר? = What does it mean? | What it means? | What is it mean? | What do it mean?
// --- מי עושה? (בלי do) ---
מי גר כאן? = Who lives here? | Who live here? | Who do lives here? | Who is live here?
מי יודע את התשובה? = Who knows the answer? | Who know the answer? | Who does knows the answer? | Who is know the answer?
// --- how many, how much, how old, what time, which ---
כמה אחים יש לך? = How many brothers do you have? | How much brothers do you have? | How many brother do you have? | How many brothers you have?
כמה זה עולה? = How much does it cost? | How much it costs? | How many does it cost? | How much does it costs?
כמה תלמידים יש בכיתה? = How many students are there in the class? | How much students are there in the class? | How many student are there in the class? | How many students there in the class?
כמה חלב אתה רוצה? = How much milk do you want? | How many milk do you want? | How much milk you want? | How much milks do you want?
בת כמה אחותך? = How old is your sister? | How old your sister? | How many years is your sister? | How old does your sister?
באיזו שעה מתחיל הסרט? = What time does the movie start? | What time the movie starts? | What time do the movie start? | What hour starts the movie?
איזה צבע אתה אוהב? = What color do you like? | What color you like? | What color does you like? | How color do you like?
איזה תיק שלך? = Which bag is yours? | Which bag is your? | Who bag is yours? | Which bag yours?
עם מי אתה משחק? = Who do you play with? | With who you play? | Who does you play with? | Who you play with?
מאיפה אתה? = Where are you from? | From where you? | Where do you from? | Where you are from?
--- B
איפה הנעליים שלי? = Where are my shoes? | Where is my shoes? | Where my shoes? | Where are mine shoes?
כמה ילדים יש להם? = How many children do they have? | How many childs do they have? | How much children do they have? | How many children does they have?
של מי הכלב הזה? = Whose dog is this? | Who's dog is this? | Whose dog are this? | Whose this dog?
מה יש בתיק שלך? = What is in your bag? | What there is in your bag? | What are in your bag? | What is in you bag?
למה היא לא אוכלת? (בקיצור) = Why doesn't she eat? | Why she doesn't eat? | Why don't she eat? | Why doesn't she eats?
איפה ההורים שלך עובדים? = Where do your parents work? | Where does your parents work? | Where your parents work? | Where do your parents works?
מה אחותך לומדת? = What does your sister study? | What do your sister study? | What your sister studies? | What does your sister studies?
כמה שיניים יש לתינוק? = How many teeth does the baby have? | How many tooths does the baby have? | How many teeth does the baby has? | How much teeth does the baby have?
מי האיש הזה? = Who is this man? | Who is this men? | Who this man? | Who are this man?
מי האנשים האלה? = Who are these people? | Who is these people? | Who are this people? | Who are these peoples?
מתי אבא שלך חוזר הביתה? = When does your dad come home? | When do your dad come home? | When your dad comes home? | When does your dad comes home?
איך קוראים לכלב שלך? = What is your dog's name? | How is your dog's name? | What is your dog name? | What your dog's name?
למה אין לך עיפרון? (בקיצור) = Why don't you have a pencil? | Why you don't have a pencil? | Why doesn't you have a pencil? | Why don't you have pencil?
כמה חדרים יש בבית שלכם? = How many rooms are there in your house? | How much rooms are there in your house? | How many rooms is there in your house? | How many room are there in your house?
בן כמה אח שלך? = How old is your brother? | How old your brother is? | How old does your brother? | How old are your brother?
מה החברים שלך עושים אחרי בית הספר? = What do your friends do after school? | What does your friends do after school? | What your friends do after school? | What do your friends after school?
איזו חיה אוכלת גבינה? = Which animal eats cheese? | Which animal eat cheese? | Which animal does eats cheese? | Witch animal eats cheese?
מי מלמד אנגלית בבית הספר שלך? = Who teaches English at your school? | Who teach English at your school? | Who does teaches English at your school? | Who teachs English at your school?
כמה עולה התפוח הזה? = How much does this apple cost? | How many does this apple cost? | How much does this apple costs? | How much cost this apple?
כמה עולים התפוחים האלה? = How much do these apples cost? | How much does these apples cost? | How much do this apples cost? | How many do these apples cost?
מה השם של המורה שלכם? = What is your teacher's name? | What is your teacher name? | How is your teacher's name? | Who is your teacher's name?
איפה סבתא שלה גרה? = Where does her grandma live? | Where does his grandma live? | Where her grandma lives? | Where do her grandma live?
מה אלה? = What are these? | What is these? | What these? | Who are these?
למה הילדים עייפים? = Why are the children tired? | Why the children are tired? | Why do the children tired? | Why are the childs tired?
מתי הם אוכלים ארוחת ערב? = When do they eat dinner? | When does they eat dinner? | When they eat dinner? | When are they eat dinner?
--- C
// --- where ---
איפה אני? = Where am I? | Where I am? | Where is I? | Where do I?
איפה היא? = Where is she? | Where she? | Where are she? | Where does she?
איפה אנחנו? = Where are we? | Where we? | Where is we? | Where do we?
איפה הם? = Where are they? | Where is they? | Where they? | Where do they?
איפה אתם לומדים? = Where do you study? | Where you study? | Where does you study? | Where are you study?
איפה היא עובדת? = Where does she work? | Where she works? | Where do she work? | Where does she works?
איפה אנחנו אוכלים? = Where do we eat? | Where we eat? | Where does we eat? | Where are we eat? || איפה אנחנו אוכלות? =
// --- what ---
מה הוא רוצה? = What does he want? | What he wants? | What do he want? | What does he wants?
מה הם רוצים? = What do they want? | What they want? | What does they want? | What are they want?
מה אתה עושה ביום שישי? = What do you do on Friday? | What you do on Friday? | What does you do on Friday? | What do you on Friday?
מה היא אוכלת בבוקר? = What does she eat in the morning? | What she eats in the morning? | What do she eat in the morning? | What does she eats in the morning?
מה אתם אוהבים? = What do you like? | What you like? | What does you like? | What are you like?
// --- when ---
מתי הוא קם? = When does he get up? | When he gets up? | When do he get up? | When does he gets up?
מתי הם באים? = When do they come? | When they come? | When does they come? | When are they come?
מתי היא ישנה? = When does she sleep? | When she sleeps? | When do she sleep? | When does she sleeps?
מתי אנחנו מתחילים? = When do we start? | When we start? | When does we start? | When are we start? || מתי אנחנו מתחילות? =
מתי המסיבה? = When is the party? | When the party? | When does the party? | When are the party?
מתי השיעורים? = When are the lessons? | When is the lessons? | When the lessons? | When do the lessons?
// --- why ---
למה היא עצובה? = Why is she sad? | Why she is sad? | Why does she sad? | Why are she sad?
למה הם כאן? = Why are they here? | Why they are here? | Why do they here? | Why is they here?
למה אני כאן? = Why am I here? | Why I am here? | Why is I here? | Why do I here?
למה היא רוצה את זה? = Why does she want it? | Why she wants it? | Why do she want it? | Why does she wants it?
למה הם לומדים עברית? = Why do they study Hebrew? | Why they study Hebrew? | Why does they study Hebrew? | Why are they study Hebrew?
למה אתה לא בא? (בקיצור) = Why don't you come? | Why you don't come? | Why doesn't you come? | Why aren't you come?
למה הוא לא יודע? (בקיצור) = Why doesn't he know? | Why he doesn't know? | Why don't he know? | Why doesn't he knows?
// --- how ---
איך ההורים שלך? = How are your parents? | How is your parents? | How your parents? | How do your parents?
איך אמא שלך? = How is your mom? | How are your mom? | How your mom? | How does your mom?
איך היא מגיעה לעבודה? = How does she get to work? | How she gets to work? | How do she get to work? | How does she gets to work?
איך הם יודעים? = How do they know? | How they know? | How does they know? | How are they know?
איך זה עובד? = How does it work? | How it works? | How do it work? | How does it works?
// --- who ---
מי אתה? = Who are you? | Who you? | Who is you? | Who do you?
מי היא? = Who is she? | Who she? | Who are she? | Who does she?
מי הם? = Who are they? | Who they? | Who is they? | Who do they?
מי רוצה גלידה? = Who wants ice cream? | Who want ice cream? | Who does wants ice cream? | Who is want ice cream?
מי יודע? = Who knows? | Who know? | Who does knows? | Who is know?
// --- how many, how much ---
כמה ספרים יש לך? = How many books do you have? | How much books do you have? | How many book do you have? | How many books you have?
כמה אחיות יש לו? = How many sisters does he have? | How many sisters does he has? | How much sisters does he have? | How many sister does he have?
כמה חתולים יש לה? = How many cats does she have? | How many cats do she have? | How much cats does she have? | How many cats she has?
כמה כסף יש לך? = How much money do you have? | How many money do you have? | How much money you have? | How much moneys do you have?
כמה מים הוא שותה? = How much water does he drink? | How many water does he drink? | How much water he drinks? | How much water does he drinks?
כמה ימים יש בשבוע? = How many days are there in a week? | How much days are there in a week? | How many day are there in a week? | How many days there are in a week?
// --- how old ---
בן כמה הוא? = How old is he? | How old he is? | How old does he? | How many years is he?
בת כמה היא? = How old is she? | How old she is? | How old are she? | How much old is she?
בני כמה הם? = How old are they? | How old is they? | How old they are? | How old do they?
בן כמה הכלב שלך? = How old is your dog? | How old your dog is? | How old does your dog? | How many years has your dog?
// --- what time ---
באיזו שעה אתה הולך לישון? = What time do you go to bed? | What time you go to bed? | What time does you go to bed? | What hour do you go to bed?
באיזו שעה היא קמה? = What time does she get up? | What time she gets up? | What time do she get up? | What time does she gets up?
באיזו שעה הם אוכלים? = What time do they eat? | What time they eat? | What time does they eat? | What time are they eat?
// --- which, whose ---
איזה יום היום? = What day is it today? | Which day today? | What day it is today? | How day is it today?
איזה אוטובוס נוסע לחיפה? = Which bus goes to Haifa? | Which bus go to Haifa? | Which bus does goes to Haifa? | Witch bus goes to Haifa?
איזו ילדה אחותך? = Which girl is your sister? | Which girl your sister? | Which girl does your sister? | Who girl is your sister?
של מי זה? = Whose is this? | Who's is this? | Whose this? | Who is this?
של מי הספרים האלה? = Whose books are these? | Whose books is these? | Who's books are these? | Whose books are this?
של מי המכונית הזאת? = Whose car is this? | Who's car is this? | Whose car this? | Who car is this?

=== en-present-continuous | הווה ממושך: I am working | Present continuous: I am working
--- A
// --- am, is, are + ing ---
אני עובד (עכשיו) = I am working | I working | I am work | I is working # work || אני עובדת (עכשיו) =
אתה משחק (עכשיו) = you are playing | you playing | you is playing | you are play # play
הוא קורא (עכשיו) = he is reading | he reading | he is read | he are reading # read
היא אוכלת (עכשיו) = she is eating | she eating | she is eat | she are eating # eat
אנחנו לומדים (עכשיו) = we are studying | we studying | we is studying | we are study # study || אנחנו לומדות (עכשיו) =
הם ישנים (עכשיו) = they are sleeping | they sleeping | they is sleeping | they are sleep # sleep
הוא (חיה) שותה (עכשיו) = it is drinking | it drinking | it is drink | it are drinking # drink
// --- בקיצור: I'm, he's, they're ---
אני מקשיב (עכשיו, בקיצור) = I'm listening | I'm listen | Im listening | I listening # listen || אני מקשיבה (עכשיו, בקיצור) =
הוא מדבר (עכשיו, בקיצור) = he's talking | his talking | he's talk | he talking # talk
הם מחכים (עכשיו, בקיצור) = they're waiting | their waiting | there waiting | they're wait # wait
אנחנו הולכים (עכשיו, בקיצור) = we're going | were going | we're go | we going # go || אנחנו הולכות (עכשיו, בקיצור) =
// --- איך כותבים את ing ---
לרוץ (צורת ing) = running | runing | runnig | runeing # run
לשחות (צורת ing) = swimming | swiming | swimmeing | swimeing # swim
לשבת (צורת ing) = sitting | siting | sitteing | siteing # sit
לעצור (צורת ing) = stopping | stoping | stoppeing | stopeing # stop
לחתוך (צורת ing) = cutting | cuting | cutteing | cuteing # cut
להכין (צורת ing) = making | makeing | makking | makeng # make
לכתוב (צורת ing) = writing | writeing | writting | writeng # write
לרקוד (צורת ing) = dancing | danceing | dancying | dancng # dance
לבוא (צורת ing) = coming | comeing | comming | comeng # come
לרכוב (צורת ing) = riding | rideing | ridding | rideng # ride
לשכב (צורת ing) = lying | lieing | liing | lyeing # lie
לקשור (צורת ing) = tying | tieing | tiing | tyeing # tie
ללמוד (צורת ing) = studying | studing | studiing | studyeing # study
לשחק (צורת ing) = playing | plaing | playng | plaiing # play
לפתוח (צורת ing) = opening | openning | openeing | opeing # open
לאכול (צורת ing) = eating | eatting | eateing | eatng # eat
לראות (צורת ing) = seeing | seing | seeying | seeng # see
// --- שלילה ---
אני לא ישן (עכשיו) = I am not sleeping | I not sleeping | I don't sleeping | I am not sleep # sleep || אני לא ישנה (עכשיו) =
הוא לא מקשיב (עכשיו, בקיצור) = he isn't listening | he doesn't listening | he not listening | he isn't listen # listen
הם לא משחקים (עכשיו, בקיצור) = they aren't playing | they don't playing | they not playing | they isn't playing # play
היא לא בוכה (עכשיו) = she is not crying | she not crying | she does not crying | she is not cry # cry
// --- שאלות ---
אתה ישן? (עכשיו) = Are you sleeping? | Do you sleeping? | Are you sleep? | Is you sleeping?
הוא עובד? (עכשיו) = Is he working? | Does he working? | Is he work? | Are he working?
הם באים? (עכשיו) = Are they coming? | Do they coming? | Is they coming? | Are they come?
מה אתה עושה? (עכשיו) = What are you doing? | What you are doing? | What do you doing? | What are you do?
לאן אתה הולך? (עכשיו) = Where are you going? | Where you are going? | Where do you going? | Where are you go?
למה היא בוכה? (עכשיו) = Why is she crying? | Why she is crying? | Why does she crying? | Why is she cry?
// --- תשובות קצרות ---
אתה מקשיב? כן (עכשיו) = Yes, I am | Yes, I do | Yes, I'm | Yes, I listening || את מקשיבה? כן (עכשיו) =
הוא ישן? לא (עכשיו, בקיצור) = No, he isn't | No, he doesn't | No, he not | No, he aren't
הם משחקים? כן (עכשיו) = Yes, they are | Yes, they do | Yes, they is | Yes, they're
// --- משפטים ---
אני קורא ספר עכשיו = I am reading a book now | I reading a book now | I am read a book now | I am reading book now || אני קוראת ספר עכשיו =
אמא מבשלת ארוחת ערב עכשיו = Mom is cooking dinner now | Mom cooking dinner now | Mom is cook dinner now | Mom are cooking dinner now
הילדים משחקים בחוץ עכשיו = The kids are playing outside now | The kids is playing outside now | The kids playing outside now | The kids are play outside now
יורד גשם עכשיו = It is raining now | It raining now | It is rain now | Is raining now
תראה, הכלב רץ! = Look, the dog is running! | Look, the dog running! | Look, the dog is runing! | Look, the dog are running!
שקט, התינוק ישן = Quiet, the baby is sleeping | Quiet, the baby sleeping | Quiet, the baby is sleep | Quiet, the baby are sleeping
אבא שלי נוהג עכשיו = My dad is driving now | My dad is driveing now | My dad driving now | My dad is drive now
אנחנו יושבים בכיתה עכשיו = We are sitting in class now | We are siting in class now | We sitting in class now | We is sitting in class now || אנחנו יושבות בכיתה עכשיו =
היא כותבת מכתב עכשיו = She is writing a letter now | She is writting a letter now | She writing a letter now | She is write a letter now
החתול שוכב על המיטה עכשיו = The cat is lying on the bed now | The cat is lieing on the bed now | The cat lying on the bed now | The cat is lie on the bed now
הם לא צופים בטלוויזיה עכשיו (בקיצור) = They aren't watching TV now | They don't watching TV now | They not watching TV now | They aren't watch TV now
--- B
אחי משחק במחשב עכשיו = My brother is playing on the computer now | My brother playing on the computer now | My brother is play on the computer now | Mine brother is playing on the computer now
מה הילדים עושים עכשיו? = What are the children doing now? | What do the children doing now? | What are the childs doing now? | What the children are doing now?
אמא שלה מדברת בטלפון עכשיו = Her mom is talking on the phone now | His mom is talking on the phone now | Her mom talking on the phone now | Her mom is talk on the phone now
הציפורים האלה שרות עכשיו = These birds are singing now | This birds are singing now | These birds is singing now | These birds singing now
למה אתה לא אוכל? (עכשיו, בקיצור) = Why aren't you eating? | Why don't you eating? | Why you aren't eating? | Why aren't you eat?
הנשים האלה מחכות לאוטובוס (עכשיו) = These women are waiting for the bus | These womans are waiting for the bus | These women is waiting for the bus | These women are waiting to the bus
אני לובש את המעיל של אחי היום = I am wearing my brother's coat today | I am wearing my brother coat today | I wearing my brother's coat today | I am wear my brother's coat today || אני לובשת את המעיל של אחי היום =
אין לי זמן, אני עושה שיעורי בית (בקיצור) = I don't have time, I'm doing my homework | I don't have time, I doing my homework | I don't have time, I'm do my homework | I doesn't have time, I'm doing my homework
מי שר בחדר שלך? (עכשיו) = Who is singing in your room? | Who singing in your room? | Who does singing in your room? | Who is sing in your room?
הילדים שלנו שוחים בבריכה עכשיו = Our children are swimming in the pool now | Our children are swiming in the pool now | Our childs are swimming in the pool now | Our children is swimming in the pool now
איפה אבא? הוא רוחץ את המכונית = Where is Dad? He is washing the car | Where Dad? He is washing the car | Where is Dad? He washing the car | Where is Dad? He is wash the car
הכלב של דנה אוכל את הנעל שלי! = Dana's dog is eating my shoe! | Dana dog is eating my shoe! | Dana's dog eating my shoe! | Dana's dog is eating mine shoe!
היא לא לומדת עכשיו, היא ישנה (בקיצור) = She isn't studying now, she's sleeping | She doesn't studying now, she's sleeping | She isn't studing now, she's sleeping | She isn't studying now, she sleeping
אתם מקשיבים למורה? (עכשיו) = Are you listening to the teacher? | Do you listening to the teacher? | Are you listening the teacher? | Are you listen to the teacher?
שני גברים רצים ברחוב עכשיו = Two men are running in the street now | Two mans are running in the street now | Two men is running in the street now | Two men are runing in the street now
ההורים שלי עובדים היום (עכשיו) = My parents are working today | My parents is working today | My parents working today | My parent are working today
התינוק שלהם בוכה עכשיו = Their baby is crying now | There baby is crying now | Their baby crying now | Their baby is cring now
מה אתה אוכל עכשיו? = What are you eating now? | What do you eating now? | What you are eating now? | What are you eat now?
אני מחכה לחבר שלי (עכשיו) = I am waiting for my friend | I am waiting to my friend | I waiting for my friend | I am wait for my friend
היא מצחצחת שיניים עכשיו = She is brushing her teeth now | She is brushing her tooths now | She brushing her teeth now | She is brush her teeth now
זה הכיסא שלי! למה אתה יושב כאן? = This is my chair! Why are you sitting here? | This is my chair! Why do you sitting here? | This is my chair! Why you are sitting here? | This is my chair! Why are you siting here?
הם מדברים אנגלית עכשיו? = Are they speaking English now? | Do they speaking English now? | Is they speaking English now? | Are they speak English now?
אנחנו מכינים עוגה לסבתא עכשיו = We are making a cake for Grandma now | We are makeing a cake for Grandma now | We making a cake for Grandma now | We are making cake for Grandma now || אנחנו מכינות עוגה לסבתא עכשיו =
אחותו רוכבת על אופניים עכשיו = His sister is riding a bike now | Her sister is riding a bike now | His sister riding a bike now | His sister is rideing a bike now
--- C
// --- כל הגופים ---
אני רץ (עכשיו) = I am running | I am runing | I running | I is running # run || אני רצה (עכשיו) =
אתה כותב (עכשיו) = you are writing | you are writeing | you writing | you is writing # write
הוא שוחה (עכשיו) = he is swimming | he is swiming | he swimming | he are swimming # swim
היא רוקדת (עכשיו) = she is dancing | she is danceing | she dancing | she are dancing # dance
הוא (חיה) אוכל (עכשיו) = it is eating | it eating | it is eat | it are eating # eat
אנחנו יושבים (עכשיו) = we are sitting | we are siting | we sitting | we is sitting # sit || אנחנו יושבות (עכשיו) =
אתם צוחקים (עכשיו) = you are laughing | you is laughing | you laughing | you are laugh # laugh
הם רצים (עכשיו) = they are running | they are runing | they running | they is running # run
הן שרות (עכשיו) = they are singing | they singing | they is singing | they are sing # sing
// --- בקיצור ---
אני בא (עכשיו, בקיצור) = I'm coming | I'm comeing | I coming | I'm come # come || אני באה (עכשיו, בקיצור) =
אתה מדבר (עכשיו, בקיצור) = you're talking | your talking | you talking | you're talk # talk
היא ישנה (עכשיו, בקיצור) = she's sleeping | shes sleeping | she sleeping | she's sleep # sleep
זה עובד (עכשיו, בקיצור) = it's working | its working | it working | it's work # work
// --- שלילה ---
אני לא צוחק (עכשיו, בקיצור) = I'm not laughing | I amn't laughing | I don't laughing | I not laughing # laugh || אני לא צוחקת (עכשיו, בקיצור) =
אתה לא מקשיב (עכשיו, בקיצור) = you aren't listening | you don't listening | you isn't listening | you not listening # listen
היא לא עובדת (עכשיו, בקיצור) = she isn't working | she doesn't working | she not working | she aren't working # work
אנחנו לא הולכים (עכשיו) = we are not going | we do not going | we not going | we are not go # go || אנחנו לא הולכות (עכשיו) =
הם לא ישנים (עכשיו) = they are not sleeping | they do not sleeping | they not sleeping | they is not sleeping # sleep
זה לא עובד (עכשיו, בקיצור) = it isn't working | it doesn't working | it not working | it isn't work # work
// --- שאלות ---
אני מדבר מהר מדי? (עכשיו) = Am I talking too fast? | Do I talking too fast? | Is I talking too fast? | Am I talk too fast? || אני מדברת מהר מדי? (עכשיו) =
היא ישנה? (עכשיו) = Is she sleeping? | Does she sleeping? | Is she sleep? | Are she sleeping?
אתם באים? (עכשיו) = Are you coming? | Do you coming? | Are you comeing? | Is you coming?
זה עובד? (עכשיו) = Is it working? | Does it working? | Is it work? | Are it working?
אנחנו מנצחים? (עכשיו) = Are we winning? | Do we winning? | Are we wining? | Is we winning? || אנחנו מנצחות? (עכשיו) =
הן רוקדות? (עכשיו) = Are they dancing? | Do they dancing? | Is they dancing? | Are they danceing?
// --- תשובות קצרות ---
אתה בוכה? לא (עכשיו, בקיצור) = No, I'm not | No, I amn't | No, I don't | No, I not || את בוכה? לא (עכשיו, בקיצור) =
היא באה? כן (עכשיו) = Yes, she is | Yes, she does | Yes, she's | Yes, she are
אתם מקשיבים? כן (עכשיו) = Yes, we are | Yes, we do | Yes, we're | Yes, we is
הם עובדים? לא (עכשיו, בקיצור) = No, they aren't | No, they don't | No, they isn't | No, they not
יורד גשם? כן (עכשיו) = Yes, it is | Yes, it does | Yes, it's | Yes, it are
// --- עוד צורות ing ---
לקבל (צורת ing) = getting | geting | getteing | geteing # get
לשים (צורת ing) = putting | puting | putteing | puteing # put
לנצח (צורת ing) = winning | wining | winneing | wineing # win
לעשות קניות (צורת ing) = shopping | shoping | shoppeing | shopeing # shop
להתחיל (צורת ing) = beginning | begining | beginneing | begineing # begin
לקחת (צורת ing) = taking | takeing | takking | takeng # take
לתת (צורת ing) = giving | giveing | givving | giveng # give
לנהוג (צורת ing) = driving | driveing | drivving | driveng # drive
לחייך (צורת ing) = smiling | smileing | smilling | smileng # smile
להשתמש (צורת ing) = using | useing | ussing | useng # use
לעוף (צורת ing) = flying | fliing | fling | flyeing # fly
לבכות (צורת ing) = crying | criing | cring | cryeing # cry
לקנות (צורת ing) = buying | buing | buiing | buyeing # buy
לנסות (צורת ing) = trying | triing | tring | tryeing # try
ללכת (צורת ing) = going | goeing | goiing | gooing # go
לעשות (צורת ing) = doing | doeing | doiing | dooing # do
להקשיב (צורת ing) = listening | listenning | listeneing | listning # listen
לבקר (צורת ing) = visiting | visitting | visiteing | visting # visit
לנקות (צורת ing) = cleaning | cleanning | cleaneing | cleanng # clean
לקרוא (צורת ing) = reading | readding | readeing | readng # read
לישון (צורת ing) = sleeping | sleepping | sleepeing | sleping # sleep

=== en-simple-vs-continuous | כל יום או עכשיו? works / is working | Every day or right now? works / is working
--- A
// --- מילות זמן ---
עכשיו = now | never | every day | usually
ברגע זה = at the moment | in the moment | on the moment | at moment
כל יום = every day | all day | all the days | every days
תמיד = always | usually | never | sometimes
בדרך כלל = usually | always | now | never
לפעמים = sometimes | sometime | always | never
אף פעם לא = never | ever | always | sometimes
// --- אותו פועל: כל יום או עכשיו? ---
הוא משחק (כל יום) = he plays | he is playing | he play | he playing # play
הוא משחק (עכשיו) = he is playing | he plays | he playing | he is play # play
אני קורא (כל יום) = I read | I am reading | I reads | I reading # read || אני קוראת (כל יום) =
אני קורא (עכשיו) = I am reading | I read | I reading | I am read # read || אני קוראת (עכשיו) =
היא אוכלת (עכשיו) = she is eating | she eats | she eating | she is eat # eat
היא אוכלת (כל יום) = she eats | she is eating | she eat | she is eats # eat
הם עובדים (כל יום) = they work | they are working | they works | they working # work
הם עובדים (עכשיו) = they are working | they work | they working | they are work # work
אנחנו לומדים (עכשיו) = we are studying | we study | we studying | we are study # study || אנחנו לומדות (עכשיו) =
אנחנו לומדים (כל יום) = we study | we are studying | we studies | we studying # study || אנחנו לומדות (כל יום) =
// --- משפטים עם מילות זמן ---
הוא משחק כדורגל כל יום = He plays soccer every day | He is playing soccer every day | He play soccer every day | He playing soccer every day
הוא משחק כדורגל ברגע זה = He is playing soccer right now | He plays soccer right now | He playing soccer right now | He is play soccer right now
אני תמיד קם בשבע = I always get up at seven | I always getting up at seven | I always gets up at seven | Always I get up at seven || אני תמיד קמה בשבע =
היא בדרך כלל הולכת ברגל לבית הספר = She usually walks to school | She is usually walking to school | She usually walk to school | She usually walking to school
היא הולכת ברגל לבית הספר ברגע זה = She is walking to school right now | She walks to school right now | She walking to school right now | She is walk to school right now
אמא שלי מבשלת כל ערב = My mom cooks every evening | My mom is cooking every evening | My mom cook every evening | My mom cooking every evening
אמא שלי מבשלת ברגע זה = My mom is cooking at the moment | My mom cooks at the moment | My mom cooking at the moment | My mom is cook at the moment
אנחנו צופים בסרט ברגע זה = We are watching a movie right now | We watch a movie right now | We watching a movie right now | We are watch a movie right now || אנחנו צופות בסרט ברגע זה =
בדרך כלל אנחנו צופים בטלוויזיה בערב = We usually watch TV in the evening | We are usually watching TV in the evening | We usually watches TV in the evening | We usually watching TV in the evening || בדרך כלל אנחנו צופות בטלוויזיה בערב =
יורד כאן גשם כל חורף = It rains here every winter | It is raining here every winter | It rain here every winter | It raining here every winter
תראה, יורד שלג! = Look, it is snowing! | Look, it snows! | Look, it snowing! | Look, it is snow!
הם אף פעם לא אוכלים בשר = They never eat meat | They are never eating meat | They never eats meat | They don't never eat meat
היום הוא לובש חולצה אדומה = Today he is wearing a red shirt | Today he wearing a red shirt | Today he is wear a red shirt | Today he is wearing a shirt red
// --- שלילה ושאלות ---
הוא לא עובד בימי שישי (בקיצור) = He doesn't work on Fridays | He not work on Fridays | He doesn't works on Fridays | He don't work on Fridays
הוא לא עובד ברגע זה (בקיצור) = He isn't working right now | He doesn't working right now | He not working right now | He isn't work right now
מה אתה עושה ברגע זה? = What are you doing right now? | What do you do right now? | What you doing right now? | What are you do right now?
מה אתה עושה כל יום שישי? = What do you do every Friday? | What are you doing every Friday? | What you do every Friday? | What does you do every Friday?
אתה אוכל ארוחת בוקר כל יום? = Do you eat breakfast every day? | Are you eating breakfast every day? | Does you eat breakfast every day? | Do you eating breakfast every day?
אתה אוכל ברגע זה? = Are you eating right now? | Do you eat right now? | Are you eat right now? | Do you eating right now?
// --- פעלים שנשארים פשוטים: know, want, like, need, understand ---
אני יודע = I know | I am knowing | I knowing | I knows # know || אני יודעת =
אני רוצה גלידה עכשיו = I want ice cream now | I am wanting ice cream now | I wanting ice cream now | I wants ice cream now
אני אוהב את השיר הזה = I like this song | I am liking this song | I liking this song | I likes this song || אני אוהבת את השיר הזה =
אני צריך עזרה עכשיו = I need help now | I am needing help now | I needing help now | I needs help now || אני צריכה עזרה עכשיו =
אני מבין עכשיו = I understand now | I am understanding now | I understanding now | I understands now || אני מבינה עכשיו =
הוא לא מבין את השאלה (בקיצור) = He doesn't understand the question | He isn't understanding the question | He doesn't understands the question | He not understand the question
אתה רוצה מים? = Do you want water? | Are you wanting water? | Does you want water? | Are you want water?
היא יודעת את התשובה = She knows the answer | She is knowing the answer | She know the answer | She knowing the answer
אנחנו מאוד אוהבים את המורה שלנו = We love our teacher | We are loving our teacher | We loves our teacher | We loving our teacher || אנחנו מאוד אוהבות את המורה שלנו =
הוא שונא גשם = He hates rain | He is hating rain | He hate rain | He hating rain
היא זוכרת את השם שלי = She remembers my name | She is remembering my name | She remember my name | She remembering my name
יש לו מכונית חדשה = He has a new car | He is having a new car | He have a new car | He having a new car
--- B
איפה הילדים? הם משחקים בחוץ = Where are the kids? They are playing outside | Where are the kids? They play outside | Where is the kids? They are playing outside | Where are the kids? They playing outside
מה אמא שלך עושה? היא רופאה = What does your mom do? She is a doctor | What is your mom doing? She is a doctor | What does your mom do? She is doctor | What do your mom do? She is a doctor
החברים שלי משחקים כדורגל כל יום שלישי = My friends play soccer every Tuesday | My friends are playing soccer every Tuesday | My friends plays soccer every Tuesday | Mine friends play soccer every Tuesday
שקט! התינוק של השכנים ישן = Quiet! The neighbors' baby is sleeping | Quiet! The neighbors' baby sleeps | Quiet! The neighbors baby is sleeping | Quiet! The neighbors' baby sleeping
למה אתה צוחק? זה לא מצחיק (בקיצור) = Why are you laughing? It isn't funny | Why do you laugh? It isn't funny | Why are you laughing? It doesn't funny | Why you are laughing? It isn't funny
היא לא רוצה לשחק עכשיו, היא עייפה (בקיצור) = She doesn't want to play now, she is tired | She isn't wanting to play now, she is tired | She doesn't wants to play now, she is tired | She doesn't want to play now, she tired
האנשים האלה מחכים כאן כל בוקר = These people wait here every morning | These people are waiting here every morning | These peoples wait here every morning | These people waits here every morning
יש לי שני אחים והם תמיד רבים = I have two brothers and they always fight | I am having two brothers and they always fight | I have two brothers and they always fights | I have two brother and they always fight
כמה שפות אתה מדבר? = How many languages do you speak? | How many languages are you speaking? | How much languages do you speak? | How many languages you speak?
באיזו שפה הם מדברים ברגע זה? = What language are they speaking right now? | What language do they speak right now? | What language they are speaking right now? | What language are they speak right now?
הכלב שלנו מאוד אוהב עצמות = Our dog loves bones | Our dog is loving bones | Our dog love bones | Ours dog loves bones
אני לא מבין את המילה הזאת (בקיצור) = I don't understand this word | I'm not understanding this word | I doesn't understand this word | I don't understand these word || אני לא מבינה את המילה הזאת (בקיצור) =
הילדים צריכים את הספרים שלהם עכשיו = The children need their books now | The children are needing their books now | The childs need their books now | The children need there books now
מי מבשל אצלכם כל יום? = Who cooks at your house every day? | Who is cooking at your house every day? | Who cook at your house every day? | Who does cooks at your house every day?
מי מבשל במטבח ברגע זה? = Who is cooking in the kitchen right now? | Who cooks in the kitchen right now? | Who cooking in the kitchen right now? | Who does cooking in the kitchen right now?
סבתא שלי שותה תה כל בוקר = My grandma drinks tea every morning | My grandma is drinking tea every morning | My grandma drink tea every morning | My grandma drinking tea every morning
תראו, סבא רוקד! = Look, Grandpa is dancing! | Look, Grandpa dances! | Look, Grandpa is danceing! | Look, Grandpa dancing!
אתה מכיר את האישה הזאת? = Do you know this woman? | Are you knowing this woman? | Do you know this women? | Does you know this woman?
הם אוכלים את התפוחים שלי ברגע זה! = They are eating my apples right now! | They eat my apples right now! | They are eating mine apples right now! | They eating my apples right now!
אני לא עובד היום, אני חולה (בקיצור) = I'm not working today, I'm sick | I'm not work today, I'm sick | I don't working today, I'm sick | I'm not working today, I sick || אני לא עובדת היום, אני חולה (בקיצור) =
המורה שלנו תמיד מחייכת = Our teacher always smiles | Our teacher always smiling | Our teacher always smile | Ours teacher always smiles
אתה אוהב את בית הספר שלך? = Do you like your school? | Are you liking your school? | Do you like you school? | Does you like your school?
לאן אתם הולכים ברגע זה? = Where are you going right now? | Where do you go right now? | Where you are going right now? | Where are you go right now?
לאן אתם הולכים כל שבת? = Where do you go every Saturday? | Where are you going every Saturday? | Where you go every Saturday? | Where does you go every Saturday?
--- C
// --- אותו פועל פעמיים: כל הגופים ---
אתה כותב (כל יום) = you write | you are writing | you writes | you writing # write
אתה כותב (עכשיו) = you are writing | you write | you writing | you are write # write
היא רצה (כל יום) = she runs | she is running | she run | she running # run
היא רצה (עכשיו) = she is running | she runs | she running | she is run # run
הוא ישן (כל יום) = he sleeps | he is sleeping | he sleep | he sleeping # sleep
הוא ישן (עכשיו) = he is sleeping | he sleeps | he sleeping | he is sleep # sleep
אנחנו אוכלים (כל יום) = we eat | we are eating | we eats | we eating # eat || אנחנו אוכלות (כל יום) =
אנחנו אוכלים (עכשיו) = we are eating | we eat | we eating | we are eat # eat || אנחנו אוכלות (עכשיו) =
הם משחקים (כל יום) = they play | they are playing | they plays | they playing # play
הם משחקים (עכשיו) = they are playing | they play | they playing | they are play # play
אני הולך (כל יום) = I go | I am going | I goes | I going # go || אני הולכת (כל יום) =
אני הולך (עכשיו) = I am going | I go | I going | I am go # go || אני הולכת (עכשיו) =
הוא (חיה) שותה (כל יום) = it drinks | it is drinking | it drink | it drinking # drink
הוא (חיה) שותה (עכשיו) = it is drinking | it drinks | it drinking | it is drink # drink
אתם לומדים (כל יום) = you study | you are studying | you studies | you studying # study
אתם לומדים (עכשיו) = you are studying | you study | you studying | you are study # study
היא עושה (כל יום) = she does | she is doing | she do | she doing # do
היא עושה (עכשיו) = she is doing | she does | she doing | she is do # do
הוא צופה (כל יום) = he watches | he is watching | he watch | he watching # watch
הוא צופה (עכשיו) = he is watching | he watches | he watching | he is watch # watch
// --- שלילה ---
הוא לא משחק (כל יום, בקיצור) = he doesn't play | he isn't playing | he doesn't plays | he don't play # play
הוא לא משחק (עכשיו, בקיצור) = he isn't playing | he doesn't play | he doesn't playing | he not playing # play
אני לא עובד (כל יום, בקיצור) = I don't work | I'm not working | I doesn't work | I not work # work || אני לא עובדת (כל יום, בקיצור) =
אני לא עובד (עכשיו, בקיצור) = I'm not working | I don't work | I don't working | I'm not work # work || אני לא עובדת (עכשיו, בקיצור) =
הם לא ישנים (עכשיו, בקיצור) = they aren't sleeping | they don't sleep | they don't sleeping | they aren't sleep # sleep
הן לא לומדות (כל יום, בקיצור) = they don't study | they aren't studying | they doesn't study | they not study # study
// --- שאלות ---
אתה משחק? (כל יום) = Do you play? | Are you playing? | Does you play? | Do you playing?
אתה משחק? (עכשיו) = Are you playing? | Do you play? | Are you play? | Do you playing?
היא עובדת? (כל יום) = Does she work? | Is she working? | Does she works? | Do she work?
היא עובדת? (עכשיו) = Is she working? | Does she work? | Is she work? | Does she working?
הם באים? (כל יום) = Do they come? | Are they coming? | Does they come? | Do they coming?
הם באים? (עכשיו) = Are they coming? | Do they come? | Are they come? | Do they coming?
// --- עם מילות זמן ---
היא תמיד שרה = She always sings | She is always sing | She always sing | She always singing
היא שרה ברגע זה = She is singing at the moment | She sings at the moment | She singing at the moment | She is sing at the moment
אנחנו בדרך כלל אוכלים בבית = We usually eat at home | We usually eating at home | We usually eats at home | We eat usually at home || אנחנו בדרך כלל אוכלות בבית =
היום אנחנו אוכלים במסעדה = Today we are eating at a restaurant | Today we eating at a restaurant | Today we are eat at a restaurant | Today we is eating at a restaurant || היום אנחנו אוכלות במסעדה =
הוא רץ כל בוקר = He runs every morning | He is running every morning | He run every morning | He running every morning
הוא רץ ברגע זה = He is running right now | He runs right now | He running right now | He is runing right now
הם לפעמים משחקים שח = They sometimes play chess | They are sometimes playing chess | They sometimes plays chess | They sometimes playing chess
אני אף פעם לא שותה קפה = I never drink coffee | I am never drinking coffee | I never drinks coffee | I don't never drink coffee
אני שותה מים ברגע זה = I am drinking water right now | I drink water right now | I drinking water right now | I am drink water right now
// --- פעלים שנשארים פשוטים ---
הוא יודע (עכשיו) = he knows | he is knowing | he know | he knowing # know
הם רוצים (עכשיו) = they want | they are wanting | they wants | they wanting # want
היא אוהבת (עכשיו) = she likes | she is liking | she like | she liking # like
אנחנו צריכים (עכשיו) = we need | we are needing | we needs | we needing # need || אנחנו צריכות (עכשיו) =
אתה מבין (עכשיו) = you understand | you are understanding | you understands | you understanding # understand
אני זוכר (עכשיו) = I remember | I am remembering | I remembers | I remembering # remember || אני זוכרת (עכשיו) =
היא שונאת (עכשיו) = she hates | she is hating | she hate | she hating # hate
אני לא יודע (עכשיו, בקיצור) = I don't know | I'm not knowing | I doesn't know | I not know # know || אני לא יודעת (עכשיו, בקיצור) =
היא לא רוצה (עכשיו, בקיצור) = she doesn't want | she isn't wanting | she don't want | she doesn't wants # want
אתה מבין? (עכשיו) = Do you understand? | Are you understanding? | Does you understand? | Are you understand?
הוא צריך עזרה? (עכשיו) = Does he need help? | Is he needing help? | Does he needs help? | Do he need help?
הם אוהבים את זה? (עכשיו) = Do they like it? | Are they liking it? | Does they like it? | Do they likes it?

=== en-prepositions | מילות יחס: in, on, at, to, from | Prepositions: in, on, at, to, from
--- A
// --- מקום: in, on, at ---
במטבח = in the kitchen | on the kitchen | at the kitchen | in kitchen
על השולחן = on the table | in the table | at the table | on table
בבית הספר = at school | on school | to school | of school
בבית = at home | in home | on home | at the home
באוטובוס = on the bus | at the bus | on bus | in bus
במכונית = in the car | on the car | at the car | in car
בעבודה = at work | in work | on work | at the work
על הקיר = on the wall | in the wall | at the wall | on wall
בחדר שלי = in my room | on my room | at my room | in mine room
בישראל = in Israel | at Israel | on Israel | in the Israel
בטלוויזיה = on TV | in TV | at TV | in the TV
בתמונה = in the picture | on the picture | at the picture | in picture
בקומה השנייה = on the second floor | in the second floor | at the second floor | on second floor
// --- זמן: in, on, at ---
בבוקר = in the morning | on the morning | at the morning | in morning
בערב = in the evening | at the evening | on the evening | in evening
בלילה = at night | in night | on night | at the night
בצהריים (ב-12) = at noon | in noon | on noon | at the noon
ביום ראשון = on Sunday | in Sunday | at Sunday | on the Sunday
ביולי = in July | on July | at July | in the July
בשעה חמש = at five o'clock | in five o'clock | on five o'clock | at the five o'clock
ביום ההולדת שלי = on my birthday | in my birthday | at my birthday | on mine birthday
בשנת 2020 = in 2020 | on 2020 | at 2020 | in the 2020
בקיץ = in the summer | on the summer | at the summer | in a summer
בחמישה במאי = on May 5 | in May 5 | at May 5 | on the May 5
// --- to, from, with, for, about ---
אני הולך לבית הספר = I go to school | I go at school | I go in school | I go school || אני הולכת לבית הספר =
מישראל = from Israel | of Israel | to Israel | for Israel
עם חברים = with friends | whit friends | by friends | to friends
בשביל אמא = for Mom | to Mom | four Mom | from Mom
ספר על חיות = a book about animals | a book of animals | a book over animals | a book for animals
// --- איפה בדיוק? ---
ליד הדלת = next to the door | next the door | next of the door | near of the door
מתחת למיטה = under the bed | above the bed | under to the bed | under of the bed
מאחורי הבית = behind the house | in front of the house | behind of the house | behind to the house
לפני הבית (מקום) = in front of the house | in front the house | before of the house | behind the house
בין הכיסא לשולחן = between the chair and the table | between the chair to the table | among the chair and the table | between of the chair and the table
מעל הדלת = above the door | under the door | above of the door | up the door
// --- משפטים ---
הספר על השולחן = The book is on the table | The book is in the table | The book on the table | The book is at the table
אנחנו גרים בתל אביב = We live in Tel Aviv | We live at Tel Aviv | We live on Tel Aviv | We live Tel Aviv || אנחנו גרות בתל אביב =
השיעור מתחיל בשמונה = The lesson starts at eight | The lesson starts in eight | The lesson starts on eight | The lesson starts eight
אני מקשיב למוזיקה (כל יום) = I listen to music | I listen music | I listen for music | I listen at music || אני מקשיבה למוזיקה (כל יום) =
הוא מחכה לאוטובוס (עכשיו) = He is waiting for the bus | He is waiting to the bus | He is waiting the bus | He is waiting at the bus
היא מסתכלת על התמונה (עכשיו) = She is looking at the picture | She is looking on the picture | She is looking the picture | She is looking to the picture
הוא בא מצרפת = He comes from France | He comes of France | He comes to France | He comes from the France
אנחנו נוסעים לאילת כל קיץ = We go to Eilat every summer | We go in Eilat every summer | We go at Eilat every summer | We go Eilat every summer || אנחנו נוסעות לאילת כל קיץ =
החתול ישן מתחת לשולחן (עכשיו) = The cat is sleeping under the table | The cat is sleeping under to the table | The cat is sleeping under of the table | The cat is sleeping down the table
יום ההולדת שלי במרץ = My birthday is in March | My birthday is on March | My birthday is at March | My birthday in March
אני הולך הביתה עכשיו = I am going home now | I am going to home now | I am going at home now | I am going in home now || אני הולכת הביתה עכשיו =
הוא מגיע לבית הספר באוטובוס = He gets to school by bus | He gets to school with bus | He gets to school in bus | He gets to school on bus
אנחנו מדברים על הסרט (עכשיו) = We are talking about the movie | We are talking on the movie | We are talking about of the movie | We are talking at the movie || אנחנו מדברות על הסרט (עכשיו) =
הם משחקים בפארק בשבת (כל שבוע) = They play in the park on Saturday | They play in the park in Saturday | They play on the park on Saturday | They play in the park at Saturday
--- B
יש חתול מתחת למכונית = There is a cat under the car | There is cat under the car | There are a cat under the car | There is a cat under of the car
הנעליים שלך ליד הדלת = Your shoes are next to the door | Your shoes is next to the door | Your shoes are next the door | You shoes are next to the door
מה יש בין הבית שלך לפארק? = What is between your house and the park? | What is between your house to the park? | What between your house and the park? | What is among your house and the park?
אבא שלי עובד בלילה = My dad works at night | My dad works in night | My dad work at night | My dad works on night
הם לא גרים בישראל (בקיצור) = They don't live in Israel | They don't live at Israel | They doesn't live in Israel | They don't live on Israel
באיזו שעה אתה קם ביום ראשון? = What time do you get up on Sunday? | What time do you get up in Sunday? | What time you get up on Sunday? | What time do you get up at Sunday?
הילדים יושבים על הרצפה עכשיו = The children are sitting on the floor now | The children are sitting in the floor now | The childs are sitting on the floor now | The children sitting on the floor now
יום ההולדת של אמא שלי באוגוסט = My mom's birthday is in August | My mom's birthday is on August | My mom birthday is in August | My mom's birthday is at August
יש תמונות על הקיר בחדר שלה = There are pictures on the wall in her room | There is pictures on the wall in her room | There are pictures in the wall in her room | There are pictures on the wall at her room
הוא הולך לבית הספר עם אחותו = He goes to school with his sister | He goes to school with her sister | He go to school with his sister | He goes at school with his sister
אנחנו לא לומדים בשבת (בקיצור) = We don't study on Saturday | We don't study in Saturday | We doesn't study on Saturday | We don't study at Saturday || אנחנו לא לומדות בשבת (בקיצור) =
על מה אתם מדברים? (עכשיו) = What are you talking about? | About what you are talking? | What are you talking on? | What do you talking about?
מאיפה המורה שלכם? = Where is your teacher from? | From where your teacher? | Where does your teacher from? | Where your teacher is from?
הכלב של רון ישן מאחורי הספה (עכשיו) = Ron's dog is sleeping behind the sofa | Ron's dog is sleeping behind of the sofa | Ron dog is sleeping behind the sofa | Ron's dog sleeping behind the sofa
העכברים גרים מתחת לבית = The mice live under the house | The mouses live under the house | The mice lives under the house | The mice live under to the house
זאת מתנה בשביל סבתא שלי = This is a present for my grandma | This is present for my grandma | This is a present at my grandma | These is a present for my grandma
למי אתה מחכה? (עכשיו) = Who are you waiting for? | Who are you waiting to? | Who you are waiting for? | Who do you waiting for?
היא קוראת ספר על כלבים עכשיו = She is reading a book about dogs now | She is reading book about dogs now | She reading a book about dogs now | She is reading a book over dogs now
בבוקר אני שותה תה עם חלב = In the morning I drink tea with milk | On the morning I drink tea with milk | In the morning I drinks tea with milk | At the morning I drink tea with milk
האנשים באוטובוס עייפים = The people on the bus are tired | The people on the bus is tired | The peoples on the bus are tired | The people at the bus are tired
יש לנו שיעור אנגלית ביום שני בעשר = We have English class on Monday at ten | We have English class in Monday at ten | We have English class on Monday in ten | We has English class on Monday at ten
המפתחות שלי לא בתיק (בקיצור) = My keys aren't in the bag | My keys isn't in the bag | My keys aren't at the bag | Mine keys aren't in the bag
הוא יושב ליד החלון (כל יום) = He sits next to the window | He sits next the window | He sit next to the window | He sits next of the window
החנות נפתחת בתשע בבוקר = The store opens at nine in the morning | The store opens in nine in the morning | The store opens at nine on the morning | The store open at nine in the morning
הציפורים עפות מעל הבתים (כל יום) = The birds fly above the houses | The birds flies above the houses | The birds fly above of the houses | The birds fly up the houses
--- C
// --- in: בתוך מקום ---
בגינה = in the garden | on the garden | at the garden | in garden
בכיתה = in the classroom | on the classroom | to the classroom | in classroom
בתיק = in the bag | on the bag | at the bag | in bag
בלונדון = in London | at London | on London | in the London
בקופסה = in the box | on the box | at the box | in box
בכיס שלי = in my pocket | on my pocket | at my pocket | in mine pocket
בעולם = in the world | on the world | at the world | in world
// --- on: על משהו ---
על הרצפה = on the floor | in the floor | at the floor | on floor
על המדף = on the shelf | in the shelf | at the shelf | on shelf
ברכבת = on the train | at the train | on train | in train
במטוס = on the plane | at the plane | on plane | in plane
על הלוח = on the board | in the board | at the board | to the board
בעמוד 10 = on page 10 | in page 10 | at page 10 | on the page 10
ברדיו = on the radio | in the radio | at the radio | on radio
// --- at: בנקודה ---
בתחנת האוטובוס = at the bus stop | on the bus stop | in the bus stop | at bus stop
במסיבה = at the party | in the party | on the party | at party
בבית של סבתא = at Grandma's house | on Grandma's house | at Grandma house | to Grandma's house
// --- זמן ---
בשמונה וחצי = at eight thirty | in eight thirty | on eight thirty | at the eight thirty
ביום שישי = on Friday | in Friday | at Friday | on the Friday
בימי שני = on Mondays | in Mondays | at Mondays | on Monday's
בדצמבר = in December | on December | at December | in the December
בחורף = in the winter | on the winter | at the winter | in a winter
בשנת 2015 = in 2015 | on 2015 | at 2015 | in the 2015
אחר הצהריים = in the afternoon | at the afternoon | on the afternoon | in afternoon
בחצות = at midnight | in midnight | on midnight | at the midnight
ביום שלישי בבוקר = on Tuesday morning | in Tuesday morning | at Tuesday morning | on the Tuesday morning
באחד בינואר = on January 1 | in January 1 | at January 1 | on the January 1
בשבע בערב = at seven in the evening | in seven in the evening | at seven on the evening | at seven at the evening
ביום ההולדת שלו = on his birthday | in his birthday | at his birthday | on her birthday
// --- to, from, with, without, for, about ---
היא הולכת לחנות (כל יום) = She goes to the store | She goes at the store | She goes the store | She goes on the store
מהבית = from home | of home | to home | from a home
עם אמא שלי = with my mom | whit my mom | to my mom | with mine mom
בשביל הילדים = for the children | four the children | to the children | from the children
סרט על כלב = a movie about a dog | a movie of a dog | a movie over a dog | a movie about dog
מחיפה לתל אביב = from Haifa to Tel Aviv | from Haifa at Tel Aviv | of Haifa to Tel Aviv | from Haifa for Tel Aviv
בלי סוכר = without sugar | with out sugar | whitout sugar | no with sugar
// --- איפה בדיוק? ---
ליד בית הספר = next to the school | next the school | next of the school | beside of the school
מתחת לכיסא = under the chair | under to the chair | under of the chair | down the chair
מעל המיטה = above the bed | above of the bed | above to the bed | up the bed
מאחורי העץ = behind the tree | behind of the tree | back the tree | behind to the tree
לפני המכונית (מקום) = in front of the car | in front the car | in the front to the car | on front of the car
בין שני עצים = between two trees | among two trees | between of two trees | between two tree
// --- משפטים קצרים ---
הכדור מתחת למכונית = The ball is under the car | The ball is under to the car | The ball under the car | The ball is down the car
התמונה מעל הספה = The picture is above the sofa | The picture is above of the sofa | The picture above the sofa | The picture is up the sofa
דני יושב בין רון לגיל (כל יום) = Danny sits between Ron and Gil | Danny sits between Ron to Gil | Danny sits among Ron and Gil | Danny sits between of Ron and Gil
אני בבית = I am at home | I am in home | I am on home | I at home
הם בעבודה = They are at work | They are on work | They are at the work | They at work

=== en-modals | יכול, חייב, צריך: can, must, have to, should | can, must, have to, should
--- A
// --- can: יכול, יודע לעשות ---
אני יכול = I can | I cans | I am can | I can to || אני יכולה =
הוא יכול = he can | he cans | he is can | he can to
אני יכול לשחות = I can swim | I can to swim | I can swimming | I am can swim # swim || אני יכולה לשחות =
הוא יכול לשחות = he can swim | he cans swim | he can swims | he can to swim # swim
הם יכולים לבוא = they can come | they cans come | they can to come | they are can come # come
היא יכולה לרוץ מהר = She can run fast | She cans run fast | She can runs fast | She can to run fast
היא יודעת לרכוב על אופניים = She can ride a bike | She can to ride a bike | She cans ride a bike | She can rides a bike
// --- can't, cannot ---
אני לא יכול = I cannot | I don't can | I not can | I am not can || אני לא יכולה =
אני לא יכול (בקיצור) = I can't | I don't can | I cann't | I amn't can || אני לא יכולה (בקיצור) =
הוא לא יכול לבוא (בקיצור) = he can't come | he doesn't can come | he can't to come | he can't comes # come
// --- שאלות ותשובות קצרות ---
אתה יכול לעזור? = Can you help? | Do you can help? | Can you to help? | Are you can help?
היא יכולה לשיר? = Can she sing? | Does she can sing? | Can she sings? | Can she to sing?
אתה יכול לבוא? כן = Yes, I can | Yes, I do | Yes, I am | Yes, I can to || את יכולה לבוא? כן =
הוא יכול לנהוג? לא (בקיצור) = No, he can't | No, he doesn't | No, he isn't | No, he cann't
// --- must: חייב, mustn't: אסור ---
אני חייב ללכת (must) = I must go | I must to go | I am must go | I must going # go || אני חייבת ללכת (must) =
היא חייבת ללמוד (must) = she must study | she musts study | she must studies | she must to study # study
אתם חייבים להקשיב (must) = You must listen | You must to listen | You musts listen | You must listening
אסור לך לרוץ כאן (בקיצור) = You mustn't run here | You don't must run here | You mustn't to run here | You mustn't running here
אסור לנו לדבר = We must not talk | We must not to talk | We not must talk | We do not must talk
// --- have to, has to: צריך, חייב ---
אני צריך לקום מוקדם (have to) = I have to get up early | I have get up early | I has to get up early | I am have to get up early || אני צריכה לקום מוקדם (have to) =
הוא צריך לעבוד (have to) = he has to work | he have to work | he has work | he has to works # work
היא חייבת לנקות את החדר שלה (have to) = She has to clean her room | She have to clean her room | She has clean her room | She has to cleans her room
אנחנו צריכים לחכות (have to) = we have to wait | we has to wait | we have wait | we are have to wait # wait || אנחנו צריכות לחכות (have to) =
// --- don't have to: לא חייב (אבל מותר) ---
אני לא חייב ללכת (בקיצור) = I don't have to go | I mustn't go | I not have to go | I don't have go || אני לא חייבת ללכת (בקיצור) =
הוא לא חייב לעבוד היום (בקיצור) = He doesn't have to work today | He doesn't has to work today | He don't have to work today | He mustn't work today
אני חייב לבוא? (have to) = Do I have to come? | Do I have come? | Am I have to come? | Do I has to come? || אני חייבת לבוא? (have to) =
היא חייבת לשלם? (have to) = Does she have to pay? | Does she has to pay? | Do she have to pay? | Is she have to pay?
// --- should: כדאי, עצה ---
כדאי לך לנוח = You should rest | You should to rest | You should resting | You are should rest
כדאי לו ללכת לרופא = He should see a doctor | He shoulds see a doctor | He should sees a doctor | He should to see a doctor
לא כדאי לך לאכול כל כך הרבה ממתקים (בקיצור) = You shouldn't eat so much candy | You shouldn't to eat so much candy | You don't should eat so much candy | You shouldn't eating so much candy
מה כדאי לי לעשות? = What should I do? | What I should do? | What should I to do? | What do I should do?
כדאי לי לחכות? = Should I wait? | Do I should wait? | Should I to wait? | Should I waiting?
לא כדאי לה לדאוג (בקיצור) = She shouldn't worry | She doesn't should worry | She shouldn't to worry | She shouldn't worries
// --- may: בקשת רשות ---
אפשר להיכנס? (may) = May I come in? | May I to come in? | Do I may come in? | May I coming in?
אפשר ללכת לשירותים? (may) = May I go to the bathroom? | May I to go to the bathroom? | May I going to the bathroom? | Do I may go to the bathroom?
// --- משפטים ---
אני יכול לדבר אנגלית = I can speak English | I can to speak English | I can speaking English | I am can speak English || אני יכולה לדבר אנגלית =
הכלב שלי יכול לקפוץ גבוה = My dog can jump high | My dog cans jump high | My dog can jumps high | My dog can to jump high
ציפורים יכולות לעוף = Birds can fly | Birds can to fly | Birds can flies | Birds cans fly
תינוקות לא יכולים ללכת (בקיצור) = Babies can't walk | Babies don't can walk | Babies can't to walk | Babies can't walking
אתה חייב לחבוש קסדה (must) = You must wear a helmet | You must to wear a helmet | You must wearing a helmet | You are must wear a helmet
אסור להשתמש בטלפון בכיתה (בקיצור) = You mustn't use your phone in class | You don't have to use your phone in class | You mustn't to use your phone in class | You mustn't using your phone in class
אנחנו צריכים ללבוש תלבושת אחידה (have to) = We have to wear a uniform | We has to wear a uniform | We have wear a uniform | We have to wearing a uniform || אנחנו צריכות ללבוש תלבושת אחידה (have to) =
בשבת אנחנו לא חייבים לקום מוקדם (בקיצור) = On Saturday we don't have to get up early | On Saturday we mustn't get up early | On Saturday we not have to get up early | On Saturday we don't have get up early || בשבת אנחנו לא חייבות לקום מוקדם (בקיצור) =
איפה אני יכול לקנות כרטיס? = Where can I buy a ticket? | Where I can buy a ticket? | Where can I to buy a ticket? | Where do I can buy a ticket? || איפה אני יכולה לקנות כרטיס? =
אתה יכול לחזור על זה, בבקשה? = Can you repeat that, please? | Can you to repeat that, please? | Do you can repeat that, please? | Can you repeating that, please?
כדאי לכם לשתות הרבה מים = You should drink a lot of water | You should to drink a lot of water | You should drinking a lot of water | You shoulds drink a lot of water
אני לא יכול לשמוע אותך (בקיצור) = I can't hear you | I don't can hear you | I can't to hear you | I can't hearing you || אני לא יכולה לשמוע אותך (בקיצור) =
מתי אני צריך לבוא? (have to) = When do I have to come? | When I have to come? | When do I has to come? | When am I have to come? || מתי אני צריכה לבוא? (have to) =
--- B
אחי יכול לשחות, אבל אני לא (בקיצור) = My brother can swim, but I can't | My brother cans swim, but I can't | My brother can swim, but I don't | My brother can to swim, but I can't
הילדים חייבים לצחצח שיניים (must) = The children must brush their teeth | The childs must brush their teeth | The children must to brush their teeth | The children must brush their tooths
אתה יכול לראות את הציפורים האלה? = Can you see these birds? | Can you see this birds? | Do you can see these birds? | Can you to see these birds?
היא לא יכולה לבוא, היא עובדת עכשיו (בקיצור) = She can't come, she is working now | She can't come, she works now | She can't to come, she is working now | She doesn't can come, she is working now
אנחנו צריכים לקום בשש בבוקר (have to) = We have to get up at six in the morning | We have to get up in six in the morning | We has to get up at six in the morning | We have get up at six in the morning || אנחנו צריכות לקום בשש בבוקר (have to) =
איפה אנחנו יכולים לשחק כדורגל? = Where can we play soccer? | Where we can play soccer? | Where can we to play soccer? | Where do we can play soccer? || איפה אנחנו יכולות לשחק כדורגל? =
אסור לך לשבת על השולחן (בקיצור) = You mustn't sit on the table | You mustn't sit in the table | You mustn't to sit on the table | You don't must sit on the table
לאחותי יש מבחן והיא צריכה ללמוד (have to) = My sister has a test and she has to study | My sister have a test and she has to study | My sister has a test and she have to study | My sister has test and she has to study
כדאי לך לדבר עם המורה שלך = You should talk to your teacher | You should to talk to your teacher | You should talk to you teacher | You should talking to your teacher
אבא שלה לא חייב לעבוד ביום שישי (בקיצור) = Her dad doesn't have to work on Friday | Her dad doesn't has to work on Friday | Her dad doesn't have to work in Friday | Her dad don't have to work on Friday
כמה שפות היא יכולה לדבר? = How many languages can she speak? | How many languages she can speak? | How much languages can she speak? | How many languages can she speaks?
אני לא יכול למצוא את המפתחות שלי (בקיצור) = I can't find my keys | I can't find mine keys | I can't to find my keys | I don't can find my keys || אני לא יכולה למצוא את המפתחות שלי (בקיצור) =
התינוק ישן, אתם חייבים להיות בשקט (must) = The baby is sleeping, you must be quiet | The baby is sleeping, you must to be quiet | The baby sleeping, you must be quiet | The baby is sleeping, you must quiet
למה הוא צריך ללכת עכשיו? (have to) = Why does he have to go now? | Why he has to go now? | Why does he has to go now? | Why do he have to go now?
לא כדאי לאנשים לזרוק אשפה ברחוב (בקיצור) = People shouldn't throw trash in the street | Peoples shouldn't throw trash in the street | People shouldn't to throw trash in the street | People shouldn't throws trash in the street
הכלב של השכנים יכול לפתוח דלתות = The neighbors' dog can open doors | The neighbors' dog cans open doors | The neighbors' dog can opens doors | The neighbors' dog can to open doors
אתה חייב לסיים את שיעורי הבית שלך (must) = You must finish your homework | You must to finish your homework | You must finish you homework | You must finishing your homework
היא יכולה לבוא ביום ראשון? כן = Yes, she can | Yes, she cans | Yes, she does | Yes, she is
נשים וגברים יכולים לשחק כדורגל = Women and men can play soccer | Womans and mans can play soccer | Women and men cans play soccer | Women and men can to play soccer
אני צריך לעזור לאמא שלי במטבח (have to) = I have to help my mom in the kitchen | I have to help my mom on the kitchen | I has to help my mom in the kitchen | I have help my mom in the kitchen || אני צריכה לעזור לאמא שלי במטבח (have to) =
באיזו שעה אנחנו צריכים להיות שם? (have to) = What time do we have to be there? | What time we have to be there? | What time does we have to be there? | What time do we have be there? || באיזו שעה אנחנו צריכות להיות שם? (have to) =
הוא חולה, כדאי לו להישאר בבית = He is sick, he should stay at home | He is sick, he should to stay at home | He sick, he should stay at home | He is sick, he should stay in home
אי אפשר לשחות כאן, המים קרים (בקיצור) = You can't swim here, the water is cold | You can't to swim here, the water is cold | You can't swim here, the water cold | You don't can swim here, the water is cold
אפשר לשבת ליד החלון? (may) = May I sit next to the window? | May I to sit next to the window? | May I sit next the window? | Do I may sit next to the window?
--- C
// --- can: כל הגופים ---
אתה יכול = you can | you cans | you are can | you can to
היא יכולה = she can | she cans | she is can | she can to
זה יכול = it can | it cans | it is can | it can to
אנחנו יכולים = we can | we cans | we are can | we can to || אנחנו יכולות =
הם יכולים = they can | they cans | they are can | they can to
אתה יכול לרוץ = you can run | you can to run | you can running | you are can run # run
היא יכולה לקרוא = she can read | she cans read | she can reads | she can to read # read
אנחנו יכולים לעזור = we can help | we can to help | we cans help | we can helping # help || אנחנו יכולות לעזור =
הם יכולים לשיר = they can sing | they cans sing | they can to sing | they can singing # sing
הוא (חיה) יכול לעוף = it can fly | it cans fly | it can flies | it can to fly # fly
// --- can't, cannot: כל הגופים ---
הוא לא יכול = he cannot | he doesn't can | he not can | he isn't can
היא לא יכולה (בקיצור) = she can't | she doesn't can | she cann't | she isn't can
אנחנו לא יכולים (בקיצור) = we can't | we don't can | we cann't | we aren't can || אנחנו לא יכולות (בקיצור) =
הם לא יכולים = they cannot | they don't can | they not can | they aren't can
אתה לא יכול לשחק כאן (בקיצור) = you can't play here | you don't can play here | you can't to play here | you can't playing here # play
// --- Can...? ---
אני יכול לעזור? = Can I help? | Do I can help? | Can I to help? | Am I can help? || אני יכולה לעזור? =
הוא יכול לבוא? = Can he come? | Does he can come? | Can he comes? | Can he to come?
אנחנו יכולים להתחיל? = Can we start? | Do we can start? | Can we to start? | Are we can start? || אנחנו יכולות להתחיל? =
הם יכולים לשחות? = Can they swim? | Do they can swim? | Can they to swim? | Are they can swim?
אתם יכולים לשמוע? = Can you hear? | Do you can hear? | Can you to hear? | Can you hearing?
היא יכולה לרקוד? כן = Yes, she can | Yes, she cans | Yes, she does | Yes, she is
אתם יכולים לבוא? לא (בקיצור) = No, we can't | No, we don't | No, we aren't | No, we cann't
הם יכולים לעזור? כן = Yes, they can | Yes, they do | Yes, they are | Yes, they cans
// --- must, mustn't ---
הוא חייב ללכת (must) = he must go | he musts go | he must goes | he must to go # go
אנחנו חייבים לנצח (must) = we must win | we must to win | we musts win | we must winning # win || אנחנו חייבות לנצח (must) =
הם חייבים לחכות (must) = they must wait | they must to wait | they musts wait | they are must wait # wait
אתה חייב לאכול (must) = you must eat | you must to eat | you must eating | you are must eat # eat
אסור לו לגעת (בקיצור) = he mustn't touch | he doesn't must touch | he mustn't to touch | he mustn't touches # touch
אסור להם לצאת = they must not go out | they must not to go out | they do not must go out | they not must go out # go out
אסור לי לאחר (בקיצור) = I mustn't be late | I mustn't to be late | I don't must be late | I mustn't late
// --- have to, has to ---
אתה צריך לחכות (have to) = you have to wait | you has to wait | you have wait | you are have to wait # wait
היא צריכה ללכת (have to) = she has to go | she have to go | she has go | she has to goes # go
הם צריכים ללמוד (have to) = they have to study | they has to study | they have study | they have to studying # study
אבא שלי צריך לעבוד (have to) = my dad has to work | my dad have to work | my dad has work | my dad has to works # work
הילדים צריכים לישון (have to) = the kids have to sleep | the kids has to sleep | the kids have sleep | the kids have to sleeping # sleep
// --- don't have to, doesn't have to ---
אתה לא חייב לאכול את זה (בקיצור) = you don't have to eat it | you mustn't eat it | you don't have eat it | you doesn't have to eat it
היא לא חייבת לבוא (בקיצור) = she doesn't have to come | she doesn't has to come | she don't have to come | she mustn't come
אנחנו לא חייבים לרוץ (בקיצור) = we don't have to run | we mustn't run | we doesn't have to run | we don't have run || אנחנו לא חייבות לרוץ (בקיצור) =
הם לא חייבים לחכות = they do not have to wait | they must not wait | they does not have to wait | they do not have wait
// --- Do I have to...? Does she have to...? ---
אתה צריך ללכת? (have to) = Do you have to go? | Does you have to go? | Are you have to go? | Do you have go?
הוא צריך לעבוד היום? (have to) = Does he have to work today? | Does he has to work today? | Do he have to work today? | Is he have to work today?
אנחנו צריכים לחכות? (have to) = Do we have to wait? | Does we have to wait? | Are we have to wait? | Do we have wait? || אנחנו צריכות לחכות? (have to) =
הם צריכים לשלם? (have to) = Do they have to pay? | Does they have to pay? | Do they have pay? | Are they have to pay?
// --- should, shouldn't ---
כדאי לי ללכת = I should go | I should to go | I shoulds go | I should going # go
כדאי לה לישון = she should sleep | she shoulds sleep | she should sleeps | she should to sleep # sleep
כדאי לנו לחכות = we should wait | we should to wait | we shoulds wait | we are should wait # wait
כדאי להם לבוא = they should come | they should to come | they shoulds come | they should coming # come
לא כדאי לו לנהוג (בקיצור) = he shouldn't drive | he doesn't should drive | he shouldn't to drive | he shouldn't drives # drive
לא כדאי לנו לצעוק = we should not shout | we should not to shout | we do not should shout | we not should shout # shout
כדאי לנו ללכת? = Should we go? | Do we should go? | Should we to go? | Should we going?
כדאי לו לבוא? = Should he come? | Does he should come? | Should he comes? | Should he to come?
מה כדאי לה לעשות? = What should she do? | What she should do? | What does she should do? | What should she does?

=== en-object-pronouns | אותי, אותו, לנו: me, him, her, us, them | Object pronouns: me, him, her, us, them
--- A
// --- כינויי מושא: me, you, him, her, it, us, them ---
אותי = me | I | my | mine
אותך = you | your | yours | you're
אותו = him | he | his | her
אותה = her | she | hers | him
אותו (חפץ) = it | him | its | he
אותנו = us | we | our | ours
אותם = them | they | their | theirs
// --- אחרי מילת יחס ---
איתי = with me | with I | with my | with mine
איתו = with him | with he | with his | with her
איתה = with her | with she | with hers | with him
איתנו = with us | with we | with our | with ours
איתם = with them | with they | with their | with theirs
בשבילי = for me | for I | for my | for mine
בשבילך = for you | for your | for yours | for you're
בשבילו = for him | for he | for his | for her
בשבילנו = for us | for we | for our | for ours
בשבילם = for them | for they | for their | for theirs
ממני = from me | from I | from my | from mine
עליו (על הילד) = about him | about he | about his | about her
// --- I או me? he או him? ---
אני / אותי = I / me | me / I | I / my | my / me
הוא / אותו = he / him | him / he | he / his | his / him
היא / אותה = she / her | her / she | she / hers | he / him
אנחנו / אותנו = we / us | us / we | we / our | our / us
הם / אותם = they / them | them / they | they / their | their / them
// --- אחרי פועל ---
הוא רואה אותי = He sees me | He sees I | He sees my | He see me
היא מכירה אותו = She knows him | She knows he | She knows his | She know him
אנחנו מכירים אותה = We know her | We know she | We know hers | We knows her || אנחנו מכירות אותה =
אני אוהב אותם = I love them | I love they | I love their | I loves them || אני אוהבת אותם =
הם אוהבים אותנו = They love us | They love we | They love our | They loves us
אמא אוהבת אותך = Mom loves you | Mom loves your | Mom love you | Mom loves yours
המורה שואל אותו = The teacher asks him | The teacher asks he | The teacher asks his | The teacher ask him
אני לא מבין אותה = I don't understand her | I don't understand she | I not understand her | I don't understand hers || אני לא מבינה אותה =
אתה שומע אותי? = Do you hear me? | Do you hear I? | Do you hear my? | Does you hear me?
הכלב שלי אוהב אותי = My dog loves me | My dog loves I | My dog love me | My dog loves my
אני קורא אותו (את הספר) עכשיו = I'm reading it now | I'm reading him now | I'm reading its now | I'm reading he now || אני קוראת אותו (את הספר) עכשיו =
המפתחות? אני לא רואה אותם = The keys? I don't see them | The keys? I don't see they | The keys? I don't see it | The keys? I don't see their
// --- משפטים עם מילת יחס ---
היא משחקת איתי = She plays with me | She plays with I | She plays with my | She play with me
אני גר איתם = I live with them | I live with they | I live with their | I lives with them || אני גרה איתם =
המתנה הזאת בשבילך = This present is for you | This present is for your | This present for you | This present is for yours
הוא מדבר איתה = He talks to her | He talks to she | He talks to hers | He talk to her
הם מסתכלים עלינו = They are looking at us | They are looking at we | They are looking at our | They are looking on us
היא יושבת לידו = She sits next to him | She sits next to he | She sits next to his | She sit next to him
אני חושב עליה = I think about her | I think about she | I think about hers | I thinks about her || אני חושבת עליה =
המכתב הזה ממנו = This letter is from him | This letter is from he | This letter is from his | This letter is of him
סבתא מבשלת בשבילנו = Grandma cooks for us | Grandma cooks for we | Grandma cooks for our | Grandma cook for us
// --- לי, לו, לנו: בלי to ---
אתה יכול לעזור לי? = Can you help me? | Can you help I? | Can you help my? | Can you help to me?
אני רוצה לספר לך משהו = I want to tell you something | I want to tell to you something | I want to tell your something | I want tell you something
הוא נותן לי ספר = He gives me a book | He gives I a book | He gives my a book | He give me a book
היא מראה לנו תמונות = She shows us pictures | She shows we pictures | She shows to us pictures | She show us pictures
אנחנו מחכים לו = We are waiting for him | We are waiting him | We are waiting for he | We are waiting for his || אנחנו מחכות לו =
הם מקשיבים לה = They listen to her | They listen her | They listen to she | They listen to hers
אתה צריך להתקשר אליהם = You should call them | You should call to them | You should call they | You should call their
אני יכול לבוא איתכם? = Can I come with you? | Can I come with your? | Can I come with yours? | Can I to come with you? || אני יכולה לבוא איתכם? =
// --- נושא ומושא באותו משפט ---
הוא אוהב אותה והיא אוהבת אותו = He loves her and she loves him | He loves she and her loves him | Him loves her and she loves he | He loves her and she loves he
אני מכיר אותם והם מכירים אותי = I know them and they know me | I know they and them know me | I know them and they know I | Me know them and they know me || אני מכירה אותם והם מכירים אותי =
אנחנו עוזרים להם = We help them | Us help them | We help they | We help to them || אנחנו עוזרות להם =
היא לא רואה אותנו = She doesn't see us | She doesn't see we | Her doesn't see us | She don't see us
הם מזמינים אותי למסיבה = They invite me to the party | They invite I to the party | They invite my to the party | Them invite me to the party
--- B
זה אח שלי, אתה מכיר אותו? = This is my brother, do you know him? | This is my brother, do you know he? | This is my brother, do you know his? | This is my brother, does you know him?
יש לי שתי אחיות ואני אוהב אותן = I have two sisters and I love them | I have two sisters and I love they | I have two sister and I love them | I has two sisters and I love them || יש לי שתי אחיות ואני אוהבת אותן =
איפה הנעליים שלי? אני לא רואה אותן = Where are my shoes? I don't see them | Where are my shoes? I don't see it | Where is my shoes? I don't see them | Where are my shoes? I don't see they
הספר הזה מעניין, היא אוהבת אותו = This book is interesting, she likes it | This book is interesting, she likes him | This book is interesting, she like it | This book is interesting, she likes its
הילדים בחוץ, אתה רואה אותם? = The children are outside, do you see them? | The childs are outside, do you see them? | The children are outside, do you see they? | The children is outside, do you see them?
מי המורה שלכם? אנחנו אוהבים אותה = Who is your teacher? We like her | Who is your teacher? We like she | Who your teacher? We like her | Who is your teacher? We like him || מי המורה שלכן? אנחנו אוהבות אותה =
אתה יכול לתת לי עיפרון? = Can you give me a pencil? | Can you give I a pencil? | Can you give me pencil? | Can you to give me a pencil?
היא גרה לידנו = She lives next to us | She lives next to we | She live next to us | She lives next us
אני הולך איתו לבית הספר כל יום = I go to school with him every day | I go to school with he every day | I am going to school with him every day | I goes to school with him every day || אני הולכת איתו לבית הספר כל יום =
הוא מדבר איתה עכשיו בטלפון = He is talking to her on the phone now | He talks to her on the phone now | He is talking to she on the phone now | He is talking to her in the phone now
אתה חייב לעזור להם = You must help them | You must help they | You must to help them | You must help their
הכלב שלנו רץ אחרינו = Our dog runs after us | Our dog runs after we | Our dog run after us | We dog runs after us
יש מתנה בשבילך על השולחן = There is a present for you on the table | There is a present for your on the table | There are a present for you on the table | There is a present for you in the table
למה אתה לא עונה לי? = Why don't you answer me? | Why you don't answer me? | Why don't you answer to me? | Why don't you answer I?
סבתא אופה עוגיות בשבילנו = Grandma bakes cookies for us | Grandma bakes cookies for we | Grandma bake cookies for us | Grandma bakes cookie for us
הטלפון שלי מתחת למיטה, אני שומע אותו = My phone is under the bed, I hear it | My phone is under the bed, I hear him | My phone under the bed, I hear it | My phone is under the bed, I hear its || הטלפון שלי מתחת למיטה, אני שומעת אותו =
מה אתה רוצה ממני? = What do you want from me? | What do you want from I? | What you want from me? | What do you want from my?
היא לא יכולה לבוא איתנו היום = She can't come with us today | She can't come with we today | She can't to come with us today | She can't comes with us today
אנחנו צריכים לחכות להם כאן = We have to wait for them here | We have to wait them here | We have to wait for they here | We has to wait for them here || אנחנו צריכות לחכות להם כאן =
הוא שולח לי הודעות כל יום = He sends me messages every day | He sends I messages every day | He send me messages every day | He is sending me messages every day
של מי הכדור הזה? אני רוצה אותו = Whose ball is this? I want it | Whose ball is this? I want him | Who's ball is this? I want it | Whose ball is this? I want its
אתה מלמד אותה אנגלית? = Do you teach her English? | Do you teach she English? | Does you teach her English? | Do you teach hers English?
המורה מסבירה לנו את השיעור = The teacher explains the lesson to us | The teacher explains us the lesson | The teacher explains the lesson to we | The teacher explain the lesson to us
ההורים שלי גאים בי = My parents are proud of me | My parents are proud of I | My parents proud of me | My parents are proud in me
את צריכה לספר לו את האמת = You should tell him the truth | You should tell he the truth | You should say him the truth | You should to tell him the truth
אני לא מכיר אותם, מי הם? = I don't know them, who are they? | I don't know they, who are them? | I don't know them, who is they? | I not know them, who are they? || אני לא מכירה אותם, מי הם? =
--- C
// --- כל הכינויים אחרי sees ---
היא רואה אותי = She sees me | She sees I | She sees my | She sees mine
היא רואה אותך = She sees you | She sees your | She sees yours | She see you
היא רואה אותו = She sees him | She sees he | She sees his | She sees her
היא רואה אותה = She sees her | She sees she | She sees hers | She sees him
היא רואה אותו (חפץ) = She sees it | She sees its | She sees him | She see it
היא רואה אותנו = She sees us | She sees we | She sees our | She sees ours
היא רואה אותם = She sees them | She sees they | She sees their | She sees theirs
// --- בשאלה ---
אתה מכיר אותי? = Do you know me? | Do you know I? | Do you know my? | Do you know mine?
אתה מכיר אותו? = Do you know him? | Do you know he? | Do you know his? | Do you know her?
אתה מכיר אותה? = Do you know her? | Do you know she? | Do you know hers? | Do you know him?
אתה מכיר אותנו? = Do you know us? | Do you know we? | Do you know our? | Do you know ours?
אתה מכיר אותם? = Do you know them? | Do you know they? | Do you know their? | Do you know theirs?
// --- אחרי מילות יחס ---
הוא מדבר עליי = He talks about me | He talks about I | He talks about my | He talks about mine
הוא מדבר עליך = He talks about you | He talks about your | He talks about yours | He talk about you
הוא מדבר עליה = He talks about her | He talks about she | He talks about hers | He talks about him
הוא מדבר עלינו = He talks about us | He talks about we | He talks about our | He talks about ours
הוא מדבר עליהם = He talks about them | He talks about they | He talks about their | He talks about theirs
היא יושבת לידי = She sits next to me | She sits next to I | She sits next to my | She sits next me
היא יושבת מאחוריו = She sits behind him | She sits behind he | She sits behind his | She sits behind her
היא יושבת בינינו = She sits between us | She sits between we | She sits between our | She sits between ours
היא יושבת לפניהם = She sits in front of them | She sits in front of they | She sits in front of their | She sits in front them
המכתב הזה בשבילה = This letter is for her | This letter is for she | This letter is for hers | This letter is for him
המכתב הזה בשבילם = This letter is for them | This letter is for they | This letter is for their | This letter is for theirs
הוא גר רחוק ממני = He lives far from me | He lives far from I | He lives far from my | He lives far of me
זה בשבילי? = Is this for me? | Is this for I? | Is this for my? | Is this for mine?
הסיפור הזה עליו (על הילד) = This story is about him | This story is about he | This story is about his | This story is about her
// --- לתת, להגיד, להראות, לשאול ---
היא נותנת לו מתנה = She gives him a present | She gives he a present | She gives his a present | She gives to him a present
היא נותנת לה מתנה = She gives her a present | She gives she a present | She gives hers a present | She gives to her a present
היא נותנת לנו מתנות = She gives us presents | She gives we presents | She gives to us presents | She give us presents
היא נותנת להם מתנות = She gives them presents | She gives they presents | She gives to them presents | She gives theirs presents
הוא נותן אותו לי (את הספר) = He gives it to me | He gives it to I | He gives him to me | He gives it to my
הוא נותן אותם לנו (את הספרים) = He gives them to us | He gives they to us | He gives them to we | He gives it to us
אתה יכול להגיד לה? = Can you tell her? | Can you tell she? | Can you say her? | Can you tell to her?
אתה יכול להגיד להם? = Can you tell them? | Can you tell they? | Can you say them? | Can you tell to them?
אתה יכול להראות לי? = Can you show me? | Can you show I? | Can you show my? | Can you show to me?
אתה יכול לשאול אותו? = Can you ask him? | Can you ask he? | Can you ask his? | Can you ask to him?
// --- בשלילה ---
אני לא אוהב אותו (את המרק) = I don't like it | I don't like him | I don't like its | I not like it || אני לא אוהבת אותו (את המרק) =
הוא לא שומע אותנו = He doesn't hear us | He doesn't hear we | He don't hear us | He doesn't hears us
הם לא מכירים אותי = They don't know me | They don't know I | They doesn't know me | They don't know my
היא לא עוזרת לו = She doesn't help him | She doesn't help he | She doesn't help to him | She don't help him
אנחנו לא מבינים אותם = We don't understand them | We don't understand they | We doesn't understand them | We don't understand their || אנחנו לא מבינות אותם =
// --- עם can, have to ועכשיו ---
אני צריך לפגוש אותה = I have to meet her | I have to meet she | I have to meet hers | I have meet her || אני צריכה לפגוש אותה =
אתה לא יכול לראות אותם = You can't see them | You can't see they | You can't to see them | You can't see their
היא מחכה לי עכשיו = She is waiting for me now | She is waiting me now | She is waiting for I now | She waiting for me now
הם מחפשים אותנו = They are looking for us | They are looking for we | They are looking us | They are looking for our
אני מתקשר אליו עכשיו = I am calling him now | I am calling to him now | I am calling he now | I calling him now || אני מתקשרת אליו עכשיו =
// --- נושא ומושא ---
הוא אוהב אותי ואני אוהב אותו = He loves me and I love him | He loves I and me love him | Him loves me and I love he | He loves me and I love he || הוא אוהב אותי ואני אוהבת אותו =
הם רואים אותנו ואנחנו רואים אותם = They see us and we see them | They see we and us see them | Them see us and we see they | They see us and we see they || הם רואים אותנו ואנחנו רואות אותם =
היא מכירה אותו והוא מכיר אותה = She knows him and he knows her | She knows he and him knows her | Her knows him and he knows she | She knows him and he knows she
אתם עוזרים לנו ואנחנו עוזרים לכם = You help us and we help you | You help we and us help you | You help us and we helps you | You help our and we help you || אתם עוזרים לנו ואנחנו עוזרות לכם =
=== en-quantity | כמה? much, many, some, any, a lot of | How much? much, many, some, any, a lot of
--- A
// --- how much או how many? ---
כמה ספרים? = how many books? | how much books? | how many book? | how books?
כמה מים? = how much water? | how many water? | how much waters? | how water?
כמה כסף? = how much money? | how many money? | how much moneys? | how many moneys?
כמה חברים? = how many friends? | how much friends? | how many friend? | how much friend?
כמה זמן? = how much time? | how many time? | how much times? | how long time?
כמה תפוחים? = how many apples? | how much apples? | how many apple? | how much apple?
כמה חלב? = how much milk? | how many milk? | how many milks? | how much milks?
כמה ילדים? = how many children? | how much children? | how many childs? | how many child?
כמה לחם? = how much bread? | how many bread? | how many breads? | how much breads?
כמה אנשים? = how many people? | how much people? | how many peoples? | how many person?
כמה זה עולה? = How much is it? | How many is it? | How much it is? | How much it costs?
// --- הרבה: a lot of, many, much ---
הרבה חברים = a lot of friends | a lot friends | much friends | a lot of friend
הרבה מים = a lot of water | a lot water | many water | a lots of water
הרבה כסף = a lot of money | many money | a lot money | a lot of moneys
הרבה ספרים (בלי a lot of) = many books | much books | many book | a many books
הרבה שיעורי בית = a lot of homework | many homework | a lot of homeworks | many homeworks
לא הרבה זמן = not much time | not many time | not much times | not a lot time
לא הרבה אנשים = not many people | not much people | not many peoples | not many person
// --- some / any ---
יש לי כמה ספרים = I have some books | I have any books | I have a books | I have much books
יש לנו קצת חלב = We have some milk | We have any milk | We have a milk | We have many milk
אין לי כסף = I don't have any money | I don't have some money | I don't have many money | I don't have a money
אין לנו לחם = We don't have any bread | We don't have some bread | We don't have a bread | We doesn't have any bread
יש לך אחים? = Do you have any brothers? | Do you have any brother? | Do you have a brothers? | Do you have much brothers?
יש חלב במקרר? = Is there any milk in the fridge? | Are there any milk in the fridge? | Is there many milk in the fridge? | Is there a milk in the fridge?
יש כמה תפוחים על השולחן = There are some apples on the table | There is some apples on the table | There are any apples on the table | There are some apple on the table
אין ילדים בפארק = There aren't any children in the park | There isn't any children in the park | There aren't some children in the park | There aren't any childs in the park
אין מים בבקבוק = There isn't any water in the bottle | There aren't any water in the bottle | There isn't some water in the bottle | There isn't a water in the bottle
אתה רוצה קצת מיץ? = Do you want some juice? | Do you want a few juice? | Do you want many juice? | Do you wants some juice?
אני צריך כמה עפרונות = I need some pencils | I need any pencils | I need some pencil | I need a pencils || אני צריכה כמה עפרונות =
// --- a few / a little ---
קצת מים = a little water | a few water | a little waters | little of water
כמה חברים טובים = a few good friends | a little good friends | a few good friend | a few goods friends
קצת סוכר = a little sugar | a few sugar | a little sugars | a few sugars
כמה דקות = a few minutes | a little minutes | a few minute | a little minute
קצת זמן = a little time | a few time | a few times | a little times
כמה שאלות = a few questions | a little questions | a few question | much questions
יש לי קצת כסף = I have a little money | I have a few money | I have a little moneys | I have little of money
יש לה כמה רעיונות = She has a few ideas | She has a little ideas | She have a few ideas | She has a few idea
אני מדבר קצת אנגלית = I speak a little English | I speak a few English | I speak little of English | I speaks a little English || אני מדברת קצת אנגלית =
// --- משפטים ---
יש לו הרבה צעצועים = He has a lot of toys | He has a lot toys | He has much toys | He have a lot of toys
אין לה הרבה חברים = She doesn't have many friends | She doesn't have much friends | She doesn't has many friends | She don't have many friends
אין לנו הרבה זמן = We don't have much time | We don't have many time | We doesn't have much time | We don't have much times
אני שותה הרבה מים = I drink a lot of water | I drink many water | I drink a lot water | I drinks a lot of water
הם אוכלים הרבה ירקות = They eat a lot of vegetables | They eat a lot vegetables | They eat much vegetables | They eats a lot of vegetables
כמה אחים יש לך? = How many brothers do you have? | How much brothers do you have? | How many brothers you have? | How many brother do you have?
כמה כסף יש לך? = How much money do you have? | How many money do you have? | How much money you have? | How much money does you have?
כמה תלמידים יש בכיתה? = How many students are there in the class? | How much students are there in the class? | How many students is there in the class? | How many student are there in the class?
כמה סוכר אתה רוצה? = How much sugar do you want? | How many sugar do you want? | How much sugar you want? | How much sugars do you want?
יש הרבה אנשים ברחוב = There are a lot of people on the street | There is a lot of people on the street | There are much people on the street | There are a lot people on the street
אין הרבה חלב = There isn't much milk | There isn't many milk | There aren't much milk | There isn't much milks
אין הרבה כיסאות = There aren't many chairs | There aren't much chairs | There isn't many chairs | There aren't many chair
--- B
אני לא יכול לקנות את זה, אין לי כסף = I can't buy it, I don't have any money | I can't buy it, I don't have some money | I can't to buy it, I don't have any money | I can't buy it, I don't have many money || אני לא יכולה לקנות את זה, אין לי כסף =
כמה ילדים משחקים בחצר? = How many children are playing in the yard? | How much children are playing in the yard? | How many childs are playing in the yard? | How many children is playing in the yard?
אתה חייב לשתות הרבה מים = You must drink a lot of water | You must drink many water | You must to drink a lot of water | You must drink a lot water
יש לה הרבה חברות והיא אוהבת אותן = She has a lot of friends and she loves them | She has a lot of friends and she loves they | She has much friends and she loves them | She have a lot of friends and she loves them
אנחנו צריכים קצת עזרה = We need a little help | We need a few help | We needs a little help | We need a little helps || אנחנו צריכות קצת עזרה =
הוא קורא הרבה ספרים כל שנה = He reads a lot of books every year | He reads much books every year | He read a lot of books every year | He is reading a lot of books every year
אין תלמידים בכיתה ביום שישי = There aren't any students in class on Friday | There aren't any students in class in Friday | There isn't any students in class on Friday | There aren't some students in class on Friday
כמה זה עולה? אין לי הרבה כסף = How much is it? I don't have much money | How many is it? I don't have much money | How much is it? I don't have many money | How much it is? I don't have much money
אתה יכול לתת לי קצת מים? = Can you give me some water? | Can you give me a few water? | Can you give I some water? | Can you give me many water?
יש כמה ספרים מתחת למיטה שלי = There are a few books under my bed | There is a few books under my bed | There are a little books under my bed | There are a few book under my bed
היא לא אוכלת הרבה בשר = She doesn't eat much meat | She doesn't eat many meat | She doesn't eats much meat | She don't eat much meat
לסבא שלי יש הרבה סיפורים = My grandpa has a lot of stories | My grandpa has a lot of storys | My grandpa have a lot of stories | My grandpa has much stories
יש לך שאלות? = Do you have any questions? | Do you have any question? | Does you have any questions? | Do you have much questions?
אנחנו לומדים הרבה מילים חדשות = We are learning a lot of new words | We are learning a lot of news words | We are learning much new words | We are learning a lot new words || אנחנו לומדות הרבה מילים חדשות =
כמה אנשים גרים בבית הזה? = How many people live in this house? | How much people live in this house? | How many people lives in this house? | How many peoples live in this house?
אין לי אחים אבל יש לי אחות = I don't have any brothers but I have a sister | I don't have some brothers but I have a sister | I don't have any brother but I have a sister | I don't have any brothers but I have sister
את צריכה לאכול קצת מרק = You should eat a little soup | You should eat a few soup | You should to eat a little soup | You should eats a little soup
בעיר שלנו אין הרבה פארקים = There aren't many parks in our city | There aren't much parks in our city | There isn't many parks in our city | There aren't many parks in us city
הם לא שואלים הרבה שאלות = They don't ask many questions | They don't ask much questions | They doesn't ask many questions | They don't ask many question
כמה שעות אתה ישן בלילה? = How many hours do you sleep at night? | How much hours do you sleep at night? | How many hours you sleep at night? | How many hours do you sleep in night?
יש לנו רק כמה דקות = We only have a few minutes | We only have a little minutes | We only has a few minutes | We only have a few minute
הוא שם הרבה סוכר בתה שלו = He puts a lot of sugar in his tea | He puts many sugar in his tea | He put a lot of sugar in his tea | He puts a lot of sugar in her tea
האם יש ביצים במקרר? = Are there any eggs in the fridge? | Is there any eggs in the fridge? | Are there any egg in the fridge? | Are there much eggs in the fridge?
אני מכיר הרבה אנשים פה = I know a lot of people here | I know a lot of peoples here | I know much people here | I knows a lot of people here || אני מכירה הרבה אנשים פה =
אין הרבה מקום בשבילנו = There isn't much room for us | There isn't many room for us | There isn't much room for we | There aren't much room for us
--- C
// --- לא הרבה: much או many? ---
לא הרבה מים = not much water | not many water | not much waters | not a lot water
לא הרבה חברים = not many friends | not much friends | not many friend | not a lot friends
לא הרבה כסף = not much money | not many money | not much moneys | not many moneys
לא הרבה ספרים = not many books | not much books | not many book | not a lot books
לא הרבה חלב = not much milk | not many milk | not much milks | not a lot milk
לא הרבה תפוחים = not many apples | not much apples | not many apple | not a lot apples
לא הרבה לחם = not much bread | not many bread | not many breads | not much breads
לא הרבה שיעורי בית = not much homework | not many homework | not many homeworks | not much homeworks
// --- a lot of ---
הרבה תפוחים = a lot of apples | a lot apples | much apples | a lot of apple
הרבה חלב = a lot of milk | many milk | a lot milk | a lot of milks
הרבה זמן = a lot of time | many time | a lot time | a lots of time
הרבה לחם = a lot of bread | many bread | a lot of breads | a lot bread
הרבה אנשים = a lot of people | much people | a lot of peoples | a lot people
// --- how much / how many ---
כמה שיעורי בית? = how much homework? | how many homework? | how many homeworks? | how much homeworks?
כמה בננות? = how many bananas? | how much bananas? | how many banana? | how much banana?
כמה סוכר? = how much sugar? | how many sugar? | how many sugars? | how much sugars?
כמה ימים? = how many days? | how much days? | how many day? | how much day?
כמה מיץ? = how much juice? | how many juice? | how many juices? | how much juices?
כמה שעות? = how many hours? | how much hours? | how many hour? | how much hour?
כמה גבינה? = how much cheese? | how many cheese? | how many cheeses? | how much cheeses?
כמה ביצים? = how many eggs? | how much eggs? | how many egg? | how much egg?
// --- a few / a little ---
קצת חלב = a little milk | a few milk | a little milks | a few milks
כמה תפוחים (לא הרבה) = a few apples | a little apples | a few apple | a little apple
קצת לחם = a little bread | a few bread | a few breads | a little breads
כמה ימים (לא הרבה) = a few days | a little days | a few day | a little day
קצת מלח = a little salt | a few salt | a few salts | a little salts
כמה ספרים (לא הרבה) = a few books | a little books | a few book | a little book
קצת מיץ = a little juice | a few juice | a few juices | a little juices
כמה ביצים (לא הרבה) = a few eggs | a little eggs | a few egg | a little egg
// --- some / any: חיוב, שלילה, שאלה ---
יש לי קצת מים = I have some water | I have any water | I have a water | I have many water
אין לי מים = I don't have any water | I don't have some water | I don't have a water | I doesn't have any water
יש לך מים? = Do you have any water? | Do you have a water? | Does you have any water? | Do you have many water?
יש לו כמה חברים = He has some friends | He has any friends | He have some friends | He has some friend
אין לו חברים = He doesn't have any friends | He doesn't have some friends | He don't have any friends | He doesn't has any friends
יש לו חברים? = Does he have any friends? | Do he have any friends? | Does he has any friends? | Does he have any friend?
יש קצת לחם = There is some bread | There are some bread | There is any bread | There is a bread
אין לחם = There isn't any bread | There aren't any bread | There isn't some bread | There isn't a bread
יש לחם? = Is there any bread? | Are there any bread? | Is there a bread? | Is there many bread?
יש כמה ביצים = There are some eggs | There is some eggs | There are any eggs | There are some egg
אין ביצים = There aren't any eggs | There isn't any eggs | There aren't some eggs | There aren't any egg
יש ביצים? = Are there any eggs? | Is there any eggs? | Are there any egg? | Are there much eggs?
// --- משפטים ---
היא קונה הרבה בגדים = She buys a lot of clothes | She buys a lot clothes | She buys much clothes | She buy a lot of clothes
אנחנו לא אוכלים הרבה סוכר = We don't eat much sugar | We don't eat many sugar | We doesn't eat much sugar | We don't eat much sugars || אנחנו לא אוכלות הרבה סוכר =
הוא לא קורא הרבה ספרים = He doesn't read many books | He doesn't read much books | He don't read many books | He doesn't reads many books
כמה חלב אתה שותה? = How much milk do you drink? | How many milk do you drink? | How much milk you drink? | How much milk does you drink?
כמה שפות היא מדברת? = How many languages does she speak? | How much languages does she speak? | How many languages do she speak? | How many languages she speaks?
כמה זמן יש לנו? = How much time do we have? | How many time do we have? | How much time we have? | How much time does we have?
כמה ספרים יש לו? = How many books does he have? | How much books does he have? | How many books does he has? | How many books do he have?
יש לי רק קצת זמן = I only have a little time | I only have a few time | I only have a little times | I only has a little time
יש להם כמה כלבים = They have a few dogs | They have a little dogs | They has a few dogs | They have a few dog
=== en-imperative | ציווי: Come! Don't go! Let's play | Commands: Come! Don't go! Let's play
--- A
// --- ציווי: הפועל לבד ---
בוא! = Come! | Comes! | Coming! | To come!
שב! = Sit down! | Sits down! | Sitting down! | To sit down!
קום! = Stand up! | Stands up! | Standing up! | To stand up!
תקשיב! = Listen! | Listens! | Listening! | To listen!
תסתכל! = Look! | Looks! | Looking! | To look!
רוץ! = Run! | Runs! | Running! | To run!
חכה! = Wait! | Waits! | Waiting! | To wait!
עצור! = Stop! | Stops! | Stopping! | To stop!
תפתח את הדלת! = Open the door! | Opens the door! | To open the door! | Opening the door!
תסגור את החלון! = Close the window! | Closes the window! | Closing the window! | To close the window!
תהיה בשקט! = Be quiet! | Are quiet! | Is quiet! | Being quiet!
בוא הנה! = Come here! | Comes here! | Coming here! | Come to here!
// --- אל...: Don't ---
אל תלך! = Don't go! | Not go! | Doesn't go! | No go!
אל תרוץ! = Don't run! | Not run! | Don't running! | Doesn't run!
אל תדבר! = Don't talk! | Not talk! | Don't talks! | No talk!
אל תיגע! = Don't touch! | Not touch! | Doesn't touch! | Don't touching!
אל תשכח! = Don't forget! | Not forget! | Don't forgets! | Doesn't forget!
אל תדאג! = Don't worry! | Not worry! | Don't worries! | No worry!
אל תבכה! = Don't cry! | Not cry! | Don't cries! | Don't crying!
אל תאחר! = Don't be late! | Don't late! | Not be late! | Don't are late!
אל תפחד! = Don't be afraid! | Don't afraid! | Not be afraid! | Don't are afraid!
אל תפתח את הדלת! = Don't open the door! | Not open the door! | Don't opens the door! | Doesn't open the door!
אל תאכל את זה! = Don't eat it! | Not eat it! | Don't eats it! | Don't eating it!
// --- בואו...: Let's ---
בואו נשחק! = Let's play! | Let's playing! | Let's to play! | Lets we play!
בואו נלך! = Let's go! | Let's going! | Let's to go! | Let's goes!
בואו נאכל! = Let's eat! | Let's eating! | Let's to eat! | Let's eats!
בואו נתחיל! = Let's start! | Let's to start! | Let's starting! | Let's starts!
בואו נלך הביתה = Let's go home | Let's go to home | Let's going home | Let's to go home
בואו נראה סרט = Let's watch a movie | Let's watching a movie | Let's to watch a movie | Let's watch movie
בואו לא נריב = Let's not fight | Not let's fight | Let's not to fight | Let's not fighting
בואו לא נדבר על זה = Let's not talk about it | Let's not to talk about it | Let's not talking about it | Let's no talk about it
בואו לא נאחר = Let's not be late | Let's not late | Let's not to be late | Let's not are late
// --- בבקשה ---
שב בבקשה = Please sit down | Please sits down | Please to sit down | Please sitting down
תעזור לי בבקשה = Please help me | Please help I | Please helps me | Please to help me
בבקשה אל תצעק = Please don't shout | Please not shout | Please doesn't shout | Please don't shouting
תסגור את הדלת בבקשה = Please close the door | Please closes the door | Please close door | Please to close the door
// --- עם me, him, her, us, them ---
תן לי את הספר = Give me the book | Give I the book | Gives me the book | Give my the book
תגיד לו = Tell him | Tell he | Say him | Tell to him
תראה לה את התמונה = Show her the picture | Show she the picture | Show to her the picture | Shows her the picture
אל תגיד להם = Don't tell them | Don't tell they | Don't say them | Not tell them
תחכה לנו! = Wait for us! | Wait us! | Wait for we! | Waits for us!
תקשיב לי! = Listen to me! | Listen me! | Listen to I! | Listens to me!
תתקשר אליי = Call me | Call to me | Call I | Calls me
אל תסתכל עליי = Don't look at me | Don't look on me | Don't look at I | Not look at me
// --- משפטים ---
תעשה את שיעורי הבית שלך = Do your homework | Does your homework | Make your homework | Do your homeworks
תשטוף את הידיים = Wash your hands | Wash you hands | Washes your hands | To wash your hands
לך למיטה! = Go to bed! | Goes to bed! | Go in bed! | Going to bed!
אל תשחק בכדור בבית = Don't play ball in the house | Not play ball in the house | Don't plays ball in the house | Doesn't play ball in the house
תהיה נחמד לאחותך = Be nice to your sister | Is nice to your sister | Are nice to your sister | Be nice to you sister
פנה ימינה = Turn right | Turns right | Turn to right | Turning right
אל תשכח את המפתחות = Don't forget the keys | Don't forgets the keys | Not forget the keys | Don't forget the keies
--- B
בוא איתי לחנות = Come with me to the store | Come with I to the store | Comes with me to the store | Come with me to store
אל תאכל הרבה סוכר = Don't eat a lot of sugar | Don't eat many sugar | Not eat a lot of sugar | Don't eats a lot of sugar
בואו נקנה כמה תפוחים = Let's buy some apples | Let's buy any apples | Let's buying some apples | Let's buy some apple
תסתכל על הציפורים האלה! = Look at those birds! | Look at that birds! | Look on those birds! | Looks at those birds!
שים את הספרים על השולחן = Put the books on the table | Put the books in the table | Puts the books on the table | Put the book on the table
אל תדבר איתה עכשיו, היא ישנה = Don't talk to her now, she is sleeping | Don't talk to her now, she sleeping | Don't talk to she now, she is sleeping | Not talk to her now, she is sleeping
בואו נשאל את המורה שלנו = Let's ask our teacher | Let's ask us teacher | Let's asking our teacher | Let's to ask our teacher
תן לי קצת מים בבקשה = Please give me some water | Please give I some water | Please give me a few water | Please gives me some water
אל תיגע בתנור, הוא חם = Don't touch the oven, it is hot | Don't touch the oven, he is hot | Don't touch the oven, it hot | Not touch the oven, it is hot
קום! אתה צריך ללכת לבית הספר = Get up! You have to go to school | Get up! You have go to school | Gets up! You have to go to school | Get up! You has to go to school
בואו ניפגש ביום ראשון בחמש = Let's meet on Sunday at five | Let's meet in Sunday at five | Let's meet on Sunday in five | Let's meeting on Sunday at five
תכתבו את השמות שלכם כאן = Write your names here | Write you names here | Writes your names here | Write yours names here
אל תדאגי, אני יכול לעזור לך = Don't worry, I can help you | Don't worry, I can to help you | Not worry, I can help you | Don't worry, I can helping you || אל תדאגי, אני יכולה לעזור לך =
תקשיבו לי, ילדים! = Listen to me, children! | Listen me, children! | Listen to me, childs! | Listens to me, children!
אל תשים את הרגליים על הכיסא = Don't put your feet on the chair | Don't put your foots on the chair | Don't put your feet in the chair | Not put your feet on the chair
יש אוטובוס בשמונה, בואו לא נאחר = There is a bus at eight, let's not be late | There is a bus in eight, let's not be late | There is a bus at eight, let's not late | There are a bus at eight, let's not be late
תגיד לי, איפה אתה גר? = Tell me, where do you live? | Tell me, where you live? | Say me, where do you live? | Tell me, where does you live?
בואו נשב מאחורי הבנים האלה = Let's sit behind those boys | Let's sit behind that boys | Let's sitting behind those boys | Let's sit behind of those boys
קח מטרייה, יורד גשם = Take an umbrella, it is raining | Take a umbrella, it is raining | Take an umbrella, it raining | Takes an umbrella, it is raining
אל תפתחו את הספרים שלכם = Don't open your books | Don't open yours books | Doesn't open your books | Don't opening your books
תהיו בשקט, התינוק ישן = Be quiet, the baby is sleeping | Are quiet, the baby is sleeping | Be quiet, the baby sleeping | Being quiet, the baby is sleeping
חכה לי ליד בית הספר = Wait for me next to the school | Wait me next to the school | Wait for me next the school | Wait for I next to the school
בואו נעשה עוגה בשביל אמא = Let's make a cake for Mom | Let's do a cake for Mom | Let's making a cake for Mom | Let's makes a cake for Mom
אל תהיה עצוב, יש לך הרבה חברים = Don't be sad, you have a lot of friends | Don't sad, you have a lot of friends | Don't be sad, you have much friends | Don't be sad, you has a lot of friends
תביא את הכדור שלך ובוא נשחק = Bring your ball and let's play | Bring you ball and let's play | Brings your ball and let's play | Bring your ball and let's playing
--- C
// --- עוד פעלים בציווי ---
לך! = Go! | Goes! | Going! | To go!
תאכל! = Eat! | Eats! | Eating! | To eat!
תקרא! = Read! | Reads! | Reading! | To read!
תכתוב! = Write! | Writes! | Writing! | To write!
קפוץ! = Jump! | Jumps! | Jumping! | To jump!
תשתה! = Drink! | Drinks! | Drinking! | To drink!
תנסה! = Try! | Tries! | Trying! | To try!
שחק! = Play! | Plays! | Playing! | To play!
// --- אותם פעלים בשלילה ---
אל תשב! = Don't sit down! | Not sit down! | Doesn't sit down! | Don't sitting down!
אל תקום! = Don't stand up! | Not stand up! | Don't stands up! | No stand up!
אל תבוא! = Don't come! | Not come! | Doesn't come! | Don't coming!
אל תחכה! = Don't wait! | Not wait! | Don't waits! | No wait!
אל תעצור! = Don't stop! | Not stop! | Don't stops! | Don't stopping!
אל תקפוץ! = Don't jump! | Not jump! | Doesn't jump! | Don't jumping!
אל תסתכל! = Don't look! | Not look! | Don't looks! | No look!
אל תצחק! = Don't laugh! | Not laugh! | Doesn't laugh! | Don't laughing!
אל תשתה את זה! = Don't drink it! | Not drink it! | Don't drinks it! | Doesn't drink it!
אל תכתוב על השולחן! = Don't write on the table! | Not write on the table! | Don't write in the table! | Don't writing on the table!
אל תסגור את החלון! = Don't close the window! | Not close the window! | Don't closes the window! | Doesn't close the window!
אל תכעס! = Don't be angry! | Don't angry! | Not be angry! | Don't are angry!
אל תהיה טיפש = Don't be silly | Don't silly | Not be silly | Don't is silly
// --- Be ---
תהיה זהיר! = Be careful! | Are careful! | Is careful! | Being careful!
תהיה מוכן בשמונה = Be ready at eight | Are ready at eight | Be ready in eight | Is ready at eight
תהיו נחמדים! = Be nice! | Are nice! | Is nice! | Being nice!
// --- Let's / Let's not ---
בואו נשיר! = Let's sing! | Let's singing! | Let's to sing! | Let's sings!
בואו נרקוד! = Let's dance! | Let's dancing! | Let's to dance! | Let's dances!
בואו נרוץ! = Let's run! | Let's running! | Let's to run! | Let's runs!
בואו נשב כאן = Let's sit here | Let's sitting here | Let's to sit here | Let's sits here
בואו נחכה לו = Let's wait for him | Let's wait him | Let's wait for he | Let's waiting for him
בואו נעזור לה = Let's help her | Let's help she | Let's helping her | Let's help to her
בואו נשאל אותם = Let's ask them | Let's ask they | Let's asking them | Let's to ask them
בואו לא נלך לשם = Let's not go there | Let's not to go there | Let's not going there | Let's no go there
בואו לא נחכה = Let's not wait | Let's not to wait | Let's not waiting | Let's no wait
בואו לא נאכל עכשיו = Let's not eat now | Let's not eating now | Let's not to eat now | Let's no eat now
בואו לא נגיד לו = Let's not tell him | Let's not tell he | Let's not say him | Let's not to tell him
// --- עם please ---
בוא הנה בבקשה = Please come here | Please comes here | Please to come here | Please coming here
בבקשה אל תלך = Please don't go | Please not go | Please doesn't go | Please don't going
תקשיבו בבקשה = Please listen | Please listens | Please to listen | Please listening
בבקשה אל תיגע בזה = Please don't touch it | Please not touch it | Please don't touches it | Please don't touching it
תפתחו את הספרים בבקשה = Please open the books | Please opens the books | Please to open the books | Please opening the books
// --- עם כינויי מושא ---
תן לי אותו (את הכדור) = Give it to me | Give it to I | Give him to me | Give it to my
תן לו אותם (את הספרים) = Give them to him | Give they to him | Give them to he | Give it to him
תגיד לה = Tell her | Tell she | Say her | Tell to her
תגיד לנו = Tell us | Tell we | Say us | Tell to us
אל תגיד לו = Don't tell him | Don't tell he | Don't say him | Not tell him
תעזור להם = Help them | Help they | Help to them | Helps them
תשאל אותה = Ask her | Ask she | Ask to her | Asks her
אל תחכה לי = Don't wait for me | Don't wait me | Don't wait for I | Not wait for me
תראה לנו = Show us | Show we | Show to us | Shows us
תביא לי מים = Bring me water | Bring I water | Brings me water | Bring my water
אל תצחק עליו = Don't laugh at him | Don't laugh on him | Don't laugh at he | Not laugh at him
תסתכל עליהם = Look at them | Look on them | Look at they | Looks at them
=== en-past-be | עבר של to be: was, were | The past of to be: was, were
--- A
// --- was / were ---
הייתי = I was | I were | I am | I been
היית = you were | you was | you are | you been
הוא היה = he was | he were | he is | he been
היא הייתה = she was | she were | she is | she been
זה היה = it was | it were | it is | it been
היינו = we were | we was | we are | we been
הייתם (רבים) = you were | you was | you are | you is
הם היו = they were | they was | they are | they been
// --- wasn't / weren't ---
לא הייתי (בקיצור) = I wasn't | I weren't | I'm not | I not was
הוא לא היה (בקיצור) = he wasn't | he weren't | he isn't | he not was
לא היינו (בקיצור) = we weren't | we wasn't | we aren't | we not were
הם לא היו (בקיצור) = they weren't | they wasn't | they aren't | they not were
// --- משפטים ---
הייתי בבית = I was at home | I were at home | I am at home | I was in home
הייתי עייף אתמול = I was tired yesterday | I were tired yesterday | I am tired yesterday | I tired yesterday || הייתי עייפה אתמול =
הוא היה חולה אתמול = He was sick yesterday | He were sick yesterday | He is sick yesterday | He sick yesterday
היא הייתה בבית הספר = She was at school | She were at school | She is at school | She at school
היינו בים אתמול = We were at the beach yesterday | We was at the beach yesterday | We are at the beach yesterday | We were in the beach yesterday
הם היו שמחים = They were happy | They was happy | They are happy | They were happys
היה קר אתמול בלילה = It was cold last night | It were cold last night | It is cold last night | Was cold last night
הסרט היה טוב = The movie was good | The movie were good | The movie is good | The movie was well
הילדים היו בפארק = The children were in the park | The children was in the park | The children are in the park | The childs were in the park
ההורים שלי היו בעבודה = My parents were at work | My parents was at work | My parents are at work | My parents were in work
היית מאוד נחמד = You were very nice | You was very nice | You are very nice | You were nice very
המבחן היה קשה = The test was hard | The test were hard | The test is hard | The test was hardly
// --- שלילה ---
לא הייתי בבית = I wasn't at home | I weren't at home | I'm not at home | I not was at home
הוא לא היה בבית הספר אתמול = He wasn't at school yesterday | He weren't at school yesterday | He isn't at school yesterday | He not was at school yesterday
היא לא הייתה עצובה = She wasn't sad | She weren't sad | She isn't sad | She not was sad
לא היינו רעבים = We weren't hungry | We wasn't hungry | We aren't hungry | We not were hungry || לא היינו רעבות =
הם לא היו מוכנים = They weren't ready | They wasn't ready | They aren't ready | They not were ready
זה לא היה יקר = It wasn't expensive | It weren't expensive | It isn't expensive | It not was expensive
לא היית שם = You weren't there | You wasn't there | You aren't there | You weren't their
// --- שאלות ---
היית בבית אתמול? = Were you at home yesterday? | Was you at home yesterday? | Are you at home yesterday? | Were you in home yesterday?
הוא היה חולה? = Was he sick? | Were he sick? | Is he sick? | Was him sick?
היא הייתה במסיבה? = Was she at the party? | Were she at the party? | Is she at the party? | Was she in the party?
הם היו בישראל? = Were they in Israel? | Was they in Israel? | Are they in Israel? | Were them in Israel?
זה היה כיף? = Was it fun? | Were it fun? | Is it fun? | Was it funny?
איפה היית? = Where were you? | Where was you? | Where are you? | Where you were?
איפה הוא היה אתמול? = Where was he yesterday? | Where were he yesterday? | Where he was yesterday? | Where is he yesterday?
איך היה הטיול? = How was the trip? | How were the trip? | How the trip was? | How is the trip?
מי היה שם? = Who was there? | Who were there? | Who is there? | Who was their?
למה הם היו עצובים? = Why were they sad? | Why was they sad? | Why they were sad? | Why are they sad?
// --- תשובות קצרות ---
כן, הייתי = Yes, I was | Yes, I were | Yes, I am | Yes, I been
לא, הוא לא היה = No, he wasn't | No, he weren't | No, he isn't | No, he not
כן, הם היו = Yes, they were | Yes, they was | Yes, they are | Yes, they been
לא, לא היינו = No, we weren't | No, we wasn't | No, we aren't | No, we not
// --- there was / there were ---
היה ספר על השולחן = There was a book on the table | There were a book on the table | There is a book on the table | It was a book on the table
היו הרבה אנשים = There were a lot of people | There was a lot of people | There are a lot of people | They were a lot of people
לא היה חלב = There wasn't any milk | There weren't any milk | There isn't any milk | There wasn't some milk
לא היו ילדים בפארק = There weren't any children in the park | There wasn't any children in the park | There aren't any children in the park | There weren't any childs in the park
היה מבחן אתמול? = Was there a test yesterday? | Were there a test yesterday? | Is there a test yesterday? | Was it a test yesterday?
היו שם הרבה חנויות? = Were there many stores there? | Was there many stores there? | Are there many stores there? | Were they many stores there?
// --- מילות זמן ---
לפני שעה הייתי בחנות = I was at the store an hour ago | I was at the store before an hour | I am at the store an hour ago | I were at the store an hour ago
בשנה שעברה הייתי בכיתה ה = Last year I was in fifth grade | In last year I was in fifth grade | Last year I were in fifth grade | Last year I am in fifth grade
--- B
אתמול הייתי חולה, אבל היום אני בסדר = Yesterday I was sick, but today I am fine | Yesterday I am sick, but today I was fine | Yesterday I were sick, but today I am fine | Yesterday I was sick, but today I fine
המורה שלנו לא הייתה בבית הספר = Our teacher wasn't at school | Our teacher weren't at school | Us teacher wasn't at school | Our teacher isn't at school
איפה היו המפתחות שלי? = Where were my keys? | Where was my keys? | Where were mine keys? | Where my keys were?
היו שלושה כלבים בגינה שלנו = There were three dogs in our garden | There was three dogs in our garden | There were three dog in our garden | They were three dogs in our garden
אל תדאג, המבחן היה קל = Don't worry, the test was easy | Don't worry, the test were easy | Not worry, the test was easy | Don't worry, the test easy
הייתי איתם בקולנוע אתמול בערב = I was at the movies with them last night | I was at the movies with they last night | I were at the movies with them last night | I was at the movies with them yesterday night
כמה ילדים היו במסיבה? = How many children were at the party? | How much children were at the party? | How many children was at the party? | How many childs were at the party?
היא הייתה המורה שלי בשנה שעברה = She was my teacher last year | She were my teacher last year | She was mine teacher last year | She is my teacher last year
הנעליים האלה היו יקרות מאוד = These shoes were very expensive | This shoes were very expensive | These shoes was very expensive | These shoes were expensive very
למה לא היית בשיעור ביום שני? = Why weren't you in class on Monday? | Why wasn't you in class on Monday? | Why weren't you in class in Monday? | Why you weren't in class on Monday?
אתמול היה יום ההולדת של אחותי = Yesterday was my sister's birthday | Yesterday were my sister's birthday | Yesterday was my sisters birthday | Yesterday was birthday of my sister
השיער שלה היה ארוך = Her hair was long | Her hair were long | Her hairs were long | She hair was long
היינו בתל אביב ועכשיו אנחנו בחיפה = We were in Tel Aviv and now we are in Haifa | We was in Tel Aviv and now we are in Haifa | We were in Tel Aviv and now we were in Haifa | We are in Tel Aviv and now we were in Haifa
לא היה אוכל במקרר = There wasn't any food in the fridge | There weren't any food in the fridge | There wasn't some food in the fridge | It wasn't any food in the fridge
הוא היה ילד שקט, עכשיו הוא מדבר הרבה = He was a quiet boy, now he talks a lot | He was quiet boy, now he talks a lot | He were a quiet boy, now he talks a lot | He was a quiet boy, now he talk a lot
מי היה איתך בטלפון? = Who was on the phone with you? | Who were on the phone with you? | Who was in the phone with you? | Who was on the phone with your?
הייתם בבית של סבתא בשבת? = Were you at Grandma's house on Saturday? | Was you at Grandma's house on Saturday? | Were you at Grandma's house in Saturday? | Were you at Grandma house on Saturday?
הכלב שלנו היה מתחת לשולחן = Our dog was under the table | Our dog were under the table | Our dog was under table | Us dog was under the table
זה לא היה הספר שלי, זה היה שלו = It wasn't my book, it was his | It wasn't my book, it was him | It weren't my book, it was his | It wasn't mine book, it was his
האוכל היה טעים, תודה! = The food was delicious, thank you! | The food were delicious, thank you! | The food is delicious, thank you! | The food was delicious, thanks you!
החברים שלי היו מאחוריי = My friends were behind me | My friends was behind me | My friends were behind I | My friend were behind me
בואו נלך הביתה, זה היה יום ארוך = Let's go home, it was a long day | Let's go home, it were a long day | Let's go to home, it was a long day | Let's go home, it was long day
היא לא הייתה בעבודה כי היא הייתה חולה = She wasn't at work because she was sick | She weren't at work because she was sick | She wasn't at work because she were sick | She wasn't in work because she was sick
איפה היית בשבע בבוקר? = Where were you at seven in the morning? | Where was you at seven in the morning? | Where were you in seven in the morning? | Where were you at seven at the morning?
האם המים היו קרים? = Was the water cold? | Were the water cold? | Was the waters cold? | Is the water cold?
--- C
// --- שלילה: צורה מלאה וצורה קצרה ---
לא הייתי = I was not | I were not | I am not | I not was
היא לא הייתה = she was not | she were not | she is not | she not was
לא הייתם = you were not | you was not | you are not | you not were
היא לא הייתה (בקיצור) = she wasn't | she weren't | she isn't | she not was
לא היית (בקיצור) = you weren't | you wasn't | you aren't | you not were
זה לא היה (בקיצור) = it wasn't | it weren't | it isn't | it not was
// --- כל הגופים בחיוב ---
הייתי בבית הספר = I was at school | I were at school | I am at school | I been at school
היית בבית הספר = You were at school | You was at school | You are at school | You been at school
הוא היה בבית הספר = He was at school | He were at school | He is at school | He been at school
היא הייתה שמחה = She was happy | She were happy | She is happy | She been happy
היינו שמחים = We were happy | We was happy | We are happy | We been happy || היינו שמחות =
הייתם עייפים = You were tired | You was tired | You are tired | You is tired
הן היו עייפות = They were tired | They was tired | They are tired | They been tired
זה היה מעניין = It was interesting | It were interesting | It is interesting | It was interested
// --- שמות עצם ---
אבא היה במטבח = Dad was in the kitchen | Dad were in the kitchen | Dad is in the kitchen | Dad was on the kitchen
הכלבים היו בחוץ = The dogs were outside | The dogs was outside | The dogs are outside | The dog were outside
החדר היה נקי = The room was clean | The room were clean | The room is clean | The room clean
החלונות היו פתוחים = The windows were open | The windows was open | The windows are open | The windows were opens
דני ואני היינו בבית = Dani and I were at home | Dani and I was at home | Dani and I are at home | Dani and I were in home
אמא ואבא לא היו בבית = Mom and Dad weren't at home | Mom and Dad wasn't at home | Mom and Dad aren't at home | Mom and Dad not were at home
השיעור לא היה ארוך = The lesson wasn't long | The lesson weren't long | The lesson isn't long | The lesson not was long
הנעליים לא היו שלי = The shoes weren't mine | The shoes wasn't mine | The shoes weren't my | The shoes aren't mine
// --- כל הגופים בשלילה ---
לא הייתי רעב = I wasn't hungry | I weren't hungry | I'm not hungry | I not was hungry || לא הייתי רעבה =
לא היית בכיתה = You weren't in class | You wasn't in class | You aren't in class | You not were in class
הוא לא היה עייף = He wasn't tired | He weren't tired | He isn't tired | He not was tired
לא היינו בבית = We weren't at home | We wasn't at home | We aren't at home | We not were at home
לא הייתם מוכנים = You weren't ready | You wasn't ready | You aren't ready | You not were ready
הן לא היו שם = They weren't there | They wasn't there | They aren't there | They weren't their
// --- כל הגופים בשאלה ---
הייתי בסדר? = Was I okay? | Were I okay? | Am I okay? | Was me okay?
היית עייף? = Were you tired? | Was you tired? | Are you tired? | Were your tired?
הוא היה שם? = Was he there? | Were he there? | Is he there? | Was him there?
היא הייתה שמחה? = Was she happy? | Were she happy? | Is she happy? | Was her happy?
היה קר? = Was it cold? | Were it cold? | Is it cold? | Was cold?
היינו טובים? = Were we good? | Was we good? | Are we good? | Were us good? || היינו טובות? =
הייתם בבית? = Were you at home? | Was you at home? | Are you at home? | Were you in home?
הם היו רעבים? = Were they hungry? | Was they hungry? | Are they hungry? | Were them hungry?
המורה הייתה בכיתה? = Was the teacher in the classroom? | Were the teacher in the classroom? | Is the teacher in the classroom? | Was the teacher on the classroom?
הילדים היו בבית? = Were the children at home? | Was the children at home? | Are the children at home? | Were the childs at home?
// --- תשובות קצרות ---
כן, היא הייתה = Yes, she was | Yes, she were | Yes, she is | Yes, she been
לא, לא הייתי = No, I wasn't | No, I weren't | No, I'm not | No, I not
כן, היינו = Yes, we were | Yes, we was | Yes, we are | Yes, we been
לא, הם לא היו = No, they weren't | No, they wasn't | No, they aren't | No, they not
כן, זה היה = Yes, it was | Yes, it were | Yes, it is | Yes, it been
לא, היא לא הייתה = No, she wasn't | No, she weren't | No, she isn't | No, she not
// --- מילות שאלה ---
מתי היית שם? = When were you there? | When was you there? | When you were there? | When are you there?
איפה הם היו? = Where were they? | Where was they? | Where they were? | Where are they?
מי היה המורה שלך? = Who was your teacher? | Who were your teacher? | Who your teacher was? | Who was you teacher?
איך היה מזג האוויר? = How was the weather? | How were the weather? | How the weather was? | How was weather?
למה היא הייתה בבית? = Why was she at home? | Why were she at home? | Why she was at home? | Why was her at home?
בן כמה היית? = How old were you? | How old was you? | How old you were? | How many years were you?
// --- there was / there were ---
היה כלב בגינה = There was a dog in the garden | There were a dog in the garden | There is a dog in the garden | It was a dog in the garden
היו שני חתולים = There were two cats | There was two cats | There are two cats | They were two cats
לא היה זמן = There wasn't any time | There weren't any time | There isn't any time | It wasn't any time
לא היו כיסאות = There weren't any chairs | There wasn't any chairs | There aren't any chairs | There weren't some chairs
היו שאלות? = Were there any questions? | Was there any questions? | Are there any questions? | Were they any questions?
היה אוכל? = Was there any food? | Were there any food? | Is there any food? | Was it any food?
// --- מילות זמן ---
הייתי שם אתמול בלילה = I was there last night | I was there yesterday night | I were there last night | I am there last night
הוא היה כאן לפני חמש דקות = He was here five minutes ago | He was here before five minutes | He was here ago five minutes | He is here five minutes ago
היינו שם בשבוע שעבר = We were there last week | We were there in last week | We was there last week | We are there last week
הם היו בלונדון בשנה שעברה = They were in London last year | They were in London in last year | They was in London last year | They are in London last year
=== en-past-regular | עבר פשוט: פעלים רגילים (-ed) | Past simple: regular verbs (-ed)
--- A
// --- מוסיפים -ed ---
עבד (עבר) = worked | workd | workt | working # work
שיחק (עבר) = played | plaied | playd | plaid # play
הלך ברגל (עבר) = walked | walkd | walkked | walket # walk
צפה (עבר) = watched | watchd | watcht | watchied # watch
עזר (עבר) = helped | helpd | helpped | helpt # help
ניקה (עבר) = cleaned | cleand | cleanned | cleant # clean
בישל (עבר) = cooked | cookd | cookked | cookt # cook
התחיל (עבר) = started | startd | startted | startet # start
רצה (עבר) = wanted | wantd | wantted | wantet # want
ביקר (עבר) = visited | visitted | visitd | visitet # visit
// --- פועל שנגמר ב-e: רק -d ---
גר (עבר) = lived | liveed | livd | livied # live
אהב (עבר) = loved | loveed | lovd | lovied # love
רקד (עבר) = danced | danceed | dancd | dancied # dance
סגר (עבר) = closed | closeed | closd | clossed # close
הגיע (עבר) = arrived | arriveed | arrivd | arrivied # arrive
// --- y הופך ל-ied (אבל לא אחרי a, e, o) ---
למד (עבר) = studied | studyed | studed | studyied # study
ניסה (עבר) = tried | tryed | tryied | tride # try
בכה (עבר) = cried | cryed | cryied | cride # cry
סחב (עבר) = carried | carryed | caried | carryied # carry
נשאר (עבר) = stayed | staied | stayd | stayied # stay
נהנה (עבר) = enjoyed | enjoied | enjoyd | enjoyied # enjoy
// --- אות כפולה ---
עצר (עבר) = stopped | stoped | stopd | stoppied # stop
תכנן (עבר) = planned | planed | pland | plannd # plan
// --- משפטים ---
עבדתי אתמול = I worked yesterday | I work yesterday | I was work yesterday | I working yesterday
הוא שיחק כדורגל = He played soccer | He plays soccer | He was play soccer | He playeds soccer
היא ניקתה את החדר שלה = She cleaned her room | She cleans her room | She cleaned his room | She was clean her room
צפינו בסרט אתמול בערב = We watched a movie last night | We watch a movie last night | We watched a movie yesterday night | We were watch a movie last night
הם גרו בחיפה = They lived in Haifa | They live in Haifa | They were live in Haifa | They liveed in Haifa
אמא בישלה ארוחת ערב = Mom cooked dinner | Mom cooks dinner | Mom was cook dinner | Mom cookt dinner
למדתי למבחן = I studied for the test | I studyed for the test | I study for the test | I was study for the test
האוטובוס עצר ליד בית הספר = The bus stopped next to the school | The bus stoped next to the school | The bus stops next to the school | The bus was stop next to the school
ביקרנו את סבתא בשבת = We visited Grandma on Saturday | We visitted Grandma on Saturday | We visit Grandma on Saturday | We visited Grandma in Saturday
הוא עזר לי בשיעורי הבית = He helped me with my homework | He helps me with my homework | He helped I with my homework | He was help me with my homework
התינוק בכה כל הלילה = The baby cried all night | The baby cryed all night | The baby cries all night | The baby was cry all night
היא רצתה גלידה = She wanted ice cream | She wants ice cream | She wanteds ice cream | She was want ice cream
ירד גשם אתמול = It rained yesterday | It rains yesterday | It was rain yesterday | It rain yesterday
הם הגיעו לפני שעה = They arrived an hour ago | They arrived before an hour | They arrive an hour ago | They arriveed an hour ago
השיעור התחיל בשמונה = The lesson started at eight | The lesson starts at eight | The lesson started in eight | The lesson was start at eight
התקשרתי אליך אתמול = I called you yesterday | I call you yesterday | I called to you yesterday | I was call you yesterday
הוא פתח את החלון = He opened the window | He opens the window | He openned the window | He was open the window
דיברנו בטלפון = We talked on the phone | We talk on the phone | We talked in the phone | We were talk on the phone
היא חיכתה לאוטובוס = She waited for the bus | She waits for the bus | She waited the bus | She waitted for the bus
שאלתי את המורה שאלה = I asked the teacher a question | I ask the teacher a question | I asked to the teacher a question | I was ask the teacher a question
הם רקדו במסיבה = They danced at the party | They dance at the party | They danceed at the party | They were dance at the party
סיימתי את הספר בשבוע שעבר = I finished the book last week | I finish the book last week | I finished the book in last week | I finishd the book last week
הוא ניסה לעזור = He tried to help | He tryed to help | He tries to help | He tried help
טיילנו בגולן בשנה שעברה = We traveled in the Golan last year | We travel in the Golan last year | We traveled in the Golan in last year | We were travel in the Golan last year
הילדים צחקו = The children laughed | The children laugh | The children laughted | The children was laugh
אהבתי את הסרט = I loved the movie | I love the movie | I loveed the movie | I was love the movie
תכננו טיול = We planned a trip | We planed a trip | We plan a trip | We were plan a trip
היא נשארה בבית = She stayed at home | She staied at home | She stays at home | She stayed in home
--- B
שיחקתי כדורסל עם החברים שלי = I played basketball with my friends | I play basketball with my friends | I played basketball with mine friends | I was play basketball with my friends
היא עזרה לו והוא עזר לה = She helped him and he helped her | She helped he and he helped she | She helps him and he helps her | She helped him and he helped hers
המסיבה הייתה כיף, רקדנו הרבה = The party was fun, we danced a lot | The party were fun, we danced a lot | The party was fun, we dance a lot | The party was fun, we danceed a lot
אבא לא היה בבית, הוא עבד עד מאוחר = Dad wasn't home, he worked late | Dad weren't home, he worked late | Dad wasn't home, he work late | Dad wasn't home, he was work late
ביקרנו את סבא שלנו בירושלים = We visited our grandpa in Jerusalem | We visited us grandpa in Jerusalem | We visit our grandpa in Jerusalem | We visited our grandpa at Jerusalem
הילדים ניקו את החדרים שלהם = The children cleaned their rooms | The children cleaned there rooms | The childs cleaned their rooms | The children cleans their rooms
הכלב שלי שיחק עם שני חתולים = My dog played with two cats | My dog played with two cat | My dog plaied with two cats | My dog play with two cats
היא בישלה הרבה אוכל בשבילנו = She cooked a lot of food for us | She cooked many food for us | She cooked a lot of food for we | She cooks a lot of food for us
התקשרתי אליה לפני חמש דקות = I called her five minutes ago | I called her before five minutes | I called to her five minutes ago | I call her five minutes ago
כולם אהבו את העוגה של אמא שלי = Everyone loved my mom's cake | Everyone loved my moms cake | Everyone love my mom's cake | Everyone loveed my mom's cake
חיכינו להם ליד התחנה = We waited for them next to the station | We waited them next to the station | We waited for they next to the station | We wait for them next to the station
פעם הוא גר בלונדון, עכשיו הוא גר בישראל = He lived in London, now he lives in Israel | He lived in London, now he live in Israel | He lives in London, now he lived in Israel | He liveed in London, now he lives in Israel
המורה שאלה שאלה קשה = The teacher asked a hard question | The teacher asked hard question | The teacher asks a hard question | The teacher asked a question hard
אתמול בערב צפיתי בטלוויזיה עם אחי = Last night I watched TV with my brother | Yesterday night I watched TV with my brother | Last night I watch TV with my brother | Last night I watched TV with mine brother
הסרט התחיל בשבע ונגמר בתשע = The movie started at seven and ended at nine | The movie started in seven and ended in nine | The movie starts at seven and ended at nine | The movie started at seven and endded at nine
אל תדאג, סגרתי את הדלת = Don't worry, I closed the door | Don't worry, I close the door | Not worry, I closed the door | Don't worry, I closeed the door
הלכנו ברגל לבית הספר = We walked to school | We walk to school | We walkked to school | We were walk to school
הוא רצה לקנות כמה ספרים = He wanted to buy some books | He wanted buy some books | He wants to buy some books | He wanted to buy some book
שיחקנו בפארק כי היה חם = We played in the park because it was hot | We played in the park because it were hot | We play in the park because it was hot | We played in the park because was hot
אחותי למדה אנגלית בשנה שעברה = My sister studied English last year | My sister studyed English last year | My sister studies English last year | My sister studied English in last year
היא פתחה את המתנה שלה וחייכה = She opened her present and smiled | She opened his present and smiled | She opens her present and smiled | She opened her present and smileed
לפני שבוע תיקנתי את האופניים שלי = I fixed my bike a week ago | I fixed my bike before a week | I fix my bike a week ago | I fixxed my bike a week ago
השכנים שלנו עברו לעיר אחרת = Our neighbors moved to another city | Our neighbors move to another city | Our neighbors moveed to another city | Our neighbor moved to another city
הקשבנו למוזיקה באוטובוס = We listened to music on the bus | We listened music on the bus | We listen to music on the bus | We listenned to music on the bus
--- C
// --- עוד פעלים: מוסיפים -ed ---
דיבר (עבר) = talked | talkd | talkked | talket # talk
שאל (עבר) = asked | askd | askked | asket # ask
ענה (עבר) = answered | answerd | answerred | answeried # answer
פתח (עבר) = opened | openned | opend | openet # open
חיכה (עבר) = waited | waitted | waitd | waitet # wait
סיים (עבר) = finished | finishd | finisht | finishied # finish
הקשיב (עבר) = listened | listenned | listend | listenet # listen
קפץ (עבר) = jumped | jumpd | jumpped | jumpt # jump
צחק (עבר) = laughed | laughd | laught | laughted # laugh
שטף (עבר) = washed | washd | washt | washhed # wash
צבע (עבר) = painted | paintd | paintted | paintet # paint
התקשר (עבר) = called | calld | caled | callied # call
נגע (עבר) = touched | touchd | toucht | touchied # touch
זכר (עבר) = remembered | rememberd | rememberred | rememberied # remember
// --- נגמר ב-e ---
חייך (עבר) = smiled | smileed | smild | smilied # smile
חיבב (עבר) = liked | likeed | likd | likied # like
השתמש (עבר) = used | useed | usd | usied # use
עבר דירה (עבר) = moved | moveed | movd | movied # move
קיווה (עבר) = hoped | hopped | hopeed | hopd # hope
החליט (עבר) = decided | decideed | decidd | decidied # decide
// --- נגמר ב-y ---
דאג (עבר) = worried | worryed | worryied | woried # worry
מיהר (עבר) = hurried | hurryed | hurryied | huried # hurry
העתיק (עבר) = copied | copyed | copyied | coppied # copy
// --- אות כפולה ---
עשה קניות (עבר) = shopped | shoped | shopd | shopied # shop
הפיל (עבר) = dropped | droped | dropd | droppied # drop
מחא כפיים (עבר) = clapped | claped | clapd | clappied # clap
חיבק (עבר) = hugged | huged | hugd | huggied # hug
// --- אותה צורה לכל הגופים ---
שיחקתי אתמול = I played yesterday | I play yesterday | I was play yesterday | I plaied yesterday
שיחקת אתמול = You played yesterday | You play yesterday | You were play yesterday | You playd yesterday
הוא שיחק אתמול = He played yesterday | He plays yesterday | He playeds yesterday | He was play yesterday
היא שיחקה אתמול = She played yesterday | She plays yesterday | She playeds yesterday | She was played yesterday
שיחקנו אתמול = We played yesterday | We play yesterday | We were play yesterday | We plaied yesterday
הם שיחקו אתמול = They played yesterday | They play yesterday | They were play yesterday | They playeds yesterday
// --- משפטים ---
הוא עבד במשרד = He worked in an office | He works in an office | He workeds in an office | He was work in an office
היא למדה בספרייה = She studied at the library | She studyed at the library | She studies at the library | She studieds at the library
הם עצרו ליד החנות = They stopped next to the store | They stoped next to the store | They stop next to the store | They were stop next to the store
ניסיתי את העוגה = I tried the cake | I tryed the cake | I try the cake | I was try the cake
ענית על השאלה = You answered the question | You answer the question | You answered on the question | You answerred the question
הוא קפץ למים = He jumped into the water | He jumps into the water | He jumpt into the water | He was jump into the water
היא שטפה את הכלים = She washed the dishes | She washes the dishes | She washt the dishes | She washed the dishs
סבא צבע את הדלת = Grandpa painted the door | Grandpa paints the door | Grandpa paintted the door | Grandpa was paint the door
הם עברו לירושלים = They moved to Jerusalem | They move to Jerusalem | They moveed to Jerusalem | They were move to Jerusalem
חיבקתי את אמא = I hugged Mom | I huged Mom | I hug Mom | I was hug Mom
הוא הפיל את הכוס = He dropped the glass | He droped the glass | He drops the glass | He dropt the glass
היא חייכה אליי = She smiled at me | She smiled at I | She smiles at me | She smileed at me
השתמשנו במחשב = We used the computer | We use the computer | We used in the computer | We useed the computer
הוא החליט להישאר = He decided to stay | He decides to stay | He decided stay | He decideed to stay
דאגנו לך = We worried about you | We worryed about you | We worry about you | We worried on you
הם מיהרו הביתה = They hurried home | They hurryed home | They hurry home | They hurried to home
הילדים מחאו כפיים = The children clapped | The children claped | The children clap | The childs clapped
זכרתי את השם שלו = I remembered his name | I remember his name | I remembered him name | I rememberred his name
// --- מילות זמן ---
עבדנו שם לפני שנתיים = We worked there two years ago | We worked there before two years | We work there two years ago | We worked there ago two years
הוא התקשר לפני שעה = He called an hour ago | He called before an hour | He calls an hour ago | He called a hour ago
גרתי שם בשנה שעברה = I lived there last year | I lived there in last year | I live there last year | I liveed there last year
היא ביקרה אותנו בשבוע שעבר = She visited us last week | She visited we last week | She visits us last week | She visited us in last week
=== en-past-irregular | עבר פשוט: פעלים חריגים (went, saw, ate) | Past simple: irregular verbs (went, saw, ate)
--- A
// --- פעלים חריגים: צריך לזכור ---
הלך (עבר) = went | goed | gone | wented # go
ראה (עבר) = saw | seed | seen | sawed # see
אכל (עבר) = ate | eated | eaten | eat # eat
היה לו (עבר) = had | haved | has | hadded # have
עשה (עבר) = did | doed | done | does # do
בא (עבר) = came | comed | come | camed # come
לקח (עבר) = took | taked | taken | tooked # take
הכין (עבר) = made | maked | maded | make # make
אמר (עבר) = said | sayed | sayd | says # say
קיבל (עבר) = got | getted | gotted | get # get
נתן (עבר) = gave | gived | given | gaved # give
קנה (עבר) = bought | buyed | brought | boughted # buy
ידע (עבר) = knew | knowed | known | new # know
חשב (עבר) = thought | thinked | taught | thoughted # think
מצא (עבר) = found | finded | founded | find # find
סיפר (עבר) = told | telled | tolded | tell # tell
כתב (עבר) = wrote | writed | written | wroted # write
קרא (עבר) = read | readed | red | reads # read
רץ (עבר) = ran | runned | run | raned # run
ישב (עבר) = sat | sitted | sit | sated # sit
ישן (עבר) = slept | sleeped | sleept | slepted # sleep
דיבר (עבר) = spoke | speaked | spoken | spoked # speak
שחה (עבר) = swam | swimmed | swum | swamed # swim
שתה (עבר) = drank | drinked | drunk | dranked # drink
נהג (עבר) = drove | drived | driven | droved # drive
טס (עבר) = flew | flied | flown | flewed # fly
שכח (עבר) = forgot | forgetted | forgotten | forgoted # forget
עזב (עבר) = left | leaved | leaft | lefted # leave
// --- משפטים ---
הלכתי לבית הספר = I went to school | I goed to school | I go to school | I was go to school
ראינו סרט טוב = We saw a good movie | We seed a good movie | We see a good movie | We seen a good movie
הוא אכל פיצה = He ate pizza | He eated pizza | He eats pizza | He eaten pizza
הייתה לי בעיה = I had a problem | I haved a problem | I have a problem | I was a problem
עשיתי שיעורי בית = I did my homework | I made my homework | I doed my homework | I done my homework
היא באה הביתה מאוחר = She came home late | She comed home late | She comes home late | She came to home late
לקחתי את המטרייה = I took the umbrella | I taked the umbrella | I take the umbrella | I taken the umbrella
אמא הכינה עוגה = Mom made a cake | Mom maked a cake | Mom did a cake | Mom makes a cake
הוא אמר שלום = He said hello | He sayed hello | He told hello | He says hello
קיבלתי מתנה = I got a present | I getted a present | I get a present | I gotted a present
היא נתנה לי ספר = She gave me a book | She gived me a book | She gives me a book | She gave I a book
קנינו לחם וחלב = We bought bread and milk | We buyed bread and milk | We brought bread and milk | We buy bread and milk
ידעתי את התשובה = I knew the answer | I knowed the answer | I know the answer | I new the answer
מצאתי את המפתחות = I found the keys | I finded the keys | I find the keys | I founded the keys
הוא סיפר לנו סיפור = He told us a story | He telled us a story | He said us a story | He told we a story
כתבתי מכתב = I wrote a letter | I writed a letter | I written a letter | I write a letter
היא קראה את הספר = She read the book | She readed the book | She red the book | She reads the book
הכלבים רצו לפארק = The dogs ran to the park | The dogs runned to the park | The dogs run to the park | The dogs raned to the park
ישבנו על הספסל = We sat on the bench | We sitted on the bench | We sit on the bench | We sat in the bench
ישנתי עשר שעות = I slept ten hours | I sleeped ten hours | I sleep ten hours | I sleept ten hours
הם שחו בים = They swam in the sea | They swimmed in the sea | They swim in the sea | They swum in the sea
שתיתי כוס מים = I drank a glass of water | I drinked a glass of water | I drunk a glass of water | I drink a glass of water
אבא נהג לעבודה = Dad drove to work | Dad drived to work | Dad drives to work | Dad driven to work
טסנו ללונדון = We flew to London | We flied to London | We fly to London | We flown to London
שכחתי את השם שלו = I forgot his name | I forgetted his name | I forget his name | I forgot him name
הם עזבו לפני שעה = They left an hour ago | They leaved an hour ago | They left before an hour | They leave an hour ago
חשבתי עליך = I thought about you | I thinked about you | I think about you | I thought on you
--- B
הלכנו לים כי היה חם = We went to the beach because it was hot | We goed to the beach because it was hot | We went to the beach because it were hot | We went to beach because it was hot
היא קנתה שתי שמלות חדשות = She bought two new dresses | She buyed two new dresses | She bought two news dresses | She bought two new dress
ראיתי אותו אתמול בקניון = I saw him at the mall yesterday | I saw he at the mall yesterday | I seed him at the mall yesterday | I see him at the mall yesterday
הם באו לבית שלנו ביום שישי = They came to our house on Friday | They comed to our house on Friday | They came to our house in Friday | They came to us house on Friday
אכלתי הרבה עוגיות = I ate a lot of cookies | I eated a lot of cookies | I ate much cookies | I ate a lot cookies
הוא לא היה רעב, אבל הוא אכל את המרק = He wasn't hungry, but he ate the soup | He wasn't hungry, but he eated the soup | He weren't hungry, but he ate the soup | He wasn't hungry, but he eat the soup
המורה נתנה לנו הרבה שיעורי בית = The teacher gave us a lot of homework | The teacher gave we a lot of homework | The teacher gived us a lot of homework | The teacher gave us a lot of homeworks
מצאתי כמה מטבעות מתחת לספה = I found a few coins under the sofa | I found a little coins under the sofa | I finded a few coins under the sofa | I found a few coin under the sofa
הילדים עשו הרבה רעש = The children made a lot of noise | The children did a lot of noise | The childs made a lot of noise | The children maked a lot of noise
אמרתי לה את האמת = I told her the truth | I said her the truth | I told she the truth | I telled her the truth
הוא כתב את השם שלו על הלוח = He wrote his name on the board | He writed his name on the board | He wrote her name on the board | He wrote his name in the board
שתינו מיץ ואכלנו עוגה = We drank juice and ate cake | We drinked juice and eated cake | We drank juice and eat cake | We drunk juice and ate cake
היו לי שני כלבים וחתול = I had two dogs and a cat | I had two dogs and cat | I haved two dogs and a cat | I had two dog and a cat
אחי לקח את האופניים שלי = My brother took my bike | My brother taked my bike | My brother took mine bike | My brother take my bike
אבא שלי נהג כל הלילה = My dad drove all night | My dad drived all night | My dad driven all night | Mine dad drove all night
היא ידעה את כל התשובות = She knew all the answers | She knowed all the answers | She new all the answers | She knew all the answer
בוא הנה! מצאתי את הכדור שלך = Come here! I found your ball | Come here! I finded your ball | Comes here! I found your ball | Come here! I found you ball
הם שחו בבריכה וישבו בשמש = They swam in the pool and sat in the sun | They swimmed in the pool and sat in the sun | They swam in the pool and sitted in the sun | They swum in the pool and sat in the sun
קמתי בשבע והלכתי לבית הספר = I got up at seven and went to school | I getted up at seven and went to school | I got up in seven and went to school | I got up at seven and goed to school
סבא סיפר לנו סיפור על הילדות שלו = Grandpa told us a story about his childhood | Grandpa said us a story about his childhood | Grandpa telled us a story about his childhood | Grandpa told us a story on his childhood
היא קראה שלושה ספרים בשבוע שעבר = She read three books last week | She readed three books last week | She read three book last week | She read three books in last week
עזבנו את הבית בשש בבוקר = We left the house at six in the morning | We leaved the house at six in the morning | We left the house in six in the morning | We left the house at six at the morning
ישנתי אצל חבר שלי = I slept at my friend's house | I sleeped at my friend's house | I slept at my friend house | I sleep at my friend's house
הוא חשב שזה היה קל = He thought it was easy | He thinked it was easy | He thought it were easy | He though it was easy
--- C
// --- עוד פעלים חריגים ---
איבד (עבר) = lost | losed | losted | lose # lose
פגש (עבר) = met | meeted | meet | meted # meet
שילם (עבר) = paid | payed | payd | pait # pay
שם (עבר) = put | putted | puted | puts # put
מכר (עבר) = sold | selled | solded | sell # sell
שלח (עבר) = sent | sended | send | sented # send
שר (עבר) = sang | singed | sung | sanged # sing
עמד (עבר) = stood | standed | stand | stooded # stand
לימד (עבר) = taught | teached | thought | taughted # teach
לבש (עבר) = wore | weared | worn | wored # wear
ניצח (עבר) = won | winned | wined | woned # win
הביא (עבר) = brought | bringed | bought | brang # bring
בנה (עבר) = built | builded | build | builted # build
תפס (עבר) = caught | catched | cought | caughted # catch
הרגיש (עבר) = felt | feeled | fell | felted # feel
שמע (עבר) = heard | heared | hear | hearded # hear
החזיק (עבר) = held | holded | hold | helded # hold
שמר (עבר) = kept | keeped | keept | kepted # keep
שבר (עבר) = broke | breaked | broken | broked # break
בחר (עבר) = chose | choosed | chosen | choose # choose
נפל (עבר) = fell | falled | felt | fallen # fall
גדל (עבר) = grew | growed | grown | grewed # grow
צייר (עבר) = drew | drawed | drawn | drewed # draw
התחיל (עבר) = began | beginned | begun | beganed # begin
חתך (עבר) = cut | cutted | cuted | cuts # cut
פצע (עבר) = hurt | hurted | hurts | hurten # hurt
רכב (עבר) = rode | rided | ridden | roded # ride
זרק (עבר) = threw | throwed | thrown | through # throw
הבין (עבר) = understood | understanded | understand | understooded # understand
התעורר (עבר) = woke up | woked up | woken up | wokes up # wake up
נהיה (עבר) = became | becomed | become | becamed # become
הוציא כסף (עבר) = spent | spended | spend | spented # spend
// --- משפטים: כל הגופים ---
הוא הלך הביתה = He went home | He goed home | He goes home | He went to home
הם ראו אותנו = They saw us | They seed us | They seen us | They saw we
אכלנו ארוחת בוקר = We ate breakfast | We eated breakfast | We eat breakfast | We eaten breakfast
היה לה כלב = She had a dog | She haved a dog | She has a dog | She was a dog
הם עשו את זה = They did it | They doed it | They done it | They maked it
באתי באוטובוס = I came by bus | I comed by bus | I come by bus | I came in bus
היא לקחה את התיק שלי = She took my bag | She taked my bag | She takes my bag | She taken my bag
הכנו ארוחת ערב = We made dinner | We maked dinner | We did dinner | We make dinner
הם אמרו תודה = They said thank you | They sayed thank you | They told thank you | They say thank you
הוא קיבל ציון טוב = He got a good grade | He getted a good grade | He gets a good grade | He got good grade
נתתי לו את הכדור = I gave him the ball | I gived him the ball | I gave he the ball | I given him the ball
אבא קנה מכונית חדשה = Dad bought a new car | Dad buyed a new car | Dad brought a new car | Dad bought a car new
היא ידעה את השם שלי = She knew my name | She knowed my name | She knows my name | She new my name
חשבנו על זה = We thought about it | We thinked about it | We think about it | We taught about it
הוא מצא עבודה = He found a job | He finded a job | He founded a job | He finds a job
סיפרתי להם הכול = I told them everything | I telled them everything | I said them everything | I told they everything
היא כתבה לי = She wrote to me | She writed to me | She written to me | She wrote to I
קראנו את הסיפור = We read the story | We readed the story | We red the story | We reads the story
רצתי לבית הספר = I ran to school | I runned to school | I run to school | I raned to school
הוא ישב לידי = He sat next to me | He sitted next to me | He sits next to me | He sat next to I
הם ישנו באוהל = They slept in a tent | They sleeped in a tent | They sleep in a tent | They sleept in a tent
היא דיברה עם המורה = She spoke to the teacher | She speaked to the teacher | She spoken to the teacher | She speaks to the teacher
שחיתי בבריכה = I swam in the pool | I swimmed in the pool | I swim in the pool | I swum in the pool
הוא שתה את החלב = He drank the milk | He drinked the milk | He drunk the milk | He drinks the milk
היא נהגה במכונית = She drove the car | She drived the car | She driven the car | She drives the car
הציפור עפה = The bird flew away | The bird flied away | The bird flown away | The bird flies away
הוא שכח את התיק שלו = He forgot his bag | He forgetted his bag | He forgets his bag | He forgot her bag
עזבתי את המסיבה מוקדם = I left the party early | I leaved the party early | I leave the party early | I lefted the party early
איבדתי את הטלפון שלי = I lost my phone | I losed my phone | I lose my phone | I losted my phone
פגשנו אותם בפארק = We met them in the park | We meeted them in the park | We meet them in the park | We met they in the park
הוא שילם על הפיצה = He paid for the pizza | He payed for the pizza | He paid on the pizza | He pays for the pizza
שמתי את הספר על השולחן = I put the book on the table | I putted the book on the table | I puted the book on the table | I put the book in the table
הם מכרו את הבית = They sold the house | They selled the house | They sell the house | They solded the house
היא שלחה לי הודעה = She sent me a message | She sended me a message | She sends me a message | She sent I a message
שרנו שיר = We sang a song | We singed a song | We sung a song | We sing a song
עמדתי ליד הדלת = I stood next to the door | I standed next to the door | I stand next to the door | I stooded next to the door
היא לימדה אותנו אנגלית = She taught us English | She teached us English | She thought us English | She taught we English
הוא לבש חולצה כחולה = He wore a blue shirt | He weared a blue shirt | He worn a blue shirt | He wore a shirt blue
ניצחנו במשחק = We won the game | We winned the game | We win the game | We woned the game
הבאתי לך מתנה = I brought you a present | I bringed you a present | I bought you a present | I brang you a present
הם בנו בית = They built a house | They builded a house | They build a house | They builted a house
הוא תפס את הכדור = He caught the ball | He catched the ball | He catches the ball | He cought the ball
הרגשתי עייף = I felt tired | I feeled tired | I fell tired | I feel tired || הרגשתי עייפה =
שמענו רעש = We heard a noise | We heared a noise | We hear a noise | We hearded a noise
היא החזיקה את היד שלי = She held my hand | She holded my hand | She holds my hand | She helded my hand
הוא שבר את הכוס = He broke the glass | He breaked the glass | He broken the glass | He breaks the glass
בחרתי את האדום = I chose the red one | I choosed the red one | I choose the red one | I chosen the red one
היא נפלה מהאופניים = She fell off her bike | She falled off her bike | She felt off her bike | She fallen off her bike
הוא צייר סוס = He drew a horse | He drawed a horse | He drawn a horse | He draws a horse
המשחק התחיל בחמש = The game began at five | The game beginned at five | The game begun at five | The game began in five # begin
רכבנו על אופניים = We rode our bikes | We rided our bikes | We ridden our bikes | We ride our bikes
הוא זרק את הכדור = He threw the ball | He throwed the ball | He thrown the ball | He through the ball
הבנתי את השאלה = I understood the question | I understanded the question | I understand the question | I understooded the question
התעוררתי בשש = I woke up at six | I woked up at six | I woken up at six | I woke up in six
היא גדלה בחיפה = She grew up in Haifa | She growed up in Haifa | She grown up in Haifa | She grows up in Haifa
=== en-past-questions | שאלות ושלילה בעבר: did, didn't | Past questions and negatives: did, didn't
--- A
// --- שאלה: Did + הפועל בצורת הבסיס ---
הלכת? = Did you go? | Did you went? | Do you went? | Did you goes? # go
הוא הגיע? = Did he arrive? | Did he arrived? | Was he arrive? | Does he arrived? # arrive
ראית את זה? = Did you see it? | Did you saw it? | Did you seen it? | Do you saw it? # see
היא התקשרה? = Did she call? | Did she called? | Was she call? | Does she called? # call
הם אכלו? = Did they eat? | Did they ate? | Were they eat? | Did they eaten? # eat
שיחקתם? = Did you play? | Did you played? | Were you play? | Do you played? # play
ירד גשם? = Did it rain? | Did it rained? | Was it rain? | Does it rained? # rain
ניצחנו? = Did we win? | Did we won? | Were we win? | Do we won? # win
// --- שלילה: didn't + הפועל בצורת הבסיס ---
לא הלכתי (בקיצור) = I didn't go | I didn't went | I not went | I don't went # go
הוא לא הגיע (בקיצור) = he didn't arrive | he didn't arrived | he not arrived | he doesn't arrived # arrive
לא ראינו (בקיצור) = we didn't see | we didn't saw | we not saw | we don't saw # see
היא לא ידעה (בקיצור) = she didn't know | she didn't knew | she not knew | she doesn't knew # know
הם לא אכלו (בקיצור) = they didn't eat | they didn't ate | they not ate | they weren't eat # eat
לא שמעת (בקיצור) = you didn't hear | you didn't heard | you not heard | you don't heard # hear
זה לא עבד (בקיצור) = it didn't work | it didn't worked | it not worked | it wasn't work # work
לא הבנתי (בקיצור) = I didn't understand | I didn't understood | I not understood | I wasn't understand # understand
// --- שאלות ---
הלכת לבית הספר אתמול? = Did you go to school yesterday? | Did you went to school yesterday? | Do you go to school yesterday? | Were you go to school yesterday?
עשית את שיעורי הבית? = Did you do your homework? | Did you did your homework? | Did you your homework? | Did you make your homework?
הוא קנה את הספר? = Did he buy the book? | Did he bought the book? | Does he bought the book? | Did he buys the book?
היא אמרה משהו? = Did she say anything? | Did she said anything? | Was she say anything? | Did she says anything?
הם ניצחו במשחק? = Did they win the game? | Did they won the game? | Were they win the game? | Did they wins the game?
אכלת ארוחת בוקר? = Did you eat breakfast? | Did you ate breakfast? | Do you ate breakfast? | Did you eaten breakfast?
נהנית מהסרט? = Did you enjoy the movie? | Did you enjoyed the movie? | Were you enjoy the movie? | Did you enjoy from the movie?
// --- משפטי שלילה ---
לא עשיתי את שיעורי הבית = I didn't do my homework | I didn't did my homework | I didn't my homework | I didn't make my homework
הוא לא אכל כלום = He didn't eat anything | He didn't ate anything | He didn't eat nothing | He not ate anything
לא ראיתי אותה = I didn't see her | I didn't saw her | I didn't see she | I not saw her
היא לא באה למסיבה = She didn't come to the party | She didn't came to the party | She not came to the party | She doesn't came to the party
לא היה לנו זמן = We didn't have time | We didn't had time | We not had time | We don't had time
הם לא מצאו את הכלב = They didn't find the dog | They didn't found the dog | They not found the dog | They weren't find the dog
לא אמרתי את זה = I didn't say that | I didn't said that | I not said that | I didn't told that
המורה לא נתנה שיעורי בית = The teacher didn't give homework | The teacher didn't gave homework | The teacher not gave homework | The teacher doesn't gave homework
// --- תשובות קצרות ---
כן, ראיתי (תשובה קצרה) = Yes, I did | Yes, I do | Yes, I was | Yes, I did saw
לא, הוא לא בא (תשובה קצרה) = No, he didn't | No, he doesn't | No, he wasn't | No, he didn't came
כן, היא התקשרה (תשובה קצרה) = Yes, she did | Yes, she does | Yes, she was | Yes, she did called
לא, לא הלכנו (תשובה קצרה) = No, we didn't | No, we don't | No, we weren't | No, we didn't went
כן, הם ניצחו (תשובה קצרה) = Yes, they did | Yes, they do | Yes, they were | Yes, they did won
לא, לא שכחתי (תשובה קצרה) = No, I didn't | No, I don't | No, I wasn't | No, I didn't forgot
// --- מילות שאלה בעבר ---
לאן הלכת? = Where did you go? | Where did you went? | Where you went? | Where do you went?
מה הוא אמר? = What did he say? | What did he said? | What he said? | What does he said?
מתי הם באו? = When did they come? | When did they came? | When they came? | When were they come?
מה עשית אתמול? = What did you do yesterday? | What did you did yesterday? | What you did yesterday? | What did you yesterday?
למה היא בכתה? = Why did she cry? | Why did she cried? | Why she cried? | Why was she cry?
איך הגעת לכאן? = How did you get here? | How did you got here? | How you got here? | How did you get to here?
מה קנית? = What did you buy? | What did you bought? | What you bought? | What do you bought?
את מי ראית? = Who did you see? | Who did you saw? | Who you saw? | Who did you seen?
כמה זה עלה? = How much did it cost? | How much did it costed? | How much it cost? | How many did it cost?
איפה מצאת את זה? = Where did you find it? | Where did you found it? | Where you found it? | Where did you finded it?
מה אכלתם לארוחת ערב? = What did you eat for dinner? | What did you ate for dinner? | What you ate for dinner? | What did you eat to dinner?
// --- was / were או did? ---
היית בבית? = Were you at home? | Did you be at home? | Did you were at home? | Was you at home?
הוא היה עייף? = Was he tired? | Did he be tired? | Did he was tired? | Were he tired?
הוא לא היה שם = He wasn't there | He didn't be there | He didn't was there | He weren't there
איפה היית אתמול? = Where were you yesterday? | Where did you be yesterday? | Where did you were yesterday? | Where was you yesterday?
הם איחרו? = Were they late? | Did they late? | Did they were late? | Was they late?
--- B
קנית הרבה דברים בקניון? = Did you buy a lot of things at the mall? | Did you bought a lot of things at the mall? | Did you buy much things at the mall? | Did you buy a lot of thing at the mall?
לא ראיתי אותם בבית הספר היום = I didn't see them at school today | I didn't saw them at school today | I didn't see they at school today | I not saw them at school today
למה לא התקשרת אליי? = Why didn't you call me? | Why you didn't call me? | Why didn't you called me? | Why didn't you call to me?
הוא לא סיים את שיעורי הבית שלו = He didn't finish his homework | He didn't finished his homework | He didn't finish her homework | He doesn't finished his homework
כמה ילדים באו למסיבה? = How many children came to the party? | How many children did came to the party? | How much children came to the party? | How many childs came to the party?
אל תכעס, לא שברתי את זה = Don't be angry, I didn't break it | Don't be angry, I didn't broke it | Don't angry, I didn't break it | Don't be angry, I not broke it
מה אמרת לו? = What did you tell him? | What did you told him? | What did you say him? | What did you tell he?
היא לא אכלה כי היא לא הייתה רעבה = She didn't eat because she wasn't hungry | She didn't ate because she wasn't hungry | She didn't eat because she didn't be hungry | She didn't eat because she weren't hungry
מצאת את המפתחות שלך? = Did you find your keys? | Did you found your keys? | Did you find yours keys? | Do you found your keys?
עם מי הלכת לסרט? = Who did you go to the movie with? | Who did you went to the movie with? | Who you went to the movie with? | Who did you go to the movie with him?
לא היו לנו שיעורים ביום שישי = We didn't have lessons on Friday | We didn't had lessons on Friday | We didn't have lessons in Friday | We didn't have lesson on Friday
הם לא הבינו את המורה החדשה = They didn't understand the new teacher | They didn't understood the new teacher | They didn't understand the teacher new | They not understood the new teacher
באיזו שעה קמת הבוקר? = What time did you get up this morning? | What time did you got up this morning? | What time you got up this morning? | What time did you get up in this morning?
אחותך באה איתכם? = Did your sister come with you? | Did your sister came with you? | Did you sister come with you? | Did your sister come with your?
לא שתיתי הרבה מים = I didn't drink much water | I didn't drank much water | I didn't drink many water | I not drank much water
איפה שמת את התיק שלי? = Where did you put my bag? | Where did you putted my bag? | Where you put my bag? | Where did you put mine bag?
היה מבחן אתמול, למדת? = There was a test yesterday, did you study? | There was a test yesterday, did you studied? | There were a test yesterday, did you study? | It was a test yesterday, did you study?
הוא לא רצה לשחק איתנו = He didn't want to play with us | He didn't wanted to play with us | He didn't want to play with we | He didn't want play with us
מי כתב את זה? = Who wrote this? | Who did wrote this? | Who writed this? | Who did written this?
ההורים שלך ידעו על זה? = Did your parents know about it? | Did your parents knew about it? | Did your parents know on it? | Does your parents knew about it?
לא לקחנו את האוטובוס, הלכנו ברגל = We didn't take the bus, we walked | We didn't took the bus, we walked | We didn't take the bus, we walk | We not took the bus, we walked
מתי התחיל השיעור? = When did the lesson start? | When did the lesson started? | When the lesson started? | When did start the lesson?
היא לא נתנה לי את הספר שלה = She didn't give me her book | She didn't gave me her book | She didn't give I her book | She didn't give me hers book
אתה חייב לספר לי, מה קרה? = You must tell me, what happened? | You must tell me, what did happened? | You must to tell me, what happened? | You must tell me, what happen?
לא ישנו כי היה חם מאוד = We didn't sleep because it was very hot | We didn't slept because it was very hot | We didn't sleep because it were very hot | We didn't sleep because was very hot
--- C
// --- Did עם כל הגופים ---
אני אמרתי את זה? = Did I say that? | Did I said that? | Do I said that? | Was I say that?
הלכת לשם? = Did you go there? | Did you went there? | Do you went there? | Were you go there?
הוא הלך לשם? = Did he go there? | Did he went there? | Does he went there? | Did he goes there?
היא הלכה לשם? = Did she go there? | Did she went there? | Was she go there? | Did she goes there?
זה כאב? = Did it hurt? | Did it hurted? | Was it hurt? | Does it hurted?
שילמנו? = Did we pay? | Did we paid? | Do we paid? | Were we pay?
הלכתם ברגל? = Did you walk? | Did you walked? | Were you walk? | Do you walked?
הם הלכו לשם? = Did they go there? | Did they went there? | Do they went there? | Were they go there?
// --- didn't עם כל הגופים ---
לא ידעתי (בקיצור) = I didn't know | I didn't knew | I not knew | I don't knew # know
לא אמרת (בקיצור) = you didn't say | you didn't said | you not said | you don't said # say
הוא לא שמע (בקיצור) = he didn't hear | he didn't heard | he not heard | he doesn't heard # hear
היא לא שכחה (בקיצור) = she didn't forget | she didn't forgot | she not forgot | she doesn't forgot # forget
זה לא עזר (בקיצור) = it didn't help | it didn't helped | it not helped | it wasn't help # help
לא ניצחנו (בקיצור) = we didn't win | we didn't won | we not won | we weren't win # win
לא שאלתם (בקיצור) = you didn't ask | you didn't asked | you not asked | you weren't ask # ask
הם לא חיכו (בקיצור) = they didn't wait | they didn't waited | they not waited | they don't waited # wait
// --- הצורה המלאה: did not ---
לא הלכתי = I did not go | I did not went | I not did go | I do not went # go
היא לא ראתה = she did not see | she did not saw | she not did see | she does not saw # see
הם לא באו = they did not come | they did not came | they not did come | they do not came # come
// --- אחרי did: תמיד צורת הבסיס ---
כתבת לו? = Did you write to him? | Did you wrote to him? | Did you written to him? | Did you write to he?
הוא לקח את זה? = Did he take it? | Did he took it? | Did he taken it? | Does he took it?
היא מצאה את החתול? = Did she find the cat? | Did she found the cat? | Was she find the cat? | Did she finds the cat?
הם מכרו את הבית? = Did they sell the house? | Did they sold the house? | Were they sell the house? | Do they sold the house?
קראת את הספר הזה? = Did you read this book? | Did you readed this book? | Did you reads this book? | Were you read this book?
הוא שילם? = Did he pay? | Did he paid? | Does he paid? | Was he pay?
שמעתם את זה? = Did you hear that? | Did you heard that? | Do you heard that? | Were you hear that?
היא נפלה? = Did she fall? | Did she fell? | Was she fall? | Did she falls?
הם עזבו? = Did they leave? | Did they left? | Were they leave? | Do they left?
הבאת את הכדור? = Did you bring the ball? | Did you brought the ball? | Did you bought the ball? | Do you brought the ball?
הוא שבר את החלון? = Did he break the window? | Did he broke the window? | Did he broken the window? | Does he broke the window?
פגשת אותה? = Did you meet her? | Did you met her? | Did you meet she? | Were you meet her?
// --- משפטי שלילה ---
לא קניתי כלום = I didn't buy anything | I didn't bought anything | I didn't buy nothing | I not bought anything
הוא לא כתב לי = He didn't write to me | He didn't wrote to me | He not wrote to me | He didn't write to I
היא לא לקחה את הכסף = She didn't take the money | She didn't took the money | She not took the money | She doesn't took the money
לא שתינו את המיץ = We didn't drink the juice | We didn't drank the juice | We didn't drunk the juice | We not drank the juice
הם לא שיחקו איתי = They didn't play with me | They didn't played with me | They didn't play with I | They not played with me
לא סיפרת לי = You didn't tell me | You didn't told me | You didn't say me | You not told me
הוא לא לבש מעיל = He didn't wear a coat | He didn't wore a coat | He didn't wear coat | He not wore a coat
לא ישנתי אתמול בלילה = I didn't sleep last night | I didn't slept last night | I didn't sleep yesterday night | I not slept last night
// --- תשובות קצרות: כל הגופים ---
כן, אתה ניצחת (תשובה קצרה) = Yes, you did | Yes, you do | Yes, you were | Yes, you did won
לא, לא ראיתי (תשובה קצרה) = No, I didn't | No, I don't | No, I wasn't | No, I didn't saw
כן, הוא שילם (תשובה קצרה) = Yes, he did | Yes, he does | Yes, he was | Yes, he did paid
לא, היא לא ידעה (תשובה קצרה) = No, she didn't | No, she doesn't | No, she wasn't | No, she didn't knew
כן, אכלנו (תשובה קצרה) = Yes, we did | Yes, we do | Yes, we were | Yes, we did ate
לא, הם לא באו (תשובה קצרה) = No, they didn't | No, they don't | No, they weren't | No, they didn't came
כן, זה עזר (תשובה קצרה) = Yes, it did | Yes, it does | Yes, it was | Yes, it did helped
// --- מילות שאלה ---
לאן הם הלכו? = Where did they go? | Where did they went? | Where they went? | Where were they go?
מה היא אמרה? = What did she say? | What did she said? | What she said? | What did she says?
מתי הגעתם? = When did you arrive? | When did you arrived? | When you arrived? | When were you arrive?
למה עזבת? = Why did you leave? | Why did you left? | Why you left? | Why were you leave?
איך הוא ידע? = How did he know? | How did he knew? | How he knew? | How does he knew?
מה ראית שם? = What did you see there? | What did you saw there? | What you saw there? | What did you seen there?
איפה הם גרו? = Where did they live? | Where did they lived? | Where they lived? | Where were they live?
מתי זה התחיל? = When did it start? | When did it started? | When it started? | When was it start?
כמה שילמת? = How much did you pay? | How much did you paid? | How much you paid? | How many did you pay?
איזה ספר קראת? = Which book did you read? | Which book did you readed? | Which book you read? | Which book did you reads?
כמה אנשים ראית? = How many people did you see? | How many people did you saw? | How much people did you see? | How many people you saw?
// --- was / were או did? ---
היא הייתה בבית? = Was she at home? | Did she be at home? | Did she was at home? | Were she at home?
הם לא היו רעבים = They weren't hungry | They didn't be hungry | They didn't were hungry | They wasn't hungry
למה איחרת? = Why were you late? | Why did you late? | Why did you were late? | Why was you late?
היה לך כיף? = Did you have fun? | Were you have fun? | Did you had fun? | Was you fun?
=== en-future | עתיד: will ו־going to | The future: will and going to
--- A
// --- will + הפועל ---
אני אלך (will) = I will go | I will to go | I will going | I will goes
אתה תבוא (will) = you will come | you will to come | you will comes | you wills come
הוא יעזור (will) = he will help | he wills help | he will helps | he will to help
היא תדע (will) = she will know | she will knows | she wills know | she will to know
אנחנו ננצח (will) = we will win | we will to win | we will winning | we will won
הם יחכו (will) = they will wait | they will to wait | they will waits | they will waited
// --- בקיצור: 'll ו-won't ---
אני אלך (בקיצור) = I'll go | I'll to go | I'll going | I'm will go
היא תבוא (בקיצור) = she'll come | she'll comes | she'll to come | she's will come
הם יעזרו (בקיצור) = they'll help | they'll helps | they'll to help | they're will help
אני לא אלך (בקיצור) = I won't go | I willn't go | I won't to go | I don't will go
הוא לא יבוא (בקיצור) = he won't come | he willn't come | he won't comes | he doesn't will come
אנחנו לא נשכח (בקיצור) = we won't forget | we willn't forget | we won't to forget | we don't will forget
הם לא יבואו (will) = they will not come | they not will come | they will not to come | they will don't come
// --- שאלות עם will ---
אתה תבוא? = Will you come? | Do you will come? | Will you to come? | Will you comes?
הוא יעזור לנו? = Will he help us? | Does he will help us? | Will he helps us? | Will he to help us?
יירד גשם מחר? = Will it rain tomorrow? | Does it will rain tomorrow? | Will it rains tomorrow? | Will it raining tomorrow?
מתי תחזרו? = When will you come back? | When you will come back? | When will you to come back? | When do you will come back?
// --- משפטים עם will ---
אני אתקשר אליך מחר = I will call you tomorrow | I will to call you tomorrow | I will call to you tomorrow | I will called you tomorrow
אני אעזור לך = I'll help you | I'll to help you | I'll helping you | I'll helps you
היא תהיה כאן בחמש = She will be here at five | She will is here at five | She will here at five | She will be here in five
אני חושב שהוא ינצח = I think he will win | I think he wills win | I think he will wins | I think he will to win || אני חושבת שהוא ינצח =
לא נאחר = We won't be late | We won't late | We willn't be late | We won't to be late
מחר יהיה חם = It will be hot tomorrow | It will hot tomorrow | It will is hot tomorrow | Will be hot tomorrow
הם לא יבואו למסיבה = They won't come to the party | They won't to come to the party | They don't will come to the party | They won't came to the party
אני בטוח שתאהב את זה = I'm sure you will love it | I'm sure you will to love it | I'm sure you will loving it | I'm sure you wills love it || אני בטוחה שתאהב את זה =
אני אהיה בן 13 בשנה הבאה = I will be 13 next year | I will 13 next year | I will be 13 in next year | I will have 13 next year || אני אהיה בת 13 בשנה הבאה =
// --- am / is / are + going to + הפועל ---
אני אשחק (going to) = I am going to play | I going to play | I am going play | I am go to play
אתה תלמד (going to) = you are going to study | you going to study | you is going to study | you are going study
הוא יקנה (going to) = he is going to buy | he going to buy | he are going to buy | he is going to buys
היא תבקר (going to) = she is going to visit | she going to visit | she is going visit | she is go to visit
אנחנו ניסע (going to) = we are going to travel | we going to travel | we is going to travel | we are going to traveling
הם יבנו (going to) = they are going to build | they going to build | they is going to build | they are going build
אני לא אלך (going to) = I'm not going to go | I not going to go | I don't going to go | I'm not going go
הוא לא ישחק (going to) = he isn't going to play | he doesn't going to play | he not going to play | he isn't going play
הם לא יבואו (going to) = they aren't going to come | they don't going to come | they not going to come | they isn't going to come
// --- משפטים עם going to ---
אני הולך לבקר את סבתא מחר = I'm going to visit Grandma tomorrow | I going to visit Grandma tomorrow | I'm going visit Grandma tomorrow | I'm go to visit Grandma tomorrow || אני הולכת לבקר את סבתא מחר =
הוא הולך לקנות אופניים חדשים = He is going to buy a new bike | He going to buy a new bike | He is going buy a new bike | He are going to buy a new bike
אנחנו הולכים לראות סרט הערב = We are going to watch a movie tonight | We going to watch a movie tonight | We are going watch a movie tonight | We is going to watch a movie tonight || אנחנו הולכות לראות סרט הערב =
הולך לרדת גשם = It is going to rain | It going to rain | It is going rain | It is go to rain
היא לא הולכת לבוא = She isn't going to come | She doesn't going to come | She not going to come | She isn't going come
אתה הולך לספר לו? = Are you going to tell him? | Do you going to tell him? | Are you go to tell him? | Are you going tell him?
מה אתה הולך לעשות מחר? = What are you going to do tomorrow? | What you are going to do tomorrow? | What do you going to do tomorrow? | What are you going do tomorrow?
הם הולכים לעבור לחיפה = They are going to move to Haifa | They going to move to Haifa | They are going move to Haifa | They is going to move to Haifa
מתי היא הולכת להגיע? = When is she going to arrive? | When she is going to arrive? | When does she going to arrive? | When is she going arrive?
// --- מילות זמן לעתיד ---
מחר = tomorrow | yesterday | today | tonight
בשבוע הבא = next week | last week | in next week | week next
הערב / הלילה = tonight | this night | today night | last night
בעוד יומיים = in two days | two days ago | on two days | at two days
בקרוב = soon | early | ago | already
בשנה הבאה = next year | last year | in next year | year next
ניפגש בשבוע הבא = We will meet next week | We will meet in next week | We will meet last week | We will to meet next week
--- B
אני אתן לך את הספר מחר = I will give you the book tomorrow | I will give your the book tomorrow | I will to give you the book tomorrow | I will gave you the book tomorrow
לא הלכנו אתמול, אז נלך מחר = We didn't go yesterday, we'll go tomorrow | We didn't went yesterday, we'll go tomorrow | We didn't go yesterday, we'll to go tomorrow | We didn't go yesterday, we'll went tomorrow
אל תדאג, אני אעזור לך = Don't worry, I will help you | Don't worry, I will to help you | Don't worry, I will helping you | Not worry, I will help you
היא הולכת לקנות הרבה מתנות = She is going to buy a lot of presents | She going to buy a lot of presents | She is going to buy much presents | She is going buy a lot of presents
יהיו הרבה אנשים במסיבה = There will be a lot of people at the party | There will a lot of people at the party | There will be much people at the party | It will be a lot of people at the party
אתמול היה קר, מחר יהיה חם = Yesterday was cold, tomorrow will be hot | Yesterday was cold, tomorrow will hot | Yesterday were cold, tomorrow will be hot | Yesterday was cold, tomorrow will is hot
אני חושב שהם יאהבו אותנו = I think they will like us | I think they will like we | I think they will likes us | I think they will to like us || אני חושבת שהם יאהבו אותנו =
אתה הולך לאכול את זה? = Are you going to eat that? | Do you going to eat that? | Are you going eat that? | Are you going to eating that?
אנחנו הולכים לבקר את הדודה שלנו בשבת = We are going to visit our aunt on Saturday | We going to visit our aunt on Saturday | We are going to visit our aunt in Saturday | We are going to visit us aunt on Saturday || אנחנו הולכות לבקר את הדודה שלנו בשבת =
כמה זמן תהיה שם? = How long will you be there? | How long you will be there? | How long will you there? | How long do you will be there?
הוא לא יכול לבוא היום, הוא יבוא מחר = He can't come today, he will come tomorrow | He can't come today, he will comes tomorrow | He can't to come today, he will come tomorrow | He can't come today, he will came tomorrow
איפה תגורו בשנה הבאה? = Where will you live next year? | Where you will live next year? | Where will you live in next year? | Where will you to live next year?
אני לא הולך לספר להם = I'm not going to tell them | I'm not going to tell they | I don't going to tell them | I'm not going to say them || אני לא הולכת לספר להם =
המבחן יהיה קשה, אנחנו חייבים ללמוד = The test will be hard, we must study | The test will hard, we must study | The test will be hard, we must to study | The test will is hard, we must study || המבחן יהיה קשה, אנחנו חייבות ללמוד =
מי יביא את העוגה? = Who will bring the cake? | Who will brings the cake? | Who will to bring the cake? | Who does will bring the cake?
היא תהיה מורה טובה = She will be a good teacher | She will a good teacher | She will be good teacher | She will is a good teacher
קניתי כרטיסים, אנחנו הולכים לראות את המשחק = I bought tickets, we're going to see the game | I buyed tickets, we're going to see the game | I bought tickets, we going to see the game | I bought tickets, we're going see the game || קניתי כרטיסים, אנחנו הולכות לראות את המשחק =
אתה תהיה בבית בשמונה? = Will you be at home at eight? | Will you at home at eight? | Do you will be at home at eight? | Will you be at home in eight?
הילדים שלהם לא יהיו שם = Their children won't be there | There children won't be there | Their childs won't be there | Their children won't there
בואו נחכה, האוטובוס יגיע בקרוב = Let's wait, the bus will arrive soon | Let's wait, the bus will arrives soon | Let's waiting, the bus will arrive soon | Let's wait, the bus will to arrive soon
מה נאכל הערב? = What will we eat tonight? | What we will eat tonight? | What will we eat this night? | What will we to eat tonight?
הוא הולך ללמוד אנגלית בלונדון = He is going to study English in London | He going to study English in London | He is going to studies English in London | He is go to study English in London
אני לא אשכח אותך = I won't forget you | I willn't forget you | I won't forgot you | I don't will forget you
מתי אתם הולכים לנקות את החדר שלכם? = When are you going to clean your room? | When you are going to clean your room? | When do you going to clean your room? | When are you going to clean you room?
יש לי מבחן מחר, אז אני אלמד הערב = I have a test tomorrow, I'll study tonight | I have a test tomorrow, I'll to study tonight | I have a test tomorrow, I'll studied tonight | I has a test tomorrow, I'll study tonight
--- C
// --- will עם כל הגופים ---
אני אהיה (will) = I will be | I will am | I will to be | I will being
אתה תהיה (will) = you will be | you will are | you will to be | you wills be
הוא יהיה (will) = he will be | he will is | he wills be | he will to be
היא תהיה (will) = she will be | she will is | she will been | she wills be
זה יהיה (will) = it will be | it will is | it wills be | it will to be
אנחנו נהיה (will) = we will be | we will are | we will to be | we will being
הם יהיו (will) = they will be | they will are | they wills be | they will been
// --- 'll ---
אתה תראה (בקיצור) = you'll see | you'll sees | you'll to see | you're will see
הוא יבוא (בקיצור) = he'll come | he'll comes | he'll to come | he's will come
זה יעבוד (בקיצור) = it'll work | it'll works | it'll to work | it's will work
אנחנו נעזור (בקיצור) = we'll help | we'll helps | we'll to help | we're will help
// --- won't / will not ---
אתה לא תאחר (בקיצור) = you won't be late | you won't late | you willn't be late | you won't to be late
היא לא תדע (בקיצור) = she won't know | she won't knows | she willn't know | she doesn't will know
זה לא יכאב (בקיצור) = it won't hurt | it won't hurts | it willn't hurt | it doesn't will hurt
הם לא ישכחו (בקיצור) = they won't forget | they won't forgot | they willn't forget | they don't will forget
אני לא אבוא (will) = I will not come | I not will come | I will not to come | I will don't come
היא לא תלך (will) = she will not go | she not will go | she will not goes | she will doesn't go
// --- שאלות עם will ---
אני אנצח? = Will I win? | Do I will win? | Will I to win? | Will I wins?
היא תבוא? = Will she come? | Does she will come? | Will she comes? | Will she to come?
זה יעבוד? = Will it work? | Does it will work? | Will it works? | Will it working?
אנחנו ניפגש שוב? = Will we meet again? | Do we will meet again? | Will we to meet again? | Will we met again?
הם יהיו שם? = Will they be there? | Will they there? | Do they will be there? | Will they are there?
תעזרו לנו? = Will you help us? | Do you will help us? | Will you help we? | Will you to help us?
איפה תהיה? = Where will you be? | Where you will be? | Where will you? | Where do you will be?
מה הוא יגיד? = What will he say? | What he will say? | What will he says? | What does he will say?
מי ינצח? = Who will win? | Who will wins? | Who wills win? | Who does will win?
// --- תשובות קצרות ---
כן, אני אבוא (will, תשובה קצרה) = Yes, I will | Yes, I'll | Yes, I will to | Yes, I wills
לא, הוא לא יבוא (will, תשובה קצרה) = No, he won't | No, he willn't | No, he not will | No, he won't to
כן, הם יבואו (will, תשובה קצרה) = Yes, they will | Yes, they'll | Yes, they wills | Yes, they will to
// --- going to עם כל הגופים ---
אני אכתוב (going to) = I am going to write | I going to write | I is going to write | I am going write
אתה תשחק (going to) = you are going to play | you going to play | you is going to play | you are go to play
הוא ילמד (going to) = he is going to study | he going to study | he are going to study | he is going to studies
היא תשיר (going to) = she is going to sing | she going to sing | she are going to sing | she is going sing
זה יקרה (going to) = it is going to happen | it going to happen | it is going to happens | it are going to happen
אנחנו נרקוד (going to) = we are going to dance | we going to dance | we is going to dance | we are going dance
הם ישחו (going to) = they are going to swim | they going to swim | they is going to swim | they are going to swimming
// --- going to בשלילה ---
אתה לא תנצח (going to) = you aren't going to win | you don't going to win | you not going to win | you isn't going to win
היא לא תעזור (going to) = she isn't going to help | she doesn't going to help | she not going to help | she aren't going to help
אנחנו לא נחכה (going to) = we aren't going to wait | we don't going to wait | we not going to wait | we isn't going to wait
זה לא יעבוד (going to) = it isn't going to work | it doesn't going to work | it not going to work | it isn't going work
// --- going to בשאלה ---
אני הולך לנצח? = Am I going to win? | Do I going to win? | Is I going to win? | Am I going win? || אני הולכת לנצח? =
הוא הולך לעזור? = Is he going to help? | Does he going to help? | Are he going to help? | Is he going help?
היא הולכת לשיר? = Is she going to sing? | Does she going to sing? | Is she going sing? | Is she go to sing?
אנחנו הולכים להפסיד? = Are we going to lose? | Do we going to lose? | Is we going to lose? | Are we going lose? || אנחנו הולכות להפסיד? =
הם הולכים לבוא? = Are they going to come? | Do they going to come? | Is they going to come? | Are they going come?
איפה אתם הולכים לגור? = Where are you going to live? | Where you are going to live? | Where do you going to live? | Where are you going live?
מה היא הולכת ללבוש? = What is she going to wear? | What she is going to wear? | What does she going to wear? | What is she going wear?
מתי הם הולכים להתחיל? = When are they going to start? | When they are going to start? | When do they going to start? | When is they going to start?
// --- עם מילות זמן ---
אני אראה אותך מחר = I will see you tomorrow | I will see you yesterday | I will saw you tomorrow | I will to see you tomorrow
הוא יחזור בעוד יומיים = He will be back in two days | He will be back two days ago | He will be back on two days | He will back in two days
היא תתקשר הערב = She will call tonight | She will call this night | She will calls tonight | She will call last night
נתחיל בקרוב = We will start soon | We will to start soon | We will starting soon | We will starts soon
הם יבואו בשבוע הבא = They will come next week | They will come in next week | They will come last week | They will came next week
אנחנו הולכים לטוס בחודש הבא = We are going to fly next month | We are going to fly in next month | We going to fly next month | We are going fly next month || אנחנו הולכות לטוס בחודש הבא =
אני הולך להתחיל ביום ראשון = I'm going to start on Sunday | I'm going to start in Sunday | I going to start on Sunday | I'm going start on Sunday || אני הולכת להתחיל ביום ראשון =
יהיה כיף בשנה הבאה = It will be fun next year | It will fun next year | It will be fun in next year | It will is fun next year

=== en-comparison | השוואה: bigger, the biggest, more than | Comparing: bigger, the biggest, more than
--- A
// --- תואר קצר + er ---
גבוה יותר = taller | more tall | tallest | more taller # tall
קטן יותר = smaller | more small | smallest | smaler # small
מהיר יותר = faster | more fast | fastest | fastter # fast
זול יותר = cheaper | more cheap | cheapper | cheapest # cheap
צעיר יותר = younger | more young | youngest | youngger # young
מבוגר יותר = older | more old | oldder | oldest # old
// --- איות: bigger, nicer, happier ---
גדול יותר = bigger | biger | more big | biggest # big
חם יותר = hotter | hoter | more hot | hottest # hot
נחמד יותר = nicer | niceer | more nice | nicest # nice
שמח יותר = happier | happyer | more happy | happiest # happy
קל יותר = easier | easyer | more easy | easiest # easy
// --- more + תואר ארוך ---
יקר יותר = more expensive | expensiver | most expensive | more expensiver # expensive
יפה יותר = more beautiful | beautifuller | most beautiful | more beautifuller # beautiful
מעניין יותר = more interesting | interestinger | most interesting | more interestinger # interesting
// --- יוצאי דופן: better, worse, farther ---
טוב יותר = better | gooder | more good | best # good
גרוע יותר = worse | badder | more bad | worst # bad
רחוק יותר = farther | farer | more far | farthest # far
// --- הכי: the biggest, the most ---
הכי גדול = the biggest | the most big | the bigest | the bigger # big
הכי קטן = the smallest | the most small | the smalest | the smaller # small
הכי שמח = the happiest | the happyest | the most happy | the happier # happy
הכי יקר = the most expensive | the expensivest | the more expensive | the most expensivest # expensive
הכי מעניין = the most interesting | the interestingest | the more interesting | the most interestingest # interesting
הכי טוב = the best | the goodest | the most good | the better # good
הכי גרוע = the worst | the baddest | the most bad | the worse # bad
// --- than ---
הוא גבוה ממני = He is taller than me | He is taller then me | He is more tall than me | He is taller from me
הכלב גדול יותר מהחתול = The dog is bigger than the cat | The dog is biger than the cat | The dog is bigger from the cat | The dog is more big than the cat
היום חם יותר מאתמול = Today is hotter than yesterday | Today is hoter than yesterday | Today is hotter then yesterday | Today is more hot than yesterday
הספר מעניין יותר מהסרט = The book is more interesting than the movie | The book is interestinger than the movie | The book is more interesting then the movie | The book is most interesting than the movie
אחותי צעירה ממני = My sister is younger than me | My sister is more young than me | My sister is younger that me | My sister is youngest than me
המבחן הזה קל יותר = This test is easier | This test is easyer | This test is more easy | This test is more easier
הפיצה טובה יותר מהסלט = The pizza is better than the salad | The pizza is gooder than the salad | The pizza is more good than the salad | The pizza is better then the salad
מזג האוויר גרוע יותר היום = The weather is worse today | The weather is worser today | The weather is more bad today | The weather is badder today
הבית שלנו ישן יותר משלכם = Our house is older than yours | Our house is more old than yours | Our house is older then yours | Our house is oldest than yours
יש משהו זול יותר? = Is there anything cheaper? | Is there anything more cheap? | Is there anything cheapest? | Is there anything cheapper?
הטלפון הזה יקר יותר = This phone is more expensive | This phone is expensiver | This phone is most expensive | This phone is more expensiver
// --- the …-est, the most … ---
הוא הכי גבוה בכיתה = He is the tallest in the class | He is the most tall in the class | He is the taller in the class | He is the most tallest in the class
זה הסרט הכי טוב = This is the best movie | This is the goodest movie | This is the most good movie | This is the better movie
זה היום הכי גרוע = This is the worst day | This is the baddest day | This is the worse day | This is the most bad day
היא הילדה הכי חכמה בכיתה = She is the smartest girl in the class | She is the most smart girl in the class | She is the smarter girl in the class | She is the girl smartest in the class
זה המקום הכי יפה בעיר = It is the most beautiful place in town | It is the beautifullest place in town | It is the more beautiful place in town | It is most beautiful place in town
מי הכי מהיר? = Who is the fastest? | Who is the most fast? | Who the fastest? | Who is the most fastest?
זה השיעור הכי מעניין = This is the most interesting lesson | This is the interestingest lesson | This is the more interesting lesson | This is most interesting lesson
// --- as … as ---
אני גבוה כמוך = I am as tall as you | I am as tall like you | I am tall as you | I am as taller as you || אני גבוהה כמוך =
הוא לא חזק כמו אחיו = He is not as strong as his brother | He is not as strong like his brother | He is not strong as his brother | He is not as stronger as his brother
החתול מהיר כמו הכלב = The cat is as fast as the dog | The cat is as fast than the dog | The cat is as faster as the dog | The cat is so fast like the dog
הסרט לא טוב כמו הספר = The movie is not as good as the book | The movie is not as good like the book | The movie is not as better as the book | The movie is not as good than the book
// --- less, more, the most ---
יש לי פחות זמן ממך = I have less time than you | I have littler time than you | I have less time then you | I have more little time than you
יש לו יותר ספרים ממני = He has more books than me | He has more books then me | He has many books than me | He has most books than me
למי יש הכי הרבה נקודות? = Who has the most points? | Who has the more points? | Who has the many points? | Who has the most of points?
--- B
האם אתה גבוה יותר מאבא שלך? = Are you taller than your dad? | Do you taller than your dad? | Are you more tall than your dad? | Are you taller then your dad?
אתמול היה קר יותר מהיום = Yesterday was colder than today | Yesterday is colder than today | Yesterday was more cold than today | Yesterday was colder then today
מחר יהיה חם יותר = Tomorrow will be hotter | Tomorrow will hotter | Tomorrow will be more hot | Tomorrow will be hoter
היא רצה מהר יותר ממני = She runs faster than me | She run faster than me | She runs more fast than me | She runs faster then me
אני חושב שזה הסרט הכי טוב = I think it is the best movie | I think it is the goodest movie | I thinks it is the best movie | I think it the best movie || אני חושבת שזה הסרט הכי טוב =
אין לי אח גדול יותר = I don't have an older brother | I don't have a more old brother | I doesn't have an older brother | I don't have a older brother
הכלב שלנו גדול יותר משלהם = Our dog is bigger than theirs | Our dog is bigger than their | Our dog is biger than theirs | Our dog bigger than theirs
קנינו את העוגה הכי זולה = We bought the cheapest cake | We buyed the cheapest cake | We bought the most cheap cake | We bought the cheappest cake
מי הילד הכי צעיר במשפחה שלך? = Who is the youngest child in your family? | Who is the most young child in your family? | Who the youngest child in your family? | Who is the youngest child in you family?
אתה צריך לאכול אוכל בריא יותר = You should eat healthier food | You should to eat healthier food | You should eat healthyer food | You should eating healthier food
יש יותר ילדים בכיתה שלנו = There are more children in our class | There is more children in our class | There are more childs in our class | There are most children in our class
האוטובוס היה איטי יותר מהרכבת = The bus was slower than the train | The bus were slower than the train | The bus was more slow than the train | The bus was slower then the train
זה היה היום הכי שמח בחיי = It was the happiest day of my life | It was the happyest day of my life | It were the happiest day of my life | It was the most happy day of my life
האם המבחן היה קשה יותר? = Was the test harder? | Did the test harder? | Was the test more hard? | Were the test harder?
היא לא יכולה לרוץ מהר כמוני = She can't run as fast as me | She can't runs as fast as me | She can't run as fast like me | She can't run as faster as me
העיר הזאת גדולה יותר מהכפר שלנו = This city is bigger than our village | These city is bigger than our village | This city is more big than our village | This city is bigger from our village
לא ראיתי סרט טוב יותר = I didn't see a better movie | I didn't saw a better movie | I didn't see a gooder movie | I didn't see a more better movie
איזו חיה היא הכי מהירה? = Which animal is the fastest? | Which animal is the most fast? | Which animal the fastest? | Which animals is the fastest?
אני רוצה נעליים גדולות יותר = I want bigger shoes | I want more big shoes | I want shoes bigger | I wants bigger shoes
אחי אוכל יותר ממני = My brother eats more than me | My brother eat more than me | My brother eats more then me | My brother eats most than me
אנחנו נגיע מוקדם יותר מחר = We will arrive earlier tomorrow | We will arrive more early tomorrow | We will arrives earlier tomorrow | We will arrive earlyer tomorrow
החתולים שלה קטנים יותר משלי = Her cats are smaller than mine | Her cats is smaller than mine | Her cats are smaller than my | Her cats are smaler than mine
אל תיקח את התיק הכבד יותר = Don't take the heavier bag | Don't take the heavyer bag | Don't take the more heavy bag | Not take the heavier bag
זאת הפיצה הכי טובה בעיר = This is the best pizza in town | This is the goodest pizza in town | This is best pizza in town | This is the most good pizza in town
היא מבוגרת מאחיה בשנתיים = She is two years older than her brother | She is two years older then her brother | She is two years more old than her brother | She has two years more than her brother
הם גרים רחוק יותר מאיתנו = They live farther than us | They lives farther than us | They live more far than us | They live farer than us
--- C
// --- הכי: עוד תארים ---
הכי גבוה = the tallest | the most tall | the talest | the most tallest # tall
הכי מהיר = the fastest | the most fast | the fasttest | the most fastest # fast
הכי זול = the cheapest | the most cheap | the cheappest | the most cheapest # cheap
הכי צעיר = the youngest | the most young | the younggest | the most youngest # young
הכי מבוגר = the oldest | the most old | the olddest | the most oldest # old
הכי חם = the hottest | the hotest | the most hot | the most hottest # hot
הכי נחמד = the nicest | the niceest | the most nice | the most nicest # nice
הכי קל = the easiest | the easyest | the most easy | the most easiest # easy
הכי יפה = the most beautiful | the beautifullest | the more beautiful | the most beautifullest # beautiful
הכי רחוק = the farthest | the farest | the most far | the fardest # far
// --- תואר קצר: er, est ---
ארוך יותר = longer | more long | longger | longest # long
הכי ארוך = the longest | the most long | the longgest | the most longest # long
קצר יותר = shorter | more short | shortter | shortest # short
הכי קצר = the shortest | the most short | the shorttest | the most shortest # short
קר יותר = colder | more cold | coldder | coldest # cold
הכי קר = the coldest | the most cold | the colddest | the most coldest # cold
חזק יותר = stronger | more strong | strongger | strongest # strong
הכי חזק = the strongest | the most strong | the stronggest | the most strongest # strong
// --- אות כפולה: thinner, sadder ---
רזה יותר = thinner | thiner | more thin | thinnest # thin
הכי רזה = the thinnest | the thinest | the most thin | the most thinnest # thin
עצוב יותר = sadder | sader | more sad | saddest # sad
הכי עצוב = the saddest | the sadest | the most sad | the most saddest # sad
// --- e בסוף: later ---
מאוחר יותר = later | lateer | more late | latter # late
הכי מאוחר = the latest | the most late | the lattest | the lateest # late
// --- y בסוף: heavier, funnier ---
כבד יותר = heavier | heavyer | more heavy | heaviest # heavy
הכי כבד = the heaviest | the heavyest | the most heavy | the most heaviest # heavy
מצחיק יותר = funnier | funnyer | more funny | funier # funny
הכי מצחיק = the funniest | the funnyest | the most funny | the funiest # funny
עסוק יותר = busier | busyer | more busy | busiest # busy
הכי עסוק = the busiest | the busyest | the most busy | the most busiest # busy
מלוכלך יותר = dirtier | dirtyer | more dirty | dirtiest # dirty
הכי מלוכלך = the dirtiest | the dirtyest | the most dirty | the most dirtiest # dirty
// --- תואר ארוך: more, the most ---
קשה יותר = more difficult | difficulter | most difficult | more difficulter # difficult
הכי קשה = the most difficult | the difficultest | the more difficult | the most difficultest # difficult
חשוב יותר = more important | importanter | most important | more importanter # important
הכי חשוב = the most important | the importantest | the more important | the most importantest # important
מסוכן יותר = more dangerous | dangerouser | most dangerous | more dangerouser # dangerous
הכי מסוכן = the most dangerous | the dangerousest | the more dangerous | the most dangerousest # dangerous
מפורסם יותר = more famous | famouser | most famous | more famouser # famous
הכי מפורסם = the most famous | the famousest | the more famous | the most famousest # famous
משעמם יותר = more boring | boringer | most boring | more bored # boring
הכי משעמם = the most boring | the boringest | the more boring | the most bored # boring
// --- יוצאי דופן: less, more ---
פחות = less | littler | more little | least # little
הכי פחות = the least | the less | the littlest | the most little # little
יותר = more | manyer | most | more many # many
הכי הרבה = the most | the more | the manyest | the most many # many
// --- than עם כל הגופים ---
אני גבוה יותר מאחי = I am taller than my brother | I am taller then my brother | I am more tall than my brother | I taller than my brother || אני גבוהה יותר מאחי =
אתה מהיר ממני = You are faster than me | You are faster from me | You are more fast than me | You is faster than me
היא מבוגרת ממנו = She is older than him | She is older then him | She is older from him | She is more old than him
אנחנו חזקים יותר מהם = We are stronger than them | We are stronger then them | We are more strong than them | We is stronger than them || אנחנו חזקות יותר מהם =
הם עסוקים יותר מאיתנו = They are busier than us | They are busyer than us | They are more busy than us | They are busier then us
השאלה הזאת הכי קשה = This question is the most difficult | This question is the difficultest | This question is the more difficult | This question is the most difficultest
// --- as … as, not as … as ---
הוא לא גבוה כמוני = He is not as tall as me | He is not as tall like me | He is not as taller as me | He is not tall as me
את מהירה כמוה = You are as fast as her | You are as fast like her | You are as faster as her | You are so fast as her
הם לא עשירים כמונו = They are not as rich as us | They are not as rich like us | They are not as richer as us | They are not rich as us
הסרט הזה משעמם כמו הראשון = This movie is as boring as the first one | This movie is as boring like the first one | This movie is as boring than the first one | This movie is as more boring as the first one
היום קר כמו אתמול = Today is as cold as yesterday | Today is as cold like yesterday | Today is as colder as yesterday | Today is as cold than yesterday
הכיסא לא נוח כמו הספה = The chair is not as comfortable as the sofa | The chair is not as comfortable like the sofa | The chair is not as comfortabler as the sofa | The chair is not as comfortable than the sofa

=== en-adverbs | תוארי פועל: quickly, well, always, never | Adverbs: quickly, well, always, never
--- A
// --- תואר + ly ---
במהירות = quickly | quickley | quicky | quicklly # quick
לאט = slowly | slowy | slowley | slowlly # slow
בזהירות = carefully | careful | carefuly | carefull # careful
בשקט = quietly | quiet | quitely | quietlly # quiet
בעצב = sadly | sad | saddly | sadily # sad
בנימוס = politely | polite | politly | politelly # polite
בצורה יפה = beautifully | beautiful | beautifuly | beautyly # beautiful
// --- y בסוף: happily, easily ---
בשמחה = happily | happy | happyly | happly # happy
בקלות = easily | easy | easyly | easly # easy
בכעס = angrily | angry | angryly | angerly # angry
// --- יוצאי דופן: well, fast, hard, late, early ---
טוב (איך הוא שר?) = well | good | goodly | welly # good
מהר = fast | fastly | fastely | fastlly # fast
קשה (איך הוא עובד?) = hard | hardly | hardy | hardily # hard
מאוחר (מתי הוא הגיע?) = late | lately | latly | lateley # late
מוקדם = early | earlily | earlly | earley # early
// --- תואר או תואר פועל? ---
הוא רץ מהר = He runs fast | He runs fastly | He run fast | He is runs fast
היא שרה יפה = She sings beautifully | She sings beautiful | She sing beautifully | She sings beautifuly
הוא מדבר אנגלית טוב = He speaks English well | He speaks English good | He speaks well English | He speak English well
הם עובדים קשה = They work hard | They work hardly | They works hard | They hard work
תדבר בשקט, בבקשה = Speak quietly, please | Speak quiet, please | Speak quitely, please | Speak in quiet, please
היא נוהגת בזהירות = She drives carefully | She drives careful | She drive carefully | She drives carefuly
הוא נהג זהיר = He is a careful driver | He is a carefully driver | He is careful driver | He is a driver careful
היא זמרת טובה = She is a good singer | She is a well singer | She is good singer | She is a singer good
הוא הולך לאט = He walks slowly | He walks slowy | He walk slowly | He is walk slowly
הילדים משחקים בשמחה (עכשיו) = The children are playing happily | The children are playing happy | The children is playing happily | The children playing happily
פתרתי את התרגיל בקלות = I solved the exercise easily | I solved the exercise easy | I solved easily the exercise | I solved the exercise easyly
זה היה מבחן קל = It was an easy test | It was an easily test | It was a easy test | It was easy test
הוא עונה בנימוס = He answers politely | He answers polite | He answer politely | He answers politly
הקבוצה שיחקה גרוע = The team played badly | The team played bad | The team plaied badly | The team played badlly
היא ילדה שקטה = She is a quiet girl | She is a quietly girl | She is quiet girl | She is a girl quiet
הגענו מאוחר = We arrived late | We arrived lately | We arrived latly | We did arrived late
תקשיבו היטב = Listen carefully | Listen careful | Listen carefuly | Listening carefully
הוא יודע לשחות טוב מאוד = He can swim very well | He can swim very good | He can swims very well | He cans swim very well
// --- כמה פעמים? always, usually, often, sometimes, never ---
תמיד = always | never | already | also
בדרך כלל = usually | usual | always | sometimes
לעיתים קרובות = often | never | sometimes | always
לפעמים = sometimes | sometime | always | never
אף פעם = never | ever | always | often
כמעט אף פעם = hardly ever | hardly never | almost ever | never ever
// --- מקום המילה במשפט ---
אני תמיד אוכל ארוחת בוקר = I always eat breakfast | I eat always breakfast | Always I eat breakfast | I am always eat breakfast || אני תמיד אוכלת ארוחת בוקר =
הוא אף פעם לא מאחר = He is never late | He never is late | He isn't never late | He never late
היא אף פעם לא אוכלת בשר = She never eats meat | She never eat meat | She doesn't never eat meat | She eats never meat
אנחנו בדרך כלל הולכים ברגל לבית הספר = We usually walk to school | We usually walks to school | We are usually walk to school | We usually walking to school || אנחנו בדרך כלל הולכות ברגל לבית הספר =
הם לעיתים קרובות משחקים כדורגל = They often play soccer | They often plays soccer | They play often soccer | They are often play soccer
לפעמים אני שוכח את המפתחות = I sometimes forget my keys | I sometimes forgets my keys | I forget sometimes my keys | I am sometimes forget my keys || לפעמים אני שוכחת את המפתחות =
אתה תמיד עייף = You are always tired | You always are tired | You always tired | You is always tired
האם אתה תמיד מאחר? = Are you always late? | Do you always late? | Are always you late? | Is you always late?
הוא כמעט אף פעם לא צוחק = He hardly ever laughs | He hardly never laughs | He hardly ever laugh | He doesn't hardly ever laugh
היא תמיד שמחה = She is always happy | She always is happy | She always happy | She is always happily
--- B
אתמול הוא נהג מהר מדי = Yesterday he drove too fast | Yesterday he drove too fastly | Yesterday he drived too fast | Yesterday he drove to fast
היא תמיד עושה שיעורי בית בערב = She always does her homework in the evening | She always do her homework in the evening | She does always her homework in the evening | She always does her homework at the evening
אנחנו אף פעם לא הולכים לבית הספר בשבת = We never go to school on Saturday | We never go to school in Saturday | We don't never go to school on Saturday | We go never to school on Saturday || אנחנו אף פעם לא הולכות לבית הספר בשבת =
האם אתה בדרך כלל אוכל ארוחת בוקר? = Do you usually eat breakfast? | Are you usually eat breakfast? | Do you usually eats breakfast? | Does you usually eat breakfast?
הוא לא מדבר ברור = He doesn't speak clearly | He doesn't speak clear | He don't speak clearly | He doesn't speaks clearly
אתה חייב לנהוג בזהירות = You must drive carefully | You must drive careful | You must to drive carefully | You must driving carefully
הוא רץ הכי מהר בכיתה = He runs the fastest in the class | He runs the most fast in the class | He run the fastest in the class | He runs the fastly in the class
הם שיחקו טוב מאוד אתמול = They played very well yesterday | They played very good yesterday | They plaied very well yesterday | They play very well yesterday
אני אף פעם לא שותה קפה = I never drink coffee | I never drinks coffee | I don't never drink coffee | I drink never coffee
האם היא שרה יפה? = Does she sing beautifully? | Does she sings beautifully? | Does she sing beautiful? | Do she sing beautifully?
הילדים חיכו בשקט = The children waited quietly | The childs waited quietly | The children waited quiet | The children waited quitely
אבא שלי תמיד עובד קשה = My dad always works hard | My dad always work hard | My dad always works hardly | My dad works always hard
לפעמים יש הרבה רעש בכיתה = There is sometimes a lot of noise in class | There are sometimes a lot of noise in class | There sometimes a lot of noise in class | There is sometimes many noise in class
אני בדרך כלל הולך לישון מוקדם = I usually go to bed early | I usually goes to bed early | I usually go to bed earlily | I am usually go to bed early || אני בדרך כלל הולכת לישון מוקדם =
היא הסבירה את זה לאט = She explained it slowly | She explained slowly it | She explained it slowy | She did explained it slowly
מחר נקום מוקדם = Tomorrow we will get up early | Tomorrow we will get up earlily | Tomorrow we will gets up early | Tomorrow we will got up early
למה אתה תמיד כועס? = Why are you always angry? | Why you are always angry? | Why do you always angry? | Why are you always angrily?
הוא ענה לי בכעס = He answered me angrily | He answered me angry | He answered I angrily | He answered to me angrily
הם בדרך כלל בבית בערב = They are usually at home in the evening | They is usually at home in the evening | They are usually in home in the evening | They usually at home in the evening
אל תאכל כל כך מהר! = Don't eat so fast! | Don't eat so fastly! | Not eat so fast! | Don't eating so fast!
אמא שלה מבשלת טוב מאוד = Her mom cooks very well | Her mom cooks very good | Her mom cook very well | She mom cooks very well
הרכבת הגיעה מאוחר = The train arrived late | The train arrived lately | The train arrive late | The train did arrived late
אחי אף פעם לא עוזר לי = My brother never helps me | My brother never help me | My brother never helps I | My brother doesn't never helps me
את יכולה לדבר לאט יותר? = Can you speak more slowly? | Can you speaks more slowly? | Can you speak more slowy? | Can you to speak more slowly?
הוא פתח את הדלת בשקט = He opened the door quietly | He opened quietly the door | He opened the door quiet | He openned the door quietly
--- C
// --- עוד תוארי פועל עם ly ---
גרוע (איך הוא שיחק?) = badly | bad | badlly | baddly # bad
יפה (איך היא ביקשה?) = nicely | nice | nicly | nicelly # nice
בבירור = clearly | clear | clearlly | cleary # clear
בבטחה = safely | safe | safly | safelly # safe
באדיבות = kindly | kind | kindlly | kindy # kind
באומץ = bravely | brave | bravly | bravelly # brave
בגאווה = proudly | proud | proudlly | proudy # proud
בסבלנות = patiently | patient | patientlly | patienty # patient
ברצינות = seriously | serious | seriousy | seriouslly # serious
באופן מושלם = perfectly | perfect | perfectlly | perfecty # perfect
בצורה שונה = differently | different | differentlly | differenty # different
נכון (איך הוא ענה?) = correctly | correct | correctlly | correcty # correct
בצורה מסוכנת = dangerously | dangerous | dangerousy | dangerouslly # dangerous
פתאום = suddenly | sudden | suddenlly | suddeny # sudden
באמת = really | real | realy | reallly # real
לבסוף = finally | final | finaly | finallly # final
// --- y בסוף הופך ל-ily ---
למרבה המזל = luckily | lucky | luckyly | luckly # lucky
ברעש = noisily | noisy | noisyly | noisly # noisy
בכבדות = heavily | heavy | heavyly | heavly # heavy
ברעב = hungrily | hungry | hungryly | hungrly # hungry
// --- le בסוף הופך ל-ly ---
נורא (איך?) = terribly | terrible | terriblely | terribley # terrible
בפשטות = simply | simple | simplely | simpley # simple
בעדינות = gently | gentle | gentlely | gentley # gentle
בנוחות = comfortably | comfortable | comfortablely | comfortabley # comfortable
// --- תואר או תואר פועל, עם כל הגופים ---
אני נוהג בזהירות = I drive carefully | I drive careful | I drives carefully | I am drive carefully || אני נוהגת בזהירות =
אני נהג זהיר = I am a careful driver | I am a carefully driver | I am careful driver | I am a driver careful || אני נהגת זהירה =
אתה מדבר בשקט מדי = You speak too quietly | You speak too quiet | You speaks too quietly | You speak to quietly
הוא אצן איטי = He is a slow runner | He is a slowly runner | He is slow runner | He is a runner slow
היא רוקדת יפה = She dances beautifully | She dances beautiful | She dance beautifully | She is dances beautifully
היא רקדנית טובה = She is a good dancer | She is a well dancer | She is good dancer | She is a dancer good
אנחנו שרים גרוע = We sing badly | We sing bad | We sings badly | We are sing badly || אנחנו שרות גרוע =
אתם כותבים יפה מאוד = You write very nicely | You write very nice | You writes very nicely | You very nicely write
הם עונים נכון = They answer correctly | They answer correct | They answers correctly | They are answer correctly
הילדים שיחקו ברעש = The children played noisily | The children played noisy | The children plaied noisily | The childrens played noisily
הוא חייך בגאווה = He smiled proudly | He smiled proud | He smileed proudly | He did smiled proudly
היא חיכתה בסבלנות = She waited patiently | She waited patient | She waitted patiently | She wait patiently
זה היה משחק קשה = It was a hard game | It was a hardly game | It was hard game | It was a game hard
// --- מקום המילה, עם כל הגופים ---
אני אף פעם לא מאחר = I am never late | I never am late | I am not never late | I never late || אני אף פעם לא מאחרת =
אתה אף פעם לא מקשיב = You never listen | You never listens | You don't never listen | You listen never
הוא תמיד שוכח את הספר שלו = He always forgets his book | He always forget his book | He forgets always his book | He is always forgets his book
היא בדרך כלל קוראת בערב = She usually reads in the evening | She usually read in the evening | She is usually reads in the evening | She usually reading in the evening
אנחנו לעיתים קרובות מבקרים את סבתא = We often visit Grandma | We often visits Grandma | We visit often Grandma | We are often visit Grandma || אנחנו לעיתים קרובות מבקרות את סבתא =
אתם תמיד מאחרים = You are always late | You always are late | You always late | You is always late
הם לפעמים רבים = They sometimes fight | They sometimes fights | They are sometimes fight | They sometimes fighting
הוא (הכלב) תמיד רעב = It is always hungry | It always is hungry | It always hungry | It are always hungry
אני כמעט אף פעם לא אוכל ממתקים = I hardly ever eat candy | I hardly never eat candy | I hardly ever eats candy | I eat hardly ever candy || אני כמעט אף פעם לא אוכלת ממתקים =
היא לעיתים קרובות עייפה = She is often tired | She often is tired | She often tired | She are often tired
אנחנו אף פעם לא משקרים = We never lie | We never lies | We don't never lie | We lie never || אנחנו אף פעם לא משקרות =
האם הוא תמיד מדבר כל כך מהר? = Does he always speak so fast? | Does he always speaks so fast? | Is he always speak so fast? | Does he always speak so fastly?
האם הם בדרך כלל בבית? = Are they usually at home? | Do they usually at home? | Is they usually at home? | Are usually they at home?
היא אף פעם לא הייתה שם = She was never there | She never there | She wasn't never there | She were never there

=== en-present-perfect | Present perfect: עשיתי כבר, אף פעם לא | Present perfect: I have seen, I have never been
--- A
// --- הצורה השלישית של הפועל ---
היה (צורה שלישית) = been | was | were | beed # be
ראה (צורה שלישית) = seen | saw | seed | sawn # see
אכל (צורה שלישית) = eaten | ate | eated | aten # eat
הלך (צורה שלישית) = gone | went | goed | wented # go
עשה (צורה שלישית) = done | did | doed | didn # do
כתב (צורה שלישית) = written | wrote | writed | writen # write
לקח (צורה שלישית) = taken | took | taked | tooken # take
קנה (צורה שלישית) = bought | buyed | boughten | buyen # buy
סיים (צורה שלישית) = finished | finish | finishen | finishied # finish
ביקר (צורה שלישית) = visited | visit | visiten | visitted # visit
// --- have / has + צורה שלישית ---
אני כבר אכלתי = I have already eaten | I have already ate | I has already eaten | I have already eat
הוא כבר הלך = He has already gone | He have already gone | He has already went | He has already go
אנחנו כבר ראינו את הסרט הזה = We have already seen this movie | We have already saw this movie | We has already seen this movie | We already seen this movie
היא כבר סיימה את שיעורי הבית = She has already finished her homework | She have already finished her homework | She has already finish her homework | She is already finished her homework
הם כבר קנו כרטיסים = They have already bought tickets | They has already bought tickets | They have already buyed tickets | They have already buy tickets
אתה כבר עשית את זה = You have already done it | You has already done it | You have already did it | You have already do it
// --- בקיצור: I've, he's, haven't, hasn't ---
כבר ראיתי את זה (בקיצור) = I've already seen it | I'm already seen it | I've already saw it | I's already seen it
היא כבר הלכה (בקיצור) = She's already gone | She've already gone | She's already went | She's already go
לא סיימתי (עדיין, בקיצור) = I haven't finished yet | I hasn't finished yet | I haven't finish yet | I didn't finished yet
הוא לא הגיע (עדיין, בקיצור) = He hasn't arrived yet | He haven't arrived yet | He hasn't arrive yet | He isn't arrived yet
// --- ever, never ---
האם אי פעם היית בלונדון? = Have you ever been to London? | Have you ever be to London? | Did you ever been to London? | Has you ever been to London?
אף פעם לא הייתי בפריז = I have never been to Paris | I have never be to Paris | I has never been to Paris | I haven't never been to Paris
האם אי פעם אכלת סושי? = Have you ever eaten sushi? | Have you ever ate sushi? | Have you ever eat sushi? | Do you ever eaten sushi?
היא אף פעם לא ראתה שלג = She has never seen snow | She have never seen snow | She has never saw snow | She has never see snow
האם הוא אי פעם ביקר בישראל? = Has he ever visited Israel? | Have he ever visited Israel? | Has he ever visit Israel? | Does he ever visited Israel?
אף פעם לא עשינו את זה = We have never done this | We have never did this | We has never done this | We haven't never done this
// --- already, yet, just ---
עדיין לא אכלתי = I haven't eaten yet | I haven't ate yet | I haven't eaten already | I don't have eaten yet
האם כבר סיימת? = Have you finished yet? | Have you finish yet? | Did you finished yet? | Has you finished yet?
הרגע הגענו = We have just arrived | We have just arrive | We has just arrived | We have arrived just
הוא בדיוק יצא = He has just left | He have just left | He has just leaved | He has just leave
הם עדיין לא כתבו לנו = They haven't written to us yet | They haven't wrote to us yet | They hasn't written to us yet | They haven't written to us already
כבר לקחתי את התרופה = I have already taken the medicine | I have already took the medicine | I have already taked the medicine | I has already taken the medicine
האם היא כבר הגיעה? = Has she arrived yet? | Have she arrived yet? | Has she arrive yet? | Is she arrived yet?
הרגע ראיתי אותו = I have just seen him | I have just saw him | I have just seen he | I have just see him
// --- for, since ---
כבר שלוש שנים = for three years | since three years | from three years | three years ago
מאז 2015 = since 2015 | for 2015 | ago 2015 | since of 2015
כבר שבוע = for a week | since a week | ago a week | for week
מאז יום שני = since Monday | for Monday | ago Monday | since of Monday
אני גר כאן כבר שנתיים = I have lived here for two years | I live here for two years | I have lived here since two years | I am living here for two years || אני גרה כאן כבר שנתיים =
היא גרה כאן מאז 2020 = She has lived here since 2020 | She lives here since 2020 | She has lived here for 2020 | She have lived here since 2020
אנחנו מכירים כבר חמש שנים = We have known each other for five years | We know each other for five years | We have known each other since five years | We are knowing each other for five years || אנחנו מכירות כבר חמש שנים =
לא ראיתי אותו מאז יום ראשון = I haven't seen him since Sunday | I haven't seen him for Sunday | I haven't saw him since Sunday | I didn't seen him since Sunday
הוא חולה מאז אתמול = He has been sick since yesterday | He is sick since yesterday | He has been sick for yesterday | He have been sick since yesterday
לא אכלנו כבר חמש שעות = We haven't eaten for five hours | We haven't eaten since five hours | We haven't ate for five hours | We don't eat for five hours
// --- תשובות קצרות ---
כן (תשובה ל-Have you eaten?) = Yes, I have | Yes, I has | Yes, I did | Yes, I am
לא (תשובה ל-Has she arrived?) = No, she hasn't | No, she haven't | No, she doesn't | No, she isn't
כן (תשובה ל-Has it stopped?) = Yes, it has | Yes, it have | Yes, it does | Yes, it is
// --- שאלות ---
איפה היית? (עד עכשיו) = Where have you been? | Where you have been? | Where have you be? | Where has you been?
מה עשית לשיער שלך? = What have you done to your hair? | What have you did to your hair? | What you have done to your hair? | What has you done to your hair?
כמה זמן אתה גר כאן? = How long have you lived here? | How long do you live here? | How long you have lived here? | How long have you live here?
האם ראית את המפתחות שלי? = Have you seen my keys? | Have you saw my keys? | Have you see my keys? | Has you seen my keys?
--- B
האם כבר עשית את שיעורי הבית? = Have you done your homework yet? | Have you did your homework yet? | Have you do your homework yet? | Has you done your homework yet?
אמא שלי כבר בישלה ארוחת ערב = My mom has already cooked dinner | My mom have already cooked dinner | My mom has already cook dinner | My mom is already cooked dinner
מעולם לא ראיתי כלב גדול יותר = I have never seen a bigger dog | I have never saw a bigger dog | I have never seen a more big dog | I has never seen a bigger dog
הם עדיין לא הגיעו לבית הספר = They haven't arrived at school yet | They hasn't arrived at school yet | They haven't arrive at school yet | They haven't arrived to school yet
אוי, איבדתי את המפתחות! = Oh no, I have lost my keys! | Oh no, I have losed my keys! | Oh no, I have lose my keys! | Oh no, I has lost my keys!
יש לנו את הכלב הזה כבר שלוש שנים = We have had this dog for three years | We have this dog for three years | We have had this dog since three years | We has had this dog for three years
היא כבר קראה את הספר שלי = She has already read my book | She has already readed my book | She have already read my book | She has already read mine book
האם אי פעם פגשת אדם מפורסם? = Have you ever met a famous person? | Have you ever meet a famous person? | Have you ever met famous person? | Did you ever met a famous person?
הרגע ראיתי שני עכברים במטבח = I have just seen two mice in the kitchen | I have just seen two mouses in the kitchen | I have just saw two mice in the kitchen | I have just seen two mice on the kitchen
הוא לא אכל כלום מאז הבוקר = He hasn't eaten anything since this morning | He hasn't eaten nothing since this morning | He hasn't ate anything since this morning | He hasn't eaten anything for this morning
אנחנו אף פעם לא היינו שם = We have never been there | We have never be there | We has never been there | We have never been their
האם היא כבר התקשרה אליך? = Has she called you yet? | Have she called you yet? | Has she call you yet? | Has she called to you yet?
כבר שתיתי הרבה מים היום = I have already drunk a lot of water today | I have already drank a lot of water today | I have already drunk many water today | I have already drinked a lot of water today
הילדים הרגע שברו את החלון = The children have just broken the window | The children has just broken the window | The children have just broke the window | The childs have just broken the window
אני לא יכול לבוא, עוד לא סיימתי = I can't come, I haven't finished yet | I can't come, I haven't finish yet | I can't to come, I haven't finished yet | I can't come, I didn't finished yet || אני לא יכולה לבוא, עוד לא סיימתי =
הם היו באילת פעמיים (עד היום) = They have been to Eilat twice | They have be to Eilat twice | They has been to Eilat twice | They have been to Eilat two time
אחותי מעולם לא טסה במטוס = My sister has never flown on a plane | My sister has never flew on a plane | My sister have never flown on a plane | My sister has never flied on a plane
ראית את התיק שלי? אני לא מוצא אותו = Have you seen my bag? I can't find it | Have you saw my bag? I can't find it | Have you seen my bag? I can't find him | Has you seen my bag? I can't find it || ראית את התיק שלי? אני לא מוצאת אותו =
הוא כתב שלושה ספרים (עד היום) = He has written three books | He has wrote three books | He have written three books | He has writed three books
לא דיברנו מאז יום שישי = We haven't spoken since Friday | We haven't spoke since Friday | We haven't spoken for Friday | We hasn't spoken since Friday
היא חולה כבר שבוע = She has been sick for a week | She is sick for a week | She has been sick since a week | She have been sick for a week
האם אי פעם שחית בים? = Have you ever swum in the sea? | Have you ever swam in the sea? | Have you ever swum on the sea? | Have you ever swim in the sea?
אבא עדיין לא חזר מהעבודה = Dad hasn't come back from work yet | Dad hasn't came back from work yet | Dad haven't come back from work yet | Dad hasn't come back from work already
האם יש לך אח? מעולם לא פגשתי אותו = Do you have a brother? I have never met him | Do you has a brother? I have never met him | Do you have a brother? I have never meet him | Do you have a brother? I have never met he
המורה שלנו כבר בדקה את המבחנים = Our teacher has already checked the tests | Our teacher have already checked the tests | Our teacher has already check the tests | Ours teacher has already checked the tests
--- C
// --- צורה שלישית: עוד פעלים ---
נתן (צורה שלישית) = given | gave | gived | gaven # give
ידע (צורה שלישית) = known | knew | knowed | knewn # know
הכין (צורה שלישית) = made | maked | maden | mades # make
קרא (צורה שלישית) = read | readed | red | readen # read
דיבר (צורה שלישית) = spoken | spoke | speaked | spoked # speak
שבר (צורה שלישית) = broken | broke | breaked | broked # break
שכח (צורה שלישית) = forgotten | forgetted | forgoten | forgetten # forget
נהג (צורה שלישית) = driven | drove | drived | droven # drive
טס (צורה שלישית) = flown | flew | flied | flowed # fly
שתה (צורה שלישית) = drunk | drank | drinked | drunked # drink
שחה (צורה שלישית) = swum | swam | swimmed | swimed # swim
שר (צורה שלישית) = sung | sang | singed | songed # sing
ניצח (צורה שלישית) = won | wan | winned | wined # win
איבד (צורה שלישית) = lost | losed | losted | losen # lose
פגש (צורה שלישית) = met | meeted | metted | meten # meet
מצא (צורה שלישית) = found | finded | founden | fand # find
שמע (צורה שלישית) = heard | heared | hearded | hearen # hear
עזב (צורה שלישית) = left | leaved | lefted | leaven # leave
ישן (צורה שלישית) = slept | sleeped | slepted | sleept # sleep
סיפר (צורה שלישית) = told | telled | tolded | tellen # tell
חשב (צורה שלישית) = thought | thinked | thoughted | thoughten # think
בא (צורה שלישית) = come | came | comed | comen # come
רץ (צורה שלישית) = run | ran | runned | runed # run
אמר (צורה שלישית) = said | sayed | saiden | sayen # say
התחיל (צורה שלישית) = begun | began | beginned | begunned # begin
בחר (צורה שלישית) = chosen | chose | choosed | choosen # choose
נפל (צורה שלישית) = fallen | fell | falled | fallened # fall
גדל (צורה שלישית) = grown | grew | growed | grewn # grow
רכב (צורה שלישית) = ridden | rode | rided | roden # ride
לבש (צורה שלישית) = worn | wore | weared | woren # wear
לימד (צורה שלישית) = taught | teached | tought | taughten # teach
הביא (צורה שלישית) = brought | bringed | brang | broughten # bring
תפס (צורה שלישית) = caught | catched | cought | caughten # catch
הרגיש (צורה שלישית) = felt | feeled | felted | fell # feel
ישב (צורה שלישית) = sat | sitted | sitten | satted # sit
עמד (צורה שלישית) = stood | standed | stooden | stooded # stand
שלח (צורה שלישית) = sent | sended | sented | senden # send
מכר (צורה שלישית) = sold | selled | solded | sellen # sell
גנב (צורה שלישית) = stolen | stole | stealed | stoled # steal
זרק (צורה שלישית) = thrown | threw | throwed | threwn # throw
צייר (צורה שלישית) = drawn | drew | drawed | drewn # draw
בנה (צורה שלישית) = built | builded | builten | buildt # build
חתך (צורה שלישית) = cut | cutted | cuted | cutten # cut
שם (צורה שלישית) = put | putted | puted | putten # put
שמר (צורה שלישית) = kept | keeped | kepted | keepen # keep
הבין (צורה שלישית) = understood | understanded | understooden | understooded # understand
// --- have / has עם כל הגופים ---
כבר ניקיתי את החדר שלי = I have already cleaned my room | I has already cleaned my room | I have already clean my room | I have already cleaning my room
כבר נתת לו את הספר? = Have you given him the book yet? | Have you gave him the book yet? | Have you give him the book yet? | Has you given him the book yet?
היא כבר לקחה את התיק = She has already taken the bag | She have already taken the bag | She has already took the bag | She has already taked the bag
הוא (הכלב) כבר אכל = It has already eaten | It have already eaten | It has already ate | It is already eaten
כבר שמענו את השיר הזה = We have already heard this song | We has already heard this song | We have already heared this song | We have already hear this song
הם כבר מכרו את הבית = They have already sold the house | They has already sold the house | They have already selled the house | They have already sell the house
// --- שלילה ---
עוד לא קראתי את הספר = I haven't read the book yet | I haven't readed the book yet | I hasn't read the book yet | I haven't read yet the book
אתה עוד לא ענית לי = You haven't answered me yet | You hasn't answered me yet | You haven't answer me yet | You haven't answered me already
הוא עוד לא בא = He hasn't come yet | He hasn't came yet | He haven't come yet | He hasn't comed yet
היא עוד לא כתבה לי = She hasn't written to me yet | She hasn't wrote to me yet | She haven't written to me yet | She hasn't writen to me yet
עוד לא התחלנו = We haven't started yet | We hasn't started yet | We haven't start yet | We don't have started yet
הם עוד לא החליטו = They haven't decided yet | They hasn't decided yet | They haven't decide yet | They haven't decided already
המשחק עוד לא התחיל = The game hasn't started yet | The game haven't started yet | The game hasn't start yet | The game didn't started yet
// --- שאלות ---
האם אי פעם רכבת על סוס? = Have you ever ridden a horse? | Have you ever rode a horse? | Have you ever rided a horse? | Have you ever ride a horse?
האם הוא אי פעם ניצח? = Has he ever won? | Have he ever won? | Has he ever win? | Has he ever winned?
האם היא אי פעם נהגה במכונית? = Has she ever driven a car? | Has she ever drove a car? | Have she ever driven a car? | Has she ever drived a car?
האם הם אי פעם היו בישראל? = Have they ever been to Israel? | Has they ever been to Israel? | Have they ever be to Israel? | Have they ever were to Israel?
האם אי פעם שברתם משהו? = Have you ever broken anything? | Have you ever broke anything? | Have you ever breaked anything? | Did you ever broken anything?
כמה זמן אתם מכירים? = How long have you known each other? | How long do you know each other? | How long have you knew each other? | How long you have known each other?
// --- תשובות קצרות ---
כן (תשובה ל-Have they arrived?) = Yes, they have | Yes, they has | Yes, they did | Yes, they are
לא (תשובה ל-Have you finished?) = No, I haven't | No, I hasn't | No, I didn't | No, I'm not
כן (תשובה ל-Has he called?) = Yes, he has | Yes, he have | Yes, he does | Yes, he is
לא (תשובה ל-Have we met?) = No, we haven't | No, we hasn't | No, we don't | No, we aren't
// --- never, just ---
אף פעם לא שתיתי קפה = I have never drunk coffee | I have never drank coffee | I have never drinked coffee | I haven't never drunk coffee
הוא אף פעם לא איחר = He has never been late | He have never been late | He has never be late | He has never was late
הם אף פעם לא טסו = They have never flown | They have never flew | They has never flown | They have never flied
אף פעם לא שכחנו את יום ההולדת שלך = We have never forgotten your birthday | We have never forgetted your birthday | We has never forgotten your birthday | We have never forget your birthday
הרגע דיברתי איתה = I have just spoken to her | I have just spoke to her | I have just spoken to she | I has just spoken to her
היא הרגע נפלה = She has just fallen | She has just fell | She have just fallen | She has just falled
הם הרגע עזבו = They have just left | They has just left | They have just leaved | They have just leave
// --- for, since ---
הוא מורה כבר עשר שנים = He has been a teacher for ten years | He is a teacher for ten years | He has been a teacher since ten years | He have been a teacher for ten years
אני מכיר אותה מאז 2019 = I have known her since 2019 | I know her since 2019 | I have known her for 2019 | I have knew her since 2019 || אני מכירה אותה מאז 2019 =
לא ישנתי מאז אתמול = I haven't slept since yesterday | I haven't sleeped since yesterday | I haven't slept for yesterday | I didn't slept since yesterday
הם נשואים כבר עשרים שנה = They have been married for twenty years | They are married for twenty years | They have been married since twenty years | They has been married for twenty years
יש לה את הטלפון הזה מאז ינואר = She has had this phone since January | She has this phone since January | She has had this phone for January | She have had this phone since January
לא ראינו אותם כבר הרבה זמן = We haven't seen them for a long time | We haven't seen them since a long time | We haven't saw them for a long time | We haven't seen they for a long time

=== en-past-continuous | עבר ממושך: I was working | Past continuous: I was working
--- A
// --- was / were + ing ---
אני עבדתי (באותו רגע) = I was working | I were working | I was work | I working # work
אתה ישנת (באותו רגע) = you were sleeping | you was sleeping | you were sleep | you sleeping # sleep
הוא קרא (באותו רגע) = he was reading | he were reading | he was read | he reading # read
היא בישלה (באותו רגע) = she was cooking | she were cooking | she was cook | she is cooking # cook
ירד גשם (באותו רגע) = it was raining | it were raining | it was rain | it raining # rain
אנחנו שיחקנו (באותו רגע) = we were playing | we was playing | we were play | we playing # play
אתם אכלתם (באותו רגע) = you were eating | you was eating | you were eat | you are eating # eat
הם רצו (באותו רגע) = they were running | they was running | they were runing | they were run # run
// --- איות: swimming, writing, sitting ---
הוא שחה (באותו רגע) = he was swimming | he was swiming | he were swimming | he was swim # swim
היא כתבה (באותו רגע) = she was writing | she was writeing | she was writting | she were writing # write
הם ישבו (באותו רגע) = they were sitting | they were siting | they was sitting | they were sit # sit
שכבתי במיטה (באותו רגע) = I was lying in bed | I was lieing in bed | I was lying on bed | I were lying in bed # lie
// --- משפטים ---
בשעה שמונה אכלתי ארוחת ערב (באותו רגע) = At eight I was eating dinner | At eight I were eating dinner | At eight I was eat dinner | At eight I am eating dinner
אתמול בערב ראינו סרט (באותו רגע) = Last night we were watching a movie | Last night we was watching a movie | Last night we were watch a movie | Last night we are watching a movie
הילדים ישנו (באותו רגע) = The children were sleeping | The children was sleeping | The childrens were sleeping | The children were sleep
אבא שלי נהג (באותו רגע) = My dad was driving | My dad were driving | My dad was driveing | My dad was drive
היא לבשה שמלה אדומה (באותו יום) = She was wearing a red dress | She were wearing a red dress | She was wearing a dress red | She was wear a red dress
השמש זרחה והציפורים שרו (תיאור) = The sun was shining and the birds were singing | The sun was shining and the birds was singing | The sun were shining and the birds were singing | The sun was shining and the birds were sing
// --- שלילה ---
לא ישנתי (באותו רגע) = I wasn't sleeping | I weren't sleeping | I wasn't sleep | I didn't sleeping
הוא לא הקשיב (באותו רגע) = He wasn't listening | He weren't listening | He wasn't listen | He didn't listening
הם לא עבדו (באותו רגע) = They weren't working | They wasn't working | They weren't work | They didn't working
לא ירד גשם (באותו רגע) = It wasn't raining | It weren't raining | It didn't raining | It wasn't rain
לא הקשבתם (באותו רגע) = You weren't listening | You wasn't listening | You weren't listen | You didn't listening
// --- שאלות ---
מה עשית (באותו רגע)? = What were you doing? | What was you doing? | What you were doing? | What did you doing?
האם ישנת (באותו רגע)? = Were you sleeping? | Was you sleeping? | Did you sleeping? | Were you sleep?
לאן הוא הלך (באותו רגע)? = Where was he going? | Where were he going? | Where he was going? | Where did he going?
האם היא בכתה (באותו רגע)? = Was she crying? | Were she crying? | Did she crying? | Was she cry?
למה הם צחקו (באותו רגע)? = Why were they laughing? | Why was they laughing? | Why they were laughing? | Why did they laughing?
מי דיבר (באותו רגע)? = Who was talking? | Who were talking? | Who did talking? | Who was talk?
האם הם חיכו לנו (באותו רגע)? = Were they waiting for us? | Was they waiting for us? | Did they waiting for us? | Were they waiting for we?
// --- תשובות קצרות ---
כן (תשובה ל-Were you sleeping?) = Yes, I was | Yes, I were | Yes, I did | Yes, I am
לא (תשובה ל-Was he working?) = No, he wasn't | No, he weren't | No, he didn't | No, he isn't
// --- when, while ---
ישנתי כשהתקשרת = I was sleeping when you called | I were sleeping when you called | I was sleep when you called | I am sleeping when you called
בזמן שאכלנו, הטלפון צלצל = While we were eating, the phone rang | While we was eating, the phone rang | While we were eating, the phone ringed | While we eating, the phone rang
היא קראה כשנכנסתי = She was reading when I came in | She were reading when I came in | She was reading when I come in | She was read when I came in
כשהגענו, ירד גשם = When we arrived, it was raining | When we arrived, it were raining | When we arrived, it raining | When we arrive, it was raining
הוא נפל בזמן שרץ = He fell while he was running | He fell while he were running | He falled while he was running | He fell while he running
ראיתי אותה בזמן שחיכיתי לאוטובוס = I saw her while I was waiting for the bus | I saw her while I were waiting for the bus | I saw her while I waiting for the bus | I saw her while I was waiting to the bus
מה עשית כשהתקשרתי? (באותו רגע) = What were you doing when I called? | What was you doing when I called? | What were you doing when I call? | What you were doing when I called?
בזמן שאמא בישלה, אבא ניקה = While Mom was cooking, Dad was cleaning | While Mom were cooking, Dad was cleaning | While Mom was cooking, Dad was clean | While Mom cooking, Dad was cleaning
כשהמורה נכנסה, דיברנו (באותו רגע) = When the teacher came in, we were talking | When the teacher came in, we was talking | When the teacher came in, we talking | When the teacher come in, we were talking
// --- פעולה ארוכה ופעולה קצרה ---
הלכתי הביתה כשראיתי אותו (הייתי בדרך) = I was walking home when I saw him | I walked home when I was seeing him | I was walking home when I was seeing him | I was walk home when I saw him
הוא שבר את הרגל בזמן ששיחק כדורגל = He broke his leg while he was playing soccer | He was breaking his leg while he played soccer | He broke his leg while he was play soccer | He breaked his leg while he was playing soccer
היא חתכה את האצבע בזמן שבישלה = She cut her finger while she was cooking | She was cutting her finger while she cooked | She cutted her finger while she was cooking | She cut her finger while she were cooking
// --- פעלים שנשארים בעבר פשוט ---
ידעתי את התשובה = I knew the answer | I was knowing the answer | I knowed the answer | I was knew the answer
רציתי לישון = I wanted to sleep | I was wanting to sleep | I wanted sleep | I was wanted to sleep
--- B
מה עשית אתמול בשמונה בערב? = What were you doing at eight last night? | What was you doing at eight last night? | What were you doing in eight last night? | What did you doing at eight last night?
לא שמעתי, הקשבתי למוזיקה = I didn't hear, I was listening to music | I didn't heard, I was listening to music | I didn't hear, I was listening music | I didn't hear, I were listening to music
הכלב שלנו ישן מתחת לשולחן (באותו רגע) = Our dog was sleeping under the table | Our dog were sleeping under the table | Our dog was sleeping under table | Ours dog was sleeping under the table
בזמן שהלכתי לבית הספר, פגשתי את דני = While I was walking to school, I met Dani | While I was walking to school, I meeted Dani | While I were walking to school, I met Dani | While I was walking at school, I met Dani
האם ירד גשם כשיצאתם? = Was it raining when you left? | Were it raining when you left? | Did it raining when you left? | Was it raining when you leaved?
הילדים שיחקו כשהתחיל הגשם = The kids were playing when the rain started | The kids was playing when the rain started | The kids were playing when the rain start | The kids were play when the rain started
היא לא ענתה כי היא נהגה = She didn't answer because she was driving | She didn't answered because she was driving | She didn't answer because she were driving | She doesn't answer because she was driving
הוא שבר כוס בזמן ששטף כלים = He broke a glass while he was washing dishes | He breaked a glass while he was washing dishes | He broke a glass while he were washing dishes | He broke glass while he was washing dishes
אכלנו פיצה כשהיא הגיעה = We were eating pizza when she arrived | We was eating pizza when she arrived | We were eating pizza when she arrive | We were eating pizza when her arrived
למה בכית כשראיתי אותך? = Why were you crying when I saw you? | Why was you crying when I saw you? | Why you were crying when I saw you? | Why were you crying when I seen you?
אתמול בבוקר ירד שלג בירושלים (באותו רגע) = Yesterday morning it was snowing in Jerusalem | Yesterday morning it were snowing in Jerusalem | Yesterday morning it was snowing at Jerusalem | Yesterday morning it was snow in Jerusalem
כתבנו מבחן כשהפעמון צלצל = We were taking a test when the bell rang | We was taking a test when the bell rang | We were taking a test when the bell ringed | We were takeing a test when the bell rang
היא דיברה בטלפון עם אמא שלה (באותו רגע) = She was talking on the phone with her mom | She was talking in the phone with her mom | She were talking on the phone with her mom | She was talking on the phone with she mom
לא ראיתי אותך, הסתכלתי על הציפורים = I didn't see you, I was looking at the birds | I didn't saw you, I was looking at the birds | I didn't see you, I was looking on the birds | I didn't see you, I were looking at the birds
האם הילדים עדיין ישנו בעשר? = Were the children still sleeping at ten? | Was the children still sleeping at ten? | Were the childs still sleeping at ten? | Were the children still sleeping on ten?
הוא רץ מהר מאוד כשנפל = He was running very fast when he fell | He was running very fastly when he fell | He were running very fast when he fell | He was running very fast when he falled
אמא שלי חיכתה לי ליד בית הספר (באותו רגע) = My mom was waiting for me next to the school | My mom was waiting for I next to the school | My mom were waiting for me next to the school | My mom was waiting me next to the school
בזמן שישנתי, מישהו אכל את העוגה שלי = While I was sleeping, someone ate my cake | While I was sleeping, someone eated my cake | While I were sleeping, someone ate my cake | While I was sleeping, someone ate mine cake
אנחנו לא צחקנו עליך (באותו רגע) = We weren't laughing at you | We wasn't laughing at you | We weren't laughing on you | We didn't laughing at you
מי ישב לידך באוטובוס? (באותו רגע) = Who was sitting next to you on the bus? | Who were sitting next to you on the bus? | Who was siting next to you on the bus? | Who did sitting next to you on the bus?
השעה הייתה עשר והיא עדיין עבדה = It was ten and she was still working | It was ten and she were still working | It were ten and she was still working | It was ten and she was still work
חשבתי עליך כשכתבת לי = I was thinking about you when you wrote to me | I was thinking about you when you writed to me | I were thinking about you when you wrote to me | I was thinking on you when you wrote to me
אבא בישל ואנחנו ערכנו את השולחן (באותו רגע) = Dad was cooking and we were setting the table | Dad was cooking and we was setting the table | Dad were cooking and we were setting the table | Dad was cooking and we were seting the table
פגשתי אותו כשגרתי בחיפה = I met him when I was living in Haifa | I met him when I were living in Haifa | I meeted him when I was living in Haifa | I met he when I was living in Haifa
--- C
// --- חיובי, כל הגופים ---
אני למדתי (באותו רגע) = I was studying | I were studying | I was studing | I was study # study
אתה רקדת (באותו רגע) = you were dancing | you was dancing | you were danceing | you were dance # dance
הוא בא (באותו רגע) = he was coming | he were coming | he was comeing | he was come # come
היא רצה (באותו רגע) = she was running | she was runing | she were running | she was run # run
הוא (החתול) שיחק (באותו רגע) = it was playing | it were playing | it was play | it playing # play
אנחנו הכנו עוגה (באותו רגע) = we were making a cake | we was making a cake | we were makeing a cake | we were make a cake # make
אתם צחקתם (באותו רגע) = you were laughing | you was laughing | you were laugh | you laughing # laugh
הן שרו (באותו רגע) = they were singing | they was singing | they were sing | they are singing # sing
// --- שלילה, כל הגופים ---
לא אכלתי (באותו רגע) = I was not eating | I were not eating | I was not eat | I did not eating
לא צפית בטלוויזיה (באותו רגע, בקיצור) = You weren't watching TV | You wasn't watching TV | You weren't watch TV | You didn't watching TV
הוא לא ישן (באותו רגע, בקיצור) = He wasn't sleeping | He weren't sleeping | He wasn't sleep | He didn't sleeping
היא לא בכתה (באותו רגע) = She was not crying | She were not crying | She was not cry | She did not crying
לא שיחקנו (באותו רגע, בקיצור) = We weren't playing | We wasn't playing | We weren't play | We didn't playing
אתם לא עזרתם (באותו רגע) = You were not helping | You was not helping | You were not help | You did not helping
הם לא רבו (באותו רגע, בקיצור) = They weren't fighting | They wasn't fighting | They weren't fight | They didn't fighting
// --- שאלות, כל הגופים ---
האם קראת (באותו רגע)? = Were you reading? | Was you reading? | Did you reading? | Were you read?
האם הוא נהג (באותו רגע)? = Was he driving? | Were he driving? | Did he driving? | Was he drive?
האם היא חיכתה (באותו רגע)? = Was she waiting? | Were she waiting? | Did she waiting? | Was she wait?
האם ירד שלג (באותו רגע)? = Was it snowing? | Were it snowing? | Did it snowing? | Was it snow?
האם דיברנו חזק מדי (באותו רגע)? = Were we talking too loudly? | Was we talking too loudly? | Did we talking too loudly? | Were we talk too loudly?
האם הם רצו מהר (באותו רגע)? = Were they running fast? | Was they running fast? | Did they running fast? | Were they runing fast?
// --- מילות שאלה ---
מה קראת (באותו רגע)? = What were you reading? | What was you reading? | What you were reading? | What did you reading?
מה הוא אכל (באותו רגע)? = What was he eating? | What were he eating? | What he was eating? | What did he eating?
עם מי היא דיברה (באותו רגע)? = Who was she talking to? | Who were she talking to? | Who she was talking to? | Who did she talking to?
איפה הם שיחקו (באותו רגע)? = Where were they playing? | Where was they playing? | Where they were playing? | Where did they playing?
למה רצת (באותו רגע)? = Why were you running? | Why was you running? | Why you were running? | Why did you running?
על מה חשבת (באותו רגע)? = What were you thinking about? | What was you thinking about? | What you were thinking about? | What were you think about?
// --- תשובות קצרות ---
כן (תשובה ל-Was she sleeping?) = Yes, she was | Yes, she were | Yes, she did | Yes, she is
לא (תשובה ל-Were they playing?) = No, they weren't | No, they wasn't | No, they didn't | No, they aren't
כן (תשובה ל-Were you two working?) = Yes, we were | Yes, we was | Yes, we did | Yes, we are
לא (תשובה ל-Was it raining?) = No, it wasn't | No, it weren't | No, it didn't | No, it isn't
// --- when, while בגופים אחרים ---
אכלת כשהגעתי = You were eating when I arrived | You was eating when I arrived | You were eat when I arrived | You were eating when I arrive
הוא ישן כשהסרט נגמר = He was sleeping when the movie ended | He were sleeping when the movie ended | He was sleeping when the movie end | He sleeping when the movie ended
שיחקנו כשאמא קראה לנו = We were playing when Mom called us | We was playing when Mom called us | We were playing when Mom called we | We were play when Mom called us
הם רבו כשהמורה נכנס = They were fighting when the teacher came in | They was fighting when the teacher came in | They were fighting when the teacher comed in | They were fight when the teacher came in
בזמן שהיא ישנה, ניקינו את הבית = While she was sleeping, we cleaned the house | While she were sleeping, we cleaned the house | While she was sleeping, we cleaning the house | While she sleeping, we cleaned the house
בזמן שחיכיתם, קניתי כרטיסים = While you were waiting, I bought tickets | While you was waiting, I bought tickets | While you were waiting, I buyed tickets | While you were wait, I bought tickets
בזמן שהם אכלו, הכלב יצא = While they were eating, the dog went out | While they was eating, the dog went out | While they were eating, the dog goed out | While they eating, the dog went out
נרדמתי בזמן שקראתי = I fell asleep while I was reading | I fell asleep while I were reading | I falled asleep while I was reading | I fell asleep while I was read
// --- עבר פשוט או עבר ממושך? ---
אכלתי ארוחת ערב (עבר פשוט) = I ate dinner | I was eating dinner | I eated dinner | I was ate dinner
אכלתי ארוחת ערב (עבר ממושך) = I was eating dinner | I ate dinner | I were eating dinner | I was eat dinner
הוא קרא ספר (עבר פשוט) = He read a book | He was reading a book | He readed a book | He was read a book
הוא קרא ספר (עבר ממושך) = He was reading a book | He read a book | He were reading a book | He was readed a book
הם שיחקו כדורגל (עבר פשוט) = They played soccer | They were playing soccer | They plaied soccer | They was played soccer
הם שיחקו כדורגל (עבר ממושך) = They were playing soccer | They played soccer | They was playing soccer | They were play soccer
היא כתבה מכתב (עבר פשוט) = She wrote a letter | She was writing a letter | She writed a letter | She was wrote a letter
היא כתבה מכתב (עבר ממושך) = She was writing a letter | She wrote a letter | She was writting a letter | She were writing a letter
// --- פעלים שנשארים בעבר פשוט ---
אהבתי את הסרט = I liked the movie | I was liking the movie | I was liked the movie | I did liked the movie
הוא לא הבין את השאלה = He didn't understand the question | He wasn't understanding the question | He didn't understood the question | He wasn't understand the question
הם היו צריכים עזרה = They needed help | They were needing help | They was needed help | They needded help

=== en-conditionals | משפטי תנאי: if | If sentences: if it rains…, if I were…
--- A
// --- if + הווה (לא will אחרי if) ---
אם ירד גשם... = if it rains | if it will rain | if it rain | if it raining
אם אראה אותו... = if I see him | if I will see him | if I seeing him | if I sees him
אם תרצה... = if you want | if you will want | if you wants | if you wanting
אם היא תבוא... = if she comes | if she will come | if she come | if she coming
אם לא יהיה לנו זמן... = if we don't have time | if we won't have time | if we not have time | if we doesn't have time
// --- תנאי אמיתי: if + הווה, will ---
אם ירד גשם, נישאר בבית = If it rains, we will stay home | If it will rain, we will stay home | If it rain, we will stay home | If it rains, we would stay home
אם תלמד, תצליח במבחן = If you study, you will pass the test | If you will study, you will pass the test | If you studied, you will pass the test | If you study, you will to pass the test
אם הוא יבוא, אני אשמח = If he comes, I will be happy | If he will come, I will be happy | If he come, I will be happy | If he comes, I will happy
אם יהיה לי זמן, אעזור לך = If I have time, I will help you | If I will have time, I will help you | If I had time, I will help you | If I have time, I will helps you
אם לא תמהר, תאחר = If you don't hurry, you will be late | If you won't hurry, you will be late | If you not hurry, you will be late | If you don't hurry, you will late
אם היא תתקשר, תגיד לי = If she calls, tell me | If she will call, tell me | If she call, tell me | If she calling, tell me
אם לא ירד גשם, נלך לים = If it doesn't rain, we will go to the beach | If it won't rain, we will go to the beach | If it don't rain, we will go to the beach | If it not rain, we will go to the beach
אם תבוא, אכין עוגה (בקיצור) = If you come, I'll make a cake | If you'll come, I'll make a cake | If you come, I'm make a cake | If you came, I'll make a cake
אם נמהר, נתפוס את האוטובוס = If we hurry, we will catch the bus | If we will hurry, we will catch the bus | If we hurry, we will caught the bus | If we hurried, we will catch the bus
אם יהיה חם, נלך לבריכה = If it is hot, we will go to the pool | If it will be hot, we will go to the pool | If it be hot, we will go to the pool | If it is hot, we would go to the pool
אם תהיה עייף, לך לישון = If you are tired, go to bed | If you will be tired, go to bed | If you tired, go to bed | If you were tired, go to bed
לא אבוא אם ירד גשם = I won't come if it rains | I won't come if it will rain | I won't come if it rain | I don't will come if it rains
מה תעשה אם תפסיד? = What will you do if you lose? | What will you do if you will lose? | What you will do if you lose? | What will you do if you lost?
האם תעזור לי אם אבקש? = Will you help me if I ask? | Will you help me if I will ask? | Do you will help me if I ask? | Will you help me if I asked?
// --- when: גם אחריו בלי will ---
כשאגיע הביתה, אתקשר אליך = When I get home, I will call you | When I will get home, I will call you | When I got home, I will call you | When I get home, I will calling you
אתקשר אליך כשאסיים = I will call you when I finish | I will call you when I will finish | I will call you when I finished | I call you when I will finish
כשאהיה בן 18, אלמד לנהוג = When I am 18, I will learn to drive | When I will be 18, I will learn to drive | When I was 18, I will learn to drive | When I am 18, I will learning to drive || כשאהיה בת 18, אלמד לנהוג =
// --- unless ---
נלך לפארק, אלא אם כן ירד גשם = We will go to the park unless it rains | We will go to the park unless it will rain | We will go to the park unless it doesn't rain | We will go to the park unless it rain
לא תצליח אלא אם כן תתאמן = You won't succeed unless you practice | You won't succeed unless you will practice | You won't succeed unless you don't practice | You won't succeed unless you practiced
// --- תנאי דמיוני: if + עבר ---
אם היה לי... (דמיוני) = if I had | if I would have | if I will have | if I haved
אם הייתי... (דמיוני) = if I were | if I would be | if I be | if I will be
אם היא הייתה גרה כאן... = if she lived here | if she would live here | if she will live here | if she was live here
// --- would + פועל ---
הייתי קונה = I would buy | I will buy | I would bought | I would to buy
היינו הולכים = we would go | we will go | we would went | we would going || היינו הולכות =
הוא היה בא = he would come | he will come | he would comes | he would came
הם לא היו מסכימים = they wouldn't agree | they won't agree | they wouldn't agreed | they wouldn't to agree
// --- תנאי דמיוני: if + עבר, would ---
אם היה לי כסף, הייתי קונה אופניים = If I had money, I would buy a bike | If I would have money, I would buy a bike | If I have money, I would buy a bike | If I had money, I will buy a bike
אם הייתי במקומך, הייתי נשאר = If I were you, I would stay | If I am you, I would stay | If I would be you, I would stay | If I were you, I will stay || אם הייתי במקומך, הייתי נשארת =
אם הייתי עשיר, הייתי קונה בית גדול = If I were rich, I would buy a big house | If I would be rich, I would buy a big house | If I am rich, I would buy a big house | If I were rich, I will buy a big house || אם הייתי עשירה, הייתי קונה בית גדול =
אם הוא היה יודע, הוא היה עוזר = If he knew, he would help | If he would know, he would help | If he knows, he would help | If he knew, he will help
אם היינו גרים שם, היינו שמחים = If we lived there, we would be happy | If we would live there, we would be happy | If we live there, we would be happy | If we lived there, we will be happy || אם היינו גרות שם, היינו שמחות =
אם היא הייתה כאן, היא הייתה צוחקת = If she were here, she would laugh | If she would be here, she would laugh | If she is here, she would laugh | If she were here, she will laugh
אם היו לי כנפיים, הייתי עף = If I had wings, I would fly | If I would have wings, I would fly | If I have wings, I would fly | If I had wings, I would flew || אם היו לי כנפיים, הייתי עפה =
אם לא היה קר, היינו משחקים בחוץ = If it weren't cold, we would play outside | If it wouldn't be cold, we would play outside | If it isn't cold, we would play outside | If it weren't cold, we will play outside || אם לא היה קר, היינו משחקות בחוץ =
לא הייתי עושה את זה = I wouldn't do that | I won't do that | I wouldn't did that | I wouldn't to do that
הייתי רוצה כוס מים = I would like a glass of water | I would like a glass water | I will like a glass of water | I would to like a glass of water
מה היית עושה אם היית מוצא ארנק? = What would you do if you found a wallet? | What would you do if you would find a wallet? | What will you do if you found a wallet? | What would you do if you find a wallet?
האם היית בא אם הייתי מזמין אותך? = Would you come if I invited you? | Would you come if I would invite you? | Will you come if I invited you? | Would you came if I invited you? || האם היית בא אם הייתי מזמינה אותך? =
// --- אמיתי או דמיוני? ---
אם אנצח, אקנה לך מתנה = If I win, I will buy you a present | If I will win, I will buy you a present | If I won, I will buy you a present | If I win, I would buy you a present
אם הייתי מנצח, הייתי קונה לך מתנה = If I won, I would buy you a present | If I would win, I would buy you a present | If I win, I would buy you a present | If I won, I will buy you a present || אם הייתי מנצחת, הייתי קונה לך מתנה =
אם יהיה לנו כלב, נאהב אותו = If we have a dog, we will love it | If we will have a dog, we will love it | If we had a dog, we will love it | If we have a dog, we would love it
אם היה לנו כלב, היינו אוהבים אותו = If we had a dog, we would love it | If we would have a dog, we would love it | If we have a dog, we would love it | If we had a dog, we will love it || אם היה לנו כלב, היינו אוהבות אותו =
--- B
אם תקום מוקדם יותר, לא תאחר = If you get up earlier, you won't be late | If you will get up earlier, you won't be late | If you get up more early, you won't be late | If you get up earlier, you won't late
אם תנהג בזהירות, שום דבר לא יקרה = If you drive carefully, nothing will happen | If you will drive carefully, nothing will happen | If you drive careful, nothing will happen | If you drive carefully, nothing will happens
אם היא כבר אכלה, היא לא תהיה רעבה = If she has already eaten, she won't be hungry | If she has already ate, she won't be hungry | If she have already eaten, she won't be hungry | If she has already eaten, she won't hungry
אם היה לי כלב, הייתי מטייל איתו = If I had a dog, I would walk it | If I would have a dog, I would walk it | If I had a dog, I will walk it | If I have a dog, I would walk it || אם היה לי כלב, הייתי מטיילת איתו =
מה תעשי אם לא יהיו כרטיסים? = What will you do if there are no tickets? | What will you do if there will be no tickets? | What will you do if there is no tickets? | What you will do if there are no tickets?
אם תראה את דני, תן לו את הספר הזה = If you see Dani, give him this book | If you will see Dani, give him this book | If you see Dani, give he this book | If you see Dani, give him these book
אם הייתי גבוה יותר, הייתי משחק כדורסל = If I were taller, I would play basketball | If I would be taller, I would play basketball | If I were more tall, I would play basketball | If I were taller, I will play basketball || אם הייתי גבוהה יותר, הייתי משחקת כדורסל =
אם לא תאכל, לא תקבל גלידה = If you don't eat, you won't get ice cream | If you won't eat, you won't get ice cream | If you doesn't eat, you won't get ice cream | If you don't eat, you won't got ice cream
אם ננצח, נהיה הכי טובים = If we win, we will be the best | If we will win, we will be the best | If we win, we will be the goodest | If we win, we will the best || אם ננצח, נהיה הכי טובות =
אתקשר אליך כשאגיע לתחנה = I will call you when I get to the station | I will call you when I will get to the station | I will call you when I get at the station | I will call you when I got to the station
אם הוא היה לומד, הוא היה מקבל ציונים טובים יותר = If he studied, he would get better grades | If he would study, he would get better grades | If he studied, he would get gooder grades | If he studies, he would get better grades
האם תכעס אם אשבור את זה? = Will you be angry if I break it? | Will you be angry if I will break it? | Will you angry if I break it? | Will you be angry if I broke it?
אם יש לך שאלות, אתה יכול לשאול אותי = If you have questions, you can ask me | If you have questions, you can to ask me | If you has questions, you can ask me | If you have questions, you can ask I
אם היינו בים עכשיו, היינו שוחים = If we were at the beach now, we would swim | If we would be at the beach now, we would swim | If we are at the beach now, we would swim | If we were in the beach now, we would swim || אם היינו בים עכשיו, היינו שוחות =
אם אמא תסכים, אבוא למסיבה שלך = If Mom agrees, I will come to your party | If Mom will agree, I will come to your party | If Mom agree, I will come to your party | If Mom is agree, I will come to your party
לא הייתי אוכל את זה אם הייתי במקומך = I wouldn't eat that if I were you | I won't eat that if I were you | I wouldn't eat that if I am you | I wouldn't ate that if I were you || לא הייתי אוכלת את זה אם הייתי במקומך =
אם אין חלב, אני אשתה תה = If there isn't any milk, I will drink tea | If there isn't some milk, I will drink tea | If there aren't any milk, I will drink tea | If there won't be any milk, I will drink tea
אם הייתה לי אחות, הייתי משחק איתה = If I had a sister, I would play with her | If I would have a sister, I would play with her | If I had a sister, I would play with she | If I had a sister, I will play with her || אם הייתה לי אחות, הייתי משחקת איתה =
אם תבוא בשמונה, תפגוש את סבא = If you come at eight, you will meet Grandpa | If you will come at eight, you will meet Grandpa | If you come in eight, you will meet Grandpa | If you come at eight, you will met Grandpa
מה היית עושה אם היית רואה נחש? = What would you do if you saw a snake? | What would you do if you would see a snake? | What would you do if you seen a snake? | What will you do if you saw a snake?
אם לא היה לי מבחן מחר, הייתי בא = If I didn't have a test tomorrow, I would come | If I wouldn't have a test tomorrow, I would come | If I didn't had a test tomorrow, I would come | If I don't have a test tomorrow, I would come || אם לא היה לי מבחן מחר, הייתי באה =
אם הסרט יהיה משעמם, נלך הביתה = If the movie is boring, we will go home | If the movie will be boring, we will go home | If the movie is bored, we will go home | If the movie boring, we will go home
אם היא תרוץ מהר, היא תנצח = If she runs fast, she will win | If she will run fast, she will win | If she run fast, she will win | If she runs fastly, she will win
הייתי שמח אם היית בא איתנו = I would be happy if you came with us | I will be happy if you came with us | I would be happy if you came with we | I would happy if you came with us || הייתי שמחה אם היית בא איתנו =
--- C
// --- תנאי אמיתי, כל הגופים ---
אם אאחר, המורה יכעס = If I am late, the teacher will be angry | If I will be late, the teacher will be angry | If I am late, the teacher will angry | If I be late, the teacher will be angry
אם תשאל, הוא יענה = If you ask, he will answer | If you will ask, he will answer | If you ask, he will answers | If you asked, he will answer
אם הוא ינצח, הוא יקבל פרס = If he wins, he will get a prize | If he will win, he will get a prize | If he win, he will get a prize | If he wins, he will gets a prize
אם היא תיפול, היא תבכה = If she falls, she will cry | If she will fall, she will cry | If she fall, she will cry | If she falls, she will cries
אם זה יישבר, אבא יתקן את זה = If it breaks, Dad will fix it | If it will break, Dad will fix it | If it break, Dad will fix it | If it breaks, Dad will fixes it
אם נפסיד, לא נבכה = If we lose, we won't cry | If we will lose, we won't cry | If we lost, we won't cry | If we lose, we don't will cry
אם תבואו, נשמח מאוד = If you come, we will be very happy | If you will come, we will be very happy | If you come, we will very happy | If you came, we will be very happy
אם הם ישאלו, אגיד להם = If they ask, I will tell them | If they will ask, I will tell them | If they ask, I will tell they | If they asks, I will tell them
// --- תנאי אמיתי, שלילה ---
אם לא אמצא את זה, אקנה חדש = If I don't find it, I will buy a new one | If I won't find it, I will buy a new one | If I not find it, I will buy a new one | If I doesn't find it, I will buy a new one
אם לא תאכל, תהיה רעב = If you don't eat, you will be hungry | If you won't eat, you will be hungry | If you not eat, you will be hungry | If you don't eat, you will hungry
אם הוא לא יבוא, נתחיל בלעדיו = If he doesn't come, we will start without him | If he won't come, we will start without him | If he don't come, we will start without him | If he doesn't comes, we will start without him
אם היא לא תתקשר, אכתוב לה = If she doesn't call, I will write to her | If she won't call, I will write to her | If she don't call, I will write to her | If she not call, I will write to her
אם לא נמהר, נפספס את הרכבת = If we don't hurry, we will miss the train | If we won't hurry, we will miss the train | If we doesn't hurry, we will miss the train | If we don't hurry, we will missed the train
אם הם לא ילמדו, הם לא יצליחו = If they don't study, they won't pass | If they won't study, they won't pass | If they doesn't study, they won't pass | If they don't study, they don't will pass
// --- תנאי אמיתי, שאלות ---
מה תעשה אם ירד גשם? = What will you do if it rains? | What will you do if it will rain? | What you will do if it rains? | What will you do if it rain?
מה הוא יגיד אם נאחר? = What will he say if we are late? | What will he say if we will be late? | What he will say if we are late? | What will he says if we are late?
לאן נלך אם יהיה קר? = Where will we go if it is cold? | Where will we go if it will be cold? | Where we will go if it is cold? | Where will we go if it cold?
האם היא תכעס אם אשכח? = Will she be angry if I forget? | Will she be angry if I will forget? | Will she angry if I forget? | Does she will be angry if I forget?
האם תבואו אם נזמין אתכם? = Will you come if we invite you? | Will you come if we will invite you? | Do you will come if we invite you? | Will you came if we invite you?
// --- תנאי דמיוני, כל הגופים ---
אם הייתי יודע, הייתי אומר לך = If I knew, I would tell you | If I would know, I would tell you | If I know, I would tell you | If I knew, I will tell you || אם הייתי יודעת, הייתי אומרת לך =
אם היית גר כאן, היינו חברים = If you lived here, we would be friends | If you would live here, we would be friends | If you live here, we would be friends | If you lived here, we will be friends || אם היית גרה כאן, היינו חברות =
אם היה לו זמן, הוא היה בא = If he had time, he would come | If he would have time, he would come | If he has time, he would come | If he had time, he will come
אם הייתה לה מכונית, היא הייתה נוהגת = If she had a car, she would drive | If she would have a car, she would drive | If she has a car, she would drive | If she had a car, she would drove
אם היה חם יותר, היינו הולכים לים = If it were warmer, we would go to the beach | If it would be warmer, we would go to the beach | If it is warmer, we would go to the beach | If it were warmer, we will go to the beach || אם היה חם יותר, היינו הולכות לים =
אם היינו עשירים, היינו גרים בארמון = If we were rich, we would live in a palace | If we would be rich, we would live in a palace | If we are rich, we would live in a palace | If we were rich, we will live in a palace || אם היינו עשירות, היינו גרות בארמון =
אם הייתם רואים את זה, הייתם צוחקים = If you saw it, you would laugh | If you would see it, you would laugh | If you see it, you would laugh | If you saw it, you would laughed
אם הם היו כאן, הם היו עוזרים לנו = If they were here, they would help us | If they would be here, they would help us | If they are here, they would help us | If they were here, they would help we
// --- תנאי דמיוני, שלילה ---
אם לא הייתי עייף, הייתי בא = If I weren't tired, I would come | If I wouldn't be tired, I would come | If I am not tired, I would come | If I weren't tired, I will come || אם לא הייתי עייפה, הייתי באה =
אם הוא לא היה עסוק, הוא היה משחק איתנו = If he weren't busy, he would play with us | If he wouldn't be busy, he would play with us | If he isn't busy, he would play with us | If he weren't busy, he will play with us
אם לא היה לנו כלב, היינו עצובים = If we didn't have a dog, we would be sad | If we wouldn't have a dog, we would be sad | If we didn't had a dog, we would be sad | If we don't have a dog, we would be sad || אם לא היה לנו כלב, היינו עצובות =
היא לא הייתה אומרת את זה = She wouldn't say that | She won't say that | She wouldn't said that | She wouldn't says that
לא היינו הולכים לשם = We wouldn't go there | We won't go there | We wouldn't went there | We wouldn't going there || לא היינו הולכות לשם =
אם הייתי במקומך, לא הייתי הולך = If I were you, I wouldn't go | If I am you, I wouldn't go | If I were you, I won't go | If I would be you, I wouldn't go || אם הייתי במקומך, לא הייתי הולכת =
// --- תנאי דמיוני, שאלות ---
מה היית קונה אם היה לך כסף? = What would you buy if you had money? | What would you buy if you would have money? | What will you buy if you had money? | What would you buy if you have money?
איפה היית גר אם היית עשיר? = Where would you live if you were rich? | Where would you live if you would be rich? | Where will you live if you were rich? | Where you would live if you were rich?
מה הוא היה אומר אם הוא היה רואה אותנו? = What would he say if he saw us? | What would he say if he would see us? | What would he say if he sees us? | What would he said if he saw us?
האם היית עוזר לי אם הייתי מבקש? = Would you help me if I asked? | Would you help me if I would ask? | Will you help me if I asked? | Would you help me if I ask? || האם היית עוזר לי אם הייתי מבקשת? =
האם הם היו באים אם היינו מזמינים אותם? = Would they come if we invited them? | Would they come if we would invite them? | Will they come if we invited them? | Would they come if we invited they? || האם הם היו באים אם היינו מזמינות אותם? =
// --- תשובות קצרות ---
כן (תשובה ל-Would you come?) = Yes, I would | Yes, I will | Yes, I do | Yes, I did
לא (תשובה ל-Would he help?) = No, he wouldn't | No, he won't | No, he doesn't | No, he didn't
לא (תשובה ל-Will they win?) = No, they won't | No, they wouldn't | No, they don't | No, they aren't
// --- when, unless ---
כשהוא יגיע, נאכל = When he arrives, we will eat | When he will arrive, we will eat | When he arrive, we will eat | When he arrived, we will eat
כשיהיה לי כסף, אקנה את זה = When I have money, I will buy it | When I will have money, I will buy it | When I had money, I will buy it | When I have money, I will bought it
לא אלך אלא אם כן תבוא איתי = I won't go unless you come with me | I won't go unless you will come with me | I won't go unless you don't come with me | I won't go unless you came with me
הם לא יבואו אלא אם כן נזמין אותם = They won't come unless we invite them | They won't come unless we will invite them | They won't come unless we don't invite them | They won't come unless we invite they

=== en-relative | משפטי זיקה: who, that, which | Relative clauses: who, that, which
--- A
// --- איזו מילה? ---
ש... (אחרי אדם) = who | which | where | whose
ש... (אחרי חפץ) = which | who | where | whose
שבו / שבה (אחרי מקום) = where | who | which | whose
ש... שלו / ש... שלה = whose | who's | who | which
// --- who: אנשים ---
הילד שגר כאן = the boy who lives here | the boy which lives here | the boy who live here | the boy who he lives here
האישה שעובדת כאן = the woman who works here | the woman which works here | the woman who work here | the woman what works here
הילדות ששרות = the girls who sing | the girls who sings | the girls which sing | the girls who they sing
המורה שמלמד אותנו = the teacher who teaches us | the teacher which teaches us | the teacher who teach us | the teacher who he teaches us
האנשים שגרים לידנו = the people who live next to us | the people who lives next to us | the people which live next to us | the people who they live next to us
חבר שעוזר לי = a friend who helps me | a friend which helps me | a friend who help me | a friend what helps me
האיש שמוכר גלידה = the man who sells ice cream | the man which sells ice cream | the man who sell ice cream | the man who he sells ice cream
הילדים שלומדים איתי = the kids who study with me | the kids who studies with me | the kids which study with me | the kids who they study with me
// --- that / which: דברים ---
הספר שנמצא על השולחן = the book that is on the table | the book who is on the table | the book what is on the table | the book that it is on the table
האוטובוס שנוסע לחיפה = the bus that goes to Haifa | the bus who goes to Haifa | the bus that go to Haifa | the bus that it goes to Haifa
הסרט שראינו = the movie that we saw | the movie who we saw | the movie that we saw it | the movie what we saw
העוגה שהכנת = the cake that you made | the cake who you made | the cake that you made it | the cake what you made
הנעליים שקניתי = the shoes which I bought | the shoes who I bought | the shoes which I bought them | the shoes what I bought
המפתחות שאיבדתי = the keys which I lost | the keys who I lost | the keys which I lost them | the keys whose I lost
השיר שאני אוהב = the song that I love | the song who I love | the song that I love it | the song what I love || השיר שאני אוהבת =
המכתב שכתבתי = the letter that I wrote | the letter who I wrote | the letter that I wrote it | the letter what I wrote
התמונות שצילמנו = the pictures that we took | the pictures who we took | the pictures that we took them | the pictures what we took
// --- where: מקומות ---
הבית שבו אני גר = the house where I live | the house which I live | the house who I live | the house where I live there || הבית שבו אני גרה =
העיר שבה גרנו = the city where we lived | the city which we lived | the city where we lived there | the city what we lived
החנות שבה קנינו את זה = the store where we bought it | the store which we bought it | the store who we bought it | the store where we bought it there
המקום שבו נפגשנו = the place where we met | the place which we met | the place where we met there | the place who we met
בית הספר שבו למדתי = the school where I studied | the school which I studied | the school where I studied there | the school who I studied
הפארק שבו אנחנו משחקים = the park where we play | the park which we play | the park where we play there | the park what we play || הפארק שבו אנחנו משחקות =
// --- whose ---
הילד שאמא שלו רופאה = the boy whose mom is a doctor | the boy who his mom is a doctor | the boy who's mom is a doctor | the boy which mom is a doctor
הילדה שהכלב שלה חולה = the girl whose dog is sick | the girl who her dog is sick | the girl who's dog is sick | the girl whose the dog is sick
האיש שהמכונית שלו אדומה = the man whose car is red | the man who his car is red | the man which car is red | the man whose his car is red
// --- משפטים שלמים ---
זה הילד שעזר לי = This is the boy who helped me | This is the boy which helped me | This is the boy who he helped me | This is the boy what helped me
אני מכיר ילדה שמדברת חמש שפות = I know a girl who speaks five languages | I know a girl which speaks five languages | I know a girl who speak five languages | I know a girl who she speaks five languages || אני מכירה ילדה שמדברת חמש שפות =
זה הספר שסיפרתי לך עליו = This is the book that I told you about | This is the book that I told you about it | This is the book who I told you about | This is the book what I told you about
יש לי חבר שגר בלונדון = I have a friend who lives in London | I have a friend which lives in London | I have a friend who live in London | I have a friend who he lives in London
איפה העט שהיה כאן? = Where is the pen that was here? | Where is the pen who was here? | Where is the pen that were here? | Where is the pen what was here?
אהבתי את הסרט שראינו אתמול = I liked the movie that we saw yesterday | I liked the movie who we saw yesterday | I liked the movie that we saw it yesterday | I liked the movie what we saw yesterday
הילדים שמשחקים שם הם חברים שלי = The kids who play there are my friends | The kids which play there are my friends | The kids who plays there are my friends | The kids who play there is my friends
זאת המסעדה שבה אכלנו = This is the restaurant where we ate | This is the restaurant which we ate | This is the restaurant where we ate there | This is the restaurant who we ate
האיש שגר כאן הוא רופא = The man who lives here is a doctor | The man which lives here is a doctor | The man who lives here he is a doctor | The man who live here is a doctor
הטלפון שקניתי לא עובד = The phone that I bought doesn't work | The phone who I bought doesn't work | The phone that I bought it doesn't work | The phone that I bought don't work
מי הילד שיושב שם? = Who is the boy who is sitting there? | Who is the boy which is sitting there? | Who is the boy who sitting there? | Who is the boy who he is sitting there?
רופא הוא אדם שעוזר לחולים = A doctor is a person who helps sick people | A doctor is a person which helps sick people | A doctor is a person who help sick people | A doctor is a person what helps sick people
מטוס הוא מכונה שטסה = A plane is a machine that flies | A plane is a machine who flies | A plane is a machine that fly | A plane is a machine what flies
פגשתי ילד שאבא שלו טייס = I met a boy whose dad is a pilot | I met a boy who his dad is a pilot | I met a boy who's dad is a pilot | I met a boy which dad is a pilot
זה החדר שבו אני ישן = This is the room where I sleep | This is the room which I sleep | This is the room where I sleep there | This is the room who I sleep || זה החדר שבו אני ישנה =
--- B
הילד שיושב לידי הוא החבר הכי טוב שלי = The boy who sits next to me is my best friend | The boy which sits next to me is my best friend | The boy who sits next to me is my goodest friend | The boy who sit next to me is my best friend
הספר שקראתי היה מעניין מאוד = The book that I read was very interesting | The book who I read was very interesting | The book that I read it was very interesting | The book that I read were very interesting
ראית את המפתחות שהיו על השולחן? = Did you see the keys that were on the table? | Did you saw the keys that were on the table? | Did you see the keys that was on the table? | Did you see the keys who were on the table?
יש לי דודה שגרה באמריקה = I have an aunt who lives in America | I have a aunt who lives in America | I have an aunt which lives in America | I have an aunt who live in America
זה הכלב שתמיד נובח בלילה = This is the dog that always barks at night | This is the dog that barks always at night | This is the dog that always bark at night | This is the dog what always barks at night
האם אתה מכיר את האיש שעומד שם? = Do you know the man who is standing there? | Do you know the man which is standing there? | Are you know the man who is standing there? | Do you know the man who standing there?
הילדה שניצחה במרוץ רצה מהר מאוד = The girl who won the race runs very fast | The girl which won the race runs very fast | The girl who winned the race runs very fast | The girl who won the race runs very fastly
אני צריך עט שכותב בכחול = I need a pen that writes in blue | I need a pen who writes in blue | I need a pen that write in blue | I need pen that writes in blue || אני צריכה עט שכותב בכחול =
זה המקום שבו נפגוש אותם = This is the place where we will meet them | This is the place which we will meet them | This is the place where we will meet they | This is the place where we will meets them
המורה שלימדה אותנו בשנה שעברה הייתה נחמדה = The teacher who taught us last year was nice | The teacher which taught us last year was nice | The teacher who teached us last year was nice | The teacher who taught us last year were nice
אל תאכל את התפוח שנפל על הרצפה = Don't eat the apple that fell on the floor | Don't eat the apple who fell on the floor | Don't eat the apple that falled on the floor | Don't eat the apple that fell in the floor
יש הרבה ילדים שלא אוהבים ירקות = There are many kids who don't like vegetables | There are many kids who doesn't like vegetables | There is many kids who don't like vegetables | There are many kids which don't like vegetables
יש לי חברה שאבא שלה שף = I have a friend whose dad is a chef | I have a friend who her dad is a chef | I have a friend who's dad is a chef | I have a friend whose dad are a chef
האם כבר קראת את הספר שנתתי לך? = Have you read the book that I gave you? | Have you readed the book that I gave you? | Have you read the book that I gave you it? | Have you read the book who I gave you?
איפה החולצה שלבשתי אתמול? = Where is the shirt that I wore yesterday? | Where is the shirt who I wore yesterday? | Where the shirt that I wore yesterday? | Where is the shirt that I weared yesterday?
האנשים שגרו כאן עברו לחיפה = The people who lived here moved to Haifa | The people which lived here moved to Haifa | The people who lived here moved in Haifa | The peoples who lived here moved to Haifa
זה השיר שהיא שרה אתמול = This is the song that she sang yesterday | This is the song that she singed yesterday | This is the song who she sang yesterday | This is the song that she sang it yesterday
אם תראה את הילד שאיבד את זה, תגיד לי = If you see the boy who lost it, tell me | If you will see the boy who lost it, tell me | If you see the boy which lost it, tell me | If you see the boy who losed it, tell me
המסעדה שבה אכלנו הייתה יקרה מדי = The restaurant where we ate was too expensive | The restaurant which we ate was too expensive | The restaurant where we ate was to expensive | The restaurant where we eated was too expensive
אני לא אוהב אנשים שמדברים בזמן הסרט = I don't like people who talk during the movie | I don't like people which talk during the movie | I don't like people who talks during the movie | I doesn't like people who talk during the movie || אני לא אוהבת אנשים שמדברים בזמן הסרט =
מי האישה שהתיק שלה כאן? = Who is the woman whose bag is here? | Who is the woman who her bag is here? | Who is the woman which bag is here? | Who the woman whose bag is here?
הם גרים בבית שיש לו גינה גדולה = They live in a house that has a big garden | They live in a house who has a big garden | They live in a house that have a big garden | They live in a house that has a garden big
המכונית שקנינו מהירה מאוד = The car that we bought is very fast | The car who we bought is very fast | The car that we buyed is very fast | The car that we bought it is very fast
זה הילד שתמיד עוזר לכולם = This is the boy who always helps everyone | This is the boy who helps always everyone | This is the boy which always helps everyone | This is the boy who always help everyone
--- C
// --- who: יחיד ורבים ---
הילדה שגרה כאן = the girl who lives here | the girl which lives here | the girl who live here | the girl who she lives here
הילדות שגרות כאן = the girls who live here | the girls who lives here | the girls which live here | the girls who they live here
האיש שעובד בבנק = the man who works at the bank | the man which works at the bank | the man who work at the bank | the man who he works at the bank
האנשים שעובדים בבנק = the people who work at the bank | the people who works at the bank | the people which work at the bank | the people who they work at the bank
התלמיד שיודע את התשובה = the student who knows the answer | the student which knows the answer | the student who know the answer | the student who he knows the answer
התלמידים שיודעים את התשובה = the students who know the answer | the students who knows the answer | the students which know the answer | the students what know the answer
החברה שמדברת צרפתית = the friend who speaks French | the friend which speaks French | the friend who speak French | the friend who she speaks French
הילד שיש לו כלב = the boy who has a dog | the boy who have a dog | the boy which has a dog | the boy who he has a dog
הילדים שיש להם אופניים = the kids who have bikes | the kids who has bikes | the kids which have bikes | the kids who they have bikes
האישה שהיא רופאה = the woman who is a doctor | the woman who are a doctor | the woman which is a doctor | the woman who she is a doctor
הבנים שנמצאים בחצר = the boys who are in the yard | the boys who is in the yard | the boys which are in the yard | the boys who they are in the yard
// --- who בעבר ובעתיד ---
הילדה ששברה את החלון = the girl who broke the window | the girl which broke the window | the girl who breaked the window | the girl who she broke the window
האנשים שהיו שם = the people who were there | the people who was there | the people which were there | the people who they were there
האיש שהתקשר אתמול = the man who called yesterday | the man which called yesterday | the man who he called yesterday | the man what called yesterday
הילד שינצח = the boy who will win | the boy which will win | the boy who will wins | the boy who he will win
// --- that / which: יחיד ורבים ---
הרכבת שמגיעה בשמונה = the train that arrives at eight | the train who arrives at eight | the train that arrive at eight | the train that it arrives at eight
הרכבות שמגיעות בבוקר = the trains that arrive in the morning | the trains that arrives in the morning | the trains who arrive in the morning | the trains that they arrive in the morning
המשחק שמתחיל עכשיו = the game that is starting now | the game who is starting now | the game that are starting now | the game that it is starting now
הדלת שנפתחה = the door that opened | the door who opened | the door that it opened | the door what opened
החנויות שנסגרות מוקדם = the stores that close early | the stores that closes early | the stores who close early | the stores what close early
// --- ש... ואז מישהו עושה ---
האוכל שאכלנו = the food that we ate | the food who we ate | the food that we ate it | the food what we ate
הסיפור שסיפרת = the story that you told | the story who you told | the story that you told it | the story what you told
המתנה שהוא נתן לי = the present that he gave me | the present who he gave me | the present that he gave me it | the present what he gave me
השמלה שהיא לובשת = the dress which she is wearing | the dress who she is wearing | the dress which she is wearing it | the dress what she is wearing
הספרים שהם קוראים = the books which they read | the books who they read | the books which they read them | the books what they read
המילים שלמדתם = the words that you learned | the words who you learned | the words that you learned them | the words what you learned
הילד שפגשתי = the boy who I met | the boy which I met | the boy who I met him | the boy what I met
החברים שהזמנו = the friends who we invited | the friends which we invited | the friends who we invited them | the friends what we invited
המורה שאנחנו אוהבים = the teacher who we love | the teacher which we love | the teacher who we love him | the teacher what we love || המורה שאנחנו אוהבות =
// --- where ---
המלון שבו ישנו = the hotel where we slept | the hotel which we slept | the hotel where we slept there | the hotel who we slept
הכיתה שבה אתם לומדים = the classroom where you study | the classroom which you study | the classroom where you study there | the classroom what you study
הרחוב שבו היא גרה = the street where she lives | the street which she lives | the street where she lives there | the street where she live
הכפר שבו הם גרו = the village where they lived | the village which they lived | the village where they lived there | the village who they lived
המקום שבו שמתי את זה = the place where I put it | the place which I put it | the place where I put it there | the place who I put it
// --- whose ---
הילדה שאח שלה בכיתה שלי = the girl whose brother is in my class | the girl who her brother is in my class | the girl who's brother is in my class | the girl which brother is in my class
השכנים שהכלב שלהם נובח = the neighbors whose dog barks | the neighbors who their dog barks | the neighbors who's dog barks | the neighbors which dog barks
האיש שהבת שלו זמרת = the man whose daughter is a singer | the man who his daughter is a singer | the man whose his daughter is a singer | the man which daughter is a singer
החברה שהבית שלה גדול = the friend whose house is big | the friend who her house is big | the friend who's house is big | the friend whose house are big
// --- משפטים שלמים ---
זאת האישה שעזרה לנו = This is the woman who helped us | This is the woman which helped us | This is the woman who she helped us | This is the woman who helped we
אלה הילדים שניצחו = These are the kids who won | These are the kids which won | This are the kids who won | These are the kids who they won
זה העט שרציתי = This is the pen that I wanted | This is the pen who I wanted | This is the pen that I wanted it | This is the pen what I wanted
אלה הנעליים שאני רוצה = These are the shoes that I want | These are the shoes who I want | These are the shoes that I want them | This are the shoes that I want
אנחנו צריכים מישהו שיודע לבשל = We need someone who can cook | We need someone which can cook | We need someone who cans cook | We need someone who he can cook || אנחנו צריכות מישהו שיודע לבשל =
אין פה אף אחד שמדבר רוסית = There is no one here who speaks Russian | There is no one here which speaks Russian | There is no one here who speak Russian | There is no one here what speaks Russian

=== en-passive | סביל: is made, was written | The passive: is made, was written
--- A
// --- is / are, was / were + צורה שלישית ---
מיוצר (יחיד, הווה) = is made | is make | is making | are made # make
מיוצרים (רבים, הווה) = are made | is made | are make | are making # make
נכתב (יחיד, עבר) = was written | was wrote | were written | was write # write
נכתבו (רבים, עבר) = were written | was written | were wrote | were write # write
נבנה (יחיד, עבר) = was built | was build | were built | was builded # build
נבנו (רבים, עבר) = were built | was built | were build | were builded # build
נמכר (יחיד, הווה) = is sold | is sell | is selled | are sold # sell
נמצאו (רבים, עבר) = were found | was found | were find | were finded # find
// --- הווה: is / are ---
המכונית הזאת מיוצרת ביפן = This car is made in Japan | This car made in Japan | This car is make in Japan | This car is making in Japan
המכוניות האלה מיוצרות ביפן = These cars are made in Japan | These cars is made in Japan | These cars made in Japan | These cars are make in Japan
אנגלית מדוברת בהרבה מדינות = English is spoken in many countries | English is spoke in many countries | English spoken in many countries | English is speaking in many countries
גבינה עשויה מחלב = Cheese is made from milk | Cheese is make from milk | Cheese made from milk | Cheese are made from milk
הכיתה מנוקה כל יום = The classroom is cleaned every day | The classroom cleaned every day | The classroom is cleaning every day | The classroom are cleaned every day
הספרים נמכרים כאן = The books are sold here | The books is sold here | The books are sell here | The books are selled here
ארוחת הצהריים מוגשת בשתים עשרה = Lunch is served at twelve | Lunch is serve at twelve | Lunch served at twelve | Lunch is serving at twelve
המכתבים נשלחים כל בוקר = The letters are sent every morning | The letters is sent every morning | The letters are send every morning | The letters are sended every morning
// --- עבר: was / were ---
הספר הזה נכתב בשנת 1990 = This book was written in 1990 | This book was wrote in 1990 | This book were written in 1990 | This book written in 1990
הבית נבנה לפני מאה שנה = The house was built a hundred years ago | The house was build a hundred years ago | The house were built a hundred years ago | The house built a hundred years ago
האופניים שלי נגנבו = My bike was stolen | My bike was stole | My bike were stolen | My bike stolen
הכוס נשברה על ידי הילד = The glass was broken by the boy | The glass was broke by the boy | The glass were broken by the boy | The glass was breaked by the boy
הוזמנו למסיבה = We were invited to the party | We was invited to the party | We were invite to the party | We invited to the party
התמונות צולמו בפריז = The pictures were taken in Paris | The pictures was taken in Paris | The pictures were took in Paris | The pictures were taked in Paris
הטלפון הומצא בשנת 1876 = The telephone was invented in 1876 | The telephone invented in 1876 | The telephone was invent in 1876 | The telephone were invented in 1876
נולדתי בחיפה = I was born in Haifa | I born in Haifa | I am born in Haifa | I was borned in Haifa
הכלב נמצא בפארק (מצאו אותו) = The dog was found in the park | The dog was find in the park | The dog was finded in the park | The dog found in the park
// --- by: על ידי מי? ---
הספר נכתב על ידי סופר מפורסם = The book was written by a famous writer | The book was written from a famous writer | The book was wrote by a famous writer | The book was written with a famous writer
העוגה הוכנה על ידי סבתא שלי = The cake was made by my grandma | The cake was made from my grandma | The cake was maked by my grandma | The cake made by my grandma
השיר הזה מושר על ידי ילדים = This song is sung by children | This song is sang by children | This song is sung from children | This song sung by children
התמונה צוירה על ידי אחותי = The picture was painted by my sister | The picture was painted from my sister | The picture was paint by my sister | The picture were painted by my sister
// --- שלילה ---
זה לא מיוצר בישראל = It isn't made in Israel | It doesn't made in Israel | It isn't make in Israel | It not made in Israel
לא הוזמנתי = I wasn't invited | I didn't invited | I weren't invited | I wasn't invite
החדרים לא נוקו = The rooms weren't cleaned | The rooms wasn't cleaned | The rooms didn't cleaned | The rooms weren't cleaning
השם שלי לא נכתב ככה = My name isn't written like this | My name doesn't written like this | My name isn't wrote like this | My name isn't write like this
// --- שאלות ---
איפה זה מיוצר? = Where is it made? | Where it is made? | Where does it made? | Where is it make?
מתי הבית נבנה? = When was the house built? | When the house was built? | When did the house built? | When was the house build?
האם זה נעשה ביד? = Is it made by hand? | Does it made by hand? | Is it make by hand? | Is it making by hand?
האם הוזמנת למסיבה? = Were you invited to the party? | Did you invited to the party? | Was you invited to the party? | Were you invite to the party?
על ידי מי נכתב הספר? = Who was the book written by? | Who did the book written by? | Who was the book wrote by? | Who the book was written by?
איפה נולדת? = Where were you born? | Where was you born? | Where did you born? | Where you were born?
// --- עתיד: will be ---
הבית ייבנה בשנה הבאה = The house will be built next year | The house will built next year | The house will be build next year | The house will is built next year
התוצאות יישלחו מחר = The results will be sent tomorrow | The results will sent tomorrow | The results will be send tomorrow | The results will are sent tomorrow
ארוחת הערב תוגש בשבע = Dinner will be served at seven | Dinner will served at seven | Dinner will be serve at seven | Dinner will is served at seven
// --- פעיל או סביל? ---
הכלב אכל את העוגה = The dog ate the cake | The dog was eaten the cake | The dog was ate the cake | The dog eated the cake
העוגה נאכלה על ידי הכלב = The cake was eaten by the dog | The cake ate by the dog | The cake was ate by the dog | The cake was eaten from the dog
אמא שלי הכינה את המרק = My mom made the soup | My mom was made the soup | My mom maked the soup | My mom was make the soup
המרק הוכן על ידי אמא שלי = The soup was made by my mom | The soup made by my mom | The soup was maked by my mom | The soup was made from my mom
המורה כתבה את המילים על הלוח = The teacher wrote the words on the board | The teacher was written the words on the board | The teacher writed the words on the board | The teacher was wrote the words on the board
המילים נכתבו על הלוח = The words were written on the board | The words was written on the board | The words wrote on the board | The words were wrote on the board
--- B
הפיצה הכי טובה מוכנת באיטליה = The best pizza is made in Italy | The goodest pizza is made in Italy | The best pizza is make in Italy | The best pizza made in Italy
האם הספר הזה נכתב באנגלית? = Was this book written in English? | Did this book written in English? | Was this book wrote in English? | Was this book written on English?
המכונית שלנו נשטפה אתמול = Our car was washed yesterday | Our car were washed yesterday | Ours car was washed yesterday | Our car was wash yesterday
הרבה עצים נשתלו בפארק = Many trees were planted in the park | Much trees were planted in the park | Many trees was planted in the park | Many trees were plant in the park
הילדים נלקחו לבית הספר באוטובוס = The children were taken to school by bus | The children was taken to school by bus | The children were took to school by bus | The childs were taken to school by bus
הבית שבו אני גר נבנה ב-1950 = The house where I live was built in 1950 | The house which I live was built in 1950 | The house where I live was build in 1950 | The house where I live were built in 1950 || הבית שבו אני גרה נבנה ב-1950 =
אם ירד גשם, המשחק יבוטל = If it rains, the game will be canceled | If it will rain, the game will be canceled | If it rains, the game will canceled | If it rains, the game will be cancel
הפרס ניתן לילדה שניצחה = The prize was given to the girl who won | The prize was gave to the girl who won | The prize was given to the girl which won | The prize given to the girl who won
איפה נמכרים הכרטיסים? = Where are the tickets sold? | Where the tickets are sold? | Where is the tickets sold? | Where do the tickets sold?
החדר שלי מנוקה פעם בשבוע = My room is cleaned once a week | My room is cleaning once a week | Mine room is cleaned once a week | My room are cleaned once a week
הכלב שלהם נמצא ליד הנהר (מצאו אותו) = Their dog was found near the river | There dog was found near the river | Their dog was find near the river | Their dog were found near the river
אף אחד לא הוזמן = Nobody was invited | Nobody were invited | Nobody wasn't invited | Nobody was invite
העוגיות האלה נאפו הבוקר = These cookies were baked this morning | This cookies were baked this morning | These cookies was baked this morning | These cookies were bake this morning
מתי נולדה אחותך? = When was your sister born? | When did your sister born? | When your sister was born? | When were your sister born?
השיעור יילמד על ידי מורה חדשה = The lesson will be taught by a new teacher | The lesson will be teached by a new teacher | The lesson will taught by a new teacher | The lesson will be taught from a new teacher
הכדור נבעט חזק מאוד = The ball was kicked very hard | The ball was kicked very hardly | The ball were kicked very hard | The ball was kick very hard
הטלפון שלי תוקן אתמול = My phone was fixed yesterday | My phone was fix yesterday | My phone is fixed yesterday | My phone were fixed yesterday
המילים האלה לא נכתבות נכון = These words aren't written correctly | These words isn't written correctly | These words aren't wrote correctly | These words aren't written correct
הסרט צולם בירושלים בשנה שעברה = The movie was filmed in Jerusalem last year | The movie were filmed in Jerusalem last year | The movie was filmed at Jerusalem last year | The movie was film in Jerusalem last year
האם ארוחת בוקר מוגשת כאן? = Is breakfast served here? | Does breakfast served here? | Is breakfast serve here? | Are breakfast served here?
שלושה ספרים נכתבו על ידי המורה שלנו = Three books were written by our teacher | Three books was written by our teacher | Three books were written by ours teacher | Three books were wrote by our teacher
הארנק שלה נגנב באוטובוס = Her wallet was stolen on the bus | She wallet was stolen on the bus | Her wallet was stole on the bus | Her wallet were stolen on the bus
אנגלית נלמדת בכל בתי הספר = English is taught in all schools | English is teached in all schools | English taught in all schools | English are taught in all schools
המתנות יינתנו לילדים מחר = The presents will be given to the kids tomorrow | The presents will given to the kids tomorrow | The presents will be gave to the kids tomorrow | The presents will be give to the kids tomorrow
--- C
// --- הווה: am / is / are + צורה שלישית ---
זה נעשה כל יום = It is done every day | It is did every day | It are done every day | It is do every day
הם נעשים ביד = They are done by hand | They is done by hand | They are did by hand | They are do by hand
הכלב מואכל פעמיים ביום = The dog is fed twice a day | The dog is feed twice a day | The dog is feeded twice a day | The dog are fed twice a day
החתולים מואכלים בבוקר = The cats are fed in the morning | The cats is fed in the morning | The cats are feed in the morning | The cats are feeded in the morning
הסיפור מסופר לילדים = The story is told to children | The story is tell to children | The story is telled to children | The story are told to children
הסיפורים מסופרים בעברית = The stories are told in Hebrew | The stories is told in Hebrew | The stories are telled in Hebrew | The stories are tell in Hebrew
אני מוזמן למסיבה = I am invited to the party | I is invited to the party | I am invite to the party | I invited to the party || אני מוזמנת למסיבה =
אתה מוזמן = You are invited | You is invited | You are invite | You invited
היא נקראת מיה = She is called Mia | She is call Mia | She called Mia | She is calling Mia
אנחנו נלקחים לבית הספר באוטו = We are taken to school by car | We is taken to school by car | We are took to school by car | We are take to school by car || אנחנו נלקחות לבית הספר באוטו =
הכרטיסים נבדקים בכניסה = The tickets are checked at the entrance | The tickets is checked at the entrance | The tickets are check at the entrance | The tickets are checking at the entrance
אורז מגודל בסין = Rice is grown in China | Rice is grew in China | Rice is growed in China | Rice are grown in China
// --- עבר: was / were + צורה שלישית ---
נשאלתי שאלה = I was asked a question | I were asked a question | I was ask a question | I am asked a question
נבחרת לקבוצה = You were chosen for the team | You was chosen for the team | You were chose for the team | You were choosed for the team
הוא נתפס = He was caught | He was catched | He were caught | He was catch
היא נראתה בפארק (ראו אותה) = She was seen in the park | She was saw in the park | She were seen in the park | She was see in the park
זה נלקח = It was taken | It was took | It were taken | It was taked
נשלחנו הביתה = We were sent home | We was sent home | We were send home | We were sended home
הם נשכחו = They were forgotten | They was forgotten | They were forgetted | They were forget
המפתחות נמצאו מתחת למיטה (מצאו אותם) = The keys were found under the bed | The keys was found under the bed | The keys were finded under the bed | The keys were find under the bed
האוכל נאכל = The food was eaten | The food was ate | The food were eaten | The food was eated
המכוניות נמכרו = The cars were sold | The cars was sold | The cars were selled | The cars were sell
השירים נכתבו בעברית = The songs were written in Hebrew | The songs was written in Hebrew | The songs were wrote in Hebrew | The songs were writed in Hebrew
הארמון נבנה על ידי מלך = The palace was built by a king | The palace was build by a king | The palace was built from a king | The palace built by a king
התמונה צולמה על ידי אבא שלי = The picture was taken by my dad | The picture was took by my dad | The picture was taken from my dad | The picture were taken by my dad
// --- שלילה ---
זה לא נעשה ככה = It isn't done like this | It doesn't done like this | It isn't did like this | It not done like this
הם לא מיוצרים כאן = They aren't made here | They isn't made here | They don't made here | They aren't make here
אני לא מוזמן = I am not invited | I don't invited | I am not invite | I not invited || אני לא מוזמנת =
הוא לא נבחר = He wasn't chosen | He weren't chosen | He didn't chosen | He wasn't chose
לא נשאלנו = We weren't asked | We wasn't asked | We didn't asked | We weren't ask
המכתב לא נשלח = The letter wasn't sent | The letter didn't sent | The letter weren't sent | The letter wasn't send
הכרטיסים לא נמכרו = The tickets weren't sold | The tickets wasn't sold | The tickets didn't sold | The tickets weren't selled
// --- שאלות ---
האם זה נמכר כאן? = Is it sold here? | Does it sold here? | Is it sell here? | Are it sold here?
האם הם מיוצרים בסין? = Are they made in China? | Do they made in China? | Is they made in China? | Are they make in China?
האם הוא הוזמן? = Was he invited? | Did he invited? | Were he invited? | Was he invite?
האם הם נמצאו? (מצאו אותם) = Were they found? | Did they found? | Was they found? | Were they finded?
האם זה יוצר בישראל? = Was it made in Israel? | Did it made in Israel? | Was it make in Israel? | Were it made in Israel?
איפה זה נמצא? (איפה מצאו את זה) = Where was it found? | Where it was found? | Where did it found? | Where was it find?
מתי זה נכתב? = When was it written? | When it was written? | When did it written? | When was it wrote?
איך זה נעשה? (הווה) = How is it done? | How it is done? | How does it done? | How is it did?
על ידי מי זה צויר? = Who was it painted by? | Who did it painted by? | Who it was painted by? | Who was it paint by?
כמה ספרים נמכרו? = How many books were sold? | How many books was sold? | How many books did sold? | How much books were sold?
// --- עתיד: will be ---
זה ייעשה מחר = It will be done tomorrow | It will done tomorrow | It will be did tomorrow | It will be do tomorrow
תוזמנו למסיבה = You will be invited to the party | You will invited to the party | You will be invite to the party | You will are invited to the party
הם יישלחו הביתה = They will be sent home | They will sent home | They will be send home | They will are sent home
הוא לא ייבחר = He won't be chosen | He won't chosen | He won't be chose | He won't be choose
// --- פעיל או סביל? ---
המורה שאלה שאלה = The teacher asked a question | The teacher was ask a question | The teacher asking a question | The teacher did asked a question
הילד שבר את החלון = The boy broke the window | The boy was broken the window | The boy breaked the window | The boy was broke the window
החלון נשבר על ידי הילד = The window was broken by the boy | The window broke by the boy | The window was breaked by the boy | The window was broken from the boy
הם בנו את הגשר = They built the bridge | They were built the bridge | They builded the bridge | They was built the bridge
הגשר נבנה על ידם = The bridge was built by them | The bridge was built by they | The bridge built by them | The bridge was build by them
סבא מספר את הסיפור = Grandpa tells the story | Grandpa is tell the story | Grandpa tell the story | Grandpa is tells the story
הסיפור מסופר על ידי סבא = The story is told by Grandpa | The story is tell by Grandpa | The story told by Grandpa | The story is told from Grandpa

=== en-gerund-phrasal | to או ‎-ing, ופעלים עם מילת יחס (get up, look for) | to or -ing, and phrasal verbs (get up, look for)
--- A
// --- פועל + to ---
אני רוצה ללכת = I want to go | I want go | I want going | I want to going
הוא צריך ללמוד = He needs to study | He needs study | He needs studying | He need to study
החלטנו להישאר = We decided to stay | We decided stay | We decided staying | We decided to stayed
אני מקווה לראות אותך = I hope to see you | I hope see you | I hope seeing you | I hope to seeing you
היא מתכננת לנסוע = She plans to travel | She plans travel | She plans traveling | She plan to travel
הוא לומד לשחות = He is learning to swim | He is learning swim | He is learning to swimming | He is learn to swim
הבטחתי לעזור = I promised to help | I promised help | I promised helping | I promised to helped
אל תשכח להתקשר = Don't forget to call | Don't forget call | Don't forget to calling | Don't forget to called
ניסיתי לפתוח את הדלת = I tried to open the door | I tried open the door | I tried to opening the door | I tried to opened the door
// --- פועל + ing ---
אני נהנה לקרוא = I enjoy reading | I enjoy to read | I enjoy read | I enjoy to reading || אני נהנית לקרוא =
סיימתי לאכול = I finished eating | I finished to eat | I finished eat | I finished to eating
תפסיק לדבר! = Stop talking! | Stop to talk! | Stop talk! | Stop to talking!
היא ממשיכה לצחוק = She keeps laughing | She keeps to laugh | She keeps laugh | She keep laughing
אכפת לך לחכות? = Do you mind waiting? | Do you mind to wait? | Do you mind wait? | Are you mind waiting?
אני אוהב לשחות = I love swimming | I love swim | I love swiming | I am love swimming || אני אוהבת לשחות =
הוא שונא לרוץ = He hates running | He hates run | He hate running | He hates runing
// --- אחרי at, for, before, after ---
אני טוב בציור = I am good at drawing | I am good at draw | I am good at to draw | I good at drawing || אני טובה בציור =
תודה שעזרת לי = Thank you for helping me | Thank you for help me | Thank you for to help me | Thank you for helped me
צחצח שיניים לפני השינה = Brush your teeth before going to bed | Brush your teeth before go to bed | Brush your teeth before to go to bed | Brush your teeth before goes to bed
הוא הלך הביתה אחרי שסיים לעבוד = He went home after finishing work | He went home after finish work | He went home after to finish work | He went home after finished work
// --- פעלים עם מילת יחס ---
לקום (מהמיטה) = get up | get on | get in | get down
להתעורר = wake up | wake on | get wake | wake out
להדליק (אור, טלוויזיה) = turn on | turn off | turn in | open on
לכבות (אור, טלוויזיה) = turn off | turn on | turn of | close off
לחפש = look for | look at | look after | look on
לטפל ב... / לשמור על... = look after | look for | look at | look behind
להרים = pick up | pick on | pick off | put up
ללבוש = put on | put off | put in | take off
להוריד (בגד) = take off | take of | put off | take down
לוותר = give up | give out | give off | give away
לגלות = find out | find up | look out | find off
לחזור = come back | come in | come on | come up
לשבת = sit down | sit off | seat down | sit on
לעמוד / לקום = stand up | stand on | stand in | stay up
לצאת (לבלות) = go out | go off | go up | go on
לגדול (להתבגר) = grow up | grow on | grow in | get up
לברוח = run away | run out | run on | run up
למהר = hurry up | hurry on | hurry out | harry up
לזרוק (לפח) = throw away | throw off | throw in | throw on
למדוד (בגד) = try on | try in | try up | try of
// --- משפטים ---
אני קם בשבע כל בוקר = I get up at seven every morning | I get up in seven every morning | I gets up at seven every morning | I am get up at seven every morning || אני קמה בשבע כל בוקר =
תדליק את האור, בבקשה = Turn on the light, please | Open the light, please | Turn in the light, please | Turn the light, please
תכבה את הטלוויזיה = Turn off the TV | Close the TV | Turn of the TV | Turn off to the TV
תכבה אותה (את הטלוויזיה) = Turn it off | Turn off it | Turn her off | Turn it of
אני מחפש את המפתחות שלי = I am looking for my keys | I am looking my keys | I am looking at my keys | I am looking after my keys || אני מחפשת את המפתחות שלי =
תלבש את המעיל = Put on your coat | Put your coat | Put in your coat | Dress your coat
תוריד את הנעליים = Take off your shoes | Take of your shoes | Take down your shoes | Put off your shoes
תוריד אותן (את הנעליים) = Take them off | Take off them | Take it off | Take they off
אל תוותר! = Don't give up! | Don't give! | Don't give off! | Don't giving up!
גדלתי בחיפה = I grew up in Haifa | I grew in Haifa | I growed up in Haifa | I grow up in Haifa
--- B
אתמול החלטתי ללמוד גיטרה = Yesterday I decided to learn guitar | Yesterday I decided learning guitar | Yesterday I decide to learn guitar | Yesterday I decided learn guitar
היא תמיד קמה מוקדם יותר ממני = She always gets up earlier than me | She always get up earlier than me | She gets always up earlier than me | She always gets up earlier then me
האם סיימת לקרוא את הספר? = Have you finished reading the book? | Have you finished to read the book? | Have you finish reading the book? | Did you finished reading the book?
אם לא תפסיק לצעוק, אלך הביתה = If you don't stop shouting, I will go home | If you don't stop to shout, I will go home | If you won't stop shouting, I will go home | If you don't stop shout, I will go home
חיפשתי את הכלב כשהתקשרת (באותו רגע) = I was looking for the dog when you called | I was looking the dog when you called | I were looking for the dog when you called | I was looking for the dog when you call
הילד שמצא את זה רוצה לדבר איתך = The boy who found it wants to talk to you | The boy which found it wants to talk to you | The boy who found it wants talk to you | The boy who found it want to talk to you
האור כובה על ידי המורה = The light was turned off by the teacher | The light was turn off by the teacher | The light turned off by the teacher | The light was turned of by the teacher
אנחנו צריכים לגלות איפה הוא גר = We need to find out where he lives | We need find out where he lives | We need to find out where he live | We need finding out where he lives || אנחנו צריכות לגלות איפה הוא גר =
אני לא אוהב לקום מוקדם בשבת = I don't like getting up early on Saturday | I don't like getting up early in Saturday | I don't like get up early on Saturday | I doesn't like getting up early on Saturday || אני לא אוהבת לקום מוקדם בשבת =
כשאהיה גדול, אני רוצה להיות טייס = When I grow up, I want to be a pilot | When I will grow up, I want to be a pilot | When I grow up, I want be a pilot | When I grow up, I want being a pilot || כשאהיה גדולה, אני רוצה להיות טייסת =
היא מעולם לא ניסתה לגלוש = She has never tried to surf | She has never try to surf | She have never tried to surf | She has never tried surf
תוריד את הכובע בכיתה, בבקשה = Take off your hat in class, please | Take of your hat in class, please | Take off you hat in class, please | Put off your hat in class, please
הוא טוב יותר ממני בשחייה = He is better than me at swimming | He is better than me at swim | He is more good than me at swimming | He is better then me at swimming
אתה חייב להפסיק לאכול כל כך הרבה סוכר = You must stop eating so much sugar | You must stop to eat so much sugar | You must stop eating so many sugar | You must to stop eating so much sugar
הם יחזרו מחר בערב = They will come back tomorrow evening | They will came back tomorrow evening | They will back tomorrow evening | They will comes back tomorrow evening
האם אכפת לך לפתוח את החלון? = Do you mind opening the window? | Do you mind to open the window? | Does you mind opening the window? | Do you mind open the window?
שכחתי לכבות את האור בחדר שלי = I forgot to turn off the light in my room | I forgot turn off the light in my room | I forgot to turn of the light in my room | I forgetted to turn off the light in my room
אחותי מטפלת בתינוק של השכנים = My sister looks after the neighbors' baby | My sister looks for the neighbors' baby | My sister look after the neighbors' baby | My sister is look after the neighbors' baby
למה הפסקת לנגן בפסנתר? = Why did you stop playing the piano? | Why did you stop to play the piano? | Why did you stopped playing the piano? | Why you stopped playing the piano?
מדדתי את הנעליים, אבל הן היו קטנות מדי = I tried on the shoes, but they were too small | I tried in the shoes, but they were too small | I tried on the shoes, but they was too small | I tried on the shoes, but they were to small
אנחנו מקווים לבקר אתכם בקיץ = We hope to visit you in the summer | We hope visiting you in the summer | We hope to visit you on the summer | We hopes to visit you in the summer || אנחנו מקוות לבקר אתכם בקיץ =
אל תזרוק את זה! = Don't throw it away! | Don't throw away it! | Don't throwing it away! | Not throw it away!
הוא סיים לאכול ויצא לשחק = He finished eating and went out to play | He finished to eat and went out to play | He finished eating and goed out to play | He finished eating and went out play
היא לא רצתה לשבת לידי = She didn't want to sit next to me | She didn't want sit next to me | She didn't wanted to sit next to me | She didn't want to sit next to I
תודה שהזמנתם אותנו = Thank you for inviting us | Thank you for invite us | Thank you for inviting we | Thank you to inviting us
--- C
// --- פועל + to, בגופים ובזמנים שונים ---
הוא רוצה לבוא = He wants to come | He wants come | He wants coming | He want to come
היא רצתה לשיר = She wanted to sing | She wanted sing | She wanted singing | She wanted to sang
אנחנו צריכים לעזוב עכשיו = We need to leave now | We need leave now | We need leaving now | We needs to leave now || אנחנו צריכות לעזוב עכשיו =
הם החליטו לחכות = They decided to wait | They decided wait | They decided waiting | They decided to waited
מה החלטת לעשות? = What did you decide to do? | What did you decide do? | What did you decided to do? | What did you decide doing?
אנחנו מקווים לנצח = We hope to win | We hope win | We hope winning | We hope to winning || אנחנו מקוות לנצח =
הוא מקווה לקבל כלב = He hopes to get a dog | He hopes get a dog | He hopes getting a dog | He hope to get a dog
הם מתכננים לבנות בית = They plan to build a house | They plan build a house | They plan building a house | They plans to build a house
תכננתי לבוא = I planned to come | I planned come | I planned coming | I planned to came
אחותי לומדת לנהוג = My sister is learning to drive | My sister is learning drive | My sister is learning to driving | My sister is learn to drive
למדתי לרכוב על אופניים = I learned to ride a bike | I learned ride a bike | I learned to riding a bike | I learned to rode a bike
הוא הבטיח לבוא = He promised to come | He promised come | He promised coming | He promised to came
הם הבטיחו לא לאחר = They promised not to be late | They promised to not late | They promised not be late | They promised don't be late
שכחת לסגור את הדלת = You forgot to close the door | You forgot close the door | You forgot to closed the door | You forgetted to close the door
הוא מנסה להבין = He is trying to understand | He is trying understand | He is trying to understanding | He is try to understand
ננסה לעזור = We will try to help | We will try help | We will try to helping | We will tries to help
// --- פועל + ing, בגופים ובזמנים שונים ---
היא נהנית לרקוד = She enjoys dancing | She enjoys to dance | She enjoys dance | She enjoy dancing
נהנינו לשחק = We enjoyed playing | We enjoyed to play | We enjoyed play | We enjoyed to playing
האם אתה נהנה ללמוד אנגלית? = Do you enjoy learning English? | Do you enjoy to learn English? | Do you enjoy learn English? | Are you enjoy learning English?
הוא סיים לכתוב = He finished writing | He finished to write | He finished write | He finished writting
עוד לא סיימנו לאכול = We haven't finished eating yet | We haven't finished to eat yet | We haven't finished eat yet | We haven't finish eating yet
הם הפסיקו לשחק = They stopped playing | They stopped to play | They stopped play | They stoped playing
הפסיק לרדת גשם = It stopped raining | It stopped to rain | It stopped rain | It stoped raining
הוא ממשיך לשאול = He keeps asking | He keeps to ask | He keeps ask | He keep asking
תמשיך לנסות! = Keep trying! | Keep to try! | Keep try! | Keep triing!
לא אכפת לי לחכות = I don't mind waiting | I don't mind to wait | I don't mind wait | I am not mind waiting
היא אוהבת לצייר = She loves drawing | She loves draw | She love drawing | She is loves drawing
אנחנו שונאים לחכות = We hate waiting | We hate wait | We hates waiting | We are hate waiting || אנחנו שונאות לחכות =
היא טובה בבישול = She is good at cooking | She is good at cook | She is good at to cook | She good at cooking
תודה שבאת = Thank you for coming | Thank you for come | Thank you for to come | Thank you for came
תודה שחיכיתם = Thank you for waiting | Thank you for wait | Thank you for to wait | Thank you for waited
שטוף ידיים לפני האוכל = Wash your hands before eating | Wash your hands before eat | Wash your hands before to eat | Wash your hands before ate
אחרי הצפייה בסרט הלכנו לישון = After watching the movie, we went to bed | After watch the movie, we went to bed | After to watch the movie, we went to bed | After watched the movie, we went to bed
// --- פעלים עם מילת יחס: הווה, עבר, עתיד ---
הוא קם בשש = He gets up at six | He get up at six | He gets up in six | He getting up at six
קמתי מאוחר היום = I got up late today | I getted up late today | I got up lately today | I gotted up late today
מתי תקום מחר? = When will you get up tomorrow? | When you will get up tomorrow? | When will you got up tomorrow? | When will you get tomorrow?
התעוררתי בחמש = I woke up at five | I woke up in five | I wake up at five | I woked up at five
היא הדליקה את הרדיו = She turned on the radio | She turned in the radio | She opened the radio | She turn on the radio
כיבינו את המחשבים = We turned off the computers | We turned of the computers | We turn offed the computers | We turned off from the computers
היא מחפשת עבודה = She is looking for a job | She is looking a job | She is looking after a job | She is look for a job
חיפשנו אותך = We looked for you | We looked you | We looked you for | We looked at you
אני אחפש את זה = I will look for it | I will look it for | I will look it | I will looking for it
מי מטפל בכלב שלך? = Who looks after your dog? | Who looks for your dog? | Who look after your dog? | Who looks your dog after?
הוא הרים את התיק = He picked up the bag | He pick up the bag | He picked on the bag | He picked up to the bag
אמא תאסוף אותנו מבית הספר = Mom will pick us up from school | Mom will pick up us from school | Mom will pick we up from school | Mom will picks us up from school
הוא לבש מעיל = He put on a coat | He putted on a coat | He put in a coat | He put on coat
היא הורידה את המשקפיים = She took off her glasses | She taked off her glasses | She took of her glasses | She took down her glasses
הם אף פעם לא מוותרים = They never give up | They never gives up | They give never up | They never give
גילינו את האמת = We found out the truth | We finded out the truth | We found up the truth | We founded out the truth
הוא חזר הביתה מאוחר = He came back home late | He comed back home late | He came back to home late | He came back home lately
מתי תחזרו? = When will you come back? | When you will come back? | When will you came back? | When will you back?
שבו, בבקשה = Sit down, please | Seat down, please | Sit downs, please | Sitting down, please
כולם נעמדו = Everyone stood up | Everyone standed up | Everyone stood on | Everyone stand up
אנחנו יוצאים הערב = We are going out tonight | We are going off tonight | We going out tonight | We are go out tonight || אנחנו יוצאות הערב =
איפה גדלת? = Where did you grow up? | Where did you grew up? | Where you grew up? | Where did you grow?
החתול ברח = The cat ran away | The cat runned away | The cat run away | The cat was ran away
מהרו! = Hurry up! | Hurry on! | Hurry upp! | Harry up!
זרקתי את הנעליים הישנות = I threw away my old shoes | I throwed away my old shoes | I threw away my shoes old | I threw of my old shoes
// --- עם it, them: באמצע ---
תדליק אותו (את האור) = Turn it on | Turn on it | Turn him on | Turn it in
תרים את זה = Pick it up | Pick up it | Pick it on | Picks it up
תלבש אותו (את המעיל) = Put it on | Put on it | Put him on | Put it in
אל תזרוק אותם = Don't throw them away | Don't throw away them | Don't throw they away | Don't throws them away
את יכולה למדוד את זה = You can try it on | You can try on it | You can to try it on | You can tries it on

`;

const LEVELS_EN = [];   // the A parts, in order
const LEVEL_B_EN = {};  // the B parts, by level id
const LEVEL_C_EN = {};  // the C parts (more forms), by level id

// Read the big text above into the three lists.
// (The game's old names: a level's "english" = the name shown first, here the Hebrew one;
// its "hebrew" = the name in the language you learn, here English.)
(function readEnglishCourse() {
  let level = null, part = "", lines = [];
  const close = () => {
    if (level && part) {
      const list = deLines(lines.join("\n"), "levels-en.js " + level.id + " " + part);
      if (part === "A") level.words = list;
      if (part === "B" && list.length) { LEVEL_B_EN[level.id] = list; level.noB = false; }
      if (part === "C" && list.length) LEVEL_C_EN[level.id] = list;
    }
    lines = [];
  };
  for (const raw of ENGLISH_COURSE.split(/\r?\n/)) {
    const line = raw.trim();
    const heading = line.match(/^---\s*([ABC])\b/);
    if (line.startsWith("===")) {
      close();
      const [id, hebrew, english, extra] = line.slice(3).split("|").map((s) => s.trim());
      level = { id: "level-" + id, english: hebrew, hebrew: english, words: [], basics: extra === "basics", noB: true };
      LEVELS_EN.push(level);
      part = "";
    } else if (heading) { close(); part = heading[1]; }
    else lines.push(raw);
  }
  close();
})();
