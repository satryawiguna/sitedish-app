/**
 * Order Detail Card Components
 */

"use client";

import React from "react";
import {
  formatFullDate,
  formatTime,
  formatCurrency,
  getOrderStatusBadge,
  getPlatformInfo,
  getPaymentMethodDisplay,
} from "../../../lib/utils";
import type { Order } from "@sitedish/shared-types";

interface OrderInfoCardProps {
  order: Order;
}

export function OrderInfoCard({ order }: OrderInfoCardProps) {
  const statusBadge = getOrderStatusBadge(order.orderStatus);
  const platformInfo = getPlatformInfo(order.platform);
  const paymentDisplay = getPaymentMethodDisplay(order.paymentMethod);

  return (
    <div className="bg-white dark:bg-navy-800 p-6 rounded-xl border border-primary/10 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-primary/10 p-2 rounded-lg">
          <span className="material-icons text-primary">info</span>
        </div>
        <h3 className="text-lg font-bold">Order #{order.orderNumber || "N/A"}</h3>
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center py-2 border-b border-primary/5">
          <span className="text-sm opacity-60">Status</span>
          <span
            className={`px-2.5 py-1 ${statusBadge.className} text-[10px] font-bold uppercase rounded-full`}
          >
            {statusBadge.text}
          </span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-primary/5">
          <span className="text-sm opacity-60">Source</span>
          <div className="flex items-center gap-1.5">
            <div
              className={`w-5 h-5 rounded-full ${platformInfo.bgColor} flex items-center justify-center`}
            >
              <span className={`material-icons text-${platformInfo.color} text-[10px]`}>
                {platformInfo.icon}
              </span>
            </div>
            <span className="text-sm font-semibold">{platformInfo.title}</span>
          </div>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-primary/5">
          <span className="text-sm opacity-60">Date</span>
          <span className="text-sm font-semibold">{formatFullDate(order.orderDate)}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-primary/5">
          <span className="text-sm opacity-60">Time</span>
          <span className="text-sm font-semibold">{formatTime(order.orderDate)}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-primary/5">
          <span className="text-sm opacity-60">Order Type</span>
          <span className="text-sm font-semibold capitalize">{order.orderType || "N/A"}</span>
        </div>
        <div className="flex justify-between items-center py-2">
          <span className="text-sm opacity-60">Payment Type</span>
          <span className="text-sm font-semibold">{paymentDisplay}</span>
        </div>
      </div>
    </div>
  );
}

interface CustomerInfoCardProps {
  order: Order;
}

export function CustomerInfoCard({ order }: CustomerInfoCardProps) {
  const { customer } = order;

  return (
    <div className="bg-white dark:bg-navy-800 p-6 rounded-xl border border-primary/10 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-primary/10 p-2 rounded-lg">
          <span className="material-icons text-primary">person</span>
        </div>
        <h3 className="text-lg font-bold">Customer Details</h3>
      </div>
      <div className="space-y-6">
        <div>
          <p className="text-[10px] uppercase font-bold opacity-40 mb-1 tracking-wider">Contact</p>
          <p className="text-sm font-bold">{customer.name || "Guest"}</p>
          {customer.phoneNumber && <p className="text-sm opacity-70">{customer.phoneNumber}</p>}
          {customer.companyName && <p className="text-sm opacity-70">{customer.companyName}</p>}
        </div>
        {order.orderType === "delivery" && (
          <div>
            <p className="text-[10px] uppercase font-bold opacity-40 mb-1 tracking-wider">
              Delivery Address
            </p>
            <p className="text-sm font-bold">
              {customer.street || ""} {customer.streetNumber || ""}
            </p>
            <p className="text-sm opacity-70">
              {customer.postalCode || ""} {customer.city || ""}
            </p>
            {customer.extraAddressInfo && (
              <p className="text-xs italic opacity-50 mt-2">
                &ldquo;{customer.extraAddressInfo}&rdquo;
              </p>
            )}
          </div>
        )}
        {order.remark && (
          <div>
            <p className="text-[10px] uppercase font-bold opacity-40 mb-1 tracking-wider">
              Remarks
            </p>
            <p className="text-xs italic opacity-70">&ldquo;{order.remark}&rdquo;</p>
          </div>
        )}
      </div>
    </div>
  );
}

interface OrderSummaryCardProps {
  order: Order;
}

export function OrderSummaryCard({ order }: OrderSummaryCardProps) {
  const { products = [], discounts = [] } = order;
  const subtotal =
    parseFloat(String(order.totalPrice || 0)) -
    parseFloat(String(order.deliveryCosts || 0)) +
    parseFloat(String(order.totalDiscount || 0));
  const deliveryCost = parseFloat(String(order.deliveryCosts || 0));
  const total = parseFloat(String(order.totalPrice || 0));

  return (
    <div className="bg-white dark:bg-navy-800 p-6 rounded-xl border border-primary/10 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-primary/10 p-2 rounded-lg">
          <span className="material-icons text-primary">receipt</span>
        </div>
        <h3 className="text-lg font-bold">Order Summary</h3>
      </div>
      <div className="space-y-4 mb-6 max-h-[220px] overflow-y-auto pr-2">
        {products.map((product, index) => (
          <div key={index}>
            <div className="flex justify-between text-sm">
              <div className="flex gap-2">
                <span className="font-bold text-primary">{product.count}x</span>
                <span className="font-semibold">{product.name}</span>
              </div>
              <span className="font-medium">{formatCurrency(product.price)}</span>
            </div>
            {(product.sideDishes && product.sideDishes.length > 0) || product.instructions ? (
              <div className="ml-7 mt-1 space-y-0.5">
                {product.sideDishes?.map((side, sideIndex) => (
                  <p
                    key={sideIndex}
                    className="text-[11px] text-navy-800/60 dark:text-background-light/60"
                  >
                    + {side.name}
                  </p>
                ))}
                {product.instructions && (
                  <p className="text-[11px] italic text-navy-800/60 dark:text-background-light/60">
                    Note: {product.instructions}
                  </p>
                )}
              </div>
            ) : null}
          </div>
        ))}
        {discounts.map((discount, index) => (
          <div key={index} className="flex justify-between text-sm text-green-600">
            <div className="flex gap-2">
              <span className="font-bold">-</span>
              <span className="font-semibold">{discount.name}</span>
            </div>
            <span className="font-medium">{formatCurrency(Math.abs(discount.price))}</span>
          </div>
        ))}
      </div>
      <div className="space-y-2 border-t border-primary/10 pt-4">
        <div className="flex justify-between text-xs opacity-60">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        {deliveryCost > 0 && (
          <div className="flex justify-between text-xs opacity-60">
            <span>Delivery Fee</span>
            <span>{formatCurrency(deliveryCost)}</span>
          </div>
        )}
        {order.tip && parseFloat(String(order.tip)) > 0 && (
          <div className="flex justify-between text-xs opacity-60">
            <span>Tip</span>
            <span>{formatCurrency(order.tip)}</span>
          </div>
        )}
        <div className="flex justify-between text-base font-bold mt-2 pt-2 border-t border-dashed border-primary/20">
          <span>Total</span>
          <span className="text-primary">{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}
