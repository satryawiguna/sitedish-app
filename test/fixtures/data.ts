// Mock data fixtures for testing

export const mockUser = {
  id: "user-1",
  email: "test@example.com",
  name: "Test User",
  role: "user" as const,
  createdAt: new Date("2024-01-01").toISOString(),
  updatedAt: new Date("2024-01-01").toISOString(),
};

export const mockAdmin = {
  id: "admin-1",
  email: "admin@example.com",
  name: "Admin User",
  role: "admin" as const,
  createdAt: new Date("2024-01-01").toISOString(),
  updatedAt: new Date("2024-01-01").toISOString(),
};

export const mockProduct = {
  id: "product-1",
  name: "Test Product",
  description: "A test product",
  price: 99.99,
  quantity: 10,
  category: "electronics",
  createdAt: new Date("2024-01-01").toISOString(),
  updatedAt: new Date("2024-01-01").toISOString(),
};

export const mockOrder = {
  id: "order-1",
  userId: "user-1",
  totalPrice: 99.99,
  status: "pending" as const,
  items: [
    {
      id: "item-1",
      productId: "product-1",
      quantity: 1,
      price: 99.99,
    },
  ],
  createdAt: new Date("2024-01-01").toISOString(),
  updatedAt: new Date("2024-01-01").toISOString(),
};
