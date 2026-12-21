// levels-c-es.js — the C part of each SPANISH level (20C, 21C ...): MORE FORMS of that level's words.
// (Daniel 2026-12-21: "add C levels to the other language learning". The Hebrew course's are in levels-c.js.)
//
// A level's A part teaches its words, and its B part mixes them into sentences (both in levels-es.js).
// Its C part drills every FORM of them: every person of each verb, the plural of each noun, the
// four forms of each adjective, every pronoun, and so on.
// Auto never picks a C level, and the review checkpoints don't ask C questions: a player picks a
// C level by hand in the list of levels (like "25C").
//
// ⚠️ Written by Claude's writers. Nobody who speaks Spanish has checked these lists yet.
//
// HOW IT LOOKS: a heading line for each level, then one question per line (the same kind of line
// as in levels-es.js):
//   ## level-es-ser                                    ← "level-" + the level's id in levels-es.js
//   we are = somos | son | soy | estamos # ser
//   english = right answer | wrong | wrong | wrong # hint (the hint is optional)
// For an "I" / "we" line that changes for a girl, her answers come after || (after the hint, if any):
//   I am tired = Estoy cansado | Soy cansado | Estoy cansados | Está cansado || Estoy cansada | Soy cansada | Estoy cansadas | Está cansada
// Lines starting with // are notes. Never use = | # or ` inside the words themselves.
//
// This file loads after levels-de.js (it uses its linesBySection) and before words.js.

