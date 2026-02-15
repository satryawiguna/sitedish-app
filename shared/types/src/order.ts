// Sitedish Order related types
export interface Order {
  id: string;
  orderNumber: string;
  platform: Platform;
  orderDate: string;
  orderTime?: string;
  orderType: OrderType;
  orderStatus: OrderStatus;
  customer: Customer;
  products: OrderProduct[];
  discounts?: Discount[];
  paymentMethod: PaymentMethod;
  totalPrice: number;
  deliveryCosts?: number;
  totalDiscount?: number;
  tip?: number;
  remark?: string;
  confirmedTime?: string;
  canceled?: boolean;
}

export interface Customer {
  name: string;
  phoneNumber?: string;
  companyName?: string;
  email?: string;
  street?: string;
  streetNumber?: string;
  postalCode?: string;
  city?: string;
  extraAddressInfo?: string;
}

export interface OrderProduct {
  id: string;
  name: string;
  count: number;
  price: number;
  sideDishes?: SideDish[];
  instructions?: string;
}

export interface SideDish {
  id: string;
  name: string;
  price?: number;
}

export interface Discount {
  id: string;
  name: string;
  price: number;
}

export type Platform = "sitedish" | "thuisbezorgd" | "ubereats" | "deliveroo" | "all";

export type OrderType = "delivery" | "takeout" | "dine-in";

export type OrderStatus = 1 | 2 | 3; // 1: Received, 2: In Preparation, 3: Completed

export type PaymentMethod = "online" | "cash" | "pin" | "onAccount";

export interface OrdersResponse {
  orders: Order[];
  total?: number;
}

export interface OrderFilter {
  platform?: Platform;
  start?: string;
  end?: string;
  orderType?: OrderType;
  orderStatus?: OrderStatus;
  paymentMethod?: PaymentMethod;
}

export interface OrderStatistics {
  totalOrders: number;
  totalTurnover: number;
  averageOrderValue: number;
  platformBreakdown: Record<string, number>;
}

export type DateFilterOption =
  | "today"
  | "yesterday"
  | "last7days"
  | "last30days"
  | "currentMonth"
  | "lastMonth"
  | "thisYear"
  | "lastYear"
  | "all";

// Legacy types for backward compatibility
export interface OrderItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
}

export interface CreateOrderRequest {
  items: OrderItem[];
  shippingAddress: string;
}

// Multi-client order with client identification
export interface AggregatedOrder extends Order {
  clientId: string; // Identifies which client this order belongs to
}
