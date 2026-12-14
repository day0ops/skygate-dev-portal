import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Modal } from "@mantine/core";
import { borderRadiusConstants } from "../constants";
import { sectionLabelCSS } from "../typography";
import { svgColorReplace } from "../utils";

export namespace FormModalStyles {
  const modalDefaultPadding = "30px";

  export const CustomModal = styled(Modal)`
    // Resets the mantine modal extra styles.
    .mantine-Modal-content {
      border-radius: ${borderRadiusConstants.standard};
      overflow: visible;
    }
    .mantine-Modal-body {
      display: contents;
    }
    .mantine-Modal-header {
      display: none;
    }
  `;

  export const HeaderContainer = styled.div(
    ({ theme }) => css`
      display: flex;
      padding: ${modalDefaultPadding};
      padding-bottom: 0px;
      gap: 0px;
      justify-content: space-between;
      // The close button
      button {
        margin-top: 10px;
        width: fit-content;
        height: fit-content;
        ${svgColorReplace(theme.muted)}
      }
    `
  );

  export const BodyContainerForm = styled.form<{ padding?: string }>(
    ({ padding }) => css`
      ${!!padding
        ? css`
            padding: ${padding};
          `
        : css`
            padding: ${modalDefaultPadding};
            padding-top: 0px;
          `}
      flex-direction: column;
      display: flex;
      gap: 20px;
    `
  );

  export const Title = styled.div`
    font-size: 1.5rem;
    font-weight: 600;
    line-height: 2rem;
    padding-bottom: 10px;
  `;

  export const Subtitle = styled.div(
    ({ theme }) => css`
      font-size: 0.95rem;
      color: ${theme.textMuted};
    `
  );

  export const HorizLine = styled.div(
    ({ theme }) => css`
      width: 100%;
      height: 0px;
      border-top: 1px solid ${theme.panelBorder};
      margin: 20px 0px;
    `
  );

  export const InputContainer = styled.div<{ grow?: boolean }>(
    ({ grow }) => css`
      label {
        ${sectionLabelCSS}
        padding-bottom: 8px;
        display: block;
      }
      ${!!grow
        ? css`
            flex-grow: 1;
            select {
              flex-grow: 1;
            }
          `
        : ""}
    `
  );

  export const SectionTitle = styled.div`
    font-size: 1.25rem;
    font-weight: 600;
  `;

  export const FormRow = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-start;
    padding-bottom: 15px;
    label {
      ${sectionLabelCSS}
      width: 100%;
      padding: 0px;
      margin-bottom: 8px;
      text-align: left;
    }
    .mantine-Input-wrapper,
    .mantine-InputWrapper-root {
      flex-grow: 1;
    }
  `;
}
