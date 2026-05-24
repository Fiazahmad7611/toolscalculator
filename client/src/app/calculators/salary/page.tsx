"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function SalaryCalculator() {
  const [type, setType] = useState<"hourly" | "annual">("hourly");
  const [hourly, setHourly] = useState("25");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");
  const [annual, setAnnual] = useState("52000");

  const results = useMemo(() => {
    if (type === "hourly") {
      const h = parseFloat(hourly) || 0;
      const hpw = parseFloat(hoursPerWeek) || 40;
      const wpy = parseInt(weeksPerYear) || 52;
      const weekly = h * hpw;
      const monthly = (weekly * wpy) / 12;
      const yearly = weekly * wpy;
      const daily = h * 8;
      return { hourly: h, daily, weekly, monthly, yearly };
    } else {
      const a = parseFloat(annual) || 0;
      const hpw = parseFloat(hoursPerWeek) || 40;
      const wpy = parseInt(weeksPerYear) || 52;
      const weekly = a / wpy;
      const monthly = a / 12;
      const daily = weekly / 5;
      const h = weekly / hpw;
      return { hourly: h, daily, weekly, monthly, yearly: a };
    }
  }, [type, hourly, hoursPerWeek, weeksPerYear, annual]);

  return (
    <CalculatorLayout title="Salary Calculator" description="Convert between hourly, weekly, monthly, and yearly salary" icon="💰">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <div className="flex gap-2">
            {[
              { value: "hourly" as const, label: "Hourly → Annual" },
              { value: "annual" as const, label: "Annual → Hourly" },
            ].map((m) => (
              <button key={m.value} onClick={() => setType(m.value)} className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all ${type === m.value ? "border-purple-500 bg-purple-500/10 text-purple-600 dark:text-purple-400" : "border-border text-muted-foreground hover:border-purple-500/30"}`}>{m.label}</button>
            ))}
          </div>
          {type === "hourly" ? (
            <>
              <InputField label="Hourly Rate" value={hourly} onChange={setHourly} prefix="$" min={0} step={0.25} />
              <InputField label="Hours per Week" value={hoursPerWeek} onChange={setHoursPerWeek} min={1} max={168} step={1} />
              <InputField label="Weeks per Year" value={weeksPerYear} onChange={setWeeksPerYear} type="select" options={[{ label: "52 weeks (full-time)", value: "52" }, { label: "50 weeks (2 weeks unpaid)", value: "50" }, { label: "48 weeks (4 weeks unpaid)", value: "48" }]} />
            </>
          ) : (
            <InputField label="Annual Salary" value={annual} onChange={setAnnual} prefix="$" min={0} step={1000} />
          )}
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <ResultBox label={type === "hourly" ? "Annual Salary" : "Hourly Rate"} value={type === "hourly" ? `$${results.yearly.toLocaleString()}` : `$${results.hourly.toFixed(2)}`} highlight />
          <ResultBox label="Breakdown" value="" subResults={[
            { label: "Hourly", value: `$${results.hourly.toFixed(2)}` },
            { label: "Daily (8h)", value: `$${results.daily.toFixed(2)}` },
            { label: "Weekly", value: `$${results.weekly.toFixed(2)}` },
            { label: "Monthly", value: `$${results.monthly.toFixed(2)}` },
            { label: "Yearly", value: `$${results.yearly.toLocaleString()}` },
          ]} />
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
