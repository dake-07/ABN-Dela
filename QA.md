# Verification and launch status

## Construction and civil-engineering hero — 7 December 2026

The current hero shows exposed concrete building frames and tower cranes, using
a 6240 x 4160px photograph credited to Нурлан on Pexels. It replaces the previous
residential image. The image remains labelled illustrative, with responsive WebP
variants from 480px to 2400px and a 1600px fallback. Build/type checks pass with
zero errors, warnings or hints, and all 535 artifact references resolve. Browser
checks at 320, 390, 768, 1440 and 1920px confirm decoded images and no overflow;
the 1920px/2x test selects the 2400px image. Desktop and mobile crops were
visually reviewed and the exact photographer credit verified in the browser.
Evidence: `.qa/construction-hero/report.json` and matching hero captures.

## Residential hero — 7 December 2026

The homepage hero now uses a 5690 × 3793px residential property photograph from
Pexels, credited to Kyla Rose Rockola and labelled illustrative. Responsive WebP
variants run from 480px to 2400px, with a 1600px fallback. The source metadata,
licence and retrieval script are updated. Build/type checks pass without errors,
warnings or hints; all 535 artifact references resolve. Browser checks at 320,
390, 768, 1440 and 1920px verify successful image decoding and no overflow. The
1920px/2× test selects the 2400px variant. Desktop/mobile crops were visually
reviewed, and the credits page exposes the photographer and Pexels licence.
Evidence: `.qa/hero-refresh/report.json` and the matching hero captures.

## Projects rename — 7 December 2026

The collection is now Projects at `/projects/`. Navigation, homepage links,
credits and page metadata use the new name. `/portfolio/` redirects to Projects
and retains query strings and film fragments with JavaScript; the no-JavaScript
redirect also works. Build and all 534 artifact references pass. Targeted browser
checks at 320, 390, 901 and 1440px verify the label, canonical URL, 14 players,
homepage links, redirects and shared-film selection with no console errors or
overflow. Evidence: `.qa/projects-rename.json`.

## Portfolio update — 7 December 2026

- Production build: 13 static pages; type check has zero errors, warnings or hints.
- Artifact checks: all 534 local HTML/CSS/media/poster references resolve beneath
  the GitHub Pages project path.
- Media inspection: all 14 MP4s contain H.264 video without audio; MP4 indexes
  precede media data, durations match the originals within 0.15 seconds, and
  displayed file sizes match the prepared files. Evidence:
  `.qa/portfolio/media-check.json`.
- Dedicated browser QA: all 14 films decode and seek; only one plays at a time;
  closing a disclosure pauses it; film URLs open the matching entry; native
  disclosures, controls and file links work with JavaScript disabled.
- Initial page load requests zero MP4 files. Nothing plays automatically.
- Portfolio widths 320, 390, 768, 901, 1024 and 1440px have zero overflow and zero
  automated WCAG axe violations. Evidence: `.qa/portfolio/browser/report.json`.
- Final site-wide run: all 13 routes at 390, 768 and 1440px pass (39 route/width
  checks), with zero console errors, broken links or rendered images. The old
  Projects URL reaches Portfolio without the initial redirect icon request.
  Evidence: `.qa/portfolio/final-routes/report.json`.
- Desktop and mobile captures were visually reviewed; two still-frame choices
  were refined to show the actual staircase and joinery instead of blank walls.
- Design and fresh Web Interface Guidelines review covered labels, semantic
  controls, visual text alternatives, focus, touch targets, image dimensions,
  responsive layout, state URLs, fallbacks, on-demand media and hover feedback.
  The guideline source is
  [Vercel Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md).

The original recordings and duplicate root MP4 remain untouched and local.
Only the silent viewing copies and their real frame previews are published.
Source audio was omitted at the user's explicit choice. Individual project names,
clients, locations, contract scope and completion dates are not inferred from
the recordings. Physical-device and assistive-technology certification are not
claimed by these checks.

Verified on 2 December 2026 against the production build. A GitHub Actions
deployment workflow is configured for `dake-07/ABN-Dela`; the site retains its
noindex preview status while verified project content and remaining launch assets
are prepared.

## Letterhead update

The supplied PDF provides the logo, phone/WhatsApp, postal address and address
code. The user separately confirmed the exact email spelling. The shared header
and footer now use the extracted logo; the favicon uses its shield. Contact and
the footer expose the confirmed contact channels, and enquiry files include the
recipient address. Social profiles remain unpublished at the user's request.

The updated project-path build passes type checking and all 474 local artifact
references. Targeted contact checks at 320, 390, 768, 901, 1024 and 1440px confirm
loaded logos, no overflow, usable header sizing, the exact mailto recipient and
absence of Instagram/Facebook/TikTok links. Final captures and width evidence are
in `.qa/contact-refresh/`; the complete browser run is in `.qa/letterhead-update/`.

## GitHub Pages compatibility

- Root and `/ABN-Dela/` builds pass the strict type checker and static build.
- Each artifact passes checks for all 437 local HTML/CSS resource and link
  references across 12 generated pages.
