// Size & specs: how a center stone looks on a hand, plus optional stone and
// setting preferences that are added to the jeweler brief.
//
// Face-up sizes are typical for well-cut diamonds at one carat. Length and
// width scale with the cube root of the weight, which tracks published
// carat-to-millimeter charts (1 ct round ≈ 6.5 mm, 2 ct ≈ 8.2 mm, 3 ct ≈ 9.4 mm).
// The hand view is schematic; only the stone, bands and finger width share a scale.

const oneCaratMM = {
  round: [6.5, 6.5],
  oval: [5.7, 7.7],
  emerald: [5, 7],
  cushion: [5.5, 5.5],
  pear: [5, 8],
  marquise: [5, 10],
  radiant: [5, 6.5],
  princess: [5.5, 5.5],
  asscher: [5.5, 5.5],
  heart: [6.5, 6.5],
};
const elongatedShapes = ["oval", "emerald", "pear", "marquise", "radiant"];
const caratSteps = [0.75, 1, 1.5, 2, 2.5, 3, 3.5, 4];
const ringSizes = Array.from({ length: 15 }, (_, i) => String(3 + i / 2));
const handTones = {
  sketch: ["Sketch", "#ece4da", "#d8cbbb", "#f6f0e9", "#c9b8a4"],
  light: ["Light", "#f0d2bd", "#dcb196", "#f8e1d1", "#c99b80"],
  medium: ["Medium", "#c68f6c", "#a97253", "#d7a585", "#8f5f43"],
  deep: ["Deep", "#7a4d34", "#5c3824", "#8f5e42", "#4a2d1d"],
};
const settingLooks = [
  ["prongs", "Prongs"],
  ["bezel", "Bezel rim"],
  ["halo", "Halo"],
];
const stoneTypes = [
  [
    "natural",
    "Natural diamond",
    "Formed in the earth. The hardest gemstone, made for everyday wear.",
    "Hardness 10",
    "white",
  ],
  [
    "lab",
    "Lab-grown diamond",
    "A real diamond grown above ground. Usually far less expensive than a natural diamond of the same size.",
    "Hardness 10",
    "white",
  ],
  [
    "moissanite",
    "Moissanite",
    "A different, very hard stone with more rainbow sparkle. Usually chosen by millimeter size.",
    "Hardness 9.25",
    "white",
  ],
  [
    "sapphire",
    "Sapphire",
    "Very durable. Classic deep blue, and also pink, yellow and teal.",
    "Hardness 9",
    "blue",
  ],
  [
    "emeraldGem",
    "Green emerald (gemstone)",
    "Rich green with natural inclusions. Softer, so a protective setting and gentle wear help.",
    "Hardness 7.5–8",
    "green",
  ],
  ["unsure", "Not sure yet", "Ask the jeweler to show a few side by side.", "", ""],
];
const colorGrades = [
  ["icy", "Icy white", "D–F", "Colorless"],
  ["white", "Bright white", "G–H", "Near colorless"],
  ["warm", "Soft warm white", "I–J", "Often looks white in yellow or rose gold"],
  ["unsure", "Not sure yet", "", "Compare a few grades in person"],
];
const gradeTints = {
  icy: ["#ffffff", "#dde7ee", "#a9b8c6", "#6a7985", "#f6f8fa", "#bcc7cf"],
  white: ["#ffffff", "#e5e7e4", "#b6b9b2", "#787b73", "#f7f7f4", "#c6c8c1"],
  warm: ["#fffcf2", "#efe5cb", "#c9b98f", "#8a7a55", "#f9f3e2", "#d8c9a2"],
};
const clarityGrades = [
  [
    "eye",
    "Eye-clean",
    "Nothing visible without magnification. Often VS2–SI1 in brilliant shapes, stone by stone.",
  ],
  ["high", "Very clean", "VS1 or better."],
  ["unsure", "Not sure yet", "Ask what looks eye-clean in the chosen shape."],
];
const accentChoices = [
  [
    "none",
    "Just the center stone",
    "A solitaire or bezel keeps the attention on one stone.",
    ["sol", "plain"],
  ],
  [
    "subtle",
    "A hint of sparkle",
    "A hidden halo or fine pavé supports the center.",
    ["accent", "hidden"],
  ],
  [
    "side",
    "Side stones",
    "Three-stone, baguettes or pear sides frame the center.",
    ["three", "baguette"],
  ],
  [
    "halo",
    "A halo",
    "A border of small diamonds makes the center look larger.",
    ["halo", "single"],
  ],
  ["open", "Open to any of these", "Let the favorites decide.", null],
];
const holdChoices = [
  ["prongs", "Prongs", "Small claws show the most of the stone.", ["sol", "plain"]],
  ["bezel", "Bezel", "A metal rim. Sleek and the most protective.", ["bezel", "full"]],
  ["unsure", "Not sure yet", "", null],
];
const heightChoices = [
  ["low", "Low", "Sleek and less likely to catch. A straight band may not sit flush."],
  ["medium", "Medium", "A balance of presence and everyday practicality."],
  ["high", "High", "More presence. A raised setting can leave room for a straight band."],
  ["unsure", "Not sure yet", "Decide with the jeweler's side-view CAD."],
];
const toneNames = { yellow: "Yellow", white: "White", rose: "Rose" };
const soloChoices = { stones: "unsure", accents: "open" };
const sizerDefaults = {
  shape: "",
  carat: 1.5,
  ratio: "1.50",
  orientation: "north",
  setting: "prongs",
  compare: "carat",
};

function specDefaults() {
  return {
    sizes: [],
    stones: [],
    color: "",
    clarity: "",
    accents: [],
    metals: [],
    hold: "",
    height: "",
    bandWidth: "",
    ringSize: "",
    budget: "",
    tone: "",
  };
}

