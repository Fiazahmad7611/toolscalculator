"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

const models = [
  { id: "gpt4", label: "GPT-4", inputPrice: 0.03, outputPrice: 0.06, desc: "OpenAI GPT-4" },
  { id: "gpt35", label: "GPT-3.5 Turbo", inputPrice: 0.0015, outputPrice: 0.002, desc: "OpenAI GPT-3.5" },
  { id: "claude3opus", label: "Claude 3 Opus", inputPrice: 0.015, outputPrice: 0.075, desc: "Anthropic Claude 3" },
  { id: "claude3sonnet", label: "Claude 3 Sonnet", inputPrice: 0.003, outputPrice: 0.015, desc: "Anthropic Claude 3" },
  { id: "claude35", label: "Claude 3.5 Sonnet", inputPrice: 0.003, outputPrice: 0.015, desc: "Anthropic Claude 3.5" },
  { id: "gemini", label: "Gemini Pro", inputPrice: 0.001, outputPrice: 0.002, desc: "Google Gemini" },
  { id: "llama3", label: "Llama 3 70B", inputPrice: 0.00059, outputPrice: 0.00079, desc: "Meta Llama 3" },
  { id: "mistral", label: "Mistral Large", inputPrice: 0.002, outputPrice: 0.006, desc: "Mistral AI" },
];

export default function AITokenCostCalculator() {
  const [model, setModel] = useState("gpt4");
  const [inputTokens, setInputTokens] = useState("1000");
  const [outputTokens, setOutputTokens] = useState("500");
  const [dailyCalls, setDailyCalls] = useState("100");

  const selectedModel = models.find(m => m.id === model)!;

  const result = useMemo(() => {
    const input = parseInt(inputTokens) || 0;
    const output = parseInt(outputTokens) || 0;
    const calls = parseInt(dailyCalls) || 0;
    const perCall = (input / 1000) * selectedModel.inputPrice + (output / 1000) * selectedModel.outputPrice;
    const daily = perCall * calls;
    const monthly = daily * 30;
    const yearly = daily * 365;
    return { perCall: perCall.toFixed(6), daily: daily.toFixed(2), monthly: monthly.toFixed(2), yearly: yearly.toFixed(2) };
  }, [model, inputTokens, outputTokens, dailyCalls, selectedModel]);

  return (
    <CalculatorLayout title="AI Token Cost Calculator" description="Calculate API costs for GPT, Claude, and other AI models" icon="🤖">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">AI Model</label>
            <select value={model} onChange={(e) => setModel(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30">
              {models.map(m => <option key={m.id} value={m.id}>{m.label} - ${m.inputPrice}/${m.outputPrice} per 1K tokens</option>)}
            </select>
            <p className="text-xs text-muted-foreground">{selectedModel.desc}</p>
          </div>
          <InputField label="Input Tokens" value={inputTokens} onChange={setInputTokens} min={0} max={100000000} step={100} />
          <InputField label="Output Tokens" value={outputTokens} onChange={setOutputTokens} min={0} max={100000000} step={100} />
          <InputField label="Daily API Calls" value={dailyCalls} onChange={setDailyCalls} min={1} max={10000000} step={1} />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result && (
            <>
              <ResultBox label="Cost per Call" value={`$${result.perCall}`} highlight description={`${selectedModel.label}`} />
              <ResultBox label="Cost Breakdown" value="" subResults={[
                { label: "Daily Cost", value: `$${result.daily}` },
                { label: "Monthly Cost (30 days)", value: `$${parseFloat(result.monthly).toLocaleString()}` },
                { label: "Yearly Cost (365 days)", value: `$${parseFloat(result.yearly).toLocaleString()}` },
              ]} />
              <div className="p-5 rounded-2xl border border-border bg-card">
                <p className="text-sm font-medium mb-2">Model Pricing</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Input: ${selectedModel.inputPrice}/1K tokens</p>
                  <p>Output: ${selectedModel.outputPrice}/1K tokens</p>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
