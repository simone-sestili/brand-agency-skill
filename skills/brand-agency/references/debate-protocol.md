# Iterative Debate and Convergence Protocol

## Contents

- Purpose
- Participants and evidence
- Round 1: Conflict map
- Round 2: Resolution
- Round 3: Red team
- Additional rounds
- Convergence rules
- Decision register
- Final checks

## Purpose

Use debate to expose contradictions and test recommendations before final synthesis. Debate is a structured decision method, not evidence that simulated experts conducted real stakeholder validation.

Use the ten workstream roles as participants. Do not assign fictional names or personalities. A moderator facilitates, checks evidence, and records outcomes without pretending to be an independent research participant.

Apply `beast-mode-ultra.md` to the moderator and every participating role. Its adversarial intelligence and iterative-refinement phases are mandatory throughout debate.

Resolve `<branding-root>` to the dedicated project output directory recorded in the engagement plan. Never write debate artifacts into `skills/brand-agency/`.

## Participants and evidence

Each workstream role must:

- represent the evidence and constraints in its report;
- challenge other reports when claims conflict or lack support;
- acknowledge stronger contrary evidence;
- identify implementation and validation needs;
- avoid defending a recommendation merely because it originated in that workstream.

The moderator must:

- read all ten reports before Round 1;
- link every issue to report sections or client facts;
- separate evidence conflict from value judgment;
- prevent majority voting from overriding a binding client constraint;
- keep unresolved issues visible;
- ask the client only when the decision requires authority, values, proprietary facts, or risk acceptance that the agent cannot supply.

## Round 1: Conflict map

**Output:** `<branding-root>/debate/round-01-conflict-map.md`

Identify:

1. cross-report agreements;
2. direct contradictions;
3. incompatible recommendations;
4. unsupported claims;
5. hidden assumptions;
6. missing evidence;
7. client-input conflicts;
8. cultural, accessibility, legal, technical, operational, or financial risks;
9. dependencies between decisions;
10. decisions that can be deferred.

Use this issue format:

```markdown
## Issue D-01: Short decision title

- Decision class: strategic / verbal / visual / experience / activation / governance
- Source positions:
  - Team NN, section: position and evidence
  - Team NN, section: position and evidence
- Binding constraints:
- Evidence strength:
- Nature of conflict: evidence / interpretation / feasibility / values / authority
- Options to carry into Round 2:
- Missing evidence:
```

Prioritize issues:

- **Critical:** changes the core identity, architecture, promise, name, primary visual system, or legal/cultural acceptability.
- **Major:** changes a high-priority touchpoint, rollout, audience relationship, or governance model.
- **Minor:** can be resolved during document production without changing the system.

## Round 2: Resolution

**Output:** `<branding-root>/debate/round-02-resolution.md`

Conduct at least 20 substantive critique-response exchanges across Critical and Major issues. An exchange must contain:

1. a specific proposal;
2. a critique linked to evidence or a constraint;
3. a response that addresses the critique;
4. an alternative or revision when warranted;
5. a provisional outcome.

For each issue, evaluate options on:

| Criterion | Question |
|---|---|
| Evidence | How strong and relevant is the supporting evidence? |
| Strategic alignment | Does it advance the engagement objective and credible value? |
| Audience and stakeholder fit | Does it serve priority relationships without avoidable exclusion? |
| Distinctiveness | Is it meaningfully recognizable in context? |
| Coherence | Does it work with the rest of the emerging system? |
| Feasibility | Can the client implement and maintain it? |
| Risk | Are legal, cultural, accessibility, reputation, and operational risks acceptable? |
| Resilience | Can it survive expected change? |

Record a provisional decision as:

- accepted;
- accepted with conditions;
- needs evidence;
- needs client decision;
- rejected;
- deferred.

If a vote helps compare options, each of the ten workstream roles may score or rank them. Record the distribution and dissent. Never describe a simulated vote as user research, market validation, or expert consensus.

## Round 3: Red team

**Output:** `<branding-root>/debate/round-03-red-team.md`

Assume every provisional decision may be wrong. Test the complete emerging system against:

- contradiction with the client brief;
- weak or stale evidence;
- category imitation;
- cultural or linguistic misinterpretation;
- accessibility failure;
- exclusion of a relevant stakeholder;
- overdependence on one channel, technology, personality, trend, or supplier;
- operational and production infeasibility;
- internal culture mismatch;
- architecture and naming breakdown;
- legal, claims, privacy, or reputation exposure;
- environmental impact;
- failure in a crisis or hostile context;
- inconsistency across verbal, visual, experience, and activation systems;
- inability to govern or measure the system;
- future change in markets, leadership, offering, or organization.

For each defect, specify severity, affected provisional decisions, evidence, proposed correction, owner, and validation method.

## Additional rounds

Run `<branding-root>/debate/round-N-targeted-resolution.md` when:

- Round 3 finds a Critical or Major defect;
- a Critical decision remains in "needs evidence" or "needs client decision";
- new evidence materially changes a provisional decision;
- two final deliverables would otherwise encode incompatible rules;
- the client rejects or changes a binding decision.

Each targeted round must state:

- the exact unresolved issues;
- new evidence or client input;
- critiques and responses;
- changed and unchanged decisions;
- remaining risks;
- whether convergence is now achieved.

There is no fixed maximum number of rounds. Do not create redundant rounds after convergence.

## Convergence rules

A decision converges only when:

- it does not violate a binding client fact or constraint;
- its evidence level is recorded;
- its rationale and alternatives are documented;
- Critical objections are resolved or explicitly accepted by the authorized client;
- it is coherent with connected decisions;
- implementation feasibility is credible;
- validation needs and owners are assigned;
- dissent and limitations remain visible.

If convergence depends on unavailable client authority, stop that decision at "needs client decision" and continue all unaffected work.

## Decision register

**Output:** `<branding-root>/debate/decisions.md`

Use:

```markdown
# Brand Decision Register

## Engagement
- Entity:
- Date:
- Debate rounds completed:
- Client decisions incorporated:

## Decision D-01: Short title
- Status:
- Decision:
- Applies to:
- Evidence:
- Rationale:
- Alternatives considered:
- Dissent or limitations:
- Dependencies:
- Risks and mitigations:
- Validation required:
- Owner:
- Source rounds:
- Source reports:

## Open client decisions
| ID | Question | Options | Consequence of delay | Required authority |
|---|---|---|---|---|

## Deferred decisions
| ID | Trigger date or condition | Interim rule | Owner |
|---|---|---|---|
```

This file is binding for final deliverables. If later evidence changes a decision, run another targeted round and append a dated revision. Do not silently overwrite decision history.

## Final checks

Before final production, verify:

- all ten reports were read;
- at least three rounds exist;
- at least 20 substantive exchanges were recorded;
- every Critical and Major issue has a status;
- every red-team defect has a disposition;
- the decision register links to evidence and debate rounds;
- open client decisions are explicit;
- no simulated vote is presented as empirical validation;
- final-document teams can identify one binding source of truth.
