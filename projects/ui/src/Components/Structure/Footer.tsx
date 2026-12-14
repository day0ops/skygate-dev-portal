import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { useContext } from "react";
import { AppContext } from "../../Context/AppContext";
import { ContentWidthDiv } from "../../Styles/ContentWidthHelpers";
import { monoFontCSS } from "../../Styles/typography";

export const footerHeightPx = 40;

const FooterContainer = styled.footer`
  margin-bottom: 40px;
  grid-area: footer;
  width: 100%;
  height: ${footerHeightPx}px;
  display: block;
`;

// Matches the dashboard's build label: small mono, uppercase, letter-spaced meta text.
const FooterContent = styled(ContentWidthDiv)(
  ({ theme }) => css`
    ${monoFontCSS}
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    text-align: center;
    height: 100%;

    color: ${theme.textMuted};
    font-size: 10px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  `
);

export function Footer() {
  const { pageContentIsWide } = useContext(AppContext);

  return (
    <FooterContainer>
      <FooterContent pageContentIsWide={pageContentIsWide} role="contentinfo">
        © {new Date().getFullYear()} Skygate · All Rights Reserved
      </FooterContent>
    </FooterContainer>
  );
}