function loadSpecs(stored) {
  const specs = specDefaults();
  if (!stored || typeof stored !== "object") return specs;
  for (const key of Object.keys(specs)) {
    if (key === "sizes") continue;
    if (Array.isArray(specs[key]))
      specs[key] = Array.isArray(stored[key])
        ? stored[key].filter((value) => typeof value === "string")
        : [];
    else if (typeof stored[key] === "string") specs[key] = stored[key];
  }
  specs.sizes = (Array.isArray(stored.sizes) ? stored.sizes : [])
    .filter((size) => size && oneCaratMM[size.shape] && Number(size.carat) > 0)
    .slice(0, 6);
  return specs;
}

const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
const mm1 = (n) => n.toFixed(1);
const isElongated = (shape) => elongatedShapes.includes(shape);
const fingerMM = (size) => 11.63 + 0.8128 * Number(size);
const labelFor = (list, id) => list.find((item) => item[0] === id)?.[1] || id;

function saveSpecs() {
  save("specs", ringSpecs);
}

function stoneMM(shape, carat, ratio = "") {
  let [w, l] = oneCaratMM[shape] || oneCaratMM.round;
  if (shape === "emerald" && Number(ratio) > 0) {
    const area = w * l;
    w = Math.sqrt(area / Number(ratio));
    l = w * Number(ratio);
  }
  const k = Math.cbrt(Number(carat) || 1);
  return [w * k, l * k];
}

function sizeDims(o) {
  const [w, l] = stoneMM(o.shape, o.carat, o.ratio);
  const east = o.orientation === "east" && isElongated(o.shape);
  const rim = o.setting === "halo" ? 1.4 : o.setting === "bezel" ? 0.8 : 0;
  return {
    w,
    l,
    rim,
    across: (east ? l : w) + 2 * rim,
    along: (east ? w : l) + 2 * rim,
  };
}

function dimsText(o) {
  const { w, l } = sizeDims(o);
  return o.shape === "round" ? `≈ ${mm1(w)} mm` : `≈ ${mm1(l)} × ${mm1(w)} mm`;
}

function tileDims(o) {
  const { w, l } = sizeDims(o);
  return o.shape === "round"
    ? `${mm1(w)} mm`
    : `${mm1(l)} × ${mm1(w)}<span class="unit"> mm</span>`;
}

function sizeName(o) {
  return `${Number(o.carat).toFixed(2)} ct ${shname(o.shape).toLowerCase()}${o.shape === "emerald" ? ` ${o.ratio}:1` : ""}`;
}

function sizeText(o) {
  const { w, l, rim } = sizeDims(o);
  const parts = [sizeName(o)];
  if (isElongated(o.shape))
    parts.push(o.orientation === "east" ? "east–west" : "north–south");
  parts.push(
    { prongs: "prong setting", bezel: "bezel setting", halo: "with a halo" }[
      o.setting
    ] || "prong setting",
  );
  const halo =
    o.setting === "halo"
      ? `; ≈ ${mm1(l + 2 * rim)} × ${mm1(w + 2 * rim)} mm with the halo`
      : "";
  return `${parts.join(", ")} (stone ${dimsText(o)}${halo})`;
}

function engagementBandMM() {
  return (
    {
      delicate: 1.6,
      classic: 2.2,
      bold: 3,
      match: clamp(Number(band.width) || 2, 1, 8),
    }[ringSpecs.bandWidth] || 2
  );
}

function ringSizeFor() {
  return ringSizes.includes(ringSpecs.ringSize) ? ringSpecs.ringSize : "6";
}

function sizerOptions(overrides = {}) {
  const s = { ...state.sizer, ...overrides };
  const shape = oneCaratMM[s.shape] ? s.shape : "round";
  const only = ringSpecs.stones.length === 1 ? ringSpecs.stones[0] : "";
  return {
    shape,
    carat: clamp(Number(s.carat) || 1.5, 0.5, 5),
    ratio: ratios.includes(s.ratio) ? s.ratio : "1.50",
    orientation: isElongated(shape) && s.orientation === "east" ? "east" : "north",
    setting: settingLooks.some(([id]) => id === s.setting) ? s.setting : "prongs",
    ringSize: ringSizeFor(),
    tone: handTones[ringSpecs.tone] ? ringSpecs.tone : "sketch",
    metal: ringSpecs.metals[0] || band.metal || "yellow",
    stone: only === "sapphire" ? "blue" : only === "emeraldGem" ? "green" : "white",
    bandW: engagementBandMM(),
  };
}

function gemOutline(shape, W, L) {
  const corner = { emerald: 0.23, asscher: 0.3, radiant: 0.2, princess: 0.035 }[
    shape
  ];
  if (corner !== undefined) {
    const x = W / 2,
      y = L / 2,
      c = corner * Math.min(x, y);
    return [
      [-x + c, -y],
      [x - c, -y],
      [x, -y + c],
      [x, y - c],
      [x - c, y],
      [-x + c, y],
      [-x, y - c],
      [-x, -y + c],
    ];
  }
  const raw = pathPoints(shape, 24);
  const xs = raw.map((p) => p[0]),
    ys = raw.map((p) => p[1]);
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    y0 = Math.min(...ys),
    y1 = Math.max(...ys);
  return raw.map(([u, v]) => [
    ((u - (x0 + x1) / 2) / (x1 - x0)) * W,
    ((v - (y0 + y1) / 2) / (y1 - y0)) * L,
  ]);
}

function densify(points, pieces) {
  return points.flatMap((p, i) => {
    const q = points[(i + 1) % points.length];
    return Array.from({ length: pieces }, (_, j) => [
      p[0] + ((q[0] - p[0]) * j) / pieces,
      p[1] + ((q[1] - p[1]) * j) / pieces,
    ]);
  });
}

function spaced(points, spacing) {
  const lengths = points.map((p, i) => {
    const q = points[(i + 1) % points.length];
    return Math.hypot(q[0] - p[0], q[1] - p[1]);
  });
  const total = lengths.reduce((a, b) => a + b, 0);
  const n = Math.max(8, Math.round(total / spacing));
  const out = [];
  let edge = 0,
    walked = 0;
  for (let i = 0; i < n; i++) {
    const target = (i * total) / n;
    while (walked + lengths[edge] < target) walked += lengths[edge++];
    const p = points[edge],
      q = points[(edge + 1) % points.length],
      t = (target - walked) / (lengths[edge] || 1);
    out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
  }
  return out;
}

