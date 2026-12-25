// Frases nuevas para Escuchar › Frases nuevas: cosas que el estudiante nunca ha oído, hechas solo con
// palabras que ya conoce. Un grupo por unidad, que se abre cuando se aprendieron sus palabras. Las frases
// de un grupo se parecen a propósito: las respuestas falsas de una son los significados de las otras.
//   [árabe, significado]   (la guía de pronunciación sale de app/lang.js, al final de este archivo)
// node tools/check_course.js también las revisa.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['أهْلًا! أنا اِسْمي سارة.', '¡Hola! Me llamo Sara.'], ['صَباح الخَيْر يا ماما!', '¡Buenos días, mamá!'], ['شُكْرًا، أنا كْوَيِّس.', 'Gracias, estoy bien.'], ['تِصْبَحوا عَلى خَيْر!', '¡Buenas noches a todos!']),
  S('getting-by', ['أنا مِش فاهِم عَرَبي.', 'No entiendo el árabe.'], ['دي اِسْمَها إيه؟', '¿Cómo se llama esto?'], ['مُمْكِن تِعيدوا بِالرّاحة؟', '¿Pueden repetirlo despacio?'], ['أيْوَه، أنا فاهِم.', 'Sí, entiendo.']),
  S('numbers', ['عَنْدي عِشْرين سَنة.', 'Tengo veinte años.'], ['تَلاتة وأرْبَعة، سَبْعة.', 'Tres y cuatro, siete.'], ['مِيّة وِواحِد.', 'Ciento uno.'], ['كام؟ خَمْسة؟', '¿Cuántos? ¿Cinco?']),
  S('money', ['دَه رِخيص أوي.', 'Esto es muy barato.'], ['مَعايا كارْت بَسّ.', 'Solo traigo tarjeta.'], ['عَشَرة جِنَيْه بَسّ.', 'Solo diez libras.'], ['مِش مِحْتاج الباقي.', 'No necesito el cambio.']),
  S('want-have-can', ['أنا عايِز قَهْوة.', 'Quiero café.'], ['عَنْدي وَقْت بُكْرة.', 'Mañana tengo tiempo.'], ['مَقْدَرْش النَّهارْده.', 'Hoy no puedo.'], ['بَحِبّ الشّاي أوي.', 'Me gusta mucho el té.']),
  S('question-words', ['هُوَّ فين؟', '¿Dónde está él?'], ['دَه إمْتى؟', '¿Cuándo es?'], ['هِيَّ رايْحة فين؟', '¿A dónde va ella?'], ['مين جاي؟', '¿Quién viene?']),
  S('cafe', ['اِتْنَيْن شاي، لَوْ سَمَحْت.', 'Dos tés, por favor.'], ['قَهْوة مِن غَيْر سُكَّر.', 'Café sin azúcar.'], ['المَيَّة مِش ساقْعة.', 'El agua no está fría.'], ['الشّاي هِنا حِلْو أوي.', 'El té de aquí es muy bueno.']),
  S('food', ['مَباكُلْش سَمَك.', 'No como pescado.'], ['الفول حِلْو أوي.', 'Las habas están muy buenas.'], ['شْوَيَّة عيش، لَوْ سَمَحْت.', 'Un poco de pan, por favor.'], ['بَحِبّ الحَلَوِيّات.', 'Me gustan los dulces.']),
  S('market', ['الشّاي دَه بِكام؟', '¿Cuánto cuesta este té?'], ['فيه لَوْن أحْمَر؟', '¿Hay rojo?'], ['هاخُد دَه.', 'Me llevo este.'], ['المَحَلّ قافِل بُكْرة.', 'La tienda está cerrada mañana.']),
  S('directions', ['الجّامِع قُرَيِّب.', 'La mezquita está cerca.'], ['خُش يِمين، وِبَعْدين عَلى طول.', 'Da vuelta a la derecha, y luego todo derecho.'], ['المَحَطّة بَعيدة أوي.', 'La estación está muy lejos.'], ['مِش هِناك، هِنا.', 'Allá no: aquí.']),
  S('transport', ['الأوتوبيس دَه رايِح التَّحْرير؟', '¿Este autobús va a Tahrir?'], ['القَطْر جاي السّاعة كام؟', '¿A qué hora viene el tren?'], ['عَشَر دَقايِق بِالتّاكْسي.', 'Diez minutos en taxi.'], ['عَلى جَنْب هِنا، لَوْ سَمَحْت.', 'Párate aquí a un lado, por favor.']),
  S('airport', ['الطَّيّارة بُكْرة.', 'El vuelo es mañana.'], ['هَقْعُد أُسْبوعَيْن.', 'Me voy a quedar dos semanas.'], ['الشَّنْطة فين؟', '¿Dónde está la maleta?'], ['الطَّيّارة مِتْأخَّرة شْوَيَّة.', 'El vuelo viene un poco retrasado.']),
  S('hotel', ['الأوضة صُغَيَّرة أوي.', 'El cuarto es muy pequeño.'], ['المُفْتاح فين؟', '¿Dónde está la llave?'], ['فيه مَيَّة سُخْنة؟', '¿Hay agua caliente?'], ['هَقْعُد لَيْلْتَيْن.', 'Me voy a quedar dos noches.']),
  S('about-you', ['أنا ساكِن في القاهِرة.', 'Vivo en El Cairo.'], ['هُوَّ طالِب.', 'Él es estudiante.'], ['عايِز أتْعَلِّم عَرَبي.', 'Quiero aprender árabe.'], ['هِيَّ مُدَرِّسة.', 'Ella es maestra.']),
  S('family', ['بابا دُكْتور.', 'Mi papá es doctor.'], ['مَعَنْديش أُخْت.', 'No tengo hermanas.'], ['دَه أخويا.', 'Ese es mi hermano.'], ['اِبْني صُغَيَّر.', 'Mi hijo es pequeño.']),
  S('free-time', ['بَتْمَشّى كُلّ يَوْم.', 'Todos los días doy una vuelta.'], ['هُوَّ بِيِلْعَب كورة.', 'Él juega futbol.'], ['مِش بَحِبّ السّينِما.', 'No me gusta el cine.'], ['يَلّا نِسْمَع مَزّيكا.', 'Vamos a escuchar música.']),
  S('days', ['النَّهارْده الجُمْعة.', 'Hoy es viernes.'], ['بُكْرة مِش الاِتْنَيْن.', 'Mañana no es lunes.'], ['بَشْتَغَل الصُّبْح.', 'Trabajo en la mañana.'], ['نِتْقابِل الأُسْبوع الجّاي.', 'Nos vemos la próxima semana.']),
  S('telling-time', ['السّاعة اِتْنَيْن دِلْوَقْتي.', 'Ahora son las dos.'], ['القَطْر السّاعة أرْبَعة ونُصّ.', 'El tren es a las cuatro y media.'], ['جاي كَمان عَشَر دَقايِق.', 'Llego en diez minutos.'], ['الوَقْت اِتْأخَّر، يَلّا.', 'Ya es tarde, vámonos.']),
  S('weather', ['الجَوّ بَرْد أوي النَّهارْده.', 'Hoy hace mucho frío.'], ['الدُّنْيا هَتْمَطَّر بُكْرة.', 'Mañana va a llover.'], ['مافيش شَمْس دِلْوَقْتي.', 'Ahora no hay sol.'], ['بَحِبّ الشِّتا.', 'Me gusta el invierno.']),
  S('feelings', ['هُوَّ تَعْبان.', 'Él está cansado.'], ['أنا مِش مَبْسوط النَّهارْده.', 'Hoy no estoy contento.'], ['هِيَّ زَعْلانة شْوَيَّة.', 'Ella está un poco triste.'], ['مَتِقْلَقوش، كُلُّه تَمام.', 'No se preocupen, todo está bien.']),
  S('health', ['مَعَنْديش سُخونِيَّة.', 'No tengo fiebre.'], ['الدُّكْتور فين؟', '¿Dónde está el doctor?'], ['لازِم أروح المُسْتَشْفى.', 'Tengo que ir al hospital.'], ['بَطْني مِش بِتْوَجَعْني.', 'No me duele el estómago.']),
  S('phone', ['هَكَلِّمَك بُكْرة.', 'Te llamo mañana.'], ['الموبايْل فاصِل.', 'El celular se quedó sin pila.'], ['اِبْعَتْلي رِسالة.', 'Mándame un mensaje.'], ['مِش سامِع حاجة.', 'No oigo nada.']),
  S('city', ['المَتْحَف قافِل النَّهارْده.', 'El museo está cerrado hoy.'], ['البَنْك جَنْب البوسْطة.', 'El banco está al lado del correo.'], ['القاهِرة كِبيرة أوي.', 'El Cairo es muy grande.'], ['الجِّنينة حِلْوة.', 'El parque es bonito.']),
  S('faith', ['رَمَضان جاي.', 'Ya viene el Ramadán.'], ['العيد بُكْرة، إنْ شاءَ الله.', 'El Eid es mañana, si Dios quiere.'], ['الكِنيسة قُرَيِّبة.', 'La iglesia está cerca.'], ['الحَمْدُ لِلّه عَلى كُلّ حاجة.', 'Gracias a Dios por todo.']),
  S('reactions', ['بِجَدّ؟ مِش مُمْكِن!', '¿De verdad? ¡No puede ser!'], ['يِمْكِن بَعْدين.', 'Tal vez después.'], ['خَلاص، يَلّا!', '¡Ya está, vámonos!'], ['مَبْروك يا أحْمَد!', '¡Felicidades, Ahmed!']),
  S('home', ['المَطْبَخ صُغَيَّر.', 'La cocina es pequeña.'], ['الأكْل في المَطْبَخ.', 'La comida está en la cocina.'], ['بَصْحى بَدْري.', 'Me despierto temprano.'], ['البَيْت دَه كِبير.', 'Esta casa es grande.']),
  S('problems', ['المَحْفَظة اِتْسَرَقِت.', 'Robaron la cartera.'], ['النّور رِجِع.', 'Ya volvió la luz.'], ['فيه غَلْطة في الحِساب.', 'Hay un error en la cuenta.'], ['المُشْكِلة مِش كِبيرة.', 'El problema no es grande.']),
  S('opinions', ['الفيلْم دَه حِلْو.', 'Esta película es buena.'], ['الأكْل مِش عاجِبْني.', 'No me gusta la comida.'], ['في رَأْيي، دَه غالي.', 'En mi opinión, es caro.'], ['دَه مُهِمّ أوي.', 'Esto es muy importante.']),
  S('work', ['عَنْدي اِجْتِماع بُكْرة.', 'Mañana tengo una junta.'], ['المُدير مِش هِنا.', 'El jefe no está.'], ['بَخَلَّص بَدْري النَّهارْده.', 'Hoy termino temprano.'], ['هِيَّ بِتِشْتَغَل في بَنْك.', 'Ella trabaja en un banco.']),
  S('describing', ['العَرَبِيَّة الحَمْرا جِديدة.', 'El coche rojo es nuevo.'], ['البَيْت دَه قَديم.', 'Esta casa es vieja.'], ['الشّاي سُخْن أوي.', 'El té está muy caliente.'], ['العَرَبي مِش صَعْب.', 'El árabe no es difícil.']),
  S('past', ['رُحْت السّوق إمْبارِح.', 'Ayer fui al mercado.'], ['هُوَّ رِجِع.', 'Él regresó.'], ['كُنّا في إسْكِنْدِرِيَّة.', 'Estuvimos en Alejandría.'], ['شُفْت سارة النَّهارْده.', 'Hoy vi a Sara.']),
  S('future', ['هَكَلِّمَك بُكْرة.', 'Mañana te llamo.'], ['هَنْروح يَوْم السَّبْت.', 'Vamos a ir el sábado.'], ['هِيَّ هَتيجي إمْتى؟', '¿Cuándo va a venir ella?'], ['السَّنة الجّايَّة هَكون في مَصْر.', 'El próximo año voy a estar en Egipto.']),
  S('doing-now', ['ماما بِتِعْمِل إيه؟', '¿Qué está haciendo mamá?'], ['بَسْمَع مَزّيكا.', 'Estoy escuchando música.'], ['العِيَال بِيِلْعَبوا.', 'Los niños están jugando.'], ['بَدَوَّر عَلى أحْمَد.', 'Estoy buscando a Ahmed.']),
  S('comparing', ['دَه أرْخَص مِن دَه.', 'Este es más barato que ese.'], ['القاهِرة أكْبَر مَدينة.', 'El Cairo es la ciudad más grande.'], ['أخويا أطْوَل مِنّي.', 'Mi hermano es más alto que yo.'], ['الاِتْنَيْن زَيّ بَعْض.', 'Los dos son iguales.']),
  S('connectors', ['أنا تَعْبان، بَسّ مَبْسوط.', 'Estoy cansado, pero contento.'], ['شاي أوْ قَهْوة؟', '¿Té o café?'], ['الدُّنْيا بِتْمَطَّر، عَشان كِده أنا في البَيْت.', 'Está lloviendo, por eso estoy en casa.'], ['لَوْ عَنْدي وَقْت، هاجي.', 'Si tengo tiempo, voy.']),
  S('story', ['في يَوْم، وَلَد راح السّوق.', 'Un día un niño fue al mercado.'], ['فَجْأة الدُّنْيا مَطَّرِت.', 'De repente llovió.'], ['في الآخِر، كُلُّه كان تَمام.', 'Al final todo salió bien.'], ['وِبَعْدين رِجِع البَيْت.', 'Y luego se fue a su casa.']),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
