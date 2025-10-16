"use client"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { type ReactNode, useState } from "react"

export function SectionFrame({
  title,
  subtitle,
  children,
  onSave,
}: {
  title: string
  subtitle?: string
  children: ReactNode
  onSave?: () => void
}) {
  const [saving, setSaving] = useState(false)
  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-sm">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <div>
          <div className="text-sm font-semibold">{title}</div>
          {subtitle ? <div className="text-xs text-muted-foreground">{subtitle}</div> : null}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={() => {
              if (onSave) {
                setSaving(true)
                Promise.resolve(onSave()).finally(() => setSaving(false))
              }
            }}
          >
            {saving ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>
      <Separator />
      <div className="p-4">{children}</div>
    </div>
  )
}
