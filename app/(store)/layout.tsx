import { CartProvider } from "@/components/cart-provider"
import { Navbar } from "@/components/navbar"
import { CartDrawer } from "@/components/cart-drawer"
import { Footer } from "@/components/footer"
import { getCategories, getSettings, getStoreName } from "@/lib/data"

export default async function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [settings, categories] = await Promise.all([getSettings(), getCategories()])
  const storeName = getStoreName(settings)

  return (
    <CartProvider>
      <Navbar storeName={storeName} />
      <main>{children}</main>
      <CartDrawer />
      <Footer
        storeName={storeName}
        tagline={settings.store_tagline ?? ""}
        categories={categories}
      />
    </CartProvider>
  )
}
