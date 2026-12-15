# Graduate AI Resume Chatbot — No-code deployment template

A ready-made Next.js resume website with a Gemini-powered Q&A assistant. Graduates do **not** need to write application code. They personalise one plain-text resume file in GitHub, add their own Gemini API key in Vercel, and deploy.

## What each graduate needs
- A GitHub account
- A Google account and Gemini API key from Google AI Studio
- A Vercel account connected to GitHub
- A resume they are comfortable making public

Provider free availability and quotas can change. Check current terms and usage limits before class.

## Trainer setup (one time)
1. Create a **public** GitHub repository, e.g. `graduate-resume-chatbot-template`.
2. Upload all files from this ZIP to the repository root. Do not upload `.env.local` or a real API key.
3. In GitHub repository Settings, enable **Template repository**.
4. Share the repository URL with the class.

## Graduate steps (repeat for each student)

### 1. Create an individual copy
1. Sign in to GitHub and open the trainer's template repository.
2. Click **Use this template → Create a new repository** (or Fork if template mode is not enabled).
3. Name it `my-resume-chatbot`.
4. Choose Public only if comfortable making the resume/profile source public. Create it.

### 2. Personalise the resume without coding
1. In the student's repository, open `public/resume.md`.
2. Click the pencil **Edit** icon.
3. Replace sample content with accurate resume information; remove sections that do not apply.
4. Click **Commit changes**.

### 3. Create a Gemini API key
1. Open https://aistudio.google.com/app/apikey
2. Create a key.
3. Keep it private. Never paste it into a GitHub file, chat, screenshot, or frontend code.
4. Review current Gemini API terms, available models, quotas and billing before use.

### 4. Deploy on Vercel
1. Open https://vercel.com/new and sign in with GitHub.
2. Import the student's `my-resume-chatbot` repository.
3. Framework: Next.js. Root Directory: `./`.
4. Add Environment Variables before deployment:
   - `GEMINI_API_KEY` = the student's own Gemini API key
   - `GEMINI_MODEL` = `gemini-3.8-flash`
5. Select Production (Preview optional), then click **Deploy**.
6. Open the Vercel URL when deployment completes.

If already deployed, add/update variables in Project Settings → Environment Variables and redeploy.

### 5. Test
Try:
- Please introduce this candidate.
- What are the candidate's strongest skills?
- Explain one project in simple terms.
- What entry-level roles could suit this candidate?
- What information is missing from this profile?

If the chatbot says the key is not configured, check Vercel variable names and redeploy. For quota/model errors, inspect Vercel Runtime Logs and verify current model access in Google AI Studio.

## Security and public-sharing checklist
- The Gemini API key must exist only in Vercel Environment Variables.
- Never commit `.env.local` or a real key to GitHub.
- Each graduate should use their own API key and Vercel project. Do not share a class-wide secret.
- A public website can receive requests from anyone. Gemini usage may consume quota or incur charges depending on account terms. Monitor usage and configure available quotas/limits.
- This starter limits question length and history, but does not include production-grade authentication or robust rate limiting. Use for a supervised learning exercise, not high-traffic production without additional protections.
- Do not publish home addresses, ID numbers, date of birth, private phone numbers, confidential employer information, or details the graduate does not want public.
- Obtain consent before publishing another person's resume.

## How it works (trainer explanation)
- `public/resume.md` is the candidate's profile knowledge source.
- `app/page.tsx` renders the website and chat interface.
- `app/api/chat/route.ts` reads the resume on the server and calls Gemini.
- The API key stays server-side; it is not sent to the browser.
- GitHub stores the project. Vercel builds and hosts it.

## Troubleshooting
**API key not configured:** Add `GEMINI_API_KEY` in Vercel Project Settings → Environment Variables and redeploy.

**AI request fails or times out:** Check Vercel Logs. Verify model ID, API key status, account access and quota in Google AI Studio.

**Old resume information appears:** Commit the updated file to GitHub and wait for Vercel's deployment to finish.

**Build fails:** Confirm the repository root contains `package.json`, `app/`, `public/`, `next.config.ts` and `tsconfig.json`.

## Official links
- GitHub: https://github.com/
- Vercel: https://vercel.com/
- Gemini API keys: https://aistudio.google.com/app/apikey
- Gemini model lifecycle: https://docs.cloud.google.com/gemini/platform/models/model-versions
