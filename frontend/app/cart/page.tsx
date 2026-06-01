'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useCart } from '@/hooks/useCart'
import CartItem from '@/components/cart/CartItem'
import CartSummary from '@/components/cart/CartSummary'

export default function CartPage() {
  const { items } = useCart()

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Your Cart</h1>

      {items.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-center">
          <p className="text-lg text-muted-foreground">Your cart is empty.</p>
          <Button render={<Link href="/catalog" />}>Start Shopping</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
          {/* Items list */}
          <div className="divide-y rounded-lg border p-4">
            {items.map((item) => (
              <CartItem key={item.productId} item={item} />
            ))}
          </div>

          {/* Summary */}
          <div className="rounded-lg border p-4">
            <CartSummary />
          </div>
        </div>
      )}
    </div>
  )
}
