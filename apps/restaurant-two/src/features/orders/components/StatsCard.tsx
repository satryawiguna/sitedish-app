/**
 * Statistics Card Component
 */

"use client";

import React from "react";

interface StatsCardProps {
  label: string;
  value: string | number;
  icon?: string;
  className?: string;
}

export function StatsCard({ label, value, icon, className = "" }: StatsCardProps) {
  return (
    <div
      className={`bg-white dark:bg-navy-800 p-5 rounded-xl border-l-4 border-primary shadow-sm ${className}`}
    >
      <p className="text-sm font-medium text-navy-800/60 dark:text-background-light/60 mb-1">
        {label}
      </p>
      <div className="flex items-end justify-between">
        <h3 className="text-3xl font-bold">{value}</h3>
        {icon && (
          <div className="h-8 w-12 bg-primary/5 rounded flex items-center justify-center">
            <span className="material-icons text-primary text-sm">{icon}</span>
          </div>
        )}
      </div>
    </div>
  );
}
