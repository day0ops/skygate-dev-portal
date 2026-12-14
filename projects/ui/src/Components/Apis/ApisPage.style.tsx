import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { monoFontCSS } from "../../Styles/typography";

export namespace ApisPageStyles {
  export const ApiGridList = styled.div`
    display: flex;
    gap: 30px;
    flex-wrap: wrap;
  `;

  export const NumberInCircle = styled.div(
    ({ theme }) => css`
      display: flex;
      align-items: center;
      justify-content: center;
      ${monoFontCSS}
      background-color: ${theme.primary};
      color: ${theme.onStatus};
      font-size: 0.8rem;
      font-weight: 600;
      border-radius: 50%;
      padding: 10px;
      min-width: 15px;
      width: fit-content;
      height: 25px;
    `
  );
}
