import { Request } from 'express';
import { User } from '../entities/user.entity';

export interface AuthenticatedRequest extends Request {
  user?: User;
}

export interface JwtPayload {
  userId: string;
  email: string;
  role: string;
}

export interface PaginationOptions {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateUserDto {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface CreateCategoryDto {
  name: string;
  description?: string;
  imageUrl?: string;
}

export interface UpdateCategoryDto {
  name?: string;
  description?: string;
  imageUrl?: string;
  isActive?: boolean;
}

export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  stock: number;
  sku?: string;
  brand?: string;
  imageUrl?: string;
  images?: string[];
  specifications?: Record<string, any>;
  categoryId: string;
  isFeatured?: boolean;
}

export interface UpdateProductDto {
  name?: string;
  description?: string;
  price?: number;
  salePrice?: number;
  stock?: number;
  sku?: string;
  brand?: string;
  imageUrl?: string;
  images?: string[];
  specifications?: Record<string, any>;
  categoryId?: string;
  isActive?: boolean;
  isFeatured?: boolean;
}

export interface ProductFilters {
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  inStock?: boolean;
  isFeatured?: boolean;
  search?: string;
}

export interface CreateOrderDto {
  items: OrderItemDto[];
  shippingAddress: string;
  shippingCity: string;
  shippingPostalCode: string;
  shippingCountry: string;
  notes?: string;
}

export interface OrderItemDto {
  productId: string;
  quantity: number;
}

export interface UpdateOrderStatusDto {
  status?: string;
  paymentStatus?: string;
}
