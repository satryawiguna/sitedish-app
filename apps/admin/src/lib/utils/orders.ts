/**
 * Order utility functions
 */

import type {
  Platform,
  PaymentMethod,
  OrderStatus,
  Order,
  OrderStatistics,
} from "@sitedish/shared-types";

export interface PlatformInfo {
  icon: string;
  textColor: string;
  bgColor: string;
  title: string;
}

export interface PaymentBadge {
  text: string;
  className: string;
}

export interface StatusBadge {
  text: string;
  className: string;
}

/**
 * Get platform display information
 */
export function getPlatformInfo(platform: Platform): PlatformInfo {
  const platforms: Record<string, PlatformInfo> = {
    sitedish: {
      icon: "restaurant",
      textColor: "text-primary",
      bgColor: "bg-primary/10",
      title: "Sitedish",
    },
    thuisbezorgd: {
      icon: "star",
      textColor: "text-orange-600",
      bgColor: "bg-orange-100",
      title: "Thuisbezorgd",
    },
    ubereats: {
      icon: "bolt",
      textColor: "text-green-600",
      bgColor: "bg-green-100",
      title: "UberEats",
    },
    deliveroo: {
      icon: "delivery_dining",
      textColor: "text-cyan-600",
      bgColor: "bg-cyan-100",
      title: "Deliveroo",
    },
  };

  return platforms[platform.toLowerCase()] || platforms["sitedish"];
}

/**
 * Get payment method badge styling
 */
export function getPaymentBadge(paymentMethod: PaymentMethod): PaymentBadge {
  const badges: Record<PaymentMethod, PaymentBadge> = {
    online: {
      text: "iDEAL",
      className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    },
    cash: {
      text: "Cash",
      className: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    },
    pin: {
      text: "PIN",
      className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    },
    onAccount: {
      text: "Account",
      className: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    },
  };

  return (
    badges[paymentMethod] || {
      text: paymentMethod,
      className: "bg-gray-100 text-gray-700",
    }
  );
}

/**
 * Get order status badge
 */
export function getOrderStatusBadge(orderStatus: OrderStatus): StatusBadge {
  const statuses: Record<OrderStatus, StatusBadge> = {
    1: { text: "Received", className: "bg-blue-100 text-blue-700" },
    2: { text: "In Preparation", className: "bg-yellow-100 text-yellow-700" },
    3: { text: "Completed", className: "bg-green-100 text-green-700" },
  };

  return (
    statuses[orderStatus] || {
      text: "Unknown",
      className: "bg-gray-100 text-gray-700",
    }
  );
}

/**
 * Get order type icon
 */
export function getOrderTypeIcon(orderType: string): string {
  return orderType === "delivery" ? "moped" : "shopping_bag";
}

/**
 * Get payment method display text
 */
export function getPaymentMethodDisplay(paymentMethod: PaymentMethod): string {
  const methods: Record<PaymentMethod, string> = {
    online: "Online (iDEAL)",
    cash: "Cash",
    pin: "PIN/Card",
    onAccount: "On Account",
  };

  return methods[paymentMethod] || paymentMethod;
}

/**
 * Get customer display information
 */
export function getCustomerDisplay(order: Order): {
  main: string;
  sub: string;
} {
  if (order.orderType === "delivery") {
    const street = `${order.customer.street || ""} ${order.customer.streetNumber || ""}`.trim();
    const location = `${order.customer.postalCode || ""} ${order.customer.city || ""}`.trim();

    return {
      main: street || "Unknown Address",
      sub: location,
    };
  } else {
    return {
      main: order.customer.name || "Guest",
      sub: "",
    };
  }
}

/**
 * Calculate order statistics
 */
export function calculateOrderStatistics(orders: Order[]): OrderStatistics {
  const totalOrders = orders.length;
  const totalTurnover = orders.reduce(
    (sum, order) => sum + parseFloat(String(order.totalPrice) || "0"),
    0
  );
  const averageOrderValue = totalOrders > 0 ? totalTurnover / totalOrders : 0;

  // Calculate platform breakdown
  const platformBreakdown = orders.reduce(
    (acc, order) => {
      const platform = order.platform.toLowerCase();
      if (!acc[platform]) {
        acc[platform] = 0;
      }
      acc[platform] += parseFloat(String(order.totalPrice) || "0");
      return acc;
    },
    {} as Record<string, number>
  );

  return {
    totalOrders,
    totalTurnover,
    averageOrderValue,
    platformBreakdown,
  };
}
