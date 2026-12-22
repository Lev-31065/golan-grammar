// word-extra-he.js — 300 everyday Hebrew words for WORD BY WORD only (Daniel 2026-12-22: "if you need to update
// the question decks with more single words, do that"). The course's levels have few single words after the first
// levels, so these are mixed in (word-game.js wbBuildPool). Easiest first. None of them is in the course already.
// Written by Claude 2026-12-22; nobody who speaks Hebrew has checked them yet.
// One per line: English | Hebrew (with nikud: the game shows it and reads it; the boxes use the everyday spelling).
const WB_EXTRA_HE = `
I | אֲנִי
what | מָה
who | מִי
man | אִישׁ
woman | אִשָּׁה
son | בֵּן
brother | אָח
sister | אָחוֹת
coffee | קָפֶה
tea | תֵּה
we | אֲנַחְנוּ
where | אֵיפֹה
when (question) | מָתַי
how | אֵיךְ
why | לָמָּה
very | מְאֹד
also | גַּם
now | עַכְשָׁו
tomorrow | מָחָר
yesterday | אֶתְמוֹל
there is | יֵשׁ
there isn't | אֵין
room | חֶדֶר
money | כֶּסֶף
work (job) | עֲבוֹדָה
phone | טֶלֶפוֹן
word | מִלָּה
hand | יָד
head | רֹאשׁ
eye | עַיִן
beautiful | יָפֶה
hot (temperature) | חַם
cold | קַר
happy | שָׂמֵחַ
tired | עָיֵף
hungry | רָעֵב
to come | לָבוֹא
to give | לָתֵת
to take | לָקַחַת
to want | לִרְצוֹת
to know (a fact) | לָדַעַת
to love | לֶאֱהֹב
to be | לִהְיוֹת
only | רַק
with | עִם
but | אֲבָל
or | אוֹ
maybe | אוּלַי
sorry (excuse me) | סְלִיחָה
kitchen | מִטְבָּח
apartment | דִּירָה
computer | מַחְשֵׁב
question | שְׁאֵלָה
answer | תְּשׁוּבָה
time (duration) | זְמַן
year | שָׁנָה
hour | שָׁעָה
week | שָׁבוּעַ
minute | דַּקָּה
evening | עֶרֶב
sad | עָצוּב
easy | קַל
difficult | קָשֶׁה
to say | לְהַגִּיד
to sit | לָשֶׁבֶת
to stand | לַעֲמֹד
to run | לָרוּץ
to open | לִפְתֹּחַ
to close | לִסְגֹּר
to think | לַחְשֹׁב
to ask (a question) | לִשְׁאֹל
to help | לַעֲזֹר
to wait | לְחַכּוֹת
always | תָּמִיד
a lot | הַרְבֵּה
a little | קְצָת
how much / how many | כַּמָּה
if | אִם
because | כִּי
meat | בָּשָׂר
chicken (as food) | עוֹף
cheese | גְּבִינָה
rice | אֹרֶז
salt | מֶלַח
sugar | סֻכָּר
juice | מִיץ
wine | יַיִן
cake | עוּגָה
fruit | פְּרִי
banana | בָּנָנָה
orange (fruit) | תַּפּוּז
tomato | עַגְבָנִיָּה
salad | סָלָט
soup | מָרָק
meal | אֲרוּחָה
plate | צַלַּחַת
cup (mug) | סֵפֶל
fork | מַזְלֵג
knife | סַכִּין
spoon | כַּף
bottle | בַּקְבּוּק
refrigerator | מְקָרֵר
key | מַפְתֵּחַ
wall | קִיר
floor (storey of a building) | קוֹמָה
toilet (restroom) | שֵׁרוּתִים
clock | שָׁעוֹן
grandfather | סָבָא
grandmother | סָבְתָא
baby | תִּינוֹק
parents | הוֹרִים
husband | בַּעַל
people (persons) | אֲנָשִׁים
foot / leg | רֶגֶל
mouth | פֶּה
nose | אַף
ear | אֹזֶן
tooth | שֵׁן
hair (on the head) | שֵׂעָר
face | פָּנִים
body | גּוּף
tall | גָּבוֹהַּ
short (height) | נָמוּךְ
long | אָרֹךְ
short (length) | קָצָר
sick (ill) | חוֹלֶה
healthy | בָּרִיא
rich | עָשִׁיר
poor | עָנִי
heavy | כָּבֵד
fast | מָהִיר
slow | אִטִּי
strong | חָזָק
weak | חַלָּשׁ
young | צָעִיר
old (person) | זָקֵן
clean | נָקִי
dirty | מְלֻכְלָךְ
full | מָלֵא
empty | רֵיק
expensive | יָקָר
cheap | זוֹל
to answer | לַעֲנוֹת
to cook | לְבַשֵּׁל
to sing | לָשִׁיר
to dance | לִרְקֹד
to swim | לִשְׂחוֹת
to travel (by vehicle) | לִנְסֹעַ
to fly | לָטוּס
to drive | לִנְהֹג
to wash (dishes) | לִשְׁטֹף
to clean | לְנַקּוֹת
to sell | לִמְכֹּר
to pay | לְשַׁלֵּם
to send | לִשְׁלֹחַ
to call (on the phone) | לְהִתְקַשֵּׁר
to laugh | לִצְחֹק
to cry | לִבְכּוֹת
clothes | בְּגָדִים
shirt | חֻלְצָה
pants | מִכְנָסַיִם
shoe | נַעַל
dress | שִׂמְלָה
hat | כּוֹבַע
coat | מְעִיל
store (shop) | חֲנוּת
market | שׁוּק
restaurant | מִסְעָדָה
hotel | מָלוֹן
bus | אוֹטוֹבּוּס
train | רַכֶּבֶת
taxi | מוֹנִית
airplane | מָטוֹס
station (bus or train stop) | תַּחֲנָה
road (for cars) | כְּבִישׁ
way (path) | דֶּרֶךְ
country (state) | מְדִינָה
world | עוֹלָם
ticket | כַּרְטִיס
trip (outing) | טִיּוּל
beach | חוֹף
again | שׁוּב
quickly | מַהֵר
something | מַשֶּׁהוּ
near (close by) | קָרוֹב
far | רָחוֹק
correct (right) | נָכוֹן
quiet | שָׁקֵט
sweet | מָתוֹק
tasty | טָעִים
important | חָשׁוּב
interesting | מְעַנְיֵן
funny | מַצְחִיק
nice (pleasant) | נֶחְמָד
smart (wise) | חָכָם
thirsty | צָמֵא
yellow | צָהֹב
brown | חוּם
ready | מוּכָן
to remember | לִזְכֹּר
to forget | לִשְׁכֹּחַ
to look for | לְחַפֵּשׂ
to find | לִמְצֹא
to put | לָשִׂים
to bring | לְהָבִיא
to come back (return) | לַחֲזֹר
to go out (leave) | לָצֵאת
to go up | לַעֲלוֹת
to go down | לָרֶדֶת
to fall | לִפֹּל
to finish | לְסַיֵּם
to visit | לְבַקֵּר
to try | לְנַסּוֹת
to use | לְהִשְׁתַּמֵּשׁ
office | מִשְׂרָד
price | מְחִיר
message (text) | הוֹדָעָה
letter (mail) | מִכְתָּב
problem | בְּעָיָה
idea | רַעְיוֹן
pen | עֵט
paper | נְיָר
student (m.) | תַּלְמִיד
doctor (m.) | רוֹפֵא
driver (m.) | נֶהָג
neighbor (m.) | שָׁכֵן
guest (m.) | אוֹרֵחַ
newspaper | עִתּוֹן
story | סִפּוּר
music | מוּזִיקָה
movie | סֶרֶט
game | מִשְׂחָק
picture (photo) | תְּמוּנָה
television | טֵלֵוִיזְיָה
sky | שָׁמַיִם
star | כּוֹכָב
rain | גֶּשֶׁם
snow | שֶׁלֶג
wind | רוּחַ
air | אֲוִיר
fire | אֵשׁ
summer | קַיִץ
winter | חֹרֶף
first | רִאשׁוֹן
last | אַחֲרוֹן
other (another) | אַחֵר
married (m.) | נָשׂוּי
simple | פָּשׁוּט
different | שׁוֹנֶה
angry | כּוֹעֵס
sure (certain) | בָּטוּחַ
free (not taken, available) | פָּנוּי
to get up | לָקוּם
to wake up | לְהִתְעוֹרֵר
to shower | לְהִתְקַלֵּחַ
to rest | לָנוּחַ
to go on a trip (to hike) | לְטַיֵּל
to draw | לְצַיֵּר
to hug | לְחַבֵּק
to smile | לְחַיֵּךְ
to jump | לִקְפֹּץ
to fix | לְתַקֵּן
to agree | לְהַסְכִּים
to choose | לִבְחֹר
love (noun) | אַהֲבָה
life | חַיִּים
help (noun) | עֶזְרָה
luck | מַזָּל
color | צֶבַע
place | מָקוֹם
number | מִסְפָּר
language | שָׂפָה
gift | מַתָּנָה
party | מְסִבָּה
end | סוֹף
ball | כַּדּוּר
box | קֻפְסָה
Saturday | שַׁבָּת
noon | צָהֳרַיִם
vacation | חֻפְשָׁה
chocolate | שׁוֹקוֹלָד
ice cream | גְּלִידָה
stomach (belly) | בֶּטֶן
finger | אֶצְבַּע
glasses (eyeglasses) | מִשְׁקָפַיִם
bicycle | אוֹפַנַּיִם
suitcase | מִזְוָדָה
library | סִפְרִיָּה
police | מִשְׁטָרָה
bird | צִפּוֹר
animal | חַיָּה
cloud | עָנָן
dream | חֲלוֹם
lesson (class) | שִׁעוּר
wide | רָחָב
narrow | צַר
deep | עָמֹק
dry | יָבֵשׁ
thin (slim) | רָזֶה
special | מְיֻחָד
`.trim().split("\n").map((line) => {
  const [english, hebrew] = line.split("|").map((part) => part.trim());
  return { english, hebrew };
}).filter((word) => word.english && word.hebrew);
