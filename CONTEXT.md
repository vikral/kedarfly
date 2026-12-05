# Kedarfly website context and acceptance specification

## Product and scope

Kedarfly is a responsive Char Dham planning website. Its job is to help visitors understand the four shrines, compare sample journeys, prepare for a trip, and find the relevant inquiry or official resource. The traditional circuit presented is Haridwar, Yamunotri, Gangotri, Kedarnath, Badrinath, then Haridwar again. The planner, sample itineraries, and inquiry demo must not imply live availability, confirmed registration, a reservation, or payment.

The approved homepage design is the visual reference for the whole site. It uses a cream background, warm brown text, saffron-orange actions, Inter, rounded cards and pill controls, and restrained shadows. Hindi mode uses Noto Serif Devanagari with system fallbacks. The hero centers the headline and actions over the cream-to-video transition. The booking panel sits below the main hero actions. The footer uses the large faded Kedarfly wordmark. Inner pages should feel like part of that same website, with concise headings, genuine page-specific sections, useful next steps, and images with sensible crop or intrinsic sizing.

## Running and editing

- Run `npm install` if dependencies are missing, then `npm run dev`. The default Vite address is `http://localhost:5173/`.
- Run `npm run build` to create `dist/`. Run `npm run preview` for a local production-build preview. Configure the deployment host to serve `index.html` for direct visits to React Router paths.
- Run `npx playwright install chromium` once, then `npm run test:e2e`. The suite in `tests/site.spec.js` runs desktop and phone Chromium projects. Use `KEDARFLY_BROWSER_CHANNEL=msedge` for installed Edge or `KEDARFLY_BASE_URL` to point at an existing server. Failures retain screenshots and traces under `test-results/`.
- `src/main.jsx` is the React entry point. `src/App.jsx` defines browser routes.
- `src/components/Layout.jsx` owns the shared header, footer, language state and routed outlet. `LanguageMenu.jsx` and `WelcomeIntro.jsx` implement the language submenu and branded intro.
- `src/pages/Home.jsx` holds the homepage and trip planner. `src/YatraRoute.jsx` holds the route cards, route-name slider, controls, and credits.
- `src/pages/Packages.jsx`, `Destinations.jsx`, and `BusinessPages.jsx` hold the routed inner pages. `src/data.js` supplies the shared journeys, destinations, and FAQs. `src/components/UI.jsx` supplies shared heroes, section headings, cards, accordions and checklists.
- `src/locales/en.json` and `src/locales/hi.json` supply local translations. English is the default and the preference is saved in `localStorage` under `kedarfly-language`. The header, footer and homepage are translated. Older inner-page prose may remain English until its copy is localized explicitly. Preserve brand names, Sanskrit devotional text, network paths and route slugs when translating.
- `src/styles.css` contains the foundational styles. `src/reference.css` contains the cream design, header, footer, intro and route-slider styling. `src/restored-home.css` and `src/inner-pages.css` provide scoped component and responsive adjustments. Those files, locale JSON, and the route slider are live application code.
- `src/components/SEO.jsx` updates route metadata. `index.html`, `public/robots.txt`, `public/sitemap.xml` and the manifest provide the static foundations. `public/` also holds the logo, MP4, photographs and badges. The photo carousel includes its source credits and licenses.

## Navigation and page specification

The same header must appear on the homepage and all inner pages. The logo returns home. **Journeys**, **Destinations**, and **Yatra guide** are primary tabs, with the relevant tab active on matching detail pages. The language pill is separate from the hamburger. The **Plan my yatra** action goes to Contact. The hamburger groups the Company, Information, and Policies pages. Each link must be reachable at desktop and phone widths. The menu must open from a pointer or keyboard action and close on selection, outside interaction, or Escape. An open submenu must render over the page content and stay within the visible viewport. The footer and support shortcut provide secondary access.

