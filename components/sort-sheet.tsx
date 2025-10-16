"use client"

import * as React from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { ArrowDownAZ, ArrowUpAZ, Check, TrendingUp, Calendar, DollarSign, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface SortOption {
  key: string
  label: string
  description?: string
  icon?: React.ReactNode
  featured?: boolean
}

const sortOptions: SortOption[] = [
  { 
    key: "featured", 
    label: "Featured", 
    description: "Curated picks",
    icon: <Sparkles className="h-4 w-4" />,
    featured: true 
  },
  { 
    key: "popularity-desc", 
    label: "Most Popular", 
    description: "Trending now",
    icon: <TrendingUp className="h-4 w-4" /> 
  },
  { 
    key: "price-asc", 
    label: "Price: Low to High", 
    description: "Budget friendly",
    icon: <DollarSign className="h-4 w-4" /> 
  },
  { 
    key: "price-desc", 
    label: "Price: High to Low", 
    description: "Premium first",
    icon: <DollarSign className="h-4 w-4" /> 
  },
  { 
    key: "arrival-desc", 
    label: "Newest First", 
    description: "Latest arrivals",
    icon: <Calendar className="h-4 w-4" /> 
  },
  { 
    key: "arrival-asc", 
    label: "Oldest First", 
    description: "Classic items",
    icon: <Calendar className="h-4 w-4" /> 
  },
  { 
    key: "name-asc", 
    label: "Name: A to Z", 
    description: "Alphabetical order",
    icon: <ArrowDownAZ className="h-4 w-4" /> 
  },
  { 
    key: "name-desc", 
    label: "Name: Z to A", 
    description: "Reverse alphabetical",
    icon: <ArrowUpAZ className="h-4 w-4" /> 
  },
]

export function SortSheet({
  value = "featured",
  onChange,
  className,
}: {
  value?: string
  onChange: (v: string) => void
  className?: string
}) {
  const [open, setOpen] = React.useState(false)

  const getCurrentSortLabel = () => {
    return sortOptions.find(opt => opt.key === value)?.label || "Sort By"
  }

  const handleSortChange = (key: string) => {
    onChange(key)
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "group relative border-2 border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 px-4 py-2 h-auto",
            className
          )}
        >
          <ArrowDownAZ className="h-4 w-4 mr-2 transition-transform group-hover:scale-110" />
          <span className="font-medium text-gray-700">{getCurrentSortLabel()}</span>
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-md p-0 overflow-hidden">
        <div className="flex flex-col h-full">
          {/* Header */}
          <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-gray-50 to-white">
            <div className="flex items-center justify-between">
              <SheetTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <ArrowDownAZ className="h-5 w-5 text-blue-600" />
                Sort Products
              </SheetTitle>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Organize products by your preference
            </p>
          </SheetHeader>

          {/* Sort Options */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-3">
              {sortOptions.map((option) => (
                <button
                  key={option.key}
                  onClick={() => handleSortChange(option.key)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md group",
                    value === option.key
                      ? "border-blue-500 bg-blue-50 shadow-sm"
                      : "border-gray-200 bg-white hover:border-blue-300"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "flex items-center justify-center w-10 h-10 rounded-lg transition-colors",
                      value === option.key
                        ? "bg-blue-100 text-blue-600"
                        : "bg-gray-100 text-gray-600 group-hover:bg-blue-50 group-hover:text-blue-600"
                    )}>
                      {option.icon}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "font-semibold text-base truncate",
                          value === option.key ? "text-blue-700" : "text-gray-900"
                        )}>
                          {option.label}
                        </span>
                        {option.featured && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                            Featured
                          </span>
                        )}
                      </div>
                      {option.description && (
                        <p className={cn(
                          "text-sm mt-1",
                          value === option.key ? "text-blue-600" : "text-gray-500"
                        )}>
                          {option.description}
                        </p>
                      )}
                    </div>

                    {value === option.key && (
                      <div className="flex-shrink-0">
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <Check className="h-3 w-3 text-white" />
                        </div>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  onClick={() => handleSortChange("featured")}
                  className={cn(
                    "h-12 text-sm font-medium",
                    value === "featured" && "border-blue-500 bg-blue-50 text-blue-700"
                  )}
                >
                  Reset to Featured
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setOpen(false)}
                  className="h-12 text-sm font-medium border-gray-300 hover:border-gray-400"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>

          {/* Selected Option Display */}
          {value && (
            <div className="border-t bg-blue-50/50 p-4">
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Currently sorted by:{" "}
                  <span className="font-semibold text-blue-700">
                    {getCurrentSortLabel()}
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}