"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { AssetAllocation } from "@/lib/api-client";

interface PortfolioChartProps {
  allocations: AssetAllocation[];
}

const COLORS = [
  "#6366f1", "#06b6d4", "#10b981", "#f59e0b", "#ef4444",
  "#ec4899", "#8b5cf6", "#14b8a6", "#f97316", "#3b82f6",
];

export default function PortfolioChart({ allocations }: PortfolioChartProps) {
  if (!allocations || allocations.length === 0) {
    return (
      <div className="bg-[#111827] border border-[#1e293b] rounded-xl p-6 flex flex-col items-center justify-center min-h-[360px]">
        <div className="w-16 h-16 rounded-full border-2 border-[#1e293b] flex items-center justify-center mb-3">
          <PieChart className="w-7 h-7 text-slate-600" />
        </div>
        <p className="text-slate-400 font-medium text-sm">No assets yet</p>
        <p className="text-slate-600 text-xs mt-1">Add assets to see allocation</p>
      </div>
    );
  }

  const chartData = allocations.map((a, i) => ({
    name: a.ticker,
    value: a.value,
    percentage: a.percentage,
    color: COLORS[i % COLORS.length],
  }));

  return (
    <div className="bg-[#111827] border border-[#1e293b] rounded-xl p-6">
      <h2 className="text-sm font-semibold text-white mb-4">Portfolio Allocation</h2>

      <div className="flex flex-col items-center">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
              animationDuration={500}
              stroke="none"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "#e9e9e9ff",
                border: "1px solid #334155",
                borderRadius: "0.5rem",
                color: "#e8eaf0",
                fontSize: "0.8rem",
                padding: "6px 10px",
              }}
              formatter={(value: number | undefined) => [
                `$${(value ?? 0).toFixed(2)}`,
                "Value",
              ]}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 mt-3 w-full max-w-xs">
          {chartData.map((entry) => (
            <div key={entry.name} className="flex items-center gap-2 text-xs">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-slate-300 truncate">{entry.name}</span>
              <span className="text-slate-500 ml-auto">
                {entry.percentage.toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
