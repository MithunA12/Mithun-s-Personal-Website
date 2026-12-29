# Mithun Arun Portfolio

Personal portfolio website for Mithun Arun, presenting his work across AI and computer science research, healthcare signal processing, software products, and student leadership.

Live at [mithunbuilds.vercel.app](https://mithunbuilds.vercel.app).

## Tech Stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion for the filter layout transitions; CSS for the rest of the motion
- SVG and CSS for the EEG strip, project visuals and the NeuroHero pipeline demo
- Instrument Serif, Geist and Geist Mono through `next/font`
- Google Gemini API for the portfolio-grounded Ask Mithun assistant

## Local Setup

Prerequisites:

- Node.js 20.9 or newer
- npm

Install dependencies from the project root:

```bash
npm install
```

Copy the environment variable template for local chatbot use:

```bash
cp .env.example .env.local
```

Add a Gemini API key to `.env.local`. The rest of the portfolio runs without
this key, but `/ask` will return a friendly unavailable message until it is
configured.

## Development

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Portfolio content is maintained as typed data in `src/data/` (`profile.ts`, `projects.ts`, `research.ts`, `record.ts`; types in `types.ts`). Every page and the Ask AI context render from it. The homepage entry point is `app/page.tsx`. Design tokens for the light and dark themes live in `app/globals.css`.

## Ask Mithun Chatbot

The `/ask` page sends questions to the server-only `/api/chat` route. The route
grounds Gemini responses in the structured portfolio data from
`src/data/` (assembled in `src/lib/portfolio-context.ts`); the API key is never sent to the browser.

Environment variables:

- `LLM_PROVIDER`: Optional. Defaults to `gemini` and currently supports Gemini only.
- `GEMINI_API_KEY`: Required to enable chatbot responses.
- `GEMINI_MODEL`: Optional. Defaults to `gemini-2.5-flash`.
- `UPSTASH_REDIS_REST_URL`: Required for production chatbot rate limiting.
- `UPSTASH_REDIS_REST_TOKEN`: Required for production chatbot rate limiting.

Gemini offers a free tier subject to Google's current model availability and
rate limits. Review the current limits before deployment, and never commit a
real API key. Restrict the key to the Gemini/Generative Language API in Google
Cloud, set conservative provider quotas and billing alerts, and rotate it if it
is ever copied into client code, logs, source control, or a public build.

The chat route validates content type, origin, message/history sizes, and actual
request bytes. It includes a honeypot, generic error responses, no-store API
responses, and a per-IP limit of 8 requests per minute. Local development uses
a bounded in-memory limiter. Vercel production fails closed unless the Upstash
REST variables are configured, because an in-memory limiter is not reliable
across serverless instances.

## Validation

Run linting, type checks and tests:

```bash
npm run lint
npx tsc --noEmit
npm test
```

GitHub Actions runs the same three checks and a production build on every pull request and on every push to `main` (see `.github/workflows/ci.yml`).

Create an optimized production build:

```bash
npm run build
```

Optionally run the completed production build locally:

```bash
npm run start
```

## Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the detected framework preset as **Next.js**.
4. Use the repository root as the root directory.
5. Use `npm run build` as the build command if Vercel does not detect it automatically.
6. Add `LLM_PROVIDER`, `GEMINI_API_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, and optionally `GEMINI_MODEL` in the Vercel project environment settings. Mark secret values as sensitive and do not commit them.
7. Deploy. No custom output directory is needed.

Vercel will create preview deployments for branches and production deployments from the configured production branch. After deployment, verify the homepage, project filters, responsive layouts, social metadata, and several grounded `/ask` responses on the generated URL.
