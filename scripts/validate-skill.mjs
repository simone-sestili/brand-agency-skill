#!/usr/bin/env node
// Structural sanity check for skills/*/SKILL.md — no dependencies, runs in CI and locally.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = join(rootDir, "skills");

let errors = [];

function findSkillDirs(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => join(dir, e.name))
    .filter((p) => existsSync(join(p, "SKILL.md")));
}

function parseFrontmatter(content, label) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    errors.push(`${label}: missing YAML frontmatter (--- ... ---) block`);
    return null;
  }
  return match[1];
}

function checkField(frontmatter, field, label) {
  const re = new RegExp(`^${field}:`, "m");
  if (!re.test(frontmatter)) {
    errors.push(`${label}: frontmatter is missing required field "${field}"`);
  }
}

function checkReferencedFiles(content, skillDir, label) {
  // Matches inline-code paths like `references/foo.md` or `assets/bar.md`
  const pattern = /`((?:references|assets|evals)\/[\w./-]+)`/g;
  const seen = new Set();
  let m;
  while ((m = pattern.exec(content)) !== null) {
    const relPath = m[1];
    if (seen.has(relPath)) continue;
    seen.add(relPath);
    const abs = join(skillDir, relPath);
    if (!existsSync(abs)) {
      errors.push(`${label}: references "${relPath}" but that file does not exist`);
    }
  }
}

function checkEvals(skillDir, label) {
  const evalsPath = join(skillDir, "evals", "evals.json");
  if (!existsSync(evalsPath)) return; // evals are optional
  try {
    const parsed = JSON.parse(readFileSync(evalsPath, "utf8"));
    if (!Array.isArray(parsed.evals) || parsed.evals.length === 0) {
      errors.push(`${label}: evals.json has no non-empty "evals" array`);
    }
  } catch (e) {
    errors.push(`${label}: evals.json is not valid JSON (${e.message})`);
  }
}

if (!existsSync(skillsDir) || !statSync(skillsDir).isDirectory()) {
  errors.push(`Expected a "skills/" directory at repo root`);
} else {
  const skillDirs = findSkillDirs(skillsDir);
  if (skillDirs.length === 0) {
    errors.push(`No skills/*/SKILL.md found under skills/`);
  }
  for (const skillDir of skillDirs) {
    const label = relative(rootDir, skillDir);
    const skillMdPath = join(skillDir, "SKILL.md");
    const content = readFileSync(skillMdPath, "utf8");
    const frontmatter = parseFrontmatter(content, label);
    if (frontmatter) {
      checkField(frontmatter, "name", label);
      checkField(frontmatter, "description", label);
    }
    checkReferencedFiles(content, skillDir, label);
    checkEvals(skillDir, label);
  }
}

if (errors.length > 0) {
  console.error(`✗ ${errors.length} problem(s) found:\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("✓ All skills passed structural validation.");
