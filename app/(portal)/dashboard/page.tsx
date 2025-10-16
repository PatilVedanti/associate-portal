"use client"

import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star, Play } from "lucide-react"
import HeroBanner from "@/components/hero-banner"
import { useState, useRef, useEffect } from "react"

function KpiBubble({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="relative h-28 w-28 md:h-36 md:w-36 rounded-full grid place-items-center">
      <div className="absolute inset-0 rounded-full ring-4 ring-brand/30" />
      <div className="absolute inset-[10%] rounded-full ring-4 ring-brand/60" />
      <div className="relative z-10 text-center">
        <div className="text-[11px] md:text-xs font-medium text-primary-foreground/90">{label}</div>
        <div className="text-lg md:text-2xl font-extrabold text-primary-foreground">{value}</div>
      </div>
    </div>
  )
}

function ProductTile({
  title = "Smart Watch",
  pitch = true,
}: {
  title?: string
  pitch?: boolean
}) {
  return (
    <Card className="overflow-hidden flex-shrink-0 h-full">
      <div className="p-4">
        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted">
          <Image
            src={"/images/associate-product.png"}
            alt=""
            width={320}
            height={240}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="font-semibold">{title}</div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            4.0
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          {pitch ? (
            <Button size="sm" className="bg-destructive text-primary-foreground">
              Pitch Product
            </Button>
          ) : (
            <Button size="sm" className="bg-brand text-primary-foreground">
              Manage
            </Button>
          )}
          <Button size="sm" variant="outline">
            Details
          </Button>
        </div>
      </div>
    </Card>
  )
}

