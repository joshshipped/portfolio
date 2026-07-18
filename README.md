# @josh.shipped — Portfolio

One-page portfolio for the Instagram channel [@josh.shipped](https://www.instagram.com/josh.shipped/). Built with Vite, React 19, TypeScript, Tailwind CSS 4 and Framer Motion.

## Commands

```bash
npm run dev       # dev server
npm run build     # production build → dist/
npm run preview   # serve the production build
npm run lint      # oxlint
```

## Content lives in src/data/

- `projects.ts` — project cards (name, description, tags, screenshot, `reelUrl`, optional `demoUrl`). Add new projects here; drop the screenshot into `public/screenshots/`.
- `socials.ts` — contact links. **TODO: GitHub, TikTok, YouTube and email are placeholders** (`href: null`, shown as "soon"). Fill in the real URLs.
- `skills.ts` — the stack list.

## Notes

- Fonts are self-hosted (`@fontsource-variable`), no external requests.
- The build is hosting-agnostic (no base path) — deploys as-is to Vercel, Netlify or GitHub Pages (add `base` in `vite.config.ts` for project pages).
- All animations respect `prefers-reduced-motion`.
