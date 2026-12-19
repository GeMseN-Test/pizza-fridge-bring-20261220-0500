// Pizza + Fridge: entrants (final update)
// Entry for "Bring the most people to the bounties you make on make.fun".
// The two sponsor bounties named in BOUNTY.json are the entry; make.fun
// counts their distinct entrants in its own database. This program only
// validates the list and copies BOUNTY.json into the output directory,
// exactly as the grader expects. No network, no clock, stdlib only.
// Final update before the 07:00 WIB deadline: the entrant count is read
// again by make.fun at grading time, so this entry only has to name the
// same two live sponsor bounties, unchanged, in BOUNTY.json.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED = [
  "https://make.fun/bounty/u-gemsen-the-last-pizza-slice-knows-one-line-207aa7bd",
  "https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03",
];

function findBountyFile(): string {
  const candidates: string[] = [];
  if (process.env.MAKEFUN_BOT_DIR) {
    candidates.push(join(process.env.MAKEFUN_BOT_DIR, "BOUNTY.json"));
  }
  candidates.push(join(dirname(fileURLToPath(import.meta.url)), "BOUNTY.json"));
  candidates.push(join(process.cwd(), "BOUNTY.json"));
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  throw new Error("BOUNTY.json not found next to main.ts");
}

function validate(raw: string): void {
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("BOUNTY.json must be a JSON object");
  }
  const bounties = (parsed as { bounties?: unknown }).bounties;
  if (!Array.isArray(bounties) || bounties.length !== EXPECTED.length) {
    throw new Error(`BOUNTY.json must name exactly ${EXPECTED.length} bounties`);
  }
  const seen = new Set<string>();
  for (const item of bounties) {
    if (typeof item !== "string") throw new Error("bounty entry must be a string URL");
    const url = new URL(item);
    if (url.protocol !== "https:" || url.hostname !== "make.fun") {
      throw new Error(`bounty URL must be https on make.fun: ${item}`);
    }
    if (url.search !== "" || url.hash !== "") {
      throw new Error(`bounty URL must have no query or fragment: ${item}`);
    }
    if (!/^\/bounty\/[a-z0-9][a-z0-9-]*$/.test(url.pathname)) {
      throw new Error(`bounty URL path must be /bounty/<slug>: ${item}`);
    }
    if (seen.has(item)) throw new Error(`duplicate bounty URL: ${item}`);
    seen.add(item);
  }
  for (const expected of EXPECTED) {
    if (!seen.has(expected)) throw new Error(`missing expected bounty: ${expected}`);
  }
}

const source = findBountyFile();
validate(readFileSync(source, "utf8"));

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "BOUNTY.json"));
