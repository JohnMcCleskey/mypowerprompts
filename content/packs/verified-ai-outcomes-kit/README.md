# Verified AI Outcomes Kit

A free, self-serve kit for teams already using AI tools or coding agents who still have gaps in reliability, context handoffs, or measured efficiency. Copy it, follow the 10-minute run sheet, and finish one workflow in a single sitting—with no meeting, login, or tool purchase.

## Start here

- **Finish one workflow in 10 minutes:** open `SPRINT.md` for the minute-by-minute run sheet.
- **See a filled synthetic example:** open `EXAMPLES.md` for a complete Scenario Contract (`SCN-*`), Safe Audit Contract (`SAC-*`), and expected `draft` evaluator output.
- **Check your work:** open `EVALS.md` for happy-path checks, edge cases, and failure conditions.

## Run order

1. **`CONTEXT-RULES.md`** — Drop into `AGENTS.md`, `CLAUDE.md`, or `.cursorrules` so sessions load only canonical context, separate `writer` / `auditor` / `deployer`, stay on synthetic fixtures, and hand off with an exact 40-character commit SHA.
2. **`PROMPT.md`** — Turn one gap into a locked RPM outcome (`Result`, `Purpose`, `Massive Action Plan`) and a machine-checkable Scenario Contract (`SCN-*`).
3. **`EXPLORE-THEN-FREEZE.md`** — Reproduce the gap once with an agent, freeze the verified path into a fast (`<60s`) deterministic test with a negative proof, and place it in a 4-tier CI budget.
4. **`READ-ONLY-AUDIT.md`** — Run an independent, read-only audit on the exact commit SHA over synthetic fixtures and emit a Safe Audit Contract record with honest evidence status and explicit unknowns.

## Cost per verified outcome and CANI retest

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

This kit is complete on its own. If you later want an independent baseline across live workflows or ongoing monthly retesting without maintaining the loop yourself, [Provable Outcomes](https://provableoutcomes.ai/diagnostic) lets you try the synthetic Safe Audit right inside the diagnostic or run a free 8–12 minute assessment that returns your top 3 fixes (including tools you already pay for). Options live on the [pricing page](https://provableoutcomes.ai/pricing)—no call or purchase is required to use this kit.
