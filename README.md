# WORLDSEED

### Every child carries a universe of possibility.

[![Node.js 20+](https://img.shields.io/badge/Node.js-20%2B-43853d?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Hosted on Render](https://img.shields.io/badge/Hosted%20on-Render-46e3b7?logo=render&logoColor=111827)](https://render.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**WORLDSEED** is an early-stage, browser-based learning prototype for learners ages 6–18. It brings introductory mathematics, science, language learning and world discovery activities into one responsive experience, with local practice milestones and an optional online AI learning companion.

> **Prototype and safeguarding notice:** WORLDSEED is not a validated or production-ready education service. Activities are starter experiences, vocabulary is introductory, and translations require fluent-speaker and educator review. It is not a substitute for schools, teachers, specialist support or a safe learning environment. Adult review is recommended before children use third-party video or AI features.

## Explore the live project

- **[Open WORLDSEED](https://worldseed-nmzh.onrender.com)** — live application.
- **[Open the guided demo](https://worldseed-nmzh.onrender.com/demo.html)** — five-chapter walkthrough with optional narration, manual chapter navigation and links to the real learning spaces.
- **[Visit the dedication](https://worldseed-nmzh.onrender.com/dedication.html)** — a message supporting the right of refugee and displaced children to learn, with ten embedded, user-selected YouTube videos.
- **[Browse the source code](https://github.com/u19725505-star/worldseed)** — repository and project history.

GitHub stores the source code. **Render hosts and deploys the live website** from the `main` branch. GitHub Pages and GitHub Actions are not used for hosting or deployment.

## Learning spaces

| Space | What learners can explore |
| --- | --- |
| **Math Studio** | Worked fraction examples, a visual fraction model, adjustable values, hints and progressive practice questions. |
| **Science Lab** | A guided light-and-shadow investigation, interactive distance control, predictions and evidence questions. |
| **Language Bridge** | Starter vocabulary, flashcards and examples in 12 languages: English, Arabic, Bengali, Nepali, Hindi, Urdu, Swahili, French, Mandarin Chinese, Italian, German and Dutch. |
| **World Discovery** | Country field notes and geography knowledge checks. |
| **My Learning Universe** | Local practice milestones saved in the current browser. |
| **Guided demo** | A five-chapter product walkthrough. Narration can be enabled or disabled; chapters remain navigable manually. |

## Guided demo and voice

The guided demo can be used as a self-paced tour or as a narrated presentation. Use the chapter controls to move between sections even when narration is disabled. Voice narration uses the browser's speech synthesis support and installed device voices.

The optional AI companion is an online feature. Speech recognition is not available in every browser, including some iPad browser configurations. If microphone input is unavailable or stops, use the device keyboard's Dictation feature where enabled, or type the question. Read-aloud availability and pronunciation vary by browser, operating system and installed voices.

## Technology

- Semantic HTML, responsive CSS and browser-native JavaScript ES modules.
- Node.js HTTP server with a server-side Gemini tutor endpoint.
- Browser local storage for prototype preferences and learning progress.
- Service worker app-shell caching for repeat and offline visits.
- Render Free Node.js web service; GitHub is the source repository.

## Run locally

**Requirements:** Node.js 20 or newer.

```bash
npm install
npm start
```

Open [http://localhost:10000](http://localhost:10000).

The optional Gemini companion requires a server-side `GEMINI_API_KEY`. Configure it as an environment variable in your local environment or hosting provider. Never put the key in browser code, commit it to Git, or share it publicly.

Run the repository's JavaScript syntax checks with:

```bash
npm run check
```

The `prestart` script runs these checks before the server starts.

## Offline behavior

The first visit requires an internet connection so the browser can download the application shell and service worker assets. After that, the cached learning pages and core assets are intended to remain available offline. The AI companion requires an internet connection, and third-party YouTube videos require connectivity. Local progress is stored in the browser on the device being used; it is not a cloud-synced learner account.

If an updated release does not appear immediately on a returning device, reload the page after reconnecting so the service worker can check for the current site files.

## Privacy, accessibility and safeguarding

- A learner account is not required for the prototype.
- Learning progress and preferences are stored locally in the browser.
- Do not enter personal, confidential or identifying information into the AI companion.
- Speech features depend on browser support, device permissions and installed voices. Text interaction remains available.
- Before use in a school or other formal setting, WORLDSEED needs educator review, age-appropriate safety evaluation, privacy and safeguarding review, accessibility testing, and validation of curriculum and translations.
- The dedication page embeds third-party YouTube content. Video availability, captions, recommendations and platform behavior are controlled by YouTube and the video publishers; adult preview is recommended.

## Dedication

WORLDSEED is dedicated to refugee and displaced children and young people, and to every child whose learning has been interrupted by conflict, displacement or uncertainty. Its dedication page brings together ten user-selected videos representing India, Syria, Palestine, Pakistan, Bangladesh, China, communities across Africa, Italy, Germany and the Netherlands.

The message is one of dignity, opportunity and the right to keep learning. WORLDSEED is offered as a small supplementary learning companion; it does not replace schools, teachers, devices, connectivity or specialist support.

## License

Released under the [MIT License](LICENSE).
