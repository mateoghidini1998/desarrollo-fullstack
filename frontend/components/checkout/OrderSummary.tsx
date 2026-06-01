'use client'

import { Separator } from '@/components/ui/separator'
import { useCart } from '@/hooks/useCart'

function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}

export default function OrderSummary() {
  const { items, subtotal } = useCart()

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Order Summary</h2>

      <div className="space-y-2">
        {items.map((item) => {
          const effectivePrice = item.salePrice ?? item.price
          return (
            <div key={item.productId} className="flex items-start justify-between gap-2 text-sm">
              <span className="flex-1 line-clamp-2 text-muted-foreground">
                {item.name} &times; {item.quantity}
              </span>
              <span className="shrink-0 font-medium">
                {formatPrice(effectivePrice * item.quantity)}
              </span>
            </div>
          )
        })}
      </div>

      <Separator />

      <div className="flex items-center justify-between font-semibold">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Shipping</span>
        <span>Calculated at confirmation</span>
      </div>

      <Separator />

      <div className="flex items-center justify-between text-lg font-bold">
        <span>Total</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
    </div>
  )
}
