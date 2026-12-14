import { css } from "@emotion/react";
import { SiteColors } from "../colors";
import { borderRadiusConstants } from "../constants";

/**
 * Restyles Mantine's components to the dashboard look where its theme object cannot.
 * @param colors the active theme
 */
export const makeMantineGlobalStyles = (colors: SiteColors) => css`
  // Mantine paints the body with its own paper color otherwise.
  body {
    background-color: ${colors.background};
    color: ${colors.defaultText};
  }

  // Text takes its color, size and weight from its parent unless its props set them.
  .mantine-Text-root {
    color: inherit;
    font-size: var(--text-fz, inherit);
    font-weight: inherit;
    line-height: 1.55;
  }

  // Modals are opaque so the dimmed page behind them cannot muddy their content.
  .mantine-Paper-root.mantine-Modal-content {
    background: ${colors.surface};
    border: 1px solid ${colors.panelBorder};
    border-radius: ${borderRadiusConstants.standard};
    box-shadow: none;
  }
  .mantine-Modal-header {
    background: transparent;
  }

  // Overrides the Mantine component library's close button styles.
  .mantine-Modal-header .mantine-Modal-close {
    width: 1.75rem;
    height: 1.75rem;
    margin-right: 5px;
    svg {
      width: 24px;
      height: 24px;
      * {
        fill: ${colors.muted};
      }
    }
  }

  // Floating menus are opaque too. They open inside panels that already blur their
  // backdrop, so a translucent menu would show the cards beneath it unblurred.
  .mantine-Popover-dropdown,
  .mantine-Select-dropdown {
    background: ${colors.surface};
    border: 1px solid ${colors.border};
    border-radius: ${borderRadiusConstants.standard};
    box-shadow: none;
  }
  .mantine-Select-options {
    --combobox-option-padding-xs: calc(10px / 1.5) 10px;
    --combobox-option-padding-sm: 8px 12px;
  }
  .mantine-Select-option {
    border-radius: ${borderRadiusConstants.xs};
    color: ${colors.defaultText};
    font-size: 14px;
    span {
      color: inherit;
    }
    &:hover,
    &[data-combobox-selected] {
      background-color: ${colors.splashBlueLight5};
    }
    &[aria-selected="true"],
    &[aria-selected="true"]:hover {
      background-color: ${colors.primary};
      color: ${colors.onStatus};
    }
    &[data-combobox-disabled] {
      background-color: transparent;
      color: ${colors.textMuted};
      cursor: default;
      opacity: 1;
    }
  }

  .mantine-Tooltip-tooltip {
    background: ${colors.surface};
    border: 1px solid ${colors.border};
    border-radius: ${borderRadiusConstants.xs};
    color: ${colors.defaultText};
    font-size: 12px;
    line-height: 1.55;
  }

  .mantine-Input-wrapper {
    // Icons and chevrons sit in a square as wide as the input is tall, flush with its edge.
    --input-left-section-width: var(--input-height);
    --input-right-section-width: var(--input-height);
    --left-section-start: 0px;
    --right-section-end: 0px;
    &:has(input:disabled) [data-position="right"] {
      display: none;
    }
  }

  .mantine-NumberInput-control {
    &[data-direction="up"] {
      border-bottom: 1px solid ${colors.coast};
    }
    // The step down control is not dimmed at the minimum.
    &:disabled {
      color: ${colors.defaultText};
      opacity: 1;
    }
  }

  .mantine-Alert-root {
    padding: 12px 16px;
  }
  .mantine-Alert-title,
  .mantine-Alert-message {
    line-height: 1.55;
  }

  // Text fields read as land on the ocean: a raised fill with a coastline border.
  .mantine-Input-input {
    background-color: ${colors.land};
    border: 1px solid ${colors.coast};
    border-radius: ${borderRadiusConstants.small};
    color: ${colors.defaultText};
    transition: border-color 0.15s;
    &::placeholder {
      color: ${colors.textMuted};
    }
    &:hover {
      border-color: ${colors.muted};
    }
    &:focus,
    &:focus-within {
      border-color: ${colors.primary};
    }
  }
  .mantine-InputWrapper-label {
    color: ${colors.defaultText};
  }

  // Overrides the mantine tab styles.
  .mantine-Tabs-list {
    border-bottom: 1px solid ${colors.panelBorder};
    // Mantine draws its own rule under the list.
    &::before {
      display: none;
    }
    gap: 4px;
    button {
      padding: 10px 14px;
      border: none;
      border-bottom: 2px solid transparent;
      border-radius: ${borderRadiusConstants.xs} ${borderRadiusConstants.xs} 0 0;
      margin-bottom: -1px;
      span {
        font-size: 12px;
        font-weight: 500;
        line-height: 16px;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        transition: color 0.2s;
      }
      &:hover {
        background-color: transparent;
        border-bottom-color: ${colors.coast};
        span {
          color: ${colors.defaultText};
        }
      }
      &:not([data-active="true"]) {
        span {
          color: ${colors.textMuted};
        }
      }
      &[data-active="true"],
      &[data-active="true"]:hover {
        border-bottom: 2px solid ${colors.primary};
        span {
          color: ${colors.primary};
        }
      }
    }
  }

  .mantine-UnstyledButton-root.mantine-Button-root {
    // Mantine clips the button's overflow, so without this a flex row shrinks it under its label.
    flex-shrink: 0;
    transition:
      0.15s background-color,
      0.15s border-color;
    span {
      font-size: 1rem;
    }
    .mantine-Text-root {
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    &:focus-visible {
      outline: 2px solid ${colors.primary};
      outline-offset: 2px;
    }
    &:disabled {
      pointer-events: all;
      cursor: not-allowed;
      background-color: ${colors.graticule};
      border-color: transparent;
      .mantine-Text-root {
        color: ${colors.textMuted};
      }
    }
  }

  code.mantine-Code-root {
    background-color: ${colors.graticule};
    color: ${colors.defaultText};
    border-radius: ${borderRadiusConstants.xs};
    white-space: nowrap;
  }

  input:disabled {
    background-color: ${colors.graticule} !important;
    color: ${colors.textMuted} !important;
    opacity: 1 !important;
  }
`;
