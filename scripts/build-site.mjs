import { spawnSync } from "node:child_process";
import { rmSync, renameSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const site = process.argv[2];
if (!site) {
  console.error("usage: bun run scripts/build-site.mjs <site>");
  process.exit(1);
}

const root = resolve(import.meta.dirname, "..");
const target = resolve(root, `out-${site}`);

if (existsSync(target)) rmSync(target, { recursive: true, force: true });

const result = spawnSync("bun", ["run", "build"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, SEO_SITE: site },
});

if (result.status !== 0) process.exit(result.status ?? 1);

const exported = resolve(root, "out");
if (!existsSync(exported)) {
  console.error(`expected ${exported} after build — not found`);
  process.exit(1);
}

renameSync(exported, target);
console.log(`✓ exported site=${site} → ${target}`);
