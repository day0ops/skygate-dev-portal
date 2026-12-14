import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { borderRadiusConstants } from "../constants";
import { makePanelCSS } from "../panel";

export namespace ListCardStyles {
  export const ApiImageHolder = styled.div(
    ({ theme }) => css`
      display: flex;
      padding: 2px;
      align-items: center;
      border-right: 1px solid ${theme.panelBorder};

      img,
      svg {
        display: inline-block;
        width: auto;
        height: 200px;
        border-radius: ${borderRadiusConstants.small};
      }
      // The placeholder has no natural size, unlike a photo, so it keeps its drawn shape.
      svg {
        aspect-ratio: 420 / 225;
      }
    `
  );

  export const MajorIconHolder = styled.div(
    ({ theme }) => css`
      display: flex;
      align-items: center;
      justify-content: center;
      width: 192px;
      border-right: 1px solid ${theme.panelBorder};

      svg {
        width: 100px;
        max-width: 95%;
        height: 100px;
        * {
          stroke: ${theme.primary};
          fill: ${theme.primary};
        }
      }
    `
  );

  export const Details = styled.div`
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 250px;
    min-height: 165px;
    padding: 20px;
  `;

  export const ListCardWithLink = styled.div(
    ({ theme }) => css`
      margin-bottom: 30px;
      ${makePanelCSS(theme)}
      overflow: hidden;

      //
      // Shared styles between API summary cards
      //
      transition: 0.15s border-color;
      &:hover {
        border-color: ${theme.primary};
      }
      &:active {
        border-color: ${theme.pondBlue};
      }
    `
  );

  export const Footer = styled.div(
    ({ theme }) => css`
      display: flex;
      align-items: center;
      justify-content: space-between;

      height: 43px;
      padding: 0 15px 0 25px;
      border-radius: ${`0 0 ${borderRadiusConstants.standard} ${borderRadiusConstants.standard}`};
      border-top: 1px solid ${theme.panelBorder};
    `
  );

  export const TypeIcon = styled.div(
    ({ theme }) => css`
      svg {
        width: 28px;
        height: 28px;

        * {
          fill: ${theme.primary};
        }
      }
    `
  );
}
