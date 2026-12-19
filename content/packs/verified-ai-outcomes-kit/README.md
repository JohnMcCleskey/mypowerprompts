# Verified AI Outcomes Kit

A free, self-serve kit for teams already using AI tools or coding agents who still have gaps in reliability, context handoffs, or measured efficiency. You can copy, adapt, and run the entire loop internally with no meeting, login, or tool purchase.

## Run order

1. **`CONTEXT-RULES.md`** — Drop into `AGENTS.md`, `CLAUDE.md`, or `.cursorrules` so every session loads only canonical context, separates `writer` / `auditor` / `deployer` roles, keeps tests on synthetic fixtures, and hands off with an exact 40-character commit SHA.
2. **`PROMPT.md`** — Turn one gap into a locked RPM outcome (`Result`, `Purpose`, `Massive Action Plan`) and a machine-checkable Scenario Contract (`SCN-*`).
3. **`EXPLORE-THEN-FREEZE.md`** — Reproduce the bug or unverified transition once with an agent, freeze the verified path into a fast (`<60s`) deterministic test with a negative proof, and place it in a 4-tier CI budget.
4. **`READ-ONLY-AUDIT.md`** — Run an independent, read-only audit on the exact commit SHA over synthetic fixtures and emit a Safe Audit Contract record with honest evidence status and explicit unknowns.

## Cost per verified outcome and CANI retest

Public leaderboards do not predict performance on your workflow. Track your own models and workflows on the same Scenario Contracts:

```text
cost per verified pass = (model spend + CI spend + human review cost) / verified scenario passes
```

| Field | Baseline (Day 0) | Retest (Day 14–30) | Decision |
| --- | --- | --- | --- |
| Workflow & metric | [e.g., PO line-item rework rate] | Same metric and method | expand / revise / stop / inconclusive |
| Model / route tested | [e.g., local vs cloud slot] | Same frozen scenarios | keep cheapest route that passes |
| Cost per verified pass | [baseline dollars + minutes] | [retest dollars + minutes] | |
| Confounders | [volume, staff, seasonality] | [anything else that changed] | |

Treat any number without a baseline, an adoption record, and a 14–30 day retest as `draft`—never proven.

## Want help running this on live operations?

Everything in this kit is complete on its own. Keep it and run it internally for as long as it serves you.

If you later decide you want an independent baseline across live workflows, written guardrails, or ongoing monthly retesting without maintaining the proof loop yourself, [Provable Outcomes](https://provableoutcomes.ai/diagnostic) starts with a free 8–12 minute opportunity assessment that returns the top 3 fixes—including which ones use tools you already pay for. Scope and fixed options live on the [pricing page](https://provableoutcomes.ai/pricing); nothing requires a tool purchase or a sales call to use this kit.
