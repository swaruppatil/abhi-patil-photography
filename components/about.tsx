"use client"

import { Award, Users, Camera, Globe } from "lucide-react"

const stats = [
  { icon: Camera, label: "Photos Taken", value: "50K+" },
  { icon: Users, label: "Happy Clients", value: "1000+" },
  { icon: Award, label: "Awards Won", value: "25+" },
  { icon: Globe, label: "Countries", value: "15+" },
]

export default function About() {
  const handleLearnMore = () => {
    // Scroll to services section
    const servicesSection = document.getElementById("services")
    servicesSection?.scrollIntoView({ behavior: "smooth" })
  }

  const handleOurWork = () => {
    // Scroll to portfolio section
    const portfolioSection = document.getElementById("portfolio")
    portfolioSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="py-20 md:py-32 px-4 bg-background relative overflow-hidden">
      <div className="absolute top-40 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-in slide-in-from-left duration-700">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Capturing Moments,
              <br />
              <span className="text-accent">Creating Memories</span>
            </h2>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              With over a decade of experience in premium photography, we specialize in transforming fleeting moments into
              timeless memories. Our team of world-class photographers brings technical expertise combined with artistic
              vision to every project.
            </p>
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              Whether it&apos;s a wedding, fashion shoot, or corporate event, we approach every project with the same level of
              dedication and creativity. We don&apos;t just take photos—we tell your story.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={handleLearnMore}
                className="px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all transform hover:scale-105 active:scale-95"
              >
                Learn More
              </button>
              <button 
                onClick={handleOurWork}
                className="px-8 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary/10 transition-all transform hover:scale-105 active:scale-95"
              >
                Our Work
              </button>
            </div>
          </div>

          {/* Right Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={`stat-${stat.label}`}
                  className="bg-card border border-border rounded-lg p-6 text-center hover:border-accent transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/20 group animate-in fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-accent/15 rounded-lg group-hover:bg-accent/25 transition-all transform group-hover:scale-110 duration-300">
                      <Icon className="text-accent" size={28} />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-accent mb-2">{stat.value}</p>
                  <p className="text-foreground/70 font-medium">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
