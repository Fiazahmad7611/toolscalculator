"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function CalorieCalculator() {
  const [age, setAge] = useState("30");
  const [gender, setGender] = useState("male");
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");
  const [activity, setActivity] = useState("moderate");

  const result = useMemo(() => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);
    if (!w || !h || !a) return null;

    let bmr: number;
    if (gender === "male") {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      extra: 1.9,
    };

    const tdee = bmr * (activityMultipliers[activity] || 1.55);

    return {
      bmr: bmr.toFixed(0),
      tdee: tdee.toFixed(0),
      lose05: (tdee - 500).toFixed(0),
      lose1: (tdee - 1000).toFixed(0),
      gain05: (tdee + 500).toFixed(0),
    };
  }, [age, gender, weight, height, activity]);

  return (
    <CalculatorLayout title="Calorie Calculator" description="Calculate your daily calorie needs based on activity level" icon="🔥">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <InputField label="Age" value={age} onChange={setAge} suffix="years" min={10} max={120} step={1} />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Gender</label>
            <div className="flex gap-2">
              {["male", "female"].map((g) => (
                <button key={g} onClick={() => setGender(g)} className={`flex-1 py-2.5 rounded-xl border text-sm font-medium capitalize transition-all ${gender === g ? "border-purple-500 bg-purple-500/10 text-purple-600 dark:text-purple-400" : "border-border bg-background text-muted-foreground"}`}>{g}</button>
              ))}
            </div>
          </div>
          <InputField label="Weight" value={weight} onChange={setWeight} suffix="kg" min={20} max={400} step={0.5} />
          <InputField label="Height" value={height} onChange={setHeight} suffix="cm" min={50} max={300} step={0.5} />
          <InputField label="Activity Level" value={activity} onChange={setActivity} type="select" options={[
            { label: "Sedentary (desk job, no exercise)", value: "sedentary" },
            { label: "Light (1-3 days/week)", value: "light" },
            { label: "Moderate (3-5 days/week)", value: "moderate" },
            { label: "Active (6-7 days/week)", value: "active" },
            { label: "Extra Active (athlete)", value: "extra" },
          ]} />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result && (
            <>
              <ResultBox label="Daily Calorie Needs (TDEE)" value={`${result.tdee} cal/day`} highlight description={`Basal Metabolic Rate: ${result.bmr} cal/day`} />
              <ResultBox label="Weight Management" value="" subResults={[
                { label: "Maintain weight", value: `${result.tdee} cal/day` },
                { label: "Lose 0.5 kg/week", value: `${result.lose05} cal/day` },
                { label: "Lose 1 kg/week", value: `${result.lose1} cal/day` },
                { label: "Gain 0.5 kg/week", value: `${result.gain05} cal/day` },
              ]} />
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
