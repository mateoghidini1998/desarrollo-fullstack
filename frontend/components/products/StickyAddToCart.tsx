'use client'

import { useState, useEffect } from 'react'
import AddToCartButton from './AddToCartButton'
import type { Product } from '@/lib/types'

interface StickyAddToCartProps {
  product: Product
}

export default function StickyAddToCart({ product }: StickyAddToCartProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 bg-background border-t shadow-lg p-3 flex items-center justify-between gap-3 lg:hidden transition-transform duration-200 ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!visible}
    >
      <p className="text-sm font-medium truncate flex-1 min-w-0">{product.name}</p>
      <AddToCartButton product={product} compact />
    </div>
  )
}
