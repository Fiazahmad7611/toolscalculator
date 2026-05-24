"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

type UnitType = "length" | "weight" | "temperature" | "volume" | "area" | "speed" | "time" | "digital";

const unitData: Record<UnitType, { units: string[]; convert: (value: number, from: string, to: string) => number }> = {
  length: {
    units: ["Meters", "Kilometers", "Miles", "Feet", "Inches", "Centimeters", "Millimeters", "Yards"],
    convert: (v, f, t) => {
      const toMeters: Record<string, number> = { Meters: 1, Kilometers: 1000, Miles: 1609.34, Feet: 0.3048, Inches: 0.0254, Centimeters: 0.01, Millimeters: 0.001, Yards: 0.9144 };
      const inMeters = v * (toMeters[f] || 1);
      return inMeters / (toMeters[t] || 1);
    },
  },
  weight: {
    units: ["Kilograms", "Grams", "Pounds", "Ounces", "Tons", "Milligrams", "Stones"],
    convert: (v, f, t) => {
      const toKg: Record<string, number> = { Kilograms: 1, Grams: 0.001, Pounds: 0.453592, Ounces: 0.0283495, Tons: 1000, Milligrams: 0.000001, Stones: 6.35029 };
      const inKg = v * (toKg[f] || 1);
      return inKg / (toKg[t] || 1);
    },
  },
  temperature: {
    units: ["Celsius", "Fahrenheit", "Kelvin"],
    convert: (v, f, t) => {
      let inC: number;
      if (f === "Celsius") inC = v;
      else if (f === "Fahrenheit") inC = (v - 32) * 5 / 9;
      else inC = v - 273.15;
      if (t === "Celsius") return inC;
      if (t === "Fahrenheit") return inC * 9 / 5 + 32;
      return inC + 273.15;
    },
  },
  volume: {
    units: ["Liters", "Milliliters", "Gallons", "Quarts", "Cups", "Fluid Ounces", "Cubic Meters"],
    convert: (v, f, t) => {
      const toL: Record<string, number> = { Liters: 1, Milliliters: 0.001, Gallons: 3.78541, Quarts: 0.946353, Cups: 0.236588, "Fluid Ounces": 0.0295735, "Cubic Meters": 1000 };
      const inL = v * (toL[f] || 1);
      return inL / (toL[t] || 1);
    },
  },
  area: {
    units: ["Square Meters", "Square Feet", "Square Kilometers", "Acres", "Hectares", "Square Miles"],
    convert: (v, f, t) => {
      const toSm: Record<string, number> = { "Square Meters": 1, "Square Feet": 0.092903, "Square Kilometers": 1000000, Acres: 4046.86, Hectares: 10000, "Square Miles": 2589990 };
      const inSm = v * (toSm[f] || 1);
      return inSm / (toSm[t] || 1);
    },
  },
  speed: {
    units: ["km/h", "mph", "m/s", "knots"],
    convert: (v, f, t) => {
      const toMs: Record<string, number> = { "km/h": 0.277778, mph: 0.44704, "m/s": 1, knots: 0.514444 };
      const inMs = v * (toMs[f] || 1);
      return inMs / (toMs[t] || 1);
    },
  },
  time: {
    units: ["Seconds", "Minutes", "Hours", "Days", "Weeks", "Months", "Years"],
    convert: (v, f, t) => {
      const toSec: Record<string, number> = { Seconds: 1, Minutes: 60, Hours: 3600, Days: 86400, Weeks: 604800, Months: 2592000, Years: 31536000 };
      const inSec = v * (toSec[f] || 1);
      return inSec / (toSec[t] || 1);
    },
  },
  digital: {
    units: ["Bytes", "KB", "MB", "GB", "TB", "PB"],
    convert: (v, f, t) => {
      const toBytes: Record<string, number> = { Bytes: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776, PB: 1125899906842624 };
      const inBytes = v * (toBytes[f] || 1);
      return inBytes / (toBytes[t] || 1);
    },
  },
};

export default function UnitConverter() {
  const [type, setType] = useState<UnitType>("length");
  const [from, setFrom] = useState("Meters");
  const [to, setTo] = useState("Feet");
  const [value, setValue] = useState("100");

  const currentUnits = unitData[type].units;

  const result = useMemo(() => {
    const v = parseFloat(value);
    if (isNaN(v)) return null;
    return unitData[type].convert(v, from, to);
  }, [type, from, to, value]);

  const commonConversions = useMemo(() => {
    const v = parseFloat(value);
    if (isNaN(v) || !v) return [];
    return currentUnits.filter(u => u !== from).slice(0, 5).map(u => ({
      unit: u,
      value: unitData[type].convert(v, from, u),
    }));
  }, [type, from, value, currentUnits]);

  return (
    <CalculatorLayout title="Unit Converter" description="Convert between units of length, weight, temperature, and more" icon="🔄">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <div className="flex flex-wrap gap-2">
            {Object.keys(unitData).map((t) => (
              <button key={t} onClick={() => { setType(t as UnitType); setFrom(unitData[t as UnitType].units[0]); setTo(unitData[t as UnitType].units[1]); }} className={`px-3 py-2 rounded-lg border text-xs font-medium capitalize transition-all ${type === t ? "border-purple-500 bg-purple-500/10 text-purple-600" : "border-border text-muted-foreground"}`}>{t}</button>
            ))}
          </div>
          <InputField label="Value" value={value} onChange={setValue} min={0} step={0.000001} />
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">From</label>
              <select value={from} onChange={(e) => setFrom(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30">
                {currentUnits.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">To</label>
              <select value={to} onChange={(e) => setTo(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30">
                {currentUnits.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {result !== null && (
            <>
              <ResultBox label="Converted Value" value={`${result.toFixed(6)} ${to}`} highlight description={`${value} ${from} = ${result.toFixed(6)} ${to}`} />
              {commonConversions.length > 0 && (
                <div className="p-5 rounded-2xl border border-border bg-card">
                  <p className="text-sm font-medium mb-3">Common Conversions</p>
                  <div className="space-y-2">
                    {commonConversions.map((c, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{c.unit}</span>
                        <span className="font-medium">{c.value.toFixed(6)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
