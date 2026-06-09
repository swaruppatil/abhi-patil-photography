"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic here
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", email: "", phone: "", serviceType: "", message: "" })
    }, 3000)
  }

  return (
    <section id="contact" className="py-20 md:py-32 px-4 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full filter blur-3xl" />
      <div className="absolute bottom-40 left-20 w-80 h-80 bg-accent/5 rounded-full filter blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">Let's Create Together</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Ready to capture your moments? Get in touch with us today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex gap-4 group">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20 hover:bg-accent/40 transition-all duration-300 transform group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-accent/30">
                  <Mail className="text-accent" size={24} />
                </div>
              </div>
              <div className="group-hover:translate-x-1 transition-transform">
                <h3 className="text-lg font-semibold text-foreground mb-1">Email</h3>
                <p className="text-foreground/70">contact@luxelens.com</p>
              </div>
            </div>

            <div className="flex gap-4 group">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20 hover:bg-accent/40 transition-all duration-300 transform group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-accent/30">
                  <Phone className="text-accent" size={24} />
                </div>
              </div>
              <div className="group-hover:translate-x-1 transition-transform">
                <h3 className="text-lg font-semibold text-foreground mb-1">Phone</h3>
                <p className="text-foreground/70">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex gap-4 group">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20 hover:bg-accent/40 transition-all duration-300 transform group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-accent/30">
                  <MapPin className="text-accent" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">Location</h3>
                <p className="text-foreground/70">New York, NY 10001</p>
              </div>
            </div>

            <div className="pt-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {["Instagram", "Facebook", "LinkedIn"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center hover:border-accent hover:bg-accent/10 transition-all duration-300"
                  >
                    <span className="text-sm font-semibold text-foreground">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="group">
              <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:shadow-lg focus:shadow-accent/20 transition-all duration-300"
                placeholder="Your name"
              />
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:shadow-lg focus:shadow-accent/20 transition-all duration-300"
                placeholder="your@email.com"
              />
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-foreground mb-2">Service Type</label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-accent focus:shadow-lg focus:shadow-accent/20 transition-all duration-300"
              >
                <option value="">Select a service</option>
                <option value="wedding">Wedding Photography</option>
                <option value="portrait">Portrait Session</option>
                <option value="fashion">Fashion Photography</option>
                <option value="commercial">Commercial Photography</option>
                <option value="event">Event Coverage</option>
              </select>
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:shadow-lg focus:shadow-accent/20 transition-all duration-300 resize-none"
                placeholder="Tell us about your project..."
              />
            </div>

            <button
              type="submit"
              className={`w-full px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95 ${
                submitted
                  ? "bg-accent/80 text-accent-foreground hover:shadow-lg hover:shadow-accent/40"
                  : "bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/40"
              }`}
            >
              <Send size={20} />
              {submitted ? "Message Sent!" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
