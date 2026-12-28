"use strict";

// Each roster image links to its original asset even if JavaScript is disabled.
// When the browser supports native dialogs, open it in an accessible lightbox.
(() => {
  const dialog = document.getElementById("epk-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const title = document.getElementById("epk-title");
  const image = document.getElementById("epk-image");
  const original = document.getElementById("epk-original");
  const close = document.getElementById("epk-close");
  const scroll = dialog.querySelector(".epk-image-scroll");
  let lastTrigger = null;
  document.querySelectorAll(".epk-preview").forEach(link => {
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (dialog.open) return;
      event.preventDefault();
      lastTrigger = link;
      title.textContent = link.dataset.epkName + " — Artist press kit";
      image.alt = link.dataset.epkName + " full electronic press kit";
      image.src = link.href;
      original.href = link.href;
      dialog.showModal();
      document.body.classList.add("epk-modal-open");
      scroll.scrollTop = 0;
      close.focus();
    });
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("epk-modal-open");
    image.removeAttribute("src");
    original.removeAttribute("href");
    lastTrigger?.focus();
    lastTrigger = null;
  });
})();
