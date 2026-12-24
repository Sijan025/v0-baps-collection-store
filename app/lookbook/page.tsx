import { LookbookFeed } from "@/components/lookbook-feed"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Lookbook | Bappss Store",
  description: "Explore our editorial lookbook featuring the latest men's fashion collections from Bappss Store.",
}

export default function LookbookPage() {
  return <LookbookFeed />
}
