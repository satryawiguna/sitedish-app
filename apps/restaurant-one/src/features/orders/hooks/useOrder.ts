/**
 * Custom hook for fetching a single order
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { sitedishAPI } from "../../../lib/api";
import type { Order, Platform } from "@sitedish/shared-types";

interface UseOrderState {
  order: Order | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useOrder(platform: Platform, orderId: string): UseOrderState {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchOrder = useCallback(async () => {
    if (!platform || !orderId) {
      setError(new Error("Platform and order ID are required"));
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const orderData = await sitedishAPI.getOrder(platform, orderId);
      setOrder(orderData);
    } catch (err) {
      setError(err as Error);
      console.error("Error fetching order:", err);
    } finally {
      setLoading(false);
    }
  }, [platform, orderId]);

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
