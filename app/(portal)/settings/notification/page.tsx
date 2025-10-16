"use client"
import { SectionFrame } from "../_components/section-frame"
import { Switch } from "@/components/ui/switch"

function Row({ title, desc, defaultChecked = false }: { title: string; desc: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-6 py-4">
      <div>
        <div className="font-semibold text-sm">{title}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <Switch defaultChecked={defaultChecked} aria-label={title} />
    </div>
  )
}

export default function NotificationSettingsPage() {
  return (
    <SectionFrame title="Notification" subtitle="Tailoring alerts to your needs customizing setting">
      <div className="space-y-6">
        <div className="rounded-xl border bg-background p-4">
          <Row
            title="Reminders and Events"
            desc="Receive push notification whenever your organization requires your attention"
            defaultChecked
          />
          <Row
            title="Promotions and Offers"
            desc="Receive push notification whenever your organization requires your attention"
          />
          <Row
            title="Email Notifications"
            desc="Receive push notification whenever your organization requires your attention"
          />
          <Row
            title="SMS Notifications"
            desc="Receive push notification whenever your organization requires your attention"
            defaultChecked
          />
        </div>

        <div className="rounded-xl border bg-background p-4">
          <Row
            title="Mobile Push Notifications"
            desc="Receive push notification whenever your organization requires your attention"
          />
          <Row
            title="Desktop Notifications"
            desc="Receive push notification whenever your organization requires your attention"
            defaultChecked
          />
        </div>
      </div>
    </SectionFrame>
  )
}
