import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1>Page not found</h1>
      <p className="text-muted-foreground">The page you&apos;re looking for doesn&apos;t exist on NexCore.</p>
      <div className="flex gap-3">
        <Button render={<Link href="/" />}>Go Home</Button>
        <Button variant="outline" render={<Link href="/catalog" />}>Browse Catalog</Button>
      </div>
    </div>
  )
}
