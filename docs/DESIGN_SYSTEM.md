# DS-001 · Yorchi design system

This specification defines the portfolio's visual and interaction rules. The [SDD](SDD.md) owns product scope, the [architecture](ARCHITECTURE.md) defines implementation boundaries, and the [content guidelines](CONTENT_GUIDELINES.md) govern publication and media approval.

## Art direction

Use an original, Linear-inspired editorial design. Set Jorge Andrade as a compact wordmark and give the professional proposition the largest type on the homepage. Use a wide margin, an asymmetrical composition and fine rules to establish hierarchy. Give project evidence the strongest visual emphasis after the hero. The accent identifies actions and focus, with restrained tonal changes for depth.

Use bento layouts for selected work and grouped expertise when different spans communicate priority. Keep case studies, experience and résumé in an editorial flow. Use product screenshots, annotated diagrams and verified outcomes as visual material. Avoid animated backgrounds, stock developer illustrations, technology-logo clouds, ornamental badges, fake terminal panels, skill meters and generic gradients. A card needs a functional reason to have a border or fill.

## Semantic color tokens

Values are opaque sRGB hex. Apply tokens by role so both themes share the same component hierarchy.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `canvas` | #101114 | #F7F8FA | Page background |
| `surface` | #17191E | #FFFFFF | Standard cards, header, media surround |
| `surface-raised` | #1F2229 | #F0F2F7 | Menus, callouts and emphasized panels |
| `surface-hover` | #282C35 | #E7EAF2 | Hovered neutral control or row |
| `surface-active` | #303543 | #DDE2EE | Pressed neutral control |
| `surface-selected` | #232844 | #E8EBFF | Persistent selection |
| `surface-disabled` | #20232B | #EDEFF3 | Unavailable controls |
| `text` | #F4F5F8 | #171923 | Titles, body and strong labels |
| `text-muted` | #B3BAC9 | #475267 | Summaries, captions and metadata |
| `text-disabled` | #A1AABC | #555F73 | Unavailable control labels |
| `border-subtle` | #343946 | #D5DBE6 | Decorative rules and surface separation |
| `border-control` | #818B9F | #647188 | Control boundaries and selected card outlines |
| `accent` | #BAC5FF | #343BA5 | Interactive text and icons |
| `accent-hover` | #D2DAFF | #282F88 | Hovered interactive text and primary fill |
| `accent-active` | #A7B6FF | #222971 | Pressed primary fill and link |
| `on-accent` | #131730 | #FFFFFF | Text and icons on primary fills |
| `focus-ring` | #C8D1FF | #333BA3 | Keyboard focus outline |
| `positive-bg` / `positive-text` | #192D25 / #A9EBC6 | #E7F6EE / #185A3D | Verified success feedback |
| `warning-bg` / `warning-text` | #32291D / #F4D39B | #FFF2D9 / #713F12 | Caution |
| `critical-bg` / `critical-text` | #371F29 / #FFC0CF | #FCE8EB / #8C2140 | Error and failure feedback |

Use `text` and `text-muted` on neutral surfaces, and `text-disabled` on `surface-disabled`. Use `on-accent` across primary button states. Pair each semantic status text with its matching fill and an explicit label. Use `border-control` wherever a boundary is necessary to identify a control. Use a 2px focus ring with a 2px gap showing the underlying neutral surface. Keep control labels and focus indicators off screenshots and other unpredictable backgrounds.

System preference determines the first paint by default. Offer System, Light and Dark. Persist explicit selection locally, react to system changes in System mode, and maintain legibility during hydration. The print résumé uses light paper styling.

## Typography

Prefer self-hosted Geist for UI and editorial text, and Geist Mono for code, dates and compact technical metadata, subject to license review. Use variable WOFF2 where available, with system UI and system monospace fallbacks. Use font swap and check fallback metrics to limit reflow. Preload the primary face only if measured beneficial. Use weights 400, 500 and 600. Reserve monospace for short technical strings. Body copy remains in Geist.

