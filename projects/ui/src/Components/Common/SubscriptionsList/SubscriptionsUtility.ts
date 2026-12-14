import { Subscription } from "../../../Apis/api-types";
import { SiteColors } from "../../../Styles/colors";

export enum SubscriptionState {
  PENDING,
  APPROVED,
  REJECTED,
}
// Colors are theme keys, resolved against the active theme where they are rendered.
// They follow the dashboard's flight statuses: holding, landed and cancelled.
export const subscriptionStateMap: Record<
  SubscriptionState,
  {
    subscriptionState: SubscriptionState;
    label: string;
    accentColor: keyof SiteColors;
    borderColor: keyof SiteColors;
  }
> = {
  [SubscriptionState.PENDING]: {
    subscriptionState: SubscriptionState.PENDING,
    label: "PENDING",
    accentColor: "textAmber",
    borderColor: "panelBorder",
  },
  [SubscriptionState.APPROVED]: {
    subscriptionState: SubscriptionState.APPROVED,
    label: "APPROVED",
    accentColor: "textLanded",
    borderColor: "panelBorder",
  },
  [SubscriptionState.REJECTED]: {
    subscriptionState: SubscriptionState.REJECTED,
    label: "REJECTED",
    accentColor: "textCancelled",
    borderColor: "statusCancelled",
  },
};

export const GetSubscriptionState = (subscription: Subscription) => {
  if (!!subscription.approved) {
    return SubscriptionState.APPROVED;
  }
  if (!!subscription.rejected) {
    return SubscriptionState.REJECTED;
  }
  // Deleted subscriptions aren't returned from the API.
  return SubscriptionState.PENDING;
};
