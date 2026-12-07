import { groups } from "./menu-links.js";
const menu = document.createElement("details");
menu.className = "all-pages-menu";
menu.innerHTML =
  '<summary>All Pages</summary><nav aria-label="All pages"></nav>';
const navigation = menu.querySelector("nav");
const currentPath = location.pathname.replace(/\/$/, "") || "/";

for (const [name, pages] of Object.entries(groups)) {
  const group = document.createElement("section");
  const title = document.createElement("h2");
  title.textContent = name;
  group.append(title);
  for (const [label, path] of pages) {
    const link = document.createElement("a");
    link.href = path;
    link.textContent = label;
    if (path === currentPath) link.setAttribute("aria-current", "page");
    group.append(link);
  }
  navigation.append(group);
}

document.body.append(menu);
const header = document.querySelector("body > header");
const headerToggle = header?.querySelector('button[aria-label="Open menu"]');
headerToggle?.addEventListener("click", () => {
  menu.open = !menu.open;
  headerToggle.setAttribute("aria-expanded", String(menu.open));
});

function syncHeader() {
  header?.classList.toggle("site-header-scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
