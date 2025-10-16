"use client"
import { SectionFrame } from "../_components/section-frame"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function GeneralDetailsPage() {
  return (
    <SectionFrame title="General Details" subtitle="Comprehensive Overview Of Core Configuration and General Setting">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-5">
          <div className="text-sm font-semibold">Basic Information</div>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email Address*</Label>
              <Input id="email" placeholder="name@company.com" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="country">Country*</Label>
                <Input id="country" placeholder="Country" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="language">Language*</Label>
                <Input id="language" placeholder="Language" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="bio">Bio*</Label>
              <Textarea id="bio" placeholder="Write a short bio..." className="min-h-28" />
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="text-sm font-semibold">Choose Your Theme</div>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label>Change the colors that appear in dashboard*</Label>
              <Select defaultValue="dark">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  )
}
