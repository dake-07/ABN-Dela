# ABN Dela Fortress Ltd

A responsive corporate website scaffolded with Astro. The
creative direction is **Built with purpose. Managed with care.** It connects the
company's construction, civil engineering and facility management capabilities
through the life of a place. Purple, teal and navy remain the brand foundation.

See [DESIGN.md](DESIGN.md) for the reference research, concept alternatives,
design system, composition decisions and research limitations.

## Run locally

```sh
npm ci
npm run dev
```

The development server normally runs at http://localhost:4321.
Dependencies are already installed in this workspace. Use `npm ci` for a fresh
checkout. No Git repository or existing application was present at initial
inspection.

```sh
npm run check
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Build runs Astro's type checker before generating static files in `dist/`.
`npm run format` formats source and documentation. For browser QA, keep the
production preview running in a separate terminal and run `npm run qa`.

## Architecture

- Astro static output with file-based routing and strict TypeScript.
- Plain CSS, centrally defined design tokens and a self-hosted Archivo font.
- Shared header, footer, buttons, photography, process and closing CTA components.
- Small browser scripts for navigation, service tabs and enquiry preparation.
- No UI framework, smooth-scroll library, animation engine or runtime font CDN.
- npm lockfile for reproducible installs; development-only Playwright, axe and
  Prettier tooling.

Astro 7.4.14 requires Node 22.23.4 or newer. The system runtime found during setup
was 22.20.0. The pinned project-local Node 22.23.4 dependency lets npm scripts use
a supported runtime without changing the global installation. Initial installation
under the older system runtime can emit engine warnings. Installation scripts
must be enabled for the local Node executable. `.nvmrc` records the same version.
TypeScript 5.9 matches the Astro checker's supported versions.

## Pages

| Route                           | Content                                                                                                     |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `/`                             | Company positioning, interactive core-service explorer, promises, supporting divisions and delivery process |
| `/about`                        | Company overview, vision, mission, values and audiences                                                     |
| `/services`                     | All five capabilities with a clear primary/supporting hierarchy                                             |
| `/services/facility-management` | Property care, upkeep scope and maintenance approach                                                        |
| `/services/civil-engineering`   | Roads, drainage, groundworks, infrastructure and supervision                                                |
| `/services/construction`        | Residential, commercial, institutional and refurbishment work                                               |
| `/services/agriculture`         | Poultry, livestock, crops, farm management and inputs                                                       |
| `/services/general-supplies`    | Product categories and specification-based enquiry guidance                                                 |
| `/projects`                     | 14 company films, a featured walkthrough, exterior/interior collections and visual descriptions             |
| `/portfolio`                    | Redirect to Projects, preserving the former Portfolio URL                                                   |
| `/contact`                      | Validated, local enquiry-file preparation and blank template download                                       |
| `/credits`                      | Photography licences, sources and development notices                                                       |
| `/404.html`                     | Designed not-found page                                                                                     |

## Content and assets

- `src/data/company.ts`: identity, service scopes, process and values.
- `src/data/assets.ts`: replaceable image mapping, alt text and source credits.
- `src/data/projects.ts`: verified projects only; deliberately empty for now.
- `src/data/portfolio-entries.json`: film titles, source mapping, chapters and visual descriptions.
- `src/data/portfolio-media.json`: prepared file paths, dimensions, durations and sizes.
- `public/media/portfolio/`: the 14 silent MP4 viewing copies and their real frame posters.
- `src/styles/tokens.css`: proposed purple, teal, navy, neutral, type and spacing values.
- `src/styles/global.css`: shared components, page compositions and responsive rules.
- `public/fonts/`: local Archivo WOFF2 and its SIL Open Font License.
- `src/assets/fonts/`: the bundled Archivo font used by CSS and the preload.

The five photographs are real, licensed Unsplash/Pexels stock and explicitly identified
as illustrative, including a Ghanaian architecture photograph on About. They do not represent company projects, staff or equipment. The
company logo is cropped directly from the client-supplied letterhead in `m.pdf`.
The construction hero uses a 6240 x 4160px source photograph with responsive WebP
variants up to 2400px and a 1600px fallback; its source and photographer are
credited on the site. It is illustrative photography, not company project evidence.
`public/brand/` contains that raster lockup and a favicon cropped from its shield.
The source artwork is retained without redrawing; a vector original would improve
sharpness on high-density displays.

## Enquiries: current behaviour and integration

The supplied letterhead provides the official phone/WhatsApp number, postal
address, address code and company logo. These are held centrally in
`src/data/company.ts` and shown on Contact and in the footer. The user confirmed
`abndelafortresltd@gmail.com` as the exact email spelling. Instagram, Facebook and
TikTok links are deliberately unpublished at the user's request while the owner
confirms the profiles.
The form **does not send a message**. It validates name, email, service and message,
then creates an actual text download with the entered details. The confirmation
explicitly says nothing was sent. No data is stored or transmitted. The visitor
can share the file through the published contact channels. Without JavaScript,
a blank enquiry template and normal navigation remain available.

To enable automatic delivery, select a delivery backend/provider for the confirmed
company recipient. Replace the local download handler with that integration. It
must validate on the server, apply appropriate spam/rate controls, keep credentials
server-side, handle provider errors and announce success only after acceptance.
Add a suitable privacy notice when submission starts processing personal data.

## QA and research

- `scripts/research.mjs` and `scripts/research-detail.mjs`: reference captures.
- `scripts/qa.mjs`: all routes at desktop/tablet/mobile sizes, WCAG axe checks,
  overflow, broken images and local links, menus, keyboard tabs, enquiry validation
  and download contents, no-JavaScript fallback and reduced motion.
- `scripts/performance.mjs`: a throttled mobile lab measurement on the production
  preview. This is a local lab sample, not a field-performance guarantee.
- `.research/` and `.qa/`: ignored local capture/report artifacts.
- `QA.md`: final verification results and remaining launch requirements.
- `scripts/verify-pages.mjs`: checks generated HTML/CSS references against the
  deployment base and files in `dist/`; runs automatically before Pages uploads.
- `scripts/qa-portfolio.mjs`: all 14 films decoded and sought in Edge, on-demand
  loading, keyboard disclosure, shareable selection URLs, single playback,
  responsive axe/overflow checks, the Projects redirect and no-JavaScript access.

## Project films

The user supplied 14 recordings in the local `media/` folder as company work and
chose silent viewing copies. The originals and the duplicate MP4 at the workspace
root are left untouched and are not included in the publishing commit. The
prepared videos total approximately 81 MB versus 147 MB of source recordings.
Each copy keeps its framing and full running time, uses H.264 MP4 with its index
at the front for seeking, and has no audio stream. All video preloads are disabled
and playback starts only on user action. The disclosure list and native controls
also work without JavaScript. Optional JavaScript pauses other films, pauses a
closed entry and opens a shared film link.

The collection uses visible descriptions of the footage, with a longer visual
description for every film. Labels describe what is visible, not named project
contracts, clients, locations, completion dates or certifications. Original mixed
framing and any marks already present in the footage remain visible.

To add or replace a film, put its original in local `media/`, edit
`src/data/portfolio-entries.json`, then run the preparation command with an
installed FFmpeg executable that includes libx264:

```powershell
python scripts/prepare-portfolio.py --ffmpeg 'C:/path/to/ffmpeg.exe'
```

FFmpeg is a local media-preparation tool, not a site or CI dependency. Commit the
generated files in `public/media/portfolio/` and `src/data/portfolio-media.json`.
The normal build uses those committed outputs. Run `node scripts/qa-portfolio.mjs`
against the production preview, with `QA_ORIGIN` set when using a base path.

QA uses installed Microsoft Edge with Playwright. Other environments can change
the launch channel to an installed Chromium browser. No browser is downloaded by
the application. Full-page captures explicitly decode and visit images before
capture to avoid headless offscreen-paint omissions.

## GitHub Pages deployment

Repository: [dake-07/ABN-Dela](https://github.com/dake-07/ABN-Dela).
Configured Pages URL: [ABN Dela Fortress](https://dake-07.github.io/ABN-Dela/).

Repository: [dake-07/ABN-Dela](https://github.com/dake-07/ABN-Dela).
Configured Pages URL: https://dake-07.github.io/ABN-Dela/.

The workflow in `.github/workflows/deploy.yml` builds and publishes on pushes to
`main`, and can also be run manually in Actions. It runs `npm ci`, Astro's type
checker, the static build and an artifact path check before deployment. No
personal access token or application secret is needed in the workflow.

In the repository, choose **Settings → Pages → Source → GitHub Actions** before
the first deployment. Push the source to `main`; the workflow's deployment
environment reports the live URL. See the official
[Astro Pages guide](https://docs.astro.build/en/guides/deploy/github/).

The workflow obtains the origin and base path from GitHub Pages. Internal links,
navigation state, photos, styles, scripts, fonts and downloads support project
URLs such as `https://username.github.io/repository/`, account sites and custom
domains. `dist/404.html` supplies GitHub Pages' custom error page.

