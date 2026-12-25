// De dónde vienen las palabras: se ve al tocar una palabra en el texto que se ilumina (subrayado punteado).
//   en:    lo que quiere decir la palabra entera
//   parts: sus piezas: [árabe, guía, lo que quiere decir la pieza sola]
//   note:  opcional; la historia detrás, u otras palabras de la misma raíz
// Las familias juntan las palabras de una raíz: tres consonantes que llevan un significado. Un hablante nativo
// debe revisar cada entrada (docs/REVIEW.md).
window.ETYMOLOGY = {
  'مَكْتَب': { en: 'una oficina, un escritorio', parts: [['مَ', 'ma', 'el lugar de'], ['ك ت ب', 'k-t-b', 'escribir']], note: 'El lugar donde se escribe. La misma raíz da كِتاب, un libro, y مَكْتَبة, una biblioteca o librería.' },
  'المَطْبَخ': { en: 'la cocina', parts: [['مَ', 'ma', 'el lugar de'], ['ط ب خ', 'T-b-j', 'cocinar']], note: 'El lugar de cocinar. بِتُطْبُخ, ella cocina, y طَبيخ, comida guisada, tienen la misma raíz.' },
  'المَتْحَف': { en: 'el museo', parts: [['مَ', 'ma', 'el lugar de'], ['تُحْفة', null, 'una obra maestra, un tesoro']], note: 'El lugar de los tesoros. تُحْفة! también se dice de cualquier maravilla: ¡increíble!' },
  'مُسْتَشْفى': { en: 'un hospital', parts: [['مُسْتَ', 'musta', 'el lugar donde se busca'], ['ش ف ي', 'sh-f-y', 'sanar']], note: 'A donde vas a que te sanen. بِالهَنا والشِّفا, con gusto y salud: buen provecho.' },
  'مُدَرِّس': { en: 'un maestro', parts: [['مُ', 'mu', 'el que'], ['د ر س', 'd-r-s', 'estudiar (con la letra doble: hacer que otros estudien)']], note: 'Una maestra: مُدَرِّسة. Una escuela: مَدْرَسة, el lugar de estudiar. Doblar la letra de en medio muchas veces quiere decir hacer que alguien lo haga.' },
  'سَلام': { en: 'paz; hola', parts: [['س ل م', 's-l-m', 'paz, estar a salvo y entero']], note: 'La misma raíz de السَّلامُ عَلَيْكُم, la paz sea contigo; مَعَ السَّلامة, (ve) con bien: adiós; سَلامْتَك, tu salud: que te mejores; y إسْلام, islam: entregarse en paz.' },
  'شُكْرًا': { en: 'gracias', parts: [['ش ك ر', 'sh-k-r', 'agradecer'], ['-an', 'an', '(como agradecimiento)']], note: 'Gracias (te las doy). مُتْشَكِّر, estoy agradecido, se usa igual de seguido en Egipto.' },
  'مَبْروك': { en: '¡felicidades!', parts: [['ma-…-uu', 'ma-…-uu', 'hecho, bendecido'], ['ب ر ك', 'b-r-k', 'bendición']], note: '¡Bendito! La respuesta: الله يِبارِك فيك, que Dios te bendiga, de la misma raíz.' },
  'النَّهارْده': { en: 'hoy', parts: [['النَّهار', 'in-nahaar', 'el día'], ['دَه', 'da', 'este']], note: 'Este día: النَّهار دَه, dicho de corrido. El árabe estándar dice اليَوْم.' },
  'دِلْوَقْتي': { en: 'ahora', parts: [['دي', 'di', 'este'], ['الوَقْت', 'il-wa2t', 'el tiempo, la hora']], note: 'Este momento: دي الوَقْت, dicho de corrido. Solo en Egipto; otros árabes dicen هَلَّق, هَلْأ, دابا o الآن.' },
  'إزَّيَّك': { en: '¿cómo estás?', parts: [['إزّاي', 'izzaay', 'cómo'], ['-ak', 'ak', 'tú']], note: '¿Cómo tú? إزّاي, cómo, viene del árabe antiguo إيش زَيّ, ¿como qué?' },
  'عايِز': { en: 'queriendo, quiero (un hombre)', parts: [['ع و ز', '3-w-z', 'necesitar, faltar']], note: 'Que le falta algo, que lo necesita: entonces, que lo quiere. Una mujer dice عايْزة. El árabe estándar dice أُريد.' },
  'إيه': { en: '¿qué?', parts: [['إيش', 'eesh', 'árabe antiguo: ¿qué cosa? (أيّ شَيْء)']], note: '¿Qué cosa?, gastado por los siglos hasta quedar en إيه. En Siria y Líbano es شو, en Marruecos آش.' },
  'خَلاص': { en: 'ya está; terminado; basta; bueno', parts: [['خ ل ص', 'j-l-S', 'terminar, quedar libre']], note: 'Terminado. También بَخَلَّص, termino. En Egipto la vas a oír cien veces al día.' },
  'مَعْلِش': { en: 'no pasa nada; perdón; está bien', parts: [['ما', 'ma', 'no'], ['عَلَيْه', '3aleeh', 'sobre ello'], ['شَيْء', 'shee2', 'una cosa']], note: 'No hay nada sobre ello: no hubo daño. La única palabra para tropiezos chicos, disculpas y consuelo.' },
  'يَلّا': { en: '¡ándale!, ¡vamos!', parts: [['يا', 'ya', 'oh'], ['الله', 'allaah', 'Dios']], note: '¡Oh, Dios!: se dice para ponerse en marcha. Gente de todo el mundo ya la usa.' },
  'الموبايْل': { en: 'el celular', parts: [['mobile', 'muubaayl', 'inglés: móvil']], note: 'El egipcio toma palabras prestadas sin pena: الكُمْبْيوتَر, البَنْك, التّاكْسي, الأوتوبيس. El árabe estándar diría الهاتِف المَحْمول, el teléfono que se carga.' },
  'أوضة': { en: 'un cuarto', parts: [['oda', 'ooDa', 'turco: un cuarto']], note: 'De cuatro siglos de gobierno otomano. El turco también le dio al egipcio أبْلة, hermana mayor, y el -gi de las palabras de oficios.' },
  'تَرابيزة': { en: 'una mesa', parts: [['trapeza', 'taraabiiza', 'griego: una mesa']], note: 'Una palabra griega, prima de nuestro trapecio, que llegó por el italiano. Egipto siempre fue un cruce de caminos: griego, copto, turco, italiano, francés e inglés dejaron palabras.' },
  'بِتاعي': { en: 'mío', parts: [['ب ت ع', 'b-t-3', 'pertenecer (egipcio)'], ['-i', 'i', 'mi, me']], note: 'Los egipcios dicen el X بِتاعي, el X mío: الشَّنْطة بِتاعْتي, mi bolsa. Una palabra femenina lleva بِتاعْتي.' },
  'سَلامْتَك': { en: '¡que te mejores!', parts: [['سَلامة', null, 'salud, estar entero'], ['-ak', 'ak', 'tu']], note: 'Tu salud. La respuesta: الله يِسَلِّمَك, que Dios te guarde.' },
};

