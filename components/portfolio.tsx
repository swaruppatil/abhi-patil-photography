"use client"

import { useState, useCallback, useEffect } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const portfolioItems = [
  { id: 1, category: "Wedding", title: "Summer Wedding", image: "/wedding-photography.jpg" },
  { id: 2, category: "Fashion", title: "Fashion Editorial", image: "/fashion-photography.jpg" },
  { id: 3, category: "Portrait", title: "Studio Portrait", image: "/professional-portrait.jpg" },
  { id: 4, category: "Wedding", title: "Destination Wedding", image: "/destination-wedding.jpg" },
  { id: 5, category: "Product", title: "Product Showcase", image: "/product-photography.jpg" },
  { id: 6, category: "Fashion", title: "Vibrant Campaign", image: "/vibrant-campaign.png" },
  { id: 7, category: "Event", title: "Luxury Event", image: "/luxury-event.png" },
  { id: 8, category: "Portrait", title: "Professional Portrait", image: "/portrait-closeup.png" },
  { id: 9, category: "Fashion", title: "Fashion Campaign", image: "/fashion-campaign.jpg" },
  { id: 10, category: "Event", title: "Corporate Event", image: "/event-photography.jpg" },
  { id: 11, category: "Portrait", title: "Executive Portrait", image: "/executive-portrait.jpg" },
  { id: 12, category: "Fashion", title: "Fashion Showcase", image: "/woman-portrait.jpg" },
]

const categories = ["All", "Wedding", "Fashion", "Portrait", "Product", "Event"]

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedItem, setSelectedItem] = useState<(typeof portfolioItems)[0] | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredItems =
    activeCategory === "All" ? portfolioItems : portfolioItems.filter((item) => item.category === activeCategory)

  const handlePrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
  }, [filteredItems.length])

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % filteredItems.length)
  }, [filteredItems.length])

  return (
    <section id="portfolio" className="py-20 md:py-32 px-4 bg-background relative overflow-hidden">
      <div className="absolute top-20 right-40 w-96 h-96 bg-accent/10 rounded-full filter blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">Portfolio</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Explore our latest work across different photography genres
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={`filter-${category}`}
              onClick={() => {
                setActiveCategory(category)
                setCurrentIndex(0)
              }}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                activeCategory === category
                  ? "bg-accent text-accent-foreground shadow-lg shadow-accent/40 hover:shadow-accent/60"
                  : "bg-card border border-border text-foreground hover:border-accent hover:text-accent hover:bg-card/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {filteredItems.map((item, index) => (
            <div
              key={`portfolio-${item.id}`}
              className="group relative overflow-hidden rounded-lg cursor-pointer h-64 border border-border hover:border-accent transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-accent/20 transform hover:-translate-y-1"
              onClick={() => {
                setSelectedItem(item)
                setCurrentIndex(filteredItems.indexOf(item))
              }}
            >
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
                  <p className="text-accent text-sm font-semibold mb-1">{item.category}</p>
                  <h3 className="text-foreground font-bold text-lg">{item.title}</h3>
                </div>
              </div>
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedItem && (
          <div className="fixed inset-0 z-[99999] bg-background/95 backdrop-blur-lg flex items-center justify-center p-4 animate-in fade-in duration-300 overflow-y-auto" onClick={() => setSelectedItem(null)}>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedItem(null)
              }}
              className="absolute top-6 right-6 p-2 hover:bg-card rounded-full transition-all border border-border hover:border-accent hover:shadow-lg transform hover:scale-110 z-[10000]"
              aria-label="Close lightbox"
            >
              <X size={24} className="text-accent" />
            </button>

            <div className="flex items-center justify-center gap-4 w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
              <button 
                onClick={handlePrevious} 
                className="p-3 hover:bg-card rounded-full transition-all border border-border hover:border-accent flex-shrink-0 hover:shadow-lg transform hover:scale-110"
                aria-label="Previous image"
              >
                <ChevronLeft size={32} className="text-accent" />
              </button>

              <div className="flex-1 animate-in fade-in zoom-in duration-300 flex flex-col items-center">
                <div className="relative w-full max-w-2xl">
                  <img
                    src={filteredItems[currentIndex]?.image || "/placeholder.svg"}
                    alt={filteredItems[currentIndex]?.title}
                    className="w-full h-auto max-h-[70vh] object-contain rounded-lg border border-border shadow-2xl"
                  />
                </div>
                <div className="mt-6 text-center">
                  <p className="text-accent text-sm font-semibold mb-2">{filteredItems[currentIndex]?.category}</p>
                  <h3 className="text-2xl font-bold text-foreground">{filteredItems[currentIndex]?.title}</h3>
                  <p className="text-foreground/60 mt-3">
                    {currentIndex + 1} / {filteredItems.length}
                  </p>
                  <a
                    href="https://drive.google.com/drive/folders/YOUR_FOLDER_ID"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-6 px-6 py-2 bg-accent text-accent-foreground rounded-full font-semibold hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/40"
                  >
                    View All Photos
                  </a>
                </div>
              </div>

              <button 
                onClick={handleNext} 
                className="p-3 hover:bg-card rounded-full transition-all border border-border hover:border-accent flex-shrink-0 hover:shadow-lg transform hover:scale-110"
                aria-label="Next image"
              >
                <ChevronRight size={32} className="text-accent" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
