'use client'

import { use, useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/hooks/useAuth'
import { getOrderById, cancelOrder } from '@/lib/api/orders'
import { ApiError } from '@/lib/api/client'
import type { Order } from '@/lib/types'

function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}

const statusVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  pending: 'secondary',
  confirmed: 'default',
  processing: 'default',
  shipped: 'default',
  delivered: 'outline',
  cancelled: 'destructive',
}

interface OrderDetailPageProps {
  params: Promise<{ id: string }>
}

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = use(params)
  const { token } = useAuth()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [cancelling, setCancelling] = useState(false)

  useEffect(() => {
    if (!token) return
    getOrderById(token, id)
      .then(setOrder)
      .catch((err) => {
        setError(err instanceof ApiError ? err.message : 'Failed to load order.')
      })
      .finally(() => setLoading(false))
  }, [token, id])

  async function handleCancel() {
    if (!token || !order) return
    setCancelling(true)
    try {
      const updated = await cancelOrder(token, order.id)
      setOrder(updated)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to cancel order.')
    } finally {
      setCancelling(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-muted-foreground">Loading order…</p>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-sm text-destructive">{error ?? 'Order not found.'}</p>
        <Button variant="outline" className="mt-4" render={<Link href="/account/orders" />}>
          Back to Orders
        </Button>
      </div>
    )
  }

  const canCancel = order.status === 'pending' || order.status === 'confirmed'

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Order #{order.orderNumber}</h1>
          <p className="text-sm text-muted-foreground">
            {new Date(order.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
        <Badge variant={statusVariant[order.status] ?? 'secondary'}>{order.status}</Badge>
      </div>

      {/* Items */}
      <div className="space-y-3 rounded-lg border p-4">
        {order.items.map((item) => (
          <div key={item.id} className="flex gap-3">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded bg-muted">
              {item.product.imageUrl ? (
                <Image
                  src={item.product.imageUrl}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                  N/A
                </div>
              )}
            </div>
            <div className="flex flex-1 items-center justify-between gap-2">
              <div>
                <p className="text-sm font-medium">{item.product.name}</p>
                <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
              </div>
              <span className="text-sm font-medium">{formatPrice(item.totalPrice)}</span>
            </div>
          </div>
        ))}
      </div>

      <Separator className="my-4" />

      {/* Totals */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatPrice(order.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Shipping</span>
          <span>{formatPrice(order.shippingCost)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Tax</span>
          <span>{formatPrice(order.tax)}</span>
        </div>
        <Separator />
        <div className="flex justify-between text-base font-semibold">
          <span>Total</span>
          <span>{formatPrice(order.total)}</span>
        </div>
      </div>

      <Separator className="my-4" />

      {/* Shipping address */}
      <div className="space-y-1 text-sm">
        <p className="font-medium">Shipping Address</p>
        <p className="text-muted-foreground">{order.shippingAddress}</p>
        <p className="text-muted-foreground">
          {order.shippingCity}, {order.shippingPostalCode}
        </p>
        <p className="text-muted-foreground">{order.shippingCountry}</p>
      </div>

      {error && <p className="mt-4 text-sm text-destructive">{error}</p>}

      <div className="mt-6 flex gap-3">
        {canCancel && (
          <Button variant="destructive" onClick={handleCancel} disabled={cancelling}>
            {cancelling ? 'Cancelling…' : 'Cancel Order'}
          </Button>
        )}
        <Button variant="outline" render={<Link href="/account/orders" />}>Back to Orders</Button>
      </div>
    </div>
  )
}
