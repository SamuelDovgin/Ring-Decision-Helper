# Ring Atelier

Ring Atelier is a visual ring-style explorer for pairing an engagement-style ring with an existing wedding band. Open the [live app](https://samueldovgin.github.io/Ring-Decision-Helper/).

- **Explore** starts with eight setting families and guides you through setting details, ten center shapes, and a concept gallery.
- **Emerald cut** compares ten length-to-width ratios from 1.10:1 to 2.00:1, north–south and east–west orientations, seven setting families, and options for metal tone, stone-size impression, and setting height.
- **Real rings** includes 129 images from the Messi Jewelry March 2026 catalog and external retailer references. Catalog references carry the model number and PDF page and can be linked directly.
- **Size & specs** shows how big a center stone looks on a hand, from 0.5 to 5 ct, in every shape, with prongs, a bezel, or a halo and next to her band. It turns carat weight into approximate millimeters, compares sizes or shapes side by side, and asks picture-first questions about stone type, color, clarity, accent stones, metal, setting height, and band width. Every question has a "Not sure yet" answer, and a glossary explains the terms a jeweler is likely to use.
- **Band fit** records the existing band's dimensions and fit preference, then previews a saved concept alongside it.
- **Inspiration board** brings saved concepts and references together with your notes, shows which shapes, metals, and styles your saves lean toward, and lists your saved sizes and specs. Export a text brief, copy it, or print the board.

Concept views are schematic. The catalog attributes describe visible design features and colors. Size on a hand uses typical diamond proportions for each shape, so millimeters are approximate. A jeweler can confirm physical measurements, materials, stone details, and clearance.

Favorites, band measurements, notes, and size and spec choices are stored in the current browser. The app has no account, analytics, or server-side profile. A copied reference link shares the selected catalog item, and an exported brief contains the details you entered.

## Add to the iPhone Home Screen

Open the live app in Safari, then choose **Share → Add to Home Screen**. Leave **Open as Web App** enabled if Safari offers the option. Ring Atelier opens in a standalone window. The tab and Home Screen icons feature a white emerald-cut diamond above a gold ring.

## Project context

See [Product context](docs/product-context.md) for the design goals and how the app is organized. [AGENTS.md](AGENTS.md) records the conventions to keep when changing it.

## Run locally

Open `index.html` directly or serve the folder from its root:

```sh
python3 -m http.server 8000
```

Visit `http://localhost:8000`. The local catalog assets work without retailer servers. External reference images and source links need internet access.

## GitHub Pages

Publish the root of `main` in **Settings → Pages → Deploy from a branch**. The app uses relative assets and requires no build step. Future pushes to `main` publish updates.

The selected catalog crops live in `assets/catalog/`. Their captions and filter data are in `catalog.js`. Images are credited to their original suppliers.
