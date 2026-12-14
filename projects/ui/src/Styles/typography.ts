import { css } from "@emotion/react";

/** Font stacks shared with the skygate dashboard: Inter for UI text, JetBrains Mono for data. */
export const fontFamilies = {
  ui: '"Inter", sans-serif',
  mono: '"JetBrains Mono", monospace',
} as const;

/**
 * Sets the mono font on an element. The site-wide UI font rule is `!important` so that
 * third-party widgets cannot override it, which means opting out needs the same weight.
 */
export const monoFontCSS = css`
  font-family: ${fontFamilies.mono} !important;
`;

/** The dashboard's small uppercase, letter-spaced label. Set the color at the call site. */
export const sectionLabelCSS = css`
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

/**
 * The dashboard's status pill: mono, uppercase, fully rounded, outlined in the text color
 * over a faint tint of it. Set `color` at the call site to pick the status. The tint sits
 * on the opaque panel color, so the text contrast does not depend on what is behind the pill.
 */
export const pillCSS = css`
  ${monoFontCSS}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 3px 8px;
  border: 1px solid currentColor;
  border-radius: 999px;
  background: color-mix(in srgb, currentColor 10%, var(--surface));
  font-size: 10px;
  font-weight: 600;
  line-height: 14px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
`;
