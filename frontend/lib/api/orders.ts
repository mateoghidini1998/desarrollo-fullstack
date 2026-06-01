import { apiFetch } from './client'
import type { Order, CreateOrderPayload, PaginatedResult } from '@/lib/types'

export async function createOrder(token: string, payload: CreateOrderPayload): Promise<Order> {
  const res = await apiFetch<{ order: Order }>('/orders', {
    method: 'POST',
    token,
    body: JSON.stringify(payload),
    cache: 'no-store',
  })
  return res.order
}

export async function getMyOrders(token: string): Promise<Order[]> {
  const res = await apiFetch<PaginatedResult<Order>>('/orders/my-orders', {
    token,
    cache: 'no-store',
  })
  return res.data
}

export async function getOrderById(token: string, id: string): Promise<Order> {
  const res = await apiFetch<{ order: Order }>(`/orders/${id}`, {
    token,
    cache: 'no-store',
  })
  return res.order
}

export async function cancelOrder(token: string, id: string): Promise<Order> {
  const res = await apiFetch<{ order: Order }>(`/orders/${id}/cancel`, {
    method: 'PATCH',
    token,
    cache: 'no-store',
  })
  return res.order
}
