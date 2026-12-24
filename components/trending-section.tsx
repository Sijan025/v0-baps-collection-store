import Link from "next/link"
import { X } from "lucide-react"
import type { Product } from "@/lib/types"
import { ProductCard } from "@/components/product-card"

interface TrendingSectionProps {
  products: Product[]
  eyebrow?: string
  title?: string
  clearHref?: string
}

export function TrendingSection({
  products,
  eyebrow = "Curated For You",
  title = "Trending Now",
  clearHref,
}: TrendingSectionProps) {
  return (
    <section id="trending" className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center mb-12">
        <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-3">
          {eyebrow}
        </p>
        <div className="flex flex-col items-center gap-3">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
            {title}
          </h2>
          {clearHref && (
            <Link
              href={clearHref}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-3.5 w-3.5" />
              Show all products
            </Link>
          )}
        </div>
      </div>

      {products.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground py-12">
          No products in this category yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
