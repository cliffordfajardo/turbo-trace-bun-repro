# Bun and Vitest in one Turborepo

Five Bun tests and two Vitest tests across four workspaces. The web app runs both runners in one task. The API and mobile app use a shared distance formatter. The web UI and server use it through the API.

## Reproduce

Tested on macOS with Bun 1.5.0 and Node 26. Turbo 2.11.18 and 2.11.18-canary.12 gave the same results.

```sh
bun install --frozen-lockfile
bun run test
bun run repro
```

All seven tests pass. The last command simulates five changes without editing files. It exits 1 on extra or missing tests and 0 when all five selections match.

| Change                    | Expected files | Turbo selected |
| ------------------------- | -------------: | -------------: |
| README                    |              0 |              5 |
| Mobile offline check      |              1 |              5 |
| Web UI card               |              1 |              6 |
| API race helper           |              3 |              6 |
| Shared distance formatter |              5 |              6 |

Every extra file is a Bun test marked `UnknownTest`. The unrelated Vitest theme test stays out of all five selections.

## Inspect the trace

```sh
export TURBO_EXPERIMENTAL_TRACE=1
bun run turbo trace affected --tests vitest --changed README.md --json
bun run turbo trace why apps/web/src/ui/card.test.ts packages/domain/distance.ts
```

The first command asks for Vitest only. All five Bun files still appear with a null framework. The second command shows Turbo correctly following the shared formatter through the API to the web card.

[Upstream discussion](https://github.com/vercel/turborepo/discussions/16061)
