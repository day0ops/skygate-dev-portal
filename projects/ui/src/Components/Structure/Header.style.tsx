import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { ContentWidthNav } from "../../Styles/ContentWidthHelpers";
import { mediaQueryWithScreenSize } from "../../Styles/breakpoints";
import { makePanelCSS } from "../../Styles/panel";
import { pillCSS } from "../../Styles/typography";

export const headerHeightPx = 90;
const headerPanelHeightPx = 54;

export namespace HeaderStyles {
  export const StyledLogoImg = styled.img`
    height: ${headerPanelHeightPx}px;
    padding: 5px 0px;
  `;

  /** The SKYGATE wordmark, set like the dashboard's: Inter 700, uppercase, widely tracked. */
  export const StyledWordmark = styled.span(
    ({ theme }) => css`
      color: ${theme.defaultText};
      font-size: 18px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      // Tracking adds space after the last letter too. This keeps the word optically centred.
      margin-right: -0.14em;
    `
  );

  /**
   * Marks the session as an admin one. The admin and non-admin views render
   * the same pages with the same navigation labels, and the admin view lists
   * every team and app in the portal rather than the caller's own, so the
   * distinction has to be visible on every page.
   */
  export const StyledAdminBadge = styled.div(
    ({ theme }) => css`
      ${pillCSS}
      color: ${theme.primary};
    `
  );

  export const StyledTopNavHeader = styled.header(
    ({ theme }) => css`
      grid-area: header;
      position: relative;
      // Keeps the glass panels above page content that scrolls or overlaps beneath them.
      z-index: 2;
      width: 100%;
      min-height: ${headerHeightPx}px;

      // These are the hover/active styles for the links in the main top bar,
      // and links in the logged in user dropdown area.
      .userLoginArea.loggedIn,
      .siteNavigating a.navLink,
      .userLoginArea .dropdownContainer,
      a,
      button.logout {
        cursor: pointer;
        // Shows the focus ring for keyboard navigation only, not after a click.
        outline: none;
        &:focus-visible {
          outline: 2px solid ${theme.primary};
          outline-offset: 2px;
        }
      }
    `
  );

  export const StyledTopNavContent = styled(ContentWidthNav)(
    ({ theme }) => css`
      display: flex;
      flex-wrap: wrap;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      user-select: none;

      min-height: ${headerHeightPx}px;
      padding-top: 16px;
      padding-bottom: 16px;

      color: ${theme.defaultText};

      .logoContainer {
        ${makePanelCSS(theme)}
        display: flex;
        align-items: center;
        gap: 10px;
        height: ${headerPanelHeightPx}px;
        padding: 0 18px;

        a {
          display: flex;
          align-items: center;
          border-radius: 4px;
        }
      }

      .siteNavigating {
        ${makePanelCSS(theme)}
        display: flex;
        flex-wrap: wrap;
        flex-direction: row;
        align-items: center;
        min-height: ${headerPanelHeightPx}px;
        padding: 0 12px 0 8px;
        gap: 2px;

        a.navLink,
        .userLoginArea.loggedIn .dropdownContainer {
          color: ${theme.textMuted};
          font-size: 12px;
          font-weight: 500;
          line-height: 16px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          transition: color 0.2s;
        }

        a.navLink {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          height: ${headerPanelHeightPx - 2}px;
          padding: 0px 12px;
          border-radius: 4px;

          // The active page marker, sitting on the panel's bottom edge.
          &::after {
            content: "";
            position: absolute;
            left: 12px;
            right: 12px;
            bottom: 0;
            height: 2px;
            border-radius: 2px 2px 0 0;
            background: transparent;
            transition: background-color 0.2s;
          }

          &:hover,
          &:active {
            color: ${theme.defaultText};
          }
          &.active,
          &.active:hover,
          &.active:active {
            color: ${theme.primary};
            &::after {
              background: ${theme.primary};
            }
          }
        }

        .divider {
          height: 24px;
          width: 1px;
          margin: 0 12px 0 10px;
          background: ${theme.panelBorder};
        }

        // On phones the panel wraps under the brand, so it takes the whole row.
        ${mediaQueryWithScreenSize.smallAndSmaller} {
          flex: 1 0 100%;
          .divider {
            margin-left: auto;
          }
        }
      }

      .userLoginArea {
        display: flex;
        align-items: center;
        height: ${headerPanelHeightPx - 2}px;
        border-radius: 4px;

        &.loggedIn:hover .dropdownContainer {
          color: ${theme.defaultText};
        }

        .dropdownContainer {
          display: flex;
          align-items: center;

          svg.userCircle {
            width: 30px;
            height: 30px;
            margin-right: 8px;

            * {
              fill: currentColor;
            }
          }

          svg.dropdownArrow {
            width: 12px;
            margin-left: 8px;
            * {
              stroke: currentColor;
              stroke-width: 2;
            }
          }
        }
      }
    `
  );

  // The same round control as the dashboard's theme toggle.
  export const StyledThemeToggleButton = styled.button(
    ({ theme }) => css`
      display: grid;
      place-items: center;
      width: 30px;
      height: 30px;
      margin-left: 8px;
      border: 1px solid ${theme.panelBorder};
      border-radius: 50%;
      background: ${theme.panel};
      color: ${theme.defaultText};
      transition: border-color 0.15s;
      outline: none;
      &:focus-visible {
        outline: 2px solid ${theme.primary};
        outline-offset: 2px;
      }

      svg {
        width: 15px;
        height: 15px;
      }

      &:hover {
        border-color: ${theme.muted};
      }
    `
  );
}
