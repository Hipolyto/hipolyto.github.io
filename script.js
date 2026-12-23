"use strict";

const localTime = document.getElementById("local-time");
const utcTime = document.getElementById("utc-time");
const localZone = document.getElementById("local-zone");
const localFormatter = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const utcFormatter = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "UTC" });

localZone.textContent = localFormatter.resolvedOptions().timeZone.replaceAll("_", " ");

function updateClocks() {
  const now = new Date();
  localTime.textContent = localFormatter.format(now);
  utcTime.textContent = utcFormatter.format(now);
  localTime.dateTime = now.toISOString();
  utcTime.dateTime = now.toISOString();
}

updateClocks();
setInterval(updateClocks, 30000);

const accentButton = document.getElementById("accent-toggle");
accentButton.addEventListener("click", () => {
  const violet = accentButton.getAttribute("aria-pressed") !== "true";
  document.documentElement.dataset.accent = violet ? "violet" : "teal";
  accentButton.setAttribute("aria-pressed", String(violet));
});

const projectsDialog = document.getElementById("projects-dialog");
document.getElementById("open-projects").addEventListener("click", () => projectsDialog.showModal());
