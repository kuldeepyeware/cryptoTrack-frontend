"use client";

import { LucideIcon } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: { value: number; isPositive: boolean };
  color?: string;
}

export default function StatsCard({
  title,
  value,
  icon: Icon,
  trend,
  color = "bg-indigo-500",
}: StatsCardProps) {
  const displayValue =
    typeof value === "number"
      ? title.includes("Assets")
        ? value.toString()
        : formatCurrency(value)
      : value;

  return (
    <div className="bg-[#111827] border border-[#1e293b] rounded-xl p-5 hover:border-slate-600 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-9 h-9 ${color} rounded-lg flex items-center justify-center`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        {trend && (
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
              trend.isPositive
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-red-500/10 text-red-400"
            }`}
          >
            {trend.isPositive ? "+" : ""}
            {trend.value.toFixed(2)}%
          </span>
        )}
      </div>
      <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-0.5">
        {title}
      </p>
      <p className="text-xl font-bold text-white">{displayValue}</p>
    </div>
  );
}
