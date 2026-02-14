/**
 * Sitedish API Client
 * Handles all API calls to Sitedish API endpoints
 */

import { sitedishAuth } from "../auth/sitedish-auth";
import type { Order, OrdersResponse, Platform } from "@sitedish/shared-types";

const BASE_URL = process.env.NEXT_PUBLIC_SITEDISH_API_URL || "https://api.sitedish.nl/api/v1";

class SitedishAPIClient {
  private baseUrl: string;

  constructor(baseUrl: string = BASE_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Make an authenticated API request
   */
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    try {
      const token = await sitedishAuth.getAccessToken();

      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`Error making request to ${endpoint}:`, error);
      throw error;
    }
  }

  /**
   * Get archived orders for a date range
   */
  async getArchivedOrders(
    platform: Platform = "all",
    start?: string | null,
    end?: string | null
  ): Promise<OrdersResponse> {
    let endpoint = `/orders/archived/${platform}`;

    const params = new URLSearchParams();
    if (start) params.append("start", start);
    if (end) params.append("end", end);

    if (params.toString()) {
      endpoint += `?${params.toString()}`;
    }

    return this.request<OrdersResponse>(endpoint);
  }

  /**
   * Get recent orders for current day
   */
  async getRecentOrders(platform: Platform = "all"): Promise<OrdersResponse> {
    return this.request<OrdersResponse>(`/orders/recent/${platform}`);
  }

  /**
   * Get a single order by ID
   */
  async getOrder(platform: Platform, orderId: string): Promise<Order> {
    return this.request<Order>(`/order/${platform}/${orderId}`);
  }

  /**
   * Update an order
   */
  async updateOrder(
    platform: Platform,
    orderId: string,
    updateData: Partial<Order>
  ): Promise<Order> {
    return this.request<Order>(`/order/${platform}/${orderId}`, {
      method: "PUT",
      body: JSON.stringify(updateData),
    });
  }

  /**
   * Get unconfirmed orders
   */
  async getUnconfirmedOrders(platform: Platform = "all"): Promise<OrdersResponse> {
    return this.request<OrdersResponse>(`/orders/unconfirmed/${platform}`);
  }

  /**
   * Get preordered orders
   */
  async getPreorders(platform: Platform = "sitedish"): Promise<OrdersResponse> {
    return this.request<OrdersResponse>(`/orders/preordered/${platform}`);
  }

  /**
   * Get deleted orders
   */
  async getDeletedOrders(): Promise<OrdersResponse> {
    return this.request<OrdersResponse>("/orders/deleted");
  }

  /**
   * Get turnover data
   */
  async getTurnover(): Promise<any> {
    return this.request("/accounting/turnover");
  }

  /**
   * Get restaurant menu
   */
  async getRestaurantMenu(): Promise<any> {
    return this.request("/restaurant/menu");
  }

  /**
   * Get restaurant reviews
   */
  async getRestaurantReviews(): Promise<any> {
    return this.request("/restaurant/reviews");
  }
}

// Export as singleton
export const sitedishAPI = new SitedishAPIClient();
