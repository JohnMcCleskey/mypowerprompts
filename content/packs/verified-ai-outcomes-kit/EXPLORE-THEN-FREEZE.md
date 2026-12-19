# Explore-Then-Freeze Prompt & 4-Tier CI Budget

Use browser, CLI, or coding agents once to explore and reproduce a gap—then freeze the verified path into a fast (`<60s`) deterministic regression test so CI stays cheap and repeatable.

## Copy-paste prompt

```text
Work strictly against synthetic fixtures on a feature branch. Zero production credentials, zero live customer PII, zero outbound writes.

Scenario Contract:
[PASTE SCN-* JSON FROM PROMPT.md]

Target area / defect / unverified transition:
[DESCRIBE THE FLOW, EDGE CASE, OR RECURRING REGRESSION]

Execute these three steps in order:

1. Explore (agentic discovery, bounded once)
   - Reproduce the behavior or defect using the Scenario Contract's synthetic inputs.
   - Capture the exact preconditions, steps, state transition, math result, or UI state observed.
   - Do not patch blindly. If the contract is ambiguous, stop and list the ambiguity under explicit unknowns.

2. Freeze (deterministic regression test, <60s)
   - Convert the verified path into a deterministic automated test (Playwright, node --test, Vitest, or Pytest) with NO live LLM calls in routine runs.
   - Assert exact state, totals/math, and forbidden-write invariants from the Scenario Contract.
   - Add one gap-directed assertion targeting an unverified state transition, missing math/data check, or past regression (do not pad with shallow smoke tests).
   - Keep runtime under 60 seconds and assign the test to the right CI tier below.

3. Negative proof (prove the check catches failure)
   - Show—either via a temporary local mutation (reverted afterward) or a deliberately broken synthetic fixture—that violating the target invariant makes the frozen test fail deterministically.
   - Report the exact command, runtime in seconds, passing output, negative-proof failure output, full 40-character commit SHA, and explicit unknowns.
```

## 4-tier CI budget policy

Separate fast deterministic gates from slow exploratory runs so verification stays sharp without burning runner minutes:

| CI tier | Target budget | What runs here | Live LLM calls? |
| --- | --- | --- | --- |
| `pr_gate` | 5–10 min | Lint, typecheck, unit tests, schema checks, frozen `<60s` regression tests | No |
| `integration` | 10–20 min | Scratch/in-memory DB flows, API contract tests, synthetic end-to-end paths | No |
| `release_verification` | Bounded per release | Independent read-only audit pinned to the exact 40-char release SHA + negative proof | Only read-only auditor if needed |
| `nightly` | 30–60 min | Exploratory browser/CLI agents, gap-directed test discovery, cost-per-verified-outcome model scorecard | Yes (sandboxed, budget-capped) |

## Quick YAML snippet for your repo

```yaml
ci_tiers:
  pr_gate:
    budget_minutes: 10
    frozen_test_max_seconds: 60
    allow_live_llm: false
    allow_prod_credentials: false
  integration:
    budget_minutes: 20
    fixtures: synthetic_only
    allow_live_llm: false
  release_verification:
    pinned_commit_sha_length: 40
    require_independent_auditor: true
    require_negative_proof: true
  nightly:
    budget_minutes: 60
    fixtures: synthetic_only
    log_cost_per_verified_pass: true
```
