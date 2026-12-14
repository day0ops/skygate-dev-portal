import Color from "color";

// Matches the `Color` template-literal type in Styles/utils.ts.
type HexColor = `#${string}`;
type RgbaColor = `rgba(${string})`;

/** The skygate dashboard tokens, one field per custom property in its tokens.css. */
interface SkygateTokens {
  ocean: HexColor;
  fg: HexColor;
  muted: HexColor;
  panel: RgbaColor;
  panelBorder: RgbaColor;
  land: HexColor;
  coast: HexColor;
  graticule: HexColor;
  apt: HexColor;
  statusGround: HexColor;
  statusAirborne: HexColor;
  statusAmber: HexColor;
  statusLanded: HexColor;
  statusCancelled: HexColor;
}

// Source of truth: skygate web/src/styles/tokens.css. Keep both themes in sync with it.
const darkTokens: SkygateTokens = {
  ocean: "#0e1a24",
  fg: "#e6eef4",
  muted: "#8aa0b2",
  panel: "rgba(12, 22, 31, 0.72)",
  panelBorder: "rgba(140, 170, 195, 0.16)",
  land: "#1c2b38",
  coast: "#2d4253",
  graticule: "#16242f",
  apt: "#ffffff",
  statusGround: "#8aa0b2",
  statusAirborne: "#5ec8ff",
  statusAmber: "#ffb020",
  statusLanded: "#3ddc84",
  statusCancelled: "#ff5a5f",
};

const lightTokens: SkygateTokens = {
  ocean: "#dfe8ee",
  fg: "#0b2233",
  muted: "#5b7080",
  panel: "rgba(255, 255, 255, 0.78)",
  panelBorder: "rgba(11, 34, 51, 0.12)",
  land: "#fbfaf7",
  coast: "#b8c6d0",
  graticule: "#d2dde4",
  apt: "#0b2233",
  statusGround: "#5b7080",
  statusAirborne: "#0b6fb8",
  statusAmber: "#9d5e00",
  statusLanded: "#097e35",
  statusCancelled: "#d7261e",
};

/** Colors for small text in each token's hue. */
interface TextColors {
  muted: HexColor;
  airborne: HexColor;
  amber: HexColor;
  landed: HexColor;
  cancelled: HexColor;
}

// The dark tokens already pass WCAG AA (4.5:1) as small text on the page background.
const darkText: TextColors = {
  muted: darkTokens.muted,
  airborne: darkTokens.statusAirborne,
  amber: darkTokens.statusAmber,
  landed: darkTokens.statusLanded,
  cancelled: darkTokens.statusCancelled,
};

// The light tokens are tuned for the white panel and reach only 4.0 to 4.4:1 as small text
// on the ocean background, so text uses these slightly deeper shades of them instead.
// Fills, borders and the map keep the tokens. colors.test.ts holds every pairing to 4.5:1.
const lightText: TextColors = {
  muted: "#556a7a",
  airborne: "#0b6bb1",
  amber: "#945a03",
  landed: "#097835",
  cancelled: "#c72620",
};

/** `Color(...).hex()` returns a plain `string`; this re-asserts that it is a hex color. */
const hex = (color: ReturnType<typeof Color>): HexColor =>
  color.hex() as HexColor;

/** The opaque color a translucent `overlay` produces when painted over `base`. */
const flatten = (overlay: string, base: string): HexColor => {
  const top = Color(overlay);
  return hex(Color(base).mix(top.alpha(1), top.alpha()));
};

/**
 * Derives the full color set from one theme's tokens.
 * @param tokens the skygate tokens for the theme
 * @param text the theme's colors for small text
 * @param onStatus text color that stays legible on a filled status color
 */
