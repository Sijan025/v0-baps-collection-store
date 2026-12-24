import { HeroSection } from "@/components/hero-section"
import { CategoryGrid } from "@/components/category-grid"
import { TrendingSection } from "@/components/trending-section"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getCategories, getProducts, getSettings } from "@/lib/data"

interface HomePageProps {
  searchParams: Promise<{ category?: string }>
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const [{ category: categorySlug }, products, categories, settings] = await Promise.all([
    searchParams,
    getProducts(),
    getCategories(),
    getSettings(),
  ])

  const activeCategory = categories.find((category) => category.slug === categorySlug)
  const visibleProducts = activeCategory
    ? products.filter((product) => product.category === activeCategory.name)
    : products

  return (
    <>
      <HeroSection
        eyebrow={settings.hero_eyebrow}
        title={settings.hero_title}
        subtitle={settings.hero_subtitle}
      />
      <CategoryGrid categories={categories} />
      <TrendingSection
        products={visibleProducts}
        eyebrow={activeCategory ? `Filtered by ${activeCategory.name}` : undefined}
        title={activeCategory ? activeCategory.name : undefined}
        clearHref={activeCategory ? "/" : undefined}
      />

      {/* Editorial Banner */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="relative rounded-2xl overflow-hidden bg-card border border-border p-12 lg:p-20 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
          <div className="relative">
            <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-3">
              {settings.lookbook_eyebrow || "The Edit"}
            </p>
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-foreground text-balance">
              {settings.lookbook_title || "Explore the Lookbook"}
            </h2>
            <p className="text-foreground/60 mt-4 max-w-md mx-auto text-pretty">
              {settings.lookbook_description ||
                "Magazine-style editorial featuring our latest collections. Get inspired and shop the looks."}
            </p>
            <Link
              href="/lookbook"
              className="mt-8 inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-lg text-sm font-semibold tracking-wide hover:bg-[#d81b60] transition-colors"
            >
              View Lookbook
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
