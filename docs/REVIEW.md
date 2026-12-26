# Checking the Arabic (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js). Almost all the Arabic is the same as in the
[course for English speakers](https://github.com/THEBEST1278/learn-arabic-pimsleur-style); the Spanish side is new.

## What to look for

1. **Would people in Cairo actually say it this way?** The course teaches everyday Egyptian Arabic.
2. **The vowel marks.** The pronunciation guide is made from them, and learners copy it.
3. **The Spanish meanings and notes.** They are in Latin American Spanish (mostly Mexican). Change anything
   that sounds wrong or too regional.
4. **The computer voice.** Listen in the app: if a voice says something wrong, note it. Your recording (see
   [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `salam`) and the fix. After
changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look: how each sound is compared with Spanish in [app/letters.js](../app/letters.js), the long and short
vowels and the sound pairs in [app/tones.js](../app/tones.js), the new sentences in [app/drills.js](../app/drills.js),
the word stories in [app/etymology.js](../app/etymology.js), the songs in [app/songs.js](../app/songs.js) and the
word meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| the vowels | Cairo vowels are written as said: *كْوَيِّس*, *إمْبارِح*, *بِتِتْكَلِّم*, *مِتْجَوِّز*. Is each one right, or would you mark some differently? Is *ee*/*oo* (*بَيْت* *beet*, *يَوْم* *yoom*) the right guide for the Cairo vowels? |
| the guide | Franco letters: *2* for hamza and Cairo's ق, *3* for ع, *7* for ح, *j* for خ, capitals for the heavy letters, *wi* for و (and). Is that how you would teach it? |
| `hi-reply`, `welcome` | أهْلًا بيك / بيكي: or أهْلًا بِيك? |
| `thanks-reply` | العَفْو: or the more Egyptian عَفْوًا / وَلا يِهِمَّك? |
| `goodbye`, `see-you` | مَعَ السَّلامة and أشوفَك بُكْرة: natural for a beginner? |
| `keep-change` | خَلّي الباقي: natural to a taxi driver? |
| `turkish-coffee` | قَهْوة مَظْبوط for coffee with medium sugar: right? |
| `takeaway` | تيك أواي: what people say? |
| `less`, `last-price` | نَزِّل شْوَيَّة and آخِر كَلام كام؟ for haggling: natural? |
| `luggage` | الشَّنْطة بِتاعْتي لِسّه مَوِصْلِتْش: the right way to write and say *hasn't arrived yet*? |
| `dont-worry` | مَتِقْلَقْش / مَتِقْلَقيش: written with مَ, or ما؟ |
| `khamaseen`, `nile-breeze` | Natural ways to talk about the weather? |
| `help` | اِلْحَقوني!: what people shout? |
| `god`, `pray`, `believe`, `church-sunday`, `bible`, `jesus` | The faith unit speaks for both Muslims and Christians in Egypt: رَبِّنا, الكِنيسة, يَسوع المَسيح. Is it fair to everyone, and are these the words Egyptian Christians use? |
| `christmas`, `eid`, `ramadan` | عيد ميلاد مَجيد, كُلّ سَنة وِإنْتَ طَيِّب, رَمَضان كَريم: right? |
| `will-learn` | The future with هَـ (هَتْعَلِّم): the vowel after it, هَ or حَ? |
| `happily` | وعاشوا في تَبات ونَبات: the ending of Egyptian fairy tales? |
| `throat` (song) | عين، حا، ها: a chant written for this course. Are the pairs good? |
| `tree` (song) | يا طالِع الشَّجَرة: the words as children sing them? There are several versions. |
| `halo` (song) | حالو يا حالو: the words as children sing them? |
| `biladi` (song) | The anthem's chorus and first verse, from memory: please check them against the official text. It was published in 1923 (Sayed Darwish's music, Mohamed Younis el-Qadi's words), so it should be free to use: is that right? |
| `the-best` and other comparisons | أحْسَن, أكْبَر, أرْخَص: right vowels? |
| the conversations | Every line now has a form for a man and for a woman (مَتِتْأخَّرْش / مَتِتْأخَّريش, جَدَع / جَدَعة, مِسْتَنّيكي / مِسْتَنْياك, صاحِبْها / صاحْبِتُه). Are they all right? |
| `speak-spanish`, `from-mexico` | أسْباني and المِكْسيك: said and written like this? |
| the voices | Shakir and Salma (ar-EG). The voices read ق as q, so the app sends them أ in its place (`tools/ar.py`): does that sound right? Where does it go wrong? |

## The computer voices

- **Mona's voice (Salma) says ج as j**, as in Standard Arabic, not the Cairo g: *gidiid* comes out
  *yidiid* (with the English j). No spelling makes her say g, so her recordings of phrases with ج are the first ones worth
  replacing with a native recording (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)).
- **Formal Arabic:** the voices read half-marked words the Standard Arabic way (*fursatun* for *fursa*, *al-* for
  *il-*, *wa* for *wi*, *ashwafak* for *ashuufak*). So each word is written out again for them, fully marked, from the
  pronunciation guide (`tools/ar.py: spell`); the screen keeps the normal spelling. Please note any phrase that still
  sounds formal.
- **ee and oo:** the voices don't have these sounds. *beet* comes out close to *bayt* and *yoom* to *yawm*; in a few
  everyday words (*feen*, *leeh*, *itneen*, *ba3deen*) they are given *ii* instead, which is closer.
