# 🚀 Quick Start Guide

## Getting Started in 3 Steps

### 1️⃣ Open the Application
Simply open one of these files in your web browser:
- `index.html` (redirects to main page)
- `table.html` (orders list - main view)

### 2️⃣ View Your Orders
The application will automatically:
- Authenticate with the Sitedish API using OAuth2
- Fetch all orders from the current month (February 2026)
- Display them in an organized table
- Show you helpful statistics

### 3️⃣ Explore Order Details
- Click on any order row to see full details
- View customer information, products, and pricing
- Click the back arrow to return to the list

---

## 📱 What You'll See

### Orders Table View (`table.html`)
**Top Statistics Cards:**
- 📊 Total Orders
- 💰 Turnover Split (Sitedish vs Thuisbezorgd)
- 💵 Total Turnover
- 📈 Average Order Value

**Orders Table Columns:**
- Order ID
- Date & Time
- Type (Delivery/Takeout)
- Customer Info
- Payment Method
- Total Amount
- Platform Source
- View Button

### Order Detail View (`order.html`)
**Three Information Cards:**

**Card 1 - Order Info:**
- Order number
- Status badge
- Source platform
- Date and time
- Order type
- Payment method

**Card 2 - Customer Details:**
- Customer name
- Phone number
- Delivery address
- Special instructions
- Order remarks

**Card 3 - Order Summary:**
- All products ordered
- Quantities and options
- Discounts applied
- Delivery fees
- Final total

---

## 🧪 Testing & Debugging

### Test the API Connection
Open `test.html` in your browser to:
1. Test OAuth2 authentication
2. Manually fetch orders
3. View raw API responses
4. Debug any connection issues

### Common Issues

**Problem:** Orders not loading  
**Solution:** Check browser console (F12) for errors, verify internet connection

**Problem:** "Failed to authenticate"  
**Solution:** Clear localStorage and refresh page

**Problem:** No orders showing  
**Solution:** The current month might not have orders yet, check the console for the date range being queried

---

## 🎯 File Overview

| File | Purpose | When to Use |
|------|---------|-------------|
| `index.html` | Entry point | First time opening |
| `table.html` | Orders list | Main working view |
| `order.html` | Order details | Auto-opened when clicking orders |
| `test.html` | API testing | Debugging/verification |
| `auth.js` | Authentication | Auto-loaded by pages |
| `api.js` | API calls | Auto-loaded by pages |
| `table.js` | Table logic | Auto-loaded by table.html |
| `order.js` | Detail logic | Auto-loaded by order.html |

---

## 💡 Tips

1. **Browser Compatibility:** Works best in modern browsers (Chrome, Firefox, Edge, Safari)
2. **Internet Required:** Application needs internet to connect to Sitedish API
3. **Live Data:** You're viewing real production data from your Sitedish account
4. **Automatic Refresh:** Close and reopen to fetch latest orders
5. **Navigation:** Use browser back button or the back arrow in the header

---

## 🔐 API Credentials (Already Configured)

The following credentials are pre-configured in `auth.js`:
- **Client ID:** `9dd0a5ce-e6b1-4c8f-b321-3916a44d0935`
- **Client Secret:** `1ca5f366ff704d8004d8d52280b657ed45bade724a40d10ca9db1acd985b39b3`
- **Environment:** Production (Live)
- **Base URL:** `https://api.sitedish.nl/api/v1`

You don't need to configure anything - just open and use!

---

## 📞 Next Steps

This proof of concept demonstrates:
✅ Successful API integration  
✅ Data retrieval and display  
✅ Navigation between views  
✅ Real-time authentication  

Ready for the next phase of development! 🎉
