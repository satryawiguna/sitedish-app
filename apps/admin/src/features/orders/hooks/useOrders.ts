/**
 * Custom hook for fetching orders from all clients
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { sitedishAPI } from "../../../lib/api/sitedish-api";
import { getDateRange } from "../../../lib/utils";
import type { AggregatedOrder } from "../../../lib/api/sitedish-api";
import type { Platform, DateFilterOption } from "@sitedish/shared-types";

interface UseOrdersState {
  orders: AggregatedOrder[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useOrders(
  platform: Platform = "all",
  dateFilter: DateFilterOption = "today"
): UseOrdersState {
  const [orders, setOrders] = useState<AggregatedOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const { start, end } = getDateRange(dateFilter);

      const ordersData = await sitedishAPI.getArchivedOrdersFromAllClients(platform, start, end);

      setOrders(ordersData);
    } catch (err) {
      setError(err as Error);
      console.error("Error fetching orders from all clients:", err);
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
