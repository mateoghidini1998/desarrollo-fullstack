import { useCartStore } from '@/lib/store/cart.store'

export function useCart() {
  const { items, addItem, removeItem, updateQuantity, clearCart } = useCartStore()

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)

  const subtotal = items.reduce((sum, i) => {
    const price = i.salePrice != null ? Number(i.salePrice) : Number(i.price)
    return sum + price * i.quantity
  }, 0)

  return { items, addItem, removeItem, updateQuantity, clearCart, itemCount, subtotal }
}
