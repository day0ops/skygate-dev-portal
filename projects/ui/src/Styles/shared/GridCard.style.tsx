import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { NavLink } from "react-router";
import { mediaQueryWithScreenSize } from "../breakpoints";
import { borderRadiusConstants } from "../constants";
import { makePanelCSS } from "../panel";

export namespace GridCardStyles {
  export const ApiImageHolder = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;

    height: 225px;
    width: calc(100% + 2px);
    overflow: hidden;
    margin: -1px -1px 0;
    border-radius: ${`${borderRadiusConstants.standard} ${borderRadiusConstants.standard} 0 0`};
    margin-bottom: 20px;

    img {
      width: 100%;
      min-height: 100%;
    }
  `;

  export const GridCard = styled.div<{ wide?: boolean }>(
    ({ theme, wide }) => css`
      display: flex;
      flex-direction: column;
      // This shows 3 cards per row.
      width: ${wide ? "unset" : "421px"};
      ${mediaQueryWithScreenSize.mediumAndSmaller} {
        flex-grow: 1;
      }

      height: 100%;
      ${makePanelCSS(theme)}
      overflow: hidden;
      color: ${theme.defaultColoredText};
      text-align: center;
    `
  );

  export const Title = styled.div`
    line-height: 28px;
    font-size: 22px;
    font-weight: 600;
    margin-bottom: 10px;
    padding: 0 40px;
  `;

  export const Description = styled.div(
    ({ theme }) => css`
      color: ${theme.augustGrey};
      line-height: 20px;
      font-size: 14px;
      font-weight: 400;
      padding: 0 40px 5px;
      overflow-wrap: anywhere;
    `
  );

  export const Footer = styled.div(
    ({ theme }) => css`
      display: flex;
      align-items: center;
      justify-content: center;

      height: 43px;
      border-top: 1px solid ${theme.panelBorder};
    `
  );

  export const GridCardWithLink = styled(GridCard)(
    ({ theme }) => css`
      //
      // Shared styles between API summary cards
      //
      transition: 0.15s border-color;
      outline: none;
      &:hover {
        border-color: ${theme.primary};
      }
      &:focus-visible {
        outline: 2px solid ${theme.primary};
        outline-offset: 2px;
      }
      &:active {
        border-color: ${theme.pondBlue};
      }
    `
  ).withComponent(NavLink);
}