// Familias de palabras: una raíz, muchas palabras. Salen en la página Palabras.
window.ROOTS = [
  { root: 'ك ت ب', en: 'escribir', words: [['كَتَب', null, 'él escribió'], ['كِتاب', null, 'un libro'], ['مَكْتَب', null, 'una oficina, un escritorio: el lugar de escribir'], ['مَكْتَبة', null, 'una biblioteca, una librería']] },
  { root: 'د ر س', en: 'estudiar', words: [['دَرَس', null, 'él estudió'], ['مَدْرَسة', null, 'una escuela: el lugar de estudiar'], ['مُدَرِّس', null, 'un maestro: el que te hace estudiar'], ['دَرْس', null, 'una lección']] },
  { root: 'س ل م', en: 'paz, estar a salvo y entero', words: [['سَلام', null, 'paz; hola'], ['مَعَ السَّلامة', null, 'adiós: con bien'], ['سَلامْتَك', null, 'que te mejores: tu salud'], ['إسْلام', null, 'islam: entregarse (en paz)']] },
  { root: 'ش غ ل', en: 'trabajo, estar ocupado', words: [['شُغْل', null, 'trabajo'], ['بَشْتَغَل', null, 'trabajo (yo)'], ['مَشْغول', null, 'ocupado'], ['شَغّال', null, 'funcionando, prendido']] },
  { root: 'ع ر ف', en: 'saber', words: [['عارِف', null, 'sabiendo, sé'], ['مَعْرَفْش', null, 'no sé'], ['مَعْروف', null, 'conocido; un favor'], ['تِعْرَف', null, 'sabes']] },
  { root: 'ف ه م', en: 'entender', words: [['فاهِم', null, 'entendiendo, entiendo'], ['فَهِمْت', null, 'entendí'], ['مَفْهوم', null, 'entendido, claro']] },
  { root: 'ح ب ب', en: 'amor', words: [['بَحِبّ', null, 'quiero, me gusta'], ['حَبيبي', null, 'mi amor, mi querido'], ['حُبّ', null, 'amor'], ['مَحْبوب', null, 'querido, popular']] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
