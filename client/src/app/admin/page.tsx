"use client";

import { useState } from "react";
import { FiUsers, FiGrid, FiBarChart2, FiSettings, FiEdit3, FiTrendingUp, FiEye, FiStar } from "react-icons/fi";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";

const stats = [
  { label: "Total Users", value: "12,847", change: "+12%", icon: FiUsers, color: "from-purple-500 to-pink-500" },
  { label: "Calculations", value: "1,245,392", change: "+23%", icon: FiGrid, color: "from-cyan-500 to-blue-500" },
  { label: "Daily Active", value: "8,421", change: "+8%", icon: FiTrendingUp, color: "from-green-500 to-emerald-500" },
  { label: "Avg. Session", value: "4m 32s", change: "+5%", icon: FiEye, color: "from-orange-500 to-red-500" },
];

const recentCalculators = [
  { name: "BMI Calculator", views: "12.4K", rating: 4.8 },
  { name: "Loan Calculator", views: "9.2K", rating: 4.7 },
  { name: "Crypto Profit", views: "8.1K", rating: 4.9 },
  { name: "AI Token Cost", views: "7.6K", rating: 4.6 },
  { name: "Mortgage Calculator", views: "6.9K", rating: 4.5 },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbNav items={[{ label: "Home", href: "/" }, { label: "Admin" }]} />
      <div className="mt-6">
        <h1 className="font-heading text-3xl font-bold mb-6">Admin Dashboard</h1>
        <div className="flex gap-2 mb-8 flex-wrap">
          {[
            { id: "dashboard", label: "Dashboard", icon: FiBarChart2 },
            { id: "calculators", label: "Calculators", icon: FiGrid },
            { id: "users", label: "Users", icon: FiUsers },
            { id: "settings", label: "Settings", icon: FiSettings },
          ].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${activeTab === tab.id ? "border-purple-500 bg-purple-500/10 text-purple-600 dark:text-purple-400" : "border-border text-muted-foreground hover:border-purple-500/30"}`}>
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="p-5 rounded-2xl border border-border bg-card">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-medium text-green-500">{stat.change}</span>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-border bg-card">
            <h2 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2"><FiCalculator className="w-5 h-5 text-purple-500" /> Top Calculators</h2>
            <div className="space-y-3">
              {recentCalculators.map((calc, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-muted-foreground w-5">{i + 1}</span>
                    <span className="text-sm font-medium">{calc.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><FiEye className="w-3.5 h-3.5" /> {calc.views}</span>
                    <span className="flex items-center gap-1"><FiStar className="w-3.5 h-3.5 text-yellow-500" /> {calc.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card">
            <h2 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2"><FiEdit3 className="w-5 h-5 text-cyan-500" /> Quick Actions</h2>
            <div className="space-y-3">
              {["Add New Calculator", "Update Content", "View Analytics Report", "Manage SEO Settings", "Check User Feedback"].map((action, i) => (
                <button key={i} className="w-full text-left p-3 rounded-xl bg-muted/30 text-sm font-medium hover:bg-muted/50 transition-all">{action}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
