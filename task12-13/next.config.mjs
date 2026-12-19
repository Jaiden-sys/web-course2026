import { fileURLToPath } from 'node:url';
export default {
  reactStrictMode: true,
  poweredByHeader: false,
  serverExternalPackages: ['better-sqlite3'],
  outputFileTracingRoot: fileURLToPath(new URL('../', import.meta.url)),
};
