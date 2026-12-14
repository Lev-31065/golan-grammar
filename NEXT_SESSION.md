# Next session

## Where we stopped (2026-12-14, latest)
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

## Next steps
000. **Daniel tries 14p:** ride at a rock wall (stopped? question when you lean on it?), find a canyon next to a bridge (the gaps in the rock wall about 2 seconds before each bridge, and about 2 seconds after it) and ride it; try the old forest → switchbacks cut; the switchback bypasses. Tune in race-rules.js `RACE.rock`: `touchLimit/touchHold/touchFade` (how soon the question comes), `passHalf/passWind/passRocks` (canyon width, winding, rocks), `ridgeSkip/ridgeWide` (which cuts are sealed), `zigGapSkip/zigGapAt`. Ideas not done: a sign or flag at each canyon mouth; less snow on top of the rock.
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
- Version bump: `GAME_VERSION` in rules.js + every `?v=` in index.html (34 now).
- New interface text? Add a line for it to `UI_TEXT` in ui-text.js (English | Spanish | German), or it shows only the native line in the other courses. Never declare a global that another file already has (course.js's `HEBREW_LETTERS` once broke all of decks.js: now `UI_HEBREW_LETTERS`).
- Course tests: `run-c.sh <src> <test.js> <course|none|pick> [png]` sets the course before the page loads (t-course.js, t-course2.js, t-ctf-es.js).
- No `node` and no `python` on this computer. Scripted edits: perl (use `s{…}{…}`, never `|` as delimiter with `||` in the pattern; braces in a replacement break `s{}{}`). Perl patterns with Hebrew fail silently: use the Edit tool for anything with Hebrew, and for anything with `{` `}` in the replacement. After a big Hebrew edit, grep for the replacement character (U+FFFD).
- Test rig: `run.sh` takes `SRC=<folder>` to test another copy (like the live code from the clone) and `QS="?game=race"` for the racing page. New tests this session: t-split.js (both games + rocks + arrow), t-place.js (placement simulation), t-finishroam.js, t-publobby.js, t-arrowshot.js. Test rig (rebuild if the scratchpad is gone): `run.sh <src> <test.js>` copies the game, adds the test script, runs headless Edge through `edge.ps1` and prints `<pre id="out">`; `shot.sh <name> [test.js]` takes screenshots (SIZE=W,H, BUDGET ms; `shot.ps1` uses `--enable-unsafe-swiftshader`). Test helpers: `startRace()`, `step(dt)`, `steerInput = () => window.STEER`, `requestAnimationFrame = () => 0`. A race test must call `useDeck(...)` itself to pick the words.
- GitHub sometimes refuses the connection for a few minutes ("SSL/TLS connection failed"). Retry later.
- In PowerShell, don't name a helper `R` or `rd`. Popups over a screen need z-index 40.
