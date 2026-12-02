export interface ProductVariant {
  id: string;
  name: string;
  color: string;
  size?: string;
  price: number;
  stock: number;
  sku: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  subcategory: string;
  rating: number;
  images: string[];
  stock: number;
  variants: ProductVariant[];
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ProductListResponse {
  products: Product[];
  pagination: PaginationInfo;
}
