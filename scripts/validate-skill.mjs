#!/usr/bin/env node
// Public-release validation for skills/*/SKILL.md and bundled text resources.
import {
  existsSync,
  readFileSync,
  readdirSync,
  statSync
} from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = join(rootDir, "skills");
const errors = [];
const textExtensions = new Set([".md", ".json", ".yml", ".yaml", ".mjs", ".js"]);

function readUtf8(path, label) {
  try {
    return readFileSync(path, { encoding: "utf8", flag: "r" });
  } catch (error) {
    errors.push(`${label}: cannot be read as UTF-8 (${error.message})`);
    return "";
  }
}

function walkFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkFiles(path));
    else if (entry.isFile()) files.push(path);
  }
  return files;
}

function findSkillDirs(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(dir, entry.name))
    .filter((path) => existsSync(join(path, "SKILL.md")));
}

function parseFrontmatter(content, label) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    errors.push(`${label}: missing YAML frontmatter`);
    return null;
  }
  return match[1];
}

function checkFrontmatter(frontmatter, label) {
  const keys = [...frontmatter.matchAll(/^([a-zA-Z0-9_-]+):/gm)].map((match) => match[1]);
  for (const required of ["name", "description"]) {
    if (!keys.includes(required)) errors.push(`${label}: missing frontmatter field "${required}"`);
  }
  for (const key of keys) {
    if (!["name", "description"].includes(key)) {
      errors.push(`${label}: unsupported frontmatter field "${key}"`);
    }
  }
}

function checkReferencedFiles(content, skillDir, label) {
  const pattern = /`((?:references|assets|evals)\/[\w./-]+)`/g;
  const seen = new Set();
  let match;
  while ((match = pattern.exec(content)) !== null) {
    const relPath = match[1];
    if (seen.has(relPath)) continue;
    seen.add(relPath);
    if (!existsSync(join(skillDir, relPath))) {
      errors.push(`${label}: references missing file "${relPath}"`);
    }
  }
}

function checkEvals(skillDir, label) {
  const path = join(skillDir, "evals", "evals.json");
  if (!existsSync(path)) return;
  try {
    const parsed = JSON.parse(readUtf8(path, `${label}/evals/evals.json`));
    if (!Array.isArray(parsed.evals) || parsed.evals.length === 0) {
      errors.push(`${label}: evals.json must contain a non-empty "evals" array`);
    } else {
      const ids = parsed.evals.map((entry) => entry.id);
      if (new Set(ids).size !== ids.length) {
        errors.push(`${label}: evals.json contains duplicate eval IDs`);
      }
      for (const entry of parsed.evals) {
        if (!Array.isArray(entry.must_include) || !Array.isArray(entry.must_not_include)) {
          errors.push(`${label}: eval ${entry.id} must define must_include and must_not_include arrays`);
        }
      }
    }
    if (!parsed.scoring_rubric || typeof parsed.scoring_rubric !== "object") {
      errors.push(`${label}: evals.json must contain a scoring rubric`);
    } else {
      const weights = Object.values(parsed.scoring_rubric).map((entry) => entry.weight);
      if (weights.some((weight) => typeof weight !== "number" || !Number.isFinite(weight))) {
        errors.push(`${label}: every scoring-rubric entry must have a numeric weight`);
      } else {
        const total = weights.reduce((sum, weight) => sum + weight, 0);
        if (Math.abs(total - 1) > 1e-9) {
          errors.push(`${label}: scoring-rubric weights must sum to 1 (found ${total})`);
        }
      }
    }
  } catch (error) {
    errors.push(`${label}: evals.json is invalid JSON (${error.message})`);
  }
}

function checkOpenAiMetadata(skillDir, label) {
  const path = join(skillDir, "agents", "openai.yaml");
  if (!existsSync(path)) {
    errors.push(`${label}: missing recommended agents/openai.yaml metadata`);
    return;
  }
  const content = readUtf8(path, `${label}/agents/openai.yaml`);
  for (const field of ["display_name", "short_description", "default_prompt"]) {
    if (!new RegExp(`^\\s*${field}:\\s*\".+\"`, "m").test(content)) {
      errors.push(`${label}/agents/openai.yaml: missing quoted "${field}"`);
    }
  }
  if (!content.includes("$brand-agency")) {
    errors.push(`${label}/agents/openai.yaml: default_prompt must mention $brand-agency`);
  }
}

