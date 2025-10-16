"use client"

import Image from "next/image"
import { Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

type KPICardProps = { 
  label: string; 
  value: string;
  progress: number;
}

function KPICard({ label, value, progress }: KPICardProps) {
  const circumference = 2 * Math.PI * 45; // Increased radius for outer ring
  
  return (
    <div className="relative flex flex-col items-center">
      <div
        className={cn(
          "relative h-32 w-32 sm:h-36 sm:w-36 md:h-40 md:w-40",
          "rounded-full bg-white shadow-xl",
          "flex items-center justify-center",
          "border-4 border-gray-100",
          "transform transition-all duration-300 hover:scale-105"
        )}
      >
        {/* Outer Progress Ring - positioned outside the circle */}
        <svg className="absolute inset-[-8px] h-[calc(100%+16px)] w-[calc(100%+16px)] transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r="45"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            className="text-gray-200"
          />
          <circle
            cx="50%"
            cy="50%"
            r="45"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (progress / 100) * circumference}
            strokeLinecap="round"
            className="text-[color:var(--brand-500)] transition-all duration-1000 ease-out"
          />
        </svg>

        <div className="relative z-10 text-center">
          <div className="text-[11px] sm:text-xs font-semibold text-gray-600 mb-1">{label}</div>
          <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">{value}</div>
          {/* <div className="text-[10px] text-[color:var(--brand-600)] font-medium mt-1">
            {progress}% Complete
          </div> */}
        </div>
      </div>
    </div>
  )
}

export default function HeroBanner() {
  const [progressValues, setProgressValues] = useState([0, 0, 0]);

  useEffect(() => {
    // Set random progress values after component mounts
    const timer = setTimeout(() => {
      setProgressValues([
        Math.floor(Math.random() * 30) + 70, // 70-100%
        Math.floor(Math.random() * 40) + 60, // 60-100%
        Math.floor(Math.random() * 35) + 65  // 65-100%
      ]);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="bg-background px-3 pb-6 pt-3 sm:px-6 sm:pb-8 sm:pt-4 lg:px-10">
      {/* Banner with background image */}
      <div 
        className="relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20"
        style={{
          backgroundImage: "linear-gradient(to bottom right, rgba(59, 130, 246, 0.85), rgba(37, 99, 235, 0.9)), url('/images/hero-bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Alternative approach using CSS classes if you prefer */}
        {/* <div className={cn(
          "relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20",
          "bg-cover bg-center bg-no-repeat",
          "bg-gradient-to-br from-blue-500/80 to-blue-600/90"
        )} style={{
          backgroundImage: "url('/images/hero-banner-bg.jpg')",
        }}> */}
        
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/10"></div>
        
        {/* Decorative elements */}
        <span className="pointer-events-none absolute left-6 top-6 hidden text-white/30 sm:block text-xl">{"×"}</span>
        <span className="pointer-events-none absolute left-1/3 top-10 hidden text-white/30 sm:block text-lg">{"×"}</span>
        <span className="pointer-events-none absolute left-[15%] top-1/2 hidden h-6 w-6 rounded-full border-2 border-white/40 sm:block" />
        <span className="pointer-events-none absolute left-[45%] top-[30%] hidden h-8 w-8 rounded-full border-2 border-white/40 sm:block" />

        {/* Content */}
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl mb-2">
            {"HELLO, Kanchan !"}
          </h2>
          {/* <p className="text-base text-white/90 sm:text-lg mb-6">
            Have a wonderful day !!
          </p> */}

          {/* <div className="space-y-2">
            <h3 className="text-lg text-white/80 sm:text-xl">
              Hello, Kanchan !
            </h3>
            <p className="text-base text-white/70">
              You're amazing
            </p>
            <p className="text-3xl font-bold text-white sm:text-4xl">
              $1500
            </p>
          </div> */}
        </div>

        {/* Hero Image - Positioned to go above the banner */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden sm:block -mr-4 lg:-mr-8">
          <div className="relative h-full w-[280px] lg:w-[350px] xl:w-[380px]">
            {/* Outer decorative ring */}
            <div className="absolute right-8 top-1/2 transform -translate-y-1/2 h-28 w-28 lg:h-32 lg:w-32 rounded-full border-4 border-white/50" />
            
            {/* Main image - positioned to extend above the banner */}
            <div className="relative h-full w-full -mt-4">
              <Image
                src={"/images/associate-hero.png"}
                alt="Team members"
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 350px, 280px"
                className="object-contain object-right"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Floating KPI Bubbles with staggered positioning */}
      <div className="relative mt-[-3.5rem] sm:mt-[-4rem] grid grid-cols-3 gap-4 px-4 sm:px-8 md:px-12 lg:px-16">
        {/* First bubble - normal position */}
        <div className="flex justify-start">
          <KPICard 
            label="Total Sales" 
            value="₹ 1500" 
            progress={progressValues[0]}
          />
        </div>
        
        {/* Middle bubble - floated higher */}
        <div className="flex justify-center transform translate-y-[-1.5rem] sm:translate-y-[-2rem]">
          <KPICard 
            label="Total Earning" 
            value="₹ 1500" 
            progress={progressValues[1]}
          />
        </div>
        
        {/* Third bubble - normal position (similar to first) */}
        <div className="flex justify-end">
          <KPICard 
            label="My Network" 
            value="40" 
            progress={progressValues[2]}
          />
        </div>
      </div>

      {/* Search Bar */}
      <div className="mt-8 sm:mt-10 flex w-full justify-center">
        <div
          className={cn(
            "relative flex w-full max-w-2xl items-center",
            "rounded-full bg-white px-6 py-3",
            "shadow-lg border border-gray-200",
            "transition-all duration-300 hover:shadow-xl"
          )}
        >
          <Search 
            className="h-5 w-5 shrink-0 text-gray-400 mr-3" 
            aria-hidden="true" 
          />
          <input
            aria-label="Search products, category, and so on"
            placeholder="Search Products, category, and so on..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400 text-gray-700"
          />
        </div>
      </div>
    </section>
  )
}