# Under a Boddhi Tree

Personal blog built with [Astro](https://astro.build/) and deployed to GitHub Pages.

## Local Preview

Install dependencies (first time only) and start the local development server:

```bash
npm install
npm run dev
```

Then open <http://localhost:4321> in your browser.

To build the static site into `dist/` and preview the production build locally:

```bash
npm run build
npm run preview
```

## Adding a New Post

Create a Markdown file in `src/content/blog/` named `YYYY-MM-DD-my-slug.md`:

```markdown
---
title: "My New Post"
pubDate: "2026-12-02"
tags: ["rust", "notes"]
draft: false
---

Write your post in standard Markdown here.
```

The URL for `src/content/blog/2026-12-02-my-slug.md` will be `/posts/my-slug/`.

## Adding Images

Astro automatically optimizes local images used in Markdown posts.

**Option 1 — Shared images folder (`src/assets/images/`):**

1. Save your image to `src/assets/images/my-diagram.png`.
2. Reference it in your post with a relative path:

```markdown
![Diagram description](../../assets/images/my-diagram.png)
```

**Option 2 — Co-located post folder:**

1. Create a folder `src/content/blog/2026-12-02-my-post/` with `index.md` and `photo.png` side by side.
2. Reference the image right next to the post:

```markdown
![Photo description](./photo.png)
```

## Working with Drafts

Place work-in-progress posts in `src/content/blog/drafts/` with `draft: true` in the frontmatter. Drafts are excluded from the published site, tag pages, sitemap, and RSS feeds. When a draft is ready to publish, set `draft: false` and move it into `src/content/blog/`.

## Deploying to GitHub Pages

Pushes to `main` automatically build and deploy the site via `.github/workflows/deploy.yml`.

If this is your first deployment with the new setup, make sure GitHub Pages is configured to deploy from GitHub Actions:

1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
