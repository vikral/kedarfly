# Kedarfly website

Kedarfly is a responsive, route-based React website concept for a Char Dham pilgrimage travel business. It combines sample journeys, shrine guides, practical preparation content, company pages, inquiry UX and launch-ready SEO foundations.

> Important: package details, contact information, policies and business claims are intentionally marked as sample or placeholder content. Replace and verify them before accepting inquiries, bookings or payments.

## Quick start

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Production check:

```bash
npm run build
npm run preview
```

Vite writes the production bundle to `dist/`. The host must serve `index.html` as the fallback for all client-side routes.

See [CONTEXT.md](CONTEXT.md) for the website specification, route inventory, audit findings, and end-to-end scenarios.

```bash
npx playwright install chromium
npm run test:e2e
```

The suite runs desktop and mobile Chromium projects. Set `KEDARFLY_BROWSER_CHANNEL=msedge` to use an installed Edge browser, or `KEDARFLY_BASE_URL` to test a running instance.

## Stack

- Vite for development and production builds
- React for component rendering
- React Router for crawlable, shareable page paths
- Lucide React for accessible SVG icons
- Plain CSS with shared tokens and responsive breakpoints
- JSON-LD, Open Graph, Twitter, sitemap, robots and manifest metadata

## Project map

```text
src/
  App.jsx                 Route table
  main.jsx                Browser entry point
  data.js                 Shared destination, package and FAQ content
  styles.css              Tokens, components, pages and responsive rules
  components/
    Layout.jsx            Header, navigation, footer and shared shell
    SEO.jsx               Per-route title, description, canonical and schema
    UI.jsx                Reusable cards, grids, hero, FAQ and checklist
  pages/
    Home.jsx              Marketing homepage
    Packages.jsx          Package index and data-driven detail template
    Destinations.jsx      Destination index and shrine detail template
    BusinessPages.jsx     Guide, About, Contact, FAQ, safety and policies
public/
  images/video            Existing visual assets
  robots.txt              Crawler instructions
  sitemap.xml             Main crawlable route list
  site.webmanifest        Installable-site metadata
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage and primary conversion journey |
| `/packages` | Sample journey comparison |
| `/packages/:slug` | Reusable itinerary detail page |
| `/destinations` | Four Dham overview |
| `/destinations/:slug` | Reusable shrine guide |
| `/guide` | Answer-first planning guide and official resources |
| `/about` | Company positioning and values |
| `/contact` | Accessible demo inquiry form |
| `/faq` | Visible FAQ content |
| `/travel-safely` | Health, safety and responsible-travel guidance |
| `/privacy`, `/terms`, `/cancellation-policy`, `/disclaimer` | Launch placeholders |

Unknown routes currently redirect to the homepage. For a production site, consider adding a dedicated 404 page.

## Editing content

### Add a destination

Add one object to `destinations` in `src/data.js`. Keep `slug` URL-safe and place the referenced image in `public/`. The index and detail route update automatically.

### Add a package

Add one object to `packages` in `src/data.js`. The package grid and detail template are generated from that data. Avoid publishing prices or inclusions until supplier terms are verified.

### Edit FAQs

Update `faqs` in `src/data.js`. Visible FAQ content and FAQ components share this source. If the answers materially change, keep any `FAQPage` JSON-LD aligned with the visible copy.

### Add a page

1. Create the page component in `src/pages/`.
2. Register its route in `src/App.jsx`.
3. Add navigation only where it helps visitors.
4. Include `SEO` with a unique title, description and canonical path.
5. Add the canonical URL to `public/sitemap.xml`.

## SEO, AEO and GEO

- Every major route sets a unique title, description and canonical URL through `SEO.jsx`.
- `index.html` contains stable fallback metadata for crawlers and social previews.
- Content uses one clear H1, answer-first sections, descriptive headings, internal links and visible FAQs.
- Structured data is intentionally conservative. Do not add fabricated reviews, ratings, prices, availability, credentials, addresses or phone numbers.
- The placeholder origin `https://kedarfly.example` appears in metadata, schema, robots and sitemap. Replace it everywhere with the production domain.
- Client-rendered metadata is adequate for this concept, but prerendering or SSR is recommended if organic search is business-critical.

## Accessibility and responsive behavior

- Skip link and semantic header/main/footer landmarks
- Keyboard-operable navigation, disclosures and forms
- Visible labels and accessible icon names
- Minimum 16px body copy and touch-friendly buttons
- Reduced-motion mode keeps the hero video paused and bypasses the animated intro and automatic route slider
- Layout breakpoints at 900px and 600px

Before launch, manually test keyboard navigation, zoom to 200%, screen-reader landmarks, contrast and widths at 320, 375, 768, 1024 and 1440 pixels.

## Assets and performance

Images and the hero video live in `public/`. Below-fold images lazy-load. The hero video has a poster for initial loading and reduced-motion users. For production, compress the MP4 and generate responsive AVIF/WebP variants with explicit dimensions. Google Fonts currently load through CSS; self-host them if privacy or maximum rendering performance is required.

Keep license and credit records for third-party assets. `src/YatraRoute.jsx` renders the homepage route carousels, `src/reference.css` defines the shared visual system, and `src/locales/` provides the English and Hindi dictionaries.

## Official information sources

The guide links to:

- Uttarakhand Tourism’s official Char Dham guide
- Tourist Care Uttarakhand’s official registration portal

Temple opening dates, registration, weather, road status, medical advice and emergency information are time-sensitive. Never hard-code them without an update process and a reviewed date.

## Pre-launch checklist

- Replace `kedarfly.example` in code, sitemap and robots
- Replace demo email and phone number
- Confirm legal company name, address, registrations and service area
- Connect the inquiry form to an approved backend with validation, spam controls and consent handling
- Replace sample package facts with contracted inclusions, exclusions and prices
- Obtain legal review for privacy, terms, cancellation and disclaimer pages
- Verify image/video rights and add required credits
- Add analytics and cookie consent only if actually required
- Configure SPA fallback on the production host
- Run `npm run build` and complete accessibility, responsive and cross-browser QA
