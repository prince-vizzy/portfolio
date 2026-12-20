# Victory Kanake — Portfolio

Personal portfolio site: data projects, app case studies and an online CV.

**Live:** https://vic-k.vercel.app/

## What is on the site

- **Data projects** with interactive dashboards: Titanic survival audit, an end-to-end
  social-media and mental-health pipeline, and a gender and heterosexual partners study.
- **App case studies** for Border Wallet, Enduata, Rental, Alita Flow, the M-Pesa Budget
  Tracker, Shii Ngapi and the Darts scorer. Each opens as a full-screen page with the problem,
  approach, features, key decisions and outcome.
- **CV**, as a page on the site and as downloadable PDFs.

A project can be linked directly with a hash, for example `/#rental`, `/#border-wallet`,
`/#enduata`, `/#alita-flow`, `/#titanic` or `/#cv`. The hash is cleared once the project opens.

## Stack

React 19, Vite, Tailwind CSS, GSAP, Motion, three.js (particle background), Chart.js.
Deployed on Vercel (`vercel.json`) or Netlify (`netlify.toml`).

## Run locally

```sh
npm ci
npm run dev        # http://localhost:5173/portfolio/  (the base path is /portfolio/ unless built on Vercel)
npm run build      # production build into dist/
npm run preview    # serve the build
```

## Where things are

| Path | What |
| --- | --- |
| `src/App.jsx` | The page: hero, skills, project cards, overlays |
| `src/appDocs.js` | The app case-study content (edit this to change an app's write-up) |
| `src/AppModal.jsx` | The case-study page |
| `src/CVPage.jsx`, `src/CVOverlay.jsx` | The online CV and the PDF viewer |
| `src/*Dashboard.jsx` | The interactive data dashboards |
| `public/` | Images, PDFs and the bundled darts and Shii Ngapi pages |

### Add or edit an app

1. Add an entry to `APP_DOCS` in `src/appDocs.js` (facts, then the sections) and put its id in `APP_ORDER`.
2. Put the card image in `public/` and set `cardImage`. Use `cardFit: 'contain'` and `cardBg` for logos.
3. Add `repo` only if the GitHub repository is public.

## Updating the CV

The source is `Victory_Kanake_CV.html`. Print it to PDF (Chrome: *Save as PDF*, margins none, headers
and footers off) and save it as `Victory_Kanake_CV.pdf` and `public/Victory_Kanake_CV.pdf`.
To append the reference letters with working links, run `python build_cv_with_embedded_references.py`
(needs `pypdf`). Keep `src/CVPage.jsx` in step with the HTML.
