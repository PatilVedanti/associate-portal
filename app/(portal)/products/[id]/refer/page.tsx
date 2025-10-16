"use client"

import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"
import * as React from "react"

export default function ReferProductPage({ params }: { params: { id: string } }) {
  const [copied, setCopied] = React.useState(false)
  const link = `https://careforbharat.org/pro?pid=${params.id}&cid=123`

  function onCopy() {
    navigator.clipboard?.writeText(link).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7">
        <div className="space-y-3">
          <h1 className="text-2xl md:text-3xl font-extrabold">Smart Watch: IPX 6 Waterproof</h1>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-brand text-primary-foreground rounded-full">ICB Choice</Badge>
            <Badge variant="destructive" className="rounded-full">
              Customers Choice
            </Badge>
          </div>
        </div>

        <div className="mt-4">
          <Image
            src={`/placeholder.svg?height=360&width=600&query=smart%20watch`}
            alt="Product image"
            width={800}
            height={600}
            className="w-full rounded-2xl object-cover"
          />
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="flex flex-col items-center gap-6">
          <div className="relative h-16 w-16 rounded-full bg-muted" aria-label="User avatar">
            <span className="sr-only">User avatar</span>
            <span className="absolute -right-1 -bottom-1 bg-brand text-primary-foreground rounded-full px-1.5 py-0.5 text-xs">
              ✓
            </span>
          </div>
          <div className="text-2xl font-extrabold">Username</div>

          <Image
            src={`/placeholder.svg?height=200&width=200&query=qr%20code`}
            alt="Referral QR code"
            width={200}
            height={200}
            className="rounded-md"
          />

          <div className="text-sm text-center">Scan QR or Share the Referral Link</div>

          <div className="w-full flex items-center gap-2 rounded-full bg-muted px-3 py-2">
            <div className="truncate text-sm">{link}</div>
            <Button size="sm" className="ml-auto rounded-full" onClick={onCopy}>
              {copied ? <Check className="h-4 w-4 mr-1" /> : <Copy className="h-4 w-4 mr-1" />}
              {copied ? "Copied" : "Share"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
