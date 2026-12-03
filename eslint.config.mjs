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
    // Code de registry, non réécrit : `filter-grid.tsx` (@interior) écrit dans une ref
    // pendant le rendu, ce que `react-hooks/refs` refuse. Référence conservée telle quelle,
    // ses animations ont été reportées dans features/catalog/.
    "components/interior/**",
  ]),
]);

export default eslintConfig;
