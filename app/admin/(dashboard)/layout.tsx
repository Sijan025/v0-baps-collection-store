import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { LogOut, Store } from "lucide-react"
import { AdminNav } from "@/components/admin/admin-nav"
import { signOut } from "@/app/admin/actions"
import { getAdminUser } from "@/lib/auth"
import { getSettings, getStoreName } from "@/lib/data"

export const metadata: Metadata = {
  title: "Admin",
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await getAdminUser()
  if (!admin) redirect("/admin/login")

  const settings = await getSettings()
  const storeName = getStoreName(settings)

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4">
            <Link href="/admin" className="min-w-0">
              <span className="block truncate text-sm font-bold uppercase tracking-[0.25em] text-foreground">
                {storeName}
              </span>
              <span className="text-xs text-muted-foreground">Admin · {admin.email}</span>
            </Link>

            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
              >
                <Store className="h-4 w-4" />
                <span className="hidden sm:inline">View store</span>
              </Link>
              <form action={signOut}>
                <button
                  type="submit"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-destructive/60 hover:text-destructive"
                  aria-label="Sign out"
                  title="Sign out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>

          <AdminNav />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  )
}
