import { Suspense } from 'react'
import { getProducts } from '@/lib/api/products'
import { getCategories } from '@/lib/api/categories'
import ProductGrid from '@/components/products/ProductGrid'
import FilterSidebar from '@/components/catalog/FilterSidebar'
import FilterDrawer from '@/components/catalog/FilterDrawer'
import Pagination from '@/components/catalog/Pagination'
import SearchBar from '@/components/catalog/SearchBar'
import SortSelect from '@/components/catalog/SortSelect'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Catalog' }

interface CatalogPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams

  const page      = Number(params.page ?? 1)
  const limit     = 12
  const category  = typeof params.category  === 'string' ? params.category  : undefined
  const search    = typeof params.search    === 'string' ? params.search    : undefined
  const sortBy    = typeof params.sortBy    === 'string' ? params.sortBy    : undefined
  const sortOrder = params.sortOrder === 'ASC' || params.sortOrder === 'DESC' ? params.sortOrder : undefined
  const minPrice  = typeof params.minPrice  === 'string' ? Number(params.minPrice)  : undefined
  const maxPrice  = typeof params.maxPrice  === 'string' ? Number(params.maxPrice)  : undefined
  const inStock   = params.inStock === 'true' ? true : undefined

  const [productsResult, categories] = await Promise.allSettled([
    getProducts({ page, limit, category, search, sortBy, sortOrder, minPrice, maxPrice, inStock }),
    getCategories(),
  ])

  const result = productsResult.status === 'fulfilled'
    ? productsResult.value
    : { data: [], total: 0, page: 1, limit: 12, totalPages: 0 }
  const categoryList = categories.status === 'fulfilled' ? categories.value : []

  const activeFilterCount =
    (category  ? 1 : 0) +
    (minPrice  ? 1 : 0) +
    (maxPrice  ? 1 : 0) +
    (inStock   ? 1 : 0)

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6">Catalog</h1>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-0">
          <Suspense>
            <SearchBar />
          </Suspense>
        </div>
        <Suspense>
          <SortSelect />
        </Suspense>
        <Suspense>
          <FilterDrawer categories={categoryList} activeFilterCount={activeFilterCount} />
        </Suspense>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
        <Suspense>
          <FilterSidebar categories={categoryList} />
        </Suspense>

        <div className="space-y-8">
          <ProductGrid products={result.data} total={result.total} />
          <Suspense>
            <Pagination currentPage={result.page} totalPages={result.totalPages} />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
