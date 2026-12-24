import { CheckoutWizard } from "@/components/checkout-wizard"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Checkout | Bappss Store",
  description: "Complete your purchase at Bappss Store.",
}

export default function CheckoutPage() {
  return <CheckoutWizard />
}
