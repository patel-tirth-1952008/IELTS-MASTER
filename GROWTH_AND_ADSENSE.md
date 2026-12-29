# Ads, Google and growth

The code is ready. These steps need your own accounts, in this order.

## 1. Render settings

1. Check that `JWT_SECRET`, `GROQ_API_KEY` and `DATABASE_URL` are set. `JWT_SECRET` must be random and at least 32 characters.
2. Set up email with `EMAIL_SETUP.md`. Render's free plan blocks Gmail app passwords. Without email, nobody can reset a password. Sign up with a second address to check that the code arrives.
3. Your name and contact email are in `src/lib/site.js`. Set `NEXT_PUBLIC_CONTACT_EMAIL` only to show a different address.
4. Suspend the old service, `ielts-master.onrender.com`. It is a second copy of the site and competes with this one in search.
5. The free plan sleeps when nobody visits, so the first visitor waits. Use the paid plan before you spend effort on videos, or point an uptime monitor at `/api/health`.

## 2. Own domain and name

Buy a domain before you apply to AdSense, then set `NEXT_PUBLIC_CANONICAL_URL` on Render. Pick a name without "IELTS" first in it if you can: IELTS is a registered trade mark, and another business has used the name IELTS Master for years.

## 3. Search Console

1. Add the site at search.google.com/search-console and verify it. Put your token in `GOOGLE_SITE_VERIFICATION` if it differs from the one in the code.
2. Submit `sitemap.xml`.
3. Use URL Inspection to request indexing for the home page, the four skill pages and `/guides`.
4. Check the Pages report every week. New sites often wait weeks.

Every test now has its own address, title and text that Google can read. Old addresses redirect to the new ones.

## 4. AdSense

1. Check that the publisher ID in `/ads.txt` is yours.
2. AdSense, Sites, add the domain, request review. To verify, choose **Meta tag** or **ads.txt**, not the code snippet. Both are on the site already. The snippet only loads after a visitor accepts cookies.
3. AdSense, Privacy and messaging, publish the message for European regulations. Google requires it for visitors in the EEA, the UK and Switzerland. The site's own banner does not replace it.
4. After approval turn on Auto ads, and turn off full-screen ads. Then open Ads, Edit, Page exclusions:
   - **All pages under this section** for `/reading/`, `/listening/`, `/writing/`, `/speaking/` and `/mock-test/`.
   - **This page only** for `/login`, `/register`, `/account`, `/dashboard`, `/results`, `/forgot-password`, `/reset-password`, `/contact`, `/privacy`, `/terms`, `/cookies` and `/refund`.
   - Check that `/reading` itself still shows ads.
5. For fixed positions, create a display unit and set `NEXT_PUBLIC_ADSENSE_DEFAULT_SLOT`.

Never click your own ads or ask others to. Accounts are closed for it.

## 5. Visitors

- Post the videos on Reels, Shorts and TikTok. Put the link in the bio and pin a comment with it.
- Write one guide a week about a question people search for. Add it to `src/data/guides.js`.
- Answer questions in IELTS groups. Link only when a page answers the question.
- In Search Console, look for searches where you are in position 8 to 20 and improve those pages first.

## What you may say

True: free, 70 practice tests, no account for reading and listening, AI feedback with a free account, bands are estimates.

Do not say: official, examiner-level, guaranteed band, full-length mock, or any user number or review you cannot prove.
