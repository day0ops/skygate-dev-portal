import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { contentWidth } from "../../../../../Styles/ContentWidthHelpers";
import { borderRadiusConstants } from "../../../../../Styles/constants";
import { makePanelCSS } from "../../../../../Styles/panel";
import {
  monoFontCSS,
  pillCSS,
  sectionLabelCSS,
} from "../../../../../Styles/typography";
import { makeStyledButtonCSS } from "../../../gloo-gateway-components/SchemaTab/ApiSchemaDisplay.style";
import { makeMethodColorCSS } from "../methodColors.style";

// Swagger UI draws its copy icon as a background image, so the color is part of the URL.
const copyIcon = (color: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="15"><path fill="${color}" fill-rule="evenodd" d="M4 12h4v1H4zm5-6H4v1h5zm2 3V7l-3 3 3 3v-2h5V9zM6.5 8H4v1h2.5zM4 11h2.5v-1H4zm9 1h1v2c-.02.28-.11.52-.3.7s-.42.28-.7.3H3c-.55 0-1-.45-1-1V3c0-.55.45-1 1-1h3c0-1.11.89-2 2-2s2 .89 2 2h3c.55 0 1 .45 1 1v5h-1V5H3v9h10zM4 4h8c0-.55-.45-1-1-1h-1c-.55 0-1-.45-1-1s-.45-1-1-1-1 .45-1 1-.45 1-1 1H5c-.55 0-1 .45-1 1"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 50% no-repeat`;
};

/*
*   EXPLANATION OF div[id^="display-swagger"]
      First, WHAT IS IT?  Our SwaggerDisplay component relies on
      this ID to both connect and update the component. This is the 
      prefix we provide, where the suffix is based on the schema
      being displayed.


      Second, WHY? Swagger does not currently offer a way to modify 
      their css. Importing their styling means competing 
      specificity, and this makes it easier to do that.

      Alternatives might include seemingly arbitrary swagger classes 
      to bump specifity or throwing !important on to everything.
*/

export const SwaggerDisplayContainer = styled.div(
  ({ theme }) => css`
    display: contents;
    * {
      // Reset the text color
      color: unset;
    }
    div[id^="display-swagger"] {
      ${makePanelCSS(theme)}
      width: 100%;
      margin-bottom: 40px;
      padding-bottom: 20px;

      .swagger-ui {
        color: ${theme.defaultText};

        .wrapper {
          max-width: ${contentWidth.wide};

          &.information-container {
            background: transparent;
            padding: 10px 20px;

            .info {
              margin: 15px 0;
            }
          }
        }

        .info .title {
          font-size: 28px;
          font-weight: 600;

          // The API version and OpenAPI version stamps beside the title.
          small {
            ${pillCSS}
            top: -6px;
            margin-left: 8px;
            color: ${theme.textMuted};
            &.version-stamp {
              color: ${theme.primary};
            }
            pre {
              padding: 0;
              color: inherit;
              font-size: inherit;
              font-weight: inherit;
            }
          }
        }

        // The "Servers" dropdown block above the operation list.
        .scheme-container {
          background: transparent;
          box-shadow: none;
          border-top: 1px solid ${theme.panelBorder};
          border-bottom: 1px solid ${theme.panelBorder};

          .servers-title,
          .schemes-title {
            ${sectionLabelCSS}
            color: ${theme.textMuted};
          }
        }

        select {
          ${monoFontCSS}
          background-color: ${theme.land};
          border: 1px solid ${theme.coast};
          border-radius: ${borderRadiusConstants.small};
          box-shadow: none;
          color: ${theme.defaultText};
          font-size: 13px;
          font-weight: 400;
        }

        // Plain, unclassed text inputs: "Try it out" parameter fields and the
        // "Authorize" dialog's value field.
        input[type="text"],
        input[type="number"],
        input[type="password"],
        textarea {
          background: ${theme.land};
          border: 1px solid ${theme.coast};
          border-radius: ${borderRadiusConstants.small};
          color: ${theme.defaultText};
        }

        // The "Available authorizations" dialog, opened from the "Authorize" button.
        .dialog-ux .modal-ux {
          background: ${theme.surface};
          border: 1px solid ${theme.panelBorder};
          border-radius: ${borderRadiusConstants.standard};
          box-shadow: none;

          .modal-ux-header {
            border-bottom-color: ${theme.panelBorder};
          }

          h3,
          h4,
          label,
          code,
          p {
            color: ${theme.defaultText};
          }
        }

        .btn {
          ${makeStyledButtonCSS(theme)}
          height: 26px;
          line-height: 26px;
          box-shadow: none;

          span {
            padding: 0;
          }

          svg {
            display: inline-block;
            width: 14px;
            height: 14px;
            margin-left: 4px;

            * {
              fill: ${theme.onStatus};
            }
          }

          &.cancel {
            background-color: transparent;
            border-color: ${theme.statusCancelled};
            color: ${theme.textCancelled};
          }
        }

        // Swagger UI hardcodes a navy grey on these, which the color reset above
        // cannot outrank.
        .info .title,
        .info li,
        .info p,
        .info table,
        .opblock-tag,
        .opblock-summary-description,
        .opblock-section-header h4,
        .opblock-title_normal,
        .opblock-description-wrapper p,
        .responses-inner h4,
        .responses-inner h5,
        .response-col_status,
        .response-col_links,
        .tab li,
        table thead tr td,
        table thead tr th,
        table.model tr,
        .model,
        .model-title,
        section.models h4,
        section.models h5 {
          color: ${theme.defaultText};
        }
        .parameter__type,
        .parameter__in,
        .prop-format,
        .opblock-summary-description {
          color: ${theme.textMuted};
        }
        .opblock-summary-path,
        .opblock-summary-path__deprecated,
        .parameter__name,
        .parameter__type,
        .prop-type,
        .model,
        .model-title {
          ${monoFontCSS}
        }
        .model-title {
          font-weight: 600;
        }
        .opblock-summary-path {
          color: ${theme.defaultText};
          font-size: 14px;
          font-weight: 600;
        }
        .prop-type {
          color: ${theme.textAirborne};
        }
        table thead tr td,
        table thead tr th,
        .col_header {
          ${sectionLabelCSS}
          color: ${theme.textMuted};
          border-bottom-color: ${theme.panelBorder};
        }

        .opblock-tag {
          border-bottom-color: ${theme.panelBorder};
          font-size: 18px;
          font-weight: 600;
        }
        svg.arrow,
        button svg path[fill="currentColor"],
        .expand-operation svg,
        .model-toggle:after,
        button svg {
          fill: ${theme.muted};
        }

        // The "Parameters" and "Responses" section header bands.
        .opblock-section-header {
          background: transparent;
          box-shadow: none;
          border-bottom: 1px solid ${theme.panelBorder};
        }

        // The request/response "Content-Type" dropdown.
        .content-type {
          background: ${theme.land};
          color: ${theme.defaultText};
        }

        // Code samples and response bodies.
        .highlight-code > .microlight,
        .microlight,
        pre.example,
        .opblock-body pre {
          background: ${theme.graticule} !important;
          border: 1px solid ${theme.panelBorder};
          border-radius: ${borderRadiusConstants.small};
          color: ${theme.defaultText} !important;
          font-size: 12px;
          span {
            color: inherit !important;
          }
        }

        .parameter__name.required span,
        .parameter__name.required:after {
          font-size: 12px;
          color: ${theme.textCancelled} !important;
        }
        .parameter__name.required:after {
          top: -3px;
          padding: 0 0 0 2px;
        }

        .opblock {
          ${makeMethodColorCSS(theme, "opblock-", "--method-color")}
          background-color: transparent;
          border: 1px solid ${theme.panelBorder};
          border-radius: ${borderRadiusConstants.small};
          box-shadow: none;

          &.is-open {
            border-color: var(--method-color);
            .opblock-summary {
              border-bottom: 1px solid ${theme.panelBorder};
            }
          }

          .opblock-summary {
            border-color: transparent;

            .opblock-summary-method {
              ${pillCSS}
              color: var(--method-color);
              margin: 0 4px 0 6px;
              padding: 0;
              width: 58px;
              min-width: 58px;
              height: 20px;
              text-shadow: none;
            }
          }
          .opblock-body .tab-header .tab-item.active h4 span:after {
            background-color: var(--method-color);
          }

          &.opblock-deprecated {
            opacity: 0.7;
            background-color: transparent;
          }
        }

        // Makes it clearer when something in an operation row is a button.
        .opblock-summary {
          padding: 3px 0px;
          > button {
            padding: 5px;
          }
          // Shows the focus ring for keyboard navigation only, not after a click.
          button:focus {
            outline: none;
          }
          button:focus-visible {
            outline: 2px solid ${theme.primary};
            outline-offset: -2px;
            border-radius: ${borderRadiusConstants.small};
          }
          .copy-to-clipboard {
            background: transparent;
            button {
              background: ${copyIcon(theme.muted)};
            }
          }
        }

        section.models {
          border: 1px solid ${theme.panelBorder};
          border-radius: ${borderRadiusConstants.small};
          &.is-open h4 {
            border-bottom-color: ${theme.panelBorder};
          }
          .model-container {
            background: ${theme.graticule};
            border-radius: ${borderRadiusConstants.xs};
            &:hover {
              background: ${theme.splashBlueLight5};
            }
          }
        }
      }

      //
      // Fixes some of the layout in the Models section.
      // width: 100% makes the expand buttons easier to find.
      //
      section.models {
        position: relative;
        .model-container > .model-box {
          padding: 5px;
        }
        .model-box {
          background: transparent;
          > button > .model-toggle.collapsed {
            position: absolute;
            top: 30px;
            right: 15px;
            margin-top: -10px;
          }
          width: 100%;
          button.model-box-control {
            width: 100%;
          }
          .model-toggle {
            float: right;
            margin-top: -2px;
          }
        }
      }
    }
  `
);
