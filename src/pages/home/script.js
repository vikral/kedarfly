const journeyToggle = document.querySelector('[data-cursor="more"]');
const journeyList = journeyToggle?.parentElement.previousElementSibling;
const extraStops = [
  [
    "Gangotri",
    "3,048 m",
    "The origin of the holy Ganga, where the river roars down from glaciers amid towering peaks.",
    "gangotri",
  ],
  [
    "Guptkashi",
    "1,319 m",
    "A serene hill town wrapped in mist, the resting point before the final ascent to Kedarnath.",
    "guptkashi",
  ],
  [
    "Sonprayag",
    "1,829 m",
    "The roaring confluence where the trek to the abode of Shiva truly begins.",
    "sonprayag",
  ],
  [
    "Kedarnath",
    "3,584 m",
    "The abode of Lord Shiva, one of the twelve Jyotirlingas, framed by eternal Himalayan snows.",
    "kedarnath",
  ],
  [
    "Badrinath",
    "3,133 m",
    "The seat of Lord Vishnu beside the warm Tapt Kund, last of the four sacred Dhams.",
    "badrinath",
  ],
  [
    "Mana Village",
    "3,219 m",
    "India's last village before Tibet, steeped in Mahabharata legend and deep Himalayan calm.",
    "mana",
  ],
];

if (journeyList?.lastElementChild) {
  const model = journeyList.lastElementChild;
  const rows = extraStops.map(
    ([name, elevation, description, image], index) => {
      const row = model.cloneNode(true);
      row.hidden = true;
      row.querySelector("h3").textContent = name;
      row.querySelector("img").src = "/images/journey-" + image + ".png";
      row.querySelector("img").alt = name;
      for (const element of row.querySelectorAll("p, span")) {
        const content = element.textContent.trim();
        if (content === "05")
          element.textContent = String(index + 6).padStart(2, "0");
        if (content === "1,352 m") element.textContent = elevation;
        if (content.startsWith("The 'Kashi of the North'"))
          element.textContent = description;
      }
      journeyList.append(row);
      return row;
    },
  );

  journeyToggle.setAttribute("aria-expanded", "false");
  journeyToggle.addEventListener("click", () => {
    const expand = rows[0].hidden;
    rows.forEach((row) => {
      row.hidden = !expand;
    });
    journeyToggle.setAttribute("aria-expanded", String(expand));
    journeyToggle.textContent = expand
      ? "Collapse the Journey ↑"
      : "Continue the Pilgrimage ↓";
  });
}
