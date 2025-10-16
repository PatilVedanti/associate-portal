"use client"
import Image from "next/image"
import { SectionFrame } from "../_components/section-frame"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useRef, useState } from "react"

export default function ProfileSettingsPage() {
  const fileRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState("/avatar-preview.png")

  return (
    <SectionFrame title="Profile" subtitle="Update your photo & personal details here...">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr,360px] gap-6">
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="fullname">Full Name*</Label>
            <Input id="fullname" placeholder="Your name" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone">Phone Number*</Label>
            <Input id="phone" placeholder="+91 90000 00000" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="address">Address*</Label>
            <Input id="address" placeholder="Street, City, Pincode" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Title*</Label>
              <Input id="title" placeholder="Sales Executive" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email2">Email Address*</Label>
              <Input id="email2" placeholder="name@company.com" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="bio2">Bio*</Label>
            <Textarea id="bio2" placeholder="A short bio..." className="min-h-24" />
          </div>
        </div>

        <div className="rounded-2xl border p-4">
          <div className="text-center text-lg font-semibold">Profile Picture</div>
          <div className="flex justify-center py-4">
            <Image
              src={preview || "/images/avatar.png"}
              alt="Profile preview"
              width={120}
              height={120}
              className="rounded-full border"
            />
          </div>
          <div
            className="mt-2 rounded-2xl border-2 border-dashed p-6 text-center text-sm text-muted-foreground"
            onClick={() => fileRef.current?.click()}
            role="button"
            aria-label="Upload photo"
          >
            <div className="mb-1">Drag a photo here</div>
            <div className="text-xs">OR</div>
            <Button className="mt-3" variant="secondary" size="sm" onClick={() => fileRef.current?.click()}>
              Upload photo
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f) {
                  const url = URL.createObjectURL(f)
                  setPreview(url)
                }
              }}
            />
          </div>
        </div>
      </div>
    </SectionFrame>
  )
}
