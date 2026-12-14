import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Color } from "../utils";

export namespace UtilityStyles {
  export const ButtonContentsWithIcon = styled.div<{ color?: Color }>(
    ({ theme, color }) => css`
      display: flex;
      align-items: center;
      color: ${color ?? theme.lakeBlue};
      font-size: 0.8rem;
      gap: 10px;
    `
  );

  export const CenteredCellContent = styled.span`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  export const NavLinkContainer = styled.div<{
    withArrow?: boolean;
    flexCenter?: boolean;
  }>(
    ({ theme, withArrow = true, flexCenter = false }) => css`
      font-size: 0.95rem;
      a {
        position: relative;
        font-weight: 500;
        padding-right: 5px;
        // Arrow links are actions ("DETAILS", "SPEC"), set like the button labels.
        ${!!withArrow &&
        css`
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        `}
        ${flexCenter &&
        css`
          display: flex;
          align-items: center;
          gap: 8px;
        `}
        :hover {
          color: ${theme.primaryLight10};
          text-decoration: underline;
        }
        :active {
          color: ${theme.primaryLight20};
        }
        ${!!withArrow &&
        css`
          :after {
            content: "";
            border-top: 2px solid;
            border-right: 2px solid;
            border-color: currentColor;
            width: 7px;
            height: 7px;
            display: inline-block;
            transform: translate(3px, -1px) rotate(45deg);
          }
        `}
      }
    `
  );

  export const LinkContainer = styled.span(
    ({ theme }) => css`
      a {
        color: ${theme.defaultText};
        &:hover,
        &:active {
          span {
            text-decoration: underline;
          }
        }
      }
    `
  );
}
