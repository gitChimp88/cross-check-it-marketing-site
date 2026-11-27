# Cross Check It website

Next.js landing page with a Markdown blog, built to deploy on Vercel.

## 1. Put it on Vercel (about 10 minutes)

1. Create a free GitHub account if you don't have one, then create a new empty repository (e.g. `cross-check-it`).
2. Upload the contents of this folder to that repository (on github.com: **Add file → Upload files**; don't upload `node_modules` or `.next`).
3. Go to vercel.com, sign in with GitHub, click **Add New → Project**, pick the repository and press **Deploy**. Vercel detects Next.js automatically.
4. You'll get a `*.vercel.app` URL. Check the site there before touching your domain.

## 2. Move your domain from Framer

1. In Vercel: **Project → Settings → Domains → Add** `www.cross-check-it.com` (and `cross-check-it.com`, redirecting to www).
2. Vercel shows the DNS records to set. At your domain registrar, replace the records currently pointing to Framer with Vercel's (usually an `A` record for the root and a `CNAME` for `www`).
3. Wait for DNS to update (minutes to a few hours). Keep Framer live until the new site loads on your domain, then unpublish Framer.

## 3. Before going live: things to fill in

- **Real links** in `lib/site.ts`: sign-up URL, Android app, Chrome Web Store. While a link is empty, its button shows "Coming soon" and isn't clickable; paste the URL and it becomes a normal link. Also add your contact email there (`contactEmail`), which the privacy page shows.
- **Waitlist storage**: signups are not stored until you set `WAITLIST_WEBHOOK_URL` (Vercel → Settings → Environment Variables). Point it at a Zapier/Make webhook, a Google Apps Script, or your email tool's webhook; it receives JSON with `firstName`, `lastName`, `email`, `createdAt`.
- **Privacy page** (`app/privacy/page.tsx`): a standard GDPR-style template. Have it reviewed against how you really handle data (which email tool you use, any analytics you add), then update it.
- **Logo and images**: the pixel mascot, phone mockup and source cards are rebuilt in code and the partner logos are text tiles. To use your exact artwork, put files in `public/` and swap them in `app/page.tsx` and `components/Logo.tsx`. The link preview image is `public/og.png`.
- The old site's canonical URL pointed to a `framer.app` address; this version points to your real domain.

## 4. Adding content later

- **New blog post**: add a file to `content/blog/`, e.g. `my-post.md`:

  ```
  ---
  title: My post title
  date: 2026-12-01
  description: One-line summary shown in the list.
  ---

  Post text in Markdown…
  ```

  Commit it to GitHub and Vercel republishes automatically.
- **New pages or layout changes**: ask Claude, sharing the file(s) you want changed.

## Local development (optional)

```
npm install
npm run dev
```
