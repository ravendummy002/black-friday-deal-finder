// DealScout: hash routes, live search and filters, sorting, stats.
//
//   #/            the board, with search + filters
//   #/deal/<id>   one deal, with its evidence
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { card, detailPage, listPage, missingPage } from "./views.js";

const app = document.getElementById("app");
const pct = (d) => Math.round((1 - d.price / d.was) * 100);

const state = { q: "", cat: "", store: "", minOff: 0, sort: "off" };

// A filtered board is shareable: ?q=tv&cat=TVs&store=Best+Buy&minOff=40&sort=save
// pre-sets the same controls a shopper would tap.
function readShareLink() {
  const params = new URLSearchParams(location.search);
  if (params.has("q")) state.q = params.get("q");
  if (params.has("cat")) state.cat = params.get("cat");
  if (params.has("store")) state.store = params.get("store");
  if (params.has("minOff")) state.minOff = Number(params.get("minOff")) || 0;
  if (params.has("sort")) state.sort = params.get("sort");
}
readShareLink();

function stats() {
  const total = deals.length;
  const avgOff = Math.round(deals.reduce((s, d) => s + pct(d), 0) / total);
  const biggestSave = Math.max(...deals.map((d) => d.was - d.price));
  const stores = new Set(deals.map((d) => d.store)).size;
  return { total, avgOff, biggestSave, stores };
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter(
    (d) =>
      (state.cat === "" || d.category === state.cat) &&
      (state.store === "" || d.store === state.store) &&
      pct(d) >= state.minOff &&
      (q === "" || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)),
  );
  const by = {
    off: (a, b) => pct(b) - pct(a),
    save: (a, b) => b.was - b.price - (a.was - a.price),
    price: (a, b) => a.price - b.price,
    az: (a, b) => a.title.localeCompare(b.title),
  };
  return out.sort(by[state.sort] ?? by.off);
}

function paintGrid() {
  const grid = app.querySelector('[data-role="grid"]');
  const count = app.querySelector('[data-role="count"]');
  if (!grid) return;
  const shown = filtered();
  grid.innerHTML =
    shown.length === 0
      ? '<li class="empty">No deal matches those filters. Clear the search or pick another category.</li>'
      : shown.map(card).join("");
  count.textContent = `Showing ${shown.length} of ${deals.length} deals · prices checked 28 Nov 2026, 10:20 WIB`;
}

function renderList() {
  document.title = "DealScout — Real Black Friday 2026 Deals, Checked Today";
  app.innerHTML = listPage(deals, state, stats());
  const search = app.querySelector(".search");
  search.addEventListener("input", () => {
    state.q = search.value;
    paintGrid();
  });
  app.querySelector(".store-filter").addEventListener("change", (e) => {
    state.store = e.target.value;
    paintGrid();
  });
  app.querySelector(".discount-filter").addEventListener("change", (e) => {
    state.minOff = Number(e.target.value);
    paintGrid();
  });
  app.querySelector(".sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    paintGrid();
  });
  app.querySelectorAll(".chip").forEach((chip) =>
    chip.addEventListener("click", () => {
      state.cat = chip.dataset.cat;
      app.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      paintGrid();
    }),
  );
  paintGrid();
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealScout`;
    app.innerHTML = found ? detailPage(found) : missingPage();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
