import { css } from "@emotion/react";
import { SiteColors } from "../colors";
import { makeHighlightGlobalStyles } from "./highlight.style";
import { makeMantineGlobalStyles } from "./mantine-overrides.style";
import { normalizeGlobalStyles } from "./normalize.style";
import { makeSiteGlobalStyles } from "./site.style";

// Mantine's base styles and the stylesheets of the components in use, in the order of its
// full bundle. They come first, so every other stylesheet can override them. A newly used
// Mantine component needs its stylesheet (and those of the parts it builds on) added here.
import "@mantine/core/styles/baseline.css";
import "@mantine/core/styles/default-css-variables.css";
import "@mantine/core/styles/global.css";
import "@mantine/core/styles/ScrollArea.css";
import "@mantine/core/styles/UnstyledButton.css";
import "@mantine/core/styles/VisuallyHidden.css";
import "@mantine/core/styles/Paper.css";
import "@mantine/core/styles/Overlay.css";
import "@mantine/core/styles/Popover.css";
import "@mantine/core/styles/Loader.css";
import "@mantine/core/styles/CloseButton.css";
import "@mantine/core/styles/Group.css";
import "@mantine/core/styles/ModalBase.css";
import "@mantine/core/styles/Input.css";
import "@mantine/core/styles/Flex.css";
import "@mantine/core/styles/Alert.css";
import "@mantine/core/styles/Text.css";
import "@mantine/core/styles/Combobox.css";
import "@mantine/core/styles/Button.css";
import "@mantine/core/styles/Code.css";
import "@mantine/core/styles/Modal.css";
import "@mantine/core/styles/NumberInput.css";
import "@mantine/core/styles/Pagination.css";
import "@mantine/core/styles/Tooltip.css";
import "@mantine/core/styles/Tabs.css";
// Latin subsets only, in the weights the skygate dashboard uses.
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-600.css";
// prettier-ignore
import "./style-reset.css";
// prettier-ignore
// import "./graphiql.min.css";

/**
 * Every global style for the app, for Emotion's `Global`.
 * @param colors the active theme
 */
export const makeGlobalStyles = (colors: SiteColors) => css`
  ${makeMantineGlobalStyles(colors)}
  ${makeSiteGlobalStyles(colors)}
  ${makeHighlightGlobalStyles(colors)}
  ${normalizeGlobalStyles}
`;
