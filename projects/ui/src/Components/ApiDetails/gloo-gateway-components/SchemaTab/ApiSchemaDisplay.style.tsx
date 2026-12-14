import { Theme, css } from "@emotion/react";
import { borderRadiusConstants } from "../../../../Styles/constants";

export const makeStyledButtonCSS = (theme: Theme) => css`
  // A consistent button for general use.
  //  We've avoided being opionated here about "display"
  //    type here, but one could certainly follow "inline-..." conventions.
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: currentColor;
  cursor: pointer;

  border-radius: ${borderRadiusConstants.small};
  height: 36px;
  min-width: 90px;
  padding: 0 18px;
  color: ${theme.onStatus};
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: background-color 0.1s linear;

  //
  // Primary states
  //
  border: 1px solid transparent;
  background-color: ${theme.lakeBlue};
  &:hover {
    background-color: ${theme.primaryLight10};
  }
  &:active {
    background-color: ${theme.primaryLight20};
  }

  //
  // Pale states
  //
  &.paleButton {
    border-color: ${theme.primary};
    background-color: transparent;
    color: ${theme.primary};
    &:hover {
      background-color: ${theme.primaryLight10};
      border-color: ${theme.primaryLight10};
      color: ${theme.onStatus};
    }
    &:active {
      background-color: ${theme.primaryLight20};
      border-color: ${theme.primaryLight20};
      color: ${theme.onStatus};
    }
  }

  &.smallButton {
    height: 26px;
    line-height: 26px;
  }

  //
  // Just text states
  //
  &.justText {
    display: inline;
    height: auto;
    line-height: inherit;
    border: none;
    background-color: transparent;
    font-size: inherit;
    letter-spacing: inherit;
    text-transform: none;
    padding: 0;

    color: ${theme.primary};
    font-weight: 500;
    &:hover {
      color: ${theme.primaryLight10};
    }
    &:active {
      color: ${theme.primaryLight20};
    }
  }

  //
  // Success states
  //
  &.success {
    background-color: ${theme.midGreen};
    &:hover {
      background-color: ${theme.midGreenLight10};
    }
    &:active {
      background-color: ${theme.midGreenLight20};
    }
  }

  //
  // Outline states
  //
  &.outline {
    color: ${theme.lakeBlue};
    border: 1px solid ${theme.lakeBlue};
    background-color: transparent;
    &:hover {
      color: ${theme.onStatus};
      background-color: ${theme.primaryLight10};
      border: none;
    }
    &:active {
      color: ${theme.onStatus};
      background-color: ${theme.primaryLight20};
      border: none;
    }
  }

  //
  // Error states
  //
  &.error {
    background-color: ${theme.pumpkinOrange};
    &:hover {
      background-color: ${theme.pumpkinOrangeLight10};
    }
    &:active {
      background-color: ${theme.pumpkinOrangeLight20};
    }
  }

  //
  // Disabled states
  //
  &.disabled,
  &.disabled:hover,
  &.disabled:active {
    cursor: not-allowed;
    background-color: ${theme.graticule};
    color: ${theme.textMuted};
  }
`;
