import settings from "./settings.js";

document.querySelectorAll("main form").forEach((form) => {
  function sendEnquiry(event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const details = [...new FormData(form)]
      .filter(([, value]) => value !== "")
      .map(([name, value]) => {
        const label =
          form.elements.namedItem(name)?.labels?.[0]?.textContent.trim() ||
          name;
        return label + ": " + value;
      });
    const message = [
      "Namaste KedarFly, I would like to enquire about a pilgrimage.",
      ...details,
    ].join("\n");
    window.location.href =
      "https://wa.me/" +
      settings.whatsAppNumber +
      "?text=" +
      encodeURIComponent(message);
  }
  form.addEventListener("submit", sendEnquiry);
  form
    .querySelector('button[data-cursor="WhatsApp"]')
    ?.addEventListener("click", sendEnquiry);
});
