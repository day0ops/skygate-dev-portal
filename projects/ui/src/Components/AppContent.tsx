import { css } from "@emotion/react";
import styled from "@emotion/styled";
import AppContentRoutes from "./AppContentRoutes";
import Header from "./Structure/Header";

export const StyledAppContainer = styled.div(
  ({ theme }) => css`
    position: relative;

    display: grid;
    grid-template-rows: auto 1fr;
    grid-template-areas:
      "header"
      "contentcontainer";

    min-height: 100vh;
    background: ${theme.background};
    color: ${theme.defaultText};
  `
);

function AppContent() {
  return (
    <StyledAppContainer>
      <Header />
      <AppContentRoutes />
    </StyledAppContainer>
  );
}

export default AppContent;