- The project-path browser run covers all 12 routes at 390, 768 and 1440px,
  plus keyboard navigation, service selection, menus, the downloaded enquiry
  brief, reduced motion and the no-JavaScript fallback. Evidence is kept locally
  in `.qa/github-pages/`.
- Targeted checks confirm repository-prefixed canonical URLs, active navigation,
  loaded Archivo fonts and successful resource requests.
- The CI workflow repeats type checking, the static build and artifact path
  verification before uploading `dist/` to GitHub Pages.

## Results

| Check                                                  | Result                                                                                                                                                           | Evidence                                                |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Strict TypeScript and static production build          | Passed; zero errors, warnings or hints; 12 generated pages                                                                                                       | `npm run build`                                         |
| All routes at 390, 768 and 1440px                      | 36 passing route/width checks; expected 200 responses and real 404 for the unknown route                                                                         | `.qa/release/report.json`                               |
| Responsive overflow                                    | None at the 36 main checks; none on Home, Facility Management and Contact at 320, 1024 and 1920px                                                                | `.qa/release/additional-widths.json`                    |
| Automated WCAG accessibility                           | Zero axe violations at all 36 main route/width checks                                                                                                            | `.qa/release/report.json`                               |
| Console errors, broken rendered images and local links | None                                                                                                                                                             | `.qa/release/report.json`                               |
| Keyboard and navigation                                | Skip link focuses main; selector supports click, arrows and Home; desktop and mobile menus close with Escape                                                     | `.qa/release/report.json`                               |
| Enquiry behaviour                                      | Invalid fields blocked; service query preselected; an actual text file with the entered content downloads; confirmation receives focus and says nothing was sent | `.qa/release/enquiry-ready.png` and `report.json`       |
| No-JavaScript fallback                                 | Navigation and blank enquiry template remain available                                                                                                           | `.qa/release/report.json`                               |
| Reduced motion                                         | Complete visible headings and zero transition duration                                                                                                           | `.qa/release/home-reduced-motion.png` and `report.json` |
| Content/metadata audit                                 | Zero FAIL, 23 reviewed WARN                                                                                                                                      | `.qa/release/audit.txt`                                 |
| Mobile loading lab sample                              | LCP 1,820ms; CLS 0.03878                                                                                                                                         | `.qa/release/performance.json`                          |
| Estimated heaviest page                                | Home, approximately 414KB                                                                                                                                        | `.qa/release/audit.txt`                                 |

The lab sample uses headless Microsoft Edge at 390×844, four-times CPU slowdown,
150ms latency and 1.6Mbps download on the local production server. It is a lab
sample, not field performance. The audit's separate JavaScript figure rounds to
zero; small Astro-inlined interaction scripts remain part of the HTML.

## Visual review

The independent Awwwards-style estimate is **6.88/10**. The largest remaining
limits are approved company identity and photography, verified project stories,
and an official enquiry destination. This is an independent estimate, not an
official award result.

A final tablet refinement moved the maintenance introduction above its scope
grid. The targeted desktop, tablet and phone checks in
`.qa/release/final-care-check.json` pass with zero overflow and zero axe violations;
the reviewer confirmed that the cramped tablet columns are resolved. The review
covers 34 full-page/state captures plus these three final viewport captures.

The final captures cover each page on desktop and phone, representative tablet
layouts, the menu, service selection, keyboard focus, a button hover pair, the
enquiry completion state and reduced motion. Independent reviewers used only
screenshots and reports. The current release review is
[the evidence-only critique](.qa/release/critic.md).

Earlier full-page captures exposed an Edge capture artifact: responsive images
were visible in the live viewport but omitted during the tool's transient resize.
The QA script now renders explicitly at document height before capturing. The
release images were inspected after that correction. This changes the capture
method, not the website's DOM, styles or image content.

This verification covers Edge automation and visual inspection. It does not claim
physical-device, screen-reader, cross-browser or field-performance certification.
Scroll FPS and exhaustive per-target hover measurements were not collected.

## Launch dependencies

Pages now supplies production canonical URLs. Approved artwork and a sitemap
remain launch work. The supplied letterhead logo and shield favicon are in use.
`robots.txt` and page metadata exclude this development site from indexing.

The project has no invented project records, company photographs, official
contacts, client logos, certifications, testimonials, company history or leadership
profiles. All stock photography is marked illustrative and credited.

The supplied letterhead now provides phone/WhatsApp, postal address and address
code. The user confirmed the email spelling; social profiles are on hold at the
user's request pending owner confirmation. The enquiry
form prepares a local file and does not deliver a message. Real delivery requires
a configured destination/backend, server-side validation, spam protection, and
verified success/error handling. Only show a sent confirmation after a real
submission is accepted. Keep credentials out of browser code.

The complete asset and business-information checklist, local commands and static
deployment steps are in [README.md](README.md). Once the real assets and launch
configuration are in place, `/jury <url>` can provide a fresh evidence-based score.
