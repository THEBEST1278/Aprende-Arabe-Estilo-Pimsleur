// Las letras árabes, para la pestaña Letras: 28 letras, luego las marcas de vocal y los signos.
//   th      – la letra y sus formas: sola, al principio, en medio y al final
//   name    – el nombre de la letra, que dice la voz
//   rom     – el nombre en letras latinas (de app/lang.js)
//   kind    – 'letter', 'long', 'throat', 'heavy', 'vowel', 'sign' o 'join'
//   sound   – el sonido, corto: grande en la tarjeta de Sonidos
//   say     – lo que dice el narrador sobre el sonido, comparado con el español
//   example – una palabra con ella {th, en}
// Un hablante nativo debe revisar cada ejemplo (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'letters1', title: 'Letras 1 · ا ب ت ث ن ي',
        items: [
          S('long', 'ا ـا', 'ألِف', 'aa', 'Alif, una raya derecha, es la vocal larga aa, como en padre pero el doble de larga. Nunca se une a la letra de después. Al principio de una palabra solo carga una vocal', ex('باب', 'una puerta')),
          S('letter', 'ب بـ ـبـ ـب', 'با', 'b', 'Ba, un plato con un punto abajo, es b', ex('بَيْت', 'una casa')),
          S('letter', 'ت تـ ـتـ ـت', 'تا', 't', 'Ta tiene dos puntos arriba. Es t', ex('تَمام', 'perfecto, muy bien')),
          S('letter', 'ث ثـ ـثـ ـث', 'ثا', 's o t', 'Tha tiene tres puntos: en árabe estándar es la z de España, como en zapato. Los egipcios la dicen t en las palabras de diario y s en las cultas: تَلاتة, tres', ex('تَلاتة', 'tres')),
          S('letter', 'ن نـ ـنـ ـن', 'نون', 'n', 'Nun, un plato más hondo con un punto arriba, es n', ex('نُصّ', 'la mitad')),
          S('long', 'ي يـ ـيـ ـي', 'يا', 'y, ii, ee', 'Ya, con dos puntos abajo, es y como consonante, y la vocal larga ii, una i sostenida. Después de una a es ee, una e larga', ex('فين', '¿dónde?')),
        ],
      },
      {
        key: 'letters2', title: 'Letras 2 · ج ح خ د ذ ر ز',
        items: [
          S('letter', 'ج جـ ـجـ ـج', 'جيم', 'g', 'Gim es la g de gato: es la marca de El Cairo. Casi todos los demás árabes la dicen como la j inglesa', ex('جَميل', 'hermoso')),
          S('throat', 'ح حـ ـحـ ـح', 'حا', '7', 'Ha sin punto es el 7 de la guía: una h fuerte, de puro aire, desde el fondo de la garganta, como cuando empañas un espejo. Más suave y más honda que nuestra jota', ex('حِلْو', 'bonito, dulce')),
          S('throat', 'خ خـ ـخـ ـخ', 'خا', 'j', 'Kha, con un punto arriba, es nuestra jota, la fuerte de España: raspa. Ya la sabes', ex('خَلاص', 'ya está')),
          S('letter', 'د ـد', 'دال', 'd', 'Dal es d, siempre firme, como en dar. Nunca se une a la letra de después', ex('دِلْوَقْتي', 'ahora')),
          S('letter', 'ذ ـذ', 'ذال', 'z o d', 'Dhal, con un punto, es en árabe estándar la d suave de nada. Los egipcios la dicen d o z', ex('هَذا', 'esto (árabe estándar)')),
          S('letter', 'ر ـر', 'را', 'r', 'Ra es la r suave de pero. Baja de la línea y nunca se une a la siguiente', ex('رايِح', 'voy, yendo')),
          S('letter', 'ز ـز', 'زاي', 'z', 'Zay es ra con un punto: una z que zumba, como una abeja. No es la z del español', ex('زَيّ', 'como')),
        ],
      },
      {
        key: 'letters3', title: 'Letras 3 · س ش ص ض ط ظ',
        items: [
          S('letter', 'س سـ ـسـ ـس', 'سين', 's', 'Sin, tres dientitos, es s', ex('ساعة', 'una hora')),
          S('letter', 'ش شـ ـشـ ـش', 'شين', 'sh', 'Shin, los dientes con tres puntos, es sh, como al pedir silencio', ex('شاي', 'té')),
          S('heavy', 'ص صـ ـصـ ـص', 'صاد', 'S', 'Sad es una S pesada: di s con la parte de atrás de la lengua levantada y los labios un poco redondos. Las vocales de al lado se oscurecen: صَباح, mañana', ex('صَباح', 'la mañana')),
          S('heavy', 'ض ضـ ـضـ ـض', 'ضاد', 'D', 'Dad es una D pesada. Al árabe le dicen la lengua del Dad, porque casi ninguna otra tiene ese sonido', ex('أبْيَض', 'blanco')),
          S('heavy', 'ط طـ ـطـ ـط', 'طا', 'T', 'Ta con un palo alto es una T pesada', ex('طَيِّب', 'bien, de acuerdo; bueno')),
          S('heavy', 'ظ ظـ ـظـ ـظ', 'ظا', 'Z', 'Za, con un punto, es una Z pesada en Egipto: zumba, y oscura', ex('بِالظَّبْط', 'exactamente')),
        ],
      },
      {
        key: 'letters4', title: 'Letras 4 · ع غ ف ق ك',
        items: [
          S('throat', 'ع عـ ـعـ ـع', 'عين', '3', 'Ayn es el 3 de la guía: aprieta la garganta, como si te fueras a atragantar, y deja pasar la voz. Al principio cuesta; llega de tanto oírla', ex('عَرَبي', 'árabe')),
          S('throat', 'غ غـ ـغـ ـغ', 'غين', 'gh', 'Ghayn, con un punto, es gh: hacer gárgaras con la voz, como la r francesa. Se parece a la g de agua, pero más atrás', ex('غالي', 'caro')),
          S('letter', 'ف فـ ـفـ ـف', 'فا', 'f', 'Fa, un punto sobre un circulito, es f', ex('فول', 'habas')),
          S('letter', 'ق قـ ـقـ ـق', 'قاف', '2 o q', 'Qaf, dos puntos sobre un círculo más hondo, es q, una k de muy atrás, en árabe estándar. El Cairo la dice como un corte en la garganta, el 2 de la guía: قَهْوة, 2ahwa, café', ex('قَهْوة', 'café')),
          S('letter', 'ك كـ ـكـ ـك', 'كاف', 'k', 'Kaf es k. Su forma es la que más cambia: alta cuando va sola o al final, con un rasguito adentro', ex('كْوَيِّس', 'bien, bueno')),
        ],
      },
      {
        key: 'letters5', title: 'Letras 5 · ل م ه و',
        items: [
          S('letter', 'ل لـ ـلـ ـل', 'لام', 'l', 'Lam es l, un gancho alto', ex('لَيْه', '¿por qué?')),
          S('letter', 'م مـ ـمـ ـم', 'ميم', 'm', 'Mim, una cabecita redonda, es m', ex('مَيَّة', 'agua')),
          S('letter', 'ه هـ ـهـ ـه', 'ها', 'h', 'Ha es una h ligera, un soplo, como la h de hello en inglés: no es jota y no es muda. Es la que más cambia de forma', ex('هِنا', 'aquí')),
          S('long', 'و ـو', 'واو', 'w, uu, oo', 'Waw es w como consonante, la u de hueso, y la vocal larga uu. Después de una a es oo, una o larga. Nunca se une a la siguiente. Sola delante de una palabra quiere decir y', ex('يَوْم', 'un día')),
        ],
      },
      {
        key: 'marks', title: 'Letras 6 · Las marcas de vocal',
        items: [
          S('vowel', 'بَ', 'فَتْحة', 'a', 'Fatha, una rayita encima de la letra, es una a corta', ex('أنا', 'yo')),
          S('vowel', 'بِ', 'كَسْرة', 'i', 'Kasra, una rayita debajo de la letra, es una i corta', ex('مِن', 'de')),
          S('vowel', 'بُ', 'ضَمّة', 'u', 'Damma, un waw chiquito encima de la letra, es una u corta', ex('بُكْرة', 'mañana')),
          S('vowel', 'بْ', 'سُكون', 'sin vocal', 'Sukun, un anillito encima de la letra, quiere decir que no sigue vocal', ex('شُكْرًا', 'gracias')),
          S('vowel', 'بّ', 'شَدّة', 'doble', 'Shadda, una w chiquita encima de la letra, la hace doble: sostenla un momento más. حَتّى, 7atta', ex('سُكَّر', 'azúcar')),
          S('vowel', 'بًا', 'تَنْوين', 'an', 'Dos rayitas, tanwin, agregan una n: -an, -in, -un. La que más se ve es -an, en una palabra que termina en alif: شُكْرًا, shukran', ex('أهْلًا', 'hola, bienvenido')),
        ],
      },
      {
        key: 'signs', title: 'Letras 7 · Hamza, ta marbuta y otros signos',
        items: [
          S('sign', 'ء أ إ ؤ ئ', 'هَمْزة', '2', 'Hamza, una colita, es el 2 de la guía: un corte en la garganta, como entre las dos vocales de un ajá cortado, o-o. Va sola, o sobre un alif, un waw o un ya. Al principio de una palabra, أ es a y إ es i', ex('سُؤال', 'una pregunta')),
          S('sign', 'آ', 'ألِف مَدّة', 'aa', 'Alif madda, un alif con una ola encima, es una aa larga al principio de una palabra', ex('آسِف', 'perdón')),
          S('sign', 'ة ـة', 'تا مَرْبوطة', 'a', 'Ta marbuta, una ha con dos puntos, termina casi todas las palabras femeninas: es a. Antes de otro sustantivo se dice t: ساعِةْ, saa3it, el reloj de', ex('سَنة', 'un año')),
          S('sign', 'ى ـى', 'ألِف مَقْصورة', 'a', 'Alif maqsura, un ya sin puntos, es a al final de una palabra', ex('عَلى', 'en, sobre')),
          S('join', 'لا', 'لام ألِف', 'la', 'Lam y alif juntos hacen esta sola forma, لا: la. Sola quiere decir no (en Egipto: لأ, la2)', ex('لازِم', 'hay que')),
          S('join', 'ال', 'ألِف لام', 'il-', 'Al, el o la, unido a la palabra de después: il-. Es el al- de almohada y alcalde. Antes de las letras solares (t, d, r, z, s, sh, S, D, T, Z, n, y la g de El Cairo) la l se vuelve esa letra, y una shadda lo muestra: الشّاي, ish-shaay, el té', ex('الشّاي', 'el té')),
        ],
      },
    ],
  };

  // Los nombres y los ejemplos en las letras de la guía salen de app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
