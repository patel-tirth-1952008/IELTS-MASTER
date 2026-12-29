# IELTS Master

Free IELTS Academic practice: 18 reading, 14 listening, 19 writing and 19 speaking tests, 10 mini mock tests, guides, vocabulary cards and grammar questions.

Live: https://ielts-master-5fzm.onrender.com

Built with Next.js 15, React 19, Tailwind 3, Prisma 5 and PostgreSQL. Groq marks writing and speaking.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in DATABASE_URL, JWT_SECRET, GROQ_API_KEY
npx prisma db push
npm run dev
```

`npm test` checks the content: every reading and listening test must have 40 answerable questions with a key, and every sample essay must reach the minimum word count. Run it after editing anything in `src/data`.

Reading, listening, guides, vocabulary and grammar work without a database. Accounts, saved scores and AI marking need one.

## Where things are

| Path | What is there |
|---|---|
| `src/data` | Tests, charts, guides, vocabulary, grammar |
| `src/lib/exams.js` | Test catalogue. Answers are removed before anything is sent to the browser |
| `src/lib/apiGuard.js` | Wraps every API route: origin check, rate limit, size limit, sign-in |
| `src/lib/examiner.js` | AI prompt, timeout, and checks on what the model returns |
| `src/components/test` | Test screens |
| `src/lib/site.js` | Site name, address and page metadata |
| `next.config.js` | Security headers and redirects |

Settings are explained in `.env.example`, and email in `EMAIL_SETUP.md`. Ads, Google and growth steps are in `GROWTH_AND_ADSENSE.md`.

## Security

- Passwords are hashed with bcrypt. Sessions are signed, HttpOnly, SameSite cookies, and changing a password ends the others.
- Email, reset and sign-in codes are stored hashed, expire, work once, and allow a few attempts.
- Every query for a user's data is filtered by that user's id.
- Sign-up asks for a date of birth and refuses anyone under 18 before anything is stored.
- If personal data ever leaks, follow `DATA_LEAK_PLAN.md`.
- Google tags load only after the visitor accepts. The choice can be changed on the cookies page.
- If AI marking fails, the site says so. It does not show a made-up band.
- `GET /api/account` exports a user's data. Deleting an account erases it at once, with its answers, scores and sign-in records.

Report a problem through the contact page. Do not put it in a public issue.
