# AI Report

## Tools used
- ChatGPT (for code snippets, Tailwind utilities, and prompt refinement)
- GitHub Copilot (optional - candidate may use it)

## What was generated with AI help
- Tailwind-based layout and utility classes for the Header, Hero Banner, and MovieRow.
- Helper functions in `lib/tmdb.ts` to wrap TMDB fetch calls and type-safe returns.
- The dynamic route `app/movie/[id]/page.tsx` server component structure and error handling.
- `next.config.js` image domain configuration.

## Prompting notes
- Prompts included requests for "Next.js 14 app router server component fetch examples", "Tailwind hero banner responsive structure", and "horizontal scroll movie row with Next/Image".
- Emphasized "server-side fetch using process.env without client exposure".

## How to run
1. Copy `.env.local.example` to `.env.local` and set TMDB_API_KEY.
2. `npm install`
3. `npm run dev`
4. Deploy to Vercel and set TMDB_API_KEY in Vercel environment variables.
