import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import PriceDisplay from './PriceDisplay'
import AddToCartButton from './AddToCartButton'
import type { Product } from '@/lib/types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.stock === 0

  return (
    <div className="group rounded-xl border border-border bg-card transition-all duration-200 card-glow overflow-hidden">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-muted">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground text-sm">
              No image
            </div>
          )}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px] flex items-center justify-center">
              <Badge variant="secondary" className="text-xs font-semibold">Out of Stock</Badge>
            </div>
          )}
        </div>

        <div className="p-3 space-y-1.5">
          {product.brand && (
            <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-primary/80">
              {product.brand}
            </span>
          )}
          <p className="line-clamp-2 text-sm font-medium leading-snug text-foreground">{product.name}</p>
          <PriceDisplay price={product.price} salePrice={product.salePrice} />
        </div>
      </Link>

      <div className="px-3 pb-3">
        <AddToCartButton product={product} compact />
      </div>
    </div>
  )
}
