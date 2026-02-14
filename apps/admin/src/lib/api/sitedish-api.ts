/**
 * Sitedish API Client
 * Aggregates data from multiple Sitedish clients
 */

import { sitedishAuth } from "../auth/sitedish-auth";
import type { Order, OrdersResponse, Platform } from "@sitedish/shared-types";
import type { Restaurant, AggregatedRestaurant } from "@sitedish/shared-types";

const BASE_URL = process.env.NEXT_PUBLIC_SITEDISH_API_URL || "https://api.sitedish.nl/api/v1";

export interface AggregatedOrder extends Order {
  clientId: string; // Track which client this order belongs to
}

class SitedishAPIClient {
  private baseUrl: string;

  constructor(baseUrl: string = BASE_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Make an authenticated request for a specific client
   */
  private async request<T>(
    clientId: string,
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    try {
      const token = await sitedishAuth.getAccessToken(clientId);

      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(
          `API request failed for client ${clientId}: ${response.status} ${response.statusText}`
        );
      }

      return await response.json();
    } catch (error) {
      console.error(`Error making request to ${endpoint} for client ${clientId}:`, error);
      throw error;
    }
  }

  /**
   * Get archived orders from all clients and aggregate them
   */
  async getArchivedOrdersFromAllClients(
    platform: Platform = "all",
    start?: string | null,
    end?: string | null
  ): Promise<AggregatedOrder[]> {
    const clientIds = sitedishAuth.getClientIds();

    // Build endpoint
    let endpoint = `/orders/archived/${platform}`;
    const params = new URLSearchParams();
    if (start) params.append("start", start);
    if (end) params.append("end", end);
    if (params.toString()) {
      endpoint += `?${params.toString()}`;
    }

    // Fetch orders from all clients in parallel
    const orderPromises = clientIds.map(async (clientId) => {
      try {
        const response = await this.request<OrdersResponse>(clientId, endpoint);
        const orders = Array.isArray(response) ? response : response.orders || [];

        // Add clientId to each order
        return orders.map((order) => ({
          ...order,
          clientId,
        })) as AggregatedOrder[];
      } catch (error) {
        console.error(`Failed to fetch orders for client ${clientId}:`, error);
        return [] as AggregatedOrder[];
      }
    });

    // Wait for all requests to complete
    const ordersArrays = await Promise.all(orderPromises);

    // Flatten and sort by date/time (most recent first)
    const allOrders = ordersArrays.flat();
    return this.sortOrdersByDateTime(allOrders);
  }

  /**
   * Get recent orders from all clients
   */
  async getRecentOrdersFromAllClients(platform: Platform = "all"): Promise<AggregatedOrder[]> {
    const clientIds = sitedishAuth.getClientIds();
    const endpoint = `/orders/recent/${platform}`;

    const orderPromises = clientIds.map(async (clientId) => {
      try {
        const response = await this.request<OrdersResponse>(clientId, endpoint);
        const orders = Array.isArray(response) ? response : response.orders || [];

        return orders.map((order) => ({
          ...order,
          clientId,
        })) as AggregatedOrder[];
      } catch (error) {
        console.error(`Failed to fetch recent orders for client ${clientId}:`, error);
        return [] as AggregatedOrder[];
      }
    });

    const ordersArrays = await Promise.all(orderPromises);
    const allOrders = ordersArrays.flat();
    return this.sortOrdersByDateTime(allOrders);
  }

  /**
   * Get unconfirmed orders from all clients
   */
  async getUnconfirmedOrdersFromAllClients(platform: Platform = "all"): Promise<AggregatedOrder[]> {
    const clientIds = sitedishAuth.getClientIds();
    const endpoint = `/orders/unconfirmed/${platform}`;

    const orderPromises = clientIds.map(async (clientId) => {
      try {
        const response = await this.request<OrdersResponse>(clientId, endpoint);
        const orders = Array.isArray(response) ? response : response.orders || [];

        return orders.map((order) => ({
          ...order,
          clientId,
        })) as AggregatedOrder[];
      } catch (error) {
        console.error(`Failed to fetch unconfirmed orders for client ${clientId}:`, error);
        return [] as AggregatedOrder[];
      }
    });

    const ordersArrays = await Promise.all(orderPromises);
    const allOrders = ordersArrays.flat();
    return this.sortOrdersByDateTime(allOrders);
  }

