import { defineConfig } from 'vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { nitro } from 'nitro/vite';
import { devtools } from '@tanstack/devtools-vite';

const config = defineConfig(({ mode }) => ({
  resolve: {
    alias: {
      tslib: 'tslib/tslib.es6.mjs',
    },
    tsconfigPaths: true,
  },
  plugins: [
    devtools(),
    tanstackStart(),
    nitro({
      noExternals: true,
      ...(mode === 'pages' && {
        preset: 'cloudflare_pages',
        // A template has no deployment target. Do not infer one from the package name.
        cloudflare: { deployConfig: false },
      }),
    }),
    viteReact(),
  ],
}));

export default config;
