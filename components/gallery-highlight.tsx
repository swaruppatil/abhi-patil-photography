"use client"

import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"

const highlights = [
  {
    title: "The Perfect Day",
    category: "Wedding",
    image: "/wedding-photography.jpg",
    description: "An unforgettable wedding ceremony capturing love in every frame",
    gradient: "from-accent/40 to-purple-500/30",
    driveLink: "https://drive.google.com/drive/folders/YOUR_WEDDING_FOLDER_ID",
  },
  {
    title: "Bold & Vibrant",
    category: "Fashion",
    image: "/vibrant-campaign.png",
    description: "High-energy fashion campaign with striking color and attitude",
    gradient: "from-purple-500/40 to-emerald-500/30",
    driveLink: "https://drive.google.com/drive/folders/YOUR_FASHION_FOLDER_ID",
  },
  {
    title: "Timeless Elegance",
    category: "Portrait",
    image: "/portrait-closeup.png",
    description: "Professional portraits that capture authentic beauty and presence",
    gradient: "from-emerald-500/40 to-accent/30",
    driveLink: "https://drive.google.com/drive/folders/YOUR_PORTRAIT_FOLDER_ID",
  },
]

export default function GalleryHighlight() {
  const [selectedProject, setSelectedProject] = useState(null)

  // Disable body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [selectedProject])

  return (
    <section className="py-20 md:py-32 px-4 bg-gradient-to-b from-background to-card/20 relative overflow-hidden">
      <div className="absolute top-0 left-20 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-20 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Featured Works</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Discover our most celebrated projects that showcase exceptional creativity and technical excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, index) => (
            <div
              key={`highlight-${item.title}`}
              className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-[4/5] md:aspect-[9/12]"
              onClick={() => setSelectedProject(item)}
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Overlay Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent group-hover:from-background/60 group-hover:via-transparent transition-all duration-500`} />

              {/* Color Accent Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-accent text-sm font-bold uppercase tracking-wider mb-2">{item.category}</span>
                <h3 className="text-2xl md:text-3xl font-bold mb-2 leading-tight">{item.title}</h3>
                <p className="text-foreground/80 mb-4 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {item.description}
                </p>
                <div className="flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform group-hover:translate-x-0 translate-x-4">
                  <span className="font-semibold">View Project</span>
                  <ArrowRight size={18} />
                </div>
              </div>

              {/* Border Animation */}
              <div className="absolute inset-0 border-2 border-accent/0 group-hover:border-accent/50 rounded-2xl transition-colors duration-500" />
            </div>
          ))}
        </div>

        {/* Project Lightbox Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-[99999] bg-background/95 backdrop-blur-lg flex items-center justify-center p-4 animate-in fade-in duration-300 overflow-y-auto" onClick={() => setSelectedProject(null)}>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedProject(null)
              }}
              className="absolute top-6 right-6 p-2 hover:bg-card rounded-full transition-all border border-border hover:border-accent hover:shadow-lg transform hover:scale-110 z-[10000]"
              aria-label="Close lightbox"
            >
              <X size={24} className="text-accent" />
            </button>

            <div className="flex items-center justify-center w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex-1 animate-in fade-in zoom-in duration-300 flex flex-col items-center">
                <div className="relative w-full max-w-2xl">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-auto max-h-[70vh] object-contain rounded-lg border border-border shadow-2xl"
                  />
                </div>
                <div className="mt-8 text-center">
                  <p className="text-accent text-sm font-semibold mb-2">{selectedProject.category}</p>
                  <h3 className="text-3xl font-bold text-foreground mb-4">{selectedProject.title}</h3>
                  <p className="text-foreground/70 mb-8 max-w-2xl mx-auto">{selectedProject.description}</p>
                  <a
                    href={selectedProject.driveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/40"
                  >
                    View All Photos in Drive
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
