// RealDeal entry program (Node 22, standard library only).
//
// The site lives in app/ beside this file: plain static files a browser opens
// at app/index.html, with its deals in its own data file and no network load.
// This program hands the entry in: it copies app/ and screenshots/ from
// beside this file into the output directory and writes dossier.json there,
// the summary the judge reads (the screenshots, the first load's files and
// bytes, and the site's source), using the vendored make.fun library.
// vendor/makefun-frontend.ts is the kit's copy, unchanged: the scorer rebuilds
// the dossier with its own copy and requires the two to match byte for byte.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The program is deterministic: two runs write identical bytes. Check that
// before submitting by running it twice into two directories and comparing
// their sha256 sums — the dossier must match byte for byte.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Start from a clean output directory so a stale file from an earlier run
// can never leak into this entry's dossier.
if (existsSync(out)) rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// The site itself, and the screenshots of it running, in that order.
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The dossier the gate compares byte for byte: the scorer's own caps, as the
// kit's starter passes them (4 screenshots at most 256 KiB each; app/ at most
// 993 files and 16 MiB; dossier text at most 160 KiB).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
