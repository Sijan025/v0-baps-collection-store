import { notFound } from "next/navigation"
import { getProductById, getProducts } from "@/lib/data"
import { ProductDetail } from "@/components/product-detail"
import type { Metadata } from "next"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params
  const product = await getProductById(id)
  if (!product) return { title: "Product Not Found" }

  return {
    title: product.name,
    description: product.description,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    notFound()
  }

  const allProducts = await getProducts()
  const related = allProducts
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 4)

  return <ProductDetail product={product} related={related} />
}
