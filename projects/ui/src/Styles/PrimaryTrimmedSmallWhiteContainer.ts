import { Theme, css } from "@emotion/react";
import styled from "@emotion/styled";
import { borderRadiusConstants } from "./constants";

export const makePrimaryTrimmedSmallWhiteContainerCSS = (theme: Theme) => css`
  display: inline-block;
  padding: 0 10px;
  border-radius: ${borderRadiusConstants.pill};

  border: 1px solid currentColor;
  color: ${theme.primary};
  background-color: color-mix(in srgb, currentColor 10%, var(--surface));
`;

export const PrimaryTrimmedSmallWhiteContainer = styled.div(({ theme }) =>
  makePrimaryTrimmedSmallWhiteContainerCSS(theme)
);
