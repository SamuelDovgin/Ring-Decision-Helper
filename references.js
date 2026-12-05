const catalogById = new Map(catalog.map((ring) => [ring.id, ring]));
const referenceDefaults = {
  source: "catalog",
  family: "",
  shape: "",
  metal: "",
  orientation: "",
  emeraldDiamond: false,
};

function catalogFor(filters = {}) {
  return catalog.filter(
    (ring) =>
      (!filters.family || ring.family === filters.family) &&
      (!filters.shape || ring.shape === filters.shape) &&
      (!filters.metal || ring.metal === filters.metal) &&
      (!filters.detail || ring.detail === filters.detail) &&
      (!filters.orientation || ring.orientation === filters.orientation) &&
      (!filters.emeraldDiamond ||
        (ring.family !== "color" && ring.shape === "emerald")),
  );
}

function referenceUrl(id) {
  const url = new URL(location.href);
  url.hash = "reference=" + id;
  return url.href;
}

function catalogCredit(ring) {
  return `Messi Jewelry · PDF p. ${ring.page} · ${ring.sku}`;
}

function catalogImage(ring, loading = "lazy") {
  return `<img src="${ring.image}" alt="${esc(ring.title)}" loading="${loading}" decoding="async">`;
}

function ringReferenceButton(filters, label = "Browse these references →") {
  return `<button onclick='openReferences(${JSON.stringify(filters)})'>${label}</button>`;
}

function catalogCard(ring) {
  const key = "catalog-" + ring.id;
  return `<article class="card catalog-card">${heartBtn(key, `toggleCatalog('${ring.id}')`)}
    <button class="art" aria-label="View ${esc(ring.title)}" onclick="openCatalog('${ring.id}')">${catalogImage(ring)}</button>
    <div class="cardbody"><h3>${esc(ring.title)}</h3><p class="photofoot">${catalogCredit(ring)}</p></div>
  </article>`;
}

function catalogSection(title, filters, detail = "") {
  let rings = catalogFor({ ...filters, detail });
  if (detail && rings.length < 4) {
    const related = catalogFor(filters).filter((ring) => !rings.includes(ring));
    rings = [...rings, ...related];
  }
  if (!rings.length) return "";
  return `<section class="reference-section">
    <div class="reference-heading"><div><h3>${title}</h3><p>Messi Jewelry catalog references</p></div>${ringReferenceButton(filters)}</div>
    <div class="grid reference-grid">${rings.slice(0, 4).map(catalogCard).join("")}</div>
  </section>`;
}

function openReferences(filters = {}) {
  state.references = { ...referenceDefaults, ...filters };
  state.referenceLimit = 24;
  go("photos");
}

function setReferenceFilter(key, value) {
  if (key === "source") state.references = { ...referenceDefaults };
  state.references[key] = value;
  if (key === "shape")
    state.references.emeraldDiamond = value === "emerald-diamond";
  state.referenceLimit = 24;
  render();
  document.getElementById("reference-" + key)?.focus({ preventScroll: true });
}

function referenceFilter(key, label, choices, value) {
  return `<label>${label}<select id="reference-${key}" aria-label="${label}" onchange="setReferenceFilter('${key}',this.value)">${options(choices, value)}</select></label>`;
}

