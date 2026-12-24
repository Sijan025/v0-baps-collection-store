import { ProductForm } from "@/components/admin/product-form"
import { getCategories } from "@/lib/data"

export default async function NewProductPage() {
  const categories = await getCategories()

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">New product</h1>
      <ProductForm categories={categories} />
    </div>
  )
}
