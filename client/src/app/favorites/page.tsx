"use client";

import { useState, useEffect } from "react";
import { calculators } from "@/data/calculators";
import CalculatorCard from "@/components/ui/CalculatorCard";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";
import { FiHeart } from "react-icons/fi";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("favorites") || "[]");
      setFavorites(saved);
    } catch {}
  }, []);

  const favCalculators = calculators.filter((c) => favorites.includes(c.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbNav items={[{ label: "Home", href: "/" }, { label: "Favorites" }]} />
      <div className="mt-6">
        <div className="flex items-center gap-3 mb-8">
          <FiHeart className="w-6 h-6 text-red-500" />
          <div>
            <h1 className="font-heading text-3xl font-bold">Favorite Calculators</h1>
            <p className="text-muted-foreground mt-1">Your saved calculators for quick access</p>
          </div>
        </div>
        {favCalculators.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {favCalculators.map((calc, i) => (
              <CalculatorCard key={calc.id} calculator={calc} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <FiHeart className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">No favorites yet</h2>
            <p className="text-muted-foreground">Click the heart icon on any calculator to save it here</p>
          </div>
        )}
      </div>
    </div>
  );
}
