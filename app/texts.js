// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [árabe, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["فاتِح", null, "Abierto"],
    ["قافِل النَّهارْده", null, "Cerrado hoy"],
    ["خُروج", null, "Salida"],
    ["حَمّام", null, "Baño"],
    ["صَيْدَلِيَّة", null, "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Mona se presenta", kind: "Una presentación", lines: [
    ["أهْلًا! أنا اِسْمي مُنى.", null, "¡Hola! Me llamo Mona."],
    ["أنا ساكْنة في القاهِرة.", null, "Vivo en El Cairo."],
    ["عَنْدي تَلاتين سَنة، وأنا مُدَرِّسة.", null, "Tengo treinta años y soy maestra."],
    ["أنا مِتْجَوِّزة، وعَنْدي طِفْلَيْن.", null, "Estoy casada y tengo dos hijos."],
    ["بَحِبّ المَزّيكا.", null, "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene Mona?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["أهْلًا! آسِف، أنا مِتْأخَّر.", null, "¡Hola! Perdón, voy tarde."],
    ["الدُّنْيا بِتْمَطَّر أوي.", null, "Está lloviendo mucho."],
    ["أنا في الأوتوبيس.", null, "Estoy en el autobús."],
    ["هَكون في القَهْوة كَمان عَشَر دَقايِق.", null, "Llego al café en diez minutos."],
    ["أنا جَعان أوي! {>أشوفَك|أشوفِك} بَعْدين!", null, "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["لَوْ {>سَمَحْت|سَمَحْتي}، {>روح|روحي} السّوق.", null, "Por favor, ve al mercado."],
    ["مِحْتاجين عيش ولَبَن وبيض.", null, "Necesitamos pan, leche y huevos."],
    ["وكيلو طَماطِم.", null, "Y un kilo de tomates."],
    ["ما تِشْتِريش سَمَك: دَه غالي أوي.", null, "No compres pescado: es demasiado caro."],
    ["شُكْرًا! {>أشوفَك|أشوفِك} بِاللَّيْل.", null, "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "Un mensaje desde Alejandría", kind: "Un mensaje", lines: [
    ["أهْلًا! أنا دِلْوَقْتي في إسْكِنْدِرِيَّة.", null, "¡Hola! Ahora estoy en Alejandría."],
    ["دي أوِّل مَرّة ليّا هِنا، والمَدينة جَميلة أوي.", null, "Es mi primera vez aquí, y es muy bonito."],
    ["إمْبارِح رُحْت المَتْحَف.", null, "Ayer fui al museo."],
    ["الأكْل حِلْو أوي، ورِخيص.", null, "La comida es muy buena y es barata."],
    ["بُكْرة الدُّنْيا هَتْمَطَّر، عَشان كِده هَقْعُد في الفُنْدُق.", null, "Mañana va a llover, así que me quedo en el hotel."],
    ["{>وَحَشْتِني|وَحَشْتيني}!", null, "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["أهْلًا يا {>حَبيبي|حَبيبْتي}! {>عامِل|عامْلة} إيه النَّهارْده؟", null, "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["ماما بِتْقول إن {>عَنْدَك|عَنْدِك} سُخونِيَّة.", null, "Tu mamá dice que tienes fiebre."],
    ["{>اِشْرَب|اِشْرَبي} شاي و{>نام|نامي} كِتير.", null, "Toma té y duerme mucho."],
    ["{>ما تْروحْش|ما تْروحيش} الشُّغْل بُكْرة.", null, "No vayas al trabajo mañana."],
    ["أنا {>بَصَلّيلَك|بَصَلّيلِك}.", null, "Estoy orando por ti."],
    ["{>سَلامْتَك|سَلامْتِك}! رَبِّنا {>يِخَلّيك|يِخَلّيكي}!", null, "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["في يَوْم، سارة راحِت السّوق.", null, "Un día, Sara fue al mercado."],
    ["فَجْأة قالِت: \"فين مَحْفَظْتي؟\"", null, "De repente dijo: «¿Dónde está mi billetera?»."],
    ["كانِت قَلْقانة أوي.", null, "Estaba muy preocupada."],
    ["راجِل قال: \"دي مَحْفَظْتِك؟\"", null, "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"أيْوَه! شُكْرًا!\" قالِت سارة.", null, "«¡Sí! ¡Gracias!», dijo Sara."],
    ["في الآخِر كانِت مَبْسوطة. \"الحَمْدُ لِلّه!\"", null, "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Sara?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
