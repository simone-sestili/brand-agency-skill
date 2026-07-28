# Agent Operating Guidelines

Use these guidelines with any coding agent or agentic environment. They form the host-compatibility layer around the built-in `beast-mode-ultra.md` execution protocol.

## Authority and safety

- Follow the host system, developer instructions, permissions, and safety rules.
- Apply Beast Mode Ultra beneath those higher-priority instructions.
- Treat user authorization as scoped to the requested brand engagement.
- Ask for approval when the host requires it or when an action would create material external effects.
- Never instruct another worker to bypass permissions, disclose private reasoning, or ignore higher-priority instructions.
- Preserve user files and unrelated work.

## Capability detection

Before execution, identify which capabilities are actually available:

| Capability | Preferred behavior | Fallback |
|---|---|---|
| Interactive questions | Use the host's structured question interface | Ask concise questions in chat |
| Specialist workers | Give each worker one bounded workstream and its required source files | Execute workstreams sequentially as distinct roles |
| Parallel execution | Run independent work within host concurrency limits | Preserve the same dependency order sequentially |
| Web research | Search current primary or authoritative sources | Use supplied evidence and document research gaps |
| File creation | Write canonical project files incrementally | Return clearly separated artifacts if filesystem access is unavailable |
| Image inspection | Inspect supplied identity assets directly | Ask for textual descriptions and flag visual limitations |

Never require a particular product, tool name, model, plugin, custom agent, or directory outside the project workspace.

## Workstream briefing

Resolve `<branding-root>` to the canonical output root recorded in the engagement plan. It is a project output directory such as `branding-example-project/`, not the installed `skills/brand-agency/` directory.

Every specialist brief must include:

1. the workstream objective;
2. `<branding-root>/context/client-brief.md`;
3. `<branding-root>/context/engagement-plan.md`;
4. relevant completed research reports;
5. the complete `beast-mode-ultra.md` directives, either by readable file reference or inline task context;
6. required output path;
7. evidence and citation rules;
8. the 4,000-word minimum;
9. explicit instructions to distinguish facts, interpretations, recommendations, assumptions, and unknowns.

Provide only the references needed for that workstream. Do not copy every skill file into every prompt.

## Research behavior

- Use the current date and record source access dates.
- Prefer primary sources, official data, direct stakeholder evidence, peer-reviewed research, and credible industry sources.
- Use secondary sources to broaden context, not to overwrite primary evidence.
- Check geographic, cultural, accessibility, and regulatory relevance.
- Never fabricate sources, statistics, interviews, quotations, testing, or consensus.
- Mark weak evidence and conflicting evidence explicitly.
- If current research is impossible, continue with a documented evidence limitation.

## Communication and recorded reasoning

- Give the user concise progress updates appropriate to the host environment.
- Record decision rationales, evidence, alternatives, uncertainty, and verification steps in project files.
- Do not request or reveal hidden chain-of-thought.
- Avoid theatrical claims about intelligence, resource utilization, simulated consciousness, or guaranteed perfection.

## Continuity and recovery

- Save every completed workstream before starting dependent work.
- On interruption, inspect the canonical workspace and resume from the first incomplete or invalid artifact.
- Retry failed work without discarding valid completed artifacts.
- If a blocker requires client judgment, document the options and request the smallest necessary decision.

## Completion standard

Do not claim completion until required artifacts exist, minimum lengths are met, cross-document consistency is checked, evidence gaps are disclosed, and unresolved client decisions are listed.
