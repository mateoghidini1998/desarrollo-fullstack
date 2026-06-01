'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthStore, User } from '@/lib/types'
import { useCartStore } from './cart.store'

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      setAuth(token: string, user: User) {
        set({ token, user, isAuthenticated: true })
        useCartStore.getState().clearCart()
        if (typeof document !== 'undefined') {
          document.cookie = 'pc-auth-present=1; path=/; SameSite=Lax'
        }
      },
      clearAuth() {
        set({ token: null, user: null, isAuthenticated: false })
        useCartStore.getState().clearCart()
        if (typeof document !== 'undefined') {
          document.cookie = 'pc-auth-present=; path=/; max-age=0'
        }
      },
    }),
    { name: 'pc-auth' },
  ),
)
