import axios from "axios";
import { useAuth } from "@clerk/nextjs";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface Asset {
  id: number;
  user_id: string;
  symbol: string;
  ticker: string;
  quantity: number;
  buy_price: number;
  created_at: string;
  current_price?: number;
  total_value?: number;
  profit_loss?: number;
  profit_loss_percent?: number;
}

export interface AssetCreate {
  symbol: string;
  ticker: string;
  quantity: number;
  buy_price: number;
}

export interface AssetUpdate {
  quantity?: number;
  buy_price?: number;
}

export interface AssetAllocation {
  symbol: string;
  ticker: string;
  value: number;
  percentage: number;
}

export interface DashboardStats {
  total_portfolio_value: number;
  total_invested: number;
  total_profit_loss: number;
  total_profit_loss_percent: number;
  asset_count: number;
  allocations: AssetAllocation[];
}

export const useApiClient = () => {
  const { getToken } = useAuth();

  const getAuthHeaders = async () => {
    const token = await getToken();
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  };

  const client = axios.create({
    baseURL: API_URL,
  });

  return {
    getAssets: async (): Promise<Asset[]> => {
      const headers = await getAuthHeaders();
      const { data } = await client.get("/api/assets", { headers });
      return data;
    },

    createAsset: async (asset: AssetCreate): Promise<Asset> => {
      const headers = await getAuthHeaders();
      const { data } = await client.post("/api/assets", asset, { headers });
      return data;
    },

    updateAsset: async (id: number, asset: AssetUpdate): Promise<Asset> => {
      const headers = await getAuthHeaders();
      const { data } = await client.put(`/api/assets/${id}`, asset, {
        headers,
      });
      return data;
    },

    deleteAsset: async (id: number): Promise<void> => {
      const headers = await getAuthHeaders();
      await client.delete(`/api/assets/${id}`, { headers });
    },

    getDashboardStats: async (): Promise<DashboardStats> => {
      const headers = await getAuthHeaders();
      const { data } = await client.get("/api/dashboard/stats", { headers });
      return data;
    },
  };
};
