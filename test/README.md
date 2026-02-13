# Testing Documentation

## Overview

The Sitedish project uses Jest and React Testing Library for unit and integration testing.

## Test Structure

```
__tests__/
├── unit/          # Unit tests for hooks, utilities, types
├── integration/   # Integration tests for features
└── e2e/          # End-to-end tests (future)
```

## Running Tests

```bash
# Run all tests
pnpm test

# Watch mode (re-run on file changes)
pnpm test:watch

# Coverage report
pnpm test:coverage

# Test specific file
pnpm test useAuth.test.ts

# Test specific pattern
pnpm test --testNamePattern="login"
```

## Writing Tests

### Hook Tests

```typescript
// features/auth/hooks/__tests__/useAuth.test.ts
import { renderHook, act } from "@testing-library/react";
import { useAuth } from "../useAuth";

describe("useAuth", () => {
  it("should initialize with no user", () => {
    const { result } = renderHook(() => useAuth());
    expect(result.current.user).toBeNull();
  });

  it("should login user", async () => {
    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.login("user@example.com", "password");
    });

    expect(result.current.user).toBeDefined();
    expect(result.current.isAuthenticated).toBe(true);
  });
});
```

### Component Tests

```typescript
// features/products/components/__tests__/ProductCard.test.tsx
import { render, screen } from "@testing-library/react";
import { mockProduct } from "@/../test/fixtures/data";
import { ProductCard } from "../ProductCard";

describe("ProductCard", () => {
  it("should render product information", () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
    expect(screen.getByText(`$${mockProduct.price}`)).toBeInTheDocument();
  });

  it("should handle click", () => {
    const handleClick = jest.fn();
    render(<ProductCard product={mockProduct} onClick={handleClick} />);

    screen.getByRole("button").click();
    expect(handleClick).toHaveBeenCalled();
  });
});
```

### Utility Tests

```typescript
// shared/utils/__tests__/string.test.ts
import { capitalize, truncate, slugify } from "../string";

describe("String utilities", () => {
  describe("capitalize", () => {
    it("should capitalize first letter", () => {
      expect(capitalize("hello")).toBe("Hello");
    });

    it("should handle empty string", () => {
      expect(capitalize("")).toBe("");
    });
  });

  describe("truncate", () => {
    it("should truncate string", () => {
      expect(truncate("Hello World", 5)).toBe("Hello...");
    });
  });

  describe("slugify", () => {
    it("should convert to slug", () => {
      expect(slugify("Hello World")).toBe("hello-world");
    });
  });
});
```

## Mocking

### Mock API Calls

```typescript
// Mock axios
jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

mockedAxios.get.mockResolvedValue({
  data: mockProduct,
});
```

### Mock Next.js Router

```typescript
jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "/",
      query: {},
      asPath: "/",
      push: jest.fn(),
    };
  },
}));
```

## Best Practices

1. **Test Behavior, Not Implementation**
   - Focus on what component does, not how it works

2. **Use Descriptive Test Names**

   ```typescript
   // Good
   it("should display error message when form submission fails", () => {});

   // Bad
   it("handles error", () => {});
   ```

3. **Arrange-Act-Assert Pattern**

   ```typescript
   it("should do something", () => {
     // Arrange
     const input = "test";

     // Act
     const result = myFunction(input);

     // Assert
     expect(result).toBe("expected");
   });
   ```

4. **Mock Sparingly**
   - Only mock external dependencies
   - Test real implementations when possible

5. **Test Edge Cases**

   ```typescript
   it("should handle null values", () => {
     expect(myFunction(null)).toThrow();
   });

   it("should handle empty arrays", () => {
     expect(myFunction([])).toEqual([]);
   });
   ```

## Test Coverage Goals

- **Statements**: > 80%
- **Branches**: > 75%
- **Functions**: > 80%
- **Lines**: > 80%

View coverage:

```bash
pnpm test:coverage
```

Check coverage report in `coverage/lcov-report/index.html`

## Debugging Tests

```bash
# Run single test file
pnpm test useAuth.test.ts -- --verbose

# Debug with Node debugger
node --inspect-brk ./node_modules/.bin/jest --runInBand

# Print debug output
import { screen } from "@testing-library/react";
screen.debug();
```

## Common Issues

### Issue: "Cannot find module '@sitedish/...'"

**Solution**: Check jest.config.ts moduleNameMapper

### Issue: "TypeError: Cannot read property 'useRouter' of undefined"

**Solution**: Mock next/router in test file

### Issue: "act() not wrapped async action"

**Solution**: Wrap async operations with act()

```typescript
await act(async () => {
  await asyncFunction();
});
```

## Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
