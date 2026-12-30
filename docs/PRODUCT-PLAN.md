# WORLDSEED — Product and Technical Blueprint

## Product promise

Every child carries a universe of possibility. WORLDSEED aims to make meaningful learning available regardless of a learner's language, income, location or connectivity.

## Audience and learning pathways

- **Seedlings (6–9):** foundational literacy, number sense, phonics, picture vocabulary and listening.
- **Explorers (10–13):** arithmetic, fractions, decimals, grammar, reading, science, geography and everyday English.
- **Pathfinders (14–18):** algebra, geometry, academic English, writing, science, technology and practical skills.

Age is a starting point, not a fixed ability label. Future placement should adapt to demonstrated knowledge and learner choice.

## Product pillars

1. **Math Studio:** concept explanation, worked examples, hints, learner practice and evidence of understanding.
2. **Language Bridge:** familiar-language explanations connected to English vocabulary, examples, listening and pronunciation.
3. **Explore Our World:** geography, stories, science and cultural discovery. Country and language selections remain independent.
4. **Knowledge Seeds:** short learner-created explanations and learning resources. Future sharing must be educator-mediated, reviewed and privacy-conscious.
5. **Learning Universe:** a visual representation of skill mastery and prerequisite relationships, updated by assessment evidence and retention—not time spent or clicks.
6. **Offline Library:** downloadable, educator-reviewed lessons and local progress that remain useful without connectivity.

## Proposed hybrid architecture

```text
Browser / PWA
  ├── Accessible learning interface
  ├── Curated curriculum and assessment engine
  ├── Local lesson cache (Service Worker / Cache API)
  ├── Local learner state (IndexedDB in a fuller implementation)
  ├── Mastery graph and Learning Universe
  └── Optional online AI companion
          |
          v
     Secure application API
       ├── Authentication and authorization (only if needed)
       ├── Input validation and rate limiting
       ├── Age-appropriate prompt and content boundaries
       └── AI provider (server-side secret only)
```

The current prototype uses browser-native HTML/CSS/JavaScript, Cache API and localStorage. It has no backend, learner account system, AI provider integration or central database. A future production architecture should be threat-modelled and reviewed with educators, safeguarding specialists and privacy counsel before handling learner data.

## Mastery model (future)

Represent each skill as a stable identifier with subject, learning objective, prerequisites and localized lesson references. A mastery decision should combine more than one evidence point: independent practice, a later retention check and prerequisite understanding. Avoid public rankings and avoid treating time online as achievement.

## Safety, privacy and accessibility principles

- Minimize data; default to local-only learning.
- Do not collect precise location, personal photographs or unnecessary identity data.
- No public learner profiles, open messaging or unrestricted AI chat.
- AI is optional and must never be the only source of explanations.
- Review translations and culturally specific material with fluent speakers and local educators.
- Support keyboard navigation, screen readers, text resizing, reduced motion and right-to-left scripts.
- Make offline capability explicit and test it on low-end devices and unreliable networks.

## Roadmap

### Prototype
- [x] Age pathways and preference selection
- [x] Small math practice activities with hints
- [x] Starter English, Arabic, Bengali and Nepali vocabulary
- [x] Small global discovery atlas
- [x] Local knowledge seed creation
- [x] Local mastery-progress demonstration
- [x] App-shell caching and local persistence

### Next
- [ ] Expand curriculum with educator-reviewed learning objectives and answer rationales
- [ ] Add learner-controlled language packs and reviewed RTL/mixed-script support
- [ ] Add audio and low-bandwidth media options
- [ ] Replace simple progress flags with a prerequisite-aware mastery model and spaced retention checks
- [ ] Build a downloadable offline content library with versioning and integrity checks
- [ ] Design safe educator-mediated Knowledge Seed review and export
- [ ] Conduct usability testing with learners, caregivers and educators using appropriate consent and safeguarding procedures
- [ ] Evaluate learning outcomes through a transparent pilot before making impact claims

## Success measures to validate

Measure task completion, concept understanding before/after instruction, delayed retention, accessibility task success, offline completion rates, translation comprehension and educator review quality. Disaggregate only where ethically justified, with informed consent, data minimization and protection against re-identification.
