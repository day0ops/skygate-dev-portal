import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { ContentWidthDiv } from "../../../Styles/ContentWidthHelpers";
import { mediaQueryWithScreenSize } from "../../../Styles/breakpoints";
import { borderRadiusConstants } from "../../../Styles/constants";
import { makePanelCSS } from "../../../Styles/panel";

// Below this width the home banner stacks: the map on top, the card under it.
const heroStackQuery = "@media (max-width: 1280px)";
// Horizontal padding of the banner container, which the card and the map are inset by.
const gutterPx = 30;
// The share of the banner's inner width that the card takes next to the map band.
const bandCardShare = 0.52;
const bandGapPx = 16;

export namespace BannerStyles {
  export const BannerContent = styled.div<{ tall: boolean; showsMap: boolean }>(
    ({ theme, tall, showsMap }) => css`
      position: relative;
      display: flex;
      align-items: center;

      left: 0;
      width: ${bandCardShare * 100}%;
      max-width: ${bandCardShare * 100}%;
      min-height: 187px;
      padding: 35px 40px;

      ${showsMap
        ? ""
        : css`
            ${mediaQueryWithScreenSize.largeAndSmaller} {
              width: 60%;
              max-width: 60%;
            }
          `}
      ${mediaQueryWithScreenSize.mediumAndSmaller} {
        width: 100%;
        max-width: 100%;
      }

      // Beside the home map the card stays narrow, so it never covers an airport or a route.
      ${tall && showsMap
        ? css`
            width: min(480px, 38%);
            max-width: none;
            ${heroStackQuery} {
              width: 100%;
            }
          `
        : ""}

      ${makePanelCSS(theme)}

      z-index: 1;
    `
  );

  export const BannerCardRightContent = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: stretch;
  `;

  export const DescriptionText = styled.div(
    ({ theme }) => css`
      font-size: 16px;
      line-height: 24px;
      color: ${theme.augustGrey};
    `
  );

  export const BigLeftIconContainer = styled.div(
    ({ theme }) => css`
      margin-right: 22px;
      svg {
        width: 140px;
        height: 140px;
        fill: ${theme.primary};
      }
    `
  );

  export const BannerHeadingContentContainer = styled(ContentWidthDiv)<{
    tall: boolean;
    showsMap: boolean;
  }>(
    ({ tall, showsMap, pageContentIsWide }) => css`
      position: relative;
      padding: 30px ${gutterPx}px 25px;
      margin-bottom: 40px;

      ${tall
        ? css`
            padding-top: 160px;
            padding-bottom: 130px;
            margin-bottom: 60px;
          `
        : ""}
      // Stacked, the map sits on top and the card overlaps its lower edge. The map is
      // 2:1 and at most 960px wide, which gives the two heights here.
      ${tall && showsMap
        ? css`
            ${heroStackQuery} {
              padding-top: min(calc(50vw - 40px), 450px);
              padding-bottom: 30px;
              margin-bottom: 30px;
            }
          `
        : ""}
      ${pageContentIsWide
        ? css`
            padding: 30px ${gutterPx}px 25px;
            margin-bottom: 40px;
          `
        : ""}
    `
  );

  export const BannerImageContainer = styled.div<{
    pageContentIsWide: boolean;
  }>(
    ({ pageContentIsWide }) => css`
      position: absolute;
      top: 10px;
      bottom: 0px;
      right: ${gutterPx}px;
      width: 66%;
      max-width: ${pageContentIsWide ? "51%" : "66%"};

      ${mediaQueryWithScreenSize.largeAndSmaller} {
        width: 70%;
        max-width: 70%;
      }
      ${mediaQueryWithScreenSize.mediumAndSmaller} {
        width: unset;
        max-width: 100%;
        right: 10px;
        left: 10px;
      }

      display: flex;
      align-items: center;
      justify-content: center;

      border-radius: ${borderRadiusConstants.standard};
      overflow: hidden;

      z-index: 0;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    `
  );

  /** The whole world map behind the home banner, drawn at up to its natural 960px width. */
  export const BannerHeroMap = styled.div`
    position: absolute;
    top: 0;
    bottom: 0;
    right: ${gutterPx}px;
    width: 70%;
    max-width: 960px;
    z-index: 0;
    pointer-events: none;

    display: flex;
    align-items: center;
    justify-content: center;

    svg {
      flex-shrink: 0;
      width: 100%;
      height: auto;
    }

    ${heroStackQuery} {
      left: 10px;
      right: 10px;
      width: unset;
      margin: 0 auto;
      align-items: flex-start;
    }

    // Airport labels are too small to read once the map shrinks this far.
    ${mediaQueryWithScreenSize.smallAndSmaller} {
      .hero-map-airport-label {
        display: none;
      }
    }
  `;

  /**
   * A window onto the map's northern routes, beside the card on the shorter banners. Like
   * the dashboard, it keeps the map clear of the panel instead of drawing under it. The map
   * is pinned to the window's top right at a size set by the window's width alone, so it
   * sits in the same place on every page however tall that page's card is.
   */
  export const BannerMapBand = styled.div`
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(
      ${gutterPx}px + (100% - ${2 * gutterPx}px) * ${bandCardShare} +
        ${bandGapPx}px
    );
    right: ${gutterPx}px;
    overflow: hidden;
    z-index: 0;
    pointer-events: none;

    // Routes fade in from behind the card, and the map fades out at the bottom edge.
    -webkit-mask-image: linear-gradient(to right, transparent, #000 12%),
      linear-gradient(to bottom, #000 94%, transparent);
    -webkit-mask-composite: source-in;
    mask-image: linear-gradient(to right, transparent, #000 12%),
      linear-gradient(to bottom, #000 94%, transparent);
    mask-composite: intersect;

    svg {
      position: absolute;
      right: 0;
      // The top 18 of the map's 480 rows are empty, so they are tucked out of view.
      top: 0;
      transform: translateY(-3.75%);
      // Wide enough that Europe clears the left fade, and never past the natural 960px.
      width: min(158%, 920px);
      height: auto;
    }

    // The card covers the whole banner here, so there is no room for the map.
    ${mediaQueryWithScreenSize.mediumAndSmaller} {
      display: none;
    }
  `;
}
