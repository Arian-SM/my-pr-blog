# Arian's Blog

My personal blog, built with [Astro](https://astro.build/) and the
[AstroPaper](https://github.com/satnaing/astro-paper) theme. It is a static
site that GitHub builds and publishes automatically — no server needed.

**Live site:** https://arian-sm.github.io/my-pr-blog/

## One-time setup: turn on GitHub Pages

Do this once, before (or right after) pushing these changes:

1. Open the repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to the `main` branch (or open the **Actions** tab, select
   **Deploy to GitHub Pages** and click **Run workflow**).

That's it. The `Deploy to GitHub Pages` workflow builds the site and publishes
it to `https://arian-sm.github.io/my-pr-blog/` every time `main` changes.

## Writing a new post (no coding needed)

You can write directly on GitHub:

1. Go to [`src/content/posts`](src/content/posts) in the repository.
2. Click **Add file** → **Create new file**.
3. Give it a name ending in `.md`, for example `my-new-post.md`.
4. Copy the template below, fill it in, and write your post in Markdown.
5. Click **Commit changes**. Your post goes live in a minute or two.

```md
---
title: "My new post"
description: "A short one-line summary shown on the home page and in search results."
pubDatetime: 2026-12-20T10:00:00Z
tags:
  - personal
---

Write your post here using Markdown.

## A heading

You can add paragraphs, **bold text**, lists, links, images, code blocks and quotes.
```

A copy of this template is also kept at `src/content/posts/_template.md` (files
starting with `_` are never published).

### Good to know

- Only `title`, `description` and `pubDatetime` are required.
- `tags` is optional; add as many as you like.
- Add `draft: true` to keep a post hidden. Remove it (or set it to `false`)
  when you are ready to publish.
- Add `featured: true` to show a post in the **Featured** section on the home
  page.
- If `pubDatetime` is a future date, the post stays hidden until that day.
- Write section headings with `##` (not `#`); the post title is already the
  main heading.
- Files in `src/content/posts/` become URLs based on their filename:
  `my-new-post.md` → `/posts/my-new-post/`.

## Changing site details

Everything personal lives in one file:
[`astro-paper.config.ts`](astro-paper.config.ts).

- `site.title`, `site.description`, `site.author` — your blog's name, tagline
  and name.
- `site.url` — your live address. If you rename the repository or connect a
  custom domain, update this one line; the base path adjusts automatically.
- `socials` — the links shown in the header and footer (GitHub is already set;
  add `x`, `linkedin` or `mail` entries when you want them).
- `features.editPost.url` — powers the "Edit page" link under each post.
- `site.timezone` — used to decide when scheduled posts become visible.

Your About page is a normal Markdown file:
[`src/content/pages/about.md`](src/content/pages/about.md).

## Optional: preview locally

Only needed if you want to see the site on your computer before publishing.
Requires [Node.js](https://nodejs.org/) 22.23.4+ and
[pnpm](https://pnpm.io/) 11.

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # production build into dist/
```

## Credits

Built on the [AstroPaper](https://github.com/satnaing/astro-paper) theme by
[Sat Naing](https://satnaing.dev) (MIT License).
