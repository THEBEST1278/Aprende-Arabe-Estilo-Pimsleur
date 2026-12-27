# Aprende árabe de oído

*اِتْعَلِّم عَرَبي بِوِدْنَك*

Un curso de **árabe egipcio**, el de El Cairo, gratis, explicado en español, que se aprende **escuchando y
hablando, sin tener que leer al principio**. Funciona como Pimsleur y Anki juntos. El narrador habla español; las
voces hablan árabe. Es el árabe de las películas, las canciones y la televisión de Egipto, que se entiende en todo
el mundo árabe. Cada palabra lleva **sus marcas de vocal**, que en el árabe de todos los días no se escriben.

Está hecho a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: el mismo
método y el mismo motor.

## Cómo usarlo

1. **Cada día: Palabras.** Toca Empezar. Unos 15 minutos.
2. **Después de cada unidad: Conversar.** Su lección pone las palabras en una conversación. Sin manos,
   de 20 a 30 minutos.
3. **Desde la segunda semana: Letras.** Las letras árabes, unos minutos al día.
4. **Unos minutos, cuando puedas: Escuchar › Larga o corta y Sonidos difíciles.**

La tarjeta **Hoy** en Palabras siempre dice qué sigue. Ver [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La pronunciación

- **Todas las vocales escritas:** كَتَب es *katab*, él escribió; كاتِب es *kaatib*, un escritor.
- **Una guía en letras latinas** hecha para quien habla español, con las letras que usan los egipcios en el
  celular: *2* un corte en la garganta, *3* ع, *7* ح. La خ es nuestra jota y se escribe *j*.
- **Letras › Larga y corta:** la tabla de las vocales largas, los pares que solo cambian en eso, y los sonidos
  que El Cairo no dice como se escriben: قَهْوة es *2ahwa*, café.
- **Letras › Sonidos:** las 28 letras, las marcas de vocal y los signos, comparados con el español.
- **Escuchar › ¿A él o a ella?:** إزَّيَّك a un hombre, إزَّيِّك a una mujer.
- **Escuchar › Larga o corta:** ¿qué sílaba tiene la vocal larga?
- **Escuchar › Sonidos difíciles:** los de la garganta, pesada o ligera, corta o larga, sencilla o doble.
- **Toca cualquier palabra** en el texto que se ilumina: la tarjeta la separa en sílabas y dice qué significa.

## El método

- **Palabras** son tarjetas de audio con repaso espaciado. Cada frase tiene dos tarjetas: *¿Qué significa?*
  (árabe → español, entrena el oído) y *¿Cómo se dice…?* (español → árabe, entrena la boca).
- **Conversar** es una lección al estilo Pimsleur para cada unidad, alrededor de una conversación entre
  Karim y Mona ([app/dialogues.js](app/dialogues.js)).
- **Canciones:** un canto de la garganta, dos canciones infantiles egipcias y el himno *Biladi*.
- **Familias de palabras:** las que comparten una raíz: كِتاب, مَكْتَب, مَكْتَبة.

### Las voces

Las voces son las voces neuronales de Microsoft, Shakir (aquí Karim) y Salma (Mona), hechas con
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). El narrador en español es la voz del
navegador. Las grabaciones de un hablante nativo reemplazan a las voces de computadora frase por frase: se
graban en [record.html](record.html), con los pasos de [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **36 unidades (A1 y A2)**: 517 frases, 36 conversaciones, frases nuevas para escuchar, 4 canciones.
- Cada frase debe revisarla un hablante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Cómo está organizado

```
index.html              la app
app/lang.js             lo que el motor necesita saber del árabe
app/course.js           el curso: unidades y frases  ← aquí se agrega material
app/dialogues.js        una conversación para cada unidad
app/lexicon.js          el significado de cada palabra, para la tarjeta de la palabra
app/letters.js          el alfabeto, para la pestaña Letras
app/tones.js            la página Larga y corta, y los pares de Sonidos difíciles
app/drills.js           frases nuevas para Escuchar › Frases nuevas
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        de qué está hecha cada palabra, y las familias
app/songs.js            las canciones
app/app.js              el motor (del curso de tailandés), en español
audio/male, audio/female    las voces de computadora (tools/generate_audio.py)
audio/native            las grabaciones de un hablante nativo (tools/add_native.py)
worker/                 la sincronización entre dispositivos (un Cloudflare Worker)
```

### Agregar frases

Agrega un item a una unidad de `app/course.js`:

```js
I('thirsty', 'tengo sed (quiero beber)', 'أنا {عَطْشان|عَطْشانة}.'),
```

Y luego:

```sh
pip install edge-tts
node tools/check_course.js          # errores: palabras sin guía, repetidas, sin significado
python3 tools/generate_audio.py     # las voces para cada frase nueva
node tools/recording_list.js        # las listas para grabar
sh tools/bump.sh                    # versión nueva, para que las apps instaladas se actualicen
```

## Mazo de Anki

Todo el curso (menos las canciones) es también un mazo de Anki, con submazos para las unidades, los sonidos,
las conversaciones, las frases nuevas y las familias de palabras, y las mismas grabaciones (la de un hablante
nativo donde la hay). `.github/workflows/anki.yml` lo vuelve a crear cada vez que cambian el curso o sus audios
y lo adjunta a la [versión anki](../../releases/tag/anki); la pestaña Ayuda tiene el enlace. Para crearlo tú
mismo: `pip install genanki && python tools/make_anki.py`.

## Publicar

La app son archivos estáticos: no hay nada que compilar. Con **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, rama `main`, carpeta `/ (root)`. La sincronización entre dispositivos corre en
un Cloudflare Worker (`worker/`), en la dirección `syncUrl` de `app/lang.js`.

## Licencia

CC BY-SA 4.0, como el curso de tailandés del que viene. Ver [LICENSE](LICENSE).
