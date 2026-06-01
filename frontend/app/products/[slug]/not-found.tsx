import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function ProductNotFound() {
  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-bold">Product Not Found</h1>
      <p className="text-muted-foreground">The product you&apos;re looking for doesn&apos;t exist or has been removed.</p>
      <Button render={<Link href="/catalog" />}>Back to Catalog</Button>
    </div>
  )
}
