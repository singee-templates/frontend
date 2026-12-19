# Frontend Template

A modern, production-ready React template with Mantine UI, TanStack Start, and TypeScript. Perfect for building full-stack web applications with server-side rendering, beautiful UI components, and type-safe routing.

## ✨ Features

- **🎨 Mantine v9** - A full-featured React components library with 100+ customizable components
- **🚀 TanStack Start** - Full-stack React framework with SSR and file-based routing
- **📦 TanStack Router** - Type-safe routing with automatic code splitting
- **🔄 TanStack Query** - Powerful data fetching and caching
- **📊 TanStack Table** - Headless table utilities for building powerful tables
- **⚡ Vite** - Lightning fast build tool with HMR
- **🔷 TypeScript** - Full type safety and IntelliSense support
- **🎭 Vitest** - Fast unit testing (Node environment) + Browser Mode component tests (Playwright)
- **💅 PostCSS** - Advanced CSS processing with Mantine preset
- **📝 Oxlint & Oxfmt** - Code quality and formatting
- **🔄 GitHub Actions** - CI/CD pipeline ready
- **🎯 Path Aliases** - Clean imports with `~` prefix
- **🌐 SSR Ready** - Server-side rendering with Nitro
- **🔔 Sonner** - Beautiful toast notifications
- **📋 Zod v4** - TypeScript-first schema validation
- **📅 Day.js** - Lightweight date manipulation
- **🎨 Tabler Icons** - Beautiful SVG icons

## 🚀 Quick Start

### Use this template

Click the "Use this template" button above or use the GitHub CLI:

```bash
gh repo create my-app --template singee-templates/frontend
```

Read the docs dir for more information. (You can safely delete this README.md file and docs directory after cloning as they are not needed for your project.)

### Prerequisites

- Node.js 22.12+ (22.x), 24.x, or 26+
- pnpm 10+

### Local Development

1. **Clone and install dependencies:**

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
pnpm install
```

2. **Start development server:**

```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your app.

## 📁 Project Structure

```
.
├── src/
│   ├── components/         # Shared React components
│   │   ├── demo/           # Example components (safe to delete)
│   │   └── system/         # System components (404, etc.)
│   ├── routes/             # File-based routing
│   │   ├── __root.tsx      # Root layout
│   │   ├── index.tsx       # Home page (show demo components currently)
│   │   └── 404.tsx         # 404 page
│   ├── ui/                 # Design system and themes
│   ├── router.tsx          # Router configuration
│   ├── routeTree.gen.ts    # Auto-generated route tree (do not edit manually)
│   └── styles.css          # Global styles
├── public/                 # Static assets
├── .ai/                    # AI documentation for development
├── .github/                # GitHub templates and workflows
├── AGENTS.md               # AI assistant guidelines
└── CLAUDE.md               # Symlink to AGENTS.md
```

## 🔐 Environment Configuration

This template uses environment variables for configuration. Here's how the environment files work:

### Files Overview

| File           | Purpose                                                             | Git tracked |
| -------------- | ------------------------------------------------------------------- | ----------- |
| `.env.example` | Template file with all available environment variables              | Yes         |
| `.env`         | Your local environment variables with actual values                 | No          |
| `.envrc`       | [direnv](https://direnv.net/) configuration for auto-loading `.env` | Yes         |

### Usage in Code

In client code, you need to use vite's `import.meta.env` to access environment variables, and in server code, you should use `process.env`.

```tsx
// Client-side (must be prefixed with VITE_)
const apiUrl = import.meta.env.VITE_API_URL;

// Server-side (in loaders, actions, etc.)
const secretKey = process.env.SECRET_KEY;
```

> **Note:** Only variables prefixed with `VITE_` are exposed to the client-side code. Keep sensitive values without this prefix.

## 📦 Available Scripts

| Script               | Description                                     |
| -------------------- | ----------------------------------------------- |
| `pnpm dev`           | Start development server on port 3000           |
| `pnpm build`         | Build for production                            |
| `pnpm preview`       | Preview production build                        |
| `pnpm build:pages`   | Build the SSR application for Cloudflare Pages  |
| `pnpm preview:pages` | Serve the Pages build locally with Wrangler     |
| `pnpm test:pages`    | Build and run the Pages smoke tests in Chromium |
| `pnpm test`          | Run all tests (unit + browser)                  |
| `pnpm test --watch`  | Run tests in watch mode                         |
| `pnpm test:unit`     | Run unit tests (Node environment)               |
| `pnpm test:browser`  | Run Browser Mode component tests                |
| `pnpm lint`          | Run Oxlint                                      |
| `pnpm format`        | Format code with Oxfmt and Oxlint               |
| `pnpm check:types`   | Type check with TypeScript                      |

## 🛠️ Development

### Adding a New Route

Create a new file in `src/routes/`:

```tsx
// src/routes/about.tsx
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/about')({
  component: AboutPage,
});

function AboutPage() {
  return (
    <Container>
      <Title>About Us</Title>
    </Container>
  );
}
```

### Using Mantine Components

```tsx
import { Button, Card, Text } from '@mantine/core';

function MyComponent() {
  return (
    <Card>
      <Text>Hello from Mantine!</Text>
      <Button variant="filled">Click me</Button>
    </Card>
  );
}
```

### Custom Components

Place custom components in `src/components/`:

```tsx
// src/components/MyComponent.tsx
export function MyComponent() {
  return <div>My Custom Component</div>;
}

// Import with path alias
import { MyComponent } from '~components/MyComponent';
```

## 🧪 Testing

This template supports **two Vitest modes** (configured via `vitest.config.ts` using `test.projects`):

- **Unit tests (Node environment)** via `pnpm test:unit` (`unit` project)
- **Component tests (Browser Mode)** via `pnpm test:browser` (`browser` project)
- **Run everything** via `pnpm test`

Vitest is intentionally kept separate from the app's `vite.config.ts` (so unit tests don't load TanStack Start / Nitro plugins).

