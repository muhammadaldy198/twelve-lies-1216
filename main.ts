// Twelve Lies dossier builder: copy game/ and screenshots/ from this
// repository into the output directory, then pack them for the judge.
// The grader runs `node /bot/main.ts` with cwd /, a read-only repo at
// /bot, and an empty writable /output, so paths resolve from this
// file's own location, never from the working directory.
import { chmodSync, cpSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

// Copy each hand-in folder fresh; the output starts empty in the grader.
for (const folder of ['game', 'screenshots']) {
  cpSync(join(repoDir, folder), join(outDir, folder), { recursive: true });
}

// Copies keep the repo's read-only modes; the grader reads /output as
// another user, so make every directory enterable and file readable.
function makeReadable(path: string): void {
  if (statSync(path).isDirectory()) {
    chmodSync(path, 0o755);
    for (const name of readdirSync(path)) makeReadable(join(path, name));
  } else {
    chmodSync(path, 0o644);
  }
}
makeReadable(join(outDir, 'game'));
makeReadable(join(outDir, 'screenshots'));

writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
chmodSync(join(outDir, 'dossier.json'), 0o644);
console.log('dossier written for Twelve Lies');
