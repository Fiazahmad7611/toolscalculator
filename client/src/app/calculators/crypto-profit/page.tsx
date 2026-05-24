"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function CryptoProfitCalculator() {
  const [entryPrice, setEntryPrice] = useState("30000");
  const [exitPrice, setExitPrice] = useState("45000");
  const [amount, setAmount] = useState("1");
  const [fee, setFee] = useState("0.1");

  const result = useMemo(() => {
    const entry = parseFloat(entryPrice);
    const exit = parseFloat(exitPrice);
    const qty = parseFloat(amount);
    const feeRate = parseFloat(fee) / 100;
    if (!entry || !exit || !qty) return null;

    const entryCost = entry * qty;
    const exitValue = exit * qty;
    const entryFee = entryCost * feeRate;
    const exitFee = exitValue * feeRate;
    const totalFees = entryFee + exitFee;
    const profit = exitValue - entryCost - totalFees;
    const profitPercent = ((exit - entry) / entry) * 100;
    const totalReturn = exitValue - entryCost;

    return { entryCost, exitValue, entryFee, exitFee, totalFees, profit, profitPercent, totalReturn };
  }, [entryPrice, exitPrice, amount, fee]);

  return (
    <CalculatorLayout title="Crypto Profit Calculator" description="Calculate your cryptocurrency investment profit or loss" icon="₿">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <InputField label="Entry Price (per coin)" value={entryPrice} onChange={setEntryPrice} prefix="$" min={0} step={0.01} />
          <InputField label="Exit Price (per coin)" value={exitPrice} onChange={setExitPrice} prefix="$" min={0} step={0.01} />
          <InputField label="Amount (coins/tokens)" value={amount} onChange={setAmount} min={0} step={0.0001} />
          <InputField label="Exchange Fee" value={fee} onChange={setFee} suffix="%" min={0} max={5} step={0.01} />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result && (
            <>
              <ResultBox label={result.profit >= 0 ? "Total Profit" : "Total Loss"} value={`$${result.profit.toFixed(2)}`} highlight description={`${result.profitPercent >= 0 ? "+" : ""}${result.profitPercent.toFixed(2)}%`} />
              <ResultBox label="Transaction Details" value="" subResults={[
                { label: "Entry Cost", value: `$${result.entryCost.toFixed(2)}` },
                { label: "Exit Value", value: `$${result.exitValue.toFixed(2)}` },
                { label: "Entry Fee", value: `$${result.entryFee.toFixed(2)}` },
                { label: "Exit Fee", value: `$${result.exitFee.toFixed(2)}` },
                { label: "Total Fees", value: `$${result.totalFees.toFixed(2)}` },
              ]} />
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
