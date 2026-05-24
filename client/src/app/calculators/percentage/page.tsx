"use client";

import { useState } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

type Mode = "percent-of" | "percent-change" | "is-percent-of";

export default function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("percent-of");
  const [val1, setVal1] = useState("20");
  const [val2, setVal2] = useState("200");

  const parseValue = (v: string) => parseFloat(v) || 0;

  const results = (() => {
    const a = parseValue(val1);
    const b = parseValue(val2);
    switch (mode) {
      case "percent-of":
        return {
          primary: `${a}% of ${b} = ${((a / 100) * b).toFixed(2)}`,
          formula: `${a} ÷ 100 × ${b} = ${((a / 100) * b).toFixed(2)}`,
          value: ((a / 100) * b).toFixed(2),
        };
      case "percent-change":
        return {
          primary: `Change = ${((b - a) / a * 100).toFixed(2)}%`,
          formula: `(${b} - ${a}) ÷ ${a} × 100 = ${((b - a) / a * 100).toFixed(2)}%`,
          value: ((b - a) / a * 100).toFixed(2),
        };
      case "is-percent-of":
        return {
          primary: `${a} is ${((a / b) * 100).toFixed(2)}% of ${b}`,
          formula: `${a} ÷ ${b} × 100 = ${((a / b) * 100).toFixed(2)}%`,
          value: ((a / b) * 100).toFixed(2),
        };
    }
  })();

  return (
    <CalculatorLayout title="Percentage Calculator" description="Calculate percentages, increases, decreases, and proportions" icon="📊">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <div className="flex gap-2 flex-wrap">
            {[
              { value: "percent-of" as Mode, label: "Percent of" },
              { value: "percent-change" as Mode, label: "Percent change" },
              { value: "is-percent-of" as Mode, label: "Is what %" },
            ].map((m) => (
              <button
                key={m.value}
                onClick={() => setMode(m.value)}
                className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                  mode === m.value
                    ? "border-purple-500 bg-purple-500/10 text-purple-600 dark:text-purple-400"
                    : "border-border text-muted-foreground hover:border-purple-500/30"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          {mode === "percent-of" && (
            <>
              <InputField label="Percentage" value={val1} onChange={setVal1} suffix="%" min={0} max={1000} step={0.1} />
              <InputField label="Of Value" value={val2} onChange={setVal2} min={0} step={0.01} />
            </>
          )}
          {mode === "percent-change" && (
            <>
              <InputField label="Original Value" value={val1} onChange={setVal1} min={0} step={0.01} />
              <InputField label="New Value" value={val2} onChange={setVal2} min={0} step={0.01} />
            </>
          )}
          {mode === "is-percent-of" && (
            <>
              <InputField label="Value (is)" value={val1} onChange={setVal1} min={0} step={0.01} />
              <InputField label="Of Value" value={val2} onChange={setVal2} min={0} step={0.01} />
            </>
          )}
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <ResultBox label="Result" value={results.primary} highlight />
          <ResultBox label="Formula" value={results.formula} />
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
