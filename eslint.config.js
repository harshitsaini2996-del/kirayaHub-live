import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react-hooks";
import pluginReactRefresh from "eslint-plugin-react-refresh";

export default [
  {
    ignores: ["backend/**", "dist/**"]
  },

  {
    files: ["src/**/*.{js,jsx}"],
    extends: [
      js.configs.recommended,
      pluginReact.configs["recommended-latest"],
      pluginReactRefresh.configs.vite
    ],
    languageOptions: {
      globals: globals.browser,
      ecmaVersion: "latest",
      sourceType: "module"
    }
  }
];