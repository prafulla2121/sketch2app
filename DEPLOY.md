# Deploying Sketch2App (free tier only)

Everything runs on free plans: **Vercel Hobby** (app + API routes), **Neon free**
(Postgres), **Google AI Studio free tier** (Gemini). No credit card anywhere.

## 1. Database (Neon)

```bash
neonctl projects create --name sketch2app -o json   # copy the connection URI
```

The build runs `prisma migrate deploy`, so the schema is created on first deploy.

## 2. Vercel

```bash
vercel link --yes --project sketch2app-prafulla
vercel env add DATABASE_URL   --environment production   # paste the Neon URI
vercel env add GEMINI_API_KEY --environment production   # from aistudio.google.com/apikey
# optional, each adds models to the picker when set:
vercel env add GROQ_API_KEY       --environment production
vercel env add OPENROUTER_API_KEY --environment production
vercel deploy --prod --yes
```

Note: `vercel link` rewrites `.env.local` with pulled variables; re-create your
local `.env.local` afterwards if you had one.

## Free-tier limits you will hit

| Limit | Where | What the app does |
|---|---|---|
| Daily request cap per Gemini model on the free tier (20/day on some models) | Google AI Studio | Generation and sketch reading fall back to the next configured model on 429/503; when all are spent, the user sees "today's free model quota is used up". |
| 40 generations / day / IP, 5 / minute | `lib/rate-limit-config.ts` (stored in Postgres) | Returns 429 with a toast. Keeps one visitor from spending the shared quota. |
| 300 s function duration | Vercel Hobby | Generations are cut at 270 s; completed files are kept. |
| 0.5 GB storage | Neon free | Chats are text only (sketches are not stored). |

## Current status

See the "Live demo" line in the README. If the live site shows no models in
the picker, `GEMINI_API_KEY` is missing from the Vercel production environment:
run the `vercel env add GEMINI_API_KEY` line above, then `vercel deploy --prod --yes`.
