# Configuration

All Vite environment variables must start with `VITE_`. In the container image, the Go server reads them at startup and injects them into `index.html`, so branding and login settings can change per deployment without rebuilding. During local development they come from `projects/ui/.env.local`.

> [!IMPORTANT]
> Some variables are validated at startup (`VITE_API_PAGE_RELOAD`, `VITE_DEFAULT_APP_AUTH`, `VITE_SESSION_EXPIRED_BEHAVIOR`, `VITE_APPLIED_OIDC_AUTH_CODE_CONFIG`). An unreadable value renders a configuration-error page naming exactly what's wrong, rather than silently picking a default and appearing healthy.

## General

- `VITE_COMPANY_NAME` - company name shown on the home page, website title, and footer.
- `VITE_PORTAL_SERVER_URL` - URL for the Portal REST server (`portal-web-server`). Default `/v1`.
- `VITE_SWAGGER_CONFIG_URL` - optional path to a Swagger UI config file (JSON or YAML); see `projects/ui/public/swagger-config.yaml`.
- `VITE_AUDIENCE` - optional Auth0 audience parameter.
- `VITE_HOME_IMAGE_URL` / `VITE_BANNER_IMAGE_URL` / `VITE_LOGO_IMAGE_URL` - override the home image, the teams/apps/subscriptions/API page banner, and the upper-left logo respectively. Unset, they fall back to the world map and the Skygate wordmark baked into this fork.
- `VITE_CUSTOM_PAGES` - JSON array of Markdown/HTML custom nav pages, e.g. `'[{"title": "Example", "path": "/pages/example.md"}]'`; the path must be publicly accessible and end in `.md` or `.html`.
- `VITE_SWAGGER_PREFILL_API_KEY` / `VITE_SWAGGER_PREFILL_OAUTH` / `VITE_SWAGGER_PREFILL_BASIC` - prefill Swagger UI's auth form for API key/Bearer, OAuth2, or Basic schemes respectively. See the [Swagger UI OAuth2 docs](https://github.com/swagger-api/swagger-ui/blob/master/docs/usage/oauth2.md) for the OAuth shape.
- `VITE_DEFAULT_APP_AUTH` - comma-separated list of `OAUTH`, `API_KEY`, `API_KEY_CLIENT_ID` controlling which credential sections show on the App details page (`ALL` is the default and shows every section). `API_KEY_CLIENT_ID` needs Solo Enterprise for kgateway 2.4.0+. Hiding a section doesn't disable existing credentials of that type.
- `VITE_API_PAGE_RELOAD` - force a full reload when navigating to the API page; useful when it's gated behind an auth flow. Default `false`.
- `VITE_SESSION_EXPIRED_BEHAVIOR` - `anonymous` (default: re-issue requests without the session cookie, falling back to public content) or `prompt-login` (redirect to the IdP) when a session expires.

> [!TIP]
> The API details page toggles between Redoc (default) and Swagger UI. To change the default, edit `ApiSchemaDisplay.tsx`.

## PKCE authorization flow

Required when the authorization server uses PKCE (mandatory if this app runs outside the cluster). This is the flow used when `VITE_APPLIED_OIDC_AUTH_CODE_CONFIG` is unset or `"false"`.

> [!IMPORTANT]
> The browser talks to the IdP directly, so register these on the IdP client:
>
> - **Sign-in redirect URI**: `<portal-url>/callback`
> - **Post-logout redirect URI**: `<portal-url>/logout`

- `VITE_CLIENT_ID` - the OAuth client ID.
- `VITE_TOKEN_ENDPOINT` / `VITE_AUTH_ENDPOINT` / `VITE_LOGOUT_ENDPOINT` - from the IdP's `.well-known/openid-configuration` (`token_endpoint`, `authorization_endpoint`, `end_session_endpoint`).

## Gateway-hosted ("oidcAuthorizationCode") flow

Required if this app runs behind a gateway route using an `EnterpriseKgatewayTrafficPolicy` (`entExtAuth`) referencing an `AuthConfig` with an `oidcAuthorizationCode` config. The gateway's ext-auth service owns the session via a browser cookie instead. See kgateway's [Secure login guide](https://docs.solo.io/kgateway/latest/portal/frontend-setup/login/).

- `VITE_APPLIED_OIDC_AUTH_CODE_CONFIG` - `"true"`/`"1"` for this flow, `"false"`/`"0"`/unset for PKCE.
- `VITE_OIDC_AUTH_CODE_CONFIG_CALLBACK_PATH` / `VITE_OIDC_AUTH_CODE_CONFIG_LOGOUT_PATH` - the `callbackPath`/`logoutPath` values from the `AuthConfig`.

## Troubleshooting Keycloak

> [!TIP]
> In the Keycloak admin console, make sure the client has "Direct Access Grants" enabled and "Web Origins" set to allow this app's origin (`*` for local testing).
