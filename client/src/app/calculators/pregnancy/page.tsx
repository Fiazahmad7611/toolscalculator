"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function PregnancyCalculator() {
  const [method, setMethod] = useState<"lmp" | "due">("lmp");
  const [lmp, setLmp] = useState(() => {
    const d = new Date(); d.setDate(d.getDate() - 60); return d.toISOString().split("T")[0];
  });
  const [dueDate, setDueDate] = useState(() => {
    const d = new Date(); d.setDate(d.getDate() + 200); return d.toISOString().split("T")[0];
  });
  const [cycleLength, setCycleLength] = useState("28");

  const results = useMemo(() => {
    if (method === "lmp") {
      const lmpDate = new Date(lmp);
      if (isNaN(lmpDate.getTime())) return null;
      const due = new Date(lmpDate);
      due.setDate(due.getDate() + 280);
      const today = new Date();
      const daysPregnant = Math.floor((today.getTime() - lmpDate.getTime()) / (1000 * 60 * 60 * 24));
      const weeksPregnant = Math.floor(daysPregnant / 7);
      const daysRemaining = Math.max(0, 280 - daysPregnant);
      const trimester = daysPregnant <= 91 ? 1 : daysPregnant <= 196 ? 2 : 3;
      const conception = new Date(lmpDate);
      conception.setDate(conception.getDate() + 14 + (parseInt(cycleLength) - 28));
      return { dueDate: due.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }), weeksPregnant, daysPregnant, daysRemaining, trimester, conceptionDate: conception.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) };
    } else {
      const due = new Date(dueDate);
      if (isNaN(due.getTime())) return null;
      const lmpCalc = new Date(due);
      lmpCalc.setDate(lmpCalc.getDate() - 280);
      const today = new Date();
      const daysPregnant = Math.floor((today.getTime() - lmpCalc.getTime()) / (1000 * 60 * 60 * 24));
      const weeksPregnant = Math.floor(daysPregnant / 7);
      const daysRemaining = Math.max(0, Math.floor((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
      const trimester = daysPregnant <= 91 ? 1 : daysPregnant <= 196 ? 2 : 3;
      return { dueDate: due.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }), weeksPregnant, daysPregnant, daysRemaining, trimester, conceptionDate: "" };
    }
  }, [method, lmp, dueDate, cycleLength]);

  return (
    <CalculatorLayout title="Pregnancy Calculator" description="Calculate due date, conception date, and pregnancy week" icon="👶">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <div className="flex gap-2">
            {[{ v: "lmp" as const, l: "By LMP" }, { v: "due" as const, l: "By Due Date" }].map((m) => (
              <button key={m.v} onClick={() => setMethod(m.v)} className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all ${method === m.v ? "border-purple-500 bg-purple-500/10 text-purple-600" : "border-border text-muted-foreground"}`}>{m.l}</button>
            ))}
          </div>
          {method === "lmp" ? (
            <>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium">First day of last menstrual period</label>
                <input type="date" value={lmp} onChange={(e) => setLmp(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30" />
              </div>
              <InputField label="Average Cycle Length" value={cycleLength} onChange={setCycleLength} suffix="days" min={20} max={45} step={1} />
            </>
          ) : (
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">Expected Due Date</label>
              <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30" />
            </div>
          )}
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {results && (
            <>
              <ResultBox label="Estimated Due Date" value={results.dueDate} highlight description={results.daysRemaining > 0 ? `${results.daysRemaining} days remaining` : "Due date passed"} />
              <ResultBox label="Pregnancy Progress" value="" subResults={[
                { label: "Weeks Pregnant", value: `${results.weeksPregnant} weeks` },
                { label: "Days Pregnant", value: `${results.daysPregnant} days` },
                { label: "Trimester", value: `${results.trimester === 1 ? "First" : results.trimester === 2 ? "Second" : "Third"} Trimester` },
                ...(results.conceptionDate ? [{ label: "Estimated Conception", value: results.conceptionDate }] : []),
              ]} />
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
