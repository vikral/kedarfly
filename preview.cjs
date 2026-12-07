const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

if (process.argv.includes("--watch-source")) {
  const { buildSite } = require("./scripts/build.cjs");
  buildSite();
  let pendingBuild;
  for (const folder of ["src", "public"]) {
    fs.watch(path.join(__dirname, folder), { recursive: true }, () => {
      clearTimeout(pendingBuild);
      pendingBuild = setTimeout(() => {
        try {
          buildSite();
          console.log("Changes built. Refresh your browser to see them.");
        } catch (error) {
          console.error(error.message);
        }
      }, 150);
    });
  }
}

const root = path.join(__dirname, "dist");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

http
  .createServer((request, response) => {
    let pathname;
    try {
      pathname = decodeURIComponent(
        new URL(request.url, "http://localhost").pathname,
      );
    } catch {
      response.writeHead(400).end();
      return;
    }
    let file = path.resolve(root, "." + pathname);
    if (file !== root && !file.startsWith(root + path.sep)) {
      response.writeHead(403).end();
      return;
    }
    if (fs.statSync(file, { throwIfNoEntry: false })?.isDirectory()) {
      file = path.join(file, "index.html");
    }
    const stream = fs.createReadStream(file);
    stream.on("error", () => response.writeHead(404).end("Page not found"));
    stream.on("open", () => {
      response.setHeader(
        "Content-Type",
        types[path.extname(file)] || "application/octet-stream",
      );
      stream.pipe(response);
    });
  })
  .listen(4173, "127.0.0.1", () =>
    console.log("Preview: http://127.0.0.1:4173/"),
  );
