# Brand Agency

**An Agent Skill that runs a full branding agency's process — 10 specialist teams, a structured debate, and 7 production-ready deliverables — from a single prompt.**

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Validate](https://github.com/simone-sestili/brand-agency-skill/actions/workflows/validate.yml/badge.svg)](https://github.com/simone-sestili/brand-agency-skill/actions/workflows/validate.yml)
[![Agent Skill](https://img.shields.io/badge/spec-SKILL.md-6e56cf.svg)](skills/brand-agency/SKILL.md)

---

## The problem this solves

Ask an LLM for "a brand identity for my project" and you get a plausible-sounding logo concept, three color hex codes, and a paragraph of tone-of-voice advice — all produced in one pass, with no research, no cross-checking, and no way to tell *why* any of it was chosen.

**Brand Agency** is an [Agent Skill](https://code.claude.com/docs/en/skills) that instead structures that work the way a real agency would: independent specialists research in parallel, their conflicting recommendations get argued out and voted on in the open, and only then does the studio ship final deliverables — each one traceable back to a specific decision. Every intermediate artifact is written to disk, so the process survives long context windows and leaves a paper trail a client (or a reviewer) can actually audit.

## How it works

```mermaid
flowchart TD
    A["Client interview\n10 strategic questions"] --> B["product-marketing-context.md"]
    B --> C1["Batch A · parallel\nTeam 01 Market & Competitive Intel\nTeam 02 Target Audience & UX\nTeam 03 Brand Strategy & Positioning"]
    C1 --> C2["Batch B · parallel\nTeam 04 Logo Strategy\nTeam 05 Visual Identity System\nTeam 06 Tone of Voice & Copy"]
    C2 --> C3["Batch C · parallel\nTeam 07 Digital Marketing\nTeam 08 Social Media\nTeam 09 Product Marketing & UX\nTeam 10 Launch Strategy & GTM"]
    C3 --> D["Cross-team debate\n20+ critique/response exchanges\nvoted 1-10 by 10 experts"]
    D --> E["7 final documents\nstrategy · logo · visual system\ntone of voice · UI kit · social kit · launch plan"]
```

1. **Client interview** — 10 structured questions (archetype, references, anti-references, color instinct, priority deliverables…) captured into `product-marketing-context.md` before any research starts. Vague prompts like *"brand for my app"* trigger the interview instead of a guess.
2. **10 research teams, 3 dependency-ordered batches** — each team works independently, cites its sources, and writes a ≥4,000-word report to `branding/research/`. Later batches read earlier reports, so visual and marketing teams build on validated strategy rather than re-deriving it.
3. **Structured debate** — a dedicated pass reads all 10 reports and simulates the 10 team leads arguing: every contested call (palette, archetype, pricing model…) gets at least two rounds of critique and a recorded vote. Output is a single `debate-round-1.md` — the source of truth every final document must cite.
4. **7 final deliverables** — brand strategy & manifesto, logo rationale, visual identity system (with real CSS tokens), tone-of-voice guide, a UI kit, a social media kit, and a launch strategy/pitch deck. Each is ≥7,000 words of production-ready content — real hex codes, real copy, real campaign briefs, not placeholders.

Every step is written to a file rather than kept in the model's context, which is both a context-management trick and the mechanism that makes the process auditable: nothing in the final documents is invented on the spot, everything traces back to a research finding or a debate vote.

## What's actually in the repo

```
skills/brand-agency/
├── SKILL.md                          # entry point: triggers, phases, quality bars
├── references/
│   ├── methodology.md                # why the process is shaped this way
│   ├── client-interview.md           # the 10-question framework
│   ├── team-prompts.md               # briefing template for each research team
│   ├── debate-protocol.md            # exchange/voting rules for Phase 2
│   ├── document-templates.md         # exact structure of each final deliverable
│   └── beast-mode-ultra.md           # subagent operating directives
├── assets/
│   └── brand-questionnaire-template.md
└── evals/
    └── evals.json                    # 5 scenarios + weighted scoring rubric
```

### Companion skills, installed on demand

The workflow leans on more focused skills for individual deliverables (paid ads, CRO, launch strategy, pricing…). Rather than vendoring copies of them, it checks whether they're installed and, if not, tells the user how to add them — so the skill works standalone but improves automatically alongside a richer skill ecosystem, without ever shipping stale duplicates.

| Tier | Skills |
|---|---|
| Critical | `product-marketing-context`, `launch-strategy`, `paid-ads`, `social-content`, `ad-creative`, `content-strategy` |
| Important | `page-cro`, `onboarding-cro`, `signup-flow-cro`, `pricing-strategy`, `referral-program` |
| Useful | `lead-magnets`, `free-tool-strategy`, `paywall-upgrade-cro`, `popup-cro`, `marketing-psychology` |

All of the above come from [marketingskills](https://github.com/coreyhaines31/marketingskills) by [Corey Haines](https://corey.co) — an independent, MIT-licensed skill collection, not affiliated with this project. Install the ones you need the same way you installed this skill:

```bash
npx skills add coreyhaines31/marketingskills --skill paid-ads content-strategy page-cro
# or the whole collection as a Claude Code plugin:
/plugin marketplace add coreyhaines31/marketingskills
/plugin install marketing-skills
```

### Built-in evals

`evals/evals.json` defines 5 test prompts — a direct request, a vague one-liner, an Italian-language brief (the process matches the client's operating language), a B2B/SaaS case, and a rebrand with existing constrained assets — each with `must_include` / `must_not_include` behavioral assertions and a 5-dimension weighted rubric (interview quality, context capture, research coverage, debate quality, final-document completeness). It's the same shape as a bug report, which is why [CONTRIBUTING.md](CONTRIBUTING.md) asks new issues to be filed that way.

## Install

```bash
npx skills add simone-sestili/brand-agency-skill
```

This pulls `skills/brand-agency` into your agent's skills directory (Claude Code, Cursor, Codex CLI, OpenCode, or any tool built on the [Agent Skills](https://code.claude.com/docs/en/skills) convention). To target just this skill explicitly in a multi-skill install:

```bash
npx skills add simone-sestili/brand-agency-skill --skill brand-agency
```

## Use it

Once installed, just describe what you need — no special syntax:

> I need a complete brand identity for my fintech app "Presto" — it helps Italian freelancers get paid faster. We're pre-launch, no visual identity yet.

The skill triggers on requests for a *brand identity*, *visual identity*, *brand strategy*, *design system*, or *full brand package* — including underspecified ones like *"brand my product"*, where it runs the interview instead of guessing.

## Design decisions worth calling out

- **Disk over context window.** Every research report, the full debate transcript, and every final document is a file, not a chat turn — the process scales to a 10-team, multi-week-equivalent workload without ever needing all of it in memory at once.
- **Debate before synthesis.** Contradictions between specialists (which *will* happen — a color team and a strategy team won't always agree) are resolved through recorded argument and vote, not silently overwritten by whichever team ran last.
- **Explicit quality gates, not vibes.** Word-count minimums, a mandatory "10 Strategic Insights" section per report, and a "does every decision cite its debate vote" checklist in `methodology.md` turn "make it good" into something checkable.
- **Degrade gracefully, don't fail.** Missing a companion skill doesn't stop the process — it just narrows that section to general knowledge while nudging the user toward the one-line install command for the specialist skill.
- **Tested like software, not just prompted.** The eval suite exists specifically to catch regressions like "skipped the interview" or "only wrote 2 of 10 research reports" before they ship.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Short version: `npm run validate` checks that `SKILL.md`'s frontmatter and file references are intact before you open a PR.

## License

[MIT](LICENSE) © Simone Sestili