const C_LINES_ES = String.raw`
## level-es-words-animals
// --- el or la? ---
the bear = el oso | la oso | lo oso | el osa
the snake = la serpiente | el serpiente | lo serpiente | la serpienta
the elephant = el elefante | la elefante | lo elefante | el elefanto
the tiger = el tigre | la tigre | lo tigre | el tigro
the lion = el león | la león | lo león | el leon
the mouse = el ratón | la ratón | lo ratón | el ratona
the frog = la rana | el rana | lo rana | la rano
the bee = la abeja | el abeja | lo abeja | la abejo
the turtle = la tortuga | el tortuga | lo tortuga | la tortugo
the eagle = el águila | la águila | lo águila | el águilo # águila uses el but is feminine
the owl = el búho | la búho | lo búho | el búha
the pet = la mascota | el mascota | lo mascota | la mascoto
the whale = la ballena | el ballena | lo ballena | la balleno
the giraffe = la jirafa | el jirafa | lo jirafa | la jirafo
the shark = el tiburón | la tiburón | lo tiburón | el tiburona
// --- un or una? ---
a duck = un pato | una pato | uno pato | un pata
a hen = una gallina | un gallina | uno gallina | una gallino
a spider = una araña | un araña | uno araña | una araño
an ant = una hormiga | un hormiga | uno hormiga | una hormigo
a butterfly = una mariposa | un mariposa | uno mariposa | una mariposo
a rabbit = un conejo | una conejo | uno conejo | un coneja
a monkey = un mono | una mono | uno mono | un mona
a dolphin = un delfín | una delfín | uno delfín | un delfines
an animal = un animal | una animal | uno animal | un animales
a sheep = una oveja | un oveja | uno oveja | una ovejo
// --- more than one ---
the dogs = los perros | las perros | los perro | el perros
the cows = las vacas | los vacas | las vaca | la vacas
the pigs = los cerdos | las cerdos | los cerdo | el cerdos
the goats = las cabras | los cabras | las cabra | la cabras
the birds = los pájaros | las pájaros | los pájaro | el pájaros
the flies (the insects) = las moscas | los moscas | las mosca | la moscas
the lions = los leones | los leónes | los leons | las leones
the mice = los ratones | los ratónes | los ratons | las ratones
the sharks = los tiburones | los tiburónes | los tiburons | las tiburones
the dolphins = los delfines | los delfínes | los delfins | las delfines
the animals = los animales | los animals | las animales | los animal
the eagles = las águilas | los águilas | las águila | el águilas # in the plural it is las
some fish (more than one, alive) = unos peces | unos pezes | unas peces | unos pez
some horses = unos caballos | unas caballos | unos caballo | uno caballos
some bees = unas abejas | unos abejas | unas abeja | una abejas
some snakes = unas serpientes | unos serpientes | unas serpiente | una serpientes
some wolves = unos lobos | unas lobos | unos lobo | uno lobos
two bulls = dos toros | dos toro | los toros | doce toros
three donkeys = tres burros | tres burro | trece burros | los burros

## level-es-words-food
// --- el or la? ---
the salt = la sal | el sal | lo sal | la sala
the meat = la carne | el carne | lo carne | la carna
the tea = el té | la té | lo té | el te
the soup = la sopa | el sopa | lo sopa | la sopo
the cake = el pastel | la pastel | lo pastel | el pastela
the tomato = el tomate | la tomate | lo tomate | el tomato
the avocado = el aguacate | la aguacate | lo aguacate | el aguacato
the lemon = el limón | la limón | lo limón | el limona
the corn = el maíz | la maíz | lo maíz | el maíza
the fish (to eat) = el pescado | la pescado | lo pescado | el pescada
the ice cream = el helado | la helado | lo helado | el helada
the salad = la ensalada | el ensalada | lo ensalada | la ensalado
the food = la comida | el comida | lo comida | la comido
the dinner = la cena | el cena | lo cena | la ceno
the breakfast = el desayuno | la desayuno | lo desayuno | el desayuna
the lunch = el almuerzo | la almuerzo | lo almuerzo | el almuerza
the watermelon = la sandía | el sandía | lo sandía | la sandío
the pineapple = la piña | el piña | lo piña | la piño
// --- un or una? ---
a banana = un plátano | una plátano | uno plátano | un plátana
a strawberry = una fresa | un fresa | uno fresa | una freso
a pear = una pera | un pera | uno pera | una pero
an orange (the fruit) = una naranja | un naranja | uno naranja | una naranjo
an onion = una cebolla | un cebolla | uno cebolla | una cebollo
a carrot = una zanahoria | un zanahoria | uno zanahoria | una zanahorio
a cookie = una galleta | un galleta | uno galleta | una galleto
a chocolate = un chocolate | una chocolate | uno chocolate | un chocolata
a drink (something to drink) = una bebida | un bebida | uno bebida | una bebido
an egg = un huevo | una huevo | uno huevo | un hueva
// --- more than one ---
the eggs = los huevos | las huevos | los huevo | el huevos
the apples = las manzanas | los manzanas | las manzana | la manzanas
the potatoes = las papas | los papas | las papa | la papas
the tomatoes = los tomates | las tomates | los tomate | el tomates
the lemons = los limones | los limónes | los limons | las limones
the cakes = los pasteles | los pastels | las pasteles | los pastel
the breads / loaves = los panes | los pans | las panes | los pan
the grapes = las uvas | los uvas | las uva | la uvas
the beans = los frijoles | las frijoles | los frijols | los frijol
the cheeses = los quesos | las quesos | los queso | el quesos
the ice creams = los helados | las helados | los helado | el helados
the drinks = las bebidas | los bebidas | las bebida | la bebidas
the coffees = los cafés | los cafeses | las cafés | los café
some strawberries = unas fresas | unos fresas | unas fresa | una fresas
some bananas = unos plátanos | unas plátanos | unos plátano | uno plátanos
some oranges (the fruit) = unas naranjas | unos naranjas | unas naranja | una naranjas
some carrots = unas zanahorias | unos zanahorias | unas zanahoria | una zanahorias
some onions = unas cebollas | unos cebollas | unas cebolla | una cebollas

## level-es-words-home-school
// --- el or la? ---
the wall = la pared | el pared | lo pared | la pareda
the light = la luz | el luz | lo luz | la luza
the garden = el jardín | la jardín | lo jardín | el jardina
the clock = el reloj | la reloj | lo reloj | el reloja
the paper = el papel | la papel | lo papel | el papela
the plane = el avión | la avión | lo avión | el aviona
the train = el tren | la tren | lo tren | el trena
the roof = el techo | la techo | lo techo | el techa
the mirror = el espejo | la espejo | lo espejo | el espeja
the lamp = la lámpara | el lámpara | lo lámpara | la lámparo
the bike = la bicicleta | el bicicleta | lo bicicleta | la bicicleto
the toy = el juguete | la juguete | lo juguete | el jugueto
the eraser = el borrador | la borrador | lo borrador | el borradora
the ruler = la regla | el regla | lo regla | la reglo
the pen = la pluma | el pluma | lo pluma | la plumo
the student (m.) = el estudiante | la estudiante | lo estudiante | el estudianto
// --- un or una? ---
a teacher (f.) = una maestra | un maestra | una maestro | uno maestra
a table = una mesa | un mesa | uno mesa | una meso
a door = una puerta | un puerta | uno puerta | una puerto
a bedroom = un cuarto | una cuarto | uno cuarto | un cuarta
a notebook = un cuaderno | una cuaderno | uno cuaderno | un cuaderna
a key = una llave | un llave | uno llave | una llava
a class = una clase | un clase | uno clase | una clasa
a test / exam = un examen | una examen | uno examen | un exámenes
a train = un tren | una tren | uno tren | un trenes
// --- more than one ---
the tables = las mesas | los mesas | las mesa | la mesas
the chairs = las sillas | los sillas | las silla | la sillas
the doors = las puertas | los puertas | las puerta | la puertas
the windows = las ventanas | los ventanas | las ventana | la ventanas
the beds = las camas | los camas | las cama | la camas
the keys = las llaves | los llaves | las llave | la llaves
the walls = las paredes | los paredes | las pareds | las pared
the clocks = los relojes | los relojs | las relojes | los reloj
the papers = los papeles | los papels | las papeles | los papel
the planes = los aviones | los aviónes | los avions | las aviones
the trains = los trenes | los trens | las trenes | los tren
the gardens = los jardines | los jardínes | los jardins | las jardines
the computers = las computadoras | los computadoras | las computadora | la computadoras
the erasers = los borradores | los borradors | las borradores | los borrador
the scissors = las tijeras | los tijeras | la tijeras | las tijera
the teachers (all women) = las maestras | los maestras | las maestra | los maestros
the teachers (men and women) = los maestros | las maestras | los maestras | las maestros
the students (boys and girls) = los estudiantes | las estudiantes | los estudiante | el estudiantes
the toys = los juguetes | las juguetes | los juguete | el juguetes
some notebooks = unos cuadernos | unas cuadernos | unos cuaderno | uno cuadernos
some balls = unas pelotas | unos pelotas | unas pelota | una pelotas
some bikes = unas bicicletas | unos bicicletas | unas bicicleta | una bicicletas
some pens = unas plumas | unos plumas | unas pluma | una plumas

## level-es-words-people-body
// --- he and she ---
cousin (f.) = prima | primo | primera | hermana
neighbor (f.) = vecina | vecino | cocina | amiga
// --- more than one person ---
the boys = los niños | las niños | los niño | el niños
the girls = las niñas | los niñas | las niña | la niñas
the men = los hombres | las hombres | los hombre | el hombres
some women = unas mujeres | unos mujeres | unas mujers | una mujeres
the sisters = las hermanas | los hermanas | las hermana | la hermanas
the grandparents = los abuelos | las abuelas | los abuelas | las abuelos # grandma and grandpa
the grandmas = las abuelas | los abuelos | las abuela | la abuelas
the uncles and aunts = los tíos | las tías | los tías | las tíos
the aunts = las tías | los tías | las tía | la tías
the cousins (boys and girls) = los primos | las primas | los primas | las primos
the cousins (all girls) = las primas | los primos | las prima | la primas
the children (sons and daughters) = los hijos | las hijas | los hijas | las hijos
the daughters = las hijas | los hijas | las hija | la hijas
the neighbors (men and women) = los vecinos | las vecinas | los vecinas | las vecinos
the doctors (men and women) = los doctores | los doctors | las doctoras | los doctor
the families = las familias | los familias | las familia | la familias
the people = la gente | el gente | los gente | las gente # gente is singular in Spanish
the dads = los papás | los papas | las papás | los papá
// --- the body: el or la? ---
the nose = la nariz | el nariz | lo nariz | la nariza
the foot = el pie | la pie | lo pie | el pia
the tooth = el diente | la diente | lo diente | el diento
the heart = el corazón | la corazón | lo corazón | el corazona
the back (of the body) = la espalda | el espalda | lo espalda | la espaldo
the head = la cabeza | el cabeza | lo cabeza | la cabezo
the face = la cara | el cara | lo cara | la caro
the stomach = el estómago | la estómago | lo estómago | el estómaga
the hair = el pelo | la pelo | lo pelo | el pela
the mouth = la boca | el boca | lo boca | la boco
// --- un or una? ---
a woman = una mujer | un mujer | uno mujer | una mujera
a man = un hombre | una hombre | uno hombre | un hombra
a finger = un dedo | una dedo | uno dedo | un deda
a leg = una pierna | un pierna | uno pierna | una pierno
an arm = un brazo | una brazo | uno brazo | un braza
a family = una familia | un familia | uno familia | una familio
// --- the body: more than one ---
the eyes = los ojos | las ojos | los ojo | el ojos
the ears = las orejas | los orejas | las oreja | la orejas
the teeth = los dientes | las dientes | los diente | el dientes
the fingers = los dedos | las dedos | los dedo | el dedos
the arms = los brazos | las brazos | los brazo | el brazos
the legs = las piernas | los piernas | las pierna | la piernas
the feet = los pies | los pieses | las pies | los pie
the noses = las narices | las narizes | los narices | las nariz
the hearts = los corazones | los corazónes | los corazons | las corazones
the heads = las cabezas | los cabezas | las cabeza | la cabezas

## level-es-words-clothes-colors
// --- colors agree with the clothes ---
a red shirt = una camisa roja | una camisa rojo | un camisa roja | una roja camisa
a red dress = un vestido rojo | un vestido roja | una vestido rojo | un rojo vestido
the red shoes = los zapatos rojos | los zapatos rojo | las zapatos rojas | los zapatos rojas
the red skirts = las faldas rojas | las faldas rojos | los faldas rojos | las faldas roja
a white T-shirt = una camiseta blanca | una camiseta blanco | un camiseta blanca | una blanca camiseta
the white socks = los calcetines blancos | los calcetines blanco | las calcetines blancas | los calcetines blancas
a black hat = un sombrero negro | un sombrero negra | una sombrero negro | un negro sombrero
a black cap = una gorra negra | una gorra negro | un gorra negra | una negra gorra
the black pants = los pantalones negros | los pantalones negro | las pantalones negras | los pantalones negras
the yellow towel = la toalla amarilla | la toalla amarillo | el toalla amarilla | la amarilla toalla
the yellow towels = las toallas amarillas | las toallas amarillos | los toallas amarillos | las toallas amarilla
a yellow umbrella = un paraguas amarillo | una paraguas amarilla | un paraguas amarilla | un paragua amarillo
the blue coat = el abrigo azul | el abrigo azula | la abrigo azul | el azul abrigo
the blue coats = los abrigos azules | los abrigos azul | los abrigos azuls | las abrigos azules
a green skirt = una falda verde | una falda verda | un falda verde | una verde falda
the green caps = las gorras verdes | las gorras verde | los gorras verdes | las gorras verdas
a gray belt = un cinturón gris | un cinturón griso | una cinturón gris | un gris cinturón
the gray belts = los cinturones grises | los cinturónes grises | los cinturones gris | las cinturones grises
the brown skirt = la falda café | la falda cafea | el falda café | la café falda
a pink dress = un vestido rosado | un vestido rosada | una vestido rosado | un rosado vestido
a pink T-shirt = una camiseta rosada | una camiseta rosado | un camiseta rosada | una rosada camiseta
the purple socks = los calcetines morados | los calcetines morado | los calcetines moradas | las calcetines morados
a purple ring = un anillo morado | un anillo morada | una anillo morado | un morado anillo
an orange cap (the color) = una gorra anaranjada | una gorra anaranjado | un gorra anaranjada | una anaranjada gorra
the orange sneakers (the color) = los tenis anaranjados | los tenis anaranjado | las tenis anaranjadas | los tenis anaranjadas
// --- el or la? ---
the dress = el vestido | la vestido | lo vestido | el vestida
the umbrella = el paraguas | la paraguas | el paragua | los paragua # the same in the plural
the swimsuit = el traje de baño | la traje de baño | el traje de baña | el traja de baño
the necklace = el collar | la collar | lo collar | el collara
the color = el color | la color | lo color | el colora
the belt = el cinturón | la cinturón | lo cinturón | el cinturona
the coat = el abrigo | la abrigo | lo abrigo | el abriga
the clothes = la ropa | el ropa | los ropa | las ropa # ropa is singular in Spanish
// --- one and more than one ---
a sock = un calcetín | una calcetín | un calcetines | uno calcetín
a shoe = un zapato | una zapato | uno zapato | un zapata
the umbrellas = los paraguas | los paraguases | las paraguas | los paragua
the swimsuits = los trajes de baño | los traje de baño | los trajes de baños | las trajes de baño
the necklaces = los collares | los collars | las collares | los collar
the watches = los relojes | los relojs | las relojes | los reloj
the colors = los colores | los colors | las colores | los color
the shirts = las camisas | los camisas | las camisa | la camisas
the dresses = los vestidos | las vestidos | los vestido | el vestidos
the hats = los sombreros | las sombreros | los sombrero | el sombreros
the rings = los anillos | las anillos | los anillo | el anillos

## level-es-words-actions
I eat = como | come | comes | comemos # comer
she drinks = bebe | bebo | bebes | beben # beber
we run = corremos | corren | corro | corre # correr
they walk = caminan | caminamos | camina | caminas # caminar
I speak = hablo | habla | hablas | hablan # hablar
you (informal) sing = cantas | canta | canto | cantan # cantar
we dance = bailamos | bailan | bailo | baila # bailar
I sleep = duermo | dormo | duerme | dormimos # dormir
we sleep = dormimos | duermimos | duermen | duermo # dormir
he reads = lee | leo | lees | leen # leer
they write = escriben | escribimos | escribe | escribes # escribir
you all listen = escuchan | escuchamos | escuchas | escucha # escuchar
I see = veo | vo | ve | ves # ver
they see = ven | van | ve | vemos # ver
I hear = oigo | oyo | oye | oímos # oír
she hears = oye | oie | oigo | oyen # oír
I play (a game) = juego | jugo | juega | jugamos # jugar
we play (a game) = jugamos | juegamos | juegan | juego # jugar
she plays (the guitar) = toca | toco | tocas | tocan # tocar
you (formal) work = trabaja | trabajas | trabajan | trabajo # trabajar
they study = estudian | estudiamos | estudia | estudias # estudiar
I learn = aprendo | aprende | aprendes | aprenden # aprender
she teaches = enseña | enseño | enseñas | enseñan # enseñar
we open = abrimos | abremos | abren | abro # abrir
I close = cierro | cerro | cierra | cerramos # cerrar
you (informal) buy = compras | compra | compro | compran # comprar
they sell = venden | vendemos | vende | vendes # vender
I go = voy | vo | va | vas # ir
they go = van | ven | va | vamos # ir
I come = vengo | veno | viene | venimos # venir
she comes = viene | vene | vengo | vienen # venir
I live = vivo | vive | vives | vivimos # vivir
he cooks = cocina | cocino | cocinas | cocinan # cocinar
we wash = lavamos | lavan | lavo | lava # lavar
she cries = llora | lloro | lloras | lloran # llorar
I laugh = río | reo | ríe | reímos # reír
they laugh = ríen | reen | ríe | reímos # reír
I call = llamo | llama | llamas | llaman # llamar
you (informal) arrive = llegas | llega | llego | llegan # llegar
they swim = nadan | nadamos | nada | nadas # nadar
he flies = vuela | vola | vuelo | vuelan # volar
you all jump = saltan | saltamos | saltas | salta # saltar
I want = quiero | quero | quiere | queremos # querer
they want = quieren | queren | quiere | queremos # querer
I help = ayudo | ayuda | ayudas | ayudan # ayudar
we look for = buscamos | buscan | busco | busca # buscar
she finds = encuentra | encontra | encuentro | encuentran # encontrar
they win = ganan | ganamos | gana | ganas # ganar
I lose = pierdo | perdo | pierde | perdemos # perder
you (formal) travel = viaja | viajas | viajan | viajo # viajar

## level-es-words-describing
// --- big, small, tall ---
a big house = una casa grande | una casa granda | un casa grande | una casa grandes
the big houses = las casas grandes | las casas grande | las casas grandas | los casas grandes
a small house = una casa pequeña | una casa pequeño | un casa pequeña | una casa pequeñas
the small dogs = los perros pequeños | los perros pequeño | los perros pequeñas | las perros pequeños
the small girls = las niñas pequeñas | las niñas pequeños | las niñas pequeña | los niñas pequeñas
a tall woman = una mujer alta | una mujer alto | un mujer alta | una mujer altas
the tall boys = los niños altos | los niños alto | los niños altas | las niños altos
a short man (not tall) = un hombre bajo | un hombre baja | una hombre bajo | un hombre bajos
a long table = una mesa larga | una mesa largo | un mesa larga | una mesa largas
the long pencils = los lápices largos | los lápices largo | los lápices largas | los lápiz largos
// --- new, old, good, bad ---
a new bike = una bicicleta nueva | una bicicleta nuevo | un bicicleta nueva | una bicicleta nuevas
the new books = los libros nuevos | los libros nuevo | los libros nuevas | las libros nuevos
the old houses (not new) = las casas viejas | las casas viejos | las casas vieja | los casas viejas
the young teacher (f.) = la maestra joven | la maestra jovena | el maestra joven | la maestra jóvenes
the young men = los hombres jóvenes | los hombres joven | los hombres jovenes | los hombres jóvenos
the bad dogs = los perros malos | los perros malo | los perros malas | las perros malos
a bad night = una noche mala | una noche malo | un noche mala | una noche malas
// --- happy, sad, pretty ---
the happy girls = las niñas felices | las niñas felizes | las niñas feliz | las niñas felizas
the happy boys = los niños felices | los niños felizes | los niños feliz | los niños felizos
the sad girls = las niñas tristes | las niñas triste | las niñas tristas | los niñas tristes
a pretty flower = una flor bonita | una flor bonito | un flor bonita | una flor bonitas
the pretty dresses = los vestidos bonitos | los vestidos bonito | los vestidos bonitas | las vestidos bonitos
an ugly hat = un sombrero feo | un sombrero fea | una sombrero feo | un sombrero feos
// --- hot, cold, fast, slow ---
the hot soup = la sopa caliente | la sopa calienta | el sopa caliente | la sopa calientes
the cold drinks = las bebidas frías | las bebidas fríos | las bebidas fría | los bebidas frías
a fast train = un tren rápido | un tren rápida | una tren rápido | un tren rápidos
the fast horses = los caballos rápidos | los caballos rápido | los caballos rápidas | las caballos rápidos
a slow turtle = una tortuga lenta | una tortuga lento | un tortuga lenta | una tortuga lentas
// --- easy, expensive, clean ---
the easy homework = la tarea fácil | la tarea fácila | el tarea fácil | la tarea fáciles
the easy tests = los exámenes fáciles | los exámenes fácil | los exámenes fácils | los examen fáciles
the difficult classes = las clases difíciles | las clases difícil | las clases difícilas | los clases difíciles
an expensive bike = una bicicleta cara | una bicicleta caro | un bicicleta cara | una bicicleta caras
the cheap shoes = los zapatos baratos | los zapatos barato | los zapatos baratas | las zapatos baratos
a clean kitchen = una cocina limpia | una cocina limpio | un cocina limpia | una cocina limpias
the dirty hands = las manos sucias | las manos sucios | los manos sucios | las manos sucia
a full backpack = una mochila llena | una mochila lleno | un mochila llena | una mochila llenas
the empty houses = las casas vacías | las casas vacíos | las casas vacía | los casas vacías
// --- people ---
a rich woman = una mujer rica | una mujer rico | un mujer rica | una mujer ricas
the poor families = las familias pobres | las familias pobre | las familias pobras | los familias pobres
the strong men = los hombres fuertes | los hombres fuerte | los hombres fuertos | las hombres fuertes
the tired girl = la niña cansada | la niña cansado | el niña cansada | la niña cansadas
the tired boys = los niños cansados | los niños cansado | los niños cansadas | las niños cansados
the angry teacher (f.) = la maestra enojada | la maestra enojado | el maestra enojada | la maestra enojadas
the sick cats = los gatos enfermos | los gatos enfermo | los gatos enfermas | las gatos enfermos
a funny book = un libro divertido | un libro divertida | una libro divertido | un libro divertidos
the boring classes = las clases aburridas | las clases aburridos | las clases aburrida | los clases aburridas
a nice / friendly girl = una niña simpática | una niña simpático | un niña simpática | una niña simpáticas
// --- a lot, a little ---
a lot of milk = mucha leche | mucho leche | muy leche | muchas leche
a lot of books = muchos libros | muchas libros | mucho libros | muy libros
a lot of apples = muchas manzanas | muchos manzanas | mucha manzanas | muy manzanas

## level-es-words-town
// --- el or la? ---
the street = la calle | el calle | lo calle | la calla
the bridge = el puente | la puente | lo puente | el puenta
the fountain = la fuente | el fuente | lo fuente | la fuenta
the station (train or bus) = la estación | el estación | lo estación | la estaciona
the building = el edificio | la edificio | lo edificio | el edificia
the park = el parque | la parque | lo parque | el parqua
the movie theater = el cine | la cine | lo cine | el cina
the restaurant = el restaurante | la restaurante | lo restaurante | el restauranta
the hospital = el hospital | la hospital | lo hospital | el hospitala
the hotel = el hotel | la hotel | lo hotel | el hotela
the church = la iglesia | el iglesia | lo iglesia | la iglesio
the traffic light = el semáforo | la semáforo | lo semáforo | el semáfora
the store = la tienda | el tienda | lo tienda | la tiendo
the swimming pool = la piscina | el piscina | lo piscina | la piscino
the corner (of a street) = la esquina | el esquina | lo esquina | la esquino
the mall = el centro comercial | la centro comercial | el centro comerciala | el centra comercial
the port / harbor = el puerto | la puerto | lo puerto | el puerta
// --- un or una? ---
a bank (for money) = un banco | una banco | uno banco | un banca
a museum = un museo | una museo | uno museo | un musea
a square (in town) = una plaza | un plaza | uno plaza | una plazo
a library (to borrow books) = una biblioteca | un biblioteca | uno biblioteca | una biblioteco
a bakery = una panadería | un panadería | uno panadería | una panaderío
an office = una oficina | un oficina | uno oficina | una oficino
a factory = una fábrica | un fábrica | uno fábrica | una fábrico
a gym = un gimnasio | una gimnasio | uno gimnasio | un gimnasia
a zoo = un zoológico | una zoológico | uno zoológico | un zoológica
an airport = un aeropuerto | una aeropuerto | uno aeropuerto | un aeropuerta
a bus stop = una parada | un parada | uno parada | una parado
a town / village = un pueblo | una pueblo | uno pueblo | un puebla
// --- more than one ---
the streets = las calles | los calles | las calle | la calles
the towns / villages = los pueblos | las pueblos | los pueblo | el pueblos
the bridges = los puentes | las puentes | los puente | el puentes
the buildings = los edificios | las edificios | los edificio | el edificios
the stores = las tiendas | los tiendas | las tienda | la tiendas
the stations (train or bus) = las estaciones | las estaciónes | las estacions | los estaciones
the hospitals = los hospitales | los hospitals | las hospitales | los hospital
the hotels = los hoteles | los hotels | las hoteles | los hotel
the restaurants = los restaurantes | las restaurantes | los restaurante | el restaurantes
the parks = los parques | las parques | los parque | el parques
the avenues = las avenidas | los avenidas | las avenida | la avenidas
the malls = los centros comerciales | los centros comercial | los centro comerciales | las centros comerciales
the gas stations = las gasolineras | los gasolineras | las gasolinera | la gasolineras
the parking lots = los estacionamientos | las estacionamientos | los estacionamiento | el estacionamientos
the roads / highways = las carreteras | los carreteras | las carretera | la carreteras
some markets = unos mercados | unas mercados | unos mercado | uno mercados
some bookstores = unas librerías | unos librerías | unas librería | una librerías
some churches = unas iglesias | unos iglesias | unas iglesia | una iglesias
some museums = unos museos | unas museos | unos museo | uno museos

## level-es-words-nature
// --- el or la? ---
the cloud = la nube | el nube | lo nube | la nuba
the snow (noun) = la nieve | el nieve | lo nieve | la nieva
the air = el aire | la aire | lo aire | el aira
the forest = el bosque | la bosque | lo bosque | el bosqua
the sun = el sol | la sol | lo sol | el sola
the moon = la luna | el luna | lo luna | la luno
the volcano = el volcán | la volcán | lo volcán | el volcana
the storm = la tormenta | el tormenta | lo tormenta | la tormento
the rainbow = el arcoíris | la arcoíris | lo arcoíris | el arcoíri
the rain (noun) = la lluvia | el lluvia | lo lluvia | la lluvio
the fog = la niebla | el niebla | lo niebla | la nieblo
the desert = el desierto | la desierto | lo desierto | el desierta
the ocean = el océano | la océano | lo océano | el océana
the world = el mundo | la mundo | lo mundo | el munda
the sand = la arena | el arena | lo arena | la areno
the island = la isla | el isla | lo isla | la islo
the ice = el hielo | la hielo | lo hielo | el hiela
the fire = el fuego | la fuego | lo fuego | el fuega
// --- un or una? ---
a leaf (of a tree) = una hoja | un hoja | uno hoja | una hojo
a star = una estrella | un estrella | uno estrella | una estrello
a mountain = una montaña | un montaña | uno montaña | una montaño
a river = un río | una río | uno río | un ría
a lake = un lago | una lago | uno lago | un laga
a stone = una piedra | un piedra | uno piedra | una piedro
a beach = una playa | un playa | uno playa | una playo
a wave (of the sea) = una ola | un ola | uno ola | una olo
a plant = una planta | un planta | uno planta | una planto
// --- more than one ---
the leaves (of a tree) = las hojas | los hojas | las hoja | la hojas
the plants = las plantas | los plantas | las planta | la plantas
the branches (of a tree) = las ramas | los ramas | las rama | la ramas
the mountains = las montañas | los montañas | las montaña | la montañas
the rivers = los ríos | las ríos | los río | el ríos
the lakes = los lagos | las lagos | los lago | el lagos
the seas = los mares | los mars | los mar | el mares
the stars = las estrellas | los estrellas | las estrella | la estrellas
the clouds = las nubes | los nubes | las nube | la nubes
the volcanoes = los volcanes | los volcánes | los volcans | las volcanes
the storms = las tormentas | los tormentas | las tormenta | la tormentas
the stones = las piedras | los piedras | las piedra | la piedras
the islands = las islas | los islas | las isla | la islas
the waves (of the sea) = las olas | los olas | las ola | la olas
the forests = los bosques | las bosques | los bosque | el bosques
the hills = las colinas | los colinas | las colina | la colinas
the rainbows = los arcoíris | los arcoírises | las arcoíris | los arcoíri # the same in the plural
the lightning bolts = los rayos | las rayos | los rayo | el rayos
some clouds = unas nubes | unos nubes | unas nube | una nubes
some caves = unas cuevas | unos cuevas | unas cueva | una cuevas
some deserts = unos desiertos | unas desiertos | unos desierto | uno desiertos

## level-es-words-house
// --- el or la? ---
the sofa / couch = el sofá | la sofá | lo sofá | el sofa
the armchair = el sillón | la sillón | lo sillón | el sillona
the balcony = el balcón | la balcón | lo balcón | el balcona
the garage = el garaje | la garaje | lo garaje | el garaja
the shelf = el estante | la estante | lo estante | el estanta
the doorbell = el timbre | la timbre | lo timbre | el timbra
the soap = el jabón | la jabón | lo jabón | el jabona
the microwave = el microondas | la microondas | el microonda | los microonda # the same in the plural
the fridge = el refrigerador | la refrigerador | lo refrigerador | el refrigeradora
the fork = el tenedor | la tenedor | lo tenedor | el tenedora
the dining room = el comedor | la comedor | lo comedor | el comedora
the living room = la sala | el sala | lo sala | la salo
the stove = la estufa | el estufa | lo estufa | la estufo
the trash = la basura | el basura | lo basura | la basuro
the toothbrush = el cepillo de dientes | la cepillo de dientes | el cepillo de diente | el cepilla de dientes
the apartment = el departamento | la departamento | lo departamento | el departamenta
the furniture = los muebles | las muebles | el muebles | los mueble # plural in Spanish
// --- un or una? ---
a pillow = una almohada | un almohada | uno almohada | una almohado
a rug / carpet = una alfombra | un alfombra | uno alfombra | una alfombro
a picture (on the wall) = un cuadro | una cuadro | uno cuadro | un cuadra
a plate = un plato | una plato | uno plato | un plata
a glass (for drinking) = un vaso | una vaso | uno vaso | un vasa
a cup / mug = una taza | un taza | uno taza | una tazo
a spoon = una cuchara | un cuchara | uno cuchara | una cucharo
a knife = un cuchillo | una cuchillo | uno cuchillo | un cuchilla
a pot (for cooking) = una olla | un olla | uno olla | una ollo
a box = una caja | un caja | uno caja | una cajo
a drawer = un cajón | una cajón | uno cajón | un cajones
a fan (for air) = un ventilador | una ventilador | uno ventilador | un ventiladores
// --- more than one ---
the plates = los platos | las platos | los plato | el platos
the glasses (for drinking) = los vasos | las vasos | los vaso | el vasos
the cups / mugs = las tazas | los tazas | las taza | la tazas
the spoons = las cucharas | los cucharas | las cuchara | la cucharas
the knives = los cuchillos | las cuchillos | los cuchillo | el cuchillos
the forks = los tenedores | los tenedors | las tenedores | los tenedor
the armchairs = los sillones | los sillónes | los sillons | las sillones
the drawers = los cajones | los cajónes | los cajons | las cajones
the balconies = los balcones | los balcónes | los balcons | las balcones
the sofas / couches = los sofás | los sofaes | las sofás | los sofá
frying pans = sartenes | sarténes | sartens | sartenas
the soaps = los jabones | los jabónes | los jabons | las jabones
the elevators = los elevadores | los elevadors | las elevadores | los elevador
the curtains = las cortinas | los cortinas | las cortina | la cortinas
the boxes = las cajas | los cajas | las caja | la cajas
the pillows = las almohadas | los almohadas | las almohada | la almohadas
the microwaves = los microondas | los microondases | las microondas | los microonda
the trash cans = los basureros | las basureros | los basurero | el basureros
the toothbrushes = los cepillos de dientes | los cepillo de dientes | las cepillos de dientes | los cepillos de diente
some shelves = unos estantes | unas estantes | unos estante | uno estantes
some blankets = unas cobijas | unos cobijas | unas cobija | una cobijas

## level-es-words-time
// --- el or la? ---
the hour = la hora | el hora | lo hora | la horo
the month = el mes | la mes | lo mes | el mesa
the week = la semana | el semana | lo semana | la semano
the year = el año | la año | lo año | el aña
the afternoon = la tarde | el tarde | lo tarde | la tarda
the date (day and month) = la fecha | el fecha | lo fecha | la fecho
the birthday = el cumpleaños | la cumpleaños | el cumpleaño | los cumpleaño # the same in the plural
the weekend = el fin de semana | la fin de semana | el fin de semanas | el fin del semana
the vacation = las vacaciones | los vacaciones | la vacaciones | las vacación # plural in Spanish
the alarm clock = el despertador | la despertador | lo despertador | el despertadora
the century = el siglo | la siglo | lo siglo | el sigla
// --- un or una? ---
a minute = un minuto | una minuto | uno minuto | un minuta
a second (of time) = un segundo | una segundo | uno segundo | un segunda
an hour = una hora | un hora | uno hora | una horas
a week = una semana | un semana | uno semana | una semanas
a month = un mes | una mes | uno mes | un meses
a year = un año | una año | uno año | un años
a party = una fiesta | un fiesta | uno fiesta | una fiesto
a nap = una siesta | un siesta | uno siesta | una siesto
// --- more than one ---
the hours = las horas | los horas | las hora | la horas
the minutes = los minutos | las minutos | los minuto | el minutos
the weeks = las semanas | los semanas | las semana | la semanas
the months = los meses | los mes | las meses | los mesas
the years = los años | las años | los año | el años
the nights = las noches | los noches | las noche | la noches
the weekends = los fines de semana | los fin de semana | los fines de semanas | las fines de semana
the birthdays = los cumpleaños | los cumpleañoses | las cumpleaños | los cumpleaño
the parties = las fiestas | los fiestas | las fiesta | la fiestas
the alarm clocks = los despertadores | los despertadors | las despertadores | los despertador
two hours = dos horas | dos hora | doce horas | los horas
three months = tres meses | tres mes | trece meses | tres mesas
ten minutes = diez minutos | diez minuto | dos minutos | diez minutas
five years = cinco años | cinco año | quince años | cinco añas
an hour and a half = una hora y media | una hora y medio | un hora y media | una hora y mitad
// --- this, every, last ---
this morning = esta mañana | este mañana | esa mañana | esta manzana
this afternoon = esta tarde | este tarde | esta tardes | estas tarde
this week = esta semana | este semana | esta semanas | estas semana
this month = este mes | esta mes | este meses | estos mes
this year = este año | esta año | este años | estos año
this weekend = este fin de semana | esta fin de semana | este fin de semanas | estos fin de semana
every day = todos los días | todas las días | todo los días | todos los día
every week = todas las semanas | todos los semanas | toda las semanas | todas las semana
every year = todos los años | todas las años | todo los años | todos los año
every night = todas las noches | todos los noches | toda las noches | todas las noche
last week = la semana pasada | el semana pasado | la semana pasado | la semana pesada
last year = el año pasado | la año pasada | el año pasada | el año pesado
last month = el mes pasado | la mes pasada | el mes pasada | el mes pesado

## level-es-words-travel
// --- el or la? ---
the motorcycle = la moto | el moto | lo moto | la mota # short for la motocicleta
the bus = el autobús | la autobús | lo autobús | el autobus
the taxi = el taxi | la taxi | lo taxi | el taxa
the trip = el viaje | la viaje | lo viaje | el viaja
the luggage = el equipaje | la equipaje | lo equipaje | el equipaja
the passport = el pasaporte | la pasaporte | lo pasaporte | el pasaporta
the flight = el vuelo | la vuelo | lo vuelo | el vuela
the reservation = la reservación | el reservación | lo reservación | la reservaciona
the room (in a hotel) = la habitación | el habitación | lo habitación | la habitaciona
the postcard = la postal | el postal | lo postal | la postala
the tire = la llanta | el llanta | lo llanta | la llanto
the subway = el metro | la metro | lo metro | el metra
the traffic = el tráfico | la tráfico | lo tráfico | el tráfica
the money = el dinero | la dinero | lo dinero | el dinera
the truck (big, for cargo) = el camión | la camión | lo camión | el camiona
the north = el norte | la norte | lo norte | el norta
// --- he and she ---
driver (f.) = conductora | conductor | conductores | conducta
passenger (f.) = pasajera | pasajero | pasaje | pasajeras
the tourist (m.) = el turista | el turisto | la turista | lo turista
the tourist (f.) = la turista | la turisto | el turista | lo turista
the guide (m.) (tour guide) = el guía | el guío | la guía | lo guía
the guide (f.) (tour guide) = la guía | la guío | el guía | lo guía
// --- un or una? ---
a boat = un barco | una barco | uno barco | un barca
a ticket = un boleto | una boleto | uno boleto | un boleta
a suitcase = una maleta | un maleta | uno maleta | una maleto
a seat = un asiento | una asiento | uno asiento | un asienta
a camera = una cámara | un cámara | uno cámara | una cámaro
a line (of people waiting) = una fila | un fila | uno fila | una filo
a wheel = una rueda | un rueda | uno rueda | una ruedo
a driver's license = una licencia | un licencia | uno licencia | una licencio
// --- more than one ---
the buses = los autobuses | los autobúses | los autobús | las autobuses
the trucks (big, for cargo) = los camiones | los camiónes | los camions | las camiones
the motorcycles = las motos | los motos | las moto | la motos
the taxis = los taxis | los taxies | las taxis | los taxi
the trips = los viajes | las viajes | los viaje | el viajes
the tickets = los boletos | las boletos | los boleto | el boletos
the suitcases = las maletas | los maletas | las maleta | la maletas
the passengers (men and women) = los pasajeros | las pasajeras | los pasajeras | las pasajeros
the tourists (all women) = las turistas | los turistas | las turista | la turistas
the reservations = las reservaciones | las reservaciónes | las reservacions | los reservaciones
the rooms (in a hotel) = las habitaciones | las habitaciónes | las habitacions | los habitaciones
the postcards = las postales | las postals | los postales | las postal
the drivers (men and women) = los conductores | los conductors | las conductoras | los conductor
the wheels = las ruedas | los ruedas | las rueda | la ruedas
the arrivals = las llegadas | los llegadas | las llegada | los llegados
the departures = las salidas | los salidas | las salida | los salidos
// --- directions ---
to the left = a la izquierda | al izquierda | a la izquierdo | a el izquierda
to the right = a la derecha | al derecho | a la derecho | al derecha

## level-es-words-hobbies-jobs
// --- he and she ---
player (f.) = jugadora | jugador | jugadoras | jugada
nurse (m.) = enfermero | enfermera | enfermo | enfermeros
vet (f.) = veterinaria | veterinario | veterana | veterinarias
cook (f.) = cocinera | cocinero | cocina | cocineras
waiter = mesero | mesera | mesa | meseros
baker (f.) = panadera | panadero | panadería | panaderas
farmer (f.) = granjera | granjero | granja | granjeras
lawyer (m.) = abogado | abogada | aguacate | abogados
engineer (f.) = ingeniera | ingeniero | ingeniería | ingenieras
mechanic (f.) = mecánica | mecánico | médica | máquina
salesperson (f.) = vendedora | vendedor | vendedores | vendida
boss (m.) = jefe | jefa | jefes | jefo
writer (m.) = escritor | escritora | escritorio | escritores
painter (f.) = pintora | pintor | pintura | pintoras
the dentist (m.) = el dentista | el dentisto | la dentista | lo dentista
the dentist (f.) = la dentista | la dentisto | el dentista | lo dentista
the journalist (m.) = el periodista | el periodisto | la periodista | lo periodista
the artist (f.) = la artista | el artista | la artisto | lo artista
the artist (m.) = el artista | el artisto | la artista | lo artista
// --- el or la? ---
the art = el arte | la arte | lo arte | el arta
the sport = el deporte | la deporte | lo deporte | el deporta
the dance (noun) = el baile | la baile | lo baile | el baila
the swimming = la natación | el natación | lo natación | la nataciona
the music = la música | el música | lo música | la músico
// --- more than one ---
the players (men and women) = los jugadores | los jugadors | las jugadoras | los jugador
the players (all women) = las jugadoras | los jugadores | las jugadora | las jugadores
the actors = los actores | los actors | las actores | los actor
the actresses = las actrices | las actrizes | los actrices | las actriz
the doctors (all women) = las doctoras | los doctores | las doctora | las doctores
the nurses (all women) = las enfermeras | los enfermeros | las enfermera | la enfermeras
the cooks (men and women) = los cocineros | las cocineras | los cocineras | las cocineros
the engineers (men and women) = los ingenieros | las ingenieras | los ingenieras | las ingenieros
the writers (men and women) = los escritores | los escritors | las escritoras | los escritor
the painters (men and women) = los pintores | los pintors | las pintoras | los pintor
the salespeople (men and women) = los vendedores | los vendedors | las vendedoras | los vendedor
the journalists (all women) = las periodistas | los periodistas | las periodista | la periodistas
the musicians (men and women) = los músicos | las músicas | los músico | el músicos
the teams = los equipos | las equipos | los equipo | el equipos
the sports = los deportes | las deportes | los deporte | el deportes
the goals (in soccer) = los goles | los gols | las goles | los gol
the matches (soccer games) = los partidos | las partidos | los partido | el partidos
the races (running) = las carreras | los carreras | las carrera | la carreras
the movies = las películas | los películas | las película | la películas
the video games = los videojuegos | las videojuegos | los videojuego | el videojuegos
the guitars = las guitarras | los guitarras | las guitarra | la guitarras
the pianos = los pianos | las pianos | los piano | el pianos
the dances (noun) = los bailes | las bailes | los baile | el bailes
the drawings = los dibujos | las dibujos | los dibujo | el dibujos
the paintings = las pinturas | los pinturas | las pintura | la pinturas

## level-es-words-more-actions
// --- everyday verbs ---
I have = tengo | teno | tiene | tenemos # tener
I do / I make = hago | haco | hace | hacemos # hacer
I can = puedo | podo | puede | podemos # poder
I say = digo | dico | dice | decimos # decir
I give = doy | do | da | das # dar
I put = pongo | pono | pone | ponemos # poner
I bring = traigo | trao | trae | traemos # traer
she carries = lleva | llevo | llevas | llevan # llevar
we take (the bus) = tomamos | toman | tomo | toma # tomar
they wait = esperan | esperamos | espera | esperas # esperar
I start = empiezo | empezo | empieza | empezamos # empezar
we start = empezamos | empiezamos | empiezan | empiezo # empezar
you (informal) finish = terminas | termina | termino | terminan # terminar
he uses = usa | uso | usas | usan # usar
I need = necesito | necesita | necesitas | necesitan # necesitar
they change = cambian | cambiamos | cambia | cambias # cambiar
// --- coming and going ---
I go out = salgo | salo | sale | salimos # salir
she goes out = sale | salgo | sales | salen # salir
we go in = entramos | entran | entro | entra # entrar
you all go up = suben | subimos | subes | sube # subir
I go down = bajo | baja | bajas | bajan # bajar
I come back = vuelvo | volvo | vuelve | volvemos # volver
she drives = maneja | manejo | manejas | manejan # manejar
we visit = visitamos | visitan | visito | visita # visitar
you (informal) invite = invitas | invita | invito | invitan # invitar
// --- thinking and talking ---
I think = pienso | penso | piensa | pensamos # pensar
you all think = piensan | pensan | piensa | pensamos # pensar
I know (a fact) = sé | sabo | sabe | se # saber
they know (a fact) = saben | conocen | sabe | sabemos # saber
I know (a person) = conozco | conoco | conoce | sé # conocer
I understand = entiendo | entendo | entiende | entendemos # entender
we understand = entendemos | entiendemos | entienden | entiendo # entender
they believe = creen | creemos | cree | crees # creer
I remember = recuerdo | recordo | recuerda | recordamos # recordar
she forgets = olvida | olvido | olvidas | olvidan # olvidar
you (formal) ask (a question) = pregunta | preguntas | preguntan | pregunto # preguntar
I ask for = pido | pide | pedimos | piden # pedir
she asks for = pide | pede | pido | piden # pedir
we ask for = pedimos | pidimos | piden | pido # pedir
they answer = contestan | contestamos | contesta | contestas # contestar
// --- at home and in stores ---
I clean = limpio | limpia | limpias | limpian # limpiar
we pay = pagamos | pagan | pago | paga # pagar
you (informal) spend (money) = gastas | gasta | gasto | gastan # gastar
I try / I taste = pruebo | probo | prueba | probamos # probar
he sends = manda | mando | mandas | mandan # mandar
they rest = descansan | descansamos | descansa | descansas # descansar
I turn on (the light) = prendo | prende | prendes | prenden # prender
she turns off = apaga | apago | apagas | apagan # apagar
you all break = rompen | rompemos | rompes | rompe # romper
we draw = dibujamos | dibujan | dibujo | dibuja # dibujar

## level-es-words-short-phrases
// --- two words ---
my houses = mis casas | mi casas | mis casa | me casas
my brothers = mis hermanos | mi hermanos | mis hermano | me hermanos
my sister = mi hermana | mi hermano | mis hermana | me hermana
my friends (all girls) = mis amigas | mi amigas | mis amigos | me amigas
my friends (boys and girls) = mis amigos | mi amigos | mis amigas | me amigos
two houses = dos casas | dos casa | las casas | doce casas
a lot of soup = mucha sopa | mucho sopa | muy sopa | muchas sopa
a lot of friends (all girls) = muchas amigas | muchos amigas | mucha amigas | muy amigas
a lot of dogs = muchos perros | muchas perros | mucho perros | muy perros
very big (more than one) = muy grandes | mucho grandes | muy grande | muchos grandes
hot soup = sopa caliente | caliente sopa | sopa calienta | sopa calor
// --- the / a + word + color ---
the white cats = los gatos blancos | las gatos blancas | los gatos blanco | los blancos gatos
the white house = la casa blanca | la casa blanco | el casa blanca | la blanca casa
the red apples = las manzanas rojas | los manzanas rojos | las manzanas rojos | las rojas manzanas
some black horses = unos caballos negros | unas caballos negras | unos caballos negro | unos negros caballos
the yellow houses = las casas amarillas | las casas amarillos | los casas amarillos | las casas amarilla
the green shirts = las camisas verdes | los camisas verdes | las camisas verde | las camisas verdas
the red balls = las pelotas rojas | los pelotas rojos | las pelotas rojos | las pelotas roja
a black shoe = un zapato negro | una zapato negra | un zapato negra | un negro zapato
the white dog = el perro blanco | la perro blanca | el perro blanca | el blanco perro
a red flower = una flor roja | un flor rojo | una flor rojo | una roja flor
the white eagle = el águila blanca | el águila blanco | la águila blanca | los águila blanca # águila uses el but is feminine
// --- the / a + word + describing word ---
the big dogs = los perros grandes | los perros grande | las perros grandes | los perro grandes
the big cities = las ciudades grandes | los ciudades grandes | las ciudades grande | las ciudads grandes
the tall men = los hombres altos | las hombres altas | los hombres alto | los hombre altos
a happy boy = un niño feliz | una niño feliz | un niño felices | un niño fácil
the sad boys = los niños tristes | las niños tristes | los niños triste | los niño tristes
the old cars = los carros viejos | las carros viejas | los carros viejo | los carros viejas
the new schools = las escuelas nuevas | los escuelas nuevos | las escuelas nuevos | las escuelas nueva
the fast cars = los carros rápidos | los carros rápido | los carros rápidas | las carros rápidos
an expensive house = una casa cara | un casa caro | una casa caro | una casa caras
the long streets = las calles largas | los calles largos | las calles largos | las calles larga
the dirty shoes = los zapatos sucios | las zapatos sucias | los zapatos sucio | los zapatos sucias
the empty glasses = los vasos vacíos | las vasos vacías | los vasos vacío | los vasos vacías
the cold nights = las noches frías | los noches fríos | las noches fríos | las noches fría
a big tree = un árbol grande | una árbol grande | un árbol grandes | un árboles grande
// --- three words ---
some very good books = unos libros muy buenos | unos libros mucho buenos | unos libros muy bueno | unas libros muy buenas
a very good song = una canción muy buena | una canción muy bueno | un canción muy bueno | una canción mucho buena
my new house = mi casa nueva | mi casa nuevo | mis casa nueva | me casa nueva
my new shoes = mis zapatos nuevos | mi zapatos nuevos | mis zapatos nuevo | mis zapatos nuevas
two cats and two dogs = dos gatos y dos perros | dos gato y dos perro | dos gatos e dos perros | dos gatos o dos perros
tea with milk = té con leche | té sin leche | té con lecha | té y leche
coffee without milk = café sin leche | café con leche | café sin lecha | café no leche
chicken with rice = pollo con arroz | pollo sin arroz | arroz con pollo | pollos con arroz
a little milk = un poco de leche | un poco leche | una poca de leche | un pocos de leche
in the houses = en las casas | en los casas | en la casas | a las casas
in the school = en la escuela | en el escuela | a la escuela | en las escuela
with my friends (all girls) = con mis amigas | con mi amigas | con mis amigos | sin mis amigas
with my friend (f.) = con mi amiga | con mi amigo | sin mi amiga | con me amiga

## level-es-hello
// --- welcome ---
welcome (to several boys, or boys and girls) = bienvenidos | bienvenido | bienvenidas | bienvenida
welcome (to several girls) = bienvenidas | bienvenidos | bienvenida | bienvenido
Welcome, Pedro! = ¡Bienvenido, Pedro! | ¡Bienvenida, Pedro! | ¡Bienvenidos, Pedro! | ¡Bienvenidas, Pedro!
Welcome, Ana and Sofía! = ¡Bienvenidas, Ana y Sofía! | ¡Bienvenidos, Ana y Sofía! | ¡Bienvenida, Ana y Sofía! | ¡Bienvenido, Ana y Sofía!
Welcome, Pedro and Ana! = ¡Bienvenidos, Pedro y Ana! | ¡Bienvenidas, Pedro y Ana! | ¡Bienvenido, Pedro y Ana! | ¡Bienvenida, Pedro y Ana!
// --- pleased to meet you ---
pleased to meet you = encantado | encantada | encantados | encanto || encantada | encantado | encantadas | encanto
Pleased to meet you, Ana (a boy says it) = Encantado, Ana | Encantada, Ana | Encantados, Ana | Encanto, Ana
Pleased to meet you, Pedro (a girl says it) = Encantada, Pedro | Encantado, Pedro | Encantadas, Pedro | Encanta, Pedro
the pleasure is ours = el gusto es nuestro | el gusto es nuestra | el gusto es mío | la gusto es nuestro
// --- Mr., Mrs., Miss: more than one ---
gentlemen / sirs = señores | señor | señoras | señoritas
ladies = señoras | señora | señores | señoritas
young ladies = señoritas | señorita | señoras | señores
Good morning, gentlemen = Buenos días, señores | Buenas días, señores | Buenos días, señor | Buenos días, señoras
Good afternoon, ladies = Buenas tardes, señoras | Buenos tardes, señoras | Buenas tardes, señora | Buenas tardes, señores
// --- how are you? ---
And you all? = ¿Y ustedes? | ¿Y usted? | ¿Y tú? | ¿Y ellos?
How are you, Mr. Díaz? (formal) = ¿Cómo está, señor Díaz? | ¿Cómo estás, señor Díaz? | ¿Cómo está, señora Díaz? | ¿Cómo están, señor Díaz?
How are you, Ana? (informal) = ¿Cómo estás, Ana? | ¿Cómo está, Ana? | ¿Cómo están, Ana? | ¿Cómo eres, Ana?
How are you, Ana and Luis? = ¿Cómo están, Ana y Luis? | ¿Cómo estás, Ana y Luis? | ¿Cómo está, Ana y Luis? | ¿Cómo son, Ana y Luis?
Fine, and you all? = Bien, ¿y ustedes? | Bien, ¿y usted? | Bien, ¿y tú? | Bien, ¿y nosotros?
// --- names ---
Her name is Sofía = Se llama Sofía | Me llamo Sofía | Te llamas Sofía | Se llaman Sofía
Your name is Pedro (informal) = Te llamas Pedro | Me llamo Pedro | Se llama Pedro | Te llama Pedro
Their names are Ana and Luis = Se llaman Ana y Luis | Se llama Ana y Luis | Nos llamamos Ana y Luis | Te llamas Ana y Luis
Our names are Ana and Luis = Nos llamamos Ana y Luis | Se llaman Ana y Luis | Nos llaman Ana y Luis | Me llamo Ana y Luis
What are your names? (you all) = ¿Cómo se llaman? | ¿Cómo se llama? | ¿Cómo te llamas? | ¿Cómo nos llamamos?
What's his name? = ¿Cómo se llama él? | ¿Cómo te llamas él? | ¿Cómo se llaman él? | ¿Cómo me llamo él?
Sorry, what's your name? (formal) = Perdón, ¿cómo se llama usted? | Perdón, ¿cómo te llamas usted? | Perdón, ¿cómo se llaman usted? | Perdón, ¿cómo me llamo usted?
// --- sorry ---
we're sorry = lo sentimos | lo siento | la sentimos | nos sentimos
we're very sorry = lo sentimos mucho | lo siento mucho | lo sentimos muy | la sentimos mucho

## level-es-nouns
// --- the other one of the pair ---
the cat (f.) = la gata | el gata | la gato | lo gata
the student (m.) = el estudiante | la estudiante | el estudianto | lo estudiante
// --- un or una? ---
a table = una mesa | un mesa | uno mesa | una meso
a door = una puerta | un puerta | uno puerta | una puerto
a window = una ventana | un ventana | uno ventana | una ventano
a man = un hombre | una hombre | uno hombre | un hombra
a woman = una mujer | un mujer | uno mujer | una mujera
a teacher (f.) = una maestra | un maestra | una maestro | uno maestra
a school = una escuela | un escuela | uno escuela | una escuelo
a bathroom = un baño | una baño | uno baño | un baña
a bed = una cama | un cama | uno cama | una camo
a key = una llave | un llave | uno llave | una llava
a car = un carro | una carro | uno carro | un carra
a topic = un tema | una tema | uno tema | un temo
a language = un idioma | una idioma | uno idioma | un idiomo
a university = una universidad | un universidad | uno universidad | una universidada
a television = una televisión | un televisión | uno televisión | una televisiona
a night = una noche | un noche | uno noche | una nocha
a flower = una flor | un flor | uno flor | una flora
a tree = un árbol | una árbol | uno árbol | un árbola
a notebook = un cuaderno | una cuaderno | uno cuaderno | un cuaderna
a class = una clase | un clase | uno clase | una clasa
an egg = un huevo | una huevo | uno huevo | un hueva
a bird = un pájaro | una pájaro | uno pájaro | un pájara
// --- more than one ---
the dogs = los perros | las perros | los perro | el perros
the tables = las mesas | los mesas | las mesa | la mesas
the chairs = las sillas | los sillas | las silla | la sillas
the doors = las puertas | los puertas | las puerta | la puertas
the windows = las ventanas | los ventanas | las ventana | la ventanas
the boys = los chicos | las chicos | los chico | el chicos
the men = los hombres | las hombres | los hombre | el hombres
the teachers (men and women) = los maestros | las maestras | los maestras | las maestros
the teachers (all women) = las maestras | los maestras | las maestra | los maestros
the schools = las escuelas | los escuelas | las escuela | la escuelas
the bedrooms = los cuartos | las cuartos | los cuarto | el cuartos
the beds = las camas | los camas | las cama | la camas
the keys = las llaves | los llaves | las llave | la llaves
the computers = las computadoras | los computadoras | las computadora | la computadoras
the notebooks = los cuadernos | las cuadernos | los cuaderno | el cuadernos
the backpacks = las mochilas | los mochilas | las mochila | la mochilas
the eggs = los huevos | las huevos | los huevo | el huevos
the potatoes = las papas | los papas | las papa | la papas
the horses = los caballos | las caballos | los caballo | el caballos
the cows = las vacas | los vacas | las vaca | la vacas
the birds = los pájaros | las pájaros | los pájaro | el pájaros
// --- tricky ones, more than one ---
the topics = los temas | las temas | los tema | los temes
the languages = los idiomas | las idiomas | los idioma | los idiomes
the universities = las universidades | los universidades | las universidads | las universidad
the televisions = las televisiones | las televisiónes | las televisions | los televisiones
the nights = las noches | los noches | las noche | la noches
the waters = las aguas | los aguas | las agua | el aguas # in the plural it is las
the breads / loaves = los panes | los pans | las panes | los pan

## level-es-plurals
// --- from many back to one ---
a cookie = una galleta | un galleta | uno galleta | una galletas
a light = una luz | un luz | uno luz | una luces
a fish (alive) = un pez | una pez | uno pez | un peces
a test / exam = un examen | una examen | uno examen | un exámenes
a class = una clase | un clase | uno clase | una clases
a cat = un gato | una gato | uno gato | un gatos
a flower = una flor | un flor | uno flor | una flores
a woman = una mujer | un mujer | uno mujer | una mujeres
a tree = un árbol | una árbol | uno árbol | un árboles
// --- more plurals with -s ---
the ideas = las ideas | los ideas | las idea | la ideas
the friends (all girls) = las amigas | los amigos | las amiga | la amigas
the cookies = las galletas | los galletas | las galleta | la galletas
the computers = las computadoras | los computadoras | las computadora | la computadoras
the kids (all girls) = las niñas | los niños | las niña | la niñas
the sisters = las hermanas | los hermanas | las hermana | la hermanas
the students (boys and girls) = los estudiantes | las estudiantes | los estudiantas | el estudiantes
// --- more plurals with -es ---
the sandwiches = los sándwiches | los sándwichs | las sándwiches | los sándwich
the colors = los colores | los colors | las colores | los color
the animals = los animales | los animals | las animales | los animal
the papers = los papeles | los papels | las papeles | los papel
the walls = las paredes | los paredes | las pareds | las pared
the clocks = los relojes | los relojs | las relojes | los reloj
the months = los meses | los mes | las meses | los mesas
// --- the accent goes away ---
the lemons = los limones | los limónes | los limons | las limones
the planes = los aviones | los aviónes | los avions | las aviones
the lions = los leones | los leónes | los leons | las leones
the televisions = las televisiones | las televisiónes | las televisions | los televisiones
// --- z becomes c ---
the noses = las narices | las narizes | los narices | las nariz
some lights = unas luces | unas luzes | unos luces | una luces
some fish (more than one, alive) = unos peces | unos pezes | unas peces | uno peces
// --- more unos, unas ---
some houses = unas casas | unos casas | unas casa | una casas
some dogs = unos perros | unas perros | unos perro | uno perros
some apples = unas manzanas | unos manzanas | unas manzana | una manzanas
some keys = unas llaves | unos llaves | unas llave | una llaves
some flowers = unas flores | unos flores | unas flors | una flores
some songs = unas canciones | unos canciones | unas canciónes | una canciones
some maps = unos mapas | unas mapas | unos mapa | uno mapas
some hands = unas manos | unos manos | unas mano | una manos
some days = unos días | unas días | unos día | uno días
some ideas = unas ideas | unos ideas | unas idea | una ideas
some sandwiches = unos sándwiches | unas sándwiches | unos sándwich | uno sándwiches
some cell phones = unos celulares | unas celulares | unos celulars | uno celulares
some women = unas mujeres | unos mujeres | unas mujers | una mujeres
some friends (boys and girls) = unos amigos | unas amigas | unos amigas | unas amigos
// --- a number + more than one ---
two maps = dos mapas | dos mapa | dos mapes | doce mapas
three cities = tres ciudades | tres ciudad | tres ciudads | trece ciudades
four pencils = cuatro lápices | cuatro lápiz | cuatro lápizes | catorce lápices
two hands = dos manos | dos mano | dos manes | doce manos
six songs = seis canciones | seis canción | seis canciónes | siete canciones
// --- a few phrases ---
The cookies, please = Las galletas, por favor | Los galletas, por favor | Las galleta, por favor | La galletas, por favor
Hi, boys! = ¡Hola, chicos! | ¡Hola, chicas! | ¡Hola, chico! | ¡Hola, los chicos!
Hi, friends (all girls)! = ¡Hola, amigas! | ¡Hola, amigos! | ¡Hola, amiga! | ¡Hola, las amigas!
Thanks for the photos = Gracias por las fotos | Gracias por los fotos | Gracias por las foto | Gracias por la fotos
Thanks for the songs = Gracias por las canciones | Gracias por los canciones | Gracias por las canciónes | Gracias por la canciones
Two coffees, please = Dos cafés, por favor | Dos café, por favor | Dos cafeses, por favor | Doce cafés, por favor
Some pencils, please = Unos lápices, por favor | Unas lápices, por favor | Unos lápizes, por favor | Unos lápiz, por favor
A sandwich, please = Un sándwich, por favor | Una sándwich, por favor | Uno sándwich, por favor | Un sándwiches, por favor

## level-es-numbers-colors
// --- the rest of 21 to 30 ---
twenty-four = veinticuatro | veintecuatro | veinticuarto | catorce
twenty-six = veintiséis | veintiseis | veinteseis | dieciséis
twenty-seven = veintisiete | veintesiete | diecisiete | veintiséis
twenty-nine = veintinueve | veintenueve | diecinueve | veintinuevo
// --- the forms of a color ---
red (f.) = roja | rojo | rojas | rojos
red (m. plural) = rojos | rojo | rojas | rojes
red (f. plural) = rojas | roja | rojos | rojes
white (f.) = blanca | blanco | blancas | blancos
white (m. plural) = blancos | blanco | blancas | blancoes
black (f. plural) = negras | negra | negros | negres
yellow (f.) = amarilla | amarillo | amarillas | amarillos
purple (f.) = morada | morado | moradas | morados
pink (f. plural) = rosadas | rosada | rosados | rosades
blue (f.) = azul | azula | azulo | azules # the same for el and la words
blue (plural) = azules | azuls | azulos | azul
green (plural) = verdes | verde | verdos | verdas
gray (plural) = grises | gris | grisos | grisas
// --- colors agree ---
a red backpack = una mochila roja | una mochila rojo | un mochila roja | una roja mochila
the red houses = las casas rojas | las casas rojos | las casas roja | las rojas casas
the white cats = los gatos blancos | los gatos blanco | los gatos blancas | los blancos gatos
a black dog = un perro negro | un perro negra | una perro negro | un negro perro
the black backpacks = las mochilas negras | las mochilas negros | las mochilas negra | los mochilas negras
the yellow flowers = las flores amarillas | las flores amarillos | los flores amarillos | las flores amarilla
some green apples = unas manzanas verdes | unas manzanas verde | unas manzanas verdas | unos manzanas verdes
the green chair = la silla verde | la silla verda | el silla verde | la verde silla
the blue chairs = las sillas azules | las sillas azul | las sillas azulas | los sillas azules
a blue car = un carro azul | un carro azulo | una carro azul | un azul carro
a gray cat = un gato gris | un gato griso | una gato gris | un gris gato
a gray backpack = una mochila gris | una mochila grisa | un mochila gris | una gris mochila
the purple flower = la flor morada | la flor morado | el flor morado | la morada flor
two purple pencils = dos lápices morados | dos lápices morado | dos lápices moradas | dos lápiz morados
the pink flowers = las flores rosadas | las flores rosados | los flores rosados | las flores rosada
a pink pencil = un lápiz rosado | un lápiz rosada | una lápiz rosada | un rosado lápiz
an orange car (the color) = un carro anaranjado | un carro anaranjada | una carro anaranjado | un anaranjado carro
six orange flowers (the color) = seis flores anaranjadas | seis flores anaranjados | seis flores anaranjada | siete flores anaranjadas
the brown house = la casa café | la casa cafea | el casa café | la café casa
// --- one: uno, un, una ---
one car = un carro | uno carro | una carro | un carros
one house = una casa | uno casa | un casa | una casas
one flower = una flor | uno flor | un flor | una flores
one pencil = un lápiz | uno lápiz | una lápiz | un lápices
twenty-one books = veintiún libros | veintiuno libros | veintiuna libros | veintiún libro
twenty-one apples = veintiuna manzanas | veintiuno manzanas | veintiún manzanas | veintiuna manzana
twenty-one cars = veintiún carros | veintiuno carros | veintiuna carros | veintiún carro
twenty-one houses = veintiuna casas | veintiún casas | veintiuno casas | veintiuna casa
// --- a number + more than one ---
eleven cats = once gatos | once gato | uno gatos | doce gatos
twelve houses = doce casas | doce casa | dos casas | diez casas
thirteen flowers = trece flores | trece flor | tres flores | treinta flores
fourteen pencils = catorce lápices | catorce lápiz | cuatro lápices | catorce lápizes
sixteen apples = dieciséis manzanas | dieciséis manzana | diecisiete manzanas | seis manzanas
twenty chairs = veinte sillas | veinte silla | veintiuna sillas | doce sillas
twenty-two dogs = veintidós perros | veintidós perro | doce perros | veintidos perros
thirty books = treinta libros | treinta libro | trece libros | tres libros
// --- y, también, no ---
two dogs and three cats = dos perros y tres gatos | dos perro y tres gato | dos perros o tres gatos | doce perros y tres gatos
a red apple and a green apple = una manzana roja y una manzana verde | una manzana rojo y una manzana verde | una manzana roja y una manzana verda | un manzana roja y un manzana verde
No, the white houses = No, las casas blancas | No, las casas blancos | No, las blancas casas | Sí, las casas blancas
The red cars too = Los carros rojos también | Los carros rojo también | Los carros rojas también | Los carros rojos tampoco
Twenty-one white flowers, please = Veintiuna flores blancas, por favor | Veintiún flores blancas, por favor | Veintiuno flores blancas, por favor | Veintiuna flores blancos, por favor

## level-es-ser
// --- ser with the pronoun ---
I am (with the pronoun) = yo soy | yo es | yo eres | yo somos # ser
you (informal) are (with the pronoun) = tú eres | tú es | tu eres | tú soy # ser
he is (with the pronoun) = él es | el es | él eres | él son # ser
she is (with the pronoun) = ella es | ella eres | ella son | ellas es # ser
you (formal) are (with the pronoun) = usted es | usted eres | usted son | ustedes es # ser
we are (with the pronoun) = nosotros somos | nosotros son | nosotros soy | nosotros es # ser || nosotras somos | nosotras son | nosotras soy | nosotras es
they (m.) are (with the pronoun) = ellos son | ellos somos | ellos es | ellas son # ser
they (f.) are (with the pronoun) = ellas son | ellas somos | ellas es | ellos son # ser
you all are (with the pronoun) = ustedes son | ustedes es | usted son | ustedes somos # ser
// --- not ---
I am not (ser) = no soy | soy no | no eres | no es # ser
you (informal) are not (ser) = no eres | eres no | no es | no soy # ser
she is not (ser) = no es | es no | no eres | no son # ser
we are not (ser) = no somos | somos no | no son | no soy # ser
they are not (ser) = no son | son no | no somos | no es # ser
you all are not (ser) = no son | son no | no somos | no eres # ser
// --- names and people ---
You are Pablo (informal) = Eres Pablo | Es Pablo | Soy Pablo | Son Pablo
You are Mrs. Ruiz (formal) = Usted es la señora Ruiz | Usted eres la señora Ruiz | Usted son la señora Ruiz | Usted es el señora Ruiz
We are Ana and Luis = Somos Ana y Luis | Son Ana y Luis | Soy Ana y Luis | Es Ana y Luis
They are Marta and Sofía = Son Marta y Sofía | Somos Marta y Sofía | Es Marta y Sofía | Eres Marta y Sofía
You all are the students = Ustedes son los estudiantes | Ustedes somos los estudiantes | Ustedes es los estudiantes | Usted son los estudiantes
I'm not Carlos = No soy Carlos | Soy no Carlos | No eres Carlos | No es Carlos
She isn't the teacher = Ella no es la maestra | Ella es no la maestra | Ella no eres la maestra | Ella no es el maestra
Is she Sofía? = ¿Ella es Sofía? | ¿Ella eres Sofía? | ¿Ella son Sofía? | ¿Ellas es Sofía?
Are you all friends? = ¿Ustedes son amigos? | ¿Ustedes somos amigos? | ¿Ustedes es amigos? | ¿Usted son amigos?
Are they (f.) sisters? = ¿Ellas son hermanas? | ¿Ellas son hermanos? | ¿Ellas es hermanas? | ¿Ellos son hermanas?
We are brothers = Somos hermanos | Son hermanos | Somos hermano | Soy hermanos || We are sisters = Somos hermanas | Son hermanas | Somos hermana | Soy hermanas
// --- nationalities: the other forms ---
Mexican (f.) = mexicana | mexicano | mexicanas | México
Mexican (m., plural) = mexicanos | mexicano | mexicanas | mexicanes
Colombian (m.) = colombiano | colombiana | colombianos | Colombia
Spanish (m., from Spain) = español | española | españoles | españolo
Spanish (m. plural, from Spain) = españoles | españolos | español | españolas
English (f., from England) = inglesa | inglés | inglésa | ingleses
English (m. plural, from England) = ingleses | inglés | ingléses | inglesas
French (m.) = francés | francesa | frances | franceso
German (f.) = alemana | alemán | alemána | alemanas
German (m. plural) = alemanes | alemanos | alemán | alemánes
Japanese (m.) = japonés | japonesa | japones | japoneso
Canadian (plural) = canadienses | canadiense | canadiensas | canadiensos
American (plural, from the US) = estadounidenses | estadounidense | estadounidensas | estadounidensos
Peruvian (m. plural) = peruanos | peruano | peruanas | peruanes
Argentinian (f. plural) = argentinas | argentinos | argentina | argentinianas
// --- nationalities in sentences ---
You are Mexican (informal, to a boy) = Eres mexicano | Eres mexicana | Es mexicano | Eres mexicanos
You are Spanish (formal, to a woman) = Usted es española | Usted es español | Usted eres española | Usted son española
He is English = Él es inglés | Él es inglesa | Él eres inglés | Él son inglés
She is Japanese = Ella es japonesa | Ella es japonés | Ella eres japonesa | Ella son japonesa
We are Colombian = Somos colombianos | Son colombianos | Somos colombiano | Soy colombianos || Somos colombianas | Son colombianas | Somos colombiana | Soy colombianas
They (m.) are Chinese = Ellos son chinos | Ellos son chino | Ellos son chinas | Ellos somos chinos
They (f.) are Spanish = Ellas son españolas | Ellas son españoles | Ellas son española | Ellas es españolas
You all are American = Ustedes son estadounidenses | Ustedes son estadounidense | Ustedes somos estadounidenses | Ustedes es estadounidenses
I'm not French = No soy francés | Soy no francés | No eres francés | No soy franceses || No soy francesa | Soy no francesa | No eres francesa | No soy francesas
Are you Canadian? (formal) = ¿Usted es canadiense? | ¿Usted eres canadiense? | ¿Usted son canadiense? | ¿Usted es canadienses?
Are they (m.) Peruvian? = ¿Ellos son peruanos? | ¿Ellos son peruano? | ¿Ellos es peruanos? | ¿Ellos son peruanas?
// --- jobs: the other forms ---
the doctor (m.) = el doctor | la doctor | el doctora | el doctoro
the nurse (f.) = la enfermera | el enfermera | la enfermero | la enferma
the engineers (m.) = los ingenieros | los ingeniero | las ingenieros | los ingenieras
the lawyer (f.) = la abogada | el abogada | la abogado | la abogata
the singers (f.) = las cantantes | las cantante | los cantantes | las cantantas
the firefighters (m.) = los bomberos | los bombero | las bomberos | los bomberas
the teachers (f.) = las maestras | las maestra | los maestras | las maestros
You are a doctor (informal, to a girl) = Eres doctora | Eres doctor | Es doctora | Eres doctoras
You are a lawyer (formal, to a man) = Usted es abogado | Usted eres abogado | Usted es abogada | Usted son abogado
We are students = Somos estudiantes | Son estudiantes | Somos estudiante | Soy estudiantes
They (f.) are nurses = Ellas son enfermeras | Ellas son enfermeros | Ellas son enfermera | Ellas somos enfermeras
You all are cooks = Ustedes son cocineros | Ustedes son cocinero | Ustedes somos cocineros | Ustedes es cocineros
He isn't a firefighter = Él no es bombero | Él es no bombero | Él no eres bombero | Él no son bombero
Are you a teacher? (informal, to a boy) = ¿Eres maestro? | ¿Es maestro? | ¿Eres maestra? | ¿Eres maestros?
// --- where from? ---
You are from Peru (informal) = Eres de Perú | Es de Perú | Eres en Perú | Soy de Perú
He is from Argentina = Él es de Argentina | Él eres de Argentina | Él es en Argentina | Él son de Argentina
You are from Chile (formal) = Usted es de Chile | Usted eres de Chile | Usted es en Chile | Ustedes es de Chile
They (f.) are from Japan = Ellas son de Japón | Ellas somos de Japón | Ellas es de Japón | Ellas son en Japón
You all are from Canada = Ustedes son de Canadá | Ustedes es de Canadá | Ustedes somos de Canadá | Usted son de Canadá
We are not from Spain = No somos de España | Somos no de España | No son de España | No somos en España
Where is he from? = ¿De dónde es él? | ¿De dónde eres él? | ¿Dónde es él? | ¿De dónde son él?
Where are they (f.) from? = ¿De dónde son ellas? | ¿De dónde es ellas? | ¿Dónde son ellas? | ¿De dónde somos ellas?
Are you all from Mexico? = ¿Ustedes son de México? | ¿Ustedes es de México? | ¿Ustedes son en México? | ¿Usted son de México?

## level-es-adjectives
// --- the four forms ---
pretty (f.) = bonita | bonito | bonitas | bonitos
pretty (m. plural) = bonitos | bonito | bonitas | bonita
old (f., for things) = vieja | viejo | viejas | viejos
old (m. plural, for things) = viejos | viejo | viejas | viejes
nice (f., person) = simpática | simpático | simpáticas | simpatica
nice (m. plural, people) = simpáticos | simpático | simpáticas | simpaticos
interesting (plural) = interesantes | interesante | interesantas | interesantos
fun (f.) = divertida | divertido | divertidas | divertidos
fun (f. plural) = divertidas | divertidos | divertida | divertido
funny (f.) = chistosa | chistoso | chistosas | chistosos
funny (m. plural) = chistosos | chistoso | chistosas | chistoses
shy (f.) = tímida | tímido | tímidas | timida
shy (m. plural) = tímidos | tímido | tímidas | tímides
hardworking (f.) = trabajadora | trabajador | trabajadoras | trabajadores
hardworking (m. plural) = trabajadores | trabajadors | trabajadoras | trabajador
hardworking (f. plural) = trabajadoras | trabajadores | trabajadora | trabajador
lazy (f.) = perezosa | perezoso | perezosas | perezosos
lazy (f. plural) = perezosas | perezosos | perezosa | perezoso
easy (plural) = fáciles | fácil | fácils | fácilas
difficult (plural) = difíciles | difícil | difícils | difícilas
young (plural) = jóvenes | joven | jovenes | jóvens
big (plural) = grandes | grande | grandos | grandas
strong (plural) = fuertes | fuerte | fuertos | fuertas
smart (plural) = inteligentes | inteligente | inteligentos | inteligentas
// --- with nouns ---
a pretty house = una casa bonita | una casa bonito | un casa bonita | una casa bonitas
some pretty houses = unas casas bonitas | unas casas bonitos | unas casas bonita | unos casas bonitas
an old book = un libro viejo | un libro vieja | una libro viejo | un libro viejos
the old houses = las casas viejas | las casas viejos | las casas vieja | los casas viejas
a nice girl = una chica simpática | una chica simpático | un chica simpática | una chica simpáticas
the nice boys = los chicos simpáticos | los chicos simpático | los chicos simpáticas | las chicos simpáticos
some interesting classes = unas clases interesantes | unas clases interesante | unas clases interesantas | unos clases interesantes
a fun book = un libro divertido | un libro divertida | una libro divertido | un libro divertidos
the fun friends (f.) = las amigas divertidas | las amigas divertidos | las amigas divertida | los amigas divertidas
a funny boy = un chico chistoso | un chico chistosa | una chico chistoso | un chico chistosos
a shy girl = una chica tímida | una chica tímido | un chica tímida | una chica tímidas
a hardworking girl = una chica trabajadora | una chica trabajador | un chica trabajadora | una chica trabajadoras
the hardworking boys = los chicos trabajadores | los chicos trabajador | los chicos trabajadoras | las chicos trabajadores
a lazy cat = un gato perezoso | un gato perezosa | una gato perezoso | un gato perezosos
the lazy dogs = los perros perezosos | los perros perezoso | los perros perezosas | las perros perezosos
the tall girls = las chicas altas | las chicas altos | las chicas alta | los chicas altas
a small dog = un perro pequeño | un perro pequeña | una perro pequeño | un perro pequeños
the small houses = las casas pequeñas | las casas pequeños | las casas pequeña | los casas pequeñas
the new shirts = las camisas nuevas | las camisas nuevos | las camisas nueva | los camisas nuevas
the easy tests = los exámenes fáciles | los exámenes fácil | las exámenes fáciles | los exámenes fácils
the difficult classes = las clases difíciles | las clases difícil | los clases difíciles | las clases difícilas
an expensive shirt = una camisa cara | una camisa caro | un camisa cara | una camisa caras
a cheap phone = un celular barato | un celular barata | una celular barato | un celular baratos
the cheap shoes = los zapatos baratos | los zapatos barato | los zapatos baratas | las zapatos baratos
a young teacher (f.) = una maestra joven | una maestra jovena | un maestra joven | una maestra jóvenes
the young teachers (m.) = los maestros jóvenes | los maestros joven | las maestros jóvenes | los maestros jóvenos
a big house = una casa grande | una casa granda | un casa grande | una casa grandes
a strong girl = una chica fuerte | una chica fuerta | un chica fuerte | una chica fuertes
// --- muy, un poco ---
very pretty (f. plural) = muy bonitas | mucho bonitas | muy bonita | muy bonitos
a little lazy (f.) = un poco perezosa | una poca perezosa | un poco perezoso | un poco perezosas
very difficult (plural) = muy difíciles | mucho difíciles | muy difícil | muy difícilas
// --- ser + adjective: other persons ---
You are tall (informal, to a girl) = Eres alta | Eres alto | Es alta | Eres altas
You are very nice (formal, to a man) = Usted es muy simpático | Usted eres muy simpático | Usted es muy simpática | Usted es mucho simpático
He is shy = Él es tímido | Él es tímida | Él eres tímido | Él son tímido
She is hardworking = Ella es trabajadora | Ella es trabajador | Ella eres trabajadora | Ella son trabajadora
We are tall = Somos altos | Somos alto | Son altos | Soy altos || Somos altas | Somos alta | Son altas | Soy altas
We are a little shy = Somos un poco tímidos | Somos un poco tímido | Son un poco tímidos | Somos una poca tímidos || Somos un poco tímidas | Somos un poco tímida | Son un poco tímidas | Somos una poca tímidas
They (m.) are lazy = Ellos son perezosos | Ellos son perezoso | Ellos son perezosas | Ellos es perezosos
They (f.) are young = Ellas son jóvenes | Ellas son joven | Ellas es jóvenes | Ellas somos jóvenes
You all are very smart = Ustedes son muy inteligentes | Ustedes son muy inteligente | Ustedes es muy inteligentes | Ustedes son mucho inteligentes
You all are tall (to girls) = Ustedes son altas | Ustedes son altos | Ustedes son alta | Ustedes somos altas
I'm not lazy = No soy perezoso | Soy no perezoso | No eres perezoso | No soy perezosos || No soy perezosa | Soy no perezosa | No eres perezosa | No soy perezosas
She isn't boring = Ella no es aburrida | Ella es no aburrida | Ella no es aburrido | Ella no son aburrida
The tests aren't easy = Los exámenes no son fáciles | Los exámenes no son fácil | Los exámenes no es fáciles | Los exámenes son no fáciles
Are you shy? (informal, to a boy) = ¿Eres tímido? | ¿Eres tímida? | ¿Es tímido? | ¿Eres tímidos?
Is the book interesting? = ¿El libro es interesante? | ¿El libro es interesantes? | ¿La libro es interesante? | ¿El libro son interesante?
Are the classes fun? = ¿Las clases son divertidas? | ¿Las clases son divertidos? | ¿Las clases es divertidas? | ¿Los clases son divertidas?
The houses are old = Las casas son viejas | Las casas son viejos | Las casas es viejas | Las casas son vieja
The shirt is cheap = La camisa es barata | La camisa es barato | La camisa son barata | El camisa es barata
The flowers are very pretty = Las flores son muy bonitas | Las flores son muy bonitos | Las flores es muy bonitas | Las flores son mucho bonitas
The cat is small and lazy = El gato es pequeño y perezoso | El gato es pequeña y perezosa | El gato son pequeño y perezoso | El gato es pequeños y perezosos

## level-es-estar
// --- estar with the pronoun ---
I am (estar, with the pronoun) = yo estoy | yo está | yo estás | yo soy # estar
you (informal) are (estar, with the pronoun) = tú estás | tú está | tú estas | tú eres # estar
he is (estar, with the pronoun) = él está | él esta | él estás | él es # estar
she is (estar, with the pronoun) = ella está | ella esta | ella están | ella es # estar
you (formal) are (estar, with the pronoun) = usted está | usted estás | usted esta | usted están # estar
we are (estar, with the pronoun) = nosotros estamos | nosotros están | nosotros somos | nosotros estoy # estar || nosotras estamos | nosotras están | nosotras somos | nosotras estoy
they (f.) are (estar, with the pronoun) = ellas están | ellas estan | ellas está | ellas son # estar
you all are (estar, with the pronoun) = ustedes están | ustedes está | ustedes estamos | usted están # estar
// --- not ---
I am not (estar) = no estoy | estoy no | no está | no soy # estar
you (informal) are not (estar) = no estás | estás no | no está | no eres # estar
he is not (estar) = no está | está no | no estás | no es # estar
we are not (estar) = no estamos | estamos no | no están | no somos # estar
they are not (estar) = no están | están no | no estamos | no son # estar
// --- how you feel: the other forms ---
tired (f.) = cansada | cansado | casada | cansadas
tired (m. plural) = cansados | cansado | cansadas | casados
angry (f.) = enojada | enojado | enojadas | enferma
nervous (m.) = nervioso | nerviosa | nerviosos | preocupado
nervous (f. plural) = nerviosas | nerviosos | nerviosa | nervioso
bored (f.) = aburrida | aburrido | aburridas | ocupada
sick (m.) = enfermo | enferma | enfermero | enfermos
sick (m. plural) = enfermos | enfermo | enfermas | enfermeros
busy (f.) = ocupada | ocupado | preocupada | ocupadas
worried (m.) = preocupado | preocupada | ocupado | preocupados
glad, pleased (f.) = contenta | contento | contentas | cansada
glad, pleased (f. plural) = contentas | contentos | contenta | contento
calm (f.) = tranquila | tranquilo | tranquilas | triste
calm (m. plural) = tranquilos | tranquilo | tranquilas | tristes
ready (m.) = listo | lista | listos | lento
ready (f. plural) = listas | listos | lista | limpias
sad (plural) = tristes | triste | tristos | tristas
// --- how you are: other persons ---
You are tired (informal, to a girl) = Estás cansada | Eres cansada | Está cansada | Estás cansado
You are sick (formal, to a man) = Usted está enfermo | Usted es enfermo | Usted estás enfermo | Usted está enferma
He is angry = Está enojado | Es enojado | Está enojada | Están enojados
She is worried = Está preocupada | Es preocupada | Está preocupado | Está ocupada
We are busy = Estamos ocupados | Somos ocupados | Están ocupados | Estamos ocupado || Estamos ocupadas | Somos ocupadas | Están ocupadas | Estamos ocupada
We are ready = Estamos listos | Somos listos | Están listos | Estamos listo || Estamos listas | Somos listas | Están listas | Estamos lista
They (m.) are bored = Están aburridos | Son aburridos | Están aburridas | Estamos aburridos
They (f.) are nervous = Están nerviosas | Son nerviosas | Están nerviosos | Está nerviosa
You all are tired = Están cansados | Son cansados | Estamos cansados | Están cansado
I'm not angry = No estoy enojado | No soy enojado | Estoy no enojado | No está enojado || No estoy enojada | No soy enojada | Estoy no enojada | No está enojada
She isn't ready = No está lista | No es lista | No está listo | Está no lista
We aren't sick = No estamos enfermos | No somos enfermos | No están enfermos | Estamos no enfermos || No estamos enfermas | No somos enfermas | No están enfermas | Estamos no enfermas
Are you busy? (informal, to a girl) = ¿Estás ocupada? | ¿Eres ocupada? | ¿Está ocupada? | ¿Estás ocupado?
Are you OK? (formal) = ¿Está bien? | ¿Es bien? | ¿Estás bien? | ¿Están bien?
Are you all OK? = ¿Están bien? | ¿Son bien? | ¿Estamos bien? | ¿Estás bien?
Are they (m.) angry? = ¿Están enojados? | ¿Son enojados? | ¿Está enojado? | ¿Están enojadas?
Is he sad today? = ¿Está triste hoy? | ¿Es triste hoy? | ¿Están tristes hoy? | ¿Estás triste hoy?
How are you? (formal) = ¿Cómo está usted? | ¿Cómo estás usted? | ¿Cómo es usted? | ¿Cómo están usted?
How are you all? = ¿Cómo están ustedes? | ¿Cómo está ustedes? | ¿Cómo son ustedes? | ¿Cómo estamos ustedes?
// --- where you are: other persons ---
You are at home (formal) = Usted está en casa | Usted estás en casa | Usted es en casa | Usted está a casa
He is here = Él está aquí | Él es aquí | Él estás aquí | Él están aquí
She is at school = Ella está en la escuela | Ella es en la escuela | Ella están en la escuela | Ella está a la escuela
We are at home = Estamos en casa | Somos en casa | Están en casa | Estamos a casa
They are there = Están allí | Son allí | Está allí | Estamos allí
You all are in class = Están en clase | Son en clase | Estamos en clase | Está en clase
I'm in the park = Estoy en el parque | Soy en el parque | Está en el parque | Estoy en la parque
I'm not at home = No estoy en casa | No soy en casa | Estoy no en casa | No está en casa
They aren't here = No están aquí | No son aquí | Están no aquí | No está aquí
Where is he? = ¿Dónde está él? | ¿Dónde es él? | ¿Dónde estás él? | ¿Dónde están él?
Where are you? (formal) = ¿Dónde está usted? | ¿Dónde estás usted? | ¿Dónde es usted? | ¿Dónde están usted?
Where are you all? = ¿Dónde están ustedes? | ¿Dónde son ustedes? | ¿Dónde está ustedes? | ¿Dónde estamos ustedes?
Where are we? = ¿Dónde estamos? | ¿Dónde somos? | ¿Dónde están? | ¿Dónde estoy?
Where am I? = ¿Dónde estoy? | ¿Dónde soy? | ¿Dónde está? | ¿Dónde estamos?
Where is the phone? = ¿Dónde está el celular? | ¿Dónde es el celular? | ¿Dónde están el celular? | ¿Dónde está la celular?
Where are the books? = ¿Dónde están los libros? | ¿Dónde son los libros? | ¿Dónde está los libros? | ¿Dónde están las libros?
The key is on the table = La llave está en la mesa | La llave es en la mesa | La llave están en la mesa | El llave está en la mesa
The phones are in the backpack = Los celulares están en la mochila | Los celulares son en la mochila | Los celulares está en la mochila | Los celulares están en el mochila
// --- ser or estar? other persons ---
They (m.) are boring = Son aburridos | Están aburridos | Son aburridas | Es aburrido
They (f.) are bored = Están aburridas | Son aburridas | Están aburridos | Estamos aburridas
You are clever (informal, to a girl) = Eres lista | Estás lista | Eres listo | Es lista
You are ready (informal, to a boy) = Estás listo | Eres listo | Estás lista | Está listo
The soups are cold = Las sopas están frías | Las sopas son frías | Las sopas están fríos | Las sopas está frías
The tables are dirty = Las mesas están sucias | Las mesas son sucias | Las mesas están sucios | Las mesas está sucias
We are from Chile, but we are in Mexico = Somos de Chile, pero estamos en México | Estamos de Chile, pero somos en México | Somos de Chile, pero somos en México | Estamos de Chile, pero estamos en México
They are students and they are in class = Son estudiantes y están en clase | Están estudiantes y son en clase | Son estudiantes y son en clase | Están estudiantes y están en clase

## level-es-hay-places
// --- places: plurals ---
the banks = los bancos | las bancos | los banco | el bancos
the libraries = las bibliotecas | las librerías | los bibliotecas | las biblioteca
the bookstores = las librerías | las bibliotecas | los librerías | las librería
the supermarkets = los supermercados | las supermercados | los supermercado | los mercados
the pharmacies = las farmacias | los farmacias | las farmacia | las fábricas
the movie theaters = los cines | las cines | los cine | los teatros
the restaurants = los restaurantes | las restaurantes | los restaurante | los restaurants
the stores = las tiendas | los tiendas | las tienda | las tierras
the churches = las iglesias | los iglesias | las iglesia | las inglesas
the town squares = las plazas | los plazas | las playas | las plaza
the train stations = las estaciones de tren | las estaciónes de tren | los estaciones de tren | las estación de tren
the bus stops = las paradas de autobús | los paradas de autobús | las parada de autobús | las paredes de autobús
the hospitals = los hospitales | los hospitals | las hospitales | los hospital
the museums = los museos | las museos | los museo | los meseros
the stadiums = los estadios | las estadios | los estudios | los estados
the gyms = los gimnasios | las gimnasios | los gimnasio | las gimnasias
the malls = los centros comerciales | los centros comercial | los centro comerciales | las centros comerciales
the bakeries = las panaderías | los panaderías | las panadería | los panaderos
the gas stations = las gasolineras | los gasolineras | las gasolinas | las gasolinera
the corners = las esquinas | los esquinas | las esquina | los esquís
the airports = los aeropuertos | las aeropuertos | los aeropuerto | los puertos
the neighborhoods = los barrios | las barrios | los barros | los barrio
a library = una biblioteca | un biblioteca | una librería | unas bibliotecas
a museum = un museo | una museo | unos museos | un mesero
some stores = unas tiendas | unos tiendas | unas tienda | una tiendas
some restaurants = unos restaurantes | unas restaurantes | unos restaurante | un restaurantes
// --- where things are: other places and plurals ---
near the pharmacy = cerca de la farmacia | cerca del farmacia | lejos de la farmacia | cerca de el farmacia
near the stores = cerca de las tiendas | cerca de los tiendas | cerca del tiendas | lejos de las tiendas
far from the airport = lejos del aeropuerto | lejos de el aeropuerto | cerca del aeropuerto | lejos de la aeropuerto
far from the museums = lejos de los museos | lejos del museos | lejos de las museos | cerca de los museos
next to the library = al lado de la biblioteca | al lado del biblioteca | al lado de la librería | al lado de el biblioteca
next to the restaurants = al lado de los restaurantes | al lado del restaurantes | al lado de las restaurantes | al lado de los restaurante
across from the bank = enfrente del banco | enfrente de el banco | detrás del banco | enfrente de la banco
across from the stores = enfrente de las tiendas | enfrente de los tiendas | enfrente del tiendas | detrás de las tiendas
behind the museum = detrás del museo | detrás de el museo | enfrente del museo | detrás de la museo
behind the houses = detrás de las casas | detrás de los casas | detrás del casas | enfrente de las casas
between the church and the museum = entre la iglesia y el museo | entre el iglesia y la museo | entre de la iglesia y el museo | entre la iglesia y del museo
under the tables = debajo de las mesas | debajo de los mesas | encima de las mesas | debajo del mesas
on top of the table = encima de la mesa | encima del mesa | debajo de la mesa | encima a la mesa
to the left = a la izquierda | a la derecha | al izquierdo | a el izquierda
to the right of the pharmacy = a la derecha de la farmacia | a la derecha del farmacia | a la izquierda de la farmacia | al derecha de la farmacia
inside the stores = dentro de las tiendas | dentro de los tiendas | fuera de las tiendas | dentro del tiendas
on the corners = en las esquinas | en los esquinas | a las esquinas | en las esquina
// --- hay: one or many ---
There is a pharmacy = Hay una farmacia | Hay la farmacia | Está una farmacia | Hay un farmacia
There are some stores = Hay unas tiendas | Hay las tiendas | Están unas tiendas | Hay unos tiendas
There are three banks = Hay tres bancos | Hay tres banco | Están tres bancos | Son tres bancos
There is a museum downtown = Hay un museo en el centro | Está un museo en el centro | Hay el museo en el centro | Hay una museo en el centro
There are two churches in the neighborhood = Hay dos iglesias en el barrio | Están dos iglesias en el barrio | Hay dos iglesia en el barrio | Hay dos iglesias en la barrio
There are no restaurants = No hay restaurantes | No hay los restaurantes | No están restaurantes | Hay no restaurantes
There isn't a hospital here = No hay hospital aquí | No está hospital aquí | Hay no hospital aquí | No hay el hospital aquí
Are there bathrooms? = ¿Hay baños? | ¿Están baños? | ¿Hay los baños? | ¿Son baños?
Are there stores near here? = ¿Hay tiendas cerca de aquí? | ¿Están tiendas cerca de aquí? | ¿Hay las tiendas cerca de aquí? | ¿Hay tiendas lejos de aquí?
Is there a bakery on the corner? = ¿Hay una panadería en la esquina? | ¿Está una panadería en la esquina? | ¿Hay un panadería en la esquina? | ¿Hay la panadería en la esquina?
There are many stores in the mall = Hay muchas tiendas en el centro comercial | Hay muchos tiendas en el centro comercial | Están muchas tiendas en el centro comercial | Hay mucha tiendas en el centro comercial
There are a lot of cars in the street = Hay muchos carros en la calle | Hay muchas carros en la calle | Están muchos carros en la calle | Hay mucho carros en la calle
There are some cats on the roof = Hay unos gatos en el techo | Están unos gatos en el techo | Hay unas gatos en el techo | Hay los gatos en el techo
The cats are on the roof = Los gatos están en el techo | Hay los gatos en el techo | Los gatos está en el techo | Los gatos son en el techo
// --- where is it? where are they? ---
Where are the museums? = ¿Dónde están los museos? | ¿Dónde hay los museos? | ¿Dónde está los museos? | ¿Dónde son los museos?
Where is the pharmacy? = ¿Dónde está la farmacia? | ¿Dónde hay la farmacia? | ¿Dónde es la farmacia? | ¿Dónde está el farmacia?
The banks are near the square = Los bancos están cerca de la plaza | Los bancos está cerca de la plaza | Los bancos están cerca del plaza | Hay los bancos cerca de la plaza
The stores are next to the movie theater = Las tiendas están al lado del cine | Las tiendas está al lado del cine | Las tiendas están al lado de el cine | Las tiendas hay al lado del cine
The restaurants are far from the airport = Los restaurantes están lejos del aeropuerto | Los restaurantes está lejos del aeropuerto | Los restaurantes están lejos de el aeropuerto | Los restaurantes son lejos del aeropuerto
The shoes are under the table = Los zapatos están debajo de la mesa | Los zapatos está debajo de la mesa | Los zapatos están encima de la mesa | Los zapatos están debajo del mesa
The key is on top of the box = La llave está encima de la caja | La llave están encima de la caja | La llave está encima del caja | La llave hay encima de la caja
The gas station is behind the supermarket = La gasolinera está detrás del supermercado | La gasolinera está detrás de el supermercado | La gasolinera hay detrás del supermercado | La gasolinera está enfrente del supermercado
The stadium is to the left of the gym = El estadio está a la izquierda del gimnasio | El estadio está a la derecha del gimnasio | El estadio está a la izquierda de el gimnasio | El estadio hay a la izquierda del gimnasio
The bathrooms are to the right = Los baños están a la derecha | Los baños está a la derecha | Los baños están a la izquierda | Los baños hay a la derecha
Are the stores far? = ¿Están lejos las tiendas? | ¿Está lejos las tiendas? | ¿Hay lejos las tiendas? | ¿Están lejos los tiendas?
Is the bank near? = ¿Está cerca el banco? | ¿Hay cerca el banco? | ¿Están cerca el banco? | ¿Está cerca la banco?
// --- where people are ---
I am near the museum = Estoy cerca del museo | Soy cerca del museo | Estoy cerca de el museo | Hay cerca del museo
We are across from the church = Estamos enfrente de la iglesia | Somos enfrente de la iglesia | Están enfrente de la iglesia | Estamos enfrente del iglesia
You are far from downtown (informal) = Estás lejos del centro | Eres lejos del centro | Está lejos del centro | Estás lejos de el centro
They are inside the store = Están dentro de la tienda | Son dentro de la tienda | Están dentro del tienda | Está dentro de la tienda
You all are next to the post office = Están al lado de la oficina de correos | Estamos al lado de la oficina de correos | Están al lado del oficina de correos | Son al lado de la oficina de correos

## level-es-ar-verbs
// --- every person ---
you (informal) work = trabajas | trabaja | trabajo | trabajan # trabajar
he works = trabaja | trabajas | trabajo | trabajan # trabajar
they work = trabajan | trabajamos | trabaja | trabajas # trabajar
I study = estudio | estudia | estudias | estudiamos # estudiar
you (formal) study = estudia | estudias | estudian | estudio # estudiar
they study = estudian | estudiamos | estudia | estudias # estudiar
I walk = camino | camina | caminas | caminamos # caminar
we walk = caminamos | caminan | camino | camina # caminar
you all walk = caminan | caminamos | caminas | camina # caminar
I cook = cocino | cocina | cocinas | cocinan # cocinar
she cooks = cocina | cocino | cocinas | cocinan # cocinar
we cook = cocinamos | cocinan | cocino | cocina # cocinar
I listen = escucho | escucha | escuchas | escuchamos # escuchar
he listens = escucha | escucho | escuchas | escuchan # escuchar
they listen = escuchan | escuchamos | escucha | escuchas # escuchar
you (informal) need = necesitas | necesita | necesito | necesitan # necesitar
we need = necesitamos | necesitan | necesito | necesita # necesitar
they need = necesitan | necesitamos | necesita | necesitas # necesitar
I buy = compro | compra | compras | compramos # comprar
you (informal) buy = compras | compra | compro | compran # comprar
they buy = compran | compramos | compra | compras # comprar
I arrive = llego | llega | llegas | llegamos # llegar
she arrives = llega | llego | llegas | llegan # llegar
you all arrive = llegan | llegamos | llegas | llega # llegar
I dance = bailo | baila | bailas | bailamos # bailar
she dances = baila | bailo | bailas | bailan # bailar
we dance = bailamos | bailan | bailo | baila # bailar
you (informal) sing = cantas | canta | canto | cantan # cantar
he sings = canta | canto | cantas | cantan # cantar
they sing = cantan | cantamos | canta | cantas # cantar
I help = ayudo | ayuda | ayudas | ayudamos # ayudar
you (formal) help = ayuda | ayudas | ayudan | ayudo # ayudar
we help = ayudamos | ayudan | ayudo | ayuda # ayudar
I travel = viajo | viaja | viajas | viajamos # viajar
you (informal) travel = viajas | viaja | viajo | viajan # viajar
we travel = viajamos | viajan | viajo | viaja # viajar
I watch = miro | mira | miras | miramos # mirar
he watches = mira | miro | miras | miran # mirar
you all watch = miran | miramos | miras | mira # mirar
you (informal) take = tomas | toma | tomo | toman # tomar
she takes = toma | tomo | tomas | toman # tomar
they take = toman | tomamos | toma | tomas # tomar
// --- the other -ar verbs ---
you (informal) practice = practicas | practica | practico | practican # practicar
we practice = practicamos | practican | practico | practica # practicar
I swim = nado | nada | nadas | nadamos # nadar
she swims = nada | nado | nadas | nadan # nadar
you (informal) clean = limpias | limpia | limpio | limpian # limpiar
they clean = limpian | limpiamos | limpia | limpias # limpiar
I teach = enseño | enseña | enseñas | enseñamos # enseñar
they teach = enseñan | enseñamos | enseña | enseñas # enseñar
he waits = espera | espero | esperas | esperan # esperar
we wait = esperamos | esperan | espero | espera # esperar
you (informal) look for = buscas | busca | busco | buscan # buscar
we look for = buscamos | buscan | busco | busca # buscar
I pay = pago | paga | pagas | pagamos # pagar
you all pay = pagan | pagamos | pagas | paga # pagar
she uses = usa | uso | usas | usan # usar
they use = usan | usamos | usa | usas # usar
I send = mando | manda | mandas | mandamos # mandar
I rest = descanso | descansa | descansas | descansamos # descansar
we rest = descansamos | descansan | descanso | descansa # descansar
I win = gano | gana | ganas | ganamos # ganar
you (informal) ask = preguntas | pregunta | pregunto | preguntan # preguntar
she asks = pregunta | pregunto | preguntas | preguntan # preguntar
I play (an instrument) = toco | toca | tocas | tocan # tocar
they play (an instrument) = tocan | tocamos | toca | tocas # tocar
// --- not ---
I don't work = No trabajo | Trabajo no | No trabaja | No trabajas
She doesn't dance = No baila | Baila no | No bailo | No bailan
They don't listen = No escuchan | Escuchan no | No escucha | No escuchamos
You don't study (informal) = No estudias | Estudias no | No estudia | No estudio
// --- questions ---
Do you (informal) work here? = ¿Trabajas aquí? | ¿Trabaja aquí? | ¿Trabajo aquí? | ¿Trabajan aquí?
Does she sing? = ¿Canta? | ¿Cantas? | ¿Canto? | ¿Cantan?
Do they dance? = ¿Bailan? | ¿Baila? | ¿Bailamos? | ¿Bailas?
Do you all travel a lot? = ¿Viajan mucho? | ¿Viajamos mucho? | ¿Viajas mucho? | ¿Viaja mucho?
Do you (formal) play the guitar? = ¿Toca usted la guitarra? | ¿Tocas usted la guitarra? | ¿Tocan usted la guitarra? | ¿Toco usted la guitarra?

## level-es-er-ir-verbs
// --- -er verbs: every person ---
you (formal) eat = come | comes | comen | como # comer
you all eat = comen | comemos | comes | come # comer
you (informal) drink = bebes | bebe | bebo | beben # beber
she drinks = bebe | bebo | bebes | beben # beber
we drink = bebemos | bebimos | beben | bebo # beber
they drink = beben | bebemos | bebe | bebes # beber
you (informal) read = lees | lee | leo | leen # leer
he reads = lee | leo | lees | leen # leer
we read = leemos | leimos | leen | leo # leer
I learn = aprendo | aprende | aprendes | aprendemos # aprender
she learns = aprende | aprendo | aprendes | aprenden # aprender
we learn = aprendemos | aprendimos | aprenden | aprendo # aprender
you all learn = aprenden | aprendemos | aprendes | aprende # aprender
you (informal) understand = comprendes | comprende | comprendo | comprenden # comprender
we understand = comprendemos | comprendimos | comprenden | comprendo # comprender
they understand = comprenden | comprendemos | comprende | comprendes # comprender
I run = corro | corre | corres | corremos # correr
you (informal) run = corres | corre | corro | corren # correr
they run = corren | corremos | corre | corres # correr
I sell = vendo | vende | vendes | vendemos # vender
she sells = vende | vendo | vendes | venden # vender
you all sell = venden | vendemos | vendes | vende # vender
you (formal) must = debe | debes | deben | debo # deber
we must = debemos | debimos | deben | debo # deber
they must = deben | debemos | debe | debes # deber
you (informal) believe = crees | cree | creo | creen # creer
she believes = cree | creo | crees | creen # creer
we believe = creemos | creimos | creen | creo # creer
they believe = creen | creemos | cree | crees # creer
I answer = respondo | responde | respondes | respondemos # responder
we answer = respondemos | respondimos | responden | respondo # responder
you all answer = responden | respondemos | respondes | responde # responder
// --- -ir verbs: every person ---
you (informal) live = vives | vive | vivo | viven # vivir
he lives = vive | vivo | vives | viven # vivir
they live = viven | vivimos | vive | vives # vivir
I write = escribo | escribe | escribes | escribimos # escribir
you (informal) write = escribes | escribe | escribo | escriben # escribir
they write = escriben | escribimos | escribe | escribes # escribir
you (informal) open = abres | abre | abro | abren # abrir
she opens = abre | abro | abres | abren # abrir
we open = abrimos | abremos | abren | abro # abrir
they open = abren | abrimos | abre | abres # abrir
I receive = recibo | recibe | recibes | recibimos # recibir
you (formal) receive = recibe | recibes | reciben | recibo # recibir
they receive = reciben | recibimos | recibe | recibes # recibir
I share = comparto | comparte | compartes | compartimos # compartir
she shares = comparte | comparto | compartes | comparten # compartir
we share = compartimos | compartemos | comparten | comparto # compartir
I decide = decido | decide | decides | decidimos # decidir
we decide = decidimos | decidemos | deciden | decido # decidir
they decide = deciden | decidimos | decide | decides # decidir
you (informal) go up = subes | sube | subo | suben # subir
we go up = subimos | subemos | suben | subo # subir
they go up = suben | subimos | sube | subes # subir
I attend = asisto | asiste | asistes | asistimos # asistir
we attend = asistimos | asistemos | asisten | asisto # asistir
they attend = asisten | asistimos | asiste | asistes # asistir
// --- not ---
We don't eat meat = No comemos carne | Comemos no carne | No comen carne | No como carne
She doesn't understand = No comprende | Comprende no | No comprendo | No comprenden
They don't live here = No viven aquí | Viven no aquí | No vive aquí | No vivimos aquí
You don't read a lot (informal) = No lees mucho | Lees no mucho | No lee mucho | No leo mucho
We don't write letters = No escribimos cartas | No escribemos cartas | No escriben cartas | Escribimos no cartas
// --- questions ---
Do you (formal) understand? = ¿Comprende usted? | ¿Comprendes usted? | ¿Comprenden usted? | ¿Comprendo usted?
Do they eat meat? = ¿Comen carne? | ¿Come carne? | ¿Comemos carne? | ¿Comes carne?
Does he live here? = ¿Vive aquí? | ¿Vives aquí? | ¿Vivo aquí? | ¿Viven aquí?
Do you all write emails? = ¿Escriben correos? | ¿Escribimos correos? | ¿Escribes correos? | ¿Escribe correos?
Do you (informal) drink juice? = ¿Bebes jugo? | ¿Bebe jugo? | ¿Bebo jugo? | ¿Beben jugo?
Where do they live? = ¿Dónde viven? | ¿Dónde vive? | ¿Dónde vivimos? | ¿Dónde vives?
Do you all sell shoes? = ¿Venden zapatos? | ¿Vendemos zapatos? | ¿Vendes zapatos? | ¿Vende zapatos?
Do you (informal) run in the park? = ¿Corres en el parque? | ¿Corre en el parque? | ¿Corro en el parque? | ¿Corren en el parque?

## level-es-questions
// --- the other forms ---
how much? (f.) = ¿cuánta? | ¿cuánto? | ¿cuántas? | ¿cuándo?
how many? (m.) = ¿cuántos? | ¿cuántas? | ¿cuánto? | ¿cuándo?
// --- qué: other persons ---
What do you (formal) eat? = ¿Qué come usted? | ¿Qué comes usted? | ¿Cuál come usted? | ¿Qué comen usted?
What do you all eat? = ¿Qué comen? | ¿Qué comemos? | ¿Cuál comen? | ¿Qué come?
What do we eat? = ¿Qué comemos? | ¿Qué comen? | ¿Cuál comemos? | ¿Qué como?
What does she study? = ¿Qué estudia? | ¿Qué estudias? | ¿Cuál estudia? | ¿Qué estudian?
What do they need? = ¿Qué necesitan? | ¿Qué necesita? | ¿Cuál necesitan? | ¿Qué necesitamos?
What do you (informal) sell? = ¿Qué vendes? | ¿Qué vende? | ¿Cuál vendes? | ¿Quién vendes?
What do you (informal) read? = ¿Qué lees? | ¿Qué lee? | ¿Cuál lees? | ¿Qué leen?
What does he write? = ¿Qué escribe? | ¿Qué escribes? | ¿Cuál escribe? | ¿Qué escriben?
What do I need? = ¿Qué necesito? | ¿Qué necesita? | ¿Cuál necesito? | ¿Qué necesitas?
What are they? (things) = ¿Qué son? | ¿Qué es? | ¿Quiénes son? | ¿Qué están?
What do playa and plaza mean? = ¿Qué significan playa y plaza? | ¿Qué significa playa y plaza? | ¿Cuáles significan playa y plaza? | ¿Qué significamos playa y plaza?
// --- cuál / cuáles ---
Which ones do you (informal) need? = ¿Cuáles necesitas? | ¿Cuál necesitas? | ¿Cuáles necesita? | ¿Quiénes necesitas?
Which one do you (formal) need? = ¿Cuál necesita usted? | ¿Cuáles necesita usted? | ¿Cuál necesitas usted? | ¿Quién necesita usted?
Which one do they buy? = ¿Cuál compran? | ¿Cuáles compran? | ¿Cuál compra? | ¿Quién compran?
Which ones do you all sell? = ¿Cuáles venden? | ¿Cuál venden? | ¿Cuáles vendemos? | ¿Cuáles vende?
What are the problems? = ¿Cuáles son los problemas? | ¿Cuál son los problemas? | ¿Qué son los problemas? | ¿Cuáles son las problemas?
Which ones are the new books? = ¿Cuáles son los libros nuevos? | ¿Cuál son los libros nuevos? | ¿Cuáles es los libros nuevos? | ¿Cuáles son las libros nuevas?
Which one is the cheap phone? = ¿Cuál es el celular barato? | ¿Cuáles es el celular barato? | ¿Cuál es la celular barata? | ¿Quién es el celular barato?
// --- quién / quiénes ---
Who is he? = ¿Quién es él? | ¿Quiénes es él? | ¿Qué es él? | ¿Quién está él?
Who are you? (informal) = ¿Quién eres? | ¿Quién es? | ¿Quiénes eres? | ¿Qué eres?
Who are you? (formal) = ¿Quién es usted? | ¿Quién eres usted? | ¿Quiénes es usted? | ¿Qué es usted?
Who are you all? = ¿Quiénes son ustedes? | ¿Quién son ustedes? | ¿Quiénes es ustedes? | ¿Quiénes somos ustedes?
Who speaks Spanish? (several people) = ¿Quiénes hablan español? | ¿Quién hablan español? | ¿Quiénes habla español? | ¿Quiénes hablamos español?
Who lives here? (one person) = ¿Quién vive aquí? | ¿Quiénes vive aquí? | ¿Quién vives aquí? | ¿Quién viven aquí?
Who cooks at home? (several people) = ¿Quiénes cocinan en casa? | ¿Quién cocinan en casa? | ¿Quiénes cocina en casa? | ¿Cuáles cocinan en casa?
Who is in the park? (several people) = ¿Quiénes están en el parque? | ¿Quién están en el parque? | ¿Quiénes son en el parque? | ¿Quiénes está en el parque?
Who are the teachers (f.)? = ¿Quiénes son las maestras? | ¿Quién son las maestras? | ¿Quiénes son los maestras? | ¿Quiénes están las maestras?
Who needs help? (one person) = ¿Quién necesita ayuda? | ¿Quién necesitas ayuda? | ¿Quiénes necesita ayuda? | ¿Qué necesita ayuda?
// --- dónde, adónde ---
Where does he work? = ¿Dónde trabaja? | ¿Adónde trabaja? | ¿Dónde trabajas? | ¿De dónde trabaja?
Where do they work? = ¿Dónde trabajan? | ¿Adónde trabajan? | ¿Dónde trabaja? | ¿Dónde trabajamos?
Where do you all live? = ¿Dónde viven ustedes? | ¿Adónde viven ustedes? | ¿Dónde vive ustedes? | ¿Dónde vivimos ustedes?
Where do we eat? = ¿Dónde comemos? | ¿Adónde comemos? | ¿Dónde comen? | ¿Cuándo comemos?
Where are they? (the keys) = ¿Dónde están? | ¿Dónde son? | ¿Dónde está? | ¿Adónde están?
Where do you (formal) travel to? = ¿Adónde viaja usted? | ¿De dónde viaja usted? | ¿Adónde viajas usted? | ¿Adónde viajan usted?
Where does she walk to? = ¿Adónde camina? | ¿De dónde camina? | ¿Adónde caminas? | ¿Cuándo camina?
Where do you all walk to? = ¿Adónde caminan? | ¿De dónde caminan? | ¿Adónde caminamos? | ¿Adónde camina?
// --- cuándo, cómo ---
When does she study? = ¿Cuándo estudia? | ¿Cuánto estudia? | ¿Cuándo estudias? | ¿Cómo estudia?
When do we arrive? = ¿Cuándo llegamos? | ¿Cuándo llegan? | ¿Cuánto llegamos? | ¿Dónde llegamos?
When do you (formal) work? = ¿Cuándo trabaja usted? | ¿Cuándo trabajas usted? | ¿Cuánto trabaja usted? | ¿Cuándo trabajan usted?
When do the trains arrive? = ¿Cuándo llegan los trenes? | ¿Cuándo llega los trenes? | ¿Cuánto llegan los trenes? | ¿Cuándo llegan las trenes?
When are the parties? = ¿Cuándo son las fiestas? | ¿Cuándo están las fiestas? | ¿Cuándo es las fiestas? | ¿Cuánto son las fiestas?
How are the kids? = ¿Cómo están los niños? | ¿Cómo está los niños? | ¿Qué están los niños? | ¿Cómo estamos los niños?
What are the teachers (m.) like? = ¿Cómo son los maestros? | ¿Cómo están los maestros? | ¿Qué son los maestros? | ¿Cómo es los maestros?
What is he like? = ¿Cómo es él? | ¿Cómo está él? | ¿Qué es él? | ¿Cómo eres él?
How do you all travel? = ¿Cómo viajan? | ¿Qué viajan? | ¿Cómo viajamos? | ¿Cómo viaja?
// --- por qué / porque ---
Why does he study Spanish? = ¿Por qué estudia español? | ¿Porque estudia español? | ¿Por qué estudias español? | ¿Por qué estudian español?
Why don't they eat? = ¿Por qué no comen? | ¿Porque no comen? | ¿Por qué comen no? | ¿Por qué no come?
Why are you all sad? = ¿Por qué están tristes? | ¿Porque están tristes? | ¿Por qué son tristes? | ¿Por qué están triste?
Why is she angry? = ¿Por qué está enojada? | ¿Porque está enojada? | ¿Por qué es enojada? | ¿Por qué está enojado?
Why don't you (formal) rest? = ¿Por qué no descansa usted? | ¿Porque no descansa usted? | ¿Por qué no descansas usted? | ¿Por qué descansa no usted?
Because they are tired = Porque están cansados | Por qué están cansados | Porque son cansados | Porque están cansado
Because we work a lot = Porque trabajamos mucho | Por qué trabajamos mucho | Porque trabajan mucho | Porque trabajamos muy
Because I'm sick = Porque estoy enfermo | Por qué estoy enfermo | Porque soy enfermo | Porque está enfermo || Porque estoy enferma | Por qué estoy enferma | Porque soy enferma | Porque está enferma
// --- cuánto, cuánta, cuántos, cuántas ---
How many books does she read? = ¿Cuántos libros lee? | ¿Cuántas libros lee? | ¿Cuánto libros lee? | ¿Cuántos libros lees?
How many letters do you write? (informal) = ¿Cuántas cartas escribes? | ¿Cuántos cartas escribes? | ¿Cuánta cartas escribes? | ¿Cuántas cartas escribe?
How many shirts do you all need? = ¿Cuántas camisas necesitan? | ¿Cuántos camisas necesitan? | ¿Cuánta camisas necesitan? | ¿Cuántas camisas necesitamos?
How much water do they drink? = ¿Cuánta agua beben? | ¿Cuánto agua beben? | ¿Cuántas agua beben? | ¿Cuánta agua bebe?
How much money do we need? = ¿Cuánto dinero necesitamos? | ¿Cuánta dinero necesitamos? | ¿Cuántos dinero necesitamos? | ¿Cuánto dinero necesitan?
How much fruit do they eat? = ¿Cuánta fruta comen? | ¿Cuánto fruta comen? | ¿Cuántas fruta comen? | ¿Cuánta fruta come?
How many languages does he speak? = ¿Cuántos idiomas habla? | ¿Cuántas idiomas habla? | ¿Cuánto idiomas habla? | ¿Cuántos idiomas hablas?
How many students are there? = ¿Cuántos estudiantes hay? | ¿Cuánto estudiantes hay? | ¿Cuántos estudiantes son? | ¿Cuántos estudiante hay?
How many houses are there? = ¿Cuántas casas hay? | ¿Cuántos casas hay? | ¿Cuánta casas hay? | ¿Cuántas casas están?
How much pizza do you (informal) eat? = ¿Cuánta pizza comes? | ¿Cuánto pizza comes? | ¿Cuántas pizza comes? | ¿Cuánta pizza come?
How much bread do you all buy? = ¿Cuánto pan compran? | ¿Cuánta pan compran? | ¿Cuántos pan compran? | ¿Cuánto pan compramos?
How much do you (informal) study? = ¿Cuánto estudias? | ¿Cuándo estudias? | ¿Cuánta estudias? | ¿Cuánto estudia?

## level-es-tener
// --- tener: every person ---
you (formal) have = tiene | tienes | tienen | tengo # tener
you all have = tienen | tenemos | tienes | tiene # tener
I have (with the pronoun) = yo tengo | yo tiene | yo teno | yo tienes # tener
you (informal) have (with the pronoun) = tú tienes | tú tenes | tú tiene | tú tengo # tener
she has (with the pronoun) = ella tiene | ella tienes | ella tene | ellas tiene # tener
we have (with the pronoun) = nosotros tenemos | nosotros tienemos | nosotros tienen | nosotros tengo # tener || nosotras tenemos | nosotras tienemos | nosotras tienen | nosotras tengo
they (f.) have (with the pronoun) = ellas tienen | ellas tenen | ellas tiene | ellas tenemos # tener
// --- not ---
I don't have = no tengo | tengo no | no tiene | no tienes # tener
you (informal) don't have = no tienes | tienes no | no tiene | no tengo # tener
she doesn't have = no tiene | tiene no | no tienes | no tienen # tener
we don't have = no tenemos | tenemos no | no tienemos | no tienen # tener
they don't have = no tienen | tienen no | no tenen | no tenemos # tener
// --- the family: other forms ---
the parents = los padres | las padres | los parientes | los padre
the sisters = las hermanas | los hermanas | las hermana | las hermosas
the children (sons and daughters) = los hijos | las hijos | los hijo | los hilos
the daughters = las hijas | los hijas | las hojas | las hija
the grandfather = el abuelo | la abuelo | el abuela | los abuelos
the grandmother = la abuela | el abuela | la abuelo | las abuelas
the aunt and uncle = los tíos | las tías | los tío | el tíos
the aunts = las tías | los tías | las tía | los tíos
the cousins (m.) = los primos | las primos | los primeros | los primo
the cousins (f.) = las primas | los primas | las primeras | las prima
the pets = las mascotas | los mascotas | las máscaras | las mascota
the families = las familias | los familias | las familia | las famosas
// --- family: other persons ---
You have a brother (informal) = Tienes un hermano | Tiene un hermano | Tienes una hermano | Tengo un hermano
You have two sons (formal) = Usted tiene dos hijos | Usted tienes dos hijos | Usted tienen dos hijos | Usted tiene dos hijo
She has three sisters = Tiene tres hermanas | Tienes tres hermanas | Tiene tres hermana | Tienen tres hermanas
We have two aunts = Tenemos dos tías | Tienemos dos tías | Tienen dos tías | Tenemos dos tíos
They have two pets = Tienen dos mascotas | Tenen dos mascotas | Tiene dos mascotas | Tienen dos mascota
You all have a big house = Tienen una casa grande | Tenemos una casa grande | Tienes una casa grande | Tienen un casa grande
I have many cousins = Tengo muchos primos | Tengo muchas primos | Tiene muchos primos | Tengo mucho primos
I don't have brothers or sisters = No tengo hermanos | Tengo no hermanos | No tiene hermanos | No tengo hermano
He doesn't have a pet = No tiene mascota | Tiene no mascota | No tienes mascota | No tienen mascota
We don't have a car = No tenemos carro | Tenemos no carro | No tienemos carro | No tienen carro
Does she have children? = ¿Tiene hijos? | ¿Tienes hijos? | ¿Tienen hijos? | ¿Tengo hijos?
Do they have cousins? = ¿Tienen primos? | ¿Tiene primos? | ¿Tenemos primos? | ¿Tienes primos?
Do you (formal) have children? = ¿Tiene usted hijos? | ¿Tienes usted hijos? | ¿Tienen usted hijos? | ¿Tengo usted hijos?
// --- age: other persons ---
How old is he? = ¿Cuántos años tiene? | ¿Cuántos años es? | ¿Cuántas años tiene? | ¿Cuántos años tienes?
How old are you? (formal) = ¿Cuántos años tiene usted? | ¿Cuántos años tienes usted? | ¿Cuántos años es usted? | ¿Cuántos años está usted?
How old are they? = ¿Cuántos años tienen? | ¿Cuántos años son? | ¿Cuántos años tiene? | ¿Cuántos años están?
We are thirteen years old = Tenemos trece años | Somos trece años | Estamos trece años | Tienen trece años
He is twenty = Tiene veinte años | Es veinte años | Tienes veinte años | Tiene veinte año
They are ten years old = Tienen diez años | Son diez años | Tiene diez años | Están diez años
You are eleven (informal) = Tienes once años | Eres once años | Tiene once años | Estás once años
// --- hungry, cold, afraid: other persons ---
You are hungry (informal) = Tienes hambre | Estás hambre | Eres hambre | Tiene hambre
He is hungry = Tiene hambre | Está hambre | Es hambre | Tienes hambre
We are hungry = Tenemos hambre | Estamos hambre | Somos hambre | Tienen hambre
I'm thirsty = Tengo sed | Estoy sed | Soy sed | Tiene sed
They are thirsty = Tienen sed | Están sed | Son sed | Tiene sed
You all feel cold = Tienen frío | Están frío | Tenemos frío | Tienen fría
I feel hot = Tengo calor | Estoy calor | Soy calor | Tengo color
You are sleepy (informal) = Tienes sueño | Estás sueño | Eres sueño | Tiene sueño
We are sleepy = Tenemos sueño | Estamos sueño | Tienen sueño | Tenemos sueños
I'm afraid = Tengo miedo | Estoy miedo | Soy miedo | Tengo medio
They are afraid = Tienen miedo | Están miedo | Tiene miedo | Tienen medio
She is right = Tiene razón | Está razón | Es razón | Tienes razón
We are right = Tenemos razón | Estamos razón | Somos razón | Tienen razón
You are right (formal) = Usted tiene razón | Usted tienes razón | Usted está razón | Usted es razón
They are in a hurry = Tienen prisa | Están prisa | Tiene prisa | Tienen prima
I'm lucky = Tengo suerte | Estoy suerte | Soy suerte | Tiene suerte
You all are lucky = Tienen suerte | Son suerte | Tenemos suerte | Tiene suerte
I'm not hungry = No tengo hambre | No estoy hambre | Tengo no hambre | No tiene hambre
Are you all thirsty? = ¿Tienen sed? | ¿Están sed? | ¿Tenemos sed? | ¿Tienes sed?
Does he feel cold? = ¿Tiene frío? | ¿Está frío? | ¿Tienes frío? | ¿Es frío?
// --- tener que: other persons ---
I have to work = Tengo que trabajar | Tengo trabajar | Tengo que trabajo | Tiene que trabajar
He has to study = Tiene que estudiar | Tiene estudiar | Tiene que estudia | Tienes que estudiar
You all have to eat = Tienen que comer | Tienen comer | Tienen que comen | Tenemos que comer
You (formal) have to rest = Usted tiene que descansar | Usted tienes que descansar | Usted tiene descansar | Usted tiene que descansa
They have to run = Tienen que correr | Tienen correr | Tienen que corren | Tiene que correr
We don't have to cook = No tenemos que cocinar | No tenemos cocinar | No tienemos que cocinar | No tienen que cocinar
Do you (informal) have to work? = ¿Tienes que trabajar? | ¿Tienes trabajar? | ¿Tiene que trabajar? | ¿Tienes que trabajas?

## level-es-possessives
// --- my, your, his, her, their ---
my house = mi casa | mis casa | me casa | mí casa
my sisters = mis hermanas | mi hermanas | mis hermana | tus hermanas
my shoes = mis zapatos | mi zapatos | mis zapato | sus zapatos
your (informal) book = tu libro | tú libro | tus libro | su libro
your (informal) sisters = tus hermanas | tu hermanas | tús hermanas | sus hermanas
your (informal) keys = tus llaves | tu llaves | sus llaves | tus llave
his brother = su hermano | sus hermano | tu hermano | él hermano
his books = sus libros | su libros | tus libros | sus libro
her mother = su madre | sus madre | tu madre | ella madre
her friends (f.) = sus amigas | su amigas | sus amigos | tus amigas
your (formal) house = su casa | tu casa | sus casa | usted casa
your (formal) keys = sus llaves | su llaves | tus llaves | sus llave
your (you all) teacher (m.) = su maestro | sus maestro | tu maestro | nuestro maestro
your (you all) books = sus libros | su libros | tus libros | nuestros libros
their dog = su perro | sus perro | sus perros | nuestro perro
their friends = sus amigos | su amigos | sus amigo | nuestros amigos
their daughters = sus hijas | su hijas | sus hijos | nuestras hijas
// --- our: four forms ---
our book = nuestro libro | nuestra libro | nuestros libro | su libro
our car = nuestro carro | nuestra carro | nuestros carro | nuestro carros
our family = nuestra familia | nuestro familia | nuestras familia | su familia
our mother = nuestra madre | nuestro madre | nuestras madre | nuestra madres
our books = nuestros libros | nuestras libros | nuestro libros | sus libros
our parents = nuestros padres | nuestras padres | nuestro padres | sus padres
our houses = nuestras casas | nuestros casas | nuestra casas | sus casas
our sisters = nuestras hermanas | nuestros hermanas | nuestra hermanas | nuestras hermanos
our city = nuestra ciudad | nuestro ciudad | nuestras ciudad | su ciudad
our hands = nuestras manos | nuestros manos | nuestra manos | sus manos
our problems = nuestros problemas | nuestras problemas | nuestro problemas | sus problemas
// --- de: whose? ---
my sister's books = los libros de mi hermana | las libros de mi hermana | mi hermana libros | los libros a mi hermana
the teacher's (f.) house = la casa de la maestra | la casa del maestra | el casa de la maestra | la casa a la maestra
the boys' ball = la pelota de los niños | la pelota del niños | la pelota de las niños | la pelota a los niños
our grandparents' dog = el perro de nuestros abuelos | el perro de nuestras abuelos | el perro de nuestro abuelos | el perro a nuestros abuelos
Whose are they? = ¿De quién son? | ¿Quién son? | ¿De quién es? | ¿De qué son?
// --- this, these ---
this dog = este perro | esta perro | ese perro | esto perro
this window = esta ventana | este ventana | esa ventana | esto ventana
this problem = este problema | esta problema | ese problema | esto problema
this city = esta ciudad | este ciudad | esa ciudad | esto ciudad
these books = estos libros | estas libros | esos libros | este libros
these houses = estas casas | estos casas | esas casas | esta casas
these hands = estas manos | estos manos | esas manos | esta manos
these days = estos días | estas días | esos días | este días
// --- that, those ---
that book = ese libro | esa libro | este libro | eso libro
that house = esa casa | ese casa | esta casa | eso casa
that day = ese día | esa día | este día | eso día
that girl = esa chica | ese chica | esta chica | eso chica
those shoes = esos zapatos | esas zapatos | estos zapatos | ese zapatos
those windows = esas ventanas | esos ventanas | estas ventanas | esa ventanas
those problems = esos problemas | esas problemas | estos problemas | ese problemas
those girls = esas chicas | esos chicas | estas chicas | esa chicas
// --- sentences ---
What is that? = ¿Qué es eso? | ¿Qué es ese? | ¿Qué es esto? | ¿Qué eso es?
This is my brother = Este es mi hermano | Esta es mi hermano | Este es mis hermano | Esto es mi hermano
These are my sisters = Estas son mis hermanas | Estos son mis hermanas | Estas son mi hermanas | Estas es mis hermanas
That is our house = Esa es nuestra casa | Ese es nuestra casa | Esa es nuestro casa | Esa es nuestras casa
Those are our books = Esos son nuestros libros | Esas son nuestros libros | Esos son nuestro libros | Esos es nuestros libros
Those are her shoes = Esos son sus zapatos | Esos son su zapatos | Esas son sus zapatos | Esos es sus zapatos
That is your dog (informal) = Ese es tu perro | Esa es tu perro | Ese es tú perro | Ese es tus perro
These are your books (formal) = Estos son sus libros | Estos son tus libros | Estos son su libros | Estas son sus libros
Your shoes are new (informal) = Tus zapatos son nuevos | Tu zapatos son nuevos | Tus zapatos son nuevas | Tus zapatos es nuevos
His sister is tall = Su hermana es alta | Sus hermana es alta | Su hermana es alto | Su hermana son alta
Their houses are big = Sus casas son grandes | Su casas son grandes | Sus casas son grande | Sus casas es grandes
Our dog is small = Nuestro perro es pequeño | Nuestra perro es pequeño | Nuestro perro es pequeña | Nuestros perro es pequeño
Our friends (f.) are funny = Nuestras amigas son chistosas | Nuestros amigas son chistosas | Nuestras amigas son chistosos | Nuestra amigas son chistosas
Where is your backpack? (informal) = ¿Dónde está tu mochila? | ¿Dónde está tú mochila? | ¿Dónde están tu mochila? | ¿Dónde está tus mochila?
Where are your parents? (formal) = ¿Dónde están sus padres? | ¿Dónde están tus padres? | ¿Dónde está sus padres? | ¿Dónde están su padres?
Whose keys are those? = ¿De quién son esas llaves? | ¿De quién es esas llaves? | ¿De quién son esos llaves? | ¿Quién son esas llaves?
Whose book is that? = ¿De quién es ese libro? | ¿De quién es esa libro? | ¿Quién es ese libro? | ¿De quién son ese libro?
These shoes are my brother's = Estos zapatos son de mi hermano | Estas zapatos son de mi hermano | Estos zapatos son mi hermano | Estos zapatos es de mi hermano
I need those books = Necesito esos libros | Necesito esas libros | Necesito eso libros | Necesito ese libros
She has her tickets = Tiene sus boletos | Tiene su boletos | Tiene tus boletos | Tienen sus boletos

## level-es-ir-irregular
// --- ir: every person ---
she goes = va | vas | van | voy # ir
you (formal) go = va | vas | voy | vamos # ir
I go to the park = Voy al parque | Voy a el parque | Va al parque | Voy en el parque
You go to the beach (informal) = Vas a la playa | Va a la playa | Vas al playa | Vas en la playa
She goes to the movies = Va al cine | Va a el cine | Vas al cine | Van al cine
We go to school = Vamos a la escuela | Van a la escuela | Vamos al escuela | Vemos a la escuela
You all go to the market = Van al mercado | Vamos al mercado | Van a el mercado | Va al mercado
I don't go to the gym = No voy al gimnasio | Voy no al gimnasio | No va al gimnasio | No voy a el gimnasio
Where is he going? = ¿Adónde va? | ¿Adónde vas? | ¿De dónde va? | ¿Adónde es?
Where are you all going? = ¿Adónde van? | ¿Adónde vamos? | ¿De dónde van? | ¿Adónde vas?
Where are we going? = ¿Adónde vamos? | ¿Adónde van? | ¿Adónde vemos? | ¿De dónde vamos?
Where are you going? (formal) = ¿Adónde va usted? | ¿Adónde vas usted? | ¿Adónde van usted? | ¿De dónde va usted?
// --- ir a + infinitive: every person ---
I'm going to dance = Voy a bailar | Voy bailar | Va a bailar | Voy a bailo
You're going to eat (informal) = Vas a comer | Vas comer | Va a comer | Vas a comes
He's going to win = Va a ganar | Va ganar | Vas a ganar | Va a gana
You're going to work (formal) = Usted va a trabajar | Usted vas a trabajar | Usted va trabajar | Usted va a trabaja
We're going to study = Vamos a estudiar | Vamos estudiar | Van a estudiar | Vamos a estudiamos
You all are going to travel = Van a viajar | Van viajar | Vamos a viajar | Van a viajan
They're going to sing = Van a cantar | Van cantar | Va a cantar | Van a cantan
She's not going to come = No va a venir | No va venir | No va a viene | No vas a venir
We're not going to go out = No vamos a salir | No vamos salir | No vamos a salimos | No van a salir
Are you going to study? (informal) = ¿Vas a estudiar? | ¿Vas estudiar? | ¿Va a estudiar? | ¿Vas a estudias?
Are they going to come? = ¿Van a venir? | ¿Van venir? | ¿Van a vienen? | ¿Vamos a venir?
What is she going to do? = ¿Qué va a hacer? | ¿Qué va hacer? | ¿Qué vas a hacer? | ¿Qué va a hace?
What are we going to do? = ¿Qué vamos a hacer? | ¿Qué vamos hacer? | ¿Qué van a hacer? | ¿Qué vamos a hacemos?
// --- hacer, poner, salir, traer: the other persons ---
he does = hace | haces | hago | hacen # hacer
they do = hacen | hacemos | hace | hagen # hacer
you (informal) put = pones | pone | pongo | ponen # poner
she puts = pone | pones | pongo | ponen # poner
we put = ponemos | ponimos | ponen | pongo # poner
they put = ponen | ponemos | pone | pongen # poner
you (informal) go out = sales | sale | salgo | salen # salir
they go out = salen | salimos | sale | salgen # salir
you (informal) bring = traes | trae | traigo | traen # traer
we bring = traemos | traimos | traen | traigo # traer
they bring = traen | traemos | trae | traigen # traer
// --- venir, decir: the other persons ---
you (informal) come = vienes | venes | viene | vengo # venir
he comes = viene | vene | vienes | vengo # venir
they come = vienen | venen | viene | venimos # venir
you (informal) say = dices | deces | dice | digo # decir
we say = decimos | dicimos | dicen | digo # decir
// --- saber, conocer, dar, ver: the other persons ---
you (informal) know (a fact) = sabes | sabe | sé | conoces # saber
she knows (a fact) = sabe | sé | sabes | conoce # saber
we know (a fact) = sabemos | sabimos | saben | conocemos # saber
they know (a fact) = saben | sabemos | sabe | conocen # saber
you (informal) know (a person or place) = conoces | conoce | conozco | sabes # conocer
he knows (a person or place) = conoce | conozce | conoces | sabe # conocer
we know (a person or place) = conocemos | conozcemos | conocen | sabemos # conocer
they know (a person or place) = conocen | conozcen | conoce | saben # conocer
you (informal) give = das | da | doy | dan # dar
she gives = da | das | doy | dan # dar
we give = damos | dan | doy | da # dar
they give = dan | damos | da | das # dar
you (informal) see = ves | ve | veo | ven # ver
he sees = ve | ves | veo | ven # ver
we see = vemos | vamos | ven | veo # ver
they see = ven | van | vemos | ve # ver
// --- sentences: other persons ---
You do your homework (informal) = Haces tu tarea | Hace tu tarea | Hago tu tarea | Haces tú tarea # hacer
They make a cake = Hacen un pastel | Hacemos un pastel | Hace un pastel | Hacen una pastel # hacer
She puts the book on the table = Pone el libro en la mesa | Pongo el libro en la mesa | Pones el libro en la mesa | Pone la libro en la mesa # poner
We go out with our friends = Salimos con nuestros amigos | Salemos con nuestros amigos | Salen con nuestros amigos | Salimos con nuestro amigos # salir
They bring the drinks = Traen las bebidas | Traemos las bebidas | Trae las bebidas | Traen los bebidas # traer
He comes with his brother = Viene con su hermano | Vene con su hermano | Vengo con su hermano | Viene con sus hermano # venir
You always tell the truth (informal) = Siempre dices la verdad | Siempre dice la verdad | Siempre digo la verdad | Siempre deces la verdad # decir
We don't know = No sabemos | No conocemos | No saben | No sé # saber
Do you know the answer? (informal) = ¿Sabes la respuesta? | ¿Sabe la respuesta? | ¿Sé la respuesta? | ¿Sabes el respuesta? # saber
Do you know my sister? (informal) = ¿Conoces a mi hermana? | ¿Sabes a mi hermana? | ¿Conoce a mi hermana? | ¿Conozco a mi hermana? # conocer
They know this city = Conocen esta ciudad | Saben esta ciudad | Conoce esta ciudad | Conocen este ciudad # conocer
She gives her opinion = Da su opinión | Doy su opinión | Das su opinión | Da sus opinión # dar
We see the mountains = Vemos las montañas | Vamos las montañas | Ven las montañas | Vemos los montañas # ver
What do they do on weekends? = ¿Qué hacen los fines de semana? | ¿Qué hace los fines de semana? | ¿Qué hacemos los fines de semana? | ¿Qué hacen las fines de semana?
What do you all say? = ¿Qué dicen? | ¿Qué decen? | ¿Qué dices? | ¿Qué decimos? # decir
Is she coming? = ¿Viene? | ¿Vienes? | ¿Vene? | ¿Vienen? # venir
I don't go out at night = No salgo en la noche | No salo en la noche | No sale en la noche | Salgo no en la noche # salir

## level-es-stem-change
// --- e > ie: the other persons ---
you (informal) want = quieres | queres | quiere | quiero # querer
she wants = quiere | quere | quieres | quieren # querer
they want = quieren | queren | quiere | queremos # querer
I think = pienso | penso | piensa | pensamos # pensar
we think = pensamos | piensamos | piensan | pienso # pensar
they think = piensan | pensan | piensa | pensamos # pensar
you (informal) start = empiezas | empezas | empieza | empiezo # empezar
we start = empezamos | empiezamos | empiezan | empiezo # empezar
they start = empiezan | empezan | empieza | empezamos # empezar
I prefer = prefiero | prefero | prefiere | preferimos # preferir
you (informal) prefer = prefieres | preferes | prefiere | prefiero # preferir
we prefer = preferimos | prefierimos | prefieren | preferemos # preferir
you (informal) understand = entiendes | entendes | entiende | entiendo # entender
we understand = entendemos | entiendemos | entienden | entiendo # entender
they understand = entienden | entenden | entiende | entendemos # entender
I close = cierro | cerro | cierra | cerramos # cerrar
she closes = cierra | cerra | cierras | cierran # cerrar
// --- o > ue: the other persons ---
you (informal) can = puedes | podes | puede | puedo # poder
he can = puede | pode | puedes | pueden # poder
they can = pueden | poden | puede | podemos # poder
you (informal) sleep = duermes | dormes | duerme | duermo # dormir
she sleeps = duerme | dorme | duermes | duermen # dormir
we sleep = dormimos | duermimos | duermen | dormemos # dormir
I come back = vuelvo | volvo | vuelve | volvemos # volver
we come back = volvemos | vuelvemos | vuelven | vuelvo # volver
they come back = vuelven | volven | vuelve | volvemos # volver
you (informal) find = encuentras | encontras | encuentra | encuentro # encontrar
we find = encontramos | encuentramos | encuentran | encuentro # encontrar
they find = encuentran | encontran | encuentra | encontramos # encontrar
you (informal) have lunch = almuerzas | almorzas | almuerza | almuerzo # almorzar
she has lunch = almuerza | almorza | almuerzas | almuerzan # almorzar
they have lunch = almuerzan | almorzan | almuerza | almorzamos # almorzar
// --- e > i: the other persons ---
you (informal) ask for = pides | pedes | pide | pido # pedir
we ask for = pedimos | pidimos | piden | pido # pedir
they ask for = piden | peden | pide | pedimos # pedir
I repeat = repito | repeto | repite | repetimos # repetir
we repeat = repetimos | repitimos | repiten | repito # repetir
they repeat = repiten | repeten | repite | repetimos # repetir
I serve = sirvo | servo | sirve | servimos # servir
she serves = sirve | serve | sirves | sirven # servir
we serve = servimos | sirvimos | sirven | sirvo # servir
you (informal) follow = sigues | segues | sigue | sigo # seguir
he follows = sigue | segue | sigues | siguen # seguir
we follow = seguimos | siguemos | siguen | sigo # seguir
they follow = siguen | seguen | sigue | seguimos # seguir
// --- jugar: the other persons ---
you (informal) play = juegas | jugas | juega | juego # jugar
he plays = juega | juga | juegas | juegan # jugar
they play = juegan | jugan | juega | jugamos # jugar
// --- sentences: other persons ---
You want to sleep (formal) = Usted quiere dormir | Usted quieres dormir | Usted quiere duerme | Usted quere dormir
She doesn't want to play = No quiere jugar | No quere jugar | No quiere juega | No quieren jugar
They want to come back = Quieren volver | Queren volver | Quieren vuelven | Quiere volver
I can't come = No puedo venir | No podo venir | No puedo vengo | No puede venir
You all can go = Pueden ir | Poden ir | Podemos ir | Pueden van
She can swim = Puede nadar | Pode nadar | Puedo nadar | Puede nada # poder
Can we play? = ¿Podemos jugar? | ¿Puedemos jugar? | ¿Podemos jugamos? | ¿Pueden jugar?
We don't understand the question = No entendemos la pregunta | No entiendemos la pregunta | No entienden la pregunta | No entendemos el pregunta # entender
Do you understand? (informal) = ¿Entiendes? | ¿Entiende? | ¿Entendes? | ¿Entiendo? # entender
The classes start now = Las clases empiezan ahora | Las clases empezan ahora | Las clases empieza ahora | Los clases empiezan ahora # empezar
What do you all think? = ¿Qué piensan? | ¿Qué pensan? | ¿Qué piensas? | ¿Qué pensamos? # pensar
What does she prefer? = ¿Qué prefiere? | ¿Qué prefere? | ¿Qué prefieres? | ¿Qué prefieren? # preferir
The stores close early = Las tiendas cierran temprano | Las tiendas cerran temprano | Las tiendas cierra temprano | Los tiendas cierran temprano # cerrar
How much does the ticket cost? = ¿Cuánto cuesta el boleto? | ¿Cuánto cuestan el boleto? | ¿Cuánto costa el boleto? | ¿Cuánta cuesta el boleto? # costar
We sleep eight hours = Dormimos ocho horas | Duermimos ocho horas | Duermen ocho horas | Dormimos ocho hora # dormir
When do they come back? = ¿Cuándo vuelven? | ¿Cuándo volven? | ¿Cuándo vuelve? | ¿Cuándo volvemos? # volver
She can't find her keys = No encuentra sus llaves | No encontra sus llaves | No encuentro sus llaves | No encuentra su llaves # encontrar
Where do you have lunch? (informal) = ¿Dónde almuerzas? | ¿Dónde almorzas? | ¿Dónde almuerza? | ¿Dónde almuerzo? # almorzar
We order a pizza = Pedimos una pizza | Pidimos una pizza | Piden una pizza | Pedimos un pizza # pedir
The students repeat the words = Los estudiantes repiten las palabras | Los estudiantes repeten las palabras | Los estudiantes repite las palabras | Los estudiantes repiten los palabras # repetir
The waiters serve the food = Los meseros sirven la comida | Los meseros serven la comida | Los meseros sirve la comida | Los meseros servimos la comida # servir
They follow the map = Siguen el mapa | Seguen el mapa | Sigue el mapa | Siguen la mapa # seguir
We play soccer = Jugamos al fútbol | Juegamos al fútbol | Juegan al fútbol | Juego al fútbol # jugar
Do you play video games? (informal) = ¿Juegas videojuegos? | ¿Jugas videojuegos? | ¿Juega videojuegos? | ¿Juego videojuegos? # jugar
I'm going to sleep = Voy a dormir | Voy dormir | Voy a duermo | Va a dormir
They're going to play = Van a jugar | Van jugar | Van a juegan | Vamos a jugar

## level-es-time-weather
// --- other hours ---
It's five o'clock = Son las cinco | Es las cinco | Son los cinco | Es la cinco
It's twelve o'clock = Son las doce | Es las doce | Son las dos | Son los doce
It's one thirty = Es la una y media | Son la una y media | Es las una y media | Es la una y medio
It's a quarter past one = Es la una y cuarto | Son las una y cuarto | Es la una y cuatro | Es la uno y cuarto
It's six thirty = Son las seis y media | Es las seis y media | Son las seis y medio | Son las siete y media
It's a quarter past ten = Son las diez y cuarto | Son las diez y cuatro | Es las diez y cuarto | Son las diez y cuarta
It's ten past three = Son las tres y diez | Son las diez y tres | Es las tres y diez | Son las tres menos diez
It's twenty past eleven = Son las once y veinte | Es las once y veinte | Son las once menos veinte | Son las doce y veinte
It's a quarter to six = Son las seis menos cuarto | Son las cinco menos cuarto | Son las seis y cuarto | Es las seis menos cuarto
It's five to one = Es la una menos cinco | Son las una menos cinco | Es la una y cinco | Es la cinco menos una
It's twenty to nine = Son las nueve menos veinte | Son las ocho menos veinte | Son las nueve y veinte | Es las nueve menos veinte
It's midnight = Es medianoche | Es mediodía | Son medianoche | Está medianoche
at one = a la una | a las una | en la una | a la uno
at five thirty = a las cinco y media | a la cinco y media | en las cinco y media | a las cinco y medio
at three in the afternoon = a las tres de la tarde | a las tres de la mañana | a la tres de la tarde | a las tres de tarde
at ten at night = a las diez de la noche | a las diez de la mañana | a la diez de la noche | a las diez de noche
at what time? = ¿a qué hora? | ¿qué hora? | ¿en qué hora? | ¿a cuál hora?
At what time do the classes start? = ¿A qué hora empiezan las clases? | ¿Qué hora empiezan las clases? | ¿A qué hora empieza las clases? | ¿En qué hora empiezan las clases?
At what time do you have lunch? (informal) = ¿A qué hora almuerzas? | ¿Qué hora almuerzas? | ¿A qué hora almuerza? | ¿A qué hora almorzas?
We have lunch at two = Almorzamos a las dos | Almorzamos a la dos | Almorzamos en las dos | Almuerzamos a las dos
The movies start at eight = Las películas empiezan a las ocho | Las películas empieza a las ocho | Las películas empiezan a la ocho | Las películas empiezan en las ocho
The bank closes at four = El banco cierra a las cuatro | El banco cierra a la cuatro | El banco cierra en las cuatro | El banco cerra a las cuatro
They come back at one = Vuelven a la una | Vuelven a las una | Vuelven en la una | Volven a la una
// --- other days ---
on Tuesday = el martes | en martes | los martes | a martes
on Wednesday = el miércoles | en miércoles | la miércoles | a miércoles
on Sunday = el domingo | en domingo | la domingo | los domingos
on Fridays = los viernes | el viernes | en viernes | las viernes
on Thursdays = los jueves | las jueves | en jueves | el jueves
on Sundays = los domingos | el domingos | las domingos | en domingos
Today is Monday = Hoy es lunes | Hoy está lunes | Hoy son lunes | Hoy es martes
Today is Wednesday = Hoy es miércoles | Hoy está miércoles | Hoy es martes | Hoy son miércoles
Tomorrow is Saturday = Mañana es sábado | Mañana está sábado | Mañana es domingo | Hoy es sábado
Tomorrow is Thursday = Mañana es jueves | Mañana es martes | Mañana está jueves | Hoy es jueves
What day is tomorrow? = ¿Qué día es mañana? | ¿Qué día está mañana? | ¿Qué días es mañana? | ¿Qué día es hoy?
// --- other months, plurals ---
February = febrero | enero | viernes | fébrero
May = mayo | marzo | junio | maya
July = julio | junio | jueves | enero
October = octubre | agosto | ocho | noviembre
December = diciembre | noviembre | septiembre | diez
in January = en enero | el enero | a enero | en junio
in the summer = en el verano | en la verano | en el invierno | a el verano
in the spring = en la primavera | en el primavera | en el verano | a la primavera
the days = los días | las días | los día | los dias
the weeks = las semanas | los semanas | las semana | los meses
the months = los meses | los mes | las meses | los méses
the weekends = los fines de semana | los fin de semana | las fines de semana | los fines de semanas
// --- other dates ---
Today is May first = Hoy es el primero de mayo | Hoy es la primera de mayo | Hoy es el mayo primero | Hoy está el primero de mayo
Today is June tenth = Hoy es el diez de junio | Hoy es el junio diez | Hoy es el diez de julio | Hoy es el diez del junio
My birthday is December fifth = Mi cumpleaños es el cinco de diciembre | Mi cumpleaños es el diciembre cinco | Mi cumpleaños es el cinco del diciembre | Mi cumpleaños está el cinco de diciembre
The party is on February twentieth = La fiesta es el veinte de febrero | La fiesta es en veinte de febrero | La fiesta es el febrero veinte | La fiesta está el veinte de febrero
The party is on Saturday = La fiesta es el sábado | La fiesta es en sábado | La fiesta está el sábado | La fiesta es los sábado
When is your birthday? (informal) = ¿Cuándo es tu cumpleaños? | ¿Cuándo está tu cumpleaños? | ¿Cuánto es tu cumpleaños? | ¿Cuándo es tú cumpleaños?
// --- other numbers ---
thirty-two = treinta y dos | trenta y dos | treinta dos | trece y dos
forty-five = cuarenta y cinco | cuarenta cinco | catorce y cinco | cuarenta y quince
one hundred fifty = ciento cincuenta | cien cincuenta | ciento y cincuenta | cientos cincuenta
three hundred = trescientos | tres cientos | tres cien | trecientos
seven hundred = setecientos | sietecientos | siete cientos | setenta
two thousand = dos mil | dos miles | dos mils | doscientos
two hundred girls = doscientas chicas | doscientos chicas | dos cientas chicas | doscienta chicas
// --- weather: other forms ---
It's not cold = No hace frío | No es frío | Hace no frío | No tiene frío
It's very hot = Hace mucho calor | Hace muy calor | Es mucho calor | Hace mucha calor
It's very sunny = Hace mucho sol | Hace muy sol | Es mucho sol | Está mucho sol
It's very windy = Hace mucho viento | Hace muy viento | Es mucho viento | Hace mucha viento
The weather is bad = Hace mal tiempo | Hace malo tiempo | Es mal tiempo | Hace buen tiempo
Is it cold? = ¿Hace frío? | ¿Es frío? | ¿Tiene frío? | ¿Hace fría?
It's not raining = No llueve | No lluvia | Llueve no | No llueven
It's going to rain = Va a llover | Va llover | Va a llueve | Van a llover
It's going to snow = Va a nevar | Va nevar | Va a nieva | Va a nievar
It's going to be cold = Va a hacer frío | Va a ser frío | Va hacer frío | Va a hace frío
It snows a lot in January = Nieva mucho en enero | Nieve mucho en enero | Nieva muy en enero | Nievan mucho en enero
It doesn't rain in the summer = No llueve en el verano | No lluvia en el verano | No llueve en la verano | Llueve no en el verano
It's cloudy today = Hoy está nublado | Hoy es nublado | Hoy hace nublado | Hoy está nublada
It's hot in August = Hace calor en agosto | Es calor en agosto | Hace caliente en agosto | Hace calor en el agosto
It's cold in the winter = Hace frío en el invierno | Es frío en el invierno | Hace frío en la invierno | Hace fría en el invierno
It's twenty degrees = Hace veinte grados | Es veinte grados | Hace veinte grado | Hace doce grados

## level-es-gustar
// --- gustar: every person, one thing or many ---
I like the beach = Me gusta la playa | Me gustan la playa | Yo gusto la playa | Me gusta playa
I like cats = Me gustan los gatos | Me gusta los gatos | Gusto los gatos | Me gustan gatos
You like dogs (informal) = Te gustan los perros | Te gusta los perros | Te gustas los perros | Le gustan los perros
You like to read (informal) = Te gusta leer | Te gustan leer | Te gustas leer | Tú gustas leer
He likes video games = Le gustan los videojuegos | Le gusta los videojuegos | Les gustan los videojuegos | Él gusta los videojuegos
She likes music = Le gusta la música | Le gustan la música | Les gusta la música | Ella gusta la música
You like the beach (formal) = Le gusta la playa | Te gusta la playa | Les gusta la playa | Le gustan la playa
You like animals (formal) = Le gustan los animales | Te gustan los animales | Le gusta los animales | Les gustan los animales
We like dogs = Nos gustan los perros | Nos gusta los perros | Nos gustamos los perros | Les gustan los perros
We like to dance = Nos gusta bailar | Nos gustan bailar | Nos gustamos bailar | Les gusta bailar
They like soccer = Les gusta el fútbol | Les gustan el fútbol | Le gusta el fútbol | Ellos gustan el fútbol
They like to travel = Les gusta viajar | Les gustan viajar | Le gusta viajar | Ellos gustan viajar
You all like pizza = Les gusta la pizza | Les gustan la pizza | Nos gusta la pizza | Te gusta la pizza
You all like horses = Les gustan los caballos | Les gusta los caballos | Nos gustan los caballos | Te gustan los caballos
// --- not ---
I don't like coffee = No me gusta el café | No me gustan el café | Me no gusta el café | No gusto el café
You don't like cats (informal) = No te gustan los gatos | No te gusta los gatos | Te no gustan los gatos | No le gustan los gatos
He doesn't like to dance = No le gusta bailar | No le gustan bailar | Le no gusta bailar | No les gusta bailar
She doesn't like vegetables = No le gustan las verduras | No le gusta las verduras | No les gustan las verduras | Le no gustan las verduras
We don't like to wait = No nos gusta esperar | No nos gustan esperar | No nos gustamos esperar | Nos no gusta esperar
They don't like Mondays = No les gustan los lunes | No les gusta los lunes | No le gustan los lunes | Les no gustan los lunes
You all don't like the rain = No les gusta la lluvia | No les gustan la lluvia | No nos gusta la lluvia | Les no gusta la lluvia
// --- questions ---
Do you like dogs? (formal) = ¿Le gustan los perros? | ¿Te gustan los perros? | ¿Le gusta los perros? | ¿Les gustan los perros?
Do you like to sing? (informal) = ¿Te gusta cantar? | ¿Te gustas cantar? | ¿Te gustan cantar? | ¿Le gusta cantar?
Does he like chocolate? = ¿Le gusta el chocolate? | ¿Les gusta el chocolate? | ¿Le gustan el chocolate? | ¿Él gusta el chocolate?
Does she like horror movies? = ¿Le gustan las películas de terror? | ¿Le gusta las películas de terror? | ¿Les gustan las películas de terror? | ¿Te gustan las películas de terror?
Do they like the beach? = ¿Les gusta la playa? | ¿Le gusta la playa? | ¿Les gustan la playa? | ¿Nos gusta la playa?
Do you all like video games? = ¿Les gustan los videojuegos? | ¿Les gusta los videojuegos? | ¿Nos gustan los videojuegos? | ¿Te gustan los videojuegos?
What does she like to do? = ¿Qué le gusta hacer? | ¿Qué le gustan hacer? | ¿Qué les gusta hacer? | ¿Qué ella gusta hacer?
What do you all like to do? = ¿Qué les gusta hacer? | ¿Qué les gustan hacer? | ¿Qué nos gusta hacer? | ¿Qué te gusta hacer?
Who likes dogs? = ¿A quién le gustan los perros? | ¿Quién le gustan los perros? | ¿A quién le gusta los perros? | ¿A quién gustan los perros?
// --- a + pronoun ---
I like pizza (with a + pronoun) = A mí me gusta la pizza | Yo me gusta la pizza | A mí gusta la pizza | A me me gusta la pizza
I like dogs (with a + pronoun) = A mí me gustan los perros | Yo me gustan los perros | A mí me gusta los perros | A me me gustan los perros
You like to sing (informal, with a + pronoun) = A ti te gusta cantar | A tú te gusta cantar | Tú te gusta cantar | A ti le gusta cantar
You like cats (informal, with a + pronoun) = A ti te gustan los gatos | A tú te gustan los gatos | A ti te gusta los gatos | Tú te gustan los gatos
He likes to read (with a + pronoun) = A él le gusta leer | Él le gusta leer | A él les gusta leer | A él te gusta leer
She likes cats (with a + pronoun) = A ella le gustan los gatos | Ella le gustan los gatos | A ella le gusta los gatos | A ella les gustan los gatos
You like coffee (formal, with a + pronoun) = A usted le gusta el café | Usted le gusta el café | A usted te gusta el café | A usted les gusta el café
We like the beach (with a + pronoun) = A nosotros nos gusta la playa | Nosotros nos gusta la playa | A nosotros nos gustan la playa | A nosotros les gusta la playa || A nosotras nos gusta la playa | Nosotras nos gusta la playa | A nosotras nos gustan la playa | A nosotras les gusta la playa
They (m.) like video games (with a + pronoun) = A ellos les gustan los videojuegos | Ellos les gustan los videojuegos | A ellos le gustan los videojuegos | A ellos les gusta los videojuegos
They (f.) like to dance (with a + pronoun) = A ellas les gusta bailar | Ellas les gusta bailar | A ellas le gusta bailar | A ellas les gustan bailar
You all like music (with a + pronoun) = A ustedes les gusta la música | Ustedes les gusta la música | A ustedes le gusta la música | A ustedes nos gusta la música
And you? (informal, after Me gusta) = ¿Y a ti? | ¿Y a tú? | ¿Y ti? | ¿Y a te?
My sisters like to sing = A mis hermanas les gusta cantar | Mis hermanas les gusta cantar | A mis hermanas le gusta cantar | A mis hermanas les gustan cantar
Luis likes cars = A Luis le gustan los carros | Luis le gustan los carros | A Luis le gusta los carros | A Luis les gustan los carros
My mom doesn't like noise = A mi mamá no le gusta el ruido | Mi mamá no le gusta el ruido | A mi mamá no les gusta el ruido | A mi mamá no le gustan el ruido
// --- encantar: every person ---
I love dogs = Me encantan los perros | Me encanta los perros | Encanto los perros | Me encantan perros
You love to dance (informal) = Te encanta bailar | Te encantas bailar | Te encantan bailar | Le encanta bailar
You love horses (informal) = Te encantan los caballos | Te encanta los caballos | Te encantas los caballos | Le encantan los caballos
He loves pizza = Le encanta la pizza | Le encantan la pizza | Les encanta la pizza | Él encanta la pizza
She loves animals = Le encantan los animales | Le encanta los animales | Les encantan los animales | Ella encanta los animales
You love this song (formal) = Le encanta esta canción | Te encanta esta canción | Le encantan esta canción | Le encanta este canción
We love to travel = Nos encanta viajar | Nos encantamos viajar | Nos encantan viajar | Les encanta viajar
We love your cookies (informal) = Nos encantan tus galletas | Nos encanta tus galletas | Nos encantamos tus galletas | Nos encantan tu galletas
They love chocolate = Les encanta el chocolate | Les encantan el chocolate | Le encanta el chocolate | Ellos encantan el chocolate
You all love video games = Les encantan los videojuegos | Les encanta los videojuegos | Nos encantan los videojuegos | Te encantan los videojuegos
// --- doler: every person ---
My stomach hurts = Me duele el estómago | Me duele mi estómago | Me duelen el estómago | Me dole el estómago
My legs hurt = Me duelen las piernas | Me duele las piernas | Me duelen mis piernas | Me dolen las piernas
Your head hurts (informal) = Te duele la cabeza | Te duele tu cabeza | Te duelen la cabeza | Le duele la cabeza
Do your feet hurt? (informal) = ¿Te duelen los pies? | ¿Te duele los pies? | ¿Te duelen tus pies? | ¿Le duelen los pies?
His tooth hurts = Le duele el diente | Les duele el diente | Le duelen el diente | Le duele la diente
Her arms hurt = Le duelen los brazos | Le duele los brazos | Les duelen los brazos | Le dolen los brazos
Does your throat hurt? (formal) = ¿Le duele la garganta? | ¿Te duele la garganta? | ¿Le duelen la garganta? | ¿Le duele el garganta?
Our feet hurt = Nos duelen los pies | Nos duele los pies | Nos dolemos los pies | Les duelen los pies
They have a headache = Les duele la cabeza | Le duele la cabeza | Les duelen la cabeza | Les dolen la cabeza
Their legs hurt = Les duelen las piernas | Les duele las piernas | Le duelen las piernas | Les duelen los piernas
My throat doesn't hurt = No me duele la garganta | No me duelen la garganta | Me no duele la garganta | No me duele mi garganta
My grandmother's back hurts = A mi abuela le duele la espalda | Mi abuela le duele la espalda | A mi abuela les duele la espalda | A mi abuela le duelen la espalda
// --- interesar, molestar, faltar, importar: other persons ---
He is interested in history = Le interesa la historia | Le interesan la historia | Les interesa la historia | Él interesa la historia
We are interested in sports = Nos interesan los deportes | Nos interesa los deportes | Nos interesamos los deportes | Les interesan los deportes
The noise bothers them = Les molesta el ruido | Le molesta el ruido | Les molestan el ruido | Ellos molestan el ruido
You are one dollar short (informal) = Te falta un dólar | Te faltan un dólar | Te faltas un dólar | Le falta un dólar
They are missing two players = Les faltan dos jugadores | Les falta dos jugadores | Le faltan dos jugadores | Les faltan dos jugador
She doesn't care = No le importa | No le importan | No les importa | Le no importa
Grades matter to them = Les importan las notas | Les importa las notas | Le importan las notas | Les importan los notas

## level-es-reflexive
// --- levantarse, despertarse ---
he gets up = se levanta | se levanto | me levanta | se levantan # levantarse
they get up = se levantan | se levanta | nos levantan | se levantamos # levantarse
you (formal) get up = se levanta | te levantas | se levantas | te levanta # levantarse
you all get up = se levantan | te levantan | se levantas | nos levantamos # levantarse
I wake up = me despierto | me desperto | me despierta | se despierto # despertarse
you (informal) wake up = te despiertas | te despertas | te despierta | se despiertas # despertarse
you all wake up = se despiertan | se despertan | nos despertamos | te despiertas # despertarse
// --- ducharse, bañarse ---
you (informal) shower = te duchas | te ducha | se duchas | me duchas # ducharse
he showers = se ducha | se ducho | me ducha | se duchan # ducharse
we shower = nos duchamos | nos duchan | se duchamos | nos ducha # ducharse
they shower = se duchan | se ducha | nos duchan | se duchamos # ducharse
you (informal) take a bath = te bañas | te baña | se bañas | me bañas # bañarse
we take a bath = nos bañamos | nos bañan | se bañamos | nos baña # bañarse
they take a bath = se bañan | se baña | nos bañan | te bañan # bañarse
// --- vestirse, acostarse ---
you (informal) get dressed = te vistes | te vestes | te viste | se vistes # vestirse
she gets dressed = se viste | se veste | se visten | me viste # vestirse
we get dressed = nos vestimos | nos vistimos | nos vestemos | se visten # vestirse
he goes to bed = se acuesta | se acosta | se acuestan | me acuesta # acostarse
they go to bed = se acuestan | se acostan | se acuesta | nos acuestan # acostarse
you all go to bed = se acuestan | se acuestas | nos acostamos | te acuestas # acostarse
// --- peinarse, afeitarse, maquillarse ---
you (informal) comb your hair = te peinas | te peina | se peinas | me peinas # peinarse
she combs her hair = se peina | se peino | me peina | se peinan # peinarse
we comb our hair = nos peinamos | nos peinan | se peinamos | nos peina # peinarse
they comb their hair = se peinan | se peina | nos peinan | se peinamos # peinarse
you (informal) shave = te afeitas | te afeita | se afeitas | me afeitas # afeitarse
he shaves = se afeita | se afeito | me afeita | se afeitan # afeitarse
they shave = se afeitan | se afeita | nos afeitan | se afeitamos # afeitarse
I put on makeup = me maquillo | me maquilla | se maquillo | te maquillas # maquillarse
you (informal) put on makeup = te maquillas | te maquilla | se maquillas | me maquillas # maquillarse
they (f.) put on makeup = se maquillan | se maquilla | nos maquillan | se maquillamos # maquillarse
// --- sentirse, divertirse, quedarse, preocuparse ---
I feel = me siento | me sento | me siente | se siento # sentirse
you (informal) feel = te sientes | te sentes | te siente | se sientes # sentirse
we feel = nos sentimos | nos sientimos | nos sentemos | se sienten # sentirse
they feel = se sienten | se senten | se siente | nos sienten # sentirse
you (informal) have fun = te diviertes | te divertes | te divierte | se diviertes # divertirse
he has fun = se divierte | se diverte | se divierten | me divierte # divertirse
they have fun = se divierten | se diverten | se divierte | nos divierten # divertirse
I stay = me quedo | me queda | se quedo | te quedas # quedarse
she stays = se queda | se quedo | me queda | se quedan # quedarse
we stay = nos quedamos | nos quedan | se quedamos | nos queda # quedarse
they stay = se quedan | se queda | nos quedan | se quedamos # quedarse
I worry = me preocupo | me preocupa | se preocupo | te preocupas # preocuparse
you (informal) worry = te preocupas | te preocupa | se preocupas | me preocupas # preocuparse
we worry = nos preocupamos | nos preocupan | se preocupamos | nos preocupa # preocuparse
they worry = se preocupan | se preocupa | nos preocupan | se preocupamos # preocuparse
// --- lavarse, cepillarse, secarse, ponerse ---
You (informal) wash your hands = Te lavas las manos | Te lava las manos | Se lavas las manos | Te lavas los manos # lavarse
She washes her hands = Se lava las manos | Se lavan las manos | Me lava las manos | Se lava los manos # lavarse
We wash our hands = Nos lavamos las manos | Nos lavan las manos | Se lavamos las manos | Nos lavamos los manos # lavarse
You (informal) brush your teeth = Te cepillas los dientes | Te cepilla los dientes | Se cepillas los dientes | Te cepillas las dientes # cepillarse
He brushes his teeth = Se cepilla los dientes | Se cepillan los dientes | Me cepilla los dientes | Se cepilla las dientes # cepillarse
We brush our teeth = Nos cepillamos los dientes | Nos cepillan los dientes | Se cepillamos los dientes | Nos cepillamos las dientes # cepillarse
They brush their teeth = Se cepillan los dientes | Se cepilla los dientes | Nos cepillan los dientes | Se cepillan las dientes # cepillarse
She dries her hair = Se seca el pelo | Se secan el pelo | Me seca el pelo | Se seca la pelo # secarse
You (informal) put on your shoes = Te pones los zapatos | Te pone los zapatos | Se pones los zapatos | Te pones las zapatos # ponerse
He puts on his jacket = Se pone la chaqueta | Se pono la chaqueta | Me pone la chaqueta | Se ponen la chaqueta # ponerse
We put on our shoes = Nos ponemos los zapatos | Nos ponen los zapatos | Se ponemos los zapatos | Nos pongo los zapatos # ponerse
// --- llamarse, irse ---
What's your name? (informal) = ¿Cómo te llamas? | ¿Cómo se llamas? | ¿Cómo te llama? | ¿Cómo me llamas? # llamarse
What's your name? (formal) = ¿Cómo se llama? | ¿Cómo te llamas? | ¿Cómo se llamas? | ¿Cómo se llaman? # llamarse
Our names are Ana and Luis = Nos llamamos Ana y Luis | Se llaman Ana y Luis | Se llamamos Ana y Luis | Nos llamo Ana y Luis # llamarse
He's leaving = Se va | Se voy | Me va | Se van # irse
We're leaving = Nos vamos | Nos van | Se vamos | Nos va # irse
Are you all leaving? = ¿Se van? | ¿Se va? | ¿Nos vamos? | ¿Te vas? # irse
// --- with an infinitive ---
I'm going to get up = Voy a levantarme | Voy a levantarse | Voy a levantarte | Voy levantarme # levantarse
You (informal) are going to shower = Vas a ducharte | Vas a ducharse | Vas a ducharme | Vas ducharte # ducharse
She is going to get dressed = Va a vestirse | Va a vestirme | Va a vestirte | Va vestirse # vestirse
We're going to go to bed = Vamos a acostarnos | Vamos a acostarse | Vamos acostarnos | Vamos a acostamos # acostarse
They are going to stay = Van a quedarse | Van a quedarnos | Van a quedarme | Van quedarse # quedarse
You all are going to have fun = Van a divertirse | Van a divertirnos | Van a divertirte | Van divertirse # divertirse
I want to take a bath = Quiero bañarme | Quiero bañarse | Quiero me bañar | Quiero bañarte # bañarse
You (informal) have to get up = Tienes que levantarte | Tienes que levantarse | Tienes que levantarme | Tienes levantarte # levantarse
We want to have fun = Queremos divertirnos | Queremos divertirse | Queremos nos divertir | Queremos divertimos # divertirse
He has to shave = Tiene que afeitarse | Tiene que afeitarme | Tiene que se afeitar | Tiene afeitarse # afeitarse
I need to wash my hands = Necesito lavarme las manos | Necesito lavarse las manos | Necesito me lavar las manos | Necesito lavarme los manos # lavarse
I don't want to worry = No quiero preocuparme | No quiero preocuparse | No quiero me preocupar | No quiero preocuparte # preocuparse
She is going to comb her hair = Se va a peinar | Se va peinar | Me va a peinar | Se van a peinar # peinarse
They can't wake up = No pueden despertarse | No pueden despertarnos | No pueden se despertar | No puede despertarse # despertarse

## level-es-food-shopping
// --- plurals and el / la ---
the strawberries = las fresas | los fresas | la fresas | las fresa
the onions = las cebollas | los cebollos | las cebolla | la cebollas
the ice creams = los helados | las heladas | los helado | el helados
the desserts = los postres | las postres | los postre | los pósteres
the menus = los menús | las menús | los menú | el menús
the waitress = la mesera | el mesera | la mesero | la mesa
the waiters = los meseros | las meseros | los mesero | el meseros
the forks = los tenedores | las tenedoras | los tenedors | los tenedor
the prices = los precios | las precias | los precio | los premios
the shirts = las camisas | los camisos | las camisa | las camisetas
the T-shirts = las camisetas | los camisetos | las camiseta | las camisas
the jackets = las chaquetas | los chaquetos | las chaqueta | la chaquetas
the spicy tacos = los tacos picantes | los tacos picante | los tacos picantos | las tacos picantes
a delicious soup = una sopa deliciosa | una sopa delicioso | un sopa deliciosa | una sopa deliciosas
The strawberries are delicious = Las fresas están deliciosas | Las fresas están deliciosos | Las fresas están deliciosa | Los fresas están deliciosos
The ice cream is delicious = El helado está delicioso | El helado está deliciosa | La helado está deliciosa | El helado están delicioso
// --- polite forms ---
We would like two coffees = Quisiéramos dos cafés | Quisiera dos cafés | Quisieran dos cafés | Quisiéramos dos café # polite
I would like a kilo of strawberries = Quisiera un kilo de fresas | Quisiera una kilo de fresas | Quisiera un kilo fresas | Quisieras un kilo de fresas # polite
I would like to pay with a card = Quisiera pagar con tarjeta | Quisiera pago con tarjeta | Quisiera pagar con carta | Quisiera pagar en tarjeta # polite
Can you bring me the menu? (formal) = ¿Me trae el menú? | ¿Me traes el menú? | ¿Le trae el menú? | ¿Me trae la menú?
Can you bring me the menu? (informal) = ¿Me traes el menú? | ¿Me trae el menú? | ¿Te traes el menú? | ¿Me traes la menú?
Can you bring us two forks? (formal) = ¿Nos trae dos tenedores? | ¿Nos traes dos tenedores? | ¿Les trae dos tenedores? | ¿Nos trae dos tenedor?
Can you bring us the dessert? (informal) = ¿Nos traes el postre? | ¿Nos trae el postre? | ¿Nos traes la postre? | ¿Les traes el postre?
What do you recommend? (informal) = ¿Qué me recomiendas? | ¿Qué me recomienda? | ¿Qué me recomendas? | ¿Qué te recomiendas? # recomendar
What do you recommend to us? (formal) = ¿Qué nos recomienda? | ¿Qué nos recomiendas? | ¿Qué nos recomenda? | ¿Qué les recomienda? # recomendar
We are ready to order = Estamos listos para pedir | Somos listos para pedir | Estamos listos por pedir | Estamos listo para pedir || Estamos listas para pedir | Somos listas para pedir | Estamos listas por pedir | Estamos lista para pedir
We are going to order the fish = Vamos a pedir el pescado | Vamos a pedimos el pescado | Vamos pedir el pescado | Vamos a pedir el pez
Do you want something to drink? (informal) = ¿Quieres algo de tomar? | ¿Quiere algo de tomar? | ¿Quieres nada de tomar? | ¿Quieres algo de tomas?
Do you all want dessert? = ¿Quieren postre? | ¿Quiere postre? | ¿Queremos postre? | ¿Quieres postre?
A table for two, please = Una mesa para dos, por favor | Un mesa para dos, por favor | Una mesa por dos, por favor | Una mesa para dos, para favor
Two ice creams to go, please = Dos helados para llevar, por favor | Dos helados por llevar, por favor | Dos heladas para llevar, por favor | Dos helado para llevar, por favor
Is the dessert included? = ¿Está incluido el postre? | ¿Está incluida el postre? | ¿Es incluido el postre? | ¿Están incluidos el postre?
// --- prices and quantities ---
How much do the shoes cost? = ¿Cuánto cuestan los zapatos? | ¿Cuánto cuesta los zapatos? | ¿Cuántos cuestan los zapatos? | ¿Cuánto cuestan las zapatos?
How much does the jacket cost? = ¿Cuánto cuesta la chaqueta? | ¿Cuánto cuestan la chaqueta? | ¿Cuánto cuesta el chaqueta? | ¿Cuánta cuesta la chaqueta?
They cost twenty dollars = Cuestan veinte dólares | Cuesta veinte dólares | Cuestan veinte dólar | Costan veinte dólares
It costs one dollar = Cuesta un dólar | Cuesta uno dólar | Cuestan un dólar | Cuesta un dólares
The shoes are very expensive = Los zapatos son muy caros | Los zapatos son muy caro | Los zapatos son muy caras | Los zapatos es muy caros
The T-shirt is very cheap = La camiseta es muy barata | La camiseta es muy barato | La camiseta es mucho barata | El camiseta es muy barato
The jackets are on sale = Las chaquetas están en oferta | Las chaquetas son en oferta | Las chaquetas está en oferta | Los chaquetas están en oferta
Two kilos of onions, please = Dos kilos de cebollas, por favor | Dos kilo de cebollas, por favor | Dos kilos cebollas, por favor | Dos kilos de cebollos, por favor
A kilo and a half of chicken = Un kilo y medio de pollo | Un kilo y media de pollo | Una kilo y media de pollo | Un kilo y medio pollo
Two dozen eggs = Dos docenas de huevos | Dos docena de huevos | Dos docenas huevos | Dos docenas de huesos
We are going to pay with a card = Vamos a pagar con tarjeta | Vamos a pagar con carta | Vamos pagar con tarjeta | Van a pagar con tarjeta
// --- clothes ---
What size do you wear? (informal) = ¿Qué talla usas? | ¿Qué talla usa? | ¿Qué tallo usas? | ¿Qué tela usas?
Can I try on these shoes? = ¿Puedo probarme estos zapatos? | ¿Puedo probarme estas zapatos? | ¿Puedo probarse estos zapatos? | ¿Puedo pruebarme estos zapatos? # probarse
Can I try on this shirt? = ¿Puedo probarme esta camisa? | ¿Puedo probarme este camisa? | ¿Puedo probarse esta camisa? | ¿Puedo me probar esta camisa? # probarse
The jacket is too small on me = La chaqueta me queda pequeña | La chaqueta me queda pequeño | La chaqueta me quedan pequeña | La chaqueta te queda pequeña # quedar
The shoes are too big on him = Los zapatos le quedan grandes | Los zapatos le queda grandes | Los zapatos lo quedan grandes | Los zapatos le quedan grande # quedar
The T-shirt looks good on you (informal) = La camiseta te queda bien | La camiseta te queda buena | La camiseta te quedas bien | La camiseta me queda bien # quedar
The shoes look good on you (informal) = Los zapatos te quedan bien | Los zapatos te queda bien | Los zapatos te quedan buenos | Los zapatos me quedan bien # quedar

## level-es-direct-objects
// --- ver ---
I see you (informal) = Te veo | Me veo | Tu veo | Veo te
I see them (the boys) = Los veo | Las veo | Les veo | Veo los
I see them (the girls) = Las veo | Los veo | Les veo | Veo las
You (informal) see me = Me ves | Te ves | Mi ves | Me ve
She sees us = Nos ve | Nos ven | Los ve | Ve nos
They see me = Me ven | Me ve | Mi ven | Ven me
He sees you (informal) = Te ve | Te ves | Tu ve | Ti ve
We see it (the house) = La vemos | Lo vemos | Vemos la | La ven
// --- llamar ---
I call him = Lo llamo | La llamo | Llamo lo | Lo llama
I call her = La llamo | Lo llamo | Llamo la | La llama
I call them (my cousins, m.) = Los llamo | Las llamo | Llamo los | Los llama
I call you (informal) = Te llamo | Me llamo | Tu llamo | Te llama
She calls me = Me llama | Me llamo | Mi llama | Llama me
They call us = Nos llaman | Nos llama | Los llaman | Llaman nos
Do you call them? (your friends, f., informal) = ¿Las llamas? | ¿Los llamas? | ¿Llamas las? | ¿Las llama?
// --- conocer ---
We know her = La conocemos | Lo conocemos | La sabemos | Conocemos la
Do you know them? (the boys, informal) = ¿Los conoces? | ¿Las conoces? | ¿Los sabes? | ¿Los conoce?
She knows me = Me conoce | Me conozco | Mi conoce | Me sabe
They know us = Nos conocen | Nos conoce | Los conocen | Nos saben
I know you (informal) = Te conozco | Te conoce | Te sé | Tu conozco
// --- ayudar, invitar ---
I help him = Lo ayudo | La ayudo | Ayudo lo | Lo ayuda
I help her = La ayudo | Lo ayudo | Ayudo la | La ayuda
I help you (informal) = Te ayudo | Me ayudo | Te ayuda | Tu ayudo
She helps us = Nos ayuda | Nos ayudan | Ayuda nos | Los ayuda
They help me = Me ayudan | Me ayuda | Mi ayudan | Ayudan me
We help them (the boys) = Los ayudamos | Las ayudamos | Ayudamos los | Los ayudan
I invite her = La invito | Lo invito | Invito la | La invita
I invite them (my friends, f.) = Las invito | Los invito | Invito las | Las invita
He invites us = Nos invita | Nos invitan | Los invita | Invita nos
Do you invite me? (informal) = ¿Me invitas? | ¿Te invitas? | ¿Me invita? | ¿Mi invitas?
// --- buscar, esperar, querer ---
I look for it (the phone) = Lo busco | La busco | Busco lo | Lo busca
I look for them (the keys) = Las busco | Los busco | Busco las | Las busca
She looks for you (informal) = Te busca | Te buscas | Tu busca | Ti busca
They look for us = Nos buscan | Nos busca | Los buscan | Buscan nos
I wait for him = Lo espero | La espero | Espero lo | Lo espera
I wait for you (informal) = Te espero | Me espero | Te espera | Tu espero
We wait for them (the girls) = Las esperamos | Los esperamos | Esperamos las | Las esperan
My friends wait for me = Mis amigos me esperan | Mis amigos me espera | Mis amigos mi esperan | Mis amigos esperan me
I love you (informal) = Te quiero | Te quiere | Tu quiero | Me quiero
My grandma loves us a lot = Mi abuela nos quiere mucho | Mi abuela nos quieren mucho | Mi abuela los quiere mucho | Mi abuela quiere nos mucho
// --- tener, comprar, comer ---
I have it (the ticket) = Lo tengo | La tengo | Tengo lo | Lo tiene
I have it (the key) = La tengo | Lo tengo | Tengo la | La tiene
Do you have them? (the shoes, informal) = ¿Los tienes? | ¿Las tienes? | ¿Tienes los? | ¿Los tiene?
We buy them (the strawberries) = Las compramos | Los compramos | Compramos las | Las compran
She buys it (the ice cream) = Lo compra | La compra | Compra lo | Lo compro
They eat it (the pizza) = La comen | Lo comen | Comen la | La come
// --- with no ---
He doesn't see me = No me ve | Me no ve | No mi ve | No me ven
We don't know them (the girls) = No las conocemos | No los conocemos | Las no conocemos | No conocemos las
I don't understand it (the lesson) = No la entiendo | No lo entiendo | La no entiendo | No entiendo la
They don't invite us = No nos invitan | Nos no invitan | No los invitan | No nos invita
// --- the personal a ---
I see my friends (m.) = Veo a mis amigos | Veo mis amigos | Veo de mis amigos | Ve a mis amigos
We visit Grandma = Visitamos a la abuela | Visitamos la abuela | Visitamos a el abuela | Visitan a la abuela
She helps her brother = Ayuda a su hermano | Ayuda su hermano | Ayudo a su hermano | Ayuda a sus hermano
They invite the teacher (m.) = Invitan al maestro | Invitan el maestro | Invitan a el maestro | Invita al maestro
I see the house = Veo la casa | Veo a la casa | Ve la casa | Veo el casa
Do you all know Sofía? = ¿Conocen a Sofía? | ¿Conocen Sofía? | ¿Saben a Sofía? | ¿Conoce a Sofía?
// --- with an infinitive (attached) ---
I'm going to see him = Voy a verlo | Voy a verla | Voy a lo ver | Voy verlo
I'm going to call her = Voy a llamarla | Voy a llamarlo | Voy a la llamar | Voy llamarla
I want to invite them (my friends, m.) = Quiero invitarlos | Quiero invitarlas | Quiero los invitar | Quiero invitar los
Can you help me? (informal) = ¿Puedes ayudarme? | ¿Puedes ayudarte? | ¿Puedes me ayudar? | ¿Puede ayudarme?
I can't see you (informal) = No puedo verte | No puedo verme | No puedo te ver | No puedo ver te
She is going to help us = Va a ayudarnos | Va a ayudarlos | Va a nos ayudar | Van a ayudarnos
They want to meet you (informal) = Quieren conocerte | Quieren conocerme | Quieren te conocer | Quiere conocerte
We have to buy them (the tickets) = Tenemos que comprarlos | Tenemos que comprarlas | Tenemos que los comprar | Tenemos comprarlos
I need to find it (the key) = Necesito encontrarla | Necesito encontrarlo | Necesito la encontrar | Necesito encontrar la
// --- with an infinitive (before) ---
I'm going to read it (the book) = Lo voy a leer | La voy a leer | Voy lo a leer | Lo va a leer
We're going to eat them (the cookies) = Las vamos a comer | Los vamos a comer | Vamos las a comer | Las van a comer
She wants to invite me = Me quiere invitar | Mi quiere invitar | Quiere me invitar | Me quiero invitar
I can't hear you (informal) = No te puedo oír | No me puedo oír | No puedo te oír | Te no puedo oír
Are you going to call us? (informal) = ¿Nos vas a llamar? | ¿Nos va a llamar? | ¿Vas nos a llamar? | ¿Los vas a llamar?
They have to do it (the homework) = La tienen que hacer | Lo tienen que hacer | Tienen la que hacer | La tiene que hacer

## level-es-indirect-objects
// --- dar ---
I give you a gift (informal) = Te doy un regalo | Ti doy un regalo | Te da un regalo | Le doy un regalo
I give them a gift = Les doy un regalo | Los doy un regalo | Le doy un regalo | Les da un regalo
You give me a gift (informal) = Me das un regalo | Mi das un regalo | Me da un regalo | Te das un regalo
She gives us a gift = Nos da un regalo | Nos dan un regalo | Los da un regalo | Da nos un regalo
They give me a gift = Me dan un regalo | Me da un regalo | Mi dan un regalo | Les dan un regalo
We give her a gift = Le damos un regalo | La damos un regalo | Les damos un regalo | Le dan un regalo
I give you all the tickets = Les doy los boletos | Los doy los boletos | Le doy los boletos | Les da los boletos
// --- escribir, mandar ---
I write him a message = Le escribo un mensaje | Lo escribo un mensaje | Les escribo un mensaje | Le escribe un mensaje
I write them an email = Les escribo un correo | Los escribo un correo | Le escribo un correo | Les escribe un correo
You write me a message (informal) = Me escribes un mensaje | Mi escribes un mensaje | Me escribe un mensaje | Te escribes un mensaje
He writes to us every week = Nos escribe todas las semanas | Nos escriben todas las semanas | Los escribe todas las semanas | Escribe nos todas las semanas
I send her a photo = Le mando una foto | La mando una foto | Les mando una foto | Le mando un foto
We send them a postcard = Les mandamos una postal | Los mandamos una postal | Le mandamos una postal | Les mandan una postal
She sends you a message (informal) = Te manda un mensaje | Ti manda un mensaje | Te mandas un mensaje | Le manda un mensaje
// --- decir ---
I tell him the truth = Le digo la verdad | Lo digo la verdad | Les digo la verdad | Le dice la verdad
I tell you the truth (informal) = Te digo la verdad | Ti digo la verdad | Te dice la verdad | Le digo la verdad
She tells me the truth = Me dice la verdad | Mi dice la verdad | Me dicen la verdad | Me digo la verdad
They tell us everything = Nos dicen todo | Nos dice todo | Los dicen todo | Dicen nos todo
We tell them the secret = Les decimos el secreto | Los decimos el secreto | Le decimos el secreto | Les dicen el secreto
// --- prestar, enseñar, traer, comprar, explicar ---
I lend her my jacket = Le presto mi chaqueta | La presto mi chaqueta | Les presto mi chaqueta | Le presta mi chaqueta
I lend you my bike (informal) = Te presto mi bicicleta | Ti presto mi bicicleta | Te presta mi bicicleta | Le presto mi bicicleta
He lends me his phone = Me presta su celular | Mi presta su celular | Me presto su celular | Me prestan su celular
They lend us money = Nos prestan dinero | Nos presta dinero | Los prestan dinero | Prestan nos dinero
I show them my room = Les enseño mi cuarto | Los enseño mi cuarto | Le enseño mi cuarto | Les enseña mi cuarto
She shows me the photos = Me enseña las fotos | Mi enseña las fotos | Me enseñan las fotos | Me enseño las fotos
I bring him a glass of water = Le traigo un vaso de agua | Lo traigo un vaso de agua | Les traigo un vaso de agua | Le trae un vaso de agua
The waiter brings me the check = El mesero me trae la cuenta | El mesero mi trae la cuenta | El mesero me traen la cuenta | El mesero le trae la cuenta
I buy them ice cream = Les compro helado | Los compro helado | Le compro helado | Les compra helado
My mom buys me shoes = Mi mamá me compra zapatos | Mi mamá mi compra zapatos | Mi mamá me compro zapatos | Mi mamá le compra zapatos
We buy her flowers = Le compramos flores | La compramos flores | Les compramos flores | Le compran flores
I explain the homework to him = Le explico la tarea | Lo explico la tarea | Les explico la tarea | Le explica la tarea
Can you explain the lesson to us? (informal) = ¿Nos explicas la lección? | ¿Nos explica la lección? | ¿Los explicas la lección? | ¿Les explicas la lección?
// --- pedir vs preguntar ---
I ask her for help = Le pido ayuda | Le pregunto ayuda | La pido ayuda | Les pido ayuda
I ask them a question = Les hago una pregunta | Les pido una pregunta | Los hago una pregunta | Le hago una pregunta
They ask me for money = Me piden dinero | Me preguntan dinero | Mi piden dinero | Me pide dinero
She asks us where we live = Nos pregunta dónde vivimos | Nos pide dónde vivimos | Los pregunta dónde vivimos | Nos preguntan dónde vivimos
// --- le ... a ---
I give the book to Ana = Le doy el libro a Ana | La doy el libro a Ana | Les doy el libro a Ana | Le doy el libro de Ana
I write to my grandparents = Les escribo a mis abuelos | Le escribo a mis abuelos | Los escribo a mis abuelos | Les escribo mis abuelos
// --- with an infinitive ---
I'm going to give him a gift = Voy a darle un regalo | Voy a darlo un regalo | Voy a le dar un regalo | Voy darle un regalo
I want to tell you something (informal) = Quiero decirte algo | Quiero decirme algo | Quiero te decir algo | Quiero decirle algo
She is going to write to us = Va a escribirnos | Va a escribirlos | Va a nos escribir | Van a escribirnos
Can you lend me a pencil? (informal) = ¿Puedes prestarme un lápiz? | ¿Puedes prestarte un lápiz? | ¿Puedes me prestar un lápiz? | ¿Puede prestarme un lápiz?
We have to tell them the truth = Tenemos que decirles la verdad | Tenemos que decirlos la verdad | Tenemos que decirle la verdad | Tenemos que les decir la verdad
I'm going to buy her a gift = Le voy a comprar un regalo | La voy a comprar un regalo | Voy le a comprar un regalo | Les voy a comprar un regalo
// --- double pronouns: me lo, te la, nos los ---
You give it to me (the book, informal) = Me lo das | Me la das | Lo me das | Me lo da
He gives it to me (the key) = Me la da | Me lo da | La me da | Se la da
She gives them to me (the tickets) = Me los da | Me las da | Los me da | Me los dan
I give it to you (the book, informal) = Te lo doy | Te la doy | Lo te doy | Se lo doy
I give them to you (the keys, informal) = Te las doy | Te los doy | Las te doy | Se las doy
He gives it to us (the money) = Nos lo da | Nos la da | Lo nos da | Se lo da
They give it to us (the pizza) = Nos la dan | Nos lo dan | La nos dan | Nos la da
I lend it to you (the bike, informal) = Te la presto | Te lo presto | La te presto | Se la presto
She lends it to me (the jacket) = Me la presta | Me lo presta | La me presta | Me la presto
We send it to you (the message, informal) = Te lo mandamos | Te la mandamos | Lo te mandamos | Se lo mandamos
I tell it to you (the secret, informal) = Te lo digo | Te la digo | Lo te digo | Se lo digo
She tells it to us (the truth) = Nos la dice | Nos lo dice | La nos dice | Nos la dicen
My dad buys it for us (the pizza) = Mi papá nos la compra | Mi papá nos lo compra | Mi papá la nos compra | Mi papá se la compra
The waiter brings them to me (the drinks) = El mesero me las trae | El mesero me los trae | El mesero las me trae | El mesero se las trae
// --- le / les + lo = se lo ---
I give it to them (the gift) = Se lo doy | Les lo doy | Se la doy | Lo les doy
I give them to her (the flowers) = Se las doy | Le las doy | Se los doy | Las se doy
I give them to him (the shoes) = Se los doy | Le los doy | Se las doy | Los se doy
I lend it to him (the pencil) = Se lo presto | Le lo presto | Se la presto | Lo se presto
I send it to them (the photo) = Se la mando | Les la mando | Se lo mando | La se mando
I buy them for her (the shoes) = Se los compro | Le los compro | Se las compro | Los se compro
I explain it to them (the lesson) = Se la explico | Les la explico | Se lo explico | La se explico
I don't give it to him (the phone) = No se lo doy | No le lo doy | Se no lo doy | No se la doy
// --- double pronouns with an infinitive ---
I'm going to give it to you (the book, informal) = Voy a dártelo | Voy a dártela | Voy a te lo dar | Voy a dárselo
I'm going to give it to her (the gift) = Voy a dárselo | Voy a dárlelo | Voy a dársela | Voy a se lo dar
Can you send it to me? (the photo, informal) = ¿Puedes mandármela? | ¿Puedes mandármelo? | ¿Puedes me la mandar? | ¿Puedes mandársela?
I want to lend them to you (the sneakers, informal) = Quiero prestártelos | Quiero prestártelas | Quiero te los prestar | Quiero prestárselos # los tenis
She is going to tell it to us (the secret) = Nos lo va a decir | Nos la va a decir | Lo nos va a decir | Se lo va a decir
We are going to buy it for him (the bike) = Se la vamos a comprar | Le la vamos a comprar | Se lo vamos a comprar | La se vamos a comprar
I can't explain it to you (the problem, informal) = No te lo puedo explicar | No te la puedo explicar | No lo te puedo explicar | No se lo puedo explicar

## level-es-progressive-compare
// --- more -ando / -iendo forms ---
going = yendo | iendo | indo | ir
hearing = oyendo | oiendo | oyiendo | oír
bringing = trayendo | traiendo | traendo | traer
serving = sirviendo | serviendo | sirvendo | servir
following = siguiendo | seguiendo | siguendo | seguir
feeling = sintiendo | sentiendo | sintendo | sentir
coming = viniendo | veniendo | vinendo | venir
living = viviendo | vivando | vivindo | vivir
doing = haciendo | hacendo | haciando | hacer
seeing = viendo | veyendo | vendo | ver
studying = estudiando | estudiendo | estudianto | estudiar
// --- estar + -ando / -iendo: every person ---
You (informal) are eating = Estás comiendo | Eres comiendo | Está comiendo | Estás comer
He is eating = Está comiendo | Es comiendo | Están comiendo | Está comer
We are eating = Estamos comiendo | Somos comiendo | Están comiendo | Estamos comemos
They are eating = Están comiendo | Son comiendo | Está comiendo | Están comen
I'm speaking = Estoy hablando | Soy hablando | Estoy hablendo | Está hablando
We are speaking Spanish = Estamos hablando español | Somos hablando español | Estamos hablendo español | Están hablando español
You all are speaking = Están hablando | Son hablando | Estamos hablando | Están hablendo
I'm writing a message = Estoy escribiendo un mensaje | Estoy escribando un mensaje | Soy escribiendo un mensaje | Está escribiendo un mensaje
They are writing = Están escribiendo | Están escribando | Son escribiendo | Está escribiendo
I'm reading = Estoy leyendo | Estoy leiendo | Soy leyendo | Está leyendo
You (informal) are reading = Estás leyendo | Estás leiendo | Eres leyendo | Está leyendo
We are reading = Estamos leyendo | Estamos leiendo | Somos leyendo | Están leyendo
I'm sleeping = Estoy durmiendo | Estoy dormiendo | Soy durmiendo | Está durmiendo
Are you sleeping? (informal) = ¿Estás durmiendo? | ¿Estás dormiendo? | ¿Eres durmiendo? | ¿Está durmiendo?
She is sleeping = Está durmiendo | Está dormiendo | Es durmiendo | Están durmiendo
We are sleeping = Estamos durmiendo | Estamos dormiendo | Somos durmiendo | Están durmiendo
I'm asking for help = Estoy pidiendo ayuda | Estoy pediendo ayuda | Estoy preguntando ayuda | Está pidiendo ayuda
They are asking for pizza = Están pidiendo pizza | Están pediendo pizza | Son pidiendo pizza | Está pidiendo pizza
What are you all saying? = ¿Qué están diciendo? | ¿Qué están deciendo? | ¿Qué son diciendo? | ¿Qué está diciendo?
I'm telling the truth = Estoy diciendo la verdad | Estoy deciendo la verdad | Soy diciendo la verdad | Está diciendo la verdad
I'm playing = Estoy jugando | Estoy juegando | Soy jugando | Está jugando
We are playing = Estamos jugando | Estamos juegando | Somos jugando | Están jugando
What is he doing? = ¿Qué está haciendo? | ¿Qué es haciendo? | ¿Qué está hacendo? | ¿Qué están haciendo?
What are you all doing? = ¿Qué están haciendo? | ¿Qué son haciendo? | ¿Qué estamos haciendo? | ¿Qué estás haciendo?
We are doing the homework = Estamos haciendo la tarea | Somos haciendo la tarea | Estamos hacendo la tarea | Están haciendo la tarea
They are studying = Están estudiando | Están estudiendo | Son estudiando | Está estudiando
You (informal) are watching TV = Estás viendo la tele | Estás veyendo la tele | Eres viendo la tele | Está viendo la tele
I'm cooking = Estoy cocinando | Estoy cocinendo | Soy cocinando | Está cocinando
// --- with pronouns ---
She's getting dressed = Se está vistiendo | Se está vestiendo | Se es vistiendo | Me está vistiendo
We're having fun = Nos estamos divirtiendo | Nos estamos divertiendo | Nos somos divirtiendo | Se están divirtiendo
I'm taking a shower = Me estoy duchando | Me soy duchando | Se está duchando | Me estoy duchendo
I'm reading it (the book) = Lo estoy leyendo | La estoy leyendo | Lo estoy leiendo | Lo soy leyendo
// --- más / menos ... que: alto, alta, altos, altas ---
Ana is taller than Luis = Ana es más alta que Luis | Ana es más alto que Luis | Ana es más alta de Luis | Ana es más altas que Luis
Luis is taller than Ana = Luis es más alto que Ana | Luis es más alta que Ana | Luis es más alto de Ana | Luis es más altos que Ana
The boys are taller than the girls = Los niños son más altos que las niñas | Los niños son más altas que las niñas | Los niños son más alto que las niñas | Los niños son más altos de las niñas
The girls are taller than the boys = Las niñas son más altas que los niños | Las niñas son más altos que los niños | Las niñas son más alta que los niños | Las niñas son más altas de los niños
My sister is shorter than me = Mi hermana es más baja que yo | Mi hermana es más bajo que yo | Mi hermana es más baja que mí | Mi hermana es más baja de yo
This shirt is cheaper than that one = Esta camisa es más barata que esa | Esta camisa es más barato que esa | Esta camisa es más barata de esa | Esta camisa es más baratas que esa
These shoes are more expensive than those = Estos zapatos son más caros que esos | Estos zapatos son más caras que esos | Estos zapatos son más caro que esos | Estos zapatos son más caros de esos
The movie is less fun than the book = La película es menos divertida que el libro | La película es menos divertido que el libro | La película es menos divertida de el libro | La película es más divertida que el libro
// --- mejor, peor, mayor, menor: one and many ---
These shoes are better than those = Estos zapatos son mejores que esos | Estos zapatos son mejor que esos | Estos zapatos son más mejores que esos | Estos zapatos son mejores de esos
These apples are worse than those = Estas manzanas son peores que esas | Estas manzanas son peor que esas | Estas manzanas son más peores que esas | Estas manzanas son peores de esas
My sisters are older than me = Mis hermanas son mayores que yo | Mis hermanas son mayor que yo | Mis hermanas son más mayores que yo | Mis hermanas son mayores que mí
My brothers are younger than me = Mis hermanos son menores que yo | Mis hermanos son menor que yo | Mis hermanos son menores de yo | Mis hermanos son mayores que yo
I'm younger than my sister = Soy menor que mi hermana | Soy mayor que mi hermana | Soy menor de mi hermana | Soy menos que mi hermana
my younger sister = mi hermana menor | mi hermana mayor | mi hermano menor | mi hermana menos
my older brother = mi hermano mayor | mi hermano menor | mi hermana mayor | mi hermano mejor
my older brothers = mis hermanos mayores | mis hermanos mayor | mi hermanos mayores | mis hermanos menores
the best student (f.) = la mejor estudiante | el mejor estudiante | la más buena estudiante | la mejor estudiantes
the best players (m.) = los mejores jugadores | los mejor jugadores | las mejores jugadores | los más buenos jugadores
the worst movie = la peor película | el peor película | la más mala película | la peor películas
the tallest boy = el chico más alto | el chico el más alto | el más alto chico | el chico más alta
the tallest girls = las chicas más altas | las chicas más altos | las más altas chicas | las chicas más alta
He is the tallest in the class = Es el más alto de la clase | Es la más alta de la clase | Es el más alto que la clase | Es el mayor alto de la clase
They (f.) are the best on the team = Son las mejores del equipo | Son los mejores del equipo | Son las mejores que el equipo | Son las más buenas del equipo
// --- tan ... como, tanto / tanta / tantos / tantas ... como ---
She is as tall as her mom = Es tan alta como su mamá | Es tan alto como su mamá | Es tanta alta como su mamá | Es tan alta que su mamá
They (m.) are as tall as their dad = Son tan altos como su papá | Son tan alto como su papá | Son tantos altos como su papá | Son tan altos que su papá
The girls are as fast as the boys = Las niñas son tan rápidas como los niños | Las niñas son tan rápidos como los niños | Las niñas son tantas rápidas como los niños | Las niñas son tan rápidas que los niños
I have as much money as you (informal) = Tengo tanto dinero como tú | Tengo tanta dinero como tú | Tengo tan dinero como tú | Tengo tanto dinero que tú
I have as many friends (f.) as you (informal) = Tengo tantas amigas como tú | Tengo tantos amigas como tú | Tengo tan amigas como tú | Tengo tantas amigas que tú
We have as many cousins as you all = Tenemos tantos primos como ustedes | Tenemos tantas primos como ustedes | Tenemos tan primos como ustedes | Tenemos tantos primos que ustedes
He eats as much pizza as his brother = Come tanta pizza como su hermano | Come tanto pizza como su hermano | Come tan pizza como su hermano | Come tanta pizza que su hermano
They study as much as we do = Estudian tanto como nosotros | Estudian tan como nosotros | Estudian tantos como nosotros | Estudian tanto que nosotros
// --- -ísimo, -ísima, -ísimos, -ísimas ---
The exams are super easy = Los exámenes son facilísimos | Los exámenes son facilísimo | Los exámenes son facilísimas | Los exámenes son muy facilísimos
The house is really, really big = La casa es grandísima | La casa es grandísimo | La casa es muy grandísima | La casa es grandísimas
We are super tired = Estamos cansadísimos | Somos cansadísimos | Estamos muy cansadísimos | Estamos cansadísimo || Estamos cansadísimas | Somos cansadísimas | Estamos muy cansadísimas | Estamos cansadísima

## level-es-preterite
// --- hablar, comprar, bailar ---
you (informal) spoke = hablaste | hablastes | habló | hablé # hablar
you (formal) spoke = habló | hablo | hablaste | hablaron # hablar
we spoke = hablamos | hablaron | hablé | hablan # hablar
they spoke = hablaron | hablamos | habló | hablan # hablar
you all spoke = hablaron | hablaste | hablamos | hablastes # hablar
I bought = compré | compró | compro | compraste # comprar
she bought = compró | compro | compré | compraron # comprar
we bought = compramos | compraron | compré | compran # comprar
they bought = compraron | compramos | compró | compran # comprar
I danced = bailé | bailó | bailo | bailaste # bailar
you (informal) danced = bailaste | bailastes | bailó | bailé # bailar
he danced = bailó | bailo | bailé | bailaron # bailar
we danced = bailamos | bailaron | bailé | bailan # bailar
// --- comer, vivir, escribir, abrir ---
I ate = comí | comió | como | comiste # comer
he ate = comió | comí | come | comieron # comer
we ate = comimos | comemos | comieron | comí # comer
you all ate = comieron | comimos | comiste | comen # comer
you (informal) lived = viviste | vivistes | vivió | viví # vivir
she lived = vivió | viví | vive | vivieron # vivir
we lived = vivimos | vivieron | viví | vivemos # vivir
they lived = vivieron | vivimos | vivió | viven # vivir
I wrote = escribí | escribió | escribo | escribiste # escribir
you (informal) wrote = escribiste | escribistes | escribió | escribí # escribir
he wrote = escribió | escribí | escribe | escribieron # escribir
they wrote = escribieron | escribimos | escribió | escriben # escribir
I opened = abrí | abrió | abro | abriste # abrir
we opened = abrimos | abrieron | abrí | abremos # abrir
they opened = abrieron | abrimos | abrió | abren # abrir
// --- -car / -gar / -zar: the other persons ---
you (informal) looked for = buscaste | busqueste | buscó | busqué # buscar
he looked for = buscó | busqué | busco | buscaron # buscar
we looked for = buscamos | busquemos | buscaron | busqué # buscar
they looked for = buscaron | busqueron | buscamos | buscó # buscar
you (informal) arrived = llegaste | llegueste | llegó | llegué # llegar
she arrived = llegó | llegué | llego | llegaron # llegar
we arrived = llegamos | lleguemos | llegaron | llegué # llegar
they arrived = llegaron | llegueron | llegamos | llegó # llegar
you (informal) started = empezaste | empiezaste | empezó | empecé # empezar
he started = empezó | empiezó | empecé | empieza # empezar
we started = empezamos | empiezamos | empezaron | empecé # empezar
they started = empezaron | empiezaron | empezamos | empezó # empezar
you (informal) played (a sport) = jugaste | juegaste | jugó | jugué # jugar
she played (a sport) = jugó | juegó | jugué | juega # jugar
we played (a sport) = jugamos | juguemos | jugaron | juegamos # jugar
they played (a sport) = jugaron | juegaron | jugueron | jugamos # jugar
you (informal) paid = pagaste | pagueste | pagó | pagué # pagar
he paid = pagó | pago | pagué | pagaron # pagar
we paid = pagamos | paguemos | pagaron | pagué # pagar
they paid = pagaron | pagueron | pagamos | pagó # pagar
she played (an instrument) = tocó | toco | toqué | tocaron # tocar
they played (an instrument) = tocaron | toqueron | tocamos | tocó # tocar
he had lunch = almorzó | almuerzó | almorcé | almuerza # almorzar
we had lunch = almorzamos | almuerzamos | almorzaron | almorcé # almorzar
they had lunch = almorzaron | almuerzaron | almorzamos | almorzó # almorzar
I took (photos) = saqué | sacé | sacó | saco # sacar
I practiced = practiqué | practicé | practicó | practico # practicar
// --- no stem change in the preterite (-ar and -er verbs) ---
I understood = entendí | entiendí | entendió | entiendo # entender
she understood = entendió | entiendió | entendí | entiende # entender
they understood = entendieron | entiendieron | entendimos | entienden # entender
I came back = volví | vuelví | volvió | vuelvo # volver
they came back = volvieron | vuelvieron | volvimos | vuelven # volver
she lost = perdió | pierdió | perdí | pierde # perder
we lost = perdimos | pierdimos | perdieron | perdemos # perder
I found = encontré | encuentré | encontró | encuentro # encontrar
you (informal) found = encontraste | encuentraste | encontró | encontré # encontrar
they found = encontraron | encuentraron | encontramos | encontró # encontrar
// --- more verbs ---
I learned = aprendí | aprendió | aprendo | aprendiste # aprender
we learned = aprendimos | aprendemos | aprendieron | aprendí # aprender
you (informal) received = recibiste | recibistes | recibió | recibí # recibir
they received = recibieron | recibimos | recibió | reciben # recibir
she sold = vendió | vendí | vende | vendieron # vender
they ran = corrieron | corrimos | corrió | corren # correr
I went out = salí | salió | salgo | saliste # salir
we went out = salimos | salieron | salí | salemos # salir
// --- reflexive verbs and gustar ---
you (informal) got up = te levantaste | te levantó | se levantaste | te levantas # levantarse
she got up = se levantó | se levanto | me levantó | se levantaron # levantarse
they got up = se levantaron | se levantó | nos levantamos | se levantan # levantarse
I woke up = me desperté | me despierté | me despertó | se despertó # despertarse
I liked the songs = Me gustaron las canciones | Me gustó las canciones | Me gusté las canciones | Me gustan las canciones # gustar
She liked the movie = Le gustó la película | Le gustaron la película | La gustó la película | Le gusta la película # gustar

## level-es-preterite-irregular
// --- ir ---
you (informal) went = fuiste | fuistes | fue | fui # ir
you (formal) went = fue | fui | fuiste | va # ir
you all went = fueron | fuimos | fuiste | van # ir
// --- hacer, venir, decir, traer ---
you (informal) did = hiciste | haciste | hizo | hice # hacer
we did = hicimos | hacimos | hicieron | hacemos # hacer
they did = hicieron | hacieron | hizieron | hicimos # hacer
you (informal) came = viniste | veniste | vino | vine # venir
we came = vinimos | venimos | vinieron | vine # venir
they came = vinieron | venieron | vinimos | vienen # venir
you all came = vinieron | venieron | vinimos | viniste # venir
you (informal) said = dijiste | deciste | dijo | dije # decir
he said = dijo | dije | dició | dice # decir
we said = dijimos | decimos | dijeron | dije # decir
you all said = dijeron | dijieron | dijimos | dijiste # decir
you (informal) brought = trajiste | traíste | trajo | traje # traer
she brought = trajo | traje | traió | trae # traer
we brought = trajimos | traímos | trajeron | traemos # traer
you all brought = trajeron | trajieron | trajimos | trajiste # traer
// --- dar, ver ---
you (informal) gave = diste | distes | dio | di # dar
he gave = dio | di | da | dieron # dar
we gave = dimos | damos | dieron | di # dar
they gave = dieron | dimos | dio | dan # dar
you (informal) saw = viste | vistes | vio | vi # ver
she saw = vio | vi | ve | vieron # ver
we saw = vimos | vemos | vieron | vi # ver
they saw = vieron | vimos | vio | ven # ver
// --- leer, dormir, pedir ---
I read (yesterday) = leí | leyó | leo | leíste # leer
you (informal) read (yesterday) = leíste | leyiste | leyó | leí # leer
we read (yesterday) = leímos | leyimos | leyeron | leemos # leer
they read (yesterday) = leyeron | leieron | leímos | leen # leer
I slept = dormí | durmí | durmió | duermo # dormir
you (informal) slept = dormiste | durmiste | durmió | dormí # dormir
we slept = dormimos | durmimos | durmieron | dormí # dormir
they slept = durmieron | dormieron | dormimos | duermen # dormir
I ordered (food) = pedí | pidí | pidió | pido # pedir
you (informal) ordered (food) = pediste | pidiste | pidió | pedí # pedir
we ordered (food) = pedimos | pidimos | pidieron | pedí # pedir
they ordered (food) = pidieron | pedieron | pedimos | piden # pedir
// --- tener, estar ---
I had = tuve | tení | tuvo | tengo # tener
you (informal) had = tuviste | teniste | tuvo | tuve # tener
she had = tuvo | tuve | tenió | tiene # tener
you (formal) had = tuvo | tuviste | tuve | tienes # tener
we had = tuvimos | tenimos | tuvieron | tenemos # tener
they had = tuvieron | tenieron | tuvimos | tienen # tener
I was (estar) = estuve | estuvo | esté | estoy # estar
you (informal) were (estar) = estuviste | estaste | estuvo | estuve # estar
he was (estar) = estuvo | estuve | estó | está # estar
we were (estar) = estuvimos | estamos | estuvieron | estuve # estar
they were (estar) = estuvieron | estaron | estuvimos | están # estar
// --- poder, poner, querer, saber ---
I was able to = pude | podí | pudo | puedo # poder
you (informal) were able to = pudiste | podiste | pudo | pude # poder
she was able to = pudo | pude | podió | puede # poder
we were able to = pudimos | podimos | pudieron | podemos # poder
they were able to = pudieron | podieron | pudimos | pueden # poder
I put (yesterday) = puse | poní | puso | pongo # poner
you (informal) put (yesterday) = pusiste | poniste | puso | puse # poner
he put (yesterday) = puso | puse | ponió | pone # poner
we put (yesterday) = pusimos | ponimos | pusieron | ponemos # poner
they put (yesterday) = pusieron | ponieron | pusimos | ponen # poner
I wanted (preterite) = quise | querí | quiso | quiero # querer
she wanted (preterite) = quiso | quizo | quise | quiere # querer
they wanted (preterite) = quisieron | querieron | quisimos | quieren # querer
she found out = supo | supe | sabió | sabe # saber
we found out = supimos | sabimos | supieron | sabemos # saber
they found out = supieron | sabieron | supimos | saben # saber
// --- divertirse, sentirse, creer ---
I had fun = me divertí | me divirtí | se divirtió | me divierto # divertirse
you (informal) had fun = te divertiste | te divirtiste | se divirtió | te diviertes # divertirse
they had fun = se divirtieron | se divertieron | nos divertimos | se divierten # divertirse
I felt sick = me sentí mal | me sintí mal | se sintió mal | me siento mal # sentirse
they felt sick = se sintieron mal | se sentieron mal | nos sentimos mal | se sienten mal # sentirse
she believed = creyó | creió | creí | cree # creer
they believed = creyeron | creieron | creímos | creen # creer

## level-es-imperfect
// --- hablar, trabajar, jugar, bailar ---
you (informal) used to talk = hablabas | hablaste | hablas | hablaba # hablar
he used to talk = hablaba | habló | habla | hablaban # hablar
they used to talk = hablaban | hablaron | hablan | hablábamos # hablar
I used to work = trabajaba | trabajé | trabajo | trabajabas # trabajar
you (informal) used to work = trabajabas | trabajaste | trabajas | trabajaba # trabajar
we used to work = trabajábamos | trabajamos | trabajaban | trabajaba # trabajar
they used to work = trabajaban | trabajaron | trabajan | trabajábamos # trabajar
you (informal) used to play = jugabas | jugaste | juegas | jugaba # jugar
she used to play = jugaba | jugó | juega | juegaba # jugar
we used to play = jugábamos | jugamos | jugaban | juegábamos # jugar
they used to play = jugaban | jugaron | juegan | jugábamos # jugar
I used to dance = bailaba | bailé | bailo | bailabas # bailar
we used to dance = bailábamos | bailamos | bailaban | bailaba # bailar
// --- comer, beber, leer, vivir, escribir ---
I used to eat = comía | comí | como | comías # comer
she used to eat = comía | comió | come | comían # comer
we used to eat = comíamos | comimos | comemos | comían # comer
they used to eat = comían | comieron | comen | comíamos # comer
I used to drink = bebía | bebí | bebo | bebías # beber
we used to drink = bebíamos | bebimos | bebemos | bebían # beber
they used to drink = bebían | bebieron | beben | bebíamos # beber
I used to read = leía | leí | leo | leías # leer
you (informal) used to read = leías | leíste | lees | leía # leer
they used to read = leían | leyeron | leen | leíamos # leer
I used to live = vivía | viví | vivo | vivías # vivir
you (informal) used to live = vivías | viviste | vives | vivía # vivir
he used to live = vivía | vivió | vive | vivían # vivir
we used to live = vivíamos | vivimos | vivían | vivábamos # vivir
you all used to live = vivían | vivieron | vivías | vivíamos # vivir
I used to write = escribía | escribí | escribo | escribías # escribir
we used to write = escribíamos | escribimos | escribían | escribábamos # escribir
they used to write = escribían | escribieron | escriben | escribíamos # escribir
// --- ir, ver, ser: the other persons ---
he used to go = iba | fue | va | iban # ir
they used to go = iban | fueron | van | íbamos # ir
you all used to go = iban | fueron | ibas | íbamos # ir
you (formal) used to go = iba | fue | ibas | va # ir
I used to see = veía | vi | veo | vía # ver
you (informal) used to see = veías | viste | ves | vías # ver
we used to see = veíamos | vimos | vemos | víamos # ver
she used to be = era | fue | es | eran # ser
they used to be = eran | fueron | son | éramos # ser
you all used to be = eran | fueron | eras | éramos # ser
you (formal) used to be = era | fue | eras | es # ser
// --- tener, hacer, estar ---
I used to have = tenía | tuve | tengo | tenías # tener
you (informal) used to have = tenías | tuviste | tienes | tenía # tener
we used to have = teníamos | tuvimos | tenemos | tenían # tener
they used to have = tenían | tuvieron | tienen | teníamos # tener
I used to do = hacía | hice | hago | hacías # hacer
he used to do = hacía | hizo | hace | hacían # hacer
we used to do = hacíamos | hicimos | hacemos | hacían # hacer
they used to do = hacían | hicieron | hacen | hacíamos # hacer
I used to be (estar) = estaba | estuve | estoy | estabas # estar
you (informal) used to be (estar) = estabas | estuviste | estás | estaba # estar
we used to be (estar) = estábamos | estuvimos | estamos | estaban # estar
they used to be (estar) = estaban | estuvieron | están | estábamos # estar
// --- more verbs ---
I used to sleep = dormía | dormí | duermo | durmía # dormir
they used to sleep = dormían | durmieron | duermen | durmían # dormir
I used to give = daba | di | doy | dabas # dar
they used to give = daban | dieron | dan | dábamos # dar
we used to walk = caminábamos | caminamos | caminaban | caminaba # caminar
you (informal) used to cook = cocinabas | cocinaste | cocinas | cocinaba # cocinar
they used to have breakfast = desayunaban | desayunaron | desayunan | desayunábamos # desayunar
she used to wear = llevaba | llevó | lleva | llevaban # llevar
// --- short sentences ---
We used to take the bus = Tomábamos el autobús | Tomamos el autobús | Tomaban el autobús | Tomaba el autobús # tomar
I used to like soccer = Me gustaba el fútbol | Me gustó el fútbol | Me gustaban el fútbol | Me gusta el fútbol # gustar
We used to like the beach = Nos gustaba la playa | Nos gustó la playa | Nos gustaban la playa | Nos gustábamos la playa # gustar
I used to get up early = Me levantaba temprano | Me levanté temprano | Se levantaba temprano | Me levanto temprano # levantarse
They used to go to bed late = Se acostaban tarde | Se acostaron tarde | Se acuestan tarde | Nos acostábamos tarde # acostarse
There used to be a school here = Había una escuela aquí | Habían una escuela aquí | Hay una escuela aquí | Estaba una escuela aquí # haber
You (informal) were sleeping = Dormías | Dormiste | Duermes | Dormía # dormir
They were eating = Comían | Comieron | Comen | Comíamos # comer

## level-es-pret-vs-imperf
// --- one time (preterite) or habit / background (imperfect) ---
I spoke (yesterday, one time) = hablé | hablaba | hablo | habló # hablar
I spoke (every day, back then) = hablaba | hablé | hablo | hablaban # hablar
you (informal) ate (last night) = comiste | comías | comes | comió # comer
you (informal) ate (every day, back then) = comías | comiste | comes | comían # comer
she went (yesterday) = fue | iba | va | fui # ir
she went (every summer, back then) = iba | fue | va | iban # ir
we went (last Saturday) = fuimos | íbamos | vamos | fueron # ir
we went (every Saturday, back then) = íbamos | fuimos | vamos | iban # ir
they lived (for two years, and then left) = vivieron | vivían | viven | vivimos # vivir
they lived (back then, a description) = vivían | vivieron | viven | vivíamos # vivir
I played (yesterday) = jugué | jugaba | juego | jugó # jugar
I played (every afternoon, back then) = jugaba | jugué | juego | jugaban # jugar
you (informal) did (yesterday) = hiciste | hacías | haces | hizo # hacer
you (informal) did (every weekend, back then) = hacías | hiciste | haces | hacían # hacer
we saw (last night) = vimos | veíamos | vemos | vieron # ver
we saw (every night, back then) = veíamos | vimos | vemos | veían # ver
she had (yesterday, one exam) = tuvo | tenía | tiene | tuve # tener
she had (back then, a dog) = tenía | tuvo | tiene | tenían # tener
I was (at the beach for three hours, yesterday) = estuve | estaba | estoy | estuvo # estar
I was (tired, when you called) = estaba | estuve | estoy | estaban # estar
it was (the party last night, a finished event) = fue | era | es | fui # ser
it was (the old house, a description) = era | fue | es | eran # ser
I got up (this morning) = me levanté | me levantaba | me levanto | se levantó # levantarse
I got up (every day, back then) = me levantaba | me levanté | me levanto | se levantaban # levantarse
they arrived (last night) = llegaron | llegaban | llegan | llegamos # llegar
they arrived (always late, back then) = llegaban | llegaron | llegan | llegábamos # llegar
he read (last night, the whole book) = leyó | leía | lee | leí # leer
he read (every night, back then) = leía | leyó | lee | leían # leer
you all slept (last night) = durmieron | dormían | duermen | dormimos # dormir
you all slept (every afternoon, back then) = dormían | durmieron | duermen | dormíamos # dormir
we wrote (yesterday) = escribimos | escribíamos | escribieron | escribí # escribir
we wrote (every week, back then) = escribíamos | escribimos | escribían | escribía # escribir
you (formal) bought (yesterday) = compró | compraba | compra | compraste # comprar
you (formal) bought (every Sunday, back then) = compraba | compró | compra | comprabas # comprar
they said (yesterday) = dijeron | decían | dicen | dijimos # decir
they said (always, back then) = decían | dijeron | dicen | decíamos # decir
// --- verbs that change meaning: the other persons ---
you (informal) met (for the first time) = conociste | conocías | supiste | sabías # conocer
you (informal) knew (a person, already) = conocías | conociste | sabías | supiste # conocer
we met (for the first time) = conocimos | conocíamos | supimos | sabíamos # conocer
they knew (a person, already) = conocían | conocieron | sabían | supieron # conocer
she found out = supo | sabía | conoció | conocía # saber
we found out = supimos | sabíamos | conocimos | conocíamos # saber
she knew (a fact) = sabía | supo | conocía | conoció # saber
we knew (a fact) = sabíamos | supimos | conocíamos | conocimos # saber
they knew (a fact) = sabían | supieron | conocían | conocieron # saber
he managed to = pudo | podía | quiso | supo # poder
they managed to = pudieron | podían | quisieron | supieron # poder
she couldn't (she tried and failed) = no pudo | no podía | no quiso | no supo # poder
she refused to = no quiso | no quería | no pudo | no sabía # querer
they refused to = no quisieron | no querían | no pudieron | no sabían # querer
you (informal) wanted to (a feeling) = querías | quisiste | podías | sabías # querer
we wanted to (a feeling) = queríamos | quisimos | podíamos | sabíamos # querer
they wanted to (a feeling) = querían | quisieron | podían | sabían # querer
// --- background + event ---
You (informal) were sleeping when I called = Dormías cuando llamé | Dormiste cuando llamé | Dormías cuando llamaba | Dormiste cuando llamaba
They were eating when we arrived = Comían cuando llegamos | Comieron cuando llegamos | Comían cuando llegábamos | Comieron cuando llegábamos
I was studying when my mom came in = Estudiaba cuando entró mi mamá | Estudié cuando entró mi mamá | Estudiaba cuando entraba mi mamá | Estudié cuando entraba mi mamá
We were playing when it started to rain = Jugábamos cuando empezó a llover | Jugamos cuando empezó a llover | Jugábamos cuando empezaba a llover | Jugamos cuando empezaba a llover
You all were talking when the teacher (f.) arrived = Hablaban cuando llegó la maestra | Hablaron cuando llegó la maestra | Hablaban cuando llegaba la maestra | Hablaron cuando llegaba la maestra
It was cold when I got up = Hacía frío cuando me levanté | Hizo frío cuando me levanté | Hacía frío cuando me levantaba | Hace frío cuando me levanté
I was ten when I met Luis = Tenía diez años cuando conocí a Luis | Tuve diez años cuando conocí a Luis | Tenía diez años cuando conocía a Luis | Era diez años cuando conocí a Luis
They were tired, so they went to bed = Estaban cansados, así que se acostaron | Estuvieron cansados, así que se acostaban | Estaban cansados, así que se acostaban | Eran cansados, así que se acostaron
We didn't go because it was raining = No fuimos porque llovía | No íbamos porque llovía | No fuimos porque llueve | No vamos porque llovía
// --- one time vs. habit in sentences ---
Yesterday we ate pizza = Ayer comimos pizza | Ayer comíamos pizza | Ayer comieron pizza | Ayer comemos pizza
On Fridays we used to eat pizza = Los viernes comíamos pizza | Los viernes comimos pizza | Los viernes comían pizza | Los viernes comemos pizza
Last night you (informal) went to bed late = Anoche te acostaste tarde | Anoche te acostabas tarde | Anoche te acuestas tarde | Anoche se acostó tarde
Back then you (informal) always went to bed late = En esa época siempre te acostabas tarde | En esa época siempre te acostaste tarde | En esa época siempre te acuestas tarde | En esa época siempre se acostaba tarde
Last year she traveled to Chile = El año pasado viajó a Chile | El año pasado viajaba a Chile | El año pasado viaja a Chile | El año pasado viajé a Chile
She used to travel a lot = Viajaba mucho | Viajó mucho | Viaja mucho | Viajaban mucho
Once we saw a very big dog = Una vez vimos un perro muy grande | Una vez veíamos un perro muy grande | Una vez vemos un perro muy grande | Una vez vieron un perro muy grande
Every day they saw the same bus = Todos los días veían el mismo autobús | Todos los días vieron el mismo autobús | Todos los días ven el mismo autobús | Todos los días veíamos el mismo autobús
Suddenly you all left = De repente se fueron | De repente se iban | De repente se van | De repente nos fuimos

## level-es-perfect
// --- comer, hablar, vivir ---
you (informal) have eaten = has comido | ha comido | has comida | hemos comido # comer
he has eaten = ha comido | he comido | ha comida | han comido # comer
we have eaten = hemos comido | habemos comido | han comido | hemos comidos # comer
they have eaten = han comido | ha comido | han comidos | hemos comido # comer
I have spoken = he hablado | ha hablado | he hablada | tengo hablado # hablar
she has spoken = ha hablado | he hablado | has hablado | ha hablando # hablar
we have spoken = hemos hablado | habemos hablado | han hablado | hemos hablados # hablar
they have spoken = han hablado | ha hablado | han hablados | hemos hablado # hablar
I have lived = he vivido | ha vivido | he vivo | he vivida # vivir
you (informal) have lived = has vivido | ha vivido | has vivo | hemos vivido # vivir
we have lived = hemos vivido | habemos vivido | han vivido | hemos vividos # vivir
they have lived = han vivido | ha vivido | han vivo | hemos vivido # vivir
// --- hacer, ver, decir ---
you (informal) have done = has hecho | has hacido | ha hecho | has hecha # hacer
she has done = ha hecho | ha hacido | he hecho | han hecho # hacer
we have done = hemos hecho | hemos hacido | han hecho | hemos hechos # hacer
they have done = han hecho | han hacido | ha hecho | han hechos # hacer
I have seen = he visto | he veído | ha visto | he vista # ver
he has seen = ha visto | ha veído | he visto | han visto # ver
we have seen = hemos visto | hemos veído | han visto | hemos vistos # ver
they have seen = han visto | han veído | ha visto | han vistos # ver
I have said = he dicho | he decido | ha dicho | he dicha # decir
you (informal) have said = has dicho | has decido | ha dicho | hemos dicho # decir
we have said = hemos dicho | hemos decido | han dicho | hemos dichos # decir
they have said = han dicho | han decido | ha dicho | han dichos # decir
// --- escribir, poner, volver ---
I have written = he escrito | he escribido | ha escrito | he escrita # escribir
you (informal) have written = has escrito | has escribido | ha escrito | has escrita # escribir
she has written = ha escrito | ha escribido | he escrito | han escrito # escribir
they have written = han escrito | han escribido | ha escrito | han escritos # escribir
I have put = he puesto | he ponido | ha puesto | he puesta # poner
you (informal) have put = has puesto | has ponido | ha puesto | has puesta # poner
he has put = ha puesto | ha ponido | he puesto | han puesto # poner
we have put = hemos puesto | hemos ponido | han puesto | hemos puestos # poner
I have returned = he vuelto | he volvido | ha vuelto | he vuelta # volver
you (informal) have returned = has vuelto | has volvido | ha vuelto | has vuelta # volver
she has returned = ha vuelto | ha volvido | he vuelto | ha vuelta # volver
we have returned = hemos vuelto | hemos volvido | han vuelto | hemos vueltos # volver
// --- romper, abrir, leer ---
I have broken = he roto | he rompido | ha roto | he rota # romper
you (informal) have broken = has roto | has rompido | ha roto | has rota # romper
they have broken = han roto | han rompido | ha roto | han rotos # romper
I have opened = he abierto | he abrido | ha abierto | he abierta # abrir
we have opened = hemos abierto | hemos abrido | han abierto | hemos abiertos # abrir
they have opened = han abierto | han abrido | ha abierto | han abiertos # abrir
I have read = he leído | he lido | ha leído | he leyendo # leer
she has read = ha leído | ha lido | he leído | ha leyendo # leer
we have read = hemos leído | hemos lido | han leído | hemos leídos # leer
they have read = han leído | han lido | ha leído | han leídos # leer
// --- estar, ir, jugar, aprender ---
you (informal) have been (somewhere) = has estado | has sido | ha estado | has estando # estar
she has been (somewhere) = ha estado | ha sido | he estado | ha estando # estar
we have been (somewhere) = hemos estado | hemos sido | han estado | hemos estados # estar
they have been (somewhere) = han estado | han sido | ha estado | han estados # estar
I have gone = he ido | he ir | ha ido | he ida # ir
you (informal) have gone = has ido | has ir | ha ido | has ida # ir
they have gone = han ido | ha ido | han idos | hemos ido # ir
I have played = he jugado | ha jugado | he jugada | he jugando # jugar
you all have learned = han aprendido | ha aprendido | han aprendidos | hemos aprendido # aprender
// --- pronouns go before haber ---
I have gotten up = me he levantado | he me levantado | me ha levantado | me he levantada # levantarse
You (informal) have washed your hands = Te has lavado las manos | Has te lavado las manos | Te ha lavado las manos | Te has lavados las manos # lavarse
I have seen them (the photos) = Las he visto | Los he visto | He las visto | Las he vistas
We have told her the truth = Le hemos dicho la verdad | La hemos dicho la verdad | Hemos le dicho la verdad | Le han dicho la verdad
// --- acabar de: the other persons ---
You (informal) just arrived = Acabas de llegar | Acabas llegar | Acaba de llegar | Acabas de llegas # acabar de
He just left = Acaba de salir | Acaba salir | Acabo de salir | Acaba de sale # acabar de
You all just ate = Acaban de comer | Acaban comer | Acabamos de comer | Acaban de comen # acabar de
We just saw the movie = Acabamos de ver la película | Acabamos ver la película | Acaban de ver la película | Acabamos de vemos la película # acabar de
// --- participles as adjectives: -o, -a, -os, -as ---
The doors are open = Las puertas están abiertas | Las puertas están abiertos | Las puertas son abiertas | Las puertas están abierta
The book is open = El libro está abierto | El libro está abierta | El libro es abierto | El libro está abrido
The windows are broken = Las ventanas están rotas | Las ventanas están rotos | Las ventanas están rompidas | Las ventanas son rotas
The store is closed = La tienda está cerrada | La tienda está cerrado | La tienda es cerrada | La tienda está cerrando

## level-es-future-conditional
// --- future: regular verbs ---
you (informal) will speak = hablarás | hablarías | hablará | hablaste # hablar
he will speak = hablará | hablaría | hablaré | habló # hablar
we will speak = hablaremos | hablaríamos | hablarán | hablamos # hablar
they will speak = hablarán | hablarían | hablaremos | hablaron # hablar
I will eat = comeré | comería | comerá | comí # comer
you (informal) will eat = comerás | comerías | comerá | comes # comer
they will eat = comerán | comerían | comeremos | comen # comer
I will live = viviré | viviría | vivirá | viví # vivir
we will live = viviremos | viviríamos | vivirán | vivimos # vivir
you (informal) will go = irás | irías | irá | ibas # ir
she will go = irá | iría | iré | iba # ir
we will go = iremos | iríamos | irán | íbamos # ir
they will go = irán | irían | iremos | iban # ir
I will be (ser) = seré | sería | será | era # ser
you (informal) will be (ser) = serás | serías | será | eras # ser
we will be (ser) = seremos | seríamos | serán | éramos # ser
they will be (ser) = serán | serían | seremos | eran # ser
I will be (estar) = estaré | estaría | estará | estaba # estar
// --- future: irregular stems ---
I will have = tendré | teneré | tendría | tendrá # tener
he will have = tendrá | tenerá | tendría | tendré # tener
we will have = tendremos | teneremos | tendríamos | tendrán # tener
they will have = tendrán | tenerán | tendrían | tendremos # tener
I will do = haré | haceré | haría | hará # hacer
you (informal) will do = harás | hacerás | harías | hará # hacer
we will do = haremos | haceremos | haríamos | harán # hacer
they will do = harán | hacerán | harían | haremos # hacer
I will be able to = podré | poderé | podría | podrá # poder
you (informal) will be able to = podrás | poderás | podrías | podrá # poder
they will be able to = podrán | poderán | podrían | podremos # poder
I will go out = saldré | saliré | saldría | saldrá # salir
you (informal) will go out = saldrás | salirás | saldrías | saldrá # salir
she will go out = saldrá | salirá | saldría | saldré # salir
you (informal) will say = dirás | decirás | dirías | dirá # decir
she will say = dirá | decirá | diría | diré # decir
we will say = diremos | deciremos | diríamos | dirán # decir
they will say = dirán | decirán | dirían | diremos # decir
I will know = sabré | saberé | sabría | sabrá # saber
you (informal) will know = sabrás | saberás | sabrías | sabrá # saber
we will know = sabremos | saberemos | sabríamos | sabrán # saber
they will know = sabrán | saberán | sabrían | sabremos # saber
I will come = vendré | veniré | vendría | vendrá # venir
she will come = vendrá | venirá | vendría | vendré # venir
we will come = vendremos | veniremos | vendríamos | vendrán # venir
you (informal) will put = pondrás | ponerás | pondrías | pondrá # poner
we will put = pondremos | poneremos | pondríamos | pondrán # poner
they will put = pondrán | ponerán | pondrían | pondremos # poner
// --- conditional: regular verbs ---
you (informal) would go = irías | irás | ibas | iría # ir
we would go = iríamos | iremos | íbamos | irían # ir
they would go = irían | irán | iban | iríamos # ir
you (informal) would like = te gustaría | te gustará | te gustaba | me gustaría # gustar
we would like = nos gustaría | nos gustará | nos gustaba | nos gustaríamos # gustar
they would like = les gustaría | les gustará | le gustaría | les gustaba # gustar
I should = debería | deberé | deberías | deberíamos # deber
we should = deberíamos | deberemos | deberían | debería # deber
you all should = deberían | deberán | deberíamos | deberías # deber
I would be (ser) = sería | seré | era | serías # ser
they would be (ser) = serían | serán | eran | seríamos # ser
we would speak = hablaríamos | hablaremos | hablábamos | hablarían # hablar
they would eat = comerían | comerán | comían | comeríamos # comer
I would live = viviría | viviré | vivía | vivirías # vivir
// --- conditional: irregular stems ---
I would do = haría | haré | hacería | harías # hacer
you (informal) would do = harías | harás | hacerías | haría # hacer
we would do = haríamos | haremos | haceríamos | harían # hacer
they would do = harían | harán | hacerían | haríamos # hacer
I would have = tendría | tendré | tenería | tendrías # tener
you (informal) would have = tendrías | tendrás | tenerías | tendría # tener
they would have = tendrían | tendrán | tenerían | tendríamos # tener
I would say = diría | diré | deciría | dirías # decir
you (informal) would say = dirías | dirás | decirías | diría # decir
we would say = diríamos | diremos | deciríamos | dirían # decir
I could (would be able to) = podría | podré | podía | podrías # poder
you (formal) could (would be able to) = podría | podrá | podrías | podía # poder
we could (would be able to) = podríamos | podremos | podíamos | podrían # poder
they could (would be able to) = podrían | podrán | podían | podríamos # poder
she would come = vendría | vendrá | venería | vendrías # venir
they would come = vendrían | vendrán | venirían | vendríamos # venir
we would go out = saldríamos | saldremos | saliríamos | saldrían # salir
I would know = sabría | sabré | sabería | sabrías # saber
he would put = pondría | pondrá | ponería | pondrías # poner
there would be = habría | habrá | habrían | había # hay

## level-es-commands
// --- tú: negative ---
don't write! (informal) = no escribas | no escribe | no escriba | no escribes # escribir
don't put that there! (informal) = no pongas eso ahí | no pon eso ahí | no ponga eso ahí | no pones eso ahí # poner
don't say that! (informal) = no digas eso | no di eso | no diga eso | no dices eso # decir
don't be like that! (informal) = no seas así | no sé así | no sea así | no eres así # ser
// --- usted: affirmative and negative ---
eat! (formal) = coma | come | comas | coman # comer
write! (formal) = escriba | escribe | escribas | escriban # escribir
come! (formal) = venga | ven | vengas | vengan # venir
put! (formal) = ponga | pon | pongas | pongan # poner
go out! (formal) = salga | sal | salgas | salgan # salir
have! (formal) = tenga | ten | tengas | tengan # tener
do! (formal) = haga | haz | hagas | hagan # hacer
say! (formal) = diga | di | digas | digan # decir
go! (formal) = vaya | ve | vayas | vayan # ir
be! (formal) = sea | sé | seas | sean # ser
don't speak! (formal) = no hable | no habla | no hables | no hablen # hablar
don't go! (formal) = no vaya | no va | no vayas | no vayan # ir
// --- ustedes: affirmative and negative ---
speak! (you all) = hablen | hablan | hable | hablemos # hablar
write! (you all) = escriban | escriben | escriba | escribas # escribir
put! (you all) = pongan | ponen | ponga | pongas # poner
go out! (you all) = salgan | salen | salga | salgas # salir
do! (you all) = hagan | hacen | haga | hagas # hacer
say! (you all) = digan | dicen | diga | digas # decir
go! (you all) = vayan | van | vaya | vayas # ir
be! (you all) = sean | son | sea | seas # ser
don't speak! (you all) = no hablen | no hablan | no hable | no hables # hablar
don't eat! (you all) = no coman | no comen | no coma | no comas # comer
don't go out! (you all) = no salgan | no salen | no salga | no salgas # salir
don't do that! (you all) = no hagan eso | no hacen eso | no haga eso | no hagas eso # hacer
// --- nosotros: let's ---
let's speak! (one word) = hablemos | hablamos | hablen | hablaremos # hablar
let's eat! (one word) = comamos | comemos | coman | comeremos # comer
Let's do it! = ¡Hagámoslo! | ¡Hacémoslo! | ¡Háganlo! | ¡Lo hagamos! # hacer
Let's not go = No vayamos | No vamos | No vayan | No vámonos # ir
Let's sit down! = ¡Sentémonos! | ¡Sentémosnos! | ¡Siéntense! | ¡Nos sentamos! # sentarse
Let's get up! = ¡Levantémonos! | ¡Levantémosnos! | ¡Levántense! | ¡Nos levantamos! # levantarse
Let's study! = ¡Vamos a estudiar! | ¡Vamos estudiar! | ¡Vamos a estudiamos! | ¡Van a estudiar!
// --- everyday commands: the other persons ---
Close the door, please (formal) = Cierre la puerta, por favor | Cierra la puerta, por favor | Cerre la puerta, por favor | Cierren la puerta, por favor
Close the door (you all) = Cierren la puerta | Cierran la puerta | Cierre la puerta | Cerren la puerta
Don't close the window (informal) = No cierres la ventana | No cierra la ventana | No cierre la ventana | No cierras la ventana
Turn off your phones (you all) = Apaguen sus celulares | Apagan sus celulares | Apagen sus celulares | Apague sus celulares
Don't turn off the light (informal) = No apagues la luz | No apaga la luz | No apages la luz | No apague la luz
Don't touch that! (you all) = ¡No toquen eso! | ¡No tocan eso! | ¡No tocen eso! | ¡No toque eso!
Don't be late (you all) = No lleguen tarde | No llegan tarde | No llegen tarde | No llegue tarde
Do your homework (you all) = Hagan su tarea | Hacen su tarea | Haga su tarea | Haz su tarea
Be careful! (formal) = ¡Tenga cuidado! | ¡Ten cuidado! | ¡Tiene cuidado! | ¡Tengan cuidado!
Be careful! (you all) = ¡Tengan cuidado! | ¡Tienen cuidado! | ¡Tenga cuidado! | ¡Ten cuidado!
Come here! (you all) = ¡Vengan aquí! | ¡Vienen aquí! | ¡Venga aquí! | ¡Ven aquí!
Don't run! (informal) = ¡No corras! | ¡No corre! | ¡No corra! | ¡No corres!
// --- commands with pronouns ---
Do it! (informal) = ¡Hazlo! | ¡Hágalo! | ¡Lo haz! | ¡Lo haces!
Don't do it! (informal) = ¡No lo hagas! | ¡No hazlo! | ¡No lo haces! | ¡No lo haga!
Do it! (formal) = ¡Hágalo! | ¡Hazlo! | ¡Lo haga! | ¡Háganlo!
Do it! (you all) = ¡Háganlo! | ¡Hácenlo! | ¡Hágalo! | ¡Lo hagan!
Help me! (formal) = ¡Ayúdeme! | ¡Ayúdame! | ¡Me ayude! | ¡Ayúdenme!
Help us! (you all) = ¡Ayúdennos! | ¡Ayúdanos! | ¡Nos ayudan! | ¡Ayúdenme!
Call me tomorrow (formal) = Llámeme mañana | Llámame mañana | Me llame mañana | Llámenme mañana
Don't call me (formal) = No me llame | No llámeme | No me llames | No me llama
Give me the book (formal) = Deme el libro | Dame el libro | Dele el libro | Denme el libro
Give it to me (the book, informal) = Dámelo | Dámela | Démelo | Me lo da
Give it to me (the key, formal) = Démela | Dámela | Démelo | Me la dé
Don't give it to me (the book, informal) = No me lo des | No dámelo | No me lo das | No me lo dé
Give it to him (the ball, informal) = Dásela | Dálela | Dáselo | Désela
Tell me (formal) = Dígame | Dime | Me diga | Díganme
Tell it to me (formal) = Dígamelo | Dímelo | Me lo diga | Dígalome
Don't tell them anything (informal) = No les digas nada | No los digas nada | No diles nada | No les dices nada
Buy it! (the book, informal) = ¡Cómpralo! | ¡Cómprala! | ¡Lo compra! | ¡Cómprelo!
Buy them! (the shoes, formal) = ¡Cómprelos! | ¡Cómpralos! | ¡Cómprelas! | ¡Los compre!
Don't buy them! (the shoes, informal) = ¡No los compres! | ¡No cómpralos! | ¡No las compres! | ¡No los compras!
Send it to me (the message, informal) = Mándamelo | Mándamela | Mándemelo | Me lo manda
Don't send it to me (the photo, informal) = No me la mandes | No mándamela | No me lo mandes | No me la mandas
// --- reflexive commands ---
Get up! (formal) = ¡Levántese! | ¡Levántate! | ¡Se levanta! | ¡Levántense!
Get up! (you all) = ¡Levántense! | ¡Levántanse! | ¡Levántese! | ¡Se levantan!
Don't get up (informal) = No te levantes | No levántate | No te levantas | No se levante
Sit down! (you all) = ¡Siéntense! | ¡Siéntanse! | ¡Siéntese! | ¡Se sientan!
Don't sit there (informal) = No te sientes ahí | No siéntate ahí | No te sientas ahí | No se siente ahí
Have fun! (formal) = ¡Diviértase! | ¡Diviértete! | ¡Se divierte! | ¡Diviértanse!
Wash your hands (you all) = Lávense las manos | Lávanse las manos | Lávese las manos | Se lavan las manos
Wash your hands (formal) = Lávese las manos | Lávate las manos | Se lava las manos | Lávase las manos
Be quiet! (informal) = ¡Cállate! | ¡Cállese! | ¡Te callas! | ¡Cállete!
Go to bed! (you all) = ¡Acuéstense! | ¡Acuéstanse! | ¡Acuéstese! | ¡Se acuestan!
Don't go to bed late (informal) = No te acuestes tarde | No acuéstate tarde | No te acuestas tarde | No se acueste tarde
Put on your shoes (informal) = Ponte los zapatos | Póngase los zapatos | Te pones los zapatos | Ponte las zapatos

## level-es-subjunctive
// --- subjunctive forms: every person ---
that you (informal) speak (subjunctive) = que hables | que hablas | que hable | que hablabas # hablar
that we speak (subjunctive) = que hablemos | que hablamos | que hablen | que hablaremos # hablar
that they speak (subjunctive) = que hablen | que hablan | que hable | que hablaron # hablar
that I eat (subjunctive) = que coma | que como | que comí | que comas # comer
that we eat (subjunctive) = que comamos | que comemos | que coman | que comimos # comer
that they eat (subjunctive) = que coman | que comen | que coma | que comían # comer
that I live (subjunctive) = que viva | que vivo | que viví | que vivas # vivir
that you (informal) live (subjunctive) = que vivas | que vives | que viva | que vivías # vivir
that I come (subjunctive) = que venga | que vengo | que viene | que vengas # venir
that we come (subjunctive) = que vengamos | que venimos | que vengan | que viengamos # venir
that they come (subjunctive) = que vengan | que vienen | que venan | que venga # venir
that I go (subjunctive) = que vaya | que voy | que va | que vayas # ir
that you (informal) go (subjunctive) = que vayas | que vas | que vaya | que ibas # ir
that they go (subjunctive) = que vayan | que van | que vaya | que iban # ir
that I have (subjunctive) = que tenga | que tengo | que tienga | que tengas # tener
that you (informal) have (subjunctive) = que tengas | que tienes | que tiengas | que tenga # tener
that we have (subjunctive) = que tengamos | que tenemos | que tengan | que tuvimos # tener
that they have (subjunctive) = que tengan | que tienen | que tiengan | que tenga # tener
that I do (subjunctive) = que haga | que hago | que hace | que hagas # hacer
that you (informal) do (subjunctive) = que hagas | que haces | que haga | que hacas # hacer
that we do (subjunctive) = que hagamos | que hacemos | que hagan | que hacamos # hacer
that I am (ser, subjunctive) = que sea | que soy | que esté | que seas # ser
that you (informal) are (ser, subjunctive) = que seas | que eres | que estés | que sea # ser
that we are (ser, subjunctive) = que seamos | que somos | que estemos | que sean # ser
that they are (ser, subjunctive) = que sean | que son | que estén | que sea # ser
that I am (estar, subjunctive) = que esté | que estoy | que sea | que estés # estar
that we are (estar, subjunctive) = que estemos | que estamos | que seamos | que estén # estar
that they are (estar, subjunctive) = que estén | que están | que sean | que esté # estar
that I know (subjunctive) = que sepa | que sé | que sabo | que sepas # saber
that you (informal) know (subjunctive) = que sepas | que sabes | que sepa | que sabías # saber
that they know (subjunctive) = que sepan | que saben | que sepa | que supieron # saber
that I can (subjunctive) = que pueda | que puedo | que poda | que puedas # poder
that you (informal) can (subjunctive) = que puedas | que puedes | que podas | que pueda # poder
that we can (subjunctive) = que podamos | que podemos | que puedamos | que puedan # poder
// --- quiero que ---
I want him to come = Quiero que venga | Quiero que viene | Quiero que vengas | Quiero venir
I want you all to come = Quiero que vengan | Quiero que vienen | Quiero que vengas | Quiero que venir
She wants us to come = Quiere que vengamos | Quiere que venimos | Quiere que vengan | Quiere venir
I want you (informal) to do your homework = Quiero que hagas tu tarea | Quiero que haces tu tarea | Quiero que haga tu tarea | Quiero hacer tu tarea
They want me to study more = Quieren que estudie más | Quieren que estudio más | Quieren que estudié más | Quieren estudiar más
My dad wants us to clean the house = Mi papá quiere que limpiemos la casa | Mi papá quiere que limpiamos la casa | Mi papá quiere que limpien la casa | Mi papá quiere limpiar la casa
I want you all to read this book = Quiero que lean este libro | Quiero que leen este libro | Quiero que leas este libro | Quiero leer este libro
// --- espero que, ojalá ---
I hope you (informal) can come = Espero que puedas venir | Espero que puedes venir | Espero que podas venir | Espero que pueda venir
I hope they have time = Espero que tengan tiempo | Espero que tienen tiempo | Espero que tendrán tiempo | Espero que tenga tiempo
I hope we win = Espero que ganemos | Espero que ganamos | Espero que ganaremos | Espero que ganen
I hope she is well = Espero que esté bien | Espero que está bien | Espero que sea bien | Espero que estés bien
I hope you all have fun = Espero que se diviertan | Espero que se divierten | Espero que te diviertas | Espero que se divertan
We hope you (informal) arrive early = Esperamos que llegues temprano | Esperamos que llegas temprano | Esperamos que llegue temprano | Esperamos que llegarás temprano
Hopefully you (informal) can come = Ojalá puedas venir | Ojalá puedes venir | Ojalá podrás venir | Ojalá pueda venir
Hopefully they come = Ojalá vengan | Ojalá vienen | Ojalá vendrán | Ojalá venga
Hopefully I have time = Ojalá tenga tiempo | Ojalá tengo tiempo | Ojalá tendré tiempo | Ojalá tengas tiempo
Hopefully it doesn't rain = Ojalá no llueva | Ojalá no llueve | Ojalá no lloverá | Ojalá no llova
Hopefully we go to the beach = Ojalá vayamos a la playa | Ojalá vamos a la playa | Ojalá iremos a la playa | Ojalá vayan a la playa
// --- es ... que, no creo que, dudo que, cuando, para que ---
It's important that you (informal) know the truth = Es importante que sepas la verdad | Es importante que sabes la verdad | Es importante que sepa la verdad | Es importante que sabrás la verdad
It's necessary that we do the homework = Es necesario que hagamos la tarea | Es necesario que hacemos la tarea | Es necesario que hagan la tarea | Es necesario que haremos la tarea
I don't think he has money = No creo que tenga dinero | No creo que tiene dinero | No creo que tengas dinero | No creo que tendrá dinero
I doubt they know = Dudo que sepan | Dudo que saben | Dudo que sabían | Dudo que sepa
When they arrive, we'll eat = Cuando lleguen, comeremos | Cuando llegan, comeremos | Cuando llegarán, comeremos | Cuando lleguen, comeríamos
When we have time, we'll go = Cuando tengamos tiempo, iremos | Cuando tenemos tiempo, iremos | Cuando tendremos tiempo, iremos | Cuando tengamos tiempo, iríamos
so that they can study = para que puedan estudiar | para que pueden estudiar | por que puedan estudiar | para puedan estudiar
// --- if clauses ---
If you (informal) have time, call me = Si tienes tiempo, llámame | Si tengas tiempo, llámame | Si tendrás tiempo, llámame | Si tienes tiempo, llámeme
If we have money, we'll travel = Si tenemos dinero, viajamos | Si tengamos dinero, viajamos | Si tendremos dinero, viajamos | Si tuvimos dinero, viajamos
If they come, we'll eat pizza = Si vienen, comemos pizza | Si vengan, comemos pizza | Si vendrán, comemos pizza | Si vinieron, comemos pizza
If you (informal) had money, you would travel = Si tuvieras dinero, viajarías | Si tendrías dinero, viajarías | Si tenías dinero, viajarías | Si tengas dinero, viajarías
If we had time, we would go = Si tuviéramos tiempo, iríamos | Si tendríamos tiempo, iríamos | Si tengamos tiempo, iríamos | Si tuviéramos tiempo, iremos
If they had a car, they would come = Si tuvieran un carro, vendrían | Si tendrían un carro, vendrían | Si tengan un carro, vendrían | Si tuvieran un carro, vendrán
If I were rich, I would buy a house = Si fuera rico, compraría una casa | Si sería rico, compraría una casa | Si era rico, compraría una casa | Si fuera rico, compraré una casa || Si fuera rica, compraría una casa | Si sería rica, compraría una casa | Si era rica, compraría una casa | Si fuera rica, compraré una casa
// --- por vs para ---
This gift is for my mom = Este regalo es para mi mamá | Este regalo es por mi mamá | Este regalo es para mí mamá | Este regalo está para mi mamá
Thanks for the gift = Gracias por el regalo | Gracias para el regalo | Gracias por la regalo | Gracias del regalo
Thanks for helping me = Gracias por ayudarme | Gracias para ayudarme | Gracias por me ayudas | Gracias por ayudarse
I study to learn = Estudio para aprender | Estudio por aprender | Estudio para aprendo | Estudio a aprender
I need the homework by tomorrow = Necesito la tarea para mañana | Necesito la tarea por mañana | Necesito la tarea en mañana | Necesito el tarea para mañana
twice a day = dos veces por día | dos veces para día | dos tiempos por día | dos vez por día
We're leaving for Peru on Monday = Salimos para Perú el lunes | Salimos por Perú el lunes | Salimos para Perú en lunes | Salimos de Perú el lunes
The bus goes through downtown = El autobús pasa por el centro | El autobús pasa para el centro | El autobús pasa por la centro | El autobús pasa a el centro
I bought the jacket for twenty dollars = Compré la chaqueta por veinte dólares | Compré la chaqueta para veinte dólares | Compré la chaqueta por veinte dólar | Compré la chaqueta por veintes dólares
We didn't go out because of the cold = No salimos por el frío | No salimos para el frío | No salimos porque el frío | No salimos por la frío
This homework is for the teacher (f.) = Esta tarea es para la maestra | Esta tarea es por la maestra | Esta tarea es para el maestra | Esta tarea está para la maestra
For me, it's easy = Para mí, es fácil | Por mí, es fácil | Para mi, es fácil | Para yo, es fácil
I studied for two hours = Estudié por dos horas | Estudié para dos horas | Estudié por dos hora | Estudió por dos horas
In the morning I go to school = Por la mañana voy a la escuela | Para la mañana voy a la escuela | Por el mañana voy a la escuela | Por la mañana voy en la escuela

`;

// The C lists by level id: { "level-es-ser": [questions…], … }. words.js makes the C levels from it.
const LEVEL_C_ES = linesBySection(C_LINES_ES, "levels-c-es.js");
