"use client";

import { useState, useCallback } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import { motion } from "framer-motion";

type Op = "+" | "-" | "×" | "÷" | "^" | "sin" | "cos" | "tan" | "log" | "ln" | "sqrt" | "!" | "pi" | "e" | "(" | ")";

export default function ScientificCalculator() {
  const [display, setDisplay] = useState("0");
  const [memory, setMemory] = useState<number | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  const append = useCallback((val: string) => {
    setDisplay((prev) => (prev === "0" && val !== "." ? val : prev + val));
  }, []);

  const clear = () => setDisplay("0");
  const clearEntry = () => setDisplay("0");

  const calculate = (expr: string): string => {
    try {
      const sanitized = expr
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/sin\(/g, "Math.sin(")
        .replace(/cos\(/g, "Math.cos(")
        .replace(/tan\(/g, "Math.tan(")
        .replace(/log\(/g, "Math.log10(")
        .replace(/ln\(/g, "Math.log(")
        .replace(/sqrt\(/g, "Math.sqrt(")
        .replace(/π/g, "Math.PI")
        .replace(/pi/g, "Math.PI")
        .replace(/e(?![xp])/g, "Math.E")
        .replace(/Math.E\^/g, "Math.exp(")
        .replace(/(\d+)!/g, "factorial($1)")
        .replace(/\^/g, "**");

      const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));

      // Use Function constructor for eval with factorial
      const fn = new Function("factorial", `return (${sanitized})`);
      const result = fn(factorial);

      if (typeof result === "number" && isFinite(result)) {
        return result % 1 === 0 ? result.toString() : result.toPrecision(10);
      }
      return "Error";
    } catch {
      return "Error";
    }
  };

  const evaluate = () => {
    const result = calculate(display);
    if (result !== "Error") {
      setHistory((prev) => [`${display} = ${result}`, ...prev].slice(0, 10));
    }
    setDisplay(result);
  };

  const buttons: { label: string; action: () => void; className?: string }[] = [
    { label: "MC", action: () => setMemory(null), className: "text-xs" },
    { label: "MR", action: () => memory !== null && setDisplay(memory.toString()), className: "text-xs" },
    { label: "M+", action: () => setMemory((m) => (m || 0) + parseFloat(display)), className: "text-xs" },
    { label: "M-", action: () => setMemory((m) => (m || 0) - parseFloat(display)), className: "text-xs" },
    { label: "(", action: () => append("(") },
    { label: ")", action: () => append(")") },
    { label: "CE", action: clearEntry, className: "text-red-500" },
    { label: "AC", action: clear, className: "text-red-500 font-bold" },
    { label: "sin", action: () => append("sin(") },
    { label: "cos", action: () => append("cos(") },
    { label: "tan", action: () => append("tan(") },
    { label: "÷", action: () => append("÷"), className: "text-purple-500" },
    { label: "log", action: () => append("log(") },
    { label: "ln", action: () => append("ln(") },
    { label: "√", action: () => append("sqrt(") },
    { label: "×", action: () => append("×"), className: "text-purple-500" },
    { label: "π", action: () => append("π") },
    { label: "e", action: () => append("e") },
    { label: "x!", action: () => append("!") },
    { label: "-", action: () => append("-"), className: "text-purple-500" },
    { label: "7", action: () => append("7") },
    { label: "8", action: () => append("8") },
    { label: "9", action: () => append("9") },
    { label: "+", action: () => append("+"), className: "text-purple-500" },
    { label: "4", action: () => append("4") },
    { label: "5", action: () => append("5") },
    { label: "6", action: () => append("6") },
    { label: "^", action: () => append("^"), className: "text-purple-500" },
    { label: "1", action: () => append("1") },
    { label: "2", action: () => append("2") },
    { label: "3", action: () => append("3") },
    { label: "=", action: evaluate, className: "bg-gradient-to-br from-purple-500 to-cyan-500 text-white row-span-2" },
    { label: "0", action: () => append("0"), className: "col-span-2" },
    { label: ".", action: () => append(".") },
  ];

  return (
    <CalculatorLayout title="Scientific Calculator" description="Full-featured scientific calculator with advanced functions" icon="🔬" sidebar={false}>
      <div className="max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-2xl border border-border bg-card">
          <div className="mb-3 space-y-1">
            {history.slice(0, 3).map((h, i) => (
              <p key={i} className="text-xs text-muted-foreground text-right">{h}</p>
            ))}
          </div>
          <div className="mb-4 p-4 rounded-xl bg-muted/50 border border-border">
            <p className="text-right text-3xl font-mono font-bold truncate">{display}</p>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {buttons.map((btn, i) => (
              <button key={i} onClick={btn.action} className={`p-3 rounded-xl text-sm font-medium border border-border hover:bg-muted/50 active:scale-95 transition-all ${btn.className || ""}`}>
                {btn.label}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
