"use client";

import { useParams } from "next/navigation";
import { categories, calculators } from "@/data/calculators";
import CalculatorCard from "@/components/ui/CalculatorCard";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const category = categories.find((c) => c.slug === slug);
  const calcList = calculators.filter((c) => c.category === category?.id);

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Category Not Found</h1>
        <Link href="/" className="text-purple-600 dark:text-purple-400 hover:underline">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbNav items={[{ label: "Home", href: "/" }, { label: "Categories", href: "/categories/finance" }, { label: category.title }]} />
      <div className="mt-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 flex items-center justify-center text-4xl">
            {category.icon}
          </div>
          <div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold">{category.title}</h1>
            <p className="text-muted-foreground mt-1">{category.description}</p>
            <p className="text-sm text-muted-foreground mt-1">{calcList.length} calculators available</p>
          </div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {calcList.map((calc, i) => (
            <CalculatorCard key={calc.id} calculator={calc} index={i} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
