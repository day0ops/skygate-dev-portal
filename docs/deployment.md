# Deployment

The portal is a static UI served by a small stateless Go server. All portal data and sessions live in the kgateway Portal backend and the identity provider.

## Docker

The [Dockerfile](../Dockerfile) builds the UI with Node, then serves it from the Go server in [`projects/server`](../projects/server) on the distroless [`cgr.dev/chainguard/static`](https://images.chainguard.dev/directory/image/static/overview) base, with no shell or package manager in the final image.

```bash
docker build -t skygate-dev-portal:dev .
docker run --rm -p 4000:4000 -e VITE_COMPANY_NAME=Skygate skygate-dev-portal:dev
```

The server reads every `VITE_*` environment variable at container startup and injects them into `index.html`, which is what makes `VITE_COMPANY_NAME`, branding image URLs and login settings configurable per deployment without rebuilding. It listens on `PORT` (default `4000`). See [Configuration](configuration.md) for every variable.

## Deploying with kgateway

Follow kgateway's own [Get started with portal](https://docs.solo.io/kgateway/latest/portal/setup/) guide to stand up the Portal backend and routes, then point a `portal-frontend` Deployment at the image built above. In [`kgateway-field-kit`](https://github.com/day0ops/kgateway-field-kit), this is handled by `features/portal-frontend/index.js`. See that repo's `config/usecases/portal-api.yaml` for the exact wiring (image reference, hostname, Keycloak client).

To run the image outside a cluster instead, use the [PKCE flow](configuration.md#pkce-authorization-flow) and see kgateway's [Secure login guide](https://docs.solo.io/kgateway/latest/portal/frontend-setup/login/) for the gateway-side CORS and JWKS config it requires.

## CI

[`ci.yml`](../.github/workflows/ci.yml) lints and tests both halves (`projects/ui` via Yarn and Vitest, `projects/server` via `go test`) on every push and pull request, then builds and pushes the image to `australia-southeast1-docker.pkg.dev/field-engineering-apac/kasunt/skygate-dev-portal` on pushes to `main` and version tags, mirroring `day0ops/skygate`'s own CI.

> [!IMPORTANT]
> The push step needs the same `WIF_PROVIDER` and `WIF_SERVICE_ACCOUNT` repo secrets that `day0ops/skygate` has configured for GCP Workload Identity Federation.

[`e2e.yaml`](../.github/workflows/e2e.yaml) runs the Playwright E2E tests on every pull request.

## Releases

[`release.yml`](../.github/workflows/release.yml) is triggered manually with a `patch`, `minor` or `major` bump. It validates the UI and server, tags the next version, creates a GitHub release with generated notes, builds and pushes the image with that tag, and adds the image location to the release.

## E2E tests

End-to-end tests use [Playwright](https://playwright.dev/) against a mock Portal API server.

```bash
yarn --cwd projects/ui install
yarn --cwd mock-portal-api install
yarn --cwd e2e install
yarn --cwd e2e playwright install --with-deps chromium
yarn --cwd e2e test
```

> [!NOTE]
> The tests build the image from the `Dockerfile`, so Docker must be running.

The suite builds the image, starts it together with the mock Portal API (serving sample products on `http://localhost:31080`, see [`mock-portal-api/`](../mock-portal-api)), runs the tests, and tears both down. Results and failure screenshots land in `e2e/test-results/`.
