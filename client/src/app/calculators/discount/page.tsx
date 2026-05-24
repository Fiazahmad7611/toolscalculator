"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function DiscountCalculator() {
  const [original, setOriginal] = useState("100");
  const [discount, setDiscount] = useState("20");
  const [type, setType] = useState<"percent" | "amount">("percent");
  const [discountAmount, setDiscountAmount] = useState("15");

  const result = useMemo(() => {
    const orig = parseFloat(original);
    if (type === "percent") {
      const discPct = parseFloat(discount);
      const discAmt = orig * (discPct / 100);
      const final = orig - discAmt;
      const saved = discAmt;
      return { finalPrice: final.toFixed(2), saved: saved.toFixed(2), discountPercent: discPct, savedPercent: 100 };
    } else {
      const discAmt = parseFloat(discountAmount);
      const final = orig - discAmt;
      const discPct = (discAmt / orig) * 100;
      return { finalPrice: final.toFixed(2), saved: discAmt.toFixed(2), discountPercent: discPct, savedPercent: discPct };
    }
  }, [original, discount, type, discountAmount]);

  return (
    <CalculatorLayout title="Discount Calculator" description="Calculate final price after discount and savings" icon="🏷️">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <InputField label="Original Price" value={original} onChange={setOriginal} prefix="$" min={0} step={0.01} />
          <div className="flex gap-2">
            {[{ v: "percent" as const, l: "By Percentage" }, { v: "amount" as const, l: "By Amount" }].map((m) => (
              <button key={m.v} onClick={() => setType(m.v)} className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all ${type === m.v ? "border-purple-500 bg-purple-500/10 text-purple-600" : "border-border text-muted-foreground"}`}>{m.l}</button>
            ))}
          </div>
          {type === "percent" ? (
            <InputField label="Discount Percentage" value={discount} onChange={setDiscount} suffix="%" min={0} max={100} step={0.5} />
          ) : (
            <InputField label="Discount Amount" value={discountAmount} onChange={setDiscountAmount} prefix="$" min={0} step={0.01} />
          )}
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result && (
            <>
              <ResultBox label="Final Price" value={`$${result.finalPrice}`} highlight description={`You save $${result.saved}`} />
              <ResultBox label="Savings Summary" value="" subResults={[
                { label: "Original Price", value: `$${parseFloat(original).toFixed(2)}` },
                { label: "You Save", value: `$${result.saved}` },
                { label: "Discount", value: `${result.discountPercent.toFixed(1)}%` },
              ]} />
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
