# Vineet Parikh · Portfolio

Live site: https://vineet1100.github.io

Math + Business at the University of Waterloo. Experience, projects and skills in data, security and finance.

## Built with TypeScript

| Path | What it is |
| --- | --- |
| `src/data.ts` | All site content (jobs, projects, skills), typed with interfaces |
| `src/main.ts` | Page logic: router, animations, market background, filters |
| `dist/` | Compiled JavaScript that GitHub Pages serves (commit it after building) |
| `index.html`, `styles.css` | Markup and styles |
| `scamguard/` | Live ScamGuard demos: `voice.html` (mic) and `index.html` (scripted calls) |

```bash
npm install
npm run build      # compile src/ to dist/
npm run watch      # rebuild on every save
```

To change what the site says, edit `src/data.ts`, run `npm run build`, and push.
