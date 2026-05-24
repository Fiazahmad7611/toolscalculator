"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

const taxBrackets = [
  { min: 0, max: 11000, rate: 0.10 },
  { min: 11000, max: 44725, rate: 0.12 },
  { min: 44725, max: 95375, rate: 0.22 },
  { min: 95375, max: 182100, rate: 0.24 },
  { min: 182100, max: 231250, rate: 0.32 },
  { min: 231250, max: 578125, rate: 0.35 },
  { min: 578125, max: Infinity, rate: 0.37 },
];

export default function TaxCalculator() {
  const [income, setIncome] = useState("75000");
  const [filing, setFiling] = useState("single");
  const [deductions, setDeductions] = useState("13850");

  const result = useMemo(() => {
    const inc = parseFloat(income) || 0;
    const ded = parseFloat(deductions) || 0;
    const taxable = Math.max(0, inc - ded);
    let tax = 0;
    const brackets: { min: number; max: number; rate: number; amount: number }[] = [];
    for (const b of taxBrackets) {
      if (taxable > b.min) {
        const amountInBracket = Math.min(taxable, b.max) - b.min;
        const bracketTax = amountInBracket * b.rate;
        tax += bracketTax;
        brackets.push({ ...b, amount: bracketTax });
      }
    }
    const effectiveRate = taxable > 0 ? (tax / inc) * 100 : 0;
    const afterTax = inc - tax;
    return { taxable, tax, effectiveRate, afterTax, brackets, monthlyTax: tax / 12, monthlyTakeHome: afterTax / 12 };
  }, [income, filing, deductions]);

  return (
    <CalculatorLayout title="Tax Calculator" description="Estimate your tax refund or amount owed" icon="📋">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <InputField label="Annual Income" value={income} onChange={setIncome} prefix="$" min={0} max={10000000} step={1000} />
          <InputField label="Filing Status" value={filing} onChange={setFiling} type="select" options={[
            { label: "Single", value: "single" },
            { label: "Married Filing Jointly", value: "married_joint" },
            { label: "Married Filing Separately", value: "married_separate" },
            { label: "Head of Household", value: "head" },
          ]} />
          <InputField label="Standard/Itemized Deductions" value={deductions} onChange={setDeductions} prefix="$" hint="2024 standard deduction: $13,850 (single), $27,700 (married joint)" min={0} max={500000} step={100} />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result && (
            <>
              <ResultBox label="Total Tax" value={`$${result.tax.toLocaleString()}`} highlight description={`Effective rate: ${result.effectiveRate.toFixed(1)}%`} />
              <ResultBox label="Summary" value="" subResults={[
                { label: "Taxable Income", value: `$${result.taxable.toLocaleString()}` },
                { label: "After-Tax Income", value: `$${result.afterTax.toLocaleString()}` },
                { label: "Monthly Tax", value: `$${result.monthlyTax.toFixed(2)}` },
                { label: "Monthly Take-Home", value: `$${result.monthlyTakeHome.toFixed(2)}` },
              ]} />
              <div className="p-5 rounded-2xl border border-border bg-card">
                <p className="text-sm font-medium mb-3">Tax Breakdown by Bracket</p>
                <div className="space-y-2">
                  {result.brackets.filter(b => b.amount > 0).map((b, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{b.rate * 100}% bracket</span>
                      <span className="font-medium">${b.amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
