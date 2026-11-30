// Copies the publishable files into _site/ (the deploy output directory).
// Explicit allowlist so repo-only files (src/, scripts/, docs, configs) never ship.
// Used by Vercel (see vercel.json) and safe to run locally: `npm run build:site`.
import { cpSync, rmSync, mkdirSync, existsSync } from "node:fs";

const OUT = "_site";
const INCLUDE = ["index.html", "assets", "robots.txt", "sitemap.xml"];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
for (const p of INCLUDE) {
  if (!existsSync(p)) throw new Error(`stage-site: missing ${p}`);
  cpSync(p, `${OUT}/${p}`, { recursive: true });
}
console.log(`stage-site: copied ${INCLUDE.join(", ")} -> ${OUT}/`);
