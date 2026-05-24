"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function MortgageCalculator() {
  const [price, setPrice] = useState("350000");
  const [down, setDown] = useState("70000");
  const [rate, setRate] = useState("6.875");
  const [years, setYears] = useState("30");
  const [tax, setTax] = useState("300");
  const [insurance, setInsurance] = useState("150");

  const result = useMemo(() => {
    const p = parseFloat(price) - parseFloat(down);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years) * 12;
    const monthlyTax = parseFloat(tax);
    const monthlyInsurance = parseFloat(insurance);
    if (p <= 0 || r <= 0 || n <= 0) return null;
    const principalAndInterest = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalMonthly = principalAndInterest + monthlyTax + monthlyInsurance;
    return {
      principalAndInterest: principalAndInterest.toFixed(2),
      totalMonthly: totalMonthly.toFixed(2),
      totalPayment: (principalAndInterest * n).toFixed(2),
      downPaymentPercent: ((parseFloat(down) / parseFloat(price)) * 100).toFixed(1),
    };
  }, [price, down, rate, years, tax, insurance]);

  return (
    <CalculatorLayout title="Mortgage Calculator" description="Estimate your monthly mortgage payments with amortization" icon="🏠">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <InputField label="Home Price" value={price} onChange={setPrice} prefix="$" min={0} max={50000000} step={1000} />
          <InputField label="Down Payment" value={down} onChange={setDown} prefix="$" min={0} max={50000000} step={1000} />
          {result && <p className="text-xs text-muted-foreground -mt-3">{result.downPaymentPercent}% down payment</p>}
          <InputField label="Interest Rate" value={rate} onChange={setRate} suffix="%" min={0} max={20} step={0.125} />
          <InputField label="Loan Term" value={years} onChange={setYears} suffix="years" type="select" options={[{ label: "30 years", value: "30" }, { label: "20 years", value: "20" }, { label: "15 years", value: "15" }, { label: "10 years", value: "10" }]} />
          <InputField label="Monthly Property Tax" value={tax} onChange={setTax} prefix="$" min={0} max={10000} step={10} />
          <InputField label="Monthly Insurance" value={insurance} onChange={setInsurance} prefix="$" min={0} max={5000} step={10} />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result && (
            <>
              <ResultBox label="Total Monthly Payment" value={`$${result.totalMonthly}`} highlight description={`$${parseFloat(price).toLocaleString()} home, ${result.downPaymentPercent}% down`} />
              <ResultBox label="Principal & Interest" value={`$${result.principalAndInterest}`} subResults={[
                { label: "Property Tax", value: `$${parseFloat(tax).toFixed(2)}` },
                { label: "Home Insurance", value: `$${parseFloat(insurance).toFixed(2)}` },
                { label: "Total Paid (Principal + Interest)", value: `$${parseFloat(result.totalPayment).toLocaleString()}` },
              ]} />
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
