import { Theme, css } from "@emotion/react";
import { borderRadiusConstants } from "./constants";

/**
 * The skygate dashboard's frosted glass panel: translucent fill, blurred backdrop,
 * hairline border and a 12px radius.
 * @param theme the active Emotion theme
 */
export const makePanelCSS = (theme: Theme) => css`
  background: ${theme.panel};
  -webkit-backdrop-filter: blur(14px) saturate(1.3);
  backdrop-filter: blur(14px) saturate(1.3);
  border: 1px solid ${theme.panelBorder};
  border-radius: ${borderRadiusConstants.standard};
`;
