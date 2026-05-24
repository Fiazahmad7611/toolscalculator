"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/data/calculators";
import { motion } from "framer-motion";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="lg:sticky lg:top-24 space-y-1">
        {categories.map((cat, i) => {
          const isActive = pathname === `/categories/${cat.slug}`;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Link
                href={`/categories/${cat.slug}`}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-purple-500/10 to-cyan-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <span className="text-lg">{cat.icon}</span>
                <span>{cat.title}</span>
                <span className="ml-auto text-xs text-muted-foreground bg-muted/50 px-2 py-0.5 rounded-full">
                  {cat.count}
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </aside>
  );
}
