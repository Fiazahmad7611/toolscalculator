"use client";

import Link from "next/link";
import { FiSearch, FiArrowRight, FiTrendingUp, FiStar, FiGrid } from "react-icons/fi";
import { motion } from "framer-motion";
import { useState } from "react";
import { calculators, categories } from "@/data/calculators";
import CalculatorCard from "@/components/ui/CalculatorCard";
import SearchModal from "@/components/SearchModal";

export default function Home() {
  const [searchOpen, setSearchOpen] = useState(false);

  const featured = calculators.filter((c) => c.featured);
  const trending = calculators.filter((c) => c.trending);

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero animate-gradient" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 text-sm mb-6"
            >
              <FiStar className="w-4 h-4 text-yellow-400" />
              <span>20+ Free Online Calculators</span>
            </motion.div>

            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
              Calculate
              <span className="block gradient-text-cyan">Anything, Instantly</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-xl mx-auto mb-10">
              Free, professional calculation tools for finance, health, math, and everyday life. Fast, accurate, and beautifully designed.
            </p>

            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-slate-900 font-semibold text-lg hover:bg-white/90 transition-all shadow-2xl hover:shadow-purple-500/25 group"
            >
              <FiSearch className="w-5 h-5" />
              Find a Calculator
              <kbd className="hidden sm:inline-flex px-2 py-1 rounded-lg bg-slate-100 text-xs font-mono text-slate-500">
                Ctrl+K
              </kbd>
            </button>

            <div className="mt-10 flex items-center justify-center gap-6 text-white/60 text-sm">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                100% Free
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                No Sign-up
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                Mobile Friendly
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold">Categories</h2>
            <p className="text-muted-foreground mt-1">Browse calculators by category</p>
          </div>
          <Link
            href="/categories/finance"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 transition-colors"
          >
            View All <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={`/categories/${cat.slug}`}
                className="group flex flex-col items-center text-center p-5 md:p-6 rounded-2xl border border-border bg-card hover:border-purple-500/30 card-hover"
              >
                <span className="text-3xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</span>
                <h3 className="font-heading font-semibold text-sm mb-1">{cat.title}</h3>
                <p className="text-xs text-muted-foreground">{cat.count} calculators</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-3 mb-8">
            <FiTrendingUp className="w-6 h-6 text-purple-500" />
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold">Trending Calculators</h2>
              <p className="text-muted-foreground mt-1">Most popular calculators right now</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
            {trending.map((calc, i) => (
              <CalculatorCard key={calc.id} calculator={calc} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center gap-3 mb-8">
          <FiGrid className="w-6 h-6 text-cyan-500" />
          <div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold">All Calculators</h2>
            <p className="text-muted-foreground mt-1">Complete collection of free calculation tools</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {calculators.map((calc, i) => (
            <CalculatorCard key={calc.id} calculator={calc} index={i} />
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-purple-600/5 via-background to-cyan-600/5 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: "⚡", title: "Lightning Fast", desc: "Instant calculations with zero waiting" },
              { icon: "🎯", title: "100% Accurate", desc: "Verified formulas for precise results" },
              { icon: "🔒", title: "Privacy First", desc: "Your data never leaves your device" },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="p-6">
                <span className="text-4xl mb-4 block">{icon}</span>
                <h3 className="font-heading font-semibold text-lg mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
