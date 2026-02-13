// Application routes
export const ROUTES = {
  // Public routes
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",

  // Protected routes
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
  SETTINGS: "/settings",

  // Product routes
  PRODUCTS: "/products",
  PRODUCT_DETAIL: (id: string) => `/products/${id}`,

  // Order routes
  ORDERS: "/orders",
  ORDER_DETAIL: (id: string) => `/orders/${id}`,

  // Admin routes
  ADMIN: {
    DASHBOARD: "/admin/dashboard",
    USERS: "/admin/users",
    PRODUCTS: "/admin/products",
    ORDERS: "/admin/orders",
    ANALYTICS: "/admin/analytics",
    SETTINGS: "/admin/settings",
  },
} as const;

// Route groups (for Next.js App Router)
export const ROUTE_GROUPS = {
  AUTH: "(auth)",
  PUBLIC: "(public)",
  DASHBOARD: "(dashboard)",
  ADMIN: "(admin)",
} as const;
