// levels-more-es.js — 8 more levels at the TOP of the Spanish course (Daniel 2026-12-21: "let's write more levels"):
// the subjunctive in more places, the past subjunctive, the pluperfect, "would have", relative clauses, reported speech, se, and connectors. Each level has an A part, a B part (mixing in earlier topics) and a C part (more forms).
//
// ⚠️ Written by Claude's writers. Nobody has checked these lists yet.
//
// The same plain text as levels-en.js and levels-more-he.js (see there for how a level and a line look).
// It loads after levels-more-he.js (readMoreLevels) and before words.js, and adds its levels after the
// course's own: LEVELS_ES, LEVEL_B_ES, LEVEL_C_ES, CHECKPOINTS_ES.
(function addMoreSpanish() {
  const more = readMoreLevels(String.raw`
=== es-subj-more | More subjunctive: until, without, even if | Más subjuntivo: hasta que, sin que, aunque
--- A
// --- irregular and spelling-change forms ---
that I give (subjunctive) = que dé | que doy | que dea | que des # dar
that there is (subjunctive) = que haya | que hay | que haiga | que habrá # haber
that you (informal) know someone (subjunctive) = que conozcas a alguien | que conoces a alguien | que conozas a alguien | que conozca a alguien # conocer
that she says (subjunctive) = que diga | que dice | que dija | que digas # decir
that we bring (subjunctive) = que traigamos | que traemos | que traigan | que trajamos # traer
that I sleep (subjunctive) = que duerma | que duermo | que dorma | que duermas # dormir
that we sleep (subjunctive) = que durmamos | que dormimos | que duermamos | que duerman # dormir
that they ask for (subjunctive) = que pidan | que piden | que pedan | que pida # pedir
that you (informal) look for (subjunctive) = que busques | que buscas | que busces | que busque # buscar
that he arrives (subjunctive) = que llegue | que llega | que llege | que llegues # llegar
that we start (subjunctive) = que empecemos | que empezamos | que empiecemos | que empezemos # empezar
that you (you all) play (subjunctive) = que jueguen | que juegan | que juegen | que jugan # jugar
that I choose (subjunctive) = que elija | que elijo | que eliga | que elijas # elegir
that you (formal) follow (subjunctive) = que siga | que sigue | que sega | que sigas # seguir
that she sees (subjunctive) = que vea | que ve | que veya | que veas # ver
that he has left (subjunctive) = que se haya ido | que se ha ido | que se hubiera ido | que se haya ida # irse
// --- I want to vs. I want you to ---
I want to go = Quiero ir | Quiero que vaya | Quiero que voy | Quiero vaya
I want you (informal) to go = Quiero que vayas | Quiero ir | Quiero que vas | Quiero que tú ir
She prefers to stay home = Prefiere quedarse en casa | Prefiere que se quede en casa | Prefiere quedarse a casa | Prefiere que quedarse en casa
She prefers that we stay home = Prefiere que nos quedemos en casa | Prefiere quedarnos en casa | Prefiere que nos quedamos en casa | Prefiere que se queden en casa
We need to talk = Necesitamos hablar | Necesitamos que hablemos | Necesitamos que hablamos | Necesitamos a hablar
I recommend that you (informal) rest = Te recomiendo que descanses | Te recomiendo que descansas | Te recomiendo descansas | Me recomiendo que descanses
I'm asking you (formal) to wait here = Le pido que espere aquí | Le pido que espera aquí | Te pido que esperes aquí | Le pido que esperara aquí
// --- feelings and doubt ---
I'm surprised that you (informal) don't know = Me sorprende que no sepas | Me sorprende que no sabes | Me sorprende que no sepa | Me sorprende no sepas
I'm afraid he'll get lost = Tengo miedo de que se pierda | Tengo miedo de que se pierde | Tengo miedo de que se perderá | Tengo miedo de que me pierda
I'm sorry you're (informal) sick = Lamento que estés enfermo | Lamento que estás enfermo | Lamento que seas enfermo | Lamento que esté enfermo
It's strange that she isn't here = Es raro que no esté aquí | Es raro que no está aquí | Es raro que no sea aquí | Es raro que no estés aquí
I don't think they're right = No creo que tengan razón | No creo que tienen razón | No creo que estén razón | No creo que sean razón
I doubt there's time = Dudo que haya tiempo | Dudo que hay tiempo | Dudo que haiga tiempo | Dudo que hayan tiempo
Hopefully there isn't much traffic = Ojalá no haya mucho tráfico | Ojalá no hay mucho tráfico | Ojalá no hayan mucho tráfico | Ojalá no habrá mucho tráfico
It's important that you (you all) are on time = Es importante que sean puntuales | Es importante que son puntuales | Es importante que estén puntuales | Es importante que seas puntual
I'm glad you (informal) have come = Me alegra que hayas venido | Me alegra que has venido | Me alegra que hayas vinido | Me alegra que haya venido
// --- until, without, after, even if ---
until you (informal) arrive = hasta que llegues | hasta que llegas | hasta llegues | hasta que llegarás
without anyone knowing = sin que nadie lo sepa | sin que nadie lo sabe | sin nadie lo sepa | sin que nadie sepa lo
even if it rains = aunque llueva | aunque llueve | aunque lloverá | aunque llovía
so that you (informal) know = para que sepas | para que sabes | para sepas | por que sepas
after we eat (future) = después de que comamos | después de que comemos | después de comamos | después de que comeremos
before it gets dark = antes de que oscurezca | antes de que oscurece | antes de oscurezca | antes que oscurecerá
// --- sentences ---
Wait here until I come back (informal) = Espera aquí hasta que vuelva | Espera aquí hasta que vuelvo | Espera aquí hasta que volveré | Espere aquí hasta que vuelva
We'll stay until the movie ends = Nos quedaremos hasta que termine la película | Nos quedaremos hasta que termina la película | Nos quedaremos hasta que terminará la película | Nos quedaremos hasta termine la película
I always wait until he calls me (habit) = Siempre espero hasta que me llama | Siempre espero hasta que me llame | Siempre espero hasta que me llamará | Siempre espero hasta que le llama
He always leaves without anyone seeing him = Siempre sale sin que nadie lo vea | Siempre sale sin que nadie lo ve | Siempre sale sin que nadie la vea | Siempre sale sin nadie lo vea
I can't go out without my mom knowing = No puedo salir sin que mi mamá lo sepa | No puedo salir sin que mi mamá lo sabe | No puedo salir sin mi mamá lo sepa | No puedo salir sin que mi mamá lo supo
Even if it's expensive, I'm going to buy it (the jacket) = Aunque sea cara, voy a comprarla | Aunque es cara, voy a comprarla | Aunque sea caro, voy a comprarla | Aunque sea cara, voy a comprarlo
Even if you (informal) don't believe it, it's true = Aunque no lo creas, es verdad | Aunque no lo crees, es verdad | Aunque no lo creas, está verdad | Aunque no lo creerás, es verdad
When I grow up, I want to be a doctor = Cuando sea grande, quiero ser médico | Cuando soy grande, quiero ser médico | Cuando seré grande, quiero ser médico | Cuando fui grande, quiero ser médico || Cuando sea grande, quiero ser médica | Cuando soy grande, quiero ser médica | Cuando seré grande, quiero ser médica | Cuando fui grande, quiero ser médica
Let me know when you (informal) finish = Avísame cuando termines | Avísame cuando terminas | Avísame cuando terminarás | Avíseme cuando termines
I don't know anyone who speaks Japanese = No conozco a nadie que hable japonés | No conozco a nadie que habla japonés | No conozco a nadie quien hable japonés | No conozco a alguien que hable japonés
There's nobody who can help me = No hay nadie que pueda ayudarme | No hay nadie que puede ayudarme | No hay nadie quien pueda ayudarme | No hay alguien que pueda ayudarme
I'm going to clean before my parents arrive = Voy a limpiar antes de que lleguen mis papás | Voy a limpiar antes de que llegan mis papás | Voy a limpiar antes de lleguen mis papás | Voy a limpiar antes de que llegarán mis papás
--- B
My mom wants me to call her when I get there = Mi mamá quiere que la llame cuando llegue | Mi mamá quiere que la llamo cuando llegue | Mi mamá quiere que la llame cuando llego | Mi mamá quiere que lo llame cuando llegue
Don't go out until you (informal) finish your homework = No salgas hasta que termines tu tarea | No sales hasta que termines tu tarea | No salgas hasta que terminas tu tarea | No salgas hasta que termines su tarea
I hope you (informal) like the gift = Espero que te guste el regalo | Espero que te gusta el regalo | Espero que te gustes el regalo | Espero que le guste el regalo
I hope you (you all) like the cookies = Espero que les gusten las galletas | Espero que les guste las galletas | Espero que les gustan las galletas | Espero que los gusten las galletas
It's better that you (informal) go to bed early tonight = Es mejor que te acuestes temprano esta noche | Es mejor que te acuestas temprano esta noche | Es mejor que te acostes temprano esta noche | Es mejor que se acueste temprano esta noche
Give it to me before he sees it (the letter, tú) = Dámela antes de que la vea | Dámela antes de que la ve | Dámelo antes de que lo vea | Démela antes de que la vea
I'll give it to you (informal) when you need it (the money) = Te lo daré cuando lo necesites | Te lo daré cuando lo necesitas | Te la daré cuando la necesites | Te lo daré cuando lo necesitarás
Yesterday I waited until he called me = Ayer esperé hasta que me llamó | Ayer esperé hasta que me llame | Ayer esperé hasta que me llamaba | Ayer esperé hasta que me llamará
Even if you (informal) don't like them, eat your vegetables = Aunque no te gusten, cómete las verduras | Aunque no te gustan, cómete las verduras | Aunque no le gusten, cómete las verduras | Aunque no te gusten, cómase las verduras
I don't think they're sleeping yet = No creo que estén durmiendo todavía | No creo que están durmiendo todavía | No creo que estén dormiendo todavía | No creo que sean durmiendo todavía
I doubt that he's taller than his brother = Dudo que sea más alto que su hermano | Dudo que es más alto que su hermano | Dudo que sea más alto de su hermano | Dudo que sea más alto como su hermano
Tell your sister to wake up (informal) = Dile a tu hermana que se despierte | Dile a tu hermana que se despierta | Dile a tu hermana que despiértate | Dile a tu hermana se despierte
My friends want me to go with them to the concert = Mis amigos quieren que vaya con ellos al concierto | Mis amigos quieren que voy con ellos al concierto | Mis amigos quieren ir con ellos al concierto | Mis amigos quieren que vaya con ellos a el concierto
The doctor recommends that I sleep eight hours = El médico me recomienda que duerma ocho horas | El médico me recomienda que duermo ocho horas | El médico me recomienda que dorma ocho horas | El médico le recomienda que duerma ocho horas
I'm glad you (you all) are having fun = Me alegra que se estén divirtiendo | Me alegra que se están divirtiendo | Me alegra que se estén divertiendo | Me alegra que te estés divirtiendo
It's possible that she already left = Es posible que ya se haya ido | Es posible que ya se ha ido | Es posible que ya se haya ida | Es posible que ya se haya yendo
I hope you (informal) slept well = Espero que hayas dormido bien | Espero que has dormido bien | Espero que hayas dormida bien | Espero que hayas durmido bien
Hopefully they've arrived = Ojalá hayan llegado | Ojalá han llegado | Ojalá hayan llegados | Ojalá haya llegado
We danced until the party ended = Bailamos hasta que terminó la fiesta | Bailamos hasta que termine la fiesta | Bailamos hasta que terminaba la fiesta | Bailamos hasta que terminará la fiesta
When I have a car, I'll take you (informal) to school = Cuando tenga carro, te llevaré a la escuela | Cuando tengo carro, te llevaré a la escuela | Cuando tendré carro, te llevaré a la escuela | Cuando tenga carro, te llevaría a la escuela
When I had a car, I used to take you (informal) to school = Cuando tenía carro, te llevaba a la escuela | Cuando tenga carro, te llevaba a la escuela | Cuando tenía carro, te llevaré a la escuela | Cuando tenía carro, te llevabas a la escuela
Don't tell him anything until I arrive (informal) = No le digas nada hasta que yo llegue | No le dices nada hasta que yo llegue | No le digas nada hasta que yo llego | No lo digas nada hasta que yo llegue
I don't like it when you (informal) yell at me = No me gusta que me grites | No me gusta que me gritas | No me gusta que te grites | No me gusta cuando me grites
My brother hates it when I use his computer = Mi hermano odia que use su computadora | Mi hermano odia que uso su computadora | Mi hermano odia que usa su computadora | Mi hermano odia usar su computadora
Sit wherever you want (formal) = Siéntese donde quiera | Siéntese donde quiere | Siéntate donde quieras | Siéntese donde quiero
Do whatever you (informal) want = Haz lo que quieras | Haz lo que quieres | Haga lo que quiera | Haz que quieras
I'm going to lend you (informal) my bike so you don't have to walk = Te voy a prestar mi bici para que no tengas que caminar | Te voy a prestar mi bici para que no tienes que caminar | Te voy a prestar mi bici para no tengas que caminar | Te voy a prestar mi bici por que no tengas que caminar
The teacher (f.) speaks slowly so that we understand her = La maestra habla despacio para que la entendamos | La maestra habla despacio para que la entendemos | La maestra habla despacio para que la entiendamos | La maestra habla despacio para que la entiendan
We're going to wait until it stops raining = Vamos a esperar hasta que deje de llover | Vamos a esperar hasta que deja de llover | Vamos a esperar hasta que dejará de llover | Vamos a esperar hasta deje de llover
I want you (you all) to sit down and be quiet = Quiero que se sienten y se callen | Quiero que se sientan y se callan | Quiero que se sienten y se callan | Quiero que te sientes y te calles
They want us to wear a uniform = Quieren que llevemos uniforme | Quieren que llevamos uniforme | Quieren llevar uniforme | Quieren que lleven uniforme
It's a shame that you (informal) can't come to my party = Es una lástima que no puedas venir a mi fiesta | Es una lástima que no puedes venir a mi fiesta | Es una lástima que no podas venir a mi fiesta | Es una lástima que no pueda venir a mi fiesta
I'm surprised he's still sleeping = Me sorprende que todavía esté durmiendo | Me sorprende que todavía está durmiendo | Me sorprende que todavía sea durmiendo | Me sorprende que todavía esté dormiendo
Call me when you (informal) get out of class, and I'll pick you up = Llámame cuando salgas de clase y te recojo | Llámame cuando sales de clase y te recojo | Llámame cuando saldrás de clase y te recojo | Llámeme cuando salgas de clase y te recojo
Even if they invite me, I'm not going to go = Aunque me inviten, no voy a ir | Aunque me invitan, no voy a ir | Aunque me inviten, no voy ir | Aunque me invitarán, no voy a ir
I'm not going to sleep until I finish this book = No voy a dormir hasta que termine este libro | No voy a dormir hasta que termino este libro | No voy a dormir hasta que terminaré este libro | No voy a dormir hasta termine este libro
My grandmother always wants us to eat more = Mi abuela siempre quiere que comamos más | Mi abuela siempre quiere que comemos más | Mi abuela siempre quiere comer más | Mi abuela siempre quiere que comiéramos más
I prefer that you (informal) not call me so late = Prefiero que no me llames tan tarde | Prefiero que no me llamas tan tarde | Prefiero no llamarme tan tarde | Prefiero que no me llame tan tarde
--- C
// --- dar ---
that you (informal) give (subjunctive) = que des | que das | que dieras | que dé # dar
that she gives (subjunctive) = que dé | que da | que dea | que den # dar
that we give (subjunctive) = que demos | que damos | que diéramos | que den # dar
that you (you all) give (subjunctive) = que den | que dan | que dean | que demos # dar
// --- haya + participle ---
that I have eaten (subjunctive) = que haya comido | que he comido | que hubiera comido | que haya comida # comer
that you (informal) have seen (subjunctive) = que hayas visto | que has visto | que hayas veído | que haya visto # ver
that he has arrived (subjunctive) = que haya llegado | que ha llegado | que haya llegada | que hayan llegado # llegar
that we have finished (subjunctive) = que hayamos terminado | que hemos terminado | que habemos terminado | que hayan terminado # terminar
that you (you all) have done (subjunctive) = que hayan hecho | que han hecho | que hayan hacido | que hayamos hecho # hacer
that they have said (subjunctive) = que hayan dicho | que han dicho | que hayan decido | que haya dicho # decir
// --- decir ---
that you (informal) say (subjunctive) = que digas | que dices | que dijas | que diga # decir
that you (formal) say (subjunctive) = que diga | que dice | que digas | que dija # decir
that we say (subjunctive) = que digamos | que decimos | que decamos | que digan # decir
that they say (subjunctive) = que digan | que dicen | que dijan | que diga # decir
// --- conocer, traer, poner, salir ---
that I know (a person) (subjunctive) = que conozca | que conozco | que conoza | que conozcas # conocer
that we know (a person) (subjunctive) = que conozcamos | que conocemos | que conozamos | que conozcan # conocer
that you (informal) bring (subjunctive) = que traigas | que traes | que trajas | que traiga # traer
that they bring (subjunctive) = que traigan | que traen | que trajan | que traiga # traer
that you (informal) put (subjunctive) = que pongas | que pones | que ponas | que ponga # poner
that we put (subjunctive) = que pongamos | que ponemos | que ponamos | que pongan # poner
that he goes out (subjunctive) = que salga | que sale | que sala | que salgas # salir
that you (you all) go out (subjunctive) = que salgan | que salen | que salan | que salgamos # salir
// --- ver, oír ---
that you (informal) see (subjunctive) = que veas | que ves | que veyas | que vea # ver
that we see (subjunctive) = que veamos | que vemos | que veyamos | que vean # ver
that you (formal) hear (subjunctive) = que oiga | que oye | que oya | que oigas # oír
that they hear (subjunctive) = que oigan | que oyen | que oyan | que oiga # oír
// --- stem-changing verbs: watch the nosotros form ---
that you (informal) sleep (subjunctive) = que duermas | que duermes | que dormas | que duerma # dormir
that they sleep (subjunctive) = que duerman | que duermen | que dorman | que durmamos # dormir
that I ask for (subjunctive) = que pida | que pido | que peda | que pidas # pedir
that we ask for (subjunctive) = que pidamos | que pedimos | que pedamos | que pidan # pedir
that I feel (subjunctive) = que me sienta | que me siento | que me senta | que te sientas # sentirse
that we feel (subjunctive) = que nos sintamos | que nos sentimos | que nos sentamos | que nos sientamos # sentirse
that you (informal) come back (subjunctive) = que vuelvas | que vuelves | que volvas | que vuelva # volver
that we come back (subjunctive) = que volvamos | que volvemos | que vuelvamos | que vuelvan # volver
that he thinks (subjunctive) = que piense | que piensa | que pense | que pienses # pensar
that we think (subjunctive) = que pensemos | que pensamos | que piensemos | que piensen # pensar
that she prefers (subjunctive) = que prefiera | que prefiere | que prefera | que prefieras # preferir
that we prefer (subjunctive) = que prefiramos | que preferimos | que prefieramos | que prefieran # preferir
// --- spelling changes: c to qu, g to gu, z to c ---
that I look for (subjunctive) = que busque | que busco | que busce | que busques # buscar
that we look for (subjunctive) = que busquemos | que buscamos | que buscemos | que busquen # buscar
that you (informal) arrive (subjunctive) = que llegues | que llegas | que lleges | que llegue # llegar
that we arrive (subjunctive) = que lleguemos | que llegamos | que llegemos | que lleguen # llegar
that I pay (subjunctive) = que pague | que pago | que page | que pagues # pagar
that they pay (subjunctive) = que paguen | que pagan | que pagen | que pague # pagar
that you (informal) start (subjunctive) = que empieces | que empiezas | que empiezes | que empiece # empezar
that they start (subjunctive) = que empiecen | que empiezan | que empiezen | que empiece # empezar
that he takes out (subjunctive) = que saque | que saca | que sace | que saques # sacar
that you (informal) play (an instrument, subjunctive) = que toques | que tocas | que toces | que toque # tocar
that I play (a sport, subjunctive) = que juegue | que juego | que juege | que juegues # jugar
that you (informal) choose (subjunctive) = que elijas | que eliges | que eligas | que elija # elegir
that we follow (subjunctive) = que sigamos | que seguimos | que segamos | que sigan # seguir
that you (formal) drive (subjunctive) = que conduzca | que conduce | que conduza | que conduzcas # conducir
// --- want to vs. want someone to ---
I want to sleep = Quiero dormir | Quiero que duerma | Quiero que duermo | Quiero durmiendo
I want you (informal) to sleep = Quiero que duermas | Quiero dormir | Quiero que duermes | Quiero que tú dormir
We want to help = Queremos ayudar | Queremos que ayudemos | Queremos que ayudamos | Queremos ayudando
We want them to help = Queremos que ayuden | Queremos ayudar | Queremos que ayudan | Queremos que ayudemos
He needs to rest = Necesita descansar | Necesita que descanse | Necesita que descansa | Necesita descansando
She needs me to drive = Necesita que yo maneje | Necesita manejar | Necesita que yo manejo | Necesita que yo maneja
They prefer to walk = Prefieren caminar | Prefieren que caminen | Prefieren que caminan | Prefieren caminando
They prefer that we walk = Prefieren que caminemos | Prefieren caminar | Prefieren que caminamos | Prefieren que caminen
// --- conjunctions with every person ---
until you (you all) arrive = hasta que lleguen | hasta que llegan | hasta lleguen | hasta que llegarán
until we finish = hasta que terminemos | hasta que terminamos | hasta terminemos | hasta que terminaremos
without you (informal) knowing = sin que lo sepas | sin que lo sabes | sin lo sepas | sin que lo sepa
without them seeing us = sin que nos vean | sin que nos ven | sin que los vean | sin nos vean
before you (formal) leave = antes de que se vaya | antes de que se va | antes de que te vayas | antes de se vaya
after they arrive (future) = después de que lleguen | después de que llegan | después de lleguen | después de que llegarán
so that you (you all) understand = para que entiendan | para que entienden | para que entendan | por que entiendan
when we are older (future) = cuando seamos mayores | cuando somos mayores | cuando seremos mayores | cuando fuimos mayores
even if they don't want to = aunque no quieran | aunque no quieren | aunque no querrán | aunque no quisieron
even if you (informal) don't like it = aunque no te guste | aunque no te gusta | aunque no te gustes | aunque no le guste
// --- questions and negatives ---
Do you (informal) want me to help you? = ¿Quieres que te ayude? | ¿Quieres que te ayudo? | ¿Quieres ayudarte? | ¿Quieres que me ayudes?
Do you (you all) want us to wait? = ¿Quieren que esperemos? | ¿Quieren que esperamos? | ¿Quieren esperar? | ¿Quieren que esperen?
Don't you (informal) want me to come? = ¿No quieres que venga? | ¿No quieres que vengo? | ¿No quieres venir? | ¿No quieres que vengas?
I don't want you (informal) to leave = No quiero que te vayas | No quiero que te vas | No quiero irme | No quiero que se vaya
I don't want them to know = No quiero que lo sepan | No quiero que lo saben | No quiero saberlo | No quiero que lo sepa
It's not necessary for you (you all) to come = No es necesario que vengan | No es necesario que vienen | No es necesario que vengas | No es necesario que vendrán
There's no one who knows the answer = No hay nadie que sepa la respuesta | No hay nadie que sabe la respuesta | No hay nadie quien sepa la respuesta | No hay alguien que sepa la respuesta
I don't think there's time = No creo que haya tiempo | No creo que hay tiempo | No creo que haiga tiempo | No creo que hayan tiempo
I think there's time = Creo que hay tiempo | Creo que haya tiempo | Creo que haiga tiempo | Creo que hayan tiempo


=== es-past-subj | The imperfect subjunctive: if I had, I wanted you to come | El imperfecto del subjuntivo: si tuviera, quería que vinieras
--- A
// --- regular forms ---
that I spoke (past subjunctive) = que hablara | que hablaba | que hablé | que hablaría # hablar
that you (informal) ate (past subjunctive) = que comieras | que comías | que comiste | que comerías # comer
that we lived (past subjunctive) = que viviéramos | que vivíamos | que viviríamos | que vivimos # vivir
that they danced (past subjunctive) = que bailaran | que bailaban | que bailaron | que bailarían # bailar
// --- irregular: from the preterite stem ---
that I had (past subjunctive) = que tuviera | que tenía | que teniera | que tendría # tener
that it was (ser, past subjunctive) = que fuera | que era | que sea | que sería # ser
that he did (past subjunctive) = que hiciera | que hacía | que haciera | que haría # hacer
that you (informal) could (past subjunctive) = que pudieras | que podías | que podieras | que podrías # poder
that we went (past subjunctive) = que fuéramos | que íbamos | que iríamos | que vayamos # ir
that they said (past subjunctive) = que dijeran | que decían | que dijieran | que dirían # decir
that she came (past subjunctive) = que viniera | que venía | que veniera | que vendría # venir
that I knew (past subjunctive) = que supiera | que sabía | que sabiera | que sabría # saber
that you (formal) were (estar, past subjunctive) = que estuviera | que estaba | que estara | que estaría # estar
that they put (past subjunctive) = que pusieran | que ponían | que ponieran | que pondrían # poner
that I wanted (past subjunctive) = que quisiera | que quería | que quiriera | que querría # querer
that we brought (past subjunctive) = que trajéramos | que traíamos | que trajiéramos | que traeríamos # traer
that he read (past subjunctive) = que leyera | que leía | que leiera | que leería # leer
that you (you all) slept (past subjunctive) = que durmieran | que dormían | que dormieran | que dormirían # dormir
that there was (past subjunctive) = que hubiera | que había | que habiera | que habría # haber
that I gave (past subjunctive) = que diera | que daba | que dara | que daría # dar
// --- I wanted you to..., she asked me to... ---
I wanted you (informal) to come = Quería que vinieras | Quería que vienes | Quería que vendrías | Quería venir
They wanted us to stay = Querían que nos quedáramos | Querían que nos quedábamos | Querían quedarse | Querían que se quedaran
She asked me to help her = Me pidió que la ayudara | Me pidió que la ayudaba | Me pidió que la ayudaría | Me pidió que lo ayudara
My parents told me to come home early = Mis papás me dijeron que volviera temprano a casa | Mis papás me dijeron que volvía temprano a casa | Mis papás me dijeron que volvería temprano a casa | Mis papás me dijeron que volvieran temprano a casa
The teacher (f.) wanted us to read the book = La maestra quería que leyéramos el libro | La maestra quería que leíamos el libro | La maestra quería que leeríamos el libro | La maestra quería que leyeran el libro
It was important that everyone came = Era importante que todos vinieran | Era importante que todos venían | Era importante que todos vendrían | Era importante que todos vinieron
I doubted that he knew = Dudaba que supiera | Dudaba que sabía | Dudaba que sabiera | Dudaba que sabría
// --- if I had..., I would... ---
If I had time, I would help you (informal) = Si tuviera tiempo, te ayudaría | Si tenía tiempo, te ayudaría | Si tendría tiempo, te ayudaría | Si tuviera tiempo, te ayudaré
If she knew the answer, she would tell us = Si supiera la respuesta, nos la diría | Si sabría la respuesta, nos la diría | Si sabía la respuesta, nos la diría | Si supiera la respuesta, nos la dirá
If we lived in Mexico, we would speak Spanish every day = Si viviéramos en México, hablaríamos español todos los días | Si viviríamos en México, hablaríamos español todos los días | Si vivíamos en México, hablaríamos español todos los días | Si viviéramos en México, hablaremos español todos los días
If it weren't so expensive, I would buy it (the bike) = Si no fuera tan cara, la compraría | Si no sería tan cara, la compraría | Si no fuera tan cara, lo compraría | Si no era tan cara, la compraría
What would you (informal) do if you were me? = ¿Qué harías si fueras yo? | ¿Qué harías si serías yo? | ¿Qué harás si fueras yo? | ¿Qué harías si eras yo?
If they came earlier, they would see the show = Si vinieran más temprano, verían el espectáculo | Si vendrían más temprano, verían el espectáculo | Si vinieran más temprano, verán el espectáculo | Si venirían más temprano, verían el espectáculo
I would go if you (informal) went with me = Iría si fueras conmigo | Iría si irías conmigo | Iré si fueras conmigo | Iría si fueras con mí
// --- I wish... ---
I wish I could fly = Ojalá pudiera volar | Ojalá puedo volar | Ojalá podría volar | Ojalá pudiera volando
I wish I had more time = Ojalá tuviera más tiempo | Ojalá tenía más tiempo | Ojalá tendría más tiempo | Ojalá tengo más tiempo
I wish you (informal) were here = Ojalá estuvieras aquí | Ojalá estabas aquí | Ojalá fueras aquí | Ojalá estarías aquí
I wish it were Friday = Ojalá fuera viernes | Ojalá sería viernes | Ojalá era viernes | Ojalá estuviera viernes
// --- as if ---
He talks as if he knew everything = Habla como si lo supiera todo | Habla como si lo sabe todo | Habla como si lo sabría todo | Habla como si lo sepa todo
She looks at me as if I were crazy = Me mira como si estuviera loco | Me mira como si estoy loco | Me mira como si esté loco | Me mira como si estaría loco || Me mira como si estuviera loca | Me mira como si estoy loca | Me mira como si esté loca | Me mira como si estaría loca
Act as if you didn't know anything (informal) = Actúa como si no supieras nada | Actúa como si no sabes nada | Actúa como si no sabrías nada | Actúe como si no supiera nada
You (you all) eat as if you were starving = Comen como si tuvieran mucha hambre | Comen como si tienen mucha hambre | Comen como si tendrían mucha hambre | Comen como si tuvieran mucho hambre
// --- more sentences ---
It was necessary for us to leave early = Era necesario que saliéramos temprano | Era necesario que salíamos temprano | Era necesario que saldríamos temprano | Era necesario que salieran temprano
I asked him to close the window = Le pedí que cerrara la ventana | Le pedí que cerraba la ventana | Le pedí que cerraría la ventana | Le pedí que cierrara la ventana
There was nobody who could help us = No había nadie que pudiera ayudarnos | No había nadie que podía ayudarnos | No había nadie quien pudiera ayudarnos | No había nadie que pudieron ayudarnos
I left the house without anyone seeing me = Salí de la casa sin que nadie me viera | Salí de la casa sin que nadie me vio | Salí de la casa sin que nadie me veía | Salí de la casa sin nadie me viera
I gave him money so that he could buy food = Le di dinero para que pudiera comprar comida | Le di dinero para que podía comprar comida | Le di dinero para que podría comprar comida | Le di dinero para pudiera comprar comida
My mom told me to wait until she arrived = Mi mamá me dijo que esperara hasta que llegara | Mi mamá me dijo que esperaba hasta que llegara | Mi mamá me dijo que esperara hasta que llegará | Mi mamá me dijo que esperaría hasta que llegara
--- B
If I were you, I wouldn't tell her anything = Si yo fuera tú, no le diría nada | Si yo sería tú, no le diría nada | Si yo fuera tú, no la diría nada | Si yo fuera tú, no le diré nada
My grandfather wanted me to learn to play the guitar = Mi abuelo quería que aprendiera a tocar la guitarra | Mi abuelo quería que aprendía a tocar la guitarra | Mi abuelo quería que aprendiera tocar la guitarra | Mi abuelo quería que aprendiera a jugar la guitarra
The coach asked us to run faster = El entrenador nos pidió que corriéramos más rápido | El entrenador nos pidió que corríamos más rápido | El entrenador nos pidió que corriéramos más rápida | El entrenador nos pidió que corrieran más rápido
If you (informal) went to bed earlier, you wouldn't be so tired = Si te acostaras más temprano, no estarías tan cansado | Si te acostarías más temprano, no estarías tan cansado | Si te acostaras más temprano, no serías tan cansado | Si te acostaras más temprano, no estarás tan cansado
If they liked soccer, they would come with us to the game = Si les gustara el fútbol, vendrían con nosotros al partido | Si les gustaría el fútbol, vendrían con nosotros al partido | Si los gustara el fútbol, vendrían con nosotros al partido | Si les gustara el fútbol, vendrán con nosotros al partido
I wish my brother didn't snore = Ojalá mi hermano no roncara | Ojalá mi hermano no roncaba | Ojalá mi hermano no roncaría | Ojalá mi hermano no ronca
She was talking to me as if we were best friends = Me estaba hablando como si fuéramos mejores amigos | Me estaba hablando como si éramos mejores amigos | Me estaba hablando como si seríamos mejores amigos | Me estaba hablando como si fuimos mejores amigos || Me estaba hablando como si fuéramos mejores amigas | Me estaba hablando como si éramos mejores amigas | Me estaba hablando como si seríamos mejores amigas | Me estaba hablando como si fuimos mejores amigas
I told you (informal) to call me when you arrived = Te dije que me llamaras cuando llegaras | Te dije que me llamabas cuando llegaras | Te dije que me llamaras cuando llegarías | Te dije que te llamaras cuando llegaras
We didn't want them to see us = No queríamos que nos vieran | No queríamos que nos veían | No queríamos que los vieran | No queríamos que nos verían
If I could, I would buy it for you (informal) (the car) = Si pudiera, te lo compraría | Si podría, te lo compraría | Si pudiera, te la compraría | Si pudiera, se lo compraría
The doctor told him to stop smoking = El médico le dijo que dejara de fumar | El médico le dijo que dejaba de fumar | El médico le dijo que dejara fumar | El médico lo dijo que dejara de fumar
I'd travel more if I spoke better Spanish = Viajaría más si hablara mejor español | Viajaría más si hablaría mejor español | Viajaré más si hablara mejor español | Viajaría más si hablaba mejor español
If it were sunny, we would go to the beach = Si hiciera sol, iríamos a la playa | Si haría sol, iríamos a la playa | Si estuviera sol, iríamos a la playa | Si hiciera sol, iremos a la playa
It would be better if you (you all) didn't use your phones in class = Sería mejor que no usaran sus celulares en clase | Sería mejor que no usan sus celulares en clase | Sería mejor que no usarían sus celulares en clase | Sería mejor que no usaras tus celulares en clase
When I was little, my mom didn't want me to eat candy = Cuando era pequeño, mi mamá no quería que comiera dulces | Cuando era pequeño, mi mamá no quería que comía dulces | Cuando era pequeño, mi mamá no quería que comiéramos dulces | Cuando sea pequeño, mi mamá no quería que comiera dulces || Cuando era pequeña, mi mamá no quería que comiera dulces | Cuando era pequeña, mi mamá no quería que comía dulces | Cuando era pequeña, mi mamá no quería que comiéramos dulces | Cuando sea pequeña, mi mamá no quería que comiera dulces
I wish I were taller = Ojalá fuera más alto | Ojalá era más alto | Ojalá sería más alto | Ojalá soy más alto || Ojalá fuera más alta | Ojalá era más alta | Ojalá sería más alta | Ojalá soy más alta
She explained it to us slowly so that we would understand = Nos lo explicó despacio para que lo entendiéramos | Nos lo explicó despacio para que lo entendíamos | Nos lo explicó despacio para que lo entenderíamos | Nos lo explicó despacio para que lo entendieran
They were dancing as if nobody were watching them = Estaban bailando como si nadie los estuviera mirando | Estaban bailando como si nadie los estaba mirando | Estaban bailando como si nadie los estaría mirando | Estaban bailando como si nadie los esté mirando
If you (informal) were hungry, why didn't you eat? = Si tenías hambre, ¿por qué no comiste? | Si tuvieras hambre, ¿por qué no comiste? | Si tendrías hambre, ¿por qué no comiste? | Si tenías hambre, ¿por qué no comistes?
My boss asked me to send him the report = Mi jefe me pidió que le mandara el informe | Mi jefe me pidió que le mandaba el informe | Mi jefe me pidió que lo mandara el informe | Mi jefe me pidió que le mandaría el informe
I wanted you (informal) to meet my parents = Quería que conocieras a mis papás | Quería que conocías a mis papás | Quería que conocieras mis papás | Quería que conocerías a mis papás
It was strange that he didn't call = Era raro que no llamara | Era raro que no llamó | Era raro que no llamaba | Era raro que no llamaría
If we had more money, we would buy a bigger house = Si tuviéramos más dinero, compraríamos una casa más grande | Si tendríamos más dinero, compraríamos una casa más grande | Si tuviéramos más dinero, compraremos una casa más grande | Si tuviéramos más dinero, compraríamos una casa más grandes
She told me not to worry = Me dijo que no me preocupara | Me dijo que no me preocupaba | Me dijo que no se preocupara | Me dijo que no me preocuparía
I'd be very happy if you (informal) came to my party = Estaría muy contento si vinieras a mi fiesta | Estaría muy contento si vendrías a mi fiesta | Sería muy contento si vinieras a mi fiesta | Estaría muy contento si venías a mi fiesta || Estaría muy contenta si vinieras a mi fiesta | Estaría muy contenta si vendrías a mi fiesta | Sería muy contenta si vinieras a mi fiesta | Estaría muy contenta si venías a mi fiesta
They asked us to bring something to drink = Nos pidieron que trajéramos algo de tomar | Nos pidieron que traíamos algo de tomar | Nos pidieron que trajiéramos algo de tomar | Nos pidieron que trajeran algo de tomar
Even if I had a million dollars, I wouldn't buy that car = Aunque tuviera un millón de dólares, no compraría ese carro | Aunque tenía un millón de dólares, no compraría ese carro | Aunque tendría un millón de dólares, no compraría ese carro | Aunque tuviera un millón de dólares, no compraré ese carro
If I were you (formal), I would rest = Si yo fuera usted, descansaría | Si yo sería usted, descansaría | Si yo era usted, descansaría | Si yo fuera usted, descansaré
What would you (you all) do if there were no internet? = ¿Qué harían si no hubiera internet? | ¿Qué harían si no habría internet? | ¿Qué harán si no hubiera internet? | ¿Qué harían si no hubieran internet?
I asked the waiter to bring me the check = Le pedí al mesero que me trajera la cuenta | Le pedí al mesero que me traía la cuenta | Le pedí al mesero que me trajiera la cuenta | Le pedí al mesero que le trajera la cuenta
If she weren't so busy, she would go out with us = Si no estuviera tan ocupada, saldría con nosotros | Si no estaba tan ocupada, saldría con nosotros | Si no estuviera tan ocupado, saldría con nosotros | Si no estaría tan ocupada, saldría con nosotros
I wish you (informal) wouldn't yell so much = Ojalá no gritaras tanto | Ojalá no gritarías tanto | Ojalá no gritabas tanto | Ojalá no gritaras tan mucho
He wanted me to lend him my bike = Quería que le prestara mi bicicleta | Quería que le prestaba mi bicicleta | Quería que me prestara mi bicicleta | Quería que lo prestara mi bicicleta
Turn down the music! It's as if we were at a concert (informal) = ¡Baja la música! Es como si estuviéramos en un concierto | ¡Baja la música! Es como si estábamos en un concierto | ¡Baje la música! Es como si estuviéramos en un concierto | ¡Baja la música! Es como si estaríamos en un concierto
If it didn't rain so much, I would like this city more = Si no lloviera tanto, me gustaría más esta ciudad | Si no llovería tanto, me gustaría más esta ciudad | Si no lloviera tanto, me gustaré más esta ciudad | Si no lloviera tanto, me gustarían más esta ciudad
They spoke to me as if I didn't understand Spanish = Me hablaban como si no entendiera español | Me hablaban como si no entendía español | Me hablaban como si no entendería español | Me hablaban como si no entiendiera español
I would get up earlier if I didn't go to bed so late = Me levantaría más temprano si no me acostara tan tarde | Me levantaría más temprano si no me acostaría tan tarde | Me levantaré más temprano si no me acostara tan tarde | Me levantaría más temprano si no me acostaba tan tarde
My teacher (f.) suggested that I read more = Mi maestra me sugirió que leyera más | Mi maestra me sugirió que leía más | Mi maestra me sugirió que leería más | Mi maestra me sugirió que leyiera más
--- C
// --- hablar, comer, vivir ---
that you (informal) spoke (past subjunctive) = que hablaras | que hablabas | que hablaste | que hablarías # hablar
that she spoke (past subjunctive) = que hablara | que hablaba | que habló | que hablaría # hablar
that we spoke (past subjunctive) = que habláramos | que hablábamos | que hablaríamos | que hablamos # hablar
that you (you all) spoke (past subjunctive) = que hablaran | que hablaban | que hablaron | que hablarían # hablar
that I ate (past subjunctive) = que comiera | que comía | que comí | que comería # comer
that he ate (past subjunctive) = que comiera | que comía | que comió | que comería # comer
that we ate (past subjunctive) = que comiéramos | que comíamos | que comeríamos | que comimos # comer
that they ate (past subjunctive) = que comieran | que comían | que comieron | que comerían # comer
that I lived (past subjunctive) = que viviera | que vivía | que viví | que viviría # vivir
that you (informal) lived (past subjunctive) = que vivieras | que vivías | que viviste | que vivirías # vivir
// --- tener ---
that you (informal) had (past subjunctive) = que tuvieras | que tenías | que tenieras | que tendrías # tener
that he had (past subjunctive) = que tuviera | que tenía | que teniera | que tendría # tener
that we had (past subjunctive) = que tuviéramos | que teníamos | que teniéramos | que tendríamos # tener
that they had (past subjunctive) = que tuvieran | que tenían | que tenieran | que tendrían # tener
// --- ser and ir: the same forms ---
that I was (ser, past subjunctive) = que fuera | que era | que fui | que sería # ser
that you (informal) were (ser, past subjunctive) = que fueras | que eras | que fuiste | que serías # ser
that we were (ser, past subjunctive) = que fuéramos | que éramos | que fuimos | que seríamos # ser
that they went (past subjunctive) = que fueran | que iban | que fueron | que irían # ir
// --- hacer ---
that I did (past subjunctive) = que hiciera | que hacía | que haciera | que haría # hacer
that you (informal) did (past subjunctive) = que hicieras | que hacías | que hacieras | que harías # hacer
that we did (past subjunctive) = que hiciéramos | que hacíamos | que haciéramos | que haríamos # hacer
that they did (past subjunctive) = que hicieran | que hacían | que hacieran | que harían # hacer
// --- poder ---
that I could (past subjunctive) = que pudiera | que podía | que podiera | que podría # poder
that you (formal) could (past subjunctive) = que pudiera | que podía | que pudieras | que podría # poder
that we could (past subjunctive) = que pudiéramos | que podíamos | que podiéramos | que podríamos # poder
that they could (past subjunctive) = que pudieran | que podían | que podieran | que podrían # poder
// --- decir, venir ---
that I said (past subjunctive) = que dijera | que decía | que dijiera | que diría # decir
that you (informal) said (past subjunctive) = que dijeras | que decías | que dijieras | que dirías # decir
that we said (past subjunctive) = que dijéramos | que decíamos | que dijiéramos | que diríamos # decir
that I came (past subjunctive) = que viniera | que venía | que veniera | que vendría # venir
that you (informal) came (past subjunctive) = que vinieras | que venías | que venieras | que vendrías # venir
that we came (past subjunctive) = que viniéramos | que veníamos | que veniéramos | que vendríamos # venir
that they came (past subjunctive) = que vinieran | que venían | que venieran | que vendrían # venir
// --- saber, estar ---
that you (informal) knew (past subjunctive) = que supieras | que sabías | que sabieras | que sabrías # saber
that we knew (past subjunctive) = que supiéramos | que sabíamos | que sabiéramos | que sabríamos # saber
that they knew (past subjunctive) = que supieran | que sabían | que sabieran | que sabrían # saber
that I was (estar, past subjunctive) = que estuviera | que estaba | que estara | que estaría # estar
that you (informal) were (estar, past subjunctive) = que estuvieras | que estabas | que estaras | que estarías # estar
that we were (estar, past subjunctive) = que estuviéramos | que estábamos | que estáramos | que estaríamos # estar
that they were (estar, past subjunctive) = que estuvieran | que estaban | que estaran | que estarían # estar
// --- poner, querer, traer, leer, oír ---
that I put (past subjunctive) = que pusiera | que ponía | que poniera | que pondría # poner
that we put (past subjunctive) = que pusiéramos | que poníamos | que poniéramos | que pondríamos # poner
that you (informal) wanted (past subjunctive) = que quisieras | que querías | que quirieras | que querrías # querer
that they wanted (past subjunctive) = que quisieran | que querían | que quirieran | que querrían # querer
that I brought (past subjunctive) = que trajera | que traía | que trajiera | que traería # traer
that they brought (past subjunctive) = que trajeran | que traían | que trajieran | que traerían # traer
that you (informal) read (past subjunctive) = que leyeras | que leías | que leieras | que leerías # leer
that I heard (past subjunctive) = que oyera | que oía | que oiera | que oiría # oír
// --- dormir, pedir, sentir, dar, ver ---
that I slept (past subjunctive) = que durmiera | que dormía | que dormiera | que dormiría # dormir
that you (informal) asked for (past subjunctive) = que pidieras | que pedías | que pedieras | que pedirías # pedir
that we asked for (past subjunctive) = que pidiéramos | que pedíamos | que pediéramos | que pediríamos # pedir
that she felt (past subjunctive) = que sintiera | que sentía | que sentiera | que sentiría # sentir
that you (informal) gave (past subjunctive) = que dieras | que dabas | que daras | que darías # dar
that we gave (past subjunctive) = que diéramos | que dábamos | que dáramos | que daríamos # dar
that he saw (past subjunctive) = que viera | que veía | que veyera | que vería # ver
that they saw (past subjunctive) = que vieran | que veían | que veyeran | que verían # ver
// --- if clauses with every person ---
If I were rich, I would travel = Si fuera rico, viajaría | Si sería rico, viajaría | Si era rico, viajaría | Si fuera rico, viajaré || Si fuera rica, viajaría | Si sería rica, viajaría | Si era rica, viajaría | Si fuera rica, viajaré
If you (informal) studied more, you would pass = Si estudiaras más, aprobarías | Si estudiarías más, aprobarías | Si estudiabas más, aprobarías | Si estudiaras más, aprobarás
If he had a car, he would drive to work = Si tuviera carro, manejaría al trabajo | Si tendría carro, manejaría al trabajo | Si tuviera carro, manejará al trabajo | Si tenía carro, manejaría al trabajo
If we knew the way, we would go alone = Si supiéramos el camino, iríamos solos | Si sabríamos el camino, iríamos solos | Si supiéramos el camino, iremos solos | Si sabíamos el camino, iríamos solos || Si supiéramos el camino, iríamos solas | Si sabríamos el camino, iríamos solas | Si supiéramos el camino, iremos solas | Si sabíamos el camino, iríamos solas
If you (you all) came, we would be happy = Si vinieran, estaríamos contentos | Si vendrían, estaríamos contentos | Si vinieran, estaremos contentos | Si venían, estaríamos contentos || Si vinieran, estaríamos contentas | Si vendrían, estaríamos contentas | Si vinieran, estaremos contentas | Si venían, estaríamos contentas
If they could, they would help = Si pudieran, ayudarían | Si podrían, ayudarían | Si pudieran, ayudarán | Si podían, ayudarían
If it were cheaper, I would buy it (the phone) = Si fuera más barato, lo compraría | Si sería más barato, lo compraría | Si fuera más barato, la compraría | Si fuera más barato, lo compraré
If you (formal) needed help, would you call me? = Si necesitara ayuda, ¿me llamaría? | Si necesitaría ayuda, ¿me llamaría? | Si necesitaras ayuda, ¿me llamarías? | Si necesitara ayuda, ¿me llamará?
If there were more time, we would play another game = Si hubiera más tiempo, jugaríamos otro partido | Si habría más tiempo, jugaríamos otro partido | Si hubieran más tiempo, jugaríamos otro partido | Si hubiera más tiempo, jugaremos otro partido
If she didn't work so much, she would sleep better = Si no trabajara tanto, dormiría mejor | Si no trabajaría tanto, dormiría mejor | Si no trabajara tanto, dormirá mejor | Si no trabajara tanto, durmiría mejor
// --- I wish... with every person ---
I wish you (informal) could come = Ojalá pudieras venir | Ojalá podrías venir | Ojalá podías venir | Ojalá pudiera venir
I wish he were here = Ojalá estuviera aquí | Ojalá estaría aquí | Ojalá estaba aquí | Ojalá fuera aquí
I wish we had a dog = Ojalá tuviéramos un perro | Ojalá tendríamos un perro | Ojalá teníamos un perro | Ojalá tuvieran un perro
I wish they lived closer = Ojalá vivieran más cerca | Ojalá vivirían más cerca | Ojalá vivían más cerca | Ojalá viviéramos más cerca
I wish I knew how to dance = Ojalá supiera bailar | Ojalá sabría bailar | Ojalá sabía bailar | Ojalá supieras bailar
I wish you (you all) didn't have to leave = Ojalá no tuvieran que irse | Ojalá no tendrían que irse | Ojalá no tenían que irse | Ojalá no tuvieran que irnos
// --- as if, negatives, questions ---
He acts as if he were the boss = Actúa como si fuera el jefe | Actúa como si es el jefe | Actúa como si sería el jefe | Actúa como si sea el jefe
They spend money as if they were rich = Gastan dinero como si fueran ricos | Gastan dinero como si son ricos | Gastan dinero como si serían ricos | Gastan dinero como si fueron ricos
I didn't want you (informal) to cry = No quería que lloraras | No quería que llorabas | No quería que llorarías | No quería llorar
She didn't ask us to wait = No nos pidió que esperáramos | No nos pidió que esperábamos | No nos pidió que esperaríamos | No los pidió que esperáramos
What would you (informal) say if he called you? = ¿Qué dirías si te llamara? | ¿Qué dirías si te llamaría? | ¿Qué dirás si te llamara? | ¿Qué decirías si te llamara?
Would you (you all) come if we invited you? = ¿Vendrían si los invitáramos? | ¿Vendrían si los invitaríamos? | ¿Vendrán si los invitáramos? | ¿Vendrían si los invitábamos?


=== es-pluperfect | Had done and will have done: había comido, habré terminado | El pluscuamperfecto y el futuro perfecto: había comido, habré terminado
--- A
// --- had done: haber in the imperfect + participle ---
I had eaten = había comido | he comido | habría comido | había comida # comer
you (informal) had spoken = habías hablado | has hablado | había hablado | habrías hablado # hablar
she had gone out = había salido | ha salido | habría salido | había salida # salir
we had lived = habíamos vivido | hemos vivido | habíamos vivo | habríamos vivido # vivir
they had arrived = habían llegado | han llegado | había llegado | habían llegados # llegar
you (you all) had played = habían jugado | han jugado | habíamos jugado | habrían jugado # jugar
// --- irregular participles ---
I had done = había hecho | había hacido | había hecha | he hecho # hacer
he had said = había dicho | había decido | había dichado | ha dicho # decir
we had seen = habíamos visto | habíamos veído | habíamos vido | hemos visto # ver
you (informal) had put = habías puesto | habías ponido | habías puesta | has puesto # poner
they had written = habían escrito | habían escribido | habían escrita | han escrito # escribir
she had returned = había vuelto | había volvido | había vuelta | ha vuelto # volver
you (formal) had opened = había abierto | había abrido | habías abierto | había abierta # abrir
I had broken = había roto | había rompido | había rota | he roto # romper
he had died = había muerto | había morido | había muerta | ha muerto # morir
they had discovered = habían descubierto | habían descubrido | habían descubierta | han descubierto # descubrir
it had been (ser) = había sido | había seído | había estado | ha sido # ser
there had been = había habido | habían habido | había sido | ha habido # haber
// --- will have done: haber in the future + participle ---
I will have finished = habré terminado | habría terminado | había terminado | he terminado # terminar
you (informal) will have eaten = habrás comido | habrías comido | habías comido | habrá comido # comer
she will have left = se habrá ido | se habría ido | se había ido | se habrá ida # irse
we will have done = habremos hecho | habríamos hecho | habremos hacido | habíamos hecho # hacer
they will have seen = habrán visto | habrían visto | habrán veído | habían visto # ver
you (you all) will have written = habrán escrito | habrían escrito | habrán escribido | habremos escrito # escribir
// --- already ... when ---
When I arrived, the movie had already started = Cuando llegué, la película ya había empezado | Cuando llegué, la película ya ha empezado | Cuando llegué, la película ya había empezada | Cuando llegué, la película ya habrá empezado
When we got to the station, the train had already left = Cuando llegamos a la estación, el tren ya había salido | Cuando llegamos a la estación, el tren ya ha salido | Cuando llegamos a la estación, el tren ya había salida | Cuando llegamos a la estación, el tren ya habrá salido
I had never seen snow before = Nunca había visto nieve antes | Nunca he visto nieve antes | Nunca había veído nieve antes | Nunca habría visto nieve antes
She said she had lost her keys = Dijo que había perdido sus llaves | Dijo que había perdida sus llaves | Dijo que habría perdido sus llaves | Dijo que había perdido mis llaves
They had already eaten when we arrived = Ya habían comido cuando llegamos | Ya han comido cuando llegamos | Ya habían comido cuando llegaremos | Ya habían comidos cuando llegamos
I had already finished my homework when my friends called me = Ya había terminado mi tarea cuando me llamaron mis amigos | Ya he terminado mi tarea cuando me llamaron mis amigos | Ya había terminada mi tarea cuando me llamaron mis amigos | Ya había terminado mi tarea cuando me llamarán mis amigos
Had you (informal) been to Spain before that trip? = ¿Habías estado en España antes de ese viaje? | ¿Has estado en España antes de ese viaje? | ¿Habías sido en España antes de ese viaje? | ¿Habrías estado en España antes de ese viaje?
The store had closed = La tienda había cerrado | La tienda había cerrada | La tienda ha cerrado | La tienda había cerrando
When she called, I had already fallen asleep = Cuando ella llamó, yo ya me había dormido | Cuando ella llamó, yo ya me he dormido | Cuando ella llamó, yo ya había me dormido | Cuando ella llamó, yo ya me habré dormido
My dad had put the keys on the table = Mi papá había puesto las llaves en la mesa | Mi papá había ponido las llaves en la mesa | Mi papá había puestas las llaves en la mesa | Mi papá ha puesto las llaves en la mesa
Somebody had broken the window = Alguien había roto la ventana | Alguien había rompido la ventana | Alguien había rota la ventana | Alguien ha roto la ventana
We had never said that = Nunca habíamos dicho eso | Nunca habíamos decido eso | Nunca hemos dicho eso | Nunca habíamos dicho esa
When I got home, my brother had opened all the presents = Cuando llegué a casa, mi hermano había abierto todos los regalos | Cuando llegué a casa, mi hermano había abrido todos los regalos | Cuando llegué a casa, mi hermano había abiertos todos los regalos | Cuando llegué a casa, mi hermano ha abierto todos los regalos
The kids had seen the movie three times = Los niños habían visto la película tres veces | Los niños habían veído la película tres veces | Los niños había visto la película tres veces | Los niños han visto la película tres veces
I had written him a letter, but he never answered = Le había escrito una carta, pero nunca contestó | Le había escribido una carta, pero nunca contestó | La había escrito una carta, pero nunca contestó | Le había escrita una carta, pero nunca contestó
They had come back from their trip the day before = Habían vuelto de su viaje el día anterior | Habían volvido de su viaje el día anterior | Han vuelto de su viaje el día anterior | Habían vueltos de su viaje el día anterior
The plant had died because nobody watered it = La planta había muerto porque nadie la regaba | La planta había morido porque nadie la regaba | La planta había muerta porque nadie la regaba | La planta había muerto porque nadie lo regaba
// --- will have done: sentences ---
By tomorrow I will have finished the project = Para mañana habré terminado el proyecto | Para mañana habría terminado el proyecto | Por mañana habré terminado el proyecto | Para mañana he terminado el proyecto
By June we will have saved enough money = Para junio habremos ahorrado suficiente dinero | Para junio habríamos ahorrado suficiente dinero | Para junio habremos ahorrados suficiente dinero | Para junio hemos ahorrado suficiente dinero
In ten years they will have built a new school = En diez años habrán construido una nueva escuela | En diez años habrían construido una nueva escuela | En diez años habrán construyido una nueva escuela | En diez años habrán construida una nueva escuela
When you (informal) arrive, I will have made dinner = Cuando llegues, ya habré hecho la cena | Cuando llegas, ya habré hecho la cena | Cuando llegues, ya habría hecho la cena | Cuando llegues, ya habré hacido la cena
I will have read the book before the exam = Habré leído el libro antes del examen | Habría leído el libro antes del examen | Habré leyido el libro antes del examen | Habré leído el libro antes de el examen
By the time you (you all) wake up, we will have left = Cuando se despierten, ya nos habremos ido | Cuando se despiertan, ya nos habremos ido | Cuando se despierten, ya nos habríamos ido | Cuando se despierten, ya habremos nos ido
// --- will have: guessing about the past ---
I must have left them in the car (my keys, guess) = Las habré dejado en el carro | Los habré dejado en el carro | Las había dejado en el carro | Las habré dejadas en el carro
He's not here; he must have left already (guess) = No está; ya se habrá ido | No está; ya se había ido | No es; ya se habrá ido | No está; ya se habrá ida
I wonder if they've arrived yet = ¿Ya habrán llegado? | ¿Ya habían llegado? | ¿Ya habrán llegados? | ¿Ya habrá llegado?
--- B
When I woke up, my parents had already left for work = Cuando me desperté, mis papás ya se habían ido al trabajo | Cuando me desperté, mis papás ya habían se ido al trabajo | Cuando me desperté, mis papás ya se han ido al trabajo | Cuando me desperté, mis papás ya se habían idos al trabajo
I had never eaten anything so spicy = Nunca había comido nada tan picante | Nunca habría comido nada tan picante | Nunca había comida nada tan picante | Nunca había comido nada como picante
She was crying because someone had stolen her bike = Estaba llorando porque alguien le había robado la bicicleta | Estaba llorando porque alguien la había robado la bicicleta | Estaba llorando porque alguien le había robada la bicicleta | Estaba llorando porque alguien le habrá robado la bicicleta
The teacher (m.) asked us if we had done the homework = El maestro nos preguntó si habíamos hecho la tarea | El maestro nos preguntó si habíamos hacido la tarea | El maestro nos preguntó si habían hecho la tarea | El maestro nos preguntó que habíamos hecho la tarea
I didn't like the movie because I had already read the book = No me gustó la película porque ya había leído el libro | No me gusté la película porque ya había leído el libro | No me gustó la película porque ya había leyido el libro | No me gustó la película porque ya he leído el libro
By the time you (informal) get home, I'll have cleaned the kitchen = Cuando llegues a casa, ya habré limpiado la cocina | Cuando llegas a casa, ya habré limpiado la cocina | Cuando llegues a casa, ya habría limpiado la cocina | Cuando llegarás a casa, ya habré limpiado la cocina
Had you (informal) told him the truth? = ¿Le habías dicho la verdad? | ¿Lo habías dicho la verdad? | ¿Le habías decido la verdad? | ¿Le habrías dicho la verdad?
They had gotten up very early, so they were tired = Se habían levantado muy temprano, así que estaban cansados | Habían se levantado muy temprano, así que estaban cansados | Se habían levantado muy temprano, así que eran cansados | Se habían levantados muy temprano, así que estaban cansados
When we arrived, they were still eating; they hadn't finished = Cuando llegamos, todavía estaban comiendo; no habían terminado | Cuando llegamos, todavía comieron; no habían terminado | Cuando llegamos, todavía estaban comiendo; no han terminado | Cuando llegamos, todavía estaban comiendo; no habían terminados
I had already bought the tickets, so I gave them to my friends = Ya había comprado los boletos, así que se los di a mis amigos | Ya había comprado los boletos, así que les los di a mis amigos | Ya había comprado los boletos, así que se las di a mis amigos | Ya había comprado los boletos, así que se los dio a mis amigos
He was taller than I had imagined = Era más alto de lo que había imaginado | Era más alto que había imaginado | Era más alto de que había imaginado | Era más alto de lo que habré imaginado
Don't worry, by Friday I will have fixed your computer (informal) = No te preocupes, para el viernes habré arreglado tu computadora | No te preocupas, para el viernes habré arreglado tu computadora | No te preocupes, para el viernes habría arreglado tu computadora | No te preocupes, por el viernes habré arreglado tu computadora
When she called, I had just gotten out of the shower = Cuando llamó, acababa de salir de la ducha | Cuando llamó, acabé de salir de la ducha | Cuando llamó, acababa salir de la ducha | Cuando llamó, acababa de salido de la ducha
My grandmother had made a cake for us = Mi abuela nos había hecho un pastel | Mi abuela nos había hacido un pastel | Mi abuela los había hecho un pastel | Mi abuela nos había hecha un pastel
I didn't know you (informal) had moved = No sabía que te habías mudado | No sabía que habías te mudado | No sabía que te habías mudada | No sabía que te habrías mudado
They were happy because their team had won = Estaban contentos porque su equipo había ganado | Eran contentos porque su equipo había ganado | Estaban contentos porque su equipo había ganada | Estaban contentos porque su equipo habían ganado
By the end of the year, I will have learned a lot of Spanish = Para fin de año, habré aprendido mucho español | Para fin de año, habría aprendido mucho español | Para fin de año, habré aprendida mucho español | Por fin de año, habré aprendido mucho español
We got lost because we had never been to that city = Nos perdimos porque nunca habíamos estado en esa ciudad | Nos perdíamos porque nunca habíamos estado en esa ciudad | Nos perdimos porque nunca habíamos sido en esa ciudad | Nos perdimos porque nunca habíamos estados en esa ciudad
I couldn't call you (informal) because my phone had died = No pude llamarte porque mi celular se había descargado | No pude llamarte porque mi celular había descargado | No pude llamarte porque mi celular se ha descargado | No pude llamarte porque mi celular se había descargada
The kids had broken the window while playing soccer = Los niños habían roto la ventana jugando fútbol | Los niños habían rompido la ventana jugando fútbol | Los niños habían rota la ventana jugando fútbol | Los niños habían roto la ventana jugado fútbol
When I was a kid, I had never traveled by plane = Cuando era niño, nunca había viajado en avión | Cuando era niño, nunca he viajado en avión | Cuando era niño, nunca había viajada en avión | Cuando era niño, nunca había viajado por avión || Cuando era niña, nunca había viajado en avión | Cuando era niña, nunca he viajado en avión | Cuando era niña, nunca había viajada en avión | Cuando era niña, nunca había viajado por avión
Had they already gone to bed when you (informal) called? = ¿Ya se habían acostado cuando llamaste? | ¿Ya habían se acostado cuando llamaste? | ¿Ya se habían acostado cuando llamarás? | ¿Ya se han acostado cuando llamaste?
My sister was nervous because she had never sung in public = Mi hermana estaba nerviosa porque nunca había cantado en público | Mi hermana era nerviosa porque nunca había cantado en público | Mi hermana estaba nervioso porque nunca había cantado en público | Mi hermana estaba nerviosa porque nunca había cantada en público
When the police arrived, the thieves had already escaped = Cuando llegó la policía, los ladrones ya se habían escapado | Cuando llegó la policía, los ladrones ya se han escapado | Cuando llegó la policía, los ladrones ya habían se escapado | Cuando llegó la policía, los ladrones ya se habían escapados
I will have gotten home before ten = Habré llegado a casa antes de las diez | Habría llegado a casa antes de las diez | Habré llegada a casa antes de las diez | Habré llegado a casa antes que las diez
You (you all) will have finished before the bell rings = Habrán terminado antes de que suene el timbre | Habrán terminado antes de que suena el timbre | Habrían terminado antes de que suene el timbre | Habremos terminado antes de que suene el timbre
I hadn't seen her since we were kids = No la había visto desde que éramos niños | No le había visto desde que éramos niños | No la había veído desde que éramos niños | No la he visto desde que éramos niños || No la había visto desde que éramos niñas | No le había visto desde que éramos niñas | No la había veído desde que éramos niñas | No la he visto desde que éramos niñas
She had put on her coat and was waiting at the door = Se había puesto el abrigo y estaba esperando en la puerta | Se había ponido el abrigo y estaba esperando en la puerta | Había se puesto el abrigo y estaba esperando en la puerta | Se había puesto el abrigo y era esperando en la puerta
The concert had been better than the year before = El concierto había sido mejor que el año anterior | El concierto había sido mejor de el año anterior | El concierto había sido más mejor que el año anterior | El concierto había sido mejor como el año anterior
By the time I'm thirty, I'll have visited twenty countries = Cuando tenga treinta años, habré visitado veinte países | Cuando tengo treinta años, habré visitado veinte países | Cuando tenga treinta años, habría visitado veinte países | Cuando tendré treinta años, habré visitado veinte países
Had you (formal) ever worked in a restaurant before? = ¿Había trabajado alguna vez en un restaurante antes? | ¿Habías trabajado alguna vez en un restaurante antes? | ¿Había trabajada alguna vez en un restaurante antes? | ¿Habría trabajado alguna vez en un restaurante antes?
We had been waiting for an hour when the bus arrived = Habíamos estado esperando por una hora cuando llegó el autobús | Habíamos sido esperando por una hora cuando llegó el autobús | Hemos estado esperando por una hora cuando llegó el autobús | Habíamos estado esperado por una hora cuando llegó el autobús
I had told you (informal) not to touch it! = ¡Te había dicho que no lo tocaras! | ¡Te había dicho que no lo tocabas! | ¡Te había decido que no lo tocaras! | ¡Te había dicho que no lo tocarías!
My friends had already ordered when I got to the restaurant = Mis amigos ya habían pedido cuando llegué al restaurante | Mis amigos ya han pedido cuando llegué al restaurante | Mis amigos ya habían pidido cuando llegué al restaurante | Mis amigos ya habían pedido cuando llegué a el restaurante
Will you (informal) have finished your homework by dinner? = ¿Habrás terminado tu tarea para la cena? | ¿Habrías terminado tu tarea para la cena? | ¿Habrás terminada tu tarea para la cena? | ¿Habrás terminado tu tarea por la cena?
They had forgotten my birthday, so I was a little sad = Habían olvidado mi cumpleaños, así que estaba un poco triste | Habían olvidado mi cumpleaños, así que era un poco triste | Han olvidado mi cumpleaños, así que estaba un poco triste | Habían olvidados mi cumpleaños, así que estaba un poco triste
Before that day, I had never felt so happy = Antes de ese día, nunca me había sentido tan feliz | Antes de ese día, nunca había me sentido tan feliz | Antes de ese día, nunca me había sentida tan feliz | Antes de ese día, nunca me había sentido tan felices
When I got to class, the test had already begun = Cuando llegué a clase, el examen ya había comenzado | Cuando llegué a clase, el examen ya ha comenzado | Cuando llegué a clase, el examen ya había comenzada | Cuando llegaré a clase, el examen ya había comenzado
--- C
// --- trabajar: every person ---
I had worked = había trabajado | he trabajado | habría trabajado | había trabajada # trabajar
you (informal) had worked = habías trabajado | has trabajado | habrías trabajado | había trabajado # trabajar
she had worked = había trabajado | ha trabajado | habría trabajado | habían trabajado # trabajar
we had worked = habíamos trabajado | hemos trabajado | habríamos trabajado | habíamos trabajados # trabajar
you (you all) had worked = habían trabajado | han trabajado | habrían trabajado | habíamos trabajado # trabajar
they had worked = habían trabajado | han trabajado | habrían trabajado | había trabajado # trabajar
// --- aprender, salir ---
I had learned = había aprendido | he aprendido | había aprendida | habría aprendido # aprender
you (informal) had learned = habías aprendido | has aprendido | habías aprendida | habrías aprendido # aprender
we had learned = habíamos aprendido | hemos aprendido | habíamos aprendidos | habríamos aprendido # aprender
they had learned = habían aprendido | han aprendido | había aprendido | habrían aprendido # aprender
I had gone out = había salido | he salido | había salida | habría salido # salir
you (informal) had gone out = habías salido | has salido | habías salida | habrías salido # salir
they had gone out = habían salido | han salido | habían salidos | habrían salido # salir
// --- irregular participles in every person ---
you (informal) had done = habías hecho | habías hacido | has hecho | habías hecha # hacer
we had done = habíamos hecho | habíamos hacido | hemos hecho | habíamos hechos # hacer
they had done = habían hecho | habían hacido | han hecho | habían hechos # hacer
I had said = había dicho | había decido | he dicho | había dicha # decir
you (you all) had said = habían dicho | habían decido | han dicho | habían dichos # decir
you (informal) had seen = habías visto | habías veído | has visto | habías vista # ver
she had seen = había visto | había veído | ha visto | había vista # ver
I had put = había puesto | había ponido | he puesto | había puesta # poner
we had put = habíamos puesto | habíamos ponido | hemos puesto | habíamos puestos # poner
you (informal) had written = habías escrito | habías escribido | has escrito | habías escrita # escribir
he had written = había escrito | había escribido | ha escrito | había escrita # escribir
I had come back = había vuelto | había volvido | he vuelto | había vuelta # volver
we had come back = habíamos vuelto | habíamos volvido | hemos vuelto | habíamos vueltos # volver
they had opened = habían abierto | habían abrido | han abierto | habían abiertos # abrir
you (informal) had broken = habías roto | habías rompido | has roto | habías rota # romper
they had died = habían muerto | habían morido | han muerto | habían muertos # morir
he had solved = había resuelto | había resolvido | ha resuelto | había resuelta # resolver
we had returned (something) = habíamos devuelto | habíamos devolvido | hemos devuelto | habíamos devueltos # devolver
she had covered = había cubierto | había cubrido | ha cubierto | había cubierta # cubrir
you (formal) had undone = había deshecho | había deshacido | ha deshecho | había deshecha # deshacer
they had proposed = habían propuesto | habían proponido | han propuesto | habían propuestos # proponer
// --- reflexive verbs ---
I had gotten up = me había levantado | había me levantado | me he levantado | me había levantada # levantarse
you (informal) had gotten dressed = te habías vestido | habías te vestido | te has vestido | te habías vestida # vestirse
he had showered = se había bañado | había se bañado | se ha bañado | se había bañada # bañarse
we had gone to bed = nos habíamos acostado | habíamos nos acostado | nos hemos acostado | nos habíamos acostados # acostarse
they had left = se habían ido | habían se ido | se han ido | se habían idos # irse
// --- will have: every person ---
I will have arrived = habré llegado | habría llegado | había llegado | habré llegada # llegar
you (informal) will have finished = habrás terminado | habrías terminado | habías terminado | habrá terminado # terminar
he will have left = habrá salido | habría salido | había salido | habrá salida # salir
we will have eaten = habremos comido | habríamos comido | habíamos comido | habremos comidos # comer
you (you all) will have read = habrán leído | habrían leído | habían leído | habrán leyido # leer
they will have done = habrán hecho | habrían hecho | habían hecho | habrán hacido # hacer
you (formal) will have seen = habrá visto | habría visto | había visto | habrás visto # ver
we will have gotten up = nos habremos levantado | nos habríamos levantado | habremos nos levantado | nos habremos levantados # levantarse
you (informal) will have come back = habrás vuelto | habrás volvido | habrías vuelto | habías vuelto # volver
she will have said = habrá dicho | habrá decido | habría dicho | había dicho # decir
we will have written = habremos escrito | habremos escribido | habríamos escrito | habíamos escrito # escribir
they will have put = habrán puesto | habrán ponido | habrían puesto | habían puesto # poner
I will have opened = habré abierto | habré abrido | habría abierto | había abierto # abrir
// --- negatives ---
I hadn't eaten = no había comido | había no comido | no he comido | no habría comido # comer
we had never seen it (the city) = nunca la habíamos visto | nunca habíamos la visto | nunca la hemos visto | nunca lo habíamos visto # ver
they still hadn't arrived = todavía no habían llegado | todavía no han llegado | todavía habían no llegado | todavía no habían llegados # llegar
you (informal) hadn't said anything = no habías dicho nada | no habías dicho algo | no habías decido nada | no has dicho nada # decir
I won't have finished by then = no habré terminado para entonces | no habría terminado para entonces | habré no terminado para entonces | no habré terminado por entonces # terminar
// --- questions ---
Had you (informal) eaten before? = ¿Habías comido antes? | ¿Has comido antes? | ¿Habrías comido antes? | ¿Había comido antes?
Had they seen the ocean before? = ¿Habían visto el mar antes? | ¿Han visto el mar antes? | ¿Habían veído el mar antes? | ¿Había visto el mar antes?
Will she have arrived by now? (I wonder) = ¿Ya habrá llegado? | ¿Ya habría llegado? | ¿Ya había llegado? | ¿Ya habrá llegada?
What had happened? = ¿Qué había pasado? | ¿Qué ha pasado? | ¿Qué habría pasado? | ¿Qué habían pasado?
Where had you (you all) been? = ¿Dónde habían estado? | ¿Dónde han estado? | ¿Dónde habían sido? | ¿Dónde habíamos estado?
Hadn't you (you all) finished yet? = ¿Todavía no habían terminado? | ¿Todavía no han terminado? | ¿Todavía no habíamos terminado? | ¿Todavía no habían terminados?
Why had he left? = ¿Por qué se había ido? | ¿Porque se había ido? | ¿Por qué había se ido? | ¿Por qué se había ida?
We had already gone to bed = Ya nos habíamos acostado | Ya habíamos nos acostado | Ya nos hemos acostado | Ya nos habíamos acostados
Had you (informal) ever ridden a horse? = ¿Alguna vez habías montado a caballo? | ¿Alguna vez has montado a caballo? | ¿Alguna vez habías montada a caballo? | ¿Alguna vez habrías montado a caballo?
you (informal) had done it (the homework) = la habías hecho | lo habías hecho | habías la hecho | la habías hecha # hacer
// --- participles as adjectives: they agree ---
The doors were open = Las puertas estaban abiertas | Las puertas estaban abiertos | Las puertas estaban abierta | Las puertas habían abiertas
The window was broken = La ventana estaba rota | La ventana estaba roto | La ventana estaba rompida | La ventana era rota
The letters are written in Spanish = Las cartas están escritas en español | Las cartas están escritos en español | Las cartas están escribidas en español | Las cartas han escritas en español
The cookies were made by my grandmother = Las galletas fueron hechas por mi abuela | Las galletas fueron hechos por mi abuela | Las galletas fueron hacidas por mi abuela | Las galletas estaban hecho por mi abuela
The windows are closed = Las ventanas están cerradas | Las ventanas están cerrados | Las ventanas están cerrada | Las ventanas están cerrando
I was sitting by the window = Estaba sentado junto a la ventana | Estaba sentando junto a la ventana | Era sentado junto a la ventana | Había sentado junto a la ventana || Estaba sentada junto a la ventana | Estaba sentando junto a la ventana | Era sentada junto a la ventana | Había sentada junto a la ventana
We were very surprised = Estábamos muy sorprendidos | Éramos muy sorprendidos | Estábamos muy sorprendiendo | Habíamos muy sorprendidos || Estábamos muy sorprendidas | Éramos muy sorprendidas | Estábamos muy sorprendiendo | Habíamos muy sorprendidas
I was tired because I had worked all day = Estaba cansado porque había trabajado todo el día | Estaba cansado porque había trabajada todo el día | Era cansado porque había trabajado todo el día | Estaba cansado porque habría trabajado todo el día || Estaba cansada porque había trabajado todo el día | Estaba cansada porque había trabajada todo el día | Era cansada porque había trabajado todo el día | Estaba cansada porque habría trabajado todo el día
// --- with object pronouns ---
I had told him = le había dicho | lo había dicho | había le dicho | le había decido # decir
we had seen them (the boys) = los habíamos visto | les habíamos visto | habíamos los visto | las habíamos visto # ver
Had you (informal) bought it? (the shirt) = ¿La habías comprado? | ¿Lo habías comprado? | ¿Habías la comprado? | ¿La habías comprada?
They had given it to me (the book) = Me lo habían dado | Me la habían dado | Habían me lo dado | Me lo habían dados
I will have sent it to you (informal) (the message) = Te lo habré mandado | Te la habré mandado | Habré te lo mandado | Te lo habría mandado

=== es-would-have | Would have and if I had: habría ido, si hubiera sabido | El condicional perfecto y el pluscuamperfecto del subjuntivo: habría ido, si hubiera sabido
--- A
// --- would have done: haber in the conditional + participle ---
I would have gone = habría ido | habré ido | había ido | habría yendo # ir
you (informal) would have eaten = habrías comido | habrás comido | habías comido | habría comido # comer
she would have said = habría dicho | habrá dicho | había dicho | habría decido # decir
we would have done = habríamos hecho | habremos hecho | habíamos hecho | habríamos hacido # hacer
they would have come = habrían venido | habrán venido | habían venido | habrían vinido # venir
you (you all) would have seen = habrían visto | habrán visto | habían visto | habrían veído # ver
I would have bought = habría comprado | habré comprado | había comprado | habría comprada # comprar
// --- if I had done: hubiera + participle ---
if I had known = si hubiera sabido | si habría sabido | si había sabido | si hubiera sabiendo # saber
if you (informal) had come = si hubieras venido | si habrías venido | si habías venido | si hubiera venido # venir
if he had studied = si hubiera estudiado | si habría estudiado | si había estudiado | si hubieras estudiado # estudiar
if we had left earlier = si hubiéramos salido antes | si habríamos salido antes | si habíamos salido antes | si hubieran salido antes # salir
if they had called = si hubieran llamado | si habrían llamado | si habían llamado | si hubiéramos llamado # llamar
if you (formal) had told me = si me hubiera dicho | si me habría dicho | si me había dicho | si me hubieras dicho # decir
if it had rained = si hubiera llovido | si habría llovido | si había llovido | si hubiera lluvido # llover
// --- full if sentences ---
If I had known, I would have told you (informal) = Si hubiera sabido, te lo habría dicho | Si habría sabido, te lo habría dicho | Si había sabido, te lo habría dicho | Si hubiera sabido, te lo habré dicho
If you (informal) had studied, you would have passed = Si hubieras estudiado, habrías aprobado | Si habrías estudiado, habrías aprobado | Si hubieras estudiado, habrás aprobado | Si habías estudiado, habrías aprobado
If we had left earlier, we wouldn't have missed the bus = Si hubiéramos salido antes, no habríamos perdido el autobús | Si habríamos salido antes, no habríamos perdido el autobús | Si hubiéramos salido antes, no habremos perdido el autobús | Si habíamos salido antes, no habríamos perdido el autobús
If it hadn't rained, we would have gone to the beach = Si no hubiera llovido, habríamos ido a la playa | Si no habría llovido, habríamos ido a la playa | Si no hubiera llovido, habremos ido a la playa | Si no hubiera llovido, habríamos ido en la playa
If they had invited me, I would have gone = Si me hubieran invitado, habría ido | Si me habrían invitado, habría ido | Si me hubieran invitado, habré ido | Si me habían invitado, habría ido
If she had asked me, I would have helped her = Si me lo hubiera pedido, la habría ayudado | Si me lo habría pedido, la habría ayudado | Si me lo hubiera pedido, lo habría ayudado | Si me lo hubiera pedido, la habré ayudado
What would you (informal) have done in my place? = ¿Qué habrías hecho en mi lugar? | ¿Qué habrás hecho en mi lugar? | ¿Qué habías hecho en mi lugar? | ¿Qué habrías hacido en mi lugar?
I would have liked to see it = Me habría gustado verlo | Me habré gustado verlo | Me había gustado verlo | Me habría gustada verlo
We would have liked to stay longer = Nos habría gustado quedarnos más tiempo | Nos habríamos gustado quedarnos más tiempo | Nos habría gustado quedarse más tiempo | Nos habrá gustado quedarnos más tiempo
// --- I wish I had... ---
I wish I had known = Ojalá hubiera sabido | Ojalá habría sabido | Ojalá había sabido | Ojalá haya sabido
I wish you (informal) had come = Ojalá hubieras venido | Ojalá habrías venido | Ojalá hubiera venido | Ojalá habías venido
I wish I hadn't said that = Ojalá no hubiera dicho eso | Ojalá no habría dicho eso | Ojalá no había dicho eso | Ojalá no hubiera decido eso
I wish we had won = Ojalá hubiéramos ganado | Ojalá habríamos ganado | Ojalá hubieran ganado | Ojalá habíamos ganado
// --- should have, could have ---
I should have studied more = Debería haber estudiado más | Debería haber estudiar más | Debería he estudiado más | Debería habido estudiado más
You (informal) should have told me = Deberías habérmelo dicho | Deberías haberme lo dicho | Deberías habérmelo decido | Deberías me lo haber dicho
We shouldn't have come = No deberíamos haber venido | No deberíamos haber venir | No deberíamos habido venido | No deberíamos haber vinido
They could have won = Podrían haber ganado | Podrían haber ganar | Podrían habido ganado | Podrían ganado
I could have died! = ¡Podría haber muerto! | ¡Podría haber morido! | ¡Podría haber muerta! | ¡Podría habido muerto!
You (you all) should have called = Deberían haber llamado | Deberían haber llamar | Deberías haber llamado | Deberían habido llamado
She would have had to wait = Habría tenido que esperar | Habría tenido esperar | Habría tenida que esperar | Habrá tenido que esperar
// --- as if it had... ---
He acts as if nothing had happened = Actúa como si nada hubiera pasado | Actúa como si nada habría pasado | Actúa como si nada había pasado | Actúa como si nada haya pasado
She looked at me as if she had seen a ghost = Me miró como si hubiera visto un fantasma | Me miró como si había visto un fantasma | Me miró como si habría visto un fantasma | Me miró como si hubiera veído un fantasma
// --- more sentences ---
If I had had money, I would have bought it (the jacket) = Si hubiera tenido dinero, la habría comprado | Si habría tenido dinero, la habría comprado | Si hubiera tenido dinero, lo habría comprado | Si hubiera tenido dinero, la habré comprado
If you (informal) had called me, I would have picked you up = Si me hubieras llamado, te habría recogido | Si me habrías llamado, te habría recogido | Si me hubieras llamado, te habré recogido | Si me habías llamado, te habría recogido
If they had told us the truth, we wouldn't have gotten angry = Si nos hubieran dicho la verdad, no nos habríamos enojado | Si nos habrían dicho la verdad, no nos habríamos enojado | Si nos hubieran dicho la verdad, no nos habremos enojado | Si los hubieran dicho la verdad, no nos habríamos enojado
If he hadn't eaten so much, he wouldn't have gotten sick = Si no hubiera comido tanto, no se habría enfermado | Si no habría comido tanto, no se habría enfermado | Si no hubiera comido tanto, no habría se enfermado | Si no hubiera comido tanto, no se habrá enfermado
I would have called you (informal), but I didn't have your number = Te habría llamado, pero no tenía tu número | Te habré llamado, pero no tenía tu número | Te habría llamado, pero no tuviera tu número | Te había llamado, pero no tenía tu número
It would have been better to wait = Habría sido mejor esperar | Habría sido mejor de esperar | Habrá sido mejor esperar | Habría sido más mejor esperar
If I had been you (informal), I wouldn't have gone = Si yo hubiera sido tú, no habría ido | Si yo habría sido tú, no habría ido | Si yo hubiera estado tú, no habría ido | Si yo hubiera sido tú, no habré ido
We would have arrived on time if there hadn't been so much traffic = Habríamos llegado a tiempo si no hubiera habido tanto tráfico | Habríamos llegado a tiempo si no habría habido tanto tráfico | Habríamos llegado a tiempo si no hubieran habido tanto tráfico | Habremos llegado a tiempo si no hubiera habido tanto tráfico
If you (you all) had asked, I would have explained it to you = Si hubieran preguntado, se lo habría explicado | Si habrían preguntado, se lo habría explicado | Si hubieran preguntado, les lo habría explicado | Si hubieran preguntado, se lo habré explicado
I should have gone to bed earlier = Debería haberme acostado más temprano | Debería haber me acostado más temprano | Debería haberme acostar más temprano | Debería haberse acostado más temprano
If it had been cheaper, we would have stayed in that hotel = Si hubiera sido más barato, nos habríamos quedado en ese hotel | Si habría sido más barato, nos habríamos quedado en ese hotel | Si hubiera sido más barato, nos habremos quedado en ese hotel | Si hubiera sido más barato, habríamos nos quedado en ese hotel
You (informal) could have told me! = ¡Me lo podrías haber dicho! | ¡Me lo podrías haber decido! | ¡Me lo podrías habido dicho! | ¡Me lo podrías haber decir!
If I hadn't seen it with my own eyes, I wouldn't have believed it = Si no lo hubiera visto con mis propios ojos, no lo habría creído | Si no lo habría visto con mis propios ojos, no lo habría creído | Si no lo hubiera visto con mis propios ojos, no lo habré creído | Si no lo hubiera veído con mis propios ojos, no lo habría creído
--- B
If you (informal) had gotten up earlier, you wouldn't have been late = Si te hubieras levantado más temprano, no habrías llegado tarde | Si te habrías levantado más temprano, no habrías llegado tarde | Si hubieras te levantado más temprano, no habrías llegado tarde | Si te hubieras levantado más temprano, no habrás llegado tarde
If I had known you (informal) liked chocolate, I would have bought it = Si hubiera sabido que te gustaba el chocolate, lo habría comprado | Si habría sabido que te gustaba el chocolate, lo habría comprado | Si hubiera sabido que te gustabas el chocolate, lo habría comprado | Si hubiera sabido que te gustaba el chocolate, la habría comprado
We would have gone to the party, but we were very tired = Habríamos ido a la fiesta, pero estábamos muy cansados | Habremos ido a la fiesta, pero estábamos muy cansados | Habríamos ido a la fiesta, pero éramos muy cansados | Habríamos ido a la fiesta, pero estuviéramos muy cansados || Habríamos ido a la fiesta, pero estábamos muy cansadas | Habremos ido a la fiesta, pero estábamos muy cansadas | Habríamos ido a la fiesta, pero éramos muy cansadas | Habríamos ido a la fiesta, pero estuviéramos muy cansadas
If she had been paying attention, she would have seen the sign = Si hubiera estado prestando atención, habría visto la señal | Si habría estado prestando atención, habría visto la señal | Si hubiera sido prestando atención, habría visto la señal | Si hubiera estado prestando atención, habrá visto la señal
Don't worry; anyone would have done the same (informal) = No te preocupes; cualquiera habría hecho lo mismo | No te preocupas; cualquiera habría hecho lo mismo | No te preocupes; cualquiera habría hacido lo mismo | No te preocupes; cualquiera habrá hecho lo mismo
I wish you (informal) had told me earlier = Ojalá me lo hubieras dicho antes | Ojalá me lo habrías dicho antes | Ojalá me lo hubiera dicho antes | Ojalá me lo habías dicho antes
If they had put on jackets, they wouldn't have been cold = Si se hubieran puesto chaquetas, no habrían tenido frío | Si se habrían puesto chaquetas, no habrían tenido frío | Si se hubieran ponido chaquetas, no habrían tenido frío | Si se hubieran puesto chaquetas, no habrían estado frío
You (informal) should have brought an umbrella; it's raining = Deberías haber traído un paraguas; está lloviendo | Deberías haber traer un paraguas; está lloviendo | Deberías haber traído un paraguas; es lloviendo | Deberías haber traído un paraguas; está llovido
If you (usted, to a man) had called us, we would have helped you = Si nos hubiera llamado, lo habríamos ayudado | Si nos habría llamado, lo habríamos ayudado | Si nos hubiera llamado, lo habremos ayudado | Si nos hubieras llamado, te habríamos ayudado
If I had saved my money, I would have been able to buy a new phone = Si hubiera ahorrado mi dinero, habría podido comprar un celular nuevo | Si habría ahorrado mi dinero, habría podido comprar un celular nuevo | Si hubiera ahorrado mi dinero, habría podido comprado un celular nuevo | Si hubiera ahorrado mi dinero, habré podido comprar un celular nuevo
I would have liked you (you all) to come with us = Me habría gustado que hubieran venido con nosotros | Me habría gustado que habrían venido con nosotros | Me habría gustado que han venido con nosotros | Me habría gustado que hubieras venido con nosotros
When I saw the price, I realized I should have bought the tickets online = Cuando vi el precio, me di cuenta de que debería haber comprado los boletos en línea | Cuando vi el precio, me di cuenta de que debería haber comprar los boletos en línea | Cuando vi el precio, me di cuenta de que debería he comprado los boletos en línea | Cuando vi el precio, me di cuenta de que debería habido comprado los boletos en línea
If my alarm had gone off, I wouldn't have woken up so late = Si hubiera sonado mi despertador, no me habría despertado tan tarde | Si habría sonado mi despertador, no me habría despertado tan tarde | Si hubiera sonado mi despertador, no habría me despertado tan tarde | Si hubiera sonado mi despertador, no me habré despertado tan tarde
If they had been watching the game, they would have seen the goal = Si hubieran estado viendo el partido, habrían visto el gol | Si habrían estado viendo el partido, habrían visto el gol | Si hubieran sido viendo el partido, habrían visto el gol | Si hubieran estado viendo el partido, habrán visto el gol
I would have preferred that you (informal) ask me first = Habría preferido que me preguntaras primero | Habría preferido que me preguntabas primero | Habría preferido que me preguntarías primero | Habré preferido que me preguntaras primero
If I had gone with you (informal), we would have had more fun = Si hubiera ido contigo, nos habríamos divertido más | Si habría ido contigo, nos habríamos divertido más | Si hubiera ido con ti, nos habríamos divertido más | Si hubiera ido contigo, nos habremos divertido más
The party would have been better with more music = La fiesta habría sido mejor con más música | La fiesta habrá sido mejor con más música | La fiesta habría sido más mejor con más música | La fiesta había sido mejor con más música
If you (informal) had listened to me, this wouldn't have happened = Si me hubieras escuchado, esto no habría pasado | Si me habrías escuchado, esto no habría pasado | Si me hubieras escuchado, esto no habrá pasado | Si me hubieras escuchado, esto no había pasado
I would have given it to her (the book), but she had already left = Se lo habría dado, pero ella ya se había ido | Le lo habría dado, pero ella ya se había ido | Se la habría dado, pero ella ya se había ido | Se lo habré dado, pero ella ya se había ido
She talked about the trip as if she had been there = Hablaba del viaje como si hubiera estado allí | Hablaba del viaje como si había estado allí | Hablaba del viaje como si habría estado allí | Hablaba del viaje como si hubiera sido allí
We should have listened to the teacher (m.) = Deberíamos haber escuchado al maestro | Deberíamos haber escuchado a el maestro | Deberíamos haber escuchar al maestro | Deberíamos habido escuchado al maestro
If he had asked me, I would have lent him my car = Si me lo hubiera pedido, le habría prestado mi carro | Si me lo habría pedido, le habría prestado mi carro | Si me lo hubiera pedido, lo habría prestado mi carro | Si me lo hubiera pedido, le habré prestado mi carro
If we had known the museum was closed, we wouldn't have gone = Si hubiéramos sabido que el museo estaba cerrado, no habríamos ido | Si habríamos sabido que el museo estaba cerrado, no habríamos ido | Si hubiéramos sabido que el museo era cerrado, no habríamos ido | Si hubiéramos sabido que el museo estaba cerrado, no habremos ido
I wish I hadn't eaten so much cake = Ojalá no hubiera comido tanto pastel | Ojalá no habría comido tanto pastel | Ojalá no hubiera comido tan pastel | Ojalá no hubiera comido tan mucho pastel
It would have been easier if you (you all) had helped me = Habría sido más fácil si me hubieran ayudado | Habría sido más fácil si me habrían ayudado | Habría sido más fácil si me han ayudado | Habrá sido más fácil si me hubieran ayudado
If you (informal) had seen her face! = ¡Si hubieras visto su cara! | ¡Si habrías visto su cara! | ¡Si hubieras veído su cara! | ¡Si habías visto su cara!
Where were you (informal)? I would have waited for you = ¿Dónde estabas? Te habría esperado | ¿Dónde eras? Te habría esperado | ¿Dónde estabas? Te habré esperado | ¿Dónde estabas? Te había esperado
If I had brought my camera, I would have taken more photos = Si hubiera traído mi cámara, habría tomado más fotos | Si habría traído mi cámara, habría tomado más fotos | Si hubiera traído mi cámara, habré tomado más fotos | Si hubiera traído mi cámara, habría tomada más fotos
Without your (informal) help, I wouldn't have finished = Sin tu ayuda, no habría terminado | Sin tu ayuda, no habré terminado | Sin tu ayuda, no había terminado | Sin tu ayuda, no habría terminada
If she had gone to bed earlier, she wouldn't be so tired now = Si se hubiera acostado más temprano, ahora no estaría tan cansada | Si se habría acostado más temprano, ahora no estaría tan cansada | Si se hubiera acostado más temprano, ahora no sería tan cansada | Si se hubiera acostado más temprano, ahora no estaría tan cansado
If I had studied medicine, I would be a doctor now = Si hubiera estudiado medicina, ahora sería médico | Si habría estudiado medicina, ahora sería médico | Si hubiera estudiado medicina, ahora estaría médico | Si hubiera estudiado medicina, ahora seré médico || Si hubiera estudiado medicina, ahora sería médica | Si habría estudiado medicina, ahora sería médica | Si hubiera estudiado medicina, ahora estaría médica | Si hubiera estudiado medicina, ahora seré médica
I'm sure you (informal) would have done it better than me = Seguro que lo habrías hecho mejor que yo | Seguro que lo habrías hecho mejor que mí | Seguro que lo habrías hecho más bien que yo | Seguro que lo habrías hacido mejor que yo
We should have taken the bus instead of walking = Deberíamos haber tomado el autobús en vez de caminar | Deberíamos haber tomado el autobús en vez de caminando | Deberíamos haber tomado el autobús en vez de caminamos | Deberíamos haber tomar el autobús en vez de caminar
You (informal) could have hurt yourself! = ¡Te podrías haber lastimado! | ¡Te podrías haber lastimada! | ¡Podrías haber te lastimado! | ¡Te podrías habido lastimado!
They wouldn't have let us in without tickets = No nos habrían dejado entrar sin boletos | No los habrían dejado entrar sin boletos | No nos habrán dejado entrar sin boletos | No nos habrían dejado a entrar sin boletos
If you (informal) had told me you were coming, I would have cleaned the house = Si me hubieras dicho que venías, habría limpiado la casa | Si me habrías dicho que venías, habría limpiado la casa | Si me hubieras dicho que vinieras, habría limpiado la casa | Si me hubieras dicho que venías, habré limpiado la casa
It's as if we had never met = Es como si nunca nos hubiéramos conocido | Es como si nunca nos habíamos conocido | Es como si nunca nos habríamos conocido | Es como si nunca nos hubiéramos conocidos
I would have answered your (informal) message, but my phone was off = Habría contestado tu mensaje, pero mi celular estaba apagado | Habría contestado tu mensaje, pero mi celular era apagado | Habré contestado tu mensaje, pero mi celular estaba apagado | Habría contestado tu mensaje, pero mi celular estaba apagada
--- C
// --- would have: every person ---
I would have studied = habría estudiado | habré estudiado | había estudiado | habría estudiada # estudiar
you (informal) would have won = habrías ganado | habrás ganado | habías ganado | habría ganado # ganar
he would have helped = habría ayudado | habrá ayudado | había ayudado | habrían ayudado # ayudar
we would have traveled = habríamos viajado | habremos viajado | habíamos viajado | habríamos viajados # viajar
you (you all) would have understood = habrían entendido | habrán entendido | habían entendido | habrían entendidos # entender
they would have lost = habrían perdido | habrán perdido | habían perdido | habría perdido # perder
// --- would have: irregular participles ---
I would have done = habría hecho | habría hacido | habré hecho | había hecho # hacer
you (informal) would have said = habrías dicho | habrías decido | habrás dicho | habías dicho # decir
we would have seen = habríamos visto | habríamos veído | habremos visto | habíamos visto # ver
they would have put = habrían puesto | habrían ponido | habrán puesto | habían puesto # poner
she would have written = habría escrito | habría escribido | habrá escrito | había escrito # escribir
we would have come back = habríamos vuelto | habríamos volvido | habremos vuelto | habíamos vuelto # volver
// --- if I had: every person ---
if I had studied = si hubiera estudiado | si habría estudiado | si había estudiado | si hubiera estudiada # estudiar
if you (informal) had won = si hubieras ganado | si habrías ganado | si habías ganado | si hubiera ganado # ganar
if she had helped = si hubiera ayudado | si habría ayudado | si había ayudado | si hubieran ayudado # ayudar
if we had traveled = si hubiéramos viajado | si habríamos viajado | si habíamos viajado | si hubiéramos viajados # viajar
if you (you all) had understood = si hubieran entendido | si habrían entendido | si habían entendido | si hubieras entendido # entender
if they had lost = si hubieran perdido | si habrían perdido | si habían perdido | si hubiera perdido # perder
if I had done = si hubiera hecho | si hubiera hacido | si habría hecho | si había hecho # hacer
if you (informal) had seen = si hubieras visto | si hubieras veído | si habrías visto | si habías visto # ver
if we had said = si hubiéramos dicho | si hubiéramos decido | si habríamos dicho | si habíamos dicho # decir
if they had opened = si hubieran abierto | si hubieran abrido | si habrían abierto | si habían abierto # abrir
if you (formal) had written = si hubiera escrito | si hubiera escribido | si habría escrito | si hubieras escrito # escribir
if he had broken = si hubiera roto | si hubiera rompido | si habría roto | si había roto # romper
// --- reflexive verbs ---
I would have stayed = me habría quedado | habría me quedado | me habré quedado | me había quedado # quedarse
if you (informal) had stayed = si te hubieras quedado | si hubieras te quedado | si te habrías quedado | si te habías quedado # quedarse
we would have gotten up earlier = nos habríamos levantado más temprano | habríamos nos levantado más temprano | nos habremos levantado más temprano | nos habíamos levantado más temprano # levantarse
if they had left = si se hubieran ido | si hubieran se ido | si se habrían ido | si se habían ido # irse
she would have gotten angry = se habría enojado | habría se enojado | se habrá enojado | se habría enojada # enojarse
if we had gotten lost = si nos hubiéramos perdido | si hubiéramos nos perdido | si nos habríamos perdido | si nos hubiéramos perdidos # perderse
// --- with object pronouns ---
I would have told you (informal) = te lo habría dicho | habría te lo dicho | te lo habré dicho | te lo había dicho # decir
we would have bought it for her (the dress) = se lo habríamos comprado | le lo habríamos comprado | se la habríamos comprado | se lo habremos comprado # comprar
if you (informal) had asked me = si me hubieras preguntado | si me habrías preguntado | si hubieras me preguntado | si me habías preguntado # preguntar
they would have invited us = nos habrían invitado | los habrían invitado | nos habrán invitado | habrían nos invitado # invitar
if he had called her = si la hubiera llamado | si la habría llamado | si hubiera la llamado | si lo hubiera llamado # llamar
I would have given it to them (the money) = se lo habría dado | les lo habría dado | se la habría dado | se lo habré dado # dar
// --- negatives ---
I wouldn't have gone = no habría ido | habría no ido | no habré ido | no habría yendo # ir
if you (informal) hadn't come = si no hubieras venido | si no habrías venido | si hubieras no venido | si no habías venido # venir
we wouldn't have known = no habríamos sabido | no habremos sabido | habríamos no sabido | no habíamos sabido # saber
if it hadn't rained = si no hubiera llovido | si no habría llovido | si no hubiera lluvido | si no había llovido # llover
they would never have found it (the house) = nunca la habrían encontrado | nunca lo habrían encontrado | nunca habrían la encontrado | nunca la habrán encontrado # encontrar
if nobody had helped me = si nadie me hubiera ayudado | si nadie me habría ayudado | si nadie hubiera me ayudado | si nadie me hubieran ayudado # ayudar
// --- questions ---
Would you (informal) have done it? = ¿Lo habrías hecho? | ¿Lo habrás hecho? | ¿Habrías lo hecho? | ¿Lo habrías hacido?
What would they have said? = ¿Qué habrían dicho? | ¿Qué habrán dicho? | ¿Qué habrían decido? | ¿Qué habría dicho?
Where would you (you all) have gone? = ¿Adónde habrían ido? | ¿Adónde habrán ido? | ¿Adónde habríamos ido? | ¿Adónde habrían yendo?
Would she have come if we had invited her? = ¿Habría venido si la hubiéramos invitado? | ¿Habría venido si la habríamos invitado? | ¿Habrá venido si la hubiéramos invitado? | ¿Habría venido si lo hubiéramos invitado?
What would you (formal) have done? = ¿Qué habría hecho? | ¿Qué habrías hecho? | ¿Qué habrá hecho? | ¿Qué habría hacido?
// --- I wish: every person ---
I wish you (informal) had seen it = Ojalá lo hubieras visto | Ojalá lo habrías visto | Ojalá lo hubiera visto | Ojalá lo habías visto
I wish he had called = Ojalá hubiera llamado | Ojalá habría llamado | Ojalá había llamado | Ojalá hubieran llamado
I wish we had stayed longer = Ojalá nos hubiéramos quedado más tiempo | Ojalá nos habríamos quedado más tiempo | Ojalá hubiéramos nos quedado más tiempo | Ojalá nos habíamos quedado más tiempo
I wish they had told us = Ojalá nos lo hubieran dicho | Ojalá nos lo habrían dicho | Ojalá nos lo hubieran decido | Ojalá los lo hubieran dicho
I wish you (you all) had come = Ojalá hubieran venido | Ojalá habrían venido | Ojalá hubieras venido | Ojalá hubieran vinido
I wish I had brought a jacket = Ojalá hubiera traído una chaqueta | Ojalá habría traído una chaqueta | Ojalá hubiera trajido una chaqueta | Ojalá había traído una chaqueta
// --- should have, could have, would have had to ---
I should have called = Debería haber llamado | Debería haber llamar | Debería habido llamado | Debería he llamado
You (informal) should have come = Deberías haber venido | Deberías haber venir | Deberías habido venido | Deberías haber vinido
He shouldn't have said that = No debería haber dicho eso | No debería haber decido eso | No debería habido dicho eso | No debería haber decir eso
We should have left earlier = Deberíamos habernos ido antes | Deberíamos haber nos ido antes | Deberíamos habernos idos antes | Deberíamos haberse ido antes
They should have asked = Deberían haber preguntado | Deberían haber preguntar | Deberían habido preguntado | Debería haber preguntado
I could have helped you (informal) = Podría haberte ayudado | Podría haber te ayudado | Podría haberte ayudar | Podría haberle ayudado
You (informal) could have won = Podrías haber ganado | Podrías haber ganar | Podrías habido ganado | Podrías ganado
We could have died = Podríamos haber muerto | Podríamos haber morido | Podríamos habido muerto | Podríamos haber muertos
I would have had to work = Habría tenido que trabajar | Habría tenido trabajar | Habré tenido que trabajar | Habría tenida que trabajar
They would have had to pay more = Habrían tenido que pagar más | Habrían tenido pagar más | Habrán tenido que pagar más | Habrían tenidos que pagar más
// --- would have liked, preferred, loved ---
I would have liked to go = Me habría gustado ir | Me habré gustado ir | Me habría gustada ir | Me había gustado ir
She would have preferred to stay = Habría preferido quedarse | Habría preferido quedarme | Habrá preferido quedarse | Habría preferida quedarse
They would have loved it (the gift) = Les habría encantado | Los habría encantado | Les habrían encantado | Les habrá encantado
We would have enjoyed the trip more = Habríamos disfrutado más el viaje | Habremos disfrutado más el viaje | Habríamos disfrutados más el viaje | Habíamos disfrutado más el viaje
// --- full sentences: other persons ---
If he had studied, he would have passed = Si hubiera estudiado, habría aprobado | Si habría estudiado, habría aprobado | Si hubiera estudiado, habrá aprobado | Si había estudiado, habría aprobado
If we had known, we would have come = Si hubiéramos sabido, habríamos venido | Si habríamos sabido, habríamos venido | Si hubiéramos sabido, habremos venido | Si hubiéramos sabido, habríamos vinido
If they had asked me, I would have said yes = Si me hubieran preguntado, habría dicho que sí | Si me habrían preguntado, habría dicho que sí | Si me hubieran preguntado, habré dicho que sí | Si me hubieran preguntado, habría decido que sí
If you (you all) had arrived earlier, you would have seen the parade = Si hubieran llegado más temprano, habrían visto el desfile | Si habrían llegado más temprano, habrían visto el desfile | Si hubieran llegado más temprano, habrán visto el desfile | Si hubieran llegado más temprano, habrían veído el desfile
If you (formal) had told me, I would have waited = Si me lo hubiera dicho, habría esperado | Si me lo habría dicho, habría esperado | Si me lo hubieras dicho, habría esperado | Si me lo hubiera dicho, habré esperado
If she had had time, she would have called us = Si hubiera tenido tiempo, nos habría llamado | Si habría tenido tiempo, nos habría llamado | Si hubiera tenido tiempo, los habría llamado | Si hubiera tenido tiempo, nos habrá llamado
If it had been sunny, we would have gone out = Si hubiera hecho sol, habríamos salido | Si habría hecho sol, habríamos salido | Si hubiera estado sol, habríamos salido | Si hubiera hecho sol, habremos salido
If I had won the lottery, I would have bought a house = Si hubiera ganado la lotería, habría comprado una casa | Si habría ganado la lotería, habría comprado una casa | Si hubiera ganado la lotería, habré comprado una casa | Si hubiera ganado a la lotería, habría comprado una casa
// --- if I had..., now I would... ---
If I had slept more, I wouldn't be tired now = Si hubiera dormido más, ahora no estaría cansado | Si habría dormido más, ahora no estaría cansado | Si hubiera dormido más, ahora no sería cansado | Si hubiera dormido más, ahora no estaré cansado || Si hubiera dormido más, ahora no estaría cansada | Si habría dormido más, ahora no estaría cansada | Si hubiera dormido más, ahora no sería cansada | Si hubiera dormido más, ahora no estaré cansada
If you (informal) had eaten breakfast, you wouldn't be hungry = Si hubieras desayunado, no tendrías hambre | Si habrías desayunado, no tendrías hambre | Si hubieras desayunado, no estarías hambre | Si hubieras desayunado, no tendrás hambre
If they had left on time, they would be here already = Si hubieran salido a tiempo, ya estarían aquí | Si habrían salido a tiempo, ya estarían aquí | Si hubieran salido a tiempo, ya serían aquí | Si hubieran salido a tiempo, ya estarán aquí
If we had bought the tickets, we would be at the concert now = Si hubiéramos comprado los boletos, ahora estaríamos en el concierto | Si habríamos comprado los boletos, ahora estaríamos en el concierto | Si hubiéramos comprado los boletos, ahora seríamos en el concierto | Si hubiéramos comprado los boletos, ahora estaremos en el concierto
// --- as if ---
They talk as if they had won = Hablan como si hubieran ganado | Hablan como si habían ganado | Hablan como si habrían ganado | Hablan como si hayan ganado
He was eating as if he hadn't eaten in days = Comía como si no hubiera comido en días | Comía como si no había comido en días | Comía como si no habría comido en días | Comía como si no haya comido en días
I feel as if I had slept ten hours = Me siento como si hubiera dormido diez horas | Me siento como si había dormido diez horas | Me siento como si habría dormido diez horas | Me siento como si haya dormido diez horas
=== es-relative | Relative words: that, who, what, whose | Los relativos: que, quien, lo que, cuyo
--- A
// --- que: Spanish never drops it ---
the book that I read = el libro que leí | el libro quien leí | el libro lo que leí | el libro leí
the girl who lives here = la chica que vive aquí | la chica quien vive aquí | la chica cuya vive aquí | la chica lo que vive aquí
the people who work here = la gente que trabaja aquí | la gente quienes trabajan aquí | la gente que trabajan aquí | la gente lo que trabaja aquí
the movie we saw = la película que vimos | la película vimos | la película quien vimos | la película lo que vimos
the friends I invited = los amigos que invité | los amigos invité | los amigos quien invité | los amigos lo que invité
// --- quien, quienes: people, after a preposition ---
the boy I spoke with = el chico con quien hablé | el chico quien hablé con | el chico que hablé con | el chico con quien habló
the woman I work for = la mujer para quien trabajo | la mujer quien trabajo para | la mujer que trabajo para | la mujer para quienes trabajo
my friends, who live in Chile = mis amigos, quienes viven en Chile | mis amigos, quien vive en Chile | mis amigos, quienes vive en Chile | mis amigos, cuyos viven en Chile
the students I gave the books to = los estudiantes a quienes les di los libros | los estudiantes a quien les di los libros | los estudiantes que les di los libros a | los estudiantes a cuyos les di los libros
Whoever studies passes = Quien estudia aprueba | Que estudia aprueba | Lo que estudia aprueba | Cuyo estudia aprueba
// --- lo que: what, the thing that ---
what I want (the thing that I want) = lo que quiero | que quiero | el que quiero | cual quiero
That's what I said = Eso es lo que dije | Eso es que dije | Eso es qué dije | Eso es el que dije
What I like most is the beach = Lo que más me gusta es la playa | Que más me gusta es la playa | Lo cual más me gusta es la playa | Qué más me gusta es la playa
Everything he says is true = Todo lo que dice es verdad | Todo que dice es verdad | Todo lo cual dice es verdad | Todo el que dice es verdad
I didn't understand what she explained = No entendí lo que explicó | No entendí que explicó | No entendí el que explicó | No entendí lo cual explicó
He arrived late, which bothered me = Llegó tarde, lo que me molestó | Llegó tarde, que me molestó | Llegó tarde, el que me molestó | Llegó tarde, cual me molestó
// --- donde, en el que ---
the city where I was born = la ciudad donde nací | la ciudad que nací | la ciudad cuando nací | la ciudad quien nací
the house where they live = la casa donde viven | la casa que viven | la casa en el que viven | la casa adonde viven
the restaurant we went to = el restaurante al que fuimos | el restaurante que fuimos | el restaurante que fuimos a | el restaurante a la que fuimos
the room in which we sleep = el cuarto en el que dormimos | el cuarto en la que dormimos | el cuarto que dormimos en | el cuarto en quien dormimos
the day (that) I met her = el día que la conocí | el día la conocí | el día quien la conocí | el día lo que la conocí
// --- el que, la que, los que, las que ---
the one I bought (the shirt) = la que compré | el que compré | lo que compré | la cual compré
the ones who arrived late (the boys) = los que llegaron tarde | las que llegaron tarde | lo que llegaron tarde | los cuales llegaron tarde
Those who want to come can come = Los que quieran venir pueden venir | Lo que quieran venir pueden venir | Los cuales quieran venir pueden venir | Los que quieran venir puede venir
This car is better than the one my dad has = Este carro es mejor que el que tiene mi papá | Este carro es mejor que lo que tiene mi papá | Este carro es mejor que la que tiene mi papá | Este carro es mejor que el cual tiene mi papá
the ones that are on the table (the cups) = las que están en la mesa | los que están en la mesa | lo que están en la mesa | las cuales están en la mesa
// --- el cual, la cual: after prepositions ---
the building in front of which there is a park = el edificio delante del cual hay un parque | el edificio delante de que hay un parque | el edificio delante de la cual hay un parque | el edificio delante de cual hay un parque
the reasons for which I left = las razones por las cuales me fui | las razones por los cuales me fui | las razones por cuales me fui | las razones por lo cual me fui
the company she works for = la empresa para la cual trabaja | la empresa para el cual trabaja | la empresa para cual trabaja | la empresa la cual trabaja para
// --- cuyo, cuya, cuyos, cuyas: agrees with the thing owned ---
the man whose car is red = el hombre cuyo carro es rojo | el hombre cuya carro es rojo | el hombre quien carro es rojo | el hombre que su carro es rojo
the woman whose son plays soccer = la mujer cuyo hijo juega fútbol | la mujer cuya hijo juega fútbol | la mujer quien hijo juega fútbol | la mujer cuyo su hijo juega fútbol
the girl whose parents are teachers = la chica cuyos padres son maestros | la chica cuya padres son maestros | la chica cuyas padres son maestros | la chica de quien padres son maestros
the writer whose books I read = el escritor cuyos libros leí | el escritor cuyo libros leí | el escritor de quien libros leí | el escritor quien libros leí
the house whose windows are broken = la casa cuyas ventanas están rotas | la casa cuya ventanas están rotas | la casa cuyos ventanas están rotas | la casa que sus ventanas están rotas
// --- sentences ---
The friend I went to the movies with is Colombian = El amigo con quien fui al cine es colombiano | El amigo quien fui al cine con es colombiano | El amigo que fui al cine con es colombiano | El amigo con quien fui a el cine es colombiano
The people I live with are very nice = Las personas con quienes vivo son muy amables | Las personas con quien vivo son muy amables | Las personas que vivo con son muy amables | Las personas con quienes vivo es muy amables
The box I keep my photos in is blue = La caja en la que guardo mis fotos es azul | La caja en el que guardo mis fotos es azul | La caja que guardo mis fotos en es azul | La caja en quien guardo mis fotos es azul
That's the girl I told you (informal) about = Esa es la chica de la que te hablé | Esa es la chica que te hablé | Esa es la chica que te hablé de | Esa es la chica de lo que te hablé
The pen I'm writing with doesn't work well = El bolígrafo con el que escribo no funciona bien | El bolígrafo con la que escribo no funciona bien | El bolígrafo que escribo con no funciona bien | El bolígrafo con quien escribo no funciona bien
The teacher (f.) who teaches us Spanish is from Peru = La maestra que nos enseña español es de Perú | La maestra quien nos enseña español es de Perú | La maestra que nos enseña español está de Perú | La maestra que nos enseñan español es de Perú
I have a friend whose mom is a pilot = Tengo un amigo cuya mamá es piloto | Tengo un amigo cuyo mamá es piloto | Tengo un amigo que su mamá es piloto | Tengo un amigo quien mamá es piloto
The hotel where we stayed was very cheap = El hotel donde nos quedamos era muy barato | El hotel que nos quedamos era muy barato | El hotel donde nos quedamos era muy barata | El hotel adonde nos quedamos era muy barato
Tell me what happened (informal) = Dime lo que pasó | Dime que pasó | Dime el que pasó | Dime lo cual pasó
The ones I like most are the red ones (the shoes) = Los que más me gustan son los rojos | Los que más me gusta son los rojos | Lo que más me gustan son los rojos | Las que más me gustan son las rojas
The movie we saw last night was better than the book = La película que vimos anoche fue mejor que el libro | La película quien vimos anoche fue mejor que el libro | La película vimos anoche fue mejor que el libro | La película lo que vimos anoche fue mejor que el libro
She is the person I trust most = Ella es la persona en quien más confío | Ella es la persona quien más confío | Ella es la persona que más confío en | Ella es la persona en quien más confía
Is this the bus that goes downtown? = ¿Es este el autobús que va al centro? | ¿Es este el autobús quien va al centro? | ¿Es este el autobús lo que va al centro? | ¿Es este el autobús va al centro?
The neighbors, whose dog barks all night, moved = Los vecinos, cuyo perro ladra toda la noche, se mudaron | Los vecinos, cuyos perro ladra toda la noche, se mudaron | Los vecinos, que su perro ladra toda la noche, se mudaron | Los vecinos, quienes perro ladra toda la noche, se mudaron
I lost the key you (informal) gave me = Perdí la llave que me diste | Perdí la llave me diste | Perdí la llave quien me diste | Perdí la llave lo que me diste
That's the reason why I didn't come = Esa es la razón por la que no vine | Esa es la razón por el que no vine | Esa es la razón porque no vine | Esa es la razón por quien no vine
--- B
The girl I was talking to is my cousin = La chica con la que estaba hablando es mi prima | La chica que estaba hablando con es mi prima | La chica con lo que estaba hablando es mi prima | La chica con la que estaba hablando es mi primo
The jacket I bought yesterday was cheaper than the one you (informal) bought = La chaqueta que compré ayer fue más barata que la que compraste tú | La chaqueta que compré ayer fue más barata que el que compraste tú | La chaqueta que compré ayer fue más barata que lo que compraste tú | La chaqueta que compré ayer fue más barata de la que compraste tú
The man whose wallet I found gave me a reward = El hombre cuya cartera encontré me dio una recompensa | El hombre cuyo cartera encontré me dio una recompensa | El hombre que su cartera encontré me dio una recompensa | El hombre cuya cartera encontré le dio una recompensa
What I liked most about the trip was the food = Lo que más me gustó del viaje fue la comida | Que más me gustó del viaje fue la comida | Lo que más me gusté del viaje fue la comida | Lo cual más me gustó del viaje fue la comida
The friends I traveled to Mexico with are coming tomorrow = Los amigos con quienes viajé a México vienen mañana | Los amigos con quien viajé a México vienen mañana | Los amigos que viajé con a México vienen mañana | Los amigos con quienes viajé a México viene mañana
Bring me the book that is on the table (informal) = Tráeme el libro que está en la mesa | Tráigame el libro que está en la mesa | Tráeme el libro quien está en la mesa | Tráeme el libro que es en la mesa
The city where my grandparents were born doesn't exist anymore = La ciudad donde nacieron mis abuelos ya no existe | La ciudad que nacieron mis abuelos ya no existe | La ciudad donde nacieron mis abuelos todavía no existe | La ciudad donde nacían mis abuelos ya no existe
The woman I gave the money to was the owner = La mujer a quien le di el dinero era la dueña | La mujer quien le di el dinero era la dueña | La mujer a quien la di el dinero era la dueña | La mujer que le di el dinero a era la dueña
I don't like people who lie = No me gusta la gente que miente | No me gusta la gente quien miente | No me gustan la gente que miente | No me gusta la gente que mienten
The students who had studied passed the exam = Los estudiantes que habían estudiado aprobaron el examen | Los estudiantes quienes habían estudiado aprobaron el examen | Los estudiantes que habían estudiados aprobaron el examen | Los estudiantes que habían estudiado aprobó el examen
Do you (informal) remember the restaurant where we ate last year? = ¿Te acuerdas del restaurante donde comimos el año pasado? | ¿Te acuerdas del restaurante que comimos el año pasado? | ¿Te acuerdas del restaurante quien comimos el año pasado? | ¿Se acuerda del restaurante donde comimos el año pasado?
My brother, who is a doctor, is coming to visit us = Mi hermano, quien es médico, viene a visitarnos | Mi hermano, cuyo es médico, viene a visitarnos | Mi hermano, lo que es médico, viene a visitarnos | Mi hermano, quien es médico, viene a visitarlos
Everything you (informal) told me is a lie = Todo lo que me dijiste es mentira | Todo que me dijiste es mentira | Todo lo que me dijiste está mentira | Todo lo que me dijistes es mentira
The one who called you (informal) was my sister = La que te llamó fue mi hermana | Lo que te llamó fue mi hermana | La cual te llamó fue mi hermana | La que te llamaste fue mi hermana
These are the photos I took in Peru = Estas son las fotos que tomé en Perú | Estas son las fotos tomé en Perú | Estas son las fotos quienes tomé en Perú | Estas son las fotos lo que tomé en Perú
The guy I was going out with didn't call me again = El chico con el que salía no me volvió a llamar | El chico que salía con no me volvió a llamar | El chico con lo que salía no me volvió a llamar | El chico con el que salía no me volvió llamar
The game we watched last night was the most exciting of the season = El partido que vimos anoche fue el más emocionante de la temporada | El partido quien vimos anoche fue el más emocionante de la temporada | El partido que vimos anoche fue lo más emocionante de la temporada | El partido que vimos anoche fue el más emocionante que la temporada
I need someone who can help me = Necesito a alguien que pueda ayudarme | Necesito a alguien quien pueda ayudarme | Necesito a alguien que puede ayudarme | Necesito a alguien que pueda ayudarse
The house we lived in when I was a kid was very small = La casa en la que vivíamos cuando era niño era muy pequeña | La casa que vivíamos en cuando era niño era muy pequeña | La casa en el que vivíamos cuando era niño era muy pequeña | La casa en la que vivíamos cuando era niño era muy pequeño || La casa en la que vivíamos cuando era niña era muy pequeña | La casa que vivíamos en cuando era niña era muy pequeña | La casa en el que vivíamos cuando era niña era muy pequeña | La casa en la que vivíamos cuando era niña era muy pequeño
That's exactly what I was thinking = Eso es exactamente lo que estaba pensando | Eso es exactamente que estaba pensando | Eso es exactamente lo que estaba pensado | Eso es exactamente el que estaba pensando
The woman whose house we rented was very kind = La señora cuya casa alquilamos era muy amable | La señora cuyo casa alquilamos era muy amable | La señora que su casa alquilamos era muy amable | La señora quien casa alquilamos era muy amable
Is that the guy you (informal) like? = ¿Ese es el chico que te gusta? | ¿Ese es el chico quien te gusta? | ¿Ese es el chico que te gustas? | ¿Ese es el chico que le gusta?
Give me the ones you (informal) don't want (the cookies) = Dame las que no quieres | Dame los que no quieres | Dame las cuales no quieres | Deme las que no quiere
I'm reading a book whose author is from Argentina = Estoy leyendo un libro cuyo autor es de Argentina | Estoy leyendo un libro cuya autor es de Argentina | Estoy leyendo un libro que su autor es de Argentina | Estoy leído un libro cuyo autor es de Argentina
They told me something that surprised me a lot = Me dijeron algo que me sorprendió mucho | Me dijeron algo lo que me sorprendió mucho | Me dijeron algo quien me sorprendió mucho | Me dijeron algo que me sorprendí mucho
She passed the exam, which made her parents very happy = Aprobó el examen, lo cual hizo muy felices a sus papás | Aprobó el examen, el cual hizo muy felices a sus papás | Aprobó el examen, cual hizo muy felices a sus papás | Aprobó el examen, lo cual hicieron muy felices a sus papás
The kids who were playing in the park went home = Los niños que estaban jugando en el parque se fueron a casa | Los niños quienes estaban jugando en el parque se fueron a casa | Los niños que estaban jugando en el parque se fue a casa | Los niños que estaban jugado en el parque se fueron a casa
Who's the actor who won the prize? = ¿Quién es el actor que ganó el premio? | ¿Quién es el actor quien ganó el premio? | ¿Quién es el actor lo que ganó el premio? | ¿Quién es el actor cual ganó el premio?
The town where I spent my summers is near the sea = El pueblo donde pasaba los veranos está cerca del mar | El pueblo que pasaba los veranos está cerca del mar | El pueblo donde pasaba los veranos es cerca del mar | El pueblo donde pasaba los veranos está cerca de el mar
I bought the same shoes my sister has = Compré los mismos zapatos que tiene mi hermana | Compré los mismos zapatos quien tiene mi hermana | Compré los mismos zapatos como tiene mi hermana | Compré los mismos zapatos lo que tiene mi hermana
The day we arrived, it was raining = El día que llegamos, estaba lloviendo | El día llegamos, estaba lloviendo | El día que llegamos, era lloviendo | El día quien llegamos, estaba lloviendo
The person you (formal) are looking for isn't here = La persona a quien busca no está aquí | La persona quien busca no está aquí | La persona a quien busca no es aquí | La persona a quien buscas no está aquí
Those who arrived late couldn't come in = Los que llegaron tarde no pudieron entrar | Lo que llegaron tarde no pudieron entrar | Los cuales llegaron tarde no pudieron entrar | Los que llegaron tarde no podieron entrar
The chair you're (tú, to a boy) sitting on is broken = La silla en la que estás sentado está rota | La silla que estás sentado en está rota | La silla en la que estás sentado es rota | La silla en el que estás sentado está rota
The bakery that is on the corner makes the best bread = La panadería que está en la esquina hace el mejor pan | La panadería que es en la esquina hace el mejor pan | La panadería quien está en la esquina hace el mejor pan | La panadería que está en la esquina hace el más mejor pan
That's the teacher (m.) whose class I liked the most = Ese es el maestro cuya clase me gustó más | Ese es el maestro cuyo clase me gustó más | Ese es el maestro que su clase me gustó más | Ese es el maestro cuya clase me gusté más
I found what I was looking for = Encontré lo que estaba buscando | Encontré que estaba buscando | Encontré lo cual estaba buscando | Encontré lo que estaba buscado
My grandmother, to whom I owe so much, turned ninety = Mi abuela, a quien le debo tanto, cumplió noventa años | Mi abuela, quien le debo tanto, cumplió noventa años | Mi abuela, a quien la debo tanto, cumplió noventa años | Mi abuela, a cuya le debo tanto, cumplió noventa años
--- C
// --- que: things and people ---
the car that I bought = el carro que compré | el carro quien compré | el carro compré | el carro lo que compré
the teacher (m.) who helps us = el maestro que nos ayuda | el maestro quien nos ayuda | el maestro cual nos ayuda | el maestro que nos ayudan
the songs that I like = las canciones que me gustan | las canciones que me gusta | las canciones quienes me gustan | las canciones me gustan
the kids who play in the street = los niños que juegan en la calle | los niños quienes juegan en la calle | los niños que juega en la calle | los niños lo que juegan en la calle
the city that we visited = la ciudad que visitamos | la ciudad quien visitamos | la ciudad visitamos | la ciudad lo que visitamos
the man who called you (informal) = el hombre que te llamó | el hombre quien te llamó | el hombre que te llamaste | el hombre cuyo te llamó
the food that you (informal) made = la comida que hiciste | la comida hiciste | la comida que hizo | la comida lo que hiciste
the dogs that bark at night = los perros que ladran de noche | los perros que ladra de noche | los perros quienes ladran de noche | los perros lo que ladran de noche
the man I saw = el hombre que vi | el hombre quien vi | el hombre vi | el hombre lo que vi
the people who were at the party = la gente que estaba en la fiesta | la gente que estaban en la fiesta | la gente quienes estaban en la fiesta | la gente lo que estaba en la fiesta
// --- quien, quienes ---
the girl I study with = la chica con quien estudio | la chica con quienes estudio | la chica quien estudio con | la chica con quien estudias
the friends I play with = los amigos con quienes juego | los amigos con quien juego | los amigos quienes juego con | los amigos con que juego
the man I work for = el hombre para quien trabajo | el hombre para quienes trabajo | el hombre quien trabajo para | el hombre para que trabajo
the people I talk to = las personas con quienes hablo | las personas con quien hablo | las personas que hablo con | las personas quienes hablo
the boy I'm thinking about = el chico en quien pienso | el chico quien pienso en | el chico que pienso en | el chico en quienes pienso
my cousins, who live in Lima = mis primos, quienes viven en Lima | mis primos, quien vive en Lima | mis primos, quienes vive en Lima | mis primos, cuyos viven en Lima
Whoever wants to come can come = Quien quiera venir puede venir | Que quiera venir puede venir | Lo que quiera venir puede venir | Quien quiera venir pueden venir
the woman I gave the keys to = la mujer a quien le di las llaves | la mujer quien le di las llaves | la mujer a quien la di las llaves | la mujer a quienes le di las llaves
the actress we met = la actriz a quien conocimos | la actriz quien conocimos | la actriz a quienes conocimos | la actriz cuya conocimos
the students the teacher congratulated = los estudiantes a quienes felicitó el maestro | los estudiantes quienes felicitó el maestro | los estudiantes a quien felicitó el maestro | los estudiantes cuyos felicitó el maestro
// --- lo que, lo cual ---
what you (informal) need (the thing that) = lo que necesitas | que necesitas | el que necesitas | lo cual necesitas
what we did (the thing that) = lo que hicimos | que hicimos | lo cual hicimos | el que hicimos
everything I know = todo lo que sé | todo que sé | todo lo cual sé | todo el que sé
That's what they want = Eso es lo que quieren | Eso es que quieren | Eso es lo cual quieren | Eso es el que quieren
What worries me is the exam = Lo que me preocupa es el examen | Que me preocupa es el examen | Lo cual me preocupa es el examen | Lo que me preocupo es el examen
What I need is time = Lo que necesito es tiempo | Que necesito es tiempo | Lo cual necesito es tiempo | El que necesito es tiempo
I don't understand what she says = No entiendo lo que dice | No entiendo que dice | No entiendo lo cual dice | No entiendo el que dice
He didn't call, which made me angry = No llamó, lo cual me enojó | No llamó, el cual me enojó | No llamó, cual me enojó | No llamó, la cual me enojó
Do what the teacher (f.) says (informal) = Haz lo que dice la maestra | Haz que dice la maestra | Haz lo cual dice la maestra | Haga lo que dice la maestra
// --- el que, la que, los que, las que ---
the one I want (the bike) = la que quiero | el que quiero | lo que quiero | la cual quiero
the one he bought (the car) = el que compró | la que compró | lo que compró | el cual compró
the ones we saw (the movies) = las que vimos | los que vimos | lo que vimos | las cuales vimos
the ones who won (the players, m.) = los que ganaron | las que ganaron | lo que ganaron | los cuales ganaron
the one who sings (a woman) = la que canta | el que canta | lo que canta | la cual canta
Those who study will pass = Los que estudien aprobarán | Lo que estudien aprobarán | Los cuales estudien aprobarán | Los que estudien aprobará
My phone is newer than the one you (informal) have = Mi celular es más nuevo que el que tienes | Mi celular es más nuevo que lo que tienes | Mi celular es más nuevo que la que tienes | Mi celular es más nuevo que el cual tienes
This house is bigger than the one we had = Esta casa es más grande que la que teníamos | Esta casa es más grande que el que teníamos | Esta casa es más grande que lo que teníamos | Esta casa es más grande que la cual teníamos
She isn't the one who called = Ella no es la que llamó | Ella no es lo que llamó | Ella no es la cual llamó | Ella no es el que llamó
They (the boys) aren't the ones I invited = No son los que invité | No son lo que invité | No son los cuales invité | No son los quienes invité
// --- after a preposition: el que, el cual ---
the table I left my keys on = la mesa en la que dejé mis llaves | la mesa en el que dejé mis llaves | la mesa que dejé mis llaves en | la mesa en quien dejé mis llaves
the knife I cut the bread with = el cuchillo con el que corté el pan | el cuchillo con la que corté el pan | el cuchillo que corté el pan con | el cuchillo con quien corté el pan
the company I work for = la empresa para la que trabajo | la empresa para el que trabajo | la empresa que trabajo para | la empresa para lo que trabajo
the problems we talked about = los problemas de los que hablamos | los problemas de las que hablamos | los problemas que hablamos de | los problemas de lo que hablamos
the reason for which = la razón por la cual | la razón por el cual | la razón por lo cual | la razón por cual
the bridges under which the river flows = los puentes debajo de los cuales pasa el río | los puentes debajo de las cuales pasa el río | los puentes debajo de cuales pasa el río | los puentes debajo de lo cual pasa el río
the windows through which we saw the sea = las ventanas por las cuales vimos el mar | las ventanas por los cuales vimos el mar | las ventanas por cuales vimos el mar | las ventanas que vimos el mar por
the tree next to which we ate = el árbol junto al cual comimos | el árbol junto a la cual comimos | el árbol junto a cual comimos | el árbol que comimos junto a
the house I grew up in = la casa en la que crecí | la casa en el que crecí | la casa que crecí en | la casa en quien crecí
My sister's friend, who is very nice, came = La amiga de mi hermana, la cual es muy simpática, vino | La amiga de mi hermana, el cual es muy simpática, vino | La amiga de mi hermana, lo cual es muy simpática, vino | La amiga de mi hermana, cual es muy simpática, vino
// --- en que: time and manner ---
the way he talks = la manera en que habla | la manera que habla en | la manera en quien habla | la manera en cual habla
the year I was born = el año en que nací | el año en quien nací | el año que nací en | el año en cual nací
the moment he arrived = el momento en que llegó | el momento en quien llegó | el momento que llegó en | el momento en cual llegó
the reason why they left = la razón por la que se fueron | la razón por el que se fueron | la razón porque se fueron | la razón por quien se fueron
// --- cuyo, cuya, cuyos, cuyas ---
the boy whose dog is lost = el niño cuyo perro está perdido | el niño cuya perro está perdido | el niño que su perro está perdido | el niño quien perro está perdido
the girl whose bike is red = la niña cuya bicicleta es roja | la niña cuyo bicicleta es roja | la niña cuyas bicicleta es roja | la niña que su bicicleta es roja
the man whose children study here = el hombre cuyos hijos estudian aquí | el hombre cuyo hijos estudian aquí | el hombre cuyas hijos estudian aquí | el hombre que sus hijos estudian aquí
the woman whose daughters sing = la mujer cuyas hijas cantan | la mujer cuya hijas cantan | la mujer cuyos hijas cantan | la mujer que sus hijas cantan
the country whose capital is Lima = el país cuya capital es Lima | el país cuyo capital es Lima | el país que su capital es Lima | el país quien capital es Lima
the store whose prices are low = la tienda cuyos precios son bajos | la tienda cuya precios son bajos | la tienda cuyas precios son bajos | la tienda que sus precios son bajos
the author whose novel I read = el autor cuya novela leí | el autor cuyo novela leí | el autor de quien novela leí | el autor que su novela leí
the students whose parents came = los estudiantes cuyos padres vinieron | los estudiantes cuyo padres vinieron | los estudiantes cuyas padres vinieron | los estudiantes que sus padres vinieron
the singer (f.) whose songs I like = la cantante cuyas canciones me gustan | la cantante cuya canciones me gustan | la cantante cuyos canciones me gustan | la cantante cuyas canciones me gusta
the friend at whose house we slept = el amigo en cuya casa dormimos | el amigo en cuyo casa dormimos | el amigo cuya casa dormimos en | el amigo en que su casa dormimos
// --- donde, adonde ---
the beach where we swam = la playa donde nadamos | la playa que nadamos | la playa adonde nadamos | la playa cuando nadamos
the place where you (informal) work = el lugar donde trabajas | el lugar que trabajas | el lugar adonde trabajas | el lugar quien trabajas
the town we're going to = el pueblo adonde vamos | el pueblo que vamos | el pueblo que vamos a | el pueblo cuando vamos
the restaurant where they met = el restaurante donde se conocieron | el restaurante que se conocieron | el restaurante adonde se conocieron | el restaurante cuando se conocieron
// --- questions and negatives ---
Is this the book you (informal) were looking for? = ¿Es este el libro que buscabas? | ¿Es este el libro quien buscabas? | ¿Es este el libro buscabas? | ¿Es este el libro lo que buscabas?
Are these the shoes you (informal) want? = ¿Son estos los zapatos que quieres? | ¿Son estos los zapatos quienes quieres? | ¿Son estos los zapatos quieres? | ¿Son estos los zapatos lo que quieres?
Who is the girl you (informal) were talking to? = ¿Quién es la chica con la que hablabas? | ¿Quién es la chica que hablabas con? | ¿Quién es la chica con lo que hablabas? | ¿Quién es la chica con el que hablabas?
Who is the man whose car is outside? = ¿Quién es el hombre cuyo carro está afuera? | ¿Quién es el hombre cuya carro está afuera? | ¿Quién es el hombre que su carro está afuera? | ¿Quién es el hombre cuyo carro es afuera?
What's the name of the store where you (informal) bought it? = ¿Cómo se llama la tienda donde lo compraste? | ¿Cómo se llama la tienda que lo compraste? | ¿Cómo se llama la tienda adonde lo compraste? | ¿Cómo se llama la tienda cuando lo compraste?
Where is the jacket I lent you (informal)? = ¿Dónde está la chaqueta que te presté? | ¿Dónde está la chaqueta te presté? | ¿Dónde está la chaqueta quien te presté? | ¿Dónde está la chaqueta que me prestaste?
I don't like the shirt you (informal) bought = No me gusta la camisa que compraste | No me gusta la camisa compraste | No me gusta la camisa quien compraste | No me gustan la camisa que compraste
There's nothing I can do = No hay nada que pueda hacer | No hay nada lo que pueda hacer | No hay nada quien pueda hacer | No hay nada que puedo hacer
That's not what I meant = Eso no es lo que quise decir | Eso no es que quise decir | Eso no es lo cual quise decir | Eso no es el que quise decir
I didn't find anything I liked = No encontré nada que me gustara | No encontré nada lo que me gustara | No encontré nada que me gustaba | No encontré nada quien me gustara

=== es-reported | Reported speech: she said that..., he asked me if... | El estilo indirecto: dijo que..., me preguntó si...
--- A
// --- statements: the present becomes the imperfect ---
He said he was tired = Dijo que estaba cansado | Dijo que era cansado | Dijo que estaba cansada | Dijo que estuviera cansado
She said she lived in Bogotá = Dijo que vivía en Bogotá | Dijo que viviera en Bogotá | Dijo que vivías en Bogotá | Dijo si vivía en Bogotá
They said they had a lot of homework = Dijeron que tenían mucha tarea | Dijeron que tuvieran mucha tarea | Dijeron que teníamos mucha tarea | Dijeron que tenían mucho tarea
I said I was hungry = Dije que tenía hambre | Dije que estaba hambre | Dije que tuviera hambre | Dijo que tenía hambre
My mom said she was working = Mi mamá dijo que estaba trabajando | Mi mamá dijo que estuviera trabajando | Mi mamá dijo que estaba trabajado | Mi mamá dijo que estabas trabajando
// --- the preterite becomes had done ---
He said he had arrived = Dijo que había llegado | Dijo que habría llegado | Dijo que hubiera llegado | Dijo que había llegada
She told me she had seen the movie = Me dijo que había visto la película | Me dijo que hubiera visto la película | Me dijo que había veído la película | Le dijo que había visto la película
They said they had already eaten = Dijeron que ya habían comido | Dijeron que ya hubieran comido | Dijeron que ya habíamos comido | Dijeron que ya habían comidos
He told us he had lost his phone = Nos dijo que había perdido su celular | Nos dijo que había perdido mi celular | Nos dijo que hubiera perdido su celular | Los dijo que había perdido su celular
// --- will becomes would ---
He said he would come = Dijo que vendría | Dijo que vendrías | Dijo que viniera | Dijo que vendré
She said she would call me = Dijo que me llamaría | Dijo que me llamara | Dijo que la llamaría | Dijo que me llamarías
They promised they would help us = Prometieron que nos ayudarían | Prometieron que nos ayudaran | Prometieron que los ayudarían | Prometieron que nos ayudaríamos
I told you (informal) it would rain = Te dije que llovería | Te dije que lloviera | Te dije que lloverías | Le dije que llovería
// --- questions: si, and question words with accents ---
He asked me if I was ready = Me preguntó si estaba listo | Me preguntó que estaba listo | Me preguntó si era listo | Me preguntó si estuviera listo || Me preguntó si estaba lista | Me preguntó que estaba lista | Me preguntó si era lista | Me preguntó si estuviera lista
She asked if we wanted to go = Preguntó si queríamos ir | Preguntó que queríamos ir | Preguntó si quisiéramos ir | Preguntó si querían ir
They asked me where I lived = Me preguntaron dónde vivía | Me preguntaron si dónde vivía | Me preguntaron dónde viviera | Me preguntaron dónde vivías
He asked me what time it was = Me preguntó qué hora era | Me preguntó qué hora fuera | Me preguntó si qué hora era | Me preguntó qué hora estaba
The teacher (f.) asked us why we hadn't done the homework = La maestra nos preguntó por qué no habíamos hecho la tarea | La maestra nos preguntó porque no habíamos hecho la tarea | La maestra nos preguntó por qué no hubiéramos hecho la tarea | La maestra nos preguntó por qué no habíamos hacido la tarea
I asked her how she was = Le pregunté cómo estaba | Le pregunté cómo era | La pregunté cómo estaba | Le pregunté cómo estuviera
My dad asked me who had called = Mi papá me preguntó quién había llamado | Mi papá me preguntó quién hubiera llamado | Mi papá me preguntó si quién había llamado | Mi papá me preguntó quién había llamada
// --- commands and requests: que + past subjunctive ---
She told me to wait = Me dijo que esperara | Me dijo que esperaba | Me dijo que esperaría | Le dijo que esperara
He asked us to be quiet = Nos pidió que nos calláramos | Nos pidió que nos callábamos | Nos pidió que se callaran | Nos pidió que callarnos
My parents told me not to come back late = Mis papás me dijeron que no volviera tarde | Mis papás me dijeron que no volvía tarde | Mis papás me dijeron que no volvería tarde | Mis papás me dijeron que no volvieran tarde
The doctor told her to rest = El médico le dijo que descansara | El médico la dijo que descansara | El médico le dijo que descansaba | El médico le dijo que descansaría
I asked them to close the door = Les pedí que cerraran la puerta | Les pedí que cerraban la puerta | Los pedí que cerraran la puerta | Les pedí que cerraran el puerta
// --- reporting now: the present subjunctive stays ---
Tell them to wait for me (informal) = Diles que me esperen | Diles que me esperan | Dile que me esperen | Diles que me esperar
He says you (informal) should call him tomorrow = Dice que lo llames mañana | Dice que lo llamas mañana | Dice que lo llamaras mañana | Dice que la llames mañana
// --- explain, tell, promise, let know, warn ---
She explained that the store was closed = Explicó que la tienda estaba cerrada | Explicó si la tienda estaba cerrada | Explicó que la tienda estuviera cerrada | Explicó que la tienda estaba cerrado
He told us (contar) that he had met a famous actor = Nos contó que había conocido a un actor famoso | Nos contó que hubiera conocido a un actor famoso | Nos contó que había conocida a un actor famoso | Los contó que había conocido a un actor famoso
She promised she wouldn't tell anyone = Prometió que no se lo diría a nadie | Prometió que no se lo dijera a nadie | Prometió que no se lo diría a alguien | Prometió que no le lo diría a nadie
They let us know (avisar) that the flight was delayed = Nos avisaron que el vuelo estaba retrasado | Nos avisaron que el vuelo era retrasado | Nos avisaron que el vuelo estuviera retrasado | Los avisaron que el vuelo estaba retrasado
He answered that he didn't know = Contestó que no sabía | Contestó que no supiera | Contestó si no sabía | Contestó que no sabías
I warned you (informal) that it was dangerous = Te advertí que era peligroso | Te advertí que fuera peligroso | Te advertí si era peligroso | Le advertí que era peligroso
He admitted that he had lied = Admitió que había mentido | Admitió que hubiera mentido | Admitió que había mentida | Admitió que había mintido
She explained to us how to get there = Nos explicó cómo llegar | Los explicó cómo llegar | Nos explicó qué llegar | Nos explicó cómo a llegar
// --- time words change ---
He said he would come the next day = Dijo que vendría al día siguiente | Dijo que viniera al día siguiente | Dijo que vendrías al día siguiente | Dijo que vendría al día anterior
She said she had been there the day before = Dijo que había estado allí el día anterior | Dijo que había sido allí el día anterior | Dijo que hubiera estado allí el día anterior | Dijo que había estado allí el día siguiente
He told me that he liked that place = Me dijo que le gustaba ese lugar | Me dijo que lo gustaba ese lugar | Me dijo que le gustara ese lugar | Me dijo que me gustaba ese lugar
// --- from direct to reported ---
"I'm sick." She said that... = Dijo que estaba enferma | Dijo que era enferma | Dijo que estaba enfermo | Dijo que estuviera enferma
"We're leaving." They said that... = Dijeron que se iban | Dijeron que nos íbamos | Dijeron que se fueran | Dijeron que iban se
"Close the window." He told me to... = Me dijo que cerrara la ventana | Me dijo que cerraba la ventana | Me dijo que cerraría la ventana | Me dijo que cerrar la ventana
"Do you speak English?" She asked me... = Me preguntó si hablaba inglés | Me preguntó que hablaba inglés | Me preguntó si hablara inglés | Me preguntó si hablabas inglés
"Where is the station?" He asked... = Preguntó dónde estaba la estación | Preguntó dónde era la estación | Preguntó si dónde estaba la estación | Preguntó dónde estuviera la estación
"I'll be late." She said... = Dijo que llegaría tarde | Dijo que llegara tarde | Dijo que llegarías tarde | Dijo si llegaría tarde
"I bought a car." He said... = Dijo que había comprado un carro | Dijo que hubiera comprado un carro | Dijo que habría comprado un carro | Dijo que había comprada un carro
"Don't touch anything." The guide told us... = El guía nos dijo que no tocáramos nada | El guía nos dijo que no tocábamos nada | El guía nos dijo que no tocáramos algo | El guía nos dijo que no tocaran nada
"Can you help me?" She asked me... = Me preguntó si podía ayudarla | Me preguntó si pudiera ayudarla | Me preguntó que podía ayudarla | Me preguntó si podía ayudarlo
"Have you finished?" He asked us... = Nos preguntó si habíamos terminado | Nos preguntó si hubiéramos terminado | Nos preguntó que habíamos terminado | Nos preguntó si habían terminado
"Call me tomorrow." She told him... = Le dijo que la llamara al día siguiente | Le dijo que la llamaba al día siguiente | Le dijo que la llamaría al día siguiente | La dijo que la llamara al día siguiente
"I'm going to study medicine." She told me... = Me dijo que iba a estudiar medicina | Me dijo que fuera a estudiar medicina | Me dijo que iba estudiar medicina | Me dijo que iba a estudiando medicina
--- B
My friend told me she had broken up with her boyfriend = Mi amiga me dijo que había terminado con su novio | Mi amiga me dijo que hubiera terminado con su novio | Mi amiga me dijo que había terminada con su novio | Mi amiga me dijo que había terminado con mi novio
The teacher (m.) told us to open our books = El maestro nos dijo que abriéramos los libros | El maestro nos dijo que abríamos los libros | El maestro nos dijo que abrieran los libros | El maestro los dijo que abriéramos los libros
She asked me if I liked Mexican food = Me preguntó si me gustaba la comida mexicana | Me preguntó si me gustara la comida mexicana | Me preguntó que me gustaba la comida mexicana | Me preguntó si le gustaba la comida mexicana
I told him I couldn't go because I was sick = Le dije que no podía ir porque estaba enfermo | Lo dije que no podía ir porque estaba enfermo | Le dije que no pudiera ir porque estaba enfermo | Le dije que no podía ir porque era enfermo || Le dije que no podía ir porque estaba enferma | Lo dije que no podía ir porque estaba enferma | Le dije que no pudiera ir porque estaba enferma | Le dije que no podía ir porque era enferma
They told us they were watching a movie = Nos dijeron que estaban viendo una película | Nos dijeron que estuvieran viendo una película | Nos dijeron que estábamos viendo una película | Los dijeron que estaban viendo una película
My mom asked me if I had brushed my teeth = Mi mamá me preguntó si me había lavado los dientes | Mi mamá me preguntó si había me lavado los dientes | Mi mamá me preguntó si me hubiera lavado los dientes | Mi mamá me preguntó que me había lavado los dientes
He told me not to worry and that everything would be fine = Me dijo que no me preocupara y que todo saldría bien | Me dijo que no me preocupaba y que todo saldría bien | Me dijo que no me preocupara y que todo saliera bien | Me dijo que no se preocupara y que todo saldría bien
The waiter asked us what we wanted to drink = El mesero nos preguntó qué queríamos tomar | El mesero nos preguntó si qué queríamos tomar | El mesero nos preguntó qué quisiéramos tomar | El mesero nos preguntó qué querían tomar
She explained that she hadn't come because her car had broken down = Explicó que no había venido porque se le había descompuesto el carro | Explicó que no hubiera venido porque se le había descompuesto el carro | Explicó que no había venido porque se la había descompuesto el carro | Explicó que no había venido porque le había descompuesto el carro
My brother promised me he would clean his room = Mi hermano me prometió que limpiaría su cuarto | Mi hermano me prometió que limpiara su cuarto | Mi hermano me prometió que limpiaré su cuarto | Mi hermano me prometió que limpiaría tu cuarto
I asked the man where the bathroom was = Le pregunté al señor dónde estaba el baño | Le pregunté al señor dónde era el baño | Le pregunté a el señor dónde estaba el baño | Le pregunté al señor si dónde estaba el baño
She told us she preferred to stay home = Nos dijo que prefería quedarse en casa | Nos dijo que prefería quedarnos en casa | Nos dijo que prefiriera quedarse en casa | Nos dijo que prefería se quedar en casa
He let me know he would arrive at eight = Me avisó que llegaría a las ocho | Me avisó que llegara a las ocho | Me avisó que llegaría en las ocho | Me avisó que llegarías a las ocho
They asked us to send them the photos = Nos pidieron que les mandáramos las fotos | Nos pidieron que los mandáramos las fotos | Nos pidieron que les mandábamos las fotos | Nos pidieron que les mandaran las fotos
My grandmother always told me that I was her favorite = Mi abuela siempre me decía que yo era su favorito | Mi abuela siempre me decía que yo fuera su favorito | Mi abuela siempre me decía que yo estaba su favorito | Mi abuela siempre me decía que yo era mi favorito || Mi abuela siempre me decía que yo era su favorita | Mi abuela siempre me decía que yo fuera su favorita | Mi abuela siempre me decía que yo estaba su favorita | Mi abuela siempre me decía que yo era mi favorita
The coach told us we had played better than ever = El entrenador nos dijo que habíamos jugado mejor que nunca | El entrenador nos dijo que hubiéramos jugado mejor que nunca | El entrenador nos dijo que habíamos jugado más mejor que nunca | El entrenador nos dijo que habíamos jugado mejor que siempre
I asked my sister if she could lend me her dress = Le pregunté a mi hermana si podía prestarme su vestido | Le pregunté a mi hermana si pudiera prestarme su vestido | Le pregunté a mi hermana que podía prestarme su vestido | Le pregunté a mi hermana si podía prestarle su vestido
He told me he had been studying all night = Me dijo que había estado estudiando toda la noche | Me dijo que había sido estudiando toda la noche | Me dijo que hubiera estado estudiando toda la noche | Me dijo que había estado estudiado toda la noche
She said that if she had money, she would buy a car = Dijo que si tuviera dinero, compraría un carro | Dijo que si tendría dinero, compraría un carro | Dijo que si tuviera dinero, compraré un carro | Dijo que si tuviera dinero, compraría a un carro
My parents told me to call them when I arrived = Mis papás me dijeron que los llamara cuando llegara | Mis papás me dijeron que los llamaba cuando llegara | Mis papás me dijeron que los llamara cuando llegaría | Mis papás me dijeron que me llamara cuando llegara
The guide explained that the church was very old = La guía explicó que la iglesia era muy antigua | La guía explicó que la iglesia estaba muy antigua | La guía explicó que la iglesia fuera muy antigua | La guía explicó que la iglesia era muy antiguo
She asked me why I was laughing = Me preguntó por qué me estaba riendo | Me preguntó porque me estaba riendo | Me preguntó por qué me estuviera riendo | Me preguntó por qué se estaba riendo
They told us not to sit there = Nos dijeron que no nos sentáramos ahí | Nos dijeron que no nos sentábamos ahí | Nos dijeron que no se sentaran ahí | Nos dijeron que no sentarnos ahí
I told you (informal) I didn't like coffee! = ¡Te dije que no me gustaba el café! | ¡Te dije que no me gustara el café! | ¡Te dije que no te gustaba el café! | ¡Te dije que no me gusté el café!
He asked me what I had done on the weekend = Me preguntó qué había hecho el fin de semana | Me preguntó qué hubiera hecho el fin de semana | Me preguntó qué había hacido el fin de semana | Me preguntó si qué había hecho el fin de semana
My teacher (f.) told me that my essay was better than last time = Mi maestra me dijo que mi ensayo era mejor que la última vez | Mi maestra me dijo que mi ensayo fuera mejor que la última vez | Mi maestra me dijo que su ensayo era mejor que la última vez | Mi maestra me dijo que mi ensayo era más mejor que la última vez
We promised the teacher (f.) that we would arrive on time = Le prometimos a la maestra que llegaríamos a tiempo | La prometimos a la maestra que llegaríamos a tiempo | Le prometimos a la maestra que llegáramos a tiempo | Le prometimos a la maestra que llegarían a tiempo
They asked if they could come in = Preguntaron si podían entrar | Preguntaron que podían entrar | Preguntaron si pudieran entrar | Preguntaron si podíamos entrar
He told his son to put on his jacket = Le dijo a su hijo que se pusiera la chaqueta | Le dijo a su hijo que se ponía la chaqueta | Le dijo a su hijo que se pondría la chaqueta | Lo dijo a su hijo que se pusiera la chaqueta
She told me she had never been to the beach = Me dijo que nunca había ido a la playa | Me dijo que nunca hubiera ido a la playa | Me dijo que nunca había ida a la playa | Me dijo que nunca había ido en la playa
I explained to him that I was busy = Le expliqué que estaba ocupado | Lo expliqué que estaba ocupado | Le expliqué que era ocupado | Le expliqué que estuviera ocupado || Le expliqué que estaba ocupada | Lo expliqué que estaba ocupada | Le expliqué que era ocupada | Le expliqué que estuviera ocupada
They warned us not to swim in that river = Nos advirtieron que no nadáramos en ese río | Nos advirtieron que no nadábamos en ese río | Nos advirtieron que no nadaran en ese río | Nos advirtieron que no nadáramos en esa río
He asked me how long I had been living there = Me preguntó cuánto tiempo llevaba viviendo allí | Me preguntó cuánto tiempo llevara viviendo allí | Me preguntó cuánto tiempo llevaba vivido allí | Me preguntó si cuánto tiempo llevaba viviendo allí
My friend said she was going to the store and asked if I needed anything = Mi amiga dijo que iba a la tienda y me preguntó si necesitaba algo | Mi amiga dijo que fuera a la tienda y me preguntó si necesitaba algo | Mi amiga dijo que iba a la tienda y me preguntó que necesitaba algo | Mi amiga dijo que iba a la tienda y me preguntó si necesitara algo
She told me she didn't remember my name = Me dijo que no se acordaba de mi nombre | Me dijo que no se acordara de mi nombre | Me dijo que no me acordaba de mi nombre | Me dijo que no se acordaba de su nombre
He told us that he had to leave early = Nos dijo que tenía que irse temprano | Nos dijo que tuviera que irse temprano | Nos dijo que tenía que irnos temprano | Nos dijo que tenía irse temprano
The police officer asked us to show him our passports = El policía nos pidió que le mostráramos nuestros pasaportes | El policía nos pidió que lo mostráramos nuestros pasaportes | El policía nos pidió que le mostrábamos nuestros pasaportes | El policía nos pidió que le mostráramos sus pasaportes
They told me the party had been canceled = Me dijeron que la fiesta se había cancelado | Me dijeron que la fiesta había cancelado | Me dijeron que la fiesta se hubiera cancelado | Me dijeron que la fiesta se había cancelada
--- C
// --- he said that...: the present becomes the imperfect ---
You (tú, to a boy) said you were sick = Dijiste que estabas enfermo | Dijiste que estuvieras enfermo | Dijiste que eras enfermo | Dijiste que estaba enfermo
He said he worked at a bank = Dijo que trabajaba en un banco | Dijo que trabajara en un banco | Dijo que trabajaba a un banco | Dijo que trabajabas en un banco
We said we were ready = Dijimos que estábamos listos | Dijimos que éramos listos | Dijimos que estuviéramos listos | Dijeron que estábamos listos || Dijimos que estábamos listas | Dijimos que éramos listas | Dijimos que estuviéramos listas | Dijeron que estábamos listas
You (you all) said you had time = Dijeron que tenían tiempo | Dijeron que tuvieran tiempo | Dijeron que teníamos tiempo | Dijimos que tenían tiempo
They said they knew the way = Dijeron que sabían el camino | Dijeron que supieran el camino | Dijeron que sabíamos el camino | Dijeron si sabían el camino
She said she didn't like fish = Dijo que no le gustaba el pescado | Dijo que no la gustaba el pescado | Dijo que no le gustara el pescado | Dijo que no me gustaba el pescado
They told me they were Colombian = Me dijeron que eran colombianos | Me dijeron que estaban colombianos | Me dijeron que fueran colombianos | Me dijeron que éramos colombianos
// --- the preterite becomes had done ---
I said I had finished = Dije que había terminado | Dije que hubiera terminado | Dijo que había terminado | Dije que había terminada
You (informal) said you had seen him = Dijiste que lo habías visto | Dijiste que lo hubieras visto | Dijiste que lo habías veído | Dijiste que lo había visto
She said she had called = Dijo que había llamado | Dijo que hubiera llamado | Dijo que habría llamado | Dijo que había llamada
We said we had paid = Dijimos que habíamos pagado | Dijimos que hubiéramos pagado | Dijimos que habían pagado | Dijimos que habíamos pagados
They said they had gone out = Dijeron que habían salido | Dijeron que hubieran salido | Dijeron que habían salidos | Dijeron que habíamos salido
You (you all) said you had read it (the book) = Dijeron que lo habían leído | Dijeron que lo hubieran leído | Dijeron que la habían leído | Dijeron que lo habían leyido
They said they had been working = Dijeron que habían estado trabajando | Dijeron que habían sido trabajando | Dijeron que hubieran estado trabajando | Dijeron que habían estado trabajado
She said she had never been to Europe = Dijo que nunca había estado en Europa | Dijo que nunca hubiera estado en Europa | Dijo que nunca había sido en Europa | Dijo que nunca había estada en Europa
// --- will becomes would ---
I said I would help = Dije que ayudaría | Dije que ayudara | Dijo que ayudaría | Dije que ayudarías
You (informal) said you would call = Dijiste que llamarías | Dijiste que llamaras | Dijiste que llamaría | Dijiste que llamaríamos
He said it would be easy = Dijo que sería fácil | Dijo que fuera fácil | Dijo que serías fácil | Dijo si sería fácil
We said we would go = Dijimos que iríamos | Dijimos que fuéramos | Dijimos que irían | Dijimos que vayamos
They said they would come back = Dijeron que volverían | Dijeron que volvieran | Dijeron que volveríamos | Dijeron que vuelvan
You (you all) promised you would bring food = Prometieron que traerían comida | Prometieron que trajeran comida | Prometieron que traeríamos comida | Prometieron que trairían comida
She said she would have time = Dijo que tendría tiempo | Dijo que tuviera tiempo | Dijo que tenería tiempo | Dijo que tendrías tiempo
He said that if he had time, he would come = Dijo que si tuviera tiempo, vendría | Dijo que si tendría tiempo, vendría | Dijo que si tuviera tiempo, viniera | Dijo que si tuviera tiempo, vendrá
// --- yes/no questions: si ---
She asked you (informal) if you wanted coffee = Te preguntó si querías café | Te preguntó que querías café | Te preguntó si quisieras café | Le preguntó si querías café
I asked him if he had a car = Le pregunté si tenía carro | Lo pregunté si tenía carro | Le pregunté que tenía carro | Le pregunté si tuviera carro
They asked us if we were hungry = Nos preguntaron si teníamos hambre | Nos preguntaron si estábamos hambre | Nos preguntaron que teníamos hambre | Nos preguntaron si tuviéramos hambre
We asked them if they had seen the movie = Les preguntamos si habían visto la película | Los preguntamos si habían visto la película | Les preguntamos si hubieran visto la película | Les preguntamos que habían visto la película
You (you all) asked me if I could come = Me preguntaron si podía venir | Me preguntaron si pudiera venir | Me preguntaron que podía venir | Me preguntaron si podían venir
He asked her if she would come = Le preguntó si vendría | Le preguntó si viniera | La preguntó si vendría | Le preguntó que vendría
// --- questions with question words ---
She asked me where I worked = Me preguntó dónde trabajaba | Me preguntó si dónde trabajaba | Me preguntó dónde trabajara | Me preguntó dónde trabajabas
I asked him how old he was = Le pregunté cuántos años tenía | Le pregunté cuántos años era | Le pregunté cuántos años tuviera | Le pregunté si cuántos años tenía
They asked us when we would arrive = Nos preguntaron cuándo llegaríamos | Nos preguntaron cuándo llegáramos | Nos preguntaron si cuándo llegaríamos | Nos preguntaron cuándo llegarían
He asked what we wanted = Preguntó qué queríamos | Preguntó qué quisiéramos | Preguntó lo qué queríamos | Preguntó si qué queríamos
She asked me why I was sad = Me preguntó por qué estaba triste | Me preguntó porque estaba triste | Me preguntó por qué era triste | Me preguntó por qué estuviera triste
She asked me what I would do = Me preguntó qué haría | Me preguntó qué hiciera | Me preguntó si qué haría | Me preguntó qué harías
I asked the teacher (m.) when the exam was = Le pregunté al maestro cuándo era el examen | Le pregunté al maestro cuándo estaba el examen | Le pregunté a el maestro cuándo era el examen | Le pregunté al maestro cuándo fuera el examen
// --- told someone to...: every person ---
She told me to sit down = Me dijo que me sentara | Me dijo que me sentaba | Me dijo que se sentara | Me dijo que me sentaría
I told you (informal) to be careful = Te dije que tuvieras cuidado | Te dije que tenías cuidado | Te dije que tendrías cuidado | Te dije que tuviera cuidado
He told us to wait outside = Nos dijo que esperáramos afuera | Nos dijo que esperábamos afuera | Nos dijo que esperaran afuera | Nos dijo que esperaríamos afuera
We told them to come in = Les dijimos que entraran | Les dijimos que entraban | Los dijimos que entraran | Les dijimos que entráramos
They told me not to call so late = Me dijeron que no llamara tan tarde | Me dijeron que no llamaba tan tarde | Me dijeron que no llamaría tan tarde | Me dijeron que no llamaran tan tarde
The teacher (f.) told them to be quiet = La maestra les dijo que se callaran | La maestra les dijo que se callaban | La maestra los dijo que se callaran | La maestra les dijo que nos calláramos
I asked you (you all) to help me = Les pedí que me ayudaran | Les pedí que me ayudaban | Los pedí que me ayudaran | Les pedí que me ayudarían
You (informal) asked me to wake you up = Me pediste que te despertara | Me pediste que te despertaba | Me pediste que me despertara | Me pediste que te despertaría
They told us not to say anything = Nos dijeron que no dijéramos nada | Nos dijeron que no decíamos nada | Nos dijeron que no dijéramos algo | Nos dijeron que no dijiéramos nada
// --- reporting now: present subjunctive ---
Mom says (you, tú) should come down = Mamá dice que bajes | Mamá dice que bajas | Mamá dice que bajaras | Mamá dice que baje
The doctor says I should rest = El médico dice que descanse | El médico dice que descanso | El médico dice que descansara | El médico dice que descanses
She's asking us to wait = Nos pide que esperemos | Nos pide que esperamos | Nos pide que esperáramos | Nos pide que esperen
They say they're coming tomorrow = Dicen que vienen mañana | Dicen que vengan mañana | Dicen que venimos mañana | Dicen si vienen mañana
He's asking if you (you all) want to eat = Pregunta si quieren comer | Pregunta que quieren comer | Pregunta si quieran comer | Pregunta si querían comer
My dad says not to touch his car (you all) = Mi papá dice que no toquen su carro | Mi papá dice que no tocan su carro | Mi papá dice que no tocaran su carro | Mi papá dice que no toques su carro
// --- reporting verbs ---
He explained that he was busy = Explicó que estaba ocupado | Explicó que era ocupado | Explicó que estuviera ocupado | Explicó que estaba ocupada
She told us (contar) that she had won = Nos contó que había ganado | Nos contó que hubiera ganado | Nos contó que había ganada | Los contó que había ganado
I warned him that the dog bit = Le advertí que el perro mordía | Lo advertí que el perro mordía | Le advertí que el perro mordiera | Le advertí que el perro muerdía
She let us know (avisar) she couldn't come = Nos avisó que no podía venir | Nos avisó que no pudiera venir | Los avisó que no podía venir | Nos avisó que no podíamos venir
He answered that he would think about it = Contestó que lo pensaría | Contestó que lo pensara | Contestó que la pensaría | Contestó que lo pensaríamos
She insisted that we stay = Insistió en que nos quedáramos | Insistió en que nos quedábamos | Insistió que en nos quedáramos | Insistió en que se quedaran
He suggested that I call her = Me sugirió que la llamara | Me sugirió que la llamaba | Me sugirió que la llamaría | Me sugirió que lo llamara
They reminded me to bring my passport = Me recordaron que trajera mi pasaporte | Me recordaron que traía mi pasaporte | Me recordaron que trajiera mi pasaporte | Me recordaron que trajera su pasaporte
She assured us that everything was fine = Nos aseguró que todo estaba bien | Nos aseguró que todo era bien | Nos aseguró que todo estuviera bien | Los aseguró que todo estaba bien
He repeated that he didn't know anything = Repitió que no sabía nada | Repitió que no supiera nada | Repitió que no sabía algo | Repitió que no sabía nadie
My friend told me she was pregnant = Mi amiga me dijo que estaba embarazada | Mi amiga me dijo que era embarazada | Mi amiga me dijo que estaba embarazado | Mi amiga me dijo que estuviera embarazada
// --- my, your, me, you change ---
"My car is red." He said that... = Dijo que su carro era rojo | Dijo que mi carro era rojo | Dijo que su carro fuera rojo | Dijo que su carro estaba rojo
"I love you." She told him that... = Le dijo que lo quería | Le dijo que la quería | Le dijo que lo quisiera | Le dijo que te quería
"We'll call you." They told me that... = Me dijeron que me llamarían | Me dijeron que te llamarían | Me dijeron que me llamaran | Me dijeron que nos llamarían
"Your sister is here." He told me that... = Me dijo que mi hermana estaba aquí | Me dijo que tu hermana estaba aquí | Me dijo que mi hermana era aquí | Me dijo que mi hermana estuviera aquí
"Come with me." She asked me to... = Me pidió que fuera con ella | Me pidió que fuera conmigo | Me pidió que iba con ella | Me pidió que viniera conmigo
// --- negatives, questions, other tenses ---
He said he didn't want to go = Dijo que no quería ir | Dijo que no quisiera ir | Dijo que no quería a ir | Dijo que no querías ir
What did he say? He said he was coming = ¿Qué dijo? Dijo que venía | ¿Qué dijo? Dijo que viniera | ¿Qué dijo? Dijo si venía | ¿Qué dijo? Dijo que venías
Did they tell you (you all) what time it started? = ¿Les dijeron a qué hora empezaba? | ¿Los dijeron a qué hora empezaba? | ¿Les dijeron a qué hora empezara? | ¿Les dijeron qué hora empezaba?
I didn't ask him where he lived = No le pregunté dónde vivía | No lo pregunté dónde vivía | No le pregunté dónde viviera | No le pregunté si dónde vivía
Nobody told me that the class had been canceled = Nadie me dijo que la clase se había cancelado | Nadie me dijo que la clase había cancelado | Nadie me dijo que la clase se había cancelada | Nadie me dijeron que la clase se había cancelado
He always told me that I talked too much = Siempre me decía que hablaba demasiado | Siempre me decía que hablara demasiado | Siempre me decía que hablaba demasiada | Siempre me decía que hablabas demasiado
I'll ask him if he can come = Le preguntaré si puede venir | Le preguntaré que puede venir | Le preguntaré si pueda venir | Lo preguntaré si puede venir
Tell her (informal) that I called = Dile que llamé | Dile que llame | Dila que llamé | Dígale que llamé
Ask them (informal) if they want to come = Pregúntales si quieren venir | Pregúntales que quieren venir | Pregúntales si quieran venir | Pregúntalos si quieren venir
Tell them (you all) to wait = Díganles que esperen | Díganles que esperan | Díganles que esperaran | Diles que esperen

=== es-se | The many uses of se: se habla, se me olvidó | Los usos de se: se habla, se me olvidó
--- A
// --- impersonal se: people in general ---
Spanish is spoken here = Aquí se habla español | Aquí se hablan español | Aquí habla español | Aquí se habla de español
How do you say "thank you" in Spanish? = ¿Cómo se dice "thank you" en español? | ¿Cómo se dicen "thank you" en español? | ¿Cómo dice "thank you" en español? | ¿Cómo se dice "thank you" a español?
How do you spell your (informal) name? = ¿Cómo se escribe tu nombre? | ¿Cómo se escriben tu nombre? | ¿Cómo te escribe tu nombre? | ¿Cómo escribe se tu nombre?
You eat well in this restaurant (people in general) = Se come bien en este restaurante | Se comen bien en este restaurante | Come bien en este restaurante | Se come bueno en este restaurante
You can't smoke here (no one can) = No se puede fumar aquí | No se pueden fumar aquí | No se puede fumando aquí | Se no puede fumar aquí
Life is good here (one lives well) = Se vive bien aquí | Se viven bien aquí | Vive bien aquí | Se vive bueno aquí
People say it's going to rain = Se dice que va a llover | Se dicen que va a llover | Dice que va a llover | Se dice que vaya a llover
How do you get to the station? (in general) = ¿Cómo se llega a la estación? | ¿Cómo se llegan a la estación? | ¿Cómo se llega en la estación? | ¿Cómo se llega de la estación?
// --- passive se: the verb agrees with the thing ---
Houses for sale = Se venden casas | Se vende casas | Venden se casas | Se venden casa
Room for rent = Se renta cuarto | Se rentan cuarto | Renta se cuarto | Se renta cuartos
Many cars are sold in Mexico = Se venden muchos carros en México | Se vende muchos carros en México | Venden se muchos carros en México | Se venden muchos carro en México
Workers needed = Se necesitan trabajadores | Se necesita trabajadores | Se necesitan trabajador | Necesitan se trabajadores
Where are tickets sold? = ¿Dónde se venden los boletos? | ¿Dónde se vende los boletos? | ¿Dónde venden se los boletos? | ¿Dónde se venden las boletos?
The rice is cooked for twenty minutes (recipe) = El arroz se cocina por veinte minutos | El arroz se cocinan por veinte minutos | El arroz se cocina para veinte minutos | Se cocinan el arroz por veinte minutos
The tomatoes are cut into pieces = Los tomates se cortan en pedazos | Los tomates se corta en pedazos | Los tomates cortan se en pedazos | Los tomates se cortan en pedazo
English is taught at this school = En esta escuela se enseña inglés | En esta escuela se enseñan inglés | En esta escuela enseña inglés | En esta escuela se enseña a inglés
// --- accidental se: it happened to me ---
I forgot (it slipped my mind) = se me olvidó | me se olvidó | se olvidó me | se me olvidé
I forgot my keys = Se me olvidaron las llaves | Se me olvidó las llaves | Me se olvidaron las llaves | Se te olvidaron las llaves
He dropped his phone = Se le cayó el celular | Se lo cayó el celular | Le se cayó el celular | Se le cayeron el celular
We ran out of milk = Se nos acabó la leche | Se nos acabaron la leche | Nos se acabó la leche | Se los acabó la leche
I broke the glass (by accident) = Se me rompió el vaso | Me se rompió el vaso | Se me rompí el vaso | Se me rompieron el vaso
Your (informal) wallet got lost = Se te perdió la cartera | Te se perdió la cartera | Se te perdiste la cartera | Se le perdió la cartera
They forgot the tickets = Se les olvidaron los boletos | Se les olvidó los boletos | Se los olvidaron los boletos | Les se olvidaron los boletos
Our car broke down = Se nos descompuso el carro | Se nos descompusimos el carro | Nos se descompuso el carro | Se nos descompusieron el carro
I dropped the plates = Se me cayeron los platos | Se me cayó los platos | Me se cayeron los platos | Se me caí los platos
Her pencil broke = Se le rompió el lápiz | Se la rompió el lápiz | Le se rompió el lápiz | Se le rompieron el lápiz
I had an idea (it occurred to me) = Se me ocurrió una idea | Me se ocurrió una idea | Se me ocurrí una idea | Se me ocurrieron una idea
// --- each other ---
They hugged (each other) = Se abrazaron | Se abrazó | Los abrazaron | Abrazaron se
We love each other = Nos queremos | Se queremos | Nos quieren | Queremos nos
They write to each other every week = Se escriben todas las semanas | Se escribe todas las semanas | Les escriben todas las semanas | Se escriben todos las semanas
We met at a party = Nos conocimos en una fiesta | Se conocimos en una fiesta | Conocimos en una fiesta | Nos conocemos en una fiesta
My parents call each other every day = Mis papás se llaman todos los días | Mis papás los llaman todos los días | Mis papás se llama todos los días | Mis papás nos llaman todos los días
Do you (you all) know each other? = ¿Se conocen? | ¿Se conoce? | ¿Los conocen? | ¿Nos conocen?
// --- verbs that change meaning with se ---
I'm leaving now = Ya me voy | Ya voy | Ya se voy | Ya me va
We're coming! = ¡Ya vamos! | ¡Ya nos vamos! | ¡Ya van! | ¡Ya vámonos!
They left early = Se fueron temprano | Fueron temprano | Se fue temprano | Los fueron temprano
I slept eight hours = Dormí ocho horas | Me dormí ocho horas | Durmí ocho horas | Dormí ocho hora
I fell asleep in class = Me dormí en clase | Dormí en clase | Me dormí a clase | Se dormí en clase
We stayed home = Nos quedamos en casa | Quedamos en casa | Se quedamos en casa | Nos quedamos a casa
This shirt fits me well = Esta camisa me queda bien | Esta camisa me quedo bien | Esta camisa se me queda bien | Esta camisa me queda bueno
They get along well = Se llevan bien | Llevan bien | Se lleva bien | Se llevan bueno
He took my umbrella (and left with it) = Se llevó mi paraguas | Llevó se mi paraguas | Se llevé mi paraguas | Le llevó mi paraguas
I remembered = me acordé | acordé | se acordé | me acordó
You (informal) look like your dad = Te pareces a tu papá | Pareces a tu papá | Te pareces tu papá | Te parece a tu papá
I got nervous = Me puse nervioso | Puse nervioso | Me pusé nervioso | Me pongo nervioso || Me puse nerviosa | Puse nerviosa | Me pusé nerviosa | Me pongo nerviosa
She fell asleep watching TV = Se durmió viendo la tele | Durmió viendo la tele | Se dormió viendo la tele | Se durmió viendo a la tele
The baby woke up = El bebé se despertó | El bebé se despierto | El bebé lo despertó | El bebé despertó se
Don't go yet (informal) = No te vayas todavía | No te vas todavía | No te vaya todavía | No vayas te todavía
My brother fell asleep during the movie = Mi hermano se quedó dormido durante la película | Mi hermano se quedó dormida durante la película | Mi hermano se quedó durmiendo durante la película | Mi hermano se quedé dormido durante la película
We said goodbye at the airport = Nos despedimos en el aeropuerto | Despedimos en el aeropuerto | Se despedimos en el aeropuerto | Nos despedimos al aeropuerto
--- B
Yesterday I forgot my homework at home = Ayer se me olvidó la tarea en casa | Ayer me se olvidó la tarea en casa | Ayer se me olvidaba la tarea en casa | Ayer se me olvidé la tarea en casa
While she was cooking, she dropped the eggs = Mientras cocinaba, se le cayeron los huevos | Mientras cocinaba, se le cayó los huevos | Mientras cocinaba, le se cayeron los huevos | Mientras cocinó, se le cayeron los huevos
Don't forget your passport! (informal) = ¡Que no se te olvide el pasaporte! | ¡Que no te se olvide el pasaporte! | ¡Que no se te olvida el pasaporte! | ¡Que no se le olvide el pasaporte!
We ran out of gas on the highway = Se nos acabó la gasolina en la carretera | Se nos acabamos la gasolina en la carretera | Nos se acabó la gasolina en la carretera | Se los acabó la gasolina en la carretera
My grandparents met at a dance = Mis abuelos se conocieron en un baile | Mis abuelos conocieron en un baile | Mis abuelos se conocían en un baile | Mis abuelos se conoció en un baile
We're leaving; it's very late = Nos vamos; es muy tarde | Se vamos; es muy tarde | Nos vamos; es muy tardes | Nos fuimos; es muy tarde
Here you eat better than at the other restaurant (in general) = Aquí se come mejor que en el otro restaurante | Aquí se comen mejor que en el otro restaurante | Aquí se come más bueno que en el otro restaurante | Aquí se come mejor de en el otro restaurante
How do you spell "jirafa", with j or with g? = ¿Cómo se escribe "jirafa", con j o con g? | ¿Cómo se escriben "jirafa", con j o con g? | ¿Cómo escribe se "jirafa", con j o con g? | ¿Cómo se escribe "jirafa", de j o de g?
The keys? I think he took them = ¿Las llaves? Creo que se las llevó | ¿Las llaves? Creo que se los llevó | ¿Las llaves? Creo que las se llevó | ¿Las llaves? Creo que se las llevé
They were hugging when I arrived = Se estaban abrazando cuando llegué | Se estaban abrazado cuando llegué | Estaban se abrazando cuando llegué | Los estaban abrazando cuando llegué
Sit down and don't fall asleep! (you all) = ¡Siéntense y no se duerman! | ¡Siéntense y no se duermen! | ¡Siéntanse y no se duerman! | ¡Siéntense y no se dorman!
Don't leave without saying goodbye (informal) = No te vayas sin despedirte | No te vayas sin despedirse | No te vas sin despedirte | No te vayas sin te despedir
My little brother looks more like my mom than my dad = Mi hermanito se parece más a mi mamá que a mi papá | Mi hermanito parece más a mi mamá que a mi papá | Mi hermanito se parece más a mi mamá de mi papá | Mi hermanito se parece más mi mamá que mi papá
Did your (informal) phone break again? = ¿Se te volvió a romper el celular? | ¿Te se volvió a romper el celular? | ¿Se te volviste a romper el celular? | ¿Se te volvió romper el celular?
Oh no! I dropped my ice cream = ¡Ay, no! Se me cayó el helado | ¡Ay, no! Me se cayó el helado | ¡Ay, no! Se me caí el helado | ¡Ay, no! Se me cayeron el helado
I fell asleep while I was reading = Me dormí mientras leía | Me dormí mientras leí | Dormí mientras leía | Me dormía mientras leí
Everyone stayed at the party until midnight = Todos se quedaron en la fiesta hasta la medianoche | Todos se quedó en la fiesta hasta la medianoche | Todos se quedaron a la fiesta hasta la medianoche | Todos quedaron se en la fiesta hasta la medianoche
You can't swim in this lake (no one can) = No se puede nadar en este lago | No se pueden nadar en este lago | No se puede nadando en este lago | No se puede nadar a este lago
Are dogs allowed here? = ¿Se permiten perros aquí? | ¿Se permite perros aquí? | ¿Permiten se perros aquí? | ¿Se permiten perro aquí?
At my house, we have dinner at eight (people eat) = En mi casa se cena a las ocho | En mi casa se cenan a las ocho | En mi casa cena a las ocho | En mi casa se cena en las ocho
They lost the game and left angry = Perdieron el partido y se fueron enojados | Se perdieron el partido y se fueron enojados | Perdieron el partido y fueron enojados | Perdieron el partido y se fueron enojado
We had a great time = Nos divertimos mucho | Divertimos mucho | Se divertimos mucho | Nos divertimos muy
I put on my jacket and left = Me puse la chaqueta y me fui | Puse la chaqueta y me fui | Me puse la chaqueta y fui | Me pusé la chaqueta y me fui
My sister got very sad when her cat died = Mi hermana se puso muy triste cuando se le murió el gato | Mi hermana puso muy triste cuando se le murió el gato | Mi hermana se puso muy triste cuando se la murió el gato | Mi hermana se puso muy triste cuando le se murió el gato
Does anyone know how you open this box? = ¿Alguien sabe cómo se abre esta caja? | ¿Alguien sabe cómo se abren esta caja? | ¿Alguien sabe cómo abre se esta caja? | ¿Alguien sabe cómo se abre a esta caja?
We were tired, so we went to bed early = Estábamos cansados, así que nos acostamos temprano | Estábamos cansados, así que acostamos temprano | Éramos cansados, así que nos acostamos temprano | Estábamos cansados, así que se acostamos temprano || Estábamos cansadas, así que nos acostamos temprano | Estábamos cansadas, así que acostamos temprano | Éramos cansadas, así que nos acostamos temprano | Estábamos cansadas, así que se acostamos temprano
If you (informal) forget anything, call me = Si se te olvida algo, llámame | Si te se olvida algo, llámame | Si se te olvide algo, llámame | Si se te olvida algo, llámeme
My friends and I see each other every weekend = Mis amigos y yo nos vemos todos los fines de semana | Mis amigos y yo se ven todos los fines de semana | Mis amigos y yo vemos todos los fines de semana | Mis amigos y yo nos vemos todas los fines de semana
The window broke because of the wind = La ventana se rompió por el viento | La ventana rompió por el viento | La ventana se rompió para el viento | La ventana se rompieron por el viento
The kids woke up early and got dressed quickly = Los niños se despertaron temprano y se vistieron rápido | Los niños se despertaron temprano y vistieron rápido | Los niños se despertaron temprano y se vestieron rápido | Los niños despertaron se temprano y se vistieron rápido
Is Spanish spoken in Brazil? No, Portuguese is spoken = ¿Se habla español en Brasil? No, se habla portugués | ¿Se habla español en Brasil? No, se hablan portugués | ¿Se hablan español en Brasil? No, se habla portugués | ¿Habla español en Brasil? No, habla portugués
I can't remember his name = No me acuerdo de su nombre | No acuerdo de su nombre | No se acuerdo de su nombre | No me acuerdo de su nombres
Hurry up! We're going to miss the bus (informal) = ¡Apúrate! Vamos a perder el autobús | ¡Apúrese! Vamos a perder el autobús | ¡Apúrate! Vamos perder el autobús | ¡Apúrete! Vamos a perder el autobús
When the teacher (f.) left, the students got very quiet = Cuando salió la maestra, los estudiantes se quedaron muy callados | Cuando salió la maestra, los estudiantes se quedaron muy callado | Cuando salió la maestra, los estudiantes se quedó muy callados | Cuando salió la maestra, los estudiantes se quedaron muy callando
Did you (informal) forget to call your mom? = ¿Se te olvidó llamar a tu mamá? | ¿Te se olvidó llamar a tu mamá? | ¿Se te olvidaste llamar a tu mamá? | ¿Se te olvidó llamar tu mamá?
My brother and I don't get along very well = Mi hermano y yo no nos llevamos muy bien | Mi hermano y yo no se llevan muy bien | Mi hermano y yo no llevamos muy bien | Mi hermano y yo no nos llevamos muy bueno
Before falling asleep, I brush my teeth = Antes de dormirme, me lavo los dientes | Antes de me dormir, me lavo los dientes | Antes de dormirse, me lavo los dientes | Antes de dormirme, lavo me los dientes
Where did you (you all) meet? = ¿Dónde se conocieron? | ¿Dónde los conocieron? | ¿Dónde se conoció? | ¿Dónde nos conocieron?
--- C
// --- se me olvidó: every person ---
I forgot the book = Se me olvidó el libro | Se me olvidaron el libro | Me se olvidó el libro | Se me olvidé el libro
you (informal) forgot the keys = Se te olvidaron las llaves | Se te olvidó las llaves | Te se olvidaron las llaves | Se te olvidaste las llaves
she forgot her umbrella = Se le olvidó el paraguas | Se la olvidó el paraguas | Le se olvidó el paraguas | Se le olvidaron el paraguas
we forgot the passports = Se nos olvidaron los pasaportes | Se nos olvidó los pasaportes | Nos se olvidaron los pasaportes | Se nos olvidamos los pasaportes
they forgot the homework = Se les olvidó la tarea | Se les olvidaron la tarea | Se los olvidó la tarea | Les se olvidó la tarea
you (you all) forgot the food = Se les olvidó la comida | Se les olvidaron la comida | Se los olvidó la comida | Se nos olvidó la comida
you (formal) forgot your bag = Se le olvidó la bolsa | Se te olvidó la bolsa | Se la olvidó la bolsa | Le se olvidó la bolsa
I forgot to call = Se me olvidó llamar | Se me olvidé llamar | Me se olvidó llamar | Se me olvidaron llamar
// --- se me cayó ---
I dropped my phone = Se me cayó el celular | Se me cayeron el celular | Me se cayó el celular | Se me caí el celular
you (informal) dropped the keys = Se te cayeron las llaves | Se te cayó las llaves | Te se cayeron las llaves | Se te caíste las llaves
he dropped the glass = Se le cayó el vaso | Se lo cayó el vaso | Le se cayó el vaso | Se le cayeron el vaso
we dropped the cake = Se nos cayó el pastel | Se nos caímos el pastel | Nos se cayó el pastel | Se nos cayeron el pastel
they dropped the books = Se les cayeron los libros | Se les cayó los libros | Se los cayeron los libros | Les se cayeron los libros
Don't drop it! (tú, the plate) = ¡Que no se te caiga! | ¡Que no te se caiga! | ¡Que no se te cae! | ¡Que no se le caiga!
// --- se me rompió ---
I broke my glasses (by accident) = Se me rompieron los lentes | Se me rompió los lentes | Me se rompieron los lentes | Se me rompí los lentes
you (informal) broke the plate (by accident) = Se te rompió el plato | Te se rompió el plato | Se te rompiste el plato | Se te rompieron el plato
she broke a nail = Se le rompió una uña | Se la rompió una uña | Le se rompió una uña | Se le rompieron una uña
we broke the window (by accident) = Se nos rompió la ventana | Se nos rompimos la ventana | Nos se rompió la ventana | Se nos rompieron la ventana
the kids broke the toys (by accident) = A los niños se les rompieron los juguetes | A los niños se les rompió los juguetes | A los niños se los rompieron los juguetes | A los niños les se rompieron los juguetes
// --- se me perdió, se me acabó, se me quedó ---
I lost my wallet = Se me perdió la cartera | Me se perdió la cartera | Se me perdí la cartera | Se me perdieron la cartera
they lost the map = Se les perdió el mapa | Se los perdió el mapa | Les se perdió el mapa | Se les perdieron el mapa
we ran out of money = Se nos acabó el dinero | Se nos acabamos el dinero | Nos se acabó el dinero | Se nos acabaron el dinero
your (informal) battery ran out = Se te acabó la batería | Te se acabó la batería | Se te acabaste la batería | Se te acabaron la batería
they ran out of ideas = Se les acabaron las ideas | Se les acabó las ideas | Se los acabaron las ideas | Les se acabaron las ideas
I left my book at home (by accident) = Se me quedó el libro en casa | Me se quedó el libro en casa | Se me quedé el libro en casa | Se me quedaron el libro en casa
their car broke down = Se les descompuso el carro | Se los descompuso el carro | Les se descompuso el carro | Se les descompusieron el carro
it occurred to her = se le ocurrió | se la ocurrió | le se ocurrió | se le ocurrí
// --- each other: tenses and persons ---
we see each other every day = nos vemos todos los días | se vemos todos los días | nos ven todos los días | vemos nos todos los días
they called each other = se llamaron | se llamó | los llamaron | llamaron se
you (you all) help each other = se ayudan | se ayuda | los ayudan | nos ayudan
we used to write to each other = nos escribíamos | se escribíamos | nos escribían | escribíamos nos
they will see each other tomorrow = se verán mañana | se verá mañana | los verán mañana | se veremos mañana
we kissed (each other) = nos besamos | se besamos | nos besaron | besamos nos
they don't talk to each other = no se hablan | no se habla | no les hablan | se no hablan
Did you (you all) say goodbye to each other? = ¿Se despidieron? | ¿Se despidió? | ¿Los despidieron? | ¿Nos despidieron?
// --- impersonal and passive se: singular or plural ---
apartment for rent = se renta departamento | se rentan departamento | renta se departamento | se renta departamentos
cars for sale = se venden carros | se vende carros | venden se carros | se venden carro
waiter needed = se necesita mesero | se necesitan mesero | necesita se mesero | se necesita meseros
shoes repaired = se reparan zapatos | se repara zapatos | reparan se zapatos | se reparan zapato
Two languages are spoken here = Aquí se hablan dos idiomas | Aquí se habla dos idiomas | Aquí hablan se dos idiomas | Aquí se hablan dos idioma
How do you make tamales? (in general) = ¿Cómo se hacen los tamales? | ¿Cómo se hace los tamales? | ¿Cómo hacen se los tamales? | ¿Cómo se hacen las tamales?
How is this word pronounced? = ¿Cómo se pronuncia esta palabra? | ¿Cómo se pronuncian esta palabra? | ¿Cómo pronuncia se esta palabra? | ¿Cómo se pronuncia este palabra?
In Mexico, people eat a lot of corn = En México se come mucho maíz | En México se comen mucho maíz | En México come mucho maíz | En México se come mucha maíz
You can't park here (no one can) = No se puede estacionar aquí | No se pueden estacionar aquí | Se no puede estacionar aquí | No se puede estacionando aquí
The doors are opened at eight = Las puertas se abren a las ocho | Las puertas se abre a las ocho | Las puertas abren se a las ocho | Las puertas se abren en las ocho
People say he's rich = Se dice que es rico | Se dicen que es rico | Dice se que es rico | Se dice que esté rico
Are credit cards accepted? = ¿Se aceptan tarjetas de crédito? | ¿Se acepta tarjetas de crédito? | ¿Aceptan se tarjetas de crédito? | ¿Se aceptan tarjetas de créditos?
// --- ir and irse: every person ---
I'm leaving = me voy | voy | se voy | me va
you're (informal) leaving = te vas | vas | se vas | te va
she's leaving = se va | va | se vas | le va
we're leaving = nos vamos | vamos | se vamos | nos van
they're leaving = se van | van | se vamos | les van
// --- dormir and dormirse ---
I fell asleep at ten = Me dormí a las diez | Dormí a las diez | Me dormí en las diez | Se dormí a las diez
you (informal) fell asleep = te dormiste | dormiste | te dormistes | te durmiste
he fell asleep = se durmió | durmió | se dormió | le durmió
we fell asleep = nos dormimos | dormimos | nos durmimos | se dormimos
they slept well = durmieron bien | dormieron bien | durmieron bueno | durmió bien
// --- quedarse, llevarse, acordarse, parecerse ---
I stayed in bed = Me quedé en la cama | Quedé en la cama | Me quedó en la cama | Se quedé en la cama
you (informal) stayed home = te quedaste en casa | quedaste en casa | te quedastes en casa | se quedaste en casa
These pants fit you (informal) well = Estos pantalones te quedan bien | Estos pantalones te queda bien | Estos pantalones te quedas bien | Estos pantalones se te quedan bien
We get along very well = Nos llevamos muy bien | Llevamos muy bien | Se llevamos muy bien | Nos llevan muy bien
They took the cake (with them) = Se llevaron el pastel | Llevaron se el pastel | Se llevó el pastel | Se llevaron la pastel
Do you (informal) remember me? = ¿Te acuerdas de mí? | ¿Acuerdas de mí? | ¿Te acuerdas de yo? | ¿Se acuerdas de mí?
I don't remember = No me acuerdo | No acuerdo | No se acuerdo | No me acuerda
We look alike = Nos parecemos | Parecemos | Se parecemos | Nos parecen
// --- ponerse + how you feel ---
I got sad = Me puse triste | Puse triste | Me puso triste | Me pusé triste
She turned red = Se puso roja | Se puso rojo | Puso roja | Se puse roja
We got nervous = Nos pusimos nerviosos | Pusimos nerviosos | Se pusimos nerviosos | Nos pusimos nervioso || Nos pusimos nerviosas | Pusimos nerviosas | Se pusimos nerviosas | Nos pusimos nerviosa
They got very happy = Se pusieron muy contentos | Pusieron muy contentos | Se puso muy contentos | Se pusieron muy contento
// --- more verbs with se ---
I made a mistake = Me equivoqué | Equivoqué | Me equivocé | Se equivoqué
you (informal) made a mistake = te equivocaste | equivocaste | te equivocastes | se equivocaste
She got married last year = Se casó el año pasado | Casó el año pasado | Se casé el año pasado | Se casó al año pasado
They got divorced = Se divorciaron | Divorciaron | Se divorció | Los divorciaron
// --- commands ---
Let's go! (let's leave) = ¡Vámonos! | ¡Vámosnos! | ¡Vamos nos! | ¡Váyanse!
Leave! (you all) = ¡Váyanse! | ¡Vayan! | ¡Váyansen! | ¡Váyase!
Stay here (informal) = Quédate aquí | Quédese aquí | Queda aquí | Quédete aquí
Don't fall asleep (formal) = No se duerma | No se duerme | No te duermas | No duérmase
Remember to call (informal) = Acuérdate de llamar | Acuerda de llamar | Acuérdese de llamar | Acuérdate a llamar
Hurry up! (you all) = ¡Apúrense! | ¡Apúrese! | ¡Apúranse! | ¡Se apuran!

=== es-connectors | Linking ideas: although, however, in my opinion | Conectores y opiniones: aunque, sin embargo, en mi opinión
--- A
// --- the linking words ---
although = aunque | además | mientras | ya que
however = sin embargo | por lo tanto | además | de hecho
therefore = por lo tanto | sin embargo | a pesar de | en cambio
in spite of = a pesar de | por lo tanto | además de | en vez de
while (at the same time) = mientras | en cuanto | aunque | además
on the other hand (in contrast) = en cambio | en cuanto | además | ya que
besides, also = además | aunque | en cambio | a menos que
since (because) = ya que | hasta que | mientras | a pesar de
in fact = de hecho | por lo tanto | sin embargo | en cambio
as soon as = en cuanto | mientras | ya que | aunque
unless = a menos que | con tal de que | ya que | para que
provided that = con tal de que | a menos que | a pesar de que | ya que
so (as a result) = así que | aunque | sin embargo | mientras
in my opinion = en mi opinión | por mi opinión | a mi opinión | en mía opinión
I agree = estoy de acuerdo | soy de acuerdo | estoy acuerdo | tengo de acuerdo
on the one hand... on the other hand = por un lado... por otro lado | en un lado... en otro lado | por una mano... por otra mano | por un lado... en otro lado
// --- although, in spite of ---
Although it was raining, we went out = Aunque llovía, salimos | Aunque llueva, salimos | Además llovía, salimos | A pesar de llovía, salimos
I was tired; however, I finished my homework = Estaba cansado; sin embargo, terminé mi tarea | Estaba cansado; por lo tanto, terminé mi tarea | Era cansado; sin embargo, terminé mi tarea | Estaba cansado; además, terminé mi tarea || Estaba cansada; sin embargo, terminé mi tarea | Estaba cansada; por lo tanto, terminé mi tarea | Era cansada; sin embargo, terminé mi tarea | Estaba cansada; además, terminé mi tarea
In spite of the rain, the game continued = A pesar de la lluvia, el partido continuó | A pesar de que la lluvia, el partido continuó | Aunque la lluvia, el partido continuó | A pesar la lluvia, el partido continuó
Even though he studied, he failed = A pesar de que estudió, reprobó | A pesar de estudió, reprobó | A pesar que de estudió, reprobó | A pesar de que estudió, aprobó
Even if you (informal) don't want to, you have to come = Aunque no quieras, tienes que venir | Aunque no quieres, tienes que venir | Aunque no quieras, tienes venir | Aunque no quieras, tiene que venir
I like the city, although it's very expensive = Me gusta la ciudad, aunque es muy cara | Me gusta la ciudad, aunque es muy caro | Me gusta la ciudad, ya que es muy cara | Me gusto la ciudad, aunque es muy cara
// --- therefore, so, since ---
It's late; therefore, we should go = Es tarde; por lo tanto, deberíamos irnos | Es tarde; sin embargo, deberíamos irnos | Es tarde; por lo tanto, deberíamos irse | Es tarde; a pesar de, deberíamos irnos
I couldn't sleep, so I read a book = No podía dormir, así que leí un libro | No podía dormir, aunque leí un libro | No podía dormir, así leí un libro | No podía dormir, sin embargo leí un libro
Since you're (informal) here, help me = Ya que estás aquí, ayúdame | Ya que eres aquí, ayúdame | Hasta que estás aquí, ayúdame | Ya que estás aquí, ayúdeme
That's why I didn't come = Por eso no vine | Porque eso no vine | Para eso no vine | Por eso no vino
// --- while, on the other hand, besides, in fact ---
He was watching TV while I was cooking = Él veía la tele mientras yo cocinaba | Él veía la tele en cuanto yo cocinaba | Él veía la tele mientras yo cociné | Él veía la tele aunque yo cocinaba
My brother loves soccer; I, on the other hand, prefer basketball = A mi hermano le encanta el fútbol; yo, en cambio, prefiero el básquetbol | A mi hermano le encanta el fútbol; yo, además, prefiero el básquetbol | A mi hermano le encanto el fútbol; yo, en cambio, prefiero el básquetbol | A mi hermano le encanta el fútbol; yo, por lo tanto, prefiero el básquetbol
The hotel is cheap; besides, it's near the beach = El hotel es barato; además, está cerca de la playa | El hotel es barato; además, es cerca de la playa | El hotel es barato; sin embargo, está cerca de la playa | El hotel es barato; además, está cerca la playa
In fact, it's the best restaurant in the city = De hecho, es el mejor restaurante de la ciudad | De hecho, es el más mejor restaurante de la ciudad | Por hecho, es el mejor restaurante de la ciudad | De hecho, es el mejor restaurante que la ciudad
Instead of watching TV, read a book (informal) = En vez de ver la tele, lee un libro | En vez de ves la tele, lee un libro | En vez ver la tele, lee un libro | En vez de ver la tele, lea un libro
Not only is it cheap, but it's also good = No solo es barato, sino que también es bueno | No solo es barato, pero también es bueno | No solo es barato, si no que también es bueno | No solo es barato, sino que también es buena
// --- as soon as, unless, provided that, as long as: subjunctive ---
As soon as I get home, I'll call you (informal) = En cuanto llegue a casa, te llamo | En cuanto llego a casa, te llamo | En cuanto llegaré a casa, te llamo | En cuanto llegue a casa, le llamo
As soon as he arrived, he went to bed (past) = En cuanto llegó, se acostó | En cuanto llegue, se acostó | En cuanto llegará, se acostó | En cuanto llegó, acostó
I won't go unless you (informal) come with me = No voy a menos que vengas conmigo | No voy a menos que vienes conmigo | No voy a menos que vengas con mí | No voy con tal de que vengas conmigo
I'll lend you (informal) my car provided that you take care of it = Te presto mi carro con tal de que lo cuides | Te presto mi carro con tal de que lo cuidas | Te presto mi carro a menos que lo cuides | Te presto mi carro con tal de que la cuides
We'll go to the beach unless it rains = Iremos a la playa a menos que llueva | Iremos a la playa a menos que llueve | Iremos a la playa a menos que lloverá | Iremos a la playa con tal de que llueva
As long as you (you all) behave, you can stay = Mientras se porten bien, pueden quedarse | Mientras se portan bien, pueden quedarse | Mientras se porten bien, puede quedarse | Mientras se porten bueno, pueden quedarse
I'll tell you (informal) as soon as I know = Te lo diré en cuanto lo sepa | Te lo diré en cuanto lo sé | Te lo diré en cuanto lo sabré | Te lo diré en cuanto la sepa
// --- giving your opinion ---
I think so = Creo que sí | Creo sí | Creo de sí | Creo lo que sí
I don't think so = Creo que no | Creo no | No creo sí | Creo de no
I agree with you (informal) = Estoy de acuerdo contigo | Estoy de acuerdo con ti | Soy de acuerdo contigo | Estoy de acuerdo con tú
I don't agree with them = No estoy de acuerdo con ellos | No soy de acuerdo con ellos | No estoy de acuerdo de ellos | No estoy acuerdo con ellos
In my opinion, the movie was too long = En mi opinión, la película fue demasiado larga | En mi opinión, la película fue demasiado largo | Por mi opinión, la película fue demasiado larga | En mi opinión, la película fue demasiada larga
On the one hand it's cheap; on the other hand, it's far = Por un lado es barato; por otro lado, está lejos | Por un lado es barato; por otro lado, es lejos | En un lado es barato; en otro lado, está lejos | Por un lado es barato; por otra lado, está lejos
It seems to me that he's right = Me parece que tiene razón | Me parece que tenga razón | Me parezco que tiene razón | Me parece que está razón
I'm not sure it's a good idea = No estoy seguro de que sea una buena idea | No estoy seguro de que es una buena idea | No soy seguro de que sea una buena idea | No estoy seguro que de sea una buena idea || No estoy segura de que sea una buena idea | No estoy segura de que es una buena idea | No soy segura de que sea una buena idea | No estoy segura que de sea una buena idea
From my point of view, it's a mistake = Desde mi punto de vista, es un error | Desde mi punto de ver, es un error | Desde mi punto de vista, está un error | Desde mi vista de punto, es un error
You're (informal) right = Tienes razón | Eres razón | Estás razón | Haces razón
It depends on the weather = Depende del tiempo | Depende de el tiempo | Depende en el tiempo | Depende al tiempo
--- B
Although I don't like vegetables, I ate them = Aunque no me gustan las verduras, me las comí | Aunque no me gustan las verduras, me los comí | Aunque no me gusta las verduras, me las comí | Aunque no me gustan las verduras, me las comió
My sister is very outgoing; I, on the other hand, am shy = Mi hermana es muy extrovertida; yo, en cambio, soy tímido | Mi hermana es muy extrovertida; yo, en cambio, estoy tímido | Mi hermana es muy extrovertida; yo, además, soy tímido | Mi hermana es muy extrovertida; yo, por lo tanto, soy tímido || Mi hermana es muy extrovertida; yo, en cambio, soy tímida | Mi hermana es muy extrovertida; yo, en cambio, estoy tímida | Mi hermana es muy extrovertida; yo, además, soy tímida | Mi hermana es muy extrovertida; yo, por lo tanto, soy tímida
It was raining, so we stayed home = Estaba lloviendo, así que nos quedamos en casa | Estaba lloviendo, así que quedamos en casa | Estaba lloviendo, aunque nos quedamos en casa | Era lloviendo, así que nos quedamos en casa
As soon as you (informal) finish, let me know = En cuanto termines, avísame | En cuanto terminas, avísame | En cuanto termines, avíseme | En cuanto terminarás, avísame
While I was studying, my brother was playing video games = Mientras yo estudiaba, mi hermano jugaba videojuegos | Mientras yo estudié, mi hermano jugaba videojuegos | En cuanto yo estudiaba, mi hermano jugaba videojuegos | Mientras yo estudiaba, mi hermano jugaban videojuegos
Even though it's more expensive, I prefer this phone = Aunque es más caro, prefiero este celular | Aunque es más cara, prefiero este celular | Aunque es más caro, prefiero esta celular | Ya que es más caro, prefiero este celular
You (informal) can go out, provided that you come back before midnight = Puedes salir con tal de que vuelvas antes de la medianoche | Puedes salir con tal de que vuelves antes de la medianoche | Puedes salir a menos que vuelvas antes de la medianoche | Puedes salir con tal de que volverás antes de la medianoche
I didn't call you (informal) since I didn't have your number = No te llamé ya que no tenía tu número | No te llamé ya que no tuviera tu número | No te llamé aunque no tenía tu número | No te llamé ya que no tenía su número
Besides being smart, she is very kind = Además de ser inteligente, es muy amable | Además de es inteligente, es muy amable | Además ser inteligente, es muy amable | Además de estar inteligente, es muy amable
In fact, I had already finished when you (informal) called = De hecho, ya había terminado cuando llamaste | De hecho, ya he terminado cuando llamaste | Por lo tanto, ya había terminado cuando llamaste | De hecho, ya había terminado cuando llamarás
My parents won't let me go unless I finish my homework = Mis papás no me dejan ir a menos que termine mi tarea | Mis papás no me dejan ir a menos que termino mi tarea | Mis papás no me dejan ir con tal de que termine mi tarea | Mis papás no me dejan ir a menos que terminé mi tarea
In spite of being tired, he kept running = A pesar de estar cansado, siguió corriendo | A pesar de ser cansado, siguió corriendo | A pesar de estar cansado, siguió correr | A pesar estar cansado, siguió corriendo
I'm hungry; therefore, I'm going to make a sandwich = Tengo hambre; por lo tanto, voy a hacer un sándwich | Tengo hambre; sin embargo, voy a hacer un sándwich | Estoy hambre; por lo tanto, voy a hacer un sándwich | Tengo hambre; por lo tanto, voy hacer un sándwich
Some people like the beach; others, on the other hand, prefer the mountains = A algunos les gusta la playa; otros, en cambio, prefieren la montaña | A algunos le gusta la playa; otros, en cambio, prefieren la montaña | A algunos les gusta la playa; otros, además, prefieren la montaña | A algunos les gusta la playa; otros, en cambio, prefiere la montaña
We'll leave as soon as it stops raining = Saldremos en cuanto deje de llover | Saldremos en cuanto deja de llover | Saldremos en cuanto dejará de llover | Saldremos mientras deje de llover
In my opinion, it's better to travel by train than by plane = En mi opinión, es mejor viajar en tren que en avión | En mi opinión, es mejor viajar en tren de en avión | En mi opinión, es más mejor viajar en tren que en avión | En mi opinión, está mejor viajar en tren que en avión
I agree with you (informal), but my brother doesn't = Estoy de acuerdo contigo, pero mi hermano no | Soy de acuerdo contigo, pero mi hermano no | Estoy de acuerdo con ti, pero mi hermano no | Estoy de acuerdo contigo, sino mi hermano no
Although she had studied a lot, the exam seemed difficult to her = Aunque había estudiado mucho, el examen le pareció difícil | Aunque había estudiado mucho, el examen la pareció difícil | Aunque había estudiado mucho, el examen le parecí difícil | Aunque había estudiada mucho, el examen le pareció difícil
Since it's your (informal) birthday, I'm taking you out to dinner = Ya que es tu cumpleaños, te invito a cenar | Ya que es tu cumpleaños, te invito cenar | Ya que está tu cumpleaños, te invito a cenar | Aunque es tu cumpleaños, te invito a cenar
I'll go with you (tú, to a boy) unless you prefer to go alone = Iré contigo a menos que prefieras ir solo | Iré contigo a menos que prefieres ir solo | Iré contigo con tal de que prefieras ir solo | Iré con ti a menos que prefieras ir solo
The food was delicious; however, the service was slow = La comida estaba deliciosa; sin embargo, el servicio fue lento | La comida estaba deliciosa; por lo tanto, el servicio fue lento | La comida estaba deliciosa; sin embargo, el servicio fue lenta | La comida estaba deliciosa; de hecho, el servicio fue lento
He talks a lot; in fact, he never stops talking = Habla mucho; de hecho, nunca deja de hablar | Habla mucho; de hecho, nunca deja hablar | Habla mucho; sin embargo, nunca deja de hablar | Habla mucho; de hecho, nunca deja de habla
While you (informal) clean the kitchen, I'll take out the trash = Mientras limpias la cocina, yo saco la basura | Mientras limpias la cocina, yo saca la basura | Mientras limpias la cocina, yo sacó la basura | Mientras limpiabas la cocina, yo saco la basura
I don't have much money; even so, I want to travel = No tengo mucho dinero; aun así, quiero viajar | No tengo mucha dinero; aun así, quiero viajar | No tengo mucho dinero; aun así, quiero viajo | No tengo mucho dinero; así que, quiero viajar
You (you all) can use my car provided that you return it with gas = Pueden usar mi carro con tal de que me lo devuelvan con gasolina | Pueden usar mi carro con tal de que me lo devuelven con gasolina | Pueden usar mi carro con tal de que me la devuelvan con gasolina | Pueden usar mi carro a menos que me lo devuelvan con gasolina
On the one hand I want to go; on the other hand, I'm very tired = Por un lado quiero ir; por otro lado, estoy muy cansado | Por un lado quiero ir; por otro lado, soy muy cansado | En un lado quiero ir; en otro lado, estoy muy cansado | Por un lado quiero ir; por otro lado, estoy muy cansando || Por un lado quiero ir; por otro lado, estoy muy cansada | Por un lado quiero ir; por otro lado, soy muy cansada | En un lado quiero ir; en otro lado, estoy muy cansada | Por un lado quiero ir; por otro lado, estoy muy cansando
I think we should leave now, since it's getting dark = Creo que deberíamos irnos ya, ya que está oscureciendo | Creo que deberíamos irnos ya, ya que es oscureciendo | Creo que deberíamos irse ya, ya que está oscureciendo | Creo que deberíamos irnos ya, aunque está oscureciendo
I'll call you (informal) as soon as I land = Te llamaré en cuanto aterrice | Te llamaré en cuanto aterrizo | Te llamaré en cuanto aterrizaré | Te llamaré en cuanto aterrize
Although we're very different, we get along well = Aunque somos muy diferentes, nos llevamos bien | Aunque somos muy diferentes, llevamos bien | Aunque somos muy diferentes, se llevan bien | Aunque somos muy diferentes, nos llevamos bueno
My friend didn't come to the party; therefore, I left early = Mi amiga no vino a la fiesta; por lo tanto, me fui temprano | Mi amiga no vino a la fiesta; sin embargo, me fui temprano | Mi amiga no vino a la fiesta; por lo tanto, fui temprano | Mi amiga no vino a la fiesta; por lo tanto, me iba temprano
What do you (informal) think? I think you're right = ¿Qué opinas? Creo que tienes razón | ¿Qué opinas? Creo que tengas razón | ¿Qué opinas? Creo que eres razón | ¿Qué opina? Creo que tienes razón
Unless you (informal) hurry, we're going to miss the movie = A menos que te apures, nos vamos a perder la película | A menos que te apuras, nos vamos a perder la película | Con tal de que te apures, nos vamos a perder la película | A menos que te apures, nos vamos perder la película
I'm not sure; it depends on how much it costs = No estoy seguro; depende de cuánto cueste | No soy seguro; depende de cuánto cueste | No estoy seguro; depende en cuánto cueste | No estoy seguro; depende de cuánto coste || No estoy segura; depende de cuánto cueste | No soy segura; depende de cuánto cueste | No estoy segura; depende en cuánto cueste | No estoy segura; depende de cuánto coste
Both are good, but I prefer the first one = Los dos son buenos, pero prefiero el primero | Los dos son buenos, sino prefiero el primero | Los dos son buenos, pero prefiero el primer | Los dos son buenos, pero prefiero el primero uno
She studies and works at the same time; besides, she has two kids = Estudia y trabaja al mismo tiempo; además, tiene dos hijos | Estudia y trabaja al mismo tiempo; sin embargo, tiene dos hijos | Estudia y trabaja al mismo tiempo; además, tiene dos hijo | Estudia y trabaja en el mismo tiempo; además, tiene dos hijos
Although I'd like to help you (informal), I can't = Aunque me gustaría ayudarte, no puedo | Aunque me gustaría ayudarte, no pueda | Aunque me gustaría ayudarle, no puedo | Aunque me gustaría a ayudarte, no puedo
I'll do it, as long as you (informal) help me = Lo haré, con tal de que me ayudes | Lo haré, con tal de que me ayudas | Lo haré, a menos que me ayudes | Lo haré, con tal de que me ayudarás
To sum up, it was a great trip = En resumen, fue un gran viaje | En resumen, fue un grande viaje | En resumido, fue un gran viaje | En resumen, estuvo un gran viaje
--- C
// --- aunque: even though (a fact) or even if (maybe) ---
Even though I'm tired, I'm going to go = Aunque estoy cansado, voy a ir | Aunque estoy cansado, voy ir | Aunque soy cansado, voy a ir | Además estoy cansado, voy a ir || Aunque estoy cansada, voy a ir | Aunque estoy cansada, voy ir | Aunque soy cansada, voy a ir | Además estoy cansada, voy a ir
Even if I'm tired, I'm going to go = Aunque esté cansado, voy a ir | Aunque estoy cansado, voy a ir | Aunque sea cansado, voy a ir | Aunque estaré cansado, voy a ir || Aunque esté cansada, voy a ir | Aunque estoy cansada, voy a ir | Aunque sea cansada, voy a ir | Aunque estaré cansada, voy a ir
Even though you (informal) know it, you don't say it = Aunque lo sabes, no lo dices | Aunque lo sabes, no la dices | Aunque lo sabes, no lo digas | A pesar lo sabes, no lo dices
Even if you (informal) know it, don't say it = Aunque lo sepas, no lo digas | Aunque lo sepas, no lo dices | Aunque lo sepas, no lo diga | Aunque lo sabrás, no lo digas
Even if it's cold, we'll go out = Aunque haga frío, saldremos | Aunque hace frío, saldremos | Aunque esté frío, saldremos | Aunque hará frío, saldremos
Even though they're rich, they live simply = Aunque son ricos, viven sencillamente | Aunque están ricos, viven sencillamente | Ya que son ricos, viven sencillamente | Aunque son rico, viven sencillamente
// --- a pesar de, a pesar de que ---
in spite of the cold = a pesar del frío | a pesar de el frío | a pesar el frío | a pesar de que el frío
in spite of being young = a pesar de ser joven | a pesar de es joven | a pesar ser joven | a pesar de que ser joven
in spite of the fact that she is young = a pesar de que es joven | a pesar de es joven | a pesar que de es joven | a pesar del que es joven
In spite of everything, we're happy = A pesar de todo, estamos contentos | A pesar todo, estamos contentos | A pesar de todo, somos contentos | A pesar de que todo, estamos contentos || A pesar de todo, estamos contentas | A pesar todo, estamos contentas | A pesar de todo, somos contentas | A pesar de que todo, estamos contentas
He came in spite of being sick = Vino a pesar de estar enfermo | Vino a pesar de está enfermo | Vino a pesar estar enfermo | Vino a pesar de ser enfermo
We went out in spite of the fact that it was raining = Salimos a pesar de que llovía | Salimos a pesar de llovía | Salimos a pesar que de llovía | Salimos aunque de que llovía
// --- however, therefore, so, besides, in fact, on the other hand ---
It's expensive; however, it's very good = Es caro; sin embargo, es muy bueno | Es caro; por lo tanto, es muy bueno | Es caro; sin embargo, es muy buena | Es caro; además, es muy bueno
She studied a lot; therefore, she passed = Estudió mucho; por lo tanto, aprobó | Estudió mucho; sin embargo, aprobó | Estudió mucho; por lo tanto, reprobó | Estudió mucho; a pesar de, aprobó
I didn't have money, so I stayed home = No tenía dinero, así que me quedé en casa | No tenía dinero, aunque me quedé en casa | No tenía dinero, así que quedé en casa | No tenía dinero, sin embargo me quedé en casa
It's raining, so take an umbrella (informal) = Está lloviendo, así que lleva un paraguas | Está lloviendo, así que lleve un paraguas | Está lloviendo, aunque lleva un paraguas | Es lloviendo, así que lleva un paraguas
The house is big; besides, it has a garden = La casa es grande; además, tiene jardín | La casa es grande; sin embargo, tiene jardín | La casa está grande; además, tiene jardín | La casa es grande; además de, tiene jardín
Besides Spanish, I speak French = Además del español, hablo francés | Además el español, hablo francés | Además de el español, hablo francés | En cambio del español, hablo francés
In fact, I've never been there = De hecho, nunca he estado allí | De hecho, nunca he sido allí | Por hecho, nunca he estado allí | De hecho, nunca no he estado allí
I like summer; my sister, on the other hand, prefers winter = Me gusta el verano; mi hermana, en cambio, prefiere el invierno | Me gusta el verano; mi hermana, además, prefiere el invierno | Me gusta el verano; mi hermana, en cambio, prefieres el invierno | Me gusto el verano; mi hermana, en cambio, prefiere el invierno
However, nobody came = Sin embargo, nadie vino | Sin embargo, nadie vinieron | Por lo tanto, nadie vino | Sin embargo, nadie no vino
Therefore, we have to leave = Por lo tanto, tenemos que irnos | Por lo tanto, tenemos que irse | Por lo tanto, tenemos irnos | Sin embargo, tenemos que irnos
// --- mientras: while ---
I listen to music while I study = Escucho música mientras estudio | Escucho música en cuanto estudio | Escucho música mientras estudie | Escucho música mientras estudiando
She used to sing while she cooked = Cantaba mientras cocinaba | Cantaba mientras cocinó | Cantaba en cuanto cocinaba | Cantaba mientras cocinando
While you (informal) were sleeping, it snowed = Mientras dormías, nevó | Mientras dormiste, nevó | Mientras durmías, nevó | En cuanto dormías, nevó
We talked while we were waiting = Hablamos mientras esperábamos | Hablamos mientras esperando | Hablamos en cuanto esperábamos | Hablamos mientras esperáramos
Meanwhile, my brother was sleeping = Mientras tanto, mi hermano dormía | En cuanto tanto, mi hermano dormía | Mientras tanto, mi hermano dormiendo | Mientras tanto, mi hermano durmía
// --- ya que: since ---
Since it's Sunday, the stores are closed = Ya que es domingo, las tiendas están cerradas | Ya que está domingo, las tiendas están cerradas | Ya que es domingo, las tiendas están cerrados | Aunque es domingo, las tiendas están cerradas
Since you (you all) are here, let's eat = Ya que están aquí, vamos a comer | Ya que son aquí, vamos a comer | Hasta que están aquí, vamos a comer | Ya que estén aquí, vamos a comer
Since I didn't know, I asked = Ya que no sabía, pregunté | Ya que no supiera, pregunté | Ya que no sabía, pregunto | Aunque no sabía, pregunté
// --- en cuanto: future (subjunctive) or past (indicative) ---
as soon as you (informal) arrive = en cuanto llegues | en cuanto llegas | en cuanto llegarás | en cuanto llegaste
as soon as we finish = en cuanto terminemos | en cuanto terminamos | en cuanto terminaremos | en cuanto terminábamos
as soon as they call = en cuanto llamen | en cuanto llaman | en cuanto llamarán | en cuanto llamaron
as soon as she found out (past) = en cuanto se enteró | en cuanto se entere | en cuanto se enterará | en cuanto enteró
I'll call you (informal) as soon as I can = Te llamaré en cuanto pueda | Te llamaré en cuanto puedo | Te llamaré en cuanto podré | Te llamaré en cuanto pude
As soon as you (you all) see him, tell him = En cuanto lo vean, díganselo | En cuanto lo ven, díganselo | En cuanto lo verán, díganselo | En cuanto lo vean, dígaselo
As soon as I saw her, I recognized her = En cuanto la vi, la reconocí | En cuanto la vea, la reconocí | En cuanto la vi, le reconocí | En cuanto la vi, la reconozco
// --- a menos que: every person ---
unless you (informal) help me = a menos que me ayudes | a menos que me ayudas | a menos que me ayudarás | con tal de que me ayudes
unless we leave now = a menos que salgamos ya | a menos que salimos ya | a menos que saldremos ya | a menos que salgan ya
unless they invite us = a menos que nos inviten | a menos que nos invitan | a menos que los inviten | a menos que nos invitarán
unless it's too late = a menos que sea demasiado tarde | a menos que es demasiado tarde | a menos que será demasiado tarde | a menos que fue demasiado tarde
I won't buy it unless it's on sale = No lo compro a menos que esté en oferta | No lo compro a menos que está en oferta | No lo compro a menos que sea en oferta | No lo compro a menos que estará en oferta
// --- con tal de que: every person ---
provided that you (informal) call me = con tal de que me llames | con tal de que me llamas | con tal de que me llamarás | con tal que de me llames
provided that we finish = con tal de que terminemos | con tal de que terminamos | con tal de que terminaremos | con tal de que terminen
provided that they pay = con tal de que paguen | con tal de que pagan | con tal de que pagen | con tal de que pagarán
I'll go provided that you (you all) come too = Iré con tal de que ustedes vengan también | Iré con tal de que ustedes vienen también | Iré con tal de que ustedes vendrán también | Iré con tal de que ustedes vengas también
He'll do anything provided that she's happy = Hará cualquier cosa con tal de que ella esté feliz | Hará cualquier cosa con tal de que ella está feliz | Hará cualquier cosa con tal de que ella estará feliz | Hará cualquier cosa a menos que ella esté feliz
// --- other useful linking phrases ---
First we ate, then we went for a walk = Primero comimos, luego fuimos a pasear | Primero comimos, luego íbamos a pasear | Primero comimos, luego fuimos pasear | Primer comimos, luego fuimos a pasear
Finally, we arrived = Por fin llegamos | Por final llegamos | Al fin de llegamos | Para fin llegamos
Anyway, it doesn't matter = De todos modos, no importa | De todos modo, no importa | En todos modos, no importa | Por todos modos, no importa
for example = por ejemplo | para ejemplo | en ejemplo | por ejemplar
that is (in other words) = es decir | eso decir | es dicho | está decir
instead of = en vez de | en vez | en lugar | por vez de
not only Spanish but also English = no solo español, sino también inglés | no solo español, pero también inglés | no solo español, sino que también inglés | no solo español, si no también inglés
either tea or coffee = o té o café | ni té ni café | o té ni café | u té o café
neither he nor I = ni él ni yo | ni él ni mí | o él o yo | ni él o yo
Although I'd like to, I can't = Aunque me gustaría, no puedo | Aunque me gustaría, no pueda | Aunque me gustaría, no puedes | Aunque gustaría, no puedo
Even so, I'm going to try = Aun así, voy a intentarlo | Así aun, voy a intentarlo | Aun así, voy intentarlo | Aun así, voy a intentarla
Before leaving, close the windows (you all) = Antes de salir, cierren las ventanas | Antes de salgan, cierren las ventanas | Antes salir, cierren las ventanas | Antes de salir, cierran las ventanas
After eating, we went for a walk = Después de comer, fuimos a pasear | Después de comimos, fuimos a pasear | Después comer, fuimos a pasear | Después de comer, fuimos pasear
in conclusion = en conclusión | por conclusión | a conclusión | en concluir
Actually (in reality), I don't like it = En realidad, no me gusta | Actualmente, no me gusta | En realidad, no me gusto | En realidad, no lo me gusta
Currently, I live in Lima = Actualmente vivo en Lima | En realidad vivo en Lima | Actualmente vivo a Lima | Actualmente viví en Lima
Just so you (informal) know, I'm not angry = Para que sepas, no estoy enojado | Para que sabes, no estoy enojado | Por que sepas, no estoy enojado | Para que sepas, no soy enojado || Para que sepas, no estoy enojada | Para que sabes, no estoy enojada | Por que sepas, no estoy enojada | Para que sepas, no soy enojada
Just in case, bring a jacket (informal) = Por si acaso, trae una chaqueta | Por si acaso, traiga una chaqueta | Para si acaso, trae una chaqueta | Por si caso, trae una chaqueta
// --- opinions: every person ---
we agree = estamos de acuerdo | somos de acuerdo | estamos acuerdo | tenemos de acuerdo
Do you (informal) agree? = ¿Estás de acuerdo? | ¿Eres de acuerdo? | ¿Estás acuerdo? | ¿Está de acuerdo?
They don't agree with me = No están de acuerdo conmigo | No son de acuerdo conmigo | No están de acuerdo con mí | No están acuerdo conmigo
She agrees with us = Está de acuerdo con nosotros | Es de acuerdo con nosotros | Está de acuerdo con nos | Está acuerdo con nosotros
you (you all) are right = tienen razón | son razón | están razón | tiene razón
he's not right = no tiene razón | no es razón | no está razón | no tienes razón
I think it's going to rain = Creo que va a llover | Creo que vaya a llover | Creo que va llover | Creo de que va a llover
I don't think it's going to rain = No creo que vaya a llover | No creo que va a llover | No creo que vaya llover | No creo de que vaya a llover
I think you're (tú, to a boy) wrong = Me parece que estás equivocado | Me parece que eres equivocado | Me parece que estés equivocado | Me parezco que estás equivocado
I don't think it's fair = No me parece que sea justo | No me parece que es justo | No me parezco que sea justo | No me parece que sería justos
In your (informal) opinion, which one is better? = En tu opinión, ¿cuál es mejor? | Por tu opinión, ¿cuál es mejor? | En tu opinión, ¿cuál es más mejor? | En tu opinión, ¿cuál está mejor?
Are you (tú, to a boy) sure? = ¿Estás seguro? | ¿Eres seguro? | ¿Tienes seguro? | ¿Estás seguros?
I'm sure he's coming = Estoy seguro de que viene | Soy seguro de que viene | Estoy seguro de que venga | Estoy seguro que de viene || Estoy segura de que viene | Soy segura de que viene | Estoy segura de que venga | Estoy segura que de viene
We're not sure = No estamos seguros | No somos seguros | No estamos seguro | No tenemos seguros || No estamos seguras | No somos seguras | No estamos segura | No tenemos seguras
`, "levels-more-es.js");
  LEVELS_ES.push(...more.levels);
  Object.assign(LEVEL_B_ES, more.B);
  Object.assign(LEVEL_C_ES, more.C);
  CHECKPOINTS_ES.push(...more.checkpoints);
})();
