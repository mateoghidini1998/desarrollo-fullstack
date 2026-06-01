'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useTransition } from 'react'
import { ArrowUpDown } from 'lucide-react'

const SORT_OPTIONS = [
  { label: 'Newest',             sortBy: 'createdAt', sortOrder: 'DESC' },
  { label: 'Price: Low to High', sortBy: 'price',     sortOrder: 'ASC'  },
  { label: 'Price: High to Low', sortBy: 'price',     sortOrder: 'DESC' },
  { label: 'Name: A–Z',          sortBy: 'name',      sortOrder: 'ASC'  },
] as const

function getActiveValue(sortBy?: string, sortOrder?: string) {
  const match = SORT_OPTIONS.find(
    o => o.sortBy === sortBy && o.sortOrder === sortOrder,
  )
  return match ? `${match.sortBy}-${match.sortOrder}` : 'createdAt-DESC'
}

export default function SortSelect() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [, startTransition] = useTransition()

  const current = getActiveValue(
    searchParams.get('sortBy') ?? undefined,
    searchParams.get('sortOrder') ?? undefined,
  )

  function handleChange(value: string) {
    const option = SORT_OPTIONS.find(o => `${o.sortBy}-${o.sortOrder}` === value)
    if (!option) return

    const params = new URLSearchParams(searchParams.toString())
    if (option.sortBy === 'createdAt' && option.sortOrder === 'DESC') {
      params.delete('sortBy')
      params.delete('sortOrder')
    } else {
      params.set('sortBy', option.sortBy)
      params.set('sortOrder', option.sortOrder)
    }
    params.delete('page')
    startTransition(() => router.replace(`${pathname}?${params.toString()}`))
  }

  return (
    <div className="flex items-center gap-2 shrink-0">
      <ArrowUpDown className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
      <select
        value={current}
        onChange={e => handleChange(e.target.value)}
        className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 cursor-pointer"
        aria-label="Sort products"
      >
        {SORT_OPTIONS.map(o => (
          <option key={`${o.sortBy}-${o.sortOrder}`} value={`${o.sortBy}-${o.sortOrder}`}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}
