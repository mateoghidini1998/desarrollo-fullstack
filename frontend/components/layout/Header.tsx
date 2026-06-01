'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Zap, User, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CartDrawer from '@/components/cart/CartDrawer'
import MobileNav from '@/components/layout/MobileNav'
import { useAuth } from '@/hooks/useAuth'

export default function Header() {
  const { isAuthenticated, user, clearAuth } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          {/* Left: hamburger + logo */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-muted-foreground hover:text-foreground"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>

            <Link href="/" className="flex items-center gap-2 group">
              <Zap className="h-5 w-5 text-primary group-hover:drop-shadow-[0_0_8px_oklch(0.55_0.25_258/0.8)] transition-all duration-200" aria-hidden="true" />
              <span className="text-base font-bold tracking-tight font-heading">NexCore</span>
            </Link>
          </div>

          {/* Center nav — desktop */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/catalog"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              Catalog
            </Link>
            {user?.role === 'admin' && (
              <Link
                href="/admin"
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              >
                Admin
              </Link>
            )}
          </nav>

          {/* Right: cart + auth */}
          <div className="flex items-center gap-1">
            <CartDrawer />

            {isAuthenticated ? (
              <div className="flex items-center gap-1">
                <Link
                  href="/account/orders"
                  className="hidden md:block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                >
                  {user?.firstName}
                </Link>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground" onClick={clearAuth}>
                  Log out
                </Button>
              </div>
            ) : (
              <Link href="/account/login">
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" aria-label="Sign in">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