### Pure logic unit tests (default)

The default test environment is `node`.

Write tests next to the code:

```tsx
// src/utils/sum.test.ts
import { describe, expect, it } from 'vitest';

import { sum } from './sum';

describe('sum', () => {
  it('adds numbers', () => {
    expect(sum(1, 2)).toBe(3);
  });
});
```

### React component tests

For React components, prefer **Vitest Browser Mode** for higher-fidelity tests (real browser via Playwright).

- Config: `vitest.config.ts` (`browser` project)
- Setup: `vitest.browser.setup.ts`
- File pattern: `src/**/*.browser.{test,spec}.{ts,tsx}`
- Example: `src/components/demo/share.browser.test.tsx`

Run Browser Mode tests:

```bash
pnpm test:browser
```

If Chromium is not installed yet:

```bash
pnpm exec playwright install chromium
```

## 🚀 Deployment

### Node.js and Docker

Run `pnpm build` and `pnpm preview` for the default Node.js server in
`.output/`. The Dockerfile explicitly selects Nitro's `node_server` preset.
See the [TanStack Start hosting guide](https://tanstack.com/start/latest/docs/framework/react/guide/hosting) for other targets.

### Cloudflare Pages with SSR

`pnpm build:pages` selects Nitro's `cloudflare_pages` preset using Vite's
`pages` mode. Set build-time variables in the build environment or
`.env.pages.local`. Only expose public values through `VITE_*`. The demo needs
no database, secrets or Cloudflare bindings.

```bash
pnpm install --frozen-lockfile
pnpm build:pages
pnpm preview:pages --port 8788
```

Open http://127.0.0.1:8788. Stop the preview before running `pnpm test:pages`,
which builds and starts its own local preview on that port. Install Chromium
once with `pnpm exec playwright install chromium`. No Cloudflare login is needed.

#### Configure your own Pages project

- For Git integration, select the repository root, framework preset **None**,
  build command `pnpm build:pages`, and output directory `dist`. Use Node.js 24
  and pnpm 10.32.1. Choose the production branch explicitly (`master` here)
  and review automatic deployment settings before connecting the repository.
- For both preview and production, set the Pages Functions compatibility date
  to `2026-09-01` and enable `nodejs_compat` to match local preview.
- Deploy the entire `dist/` directory. In [Pages advanced mode](https://developers.cloudflare.com/pages/functions/advanced-mode/),
  `_worker.js/index.js` serves SSR and `_routes.json` lets static files bypass
  the function. Leave SPA fallbacks disabled so missing URLs return HTTP 404.

For [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/),
build locally and authenticate Wrangler for the intended account. Set
`PAGES_PROJECT` to your existing project and `PREVIEW_BRANCH` to a branch
**different from its production branch**. The following command uploads a
preview when those values are set correctly:

```bash
pnpm exec wrangler pages deploy dist \
  --project-name "${PAGES_PROJECT:?Set the target Pages project}" \
  --branch "${PREVIEW_BRANCH:?Set a non-production branch}"
```

Only select the production branch for an intentional release.

#### Deploy from GitHub Actions

Use the manual **Deploy to Cloudflare Pages** workflow with an existing
Direct Upload project. Set its production branch to the GitHub default branch
(`master` here) and configure Pages Functions as described above. A different
production branch will turn the upload into a preview. Avoid enabling a second
automatic deployment through Cloudflare Git integration.

In **Settings → Environments → production**, restrict deployments to the
default branch and add the following settings:

| Type     | Name                       | Value                                                              |
| -------- | -------------------------- | ------------------------------------------------------------------ |
| Variable | `CLOUDFLARE_PAGES_PROJECT` | Exact Pages project name                                           |
| Secret   | `CLOUDFLARE_ACCOUNT_ID`    | ID of the account that owns the project                            |
| Secret   | `CLOUDFLARE_API_TOKEN`     | Token scoped to that account with Cloudflare Pages Edit permission |

Once the workflow is on the default branch, open **Actions → Deploy to
Cloudflare Pages → Run workflow**. Select the default branch and enter the
project name to confirm. The workflow runs `pnpm test:pages` and uploads that
same `dist/` directory with the pinned Wrangler CLI. Only the upload step
receives the Cloudflare credentials. Pushes and pull requests do not trigger
this workflow.

## 🤖 AI Development

This template is optimized for AI-assisted development:

- **AGENTS.md** (and symlinked **CLAUDE.md**) - Guidelines for AI assistants
- **.ai/** - Comprehensive documentation for frameworks (for AI)
- **Type Safety** - Full TypeScript support for better AI suggestions
- **Clear Structure** - Well-organized code for easy understanding

## 📚 Documentation

- [Mantine Documentation](https://mantine.dev/)
- [TanStack Start Documentation](https://tanstack.com/start/latest)
- [TanStack Router Documentation](https://tanstack.com/router/latest)
- [Vite Documentation](https://vitejs.dev/)
- [Vitest Documentation](https://vitest.dev/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Mantine](https://mantine.dev/) for the amazing component library
- [TanStack](https://tanstack.com/) for the powerful routing and state management tools
- [Vite](https://vitejs.dev/) for the blazing fast build tool

## 💬 Support

- Create an [Issue](https://github.com/singee-templates/frontend/issues) for bug reports
- Start a [Discussion](https://github.com/singee-templates/frontend/discussions) for questions
- Check [AGENTS.md](./AGENTS.md) for AI development guidelines

---

Built with ❤️ using Mantine and TanStack Start
