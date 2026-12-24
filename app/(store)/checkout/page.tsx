import { CheckoutWizard } from "@/components/checkout-wizard"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your purchase.",
}

export default function CheckoutPage() {
  return <CheckoutWizard />
}
