import {
  ButtonProps,
  DefaultMantineColor,
  ElementProps,
  Button as MantineButton,
  Text,
  TextProps,
} from "@mantine/core";
import { MouseEventHandler } from "react";
import { borderRadiusConstants } from "../../Styles/constants";

// `text` is the text on a filled button and `unfilledText` the text of every other variant.
// The shade indexes follow buttonShades in mantine-theme.ts.
const colorMap: {
  [key: string]: {
    button: DefaultMantineColor;
    lightButton?: DefaultMantineColor;
    text: DefaultMantineColor;
    unfilledText: DefaultMantineColor;
  };
} = {
  success: {
    button: "green",
    text: "green.0",
    unfilledText: "green.9",
  },
  primary: {
    button: "accent.6",
    text: "accent.0",
    unfilledText: "accent.9",
  },
  secondary: {
    button: "gray.4",
    text: "gray.9",
    unfilledText: "gray.9",
  },
  warning: {
    button: "yellow.6",
    text: "yellow.0",
    unfilledText: "yellow.9",
  },
  danger: {
    lightButton: "red.4",
    button: "red.6",
    text: "red.0",
    unfilledText: "red.9",
  },
};

export type ButtonVariant = "outline" | "subtle" | "light" | "filled";

export function Button(
  props: {
    color?: "primary" | "success" | "warning" | "danger" | "secondary";
    variant?: ButtonVariant;
    tabIndex?: number;
    onClick?: MouseEventHandler<HTMLButtonElement>;
    /**
     * `isText` defaults to true, and can be set to false to render the contents directly under the button.
     * This can be used when rendering a single SVG inside the button.
     */
    isText?: boolean;
    title?: string;
  } & ButtonProps &
    ElementProps<"button", keyof ButtonProps>
) {
  // Default to a primary, filled button. Status-colored actions default to an outline, so
  // the one filled color on a page stays the primary action, as on the dashboard.
  const color = props.color ?? "primary";
  const isStatusColor =
    color === "success" || color === "warning" || color === "danger";
  const variant = props.variant ?? (isStatusColor ? "outline" : "filled");
  const isText = props.isText ?? true;

  const colorInfo = colorMap[color];

  //
  // Text
  //
  const textColor =
    variant === "filled" ? colorInfo.text : colorInfo.unfilledText;
  const textProps: TextProps = {
    ...(props.size ? { size: props.size } : { fw: 600, fz: "12px" }),
    // Disabled buttons take their text color from the global disabled style.
    c: props.disabled ? undefined : textColor,
  };

  //
  // Button
  //
  let buttonColor = colorInfo.button;
  if (variant === "light") {
    if (!!colorInfo.lightButton) {
      buttonColor = colorInfo.lightButton;
    } else {
      buttonColor = colorInfo.text;
    }
  }
  const buttonProps: ButtonProps = {
    radius: borderRadiusConstants.small,
    ...props,
    variant,
    color: buttonColor,
  };

  //
  // Render
  //
  return (
    <MantineButton tabIndex={props.tabIndex} {...buttonProps}>
      {!!isText ? (
        <Text {...textProps}>{props.children}</Text>
      ) : (
        <>{props.children}</>
      )}
    </MantineButton>
  );
}
