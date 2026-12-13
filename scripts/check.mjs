#!/usr/bin/env node
// Keeps the per-host plugin folders in step and checks each host's package rules.
//
//   node scripts/check.mjs           check only (exit 1 on any problem)
//   node scripts/check.mjs --write   first copy skills/app-integrations into each host folder
//
// One source per thing: the root skill is the MCP skill for every host that loads MCP;
// plugins/minimax carries the CLI skill instead (MiniMax admits no authenticated MCP).
import { copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const fail = (msg) => errors.push(msg);
const read = (p) => readFileSync(join(root, p), "utf8");
const json = (p) => {
  try { return JSON.parse(read(p)); } catch (e) { fail(`${p}: ${e.message}`); return {}; }
};
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return lstatSync(p).isDirectory() ? walk(p) : [p];
});

const SKILL = "skills/app-integrations/SKILL.md";
// Copilot does not carry the general skill: awesome-copilot rejected it (issue #6979,
// "routes general app requests through ClawLink without adding a distinct task workflow").
// Its package has task skills of its own, checked below.
const SKILL_COPIES = ["plugins/claude", "plugins/antigravity"];
if (process.argv.includes("--write")) {
  for (const dir of SKILL_COPIES) {
    mkdirSync(join(root, dir, dirname(SKILL)), { recursive: true });
    copyFileSync(join(root, SKILL), join(root, dir, SKILL));
  }
}
for (const dir of SKILL_COPIES) {
  const copy = join(dir, SKILL);
  if (!existsSync(join(root, copy)) || read(copy) !== read(SKILL)) fail(`${copy} differs from ${SKILL} (run with --write)`);
}

// One version everywhere.
const version = json("plugin.json").version;
const versions = {
  "plugins/claude/.claude-plugin/plugin.json": json("plugins/claude/.claude-plugin/plugin.json").version,
  "plugins/antigravity/plugin.json": json("plugins/antigravity/plugin.json").version,
  "plugins/minimax/.minimax-plugin/plugin.json": json("plugins/minimax/.minimax-plugin/plugin.json").version,
  [SKILL]: read(SKILL).match(/version: "([^"]+)"/)?.[1],
};
for (const [file, v] of Object.entries(versions)) if (v !== version) fail(`${file} has version ${v}, plugin.json has ${version}`);

// Every MCP entry points at a ClawLink endpoint and carries nothing but the URL.
// Store listings use the app-directory endpoint (split read/write, no money or AI-media actions).
const MCP = "https://claw-link.dev/api/mcp/claude";
for (const [file, key] of [["mcp.json", "url"], ["plugins/copilot/mcp.json", "url"], ["plugins/antigravity/mcp_config.json", "serverUrl"]]) {
  const entry = json(file).mcpServers?.clawlink ?? {};
  if (entry[key] !== MCP) fail(`${file}: mcpServers.clawlink.${key} must be ${MCP}`);
  const extra = Object.keys(entry).filter((k) => k !== key && k !== "type");
  if (extra.length) fail(`${file}: unexpected keys ${extra.join(", ")} (no headers or credentials ship)`);
}
for (const m of [".claude-plugin/marketplace.json", ".github/plugin/marketplace.json"]) {
  for (const p of json(m).plugins ?? []) if (!existsSync(join(root, p.source))) fail(`${m}: source ${p.source} does not exist`);
}
// Claude directory: the bundle is plugins/claude alone (the validator scans the whole folder).
const claude = json("plugins/claude/.claude-plugin/plugin.json");
if (claude.mcpServers?.clawlink?.url !== MCP) fail(`plugins/claude: mcpServers.clawlink.url must be ${MCP}`);
for (const k of ["icon", "privacyPolicyUrl"]) if (!claude[k]) fail(`plugins/claude: ${k} is required by the Claude directory`);
if (!existsSync(join(root, "plugins/claude", claude.icon ?? ""))) fail("plugins/claude: icon file missing");
for (const p of walk(join(root, "plugins/claude"))) if (!/\.(md|json|png)$|LICENSE$/.test(p)) fail(`plugins/claude: ${relative(root, p)} is not Markdown, JSON or PNG (the directory refuses it)`);
for (const f of ["plugins/m365-copilot/appPackage/manifest.json", "plugins/m365-copilot/appPackage/declarativeAgent.json", "plugins/m365-copilot/appPackage/ai-plugin.json"]) json(f);

// The skill may name only tools the endpoint serves (awesome-copilot rejects a mismatch).
const SERVED = new Set(["clawlink_whoami","clawlink_search","clawlink_list_integrations","clawlink_get_integration","clawlink_list_actions","clawlink_get_action","clawlink_get_connection","clawlink_connect_app","clawlink_disconnect","clawlink_execute_read","clawlink_execute_write","clawlink_get_execution","clawlink_report_issue"]);
const FIELDS = new Set(["clawlink_result"]); // response fields, not tools
for (const name of new Set(read(SKILL).match(/clawlink_[a-z_]+/g) ?? [])) if (!SERVED.has(name) && !FIELDS.has(name)) fail(`${SKILL} names ${name}, which ${MCP} does not serve`);
for (const m of read(SKILL).matchAll(/\]\((https:\/\/claw-link\.dev\/(sign-up|sign-in|pricing)[^)]*)\)/g)) fail(`${SKILL}: marketing link ${m[1]} (store reviewers reject these)`);

