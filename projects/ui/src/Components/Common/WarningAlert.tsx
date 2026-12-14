import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { WarningExclamation } from "../../Assets/Icons/Icons";
import { borderRadiusConstants } from "../../Styles/constants";
import { svgColorReplace } from "../../Styles/utils";

const AlertContainer = styled.div(
  ({ theme }) => css`
    padding: 12px;
    background-color: ${theme.lightYellow};
    border: 1px solid ${theme.statusAmber};
    border-radius: ${borderRadiusConstants.standard};

    display: flex;
    align-items: center;
    justify-content: flex-start;

    ${svgColorReplace(theme.statusAmber)};
    > svg {
      margin-right: 10px;
      min-width: 24px;
    }

    * {
      line-height: 1.3rem;
      font-size: 0.95rem;
      color: ${theme.textAmber};
    }
  `
);

export function WarningAlert(props: { children?: React.ReactNode }) {
  return (
    <AlertContainer>
      <WarningExclamation width={"24px"} height={"24px"} />
      <div>{props.children}</div>
    </AlertContainer>
  );
}
