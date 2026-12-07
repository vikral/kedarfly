# KedarFly project context

KedarFly is a static pilgrimage website with 17 routes. It uses HTML, CSS and browser JavaScript. Node assembles the templates and copies assets. Prettier is a development dependency.

## Source layout

- `src/pages/` contains each page. Homepage files are under `home/`, and blog articles are nested under `blog/`. Every route has a `template.html`, `style.css`, and `script.js`. Larger content is divided into named HTML files in `sections/`.
- `src/shared/` contains repeated HTML such as the header, footer, floating contact actions and pilgrimage booking section.
- `src/settings.json` contains shared package prices and contact details. The build substitutes `{{settings.key}}` in HTML and generates a browser settings module for the enquiry forms.
- `src/global/` contains the stylesheet entry point, editable theme, shared site rules, and JavaScript split into navigation, accordion and enquiry form files. `vendor/` contains the existing font declarations and utility classes that the HTML uses.
- `public/` holds the source images and fonts. The font files keep their original URL paths.
- `scripts/build.cjs` expands HTML includes relative to the file containing each include. It copies the output to `dist/`, preserving route URLs.
- `preview.cjs` serves `dist/` locally. With `--watch-source`, it rebuilds on edits to `src/` or `public/`.

## Editing conventions

- Put copy and section-specific markup in the named section file. Use the page stylesheet for changes that belong to one page, and the theme or site stylesheet for shared design changes.
- The existing utility classes control layout. Keep those classes when changing copy. For new CSS, use a descriptive class such as `package-warning` and place the rule in that page's stylesheet.
- The visible main navigation is in `src/shared/header.html`. The All Pages dropdown reads `src/global/menu-links.js`. Update both where appropriate when adding or renaming a route.
- For a new page, copy a similar page folder, change the page title and content, and update the two `/page-assets/<route>/` links. Then add the page to All Pages and link to it from the relevant section.
- FAQs use browser JavaScript to expand their answers. Enquiry forms open a prefilled WhatsApp message for the visitor to send. The site has no submission backend.
- Scroll effects live in `src/global/motion.js` and `src/global/effects.css`. Headings and cards reveal automatically. Add `data-reveal` for an extra element or `data-no-motion` to skip animation within a section. An image layer with `data-parallax="96"` moves up to 96 pixels across the scroll range. Effects respect the visitor's reduced-motion preference.

Run `npm run format` and `npm run build` before publishing. Preview the changed page and follow any links you edited.
