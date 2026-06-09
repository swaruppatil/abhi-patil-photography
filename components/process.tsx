"use client"

import { Check, Lightbulb, Palette, Eye, Zap } from "lucide-react"

const processSteps = [
  {
    icon: Lightbulb,
    title: "Consultation",
    description: "We start by understanding your vision, style preferences, and goals for your photography project.",
  },
  {
    icon: Palette,
    title: "Planning",
    description: "Our team meticulously plans every detail, from location scouting to lighting setups and shot lists.",
  },
  {
    icon: Eye,
    title: "Execution",
    description: "During the shoot, we capture authentic moments with attention to detail and artistic excellence.",
  },
  {
    icon: Zap,
    title: "Editing",
    description: "Our post-processing team enhances each image while maintaining the natural look you&apos;ve chosen.",
  },
  {
    icon: Check,
    title: "Delivery",
    description: "You receive beautifully edited images in your preferred format, ready to share with the world.",
  },
]

export default function Process() {
  return (
    <section className="py-20 md:py-32 px-4 bg-background relative overflow-hidden">
      <div className="absolute -top-40 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">Our Process</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            From initial consultation to final delivery, we follow a proven process to ensure exceptional results
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {processSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={`process-${step.title}`} className="relative group animate-in fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                {/* Connector Line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-1/2 w-6 h-0.5 bg-accent/30 transform translate-x-6" />
                )}

                <div className="bg-card border border-border rounded-lg p-6 h-full hover:border-accent transition-all duration-300 group hover:shadow-lg hover:shadow-accent/20 transform hover:-translate-y-1">
                  <div className="flex flex-col items-center text-center">
                    <div className="p-3 bg-accent/15 rounded-lg mb-4 group-hover:bg-accent/25 transition-all transform group-hover:scale-110 duration-300">
                      <Icon size={32} className="text-accent" />
                    </div>
                    <p className="text-2xl font-bold text-accent mb-2">{index + 1}</p>
                    <h3 className="text-lg font-bold text-foreground mb-3">{step.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
