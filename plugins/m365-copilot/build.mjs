#!/usr/bin/env node
// Builds the Microsoft 365 Copilot app package (the zip an admin uploads).
//
//   node plugins/m365-copilot/build.mjs --auth-reference-id <Teams OAuth registration id> [--app-id <uuid>] [--mcp-url <url>]
//
// Fills ${AUTH_REFERENCE_ID}, ${MCP_URL} and ${APP_ID} in appPackage/ and zips the result
// to dist/clawlink-m365-copilot.zip. Needs the `zip` command (macOS and most Linux have it).
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..", "..");
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
};

// The app id must stay the same for every package that replaces an uploaded one.
const APP_ID = arg("app-id", "6f3d8c2a-5b1e-4f7a-9c0d-2e8b4a6c1f53");
const MCP_URL = arg("mcp-url", "https://claw-link.dev/api/mcp/claude");
const AUTH_REFERENCE_ID = arg("auth-reference-id");
if (!AUTH_REFERENCE_ID) {
  console.error("Missing --auth-reference-id (the OAuth client registration id from the Teams Developer Portal).");
  process.exit(1);
}

const out = join(root, "dist", "m365-copilot");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(here, "appPackage"), out, { recursive: true });

for (const name of readdirSync(out).filter((f) => f.endsWith(".json"))) {
  const file = join(out, name);
  const text = readFileSync(file, "utf8")
    .replaceAll("${APP_ID}", APP_ID)
    .replaceAll("${MCP_URL}", MCP_URL)
    .replaceAll("${AUTH_REFERENCE_ID}", AUTH_REFERENCE_ID);
  JSON.parse(text); // fail before zipping a broken manifest
  writeFileSync(file, text);
}

const zip = join(root, "dist", "clawlink-m365-copilot.zip");
rmSync(zip, { force: true });
const res = spawnSync("zip", ["-q", "-j", zip, ...readdirSync(out).map((f) => join(out, f))], { stdio: "inherit" });
if (res.status !== 0) process.exit(res.status ?? 1);
console.log(`Wrote ${zip}`);
