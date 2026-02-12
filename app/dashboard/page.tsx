"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useApiClient } from "@/lib/api-client";
import Navbar from "@/components/Navbar";
import StatsCard from "@/components/dashboard/StatsCard";
import PortfolioChart from "@/components/dashboard/PortfolioChart";
import AssetTable from "@/components/dashboard/AssetTable";
import AddAssetDialog from "@/components/dashboard/AddAssetDialog";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";
import {
  Wallet,
  TrendingUp,
  DollarSign,
  Coins,
  Plus,
  RefreshCw,
} from "lucide-react";

export default function DashboardPage() {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const apiClient = useApiClient();

  const {
    data: assets = [],
    isLoading: assetsLoading,
    refetch: refetchAssets,
  } = useQuery({
    queryKey: ["assets"],
    queryFn: () => apiClient.getAssets(),
  });

  const {
    data: stats,
    isLoading: statsLoading,
    refetch: refetchStats,
  } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: () => apiClient.getDashboardStats(),
  });

  const handleRefresh = () => {
    refetchAssets();
    refetchStats();
  };

  const handleDelete = async (id: number) => {
    await apiClient.deleteAsset(id);
    handleRefresh();
  };

  const isLoading = assetsLoading || statsLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-20 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white mb-0.5">
                Portfolio Dashboard
              </h1>
              <p className="text-slate-500 text-sm">
                Track and manage your cryptocurrency investments
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleRefresh}
                disabled={isLoading}
                className="group px-3 py-2 border border-[#1e293b] hover:border-slate-600 rounded-lg transition-all active:scale-95 flex items-center gap-2 text-sm text-slate-400 hover:text-white disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 transition-transform group-active:rotate-180 ${isLoading ? "animate-spin" : ""}`} />
                Refresh
              </button>
              <button
                onClick={() => setShowAddDialog(true)}
                className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg font-medium transition-colors flex items-center gap-1.5 text-sm cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Asset
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard
              title="Portfolio Value"
              value={stats?.total_portfolio_value || 0}
              icon={Wallet}
              color="bg-indigo-500"
            />
            <StatsCard
              title="Total Invested"
              value={stats?.total_invested || 0}
              icon={DollarSign}
              color="bg-cyan-500"
            />
            <StatsCard
              title="Profit / Loss"
              value={stats?.total_profit_loss || 0}
              icon={TrendingUp}
              trend={
                stats
                  ? {
                      value: stats.total_profit_loss_percent,
                      isPositive: stats.total_profit_loss >= 0,
                    }
                  : undefined
              }
              color={(stats?.total_profit_loss || 0) >= 0 ? "bg-emerald-500" : "bg-red-500"}
            />
            <StatsCard
              title="Total Assets"
              value={stats?.asset_count || 0}
              icon={Coins}
              color="bg-amber-500"
            />
          </div>

          {/* Chart + Top Holdings */}
          <div className="grid lg:grid-cols-2 gap-4 mb-8">
            <PortfolioChart allocations={stats?.allocations || []} />

            {/* Top Holdings */}
            <div className="bg-[#111827] border border-[#1e293b] rounded-xl p-6">
              <h2 className="text-sm font-semibold text-white mb-4">Top Holdings</h2>
              <div className="space-y-2">
                {stats?.allocations.slice(0, 5).map((allocation) => (
                  <div
                    key={allocation.symbol}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">
                        {allocation.ticker.slice(0, 2)}
                      </div>
                      <div>
                        <div className="font-medium text-white text-sm">
                          {allocation.ticker}
                        </div>
                        <div className="text-xs text-slate-500">
                          {allocation.percentage.toFixed(1)}% of portfolio
                        </div>
                      </div>
                    </div>
                    <div className="font-semibold text-white text-sm">
                      ${allocation.value.toFixed(2)}
                    </div>
                  </div>
                ))}
                {(!stats?.allocations || stats.allocations.length === 0) && (
                  <div className="text-center py-10">
                    <p className="text-slate-500 text-sm">No holdings yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Assets Table */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-3">All Assets</h2>
            <AssetTable
              assets={assets}
              onDelete={handleDelete}
              onUpdate={handleRefresh}
            />
          </div>
        </div>
      </main>

      {showAddDialog && (
        <AddAssetDialog
          onClose={() => setShowAddDialog(false)}
          onSuccess={handleRefresh}
        />
      )}
    </div>
  );
}
