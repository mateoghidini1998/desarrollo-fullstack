import { apiFetch } from './client'
import type { Category } from '@/lib/types'

export async function getCategories(): Promise<Category[]> {
  const res = await apiFetch<{ categories: Category[] }>('/categories', {
    next: { revalidate: 60 },
  })
  return res.categories.filter((c) => c.isActive)
}