To reproduce a project-path build locally in PowerShell (replace the example):

```powershell
$env:PUBLIC_SITE_URL = 'https://username.github.io'
$env:PAGES_BASE_PATH = '/repository'
npm run build
npm run verify:pages
npm run preview -- --host 127.0.0.1 --port 4321
```

Open `http://127.0.0.1:4321/repository/`. In a second terminal, the existing
browser QA can target it with `$env:QA_ORIGIN = 'http://127.0.0.1:4321/repository'`
and `npm run qa`. To return to the default local root configuration, clear
`PUBLIC_SITE_URL` and `PAGES_BASE_PATH` from the terminal environment and rebuild.
Astro config reads these build settings from the process environment; Actions
sets them automatically.

Publication retains the current **noindex** preview status and local-only enquiry
download. GitHub Pages serves static files; sending enquiries needs a separate
delivery service.

## Before public launch

1. Supply the original transparent/vector logo and official colour specification,
   if available. The supplied letterhead logo and shield favicon are now in use.
2. Supply approved company photographs and verified project names, locations,
   service, descriptions, status and images. Never treat stock as project evidence.
3. Confirm social profile URLs with the owner before adding them; supply career
   email where applicable. Email, phone/WhatsApp, postal address and
   address code are published. The postal address is not presented as a visitor
   office location.
4. Supply approved Chairman/CEO biographies and portraits if leadership is to be
   shown. Those incomplete profiles are omitted.
5. Supply evidence/approval for any certifications, registrations, affiliations,
   client logos, testimonials or awards. None were invented.
6. Integrate and test enquiry delivery if the form should send messages.
7. Set the confirmed production origin as `PUBLIC_SITE_URL` (Pages sets it automatically),
   configure the host's 404 handling, add a sitemap and approved Open Graph image,
   then review canonical URLs and metadata.
8. Remove `noindex, nofollow` from `BaseLayout.astro` and update `robots.txt` only
   when the launch content is approved. Both currently exclude this development site.
9. Push approved changes to `main`; the GitHub Pages workflow builds and deploys
   `dist/` automatically.
