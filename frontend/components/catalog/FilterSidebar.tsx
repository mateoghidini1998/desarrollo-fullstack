'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useTransition, useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import type { Category } from '@/lib/types'

interface FilterContentProps {
  categories: Category[]
  onSelect?: () => void
}

export function FilterContent({ categories, onSelect }: FilterContentProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [, startTransition] = useTransition()

  const activeCategory = searchParams.get('category')
  const activeInStock = searchParams.get('inStock') === 'true'

  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') ?? '')
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') ?? '')

  // Keep local inputs in sync when URL changes externally (e.g. "Clear all")
  useEffect(() => {
    setMinPrice(searchParams.get('minPrice') ?? '')
    setMaxPrice(searchParams.get('maxPrice') ?? '')
  }, [searchParams])

  function setParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    params.delete('page')
    startTransition(() => router.replace(`${pathname}?${params.toString()}`))
    onSelect?.()
  }

  function applyPriceRange() {
    const params = new URLSearchParams(searchParams.toString())
    const min = parseFloat(minPrice)
    const max = parseFloat(maxPrice)
    if (!isNaN(min) && min > 0) {
      params.set('minPrice', String(min))
    } else {
      params.delete('minPrice')
    }
    if (!isNaN(max) && max > 0) {
      params.set('maxPrice', String(max))
    } else {
      params.delete('maxPrice')
    }
    params.delete('page')
    startTransition(() => router.replace(`${pathname}?${params.toString()}`))
  }

  function clearAll() {
    setMinPrice('')
    setMaxPrice('')
    startTransition(() => router.replace(pathname))
    onSelect?.()
  }

  const hasFilters = searchParams.toString().length > 0

  return (
    <div className="space-y-6" aria-label="Product filters">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Filters</p>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearAll}>
            Clear all
          </Button>
        )}
      </div>

      <Separator />

      {/* Category */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Category</Label>
        <div className="space-y-1">
          <button
            onClick={() => setParam('category', null)}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent hover:text-foreground ${!activeCategory ? 'bg-accent text-foreground font-medium' : 'text-muted-foreground'}`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setParam('category', cat.id)}
              className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent hover:text-foreground ${activeCategory === cat.id ? 'bg-accent text-foreground font-medium' : 'text-muted-foreground'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price range */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Price Range</Label>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            min="0"
            placeholder="Min"
            value={minPrice}
            onChange={e => setMinPrice(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && applyPriceRange()}
            className="w-full"
          />
          <span className="text-muted-foreground text-sm shrink-0">–</span>
          <Input
            type="number"
            min="0"
            placeholder="Max"
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && applyPriceRange()}
            className="w-full"
          />
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          onClick={applyPriceRange}
        >
          Apply
        </Button>
      </div>

      <Separator />

      {/* In Stock */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Availability</Label>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={activeInStock}
            onChange={e => setParam('inStock', e.target.checked ? 'true' : null)}
            className="h-4 w-4 rounded accent-primary"
          />
          <span className="text-sm text-muted-foreground">In Stock only</span>
        </label>
      </div>
    </div>
  )
}

interface FilterSidebarProps {
  categories: Category[]
}

export default function FilterSidebar({ categories }: FilterSidebarProps) {
  return (
    <aside className="hidden lg:block" aria-label="Product filters">
      <FilterContent categories={categories} />
    </aside>
  )
}
