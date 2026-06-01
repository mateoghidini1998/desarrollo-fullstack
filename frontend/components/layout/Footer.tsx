import Link from 'next/link'
import { Zap } from 'lucide-react'

const shopLinks = [
  { href: '/catalog', label: 'Catalog' },
  { href: '/catalog?featured=true', label: 'Featured' },
  { href: '/catalog?sale=true', label: 'Deals' },
]

const accountLinks = [
  { href: '/account/login', label: 'Login' },
  { href: '/account/register', label: 'Register' },
  { href: '/account/orders', label: 'Orders' },
  { href: '/account/profile', label: 'Profile' },
]

const supportLinks = [
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/returns', label: 'Returns' },
]

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">{title}</p>
      <ul className="flex flex-col gap-2.5">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 w-fit group">
              <Zap className="h-5 w-5 text-primary group-hover:drop-shadow-[0_0_8px_oklch(0.55_0.25_258/0.8)] transition-all duration-200" aria-hidden="true" />
              <span className="text-base font-bold tracking-tight font-heading">NexCore</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[200px]">
              Build what&apos;s next. Premium PC components for every builder.
            </p>
            <p className="text-xs text-muted-foreground/60 mt-auto">
              &copy; {new Date().getFullYear()} NexCore. All rights reserved.
            </p>
          </div>

          <FooterColumn title="Shop" links={shopLinks} />
          <FooterColumn title="Account" links={accountLinks} />
          <FooterColumn title="Support" links={supportLinks} />
        </div>
      </div>
    </footer>
  )
}
