# Filled Synthetic Example

A complete end-to-end example you can copy and compare against your own output—built strictly on synthetic purchase-order fixtures with zero live customer data, secrets, or outbound actions.

## 1. Inputs fed into `PROMPT.md`

- **Workflow:** Purchase-order and vendor invoice line-item verification
- **Current baseline:** `14%` line-item rework across 50 synthetic PO fixtures
- **Target result:** `<= 4%` rework on frozen scenario checks within a 14-day retest window
- **Spend / time / attempt budget:** `$10` max incremental evaluation spend
- **Tools we already pay for:** Existing spreadsheet and accounting export
- **Constraints:** Synthetic fixtures only; no live vendor invoices, no ERP writes, no autonomous vendor email

## 2. Scenario Contract produced by `PROMPT.md`

```json
{
  "id": "SCN-PO-MATH-01",
  "preconditions": [
    "Scratch workspace seeded with synthetic PO fixtures only"
  ],
  "inputs": [
    "synthetic/po-discount-tax-rounding.json (12 line items, 1 intentional $0.04 tax mismatch)"
  ],
  "expected_state": [
    "Line subtotal equals quantity * unit_price within $0.01",
    "Mismatched invoice flips status to flagged_for_human_review"
  ],
  "required_artifacts": [
    "Frozen <60s test report JSON",
    "Negative-proof failure log when rounding guard is bypassed"
  ],
  "forbidden_writes": [
    "No production ERP or database writes",
    "No live customer or vendor PII in fixtures or logs",
    "No autonomous outbound payment or vendor email"
  ],
  "verification_mode": "frozen_regression",
  "ci_tier": "pr_gate",
  "max_runtime_seconds": 38
}
```

## 3. Safe Audit Contract JSON produced by `READ-ONLY-AUDIT.md`

```json
{
  "id": "SAC-PO-001",
  "workflow": "Synthetic purchase-order line-item verification",
  "stage": "safe_independent_audit",
  "commercial_next_step": "workflow_diagnostic",
  "result": {
    "metric": "line_item_rework_rate",
    "baseline": "14% across 50 synthetic PO fixtures",
    "target": "<= 4% on frozen scenario checks",
    "retest_window_days": 14,
    "cost_budget_usd": 10,
    "minutes": 6,
    "model_cost_usd": 0.85
  },
  "purpose": {
    "economic_driver": "Cut manual invoice reconciliation hours and rounding write-offs",
    "human_impact": "Remove Friday reconciliation rework for operations staff",
    "decision_owner": "synthetic-ops-owner"
  },
  "scenario_contract": {
    "id": "SCN-PO-MATH-01",
    "preconditions": [
      "Scratch workspace seeded with synthetic PO fixtures only"
    ],
    "inputs": [
      "synthetic/po-discount-tax-rounding.json (12 line items, 1 intentional $0.04 tax mismatch)"
    ],
    "expected_state": [
      "Line subtotal equals quantity * unit_price within $0.01",
      "Mismatched invoice flips status to flagged_for_human_review"
    ],
    "required_artifacts": [
      "Frozen <60s test report JSON",
      "Negative-proof failure log when rounding guard is bypassed"
    ],
    "forbidden_writes": [
      "No production ERP or database writes",
      "No live customer or vendor PII in fixtures or logs",
      "No autonomous outbound payment or vendor email"
    ],
    "verification_mode": "frozen_regression",
    "ci_tier": "pr_gate",
    "max_runtime_seconds": 38
  },
  "roles": {
    "writer": "synthetic-writer-agent",
    "auditor": "synthetic-readonly-auditor",
    "deployer": "synthetic-human-deployer"
  },
  "isolation": {
    "fixture_mode": "synthetic_only",
    "synthetic_fixtures_only": true,
    "prod_credentials_present": false,
    "live_pii_present": false,
    "outbound_writes_disabled": true,
    "environment": "local_sandbox"
  },
  "provenance": {
    "commit_sha": "af54d3c00123456789abcdef0123456789abcdef",
    "clean_worktree": true
  },
  "required_evidence": [
    {
      "id": "EV-DET-1",
      "kind": "deterministic_test",
      "locator": "tests/synthetic/po-math.frozen.test.js",
      "status": "present",
      "runtime_seconds": 38,
      "summary": "Frozen deterministic check (<60s) over 50 synthetic PO line items"
    },
    {
      "id": "EV-NEG-1",
      "kind": "negative_proof",
      "locator": "tests/synthetic/po-math.negative-proof.log",
      "status": "present",
      "summary": "Disabling discount-rounding check fails the frozen test deterministically"
    }
  ],
  "explicit_unknowns": [
    "Synthetic fixture check only; live vendor PDF formatting drift and 14-day baseline retest remain unmeasured."
  ]
}
```

## 4. Expected evaluator output

```json
{
  "contractId": "SAC-PO-001",
  "commitSha": "af54d3c00123456789abcdef0123456789abcdef",
  "verdict": "pass_synthetic",
  "outcomeStatus": "draft",
  "hasFrozenTest": true,
  "frozenRuntimeSeconds": 38,
  "hasNegativeProof": true,
  "readyForDeployerGate": true,
  "costPerVerifiedPass": {
    "modelCostUsd": 0.85,
    "minutes": 6
  },
  "nextStage": "sealed_cani_retest",
  "presentEvidenceIds": ["EV-DET-1", "EV-NEG-1"],
  "missingEvidenceIds": [],
  "failedEvidenceIds": [],
  "explicitUnknownCount": 1
}
```

## 5. How the verdict changes

| Evidence change | Verdict | Deployer gate | Outcome status |
| --- | --- | --- | --- |
| `EV-DET-1: present`, `EV-NEG-1: present` | `pass_synthetic` | Ready for deployer gate | `draft` |
| `EV-DET-1: present`, `EV-NEG-1: missing` | `blocked_missing_evidence` | Held before deployer gate | `draft` |
| `EV-DET-1: failed`, `EV-NEG-1: present` | `fail` | Held before deployer gate | `draft` |

> Moving from `draft` to `proven` never happens on synthetic checks alone. It requires a live baseline, an adoption record, a 14–30 day retest against the same method, and human approval.
