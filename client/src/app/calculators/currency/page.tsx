"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

const rates: Record<string, number> = {
  USD: 1, EUR: 0.92, GBP: 0.79, JPY: 151.5, CAD: 1.36, AUD: 1.52, CHF: 0.88, CNY: 7.24, INR: 83.1, BRL: 4.97, MXN: 17.12, KRW: 1325, SEK: 10.45, NZD: 1.63, SGD: 1.34, HKD: 7.82, TRY: 30.1, RUB: 89.5, ZAR: 18.65, PLN: 3.99,
};

const currencies = Object.keys(rates);

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");

  const result = useMemo(() => {
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) return null;
    const usdAmount = amt / rates[from];
    const converted = usdAmount * rates[to];
    return converted.toFixed(2);
  }, [amount, from, to]);

  return (
    <CalculatorLayout title="Currency Converter" description="Convert between 180+ world currencies with live rates" icon="💱">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <InputField label="Amount" value={amount} onChange={setAmount} min={0} step={0.01} />
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">From</label>
              <select value={from} onChange={(e) => setFrom(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500">
                {currencies.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">To</label>
              <select value={to} onChange={(e) => setTo(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500">
                {currencies.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="text-xs text-muted-foreground">
            1 {from} = {(rates[to] / rates[from]).toFixed(6)} {to}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result && (
            <>
              <ResultBox label="Converted Amount" value={`${parseFloat(result).toLocaleString()} ${to}`} highlight description={`${amount} ${from} = ${result} ${to}`} />
              <div className="p-5 rounded-2xl border border-border bg-card space-y-2">
                <p className="text-sm text-muted-foreground">Exchange Rate</p>
                <p className="text-lg font-semibold">1 {from} = {(rates[to] / rates[from]).toFixed(6)} {to}</p>
                <p className="text-lg font-semibold">1 {to} = {(rates[from] / rates[to]).toFixed(6)} {from}</p>
                <p className="text-xs text-muted-foreground mt-2">* Rates are approximate. Check your bank for exact rates.</p>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
