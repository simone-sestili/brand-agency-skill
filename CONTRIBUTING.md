# Contributing

This repository holds a single Agent Skill: [`skills/brand-agency`](skills/brand-agency). Contributions of any size are welcome — corrections to a template, a new companion skill, a sharper client-interview question, an extra eval case.

## Before you open a PR

1. Run the structural validator: `npm run validate`. It checks that `SKILL.md` has the required frontmatter and that every file it references (`references/...`, `assets/...`) actually exists.
2. If you change the workflow itself (phases, teams, quality bars), update `references/methodology.md` and `evals/evals.json` together — the eval prompts and rubric should keep matching the process described in the skill.
3. If a useful companion skill exists (in [marketingskills](https://github.com/coreyhaines31/marketingskills) or elsewhere), add it to the tiered table in `SKILL.md` (Step 1) so agents know it exists and how to install it — don't vendor a copy of it into this repo.

## Where things live

| Change you want to make | File to edit |
|---|---|
| What triggers the skill, the phase overview | `skills/brand-agency/SKILL.md` |
| The rationale behind the process design | `skills/brand-agency/references/methodology.md` |
| The client-interview question set | `skills/brand-agency/references/client-interview.md` |
| How a research team is briefed | `skills/brand-agency/references/team-prompts.md` |
| The cross-team debate rules | `skills/brand-agency/references/debate-protocol.md` |
| The structure of a final deliverable | `skills/brand-agency/references/document-templates.md` |
| The tiered companion-skills list (install commands, not copies) | `skills/brand-agency/SKILL.md` (Step 1) |
| Test prompts and pass/fail criteria | `skills/brand-agency/evals/evals.json` |

## Style

- Keep instructions imperative and unambiguous — this file is read by an agent, not a person, so prefer explicit steps over prose that assumes judgment calls.
- Every new reference file must be linked from `SKILL.md`'s "Step 0" table, otherwise it will never get read.
- Don't add a new phase or team without also adding at least one eval case that exercises it.

## Reporting an issue

Open a GitHub issue describing the prompt you used and the behavior you observed vs. expected — that's exactly the shape of an entry in `evals.json`, so a good bug report often doubles as a ready-made eval.