| Role | Mobile | Tablet | Desktop | Weight / tracking |
| --- | --- | --- | --- | --- |
| Display | 40/44px | 56/60px | 68/72px | 600 / −0.045em |
| H1 | 36/40px | 44/48px | 48/52px | 600 / −0.035em |
| H2 | 28/34px | 32/38px | 36/42px | 600 / −0.025em |
| H3 | 22/28px | 24/30px | 24/30px | 600 / −0.015em |
| Lead | 17/26px | 18/28px | 18/28px | 400 / normal |
| Body | 16/26px | 16/26px | 16/26px | 400 / normal |
| Small | 14/20px | 14/20px | 14/20px | 400–500 / normal |
| Caption or mono metadata | 12/18px | 12/18px | 12/18px | 400–500 / normal |

Sizes are font size / line height. Use Display only for the homepage H1 and H1 for interior page titles. Apply visual styles independently of heading level. Keep lead text to roughly 55 characters per line and long-form content to a 680–760px measure when space permits. Allow text to wrap naturally at 320px and with larger user text. Use sentence case and standard numerals, with tabular numerals for dates or aligned measurements.

## Geometry and responsive layout

| Decision | Specification |
| --- | --- |
| Spacing scale | 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 and 128px. Use 8–12px within a label group, 16–24px between related blocks and 64/80/96px for mobile/tablet/desktop section gaps. Reserve 128px for major desktop transitions. |
| Controls | 44px minimum action height, 44px square minimum icon target and 48px primary hero action height. Allow multi-line labels to grow. Use 16px icons in compact rows and 20px navigation or standalone icons. |
| Borders | 1px rules and outlines. Reserve 2px for focus or persistent selection indicators without changing layout. |
| Radius | 6px badges, 8px controls, 12px standard cards and figures, 16px featured cards and raised panels. Match a figure's inset radius to its enclosing frame. |
| Elevation | Level 0 canvas and level 1 cards use tonal fill and a rule. Level 2 floating menus use a border and shadow, light 0 8px 24px #19223A1F and dark 0 8px 24px #00000066. |
| Header | 64px mobile and 72px tablet/desktop minimum. Keep it in normal flow. |
| Container | 1200px max content width excluding gutters, centered. Readable text column tops out at 760px. |

| Width | Grid | Page gutter | Gap | Layout |
| --- | --- | --- | --- | --- |
| 320–639px | 1 column | 20px | 16px | Stack panels and use disclosure navigation. |
| 640–1023px | 6 columns | 32px | 20px | Pair short related content at 3+3 when it fits. Use disclosure navigation. Long prose spans all columns. |
| 1024px and above | 12 columns | 48px | 24px | Use inline navigation. Apply 7+5 or 8+4 feature splits, and 6+6 for peers. |

Use content order as source, keyboard and narrow-screen order. Apply grid spans without dense placement or CSS reordering. A heading precedes its group. Read each left-hand column in full before its paired right-hand column when marked as a pair below. At increased zoom, collapse to the layout that fits the viewport. Wrap grids, chips, long URLs and action groups. Constrain code blocks to internal scrolling and avoid page-level horizontal overflow.

## Components and variants

