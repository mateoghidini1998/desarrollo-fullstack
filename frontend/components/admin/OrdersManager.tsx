'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/hooks/useAuth'
import type { Order, OrderStatus, PaymentStatus } from '@/lib/types'
import { adminGetAllOrders, adminUpdateOrderStatus, adminCancelOrder } from '@/lib/api/admin'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(value))
}

const ORDER_STATUSES: OrderStatus[] = [
  'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled',
]
const PAYMENT_STATUSES: PaymentStatus[] = ['pending', 'paid', 'failed', 'refunded']

const orderStatusColor: Record<OrderStatus, string> = {
  pending:    'bg-yellow-50 text-yellow-700 border-yellow-200',
  confirmed:  'bg-blue-50 text-blue-700 border-blue-200',
  processing: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  shipped:    'bg-purple-50 text-purple-700 border-purple-200',
  delivered:  'bg-green-50 text-green-700 border-green-200',
  cancelled:  'bg-red-50 text-red-600 border-red-200',
}

const paymentStatusColor: Record<PaymentStatus, string> = {
  pending:  'bg-yellow-50 text-yellow-700 border-yellow-200',
  paid:     'bg-green-50 text-green-700 border-green-200',
  failed:   'bg-red-50 text-red-600 border-red-200',
  refunded: 'bg-orange-50 text-orange-700 border-orange-200',
}

const PAGE_SIZE = 20

export default function OrdersManager() {
  const { token } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [updating, setUpdating] = useState<string | null>(null)

  const load = useCallback(async (p: number) => {
    if (!token) return
    setLoading(true)
    try {
      const result = await adminGetAllOrders(token, p, PAGE_SIZE)
      setOrders(result.data)
      setTotal(result.total)
    } catch {
      toast.error('Failed to load orders')
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => { load(page) }, [load, page])

  const handleStatusChange = async (order: Order, status: OrderStatus) => {
    if (!token) return
    setUpdating(order.id)
    try {
      const updated = await adminUpdateOrderStatus(token, order.id, { status })
      setOrders(os => os.map(o => o.id === updated.id ? updated : o))
      toast.success(`Order ${order.orderNumber} → ${status}`)
    } catch {
      toast.error('Failed to update status')
    } finally {
      setUpdating(null)
    }
  }

  const handlePaymentStatusChange = async (order: Order, paymentStatus: PaymentStatus) => {
    if (!token) return
    setUpdating(order.id)
    try {
      const updated = await adminUpdateOrderStatus(token, order.id, { paymentStatus })
      setOrders(os => os.map(o => o.id === updated.id ? updated : o))
      toast.success(`Payment → ${paymentStatus}`)
    } catch {
      toast.error('Failed to update payment status')
    } finally {
      setUpdating(null)
    }
  }

  const handleCancel = async (order: Order) => {
    if (!token || !confirm(`Cancel order ${order.orderNumber}?`)) return
    setUpdating(order.id)
    try {
      const updated = await adminCancelOrder(token, order.id)
      setOrders(os => os.map(o => o.id === updated.id ? updated : o))
      toast.success(`Order ${order.orderNumber} cancelled`)
    } catch {
      toast.error('Failed to cancel order')
    } finally {
      setUpdating(null)
    }
  }

  const query = search.trim().toLowerCase()
  const filtered = query
    ? orders.filter(
        o =>
          o.orderNumber.toLowerCase().includes(query) ||
          (o.user?.email ?? '').toLowerCase().includes(query) ||
          (o.user?.firstName ?? '').toLowerCase().includes(query) ||
          (o.user?.lastName ?? '').toLowerCase().includes(query),
      )
    : orders

  const totalPages = Math.ceil(total / PAGE_SIZE)

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading orders…</p>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">
          Orders
          <span className="ml-2 text-sm font-normal text-muted-foreground">({total})</span>
        </h1>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by order # or customer…"
          className="pl-8"
        />
      </div>

      <div className="rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left text-muted-foreground">
                <th className="px-4 py-3 font-medium">Order #</th>
                <th className="px-4 py-3 font-medium hidden sm:table-cell">Date</th>
                <th className="px-4 py-3 font-medium hidden lg:table-cell">Customer</th>
                <th className="px-4 py-3 font-medium">Total</th>
                <th className="px-4 py-3 font-medium">Order Status</th>
                <th className="px-4 py-3 font-medium hidden md:table-cell">Payment</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(order => {
                const isBusy = updating === order.id
                const isCancelled = order.status === 'cancelled'
                return (
                  <tr key={order.id} className={cn('transition-colors', isBusy ? 'opacity-60' : 'hover:bg-muted/20')}>
                    <td className="px-4 py-3 font-mono text-xs font-medium">
                      {order.orderNumber}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell whitespace-nowrap">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        month: 'short', day: 'numeric', year: 'numeric',
                      })}
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      {order.user ? (
                        <div>
                          <p className="font-medium">{order.user.firstName} {order.user.lastName}</p>
                          <p className="text-xs text-muted-foreground">{order.user.email}</p>
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-xs">{order.userId.slice(0, 8)}…</span>
                      )}
                    </td>
                    <td className="px-4 py-3 font-medium whitespace-nowrap">
                      {formatPrice(order.total)}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={order.status}
                        disabled={isBusy || isCancelled}
                        onChange={e => handleStatusChange(order, e.target.value as OrderStatus)}
                        className={cn(
                          'rounded-md border px-2 py-1 text-xs font-medium outline-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 transition-colors',
                          orderStatusColor[order.status],
                        )}
                      >
                        {ORDER_STATUSES.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <select
                        value={order.paymentStatus}
                        disabled={isBusy || isCancelled}
                        onChange={e => handlePaymentStatusChange(order, e.target.value as PaymentStatus)}
                        className={cn(
                          'rounded-md border px-2 py-1 text-xs font-medium outline-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 transition-colors',
                          paymentStatusColor[order.paymentStatus],
                        )}
                      >
                        {PAYMENT_STATUSES.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {!isCancelled && (
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleCancel(order)}
                          disabled={isBusy}
                          aria-label="Cancel order"
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm text-muted-foreground">
                    {query ? `No orders match "${search}".` : 'No orders found.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {!query && totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            Page {page} of {totalPages} — {total} orders
          </span>
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
