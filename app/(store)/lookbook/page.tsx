import { LookbookFeed } from "@/components/lookbook-feed"
import { getLookbookItems, getProducts } from "@/lib/data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Lookbook",
  description: "Explore our editorial lookbook featuring the latest collections.",
}

export default async function LookbookPage() {
  const [items, products] = await Promise.all([getLookbookItems(), getProducts()])

  return <LookbookFeed items={items} products={products} />
}
