const families = [
  {
    id: "sol",
    name: "Classic solitaire",
    desc: "One center stone, clean and timeless.",
    subs: [
      ["plain", "Classic prong", "A polished, uninterrupted band."],
      ["six", "Six-prong", "Extra prongs create a traditional outline."],
      ["cat", "Cathedral", "Raised shoulders reach toward the center."],
      ["knife", "Knife-edge", "A crisp ridge along the band."],
      ["taper", "Tapered band", "The shoulders narrow toward the center."],
    ],
  },
  {
    id: "accent",
    name: "Sparkling shoulders",
    desc: "A center stone with diamonds along the band.",
    subs: [
      ["pave", "Fine pavé", "A fine line of small accent diamonds."],
      ["channel", "Channel-set", "Stones between clean metal rails."],
      ["french", "French pavé", "Scalloped, closely spaced accents."],
      [
        "graduated",
        "Graduated accents",
        "Side stones diminish toward the band.",
      ],
      [
        "hidden",
        "Hidden halo + pavé",
        "Subtle sparkle below the center and on the band.",
      ],
    ],
  },
  {
    id: "three",
    name: "Three-stone & side stones",
    desc: "A distinct center with balanced side accents.",
    subs: [
      [
        "trilogy",
        "Round trilogy",
        "Three round or brilliant-style focal stones.",
      ],
      ["baguette", "Tapered baguettes", "Clean, angular step-cut side stones."],
      ["pearSide", "Pear side stones", "Two outward-pointing teardrops."],
      ["halfmoon", "Half-moon sides", "Soft, wide curved side diamonds."],
      ["five", "Five-stone", "Two graduated accents on either side."],
    ],
  },
  {
    id: "halo",
    name: "Halo & framed",
    desc: "A center surrounded by a luminous border.",
    subs: [
      ["single", "Single halo", "A fine ring of small diamonds."],
      ["double", "Double halo", "Two concentric layers of sparkle."],
      ["floral", "Floral halo", "Scalloped, petal-like accents."],
      ["geo", "Geometric halo", "A more angular architectural frame."],
      ["floating", "Floating halo", "A visible gap between center and frame."],
    ],
  },
  {
    id: "bezel",
    name: "Modern bezel",
    desc: "A clean metal rim surrounding the focal stone.",
    subs: [
      ["full", "Full bezel", "A continuous polished frame."],
      ["half", "Half bezel", "Open sides with partial metal coverage."],
      ["east", "East–west bezel", "An elongated stone turned horizontally."],
      ["chunky", "Sculptural bezel", "A substantial, modern metal band."],
      [
        "finebezel",
        "Fine bezel + accents",
        "A thin frame paired with accent diamonds.",
      ],
    ],
  },
  {
    id: "vintage",
    name: "Vintage & heirloom",
    desc: "Ornament, milgrain and antique silhouettes.",
    subs: [
      ["deco", "Art Deco", "Symmetry, step cuts and geometric detailing."],
      ["milgrain", "Milgrain frame", "Tiny decorative beads along the edge."],
      ["leaf", "Botanical", "Leaf-like shoulders and small accents."],
      [
        "cluster",
        "Antique cluster",
        "A central stone surrounded by larger accents.",
      ],
      ["filigree", "Filigree inspired", "Open scroll-like shoulder detailing."],
    ],
  },
  {
    id: "sculpt",
    name: "Twisted & sculptural",
    desc: "A center stone framed by a more expressive band.",
    subs: [
      ["twist", "Twisted band", "Two strands cross near the center."],
      ["split", "Split shank", "The band divides into two shoulders."],
      ["bypass", "Bypass", "Curving shoulders sweep around the stone."],
      ["wide", "Wide band", "Bold, uninterrupted metal."],
      ["ribbon", "Ribbon shoulders", "Graceful crossing and accent stones."],
    ],
  },
  {
    id: "color",
    name: "Color-centered",
    desc: "A classic focal silhouette with a colored gemstone.",
    subs: [
      ["blue", "Blue sapphire look", "Deep blue with a clean metal band."],
      ["green", "Emerald green look", "Rich green with flanking accents."],
      ["pink", "Pink gemstone look", "Soft pink with a sparkling frame."],
      [
        "yellow",
        "Champagne / yellow look",
        "Warm yellow with a simple setting.",
      ],
      ["teal", "Teal gemstone look", "Blue-green with a polished bezel."],
    ],
  },
];
const shapes = [
  ["round", "Round", "Classic, balanced brilliance"],
  ["oval", "Oval", "Soft and elongated"],
  ["emerald", "Emerald cut", "Long, stepped facets"],
  ["cushion", "Cushion", "Rounded square outline"],
  ["pear", "Pear", "A tapered teardrop"],
  ["marquise", "Marquise", "Pointed, long silhouette"],
  ["radiant", "Radiant", "Clipped corners, brilliant facets"],
  ["princess", "Princess", "Sharp square corners"],
  ["asscher", "Asscher", "Square step-cut geometry"],
  ["heart", "Heart", "Distinct romantic outline"],
];
const metals = [
  ["yellow", "Yellow gold", "#d8b46b"],
  ["white", "White gold / platinum", "#d4d9db"],
  ["rose", "Rose gold", "#d7a18d"],
];
const metalTones = {
  yellow: ["#79531e", "#f8df9d", "#b68a39", "#fff2bc", "#a47a30"],
  white: ["#777e80", "#f9ffff", "#b3b9bc", "#fff", "#828a90"],
  rose: ["#8b4f42", "#ffe1cd", "#c38b78", "#fff0e3", "#aa6b57"],
};
const bandStyles = [
  ["plain", "Straight plain band"],
  ["pave", "Straight pavé diamond band"],
  ["channel", "Straight channel-set band"],
  ["eternity", "Eternity diamond band"],
  ["curved", "Curved / contoured band"],
  ["unknown", "Not sure"],
];
const fitChoices = [
  ["flush", "Flush / no visible gap"],
  ["small", "Small gap is fine"],
  ["nest", "Contoured or nesting fit"],
  ["unsure", "Not sure yet"],
];
const colors = {
  white: ["#ffffff", "#dbe4eb", "#a6b5c4", "#687783", "#f5f7f8", "#b9c4cc"],
  blue: ["#e3f0ff", "#406eaf", "#1e3a76", "#142856", "#7d9ed2", "#30538f"],
  green: ["#e1ffed", "#48b68a", "#168460", "#07533e", "#8cd4a9", "#207e5b"],
  pink: ["#fff2f6", "#edb7d0", "#c977a0", "#965777", "#f8dae5", "#d792b0"],
  yellow: ["#fff8dd", "#f7d679", "#bca052", "#98732f", "#ffecb1", "#e5bc64"],
  teal: ["#e7fff9", "#54b8b6", "#1b7f83", "#145459", "#9bd4d2", "#368e91"],
};
const photos = [
  [
    "Iris oval with tapered baguettes",
    "three",
    "Noah James",
    "https://noahjamesjewellery.com/cdn/shop/products/iris-oval-cut-and-tapered-baguette-engagement-ring-yellow-gold-noah-james-bespoke-jewellers-manchester-r3x0389-ov-18y-669119729_1080x.jpg?v=1762917167",
    "https://noahjamesjewellery.com/products/iris-oval-cut-and-tapered-baguette-engagement-ring-yellow-gold",
  ],
  [
    "Oval emerald with pavé shoulders",
    "color",
    "Angara",
    "https://assets.angara.com/ring/sr4533ed/7x5mm-aaa-emerald-p950-platinum-ring.jpg",
    "https://www.angara.com/p/oval-emerald-hidden-halo-engagement-ring-sr4533ed",
  ],
  [
    "Emerald-cut ring and straight band",
    "fit",
    "Adiamor",
    "https://www.adiamor.com/blog/wp-content/uploads/2023/04/low_set-2.jpg",
    "https://www.adiamor.com/blog/engagement-rings/do-you-need-a-flush-set-engagement-ring",
  ],
  [
    "Oval halo with pear side stones",
    "halo",
    "Sylvie Jewelry",
    "https://www.sylviejewelry.com/wp-content/uploads/2020/06/3-stone-oval-engagement-ring-S2507S-YG-Sylvie.jpg",
    "https://www.sylviejewelry.com/product/3-stone-oval-ring-s2507s/",
  ],
  [
    "Pear emerald trilogy",
    "color",
    "Diamond Heaven",
    "https://www.diamond-heaven.co.uk/media/catalog/product/cache/debae48a70529fd68e2d11fbddbfcc9a/d/h/dhrx4912emc_y.jpg",
    "https://www.diamond-heaven.co.uk/engagement-rings/emerald-gemstone/pear/gold",
  ],
  [
    "Art Deco antique diamond ring",
    "vintage",
    "Lang Antiques",
    "https://d17anp2eo56k6j.cloudfront.net/media/catalog/product/cache/ebf27a1c268f59435b925806ebd2433d/a/r/art-deco-32-carat-diamond-engagement-ring_2_10-1-10940.jpg",
    "https://www.langantiques.com/art-deco-32-carat-diamond-engagement-ring.html",
  ],
  [
    "Cathedral solitaire with band, side view",
    "fit",
    "David Simson",
    "https://davidsimson.com/cdn/shop/products/im7_35396287-c378-48c0-92e6-7ce847b92a67.jpg?v=1657795084&width=1080",
    "https://davidsimson.com/products/2ct-cathedral-cushion-flush-stacking-1-8mm-solitaire-moissanite-engagement-ring",
  ],
  [
    "Pear with tapered baguettes",
    "three",
    "Chalmers Jewelers",
    "https://chalmersjewelers.com/cdn/shop/products/pear-shaped-three-stone-engagement-ring-S3012S-34-PS.jpg?v=1587513931",
    "https://chalmersjewelers.com/products/sylvie-s3102-ps",
  ],
  [
    "Nine setting styles, visual comparison",
    "guide",
    "Borsheims",
    "https://www.borsheims.com/mm5/graphics/00000001/ring_setting.png",
    "https://www.borsheims.com/choosing-the-perfect-engagement-ring",
  ],
  [
    "Five centered ring styles",
    "guide",
    "Gandy Jewelry",
    "https://gandy.jewelry/image/3247/engagement-ring-styles-solitaire-halo-three-stone-vintage-modern.png",
    "https://gandy.jewelry/blog/2025/07/05/how-to-choose-the-perfect-engagement-ring",
  ],
  [
    "Setting styles illustrated",
    "guide",
    "Chapelle",
    "https://www.chapelle.co.uk/Images/Editor/Blog/2025/Chapelle%20guide-to-engagement-ring-styles/Engagement%20ring%20settings%20-%20Chapelle_20250212-115338.jpg",
    "https://www.chapelle.co.uk/blog/A-guide-to-engagement-ring-styles",
  ],
  [
    "Five styles in gold",
    "guide",
    "Sateur",
    "https://cdn.shopify.com/s/files/1/0957/1427/9763/files/engagement-ring-styles-chart-chart-f54b1d74.jpg?v=1780966637",
    "https://sateur.com/blogs/ring-styles/engagement-ring-styles-chart",
  ],
];
const lookup = (f) => families.find((x) => x.id === f);
const shname = (s) => shapes.find((x) => x[0] === s)?.[1] || s;
const mname = (m) => metals.find((x) => x[0] === m)?.[1] || m;
const subname = (f, s) => lookup(f)?.subs.find((x) => x[0] === s)?.[1] || s;
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (x) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        x
      ],
  );
