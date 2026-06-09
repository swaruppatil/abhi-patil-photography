"use client"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">Luxe Lens</h3>
            <p className="text-foreground/70">Premium photography services capturing moments that matter.</p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">Services</h4>
            <ul className="space-y-3">
              {["Wedding", "Portrait", "Fashion", "Commercial", "Events"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-foreground/70 hover:text-accent transition-all duration-300 relative group">
                    {item}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">Company</h4>
            <ul className="space-y-3">
              {["About", "Portfolio", "Blog", "Contact", "FAQs"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-foreground/70 hover:text-accent transition-all duration-300 relative group">
                    {item}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">Follow Us</h4>
            <div className="flex gap-4">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Facebook, label: "Facebook" },
                { icon: Twitter, label: "Twitter" },
                { icon: Linkedin, label: "LinkedIn" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:border-accent hover:text-accent hover:bg-accent/10 transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-accent/30"
                  aria-label={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-foreground/70 text-sm">© {currentYear} Luxe Lens. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-foreground/70 hover:text-accent text-sm transition-all duration-300 relative group">
                Privacy Policy
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#" className="text-foreground/70 hover:text-accent text-sm transition-all duration-300 relative group">
                Terms of Service
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#" className="text-foreground/70 hover:text-accent text-sm transition-all duration-300 relative group">
                Cookies
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
