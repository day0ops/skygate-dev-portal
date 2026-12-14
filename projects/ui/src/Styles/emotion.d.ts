import "@emotion/react";
import { SiteTheme } from "./index";

// Add colors to emotionjs styled element Theme - https://emotion.sh/docs/typescript#define-a-theme
declare module "@emotion/react" {
  export interface Theme extends SiteTheme {}
}
