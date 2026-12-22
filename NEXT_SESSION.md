# Next session

## Where we stopped (2026-12-22, latest of all)
Live: **v 2026-12-22l** = **Word by Word (מִלָּה בְּמִלָּה)** rebuilt from Daniel's notes: the keyboard is laid out like his phone's (Gboard), Try is a bar above it, the questions follow YOUR level (up to 3 words, so short sentences too, with each word's wrong letters under that word), and 540 new short questions in `levels-short-he.js` fill the levels that had too few. https://lev-31065.github.io/golan-grammar/word/ . Details in STATE.md "Latest" and AGENTS.md "Word by Word".

## Next steps
1. Daniel plays Word by Word on his phone: does the keyboard feel like his own? Are sentences fun or too long (`WB.maxWords`, `WB.maxLetters` in word/word-rules.js)? Is the timing OK?
2. Have a Hebrew speaker look over `levels-short-he.js` (540 questions written by AI, now in every game) and word/word-extra-he.js (300 words).
3. Spanish / German / English courses: their short levels borrow from earlier ones; add short questions there too if Daniel wants.
4. More Golan Times ideas from Daniel.

## Where we stopped (2026-12-22k)
Live: **v 2026-12-22k** (22k: final letters are their own keys, on a real Israeli keyboard layout: "this is for learning spelling") = **Word by Word (מִלָּה בְּמִלָּה)**, the first Golan Times game: https://lev-31065.github.io/golan-grammar/word/ . Daniel's idea (a word-guessing game that goes through many words, green / yellow / gray, the voice, a word bank). Details in STATE.md "Latest" and AGENTS.md "Word by Word".
- Hebrew ~950 words (the course's single words + 300 new everyday words in word/word-extra-he.js). The boxes use the everyday spelling (שולחן, not שלחן); the card shows both.

## Next steps
1. Daniel plays Word by Word on his phone: are 6 tries right? Is the timing OK (flip speed, how long the card stays: `WB.flipGap`, `afterVoice` in word/word-rules.js)? Should the voice also read the English clue at the start? Any word whose spelling he'd type differently (add it to `WB_SPELLING`)?
2. Word order: today everyone starts at "dog, cat, house" (the course's order). Should players who know more start further in, or pick a topic?
3. Have a Hebrew speaker look over word/word-extra-he.js (300 words, nobody checked them).
4. More Golan Times ideas from Daniel.

## Where we stopped (2026-12-22, latest)
Live: **v 2026-12-22i**. 22f = OUR OWN RELAY SERVER (Metered, Daniel's free account, 20 GB a month). Daniel's 22e test said "Found the room, but the two phones can't reach each other" = exactly what a relay fixes. Tested in headless Edge (relay-only line opens in ~1 s); not yet on 2 real phones.

- **Daniel (2026-12-22): "The multiplayer works great which is amazing."** The relay fixed private rooms. Keep an eye on Metered's 20 GB a month.

- **v 2026-12-22g:** multiplying beyond the times table moved to AFTER algebra (part 5B, levels 80–83); every level before that stays inside the times table (details in STATE.md).

- **v 2026-12-22h:** no points popup after a race; the main page has two sections: 🕹️ Arcade (the 3 games) and 📰 Golan Times (grown-ups, "Coming soon").
- **v 2026-12-22i:** the private room screen sits at the top and stays above the phone keyboard.

## Next steps
1. **NEXT SESSION (Daniel's plan): Daniel tells Claude his ideas for the adult section, Golan Times** (name is a working title). Ask: what kind of things (games? reading? news-style practice?), which languages, logged-in only or not, and should it look different from the arcade.
2. Daniel keeps climbing the math course: anything else too hard to do in your head? (Rig: t-mathhard.js lists sums beyond the table.)
3. Still open: the math courses' Auto start, pictures and voice on a phone; the lag test (22a).

## Future plan: app store + ads (Daniel 2026-12-22: "probably in the future we could do app or website or both")
Nothing decided or built. What was explained:
- Today: a home-screen web app (manifest.json, no service worker yet). Hosting GitHub Pages; Supabase = logins, progress, decks, usage; PeerJS cloud = matchmaking; Metered = relay.
- Google Play, easy way: a Trusted Web Activity (wraps the site, updates stay instant). Needs a $25 Play account, Digital Asset Links at the domain ROOT (so: own domain, or a `lev-31065.github.io` repo), a service worker, a maskable icon, store pictures; new personal accounts may need a closed test (~12 testers, 2 weeks: check the current rule); Families policy (kids).
- Downloaded app (Capacitor, files inside): offline solo play, better chance on Apple's store; BUT every update goes through the store, and mixed versions in one room can break multiplayer; needs Node + Android Studio (Mac + Xcode for iPhone). Middle way: an app that downloads the newest files when online.
- Ads: website = AdSense (needs own domain; child-directed = non-personalized; EU/UK consent banner from a certified CMP). App = AdMob (app-ads.txt on a developer site; rewarded ads, e.g. an extra heart in the tower). Kids' rules either way. The paid deck door / school licenses may fit better.
- Suggested order: domain → Google Play → ads (rewarded first).

## Earlier (2026-12-22, late night)
Live: **v 2026-12-22e**. Details in STATE.md "Latest".
- Daniel: the tower "is much better"; the math course "is great", but some multiplying was too hard to do in your head → 22e: the 4 multiplying / dividing levels after "Times with tens" are mental-friendly now; the hard sums are a new LAST level "Big multiplying in your head".
- Private room still failed with "Couldn't connect to that room" → 22e: the message now says which problem it was (host's phone didn't answer / phones can't reach each other). A slot for a better relay server is ready (`TURN_CREDENTIALS_URL` in network.js).

## Next steps
1. Daniel and his opponent try the private room once more and tell Claude WHICH new message shows. "The host's phone didn't answer" = the host's game must stay open on screen. "Found the room, but the two phones can't reach each other" = needs the relay.
2. For the relay: Daniel signs up (free) at metered.ca/tools/openrelay, makes an app, and gives Claude the credentials address (`https://<app>.metered.live/api/v1/turn/credentials?apiKey=…`). Claude puts it in `TURN_CREDENTIALS_URL`, tests, uploads. The key is visible in the page's code (anyone could use our 20 GB); fine for now.
3. Daniel plays the multiplying levels again: easy enough in your head now?
4. Still open: the math courses' Auto start, pictures and voice on a phone; the lag test (22a).

## Earlier (2026-12-22, night)
Live: **v 2026-12-22d** (22c, the math courses, went up with it). Details in STATE.md "Latest".
- 22d: rooms stay joinable (the host's room is re-listed on the matchmaking server after the phone sleeps or the host goes to WhatsApp; a room is no longer wiped when it comes back; joiners retry); Capture the Flag: tap the Blue / Red box to join that team; Gamla Tower: bigger text, nicer look, 2 normal floors between questions, all question floors built from the start (first question ready at once), a grassy ground with a checkered finish at the bottom, a depth meter on the right.

## Next steps
1. Daniel and his opponent try a PRIVATE room again (one hosts, sends the code by WhatsApp, the other types it). Does it join now? If it still fails: which message shows ("No room with that code" or "Couldn't connect to that room")? The second one = the phones can't reach each other (NAT); the fix would be our own TURN server (e.g. Cloudflare's, which needs an account).
2. Daniel plays the new tower: is the bottom clear, is the text big enough, is the camera angle OK?
3. Still open: the math courses on a phone (Auto start, pictures, voice); the lag test (22a).
4. Later: a longer-question math add-on; a world leaderboard for the tower (on hold).


## Earlier (2026-12-22, evening)
Live: **v 2026-12-22c**. Details in STATE.md "Latest".
- 22c: TWO MATH COURSES: `mh` (Hebrew) and `me` (English), 98 levels from 1 + 1 to derivatives, short one-sentence word problems, pictures (line graphs, points, shapes) at the side of the race / tower and inside the quiz popup.

## Next steps
1. Daniel plays both math courses on a phone: is Auto's starting point right (everyone starts at "Adding up to 10" and climbs fast)? Are the pictures readable at the side of the race? Is the voice OK reading math?
2. Ideas Daniel mentioned for later: a LONGER-question math course (real word problems) as an add-on for a special game; a world leaderboard for the tower (on hold).
3. Still open: Daniel's phone test of the lag fix (22a).

## Earlier (2026-12-22, later)
Live: **v 2026-12-22b**. Everything is uploaded. Details in STATE.md "Latest".
- 22a: THE LAG FIX (too-big snapshots were silently dropped; the clock went backwards; a clock jump made the race forget passed gates = the repeated bounce-backs); tower ends after 10 questions with time records; more eagles / penguins / Savta.
- 22b: tower = a question every 2 floors, points only for questions = the streak (carries over between games, longest streak saved); German course: der/die/das note under the word card (a tester didn't know the difference).
- Daniel: hold off on a worldwide leaderboard. He will test the lag fix on phones.

## Next steps
1. Daniel's lag test: public race + Capture the Flag with someone else hosting. Still lag / bounce-backs / "Lost connection"?
2. Daniel plays the new tower (question every 2 floors, streak). Ask the German tester whether the der/die/das note helps.
3. Build the MATH COURSE once Daniel answers the open questions below.

## The math course: the first plan (2026-12-22; built as 22c, see above)
- A 5th course in course.js `COURSES` (`math`), so all 3 games, Auto (placement + ladder), spaced repetition, checkpoints and farm points work unchanged. A question = { english: "7 × 8", hebrew: "56", wrong: [...] } like any other.
- Questions made BY CODE (levels-math.js), not typed lists: each level = a small generator; finite facts (all of 0–12 × 0–12, addition / subtraction within 20) are listed fully; bigger ones (2-digit × 1-digit, equations) = a FIXED seeded set of ~40 per level, so spaced repetition can follow each question. Wrong answers = believable mistakes, made by rules: neighbour table facts (7×8 → 49, 63, 48), off by one / ten, + instead of ×, digit swap, sign mistake (algebra), forgetting to carry.
- Read out loud as words ("7 times 8" / "7 כפול 8"), not symbols.
- Ladder (about 40 levels; checkpoints after each part):
  - Part 1, arithmetic: + within 10, + within 20, − within 10, − within 20, 2-digit + / − without carrying, with carrying, missing number (__ + 7 = 12).
  - Part 2, multiplication (the biggest part): ×2 ×5 ×10; ×3 ×4; ×6; ×7; ×8; ×9; mixed 0–10; ×11 ×12; division facts (56 ÷ 8); missing factor (__ × 6 = 42); ×10 / ×100; 2-digit × 1-digit; 2-digit × 2-digit; long division with remainders.
  - Part 3, numbers: order of operations; negative numbers (+ − × ÷); fractions (half of, equivalent, + / − same bottom, × ÷); decimals; percent (10%, 25%, 50% of); powers and square roots; ratios.
  - Part 4, algebra: substitution (x = 3: 2x + 1); like terms (3x + 2x); one-step equations; two-step equations (2x + 3 = 11); brackets (2(x + 3)); x on both sides; inequalities; linear functions (slope / y-intercept); systems of 2 equations; exponent rules; factoring (x² + 5x + 6); quadratic equations.
- Open questions for Daniel: (1) interface language: Hebrew, English, or both (2 courses: math-he, math-en)? (2) word problems too (in Hebrew: math + language practice)? (3) how far: stop at algebra 1 (equations, factoring), or further (quadratics, functions, geometry)? (4) any age group in mind (where Auto should start new players)?

## Earlier (2026-12-21, late night)
Live: **v 2026-12-21n**. Everything is uploaded. Details in STATE.md "Latest".
- This session: a NEW third game, **Gamla Tower** (מִגְדַּל גַּמְלָא), https://lev-31065.github.io/golan-grammar/tower/ . Solo 3D: a ball bounces down a tower, drag left/right to spin it so the ball drops through the holes. A question floor with 3 narrow answer holes shows up 7 floors ahead (about every 3 s after an answer); a wrong hole costs 1 of 5 hearts. No red slices. Answers over ~8 words skipped. Daniel's first reaction: "ooooooh its so cool".
- Also: a 📤 Share button beside ☰ on every home screen and the all-games page (+ a tile in the menu); it shares that page's short link (…/racing/, …/ctf/, …/tower/ or the main page).
- Versions this session: 21j (the game), 21k (no red, wrong = heart, 5 hearts, questions ×2), 21l (floors 1.5× apart, narrower holes, ≤ 8 words), 21m (questions show earlier), 21n (share).

## Next steps
1. Daniel tries 📤 Share on his phone: does WhatsApp get the right link and open the right game?
2. Daniel plays Gamla Tower on his phone: enough time to think (`questionBelow`)? Answers still too long (lower `maxWords`, e.g. 5)? Holes too narrow (`holeSlices`)? 5 hearts right? Spin too touchy (`dragTurn`)? All in tower/tower-rules.js.
3. Decide: name + icon OK (🗼 Gamla Tower)? Keep ⭐ farm points for its right answers (yes for now)? Count it in Usage (needs 'tower' added to the mode check in supabase/usage.sql, run in Supabase, then a countUsage call in tower-game.js)?
4. Still open from the race (21i): penguin knock too sure? eagle carry too far / lift too high?

## Earlier (2026-12-21i)
Live: **v 2026-12-21i**. Everything is uploaded. Details in STATE.md "Latest".
- 21i: the PENGUIN and the EAGLE swapped jobs. Penguin (mostly the last 2 places) slides YOUR sled far down the path on the ground, then shoots off at the nearest sled and knocks it over (spin + question). Eagle (middle and rear) flies to first place, lifts it up over rocks and cliffs and carries it twice as far off the path as the penguin used to.
- 21h (earlier the same evening): path llamas, goats stay gone, more attack gifts, spit ×2, Savta 15 s + boost, bots dodge wall-nuts, cliff jump ramp.

## Next steps
1. Daniel races 21i: is the penguin's knock too sure (it hit 3 of 3 in the bot race)? Is the eagle's carry too far / the lift over the big rock mountains too high? (`penguinHunt*`, `eaglePull`, `eagleFirstPull`, `eagleAway`, `eagleLift` in race-rules.js)
2. Still open from 21h: are leaders still pulling away? Is the cliff jump what he meant? 6 llamas OK?
3. Keep playing the new top levels; report any wrong Hebrew.

## Earlier (2026-12-21h)
Live: **v 2026-12-21h**. Everything is uploaded. Details in STATE.md "Latest".
- Daniel liked 21g ("It's great, actually"; the new levels "are giving me a challenge"). 21h does his follow-up list: hit goats stay gone; more penguins and pigeons (less runaway leaders); spit twice as fast; llamas stand on the path like goats (6 of them) and vanish when hit, no llama gift; Savta 15 s and a small speed boost; bots dodge wall-nuts; a snow jump ramp at the cliff's edge.

## Next steps
1. Daniel races 21h: are leaders still pulling away? (tables `giftsMiddle/Rear/Back`); is the cliff jump what he meant?; 6 llamas too many / few? (`llamaCount`, `llamaWake`); spit too fast now?
2. Keep playing the new top levels; report any wrong Hebrew.
3. Ideas: a "you reached the top" message; native speakers check the new lists.

## Earlier (2026-12-21g)
Live: **v 2026-12-21g**. Everything below is uploaded. Nothing has been tried on a real phone yet. Details in STATE.md "Latest".
- **36 new top levels (A, B and C each):** Hebrew 32–40 (nif'al, hif'il, time words, connectors, relative -שֶׁ, reported speech, if/לוּ/אִלּוּ, possessive endings, real sentences about work), Spanish 48–55, German 48–55, English 48–55. Files `levels-more-he/es/de/en.js`. Auto climbs to the new tops. Nobody who speaks the languages has checked them.
- **Race (21f):** steering pads with no seam; goats half size, a hit = spin-out + question, bots steer round them; gas 2–3%; banana gift = 1; eagles 60% for the last 2, more boosts for the last 4; new gifts WALL-NUT (bounces you back, moves out of gates), LLAMA (sweeps 30°, spits every 3 s; bots dodge), DATE (7 s gentle boost), SAVTA (rides in a basket on your sled, whacks nearby sleds with celery); animals with walking legs.

## Next steps
1. **Daniel tries a race:** the new gifts (too strong / too weak? `RACE.walnut*`, `llama*`, `spit*`, `savta*`, `date*` in race-rules.js), goat spin-outs (too many questions? goats are on the path a lot), gift chances, the steering pads, the animals.
2. Daniel plays Hebrew Auto up into 32–40, and maybe a Spanish / German / English top level: are they the right difficulty? Wrong Hebrew?
3. Ideas: a "you reached the top" message; a native speaker checks the new lists (writers' doubts are in STATE.md); a Hebrew level on the passive (פֻּעַל / הֻפְעַל) or smichut.


## Earlier (2026-12-21e)
Live: **v 2026-12-21e**. Everything below is uploaded. Nothing has been tried on a real phone yet, and nobody who speaks the languages has checked the new questions.
- **Auto climbs every A, B and C level (21e).** Finding your level: unchanged (A levels only). Once found, each A, B and C level is a step (…6A, 6B, 6C, 7A…). A big jump counts in A levels and keeps counting in A levels until 3–6 of the next 7 answers are right (`AUTO_LEVEL.closeOf / closeMin / closeMax`). Ends stop at the top / bottom (Hebrew top is now 31C). Daniel: "we can adjust this later".
- The 1-in-3 mixing of C questions into an A level (21b) is OFF now (`formsShare: 0`), since C levels are steps. Daniel had said "the C's are good" about the mix: ask if he misses it.
- **"Download the app" (21c, 21d):** a 📲 round button beside 🌐 and a ☰ tile open a window with one big Download button, and under it a closed dropdown "How to add it yourself" (iPhone / Android / computer; opens by itself if Download can't work). On iPhone the Share line shows instead of the button. Daniel installed it and loved it.
- **21a:** C levels for Spanish (2,805 questions) and German (2,753); a new course English from Hebrew (47 levels, 5,209 questions); the arrows box at the start of a race is gone.
- Daniel: a real app-store app comes later, when most things are done.

## Next steps
1. **NEXT SESSION (Daniel's pick): more Hebrew grammar topics above 31** (new A/B/C levels 32+), so Auto has room to climb. Ideas to choose from with Daniel: binyanim (nif'al, hitpa'el, hif'il…), the infinitive with prepositions, conditionals (אִם / לוּ), the passive, relative clauses with -ש, reported speech, smichut, time expressions. Maybe a "you reached the top" message.
2. Daniel plays on Auto: does the climb through A/B/C feel too slow or fast? Is 3–6 of 7 the right "close" test?
3. Daniel tries the English course (🌐 → לִלְמֹד אַנְגְּלִית), a Spanish or German C level, and the 📲 window on his phone.
4. Small: the Hebrew "this browser can't download it" line shows Chrome / Edge in an odd order (mixed directions): reword if Daniel minds.
5. Ideas not done: an English alphabet / reading level for Hebrew speakers; the English course is only one line on the privacy page and README; someone who speaks each language checks the lists.
## Earlier (2026-12-19)
- **v 2026-12-19b (live):** 26 new **C levels** ("more forms", 3,388 questions: every person of 95 verbs in present / past / future, plurals, adjective forms, prepositions in every person, commands…) in the new file levels-c.js. Pick one by hand in the level list (like "12C"). Nikud not checked by anyone (Daniel's choice for now). Details in STATE.md "Latest".
- **v 2026-12-19a (same day):** cave mouth wall glitch fixed, stalactites wider / higher / faster / more often, islands end well before gates, assisted steering uses the whole path with smooth lane changes and no auto-dodging.
- Daniel has not tried either on a phone yet.

## Next steps
1. **Daniel tries a few C levels** (12C present, 16C past, 26C little words with endings, 4C plurals): are the questions the right kind? Too long (some have 250–330 questions)? Any wrong Hebrew he spots.
2. ~~Open question: should AUTO use the C questions?~~ ANSWERED 2026-12-21: yes, built in v 2026-12-21b. Today Auto only plays A levels, so most players never see B or C. Claude's suggestion: once Auto has found your level, about 1 question in 3 comes from that level's C list, and those answers do NOT move your level up or down (so Daniel's Auto rules stay as tuned). Not built.
3. Daniel tries 19a: cave mouths, stalactites (too many hits now?), the splits before gates 4 and 17, assisted steering (`RACE.easyLaneSpeed`, `RACE.easyEdge`; 3 lanes on a normal path enough? the mountain-face shortcut still weaves by itself: keep?).
4. Later: a Hebrew teacher checks the C lists (and levels 24–30); C levels for Spanish and German; C questions in the checkpoints?; strange rock placements (where?); unused code (anona gift, `L.ledge`); lag when someone ELSE hosts.

## Earlier (2026-12-16)
- **v 2026-12-16e (live):** the course is about 25% longer (21 gates). New: a long SHELF before the snowy face (rock wall on the right, a 45-tall cliff to fall off on the left, gate 6), a CAVE right after the 5-leg switchbacks (5 halls glowing blue / violet / amber / green / pink, gates 8–12, nobody can leave the path inside), no snow on the land after the cave, a second shelf (drop on the right, gate 13), and a yellow number tag on every gate. Details in STATE.md "Latest". Daniel has not tried it yet.

## Next steps
1. **Daniel tries 16e:** the shelves (too easy / too hard to fall? wall and drop close enough? `RACE.rock.shelfEdge / shelfDrop / shelfWall / shelfStrip`, `RACE.shelfWidth`), the cave (too long at ~38 s? dark enough? `RACE.cave`), the look after the cave (the path itself is still a white snow track on grass), the gate tags (big enough?).
2. Ideas not done: a harder penalty for falling off a shelf; shelves on the hills part too; a flatter landscape after the second shelf (the hills part is unchanged); things to dodge inside the cave.
3. **Tune rock placement** ("a few strange rock placements"): ask Daniel where.
4. Also waiting: remove unneeded code (anona gift never handed out; `L.ledge` now unused); lag and glitches when someone ELSE hosts.

## Earlier on 2026-12-16

- **v 2026-12-16d (live):** a rock is passed freely ONLY after a right answer. Before, scraping a cliff / rock wall / tower (or crashing into a tree) made every small rock harmless for 0.8–1.4 s (race-game.js `sledHits`: the after-crash grace no longer applies to rocks; `scrapeAt` = a scrape gives no grace for trees either).
- **v 2026-12-16c:** sound and voice switch back ON at the start of every game (game.js `soundBackOn`, called from `changePhase`; both games).
- **v 2026-12-16b:** wall triangle patterns vary from wall to wall (1 or 2 meeting points, 5 or 7 triangles); no snow on rock that stands above the ground (formations, mountains, towers: only cliff tops are snowy); sheer drops in the ground with no rock on them are drawn as plain rock faces; the old rock towers (crags) and the cliff jump's face are simple too; rock tops round the bridges are clean plateaus. Daniel has not tried it yet.
- **v 2026-12-16a:** rock is made of a few big triangles (tops = big flat triangles 40 wide, each wall = about 5 triangles), and the tops of the cliffs are ordinary snow / grass like the ground behind them (rock only on the face). Only the drawing changed. Daniel has not tried it yet.
- Daniel on 14r (2026-12-16): the landscape is "exactly what I wanted" (cliffs, amount of rocks, loop bypasses); maybe a few strange rock placements, to tune after the rock is simple.

## Older next steps (before 16e)
1. **Daniel tries 16d:** are the rocks simple enough? Bigger / smaller triangles = `ROCK_FACE` in race-3d.js (40 now; must divide 200: 20, 25, 40, 50). Does the snow on top of the cliffs look right?
2. **Cliff-side riding (Daniel 2026-12-16, not started):** "cruising along on the side of a small cliff is very cool… it should become a much larger part of the race. Having the risk of falling off the cliff will incentivize people more to pay attention and stay on the track." Idea to propose first: stretches of path with a small cliff drop right at one edge (little or no side strip there), what happens when you fall (fly down, lose time riding back / rejoin lower), where on the track, how many. Ask Daniel before building.
3. **Tune rock placement** ("a few strange rock placements"): ask Daniel where.
4. Also waiting: remove unneeded code (anona gift never handed out; `L.ledge` now unused); lag and glitches when someone ELSE hosts.

## Older notes (2026-12-14)
- **v 2026-12-14r:** rock is drawn plain: big flat faces, 3 shades per rock, no ledges or shading on walls (Daniel: "very flat faces like the other rocks using only a few colors"). Only the drawing changed. Daniel has not tried it yet.
- **v 2026-12-14q:** the lines of rock (ridges) are gone. Instead: 9 big rock MOUNTAINS (each its own color), ROCK FIELDS of small question rocks where people cut across (mostly on top of the cliff there: slow, not blocked), and tall rock CLIFFS (up to 160; flat ground above and below; from the top you ride off and fly, from below it is a wall). ONE wide canyon per bridge, a different corner at each. Rock faces have layers, ledges and snow. Details in STATE.md. Daniel to try it.
- **v 2026-12-14p:** the rock is SOLID now (nobody rides or flies over it) and looks like rock (its own faceted grey mesh, not painted ground). Round every bridge one big rock formation with 3 narrow winding canyons through it (5 small question rocks each): the only way to skip a loop. Rock ridges wherever two far-apart stretches of path come close (the forest → switchbacks cut is sealed). Touch rock a lot, or hit it head on = "Stuck on the rock!" question. Switchback bypasses: every 3rd removed, the rest staggered. Details in STATE.md. Daniel to try it.
- **v 2026-12-14o:** a rock mountain (Daniel's request on 14n): every bridge now spans a rock gorge (the path below squeezes between rock walls, tall rock beside both bridge ends); a tall rock hill fills the space between the legs of every zigzag (gully at the secret gap); stepped cliffs (flat top, rock face) all over the open mountainside; a CLIFF JUMP on the race path right after the face fork (everyone flies ~1.5 s); steep faces are bare rock even in the snow; rock walls stop you when you ride into them off the path; denser forest patches and rock formations in the woods. Details in STATE.md. Daniel to try it.
- **v 2026-12-14n:** the tan boulder fields are gone; instead huge rock towers ("crags", like little mountains): lines of them with narrow gaps inside the loops and between zigzag legs, rock gateways round every bridge, and more scattered over the mountainside. Ride into one = you scrape along it and lose speed (no question). Daniel to try it.
- **v 2026-12-14m:** big boulders so the loops and zigzags can't be cut across for free (walls inside the loops, rows along the zigzag banks; the secret gaps still work). Daniel: way too many → replaced by crags in 14n.
- **v 2026-12-14l:** sleds no longer sink into the grass/snow on bends (tilted bends, hairpins, underpasses; details in STATE.md). Daniel to check on his phone.
- **v 2026-12-14k:** banana peels back: 2 per gift, slipping = spin + question.
- **v 2026-12-14j:** Daniel's own Auto rules (STATE.md), "How much Hebrew do you know?" for new players, wrong gate answers after being hit / while boosting don't count. Daniel to try it; if it bounces too much, the calmer numbers are in STATE.md.
- **v 2026-12-14i:** logging in keeps the account's Auto level (not the one played as a guest).
- **v 2026-12-14h:** Auto level no longer "stuck" once found (STATE.md "Latest"): rounds of 7; much worse = jump down 3/5 + search again (any round); much better = jump up 3/5 + search, but only in the first round of each playing session (later rounds: 1 step up). Daniel asked to also clean out unneeded code (next: banana/anona gifts and other dead code), then work on lag/glitches when someone else hosts.

## Before that (2026-12-14, later)
- Live version then: **v 2026-12-14g** at **https://lev-31065.github.io/golan-grammar/** (racing link: `?game=race`). Everything from this session is in STATE.md "Latest" (14d → 14g).
- This session: each game's code moved into its own folder (`ctf/`, `racing/`; rules.js split into shared + ctf-rules.js + race-rules.js), steering arrow centred on the bowl's top edge, 1.5 s rock immunity after a rock question, faster Auto placement (no review repeats while placing, one wrong answer ends a level's try: ~14 questions instead of ~20), race track (not the CTF map) behind the racing page's pick screen, shorter pick screen, smaller public race waiting room (racers next to Home), shading above the steering arrows, off-road finish-line fix.
- Daniel: steering arrow position is "perfectly placed". Not yet confirmed on a phone: everything else from 14d–14g, and the older 14c items (5 s countdown + sound, vehicle wheel swipe).

## Older next steps
0000. **Daniel tries 14r:** is the rock plain enough now (mountain tops, cliff walls, the rock round the bridges)? Bigger faces / taller layers = `ROCK_FACE` / `ROCK_LAYER` in race-3d.js. Also still open from 14q: look at the mountains and cliffs (colors, height); ride off a tall cliff; try the forest → switchbacks cut again (how many rocks stop you? is it still worth it?); ride the one canyon at each bridge. Tune in race-rules.js `RACE.rock`: `mounts / mountSize / mountTall` (how many mountains, how big), `fieldWide / fieldEvery / fieldChance` (how wide and thick the rock fields are), `cliffMost` (tallest cliff), `cliffAt / cliffPart / cliffShare` (the cliffs beside the path), `passHalf` (canyon width). Ideas not done: a hard landing after a very long fall costs a question; a sign at each canyon mouth; mountain colors by zone.
000. **Daniel tries 14p:** ride at a rock wall (stopped? question when you lean on it?), find a canyon next to a bridge (the gaps in the rock wall about 2 seconds before each bridge, and about 2 seconds after it) and ride it; try the old forest → switchbacks cut; the switchback bypasses. Tune in race-rules.js `RACE.rock`: `touchLimit/touchHold/touchFade` (how soon the question comes), `passHalf/passWind/passRocks` (canyon width, winding, rocks), `cutSkip` (which cuts count as big; the ridges of 14p are gone in 14q), `zigGapSkip/zigGapAt`. Ideas not done: a sign or flag at each canyon mouth; less snow on top of the rock.
00. **Daniel tries 14o:** the cliff jump (right after the snowy face fork), riding under a bridge, the switchbacks, and steering off the path into the rock. Tune in race-rules.js `RACE.rock` (zigHeight, gorgeHeight, cliffShare, cliffTall, wallSlope) and `RACE.cliffDrop`. Possible next steps on the landscape (Daniel: "this is one step"): more rock elsewhere on steep ground, shape of the mountainside cliffs, a second cliff jump.
0. **Daniel tries 14l–14n on his phone:** no more sinking into the ground on bends (14l); the crags (14n): ride a loop, a zigzag and under a bridge. Gaps too tight/wide? Too many/few towers? Does any tower block the view round a bend? (Tune with RACE.crags in race-rules.js: size, gap, pathChance, landChance.)
0b. **Also waiting (Daniel 2026-12-14):** (a) remove unneeded code (the anona gift is never handed out; bananas are back since 14k; look for more); (b) playing when someone ELSE hosts is "usually almost impossible with lags and glitches": work on that.
1. **Daniel tests 14g on his phone:** iPhone sideways: does the pick screen fit without scrolling? The public waiting room; the arrow shading (stronger / fainter / taller?); a cluster of rocks (is 1.5 s right?); off-road onto the last jump at the finish.
2. **Faster placement, next idea (offered, not decided):** one question at the start for new players, "How much Hebrew do you know? Nothing yet / A little / A lot", so the search starts near the right level (guess: saves 3–6 more questions).
3. If the "sent back to where I left the path" glitch happens anywhere other than the last jump, ask where (couldn't reproduce it at the other 3 ramps).
4. Maybe split style.css per game too (it's still one file; its race and CTF parts are mixed, so the order needs care).
5. Older open items: German and Spanish tester feedback, farm log-in nudges for guests, daily goals, a Hebrew teacher checks levels 24–30, easy-mode shortcuts for little kids.

## Notes
- Mount powers are ON HOLD (the vehicle stats replaced that idea).
- Banana/anona code still exists but is never handed out.
- Daniel set the MOUNTS prices himself (skis 100, snowboard 40, tractor 100, bobsled 150): keep them.
- A 3D thing whose rotation becomes NaN silently disappears (the corn's id was a string: use a number `phase`).
- Headless screenshots of the race show an old frame: copy the game3d canvas into a 2D canvas right after `render()`. Headless screenshots don't show the flat 2D layer over the 3D race.
- Supabase doesn't load in headless Edge (`supa` is null): tests must make a fake `supa`.
- The penguin test (t-ep1.js) is flaky: random, also fails on the live code.
- Corn tests: the test's own steering can miss a far stalk on a bend. Set `s.x = me.x` to check collecting.
- Headless Edge at a small window cuts panel edges, and can't make windows under ~500 px (screenshot at 512 and shrink).

## Reminders for Claude
- Spanish content: edit the parts in the scratchpad (es/part1..5.js + header.js, then es/build.sh) only if they still exist; otherwise edit levels-es.js directly. Test rig: rig/run.sh <he|es|de|none> <test.js> [budget] (strips the internet scripts; uses swiftshader; t-es.js checks every Spanish line), rig/shot.sh = screenshot.
- End every reply with a short "Next steps". Upload every tested change without asking.
- Never upload the `supabase` folder (Daniel's local `usage.sql` has his email in it). Never write his email into a project file.
- ⚠️ Daniel edits rules.js in VS Code: an editor save once put GAME_VERSION back to an old value. Check it before each upload.
- Game files now live in `ctf/` and `racing/` (moved and deleted files need `git rm` / `git add` in the clone). Upload to **Lev-31065/golan-grammar** (clone in the scratchpad as `gg`; NOT battle-of-the-golan, which only forwards). Before copying, compare the project folder with the clone (`diff -rq --strip-trailing-cr -x .git -x supabase`); check "Only in" for NEW files (copy and `git add` them by name). Then wait until the live rules.js shows the new version.
- Version bump: `GAME_VERSION` in rules.js + every `?v=` in index.html (38 now). The test rig of 2026-12-21 (run.sh with `C=<course>` and `SHOT=<png>`, t-courses.js, t-quiz.js, t-install.js) is in that day's scratchpad `rig/`; copy it from the newest old scratchpad if it is gone (the 2026-12-19 one has the race tests).
- New question lists: have writers make plain text parts, then put them together with `cat` (see the top of levels-c-es.js / levels-en.js for the formats). Perl without `use utf8` passes Hebrew through fine; it only fails when the PATTERN has Hebrew.
- New interface text? Add a line for it to `UI_TEXT` in ui-text.js (English | Spanish | German), or it shows only the native line in the other courses. Never declare a global that another file already has (course.js's `HEBREW_LETTERS` once broke all of decks.js: now `UI_HEBREW_LETTERS`).
- Course tests: `run-c.sh <src> <test.js> <course|none|pick> [png]` sets the course before the page loads (t-course.js, t-course2.js, t-ctf-es.js).
- No `node` and no `python` on this computer. Scripted edits: perl (use `s{…}{…}`, never `|` as delimiter with `||` in the pattern; braces in a replacement break `s{}{}`). Perl patterns with Hebrew fail silently: use the Edit tool for anything with Hebrew, and for anything with `{` `}` in the replacement. After a big Hebrew edit, grep for the replacement character (U+FFFD).
- Test rig: `run.sh` takes `SRC=<folder>` to test another copy (like the live code from the clone) and `QS="?game=race"` for the racing page. New tests this session: t-split.js (both games + rocks + arrow), t-place.js (placement simulation), t-finishroam.js, t-publobby.js, t-arrowshot.js. Test rig (rebuild if the scratchpad is gone): `run.sh <src> <test.js>` copies the game, adds the test script, runs headless Edge through `edge.ps1` and prints `<pre id="out">`; `shot.sh <name> [test.js]` takes screenshots (SIZE=W,H, BUDGET ms; `shot.ps1` uses `--enable-unsafe-swiftshader`). Test helpers: `startRace()`, `step(dt)`, `steerInput = () => window.STEER`, `requestAnimationFrame = () => 0`. A race test must call `useDeck(...)` itself to pick the words.
- GitHub sometimes refuses the connection for a few minutes ("SSL/TLS connection failed"). Retry later.
- In PowerShell, don't name a helper `R` or `rd`. Popups over a screen need z-index 40.