  /**
   * Get preordered orders from all clients
   */
  async getPreordersFromAllClients(platform: Platform = "sitedish"): Promise<AggregatedOrder[]> {
    const clientIds = sitedishAuth.getClientIds();
    const endpoint = `/orders/preordered/${platform}`;

    const orderPromises = clientIds.map(async (clientId) => {
      try {
        const response = await this.request<OrdersResponse>(clientId, endpoint);
        const orders = Array.isArray(response) ? response : response.orders || [];

        return orders.map((order) => ({
          ...order,
          clientId,
        })) as AggregatedOrder[];
      } catch (error) {
        console.error(`Failed to fetch preorders for client ${clientId}:`, error);
        return [] as AggregatedOrder[];
      }
    });

    const ordersArrays = await Promise.all(orderPromises);
    const allOrders = ordersArrays.flat();
    return this.sortOrdersByDateTime(allOrders);
  }

  /**
   * Get restaurants from all clients and aggregate them
   */
  async getRestaurantsFromAllClients(): Promise<AggregatedRestaurant[]> {
    const clientIds = sitedishAuth.getClientIds();
    const endpoint = `/restaurant`;

    const restaurantPromises = clientIds.map(async (clientId) => {
      try {
        const response = await this.request<any>(clientId, endpoint);

        // Handle different response formats
        let restaurantArray: Restaurant[] = [];
        if (Array.isArray(response)) {
          restaurantArray = response;
        } else if (response && typeof response === "object") {
          // Check if it's a single restaurant object
          if (response.id && response.name) {
            restaurantArray = [response];
          } else if (response.restaurant) {
            restaurantArray = Array.isArray(response.restaurant)
              ? response.restaurant
              : [response.restaurant];
          } else if (response.data) {
            restaurantArray = Array.isArray(response.data) ? response.data : [response.data];
          }
        }

        // Add clientId to each restaurant
        return restaurantArray.map((restaurant) => ({
          ...restaurant,
          clientId,
        })) as AggregatedRestaurant[];
      } catch (error) {
        console.error(`Failed to fetch restaurants for client ${clientId}:`, error);
        return [] as AggregatedRestaurant[];
      }
    });

    // Wait for all requests to complete
    const restaurantArrays = await Promise.all(restaurantPromises);

    // Flatten the results
    const allRestaurants = restaurantArrays.flat();
    console.log(`Total restaurants from all clients: ${allRestaurants.length}`, allRestaurants);
    return allRestaurants;
  }

  /**
   * Get a single order from a specific client
   */
  async getOrder(clientId: string, platform: Platform, orderId: string): Promise<AggregatedOrder> {
    const endpoint = `/order/${platform}/${orderId}`;

    try {
      const order = await this.request<Order>(clientId, endpoint);

      // Add clientId to the order
      return {
        ...order,
        clientId,
      } as AggregatedOrder;
    } catch (error) {
      console.error(`Failed to fetch order ${orderId} for client ${clientId}:`, error);
      throw error;
    }
  }

  /**
   * Sort orders by date and time (most recent first)
   */
  private sortOrdersByDateTime(orders: AggregatedOrder[]): AggregatedOrder[] {
    return orders.sort((a, b) => {
      const dateA = new Date(`${a.orderDate}${a.orderTime ? " " + a.orderTime : ""}`).getTime();
      const dateB = new Date(`${b.orderDate}${b.orderTime ? " " + b.orderTime : ""}`).getTime();
      return dateB - dateA; // Descending order (most recent first)
    });
  }
}

// Export as singleton
export const sitedishAPI = new SitedishAPIClient();
