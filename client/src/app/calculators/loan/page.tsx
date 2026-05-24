"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function LoanCalculator() {
  const [amount, setAmount] = useState("25000");
  const [rate, setRate] = useState("6.5");
  const [years, setYears] = useState("5");

  const result = useMemo(() => {
    const p = parseFloat(amount);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years) * 12;
    if (p <= 0 || r <= 0 || n <= 0) return null;
    const monthly = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = monthly * n;
    const totalInterest = totalPayment - p;
    return { monthly: monthly.toFixed(2), totalPayment: totalPayment.toFixed(2), totalInterest: totalInterest.toFixed(2) };
  }, [amount, rate, years]);

  return (
    <CalculatorLayout title="Loan Calculator" description="Calculate monthly payments, interest, and total loan cost" icon="🏦">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <InputField label="Loan Amount" value={amount} onChange={setAmount} prefix="$" min={0} max={10000000} step={100} />
          <InputField label="Annual Interest Rate" value={rate} onChange={setRate} suffix="%" min={0} max={30} step={0.1} />
          <InputField label="Loan Term" value={years} onChange={setYears} suffix="years" min={1} max={40} step={1} />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result && (
            <>
              <ResultBox label="Monthly Payment" value={`$${result.monthly}`} highlight />
              <ResultBox label="Total Payment" value={`$${result.totalPayment}`} subResults={[
                { label: "Principal", value: `$${parseFloat(amount).toLocaleString()}` },
                { label: "Total Interest", value: `$${parseFloat(result.totalInterest).toLocaleString()}` },
              ]} />
              <div className="p-5 rounded-2xl border border-border bg-card">
                <p className="text-sm text-muted-foreground mb-3">Amortization Summary</p>
                <div className="h-3 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 overflow-hidden relative">
                  <div className="absolute inset-0 bg-muted/30" style={{ width: `${(parseFloat(amount) / parseFloat(result.totalPayment)) * 100}%` }} />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500" /> Principal</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-500" /> Interest</span>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
