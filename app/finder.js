// finder.js — renders the deal finder: search, filters, sorting, the
// cross-store comparison strip and the deal cards. Runs entirely in the
// browser from the static data in deals.js; it fetches nothing.

import { DEALS, STORES, CATEGORIES, COMPARE_GROUPS, CHECKED_NOTE } from "./deals.js";
import { discountPct, savedAmount, verdictFor, VERDICT_KEY } from "./verdict.js";

// Category glyphs: small inline SVG line icons, drawn by this file, so the
// cards have product imagery without loading any image from the network.
const ICONS = {
  "TVs": '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M9 21h6M12 17v4"/>',
  "Laptops": '<rect x="4" y="5" width="16" height="10" rx="1"/><path d="M2 19h20"/>',
  "Tablets": '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M11 17.5h2"/>',
  "Audio": '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/>',
  "Phones": '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18.5h2"/>',
  "Gaming": '<path d="M7 8h10a5 5 0 0 1 5 5c0 2.8-2 5-4.5 5-1.5 0-2.5-1-3.5-2h-4c-1 1-2 2-3.5 2C4 18 2 15.8 2 13a5 5 0 0 1 5-5Z"/><path d="M7 11v3M5.5 12.5h3M16 11.5h.01M18 13.5h.01"/>',
  "Smart Home": '<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/>',
  "E-Readers": '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M19 19H6a2 2 0 0 0-2 2"/>',
  "Wearables": '<circle cx="12" cy="12" r="6"/><path d="M10 8V4h4v4M10 20v-4h4v4"/>',
  "PC Parts": '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="10" y="10" width="4" height="4"/><path d="M9 6V3M15 6V3M9 21v-3M15 21v-3M6 9H3M6 15H3M21 9h-3M21 15h-3"/>',
  "Toys": '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/><path d="M15 4h5v5M4 15h5v5"/>',
};

function iconFor(category) {
  const inner = ICONS[category] || ICONS["Toys"];
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
}

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const state = {
  query: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  sort: "discount",
  realOnly: false,
};

const grid = document.getElementById("deal-grid");
const countEl = document.getElementById("result-count");
const emptyEl = document.getElementById("empty-state");

