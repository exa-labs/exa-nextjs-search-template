# Exa Next.js Search Template

A Next.js starter for building with the Exa API. It includes examples for instant search, deep search, and contents extraction.

## Features

- Instant search with configurable result count, optional category filtering, and highlighted result text.
- Deep search with a text output schema for synthesized responses.
- Contents extraction for a single URL with `text.maxCharacters: 20000`.
- Server-side API routes that keep `EXA_API_KEY` out of client code.
- Public-safe system font stacks with no bundled or remote fonts.

## Deploy on Vercel

1. Import this project into Vercel.
2. Add `EXA_API_KEY` as an environment variable.
3. Deploy. Vercel detects Next.js automatically; this template includes `vercel.json` with pnpm install and build commands.

## Run locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```txt
app/
  api/
    search/route.ts    # instant search with highlighted results
    deep/route.ts      # deep search with text output
    contents/route.ts  # contents extraction for a URL
  components/
    ExaExplorer.tsx    # three-tab UI
```

## Environment variables

```bash
EXA_API_KEY=your_exa_api_key_here
```

Create an API key from the Exa dashboard, then add it to `.env.local` for local development or to your deployment provider for production.
