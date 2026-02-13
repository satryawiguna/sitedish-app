# ARCHITECTURE.md - Sitedish Clean Architecture Guide

## Overview

This document describes the clean architecture principles used in the Sitedish monorepo.

## Core Principles

### 1. Separation of Concerns

- **Presentation Layer**: React components and UI logic
- **Business Logic Layer**: Features, custom hooks, state management
- **Data Layer**: API clients, data fetching, caching
- **Domain Layer**: Types, constants, validation rules

### 2. Feature-Based Organization

Instead of organizing by type (containers, pages, components), we organize by feature/domain:

```
features/
├── auth/
│   ├── api/           # Auth API calls
│   ├── hooks/         # useLogin, useLogout, useAuth
│   ├── store/         # Zustand auth store
│   ├── components/    # LoginForm, RegisterForm
│   └── index.ts       # Barrel export
├── products/
│   ├── api/
│   ├── hooks/
│   ├── components/
│   └── index.ts
└── orders/
    ├── api/
    ├── hooks/
    ├── components/
    └── index.ts
```

**Benefits:**

- Logical code grouping by domain
- Easy to find related code
- Simple to remove/replace features
- Better for team organization
- Scales well as codebase grows

### 3. Dependency Direction

Dependencies flow inward toward the core:

```
UI Components
    ↓
Custom Hooks / Features
    ↓
Business Logic / State
    ↓
API Client / Data
    ↓
Types & Constants
```

**Rules:**

- Shared packages depend on nothing
- Features depend only on shared + core lib
- Components depend only on features
- Never import from higher layers to lower

### 4. Type Safety

- All functions have explicit return types
- No `any` types
- Shared type definitions
- Strict TypeScript configuration

## Directory Breakdown

### `/apps`

**Purpose**: Standalone Next.js applications

- **apps/restaurant-one**: Customer-facing application
  - Main product interface
  - Public pages
  - Order management
  - Profile management

- **apps/restaurant-two**: Admin dashboard
  - User management
  - Content management
  - Analytics
  - Settings

### `/packages`

**Purpose**: Development tools and shared configurations

- **eslint-config**: ESLint rules for all packages
- **typescript-config**: TypeScript configuration templates

### `/shared`

**Purpose**: Reusable domain logic and utilities

- **types**: Global TypeScript definitions
  - Domain models
  - API contracts
  - UI component props
- **hooks**: Custom React hooks
  - useDebounce
  - useLocalStorage
  - useAsync
  - Business logic hooks
- **constants**: Application-wide constants
  - API endpoints
  - Routes
  - Enums
  - Configuration values
- **utils**: Utility functions
  - String manipulation
  - Date formatting
  - Validation
  - Array/Object helpers

### `/test`

**Purpose**: Testing infrastructure and fixtures

## API Organization Pattern

Each feature with backend integration follows this structure:

```typescript
// features/products/api/index.ts
import axios from "axios";
import { API_ENDPOINTS } from "@sitedish/shared-constants";
import type { Product, ProductFilter } from "@sitedish/shared-types";

export const productAPI = {
  list: (filter?: ProductFilter) =>
    axios.get<Product[]>(API_ENDPOINTS.PRODUCTS.LIST, { params: filter }),

  get: (id: string) =>
    axios.get<Product>(API_ENDPOINTS.PRODUCTS.GET(id)),

  create: (data: Partial<Product>) =>
    axios.post<Product>(API_ENDPOINTS.PRODUCTS.CREATE, data),

  update: (id: string, data: Partial<Product>) =>
    axios.put<Product>(API_ENDPOINTS.PRODUCTS.UPDATE(id), data),

  delete: (id: string) =>
    axios.delete(API_ENDPOINTS.PRODUCTS.DELETE(id)),
};

// features/products/hooks/useProducts.ts
import { useState, useEffect } from "react";
import { productAPI } from "../api";
import type { Product, ProductFilter } from "@sitedish/shared-types";

export function useProducts(filter?: ProductFilter) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    productAPI.list(filter)
      .then(res => setProducts(res.data))
      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, [filter]);

  return { products, loading, error };
}

// features/products/components/ProductList.tsx
import { useProducts } from "../hooks/useProducts";

export function ProductList() {
  const { products, loading } = useProducts();

  return (
    <div>
      {loading ? <p>Loading...</p> : (
        products.map(p => <ProductCard key={p.id} product={p} />)
      )}
    </div>
  );
}
```

## Form Handling Pattern (Formik + Yup)

```typescript
// features/auth/components/LoginForm.tsx
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useAuth } from "../hooks/useAuth";

const loginSchema = Yup.object().shape({
  email: Yup.string().email().required("Email is required"),
  password: Yup.string().min(8).required("Password is required"),
});

export function LoginForm() {
  const { login } = useAuth();

  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      validationSchema={loginSchema}
      onSubmit={async (values) => {
        await login(values.email, values.password);
      }}
    >
      <Form>
        <Field name="email" type="email" />
        <ErrorMessage name="email" />

        <Field name="password" type="password" />
        <ErrorMessage name="password" />

        <button type="submit">Login</button>
      </Form>
    </Formik>
  );
}
```

## Styling Strategy

- **Tailwind CSS**: Utility classes for rapid development
- **Material UI**: Pre-built component library for common patterns
- **Global styles**: In `styles/globals.css`
- **Component styles**: Inline Tailwind classes

## State Management

### Local Component State

- React `useState` for simple local state

### Feature State

- Zustand stores for feature-level state
- Minimal, focused stores per feature

```typescript
// features/cart/store/cartStore.ts
import { create } from "zustand";
import type { Order } from "@sitedish/shared-types";

interface CartStore {
  items: Order[];
  addItem: (item: Order) => void;
  removeItem: (id: string) => void;
  clear: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  clear: () => set({ items: [] }),
}));
```

### Global Authentication State

- Auth context or Zustand store
- Synchronized with API

## Code Quality Standards

### ESLint Rules

- No unused variables (except those prefixed with `_`)
- No `console.log` in production
- TypeScript strict mode
- React hooks dependencies

### Type Naming Conventions

- `Interface` for object shapes
- `Type` for unions and complex types
- `Props` suffix for component prop types
- Avoid `Any` type

### File Naming

- Components: PascalCase (Button.tsx)
- Hooks: camelCase with `use` prefix (useAuth.ts)
- Utilities: camelCase (formatDate.ts)
- Types: PascalCase (User.ts)

## Performance Considerations

1. **Code Splitting**: Leverage Next.js auto code splitting
2. **Image Optimization**: Use Next.js Image component
3. **Component Memoization**: Use React.memo for expensive renders
4. **API Caching**: Implement proper cache headers
5. **Bundle Analysis**: Monitor bundle size with Turbo

## Testing Strategy

```typescript
// features/auth/__tests__/useAuth.test.ts
import { renderHook, act } from "@testing-library/react";
import { useAuth } from "../hooks/useAuth";

describe("useAuth", () => {
  it("should login user", async () => {
    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.login("user@example.com", "password");
    });

    expect(result.current.user).toBeDefined();
  });
});
```

## Migration Guide

If you're adding a new feature:

1. Create feature folder in `src/features`
2. Create API module in `api` subfolder
3. Create custom hooks in `hooks` subfolder
4. Add shared types to `shared/types`
5. Create UI components in `components` subfolder
6. Add constants to `shared/constants` if needed
7. Write and pass tests

## References

- [Clean Architecture - Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/)
- [Formik Documentation](https://formik.org/)