| Component | Variants and rules |
| --- | --- |
| Button | Primary uses accent fill, secondary uses surface and control border, ghost uses transparent fill, icon uses a 44px square target and accessible name. Use an anchor for navigation and a button for an action. |
| Link | Inline uses accent and visible underline, navigation uses text plus active indicator, external adds an arrow where helpful and describes any new-tab behavior. |
| Badge | Technology, category and lifecycle use small sentence-case labels on a quiet surface. Status badges identify meaning in words and may use paired status colors. Badges are static text. |
| Card | Standard for grouped information, interactive for a route, featured for selected work. Interactive cards have one primary link and one tab stop. Any separate project actions belong on the case study. |
| Project card | Large with wide image above title and summary, compact with the same order and smaller padding, horizontal with media left and text right when width permits. Metadata follows the summary, with status optional. |
| Bento grid and section heading | Feature or peer grid with DOM order intact. Section heading uses title, optional description, then optional action. Browse links sit near the title and wrap beneath it on narrow screens. |
| Navigation and theme control | Desktop inline and mobile/tablet disclosure. Use current-page text and indicator. Theme options use labeled, mutually exclusive System, Light and Dark choices with visible selection. |
| Experience timeline and technology groups | Timeline uses dates, role, employer and evidence in each entry. Technology groups use capability headings with compact lists or badges. |
| Case study layout and contents | Article header, figures, long-form body and optional contents navigation. Offer an expanded inline contents list on compact widths. On desktop, use a side rail only if the prose measure stays readable. |
| Architecture diagram and code block | Diagram includes caption and meaningful text equivalent. Code uses monospace, a quiet surface and horizontal scroll when necessary. Language label and copy action are optional. |
| Callout and breadcrumbs | Neutral information or explicitly labeled warning and error. Breadcrumbs link to ancestors and identify the current page. |
| Footer and empty/error state | Footer contains approved professional links and compact identity. Empty states explain what is available and offer an applicable route. The 404 includes Home and Projects recovery links. |

### State rules

| State | Visual and behavioral rule |
| --- | --- |
| Rest | Interactive affordances come from labels, underlines, boundaries or visible control shape. Group metadata uses subdued text. |
| Hover | Links darken or brighten via `accent-hover` and strengthen their underline. Primary buttons use `accent-hover`. Secondary, ghost and icon buttons use `surface-hover`. Interactive cards use `surface-hover` and `border-control`. Show hover styling on hover-capable input. |
| Focus visible | Draw the shared ring outside the control or the full interactive card. Retain the ring during hover and pressed states. Keep it clear of clipping and adjacent controls. |
| Pressed | Primary fill or link uses `accent-active`. Neutral controls use `surface-active`. Keep size and position stable. |
| Current or selected | Use an underline for current navigation and a check or persistent outline for selections. Use `surface-selected` where the component has a fill. Expose current/checked state semantically. |
| Disabled | Native unavailable buttons use `surface-disabled` and `text-disabled`, suppress activation and use no hover treatment. Omit unavailable links and downloads. Explain a meaningful prerequisite in adjacent text when applicable. |
| Feedback | Announce clipboard success or failure once in a polite status region, with visible feedback. Keep the verified email link available independently. |

## Accessibility and motion

- Target WCAG 2.2 AA. Require 4.5:1 contrast for normal text, 3:1 for large text and 3:1 for required control boundaries, state indicators and meaningful icons against adjacent colors. Review all states in both themes and in forced-colors mode. Use shape, text or underline alongside state color.
- Use a first-focusable skip link, clear landmarks, a single page H1 and meaningful link names. Maintain usable core links and content with JavaScript disabled. Expose the compact navigation trigger's expanded state and keep collapsed links out of tab order. Escape closes an open disclosure and returns focus to its trigger when focus was inside.
- Support keyboard and touch without hover dependence. Check focus visibility and unobscured focus at every breakpoint. Keep focus on a control after theme selection. On enhanced route transitions, announce the new page or move focus to its main heading. Preserve normal anchor behavior and avoid unexpected focus jumps on history navigation.
- Check reflow at 320 CSS px, 200% text enlargement, WCAG text-spacing overrides and 400% browser zoom from a 1280px viewport. Provide meaningful figure alternatives and captions. Use an empty alternative for decorative duplicates.
- Use CSS-first motion and ease-out for entry and feedback, ease-in for exit. Use 120ms for button feedback, 180ms for card feedback, 150–200ms for theme changes and 200–250ms for mobile navigation. Optional section entrances use 300–400ms and keep content visible before enhancement. Keep layout stable. Avoid parallax, autoplay, scroll hijacking and recurring decorative motion.
- For reduced motion, remove entrances, transforms, animated menu travel and smooth scrolling. Apply state, theme and disclosure changes immediately. Keep status and focus feedback visible.

[WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Motion ADR](adr/007-css-first-motion.md)

## Page wireframes

Rows below are schematic wireframes. Read each cell top to bottom. The vertical bar inside brackets separates side-by-side columns. Column widths follow the grid above. The shared shell is included on every screen page.

| Page | Desktop · 12 columns | Tablet · 6 columns | Mobile · 1 column |
| --- | --- | --- | --- |
| Global shell | Header with wordmark, Work, About, Résumé, Contact and theme → main → ruled footer with verified links | Wordmark, theme and menu → inline disclosure if open → main → footer | Wordmark, theme and menu → stacked disclosure if open → main → stacked footer |
| Home | Left-aligned display hero over 8 columns with lead, role and actions → Selected work → [featured project 7 / secondary project 5] → expertise in paired capability groups → contact close | Hero full width → Selected work → featured full width, then remaining work → expertise in 3+3 groups → contact close | Hero, stacked actions → Selected work, featured first → expertise groups → contact close |
| Projects | Title and short intro → [project 6 / project 6] repeated in source order → footer | Title and intro → [project 3 / project 3] with vertical card content → footer | Title and intro → one project per row → footer |
| Case study | Breadcrumbs → title, summary and ownership line → wide lead figure → [contents 3 / article 8] → related navigation | Breadcrumbs → title, summary and ownership → lead figure → contents → article → related navigation | Breadcrumbs → title, summary and ownership → fitted figure → contents → article → related navigation |
| About | Intro at reading width → career timeline with [dates 3 / role, employer and evidence 8] per entry → engineering approach → résumé link | Intro → timeline with date above each entry → approach → résumé link | Intro → stacked timeline entries → approach → résumé link |
| Résumé | Name and role → verified contact line → print and approved PDF actions → single readable column of summary, experience and skills | Same document flow with grouped actions beneath contact | Same flow with wrapping contact and stacked actions where needed |
| Contact | Title and concise invitation over 7 columns → ruled list of verified channels, labels left and destinations right within each row | Title and invitation → full-width channel rows | Title and invitation → channel rows with label above wrapping destination and copy action if available |

The homepage hero starts with the role and a short proposition grounded in the work. The primary action reaches selected work. Résumé is secondary, and GitHub is discoverable in the shell and footer. Give project images a common visual baseline and let the featured item gain prominence from its span. Keep contact copy brief and use verified links.

Case-study order is overview, problem, personal role, solution, architecture, technical decisions, challenges, verified results, stack, lessons and approved links. Place diagrams near the claims they explain. On narrow screens keep figures within the viewport and include a legible text explanation for dense labels. About foregrounds career evidence and engineering practice. The résumé uses the same experience data with a print layout in dark ink on white, 12–16mm margins, ~11pt body, sensible page breaks and hidden site chrome and action controls. Check Letter and A4. Contact uses text-first channel rows and makes email, if approved, usable as a link and optional copy action.

## Project imagery

- Use approved product captures or accurate, approved illustrations. Use a 16:10 frame for project covers, a flexible original aspect ratio for in-article diagrams and screenshots, and a 1200×630 crop for social sharing. Choose focal points per breakpoint. Fit dense screenshots within the frame and use a secondary detail crop when useful.
- Prefer one meaningful product view per cover. Use simple neutral framing consistent in both themes and let the screenshot retain its original theme. Keep important labels legible at display size and keep overlays away from UI evidence. Label illustrative data or composite views clearly.
- Use descriptive alternatives for informative images and short captions to explain what matters. For diagrams, describe the material relationships in nearby text. If the linked project title already supplies the accessible name and cover adds no information, treat it as decorative.
- Generate appropriate widths, such as 480, 768, 1200 and 1600px, where source quality permits. Prefer AVIF or WebP for suitable media and retain a suitable fallback. Use PNG where compression would blur UI detail and approved SVG for diagrams where appropriate. Provide intrinsic dimensions to reserve space, load visible priority media promptly and lazy-load below-fold images.
- Sanitize captures before committal. Remove customer data, tokens, internal URLs and identifying metadata. Approve names, product marks, screenshots and social images according to the [publication rules](CONTENT_GUIDELINES.md). Keep required project media gated on approval.

