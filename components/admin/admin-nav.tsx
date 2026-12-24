"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { FolderTree, Images, LayoutDashboard, Package, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/lookbook", label: "Lookbook", icon: Images },
  { href: "/admin/settings", label: "Settings", icon: Settings },
]

export function AdminNav() {
  const pathname = usePathname()

  return (
    <nav aria-label="Admin sections" className="flex items-center gap-1 overflow-x-auto">
      {links.map((link) => {
        const Icon = link.icon
        const active =
          link.href === "/admin"
            ? pathname === "/admin"
            : pathname === link.href || pathname.startsWith(`${link.href}/`)

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
              active
                ? "bg-primary/10 text-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            <Icon className={cn("h-4 w-4", active ? "text-primary" : "")} />
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
