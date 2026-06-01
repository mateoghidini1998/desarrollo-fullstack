'use client'

import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { FilterContent } from '@/components/catalog/FilterSidebar'
import type { Category } from '@/lib/types'

interface FilterDrawerProps {
  categories: Category[]
  activeFilterCount?: number
}

export default function FilterDrawer({ categories, activeFilterCount = 0 }: FilterDrawerProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="lg:hidden">
      <Button variant="outline" onClick={() => setOpen(true)} className="gap-2">
        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        {activeFilterCount > 0 ? `Filters (${activeFilterCount})` : 'Filters'}
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom" className="h-[80vh] overflow-y-auto">
          <SheetHeader className="pb-4">
            <SheetTitle>Filters</SheetTitle>
          </SheetHeader>
          <FilterContent
            categories={categories}
            onSelect={() => setOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </div>
  )
}
