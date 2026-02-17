import { fixupPluginRules } from "@eslint/compat";
import tseslint from "@typescript-eslint/eslint-plugin";
import tsparser from "@typescript-eslint/parser";
import jsxA11yPlugin from "eslint-plugin-jsx-a11y";
import prettierPlugin from "eslint-plugin-prettier";
import reactPlugin from "eslint-plugin-react";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import globals from "globals";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default [
  {
    ignores: [".expo/**", "node_modules/**", "dist/**", "build/**", "*.config.{js,ts,mjs}", "public/**"],
  },
  // 공통 설정
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parser: tsparser,
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
        project: "./tsconfig.json",
        warnOnUnsupportedTypeScriptVersion: false,
      },
    },
    plugins: {
      "@typescript-eslint": fixupPluginRules(tseslint),
      react: fixupPluginRules(reactPlugin),
      "react-hooks": fixupPluginRules(reactHooksPlugin),
      "jsx-a11y": fixupPluginRules(jsxA11yPlugin),
      prettier: fixupPluginRules(prettierPlugin),
    },
    settings: {
      react: {
        version: "detect",
      },
    },
    rules: {
      // TypeScript 규칙
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "error",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-non-null-assertion": "off",
      "@typescript-eslint/dot-notation": "off",
      "@typescript-eslint/no-unused-expressions": "off",
      "@typescript-eslint/no-use-before-define": "off",
      "@typescript-eslint/no-var-requires": "off",
      "@typescript-eslint/camelcase": "off",
      // React 규칙
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",
      "react/require-default-props": "off",
      "react/display-name": "off",
      "react/no-children-prop": "off",
      "react/jsx-filename-extension": [
        "warn",
        {
          extensions: [".ts", ".tsx"],
        },
      ],
      "react/button-has-type": "off",
      "react/jsx-curly-brace-presence": "off",
      "react/jsx-no-useless-fragment": "off",
      "react/jsx-props-no-spreading": "off",
      "react/no-array-index-key": "off",
      "react/function-component-definition": "off",
      "react/no-unused-prop-types": "off",
      "react/no-unstable-nested-components": "off",
      // React Hooks 규칙
      "react-hooks/exhaustive-deps": "off",
      "react-hooks/rules-of-hooks": "off",
      // JSX A11y 규칙
      "jsx-a11y/alt-text": "off",
      "jsx-a11y/no-static-element-interactions": "off",
      "jsx-a11y/click-events-have-key-events": "off",
      "jsx-a11y/label-has-associated-control": "off",
      "jsx-a11y/control-has-associated-label": "off",
      "jsx-a11y/no-noninteractive-element-interactions": "off",
      // 일반 규칙
      "no-use-before-define": "off",
      "linebreak-style": "off",
      "no-console": "off",
      "no-explicit-any": "off",
      "eslint-disable-next-line": "off",
      "global-require": "off",
      "consistent-return": "off",
      "no-nested-ternary": "off",
      "no-plusplus": "off",
      "no-param-reassign": "off",
      "no-restricted-globals": "off",
      "no-restricted-syntax": "off",
      "no-script-url": "off",
      "no-void": "off",
      "no-prototype-builtins": "off",
      // Prettier 규칙
      "prettier/prettier": [
        "error",
        {
          endOfLine: "auto",
        },
      ],
      // 제한된 import 규칙
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "lodash-es",
              message: "lodash-es는 함수별 경로 import만 허용합니다. 예: lodash-es/throttle",
            },
          ],
        },
      ],
    },
  },
];
