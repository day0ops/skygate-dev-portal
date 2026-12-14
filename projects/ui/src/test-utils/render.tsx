import { MantineProvider } from "@mantine/core";
import { RenderOptions, render as rtlRender } from "@testing-library/react";
import { ReactNode } from "react";

/**
 * Testing Library's `render` inside a `MantineProvider`, which Mantine components need.
 * @param ui the element under test
 * @param options passed through to Testing Library
 * @returns Testing Library's render result
 */
export const render = (ui: ReactNode, options?: RenderOptions) =>
  rtlRender(ui, { wrapper: MantineProvider, ...options });
