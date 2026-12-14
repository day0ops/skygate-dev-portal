import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Box } from "@mantine/core";
import { makePanelCSS } from "../../Styles/panel";

const StyledEmptyContentOuter = styled.div(
  ({ theme }) => css`
    display: flex;
    justify-content: center;
    text-align: center;
    line-height: 2rem;
    ${makePanelCSS(theme)}
    color: ${theme.textMuted};
    margin-bottom: 30px;
    padding: 30px;
  `
);

export const EmptyData = (props: {
  children?: React.ReactNode;
  title?: React.ReactNode;
}) => {
  return (
    <StyledEmptyContentOuter>
      <Box style={{ maxWidth: "800px" }}>
        {props.title && (
          <Box
            style={{
              fontWeight: 400,
              fontSize: "1.2rem",
            }}
          >
            {props.title}
          </Box>
        )}
        {!!props.children && (
          <Box style={{ fontSize: "1rem", marginTop: "10px" }}>
            {props.children}
          </Box>
        )}
      </Box>
    </StyledEmptyContentOuter>
  );
};
