/* The Whole Board · shared JS.
   Plain JavaScript, no framework, no build step. Two jobs:
   1. loadData(): fetch the JSON library.
   2. Source chips: every number is a door. */

async function loadData(names) {
  const out = {};
  await Promise.all(names.map(async n => {
    const res = await fetch(`data/${n}.json`);
    out[n] = await res.json();
  }));
  return out;
}

/* Confidence flag glyphs per Design System */
const CONF = { strong: "⬤ strong", moderate: "◐ moderate", weak: "○ flagged" };

/* Render a source chip. Usage: chipEl(sources, "src-rit-hoffman") */
function chipEl(sources, id) {
  const s = sources[id];
  const chip = document.createElement("button");
  chip.className = "chip";
  chip.type = "button";
  const flag = s ? (s.confidence === "strong" ? "⬤" : s.confidence === "moderate" ? "◐" : "○") : "○";
  chip.textContent = (s ? shortName(s.citation) : id) + " " + flag;
  chip.setAttribute("aria-label", "Show source: " + (s ? s.citation : id));
  chip.addEventListener("click", e => showPop(e, s));
  return chip;
}

function shortName(citation) {
  return citation.split(/[,;]/)[0].trim().slice(0, 34);
}

let popEl = null;
function showPop(e, s) {
  hidePop();
  if (!s) return;
  popEl = document.createElement("div");
  popEl.className = "chip-pop";
  popEl.setAttribute("role", "dialog");
  popEl.innerHTML =
    `<div>${escapeHtml(s.citation)}</div>` +
    `<div class="conf">${CONF[s.confidence] || s.confidence} · retrieved ${escapeHtml(s.retrieved)}</div>` +
    (s.url ? `<a href="${encodeURI(s.url)}" target="_blank" rel="noopener">open source ↗</a>` : "");
  document.body.appendChild(popEl);
  const r = e.target.getBoundingClientRect();
  popEl.style.left = Math.min(r.left + window.scrollX, window.innerWidth - 360) + "px";
  popEl.style.top = (r.bottom + window.scrollY + 8) + "px";
  setTimeout(() => document.addEventListener("click", hideOnOutside), 0);
}
function hideOnOutside(e) { if (popEl && !popEl.contains(e.target)) hidePop(); }
function hidePop() {
  if (popEl) { popEl.remove(); popEl = null; document.removeEventListener("click", hideOnOutside); }
}
function escapeHtml(t) {
  const d = document.createElement("div"); d.textContent = t ?? ""; return d.innerHTML;
}

/* Upgrade static chips: any <span class="chip" data-src="src-id"> becomes a live door */
function activateChips(sources) {
  document.querySelectorAll("[data-src]").forEach(el => {
    const live = chipEl(sources, el.dataset.src);
    el.replaceWith(live);
  });
}

/* Category colors for org types (pebble palette) */
const TYPE_COLORS = {
  nonprofit: "#4FC3C8",
  federal: "#5B7A99",
  state: "#D9A441",
  tribal: "#C0623B",
  academic: "#8FA678",
  coordination: "#E8896B"
};
