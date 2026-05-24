"use client";

import { FiInfo } from "react-icons/fi";

interface Props {
  label: string;
  value: string | number;
  onChange: (val: string) => void;
  type?: "text" | "number" | "select" | "range";
  options?: { label: string; value: string }[];
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  hint?: string;
  prefix?: string;
  suffix?: string;
}

export default function InputField({
  label,
  value,
  onChange,
  type = "number",
  options,
  min,
  max,
  step,
  placeholder,
  hint,
  prefix,
  suffix,
}: Props) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium">
        {label}
        {hint && (
          <span className="ml-1.5 inline-flex" title={hint}>
            <FiInfo className="w-3.5 h-3.5 text-muted-foreground" />
          </span>
        )}
      </label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium">
            {prefix}
          </span>
        )}
        {type === "select" ? (
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-all appearance-none"
          >
            {options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ) : type === "range" ? (
          <div className="flex items-center gap-3">
            <input
              type="range"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              min={min}
              max={max}
              step={step}
              className="flex-1 accent-purple-500"
            />
            <span className="text-sm font-medium w-12 text-right">{value}</span>
          </div>
        ) : (
          <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            min={min}
            max={max}
            step={step}
            placeholder={placeholder}
            className={`w-full px-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-all ${
              prefix ? "pl-8" : ""
            } ${suffix ? "pr-12" : ""}`}
          />
        )}
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}
