# Contributing

This repository contains the public `brand-agency` Agent Skill. Contributions that improve evidence quality, sector neutrality, platform portability, accessibility, localization, or evaluation coverage are welcome.

## Before opening a pull request

1. Run `npm run validate`.
2. Keep the entire repository in English.
3. Use project-relative POSIX-style paths under `branding-<project-slug>/`, or the `branding/` fallback when no usable project name exists. Never place generated artifacts in `skills/brand-agency/`.
4. Do not require a named coding agent, custom agent, tool, plugin, model, operating system, or personal directory.
5. Do not add client data, real confidential projects, credentials, personal paths, or generated engagement artifacts.
6. Keep research reports at a minimum of 4,000 words and final deliverables at a minimum of 7,000 words.
7. Update `evals/evals.json` whenever workflow behavior changes.
8. Add or update an eval when fixing a generalization or portability defect.
9. Use Conventional Commit subjects so release automation can determine the correct Semantic Version.
10. Do not manually change `package.json`, `.release-please-manifest.json`, `CHANGELOG.md`, or the eval version during the normal release flow.

## Commit and release conventions

Use:

- `fix:` for a backward-compatible correction that should produce a patch release;
- `feat:` for a backward-compatible capability that should produce a minor release;
- `type!:` or a `BREAKING CHANGE:` footer for an incompatible change that should produce a major release;
- `docs:`, `test:`, `ci:`, `build:`, or `chore:` for changes that should not create a release by themselves.

Release Please maintains a release pull request from commits merged into `main`. Review and merge that pull request to synchronize all version files, update the changelog, create the matching `vX.Y.Z` tag and GitHub Release, and publish the verified skill archive. Use `Release-As: X.Y.Z` in a commit footer only when an explicit release version is required.

## File map

| Change | File |
|---|---|
| Triggering, phase flow, canonical paths, quality gates | `skills/brand-agency/SKILL.md` |
| Engagement design and evidence model | `skills/brand-agency/references/methodology.md` |
| Host capability detection and fallbacks | `skills/brand-agency/references/agent-operating-guidelines.md` |
| High-intensity iterative execution protocol | `skills/brand-agency/references/beast-mode-ultra.md` |
| Client context questions | `skills/brand-agency/references/client-interview.md` |
| Ten research workstreams | `skills/brand-agency/references/team-prompts.md` |
| Debate rounds and convergence | `skills/brand-agency/references/debate-protocol.md` |
| Seven final deliverables | `skills/brand-agency/references/document-templates.md` |
| Asynchronous questionnaire | `skills/brand-agency/assets/brand-questionnaire-template.md` |
| Behavioral scenarios and scoring | `skills/brand-agency/evals/evals.json` |
| Public presentation and resource warning | `README.md` |
| Automated checks | `scripts/validate-skill.mjs` |

## Writing rules

- Write instructions in clear imperative language.
- Prefer capability descriptions over product-specific tool names.
- Use neutral terms until the client context establishes a more precise relationship.
- Mark examples as examples and keep them sector-diverse.
- Never present simulated debate, personas, or role-play as primary research.
- Preserve Beast Mode Ultra's multi-approach exploration, adversarial analysis, iterative refinement, and completion validation while keeping it subordinate to host policies and permissions.
- Avoid fixed dates, currencies, markets, channels, technologies, or organization stages.
- Keep references directly discoverable from `SKILL.md`.
- Add a contents list to reference files longer than 100 lines.
- Record evidence limits and decisions instead of requesting private chain-of-thought.

## Reporting an issue

Include:

- the user prompt or scenario;
- the relevant host capabilities;
- expected behavior;
- observed behavior;
- any generated artifact that demonstrates the problem;
- whether the issue concerns generalization, evidence, portability, paths, debate convergence, or output consistency.
