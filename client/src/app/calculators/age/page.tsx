"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState("1995-06-15");
  const [asOfDate, setAsOfDate] = useState(new Date().toISOString().split("T")[0]);

  const age = useMemo(() => {
    const birth = new Date(birthDate);
    const asOf = new Date(asOfDate);
    if (isNaN(birth.getTime()) || isNaN(asOf.getTime())) return null;

    let years = asOf.getFullYear() - birth.getFullYear();
    let months = asOf.getMonth() - birth.getMonth();
    let days = asOf.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(asOf.getFullYear(), asOf.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    const totalDays = Math.floor((asOf.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalHours = totalDays * 24 + asOf.getHours() - birth.getHours();
    const totalWeeks = Math.floor(totalDays / 7);

    return { years, months, days, totalDays, totalHours, totalWeeks };
  }, [birthDate, asOfDate]);

  const birth = new Date(birthDate);
  const nextBirthday = new Date(asOfDate);
  nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
  nextBirthday.setMonth(birth.getMonth());
  nextBirthday.setDate(birth.getDate());
  const daysToNextBirthday = Math.ceil((nextBirthday.getTime() - new Date(asOfDate).getTime()) / (1000 * 60 * 60 * 24));

  return (
    <CalculatorLayout title="Age Calculator" description="Calculate your exact age in years, months, and days" icon="🎂">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 p-6 rounded-2xl border border-border bg-card">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Date of Birth</label>
            <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500" />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">As of Date</label>
            <input type="date" value={asOfDate} onChange={(e) => setAsOfDate(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500" />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {age && (
            <>
              <ResultBox label="Your Exact Age" value={`${age.years} years, ${age.months} months, ${age.days} days`} highlight />
              <ResultBox label="Total Time Alive" value="" subResults={[
                { label: "Total Years", value: `${age.years}` },
                { label: "Total Months", value: `${age.years * 12 + age.months}` },
                { label: "Total Weeks", value: `${age.totalWeeks}` },
                { label: "Total Days", value: `${age.totalDays.toLocaleString()}` },
                { label: "Total Hours", value: `${age.totalHours.toLocaleString()}` },
              ]} />
              <ResultBox label="Next Birthday" value={daysToNextBirthday > 0 ? `${daysToNextBirthday} days away` : "Today!"} />
              <div className="p-5 rounded-2xl border border-border bg-card">
                <p className="text-sm text-muted-foreground">Zodiac Sign</p>
                <p className="text-lg font-semibold capitalize mt-1">{["Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"][new Date(birthDate).getMonth()]}</p>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
