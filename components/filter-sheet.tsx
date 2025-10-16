"use client"

import * as React from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Settings2, X, Check, Filter } from "lucide-react"
import { cn } from "@/lib/utils"

type TabKey = "brand" | "price" | "category" | "rating" | "features"

const filterTabs: { key: TabKey; label: string; icon?: string }[] = [
  { key: "brand", label: "Brand" },
  { key: "price", label: "Price" },
  { key: "category", label: "Category" },
  { key: "rating", label: "Rating" },
  { key: "features", label: "Features" },
]

const brands = [
  "Nike", "Adidas", "Puma", "Reebok", "New Balance", 
  "Under Armour", "Jordan", "Vans", "Converse", "Skechers"
]

const categories = [
  "Running", "Basketball", "Lifestyle", "Training", "Walking",
  "Hiking", "Sandals", "Formal", "Casual", "Sports"
]

const ratings = [4.5, 4.0, 3.5, 3.0]

export function FilterSheet({
  className,
  onApply,
}: {
  className?: string
  onApply?: (filters: Record<string, any>) => void
}) {
  const [open, setOpen] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState<TabKey>("brand")
  const [selectedBrands, setSelectedBrands] = React.useState<string[]>([])
  const [priceRange, setPriceRange] = React.useState<[number, number]>([500, 5000])
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([])
  const [selectedRating, setSelectedRating] = React.useState<number>(0)
  const [selectedFeatures, setSelectedFeatures] = React.useState<string[]>([])

  const features = ["On Sale", "New Arrivals", "Eco-Friendly", "Limited Edition"]

  const toggleSelection = (array: string[], setArray: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    setArray(prev => 
      prev.includes(item) 
        ? prev.filter(x => x !== item) 
        : [...prev, item]
    )
  }

  const applyFilters = () => {
    onApply?.({
      brands: selectedBrands,
      price: priceRange,
      categories: selectedCategories,
      rating: selectedRating,
      features: selectedFeatures
    })
    setOpen(false)
  }

  const resetFilters = () => {
    setSelectedBrands([])
    setPriceRange([500, 5000])
    setSelectedCategories([])
    setSelectedRating(0)
    setSelectedFeatures([])
  }

  const getActiveFiltersCount = () => {
    return selectedBrands.length + 
           (priceRange[0] > 500 || priceRange[1] < 5000 ? 1 : 0) + 
           selectedCategories.length + 
           (selectedRating > 0 ? 1 : 0) + 
           selectedFeatures.length
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button 
          variant="outline" 
          className={cn(
            "relative border-2 border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all duration-200",
            className
          )}
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
          {getActiveFiltersCount() > 0 && (
            <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
              {getActiveFiltersCount()}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-md lg:max-w-lg p-0 overflow-hidden">
        <div className="flex flex-col h-full">
          {/* Header */}
          <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-gray-50 to-white">
            <div className="flex items-center justify-between">
              <SheetTitle className="text-xl font-bold text-gray-900">Filters</SheetTitle>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Reset All
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setOpen(false)}
                  className="h-8 w-8 rounded-full hover:bg-gray-200"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="text-sm text-gray-500 mt-1">
              {getActiveFiltersCount()} filter{getActiveFiltersCount() !== 1 ? 's' : ''} applied
            </div>
          </SheetHeader>

          <div className="flex flex-1 overflow-hidden">
            {/* Sidebar Navigation */}
            <div className="w-32 sm:w-36 bg-gray-50 border-r overflow-y-auto">
              <div className="p-4 space-y-1">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={cn(
                      "w-full text-left p-3 rounded-xl transition-all duration-200 font-medium text-sm",
                      activeTab === tab.key
                        ? "bg-white text-blue-600 shadow-sm border border-blue-100 font-semibold"
                        : "text-gray-600 hover:text-gray-900 hover:bg-white"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Content */}
            <div className="flex-1 overflow-y-auto bg-white">
              <div className="p-6 space-y-8">
                {/* Brand Filter */}
                {activeTab === "brand" && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Brands</h3>
                    <div className="grid grid-cols-1 gap-2 max-h-96 overflow-y-auto">
                      {brands.map((brand) => (
                        <button
                          key={brand}
                          onClick={() => toggleSelection(selectedBrands, setSelectedBrands, brand)}
                          className={cn(
                            "flex items-center justify-between p-3 rounded-xl border-2 transition-all duration-200 hover:border-blue-300",
                            selectedBrands.includes(brand)
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-200 bg-white"
                          )}
                        >
                          <span className={cn(
                            "font-medium",
                            selectedBrands.includes(brand) ? "text-blue-700" : "text-gray-700"
                          )}>
                            {brand}
                          </span>
                          {selectedBrands.includes(brand) && (
                            <Check className="h-4 w-4 text-blue-600" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Price Filter */}
                {activeTab === "price" && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900">Price Range</h3>
                    <div className="space-y-4">
                      <Slider
                        value={[priceRange[0], priceRange[1]]}
                        min={0}
                        max={10000}
                        step={100}
                        onValueChange={(value) => setPriceRange([value[0], value[1]] as [number, number])}
                        className="py-4"
                      />
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1">
                          <label className="text-sm text-gray-600 mb-2 block">Min Price</label>
                          <div className="p-3 rounded-xl border-2 border-gray-200 bg-white text-center">
                            <span className="font-semibold text-gray-900">${priceRange[0]}</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <label className="text-sm text-gray-600 mb-2 block">Max Price</label>
                          <div className="p-3 rounded-xl border-2 border-gray-200 bg-white text-center">
                            <span className="font-semibold text-gray-900">${priceRange[1]}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Category Filter */}
                {activeTab === "category" && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Categories</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                      {categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => toggleSelection(selectedCategories, setSelectedCategories, category)}
                          className={cn(
                            "p-3 rounded-xl border-2 transition-all duration-200 text-center hover:border-blue-300",
                            selectedCategories.includes(category)
                              ? "border-blue-500 bg-blue-50 text-blue-700 font-semibold"
                              : "border-gray-200 bg-white text-gray-700"
                          )}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Rating Filter */}
                {activeTab === "rating" && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Customer Rating</h3>
                    <div className="space-y-2">
                      {ratings.map((rating) => (
                        <button
                          key={rating}
                          onClick={() => setSelectedRating(rating)}
                          className={cn(
                            "w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-200 hover:border-blue-300",
                            selectedRating === rating
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-200 bg-white"
                          )}
                        >
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <div
                                key={star}
                                className={cn(
                                  "w-5 h-5",
                                  star <= Math.floor(rating)
                                    ? "text-yellow-400 fill-current"
                                    : star === Math.ceil(rating) && rating % 1 !== 0
                                    ? "text-yellow-400 fill-current opacity-50"
                                    : "text-gray-300"
                                )}
                              >
                                ⭐
                              </div>
                            ))}
                          </div>
                          <span className={cn(
                            "font-medium",
                            selectedRating === rating ? "text-blue-700" : "text-gray-700"
                          )}>
                            {rating}+ Stars
                          </span>
                          {selectedRating === rating && (
                            <Check className="h-4 w-4 text-blue-600 ml-auto" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Features Filter */}
                {activeTab === "features" && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Product Features</h3>
                    <div className="grid grid-cols-1 gap-3">
                      {features.map((feature) => (
                        <button
                          key={feature}
                          onClick={() => toggleSelection(selectedFeatures, setSelectedFeatures, feature)}
                          className={cn(
                            "flex items-center justify-between p-3 rounded-xl border-2 transition-all duration-200 hover:border-blue-300",
                            selectedFeatures.includes(feature)
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-200 bg-white"
                          )}
                        >
                          <span className={cn(
                            "font-medium",
                            selectedFeatures.includes(feature) ? "text-blue-700" : "text-gray-700"
                          )}>
                            {feature}
                          </span>
                          {selectedFeatures.includes(feature) && (
                            <Check className="h-4 w-4 text-blue-600" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="border-t bg-white p-6">
            <div className="flex gap-3">
              <Button
                onClick={applyFilters}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Apply Filters
              </Button>
              <Button
                variant="outline"
                onClick={resetFilters}
                className="py-3 rounded-xl border-2 border-gray-300 hover:border-gray-400 transition-all duration-200"
              >
                Clear All
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}