// Copilot task skills: own version (the package is reviewed by a pinned commit), folder name =
// frontmatter name, every skill at the package version, only served tools, no marketing links.
const COPILOT = "plugins/copilot";
const copilotVersion = json(`${COPILOT}/plugin.json`).version;
const copilotSkills = readdirSync(join(root, COPILOT, "skills"));
if (copilotSkills.length < 2) fail(`${COPILOT}: needs task skills (awesome-copilot refuses a general gateway skill alone)`);
if (copilotSkills.includes("app-integrations")) fail(`${COPILOT}: the general app-integrations skill must not ship here`);
for (const dir of copilotSkills) {
  const file = `${COPILOT}/skills/${dir}/SKILL.md`;
  const text = read(file);
  if (text.match(/^name: (.+)$/m)?.[1]?.trim() !== dir) fail(`${file}: frontmatter name must match its folder`);
  if (text.match(/version: "([^"]+)"/)?.[1] !== copilotVersion) fail(`${file}: version must be ${copilotVersion}`);
  if ((text.match(/^description: (.+)$/m)?.[1] ?? "").length > 1024) fail(`${file}: description over 1024 characters`);
  for (const name of new Set(text.match(/clawlink_[a-z_]+/g) ?? [])) if (!SERVED.has(name) && !FIELDS.has(name)) fail(`${file} names ${name}, which ${MCP} does not serve`);
  if (/claw-link\.dev\/(sign-up|sign-in|pricing)/.test(text)) fail(`${file}: marketing link (store reviewers reject these)`);
}

// awesome-copilot's intake validates the Copilot package against Agent Plugins 1.0.0 only.
for (const f of ["plugins/copilot/plugin.json", "plugins/copilot/mcp.json"]) if (!String(json(f).$schema).includes("/schemas/1.0.0/")) fail(`${f}: $schema must be Agent Plugins 1.0.0 (awesome-copilot refuses 1.1.0)`);

// Antigravity: skill body must fit the host's 24 KB limit; logo must exist.
const ag = json("plugins/antigravity/plugin.json");
if (!existsSync(join(root, "plugins/antigravity", ag.logo ?? ""))) fail("plugins/antigravity: logo file missing");
if (statSync(join(root, "plugins/antigravity", SKILL)).size > 24 * 1024) fail("plugins/antigravity skill is over 24 KB");

// MiniMax intake rules.
const MM = join(root, "plugins/minimax");
const mm = json("plugins/minimax/.minimax-plugin/plugin.json");
if (mm.schemaVersion !== 1) fail("minimax: schemaVersion must be 1");
if (!/^[a-z][a-z0-9._-]{0,79}$/.test(mm.name ?? "")) fail("minimax: bad name");
for (const f of ["description", "author", "icon", "category"]) if (!mm[f]) fail(`minimax: ${f} is required`);
if (!["Office", "Studio", "Design & Sites", "Code", "Business", "Sales", "Productivity", "Science & Healthcare", "Education", "Other"].includes(mm.category)) fail("minimax: bad category");
if (!Array.isArray(mm.exampleQueries) || mm.exampleQueries.length > 3) fail("minimax: 0-3 exampleQueries");
for (const cap of ["apps", "mcpServers", "skills"]) if (!Array.isArray(mm[cap])) fail(`minimax: ${cap} must be an array`);
for (const rel of [mm.icon, ...(mm.skills ?? [])]) if (!existsSync(join(MM, rel))) fail(`minimax: ${rel} missing`);
for (const rel of mm.skills ?? []) {
  const name = readFileSync(join(MM, rel), "utf8").match(/^---\n[\s\S]*?^name: (.+)$/m)?.[1]?.trim();
  if (name !== dirname(rel).split("/").pop()) fail(`minimax: ${rel} frontmatter name must match its folder`);
}
for (const p of walk(MM)) {
  const rel = relative(MM, p);
  if (!/^[A-Za-z0-9._/-]+$/.test(rel)) fail(`minimax: ${rel} non-ASCII path`);
  if (lstatSync(p).isSymbolicLink()) fail(`minimax: ${rel} is a symlink`);
  if (statSync(p).mode & 0o111) fail(`minimax: ${rel} is executable`);
  if (/\.(sh|bash|zsh|bat|cmd|ps1|exe|dll|so|dylib)$/.test(rel)) fail(`minimax: ${rel} is a script or binary`);
}

// No credential anywhere.
const SECRET = /(cllk_(live|mcp)_[A-Za-z0-9]{12,}|sk-[A-Za-z0-9]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY)/;
for (const p of walk(root).filter((p) => !/\/(\.git|node_modules|dist)\//.test(p) && !/\.(png|jpg)$/.test(p))) {
  if (SECRET.test(readFileSync(p, "utf8"))) fail(`${relative(root, p)}: looks like it holds a credential`);
}

if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join("\n")); process.exit(1); }
console.log(`✓ all host packages consistent (version ${version})`);
