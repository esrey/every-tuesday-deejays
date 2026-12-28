"use strict";

const form = document.getElementById("booking-form");
const submit = document.getElementById("submit-button");
const status = document.getElementById("status");
const first = document.getElementById("first-available");
const roster = [...form.querySelectorAll("[data-dj]")];
const other = document.getElementById("other-dj");
const otherField = document.getElementById("other-dj-field");
const otherName = document.getElementById("other-dj-name");
const djError = document.getElementById("dj-error");
const date = document.getElementById("event-date");

const endpoint = form.getAttribute("action").trim();
const configured = /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(endpoint) && !endpoint.includes("YOUR_FORM_ID");
document.getElementById("preview-notice").hidden = configured;
submit.disabled = false;

function updateDateMinimum() {
  const today = new Date();
  date.min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
}
updateDateMinimum();
date.addEventListener("focus", updateDateMinimum);

function syncDJ(changed) {
  if (changed === first && first.checked) roster.forEach(input => { input.checked = false; });
  else if (changed && roster.includes(changed) && changed.checked) first.checked = false;
  else if (!changed && first.checked) roster.forEach(input => { input.checked = false; });

  const showOther = other.checked && !first.checked;
  otherField.hidden = !showOther;
  otherName.disabled = !showOther;
  otherName.required = showOther;
  if (first.checked || roster.some(input => input.checked)) {
    djError.hidden = true;
    first.removeAttribute("aria-invalid");
    roster.forEach(input => input.removeAttribute("aria-invalid"));
  }
}

[first, ...roster].forEach(input => input.addEventListener("change", () => syncDJ(input)));
// A homepage artist card may preselect a requested roster DJ.
const requestedDJ = new URLSearchParams(window.location.search).get("dj");
const matchedDJ = roster.find(input => input.value === requestedDJ && input !== other);
if (matchedDJ) {
  matchedDJ.checked = true;
  syncDJ(matchedDJ);
} else {
  syncDJ();
}
form.addEventListener("reset", () => setTimeout(() => {
  syncDJ();
  djError.hidden = true;
  [first, ...roster].forEach(input => input.removeAttribute("aria-invalid"));
}, 0));

function showStatus(message, type = "") {
  status.textContent = message;
  status.className = ["status", type].filter(Boolean).join(" ");
  status.focus();
}

let sending = false;
form.addEventListener("submit", async event => {
  event.preventDefault();
  if (sending) return;
  if (status.textContent) { status.textContent = ""; status.className = "status"; }
  updateDateMinimum();
  if (!form.reportValidity()) return;
  if (!first.checked && !roster.some(input => input.checked)) {
    djError.hidden = false;
    [first, ...roster].forEach(input => input.setAttribute("aria-invalid", "true"));
    roster[0].focus();
    return;
  }
  if (!configured) {
    showStatus("Preview complete. Your inquiry has not been sent because the booking form is not connected yet.", "error");
    return;
  }

  const data = new FormData(form);
  // Join checkbox groups into readable, complete values for notification emails.
  for (const name of ["Preferred DJs", "Preferred genres", "Equipment and services"]) {
    const values = data.getAll(name);
    if (values.length) data.set(name, values.join("; "));
  }
  sending = true;
  submit.disabled = true;
  form.setAttribute("aria-busy", "true");
  const oldLabel = submit.innerHTML;
  submit.textContent = "Sending inquiry…";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
      signal: controller.signal
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.error || result.errors?.length) {
      const message = result.errors?.map(error => error.message).filter(Boolean).join(" ") ||
        (typeof result.error === "string" ? result.error : "") ||
        "We could not send your inquiry. Please check your details and try again.";
      throw new Error(message);
    }
    // Do not report success if a proxy or other service returned unexpected HTML.
    if (result.ok !== true) throw new Error("We could not confirm delivery. Please contact the booking team before resubmitting.");
    form.reset();
    showStatus("Inquiry received! The booking team will review your details and contact you. Your booking is not confirmed yet.", "success");
  } catch (error) {
    const message = error.name === "AbortError" || error instanceof TypeError
      ? "We could not confirm delivery. Your answers are still here; please check your connection or contact the booking team before resubmitting."
      : error.message;
    showStatus(message, "error");
  } finally {
    clearTimeout(timeout);
    sending = false;
    submit.disabled = false;
    submit.innerHTML = oldLabel;
    form.removeAttribute("aria-busy");
  }
});
