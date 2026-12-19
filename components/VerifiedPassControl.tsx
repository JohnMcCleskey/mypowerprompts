"use client";

import React, { useState } from "react";
import {
  type FrozenCheckResult,
  type KitSyntheticExample,
  calculateVerifiedPass,
  runFrozenSyntheticPoCheck,
} from "@/lib/verified-pass";

type VerifiedPassControlProps = {
  example: KitSyntheticExample;
  initialCheckResult?: "pass" | "fail";
};

export function VerifiedPassControl({
  example,
  initialCheckResult = "pass",
}: VerifiedPassControlProps) {
  const [minutes, setMinutes] = useState(String(example.defaultMinutes));
  const [modelCost, setModelCost] = useState(String(example.defaultModelCostUsd));
  const [checkResult, setCheckResult] = useState<"pass" | "fail">(initialCheckResult);
  const [frozenReruns, setFrozenReruns] = useState(0);
  const [lastFrozenRun, setLastFrozenRun] = useState<FrozenCheckResult | null>(null);

  const parsedMinutes = minutes.trim() === "" ? Number.NaN : Number(minutes);
  const parsedModelCost = modelCost.trim() === "" ? Number.NaN : Number(modelCost);

  const calc = calculateVerifiedPass({
    minutes: parsedMinutes,
    modelCostUsd: parsedModelCost,
    checkResult,
    frozenReruns,
    frozenRuntimeSeconds: example.frozenRuntimeSeconds,
  });

  function onResultChange(next: "pass" | "fail") {
    setCheckResult(next);
    if (next === "fail") {
      setFrozenReruns(0);
      setLastFrozenRun(null);
    }
  }

  function onRerunFrozen() {
    const result = runFrozenSyntheticPoCheck(example.frozenRuntimeSeconds);
    setLastFrozenRun(result);
    if (result.passed) {
      setCheckResult("pass");
      setFrozenReruns((count) => count + 1);
    }
  }

  return (
    <section className="pass-control" aria-label="Cost per verified pass calculator">
      <div className="pass-control-head">
        <p className="eyebrow">Try your own numbers · Synthetic example ({example.scenarioId})</p>
        <h2>Cost per verified pass</h2>
        <p className="muted">
          Adjust minutes, model cost, and pass or fail on <code>{example.contractId}</code>. Runs
          locally in your browser with no account and no network call.
        </p>
      </div>

      <div className="pass-control-grid">
        <label className="pass-field">
          <span>Minutes</span>
          <input
            type="number"
            min="0"
            step="0.5"
            value={minutes}
            onChange={(event) => setMinutes(event.target.value)}
          />
        </label>

        <label className="pass-field">
          <span>Model cost ($)</span>
          <input
            type="number"
            min="0"
            step="0.05"
            value={modelCost}
            onChange={(event) => setModelCost(event.target.value)}
          />
        </label>

        <label className="pass-field">
          <span>Check result</span>
          <select
            value={checkResult}
            onChange={(event) => onResultChange(event.target.value === "fail" ? "fail" : "pass")}
          >
            <option value="pass">Pass</option>
            <option value="fail">Fail</option>
          </select>
        </label>
      </div>

      <div
        className="pass-control-output"
        data-passed={calc.passed ? "true" : "false"}
        aria-live="polite"
      >
        {calc.costPerVerifiedPass ? (
          <>
            <p className="pass-value" data-cost-per-verified-pass={calc.costPerVerifiedPass.display}>
              <strong>Cost per verified pass:</strong>{" "}
              <code>{calc.costPerVerifiedPass.display}</code>
              {calc.verifiedPasses > 1 ? (
                <span className="muted"> ({calc.verifiedPasses} verified passes)</span>
              ) : null}
            </p>
            <div className="actions">
              <button type="button" className="btn" onClick={onRerunFrozen}>
                Re-run frozen check (no agent)
              </button>
              {frozenReruns > 0 ? (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setFrozenReruns(0);
                    setLastFrozenRun(null);
                  }}
                >
                  Reset re-runs
                </button>
              ) : null}
            </div>
            {lastFrozenRun ? (
              <p className="pass-receipt">
                {lastFrozenRun.linesChecked}/{lastFrozenRun.linesChecked} synthetic lines checked ·{" "}
                ${lastFrozenRun.mismatchDiffUsd.toFixed(2)} mismatch →{" "}
                <code>{lastFrozenRun.statusAfterCheck}</code> · ${lastFrozenRun.modelCostUsd.toFixed(2)}{" "}
                model cost · {lastFrozenRun.runtimeSeconds}s frozen budget
              </p>
            ) : null}
          </>
        ) : (
          <p className="pass-blocked">
            No verified pass — cost per verified pass appears only when the check passes.
          </p>
        )}
      </div>
    </section>
  );
}
