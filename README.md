# Anže Dragar — Interactive Portfolio

A Claude Desktop-inspired portfolio built with **Next.js App Router** and **TypeScript**, powered by a **pure deterministic local intent router** (zero LLM latency, zero API cost, zero hallucinations) that opens rich interactive artifacts on demand.

## Features

- **Claude-style 3-pane workspace:** Collapsible sidebar threads, streaming conversational pane with `/` slash commands, and an interactive Artifact Canvas with `Preview` and `JSON` modes.
- **8 interactive artifacts:** Profile Dossier & CV, AI-Native Workflow, Vyne Dental Architecture Case Study (SVG diagram), Slovenian Ride Planner (`rider-app` SVG diagram), Open Source Repos (filterable), 10-Year Experience Timeline, Photography Gallery, and Contact Form.
- **Warm Dark & Warm Light modes** persisted in `localStorage`, plus responsive mobile/tablet drawers.
- **Vercel-ready `/api/contact` endpoint** with optional [Resend](https://resend.com) integration.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customizing Content

All copy, timeline entries, repos, skills, and photo slots live in [`src/data/portfolio.ts`](src/data/portfolio.ts):

1. **Current 2026 role company name:** Update the `current-fullstack` entry in `EXPERIENCE` if you want to display your employer name publicly.
2. **Photography gallery:** Drop your favorite shots into `public/photos/` and add their `src` paths (e.g., `'/photos/alps.jpg'`) to the `PHOTOS` array.
3. **Resume PDF:** Replace `public/resume.pdf` whenever you update your CV.
4. **Live Contact Form on Vercel:** Add `RESEND_API_KEY` (and optionally `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL`) in your Vercel project environment variables.

## Deploy to Vercel

Import this GitHub repository in [Vercel](https://vercel.com/new) — Next.js is detected automatically with zero extra configuration.
