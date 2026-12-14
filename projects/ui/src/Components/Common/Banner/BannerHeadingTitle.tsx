import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { svgColorReplace } from "../../../Styles/utils";

const BannerHeadingTitleContainer = styled.div(
  ({ theme }) => css`
    display: flex;
    align-items: center;

    font-size: 40px;
    h1 {
      font-size: 40px;
    }
    line-height: 46px;
    margin-bottom: 12px;

    color: ${theme.defaultColoredText};

    // Keep spacing for all nav items
    > * {
      margin-right: 18px;
    }

    svg {
      width: 38px;
      height: 38px;
    }
    ${svgColorReplace(theme.defaultColoredText)}
  `
);

/**
 * MAIN COMPONENT
 **/
export function BannerHeadingTitle({
  text,
  logo,
  additionalInfo,
  stylingTweaks,
}: {
  text: string;
  logo?: React.ReactNode;
  additionalInfo?: React.ReactNode;
  stylingTweaks?: {
    fontSize?: string;
    lineHeight?: string;
  };
}) {
  return (
    <BannerHeadingTitleContainer>
      {logo} <h1 style={stylingTweaks}>{text}</h1> {additionalInfo}
    </BannerHeadingTitleContainer>
  );
}
