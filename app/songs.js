// Canciones para la pestaña Canción. Solo palabras de uso libre: un canto escrito para esta app, dos canciones
// infantiles tradicionales, y el himno de Egipto, de 1923.
//   sections: líneas de th (árabe), en (significado), gloss: pares [español, árabe] en el orden del español,
//             para que el significado se ilumine palabra por palabra. La guía: app/lang.js.
//   words: vocabulario clave, que se enseña al principio de la canción (y se suma a Palabras)
// node tools/check_course.js también las revisa. Un hablante nativo debe revisar cada línea.
window.SONGS = [
  {
    id: 'throat',
    title: 'عين، حا، ها',
    titleEn: 'El canto de la garganta',
    artist: 'Un canto · escrito para esta app',
    source: '',
    video: '',
    about: 'Tres sonidos que se hacen en la garganta: ع (3), un apretón en el fondo; ح (7), una h de aire, como empañar un espejo; y خ (j), nuestra jota. Di cada par y oye la diferencia.',
    sections: [
      { name: 'Canto', lines: [
        { th: 'عَمَل، أمَل', en: 'trabajo, esperanza', gloss: [['trabajo', 'عَمَل'], ['esperanza', 'أمَل']] },
        { th: 'حَرّ، هَرّ', en: 'calor, se escapó', gloss: [['calor', 'حَرّ'], ['se escapó', 'هَرّ']] },
        { th: 'خال، حال', en: 'un tío, un estado', gloss: [['un tío', 'خال'], ['un estado', 'حال']] },
        { th: 'قَلْب، كَلْب', en: 'un corazón, un perro', gloss: [['un corazón', 'قَلْب'], ['un perro', 'كَلْب']] },
        { th: 'عين، حا، ها!', en: '¡ain, ha, ha!', gloss: [['ain', 'عين'], ['ha', 'حا'], ['ha', 'ها']] },
      ] },
    ],
    words: [
      { id: 'song-work', en: 'trabajo, el hacer', th: 'عَمَل' },
      { id: 'song-hope', en: 'esperanza', th: 'أمَل' },
      { id: 'song-heart', en: 'un corazón', th: 'قَلْب' },
    ],
    more: [
      { id: 'song-dog', en: 'un perro', th: 'كَلْب' },
      { id: 'song-uncle', en: 'un tío (hermano de la mamá)', th: 'خال' },
    ],
  },
  {
    id: 'tree',
    title: 'يا طالِع الشَّجَرة',
    titleEn: 'Tú que subes al árbol',
    artist: 'Una canción infantil · tradicional',
    source: '',
    video: '',
    about: 'Una rima que todo niño egipcio conoce, cantada a alguien que está arriba de un árbol: tráeme una vaca, para ordeñarla y darme de beber con la cuchara de porcelana. Pero la cuchara se rompe…',
    sections: [
      { name: 'Canción', lines: [
        { th: 'يا طالِع الشَّجَرة', en: 'tú que subes al árbol', gloss: [['tú', 'يا'], ['que subes', 'طالِع'], ['al árbol', 'الشَّجَرة']] },
        { th: 'هاتْلي مَعاك بَقَرة', en: 'tráeme contigo una vaca', gloss: [['tráeme', 'هاتْلي'], ['una vaca', 'بَقَرة'], ['contigo', 'مَعاك']] },
        { th: 'تِحْلِب وِتِسْقيني', en: 'para ordeñarla y darme de beber', gloss: [['para ordeñarla', 'تِحْلِب'], ['y darme de beber', 'وِتِسْقيني']] },
        { th: 'بِالمَعْلَقة الصّيني', en: 'con la cuchara de porcelana', gloss: [['con la cuchara', 'بِالمَعْلَقة'], ['de porcelana', 'الصّيني']] },
        { th: 'والمَعْلَقة اِنْكَسَرِت', en: 'y la cuchara se rompió', gloss: [['y la cuchara', 'والمَعْلَقة'], ['se rompió', 'اِنْكَسَرِت']] },
        { th: 'يا مين يِداويني', en: 'ay, ¿quién me va a curar?', gloss: [['ay', 'يا'], ['quién', 'مين'], ['me va a curar', 'يِداويني']] },
      ] },
    ],
    words: [
      { id: 'song-tree', en: 'el árbol', th: 'الشَّجَرة' },
      { id: 'song-cow', en: 'una vaca', th: 'بَقَرة' },
      { id: 'song-spoon', en: 'la cuchara', th: 'المَعْلَقة' },
    ],
    more: [
      { id: 'song-bring-me', en: '¡tráeme!', th: 'هاتْلي' },
      { id: 'song-with-you', en: 'contigo', th: 'مَعاك' },
    ],
  },
  {
    id: 'halo',
    title: 'حالو يا حالو',
    titleEn: 'Halo ya halo (una canción de Ramadán)',
    artist: 'Una canción de Ramadán · tradicional',
    source: '',
    video: '',
    about: 'En Ramadán los niños van de puerta en puerta con sus faroles (فانوس), cantan esto y piden unas monedas o dulces. Como quien pide posada.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'حالو يا حالو', en: 'halo, oh halo', gloss: [['halo', 'حالو'], ['oh', 'يا'], ['halo', 'حالو']] },
        { th: 'رَمَضان كَريم يا حالو', en: 'el Ramadán es generoso, oh halo', gloss: [['el Ramadán', 'رَمَضان'], ['es generoso', 'كَريم'], ['oh', 'يا'], ['halo', 'حالو']] },
        { th: 'فُكّ الكيس وِادّينا بَقْشيش', en: 'abre la bolsa y danos una propina', gloss: [['abre', 'فُكّ'], ['la bolsa', 'الكيس'], ['y danos', 'وِادّينا'], ['una propina', 'بَقْشيش']] },
        { th: 'يا نِروح ما نْجيش يا حالو', en: 'o nos vamos y no volvemos, oh halo', gloss: [['o', 'يا'], ['nos vamos', 'نِروح'], ['y no volvemos', 'ما نْجيش'], ['oh', 'يا'], ['halo', 'حالو']] },
      ] },
    ],
    words: [
      { id: 'song-generous', en: 'generoso', th: 'كَريم' },
      { id: 'song-tip', en: 'una propina', th: 'بَقْشيش' },
      { id: 'song-lantern', en: 'un farol de Ramadán', th: 'فانوس' },
    ],
    more: [
      { id: 'song-purse', en: 'una bolsa', th: 'الكيس' },
    ],
  },
  {
    id: 'biladi',
    title: 'بِلادي، بِلادي، بِلادي',
    titleEn: 'Mi país (el himno de Egipto)',
    artist: 'Sayed Darwish · Mohamed Younis el-Qadi · 1923',
    source: '',
    video: '',
    about: 'El himno nacional de Egipto, de una canción de 1919 de Sayed Darwish. La letra está en árabe estándar, la lengua de las canciones y los discursos, así que suena más solemne que el egipcio de diario: لَكِ (laki), para ti, donde El Cairo dice لِيكي (liiki).',
    sections: [
      { name: 'Coro', lines: [
        { th: 'بِلادي، بِلادي، بِلادي', en: 'mi país, mi país, mi país', gloss: [['mi país', 'بِلادي'], ['mi país', 'بِلادي'], ['mi país', 'بِلادي']] },
        { th: 'لَكِ حُبّي وَفُؤادي', en: 'para ti, mi amor y mi corazón', gloss: [['para ti', 'لَكِ'], ['mi amor', 'حُبّي'], ['y mi corazón', 'وَفُؤادي']] },
      ] },
      { name: 'Estrofa', lines: [
        { th: 'مِصْرُ يا أُمَّ البِلاد', en: 'Egipto, madre de todas las tierras', gloss: [['Egipto', 'مِصْرُ'], ['madre', 'أُمَّ'], ['de todas las tierras', 'البِلاد']] },
        { th: 'أنْتِ غايَتي وَالمُراد', en: 'eres mi meta y mi deseo', gloss: [['eres', 'أنْتِ'], ['mi meta', 'غايَتي'], ['y mi deseo', 'وَالمُراد']] },
        { th: 'وَعَلى كُلِّ العِباد', en: 'y sobre toda la gente', gloss: [['y sobre', 'وَعَلى'], ['toda', 'كُلِّ'], ['la gente', 'العِباد']] },
        { th: 'كَمْ لِنيلِكِ مِنْ أيادي', en: 'cuántos regalos ha dado tu Nilo', gloss: [['cuántos', 'كَمْ'], ['regalos', 'أيادي'], ['ha dado tu Nilo', 'لِنيلِكِ']] },
      ] },
    ],
    words: [
      { id: 'song-my-country', en: 'mi país', th: 'بِلادي' },
      { id: 'song-love', en: 'mi amor', th: 'حُبّي' },
      { id: 'song-mother', en: 'una madre', th: 'أُمّ' },
    ],
    more: [
      { id: 'song-all', en: 'todo, cada', th: 'كُلّ' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
