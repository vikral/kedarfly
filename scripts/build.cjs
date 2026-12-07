const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "src");
const output = path.join(root, "dist");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function applySettings(html, settings) {
  return html.replace(/\{\{settings\.(\w+)\}\}/g, (_, key) => {
    if (!Object.hasOwn(settings, key) || typeof settings[key] !== "string") {
      throw new Error("Missing text value in src/settings.json: " + key);
    }
    return escapeHtml(settings[key]);
  });
}

function renderTemplate(file, parents = []) {
  if (parents.includes(file)) {
    throw new Error("Circular HTML include: " + [...parents, file].join(" → "));
  }
  return fs
    .readFileSync(file, "utf8")
    .replace(
      /^([\t ]*)<!--\s*include:\s*([^\s]+)\s*-->[\t ]*$/gm,
      (_, indent, relativeFile) => {
        const partial = path.resolve(path.dirname(file), relativeFile);
        if (
          !partial.startsWith(source + path.sep) ||
          path.extname(partial) !== ".html"
        ) {
          throw new Error(
            "Invalid HTML include in " + file + ": " + relativeFile,
          );
        }
        return renderTemplate(partial, [...parents, file])
          .trimEnd()
          .split("\n")
          .map((line) => (line ? indent + line : line))
          .join("\n");
      },
    );
}

function buildPages(folder, settings, route = "") {
  const template = path.join(folder, "template.html");
  if (fs.existsSync(template)) {
    const destination = route === "home" ? output : path.join(output, route);
    fs.mkdirSync(destination, { recursive: true });
    fs.writeFileSync(
      path.join(destination, "index.html"),
      applySettings(renderTemplate(template), settings),
    );
    const assets = path.join(output, "page-assets", route);
    fs.mkdirSync(assets, { recursive: true });
    for (const file of ["style.css", "script.js"]) {
      fs.copyFileSync(path.join(folder, file), path.join(assets, file));
    }
  }
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      buildPages(
        path.join(folder, entry.name),
        settings,
        path.join(route, entry.name),
      );
    }
  }
}

function buildSite() {
  const settings = JSON.parse(
    fs.readFileSync(path.join(source, "settings.json"), "utf8"),
  );
  fs.cpSync(path.join(root, "public"), output, { recursive: true });
  fs.cpSync(path.join(source, "global"), path.join(output, "global"), {
    recursive: true,
  });
  fs.writeFileSync(
    path.join(output, "global", "settings.js"),
    "export default " + JSON.stringify(settings) + ";\n",
  );
  buildPages(path.join(source, "pages"), settings);
}

if (require.main === module) buildSite();
module.exports = { buildSite };
