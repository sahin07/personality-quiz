# WhatMyPersonality

The website for whatmypersonality.com: manga-style personality quizzes, built with Next.js and TypeScript. It uses JSON files instead of a database.

## Start it

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a live server, copy `.env.example` to `.env.local`, set `NEXT_PUBLIC_SITE_URL` to your address, then run:

```bash
npm run build
npm start
```

## The JSON files

| File | What it holds |
|---|---|
| `data/quizzes.json` | The 20 picture quizzes: questions, answers and results |
| `data/big-five.json` | The Big Five test: 50 statements and the trait texts |
| `data/types-test.json`, `enneagram.json`, `personality-test.json`, `introvert-test.json` | Scale tests with their own scoring rules |
| `data/eq-test.json`, `thinking-test.json`, `social-test.json`, `love-test.json`, `friendship-test.json`, `communication-test.json`, `archetype-test.json` | Scale tests whose result is the strongest trait (or "balanced") |
| `data/attachment-test.json`, `alignment-test.json` | Scale tests that combine two scores into a style or a chart box |
| `data/suggestions.json` | "Play next": the quizzes suggested after each quiz, with a reason |
| `data/result-backgrounds.json` | Backgrounds of the result drawings: each one stored once in `patterns`, and `use` says which result has which |
| `data/quiz-pages.json` | Google title, description, heading and the long text of each quiz page |
| `data/categories.json` | The 6 category pages and their quiz lists |
| `data/popular.json` | "Pick a chapter" on the home page |
| `data/quest.json` | Personality Quest: 7 worlds, their advanced steps, the secret eighth world and 11 endings |
| `data/daily.json` | The daily questions, used in turn |
| `data/guides.json` | The guide articles |
| `data/site.json` | The site name, domain, who runs it, the date on the Privacy and Terms pages, and the "Latest quizzes" list |
| `data/faq.json` | Questions on the home page |
| `data/store/results.json` | Players' saved results |
| `data/store/daily.json` | Votes on the daily question |
| `data/store/messages.json` | Messages from the contact form |

The site creates the `data/store` files itself, and they are not in Git. The other files are part of the build. After you change one on a live server, run `npm run build` again and restart.

## Add a quiz

1. Copy a quiz in `data/quizzes.json`, give it a new `slug`, and change the text. Every answer's `type` must match an `id` in that quiz's `types`. Type ids must be different in every quiz. Count how often each result appears in the answers: keep them equal, or at most one apart.
   Result wording: by default results read "You are a Pride". Add `"noArticle": true` for "You are The Rival", `"resultIs": "aesthetic"` for "Your aesthetic is Grunge", or `"resultWords": { "me": "I am from", "you": "You are from" }` for anything else.
2. Draw the four versions in `lib/result-art.ts` (add each result to `S`) and add its background to `data/result-backgrounds.json`. The original drawing goes in `public/art/characters/<type id>.svg`.
3. Make the share images in `public/cards`: `<slug>.png` and `<type id>-wide.png` (1200 x 630), `<type id>.png` (1080 x 1920), and a small `public/cards/small/<slug>.webp` (600 x 315) for category and home pages.
4. Add its Google title (up to 60 characters), description (110 to 160 characters) and page text to `data/quiz-pages.json`. The slug is the address, so use the words people search for.
5. Add its "Play next" list to `data/suggestions.json`.
6. Add `"quiz": "<slug>"` beside its title in `categories.json`. Titles there without a `quiz` are ideas for later, and the site does not show them.

## Add a scale test

1. Copy a test file such as `data/love-test.json`. For a strongest-trait test, keep `"outcome": "strongest"` and give each result the `key` of a trait, plus one `balanced` result.
2. Add it to `lib/scale.ts`: import it, add it to `strongestTests`, and map its traits onto the five character traits in `characterScores`.
3. Copy `app/love-language-test/page.tsx` to a folder named after the slug, and change the slug inside.
4. Do steps 3 to 6 of "Add a quiz" (share picture, page text, suggestions, category).

## The Big Five test

