// Twelve Lies dossier builder: pack game/ plus screenshots/ for the judge.
import { writeFileSync } from 'node:fs';
import { buildDossier } from './vendor/makefun-game.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};
writeFileSync(`${outDir}/dossier.json`, buildDossier(outDir, caps));
console.log('dossier written for Twelve Lies');