let storageOK = true;
function load(k, def) {
  try {
    return JSON.parse(localStorage.getItem("atelier-" + k)) ?? def;
  } catch (e) {
    storageOK = false;
    return def;
  }
}
function save(k, v) {
  try {
    localStorage.setItem("atelier-" + k, JSON.stringify(v));
  } catch (e) {
    storageOK = false;
  }
}
let favorites = load("favorites", {}),
  band = load("band", {
    style: "plain",
    metal: "yellow",
    width: "2",
    height: "",
    gap: "flush",
    notes: "",
  }),
  notes = load("notes", ""),
  ringSpecs = loadSpecs(load("specs", null)),
  state = {
    tab: "explore",
    step: 0,
    f: "",
    sub: "",
    shape: "",
    metal: "all",
    size: "all",
    view: "front",
    limit: 36,
    references: { ...referenceDefaults },
    referenceLimit: 24,
    bandPick: "",
    sizer: { ...sizerDefaults },
  };
let seq = 0;
function spec(
  f,
  sub,
  shape = "oval",
  metal = "yellow",
  size = "medium",
  profile = "raised",
  ratio = "",
  orientation = "",
) {
  return { f, sub, shape, metal, size, profile, ratio, orientation };
}
const idFor = (r) =>
  [
    r.f,
    r.sub,
    r.shape,
    r.metal,
    r.size,
    r.profile,
    ...(r.ratio ? [r.ratio, r.orientation] : []),
  ].join("|");
