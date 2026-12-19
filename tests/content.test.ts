import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { VerifiedPassControl } from "../components/VerifiedPassControl";
import { parseFrontmatter } from "../lib/frontmatter";
import { getCatalog, getDailyPrompts, getFrameworks, getNews, getPack, getPacks, getPrompts, getShelf, getUpdates } from "../lib/content";
import { splitSource } from "../lib/daily";
import { sanitizeDonationUrl } from "../lib/site";
import {
  calculateVerifiedPass,
  extractKitSyntheticExample,
  runFrozenSyntheticPoCheck,
} from "../lib/verified-pass";
import { zipStore } from "../lib/zip";

const root = process.cwd();

test("catalog has the public shelf", () => {
  const prompts = getPrompts();
  const frameworks = getFrameworks();
  const packs = getPacks();
  const updates = getUpdates();
  assert.equal(prompts.length, 120);
  assert.equal(frameworks.length, 12);
  assert.equal(packs.length, 10);
  assert.equal(new Set(prompts.map((prompt) => prompt.slug)).size, 120);
  assert.ok(prompts.every((prompt) => prompt.title && prompt.description && prompt.body));
  assert.ok(frameworks.every((framework) => framework.practicePrompt.length > 0));
  assert.ok(packs.every((pack) => pack.files.some((file) => file.name.endsWith(".md"))));
  assert.equal(updates.length, 0);
  assert.equal(updates.some((update) => update.example), false);
  const daily = getDailyPrompts();
  assert.ok(daily.length >= 1);
  for (let index = 1; index < daily.length; index += 1) {
    assert.ok(daily[index - 1].date >= daily[index].date);
  }
  for (const prompt of daily) {
    assert.match(prompt.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(prompt.title);
    assert.match(prompt.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(prompt.whatItDoes);
    assert.ok(prompt.prompt);
    assert.ok(prompt.setup);
    assert.ok(prompt.checkIt);
    assert.ok(prompt.source);
    assert.ok(prompt.tags.length > 0 || prompt.category);
  }
  const handoff = daily.find((prompt) => prompt.slug === "handoff-brief");
  assert.equal(handoff?.date, "2026-11-20");
  assert.equal(handoff?.xPostUrl, null);
  assert.match(handoff?.prompt ?? "", /computer-use agent/);
  const earlier = daily.find((prompt) => prompt.slug === "improvement-log");
  assert.equal(earlier?.date, "2026-11-19");
  assert.match(earlier?.prompt ?? "", /Improvement Log/);
  assert.equal(earlier?.sourceUrl, "https://arxiv.org/abs/2611.18856");
  assert.match(earlier?.sourceTitle ?? "", /Self-Improvement Memory paper/);
  assert.equal(earlier?.xPostUrl, "https://x.com/i/status/2123460248530755875");
  const news = getNews();
  assert.equal(news[0]?.href, `/p/${daily[0]?.slug}`);
  assert.equal(news[0]?.kind, "daily");
  assert.equal(news.some((item) => item.example), false);
  assert.equal(getShelf().length, 6);
  const hrefs = getCatalog().map((item) => item.href);
  assert.equal(new Set(hrefs).size, hrefs.length);
});

test("source lines keep the title and the url", () => {
  const split = splitSource("Self-Improvement Memory paper, Nov 18, 2026 — https://arxiv.org/abs/2611.18856");
  assert.equal(split.url, "https://arxiv.org/abs/2611.18856");
  assert.match(split.title, /Self-Improvement Memory paper/);
});

test("frontmatter keeps quoted titles", () => {
  const parsed = parseFrontmatter('---\ntitle: "Nature Documentary: Office Edition"\n---\n\nHello\n');
  assert.equal(parsed.data.title, "Nature Documentary: Office Edition");
  assert.equal(parsed.body.trim(), "Hello");
});

test("pack zip round-trips", () => {
  const pack = getPacks()[0];
  assert.ok(pack);
  const zip = zipStore(pack.files.map((file) => ({ name: `${pack.id}/${file.name}`, data: Buffer.from(file.content, "utf8") })));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pack-"));
  const archive = path.join(dir, "pack.zip");
  fs.writeFileSync(archive, zip);
  execFileSync("python3", ["-m", "zipfile", "-t", archive], { stdio: "pipe" });
  execFileSync("python3", ["-m", "zipfile", "-e", archive, dir], { stdio: "pipe" });
  assert.equal(fs.readFileSync(path.join(dir, pack.id, pack.leadFile), "utf8"), pack.files.find((file) => file.name === pack.leadFile)?.content);
});

test("donation links only accept http(s)", () => {
  assert.equal(sanitizeDonationUrl(undefined), null);
  assert.equal(sanitizeDonationUrl("   "), null);
  assert.equal(sanitizeDonationUrl("javascript:alert(1)"), null);
  assert.equal(sanitizeDonationUrl("https://example.com/thanks"), "https://example.com/thanks");
});

test("the tree has no secrets or private project files", () => {
  const needles = [
    ["ops@", "stonewave.life"].join(""),
    ["postgres", "://"].join(""),
    ["postgresql", "://"].join(""),
    ["sk_", "live_"].join(""),
    ["sk_", "test_"].join(""),
    ["rk_", "live_"].join(""),
    ["wh", "sec_"].join(""),
    ["BEGIN RSA ", "PRIVATE KEY"].join(""),
    ["BEGIN OPENSSH ", "PRIVATE KEY"].join(""),
    ["DEVELOPMENT", "_TEAM"].join(""),
    ["@cle", "rk/"].join(""),
    ["neon", ".tech"].join(""),
  ];
  const skip = new Set([".git", "node_modules", ".next", "coverage"]);
  const textExt = new Set([".ts", ".tsx", ".js", ".mjs", ".md", ".json", ".css", ".yml", ".yaml", ".example", ".gitignore", ".txt"]);
  const hits: string[] = [];

  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (skip.has(entry.name) || entry.name.startsWith("._")) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      const ext = path.extname(entry.name);
      if (!textExt.has(ext) && entry.name !== ".gitignore" && entry.name !== ".env.example") continue;
      const text = fs.readFileSync(full, "utf8");
      for (const needle of needles) {
        if (text.includes(needle)) hits.push(`${path.relative(root, full)} contains ${needle}`);
      }
    }
  }

  walk(root);
  assert.deepEqual(hits, []);
  assert.equal(fs.existsSync(path.join(root, ".env")), false);
  assert.equal(fs.existsSync(path.join(root, ".env.local")), false);
  const gitignore = fs.readFileSync(path.join(root, ".gitignore"), "utf8");
  assert.match(gitignore, /^\.env\*$/m);
  assert.match(gitignore, /^!\.env\.example$/m);
  assert.match(gitignore, /^\.next$/m);
});

