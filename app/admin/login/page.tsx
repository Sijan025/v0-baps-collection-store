import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { LoginForm } from "@/components/admin/login-form"
import { getAdminUser } from "@/lib/auth"
import { getSettings, getStoreName } from "@/lib/data"

export const metadata: Metadata = {
  title: "Admin Sign In",
}

export default async function AdminLoginPage() {
  const admin = await getAdminUser()
  if (admin) redirect("/admin")

  const settings = await getSettings()
  const storeName = getStoreName(settings)

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-muted-foreground">Admin</p>
          <h1 className="text-2xl font-bold uppercase tracking-[0.2em] text-foreground">
            {storeName}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Sign in to manage products, looks, and site settings.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <LoginForm />
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">
            Back to store
          </Link>
        </p>
      </div>
    </main>
  )
}