function pathPoints(shape, n = 24) {
  let a = [];
  if (["emerald", "radiant", "asscher", "princess"].includes(shape)) {
    let c = shape === "princess" ? 0.035 : 0.23;
    let raw = [
      [-1 + c, -1],
      [1 - c, -1],
      [1, -1 + c],
      [1, 1 - c],
      [1 - c, 1],
      [-1 + c, 1],
      [-1, 1 - c],
      [-1, -1 + c],
    ];
    return raw;
  }
  for (let i = 0; i < n; i++) {
    let t = -Math.PI / 2 + (2 * Math.PI * i) / n,
      x = Math.cos(t),
      y = Math.sin(t);
    if (shape === "cushion") {
      x = Math.sign(x) * Math.pow(Math.abs(x), 0.65);
      y = Math.sign(y) * Math.pow(Math.abs(y), 0.65);
    }
    if (shape === "marquise") {
      x *= Math.pow(Math.abs(Math.cos(t)), 0.55);
    }
    if (shape === "pear") {
      x *= 0.72 + 0.28 * y;
      y = y * 1.03;
    }
    if (shape === "heart") {
      let k = t + Math.PI / 2;
      x = Math.pow(Math.sin(k), 3);
      y =
        -(
          13 * Math.cos(k) -
          5 * Math.cos(2 * k) -
          2 * Math.cos(3 * k) -
          Math.cos(4 * k)
        ) / 17;
    }
    a.push([x, y]);
  }
  return a;
}
function dims(s, ratio) {
  if (s === "emerald" && ratio) {
    let q = Number(ratio);
    return [1 / Math.sqrt(q), Math.sqrt(q)];
  }
  return (
    {
      round: [1, 1],
      oval: [0.74, 1.14],
      emerald: [0.72, 1.12],
      cushion: [0.94, 1],
      pear: [0.78, 1.18],
      marquise: [0.62, 1.23],
      radiant: [0.76, 1.1],
      princess: [0.92, 0.92],
      asscher: [0.94, 0.94],
      heart: [1, 0.93],
    }[s] || [1, 1]
  );
}
const pts = (a) => a.map((p) => p.map((x) => x.toFixed(2)).join(",")).join(" ");
function gem(
  shape,
  x,
  y,
  r,
  col = "white",
  rot = 0,
  edge = "none",
  edgeW = 0,
  ratio = "",
) {
  const d = dims(shape, ratio);
  const p = pathPoints(shape).map(([u, v]) => [u * r * d[0], v * r * d[1]]);
  return `<g transform="translate(${x} ${y}) rotate(${rot})">${facets(shape, p, col, edge, edgeW)}</g>`;
}
// Facets for a stone outline centered on 0,0. col is a colors key or a palette.
function facets(shape, p, col = "white", edge = "none", edgeW = 0) {
  const c = Array.isArray(col) ? col : colors[col] || colors.white;
  let inn = p.map(([u, v]) => [u * 0.51, v * 0.51]);
  let str = `<polygon points="${pts(p)}" fill="${c[1]}" stroke="${edge === "none" ? c[2] : edge}" stroke-width="${edge === "none" ? 0.65 : edgeW}" stroke-linejoin="round"/>`;
  let step = ["emerald", "asscher"].includes(shape);
  for (let i = 0; i < p.length; i++) {
    let j = (i + 1) % p.length;
    let m = [(p[i][0] + p[j][0]) / 2, (p[i][1] + p[j][1]) / 2];
    let k = i % 6;
    if (step) {
      str += `<polygon points="${pts([p[i], p[j], inn[j], inn[i]])}" fill="${c[(i * 3 + 1) % 6]}" stroke="${c[0]}" stroke-width=".35"/>`;
    } else {
      str += `<polygon points="${pts([p[i], m, inn[i]])}" fill="${c[k]}"/><polygon points="${pts([m, p[j], inn[j], inn[i]])}" fill="${c[(i * 5 + 2) % 6]}"/><polygon points="${pts([inn[i], inn[j], [0, 0]])}" fill="${c[(i * 7 + 4) % 6]}" opacity=".9"/>`;
    }
  }
  str += `<polygon points="${pts(inn.map(([u, v]) => [u * 0.83, v * 0.83]))}" fill="${c[0]}" opacity="${step ? 0.57 : 0.24}" stroke="${c[0]}" stroke-width=".5"/>`;
  if (step)
    str += `<polygon points="${pts(p.map(([u, v]) => [u * 0.76, v * 0.76]))}" fill="none" stroke="${c[0]}" stroke-width="1.1" opacity=".8"/>`;
  return str;
}
function renderRing(r, view = "front", stack = false) {
  const n = "r" + ++seq,
    m = metalTones[r.metal] || [];
  const g = `url(#${n}g)`,
    s = r.sub,
    f = r.f;
  let width = ["wide", "chunky"].includes(s)
    ? 20
    : ["knife", "taper"].includes(s)
      ? 9
      : 12;
  let R = { small: 27, medium: 38, large: 49 }[r.size] || 38;
  let col = f === "color" ? s : "white";
  let x = 160,
    y = 106,
    rot = r.orientation === "east" || s === "east" ? 90 : 0;
  let art = `<svg viewBox="0 0 320 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(shname(r.shape) + " " + subname(f, s) + " " + mname(r.metal) + " illustration")}"><defs><linearGradient id="${n}g" x1="0" y1="0" x2=".12" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${m[0]}"/><stop offset=".16" stop-color="${m[1]}"/><stop offset=".34" stop-color="${m[3]}"/><stop offset=".56" stop-color="${m[2]}"/><stop offset=".8" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[0]}"/></linearGradient><radialGradient id="${n}b"><stop stop-color="#fffdfa"/><stop offset="1" stop-color="#efe9e0"/></radialGradient><filter id="${n}blur"><feGaussianBlur stdDeviation="6"/></filter></defs><rect width="320" height="250" fill="url(#${n}b)"/><ellipse cx="160" cy="196" rx="113" ry="12" fill="#675640" opacity=".18" filter="url(#${n}blur)"/>`;
  let path = (d, w = width) =>
    `<path d="${d}" fill="none" stroke="${m[0]}" stroke-width="${w + 1}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${g}" stroke-width="${w}" stroke-linecap="round"/>`;
  if (view === "side") {
    let yy = r.profile === "low" ? 65 : 39;
    let bandX = 160;
    art += `<ellipse cx="160" cy="151" rx="74" ry="75" fill="none" stroke="${g}" stroke-width="${width}"/><path d="M130 82 L142 ${yy + 17} M190 82 L178 ${yy + 17}" stroke="${g}" stroke-width="8" fill="none"/><path d="M${160 - R * 0.85} ${yy + 7} L${160 + R * 0.85} ${yy + 7} L160 ${yy + 38}Z" fill="#c8d2db" stroke="#798793"/><path d="M${160 - R * 0.85} ${yy + 7} L${160 - R * 0.62} ${yy - 3} H${160 + R * 0.62} L${160 + R * 0.85} ${yy + 7}Z" fill="#f7fbff" stroke="#a6b4bf"/><path d="M${160 - R * 0.8} ${yy + 3} L145 80 M${160 + R * 0.8} ${yy + 3} L175 80" fill="none" stroke="${g}" stroke-width="6" stroke-linecap="round"/>`;
    if (s === "cat")
      art += path("M90 122 Q112 73 140 55 M230 122 Q208 73 180 55", 8);
    if (s === "hidden") art += path(`M138 ${yy + 26} H182`, 5);
    if (stack)
      art += `<ellipse cx="174" cy="151" rx="74" ry="75" fill="none" stroke="#9a8c77" stroke-width="7" stroke-dasharray="3 3" opacity=".8"/>`;
    return (
      art +
      `<text x="160" y="242" text-anchor="middle" font-size="10" fill="#837665">${r.profile === "low" ? "LOW" : "RAISED"} PROFILE · SCHEMATIC</text></svg>`
    );
  }
  if (view === "stack" || stack) {
    y = 89;
    art += `<g transform="translate(0 24)"><ellipse cx="160" cy="139" rx="108" ry="40" fill="none" stroke="#887047" stroke-width="${Math.max(6, Math.min(12, Number(band.width) || 2) * 5 + 1)}"/><ellipse cx="160" cy="139" rx="108" ry="40" fill="none" stroke="${metals.find((a) => a[0] === band.metal)?.[2] || "#c6b193"}" stroke-width="${Math.max(5, Math.min(12, Number(band.width) || 2) * 5)}"/>`;
    if (["pave", "channel", "eternity"].includes(band.style))
      for (let i = 0; i < 17; i++) {
        let a = (Math.PI * i) / 16;
        art += gem("round", 160 + 104 * Math.cos(a), 139 + 40 * Math.sin(a), 4);
      }
    art += "</g>";
  }
  let cy = y + 29;
  art += `<ellipse cx="160" cy="${cy}" rx="111" ry="44" fill="none" stroke="${m[0]}" stroke-width="${width + 1.2}"/><ellipse cx="160" cy="${cy}" rx="111" ry="44" fill="none" stroke="${g}" stroke-width="${width}"/><path d="M53 ${cy - 3} Q63 ${cy + 35} 160 ${cy + 42} Q257 ${cy + 35} 267 ${cy - 3}" fill="none" stroke="${m[3]}" stroke-width="1.3" opacity=".85"/>`;
  if (["twist", "ribbon", "split", "bypass"].includes(s)) {
    let d =
      s === "bypass"
        ? `M50 ${cy} Q101 ${cy - 42} 160 ${y + 14} Q221 ${cy + 15} 270 ${cy - 10}`
        : s === "split"
          ? `M51 ${cy} Q90 ${y - 14} 160 ${y - 12} Q230 ${y - 14} 269 ${cy}`
          : `M50 ${cy} Q110 ${cy + 15} 160 ${y - 9} Q210 ${cy - 40} 270 ${cy}`;
    art += path(d, 7);
    if (s === "split" || s === "ribbon")
      art += path(
        `M51 ${cy} Q100 ${cy + 12} 160 ${y + 15} Q220 ${cy + 12} 269 ${cy}`,
        6,
      );
  } else {
    art += path(
      `M50 ${cy} Q90 ${cy - 27} 160 ${y} Q230 ${cy - 27} 270 ${cy}`,
      width,
    );
  }
  if (
    [
      "pave",
      "channel",
      "french",
      "graduated",
      "hidden",
      "finebezel",
      "ribbon",
      "leaf",
      "filigree",
      "deco",
    ].includes(s)
  ) {
    for (let sign of [-1, 1])
      for (let i = 0; i < 7; i++) {
        let dx = 47 + i * 9,
          xx = 160 + sign * dx,
          yy = y + (dx * dx) / 430;
        let sz = s === "graduated" ? 7 - i * 0.55 : s === "channel" ? 4.1 : 4.7;
        art += gem(
          s === "deco" ? "princess" : "round",
          xx,
          yy,
          sz,
          "white",
          s === "deco" ? 45 : 0,
        );
        if (s === "leaf" && i < 4)
          art += gem("marquise", xx, yy - 9, 7, "white", sign * 55);
      }
  }
  if (
    [
      "trilogy",
      "baguette",
      "pearSide",
      "halfmoon",
      "five",
      "green",
      "deco",
    ].includes(s)
  ) {
    for (let sign of [-1, 1]) {
      let sh =
        s === "baguette" || s === "deco"
          ? "emerald"
          : s === "pearSide"
            ? "pear"
            : s === "halfmoon"
              ? "cushion"
              : "round";
      let side = R * (s === "five" ? 0.45 : 0.57);
      let dx = R * dims(r.shape, r.ratio)[rot === 90 ? 1 : 0] + side * 0.65 + 4;
      art += gem(
        sh,
        160 + sign * dx,
        y + 5,
        side,
        "white",
        s === "pearSide"
          ? -sign * 90
          : s === "baguette" || s === "deco"
            ? 90
            : 0,
        m[2],
        1.5,
      );
      if (s === "five")
        art += gem(
          "round",
          160 + sign * (dx + side + 9),
          y + 11,
          side * 0.65,
          "white",
          0,
          m[2],
          1,
        );
    }
  }
  let halo = [
    "single",
    "double",
    "floral",
    "geo",
    "floating",
    "cluster",
    "milgrain",
    "pink",
  ].includes(s);
  let bezel = [
    "full",
    "half",
    "east",
    "chunky",
    "finebezel",
    "teal",
    "milgrain",
  ].includes(s);
  let d = dims(r.shape, r.ratio);
  let a = pathPoints(s === "geo" ? "emerald" : r.shape, 32);
  if (halo) {
    let rings = s === "double" ? 2 : 1;
    for (let ring = 0; ring < rings; ring++) {
      let offset = ring * 10 + (s === "floating" ? 15 : 10),
        sz = s === "cluster" ? 8 : s === "floral" ? 6.5 : 4.7;
      let count = s === "cluster" ? 12 : s === "floral" ? 15 : 24;
      let arr = pathPoints(s === "geo" ? "emerald" : r.shape, count);
      if (arr.length < 12) {
        let b = [];
        arr.forEach((v, i) => {
          let w = arr[(i + 1) % arr.length];
          for (let j = 0; j < 3; j++)
            b.push([
              v[0] + ((w[0] - v[0]) * j) / 3,
              v[1] + ((w[1] - v[1]) * j) / 3,
            ]);
        });
        arr = b;
      }
      let pp = arr.map(([u, v]) =>
        rot === 90
          ? [160 - v * (R * d[1] + offset), y + u * (R * d[0] + offset)]
          : [160 + u * (R * d[0] + offset), y + v * (R * d[1] + offset)],
      );
      art += `<polygon points="${pts(pp)}" fill="none" stroke="${g}" stroke-width="${sz * 2 + 2}" stroke-linejoin="round"/>`;
      pp.forEach(([xx, yy]) => (art += gem("round", xx, yy, sz)));
    }
  }
  if (bezel) {
    let p = pathPoints(r.shape).map(([u, v]) => [
      u * (R * d[0] + 4),
      v * (R * d[1] + 4),
    ]);
    if (s === "half") {
      art += `<g transform="translate(160 ${y}) rotate(${rot})"><path d="M ${-R * d[0] - 4} ${-R * 0.43} Q ${-R * d[0] - 12} 0 ${-R * d[0] - 4} ${R * 0.43} M ${R * d[0] + 4} ${-R * 0.43} Q ${R * d[0] + 12} 0 ${R * d[0] + 4} ${R * 0.43}" fill="none" stroke="${g}" stroke-width="7" stroke-linecap="round"/></g>`;
    } else
      art += `<polygon points="${pts(p)}" transform="translate(160 ${y}) rotate(${rot})" fill="${g}" stroke="${m[0]}" stroke-width="1.1"/>`;
  }
  art += gem(r.shape, x, y, R, col, rot, "none", 0, r.ratio);
  if (!bezel) {
    let angles =
      s === "six" ? [0, 60, 120, 180, 240, 300] : [44, 136, 224, 316];
    if (r.shape === "pear") angles = [0, 135, 225];
    if (r.shape === "marquise") angles = [0, 90, 180, 270];
    for (let a of angles) {
      let t = ((a - 90) * Math.PI) / 180;
      let px = Math.cos(t) * R * d[0] * 0.97,
        py = Math.sin(t) * R * d[1] * 0.97;
      let xx = 160 + (rot === 90 ? -py : px),
        yy = y + (rot === 90 ? px : py);
      art += `<circle cx="${xx}" cy="${yy}" r="3.6" fill="${g}" stroke="${m[0]}" stroke-width=".6"/>`;
    }
  }
  if (s === "milgrain")
    for (let i = 0; i < 30; i++) {
      let t = (i * Math.PI) / 15;
      art += `<circle cx="${160 + Math.cos(t) * (R * d[0] + 5)}" cy="${y + Math.sin(t) * (R * d[1] + 5)}" r="1.2" fill="${m[3]}"/>`;
    }
  return art + `</svg>`;
}
const sample = (f, s) =>
  spec(
    f,
    s,
    f === "vintage"
      ? "emerald"
      : f === "bezel"
        ? "oval"
        : f === "three"
          ? "oval"
          : f === "halo"
            ? "cushion"
            : "round",
    f === "vintage" || f === "accent" ? "white" : "yellow",
  );
