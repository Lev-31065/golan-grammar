// market-people-mx.js — Market Traders: the people of Mexico (written by Claude, 2026-12-22)
MK_PEOPLE.mx = {
  stall: { t: "Mi puestito", n: "My little stall" },

  traders: [
    // ───────────── MARKET: Mercado de Coyoacán ─────────────
    { id: "rocks", name: ["Doña Tere", "Doña Tere"], stall: ["Las Piedritas de Doña Tere", "Doña Tere's Little Stones"],
      look: { g: "f", age: "old", skin: "s3", hair: "bun", hairColor: "gray", beard: "none", hat: "none", glasses: true, shirt: "#6b4c9a", apron: "#e8dcc4", extra: "necklace" },
      awning: ["#5b3f8c", "#f2e6c9"],
      style: "friendly",
      markup: 1.3, floor: 0.85, give: 0.5, patience: 5, touchy: 0.5,
      buys: ["stone", "crystal", "fossil", "shell"], buyPay: 0.55, swap: true,
      lines: {
        hello: [
          ["¡Pásale, pásale! Ven a ver mis piedritas.", "Come in, come in! Come see my little stones."],
          ["Buenas, mijo. Soy {name}. ¿Te gustan las piedras?", "Hello, dear. I'm {name}. Do you like stones?", "Buenas, mija. Soy {name}. ¿Te gustan las piedras?"],
          ["¡Ay, qué gusto! Un coleccionista. ¿Qué buscas?", "Oh, how nice! A collector. What are you looking for?", "¡Ay, qué gusto! Una coleccionista. ¿Qué buscas?"],
          ["Adelante, sin pena. Se puede tocar, ¿eh?", "Go ahead, don't be shy. You can touch, okay?"]
        ],
        price: [
          ["Mira nomás qué belleza. Por {item}, {price}.", "Just look at this beauty. For {item}, {price}."],
          ["Por {item} te pido {price}. Es un precio justo.", "For {item} I'm asking {price}. It's a fair price."],
          ["Para ti, {item} en {price}, mijo.", "For you, {item} for {price}, dear.", "Para ti, {item} en {price}, mija."]
        ],
        counter: [
          ["¿Nomás {offer}? Ay, no. Te lo dejo en {price}.", "Only {offer}? Oh, no. I'll let you have it for {price}."],
          ["Con {offer} no me alcanza ni para el camión. Mejor {price}.", "{offer} won't even pay my bus fare. Better {price}."],
          ["Ándale pues, ni tú ni yo: {price}.", "Come on then, let's meet halfway: {price}."]
        ],
        accept: [
          ["Ándale, {offer}. Llévatelo y cuídamelo mucho.", "Okay, {offer}. Take it, and take good care of it."],
          ["Bueno, bueno, {offer}. Porque me caes bien.", "Fine, fine, {offer}. Because I like you."],
          ["Está bien, {offer}. Las piedras buscan a su dueño.", "All right, {offer}. Stones find their owner."]
        ],
        final: [
          ["Mira, {price} y es lo menos. Ya no le puedo bajar.", "Look, {price}, and that's the lowest. I can't go lower."],
          ["Te lo dejo en {price}, mi último precio.", "I'll let it go for {price}, my last price."],
          ["Ni un peso menos de {price}, mijo.", "Not one peso less than {price}, dear.", "Ni un peso menos de {price}, mija."]
        ],
        refuse: [
          ["Ay, no, así no se puede. Otro día será.", "Oh, no, it can't be like that. Another day."],
          ["Mejor me lo quedo para mi colección.", "I'd better keep it for my collection."],
          ["No, mijo, ya no. Pero vuelve cuando quieras.", "No, dear, no more. But come back whenever you like.", "No, mija, ya no. Pero vuelve cuando quieras."]
        ],
        insult: [
          ["¡Ay, Dios mío! ¿Eso? Ni por una piedra de río.", "Oh my God! That? Not even for a river pebble."],
          ["¡Jajaja! ¿Me viste cara de piedra? Bueno, sí, un poquito.", "Hahaha! Do I look like a rock to you? Well, yes, a little."],
          ["Esto tardó millones de años en formarse, ¿y me ofreces eso?", "This took millions of years to form, and you offer me that?"]
        ],
        confused: [
          ["¿Mande? No te entendí, mijo.", "Pardon? I didn't understand you, dear.", "¿Mande? No te entendí, mija."],
          ["¿Cómo dices? Ya no oigo bien. Otra vez.", "What did you say? My hearing isn't great. Again."],
          ["Ay, me perdiste. ¿Qué quieres, mi vida?", "Oh, you lost me. What do you want, sweetheart?"]
        ],
        thanks: [
          ["¡Gracias! Que te traiga buena suerte.", "Thank you! May it bring you good luck."],
          ["Gracias, mijo. Ponlo en la ventana, donde le dé el sol.", "Thanks, dear. Put it in the window, where the sun hits it.", "Gracias, mija. Ponlo en la ventana, donde le dé el sol."],
          ["¡Gracias! Llévate una bolsita para que no se raye.", "Thanks! Take a little bag so it doesn't get scratched."]
        ],
        bye: [
          ["¡Adiós! Que te vaya bonito.", "Bye! Go well."],
          ["Ándale, cuídate mucho. Aquí estoy diario.", "Okay, take good care. I'm here every day."],
          ["Vuelve pronto, el jueves me llegan piedras nuevas.", "Come back soon, new stones arrive on Thursday."]
        ],
        chat: [
          ["La obsidiana es vidrio de volcán. Los aztecas hacían cuchillos con ella.", "Obsidian is volcanic glass. The Aztecs made knives with it."],
          ["En Naica, Chihuahua, hay cristales más grandes que un camión.", "In Naica, Chihuahua, there are crystals bigger than a truck."],
          ["El ópalo de fuego viene de Querétaro. Mira cómo brilla.", "Fire opal comes from Querétaro. Look how it shines."],
          ["Mi esposo y yo buscábamos geodas en el desierto. ¡Qué tiempos!", "My husband and I hunted geodes in the desert. What times!"],
          ["Las amatistas de Guerrero son de las más bonitas del mundo.", "Amethysts from Guerrero are some of the prettiest in the world."],
          ["Si encuentras algo bonito, tráemelo. Yo te lo compro.", "If you find something pretty, bring it to me. I'll buy it."]
        ],
        buy: [
          ["¡Mira nomás! Te compro {item} por {price}.", "Look at that! I'll buy your {item} for {price}."],
          ["Qué buen ojo tienes. Por {item} te doy {price}.", "You have a good eye. For your {item} I'll give you {price}."],
          ["Ay, ¿y eso? ¿Me vendes {item} en {price}?", "Oh, what's that? Will you sell me your {item} for {price}?"]
        ],
        nobuy: [
          ["Ay, mijo, de eso ya tengo un montón.", "Oh, dear, I already have a pile of those.", "Ay, mija, de eso ya tengo un montón."],
          ["Gracias, pero eso no es lo mío. Yo nomás piedras y conchas.", "Thanks, but that's not my thing. Just stones and shells for me."],
          ["No, gracias. Eso no lo compro.", "No, thanks. I don't buy that."]
        ],
        swap: [
          ["¿Me cambias {item} por {offer}? Es buen trato.", "Will you swap me your {item} for my {offer}? It's a good deal."],
          ["Te propongo algo: {offer} por {item}. ¿Cómo ves?", "I have an idea: my {offer} for your {item}. What do you think?"],
          ["Como en los tianguis de antes: te doy {offer} por {item}.", "Like the markets of old: I'll give you my {offer} for your {item}."]
        ]
      } },

    { id: "produce", name: ["Don Chuy", "Don Chuy"], stall: ["Frutas y Verduras Don Chuy", "Don Chuy's Fruit & Veg"],
      look: { g: "m", age: "adult", skin: "s4", hair: "short", hairColor: "black", beard: "mustache", hat: "cap", glasses: false, shirt: "#c0392b", apron: "#2e7d32", extra: "pencil" },
      awning: ["#2e8b3d", "#f7e27a"],
      style: "flatterer",
      markup: 1.25, floor: 0.85, give: 0.55, patience: 4, touchy: 0.55,
      lines: {
        hello: [
          ["¡Pásele, pásele, güero! ¿Qué le damos?", "Come in, come in, pal! What can we get you?", "¡Pásele, pásele, güera! ¿Qué le damos?"],
          ["¡Bara, bara, bara! Pruébele sin compromiso, mi rey.", "Cheap, cheap, cheap! Have a taste, no obligation, my king.", "¡Bara, bara, bara! Pruébele sin compromiso, mi reina."],
          ["¡Llévele, llévele! Fruta fresca, recién llegada de la Central.", "Get it, get it! Fresh fruit, just in from the wholesale market."],
          ["Buenos días, marchante. Aquí {name}, a sus órdenes.", "Good morning, my dear customer. {name} here, at your service.", "Buenos días, marchanta. Aquí {name}, a sus órdenes."]
        ],
        price: [
          ["Para usted, {item} en {price}. ¡Regalado!", "For you, {item} for {price}. A steal!"],
          ["Mire qué calidad. Por {item}, {price}, güero.", "Look at that quality. For {item}, {price}, pal.", "Mire qué calidad. Por {item}, {price}, güera."],
          ["Nomás {price} por {item}, y le pongo su pilón.", "Only {price} for {item}, and I'll throw in a little extra."]
        ],
        counter: [
          ["¿{offer}? No, marchante, a mí me sale más caro. {price}.", "{offer}? No, my friend, it costs me more than that. {price}.", "¿{offer}? No, marchanta, a mí me sale más caro. {price}."],
          ["Ni pa' usted ni pa' mí: se lo dejo en {price}.", "Not your price, not mine: I'll let it go for {price}."],
          ["Con {offer} no la hago, mi rey. ¿Qué tal {price}?", "I can't do it for {offer}, my king. How about {price}?", "Con {offer} no la hago, mi reina. ¿Qué tal {price}?"]
        ],
        accept: [
          ["¡Ándale, va! Por {offer}, y le pongo su pilón.", "Okay, deal! For {offer}, and I'll throw in a little extra."],
          ["Va que va, {offer}. ¡Porque es usted!", "Deal, {offer}. Because it's you!"],
          ["Bueno, por esa sonrisa, {offer}.", "Well, for that smile, {offer}."]
        ],
        final: [
          ["Ya, {price} y es lo menos, güero.", "Okay, {price} and that's the lowest, pal.", "Ya, {price} y es lo menos, güera."],
          ["Se lo dejo en {price}. Más barato, ni en la Central.", "I'll let it go for {price}. Not cheaper even at the wholesale market."],
          ["Último precio, marchante: {price}.", "Final price, my friend: {price}.", "Último precio, marchanta: {price}."]
        ],
        refuse: [
          ["No, mi rey, así pierdo. Otro día.", "No, my king, I'd lose money. Another day.", "No, mi reina, así pierdo. Otro día."],
          ["Uy, no se va a poder. Pero aquí está su casa.", "Ooh, that won't work. But you're always welcome here."],
          ["Mejor no, marchante. ¡Siguiente!", "Better not, my friend. Next!", "Mejor no, marchanta. ¡Siguiente!"]
        ],
        insult: [
          ["¡Úchala! ¿Eso? Con eso ni un limón le doy.", "Yikes! That? For that I won't even give you a lime."],
          ["¡No manches! Si me pagan así, me como yo la fruta.", "No way! If they pay me like that, I'll eat the fruit myself."],
          ["¡Ay, güero! Me quiere dejar sin comer.", "Oh, pal! You want me to go hungry.", "¡Ay, güera! Me quiere dejar sin comer."]
        ],
        confused: [
          ["¿Mande? No le entendí, marchante.", "Pardon? I didn't get you, my friend.", "¿Mande? No le entendí, marchanta."],
          ["¿Cómo? Hay mucho ruido aquí. ¿Otra vez?", "What? It's noisy here. Again?"],
          ["¿Eso qué es? Aquí nomás fruta y verdura.", "What's that? Only fruit and veg here."]
        ],
        thanks: [
          ["¡Gracias, marchante! Ahí le va su pilón.", "Thank you, my friend! Here's your little extra.", "¡Gracias, marchanta! Ahí le va su pilón."],
          ["Gracias, mi rey. ¡Que lo disfrute!", "Thanks, my king. Enjoy!", "Gracias, mi reina. ¡Que lo disfrute!"],
          ["¡Gracias! Lave todo bien antes de comer, ¿eh?", "Thanks! Wash everything well before eating, okay?"]
        ],
        bye: [
          ["¡Que le vaya bien! Aquí lo espero mañana.", "Take care! I'll be waiting for you here tomorrow.", "¡Que le vaya bien! Aquí la espero mañana."],
          ["¡Adiós, güero! No se pierda.", "Bye, pal! Don't be a stranger.", "¡Adiós, güera! No se pierda."],
          ["Ándele, ahí nos vemos.", "Alright, see you around."]
        ],
        chat: [
          ["El pilón es un regalito extra. Es tradición del mercado.", "The pilón is a little free extra. It's a market tradition."],
          ["Me levanto a las cuatro para ir a la Central de Abasto.", "I get up at four to go to the Central de Abasto wholesale market."],
          ["Los aguacates buenos vienen de Michoacán. ¡Pura mantequilla!", "The good avocados come from Michoacán. Pure butter!"],
          ["El mango Manila es el más dulce. Pruébelo.", "The Manila mango is the sweetest. Try it."],
          ["La jícama con limón y chile es lo mejor para el calor.", "Jícama with lime and chili is the best thing in the heat."],
          ["El jitomate es el rojo. El tomate verde es para la salsa verde.", "Jitomate is the red tomato. The green tomatillo is for green salsa."]
        ]
      } },

    { id: "chiles", name: ["Doña Rosa", "Doña Rosa"], stall: ["Chiles y Moles Doña Rosa", "Doña Rosa's Chilies & Moles"],
      look: { g: "f", age: "adult", skin: "s4", hair: "braids", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#8e2b2b", apron: "#f0c75e", extra: "earrings" },
      awning: ["#a52a2a", "#f4d35e"],
      style: "dramatic",
      markup: 1.4, floor: 0.9, give: 0.35, patience: 4, touchy: 0.65,
      lines: {
        hello: [
          ["¡Pásele, marchante! Huela nomás, huela.", "Come in, my friend! Just smell, smell.", "¡Pásele, marchanta! Huela nomás, huela."],
          ["Bienvenido a mi puesto. Soy {name}, la reina del mole.", "Welcome to my stall. I'm {name}, the queen of mole.", "Bienvenida a mi puesto. Soy {name}, la reina del mole."],
          ["¡Ay, por fin alguien con buen gusto!", "Oh, finally someone with good taste!"]
        ],
        price: [
          ["Por {item}, {price}. Es lo que cuesta la calidad.", "For {item}, {price}. That's what quality costs."],
          ["Mire, {item} en {price}. Su comida va a cambiar.", "Look, {item} for {price}. Your cooking will change."],
          ["Le doy {item} en {price}, y le regalo mi consejo.", "I'll give you {item} for {price}, and my advice for free."]
        ],
        counter: [
          ["¿{offer}? ¡Ay, me va a dar algo! No, {price}.", "{offer}? Oh, I'm going to faint! No, {price}."],
          ["¿Cómo que {offer}? ¡Mi abuelita me jala las orejas desde el cielo! {price}.", "What do you mean {offer}? My grandma would pull my ears from heaven! {price}."],
          ["Ay, marchante, me duele el corazón. Se lo dejo en {price}.", "Oh, my friend, my heart hurts. I'll let it go for {price}.", "Ay, marchanta, me duele el corazón. Se lo dejo en {price}."]
        ],
        accept: [
          ["Ay, está bien, {offer}. ¡Pero no le diga a nadie!", "Oh, fine, {offer}. But don't tell anyone!"],
          ["Me rompe el corazón, pero va: {offer}.", "It breaks my heart, but okay: {offer}."],
          ["Ándale pues, {offer}, nomás porque tiene cara de buena gente.", "Okay then, {offer}, only because you look like a good person."]
        ],
        final: [
          ["Mire, {price}. Si no, me muero de hambre.", "Look, {price}. Otherwise I'll starve."],
          ["Es lo menos: {price}. ¡Lo juro por mi mole!", "It's the lowest: {price}. I swear on my mole!"],
          ["Ni un peso menos, se lo dejo en {price}.", "Not one peso less, I'll let it go for {price}."]
        ],
        refuse: [
          ["¡No, no y no! Mejor se lo regalo a mi comadre.", "No, no and no! I'd rather give it to my best friend."],
          ["Ay, qué tristeza. Así no, marchante.", "Oh, how sad. Not like that, my friend.", "Ay, qué tristeza. Así no, marchanta."],
          ["Váyase, váyase, antes de que me ponga a llorar.", "Go, go, before I start crying."]
        ],
        insult: [
          ["¡Ay! ¡Me ofende! ¡Me ofende hasta el alma!", "Oh! You offend me! You offend my very soul!"],
          ["¿Eso? ¡Por eso no le doy ni el olorcito!", "That? For that I won't even give you the smell!"],
          ["¡Santo Dios! Tráiganme agua, que me desmayo.", "Good Lord! Bring me water, I'm fainting."]
        ],
        confused: [
          ["¿Mande? Ay, no le entiendo ni papa.", "Pardon? Oh, I don't understand a thing."],
          ["¿Qué dijo? Hable más fuerte, que aquí todo truena.", "What did you say? Speak up, it's so loud here."],
          ["Ay, marchante, me confunde. ¿Otra vez?", "Oh, my friend, you confuse me. Again?", "Ay, marchanta, me confunde. ¿Otra vez?"]
        ],
        thanks: [
          ["¡Gracias! Su mole va a quedar de concurso.", "Thank you! Your mole will be prize-winning."],
          ["Gracias, mi cielo. Que Dios se lo pague.", "Thank you, sweetheart. God bless you for it."],
          ["¡Gracias! Me cuenta cómo le quedó, ¿eh?", "Thank you! Tell me how it turned out, okay?"]
        ],
        bye: [
          ["¡Adiós! Que le vaya bonito.", "Bye! Go well."],
          ["Ay, ¿ya se va? Bueno, vuelva pronto.", "Oh, leaving already? Well, come back soon."],
          ["¡Cuídese! Y no le eche cátsup a todo.", "Take care! And don't put ketchup on everything."]
        ],
        chat: [
          ["El mole poblano lleva más de veinte ingredientes. ¡Hasta chocolate!", "Mole poblano has more than twenty ingredients. Even chocolate!"],
          ["El chipotle es un jalapeño ahumado. ¿A poco no sabía?", "Chipotle is a smoked jalapeño. You didn't know?"],
          ["El chile ancho es un poblano seco. Mismo chile, otro nombre.", "Ancho chili is a dried poblano. Same chili, another name."],
          ["En Oaxaca dicen que hay siete moles. Yo digo que hay mil.", "In Oaxaca they say there are seven moles. I say there are a thousand."],
          ["El habanero pica tanto que hace llorar a cualquiera.", "The habanero is so hot it makes anyone cry."],
          ["Mi mole se hace con calma, en cazuela de barro. ¡Tres días!", "My mole is made slowly, in a clay pot. Three days!"]
        ]
      } },

    { id: "sweets", name: ["Lalo", "Lalo"], stall: ["Dulcería La Abuelita", "Grandma's Candy Shop"],
      look: { g: "m", age: "teen", skin: "s3", hair: "wavy", hairColor: "brown", beard: "none", hat: "cap", glasses: false, shirt: "#f06292", apron: "#fff3e0", extra: "none" },
      awning: ["#ff6fa8", "#fff1c1"],
      style: "friendly",
      markup: 1.3, floor: 0.8, give: 0.65, patience: 5, touchy: 0.4,
      lines: {
        hello: [
          ["¡Qué onda! Pásale, hay dulces de todo.", "Hey, what's up! Come in, there's every kind of candy."],
          ["¡Hola! Soy {name}. Este puesto es de mi abuela.", "Hi! I'm {name}. This stall is my grandma's."],
          ["¿Qué tal, güero? ¿Algo dulce o algo con chile?", "Hey, pal! Something sweet or something with chili?", "¿Qué tal, güera? ¿Algo dulce o algo con chile?"]
        ],
        price: [
          ["Por {item}, {price}. ¡Está buenísimo, te lo juro!", "For {item}, {price}. It's super good, I swear!"],
          ["Mi abuela dice: {item}, {price}. Yo nomás obedezco.", "My grandma says: {item}, {price}. I just obey."],
          ["Para ti, {item} en {price}. ¿Quieres probar?", "For you, {item} for {price}. Want a taste?"]
        ],
        counter: [
          ["¿{offer}? Uy, mi abuela me regaña. Mejor {price}.", "{offer}? Yikes, my grandma will scold me. Better {price}."],
          ["Jaja, buen intento. ¿Qué tal {price}?", "Haha, nice try. How about {price}?"],
          ["Con {offer} no, pero con {price} sí. ¿Va?", "Not for {offer}, but for {price} yes. Deal?"]
        ],
        accept: [
          ["¡Va, {offer}! Pero no le digas a mi abuela.", "Deal, {offer}! But don't tell my grandma."],
          ["Órale, {offer}. Te ganaste mi respeto.", "Alright, {offer}. You've earned my respect."],
          ["Sale, {offer}. ¡Qué buen regateo!", "Okay, {offer}. Nice haggling!"]
        ],
        final: [
          ["Ya, ya, {price} y es lo menos, en serio.", "Okay, okay, {price} and that's the lowest, seriously."],
          ["Último precio: {price}. Si no, mi abuela me corre.", "Last price: {price}. Otherwise my grandma fires me."],
          ["No puedo bajarle más, de veras: {price}.", "I can't go lower, really: {price}."]
        ],
        refuse: [
          ["Nel, así no se puede. ¡Pero gracias!", "Nope, can't do it like that. But thanks!"],
          ["Uy, no. Mi abuela me está viendo desde allá.", "Ooh, no. My grandma is watching me from over there."],
          ["Mejor no, güero. Vuelve otro día.", "Better not, pal. Come back another day.", "Mejor no, güera. Vuelve otro día."]
        ],
        insult: [
          ["¡Jajaja! ¿Eso? ¿Me estás vacilando?", "Hahaha! That? Are you kidding me?"],
          ["¡No manches! Con eso ni un chicle.", "No way! For that, not even a piece of gum."],
          ["¿Eso? Eso cuesta el papelito, no el dulce.", "That? That's the price of the wrapper, not the candy."]
        ],
        confused: [
          ["¿Qué? No te entendí nada, jaja.", "What? I didn't understand a thing, haha."],
          ["Eh... ¿cómo? Dilo otra vez.", "Uh... what? Say it again."],
          ["¿Mande? Creo que comí mucha azúcar.", "Pardon? I think I ate too much sugar."]
        ],
        thanks: [
          ["¡Gracias! Pásale cuando quieras.", "Thanks! Come by whenever you want."],
          ["¡Gracias, güero! Ahí te va un chicle de pilón.", "Thanks, pal! Here's a gum as a bonus.", "¡Gracias, güera! Ahí te va un chicle de pilón."],
          ["¡Gracias! No te lo comas todo de una vez.", "Thanks! Don't eat it all at once."]
        ],
        bye: [
          ["¡Nos vemos! Cuídate.", "See you! Take care."],
          ["¡Sale, bye! Aquí andamos.", "Okay, bye! We'll be around."],
          ["¡Adiós! Regresa por más alegrías.", "Bye! Come back for more alegrías (and more joy)."]
        ],
        chat: [
          ["La alegría es de amaranto y miel. Los aztecas ya la comían.", "Alegría is made of amaranth and honey. The Aztecs already ate it."],
          ["El tamarindo con chile es lo más rico del mundo.", "Tamarind with chili is the tastiest thing in the world."],
          ["Mi abuela hace las cocadas. Su receta es secreta.", "My grandma makes the coconut candies. Her recipe is secret."],
          ["El mazapán se rompe si lo ves feo. Ábrelo con cuidado.", "Marzipan breaks if you look at it wrong. Open it carefully."],
          ["Después de la escuela ayudo aquí. Me pagan en dulces.", "After school I help here. They pay me in candy."],
          ["En México le ponemos chile a todo. ¡Hasta a la fruta!", "In Mexico we put chili on everything. Even on fruit!"]
        ]
      } },

    { id: "crafts", name: ["Don Isidro", "Don Isidro"], stall: ["Artesanías Oaxaca", "Oaxaca Crafts"],
      look: { g: "m", age: "old", skin: "s5", hair: "short", hairColor: "white", beard: "mustache", hat: "straw", glasses: false, shirt: "#f5f0e1", apron: null, extra: "none" },
      awning: ["#1d6fa5", "#f28c28"],
      style: "stubborn",
      markup: 1.5, floor: 0.95, give: 0.25, patience: 3, touchy: 0.6,
      lines: {
        hello: [
          ["Buenas tardes. Pase a ver, sin compromiso.", "Good afternoon. Come take a look, no obligation."],
          ["Bienvenido. Soy {name}, artesano de Oaxaca.", "Welcome. I'm {name}, a craftsman from Oaxaca.", "Bienvenida. Soy {name}, artesano de Oaxaca."],
          ["Pase, joven. Todo aquí está hecho a mano.", "Come in, young one. Everything here is handmade."]
        ],
        price: [
          ["Por {item}, {price}. Es hecho a mano, no de fábrica.", "For {item}, {price}. It's handmade, not from a factory."],
          ["Mire bien. Por {item} pido {price}, y vale más.", "Look closely. For {item} I ask {price}, and it's worth more."],
          ["Le doy {item} en {price}. Tardé días en hacerlo.", "I'll give you {item} for {price}. It took me days to make."]
        ],
        counter: [
          ["¿{offer}? No, joven. Esto es arte. {price}.", "{offer}? No, young one. This is art. {price}."],
          ["Con {offer} no pago ni la pintura. Son {price}.", "{offer} doesn't even pay for the paint. It's {price}."],
          ["Lo siento, el trabajo se respeta. Le pido {price}.", "Sorry, work deserves respect. I'm asking {price}."]
        ],
        accept: [
          ["Mmm... está bien, {offer}. Lléveselo con cariño.", "Hmm... all right, {offer}. Take it with love."],
          ["Bueno, {offer}. Usted sí sabe apreciar.", "Well, {offer}. You really know how to appreciate things."],
          ["Va pues, {offer}. Que le dé mucha alegría.", "Okay then, {offer}. May it bring you lots of joy."]
        ],
        final: [
          ["Mi último precio es {price}. El arte no se regatea.", "My last price is {price}. You don't haggle over art."],
          ["Se lo dejo en {price}, y ya no le muevo.", "I'll let it go for {price}, and I won't budge."],
          ["Es lo menos, joven: {price}.", "It's the lowest, young one: {price}."]
        ],
        refuse: [
          ["No, joven. Prefiero que se quede aquí.", "No, young one. I'd rather it stay here."],
          ["Así no. El trabajo de mis manos vale.", "Not like that. The work of my hands has value."],
          ["Ni modo. Otro día, con calma.", "Oh well. Another day, calmly."]
        ],
        insult: [
          ["¿Eso? Eso cuesta uno de plástico en el súper.", "That? That's what a plastic one costs at the supermarket."],
          ["Joven, con todo respeto: no.", "Young one, with all due respect: no."],
          ["¡Ja! Hasta mis alebrijes se ríen de esa oferta.", "Ha! Even my alebrijes are laughing at that offer."]
        ],
        confused: [
          ["¿Mande? No le entendí bien.", "Pardon? I didn't quite understand you."],
          ["Hable despacito, joven. Ya estoy grande.", "Speak slowly, young one. I'm getting old."],
          ["¿Cómo dice? Explíqueme otra vez.", "What's that? Explain it to me again."]
        ],
        thanks: [
          ["Gracias. Cuídelo mucho.", "Thank you. Take good care of it."],
          ["Gracias, joven. Lo hice con el corazón.", "Thank you, young one. I made it with my heart."],
          ["Muchas gracias. Ya tiene un pedacito de Oaxaca.", "Thank you very much. Now you have a little piece of Oaxaca."]
        ],
        bye: [
          ["Que le vaya bien. Aquí sigo pintando.", "Go well. I'll keep painting here."],
          ["Adiós, joven. Saludos a su familia.", "Goodbye, young one. Regards to your family."],
          ["Vaya con Dios.", "Go with God."]
        ],
        chat: [
          ["Los alebrijes los inventó Pedro Linares, aquí en la ciudad, en 1936.", "Alebrijes were invented by Pedro Linares, here in the city, in 1936."],
          ["Dicen que los soñó estando enfermo. Animales con alas y cuernos.", "They say he dreamed them while he was sick. Animals with wings and horns."],
          ["En Oaxaca los tallamos en madera de copal.", "In Oaxaca we carve them from copal wood."],
          ["El barro negro viene de San Bartolo Coyotepec. Brilla sin pintura.", "Black clay pottery comes from San Bartolo Coyotepec. It shines without paint."],
          ["La Talavera de Puebla se pinta a mano, azul y blanco.", "Talavera from Puebla is painted by hand, in blue and white."],
          ["Mi nieta pinta los puntitos. Tiene más paciencia que yo.", "My granddaughter paints the little dots. She has more patience than me."]
        ]
      } },

    { id: "silver", name: ["Fer", "Fer"], stall: ["Platería Taxco", "Taxco Silver"],
      look: { g: "f", age: "adult", skin: "s3", hair: "long", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#1c2541", apron: null, extra: "earrings" },
      awning: ["#9aa5b1", "#1c2541"],
      style: "tough",
      markup: 1.6, floor: 0.85, give: 0.4, patience: 5, touchy: 0.55,
      lines: {
        hello: [
          ["Buenas. Pásale, todo es plata de Taxco.", "Hello. Come in, everything is Taxco silver."],
          ["Hola, soy {name}. Aquí nada es falso, ¿eh?", "Hi, I'm {name}. Nothing here is fake, okay?"],
          ["¿Buscas algo para regalar o para ti?", "Looking for a gift, or something for yourself?"]
        ],
        price: [
          ["Por {item}, {price}. Plata ley 925, con sello.", "For {item}, {price}. Sterling silver 925, stamped."],
          ["Te dejo {item} en {price}, con tu certificado.", "I'll let you have {item} for {price}, with a certificate."],
          ["Mira el brillo. Por {item}, {price}.", "Look at that shine. For {item}, {price}."]
        ],
        counter: [
          ["¿{offer}? Eso cuesta la de fantasía. Esto es {price}.", "{offer}? That's what costume jewelry costs. This is {price}."],
          ["Mira, la plata se paga por gramo. No baja de {price}.", "Look, silver is paid by the gram. It doesn't go below {price}."],
          ["Con {offer} no. Te propongo {price}, y es buen trato.", "Not for {offer}. I propose {price}, and it's a good deal."]
        ],
        accept: [
          ["Va, {offer}. Pero porque ya es tarde.", "Fine, {offer}. But only because it's late."],
          ["Sale, {offer}. Sabes regatear, ¿eh?", "Okay, {offer}. You know how to haggle, huh?"],
          ["Trato hecho: {offer}. Te lo envuelvo.", "Deal: {offer}. I'll wrap it for you."]
        ],
        final: [
          ["Mi último precio: {price}. Ni un peso menos.", "My last price: {price}. Not one peso less."],
          ["Es lo menos, {price}. La plata no se regala.", "It's the lowest, {price}. Silver isn't given away."],
          ["Te lo dejo en {price}, y ya.", "I'll let it go for {price}, and that's it."]
        ],
        refuse: [
          ["No, así no hacemos negocio.", "No, we won't do business like that."],
          ["Busca más barato, pero no vas a encontrar plata.", "Look for cheaper, but you won't find silver."],
          ["Ya no. Siguiente cliente, por favor.", "No more. Next customer, please."]
        ],
        insult: [
          ["¿Eso? ¿Crees que es de lata?", "That? You think it's made of tin?"],
          ["Con eso te compras un chicle, no plata.", "With that you buy a gum, not silver."],
          ["Jaja, no. Mejor ni me hagas reír.", "Haha, no. Don't even make me laugh."]
        ],
        confused: [
          ["¿Perdón? No te entendí.", "Sorry? I didn't understand you."],
          ["¿Qué? Habla claro, por favor.", "What? Speak clearly, please."],
          ["No sé qué quieres decir. ¿Otra vez?", "I don't know what you mean. Again?"]
        ],
        thanks: [
          ["Gracias. Límpialo con un trapito suave.", "Thanks. Clean it with a soft cloth."],
          ["Gracias. Si se pone oscuro, es porque es plata de verdad.", "Thanks. If it turns dark, that's because it's real silver."],
          ["Gracias. Aquí tienes tu certificado.", "Thanks. Here's your certificate."]
        ],
        bye: [
          ["Bye. Cuidado con las imitaciones.", "Bye. Watch out for fakes."],
          ["Hasta luego. Aquí estoy los fines de semana.", "See you. I'm here on weekends."],
          ["Que te vaya bien.", "Go well."]
        ],
        chat: [
          ["Taxco es un pueblo de plata, en las montañas de Guerrero.", "Taxco is a silver town in the mountains of Guerrero."],
          ["México produce más plata que cualquier otro país.", "Mexico produces more silver than any other country."],
          ["Si no tiene el sello 925, no es plata. Fíjate siempre.", "If it doesn't have the 925 stamp, it's not silver. Always check."],
          ["Mi papá era platero. Yo aprendí a los doce años.", "My dad was a silversmith. I learned at twelve."],
          ["Un truco: la plata no se pega al imán.", "A trick: silver doesn't stick to a magnet."],
          ["Cuidado: la alpaca parece plata, pero no es.", "Careful: alpaca (nickel silver) looks like silver, but it isn't."]
        ]
      } },

    { id: "toys", name: ["Don Pancho", "Don Pancho"], stall: ["Juguetes de Antes", "Old-Time Toys"],
      look: { g: "m", age: "old", skin: "s4", hair: "bald", hairColor: "gray", beard: "stubble", hat: "fedora", glasses: false, shirt: "#d35400", apron: "#3b3b98", extra: "none" },
      awning: ["#e63946", "#ffd166"],
      style: "grumpy",
      markup: 1.2, floor: 0.85, give: 0.45, patience: 3, touchy: 0.5,
      lines: {
        hello: [
          ["¿Qué quiere? Ah, juguetes. Pásele, pues.", "What do you want? Ah, toys. Come in, then."],
          ["Ajá, otro cliente. Soy {name}. No toque si no compra.", "Uh-huh, another customer. I'm {name}. Don't touch if you're not buying."],
          ["Buenas... ¿Viene a jugar o a comprar?", "Hello... Are you here to play or to buy?"]
        ],
        price: [
          ["Por {item}, {price}. Y no me haga perder el tiempo.", "For {item}, {price}. And don't waste my time."],
          ["Mmm, {item}... {price}. Eso cuesta.", "Hmm, {item}... {price}. That's what it costs."],
          ["Le cuesta {price}. Juguete de los buenos, de antes.", "It'll cost you {price}. A good toy, the old-fashioned kind."]
        ],
        counter: [
          ["¿{offer}? Ni lo sueñe. {price}.", "{offer}? Dream on. {price}."],
          ["Ay, estos chamacos de hoy. Le pido {price}, y ya.", "Oh, kids these days. I'm asking {price}, and that's it."],
          ["Con {offer} no. Bueno... {price}. Pero no le diga a nadie.", "Not for {offer}. Well... {price}. But don't tell anyone."]
        ],
        accept: [
          ["Hmm. Ándele, {offer}. Pero a jugar, ¿eh? Nada de pantallas.", "Hmm. Fine, {offer}. But go play, okay? No screens."],
          ["Ya, ya, {offer}. Me ganó por cansancio.", "Okay, okay, {offer}. You wore me down."],
          ["Bueno, {offer}. Hoy amanecí de buenas.", "Fine, {offer}. I woke up in a good mood today."]
        ],
        final: [
          ["Ya dije: {price}. Último precio.", "I already said: {price}. Last price."],
          ["Es lo menos: {price}. ¡Ándele, que se acaba el día!", "It's the lowest: {price}. Come on, the day's almost over!"],
          ["Ni un centavo menos de {price}.", "Not one cent less than {price}."]
        ],
        refuse: [
          ["No, no, no. Así no. Ándele, circule.", "No, no, no. Not like that. Go on, move along."],
          ["Ya me cansé. Otro día.", "I'm tired now. Another day."],
          ["Hmpf. Pues no se lo vendo.", "Hmph. Then I won't sell it to you."]
        ],
        insult: [
          ["¿Eso? ¡Con eso en mis tiempos no se compraba... nada!", "That? In my day that bought... nothing!"],
          ["¡Uy, qué chistoso! Vaya a hacer reír a otro lado.", "Oh, how funny! Go make people laugh somewhere else."],
          ["¡Ah, caray! ¿Me vio cara de piñata?", "Good grief! Do I look like a piñata to you?"]
        ],
        confused: [
          ["¿Ah? ¿Qué dice? Hable fuerte.", "Huh? What are you saying? Speak up."],
          ["No le entiendo nada. Estos jóvenes...", "I don't understand a word. These young people..."],
          ["¿Mande? Repítale, que no traigo los lentes.", "Pardon? Say it again, I don't have my glasses on."]
        ],
        thanks: [
          ["Gracias. Ahora a jugar, nada de celular.", "Thanks. Now go play, no phone."],
          ["Ándele. Gracias. Cuídelo.", "Alright. Thanks. Look after it."],
          ["Gracias... y bueno, que se divierta.", "Thanks... and, well, have fun."]
        ],
        bye: [
          ["Ajá, adiós.", "Uh-huh, bye."],
          ["Ándele, váyase con cuidado.", "Alright, go carefully."],
          ["Adiós. Y aprenda a bailar el trompo.", "Bye. And learn to spin a top."]
        ],
        chat: [
          ["¡Se va y se corre con... el catrín! Así se canta la lotería.", "Off it goes with... the dandy! That's how you call lotería."],
          ["El que le cantó a San Pedro no le volverá a cantar: ¡el gallo!", "The one who sang to Saint Peter will never sing again: the rooster!"],
          ["El balero se juega así: para arriba, y ¡zas! Adentro.", "Balero is played like this: up it goes, and bam! In."],
          ["Antes no había videojuegos. Teníamos trompo, canicas y la calle.", "There were no video games back then. We had tops, marbles and the street."],
          ["La pirinola dice: toma uno, pon dos, todos ponen... toma todo.", "The pirinola says: take one, put two, everyone puts... take all."],
          ["No me gusta sonreír. Pero los niños me hacen sonreír. Ni modo.", "I don't like smiling. But kids make me smile. Oh well."]
        ]
      } },
    { id: "juice", name: ["Karla", "Karla"], stall: ["Jugos y Licuados Karla", "Karla's Juices & Smoothies"],
      look: { g: "f", age: "adult", skin: "s3", hair: "ponytail", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#ff9f1c", apron: "#7bc950", extra: "earrings" },
      awning: ["#ff9f1c", "#2ec4b6"],
      style: "fixed",
      markup: 1.0, floor: 1.0, give: 0.0, patience: 2, touchy: 0.6,
      lines: {
        hello: [
          ["¡Hola! ¿Qué te sirvo? Los precios están en el pizarrón.", "Hi! What can I get you? The prices are on the board."],
          ["¡Jugos, licuados, aguas frescas! ¿De qué va a querer?", "Juices, smoothies, aguas frescas! What would you like?"],
          ["Buenos días, soy {name}. ¿Un jugo verde para empezar?", "Good morning, I'm {name}. A green juice to start?"]
        ],
        price: [
          ["Por {item}, {price}. Como dice el pizarrón.", "For {item}, {price}. Just like the board says."],
          ["Mira el pizarrón: {item}, {price}.", "Look at the board: {item}, {price}."],
          ["Son {price}. ¿Lo quieres con todo?", "That's {price}. Do you want it with everything?"]
        ],
        counter: [
          ["¿{offer}? No, mi vida, el pizarrón dice {price}.", "{offer}? No, honey, the board says {price}."],
          ["Ay, aquí no se regatea. Es {price}.", "Oh, we don't haggle here. It's {price}."],
          ["El precio es el precio, corazón: {price}.", "The price is the price, sweetheart: {price}."],
          ["Lo siento, precio fijo. Son {price}.", "Sorry, fixed price. It's {price}."]
        ],
        accept: [
          ["¡Perfecto, {offer}! Ahorita te lo preparo.", "Perfect, {offer}! I'll make it right now."],
          ["Va, {offer}. ¿Con hielo o sin hielo?", "Okay, {offer}. With ice or without?"],
          ["Listo, {offer}. ¡Salud!", "Done, {offer}. Cheers!"]
        ],
        final: [
          ["Precio fijo: {price}. Ni más ni menos.", "Fixed price: {price}. No more, no less."],
          ["Es {price} para todos, hasta para mi mamá.", "It's {price} for everyone, even my mom."],
          ["El pizarrón no miente: {price}.", "The board doesn't lie: {price}."]
        ],
        refuse: [
          ["Lo siento, aquí no hay descuentos.", "Sorry, there are no discounts here."],
          ["Ni modo. ¡Siguiente, por favor!", "Oh well. Next, please!"],
          ["No puedo, mi jefa me regaña.", "I can't, my boss would scold me."]
        ],
        insult: [
          ["¿Eso? Con eso te doy un popote.", "That? For that I'll give you a straw."],
          ["Jaja, ¿en serio? El pizarrón dice otra cosa.", "Haha, seriously? The board says something else."],
          ["Aquí no regateamos, ni en broma.", "We don't haggle here, not even as a joke."]
        ],
        confused: [
          ["¿Perdón? ¿De qué lo quieres?", "Sorry? What flavor do you want?"],
          ["No te entendí. ¿Naranja, mango, papaya?", "I didn't understand. Orange, mango, papaya?"],
          ["¿Mande? La licuadora hace mucho ruido.", "Pardon? The blender is really loud."]
        ],
        thanks: [
          ["¡Gracias! Tómatelo rápido, que se le van las vitaminas.", "Thanks! Drink it fast, or the vitamins escape."],
          ["¡Gracias! ¿Te pongo popote?", "Thanks! Want a straw?"],
          ["¡Gracias! Vuelve mañana, hay fruta de temporada.", "Thanks! Come back tomorrow, there's seasonal fruit."]
        ],
        bye: [
          ["¡Bye! Que tengas bonito día.", "Bye! Have a lovely day."],
          ["¡Adiós! Aquí estamos desde las siete.", "Bye! We're here from seven."],
          ["¡Cuídate! Toma mucha agua.", "Take care! Drink lots of water."]
        ],
        chat: [
          ["El vampiro lleva betabel, zanahoria y naranja. ¡Sale rojo!", "The 'vampire' has beet, carrot and orange. It comes out red!"],
          ["El jugo verde lleva nopal, piña, apio y perejil.", "Green juice has cactus, pineapple, celery and parsley."],
          ["El agua de jamaica se hace con flores. ¿Sabías?", "Jamaica water is made with flowers. Did you know?"],
          ["Mi licuado favorito es de plátano con avena.", "My favorite smoothie is banana with oats."],
          ["La horchata se hace con arroz y canela.", "Horchata is made with rice and cinnamon."],
          ["En los mercados desayunamos jugo y una torta. ¡Delicioso!", "At the markets we have juice and a torta for breakfast. Delicious!"]
        ]
      } },

    // ───────────── TOWN: Centro Histórico ─────────────
    { id: "antiques", name: ["Don Fausto", "Don Fausto"], stall: ["Antigüedades El Baúl", "The Trunk Antiques"],
      look: { g: "m", age: "old", skin: "s2", hair: "short", hairColor: "gray", beard: "full", hat: "flatcap", glasses: true, shirt: "#5d4037", apron: null, extra: "scarf" },
      awning: ["#4e342e", "#d7b98e"],
      style: "tough",
      markup: 1.8, floor: 0.8, give: 0.35, patience: 5, touchy: 0.45,
      buys: ["coin", "antique"], buyPay: 0.45, swap: false,
      lines: {
        hello: [
          ["Buenas. Vea, pero con cuidado. Todo es original.", "Hello. Look, but carefully. Everything's original."],
          ["Adelante. Soy {name}, cuarenta años en La Lagunilla.", "Come in. I'm {name}, forty years at La Lagunilla."],
          ["Ah, joven. ¿Busca algo con historia?", "Ah, young one. Looking for something with history?"]
        ],
        price: [
          ["Por {item}, {price}. Es pieza de colección.", "For {item}, {price}. It's a collector's piece."],
          ["Le pido {price} por {item}. Así está el mercado.", "I'm asking {price} for {item}. That's the market."],
          ["Mire nomás la pátina. Por {item}, {price}.", "Just look at the patina. For {item}, {price}."]
        ],
        counter: [
          ["¿{offer}? No, joven. Esto es historia. {price}.", "{offer}? No, young one. This is history. {price}."],
          ["Con {offer} usted me roba. Le bajo a {price}.", "At {offer} you're robbing me. I'll come down to {price}."],
          ["No soy necio. Se lo dejo en {price}, no menos.", "I'm not unreasonable. I'll let it go for {price}, no less."]
        ],
        accept: [
          ["Mmm. Está bien, {offer}. Cuídelo, es historia.", "Hmm. Fine, {offer}. Look after it, it's history."],
          ["Trato hecho, {offer}. Usted sabe lo que hace.", "Deal, {offer}. You know what you're doing."],
          ["Va, {offer}. Pero que conste que es un regalo.", "Okay, {offer}. But let it be known it's practically a gift."]
        ],
        final: [
          ["Último precio, joven: {price}.", "Last price, young one: {price}."],
          ["Es lo menos: {price}. Y se lo estoy regalando.", "It's the lowest: {price}. And I'm practically giving it away."],
          ["Ya no le muevo. Se lo dejo en {price}.", "I won't budge anymore. I'll let it go for {price}."]
        ],
        refuse: [
          ["No, joven. Así no. Mejor siga caminando.", "No, young one. Not like that. Better keep walking."],
          ["Esto se queda conmigo. Otro día hablamos.", "This stays with me. We'll talk another day."],
          ["Ya me hizo perder la tarde. No.", "You've already wasted my afternoon. No."]
        ],
        insult: [
          ["¿Eso? ¡Eso no lo pagan ni por la caja!", "That? Nobody would pay that even for the box!"],
          ["¡Ja! En La Lagunilla ya no hay ingenuos, joven.", "Ha! There are no suckers left at La Lagunilla, young one."],
          ["Por favor, joven. No me haga enojar tan temprano.", "Please, young one. Don't make me angry so early."]
        ],
        confused: [
          ["¿Mande? Explíquese.", "Pardon? Explain yourself."],
          ["No le entiendo. ¿Compra o vende?", "I don't understand. Are you buying or selling?"],
          ["¿Qué dice? Hable claro, joven.", "What are you saying? Speak clearly, young one."]
        ],
        thanks: [
          ["Gracias. No lo limpie con químicos, ¿eh?", "Thank you. Don't clean it with chemicals, okay?"],
          ["Buena compra. Se lo digo yo.", "Good buy. Take my word for it."],
          ["Gracias. Ya tiene nuevo dueño... y nueva historia.", "Thank you. It has a new owner now... and a new story."]
        ],
        bye: [
          ["Adiós. Los domingos hay más cosas.", "Goodbye. On Sundays there's more stuff."],
          ["Que le vaya bien, joven.", "Go well, young one."],
          ["Hasta luego. Y si encuentra monedas viejas, tráigamelas.", "See you. And if you find old coins, bring them to me."]
        ],
        chat: [
          ["El tianguis de La Lagunilla se pone los domingos desde hace muchísimos años.", "The La Lagunilla flea market has been set up on Sundays for many, many years."],
          ["Antes los pesos eran de plata de verdad. Ahora ya no.", "Pesos used to be made of real silver. Not anymore."],
          ["En 1993 le quitaron tres ceros al peso. Mil pesos se volvieron uno.", "In 1993 they took three zeros off the peso. A thousand pesos became one."],
          ["Una moneda vieja vale más si no está limpia. No la talle.", "An old coin is worth more if it isn't cleaned. Don't scrub it."],
          ["Aquí he visto de todo: relojes, muñecas, máquinas de escribir...", "I've seen everything here: clocks, dolls, typewriters..."],
          ["Mi abuelo vendía aquí. Yo heredé el puesto... y el mal humor.", "My grandfather sold here. I inherited the stall... and the bad mood."]
        ],
        buy: [
          ["Hmm, {item}. Le doy {price}, ni más ni menos.", "Hmm, {item}. I'll give you {price}, no more, no less."],
          ["¿Vende {item}? Le ofrezco {price}.", "Selling your {item}? I'll offer you {price}."],
          ["Interesante... Por {item} le doy {price}. Es buena oferta.", "Interesting... For your {item} I'll give you {price}. It's a good offer."]
        ],
        nobuy: [
          ["No, joven. Eso no tiene valor para mí.", "No, young one. That has no value for me."],
          ["Eso no lo compro. Yo nomás antigüedades y monedas.", "I don't buy that. Only antiques and coins."],
          ["Mmm, no. Eso lo hay en cualquier tianguis.", "Hmm, no. You can find that at any street market."]
        ]
      } },

    { id: "books", name: ["Rigo", "Rigo"], stall: ["Libros de Viejo Donceles", "Donceles Used Books"],
      look: { g: "m", age: "adult", skin: "s3", hair: "curly", hairColor: "black", beard: "short", hat: "beanie", glasses: true, shirt: "#3d5a80", apron: null, extra: "scarf" },
      awning: ["#3d5a80", "#e0c097"],
      style: "dramatic",
      markup: 1.2, floor: 0.8, give: 0.5, patience: 4, touchy: 0.6,
      lines: {
        hello: [
          ["¡Bienvenido, lector! Los libros te estaban esperando.", "Welcome, reader! The books were waiting for you.", "¡Bienvenida, lectora! Los libros te estaban esperando."],
          ["Buenas. Soy {name}, poeta y librero. Más librero que poeta.", "Hello. I'm {name}, poet and bookseller. More bookseller than poet."],
          ["Pásale. Hay libros, postales, estampillas... y sueños.", "Come in. There are books, postcards, stamps... and dreams."]
        ],
        price: [
          ["Por {item}, apenas {price}. ¡La cultura es barata!", "For {item}, just {price}. Culture is cheap!"],
          ["Te dejo {item} en {price}. ¡Una ganga literaria!", "I'll let you have {item} for {price}. A literary bargain!"],
          ["Ah, {item}... Una joya. Son {price}.", "Ah, {item}... A gem. It's {price}."]
        ],
        counter: [
          ["¿{offer}? ¡Ay! Eso duele más que un poema triste. {price}.", "{offer}? Ouch! That hurts more than a sad poem. {price}."],
          ["¡Oh, cruel destino! Bueno... {price}.", "Oh, cruel fate! Well... {price}."],
          ["Con {offer}, Sor Juana lloraría. Mejor {price}.", "At {offer}, Sor Juana would weep. Better {price}."]
        ],
        accept: [
          ["Que así sea, {offer}. ¡Gana la literatura!", "So be it, {offer}. Literature wins!"],
          ["Va, {offer}. Un libro tiene que viajar.", "Okay, {offer}. A book has to travel."],
          ["Está bien, {offer}. Mi corazón de poeta es débil.", "Fine, {offer}. My poet's heart is weak."]
        ],
        final: [
          ["Mi última palabra, como en un soneto: {price}.", "My last word, like in a sonnet: {price}."],
          ["Es lo menos: {price}. ¡Lo juro por Octavio Paz!", "It's the lowest: {price}. I swear on Octavio Paz!"],
          ["Ya no le bajo: {price}, y fin del capítulo.", "I won't go lower: {price}, end of chapter."]
        ],
        refuse: [
          ["No... este libro todavía no está listo para dejarme.", "No... this book isn't ready to leave me yet."],
          ["Así termina nuestra historia. Sin final feliz.", "And so our story ends. No happy ending."],
          ["No, no. Mejor lo vuelvo a leer.", "No, no. I'd better read it again."]
        ],
        insult: [
          ["¡Qué tragedia! ¡Qué ofensa a las letras!", "What a tragedy! What an offense to literature!"],
          ["¿Eso? Eso no paga ni el separador.", "That? That doesn't even pay for the bookmark."],
          ["Me hieres, lector. Me hieres profundamente.", "You wound me, reader. You wound me deeply.", "Me hieres, lectora. Me hieres profundamente."]
        ],
        confused: [
          ["¿Cómo? Tus palabras son un misterio para mí.", "What? Your words are a mystery to me."],
          ["No entendí. ¿Es poesía moderna?", "I didn't understand. Is that modern poetry?"],
          ["¿Mande? Perdón, estaba leyendo.", "Pardon? Sorry, I was reading."]
        ],
        thanks: [
          ["¡Gracias! Disfrútalo página por página.", "Thank you! Enjoy it page by page."],
          ["Gracias. Un libro es un amigo que nunca se queja.", "Thanks. A book is a friend who never complains."],
          ["¡Gracias! Cuando lo termines, me cuentas.", "Thanks! When you finish it, tell me about it."]
        ],
        bye: [
          ["Adiós, lector. ¡Que las palabras te acompañen!", "Goodbye, reader. May words be with you!", "Adiós, lectora. ¡Que las palabras te acompañen!"],
          ["Hasta pronto. Vuelve con hambre de libros.", "See you soon. Come back hungry for books."],
          ["Ve con calma. La vida es un libro largo.", "Go easy. Life is a long book."]
        ],
        chat: [
          ["En la calle de Donceles hay librerías de viejo por todos lados.", "On Donceles Street there are used bookstores everywhere."],
          ["Sor Juana Inés de la Cruz escribía poemas hace más de trescientos años.", "Sor Juana Inés de la Cruz wrote poems over three hundred years ago."],
          ["Pedro Páramo, de Juan Rulfo, es cortito, pero te cambia la vida.", "Pedro Páramo, by Juan Rulfo, is short, but it changes your life."],
          ["Octavio Paz ganó el Premio Nobel en 1990. ¡Un mexicano!", "Octavio Paz won the Nobel Prize in 1990. A Mexican!"],
          ["Mira esta estampilla de las Olimpiadas de 1968. ¡Fueron aquí!", "Look at this stamp from the 1968 Olympics. They were held here!"],
          ["Una postal del Zócalo de hace setenta años. ¡Mira los tranvías!", "A postcard of the Zócalo from seventy years ago. Look at the trams!"]
        ]
      } },

    { id: "street", name: ["Doña Mago", "Doña Mago"], stall: ["Elotes y Tamales Doña Mago", "Doña Mago's Corn & Tamales"],
      look: { g: "f", age: "adult", skin: "s5", hair: "braids", hairColor: "black", beard: "none", hat: "bandana", glasses: false, shirt: "#264653", apron: "#f4a261", extra: "earrings" },
      awning: ["#e76f51", "#f4f1de"],
      style: "stubborn",
      markup: 1.1, floor: 1.0, give: 0.2, patience: 2, touchy: 0.6,
      lines: {
        hello: [
          ["¡Elotes, esquites, tamales calientitos!", "Corn on the cob, corn cups, nice hot tamales!"],
          ["¿Qué le doy, mijo? ¿Esquite o tamal?", "What can I give you, dear? Corn cup or tamal?", "¿Qué le doy, mija? ¿Esquite o tamal?"],
          ["Buenas. Soy {name}. Aquí todo es casero.", "Hello. I'm {name}. Everything here is homemade."]
        ],
        price: [
          ["Por {item}, {price}. Así ha costado siempre.", "For {item}, {price}. That's always been the price."],
          ["Son {price}. ¿Se lo preparo con todo?", "It's {price}. Shall I make it with everything?"],
          ["Mire, {item}: {price}. Recién hecho.", "Look, {item}: {price}. Freshly made."]
        ],
        counter: [
          ["¿{offer}? No, mijo. Aquí el precio es {price}.", "{offer}? No, dear. Here the price is {price}.", "¿{offer}? No, mija. Aquí el precio es {price}."],
          ["Uy, no. A como está, está: {price}.", "Ooh, no. The price is the price: {price}."],
          ["El maíz no baja, mijo. Son {price}.", "Corn doesn't get cheaper, dear. It's {price}.", "El maíz no baja, mija. Son {price}."]
        ],
        accept: [
          ["Ándele, pues, {offer}. Pero nomás hoy.", "Alright then, {offer}. But only today."],
          ["Bueno, {offer}. Porque ya está haciendo frío.", "Fine, {offer}. Because it's getting cold."],
          ["Va, {offer}. Ahí le va, con harto chile.", "Okay, {offer}. Here it comes, with lots of chili."]
        ],
        final: [
          ["Ya le dije: {price}. Y es lo menos.", "I already told you: {price}. And that's the lowest."],
          ["Ni pa' usted ni pa' nadie: {price}.", "Not for you, not for anyone: {price}."],
          ["Mi último precio es {price}, mijo.", "My last price is {price}, dear.", "Mi último precio es {price}, mija."]
        ],
        refuse: [
          ["No, mijo. Así no. ¡El que sigue!", "No, dear. Not like that. Next!", "No, mija. Así no. ¡El que sigue!"],
          ["Ni modo. Hay gente esperando.", "Oh well. There are people waiting."],
          ["No se va a poder. Se me enfrían los tamales.", "It won't work. My tamales are getting cold."]
        ],
        insult: [
          ["¿Eso? ¡Con eso ni la hoja del tamal!", "That? For that, not even the tamal husk!"],
          ["¡Ay, no! ¿Me quiere dejar sin cena?", "Oh, no! You want to leave me without dinner?"],
          ["Jajaja. Qué chistoso. Ándele, el que sigue.", "Hahaha. Very funny. Come on, next."]
        ],
        confused: [
          ["¿Mande? ¿Verde, rojo o de dulce?", "Pardon? Green, red or sweet?"],
          ["No le entendí, mijo. ¿Qué va a querer?", "I didn't get you, dear. What will you have?", "No le entendí, mija. ¿Qué va a querer?"],
          ["¿Cómo? Hábleme más fuerte, la vaporera hace ruido.", "What? Speak louder, the steamer is noisy."]
        ],
        thanks: [
          ["¡Gracias! Cuidado, que está calientito.", "Thanks! Careful, it's hot."],
          ["Gracias, mijo. Provecho.", "Thanks, dear. Enjoy your meal.", "Gracias, mija. Provecho."],
          ["¡Gracias! Mañana traigo de rajas con queso.", "Thanks! Tomorrow I'll bring pepper-and-cheese ones."]
        ],
        bye: [
          ["¡Adiós! Que le vaya bien.", "Bye! Take care."],
          ["Ándele, mijo. Abríguese.", "Alright, dear. Bundle up.", "Ándele, mija. Abríguese."],
          ["¡Hasta mañana! Aquí estoy en la esquina.", "See you tomorrow! I'm here on the corner."]
        ],
        chat: [
          ["El esquite lleva mayonesa, queso, chile y limón. ¡Con todo!", "Esquites come with mayo, cheese, chili and lime. With everything!"],
          ["Una guajolota es un tamal dentro de un bolillo. ¡Pura energía!", "A guajolota is a tamal inside a bread roll. Pure energy!"],
          ["¿Ya oyó la grabación? Ricos tamales oaxaqueños, calientitos...", "Have you heard the recording? Delicious Oaxacan tamales, nice and hot..."],
          ["Me levanto a las cinco para hacer la masa.", "I get up at five to make the dough."],
          ["Con el tamal, un atole de chocolate. ¡Eso es vida!", "With the tamal, a chocolate atole. That's the life!"],
          ["El maíz es sagrado en México. Somos gente de maíz.", "Corn is sacred in Mexico. We are people of corn."]
        ]
      } },

    // ───────────── NATURE: Teotihuacán ─────────────
    { id: "pyramid", name: ["Beto", "Beto"], stall: ["Recuerdos de Teotihuacán", "Teotihuacán Souvenirs"],
      look: { g: "m", age: "adult", skin: "s5", hair: "short", hairColor: "black", beard: "stubble", hat: "sombrero", glasses: false, shirt: "#e9c46a", apron: null, extra: "necklace" },
      awning: ["#2a9d8f", "#e9c46a"],
      style: "flatterer",
      markup: 2.2, floor: 0.75, give: 0.7, patience: 6, touchy: 0.35,
      lines: {
        hello: [
          ["¡Amigo, amigo! ¡Pásele! Barato, casi regalado.", "Friend, friend! Come over! Cheap, almost free.", "¡Amiga, amiga! ¡Pásele! Barato, casi regalado."],
          ["¡Güero! ¡Mire nomás! Obsidiana de verdad.", "Hey, pal! Just look! Real obsidian.", "¡Güera! ¡Mire nomás! Obsidiana de verdad."],
          ["¡Buenas, jefe! Soy {name}. Mirar no cuesta.", "Hello, boss! I'm {name}. Looking is free.", "¡Buenas, jefa! Soy {name}. Mirar no cuesta."]
        ],
        price: [
          ["Para usted, {item} en {price}. ¡Precio especial!", "For you, {item} for {price}. Special price!"],
          ["Por {item}, nomás {price}. ¡Hecho a mano!", "For {item}, only {price}. Handmade!"],
          ["¡Qué buen gusto tiene! Por {item}, {price}.", "What good taste you have! For {item}, {price}."]
        ],
        counter: [
          ["¿{offer}? Ay, amigo, me hace llorar. Bueno, {price}.", "{offer}? Oh, friend, you make me cry. Well, {price}.", "¿{offer}? Ay, amiga, me hace llorar. Bueno, {price}."],
          ["Mire, porque usted es el primero de hoy: {price}.", "Look, because you're my first customer today: {price}.", "Mire, porque usted es la primera de hoy: {price}."],
          ["Con {offer} no, jefe, pero con {price} sí.", "Not for {offer}, boss, but for {price}, yes.", "Con {offer} no, jefa, pero con {price} sí."]
        ],
        accept: [
          ["¡Ándale, {offer}! Para que me traiga suerte.", "Okay, {offer}! So it brings me luck."],
          ["Va, {offer}. ¡Y le regalo una sonrisa!", "Okay, {offer}. And I'll throw in a smile!"],
          ["Ay, qué buen negociante. Ándele, {offer}.", "Oh, what a good negotiator. Alright, {offer}.", "Ay, qué buena negociante. Ándele, {offer}."]
        ],
        final: [
          ["Ya, amigo, {price}. Es lo menos, de verdad.", "Okay, friend, {price}. That's the lowest, really.", "Ya, amiga, {price}. Es lo menos, de verdad."],
          ["Se lo dejo en {price}. Más barato, en ningún lado.", "I'll let it go for {price}. Nowhere is cheaper."],
          ["Último precio: {price}. ¡Por la Pirámide del Sol!", "Last price: {price}. I swear by the Pyramid of the Sun!"]
        ],
        refuse: [
          ["Ay, no se puede, amigo. Pero mire estos otros.", "Oh, can't do it, friend. But look at these others.", "Ay, no se puede, amiga. Pero mire estos otros."],
          ["No, jefe, así pierdo. ¡Que le vaya bien!", "No, boss, I'd lose money. Take care!", "No, jefa, así pierdo. ¡Que le vaya bien!"],
          ["Ni modo. Al rato regresa, ¿eh?", "Oh well. Come back later, okay?"]
        ],
        insult: [
          ["¡Jajaja! ¡Qué chistoso, amigo! No.", "Hahaha! So funny, friend! No.", "¡Jajaja! ¡Qué chistosa, amiga! No."],
          ["¿Eso? ¡Ni los turistas de crucero ofrecen tan poco!", "That? Not even cruise tourists offer so little!"],
          ["¡Ay, ay, ay! Me quiere dejar en la calle.", "Ay, ay, ay! You want to leave me broke."]
        ],
        confused: [
          ["¿Mande? ¿Do you speak English? Jaja, no, yo tampoco.", "Pardon? Do you speak English? Haha, no, me neither."],
          ["No le entendí, amigo. ¿Quiere el silbato?", "I didn't get you, friend. Do you want the whistle?", "No le entendí, amiga. ¿Quiere el silbato?"],
          ["¿Cómo dice? ¿Más barato? ¡Claro que sí!", "What's that? Cheaper? Of course!"]
        ],
        thanks: [
          ["¡Gracias, amigo! Recomiéndeme con sus amigos.", "Thanks, friend! Recommend me to your friends.", "¡Gracias, amiga! Recomiéndeme con sus amigos."],
          ["¡Gracias! Póngase sombrero, el sol pega duro.", "Thanks! Wear a hat, the sun hits hard."],
          ["¡Gracias, jefe! Usted sí sabe comprar.", "Thanks, boss! You really know how to shop.", "¡Gracias, jefa! Usted sí sabe comprar."]
        ],
        bye: [
          ["¡Adiós, amigo! Aquí ando por toda la Calzada.", "Bye, friend! I'm all along the Avenue.", "¡Adiós, amiga! Aquí ando por toda la Calzada."],
          ["¡Hasta luego! Si cambia de opinión, aquí estoy.", "See you! If you change your mind, I'm here."],
          ["¡Bye, bye! ¡Barato, barato!", "Bye, bye! Cheap, cheap!"]
        ],
        chat: [
          ["La Pirámide del Sol mide más de sesenta metros. ¡Es enorme!", "The Pyramid of the Sun is over sixty meters tall. It's enormous!"],
          ["Dicen que Teotihuacán quiere decir donde nacieron los dioses.", "They say Teotihuacán means where the gods were born."],
          ["Este silbato suena como un jaguar. ¡Escuche!", "This whistle sounds like a jaguar. Listen!"],
          ["La obsidiana dorada brilla con el sol. Véala de lado.", "Golden obsidian shines in the sun. Look at it from the side."],
          ["Los aztecas encontraron la ciudad ya vacía. Era muy antigua.", "The Aztecs found the city already empty. It was very old."],
          ["En las mañanas salen globos sobre las pirámides. ¡Qué vista!", "In the mornings balloons rise over the pyramids. What a view!"]
        ]
      } },

    // ───────────── BEACH: Puerto Escondido ─────────────
    { id: "playa", name: ["Yesi", "Yesi"], stall: ["Cocos y Collares Yesi", "Yesi's Coconuts & Necklaces"],
      look: { g: "f", age: "adult", skin: "s4", hair: "long", hairColor: "black", beard: "none", hat: "straw", glasses: false, shirt: "#00b4d8", apron: null, extra: "necklace" },
      awning: ["#00b4d8", "#ffd166"],
      style: "friendly",
      markup: 1.5, floor: 0.85, give: 0.55, patience: 4, touchy: 0.4,
      buys: ["shell"], buyPay: 0.5, swap: false,
      lines: {
        hello: [
          ["¡Coquito frío! ¡Collares, sombreros, pareos!", "Cold coconut! Necklaces, hats, sarongs!"],
          ["¡Hola, güero! ¿Un coco para el calor?", "Hi, pal! A coconut for the heat?", "¡Hola, güera! ¿Un coco para el calor?"],
          ["Buenas, soy {name}. ¿Qué te llevas de recuerdo?", "Hi, I'm {name}. What are you taking home as a souvenir?"]
        ],
        price: [
          ["Para ti, {item} en {price}, porque llegaste temprano.", "For you, {item} for {price}, because you came early."],
          ["Por {item}, {price}. ¡Directo de la costa!", "For {item}, {price}. Straight from the coast!"],
          ["Ándale, {item} en {price}. Es buen precio, ¿eh?", "Come on, {item} for {price}. It's a good price, huh?"]
        ],
        counter: [
          ["¿{offer}? Ay, no, güero. Mejor {price}.", "{offer}? Oh, no, pal. Better {price}.", "¿{offer}? Ay, no, güera. Mejor {price}."],
          ["Uy, con {offer} no me alcanza. Te lo dejo en {price}.", "Ooh, {offer} isn't enough for me. I'll let you have it for {price}."],
          ["Tranquilo, sin prisa. ¿Qué tal {price}?", "Relax, no rush. How about {price}?", "Tranquila, sin prisa. ¿Qué tal {price}?"]
        ],
        accept: [
          ["Va, {offer}. ¡Aquí todo es tranqui!", "Okay, {offer}. Everything's chill here!"],
          ["Sale, {offer}. Disfruta la playa.", "Alright, {offer}. Enjoy the beach."],
          ["Ándale, {offer}. Por la buena vibra.", "Okay, {offer}. For the good vibes."]
        ],
        final: [
          ["Ya, {price} y es lo menos, de verdad.", "Okay, {price} and that's the lowest, really."],
          ["Mi último precio es {price}, güero.", "My last price is {price}, pal.", "Mi último precio es {price}, güera."],
          ["Es lo menos: {price}. Yo también tengo que comer.", "It's the lowest: {price}. I have to eat too."]
        ],
        refuse: [
          ["No, así no. Pero no pasa nada, ¿eh?", "No, not like that. But no worries, okay?"],
          ["Ni modo. ¡Que disfrutes la playa!", "Oh well. Enjoy the beach!"],
          ["Mejor no. Ahí viene más gente.", "Better not. More people are coming."]
        ],
        insult: [
          ["¡Jaja! ¿Eso? Con eso ni la arena te doy.", "Haha! That? For that I won't even give you sand."],
          ["Ay, güero, el sol te afectó la cabeza.", "Oh, pal, the sun got to your head.", "Ay, güera, el sol te afectó la cabeza."],
          ["¿Eso? ¡Hasta los pelícanos pagan más!", "That? Even the pelicans pay more!"]
        ],
        confused: [
          ["¿Mande? Las olas no me dejan oír.", "Pardon? The waves won't let me hear."],
          ["No te entendí. ¿Coco, collar o sombrero?", "I didn't get you. Coconut, necklace or hat?"],
          ["¿Cómo? Dilo despacito.", "What? Say it slowly."]
        ],
        thanks: [
          ["¡Gracias! Ponte bloqueador, el sol quema.", "Thanks! Put on sunscreen, the sun burns."],
          ["¡Gracias, güero! Disfruta Puerto.", "Thanks, pal! Enjoy Puerto.", "¡Gracias, güera! Disfruta Puerto."],
          ["¡Gracias! Si encuentras conchitas, tráemelas.", "Thanks! If you find little shells, bring them to me."]
        ],
        bye: [
          ["¡Bye! Nos vemos en el atardecer.", "Bye! See you at sunset."],
          ["¡Adiós! Cuidado con las olas de Zicatela.", "Bye! Careful with the Zicatela waves."],
          ["¡Ahí nos vemos! Ando por toda la playa.", "See you! I walk the whole beach."]
        ],
        chat: [
          ["Zicatela tiene olas gigantes. Le dicen el Pipeline mexicano.", "Zicatela has giant waves. They call it the Mexican Pipeline."],
          ["Al atardecer, a veces liberan tortuguitas al mar.", "At sunset, they sometimes release baby turtles into the sea."],
          ["Hago los collares con conchas que encuentro en la playa.", "I make the necklaces with shells I find on the beach."],
          ["El agua de coco es mejor que cualquier refresco.", "Coconut water is better than any soda."],
          ["Para llegar a Carrizalillo hay que bajar como ciento cincuenta escalones.", "To get to Carrizalillo you go down about a hundred fifty steps."],
          ["Yo soy de aquí, de Oaxaca. El mar es mi oficina.", "I'm from here, from Oaxaca. The sea is my office."]
        ],
        buy: [
          ["¡Uy, mira! Te compro {item} por {price}.", "Ooh, look! I'll buy your {item} for {price}."],
          ["Con eso hago un collar. Por {item} te doy {price}.", "I can make a necklace with that. For your {item} I'll give you {price}."],
          ["¿Me vendes {item}? Te doy {price}.", "Will you sell me your {item}? I'll give you {price}."]
        ],
        nobuy: [
          ["No, gracias. Yo nomás compro conchas.", "No, thanks. I only buy shells."],
          ["Ay, eso no me sirve para los collares.", "Oh, that's no use for my necklaces."],
          ["Mejor no, güero. Eso no se vende en la playa.", "Better not, pal. That doesn't sell on the beach.", "Mejor no, güera. Eso no se vende en la playa."]
        ]
      } },

    { id: "fisher", name: ["Don Chano", "Don Chano"], stall: ["Pescados Don Chano", "Don Chano's Fish"],
      look: { g: "m", age: "old", skin: "s5", hair: "short", hairColor: "gray", beard: "stubble", hat: "cap", glasses: false, shirt: "#457b9d", apron: "#a8dadc", extra: "none" },
      awning: ["#1d3557", "#f1faee"],
      style: "sleepy",
      markup: 1.2, floor: 0.85, give: 0.6, patience: 3, touchy: 0.45,
      lines: {
        hello: [
          ["Buenas... ay, qué sueño. Pásele.", "Hello... oh, I'm so sleepy. Come on over."],
          ["Ahí está el pescado, recién salido del mar.", "There's the fish, fresh out of the sea."],
          ["Soy {name}. Pescador desde chamaco. ¿Qué le doy?", "I'm {name}. A fisherman since I was a kid. What can I get you?"]
        ],
        price: [
          ["Por {item}... mmm... {price}.", "For {item}... hmm... {price}."],
          ["Le doy {item} en {price}. Lo sacamos de madrugada.", "I'll give you {item} for {price}. We pulled it out at dawn."],
          ["Mmm, {price} por {item}. Si quiere.", "Hmm, {price} for {item}. If you want."]
        ],
        counter: [
          ["¿{offer}? Mmm... no. Bueno, {price}.", "{offer}? Hmm... no. Well, {price}."],
          ["Ay, no tengo fuerzas para discutir. {price}.", "Oh, I don't have the energy to argue. {price}."],
          ["Con {offer} no pago ni la gasolina de la lancha. Le pido {price}.", "{offer} doesn't even pay for the boat's gas. I'm asking {price}."]
        ],
        accept: [
          ["Ándele, {offer}. Ya me quiero ir a dormir.", "Fine, {offer}. I just want to go to sleep."],
          ["Va, {offer}. Que le aproveche.", "Okay, {offer}. Enjoy."],
          ["Está bien, {offer}. Mmm... qué sueño.", "All right, {offer}. Mmm... so sleepy."]
        ],
        final: [
          ["Es lo menos: {price}. El mar no regala nada.", "It's the lowest: {price}. The sea gives nothing for free."],
          ["Mi último precio es {price}. Y me voy a la hamaca.", "My last price is {price}. And I'm off to my hammock."],
          ["Ya no le bajo, joven: {price}.", "I won't go lower, young one: {price}."]
        ],
        refuse: [
          ["No, joven. Mejor me lo quedo.", "No, young one. I'd rather keep it."],
          ["Ay, no. Ya me voy a descansar.", "Oh, no. I'm going to rest now."],
          ["Ni modo. Mañana el mar trae más.", "Oh well. Tomorrow the sea brings more."]
        ],
        insult: [
          ["¿Eso? Con eso ni la carnada compro.", "That? With that I can't even buy bait."],
          ["Jaja... uy, con esa oferta ya me desperté.", "Haha... whoa, that offer woke me right up."],
          ["¿Eso? Ni los pelícanos son tan codos.", "That? Not even the pelicans are that stingy."]
        ],
        confused: [
          ["¿Eh? Perdón, me quedé dormido.", "Huh? Sorry, I dozed off."],
          ["¿Mande? Hable más fuerte, el mar hace mucho ruido.", "Pardon? Speak louder, the sea is loud."],
          ["No le entendí, joven. ¿Otra vez?", "I didn't get you, young one. Again?"]
        ],
        thanks: [
          ["Gracias. Póngale limón y sal.", "Thanks. Add lime and salt."],
          ["Gracias, joven. Que le aproveche.", "Thank you, young one. Enjoy."],
          ["Gracias... ahora sí, a dormir.", "Thanks... and now, off to sleep."]
        ],
        bye: [
          ["Adiós, joven. Que le vaya bien.", "Goodbye, young one. Go well."],
          ["Ahí nos vemos mañana, si me despierto.", "See you tomorrow, if I wake up."],
          ["Cuídese del sol, ¿eh?", "Watch out for the sun, okay?"]
        ],
        chat: [
          ["Salimos en la panga a las tres de la mañana.", "We go out in the panga boat at three in the morning."],
          ["El huachinango es el pescado más rico de aquí.", "Red snapper is the tastiest fish around here."],
          ["A veces la red trae conchas bonitas. Esas las vendo aparte.", "Sometimes the net brings up pretty shells. I sell those separately."],
          ["Los pelícanos me siguen todos los días. Son mis compadres.", "The pelicans follow me every day. They're my buddies."],
          ["Mi papá era pescador, y su papá también.", "My dad was a fisherman, and his dad too."],
          ["Un pescado a la talla, con tortillas... no hay nada mejor.", "A grilled fish 'a la talla', with tortillas... nothing's better."]
        ]
      } }
  ],

  customers: [
    { id: "kid-1", kind: "kid", name: ["Sofi", "Sofi"],
      look: { g: "f", age: "teen", skin: "s3", hair: "ponytail", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#ff8fab", apron: null, extra: "none" },
      pay: [0.5, 1.0], wants: ["toy", "sweet", "shell", "stone"],
      lines: {
        hello: [
          ["¡Hola! ¡Qué bonito tu puesto!", "Hi! Your stall is so pretty!"],
          ["¡Holi! ¿Puedo ver?", "Hiya! Can I look?"],
          ["¡Hola! Me llamo {name}. Traigo mi domingo.", "Hi! My name is {name}. I've got my allowance."]
        ],
        want: [
          ["¿Tienes {item}?", "Do you have {item}?"],
          ["Busco {item} para mi colección.", "I'm looking for {item} for my collection."],
          ["¿No tendrás {item}? ¡Porfa!", "Wouldn't you have {item}? Please!"]
        ],
        howmuch: [
          ["¿Cuánto cuesta?", "How much is it?"],
          ["¿Y eso cuánto es?", "And how much is that?"],
          ["¿Me alcanza? ¿Cuánto es?", "Can I afford it? How much is it?"]
        ],
        counter: [
          ["¿{price}? ¡Nomás tengo {offer}!", "{price}? I only have {offer}!"],
          ["Ay, {price} es mucho. ¿Y {offer}? ¡Porfis!", "Aw, {price} is a lot. How about {offer}? Pretty please!"],
          ["Mi mamá dice que {price} es caro. ¿Me lo das en {offer}?", "My mom says {price} is expensive. Will you give it to me for {offer}?"]
        ],
        accept: [
          ["¡Va! Te doy {price}.", "Okay! I'll give you {price}."],
          ["¡Sí, sí! ¡Me lo llevo!", "Yes, yes! I'll take it!"],
          ["¡Trato hecho!", "Deal!"]
        ],
        leave: [
          ["Ay... no me alcanza. Adiós.", "Aw... I can't afford it. Bye."],
          ["Voy a ahorrar y regreso.", "I'll save up and come back."],
          ["Mejor me compro unas papitas.", "I'd better buy some chips."]
        ],
        thanks: [
          ["¡Gracias! ¡Se lo voy a enseñar a mis amigas!", "Thanks! I'm going to show it to my friends!"],
          ["¡Gracias! ¡Está padrísimo!", "Thanks! It's super cool!"],
          ["¡Gracias! Eres el mejor vendedor.", "Thanks! You're the best seller.", "¡Gracias! Eres la mejor vendedora."]
        ]
      } },

    { id: "kid-2", kind: "kid", name: ["Toño", "Toño"],
      look: { g: "m", age: "teen", skin: "s4", hair: "buzz", hairColor: "black", beard: "none", hat: "cap", glasses: false, shirt: "#2b9348", apron: null, extra: "none" },
      pay: [0.5, 1.0], wants: ["toy", "sweet", "fossil", "crystal"],
      lines: {
        hello: [
          ["¡Qué onda! ¿Qué vendes?", "What's up! What do you sell?"],
          ["¡Hola! Vine con mi abuelo.", "Hi! I came with my grandpa."],
          ["¡Órale! ¡Cuántas cosas!", "Whoa! So many things!"]
        ],
        want: [
          ["¿Tienes {item}? ¡Es para la escuela!", "Do you have {item}? It's for school!"],
          ["Oye, ¿vendes {item}?", "Hey, do you sell {item}?"],
          ["Quiero {item}. ¿Hay?", "I want {item}. Got any?"]
        ],
        howmuch: [
          ["¿Cuánto?", "How much?"],
          ["¿A cómo está eso?", "How much is that?"],
          ["Oye, ¿y cuánto cuesta?", "Hey, and how much does it cost?"]
        ],
        counter: [
          ["¡Uy, {price}! ¿Y en {offer}?", "Whoa, {price}! How about {offer}?"],
          ["Es que nomás traigo {offer}, no {price}.", "It's just that I only have {offer}, not {price}."],
          ["¿{price}? Mi abuelo dice que hay que regatear. ¿{offer}?", "{price}? My grandpa says you have to haggle. {offer}?"]
        ],
        accept: [
          ["Va, te doy {price}.", "Okay, I'll give you {price}."],
          ["¡Sale! ¡Me lo llevo!", "Okay! I'll take it!"],
          ["¡Chido! ¡Trato hecho!", "Cool! Deal!"]
        ],
        leave: [
          ["Nel, mejor no. ¡Bye!", "Nah, better not. Bye!"],
          ["Le voy a pedir a mi abuelo. Ahorita vengo.", "I'll go ask my grandpa. Be right back."],
          ["Ni modo. Adiós.", "Oh well. Bye."]
        ],
        thanks: [
          ["¡Gracias! ¡Está bien chido!", "Thanks! It's really cool!"],
          ["¡Gracias! Se lo voy a enseñar a mi abuelo.", "Thanks! I'm going to show it to my grandpa."],
          ["¡Gracias, güero!", "Thanks, pal!", "¡Gracias, güera!"]
        ]
      } },

    { id: "tourist-1", kind: "tourist", name: ["Jessica", "Jessica"],
      look: { g: "f", age: "adult", skin: "s1", hair: "long", hairColor: "blond", beard: "none", hat: "sunhat", glasses: true, shirt: "#90e0ef", apron: null, extra: "none" },
      pay: [1.3, 2.0], wants: ["souvenir", "jewelry", "craft", "shell"],
      lines: {
        hello: [
          ["¡Hola! Perdón, hablo poquito español.", "Hi! Sorry, I speak a little Spanish."],
          ["¡Buenos días! Soy de Canadá. ¡Qué bonito todo!", "Good morning! I'm from Canada. Everything is so pretty!"],
          ["Hola, ¿puedo mirar?", "Hi, may I look?"]
        ],
        want: [
          ["Disculpe, ¿tiene {item}?", "Excuse me, do you have {item}?"],
          ["Busco {item} para mi mamá.", "I'm looking for {item} for my mom."],
          ["¿Vende {item}? Es para un regalo.", "Do you sell {item}? It's for a gift."]
        ],
        howmuch: [
          ["¿Cuánto cuesta, por favor?", "How much is it, please?"],
          ["¿Cuánto es? Más despacio, por favor.", "How much is it? More slowly, please."],
          ["¿Y el precio?", "And the price?"]
        ],
        counter: [
          ["Mmm, {price}... ¿Puede ser {offer}?", "Hmm, {price}... Could it be {offer}?"],
          ["Mi guía dice que hay que regatear. ¿{offer} y no {price}?", "My guide says you have to haggle. {offer} and not {price}?"],
          ["¿{price}? Es un poco caro. ¿{offer}?", "{price}? It's a bit expensive. {offer}?"]
        ],
        accept: [
          ["Está bien, {price}. ¡Perfecto!", "Okay, {price}. Perfect!"],
          ["¡Sí, me lo llevo!", "Yes, I'll take it!"],
          ["¡Muy bien! Aquí tiene.", "Very good! Here you go."]
        ],
        leave: [
          ["Gracias, lo voy a pensar.", "Thanks, I'll think about it."],
          ["Mmm, no, gracias. ¡Adiós!", "Hmm, no, thanks. Bye!"],
          ["Perdón, es mucho para mí.", "Sorry, it's too much for me."]
        ],
        thanks: [
          ["¡Muchas gracias! ¡Me encanta México!", "Thank you so much! I love Mexico!"],
          ["¡Gracias! Es muy bonito.", "Thanks! It's very pretty."],
          ["¡Mil gracias! ¡Hasta luego!", "A thousand thanks! See you later!"]
        ]
      } },

    { id: "tourist-2", kind: "tourist", name: ["Rogelio", "Rogelio"],
      look: { g: "m", age: "adult", skin: "s2", hair: "short", hairColor: "brown", beard: "mustache", hat: "cap", glasses: false, shirt: "#023e8a", apron: null, extra: "none" },
      pay: [1.3, 1.9], wants: ["food", "sweet", "souvenir", "clothing"],
      lines: {
        hello: [
          ["¡Quihúbole! Vengo de Monterrey a conocer.", "Hey there! I came from Monterrey to see the sights."],
          ["¿Qué onda, compa? A ver qué tienes.", "What's up, buddy? Let's see what you've got."],
          ["¡Buenas! Aquí no hace tanto calor como en Monterrey.", "Hello! It's not as hot here as in Monterrey."]
        ],
        want: [
          ["Oye, ¿tienes {item}? Para llevar a la casa.", "Hey, do you have {item}? To take home."],
          ["Ando buscando {item}.", "I'm looking for {item}."],
          ["¿Manejas {item}?", "Do you carry {item}?"]
        ],
        howmuch: [
          ["¿En cuánto me lo das?", "How much will you sell it to me for?"],
          ["¿Cuánto es, compa?", "How much, buddy?"],
          ["¿A cómo?", "How much?"]
        ],
        counter: [
          ["¡Ah, caray! ¿{price}? Te doy {offer}.", "Whoa! {price}? I'll give you {offer}."],
          ["Está bien caro, {price}. ¿Qué tal {offer}?", "{price} is really expensive. How about {offer}?"],
          ["Ándale, no seas gacho. {offer}, no {price}.", "Come on, don't be mean. {offer}, not {price}."]
        ],
        accept: [
          ["Va, {price}. ¡Sale!", "Okay, {price}. Deal!"],
          ["¡Hecho! Me lo llevo.", "Done! I'll take it."],
          ["Ándale pues, {price}.", "Alright then, {price}."]
        ],
        leave: [
          ["Nel, está muy caro. ¡Ahí nos vidrios!", "Nah, it's too expensive. See ya!"],
          ["Mejor le busco en otro lado.", "I'll look somewhere else."],
          ["Ahorita regreso... a lo mejor.", "I'll be right back... maybe."]
        ],
        thanks: [
          ["¡Gracias, compa! ¡Está chido!", "Thanks, buddy! It's cool!"],
          ["¡Gracias! Si vas a Monterrey, te invito una carne asada.", "Thanks! If you come to Monterrey, the barbecue's on me."],
          ["¡Gracias! ¡Muy amable!", "Thanks! Very kind!"]
        ]
      } },

    { id: "collector-1", kind: "collector", name: ["Don Ernesto", "Don Ernesto"],
      look: { g: "m", age: "old", skin: "s3", hair: "short", hairColor: "white", beard: "short", hat: "fedora", glasses: true, shirt: "#6c757d", apron: null, extra: "none" },
      pay: [1.1, 1.8], wants: ["stone", "crystal", "fossil"],
      lines: {
        hello: [
          ["Buenas tardes. Vengo por minerales, como siempre.", "Good afternoon. I've come for minerals, as always."],
          ["Buenas. Soy {name}, coleccionista. ¿Qué hay de nuevo?", "Hello. I'm {name}, a collector. What's new?"],
          ["A ver, a ver... Permítame ver su mercancía.", "Let's see, let's see... Allow me to look at your goods."]
        ],
        want: [
          ["¿Tiene {item}? Busco una pieza especial.", "Do you have {item}? I'm looking for a special piece."],
          ["Para mi colección busco {item}.", "For my collection I'm looking for {item}."],
          ["¿No tendrá {item}, de buena calidad?", "Might you have {item}, good quality?"]
        ],
        howmuch: [
          ["¿Y cuánto pide por esto?", "And how much are you asking for this?"],
          ["¿Cuál es su precio?", "What's your price?"],
          ["Interesante. ¿Cuánto?", "Interesting. How much?"]
        ],
        counter: [
          ["Hmm, {price} es mucho. Le ofrezco {offer}.", "Hmm, {price} is a lot. I'll offer you {offer}."],
          ["Lo he visto más barato en La Lagunilla. {offer}, no {price}.", "I've seen it cheaper at La Lagunilla. {offer}, not {price}."],
          ["Tiene una rayita. ¿{offer} en vez de {price}?", "It has a little scratch. {offer} instead of {price}?"]
        ],
        accept: [
          ["Me parece justo: {price}.", "Seems fair: {price}."],
          ["Muy bien, trato hecho.", "Very well, deal."],
          ["Excelente pieza. Me la llevo.", "Excellent piece. I'll take it."]
        ],
        leave: [
          ["No, gracias. Seguiré buscando.", "No, thanks. I'll keep looking."],
          ["Lástima. Otra vez será.", "Too bad. Another time."],
          ["Mmm, no me convence. Con permiso.", "Hmm, I'm not convinced. Excuse me."]
        ],
        thanks: [
          ["Gracias. Esta pieza va directo a mi vitrina.", "Thanks. This piece goes straight into my display case."],
          ["Muchas gracias, joven. Tiene buen ojo.", "Thank you very much, young one. You have a good eye."],
          ["Gracias. Un placer hacer negocios con usted.", "Thanks. A pleasure doing business with you."]
        ]
      } },

    { id: "collector-2", kind: "collector", name: ["Valeria", "Valeria"],
      look: { g: "f", age: "adult", skin: "s3", hair: "wavy", hairColor: "brown", beard: "none", hat: "none", glasses: true, shirt: "#7209b7", apron: null, extra: "necklace" },
      pay: [1.1, 1.7], wants: ["shell", "coin", "antique"],
      lines: {
        hello: [
          ["¡Hola! Vi tu puesto desde lejos.", "Hi! I saw your stall from far away."],
          ["Hola, soy {name}. Colecciono conchas y monedas.", "Hi, I'm {name}. I collect shells and coins."],
          ["Buenas. ¿Te llegó algo nuevo?", "Hello. Did you get anything new?"]
        ],
        want: [
          ["¿De casualidad tienes {item}?", "Do you happen to have {item}?"],
          ["Llevo meses buscando {item}.", "I've been looking for {item} for months."],
          ["¿Tienes {item}? Pago bien por algo bonito.", "Do you have {item}? I pay well for something nice."]
        ],
        howmuch: [
          ["¿Cuánto me pides?", "How much are you asking?"],
          ["¿En cuánto lo dejas?", "What's your price on it?"],
          ["¡Qué belleza! ¿Cuánto?", "What a beauty! How much?"]
        ],
        counter: [
          ["¿{price}? Uf. ¿Me lo dejas en {offer}?", "{price}? Phew. Will you let me have it for {offer}?"],
          ["Te doy {offer}; {price} es demasiado.", "I'll give you {offer}; {price} is too much."],
          ["Si me lo dejas en {offer} y no en {price}, me lo llevo.", "If you let me have it for {offer} instead of {price}, I'll take it."]
        ],
        accept: [
          ["¡Va! Te pago {price}.", "Okay! I'll pay you {price}."],
          ["Sale, me lo llevo.", "Okay, I'll take it."],
          ["Ay, ¿cómo te digo que no? Trato hecho.", "Oh, how could I say no? Deal."]
        ],
        leave: [
          ["Mmm, mejor no. ¡Gracias!", "Hmm, better not. Thanks!"],
          ["Voy a dar una vuelta y regreso.", "I'll take a walk around and come back."],
          ["Está muy caro para mí. Bye.", "It's too expensive for me. Bye."]
        ],
        thanks: [
          ["¡Gracias! Me hiciste el día.", "Thanks! You made my day."],
          ["¡Gracias! Le voy a tomar una foto para mi álbum.", "Thanks! I'll take a photo of it for my album."],
          ["¡Mil gracias! Aquí vuelvo pronto.", "A thousand thanks! I'll be back soon."]
        ]
      } },

    { id: "chef-1", kind: "chef", name: ["Chef Paco", "Chef Paco"],
      look: { g: "m", age: "adult", skin: "s4", hair: "short", hairColor: "black", beard: "short", hat: "none", glasses: false, shirt: "#ffffff", apron: "#f8f9fa", extra: "pencil" },
      pay: [0.9, 1.3], wants: ["produce", "spice", "food", "drink"],
      lines: {
        hello: [
          ["¡Buenos días! Vengo por ingredientes para el restaurante.", "Good morning! I'm here for ingredients for the restaurant."],
          ["Hola, soy {name}. Traigo prisa.", "Hi, I'm {name}. I'm in a hurry."],
          ["¡Buenas! ¿Qué está fresco hoy?", "Hello! What's fresh today?"]
        ],
        want: [
          ["Necesito {item}, de buena calidad.", "I need {item}, good quality."],
          ["¿Tienes {item}? Es para un mole.", "Do you have {item}? It's for a mole."],
          ["Oye, ¿hay {item}? Me urge.", "Hey, is there {item}? I need it urgently."]
        ],
        howmuch: [
          ["¿A cómo está?", "What's the price?"],
          ["¿Cuánto? Rápido, por favor.", "How much? Quick, please."],
          ["¿Cuánto, si me llevo varios?", "How much, if I take several?"]
        ],
        counter: [
          ["Compro mucho. Déjamelo en {offer}, no {price}.", "I buy a lot. Let me have it for {offer}, not {price}."],
          ["¿{price}? En la Central está a {offer}.", "{price}? At the wholesale market it's {offer}."],
          ["Soy cliente fijo. ¿{offer} en vez de {price}?", "I'm a regular. {offer} instead of {price}?"]
        ],
        accept: [
          ["Va, {price}. Pero que sea de lo mejor.", "Okay, {price}. But it had better be top quality."],
          ["Listo, me lo llevo.", "Done, I'll take it."],
          ["Perfecto. Trato hecho.", "Perfect. Deal."]
        ],
        leave: [
          ["No, se me hace tarde. Gracias.", "No, I'm running late. Thanks."],
          ["Mejor voy a otro puesto.", "I'd better go to another stall."],
          ["Muy caro para mi cocina. Adiós.", "Too expensive for my kitchen. Bye."]
        ],
        thanks: [
          ["¡Gracias! Pásate al restaurante, te invito a comer.", "Thanks! Come by the restaurant, lunch is on me."],
          ["Gracias. Mañana vuelvo.", "Thanks. I'll be back tomorrow."],
          ["¡Gracias! Esto va a quedar delicioso.", "Thanks! This is going to be delicious."]
        ]
      } },

    { id: "grandma-1", kind: "grandma", name: ["Doña Chela", "Doña Chela"],
      look: { g: "f", age: "old", skin: "s4", hair: "bun", hairColor: "white", beard: "none", hat: "none", glasses: true, shirt: "#9d4edd", apron: "#e9d8a6", extra: "scarf" },
      pay: [0.8, 1.1], wants: ["produce", "flower", "home", "sweet", "craft"],
      lines: {
        hello: [
          ["Buenos días, mijo. ¿Cómo amaneció?", "Good morning, dear. How did you sleep?", "Buenos días, mija. ¿Cómo amaneció?"],
          ["Ay, qué bonito puestecito. Dios lo bendiga.", "Oh, what a pretty little stall. God bless you."],
          ["Buenas. Vengo despacito, ya no camino rápido.", "Hello. I'm coming slowly, I don't walk fast anymore."]
        ],
        want: [
          ["Oiga, ¿tiene {item}?", "Listen, do you have {item}?"],
          ["Ando buscando {item} para mis nietos.", "I'm looking for {item} for my grandkids."],
          ["¿No tendrá {item}, mijo?", "Wouldn't you have {item}, dear?", "¿No tendrá {item}, mija?"]
        ],
        howmuch: [
          ["¿Y a cómo me lo da?", "And how much will you sell it to me for?"],
          ["¿Cuánto es, mijo?", "How much is it, dear?", "¿Cuánto es, mija?"],
          ["¿Cuánto cuesta? Hable fuerte, que no oigo.", "How much? Speak up, I can't hear."]
        ],
        counter: [
          ["¡Ay, {price}! En mis tiempos costaba {offer}.", "Oh, {price}! In my day it cost {offer}."],
          ["Mijo, soy viejita. ¿{offer} y no {price}?", "Dear, I'm an old lady. {offer} and not {price}?", "Mija, soy viejita. ¿{offer} y no {price}?"],
          ["¿{price}? Ándele, déjemelo en {offer}.", "{price}? Come on, let me have it for {offer}."]
        ],
        accept: [
          ["Bueno, mijo, {price}. Dios se lo pague.", "Alright, dear, {price}. God bless you for it.", "Bueno, mija, {price}. Dios se lo pague."],
          ["Ándele, me lo llevo.", "Alright, I'll take it."],
          ["Está bien. Aquí tiene, cuéntelo.", "All right. Here you go, count it."]
        ],
        leave: [
          ["Ay, no, está carísimo. Con permiso.", "Oh, no, it's terribly expensive. Excuse me."],
          ["Mejor le pregunto a mi hija.", "I'd better ask my daughter."],
          ["Bueno, otro día, mijo.", "Well, another day, dear.", "Bueno, otro día, mija."]
        ],
        thanks: [
          ["Gracias, mijo. Que Dios me lo bendiga.", "Thank you, dear. God bless you.", "Gracias, mija. Que Dios me la bendiga."],
          ["Muy amable. Saludos a su mamá.", "Very kind. Say hello to your mother."],
          ["Gracias. Usted sí es buena gente.", "Thank you. You're a good person."]
        ]
      } },

    { id: "local-1", kind: "local", name: ["Memo", "Memo"],
      look: { g: "m", age: "adult", skin: "s4", hair: "short", hairColor: "black", beard: "stubble", hat: "none", glasses: false, shirt: "#4361ee", apron: null, extra: "none" },
      pay: [0.85, 1.15], wants: ["food", "drink", "book", "music", "home"],
      lines: {
        hello: [
          ["¿Qué tal? Voy de pasada al trabajo.", "How's it going? I'm on my way to work."],
          ["¡Buenas! Soy {name}, vivo aquí a la vuelta.", "Hello! I'm {name}, I live just around the corner."],
          ["Quiubo. ¿Qué hay hoy?", "Hey. What've you got today?"]
        ],
        want: [
          ["Oye, ¿tienes {item}?", "Hey, do you have {item}?"],
          ["¿Vendes {item}? Es encargo de mi esposa.", "Do you sell {item}? My wife asked me to get it."],
          ["Necesito {item}, de volada.", "I need {item}, real quick."]
        ],
        howmuch: [
          ["¿Cuánto te debo?", "How much do I owe you?"],
          ["¿Qué precio tiene?", "What's the price?"],
          ["¿Cuánto es?", "How much is it?"]
        ],
        counter: [
          ["¿{price}? Ni que fuera turista. {offer}.", "{price}? I'm not a tourist. {offer}."],
          ["Soy vecino, ¿eh? Déjamelo en {offer}, no {price}.", "I'm a neighbor, you know. Let me have it for {offer}, not {price}."],
          ["Mmm, {price}... Mejor {offer}, ¿no?", "Hmm, {price}... Better {offer}, right?"]
        ],
        accept: [
          ["Va, {price}. Ahí está.", "Okay, {price}. There you go."],
          ["Sale, me lo llevo.", "Okay, I'll take it."],
          ["Órale, trato hecho.", "Alright, deal."]
        ],
        leave: [
          ["No, gracias. Ahí luego.", "No, thanks. Later."],
          ["Uy, no traigo cambio. Otro día.", "Oops, I don't have change. Another day."],
          ["Mejor no. Se me hace tarde.", "Better not. I'm running late."]
        ],
        thanks: [
          ["¡Gracias! Que tengas buen día.", "Thanks! Have a good day."],
          ["Gracias, vecino.", "Thanks, neighbor.", "Gracias, vecina."],
          ["¡Gracias! Te voy a recomendar con mis cuates.", "Thanks! I'll recommend you to my buddies."]
        ]
      } },

    { id: "local-2", kind: "local", name: ["Lupita", "Lupita"],
      look: { g: "f", age: "adult", skin: "s5", hair: "long", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#f72585", apron: null, extra: "earrings" },
      pay: [0.85, 1.15], wants: ["produce", "clothing", "beauty", "jewelry"],
      lines: {
        hello: [
          ["¡Hola, hola! ¿Qué tienes de nuevo?", "Hi, hi! What's new?"],
          ["Buenas, soy {name}. Vengo cada sábado.", "Hi, I'm {name}. I come every Saturday."],
          ["¡Ay, qué lindo! A ver, a ver.", "Oh, how cute! Let's see, let's see."]
        ],
        want: [
          ["¿Tendrás {item}?", "Would you have {item}?"],
          ["Busco {item} para una fiesta.", "I'm looking for {item} for a party."],
          ["Oye, ¿tienes {item}? Es para mi comadre.", "Hey, do you have {item}? It's for my best friend."]
        ],
        howmuch: [
          ["¿En cuánto me lo dejas?", "How much will you let it go for?"],
          ["Oye, ¿y el precio?", "Hey, and the price?"],
          ["¿Cuánto es, güero?", "How much is it, pal?", "¿Cuánto es, güera?"]
        ],
        counter: [
          ["¿{price}? ¡Ay, no! ¿Qué tal {offer}?", "{price}? Oh, no! How about {offer}?"],
          ["En el otro puesto está en {offer}, no {price}.", "At the other stall it's {offer}, not {price}."],
          ["Ándale, déjamelo en {offer}; {price} es mucho.", "Come on, let me have it for {offer}; {price} is a lot."]
        ],
        accept: [
          ["Va, te doy {price}.", "Okay, I'll give you {price}."],
          ["¡Sale! Envuélvemelo, porfa.", "Okay! Wrap it for me, please."],
          ["Ándale, ya me convenciste.", "Alright, you've convinced me."]
        ],
        leave: [
          ["Ay, no, gracias. Voy a ver otros puestos.", "Oh, no, thanks. I'll look at other stalls."],
          ["Mmm, lo pienso y regreso.", "Hmm, I'll think about it and come back."],
          ["Está muy caro, güero. Bye.", "It's too expensive, pal. Bye.", "Está muy caro, güera. Bye."]
        ],
        thanks: [
          ["¡Gracias! ¡Me encantó!", "Thanks! I love it!"],
          ["¡Gracias! Te voy a recomendar.", "Thanks! I'll recommend you."],
          ["¡Gracias! Nos vemos el sábado.", "Thanks! See you Saturday."]
        ]
      } },

    { id: "student-1", kind: "student", name: ["Diego", "Diego"],
      look: { g: "m", age: "adult", skin: "s3", hair: "curly", hairColor: "black", beard: "none", hat: "beanie", glasses: true, shirt: "#ffb703", apron: null, extra: "none" },
      pay: [0.7, 1.0], wants: ["book", "music", "stone", "souvenir", "craft"],
      lines: {
        hello: [
          ["¡Hola! Soy estudiante de la UNAM. ¿Hay descuento?", "Hi! I'm a UNAM student. Is there a discount?"],
          ["¿Qué onda? Soy {name}. Ando bien pobre, jaja.", "What's up? I'm {name}. I'm pretty broke, haha."],
          ["Hola. Vine a dar la vuelta después de clases.", "Hi. I came for a stroll after class."]
        ],
        want: [
          ["¿Tienes {item}? Es para un proyecto.", "Do you have {item}? It's for a project."],
          ["Oye, ¿no tienes {item}? Algo barato.", "Hey, don't you have {item}? Something cheap."],
          ["Busco {item} para mi cuarto.", "I'm looking for {item} for my room."]
        ],
        howmuch: [
          ["¿Cuánto? Y dime la verdad, jaja.", "How much? And tell me the truth, haha."],
          ["¿Cuánto cuesta para un estudiante?", "How much is it for a student?"],
          ["¿Cuánto sale?", "How much does it come to?"]
        ],
        counter: [
          ["Uf, {price}... ¿Precio de estudiante? {offer}.", "Ugh, {price}... Student price? {offer}."],
          ["Nomás traigo {offer}; con {price} no me alcanza.", "I only have {offer}; {price} is out of my reach."],
          ["¿{price}? ¿Y si te doy {offer} y te ayudo a acomodar?", "{price}? What if I give you {offer} and help you set up?"]
        ],
        accept: [
          ["Va, {price}. Adiós, tacos de la semana.", "Okay, {price}. Goodbye, this week's tacos."],
          ["Órale, va. Vale la pena.", "Alright, deal. It's worth it."],
          ["Chido, trato hecho.", "Cool, deal."]
        ],
        leave: [
          ["Ni modo, no me alcanza. Bye.", "Oh well, I can't afford it. Bye."],
          ["Cuando me paguen la beca, regreso.", "When my scholarship comes in, I'll be back."],
          ["Mejor me compro unos tacos.", "I'd better buy some tacos."]
        ],
        thanks: [
          ["¡Gracias! Le va a encantar a mi roomie.", "Thanks! My roommate's going to love it."],
          ["¡Gracias! Eres buena onda.", "Thanks! You're cool."],
          ["¡Gracias! Te sigo en redes.", "Thanks! I'll follow you on social media."]
        ]
      } },

    { id: "teacher-1", kind: "teacher", name: ["Maestra Ofelia", "Ms. Ofelia"],
      look: { g: "f", age: "adult", skin: "s3", hair: "bun", hairColor: "brown", beard: "none", hat: "none", glasses: true, shirt: "#588157", apron: null, extra: "scarf" },
      pay: [0.85, 1.2], wants: ["book", "craft", "toy", "fossil", "coin"],
      lines: {
        hello: [
          ["Buenos días. ¿Cómo está usted?", "Good morning. How are you?"],
          ["Buenas tardes. Soy la {name}.", "Good afternoon. I'm {name}."],
          ["Hola, joven. Busco algo para mi salón.", "Hello, young one. I'm looking for something for my classroom."]
        ],
        want: [
          ["Perdone, ¿vende usted {item}?", "Pardon me, do you sell {item}?"],
          ["Necesito {item} para mi clase de ciencias.", "I need {item} for my science class."],
          ["¿Tendrá {item}? Es para mis alumnos.", "Would you have {item}? It's for my students."]
        ],
        howmuch: [
          ["¿Cuánto cuesta, por favor?", "How much is it, please?"],
          ["¿Me dice el precio, por favor?", "Would you tell me the price, please?"],
          ["¿Y cuánto sería?", "And how much would it be?"]
        ],
        counter: [
          ["Con mi sueldo de maestra, {price} es mucho. ¿{offer}?", "On a teacher's salary, {price} is a lot. {offer}?"],
          ["¿{price}? ¿Me lo deja en {offer}? Es para niños.", "{price}? Would you let me have it for {offer}? It's for children."],
          ["Le ofrezco {offer} en lugar de {price}.", "I offer you {offer} instead of {price}."]
        ],
        accept: [
          ["Muy bien, {price}. Aquí tiene.", "Very well, {price}. Here you are."],
          ["De acuerdo, me lo llevo.", "Agreed, I'll take it."],
          ["Perfecto, mis alumnos van a estar felices.", "Perfect, my students will be so happy."]
        ],
        leave: [
          ["Gracias, pero no me alcanza.", "Thanks, but I can't afford it."],
          ["Lo voy a pensar. Con permiso.", "I'll think about it. Excuse me."],
          ["Bueno, otro día será. Que le vaya bien.", "Well, another day. Take care."]
        ],
        thanks: [
          ["Muchas gracias. Es usted muy amable.", "Thank you very much. You're very kind."],
          ["Gracias. Mis alumnos se lo agradecen.", "Thanks. My students thank you."],
          ["Gracias, joven. Siga estudiando, ¿eh?", "Thank you, young one. Keep studying, okay?"]
        ]
      } }
  ],

  street: [
    // market
    { id: "organillero", zone: "market", name: ["Don Sebas", "Don Sebas"],
      look: { g: "m", age: "old", skin: "s4", hair: "short", hairColor: "gray", beard: "mustache", hat: "flatcap", glasses: false, shirt: "#c2a878", apron: null, extra: "none" },
      lines: { chat: [
        ["Una monedita para el organillero, por favor.", "A little coin for the organ grinder, please."],
        ["Este organillo tiene más de cien años. Es alemán.", "This barrel organ is over a hundred years old. It's German."],
        ["Le doy vuelta a la manivela y sale la música.", "I turn the crank and out comes the music."],
        ["Buenas tardes. ¿Cómo está? ¿Le gusta la música?", "Good afternoon. How are you? Do you like music?"],
        ["Coyoacán quiere decir lugar de coyotes. Vea la fuente.", "Coyoacán means place of coyotes. Look at the fountain."],
        ["Aquí cerca está la Casa Azul de Frida Kahlo.", "Frida Kahlo's Blue House is near here."],
        ["Pruebe el café de olla. Lleva canela y piloncillo.", "Try café de olla. It has cinnamon and raw cane sugar."]
      ] } },
    { id: "kid-dog", zone: "market", name: ["Ximena", "Ximena"],
      look: { g: "f", age: "teen", skin: "s3", hair: "braids", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#ffd60a", apron: null, extra: "none" },
      lines: { chat: [
        ["¡Hola! Él es Chocolate, mi perro. ¡No muerde!", "Hi! This is Chocolate, my dog. He doesn't bite!"],
        ["¿Quieres acariciarlo? Le gusta que le rasquen las orejas.", "Want to pet him? He likes ear scratches."],
        ["Los domingos venimos por churros. ¡Son mis favoritos!", "On Sundays we come for churros. They're my favorite!"],
        ["¿Cómo te llamas? Yo me llamo Ximena, con equis.", "What's your name? My name is Ximena, with an X."],
        ["En el mercado hay tostadas gigantes. ¡Pruébalas!", "In the market there are giant tostadas. Try them!"],
        ["¡Siéntate! ¡Muy bien, Chocolate! Toma tu premio.", "Sit! Good boy, Chocolate! Here's your treat."]
      ] } },

    // town
    { id: "guide", zone: "town", name: ["Mariana", "Mariana"],
      look: { g: "f", age: "adult", skin: "s3", hair: "ponytail", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#2a9d8f", apron: null, extra: "scarf" },
      lines: { chat: [
        ["¡Bienvenidos al Zócalo, una de las plazas más grandes del mundo!", "Welcome to the Zócalo, one of the biggest squares in the world!"],
        ["Aquí estaba Tenochtitlan, la capital de los mexicas.", "Tenochtitlan, the capital of the Mexica (Aztecs), stood right here."],
        ["El Templo Mayor está ahí, junto a la Catedral.", "The Templo Mayor is over there, next to the Cathedral."],
        ["La Catedral tardó casi doscientos cincuenta años en terminarse.", "The Cathedral took almost two hundred fifty years to finish."],
        ["La ciudad está sobre un lago. Por eso algunos edificios se hunden.", "The city sits on a lake. That's why some buildings are sinking."],
        ["¿Perdido? La estación del metro Zócalo está ahí enfrente.", "Lost? The Zócalo metro station is right over there."],
        ["Cada mañana suben la bandera gigante. ¡Es enorme!", "Every morning they raise the giant flag. It's huge!"]
      ] } },
    { id: "dancer", zone: "town", name: ["Tonatiuh", "Tonatiuh"],
      look: { g: "m", age: "adult", skin: "s5", hair: "long", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#b5651d", apron: null, extra: "necklace" },
      lines: { chat: [
        ["Bailamos aquí todos los días, con tambores y caracoles.", "We dance here every day, with drums and conch shells."],
        ["El caracol suena así: ¡uuuuh! Llama a los cuatro vientos.", "The conch sounds like this: oooooh! It calls the four winds."],
        ["Mis cascabeles son de semillas. Se llaman ayoyotes.", "My rattles are made of seeds. They're called ayoyotes."],
        ["Hablo un poco de náhuatl. Niltze quiere decir hola.", "I speak a little Nahuatl. Niltze means hello."],
        ["Chocolate, tomate y aguacate son palabras del náhuatl.", "Chocolate, tomato and avocado are words from Nahuatl."],
        ["El humo es copal, una resina de árbol. Huele rico, ¿verdad?", "The smoke is copal, a tree resin. Smells nice, right?"]
      ] } },

    // nature
    { id: "ranger", zone: "nature", name: ["Don Efraín", "Don Efraín"],
      look: { g: "m", age: "adult", skin: "s4", hair: "short", hairColor: "black", beard: "mustache", hat: "cap", glasses: false, shirt: "#556b2f", apron: null, extra: "none" },
      lines: { chat: [
        ["Buenos días. Por favor, no se suba a las zonas cerradas.", "Good morning. Please don't climb in the closed areas."],
        ["Tome agua. Aquí el sol está muy fuerte.", "Drink water. The sun is very strong here."],
        ["Esa planta es un maguey. De ahí sale el pulque.", "That plant is a maguey. Pulque comes from it."],
        ["En el valle hay pedacitos de obsidiana por todos lados.", "In the valley there are bits of obsidian everywhere."],
        ["La Calzada de los Muertos mide más de dos kilómetros.", "The Avenue of the Dead is more than two kilometers long."],
        ["Cuidado con el nopal. Las espinas son chiquitas, pero duelen.", "Careful with the prickly pear cactus. The spines are tiny, but they hurt."],
        ["El jaguar era sagrado aquí. Hay jaguares pintados en los muros.", "The jaguar was sacred here. There are jaguars painted on the walls."]
      ] } },
    { id: "balloon", zone: "nature", name: ["Andrea", "Andrea"],
      look: { g: "f", age: "adult", skin: "s2", hair: "ponytail", hairColor: "brown", beard: "none", hat: "cap", glasses: true, shirt: "#e63946", apron: null, extra: "none" },
      lines: { chat: [
        ["¡Buenos días! Salimos en globo a las seis de la mañana.", "Good morning! We take off in the balloon at six in the morning."],
        ["Desde arriba se ven las dos pirámides, la del Sol y la de la Luna.", "From above you can see both pyramids, the Sun and the Moon."],
        ["El viento decide a dónde vamos. Yo nomás manejo el fuego.", "The wind decides where we go. I just handle the fire."],
        ["¿Te dan miedo las alturas? Allá arriba todo es muy tranquilo.", "Are you afraid of heights? Up there everything is very calm."],
        ["Hoy el cielo está despejado. ¡Hasta se ven los volcanes!", "The sky is clear today. You can even see the volcanoes!"],
        ["Al aterrizar, desayunamos chilaquiles. ¡Es tradición!", "After landing, we have chilaquiles for breakfast. It's tradition!"]
      ] } },

    // beach
    { id: "lifeguard", zone: "beach", name: ["Iván", "Iván"],
      look: { g: "m", age: "adult", skin: "s4", hair: "buzz", hairColor: "black", beard: "none", hat: "cap", glasses: false, shirt: "#e63946", apron: null, extra: "none" },
      lines: { chat: [
        ["¡Hola! No te metas donde está la bandera roja.", "Hi! Don't go in where the red flag is."],
        ["Zicatela es para surfistas expertos. Las olas son muy fuertes.", "Zicatela is for expert surfers. The waves are very strong."],
        ["Para nadar, mejor Playa Manzanillo o Puerto Angelito. Son tranquilas.", "For swimming, Manzanillo or Puerto Angelito beach is better. They're calm."],
        ["Si te jala la corriente, nada de lado, no contra ella.", "If the current pulls you, swim sideways, not against it."],
        ["Ponte bloqueador cada dos horas, ¿eh?", "Put on sunscreen every two hours, okay?"],
        ["¿Ves los delfines allá? A veces pasan en la mañana.", "See the dolphins over there? Sometimes they pass by in the morning."]
      ] } },
    { id: "surfer", zone: "beach", name: ["Itzel", "Itzel"],
      look: { g: "f", age: "teen", skin: "s4", hair: "wavy", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#06d6a0", apron: null, extra: "necklace" },
      lines: { chat: [
        ["¡Qué onda! ¿Viste esa ola? ¡Estuvo increíble!", "What's up! Did you see that wave? It was amazing!"],
        ["Surfeo desde los ocho años. Mi papá me enseñó.", "I've surfed since I was eight. My dad taught me."],
        ["Aquí vienen surfistas de todo el mundo.", "Surfers come here from all over the world."],
        ["Al atardecer el cielo se pone naranja y rosa. ¡Hermoso!", "At sunset the sky turns orange and pink. Beautiful!"],
        ["Ayer encontré un dólar de arena. ¡Estaba completito!", "Yesterday I found a sand dollar. It was totally whole!"],
        ["¿Quieres aprender? Primero, a remar. Luego, a pararte.", "Want to learn? First, paddle. Then, stand up."]
      ] } }
  ]
};
