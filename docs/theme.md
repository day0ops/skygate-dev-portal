# Theme

The portal shares its design language with skygate's mission control dashboard, so the two read as one product: the ocean page background, frosted glass panels with a 12px radius, small uppercase letter-spaced labels, outlined status pills, Inter for UI text and JetBrains Mono for data (method badges, versions, code and the admin badge). Both fonts are self-hosted from `@fontsource`, Latin subsets only.

## Light and dark

The portal ships with a light/dark toggle (the round sun/moon button in the header) that behaves like the dashboard's. The choice is persisted to `localStorage` once you toggle, and until then the portal follows the browser's `prefers-color-scheme`, falling back to dark. An inline script in [`projects/ui/index.html`](../projects/ui/index.html) applies the theme before the bundle loads, so there is no flash of the wrong theme.

## Tokens

Both themes derive from one color source, [`projects/ui/src/Styles/colors.ts`](../projects/ui/src/Styles/colors.ts), which mirrors the dashboard's tokens in [`skygate/web/src/styles/tokens.css`](https://github.com/day0ops/skygate/blob/main/web/src/styles/tokens.css).

> [!IMPORTANT]
> Keep `colors.ts` and the dashboard's `tokens.css` in sync. Nothing checks this automatically, so a change to one needs the same change to the other.

| Token | Dark | Light | Used for |
| --- | --- | --- | --- |
| `--ocean` (`--bg`) | `#0e1a24` | `#dfe8ee` | Page background, map ocean |
| `--fg` | `#e6eef4` | `#0b2233` | Text |
| `--muted` | `#8aa0b2` | `#5b7080` | Secondary text, labels, icons |
| `--panel` | `rgba(12, 22, 31, 0.72)` | `rgba(255, 255, 255, 0.78)` | Header, cards, tables, banners and menus |
| `--panel-border` | `rgba(140, 170, 195, 0.16)` | `rgba(11, 34, 51, 0.12)` | Panel borders and dividers |
| `--land` | `#1c2b38` | `#fbfaf7` | Map land, input fields |
| `--coast` | `#2d4253` | `#b8c6d0` | Map coastlines, input borders |
| `--graticule` | `#16242f` | `#d2dde4` | Map graticule, code blocks, disabled fills |
| `--status-ground` | `#8aa0b2` | `#5b7080` | `HEAD`, `OPTIONS`, `TRACE` and webhook badges |
| `--status-airborne` | `#5ec8ff` | `#0b6fb8` | The primary interactive color (links, active nav, buttons, focus), `GET` and `QUERY` badges |
| `--status-amber` | `#ffb020` | `#9d5e00` | `PUT` and `PATCH` badges, pending subscriptions, warnings |
| `--status-landed` | `#3ddc84` | `#097e35` | `POST` badges, approved subscriptions, success |
| `--status-cancelled` | `#ff5a5f` | `#d7261e` | `DELETE` badges, rejected subscriptions, errors |

## Contrast

The light theme's status and muted tokens fall just short of WCAG AA (4.5:1) as small text on the ocean background, so `colors.ts` defines slightly deeper shades of them for text (`lightText`). Fills, borders and the map use the tokens exactly as listed.

> [!NOTE]
> A unit test holds every text color to 4.5:1, so a token change that breaks contrast fails `make test-ui`.

## Banner map

The banner is the dashboard's world map, drawn statically. The home page shows all of it and the other pages show its northern routes beside the title card. It draws an Equal Earth projection centred on lon 12, 110m land, a graticule, the ten skygate airports and a few routes.

It is pre-rendered by [`projects/ui/scripts/generate-hero-map.mjs`](../projects/ui/scripts/generate-hero-map.mjs) into [`projects/ui/src/Assets/hero-map.svg`](../projects/ui/src/Assets/hero-map.svg), which reads the tokens through CSS custom properties, so one file serves both themes and the UI ships no d3.

> [!WARNING]
> `hero-map.svg` is generated and committed. Don't edit it by hand; change the script and regenerate:

```bash
yarn --cwd projects/ui generate:hero-map
```