function photoPage() {
  const filters = state.references;
  const retailer = filters.source === "retailer";
  const title = heading(
    "",
    "Real ring references",
    "Browse the Messi Jewelry catalog and retailer examples. Save the references you want to show a jeweler.",
  );
  const source = referenceFilter(
    "source",
    "Source",
    [
      ["catalog", "Messi Jewelry catalog"],
      ["retailer", "Retailer references"],
    ],
    filters.source,
  );
  if (retailer) {
    const category = referenceFilter(
      "family",
      "Category",
      [
        ["", "All categories"],
        ...families.map(({ id, name }) => [id, name]),
        ["fit", "Wedding-band fit"],
        ["guide", "Comparison charts"],
      ],
      filters.family,
    );
    const cards = photos.flatMap((photo, index) =>
      !filters.family || filters.family === photo[1]
        ? [photoCard(photo, index)]
        : [],
    );
    return `${title}<div class="controls reference-controls">${source}${category}<button onclick="openReferences({source:'retailer'})">Reset filters</button></div>
      ${cards.length ? `<div class="grid">${cards.join("")}</div>` : `<div class="empty">No retailer references match this category.</div>`}`;
  }
  const filterShape = filters.emeraldDiamond
    ? "emerald-diamond"
    : filters.shape;
  const controls = [
    source,
    referenceFilter(
      "family",
      "Style",
      [
        ["", "All styles"],
        ...families.map(({ id, name }) => [id, name]),
        ["fit", "Wedding bands & stacks"],
      ],
      filters.family,
    ),
    referenceFilter(
      "shape",
      "Center shape",
      [
        ["", "All shapes"],
        ["emerald-diamond", "Emerald-cut diamond"],
        ...shapes.map(([id, name]) => [
          id,
          id === "emerald" ? "Emerald cut, any stone" : name,
        ]),
      ],
      filterShape,
    ),
    referenceFilter(
      "metal",
      "Metal tone",
      [
        ["", "All tones"],
        ["yellow", "Yellow tone"],
        ["white", "White tone"],
        ["rose", "Rose tone"],
      ],
      filters.metal,
    ),
    referenceFilter(
      "orientation",
      "Orientation",
      [
        ["", "All orientations"],
        ["north", "North–south"],
        ["east", "East–west"],
      ],
      filters.orientation,
    ),
  ];
  const rings = catalogFor({
    ...filters,
    shape: filters.emeraldDiamond ? "emerald" : filters.shape,
  });
  const visible = rings.slice(0, state.referenceLimit);
  return `${title}<div class="controls reference-controls">${controls.join("")}<button onclick="openReferences()">Reset filters</button></div>
    <p class="count" role="status">Showing ${visible.length} of ${rings.length} catalog references</p>
    ${rings.length ? `<div class="grid catalog-grid">${visible.map(catalogCard).join("")}</div>` : `<div class="empty">No catalog images match those filters.</div>`}
    ${rings.length > visible.length ? '<div class="more"><button onclick="showMoreReferences()">Show 24 more</button></div>' : ""}
    <p class="small reference-attribution">Images from the Messi Jewelry March 2026 catalog. Style, cut and metal-tone labels describe the images. Check the catalog model number with the supplier for specifications.</p>`;
}

function showMoreReferences() {
  const firstNewCard = state.referenceLimit;
  state.referenceLimit += 24;
  render();
  document
    .querySelectorAll(".catalog-grid .catalog-card .art")
    [firstNewCard]?.focus();
}

function toggleCatalog(id) {
  heart("catalog-" + id, { type: "catalog", id });
}

function openCatalog(id) {
  if (catalogById.has(id)) showDetail("catalog-" + id, { type: "catalog", id });
}

function catalogDetail(key, id) {
  const ring = catalogById.get(id);
  return `<div class="eyebrow">Messi Jewelry catalog</div><h2 id="detail-title">${esc(ring.title)}</h2>
    <div class="largeart catalog-detail">${catalogImage(ring, "eager")}</div>
    <p class="catalog-credit">${catalogCredit(ring)}</p><div class="toolbar">
      <button aria-pressed="${Boolean(favorites[key])}" onclick="toggleCatalog('${id}')">${favorites[key] ? "♥ Saved" : "♡ Save reference"}</button>
      <button onclick="copyReference('${id}')">Copy reference link</button>
      ${ring.shape ? `<button onclick="openSizer('${ring.shape}','','${ring.orientation}')">See sizes on a hand</button>` : ""}
    </div>`;
}

async function copyReference(id) {
  try {
    await navigator.clipboard.writeText(referenceUrl(id));
    toast("Reference link copied");
  } catch {
    const link = document.createElement("a");
    link.href = referenceUrl(id);
    link.textContent = "Open reference link";
    link.className = "pill";
    document.querySelector(".modalinner .toolbar").append(link);
    link.focus();
  }
}

function followReferenceLink() {
  const id = new URLSearchParams(location.hash.slice(1)).get("reference");
  const ring = catalogById.get(id);
  if (ring) {
    openReferences();
    openCatalog(ring.id);
  }
}
