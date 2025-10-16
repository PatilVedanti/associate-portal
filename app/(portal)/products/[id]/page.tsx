import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Settings2, ArrowDownAZ } from "lucide-react"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      {/* Top search + quick actions */}
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="relative flex-1">
          <Input
            placeholder="Search Products, category, and so on..."
            className="h-11 md:h-12 rounded-full pl-5 pr-12"
          />
          <Button size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full">
            <Search className="h-5 w-5" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button size="icon" variant="secondary" className="rounded-full">
            <Settings2 className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="secondary" className="rounded-full">
            <ArrowDownAZ className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 lg:col-span-5">
          <Image
            src={`/images/associate-product.png`}
            alt="Product image"
            width={800}
            height={600}
            className="w-full rounded-2xl object-cover"
          />
          <div className="mt-3 flex items-center justify-center gap-2">
            {[0, 1, 2, 3, 4].map((d) => (
              <span
                key={d}
                aria-hidden
                className={`h-2 w-2 rounded-full ${d === 0 ? "bg-foreground" : "bg-muted-foreground/30"}`}
              />
            ))}
          </div>
        </div>

        <div className="md:col-span-7 lg:col-span-7 space-y-4">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-extrabold">Smart Watch: IPX 6 Waterproof</h1>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-brand text-primary-foreground rounded-full">ICB Choice</Badge>
            <Badge variant="destructive" className="rounded-full">
              Customers Choice
            </Badge>
            <div className="ml-auto text-sm md:text-base font-semibold">4.0</div>
          </div>

          <div>
            <div className="font-semibold">About Product</div>
            <ul className="mt-2 grid gap-2 text-sm leading-relaxed">
              {Array.from({ length: 9 }).map((_, i) => (
                <li key={i} className="list-disc list-inside">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque velit nisi at amet porta.
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href={`/products/${params.id}/refer`}>
              <Button className="rounded-full bg-brand text-primary-foreground">Refer Product</Button>
            </Link>
            <Button variant="destructive" className="rounded-full">
              Pitch Product
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
