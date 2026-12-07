const motionAllowed = window.matchMedia(
  "(prefers-reduced-motion: no-preference)",
);

function addScrollReveals() {
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("motion-visible");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -24px", threshold: 0.08 },
  );

  document
    .querySelectorAll(
      "main h1, main h2, main h3, main article, main blockquote, main [data-reveal]",
    )
    .forEach((element) => {
      if (element.closest("[data-no-motion]")) return;
      element.classList.add("motion-reveal");
      observer.observe(element);
    });
}

function addParallax() {
  const layers = [...document.querySelectorAll("[data-parallax]")];
  if (!layers.length) return;

  let frame = 0;
  function update() {
    frame = 0;
    for (const layer of layers) {
      const bounds = layer.parentElement.getBoundingClientRect();
      const range = window.innerHeight + bounds.height;
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - bounds.top) / range),
      );
      const distance = Number(layer.dataset.parallax);
      layer.style.setProperty(
        "--parallax-shift",
        (progress - 0.5) * distance + "px",
      );
    }
  }

  function scheduleUpdate() {
    if (!frame) frame = window.requestAnimationFrame(update);
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  update();
}

function addDecorativeCursor() {
  const cursor = document.querySelector("[data-decorative-cursor]");
  if (
    !cursor ||
    !window.matchMedia("(hover: hover) and (pointer: fine)").matches
  )
    return;
  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      cursor.style.setProperty("--cursor-x", event.clientX + "px");
      cursor.style.setProperty("--cursor-y", event.clientY + "px");
      cursor.classList.add("cursor-visible");
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", () => {
    cursor.classList.remove("cursor-visible");
  });
}

if (motionAllowed.matches) {
  addScrollReveals();
  addParallax();
  addDecorativeCursor();
}
