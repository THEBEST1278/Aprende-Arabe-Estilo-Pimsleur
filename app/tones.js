// Las vocales largas y cortas, y los sonidos difíciles del árabe egipcio, para Letras › Larga y corta,
// Escuchar › Larga o corta y Escuchar › Sonidos difíciles.
//
// Una vocal larga (aa, ii, uu, ee, oo) dura más o menos el doble que una corta, y eso cambia la palabra:
// كَتَب katab, él escribió; كاتِب kaatib, un escritor.
//
//   check(palabra)     las sílabas de una palabra, cuáles son largas, y cómo suena
//   CHART              palabras con una sola vocal larga, según dónde está
//   CONTRASTS          palabras que solo cambian en lo largo o en una letra doble
//   CHANGES            sonidos de El Cairo que no se dicen como se escriben, con ejemplos
//   SOUNDS, KINDS      pares de palabras a un sonido de distancia
//
// Un hablante nativo debe revisar cada palabra (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'primera', 2: 'segunda', 3: 'tercera', 4: 'cuarta', 5: 'quinta', 6: 'sexta' };
  const LABEL = { 1: 'Vocal larga en la 1.ª', 2: 'Vocal larga en la 2.ª', 3: 'Vocal larga en la 3.ª', 4: 'Vocal larga en la 4.ª' };
  const SHORT = { 1: '1.ª', 2: '2.ª', 3: '3.ª', 4: '4.ª' };
  const TONE_NAMES = { 1: 'long-first', 2: 'long-second', 3: 'long-third', 4: 'long-fourth' };
  const TONE_HOW = { 1: 'la primera sílaba es la larga', 2: 'la segunda sílaba es la larga', 3: 'la tercera sílaba es la larga', 4: 'la cuarta sílaba es la larga' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // Una palabra, sílaba por sílaba. Null si no es una sola palabra.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || !LANG.wordRe.test(w) || /[^\u0621-\u0670\u067E\u0686\u06A4\u06AF]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    const tone = k >= 0 && n > 1 ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `Una sílaba, ${parts[0].long ? 'con vocal larga' : 'con vocal corta'}: se dice ${a.sound}.`
      : longs.length === 0
        ? `${n} sílabas (${list}), todas cortas: se dice rápido, ${a.sound}.`
        : longs.length === 1
          ? `${n} sílabas (${list}): la ${ORD[k + 1]}, ${syls[k].text}, es larga; sostenla un poco. Se dice ${a.sound}.`
          : `${n} sílabas (${list}): ${longs.map(i => syls[i].text).join(' y ')} son largas. Se dice ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 sílabas', '3 sílabas'],
    cols: [
      { key: '1', label: '1.ª', sub: 'larga la primera' },
      { key: '2', label: '2.ª', sub: 'larga la segunda' },
      { key: '3', label: '3.ª', sub: 'larga la tercera' },
    ],
    rows: {
      '2 sílabas': { 1: [W('ساعة', null, 'una hora; un reloj'), W('شارِع', null, 'una calle')], 2: [W('كِتاب', null, 'un libro'), W('جَميل', null, 'hermoso')], 3: [] },
      '3 sílabas': { 1: [W('فاكْهة', null, 'fruta'), W('قاهِرة', null, 'El Cairo (sin il-)')], 2: [W('مَدينة', null, 'una ciudad'), W('حَبيبي', null, 'mi amor, mi querido')], 3: [W('بُرْتُقان', null, 'naranjas')] },
    },
  };

  // Palabras que solo cambian en una vocal larga o una letra doble. El ejercicio pone una y pregunta cuál.
  const CONTRASTS = [
    { key: 'katab', title: 'كَتَب, كاتِب', note: 'katab, todo corto: él escribió. kaatib, con aa larga: un escritor. Sostén la larga más o menos el doble.', words: [W('كَتَب', null, 'él escribió'), W('كاتِب', null, 'un escritor')] },
    { key: 'alam', title: 'عَلَم, عالَم', note: '3alam, una bandera; 3aalam, el mundo.', words: [W('عَلَم', null, 'una bandera'), W('عالَم', null, 'el mundo')] },
    { key: 'gamal', title: 'جَمَل, جَمال', note: 'gamal, un camello; gamaal, belleza.', words: [W('جَمَل', null, 'un camello'), W('جَمال', null, 'la belleza')] },
    { key: 'hamam', title: 'حَمام, حَمّام', note: '7amaam, palomas; 7ammaam, un baño. La shadda ّ hace doble una letra: sostén la m un momento más.', words: [W('حَمام', null, 'palomas'), W('حَمّام', null, 'un baño')] },
  ];

  // Sonidos que un principiante diría mal. Salen en la página Larga y corta, una tarjeta cada uno.
  const CHANGES = [
    { key: 'qaf', title: 'ق es un corte en la garganta', note: 'En El Cairo la letra ق no se dice q sino como un corte en la garganta, un hipo chiquito: قَهْوة es 2ahwa, café; قَلْب 2alb, un corazón. La guía lo escribe 2. En unas pocas palabras del Corán y de las noticias se queda en q.',
      words: [W('قَهْوة', null, 'café'), W('قَلْب', null, 'un corazón'), W('دِقيقة', null, 'un minuto'), W('قُلْت', null, 'dije')] },
    { key: 'gim', title: 'ج es la g de gato', note: 'En otros países ج suena como la j inglesa, pero los egipcios la dicen g, como en gato: جَميل gamiil, hermoso; جِنَيْه gineeh, una libra.',
      words: [W('جَميل', null, 'hermoso'), W('جِنَيْه', null, 'una libra (dinero)'), W('جوز', null, 'un esposo'), W('مَوْجود', null, 'aquí, hay')] },
    { key: 'ain', title: 'ع: el apretón', note: 'ع es un sonido que el español no tiene: aprieta el fondo de la garganta, como si te fueras a atragantar, y deja pasar la voz. La guía lo escribe 3. Sin él las palabras cambian: 3alam es una bandera, 2alam dolor.',
      words: [W('عَرَبي', null, 'árabe'), W('عايِز', null, 'quiero'), W('مَعْلِش', null, 'no pasa nada'), W('ساعة', null, 'una hora')] },
    { key: 'ha', title: 'ح: una h de aire, desde la garganta', note: 'ح es una h con la garganta apretada, como cuando echas aliento a los lentes para limpiarlos: حَبيبي 7abiibi, mi amor. No raspa como la jota. La guía la escribe 7. La h sencilla, ه, es un soplo ligero, como la h inglesa.',
      words: [W('حَبيبي', null, 'mi amor'), W('صَباح', null, 'la mañana'), W('الحَمْدُ لِلّه', null, 'gracias a Dios'), W('أحْمَد', null, 'Ahmed')] },
    { key: 'kh', title: 'خ y غ: desde atrás', note: 'خ es nuestra jota, la que raspa: خَلاص jalaaS, ya está. غ es el mismo lugar pero con voz, como hacer gárgaras, la r francesa: غالي ghaali, caro.',
      words: [W('خَلاص', null, 'ya está, basta'), W('أُخْت', null, 'una hermana'), W('غالي', null, 'caro'), W('شُغْل', null, 'trabajo')] },
    { key: 'heavy', title: 'Las letras pesadas', note: 'ص ض ط ظ son s, d, t y z dichas con la parte de atrás de la lengua levantada, y eso oscurece las vocales de al lado: صَباح Sabaa7, la mañana; طَيِّب Tayyib, de acuerdo. La guía las escribe con mayúscula: S, D, T, Z.',
      words: [W('صَباح', null, 'la mañana'), W('طَيِّب', null, 'de acuerdo, bien'), W('ضَروري', null, 'necesario'), W('مَظْبوط', null, 'exacto, bien hecho')] },
    { key: 'article', title: 'il- y las letras solares', note: 'El artículo ال, el o la, es il-: el mismo al- de azúcar, almohada y aceite. Antes de t, d, s, sh, S, D, T, Z, z, r, n y l (las letras solares) la l se vuelve esa letra, y la shadda ّ lo muestra: الشّاي ish-shaay, el té; النّيل in-niil, el Nilo; pero البَيْت il-beet, la casa.',
      words: [W('الشّاي', null, 'el té'), W('النّيل', null, 'el Nilo'), W('البَيْت', null, 'la casa'), W('القَهْوة', null, 'el café')] },
    { key: 'ta', title: 'ة: a, o it', note: 'ة, una t redonda, marca casi todas las palabras femeninas: se dice a al final, como nuestras palabras en -a, e it cuando sigue otra palabra que dice de quién es; aquí se escribe ةْ: ساعة saa3a, una hora; ساعِةْ إيدي saa3it iidi, mi reloj (la hora de mi mano).',
      words: [W('ساعة', null, 'una hora'), W('مَدْرَسة', null, 'una escuela'), W('أوضِةْ النَّوْم', null, 'la recámara'), W('قَهْوة', null, 'café')] },
    { key: 'ee', title: 'ee y oo', note: 'Donde otros árabes dicen ay y aw, El Cairo tiene ee y oo largas: بَيْت beet, una casa; يَوْم yoom, un día. Se escriben con ي y و.',
      words: [W('بَيْت', null, 'una casa'), W('يَوْم', null, 'un día'), W('فَوْق', null, 'arriba'), W('لَيْه', null, 'por qué')] },
    { key: 'th', title: 'ث y ذ en Egipto', note: 'Las letras árabes de la z de España y de la d suave de nada se dicen en Egipto t o s, y d o z. En las palabras de diario los egipcios hasta las escriben con ت y د: تَلاتة talaata, tres; دَه da, este.',
      words: [W('تَلاتة', null, 'tres'), W('كِتير', null, 'mucho'), W('دَه', null, 'este'), W('دَهَب', null, 'oro')] },
  ];

  // Pares a un sonido de distancia, para Escuchar › Sonidos difíciles.
  const SOUNDS = [
    { key: 'haram', kind: 'throat', title: 'حَرَم o هَرَم', words: [W('حَرَم', null, 'un santuario'), W('هَرَم', null, 'una pirámide')] },
    { key: 'hal', kind: 'throat', title: 'حال o خال', words: [W('حال', null, 'un estado, cómo está uno'), W('خال', null, 'un tío (hermano de la mamá)')] },
    { key: 'alam', kind: 'throat', title: 'عَلَم o أَلَم', words: [W('عَلَم', null, 'una bandera'), W('أَلَم', '2alam', 'dolor')] },
    { key: 'ghali', kind: 'throat', title: 'غالي o عالي', words: [W('غالي', null, 'caro; querido'), W('عالي', null, 'alto')] },
    { key: 'qalb', kind: 'throat', title: 'قَلْب o كَلْب', words: [W('قَلْب', null, 'un corazón'), W('كَلْب', null, 'un perro')] },
    { key: 'seef', kind: 'heavy', title: 'صَيْف o سَيْف', words: [W('صَيْف', null, 'verano'), W('سَيْف', null, 'una espada')] },
    { key: 'tiin', kind: 'heavy', title: 'طين o تين', words: [W('طين', null, 'lodo'), W('تين', null, 'higos')] },
    { key: 'darb', kind: 'heavy', title: 'ضَرْب o دَرْب', words: [W('ضَرْب', null, 'golpear'), W('دَرْب', null, 'un camino, un callejón')] },
    { key: 'katab', kind: 'len', title: 'كَتَب o كاتِب', words: [W('كَتَب', null, 'él escribió'), W('كاتِب', null, 'un escritor')] },
    { key: 'gamal', kind: 'len', title: 'جَمَل o جَمال', words: [W('جَمَل', null, 'un camello'), W('جَمال', null, 'la belleza')] },
    { key: 'hamam', kind: 'double', title: 'حَمام o حَمّام', words: [W('حَمام', null, 'palomas'), W('حَمّام', null, 'un baño')] },
  ];
  const KINDS = { throat: 'los sonidos de la garganta', heavy: 'pesada o ligera', len: 'corta o larga', double: 'sencilla o doble' };

  // Una palabra sin una única sílaba larga: cómo llamarla.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'Larga' : 'Corta';
    return longs ? `${longs} largas` : 'Todo corto';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