function prongSpots(shape, outline, W, L) {
  const angles =
    shape === "pear"
      ? [0, 135, 225]
      : shape === "marquise"
        ? [0, 90, 180, 270]
        : shape === "heart"
          ? [60, 180, 300]
          : [45, 135, 225, 315];
  const dense = densify(outline, 3);
  return angles.map((a) => {
    const t = (a * Math.PI) / 180,
      dx = Math.sin(t),
      dy = -Math.cos(t);
    let best = dense[0],
      score = -2;
    for (const q of dense) {
      const nx = q[0] / (W / 2),
        ny = q[1] / (L / 2),
        s = (nx * dx + ny * dy) / (Math.hypot(nx, ny) || 1);
      if (s > score) [best, score] = [q, s];
    }
    return best;
  });
}

function melee(x, y, r) {
  const cx = x.toFixed(1),
    cy = y.toFixed(1);
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#d6e0e8" stroke="#8a9cab" stroke-width=".6"/><circle cx="${cx}" cy="${cy}" r="${(r * 0.55).toFixed(1)}" fill="#f5f8fb"/><path d="M${cx} ${(y - r * 0.9).toFixed(1)}V${(y + r * 0.9).toFixed(1)}M${(x - r * 0.9).toFixed(1)} ${cy}H${(x + r * 0.9).toFixed(1)}" stroke="#b9c7d2" stroke-width=".5"/>`;
}

