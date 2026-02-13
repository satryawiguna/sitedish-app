/**
 * Sitedish API Service Module
 * Handles all API calls to Sitedish API endpoints
 */

class SitedishAPI {
    constructor() {
        this.baseUrl = 'https://api.sitedish.nl/api/v1';
    }

    /**
     * Make an authenticated API request
     */
    async request(endpoint, options = {}) {
        try {
            const token = await sitedishAuth.getAccessToken();
            
            const response = await fetch(`${this.baseUrl}${endpoint}`, {
                ...options,
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                    ...options.headers
                }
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
     * @param {string} platform - Platform name (all, sitedish, thuisbezorgd, ubereats, etc.)
     * @param {string} start - Start date in ISO format (optional)
     * @param {string} end - End date in ISO format (optional)
     */
    async getArchivedOrders(platform = 'all', start = null, end = null) {
        let endpoint = `/orders/archived/${platform}`;
        
        const params = new URLSearchParams();
        if (start) params.append('start', start);
        if (end) params.append('end', end);
        
        if (params.toString()) {
            endpoint += `?${params.toString()}`;
        }

        return await this.request(endpoint);
    }

    /**
     * Get recent orders for current day
     * @param {string} platform - Platform name
     */
    async getRecentOrders(platform = 'all') {
        return await this.request(`/orders/recent/${platform}`);
    }

    /**
     * Get a single order by ID
     * @param {string} platform - Platform name
     * @param {string} orderId - Order UUID
     */
    async getOrder(platform, orderId) {
        return await this.request(`/order/${platform}/${orderId}`);
    }

    /**
     * Update an order
     * @param {string} platform - Platform name
     * @param {string} orderId - Order UUID
     * @param {object} updateData - Update data (orderStatus, confirmedTime, canceled, etc.)
     */
    async updateOrder(platform, orderId, updateData) {
        return await this.request(`/order/${platform}/${orderId}`, {
            method: 'PUT',
            body: JSON.stringify(updateData)
        });
    }

    /**
     * Get unconfirmed orders
     * @param {string} platform - Platform name
     */
    async getUnconfirmedOrders(platform = 'all') {
        return await this.request(`/orders/unconfirmed/${platform}`);
    }

    /**
     * Get preordered orders
     * @param {string} platform - Platform name
     */
    async getPreorders(platform = 'sitedish') {
        return await this.request(`/orders/preordered/${platform}`);
    }

    /**
     * Get deleted orders
     */
    async getDeletedOrders() {
        return await this.request('/orders/deleted');
    }

    /**
     * Get turnover data
     */
    async getTurnover() {
        return await this.request('/accounting/turnover');
    }

    /**
     * Get restaurant menu
     */
    async getRestaurantMenu() {
        return await this.request('/restaurant/menu');
    }

    /**
     * Get restaurant reviews
     */
    async getRestaurantReviews() {
        return await this.request('/restaurant/reviews');
    }
}

// Export as singleton
const sitedishAPI = new SitedishAPI();
