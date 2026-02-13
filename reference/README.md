# Sitedish Orders Overview Tool - Proof of Concept

This is a proof of concept application that connects to the Sitedish API to display restaurant orders.

## Features

### Implemented
✅ OAuth2 authentication with automatic token renewal
✅ Fetch archived orders from the current month
✅ Display orders in a table view with statistics
✅ Show order details page with full information
✅ Navigate between orders list and detail view
✅ Platform-specific icons and badges (Sitedish, Thuisbezorgd, UberEats, etc.)
✅ Payment method badges
✅ Cumulative statistics (total orders, turnover, average order value)

## Project Structure

```
├── table.html          # Orders list page (main view)
├── order.html          # Order detail page
├── auth.js            # OAuth2 authentication module
├── api.js             # Sitedish API service layer
├── table.js           # Logic for orders table
├── order.js           # Logic for order details
├── api-docs.txt       # API documentation reference
└── README.md          # This file
```

## How to Use

1. **Open the application**
   - Open `table.html` in a web browser
   - The app uses live credentials for the production Sitedish API

2. **View Orders**
   - The table shows all orders from the current month
   - Statistics are calculated automatically:
     - Total orders count
     - Total turnover
     - Average order value
     - Platform breakdown (Sitedish vs Thuisbezorgd)

3. **View Order Details**
   - Click on any row in the table to view full order details
   - The detail page shows:
     - Order information (number, status, platform, date/time, type, payment)
     - Customer details (name, contact, delivery address)
     - Order items with options and pricing
     - Order summary with totals

4. **Navigate Back**
   - Use the back arrow button in the header to return to the orders list

## Technical Details

### Authentication
- Uses OAuth2 client credentials flow
- Tokens are stored in localStorage
- Automatic token renewal (checks expiry before each request)
- Token refreshes 5 minutes before expiration

### API Integration
- Base URL: `https://api.sitedish.nl/api/v1`
- Main endpoints used:
  - `GET /orders/archived/{platform}` - Fetch orders by date range
  - `GET /order/{platform}/{id}` - Fetch single order details

### Date Range
- Currently fetches orders from the start to end of the current month
- Can be easily modified to use custom date ranges

## Notes

This is a **proof of concept** to:
- Familiarize with the Sitedish API
- Test API integration patterns
- Demonstrate data display capabilities

Future improvements could include:
- Custom date range selection
- Order filtering and search
- Real-time order updates
- Multi-restaurant support
- Order status updates
- Export functionality
- Better error handling and user feedback
- Responsive design improvements

## Credentials

**Client ID:** 9dd0a5ce-e6b1-4c8f-b321-3916a44d0935  
**Client Secret:** 1ca5f366ff704d8004d8d52280b657ed45bade724a40d10ca9db1acd985b39b3  
**Environment:** LIVE (Production)

⚠️ **Note:** These are live credentials accessing real production data.