// Top-down hand, fingers pointing up. Units are tenths of a millimeter.
function handArt(o, mini = false) {
  const id = "h" + ++seq;
  const tone = handTones[o.tone] || handTones.sketch;
  const m = metalTones[o.metal] || metalTones.yellow;
  const her = metalTones[band.metal] || metalTones.yellow;
  const F = fingerMM(o.ringSize) * 10;
  const cx = 180,
    ringY = 330,
    webY = 436,
    bg = "#f3eee6";
  const gap = Math.max(7, F * 0.055);
  const fingers = [
    [cx - F / 2 - gap - F * 1.04, F * 1.04, 104],
    [cx - F / 2, F, 116],
    [cx + F / 2 + gap, F * 0.86, 132],
  ];
  const eW = o.bandW * 10,
    hW = clamp(Number(band.width) || 2, 1, 8) * 10,
    hY = ringY + eW / 2 + hW / 2 + 2;
  const [w, l] = stoneMM(o.shape, o.carat, o.ratio).map((v) => v * 10);
  const d = sizeDims(o);
  const rot = o.orientation === "east" && isElongated(o.shape) ? 90 : 0;
  const x1 = cx - F / 2 - 3,
    x2 = cx + F / 2 + 3,
    bow = F * 0.06;
  const bandPath = (y, h) =>
    `M${x1} ${y - h / 2} Q${cx} ${y - h / 2 + bow} ${x2} ${y - h / 2} L${x2} ${y + h / 2} Q${cx} ${y + h / 2 + bow} ${x1} ${y + h / 2}Z`;
  const label = `${sizeName(o)}, ${dimsText(o).replace("≈ ", "about ")}, on a US size ${o.ringSize} finger`;
  let s = `<svg viewBox="${mini ? `${cx - 130} ${ringY - 130} 260 260` : "0 84 360 372"}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label)}"><defs><linearGradient id="${id}f" x1="0" x2="1"><stop stop-color="${tone[2]}"/><stop offset=".2" stop-color="${tone[1]}"/><stop offset=".5" stop-color="${tone[3]}"/><stop offset=".8" stop-color="${tone[1]}"/><stop offset="1" stop-color="${tone[2]}"/></linearGradient><linearGradient id="${id}m" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${m[3]}"/><stop offset=".45" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient><linearGradient id="${id}b" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${her[3]}"/><stop offset=".45" stop-color="${her[1]}"/><stop offset="1" stop-color="${her[2]}"/></linearGradient><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${m[1]}"/><stop offset=".5" stop-color="${m[3]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient><filter id="${id}s" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter></defs><rect x="-200" y="-100" width="760" height="700" fill="${bg}"/><rect x="-200" y="${webY - gap}" width="760" height="300" fill="${tone[1]}"/>`;
  const crease = (left, width, y) =>
    [0, 9]
      .map(
        (dy) =>
          `<path d="M${left + width * 0.3} ${y + dy} Q${left + width / 2} ${y + dy - 6} ${left + width * 0.7} ${y + dy}" fill="none" stroke="${tone[4]}" stroke-width="2" stroke-linecap="round" opacity=".5"/>`,
      )
      .join("");
  fingers.forEach(([left, width, creaseY], i) => {
    const right = left + width,
      mid = left + width / 2;
    // The little finger is shorter, so its tip and nail show in the view.
    const tip = i === 2 ? Math.max(ringY - 1.3 * F, 100) : -100;
    const outline =
      i === 2
        ? `M${left} ${webY} V${tip + width * 0.55} C${left} ${tip + width * 0.1} ${left + width * 0.15} ${tip} ${mid} ${tip} C${right - width * 0.15} ${tip} ${right} ${tip + width * 0.1} ${right} ${tip + width * 0.55} V${webY}`
        : `M${left} ${webY} V${tip} M${right} ${tip} V${webY}`;
    s += `<path d="${i === 2 ? outline + "Z" : `M${left} ${webY} V${tip} H${right} V${webY}Z`}" fill="url(#${id}f)"/><path d="${outline}" fill="none" stroke="${tone[4]}" stroke-width="1.4" opacity=".45"/>`;
    if (i === 2) {
      const nl = mid - width * 0.29,
        nr = mid + width * 0.29,
        nt = tip + width * 0.09,
        nb = tip + width * 0.64;
      s += `<path d="M${nl} ${nb} V${nt + width * 0.2} Q${nl} ${nt} ${mid} ${nt} Q${nr} ${nt} ${nr} ${nt + width * 0.2} V${nb} Q${mid} ${nb + width * 0.07} ${nl} ${nb}Z" fill="${tone[3]}" stroke="${tone[4]}" stroke-width="1.4" opacity=".9"/>`;
      if (!mini) s += crease(left, width, tip + width * 0.85);
    } else if (!mini) s += crease(left, width, creaseY);
  });
  for (const x of [cx - F / 2 - gap / 2, cx + F / 2 + gap / 2])
    s += `<circle cx="${x}" cy="${webY - gap}" r="${gap / 2}" fill="${bg}"/>`;
  s += `<path d="${bandPath(hY, hW)}" fill="url(#${id}b)" stroke="${her[0]}" stroke-width="1.2"/>`;
  if (["pave", "channel", "eternity"].includes(band.style)) {
    const step = Math.max(hW * 0.8, 9),
      r = Math.min(hW * 0.32, 7);
    for (let x = x1 + step; x < x2 - step / 2; x += step) {
      const t = (x - cx) / (x2 - cx);
      s += melee(x, hY + (bow / 2) * (1 - t * t), r);
    }
  }
  s += `<path d="${bandPath(ringY, eW)}" fill="url(#${id}m)" stroke="${m[0]}" stroke-width="1.2"/>`;
  s += `<ellipse cx="${cx + 6}" cy="${ringY + 9}" rx="${(d.across * 10) / 2}" ry="${(d.along * 10) / 2}" fill="#2a1d10" opacity=".16" filter="url(#${id}s)"/>`;
  s += `<g transform="translate(${cx} ${ringY}) rotate(${rot})">`;
  const outline = gemOutline(o.shape, w, l);
  if (o.setting === "halo") {
    const ring = densify(gemOutline(o.shape, w + 14, l + 14), 4);
    s += `<polygon points="${pts(ring)}" fill="none" stroke="url(#${id}g)" stroke-width="15" stroke-linejoin="round"/>`;
    for (const [x, y] of spaced(ring, 12.2)) s += melee(x, y, 5.5);
  } else if (o.setting === "bezel") {
    s += `<polygon points="${pts(gemOutline(o.shape, w + 16, l + 16))}" fill="url(#${id}g)" stroke="${m[0]}" stroke-width="1.2" stroke-linejoin="round"/>`;
  }
  s += facets(o.shape, outline, o.stone);
  if (o.setting !== "bezel")
    for (const [x, y] of prongSpots(o.shape, outline, w, l))
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${o.setting === "halo" ? 3.6 : 5}" fill="url(#${id}g)" stroke="${m[0]}" stroke-width=".7"/>`;
  return s + "</g></svg>";
}

function gemIcon(shape, col, ratio = "") {
  const [w, l] = stoneMM(shape, 1, ratio),
    k = 58 / Math.max(w, l);
  return `<svg viewBox="-40 -40 80 80" aria-hidden="true">${facets(shape, gemOutline(shape, w * k, l * k), col)}</svg>`;
}

function sizeKey(o) {
  return [
    o.shape,
    Number(o.carat).toFixed(2),
    o.shape === "emerald" ? o.ratio : "",
    isElongated(o.shape) ? o.orientation : "north",
    o.setting,
  ].join("|");
}

function savedSizeIndex(o) {
  const key = sizeKey(o);
  return ringSpecs.sizes.findIndex((size) => sizeKey(sizerOptions(size)) === key);
}

function sizeReadout(o) {
  const d = sizeDims(o);
  const finger = fingerMM(o.ringSize);
  const halo =
    o.setting === "halo"
      ? `<p>With the halo: ≈ ${mm1(d.along)} × ${mm1(d.across)} mm overall.</p>`
      : "";
  return `<p class="readout-main"><strong>${dimsText(o)}</strong> ${esc(shname(o.shape).toLowerCase())}${isElongated(o.shape) ? `, ${o.orientation === "east" ? "east–west" : "north–south"}` : ""}</p>${halo}<p>Covers about ${Math.round((d.across / finger) * 100)}% of the finger's width.</p>`;
}

function sizeCaption(o) {
  return `Stone, bands and finger width are to scale with each other (US ${o.ringSize} ≈ ${mm1(fingerMM(o.ringSize))} mm). Her ${esc(band.width || "2")} mm band sits below the new ring. Schematic; on-screen size depends on the device.`;
}

const stripCount = () =>
  state.sizer.compare === "shape" ? shapes.length : caratSteps.length;

function sizeStrip() {
  const o = sizerOptions();
  const byShape = state.sizer.compare === "shape";
  const items = byShape
    ? shapes.map(([id, name]) => ({
        o: sizerOptions({ shape: id }),
        title: name,
        action: `setSizer('shape','${id}')`,
        current: id === o.shape,
      }))
    : caratSteps.map((carat) => ({
        o: sizerOptions({ carat }),
        title: `${carat.toFixed(2)} ct`,
        action: `setSizer('carat',${carat})`,
        current: Math.abs(carat - o.carat) < 0.01,
      }));
  return items
    .map(
      (item) =>
        `<button class="size-tile${item.current ? " current" : ""}" aria-pressed="${item.current}" onclick="${item.action}"><span class="size-tile-art" aria-hidden="true">${handArt(item.o, true)}</span><span class="size-tile-text"><strong>${esc(item.title)}</strong><small>${tileDims(item.o)}</small></span></button>`,
    )
    .join("");
}

function savedSizeChips() {
  if (!ringSpecs.sizes.length)
    return `<p class="small">Add the sizes you like. They appear on the board and in the brief.</p>`;
  return `<div class="saved-sizes"><span class="small">In your brief:</span>${ringSpecs.sizes
    .map(
      (size, i) =>
        `<span class="size-chip"><button class="text-button" onclick="loadSize(${i})">${esc(sizeName(sizerOptions(size)))}</button><button class="chip-remove" aria-label="Remove ${esc(sizeName(sizerOptions(size)))} from the brief" onclick="removeSize(${i})">×</button></span>`,
    )
    .join("")}</div>`;
}

function saveSizeButton(o) {
  const saved = savedSizeIndex(o) >= 0;
  return `<button id="sizer-save" class="${saved ? "" : "primary"}" aria-pressed="${saved}" onclick="toggleSavedSize()">${saved ? "✓ In your brief" : "+ Add this size to the brief"}</button>`;
}

function sizerSection() {
  const o = sizerOptions();
  const select = (key, label, list, value) =>
    `<label for="sizer-${key}">${label}<select id="sizer-${key}" aria-label="${label}" onchange="setSizer('${key}',this.value)">${options(list, value)}</select></label>`;
  return `<section class="spec-section" id="spec-size">${heading("01 / Size on a hand", "How big should the center stone look?", "Slide through carat weights, then switch shapes. Elongated shapes cover more of the finger, and a halo adds visible size.")}
    <div class="sizer">
      <figure class="hand-figure"><div class="hand-art" id="sizer-art">${handArt(o)}</div><figcaption id="sizer-caption">${sizeCaption(o)}</figcaption></figure>
      <div class="panel sizer-controls">
        <label for="sizer-carat" class="carat-label">Carat weight <output id="sizer-carat-out" for="sizer-carat">${o.carat.toFixed(2)} ct</output></label>
        <input id="sizer-carat" type="range" min="0.5" max="5" step="0.25" value="${o.carat}" aria-valuetext="${o.carat.toFixed(2)} carats" oninput="setSizer('carat',this.value)">
        <div class="range-ends small" aria-hidden="true"><span>0.5 ct</span><span>5 ct</span></div>
        <div class="size-readout" id="sizer-readout" role="status">${sizeReadout(o)}</div>
        <div class="sizer-grid">
          ${select("shape", "Shape", shapes.map(([id, name]) => [id, name]), o.shape)}
          ${o.shape === "emerald" ? select("ratio", "Length-to-width", ratios.map((q) => [q, q + ":1"]), o.ratio) : ""}
          ${
            isElongated(o.shape)
              ? select(
                  "orientation",
                  "Direction",
                  [
                    ["north", "North–south"],
                    ["east", "East–west"],
                  ],
                  o.orientation,
                )
              : ""
          }
          ${select("setting", "Around the stone", settingLooks, o.setting)}
          ${select("ringSize", "Her ring size", [...ringSizes.map((size) => [size, `US ${size} · ${mm1(fingerMM(size))} mm`]), ["unsure", "Not sure (shows US 6)"]], ringSpecs.ringSize || "6")}
          ${select("tone", "Hand tone", Object.entries(handTones).map(([id, tone]) => [id, tone[0]]), o.tone)}
        </div>
        <div class="toolbar" id="sizer-actions">${saveSizeButton(o)}</div>
        <div id="saved-sizes">${savedSizeChips()}</div>
        <p class="small">Sizes assume diamond weight; lab-grown and natural diamonds match. A 1 ct sapphire is slightly smaller and a 1 ct emerald slightly larger. Moissanite is usually chosen by millimeters.</p>
      </div>
    </div>
    <div class="reference-heading compare-heading"><div><h3>Compare side by side</h3><p>Approximate face-up sizes in millimeters. Change one thing at a time; tap a tile to use it above.</p></div><div class="segmented" role="group" aria-label="Compare by">${[
      ["carat", "By carat"],
      ["shape", "By shape"],
    ]
      .map(
        ([id, label]) =>
          `<button aria-pressed="${state.sizer.compare === id}" onclick="setSizer('compare','${id}')">${label}</button>`,
      )
      .join("")}</div></div>
    <div class="size-strip" id="size-strip" style="--n:${stripCount()};--half:${stripCount() / 2}">${sizeStrip()}</div>
    <div class="note">At the same weight, elongated shapes such as oval, marquise, pear and emerald cut cover more of the finger's length, so they often look larger than a round. Cushion, princess and Asscher cuts are deeper and face up a little smaller. Ask the jeweler for the actual millimeters of any stone you consider.</div>
  </section>`;
}

function choiceButton(key, value, title, desc = "", art = "", meta = "", artClass = "") {
  const current = ringSpecs[key];
  const on = Array.isArray(current) ? current.includes(value) : current === value;
  return `<button class="choice" aria-pressed="${on}" onclick="pickSpec('${key}','${value}')">${art ? `<span class="choice-art ${artClass}" aria-hidden="true">${art}</span>` : ""}<span class="choice-text"><span class="choice-title">${esc(title)}</span>${desc ? `<span class="choice-desc">${esc(desc)}</span>` : ""}${meta ? `<span class="choice-meta">${esc(meta)}</span>` : ""}</span></button>`;
}

function question(title, note, body, extra = "") {
  return `<div class="spec-question${extra}"><h3>${title}</h3>${note ? `<p>${note}</p>` : ""}${body}</div>`;
}

function stoneSection() {
  const o = sizerOptions();
  const stepCut = ["emerald", "asscher"].includes(o.shape);
  return `<section class="spec-section" id="spec-stone">${heading("02 / The center stone", "What kind of stone?", `Choose any you would consider. Each is drawn in the ${esc(shname(o.shape).toLowerCase())} shape from the size view.`)}
    <div class="choice-grid">${stoneTypes.map(([id, name, desc, meta, col]) => choiceButton("stones", id, name, desc, col ? gemIcon(o.shape, col, o.ratio) : "", meta, "gem")).join("")}</div>
    ${question("Color", "For a diamond or moissanite. Lower grades look a little warmer; the tints here are exaggerated to show the idea.", `<div class="choice-grid compact">${colorGrades.map(([id, name, grade, note]) => choiceButton("color", id, name, note, gradeTints[id] ? gemIcon(o.shape, gradeTints[id], o.ratio) : "", grade, "gem")).join("")}</div>`)}
    ${question("Clarity", `Clarity describes tiny natural marks inside the stone. ${stepCut ? `Step cuts like the ${esc(shname(o.shape).toLowerCase())} show marks more easily, so VS2 or better is a common target.` : "Step cuts such as the emerald cut and Asscher show marks more easily, so buyers often choose VS2 or better for them."}`, `<div class="choice-grid compact">${clarityGrades.map(([id, name, desc]) => choiceButton("clarity", id, name, desc)).join("")}</div>`)}
  </section>`;
}

function settingSection() {
  const o = sizerOptions();
  const ring = ([f, sub]) =>
    renderRing(
      spec(
        f,
        sub,
        o.shape,
        o.metal,
        "large",
        "raised",
        o.shape === "emerald" ? o.ratio : "",
        o.orientation,
      ),
    );
  const bandWidths = [
    ["delicate", "Delicate", "About 1.5–1.8 mm"],
    ["classic", "Classic", "About 2–2.5 mm"],
    ["bold", "Substantial", "3 mm or wider"],
    ["match", "Match her band", `${band.width || "?"} mm, from Band fit`],
  ];
  return `<section class="spec-section" id="spec-setting">${heading("03 / Around the stone", "Setting preferences", "A larger center stone can stand alone or be framed by smaller stones. Choose whatever feels right; you can pick more than one where it says so.")}
    ${question("Other stones on the ring", "Choose any.", `<div class="choice-grid">${accentChoices.map(([id, name, desc, look]) => choiceButton("accents", id, name, desc, look ? ring(look) : "")).join("")}</div>`, " first")}
    ${question("Metal", `Choose any. Her band is ${esc(mname(band.metal).toLowerCase())}.`, `<div class="choice-grid compact">${metals.map(([id, name, hex]) => choiceButton("metals", id, name, id === band.metal ? "Matches her band" : "", `<span class="metal-swatch" style="background:${hex}"></span>`, "", "metal-art")).join("")}</div>`)}
    ${question("How the center stone is held", "", `<div class="choice-grid compact">${holdChoices.map(([id, name, desc, look]) => choiceButton("hold", id, name, desc, look ? ring(look) : "")).join("")}</div>`)}
    ${question("Setting height", "Larger stones are deeper, so they sit a little taller on their own.", `<div class="choice-grid compact">${heightChoices.map(([id, name, desc]) => choiceButton("height", id, name, desc)).join("")}</div>`)}
    ${question("Band width of the new ring", "", `<div class="choice-grid compact">${bandWidths.map(([id, name, desc]) => choiceButton("bandWidth", id, name, desc)).join("")}</div>`)}
  </section>`;
}

function specLines() {
  const many = (list, ids) => ids.map((id) => labelFor(list, id)).join(", ");
  const lines = [];
  if (ringSpecs.sizes.length)
    lines.push([
      "Size looks (diamond weight)",
      ringSpecs.sizes.map((size) => sizeText(sizerOptions(size))),
    ]);
  if (ringSpecs.ringSize)
    lines.push([
      "Ring size",
      ringSpecs.ringSize === "unsure"
        ? "Not sure yet; please measure"
        : `US ${ringSpecs.ringSize} (≈ ${mm1(fingerMM(ringSpecs.ringSize))} mm inside diameter)`,
    ]);
  if (ringSpecs.stones.length)
    lines.push(["Center stone", many(stoneTypes, ringSpecs.stones)]);
  if (ringSpecs.color) {
    const grade = colorGrades.find(([id]) => id === ringSpecs.color);
    lines.push(["Color", grade?.[2] ? `${grade[1]} (${grade[2]})` : labelFor(colorGrades, ringSpecs.color)]);
  }
  if (ringSpecs.clarity) {
    const clarity = { eye: "Eye-clean", high: "Very clean (VS1 or better)" }[ringSpecs.clarity];
    lines.push(["Clarity", clarity || labelFor(clarityGrades, ringSpecs.clarity)]);
  }
  if (ringSpecs.accents.length)
    lines.push(["Other stones", many(accentChoices, ringSpecs.accents)]);
  if (ringSpecs.metals.length) lines.push(["Metal", many(metals, ringSpecs.metals)]);
  if (ringSpecs.hold) lines.push(["Center held by", labelFor(holdChoices, ringSpecs.hold)]);
  if (ringSpecs.height) lines.push(["Setting height", labelFor(heightChoices, ringSpecs.height)]);
  if (ringSpecs.bandWidth)
    lines.push([
      "Band width",
      {
        delicate: "Delicate (about 1.5–1.8 mm)",
        classic: "Classic (about 2–2.5 mm)",
        bold: "Substantial (3 mm or wider)",
        match: `Match her band (${band.width || "unknown"} mm)`,
      }[ringSpecs.bandWidth],
    ]);
  if (ringSpecs.budget.trim()) lines.push(["Budget", ringSpecs.budget.trim()]);
  return lines;
}

function specText() {
  return specLines()
    .map(([label, value]) =>
      Array.isArray(value)
        ? `${label}:\n${value.map((item) => `- ${item}`).join("\n")}`
        : `${label}: ${value}`,
    )
    .join("\n");
}

function specListHTML(lines) {
  return `<dl class="spec-lines">${lines
    .map(
      ([label, value]) =>
        `<div><dt>${esc(label)}</dt><dd>${Array.isArray(value) ? value.map(esc).join("<br>") : esc(value)}</dd></div>`,
    )
    .join("")}</dl>`;
}

function specSummaryHTML() {
  const lines = specLines();
  return lines.length
    ? specListHTML(lines)
    : `<p class="small">Nothing chosen yet. Saved favorites and band details still go in the brief.</p>`;
}

function briefSection() {
  return `<section class="spec-section" id="spec-brief">${heading("04 / Anything else", "Budget and brief", "Add a budget only if you want the jeweler to see it. Everything stays in this browser until you export or copy the brief.")}
    <div class="split">
      <div class="panel"><label for="spec-budget">Budget (optional)</label><input id="spec-budget" type="text" value="${esc(ringSpecs.budget)}" placeholder="A range or a ceiling" oninput="setSpecText('budget',this.value)"><p class="small">Leave blank to keep it off the brief.</p></div>
      <div class="panel"><h3>Going into the brief</h3><div id="spec-summary">${specSummaryHTML()}</div><div class="toolbar"><button class="primary" onclick="go('board')">Open board &amp; brief →</button><button onclick="copyBrief()">Copy brief</button></div></div>
    </div>
  </section>`;
}

const ringWordGroups = [
  [
    "The stone",
    [
      ["Center stone", "The main, largest stone, also called the focal stone. Everything else on the ring is an accent."],
      ["Carat (ct)", "A unit of weight, not size: one carat is 0.2 grams. Size on a hand shows how weight turns into millimeters."],
      ["L:W ratio", "Length divided by width. 1.00 is square; higher numbers are longer and slimmer."],
      ["North–south / east–west", "Whether an elongated stone runs along the finger or across it."],
      ["Brilliant vs. step cut", "Brilliant cuts such as round, oval and pear have many small facets that sparkle. Step cuts such as the emerald cut and Asscher have long, parallel facets with a clear, mirror-like look."],
      ["Emerald cut vs. emerald", "An emerald cut is a rectangular step-cut shape, usually a diamond. An emerald is a green gemstone."],
    ],
  ],
  [
    "The setting",
    [
      ["Prongs", "Small metal claws that hold the stone and show the most of it."],
      ["Bezel", "A thin metal rim around the stone. Sleek and protective."],
      ["Halo / hidden halo", "A halo is a border of small diamonds around the center stone. A hidden halo sits underneath and shows from the side."],
      ["Pavé", "Small diamonds set close together along the band."],
      ["Shank and shoulders", "The shank is the band. The shoulders are where it meets the setting."],
      ["Cathedral", "Shoulders that sweep up to hold the center stone."],
      ["Setting height", "How far the center stone sits above the finger, also called the profile."],
      ["Flush fit", "The wedding band sits against the engagement ring without a gap."],
    ],
  ],
  [
    "Buying words",
    [
      ["Lab-grown diamond", "A real diamond grown above ground, with the same chemistry and look as a mined one."],
      ["Moissanite", "A different gemstone, silicon carbide, with more rainbow sparkle than a diamond."],
      ["Color grade", "Diamond color runs from D, colorless, down the alphabet toward warmer tones. D–F is colorless and G–J near colorless."],
      ["Clarity grade", "How many tiny natural marks a stone has, from Flawless through VVS, VS and SI to Included."],
      ["Cut grade", "How well the facets are proportioned and finished, the biggest factor in sparkle. Formal cut grades are most common for round diamonds."],
    ],
  ],
];

function ringWordsSection() {
  return `<section class="spec-section" id="ring-words">${heading("Glossary", "Ring words, decoded", "The terms a jeweler is likely to use, in plain language.")}<div class="ring-words">${ringWordGroups
    .map(
      ([group, words]) =>
        `<div class="panel"><h3>${group}</h3><dl>${words.map(([term, meaning]) => `<dt>${esc(term)}</dt><dd>${esc(meaning)}</dd>`).join("")}</dl></div>`,
    )
    .join("")}</div></section>`;
}

function specsPage() {
  if (!state.sizer.shape)
    state.sizer.shape = favoriteTallies().shape[0]?.[0] || "round";
  const jump = [
    ["spec-size", "Size on a hand"],
    ["spec-stone", "Center stone"],
    ["spec-setting", "Setting"],
    ["spec-brief", "Brief"],
    ["ring-words", "Ring words"],
  ];
  return `${heading("Optional · after browsing", "Size &amp; specs", "When a few favorites stand out, see how big a center stone looks on a hand, then note the details a jeweler will ask about. Every question is optional, and “not sure” is always fine.")}<div class="steps jump-links">${jump.map(([id, label], i) => `<button onclick="jumpTo('${id}')">${i + 1}. ${label}</button>${i < jump.length - 1 ? "<span>·</span>" : ""}`).join("")}</div>${sizerSection()}${stoneSection()}${settingSection()}${briefSection()}${ringWordsSection()}`;
}

function renderKeepFocus() {
  const active = document.activeElement;
  const id = active?.id;
  const action = active?.getAttribute?.("onclick");
  render();
  const target = id
    ? document.getElementById(id)
    : action
      ? [...document.querySelectorAll("#app [onclick]")].find(
          (el) => el.getAttribute("onclick") === action,
        )
      : null;
  target?.focus({ preventScroll: true });
}

function updateSizerView() {
  const o = sizerOptions();
  const slider = document.getElementById("sizer-carat");
  if (!slider) return renderKeepFocus();
  slider.value = o.carat;
  slider.setAttribute("aria-valuetext", `${o.carat.toFixed(2)} carats`);
  document.getElementById("sizer-carat-out").textContent = `${o.carat.toFixed(2)} ct`;
  document.getElementById("sizer-art").innerHTML = handArt(o);
  document.getElementById("sizer-readout").innerHTML = sizeReadout(o);
  document.getElementById("size-strip").innerHTML = sizeStrip();
  document.getElementById("sizer-actions").innerHTML = saveSizeButton(o);
}

function setSizer(key, value) {
  if (key === "ringSize" || key === "tone") {
    ringSpecs[key] = value;
    saveSpecs();
  } else state.sizer[key] = key === "carat" ? Number(value) : value;
  if (key === "carat") {
    const focused = document.activeElement?.getAttribute("onclick");
    updateSizerView();
    if (focused)
      [...document.querySelectorAll("#size-strip button")]
        .find((button) => button.getAttribute("onclick") === focused)
        ?.focus({ preventScroll: true });
    return;
  }
  renderKeepFocus();
}

function toggleSavedSize() {
  const o = sizerOptions();
  const i = savedSizeIndex(o);
  if (i >= 0) ringSpecs.sizes.splice(i, 1);
  else if (ringSpecs.sizes.length >= 6) return toast("Keep up to six sizes in the brief");
  else
    ringSpecs.sizes.push({
      shape: o.shape,
      carat: o.carat,
      ratio: o.ratio,
      orientation: o.orientation,
      setting: o.setting,
    });
  saveSpecs();
  renderKeepFocus();
  toast(i >= 0 ? "Size removed from the brief" : "Size added to the brief");
}

function loadSize(i) {
  const size = ringSpecs.sizes[i];
  if (!size) return;
  Object.assign(state.sizer, {
    shape: size.shape,
    carat: Number(size.carat),
    ratio: size.ratio || state.sizer.ratio,
    orientation: size.orientation || "north",
    setting: size.setting || "prongs",
  });
  if (state.tab === "specs") {
    renderKeepFocus();
    jumpTo("spec-size");
  } else go("specs");
}

function removeSize(i) {
  ringSpecs.sizes.splice(i, 1);
  saveSpecs();
  render();
  toast("Size removed from the brief");
}

function pickSpec(key, value) {
  const current = ringSpecs[key];
  if (Array.isArray(current)) {
    const solo = soloChoices[key];
    const on = current.includes(value);
    if (value === solo) ringSpecs[key] = on ? [] : [solo];
    else
      ringSpecs[key] = on
        ? current.filter((v) => v !== value)
        : [...current.filter((v) => v !== solo), value];
  } else ringSpecs[key] = current === value ? "" : value;
  saveSpecs();
  renderKeepFocus();
}

function setSpecText(key, value) {
  ringSpecs[key] = value;
  saveSpecs();
  const summary = document.getElementById("spec-summary");
  if (summary) summary.innerHTML = specSummaryHTML();
}

function openSizer(shape = "", ratio = "", orientation = "") {
  closeModal();
  if (oneCaratMM[shape]) state.sizer.shape = shape;
  if (ratios.includes(ratio)) state.sizer.ratio = ratio;
  if (orientation === "north" || orientation === "east")
    state.sizer.orientation = orientation;
  go("specs");
}

function jumpTo(id, smooth = true) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: smooth && !reduce ? "smooth" : "auto", block: "start" });
  const title = el.querySelector("h2, h3");
  if (title) {
    title.setAttribute("tabindex", "-1");
    title.focus({ preventScroll: true });
  }
}

