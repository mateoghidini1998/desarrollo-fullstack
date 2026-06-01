'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Minus, Plus, ShoppingCart } from 'lucide-react'
import { toast } from 'sonner'
import { useCart } from '@/hooks/useCart'
import type { Product } from '@/lib/types'

interface AddToCartButtonProps {
  product: Product
  compact?: boolean
}

export default function AddToCartButton({ product, compact = false }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()
  const isOutOfStock = product.stock === 0

  function handleAddToCart() {
    addItem(product, compact ? 1 : quantity)
    toast.success(`${product.name} added to cart`, { description: `Qty: ${compact ? 1 : quantity}` })
  }

  if (compact) {
    return (
      <Button
        size="icon"
        variant="secondary"
        onClick={(e) => { e.preventDefault(); handleAddToCart() }}
        disabled={isOutOfStock}
        aria-label={`Add ${product.name} to cart`}
        className="h-8 w-8 shrink-0"
      >
        <ShoppingCart className="h-4 w-4" />
      </Button>
    )
  }

  if (isOutOfStock) {
    return (
      <Button disabled size="lg" className="w-full">
        Out of Stock
      </Button>
    )
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="flex items-center rounded-md border">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="w-10 text-center text-sm font-medium" aria-live="polite">
          {quantity}
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
          disabled={quantity >= product.stock}
          aria-label="Increase quantity"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <Button size="lg" onClick={handleAddToCart} className="flex-1 gap-2">
        <ShoppingCart className="h-5 w-5" />
        Add to Cart
      </Button>
    </div>
  )
}
