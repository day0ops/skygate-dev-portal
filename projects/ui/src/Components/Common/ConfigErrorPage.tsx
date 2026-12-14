import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { getInitialColorScheme } from "../../Context/ColorSchemeContext";
import { SiteTheme, getTheme } from "../../Styles";
import { makePanelCSS } from "../../Styles/panel";
import { fontFamilies } from "../../Styles/typography";

/**
 * Shown in place of the whole portal when an environment variable is set to a
 * value the app cannot interpret (see `configErrors` in
 * `user_variables.ts`).
 *
 * Deliberately standalone: it renders before the app's providers, so it takes
 * no theme provider, no router and no data. Whatever is misconfigured, this screen still
 * appears, and it addresses the operator who set the variable rather than the
 * end user who cannot act on it.
 */
const Container = styled.div<{ palette: SiteTheme }>(
  ({ palette }) => css`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 20px;
    background: ${palette.background};
    color: ${palette.defaultText};
    font-family: ${fontFamilies.ui};
    line-height: 1.5;

    .details {
      ${makePanelCSS(palette)}
      max-width: 700px;
      padding: 30px 36px;
    }

    h1 {
      margin: 0 0 12px;
      font-size: 24px;
      font-weight: 600;
      letter-spacing: -0.01em;
    }

    p {
      margin: 12px 0;
      color: ${palette.textMuted};
    }

    ul {
      margin: 16px 0;
      padding-left: 20px;
    }

    li {
      margin-bottom: 8px;
      color: ${palette.textCancelled};
      font-family: ${fontFamilies.mono};
      font-size: 13px;
    }
  `
);

export function ConfigErrorPage({ errors }: { errors: string[] }) {
  // No theme provider is mounted yet, so this reads the scheme index.html already applied.
  const palette = getTheme(getInitialColorScheme());
  return (
    <Container palette={palette}>
      <div className="details">
        <h1>Portal configuration error</h1>
        <p>
          The portal did not start because it was given a value it cannot
          interpret:
        </p>
        <ul>
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
        <p>
          Correct the environment variables on the portal frontend deployment,
          then restart it.
        </p>
      </div>
    </Container>
  );
}
