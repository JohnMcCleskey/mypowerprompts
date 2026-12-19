# Context & Boundary Rules Template

Paste the block below into your repo's `AGENTS.md`, `CLAUDE.md`, `SOUL.md`, or `.cursorrules`. Trim anything that does not fit your stack—shorter rules that match automated checks beat long prose nobody reads.

````markdown
# Operating Rules

## 1. Progressive context loading & source of truth
- Do not preload the entire repository or vault. Start from the task, inspect only the files that govern it, and follow canonical pointers on demand.
- Source-of-truth order (highest wins):
  1. Executable tests, JSON schemas, and CI checks
  2. Live code and configuration in this repo
  3. Current task brief / Scenario Contract (`SCN-*`)
  4. Narrative docs and memory notes
- If prose conflicts with a passing schema or test, trust the executable artifact and flag the drift.

## 2. Role split & non-overlapping ownership
- Separate three roles on every consequential change:
  - `writer`: edits the assigned file slice on a branch.
  - `auditor`: runs read-only verification on the exact commit SHA; does NOT edit the code under audit.
  - `deployer`: approves merge, release, or production cutover after reading the audit record.
- One writer owns a given file slice at a time. Never let two agents modify the same file concurrently.
- Critical boundaries (permissions, forbidden writes, role splits) must be enforced by code, CI checks, or branch protection—not markdown instructions alone.

## 3. Synthetic-only & forbidden-write guardrails
- Tests, browser exploration, and independent audits run on **synthetic fixtures only**.
- Never load production database connection URLs, live API secret keys, webhook signing secrets, or private keys into agent test environments or prompts.
- Never include live customer PII, real emails, or regulated records in fixtures, screenshots, or audit logs.
- Outbound writes (customer email, SMS, external webhooks, payments, destructive deletes) stay disabled unless a named human explicitly approves that exact action.

## 4. Exact-SHA session handoff block
End every work session or handoff with this exact block:

```yaml
commit_sha: "<full 40-character lowercase git SHA>"
worktree_clean: true | false
role: writer | auditor | deployer
files_changed: []
checks_run:
  - command: ""
    result: pass | fail | not_run
artifacts: []
explicit_unknowns:
  - "<anything not yet verified, measured, or reproduced>"
```

## 5. Memory hygiene
- Record verified facts with the source file or commit SHA—never store unverified guesses or vendor claims as fact.
- When a rule is encoded into a test, schema, or CI gate, delete duplicate prose describing the same rule.
- Mark unmeasured outcomes as `draft` until a baseline, adoption record, and 14–30 day retest exist.
````
