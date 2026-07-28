# Brand Agency

**An Agent Skill for running a large, evidence-backed brand identity engagement through ten research workstreams, iterative debate, and seven implementation-ready deliverables.**

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Validate](https://github.com/simone-sestili/brand-agency-skill/actions/workflows/validate.yml/badge.svg)](https://github.com/simone-sestili/brand-agency-skill/actions/workflows/validate.yml)
[![GitHub Release](https://img.shields.io/github/v/release/simone-sestili/brand-agency-skill)](https://github.com/simone-sestili/brand-agency-skill/releases)
[![Agent Skill](https://img.shields.io/badge/spec-SKILL.md-6e56cf.svg)](skills/brand-agency/SKILL.md)

## What it does

Most one-pass branding prompts jump from a short brief to a logo idea, a palette, and generic voice advice. Brand Agency separates the work into auditable phases, driven entirely by the installed, read-only skill package shown above:

- **`SKILL.md`** routes each phase to the reference file it needs.
- **A bundled iteration engine** (`references/beast-mode-ultra.md`, internally named Beast Mode Ultra) applies multi-approach, adversarial, iterative execution — with live web research when the host agent has it — to every substantial role: research, debate, and the final deliverables, not just one step.
- **Ten research workstreams run in three dependency batches (A → B → C)**; within a batch, every team's agent runs at the same time via specialist subagents when the host supports them, so up to 10 agents can be working in parallel at once.
- **The debate loop genuinely iterates**: Round 1 conflict map → Round 2 resolution → Round 3 red team is the minimum, and the convergence gate keeps sending the process back through an extra targeted round for as long as a critical issue remains unresolved — not a fixed three passes.
- **`<branding-root>/` is the engagement's final output**, not a scratch folder: every context, research, debate, and deliverable file the engagement produces is written there, kept separate from the read-only skill package.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/architecture-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/architecture-light.png">
    <img alt="Brand Agency architecture and workflow: the read-only skill package (SKILL.md, an iteration engine that runs adversarial multi-pass execution with web search in every phase, references/, adapters/evals) drives a live engagement — onboarding, Research x10 running 10 agents at once across batches A-B-C, then a debate loop (Round 1-2, Red Team Round 3, a Resolved? gate) whose bold pink loop arrows send the process back into Re-Debate for as long as issues stay unresolved, before a final <branding-root>/ output." src="docs/assets/architecture-light.png" width="820">
  </picture>
</p>
<p align="center"><sub>Static overview of the skill package and the engagement it drives · open <a href="docs/architecture.html">docs/architecture.html</a> locally for the interactive version (pan/zoom, theme toggle, guided views).</sub></p>

The workflow:

1. Normalizes the brief without assuming a sector, business model, stage, geography, currency, or channel.
2. Activates the built-in Beast Mode Ultra protocol for maximum-depth, multi-approach, adversarial, and iterative execution.
3. Runs ten research workstreams with at least 4,000 words per report.
4. Runs at least three debate rounds and additional targeted rounds until critical decisions converge or require client authority.
5. Produces seven final deliverables of at least 7,000 words each.
6. Records evidence, alternatives, dissent, risks, owners, and validation requirements.

> [!WARNING]
> **This is intentionally a high-token, high-effort skill for major engagements.** Its required minimums alone are ten research reports of at least 4,000 words and seven final deliverables of at least 7,000 words: more than 89,000 words before debate transcripts, citations, revisions, and the final index. A complete run can exceed 100,000 output tokens, require multiple context windows or turns, and incur substantial model, research, and tool costs. Confirm that the project warrants this scale before running the full workflow.

## Install

```bash
npx skills add simone-sestili/brand-agency-skill --skill brand-agency
```

Alternatively, copy `skills/brand-agency` into the skill directory recognized by your agent and follow that host's skill-discovery instructions.

## Use

Describe the large engagement in ordinary language:

> We need a complete rebrand for a mature organization operating across physical locations, services, publications, digital touchpoints, and several stakeholder groups. Preserve valuable existing equity and create an implementation and governance plan.

For an underspecified request, the skill gathers the missing context before research.

## Validation

Run:

```bash
npm run validate
```

The validator checks skill structure, referenced files, eval JSON, canonical paths, forbidden platform-specific dependencies, non-English residue markers, mojibake, and common sensitive-data patterns.

## Designed for many kinds of entities

The skill can adapt to:

- products and services;
- startups, growth companies, mature organizations, mergers, and portfolio changes;
- manufacturers and physical product portfolios;
- nonprofits, public bodies, institutions, and membership organizations;
- places, events, venues, cultural projects, and educational initiatives;
- personal brands and expert-led organizations;
- digital, physical, spatial, service, editorial, packaging, environmental, internal, and hybrid experiences.

It uses relationship-neutral concepts such as audiences and stakeholders instead of forcing every project into a customer, conversion, pricing, launch, or venture-funding model.

## Agent and platform compatibility

The skill does not require a separately installed custom agent, a specific coding agent, or named tools. Beast Mode Ultra is bundled as a reference and loaded as an inline operating protocol by the active agent or each specialist worker.

- With specialist workers or subagents, independent workstreams can run in parallel within host limits.
- Without specialist workers, the primary agent runs the same workstreams sequentially.
- With a structured question tool, the interview can use it.
- Without one, the agent asks the questions in chat.
- With web access, reports use current external evidence.
- Without web access, reports use supplied materials and disclose evidence gaps.

The procedure is designed for Codex, Claude Code, Cursor, Copilot-style environments, OpenCode, and other tools that support the Agent Skills convention, subject to each host's capabilities and policies.

## Canonical output structure

All generated project artifacts use project-relative, POSIX-style paths:

```text
branding-<project-slug>/     # preferred when the project has a stable name
|-- context/
|-- research/
|-- debate/
|-- deliverables/
```

If no usable project name exists, the fallback root is `branding/`. The skill selects the root once, records it in the engagement plan, and uses it consistently. For example, a project named "North Harbor" writes to `branding-north-harbor/`.

Detailed filenames are defined in [`SKILL.md`](skills/brand-agency/SKILL.md). Output directories are created at the active project workspace root. The installed `skills/brand-agency/` directory remains read-only and contains instructions and reusable resources only.

## Repository structure

```text
skills/brand-agency/
|-- SKILL.md
|-- agents/
|   |-- openai.yaml
|-- references/
|   |-- methodology.md
|   |-- agent-operating-guidelines.md
|   |-- beast-mode-ultra.md
|   |-- client-interview.md
|   |-- team-prompts.md
|   |-- debate-protocol.md
|   |-- document-templates.md
|-- assets/
|   |-- brand-questionnaire-template.md
|-- evals/
    |-- evals.json
```

## Quality floors

Research reports:

- at least 4,000 words each;
- explicit separation of facts, evidence, interpretations, recommendations, assumptions, and unknowns;
- current citations with access dates when research tools are available;
- ten strategic insights and debate implications.

Final deliverables:

- at least 7,000 words each;
- implementation-ready detail appropriate to the actual media;
- traceability to research and the decision register;
- consistent rules across strategy, verbal, visual, experience, activation, and governance;
- no unfilled placeholders.

Length is a floor, not a substitute for relevance or evidence.

## Versioning and releases

`package.json` is the repository's machine-readable project manifest. This repository does not publish an npm library: `"private": true` prevents accidental npm publication. The file instead provides:

- the canonical release version;
- the Node.js compatibility range;
- stable validation commands for local use and CI;
- repository metadata consumed by release automation.

The release system uses [Release Please](release-please-config.json), Semantic Versioning, and Conventional Commits:

| Merged commit | Version effect |
|---|---|
| `fix: correct output-path validation` | Patch |
| `feat: add a new generalized workstream capability` | Minor |
| `feat!: change the public skill contract` or `BREAKING CHANGE:` | Major |
| `docs:`, `test:`, `ci:`, `chore:` | No release by themselves |

The automated flow is:

1. CI validates every pull request and push on Node.js 22 and 24.
2. After releasable commits reach `main`, Release Please creates or updates a release pull request.
3. That pull request synchronizes `package.json`, `.release-please-manifest.json`, the eval version, and `CHANGELOG.md`.
4. Merging the release pull request creates the matching `vX.Y.Z` Git tag and GitHub Release.
5. The release workflow verifies tag/version equality and attaches a reproducible `brand-agency-X.Y.Z.tar.gz` archive plus its SHA-256 checksum.

Do not manually edit release versions during the normal flow. To request an explicit version, use a Conventional Commit with a `Release-As: X.Y.Z` footer.

Repository administrators must enable **Settings → Actions → General → Workflow permissions → Allow GitHub Actions to create and approve pull requests**. The workflow works with `GITHUB_TOKEN`; configuring a `RELEASE_PLEASE_TOKEN` from a GitHub App or appropriately scoped fine-grained token also allows workflows to run on release pull requests created by the automation.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © Simone Sestili
