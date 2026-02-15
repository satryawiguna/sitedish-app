"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CircularProgress } from "@mui/material";
import {
  useOrders,
  useOrderStatistics,
  StatsCard,
  PlatformBreakdown,
  OrdersTable,
  DateFilter,
  RestaurantFilter,
} from "../../features/orders";
import { formatCurrency } from "../../lib/utils";
import type { DateFilterOption, AggregatedRestaurant } from "@sitedish/shared-types";

export default function OrdersPage() {
  const [dateFilter, setDateFilter] = useState<DateFilterOption>("today");
  const [selectedRestaurant, setSelectedRestaurant] = useState<AggregatedRestaurant | null>(null);
  const { orders, loading, error } = useOrders("all", dateFilter);

  // Filter orders by selected restaurant if one is selected
  const filteredOrders = selectedRestaurant
    ? orders.filter((order) => order.clientId === selectedRestaurant.clientId)
    : orders;

  const statistics = useOrderStatistics(filteredOrders);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="bg-white dark:bg-navy-800 border-b border-primary/10 px-6 py-4">
        <div className="max-w-screen-2xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="bg-primary/10 p-2 rounded-lg hover:bg-primary/20 transition-colors"
            >
              <span className="material-icons text-primary">arrow_back</span>
            </Link>
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                <img
                  src="https://98be907e.delivery.rocketcdn.me/wp-content/uploads/2022/02/footer_logo.svg"
                  alt="Sitedish"
                  className="h-8"
                />
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-screen-2xl mx-auto px-6 py-8">
        {/* Filters */}
        <section className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <DateFilter value={dateFilter} onChange={setDateFilter} />
            <RestaurantFilter value={selectedRestaurant} onChange={setSelectedRestaurant} />
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard label="Total Orders" value={statistics.totalOrders} icon="receipt_long" />
          <PlatformBreakdown
            sitedishTurnover={statistics.platformBreakdown["sitedish"] || 0}
            thuisbezorgdTurnover={statistics.platformBreakdown["thuisbezorgd"] || 0}
          />
          <StatsCard
            label="Total Turnover"
            value={formatCurrency(statistics.totalTurnover)}
            icon="trending_up"
          />
          <StatsCard
            label="Average Order Value"
            value={formatCurrency(statistics.averageOrderValue)}
            icon="analytics"
          />
        </section>

        {/* Orders Table */}
        {loading ? (
          <div className="bg-white dark:bg-navy-800 rounded-xl shadow-sm border border-primary/10 overflow-hidden">
            <div className="px-6 py-12 text-center">
              <CircularProgress sx={{ color: "#00a393", mb: 2 }} />
              <div className="text-sm opacity-60">Loading orders from all clients...</div>
            </div>
          </div>
        ) : error ? (
          <div className="bg-white dark:bg-navy-800 rounded-xl shadow-sm border border-primary/10 overflow-hidden">
            <div className="px-6 py-12 text-center text-sm text-red-600">
              Failed to load orders. Please try again.
            </div>
          </div>
        ) : (
          <OrdersTable orders={filteredOrders} />
        )}
      </main>

      {/* Background Gradient */}
      <div className="fixed top-0 right-0 -z-10 w-1/3 h-1/2 bg-gradient-to-bl from-primary/5 to-transparent pointer-events-none" />
      <div className="fixed bottom-0 left-0 -z-10 w-1/4 h-1/3 bg-gradient-to-tr from-primary/5 to-transparent pointer-events-none" />
    </div>
  );
}
