# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** Spanish-speaking beginners. The app, the narrator and the notes are in Spanish (Latin
  American, with *tú*); the course teaches everyday Egyptian Arabic, as spoken in Cairo.
- **Phrases** (`app/course.js`): `I(id, meaning in Spanish, Arabic, note in Spanish, parts)`. Arabic in a note
  goes in [square brackets], and the Arabic voice says it.
- **Gender:** `{m|f}` changes with who speaks (أنا {تَعْبان|تَعْبانة}, estoy {cansado|cansada}), `{>m|f}` with the
  person they talk to ({>إزَّيَّك|إزَّيِّك}). Use both everywhere they are needed.
- **Vowel marks:** write them all. The rules are at the top of `app/course.js`.
- **The pronunciation guide** is made by `app/lang.js` from the vowel marks; don't type it.
- **Check your work:** `node tools/check_course.js` catches duplicates and words without a meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
