import { css } from "@emotion/react";
import { SiteColors } from "../colors";

/** A highlight.js theme built from the status palette, so code blocks follow the site theme. */
export const makeHighlightGlobalStyles = (colors: SiteColors) => css`
  .hljs {
    color: ${colors.defaultText};
    background: ${colors.graticule};
  }
  .hljs-subst,
  .hljs-bullet,
  .hljs-code {
    color: ${colors.defaultText};
  }
  .hljs-comment {
    color: ${colors.textMuted};
  }
  .hljs-keyword,
  .hljs-selector-tag,
  .hljs-selector-class,
  .hljs-selector-pseudo,
  .hljs-meta,
  .hljs-doctag,
  .hljs-section,
  .hljs-attr {
    color: ${colors.textAirborne};
  }
  .hljs-attribute,
  .hljs-name,
  .hljs-type,
  .hljs-number,
  .hljs-selector-id,
  .hljs-quote,
  .hljs-template-tag,
  .hljs-built_in,
  .hljs-title,
  .hljs-literal {
    color: ${colors.textAmber};
  }
  .hljs-string,
  .hljs-regexp,
  .hljs-symbol,
  .hljs-variable,
  .hljs-template-variable,
  .hljs-link,
  .hljs-selector-attr,
  .hljs-addition {
    color: ${colors.textLanded};
  }
  .hljs-deletion {
    color: ${colors.textCancelled};
  }
  .hljs-emphasis {
    font-style: italic;
  }
  .hljs-strong {
    font-weight: bold;
  }
`;
