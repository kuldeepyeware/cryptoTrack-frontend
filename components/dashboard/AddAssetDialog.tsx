"use client";

import { useState } from "react";
import { useApiClient } from "@/lib/api-client";
import { X, Plus } from "lucide-react";

interface AddAssetDialogProps {
  onClose: () => void;
  onSuccess: () => void;
}

const POPULAR = [
  { symbol: "bitcoin", ticker: "BTC" },
  { symbol: "ethereum", ticker: "ETH" },
  { symbol: "solana", ticker: "SOL" },
  { symbol: "cardano", ticker: "ADA" },
  { symbol: "ripple", ticker: "XRP" },
  { symbol: "dogecoin", ticker: "DOGE" },
  { symbol: "polkadot", ticker: "DOT" },
  { symbol: "avalanche-2", ticker: "AVAX" },
  { symbol: "chainlink", ticker: "LINK" },
  { symbol: "litecoin", ticker: "LTC" },
  { symbol: "uniswap", ticker: "UNI" },
];

export default function AddAssetDialog({ onClose, onSuccess }: AddAssetDialogProps) {
  const [symbol, setSymbol] = useState("");
  const [ticker, setTicker] = useState("");
  const [quantity, setQuantity] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const apiClient = useApiClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await apiClient.createAsset({
        symbol: symbol.toLowerCase().trim(),
        ticker: ticker.toUpperCase().trim(),
        quantity: parseFloat(quantity),
        buy_price: parseFloat(buyPrice),
      });
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to add asset.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectCrypto = (c: { symbol: string; ticker: string }) => {
    setSymbol(c.symbol);
    setTicker(c.ticker);
  };

  const inputClass = "w-full px-3 py-2.5 bg-[#0b0f1a] border border-[#1e293b] rounded-lg text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors";

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bg-[#111827] border border-[#1e293b] rounded-xl max-w-lg w-full p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-white">Add Asset</h2>
            <p className="text-xs text-slate-500 mt-0.5">Select a coin or enter details manually</p>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-white/5 rounded-md transition-colors cursor-pointer">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        {/* Quick Select */}
        <div className="mb-5">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-2">Quick Select</p>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR.map((c) => (
              <button
                key={c.symbol}
                type="button"
                onClick={() => selectCrypto(c)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  symbol === c.symbol
                    ? "bg-indigo-500 text-white"
                    : "bg-[#0b0f1a] border border-[#1e293b] text-slate-400 hover:border-slate-500"
                }`}
              >
                {c.ticker}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-500 font-medium mb-1.5">Symbol (CoinGecko ID)</label>
              <input type="text" value={symbol} onChange={(e) => setSymbol(e.target.value)} placeholder="bitcoin" required className={inputClass} />
            </div>
            <div>
              <label className="block text-xs text-slate-500 font-medium mb-1.5">Ticker</label>
              <input type="text" value={ticker} onChange={(e) => setTicker(e.target.value)} placeholder="BTC" required className={inputClass} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">

            <div>
              <label className="block text-xs text-slate-500 font-medium mb-1.5">Quantity</label>
              <input type="number" step="any" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="0.00" required className={inputClass} />
            </div>

            <div>
              <label className="block text-xs text-slate-500 font-medium mb-1.5">Buy Price (USD)</label>
              <input type="number" step="any" min="1" value={buyPrice} onChange={(e) => setBuyPrice(e.target.value)} placeholder="0.00" required className={inputClass} />
            </div>
          </div>

          {error && <div className="p-2.5 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs">{error}</div>}

          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 cursor-pointer">
              <Plus className="w-3.5 h-3.5" />
              {isSubmitting ? "Adding..." : "Add Asset"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
