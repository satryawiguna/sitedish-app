/**
 * Platform Breakdown Card Component
 */

"use client";

import React from "react";
import { formatCurrency } from "../../../lib/utils";

interface PlatformBreakdownProps {
  sitedishTurnover: number;
  thuisbezorgdTurnover: number;
}

export function PlatformBreakdown({
  sitedishTurnover,
  thuisbezorgdTurnover,
}: PlatformBreakdownProps) {
  const total = sitedishTurnover + thuisbezorgdTurnover;
  const sitedishPercentage = total > 0 ? (sitedishTurnover / total) * 100 : 50;

  return (
    <div className="bg-white dark:bg-navy-800 p-5 rounded-xl border-l-4 border-primary shadow-sm">
      <p className="text-sm font-medium text-navy-800/60 dark:text-background-light/60 mb-2">
        Turnover: Sitedish vs Thuisbezorgd
      </p>
      <div className="flex justify-between text-xs font-bold mb-2">
        <span>
          {formatCurrency(sitedishTurnover)}{" "}
          <span className="text-[10px] font-medium opacity-60 ml-0.5">Sitedish</span>
        </span>
        <span>
          {formatCurrency(thuisbezorgdTurnover)}{" "}
          <span className="text-[10px] font-medium opacity-60 ml-0.5">Thuisbezorgd</span>
        </span>
      </div>
      <div className="w-full h-2 bg-primary/10 rounded-full overflow-hidden flex">
        <div className="h-full bg-primary" style={{ width: `${sitedishPercentage}%` }} />
        <div className="h-full bg-primary/40" style={{ width: `${100 - sitedishPercentage}%` }} />
      </div>
    </div>
  );
}
