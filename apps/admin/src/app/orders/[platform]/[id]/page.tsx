"use client";

import React from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import {
  useOrder,
  OrderInfoCard,
  CustomerInfoCard,
  OrderSummaryCard,
} from "../../../../features/orders";
import type { Platform } from "@sitedish/shared-types";

export default function OrderDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const platform = params.platform as Platform;
  const orderId = params.id as string;
  const clientId = searchParams.get("clientId");

  // Redirect back if clientId is missing
  if (!clientId) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-red-600 mb-4">Client ID is required to view order details.</p>
          <Link
            href="/orders"
            className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90"
          >
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  const { order, loading, error } = useOrder(platform, orderId, clientId);

  if (loading) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg opacity-60">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-red-600 mb-4">
            {error ? "Failed to load order details." : "Order not found."}
          </p>
          <Link
            href="/orders"
            className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90"
          >
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="bg-white dark:bg-navy-800 border-b border-primary/10 px-6 py-4">
        <div className="max-w-screen-2xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Link
              href="/orders"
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
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            <OrderInfoCard order={order} />
            <CustomerInfoCard order={order} />
            <OrderSummaryCard order={order} />
          </div>
        </section>
      </main>

      {/* Background Gradient */}
      <div className="fixed top-0 right-0 -z-10 w-1/3 h-1/2 bg-gradient-to-bl from-primary/5 to-transparent pointer-events-none" />
      <div className="fixed bottom-0 left-0 -z-10 w-1/4 h-1/3 bg-gradient-to-tr from-primary/5 to-transparent pointer-events-none" />
    </div>
  );
}
