/**
 * Sitedish Authentication Manager
 * Manages OAuth2 tokens for multiple Sitedish clients
 */

import type { SitedishTokenResponse } from "@sitedish/shared-types";
import clientsData from "../../data/clients.json";

const BASE_URL = process.env.NEXT_PUBLIC_SITEDISH_API_URL || "https://api.sitedish.nl/api/v1";

interface ClientCredentials {
  clientId: string;
  clientSecret: string;
}

const TOKEN_URL = `${BASE_URL}/token`;
const SCOPE = "r_pos_external";
const TOKEN_BUFFER = 300000; // 5 minutes
const STORAGE_PREFIX = "sitedish_multi_"; // Prefix for sessionStorage keys

class SitedishAuth {
  private clients: ClientCredentials[];

  constructor(clients: ClientCredentials[]) {
    this.clients = clients;
  }

  /**
   * Get all client IDs
   */
  getClientIds(): string[] {
    return this.clients.map((c) => c.clientId);
  }

  /**
   * Get access token for a specific client
   */
  async getAccessToken(clientId: string): Promise<string> {
    // Check sessionStorage first
    const storedToken = this.getStoredToken(clientId);
    const expiryTime = this.getExpiryTime(clientId);

    if (storedToken && expiryTime) {
      const now = Date.now();
      // If token expires in more than 5 minutes, use it
      if (expiryTime > now + TOKEN_BUFFER) {
        return storedToken;
      }
    }

    // Request new token if not in storage or expired
    const client = this.clients.find((c) => c.clientId === clientId);
    if (!client) {
      throw new Error(`Client ${clientId} not found`);
    }

    return await this.requestNewToken(client);
  }

  /**
   * Get access tokens for all clients
   */
  async getAllAccessTokens(): Promise<Map<string, string>> {
    const tokens = new Map<string, string>();

    // Fetch all tokens in parallel
    await Promise.all(
      this.clients.map(async (client) => {
        try {
          const token = await this.getAccessToken(client.clientId);
          tokens.set(client.clientId, token);
        } catch (error) {
          console.error(`Failed to get token for client ${client.clientId}:`, error);
        }
      })
    );

    return tokens;
  }

  /**
   * Request a new OAuth2 token
   */
  private async requestNewToken(client: ClientCredentials): Promise<string> {
    try {
      const credentials = btoa(`${client.clientId}:${client.clientSecret}`);

      const response = await fetch(TOKEN_URL, {
        method: "POST",
        headers: {
          Authorization: `Basic ${credentials}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `grant_type=client_credentials&scope=${SCOPE}`,
      });

      if (!response.ok) {
        throw new Error(
          `Token request failed for ${client.clientId}: ${response.status} ${response.statusText}`
        );
      }

      const data: SitedishTokenResponse = await response.json();

      // Store token in sessionStorage
      const expiry = Date.now() + data.expires_in * 1000;
      this.storeToken(client.clientId, data.access_token, expiry);

      return data.access_token;
    } catch (error) {
      console.error(`Error requesting token for ${client.clientId}:`, error);
      throw error;
    }
  }

  /**
   * Store token in sessionStorage (browser) or skip (server)
   * sessionStorage clears automatically when tab/browser closes
   */
  private storeToken(clientId: string, token: string, expiry: number): void {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(`${STORAGE_PREFIX}token_${clientId}`, token);
      sessionStorage.setItem(`${STORAGE_PREFIX}expiry_${clientId}`, expiry.toString());
    }
  }

  /**
   * Get stored token from sessionStorage (browser)
   */
  private getStoredToken(clientId: string): string | null {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem(`${STORAGE_PREFIX}token_${clientId}`);
    }
    return null;
  }

  /**
   * Get expiry time from sessionStorage (browser)
   */
  private getExpiryTime(clientId: string): number | null {
    if (typeof window !== "undefined") {
      const expiry = sessionStorage.getItem(`${STORAGE_PREFIX}expiry_${clientId}`);
      return expiry ? parseInt(expiry, 10) : null;
    }
    return null;
  }

  /**
   * Clear all cached tokens from sessionStorage
   */
  clearAllTokens(): void {
    if (typeof window !== "undefined") {
      this.clients.forEach((client) => {
        sessionStorage.removeItem(`${STORAGE_PREFIX}token_${client.clientId}`);
        sessionStorage.removeItem(`${STORAGE_PREFIX}expiry_${client.clientId}`);
      });
    }
  }

  /**
   * Clear token for specific client from sessionStorage
   */
  clearClientToken(clientId: string): void {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(`${STORAGE_PREFIX}token_${clientId}`);
      sessionStorage.removeItem(`${STORAGE_PREFIX}expiry_${clientId}`);
    }
  }
}

// Export as singleton
export const sitedishAuth = new SitedishAuth(clientsData);
