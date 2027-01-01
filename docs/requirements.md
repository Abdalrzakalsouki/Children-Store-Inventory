# Requirements

Taken from the Handoff page and the screen notes in the Figma file. Visual specs are in [design-system.md](design-system.md).

## Goal

Build screens 01–03 as one working page for a children's store inventory dashboard ("Little Lark"), with your own components, matching the Figma file as closely as possible.

## Functional

### Dashboard

- [x] Sidebar, page header, four summary (KPI) cards, weekly sales chart, best seller card and product table.
- [x] Chart shows weeks 43–48: 274, 322, 348, 336, 381, 412. Y axis 250–450. Dashed line for the average (346).
- [x] Chart tooltip shows on hover on desktop and on tap on mobile.
- [x] Product status: stock 0 → Out of stock, stock ≤ 10 → Low stock, otherwise In stock.

### Restock side panel

- [x] Clicking a table row (Products table) opens the side panel.
- [x] The panel shows the clicked product.
- [x] ✕, Cancel and Esc close it. The prototype also closes it on a scrim click and on Place reorder.
- [x] Supplier options: Tiny Steps Toys BV (default), Happy Hands Trading, Nordic Play Supply. A native select is fine.
- [x] Full width on mobile.

### Best seller 3D viewer

- [x] Loads `toy-biplane.glb`.
- [x] Drag rotates the toy 360° (one finger on touch).
- [x] Rotate buttons turn it 45°.
- [x] Zoom with scroll, pinch, or + and − buttons, from 1x to 2x.
- [x] Never rotates on its own.

## Responsive

- [x] Desktop at 1440×1024, also fits 1280×800.
- [x] Below 1280px use the mobile layout; it stretches from 320 to 480px and the page may scroll.
- [x] On mobile the table becomes a list; tapping a product opens the same side panel (full width).
- [x] The mobile menu button is visual only.

## Design

- [x] Colours, spacing and text come from the file's variables and styles.

## Data

- [x] Mock everything locally. No API.

| Product                 | SKU      | Category | Age         | Stock | Price  | Status       |
| ----------------------- | -------- | -------- | ----------- | ----- | ------ | ------------ |
| Bedtime stories box set | BOK-2210 | Books    | 3–6 years   | 0     | €34.50 | Out of stock |
| Rainbow stacking rings  | TOY-1042 | Toys     | 6–18 months | 4     | €18.95 | Low stock    |
| Sky Hopper biplane      | TOY-2087 | Toys     | 3+ years    | 54    | €24.95 | In stock     |

## Not needed

- Working search, filters, sorting and notifications
- The Revenue tab, other pages and a dark theme

## Deliverables

- [ ] Repository link.
- [x] Short README: how to run it and the choices you made.
