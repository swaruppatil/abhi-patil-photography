"use client"

import { useRef, useState } from "react"
import { Camera, Heart, Sparkles, Users, Zap, Package } from "lucide-react"

const services = [
  {
    icon: Heart,
    title: "Wedding Photography",
    description: "Capture your most precious moments with our premium wedding photography services.",
  },
  {
    icon: Users,
    title: "Portrait Sessions",
    description: "Professional headshots and personal portraits that showcase your best self.",
  },
  {
    icon: Sparkles,
    title: "Fashion Photography",
    description: "High-end fashion shoots that elevate your brand and portfolio.",
  },
  {
    icon: Camera,
    title: "Commercial Photography",
    description: "Product and commercial photography for your business needs.",
  },
  {
    icon: Zap,
    title: "Event Coverage",
    description: "Full-day coverage of corporate events, conferences, and celebrations.",
  },
  {
    icon: Package,
    title: "Photo Editing",
    description: "Professional post-processing and retouching for stunning final images.",
  },
]

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section id="services" className="py-20 md:py-32 px-4 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">Our Services</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Comprehensive photography solutions tailored to your needs
          </p>
        </div>

        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={`service-${service.title}`}
                className="relative group p-8 bg-card rounded-lg border border-border hover:border-accent transition-all duration-500 overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-accent/20"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Premium Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/15 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 w-0 h-1 bg-accent group-hover:w-full transition-all duration-500" />

                <div className="relative z-10">
                  {/* Icon Container with animation */}
                  <div className="mb-6 p-4 bg-accent/15 w-fit rounded-lg group-hover:bg-accent/25 transition-all duration-500 transform group-hover:scale-110 group-hover:-rotate-6">
                    <Icon className="text-accent" size={32} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors duration-300">{service.title}</h3>
                  <p className="text-foreground/70 leading-relaxed group-hover:text-foreground/85 transition-colors duration-300">{service.description}</p>
                </div>

                {/* Bottom Border Animation */}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-500" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
