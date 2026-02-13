# Application Flow Diagram

## 🔄 Complete Application Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER OPENS APPLICATION                    │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
                        ┌───────────────┐
                        │  index.html   │
                        │  (redirects)  │
                        └───────┬───────┘
                                │
                                ▼
┌────────────────────────────────────────────────────────────────┐
│                         TABLE.HTML                              │
│                    (Orders List Page)                           │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  1. Page loads → table.js initializes                    │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                │                                │
│                                ▼                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  2. Call sitedishAuth.getAccessToken()                   │  │
│  │     ├─ Check localStorage for valid token                │  │
│  │     ├─ If expired → Request new OAuth2 token             │  │
│  │     └─ Store token with expiry timestamp                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                │                                │
│                                ▼                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  3. Calculate current month date range                   │  │
│  │     Start: Feb 1, 2026 00:00:00                          │  │
│  │     End:   Feb 28, 2026 23:59:59                         │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                │                                │
│                                ▼                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  4. Call sitedishAPI.getArchivedOrders()                 │  │
│  │     GET /orders/archived/all?start=...&end=...           │  │
│  │     Authorization: Bearer {token}                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                │                                │
│                                ▼                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  5. Receive orders array from API                        │  │
│  │     { orders: [...], ... }                               │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                │                                │
│                                ▼                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  6. Process and display orders                           │  │
│  │     ├─ Sort by date (newest first)                       │  │
│  │     ├─ Create table rows with order data                 │  │
│  │     ├─ Add platform badges and icons                     │  │
│  │     └─ Add click handlers to rows                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                │                                │
│                                ▼                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  7. Calculate and display statistics                     │  │
│  │     ├─ Total orders count                                │  │
│  │     ├─ Sum total turnover                                │  │
│  │     ├─ Calculate average order value                     │  │
│  │     └─ Platform breakdown (Sitedish/Thuisbezorgd)        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  USER CLICKS ON AN ORDER ROW                             │  │
│  └────────────────────────────┬─────────────────────────────┘  │
└─────────────────────────────────┼────────────────────────────────┘
                                  │
                                  ▼
┌────────────────────────────────────────────────────────────────┐
│                         ORDER.HTML                              │
│                   (Order Detail Page)                           │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  1. Parse URL parameters                                 │  │
│  │     ?platform=thuisbezorgd&id=xxx-xxx-xxx                │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                │                                │
│                                ▼                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  2. Call sitedishAPI.getOrder(platform, id)              │  │
│  │     GET /order/thuisbezorgd/xxx-xxx-xxx                  │  │
│  │     Authorization: Bearer {token}                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                │                                │
│                                ▼                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  3. Receive single order object                          │  │
│  │     { id, orderNumber, customer, products, ... }         │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                │                                │
│                                ▼                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  4. Display order information                            │  │
│  │                                                           │  │
│  │     ┌─────────────────┐  ┌─────────────────┐            │  │
│  │     │  Order Info     │  │  Customer Info  │            │  │
│  │     ├─────────────────┤  ├─────────────────┤            │  │
│  │     │ • Order number  │  │ • Name          │            │  │
│  │     │ • Status        │  │ • Phone         │            │  │
│  │     │ • Platform      │  │ • Address       │            │  │
│  │     │ • Date/Time     │  │ • Instructions  │            │  │
│  │     │ • Type          │  │ • Remarks       │            │  │
│  │     │ • Payment       │  │                 │            │  │
│  │     └─────────────────┘  └─────────────────┘            │  │
│  │                                                           │  │
│  │     ┌──────────────────────────────────────┐            │  │
│  │     │  Order Summary                       │            │  │
│  │     ├──────────────────────────────────────┤            │  │
│  │     │ • Products list with quantities      │            │  │
│  │     │ • Options and side dishes            │            │  │
│  │     │ • Discounts                          │            │  │
│  │     │ • Subtotal, delivery, tip            │            │  │
│  │     │ • Total amount                       │            │  │
│  │     └──────────────────────────────────────┘            │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  USER CLICKS BACK ARROW                                  │  │
│  └────────────────────────────┬─────────────────────────────┘  │
└─────────────────────────────────┼────────────────────────────────┘
                                  │
                                  ▼
                        Back to table.html