function StoryCard() {
  return (
    <Card className="overflow-hidden flex-shrink-0 h-full">
      <CardContent className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-4 items-center">
          <Image
            src={"/images/associate-testimonial.png"}
            alt="Prashant Singh portrait"
            width={220}
            height={220}
            className="rounded-full mx-auto"
          />
          <div>
            <div className="font-extrabold text-lg">Prashant Singh</div>
            <p className="text-sm text-muted-foreground mt-2 text-pretty">
              The standard chunk of lorem ipsum used since the 1500s is reproduced below for those interested.
            </p>
            <div className="mt-3 text-sm font-semibold text-success">Profit: 1 Lakh</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function RecommendedCard() {
  return (
    <Card className="overflow-hidden flex-shrink-0 h-full border-2 border-brand/20">
      <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div className="min-h-[200px] md:min-h-[280px] relative bg-gradient-to-br from-blue-50 to-indigo-100 grid place-items-center">
            <div className="absolute inset-0 bg-black/5" />
            <div className="relative z-10 text-center p-4">
              <div className="w-16 h-16 mx-auto mb-4 bg-brand rounded-full grid place-items-center">
                <Play className="h-6 w-6 text-white ml-1" />
              </div>
              <h4 className="font-bold text-lg mb-2">Sales Mastery</h4>
              <p className="text-sm text-muted-foreground">Advanced techniques</p>
            </div>
          </div>
          <div className="min-h-[200px] md:min-h-[280px] p-6 grid place-items-center">
            <div className="w-full">
              <h3 className="font-extrabold text-xl mb-3">Boost Your Sales</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Learn proven strategies to increase your conversion rates and grow your business exponentially with our comprehensive training program.
              </p>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">4.8</span>
                  <span className="text-xs text-muted-foreground">(2.4k)</span>
                </div>
                <div className="text-sm font-semibold text-brand">₹2,499</div>
              </div>
              <Button className="w-full bg-brand text-primary-foreground">
                Enroll Now
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface SliderProps {
  children: React.ReactNode
  itemsCount: number
  cardWidth?: number
  gap?: number
  visibleCardsMobile?: number
  visibleCardsTablet?: number
  visibleCardsDesktop?: number
}

function Slider({ 
  children, 
  itemsCount, 
  cardWidth = 280, 
  gap = 16,
  visibleCardsMobile = 1,
  visibleCardsTablet = 2,
  visibleCardsDesktop = 3
}: SliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)
  const [visibleCards, setVisibleCards] = useState(visibleCardsDesktop)

  // Calculate visible cards based on screen size
  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth < 768) {
        setVisibleCards(visibleCardsMobile)
      } else if (window.innerWidth < 1024) {
        setVisibleCards(visibleCardsTablet)
      } else {
        setVisibleCards(visibleCardsDesktop)
      }
    }

    updateVisibleCards()
    window.addEventListener('resize', updateVisibleCards)
    return () => window.removeEventListener('resize', updateVisibleCards)
  }, [visibleCardsMobile, visibleCardsTablet, visibleCardsDesktop])

  const maxIndex = Math.max(0, itemsCount - visibleCards)

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  const canGoNext = currentIndex < maxIndex
  const canGoPrev = currentIndex > 0

  return (
    <div className="relative">
      {/* Previous Button */}
      {(canGoPrev || canGoNext) && (
        <div className="hidden md:block absolute -left-6 top-1/2 -translate-y-1/2 z-10">
          <Button 
            size="icon" 
            variant="outline" 
            className="rounded-full bg-background/80 backdrop-blur-sm hover:bg-background shadow-sm"
            onClick={prevSlide}
            disabled={!canGoPrev}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Slider Container */}
      <div className="overflow-hidden">
        <div 
          ref={sliderRef}
          className="flex transition-transform duration-300 ease-in-out gap-4"
          style={{
            transform: `translateX(-${currentIndex * (cardWidth + gap)}px)`
          }}
        >
          {children}
        </div>
      </div>

      {/* Next Button */}
      {(canGoPrev || canGoNext) && (
        <div className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 z-10">
          <Button 
            size="icon" 
            variant="outline" 
            className="rounded-full bg-background/80 backdrop-blur-sm hover:bg-background shadow-sm"
            onClick={nextSlide}
            disabled={!canGoNext}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Mobile Navigation Dots */}
      {maxIndex > 0 && (
        <div className="flex md:hidden justify-center gap-2 mt-4">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              className={`h-2 w-2 rounded-full transition-colors ${
                index === currentIndex ? 'bg-primary' : 'bg-muted'
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function DashboardPage() {
  const products = Array.from({ length: 6 })
  const trainings = Array.from({ length: 5 }) // Changed from 3 to 5
  const recommended = Array.from({ length: 4 })
  const stories = Array.from({ length: 4 })

  return (
    <div className="space-y-10">
      {/* Greeting */}
      <div className="space-y-1">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-balance">HELLO, Kanchan !</h1>
        <p className="text-sm text-muted-foreground">Have a wonderful day !!</p>
      </div>

      {/* Hero banner */}
      <HeroBanner />

      {/* My Products */}
      <section className="space-y-4">
        <h3 className="text-center font-semibold">My Products</h3>
        <Slider 
          itemsCount={products.length}
          visibleCardsMobile={1}
          visibleCardsTablet={3}
          visibleCardsDesktop={3}
        >
          {products.map((_, i) => (
            <div key={`p-${i}`} className="w-[calc(100vw-2rem)] md:w-[280px] flex-shrink-0">
              <ProductTile pitch />
            </div>
          ))}
        </Slider>
      </section>

      {/* My Business Training */}
      <section className="space-y-4">
        <h3 className="text-center font-semibold">My Business Training</h3>
        <Slider 
          itemsCount={trainings.length}
          visibleCardsMobile={1}
          visibleCardsTablet={3}
          visibleCardsDesktop={3}
        >
          {trainings.map((_, i) => (
            <div key={`t-${i}`} className="w-[calc(100vw-2rem)] md:w-[280px] flex-shrink-0">
              <ProductTile 
                pitch={false} 
                title={i === 3 ? "Advanced Sales" : i === 4 ? "Leadership Skills" : `Training ${i + 1}`}
              />
            </div>
          ))}
        </Slider>
      </section>

      {/* Recommended */}
      <section className="space-y-4">
        <h3 className="text-center font-semibold">Recommended For You</h3>
        <Slider 
          itemsCount={recommended.length}
          cardWidth={600}
          visibleCardsMobile={1}
          visibleCardsTablet={1}
          visibleCardsDesktop={1}
        >
          {recommended.map((_, i) => (
            <div key={`r-${i}`} className="w-[calc(100vw-2rem)] md:w-[600px] flex-shrink-0">
              <RecommendedCard />
            </div>
          ))}
        </Slider>
      </section>

      {/* Bottom CTAs */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4">
        <Button className="rounded-full px-8 bg-brand text-primary-foreground hover:bg-brand/90">
          Refer a Friend
        </Button>
        <Button className="rounded-full px-8 bg-success text-primary-foreground hover:bg-success/90">
          Add to my Network
        </Button>
      </div>

      {/* Success Story */}
      <section className="space-y-4">
        <h3 className="text-center font-extrabold text-xl">Success Stories</h3>
        <Slider 
          itemsCount={stories.length}
          cardWidth={600}
          visibleCardsMobile={1}
          visibleCardsTablet={1}
          visibleCardsDesktop={1}
        >
          {stories.map((_, i) => (
            <div key={`s-${i}`} className="w-[calc(100vw-2rem)] md:w-[600px] flex-shrink-0">
              <StoryCard />
            </div>
          ))}
        </Slider>
      </section>
    </div>
  )
}