"use client";

import { ReactNode } from "react";
import Sidebar from "@/components/layout/Sidebar";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";

interface Props {
  title: string;
  description: string;
  icon: string;
  children: ReactNode;
  sidebar?: boolean;
}

export default function CalculatorLayout({
  title,
  description,
  icon,
  children,
  sidebar = true,
}: Props) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbNav
        items={[
          { label: "Home", href: "/" },
          { label: title },
        ]}
      />
      <div className="flex gap-8 mt-6">
        {sidebar && (
          <div className="hidden lg:block">
            <Sidebar />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 flex items-center justify-center text-3xl">
              {icon}
            </div>
            <div>
              <h1 className="font-heading text-2xl md:text-3xl font-bold">{title}</h1>
              <p className="text-muted-foreground mt-1">{description}</p>
            </div>
          </div>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
