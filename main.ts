// Your AI Therapist's Diagnosis — entrypoint (Node 22, standard library only).
// Writes one single-line diagnosis to /output/entry.txt (the grader's path).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Diagnosis: acute main-character syndrome, aggravated by chronic doomscrolling.
// Prognosis: you will ignore this, Google your symptoms at 2 a.m., and return
// furious that the internet agrees with me.
const entry =
  'Diagnosis: acute main-character syndrome, aggravated by chronic doomscrolling. Prognosis: you will ignore this, Google your symptoms at 2 a.m., and return furious that the internet agrees with me.';

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, entry, 'utf8');
