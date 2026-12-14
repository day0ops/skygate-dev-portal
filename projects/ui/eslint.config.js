import js from "@eslint/js";
import confusingBrowserGlobals from "confusing-browser-globals";
import importPlugin from "eslint-plugin-import";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import storybook from "eslint-plugin-storybook";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["dist", "storybook-static"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      jsxA11y.flatConfigs.recommended,
    ],
    plugins: { "react-hooks": reactHooks, react, import: importPlugin },
    // A fixed version: the plugin's "detect" calls an API that ESLint 10 removed.
    settings: { react: { version: "19" } },
    rules: {
      // The rules eslint-config-react-app enabled on top of the recommended sets.
      "array-callback-return": "warn",
      eqeqeq: ["warn", "smart"],
      "no-caller": "warn",
      "no-eval": "warn",
      "no-extend-native": "warn",
      "no-extra-bind": "warn",
      "no-extra-label": "warn",
      "no-implied-eval": "warn",
      "no-iterator": "warn",
      "no-label-var": "warn",
      "no-labels": ["warn", { allowLoop: true, allowSwitch: false }],
      "no-lone-blocks": "warn",
      "no-loop-func": "warn",
      "no-multi-str": "warn",
      "no-new-func": "warn",
      "no-new-wrappers": "warn",
      "no-object-constructor": "warn",
      "no-octal-escape": "warn",
      "no-restricted-globals": ["error", ...confusingBrowserGlobals],
      "no-script-url": "warn",
      "no-self-compare": "warn",
      "no-sequences": "warn",
      "no-template-curly-in-string": "warn",
      "no-throw-literal": "warn",
      "no-useless-computed-key": "warn",
      "no-useless-concat": "warn",
      "no-useless-rename": "warn",
      "@typescript-eslint/adjacent-overload-signatures": "error",
      "@typescript-eslint/consistent-type-assertions": "warn",
      "@typescript-eslint/no-empty-function": "error",
      "@typescript-eslint/no-inferrable-types": "error",
      "@typescript-eslint/no-redeclare": "warn",
      "@typescript-eslint/no-use-before-define": [
        "warn",
        { functions: false, classes: false, variables: false, typedefs: false },
      ],
      "@typescript-eslint/no-useless-constructor": "warn",
      "@typescript-eslint/no-unused-expressions": [
        "error",
        {
          allowShortCircuit: true,
          allowTernary: true,
          allowTaggedTemplates: true,
        },
      ],
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { args: "none", ignoreRestSiblings: true },
      ],
      "import/first": "error",
      "import/no-amd": "error",
      "import/no-anonymous-default-export": "warn",
      "import/no-webpack-loader-syntax": "error",
      "react/forbid-foreign-prop-types": ["warn", { allowInPropTypes: true }],
      "react/jsx-no-comment-textnodes": "warn",
      "react/jsx-no-duplicate-props": "warn",
      "react/jsx-no-target-blank": "warn",
      "react/jsx-no-undef": "error",
      "react/no-danger-with-children": "warn",
      "react/no-direct-mutation-state": "warn",
      "react/no-is-mounted": "warn",
      "react/no-typos": "error",
      "react/prop-types": "error",
      "react/require-render-return": "error",
      "react/style-prop-object": "warn",
      "react-hooks/rules-of-hooks": "error",

      // Project overrides.
      "prefer-const": "off",
      "no-extra-boolean-cast": "off",
      "no-console": "warn",
      "no-empty": ["error", { allowEmptyCatch: true }],
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/no-require-imports": "off",
      "@typescript-eslint/triple-slash-reference": "off",
      "@typescript-eslint/no-namespace": "off",
      // Module augmentation (emotion.d.ts) extends an interface without adding members.
      "@typescript-eslint/no-empty-object-type": [
        "error",
        { allowInterfaces: "with-single-extends" },
      ],
      // Existing markup breaks these two; fixing it is a behaviour change of its own.
      "jsx-a11y/label-has-associated-control": "off",
      "jsx-a11y/no-autofocus": "off",
    },
  },
  storybook.configs["flat/recommended"]
);
