"use client";

import BreadcrumbNav from "@/components/ui/BreadcrumbNav";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiCalendar, FiClock, FiArrowRight } from "react-icons/fi";

const posts = [
  { title: "How to Calculate BMI: A Complete Guide", slug: "how-to-calculate-bmi", excerpt: "Learn everything you need to know about BMI calculation, interpretation, and limitations.", category: "Health", date: "Jan 15, 2026", readTime: "5 min", image: "📝" },
  { title: "Understanding Compound Interest and Why It Matters", slug: "understanding-compound-interest", excerpt: "Discover how compound interest works and how it can grow your wealth exponentially over time.", category: "Finance", date: "Jan 10, 2026", readTime: "7 min", image: "📈" },
  { title: "Mortgage Rates 2026: What Homebuyers Need to Know", slug: "mortgage-rates-2026", excerpt: "Current mortgage rate trends and tips for getting the best rate on your home loan.", category: "Finance", date: "Jan 5, 2026", readTime: "6 min", image: "🏠" },
  { title: "AI Token Costs: How to Estimate Your API Spending", slug: "ai-token-costs-guide", excerpt: "A practical guide to estimating costs when using AI APIs like GPT-4, Claude, and Gemini.", category: "AI", date: "Dec 28, 2025", readTime: "8 min", image: "🤖" },
  { title: "The Ultimate Guide to Salary Negotiation", slug: "salary-negotiation-guide", excerpt: "Use data-driven approaches to negotiate your salary with confidence.", category: "Career", date: "Dec 20, 2025", readTime: "10 min", image: "💰" },
];

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbNav items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <div className="mt-6">
        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-3">TransCalc Blog</h1>
        <p className="text-muted-foreground mb-10">Tips, guides, and insights about calculations, finance, health, and more.</p>
        <div className="space-y-6">
          {posts.map((post, i) => (
            <motion.article key={post.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="group p-6 rounded-2xl border border-border bg-card hover:border-purple-500/30 card-hover">
              <Link href={`/blog/${post.slug}`}>
                <div className="flex gap-4">
                  <div className="text-4xl">{post.image}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                      <span className="px-2 py-0.5 rounded-full bg-muted">{post.category}</span>
                      <span className="flex items-center gap-1"><FiCalendar className="w-3 h-3" /> {post.date}</span>
                      <span className="flex items-center gap-1"><FiClock className="w-3 h-3" /> {post.readTime}</span>
                    </div>
                    <h2 className="font-heading font-semibold text-lg mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{post.title}</h2>
                    <p className="text-sm text-muted-foreground">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-purple-600 dark:text-purple-400 mt-3 opacity-0 group-hover:opacity-100 transition-all">
                      Read More <FiArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