The 50 statements are the Big Five markers from the International Personality Item Pool (https://ipip.ori.org), which is in the public domain. Keep their wording, order, `trait` and `reverse` values as they are, because the scoring depends on them. Scoring is in `lib/big-five.ts`, and the character is drawn in `lib/character.ts`.

Each player's picture card is made when it is needed, at `/card/<result id>`. It uses the fonts in `assets`.

## Quick and full versions

A picture quiz gets a full test when `data/quiz-full.json` has extra questions for its slug. The full test is the quick questions followed by the extra ones, aiming for 35 to 40 in total. The quiz page then shows two start buttons, and the server accepts either the quick or the full number of answers. Full results are saved with `full: true` and show a "Full test" label.

Scale tests work the same way with `data/scale-full.json`: extra statements per test slug, added after the quick ones. Give every trait the same number of statements and word about half of the new ones in reverse. Each version keeps its own unfinished answers on the device (`<slug>-draft` and `<slug>-full-draft`).

When you write extra questions, keep every result equally likely: across quick plus extra questions, each type should appear the same number of times. Each question has 4 answers with 4 different types.

## Long articles on quiz pages

Each quiz page can show a long article below the results, with a table of contents and Article schema for search engines. Articles live in `data/articles/<slug>.json`:

- `headline`, `keywords`, `published` and `updated` (dates as YYYY-MM-DD).
- `sections`: each has an `id` (used in the table of contents link), a `heading` and `blocks`. A block is a paragraph (plain text), `{ "h3": "..." }`, `{ "ul": ["..."] }` or `{ "table": { "head": [...], "rows": [[...]] } }`.
- Links inside text use `[text](/slug/)`.
- `sources`: real books and papers only, with an optional `url`.

After adding a file, add one line for it in `lib/articles.ts`. Change `updated` whenever you edit an article. Write each article fresh for its topic, and never copy text from other sites.

## Characters

- `lib/figure.ts` draws the shared manga figure: faces, eyes, mouths, hair styles, clothes and extras.
- `lib/character.ts` draws the characters of the scale tests and Personality Quest. A visitor's own character (`lib/look.ts`, made at `/my-character/`) sets the look, and the answers set the mood.
- `lib/result-art.ts` draws the girl, boy, woman and man versions of quiz results, with the visitor's skin colour. The original drawing in `public/art/characters` is the neutral version. To give another result four versions, add it to `S` in that file, and its background to `data/result-backgrounds.json`.

## Personality Quest

Each level in `data/quest.json` has steps of four kinds: `choice`, `plan` (fit tasks into a number of hours), `share` (divide coins) and `rank` (put items in order). `effects` says how far each pick moves a trait. Scoring and endings are in `lib/quest.ts`. A player's progress stays in their browser until they finish.

Advanced mode unlocks after a player's first finish. It adds each level's `advanced` steps and the `secret` eighth world, and gives a two-part ending from the two strongest traits. Normal and advanced progress are saved separately.

## Addresses

Every page has one address that ends with a slash, such as `/7-deadly-sins-test/`. After launch, don't change a `slug`, because Google and shared links would lose the page.

## Analytics and cookies

Google Tag Manager (`GTM-P4DG2TJ3`) is in the page head on the live site, and is omitted on localhost. It does not need a `.env` file. Set `NEXT_PUBLIC_GA_ID` (for example `G-XXXXXXXXXX`) before building if you also want Google Analytics 4. A cookie banner then asks each visitor first, GA loads only after Accept, and the footer shows a "Cookie settings" link. The choice is kept in local storage as `cookie-consent`.

## Contact messages

The contact form does not send email. Read new messages in `data/store/messages.json`. To delete a player's result, remove the entry with its id from `data/store/results.json` while the site is stopped.

## Before you launch

See `LAUNCH.md` for the full checklist. In short:

1. Put your name or company in `runBy` in `data/site.json`.
2. Read the Privacy and Terms pages and change anything that is not true for you. Ask a lawyer if you are not sure.
3. Set `NEXT_PUBLIC_SITE_URL` **before** you run `npm run build`. Next.js puts it into the build, so changing it later needs a new build. Without it, the site uses `https://` + the `domain` in `data/site.json`.
4. If you add ads or analytics, update the Privacy page first. Many countries also need a consent message.

## Where to host it

The `data/store` files need a server with a disk that keeps its files, such as a VPS. Run one copy of the app.

**Vercel and similar serverless hosts will not work with the JSON files**, because they do not keep files that the app writes. To use one, replace `readStore` and `updateStore` in `lib/store.ts` with a hosted database. Nothing else has to change.

Back up `data/store`. If you update the site by replacing the whole folder, set `STORE_DIR` to a folder outside it, so the saved results are not lost.

### Share card sizes

Share cards in `public/cards` are compressed PNGs (about 40 KB each, no visible quality change). If you make new cards, compress them too, for example with `pngquant --quality=85-98` or https://tinypng.com, before uploading.

### Card looks on result pages

Quiz result pages have a "Your card as" picker (Original, Girl, Boy, Woman, Man). The choice is kept in the link as `?as=girl`, so a shared link shows the same look in its preview picture. Cards for these looks are drawn by `app/card/[id]/route.tsx` when first asked for, compressed with `sharp`, and cached for a year.

### Deploying

See **DEPLOY.md** for putting the site on a VPS with Docker and SSH (`Dockerfile`, `docker-compose.yml` and the `deploy` folder).
