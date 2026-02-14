/**
 * Sitedish OAuth2 Authentication Service
 * Handles token management, storage, and automatic renewal
 */

import type {
  SitedishAuthConfig,
  SitedishTokenResponse,
  SitedishTokenStorage,
} from "@sitedish/shared-types";

const AUTH_CONFIG: SitedishAuthConfig = {
  clientId: "9dd0a5ce-e6b1-4c8f-b321-3916a44d0935",
  clientSecret: "1ca5f366ff704d8004d8d52280b657ed45bade724a40d10ca9db1acd985b39b3",
  tokenUrl: "https://api.sitedish.nl/api/v1/token",
  scope: "r_pos_external",
};

const TOKEN_KEY = "sitedish_access_token";
const EXPIRY_KEY = "sitedish_token_expiry";
const TOKEN_BUFFER = 300000; // 5 minutes in milliseconds

class SitedishAuth {
  private config: SitedishAuthConfig;

  constructor(config: SitedishAuthConfig = AUTH_CONFIG) {
    this.config = config;
  }

  /**
   * Get a valid access token (retrieve from storage or request new one)
   */
  async getAccessToken(): Promise<string> {
    // Check if we have a valid token in storage
    const storedToken = this.getStoredToken();
    const expiryTime = this.getExpiryTime();

    if (storedToken && expiryTime) {
      const now = Date.now();
      // If token expires in more than 5 minutes, use it
      if (expiryTime > now + TOKEN_BUFFER) {
        return storedToken;
      }
    }

    // Request a new token
    return await this.requestNewToken();
  }

  /**
   * Request a new OAuth2 token using client credentials flow
   */
  private async requestNewToken(): Promise<string> {
    try {
      const credentials = btoa(`${this.config.clientId}:${this.config.clientSecret}`);

      const response = await fetch(this.config.tokenUrl, {
        method: "POST",
        headers: {
          Authorization: `Basic ${credentials}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `grant_type=client_credentials&scope=${this.config.scope}`,
      });

      if (!response.ok) {
        throw new Error(`Token request failed: ${response.status} ${response.statusText}`);
      }

      const data: SitedishTokenResponse = await response.json();

      // Store token and calculate expiry time
      const expiryTime = Date.now() + data.expires_in * 1000;
      this.storeToken(data.access_token, expiryTime);

      return data.access_token;
    } catch (error) {
      console.error("Error requesting access token:", error);
      throw error;
    }
  }

  /**
   * Store token in localStorage (browser) or memory (server)
   */
  private storeToken(token: string, expiry: number): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(EXPIRY_KEY, expiry.toString());
    }
  }

  /**
   * Get stored token from localStorage (browser) or memory (server)
   */
  private getStoredToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem(TOKEN_KEY);
    }
    return null;
  }

  /**
   * Get expiry time from localStorage (browser) or memory (server)
   */
  private getExpiryTime(): number | null {
    if (typeof window !== "undefined") {
      const expiry = localStorage.getItem(EXPIRY_KEY);
      return expiry ? parseInt(expiry, 10) : null;
    }
    return null;
  }

  /**
   * Clear stored token (useful for logout or error handling)
   */
  clearToken(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(EXPIRY_KEY);
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    const token = this.getStoredToken();
    const expiry = this.getExpiryTime();

    if (!token || !expiry) {
      return false;
    }

    return expiry > Date.now() + TOKEN_BUFFER;
  }
}

// Export as singleton
export const sitedishAuth = new SitedishAuth();
