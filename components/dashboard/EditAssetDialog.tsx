"use client";

import { useState } from "react";
import { Asset, useApiClient, AssetUpdate } from "@/lib/api-client";
import { X, Save } from "lucide-react";

interface EditAssetDialogProps {
  asset: Asset;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EditAssetDialog({ asset, onClose, onSuccess }: EditAssetDialogProps) {
  const [quantity, setQuantity] = useState(asset.quantity.toString());
  const [buyPrice, setBuyPrice] = useState(asset.buy_price.toString());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const apiClient = useApiClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const updates: AssetUpdate = {};
      if (parseFloat(quantity) !== asset.quantity) updates.quantity = parseFloat(quantity);
      if (parseFloat(buyPrice) !== asset.buy_price) updates.buy_price = parseFloat(buyPrice);
      if (Object.keys(updates).length > 0) {
        await apiClient.updateAsset(asset.id, updates);
        onSuccess();
      }
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to update asset.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = "w-full px-3 py-2.5 bg-[#0b0f1a] border border-[#1e293b] rounded-lg text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors";

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bg-[#111827] border border-[#1e293b] rounded-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">
              {asset.ticker.slice(0, 2)}
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Edit {asset.ticker}</h2>
              <p className="text-xs text-slate-500">{asset.symbol}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-white/5 rounded-md transition-colors cursor-pointer">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs text-slate-500 font-medium mb-1.5">Quantity</label>
            <input type="number" step="any" value={quantity} onChange={(e) => setQuantity(e.target.value)} required className={inputClass} />
          </div>
          <div>
            <label className="block text-xs text-slate-500 font-medium mb-1.5">Buy Price (USD)</label>
            <input type="number" step="any" value={buyPrice} onChange={(e) => setBuyPrice(e.target.value)} required className={inputClass} />
          </div>

          {error && <div className="p-2.5 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs">{error}</div>}

          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer">
              <Save className="w-3.5 h-3.5" />
              {isSubmitting ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
