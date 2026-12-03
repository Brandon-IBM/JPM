# JP Morgan Demo

A compact browser-only conversation aid with three **workflow hypotheses**, synthetic records, deterministic checks and explicit human review. Not an official company application, production system, approved implementation or statement of confirmed client need.

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Nothing connects to company systems or external APIs; no credentials, `.env` file or backend is needed.

```sh
npm run test
npm run build
npm run preview
```

The build type-checks before bundling to `dist/`. The preview serves the production build, not the development source.

Browser tests:

```sh
npx playwright install chromium
npm run test:e2e
```

The test runner starts its own production preview at `http://127.0.0.1:43871/JPM/` and refuses to reuse an unrelated server. Run `npm run build` before these tests. Unit tests cover contract traversal, evidence scope/comparability, threshold boundaries, row validation, reducer transitions and research documentation parity. Browser tests cover central interactions, stale timer cancellation, human-review stopping, keyboard/focus behavior, reduced motion, offline operation and responsive/subpath loading.

## Two-minute walkthrough

1. Open **Change impact**, initially selected and paused. Show `CHG-014`, then select `DEP-007` to inspect the recorded dependency edges.
2. Step through Compare and Check. Inspect the `APP-102` missing owner and migration-evidence findings; follow `TEST-102` to see an explicitly unavailable record. `APP-103` is downstream, not definitely broken.
3. Step to **Human review**. Show the draft checklist and stop. Play also stops here; **Next: Discuss** is a conversation transition, never approval.
4. Briefly switch to **Release evidence**, step to Compare/Check, and show the computed citation decline: 98% to 92%, six percentage points. Candidate access-boundary evidence is missing, not failed.
5. Open **Let’s discuss**. Compare with existing tools before choosing a test using the four prompts.

If useful, **Data handoff** illustrates a modest assumed third concept: two of four rows require review, while missing mapping evidence is tracked separately. It is not an asserted client need.

All workflow and playback controls stay above the frame. Previous/Next, evidence inspection and dialogs pause playback. Reset restores the current workflow's initial state. Reduced motion disables automatic playback; manual steps remain available.

## GitHub Pages

The included `.github/workflows/deploy.yml` runs on default-branch pushes and manual dispatch, installs with `npm ci`, runs unit tests and the production build, uploads `dist`, and deploys using Pages OIDC permissions. No deploy keys or client credentials.

In the repository, select **Settings → Pages → Build and deployment → Source → GitHub Actions**. Then push to the default branch or manually run **Deploy demo to Pages** in Actions. The deployment's Pages URL is supplied by GitHub. Repository creation and code push alone are not a claim that publication occurred.

Vite uses `base: "./"`; all assets are bundled locally and URLs are relative. No router or fallback server is required. Load a repository deployment at its trailing-slash URL, such as `https://<owner>.github.io/JPM/`.

To verify repository-subpath loading locally:

```sh
npm run build
npm run preview -- --base /JPM/ --port 4173
```

Open `http://127.0.0.1:4173/JPM/`, reload there, and step through the demo. The override mounts the preview at the subpath; built asset references remain relative.

## Evidence, context and boundaries

All local records, application names, IDs, owners, policies, thresholds and artifacts are fictional. Public research references are a separate dataset; they never stand in for synthetic evidence. **Context & sources** displays documented inspection statuses and opens references only when explicitly followed. No research fetches are needed for operation.

The supplied research describes substantial existing AI capabilities. These hypotheses could complement current tools; they do not imply missing capabilities or a need for another general coding assistant. No partner feedback, endorsement, confirmed pain point, access or meeting commitment is asserted.

- [Implementation notes](docs/implementation-notes.md): concept provenance, rule IDs, state model and human-review limits.
- [Research notes](docs/research.md): exact supplied references, inspected portions, source limitations and observed/approximated colors.

No code generation, automated release, governance certification, safety approval, data repair, inferred currency or unit conversion, or sent message occurs. Source selection and replay never change the fixtures.
