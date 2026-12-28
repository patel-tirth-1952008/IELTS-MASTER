# IELTS Master — AdSense, Indexing & Growth action plan

This explains **what I fixed in the code** and **what you must do in your Google accounts**
to get indexed, approved for AdSense, and start earning. Code alone can’t finish this —
the last steps need your logins.

---

## ✅ What was fixed in the code (this branch)

**SEO / indexing**
- The homepage and every public page now output a real `<title>`, meta description and
  **canonical URL** (before, the homepage, privacy, terms, cookies, refund and about pages
  had *no* title or description — bad for Google and a common AdSense rejection reason).
- Added `metadataBase`, so Open Graph / Twitter preview images and canonicals resolve to your
  real domain instead of `localhost` (they were broken for social sharing).
- One clean `robots.txt` and one `sitemap.xml` (there were duplicate, conflicting versions).
  `robots.txt` now explicitly allows Google’s `Mediapartners-Google` (AdSense) crawler.
- Homepage now ships **JSON-LD structured data** (Organization + WebSite + Course + FAQ) for
  rich results. Removed a **fake “4.8 / 1264 ratings”** rating block — that violates Google’s
  structured-data policy and can trigger a manual penalty.
- All site URLs now come from one place and honour either `NEXT_PUBLIC_SITE_URL` or
  `NEXT_PUBLIC_APP_URL`.

**Trust / compliance (AdSense cares about these)**
- The **cookie-consent banner now actually appears** (it was built but never mounted).
- Privacy, Terms, Cookie and Refund pages are real, indexable pages with titles.
- Skip-to-content link, back-to-top button and a working **dark-mode toggle** are now live
  (they existed in the code but were never shown) — better UX = easier approval.

**Ads**
- `AdBanner` no longer ships **empty ad units** (every one was missing its slot ID, so no ad
  could ever show). It now renders a unit only when a real slot ID is set, and otherwise lets
  **Auto ads** handle placement. See “Turn on ads” below.

---

## 🔴 What YOU must do (needs your Google logins)

### 0. Your canonical URL is now fixed in code
Your real site is **`https://ielts-master-5fzm.onrender.com`**. Canonicals, sitemap, robots,
OG tags and email links are hard-pinned to it in `src/lib/site.js`, so Google always indexes
the live build (your Render `NEXT_PUBLIC_SITE_URL` env var pointed at a *different, older*
deployment — it is intentionally ignored now).

- **Submit THIS URL** everywhere below: `https://ielts-master-5fzm.onrender.com`.
- **Delete / suspend the old service** `ielts-master.onrender.com` in your Render dashboard.
  It serves a stale copy with no SEO and competes with your real site for search. (Only you can
  do this — it's in your Render account.)
- **Custom domain later?** A `.com` (not `*.onrender.com`) helps AdSense approval and trust.
  When you have one, either set `NEXT_PUBLIC_CANONICAL_URL=https://your-domain.com` on Render,
  or change the `CANONICAL_URL` constant in `src/lib/site.js`.

### 2. Google Search Console (indexing)
1. Go to **search.google.com/search-console** → add your property (URL prefix = your domain).
2. Verification: the site already outputs your `google-site-verification` meta tag
   (`MGTNh3RLDusTlD2XXoud3mJmXTXN6typSTfEnOuxOXE`). If that’s *your* token, verification will
   pass. If it isn’t yours, replace it in `src/app/layout.js` → `metadata.verification.google`
   with the token Search Console gives you.
3. **Submit your sitemap:** Sitemaps → enter `sitemap.xml` → Submit.
4. Use **URL Inspection** on your homepage → “Request indexing”. Repeat for `/practice`,
   `/about`, each skill page and both `/guides/*` pages.
5. Check **Pages** report after a few days for “Indexed” vs errors.

### 3. Google AdSense (approval)
1. **ads.txt** is already served at `/ads.txt` with your publisher ID — good.
2. The AdSense loader + `google-adsense-account` meta are already in place for
   `ca-pub-1383528877741193`. If that’s *your* publisher ID, you’re set; if not, change it in
   `src/app/layout.js`, `src/app/ads.txt/route.js` and `src/components/AdBanner.js`.
3. In AdSense → **Sites** → add your domain → request review.
4. Before applying, make sure:
   - Site is live on your final domain (not a preview URL).
   - Privacy policy, Terms, Cookies, Refund and Contact pages are reachable from the footer ✅.
   - There’s enough **original content** — you have lots (tests, guides, FAQ) ✅. Keep adding.
   - No “coming soon” / broken pages.
5. Approval usually takes a few days to ~2 weeks. Don’t spam re-applies.

### 4. Turn on ads (after approval)
**Easiest — Auto ads (recommended for you):**
- AdSense → **Ads → By site → Auto ads → On**. Google places ads automatically.
  No code change needed; the loader is already in your layout, and empty manual units were
  removed so nothing conflicts.

**Optional — manual placements (more control, more money per view):**
- AdSense → **Ads → By ad unit** → create a Display unit → copy its **slot ID**.
- Either set one default for every `<AdBanner />`:
  ```
  NEXT_PUBLIC_ADSENSE_DEFAULT_SLOT = 1234567890
  ```
  or pass per-placement: `<AdBanner dataAdSlot="1234567890" />`.

### 5. Analytics
- Google Analytics is already wired (`G-EBVQCSVX20`). If that’s your property, you’ll see
  traffic in GA4. If not, replace the ID in `src/app/layout.js`.

---

## 📈 Getting visitors (so the ads actually earn)
AdSense pays per 1,000 views, so traffic is everything. Your plan:
1. **SEO (free, compounding):** You now rank-ready. Publish 1–2 new guide pages/week under
   `/guides/*` targeting real searches: “IELTS band score chart”, “IELTS writing task 1
   samples”, “IELTS speaking part 2 topics 2026”, “IELTS listening tips”. Long, genuinely
   useful pages win.
2. **Short-form video (fastest):** See **`PROMO_VIDEO_SCRIPTS.md`** — 6 ready-to-record Reels/
   TikTok/Shorts scripts using your real site. Post 4–7×/week, link in bio to the homepage.
3. **Communities:** Answer IELTS questions on Reddit (r/IELTS), Quora and Facebook IELTS
   groups; link only when genuinely helpful.
4. **Consistency beats everything** — same CTA, post daily, reply to comments fast.

---

## ⚠️ Honesty notes (protect your account)
- Keep the “AI band is a practice estimate, not an official examiner score” wording. Don’t let
  marketing claim it’s an official IELTS score — false claims risk AdSense and user trust.
- Don’t add fake reviews, fake student counts or fake ratings anywhere (the fake structured-data
  rating was removed for this reason). Real content + real traffic is the durable path.
