<div align="center">

# skygate-dev-portal

*The developer portal for [skygate](https://github.com/day0ops/skygate): browse its published APIs, log in, and self-service API keys and OAuth clients against a real kgateway Developer Portal backend.*

[![ci](https://github.com/day0ops/skygate-dev-portal/actions/workflows/ci.yml/badge.svg)](https://github.com/day0ops/skygate-dev-portal/actions/workflows/ci.yml)
[![release](https://img.shields.io/github/v/release/day0ops/skygate-dev-portal)](https://github.com/day0ops/skygate-dev-portal/releases)
[![go version](https://img.shields.io/github/go-mod/go-version/day0ops/skygate-dev-portal?filename=projects%2Fserver%2Fgo.mod)](projects/server/go.mod)
[![license](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

</div>

## What is it

skygate-dev-portal is the Developer Portal frontend for skygate, Solo's flight-ops demo. It talks to a [kgateway](https://kgateway.dev/) Developer Portal backend, so a developer can explore skygate's REST and gRPC-transcoded APIs, subscribe to them, and manage their own credentials.

It shares its design language with the skygate mission control dashboard, so the two read as one product, in light and dark themes. It is deployed as part of [`kgateway-field-kit`](https://github.com/day0ops/kgateway-field-kit)'s `portal-api` use case, which also publishes skygate's APIs as Portal `ApiProduct`s and wires up the Keycloak client this app logs in against.

> [!NOTE]
> This is a branded fork of Solo's [`dev-portal-starter`](https://github.com/solo-io/dev-portal-starter). The portal features come from upstream; this fork adds the skygate theme, branding and runtime configuration server.

![Home page, dark mode](images/homepage-dark.png)
![Home page, light mode](images/homepage-light.png)
![API details, light mode](images/api-details-light.png)
![API details, dark mode](images/api-details-dark.png)

## Components

| Path | Purpose |
|---|---|
| `projects/ui/` | Portal UI: React, TypeScript and Vite, with Storybook stories and Vitest tests. |
| `projects/ui/src/Styles/colors.ts` | Single color source for both themes, mirroring the dashboard's tokens. |
| `projects/ui/scripts/` | Generator for the pre-rendered banner world map (`src/Assets/hero-map.svg`). |
| `projects/server/` | Small Go server that serves the built UI and injects `VITE_*` environment variables into `index.html` at startup. |
| `mock-portal-api/` | Mock Portal REST API with sample products, used by the E2E tests. |
| `e2e/` | Playwright end-to-end tests run against the container image and the mock API. |
| `Dockerfile` | Builds the UI with Node and ships it with the Go server on a distroless base. |

## Getting started

### Prerequisites

- [Node](https://nodejs.org/) at the version in `.nvmrc`, with [Yarn](https://yarnpkg.com/) through Corepack
- [Go](https://go.dev/dl/) 1.27 or later to build or test `projects/server`
- [Docker](https://docs.docker.com/get-docker/) to build the image and run the E2E tests
- A kgateway Portal backend and an OIDC provider (for example Keycloak) to log in against

> [!TIP]
> Node 26 no longer bundles Corepack. Install it once with `npm install --global corepack && corepack enable`, and it picks the Yarn version each package pins (classic for `projects/ui`, Yarn 4 for `e2e`).

### Run locally

Create a `.env.local` file in `projects/ui` (git-ignored) pointing at your Portal backend and OIDC provider:

```bash
VITE_PORTAL_SERVER_URL="/v1"
VITE_CLIENT_ID="your-client-id"
VITE_TOKEN_ENDPOINT="your-token-endpoint"
VITE_AUTH_ENDPOINT="your-auth-endpoint"
VITE_LOGOUT_ENDPOINT="your-logout-endpoint"
```

<details><summary>Sample values for Keycloak</summary>

```bash
VITE_PORTAL_SERVER_URL="/v1"
VITE_CLIENT_ID="your-client-id"   # the client registered in the Auth Server
VITE_TOKEN_ENDPOINT="https://${KEYCLOAK_URL}/realms/master/protocol/openid-connect/token"
VITE_AUTH_ENDPOINT="https://${KEYCLOAK_URL}/realms/master/protocol/openid-connect/auth"
VITE_LOGOUT_ENDPOINT="https://${KEYCLOAK_URL}/realms/master/protocol/openid-connect/logout"
```

</details>

> [!IMPORTANT]
> Register `http://localhost:4000/callback` as a sign-in redirect URI and `http://localhost:4000/logout` as a post-logout redirect URI on the IdP client, or login will fail.

Then start the dev server:

```bash
make run-ui
```

Open http://localhost:4000 for the portal.

> [!TIP]
> No backend handy? Run `make run-storybook` and open http://localhost:6006. API responses are mocked with `react-magnetic-di` and `@faker-js/faker`.

### Build and test

| Command | What it does |
|---|---|
| `make build-ui` | Builds the UI into `projects/ui/dist`. |
| `make lint-ui-code` | Type-checks and lints the UI with zero warnings allowed. |
| `make test-ui` | Runs the UI unit tests. |
| `make run-storybook` | Serves Storybook on port 6006. |
| `yarn --cwd projects/ui generate:hero-map` | Regenerates the banner map after changing its airports or routes. |
| `make test-server` | Runs the server tests. |
| `docker build -t skygate-dev-portal:dev .` | Builds the container image. |
| `yarn --cwd e2e test` | Runs the Playwright E2E tests. See [Deployment](docs/deployment.md#e2e-tests) for setup. |

### Configuration

The most common settings are below. See [Configuration](docs/configuration.md) for the full list and both login flows.

> [!NOTE]
> All variables must start with `VITE_`. The container reads them at startup rather than at build time, so one image can be configured per deployment without rebuilding.

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `4000` | HTTP port of the Go server in the container. |
| `VITE_PORTAL_SERVER_URL` | `/v1` | URL of the Portal REST server (`portal-web-server`). |
| `VITE_COMPANY_NAME` | `Example Company` | Company name shown on the home page, website title and footer. |
| `VITE_CLIENT_ID` | | OAuth client ID for the PKCE login flow. |
| `VITE_APPLIED_OIDC_AUTH_CODE_CONFIG` | `false` | `true` when the gateway's ext-auth owns the session instead of PKCE. |
| `VITE_DEFAULT_APP_AUTH` | `ALL` | Which credential sections show on the App details page. |
| `VITE_SESSION_EXPIRED_BEHAVIOR` | `anonymous` | `anonymous` or `prompt-login` when a session expires. |

## Documentation

- [Configuration](docs/configuration.md): every environment variable, the PKCE and gateway-hosted login flows, and Keycloak troubleshooting.
- [Theme](docs/theme.md): shared design tokens with the skygate dashboard, light and dark themes, contrast rules and the banner map.
- [Deployment](docs/deployment.md): container image, deploying with kgateway, CI, releases and E2E tests.

## License

Apache License 2.0. See [LICENSE](LICENSE).
