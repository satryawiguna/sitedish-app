/**
 * OAuth2 Authentication Module for Sitedish API
 * Handles token management, storage, and automatic renewal
 */

class SitedishAuth {
    constructor() {
        this.clientId = '9dd0a5ce-e6b1-4c8f-b321-3916a44d0935';
        this.clientSecret = '1ca5f366ff704d8004d8d52280b657ed45bade724a40d10ca9db1acd985b39b3';
        this.tokenUrl = 'https://api.sitedish.nl/api/v1/token';
        this.tokenKey = 'sitedish_access_token';
        this.expiryKey = 'sitedish_token_expiry';
    }

    /**
     * Get a valid access token (retrieve from storage or request new one)
     */
    async getAccessToken() {
        // Check if we have a valid token in storage
        const storedToken = localStorage.getItem(this.tokenKey);
        const expiryTime = localStorage.getItem(this.expiryKey);

        if (storedToken && expiryTime) {
            const now = Date.now();
            // If token expires in more than 5 minutes, use it
            if (parseInt(expiryTime) > now + 300000) {
                return storedToken;
            }
        }

        // Request a new token
        return await this.requestNewToken();
    }

    /**
     * Request a new OAuth2 token using client credentials flow
     */
    async requestNewToken() {
        try {
            const credentials = btoa(`${this.clientId}:${this.clientSecret}`);
            
            const response = await fetch(this.tokenUrl, {
                method: 'POST',
                headers: {
                    'Authorization': `Basic ${credentials}`,
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: 'grant_type=client_credentials&scope=r_pos_external'
            });

            if (!response.ok) {
                throw new Error(`Token request failed: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            
            // Store token and calculate expiry time
            const expiryTime = Date.now() + (data.expires_in * 1000);
            localStorage.setItem(this.tokenKey, data.access_token);
            localStorage.setItem(this.expiryKey, expiryTime.toString());

            return data.access_token;
        } catch (error) {
            console.error('Error requesting access token:', error);
            throw error;
        }
    }

    /**
     * Clear stored token (useful for logout or error handling)
     */
    clearToken() {
        localStorage.removeItem(this.tokenKey);
        localStorage.removeItem(this.expiryKey);
    }
}

// Export as singleton
const sitedishAuth = new SitedishAuth();