| Route | Expected purpose and content |
| --- | --- |
| `/` | Bell-and-mantra intro, centered video hero, interactive planner, shrine cards, support points, full route carousel, planning steps, guide and checklist, route summary, FAQs, full-width route-name slider, planning CTA, and footer. |
| `/packages` | Compare the full circuit, Do Dham and Kedarnath Express by duration, route and travel style. Cards open their matching detail route. |
| `/packages/complete-char-dham` | Sample full circuit covering all four shrines, route stages, preparation and items to confirm. |
| `/packages/do-dham` | Sample Kedarnath and Badrinath circuit with its own pacing, stages and next steps. |
| `/packages/kedarnath-express` | Sample short Kedarnath journey, with no implication that the other shrines are included. |
| `/destinations` | Four shrine cards and route orientation. A card opens its corresponding shrine page. |
| `/destinations/yamunotri`, `/destinations/gangotri`, `/destinations/kedarnath`, `/destinations/badrinath` | Shrine-specific orientation and preparation, matching image and name, official resources, and a route back to journey options. |
| `/guide` | Planning order, time and buffer days, registration, packing and official resources. |
| `/about` | What Kedarfly helps visitors plan and the limits of the website's sample content. |
| `/contact` | Demo inquiry form with visible fields, validation, clear confirmation and a reset path. No message is delivered. |
| `/faq` | Expandable answers on duration, shrine order, registration, accessibility considerations, helicopters and weather. |
| `/travel-safely` | Practical health, weather, road, and responsible-travel preparation. It does not give individualized medical advice. |
| `/privacy`, `/terms`, `/cancellation-policy`, `/disclaimer` | Separate plain-language notices specific to each policy. Interim text must remain clearly marked until business policies receive review. |

## Interaction and layout acceptance

- On a normal homepage entry, the silent temple bell and chain swing from the top-center anchor while large shrine-related mantras sit behind the Kedarfly wordmark. The circular reveal clears automatically. The Skip intro button clears it immediately. Reduced-motion visitors and direct homepage anchor visits bypass the intro.
- The planner exposes the journey presets plus starting point, date and traveller count. Choosing a preset updates the journey field. Submitting a chosen itinerary opens its detail route with the entered query parameters. The general or Custom option opens the comparison route. Avoid losing entered values when the locale changes.
- The route photo strip supports horizontal scroll or directional controls. The six stops include both departure and return in Haridwar. The full-width route-name slider can auto-advance, pause and link to each photo stop. It should pause during hover or keyboard focus and respect reduced-motion preferences.
- FAQ questions are keyboard-operable disclosures. Answers should remain on topic and must not invent prices, official dates, or business capabilities.
- At narrow widths, header controls and main page links stay reachable. Grids stack or reduce columns, split panels preserve readable line lengths, and document width should fit the viewport. Horizontal overflow is intentional only inside carousels and related scroll tracks.
- On an inner page, one H1 introduces the route. H2s divide distinct sections and H3s describe cards within them. Hero images use a consistent media treatment and detail or contact layouts keep form and side content legible. Use the same font and visual hierarchy as the homepage without reusing its animated hero on every route.

## End-to-end test scenarios

Run with a clean browser context on desktop and mobile. Use a reduced-motion context for stable main-page assertions and a separate default-motion context for the intro. Capture full-page screenshots after images load. For menus, forms, and carousels use behavior assertions, rather than relying on screenshots alone.

| ID | Scenario and expected result |
| --- | --- |
| E2E-01 | Open `/` with no hash and motion enabled. Check the centered chain, bell, mantras, wordmark and skip control. Wait for the reveal and confirm the intro is removed and the hero controls are usable. |
| E2E-02 | Reload and choose Skip intro. Confirm immediate dismissal. Repeat with reduced motion and with `/#shrines`; the intro should be absent on arrival. |
| E2E-03 | From the homepage click all three primary tabs. Verify URLs, one visible route H1, current-tab state, the same header, and logo navigation home. |
| E2E-04 | Open the hamburger on `/`, a detail page and a policy page. Check every submenu link is visible and clickable. Use Tab and Enter, Escape, an outside click, and a same-route selection to verify dismissal. Click through each listed secondary route and verify its own heading. |
| E2E-05 | At 375 px and 320 px widths, repeat menu and language selection. Check the submenu fits, longer Hindi labels wrap or fit, all page-level content fits the viewport, and no overlay blocks the first link. Repeat layout checks at 768, 1024 and 1440 px. |
| E2E-06 | Switch to Hindi through the globe menu. Check the HTML language, hero and planner labels, route stops, footer, and translated navigation. Reload to check persistence. Switch back to English, with the submenu closing after each selection. Check normal keyboard focus on return. |
| E2E-07 | On the homepage fill origin, departure and travellers, then choose Do Dham. Verify the selected journey and package URL and query values after submit. Repeat for Complete circuit, Kedarnath and Custom. Try a traveller count below the minimum and verify submission is blocked. |
| E2E-08 | Check that the image carousel shows the six stops in order, that next and previous operate at both viewport sizes, and that links to the last stop reveal it. Open the credits and confirm source attribution is visible. |
| E2E-09 | Measure the text slider's scroll position before and after a short interval. Pause, confirm the position is stable, resume, and use a destination link. Verify the route anchor lands on its matching card. Repeat with reduced motion and verify there is no automatic scroll. |
| E2E-10 | From the Journeys index visit all three details. Assert matching name, number of days, route-specific stages, relevant imagery, and a link to contact or the package index. Direct-load each valid detail URL. |
| E2E-11 | From the Destinations index visit all four shrine details. Assert matching shrine title, image and distinct preparation guidance. Check links to official information and journey options. |
| E2E-12 | Direct-load Guide, About, Contact, FAQ, and Travel Safety. Check unique headings, readable section spacing, descriptive links, no missing images, and the expected next action on each route. |
| E2E-13 | Submit the contact demo empty, then complete the required fields with synthetic values and submit. Verify the empty attempt is blocked, completion states that nothing was sent, and Send another clears the form. Do not enter real contact or medical information. |
| E2E-14 | Open and close FAQ answers with mouse and keyboard. Confirm the full FAQ page contains all questions and that its contact link leads to the demo inquiry form. |
| E2E-15 | Open each policy from both the header and footer where linked. Check its distinct title, visible demo scope, and route metadata. Verify a deliberately unknown route is handled safely and an invalid detail URL does not silently claim to be the requested itinerary or shrine. |
| E2E-16 | On all routes, monitor uncaught errors, broken same-origin requests, missing images, unexpected page overflow and blank renders. Check one H1, unique title, description, and canonical path. Test a direct refresh on a detail route against production preview and a deployed host when available. |
| E2E-17 | Inspect landmarks, focus outlines, contrast, 200% zoom and content order by keyboard. Check desktop and phone screenshots against the cream reference, especially guide/checklist proportions, contact controls, and the footer. Run Chromium, then repeat smoke checks in Firefox and WebKit if installed. |

