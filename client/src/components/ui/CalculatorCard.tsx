"use client";

import Link from "next/link";
import { Calculator } from "@/types";
import { FiArrowRight, FiHeart } from "react-icons/fi";
import { motion } from "framer-motion";
import { useState } from "react";

interface Props {
  calculator: Calculator;
  index?: number;
}

export default function CalculatorCard({ calculator, index = 0 }: Props) {
  const [favorited, setFavorited] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link
        href={calculator.path}
        className="group relative block p-5 rounded-2xl border border-border bg-card hover:border-purple-500/30 card-hover"
      >
        <div className="flex items-start justify-between mb-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
            {calculator.icon}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              setFavorited(!favorited);
              try {
                const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
                if (!favorited) {
                  localStorage.setItem("favorites", JSON.stringify([...favs, calculator.id]));
                } else {
                  localStorage.setItem("favorites", JSON.stringify(favs.filter((f: string) => f !== calculator.id)));
                }
              } catch {}
            }}
            className="p-1.5 rounded-lg hover:bg-muted/50 transition-all"
          >
            <FiHeart
              className={`w-4 h-4 transition-all ${
                favorited ? "fill-red-500 text-red-500" : "text-muted-foreground"
              }`}
            />
          </button>
        </div>
        <h3 className="font-heading font-semibold text-foreground mb-1.5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
          {calculator.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
          {calculator.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground capitalize">
            {calculator.category}
          </span>
          <span className="flex items-center gap-1 text-sm font-medium text-purple-600 dark:text-purple-400 opacity-0 group-hover:opacity-100 transition-all translate-x-[-4px] group-hover:translate-x-0">
            Calculate <FiArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
