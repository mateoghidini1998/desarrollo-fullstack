'use client'

import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface OrderConfirmationProps {
  orderId: string
}

export default function OrderConfirmation({ orderId }: OrderConfirmationProps) {
  return (
    <div className="container mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-6 px-4 py-12 text-center">
      <CheckCircle className="h-16 w-16 text-green-500" />

      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Order Placed!</h1>
        <p className="text-muted-foreground">
          Thank you for your purchase. Your order has been received and is being processed.
        </p>
      </div>

      <div className="flex flex-col gap-3 w-full">
        <Button render={<Link href={`/account/orders/${orderId}`} />}>View Order Details</Button>
        <Button variant="outline" render={<Link href="/account/orders" />}>All Orders</Button>
        <Button variant="ghost" render={<Link href="/catalog" />}>Continue Shopping</Button>
      </div>
    </div>
  )
}
