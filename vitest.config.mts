import { fileURLToPath } from 'node:url'

import { defineConfig } from 'vitest/config'

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  resolve: {
    // Mirrors the `paths` in tsconfig.json.
    alias: [
      { find: /^@\//, replacement: fromRoot('./src/') },
      { find: /^@studio\//, replacement: fromRoot('./sanity/') },
      // `server-only` throws outside a React Server Components bundle; tests run in plain Node.
      { find: /^server-only$/, replacement: fromRoot('./tests/stubs/server-only.ts') },
    ],
  },
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts'],
    restoreMocks: true,
  },
})