function checkBeastModeUltra(skillDir, label) {
  const path = join(skillDir, "references", "beast-mode-ultra.md");
  if (!existsSync(path)) {
    errors.push(`${label}: missing references/beast-mode-ultra.md`);
    return;
  }
  const content = readUtf8(path, `${label}/references/beast-mode-ultra.md`);
  const lines = content.split(/\r?\n/).length;
  if (lines < 500) {
    errors.push(`${label}/references/beast-mode-ultra.md: protocol is unexpectedly short (${lines} lines)`);
  }
  const requiredMarkers = [
    "HOST_COMPATIBILITY_AND_AUTHORITY",
    "RELENTLESS_COMPLETION_PROTOCOL",
    "STRUCTURED_PLANNING_PROTOCOL",
    "STRATEGIC_RESEARCH_PROTOCOL",
    "CREATIVITY_AMPLIFICATION_PROTOCOL",
    "RESOURCE_MAXIMIZATION_PROTOCOL",
    "ADVERSARIAL_INTELLIGENCE_PROTOCOL",
    "PHASE_1_MULTI_DIMENSIONAL_ANALYSIS",
    "PHASE_2_EVIDENCE_AND_DIVERGENCE",
    "PHASE_3_ADVERSARIAL_SYNTHESIS",
    "PHASE_4_IMPLEMENTATION_AND_REFINEMENT",
    "PHASE_5_COMPREHENSIVE_VERIFICATION",
    "UNCERTAINTY_PROTOCOL",
    "OBSTACLE_RESPONSE_PROTOCOL",
    "FINAL_VALIDATION_MATRIX",
    "BEAST MODE ULTRA IS ENGAGED"
  ];
  for (const marker of requiredMarkers) {
    if (!content.includes(marker)) {
      errors.push(`${label}/references/beast-mode-ultra.md: missing core protocol marker "${marker}"`);
    }
  }
}

function checkPublicText(path, content) {
  const label = relative(rootDir, path).replaceAll("\\", "/");
  const mojibake = /(?:\u00f0\u0178|\u00c3.|\u00c2.|\u00e2(?:\u20ac|\u201e|\u2122|\u0153|\u017e|\u2020|\u2021|\u2030|\u0160|\u2039|\u0152|\u017d|\u2018|\u2019|\u201c|\u201d|\u2022|\u2013|\u2014|\u02dc|\u0161|\u203a)|\u00ef\u00bf\u00bd|\uFFFD)/u;
  if (mojibake.test(content)) errors.push(`${label}: contains mojibake or a replacement character`);

  const sensitivePatterns = [
    { name: "Windows user path", regex: /[A-Za-z]:\\Users\\[^\\\s]+/ },
    { name: "macOS user path", regex: /\/Users\/[^/\s]+/ },
    { name: "Linux home path", regex: /\/home\/[^/\s]+/ },
    { name: "private key", regex: /BEGIN (?:RSA|OPENSSH|EC|DSA|PGP) PRIVATE KEY/ },
    { name: "GitHub token", regex: /\bgh[pousr]_[A-Za-z0-9_]{20,}\b/ },
    { name: "OpenAI-style secret", regex: /\bsk-[A-Za-z0-9_-]{20,}\b/ },
    { name: "AWS access key", regex: /\bAKIA[0-9A-Z]{16}\b/ }
  ];
  for (const pattern of sensitivePatterns) {
    if (pattern.regex.test(content)) errors.push(`${label}: contains a possible ${pattern.name}`);
  }

  const italianPhrases = [
    ["questo", "documento"].join(" "),
    ["sei", "il", "responsabile"].join(" "),
    ["sii", "estremamente"].join(" "),
    ["salva", "il", "file"].join(" "),
    ["leggi", "il", "file"].join(" "),
    ["vota", "zione"].join(""),
    ["identit", "à"].join("") + " di brand",
    ["ricerche", "da", "condurre"].join(" "),
    ["output", "richiesto"].join(" "),
    ["il", "tuo", "mandato"].join(" ")
  ];
  if (italianPhrases.some((phrase) => content.toLowerCase().includes(phrase))) {
    errors.push(`${label}: contains likely non-English instruction residue`);
  }
}

