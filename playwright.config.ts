import { defineConfig } from 'playwright/test';

const baseURL = 'http://127.0.0.1:8788';

export default defineConfig({
  testDir: './tests',
  use: { baseURL },
  webServer: {
    command: 'pnpm preview:pages --port 8788',
    url: baseURL,
    reuseExistingServer: false,
  },
});
