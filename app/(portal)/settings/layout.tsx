"use client"

import type React from "react"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  // NOTE: this is a Client Component wrapper to read pathname via a child.
  return (
    <div className="w-full">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-[220px,1fr] gap-6">
          <aside className="bg-muted/30 rounded-xl p-4">
            <div className="text-sm text-muted-foreground mb-3">MENU</div>
            <SettingsNav />
          </aside>
          <section>{children}</section>
        </div>
      </div>
    </div>
  )
}

function SettingsNav() {
  const pathname = usePathname()
  const items = [
    { href: "/settings/general", label: "General Details" },
    { href: "/settings/profile", label: "Profile" },
    { href: "/settings/notification", label: "Notification" },
  ]
  return (
    <nav className="flex flex-col gap-1">
      {items.map((i) => {
        const active = pathname?.startsWith(i.href)
        return (
          <Link
            key={i.href}
            href={i.href}
            className={cn(
              "rounded-lg px-3 py-2 text-sm",
              active ? "bg-background shadow-sm font-semibold" : "text-muted-foreground hover:bg-background",
            )}
          >
            {i.label}
          </Link>
        )
      })}
    </nav>
  )
}
