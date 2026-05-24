"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function EMICalculator() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");

  const result = useMemo(() => {
    const p = parseFloat(amount);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(tenure) * 12;
    if (p <= 0 || r <= 0 || n <= 0) return null;
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - p;
    return { emi: emi.toFixed(2), totalPayment: totalPayment.toFixed(2), totalInterest: totalInterest.toFixed(2), interestPercent: ((totalInterest / totalPayment) * 100).toFixed(1) };
  }, [amount, rate, tenure]);

  return (
    <CalculatorLayout title="EMI Calculator" description="Calculate Equated Monthly Installments for loans" icon="📈">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <InputField label="Loan Amount" value={amount} onChange={setAmount} prefix="$" min={0} max={100000000} step={1000} />
          <InputField label="Annual Interest Rate" value={rate} onChange={setRate} suffix="%" min={0} max={30} step={0.1} />
          <InputField label="Loan Tenure" value={tenure} onChange={setTenure} suffix="years" min={1} max={40} step={1} />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result && (
            <>
              <ResultBox label="Monthly EMI" value={`$${result.emi}`} highlight description={`${tenure} year loan at ${rate}%`} />
              <ResultBox label="Payment Summary" value="" subResults={[
                { label: "Principal Amount", value: `$${parseFloat(amount).toLocaleString()}` },
                { label: "Total Interest", value: `$${parseFloat(result.totalInterest).toLocaleString()}` },
                { label: "Total Payment", value: `$${parseFloat(result.totalPayment).toLocaleString()}` },
              ]} />
              <div className="p-5 rounded-2xl border border-border bg-card">
                <p className="text-sm text-muted-foreground mb-3">Interest vs Principal</p>
                <div className="h-4 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all" style={{ width: `${result.interestPercent}%` }} />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Principal ({100 - parseFloat(result.interestPercent)}%)</span>
                  <span>Interest ({result.interestPercent}%)</span>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
