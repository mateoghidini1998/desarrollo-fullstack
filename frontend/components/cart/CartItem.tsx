'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import type { CartItem as CartItemType } from '@/lib/types'

function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}

export default function CartItem({ item }: { item: CartItemType }) {
  const { removeItem, updateQuantity } = useCart()
  const effectivePrice = item.salePrice != null ? Number(item.salePrice) : Number(item.price)
  const lineTotal = effectivePrice * item.quantity

  return (
    <div className="flex gap-3 py-3">
      {/* Thumbnail */}
      <Link href={`/products/${item.slug}`} className="flex-shrink-0">
        <div className="relative h-20 w-20 overflow-hidden rounded bg-muted">
          {item.imageUrl ? (
            <Image src={item.imageUrl} alt={item.name} fill className="object-cover" sizes="64px" />
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
              No image
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1">
        <Link href={`/products/${item.slug}`} className="line-clamp-2 text-sm font-medium hover:underline">
          {item.name}
        </Link>

        <div className="flex items-center gap-1 text-sm">
          {item.salePrice != null ? (
            <>
              <span className="font-medium text-destructive">{formatPrice(Number(item.salePrice))}</span>
              <span className="text-muted-foreground line-through text-xs">{formatPrice(Number(item.price))}</span>
            </>
          ) : (
            <span className="font-medium">{formatPrice(Number(item.price))}</span>
          )}
        </div>

        {/* Quantity controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center rounded border">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              disabled={item.quantity <= 1}
              aria-label="Decrease"
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-7 text-center text-xs">{item.quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              disabled={item.quantity >= item.stock}
              aria-label="Increase"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{formatPrice(lineTotal)}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-destructive transition-colors"
              onClick={() => removeItem(item.productId)}
              aria-label="Remove item"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
