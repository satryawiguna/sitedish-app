"use client";

import React from "react";
import type { DateFilterOption } from "@sitedish/shared-types";

interface DateFilterProps {
  value: DateFilterOption;
  onChange: (value: DateFilterOption) => void;
}

export function DateFilter({ value, onChange }: DateFilterProps) {
  return (
    <div className="relative">
      <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-primary/60 text-lg">
        calendar_today
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as DateFilterOption)}
        className="pl-10 pr-10 py-2.5 bg-white dark:bg-navy-700 border border-primary/20 rounded-lg text-sm font-medium focus:ring-primary focus:border-primary outline-none appearance-none cursor-pointer min-w-[240px]"
      >
        <option value="today">Today</option>
        <option value="yesterday">Yesterday</option>
        <option value="last7days">Last 7 Days</option>
        <option value="last30days">Last 30 Days</option>
        <option value="currentMonth">Current Month</option>
        <option value="lastMonth">Last Month</option>
        <option value="thisYear">This Year</option>
        <option value="lastYear">Last Year</option>
        <option value="all">All Orders</option>
      </select>
    </div>
  );
}
