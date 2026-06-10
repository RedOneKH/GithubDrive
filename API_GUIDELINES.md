# API Integration Guidelines

This document outlines the standard pattern for onboarding new API endpoints into the Material React dashboard using **TanStack Query** and the custom **Fetch utility**.

## 1. Directory Structure

API-related logic is organized by feature in the `src/api/` directory.

```text
src/
├── api/
│   ├── auth.ts          # Identity & Authentication
│   ├── menu.ts          # UI State (Sidebar)
│   └── products.ts      # Example: New feature API
└── utils/
    └── fetch.ts         # Base fetcher with token injection
```

## 2. The Core Pattern: Service -> Hook -> Component

We use a layered approach to keep components clean and logic reusable.

### Step A: Define the Service (`src/api/feature.ts`)
Create a pure function that uses the `fetcher` utility. Define TypeScript interfaces for requests and responses.

```typescript
import { fetcher } from 'utils/fetch';

export interface Product {
  id: string;
  name: string;
  price: number;
}

// GET request
export const getProducts = async (): Promise<Product[]> => {
  return fetcher('/api/products', { method: 'GET' });
};

// POST request
export const createProduct = async (data: Partial<Product>): Promise<Product> => {
  return fetcher('/api/products', {
    method: 'POST',
    body: JSON.stringify(data)
  });
};
```

### Step B: Create a Custom Hook (Recommended)
While you can use `useQuery` directly in components, creating a custom hook makes the logic easier to maintain.

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getProducts, createProduct } from './products';

export const useGetProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: getProducts
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      // Invalidate and refetch products list after a successful creation
      queryClient.invalidateQueries({ queryKey: ['products'] });
    }
  });
};
```

### Step C: Use in Component
Consume the hooks in your UI components to handle loading, error, and data states.

```tsx
import { useGetProducts, useCreateProduct } from 'api/products';

const ProductList = () => {
  const { data: products, isLoading, error } = useGetProducts();
  const mutation = useCreateProduct();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading products</p>;

  return (
    <div>
      {products?.map(p => <div key={p.id}>{p.name}</div>)}
      <button onClick={() => mutation.mutate({ name: 'New Item', price: 10 })}>
        Add Product
      </button>
    </div>
  );
};
```

## 3. The `fetcher` Utility Features

The `src/utils/fetch.ts` handles common logic automatically:
- **Base URL**: Prepends `import.meta.env.VITE_APP_API_URL`.
- **Authentication**: Automatically injects the `Bearer` token from `localStorage` (`serviceToken`).
- **Content-Type**: Sets `application/json` by default (unless sending `FormData`).
- **Error Handling**: Throws an error if the response is not `ok`, which TanStack Query catches.

## 4. Best Practices

1.  **Query Keys**: Use a consistent naming convention for `queryKey`. For complex queries, use arrays: `['products', productId]`.
2.  **Mocking**: During development, you can use the `mock` pattern seen in `auth.ts` to simulate API responses with `setTimeout`.
3.  **Type Safety**: Always define interfaces for API responses to ensure full TypeScript support in your components.
4.  **Mutations**: Use `onSuccess` or `onSettled` in `useMutation` to handle side effects like cache invalidation or showing notifications.
