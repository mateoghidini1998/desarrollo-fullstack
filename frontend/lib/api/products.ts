import { apiFetch } from './client'
import type { Product, PaginatedResult, ProductFilters } from '@/lib/types'

export async function getFeatured(): Promise<Product[]> {
  const res = await apiFetch<{ products: Product[] }>('/products/featured', {
    next: { revalidate: 60 },
  })
  return res.products
}

export async function getProductBySlug(slug: string): Promise<Product> {
  const res = await apiFetch<{ product: Product }>(`/products/slug/${encodeURIComponent(slug)}`, {
    cache: 'no-store',
  })
  return res.product
}

export async function getProducts(filters: ProductFilters = {}): Promise<PaginatedResult<Product>> {
  const params = new URLSearchParams()
  if (filters.page) params.set('page', String(filters.page))
  if (filters.limit) params.set('limit', String(filters.limit))
  if (filters.category) params.set('categoryId', filters.category)
  if (filters.search) params.set('search', filters.search)
  if (filters.brand) params.set('brand', filters.brand)
  if (filters.minPrice !== undefined) params.set('minPrice', String(filters.minPrice))
  if (filters.maxPrice !== undefined) params.set('maxPrice', String(filters.maxPrice))
  if (filters.inStock !== undefined) params.set('inStock', String(filters.inStock))
  if (filters.sortBy) params.set('sortBy', filters.sortBy)
  if (filters.sortOrder) params.set('sortOrder', filters.sortOrder)

  const query = params.toString()
  return apiFetch<PaginatedResult<Product>>(`/products${query ? `?${query}` : ''}`, {
    cache: 'no-store',
  })
}

