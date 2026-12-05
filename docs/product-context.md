# Product context

Ring Atelier helps someone discover what they like in a centered, engagement-style ring that will sit alongside a wedding band they already own. They may recognize a favorite when they see it, even if they have never heard the names of the shapes or settings. The end result is a small set of visual directions and fit details they can bring to a jeweler.

## The discovery flow

1. **Explore** starts with images of broad setting families. Each family branches into setting details and center-stone shapes. A concept gallery lets the viewer vary metal tone, stone-size impression, and view.
2. **Emerald cut** is a deeper branch that can be started from the main navigation or from the shape step. It compares ten length-to-width ratios, north–south and east–west orientations, and a range of settings. The emerald branch focuses on the diamond cut, while green emerald gemstone examples are available through Real rings.
3. **Real rings** provides visual references from the Messi Jewelry March 2026 catalog and retailers. The catalog images also appear beside relevant choices in the guided flow. Each local example has a supplier model number, PDF page, and a link that can be included in the brief. Descriptions such as metal tone reflect what is visible in the image.
4. **Size & specs** comes after browsing. It answers "how big will it look?" by drawing the center stone to scale on a finger, next to the existing band, and converting carat weight to approximate millimeters from typical diamond proportions. Shape, carat, ratio, orientation, and a prong, bezel, or halo look change one at a time, and side-by-side strips compare carat weights or shapes. Picture-first questions then cover stone type, color, clarity, accent stones, metal, how the stone is held, setting height, and band width. Every question can be answered "Not sure yet", and the choices fill the brief. Ring detail views and the emerald branch link straight to the size view for their shape and ratio.
5. **Band fit** records the existing band's style, metal tone, width, thickness, and preferred clearance. Saved concepts can be previewed as a stack. A jeweler can use the measurements and confirm fit in CAD.
6. **Inspiration board** collects hearts from both concept and reference cards and summarizes the shapes, metal tones, and styles the saves have in common. The export groups the saved directions with those patterns, the center stone and setting preferences, band details, and personal notes so the jeweler can see the intended look and fit.

The viewer can keep multiple options open, backtrack freely, and make progress without choosing a budget, stone size, or setting on the first visit. Use catalog images to show real visual variety and concept drawings for controlled comparisons, where changing one variable should make its effect easier to see. Size on a hand is schematic: its millimeters describe a typical stone of that shape and weight, not a catalog product, and the brief asks the jeweler to confirm actual measurements.

## How the repository fits together

| File | Responsibility |
| --- | --- |
| `index.html`, `styles.css` | App shell, navigation, presentation, and icon links |
| `app.js` | Guided flows, ring illustrations, band preview, favorites, and brief export |
| `references.js` | Catalog browsing, filtering, credit, saved reference cards, and shared links |
| `specs.js` | Size on a hand, carat-to-millimeter estimates, stone and setting questions, ring-terms glossary, and the specs part of the board and brief |
| `catalog.js`, `assets/catalog/` | Reference metadata and local catalog images keyed by model number |
| `site.webmanifest`, `assets/icons/`, `apple-touch-icon.png` | Browser tab and Home Screen branding |

GitHub Pages serves the repository as a static site. Favorites, band details, notes, and size and spec choices stay in browser storage under `atelier-*` keys. A reference link identifies one catalog item, and the exported brief is the way to share your saved collection and notes.
