"use client";

import { Compass, ArrowRight, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/5 rounded-full filter blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          
          {/* Logo Brand column */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#home" className="flex items-center space-x-2">
              <Compass className="w-8 h-8 text-primary" />
              <span className="font-serif text-xl font-bold tracking-wider text-white">
                NORTHERN <span className="text-primary font-light">ESCAPE</span>
              </span>
            </a>
            <p className="text-slate-400 font-light text-sm max-w-sm leading-relaxed">
              Curated smart-budget group tours and customized family escapes across Pakistan&apos;s northern areas. Comfort, adventure, and memories made affordable.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a href="https://www.instagram.com/escape_northern" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary text-slate-300 hover:text-black flex items-center justify-center transition-all duration-300" title="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://wa.me/923222531915" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary text-slate-300 hover:text-black flex items-center justify-center transition-all duration-300" title="WhatsApp">
                <span className="text-xs font-semibold">WA</span>
              </a>
            </div>
          </div>

          {/* Quick Links column */}
          <div className="lg:col-span-2 lg:col-start-6 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-bold">Discover</h4>
            <ul className="space-y-2.5">
              {["Home", "Destinations", "Packages", "Gallery"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm font-light text-slate-400 hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-bold">Northern Escape</h4>
            <ul className="space-y-2.5">
              {["About", "Testimonials", "Contact"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm font-light text-slate-400 hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter subscription column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-bold">Chronicles Newsletter</h4>
            <p className="text-slate-400 font-light text-xs leading-relaxed">
              Receive secret trip announcements, high-altitude photography journals, and custom itinerary discounts.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="relative flex items-center mt-4">
              <input
                type="email"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-xs text-white focus:outline-none focus:border-primary placeholder-slate-500 transition-colors"
                placeholder="Enter email address"
              />
              <button
                type="submit"
                className="absolute right-1.5 p-2 rounded-lg bg-primary hover:bg-white text-black hover:text-black transition-colors cursor-pointer"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

        {/* Footer Sub-row */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-10 text-xs text-slate-500 font-light">
          <p>&copy; 2026 Northern Escape. All Rights Reserved.</p>
          <div className="flex items-center space-x-2 mt-4 sm:mt-0">
            <span>Made with ❤️ by Nayalish</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
