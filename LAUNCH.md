# Launch checklist for WhatMyPersonality

Work through this list before you put the site live. The things only you can do come first. Tick each box as you go.

## 1. Things only you can decide or do

- [ ] **Who runs the site.** `data/site.json` names Solvebytez (`runBy`, `runByUrl`), the partner Archmation Studios (`partner`, `partnerUrl`) and the contact email (`email`). These show on the About, Contact, Privacy and Terms pages. Change them there if anything changes, and update `updated` whenever you edit a legal page.
- [ ] **Privacy, Terms and Disclaimer.** Read all three pages and change anything that is not true for you, such as your hosting company or how long you keep messages. A lawyer review is recommended, especially if you expect many visitors from the EU or UK.
- [ ] **Promises on the legal pages.** Make sure you can keep these, or change the wording:
  - messages are kept no longer than 12 months (Privacy page);
  - privacy requests are answered within one month (Privacy page);
  - you try to reply to messages within a few working days (Contact page).
- [ ] **Age.** The site is for a general audience and is not directed at children under 13. The Privacy page, Terms and the quiz FAQs all say the same thing. Keep them consistent if you change one.
- [ ] **Editorial guidelines.** The page says: "A person reviews and tests every quiz before it goes live." Make that true by playing every quiz yourself once, or change the sentence.
- [ ] **Fan quizzes.** These quizzes use names that belong to other companies: Harry Potter, Hunger Games, JoJo, South Park, Pokémon, the K-pop role quiz (group names only, no real members rated), Dune, Which Avenger are you? and Lord of the Rings. You decided this is acceptable. Each page says it is an unofficial fan quiz, uses our own original drawings (no costumes, logos or film images) and copies no text or quotes. Disney (Marvel), Nintendo (Pokémon) and the Tolkien Estate protect their brands closely: if a rights owner ever asks you to change or remove a page, do it quickly. Removing one quiz does not affect the rest of the site.
- [ ] **Contact.** The contact form saves messages in `messages.json` on the server. It does not email you, so make a habit of checking it (DEPLOY.md shows the command).
- [ ] **Domain and name.** Make sure you own whatmypersonality.com, and consider registering the name as a trademark in your country.

## 2. Server setup

Follow **DEPLOY.md**. It sets up Docker on your VPS and puts the site live over SSH with one command.

- [ ] Point your domain (`@` and `www`) to the server's IP address.
- [ ] Run `deploy/server-setup.sh` on the server once: it installs Docker, the firewall and daily backups.
- [ ] Fill in `/opt/whatmypersonality/.env` (domain, site address, email, optional GA4 ID).
- [ ] Run `./deploy/deploy.sh root@YOUR_SERVER_IP` from your computer.
- [ ] Copy the backups to your own computer now and then (DEPLOY.md shows how).

## 3. Google Analytics 4 (optional)

- [ ] Create a GA4 property and copy its measurement ID into `NEXT_PUBLIC_GA_ID` before building.
- [ ] The cookie banner only appears when the ID is set, and Analytics loads only after a visitor clicks Accept. Visitors can change their choice with "Cookie settings" in the footer.
- [ ] In GA admin, make these match the Privacy page:
  - Data retention: 2 months
  - Google signals: off
  - Ads personalisation: off
- [ ] If you change any of these settings, update the Privacy page too.

## 4. Right after launch

- [ ] Open the home page, one picture quiz, one scale test, one guide, one result page and `/sitemap.xml` on the live address. The sitemap must show `https://whatmypersonality.com/...`, not `localhost`, and list 82 addresses.
- [ ] Share one result link in a chat app and check that the picture card appears.
- [ ] Add the site to Google Search Console and submit `https://whatmypersonality.com/sitemap.xml`.
- [ ] Do the same in Bing Webmaster Tools.
- [ ] Never change a quiz or guide `slug` after launch. Shared links and Google rely on it.
- [ ] Never change the order of a scale test’s statements after launch: saved results would be scored wrongly.

## 5. If you add things later

- [ ] **Ads:** the site has none. If you add ads later, update the Privacy page and the cookie banner first.
- [ ] **New quizzes:** follow "Add a quiz" or "Add a scale test" in the README. Give each one a long article in `data/articles`, a Full version, and links from at least 10 related pages.
- [ ] **New guides:** add the long text in `data/guide-articles` and register it in `lib/guide-articles.ts`.
- [ ] **New Quest steps:** keep every ending reachable.
- [ ] **Trending topics:** fan quizzes for films and shows get the most visits while the film is in cinemas. Check the age rating first; the site skipped The Body (TV-MA) for that reason.

## What was checked before delivery (24 December 2026)

- **Content:** 42 quizzes and tests (27 picture quizzes and 15 scale tests) plus Personality Quest. Every one has a Quick and a Full version and a long article of about 1,000 words or more. 21 long guides, including all 16 personality types, each with its own 35-statement "Am I an …?" quick check.
- **Play-throughs:** every quiz and test added or changed since 23 December was played through in its quick and full version on phone and computer screens, including stopping halfway and continuing. All earlier quizzes were played through on 23 December.
- **Fair results:** in every picture quiz, each result appears in exactly the same number of answers, in both versions, so every result can be reached.
- **SEO:** all 82 pages in the sitemap have one title, description and main heading, a correct canonical address, social preview tags, structured data and a share picture. No broken links and no orphan pages. Every page is at most 2 clicks from the home page, and every quiz is linked from at least 10 other pages.
- **Keywords:** every keyword from the two Google Trends lists in the keyword doc is covered or was skipped on purpose (with the reason recorded in the doc).
- **Accessibility:** automatic scan (axe) of all main page types on phone and computer screens: no problems found.
- **Privacy and security:** no cookies until a visitor accepts Analytics, results hidden from search engines, and security headers on every page.
- **Install:** a clean install from the zip builds with 0 known vulnerabilities.
