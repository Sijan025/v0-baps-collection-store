import Image from "next/image"
import Link from "next/link"
import { Pencil, Plus } from "lucide-react"
import { DeleteForm } from "@/components/admin/delete-form"
import { deleteProduct } from "@/app/admin/actions"
import { getProducts } from "@/lib/data"
import { formatPrice } from "@/lib/format"

interface AdminProductsPageProps {
  searchParams: Promise<{ saved?: string; deleted?: string }>
}

export default async function AdminProductsPage({ searchParams }: AdminProductsPageProps) {
  const [{ saved, deleted }, products] = await Promise.all([searchParams, getProducts()])

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Products</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {products.length} {products.length === 1 ? "piece" : "pieces"} in the catalog.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          New product
        </Link>
      </div>

      {(saved || deleted) && (
        <p
          role="status"
          className="rounded-lg border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-foreground"
        >
          {saved ? "Product saved." : "Product deleted."}
        </p>
      )}

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
          <p className="text-sm text-muted-foreground">
            No products yet. Create your first product to get started.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {products.map((product) => (
            <li
              key={product.id}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4"
            >
              <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-secondary">
                <Image src={product.image} alt={product.name} fill className="object-cover" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{product.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {product.category} · {product.sizes.length} sizes · {product.colors.length} colors
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {formatPrice(product.price)}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/admin/products/${product.id}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
                  aria-label={`Edit ${product.name}`}
                  title="Edit"
                >
                  <Pencil className="h-4 w-4" />
                </Link>
                <DeleteForm
                  action={deleteProduct}
                  id={product.id}
                  label={`Delete ${product.name}`}
                  confirmMessage={`Delete "${product.name}"? This cannot be undone.`}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
