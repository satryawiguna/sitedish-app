// Sitedish API related types

export interface SitedishAuthConfig {
  clientId: string;
  clientSecret: string;
  tokenUrl: string;
  scope: string;
}

export interface SitedishTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
}

export interface SitedishTokenStorage {
  token: string;
  expiry: number;
}
