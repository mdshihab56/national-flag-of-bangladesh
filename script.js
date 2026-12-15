
// Branded opening splash screen: remains visible for 3 seconds.
(() => {
  const splash = document.getElementById("splashScreen");
  if (!splash) return;
  window.setTimeout(() => {
    splash.classList.add("is-hidden");
    window.setTimeout(() => splash.remove(), 700);
  }, 3000);
})();

/* BIJOY / STUDIO — interactive tools */
"use strict";
const $ = (id) => document.getElementById(id);
const fmt = (n) => Number(n.toFixed(3)).toString();

function calculateDimensions() {
  const length = Math.max(0.001, Number($("length").value) || 10);
  const unit = $("unit").value;
  const width = length * 0.6;
  const radius = length * 0.2;
  const centre = length * 0.45;
  $("width").value = `${fmt(width)} ${unit}`;
  $("radius").value = `${fmt(radius)} ${unit}`;
  $("centre").value = `${fmt(centre)} ${unit}`;
  $("diameter").value = `${fmt(radius * 2)} ${unit}`;
  $("topDimension").textContent = `LENGTH / ${fmt(length)} ${unit}`;
  $("sideDimension").textContent = `WIDTH / ${fmt(width)} ${unit}`;
  $("previewFlag").setAttribute("aria-label", `Flag preview, ${fmt(length)} by ${fmt(width)} ${unit}`);
}
$("length").addEventListener("input", calculateDimensions);
$("unit").addEventListener("change", calculateDimensions);
document.querySelectorAll(".preset").forEach((button) => {
  button.addEventListener("click", () => {
    $("length").value = button.dataset.length;
    $("unit").value = button.dataset.unit;
    calculateDimensions();
  });
});

$("gridToggle").addEventListener("change", (event) => {
  $("previewGrid").style.display = event.target.checked ? "block" : "none";
});
$("measureToggle").addEventListener("change", (event) => {
  document.querySelectorAll(".measure").forEach((node) => {
    node.style.display = event.target.checked ? "block" : "none";
  });
});

function hexToRgb(hex) {
  const clean = hex.trim().replace(/^#/, "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return [0, 2, 4].map((index) => parseInt(clean.slice(index, index + 2), 16));
}
function rgbToCmyk(rgb) {
  const [r, g, b] = rgb.map((value) => value / 255);
  const k = 1 - Math.max(r, g, b);
  if (k >= 1) return "0%, 0%, 0%, 100%";
  return [
    ((1 - r - k) / (1 - k)) * 100,
    ((1 - g - k) / (1 - k)) * 100,
    ((1 - b - k) / (1 - k)) * 100,
    k * 100
  ].map((value) => `${Math.round(value)}%`).join(", ");
}
function updateColour(prefix) {
  const input = $(`${prefix}Hex`);
  const rgb = hexToRgb(input.value);
  if (!rgb) {
    input.setCustomValidity("Enter a valid six-digit HEX value, e.g. #006A4E.");
    input.reportValidity();
    return false;
  }
  input.setCustomValidity("");
  const hex = `#${input.value.replace(/^#/, "").toUpperCase()}`;
  input.value = hex;
  $(`${prefix}Rgb`).value = rgb.join(", ");
  $(`${prefix}Cmyk`).value = rgbToCmyk(rgb);
  $(`${prefix}Chip`).style.background = hex;
  return true;
}
function updateAllColours() {
  const greenOk = updateColour("green");
  const redOk = updateColour("red");
  if (!greenOk || !redOk) return;
  const green = $("greenHex").value;
  const red = $("redHex").value;
  $("previewFlag").style.background = green;
  $("previewDisc").style.background = red;
  $("heroFlag").style.background = green;
  $("heroFlag").querySelector(".flag-disc").style.background = red;
  $("materialFlag").style.background = green;
  $("materialDisc").style.background = red;
}
$("greenHex").addEventListener("change", updateAllColours);
$("redHex").addEventListener("change", updateAllColours);
$("greenHex").addEventListener("input", () => { if (hexToRgb($("greenHex").value)) updateAllColours(); });
$("redHex").addEventListener("input", () => { if (hexToRgb($("redHex").value)) updateAllColours(); });

document.querySelectorAll(".material-tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".material-tab").forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
    const mode = button.dataset.material;
    $("materialStage").className = `material-stage ${mode}`;
    $("materialLabel").textContent = {
      fabric: "TEXTILE SIMULATION / SOFT LIGHT",
      paper: "PAPER SIMULATION / MATTE SURFACE",
      screen: "SCREEN SIMULATION / PIXEL VIEW"
    }[mode];
  });
});

