# Google Search Console + Bing Webmaster Tools: setup for coveivf.life

Time needed: about 20 minutes. Do this once. Only you can do it, because it needs your Google account and your domain DNS.

## 1. Google Search Console: verify the domain

1. Open https://search.google.com/search-console and sign in with the Google account you want to own the site.
2. Click **Add property** and choose **Domain** (the left box, not "URL prefix").
3. Type `coveivf.life` (no `www`, no `https`) and click **Continue**.
4. Google shows a TXT record like `google-site-verification=abc123…`. Click **Copy**.
5. Add it to DNS:
   - If the domain's DNS is managed by Vercel: go to https://vercel.com/dashboard → **Domains** → `coveivf.life` → **DNS Records** → **Add**. Type: `TXT`. Name: leave empty (or `@`). Value: paste the record. Save.
   - If the DNS is at your registrar (Namecheap, GoDaddy, Cloudflare…): add the same TXT record on the root domain there.
6. Back in Search Console, click **Verify**. If it fails, wait 10–30 minutes and click **Verify** again. DNS can be slow.

Note: `public/66eb4bce147bf3b112ffd3fcfb73e457.txt` is already in the site. That is a verification file for another service (likely IndexNow/Bing). Leave it there.

## 2. Submit the sitemap

1. In Search Console, left menu → **Sitemaps**.
2. Under "Add a new sitemap", type `https://www.coveivf.life/sitemap.xml` and click **Submit**.
3. Status should become **Success** within a day. Check back: "Discovered pages" should be 50+ (5 languages × marketing pages, the calculators, the new landing pages and the blog posts).

## 3. Request indexing for the most important pages

Search Console → paste each URL into the search bar at the top → wait for the check → click **Request indexing**. Google limits this to roughly 10–12 requests a day, so do the first group on day 1 and the rest on day 2.

Day 1:
- https://www.coveivf.life/
- https://www.coveivf.life/ivf-medication-tracker
- https://www.coveivf.life/trigger-shot-reminder
- https://www.coveivf.life/pio-injection-site-tracker
- https://www.coveivf.life/ivf-stims-calendar
- https://www.coveivf.life/two-week-wait
- https://www.coveivf.life/egg-freezing-tracker
- https://www.coveivf.life/frozen-embryo-transfer
- https://www.coveivf.life/uk
- https://www.coveivf.life/features

Day 2:
- https://www.coveivf.life/faq
- https://www.coveivf.life/blog
- https://www.coveivf.life/days-past-embryo-transfer-calculator
- https://www.coveivf.life/ivf-medication-cost-calculator
- https://www.coveivf.life/blog/what-to-do-if-you-miss-an-ivf-injection

If a URL says **"URL is not on Google"** that is expected for new pages. Request indexing anyway.

## 4. Bing Webmaster Tools (also feeds ChatGPT search, Copilot and DuckDuckGo)

1. Open https://www.bing.com/webmasters and sign in.
2. Choose **Import from Google Search Console** and approve. This copies the verified site and the sitemap. It's the fastest route.
3. If import isn't offered: **Add site** → `https://www.coveivf.life` → verify with the DNS TXT/CNAME option Bing shows (add it in DNS the same way as step 1.5).
4. Left menu → **Sitemaps** → submit `https://www.coveivf.life/sitemap.xml` (skip if it was imported).
5. Left menu → **URL Submission** → paste the Day 1 list above → **Submit**.

## 5. What to check after 7 days

- Search Console → **Pages**: how many are "Indexed" vs "Not indexed". Send me the reasons listed under "Why pages aren't indexed".
- Search Console → **Enhancements**: FAQ, Breadcrumbs, Software App. Any errors there are schema problems I can fix.
- Search Console → **Performance**: the queries you appear for. Send a screenshot and I'll write pages for the queries that show up.
- Test the rich results yourself: https://search.google.com/test/rich-results → paste `https://www.coveivf.life/` and one landing page.
