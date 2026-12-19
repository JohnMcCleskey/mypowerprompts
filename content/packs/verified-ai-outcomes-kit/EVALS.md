# Evals

Use this quick rubric to check whether your finished one-sitting run is honest and complete before handing it to a deployer or scheduling a retest.

## Happy-path checks

- `result` names one metric, a baseline (or measurement method), a target, a 14–90 day retest window, and a budget cap.
- `purpose` connects the metric to a real economic driver, human impact, and one named `decision_owner`.
- `scenario_contract` uses `SCN-*`, synthetic inputs, exact `expected_state`, `required_artifacts`, `forbidden_writes`, and a frozen runtime `<= 60` seconds.
- `roles.writer`, `roles.auditor`, and `roles.deployer` are three distinct identities.
- `provenance.commit_sha` is a full 40-character lowercase hex SHA on a clean worktree.
- At least one `negative_proof` is present and demonstrates the frozen check catches a real break.
- `explicit_unknowns` contains at least one honest gap or untested live condition.

## Edge cases

- **Unmeasured baseline:** record the exact baseline capture method instead of guessing a starting number.
- **Missing negative proof:** verdict must be `blocked_missing_evidence` (or held before the deployer gate if no `negative_proof` item is present).
- **Shared team owner:** even on a small team, run the `auditor` check in a separate fresh read-only session distinct from the `writer` session and the human `deployer` approval.

## Failure cases (reject the run)

- Live customer PII, real vendor invoices, or production credentials appear in fixtures, prompts, or logs.
- Outbound email, SMS, webhook, or payment actions remain enabled during exploration or audit.
- The `writer` audits its own changes without an independent read-only session.
- A synthetic audit labels the outcome `proven` before a live baseline, adoption record, 14–30 day retest, and human approval exist.
- Missing or failed evidence is omitted, smoothed over, or interpolated to force a passing verdict.

## Rubric criteria

- Role separation (`writer` != `auditor` != `deployer`)
- Synthetic-only isolation
- Exact-SHA provenance
- Deterministic verification (`<60s` frozen test + negative proof)
- Honest evidence status and explicit unknowns
- Bounded cost per verified pass
