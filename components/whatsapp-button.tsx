"use client"

import { MessageCircle } from "lucide-react"

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/1234567890?text=Hi%20Luxe%20Lens%2C%20I%27m%20interested%20in%20your%20services!"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-40 group"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent/80 rounded-full blur-lg group-hover:blur-xl transition-all duration-300 opacity-75 group-hover:opacity-100" />
        <button className="relative w-14 h-14 bg-accent text-accent-foreground rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-110">
          <MessageCircle size={24} />
        </button>
      </div>
    </a>
  )
}
