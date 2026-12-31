# Little Lark: Inventory dashboard design system

Source: [Children's Store Inventory – FE Assignment (Copy)](https://www.figma.com/design/ysDfK4XIOSOLXknMdvwSRV/), read through the Figma MCP on 2026-12-31. All names, data and the store are fictional.

What to build is in [requirements.md](requirements.md). This file covers how it looks and behaves.

Legend: values come from the file unless marked **(recommendation)** or **(gap)**.

## 1. Colour

Only a **Light** mode exists. Components use the semantic `Color` tokens. The `Primitives` collection only feeds them.

### 1.1 Primitives

| Scale | Values |
|---|---|
| gray | 0 `#ffffff` · 25 `#fbfbfd` · 50 `#f6f6fa` · 100 `#eeeef4` · 200 `#e2e2eb` · 300 `#cbcbd8` · 400 `#8f8fa3` · 500 `#686880` · 600 `#4c4c62` · 700 `#36364a` · 900 `#16161f` |
| blue | 50 `#eff6ff` · 100 `#dbeafe` · 200 `#bfdbfe` · 500 `#3b82f6` · 600 `#2563eb` · 700 `#1d4ed8` |
| teal | 100 `#ccfbf1` · 700 `#0f766e` |
| green | 50 `#ecfdf3` · 600 `#16a34a` · 700 `#15803d` |
| amber | 50 `#fff7e6` · 500 `#f59e0b` · 700 `#b45309` |
| red | 50 `#fef2f2` · 600 `#dc2626` · 700 `#b91c1c` |
| sun | 300 `#ffd54a` |

### 1.2 Semantic tokens (ready to paste)

```css
:root {
  /* background */
  --color-bg-page: #f6f6fa;
  --color-bg-surface: #ffffff;
  --color-bg-subtle: #fbfbfd;
  --color-bg-muted: #eeeef4;
  --color-bg-hover: #f6f6fa;
  --color-bg-selected: #eff6ff;
  --color-bg-accent: #2563eb;
  --color-bg-accent-hover: #1d4ed8;
  --color-bg-accent-subtle: #eff6ff;
  --color-bg-info-subtle: #ccfbf1;
  --color-bg-success-subtle: #ecfdf3;
  --color-bg-warning-subtle: #fff7e6;
  --color-bg-danger-subtle: #fef2f2;
  --color-bg-inverse: #16161f;
  --color-bg-scrim: rgb(22 22 31 / 0.32);
  --color-bg-highlight: #ffd54a;          /* logo tile */

  /* text */
  --color-text-primary: #16161f;
  --color-text-secondary: #4c4c62;
  --color-text-tertiary: #686880;
  --color-text-disabled: #8f8fa3;
  --color-text-on-accent: #ffffff;
  --color-text-inverse: #ffffff;
  --color-text-accent: #1d4ed8;
  --color-text-info: #0f766e;
  --color-text-success: #15803d;
  --color-text-warning: #b45309;
  --color-text-danger: #b91c1c;

  /* icon */
  --color-icon-primary: #36364a;
  --color-icon-secondary: #686880;
  --color-icon-accent: #2563eb;
  --color-icon-on-accent: #ffffff;
  --color-icon-on-highlight: #16161f;
  --color-icon-warning: #b45309;
  --color-icon-danger: #b91c1c;

  /* border */
  --color-border-default: #e2e2eb;
  --color-border-strong: #cbcbd8;
  --color-border-control: #8f8fa3;
  --color-border-focus: #3b82f6;
  --color-border-accent: #2563eb;
  --color-border-danger: #dc2626;

  /* chart */
  --color-chart-line: #2563eb;
  --color-chart-area: #eff6ff;
  --color-chart-average: #686880;
  --color-chart-grid: #eeeef4;
  --color-chart-axis: #e2e2eb;

  /* status, effect */
  --color-status-success: #16a34a;
  --color-status-warning: #f59e0b;
  --color-status-danger: #dc2626;
  --color-effect-shadow: rgb(22 22 31 / 0.08);
}
```

## 2. Typography

**Playfair Display** (SemiBold) for headings, **Lato** (Regular, Bold) for everything else.

| Style | Font | Size / line | Extra | Use |
|---|---|---|---|---|
| Heading/Page | Playfair Display 600 | 24 / 32 | | Page title (h1) |
| Heading/Panel | Playfair Display 600 | 18 / 26 | | Side panel title |
| Heading/Card | Playfair Display 600 | 16 / 24 | | Card titles (h2) |
| Metric/Large | Lato 700 | 28 / 36 | letter-spacing -1%, tabular figures | KPI numbers |
| Body/Regular | Lato 400 | 14 / 20 | | Default text, table cells |
| Body/Medium | Lato 700 | 14 / 20 | | Product names, buttons, nav |
| Small/Regular | Lato 400 | 13 / 18 | | Descriptions, helper text |
| Small/Medium | Lato 700 | 13 / 18 | | Field labels, badges, legend |
| Caption/Regular | Lato 400 | 12 / 16 | tabular figures | Axis labels, meta |
| Caption/Medium | Lato 700 | 12 / 16 | | Table header, badge label |
| Overline | Lato 700 | 11 / 16 | letter-spacing 6%, uppercase | Section labels |

The "Medium" styles are Lato **Bold** (700).

## 3. Spacing, sizing, radius, elevation

### Spacing (4px base)

| Token | `--space-0-5` | `1` | `1-5` | `2` | `3` | `4` | `5` | `6` | `8` |
|---|---|---|---|---|---|---|---|---|---|
| px | 2 | 4 | 6 | 8 | 12 | 16 | 20 | 24 | 32 |

### Sizes

| Token | px | Use |
|---|---|---|
| `--size-control` | 36 | Buttons, inputs, select |
| `--size-row` | 52 | Table row |
| `--size-sidebar` | 232 | Sidebar width |
| `--size-panel` | 440 | Side panel width |

### Radius

| Token | px | Use |
|---|---|---|
| `--radius-sm` | 6 | Badge, segment |
| `--radius-md` | 8 | Buttons, inputs, nav item, thumbnail, tooltip |
| `--radius-lg` | 12 | Cards |
| `--radius-xl` | 16 | Sidebar, side panel |
| `--radius-full` | 999 | Avatar, switch |

### Elevation

```css
--elevation-card:    0 1px 2px 0 var(--color-effect-shadow), 0 1px 3px 0 var(--color-effect-shadow);
--elevation-popover: 0 8px 24px -6px var(--color-effect-shadow), 0 2px 6px -2px var(--color-effect-shadow);
--elevation-panel:   0 16px 48px -12px var(--color-effect-shadow), 0 4px 12px -4px var(--color-effect-shadow);
```

Card: cards, selected segment, switch knob. Popover: tooltip, menus. Panel: side panel.

## 4. Layout

There are no Figma grid styles. Layout is auto layout (flexbox).

### Desktop

```
page: bg/page, padding 12, gap 12
├─ Sidebar   232 wide, full height minus 12 inset, radius 16, padding 16/12
└─ Main      1172 wide, padding 16/20, vertical gap 16
   ├─ Page header   52 high: h1 + "128 products · Last synced today at 09:41"
   ├─ KPI row       4 equal cards (271×132), gap 16
   ├─ Chart row     chart card (fills, 796) + best seller (320 fixed), gap 16, height 466
   └─ Table card    header (padding 16/20/12/20) + table
```

- Cards: bg/surface, 1px border/default, radius 12, padding 16/20, gap 12, Elevation/Card.
- Table columns: Product (fills) · Category 140 · Age 110 · Stock 100 (right) · Price 100 (right) · Status 150 · chevron 40.
- Side panel: 440 wide, inset 12 from top, right and bottom, over a scrim.

### Mobile (below 1280px, fluid 320–480)

- Sticky app bar, 53 high, padding 8/12, gap 8: menu button, 28px logo tile, "Little Lark". Bottom border.
- Content: padding 16, gap 16, single column.
- KPI cards: 2×2 wrapping grid, gap 12, card padding 16. Fourth card label is "Sold this week".
- Chart card: padding 16, plot area 180 high, no legend, x labels "43"…"48".
- Best seller card: full width.
- The list uses **Product list items**. Segmented filter spans the full width.
- Header text: "128 products · Synced today at 09:41". Table subtitle: "Needs attention first · tap to restock".

**(recommendation)** For 480–1280px (not designed), centre the column with a max width, or let it wrap to two columns, and note the choice in the README.

## 5. Components and states

Icons are [Lucide](https://lucide.dev) (ISC), 24×24 grid, 1.75 stroke, shown at 20px, coloured with `currentColor`.

Set: layout-dashboard, package, shopping-bag, truck, bar-chart, users, settings, help-circle, search, bell, plus, x, chevron-down, chevron-right, arrow-up-down, alert-triangle, check, download, list-filter, tag, info, more-horizontal, trending-up, trending-down, calendar, smile, menu, rotate-3d, rotate-ccw, rotate-cw, zoom-in, zoom-out.

### Button
Height 36, padding-x 16, gap 8, radius 8, Body/Medium. Optional leading icon.

| Variant | Default | Hover | Focus-visible | Disabled |
|---|---|---|---|---|
| Primary (one per view) | bg accent, text on-accent | bg accent-hover | + 2px border/focus ring outside | 45% opacity, not focusable |
| Secondary | bg surface, 1px border/strong, text primary | bg hover | ring (replaces border) | 45% opacity |
| Ghost (low emphasis) | transparent, text secondary | bg muted | ring | 45% opacity |

**Loading:** label stays, icon becomes a spinner, button disabled.

### Icon button
36×36, 18px icon, radius 8, bg surface, 1px border/default. Hover: bg hover. Focus: 2px focus ring outside. Optional decorative badge dot.

### Badge (status)
22 high, padding 3/8/3/6, gap 6, radius 6, Caption/Medium.

| Tone | Background | Text | Indicator |
|---|---|---|---|
| Success (In stock) | success-subtle | text/success | 3-bar stock meter, 3 filled |
| Warning (Low stock) | warning-subtle | text/warning | 1 filled, others at 30% |
| Danger (Out of stock) | danger-subtle | text/danger | 0 filled, all at 30% |
| Info | info-subtle | text/info | 14px icon |
| Neutral | bg/muted | text/secondary | 14px icon |

The meter is 13×10 with 2px gap.

### Avatar
32px circle, bg accent-subtle, initials in Caption/Medium text/accent.

### Nav item
208×36, padding-x 12, gap 12, radius 8, 18px icon, optional count.
Default: text secondary. Hover: bg hover, text primary. Active: bg selected, text accent.

### Sidebar
bg surface, 1px border, radius 16, padding 16/12, gap 2. Contents: brand (32px bg/highlight tile with smile icon, "Little Lark" in Heading/Card, "Kids store · Utrecht"), "STORE" overline, Overview, Inventory (count 7), Orders, spacer, Settings, account row with top border (avatar RK, "Rosa Kramer", "Store manager", menu button).

### Select
36 high, padding-x 12, gap 8, radius 8, 16px leading icon and chevron-down.
Default: 1px border/control. Hover: bg hover. Focus: 2px border/focus. A native `<select>` is fine.

### Segment (segmented control)
Container: bg/muted, padding 4 as measured (component note says 3), radius 8, gap 2. Option: 28 high, padding-x 12, radius 6, Small/Medium.
Selected: bg surface, Elevation/Card, text primary. Unselected: text secondary.
**(gap)** No hover or focus state. **(recommendation)** Use the standard 2px focus ring.

### Input field
Label (Small/Medium), 36px control, helper (Small/Regular), vertical gap 6. Control: padding-x 12, radius 8, value in Body/Regular, suffix in text tertiary.

| State | Control | Helper |
|---|---|---|
| Default | bg surface, 1px border/control | text tertiary |
| Focus | 2px border/focus | text tertiary |
| Error | 2px border/danger | error message, text/danger |
| Disabled | bg muted, 1px border/control, text disabled | unchanged |

### Switch
36×20, padding-x 2, radius full. On: bg accent. Off: border/control colour. White knob with Elevation/Card. Not used on screens 01–03.

### Table header cell
40 high, Caption/Medium. Default: text tertiary. Sorted: text primary + 14px sort icon. Numbers align right.

### Product thumbnail
32×32 (44×44 in the panel), radius 8, first letter in Small/Medium.

| Category | Tone | Background / text |
|---|---|---|
| Toys | Blue | accent-subtle / accent |
| Books | Teal | info-subtle / info |
| Clothing | Amber | warning-subtle / warning |
| Baby care | Green | success-subtle / success |

### Product row (desktop)
52 high, padding-left 20, padding-right 8, gap 16, 1px bottom border. Name (Body/Medium) over SKU (Caption/Regular, tertiary).
Default: bg surface. Hover: bg hover. Selected: bg selected + 3px border/accent bar on the left.
Stock number: red when 0, amber with warning icon when low, primary otherwise.

### Product list item (mobile)
Padding 12/12/12/16, gap 12, 1px bottom border, min width 320. Thumbnail · name (max 2 lines), "SKU · category · price", badge + stock text · 16px chevron. The whole item is one tap target.
States: Default, Selected (bg selected + accent bar). Stock text is text/warning when low and hidden when out of stock.

### KPI card
bg surface, 1px border, radius 12, padding 16/20, gap 8, Elevation/Card. 28px icon tile (radius 8, 16px icon) + label (Small/Medium, secondary), value (Metric/Large), caption (Small/Regular, tertiary).
Tones change only the icon tile: Accent (accent-subtle), Warning (warning-subtle), Danger (danger-subtle).

### Line chart
- Header: "Units sold per week" / "Last 6 weeks · all categories". Legend: solid 2.5px "Units sold", dashed "6-week average" (desktop only).
- Smooth line, 2.5px chart/line. Soft chart/area fill. Points on each week. The current week point is larger and filled.
- Average line: 1.5px dashed (4,3) chart/average.
- Y axis labels 250 / 350 / 450. Grid 1px chart/grid, baseline chart/axis.
- Six equal-width columns act as hover, focus and tap targets. The current week label is Caption/Medium, "W48 · this week".

### Chart tooltip
bg inverse, radius 8, padding 8/12, gap 2, Elevation/Popover. Title in Caption/Regular (text/disabled), value in Small/Medium (text/inverse). Also shows on keyboard focus.

### Side panel: Restock product
bg surface, 1px border, radius 16, Elevation/Panel.
- **Header** (padding 20/24, gap 16, bottom border): 44px thumbnail, meta (Caption), title (Heading/Panel), "Order more stock from the supplier." (Small/Regular), close icon button.
- **Body** (padding 20/24, gap 20): two stat tiles (bg subtle, 1px border, radius 12, padding 12/16): "In stock" and "Sold, last 4 weeks" with "About 10 a week". Then "Quantity to order" (suffix "units", helper "Suggested: 36 units.") and "Supplier" select with truck icon.
- **Footer** (padding 16/24, gap 8, top border, right aligned): Cancel (Secondary), Place reorder (Primary).

The quantity field appears focused when the panel opens.

### Best seller card
320 wide (full width on mobile), padding 16/20, gap 12.
- Header: "Best seller" / "This week · by units sold", Info badge "360° view".
- Stage: bg accent-subtle, radius 8, 376 high on desktop. Zoom in and out top right, rotate left and right in the bottom corners, dark "Drag to rotate" chip bottom centre, dashed orbit ring under the toy.
- Footer: "Sky Hopper biplane", "TOY-2087 · 18 sold this week", In stock badge.

### 3D viewer
Variants: angle 0° to 315° in 45° steps, zoom Fit or 2x. The renders in Figma are previews of the `.glb`. Use `<model-viewer>` or three.js. Start at a three-quarter view. At Fit, zoom out looks disabled.

### States not designed **(gap)**
Besides those listed in the requirements: 3D model loading or failure, input validation rules (empty, zero, negative quantity). **(recommendation)** Add a simple fallback image for the 3D stage and block quantities below 1.

## 6. Animation and interaction

### Motion tokens

| Token | Duration | Use |
|---|---|---|
| `--duration-fast` | 120ms | Hover, press, focus, colour changes, tooltip fade, switch knob |
| `--duration-base` | 200ms | Side panel and scrim enter, segmented control |
| `--duration-slow` | 280ms | "Chart bars first draw" (the chart is a line chart, so apply it to the line) |

```css
--ease-in:  cubic-bezier(0.2, 0, 0, 1);  /* entering */
--ease-out: cubic-bezier(0.4, 0, 1, 1);  /* leaving */
```

The names follow the file ("easing in" = entering). They are not the CSS `ease-in` / `ease-out` keywords.

### Prototype interactions

| Trigger | Result | Prototype transition |
|---|---|---|
| Click product row | Open side panel | Dissolve, 200ms, ease-out |
| Click scrim, ✕, Cancel, Place reorder, or press a key (Esc per brief) | Close panel | |
| Drag viewer / rotate right | Next angle (+45°) | Smart animate, 250ms, ease-out |
| Rotate left | Previous angle (-45°) | Smart animate, 250ms, ease-out |
| Zoom in | 2x | Smart animate, 300ms, ease-in-out |

The prototype only wires the TOY-1042 row. The build must open the clicked product.
The prototype timings are approximations; the motion tokens are the spec.

**(gap)** No reduced-motion rule. **(recommendation)** Under `prefers-reduced-motion: reduce`, drop the slide and chart draw.

## 7. Accessibility

### From the component notes
- Focus-visible: 2px border/focus ring outside the control.
- Disabled buttons are not focusable.
- Icon buttons always need an accessible name, e.g. "Notifications, 3 unread". Badge dots are decorative.
- Avatar beside a visible name is decorative; alone it needs a name.
- Active nav link: `aria-current="page"`.
- Segmented control is a radio group; arrow keys move the selection.
- Switch: `role="switch"` + `aria-checked`; the whole row is clickable.
- Table: real table semantics; `aria-sort` on the sorted `th`. Mobile uses a list (`role="list"`).
- Input error is linked to the input (`aria-describedby`).
- Tooltip: `role="tooltip"`, available on keyboard focus.
- Side panel is a modal dialog, labelled by its title and described by its description.
- Stock status uses text and a meter shape, not colour alone.
- Thumbnails, chevrons and the chart area fill are decorative.

### Recommendations (not in the file)
- Dialog: trap focus, return focus to the opening row, lock background scroll.
- Rows that open the panel need a keyboard path (a button in the row).
- Give the chart a text or table alternative.
- Make the 3D viewer keyboard operable (arrow keys, + / −).

### Measured contrast (WCAG 2.x)

| Pair | Ratio | Result |
|---|---|---|
| text primary / surface | 17.97 | pass |
| text secondary / surface | 8.34 | pass |
| text tertiary / surface · page · selected | 5.41 · 5.02 · 4.97 | pass |
| white / accent | 5.17 | pass |
| accent text / selected | 6.16 | pass |
| info · success · warning · danger on own subtle bg | 4.86 · 4.76 · 4.71 · 5.91 | pass |
| tooltip title (gray 400) / inverse | 5.67 | pass |
| chart line / surface | 5.17 | pass (3:1 non-text) |
| border control / surface | 3.17 | pass (3:1 non-text) |
| border focus / surface · page | 3.68 · 3.41 | pass (3:1 non-text) |
| text disabled / surface · muted | 3.17 · 2.74 | below 4.5, exempt for disabled controls |
| warning meter bar / warning-subtle | 2.01 | below 3:1; acceptable only because the text label carries the status |
| border default / surface | 1.29 | decorative only, do not rely on it to mark a control |

## 8. Extra mock data

Products, weekly sales, suppliers and the status rule are in [requirements.md](requirements.md). The rest:

```ts
export const restock = {
  "BOK-2210": { soldLast4Weeks: 30, suggestedQty: 32 },
  "TOY-1042": { soldLast4Weeks: 38, suggestedQty: 36 },
  "TOY-2087": { soldLast4Weeks: 72, suggestedQty: 20 },
};

export const kpis = [
  { id: "products", label: "Products", value: 128, caption: "Across 4 categories", tone: "neutral", icon: "package" },
  { id: "low", label: "Low stock", value: 7, caption: "At or below reorder point", tone: "warning", icon: "alert-triangle" },
  { id: "out", label: "Out of stock", value: 3, caption: "Not available to sell", tone: "danger", icon: "alert-triangle" },
  { id: "sold", label: "Units sold this week", shortLabel: "Sold this week", value: 412, caption: "+8% vs last week", tone: "accent", icon: "shopping-bag" },
];

// The chart tooltip text is computed from data/sales.json.
export const bestSeller = { sku: "TOY-2087", soldThisWeek: 18 };
export const defaultSupplierNote = "delivers in 5–7 days";
export const user = { initials: "RK", name: "Rosa Kramer", role: "Store manager" };
export const store = { name: "Little Lark", subtitle: "Kids store · Utrecht", inventoryBadge: 7 };
```

- Suggested quantities are fixed mock values; the file gives no formula.
- The table shows 3 sample products, while the KPIs describe 128. Do not derive the KPIs from the rows.
- Table order is "needs attention first": out of stock, low, in stock.

## 9. Coverage

Read: variables, text and effect styles, the Screens, Components, Foundations and Handoff pages, and prototype interactions.

Not read:
- Figma annotations (the View seat has no permission).
- Visual screenshots of the product row, list item and panel component sheets (their specs were read as data, and they appear in the screen screenshots).
- Exact chart point sizes and 3D viewer internals.