function checkLocalMarkdownLinks(path, content) {
  if (extname(path).toLowerCase() !== ".md") return;
  const label = relative(rootDir, path).replaceAll("\\", "/");
  const pattern = /!?\[[^\]]*\]\(([^)]+)\)/g;
  let match;
  while ((match = pattern.exec(content)) !== null) {
    let target = match[1].trim().replace(/^<|>$/g, "");
    if (/^(?:https?:|mailto:|#)/i.test(target)) continue;
    target = target.split("#", 1)[0];
    if (!target) continue;
    const absoluteTarget = resolve(dirname(path), decodeURIComponent(target));
    if (!existsSync(absoluteTarget)) {
      errors.push(`${label}: local Markdown link target does not exist: "${target}"`);
    }
  }
}

function checkSkillPortability(skillDir, files, label) {
  const skillText = files
    .filter((path) => textExtensions.has(extname(path).toLowerCase()))
    .map((path) => readUtf8(path, relative(rootDir, path)))
    .join("\n");

  const forbiddenDependencies = [
    ["vscode", "askQuestions"].join("_"),
    ["fetch", "webpage"].join("_"),
    ["sequential", "thinking"].join(""),
    ["agent", "Name"].join("") + ': "',
    [".claude", "skills"].join("/") + "/"
  ];
  for (const dependency of forbiddenDependencies) {
    if (skillText.includes(dependency)) {
      errors.push(`${label}: contains platform-specific dependency "${dependency}"`);
    }
  }

  if (/\[WORKSPACE_PATH\]\\|\\branding\\|branding\/brand-identity\/|brand-agency\/(?:context|research|debate|deliverables)\//.test(skillText)) {
    errors.push(`${label}: contains a legacy or non-portable generated-artifact path`);
  }

  const requiredPaths = [
    "<branding-root>/context/client-brief.md",
    "<branding-root>/context/engagement-plan.md",
    "<branding-root>/research/team-01-context-ecosystem.md",
    "<branding-root>/research/team-02-audiences-stakeholders.md",
    "<branding-root>/research/team-03-organization-strategy.md",
    "<branding-root>/research/team-04-category-culture-semiotics.md",
    "<branding-root>/research/team-05-verbal-identity.md",
    "<branding-root>/research/team-06-visual-identity.md",
    "<branding-root>/research/team-07-experience-touchpoints.md",
    "<branding-root>/research/team-08-communications-channels.md",
    "<branding-root>/research/team-09-activation-change.md",
    "<branding-root>/research/team-10-governance-risk-measurement.md",
    "<branding-root>/debate/round-01-conflict-map.md",
    "<branding-root>/debate/round-02-resolution.md",
    "<branding-root>/debate/round-03-red-team.md",
    "<branding-root>/debate/decisions.md",
    "<branding-root>/deliverables/00-deliverables-index.md",
    "<branding-root>/deliverables/01-brand-strategy-positioning.md",
    "<branding-root>/deliverables/02-audience-stakeholder-system.md",
    "<branding-root>/deliverables/03-verbal-identity-messaging.md",
    "<branding-root>/deliverables/04-visual-identity-logo-system.md",
    "<branding-root>/deliverables/05-brand-experience-applications.md",
    "<branding-root>/deliverables/06-communications-activation.md",
    "<branding-root>/deliverables/07-implementation-governance-measurement.md"
  ];
  const skillMd = readUtf8(join(skillDir, "SKILL.md"), `${label}/SKILL.md`);
  if (!skillMd.includes("references/beast-mode-ultra.md")) {
    errors.push(`${label}/SKILL.md: missing the built-in Beast Mode Ultra reference`);
  }
  if (!skillMd.includes("branding-<project-slug>/") || !skillMd.includes("branding/")) {
    errors.push(`${label}/SKILL.md: missing the canonical branding output-root convention`);
  }
  if (!/never create a directory literally named `<branding-root>`/i.test(skillMd)) {
    errors.push(`${label}/SKILL.md: must explain that <branding-root> is a placeholder`);
  }
  for (const requiredPath of requiredPaths) {
    if (!skillText.includes(requiredPath)) {
      errors.push(`${label}: missing canonical path "${requiredPath}"`);
    }
  }

  if (!/4,000 words/.test(skillMd) || !/7,000 words/.test(skillMd)) {
    errors.push(`${label}/SKILL.md: missing required report or deliverable length floor`);
  }
  if (!/at least three rounds/i.test(skillMd)) {
    errors.push(`${label}/SKILL.md: missing the minimum three-round debate requirement`);
  }

  for (const path of files.filter((file) =>
    relative(skillDir, file).replaceAll("\\", "/").startsWith("references/")
  )) {
    if (extname(path).toLowerCase() !== ".md") continue;
    const content = readUtf8(path, relative(rootDir, path));
    if (content.split(/\r?\n/).length > 100 && !/^## Contents$/m.test(content)) {
      errors.push(`${relative(rootDir, path)}: references longer than 100 lines need a Contents section`);
    }
  }
}

function checkReleaseAutomation() {
  const requiredFiles = [
    ".release-please-manifest.json",
    "release-please-config.json",
    ".github/workflows/validate.yml",
    ".github/workflows/release.yml",
    ".github/dependabot.yml",
    "scripts/check-version-sync.mjs"
  ];
  for (const relativePath of requiredFiles) {
    if (!existsSync(join(rootDir, relativePath))) {
      errors.push(`Release automation is missing "${relativePath}"`);
    }
  }

  const configPath = join(rootDir, "release-please-config.json");
  if (existsSync(configPath)) {
    try {
      const config = JSON.parse(readUtf8(configPath, "release-please-config.json"));
      const rootPackage = config.packages?.["."];
      if (config["release-type"] !== "node") {
        errors.push('release-please-config.json: "release-type" must be "node"');
      }
      if (config["include-v-in-tag"] !== true || config["include-component-in-tag"] !== false) {
        errors.push("release-please-config.json: tags must use the canonical vX.Y.Z format");
      }
      const evalUpdater = rootPackage?.["extra-files"]?.some((entry) =>
        entry?.type === "json"
        && entry?.path === "skills/brand-agency/evals/evals.json"
        && entry?.jsonpath === "$.version"
      );
      if (!evalUpdater) {
        errors.push("release-please-config.json: missing eval-version synchronization");
      }
    } catch (error) {
      errors.push(`release-please-config.json: invalid JSON (${error.message})`);
    }
  }

  const workflowsDir = join(rootDir, ".github", "workflows");
  if (existsSync(workflowsDir)) {
    for (const path of walkFiles(workflowsDir)) {
      if (![".yml", ".yaml"].includes(extname(path).toLowerCase())) continue;
      const content = readUtf8(path, relative(rootDir, path));
      const actionPattern = /^\s*uses:\s*([^./\s][^@\s]*)@([^\s#]+)/gm;
      let match;
      while ((match = actionPattern.exec(content)) !== null) {
        if (!/^[a-f0-9]{40}$/.test(match[2])) {
          errors.push(`${relative(rootDir, path)}: action "${match[1]}" must be pinned to a full commit SHA`);
        }
      }
    }
  }
}

if (!existsSync(skillsDir) || !statSync(skillsDir).isDirectory()) {
  errors.push('Expected a "skills/" directory at repository root');
} else {
  const skillDirs = findSkillDirs(skillsDir);
  if (skillDirs.length === 0) errors.push("No skills/*/SKILL.md found");

  for (const skillDir of skillDirs) {
    const label = relative(rootDir, skillDir).replaceAll("\\", "/");
    const files = walkFiles(skillDir);
    const skillMd = readUtf8(join(skillDir, "SKILL.md"), `${label}/SKILL.md`);
    const frontmatter = parseFrontmatter(skillMd, label);
    if (frontmatter) checkFrontmatter(frontmatter, label);
    checkReferencedFiles(skillMd, skillDir, label);
    checkEvals(skillDir, label);
    checkOpenAiMetadata(skillDir, label);
    checkBeastModeUltra(skillDir, label);
    checkSkillPortability(skillDir, files, label);
  }
}

for (const path of walkFiles(rootDir)) {
  if (!textExtensions.has(extname(path).toLowerCase())) continue;
  const content = readUtf8(path, relative(rootDir, path));
  checkPublicText(path, content);
  checkLocalMarkdownLinks(path, content);
}

const readmePath = join(rootDir, "README.md");
if (existsSync(readmePath)) {
  const readme = readUtf8(readmePath, "README.md");
  if (!readme.includes("[!WARNING]") || !/high-token/i.test(readme)) {
    errors.push("README.md: missing prominent high-token warning");
  }
}

const gitignorePath = join(rootDir, ".gitignore");
if (!existsSync(gitignorePath)) {
  errors.push(".gitignore: file is missing");
} else {
  const gitignore = readUtf8(gitignorePath, ".gitignore");
  if (!gitignore.includes("/branding/") || !gitignore.includes("/branding-*/")) {
    errors.push('.gitignore: missing canonical generated-output patterns "/branding/" and "/branding-*/"');
  }
}

checkReleaseAutomation();

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} problem(s):\n`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("All skills passed structural, portability, language, encoding, and public-release validation.");
