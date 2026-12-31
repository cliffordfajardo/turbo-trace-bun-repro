import { $ } from "bun";

const card = "apps/web/src/ui/card.test.ts";
const route = "apps/web/server/route.test.ts";
const api = "apps/api/race.test.ts";
const cases: Record<string, string[]> = {
  "README.md": [],
  "apps/mobile/offline.ts": ["apps/mobile/offline.test.ts"],
  "apps/web/src/ui/card.ts": [card],
  "apps/api/race.ts": [api, route, card],
  "packages/domain/distance.ts": [
    "packages/domain/distance.test.ts",
    "apps/mobile/widget.test.ts",
    api,
    route,
    card,
  ],
};

type Hit = { path: string; reason: { __typename: string } };

for (const [file, expected] of Object.entries(cases)) {
  const result =
    await $`TURBO_EXPERIMENTAL_TRACE=1 turbo trace affected --changed ${file} --json`.json();
  const hits: Hit[] = result.affectedTests.items;
  const extra = hits.filter((hit) => !expected.includes(hit.path));
  const missing = expected.filter(
    (path) => !hits.some((hit) => hit.path === path),
  );
  console.log(`${file} — expected ${expected.length}, selected ${hits.length}`);
  for (const hit of extra)
    console.log(`  extra   ${hit.path} (${hit.reason.__typename})`);
  for (const path of missing) console.log(`  missing ${path}`);
  if (extra.length || missing.length) process.exitCode = 1;
}
