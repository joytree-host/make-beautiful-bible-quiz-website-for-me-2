# Sola Scriptura — Bible Quiz

A beautiful, reverent Bible quiz website. Test your knowledge of Scripture across six categories, from Genesis to the Prophets.

## ✦ Design Direction

The site is styled like an **illuminated manuscript** — warm parchment paper, deep ink, and muted gold — rather than a generic modern app. It uses:

- **Typography:** [Fraunces](https://fonts.google.com/specimen/Fraunces) (display serif) + [Crimson Pro](https://fonts.google.com/specimen/Crimson+Pro) (readable body serif)
- **Palette:** parchment creams, deep brown ink, gold, burgundy, forest green, and a distinct accent color per category
- **Aesthetic details:** ornamental gold frame, subtle paper grain, scripture epigraphs, roman-numeral "how it works" steps

## ✦ Features

- **Six categories** — Genesis & Creation, Old Testament, The Gospels, New Testament, Psalms & Wisdom, The Prophets
- **Ten questions per quiz**, randomly drawn and shuffled each time
- **Live gameplay** — per-question timer (30s), instant correct/incorrect feedback, progress bar
- **Results screen** — animated score ring, personalized grade message with an encouraging verse
- **Full answer review** — see every question, your answer, and the correct one
- **Accounts** — register and sign in with a name, email, and password (stored in `localStorage` as the database)
- **Per-user progress** — best score per category and total quizzes are tracked per account
- **Progress tracking** — best score per category and total quizzes saved in `localStorage`
- **Keyboard support** — press `1`–`4` to answer, `Enter`/`Space` for next
- **Fully responsive** — works on phones, tablets, and desktops

## ✦ Accounts & the "Database"

The site uses **`localStorage` as its database** — no server required.

- **Users** are stored under the `solaScriptura_users` key as an array of `{ id, name, email, password, best, total }`.
- **Session** is stored under `solaScriptura_session` (the signed-in user's email).
- Passwords are stored as a simple hash (not plaintext) — adequate for a client-side demo, but a production app should authenticate on a server.
- Each user's best scores and quiz totals are stored inside their own record, so progress is per-account.
- Signing in is **required to play** — clicking a category while signed out opens the sign-in/register modal.

## ✦ Files

| File | Purpose |
|------|---------|
| `index.html` | All four views (home, quiz, results, review) + the auth modal |
| `styles.css` | The full parchment/illuminated design system |
| `script.js` | Question bank, quiz engine, scoring, review, auth + localStorage database |
| `README.md` | This file |

## ✦ Run It

No build step or dependencies. Just open `index.html` in a browser, or serve the folder locally:

```bash
# any static server works, e.g.
python3 -m http.server 8000
# then visit http://localhost:8000
```

## ✦ Content Note

Questions use the KJV-adjacent phrasing common in devotional study. All Scripture references are quoted from the King James Version (public domain).