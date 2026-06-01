import { Badge } from '@/components/ui/badge'

interface PriceDisplayProps {
  price: number
  salePrice?: number | null
  className?: string
}

function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}

export default function PriceDisplay({ price, salePrice, className }: PriceDisplayProps) {
  const numPrice = Number(price)
  const numSalePrice = salePrice != null ? Number(salePrice) : null
  const isOnSale = numSalePrice !== null && numSalePrice < numPrice

  if (isOnSale) {
    const discountPct = Math.round((1 - numSalePrice! / numPrice) * 100)
    return (
      <div className={`flex items-center gap-2 flex-wrap ${className ?? ''}`}>
        <span className="text-base font-bold text-foreground">{formatPrice(numSalePrice!)}</span>
        <span className="text-xs text-muted-foreground line-through">{formatPrice(numPrice)}</span>
        <span className="inline-flex items-center rounded-md bg-destructive/20 px-1.5 py-0.5 text-[10px] font-bold text-destructive border border-destructive/30">
          -{discountPct}%
        </span>
      </div>
    )
  }

  return <span className={`text-base font-bold text-foreground ${className ?? ''}`}>{formatPrice(numPrice)}</span>
}
