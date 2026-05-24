"use client";

import { useState, useMemo } from "react";
import CalculatorLayout from "@/components/ui/CalculatorLayout";
import InputField from "@/components/ui/InputField";
import ResultBox from "@/components/ui/ResultBox";
import { motion } from "framer-motion";
import { FiPlus, FiTrash2 } from "react-icons/fi";

interface Course {
  name: string;
  credits: string;
  grade: string;
}

const gradePoints: Record<string, number> = {
  "A+": 4.0, A: 4.0, "A-": 3.7, "B+": 3.3, B: 3.0, "B-": 2.7, "C+": 2.3, C: 2.0, "C-": 1.7, "D+": 1.3, D: 1.0, F: 0.0,
};

export default function GPACalculator() {
  const [courses, setCourses] = useState<Course[]>([
    { name: "Course 1", credits: "3", grade: "A" },
    { name: "Course 2", credits: "4", grade: "B+" },
    { name: "Course 3", credits: "3", grade: "B" },
  ]);

  const addCourse = () => setCourses([...courses, { name: `Course ${courses.length + 1}`, credits: "3", grade: "A" }]);
  const removeCourse = (i: number) => setCourses(courses.filter((_, idx) => idx !== i));
  const updateCourse = (i: number, field: keyof Course, value: string) => {
    const updated = [...courses];
    updated[i] = { ...updated[i], [field]: value };
    setCourses(updated);
  };

  const result = useMemo(() => {
    let totalPoints = 0;
    let totalCredits = 0;
    courses.forEach((c) => {
      const credits = parseFloat(c.credits) || 0;
      const gp = gradePoints[c.grade] || 0;
      totalPoints += gp * credits;
      totalCredits += credits;
    });
    return { gpa: totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00", totalCredits, totalPoints };
  }, [courses]);

  return (
    <CalculatorLayout title="GPA Calculator" description="Calculate your Grade Point Average with ease" icon="🎓">
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 p-6 rounded-2xl border border-border bg-card">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Courses</p>
            <button onClick={addCourse} className="flex items-center gap-1 text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700"><FiPlus className="w-4 h-4" /> Add</button>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto no-scrollbar">
            {courses.map((course, i) => (
              <div key={i} className="flex gap-2 items-start p-3 rounded-xl bg-muted/30 border border-border">
                <div className="flex-1 space-y-1">
                  <input type="text" value={course.name} onChange={(e) => updateCourse(i, "name", e.target.value)} className="w-full px-2 py-1.5 rounded-lg border border-border bg-background text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/30" placeholder="Course name" />
                  <div className="flex gap-2">
                    <input type="number" value={course.credits} onChange={(e) => updateCourse(i, "credits", e.target.value)} min={0} max={10} step={0.5} className="w-16 px-2 py-1.5 rounded-lg border border-border bg-background text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/30" placeholder="Cr" />
                    <select value={course.grade} onChange={(e) => updateCourse(i, "grade", e.target.value)} className="flex-1 px-2 py-1.5 rounded-lg border border-border bg-background text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/30">
                      {Object.keys(gradePoints).map((g) => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                </div>
                <button onClick={() => removeCourse(i)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-500 transition-all"><FiTrash2 className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <ResultBox label="Your GPA" value={result.gpa} highlight description={parseFloat(result.gpa) >= 3.7 ? "Excellent! Outstanding academic performance." : parseFloat(result.gpa) >= 3.0 ? "Good performance. Keep it up!" : parseFloat(result.gpa) >= 2.0 ? "Satisfactory. Room for improvement." : "Needs improvement."} />
          <ResultBox label="Summary" value="" subResults={[
            { label: "Total Credits", value: result.totalCredits.toString() },
            { label: "Total Grade Points", value: result.totalPoints.toFixed(2) },
            { label: "Course Count", value: courses.length.toString() },
          ]} />
        </motion.div>
      </div>
    </CalculatorLayout>
  );
}
