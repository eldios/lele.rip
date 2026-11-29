import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

export default defineConfig([
  ...nextVitals,
  { rules: { 'no-console': 'error' } },
  globalIgnores(['.next/**', 'out/**', '.cache/**', 'next-env.d.ts']),
]);
