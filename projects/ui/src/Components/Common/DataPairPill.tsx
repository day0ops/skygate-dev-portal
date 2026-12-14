import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Icon } from "../../Assets/Icons";
import { borderRadiusConstants } from "../../Styles/constants";
import { monoFontCSS } from "../../Styles/typography";

export const DataPairPillList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
`;

const StyledDataPairPill = styled.div(
  ({ theme }) => css`
    display: flex;
    align-items: center;
    padding: 0 10px;
    height: max-content;
    line-height: 25px;
    color: ${theme.textMuted};
    border-radius: ${borderRadiusConstants.pill};
    border: 1px solid ${theme.panelBorder};

    label,
    div {
      ${monoFontCSS}
      color: inherit;
      font-size: 11px;
    }
    div {
      color: ${theme.defaultText};
    }
    label {
      white-space: nowrap;
      font-weight: 500;
      padding-right: 5px;
    }
    div {
      word-break: break-all;
    }
  `
);

export type KeyValuePair = { pairKey: string; value: React.ReactNode | string };

export function DataPairPill({
  pairKey,
  value,
  onRemove,
}: KeyValuePair & {
  onRemove?: () => any;
}) {
  return (
    <StyledDataPairPill>
      <label>{pairKey} :</label>
      <div>{value}</div>{" "}
      {!!onRemove && (
        <button
          aria-label={`Remove ${pairKey} : ${value} pair`}
          onClick={onRemove}
        >
          <Icon.SmallX />
        </button>
      )}
    </StyledDataPairPill>
  );
}