test("verified-ai-outcomes-kit ships all self-serve files and safe audit boundaries", () => {
  const pack = getPack("verified-ai-outcomes-kit");
  assert.ok(pack);
  assert.equal(pack.leadFile, "PROMPT.md");
  assert.deepEqual(
    pack.files.map((file) => file.name),
    [
      "PROMPT.md",
      "README.md",
      "SPRINT.md",
      "CONTEXT-RULES.md",
      "EXPLORE-THEN-FREEZE.md",
      "READ-ONLY-AUDIT.md",
      "EXAMPLES.md",
      "EVALS.md",
      "pack.json",
    ],
  );

  const byName = new Map(pack.files.map((file) => [file.name, file.content]));
  const manifest = JSON.parse(byName.get("pack.json") ?? "{}");
  assert.equal(manifest.toolProfile?.preferredAccess, "read-only-first");
  assert.equal(manifest.toolProfile?.mode, "provider-agnostic");
  assert.deepEqual(
    manifest.exports?.map((entry: { path: string }) => entry.path),
    [
      "PROMPT.md",
      "README.md",
      "SPRINT.md",
      "CONTEXT-RULES.md",
      "EXPLORE-THEN-FREEZE.md",
      "READ-ONLY-AUDIT.md",
      "EXAMPLES.md",
      "EVALS.md",
    ],
  );

  const contextRules = byName.get("CONTEXT-RULES.md") ?? "";
  assert.match(contextRules, /\bwriter\b/);
  assert.match(contextRules, /\bauditor\b/);
  assert.match(contextRules, /\bdeployer\b/);
  assert.match(contextRules, /synthetic fixtures/i);
  assert.match(contextRules, /40-character/);

  const rpmPrompt = byName.get("PROMPT.md") ?? "";
  assert.match(rpmPrompt, /Result:/);
  assert.match(rpmPrompt, /Purpose:/);
  assert.match(rpmPrompt, /Scenario Contract/);
  assert.match(rpmPrompt, /forbidden_writes/);

  const freezePrompt = byName.get("EXPLORE-THEN-FREEZE.md") ?? "";
  assert.match(freezePrompt, /<60s|60 seconds/i);
  assert.match(freezePrompt, /pr_gate/);
  assert.match(freezePrompt, /integration/);
  assert.match(freezePrompt, /release_verification/);
  assert.match(freezePrompt, /nightly/);

  const auditPrompt = byName.get("READ-ONLY-AUDIT.md") ?? "";
  assert.match(auditPrompt, /synthetic_only/);
  assert.match(auditPrompt, /explicit_unknowns/);
  assert.match(auditPrompt, /negative_proof/);
  assert.match(auditPrompt, /commit_sha/);

  const sprint = byName.get("SPRINT.md") ?? "";
  assert.match(sprint, /10-Minute Run Sheet/i);
  assert.match(sprint, /0–2/);
  assert.match(sprint, /2–5/);
  assert.match(sprint, /5–8/);
  assert.match(sprint, /8–10/);
  assert.match(sprint, /CONTEXT-RULES\.md/);
  assert.match(sprint, /PROMPT\.md/);
  assert.match(sprint, /EXPLORE-THEN-FREEZE\.md/);
  assert.match(sprint, /READ-ONLY-AUDIT\.md/);

  const examples = byName.get("EXAMPLES.md") ?? "";
  const jsonBlocks = [...examples.matchAll(/```json\n([\s\S]*?)\n```/g)].map((match) => JSON.parse(match[1]));
  assert.equal(jsonBlocks.length, 3);

  const [scenario, auditContract, evalOutput] = jsonBlocks;
  assert.match(scenario.id, /^SCN-[A-Z0-9-]+$/);
  assert.ok(scenario.preconditions.length >= 1);
  assert.ok(scenario.inputs.length >= 1);
  assert.ok(scenario.expected_state.length >= 1);
  assert.ok(scenario.required_artifacts.length >= 1);
  assert.ok(scenario.forbidden_writes.length >= 1);
  assert.ok(scenario.max_runtime_seconds <= 60);

  assert.match(auditContract.id, /^SAC-[A-Z0-9-]+$/);
  assert.ok(auditContract.result.retest_window_days >= 14);
  assert.ok(auditContract.purpose?.decision_owner);
  assert.equal(auditContract.scenario_contract.id, scenario.id);
  const { writer, auditor, deployer } = auditContract.roles;
  assert.notEqual(writer, auditor);
  assert.notEqual(auditor, deployer);
  assert.notEqual(writer, deployer);
  assert.equal(auditContract.isolation.fixture_mode, "synthetic_only");
  assert.equal(auditContract.isolation.synthetic_fixtures_only, true);
  assert.equal(auditContract.isolation.prod_credentials_present, false);
  assert.equal(auditContract.isolation.live_pii_present, false);
  assert.equal(auditContract.isolation.outbound_writes_disabled, true);
  assert.match(auditContract.provenance.commit_sha, /^[0-9a-f]{40}$/);
  const evidenceKinds = auditContract.required_evidence.map((item: { kind: string }) => item.kind);
  assert.ok(evidenceKinds.includes("deterministic_test"));
  assert.ok(evidenceKinds.includes("negative_proof"));
  assert.ok(auditContract.explicit_unknowns.length >= 1);

  assert.equal(evalOutput.verdict, "pass_synthetic");
  assert.equal(evalOutput.outcomeStatus, "draft");
  assert.match(examples, /blocked_missing_evidence/);
  assert.match(examples, /\bfail\b/);

  const evals = byName.get("EVALS.md") ?? "";
  assert.match(evals, /Happy-path checks/i);
  assert.match(evals, /Edge cases/i);
  assert.match(evals, /Failure cases/i);

  const readme = byName.get("README.md") ?? "";
  assert.match(readme, /SPRINT\.md/);
  assert.match(readme, /EXAMPLES\.md/);
  assert.match(readme, /EVALS\.md/);
  assert.match(readme, /https:\/\/provableoutcomes\.ai\/diagnostic/);
});

