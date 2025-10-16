"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Users2, ShoppingCart, GraduationCap, BookOpenText, Settings, HelpCircle } from "lucide-react"

export function Sidebar({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname()

  const nav = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/downline", label: "Manage Downline", icon: Users2 },
    { href: "/sales-crm", label: "Sales CRM", icon: ShoppingCart },
    { href: "/products", label: "Products", icon: BookOpenText },
    { href: "/learn", label: "Learn", icon: GraduationCap },
  ]

  return (
    <div className={cn("h-full", mobile ? "" : "sticky top-[5rem]")}>
      <div className="text-sm text-muted-foreground mb-3">MENU</div>
      <nav className="flex flex-col gap-1">
        {nav.map((item) => {
          const Icon = item.icon
          const active = pathname?.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium",
                active ? "bg-sidebar-accent text-foreground" : "text-muted-foreground hover:bg-sidebar-accent",
              )}
            >
              <Icon className={cn("size-4 shrink-0", active ? "text-foreground" : "text-muted-foreground")} />
              <span className={cn(active && "font-semibold")}>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-8">
        <div className="text-sm text-muted-foreground mb-3">Support</div>
        <div className="flex flex-col gap-1">
          {/* Settings link */}
          {(() => {
            const active = pathname?.startsWith("/settings")
            return (
              <Link
                href="/settings"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm",
                  active
                    ? "bg-sidebar-accent text-foreground font-semibold"
                    : "text-muted-foreground hover:bg-sidebar-accent",
                )}
              >
                <Settings className={cn("size-4", active ? "text-foreground" : "text-muted-foreground")} /> Settings
              </Link>
            )
          })()}
          {/* Help Center link */}
          {(() => {
            const active = pathname?.startsWith("/help-center")
            return (
              <Link
                href="/help-center"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm",
                  active
                    ? "bg-sidebar-accent text-foreground font-semibold"
                    : "text-muted-foreground hover:bg-sidebar-accent",
                )}
              >
                <HelpCircle className={cn("size-4", active ? "text-foreground" : "text-muted-foreground")} /> Alert
              </Link>
            )
          })()}
        </div>
      </div>
    </div>
  )
}
