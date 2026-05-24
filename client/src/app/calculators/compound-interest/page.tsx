"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("10");
  const [compound, setCompound] = useState("12");
  const [monthly, setMonthly] = useState("200");

  const result = useMemo(() => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(years);
    const n = parseFloat(compound);
    const m = parseFloat(monthly);
    if (p <= 0 || r <= 0 || t <= 0 || n <= 0) return null;

    const ratePerPeriod = r / n;
    const totalPeriods = n * t;
    const futureValue = p * Math.pow(1 + ratePerPeriod, totalPeriods);
    const fvMonthly = m * ((Math.pow(1 + ratePerPeriod, totalPeriods) - 1) / ratePerPeriod);
    const totalValue = futureValue + fvMonthly;
    const totalContributions = p + m * totalPeriods;
    const totalInterest = totalValue - totalContributions;

    return { futureValue: futureValue.toFixed(2), fvMonthly: fvMonthly.toFixed(2), totalValue: totalValue.toFixed(2), totalContributions: totalContributions.toFixed(2), totalInterest: totalInterest.toFixed(2) };
  }, [principal, rate, years, compound, monthly]);

  return (
    <CalculatorLayout title="Compound Interest Calculator" description="See how your money grows with compound interest" icon="📊">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <InputField label="Initial Investment" value={principal} onChange={setPrincipal} prefix="$" min={0} max={100000000} step={100} />
          <InputField label="Annual Interest Rate" value={rate} onChange={setRate} suffix="%" min={0} max={50} step={0.1} />
          <InputField label="Time Period" value={years} onChange={setYears} suffix="years" min={1} max={50} step={1} />
          <InputField label="Compound Frequency" value={compound} onChange={setCompound} type="select" options={[
            { label: "Daily", value: "365" }, { label: "Weekly", value: "52" }, { label: "Monthly", value: "12" }, { label: "Quarterly", value: "4" }, { label: "Semi-annually", value: "2" }, { label: "Annually", value: "1" },
          ]} />
          <InputField label="Monthly Contribution" value={monthly} onChange={setMonthly} prefix="$" min={0} max={100000} step={50} />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result && (
            <>
              <ResultBox label="Future Value" value={`$${parseFloat(result.totalValue).toLocaleString()}`} highlight description={`Initial $${parseFloat(principal).toLocaleString()} grew over ${years} years`} />
              <ResultBox label="Growth Breakdown" value="" subResults={[
                { label: "Total Contributions", value: `$${parseFloat(result.totalContributions).toLocaleString()}` },
                { label: "Total Interest Earned", value: `$${parseFloat(result.totalInterest).toLocaleString()}` },
                { label: "Principal Growth", value: `$${parseFloat(result.futureValue).toLocaleString()}` },
                { label: "Contributions Growth", value: `$${parseFloat(result.fvMonthly).toLocaleString()}` },
              ]} />
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
