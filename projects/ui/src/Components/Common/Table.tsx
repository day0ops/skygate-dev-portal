import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { ComponentPropsWithoutRef } from "react";
import { makePanelCSS } from "../../Styles/panel";
import { monoFontCSS, sectionLabelCSS } from "../../Styles/typography";

const StyledTable = styled.table(
  ({ theme }) => css`
    width: 100%;
    border-collapse: collapse;
    line-height: 1.55;
    overflow: auto;
    th {
      text-align: left;
      font-size: 14px;
      font-weight: bold;
      padding: 7px 10px;
    }
    tfoot tr th {
      color: ${theme.fg};
      border-top: 1px solid ${theme.coast};
    }
    thead {
      tr th {
        ${sectionLabelCSS}
        color: ${theme.textMuted};
        border-bottom: 1px solid ${theme.panelBorder};
        padding: 12px 10px 10px;
        * {
          color: inherit;
          font: inherit;
        }
      }
    }
    tbody {
      tr {
        position: relative;
        &:after {
          content: "";
          position: absolute;
          left: 0.6rem;
          right: 0.6rem;
          bottom: -0.5px;
          border-bottom: 1px solid ${theme.panelBorder};
        }
        &:last-of-type:after {
          display: none;
        }
        &:first-of-type td {
          border-top: none;
        }
        // Cell data is set in mono, like the dashboard's times and codes.
        td {
          ${monoFontCSS}
          font-size: 13px;
          text-align: left;
          border-top: 1px solid transparent;
          padding: 0.4rem 0.6rem;
        }
      }
    }
  `
);

const StyledTableContainer = styled.div(
  ({ theme }) => css`
    ${makePanelCSS(theme)}
    overflow: hidden;
  `
);

const Table = (props: ComponentPropsWithoutRef<"table">) => {
  return (
    <StyledTableContainer>
      <StyledTable {...props}>{props.children}</StyledTable>
    </StyledTableContainer>
  );
};

export default Table;
