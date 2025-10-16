import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Info } from "lucide-react"

type Product = {
  id: string
  title: string
  audienceCount?: string
  image?: string
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="overflow-hidden">
      <Link href={`/products/${product.id}`} aria-label={`View ${product.title}`}>
        <Image
          src={product.image || `/images/associate-product.png`}
          alt={product.title}
          width={400}
          height={240}
          className="w-full h-40 md:h-44 object-cover"
        />
      </Link>
      <CardContent className="p-3 md:p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="font-medium text-sm md:text-base text-pretty">{product.title}</div>
            {product.audienceCount ? (
              <div className="text-xs md:text-sm text-muted-foreground mt-1">{product.audienceCount}</div>
            ) : null}
          </div>
          <Link
            href={`/products/${product.id}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border bg-card text-card-foreground"
          >
            <Info className="h-4 w-4" />
            <span className="sr-only">Product details</span>
          </Link>
        </div>

        <div className="mt-3">
          <Link href={`/products/${product.id}`} aria-label={`Pitch ${product.title}`}>
            <Button size="sm" className="rounded-full bg-brand text-primary-foreground w-full md:w-auto">
              Pitch Product
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
