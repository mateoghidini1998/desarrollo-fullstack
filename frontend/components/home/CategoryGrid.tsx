import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Category } from '@/lib/types'

interface CategoryGridProps {
  categories: Category[]
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  const allItems = [
    { id: 'all', name: 'All Products', href: '/catalog' },
    ...categories.map((c) => ({ id: c.id, name: c.name, href: `/catalog?category=${c.id}` })),
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {allItems.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className="group flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-200 card-glow hover:bg-accent"
        >
          <span className="text-sm font-medium text-foreground">{item.name}</span>
          <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-200 shrink-0" aria-hidden="true" />
        </Link>
      ))}
    </div>
  )
}
