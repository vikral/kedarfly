document.querySelectorAll("main button[aria-expanded]").forEach((button) => {
  const answer = button.nextElementSibling;
  if (!answer) return;
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    answer.hidden = !open;
    answer.classList.toggle("grid-rows-[0fr]", !open);
    answer.classList.toggle("grid-rows-[1fr]", open);
    answer.classList.toggle("pb-6", open);
    button.querySelector("svg")?.classList.toggle("rotate-180", open);
  });
});
