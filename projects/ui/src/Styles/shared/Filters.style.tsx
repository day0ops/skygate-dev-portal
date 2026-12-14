import { Theme, css } from "@emotion/react";
import styled from "@emotion/styled";
import { PrimaryTrimmedSmallWhiteContainer } from "../PrimaryTrimmedSmallWhiteContainer";
import { borderRadiusConstants } from "../constants";
import { makePanelCSS } from "../panel";
import { sectionLabelCSS } from "../typography";
import { svgColorReplace } from "../utils";

const makeFilterPlaceholderTextsCSS = (theme: Theme) => css`
  color: ${theme.augustGrey};
  font-weight: 400;
  font-size: 14px;
`;

const makeFilterTypeIconHolderCSS = (theme: Theme) => css`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  margin-right: 6px;
  border-right: 1px solid ${theme.aprilGrey};

  svg {
    width: 18px;
    height: 18px;
  }
  ${svgColorReplace(theme.augustGrey)}
`;

const makeFilterBoxCSS = (theme: Theme) => css`
  display: flex;
  align-items: center;
  height: 34px;
  line-height: 34px;
  border-radius: ${borderRadiusConstants.small};
  border: 1px solid ${theme.coast};
  background: ${theme.land};
`;

export namespace FilterStyles {
  export const FilterArea = styled.div(
    ({ theme }) => css`
      margin-bottom: 30px;
      ${makePanelCSS(theme)}
      // A blurred panel is its own stacking context. This keeps its open dropdowns above
      // the cards that follow it.
      position: relative;
      z-index: 1;

      // ADDING FILTER AREA
      .choicesArea {
        display: flex;
        align-items: center;
        min-height: 54px;
        padding: 0 12px 0 18px;

        .title {
          ${sectionLabelCSS}
          margin-right: 20px;
          color: ${theme.textMuted};
        }

        .filterBox {
          ${makeFilterBoxCSS(theme)}
        }

        .filterTypeIconHolder {
          ${makeFilterTypeIconHolderCSS(theme)}
        }

        .filterPlaceholderTexts {
          ${makeFilterPlaceholderTextsCSS(theme)}
        }

        .textFilter,
        .pairsFilter,
        .dropdownFilter {
          flex: 1;
          margin-right: 15px;
        }
        .textFilter {
          position: relative;
          input {
            font-size: 14px;
            padding-right: 30px;
            &::placeholder {
              ${makeFilterPlaceholderTextsCSS(theme)}
            }
          }
          svg {
            position: absolute;
            top: 10px;
            right: -2px;
            width: 18px;
            height: 18px;
            margin: 0 10px;
            * {
              stroke: ${theme.augustGrey};
            }
          }
        }
        .pairsFilter {
          ${makeFilterBoxCSS(theme)}
          padding: 0px 5px;

          .tagHolder {
            ${makeFilterTypeIconHolderCSS(theme)}
            padding: 0px 10px 0px 5px;
            margin-right: 0px;
          }

          .pairHolder {
            display: flex;
            padding: 0px 4px;
            gap: 4px;
            align-items: center;
            color: ${theme.augustGrey};

            input {
              border-radius: ${borderRadiusConstants.xs};
              min-height: unset;
              height: 26px;
              outline: none;
              box-shadow: none;
              font-size: 14px;

              &::placeholder {
                ${makeFilterPlaceholderTextsCSS(theme)}
              }
            }
          }

          .addButtonHolder {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 34px;
            width: 34px;

            button {
              svg {
                height: 21px;
                width: 21px;
                * {
                  fill: ${theme.augustGrey};
                }
              }
              border-radius: 50%;
              &:hover {
                background-color: ${theme.splashBlueLight5};
              }
              &:active {
                background-color: ${theme.marchGrey};
              }
            }
          }
        }
        .dropdownFilter {
          ${makeFilterBoxCSS(theme)}
          height: fit-content;
          .mantine-InputWrapper-root.mantine-Select-root {
            flex-grow: 1;
          }
          input {
            border: none;
            &:disabled {
              border-radius: 0px;
            }
            &::placeholder {
              ${makeFilterPlaceholderTextsCSS(theme)}
            }
            &:focus-visible {
              outline: 1px solid ${theme.primary};
              outline-offset: 1px;
            }
          }

          .gearHolder {
            ${makeFilterTypeIconHolderCSS(theme)}

            margin-right: 0;
          }

          .dropdownTrigger {
            ${makeFilterPlaceholderTextsCSS(theme)}
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex: 1;
            cursor: pointer;
            padding-left: 6px;
            border-radius: ${`0 ${borderRadiusConstants.small} ${borderRadiusConstants.small} 0`};
            height: 32px;

            svg {
              width: 14px;
              margin: 0 10px;

              * {
                stroke: currentColor;
              }
            }

            &[disabled] {
              background: ${theme.januaryGrey};
              color: ${theme.aprilGrey};
            }
          }
        }
      }
    `
  );

  //  FILTERS IN EFFECT
  export const AppliedFiltersArea = styled.div(
    ({ theme }) => css`
      display: flex;
      padding: 8px 12px 0 18px;
      border-top: 1px solid ${theme.panelBorder};
    `
  );

  export const ActiveFiltersGrid = styled.div`
    flex: 1;
    display: flex;
    flex-wrap: wrap;
  `;

  export const ActiveFilter = styled(PrimaryTrimmedSmallWhiteContainer)`
    display: inline-flex;
    align-items: center;
    font-size: 12px;
    line-height: 22px;
    height: 22px;
    margin: 0 8px 8px 0;
    font-size: 13px;
    padding-right: 2px;
  `;

  export const CloseFilterButton = styled.button(
    ({ theme }) => css`
      margin-left: 5px;
      border-radius: 50%;
      padding: 5px;
      svg {
        width: 8px;
        height: 8px;
        margin-left: 0px !important;
        * {
          stroke: ${theme.primary};
        }
      }
      &:hover {
        background: ${theme.splashBlueLight7};
        svg * {
          fill: ${theme.onStatus};
        }
      }
      &:active {
        background: ${theme.splashBlue};
      }
    `
  );

  export const ClearAllButton = styled.button(
    ({ theme }) => css`
      border: 1px solid ${theme.primary};
      color: ${theme.primary};
      background-color: ${theme.panel};
      display: inline-block;
      padding: 0 10px;
      border-radius: ${borderRadiusConstants.pill};

      display: inline-flex;
      align-items: center;
      font-size: 12px;
      line-height: 22px;
      height: 22px;
      margin: 0 8px 8px 0;
      font-size: 13px;

      background: ${theme.primary};
      color: ${theme.onStatus};
      margin: 0;

      svg {
        stroke: ${theme.onStatus};
      }
      &:hover {
        border-color: ${theme.primaryLight10};
        background: ${theme.primaryLight10};
      }
      &:active {
        border-color: ${theme.primaryLight20};
        background: ${theme.primaryLight20};
      }
      ${svgColorReplace(theme.onStatus)}
      svg {
        margin-left: 10px;
        width: 10px;
        height: 10px;
      }
    `
  );
}
