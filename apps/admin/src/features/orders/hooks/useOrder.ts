/**
 * Custom hook for fetching a single order
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { sitedishAPI } from "../../../lib/api/sitedish-api";
import type { Platform } from "@sitedish/shared-types";
import type { AggregatedOrder } from "../../../lib/api/sitedish-api";

interface UseOrderState {
  order: AggregatedOrder | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useOrder(platform: Platform, orderId: string, clientId: string): UseOrderState {
  const [order, setOrder] = useState<AggregatedOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchOrder = useCallback(async () => {
    if (!platform || !orderId || !clientId) {
      setError(new Error("Platform, order ID, and client ID are required"));
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const orderData = await sitedishAPI.getOrder(clientId, platform, orderId);
      setOrder(orderData);
    } catch (err) {
      setError(err as Error);
      console.error("Error fetching order:", err);
    } finally {
      setLoading(false);
    }
  }, [platform, orderId, clientId]);

  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  return {
    order,
    loading,
    error,
    refetch: fetchOrder,
  };
}
