"use client";

import { useState } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function BMICalculator() {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");
  const [age, setAge] = useState("30");
  const [gender, setGender] = useState("male");

  const w = parseFloat(weight);
  const h = parseFloat(height);
  const a = parseInt(age);

  const bmi = h > 0 ? w / ((h / 100) * (h / 100)) : 0;
  const bmiRounded = bmi.toFixed(1);

  const getCategory = (b: number) => {
    if (b < 18.5) return { label: "Underweight", color: "text-blue-500", range: "Below 18.5" };
    if (b < 25) return { label: "Normal", color: "text-green-500", range: "18.5 – 24.9" };
    if (b < 30) return { label: "Overweight", color: "text-yellow-500", range: "25 – 29.9" };
    if (b < 35) return { label: "Obese Class I", color: "text-orange-500", range: "30 – 34.9" };
    if (b < 40) return { label: "Obese Class II", color: "text-red-500", range: "35 – 39.9" };
    return { label: "Obese Class III", color: "text-red-600", range: "40 or above" };
  };

  const category = getCategory(bmi);
  const idealMin = 18.5 * ((h / 100) * (h / 100));
  const idealMax = 24.9 * ((h / 100) * (h / 100));

  return (
    <CalculatorLayout
      title="BMI Calculator"
      description="Calculate your Body Mass Index and assess your weight category"
      icon="⚖️"
    >
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-5 p-6 rounded-2xl border border-border bg-card"
        >
          <InputField label="Weight" value={weight} onChange={setWeight} suffix="kg" min={20} max={400} step={0.1} />
          <InputField label="Height" value={height} onChange={setHeight} suffix="cm" min={50} max={300} step={0.5} />
          <InputField label="Age" value={age} onChange={setAge} suffix="years" min={2} max={120} step={1} />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Gender</label>
            <div className="flex gap-2">
              {["male", "female"].map((g) => (
                <button
                  key={g}
                  onClick={() => setGender(g)}
                  className={`flex-1 py-2.5 rounded-xl border text-sm font-medium capitalize transition-all ${
                    gender === g
                      ? "border-purple-500 bg-purple-500/10 text-purple-600 dark:text-purple-400"
                      : "border-border bg-background text-muted-foreground hover:border-purple-500/30"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <ResultBox label="Your BMI" value={bmiRounded} highlight description={`Category: ${category.label}`} />
          <div className="p-5 rounded-2xl border border-border bg-card">
            <p className="text-sm text-muted-foreground mb-3">BMI Category</p>
            <div className="relative h-3 rounded-full bg-gradient-to-r from-blue-400 via-green-400 via-yellow-400 via-orange-400 to-red-500 overflow-hidden">
              <div
                className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 border-white bg-purple-600 shadow-lg transition-all"
                style={{ left: `${Math.min(Math.max((bmi / 45) * 100, 0), 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>16</span>
              <span>40+</span>
            </div>
          </div>
          <ResultBox
            label="Healthy BMI Range"
            value="18.5 – 24.9"
            subResults={[
              { label: "Ideal Weight Range", value: `${idealMin.toFixed(1)} – ${idealMax.toFixed(1)} kg` },
              { label: "Your BMI Category", value: category.label },
            ]}
          />
          <div className="p-5 rounded-2xl border border-border bg-gradient-to-br from-purple-500/5 to-cyan-500/5">
            <p className="text-sm font-medium mb-2">What does this mean?</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              BMI is a screening tool that estimates body fat based on height and weight.
              A BMI of {bmiRounded} falls within the <strong>{category.label}</strong> range ({category.range}).
              {bmi < 18.5 && " This may indicate underweight. Consider consulting a healthcare provider."}
              {bmi >= 18.5 && bmi < 25 && " This is considered a healthy weight range. Maintain your current lifestyle."}
              {bmi >= 25 && " Consider consulting a healthcare provider for personalized advice."}
            </p>
          </div>
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
