"use client"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function HelpCenterPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-xl border bg-card text-card-foreground shadow-sm">
        <div className="px-4 py-3 text-sm font-semibold border-b">Alert</div>
        <div className="p-4 space-y-4">
          <div className="text-sm font-semibold">Basic Information</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Your name" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" placeholder="Contact number" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="type">Type</Label>
              <Input id="type" placeholder="Human Care" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="desc">Description</Label>
              <Input id="desc" placeholder="Please describe the situation" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="place">Place</Label>
              <Input id="place" placeholder="City" />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" placeholder="Address" />
            </div>
          </div>
          <div className="flex justify-end">
            <Button className="bg-green-600 hover:bg-green-700">Submit</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
