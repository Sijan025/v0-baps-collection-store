import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, FolderTree, Images, Package, Plus, Settings } from "lucide-react"
import { getCategories, getLookbookItems, getProducts, getSettings } from "@/lib/data"
import { formatPrice } from "@/lib/format"

export default async function AdminOverviewPage() {
  const [products, categories, looks, settings] = await Promise.all([
    getProducts(),
    getCategories(),
    getLookbookItems(),
    getSettings(),
  ])

  const stats = [
    { label: "Products", value: products.length, href: "/admin/products", icon: Package },
    { label: "Categories", value: categories.length, href: "/admin/categories", icon: FolderTree },
    { label: "Lookbook looks", value: looks.length, href: "/admin/lookbook", icon: Images },
  ]

  const prices = products.map((product) => product.price)
  const startingPrice = prices.length > 0 ? Math.min(...prices) : null

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.4em] text-muted-foreground">
            {settings.store_name || "Store"}
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Overview</h1>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground text-pretty">
            Everything here is live on the storefront the moment you save.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            New product
          </Link>
          <Link
            href="/admin/settings"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-foreground transition-colors hover:border-foreground/40"
          >
            <Settings className="h-4 w-4" />
            Store settings
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-primary" />
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
              </div>
              <p className="mt-6 text-4xl font-bold tracking-tight text-foreground">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </Link>
          )
        })}
      </div>

      <section className="rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground">
              Catalog
            </h2>
            {startingPrice !== null && (
              <p className="mt-1 text-xs text-muted-foreground">
                Prices from {formatPrice(startingPrice)}
              </p>
            )}
          </div>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Manage all
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {products.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-muted-foreground">
            No products yet. Add your first piece to populate the storefront.
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {products.slice(0, 6).map((product) => (
              <li key={product.id}>
                <Link
                  href={`/admin/products/${product.id}`}
                  className="flex items-center gap-4 px-6 py-3 transition-colors hover:bg-secondary/50"
                >
                  <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-lg bg-secondary">
                    <Image src={product.image} alt="" fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.category}</p>
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    {formatPrice(product.price)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
