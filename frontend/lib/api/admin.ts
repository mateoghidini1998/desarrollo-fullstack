import { apiFetch } from './client'
import type { Product, Category, Order, OrderStatus, PaymentStatus, PaginatedResult } from '@/lib/types'

export interface CreateProductPayload {
  name: string
  slug: string
  description: string
  price: number
  salePrice?: number | null
  stock: number
  sku?: string
  brand?: string
  imageUrl?: string
  categoryId?: string | null
  isFeatured?: boolean
  isActive?: boolean
}

export type UpdateProductPayload = Partial<CreateProductPayload>

export interface CreateCategoryPayload {
  name: string
  slug: string
  description?: string
  imageUrl?: string
  isActive?: boolean
}

export type UpdateCategoryPayload = Partial<CreateCategoryPayload>

export async function adminGetProducts(token: string, page = 1, limit = 100): Promise<PaginatedResult<Product>> {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) })
  return apiFetch<PaginatedResult<Product>>(`/products?${params}`, { token, cache: 'no-store' })
}

export async function adminCreateProduct(token: string, data: CreateProductPayload): Promise<Product> {
  const res = await apiFetch<{ product: Product }>('/products', {
    method: 'POST',
    body: JSON.stringify(data),
    token,
  })
  return res.product
}

export async function adminUpdateProduct(token: string, id: string, data: UpdateProductPayload): Promise<Product> {
  const res = await apiFetch<{ product: Product }>(`/products/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
    token,
  })
  return res.product
}

export async function adminDeleteProduct(token: string, id: string): Promise<void> {
  await apiFetch<unknown>(`/products/${id}`, { method: 'DELETE', token })
}

export async function adminToggleProductActive(token: string, id: string): Promise<Product> {
  const res = await apiFetch<{ product: Product }>(`/products/${id}/toggle-active`, {
    method: 'PATCH',
    token,
  })
  return res.product
}

export async function adminToggleProductFeatured(token: string, id: string): Promise<Product> {
  const res = await apiFetch<{ product: Product }>(`/products/${id}/toggle-featured`, {
    method: 'PATCH',
    token,
  })
  return res.product
}

export async function adminGetCategories(token: string): Promise<Category[]> {
  const res = await apiFetch<{ categories: Category[] }>('/categories?includeInactive=true', {
    token,
    cache: 'no-store',
  })
  return res.categories
}

export async function adminCreateCategory(token: string, data: CreateCategoryPayload): Promise<Category> {
  const res = await apiFetch<{ category: Category }>('/categories', {
    method: 'POST',
    body: JSON.stringify(data),
    token,
  })
  return res.category
}

export async function adminUpdateCategory(
  token: string,
  id: string,
  data: UpdateCategoryPayload,
): Promise<Category> {
  const res = await apiFetch<{ category: Category }>(`/categories/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
    token,
  })
  return res.category
}

export async function adminToggleCategoryActive(token: string, id: string): Promise<Category> {
  const res = await apiFetch<{ category: Category }>(`/categories/${id}/toggle-active`, {
    method: 'PATCH',
    token,
  })
  return res.category
}

export async function adminDeleteCategory(token: string, id: string): Promise<void> {
  await apiFetch<unknown>(`/categories/${id}`, { method: 'DELETE', token })
}

export async function adminGetAllOrders(
  token: string,
  page = 1,
  limit = 50,
): Promise<PaginatedResult<Order>> {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) })
  return apiFetch<PaginatedResult<Order>>(`/admin/orders?${params}`, {
    token,
    cache: 'no-store',
  })
}

export async function adminUpdateOrderStatus(
  token: string,
  id: string,
  data: { status?: OrderStatus; paymentStatus?: PaymentStatus },
): Promise<Order> {
  const res = await apiFetch<{ order: Order }>(`/admin/orders/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify(data),
    token,
  })
  return res.order
}

export async function adminCancelOrder(token: string, id: string): Promise<Order> {
  const res = await apiFetch<{ order: Order }>(`/admin/orders/${id}/cancel`, {
    method: 'PATCH',
    token,
  })
  return res.order
}