function visibleDeals() {
  const q = state.query.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (state.realOnly && verdictFor(d).level !== "real") return false;
    if (q && (d.product + " " + d.store + " " + d.category).toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
  const by = {
    discount: (a, b) => discountPct(b) - discountPct(a) || a.sale - b.sale,
    priceAsc: (a, b) => a.sale - b.sale,
    priceDesc: (a, b) => b.sale - a.sale,
    saving: (a, b) => savedAmount(b) - savedAmount(a),
    store: (a, b) => a.store.localeCompare(b.store) || discountPct(b) - discountPct(a),
  };
  return list.slice().sort(by[state.sort] || by.discount);
}

function cardHtml(d) {
  const pct = discountPct(d);
  const v = verdictFor(d);
  return (
    '<article class="card" data-id="' + d.id + '">' +
    '<div class="card-top"><span class="tile" data-cat="' + d.category + '">' + iconFor(d.category) + '</span>' +
    '<span class="pct">−' + pct + '%</span></div>' +
    '<h3>' + escapeHtml(d.product) + '</h3>' +
    '<p class="store">' + escapeHtml(d.store) + ' · ' + escapeHtml(d.category) + '</p>' +
    '<p class="prices"><span class="sale">' + money(d.sale) + '</span>' +
    '<span class="usual">' + money(d.usual) + '</span>' +
    '<span class="save">save ' + money(savedAmount(d)) + '</span></p>' +
    '<p class="verdict verdict-' + v.level + '"><strong>' + v.label + '</strong> — ' + escapeHtml(d.note) + '</p>' +
    '<p class="checked">Checked ' + CHECKED_AT_SHORT + ' · Source: ' + escapeHtml(d.source) + '</p>' +
    '<a class="cta" href="' + escapeHtml(d.url) + '" target="_blank" rel="noopener">View at ' + escapeHtml(d.store) + ' →</a>' +
    "</article>"
  );
}

const CHECKED_AT_SHORT = "28 Nov 2026";

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function render() {
  const list = visibleDeals();
  grid.innerHTML = list.map(cardHtml).join("");
  countEl.textContent = list.length + " deal" + (list.length === 1 ? "" : "s") + " · " +
    list.filter((d) => verdictFor(d).level === "real").length + " real deals";
  emptyEl.hidden = list.length !== 0;
}

function renderStats() {
  const real = DEALS.filter((d) => verdictFor(d).level === "real").length;
  const avg = Math.round(DEALS.reduce((s, d) => s + discountPct(d), 0) / DEALS.length);
  const biggest = Math.max.apply(null, DEALS.map((d) => discountPct(d)));
  document.getElementById("stat-deals").textContent = DEALS.length;
  document.getElementById("stat-stores").textContent = new Set(DEALS.map((d) => d.store)).size;
  document.getElementById("stat-real").textContent = real;
  document.getElementById("stat-avg").textContent = avg + "%";
  document.getElementById("stat-saved").textContent = "−" + biggest + "%";
}

function renderCompare() {
  const host = document.getElementById("compare-list");
  host.innerHTML = COMPARE_GROUPS.map((g) => {
    const best = Math.min.apply(null, g.rows.map((r) => r.sale));
    const rows = g.rows.map((r) =>
      '<tr class="' + (r.sale === best ? "best" : "") + '"><td>' + escapeHtml(r.store) + '</td>' +
      '<td>' + money(r.sale) + '</td><td>' + money(r.usual) + '</td>' +
      '<td>−' + Math.round((1 - r.sale / r.usual) * 100) + '%</td>' +
      '<td>' + (r.sale === best ? "★ Best price" : "") + "</td></tr>"
    ).join("");
    return (
      '<div class="compare-card"><h3>' + escapeHtml(g.product) + '</h3>' +
      '<table><thead><tr><th>Store</th><th>Sale</th><th>Usual</th><th>Off</th><th></th></tr></thead>' +
      "<tbody>" + rows + "</tbody></table>" +
      '<p class="takeaway">' + escapeHtml(g.takeaway) + "</p></div>"
    );
  }).join("");
}

function renderVerdictKey() {
  document.getElementById("verdict-key").innerHTML = VERDICT_KEY.map((v) =>
    '<li><span class="verdict verdict-' + v.level + '"><strong>' + v.label + "</strong></span> " + escapeHtml(v.text) + "</li>"
  ).join("");
}

function fillSelect(id, values) {
  const el = document.getElementById(id);
  values.forEach((v) => {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    el.appendChild(opt);
  });
}

fillSelect("filter-category", ["All"].concat(CATEGORIES));
fillSelect("filter-store", ["All"].concat(STORES));

document.getElementById("search").addEventListener("input", (e) => { state.query = e.target.value; render(); });
document.getElementById("filter-category").addEventListener("change", (e) => { state.category = e.target.value; render(); });
document.getElementById("filter-store").addEventListener("change", (e) => { state.store = e.target.value; render(); });
document.getElementById("filter-discount").addEventListener("change", (e) => { state.minDiscount = Number(e.target.value); render(); });
document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
document.getElementById("real-only").addEventListener("change", (e) => { state.realOnly = e.target.checked; render(); });
document.getElementById("reset-filters").addEventListener("click", () => {
  state.query = ""; state.category = "All"; state.store = "All";
  state.minDiscount = 0; state.sort = "discount"; state.realOnly = false;
  document.getElementById("search").value = "";
  document.getElementById("filter-category").value = "All";
  document.getElementById("filter-store").value = "All";
  document.getElementById("filter-discount").value = "0";
  document.getElementById("sort").value = "discount";
  document.getElementById("real-only").checked = false;
  render();
});

document.getElementById("checked-note").textContent = CHECKED_NOTE;
renderStats();
renderCompare();
renderVerdictKey();
render();
