import { MantineLoaderComponent } from "@mantine/core";
import { HTMLAttributes } from "react";

/**
 * The site's spinner: a faint full ring with a bright quarter arc circling it.
 * Registered as Mantine's default loader, which supplies the size and color variables.
 */
export const RingLoader: MantineLoaderComponent = ({
  style,
  ...others
}: HTMLAttributes<SVGSVGElement>) => (
  <svg
    viewBox="0 0 38 38"
    xmlns="http://www.w3.org/2000/svg"
    stroke="var(--loader-color)"
    style={{
      width: "var(--loader-size)",
      height: "var(--loader-size)",
      ...style,
    }}
    {...others}
  >
    <g fill="none" fillRule="evenodd">
      <g transform="translate(2.5 2.5)" strokeWidth="5">
        <circle strokeOpacity=".5" cx="16" cy="16" r="16" />
        <path d="M32 16c0-9.94-8.06-16-16-16">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 16 16"
            to="360 16 16"
            dur="1s"
            repeatCount="indefinite"
          />
        </path>
      </g>
    </g>
  </svg>
);
