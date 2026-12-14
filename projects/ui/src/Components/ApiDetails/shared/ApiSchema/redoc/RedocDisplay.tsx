import { Global, useTheme } from "@emotion/react";
import { useParams } from "react-router";
import { RedocStandalone } from "redoc";
import { ApiVersionSchema } from "../../../../../Apis/api-types";
import { RedocDisplayContainer, makeRedocTokens } from "./RedocDisplay.style";

/**
 * Renders an OpenAPI document with Redoc.
 * @param apiVersionSpec the parsed document, or undefined while it loads
 */
export function RedocDisplay({
  apiVersionSpec,
}: {
  apiVersionSpec: ApiVersionSchema | undefined;
}) {
  const { id } = useParams();
  const theme = useTheme();
  return (
    <RedocDisplayContainer aria-label="Schema Display">
      <Global styles={makeRedocTokens(theme)} />
      <RedocStandalone
        spec={apiVersionSpec}
        // Redoc routes through the app's router and puts the open section in the URL
        // below this path. The "/apis/:id/*" route keeps this page mounted for them.
        basePath={`/apis/${id}`}
        options={{
          // Redoc otherwise reports usage to Redocly from every visitor's browser.
          disableTelemetry: true,
          // Hides the per-page "Copy" and "Open in ChatGPT / Claude" actions.
          navigation: { actions: { hide: true } },
        }}
      />
    </RedocDisplayContainer>
  );
}
