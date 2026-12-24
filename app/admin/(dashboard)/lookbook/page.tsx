import Image from "next/image"
import { DeleteForm } from "@/components/admin/delete-form"
import { LookbookForm } from "@/components/admin/lookbook-form"
import { deleteLookbookItem } from "@/app/admin/actions"
import { getLookbookItems, getProducts } from "@/lib/data"

interface AdminLookbookPageProps {
  searchParams: Promise<{ saved?: string; deleted?: string }>
}

export default async function AdminLookbookPage({ searchParams }: AdminLookbookPageProps) {
  const [{ saved, deleted }, items, products] = await Promise.all([
    searchParams,
    getLookbookItems(),
    getProducts(),
  ])

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Lookbook</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Editorial looks shown on the lookbook page. Looks appear in sort order.
        </p>
      </div>

      {(saved || deleted) && (
        <p
          role="status"
          className="rounded-lg border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-foreground"
        >
          {saved ? "Look saved." : "Look deleted."}
        </p>
      )}

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest text-foreground">
          Add look
        </h2>
        {products.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Add at least one product before creating a look.
          </p>
        ) : (
          <LookbookForm products={products} />
        )}
      </section>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
          <p className="text-sm text-muted-foreground">No looks yet.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {items.map((item) => (
            <li key={item.id} className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 flex items-start justify-between gap-4 border-b border-border pb-4">
                <div className="flex items-center gap-4">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-secondary">
                    <Image src={item.image} alt="" fill className="object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.productIds.length} {item.productIds.length === 1 ? "product" : "products"} · sort {item.sortOrder}
                    </p>
                  </div>
                </div>
                <DeleteForm
                  action={deleteLookbookItem}
                  id={item.id}
                  label={`Delete ${item.title}`}
                  confirmMessage={`Delete the "${item.title}" look? This cannot be undone.`}
                />
              </div>
              <LookbookForm products={products} item={item} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
