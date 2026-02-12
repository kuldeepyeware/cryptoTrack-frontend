"use client";

import { useState } from "react";
import { Asset } from "@/lib/api-client";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";
import { Pencil, Trash2, TrendingUp, TrendingDown, PackageOpen } from "lucide-react";
import EditAssetDialog from "./EditAssetDialog";

interface AssetTableProps {
  assets: Asset[];
  onDelete: (id: number) => void;
  onUpdate: () => void;
}

export default function AssetTable({ assets, onDelete, onUpdate }: AssetTableProps) {
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);

  if (assets.length === 0) {
    return (
      <div className="bg-[#111827] border border-[#1e293b] rounded-xl p-14 text-center">
        <PackageOpen className="w-10 h-10 text-slate-600 mx-auto mb-3" />
        <p className="text-white font-medium mb-1">No assets yet</p>
        <p className="text-slate-500 text-sm">Add your first crypto to get started.</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-[#111827] border border-[#1e293b] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1e293b]">
                {["Asset", "Quantity", "Buy Price", "Current Price", "Value", "P/L", "Actions"].map((h) => (
                  <th
                    key={h}
                    className={`px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider ${
                      h === "Asset" ? "text-left" : h === "Actions" ? "text-center" : "text-right"
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e293b]">
              {assets.map((asset) => {
                const isProfit = (asset.profit_loss || 0) >= 0;
                return (
                  <tr key={asset.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">
                          {asset.ticker.slice(0, 2)}
                        </div>
                        <div>
                          <div className="font-semibold text-white text-sm">{asset.ticker}</div>
                          <div className="text-xs text-slate-500 capitalize">{asset.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right text-sm text-slate-300">
                      {formatNumber(asset.quantity)}
                    </td>
                    <td className="px-5 py-4 text-right text-sm text-slate-400">
                      {formatCurrency(asset.buy_price)}
                    </td>
                    <td className="px-5 py-4 text-right text-sm text-slate-300">
                      {formatCurrency(asset.current_price || 0)}
                    </td>
                    <td className="px-5 py-4 text-right text-sm font-semibold text-white">
                      {formatCurrency(asset.total_value || 0)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex flex-col items-end gap-0.5">
                        <span className={`flex items-center gap-1 text-sm font-semibold ${isProfit ? "text-emerald-400" : "text-red-400"}`}>
                          {isProfit ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {formatCurrency(Math.abs(asset.profit_loss || 0))}
                        </span>
                        <span className={`text-xs ${isProfit ? "text-emerald-500/70" : "text-red-500/70"}`}>
                          {isProfit ? "+" : "-"}{formatPercent(Math.abs(asset.profit_loss_percent || 0))}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => setEditingAsset(asset)}
                          className="p-1.5 rounded-md hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5 text-slate-500 hover:text-slate-300" />
                        </button>
                        <button
                          onClick={() => { if (confirm(`Delete ${asset.ticker}?`)) onDelete(asset.id); }}
                          className="p-1.5 rounded-md hover:bg-red-500/10 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-slate-500 hover:text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {editingAsset && (
        <EditAssetDialog
          asset={editingAsset}
          onClose={() => setEditingAsset(null)}
          onSuccess={onUpdate}
        />
      )}
    </>
  );
}
