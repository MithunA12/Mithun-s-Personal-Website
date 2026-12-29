# Shared content brief — Mithun Arun portfolio

Every prototype and the production site draw copy from this file. It is the complete set of
verified facts. **Do not invent** metrics (no ROC-AUC numbers), dates, user counts, links,
collaborators, institutions, or awards beyond what is here. If something is not here, leave it out.
No "Lorem ipsum", no filler like "passionate about", "leveraging", "cutting-edge", "unlock".

## Goal and audience

Personal software-engineering portfolio that must also work for startup-accelerator applications.
Readers: SWE / AI-ML / quant-tech recruiters, and accelerator partners who want to see a builder
who ships and has taken something from research to product. A reader should understand who
Mithun is in under 10 seconds.

## Brand constraints (apply to every variant)

- Minimal, polished, pastel palette. Calm, technical, credible — not playful, no heavy gradients,
  no glassmorphism.
- Seamless and low-latency on phones and desktop: no heavy JS, no large images, CSS/SVG visuals only,
  transform/opacity-only animation, `prefers-reduced-motion` respected.
- Accessible: semantic HTML, WCAG AA text contrast (pastels are for surfaces and accents; body text
  stays dark-on-light or light-on-dark), visible focus states, tap targets ≥ 44px.

## Identity

- Name: Mithun Arun
- Computer Science student at the University of Illinois Urbana-Champaign (B.S., class of 2028)
- Positioning: software engineer and AI/biomedical researcher who turns research into shipped products.
- One-liner: "Software engineer and AI researcher with published healthcare-AI work, a shipped iOS app,
  and a habit of turning research into tools people can use."
- Focus areas: Software Engineering, AI/ML, Signal Processing, Distributed Systems, Product

## Proof points (the short strip)

- 3× published AI healthcare researcher (first-author IEEE MIT URTC paper; abstracts in SLEEP and Sleep Medicine)
- Regeneron ISEF Finalist
- Rise Global Fellow
- Congressional App Challenge Winner
- Shipped iOS app (Worldview)
- Founder and president, Fremd Hacks (student hackathon)

## Work

### NeuroHero — AI for post-anoxic coma prognosis (research + web app)
- Problem: after cardiac arrest, clinicians must judge whether a comatose patient will recover;
  the judgment is slow and hard to make consistently.
- What he built: an EEG + ECG signal-processing and feature-extraction pipeline, deep-learning models
  trained on EEG, ECG and demographic features, an approach to model building aimed at explainability,
  and a web app where a user uploads patient EEG/ECG data and gets a model prediction back.
- Evaluation framing: ROC-AUC, PR-AUC, sensitivity/specificity (do NOT state numbers).
- Stack: Python, TensorFlow, Flask, React, Firebase
- Role: first author, researcher and developer
- Status: research prototype — not a deployed clinical tool.
- Evidence: first-author paper presented at IEEE MIT URTC — https://ieeexplore.ieee.org/document/10937579/
- Tags: AI/ML, Healthcare, Full-stack, Quant-tech (time-series, statistical validation)

### Sleep Phenomics Automation (research software)
- What: software that automates sleep-signal visualization, annotation and feature computation so
  clinicians and researchers without a computational background can use sleep phenomics.
- Stack: React, signal processing, machine learning
- Role: researcher and developer
- Evidence: abstract in Sleep Medicine (World Sleep) — https://www.sciencedirect.com/science/article/pii/S1389945725022920
  and abstract in SLEEP (journal supplement, SLEEP meeting) — https://academic.oup.com/sleep/article/48/Supplement_1/A203/8134881
- Tags: AI/ML, Healthcare, Data

### Worldview — social app for political discourse (iOS)
- What: mobile social app with posts, comments, likes, moderation, reporting and account deletion.
- Stack: React Native, Expo, Firebase, EAS
- Role: sole app developer; built and published on iOS.
- Tags: SWE, Mobile, Product, Startup
- No App Store link available — do not invent one.

### EEG Burst Detection Tool
- What: Python signal-processing tool that detects bursts from single EEG recordings (WFDB-format data).
- Stack: Python, WFDB, signal processing
- Tags: Quant-tech, Data, Healthcare

### Student Job Search Product (product research)
- What: product research and design for a student job-search tool — resume matching, skills-gap
  analysis, networking support, application tracking.
- Status: product research / concept, not shipped.
- Tags: Product, Startup

### This website
- Next.js App Router, React 19, TypeScript, Tailwind CSS 4, Framer Motion; includes an "Ask AI" guide
  grounded only in site content, rate-limited server-side contact form. Tags: SWE, Full-stack.

## Leadership and communication

- Fremd Hacks — founder and president; student hackathon focused on building technology for social impact.
- Congressional Debate — leadership role, state-level recognition.
- Model UN — leadership role.
- Taekwondo — instructor.
- Research presentations at IEEE MIT URTC, SLEEP, and World Sleep.

## Skills

- Languages: Python, TypeScript/JavaScript, C++, Java
- Frameworks: React, Next.js, React Native, Expo, Flask, TensorFlow
- Infra / data: Firebase, Redis, signal processing (EEG/ECG), feature engineering, model evaluation

## Values (short)

- Build with purpose — start from a meaningful problem and solve it incrementally.
- Breathe the work — work on what I love.
- Stay curious — ask a lot of questions.

## Links

- GitHub: https://github.com/MithunA12
- LinkedIn: https://www.linkedin.com/in/mithun-arun-14384622a/
- Contact: via the site's /contact form (do not print an email address or phone number)
- Ask AI guide: /ask
- Resume PDF: not yet in the repo — do not link to a file; a "Resume" button may point to /contact
  or be omitted.

## Site routes (production)

`/` home · `/portfolio` projects + research · `/accomplishments` timeline · `/values` about & values ·
`/ask` AI guide · `/contact`
