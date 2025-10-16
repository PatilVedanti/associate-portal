"use client"

import Image from "next/image"
import { Bell } from "lucide-react"

export function Topbar() {
  return (
    <div className="flex items-center gap-3">
      <div className="hidden md:flex flex-col text-right leading-tight">
        <span className="font-semibold">Kanchan Patil</span>
        <span className="text-xs text-muted-foreground">Employee ID - xxxxxxx</span>
      </div>
      <Bell className="size-5 text-muted-foreground" aria-hidden="true" />
      <Image src="/images/avatar.png" alt="User avatar" width={40} height={40} className="rounded-full" />
    </div>
  )
}
