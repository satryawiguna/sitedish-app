/**
 * Custom hook for fetching orders
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { sitedishAPI } from "../../../lib/api";
import { getDateRange } from "../../../lib/utils";
import type { Order, Platform, DateFilterOption } from "@sitedish/shared-types";

interface UseOrdersState {
  orders: Order[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useOrders(
  platform: Platform = "all",
  dateFilter: DateFilterOption = "today"
): UseOrdersState {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const { start, end } = getDateRange(dateFilter);

      const response = await sitedishAPI.getArchivedOrders(platform, start, end);
      const ordersData = Array.isArray(response) ? response : response.orders || [];

      setOrders(ordersData);
    } catch (err) {
      setError(err as Error);
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  }, [platform, dateFilter]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return {
    orders,
    loading,
    error,
    refetch: fetchOrders,
  };
}
