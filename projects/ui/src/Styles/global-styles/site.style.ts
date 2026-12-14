import { css } from "@emotion/react";
import { SiteColors } from "../colors";
import { fontFamilies } from "../typography";

/**
 * Site-wide base styles: the theme's CSS custom properties, fonts, text color and resets.
 * @param colors the active theme
 */
export const makeSiteGlobalStyles = (colors: SiteColors) => css`
  // The active theme's colors for the SVG assets and shared CSS that cannot read the Emotion theme.
  :root {
    --ocean: ${colors.ocean};
    --surface: ${colors.surface};
    --land: ${colors.land};
    --coast: ${colors.coast};
    --graticule: ${colors.graticule};
    --apt: ${colors.apt};
    --fg: ${colors.fg};
    --muted: ${colors.muted};
    --status-airborne: ${colors.statusAirborne};
    --status-amber: ${colors.statusAmber};
    --status-landed: ${colors.statusLanded};
    --status-cancelled: ${colors.statusCancelled};
  }

  html {
    background: ${colors.background};
  }

  // !important keeps third-party widgets (Mantine, Redoc, Swagger UI) on the site fonts.
  *:not(code) {
    font-family: ${fontFamilies.ui} !important;
  }
  code,
  code *,
  pre,
  pre *,
  kbd,
  samp {
    font-family: ${fontFamilies.mono} !important;
  }

  *:not(code) {
    color: ${colors.neptuneBlue};
  }
  //
  // Reset HTML buttons
  //
  button {
    border: none;
    background: none;
    padding: 0;

    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: currentColor;
    cursor: pointer;

    &.disabled {
      cursor: default;
      background: ${colors.augustGrey};
    }
  }

  //
  // Resetting a tags
  //
  a {
    color: ${colors.internalLinkColor};
    text-decoration: none;
  }

  svg.canRotate {
    transition: transform 0.25s;
    &.rotate180 {
      transform: rotate(180deg);
    }
  }
`;
