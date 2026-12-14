import {
  Loader,
  MantineThemeOverride,
  VariantColorsResolver,
  defaultVariantColorsResolver,
  rem,
  rgba,
} from "@mantine/core";
import { RingLoader } from "../../Components/Common/RingLoader";
import { SiteColors } from "../colors";
import { fontFamilies } from "../typography";

type Shades = [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
];

/**
 * A Mantine color for buttons: index 0 is the text on a filled button, 6 the fill, 7 the
 * hover/active fill and 9 the text of an unfilled button. Mantine requires 10 shades, so
 * the rest repeat the nearest one.
 */
const buttonShades = (
  onFill: string,
  fill: string,
  hover: string,
  text: string
): Shades => [onFill, fill, fill, fill, fill, fill, fill, hover, text, text];

/**
 * Resolves variant colors from the shade layout of `buttonShades`: 0 on a filled
 * background, 6 the fill, 7 its hover and 9 (through an explicit `color.9`) other text.
 * Mantine's default resolver assumes a light-to-dark ramp, which these palettes are not.
 */
const makeVariantColorResolver =
  (colorScheme: "light" | "dark"): VariantColorsResolver =>
  (input) => {
    const isDark = colorScheme === "dark";
    const [name, shadeText] = (input.color ?? input.theme.primaryColor).split(
      "."
    );
    const shades = input.theme.colors[name];
    if (!shades) {
      return defaultVariantColorsResolver(input);
    }
    const shade = shadeText === undefined ? undefined : Number(shadeText);
    const unfilledText =
      shade === undefined ? shades[isDark ? 2 : 6] : shades[shade];
    const noBorder = `${rem(1)} solid transparent`;
    switch (input.variant) {
      case "filled": {
        const fill = shade ?? 6;
        return {
          background: shades[fill],
          hover: shades[fill === 9 ? 8 : fill + 1],
          color: input.theme.white,
          border: noBorder,
        };
      }
      case "outline": {
        const line = shade === undefined ? shades[isDark ? 5 : 6] : shades[shade];
        return {
          background: "transparent",
          hover: isDark ? rgba(shades[5], 0.05) : rgba(shades[0], 0.35),
          color: line,
          border: `${rem(1)} solid ${line}`,
        };
      }
      case "light":
        return {
          background: isDark ? rgba(shades[8], 0.2) : shades[0],
          hover: isDark ? rgba(shades[7], 0.25) : rgba(shades[1], 0.65),
          color: unfilledText,
          border: noBorder,
        };
      case "subtle":
        return {
          background: "transparent",
          hover: isDark ? rgba(shades[8], 0.2) : shades[0],
          color: unfilledText,
          border: noBorder,
        };
      default:
        return defaultVariantColorsResolver(input);
    }
  };

/**
 * Builds the Mantine theme from the site palette.
 * @param colors the active theme
 * @param colorScheme the scheme the palette belongs to
 * @returns the override to pass to `MantineProvider`
 */
export const makeMantineThemeOverride = (
  colors: SiteColors,
  colorScheme: "light" | "dark"
): MantineThemeOverride => ({
  fontFamily: fontFamilies.ui,
  fontFamilyMonospace: fontFamilies.mono,
  headings: { fontFamily: fontFamilies.ui },
  // Mantine defaults to a darker shade in dark mode; the palette below is tuned per theme already.
  primaryShade: 6,
  primaryColor: "accent",
  defaultRadius: "sm",
  cursorType: "pointer",
  // Mantine 9 widened xl to 2rem. Layouts here were spaced with the earlier value.
  spacing: { xl: "1.5rem" },
  components: {
    // Text and its children (labels, button content) are block content, not paragraphs.
    Text: { defaultProps: { component: "div" } },
    Loader: {
      defaultProps: {
        loaders: { ...Loader.defaultLoaders, ring: RingLoader },
        type: "ring",
      },
    },
    Select: {
      defaultProps: {
        withCheckIcon: false,
        allowDeselect: false,
        // Plus the dropdown's padding and border this is the 222px it has always been.
        maxDropdownHeight: 212,
      },
    },
  },
  variantColorResolver: makeVariantColorResolver(colorScheme),
  // These colors are used for providing nice default theming
  // when using Mantine components.
  // https://mantine.dev/theming/colors/
  colors: {
    gray: [
      colors.aprilGrey,
      colors.aprilGrey,
      colors.aprilGrey,
      colors.aprilGrey,
      colors.aprilGrey, // button color
      colors.aprilGreyDark10, // button hover color
      colors.septemberGrey, // some text colors
      colors.novemberGrey, // table header text color
      colors.novemberGrey,
      colors.novemberGrey,
    ],
    yellow: buttonShades(
      colors.onStatus,
      colors.statusAmber,
      colors.midYellowDark20,
      colors.textAmber
    ),
    red: buttonShades(
      colors.onStatus,
      colors.statusCancelled,
      colors.darkRedDark20,
      colors.textCancelled
    ),
    green: buttonShades(
      colors.onStatus,
      colors.statusLanded,
      colors.darkGreenDark20,
      colors.textLanded
    ),
    blue: buttonShades(
      colors.onStatus,
      colors.statusAirborne,
      colors.lakeBlueDark10,
      colors.textAirborne
    ),
    // The site's one interactive color (the "primary" variant in Button.tsx).
    accent: buttonShades(
      colors.onStatus,
      colors.statusAirborne,
      colors.accentDark10,
      colors.textAirborne
    ),
    // Backs Mantine's own components (Modal, Popover, Menu, ...) in the
    // dark scheme. Follows Mantine's own convention of lightest
    // (text-ish) shade at index 0, darkest (background) shade at index 9.
    dark: [
      colors.fg,
      colors.fg,
      colors.textMuted,
      colors.textMuted,
      colors.coast,
      colors.graticule,
      colors.surface,
      colors.surface,
      colors.ocean,
      colors.ocean,
    ],
  },
});
