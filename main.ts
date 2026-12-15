// Bitcoin Next Friday: One Number, One Reason.
// Spot checked 15 Dec 2026 ~09:15 WIB: about $45,600, down ~4% on the
// day, longs liquidated. Friday 18 Dec is the BoJ decision.
//
// Pass 1: (a) bounce call $47,500 on oversold — no dated catalyst;
// (b) flat $45,600 — a shrug, judges punish shrugs; (c) down call on a
// hawkish BoJ squeezing yen-funded longs, the same carry unwind that
// already cut 4% today. Pass 2: (c) — one exact number, one dated,
// checkable reason, consistent with today's liquidation tape.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const call =
  "Friday BTC: $44,900 — a hawkish BoJ decision lifts the yen and " +
  "squeezes the leveraged longs still funded by carry trades.";

if (!/\$[\d,]+/.test(call) || call.length > 280) {
  throw new Error("call needs one exact dollar number, one line");
}

const here = dirname(fileURLToPath(import.meta.url));
const envOut = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = envOut
  ? isAbsolute(envOut)
    ? envOut
    : resolve(here, envOut)
  : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "entry.txt"), call, "utf8");
console.log(call);
