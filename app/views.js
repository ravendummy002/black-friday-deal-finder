// HTML for DealScout's pages. Every value from the data is escaped before it lands
// in the page, so a deal title can never break the markup.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const pct = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const when = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

// The "is it really a deal" signal: depth of the cut, not marketing.
// 40%+ off is a real deal, 25–39% a solid one, under 25% a mild cut worth a second look.
export function verdict(d) {
  const p = pct(d);
  if (p >= 40) return { label: "Real deal — 40%+ off", cls: "strong" };
  if (p >= 25) return { label: "Solid deal", cls: "solid" };
  return { label: "Mild deal — check before buying", cls: "mild" };
}

export function card(d) {
  const v = verdict(d);
  return `<li class="card">
  <div class="card-top"><span class="store-badge">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <div class="prices"><span class="now">${usd(d.price)}</span><span class="was"><s>${usd(d.was)}</s></span><span class="off">${pct(d)}% off</span></div>
  <div class="save">You save ${usd(saved(d))}</div>
  <div class="verdict ${v.cls}">${escape(v.label)}</div>
  <div class="checked">Price checked ${when(d.checked)}</div>
  <a class="store-link" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} &rarr;</a>
</li>`;
}

export function listPage(deals, state, stats) {
  const cats = [...new Set(deals.map((d) => d.category))];
  const stores = [...new Set(deals.map((d) => d.store))];
  return `<section class="stats" aria-label="Board totals">
  <div class="stat"><b>${stats.total}</b><span>verified deals</span></div>
  <div class="stat"><b>${stats.avgOff}%</b><span>average discount</span></div>
  <div class="stat"><b>${usd(stats.biggestSave)}</b><span>biggest single saving</span></div>
  <div class="stat"><b>${stats.stores}</b><span>stores covered</span></div>
</section>
<section class="controls" aria-label="Find a deal">
  <div class="controls-row">
    <input class="search" type="search" placeholder="Search deals — try “airpods”, “TV” or “LEGO”" value="${escape(state.q)}" aria-label="Search deals">
    <select class="store-filter" aria-label="Filter by store">
      <option value="">All stores</option>
      ${stores.map((s) => `<option ${state.store === s ? "selected" : ""}>${escape(s)}</option>`).join("")}
    </select>
    <select class="discount-filter" aria-label="Filter by discount">
      <option value="0" ${state.minOff === 0 ? "selected" : ""}>Any discount</option>
      <option value="25" ${state.minOff === 25 ? "selected" : ""}>25% off or more</option>
      <option value="40" ${state.minOff === 40 ? "selected" : ""}>40% off or more</option>
      <option value="50" ${state.minOff === 50 ? "selected" : ""}>50% off or more</option>
    </select>
    <select class="sort" aria-label="Sort deals">
      <option value="off" ${state.sort === "off" ? "selected" : ""}>Biggest discount first</option>
      <option value="save" ${state.sort === "save" ? "selected" : ""}>Biggest saving first</option>
      <option value="price" ${state.sort === "price" ? "selected" : ""}>Lowest price first</option>
      <option value="az" ${state.sort === "az" ? "selected" : ""}>A to Z</option>
    </select>
  </div>
  <div class="chips" role="group" aria-label="Filter by category">
    <button class="chip" data-cat="" aria-pressed="${state.cat === ""}">All categories</button>
    ${cats.map((c) => `<button class="chip" data-cat="${escape(c)}" aria-pressed="${state.cat === c}">${escape(c)}</button>`).join("")}
  </div>
  <p class="result-line" data-role="count"></p>
</section>
<ul class="grid" data-role="grid"></ul>`;
}

export function detailPage(d) {
  const v = verdict(d);
  return `<article class="detail">
  <p><a class="back" href="#/">&larr; All deals</a></p>
  <div class="card-top"><span class="store-badge">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h1>${escape(d.title)}</h1>
  <div class="prices"><span class="now">${usd(d.price)}</span><span class="was">usually <s>${usd(d.was)}</s></span><span class="off">${pct(d)}% off</span></div>
  <p class="save">You save ${usd(saved(d))} at ${escape(d.store)}.</p>
  <div class="verdict ${v.cls}">${escape(v.label)}</div>
  <div class="why"><b>Why this counts as a deal</b>${escape(d.note)}</div>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${pct(d)}% off — ${usd(saved(d))} saved</dd>
    <dt>Price checked</dt><dd>${when(d.checked)}</dd>
    <dt>Where it was read</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="store-link" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)} &rarr;</a></p>
  <p class="howto">Prices were checked on 28 November 2026 and can change or sell out. The link opens the product search at ${escape(d.store)} — confirm the price there before you buy.</p>
</article>`;
}

export function missingPage() {
  return `<article class="detail"><h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p></article>`;
}
