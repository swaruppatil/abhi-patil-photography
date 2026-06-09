"use client"

import { useEffect, useRef } from "react"
import { ChevronDown } from "lucide-react"
import Image from "next/image"

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const scrolled = window.scrollY
      const parallax = scrolled * 0.5
      containerRef.current.style.transform = `translateY(${parallax}px)`
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section id="home" className="relative h-screen overflow-hidden bg-background pt-16">
      {/* Background Image with Parallax */}
      <div ref={containerRef} className="absolute inset-0 z-0">
        <Image
          src="/wedding-photography.jpg"
          alt="Professional photography studio"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      </div>

      {/* Decorative Elements with animations */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-accent/15 rounded-full blur-3xl z-0 animate-pulse" />
      <div className="absolute bottom-40 right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl z-0" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
        <div ref={textRef} className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom duration-1000">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-primary mb-6 leading-tight text-balance drop-shadow-lg">
            Capture Your
            <br />
            <span className="text-accent drop-shadow-lg">Moments</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/90 mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow">
            Premium photography that tells your story. From weddings to fashion, we create timeless visual narratives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-accent text-accent-foreground rounded-full font-semibold text-lg hover:bg-accent/90 transition-all duration-300 hover:shadow-xl hover:shadow-accent/40 transform hover:scale-105 active:scale-95">
              Start Your Shoot
            </button>
            <button className="px-8 py-4 border-2 border-primary text-primary rounded-full font-semibold text-lg hover:bg-primary/10 transition-all duration-300 transform hover:scale-105 active:scale-95">
              View Portfolio
            </button>
          </div>
        </div>

        {/* Scroll Indicator with enhanced animation */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <ChevronDown className="text-accent" size={32} />
            <ChevronDown className="text-accent -mt-6 opacity-50 animate-bounce" size={24} style={{ animationDelay: "0.2s" }} />
          </div>
        </div>
      </div>
    </section>
  )
}
