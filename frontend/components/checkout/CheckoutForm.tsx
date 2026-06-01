'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/hooks/useAuth'
import { useCart } from '@/hooks/useCart'
import { createOrder } from '@/lib/api/orders'
import { ApiError } from '@/lib/api/client'

interface CheckoutFormProps {
  onSuccess: (orderId: string) => void
}

export default function CheckoutForm({ onSuccess }: CheckoutFormProps) {
  const router = useRouter()
  const { token } = useAuth()
  const { items, clearCart } = useCart()

  const [form, setForm] = useState({
    shippingAddress: '',
    shippingCity: '',
    shippingPostalCode: '',
    shippingCountry: '',
    notes: '',
  })
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!token) {
      router.push('/account/login?returnTo=/checkout')
      return
    }
    setError(null)
    setLoading(true)
    try {
      const order = await createOrder(token, {
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        shippingAddress: form.shippingAddress,
        shippingCity: form.shippingCity,
        shippingPostalCode: form.shippingPostalCode,
        shippingCountry: form.shippingCountry,
        notes: form.notes || undefined,
      })
      clearCart()
      onSuccess(order.id)
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-lg font-semibold">Shipping Information</h2>

      <div className="space-y-1">
        <Label htmlFor="shippingAddress">Address</Label>
        <Input
          id="shippingAddress"
          name="shippingAddress"
          required
          autoComplete="street-address"
          value={form.shippingAddress}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label htmlFor="shippingCity">City</Label>
          <Input
            id="shippingCity"
            name="shippingCity"
            required
            autoComplete="address-level2"
            value={form.shippingCity}
            onChange={handleChange}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="shippingPostalCode">Postal code</Label>
          <Input
            id="shippingPostalCode"
            name="shippingPostalCode"
            required
            autoComplete="postal-code"
            value={form.shippingPostalCode}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="shippingCountry">Country</Label>
        <Input
          id="shippingCountry"
          name="shippingCountry"
          required
          autoComplete="country-name"
          value={form.shippingCountry}
          onChange={handleChange}
        />
      </div>

      <div className="space-y-1">
        <Label htmlFor="notes">Order notes (optional)</Label>
        <Input
          id="notes"
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="Delivery instructions, etc."
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button type="submit" className="w-full" size="lg" disabled={loading || items.length === 0}>
        {loading ? 'Placing order…' : 'Place Order'}
      </Button>
    </form>
  )
}
