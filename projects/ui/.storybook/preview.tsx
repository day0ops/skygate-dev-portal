import { Global, ThemeProvider } from "@emotion/react";
import { MantineProvider } from "@mantine/core";
import type { Preview } from "@storybook/react-vite";
import React from "react";
import { ToasterWithOptions } from "../src/Components/Common/ToasterWithOptions";
import { getTheme, makeGlobalStyles } from "../src/Styles";
import { makeMantineThemeOverride } from "../src/Styles/global-styles/mantine-theme";

const theme = getTheme("light");

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={theme}>
        <Global styles={makeGlobalStyles(theme)} />
        <MantineProvider
          forceColorScheme="light"
          theme={makeMantineThemeOverride(theme, "light")}
        >
          <ToasterWithOptions />
          <Story />
        </MantineProvider>
      </ThemeProvider>
    ),
  ],
};

export default preview;
