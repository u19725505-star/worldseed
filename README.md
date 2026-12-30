# WORLDSEED
### Every child carries a universe of possibility.

WORLDSEED is an early-stage, offline-ready learning prototype for learners ages 6–18. It offers separate subject spaces for mathematics, science, language learning and global discovery, plus a guided tour and optional online AI companion.

> **Prototype notice:** This is not a validated or production-ready education service. Lessons are starter activities, language packs are introductory examples, and translations require fluent-speaker and educator review before classroom or high-stakes use.

## Live website
[Open WORLDSEED](https://worldseed-nmzh.onrender.com)

The GitHub repository is the source code. **Render is the hosting and deployment platform.** GitHub Pages and GitHub Actions are not used for hosting or deployment.

## Learning spaces
- **Math Studio:** worked fraction example, adjustable fraction model, hints and progressive practice questions.
- **Science Lab:** guided light-and-shadow investigation, interactive distance control, predictions and evidence questions.
- **Language Bridge:** starter vocabulary flashcards and examples for English, Arabic, Bengali, Nepali, Hindi, Urdu, Swahili, French, Mandarin Chinese, Italian, German and Dutch. Device speech availability varies.
- **World Discovery:** country field notes and geography knowledge checks.
- **My Learning Universe:** local practice milestones stored in the current browser.
- **Guided demo:** a short walkthrough of the separate subject pages.

## Technology
- Semantic HTML, responsive CSS and JavaScript ES modules.
- Node.js HTTP server with a server-side Gemini tutor endpoint.
- Browser local storage for prototype preferences and progress.
- Service worker app-shell caching for repeat and offline visits.
- Render Free web service; GitHub stores source code only.

## Run locally
Requires Node.js 20 or newer.

```bash
npm install
npm start
```

Open `http://localhost:10000`. The optional Gemini companion requires a server-side `GEMINI_API_KEY`; never place the key in browser code or commit it to Git.

Run syntax checks with:

```bash
npm run check
```

## Offline and voice limitations
The first visit needs a network connection so the service worker can cache the application shell. Built-in activities and local progress are designed to remain available offline. The Gemini companion requires internet access. Speech recognition and speech synthesis depend on browser support, permissions, network availability and installed device voices. On iPad browsers without built-in speech recognition, learners can use the microphone on the on-screen keyboard (Dictation), if enabled, or type their question.

## Privacy and safeguarding
The prototype does not require a learner account. Progress and preferences are stored locally in the browser. Do not enter personal information into the AI companion. Before any use with children in a formal setting, the product requires educator review, age-appropriate safety evaluation, privacy and safeguarding review, accessibility testing and validated curriculum content.

## License
MIT. See [LICENSE](LICENSE).
## Dedication
WORLDSEED includes a dedication to refugee children and young people whose learning has been interrupted by displacement or uncertainty. The page describes how the learning spaces can support continued exploration, confidence-building and personal progress, while being clear that this prototype does not replace schools, teachers or specialist support. The dedication page includes a ten-video YouTube collection supplied for inclusion.


## Ten-video dedication collection

The dedication page brings together ten user-selected videos from India, Syria, Palestine, Pakistan, Bangladesh, China, communities across Africa, Italy, Germany and the Netherlands. It pairs them with a message affirming every child's right to learn and explains how WORLDSEED's free browser-based activities can supplement learning. Videos are third-party YouTube content; adult preview is recommended. WORLDSEED is a prototype learning companion, not a replacement for schools, teachers, devices, connectivity or specialist support.