```

## 🔐 Authentication Flow Detail

```
┌────────────────────────────────────────────────────────────────┐
│                    auth.js - getAccessToken()                   │
└───────────────────────────────┬────────────────────────────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │ Check localStorage    │
                    │ for 'sitedish_token'  │
                    └───────┬───────────────┘
                            │
            ┌───────────────┴───────────────┐
            │                               │
            ▼ Token exists                  ▼ No token
    ┌───────────────┐                 ┌────────────────┐
    │ Check expiry  │                 │ Request new    │
    │ timestamp     │                 │ token via      │
    └───────┬───────┘                 │ OAuth2         │
            │                         └────────┬───────┘
    ┌───────┴────────┐                         │
    │                │                         │
    ▼ Valid          ▼ Expired                 │
┌─────────┐    ┌────────────────┐             │
│ Return  │    │ Request new    │             │
│ token   │    │ token          │             │
└─────────┘    └────────┬───────┘             │
                        │                     │
                        └──────────┬──────────┘
                                   │
                                   ▼
                    ┌──────────────────────────┐
                    │ POST to OAuth2 endpoint  │
                    │ /oauth/token             │
                    │                          │
                    │ Body:                    │
                    │ grant_type=client_creds  │
                    │ scope=r_pos_external     │
                    │                          │
                    │ Headers:                 │
                    │ Authorization: Basic ... │
                    └──────────┬───────────────┘
                               │
                               ▼
                    ┌──────────────────────────┐
                    │ Receive token response   │
                    │ {                        │
                    │   access_token: "...",   │
                    │   expires_in: 3600       │
                    │ }                        │
                    └──────────┬───────────────┘
                               │
                               ▼
                    ┌──────────────────────────┐
                    │ Store in localStorage:   │
                    │ • access_token           │
                    │ • expiry timestamp       │
                    └──────────┬───────────────┘
                               │
                               ▼
                    ┌──────────────────────────┐
                    │ Return token to caller   │
                    └──────────────────────────┘
```

## 📡 API Request Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    api.js - request()                        │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
            ┌──────────────────────────────┐
            │ 1. Get valid access token    │
            │    await getAccessToken()    │
            └──────────┬───────────────────┘
                       │
                       ▼
            ┌──────────────────────────────┐
            │ 2. Build request             │
            │    • URL: baseUrl + endpoint │
            │    • Headers:                │
            │      - Authorization: Bearer │
            │      - Content-Type: json    │
            └──────────┬───────────────────┘
                       │
                       ▼
            ┌──────────────────────────────┐
            │ 3. Send fetch request        │
            │    to Sitedish API           │
            └──────────┬───────────────────┘
                       │
            ┌──────────┴──────────┐
            │                     │
            ▼ Success             ▼ Error
    ┌──────────────┐      ┌──────────────┐
    │ Parse JSON   │      │ Throw error  │
    │ Return data  │      │ Log to       │
    │              │      │ console      │
    └──────────────┘      └──────────────┘
```

## 🎨 Data Transformation Flow

```
API Response              →    Processing              →    Display
──────────────                 ───────────                  ─────────

{                              formatDate()                 "October 24, 2023"
  orderDate:                   formatTime()                 "11:15 AM"
  "2023-10-24T11:15:00"
}

{                              getPlatformInfo()            🟠 Star icon
  platform:                                                 "Thuisbezorgd"
  "thuisbezorgd"
}

{                              getPaymentBadge()            Green badge
  paymentMethod:                                            "iDEAL"
  "online"
}

{                              formatCurrency()             "€ 18.20"
  totalPrice:
  18.20
}

{                              getOrderStatusBadge()        Yellow badge
  orderStatus: 2                                            "In Preparation"
}
```

---

## 📝 Summary

- **Entry Point:** index.html → table.html
- **Authentication:** Automatic OAuth2 with token caching
- **Data Loading:** Real-time API calls with current month filter
- **Navigation:** Click-based with URL parameters
- **Error Handling:** Console logging with user-friendly messages
- **Refresh:** Manual page reload to fetch latest data

