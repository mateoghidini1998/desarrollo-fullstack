import Link from 'next/link'
import { Zap, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden flex items-center min-h-[calc(100vh-4rem)]">
      {/* Background layers */}
      <div className="absolute inset-0 hero-glow" aria-hidden="true" />
      <div
        className="absolute inset-0 hero-grid [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_80%,transparent)]"
        aria-hidden="true"
      />

      {/* Subtle bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" aria-hidden="true" />

      <div className="relative container mx-auto px-4 py-24 flex flex-col items-center text-center">
        {/* Badge pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary mb-8 backdrop-blur-sm">
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          Premium PC Components
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight max-w-4xl leading-[1.05]">
          Build what&apos;s{' '}
          <span className="bg-gradient-to-r from-primary via-[oklch(0.65_0.22_258)] to-[oklch(0.70_0.18_200)] bg-clip-text text-transparent">
            next
          </span>
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
          Premium components for builders, gamers, and professionals. Every part. Every build.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <Button
            size="lg"
            className="btn-glow gap-2 min-w-[160px] font-semibold"
            render={<Link href="/catalog" />}
          >
            Shop Now
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="min-w-[180px] border-border hover:border-primary/60 hover:bg-primary/10 font-medium"
            render={<Link href="/catalog" />}
          >
            Browse Categories
          </Button>
        </div>

        {/* Social proof strip */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Free shipping over $99
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Premium brands
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.70_0.18_200)]" aria-hidden="true" />
            Fast delivery
          </span>
        </div>
      </div>
    </section>
  )
}
