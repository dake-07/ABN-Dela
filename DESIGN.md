# ABN Dela Fortress: design direction

## Brief and architecture

A Ghanaian multi-sector company serving corporate, institutional and individual
buyers. Lead with facility management, civil engineering and construction; retain
agriculture and general goods as supporting capabilities. The site's job is to
make the scope clear and help a prospective client prepare a relevant enquiry.
Astro static pages, strict TypeScript, npm and CSS tokens are retained.

No approved company logo, owned photography, verified projects, contact channels
or leadership assets were supplied. Do not replace these gaps with claims.

## Reference research

Reviewed live pages, rendered screenshots at 1440px and 390px, computed typography,
navigation, service pages and Turner's project index. Captures and raw observations
are in `.research/`; scripts in `scripts/research*.mjs` reproduce the inspection.
Observations describe the pages available during inspection, not a full audit.

| Reference                                                                                                 | Observations                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Principle adopted                                                                                                                                                               |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Minale + Mann](https://minaleandmann.com/)                                                               | A full-screen photograph carries the composition. Small Graphik metadata contrasts with a light, larger display heading. Architectural crops preserve lines and negative space. A fixed minimal header opens a dark full-screen menu. The same compact navigation exists on mobile, though the initial mobile capture remained at its loader. Long image-led chapters reduce visual clutter. Menu transitions are slow and restrained.                                                                                            | Trust the image and whitespace. Use calm typography and controlled crops, with visible desktop navigation and immediate content instead of reproducing its presentation system. |
| [Turner](https://www.turnerconstruction.com/) and [projects](https://www.turnerconstruction.com/projects) | A full-height media hero has a strong grid and a wide header with service/company menus. Apercu ranges from compact navigation to light display text. The project index pairs sector, location and title with staggered photographs and search/filter controls. Fine grid divisions connect spacious sections. Mobile replaces the wide header with a menu; the automated page reported some overflow. Link transitions and menu expansion give feedback.                                                                         | Treat project metadata as evidence, not decoration. Publish project cards only when verified. Do not add search or filters to an empty portfolio.                               |
| [ISS](https://www.issworld.com/) and [services](https://www.issworld.com/en/services)                     | A media hero and separate dark text panel connect place with people. A rounded, floating white header holds grouped solution menus. Heavy Noto Sans headings dominate lighter text. Service pages use people photography beside specific explanations; stories and reports use cropped image collections with generous spacing. Mobile stacks the panel and simplifies navigation. CTA fills and menu disclosures carry the interactions.                                                                                         | Explain what facility work supports in daily use. Keep the human subject visible when cropping maintenance photography. Avoid its rounded visual vocabulary.                    |
| [AECOM](https://aecom.com/)                                                                               | A compact white header and hierarchical menus establish a clear corporate frame. A campaign hero gives way to an asymmetric statement/news area and mixed-size image tiles. Large images carry engineering subjects; modest type and broad whitespace support factual content. Mobile moves to a menu and stacked content. Media did not fully load in the first desktop capture, and the mobile cookie panel partly obscured content. Computed header position and screenshots show the frame remains available while scrolling. | Build engineering authority through readable scope and delivery approach. Avoid copying campaign carousels or treating unverified imagery as a portfolio.                       |
| [CBRE](https://www.cbre.com/) and [services](https://www.cbre.com/services)                               | Browser requests to the US and UK sites encountered security verification. Public page extraction showed services grouped by client task and an insight-led homepage, with regional selection separated from the main information. Hero text introduces the service proposition before the deeper taxonomy. Font details, cropping, hover transitions and mobile behavior could not be reliably inspected; no visual findings are inferred for them.                                                                              | Organize the five divisions under a single service overview with plain names. The source taxonomy informs discoverability, not ABN Dela's visual layout.                        |

## Concept exploration

Scores are design judgments: originality / fit / feasibility / portability (lower
portability is better), each out of five.

| Territory                      | Idea and signature                                                                                                                | Emotion / screenshot                                                                                    | Anchor                                                                           | Scores        |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------- |
| Fortress / enclosure           | Protective frames tighten around images on hover.                                                                                 | Secure; framed building portrait.                                                                       | Company name.                                                                    | 3 / 3 / 5 / 4 |
| Ghana / ground                 | Broad earth-to-building photo chapters.                                                                                           | Rooted; local landscape meeting an institutional facade.                                                | Ghanaian identity.                                                               | 3 / 4 / 3 / 3 |
| Continuity of place (selected) | Built with purpose. Managed with care. A service selector connects the three core capabilities to a shared image-and-scope panel. | Assured and useful; oversized type beside an architectural crop, continued by a purple capability band. | Construction, civil engineering and facility management coexist in the business. | 4 / 5 / 5 / 2 |

Selected because it explains the actual service relationship and works without
fabricated scale, credentials, history or projects.

## Concept card

- **Idea:** From the foundations of a place to its everyday care.
- **Metaphor:** A building section: distinct layers supporting the same place.
- **Signature:** A three-service selector exchanges an image, exact scope and link.
  Each service remains a direct link without JavaScript; tabs enhance the experience.
- **Emotion:** Grounded confidence and an easy next step.
- **Motion verb:** Settle. Short image-scale and underline treatments, quiet UI changes.
- **Screenshot:** A white architectural headline, a large facade crop, and a purple
  service band linking the three core divisions.

## System

- **Colours:** purple `#35105D` for brand fields and primary actions; navy `#17172B`
  for ink; teal `#28B7B3` for short wayfinding rules; warm white `#F7F7F5` for ground;
  white `#FFFFFF` for clean sections; grey `#687078` for secondary text. These remain
  proposed web approximations. Teal is never small body text on white.
- **Typography:** self-hosted [Archivo](https://fonts.google.com/specimen/Archivo),
  400–700 variable weights, OFL. Display uses tighter tracking and a fluid 44–120px
  scale; body 16–18px; navigation and secondary labels 14px minimum.
- **Grid:** 12-column intent; 5% desktop gutters; repeated 42% / 58% editorial
  alignment. Phone layouts use a single content column with deliberate image crops.
- **Rhythm:** 40px utility strips, 80–112px narrative chapters, tighter service rows.
- **Shape:** square photography and buttons, no card shadows or ornamental pills.
- **Motion:** 180–400ms, cubic-bezier(.2,.7,.2,1). Native scrolling. Still at rest is
  deliberate: institutional buyers need readable content, not ambient animation.
  No loader, WebGL, smooth-scroll package or repeated section reveals. Reduced
  motion removes transitions without hiding content.

## Homepage composition

```text
Header       [text identity]           [Home About Services Projects Contact] [CTA]
Hero         [broad two-line architectural statement across the grid]
             [landscape photograph]   [purple scope, CTA and Prepare/Build/Care links]
Intro        [small company context]   [large short statement + about link]
Services     [purple service selectors across] [large media | exact scope + link]
Approach     [large heading]           [three editorial promises, open layout]
Portfolio    [omitted on home until verified; honest state on Projects page]
Supporting   [Agriculture description] [Goods supply description]
Process      [Listen — Plan — Deliver — Check — Hand over, numbered as real steps]
Closing      [large invitation on purple]                [contact CTA]
Footer       [identity + image notice] [service links]   [company links]
```

Genericness review: removed metrics, decorative numbering, identical service
cards, a testimonial row, stock project cases, social placeholders and a news
feed. The service selector provides actual scope and a useful destination.
The image/content rhythm is tied to creating and caring for
places, rather than alternating arbitrary template sections.

The first visual review prompted a stronger homepage composition: the headline
now spans the frame, above a photograph joined to a purple service panel. The
mobile image is followed by that panel rather than squeezing a desktop split.
The service chapter names the groundwork, the building and the everyday, keeping
the lifecycle idea explicit. Contact CTAs prepare an enquiry while channels remain
pending, rather than implying that the local form delivers a message.

## Content and launch limits

Stock photographs are licensed, locally stored and explicitly illustrative.
They are never ABN Dela projects, people or equipment. Sources are centralized in
`src/data/assets.ts` and listed on `/credits`. Replace with approved photography.
The initial temporary text identity has been replaced by the supplied letterhead
logo, cropped faithfully from the PDF. Phone/WhatsApp, postal address and address
code also come from that letterhead; the user confirmed the exact email spelling.
Instagram, Facebook and TikTok remain unpublished pending owner confirmation.

Until real contact channels and a backend are provided, the contact page prepares
a downloadable enquiry file. It explicitly says nothing is sent, stores nothing,
and has a non-JavaScript template download. Keep development noindex until launch.
Configure the confirmed production origin before canonical URLs and sitemap.

## Final page differentiation

The Prepare / Build / Care pathway continues from the homepage selector into the
service overview and each core service page, where it shows the current capability.
It describes related capabilities, not a mandatory sequence or a contract promise.

- Facility management uses a navy care ledger separating inside/outside needs and
  a vertical planning sequence.
- Civil engineering groups ground preparation, infrastructure and supervision in
  a technical scope composition. Its overview uses a panoramic plant photograph.
- Construction gives the four building categories an oversized typographic index.
- Agriculture retains an open production/input grid; supplies uses a specification
  list, reflecting the different tasks rather than repeating the core page structure.
- About uses illustrative local architecture from Accra. It never claims that ABN
  Dela built or maintains that property.
- Home omits the empty portfolio notice to reduce low-information scrolling.
  Projects stays available in navigation with its truthful forthcoming state.

These refinements followed independent screenshot critiques. They strengthen the
chosen lifecycle concept without adding unrelated motion or inventing proof.

## Portfolio addition — 7 December 2026

Company-supplied films now provide direct evidence of the work. The Portfolio
uses one large residential walkthrough followed by two indexed collections:
homes/exteriors and interiors/finishing. Film rows use real frame previews and
native disclosures instead of repeating a card grid. Purple chapter labels,
navy type and quiet rules continue the existing brand system.

The original phone framing and recording lengths remain intact. The user chose
silent viewing copies, so every film has a short summary and an expandable visual
description. Native controls, on-demand loading, direct file links and a working
no-JavaScript version support slow connections and different ways of browsing.
Only one film plays at a time when JavaScript is available. Selection can be
shared using a film-specific URL fragment. No motion starts automatically.

The homepage now has one film preview linking to the collection. Main navigation
and footer use “Portfolio”; the former Projects address redirects there. Stock
image notices distinguish the illustrative photographs from genuine company
footage. Titles describe visible content without inventing client names,
locations, contract scopes or completion dates.
