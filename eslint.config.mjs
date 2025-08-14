import { defineConfig, globalIgnores } from "eslint/config";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import * as tsParser from "@typescript-eslint/parser";

export default defineConfig([
  globalIgnores(["lib/"]),
  {
    basePath: "src",
    files: [
      "**/*.js",
      "**/*.cjs",
      "**/*.mjs",
      "**/*.ts",
      "**/*.cts",
      "**/*.mts",
    ],
    languageOptions: {
      ecmaVersion: 2022,
      parser: tsParser,
    },
  },
  {
    basePath: "lib",
    files: ["**/*.js", "**/*.cjs", "**/*.mjs"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "commonjs",
    },
  },
  eslintPluginPrettierRecommended,
]);
