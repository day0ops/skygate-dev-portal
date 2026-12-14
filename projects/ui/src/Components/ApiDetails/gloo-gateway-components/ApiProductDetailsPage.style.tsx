import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { monoFontCSS } from "../../../Styles/typography";
import { svgColorReplace } from "../../../Styles/utils";

export namespace ApiProductDetailsPageStyles {
  export const ApiDetailsHeaderAddition = styled.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
  `;

  export const ApiDetailsExtraInfoLeftSection = styled.div(
    ({ theme }) => css`
      border-right: 1px solid ${theme.augustGrey};
      padding-right: 10px;
    `
  );

  export const ApiDetailsExtraInfo = styled.div(
    ({ theme }) => css`
      ${monoFontCSS}
      display: flex;
      align-items: center;
      color: ${theme.textMuted};
      font-size: 12px;
      letter-spacing: 0.06em;
      text-transform: uppercase;

      svg {
        width: 23px;
        height: 23px;
        margin-right: 8px;
      }
      ${svgColorReplace(theme.primary)}
    `
  );

  export const SwaggerViewToggleHolder = styled.div(
    ({ theme }) => css`
      display: block;
      margin-top: -15px;
      margin-bottom: 8px;
      text-align: right;
      span {
        color: ${theme.lakeBlue};
      }
    `
  );
}
