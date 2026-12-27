(() => {
  "use strict";
  const config = window.CHITERA_DOWNLOADS || {};
  for (const button of document.querySelectorAll("[data-build]")) {
    const raw = config[button.dataset.build];
    if (typeof raw !== "string") continue;
    try {
      const url = new URL(raw);
      if (url.protocol !== "https:" || url.username || url.password) continue;
      const link = document.createElement("a");
      link.className = button.className + " ready";
      link.href = url.href;
      link.textContent = button.dataset.available;
      button.replaceWith(link);
    } catch { /* Invalid config stays disabled. */ }
  }
  const controls = document.querySelectorAll("[data-filter]");
  controls.forEach(button => button.addEventListener("click", () => {
    controls.forEach(other => other.setAttribute("aria-pressed", String(other === button)));
    document.querySelectorAll(".shot").forEach(shot => {
      shot.hidden = button.dataset.filter !== "all" && (button.dataset.filter === "desktop" ? shot.dataset.kind !== "desktop" : shot.dataset.kind === "desktop");
    });
  }));
  const dialog = document.getElementById("lightbox");
  if (dialog && typeof dialog.showModal === "function") {
    const img = dialog.querySelector("img"), fig = dialog.querySelector("figcaption");
    let opener;
    document.querySelectorAll("[data-shot]").forEach(button => button.addEventListener("click", () => {
      opener = button;
      img.src = button.dataset.shot;
      img.alt = fig.textContent = button.dataset.caption;
      dialog.showModal();
    }));
    dialog.querySelector("button").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => { img.removeAttribute("src"); opener?.focus(); });
  }
})();
