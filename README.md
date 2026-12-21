# Arian Shirmohammadi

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
# previewWords: 25 # optional: show only this many words in post previews, followed by "..."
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
- If `description` is empty, post previews automatically show a short excerpt
  generated from the post's content.
- Add `previewWords: 25` (any number) to a post to show only that many words in
  post previews — the rest is replaced with `...`. This works for both a manual
  `description` and the auto-generated excerpt.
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

## Adding books to your library

The **Library** page (`/library/`) lists the books you've studied or are
reading, grouped into **Currently reading**, **Read**, and **Want to read**.

To add a book, create a `.md` file in [`src/content/books/`](src/content/books)
on GitHub (same **Add file** → **Create new file** flow as posts), for example
`atomic-habits.md`:

```md
---
title: "Atomic Habits"
author: "James Clear"
authorLink: "https://en.wikipedia.org/wiki/James_Clear" # optional: links the author to their Wikipedia page
status: "read" # "reading" | "read" | "want-to-read"
tags: ["habits", "productivity"] # optional: shown on the book and used for filtering/search
rating: 5 # optional, 1-5
finishedAt: 2026-12-01 # optional
cover: "https://example.com/cover.jpg" # optional: image URL or local path
link: "https://www.amazon.com/dp/0735211299" # optional: links the title to the book's Amazon page
---

A short note or review (optional).
```

For a book you are currently reading, use `status: "reading"` and optionally
`startedAt: 2026-12-10` instead of `rating` / `finishedAt`.

- Only `title`, `author`, and `status` are required.
- You can also use a local cover image: upload it to `src/content/books/`
  and set `cover: "./filename.jpg"`.
- `tags` is an optional list of labels (e.g. `["embedded", "software"]`). They
  appear as clickable pills on each book card, and the Library page has a search
  box (matches title, author, tags, and notes) plus tag filter buttons.
- Books in **Read** are sorted by `finishedAt` (newest first).
- A copy of the template is kept at `src/content/books/_template.md` (files
  starting with `_` are never published).

## Comments (Waline)

Post pages include a comment section powered by
[Waline](https://waline.js.org/). Comments are held for your approval before
they appear, and readers don't need a GitHub account — they just leave a name
(email is optional).

The blog is already wired up for Waline. You only need a free Waline server and
to paste its URL into `astro-paper.config.ts` → `comments.serverURL`.

### One-time setup (free)

1. Deploy the Waline server with the
   [Vercel template](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fwalinejs%2Fwaline%2Ftree%2Fmain%2Fexample):
   sign in with GitHub, pick a project name, and click **Create**.
2. In the new Vercel project, open **Storage** → **Create Database** → choose
   **Neon** and follow the prompts to create a free Postgres database.
3. Open the database in Neon, go to **SQL Editor**, paste the contents of
   [`waline.pgsql`](https://github.com/walinejs/waline/blob/main/assets/waline.pgsql),
   and run it to create the comment tables.
4. In Vercel, open **Settings → Environment Variables** and add:
   - `COMMENT_AUDIT` = `true` — every new comment waits for your approval.
   - `SITE_NAME` = `Arian Shirmohammadi` and `SITE_URL` =
     `https://arian-sm.github.io/my-pr-blog/` (optional but recommended).
5. Go to **Deployments** → latest deployment → **Redeploy** so the database and
   variables take effect.
6. Visit `https://<your-vercel-url>/ui/register` and register the admin
   account (the first registered user becomes the administrator). You approve
   or delete comments from `https://<your-vercel-url>/ui`.
7. Paste your server URL (for example `https://my-blog-comments.vercel.app`)
   into `astro-paper.config.ts` under `comments.serverURL`, commit, and push.

Until `comments.serverURL` is set, the comment section stays hidden.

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
