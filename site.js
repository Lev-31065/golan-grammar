// site.js — GOLAN GRAMMAR: one site, many games (Daniel 2026-12-13).
//
// The same page (index.html) shows three different things. The link picks which:
//   .../?game=race   Mt Hermon Racing. Its home screen is the farm, just like before.
//                    (.../racing/ is a tiny page that forwards here: that is the link to send.)
//   .../?game=ctf    Capture the Flag. Its home screen: its name and a big ▶. (.../ctf/ forwards here.)
//   .../             the MAIN PAGE: log in, language, decks, ☰, and one big button per game.
//                    It is not used much: people get a game's own link.
// Everything else (words, levels, log-ins, progress, points) is shared by all the games,
// so a new game = a new entry in SITE_GAMES + its own folder that forwards to ?game=its-id.
//
// It runs before course.js, so the names it writes into the page get translated in the
// Spanish and German courses like every other text.

const SITE = { english: "Golan Grammar", hebrew: "דִּקְדּוּק הַגּוֹלָן" };

// The games. The id is the name the referee uses for the game (server.js: "race", "ctf").
//   farm: true = its home screen is the 3D farm (farm.js)
const SITE_GAMES = {
  race: { icon: "🛷", english: "Mt Hermon Racing", hebrew: "מֵרוֹץ הַחֶרְמוֹן", farm: true },
  ctf: { icon: "🚩", english: "Capture the Flag", hebrew: "תְּפִיסַת הַדֶּגֶל" },
};

// Which game this page is (null = the main page).
const SITE_GAME = (() => {
  const ask = new URLSearchParams(location.search);
  const game = ask.get("game");
  if (SITE_GAMES[game]) return game;
  // An old invite link (".../?room=KZTP", from before the games had their own pages): racing.
  if (ask.get("room")) return "race";
  return null;
})();

// Does this page's home screen show the farm?
function siteHasFarm() {
  return Boolean(SITE_GAME && SITE_GAMES[SITE_GAME].farm);
}

// The link to a game's page (or the main page: game = null), with more things after it,
// like { room: "KZTP" }. Always a full link, so it can be shared.
function siteLink(game, more) {
  const ask = new URLSearchParams();
  if (game) ask.set("game", game);
  for (const [key, value] of Object.entries(more || {})) ask.set(key, value);
  const tail = ask.toString();
  return location.origin + location.pathname + (tail ? "?" + tail : "");
}

// Write a name into the page, Hebrew on top and English under it (like everything in index.html).
function siteWrite(element, english, hebrew) {
  if (!element) return;
  element.textContent = "";
  const he = document.createElement("span");
  he.className = "he";
  he.lang = "he";
  he.dir = "rtl";
  he.textContent = hebrew;
  const en = document.createElement("span");
  en.className = "en";
  en.textContent = english;
  element.append(he, en);
}

// Set the page up for this game (or for the main page).
(function siteSetUp() {
  document.body.dataset.site = SITE_GAME || "hub"; // (style.css shows and hides things by it)
  const game = SITE_GAMES[SITE_GAME];
  // The browser tab's name.
  document.title = game ? `${game.english} · ${SITE.english}` : `${SITE.english} · ${SITE.hebrew}`;
  // "Add to Home Screen" on a game's page makes an app of THAT game (its name, and it opens there):
  // manifest-race.json, manifest-ctf.json (Android), and the name under the icon (iPhone).
  if (game) {
    const manifest = document.querySelector('link[rel="manifest"]');
    if (manifest) manifest.href = `manifest-${SITE_GAME}.json`;
    const appName = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appName) appName.content = game.english;
  }
  // The menu's title: this game's name, or the site's name on the main page.
  if (game) siteWrite(document.getElementById("menu-title"), `${game.icon} ${game.english}`, game.hebrew);
  else siteWrite(document.getElementById("menu-title"), SITE.english, SITE.hebrew);
  // A game without the farm: its name over ▶.
  if (game && !game.farm) {
    document.getElementById("game-card-icon").textContent = game.icon;
    siteWrite(document.getElementById("game-card-name"), game.english, game.hebrew);
  }
  // On a game's page, the "pick a game" screen only shows this game (it is where "Finding a
  // game…" shows, and its button tries again if that didn't work).
  if (game) {
    for (const button of document.querySelectorAll(".mode-button[data-mode]")) {
      if (button.dataset.mode !== SITE_GAME) button.style.display = "none";
    }
    siteWrite(document.getElementById("modes-title"), `${game.icon} ${game.english}`, game.hebrew);
  }
  // The main page's buttons: one per game, each a link to that game's page.
  for (const link of document.querySelectorAll("[data-site-link]")) {
    link.href = siteLink(link.dataset.siteLink || null);
  }
})();