## Design acceptance

Review both themes at 320, 640, 768, 1024 and 1440 CSS px and around breakpoint boundaries. Verify source order through reading and tab sequences, all state pairs for contrast, no-JavaScript navigation, keyboard and touch interactions, both motion preferences, and print on Letter and A4. Review representative project crops against approved source imagery. Track implementation checks under the [testing strategy](TESTING_STRATEGY.md).

## Using the primitives

Component modules live in [app/components/ui](../app/components/ui). Run `pnpm dev` and open `/__components` to inspect native controls, cards and badges in System, Light and Dark. The preview route is registered only in development.

| Primitive | Usage |
| --- | --- |
| `Button` | Use for actions. Choose `primary`, `secondary`, `ghost` or `icon`. The icon variant requires an `aria-label`. Use native `disabled` for unavailable actions and `aria-pressed` for toggles. Pass `type="submit"` explicitly for form submission. |
| `ButtonLink` | Use for navigation styled as a button. Requires an `href`. Text buttons and button links support `size="large"` for a 48px hero target. |
| `Link` | Use `inline`, `navigation` or `external`. Set `aria-current="page"` for the current destination. External links open in the same tab by default. The `newTab` option adds an accessible description and safe relationship attributes. |
| `Badge` | Use `technology`, `category`, `lifecycle`, `positive`, `warning` or `critical`. Keep the meaning in visible text. |
| `Card` | Use `standard` or `featured` for grouped content. An `interactive` card requires `href` and is a single anchor. Underline its title, use `aria-labelledby` to keep the link name concise where useful, and put any separate actions outside the card. |
| `Container` | Use the default site width or `measure="reading"` for long-form text. Both include responsive gutters outside the content measure. |
| `SectionHeading` | Supply `title`, optional `description` and optional `action`. Set `as` for the document outline and `size` independently for the typography. |
| `BentoGrid` and `BentoItem` | Place items in reading order. Each item spans the single mobile column, with optional `tablet` and `desktop` spans. The defaults are full-width on both. Keep the spans within the 6- and 12-column grids. |

Use tokens through Tailwind utilities such as `bg-surface`, `text-ink-muted`, `border-line-control`, `text-h2`, `px-gutter`, `gap-bento-gap` and `rounded-card`. The `ink` and `line` utility names map to the spec's text and border roles. The typography utilities set responsive size, line height, weight and tracking together. Spacing utilities use the 4px scale. Set `data-theme="light"`, `"dark"` or `"system"` on a scope to override or restore the operating-system preference. The shell defaults to System and restores the saved preference before styles load. System follows operating-system changes through CSS. The preview selector applies only to its own scope.

Geist and Geist Mono use self-hosted Latin variable WOFF2 files and system fallbacks. The build includes the upstream [Geist](../public/licenses/geist.txt) and [Geist Mono](../public/licenses/geist-mono.txt) license notices. Native interactives receive the shared keyboard focus outline. Keep the outline unobscured and reserve room around its offset.

```tsx
<Container>
  <SectionHeading title="Selected work" />
  <BentoGrid>
    <BentoItem desktop={7}>
      <Card variant="featured">Featured material</Card>
    </BentoItem>
    <BentoItem desktop={5}>
      <Card>Supporting material</Card>
    </BentoItem>
  </BentoGrid>
</Container>
```

