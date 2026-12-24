import { notFound } from "next/navigation"
import { ProductForm } from "@/components/admin/product-form"
import { getCategories, getProductById } from "@/lib/data"

interface EditProductPageProps {
  params: Promise<{ id: string }>
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params
  const [product, categories] = await Promise.all([getProductById(id), getCategories()])

  if (!product) notFound()

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Edit product</h1>
      <ProductForm categories={categories} product={product} />
    </div>
  )
}
