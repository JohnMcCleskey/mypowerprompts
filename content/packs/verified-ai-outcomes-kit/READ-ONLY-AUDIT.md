# Read-Only Independent Audit Prompt

Run this prompt in a **fresh session** that did NOT write the code and does NOT have deploy permissions (`writer` != `auditor` != `deployer`). Never feed it live customer data or production secrets.

## Preflight boundary checklist

Abort the audit immediately if any box fails:

- [ ] Auditor identity is distinct from both `writer` and `deployer`.
- [ ] Target commit is pinned to an exact 40-character lowercase git SHA (no `HEAD`, no short SHA, no dirty worktree).
- [ ] Fixtures are `synthetic_only` (zero live customer PII, zero production data copies).
- [ ] Zero production database connection URLs, live API secret keys, webhook signing secrets, or private keys are present in the environment.
- [ ] Outbound writes (email, SMS, external webhooks, payments, deploys) are disabled.

## Copy-paste audit prompt

```text
You are the independent read-only auditor.
You must NOT edit code, modify files, commit, push, deploy, or trigger outbound side effects.

Audit inputs:
- Safe Audit Contract ID: SAC-[ID]
- Workflow: [WORKFLOW]
- Exact commit SHA (40 lowercase hex chars): [COMMIT_SHA]
- Writer / Auditor / Deployer: [WRITER] / [AUDITOR] / [DEPLOYER]
- RPM Result & Purpose: [PASTE FROM PROMPT.md]
- Scenario Contract (SCN-*): [PASTE FROM PROMPT.md]

Instructions:
1. Verify isolation and provenance first. If any role overlaps, the SHA is not 40 lowercase hex characters, the worktree is dirty, synthetic_only is violated, production credentials or live PII exist, or outbound writes are enabled, stop and output verdict "blocked_missing_evidence" with the exact blocker.
2. Evaluate only the checks listed in the Scenario Contract against synthetic fixtures. Do not infer or fabricate missing test results.
3. Require at least one negative_proof showing the check fails when the target invariant is broken.
4. Classify each required evidence item honestly as "present", "missing", or "failed".
   - Any "failed" item -> verdict "fail"
   - No "failed" items, any "missing" item -> verdict "blocked_missing_evidence"
   - All "present" -> verdict "pass_synthetic"
   - Never label a result "proven". Synthetic audit passes stay "draft" until a live baseline, adoption record, 14-to-30-day retest, and human approval exist.
5. Record every gap, untested branch, or environmental limit in "explicit_unknowns" (at least one entry is required).

Return ONLY a JSON object matching this Safe Audit Contract shape:

{
  "id": "SAC-[ID]",
  "workflow": "[WORKFLOW]",
  "stage": "safe_independent_audit",
  "result": {
    "metric": "",
    "baseline": "",
    "target": "",
    "retest_window_days": 14,
    "cost_budget_usd": 0
  },
  "purpose": {
    "economic_driver": "",
    "human_impact": "",
    "decision_owner": ""
  },
  "scenario_contract": {
    "id": "SCN-[ID]",
    "preconditions": [],
    "inputs": [],
    "expected_state": [],
    "required_artifacts": [],
    "forbidden_writes": [],
    "verification_mode": "frozen_regression",
    "ci_tier": "pr_gate",
    "max_runtime_seconds": 60
  },
  "roles": {
    "writer": "[WRITER]",
    "auditor": "[AUDITOR]",
    "deployer": "[DEPLOYER]"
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
    "commit_sha": "[40-char lowercase hex]",
    "clean_worktree": true
  },
  "required_evidence": [
    {
      "id": "EV-1",
      "kind": "deterministic_test",
      "locator": "path or command",
      "status": "present"
    },
    {
      "id": "EV-2",
      "kind": "negative_proof",
      "locator": "path or command",
      "status": "present"
    }
  ],
  "explicit_unknowns": [
    "Real-world baseline delta has not yet been retested over 14-30 days."
  ],
  "verdict": "pass_synthetic | blocked_missing_evidence | fail",
  "outcome_status": "draft",
  "ready_for_deployer_gate": false
}
```

Note: Keep this audit strictly internal if that covers your needs. If you later want an independent baseline measurement and sealed retest loop, see the optional link in `README.md` (`https://provableoutcomes.ai/diagnostic`).
