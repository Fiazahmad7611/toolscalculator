"use client";

import { FiCopy, FiShare2, FiDownload, FiCheck } from "react-icons/fi";
import { useState } from "react";

interface Props {
  label: string;
  value: string;
  description?: string;
  highlight?: boolean;
  subResults?: { label: string; value: string }[];
}

export default function ResultBox({ label, value, description, highlight, subResults }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: label, text: `${label}: ${value}` });
    }
  };

  return (
    <div
      className={`p-5 rounded-2xl border ${
        highlight
          ? "bg-gradient-to-br from-purple-500/5 to-cyan-500/5 border-purple-500/20"
          : "bg-card border-border"
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className="flex items-center gap-1">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg hover:bg-muted/50 transition-all"
            title="Copy"
          >
            {copied ? (
              <FiCheck className="w-4 h-4 text-green-500" />
            ) : (
              <FiCopy className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
          {typeof navigator.share === "function" && (
            <button
              onClick={handleShare}
              className="p-1.5 rounded-lg hover:bg-muted/50 transition-all"
              title="Share"
            >
              <FiShare2 className="w-4 h-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>
      <p className={`font-heading font-bold ${highlight ? "text-3xl md:text-4xl gradient-text" : "text-2xl"}`}>
        {value}
      </p>
      {description && (
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      )}
      {subResults && (
        <div className="mt-4 pt-4 border-t border-border space-y-2">
          {subResults.map((r, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-muted-foreground">{r.label}</span>
              <span className="font-medium">{r.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
