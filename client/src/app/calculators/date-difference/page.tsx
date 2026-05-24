"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function DateDifferenceCalculator() {
  const [startDate, setStartDate] = useState("2024-01-01");
  const [endDate, setEndDate] = useState("2024-12-31");

  const result = useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return null;

    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    if (days < 0) { months--; const prev = new Date(end.getFullYear(), end.getMonth(), 0); days += prev.getDate(); }
    if (months < 0) { years--; months += 12; }

    const totalDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;
    const weekdays = Array.from({ length: totalDays + 1 }, (_, i) => {
      const d = new Date(start); d.setDate(d.getDate() + i); return d.getDay();
    }).filter(d => d !== 0 && d !== 6).length;
    const weekends = totalDays + 1 - weekdays;

    return { years, months, days, totalDays, totalWeeks, totalHours, totalMinutes, weekdays, weekends };
  }, [startDate, endDate]);

  return (
    <CalculatorLayout title="Date Difference Calculator" description="Calculate the exact difference between two dates" icon="📅">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          {["Start Date", "End Date"].map((label, i) => (
            <div key={i} className="space-y-1.5">
              <label className="block text-sm font-medium">{label}</label>
              <input type="date" value={i === 0 ? startDate : endDate} onChange={(e) => i === 0 ? setStartDate(e.target.value) : setEndDate(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30" />
            </div>
          ))}
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result && (
            <>
              <ResultBox label="Date Difference" value={`${result.years} years, ${result.months} months, ${result.days} days`} highlight />
              <ResultBox label="Time Breakdown" value="" subResults={[
                { label: "Total Days", value: `${result.totalDays.toLocaleString()}` },
                { label: "Total Weeks", value: `${result.totalWeeks.toLocaleString()}` },
                { label: "Total Hours", value: `${result.totalHours.toLocaleString()}` },
                { label: "Total Minutes", value: `${result.totalMinutes.toLocaleString()}` },
                { label: "Weekdays", value: `${result.weekdays}` },
                { label: "Weekends", value: `${result.weekends}` },
              ]} />
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
