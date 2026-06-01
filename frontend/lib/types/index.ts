export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  imageUrl: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  salePrice: number | null
  stock: number
  sku: string | null
  brand: string | null
  imageUrl: string | null
  images: string[]
  specifications: Record<string, string | number> | null
  isActive: boolean
  isFeatured: boolean
  categoryId: string | null
  category: Category | null
  createdAt: string
  updatedAt: string
}

export interface PaginatedResult<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  address: string | null
  role: 'customer' | 'admin'
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  token: string
  user: User
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'

export interface OrderItem {
  id: string
  productId: string
  product: Product
  quantity: number
  unitPrice: number
  totalPrice: number
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  user?: Pick<User, 'firstName' | 'lastName' | 'email'>
  items: OrderItem[]
  status: OrderStatus
  paymentStatus: PaymentStatus
  subtotal: number
  shippingCost: number
  tax: number
  total: number
  shippingAddress: string
  shippingCity: string
  shippingPostalCode: string
  shippingCountry: string
  notes: string | null
  createdAt: string
  updatedAt: string
}

export interface CreateOrderPayload {
  items: Array<{ productId: string; quantity: number }>
  shippingAddress: string
  shippingCity: string
  shippingPostalCode: string
  shippingCountry: string
  notes?: string
}

export interface CartItem {
  productId: string
  name: string
  slug: string
  imageUrl: string | null
  price: number
  salePrice: number | null
  quantity: number
  stock: number
}

export interface CartStore {
  items: CartItem[]
  addItem: (product: Product, quantity: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  itemCount: number
  subtotal: number
}

export interface AuthStore {
  token: string | null
  user: User | null
  setAuth: (token: string, user: User) => void
  clearAuth: () => void
  isAuthenticated: boolean
}

export interface ProductFilters {
  page?: number
  limit?: number
  category?: string
  search?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  sortBy?: string
  sortOrder?: 'ASC' | 'DESC'
}
