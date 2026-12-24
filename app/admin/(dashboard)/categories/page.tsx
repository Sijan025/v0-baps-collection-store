import Image from "next/image"
import { CategoryForm } from "@/components/admin/category-form"
import { DeleteForm } from "@/components/admin/delete-form"
import { deleteCategory } from "@/app/admin/actions"
import { getCategories } from "@/lib/data"

interface AdminCategoriesPageProps {
  searchParams: Promise<{ saved?: string; deleted?: string }>
}

export default async function AdminCategoriesPage({ searchParams }: AdminCategoriesPageProps) {
  const [{ saved, deleted }, categories] = await Promise.all([searchParams, getCategories()])

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Categories</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Categories power the home page grid, footer links, and storefront filters.
        </p>
      </div>

      {(saved || deleted) && (
        <p
          role="status"
          className="rounded-lg border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-foreground"
        >
          {saved ? "Category saved." : "Category deleted."}
        </p>
      )}

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest text-foreground">
          Add category
        </h2>
        <CategoryForm />
      </section>

      {categories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
          <p className="text-sm text-muted-foreground">No categories yet.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {categories.map((category) => (
            <li key={category.id} className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-border pb-4">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-secondary">
                    <Image src={category.image} alt="" fill className="object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{category.name}</p>
                    <p className="text-xs text-muted-foreground">/?category={category.slug}</p>
                  </div>
                </div>
                <DeleteForm
                  action={deleteCategory}
                  id={category.id}
                  label={`Delete ${category.name}`}
                  confirmMessage={`Delete the "${category.name}" category? Products keep their category label, but the tile disappears.`}
                />
              </div>
              <CategoryForm category={category} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
