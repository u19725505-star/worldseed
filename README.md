# WORLDSEED
### Every child carries a universe of possibility.

**No language barrier. No connectivity barrier. No child left behind.**

WORLDSEED is an early-stage, offline-ready learning prototype for children and young people ages 6–18. It brings together short structured learning activities, a multilingual language bridge, personal mastery signals, and learner-created Knowledge Seeds.

> This repository contains a working prototype, not a validated or production-ready education service. Language content and learning activities are demonstrations and require educator and fluent-speaker review before classroom or high-stakes use.

## Try it
Enable GitHub Pages in **Settings → Pages** and select the `main` branch / root folder. You can also run it locally with any static file server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. Service workers require localhost or HTTPS.

## What works in this prototype
- Three age pathways: Seedlings (6–9), Explorers (10–13), and Pathfinders (14–18).
- Interactive math practice with immediate feedback and worked explanations.
- Language Bridge demonstration in English, Arabic, Bengali, Nepali, Hindi, Urdu, Swahili, and French.
- Explore the World discovery cards.
- A personal Learning Universe that records a skill only after a correct answer.
- Knowledge Seeds saved locally and exportable as plain-text files.
- Progressive Web App shell caching for repeat visits and offline access to the included lessons.
- Responsive layout, keyboard-friendly controls, skip link, status announcements, and reduced-motion support.

## Offline behaviour
The service worker caches the application shell and bundled curriculum. Progress and Knowledge Seeds are stored in browser local storage on the device. The first visit requires a connection to load the app; after the shell has been cached, core activities can be reopened offline. The optional web font is not required for functionality.

## Architecture
- **Interface:** semantic HTML and responsive CSS.
- **Learning engine:** JavaScript ES module plus structured JSON curriculum.
- **Local persistence:** browser local storage for prototype progress and learner-created content.
- **Offline delivery:** service worker and Cache API.
- **No account required:** this prototype does not collect a child's name, email, precise location, image, or profile.

## Safety and limitations
- No public child-to-child messaging, open social feed, or unrestricted AI chatbot.
- No external AI API is called. AI-assisted tutoring is a future, opt-in online layer; core lessons remain structured and usable without it.
- Language cards are small demonstrations, not a claim of comprehensive or professionally validated translation coverage.
- Progress is stored only in the current browser profile. Clearing browser data removes it.
- This prototype is not a substitute for a school curriculum, qualified teacher, or safeguarding policy.

## Next milestones
1. Educator-reviewed curriculum and translations with source attribution.
2. Accessible audio and pronunciation support, including reviewed recordings.
3. A richer prerequisite-aware mastery graph with spaced retention checks.
4. Secure, minimal backend for optional AI hints, with server-side keys, rate limits, age-appropriate prompts, and safety evaluation.
5. Usability testing with educators and learners under appropriate consent and safeguarding.

## Run locally
No build step or package installation is required. Serve the repository root over localhost or HTTPS.

## License
MIT. See [LICENSE](LICENSE).
