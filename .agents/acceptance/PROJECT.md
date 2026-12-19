# Frontend acceptance adapter

## 1. Project summary

This TanStack Start template renders its home page and error routes from `src/routes`. Static files live in `public/`. The package root owns both the Node and Cloudflare Pages builds.

## 2. Environment

Use an isolated checkout and install dependencies with `pnpm install --frozen-lockfile`. Run `pnpm build:pages`, choose an unused loopback port (check with `lsof -nP -iTCP:<port> -sTCP:LISTEN`), then run `pnpm preview:pages --port <port>`. Wait for a successful HTTP response from /. Keep the child process handle and stop that process after testing. The demo runs without external services.

## 3. Auth

The home and error pages are public. A fresh browser context can visit them directly. Local Pages preview requires no Cloudflare login or seeded accounts.

## 4. Surfaces

The CLI surface consists of the package build and preview commands above. For the web surface, launch Playwright Chromium in a fresh context against the loopback preview URL.

## 5. Project probes & quick navigation

Fetch the raw home response to check SSR before hydration. Fetch a public asset and an emitted asset linked by the document. Visit / in Chromium, change Move Goal, and reload. Visit /404 and a unique unknown path directly, check the main response status, then follow the visible home link.

## 6. Known constraints

Use the Pages runtime for Pages acceptance. Work in a separate checkout so build artifacts and local runtime state belong to the run. Browser automation requires the Playwright Chromium binary.
