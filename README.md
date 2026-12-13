# Vineet Parikh · Portfolio

**Live site: https://vineetparikh.vercel.app** (also served at https://vineet1100.github.io)

I'm a Math and Business student at the University of Waterloo, and this is where I keep my work in data, security and finance in one place. The site is plain TypeScript with no framework. It has a live market-style background, project filters and two working demos of ScamGuard, my scam call detector.

## At a glance

| | |
|---|---|
| **Field** | Web development |
| **Languages** | TypeScript, HTML, CSS |
| **Tooling** | TypeScript compiler (`tsc`), npm |
| **Hosting** | Vercel, with a GitHub Pages mirror |

## How it's put together

| Path | What it is |
| --- | --- |
| `src/data.ts` | All site content (jobs, projects, skills), typed with interfaces |
| `src/main.ts` | Page logic: router, animations, market background, filters |
| `dist/` | Compiled JavaScript the live site serves (commit it after building) |
| `index.html`, `styles.css` | Markup and styles |
| `scamguard/` | Live ScamGuard demos: `voice.html` listens through your mic, `index.html` plays scripted calls |

## Running it locally

```bash
npm install
npm run build      # compile src/ to dist/
npm run watch      # rebuild on every save
```

To change what the site says, edit `src/data.ts`, run `npm run build`, and push.
