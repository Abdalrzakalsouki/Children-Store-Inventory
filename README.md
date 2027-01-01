# Little Lark: inventory dashboard

A one-page inventory dashboard for a children's store, built from a Figma file. All data is mocked in `data/`.

![The inventory dashboard on desktop: summary cards, weekly sales chart, best seller in 3D and product table](docs/dashboard.png)

## Run it

Needs Node 22.12 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # type-check and build into dist/
```

## Storybook

```bash
pnpm storybook          # http://localhost:6006
pnpm build-storybook    # build into storybook-static/
```

It shows every component and page section in its different states, with its props. Hover and focus have no separate stories, because they are real CSS states: use the mouse or the Tab key. Playwright tests them.

`/gallery.html`, with `pnpm dev` running, shows the small components on one page. The Playwright component tests use it.

## Checks

Install the test browser once, before the first test run: `pnpm exec playwright install chromium`.

| Check | Command | What it does |
| --- | --- | --- |
| TypeScript | `pnpm typecheck` | Finds type errors |
| Lint | `pnpm lint` | Finds likely mistakes, with Oxlint |
| Format | `pnpm format:check` | Checks the code style, with Oxfmt. `pnpm format` fixes it |
| Page tests | `pnpm test` | Tests the page and compares it with Figma, with Playwright |
| Story tests | `pnpm exec storybook tools test run` | Tests every story and its accessibility, with Vitest |

## Choices

- **Vite, React and TypeScript.** One page with local data needs no server or router.
- **CSS Modules with CSS variables.** The variables in `src/styles/tokens.css` are the Figma tokens, one to one.
- **Recharts** for the chart. Its `bumpX` curve is the same shape as the line in Figma.
- **model-viewer** for the 3D toy. It loads after the page because it is about 1 MB.
- **Native elements** for the dialog, select, radios and switch, so keyboard and screen reader support come from the browser.

## Where it differs from the Figma file

- **481–1279px** is not designed. It uses the mobile layout in a column of at most 720px, and the restock panel stays 440px wide.
- **The 3D model is repaired.** In the supplied `toy-biplane.glb`, 12 of the 16 parts are inside-out and the colours are stored in the wrong colour space. The app loads a corrected copy, `toy-biplane-fixed.glb`, and the supplied file is unchanged. It is lit by model-viewer, so its yellow is warmer and its highlights and shadow differ from Figma's preview pictures.
- **The chart tooltip** shows on hover, focus or tap. Figma draws it open to show that state.
- **The filter, the mobile menu button and the sidebar links** are visual only, because they are out of scope.
- **Quantity errors** are handled, but Figma has no design for them. An order needs a whole number of 1 or more; anything else shows an error in Figma's field error style.
- **The mobile summary labels** are all centred on their icons, as on desktop. In Figma's mobile screen, three of the four sit 5px higher, and the notes give no reason.

## Compare with Figma

`pnpm test tests/figma.spec.ts` compares the page with the Figma exports in `design-references/`. It catches blocks that move or change size. Missing text and wrong colours, corners and fonts are too small a difference, so `tests/content.spec.ts` and `tests/style.spec.ts` check those. The 3D model is not loaded for this comparison, so the toy is the same picture as in Figma; `tests/viewer.spec.ts` compares the model with our own render, `tests/toy.png`. It allows 2% of the pixels to differ, because Figma and the browser space and smooth text slightly differently. On Windows the difference is about 1%. Other systems draw text differently, so it may be higher there. Do not run it with `--update-snapshots`, which would replace the Figma exports.

## Future work

- **Make the visual-only controls work:** the product filter, the mobile menu and the sidebar pages.

**With a real API**

- **Load real data.** This needs loading, empty, error and retry states, and caching so that moving between pages stays fast.
- **Send reorders to the server.** It must check the quantity again, and the panel needs to show when an order is being sent, has succeeded or has failed.
- **Make the first load lighter.** The chart library could load separately, as the 3D viewer already does. Lighthouse in CI would then catch slowdowns.
- **Design the tablet layout.** Widths from 481 to 1279px use the mobile layout for now.
- **Add dark mode and more languages.** The colours are already CSS variables, but the texts would first have to move out of the components.
- **Handle SEO.** Public pages need a description, a link preview image and a sitemap. If the dashboard goes behind a login, it should be kept out of search engines instead.

**QA**

- Add CI and run all checks (lint, formatting, TypeScript, tests).
- Add Lighthouse CI and reach a high score. Performance on mobile is the weak spot, mainly because of the 3D viewer, which could load only when someone uses it.
- Add security scans.
- Add an LLM reviewer step.
- Add visual regression tests.
