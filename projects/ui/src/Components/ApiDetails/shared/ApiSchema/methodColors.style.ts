import { Theme, css } from "@emotion/react";

/**
 * Sets a color property from an HTTP method class name (`get`, `post`, ...), for use on a
 * pill whose border and tint follow the text color.
 * @param theme the active Emotion theme
 * @param prefix class prefix before the method name, e.g. `opblock-` for Swagger UI
 * @param property the CSS property to set, `color` or a custom property
 */
export const makeMethodColorCSS = (
  theme: Theme,
  prefix = "",
  property = "color"
) => css`
  ${property}: ${theme.defaultAction};
  &.${prefix}get {
    ${property}: ${theme.getAction};
  }
  &.${prefix}query {
    ${property}: ${theme.queryAction};
  }
  &.${prefix}post {
    ${property}: ${theme.postAction};
  }
  &.${prefix}put {
    ${property}: ${theme.putAction};
  }
  &.${prefix}patch {
    ${property}: ${theme.patchAction};
  }
  &.${prefix}delete {
    ${property}: ${theme.deleteAction};
  }
  &.${prefix}hook {
    ${property}: ${theme.eventAction};
  }
`;
