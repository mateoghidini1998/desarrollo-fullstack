import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getFeatured } from '@/lib/api/products'
import { getCategories } from '@/lib/api/categories'
import ProductCard from '@/components/products/ProductCard'
import HeroBanner from '@/components/home/HeroBanner'
import CategoryGrid from '@/components/home/CategoryGrid'

export default async function HomePage() {
  const [featured, categories] = await Promise.allSettled([
    getFeatured(),
    getCategories(),
  ])

  const featuredProducts = featured.status === 'fulfilled' ? featured.value : []
  const categoryList = categories.status === 'fulfilled' ? categories.value : []

  return (
    <div>
      <HeroBanner />

      <div className="container mx-auto px-4 py-16 space-y-20">
        {featuredProducts.length > 0 && (
          <section>
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                  Hand-picked
                </p>
                <h2>
                  Featured <span className="text-primary">Products</span>
                </h2>
              </div>
              <Link
                href="/catalog"
                className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors group"
              >
                View all
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {featuredProducts.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {categoryList.length > 0 && (
          <section>
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                  Explore
                </p>
                <h2>
                  Shop by <span className="text-primary">Category</span>
                </h2>
              </div>
              <Link
                href="/catalog"
                className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors group"
              >
                View all
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </div>
            <CategoryGrid categories={categoryList} />
          </section>
        )}
      </div>
    </div>
  )
}
