# Boluwatife Akintayo — AI-Powered Portfolio

Dark, animated single-page portfolio with an "Ask my AI twin" chat assistant.

## Structure
| File | Purpose |
|---|---|
| `index.html` | The whole site (hero, stats, about, skills, projects, journey, contact, chat) |
| `styles.css` | Design system — navy/gold, Fraunces serif, animations |
| `app.js` | Typing effect, scroll reveals, counters, chat UI |
| `api/chat.js` | Serverless AI backend (Vercel/Netlify `/api`) using the Anthropic API |
| `Boluwatife_Akintayo_CV.pdf` | Downloadable CV |
| `public/images/` | Your photos (hero uses the enhanced brewkeg image, hosted URL) |

## The AI feature
The chat widget calls `POST /api/chat`. It needs an **Anthropic API key** as the
environment variable `ANTHROPIC_API_KEY` on your host. Without it, the chat
automatically falls back to a built-in knowledge base (still answers common
questions, just not freely).

> Note: your brewkeg key is for image generation in this harness — the site's
> chat uses the Anthropic API. If you'd rather not add a key, the fallback
> knowledge base keeps the feature working.

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. `vercel deploy` (or import the repo at vercel.com). `api/chat.js` is picked up automatically.
3. Add `ANTHROPIC_API_KEY` in Project → Settings → Environment Variables.

## Deploy to Netlify
1. Drag-and-drop the folder at app.netlify.com, or connect the repo.
2. The `api/` folder works as Netlify Functions automatically.
3. Add `ANTHROPIC_API_KEY` under Site settings → Environment variables.

## Local preview
Open `index.html` in a browser, or serve it:
```
npx serve .
```
(The chat will use the fallback knowledge base locally unless you run the API.)