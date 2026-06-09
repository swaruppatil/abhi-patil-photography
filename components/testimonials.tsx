"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Bride",
    image: "/woman-portrait.jpg",
    text: "Luxe Lens captured our wedding day perfectly. The candid moments, the emotion, everything was absolutely stunning. We couldn't be happier!",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Fashion Designer",
    image: "/man-portrait.jpg",
    text: "Working with Luxe Lens transformed our brand lookbook. The attention to detail and creative vision exceeded all expectations.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emma Williams",
    role: "CEO, Tech Startup",
    image: "/professional-woman.png",
    text: "Professional, timely, and incredibly talented. Our corporate portraits look amazing. Highly recommended for any business.",
    rating: 5,
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoplay, setIsAutoplay] = useState(true)

  useEffect(() => {
    if (!isAutoplay) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isAutoplay])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoplay(false)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoplay(false)
  }

  return (
    <section id="about" className="py-20 md:py-32 px-4 bg-background relative overflow-hidden">
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">Client Stories</h2>
          <p className="text-lg text-foreground/70">What our clients say about working with us</p>
        </div>

        {/* Testimonial Slider */}
        <div className="relative">
          <div className="bg-card border border-border rounded-lg p-8 md:p-12 min-h-80 shadow-lg hover:shadow-xl transition-shadow duration-300 animate-in fade-in duration-500">
            <div className="flex items-start gap-1 mb-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={`star-${i}`} size={20} className="fill-accent text-accent animate-in scale-in duration-300" style={{ animationDelay: `${i * 50}ms` }} />
              ))}
            </div>

            <blockquote className="text-xl md:text-2xl text-foreground mb-8 leading-relaxed italic font-light">
              &quot;{testimonials[currentIndex].text}&quot;
            </blockquote>

            <div className="flex items-center gap-4 animate-in slide-in-from-left duration-500">
              <img
                src={testimonials[currentIndex].image || "/placeholder.svg"}
                alt={testimonials[currentIndex].name}
                className="w-16 h-16 rounded-full object-cover border-2 border-accent"
              />
              <div>
                <p className="font-bold text-foreground">{testimonials[currentIndex].name}</p>
                <p className="text-foreground/70 text-sm">{testimonials[currentIndex].role}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={goToPrevious}
              className="p-2 hover:bg-card rounded-full transition-all border border-border hover:border-accent transform hover:scale-110"
            >
              <ChevronLeft size={24} className="text-accent" />
            </button>

            <div className="flex gap-3">
              {testimonials.map((item, index) => (
                <button
                  key={`dot-${item.id}`}
                  onClick={() => {
                    setCurrentIndex(index)
                    setIsAutoplay(false)
                  }}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentIndex ? "bg-accent w-8 h-2 shadow-lg shadow-accent/50" : "bg-border hover:bg-muted w-2 h-2"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="p-2 hover:bg-card rounded-full transition-all border border-border hover:border-accent transform hover:scale-110"
            >
              <ChevronRight size={24} className="text-accent" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
