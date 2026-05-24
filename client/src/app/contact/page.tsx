"use client";

import { useState } from "react";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbNav items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <div className="mt-6">
        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-3">Contact Us</h1>
        <p className="text-muted-foreground mb-8">Have a question, suggestion, or feedback? We&apos;d love to hear from you.</p>
        <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Name</label>
            <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500" placeholder="Your name" />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Email</label>
            <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30" placeholder="your@email.com" />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Message</label>
            <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 resize-none" placeholder="Your message..." />
          </div>
          <button type="submit" className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-medium text-sm hover:opacity-90 transition-opacity">Send Message</button>
        </form>
      </div>
    </div>
  );
}
