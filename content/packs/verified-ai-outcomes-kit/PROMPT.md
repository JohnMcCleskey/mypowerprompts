# RPM-to-Scenario-Contract Prompt

Copy and paste this into ChatGPT, Claude, Gemini, Cursor, or Codex to turn a flaky or unmeasured AI workflow into a locked outcome and a machine-checkable scenario contract before touching tools or code.

```text
You are helping me close a real function or efficiency gap in a workflow that already uses AI.
Do not write production code, modify live systems, or recommend buying new software yet.

Inputs:
- Workflow: [WORKFLOW]
- Current baseline (or "unmeasured"): [CURRENT_BASELINE]
- Target result: [TARGET_RESULT]
- Spend / time / attempt budget: [BUDGET_CAP]
- Tools we already pay for: [EXISTING_TOOLS]
- Known constraints or sensitive data: [CONSTRAINTS]

Follow this exact sequence:

1. Lock RPM (Result, Purpose, Massive Action Plan)
   - Result: Name one measurable metric, the current baseline (or the exact method to capture it if unmeasured), the target threshold, a 14-to-30-day CANI retest window, and the hard budget cap (cost_budget_usd or time/attempts).
   - Purpose: State the concrete economic driver (hours, rework, margin, cycle time, or error exposure), the human burden removed, and the single named human decision_owner.
   - Massive Action Plan: Give the smallest ordered list of reversible steps ranked simplest-first:
     (1) process or role change with no new software,
     (2) better configuration of tools we already pay for,
     (3) optional external build or tool only if simpler options fail the same acceptance test.

2. Emit one machine-checkable Scenario Contract
   Use this exact JSON structure. Use synthetic fixtures only—never live customer records, secrets, or production credentials.

   {
     "id": "SCN-[SHORT-UPPERCASE-ID]",
     "preconditions": ["state that must be true before the check starts"],
     "inputs": ["sanitized synthetic input fixture and edge case"],
     "expected_state": ["exact math, status transition, or invariant that proves pass"],
     "required_artifacts": ["artifact, test log, diff, or negative proof required"],
     "forbidden_writes": [
       "no writes to production databases or live customer records",
       "no live customer PII or real credentials in fixtures or logs",
       "no autonomous outbound email, SMS, webhook, or payment actions"
     ],
     "verification_mode": "explore_then_freeze",
     "ci_tier": "pr_gate",
     "max_runtime_seconds": 60
   }

3. Name what would prove it failed
   List 2-3 failure conditions that should block shipping, plus at least one negative-proof check (what breaks if the core invariant is intentionally removed).

4. Explicit unknowns
   List every assumption, missing measurement, or unverified dependency openly instead of guessing.
```
