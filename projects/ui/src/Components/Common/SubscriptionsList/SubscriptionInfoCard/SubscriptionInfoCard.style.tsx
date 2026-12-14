import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { mediaQueryWithScreenSize } from "../../../../Styles/breakpoints";
import { borderRadiusConstants } from "../../../../Styles/constants";
import { pillCSS } from "../../../../Styles/typography";
import {
  SubscriptionState,
  subscriptionStateMap,
} from "../SubscriptionsUtility";

export namespace SubscriptionInfoCardStyles {
  export const Card = styled.div<{
    subscriptionState: SubscriptionState;
    wide?: boolean;
  }>(
    ({ theme, subscriptionState, wide }) => css`
      ${!wide
        ? css`
            width: 428px;
            ${mediaQueryWithScreenSize.mediumAndSmaller} {
              width: 100%;
            }
          `
        : ""}
      border: 1px solid
        ${theme[subscriptionStateMap[subscriptionState].borderColor]};
      border-radius: ${borderRadiusConstants.standard};
      background-color: ${theme.panel};
    `
  );

  export const Content = styled.div(
    ({ theme }) => css`
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 20px 20px 15px 20px;
      border-top-right-radius: inherit;
      border-top-left-radius: inherit;
    `
  );

  export const Footer = styled.div(
    ({ theme }) => css`
      display: flex;
      padding: 6px 20px;
      background-color: ${theme.splashBlueLight7};
      color: ${theme.septemberGrey};
      border-bottom-right-radius: inherit;
      border-bottom-left-radius: inherit;
      font-size: 0.95rem;
      gap: 10px;
    `
  );

  export const SubscriptionCardBadge = styled.div<{
    subscriptionState: SubscriptionState;
  }>(
    ({ theme, subscriptionState }) => css`
      ${pillCSS}
      color: ${theme[subscriptionStateMap[subscriptionState].accentColor]};
    `
  );
}
