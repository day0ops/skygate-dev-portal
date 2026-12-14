import babel from "@rolldown/plugin-babel";
import react from "@vitejs/plugin-react";
import eslint from "vite-plugin-eslint2";
import { Plugin } from "vite";
import svgr from "vite-plugin-svgr";
// "vitest/config" re-exports Vite's defineConfig with the `test` block typed.
import { defineConfig } from "vitest/config";

const REDOC_CDN = "https://cdn.redoc.ly/redoc/";

/**
 * Redoc's "API docs by Redocly" badge loads its logo from Redocly's CDN, with no option
 * to turn that off. This points the bundle at the copies in public/redoc/ instead, so
 * the Redoc view makes no third-party request. The build fails if Redoc stops
 * referencing the CDN, so the rewrite cannot go stale unnoticed.
 */
const serveRedocLogosLocally = (): Plugin => ({
  name: "serve-redoc-logos-locally",
  transform(code, id) {
    if (!/node_modules\/redoc\/bundles\/redoc\.js/.test(id)) {
      return null;
    }
    if (!code.includes(REDOC_CDN)) {
      this.error(
        `redoc no longer references ${REDOC_CDN}. Check where its badge logos come from and update this plugin and public/redoc/.`
      );
    }
    return { code: code.replaceAll(REDOC_CDN, "/redoc/"), map: null };
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    serveRedocLogosLocally(),
    react(),
    // Rewrites di() calls so tests and stories can inject dependencies, and
    // strips them from production builds.
    babel({ plugins: ["react-magnetic-di/babel-plugin"] }),
    // Lints in dev and in builds. The plugin stays off under Vitest by default.
    eslint({ build: true, cacheLocation: "node_modules/.cache/eslint/" }),
    svgr({
      // - The named ReactComponent export comes from vite-plugin-svgr.
      //   See this comment for the config: https://github.com/nrwl/nx/issues/19282#issuecomment-1877617377
      // - Any other svg imports (not matching "*.svg?react") use the default Vite
      //   static file import: https://vitejs.dev/guide/assets#importing-asset-as-url
      // - For SVGR options, see: https://react-svgr.com/docs/options/
      svgrOptions: {
        exportType: "named",
        ref: false,
        // Svgo is used to optimize SVG code before transforming it into a component.
        // We run this manually, using `yarn svgo`, after adding SVG assets.
        svgo: false,
        titleProp: true,
        icon: false,
      },
      // Specifies the files in the build the plugin should include.
      include: "**/*.svg?react",
    }),
  ],
  build: {
    // This can be enabled for Google Lighthouse testing, but should be set
    // to false for actual builds since it adds a lot to the build size.
    sourcemap: false,
  },
  test: {
    // Unit tests exercise browser-facing modules (window, sessionStorage, ...).
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/setupTests.ts"],
  },
});