test("VerifiedPassControl calculates cost only on pass and reruns the synthetic check without an agent", () => {
  const pack = getPack("verified-ai-outcomes-kit");
  assert.ok(pack);
  const examplesMd = pack.files.find((file) => file.name === "EXAMPLES.md")?.content ?? "";
  const example = extractKitSyntheticExample(examplesMd);
  assert.equal(example.scenarioId, "SCN-PO-MATH-01");
  assert.equal(example.contractId, "SAC-PO-001");
  assert.equal(example.defaultMinutes, 6);
  assert.equal(example.defaultModelCostUsd, 0.85);
  assert.equal(example.frozenRuntimeSeconds, 38);

  const passCalc = calculateVerifiedPass({
    minutes: 6,
    modelCostUsd: 0.85,
    checkResult: "pass",
  });
  assert.equal(passCalc.passed, true);
  assert.equal(passCalc.verifiedPasses, 1);
  assert.equal(passCalc.costPerVerifiedPass?.display, "$0.85 model + 6 min");

  const rerunCalc = calculateVerifiedPass({
    minutes: 6,
    modelCostUsd: 0.85,
    checkResult: "pass",
    frozenReruns: 1,
    frozenRuntimeSeconds: 38,
  });
  assert.equal(rerunCalc.verifiedPasses, 2);
  assert.equal(rerunCalc.costPerVerifiedPass?.modelCostUsd, 0.43);

  const failCalc = calculateVerifiedPass({
    minutes: 6,
    modelCostUsd: 0.85,
    checkResult: "fail",
  });
  assert.equal(failCalc.passed, false);
  assert.equal(failCalc.verifiedPasses, 0);
  assert.equal(failCalc.costPerVerifiedPass, null);

  const frozen = runFrozenSyntheticPoCheck(38);
  assert.equal(frozen.passed, true);
  assert.equal(frozen.linesChecked, 12);
  assert.equal(frozen.mismatchDiffUsd, 0.04);
  assert.equal(frozen.statusAfterCheck, "flagged_for_human_review");
  assert.equal(frozen.modelCostUsd, 0);

  const overBudget = runFrozenSyntheticPoCheck(61);
  assert.equal(overBudget.passed, false);
  assert.equal(overBudget.statusAfterCheck, "refused_over_budget");

  const passHtml = renderToStaticMarkup(
    React.createElement(VerifiedPassControl, { example, initialCheckResult: "pass" }),
  );
  assert.ok(passHtml.includes('data-passed="true"'));
  assert.ok(passHtml.includes('data-cost-per-verified-pass="$0.85 model + 6 min"'));
  assert.ok(passHtml.includes("Re-run frozen check (no agent)"));

  const failHtml = renderToStaticMarkup(
    React.createElement(VerifiedPassControl, { example, initialCheckResult: "fail" }),
  );
  assert.ok(failHtml.includes('data-passed="false"'));
  assert.ok(!failHtml.includes("data-cost-per-verified-pass="));
  assert.ok(failHtml.includes("No verified pass"));
});
