# KedarFly

This site has 17 pages. Start with the table below, edit the named file, then refresh your preview. You can change text, prices, photos and colors with a basic text editor.

## Run locally

```sh
npm install
npm run dev
```

Open [the local preview](http://127.0.0.1:4173/). Leave the terminal running. Saving changes under `src/` or `public/` rebuilds the site. Refresh the browser to see them. Press Ctrl+C in the terminal to stop it.

## Where to make changes

| To change | Open |
| --- | --- |
| Homepage headline, photo, or buttons | [Homepage hero](src/pages/home/sections/hero.html) |
| Homepage featured packages | [Featured packages](src/pages/home/sections/featured-packages.html) |
| Package prices, contact numbers, and email | [Site settings](src/settings.json) |
| A package itinerary | Open the package's folder in [pages](src/pages/) and look for its itinerary section |
| A blog article | Open its folder under [blog](src/pages/blog/), then open `sections/` |
| Main navigation or footer | [Header](src/shared/header.html) or [footer](src/shared/footer.html) |
| Links in the All Pages menu | [Menu links](src/global/menu-links.js) |
| Brand colors | [Theme](src/global/theme.css) |
| Site-wide menu and header styling | [Site styles](src/global/site.css) |
| Styling or behavior on one page | `style.css` or `script.js` beside that page's template |
| Replace or add a photo | Put it in [public/images](public/images/) and use `/images/your-photo.jpg` in the section |

### Example: edit the homepage headline

1. Open [the hero section](src/pages/home/sections/hero.html).
2. Find the `<h1>` heading. Change the words between the opening and closing tags.
3. Save the file and refresh the preview. For a new photo, change the image's `src` and update its `alt` description.

Each page's `template.html` lists its sections in display order. An `<!-- include: ./sections/hero.html -->` comment tells the build which file to insert there. Edit the linked section to change its contents. The `{{settings.kedarnathPrice}}` placeholders use values from the settings file.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Builds the site and keeps rebuilding as you edit |
| `npm run build` | Generates the site in `dist/` for static hosting |
| `npm run format` | Formats the source with Prettier |
| `npm run format:check` | Checks formatting without editing files |

Work in `src/` and `public/`. The build regenerates pages in `dist/`. For the project structure and behavior, see [CONTEXT.md](CONTEXT.md).
