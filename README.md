# sadiulchyon.github.io

Personal site of Md Sadiul Alam Chyon, built with [Astro](https://astro.build).

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Where to edit

| What | File |
| --- | --- |
| Name, tagline, links, nav | `src/data/site.ts` |
| Publications | `src/data/publications.ts` |
| News on Home | `src/data/news.ts` |
| Dissertation chapters | `src/data/dissertation.ts` |
| Memories (photos in `public/images/memories/`) | `src/data/memories.json` |
| Research project pages | `src/content/research/*.md` |
| Colors, fonts, spacing | `src/styles/global.css` |
| CV PDF (linked from the CV button) | `public/files/` and `cv` in `src/data/site.ts` |

Keyboard: `H` `R` `B` `M` `C` jump between pages, `T` toggles light/dark.

## Deploy

Every push to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to the `gh-pages` branch that GitHub Pages serves.
The old Jekyll (al-folio) site is preserved on the `jekyll-archive` branch.