function getFlagSvg() {
  const green = $("greenHex").value.toUpperCase();
  const red = $("redHex").value.toUpperCase();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="600" viewBox="0 0 1000 600"><rect width="1000" height="600" fill="${green}"/><circle cx="450" cy="300" r="200" fill="${red}"/></svg>`;
}
$("exportSvg").addEventListener("click", () => {
  const blob = new Blob([getFlagSvg()], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "bangladesh-national-flag-10x6.svg";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
});
$("copySpecs").addEventListener("click", async () => {
  const length = Number($("length").value) || 10;
  const unit = $("unit").value;
  const lines = [
    "BANGLADESH NATIONAL FLAG — GEOMETRY SPECIFICATION",
    `Flag length: ${fmt(length)} ${unit}`,
    `Flag width: ${fmt(length * 0.6)} ${unit}`,
    `Red disc radius: ${fmt(length * 0.2)} ${unit}`,
    `Red disc diameter: ${fmt(length * 0.4)} ${unit}`,
    `Disc centre from hoist: ${fmt(length * 0.45)} ${unit}`,
    `Disc centre from top: ${fmt(length * 0.3)} ${unit}`,
    "Ratio: 10:6 (5:3)"
  ].join("\n");
  await copyText(lines, $("copySpecs"));
});
$("copyColours").addEventListener("click", async () => {
  const lines = [
    "BANGLADESH FLAG — DIGITAL COLOUR REFERENCES",
    `Green: ${$("greenHex").value} | RGB ${$("greenRgb").value} | CMYK ${$("greenCmyk").value}`,
    `Red: ${$("redHex").value} | RGB ${$("redRgb").value} | CMYK ${$("redCmyk").value}`,
    "Note: digital approximations; verify production colours against approved physical references."
  ].join("\n");
  await copyText(lines, $("copyColours"));
});
async function copyText(text, button) {
  const original = button.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "COPIED ✓";
  } catch {
    button.textContent = "COPY NOT AVAILABLE";
  }
  window.setTimeout(() => { button.textContent = original; }, 1800);
}

function updateResolution() {
  const inches = Math.max(0, Number($("printLength").value) || 0);
  const dpi = Number($("dpi").value);
  const pxLength = Math.round(inches * dpi);
  const pxWidth = Math.round(pxLength * 0.6);
  $("pixelOutput").textContent = `${pxLength.toLocaleString()} × ${pxWidth.toLocaleString()} px`;
}
$("printLength").addEventListener("input", updateResolution);
$("dpi").addEventListener("change", updateResolution);

function updateCountdown() {
  const now = new Date();
  let target = new Date(now.getFullYear(), 11, 16, 0, 0, 0);
  if (now >= target) target = new Date(now.getFullYear() + 1, 11, 16, 0, 0, 0);
  let remaining = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(remaining / 86400000); remaining %= 86400000;
  const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
  const minutes = Math.floor(remaining / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  $("days").textContent = String(days).padStart(3, "0");
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
  $("countdownLabel").textContent = `Counting down to 16 December ${target.getFullYear()}.`;
}

// Animate content when it enters the viewport; keep a no-observer fallback.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

calculateDimensions();
updateAllColours();
updateResolution();
updateCountdown();
window.setInterval(updateCountdown, 1000);
