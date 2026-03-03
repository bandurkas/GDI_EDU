import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Non-TS utility scripts that use CommonJS require()
    "scripts/**",
    "*.js",
    "._next.config.ts",
  ]),
  {
    rules: {
      // React Compiler "Compilation Skipped" is informational — not a runtime issue
      "react-compiler/react-compiler": "warn",
    },
  },
]);

export default eslintConfig;
