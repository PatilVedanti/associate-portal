import { ProductsToolbar } from "@/components/products-toolbar"
import { ProductCard } from "@/components/product-card"

export default function ProductsPage() {
  const products = Array.from({ length: 8 }).map((_, i) => ({
    id: String(i + 1),
    title: "Smart Watch",
    audienceCount: "200K+",
  }))

  return (
    <div className="space-y-4 md:space-y-6">
      <ProductsToolbar />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}
