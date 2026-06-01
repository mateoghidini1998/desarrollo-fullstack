'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '@/hooks/useCart'

function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}

interface CartSummaryProps {
  onCheckout?: () => void
}

export default function CartSummary({ onCheckout }: CartSummaryProps) {
  const { subtotal } = useCart()
  const qualifiesForFreeShipping = subtotal >= 99

  return (
    <div className="space-y-3">
      <Separator />
      <div className="flex items-center justify-between text-sm font-medium">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <p className="text-xs text-muted-foreground">
        {qualifiesForFreeShipping
          ? '✓ Free shipping applied'
          : `Free shipping on orders over $99`}
      </p>

      <Button
        className="w-full gap-2"
        size="lg"
        render={<Link href="/checkout" />}
        onClick={onCheckout}
      >
        <ShoppingCart className="h-4 w-4" aria-hidden="true" />
        Proceed to Checkout
      </Button>

      <Button variant="outline" className="w-full" render={<Link href="/catalog" />}>
        Continue Shopping
      </Button>
    </div>
  )
}
