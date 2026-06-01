'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/hooks/useCart'
import CheckoutForm from '@/components/checkout/CheckoutForm'
import OrderSummary from '@/components/checkout/OrderSummary'
import OrderConfirmation from '@/components/checkout/OrderConfirmation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function CheckoutPage() {
  const { items } = useCart()
  const router = useRouter()
  const [completedOrderId, setCompletedOrderId] = useState<string | null>(null)

  if (completedOrderId) {
    return <OrderConfirmation orderId={completedOrderId} />
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto flex min-h-[40vh] flex-col items-center justify-center gap-4 px-4 py-12 text-center">
        <p className="text-lg text-muted-foreground">Your cart is empty.</p>
        <Button render={<Link href="/catalog" />}>Start Shopping</Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Checkout</h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <CheckoutForm onSuccess={(id) => setCompletedOrderId(id)} />
        <div className="rounded-lg border p-4">
          <OrderSummary />
        </div>
      </div>
    </div>
  )
}
