# WORLDSEED

### Every child carries a universe of possibility.

[![Node.js 20+](https://img.shields.io/badge/Node.js-20%2B-43853d?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Hosted on Render](https://img.shields.io/badge/Hosted%20on-Render-46e3b7?logo=render&logoColor=111827)](https://render.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Different worlds. Different languages. One humanity.**

WORLDSEED is a browser-based learning project built around a simple belief: a child's opportunity to learn should not be limited by language, geography, displacement or family resources. It brings mathematics, science, language practice and world discovery into one welcoming experience, with a focus on curiosity, participation and learning at an individual pace.

The project is dedicated to refugee and displaced children, and to every young person whose education has been interrupted or made harder to access.

> **Project status and responsible-use notice:** WORLDSEED is an evolving educational prototype, not a validated or production-ready education service. Its activities are supplementary starter experiences, not a replacement for schools, teachers, specialist support or a safe learning environment. Question banks, translations, accessibility and safeguarding practices require continuing review by educators and qualified reviewers. Adult guidance is recommended when children use third-party video or AI features.

## Explore WORLDSEED

- **[Open the live learning platform](https://worldseed-nmzh.onrender.com)** — the deployed website.
- **[Take the guided demo](https://worldseed-nmzh.onrender.com/demo.html)** — a five-chapter walkthrough of the current learning spaces.
- **[Visit the dedication](https://worldseed-nmzh.onrender.com/dedication.html)** — a message supporting the right of refugee and displaced children to learn.
- **[Browse the source code](https://github.com/u19725505-star/worldseed)** — the repository and project history.

GitHub is the source-code repository. **Render hosts the live website and deploys the `main` branch.** GitHub Pages is not used to host the application.

## Learning spaces

| Learning space | Current experience |
| --- | --- |
| **Math Studio** | Visual mathematics lessons, a fraction model and **36 original practice questions** across three age bands (6–8, 9–10 and 11–12), four topic areas and three difficulty levels. Questions include hints and worked explanations. |
| **Science Lab** | Guided science concepts and a shadow investigation, plus **150 original practice questions** across three age bands, science topics and three difficulty levels, with hints and explanations. |
| **Language Bridge** | Starter vocabulary and example sentences in **10 supported languages**: English, Spanish, Arabic, Hindi, Swahili, French, Chinese (Mandarin), Italian, German and Dutch. Each language has Easy, Medium and Difficult sets with five words per level. |
| **World Discovery** | A starter geography atlas and knowledge checks designed to encourage curiosity about places, environments and cultures. |
| **My Learning Universe** | A simple view of practice milestones stored locally in the current browser. It is a lightweight progress record, not a validated mastery assessment. |
| **Guided demo** | A self-paced, five-chapter walkthrough with optional browser-based narration and manual chapter navigation. |

The homepage links directly to the learning destinations. Learners do not need to pass through a separate learning-path chooser.

## Language and speech support

The Language Bridge and shared language selector currently support the same ten languages:

1. English
2. Spanish
3. Arabic
4. Hindi
5. Swahili
6. French
7. Chinese (Mandarin)
8. Italian
9. German
10. Dutch

Written content and translations are separate from speech availability. Pronunciation and read-aloud depend on the browser, operating system, device permissions and installed speech voices. A device may not have a voice for every supported language; vocabulary and written examples can still be explored.

The starter vocabulary is illustrative and should receive fluent-speaker and educator review before being treated as authoritative learning material.

## Learning companion

The Math, Science and Language spaces include an optional companion for questions, hints and simpler explanations.

- The companion is an **online** feature powered by a server-side Gemini API integration.
- A `GEMINI_API_KEY` must be configured as a server environment variable to enable it.
- The key is never intended to be placed in browser-side code or committed to the repository.
- Speech recognition and read-aloud depend on browser and device support. If microphone input is unavailable, learners can type their question.
- The companion is an aid, not a human teacher, and should be used with appropriate adult guidance.

## Technology

- Semantic HTML and responsive CSS.
- Browser-native JavaScript ES modules.
- Node.js HTTP server and a server-side Gemini tutor endpoint.
- Browser local storage for prototype preferences and practice milestones.
- Service worker caching for the application shell and repeat visits.
- Render-hosted Node.js web service.

## Run locally

**Requirements:** Node.js 20 or newer.

Clone the repository and start the server:

```bash
git clone https://github.com/u19725505-star/worldseed.git
cd worldseed
npm install
npm start
```

Open [http://localhost:10000](http://localhost:10000).

The optional AI companion requires a server-side `GEMINI_API_KEY`. Set it in your local environment or hosting provider. Never place the key in client-side JavaScript, commit it to Git, or publish it.

Run the repository's JavaScript syntax checks:

```bash
npm run check
```

The `prestart` lifecycle script runs these checks before `npm start`.

## Offline behavior and local progress

The first visit requires an internet connection to download the application and its service-worker assets. The service worker caches the application shell for repeat visits and is designed to support access to core learning pages when offline.

Some features still require connectivity:

- The AI learning companion requires an internet connection and a configured API key.
- Embedded YouTube videos and other third-party content require connectivity.
- A first visit cannot be completed offline.

Practice milestones and selected preferences are stored in the browser on the device being used. There is no cloud-synced learner account in this prototype. Clearing browser data or changing devices may remove or leave behind locally stored progress.

If an updated release does not appear on a returning device, reconnect and reload the site so the browser can retrieve the latest files and service-worker cache.

## Privacy, accessibility and safeguarding

- No learner account is required for the current prototype.
- Practice milestones and preferences are stored locally in the browser.
- Do not enter personal, confidential or identifying information into the AI companion.
- Speech features depend on browser support, device permissions and installed voices; text interaction remains available.
- The site includes responsive layouts and basic navigation support, but comprehensive accessibility testing is still needed.
- Before use in a school or formal learning setting, the project needs educator review, age-appropriate safety evaluation, privacy and safeguarding review, accessibility testing, and validation of curriculum content and translations.
- The dedication page embeds third-party YouTube content. Video availability, captions, recommendations and platform behavior are controlled by YouTube and the video publishers. Adult preview is recommended.

## Dedication

WORLDSEED is dedicated to refugee and displaced children and young people, and to every child whose learning has been interrupted by conflict, displacement or uncertainty.

Its dedication page brings together ten user-selected videos representing India, Syria, Palestine, Pakistan, Bangladesh, China, communities across Africa, Italy, Germany and the Netherlands.

The message is one of dignity, opportunity and the right to keep learning. WORLDSEED is offered as a small supplementary learning companion. It cannot replace schools, qualified teachers, devices, reliable connectivity or specialist support.

## License

Released under the [MIT License](LICENSE).
