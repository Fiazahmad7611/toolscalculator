"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function TipCalculator() {
  const [bill, setBill] = useState("85.50");
  const [tipPercent, setTipPercent] = useState("15");
  const [split, setSplit] = useState("2");

  const result = useMemo(() => {
    const b = parseFloat(bill);
    const tp = parseFloat(tipPercent);
    const s = parseInt(split) || 1;
    if (!b || !tp) return null;
    const tipAmount = b * (tp / 100);
    const totalBill = b + tipAmount;
    const perPerson = totalBill / s;
    const tipPerPerson = tipAmount / s;
    return { tipAmount: tipAmount.toFixed(2), totalBill: totalBill.toFixed(2), perPerson: perPerson.toFixed(2), tipPerPerson: tipPerPerson.toFixed(2) };
  }, [bill, tipPercent, split]);

  return (
    <CalculatorLayout title="Tip Calculator" description="Calculate tip amount and split bills between people" icon="💵">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <InputField label="Bill Amount" value={bill} onChange={setBill} prefix="$" min={0} step={0.01} />
          <InputField label="Tip Percentage" value={tipPercent} onChange={setTipPercent} suffix="%" min={0} max={100} step={1} />
          <div className="flex gap-1">
            {[10, 15, 18, 20, 25].map(pct => (
              <button key={pct} onClick={() => setTipPercent(pct.toString())} className={`flex-1 py-2 rounded-lg border text-xs font-medium transition-all ${tipPercent === pct.toString() ? "border-purple-500 bg-purple-500/10 text-purple-600" : "border-border text-muted-foreground hover:border-purple-500/30"}`}>{pct}%</button>
            ))}
          </div>
          <InputField label="Split Between" value={split} onChange={setSplit} suffix="people" min={1} max={50} step={1} />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result && (
            <>
              <ResultBox label="Total Bill (with tip)" value={`$${result.totalBill}`} highlight description={parseInt(split) > 1 ? `Split between ${split} people` : "No split"} />
              <ResultBox label="Bill Breakdown" value="" subResults={[
                { label: "Bill Amount", value: `$${parseFloat(bill).toFixed(2)}` },
                { label: "Tip Amount", value: `$${result.tipAmount}` },
                { label: "Tip per Person", value: `$${result.tipPerPerson}` },
                ...(parseInt(split) > 1 ? [{ label: "Each Pays", value: `$${result.perPerson}` }] : []),
              ]} />
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
