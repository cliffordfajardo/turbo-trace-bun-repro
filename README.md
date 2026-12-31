# Bun tests in `turbo trace affected`

[Turbo discussion #16061](https://github.com/vercel/turborepo/discussions/16061) · Bun 1.5.0 · Turbo 2.11.18

```sh
bun install --frozen-lockfile
bun run repro
```

Both tests pass. The command then simulates two changes without editing any files.

| Changed file | Expected selection | Actual selection |
| --- | --- | --- |
| `README.md` | No tests | Both tests |
| `sum.ts` | Only `sum.test.ts` | Both tests |

Turbo reports `UnknownTest` for both files in each run.
