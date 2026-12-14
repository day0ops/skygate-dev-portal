import { Theme, css } from "@emotion/react";
import styled from "@emotion/styled";
import Color from "color";
import { makePanelCSS } from "../../../../../Styles/panel";
import { fontFamilies, pillCSS } from "../../../../../Styles/typography";
import { makeMethodColorCSS } from "../methodColors.style";

// How far each step of Redoc's 11 step neutral ramp sits between the panel surface and
// the text color. Redoc derives every unthemed surface, border and label from this ramp.
const neutralRamp = [0, 0.03, 0.07, 0.14, 0.28, 0.42, 0.58, 0.74, 0.86, 0.94, 1];

/**
 * Redoc's design tokens, mapped onto the site theme. Redoc declares its tokens on
 * `:root` and derives the rest from them there, so the overrides have to sit on `:root`
 * as well. Render it through Emotion's `Global` while Redoc is mounted.
 * @param theme the active site theme
 */
export const makeRedocTokens = (theme: Theme) => {
  const tint = (color: string) =>
    `color-mix(in srgb, ${color} 12%, ${theme.surface})`;
  return css`
    :root {
      ${neutralRamp
        .map(
          (weight, i) =>
            `--color-warm-grey-${i + 1}: ${Color(theme.surface)
              .mix(Color(theme.fg), weight)
              .hex()};`
        )
        .join("\n")}
      --color-hover-base: ${theme.splashBlueLight5};

      --bg-color: ${theme.surface};
      --bg-color-raised: ${theme.surface};
      --bg-color-tonal: ${theme.graticule};
      --bg-color-hover: ${theme.splashBlueLight5};
      --layer-color: ${theme.graticule};
      --layer-color-hover: ${theme.splashBlueLight5};
      --border-color-primary: ${theme.coast};
      --border-color-secondary: ${theme.border};

      --text-color-primary: ${theme.defaultText};
      --text-color-secondary: ${theme.defaultText};
      --text-color-description: ${theme.textMuted};
      --text-color-helper: ${theme.textMuted};
      --text-color-on-color: ${theme.onStatus};
      --icon-color-interactive: ${theme.primary};

      --color-primary-base: ${theme.statusAirborne};
      --color-primary-hover: ${theme.accentDark10};
      --color-primary-active: ${theme.accentDark10};
      --color-primary-text: ${theme.primary};
      --color-primary-text-hover: ${theme.primary};
      --color-primary-text-active: ${theme.primary};
      --color-primary-bg: ${tint(theme.statusAirborne)};
      --color-primary-bg-hover: ${tint(theme.statusAirborne)};
      --color-primary-border: ${theme.statusAirborne};
      --color-primary-border-hover: ${theme.statusAirborne};
      --link-color-primary-palette: ${theme.primary};
      --input-border-color-focused: ${theme.primary};

      --color-success-bg: ${theme.lightGreen};
      --color-success-border: ${theme.statusLanded};
      --color-success-base: ${theme.statusLanded};
      --color-success-text: ${theme.textLanded};
      --color-warning-bg: ${theme.lightYellow};
      --color-warning-border: ${theme.statusAmber};
      --color-warning-base: ${theme.statusAmber};
      --color-warning-text: ${theme.textAmber};
      --color-error-bg: ${theme.lightRed};
      --color-error-border: ${theme.statusCancelled};
      --color-error-base: ${theme.statusCancelled};
      --color-error-text: ${theme.textCancelled};
      --color-info-bg: ${tint(theme.statusAirborne)};
      --color-info-border: ${theme.statusAirborne};
      --color-info-base: ${theme.statusAirborne};
      --color-info-text: ${theme.textAirborne};
      --schema-required-color: ${theme.textCancelled};

      --h1-font-size: 30px;
      --h1-line-height: 40px;
      --font-family-base: ${fontFamilies.ui};
      --font-family-monospaced: ${fontFamilies.mono};

      --code-block-tokens-string-color: ${theme.codeString};
      --code-block-tokens-number-color: ${theme.codeNumber};
      --code-block-tokens-boolean-color: ${theme.codeBoolean};
      --code-block-tokens-keyword-color: ${theme.codeKeyword};
      --code-block-tokens-property-string-color: ${theme.defaultText};
    }
  `;
};

/*
 * Redoc's class names are hashed, so this only hooks onto its stable markers: the
 * `redoc` root class and the `data-component-name` attributes.
 */
export const RedocDisplayContainer = styled.div(
  ({ theme }) => css`
    ${makePanelCSS(theme)}
    overflow: hidden;
    width: 100%;
    margin-bottom: 40px;
    * {
      // Reset the text color
      color: unset;
    }

    // Method badges are the dashboard's status pill.
    [data-component-name="Tags/HttpTag"] {
      ${pillCSS}
      ${makeMethodColorCSS(theme, "tag-")}
      width: auto;
      height: auto;
    }
    // The method in front of a request sample's path.
    [data-component-name="Tag/Tag"] {
      ${makeMethodColorCSS(theme, "tag-")}
      * {
        color: inherit;
      }
    }

    // The portal has its own theme toggle, and Redoc follows it through <html data-theme>.
    [data-component-name="Tooltip/Tooltip"]:has(
        > [data-testid="color-mode-switcher"]
      ) {
      display: none;
    }
  `
);
