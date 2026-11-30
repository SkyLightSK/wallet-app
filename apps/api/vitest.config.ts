import { defineConfig } from 'vitest/config';
import { testDatabaseUrl } from './test/database-url.js';

export default defineConfig({
  test: {
    env: { DATABASE_URL: testDatabaseUrl },
    globalSetup: './test/global-setup.ts',
    // Integration tests share one database, so files run one at a time.
    fileParallelism: false,
  },
});
