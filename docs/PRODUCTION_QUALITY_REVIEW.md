# Production accessibility and performance review

Reviewed December 8, 2026. Scope covers NFR-001–006 and the static route and recovery behavior in ADR-001. The test server served the production `build/client` directory with gzip over loopback, no SPA rewrite, and the standalone 404 document for unknown URLs.

## Accessibility

axe-core 4.14.1 and Playwright 1.65.2 ran in headless Edge 158 (Chromium). The matrix covered every one of the 11 published routes and a missing nested route at 320 × 800 and 1440 × 900 in both light and dark. All 48 checks completed with zero axe violations and no incomplete checks in the selected WCAG 2.x and best-practice rules. No page exceeded its viewport width. Each page had one level-one heading and sequential section headings. The 56 image instances in the matrix had descriptive alternatives and explicit positive width and height attributes. The standalone recovery request returned HTTP 404.

Keyboard checks confirmed that Skip to content was the first focus stop on the published pages, displayed a solid focus outline, and moved focus to the main landmark. At mobile width, Enter or Space opened the menu, Tab reached Home, Escape closed it and returned focus to Menu, and navigating to Projects closed the menu and focused the page heading. Desktop tab order and visible focus passed in both themes. Article and case study contents links moved focus to their target sections. Keyboard theme selection persisted through reload, and system mode followed the browser preference. Body theme transitions resolved to zero seconds under reduced motion in all matrix runs. The primary mobile navigation remained usable with JavaScript disabled.

The project cards now link through their visible titles while retaining a full-card mouse target. This cleared the accessible-name mismatch observed when the entire card was a link with a title-only override. A dedicated favicon also removed the missing-resource console error on published routes.

## Lighthouse measurements

Lighthouse 13.7.0 used standard mobile and desktop presets in headless Edge 158 against the static build. These are single-run lab measurements. Transfer figures include requests made during the Lighthouse navigation and are rounded to the nearest KiB. All five runs reported 100 for Accessibility, Best Practices, and SEO.

| Route | Preset | Performance | FCP | LCP | TBT | CLS | Total transfer | JS transfer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home | Mobile | 100 | 0.76 s | 0.76 s | 0 ms | 0 | 195 KiB | 125 KiB |
| Alphora Signals case study | Mobile | 100 | 0.76 s | 1.06 s | 0 ms | 0 | 181 KiB | 122 KiB |
| Domio orchestration article | Mobile | 100 | 0.77 s | 0.77 s | 0 ms | 0 | 164 KiB | 121 KiB |
| Home | Desktop | 100 | 0.21 s | 0.21 s | 0 ms | 0 | 195 KiB | 125 KiB |
| Alphora Signals case study | Desktop | 100 | 0.21 s | 0.41 s | 0 ms | 0 | 309 KiB | 122 KiB |

Review budgets were set at LCP ≤ 2.5 s, TBT ≤ 200 ms, CLS ≤ 0.1, total transfer ≤ 350 KiB, JS transfer ≤ 140 KiB, and font transfer ≤ 55 KiB per tested load. All measured runs met these lab budgets. Each final load transferred about 29 KiB of fonts.

The homepage mobile transfer fell from 279 KiB to 195 KiB, about 30%. The Alphora mobile transfer fell from 211 KiB to 181 KiB, and its lab LCP moved from 1.67 s to 1.06 s. Smaller responsive WebP covers reduced image transfers, galleries use WebP with intrinsic dimensions, and the lead cover gets high fetch priority. Geist Sans is preloaded. Homepage preview dates use tabular sans figures, avoiding a second font download while full career entries retain Geist Mono. Theme subscription now lives in the selector, its sole consumer. Measured JS transfer was roughly flat despite those changes.

## Remaining release verification

- Run the keyboard flows in Firefox and WebKit and test a screen reader on desktop and mobile. Verify announcements, heading and landmark navigation, chart or diagram descriptions, and controls with technology-specific interaction modes. The automated audit and Chromium keyboard checks do not establish WCAG conformance.
- Lighthouse estimated 56–59 KiB of unused JavaScript during initial navigation. Profile production coverage before considering a hydration change. Preserve theme controls, mobile navigation, client-side route focus, and direct static URLs in any experiment. Lighthouse also reported back/forward cache disabled by its browser flags. Retest in a normally launched browser before attributing this to the site.
- Repeat Lighthouse after GitHub Pages deployment and collect field Core Web Vitals when traffic supports it. Loopback measurements omit production network latency and caching behavior. Verify production rendering and compression before adopting the lab budgets as release gates.

