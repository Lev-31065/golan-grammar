// ui-text.js — the game's own words (buttons, messages, tips) in Spanish and German.
// (course.js uses it: in the Spanish course, the Spanish goes on top and the English under it.
// In the German course, the German goes on top and the Hebrew under it.)
//
// One text per line:   English | Spanish | German
// {} = a part that changes (a name, a number…). {1}, {2}… = the 1st, 2nd… part, in another order.
// A leading emoji can be left out: "🛒 Shop" finds "Shop" (and keeps the 🛒).
// Extra parts, for texts that name a language:
//   en=…  the English line in the Spanish course     he=…  the Hebrew line in the German course
//   xen=… and xhe=…  the English (top) and Hebrew (bottom) lines in the ENGLISH course (English from
//   Hebrew). That course shows the game's own English and Hebrew, so only these few lines need it.
// Spanish: Latin American, "tú". German: "du". Not word-for-word: what a game would really say.

const UI_TEXT = `
# ----- The farm (home screen) and its menu -----
Log in | Iniciar sesión | Anmelden
Logged in | Sesión iniciada | Angemeldet
Animals | Animales | Tiere
Play | Jugar | Spielen
Vehicles | Vehículos | Fahrzeuge
Golan Grammar | Golan Grammar | Golan Grammar
All games | Todos los juegos | Alle Spiele
Masculine | Estoy listo | Ich bin bereit
Feminine | Estoy lista | Ich bin bereit
Private room | Sala privada | Privater Raum
Looks | Ropa | Outfits
Decks | Mazos | Kartenstapel
Usage | Uso | Nutzung
Room | Sala | Raum
Log out | Cerrar sesión | Abmelden
Delete my account | Borrar mi cuenta | Mein Konto löschen
Privacy | Privacidad | Datenschutz
← Back | ← Volver | ← Zurück
Close | Cerrar | Schließen
Got it | Entendido | Verstanden
Language | Idioma | Sprache
Pick language to learn | Elige qué idioma aprender | Sprache zum Lernen wählen
Download the app | Descargar la app | App herunterladen
Share the game | Compartir el juego | Spiel teilen
📋 Link copied! Paste it to your friends. | 📋 ¡Enlace copiado! Pégalo para tus amigos. | 📋 Link kopiert! Schick ihn deinen Freunden.
Share this link: {} | Comparte este enlace: {} | Teile diesen Link: {}
📲 Download the app | 📲 Descargar la app | 📲 App herunterladen
Free. The game opens like an app, full screen. | Gratis. El juego se abre como una app, en pantalla completa. | Kostenlos. Das Spiel öffnet sich wie eine App, im Vollbild.
Download | Descargar | Herunterladen
<b>On iPhone:</b> tap <b>Share</b> (the square with an arrow pointing up), then <b>Add to Home Screen</b>. | <b>En iPhone:</b> toca <b>Compartir</b> (el cuadrado con una flecha hacia arriba) y luego <b>Agregar a inicio</b>. | <b>Auf dem iPhone:</b> Tippe auf <b>Teilen</b> (das Quadrat mit dem Pfeil nach oben), dann auf <b>Zum Home-Bildschirm</b>.
How to add it yourself | Cómo agregarla tú mismo | So fügst du sie selbst hinzu
<b>iPhone / iPad</b> (Safari): tap <b>Share</b> (the square with an arrow pointing up), then <b>Add to Home Screen</b>. | <b>iPhone / iPad</b> (Safari): toca <b>Compartir</b> (el cuadrado con una flecha hacia arriba) y luego <b>Agregar a inicio</b>. | <b>iPhone / iPad</b> (Safari): Tippe auf <b>Teilen</b> (das Quadrat mit dem Pfeil nach oben), dann auf <b>Zum Home-Bildschirm</b>.
<b>Android</b> (Chrome): tap <b>⋮</b> at the top, then <b>Add to Home screen</b> or <b>Install app</b>. | <b>Android</b> (Chrome): toca <b>⋮</b> arriba y luego <b>Agregar a la pantalla principal</b> o <b>Instalar app</b>. | <b>Android</b> (Chrome): Tippe oben auf <b>⋮</b>, dann auf <b>Zum Startbildschirm hinzufügen</b> oder <b>App installieren</b>.
<b>Computer</b> (Chrome or Edge): click the install sign at the end of the address bar. | <b>Computadora</b> (Chrome o Edge): haz clic en el símbolo de instalar al final de la barra de direcciones. | <b>Computer</b> (Chrome oder Edge): Klick auf das Installieren-Symbol am Ende der Adressleiste.
This browser can't download it. Open the game in Chrome or Edge, or look on your home screen: it may be there already. | Este navegador no puede descargarla. Abre el juego en Chrome o Edge, o busca en tu pantalla de inicio: quizás ya está ahí. | Dieser Browser kann sie nicht herunterladen. Öffne das Spiel in Chrome oder Edge, oder schau auf deinen Startbildschirm: Vielleicht ist sie schon da.
⭐ {} mastery points to spend | ⭐ {} puntos de dominio para gastar | ⭐ {} Meisterpunkte zum Ausgeben
Earned {} · spent {} | Ganaste {} · gastaste {} | Verdient {} · ausgegeben {}
⭐ {} mastery points are waiting: log in to keep them | ⭐ {} puntos de dominio te esperan: inicia sesión para guardarlos | ⭐ {} Meisterpunkte warten auf dich: melde dich an, um sie zu behalten
⭐ Every right answer = 1 mastery point | ⭐ Cada respuesta correcta = 1 punto de dominio | ⭐ Jede richtige Antwort = 1 Meisterpunkt
📚 Every question you answer is saved to your account. | 📚 Cada pregunta que respondes se guarda en tu cuenta. | 📚 Jede Frage, die du beantwortest, wird in deinem Konto gespeichert.
📚 Every question you answer is saved on this phone. | 📚 Cada pregunta que respondes se guarda en este celular. | 📚 Jede Frage, die du beantwortest, wird auf diesem Handy gespeichert.
📚 Words: {} practiced · {} known well | 📚 Palabras: {} practicadas · {} bien sabidas | 📚 Wörter: {} geübt · {} gut gekonnt
⭐ +{} from your {}! | ⭐ ¡+{} de tu {}! | ⭐ {2}: +{1} Punkte!
🌾 Your {} is hungry: no food in the barn | 🌾 Tu {} tiene hambre: no hay comida en el granero | 🌾 {}: Hunger! Kein Futter in der Scheune
⏳ Your {} makes {} points an hour. Come back soon! | ⏳ Tu {} da {} puntos por hora. ¡Vuelve pronto! | ⏳ {}: macht {} Punkte pro Stunde. Komm bald wieder!
📱 Tip: tap ⛶ (next to the sound button) to play full screen | 📱 Consejo: toca ⛶ (junto al botón de sonido) para jugar en pantalla completa | 📱 Tipp: Tippe auf ⛶ (neben dem Ton-Knopf) für Vollbild
🗣️ Voice on | 🗣️ Voz activada | 🗣️ Stimme an
🤐 Voice off | 🤐 Voz desactivada | 🤐 Stimme aus
⚠️ Problem: {} | ⚠️ Problema: {} | ⚠️ Problem: {}

# ----- The language picker -----
Pick your language | Elige tu idioma | Wähle deine Sprache

# ----- Logging in -----
🔑 Not available now | 🔑 No disponible ahora | 🔑 Gerade nicht verfügbar
Email | Correo electrónico | E-Mail
Password | Contraseña | Passwort
I'm 13 or older | Tengo 13 años o más | Ich bin 13 oder älter
What we save (privacy) | Qué guardamos (privacidad) | Was wir speichern (Datenschutz)
✉️ No password? Email me a sign-in link | ✉️ ¿Sin contraseña? Envíame un enlace para entrar | ✉️ Kein Passwort? Schick mir einen Anmelde-Link
Create an account | Crear una cuenta | Konto erstellen
Create account | Crear cuenta | Konto erstellen
Already have an account? Log in | ¿Ya tienes una cuenta? Inicia sesión | Schon ein Konto? Anmelden
New here? Create an account | ¿Eres nuevo? Crea una cuenta | Neu hier? Konto erstellen
Type your email. | Escribe tu correo. | Gib deine E-Mail ein.
Please confirm you're 13 or older. | Confirma que tienes 13 años o más. | Bitte bestätige, dass du 13 oder älter bist.
Type a password. | Escribe una contraseña. | Gib ein Passwort ein.
Logging in… | Iniciando sesión… | Anmeldung läuft…
Creating your account… | Creando tu cuenta… | Dein Konto wird erstellt…
There's already an account with this email. Try logging in. | Ya hay una cuenta con este correo. Intenta iniciar sesión. | Mit dieser E-Mail gibt es schon ein Konto. Versuch dich anzumelden.
📧 Check your email and tap the link to finish. | 📧 Revisa tu correo y toca el enlace para terminar. | 📧 Schau in deine E-Mails und tippe auf den Link.
Sending the link… | Enviando el enlace… | Link wird gesendet…
📧 Check your email and tap the link to log in. | 📧 Revisa tu correo y toca el enlace para entrar. | 📧 Schau in deine E-Mails und tippe auf den Link, um dich anzumelden.
Wrong email or password. | Correo o contraseña incorrectos. | E-Mail oder Passwort falsch.
Please confirm your email first (check your inbox). | Primero confirma tu correo (revisa tu bandeja de entrada). | Bitte bestätige zuerst deine E-Mail (schau in dein Postfach).
The password needs at least 6 characters. | La contraseña necesita al menos 6 caracteres. | Das Passwort braucht mindestens 6 Zeichen.
No account with this email yet. Tap “Create an account” first. | Todavía no hay una cuenta con este correo. Toca “Crear una cuenta” primero. | Mit dieser E-Mail gibt es noch kein Konto. Tippe zuerst auf „Konto erstellen“.
Too many tries. Wait a little and try again. | Demasiados intentos. Espera un poco y vuelve a intentarlo. | Zu viele Versuche. Warte kurz und versuch es nochmal.
Something went wrong: {} | Algo salió mal: {} | Etwas ist schiefgelaufen: {}
👋 Logged out. | 👋 Sesión cerrada. | 👋 Abgemeldet.
✅ You're logged in! | ✅ ¡Iniciaste sesión! | ✅ Du bist angemeldet!
⚠️ That email link is too old or was already used. Ask for a new one. | ⚠️ Ese enlace es muy viejo o ya se usó. Pide uno nuevo. | ⚠️ Dieser Link ist zu alt oder wurde schon benutzt. Fordere einen neuen an.
🔑 Want to keep your progress? | 🔑 ¿Quieres guardar tu progreso? | 🔑 Willst du deinen Fortschritt behalten?
Log in or sign up | Inicia sesión o regístrate | Anmelden oder registrieren
Not now | Ahora no | Jetzt nicht
🗑️ Delete your account? | 🗑️ ¿Borrar tu cuenta? | 🗑️ Dein Konto löschen?
This deletes your login, your saved progress and your decks. It can't be undone. | Esto borra tu cuenta, tu progreso guardado y tus mazos. No se puede deshacer. | Das löscht dein Konto, deinen Fortschritt und deine Kartenstapel. Das kann man nicht rückgängig machen.
Yes, delete it | Sí, borrarla | Ja, löschen
No, keep it | No, conservarla | Nein, behalten
Deleting… | Borrando… | Wird gelöscht…
Something went wrong. Nothing was deleted. Try again later. | Algo salió mal. No se borró nada. Inténtalo más tarde. | Etwas ist schiefgelaufen. Nichts wurde gelöscht. Versuch es später nochmal.
🗑️ Your account was deleted. | 🗑️ Tu cuenta fue borrada. | 🗑️ Dein Konto wurde gelöscht.

# ----- Starting a game -----
Pick a game | Elige un juego | Wähle ein Spiel
Mt Hermon Racing | Carrera del Monte Hermón | Hermon-Rennen
A sled race on the snow, even alone | Una carrera de trineos en la nieve, incluso solo | Ein Schlittenrennen im Schnee, auch allein
Capture the Flag | Captura la Bandera | Flaggenjagd
Two teams, one flag each | Dos equipos, una bandera cada uno | Zwei Teams, jedes hat eine Flagge
With a code, for friends or a class | Con un código, para amigos o una clase | Mit Code, für Freunde oder eine Klasse
Public game | Juego público | Öffentliches Spiel
Join whoever is playing now. Friends can join too | Únete a quien esté jugando ahora. Tus amigos también pueden unirse | Spiel mit allen, die gerade spielen. Freunde können auch mitmachen
🏠 Home | 🏠 Inicio | 🏠 Start
Your nickname | Tu apodo | Dein Spitzname
Create a room | Crear una sala | Raum erstellen
or join a friend's room | o entra a la sala de un amigo | oder tritt dem Raum eines Freundes bei
Join a friend's room | Entra a la sala de un amigo | Tritt dem Raum eines Freundes bei
or make a new room | o crea una sala nueva | oder mach einen neuen Raum
Join | Entrar | Beitreten
Class game: you pick the words for everyone. | Juego de clase: tú eliges las palabras para todos. | Klassenspiel: Du wählst die Wörter für alle.
Your last room was {}. Tap Join to go back in. | Tu última sala fue {}. Toca Entrar para volver. | Dein letzter Raum war {}. Tippe auf Beitreten, um zurückzugehen.
You've been invited! Type your nickname and tap Join. | ¡Te invitaron! Escribe tu apodo y toca Entrar. | Du wurdest eingeladen! Gib deinen Spitznamen ein und tippe auf Beitreten.
Type a nickname first 🙂 | Primero escribe un apodo 🙂 | Gib zuerst einen Spitznamen ein 🙂
All the public games are full right now. Try again in a minute. | Todos los juegos públicos están llenos. Inténtalo en un minuto. | Alle öffentlichen Spiele sind gerade voll. Versuch es in einer Minute nochmal.
Finding a game… | Buscando un juego… | Spiel wird gesucht…
That game closed. Finding a new one… | Ese juego se cerró. Buscando otro… | Das Spiel wurde beendet. Ein neues wird gesucht…
Creating a room… | Creando una sala… | Raum wird erstellt…
Room codes have 4 letters. | Los códigos de sala tienen 4 letras. | Raumcodes haben 4 Buchstaben.
Joining… | Entrando… | Beitreten…
The host left the game. | El anfitrión salió del juego. | Der Gastgeber hat das Spiel verlassen.
Lost connection to the host. | Se perdió la conexión con el anfitrión. | Verbindung zum Gastgeber verloren.
No room with that code. Check the code and try again. | No hay ninguna sala con ese código. Revisa el código e inténtalo de nuevo. | Es gibt keinen Raum mit diesem Code. Prüf den Code und versuch es nochmal.
Couldn't reach the game server. Check your internet connection. | No se pudo llegar al servidor del juego. Revisa tu conexión a internet. | Der Spielserver ist nicht erreichbar. Prüf deine Internetverbindung.
This browser can't play online. Try Chrome or Safari. | Este navegador no puede jugar en línea. Prueba Chrome o Safari. | Dieser Browser kann nicht online spielen. Probier Chrome oder Safari.
Couldn't load the multiplayer library. Check your internet connection. | No se pudo cargar el modo multijugador. Revisa tu conexión a internet. | Der Mehrspieler-Modus konnte nicht laden. Prüf deine Internetverbindung.
Couldn't connect to that room. Check the code and that you're online. | No se pudo conectar a esa sala. Revisa el código y tu conexión. | Keine Verbindung zu diesem Raum. Prüf den Code und ob du online bist.
The host's phone didn't answer. The host must keep the game open on the screen, then try again. | El teléfono del anfitrión no respondió. El anfitrión tiene que dejar el juego abierto en la pantalla. Luego inténtalo de nuevo. | Das Handy des Gastgebers hat nicht geantwortet. Der Gastgeber muss das Spiel offen auf dem Bildschirm lassen. Dann versuch es nochmal.
Found the room, but the two phones can't reach each other on this internet. Try both on the same wifi. | Encontramos la sala, pero los dos teléfonos no logran conectarse en esta red. Prueben los dos en el mismo wifi. | Raum gefunden, aber die zwei Handys erreichen sich in diesem Netz nicht. Versucht es beide im selben WLAN.

# ----- The lobby -----
Room code: friends type it in | Código de sala: tus amigos lo escriben | Raumcode: Freunde geben ihn ein
Public game: anyone can join | Juego público: cualquiera puede entrar | Öffentliches Spiel: Jeder kann mitmachen
📋 Share | 📋 Compartir | 📋 Teilen
A game is going on right now. Join whenever you're ready! | Hay un juego en curso. ¡Entra cuando estés listo! | Gerade läuft ein Spiel. Mach mit, wenn du bereit bist!
🎮 Join the game! | 🎮 ¡Entra al juego! | 🎮 Mach mit!
🔵 Blue | 🔵 Azul | 🔵 Blau
🔴 Red | 🔴 Rojo | 🔴 Rot
🛷 Racers | 🛷 Corredores | 🛷 Fahrer
📚 Words for this game | 📚 Palabras de este juego | 📚 Wörter für dieses Spiel
📚 Your level (everyone picks their own) | 📚 Tu nivel (cada uno elige el suyo) | 📚 Dein Level (jeder wählt sein eigenes)
Your level: {} · You know {} of {} well | Tu nivel: {} · Sabes bien {} de {} | Dein Level: {} · Du kannst {} von {} gut
You know {} of {} well | Sabes bien {} de {} | Du kannst {} von {} gut
You know {} of {} well · The host picks the words | Sabes bien {} de {} · El anfitrión elige las palabras | Du kannst {} von {} gut · Der Gastgeber wählt die Wörter
🛷 Your ride | 🛷 Tu vehículo | 🛷 Dein Fahrzeug
Start | Arranque | Start
Top speed | Velocidad máxima | Höchstgeschwindigkeit
Off-road | Todoterreno | Gelände
Acceleration | Aceleración | Beschleunigung
Off-road: snow, trees, rocks | Todoterreno: nieve, árboles, rocas | Gelände: Schnee, Bäume, Felsen
Weight: light = longer jumps | Peso: ligero = saltos más largos | Gewicht: leicht = weitere Sprünge
Joining in the middle? You ride a sled this race. Your pick is back for the next one. | ¿Entras a la mitad? En esta carrera vas en trineo. Tu elección vuelve en la próxima. | Mitten im Rennen dabei? Diesmal fährst du Schlitten. Deine Wahl gilt ab dem nächsten.
🛍️ Shop | 🛍️ Tienda | 🛍️ Laden
Tap to join | Toca para unirte | Tippen zum Beitreten
Start the battle! | ¡Que empiece la batalla! | Los geht die Schlacht!
Start the race! | ¡Que empiece la carrera! | Los geht das Rennen!
Waiting for the host to start… | Esperando a que el anfitrión empiece… | Warten, bis der Gastgeber startet…
Waiting for one more player… | Esperando a un jugador más… | Warten auf noch einen Spieler…
The game starts in {}… | El juego empieza en {}… | Das Spiel beginnt in {}…
Back to the lobby in a moment… | Volvemos a la sala en un momento… | Gleich geht es zurück in die Lobby…
📋 Invite link copied! Paste it to your friends. | 📋 ¡Enlace copiado! Pégaselo a tus amigos. | 📋 Einladungslink kopiert! Schick ihn deinen Freunden.
Room code: {} | Código de sala: {} | Raumcode: {}
Room {} | Sala {} | Raum {}
Level {} | Nivel {} | Level {}
🔍 Finding your level: now trying level {} | 🔍 Buscando tu nivel: probando el nivel {} | 🔍 Wir suchen dein Level: jetzt Level {}
✅ Found your level: level {} | ✅ Encontramos tu nivel: nivel {} | ✅ Dein Level ist gefunden: Level {}
⬆️ Level up! Now level {} | ⬆️ ¡Subiste de nivel! Ahora nivel {} | ⬆️ Level aufgestiegen! Jetzt Level {}
⬇️ Back to level {} for some practice | ⬇️ De vuelta al nivel {} para practicar | ⬇️ Zurück zu Level {} zum Üben
🚀 Great answers! A big jump to level {} | 🚀 ¡Muy bien! Un gran salto al nivel {} | 🚀 Super Antworten! Ein großer Sprung zu Level {}
⬇️ That was hard: back to level {} | ⬇️ Eso fue difícil: de vuelta al nivel {} | ⬇️ Das war schwer: zurück zu Level {}
👋 {} joined the game | 👋 {} entró al juego | 👋 {} ist dabei
👋 {} joined the Blue team | 👋 {} entró al equipo azul | 👋 {} ist im blauen Team
👋 {} joined the Red team | 👋 {} entró al equipo rojo | 👋 {} ist im roten Team
👋 {} left the game | 👋 {} salió del juego | 👋 {} hat das Spiel verlassen

# ----- Leaving -----
🚪 Leave the game? | 🚪 ¿Salir del juego? | 🚪 Spiel verlassen?
Yes, leave | Sí, salir | Ja, verlassen
No, stay | No, me quedo | Nein, bleiben
🧭 Start with assisted steering? | 🧭 ¿Empezar con dirección asistida? | 🧭 Mit Lenkhilfe anfangen?
The sled follows the path by itself, and you only change lanes. You can change this any time in the room. | El trineo sigue el camino solo, y tú solo cambias de carril. Puedes cambiarlo cuando quieras en la sala. | Der Schlitten folgt der Piste von selbst, und du wechselst nur die Spur. Du kannst das jederzeit im Raum ändern.
Yes, start with assisted steering | Sí, empezar con dirección asistida | Ja, mit Lenkhilfe anfangen
No, I have some experience with games | No, ya tengo algo de experiencia con juegos | Nein, ich habe etwas Erfahrung mit Spielen
You're the host: if you leave, the room closes for everyone. | Eres el anfitrión: si sales, la sala se cierra para todos. | Du bist der Gastgeber: Wenn du gehst, schließt der Raum für alle.
To come back later, join room {} again. | Para volver después, entra otra vez a la sala {}. | Um später zurückzukommen, tritt Raum {} wieder bei.

# ----- Full screen, phone -----
⛶ Full screen on iPhone | ⛶ Pantalla completa en iPhone | ⛶ Vollbild auf dem iPhone
In Safari, tap the Share button <b>⬆️</b> | En Safari, toca el botón Compartir <b>⬆️</b> | Tippe in Safari auf den Teilen-Knopf <b>⬆️</b>
Choose <b>“Add to Home Screen”</b> | Elige <b>“Agregar a inicio”</b> | Wähle <b>„Zum Home-Bildschirm“</b>
Open the game from the new icon: it fills the whole screen | Abre el juego desde el nuevo ícono: ocupa toda la pantalla | Öffne das Spiel über das neue Symbol: Es füllt den ganzen Bildschirm
Log in there too, so your progress comes with you. | Inicia sesión ahí también, para que tu progreso te acompañe. | Melde dich dort auch an, damit dein Fortschritt mitkommt.
Turn your phone sideways to see more of the map! | ¡Gira tu celular para ver más del mapa! | Dreh dein Handy quer, um mehr von der Karte zu sehen!

# ----- Questions -----
How do you say this in Hebrew? | ¿Cómo se dice esto en español? | Wie sagt man das auf Deutsch? | en=How do you say this in Spanish? | he=איך אומרים את זה בגרמנית? | xen=How do you say this in English? | xhe=איך אומרים את זה באנגלית?
Levels | Niveles | Stufen
Auto: a level for each player | Auto: un nivel para cada jugador | Auto: ein Level für jeden Spieler
✅ Correct! | ✅ ¡Correcto! | ✅ Richtig!
❌ The answer is {} | ❌ La respuesta es {} | ❌ Die Antwort ist {}
Next question in {}… | Siguiente pregunta en {}… | Nächste Frage in {}…

# ----- The shop (looks, rides, animals) -----
👕 Looks | 👕 Ropa | 👕 Outfits
🛷 Rides | 🛷 Vehículos | 🛷 Fahrzeuge
🐾 Animals | 🐾 Animales | 🐾 Tiere
⭐ {} points to spend | ⭐ {} puntos para gastar | ⭐ {} Punkte zum Ausgeben
You get a point for every right answer. What you buy is yours for good. | Ganas un punto por cada respuesta correcta. Lo que compras es tuyo para siempre. | Für jede richtige Antwort bekommst du einen Punkt. Was du kaufst, gehört dir für immer.
🔑 Log in to buy looks and mounts. The points you earn on this phone come with you. | 🔑 Inicia sesión para comprar ropa y vehículos. Los puntos de este celular vienen contigo. | 🔑 Melde dich an, um Outfits und Fahrzeuge zu kaufen. Die Punkte von diesem Handy kommen mit.
🏠 Leave it at home ({} with me) | 🏠 Dejarlo en casa ({} conmigo) | 🏠 Zu Hause lassen ({} dabei)
🐾 Take it along ({} with me) | 🐾 Llevarlo conmigo ({} conmigo) | 🐾 Mitnehmen ({} dabei)
✓ Wearing it | ✓ Lo llevas puesto | ✓ Hast du an
👕 Wear it | 👕 Ponértelo | 👕 Anziehen
🏇 Ride it | 🏇 Montarlo | 🏇 Losfahren
🛍️ Buy · ⭐ {} | 🛍️ Comprar · ⭐ {} | 🛍️ Kaufen · ⭐ {}
🔒 ⭐ {} · {} more to go | 🔒 ⭐ {} · te faltan {} | 🔒 ⭐ {} · noch {} fehlen
🐾 You can take {} animals along. Leave one at home first. | 🐾 Puedes llevar {} animales. Primero deja uno en casa. | 🐾 Du kannst {} Tiere mitnehmen. Lass zuerst eins zu Hause.
🔑 Log in first to buy and wear things | 🔑 Primero inicia sesión para comprar y usar cosas | 🔑 Melde dich zuerst an, um Sachen zu kaufen und zu benutzen
Log in to buy {}. Your {} points and your farm come with you. | Inicia sesión para comprar {}. Tus {} puntos y tu granja vienen contigo. | Melde dich an, um {} zu kaufen. Deine {} Punkte und dein Bauernhof kommen mit.
🛍️ You bought: {} | 🛍️ Compraste: {} | 🛍️ Gekauft: {}
🛍️ You can buy: {}. Open the shop 🎭 | 🛍️ Ya puedes comprar: {}. Abre la tienda 🎭 | 🛍️ Du kannst kaufen: {}. Öffne den Laden 🎭
⭐ +{} mastery points! You have {} to spend | ⭐ ¡+{} puntos de dominio! Tienes {} para gastar | ⭐ +{} Meisterpunkte! Du hast {} zum Ausgeben
You earned {} mastery points this game ({} so far). Log in to keep them, save your words, and buy looks and mounts. | Ganaste {} puntos de dominio en este juego ({} en total). Inicia sesión para guardarlos, guardar tus palabras y comprar ropa y vehículos. | Du hast in diesem Spiel {} Meisterpunkte verdient ({} insgesamt). Melde dich an, um sie zu behalten, deine Wörter zu speichern und Outfits und Fahrzeuge zu kaufen.
Log in to save your words, earn mastery points, and buy looks and mounts. | Inicia sesión para guardar tus palabras, ganar puntos de dominio y comprar ropa y vehículos. | Melde dich an, um deine Wörter zu speichern, Meisterpunkte zu sammeln und Outfits und Fahrzeuge zu kaufen.
It makes points only while there is food in the barn. | Solo da puntos mientras haya comida en el granero. | Es macht nur Punkte, solange Futter in der Scheune ist.
points an hour | puntos por hora | Punkte pro Stunde
food an hour | comida por hora | Futter pro Stunde
Start: how fast it gets going | Arranque: qué tan rápido arranca | Start: wie schnell es losfährt
Top speed: how fast it can go | Velocidad máxima: qué tan rápido puede ir | Höchstgeschwindigkeit: wie schnell es fahren kann
Off-road: deep snow, trees and rocks slow it less | Todoterreno: la nieve profunda, los árboles y las rocas lo frenan menos | Gelände: Tiefschnee, Bäume und Felsen bremsen es weniger
Weight: light ones fly further off jumps, heavy ones land sooner | Peso: los ligeros vuelan más lejos en los saltos, los pesados aterrizan antes | Gewicht: Leichte fliegen bei Sprüngen weiter, schwere landen früher
# (the looks)
Just me | Solo yo | Nur ich
Kippah | Kipá | Kippa
Ninja | Ninja | Ninja
Farmer | Granjero | Bauer
Wizard | Mago | Zauberer
Archer | Arquero | Bogenschütze
# (the rides)
Sled | Trineo | Schlitten
Snow tube | Flotador de nieve | Schneereifen
Skis | Esquís | Skier
Snowboard | Snowboard | Snowboard
Tractor | Tractor | Traktor
Bobsled | Bobsleigh | Bob
Horse | Caballo | Pferd
Snowmobile | Moto de nieve | Schneemobil
# (the animals)
No pet | Sin mascota | Kein Tier
Dog | Perro | Hund
Fox | Zorro | Fuchs
Penguin | Pingüino | Pinguin
Ibex | Íbice | Steinbock
Parrot | Loro | Papagei
Unicorn | Unicornio | Einhorn
Dragon | Dragón | Drache

# ----- Mt Hermon Racing -----
⬇ Drop | ⬇ Soltar | ⬇ Fallen lassen
Skid | Derrapar | Rutschen
Left | Izquierda | Links
Right | Derecha | Rechts
↩ Back to the path | ↩ Volver al camino | ↩ Zurück zur Piste
↩ Back on the path | ↩ De vuelta en el camino | ↩ Zurück auf der Piste
How to play | Cómo jugar | So wird gespielt
🛷 Your sled goes by itself. Hold the <b>left</b> or <b>right</b> side of the screen to steer. | 🛷 Tu trineo avanza solo. Mantén presionado el lado <b>izquierdo</b> o <b>derecho</b> de la pantalla para girar. | 🛷 Dein Schlitten fährt von selbst. Halte die <b>linke</b> oder <b>rechte</b> Seite des Bildschirms gedrückt, um zu lenken.
🧭 <b>Assisted steering:</b> the sled follows the path by itself. Tap the arrows to change lanes (that is how you pick an answer at a gate, pass another sled, and choose a way where the path splits). An arrow glowing gold? Go to that edge of the path and tap it once more: a secret shortcut! | 🧭 <b>Dirección asistida:</b> el trineo sigue el camino solo. Toca las flechas para cambiar de carril (así eliges una respuesta en una puerta, rebasas a otro trineo y escoges el camino donde se divide). ¿Una flecha brilla dorada? Ve a esa orilla del camino y tócala otra vez: ¡un atajo secreto! | 🧭 <b>Lenkhilfe:</b> Der Schlitten folgt der Piste von selbst. Tippe auf die Pfeile, um die Spur zu wechseln (so wählst du an einem Tor eine Antwort, überholst einen Schlitten und wählst den Weg, wo sich die Piste teilt). Ein Pfeil leuchtet golden? Fahr an diesen Rand der Piste und tippe noch einmal: eine geheime Abkürzung!
💨 A sharp bend? Hold the <b>skid button</b> next to the arrow on that side: the sled skids and turns much sharper, but it slows down. | 💨 ¿Una curva cerrada? Mantén presionado el <b>botón de derrape</b> junto a la flecha de ese lado: el trineo derrapa y gira mucho más cerrado, pero frena. | 💨 Eine scharfe Kurve? Halte den <b>Rutsch-Knopf</b> neben dem Pfeil auf dieser Seite: Der Schlitten rutscht und lenkt viel schärfer, wird aber langsamer.
❄️ You can leave the path and go any way you like! The deep snow is a bit slower, and there are trees and rocks. The <b>Back to the path</b> button puts you back. | ❄️ ¡Puedes salir del camino e ir por donde quieras! La nieve profunda es un poco más lenta, y hay árboles y rocas. El botón <b>Volver al camino</b> te regresa. | ❄️ Du kannst die Piste verlassen und fahren, wohin du willst! Im Tiefschnee bist du etwas langsamer, und es gibt Bäume und Felsen. Der Knopf <b>Zurück zur Piste</b> bringt dich zurück.
🤫 Look for <b>secret shortcuts</b>: a gap in the rocks on a zigzag, or a narrow trail between the trees. | 🤫 Busca <b>atajos secretos</b>: un hueco entre las rocas en un zigzag, o un sendero angosto entre los árboles. | 🤫 Such nach <b>geheimen Abkürzungen</b>: eine Lücke in den Felsen im Zickzack oder ein schmaler Pfad zwischen den Bäumen.
🚧 Every <b>gate</b> has an English word. Drive under the <b>right Hebrew</b> for a speed boost and a gift! A wrong answer? The gate bounces you back to try again. | 🚧 Cada <b>puerta</b> tiene una palabra en inglés. ¡Pasa por debajo del <b>español correcto</b> y gana turbo y un regalo! ¿Respuesta incorrecta? La puerta te rebota para que lo intentes otra vez. | 🚧 Jedes <b>Tor</b> hat ein hebräisches Wort. Fahr unter dem <b>richtigen deutschen Wort</b> durch und hol dir Turbo und ein Geschenk! Falsche Antwort? Das Tor wirft dich zurück und du versuchst es nochmal. | en=🚧 Every <b>gate</b> has an English word. Drive under the <b>right Spanish</b> for a speed boost and a gift! A wrong answer? The gate bounces you back to try again. | he=🚧 בכל <b>שער</b> יש מילה בעברית. נוסעים מתחת ל<b>תרגום הנכון בגרמנית</b> ומקבלים טורבו ומתנה! תשובה לא נכונה? השער מקפיץ אתכם אחורה, ומנסים שוב. | xen=🚧 Every <b>gate</b> has a Hebrew word. Drive under the <b>right English</b> for a speed boost and a gift! A wrong answer? The gate bounces you back to try again. | xhe=🚧 בכל <b>שער</b> יש מילה בעברית. נוסעים מתחת ל<b>תרגום הנכון באנגלית</b> ומקבלים טורבו ומתנה! תשובה לא נכונה? השער מקפיץ אתכם אחורה, ומנסים שוב.
🎁 The gifts: a <b>mango</b> (thrown ahead), a <b>rimon</b> (throw it ahead or drop it behind you, and it blows up), a <b>gas cloud</b>, an <b>orange</b> (a huge burst of speed), an <b>eagle</b> (it flies to the sled in first place, lifts it up and carries it far off the path), a <b>pigeon</b> (it flies to the sled in first place and makes it spin out), a <b>penguin</b> (it slides you far down the path, then knocks over the nearest sled), a <b>banana peel</b>, a <b>date</b> (a long, gentle burst of speed), a <b>wall-nut</b> (whoever runs into it bounces back) or <b>Savta</b> (she whacks everyone close with her celery, and your sled goes a little faster). <b>Llamas</b> stand on the path too, and they spit. Hit by a mango, a rimon, a pigeon or a penguin? Answer a question to wipe the mess off your screen. Further back in the race you get more pigeons, eagles and penguins. Riding right behind another sled = a <b>slipstream</b>: you go faster. | 🎁 Los regalos: un <b>mango</b> (se lanza hacia adelante), una <b>granada</b> (lánzala hacia adelante o suéltala atrás, y explota), una <b>nube de gas</b>, una <b>naranja</b> (un gran impulso de velocidad), un <b>águila</b> (vuela al trineo en primer lugar, lo levanta y lo lleva lejos del camino), una <b>paloma</b> (vuela al trineo en primer lugar y lo hace girar), un <b>pingüino</b> (te desliza lejos camino abajo y luego derriba al trineo más cercano), una <b>cáscara de plátano</b>, un <b>dátil</b> (un impulso de velocidad largo y suave), una <b>nuez gigante</b> (quien choca con ella rebota hacia atrás) o la <b>Savta</b> (golpea con su apio a todos los que están cerca, y tu trineo va un poco más rápido). En el camino también hay <b>llamas</b>, y escupen. ¿Te pegó un mango, una granada, una paloma o un pingüino? Responde una pregunta para limpiar tu pantalla. Más atrás en la carrera recibes más palomas, águilas y pingüinos. Ir justo detrás de otro trineo = <b>rebufo</b>: vas más rápido. | 🎁 Die Geschenke: eine <b>Mango</b> (nach vorne geworfen), ein <b>Granatapfel</b> (nach vorne werfen oder hinter dir fallen lassen, und er explodiert), eine <b>Gaswolke</b>, eine <b>Orange</b> (ein riesiger Geschwindigkeitsschub), ein <b>Adler</b> (er fliegt zum Schlitten auf Platz 1, hebt ihn hoch und trägt ihn weit von der Piste), eine <b>Taube</b> (sie fliegt zum Schlitten auf Platz 1 und bringt ihn ins Schleudern), ein <b>Pinguin</b> (er rutscht dich weit die Piste hinunter und wirft dann den nächsten Schlitten um), eine <b>Bananenschale</b>, eine <b>Dattel</b> (ein langer, sanfter Geschwindigkeitsschub), eine <b>Riesennuss</b> (wer hineinfährt, prallt zurück) oder <b>Savta</b> (sie haut alle in der Nähe mit ihrem Sellerie, und dein Schlitten wird etwas schneller). Auf der Piste stehen auch <b>Lamas</b>, und sie spucken. Von einer Mango, einem Granatapfel, einer Taube oder einem Pinguin getroffen? Beantworte eine Frage, um deinen Bildschirm sauber zu wischen. Weiter hinten im Rennen bekommst du mehr Tauben, Adler und Pinguine. Direkt hinter einem anderen Schlitten fahren = <b>Windschatten</b>: Du wirst schneller.
↪️ In the curves, steer to the inside or you'll slide out. | ↪️ En las curvas, gira hacia adentro o te vas a salir. | ↪️ Lenk in den Kurven nach innen, sonst rutschst du raus.
🏁 Slide all the way down from Mt Hermon to the <b>Kinneret</b>. First one there wins! | 🏁 Deslízate desde el Monte Hermón hasta el <b>Kinéret</b>. ¡El primero en llegar gana! | 🏁 Rutsch vom Hermon ganz hinunter zum <b>See Genezareth</b>. Wer zuerst ankommt, gewinnt!
🧭 Assisted steering: ON | 🧭 Dirección asistida: ACTIVADA | 🧭 Lenkhilfe: AN
🧭 Assisted steering: off | 🧭 Dirección asistida: apagada | 🧭 Lenkhilfe: aus
🧭 Assisted steering | 🧭 Dirección asistida | 🧭 Lenkhilfe
🤫 A secret shortcut! | 🤫 ¡Un atajo secreto! | 🤫 Eine geheime Abkürzung!
🤫 A secret trail! | 🤫 ¡Un sendero secreto! | 🤫 Ein geheimer Pfad!
🐧 Too close to a gate! Use the penguin after it | 🐧 ¡Muy cerca de una puerta! Usa el pingüino después | 🐧 Zu nah an einem Tor! Benutz den Pinguin danach
💨 Slipstream! Stay right behind a sled to go faster | 💨 ¡Rebufo! Quédate justo detrás de un trineo para ir más rápido | 💨 Windschatten! Bleib direkt hinter einem Schlitten, dann bist du schneller
🦅 No way back for you: ride back to the path yourself! | 🦅 No hay regreso automático: ¡vuelve al camino tú solo! | 🦅 Kein Weg zurück für dich: Fahr selbst zurück zur Piste!
🌽 +200 g of food for your farm | 🌽 +200 g de comida para tu granja | 🌽 +200 g Futter für deinen Bauernhof
Gate {} skipped: no gift | Saltaste la puerta {}: sin regalo | Tor {} übersprungen: kein Geschenk
🚩 Gate {}: you rode through it. Now its question! | 🚩 Puerta {}: la pasaste. ¡Ahora su pregunta! | 🚩 Tor {}: Du bist durchgefahren. Jetzt kommt die Frage!
🪨 A rock! Answer to hop over it | 🪨 ¡Una roca! Responde para saltarla | 🪨 Ein Felsen! Antworte, um drüberzuspringen
🪨 A boulder! Answer to hop over it | 🪨 ¡Una roca gigante! Responde para saltarla | 🪨 Ein riesiger Felsen! Antworte, um drüberzuspringen
🪨 Stuck on the rock! Answer to get going again | 🪨 ¡Atascado en la roca! Responde para seguir | 🪨 Am Felsen hängen geblieben! Antworte, um weiterzufahren
🥭 Mango juice all over! Answer to wipe it off | 🥭 ¡Jugo de mango por todos lados! Responde para limpiarlo | 🥭 Überall Mangosaft! Antworte, um ihn wegzuwischen
💥 Rimon seeds everywhere! Answer to wipe them off | 💥 ¡Semillas de granada por todos lados! Responde para limpiarlas | 💥 Überall Granatapfelkerne! Antworte, um sie wegzuwischen
🕊️ Feathers in your face! Answer to shake them off | 🕊️ ¡Plumas en tu cara! Responde para sacudirlas | 🕊️ Federn im Gesicht! Antworte, um sie abzuschütteln
🏁 {} finished in {} place! | 🏁 ¡{} terminó en {} lugar! | 🏁 {} ist auf Platz {} ins Ziel gekommen!
☁️ {}'s gas! You can hardly see! | ☁️ ¡El gas de {}! ¡Casi no ves nada! | ☁️ Gas von {}! Du siehst kaum etwas!
🦅 An eagle grabbed the leader! It's carrying you way off the path! Find your own way back! | 🦅 ¡Un águila atrapó al líder! ¡Te lleva lejos del camino! ¡Encuentra tú solo el regreso! | 🦅 Ein Adler hat den Führenden gepackt! Er trägt dich weit von der Piste! Find selbst zurück!
🦅 An eagle grabbed you! It's carrying you off the path! Find your own way back! | 🦅 ¡Un águila te atrapó! ¡Te lleva fuera del camino! ¡Encuentra tú solo el regreso! | 🦅 Ein Adler hat dich gepackt! Er trägt dich von der Piste! Find selbst zurück!
🐧 Your penguin caught {}! | 🐧 ¡Tu pingüino atrapó a {}! | 🐧 Dein Pinguin hat {} erwischt!
🍌 You slipped on a banana peel! | 🍌 ¡Te resbalaste con una cáscara de plátano! | 🍌 Du bist auf einer Bananenschale ausgerutscht!
🍌 You slipped on a banana peel! Answer to get going | 🍌 ¡Te resbalaste con una cáscara de plátano! Responde para seguir | 🍌 Du bist auf einer Bananenschale ausgerutscht! Antworte, um weiterzufahren
🌋 You fell off the bridge! Answer to climb back on | 🌋 ¡Te caíste del puente! Responde para volver a subir | 🌋 Du bist von der Brücke gefallen! Antworte, um wieder hinaufzuklettern
🪨 A stalactite fell on you! Answer to get going | 🪨 ¡Te cayó una estalactita! Responde para seguir | 🪨 Ein Stalaktit ist auf dich gefallen! Antworte, um weiterzufahren
🐐 You crashed into a goat! Answer to get going | 🐐 ¡Chocaste con una cabra! Responde para seguir | 🐐 Du bist gegen eine Ziege gefahren! Antworte, um weiterzufahren
🦙 A llama spat on you! Answer to wipe it off | 🦙 ¡Una llama te escupió! Responde para limpiarte | 🦙 Ein Lama hat dich angespuckt! Antworte, um es abzuwischen
👵 Savta whacked you with her celery! Answer to get going | 👵 ¡La abuela te pegó con su apio! Responde para seguir | 👵 Oma hat dich mit ihrem Sellerie gehauen! Antworte, um weiterzufahren
🐧 A penguin knocked you over! Answer to get going | 🐧 ¡Un pingüino te derribó! Responde para seguir | 🐧 Ein Pinguin hat dich umgeworfen! Antworte, um weiterzufahren
🕊️ {}'s pigeon dived at you! | 🕊️ ¡La paloma de {} se lanzó contra ti! | 🕊️ Die Taube von {} hat dich angegriffen!
🕊️ A pigeon dived at you! | 🕊️ ¡Una paloma se lanzó contra ti! | 🕊️ Eine Taube hat dich angegriffen!
💥 {}'s rimon blew up next to you! | 💥 ¡La granada de {} explotó junto a ti! | 💥 Der Granatapfel von {} ist neben dir explodiert!
💥 A rimon blew up next to you! | 💥 ¡Una granada explotó junto a ti! | 💥 Ein Granatapfel ist neben dir explodiert!
🥭 {}'s mango hit you! | 🥭 ¡El mango de {} te pegó! | 🥭 Die Mango von {} hat dich getroffen!
🥭 A mango hit you! | 🥭 ¡Un mango te pegó! | 🥭 Eine Mango hat dich getroffen!
🎯 You got {}! | 🎯 ¡Le diste a {}! | 🎯 Du hast {} getroffen!
🏆 1st place: {} | 🏆 Primer lugar: {} | 🏆 1. Platz: {}
⏱️ The race is over | ⏱️ La carrera terminó | ⏱️ Das Rennen ist vorbei
Results | Resultados | Ergebnisse
didn't finish | no terminó | nicht im Ziel
# (the gifts)
Banana peel | Cáscara de plátano | Bananenschale
Banana peel ×{} | Cáscara de plátano ×{} | Bananenschale ×{}
Mango | Mango | Mango
Gas cloud | Nube de gas | Gaswolke
Date: long boost | Dátil: turbo largo | Dattel: langer Turbo
Wall-nut | Nuez gigante | Riesen-Walnuss
Llama | Llama | Lama
Savta | Abuela | Oma
Orange: super burst | Naranja: súper turbo | Orange: Superschub
Pigeon | Paloma | Taube
Eagle | Águila | Adler
Penguin: slide! | Pingüino: ¡a deslizar! | Pinguin: rutsch!
Throw rimon | Lanzar granada | Granatapfel werfen
🍌 2 banana peels! Tap the button to drop one behind you | 🍌 ¡2 cáscaras de plátano! Toca el botón para soltar una detrás de ti | 🍌 2 Bananenschalen! Tippe auf den Knopf, um eine hinter dir fallen zu lassen
🥭 A mango! Tap the button to throw it ahead | 🥭 ¡Un mango! Toca el botón para lanzarlo hacia adelante | 🥭 Eine Mango! Tippe auf den Knopf, um sie nach vorne zu werfen
☁️ Gas! Tap the button: the sleds close behind you will hardly see a thing | ☁️ ¡Gas! Toca el botón: los trineos que vienen detrás casi no verán nada | ☁️ Gas! Tippe auf den Knopf: Die Schlitten direkt hinter dir sehen kaum noch etwas
🌴 A date! Tap the button for a long, gentle burst of speed | 🌴 ¡Un dátil! Toca el botón para un impulso de velocidad largo y suave | 🌴 Eine Dattel! Tippe auf den Knopf für einen langen, sanften Geschwindigkeitsschub
🍌 A banana peel! Tap the button to drop it behind you | 🍌 ¡Una cáscara de plátano! Toca el botón para soltarla detrás de ti | 🍌 Eine Bananenschale! Tippe auf den Knopf, um sie hinter dir fallen zu lassen
🌰 A wall-nut! Tap the button to put it on the path behind you: whoever hits it bounces back | 🌰 ¡Una nuez gigante! Toca el botón para ponerla en el camino detrás de ti: quien choque con ella rebota hacia atrás | 🌰 Eine Riesen-Walnuss! Tippe auf den Knopf, um sie hinter dir auf die Piste zu legen: Wer dagegen fährt, prallt zurück
👵 Savta! Tap the button: she rides on your sled, whacks everyone close with her celery, and you go a little faster | 👵 ¡La abuela! Toca el botón: viaja en tu trineo, le pega con su apio a todos los que estén cerca y vas un poco más rápido | 👵 Oma! Tippe auf den Knopf: Sie fährt auf deinem Schlitten mit, haut alle in der Nähe mit ihrem Sellerie, und du fährst etwas schneller
🍊 An orange! Tap the button for a very fast, very short burst | 🍊 ¡Una naranja! Toca el botón para un impulso muy rápido y muy corto | 🍊 Eine Orange! Tippe auf den Knopf für einen sehr schnellen, sehr kurzen Schub
🕊️ A pigeon! Tap the button: it flies fast to the sled in FIRST place and makes it spin out | 🕊️ ¡Una paloma! Toca el botón: vuela rápido al trineo en PRIMER lugar y lo hace girar | 🕊️ Eine Taube! Tippe auf den Knopf: Sie fliegt schnell zum Schlitten auf Platz EINS und bringt ihn ins Schleudern
🦅 An eagle! Tap the button: it flies to the sled in FIRST place, lifts it up and carries it far off the path | 🦅 ¡Un águila! Toca el botón: vuela al trineo en PRIMER lugar, lo levanta y lo lleva lejos del camino | 🦅 Ein Adler! Tippe auf den Knopf: Er fliegt zum Schlitten auf Platz EINS, hebt ihn hoch und trägt ihn weit von der Piste
🐧 A penguin! Tap the button: it slides your sled far down the path, then knocks over the nearest sled | 🐧 ¡Un pingüino! Toca el botón: desliza tu trineo lejos camino abajo y luego derriba al trineo más cercano | 🐧 Ein Pinguin! Tippe auf den Knopf: Er rutscht deinen Schlitten weit die Piste hinunter und wirft dann den nächsten Schlitten um
💣 A rimon! Big button = throw it ahead. Small button = drop it behind you | 💣 ¡Una granada! Botón grande = lanzarla adelante. Botón chico = soltarla atrás | 💣 Ein Granatapfel! Großer Knopf = nach vorne werfen. Kleiner Knopf = hinter dir fallen lassen
# (drawn on the race screen)
Correct! {} = {} · ⚡ Boost + 🎁 gift! | ¡Correcto! {} = {} · ⚡ ¡Turbo + 🎁 regalo! | Richtig! {} = {} · ⚡ Turbo + 🎁 Geschenk!
Not that one. Try again: {} | Esa no. Intenta otra vez: {} | Nicht das. Nochmal: {}
Go THROUGH the gate: {} | Pasa POR la puerta: {} | Fahr DURCH das Tor: {}
You finished! {} place | ¡Terminaste! {} lugar | Im Ziel! {} Platz
{} of {} | {} de {} | {} von {}
km/h | km/h | km/h
Spinning out! | ¡Girando! | Schleudern!
Jump! | ¡Salto! | Sprung!
Skid! | ¡Derrape! | Rutschen!
Boost! | ¡Turbo! | Turbo!
❄️ Off the path — slow! | ❄️ Fuera del camino: ¡lento! | ❄️ Neben der Piste – langsam!
Go! | ¡Ya! | Los!
Assisted steering: the sled follows the path by itself | Dirección asistida: el trineo sigue el camino solo | Lenkhilfe: Der Schlitten folgt der Piste von selbst
Tap ◀ or ▶ to change lanes | Toca ◀ o ▶ para cambiar de carril | Tippe auf ◀ oder ▶, um die Spur zu wechseln
Hold ◀ or ▶ (or anywhere on that side) to turn | Mantén ◀ o ▶ (o cualquier parte de ese lado) para girar | Halte ◀ oder ▶ (oder irgendwo auf der Seite), um zu lenken
Skid buttons: only for a very sharp bend (sharper, but slower) | Botones de derrape: solo para curvas muy cerradas (más cerrado, pero más lento) | Rutsch-Knöpfe: nur für sehr scharfe Kurven (schärfer, aber langsamer)
MT HERMON RACING | CARRERA DEL HERMÓN | HERMON-RENNEN
KINNERET | KINÉRET | SEE GENEZARETH

# ----- Gamla Tower (tower/tower-game.js) -----
Gamla Tower | Torre de Gamla | Gamla-Turm
Arcade | Arcade | Spielhalle
Golan Times | Golan Times | Golan Times
Coming soon | Próximamente | Demnächst
👆 Drag left and right to spin the tower | 👆 Arrastra a la izquierda y a la derecha para girar la torre | 👆 Zieh nach links und rechts, um den Turm zu drehen
Drop through the right answer! | ¡Cae por la respuesta correcta! | Fall durch die richtige Antwort!
New best! | ¡Nuevo récord! | Neuer Rekord!
Game over | Fin del juego | Spiel vorbei
Points: {} · Floors: {} | Puntos: {} · Pisos: {} | Punkte: {} · Stockwerke: {}
Right the first time: {} of {} | Bien a la primera: {} de {} | Beim ersten Mal richtig: {} von {}
▶ Play again | ▶ Jugar otra vez | ▶ Nochmal spielen

# ----- Word by Word (word/word-game.js) -----
Word by Word | Palabra por palabra | Wort für Wort
Word bank | Banco de palabras | Wortbank
Try | Probar | Prüfen
🏦 {} words | 🏦 {} palabras | 🏦 {} Wörter
Type the word, letter by letter · {} letters | Escribe la palabra, letra por letra · {} letras | Schreib das Wort, Buchstabe für Buchstabe · {} Buchstaben
Fill all {} boxes first | Primero llena las {} casillas | Füll zuerst alle {} Kästchen
Not this time. Here it is: | Esta vez no. Aquí está: | Diesmal nicht. Hier ist es:
🎯 First try! | 🎯 ¡Al primer intento! | 🎯 Beim ersten Versuch!
Type the sentence · {} words | Escribe la frase · {} palabras | Schreib den Satz · {} Wörter
Level {} · 🏦 {} | Nivel {} · 🏦 {} | Level {} · 🏦 {}
✓ Try | ✓ Probar | ✓ Prüfen
⏭ Skip | ⏭ Saltar | ⏭ Überspringen
⏭ Skipped. Here it is: | ⏭ Saltada. Aquí está: | ⏭ Übersprungen. Hier ist es:
✅ Got it in {} tries | ✅ Lo lograste en {} intentos | ✅ Geschafft in {} Versuchen
Tap for the next word › | Toca para la siguiente palabra › | Tippe für das nächste Wort ›
🏦 My word bank: {} words | 🏦 Mi banco de palabras: {} palabras | 🏦 Meine Wortbank: {} Wörter
Found {} of them. Tap a word to hear it. | Encontraste {} de ellas. Toca una palabra para escucharla. | {} davon gefunden. Tippe auf ein Wort, um es zu hören.
Play to fill your bank: every word you meet goes in. | Juega para llenar tu banco: cada palabra que encuentres entra. | Spiel, um deine Bank zu füllen: Jedes Wort, das dir begegnet, kommt hinein.
Word by Word is for the language courses. Pick one with 🌐. | Palabra por palabra es para los cursos de idiomas. Elige uno con 🌐. | Wort für Wort ist für die Sprachkurse. Wähl einen mit 🌐.

# ----- Market Traders (market/market-game.js) -----
Market Traders | Comerciantes del mercado | Markthändler
Welcome to the market! | ¡Bienvenido al mercado! | Willkommen auf dem Markt!
You have a little stall here (⭐). Find things, buy them cheap, and sell them for more! | Aquí tienes un puestito (⭐). ¡Encuentra cosas, cómpralas baratas y véndelas más caras! | Du hast hier einen kleinen Stand (⭐). Finde Sachen, kauf sie billig und verkauf sie teurer!
Haggle! Every trader is different. Real prices, real money. | ¡Regatea! Cada comerciante es diferente. Precios reales, dinero real. | Handle! Jeder Händler ist anders. Echte Preise, echtes Geld.
Tap a stall to talk to the trader. Everyone speaks the language you're learning: tap a speech bubble to see it in yours. | Toca un puesto para hablar con el comerciante. Todos hablan el idioma que estás aprendiendo: toca un globo de diálogo para verlo en el tuyo. | Tippe auf einen Stand, um mit dem Händler zu sprechen. Alle sprechen die Sprache, die du lernst: Tippe auf eine Sprechblase, um sie in deiner Sprache zu sehen.
✨ = something to find. Answer a question to pick it up. | ✨ = algo para encontrar. Responde una pregunta para recogerlo. | ✨ = etwas zum Finden. Beantworte eine Frage, um es aufzuheben.
You start with {}. | Empiezas con {}. | Du startest mit {}.
This market is still being set up. Try another language with 🌐. | Este mercado todavía se está armando. Prueba otro idioma con 🌐. | Dieser Markt wird noch aufgebaut. Probier eine andere Sprache mit 🌐.
You found something! | ¡Encontraste algo! | Du hast etwas gefunden!
📖 New in your album! | 📖 ¡Nuevo en tu álbum! | 📖 Neu in deinem Album!
Worth about {} | Vale unos {} | Etwa {} wert
My things: {} | Mis cosas: {} | Meine Sachen: {}
Money: {} · Things worth about {} | Dinero: {} · Cosas que valen unos {} | Geld: {} · Sachen im Wert von etwa {}
Nothing yet. Find things (✨) or buy some! | Todavía nada. ¡Encuentra cosas (✨) o compra algunas! | Noch nichts. Finde Sachen (✨) oder kauf welche!
My album: {} of {} | Mi álbum: {} de {} | Mein Album: {} von {}
Stones | Piedras | Steine
Crystals | Cristales | Kristalle
Fossils | Fósiles | Fossilien
Shells | Conchas | Muscheln
Coins and old things | Monedas y cosas antiguas | Münzen und alte Sachen
Beach and nature | Playa y naturaleza | Strand und Natur
More treasures | Más tesoros | Mehr Schätze
Where to? | ¿A dónde? | Wohin?
Not enough money: the trip costs {}. | No te alcanza: el viaje cuesta {}. | Nicht genug Geld: Die Fahrt kostet {}.
Not enough money. | No te alcanza el dinero. | Nicht genug Geld.
You only have {}. | Solo tienes {}. | Du hast nur {}.
🛍️ Buy | 🛍️ Comprar | 🛍️ Kaufen
💰 Sell | 💰 Vender | 💰 Verkaufen
🔁 Swap | 🔁 Cambiar | 🔁 Tauschen
👋 Bye | 👋 Adiós | 👋 Tschüss
💵 Pay | 💵 Pagar | 💵 Bezahlen
💬 Say it | 💬 Decirlo | 💬 Sag es
💬 More | 💬 Más | 💬 Mehr
💬 Another price… | 💬 Otro precio… | 💬 Ein anderer Preis …
💬 Ask for more… | 💬 Pedir más… | 💬 Mehr verlangen …
🚪 Close the stall | 🚪 Cerrar el puesto | 🚪 Stand schließen
🤑 Great deal! | 🤑 ¡Qué buen trato! | 🤑 Super Geschäft!
Sold cheap… it's worth more. | Lo vendiste barato… vale más. | Billig verkauft … es ist mehr wert.
Tap something to ask its price. | Toca algo para preguntar su precio. | Tippe auf etwas, um nach dem Preis zu fragen.
What do you say? (Ask the price.) | ¿Qué dices? (Pregunta el precio.) | Was sagst du? (Frag nach dem Preis.)
What now? (Tap the bubble to see it in your language.) | ¿Y ahora? (Toca el globo para verlo en tu idioma.) | Und jetzt? (Tippe auf die Blase, um sie in deiner Sprache zu sehen.)
Tap the bubble to see it in your language. | Toca el globo para verlo en tu idioma. | Tippe auf die Blase, um sie in deiner Sprache zu sehen.
Your price: | Tu precio: | Dein Preis:
Your offer: | Tu oferta: | Dein Angebot:
You want: | Quieres: | Du willst:
Name your price. (It's worth about {}.) | Di tu precio. (Vale unos {}.) | Nenn deinen Preis. (Es ist etwa {} wert.)
Pay {}: put money on the counter. | Paga {}: pon dinero en el mostrador. | Bezahl {}: Leg Geld auf die Theke.
In your wallet: {} | En tu cartera: {} | In deinem Geldbeutel: {}
Tap one of your things to offer it. | Toca una de tus cosas para ofrecerla. | Tippe auf eine deiner Sachen, um sie anzubieten.
Tap one of yours: they'll offer something for it. | Toca una de las tuyas: te ofrecerán algo a cambio. | Tippe auf eine deiner Sachen: Sie bieten dir etwas dafür an.
You have nothing they buy. | No tienes nada que compren. | Du hast nichts, was sie kaufen.
Find things to swap first (✨). | Primero encuentra cosas para cambiar (✨). | Finde zuerst Sachen zum Tauschen (✨).
Wait for a customer… | Espera a un cliente… | Warte auf einen Kunden …
What do they want? Tap it on your counter. | ¿Qué quieren? Tócalo en tu mostrador. | Was wollen sie? Tippe es auf deiner Theke an.
Your stall is empty! Find things (✨) or buy some to sell. | ¡Tu puesto está vacío! Encuentra cosas (✨) o compra algunas para vender. | Dein Stand ist leer! Finde Sachen (✨) oder kauf welche zum Verkaufen.
Next customer coming… | Ya viene el siguiente cliente… | Der nächste Kunde kommt …

# ----- Market Traders 2 (market-bag.js, market-life.js, market-craft.js) -----
A closer look | De cerca | Genauer hingeschaut
🎒 My bag: {} of {} | 🎒 Mi mochila: {} de {} | 🎒 Meine Tasche: {} von {}
📖 My album: {} of {} | 📖 Mi álbum: {} de {} | 📖 Mein Album: {} von {}
All {} | Todo {} | Alles {}
Finds {} | Hallazgos {} | Fundstücke {}
Food {} | Comida {} | Essen {}
Materials {} | Materiales {} | Material {}
Handmade {} | Hecho a mano {} | Handgemacht {}
For my stall {} | Para mi puesto {} | Für meinen Stand {}
Other {} | Otros {} | Anderes {}
Worth | Valor | Wert
Newest | Lo más nuevo | Neueste
Rarest | Lo más raro | Seltenste
Name | Nombre | Name
How many | Cuántos | Anzahl
Tap a thing to see it, star it ⭐ or keep it 🔒 (kept things are never sold). | Toca una cosa para verla, márcala con ⭐ o guárdala 🔒 (lo que guardas nunca se vende). | Tippe auf eine Sache, um sie anzusehen, mit ⭐ zu markieren oder zu behalten 🔒 (Behaltenes wird nie verkauft).
You have {} · worth about {} each | Tienes {} · cada uno vale unos {} | Du hast {} · je etwa {} wert
Hear it | Escuchar | Anhören
Starred | Marcado | Markiert
Star it | Marcar | Markieren
Kept (not for sale) | Guardado (no se vende) | Behalten (nicht zu verkaufen)
Keep it | Guardar | Behalten
Feed my pet | Darle de comer a mi mascota | Mein Haustier füttern
Use this bag | Usar esta mochila | Diese Tasche benutzen
← Back to my bag | ← Volver a mi mochila | ← Zurück zur Tasche
Your bag is full! Put things in your stall's boxes (⭐ → 🧺 Arrange), or get a bigger bag. | ¡Tu mochila está llena! Pon cosas en las cajas de tu puesto (⭐ → 🧺 Acomodar) o consigue una mochila más grande. | Deine Tasche ist voll! Leg Sachen in die Kisten deines Stands (⭐ → 🧺 Einräumen) oder hol dir eine größere Tasche.
Sell | Vender | Verkaufen
Arrange | Acomodar | Einräumen
Your tables are empty! Tap 🧺 Arrange and put things on them. | ¡Tus mesas están vacías! Toca 🧺 Acomodar y pon cosas en ellas. | Deine Tische sind leer! Tippe auf 🧺 Einräumen und stell Sachen darauf.
Your stall: {} ({}/100). Tap a thing, then a place on the stall. | Tu puesto: {} ({}/100). Toca una cosa y luego un lugar en el puesto. | Dein Stand: {} ({}/100). Tippe auf eine Sache, dann auf einen Platz am Stand.
Now tap a place on your stall. | Ahora toca un lugar en tu puesto. | Tippe jetzt auf einen Platz an deinem Stand.
Fill the empty places. | Llena los lugares vacíos. | Füll die leeren Plätze.
💡 Put things of the same kind together. | 💡 Pon juntas las cosas del mismo tipo. | 💡 Stell Sachen von der gleichen Art zusammen.
Fruit in crates and baskets, jewelry in a glass case, clothes on a rack. | La fruta en cajas y canastas, las joyas en una vitrina, la ropa en un perchero. | Obst in Kisten und Körbe, Schmuck in eine Vitrine, Kleidung an einen Ständer.
Decorate! A lantern or a rug brings people in. | ¡Decora! Un farol o un tapete atrae a la gente. | Schmück deinen Stand! Eine Laterne oder ein Teppich lockt Leute an.
More furniture = more room: the second-hand shop and the carpenter have some. | Más muebles = más espacio: la tienda de segunda mano y el carpintero tienen algunos. | Mehr Möbel = mehr Platz: Der Secondhandladen und der Schreiner haben welche.
In my stall's boxes | En las cajas de mi puesto | In den Kisten meines Stands
In my bag | En mi mochila | In meiner Tasche
Nothing to put out. Find things (✨) or buy some! | No hay nada que poner. ¡Encuentra cosas (✨) o compra algunas! | Nichts zum Hinstellen. Finde Sachen (✨) oder kauf welche!
Put my bag in the boxes | Vaciar mi mochila en las cajas | Tasche in die Kisten leeren
Arrange it for me | Acomódalo por mí | Räum es für mich ein
Open for customers | Abrir para los clientes | Für Kunden öffnen
That place has furniture already. Take it away first (tap it when it's empty). | Ese lugar ya tiene un mueble. Primero quítalo (tócalo cuando esté vacío). | Da steht schon ein Möbelstück. Nimm es zuerst weg (tippe darauf, wenn es leer ist).
Pick a piece of furniture from your things first (🪑). | Primero elige un mueble de tus cosas (🪑). | Wähl zuerst ein Möbelstück aus deinen Sachen (🪑).
Empty it first: tap each thing on it. | Primero vacíalo: toca cada cosa que tiene encima. | Räum es zuerst leer: Tippe auf jede Sache darauf.
This one came with your stall: it stays. | Este venía con tu puesto: se queda. | Das gehört zu deinem Stand: Es bleibt.
Make | Encargar | Bestellen
Gift | Regalar | Schenken
Chat | Platicar | Plaudern
Stranger | Desconocido | Fremd
Acquaintance | Conocido | Bekannt
Friend | Amigo | Befreundet
Good friend | Buen amigo | Gut befreundet
Close friend | Amigo cercano | Eng befreundet
Best friend | Mejor amigo | Beste Freunde
❤️ {}: 1 heart! | ❤️ {}: ¡1 corazón! | ❤️ {}: 1 Herz!
❤️ {}: {} hearts! | ❤️ {}: ¡{} corazones! | ❤️ {}: {} Herzen!
You have the {} they asked for! | ¡Tienes lo que te pidieron: {}! | Du hast, worum sie dich gebeten haben: {}!
Later | Luego | Später
A favor: bring {}. Reward: {} and ❤️. | Un favor: trae {}. Premio: {} y ❤️. | Ein Gefallen: Bring {}. Belohnung: {} und ❤️.
Yes, I'll bring it! | ¡Sí, te lo traigo! | Ja, ich bring's dir!
Added to your notebook. | Quedó anotado en tu libreta. | Steht jetzt in deinem Notizbuch.
One gift a day counts the most: come back tomorrow! | Un regalo al día es lo que más cuenta: ¡vuelve mañana! | Ein Geschenk pro Tag zählt am meisten: Komm morgen wieder!
Nothing to give yet. | Todavía no tienes nada que regalar. | Noch nichts zum Verschenken.
You already gave a gift today. (Another one counts a little.) | Hoy ya diste un regalo. (Otro cuenta un poquito.) | Du hast heute schon etwas geschenkt. (Noch eins zählt ein bisschen.)
Give something from your bag. What do they love? Try and see! | Regala algo de tu mochila. ¿Qué le encantará? ¡Prueba y verás! | Schenk etwas aus deiner Tasche. Was gefällt wohl am meisten? Probier's aus!
A friend tells you things… (tap the bubble to see it in your language) | Un amigo te cuenta cosas… (toca el globo para verlo en tu idioma) | Freunde erzählen dir Sachen … (tippe auf die Blase, um sie in deiner Sprache zu sehen)
Chat once a day to become friends. Friends tell you more! | Platica una vez al día para hacerse amigos. ¡Los amigos te cuentan más! | Plaudere einmal am Tag, um Freunde zu werden. Freunde erzählen dir mehr!
My notebook | Mi libreta | Mein Notizbuch
Favors & orders | Favores y encargos | Gefallen & Bestellungen
My people | Mi gente | Meine Leute
My pets | Mis mascotas | Meine Haustiere
Nothing yet. Traders with ❗ have a favor to ask, and craftsmen 🛠️ make things for you. | Todavía nada. Los comerciantes con ❗ te quieren pedir un favor, y los artesanos 🛠️ hacen cosas para ti. | Noch nichts. Händler mit ❗ wollen dich um einen Gefallen bitten, und Handwerker 🛠️ machen Sachen für dich.
{} Reward {} · you have {} of {} | {} Premio {} · tienes {} de {} | {} Belohnung {} · du hast {} von {}
Ready in {} min | Listo en {} min | Fertig in {} Min.
Ready! Go and pick it up. | ¡Listo! Ve a recogerlo. | Fertig! Geh hin und hol es ab.
Talk to the traders to meet them! | ¡Habla con los comerciantes para conocerlos! | Sprich mit den Händlern, um sie kennenzulernen!
Loves: {} | Le encanta: {} | Liebt: {}
Rival: {} | Rival: {} | Konkurrenz: {}
No pets yet. Stray animals 🐈 love food: feed one a few times and it may come home with you! | Todavía no tienes mascotas. A los animalitos de la calle 🐈 les encanta la comida: dale de comer a uno varias veces ¡y a lo mejor se va a casa contigo! | Noch keine Haustiere. Streunende Tiere 🐈 lieben Futter: Füttere eins ein paar Mal, und vielleicht kommt es mit dir nach Hause!
Hungry | Con hambre | Hungrig
Happy | Feliz | Glücklich
With me | Conmigo | Bei mir
At home | En casa | Zu Hause
🐾 {} brought you {}! | 🐾 ¡{} te trajo {}! | 🐾 {} hat dir {} gebracht!
🐾 {} brought you {}! 📖 | 🐾 ¡{} te trajo {}! 📖 | 🐾 {} hat dir {} gebracht! 📖
No food for it in your bag. The pet shop has some! | No traes comida para él en tu mochila. ¡La tienda de mascotas tiene! | Du hast kein Futter dafür in der Tasche. Die Tierhandlung hat welches!
Pet it | Acariciar | Streicheln
Leave it at home | Dejarlo en casa | Zu Hause lassen
Take it with me | Llevarlo conmigo | Mitnehmen
It's shy. Feed it and pet it: {} more time and it will trust you. | Es tímido. Dale de comer y acarícialo: {} vez más y confiará en ti. | Es ist scheu. Füttere und streichle es: noch {} Mal, dann vertraut es dir.
It's shy. Feed it and pet it: {} more times and it will trust you. | Es tímido. Dale de comer y acarícialo: {} veces más y confiará en ti. | Es ist scheu. Füttere und streichle es: noch {} Mal, dann vertraut es dir.
It trusts you! Take it home? | ¡Ya confía en ti! ¿Te lo llevas a casa? | Es vertraut dir! Nimmst du es mit nach Hause?
{} is hungry! | ¡{} tiene hambre! | {} hat Hunger!
{} is happy. ❤️ {}/10 | {} está feliz. ❤️ {}/10 | {} ist glücklich. ❤️ {}/10
What will you call it? (Tap to hear the name.) | ¿Cómo le vas a poner? (Toca para escuchar el nombre.) | Wie willst du es nennen? (Tippe, um den Namen zu hören.)
🐾 {} is yours! It follows you now. | 🐾 ¡{} ya es de tu familia! Ahora te sigue. | 🐾 {} gehört jetzt zu dir! Es folgt dir überallhin.
Take it: {} | Recoger: {} | Abholen: {}
Working on your order: ready in {} min. Meanwhile, order something else: | Están haciendo tu encargo: listo en {} min. Mientras, encarga otra cosa: | Deine Bestellung ist in Arbeit: fertig in {} Min. Bestell solange etwas anderes:
What should they make? Bring the materials, pay for the work. | ¿Qué quieres que te hagan? Trae los materiales y paga el trabajo. | Was sollen sie dir machen? Bring das Material mit und bezahl die Arbeit.
You need: {} | Necesitas: {} | Du brauchst: {}
Which one should they use? Tap it. | ¿Cuál deben usar? Tócalo. | Welches sollen sie nehmen? Tippe darauf.
How do you ask them to make it? | ¿Cómo les pides que te lo hagan? | Wie bittest du darum, dass sie es machen?
Ordered! Ready in {} min (📜 notebook). | ¡Encargado! Listo en {} min (📜 libreta). | Bestellt! Fertig in {} Min. (📜 Notizbuch).
The beach is behind the gate: buy a ticket at the booth. | La playa está detrás de la puerta: compra un boleto en la taquilla. | Der Strand ist hinter dem Tor: Kauf ein Ticket an der Kasse.
The gate is open: enjoy the beach! (The ticket is for this visit.) | La puerta está abierta: ¡disfruta la playa! (El boleto es para esta visita.) | Das Tor ist offen: Viel Spaß am Strand! (Das Ticket gilt für diesen Besuch.)
The gate is open. Go on in! | La puerta está abierta. ¡Pásale! | Das Tor ist offen. Geh rein!
You have a ticket! | ¡Tienes un boleto! | Du hast ein Ticket!
Use my ticket | Usar mi boleto | Mein Ticket benutzen
Ask for a ticket to the beach. | Pide un boleto para la playa. | Frag nach einem Ticket für den Strand.
Nothing here right now: it grows back in {} min. | Ahorita no hay nada aquí: vuelve a crecer en {} min. | Gerade ist hier nichts: Es wächst in {} Min. nach.
You need an axe 🪓: the lumberjack at the wood yard sells them. | Necesitas un hacha 🪓: el leñador del aserradero las vende. | Du brauchst eine Axt 🪓: Der Holzfäller am Holzplatz verkauft welche.
You need a bucket 🪣: the kiosk by the bus stop sells them. | Necesitas una cubeta 🪣: el puestito junto a la parada del camión las vende. | Du brauchst einen Eimer 🪣: Der Kiosk an der Bushaltestelle verkauft welche.
🪓 Chop! ({} of {}) | 🪓 ¡A cortar! ({} de {}) | 🪓 Hacken! ({} von {})
✨ Gather! ({} of {}) | ✨ ¡A recoger! ({} de {}) | ✨ Sammeln! ({} von {})
Gather! | ¡A recoger! | Sammeln!
Scoop! | ¡A llenar la cubeta! | Schöpfen!
+1 more {}! | ¡+1 más: {}! | +1 mehr: {}!

# ----- Capture the Flag -----
🌊 In the river — slow, and the current pulls you! | 🌊 En el río: ¡lento, y la corriente te arrastra! | 🌊 Im Fluss – langsam, und die Strömung zieht dich mit!
🪵 Hiding in a log — nobody can see you! | 🪵 Escondido en un tronco: ¡nadie te ve! | 🪵 Versteckt in einem Baumstamm – niemand sieht dich!
🌿 In a bush — slow! | 🌿 En un arbusto: ¡lento! | 🌿 In einem Busch – langsam!
Shop | Tienda | Laden
Hit | Golpear | Schlagen
Throw | Lanzar | Werfen
Plant | Plantar | Pflanzen
Drop | Soltar | Ablegen
Grab | Agarrar | Nehmen
🕹️ Drag on the <b>left side</b> of the screen to walk. | 🕹️ Arrastra en el <b>lado izquierdo</b> de la pantalla para caminar. | 🕹️ Wisch auf der <b>linken Seite</b> des Bildschirms, um zu laufen.
👆 You can also drag <b>from your own player</b> to walk, tap an <b>enemy</b> to hit them, and (holding something to throw) tap <b>anywhere</b> to throw it there. | 👆 También puedes arrastrar <b>desde tu jugador</b> para caminar, tocar a un <b>enemigo</b> para golpearlo y (si tienes algo para lanzar) tocar <b>cualquier lugar</b> para lanzarlo ahí. | 👆 Du kannst auch <b>von deiner Figur aus</b> wischen, um zu laufen, auf einen <b>Gegner</b> tippen, um ihn zu schlagen, und (wenn du etwas zum Werfen hast) <b>irgendwohin</b> tippen, um es dorthin zu werfen.
🛒 Visit your <b>shopkeeper</b> and answer Hebrew questions to buy <b>weapons</b>. Tap one in your toolbar to hold it. | 🛒 Ve con tu <b>vendedor</b> y responde preguntas de español para comprar <b>armas</b>. Toca una en tu barra para agarrarla. | 🛒 Geh zu deinem <b>Händler</b> und beantworte Deutschfragen, um <b>Waffen</b> zu kaufen. Tippe in deiner Leiste auf eine, um sie zu halten. | en=🛒 Visit your <b>shopkeeper</b> and answer Spanish questions to buy <b>weapons</b>. Tap one in your toolbar to hold it. | he=🛒 הולכים <b>למוכר</b> ועונים על שאלות בגרמנית כדי לקנות <b>נשק</b>. לוחצים עליו בסרגל הכלים כדי להחזיק אותו. | xen=🛒 Visit your <b>shopkeeper</b> and answer English questions to buy <b>weapons</b>. Tap one in your toolbar to hold it. | xhe=🛒 הולכים <b>למוכר</b> ועונים על שאלות באנגלית כדי לקנות <b>נשק</b>. לוחצים עליו בסרגל הכלים כדי להחזיק אותו.
🎯 To <b>throw</b>: drag from the Throw button to aim, then let go. A rock freezes whoever it hits. | 🎯 Para <b>lanzar</b>: arrastra desde el botón Lanzar para apuntar y suelta. Una piedra congela a quien golpea. | 🎯 Zum <b>Werfen</b>: Wisch vom Werfen-Knopf aus zum Zielen und lass los. Ein Stein friert jeden ein, den er trifft.
🍒 Eat <b>berries</b> to run faster and get health back. | 🍒 Come <b>moras</b> para correr más rápido y recuperar salud. | 🍒 Iss <b>Beeren</b>, um schneller zu laufen und Gesundheit zurückzubekommen.
🚩 Answer a question to <b>grab the enemy flag</b>, then carry it back to your base. First to <b>3</b> wins! | 🚩 Responde una pregunta para <b>agarrar la bandera enemiga</b> y llévala a tu base. ¡El primero en llegar a <b>3</b> gana! | 🚩 Beantworte eine Frage, um <b>die gegnerische Flagge zu nehmen</b>, und bring sie zu deiner Basis. Wer zuerst <b>3</b> hat, gewinnt!
💥 Knocked out? You drop the flag and come back at your base with nothing. | 💥 ¿Te noquearon? Sueltas la bandera y vuelves a tu base sin nada. | 💥 K. o.? Du verlierst die Flagge und startest ohne alles in deiner Basis.
🪨 Rocks are solid. Bump into one and you must answer a question to pass through. | 🪨 Las rocas son sólidas. Si chocas con una, tienes que responder una pregunta para pasar. | 🪨 Felsen sind fest. Wenn du gegen einen läufst, musst du eine Frage beantworten, um durchzukommen.
⚡ Smash the speed box in the middle for a burst of speed. | ⚡ Rompe la caja de velocidad del centro para un impulso. | ⚡ Zerschlag die Turbokiste in der Mitte für einen Geschwindigkeitsschub.
Tap something to buy it. You pay by answering Hebrew questions. Only right answers count! | Toca algo para comprarlo. Pagas respondiendo preguntas de español. ¡Solo cuentan las correctas! | Tippe etwas an, um es zu kaufen. Du bezahlst mit Antworten auf Deutschfragen. Nur richtige Antworten zählen! | en=Tap something to buy it. You pay by answering Spanish questions. Only right answers count! | he=לוחצים על משהו כדי לקנות אותו. משלמים בתשובות לשאלות בגרמנית. רק תשובות נכונות נחשבות! | xen=Tap something to buy it. You pay by answering English questions. Only right answers count! | xhe=לוחצים על משהו כדי לקנות אותו. משלמים בתשובות לשאלות באנגלית. רק תשובות נכונות נחשבות!
1 question | 1 pregunta | 1 Frage
{} questions | {} preguntas | {} Fragen
Owned ✓ | Ya es tuyo ✓ | Gehört dir ✓
{} of {} ✓ | {} de {} ✓ | {} von {} ✓
{} {}: question {} of {} | {} {}: pregunta {} de {} | {} {}: Frage {} von {}
✋ No weapon | ✋ Sin arma | ✋ Keine Waffe
🚩 Carrying your flag — take it home! | 🚩 Llevas tu bandera: ¡llévala a casa! | 🚩 Du trägst deine Flagge – bring sie nach Hause!
🚩 Carrying the Blue flag — run home! | 🚩 Llevas la bandera azul: ¡corre a casa! | 🚩 Du trägst die blaue Flagge – lauf nach Hause!
🚩 Carrying the Red flag — run home! | 🚩 Llevas la bandera roja: ¡corre a casa! | 🚩 Du trägst die rote Flagge – lauf nach Hause!
⚡ Speed boost {}s | ⚡ Turbo {} s | ⚡ Turbo {} s
🍒 Berries: +{}% speed, {}s | 🍒 Moras: +{}% de velocidad, {} s | 🍒 Beeren: +{}% Tempo, {} s
💥 Knocked out! Back in {}… | 💥 ¡Noqueado! Vuelves en {}… | 💥 K. o.! Zurück in {}…
🧊 A rock hit you! You're frozen. Answer to break free | 🧊 ¡Te pegó una piedra! Estás congelado. Responde para liberarte | 🧊 Ein Stein hat dich getroffen! Du bist eingefroren. Antworte, um dich zu befreien
🚩 Answer correctly to grab the Blue flag | 🚩 Responde bien para agarrar la bandera azul | 🚩 Antworte richtig, um die blaue Flagge zu nehmen
🚩 Answer correctly to grab the Red flag | 🚩 Responde bien para agarrar la bandera roja | 🚩 Antworte richtig, um die rote Flagge zu nehmen
🪨 You bumped into a rock! Answer to pass through | 🪨 ¡Chocaste con una roca! Responde para pasar | 🪨 Du bist gegen einen Felsen gelaufen! Antworte, um durchzukommen
🪨 You can walk through rocks for {} seconds! | 🪨 ¡Puedes atravesar rocas durante {} segundos! | 🪨 Du kannst {} Sekunden lang durch Felsen laufen!
🪵 From inside a log, throw out of an open end. | 🪵 Desde dentro de un tronco, lanza por un extremo abierto. | 🪵 Aus einem Baumstamm wirfst du durch ein offenes Ende.
{} You put on the {}! Bushes don't slow you down now. | {} ¡Te pusiste las {}! Ahora los arbustos no te frenan. | {} Du hast die {} an! Büsche bremsen dich jetzt nicht mehr.
{} You got a Pomegranate tree! Walk to a good spot and press Plant. | {} ¡Tienes un granado! Camina a un buen lugar y toca Plantar. | {} Du hast einen Granatapfelbaum! Geh an eine gute Stelle und drück auf Pflanzen.
{} +1 Spear! Touch an enemy with the tip to knock them out. | {} ¡+1 lanza! Toca a un enemigo con la punta para noquearlo. | {} +1 Speer! Berühr einen Gegner mit der Spitze, um ihn k. o. zu schlagen.
{} +{} {}! Tap Throw to hit the nearest enemy, or drag to aim. | {} ¡+{} {}! Toca Lanzar para darle al enemigo más cercano, o arrastra para apuntar. | {} +{} {}! Tippe auf Werfen, um den nächsten Gegner zu treffen, oder wisch, um zu zielen.
{} You got the {}! It's in your toolbar. | {} ¡Conseguiste: {}! Está en tu barra. | {} Du hast: {}! Es ist in deiner Leiste.
Blue team wins! | ¡Gana el equipo azul! | Das blaue Team gewinnt!
Red team wins! | ¡Gana el equipo rojo! | Das rote Team gewinnt!
Final score: Blue {} – {} Red | Resultado final: Azul {} – {} Rojo | Endstand: Blau {} – {} Rot
🔱 Your spear broke. {} left. | 🔱 Tu lanza se rompió. Te quedan {}. | 🔱 Dein Speer ist zerbrochen. Noch {} übrig.
🔱 Your spear broke. Buy a new one at the shop. | 🔱 Tu lanza se rompió. Compra otra en la tienda. | 🔱 Dein Speer ist zerbrochen. Kauf einen neuen im Laden.
🌳 You can't plant a tree here. Try an open spot (not a river, base, rock or log). | 🌳 Aquí no puedes plantar un árbol. Prueba en un lugar abierto (no en un río, base, roca o tronco). | 🌳 Hier kannst du keinen Baum pflanzen. Versuch eine freie Stelle (kein Fluss, keine Basis, kein Felsen, kein Baumstamm).
🌳 Tree planted! It will drop hidden pomegranate grenades. | 🌳 ¡Árbol plantado! Va a soltar granadas escondidas. | 🌳 Baum gepflanzt! Er lässt versteckte Granatäpfel fallen.
🧊 You froze {}! | 🧊 ¡Congelaste a {}! | 🧊 Du hast {} eingefroren!
⚡ Speed boost! {}× speed for {} seconds | ⚡ ¡Turbo! Velocidad ×{} durante {} segundos | ⚡ Turbo! {}× Tempo für {} Sekunden
💥 {} knocked out {}! | 💥 ¡{} noqueó a {}! | 💥 {} hat {} k. o. geschlagen!
Too slow — someone else grabbed it! | Muy lento: ¡alguien más la agarró! | Zu langsam – jemand anderes war schneller!
🚩 Got your flag back! Carry it home. | 🚩 ¡Recuperaste tu bandera! Llévala a casa. | 🚩 Deine Flagge ist zurück! Bring sie nach Hause.
🚩 You've got the flag! Run back to your base! | 🚩 ¡Tienes la bandera! ¡Corre a tu base! | 🚩 Du hast die Flagge! Lauf zurück zu deiner Basis!
🚨 {} grabbed the Blue flag! | 🚨 ¡{} agarró la bandera azul! | 🚨 {} hat die blaue Flagge!
🚨 {} grabbed the Red flag! | 🚨 ¡{} agarró la bandera roja! | 🚨 {} hat die rote Flagge!
🏠 {} brought the Blue flag home! | 🏠 ¡{} llevó la bandera azul a casa! | 🏠 {} hat die blaue Flagge nach Hause gebracht!
🏠 {} brought the Red flag home! | 🏠 ¡{} llevó la bandera roja a casa! | 🏠 {} hat die rote Flagge nach Hause gebracht!
↩️ The Blue flag returned to its base. | ↩️ La bandera azul volvió a su base. | ↩️ Die blaue Flagge ist zurück in ihrer Basis.
↩️ The Red flag returned to its base. | ↩️ La bandera roja volvió a su base. | ↩️ Die rote Flagge ist zurück in ihrer Basis.
🎉 {} scores for Blue! {} | 🎉 ¡{} anota para Azul! {} | 🎉 {} punktet für Blau! {}
🎉 {} scores for Red! {} | 🎉 ¡{} anota para Rojo! {} | 🎉 {} punktet für Rot! {}
🎉 Point for Blue! {} | 🎉 ¡Punto para Azul! {} | 🎉 Punkt für Blau! {}
🎉 Point for Red! {} | 🎉 ¡Punto para Rojo! {} | 🎉 Punkt für Rot! {}
({} of {}) | ({} de {}) | ({} von {})
⚠️ Your own flag must be in your base too before you can score! | ⚠️ ¡Tu bandera también tiene que estar en tu base para anotar! | ⚠️ Deine eigene Flagge muss auch in deiner Basis sein, bevor du punkten kannst!
⚔️ The battle begins! Grab the enemy flag! | ⚔️ ¡Empieza la batalla! ¡Agarra la bandera enemiga! | ⚔️ Die Schlacht beginnt! Hol dir die gegnerische Flagge!
🛒 Too far from the shop: walk back to it and buy again. | 🛒 Muy lejos de la tienda: regresa y vuelve a comprar. | 🛒 Zu weit vom Laden weg: Geh zurück und kauf nochmal.
💥 Snap! | 💥 ¡Crac! | 💥 Knacks!
Frozen! | ¡Congelado! | Eingefroren!
⚡ SPEED! | ⚡ ¡VELOCIDAD! | ⚡ TURBO!
💥 KO! | 💥 ¡KO! | 💥 K. o.!
BLUE BASE | BASE AZUL | BLAUE BASIS
RED BASE | BASE ROJA | ROTE BASIS
SHOP | TIENDA | LADEN
⚡ back in {}s | ⚡ vuelve en {} s | ⚡ zurück in {} s
# (the weapons)
Rock | Piedra | Stein
Stick | Palo | Stock
Forest boots | Botas de bosque | Waldstiefel
Hammer | Martillo | Hammer
Spear | Lanza | Speer
Pomegranate grenade | Granada de mano | Granatapfel-Granate
Ninja stars | Estrellas ninja | Ninjasterne
Pomegranate tree | Granado | Granatapfelbaum
Speed box | Caja de velocidad | Turbokiste
Throw it: whoever it hits freezes until they answer a question | Lánzala: a quien golpea se congela hasta que responde una pregunta | Wirf ihn: Wen er trifft, der friert ein, bis er eine Frage beantwortet
Super fast, but weak | Súper rápido, pero débil | Superschnell, aber schwach
Walk through bushes at full speed | Atraviesa arbustos a toda velocidad | Lauf mit voller Geschwindigkeit durch Büsche
Strong: hits every enemy close to you | Fuerte: golpea a todos los enemigos cerca de ti | Stark: trifft alle Gegner in deiner Nähe
No button: touch an enemy with the tip = knocked out! Breaks after one stab | Sin botón: toca a un enemigo con la punta = ¡noqueado! Se rompe después de un golpe | Ohne Knopf: Berühr einen Gegner mit der Spitze = k. o.! Zerbricht nach einem Stich
You get 2. Throw one: it hides, and blows up when an enemy comes near (half their health) | Recibes 2. Lanza una: se esconde y explota cuando se acerca un enemigo (la mitad de su salud) | Du bekommst 2. Wirf eine: Sie versteckt sich und explodiert, wenn ein Gegner näher kommt (halbe Gesundheit)
You get 5. Each one hits every enemy in its path | Recibes 5. Cada una golpea a todos los enemigos en su camino | Du bekommst 5. Jeder trifft alle Gegner auf seinem Weg
Plant it anywhere: it drops 4 hidden grenades over 2 minutes, then becomes a log | Plántalo donde quieras: suelta 4 granadas escondidas en 2 minutos y luego se vuelve un tronco | Pflanz ihn irgendwo: Er lässt in 2 Minuten 4 versteckte Granaten fallen und wird dann zum Baumstamm
# ----- 2026-12-23: the volume reminder (sound.js), pets + mini-map (market-life.js, market-minimap.js) -----
Turn your volume up! Sound is a big part of the game. | ¡Sube el volumen! El sonido es una parte importante del juego. | Mach den Ton lauter! Der Sound ist ein wichtiger Teil vom Spiel.
🐾 You can walk with {} pets at once. Leave one at home first. | 🐾 Puedes pasear con {} mascotas a la vez. Primero deja una en casa. | 🐾 Du kannst mit {} Tieren gleichzeitig spazieren gehen. Lass zuerst eins zu Hause.
🐾 {} is yours! It waits for you at home. | 🐾 ¡{} ya es de tu familia! Te espera en casa. | 🐾 {} gehört jetzt zu dir! Es wartet zu Hause auf dich.
Tap a place on the map to walk there. | Toca un lugar del mapa para ir caminando. | Tippe auf einen Ort auf der Karte, um hinzugehen.
📍 You are here | 📍 Estás aquí | 📍 Du bist hier
On the wall | En la pared | An der Wand
The window | La ventana | Das Fenster
On the dresser | Sobre la cómoda | Auf der Kommode
On the floor | En el piso | Auf dem Boden
Here now: | Aquí ahora: | Jetzt hier:
Back to my bag | De vuelta a mi mochila | Zurück in meine Tasche
From my bag: tap one to put it here. | De mi mochila: toca uno para ponerlo aquí. | Aus meiner Tasche: Tippe auf eins, um es hierhin zu stellen.
Nothing for this place in your bag yet. | Todavía no tienes nada en tu mochila para este lugar. | Du hast noch nichts in deiner Tasche für diesen Platz.
Things for a home are sold here: | Aquí venden cosas para la casa: | Sachen für die Wohnung gibt es hier:
Things for my home | Cosas para mi casa | Sachen für mein Zuhause
Tap a place with a + to put something there. | Toca un lugar con un + para poner algo ahí. | Tippe auf einen Platz mit einem +, um etwas dorthin zu stellen.
Where to buy | Dónde comprar | Wo kaufen
Pets | Mascotas | Haustiere
Pets {} | Mascotas {} | Haustiere {}
Out | Salir | Raus
Stay home | Quédate en casa | Bleib zu Hause
Come with me | Ven conmigo | Komm mit
Pets at home are happier when your home is cozy. | Las mascotas en casa son más felices cuando tu casa es acogedora. | Haustiere zu Hause sind glücklicher, wenn dein Zuhause gemütlich ist.
Your home is empty! Buy things for it at: {} | ¡Tu casa está vacía! Compra cosas para ella en: {} | Dein Zuhause ist leer! Kauf Sachen dafür bei: {}
Your pets love their cozy home! | ¡A tus mascotas les encanta su casa acogedora! | Deine Haustiere lieben ihr gemütliches Zuhause!
Cozy home: {}/5. Fill the empty places to make it cozier. | Casa acogedora: {}/5. Llena los lugares vacíos para que sea más acogedora. | Gemütliches Zuhause: {}/5. Füll die leeren Plätze, damit es gemütlicher wird.
# ----- Market Traders: night life (market-night.js) -----
🎶 There's a party at the shuk tonight! | 🎶 ¡Esta noche hay fiesta en el mercado! | 🎶 Heute Nacht ist Party auf dem Markt!
🎸 Music in the streets tonight! | 🎸 ¡Esta noche hay música en las calles! | 🎸 Heute Nacht gibt es Musik in den Straßen!
✨ A light show on the Tower of David tonight! | ✨ ¡Esta noche hay un espectáculo de luces en la Torre de David! | ✨ Heute Nacht gibt es eine Lichtshow am Davidsturm!
🔥 A campfire in the forest tonight! | 🔥 ¡Esta noche hay una fogata en el bosque! | 🔥 Heute Nacht gibt es ein Lagerfeuer im Wald!
🔭 Stargazing at the Dead Sea tonight! | 🔭 ¡Esta noche vemos las estrellas en el Mar Muerto! | 🔭 Heute Nacht schauen wir am Toten Meer in die Sterne!
🥁 A drum circle on the beach tonight! | 🥁 ¡Esta noche hay un círculo de tambores en la playa! | 🥁 Heute Nacht gibt es einen Trommelkreis am Strand!
🎺 Mariachis at the market tonight! | 🎺 ¡Esta noche hay mariachis en el mercado! | 🎺 Heute Nacht spielen Mariachis auf dem Markt!
🎉 A street party in the square tonight! | 🎉 ¡Esta noche hay fiesta en la plaza! | 🎉 Heute Nacht gibt es ein Straßenfest auf dem Platz!
🔥 A campfire by the pyramids tonight! | 🔥 ¡Esta noche hay una fogata junto a las pirámides! | 🔥 Heute Nacht gibt es ein Lagerfeuer bei den Pyramiden!
🔥 A bonfire on the beach tonight! | 🔥 ¡Esta noche hay una fogata en la playa! | 🔥 Heute Nacht gibt es ein Feuer am Strand!
🎸 Buskers and food trucks at the market tonight! | 🎸 ¡Esta noche hay músicos callejeros y food trucks en el mercado! | 🎸 Heute Nacht gibt es Straßenmusik und Foodtrucks auf dem Markt!
🎷 Live music in the square tonight! | 🎷 ¡Esta noche hay música en vivo en la plaza! | 🎷 Heute Nacht gibt es Livemusik auf dem Platz!
🔥 A campfire in the park tonight! | 🔥 ¡Esta noche hay una fogata en el parque! | 🔥 Heute Nacht gibt es ein Lagerfeuer im Park!
🎤 Karaoke at the park tonight! | 🎤 ¡Esta noche hay karaoke en el parque! | 🎤 Heute Nacht ist Karaoke im Park!
🎧 A DJ and friends outside the Späti tonight! | 🎧 ¡Esta noche hay un DJ y amigos afuera de la tiendita! | 🎧 Heute Nacht legt ein DJ vor dem Späti auf – mit Freunden!
🪙 You gave a tip: {} | 🪙 Diste una propina: {} | 🪙 Du hast Trinkgeld gegeben: {}
You don't have enough money for a tip. | No tienes suficiente dinero para una propina. | Du hast nicht genug Geld für ein Trinkgeld.
# ----- 2026-12-23: the big map's shop list, directions, gifts, Friday (market-minimap.js, market-world.js, market-week.js) -----
Map | Mapa | Karte
Shops | Tiendas | Läden
My favorites | Mis favoritos | Meine Favoriten
a favorite | un favorito | ein Favorit
show me the way | muéstrame el camino | zeig mir den Weg
tap a shop to walk there | toca una tienda para ir caminando | tippe auf einen Laden, um hinzugehen
You're here! | ¡Llegaste! | Du bist da!
{} is a bus ride away. | A {} se llega en autobús. | Nach {} fährst du mit dem Bus.
{} added {} for free! | ¡{} te regaló {}! | {} hat dir {} geschenkt!
They wanted to add a gift, but your bag is full! | Te querían dar un regalo, ¡pero tu mochila está llena! | Sie wollten dir etwas schenken, aber deine Tasche ist voll!
It's Friday! Shabbat starts tonight, so the shuk is packed. Everyone is talking about it! | ¡Es viernes! Esta noche empieza el Shabat, así que el mercado está lleno. ¡Todos hablan de eso! | Es ist Freitag! Heute Abend beginnt der Schabbat, darum ist der Markt voll. Alle reden darüber!
It's Friday! The weekend is almost here, so the market is packed. Everyone is talking about it! | ¡Es viernes! Ya casi es fin de semana, así que el mercado está lleno. ¡Todos hablan de eso! | Es ist Freitag! Bald ist Wochenende, darum ist der Markt voll. Alle reden darüber!
# ----- Market Traders 4 (2026-12-23/24): needs, rent, hiring, supplies, the guide (market-needs.js, market-own.js, market-hire.js, market-supply.js, market-me.js, market-guide.js) -----
You're new here: no stall and no house yet. Your clothes are dirty and your hair is a mess! | Eres nuevo aquí: todavía no tienes puesto ni casa. ¡Tu ropa está sucia y tu pelo es un desastre! | Du bist neu hier: noch kein Stand und kein Haus. Deine Kleidung ist schmutzig und deine Haare sind total zerzaust!
📋 The order board by the bus stop: shops need things. Bring them and get paid! | 📋 El tablero de encargos junto a la parada del camión: las tiendas necesitan cosas. ¡Llévaselas y te pagan! | 📋 Die Auftragstafel an der Bushaltestelle: Läden brauchen Sachen. Bring sie hin und kassier dein Geld!
🧭 Lost? Tap 🧭 Guide: a guide gives you ideas and walks you there. | 🧭 ¿Perdido? Toca 🧭 Guía: un guía te da ideas y te lleva hasta ahí. | 🧭 Verlaufen? Tippe auf 🧭 Guide: Ein Guide gibt dir Ideen und bringt dich hin.
🍽️ Eat when you're hungry: fruit trees 🌳 a short walk away, or food at the stalls. | 🍽️ Come cuando tengas hambre: hay árboles frutales 🌳 muy cerca, o comida en los puestos. | 🍽️ Iss, wenn du Hunger hast: Obstbäume 🌳 gleich in der Nähe oder Essen an den Ständen.
You found money! | ¡Encontraste dinero! | Du hast Geld gefunden!
It went into your purse: you have {} now. | Lo guardaste en tu monedero: ahora tienes {}. | Es ist jetzt in deinem Geldbeutel: Du hast jetzt {}.
A trader pays about {}{} | Un comerciante paga como {}{} | Ein Händler zahlt etwa {}{}
✅ Pick up | ✅ Recoger | ✅ Aufheben
🐾 {} brought you {}!{} | 🐾 ¡{} te trajo {}!{} | 🐾 {} hat dir {} gebracht!{}
Pets{} | Mascotas{} | Haustiere{}
Your home is empty! Tap a + to put something there. Buy things for it at: {} | ¡Tu casa está vacía! Toca un + para poner algo ahí. Compra cosas para ella en: {} | Dein Zuhause ist leer! Tippe auf ein +, um etwas hinzustellen. Sachen dafür gibt's hier: {}
🐾 Pets{} | 🐾 Mascotas{} | 🐾 Haustiere{}
🏠 Cozy home: {}/5. Fill the empty places (+) to make it cozier. | 🏠 Casa acogedora: {}/5. Llena los lugares vacíos (+) para que sea más acogedora. | 🏠 Gemütlichkeit: {}/5. Füll die leeren Plätze (+), damit es gemütlicher wird.
Oval | Ovalada | Oval
Round | Redonda | Rund
Long | Alargada | Lang
Square | Cuadrada | Eckig
A name needs at least 2 letters. | Un nombre necesita al menos 2 letras. | Ein Name braucht mindestens 2 Buchstaben.
At most {} letters. | Máximo {} letras. | Höchstens {} Buchstaben.
No phone numbers or web addresses in a name: just a nickname. | Nada de números de teléfono ni direcciones web en el nombre: solo un apodo. | Keine Telefonnummern oder Webadressen im Namen: nur ein Spitzname.
Let's pick a nicer name: that one isn't allowed. | Escojamos un nombre más bonito: ese no está permitido. | Such dir einen netteren Namen aus: Der ist nicht erlaubt.
My name in the game (a nickname) | Mi nombre en el juego (un apodo) | Mein Name im Spiel (ein Spitzname)
Everyone in the market will see it. Not your full name! | Todos en el mercado lo van a ver. ¡No pongas tu nombre completo! | Alle auf dem Markt sehen ihn. Nicht deinen vollen Namen!
Girl | Chica | Mädchen
Boy | Chico | Junge
Skin | Piel | Haut
Hair color | Color de pelo | Haarfarbe
Face shape | Forma de la cara | Gesichtsform
Hi, {}! 👋 | ¡Hola, {}! 👋 | Hallo, {}! 👋
✏️ Name and look | ✏️ Nombre y look | ✏️ Name und Aussehen
☁️ Saved in your account (on every phone you log in on). | ☁️ Guardado en tu cuenta (en cada teléfono donde inicies sesión). | ☁️ In deinem Konto gespeichert (auf jedem Handy, auf dem du dich anmeldest).
📱 Saved on this phone: no sign-up needed. (Log in on the home screen to keep it on other phones too.) | 📱 Guardado en este teléfono: no necesitas registrarte. (Inicia sesión en la pantalla de inicio para tenerlo también en otros teléfonos.) | 📱 Auf diesem Handy gespeichert: keine Anmeldung nötig. (Melde dich auf dem Startbildschirm an, um es auch auf anderen Handys zu haben.)
Market Traders has changed! | ¡Market Traders cambió! | Market Traders hat sich verändert!
Everyone starts fresh now: your stall and your house are gone. | Ahora todos empiezan de cero: tu puesto y tu casa ya no están. | Alle fangen jetzt neu an: Dein Stand und dein Haus sind weg.
But nothing is lost: everything that was in them is in your 🎒 bag{}, and you keep your money. | Pero no se pierde nada: todo lo que había en ellos está en tu 🎒 mochila{}, y conservas tu dinero. | Aber nichts ist verloren: Alles, was darin war, ist in deiner 🎒 Tasche{}, und dein Geld behältst du.
({} things) | ({} cosas) | ({} Sachen)
📋 Earn money with orders (the board by the bus stop), then rent a stall or a home (🏷️ For rent). | 📋 Gana dinero con encargos (el tablero junto a la parada del camión) y luego renta un puesto o una casa (🏷️ Se renta). | 📋 Verdien Geld mit Aufträgen (die Tafel an der Bushaltestelle), dann miete einen Stand oder ein Zuhause (🏷️ Zu vermieten).
💈 Get a haircut and 👕 new clothes {}, and 🍎 eat when you're hungry. | 💈 Córtate el pelo y consigue 👕 ropa nueva {}, y 🍎 come cuando tengas hambre. | 💈 Lass dir die Haare schneiden, hol dir 👕 neue Kleidung {} und 🍎 iss, wenn du Hunger hast.
in the Old City souk | en el zoco de la Ciudad Vieja | im Souk der Altstadt
in town | en el pueblo | in der Stadt
😵 You're very hungry! You walk slowly and can't run a shop. Eat something (tap 🍎 at the top). | 😵 ¡Tienes muchísima hambre! Caminas lento y no puedes atender una tienda. Come algo (toca 🍎 arriba). | 😵 Du hast riesigen Hunger! Du gehst langsam und kannst keinen Laden führen. Iss etwas (tippe oben auf 🍎).
🍽️ You're getting hungry. Eat something soon (tap 🍎 at the top). | 🍽️ Te está dando hambre. Come algo pronto (toca 🍎 arriba). | 🍽️ Du bekommst Hunger. Iss bald etwas (tippe oben auf 🍎).
😋 Yum! (+{} 🍎) | 😋 ¡Qué rico! (+{} 🍎) | 😋 Lecker! (+{} 🍎)
Food | Comida | Essen
Full | Lleno | Satt
Very hungry! You walk slowly and can't run a shop. | ¡Muchísima hambre! Caminas lento y no puedes atender una tienda. | Riesiger Hunger! Du gehst langsam und kannst keinen Laden führen.
Hungry: you walk slower, and your shop closes after a few customers. | Con hambre: caminas más lento y tu tienda cierra después de unos cuantos clientes. | Hungrig: Du gehst langsamer, und dein Laden schließt nach ein paar Kunden.
You're fine for now. Eat before you get hungry! | Por ahora estás bien. ¡Come antes de que te dé hambre! | Dir geht's gerade gut. Iss, bevor du Hunger bekommst!
Nothing to eat in your bag. Pick fruit from a tree 🌳 ({}) or buy food at a stall. | No hay nada de comer en tu mochila. Corta fruta de un árbol 🌳 ({}) o compra comida en un puesto. | Nichts zu essen in deiner Tasche. Pflück Obst von einem Baum 🌳 ({}) oder kauf Essen an einem Stand.
in the Old City square | en la plaza de la Ciudad Vieja | auf dem Platz in der Altstadt
Tap something to eat it: | Toca algo para comerlo: | Tippe auf etwas, um es zu essen:
😵 You're too hungry to keep selling. Eat something first (🍎)! | 😵 Tienes demasiada hambre para seguir vendiendo. ¡Primero come algo (🍎)! | 😵 Du hast zu viel Hunger, um weiterzuverkaufen. Iss erst etwas (🍎)!
Barber | Peluquería | Friseur
Clothes shop | Tienda de ropa | Kleiderladen
Order board | Tablero de encargos | Auftragstafel
Orders: who needs what | Encargos: quién necesita qué | Aufträge: Wer braucht was?
Shops need these things. Take an order, bring the things to the shop, and get paid! | Las tiendas necesitan estas cosas. ¡Toma un encargo, lleva las cosas a la tienda y te pagan! | Läden brauchen diese Sachen. Nimm einen Auftrag an, bring die Sachen zum Laden und kassier dein Geld!
✅ Take it | ✅ Lo tomo | ✅ Annehmen
You already have 4 orders: bring those first. | Ya tienes 4 encargos: primero entrega esos. | Du hast schon 4 Aufträge: Erledige erst die.
📋 New orders | 📋 Encargos nuevos | 📋 Neue Aufträge
No new orders today. New ones come every day (a day = {} minutes). | Hoy no hay encargos nuevos. Llegan nuevos cada día (un día = {} minutos). | Heute keine neuen Aufträge. Jeden Tag kommen neue (ein Tag = {} Minuten).
Where to get things: pick fruit 🌳, find things ✨, or buy them cheap at another stall. | Dónde conseguir cosas: corta fruta 🌳, encuentra cosas ✨ o cómpralas baratas en otro puesto. | Wo du Sachen herbekommst: Obst pflücken 🌳, Sachen finden ✨ oder billig an einem anderen Stand kaufen.
Ponytail | Cola de caballo | Pferdeschwanz
Wavy | Ondulado | Wellig
Curly | Rizado | Lockig
Bun | Chongo | Dutt
Braids | Trenzas | Zöpfe
Short | Corto | Kurz
Buzz cut | Rapado | Stoppelschnitt
Bald | Pelón | Glatze
Not enough money: it costs {}. | No te alcanza: cuesta {}. | Nicht genug Geld: Es kostet {}.
The barber | La peluquería | Der Friseur
Which haircut? | ¿Qué corte? | Welcher Haarschnitt?
💈 Tap a haircut to see it on you in the mirror ({}). | 💈 Toca un corte para verlo en ti en el espejo ({}). | 💈 Tippe auf einen Haarschnitt, um ihn im Spiegel an dir zu sehen ({}).
💈 Tap a haircut to see it on you in the mirror ({}). Yours still looks good for {} more days. | 💈 Toca un corte para verlo en ti en el espejo ({}). El tuyo se ve bien {} días más. | 💈 Tippe auf einen Haarschnitt, um ihn im Spiegel an dir zu sehen ({}). Deiner sieht noch {} Tage gut aus.
👀 That's you in the mirror. Like it? Ask for it! | 👀 Ese eres tú en el espejo. ¿Te gusta? ¡Pídelo! | 👀 Das bist du im Spiegel. Gefällt es dir? Frag danach!
✂️ A new haircut! Look in the mirror. | ✂️ ¡Un corte nuevo! Mírate en el espejo. | ✂️ Ein neuer Haarschnitt! Schau in den Spiegel.
👋 Thanks, bye! | 👋 ¡Gracias, adiós! | 👋 Danke, tschüss!
📦 Your order: {} for {}. You have it: hand it over! | 📦 Tu encargo: {} por {}. Ya lo tienes: ¡entrégalo! | 📦 Dein Auftrag: {} für {}. Du hast es: Gib es ab!
📦 Order done: +{} and ❤️ | 📦 Encargo entregado: +{} y ❤️ | 📦 Auftrag erledigt: +{} und ❤️
💰 Sold {} × {}: +{} | 💰 Vendiste {} × {}: +{} | 💰 Verkauft: {} × {}: +{}
{} Weight: {} kg · light: you walk fast! (speed {}%) | {} Peso: {} kg · ligero: ¡caminas rápido! (velocidad {}%) | {} Gewicht: {} kg · leicht: Du gehst schnell! (Tempo {}%)
{} Weight: {} kg · OK (speed {}%) | {} Peso: {} kg · bien (velocidad {}%) | {} Gewicht: {} kg · okay (Tempo {}%)
{} Weight: {} kg · heavy: you walk slower (speed {}%) | {} Peso: {} kg · pesado: caminas más lento (velocidad {}%) | {} Gewicht: {} kg · schwer: Du gehst langsamer (Tempo {}%)
{} Weight: {} kg · very heavy: you walk very slowly! Sell or store some (speed {}%) | {} Peso: {} kg · muy pesado: ¡caminas muy lento! Vende o guarda algo (velocidad {}%) | {} Gewicht: {} kg · sehr schwer: Du gehst ganz langsam! Verkauf oder lagere etwas (Tempo {}%)
🟡 Connecting to the other players… | 🟡 Conectando con los otros jugadores… | 🟡 Verbinde mit den anderen Spielern…
🔴 Not connected (no internet when the game opened?). Close the game and open it again. | 🔴 Sin conexión (¿no había internet al abrir el juego?). Cierra el juego y ábrelo otra vez. | 🔴 Nicht verbunden (kein Internet beim Öffnen?). Schließ das Spiel und öffne es wieder.
🔴 Not connected right now. Trying again by itself… You can still play alone. | 🔴 Sin conexión ahora. Lo intenta otra vez solo… Puedes seguir jugando solo. | 🔴 Gerade nicht verbunden. Versucht es von selbst wieder… Du kannst allein weiterspielen.
🔴 Not connected right now ({}). Trying again by itself… You can still play alone. | 🔴 Sin conexión ahora ({}). Lo intenta otra vez solo… Puedes seguir jugando solo. | 🔴 Gerade nicht verbunden ({}). Versucht es von selbst wieder… Du kannst allein weiterspielen.
To play together you need the same country: a course in the same language. | Para jugar juntos necesitan el mismo país: un curso en el mismo idioma. | Zum Zusammenspielen braucht ihr dasselbe Land: einen Kurs in derselben Sprache.
🪓 This is Gidi's wood yard. Buy an axe here, then chop the trees with the 🪓 sign along the forest paths! | 🪓 Este es el aserradero de Gidi. Compra aquí un hacha y luego corta los árboles con el letrero 🪓 junto a los caminos del bosque. | 🪓 Das ist Gidis Holzplatz. Kauf hier eine Axt und fäll dann die Bäume mit dem 🪓-Schild an den Waldwegen!
🧺 A fruit tree with ripe fruit! Tap the tree: you walk to it, answer a question, and the fruit goes in your bag. Then it grows back. | 🧺 ¡Un árbol con fruta madura! Toca el árbol: caminas hasta él, respondes una pregunta y la fruta va a tu mochila. Luego vuelve a crecer. | 🧺 Ein Obstbaum mit reifem Obst! Tippe auf den Baum: Du gehst hin, beantwortest eine Frage, und das Obst kommt in deine Tasche. Dann wächst es nach.
🪓 Trees with the 🪓 sign can be chopped for wood. First buy an axe from Gidi the lumberjack (by the bus stop in the Jerusalem Forest). | 🪓 Los árboles con el letrero 🪓 se pueden cortar para leña. Primero compra un hacha a Gidi, el leñador (junto a la parada en el bosque de Jerusalén). | 🪓 Bäume mit dem 🪓-Schild kann man für Holz fällen. Kauf zuerst eine Axt bei Gidi, dem Holzfäller (an der Bushaltestelle im Jerusalemer Wald).
🪓 You have an axe: tap a tree with the 🪓 sign to chop it (8 questions). Sell the logs to the carpenter! | 🪓 Tienes un hacha: toca un árbol con el letrero 🪓 para cortarlo (8 preguntas). ¡Vende los troncos al carpintero! | 🪓 Du hast eine Axt: Tippe auf einen Baum mit dem 🪓-Schild, um ihn zu fällen (8 Fragen). Verkauf die Stämme an den Schreiner!
+{} more {}! | ¡+{} más: {}! | +{} mehr: {}!
👕 Tops | 👕 Camisetas | 👕 Oberteile
👖 Pants & skirts | 👖 Pantalones y faldas | 👖 Hosen & Röcke
🧢 Hats | 🧢 Sombreros | 🧢 Hüte
🕶️ Extras | 🕶️ Accesorios | 🕶️ Accessoires
Tap something to see it on you in the mirror. Then ask the price, and bargain! | Toca algo para verlo en ti en el espejo. Luego pregunta el precio, ¡y regatea! | Tippe auf etwas, um es im Spiegel an dir zu sehen. Dann frag nach dem Preis und handle!
👕 You have this one already. | 👕 Ya tienes esto. | 👕 Das hast du schon.
👀 That's you in the mirror. Like it? Ask the price! | 👀 Ese eres tú en el espejo. ¿Te gusta? ¡Pregunta el precio! | 👀 Das bist du im Spiegel. Gefällt es dir? Frag nach dem Preis!
She asks {}. Take it, or offer less 🤏 (she won't go below about what it's worth). | Pide {}. Tómalo u ofrece menos 🤏 (no bajará de lo que vale más o menos). | Sie will {}. Nimm es oder biete weniger 🤏 (unter den echten Wert geht sie nicht).
👕 New! You bargained {} off. | 👕 ¡Nuevo! Regateaste {} menos. | 👕 Neu! Du hast {} runtergehandelt.
👕 New! | 👕 ¡Nuevo! | 👕 Neu!
🤏 Offer less | 🤏 Ofrecer menos | 🤏 Weniger bieten
← Something else | ← Otra cosa | ← Etwas anderes
👕 Put it on | 👕 Ponérmelo | 👕 Anziehen
🙅 Take it off | 🙅 Quitármelo | 🙅 Ausziehen
🧺 Wash my clothes ({}) | 🧺 Lavar mi ropa ({}) | 🧺 Meine Kleidung waschen ({})
💰 They want to buy it for {} (you have {}). | 💰 Te lo quieren comprar por {} (tienes {}). | 💰 Sie wollen es für {} kaufen (du hast {}).
💰 Sold: +{} | 💰 Vendido: +{} | 💰 Verkauft: +{}
🚗 A free ride to {}! (The bus costs {}.) | 🚗 ¡Un aventón gratis a {}! (El camión cuesta {}.) | 🚗 Eine Gratisfahrt nach {}! (Der Bus kostet {}.)
✂️ Cut it! ({}) | ✂️ ¡Córtalo! ({}) | ✂️ Schneiden! ({})
✂️ A new haircut! {} | ✂️ ¡Corte nuevo! {} | ✂️ Ein neuer Haarschnitt! {}
Your haircut still looks good (it grows out in {} days). | Tu corte todavía se ve bien (crece en {} días). | Dein Haarschnitt sieht noch gut aus (er wächst in {} Tagen raus).
T-shirt | Playera | T-Shirt
Blouse | Blusa | Bluse
Top | Top | Top
Hoodie | Sudadera | Hoodie
Cardigan | Cárdigan | Strickjacke
Shirt | Camisa | Hemd
V-neck | Cuello en V | V-Ausschnitt
The clothes shop | La tienda de ropa | Der Kleiderladen
🛍️ Buy this outfit ({}) | 🛍️ Comprar este outfit ({}) | 🛍️ Dieses Outfit kaufen ({})
Its color | Su color | Farbe
Pants or a skirt | Pantalón o falda | Hose oder Rock
Pants | Pantalón | Hose
Skirt | Falda | Rock
👕 New clothes! {} | 👕 ¡Ropa nueva! {} | 👕 Neue Kleidung! {}
🧺 Just wash my clothes ({}) | 🧺 Solo lavar mi ropa ({}) | 🧺 Nur meine Kleidung waschen ({})
🧺 Clean clothes! | 🧺 ¡Ropa limpia! | 🧺 Saubere Kleidung!
How I'm doing | Cómo estoy | Wie es mir geht
Clean clothes | Ropa limpia | Saubere Kleidung
💇 My hair is a mess: time for a haircut! 💈 | 💇 Mi pelo es un desastre: ¡hora de cortarlo! 💈 | 💇 Meine Haare sind total zerzaust: Zeit für einen Haarschnitt! 💈
💇 Nice haircut! | 💇 ¡Qué buen corte! | 💇 Schöner Haarschnitt!
Looking scruffy: traders ask more, and nobody rents you a shop or a home until you look neat. | Te ves desarreglado: los comerciantes te cobran más y nadie te renta una tienda ni una casa hasta que te veas arreglado. | Du siehst ungepflegt aus: Händler verlangen mehr, und niemand vermietet dir einen Laden oder ein Zuhause, bis du ordentlich aussiehst.
🍽️ Eat something | 🍽️ Comer algo | 🍽️ Etwas essen
Someone already rents this one. Look for a 🏷️ sign. | Alguien ya renta este. Busca un letrero 🏷️. | Das hat schon jemand gemietet. Such nach einem 🏷️-Schild.
{} a month | {} al mes | {} im Monat
You already rent {}. Moving here ends that one (its things go to your bag). | Ya rentas {}. Si te cambias aquí, se termina esa renta (sus cosas van a tu mochila). | Du mietest schon {}. Wenn du hierher wechselst, endet das (die Sachen darin kommen in deine Tasche).
a stall | un puesto | einen Stand
a home | una casa | ein Zuhause
First: {}{}{} ({}). | Primero: {}{}{} ({}). | Zuerst: {}{}{} ({}).
a haircut 💈 | un corte de pelo 💈 | ein Haarschnitt 💈
clean clothes 👕 | ropa limpia 👕 | saubere Kleidung 👕
🔑 You need {} more | 🔑 Te faltan {} | 🔑 Dir fehlen noch {}
📋 Earn money with orders (the board by the bus stop). | 📋 Gana dinero con encargos (el tablero junto a la parada del camión). | 📋 Verdien Geld mit Aufträgen (die Tafel an der Bushaltestelle).
🔑 Rent it ({}) | 🔑 Rentarlo ({}) | 🔑 Mieten ({})
Oh no, someone else just rented it! | ¡Ay no, alguien más lo acaba de rentar! | Oh nein, jemand anderes hat es gerade gemietet!
🔁 Remember to renew the rent before the month ends (👤 Me). | 🔁 Acuérdate de renovar la renta antes de que termine el mes (👤 Yo). | 🔁 Denk dran, die Miete vor Monatsende zu verlängern (👤 Ich).
Next month is already paid. | El próximo mes ya está pagado. | Der nächste Monat ist schon bezahlt.
Not enough money: the rent is {}. | No te alcanza: la renta es de {}. | Nicht genug Geld: Die Miete kostet {}.
🔁 Renewed! Paid until {}. | 🔁 ¡Renovado! Pagado hasta {}. | 🔁 Verlängert! Bezahlt bis {}.
your stall and your home | tu puesto y tu casa | deinen Stand und dein Zuhause
your stall | tu puesto | deinen Stand
your home | tu casa | dein Zuhause
⏰ The month ends in {} {}: renew the rent for {} (👤 Me), or its things go back to your bag. | ⏰ El mes termina en {} {}: renueva la renta de {} (👤 Yo), o sus cosas regresan a tu mochila. | ⏰ Der Monat endet in {} {}: Verlängere die Miete für {} (👤 Ich), sonst kommen die Sachen zurück in deine Tasche.
The rent ran out | Se acabó la renta | Die Miete ist abgelaufen
🏪 {}: the month ended and the rent wasn't renewed. Everything on it ({} things) is back in your 🎒 bag. | 🏪 {}: el mes terminó y no renovaste la renta. Todo lo que tenía ({} cosas) está otra vez en tu 🎒 mochila. | 🏪 {}: Der Monat ist vorbei und die Miete wurde nicht verlängert. Alles darauf ({} Sachen) ist wieder in deiner 🎒 Tasche.
🏠 {}: the month ended and the rent wasn't renewed. Everything in it ({} things) is back in your 🎒 bag{}. | 🏠 {}: el mes terminó y no renovaste la renta. Todo lo que había ({} cosas) está otra vez en tu 🎒 mochila{}. | 🏠 {}: Der Monat ist vorbei und die Miete wurde nicht verlängert. Alles darin ({} Sachen) ist wieder in deiner 🎒 Tasche{}.
, and your {} pets walk with you again 🐾 | , y tus {} mascotas vuelven a caminar contigo 🐾 | , und deine {} Haustiere laufen wieder mit dir 🐾
You can rent again any time: look for a 🏷️ sign. | Puedes volver a rentar cuando quieras: busca un letrero 🏷️. | Du kannst jederzeit wieder mieten: Such nach einem 🏷️-Schild.
My shop and my home | Mi tienda y mi casa | Mein Laden und mein Zuhause
🔁 Renew next month ({}) | 🔁 Renovar el próximo mes ({}) | 🔁 Nächsten Monat verlängern ({})
Stop renting | Dejar de rentar | Nicht mehr mieten
Sure? Tap again | ¿Seguro? Toca otra vez | Sicher? Tippe nochmal
Done. Its things are in your bag. | Listo. Sus cosas están en tu mochila. | Erledigt. Die Sachen sind in deiner Tasche.
🏪 No shop yet{} | 🏪 Todavía no tienes tienda{} | 🏪 Noch kein Laden{}
: a stall is {} a month (🏷️ on the map) | : un puesto cuesta {} al mes (🏷️ en el mapa) | : Ein Stand kostet {} im Monat (🏷️ auf der Karte)
🏠 No home yet: homes start at {} a month (🏷️ {}) | 🏠 Todavía no tienes casa: las casas cuestan desde {} al mes (🏷️ {}) | 🏠 Noch kein Zuhause: Wohnungen gibt's ab {} im Monat (🏷️ {})
in Nachlaot | en Nachlaot | in Nachlaot
on the map | en el mapa | auf der Karte
🏠 No home here | 🏠 Aquí no tienes casa | 🏠 Hier hast du kein Zuhause
A notice costs {}. | Un anuncio cuesta {}. | Ein Aushang kostet {}.
📌 Notice posted! Come back in {} minutes to see who answered. | 📌 ¡Anuncio publicado! Regresa en {} minutos para ver quién respondió. | 📌 Aushang hängt! Komm in {} Minuten wieder und schau, wer sich gemeldet hat.
📌 Hiring | 📌 Contratar | 📌 Leute einstellen
When you have a stall, you can hire someone here to sell for you while you're away. | Cuando tengas un puesto, aquí puedes contratar a alguien que venda por ti mientras no estás. | Wenn du einen Stand hast, kannst du hier jemanden einstellen, der für dich verkauft, während du weg bist.
{} runs your stall. Their till: {} (collect it at the stall). | {} atiende tu puesto. Su caja: {} (recógela en el puesto). | {} führt deinen Stand. Kasse: {} (hol sie am Stand ab).
📌 Your notice is up. People will answer in about {} minute{}. | 📌 Tu anuncio está publicado. La gente responderá en unos {} minuto{}. | 📌 Dein Aushang hängt. In etwa {} Minute{} melden sich Leute.
These people answered your notice. Who runs your stall while you're away? | Estas personas respondieron a tu anuncio. ¿Quién atiende tu puesto mientras no estás? | Diese Leute haben sich auf deinen Aushang gemeldet. Wer führt deinen Stand, während du weg bist?
📌 Post a notice ({}) | 📌 Publicar un anuncio ({}) | 📌 Aushang aufhängen ({})
🤝 Hire | 🤝 Contratar | 🤝 Einstellen
🤝 {} runs your stall now. Put things on its tables, and collect the money at the stall. | 🤝 Ahora {} atiende tu puesto. Pon cosas en sus mesas y recoge el dinero en el puesto. | 🤝 {} führt jetzt deinen Stand. Leg Sachen auf die Tische und hol das Geld am Stand ab.
🧑‍💼 {} sold something at your stall! (till: {}) | 🧑‍💼 ¡{} vendió algo en tu puesto! (caja: {}) | 🧑‍💼 {} hat an deinem Stand etwas verkauft! (Kasse: {})
🧑‍💼 {} has nothing left to sell: put more things on your stall. | 🧑‍💼 A {} ya no le queda nada que vender: pon más cosas en tu puesto. | 🧑‍💼 {} hat nichts mehr zu verkaufen: Leg mehr Sachen auf deinen Stand.
📌 People answered your hiring notice! See them at the 📋 board. | 📌 ¡Respondieron a tu anuncio de trabajo! Míralos en el 📋 tablero. | 📌 Leute haben sich auf deinen Aushang gemeldet! Schau sie dir an der 📋 Tafel an.
🧑‍💼 While you were away, {} sold {} thing{}: {} waits at your stall. | 🧑‍💼 Mientras no estabas, {} vendió {} cosa{}: {} te espera en tu puesto. | 🧑‍💼 Während du weg warst, hat {} {} Sache{} verkauft: {} wartet an deinem Stand.
🧑‍💼 {} gives you the till: +{} ({} sold so far). You sell now; they're on a break. | 🧑‍💼 {} te da la caja: +{} ({} vendidas hasta ahora). Ahora vendes tú; está en su descanso. | 🧑‍💼 {} gibt dir die Kasse: +{} (bisher {} verkauft). Jetzt verkaufst du; Pause für deine Hilfe.
🧑‍💼 My worker | 🧑‍💼 Mi empleado | 🧑‍💼 Meine Aushilfe
Nobody yet: post a 📌 notice at the 📋 board by the bus stop. | Nadie todavía: publica un 📌 anuncio en el 📋 tablero junto a la parada del camión. | Noch niemand: Häng einen 📌 Aushang an die 📋 Tafel an der Bushaltestelle.
👋 Let go | 👋 Despedir | 👋 Entlassen
🤝 {}: partner level {}! {}% better prices there. | 🤝 {}: ¡nivel de socio {}! Ahí tienes precios {}% mejores. | 🤝 {}: Partner-Level {}! Dort {}% bessere Preise.
How many would you like? | ¿Cuántos quieres? | Wie viele möchtest du?
How many will you sell them? ({} each, up to {}) | ¿Cuántos les vas a vender? ({} cada uno, hasta {}) | Wie viele verkaufst du ihnen? ({} pro Stück, bis zu {})
How many? Buy 5 or more: 10% off each. 10 or more: 20% off! | ¿Cuántos? Compra 5 o más: 10% de descuento en cada uno. ¡10 o más: 20% de descuento! | Wie viele? Ab 5 Stück: 10% Rabatt pro Stück. Ab 10: 20% Rabatt!
They don't buy anything. | No compran nada. | Die kaufen nichts.
📦 What they need (the bar = their stock). Running low 🔥 = they pay more. {} | 📦 Lo que necesitan (la barra = sus existencias). Se les está acabando 🔥 = pagan más. {} | 📦 Was sie brauchen (der Balken = ihr Vorrat). Fast leer 🔥 = sie zahlen mehr. {}
You have no {}. Where to get it: {}. | No tienes {}. Dónde conseguirlo: {}. | Du hast kein(e) {}. Wo du es bekommst: {}.
They pay {} for each one, and can take up to {}. | Pagan {} por cada uno y pueden aceptar hasta {}. | Sie zahlen {} pro Stück und nehmen bis zu {}.
❌ Sold out: they need {}. Bring some (💰 Sell)! Where to get it: {}. | ❌ Agotado: necesitan {}. ¡Llévales (💰 Vender)! Dónde conseguirlo: {}. | ❌ Ausverkauft: Sie brauchen {}. Bring welche (💰 Verkaufen)! Wo du es bekommst: {}.
🔥 Running low: shops pay more (✅ = you have it, so go and sell it!) | 🔥 Se está acabando: las tiendas pagan más (✅ = lo tienes, ¡ve a venderlo!) | 🔥 Fast leer: Läden zahlen mehr (✅ = du hast es, also los, verkauf es!)
Every shop has enough right now. | Ahorita todas las tiendas tienen suficiente. | Gerade haben alle Läden genug.
❌ Out! | ❌ ¡Agotado! | ❌ Leer!
· you have {} | · tienes {} | · du hast {}
📦 Shops need materials now! The 💰 Sell tab shows what each shop needs and what it pays: the emptier their stock, the more. | 📦 ¡Ahora las tiendas necesitan materiales! La pestaña 💰 Vender muestra qué necesita cada tienda y cuánto paga: entre menos existencias tenga, más paga. | 📦 Läden brauchen jetzt Material! Der Tab 💰 Verkaufen zeigt, was jeder Laden braucht und was er zahlt: Je leerer der Vorrat, desto mehr.
🔗 Buy where it's made, sell where it's needed (buy 5 or 10 at once: cheaper!). Fruit trees, wood and finds are free. | 🔗 Compra donde se hace, vende donde se necesita (¡compra 5 o 10 de una vez: sale más barato!). Los árboles frutales, la madera y lo que encuentras son gratis. | 🔗 Kauf, wo es hergestellt wird, verkauf, wo es gebraucht wird (5 oder 10 auf einmal: billiger!). Obstbäume, Holz und Fundstücke sind gratis.
🤝 The more deals you do with a shop, the better your prices there. 📋 The board shows who's running low 🔥. | 🤝 Entre más tratos hagas con una tienda, mejores precios tienes ahí. 📋 El tablero muestra a quién se le está acabando algo 🔥. | 🤝 Je mehr Geschäfte du mit einem Laden machst, desto bessere Preise bekommst du dort. 📋 Die Tafel zeigt, wem etwas ausgeht 🔥.
New: shops need supplies! | Nuevo: ¡las tiendas necesitan suministros! | Neu: Läden brauchen Nachschub!
🍽️ Eat | 🍽️ Comer | 🍽️ Essen
👤 Renew | 👤 Renovar | 👤 Verlängern
Your guide | Tu guía | Dein Guide
💡 Ideas | 💡 Ideas | 💡 Ideen
🧭 Show me | 🧭 Muéstrame | 🧭 Zeig's mir
📍 Where is… | 📍 ¿Dónde está…? | 📍 Wo ist…
Bus stop | Parada del camión | Bushaltestelle
My home | Mi casa | Mein Zuhause
My stall | Mi puesto | Mein Stand
🪓 Lumberjack (axe) | 🪓 Leñador (hacha) | 🪓 Holzfäller (Axt)
Tap a place, and a trail shows you the way there. | Toca un lugar y un camino te muestra cómo llegar. | Tippe auf einen Ort, und eine Spur zeigt dir den Weg dorthin.
👋 Hello | 👋 Hola | 👋 Hallo
🤝 Trading | 🤝 Comercio | 🤝 Handeln
😊 Friendly | 😊 Amistoso | 😊 Freundlich
❓ Questions | ❓ Preguntas | ❓ Fragen
👋 Bye | 👋 Adiós | 👋 Tschüss
Type something first. | Primero escribe algo. | Schreib zuerst etwas.
At most {} letters. | Máximo {} letras. | Höchstens {} Zeichen.
No phone numbers, emails, links or apps: just talk in the game. Stay safe! | Nada de teléfonos, correos, enlaces ni apps: solo platiquen en el juego. ¡Cuídate! | Keine Telefonnummern, E-Mails, Links oder Apps: Redet nur im Spiel. Pass auf dich auf!
That's not nice. Try other words. | Eso no está bien. Usa otras palabras. | Das ist nicht nett. Nimm andere Wörter.
🤝 {} sent you a trade offer! | 🤝 ¡{} te mandó una oferta de cambio! | 🤝 {} hat dir ein Tauschangebot geschickt!
{} said no thanks. | {} dijo que no, gracias. | {} hat Nein danke gesagt.
🤝 Deal with {}! The things are in your bag. | 🤝 ¡Trato hecho con {}! Las cosas están en tu mochila. | 🤝 Abgemacht mit {}! Die Sachen sind in deiner Tasche.
The trade didn't work: they don't have it any more. | El cambio no funcionó: ya no lo tienen. | Der Tausch hat nicht geklappt: Sie haben es nicht mehr.
Wait a moment before the next message. | Espera un momento antes del siguiente mensaje. | Warte kurz vor der nächsten Nachricht.
🎮 A real player | 🎮 Un jugador de verdad | 🎮 Ein echter Spieler
Say hi, or trade things with them. | Salúdalo o cambia cosas con él. | Sag Hallo oder tausch Sachen mit ihm.
🤝 Trade | 🤝 Cambiar | 🤝 Tauschen
💬 Talk | 💬 Platicar | 💬 Reden
🔇 Mute | 🔇 Silenciar | 🔇 Stummschalten
🔊 Unmute | 🔊 Quitar silencio | 🔊 Wieder hören
🔇 Mute = you won't see their messages or offers. Never share your phone number, address or other apps. | 🔇 Silenciar = no verás sus mensajes ni ofertas. Nunca compartas tu teléfono, tu dirección ni otras apps. | 🔇 Stummschalten = Du siehst seine Nachrichten und Angebote nicht. Gib nie deine Telefonnummer, Adresse oder andere Apps weiter.
Talk | Platicar | Reden
Not connected right now (no internet?). You can still play alone. | Sin conexión ahorita (¿no hay internet?). Puedes seguir jugando solo. | Gerade nicht verbunden (kein Internet?). Du kannst trotzdem allein spielen.
🎮 Players here: {} · in this country: {}. Everyone here sees what you say. | 🎮 Jugadores aquí: {} · en este país: {}. Todos aquí ven lo que dices. | 🎮 Spieler hier: {} · in diesem Land: {}. Alle hier sehen, was du sagst.
Be kind. Never share your phone number, address or other apps. 🔇 Tap a player to mute them. | Sé amable. Nunca compartas tu teléfono, tu dirección ni otras apps. 🔇 Toca a un jugador para silenciarlo. | Sei nett. Gib nie deine Telefonnummer, Adresse oder andere Apps weiter. 🔇 Tippe auf einen Spieler, um ihn stummzuschalten.
No messages yet. Say hi! 👋 | Todavía no hay mensajes. ¡Saluda! 👋 | Noch keine Nachrichten. Sag Hallo! 👋
Trade with {} | Cambiar con {} | Tauschen mit {}
👀 What {} has (tap what you want) | 👀 Lo que tiene {} (toca lo que quieres) | 👀 Was {} hat (tippe an, was du willst)
⏳ Looking in their bag… | ⏳ Viendo su mochila… | ⏳ Ich schaue in die Tasche…
No answer: maybe they left. | No contesta: a lo mejor ya se fue. | Keine Antwort: Vielleicht ist er weg.
Their bag is empty. | Su mochila está vacía. | Die Tasche ist leer.
🎒 What you give (tap to add) | 🎒 Lo que tú das (toca para agregar) | 🎒 Was du gibst (tippe zum Hinzufügen)
Your bag is empty (or everything is 🔒 kept). | Tu mochila está vacía (o todo está 🔒 guardado). | Deine Tasche ist leer (oder alles ist 🔒 behalten).
💰 You pay | 💰 Tú pagas | 💰 Du zahlst
💰 {} pays | 💰 {} paga | 💰 {} zahlt
📨 Send the offer | 📨 Mandar la oferta | 📨 Angebot schicken
You don't have all of that any more. | Ya no tienes todo eso. | Du hast das nicht mehr alles.
⏳ Waiting for {} to answer… | ⏳ Esperando a que {} conteste… | ⏳ Warte auf die Antwort von {}…
🤝 Deal! The things are in your bag. | 🤝 ¡Trato hecho! Las cosas están en tu mochila. | 🤝 Abgemacht! Die Sachen sind in deiner Tasche.
The trade didn't work: something was missing. | El cambio no funcionó: faltaba algo. | Der Tausch hat nicht geklappt: Etwas hat gefehlt.
No answer. Try again later. | No contestó. Inténtalo más tarde. | Keine Antwort. Versuch es später noch mal.
🔁 Another offer | 🔁 Otra oferta | 🔁 Noch ein Angebot
📥 You get | 📥 Recibes | 📥 Du bekommst
📤 You give | 📤 Tú das | 📤 Du gibst
{} offers a trade | {} te ofrece un cambio | {} bietet dir einen Tausch an
You don't have everything they want. | No tienes todo lo que quiere. | Du hast nicht alles, was er will.
🤝 Accept | 🤝 Aceptar | 🤝 Annehmen
⏳ Swapping… | ⏳ Cambiando… | ⏳ Tauschen…
No thanks | No, gracias | Nein danke
Someone else rents {} now. Its things are in your bag: find another 🏷️. | Ahora alguien más renta {}. Sus cosas están en tu mochila: busca otro 🏷️. | Jemand anderes mietet jetzt {}. Die Sachen sind in deiner Tasche: Such dir ein anderes 🏷️.
# ----- Market Traders 24g: HaEgoz Street, courtyards, glowing fruit trees -----
🏗️ Machane Yehuda is growing: HaEgoz Street has new stalls for rent (on the right of the shuk)! | 🏗️ ¡Machane Yehuda está creciendo: la calle HaEgoz tiene puestos nuevos para rentar (a la derecha del shuk)! | 🏗️ Machane Yehuda wächst: In der HaEgoz-Straße gibt es neue Stände zu mieten (rechts vom Schuk)!
🏗️ The alleys below the shuk are courtyards now. Your stall moved to HaEgoz Street (right of the shuk), with all your things, paid the same. | 🏗️ Los callejones debajo del shuk ahora son patios. Tu puesto se pasó a la calle HaEgoz (a la derecha del shuk), con todas tus cosas y pagado igual. | 🏗️ Die Gassen unter dem Schuk sind jetzt Höfe. Dein Stand ist in die HaEgoz-Straße umgezogen (rechts vom Schuk), mit all deinen Sachen, genauso bezahlt.
A stall on HaEgoz Street, number {} | Un puesto en la calle HaEgoz, número {} | Ein Stand in der HaEgoz-Straße, Nummer {}
# ----- Market Traders 24h: restaurants -----
🍽️ Tap a dish on the menu. You eat it right here. (You're {}% full.) | 🍽️ Toca un platillo del menú. Te lo comes aquí mismo. (Estás {}% lleno.) | 🍽️ Tippe auf ein Gericht auf der Karte. Du isst es gleich hier. (Du bist zu {}% satt.)
🍽️ +{} 🍎 for {}. Like it? Order it! | 🍽️ +{} 🍎 por {}. ¿Te gusta? ¡Pídelo! | 🍽️ +{} 🍎 für {}. Gefällt's dir? Bestell es!
😊 You're full! Come back when you're hungry. | 😊 ¡Ya estás lleno! Vuelve cuando tengas hambre. | 😊 Du bist satt! Komm wieder, wenn du Hunger hast.
😋 Eating… | 😋 Comiendo… | 😋 Am Essen…
😋 Yum! You're {}% full now. | 😋 ¡Qué rico! Ahora estás {}% lleno. | 😋 Lecker! Jetzt bist du zu {}% satt.
🍽️ Or eat a real meal at a restaurant (from {}): it fills you up much more! | 🍽️ O come una comida de verdad en un restaurante (desde {}): ¡te llena mucho más! | 🍽️ Oder iss eine richtige Mahlzeit im Restaurant (ab {}): Sie macht viel satter!
🧭 Show me a restaurant | 🧭 Muéstrame un restaurante | 🧭 Zeig mir ein Restaurant
You're hungry and have no food. Eat a meal at a restaurant! | Tienes hambre y no tienes comida. ¡Come en un restaurante! | Du hast Hunger und nichts zu essen. Iss im Restaurant!
Restaurant | Restaurante | Restaurant
# ----- Market Traders 24i: restaurant jobs (market-work.js) -----
🍽️ Menu | 🍽️ Menú | 🍽️ Speisekarte
💼 Work here | 💼 Trabajar aquí | 💼 Hier arbeiten
💼 Pick a job. You get paid at the end of each shift{}. | 💼 Elige un trabajo. Te pagan al final de cada turno{}. | 💼 Such dir einen Job aus. Du bekommst am Ende jeder Schicht Geld{}.
, and your first shift today comes with a free meal | , y tu primer turno de hoy trae una comida gratis | , und zu deiner ersten Schicht heute gibt es ein Gratis-Essen
💼 Pick a job. You get paid at the end of each shift. | 💼 Elige un trabajo. Te pagan al final de cada turno. | 💼 Such dir einen Job aus. Du bekommst am Ende jeder Schicht Geld.
🧽 The chef calls out what's needed; you wash it and hand it over. {} a shift. | 🧽 El chef dice lo que necesita; tú lo lavas y se lo das. {} por turno. | 🧽 Die Küche ruft, was sie braucht; du spülst es und gibst es ab. {} pro Schicht.
🍽️ Greet the customers, write down what they order and serve it. {} a shift + tips. | 🍽️ Saluda a los clientes, apunta lo que piden y sírveselo. {} por turno + propinas. | 🍽️ Begrüße die Gäste, schreib auf, was sie bestellen, und bring es ihnen. {} pro Schicht + Trinkgeld.
👨‍🍳 Read the recipe on the wall and put the right things in the pan. {} a shift. | 👨‍🍳 Lee la receta en la pared y pon en la sartén lo correcto. {} por turno. | 👨‍🍳 Lies das Rezept an der Wand und gib das Richtige in die Pfanne. {} pro Schicht.
🔜 Coming soon! | 🔜 ¡Muy pronto! | 🔜 Kommt bald!
⭐{}: {} more shifts to ⭐{}. | ⭐{}: faltan {} turnos para ⭐{}. | ⭐{}: noch {} Schichten bis ⭐{}.
⭐{}: the top! | ⭐{}: ¡lo más alto! | ⭐{}: ganz oben!
🔒 Work {} shifts as a {} first ({}/{}). | 🔒 Primero trabaja {} turnos de {} ({}/{}). | 🔒 Arbeite zuerst {} Schichten als {} ({}/{}).
Dishwasher | Lavaplatos | Tellerwäscher
Waiter | Mesero | Kellner
Waitress | Mesera | Kellnerin
Cook | Cocinero | Koch
🤝 Job interview ({}/{}): pick the right answer. | 🤝 Entrevista de trabajo ({}/{}): elige la respuesta correcta. | 🤝 Vorstellungsgespräch ({}/{}): Wähle die richtige Antwort.
🎉 You got the job! Start your first shift. | 🎉 ¡Te dieron el trabajo! Empieza tu primer turno. | 🎉 Du hast den Job! Fang deine erste Schicht an.
🍎 Too hungry to work: eat first (the 🍽️ Menu tab). | 🍎 Tienes demasiada hambre para trabajar: come primero (la pestaña 🍽️ Menú). | 🍎 Zu hungrig zum Arbeiten: Iss zuerst (der Reiter 🍽️ Speisekarte).
💈 Waiters must look neat: get a haircut and wash your clothes first. | 💈 Los meseros deben verse arreglados: primero córtate el pelo y lava tu ropa. | 💈 Kellner müssen ordentlich aussehen: Lass dir zuerst die Haare schneiden und wasch deine Kleidung.
Your shift starts! | ¡Empieza tu turno! | Deine Schicht beginnt!
🧽 What does the chef need? Tap a dirty dish to wash it (tap twice for two), then hand them over. | 🧽 ¿Qué necesita el chef? Toca un traste sucio para lavarlo (dos toques = dos) y luego dáselos. | 🧽 Was braucht die Küche? Tippe auf schmutziges Geschirr, um es zu spülen (zweimal tippen = zwei), dann gib es ab.
🧽 Wash something first: tap the dirty dishes. | 🧽 Primero lava algo: toca los trastes sucios. | 🧽 Spül zuerst etwas: Tippe auf das schmutzige Geschirr.
❌ Not what the chef asked for. Listen again and wash the right ones. | ❌ Eso no es lo que pidió el chef. Escucha otra vez y lava los correctos. | ❌ Das wurde nicht verlangt. Hör noch mal zu und spül das Richtige.
🍽️ A customer sat down. Greet them and ask what they'd like. | 🍽️ Se sentó un cliente. Salúdalo y pregúntale qué quiere. | 🍽️ Ein Gast hat sich hingesetzt. Begrüße ihn und frag, was er möchte.
📝 What did they order? Tap it on the menu, then send it to the kitchen. | 📝 ¿Qué pidieron? Tócalo en el menú y mándalo a la cocina. | 📝 Was wurde bestellt? Tippe es auf der Karte an und schick es in die Küche.
📝 Tap what they ordered first. | 📝 Primero toca lo que pidieron. | 📝 Tippe zuerst an, was bestellt wurde.
❌ That's not what they ordered. Listen again (🔁) and fix the order. | ❌ Eso no es lo que pidieron. Escucha otra vez (🔁) y corrige la orden. | ❌ Das wurde nicht bestellt. Hör noch mal zu (🔁) und korrigiere die Bestellung.
🍳 The kitchen is making it… | 🍳 La cocina lo está preparando… | 🍳 Die Küche macht es gerade…
🔔 The food is ready: serve it! | 🔔 La comida está lista: ¡sírvela! | 🔔 Das Essen ist fertig: Servier es!
💵 A tip: {}! | 💵 Una propina: ¡{}! | 💵 Trinkgeld: {}!
💵 A tip: {} (half, because of the mistake). | 💵 Una propina: {} (la mitad, por el error). | 💵 Trinkgeld: {} (die Hälfte, wegen des Fehlers).
👨‍🍳 Read the recipe on the wall and tap what goes in the pan. | 👨‍🍳 Lee la receta en la pared y toca lo que va en la sartén. | 👨‍🍳 Lies das Rezept an der Wand und tippe an, was in die Pfanne kommt.
👨‍🍳 Read the recipe on the wall and find each thing by its picture. | 👨‍🍳 Lee la receta en la pared y encuentra cada cosa por su dibujo. | 👨‍🍳 Lies das Rezept an der Wand und finde jedes Ding an seinem Bild.
🔥 Sizzling… | 🔥 Chisporroteando… | 🔥 Es brutzelt…
🔔 It's done: ring the bell! | 🔔 Ya está: ¡toca la campana! | 🔔 Fertig: Läute die Glocke!
💵 +{} for your work. | 💵 +{} por tu trabajo. | 💵 +{} für deine Arbeit.
💼 My jobs | 💼 Mis trabajos | 💼 Meine Jobs
Restaurants are hiring! Tap 💼 Work here inside a restaurant: deliver food, wash dishes, wait tables, cook. | ¡Los restaurantes buscan gente! Toca 💼 Trabajar aquí dentro de un restaurante: lleva pedidos, lava trastes, atiende mesas, cocina. | Restaurants suchen Leute! Tippe in einem Restaurant auf 💼 Hier arbeiten: liefern, spülen, kellnern, kochen.
1 shift | 1 turno | 1 Schicht
{} shifts | {} turnos | {} Schichten
{} a shift | {} por turno | {} pro Schicht
⭐{} · 1 shift · {} a shift | ⭐{} · 1 turno · {} por turno | ⭐{} · 1 Schicht · {} pro Schicht
⭐{} · {} shifts · {} a shift | ⭐{} · {} turnos · {} por turno | ⭐{} · {} Schichten · {} pro Schicht
💵 Earned from work: {} | 💵 Ganado trabajando: {} | 💵 Mit Arbeit verdient: {}
▶️ Start a shift | ▶️ Empezar un turno | ▶️ Schicht beginnen
🤝 Ask for the job | 🤝 Pedir el trabajo | 🤝 Nach dem Job fragen
🛑 Stop working | 🛑 Dejar de trabajar | 🛑 Aufhören
🔁 Say it again | 🔁 Otra vez | 🔁 Noch mal
↩️ Start over | ↩️ Empezar de nuevo | ↩️ Von vorn
📝 Send the order to the kitchen | 📝 Mandar la orden a la cocina | 📝 Bestellung an die Küche schicken
📖 What does the recipe say? | 📖 ¿Qué dice la receta? | 📖 Was steht im Rezept?
💼 Other jobs | 💼 Otros trabajos | 💼 Andere Jobs
▶️ Another shift ({}) | ▶️ Otro turno ({}) | ▶️ Noch eine Schicht ({})
💵 {} pay = {}. | 💵 {} de pago = {}. | 💵 {} Lohn = {}.
💵 {} pay + {} tips = {}. | 💵 {} de pago + {} de propinas = {}. | 💵 {} Lohn + {} Trinkgeld = {}.
💵 {} pay + {} for no mistakes = {}. | 💵 {} de pago + {} por no equivocarte = {}. | 💵 {} Lohn + {} für null Fehler = {}.
💵 {} pay + {} tips + {} for no mistakes = {}. | 💵 {} de pago + {} de propinas + {} por no equivocarte = {}. | 💵 {} Lohn + {} Trinkgeld + {} für null Fehler = {}.
🍽️ Free staff meal: +{} 🍎. | 🍽️ Comida gratis del personal: +{} 🍎. | 🍽️ Gratis-Personalessen: +{} 🍎.
⭐ Level up: ⭐{}! More pay, harder work. | ⭐ ¡Subiste a ⭐{}! Más pago, trabajo más difícil. | ⭐ Aufgestiegen: ⭐{}! Mehr Lohn, schwerere Arbeit.
🔓 New job: {} {}! | 🔓 ¡Trabajo nuevo: {} {}! | 🔓 Neuer Job: {} {}!
👋 You stopped before doing any work. | 👋 Paraste antes de trabajar. | 👋 Du hast aufgehört, bevor du gearbeitet hast.
Short on money? Get a job at a restaurant: deliver food, wash dishes, wait tables! | ¿Te falta dinero? Consigue trabajo en un restaurante: lleva pedidos, lava trastes, ¡atiende mesas! | Knapp bei Kasse? Such dir einen Job im Restaurant: liefern, spülen, kellnern!
# ----- Market Traders 24j: neat problems, rent this month, my shop line -----
🎉 This month only {}: just {} days are left in it. | 🎉 Este mes solo {}: le quedan solo {} días. | 🎉 Diesen Monat nur {}: Er hat nur noch {} Tage.
🎉 This month only {}: just 1 day is left in it. | 🎉 Este mes solo {}: le queda solo 1 día. | 🎉 Diesen Monat nur {}: Er hat nur noch 1 Tag.
Rent is paid by the real month: now {} until {}, then {} every month (🔁 renew it in 👤 Me, or your things go back to your bag). | La renta se paga por mes real: ahora {} hasta el {}, y luego {} cada mes (🔁 renuévala en 👤 Yo, o tus cosas vuelven a tu bolsa). | Die Miete zahlt man pro echtem Monat: jetzt {} bis {}, danach {} jeden Monat (🔁 verlängere sie unter 👤 Ich, sonst kommen deine Sachen zurück in die Tasche).
First you need: 💈 a haircut. | Primero necesitas: 💈 un corte de pelo. | Zuerst brauchst du: 💈 einen Haarschnitt.
First you need: 🧺 a wash (your clothes are dirty). | Primero necesitas: 🧺 lavar tu ropa (está sucia). | Zuerst brauchst du: 🧺 eine Wäsche (deine Kleidung ist schmutzig).
First you need: 👕 new clothes (yours are old and torn). | Primero necesitas: 👕 ropa nueva (la tuya está vieja y rota). | Zuerst brauchst du: 👕 neue Kleidung (deine ist alt und kaputt).
First you need: 💈 a haircut and 🧺 a wash (your clothes are dirty). | Primero necesitas: 💈 un corte de pelo y 🧺 lavar tu ropa (está sucia). | Zuerst brauchst du: 💈 einen Haarschnitt und 🧺 eine Wäsche (deine Kleidung ist schmutzig).
First you need: 💈 a haircut and 👕 new clothes (yours are old and torn). | Primero necesitas: 💈 un corte de pelo y 👕 ropa nueva (la tuya está vieja y rota). | Zuerst brauchst du: 💈 einen Haarschnitt und 👕 neue Kleidung (deine ist alt und kaputt).
💈 Waiters must look neat. | 💈 Los meseros deben verse arreglados. | 💈 Kellner müssen ordentlich aussehen.
🧺 Wash my clothes now ({}) | 🧺 Lavar mi ropa ahora ({}) | 🧺 Kleidung jetzt waschen ({})
🧭 Show me the barber | 🧭 Muéstrame la peluquería | 🧭 Zeig mir den Friseur
🧭 Show me the clothes shop | 🧭 Muéstrame la tienda de ropa | 🧭 Zeig mir den Kleiderladen
Your clothes are dirty, and nobody rents a stall to someone scruffy. Wash them now ({})! | Tu ropa está sucia, y nadie le renta un puesto a alguien desarreglado. ¡Lávala ahora ({})! | Deine Kleidung ist schmutzig, und niemand vermietet einen Stand an jemanden, der ungepflegt aussieht. Wasch sie jetzt ({})!
Nobody rents a stall to someone scruffy. First get a haircut at the barber 💈. | Nadie le renta un puesto a alguien desarreglado. Primero córtate el pelo en la peluquería 💈. | Niemand vermietet einen Stand an jemanden, der ungepflegt aussieht. Lass dir zuerst beim Friseur 💈 die Haare schneiden.
Nobody rents a stall to someone scruffy. First get a haircut at the barber 💈, then clean clothes. | Nadie le renta un puesto a alguien desarreglado. Primero córtate el pelo en la peluquería 💈, y luego ropa limpia. | Niemand vermietet einen Stand an jemanden, der ungepflegt aussieht. Lass dir zuerst beim Friseur 💈 die Haare schneiden, dann saubere Kleidung.
Nobody rents a stall to someone scruffy. First buy new clothes 👕 (yours are old and torn). | Nadie le renta un puesto a alguien desarreglado. Primero compra ropa nueva 👕 (la tuya está vieja y rota). | Niemand vermietet einen Stand an jemanden, der ungepflegt aussieht. Kauf dir zuerst neue Kleidung 👕 (deine ist alt und kaputt).
A stall of your own: put your things on its tables, and customers come to buy them. | Un puesto propio: pon tus cosas en sus mesas, y los clientes vienen a comprarlas. | Ein eigener Stand: Leg deine Sachen auf die Tische, und Kunden kommen und kaufen sie.
A big house you walk right into: a home for you and your pets, to fill with furniture. | Una casa grande en la que entras caminando: un hogar para ti y tus mascotas, para llenarlo de muebles. | Ein großes Haus, in das du einfach hineingehst: ein Zuhause für dich und deine Tiere, zum Einrichten mit Möbeln.
A home for you and your pets, to fill with furniture. | Un hogar para ti y tus mascotas, para llenarlo de muebles. | Ein Zuhause für dich und deine Tiere, zum Einrichten mit Möbeln.
# ----- Market Traders 24k: shops you walk into (market-inside.js), a waiter's shift on the map (market-waiter.js) -----
🍽️ Your shift starts! Customers sit at the tables: walk to them, take the order, bring it from the kitchen. | 🍽️ ¡Empieza tu turno! Los clientes se sientan a las mesas: ve con ellos, toma la orden y tráela de la cocina. | 🍽️ Deine Schicht beginnt! Gäste setzen sich an die Tische: geh hin, nimm die Bestellung auf und bring sie aus der Küche.
📝 Got it! Now bring the order to the kitchen. | 📝 ¡Listo! Ahora lleva la orden a la cocina. | 📝 Notiert! Jetzt bring die Bestellung in die Küche.
🔔 Their food is ready in the kitchen: bring it! | 🔔 Su comida está lista en la cocina: ¡tráela! | 🔔 Ihr Essen ist in der Küche fertig: bring es!
📝 First bring their order to the kitchen. | 📝 Primero lleva su orden a la cocina. | 📝 Bring zuerst ihre Bestellung in die Küche.
👍 OK | 👍 Está bien | 👍 Okay
🍽️ Serve the food! | 🍽️ ¡Sirve la comida! | 🍽️ Servier das Essen!
🍳 The kitchen's pass: waiters bring orders here. | 🍳 La ventanilla de la cocina: aquí los meseros traen las órdenes. | 🍳 Die Küchendurchreiche: hierher bringen Kellner die Bestellungen.
🍳 The cook is making it… wait a moment. | 🍳 El cocinero la está preparando… espera un momento. | 🍳 Der Koch macht es gerade… warte einen Moment.
🍽️ Bring it to table {}! | 🍽️ ¡Llévalo a la mesa {}! | 🍽️ Bring es zu Tisch {}!
🍽️ Your shift: {} of {} tables served. | 🍽️ Tu turno: {} de {} mesas atendidas. | 🍽️ Deine Schicht: {} von {} Tischen bedient.
▶️ Back to work | ▶️ De vuelta al trabajo | ▶️ Zurück an die Arbeit
💵 +{} for your work. (You left in the middle of the shift.) | 💵 +{} por tu trabajo. (Te fuiste a mitad del turno.) | 💵 +{} für deine Arbeit. (Du bist mitten in der Schicht gegangen.)
👋 You left in the middle of the shift. | 👋 Te fuiste a mitad del turno. | 👋 Du bist mitten in der Schicht gegangen.
🔔 Order up! The food is ready at the kitchen's pass. | 🔔 ¡Orden lista! La comida espera en la ventanilla de la cocina. | 🔔 Bestellung fertig! Das Essen wartet an der Küchendurchreiche.
🙋 Table {}: a customer is waiting. Go take their order. | 🙋 Mesa {}: un cliente está esperando. Ve a tomar su orden. | 🙋 Tisch {}: ein Gast wartet. Geh hin und nimm die Bestellung auf.
📝 Bring table {}'s order to the kitchen (inside, by the 🔔). | 📝 Lleva la orden de la mesa {} a la cocina (adentro, junto a la 🔔). | 📝 Bring die Bestellung von Tisch {} in die Küche (drinnen, bei der 🔔).
🍳 The cook is making it… | 🍳 El cocinero la está preparando… | 🍳 Der Koch macht es gerade…
🔔 The food is ready: take it from the kitchen's pass. | 🔔 La comida está lista: tómala de la ventanilla de la cocina. | 🔔 Das Essen ist fertig: hol es an der Küchendurchreiche ab.
🍽️ Bring the food to table {}. | 🍽️ Lleva la comida a la mesa {}. | 🍽️ Bring das Essen zu Tisch {}.
💵 Well done! | 💵 ¡Bien hecho! | 💵 Gut gemacht!
🍽️ Your shift starts! | 🍽️ ¡Empieza tu turno! | 🍽️ Deine Schicht beginnt!
🛑 Stop | 🛑 Parar | 🛑 Stopp
# ----- Market Traders 25a: houses with rooms (market-rooms.js), wages from the owner (market-waiter.js) -----
🚪 3 rooms: a living room with a kitchen, a bedroom and a bathroom. | 🚪 3 cuartos: una sala con cocina, un dormitorio y un baño. | 🚪 3 Zimmer: ein Wohnzimmer mit Küche, ein Schlafzimmer und ein Badezimmer.
🚪 4 rooms: a living room, a kitchen, a bedroom and a bathroom. | 🚪 4 cuartos: una sala, una cocina, un dormitorio y un baño. | 🚪 4 Zimmer: ein Wohnzimmer, eine Küche, ein Schlafzimmer und ein Badezimmer.
🚪 6 rooms: a living room, a kitchen, a bedroom, a kids' room, a playroom and a bathroom. | 🚪 6 cuartos: una sala, una cocina, un dormitorio, un cuarto de niños, un cuarto de juegos y un baño. | 🚪 6 Zimmer: ein Wohnzimmer, eine Küche, ein Schlafzimmer, ein Kinderzimmer, ein Spielzimmer und ein Badezimmer.
💵 Now go to the owner, inside, to get your wages! | 💵 ¡Ahora ve con el dueño, adentro, por tu pago! | 💵 Geh jetzt drinnen zum Chef und hol dir deinen Lohn!
💵 Ask for your wages. | 💵 Pide tu pago. | 💵 Frag nach deinem Lohn.
💵 Go to the owner inside to get your wages. | 💵 Ve con el dueño, adentro, por tu pago. | 💵 Geh drinnen zum Chef und hol dir deinen Lohn.
💵 +{}: your wages for the shift. | 💵 +{}: tu pago por el turno. | 💵 +{}: dein Lohn für die Schicht.
# ----- Market Traders 25c: the Jewish Quarter (market-quarter.js) -----
🚪 Knock knock! House number {}. | 🚪 ¡Toc, toc! Casa número {}. | 🚪 Klopf, klopf! Hausnummer {}.
🌙 It's late, everyone is asleep. Come back in the morning. | 🌙 Es tarde, todos duermen. Vuelve por la mañana. | 🌙 Es ist spät, alle schlafen. Komm morgen früh wieder.
🚪 Nobody is home today. Try another house. | 🚪 Hoy no hay nadie en casa. Prueba con otra casa. | 🚪 Heute ist niemand zu Hause. Versuch es bei einem anderen Haus.
🕍 A new neighborhood! Tap a house to knock on its door. | 🕍 ¡Un barrio nuevo! Toca una casa para llamar a la puerta. | 🕍 Ein neues Viertel! Tippe auf ein Haus, um anzuklopfen.
🏡 A new neighborhood! Tap a house to knock on its door. | 🏡 ¡Un barrio nuevo! Toca una casa para llamar a la puerta. | 🏡 Ein neues Viertel! Tippe auf ein Haus, um anzuklopfen.
# ----- Market Traders 25b: inviting players into homes (market-visit.js) -----
Talk, trade things, or invite them to your home. | Habla, intercambia cosas o invita a tu casa. | Rede, tausche Sachen oder lade zu dir nach Hause ein.
💌 {} invites you home | 💌 {} te invita a su casa | 💌 {} lädt dich nach Hause ein
💌 {} invites you home! | 💌 ¡{} te invita a su casa! | 💌 {} lädt dich nach Hause ein!
💌 You invited {} to your home! | 💌 ¡Invitaste a {} a tu casa! | 💌 Du hast {} zu dir nach Hause eingeladen!
You already asked. Wait a moment. | Ya preguntaste. Espera un momento. | Du hast schon gefragt. Warte kurz.
You already knocked. Wait a moment. | Ya tocaste. Espera un momento. | Du hast schon geklopft. Warte kurz.
🚪 Knock knock! Waiting for {}… | 🚪 ¡Toc, toc! Esperando a {}… | 🚪 Klopf, klopf! Warten auf {}…
🚪 {} is at your door | 🚪 {} está en tu puerta | 🚪 {} steht vor deiner Tür
🚪 {} is at your door! | 🚪 ¡{} está en tu puerta! | 🚪 {} steht vor deiner Tür!
🚪 Let them in | 🚪 Abrir la puerta | 🚪 Tür öffnen
🚪 Knock on the door | 🚪 Tocar la puerta | 🚪 An die Tür klopfen
🚪 Visit their home | 🚪 Visitar su casa | 🚪 Zu Hause besuchen
🚪 Go out | 🚪 Salir | 🚪 Hinausgehen
🏠 Go there | 🏠 Ir allí | 🏠 Hingehen
🏠 Invite to my home | 🏠 Invitar a mi casa | 🏠 Zu mir einladen
🎮 Invite | 🎮 Invitar | 🎮 Einladen
🎮 Invite a player | 🎮 Invitar a un jugador | 🎮 Jemanden einladen
Who should come to your home? | ¿Quién viene a tu casa? | Wer soll zu dir kommen?
Nobody else is playing here right now. When a friend opens the game in this country, you can invite them. | Nadie más está jugando aquí ahora. Cuando alguien abra el juego en este país, podrás invitarlo. | Gerade spielt hier sonst niemand. Wenn jemand das Spiel in diesem Land öffnet, kannst du ihn einladen.
{} isn't there any more. | {} ya no está. | {} ist nicht mehr da.
{} can't right now. Maybe later! | {} no puede ahora. ¡Quizás más tarde! | {} kann gerade nicht. Vielleicht später!
Welcome to {}'s home! Tap things to hear their names. | ¡Bienvenido a la casa de {}! Toca las cosas para oír sus nombres. | Willkommen bei {}! Tippe auf die Sachen, um ihre Namen zu hören.
🎉 {} is here! | 🎉 ¡{} está aquí! | 🎉 {} ist da!
🎉 {} is in your home! Go home to meet. | 🎉 ¡{} está en tu casa! Ve a tu casa para verse. | 🎉 {} ist bei dir zu Hause! Geh nach Hause, um euch zu treffen.
👋 {} went out. | 👋 {} se fue. | 👋 {} ist gegangen.
👋 {} closed the house. See you next time! | 👋 {} cerró la casa. ¡Hasta la próxima! | 👋 {} hat das Haus geschlossen. Bis zum nächsten Mal!
🚪 Exit | 🚪 Salir | 🚪 Raus
🪑 Put down | 🪑 Poner | 🪑 Hinstellen
🏠 My home | 🏠 Mi casa | 🏠 Zuhause
Put something down | Poner algo en la casa | Etwas hinstellen
🪑 Put something down | 🪑 Poner algo en la casa | 🪑 Etwas hinstellen
🪑 Put it in my house | 🪑 Ponerlo en mi casa | 🪑 In mein Haus stellen
🪑 Other things from my bag | 🪑 Otras cosas de mi mochila | 🪑 Andere Sachen aus meiner Tasche
Nothing in your bag can stand in a house yet. | Todavía no hay nada en tu mochila para poner en una casa. | In deiner Tasche ist noch nichts, was man ins Haus stellen kann.
Tap a thing: it goes to the nearest free place. | Toca una cosa: se va al lugar libre más cercano. | Tippe auf eine Sache: Sie kommt an den nächsten freien Platz.
🪑 No free place for it. Tap something in the house to take it back first. | 🪑 No hay lugar libre. Primero toca algo de la casa para guardarlo. | 🪑 Kein freier Platz. Tippe zuerst auf etwas im Haus, um es zurückzunehmen.
✅ Done: {}. Tap it to move it back into your bag. | ✅ Listo: {}. Tócalo para guardarlo otra vez en tu mochila. | ✅ Fertig: {}. Tippe darauf, um es wieder in die Tasche zu packen.
Cozy home: {}/5. More things = cozier. | Casa acogedora: {}/5. Más cosas = más acogedora. | Gemütlich: {}/5. Mehr Sachen = gemütlicher.
🐾 Pets {} | 🐾 Mascotas {} | 🐾 Tiere {}
🐾 Pets | 🐾 Mascotas | 🐾 Tiere
🛍️ Where to buy | 🛍️ Dónde comprar | 🛍️ Wo kaufen?
💼 Finish the shift you're on first. | 💼 Primero termina el turno que ya empezaste. | 💼 Beende zuerst deine jetzige Schicht.
📦 Order {} of {}: which house does it go to? Tap the number you hear. | 📦 Pedido {} de {}: ¿a qué casa va? Toca el número que oyes. | 📦 Bestellung {} von {}: Zu welchem Haus? Tippe auf die Nummer, die du hörst.
🛵 Off you go! Follow the gold line to the first house. | 🛵 ¡En marcha! Sigue la línea dorada hasta la primera casa. | 🛵 Los geht's! Folge der goldenen Linie zum ersten Haus.
💵 Now go back to the restaurant to get your wages! | 💵 ¡Ahora vuelve al restaurante por tu sueldo! | 💵 Geh jetzt zurück zum Restaurant und hol deinen Lohn!
💵 Back to the restaurant: get your wages. | 💵 De vuelta al restaurante: recoge tu sueldo. | 💵 Zurück zum Restaurant: Hol deinen Lohn.
🚪 Somebody is asking who you are. Pick the right answer. | 🚪 Alguien pregunta quién eres. Elige la respuesta correcta. | 🚪 Jemand fragt, wer du bist. Wähle die richtige Antwort.
📦 What did they order? Tap it in your bag, then give it to them. | 📦 ¿Qué pidió? Tócalo en tu mochila y entrégalo. | 📦 Was wurde bestellt? Tippe es in deiner Tasche an und gib es ab.
❌ That's not what they ordered. Listen again (🔁). | ❌ Eso no es lo que pidió. Escucha otra vez (🔁). | ❌ Das wurde nicht bestellt. Hör noch mal zu (🔁).
📦 Tap what they ordered first. | 📦 Primero toca lo que pidió. | 📦 Tippe zuerst an, was bestellt wurde.
🔥 Fast! A big tip: {}. | 🔥 ¡Qué rápido! Una buena propina: {}. | 🔥 Schnell! Ein großes Trinkgeld: {}.
🛵 Go on | 🛵 Seguir | 🛵 Weiter
🚪 House number {}. | 🚪 Casa número {}. | 🚪 Hausnummer {}.
🛵 Bring the food to house {}. Follow the gold line. | 🛵 Lleva la comida a la casa {}. Sigue la línea dorada. | 🛵 Bring das Essen zu Haus {}. Folge der goldenen Linie.
🛵 Your shift starts! | 🛵 ¡Empieza tu turno! | 🛵 Deine Schicht beginnt!
🛵 Ride a scooter and bring food to people's houses. {} a shift + tips. No experience needed! | 🛵 Lleva comida a las casas en una moto. {} por turno + propinas. ¡No necesitas experiencia! | 🛵 Fahr Roller und bring den Leuten das Essen nach Hause. {} pro Schicht + Trinkgeld. Ohne Erfahrung!
💵 Tell the customers how much it costs and give them the right change. {} a shift + tips. | 💵 Diles a los clientes cuánto es y dales el cambio correcto. {} por turno + propinas. | 💵 Sag den Kunden, was es kostet, und gib das richtige Wechselgeld. {} pro Schicht + Trinkgeld.
🎩 You run the shift: something happens, and you tell the right worker what to do. {} a shift. | 🎩 Tú diriges el turno: pasa algo y le dices al trabajador correcto qué hacer. {} por turno. | 🎩 Du leitest die Schicht: Etwas passiert, und du sagst der richtigen Person, was zu tun ist. {} pro Schicht.
💈 You must look neat for this job. | 💈 Para este trabajo hay que verse bien arreglado. | 💈 Für diesen Job musst du gepflegt aussehen.
💵 The bill is on the till. How do you say the total? | 💵 La cuenta está en la caja. ¿Cómo se dice el total? | 💵 Die Rechnung steht auf der Kasse. Wie sagt man den Betrag?
🪙 Change: {} − {} = ? In your hand: {} | 🪙 Cambio: {} − {} = ? En la mano: {} | 🪙 Wechselgeld: {} − {} = ? In der Hand: {}
🪙 Tap the coins and notes first. | 🪙 Primero toca las monedas y los billetes. | 🪙 Tippe zuerst auf Münzen und Scheine.
❌ Not enough change. Count again. | ❌ Falta cambio. Cuenta otra vez. | ❌ Zu wenig Wechselgeld. Zähl noch mal.
❌ Too much change. Count again. | ❌ Es demasiado cambio. Cuenta otra vez. | ❌ Zu viel Wechselgeld. Zähl noch mal.
💵 Exactly right! A tip: {}. | 💵 ¡Exacto! Una propina: {}. | 💵 Genau richtig! Trinkgeld: {}.
✅ That's the right change. | ✅ Es el cambio correcto. | ✅ Das Wechselgeld stimmt.
{} What happened? Tap the worker who can help. | {} ¿Qué pasó? Toca al trabajador que puede ayudar. | {} Was ist passiert? Tippe auf die Person, die helfen kann.
{} Tell them what to do. | {} Dile qué hacer. | {} Sag der Person, was zu tun ist.
📋 My restaurant | 📋 Mi restaurante | 📋 Mein Restaurant
My restaurant | Mi restaurante | Mein Restaurant
🍽️ My restaurant | 🍽️ Mi restaurante | 🍽️ Mein Restaurant
🧑‍🍳 My restaurant | 🧑‍🍳 Mi restaurante | 🧑‍🍳 Mein Restaurant
🏷️ Restaurant for sale | 🏷️ Restaurante en venta | 🏷️ Restaurant zu verkaufen
▶️ Open | ▶️ Abrir | ▶️ Öffnen
🧺 First buy ingredients: tap 📋 My restaurant. | 🧺 Primero compra ingredientes: toca 📋 Mi restaurante. | 🧺 Kauf zuerst Zutaten: Tippe auf 📋 Mein Restaurant.
🏷️ You can have one restaurant in each country. 📋 My restaurant → Sell. | 🏷️ Puedes tener un restaurante en cada país. 📋 Mi restaurante → Vender. | 🏷️ Du kannst in jedem Land ein Restaurant haben. 📋 Mein Restaurant → Verkaufen.
🏷️ Room for {} dishes on the menu. You pay once, and it's yours. | 🏷️ Caben {} platillos en el menú. Pagas una vez y es tuyo. | 🏷️ Platz für {} Gerichte auf der Karte. Du zahlst einmal, dann gehört es dir.
🏷️ It costs {}. You need {} more: work in a restaurant or sell at the market. | 🏷️ Cuesta {}. Te faltan {}: trabaja en un restaurante o vende en el mercado. | 🏷️ Es kostet {}. Dir fehlen {}: Arbeite in einem Restaurant oder verkaufe auf dem Markt.
🔑 You have {}. Buy it for {}? | 🔑 Tienes {}. ¿Lo compras por {}? | 🔑 Du hast {}. Kaufst du es für {}?
🎉 It's yours! Next: buy ingredients, then open. | 🎉 ¡Es tuyo! Ahora compra ingredientes y luego abre. | 🎉 Es gehört dir! Jetzt Zutaten kaufen, dann öffnen.
🔑 Go in | 🔑 Entrar | 🔑 Hineingehen
{} more happy customers for the next star. | Faltan {} clientes contentos para la próxima estrella. | Noch {} zufriedene Gäste bis zum nächsten Stern.
Customers so far: {}. Earned: {}. | Clientes hasta ahora: {}. Ganaste: {}. | Gäste bisher: {}. Verdient: {}.
▶️ Open for customers | ▶️ Abrir para los clientes | ▶️ Für Gäste öffnen
▶️ Open (buy ingredients first) | ▶️ Abrir (primero compra ingredientes) | ▶️ Öffnen (zuerst Zutaten kaufen)
🧺 Buy ingredients | 🧺 Comprar ingredientes | 🧺 Zutaten kaufen
🧺 Buy ingredients ({} running out) | 🧺 Comprar ingredientes ({} por acabarse) | 🧺 Zutaten kaufen ({} gehen aus)
🍽️ Menu and prices ({}/{}) | 🍽️ Menú y precios ({}/{}) | 🍽️ Karte und Preise ({}/{})
🧑‍🍳 Workers ({}/2) | 🧑‍🍳 Trabajadores ({}/2) | 🧑‍🍳 Personal ({}/2)
🎨 Name and color | 🎨 Nombre y color | 🎨 Name und Farbe
🏷️ Sell the restaurant ({}) | 🏷️ Vender el restaurante ({}) | 🏷️ Restaurant verkaufen ({})
Sure? The menu, the workers and the food go too. Tap again. | ¿Seguro? También se van el menú, los trabajadores y la comida. Toca otra vez. | Sicher? Karte, Personal und Essen sind dann auch weg. Tippe noch mal.
🏷️ Sold for {}. | 🏷️ Vendido por {}. | 🏷️ Verkauft für {}.
✅ Your cook and your waiter also serve customers while you're away, as long as there are ingredients. | ✅ Tu cocinero y tu mesero también atienden cuando no estás, mientras haya ingredientes. | ✅ Dein Koch und dein Kellner bedienen auch, wenn du weg bist, solange Zutaten da sind.
💡 With a cook and a waiter, the restaurant earns money also while you're away. | 💡 Con un cocinero y un mesero, el restaurante gana dinero también cuando no estás. | 💡 Mit einem Koch und einem Kellner verdient das Restaurant auch Geld, wenn du weg bist.
Menu and prices | Menú y precios | Karte und Preise
A higher price = more money, but some customers will leave. More ⭐ = they agree to pay more. | Precio más alto = más dinero, pero algunos clientes se irán. Más ⭐ = aceptan pagar más. | Höherer Preis = mehr Geld, aber manche Gäste gehen. Mehr ⭐ = sie zahlen auch mehr.
{} · costs {} to make · enough for {} | {} · cuesta {} prepararlo · alcanza para {} | {} · kostet {} in der Küche · reicht für {}
The menu is full ({} dishes). Take one off (✕) to add another. | El menú está lleno ({} platillos). Quita uno (✕) para agregar otro. | Die Karte ist voll ({} Gerichte). Nimm eins weg (✕), um ein anderes hinzuzufügen.
➕ Add a dish | ➕ Agregar un platillo | ➕ Gericht hinzufügen
↩️ Back | ↩️ Volver | ↩️ Zurück
Name and color | Nombre y color | Name und Farbe
Workers | Trabajadores | Personal
They keep a share of every sale. No other pay. | Se quedan con una parte de cada venta. No hay otro pago. | Sie behalten einen Teil von jedem Verkauf. Sonst kein Lohn.
Slow, small tips · keeps {}% | Lento, propinas chicas · se queda con {}% | Langsam, wenig Trinkgeld · behält {}%
Good, nice tips · keeps {}% | Bueno, buenas propinas · se queda con {}% | Gut, gutes Trinkgeld · behält {}%
The best, big tips · keeps {}% | El mejor, propinas grandes · se queda con {}% | Spitze, viel Trinkgeld · behält {}%
🧺 A box of {}: {}. In your kitchen: {}. | 🧺 Una caja de {}: {}. En tu cocina: {}. | 🧺 Eine Kiste mit {}: {}. In deiner Küche: {}.
🧺 The list: everything that's running out ({} boxes, {}). Or tap one thing. | 🧺 La lista: todo lo que se está acabando ({} cajas, {}). O toca una cosa. | 🧺 Die Liste: alles, was ausgeht ({} Kisten, {}). Oder tippe auf eine Sache.
🧺 You have enough of everything. Tap a thing to buy another box. | 🧺 Tienes suficiente de todo. Toca una cosa para comprar otra caja. | 🧺 Du hast genug von allem. Tippe auf eine Sache, um noch eine Kiste zu kaufen.
🧺 1 box: {}. You have {}. | 🧺 1 caja: {}. Tienes {}. | 🧺 1 Kiste: {}. Du hast {}.
🧺 {} boxes: {}. You have {}. | 🧺 {} cajas: {}. Tienes {}. | 🧺 {} Kisten: {}. Du hast {}.
🧺 Nothing to cook with: first buy ingredients (📋 My restaurant). | 🧺 No hay con qué cocinar: primero compra ingredientes (📋 Mi restaurante). | 🧺 Nichts zum Kochen da: Kauf zuerst Zutaten (📋 Mein Restaurant).
🍎 You're too hungry to work: eat something first. | 🍎 Tienes demasiada hambre para trabajar: come algo primero. | 🍎 Du bist zu hungrig zum Arbeiten: Iss zuerst etwas.
🛑 Close the restaurant | 🛑 Cerrar el restaurante | 🛑 Restaurant schließen
🍽️ Your waiter takes the order… | 🍽️ Tu mesero toma la orden… | 🍽️ Dein Kellner nimmt die Bestellung auf…
🍳 Your cook is making it… | 🍳 Tu cocinero lo está preparando… | 🍳 Dein Koch macht es gerade…
😕 They wanted this: {}, but {} is too much. Lower the price in 📋. | 😕 Quería esto: {}, pero {} es demasiado. Baja el precio en 📋. | 😕 Gewünscht war: {}, aber {} ist zu viel. Senke den Preis in 📋.
💵 The menu says: {}. Tell them the price. | 💵 El menú dice: {}. Dile el precio. | 💵 Auf der Karte steht: {}. Sag den Preis.
💵 {} + {} tip − {} for your workers. | 💵 {} + {} de propina − {} para tus trabajadores. | 💵 {} + {} Trinkgeld − {} für dein Personal.
💵 {} + {} tip! | 💵 ¡{} + {} de propina! | 💵 {} + {} Trinkgeld!
⭐ Your restaurant has {} stars now! Customers agree to pay more. | ⭐ ¡Tu restaurante ya tiene {} estrellas! Los clientes aceptan pagar más. | ⭐ Dein Restaurant hat jetzt {} Sterne! Die Gäste zahlen auch mehr.
💵 You earned {}. The ingredients cost {}. | 💵 Ganaste {}. Los ingredientes costaron {}. | 💵 Du hast {} verdient. Die Zutaten kosteten {}.
😕 {} left: too expensive. | 😕 {} se fueron: demasiado caro. | 😕 {} gegangen: zu teuer.
🧺 The ingredients ran out. | 🧺 Se acabaron los ingredientes. | 🧺 Die Zutaten sind alle.
▶️ More customers | ▶️ Más clientes | ▶️ Mehr Gäste
💰 From the till of your restaurant: +{}! | 💰 De la caja de tu restaurante: ¡+{}! | 💰 Aus der Kasse deines Restaurants: +{}!
🧺 Your restaurant ran out of ingredients: buy more (📋 there). | 🧺 En tu restaurante se acabaron los ingredientes: compra más (📋 ahí). | 🧺 In deinem Restaurant sind die Zutaten alle: Kauf neue (📋 dort).
🍽️ While you were away, your restaurant served {} customers: {} waits in the till. | 🍽️ Mientras no estabas, tu restaurante atendió a {} clientes: {} te esperan en la caja. | 🍽️ Während du weg warst, hatte dein Restaurant {} Gäste: {} warten in der Kasse.
None yet. An empty place costs {}, once, and then it's yours. | Todavía no. Un local vacío cuesta {}, una sola vez, y es tuyo. | Noch keins. Ein leeres Lokal kostet {}, einmal, dann gehört es dir.
You have enough money to buy your own restaurant! | ¡Tienes suficiente dinero para comprar tu propio restaurante! | Du hast genug Geld für dein eigenes Restaurant!
Your restaurant's till has {}. | En la caja de tu restaurante hay {}. | In der Kasse deines Restaurants sind {}.
😕 It's sold out, and you didn't pay. Pick something else. | 😕 Se acabó y no pagaste. Elige otra cosa. | 😕 Ausverkauft, und du hast nicht bezahlt. Such dir etwas anderes aus.
🏷️ The price has just changed, and you didn't pay. Pick again. | 🏷️ El precio acaba de cambiar y no pagaste. Elige otra vez. | 🏷️ Der Preis hat sich gerade geändert, und du hast nicht bezahlt. Wähle noch mal.
{} has to open the game and empty the till first. Try again later. | Primero {} tiene que abrir el juego y vaciar la caja. Inténtalo más tarde. | {} muss erst das Spiel öffnen und die Kasse leeren. Versuch es später noch mal.
The connection didn't work, and you didn't pay. Try again. | La conexión falló y no pagaste. Inténtalo otra vez. | Die Verbindung hat nicht geklappt, und du hast nicht bezahlt. Versuch es noch mal.
Everything is sold out. Come back later! | Todo está vendido. ¡Vuelve más tarde! | Alles ist ausverkauft. Komm später wieder!
🛍️ Tap something to buy it. The money goes to {}. | 🛍️ Toca algo para comprarlo. El dinero es para {}. | 🛍️ Tippe etwas an, um es zu kaufen. Das Geld bekommt {}.
🛍️ Nothing left right now. | 🛍️ Ahora no queda nada. | 🛍️ Im Moment ist nichts mehr da.
🛍️ {}: {}. You have {}. | 🛍️ {}: {}. Tienes {}. | 🛍️ {}: {}. Du hast {}.
🎒 Your bag is full. | 🎒 Tu mochila está llena. | 🎒 Deine Tasche ist voll.
🎒 It's in your bag! {} gets the money. | 🎒 ¡Está en tu mochila! {} recibe el dinero. | 🎒 Es ist in deiner Tasche! {} bekommt das Geld.
🛍️ Everything here is sold out. Come back later! | 🛍️ Aquí todo está vendido. ¡Vuelve más tarde! | 🛍️ Hier ist alles ausverkauft. Komm später wieder!
🛍️ This stall is closed now. It opens when {} hires a worker and puts things on the tables. | 🛍️ Este puesto está cerrado. Abre cuando {} contrate a alguien y ponga cosas en las mesas. | 🛍️ Dieser Stand ist jetzt zu. Er öffnet, wenn {} jemanden einstellt und Sachen auf die Tische legt.
🛍️ Players bought things at your stall ({}): +{} in the till! | 🛍️ Otros jugadores compraron en tu puesto ({}): ¡+{} en la caja! | 🛍️ Spieler haben an deinem Stand eingekauft ({}): +{} in der Kasse!
🍽️ Players ate at your restaurant ({}): +{} in the till! | 🍽️ Otros jugadores comieron en tu restaurante ({}): ¡+{} en la caja! | 🍽️ Spieler haben in deinem Restaurant gegessen ({}): +{} in der Kasse!
😴 The kitchen is closed now. It opens when {} has a cook, a waiter and ingredients. | 😴 La cocina está cerrada. Abre cuando {} tenga cocinero, mesero e ingredientes. | 😴 Die Küche ist jetzt zu. Sie öffnet, wenn {} Koch, Kellner und Zutaten hat.
Finish your shift first. | Primero termina tu turno. | Mach zuerst deine Schicht fertig.
🍽️ Welcome to {}'s restaurant! Tap the waiter to order. | 🍽️ ¡Este es el restaurante de {}! Toca al mesero para pedir. | 🍽️ Willkommen im Restaurant von {}! Tippe auf den Kellner, um zu bestellen.
Players' shops | Tiendas de jugadores | Läden der Spieler
🎮 Players' shops | 🎮 Tiendas de jugadores | 🎮 Läden der Spieler
You're not connected to the other players right now. | Ahora no estás conectado con los otros jugadores. | Du bist gerade nicht mit den anderen Spielern verbunden.
🍽️ Restaurants | 🍽️ Restaurantes | 🍽️ Restaurants
No player has a restaurant in this country yet. | Todavía ningún jugador tiene restaurante en este país. | In diesem Land hat noch kein Spieler ein Restaurant.
{} · open: {} dishes | {} · abierto: {} platillos | {} · offen: {} Gerichte
{} · closed now | {} · cerrado ahora | {} · jetzt zu
🚪 Visit | 🚪 Visitar | 🚪 Besuchen
🏪 Open stalls | 🏪 Puestos abiertos | 🏪 Offene Stände
No player's stall is open right now. | Ningún puesto de jugadores está abierto ahora. | Gerade ist kein Stand von Spielern offen.
{} kinds of things | {} tipos de cosas | {} Sorten Sachen
🍽️ Their restaurant | 🍽️ Su restaurante | 🍽️ Zum Restaurant
🏪 Their stall | 🏪 Su puesto | 🏪 Zum Stand
❌ When a shop runs out of a material, what's made from it is sold out until someone brings more. | ❌ Cuando a una tienda se le acaba un material, lo que se hace con él queda agotado hasta que alguien traiga más. | ❌ Wenn einem Laden ein Material ausgeht, ist alles daraus ausverkauft, bis jemand Nachschub bringt.
🎁 Your free meal! Pick any dish, on the house. (You're {}% full.) | 🎁 ¡Tu comida gratis! Elige cualquier plato, invita la casa. (Estás {}% lleno.) | 🎁 Dein Gratis-Essen! Such dir ein Gericht aus, es geht aufs Haus. (Du bist zu {}% satt.)
🎁 +{} 🍎, free! | 🎁 +{} 🍎, ¡gratis! | 🎁 +{} 🍎, gratis!
🎁 You earned a free meal: tap the green button and pick a dish! | 🎁 Te ganaste una comida gratis: ¡toca el botón verde y elige un plato! | 🎁 Du hast dir ein Gratis-Essen verdient: Tippe auf den grünen Knopf und such dir ein Gericht aus!
🎁 Eat my free meal | 🎁 Comer gratis | 🎁 Gratis essen
🎒 It's in your bag. To eat it, tap the food bar 🍎 at the top of the map. | 🎒 Está en tu mochila. Para comerlo, toca la barra de comida 🍎 arriba en el mapa. | 🎒 Es ist in deiner Tasche. Zum Essen tippe auf die Essensleiste 🍎 oben auf der Karte.
😋 Eat something | 😋 Comer algo | 😋 Etwas essen
Eat something | Comer algo | Etwas essen
It's your kitchen: you don't pay, it only uses up ingredients. | Es tu cocina: no pagas, solo se gastan ingredientes. | Es ist deine Küche: Du zahlst nichts, es verbraucht nur Zutaten.
🔒 This job is still locked. First you need: | 🔒 Este trabajo aún está bloqueado. Primero necesitas: | 🔒 Dieser Job ist noch gesperrt. Zuerst brauchst du:
{} Work as a {} now | {} Trabajar ahora de {} | {} Jetzt als {} arbeiten
{} {} shifts as a {}: {} of {} done | {} {} turnos de {}: {} de {} hechos | {} {} Schichten als {}: {} von {} geschafft
delivery rider | repartidor | Lieferfahrer
dishwasher | lavaplatos | Tellerwäscher
waiter | mesero | Kellner
waitress | mesera | Kellnerin
cook | cocinero | Koch
cashier | cajero | Kassierer
🏗️ The market is growing: {} has new stalls for rent, on the right! | 🏗️ ¡El mercado está creciendo: hay puestos nuevos para rentar en {}, a la derecha! | 🏗️ Der Markt wächst: In der {} gibt es rechts neue Stände zu mieten!
A stall on Higuera Street, number {} | Un puesto en la calle Higuera, número {} | Ein Stand in der Calle Higuera, Nummer {}
# ----- Feedback (feedback.js, 2026-12-27) -----
Feedback | Tu opinión | Feedback
📣 Tell us what you think | 📣 Cuéntanos qué piensas | 📣 Sag uns deine Meinung
Something is broken | Algo no funciona | Etwas ist kaputt
Something is confusing | Algo es confuso | Etwas ist verwirrend
An idea | Una idea | Eine Idee
Something I like | Algo que me gusta | Etwas, das mir gefällt
Please don't write your name, phone number or address. We also get: which game and version, where you are in it, your kind of phone, and errors that happened. | Por favor, no escribas tu nombre, teléfono ni dirección. También recibimos: qué juego y versión, dónde estás en él, tu tipo de teléfono y los errores que ocurrieron. | Bitte schreib nicht deinen Namen, deine Telefonnummer oder Adresse. Wir bekommen auch: welches Spiel und welche Version, wo du darin bist, deine Art von Handy und Fehler, die passiert sind.
📣 Sent. Thank you! It helps us make the game better. | 📣 Enviado. ¡Gracias! Nos ayuda a mejorar el juego. | 📣 Gesendet. Danke! Das hilft uns, das Spiel besser zu machen.
📣 Thank you! It's saved on this phone, and it will be sent later. | 📣 ¡Gracias! Está guardado en este teléfono y se enviará más tarde. | 📣 Danke! Es ist auf diesem Handy gespeichert und wird später gesendet.
Are you having fun? | ¿Te diviertes? | Macht es dir Spaß?
Is it clear what to do? | ¿Está claro qué hay que hacer? | Ist klar, was du tun sollst?
Are you learning new things here? | ¿Aprendes cosas nuevas aquí? | Lernst du hier Neues?
Would you tell a friend to play? | ¿Le recomendarías el juego a un amigo? | Würdest du das Spiel Freunden empfehlen?
So-so | Más o menos | Geht so
Not really | La verdad, no | Nicht wirklich
Yes! | ¡Sí! | Ja!
Send | Enviar | Senden
Done | Listo | Erledigt
Delete | Borrar | Löschen
Loading… | Cargando… | Wird geladen…
Clear | Claro | Klar
Mostly | Más o menos | Meistens
Confusing | Confuso | Verwirrend
A lot | Mucho | Viel
A little | Un poco | Ein bisschen
Maybe | Quizás | Vielleicht
Thank you! Want to tell us more? | ¡Gracias! ¿Quieres contarnos más? | Danke! Möchtest du uns mehr erzählen?
Thank you! What should we change? | ¡Gracias! ¿Qué deberíamos cambiar? | Danke! Was sollen wir ändern?
Write to us | Escríbenos | Schreib uns
Don't ask me again | No preguntarme más | Nicht mehr fragen
Messages from players | Mensajes de jugadores | Nachrichten von Spielern
📬 Messages from players | 📬 Mensajes de jugadores | 📬 Nachrichten von Spielern
Couldn't load the messages. Try again later. | No se pudieron cargar los mensajes. Inténtalo más tarde. | Die Nachrichten konnten nicht geladen werden. Versuch es später noch einmal.
Quick questions (last 30 days) | Preguntas rápidas (últimos 30 días) | Kurze Fragen (letzte 30 Tage)
Copy the new messages | Copiar los mensajes nuevos | Neue Nachrichten kopieren
📋 Copied! | 📋 ¡Copiado! | 📋 Kopiert!
Couldn't copy. | No se pudo copiar. | Kopieren hat nicht geklappt.
Only the new ones | Solo los nuevos | Nur die neuen
Show the done ones too | Mostrar también los resueltos | Auch die erledigten zeigen
No new messages. | No hay mensajes nuevos. | Keine neuen Nachrichten.
Message | Mensaje | Nachricht
That didn't work. Try again later. | No funcionó. Inténtalo más tarde. | Das hat nicht geklappt. Versuch es später noch einmal.
Not done yet | Aún no resuelto | Noch nicht erledigt
Tap again to delete | Toca otra vez para borrar | Zum Löschen noch einmal tippen
`;
