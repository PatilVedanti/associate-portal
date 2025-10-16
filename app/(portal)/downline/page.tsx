import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DownlinePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Manage Downline</h1>
          <p className="text-sm text-muted-foreground">Track your team performance.</p>
        </div>
        <div className="text-sm text-muted-foreground">
          Total Income <span className="font-semibold">₹ 2200</span>
        </div>
      </div>

      <Card className="rounded-3xl bg-muted/40">
        <CardHeader className="pb-0">
          <CardTitle>My Downline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted">
                  {["UID", "Name", "Mobile", "Total Income", "My % Share"].map((h) => (
                    <th key={h} className="px-3 py-3 text-left font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[1, 2].map((i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="px-3 py-3">
                      <div className="rounded-md bg-card px-4 py-2 inline-block">83749329</div>
                    </td>
                    <td className="px-3 py-3">Full Name</td>
                    <td className="px-3 py-3">9876543210</td>
                    <td className="px-3 py-3">₹ 10,000</td>
                    <td className="px-3 py-3">₹ 500</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
