"use client"

import * as React from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { SortSheet } from "./sort-sheet"
import { FilterSheet } from "./filter-sheet"
import { Search } from "lucide-react"

export function ProductsToolbar() {
  const [sort, setSort] = React.useState<string>("price-desc")

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-3">
      <div className="flex-1 relative">
        <Input
          placeholder="Search Products, category, and so on..."
          className="h-11 md:h-12 rounded-full pl-5 pr-12"
          aria-label="Search products"
        />
        <Button
          size="icon"
          variant="ghost"
          className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full"
          aria-label="Search"
        >
          <Search className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex items-center gap-2 md:ml-2">
        <FilterSheet />
        <SortSheet value={sort} onChange={setSort} />
      </div>
    </div>
  )
}
