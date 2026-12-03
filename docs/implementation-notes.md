# Implementation notes

## Scope and positioning

This is a short account-team/partner conversation aid, not a product, production system or official company implementation. It asks which workflow matters, what existing tools cover, where evidence or review coordination remains manual, and what small test might be worthwhile.

- **Change impact** is the supplied primary concept and initial selection.
- **Release evidence** is a deliberately narrow interpretation of the partially supplied outreach draft: compare accepted synthetic test artifacts and assemble review evidence. It does not certify governance or safety.
- **Data handoff** is an **assumed extension** because no complete third idea was supplied. It is labeled "Exploratory concept" and must not be described as a client requirement.

Supplied research claims substantial existing AI investment and engineering, employee/advisor and research assistance. Some published company context was inspected (see research.md); do not infer gaps from it. All hypotheses may complement existing tools, and discovery explicitly begins with overlap. This is not another general coding assistant.

Rich Naddy was identified as a known partner in the brief. No partner feedback, confirmed pain point, integration permission or meeting commitment was supplied. None is invented, and no person's name from the brief appears in the interface. No endorsement or official approval is implied.

## Synthetic data and deterministic rules

**All fixture names, IDs, applications, teams, versions, policies, thresholds, dates (if later added) and artifacts are fictional.** No real customer data is used. The demo never calls an API, infers from a network service, uses random outcomes, changes a record, generates code, sends a message or approves anything. Missing evidence is a discriminated union without a payload.

Pure checks live in `src/domain`; UI state never mutates them. Findings retain rule IDs and local evidence IDs. Research references have a separate type/dataset and never substitute for demo evidence.

| Rule | Behavior |
| --- | --- |
| CI-01 | Compare required fields in scoped contract versions; removal is a breaking-contract candidate. |
| CI-02 | Breadth-first dependency traversal with a visited set. Direct reads of a removed field are affected; downstream relationships require scope confirmation. No dependency listed is not proof no dependency exists. |
| CI-03 | Match migration tests on application, API, contract version, field and passed result. APP-101 matches; APP-102 lacks evidence. |
| CI-04 | Flag absent owner for APP-102. |
| RE-01 | Before rate differences, require scoped workflow/version/suite, same EVAL-020 dataset, accepted comparison inputs, unique artifacts and valid integer counts. Input acceptance is not release approval. |
| RE-02 | Citation 49/50 to 46/50 = 98% to 92%, a 6-percentage-point decline. Review if strictly greater than 2 points. Abstention 20/20 to 20/20 is unchanged. |
| RE-03 | Missing candidate access-boundary artifact is missing, never failed. Missing or noncomparable required artifacts leave the review packet incomplete. |
| DH-01 / DH-02 | Compare observed/declared counts and batch/manifest contract versions. Four rows received, four declared; v3 matched. |
| DH-03 | Validate nonempty unique IDs, integer amounts and allowed currency values without conversion. Two passing rows; SYN-303 missing currency and SYN-304 wrong amount type require review. |
| DH-04 | Track unavailable mapping evidence separately from the two row issues. Do not infer a conversion from the string amount. |

The mapping and migration artifacts are unavailable by design. "Expected" text describes the requested artifact only; it is not fabricated evidence content. Human-review notes/checklists are drafts, not interactive approvals. The final Discuss stage is an intentional manual transition, not a review decision.

## Architecture and state

React + TypeScript + Vite + Tailwind CSS v4; local typed fixture modules; pure domain checks; a reducer for playback, selection, tabs and dialogs. No routes or server-state dependencies.

`deriveWorkflowView` recomputes the same deterministic result from the selected fixture and gates findings by stage. Compare shows computed comparisons; Check introduces evidence gaps and row findings; Findings exposes the assembled set; Human review produces a computed checklist; Discuss shows the four discovery prompts. Selecting a source never recalculates a different outcome.

Playback uses a cleaned-up 2.5-second timeout per stage. Manual stepping, selection, dialogs, reset and workflow changes pause it. The reducer also rejects ticks when paused. Play is disabled at Human review and Discuss; explicit Next is required to discuss. Reduced motion disables automatic playback, removes transitions and leaves all manual controls available.

Native modal dialogs provide focus containment, Escape handling and inert background; a cleanup restores the opener. Tabs implement roving focus, arrow keys, Home and End. Concise live announcements report only workflow/stage/result counts. Available, review and missing states have text/symbols as well as color.

The desktop frame has internal scrolling and a stable top command area. Under 1100px it uses two columns; under 760px all panels stack with normal page scrolling. Tests check 200% zoom-equivalent reflow at 683 by 384 CSS pixels (half the target desktop dimensions), not CSS transforms that merely enlarge and clip the UI.

## Brand and research

See research.md for exact links, inspection statuses and selected colors. Official homepage HTML and its linked CSS were inspected before styling. The copper/blue accents are observed CSS colors, not verified corporate brand specifications. Neutral adaptations are explicitly approximations. No logo is used because approved asset usage was not established.

Research inspection is intentionally bounded: uninspected sources are listed as such and are not supporting citations. A connected browser extension was unavailable during initial research; direct page/CSS retrieval supplied the documented observations. No runtime research fetches occur.

## Hosting and limits

Vite uses `base: "./"` and a relative entry path. There are no client routes, remote fonts, analytics, credentials or backend services. The build type-checks first. Tests exercise domain behavior, reducer transitions, timers, focus, offline interactions and a production preview mounted at `/JPM/`.

The Pages workflow is triggered by push and manual dispatch, with a dynamic default-branch condition rather than guessing a repository branch name. Only the deployment job has `pages: write` and `id-token: write`; build uploads `dist`. Repository Pages must use GitHub Actions. Repository creation/push does not itself mean the site was published.
