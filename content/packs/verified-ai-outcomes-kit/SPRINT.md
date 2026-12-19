# 10-Minute Run Sheet

Finish one AI workflow verification loop in a single sitting—no meeting, live customer data, or new software required. Compare every step against the filled example in `EXAMPLES.md`.

## Minutes 0–2 — Pick one workflow and lock context (`CONTEXT-RULES.md`)

- Choose **one** AI-assisted step that still drops context, creates rework, or lacks a reliable check.
- Write down today's baseline number (or a quick 5-item manual count if unmeasured).
- Paste `CONTEXT-RULES.md` into `AGENTS.md`, `CLAUDE.md`, or `.cursorrules` so sessions separate `writer`, `auditor`, and `deployer` and stay on synthetic fixtures only.

## Minutes 2–5 — Lock RPM and emit the Scenario Contract (`PROMPT.md`)

- Prepare one sanitized synthetic sample (zero real emails, names, IDs, or production credentials).
- Paste `PROMPT.md` with your workflow, baseline, target, budget cap, and existing tools.
- Confirm the output locks:
  - **Result** (metric, baseline, target, 14–30 day CANI retest window, budget cap),
  - **Purpose** (economic driver, human impact, single named `decision_owner`), and
  - one `SCN-*` Scenario Contract JSON with exact `expected_state` and `forbidden_writes`.

## Minutes 5–8 — Explore once, then freeze (`EXPLORE-THEN-FREEZE.md`)

- Run `EXPLORE-THEN-FREEZE.md` against the synthetic sample on a feature branch.
- Convert the verified path into one deterministic regression test that runs in under 60 seconds (`pr_gate`, no live LLM calls).
- Break the core invariant once (or use a broken synthetic fixture) and save the failure trace as your `negative_proof`.

## Minutes 8–10 — Run the independent read-only audit (`READ-ONLY-AUDIT.md`)

- Open a **fresh** session (`auditor` must differ from `writer` and `deployer`).
- Pin the exact 40-character lowercase git `commit_sha` on a clean worktree.
- Run `READ-ONLY-AUDIT.md` and save the `SAC-*` JSON output.
- Confirm every `required_evidence` item is honestly marked `present`, `missing`, or `failed`, at least one `explicit_unknowns` entry is listed, and the outcome status stays `draft`.
- Put a 14–30 day CANI retest reminder on your calendar to compare against today's baseline using the same method.

## Finished-in-one-sitting exit check

- [ ] `CONTEXT-RULES.md` is installed in the project with `writer` / `auditor` / `deployer` separated.
- [ ] One `SCN-*` Scenario Contract is saved with synthetic-only inputs and explicit `forbidden_writes`.
- [ ] One frozen `<60s` deterministic test passes, plus one `negative_proof` fails when the guard is removed.
- [ ] One read-only `SAC-*` audit JSON records the exact 40-character `commit_sha`, honest verdict (`pass_synthetic`, `blocked_missing_evidence`, or `fail`), and `outcome_status: "draft"`.
- [ ] One 14–30 day retest date is scheduled against the Day 0 baseline.
