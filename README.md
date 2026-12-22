# cypherbox.io

The Cypher Box website. It is a static site built with [Astro](https://astro.build): every page is a plain file in this repository, so changes are reviewed in pull requests and the history shows who changed what.

## Where things live

| What | Where |
| --- | --- |
| Articles, tutorials, announcements | `src/content/posts/en/<slug>/index.md` (pictures next to it in `images/`) |
| Arabic versions of posts | `src/content/posts/ar/<slug>/index.md` |
| FAQ, one question per file | `src/content/faq/en/` and `src/content/faq/ar/` |
| Home page words (English and Arabic) | `src/data/home.ts` |
| Links (stores, GitHub, socials, video) | `src/data/site.ts` |
| Menu and footer words | `src/i18n.ts` |
| Terms of Service & Privacy Policy | `src/content/pages/en/tospp.md` |
| Colours, fonts, layout | `src/styles/global.css` |
| Security headers | `public/_headers` |
| Old addresses that moved | `public/_redirects` |

A post is served at `/<slug>/` (Arabic: `/ar/<slug>/`), the same addresses WordPress used.

## Add a post

Make a folder `src/content/posts/en/<slug>/` with an `index.md`:

```md
---
title: "Cypher Box 0.1.17 is out"
description: "One or two sentences for search results and link previews, under 160 characters."
date: 2027-01-15
kind: announcement   # announcement, tutorial or article
cover: "./images/cover.png"
coverAlt: "What the cover shows"
tags: ["release"]
draft: true          # remove when it is ready to go live
---

The text, in Markdown. Pictures go in `images/` next to this file:

![What the picture shows](./images/screen-1.png)
```

The build checks these fields and stops with a clear message if one is missing or wrong. Pictures are resized and converted to WebP automatically. Drafts show on the local preview only.

## Add a FAQ entry

Add `src/content/faq/en/<number>-<name>.md` (and the Arabic one in `faq/ar/`):

```md
---
question: "How do I recover my Hot Vault?"
order: 12
---

The answer, in Markdown.
```

`order` sets the position in the list.

## Run it on your computer

```bash
npm ci
npm run dev        # live preview at http://localhost:4321
npm run build      # the finished site, in dist/
npm run serve      # dist/ with the real security headers, at http://127.0.0.1:4322
npx wrangler dev   # dist/ on Cloudflare's own runtime, exactly as it is served live, at http://127.0.0.1:8787
npm run check      # after a build: nothing the security policy would block, no dashes or Eastern Arabic digits
```

Astro 7.4.1 is pinned because this machine has Node 22.23.3; newer Astro releases need Node 22.23.4 or later.

## Publishing

The site runs on Cloudflare Workers as static files. Cloudflare's Workers Builds watches this repository and builds it:

- Build command `npm run build`, deploy command `npx wrangler deploy`. The settings are in `wrangler.jsonc`, and the Node version comes from `.node-version`.
- `wrangler` is pinned to an exact version in `package.json`, so every deploy uses the same tool.
- Every pull request gets its own preview address on workers.dev, so a change can be checked before it goes live. Search engines are told not to list workers.dev addresses (`public/_headers`).
- Merging into `main` publishes the site.
- Videos in `public/media/` go through one small Worker, `worker/media.js`, which answers byte-range requests: Cloudflare's static assets always send a whole file, and Safari on iPhone and iPad won't play a video without ranges. It runs only for `/media/*`, and reads the file sizes from `worker/media-sizes.json`, which `npm run build` writes. Keep each video under Cloudflare's 25 MiB limit for one file.

`main` only changes through pull requests. Each one needs an approving review from a code owner (`.github/CODEOWNERS`) and three passing checks from `.github/workflows/pr-checks.yml`: `build` (the site builds and `npm run check` passes), `dependency-review` (no new dependency with a known serious vulnerability) and `gitleaks` (no secrets in the new commits).

The domain's DNS has to point at Cloudflare before the switch. Copy the existing records first (Titan email MX, SPF and DKIM, and `notifications.cypherbox.io`) so email and app notifications keep working.

## Security

`public/_headers` sets a strict Content-Security-Policy: pages may only load files from this site, plus the YouTube player after a visitor presses play. That is why the site has no analytics, no third-party fonts and no inline scripts or styles. If something new needs another site, add it to the policy on purpose, and check it with `npm run build && npm run serve`.
