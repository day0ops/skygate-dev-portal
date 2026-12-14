###############
#             #
# Build Stage #
#             #
###############

FROM node:26.15.0 AS build_stage

# Node 25+ images ship without Yarn and Corepack, so Corepack is installed to
# provide the Yarn pinned in projects/ui/package.json.
RUN npm install --global corepack@0.37.0 && corepack enable

WORKDIR /app/projects/ui
COPY ./projects/ui ./

# Raised timeout for slow QEMU emulation in multi-arch builds.
RUN yarn install --frozen-lockfile --network-timeout 600000
RUN yarn build

################
#              #
# Server Stage #
#              #
################

# A small static file server written in Go, with no dependencies.
FROM --platform=$BUILDPLATFORM golang:1.27.5-alpine AS server_stage
ARG TARGETOS TARGETARCH
WORKDIR /src
COPY ./projects/server/go.mod ./projects/server/*.go ./
RUN CGO_ENABLED=0 GOOS=$TARGETOS GOARCH=$TARGETARCH go build -trimpath -ldflags="-s -w" -o /server .

###############
#             #
# Serve Stage #
#             #
###############

# Distroless static base: no shell or package manager, just the server and the UI build.
FROM cgr.dev/chainguard/static:latest@sha256:9616212efb30553fb3426d2ce6dc82ff0c0199b209052683a76401331b654b80 AS serve_stage

WORKDIR /app
COPY --from=server_stage /server /app/server
COPY --from=build_stage /app/projects/ui/dist /app/public/dist

EXPOSE 4000

# Run as the same nonroot UID as before.
USER 65532
ENTRYPOINT ["/app/server"]
