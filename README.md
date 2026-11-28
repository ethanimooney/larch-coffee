# larch coffee

A personal coffee journal and knowledge site built with [Astro](https://astro.build) and [Tailwind CSS v4](https://tailwindcss.com).

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Installs dependencies |
| `npm run dev` | Starts local dev server |
| `npm run build` | Builds the static production site to `./dist/` |
| `npm run preview` | Previews the production build locally |

## Adding a New Post

Create a new Markdown file in `src/content/posts/` with frontmatter:

```markdown
---
title: "Post Title"
date: 2026-11-27
category: "roaster-spotlight" # "roaster-spotlight" | "brew-guide" | "journal"
roaster: "Roaster Name"
location: "City, State"
tastingNotes: ["Chocolate", "Citrus"]
summary: "Short summary shown on the homepage."
---

Your coffee notes here...
```

## Deployment

Connected to **Vercel** (`larch-coffee`) with `www.larch.coffee` and `larch.coffee`. Pushing to `main` automatically builds and deploys to production.