## Release checks and limitations

- Record the URL, browser, viewport, scenario, expected and observed results, and evidence for each issue. A production build is necessary but does not establish browser behavior.
- Live placeholders include the example canonical domain and demo contact or business details. Use a verified production domain and check the sitemap, robots, canonical URLs, and social metadata before launch.
- The current app has no booking engine, payments, inquiry delivery backend or government registration integration. Adding these requires separately verified business, privacy, security and operational requirements.
- Preserve asset credits and confirm usage rights for any new photographs, video, figures or fonts. Confirm live conditions through official sources and review policy pages before launch.
- Prefer useful page-specific content to repeated marketing copy. For editorial or structural updates, rerun the navigation, corresponding detail page, locale and responsive layout scenarios as applicable.

## Audit findings and fixes

| Finding | Fix and regression coverage |
| --- | --- |
| The hamburger toggled its state, but the hero layered over its links on both desktop and phone. | The shared header owns a foreground stacking layer. Playwright checks that an actual menu link receives pointer input and verifies navigation, Escape, focus return, and closing outside the menu. |
| The inner pages referenced style tokens scoped only to the homepage and footer. | Tokens now live on the shared shell. Tests check the cream background and warm brown heading colors on every inner route. |
| Journey and shrine details repeated generic content, while invalid slugs silently displayed the first valid item. | Each detail has route-specific sections and a clear recovery state for invalid slugs. Tests cover all seven details and both recovery pages. |
| The planner discarded the context it carried in the URL on the destination page. | The catalogue and itinerary pages display supplied planning details and distinguish them from availability or a confirmed booking. |
| The guide, company, contact, safety and policy pages did not clearly separate visitor instructions from demo limitations. | Each page now presents its own information and appropriate next step. Policy pages describe the actual demonstration behavior. |
| Reduced motion stopped the welcome intro and route ticker but still allowed hero video playback. | The hero keeps a poster and pauses the video when reduced motion is requested. |

### Verification record

On 5 December 2026, the production build passed and the final Playwright run passed **66 tests** against localhost in Edge Chromium. The desktop and mobile projects covered all **19 valid routes**, two invalid detail routes, the top-level fallback, navigation, the intro, language switching, the planner, carousels, FAQ and contact validation. The menu also passed a 320 px Hindi check. Desktop guide and itinerary and mobile contact and terms screenshots were visually reviewed after the shared theme fix. Firefox, WebKit, screen-reader testing and a production-host smoke test were outside this run.

## Loading and scrolling

The homepage loads directly. React loads journey, destination and information page modules on first navigation and reuses them on subsequent visits. The shared header and footer stay mounted. The hero poster is a full-resolution WebP derived from the opening frame. The video and route ticker suspend playback offscreen, in hidden tabs and under reduced motion. Web font styles load asynchronously.

The production build emits content-hashed assets. On hosts that read `_headers`, these assets use a one-year immutable cache and the unversioned hero video uses a one-day cache. Configure equivalent HTTP response headers on other hosts. Keep HTML revalidatable so a new release can point visitors at new asset hashes.