function heading(k, t, d) {
  return `<div class="sectionhead"><div><div class="eyebrow">${k}</div><h2>${t}</h2><p>${d}</p></div></div>`;
}
function familyCard(r, title, desc, action, tag = "", reference) {
  return `<button class="familycard card" onclick="${action}"><div class="art">${reference ? catalogImage(reference) : renderRing(r)}</div><div class="cardbody"><h3>${title}</h3><p>${desc}</p><span class="tag">${tag || "Explore this direction →"}</span></div></button>`;
}
function go(tab) {
  state.tab = tab;
  render(true);
}
function choose(f, s = "", shape = "") {
  if (shape === "emerald" && f !== "color") {
    state.f = f;
    state.sub = s;
    state.step = 2;
    openEmerald(f, s);
    return;
  }
  state.f = f;
  state.sub = s;
  state.shape = shape;
  state.step = shape ? 3 : s ? 2 : 1;
  state.limit = 36;
  state.metal = "all";
  state.size = "all";
  render(true);
}
function stepTo(k) {
  state.step = k;
  if (k === 0) {
    state.f = state.sub = state.shape = "";
  } else if (k === 1) {
    state.sub = state.shape = "";
  } else if (k === 2) {
    state.shape = "";
  }
  state.limit = 36;
  render(true);
}
function exploreAll() {
  state.step = 3;
  state.f = state.sub = state.shape = "";
  state.limit = 36;
  render(true);
}
function setFilter(k, v) {
  if (k === "shape" && v === "emerald" && state.f !== "color") {
    openEmerald(state.f, state.sub);
    return;
  }
  state[k] = v;
  state.limit = 36;
  render();
}
function heart(key, obj) {
  if (favorites[key]) delete favorites[key];
  else favorites[key] = obj;
  save("favorites", favorites);
  const action = document.activeElement?.getAttribute("onclick");
  const modal = document.getElementById("modal");
  render();
  if (modal.open) showDetail(key, obj);
  if (action) {
    const container = modal.open ? modal : document.getElementById("app");
    [...container.querySelectorAll("button[onclick]")]
      .find((button) => button.getAttribute("onclick") === action)
      ?.focus({ preventScroll: true });
  }
  toast(favorites[key] ? "Saved to inspiration board" : "Removed from board");
}
function toggleRing(key) {
  let [f, sub, shape, metal, size, profile, ratio, orientation] =
    key.split("|");
  heart(key, {
    type: "ring",
    ...spec(f, sub, shape, metal, size, profile, ratio, orientation),
  });
}
function togglePhoto(i) {
  heart("photo" + i, { type: "photo", i });
}
function heartBtn(key, action) {
  let liked = !!favorites[key];
  return `<button class="heart ${liked ? "liked" : ""}" aria-pressed="${liked}" aria-label="${liked ? "Remove from" : "Save to"} favorites" onclick="${action}">${liked ? "♥" : "♡"}</button>`;
}
function ringTitle(r) {
  return (
    shname(r.shape) +
    (r.ratio ? " " + Number(r.ratio).toFixed(2) + ":1" : "") +
    " · " +
    subname(r.f, r.sub)
  );
}
function ringCard(r) {
  const key = idFor(r);
  const title = ringTitle(r);
  return `<article class="card">${heartBtn(key, `toggleRing('${key}')`)}<button class="art" aria-label="View ${esc(title)}" onclick="openRing('${key}')">${renderRing(r, state.view)}</button><div class="cardbody"><h3>${esc(title)}</h3><div class="meta"><span class="chip"><i class="swatch" style="background:${metals.find((a) => a[0] === r.metal)[2]}"></i>${mname(r.metal)}</span><span class="chip">${r.size} focal stone</span>${r.ratio ? `<span class="chip">${r.orientation === "east" ? "East–west" : "North–south"}</span><span class="chip">${r.profile} profile</span>` : ""}</div><div class="photofoot"><span>Concept illustration</span><button class="text-button" onclick="openRing('${key}')">Design details →</button></div></div></article>`;
}
function imageSearch(r) {
  return (
    "https://www.google.com/search?tbm=isch&q=" +
    encodeURIComponent(
      shname(r.shape) +
        " " +
        (r.ratio
          ? r.ratio +
            " ratio " +
            (r.orientation === "east" ? "east west" : "north south") +
            " "
          : "") +
        subname(r.f, r.sub) +
        " " +
        mname(r.metal) +
        " engagement ring wedding band",
    )
  );
}
function photoCard(p, i) {
  let fallback = sample(
    p[1] === "fit" || p[1] === "guide" ? "sol" : p[1],
    lookup(p[1])?.subs[0][0] || "plain",
  );
  return `<article class="card">${heartBtn("photo" + i, `togglePhoto(${i})`)}<button class="art" onclick="showDetail('photo${i}',{type:'photo',i:${i}})"><img loading="lazy" src="${esc(p[3])}" alt="${esc(p[0])}" onerror="this.classList.add('hidden');this.nextElementSibling.classList.remove('hidden')"><div class="hidden" style="height:100%">${renderRing(fallback)}<span>Illustration fallback</span></div></button><div class="cardbody"><h3>${esc(p[0])}</h3><div class="photofoot"><span>${esc(p[2])}</span><a href="${esc(p[4])}" target="_blank" rel="noopener">Source ↗</a></div></div></article>`;
}
function gallery() {
  let fs = state.f ? [lookup(state.f)] : families;
  let ss =
    state.shape && state.shape !== "all"
      ? shapes.filter((x) => x[0] === state.shape)
      : shapes;
  let ms =
    state.metal === "all" ? metals : metals.filter((x) => x[0] === state.metal);
  let zs = state.size === "all" ? ["medium", "small", "large"] : [state.size];
  let rs = [];
  for (let z of zs)
    for (let m of ms)
      for (let sh of ss)
        for (let f of fs)
          for (let sub of f.subs.filter(
            (a) => !state.sub || state.sub === "all" || a[0] === state.sub,
          ))
            rs.push(spec(f.id, sub[0], sh[0], m[0], z));
  return rs;
}
function options(arr, value) {
  return arr
    .map(
      ([v, t]) =>
        `<option value="${esc(v)}" ${value === v ? "selected" : ""}>${esc(t)}</option>`,
    )
    .join("");
}
function explore() {
  let f = lookup(state.f);
  let sub = f?.subs.find((a) => a[0] === state.sub);
  let steps = [
    "Style family",
    "Design details",
    "Center shape",
    "Inspiration gallery",
  ];
  let path = `<div class="steps">${steps.map((s, i) => `<button class="${state.step === i ? "current" : ""}" ${i > state.step ? "disabled" : ""} onclick="stepTo(${i})">${i + 1}. ${s}</button>${i < 3 ? "<span>›</span>" : ""}`).join("")}</div>`;
  if (state.step === 0)
    return `<section class="hero"><div class="hero-copy"><h1>Find your ring style</h1><p>Compare center stones and settings, see how big a stone looks on a hand, and save your favorites for a jeweler.</p><div class="toolbar hero-actions"><button class="primary" onclick="openEmerald()">Explore emerald cuts →</button><button onclick="openReferences()">Browse real rings →</button><button onclick="exploreAll()">Browse design concepts</button></div></div><button class="hero-art hero-image" onclick="openCatalog('msr-475')" aria-label="View emerald cut in a yellow-tone bezel">${catalogImage(catalogById.get("msr-475"), "eager")}<span>Messi Jewelry · MSR-475</span></button></section><section class="howto" aria-label="How Ring Atelier works"><button onclick="jumpTo('families')"><b>1</b><span><strong>Save what catches your eye</strong><small>Tap ♡ on any ring. No ring terms needed.</small></span></button><button onclick="go('specs')"><b>2</b><span><strong>Choose a size and stone</strong><small>See carat weights on a hand, then note the details.</small></span></button><button onclick="go('band')"><b>3</b><span><strong>Fit it to her band</strong><small>Add her band, then export a brief for a jeweler.</small></span></button></section><p class="small howto-terms">New to ring terms? <button class="text-button" onclick="openRingWords()">See ring words, decoded</button></p>${path}<div id="families" class="anchor">${heading("01 / Start broad", "Which settings catch your eye?", "Choose a family to compare settings, stone shapes and wedding-band pairings.")}</div><div class="grid familygrid">${families.map((f) => familyCard(sample(f.id, f.subs[0][0]), f.name, f.desc, `choose('${f.id}')`, "Explore family →", catalogById.get(familyCovers[f.id]))).join("")}</div>`;
  if (state.step === 1 && f)
    return `${path}${heading("02 / Refine the silhouette", f.name, "Choose a more specific design, or keep the whole family in play.")}<div class="toolbar"><button onclick="stepTo(0)">← All families</button><button class="primary" onclick="choose('${f.id}','all')">See all ${f.name.toLowerCase()} →</button></div><div class="grid familygrid">${f.subs.map((s) => familyCard(sample(f.id, s[0]), s[1], s[2], `choose('${f.id}','${s[0]}')`, "", catalogFor({ family: f.id, detail: s[0] })[0])).join("")}</div>${catalogSection("More from this family", { family: f.id })}`;
  if (state.step === 2 && f)
    return `${path}${heading("03 / Choose the focal stone", sub?.[1] || f.name, "Which outline do you like? Compare shapes on a similar setting, not just as loose stones.")}<div class="toolbar"><button onclick="stepTo(1)">← Design details</button><button class="primary" onclick="choose('${f.id}','${state.sub}','all')">Show all shapes →</button></div><div class="grid familygrid">${shapes.map((s) => familyCard(spec(f.id, sub?.[0] || f.subs[0][0], s[0]), s[1], s[2], `choose('${f.id}','${state.sub}','${s[0]}')`, s[0] === "emerald" && f.id !== "color" ? "Explore proportions and settings →" : "")).join("")}</div>${catalogSection("See the setting on real rings", { family: f.id }, sub?.[0])}`;
  let rs = gallery();
  const matches = {};
  if (state.f) matches.family = state.f;
  if (state.shape && state.shape !== "all") matches.shape = state.shape;
  if (state.metal !== "all") matches.metal = state.metal;
  return `${path}${heading("04 / Build your inspiration board", sub?.[1] || f?.name || "Explore every ring", "Tap any heart to save a design. Open the image for details, alternate views and a real-image search.")}<div class="controls"><label>Family <select onchange="state.f=this.value;state.sub='';state.limit=36;render()">${options([["", "All families"], ...families.map((x) => [x.id, x.name])], state.f)}</select></label>${f ? `<label>Detail <select onchange="setFilter('sub',this.value)">${options([["", "All details"], ["all", "All (guided)"], ...f.subs], state.sub)}</select></label>` : ""}<label>Shape <select onchange="setFilter('shape',this.value)">${options([["", "All shapes"], ["all", "All (guided)"], ...shapes], state.shape)}</select></label><label>Metal <select onchange="setFilter('metal',this.value)">${options([["all", "All metals"], ...metals], state.metal)}</select></label><label>Size impression <select onchange="setFilter('size',this.value)">${options(
    [
      ["all", "All sizes"],
      ["small", "Subtle"],
      ["medium", "Balanced"],
      ["large", "Statement"],
    ],
    state.size,
  )}</select></label><label>View <select onchange="setFilter('view',this.value)">${options(
    [
      ["front", "Ring only"],
      ["stack", "With band"],
      ["side", "Side profile"],
    ],
    state.view,
  )}</select></label><button onclick="go('board')">View saved ♡</button><button onclick="openSizer('${matches.shape || ""}')">Carat sizes on a hand</button></div>${catalogSection("Catalog examples for this selection", matches, sub?.[0])}<div class="count">${Math.min(rs.length, state.limit)} of ${rs.length.toLocaleString()} concept combinations · size impressions are not carat weights</div><div class="grid" style="margin-top:12px">${rs.slice(0, state.limit).map(ringCard).join("")}</div>${rs.length > state.limit ? `<div class="more"><button class="primary" onclick="state.limit+=36;render()">Show 36 more designs</button></div>` : ""}<div class="note">These concept illustrations show how design choices change the silhouette. Confirm setting height and band clearance with your jeweler.</div>`;
}
function bandPage() {
  const savedRings = Object.entries(favorites).filter(
    ([, ring]) => ring.type === "ring",
  );
  const selected =
    savedRings.find(([key]) => key === state.bandPick) || savedRings[0];
  const preview =
    selected?.[1] || spec("sol", "cat", "oval", band.metal, "medium");
  const picker = savedRings.length
    ? `<label for="band-design">Saved ring concept</label><select id="band-design" onchange="state.bandPick=this.value;render()">${options(
        savedRings.map(([key, ring]) => [key, ringTitle(ring)]),
        selected[0],
      )}</select>`
    : "";
  return `${heading("The existing wedding band", "Make them work together", "A centered design is the starting point. The side profile and actual measurements determine whether the rings sit comfortably together.")}<div class="split"><div class="panel"><h3>Her existing band</h3><label for="band-style">Band style</label><select id="band-style" onchange="updateBand('style',this.value)">${options(
    bandStyles,
    band.style,
  )}</select><label for="band-metal">Metal tone</label><select id="band-metal" onchange="updateBand('metal',this.value)">${options(metals, band.metal)}</select><label for="band-width">Band width (mm)</label><input id="band-width" type="number" min="0.5" max="12" step="0.1" value="${esc(band.width)}" oninput="updateBand('width',this.value)"><label for="band-height">Band thickness / height above finger (mm, optional)</label><input id="band-height" type="number" min="0.5" max="8" step="0.1" value="${esc(band.height)}" placeholder="Measure with calipers" oninput="updateBand('height',this.value)"><label for="band-gap">Desired fit</label><select id="band-gap" onchange="updateBand('gap',this.value)">${options(
    fitChoices,
    band.gap,
  )}</select><label for="band-notes">Other details or measurements</label><textarea id="band-notes" oninput="updateBand('notes',this.value)" placeholder="Ring size, diamonds, photos to send jeweler…">${esc(band.notes)}</textarea><p class="small">Defaults are illustrative, not measurements of her ring.</p></div><div class="panel"><h3>Stack preview</h3>${picker}<div class="largeart" id="band-preview">${renderRing(preview, "stack")}</div><p class="small">Concept overlay only. It does not model curved bands, actual thickness, finger shape or guaranteed clearance.</p><div class="note"><strong>Ask for a flush-fit CAD.</strong><br>Request top, side and cross-section views with the existing band's width, height and ring size. A raised basket or cathedral can help, but its bridge and prongs still need to clear the band. Low bezels and some large halos or side stones can require a gap or contour.</div></div></div>${catalogSection("Wedding-band and ring-stack examples", { family: "fit" })}`;
}
function updateBand(key, value) {
  band[key] = value;
  save("band", band);
  if (["style", "metal", "width"].includes(key)) {
    const picker = document.getElementById("band-design");
    const preview =
      (picker && favorites[picker.value]) ||
      spec("sol", "cat", "oval", band.metal, "medium");
    document.getElementById("band-preview").innerHTML = renderRing(
      preview,
      "stack",
    );
  }
}
function brief() {
  const rows = Object.values(favorites).map((r) => {
    if (r.type === "catalog") {
      const ring = catalogById.get(r.id);
      return `${ring.title} / ${catalogCredit(ring)} / ${referenceUrl(r.id)}`;
    }
    if (r.type === "photo") return `${photos[r.i][0]} / ${photos[r.i][4]}`;
    return `${lookup(r.f).name} / ${subname(r.f, r.sub)} / ${shname(r.shape)}${r.ratio ? ` ${r.ratio}:1 ${r.orientation === "east" ? "east–west" : "north–south"}` : ""} / ${mname(r.metal)} / ${r.size} size impression / ${r.profile} concept profile`;
  });
  const patterns = patternLines();
  const specs = specText();
  return `RING INSPIRATION BRIEF\nCentered engagement-style ring to pair with existing wedding band.\n\nSAVED DIRECTIONS (${rows.length})\n${rows.map((x, i) => `${i + 1}. ${x}`).join("\n") || "None selected yet"}${patterns.length ? `\n\nPATTERNS IN SAVED FAVORITES\n${patterns.join("\n")}` : ""}${specs ? `\n\nCENTER STONE & SETTING PREFERENCES (sizes are typical diamond proportions; confirm actual measurements)\n${specs}` : ""}\n\nEXISTING BAND (verify measurements)\nStyle: ${labelFor(bandStyles, band.style)}\nMetal: ${mname(band.metal)}\nWidth: ${band.width ? band.width + " mm" : "unknown"}\nThickness: ${band.height ? band.height + " mm" : "unknown"}\nFit preference: ${labelFor(fitChoices, band.gap)}\nBand notes: ${band.notes || "None"}\n\nPERSONAL NOTES\n${notes || "None"}\n\nJEWELER: Please provide actual stone dimensions, ring size, metal purity, band width/thickness, center height, and CAD of both rings together to confirm fit. Concept drawings are not production specifications.`;
}
function boardPage() {
  let vals = Object.entries(favorites);
  return `${heading("Your personal collection", "The inspiration board", "Save whatever feels right. Compare images side by side, then share a clear direction with a jeweler.")}<div class="toolbar"><button class="primary" onclick="downloadBrief()">Export design brief</button><button onclick="copyBrief()">Copy brief</button><button onclick="window.print()">Print / save PDF</button><button onclick="go('specs')">Size &amp; specs</button><button onclick="go('band')">Edit band details</button></div>${
    vals.length
      ? `<div class="panel board-summary" style="margin-bottom:16px"><div class="stat">${vals.length} saved</div>${leaningsHTML()}</div><div class="grid">${vals
          .map(([, r]) => {
            if (r.type === "catalog") return catalogCard(catalogById.get(r.id));
            return r.type === "photo"
              ? photoCard(photos[r.i], r.i)
              : ringCard(r);
          })
          .join("")}</div>`
      : `<div class="empty"><h3>Nothing saved yet</h3><p>Tap the hearts on any design or real ring.</p><button class="primary" style="margin-top:16px" onclick="go('explore')">Explore styles →</button></div>`
  }${specPanel()}<div class="panel" style="margin-top:22px"><h3>Notes for the jeweler</h3><textarea aria-label="Notes for the jeweler" placeholder="Preferred stone shape, budget, ring size…" oninput="updateNotes(this.value)">${esc(notes)}</textarea><div class="summary">${esc(brief())}</div></div>`;
}
function updateNotes(value) {
  notes = value;
  save("notes", notes);
  document.querySelector(".summary").textContent = brief();
}
function downloadBrief() {
  let a = document.createElement("a");
  let url = URL.createObjectURL(
    new Blob([brief()], { type: "text/plain;charset=utf-8" }),
  );
  a.href = url;
  a.download = "ring-inspiration-brief.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function copyBrief() {
  try {
    await navigator.clipboard.writeText(brief());
    toast("Copied design brief");
  } catch (e) {
    downloadBrief();
    toast("Clipboard unavailable; brief downloaded");
  }
}
function openRing(k) {
  let [f, sub, shape, metal, size, profile, ratio, orientation] = k.split("|");
  showDetail(k, {
    type: "ring",
    ...spec(f, sub, shape, metal, size, profile, ratio, orientation),
  });
}
function showDetail(key, ring) {
  const modal = document.getElementById("modal");
  const wasOpen = modal.open;
  let content;
  if (ring.type === "catalog") {
    content = catalogDetail(key, ring.id);
  } else if (ring.type === "photo") {
    const photo = photos[ring.i];
    content = `<div class="eyebrow">Retailer reference</div><h2 id="detail-title">${esc(photo[0])}</h2>
      <div class="largeart"><img src="${esc(photo[3])}" alt="${esc(photo[0])}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><p class="image-unavailable" hidden>Image unavailable. Open the retailer page below.</p></div>
      <div class="toolbar"><button aria-pressed="${Boolean(favorites[key])}" onclick="togglePhoto(${ring.i})">${favorites[key] ? "♥ Saved" : "♡ Save"}</button>
      <a class="pill" href="${esc(photo[4])}" target="_blank" rel="noopener">Open at ${esc(photo[2])} ↗</a></div>`;
  } else {
    const references = {
      family: ring.f,
      shape: ring.shape,
      ...(ring.ratio
        ? { emeraldDiamond: true, orientation: ring.orientation }
        : {}),
    };
    const filtered = catalogFor(references);
    const related = filtered.length ? references : { family: ring.f };
    const picks = catalogFor(related).slice(0, 3);
    content = `<div class="eyebrow">${lookup(ring.f).name} · concept</div>
      <h2 id="detail-title">${esc(ringTitle(ring))}</h2>
      <div class="split">
        <figure><div class="largeart">${renderRing(ring, "front")}</div><figcaption>Ring only</figcaption></figure>
        <figure><div class="largeart">${renderRing(ring, "stack")}</div><figcaption>With wedding band</figcaption></figure>
      </div>
      <div class="toolbar">
        <button aria-pressed="${Boolean(favorites[key])}" onclick="toggleRing('${key}')">${favorites[key] ? "♥ Saved" : "♡ Save concept"}</button>
        <button onclick="openRing('${idFor({ ...ring, profile: ring.profile === "raised" ? "low" : "raised" })}')">Show ${ring.profile === "raised" ? "low" : "raised"} profile</button>
        <button onclick="openSizer('${ring.shape}','${ring.ratio || ""}','${ring.orientation || ""}')">See sizes on a hand</button>
        <a class="pill" href="${imageSearch(ring)}" target="_blank" rel="noopener">Search for real rings ↗</a>
      </div>
      <div class="split">
        <div class="largeart">${renderRing(ring, "side")}</div>
        <div><h3>${mname(ring.metal)}</h3><p>${lookup(ring.f).subs.find((detail) => detail[0] === ring.sub)[2]}</p>
        <p>${ring.size} focal stone impression · ${ring.profile} profile sketch${ring.ratio ? ` · ${ring.orientation === "east" ? "East–west" : "North–south"}` : ""}</p>
        <div class="note">Ask your jeweler to model the ring against your wedding band to confirm clearance.</div></div>
      </div>
      ${
        picks.length
          ? `<div class="modal-references"><h3>${filtered.length ? "Related catalog rings" : "More from this setting family"}</h3>
        <div class="grid">${picks.map((item) => `<button class="detail-reference" onclick="openCatalog('${item.id}')">${catalogImage(item)}<span>${item.sku}</span></button>`).join("")}</div></div>`
          : ""
      }`;
  }
  modal.innerHTML = `<div class="modalinner"><button class="close" aria-label="Close details" onclick="closeModal()">✕</button>${content}</div>`;
  if (!wasOpen) {
    modal.showModal();
    document.body.style.overflow = "hidden";
  } else {
    modal.querySelector(".close").focus({ preventScroll: true });
  }
}
const detailDialog = document.getElementById("modal");
function closeModal() {
  if (detailDialog.open) detailDialog.close();
}
detailDialog.addEventListener("close", () => {
  document.body.style.overflow = "";
});
detailDialog.addEventListener("click", (event) => {
  if (event.target === detailDialog) closeModal();
});
let tt;
function toast(t) {
  let el = document.getElementById("toast");
  el.textContent = t;
  el.classList.remove("hidden");
  clearTimeout(tt);
  tt = setTimeout(() => el.classList.add("hidden"), 1700);
}
function render(top = false) {
  let app = document.getElementById("app");
  app.innerHTML =
    {
      explore,
      emerald: emeraldPage,
      photos: photoPage,
      specs: specsPage,
      band: bandPage,
      board: boardPage,
    }[state.tab]() +
    `<footer class="footer">Ring Atelier · Original visual concepts for inspiration. Real reference images belong to their respective sources. Ring setting terminology: <a href="https://4cs.gia.edu/en-us/blog/guide-to-ring-settings/" target="_blank" rel="noopener">GIA</a>. Fit guidance: <a href="https://www.adiamor.com/blog/engagement-rings/do-you-need-a-flush-set-engagement-ring" target="_blank" rel="noopener">Adiamor</a>. ${storageOK ? "Favorites are saved locally in this browser." : "Local storage is unavailable; export your brief before closing."}</footer>`;
  for (let tab of ["explore", "emerald", "photos", "specs", "band", "board"])
    document
      .getElementById("nav" + tab[0].toUpperCase() + tab.slice(1))
      .classList.toggle("active", state.tab === tab);
  document.getElementById("heartCount").textContent =
    Object.keys(favorites).length;
  for (const button of document.querySelectorAll("nav button")) {
    if (button.classList.contains("active"))
      button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  }
  // On narrow screens the nav scrolls sideways; keep the current tab in view.
  const nav = document.querySelector("header nav"),
    current = nav.querySelector(".active");
  if (current && nav.scrollWidth > nav.clientWidth) {
    const navBox = nav.getBoundingClientRect(),
      box = current.getBoundingClientRect();
    if (box.left < navBox.left || box.right > navBox.right - 56)
      nav.scrollLeft += box.left - navBox.left - 12;
  }
  if (top) window.scrollTo({ top: 0, behavior: "instant" });
}
const ratios = [
  "1.10",
  "1.20",
  "1.30",
  "1.40",
  "1.50",
  "1.60",
  "1.70",
  "1.80",
  "1.90",
  "2.00",
];
const eState = {
  stage: 0,
  ratio: "all",
  f: "",
  sub: "",
  orientation: "all",
  metal: "all",
  size: "all",
  profile: "all",
  limit: 36,
};
function openEmerald(f = "", sub = "") {
  Object.assign(eState, {
    stage: 0,
    ratio: "all",
    f: f === "color" ? "" : f || "",
    sub: f === "color" || sub === "all" ? "" : sub || "",
    orientation: "all",
    metal: "all",
    size: "all",
    profile: "all",
    limit: 36,
  });
  state.tab = "emerald";
  state.view = "front";
  render(true);
}
function eSet(k, v) {
  eState[k] = v;
  if (
    k === "f" ||
    (k === "orientation" && v === "north" && eState.sub === "east")
  )
    eState.sub = "";
  eState.limit = 36;
  render();
}
function eStage(n) {
  eState.stage = n;
  eState.limit = 36;
  render(true);
}
function ePick(k, v, n) {
  eState[k] = v;
  if (
    k === "f" ||
    (k === "orientation" && v === "north" && eState.sub === "east")
  )
    eState.sub = "";
  eStage(n);
}
function eSample(
  ratio = "1.50",
  orientation = "north",
  f = eState.f || "sol",
  sub = eState.sub || lookup(f).subs[0][0],
) {
  return spec(
    f,
    sub,
    "emerald",
    "yellow",
    "medium",
    "raised",
    ratio,
    orientation,
  );
}
function eGallery() {
  let out = [];
  let fs = eState.f
    ? [lookup(eState.f)]
    : families.filter((x) => x.id !== "color");
  let rs = eState.ratio === "all" ? ratios : [eState.ratio];
  let os =
    eState.orientation === "all" ? ["north", "east"] : [eState.orientation];
  let ms = eState.metal === "all" ? metals.map((x) => x[0]) : [eState.metal];
  let zs = eState.size === "all" ? ["medium", "small", "large"] : [eState.size];
  let ps = eState.profile === "all" ? ["raised", "low"] : [eState.profile];
  for (let m of ms)
    for (let z of zs)
      for (let p of ps)
        for (let q of rs)
          for (let o of os)
            for (let f of fs)
              for (let sub of f.subs.filter(
                (s) => !eState.sub || s[0] === eState.sub,
              )) {
                if (sub[0] === "east" && o === "north") continue;
                out.push(spec(f.id, sub[0], "emerald", m, z, p, q, o));
              }
  return out;
}
function emeraldPage() {
  let e = eState;
  let f = lookup(e.f);
  let selected = e.ratio === "all" ? "1.50" : e.ratio;
  let crumb = `<div class="steps">${["Proportions", "Orientation", "Setting family", "Setting details", "Gallery"].map((x, i) => `<button class="${e.stage === i ? "current" : ""}" onclick="eStage(${i})">${i + 1}. ${x}</button>${i < 4 ? "<span>›</span>" : ""}`).join("")}</div>`;
  const references = { emeraldDiamond: true };
  if (e.f) references.family = e.f;
  if (e.orientation !== "all") references.orientation = e.orientation;
  if (e.metal !== "all") references.metal = e.metal;
  let head = `${heading("", "Explore emerald-cut diamonds", "Compare ten length-to-width ratios, then choose an orientation and setting. Save your favorites and preview them with your wedding band.")}<div class="toolbar"><button onclick="go('explore')">← Main explorer</button><button class="primary" onclick="eStage(4)">Browse all combinations →</button><button onclick="go('board')">Saved hearts ♡</button></div>${crumb}`;
  if (e.stage === 0)
    return (
      head +
      `${heading("01 / Stone proportions", "How elongated?", "Compare the outlines at approximately equal face-up area. The drawings show length-to-width ratios.")}<div class="toolbar"><button onclick="ePick('ratio','all',1)">Keep all ratios →</button><button onclick="openSizer('emerald','${selected}')">See ratios at real size on a hand</button></div><div class="grid familygrid">${ratios.map((q) => familyCard(eSample(q), q + ":1", +q < 1.3 ? "Nearly square" : +q < 1.5 ? "Compact rectangle" : +q < 1.7 ? "Classic elongated" : +q < 1.9 ? "Slender rectangle" : "Very elongated", `ePick('ratio','${q}',1)`)).join("")}</div>${catalogSection("Emerald-cut catalog rings", { emeraldDiamond: true }, "")}`
    );
  if (e.stage === 1)
    return (
      head +
      `${heading("02 / Orientation", "Which direction?", "North–south is the conventional vertical orientation. East–west rotates the diamond across the finger.")}<div class="toolbar"><button onclick="ePick('orientation','all',2)">Compare both →</button><button onclick="openSizer('emerald','${selected}','east')">Try east–west on a hand</button></div><div class="grid familygrid">${[
        ["north", "North–south", "Vertical, classic"],
        ["east", "East–west", "Horizontal, modern"],
      ]
        .map(([o, n, d]) =>
          familyCard(
            eSample(selected, o),
            n,
            d,
            `ePick('orientation','${o}',2)`,
          ),
        )
        .join(
          "",
        )}</div>${catalogSection("North–south catalog rings", { emeraldDiamond: true, orientation: "north" })}${catalogSection("East–west catalog rings", { emeraldDiamond: true, orientation: "east" })}`
    );
  if (e.stage === 2)
    return (
      head +
      `${heading("03 / Setting family", "What surrounds the diamond?", "Keep the center shape consistent while comparing the overall style.")}<div class="toolbar"><button onclick="ePick('f','',4)">All families →</button></div><div class="grid familygrid">${families
        .filter((x) => x.id !== "color")
        .map((f) =>
          familyCard(
            eSample(
              selected,
              e.orientation === "east" ? "east" : "north",
              f.id,
              f.subs[0][0],
            ),
            f.name,
            f.desc,
            `ePick('f','${f.id}',3)`,
            "",
            catalogFor({
              emeraldDiamond: true,
              family: f.id,
              orientation: references.orientation,
            })[0],
          ),
        )
        .join("")}</div>`
    );
  if (e.stage === 3 && f)
    return (
      head +
      `${heading("04 / Setting details", f.name, "Choose a specific setting or see the complete family.")}<div class="toolbar"><button onclick="ePick('sub','',4)">All details →</button></div><div class="grid familygrid">${f.subs
        .filter(([id]) => id !== "east" || e.orientation !== "north")
        .map(([id, n, d]) =>
          familyCard(
            eSample(
              selected,
              e.orientation === "east" ? "east" : "north",
              f.id,
              id,
            ),
            n,
            d,
            `ePick('sub','${id}',4)`,
            "",
            catalogFor({ ...references, detail: id })[0],
          ),
        )
        .join(
          "",
        )}</div>${catalogSection("Catalog rings in this setting family", references, e.sub)}`
    );
  let rs = eGallery();
  return (
    head +
    `${heading("05 / Inspiration gallery", "Explore the combinations", "Filter freely, switch to side or stacked views, and heart your favorites.")}<div class="controls">${[
      [
        "ratio",
        "Ratio",
        [["all", "All ratios"], ...ratios.map((q) => [q, q + ":1"])],
      ],
      [
        "orientation",
        "Orientation",
        [
          ["all", "Both"],
          ["north", "North–south"],
          ["east", "East–west"],
        ],
      ],
      [
        "f",
        "Family",
        [
          ["", "All families"],
          ...families
            .filter((x) => x.id !== "color")
            .map((x) => [x.id, x.name]),
        ],
      ],
      ...(f
        ? [
            [
              "sub",
              "Detail",
              [
                ["", "All details"],
                ...f.subs.filter(
                  ([id]) => id !== "east" || e.orientation !== "north",
                ),
              ],
            ],
          ]
        : []),
      ["metal", "Metal", [["all", "All metals"], ...metals]],
      [
        "size",
        "Size",
        [
          ["all", "All sizes"],
          ["small", "Subtle"],
          ["medium", "Balanced"],
          ["large", "Statement"],
        ],
      ],
      [
        "profile",
        "Profile",
        [
          ["all", "Both profiles"],
          ["low", "Low"],
          ["raised", "Raised"],
        ],
      ],
    ]
      .map(
        ([k, n, opts]) =>
          `<label>${n} <select aria-label="${n}" onchange="eSet('${k}',this.value)">${options(opts, e[k])}</select></label>`,
      )
      .join(
        "",
      )}<label>View <select onchange="state.view=this.value;render()">${options(
      [
        ["front", "Ring only"],
        ["stack", "With band"],
        ["side", "Side profile"],
      ],
      state.view,
    )}</select></label></div>${catalogSection("Emerald-cut catalog references", references, e.sub)}<div class="count">Showing ${Math.min(e.limit, rs.length)} of ${rs.length.toLocaleString()} emerald-cut concepts</div><div class="grid" style="margin-top:12px">${rs.slice(0, e.limit).map(ringCard).join("")}</div>${rs.length === 0 ? '<div class="note">No designs match. Try both orientations or another setting.</div>' : ""}${rs.length > e.limit ? '<div class="more"><button class="primary" onclick="eState.limit+=36;render()">Show 36 more</button></div>' : ""}<div class="note">Ratios describe the concept drawings. Ask your jeweler for exact dimensions and wedding-band clearance.</div>`
  );
}

const familyCovers = {
  sol: "msr-497",
  accent: "msr-1379",
  three: "msr-1406",
  halo: "msr-898",
  bezel: "ms-433",
  vintage: "msr-1842",
  sculpt: "msr-1757",
  color: "msr-773",
};

window.addEventListener("hashchange", followReferenceLink);
render();
followReferenceLink();
