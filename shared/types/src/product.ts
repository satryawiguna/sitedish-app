// Product related types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image?: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFilter {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}
