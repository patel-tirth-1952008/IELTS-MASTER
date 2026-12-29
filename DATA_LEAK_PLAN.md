# If personal data leaks

India's data protection rules on this start on 13 May 2027. Follow this plan now anyway. This is a working checklist, not legal advice.

A leak includes a stolen database password, a stranger reading accounts, a lost backup, or email sent to the wrong person.

## First hour: stop it

1. Write down the time you found out. The 72 hours start here.
2. In Neon, reset the database password. In Render, update `DATABASE_URL`.
3. In Render, replace `JWT_SECRET`. This signs everyone out.
4. Replace `GROQ_API_KEY`, `GMAIL_APP_PASS`, and the Resend and Upstash keys if you use them.
5. Save the Render logs, Neon logs and the `LoginAttempt` table before anything is deleted.

## Without delay: tell people

Email everyone affected, in plain words:

- what happened, when, and which data
- what it could mean for them
- what you have done
- what they should do, such as changing a password they use elsewhere
- how to reach you

Send the first notice to the Data Protection Board of India: what happened, when, where, and how many people.

## Within 72 hours: full report to the Board

- the cause, and who was responsible if known
- the facts and the likely harm
- what you did to limit it, and to stop it happening again
- proof that you told the people affected

Also ask a lawyer about CERT-In, which has its own, shorter reporting time for cyber incidents.

## Before May 2027

- Turn on two-step sign-in for GitHub, Render, Neon, Groq, Google and your domain account.
- Put a real contact address and your legal name on the privacy page.
- Ask a lawyer about the rule to keep some data and logs for at least one year. The site now deletes sign-in records after 90 days and account data as soon as someone deletes their account.