function openRingWords() {
  go("specs");
  jumpTo("ring-words", false);
}

function favoriteTallies() {
  const tally = { shape: new Map(), metal: new Map(), family: new Map() };
  const add = (key, value) =>
    value && tally[key].set(value, (tally[key].get(value) || 0) + 1);
  for (const fav of Object.values(favorites)) {
    if (fav.type === "catalog") {
      const ring = catalogById.get(fav.id);
      if (!ring) continue;
      add("shape", ring.shape);
      add("metal", ring.metal);
      add("family", lookup(ring.family) && ring.family);
    } else if (fav.type === "photo") {
      const family = photos[fav.i]?.[1];
      add("family", lookup(family) && family);
    } else {
      add("shape", oneCaratMM[fav.shape] && fav.shape);
      add("metal", fav.metal);
      add("family", lookup(fav.f) && fav.f);
    }
  }
  return Object.fromEntries(
    Object.entries(tally).map(([key, map]) => [
      key,
      [...map].sort((a, b) => b[1] - a[1]),
    ]),
  );
}

const patternNames = {
  shape: ["Shapes", (id) => shname(id)],
  metal: ["Metal tones", (id) => toneNames[id] || id],
  family: ["Styles", (id) => lookup(id)?.name || id],
};

function patternLines() {
  const tally = favoriteTallies();
  return Object.entries(patternNames)
    .filter(([key]) => tally[key].length)
    .map(
      ([key, [label, name]]) =>
        `${label}: ${tally[key].map(([id, n]) => `${name(id)} (${n})`).join(", ")}`,
    );
}