function buildColors(
  tokens: SkygateTokens,
  text: TextColors,
  onStatus: HexColor
) {
  // Panels are translucent. These are their opaque equivalents over the page, for the
  // places that need a real hex (Mantine, Redoc) or must not show content through.
  const surface = flatten(tokens.panel, tokens.ocean);
  const border = flatten(tokens.panelBorder, tokens.ocean);

  /** Moves a color toward the text color, which reads as more emphasis in both themes. */
  const emphasize = (color: string, weight: number) =>
    hex(Color(color).mix(Color(tokens.fg), weight));
  /** A faint wash of a status color over the panel surface. */
  const tint = (color: string, weight = 0.12) =>
    hex(Color(surface).mix(Color(color), weight));

  // The starter's palette names are kept so its components need no renaming. Shade
  // suffixes are legacy: every Light/Dark step is now a step toward the text color.
  const colorMap = {
    ...tokens,
    surface,
    border,
    onStatus,

    textMuted: text.muted,
    textAirborne: text.airborne,
    textAmber: text.amber,
    textLanded: text.landed,
    textCancelled: text.cancelled,

    januaryGrey: surface,
    marchGrey: tokens.graticule,
    aprilGrey: tokens.coast,
    augustGrey: text.muted,
    septemberGrey: text.muted,
    novemberGrey: tokens.fg,

    januaryGreyDark1: emphasize(surface, 0.02),

    marchGreyDark3: emphasize(tokens.graticule, 0.03),
    marchGreyDark5: emphasize(tokens.graticule, 0.05),
    marchGreyDark10: emphasize(tokens.graticule, 0.1),
    marchGreyLight5: emphasize(surface, 0.03),

    aprilGreyDark10: emphasize(tokens.coast, 0.1),

    dropBlue: tokens.ocean,
    splashBlue: border,
    splashBlueLight10: emphasize(surface, 0.04),
    splashBlueLight7: emphasize(surface, 0.06),
    splashBlueLight5: emphasize(surface, 0.08),
    splashBlueDark10: emphasize(border, 0.08),

    pondBlue: emphasize(tokens.statusAirborne, 0.3),
    lakeBlue: text.airborne,
    seaBlue: text.airborne,
    oceanBlue: text.muted,
    neptuneBlue: tokens.fg,
    lakeBlueDark10: emphasize(tokens.statusAirborne, 0.15),
    lakeBlueLight10: emphasize(tokens.statusAirborne, 0.15),
    lakeBlueLight20: emphasize(tokens.statusAirborne, 0.3),

    lightGreen: tint(tokens.statusLanded),
    midGreen: tokens.statusLanded,
    darkGreen: text.landed,
    midGreenLight10: emphasize(tokens.statusLanded, 0.15),
    midGreenLight20: emphasize(tokens.statusLanded, 0.3),
    darkGreenDark20: emphasize(tokens.statusLanded, 0.15),

    lightRed: tint(tokens.statusCancelled),
    midRed: text.cancelled,
    darkRed: text.cancelled,
    lightRedDark10: tint(tokens.statusCancelled, 0.2),
    lightMidRed: tint(tokens.statusCancelled, 0.2),
    darkRedDark20: emphasize(tokens.statusCancelled, 0.15),

    pumpkinOrange: tokens.statusAmber,
    pumpkinOrangeLight10: emphasize(tokens.statusAmber, 0.15),
    pumpkinOrangeLight20: emphasize(tokens.statusAmber, 0.3),

    lightYellow: tint(tokens.statusAmber),
    midYellow: tokens.statusAmber,
    darkYellow: text.amber,
    lightYellowLight1: tint(tokens.statusAmber, 0.08),
    midYellowDark20: emphasize(tokens.statusAmber, 0.15),
    darkYellowDark10: emphasize(tokens.statusAmber, 0.15),
    darkYellowDark20: emphasize(tokens.statusAmber, 0.3),

    accent: text.airborne,
    accentLight10: emphasize(tokens.statusAirborne, 0.15),
    accentLight20: emphasize(tokens.statusAirborne, 0.3),
    accentDark10: emphasize(tokens.statusAirborne, 0.15),
  };

  const semanticColorMap = {
    // Site wide. status-airborne is the one interactive color: links, active nav, buttons, focus.
    // As text it uses the theme's text shade, which only differs from the token in the light theme.
    primary: colorMap.accent,
    primaryLight10: colorMap.accentLight10,
    primaryLight20: colorMap.accentLight20,
    secondary: colorMap.accentDark10,
    background: tokens.ocean,
    defaultText: tokens.fg,
    defaultColoredText: tokens.fg,
    internalLinkColor: colorMap.accent,
    internalLinkColorDark10: colorMap.accentDark10,
    externalLinkColor: tokens.fg,

    // HTTP method badges, mapped onto the flight status palette.
    getAction: colorMap.textAirborne,
    // QUERY (OpenAPI 3.2) is a safe read like GET, so it shares GET's color.
    queryAction: colorMap.textAirborne,
    postAction: colorMap.textLanded,
    putAction: colorMap.textAmber,
    patchAction: colorMap.textAmber,
    deleteAction: colorMap.textCancelled,
    // HEAD, OPTIONS, TRACE and webhook events change no resource state themselves.
    defaultAction: text.muted,
    eventAction: text.muted,
    apiDocumentationText: tokens.fg,

    // Syntax colors for code samples (Redoc's JSON viewer and highlight.js).
    codeString: colorMap.textLanded,
    codeNumber: colorMap.textAirborne,
    codeBoolean: colorMap.textCancelled,
    codeKeyword: colorMap.textAmber,
  };

  return { ...colorMap, ...semanticColorMap };
}

// Filled status colors are bright in the dark theme and deep in the light theme, so the
// text on them flips: the dark page color on bright fills, the near-white land on deep ones.
export const darkColors = buildColors(darkTokens, darkText, darkTokens.ocean);
export const colors = buildColors(lightTokens, lightText, lightTokens.land);
export type SiteColors = typeof colors;
