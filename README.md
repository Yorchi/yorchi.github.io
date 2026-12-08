# yorchi.github.io

Yorchi portfolio application scaffold. Use the Node version in `.node-version` and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

| Command | Purpose |
| --- | --- |
| `pnpm build` | Pre-render the portfolio into `build/client` |
| `pnpm typecheck` | Generate React Router types and run strict TypeScript checks |
| `pnpm lint` | Check source with ESLint |
| `pnpm format` / `pnpm format:check` | Write or verify code formatting |
| `pnpm test` / `pnpm test:watch` | Run Vitest once or in watch mode |

Serve `build/client` at the root of any static HTTP server. See the [architecture](docs/ARCHITECTURE.md) for routing and deployment constraints.
