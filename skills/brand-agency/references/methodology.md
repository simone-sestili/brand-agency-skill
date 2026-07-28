# Brand Agency Methodology

## Contents

- Engagement model
- Evidence model
- Adaptation model
- Ten-workstream structure
- Iterative synthesis
- Quality requirements
- Language and localization
- Continuity and recovery

## Engagement model

Use this methodology for large or high-stakes identity programs. The scale comes from independent research depth, explicit synthesis, implementation detail, and governance rather than from pretending that an agent has spent a fixed number of weeks.

Base the plan on the client's actual timeline, budget, resources, and approval structure. If one is unknown, record it as unknown. Never use a fictional investment amount as a quality prompt.

The full engagement produces:

- one normalized client brief;
- one engagement plan;
- ten research reports of at least 4,000 words each;
- at least three debate rounds;
- one binding decision register;
- seven final deliverables of at least 7,000 words each;
- one deliverables index.

This scale creates substantial token, time, and tool usage. Confirm that the user wants a full engagement before execution.

Every substantial role uses the built-in `beast-mode-ultra.md` protocol. It preserves intensive multi-approach exploration, adversarial analysis, iterative refinement, and completion verification without depending on a separately installed custom agent.

## Evidence model

Classify evidence in every report:

| Level | Evidence type | Typical use |
|---|---|---|
| A | Client-approved facts, first-party data, direct stakeholder research, official records | Binding context and constraints |
| B | Primary external sources, official statistics, peer-reviewed research, direct market evidence | Strong support |
| C | Credible secondary analysis, established case studies, reputable trade sources | Context and comparison |
| D | Expert interpretation based on cited evidence | Hypotheses and recommendations |
| E | Assumption, analogy, or unresolved unknown | Must be validated |

Never present simulated interviews, invented quotations, inferred sentiment, or a role-play vote as primary research. Debate votes help synthesize evidence; they do not prove market validity.

## Adaptation model

Adapt each workstream along five axes:

1. **Entity**: organization, product, service, portfolio, institution, nonprofit, public body, place, event, initiative, cultural project, or person.
2. **Maturity**: new entity, early operation, growth, mature brand, merger, acquisition, consolidation, repositioning, recovery, succession, or portfolio change.
3. **Relationship model**: commercial customer, member, donor, citizen, visitor, patient, student, employee, partner, investor, regulator, community, or mixed stakeholder system.
4. **Operating environment**: digital, physical, spatial, service, retail, packaging, editorial, broadcast, environmental, internal, or hybrid.
5. **Change objective**: creation, rebrand, endorsement system, architecture change, geographic expansion, cultural change, modernization, trust repair, accessibility improvement, or launch.

Do not force startup language, growth funnels, pricing, social media, code, apps, or investor materials onto projects where they do not apply. Do not omit those areas when evidence shows that they matter.

## Ten-workstream structure

All ten workstreams run in a full engagement, but their emphasis changes:

Apply Beast Mode Ultra independently to each workstream so later roles receive complete, validated evidence rather than shallow summaries.

### Batch A: foundational evidence

1. **Context & Ecosystem** examines the external environment, category, alternatives, forces, precedents, and relevant history.
2. **Audiences & Stakeholders** examines needs, perceptions, access, power, journeys, decision dynamics, and inclusion.
3. **Organization & Strategy** examines purpose, capabilities, culture, architecture, priorities, internal alignment, and change readiness.
4. **Category, Culture & Semiotics** examines category codes, cultural meaning, language, visual conventions, distinctiveness, and risks of misinterpretation.

### Batch B: identity systems

5. **Verbal Identity** develops naming, narrative, messaging, voice, terminology, and multilingual requirements.
6. **Visual Identity** develops logo direction, color, typography, imagery, composition, motion, accessibility, and production requirements.
7. **Experience & Touchpoints** translates identity into the relevant digital, physical, spatial, service, editorial, packaging, or environmental experience.

### Batch C: adoption and stewardship

8. **Communications & Channels** designs the appropriate paid, owned, earned, partner, community, internal, and institutional communication system.
9. **Activation & Change** plans launch, transition, migration, adoption, training, sequencing, and operational rollout.
10. **Governance, Risk & Measurement** defines ownership, decision rights, legal and cultural review, accessibility, metrics, maintenance, and future resilience.

## Iterative synthesis

Do not jump directly from research to final documents.

Run:

1. a conflict-mapping round;
2. a resolution round;
3. a red-team round;
4. as many targeted resolution rounds as needed for material conflicts.

Convergence requires more than a majority vote. A decision must have a clear rationale, adequate evidence, strategic alignment, cross-system consistency, practical feasibility, and an owner for validation or implementation.

Escalate unresolved choices to the client when they depend on values, appetite for risk, proprietary facts, or authority that the agent does not possess.

## Quality requirements

### Research reports

- Minimum 4,000 words each.
- Executive summary.
- Scope and research questions.
- Evidence base with citations.
- Findings and tensions.
- Implications for identity.
- Ten strategic insights.
- Assumptions, unknowns, and validation needs.

### Debate artifacts

- At least three rounds.
- At least 20 substantive critique-response exchanges across the conflict and resolution rounds.
- Every material conflict linked to source reports.
- Provisional decisions challenged by the red team.
- Final decision register with status, evidence, rationale, dissent, owner, and validation requirement.

### Final deliverables

- Minimum 7,000 words each.
- Implementation-ready detail appropriate to the relevant media.
- Traceability to research and decisions.
- Cross-document consistency.
- Clear applicability rules and exceptions.
- Owners, dependencies, risks, and maintenance guidance.
- No unfilled placeholders.

Length is a floor, not a substitute for evidence or relevance. Remove repetition before adding volume.

## Language and localization

- Conduct client interaction in the user's preferred language.
- Produce project artifacts in the language agreed in the engagement plan.
- Keep this repository and all reusable source instructions in English.
- Treat translation and localization as separate disciplines.
- Validate names, claims, symbols, gestures, colors, typography, and pronunciation in each priority culture and script.
- Record locales, scripts, reading direction, accessibility needs, and terminology governance.

## Continuity and recovery

The canonical workspace is the source of execution state.

When resuming:

1. resolve `<branding-root>` to the dedicated project output directory selected in `SKILL.md`;
2. inspect `<branding-root>/context/engagement-plan.md`;
3. list existing research, debate, and deliverable files;
4. validate completed artifacts before trusting them;
5. resume from the first missing or invalid dependency;
6. preserve valid work and record revisions rather than silently overwriting decisions.

If research access, a tool, or a specialist worker fails, use the fallback in `agent-operating-guidelines.md` and disclose the limitation.
