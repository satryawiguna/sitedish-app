/**
 * Custom hook for order statistics
 */

"use client";

import { useMemo } from "react";
import { calculateOrderStatistics } from "../../../lib/utils";
import type { Order, OrderStatistics } from "@sitedish/shared-types";
import type { AggregatedOrder } from "../../../lib/api/sitedish-api";

export function useOrderStatistics(orders: Order[] | AggregatedOrder[]): OrderStatistics {
  return useMemo(() => {
    return calculateOrderStatistics(orders);
  }, [orders]);
}
