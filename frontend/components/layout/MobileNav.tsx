'use client'

import Link from 'next/link'
import { Zap, Home, BookOpen, User, X, LayoutGrid } from 'lucide-react'
import { Sheet, SheetContent, SheetClose } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'

interface MobileNavProps {
  open: boolean
  onClose: () => void
}

export default function MobileNav({ open, onClose }: MobileNavProps) {
  const { user } = useAuth()

  const navLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/catalog', label: 'Catalog', icon: BookOpen },
    { href: '/account/login', label: 'Account', icon: User },
    ...(user?.role === 'admin' ? [{ href: '/admin', label: 'Admin', icon: LayoutGrid }] : []),
  ]

  return (
    <Sheet open={open} onOpenChange={(o) => { if (!o) onClose() }}>
      <SheetContent side="left" showCloseButton={false} className="w-72 p-0 bg-card border-border/60">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
            <Link href="/" onClick={onClose} className="flex items-center gap-2 group">
              <Zap className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="text-base font-bold tracking-tight font-heading">NexCore</span>
            </Link>
            <SheetClose
              render={
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" aria-label="Close menu" />
              }
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </SheetClose>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col gap-1 p-3 flex-1">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {label}
              </Link>
            ))}
          </nav>

          {/* Brand glow accent at bottom */}
          <div className="h-px mx-4 bg-gradient-to-r from-transparent via-primary/40 to-transparent mb-4" aria-hidden="true" />
        </div>
      </SheetContent>
    </Sheet>
  )
}
