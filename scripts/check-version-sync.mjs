#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");

function readJson(relativePath) {
  const path = join(rootDir, relativePath);
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    console.error(`${relativePath}: ${error.message}`);
    process.exit(1);
  }
}

const packageJson = readJson("package.json");
const releaseManifest = readJson(".release-please-manifest.json");
const evals = readJson("skills/brand-agency/evals/evals.json");
const version = packageJson.version;
const semverPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
const errors = [];

if (typeof version !== "string" || !semverPattern.test(version)) {
  errors.push(`package.json has an invalid Semantic Version: ${JSON.stringify(version)}`);
}
if (releaseManifest["."] !== version) {
  errors.push(`.release-please-manifest.json has ${JSON.stringify(releaseManifest["."])} but package.json has ${JSON.stringify(version)}`);
}
if (evals.version !== version) {
  errors.push(`skills/brand-agency/evals/evals.json has ${JSON.stringify(evals.version)} but package.json has ${JSON.stringify(version)}`);
}

const explicitTag = process.argv[2];
const environmentTag = process.env.GITHUB_REF_TYPE === "tag" ? process.env.GITHUB_REF_NAME : undefined;
const tag = explicitTag || environmentTag;
if (tag && tag !== `v${version}`) {
  errors.push(`Git tag ${JSON.stringify(tag)} does not match package version ${JSON.stringify(`v${version}`)}`);
}

if (errors.length > 0) {
  console.error(`Version synchronization failed with ${errors.length} problem(s):\n`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Version synchronization passed: package, release manifest, evals${tag ? `, and tag ${tag}` : ""} use ${version}.`);
