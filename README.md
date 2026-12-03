# Birce Dervishaliaj: portfolio

Bilingual (English / Albanian) static site built with Vite, React, TypeScript, Tailwind CSS,
react-router and react-i18next.

## Run locally

Needs Node.js 22.22 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check and build into dist/
npm run preview   # serve the build
npm run lint      # ESLint and Prettier check
npm run format    # apply Prettier
```

## Add or update a CV or certificate

1. Put the PDF in `public/files/`.
2. For a new document, add an entry to `src/content/documents.ts`. `kind: 'cv'` also shows it
   in the hero. To replace a file, keep the same file name and no code changes are needed.
3. Restart `npm run dev`, because the file list is read at startup.

A listed file that is not in `public/files/` gets no button.
For a new certificate, also add it to `education` in `src/content/experience.ts` (set `file` to
show the download on its card).

Everything in `public/files/` is public once deployed. Check each PDF for details you do not want
online. PDFs in the project root are ignored by git; only `public/files/` is published.

## Add a project

In `src/content/projects.ts`, replace a `template(1)` line with a full entry (copy an existing one).
Template entries are not shown on the site.

- `slug` becomes the address `/projects/<slug>` and must be unique.
- Every text needs both `en` and `sq`.
- `problem`, `role` and `results` are optional. A missing one hides its heading.
- The first of `screenshots` is the card image (16:10, e.g. 800×500 WebP, in `public/images/`).
- `liveUrl` and `repoUrl`: leave out if there is none, use `null` for "Not public".
- `stack` values become the filter buttons.

## Edit text

- Interface text (menu, buttons, form): `src/i18n/en.json` and `src/i18n/sq.json`.
- Content: `src/content/` (`profile`, `experience`, `skills`, `projects`, `documents`).
- Albanian text about Birce uses masculine forms ("Zhvillues", "I diplomuar").
- `index.html` and `en.json` both hold the English title and description. Change both.
- "3 years" is written by hand in `profile.ts`. Update it over time.
- The social preview image is `public/og.png` (1200×630).

## Design

Colours, fonts and shadows are CSS variables at the top of `src/index.css`. Shared styles (`.btn`,
`.panel`, `.card`, `.chip`) are below them. The hero photo is `public/photo.webp` (720×900), a
resized copy of your original. Replace it with the same name and shape.

## Deploy

Set these where you build (see `.env.example`):

| Variable                  | Purpose                                                   |
| ------------------------- | --------------------------------------------------------- |
| `VITE_FORMSPREE_ENDPOINT` | Contact form endpoint. Empty uses the visitor's email app |
| `SITE_URL`                | Public address, for the sitemap and social previews       |
| `BASE_PATH`               | Only for hosting under a sub-path                         |

**Vercel.** Import the GitHub repository. Vercel detects Vite and needs no extra settings.
Set `SITE_URL` if you use a custom domain.

**GitHub Pages.** Push to `main`, then in the repository choose Settings → Pages → Source →
GitHub Actions. `.github/workflows/deploy.yml` fills in `SITE_URL` and `BASE_PATH`. Add
`VITE_FORMSPREE_ENDPOINT` as a repository variable if you use Formspree. If the first run happened
before Pages was enabled, run the workflow again.

## Remaining TODOs

- [ ] Rent a Stroller: the problem it solves, key results, repository link if public
- [ ] Property Management Platform: the problem it solves, key results
- [ ] This portfolio: the problem, your role, repository and live links
- [ ] More projects, if any
- [ ] `VITE_FORMSPREE_ENDPOINT` (optional)
- [ ] `SITE_URL` (not needed for GitHub Pages or a default Vercel address)
- [ ] Check the LinkedIn address: it reads `bircedevishaliaj`, without the "r" in "dervishaliaj"
- [ ] Check the Albanian text
- [ ] Move `public/files/BirceProfilePicture.png` (2 MB, unused by the site) elsewhere if you do not
      want it published