function leaningsHTML() {
  const tally = favoriteTallies();
  const rows = Object.entries(patternNames).filter(([key]) => tally[key].length);
  if (!rows.length) return `<p>Retailer references saved.</p>`;
  return `<div class="leanings"><p class="small">Your saves lean toward these. Tap one to see more real rings like it.</p>${rows
    .map(
      ([key, [label, name]]) =>
        `<div class="leaning-row"><span class="leaning-label">${label}</span>${tally[key]
          .map(
            ([id, n]) =>
              `<button class="chip chip-button" onclick="openReferences({${key}:'${id}'})">${esc(name(id))} · ${n}</button>`,
          )
          .join("")}</div>`,
    )
    .join("")}</div>`;
}

function savedSizeTile(size, i) {
  const o = sizerOptions(size);
  return `<figure class="size-tile saved-size"><button class="art" aria-label="Open ${esc(sizeName(o))} in Size &amp; specs" onclick="loadSize(${i})">${handArt(o, true)}</button><figcaption><strong>${esc(sizeName(o))}</strong><small>${dimsText(o)}${o.setting === "halo" ? " · halo" : o.setting === "bezel" ? " · bezel" : ""}</small></figcaption><button class="chip-remove" aria-label="Remove ${esc(sizeName(o))} from the brief" onclick="removeSize(${i})">×</button></figure>`;
}

function specPanel() {
  const lines = specLines().filter(([label]) => !label.startsWith("Size looks"));
  const sizes = ringSpecs.sizes;
  const any = lines.length || sizes.length;
  return `<section class="panel spec-panel"><div class="reference-heading"><div><h3>Center stone &amp; specs</h3><p>${any ? "Included in the brief below." : "Optional. When a few favorites stand out, choose a size and stone."}</p></div><button onclick="go('specs')">${any ? "Edit size &amp; specs →" : "Choose size &amp; stone →"}</button></div>${sizes.length ? `<div class="size-strip saved">${sizes.map(savedSizeTile).join("")}</div>` : ""}${lines.length ? specListHTML(lines) : ""}</section>`;
}
