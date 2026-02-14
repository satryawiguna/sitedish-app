/**
 * Orders Table Component
 */

"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  formatDate,
  formatTime,
  formatCurrency,
  getPlatformInfo,
  getPaymentBadge,
  getCustomerDisplay,
  getOrderTypeIcon,
} from "../../../lib/utils";
import type { Order } from "@sitedish/shared-types";
import type { AggregatedOrder } from "../../../lib/api/sitedish-api";

interface OrdersTableProps {
  orders: AggregatedOrder[];
}

export function OrdersTable({ orders }: OrdersTableProps) {
  const router = useRouter();

  if (orders.length === 0) {
    return (
      <div className="bg-white dark:bg-navy-800 rounded-xl shadow-sm border border-primary/10 overflow-hidden">
        <div className="px-6 py-12 text-center text-sm opacity-60">
          No orders found for this period.
        </div>
      </div>
    );
  }

  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
  );

  const handleRowClick = (order: AggregatedOrder) => {
    router.push(`/orders/${order.platform}/${order.id}?clientId=${order.clientId}`);
  };

  return (
    <section className="bg-white dark:bg-navy-800 rounded-xl shadow-sm border border-primary/10 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-background-light dark:bg-navy-700/50 text-navy-800/70 dark:text-background-light/70 text-xs font-bold uppercase tracking-wider">
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Date & Time</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Payment</th>
              <th className="px-6 py-4 text-right">Total</th>
              <th className="px-6 py-4 text-center">Source</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-primary/10">
            {sortedOrders.map((order) => {
              const platformInfo = getPlatformInfo(order.platform);
              const paymentBadge = getPaymentBadge(order.paymentMethod);
              const customerDisplay = getCustomerDisplay(order);
              const orderTypeIcon = getOrderTypeIcon(order.orderType);

              return (
                <tr
                  key={order.id}
                  className="hover:bg-primary/5 transition-colors group cursor-pointer"
                  onClick={() => handleRowClick(order)}
                >
                  <td className="px-6 py-4 font-bold text-sm">#{order.orderNumber || "N/A"}</td>
                  <td className="px-6 py-4 text-sm whitespace-nowrap">
                    {formatDate(order.orderDate)}{" "}
                    <span className="opacity-50 font-medium ml-1">
                      {formatTime(order.orderDate)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="material-icons text-primary text-lg">{orderTypeIcon}</span>
                      <span className="text-sm font-medium capitalize">{order.orderType}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <p className="font-medium">{customerDisplay.main}</p>
                    {customerDisplay.sub && (
                      <p className="text-xs opacity-60">{customerDisplay.sub}</p>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase ${paymentBadge.className}`}
                    >
                      {paymentBadge.text}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-sm">
                    {formatCurrency(order.totalPrice)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <div
                        className={`w-8 h-8 rounded-full ${platformInfo.bgColor} flex items-center justify-center`}
                        title={platformInfo.title}
                      >
                        <span className={`material-icons ${platformInfo.textColor} text-sm p-2`}>
                          {platformInfo.icon}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="bg-primary text-white px-4 py-1.5 rounded-md text-xs font-bold hover:bg-primary/90 transition-colors shadow-sm border-0">
                      View
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-4 bg-background-light dark:bg-navy-700/30 flex items-center justify-between border-t border-primary/10">
        <span className="text-xs font-medium text-navy-800/60 dark:text-background-light/60">
          Total: {orders.length} orders
        </span>
      </div>
    </section>
  );
}
