export type KitSyntheticExample = {
  scenarioId: string;
  contractId: string;
  workflow: string;
  defaultMinutes: number;
  defaultModelCostUsd: number;
  costBudgetUsd: number;
  frozenRuntimeSeconds: number;
  inputLabel: string;
  expectedState: string[];
};

export type SyntheticPoLine = {
  id: string;
  quantity: number;
  unitPrice: number;
  reportedSubtotal: number;
};

export type FrozenCheckResult = {
  passed: boolean;
  linesChecked: number;
  mismatchDiffUsd: number;
  statusAfterCheck: "flagged_for_human_review" | "approved" | "refused_over_budget";
  modelCostUsd: 0;
  runtimeSeconds: number;
};

export type VerifiedPassResult = {
  passed: boolean;
  verifiedPasses: number;
  costPerVerifiedPass: {
    modelCostUsd: number;
    minutes: number;
    display: string;
  } | null;
};

export const MAX_FROZEN_RUNTIME_SECONDS = 60;

// 12 synthetic PO line items matching synthetic/po-discount-tax-rounding.json:
// 11 exact items plus 1 intentional $0.04 tax/rounding mismatch on PO-12.
export const SYNTHETIC_PO_FIXTURE_LINES: readonly SyntheticPoLine[] = Object.freeze([
  { id: "PO-01", quantity: 2, unitPrice: 12.5, reportedSubtotal: 25.0 },
  { id: "PO-02", quantity: 4, unitPrice: 7.25, reportedSubtotal: 29.0 },
  { id: "PO-03", quantity: 1, unitPrice: 99.0, reportedSubtotal: 99.0 },
  { id: "PO-04", quantity: 5, unitPrice: 3.4, reportedSubtotal: 17.0 },
  { id: "PO-05", quantity: 3, unitPrice: 18.0, reportedSubtotal: 54.0 },
  { id: "PO-06", quantity: 10, unitPrice: 2.15, reportedSubtotal: 21.5 },
  { id: "PO-07", quantity: 6, unitPrice: 4.5, reportedSubtotal: 27.0 },
  { id: "PO-08", quantity: 2, unitPrice: 41.2, reportedSubtotal: 82.4 },
  { id: "PO-09", quantity: 8, unitPrice: 1.75, reportedSubtotal: 14.0 },
  { id: "PO-10", quantity: 1, unitPrice: 63.0, reportedSubtotal: 63.0 },
  { id: "PO-11", quantity: 3, unitPrice: 11.1, reportedSubtotal: 33.3 },
  { id: "PO-12", quantity: 4, unitPrice: 12.0, reportedSubtotal: 48.04 },
]);

export function extractKitSyntheticExample(examplesMarkdown: string): KitSyntheticExample {
  const blocks = [...examplesMarkdown.matchAll(/```json\n([\s\S]*?)\n```/g)].map(
    (match) => JSON.parse(match[1]) as Record<string, unknown>,
  );
  if (blocks.length < 2) {
    throw new Error("EXAMPLES.md must contain scenario and Safe Audit Contract JSON blocks");
  }
  const scenario = blocks[0];
  const contract = blocks[1];
  const result = (contract.result ?? {}) as Record<string, unknown>;
  const inputs = Array.isArray(scenario.inputs) ? scenario.inputs : [];
  const expectedState = Array.isArray(scenario.expected_state)
    ? scenario.expected_state.filter((item): item is string => typeof item === "string")
    : [];

  return {
    scenarioId: String(scenario.id ?? "SCN-PO-MATH-01"),
    contractId: String(contract.id ?? "SAC-PO-001"),
    workflow: String(contract.workflow ?? "Synthetic purchase-order line-item verification"),
    defaultMinutes: typeof result.minutes === "number" ? result.minutes : 6,
    defaultModelCostUsd: typeof result.model_cost_usd === "number" ? result.model_cost_usd : 0.85,
    costBudgetUsd: typeof result.cost_budget_usd === "number" ? result.cost_budget_usd : 10,
    frozenRuntimeSeconds:
      typeof scenario.max_runtime_seconds === "number" ? scenario.max_runtime_seconds : 38,
    inputLabel: typeof inputs[0] === "string" ? inputs[0] : "synthetic/po-discount-tax-rounding.json",
    expectedState,
  };
}

/** Deterministic in-memory PO math check — zero network or model calls. */
export function runFrozenSyntheticPoCheck(
  runtimeSeconds = 38,
): FrozenCheckResult {
  if (
    !Number.isFinite(runtimeSeconds) ||
    runtimeSeconds <= 0 ||
    runtimeSeconds > MAX_FROZEN_RUNTIME_SECONDS
  ) {
    return {
      passed: false,
      linesChecked: 0,
      mismatchDiffUsd: 0,
      statusAfterCheck: "refused_over_budget",
      modelCostUsd: 0,
      runtimeSeconds,
    };
  }

  let maxDiff = 0;
  let flagged = false;
  for (const line of SYNTHETIC_PO_FIXTURE_LINES) {
    const expected = Math.round(line.quantity * line.unitPrice * 100) / 100;
    const diff = Math.round(Math.abs(line.reportedSubtotal - expected) * 100) / 100;
    if (diff > maxDiff) maxDiff = diff;
    if (diff > 0.01) flagged = true;
  }

  return {
    passed: flagged && Math.abs(maxDiff - 0.04) < 0.001,
    linesChecked: SYNTHETIC_PO_FIXTURE_LINES.length,
    mismatchDiffUsd: maxDiff,
    statusAfterCheck: flagged ? "flagged_for_human_review" : "approved",
    modelCostUsd: 0,
    runtimeSeconds,
  };
}

/** Show cost per verified pass ONLY when the check passes with valid non-negative numbers. */
export function calculateVerifiedPass({
  minutes,
  modelCostUsd,
  checkResult,
  frozenReruns = 0,
  frozenRuntimeSeconds = 38,
}: {
  minutes: number;
  modelCostUsd: number;
  checkResult: "pass" | "fail";
  frozenReruns?: number;
  frozenRuntimeSeconds?: number;
}): VerifiedPassResult {
  if (
    checkResult !== "pass" ||
    !Number.isFinite(minutes) ||
    minutes < 0 ||
    !Number.isFinite(modelCostUsd) ||
    modelCostUsd < 0
  ) {
    return { passed: false, verifiedPasses: 0, costPerVerifiedPass: null };
  }

  const reruns = Math.max(0, Math.floor(frozenReruns));
  const verifiedPasses = 1 + reruns;
  const perPassModelUsd = Math.round((modelCostUsd / verifiedPasses) * 100) / 100;
  const totalMinutes = minutes + reruns * (frozenRuntimeSeconds / 60);
  const perPassMinutes = Math.round((totalMinutes / verifiedPasses) * 100) / 100;

  return {
    passed: true,
    verifiedPasses,
    costPerVerifiedPass: {
      modelCostUsd: perPassModelUsd,
      minutes: perPassMinutes,
      display: `$${perPassModelUsd.toFixed(2)} model + ${perPassMinutes} min`,
    },
  };
}
