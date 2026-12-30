# Blimey

A flashcard app for practising English, with scores, ranks and history. It is the English sibling of
[Nihongo Dojo](https://github.com/esredson/nihongo-dojo): pillar-box red, airmail envelopes for
flashcards, and a postage stamp for each rank.

## Phrasal verbs

Blimey writes a phrase with a gap and shows the meaning underneath. You type the phrasal verb.

> Can you ______ a better excuse than that?
> *Think of, invent or produce* → **come up with**

- 142 phrasal verbs at three levels (Everyday, Confident, Fluent) make 2,680 different phrases. Some verbs have
  two cards, one for each meaning, so there are 156 cards.
- **Browse the list** on the home screen shows every card with its meaning, an example, the other answers
  Blimey accepts, and how well you know it. You can search by verb or by meaning.
- The answer must fit the phrase: "She ______ an idea" needs *came up with*.
- **Correct** also covers other phrasal verbs that fit, such as *figure out* for *work out*.
- **Almost** counts as correct: the right verb in the wrong form, or one slip in the spelling of the verb.
- A wrong small word (*put of* for *put off*) is wrong, because that word carries the meaning.
- If you type another phrasal verb from the list, Blimey tells you what that one means.

## Score, ranks and flashcards

Your score is **correct answers a minute**. The clock runs only while you are answering, and sessions
under a minute count as a minute.

| Rank | Correct a minute |
|---|---|
| Page | 0 |
| Squire | 2 |
| Knight | 4 |
| Baron | 6 |
| Duke | 8 |
| Sovereign | 10 |

Verbs you have never answered come first, in random order, so you meet all of them before any repeats. The
exceptions are the ones you miss: they return in a new phrase after three other cards, and weak ones from earlier
sessions are slipped in every few cards.

Once you have seen every verb at a level, Leitner boxes take over: weak verbs come up often, and the ones you
know well come up less.

## Get the APK (no computer needed)

Every push to `main` runs the tests, builds the app and publishes **Blimey.apk** under **Releases**.
Open the newest release on your phone, tap `Blimey.apk`, and allow installs from your browser the first time.

`app/debug.keystore` is a fixed, public debug key, so new builds install over old ones without erasing your
history. It is fine for personal use, not for the Play Store.

## Where things are

| | |
|---|---|
| `web/js/phrasal-data.js` | The phrasal verbs, hints and sentence patterns. Add new ones here. |
| `web/js/phrasal.js` | Builds phrases and marks answers |
| `web/js/core.js` | Modes, ranks, flashcard scheduling, merging saved progress |
| `web/js/app.js` | Home, list, practice and result screens |
| `web/js/progress.js` | Saves progress |
| `web/js/stamps.js` | Rank stamps and postmarks |
| `test/` | Run with `node --test test/*.test.js` |
| `app/` | The Android app, which shows `web/` in a WebView. No internet permission. |

Open `web/index.html` in a browser to run it without Android.

## Add a feature

Each kind of practice is a *mode*. Write a file like `phrasal.js` that calls `Blimey.register({...})`, and load
it in `index.html` before `app.js`. The fields are listed at the top of `core.js`. With two modes, a picker
appears on the home screen, and each mode gets its own score, ranks, history and review list.
