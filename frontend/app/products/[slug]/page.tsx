import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProductBySlug } from '@/lib/api/products'
import { ApiError } from '@/lib/api/client'
import PriceDisplay from '@/components/products/PriceDisplay'
import AddToCartButton from '@/components/products/AddToCartButton'
import StickyAddToCart from '@/components/products/StickyAddToCart'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import type { Metadata } from 'next'

const ImageGallery = dynamic(() => import('@/components/products/ImageGallery'), {
  loading: () => <Skeleton className="aspect-square w-full rounded-lg" />,
})

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  try {
    const { slug } = await params
    const product = await getProductBySlug(slug)
    return {
      title: product.name,
      description: product.description.slice(0, 160),
      openGraph: {
        images: product.imageUrl ? [product.imageUrl] : [],
      },
    }
  } catch {
    return { title: 'Product Not Found' }
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params

  let product
  try {
    product = await getProductBySlug(slug)
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      notFound()
    }
    throw err
  }

  const allImages = [
    ...(product.imageUrl ? [product.imageUrl] : []),
    ...(product.images ?? []).filter((img) => img !== product.imageUrl),
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back link */}
      <Link
        href="/catalog"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        ← Back to catalog
      </Link>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Image gallery */}
        <div>
          <ImageGallery images={allImages} productName={product.name} />
        </div>

        {/* Product info */}
        <div className="space-y-4">
          {product.brand && (
            <Badge variant="secondary" className="text-xs uppercase tracking-wide">
              {product.brand}
            </Badge>
          )}

          <h1 className="text-3xl font-bold leading-tight">{product.name}</h1>

          <PriceDisplay price={product.price} salePrice={product.salePrice} className="text-2xl" />

          {/* Stock badge */}
          {product.stock > 0 ? (
            <Badge variant="outline" className="text-green-600 border-green-600">
              In Stock ({product.stock} available)
            </Badge>
          ) : (
            <Badge variant="destructive">Out of Stock</Badge>
          )}

          {/* Category */}
          {product.category && (
            <p className="text-sm text-muted-foreground">
              Category:{' '}
              <Link
                href={`/catalog?category=${product.categoryId}`}
                className="text-primary hover:underline"
              >
                {product.category.name}
              </Link>
            </p>
          )}

          {product.sku && (
            <p className="text-sm text-muted-foreground">SKU: {product.sku}</p>
          )}

          {/* Add to cart */}
          <div className="pt-2">
            <AddToCartButton product={product} />
          </div>

          {/* Description */}
          <div className="border-t pt-4">
            <h2 className="mb-2 font-semibold">Description</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
          </div>

          {/* Specifications */}
          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className="border-t pt-4">
              <h2 className="mb-3 font-semibold">Specifications</h2>
              <dl className="space-y-1.5">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="grid grid-cols-2 text-sm">
                    <dt className="text-muted-foreground">{key}</dt>
                    <dd className="font-medium">{String(value)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      <StickyAddToCart product={product} />
    </div>
  )
}
