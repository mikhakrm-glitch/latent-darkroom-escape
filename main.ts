// LATENT — a darkroom escape · entrypoint for make.fun's "Make the best escape room game" bounty.
// Node 22, standard library only: copies game/ and screenshots/ beside this file into the output
// directory (/output, or $MAKEFUN_OUTPUT_DIR when run locally) and writes dossier.json with the
// kit's vendored buildDossier, so the scorer reads the game's sources and our four screenshots.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps (kept in step with the kit's starter): the source text it reads, up to
// four screenshots of at most 256 KiB each, and the game/ tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`main.ts: wrote dossier.json (${Buffer.byteLength(dossier)} bytes) into ${out}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier stops at the first refusal; the grader keeps its output away from us, so this
  // report from a local run is where we read what to fix.
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
