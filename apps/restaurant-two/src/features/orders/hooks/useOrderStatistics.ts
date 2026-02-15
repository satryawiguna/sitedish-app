/**
 * Custom hook for order statistics
 */

"use client";

import { useMemo } from "react";
import { calculateOrderStatistics } from "../../../lib/utils";
import type { Order, OrderStatistics } from "@sitedish/shared-types";

export function useOrderStatistics(orders: Order[]): OrderStatistics {
  return useMemo(() => {
    return calculateOrderStatistics(orders);
  }, [orders]);
}
